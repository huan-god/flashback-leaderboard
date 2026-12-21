import { identifyFlashbackSquad } from './squad-screenshot.js';
import {victoryTitles, stageTitles} from './flashback-screenshot-signatures.js';

import {roundShapes} from './flashback-round-shapes.js';

const titleColumns = 24;
const titleRows = 8;

function detectContentBounds(image) {
  const natW = image.naturalWidth || image.width;
  const natH = image.naturalHeight || image.height;
  const probeW = Math.min(400, natW);
  const probeH = Math.max(1, Math.round(natH * probeW / natW));
  const probe = document.createElement('canvas');
  probe.width = probeW;
  probe.height = probeH;
  const pCtx = probe.getContext('2d', {willReadFrequently: true});
  pCtx.drawImage(image, 0, 0, natW, natH, 0, 0, probeW, probeH);
  const {data} = pCtx.getImageData(0, 0, probeW, probeH);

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
  const maxV = Math.floor(probeH * 0.25);
  while (top < maxV && isBlackRow(top)) top++;
  while (bottom > probeH - 1 - maxV && bottom > top + 80 && isBlackRow(bottom)) bottom--;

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
  const maxH = Math.floor(probeW * 0.25);
  while (left < maxH && isBlackCol(left)) left++;
  while (right > probeW - 1 - maxH && right > left + 120 && isBlackCol(right)) right--;

  const sx = Math.round(left * natW / probeW);
  const sy = Math.round(top * natH / probeH);
  const sw = Math.round((right + 1) * natW / probeW) - sx;
  const sh = Math.round((bottom + 1) * natH / probeH) - sy;
  if (sw < 360 || sh < 190) return {x: 0, y: 0, w: natW, h: natH};
  return {x: sx, y: sy, w: sw, h: sh};
}

function pixelsFor(image, rect) {
  const canvas = document.createElement('canvas');
  const scale = Math.min(1, Math.min(960 / rect.w, Math.max(720 / rect.w, 405 / rect.h)));
  canvas.width = Math.round(rect.w * scale);
  canvas.height = Math.round(rect.h * scale);
  const context = canvas.getContext('2d', {willReadFrequently: true});
  context.drawImage(image, rect.x, rect.y, rect.w, rect.h, 0, 0, canvas.width, canvas.height);
  const {width, height, data} = context.getImageData(0, 0, canvas.width, canvas.height);
  const stride = width + 1;
  const bright = new Uint32Array(stride * (height + 1));
  const shade = new Uint8Array(width * height);
  const histogram = new Uint32Array(256);
  for (let i = 0; i < shade.length; i++) {
    const p = 4 * i;
    shade[i] = 0.299 * data[p] + 0.587 * data[p+1] + 0.114 * data[p+2];
    histogram[shade[i]]++;
  }
  // The brightest 0.2% of pixels estimate the white level of a dimmed capture.
  let white = 255, n = 0;
  while (white > 90 && (n += histogram[white]) < shade.length * 0.002) white--;
  const threshold = Math.round(white * 0.67);
  for (let y = 0; y < height; y++) {
    let sum = 0;
    for (let x = 0; x < width; x++) {
      sum += shade[y * width + x] >= threshold ? 1 : 0;
      const j = (y + 1) * stride + x + 1;
      bright[j] = sum + bright[j - stride];
    }
  }
  return {width, height, data, shade, bright, stride, scale, white};
}

function brightCount(pixels, left, top, right, bottom) {
  const {bright, stride} = pixels;
  return bright[bottom * stride + right] - bright[top * stride + right] -
    bright[bottom * stride + left] + bright[top * stride + left];
}

function titleInkError(pixels, {x,y,w,h}, limit) {
  // Compute each cell only once, irrespective of the number of title samples.
  const errors = new Int16Array(titleTemplates.length);
  let i = 0;
  let best = 0;
  for (let row = 0; row < titleRows; row++) {
    const top = y + Math.floor(row * h / titleRows);
    const bottom = y + Math.floor((row + 1) * h / titleRows);
    for (let col = 0; col < titleColumns; col++, i++) {
      const left = x + Math.floor(col * w / titleColumns);
      const right = x + Math.floor((col + 1) * w / titleColumns);
      const count = brightCount(pixels, left, top, right, bottom);
      const actual = Math.round(15 * count / ((right - left) * (bottom - top)));
      best = Infinity;
      for (let k = 0; k < errors.length; k++) {
        errors[k] += Math.abs(actual - titleTemplates[k][i]);
        if (errors[k] < best) best = errors[k];
      }
      if (best >= limit) return best;
    }
  }
  return best;
}

const titleTemplates = victoryTitles.map((row) => Array.from(row, (v) => Number.parseInt(v, 16)));
function findVictoryTitle(pixels) {
  const {width, height} = pixels;
  let best = null;
  let bestError = titleColumns * titleRows * 3.4;
  function compare(box) {
    const {x,y,w,h} = box;
    if (x < 0 || y < 0 || x + w >= width || y + h >= height) return;
    const density = brightCount(pixels, x, y, x + w, y + h) / (w * h);
    if (density < 0.12 || density > 0.4) return;
    // The four white characters sit on an isolated line with dark space above.
    const top = Math.max(0, y - Math.round(h / 4));
    if (y > top && brightCount(pixels,x,top,x+w,y) > w * (y - top) * 0.08) return;
    const q = Math.floor(w / 4);
    if (brightCount(pixels,x,y,x+q,y+h) < q*h*0.07 ||
        brightCount(pixels,x+w-q,y,x+w,y+h) < q*h*0.07) return;
    const error = titleInkError(pixels,box,bestError);
    if (error < bestError) {
      bestError = error;
      best = box;
    }
  }
  const minW = Math.max(48, Math.round(Math.min(width * 0.09, height * 0.22)));
  const maxW = Math.min(width * 0.42, height * 0.65);
  for (let w = minW; w <= maxW; w += 5) {
    const h = Math.round(w * 0.246);
    for (let y = 1; y < height * 0.55; y += 4) {
      for (let x = 0; x < width * 0.54 && x + w < width; x += 4) compare({x,y,w,h});
    }
  }
  if (!best) return null;
  const coarse = best;
  for (let dy = -4; dy <= 4; dy++) {
    for (let dx = -4; dx <= 4; dx++) {
      for (let dw = -5; dw <= 5; dw += 2) {
        for (let dh = -3; dh <= 3; dh += 2) {
          compare({x:coarse.x+dx,y:coarse.y+dy,w:coarse.w+dw,h:coarse.h+dh});
        }
      }
    }
  }
  return bestError <= titleColumns * titleRows * 2.04 ? best : null;
}

function relativeBox(anchor, x, y, w, h) {
  return {
    x: Math.round(anchor.x + anchor.w * x), y: Math.round(anchor.y + anchor.w * y),
    w: Math.round(anchor.w * w), h: Math.round(anchor.w * h)
  };
}

function boxFits(pixels, {x,y,w,h}) {
  return x >= 0 && y >= 0 && w > 0 && h > 0 && x+w <= pixels.width && y+h <= pixels.height;
}

function stageTitleSignature(pixels, box, threshold) {
  const values=[];
  for(let row=0;row<7;row++) {
    const y0=box.y+Math.floor(row*box.h/7), y1=box.y+Math.floor((row+1)*box.h/7);
    for(let col=0;col<24;col++) {
      const x0=box.x+Math.floor(col*box.w/24), x1=box.x+Math.floor((col+1)*box.w/24);
      let ink=0;
      for(let y=y0;y<y1;y++) for(let x=x0;x<x1;x++) if(pixels.shade[y*pixels.width+x]>=threshold)ink++;
      values.push(Math.round(15*ink/((y1-y0)*(x1-x0))));
    }
  }
  return values;
}

function hasStageTitle(pixels, title) {
  for (const dx of [-0.105,-0.09,-0.075]) {
    const region=relativeBox(title,dx,0.603,0.375,0.147);
    if (!boxFits(pixels,region)) continue;
    for (const threshold of [0.46 * pixels.white, 0.51 * pixels.white, 0.41 * pixels.white]) {
      const signature = stageTitleSignature(pixels, region, threshold);
      const ink = signature.reduce((total, value) => total + value, 0);
      if (ink >= signature.length && findClosest(signature, stageTitles, 2.5, 0)) return true;
    }
  }
  return false;
}

function stageNumber(pixels, anchor, threshold) {
  const box = relativeBox(anchor, 0.39, 0.632, 0.218, 0.119);
  if (!boxFits(pixels, box)) return null;
  const strokes = [];
  let previous = false;
  let run = 0;
  for (let x = box.x; x < box.x + box.w; x++) {
    let ink = 0;
    for (let y = box.y; y < box.y + box.h; y++) if (pixels.shade[y*pixels.width+x] >= threshold) ink++;
    const drawn = ink >= box.h * 0.52;
    if (drawn && !previous) strokes.push(x);
    run = drawn ? run + 1 : 0;
    if (run > Math.max(3, anchor.w * 0.028)) return null;
    previous = drawn;
  }
  if (strokes.length < 1 || strokes.length > 3) return null;
  const first = (strokes[0] - anchor.x) / anchor.w;
  if (first < 0.405 || first > 0.483) return null;
  const gaps = strokes.slice(1).map((x,i)=>x-strokes[i]);
  if (gaps.some((gap) => gap < anchor.w * 0.028 || gap > anchor.w * 0.066)) return null;
  return strokes.length;
}

function readStage(pixels,title) {
  // Small, anti-aliased Roman numerals are often darker than the stage name.
  // Agree at several thresholds; abstain if stroke counts conflict.
  const box=relativeBox(title,0.39,0.632,0.218,0.119);
  if (!boxFits(pixels,box)) return null;
  const levels=[];
  for (let y=box.y;y<box.y+box.h;y++) {
    for (let x=box.x;x<box.x+box.w;x++) levels.push(pixels.shade[y*pixels.width+x]);
  }
  levels.sort((a,b)=>a-b);
  const bg=levels[Math.floor(levels.length*0.4)];
  const peak=levels[Math.floor(levels.length*0.98)];
  if (peak-bg < pixels.white*0.105) return null;
  const votes = [0.37,0.45,0.53,0.61].map(f=>stageNumber(pixels,title,bg+(peak-bg)*f)).filter(Boolean);
  if (votes.length<2 || votes.some(v=>v!==votes[0])) return null;
  return votes[0];
}

// Read the glyph's antialiased ink, as a binary mask loses fine diagonals in
// compressed 8-12 px text. Trim to ink bounds before resampling onto an 8x12 grid.
function glyphSignature(pixels, box, threshold, floor, ceiling) {
  const {x,y,w,h} = box;
  const {width,shade} = pixels;
  let left = x+w, right = x-1, top = y+h, bottom = y-1;
  for (let xx=x; xx<x+w; xx++) {
    let ink = false;
    for (let yy=y; yy<y+h; yy++) {
      if (shade[yy*width + xx] < threshold) continue;
      ink = true;
      left = Math.min(left,xx);
      right = Math.max(right,xx);
      top = Math.min(top,yy);
      bottom = Math.max(bottom,yy);
    }
    if (!ink && right >= left) break; // gap before the following 回
  }
  const gw = right-left+1, gh = bottom-top+1;
  if (gh<5 || gw<2 || gw>gh*1.2) return null;
  const values = [];
  // Softly clip dark background and average each cell with subpixel weights.
  for (let row=0; row<12; row++) {
    for (let col=0; col<8; col++) {
      let sum = 0;
      for (let dy=0; dy<3; dy++) {
        const yy = top + Math.floor((row+(dy+0.5)/3)*gh/12);
        for (let dx=0; dx<3; dx++) {
          const xx = left + Math.floor((col+(dx+0.5)/3)*gw/8);
          sum += Math.max(0, Math.min(1,(shade[yy*width+xx]-floor)/(ceiling-floor)));
        }
      }
      values.push(Math.round(sum * 15 / 9));
    }
  }
  return {left,top,gw,gh,values};
}

function findClosest(input, references, maximumError, minimumGap) {
  const errorByValue = new Map();
  for (const [value, reference] of references) {
    let difference=0;
    for (let i=0;i<input.length;i++) difference += Math.abs(input[i]-Number.parseInt(reference[i],16));
    const mean=difference/input.length;
    errorByValue.set(value,Math.min(errorByValue.get(value)??Infinity,mean));
  }
  const [best,next]=[...errorByValue.entries()].sort((a,b)=>a[1]-b[1]);
  return best && best[1]<=maximumError && (!next || next[1]-best[1]>=minimumGap) ? best : null;
}

function roundGlyphs(pixels, anchor) {
  const box=relativeBox(anchor,0.207,0.266,0.146,0.161);
  if (!boxFits(pixels,box)) return [];
  const levels=[];
  for (let y=box.y;y<box.y+box.h;y++) {
    for (let x=box.x;x<box.x+box.w;x++) levels.push(pixels.shade[y*pixels.width+x]);
  }
  levels.sort((a,b)=>a-b);
  const bg=levels[Math.floor(levels.length*0.3)];
  const peak=levels[Math.floor(levels.length*0.98)];
  if (peak-bg<40) return [];
  const out=[];
  for (const fraction of [0.37,0.48,0.58]) {
    const v=glyphSignature(pixels,box,bg+fraction*(peak-bg),bg+.1*(peak-bg),peak);
    if (!v) continue;
    const cx=(v.left+v.gw/2-anchor.x)/anchor.w, cy=(v.top+v.gh/2-anchor.y)/anchor.w;
    if (cx<0.26 || cx>0.315 || cy<0.295 || cy>0.369 ||
        v.gh<anchor.w*0.048 || v.gh>anchor.w*0.105 || v.gw>anchor.w*0.083) continue;
    out.push(v.values);
  }
  return out;
}

function unitVector(values) {
  const avg = values.reduce((s,v)=>s+v,0)/values.length;
  const centered = values.map(v=>v-avg);
  const norm = Math.hypot(...centered) || 1;
  return centered.map(v=>v/norm);
}

// A second, smoothed reference compensates for the blur in resized chat previews.
function softenedGlyph(values) {
  return values.map((value,i)=>{
    const x=i%8,y=Math.floor(i/8);
    let sum=0;
    for(let dx=-1;dx<=1;dx++) for(let dy=-1;dy<=1;dy++) {
      if(x+dx<0 || x+dx>=8 || y+dy<0 || y+dy>=12) continue;
      sum+=values[i+dx+dy*8]*(2-Math.abs(dx))*(2-Math.abs(dy));
    }
    return sum/16;
  });
}
const roundTemplates = roundShapes.map(group=>group.flatMap(hex=>{
  const values=Array.from(hex,c=>Number.parseInt(c,16));
  return [unitVector(values),unitVector(softenedGlyph(values))];
}));

function roundNumber(pixels,anchor) {
  const glyphs = roundGlyphs(pixels,anchor).map(unitVector);
  if (!glyphs.length) return null;
  const scores = roundTemplates.map((refs,digit)=>{
    let score = -1;
    for (const shape of glyphs) {
      for (const ref of refs) {
        let correlation = 0;
        for (let i=0; i<shape.length; i++) correlation += shape[i]*ref[i];
        score = Math.max(score,correlation);
      }
    }
    return {digit,score};
  });
  scores.sort((a,b)=>b.score-a.score);
  const [best,runnerUp]=scores;
  // 7–9 are negative controls. Never turn them into a valid submission.
  return best.digit<=6 && best.score>=0.62 && best.score-runnerUp.score>=0.075 ? best.digit : null;
}

async function decode(file) {
  const url=URL.createObjectURL(file);
  try {
    const image=new Image();
    image.src=url;
    await image.decode();
    return image;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export async function recognizeFlashbackScreenshot(file) {
  const image=file instanceof Blob ? await decode(file) : file;
  if ((image.naturalWidth || image.width)<360 || (image.naturalHeight || image.height)<190) return null;
  const rect=detectContentBounds(image);
  const aspectRatio = rect.w / rect.h;
  if (aspectRatio < 0.9 || aspectRatio > 3.6) return null;
  const pixels=pixelsFor(image, rect);
  const title=findVictoryTitle(pixels);
  if (!title || !hasStageTitle(pixels,title)) return null;
  return {
    stage:readStage(pixels,title),
    rounds:roundNumber(pixels,title),
    slots:identifyFlashbackSquad(pixels,title)
  };
}
