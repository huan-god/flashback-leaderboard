import { identifyManeSquad } from './squad-screenshot.js';
import {mapSamples, digitSamples} from './mane-screenshot-signatures.js';

const frameWidth = 1600;
const frameHeight = 900;
const targetAspectRatio = frameWidth / frameHeight;
const titleRegion = [1172, 73, 314, 62];
const scoreRegion = [175, 407, 611, 87];
function clampRegion([left, top, width, height]) {
  const x0 = Math.max(0, Math.round(left));
  const y0 = Math.max(0, Math.round(top));
  const x1 = Math.min(frameWidth, Math.round(left + width));
  const y1 = Math.min(frameHeight, Math.round(top + height));
  const w = x1 - x0;
  const h = y1 - y0;
  return w > 0 && h > 0 ? [x0, y0, w, h] : null;
}

function pixelsOf(context, region) {
  const box = clampRegion(region);
  if (!box) return null;
  return context.getImageData(...box);
}

// Keep only a small grid of color or foreground measurements from each crop.
function signature(context, region, columns, rows, threshold = null) {
  const imgData = pixelsOf(context, region);
  if (!imgData) return null;
  const {data, width, height} = imgData;
  const channels = threshold === null ? 3 : 1;
  const values = [];
  for (let row = 0; row < rows; row++) {
    const y0 = Math.floor(row * height / rows);
    const y1 = Math.max(y0 + 1, Math.floor((row + 1) * height / rows));
    for (let column = 0; column < columns; column++) {
      const x0 = Math.floor(column * width / columns);
      const x1 = Math.max(x0 + 1, Math.floor((column + 1) * width / columns));
      const sums = [0, 0, 0];
      const size = (x1 - x0) * (y1 - y0);
      for (let y = y0; y < y1; y++) {
        for (let x = x0; x < x1; x++) {
          const p = (y * width + x) * 4;
          if (channels === 1) {
            sums[0] += Math.min(data[p], data[p + 1], data[p + 2]) >= threshold ? 255 : 0;
          } else {
            for (let channel = 0; channel < channels; channel++) sums[channel] += data[p + channel];
          }
        }
      }
      for (let channel = 0; channel < channels; channel++) {
        values.push(Math.round(sums[channel] / size / 17));
      }
    }
  }
  return values;
}

function sampleDistance(values, sample) {
  let sum = 0;
  for (let i = 0; i < values.length; i++) sum += Math.abs(values[i] - Number.parseInt(sample[i], 16));
  return sum / values.length;
}

function bestMatchWithScore(bestByLabel, maximumError, minimumGap) {
  const [best, second] = [...bestByLabel.entries()].sort((a, b) => a[1] - b[1]);
  if (!best || best[1] > maximumError) return null;
  if (second && second[1] - best[1] < minimumGap) return null;
  return {label: best[0], error: best[1]};
}

function closestWithError(values, samples, maximumError, minimumGap) {
  if (!values) return null;
  const bestByLabel = new Map();
  for (const [label, sample] of samples) {
    const error = sampleDistance(values, sample);
    bestByLabel.set(label, Math.min(error, bestByLabel.get(label) ?? Infinity));
  }
  return bestMatchWithScore(bestByLabel, maximumError, minimumGap);
}

function closest(values, samples, maximumError, minimumGap) {
  return closestWithError(values, samples, maximumError, minimumGap)?.label ?? '';
}

function digitRegions(context, threshold) {
  const [left, top, width, height] = scoreRegion;
  const imgData = pixelsOf(context, scoreRegion);
  if (!imgData) return [];
  const {data} = imgData;
  const bounds = Array.from({length: width}, (_, x) => {
    let count = 0;
    let first = height;
    let last = 0;
    for (let y = 0; y < height; y++) {
      const p = (y * width + x) * 4;
      if (Math.min(data[p], data[p + 1], data[p + 2]) < threshold) continue;
      count++;
      first = Math.min(first, y);
      last = Math.max(last, y);
    }
    return {count, first, last};
  });

  const regions = [];
  let start = -1;
  for (let x = 0; x <= width; x++) {
    if ((bounds[x]?.count ?? 0) > 1) {
      if (start < 0) start = x;
      continue;
    }
    if (start < 0) continue;
    const run = bounds.slice(start, x);
    const first = Math.min(...run.map((column) => column.first));
    const last = Math.max(...run.map((column) => column.last));
    const glyphWidth = x - start;
    const glyphHeight = last - first + 1;
    if (glyphWidth >= 7 && first <= 22 && glyphHeight >= 56) {
      regions.push([left + start, top + first, glyphWidth, glyphHeight]);
    }
    start = -1;
  }
  return regions;
}

function alignedDigitRegions(length) {
  const pitch = 52.4;
  const comma = 26.2;
  const commas = Math.floor((length - 1) / 3);
  const span = (length - 1) * pitch + commas * comma;
  return Array.from({length}, (_, i) => {
    const precedingCommas = commas - Math.floor((length - 1 - i) / 3);
    const center = 504 - span / 2 + i * pitch + precedingCommas * comma;
    return [Math.round(center - 26), 416, 52, 76];
  });
}

function readScoreExact(context, threshold) {
  const visible = digitRegions(context, threshold);
  if (!visible.length) return '';
  const first = visible[0][0];
  const last = visible.at(-1)[0] + visible.at(-1)[2];
  const candidates = [];
  for (let length = 1; length <= 10; length++) {
    const regions = alignedDigitRegions(length);
    const left = regions[0][0];
    const right = regions.at(-1)[0] + regions.at(-1)[2];
    if (first < left - 6 || last > right + 6 || first - left > 23 || right - last > 23) continue;

    const score = regions.map((region) =>
      closest(signature(context, region, 13, 18, threshold), digitSamples, 2.2, 0.48) || '?'
    ).join('');
    if (/^[1-9]\d*$/.test(score)) candidates.push(score);
  }
  return candidates.length === 1 ? candidates[0] : '';
}

// Thousands separators stay in the same position relative to the digits even
// when the game UI moves. Use their spacing to recover scale and alignment.
const scoreTemplates = digitSamples.map(([label, sample]) => [
  label, Uint8Array.from(sample, (v) => Number.parseInt(v, 16))
]);

function scoreBand(context, summary) {
  const [x, y, w, h] = summary ? [590, 172, 961, 302] : [24, 284, 960, 330];
  const {data} = context.getImageData(x, y, w, h);
  const value = new Uint8Array(w * h);
  const red = new Uint8Array(w * h);
  const histogram = new Uint32Array(256);
  let count = 0;
  for (let i = 0; i < value.length; i++) {
    const p = i * 4;
    value[i] = Math.min(data[p], data[p + 1], data[p + 2]);
    histogram[value[i]]++;
    if (data[p] > data[p+1] * 1.35 && data[p] - data[p + 2] > 36) {
      red[i] = 1;
      count++;
    }
  }
  if (count < 1500) return null;
  let white = 255, total = 0;
  while (white > 0 && (total += histogram[white]) < 3000) white--;
  return {x, y, w, h, value, red, white, queue: new Int32Array(value.length)};
}

function findCommas(band, threshold) {
  const {w, h, value, red, queue} = band;
  const pixels = new Uint8Array(value.length);
  for (let i = 0; i < value.length; i++) pixels[i] = value[i] >= threshold;
  const offsets = [-w-1, -w, -w+1, -1, 1, w-1, w, w+1];
  const result = [];
  for (let i = w; i < pixels.length - w; i++) {
    if (!pixels[i]) continue;
    let tail = 1, head = 0, left = w, right = 0, top = h, bottom = 0;
    queue[0] = i;
    pixels[i] = 0;
    while (head < tail) {
      const p = queue[head++], y = Math.floor(p / w), x = p - y * w;
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      for (const offset of offsets) {
        const next = p + offset;
        if (pixels[next]) {
          pixels[next] = 0;
          queue[tail++] = next;
        }
      }
    }
    const width = right - left + 1, height = bottom - top + 1;
    if (tail < 44 || tail > 540 || width < 6 || width > 24 || height < 7 ||
        height > 44 || height < width * 0.6 || top < 61 || bottom > h - 2) continue;
    const cx = (left + right + 1) / 2;
    // Require red brushwork directly above the separator, not just white text.
    let bg = 0;
    for (let yy = top - 16; yy < top - 3; yy++) {
      for (let xx = Math.floor(cx) - 7; xx < cx + 7; xx++) bg += red[yy*w+xx];
    }
    if (bg >= 40) result.push({cx, top, width});
  }
  return result;
}

function scoreCell(band, cx, top, scaleX, scaleY, threshold) {
  const {w, h, value} = band;
  const width = Math.round(52 * scaleX), height = Math.round(76 * scaleY);
  const left = Math.round(cx - width/2);
  if (left < 0 || left + width > w || top < 0 || top + height > h) return null;
  const grid = [];
  for (let row = 0; row < 18; row++) {
    const y0 = top + Math.floor(row * height / 18), y1 = top + Math.floor((row + 1) * height / 18);
    for (let col = 0; col < 13; col++) {
      const x0 = left + Math.floor(col * width / 13), x1 = left + Math.floor((col + 1) * width / 13);
      let n = 0;
      for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) n += value[y*w+x] >= threshold;
      grid.push(Math.round(15 * n / ((x1-x0)*(y1-y0))));
    }
  }
  let best = Infinity, second = Infinity, digit = '';
  for (const [label, reference] of scoreTemplates) {
    let sum = 0;
    for (let i = 0; i < grid.length; i++) sum += Math.abs(grid[i] - reference[i]);
    const error = sum / grid.length;
    if (error < best) {
      if (label !== digit) second = best;
      best = error;
      digit = label;
    } else if (label !== digit) second = Math.min(second, error);
  }
  if (best > 2.55 || second - best < 0.32) return null;
  return {digit, error: best};
}

function scoreAtCommas(band, commas, threshold, pitch) {
  const {w, h, value} = band;
  const a = commas[0], b = commas.at(-1);
  if (pitch < 30 || pitch > 74) return null;
  const scaleX = pitch / 52.4;
  const x0 = Math.round(b.cx - 3.25 * pitch), x1 = Math.round(b.cx + 3.25 * pitch);
  if (x0 < 1 || x1 >= w - 1) return null;
  const commaY = Math.round((a.top + b.top) / 2);
  const minY = Math.max(0, commaY - Math.round(scaleX * 83));
  let startY = commaY;
  for (let y = commaY - 1; y >= minY; y--) {
    let count = 0;
    for (let x = x0; x < x1; x++) count += value[y*w+x] >= threshold;
    if (count < 10 * scaleX) break;
    startY = y;
  }
  const scaleY = (commaY - startY) / 56;
  if (scaleY < 0.52 || scaleY > 1.45 || Math.abs(scaleX - scaleY) > 0.38) return null;
  const top = startY - Math.round(3.5 * scaleY);
  if (top < 0 || top + 76 * scaleY >= h) return null;
  // Reject a substring if another digit sits beyond either end.
  function hasNeighbor(x) {
    const start = Math.round(x - 0.48 * pitch), end = Math.round(x + 0.48 * pitch);
    if (start < 0 || end > w) return true;
    let ink = 0;
    for (let y = startY + Math.round(26 * scaleY); y < commaY; y++) {
      for (let xx = start; xx < end; xx++) ink += value[y*w+xx] >= threshold;
    }
    return ink > 100 * scaleX * scaleY;
  }
  if (hasNeighbor(x1 + 0.55 * pitch)) return null;
  let leading = 0;
  for (let i = 0; i < 4; i++) {
    const center = a.cx - (0.75 + i) * pitch;
    if (center - 0.46 * pitch < 0) return null;
    let ink = 0;
    for (let y = startY; y < commaY; y++) {
      for (let x = Math.round(center - 0.46*pitch); x < center + 0.46*pitch; x++) ink += value[y*w+x] >= threshold;
    }
    if (ink < 80 * scaleX * scaleY) break;
    leading++;
  }
  if (!leading || leading > 3 || hasNeighbor(a.cx - (0.75 + leading) * pitch)) return null;
  const first = -leading - (commas.length - 1) * 3;
  const digitCenter = (i) => b.cx + (i + 0.75 + 0.5 * Math.floor(i / 3)) * pitch;
  let sum = 0, score = '';
  for (let i = first; i < 3; i++) {
    const center = digitCenter(i);
    let hit = null;
    for (const dx of [0,-1,1,-2,2]) {
      const cell = scoreCell(band, center + dx, top, scaleX, scaleY, threshold);
      if (cell && (!hit || cell.error < hit.error)) hit = cell;
    }
    if (!hit) return null;
    sum += hit.error;
    score += hit.digit;
  }
  const meanErr = sum / score.length;
  if (meanErr > 1.95 || score[0] === '0') return null;
  // When the first digit is covered by a black bar, the remaining suffix
  // can still look valid. Expect the red paint to continue beside the digits.
  if (score.length <= 8) {
    let paint = 0;
    const leftEdge = digitCenter(first);
    for (let y = startY + Math.round(34 * scaleY); y < commaY; y++) {
      for (let x = Math.round(leftEdge - 0.91 * pitch); x <= leftEdge - 0.58 * pitch; x++) {
        paint += band.red[y*w+x];
      }
    }
    if (paint < 26 * scaleX * scaleY) return null;
  }
  if (leading === 3) {
    // A preceding separator would indicate a partially hidden leading group.
    let punctuation = 0;
    const leftComma = Math.round(a.cx - 3.5 * pitch);
    for (let y = commaY; y < commaY + 11 * scaleY; y++) {
      for (let x = leftComma - Math.round(5 * scaleX); x <= leftComma + 5 * scaleX; x++) {
        punctuation += value[y*w+x] >= threshold;
      }
    }
    if (punctuation > 45 * scaleX * scaleY) return null;
  }

  const centerX = (digitCenter(first) + digitCenter(2)) / 2;
  return {score, shiftX: Math.round(band.x + centerX - 504), shiftY: band.y + top - 416, scaleX, scaleY, meanErr};
}

function readScoreAdaptive(context, summary) {
  const band = scoreBand(context, summary);
  if (!band) return null;
  const votes = new Map();
  const thresholds = summary ? [0.86, 0.91, 0.8, 0.95] : [0.57, 0.68, 0.49, 0.76];
  for (const fraction of thresholds) {
    const threshold = Math.round(band.white * fraction);
    const commas = findCommas(band, threshold).sort((a,b) => a.cx - b.cx);
    if (commas.length > 20) continue;
    const hits = new Map();
    for (const a of commas) {
      const line = commas.filter((c) => Math.abs(c.top - a.top) <= 4);
      for (const b of line) {
        const pitch = (b.cx - a.cx) / 3.5;
        if (pitch < 30 || pitch > 74) continue;
        const left = line.find((c) => Math.abs(c.cx - a.cx + 3.5 * pitch) < 3);
        const hit = scoreAtCommas(band, left ? [left, a, b] : [a, b], threshold, pitch);
        if (hit) hits.set(hit.score, hit);
      }
    }
    if (!hits.size) {
      for (const comma of commas) {
        const hit = scoreAtCommas(band, [comma], threshold, summary ? 44.5 : 52.4);
        if (hit) hits.set(hit.score, hit);
      }
    }
    if (hits.size !== 1) continue;
    const hit = [...hits.values()][0];
    if (votes.has(hit.score)) {
      const previous = votes.get(hit.score);
      return previous.meanErr <= hit.meanErr ? previous : hit;
    }
    votes.set(hit.score, hit);
  }
  return null;
}



function readScoreCandidate(context) {
  const exactA = readScoreExact(context, 125);
  const exactB = readScoreExact(context, 135);
  if (exactA && exactA === exactB) {
    return {score: exactA, shiftX: 0, shiftY: 0, exact: true, meanErr: 0};
  }

  return readScoreAdaptive(context, false);
}

// Read the title window once. Summed-area tables avoid hundreds of canvas
// readbacks when the window has moved or the map is not in the reference set.
function titleMatcher(ctx) {
  const [left, top, width, height] = titleRegion;
  const padX = 70, padY = 26;
  const w = width + 2*padX, h = height + 2*padY, stride = w + 1;
  const {data} = ctx.getImageData(left-padX, top-padY, w, h);
  const tables = new Map();
  function tableFor(threshold) {
    if (tables.has(threshold)) return tables.get(threshold);
    const sums = new Uint32Array(stride * (h+1));
    for (let y = 0; y < h; y++) {
      let ink = 0;
      for (let x = 0; x < w; x++) {
        const p = (y*w+x)*4;
        ink += Math.min(data[p], data[p+1], data[p+2]) >= threshold;
        const i = (y+1)*stride+x+1;
        sums[i] = sums[i-stride] + ink;
      }
    }
    tables.set(threshold, sums);
    return sums;
  }
  return (dx, dy, threshold, maxError, gap) => {
    const sums = tableFor(threshold);
    const origin = (dy+padY)*stride+dx+padX;
    const count = (a,b,c,d) => sums[origin+d*stride+c] - sums[origin+b*stride+c]
      - sums[origin+d*stride+a] + sums[origin+b*stride+a];
    const density = count(0,0,width,height) / (width*height);
    if (density < 0.04 || density > 0.65) return null;
    const values = [];
    for (let row = 0; row < 8; row++) {
      const y = Math.floor(row*height/8), bottom = Math.floor((row+1)*height/8);
      for (let col = 0; col < 28; col++) {
        const x = Math.floor(col*width/28), right = Math.floor((col+1)*width/28);
        values.push(Math.round(15 * count(x,y,right,bottom) / ((bottom-y)*(right-x))));
      }
    }
    return closestWithError(values, mapSamples, maxError, gap);
  };
}

function readMapNameCandidate(context) {
  if (!context.allowTitle) return null;
  const matchAt = titleMatcher(context.ctx);
  const exact = matchAt(0, 0, 140, 1.65, 1);
  if (exact) return {mapName: exact.label, error: exact.error, exact: true};
  const coarse = [];
  for (const threshold of [140, 120, 160]) {
    for (let dy = -20; dy <= 20; dy += 10) {
      for (let dx = -48; dx <= 64; dx += 16) {
        const hit = matchAt(dx, dy, threshold, 2.35, 0);
        if (hit) coarse.push({error:hit.error, dx, dy, threshold});
      }
    }
  }
  coarse.sort((a,b) => a.error - b.error);
  let best = null;
  for (const spot of coarse.slice(0,3)) {
    for (let dy = spot.dy-6; dy <= spot.dy+6; dy += 3) {
      for (let dx = spot.dx-6; dx <= spot.dx+6; dx += 3) {
        const hit = matchAt(dx, dy, spot.threshold, 1.80, 0.70);
        if (hit && (!best || hit.error < best.error)) best = {mapName: hit.label, error: hit.error};
      }
    }
  }
  return best;
}

function detectContentBounds(image) {
  const natW = (image.naturalWidth || image.width);
  const natH = (image.naturalHeight || image.height);
  const probeW = Math.min(400, natW);
  const probeH = Math.max(1, Math.round(natH * probeW / natW));
  const canvas = document.createElement('canvas');
  canvas.width = probeW;
  canvas.height = probeH;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  ctx.drawImage(image, 0, 0, natW, natH, 0, 0, probeW, probeH);
  const {data} = ctx.getImageData(0, 0, probeW, probeH);

  const isBlackRow = (y) => {
    let black = 0;
    const base = y * probeW * 4;
    for (let x = 0; x < probeW; x++) {
      const p = base + x * 4;
      if (Math.max(data[p], data[p + 1], data[p + 2]) <= 8) black++;
    }
    return black / probeW >= 0.98;
  };

  let top = 0;
  let bottom = probeH - 1;
  const maxVTrim = Math.floor(probeH * 0.25);
  while (top < maxVTrim && isBlackRow(top)) top++;
  while (bottom > probeH - 1 - maxVTrim && bottom > top + 80 && isBlackRow(bottom)) bottom--;

  const isBlackCol = (x) => {
    let black = 0;
    const rows = bottom - top + 1;
    for (let y = top; y <= bottom; y++) {
      const p = (y * probeW + x) * 4;
      if (Math.max(data[p], data[p + 1], data[p + 2]) <= 8) black++;
    }
    return black / rows >= 0.98;
  };

  let left = 0;
  let right = probeW - 1;
  const maxHTrim = Math.floor(probeW * 0.25);
  while (left < maxHTrim && isBlackCol(left)) left++;
  while (right > probeW - 1 - maxHTrim && right > left + 120 && isBlackCol(right)) right--;

  // Trim thin uniform PC/tablet window titlebars or white/gray chrome at the very top edge.
  const spanW = right - left + 1;
  const rowStats = (y) => {
    let sum = 0;
    let sumSq = 0;
    for (let x = left; x <= right; x++) {
      const p = (y * probeW + x) * 4;
      const lum = 0.299 * data[p] + 0.587 * data[p + 1] + 0.114 * data[p + 2];
      sum += lum;
      sumSq += lum * lum;
    }
    const mean = sum / spanW;
    const variance = Math.max(0, sumSq / spanW - mean * mean);
    return {mean, std: Math.sqrt(variance)};
  };

  const maxTitlebar = Math.min(24, Math.floor((bottom - top + 1) * 0.065));
  let barEnd = top;
  while (barEnd < top + maxTitlebar) {
    const st = rowStats(barEnd);
    if (st.mean < 42 || st.std > 13) break;
    barEnd++;
  }
  if (barEnd > top) {
    const below = rowStats(Math.min(bottom, barEnd + 2));
    const barAvg = rowStats(top);
    if (below.std >= 16 || Math.abs(barAvg.mean - below.mean) >= 24) {
      top = barEnd;
    }
  }

  const sx = Math.round(left * natW / probeW);
  const sy = Math.round(top * natH / probeH);
  const sw = Math.round((right + 1) * natW / probeW) - sx;
  const sh = Math.round((bottom + 1) * natH / probeH) - sy;
  if (sw < 400 || sh < 240) {
    return {x: 0, y: 0, w: natW, h: natH};
  }
  return {x: sx, y: sy, w: sw, h: sh};
}

function drawCropToFrame(image, sx, sy, sw, sh) {
  const canvas = document.createElement('canvas');
  canvas.width = frameWidth;
  canvas.height = frameHeight;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  const clampedX = Math.max(0, Math.min((image.naturalWidth || image.width) - 1, sx));
  const clampedY = Math.max(0, Math.min((image.naturalHeight || image.height) - 1, sy));
  const clampedW = Math.max(1, Math.min((image.naturalWidth || image.width) - clampedX, sw));
  const clampedH = Math.max(1, Math.min((image.naturalHeight || image.height) - clampedY, sh));
  ctx.drawImage(image, clampedX, clampedY, clampedW, clampedH, 0, 0, frameWidth, frameHeight);
  return ctx;
}

// The score and squad share an anchor. Restore their canonical 1600 x 900
// coordinates after cropping, mild stretch or a phone safe-area displacement.
function alignScoreFraming(framing, hit) {
  if (hit.exact) return framing;
  const sx = Math.abs(hit.scaleX - 1) < 0.008 ? 1 : hit.scaleX;
  const sy = Math.abs(sx - hit.scaleY) < 0.026 ? sx : hit.scaleY;
  if (sx === 1 && sy === 1 && !hit.shiftX && !hit.shiftY) return framing;
  const canvas = document.createElement('canvas');
  canvas.width = frameWidth;
  canvas.height = frameHeight;
  const ctx = canvas.getContext('2d', {willReadFrequently: true});
  ctx.drawImage(framing.ctx.canvas, 504 - (504 + hit.shiftX) / sx, 416 - (416 + hit.shiftY) / sy,
    frameWidth / sx, frameHeight / sy);
  return {tag: 'score-aligned', allowTitle: framing.allowTitle, ctx};
}


function buildCandidateFramings(image, rect) {
  const ratio = rect.w / rect.h;
  const specs = [];
  const allowTitle = rect.h >= 340;
  const add = (tag, sx, sy, sw, sh) => {
    specs.push({tag, sx, sy, sw, sh, allowTitle});
  };

  if (ratio >= 1.755 && ratio <= 1.805) {
    add('full', rect.x, rect.y, rect.w, rect.h);
    if (ratio > targetAspectRatio + 0.01) {
      const cropW = rect.h * targetAspectRatio;
      add('center-hcrop', rect.x + (rect.w - cropW) / 2, rect.y, cropW, rect.h);
    } else if (ratio < targetAspectRatio - 0.01) {
      const cropH = rect.w / targetAspectRatio;
      add('center-vcrop', rect.x, rect.y + (rect.h - cropH) / 2, rect.w, cropH);
      add('bottom-vcrop', rect.x, rect.y + (rect.h - cropH), rect.w, cropH);
      add('top-vcrop', rect.x, rect.y, rect.w, cropH);
    }
  } else if (ratio < 1.755) {
    // Narrower screens (16:10, 3:2, 4:3 iPad, windowed): preserve UI aspect ratio with match-width 16:9 crops first.
    const cropH = Math.min(rect.h, rect.w / targetAspectRatio);
    add('narrow-center', rect.x, rect.y + (rect.h - cropH) / 2, rect.w, cropH);
    add('narrow-bottom', rect.x, rect.y + (rect.h - cropH), rect.w, cropH);
    add('narrow-top', rect.x, rect.y, rect.w, cropH);
    add('narrow-fit', rect.x, rect.y, rect.w, rect.h);
  } else {
    // Wider screens (19.5:9, 20:9, 21:9 phones): try centered 16:9 AND safe-area / edge-aligned left & right crops.
    const cropW = Math.min(rect.w, rect.h * targetAspectRatio);
    const safeOffset = Math.min(Math.round(rect.w * 0.03), Math.max(0, rect.w - cropW));
    add('wide-center', rect.x + (rect.w - cropW) / 2, rect.y, cropW, rect.h);
    add('wide-left', rect.x, rect.y, cropW, rect.h);
    if (safeOffset > 4) add('wide-left-safe', rect.x + safeOffset, rect.y, cropW, rect.h);
    add('wide-right', rect.x + rect.w - cropW, rect.y, cropW, rect.h);
    if (safeOffset > 4) add('wide-right-safe', rect.x + rect.w - cropW - safeOffset, rect.y, cropW, rect.h);
  }

  const cache = new Map();
  return specs.map((spec) => ({
    ...spec,
    get ctx() {
      if (!cache.has(spec.tag)) {
        cache.set(spec.tag, drawCropToFrame(image, spec.sx, spec.sy, spec.sw, spec.sh));
      }
      return cache.get(spec.tag);
    }
  }));
}

async function openImage(file) {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function recognizeManeScreenshot(file) {
  return recognizeManeImage(await openImage(file));
}

export function recognizeManeImage(image) {
  if ((image.naturalWidth || image.width) < 400 || (image.naturalHeight || image.height) < 240) return null;

  const rect = detectContentBounds(image);
  const ratio = rect.w / rect.h;
  if (ratio < 1.15 || ratio > 3.1) return null;

  const framings = buildCandidateFramings(image, rect);

  const scoreOrder = framings.filter((f) => !f.tag.startsWith('wide-right'));
  let bestScore = null;
  let scoreFraming = null;
  for (const framing of scoreOrder) {
    const hit = readScoreCandidate(framing.ctx);
    if (!hit) continue;
    bestScore = hit;
    scoreFraming = alignScoreFraming(framing, hit);
    break;
  }
  if (!bestScore) {
    for (const framing of framings.filter((f) => !f.tag.startsWith('wide-left'))) {
      const summary = readScoreAdaptive(framing.ctx, true);
      if (summary) return {layout: 'score-only', score: summary.score, slots: [], mapName: ''};
    }
  }

  // Order framings for map title (prefers full, center, right-aligned for wide screens).
  const mapOrder = framings.filter((f) => !f.tag.startsWith('wide-left'));
  if (scoreFraming && !mapOrder.includes(scoreFraming)) mapOrder.unshift(scoreFraming);
  let bestMap = null;
  let mapFraming = null;
  for (const framing of mapOrder) {
    const hit = readMapNameCandidate(framing);
    if (!hit) continue;
    if (!bestMap || hit.error < bestMap.error) {
      bestMap = hit;
      mapFraming = framing;
    }
    if (hit.exact && hit.error <= 1.15) break;
  }

  // Pick left/center framing for squad cards (never a right-anchored wide crop).
  const safeMapFraming = mapFraming && !mapFraming.tag.startsWith('wide-right') ? mapFraming : null;
  const cardFraming = scoreFraming || safeMapFraming || framings[0];
  let slots = identifyManeSquad(cardFraming.ctx);

  // If score wasn't located or squad yielded few cards, scan other left/center framings for best squad match.
  const currentChars = slots.filter((s) => s.character).length;
  if ((!bestScore && currentChars < 4) || currentChars === 0) {
    let bestCount = currentChars;
    for (const framing of scoreOrder) {
      if (framing === cardFraming) continue;
      const altSlots = identifyManeSquad(framing.ctx);
      const count = altSlots.filter((s) => s.character).length;
      if (count > bestCount) {
        bestCount = count;
        slots = altSlots;
      }
      if (bestCount === 4) break;
    }
  }

  const mapName = bestMap?.mapName || '';
  const score = bestScore?.score || '';
  if (!mapName && !score && !slots.some((s) => s.character)) return null;
  return {mapName, score, slots};
}
