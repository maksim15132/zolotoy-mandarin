const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
function toggleMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});

// Face rectangles in the original photos, expressed as fractions of image width.
const portraits = [
  ['43', .35, .145, .31],
  ['48', .30, .015, .365],
  ['52', .217, .02, .46],
  ['56', .22, .04, .49],
  ['59', .421, .38, .223],
];
const reels = Array.from(document.querySelectorAll('canvas'), el => el.getContext('2d'));
const lever = document.querySelector('.lever');
const statusLine = document.querySelector('output');
const positions = [0, 2, 4];
const count = portraits.length;
const { width, height } = reels[0].canvas;

function paint(ctx, position) {
  const first = Math.floor(position);
  const offset = Math.round((first - position) * height);
  for (let row = 0; row < (offset ? 2 : 1); row++) {
    const [photo, x, y, size] = portraits[(first + row) % count];
    const w = photo.naturalWidth;
    ctx.drawImage(photo, x*w, y*w, size*w, size*w*height/width,
      0, offset + row*height, width, height);
  }
  const shadow = ctx.createLinearGradient(0, 0, 0, height);
  shadow.addColorStop(0, '#260e00ad');
  shadow.addColorStop(.17, 'transparent');
  shadow.addColorStop(.83, 'transparent');
  shadow.addColorStop(1, '#260e00ad');
  ctx.fillStyle = shadow;
  ctx.fillRect(0, 0, width, height);
}

function spin() {
  if (lever.disabled) return;
  lever.disabled = true;
  statusLine.textContent = 'Крутим…';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) lever.animate([
    {transform:'perspective(600px) rotateX(0deg)'},
    {transform:'perspective(600px) rotateX(-72deg)', offset:.43},
    {transform:'perspective(600px) rotateX(0deg)'}
  ], {duration:540, easing:'ease-in-out'});
  const targets = positions.map(() => Math.floor(Math.random()*count));
  const start = performance.now();
  function tick(now) {
    let done = true;
    reels.forEach((ctx, i) => {
      const progress = reduced ? 1 : Math.min(1, Math.max(0, now-start)/(1450+i*440));
      if (progress < 1) done = false;
      const end = targets[i] + count*(3+i);
      paint(ctx, progress === 1 ? targets[i] : positions[i]+(end-positions[i])*(1-(1-progress)**2));
    });
    if (!done) return requestAnimationFrame(tick);
    positions.splice(0, 3, ...targets);
    statusLine.textContent = ['','Джекпот!','Два совпали!','Ещё раз?'][new Set(targets).size];
    lever.disabled = false;
  }
  requestAnimationFrame(tick);
}

Promise.all(portraits.map(async portrait => {
  const photo = new Image();
  photo.src = 'images/слоты/photo_2026-12-13_20-26-' + portrait[0] + '.jpg';
  await photo.decode();
  portrait[0] = photo;
})).then(() => {
  reels.forEach((ctx, i) => paint(ctx, positions[i]));
  statusLine.textContent = 'Нажми на рычаг →';
  lever.onclick = spin;
  lever.disabled = false;
}).catch(() => { statusLine.textContent = 'Обнови страницу'; });
