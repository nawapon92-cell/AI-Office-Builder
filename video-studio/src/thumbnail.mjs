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

const strip = (c) => { const { name, ...r } = c; return r; };
const boss = chibi({ ...strip(CAST.boss), eyes: 'wide', mouth: 'o', candle: 'R', armR: 'hold', x: 1180, y: 1110, scale: 2.9 }, 'sticker');
const shadow = shadowFigure({ x: 1740, y: 1010, scale: 1.3, opacity: 0.97 });

const html = `<!doctype html><html><head><meta charset="utf-8"><style>${font(800)}${font(900)}
html,body{margin:0;width:1920px;height:1080px;overflow:hidden;background:#000}
.l{position:absolute;left:-96px;top:-54px;width:2112px;height:1188px}
.t{position:absolute;font-family:Kanit;color:#fff;-webkit-text-stroke:0;text-shadow:0 0 0 #000}
.big{left:70px;top:40px;font-size:230px;font-weight:900;line-height:1;color:#ffe14a;
  paint-order:stroke fill;-webkit-text-stroke:22px #120a06;filter:drop-shadow(0 10px 0 rgba(0,0,0,.55)) drop-shadow(0 0 40px rgba(255,120,40,.45))}
.sub{left:84px;top:300px;font-size:92px;font-weight:800;paint-order:stroke fill;-webkit-text-stroke:16px #120a06;filter:drop-shadow(0 6px 0 rgba(0,0,0,.6))}
.tag{left:84px;top:430px;font-size:62px;font-weight:800;color:#fff;background:#c3271d;padding:6px 26px 14px;border-radius:14px;transform:rotate(-2deg)}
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
<div class="t big">ห้ามขานรับ!</div>
<div class="t sub">ถ้าได้ยินใครเรียกชื่อ</div>
<div class="t tag">กฎข้อที่ ๑ ของหมู่บ้านนี้</div>
</body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2 / 3 });
await page.setContent(html, { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
const out = `out/${ep}/thumbnail_${ep}.png`;
await page.screenshot({ path: out });
await browser.close();
console.log(out);
