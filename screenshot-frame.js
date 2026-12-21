// Work on a bounded copy for OCR. The proof sent to moderation is never cropped.
async function openFile(source) {
  if (!(source instanceof Blob)) return source;
  const url = URL.createObjectURL(source);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

function render(image, {x, y, w, h}, width, height, rotation = 0, gain = 1) {
  const canvas = document.createElement('canvas');
  canvas.width = rotation ? height : width;
  canvas.height = rotation ? width : height;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  if (rotation) {
    ctx.translate(rotation > 0 ? height : 0, rotation < 0 ? width : 0);
    ctx.rotate(rotation * Math.PI / 2);
  }
  ctx.drawImage(image, x, y, w, h, 0, 0, width, height);
  if (gain > 1) {
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const {data} = pixels;
    for (let i = 0; i < data.length; i += 4) {
      data[i] *= gain;
      data[i+1] *= gain;
      data[i+2] *= gain;
    }
    ctx.putImageData(pixels, 0, 0);
  }
  return canvas;
}

// Uniform gutters can be black, gray, white, or the background of a chat.
// Prefer a continuous block over the outermost non-black pixel (headers, captions).
function contentSpan(count, size, pixel) {
  const bins = new Uint16Array(64);
  let start = 0, end = 0, bestStart = 0, bestEnd = 0;
  for (let i = 0; i < count; i++) {
    bins.fill(0);
    let peak = 0;
    for (let j = 0; j < size; j++) {
      const bin = pixel(i,j) >> 2;
      bins[bin]++;
      peak = Math.max(peak, bins[bin] + (bins[bin - 1] || 0), bins[bin] + (bins[bin + 1] || 0));
    }
    if (peak >= size * 0.936) continue;
    if (i - end > 2) start = i;
    end = i + 1;
    if (end - start > bestEnd - bestStart) [bestStart, bestEnd] = [start, end];
  }
  if (bestEnd - bestStart < Math.min(55, count * 0.45)) return [0, count];
  return [bestStart < 3 ? 0 : bestStart, bestEnd > count - 3 ? count : bestEnd];
}

function probeFrame(image, box) {
  const scale = Math.min(1, 840 / Math.max(box.w, box.h));
  const w = Math.round(box.w * scale), h = Math.round(box.h * scale);
  const probe = render(image, box, w, h);
  const {data} = probe.getContext('2d').getImageData(0, 0, w, h);
  const gray = new Uint8Array(w * h);
  for (let i = 0; i < gray.length; i++) {
    const p = i * 4;
    gray[i] = (data[p] + 2 * data[p + 1] + data[p + 2]) >> 2;
  }
  const [top, bottom] = contentSpan(h, w, (y,x) => gray[y*w+x]);
  const [left, right] = contentSpan(w, bottom-top, (x,y) => gray[(y+top)*w+x]);
  const hist = new Uint32Array(256);
  for (let y = top; y < bottom; y++) {
    for (let x = left; x < right; x++) hist[gray[y*w+x]]++;
  }
  let white = 255, target = (bottom-top) * (right-left) * 0.002;
  while (white && (target -= hist[white]) > 0) white--;
  const gain = white >= 65 && white < 202 ? Math.min(2.6, 240/white) : 1;
  const rect = {
    x: box.x + Math.round(left * box.w / w), y: box.y + Math.round(top * box.h / h),
    w: Math.round(right * box.w / w) - Math.round(left * box.w / w),
    h: Math.round(bottom * box.h / h) - Math.round(top * box.h / h)
  };
  return {rect, gain};
}

function informative(hit) {
  return hit && (hit.mapName || hit.score || hit.stage || Number.isInteger(hit.rounds) ||
    new Set(hit.slots.map(slot => slot.character).filter(Boolean)).size >= 2);
}

export async function readScreenshot(source, recognize, crop, minWidth = 720) {
  const image = await openFile(source);
  const width = image.naturalWidth || image.width, height = image.naturalHeight || image.height;
  const full = crop ? {
    x: Math.round(crop.x * width), y: Math.round(crop.y * height),
    w: Math.round(crop.w * width), h: Math.round(crop.h * height)
  } : {x:0, y:0, w:width, h:height};
  if (Math.min(full.w, full.h) < 140 || Math.max(full.w, full.h) < 280) return null;

  const {rect, gain} = probeFrame(image, full);
  const trimmed = (rect.w < full.w || rect.h < full.h) && rect.w >= 280 && rect.h >= 140 && rect.w >= rect.h;
  const candidates = trimmed ? [rect, full] : [full];
  for (const box of candidates) {
    const aspect = box.w/box.h;
    if (aspect < 0.28 || aspect > 3.6) continue;
    const size = Math.max(box.w, box.h);
    const scale = (size < 720 ? minWidth : Math.min(size, 2560)) / size;
    const w = Math.round(scale * box.w), h = Math.round(scale * box.h);
    const rotations = aspect < 0.9 ? [-1, 1] : [0];
    for (const rotation of rotations) {
      const direct = !rotation && !crop && box === full && scale === 1 && gain === 1;
      const frame = direct ? image : render(image, box, w, h, rotation, gain);
      const hit = await recognize(frame);
      if (!direct) frame.width = frame.height = 0;
      if (informative(hit)) return hit;
    }
  }
  return null;
}
