// Selection coordinates are fractions of the original decoded image. No upload here.
export function selectProofArea(image, en, onRead) {
  const dialog = document.createElement('dialog');
  const label = en ? 'Select the game screen' : '框选游戏画面';
  dialog.className = 'proof-crop';
  dialog.setAttribute('aria-label', label);
  dialog.innerHTML = `
    <h3>${label}</h3>
    <p>${en ? 'Drag a box or tap two opposite corners around the whole results screen. This only affects recognition. The full screenshot will be submitted.' : '拖动框选，或依次点两个对角。请保留完整结算画面。选区只用于识别，投稿仍使用整张截图。'}</p>
    <canvas tabindex="0" aria-label="${en ? 'Arrow keys move the box. Shift and arrows resize it.' : '方向键移动选区，Shift 加方向键调整大小。'}"></canvas>
    <p class="crop-size" role="status"></p>
    <div class="crop-actions">
      <button type="button" class="text-link-btn" data-full>${en ? 'Full image' : '恢复全图'}</button>
      <button type="button" class="outline-btn" data-cancel>${en ? 'Cancel' : '取消'}</button>
      <button type="button" class="copper-btn" data-read>${en ? 'Read again' : '重新识别'}</button>
    </div>`;
  const canvas = dialog.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const action = dialog.querySelector('[data-read]');
  const width = image.naturalWidth, height = image.naturalHeight;
  const ratio = Math.min(1, 1600 / Math.max(width, height));
  canvas.width = Math.max(1, Math.round(width * ratio));
  canvas.height = Math.max(1, Math.round(height * ratio));
  const full = {x:0, y:0, w:1, h:1};
  let box = {...full}, anchor = null, pointer = null, secondTap = false;
  const within = n => Math.min(1, Math.max(0, n));
  function point(event) {
    const r = canvas.getBoundingClientRect();
    return {x:within((event.clientX-r.left)/r.width), y:within((event.clientY-r.top)/r.height)};
  }
  function paint() {
    const w = canvas.width, h = canvas.height;
    const x = w*box.x, y = h*box.y, bw = w*box.w, bh = h*box.h;
    ctx.drawImage(image, 0, 0, w, h);
    ctx.fillStyle = 'rgba(0,0,0,.64)';
    ctx.beginPath();
    ctx.rect(0, 0, w, h);
    ctx.rect(x, y, bw, bh);
    ctx.fill('evenodd');
    ctx.strokeStyle = '#ffe2a5';
    ctx.lineWidth = Math.max(2, w / 320);
    ctx.strokeRect(x, y, bw, bh);
    const px = Math.round(width*box.w), py = Math.round(height*box.h);
    action.disabled = Math.min(px,py) < 140 || Math.max(px,py) < 280;
    dialog.querySelector('.crop-size').textContent = action.disabled
      ? (en ? 'Select a larger area or tap the opposite corner.' : '请扩大选区，或点击另一个对角。')
      : px + ' × ' + py + ' px';
  }
  function adjust(event) {
    const {x,y} = point(event);
    box = {x:Math.min(x,anchor.x), y:Math.min(y,anchor.y), w:Math.abs(x-anchor.x), h:Math.abs(y-anchor.y)};
    paint();
  }
  canvas.onpointerdown = event => {
    if (pointer !== null || event.button !== 0) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    secondTap = !!anchor;
    anchor ||= point(event);
    adjust(event);
  };
  canvas.onpointermove = event => { if (pointer === event.pointerId) adjust(event); };
  canvas.onpointerup = event => {
    if (pointer !== event.pointerId) return;
    adjust(event);
    pointer = null;
    if (secondTap || Math.max(box.w, box.h) > 0.03) anchor = null;
  };
  canvas.onpointercancel = () => { pointer = anchor = null; };
  canvas.onkeydown = event => {
    const step = event.altKey ? 0.002 : 0.02;
    const delta = {ArrowLeft:[-step,0], ArrowRight:[step,0], ArrowUp:[0,-step], ArrowDown:[0,step]}[event.key];
    if (!delta) return;
    event.preventDefault();
    anchor = null;
    if (event.shiftKey) {
      box.w = Math.min(1-box.x, Math.max(0.05, box.w + delta[0]));
      box.h = Math.min(1-box.y, Math.max(0.05, box.h + delta[1]));
    } else {
      box.x = Math.min(1-box.w, within(box.x + delta[0]));
      box.y = Math.min(1-box.h, within(box.y + delta[1]));
    }
    paint();
  };
  dialog.onkeydown = event => event.stopPropagation();
  dialog.querySelector('[data-full]').onclick = () => { box = {...full}; anchor = null; paint(); };
  dialog.querySelector('[data-cancel]').onclick = () => dialog.close();
  dialog.onclose = () => dialog.remove();
  action.onclick = () => {
    dialog.close();
    onRead(box.w === 1 && box.h === 1 ? null : box);
  };
  document.body.append(dialog);
  paint();
  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open','');
    dialog.close = () => dialog.remove();
  }
}
