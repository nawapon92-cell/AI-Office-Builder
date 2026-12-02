// Renders 3 candidate art styles as PNGs so the user can pick one.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';
import { chibi } from './lib/chibi.mjs';
import { W, H, rng, globalDefs, finishing, dust, rain, grass, glow, bokeh, page } from './lib/scene-kit.mjs';

// ---------- A: Sticker paper — night field, candlelight ----------
function styleA() {
  const S = 'sticker';
  const y = 830, sc = 1.55;
  const kids = [
    { x: 250, hair: 'bowl', hairColor: '#5a3a26', eyes: 'wide', mouth: 'flat', outfit: 'jacket', outfitColor: '#56607a', innerColor: '#c9c2b6', candle: 'L', armL: 'hold', lightFrom: 'right' },
    { x: 610, hair: 'wavy', hairColor: '#7a4a2c', eyes: 'wide', mouth: 'flat', outfit: 'tee', outfitColor: '#4e5f8c', backpack: '#5b4a3a', lanyard: true, armR: 'hold', lightFrom: 'right' },
    { x: 970, hat: 'newsboy', hatColor: '#7d6a50', hair: 'bowl', hairColor: '#5a3a26', eyes: 'determined', mouth: 'smile', outfit: 'jacket', outfitColor: '#7a4a32', bag: '#3b3532', bagSide: 'L', candle: 'L', armL: 'hold' },
    { x: 1340, hair: 'messy', hairColor: '#6b4329', eyes: 'wide', mouth: 'o', outfit: 'polo', outfitColor: '#d9d6e6', innerColor: '#3e4a6a', armL: 'hold', armR: 'hold', lightFrom: 'left' },
    { x: 1700, hair: 'swoop', hairColor: '#3e2a1e', eyes: 'smug', mouth: 'smile', outfit: 'hoodie', outfitColor: '#2f3a63', candle: 'R', armR: 'hold', lightFrom: 'left' },
  ].map((k) => chibi({ ...k, y, scale: sc, skin: '#e2b48c', pantsColor: '#2e3346' }, S));

  // candle flame positions (hand-held candles): local flame y ≈ -98, hand x ≈ ±8
  const flames = [[250 - 8 * sc, y - 98 * sc], [970 - 8 * sc, y - 98 * sc], [1700 + 8 * sc, y - 98 * sc]];
  const sharp = [kids[1], kids[2], kids[3]], soft = [kids[0], kids[4]]; // focus on centre
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${globalDefs({ glowColor: '#ffb25e' })}
    <defs>
      <linearGradient id="skyA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#23232e"/><stop offset="1" stop-color="#3b3830"/></linearGradient>
      <linearGradient id="hazeA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9b9a0" stop-opacity="0"/><stop offset=".55" stop-color="#c9b9a0" stop-opacity=".16"/><stop offset="1" stop-color="#c9b9a0" stop-opacity="0"/></linearGradient>
    </defs>
    <g filter="url(#bloom)">
      <rect width="${W}" height="${H}" fill="url(#skyA)"/>
      ${grass(11, 1400, { yBase: H, topMin: -40, topMax: 420, colors: ['#3a3a32', '#45433a', '#4e4a3e', '#323129'], wMin: 2, wMax: 5, filter: 'blur12', tips: { p: 0.25, color: '#7c7aa6' } })}
      ${grass(12, 600, { yBase: H, topMin: 200, topMax: 560, colors: ['#57513f', '#625a47', '#4a4537'], wMin: 2, wMax: 4, filter: 'blur6' })}
      <rect width="${W}" height="${H}" fill="#0d0f1a" opacity=".42"/>
      <rect y="300" width="${W}" height="520" fill="url(#hazeA)"/>
      ${bokeh(22, 26, '#ffcf8a', [0, 80, W, 520], 10, 30)}
      <g filter="url(#blur1)">${soft.join('\n')}</g>
      ${sharp.join('\n')}
      <rect width="${W}" height="${H}" fill="#1a1830" opacity=".38" style="mix-blend-mode:multiply"/>
      ${flames.map(([x, yy]) => glow(x, yy, 420, '', 0.42) + glow(x, yy, 90, '', 0.7) + glow(x, yy, 22, '', 1)).join('')}
      ${grass(13, 650, { yBase: H, topMin: 700, topMax: 790, colors: ['#5e5440', '#6a5e47', '#4f4736', '#77694f'], wMin: 3, wMax: 6, lean: 50, filter: 'blur1' })}
      ${grass(14, 120, { yBase: H + 60, topMin: 740, topMax: 980, colors: ['#4a4134', '#5a4e3e'], wMin: 12, wMax: 24, lean: 110, filter: 'blur12' })}
      ${dust(21, 60, '#fff1d0')}
      ${bokeh(23, 12, '#ffe2b0', [0, 600, W, 480], 30, 70)}
    </g>
    ${finishing({ vignette: 0.95, grain: 0.07 })}
  </svg>`;
  return page({ svg, subtitle: 'คืนนั้น ทั้งห้าคนตกลงกันว่า จะไม่มีใครหันหลังกลับ' });
}

// ---------- B: Pastel storybook — dusk village, grandma ----------
function styleB() {
  const S = 'pastel';
  const r = rng(7);
  let planks = '';
  for (let x = 0; x < 960; x += 46) planks += `<rect x="${x}" y="40" width="44" height="340" fill="${['#6b4e3d', '#735443', '#64483a'][Math.floor(r() * 3)]}"/>`;
  const cloths = ['#c44b4b', '#e28a3c', '#7c4fa0', '#3f6bb0', '#c64f8a', '#4f9a6a'].map((c, i) => `<path d="M${120 + i * 130},96 l90,0 l-6,${90 + (i % 2) * 30} l-78,0 Z" fill="${c}" opacity=".85"/>`).join('');
  let tufts = '';
  for (let i = 0; i < 90; i++) { const x = r() * W, y = 600 + r() * 480; tufts += `<path d="M${x},${y} l-4,-16 M${x},${y} l2,-20 M${x},${y} l7,-14" stroke="#6f8a4a" stroke-width="3" stroke-linecap="round" opacity=".7"/>`; }
  const people = [
    chibi({ x: 380, y: 560, scale: 1.12, skin: '#f2c6a0', hair: 'curly', hairColor: '#c9c3c0', eyes: 'worried', mouth: 'wavy', outfit: 'floral', outfitColor: '#e79bb0', flowerColor: '#ffe3a1', skirtColor: '#9c4a63', armR: 'wave', lightFrom: 'right', legColor: '#f2c6a0' }, S),
    chibi({ x: 1450, y: 720, scale: 1.5, skin: '#f2c6a0', hat: 'newsboy', hatColor: '#6f7a5a', hair: 'bowl', hairColor: '#4a3326', eyes: 'dot', mouth: 'flat', outfit: 'jacket', outfitColor: '#8a5a3c', bag: '#3a3633', bagSide: 'L', armL: 'point', pantsColor: '#5d6458', legColor: '#f2c6a0', lightFrom: 'left' }, S),
    chibi({ x: 1730, y: 740, scale: 1.5, skin: '#f2c6a0', hair: 'wavy', hairColor: '#8a5a36', eyes: 'dot', mouth: 'smile', outfit: 'tee', outfitColor: '#3f64b0', backpack: '#3b3b3b', lanyard: true, pantsColor: '#3d5590', legColor: '#f2c6a0', lightFrom: 'left' }, S),
  ];
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${globalDefs({ glowColor: '#ffc98a' })}
    <defs>
      <linearGradient id="skyB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4384"/><stop offset=".55" stop-color="#b56a9c"/><stop offset="1" stop-color="#f0a27e"/></linearGradient>
      <linearGradient id="groundB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8e6a5c"/><stop offset="1" stop-color="#6b4a40"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#skyB)"/>
    <circle cx="1560" cy="250" r="44" fill="#ffe1b8" opacity=".9"/>${glow(1560, 250, 260, '', 0.5)}
    <rect y="330" width="${W}" height="${H}" fill="url(#groundB)"/>
    <path d="M0,330 L${W},330" stroke="#c98f82" stroke-width="3" opacity=".6"/>
    <g filter="url(#blur1)">
      ${planks}
      <rect x="0" y="40" width="960" height="340" fill="#2a1a18" opacity=".25"/>
      <path d="M100,96 L900,96" stroke="#3a2a22" stroke-width="3"/>${cloths}
      <rect x="0" y="370" width="980" height="26" fill="#4e362b"/>
      ${[40, 300, 560, 820].map((x) => `<rect x="${x}" y="390" width="22" height="200" fill="#4a3228"/>`).join('')}
      <rect x="0" y="470" width="300" height="14" fill="#7a5a44"/><rect x="0" y="484" width="12" height="80" fill="#5a4030"/><rect x="280" y="484" width="12" height="80" fill="#5a4030"/>
      <g stroke="#3e2a22" stroke-width="10"><path d="M980,590 L1310,40"/><path d="M1040,590 L1370,40"/></g>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${990 + i * 27.5},${560 - i * 45.8} l58,0" stroke="#5a3e30" stroke-width="8"/>`).join('')}
      <path d="M580,560 l30,0 l-4,40 l-22,0 Z" fill="#d9d4cc"/><path d="M595,560 q-14,-40 -24,-60 M595,560 q2,-46 4,-70 M595,560 q16,-40 26,-56" stroke="#5d8a4a" stroke-width="6" fill="none"/>
      <path d="M790,580 l34,0 l-5,36 l-24,0 Z" fill="#c9714c"/><circle cx="800" cy="566" r="12" fill="#e39a3a"/><circle cx="816" cy="560" r="12" fill="#f0b04a"/>
    </g>
    <rect width="${W}" height="${H}" fill="#3a2550" opacity=".18" style="mix-blend-mode:multiply"/>
    ${tufts}
    <ellipse cx="380" cy="566" rx="90" ry="14" fill="#000" opacity=".25"/><ellipse cx="1450" cy="726" rx="120" ry="18" fill="#000" opacity=".25"/><ellipse cx="1730" cy="746" rx="120" ry="18" fill="#000" opacity=".25"/>
    ${people.join('\n')}
    ${dust(31, 50, '#ffe9c8')}
    ${finishing({ vignette: 0.6, grain: 0.06 })}
  </svg>`;
  return page({ svg, subtitle: 'ยายกำชับไว้ว่า ถ้าได้ยินใครเรียกชื่อหลังสามทุ่ม ห้ามขานรับเด็ดขาด' });
}

// ---------- C: Muted ink — rainy forest steps ----------
function styleC() {
  const S = 'ink';
  const r = rng(5);
  const blobs = (n, y0, y1, rMin, rMax, color, seed) => { const q = rng(seed); let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${(q() * W).toFixed(0)}" cy="${(y0 + q() * (y1 - y0)).toFixed(0)}" r="${(rMin + q() * (rMax - rMin)).toFixed(0)}" fill="${color}"/>`; return s; };
  let steps = '';
  for (let i = 0; i < 16; i++) {
    const t = i / 15, x = 80 + t * 1700, y = 1000 - t * 620;
    steps += `<rect x="${x - 70}" y="${y}" width="120" height="44" rx="14" fill="#b9bcb4"/><rect x="${x + 56}" y="${y - 4}" width="110" height="44" rx="14" fill="#a9ada5"/><rect x="${x - 70}" y="${y + 30}" width="236" height="14" rx="6" fill="#000" opacity=".18"/>`;
  }
  let plants = '';
  for (let i = 0; i < 140; i++) { const x = r() * W, y = 420 + r() * 660; const c = ['#3f5a3c', '#4e6e47', '#2f4630', '#5b7a4e'][Math.floor(r() * 4)]; plants += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(10 + r() * 22).toFixed(0)}" ry="${(6 + r() * 12).toFixed(0)}" fill="${c}" transform="rotate(${(r() * 60 - 30).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`; }
  const shadowsC = [[560,560,.95],[620,760,.95],[950,660,1],[1300,560,.9],[1610,470,.85]].map(([x,y,k])=>`<ellipse cx="${x}" cy="${y}" rx="${80*k}" ry="${14*k}" fill="#000" opacity=".3"/>`).join('');
  const people = [
    chibi({ x: 560, y: 560, scale: 0.95, hair: 'swoop', hairColor: '#2e2a28', eyes: 'happy', mouth: 'open', outfit: 'shirt_tie', outfitColor: '#eef0ee', innerColor: '#24304a', pantsColor: '#5a5f66', armR: 'wave', skin: '#ebc6a2', lightFrom: 'left' }, S),
    chibi({ x: 620, y: 760, scale: 0.95, hair: 'bowl', hairColor: '#2e2a28', eyes: 'happy', mouth: 'open', outfit: 'jacket', outfitColor: '#7f8796', innerColor: '#efece6', pantsColor: '#7f8796', skin: '#ebc6a2', lightFrom: 'left' }, S),
    chibi({ x: 950, y: 660, scale: 1.0, hat: 'cap', hatColor: '#b68a5a', hair: 'bowl', hairColor: '#3a2e26', eyes: 'happy', mouth: 'open', outfit: 'safari', outfitColor: '#c9a46a', pantsColor: '#6e5440', skin: '#ebc6a2', lightFrom: 'left' }, S),
    chibi({ x: 1300, y: 560, scale: 0.9, hat: 'straw', hatColor: '#d9c393', hair: 'long', hairColor: '#3a2e26', eyes: 'dot', mouth: 'flat', outfit: 'tee', outfitColor: '#eee6d6', camera: true, pantsColor: '#cbb898', skin: '#ebc6a2', lightFrom: 'left' }, S),
    chibi({ x: 1610, y: 470, scale: 0.85, hat: 'straw', hatColor: '#d9c393', hair: 'bowl', hairColor: '#3a2e26', eyes: 'happy', mouth: 'smile', outfit: 'safari', outfitColor: '#6d7f55', pantsColor: '#4e5a40', skin: '#ebc6a2', lightFrom: 'left' }, S),
  ];
  const svg = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">
    ${globalDefs({ glowColor: '#e8f0ea' })}
    <defs>
      <linearGradient id="skyC" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6f7774"/><stop offset="1" stop-color="#a7b0a8"/></linearGradient>
      <linearGradient id="fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c7d0c8" stop-opacity="0"/><stop offset=".6" stop-color="#c7d0c8" stop-opacity=".55"/><stop offset="1" stop-color="#c7d0c8" stop-opacity="0"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#skyC)"/>
    <g filter="url(#blur6)">${blobs(40, 300, 380, 50, 90, '#7f8d85', 1)}</g>
    <rect y="250" width="${W}" height="200" fill="url(#fog)"/>
    <g filter="url(#blur3)">
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${80 + i * 220 + r() * 60}" y="0" width="${16 + r() * 14}" height="560" fill="#6a756c"/>`).join('')}
      ${blobs(45, -40, 200, 60, 120, '#55685a', 2)}
    </g>
    <g filter="url(#blur1)">
      <rect x="330" y="160" width="620" height="22" fill="#3b3a36"/>
      <path d="M300,170 L980,170 L940,250 L330,250 Z" fill="#8f9592"/>
      ${Array.from({ length: 22 }, (_, i) => `<path d="M${330 + i * 28},172 L${342 + i * 28},250" stroke="${i % 3 === 0 ? '#9b6a5a' : '#737a77'}" stroke-width="7"/>`).join('')}
      ${[360, 600, 900].map((x) => `<rect x="${x}" y="250" width="14" height="330" fill="#5b4a3a"/>`).join('')}
      <rect x="520" y="268" width="140" height="30" fill="#8a6a50"/>
    </g>
    <rect y="400" width="${W}" height="${H - 400}" fill="#3a3c35"/>
    ${plants}
    ${steps}
    <path d="M120,880 L1820,300" stroke="#5a4a3a" stroke-width="6"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${140 + i * 230}" y="${872 - i * 79 - 70}" width="8" height="80" fill="#5a4a3a"/>`).join('')}
    ${shadowsC}${people.join('\n')}
    <g filter="url(#blur6)" opacity=".9">${blobs(10, 1020, 1120, 60, 120, '#2c3e2e', 9)}</g>
    <rect width="${W}" height="${H}" fill="#7d8a86" opacity=".12"/>
    ${rain(41, 900)}
    ${finishing({ vignette: 0.55, grain: 0.06 })}
  </svg>`;
  return page({ svg, subtitle: 'แต่กว่าจะขึ้นไปถึง ต้องเดินเท้าขึ้นเขาชันท่ามกลางสายฝน' });
}

const outDir = path.resolve('out/styles');
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: W, height: H } });
for (const [name, fn] of [['A-sticker-night', styleA], ['B-pastel-dusk', styleB], ['C-ink-rain', styleC]]) {
  const html = fn();
  fs.writeFileSync(path.join(outDir, `${name}.html`), html);
  await pg.setContent(html, { waitUntil: 'load' });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(outDir, `${name}.png`) });
  console.log('rendered', name);
}
await browser.close();
