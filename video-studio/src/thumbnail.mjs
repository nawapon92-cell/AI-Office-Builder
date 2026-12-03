// YouTube thumbnail (1280x720) for an episode: reuses the episode's field layers + characters.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { chibi, shadowFigure } from './lib/chibi.mjs';

const ep = process.argv[2] || 'ep01';
const root = path.resolve('.');
const { CAST } = await import(`./episodes/${ep}/cast.mjs`);
const man = JSON.parse(fs.readFileSync(`out/${ep}/manifest.json`, 'utf8'));
const L = Object.fromEntries(man.layers.field_night.layers.filter((l) => l !== 'ACTORS').map((l) => [l.id, l.src]));
const b64 = (f) => 'data:image/png;base64,' + fs.readFileSync(path.join('out/assets', f)).toString('base64');
const font = (w) => `@font-face{font-family:Kanit;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/kanit/files/kanit-thai-${w}-normal.woff2`).toString('base64')}) format('woff2');unicode-range:U+0E01-0E5B;}
@font-face{font-family:Kanit;font-weight:${w};src:url(data:font/woff2;base64,${fs.readFileSync(`node_modules/@fontsource/kanit/files/kanit-latin-${w}-normal.woff2`).toString('base64')}) format('woff2');}`;

const horror = `@font-face{font-family:Chonburi;src:url(data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource/chonburi/files/chonburi-thai-400-normal.woff2').toString('base64')}) format('woff2');unicode-range:U+0E01-0E5B;}
@font-face{font-family:Chonburi;src:url(data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource/chonburi/files/chonburi-latin-400-normal.woff2').toString('base64')}) format('woff2');}`;

const strip = (c) => { const { name, ...r } = c; return r; };
const boss = chibi({ ...strip(CAST.boss), eyes: 'wide', mouth: 'o', candle: 'R', armR: 'hold', x: 1180, y: 1110, scale: 2.9 }, 'sticker');
const shadow = shadowFigure({ x: 1740, y: 1010, scale: 1.3, opacity: 0.97 });

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${font(800)}${font(900)}${horror}
html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#000}
.l{position:absolute;left:-96px;top:-54px;width:2112px;height:1188px}
.tx{position:absolute;left:0;top:0;width:1920px;height:1080px}
</style></head><body>
<img class="l" src="${b64(L.far)}" style="filter:brightness(.8)"><img class="l" src="${b64(L.mid)}">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px">
  <defs><radialGradient id="g"><stop offset="0" stop-color="#ffb25e" stop-opacity=".95"/><stop offset=".35" stop-color="#ffb25e" stop-opacity=".35"/><stop offset="1" stop-color="#ffb25e" stop-opacity="0"/></radialGradient>
  <radialGradient id="v" cx=".5" cy=".5" r=".75"><stop offset=".5" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".8"/></radialGradient>
  <radialGradient id="e"><stop offset="0" stop-color="#ff4a3a"/><stop offset="1" stop-color="#ff4a3a" stop-opacity="0"/></radialGradient></defs>
  <rect x="-96" y="-54" width="2112" height="1188" fill="#0d0f1a" opacity=".35"/>
  ${shadow}
  <circle cx="1719" cy="354" r="40" fill="url(#e)"/><circle cx="1761" cy="354" r="40" fill="url(#e)"/>
  ${boss}
  <rect x="-96" y="-54" width="2112" height="1188" fill="#1a1830" opacity=".3" style="mix-blend-mode:multiply"/>
  <circle cx="1203" cy="826" r="700" fill="url(#g)" style="mix-blend-mode:screen" opacity=".7"/>
  <circle cx="1203" cy="826" r="160" fill="url(#g)" style="mix-blend-mode:screen"/>
</svg>
<img class="l" src="${b64(L.front)}" style="transform:translateY(120px)"><img class="l" src="${b64(L.fore)}" style="opacity:.8">
<svg class="l" viewBox="-96 -54 2112 1188" style="left:-96px;top:-54px;pointer-events:none"><rect x="-96" y="-54" width="2112" height="1188" fill="url(#v)"/></svg>
<svg class="tx" viewBox="0 0 1920 1080">
  <defs>
    <filter id="rough" x="-5%" y="-5%" width="110%" height="120%">
      <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="7" result="n"/>
      <feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/>
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="3" result="g"/>
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.75" result="gm"/>
      <feComposite in="d" in2="gm" operator="in"/>
    </filter>
    <filter id="glowR" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="18"/></filter>
    <linearGradient id="blood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff2a1f"/><stop offset=".55" stop-color="#c80d0d"/><stop offset="1" stop-color="#7a0505"/></linearGradient>
  </defs>
  <!-- title: blood red, distressed, dripping -->
  <g id="title" style="filter:drop-shadow(0 8px 0 rgba(0,0,0,.7))">
    <text x="70" y="215" font-family="Chonburi" font-size="190" fill="#ff1a10" opacity=".55" filter="url(#glowR)">ห้ามขานรับ!</text>
    <text x="70" y="215" font-family="Chonburi" font-size="190" fill="none" stroke="#0a0303" stroke-width="26" stroke-linejoin="round" filter="url(#rough)">ห้ามขานรับ!</text>
    <g id="drips" filter="url(#rough)"></g>
    <text id="tt" x="70" y="215" font-family="Chonburi" font-size="190" fill="url(#blood)" filter="url(#rough)">ห้ามขานรับ!</text>
  </g>
  <!-- white line -->
  <text x="84" y="420" font-family="Chonburi" font-size="92" fill="none" stroke="#0a0303" stroke-width="16" stroke-linejoin="round" filter="url(#rough)">ถ้าได้ยินใครเรียกชื่อ</text>
  <text x="84" y="420" font-family="Chonburi" font-size="92" fill="#f4efe6" filter="url(#rough)">ถ้าได้ยินใครเรียกชื่อ</text>
  <!-- red tag with white text -->
  <g transform="rotate(-2 400 530)" filter="url(#rough)">
    <rect id="tagbg" x="78" y="462" width="760" height="104" rx="6" fill="#b30f0f" stroke="#0a0303" stroke-width="8"/>
    <text id="tag" x="104" y="540" font-family="Chonburi" font-size="60" fill="#fff">กฎข้อที่ ๑ ของหมู่บ้านนี้</text>
  </g>
</svg>
<script>
window.layoutDrips = () => {
  const t = document.getElementById('tt'), bb = t.getBBox();
  const tag = document.getElementById('tag').getBBox(); const bg = document.getElementById('tagbg');
  bg.setAttribute('width', tag.width + 52);
  // find the lowest inked pixel per column of the title (canvas copy of the same text)
  const c = document.createElement('canvas'); c.width = 1920; c.height = 400; const g = c.getContext('2d');
  g.font = '190px Chonburi'; g.fillStyle = '#000'; g.fillText('ห้ามขานรับ!', 70, 215);
  const d = g.getImageData(0, 0, 1920, 400).data, low = [];
  for (let x = 0; x < 1920; x++) { let y = 0; for (let yy = 300; yy > 120; yy--) if (d[(yy * 1920 + x) * 4 + 3] > 200) { y = yy; break; } low[x] = y; }
  let seed = 11; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const spots = []; const x0 = Math.round(bb.x) + 20, x1 = Math.round(bb.x + bb.width) - 20;
  for (let k = 0; k < 400 && spots.length < 7; k++) {
    const x = Math.round(x0 + r() * (x1 - x0));
    if (low[x] > 200 && low[x - 6] > 200 && low[x + 6] > 200 && spots.every((s) => Math.abs(s - x) > 110)) spots.push(x);
  }
  const ns = 'http://www.w3.org/2000/svg', G = document.getElementById('drips');
  for (const x of spots) {
    const y = Math.min(low[x - 6], low[x], low[x + 6]) - 6, len = 22 + r() * 70, w = 6 + r() * 6;
    const p = document.createElementNS(ns, 'path');
    const a = w * .55, R = a * 1.6;
    p.setAttribute('d', ['M', x - w - 6, y, 'C', x - w, y + 8, x - w * .6, y + len * .5, x - a, y + len, 'A', R, R, 0, 1, 0, x + a, y + len, 'C', x + w * .6, y + len * .5, x + w, y + 8, x + w + 6, y, 'Z'].join(' '));
    p.setAttribute('fill', 'url(#blood)'); p.setAttribute('stroke', '#0a0303'); p.setAttribute('stroke-width', '7'); p.setAttribute('paint-order', 'stroke');
    G.appendChild(p);
  }
};
</script>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 / 3 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => window.layoutDrips());
const out = `out/${ep}/thumbnail_${ep}.png`;
await page.screenshot({ path: out });
await browser.close();
console.log(out);
