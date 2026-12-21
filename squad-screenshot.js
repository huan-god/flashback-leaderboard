import { squadPortraits, squadPsychubes, squadIconExtras } from './squad-screenshot-signatures.js';
import { psychubeSamples } from './mane-screenshot-signatures.js';

// Precompute only small, quantized color grids. No requests for card artwork or uploaded images.
// Quantized components are multiples of 17, so 1 can mark a transparent cell.
const transparent = 1;
function template(name, hex, stride = 18) {
  const colors = Uint8Array.from(hex, c => c === '-' ? transparent : parseInt(c, 16) * 17);
  return { name, colors, stride, offsets: [0] };
}

const portraits = squadPortraits.map(([name, hex]) => template(name, hex));
const icons = [...psychubeSamples, ...squadIconExtras].map(([name, hex]) => template(name, hex));
for (const [name, hex] of squadPsychubes) {
  // Keep one thumbnail and only the offsets of its valid 6x6 windows.
  const ref = template(name, hex, 30);
  ref.offsets = [];
  for (let dy = 0; dy <= 4; dy++) for (let dx = 0; dx <= 4; dx++) {
    const offset = dy * 30 + dx * 3;
    let holes = 0;
    for (let row = 0; row < 6; row++) {
      for (let col = 0; col < 6; col++) {
        if (ref.colors[offset + row * 30 + col * 3] === transparent) holes++;
      }
    }
    if (holes <= 5) ref.offsets.push(offset);
  }
  if (ref.offsets.length) icons.push(ref);
}

// Average a few uniformly spaced pixels in each grid cell. Bound the work even for 4K images.
function grid({data, width, height}, cx, cy, w, h, rows) {
  const left = cx - w / 2, top = cy - h / 2;
  if (left < 0 || top < 0 || left + w > width || top + h > height || w < 6 || h < rows) return null;
  const values = new Uint8Array(6 * rows * 3);
  const n = rows === 9 ? 6 : 4;
  let i = 0, low = 255, high = 0;
  for (let r = 0; r < rows; r++) for (let c = 0; c < 6; c++) {
    let red = 0, green = 0, blue = 0;
    for (let a = 0; a < n; a++) {
      const y = Math.floor(top + (r + (a + 0.5) / n) * h / rows);
      for (let b = 0; b < n; b++) {
        const x = Math.floor(left + (c + (b + 0.5) / n) * w / 6);
        const p = (y * width + x) * 4;
        red += data[p];
        green += data[p + 1];
        blue += data[p + 2];
      }
    }
    values[i++] = Math.round(red / (n * n));
    values[i++] = Math.round(green / (n * n));
    values[i++] = Math.round(blue / (n * n));
    const light = (red + green + blue) / (3 * n * n);
    low = Math.min(light, low);
    high = Math.max(light, high);
  }
  return high - low >= (rows === 9 ? 40 : 26) ? values : null;
}

function compare(values, {colors, stride, offsets}, limit) {
  let best = Infinity;
  windowLoop: for (const offset of offsets) {
    let error = 0, used = 0;
    const cap = Math.min(best, limit) * values.length;
    for (let i = 0, start = offset; i < values.length; i += 18, start += stride) {
      for (let j = 0; j < 18; j++) {
        const value = colors[start+j];
        if (value === transparent) continue;
        error += Math.abs(value - values[i+j]);
        used++;
      }
      if (error > cap) continue windowLoop;
    }
    if (used) best = Math.min(best, error / used);
  }
  return best;
}

// Require both a low absolute error and a clear lead over all *different* labels.
function match(variants, references, maxError, gap) {
  let best = null, second = Infinity;
  for (const {values, ...position} of variants) {
    if (!values) continue;
    for (const ref of references) {
      const error = compare(values, ref, Math.min(second, maxError + gap + 5));
      if (error >= second) continue;
      if (!best || error < best.error) {
        if (best && best.name !== ref.name) second = best.error;
        best = {name: ref.name, error, position, ref};
      } else if (ref.name !== best.name) {
        second = error;
      }
    }
  }
  return best && best.error <= maxError && second - best.error >= gap && best.error <= 0.75 * second ? best : null;
}

function portraitAt(pixels, cx, cy, w) {
  const variants = [];
  const measure = (x, y) => grid(pixels, x, y, w * 0.68, w * 1.06, 9);
  for (const dx of [0, -0.05, 0.05, -0.10, 0.10]) for (const dy of [0, -0.05, 0.05]) {
    const x = cx + dx * w, y = cy + dy * w;
    variants.push({values: measure(x, y), x, y});
  }
  const hit = match(variants, portraits, 17, 6);
  if (!hit) return null;
  const {x, y} = hit.position;
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) {
    const ax = x + i * 0.0125 * w, ay = y + j * 0.0125 * w;
    const values = measure(ax, ay);
    if (!values) continue;
    const error = compare(values, hit.ref, hit.error);
    if (error < hit.error) {
      hit.position = {x: ax, y: ay};
      hit.error = error;
    }
  }
  return hit;
}

function iconAt(pixels, cx, cy, w) {
  const variants = [];
  for (const dx of [0, -0.022, 0.022]) for (const dy of [0, -0.022, 0.022, -0.044, 0.044]) {
    variants.push({values: grid(pixels, cx + dx*w, cy + dy*w, 0.18*w, 0.18*w, 6)});
  }
  return match(variants, icons, 15, 5)?.name || '';
}

function squad(pixels, positions, w, flashback) {
  const cards = positions.map(([x, y]) => portraitAt(pixels, x, y, w));
  return cards.map((card, slot) => {
    // Repeated candidates on a battle statistics page are not a valid squad.
    if (!card || cards.some((other, i) => i !== slot && other?.name === card.name)) {
      return {character: '', psychube: ''};
    }
    const {x, y} = card.position;
    const cx = flashback ? x : x - 0.014 * w;
    const cy = y + (flashback ? 1.25 : 1.365) * w;
    return {character: card.name, psychube: iconAt(pixels, cx, cy, w)};
  });
}

export function identifyManeSquad(ctx) {
  // The score alignment already normalized this frame. Only copy the four cards.
  const left = 175, top = 515;
  const positions = [268, 428, 588, 748].map(x => [x - left, 626 - top]);
  return squad(ctx.getImageData(left, top, 680, 350), positions, 137, false);
}

export function identifyFlashbackSquad(pixels, title) {
  const w = title.w;
  const rows = [0, 0.211, 0.107, 0];
  let best = null, count = -1;
  // Score each whole row together so different possible alignments cannot mix slots.
  for (const base of [1.68, 2.055]) {
    const positions = rows.map((dy, i) => [
      title.x + (base + 0.599 * i) * w,
      title.y + (0.455 + dy) * w
    ]);
    const slots = squad(pixels, positions, 0.534 * w, true);
    const hits = slots.filter(slot => slot.character).length;
    if (hits > count) {
      count = hits;
      best = slots;
    }
    if (count === 4) break;
  }
  return best;
}

