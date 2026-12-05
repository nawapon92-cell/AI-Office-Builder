// Location generators. Each returns depth layers (rendered to transparent PNGs with a 5% margin
// for camera moves), plus lighting/tint/particle defaults used by the canvas player.
import { W, H, rng, grass, fontCss } from './scene-kit.mjs';
import { chibi } from './chibi.mjs';

export const MARGIN_X = 96, MARGIN_Y = 54; // layer PNG = (W+2*MX) x (H+2*MY)
export const LW = W + 2 * MARGIN_X, LH = H + 2 * MARGIN_Y;

const defs = `<defs>
  <filter id="b1"><feGaussianBlur stdDeviation="1.5"/></filter>
  <filter id="b3"><feGaussianBlur stdDeviation="3.5"/></filter>
  <filter id="b6"><feGaussianBlur stdDeviation="7"/></filter>
  <filter id="b12" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="b24" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="26"/></filter>
</defs>`;
const fix = (s) => s.replaceAll('url(#blur', 'url(#b');
export const wrapLayer = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${LW}" height="${LH}" viewBox="${-MARGIN_X} ${-MARGIN_Y} ${LW} ${LH}">${defs}${fix(inner)}</svg>`;

const R = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
const FULL = (fill, extra = '') => R(-MARGIN_X, -MARGIN_Y, LW, LH, fill, extra);
const grad = (id, stops, vertical = true) =>
  `<defs><linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient></defs>`;

function blobs(seed, n, [x0, x1], [y0, y1], [r0, r1], color) {
  const q = rng(seed); let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${(x0 + q() * (x1 - x0)).toFixed(0)}" cy="${(y0 + q() * (y1 - y0)).toFixed(0)}" r="${(r0 + q() * (r1 - r0)).toFixed(0)}" fill="${color}"/>`;
  return s;
}
function palm(x, y, h, color) { // sugar palm silhouette
  let s = `<path d="M${x},${y} C${x + 4},${y - h * 0.5} ${x - 3},${y - h * 0.8} ${x + 2},${y - h}" stroke="${color}" stroke-width="${h * 0.035}" fill="none"/>`;
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2; s += `<path d="M${x + 2},${y - h} q${Math.cos(a) * h * 0.12},${Math.sin(a) * h * 0.08 - h * 0.03} ${Math.cos(a) * h * 0.2},${Math.sin(a) * h * 0.12 + h * 0.02}" stroke="${color}" stroke-width="${h * 0.02}" fill="none" stroke-linecap="round"/>`; }
  return s;
}
function banana(x, y, h, color) {
  let s = `<rect x="${x - h * 0.03}" y="${y - h * 0.6}" width="${h * 0.06}" height="${h * 0.6}" fill="${color}"/>`;
  for (let i = 0; i < 7; i++) { const k = i % 2 ? 1 : -1, len = h * (0.35 + (i % 3) * 0.08), yy = y - h * 0.55 - i * h * 0.04; s += `<path d="M${x},${yy} q${k * len * 0.5},${-h * 0.18} ${k * len},${h * 0.05} q${-k * len * 0.5},${-h * 0.02} ${-k * len},${-h * 0.05}" fill="${color}"/>`; }
  return s;
}

// ---------------------------------------------------------------- field (night / dawn)
function field({ time = 'night' } = {}) {
  const night = time === 'night';
  const sky = night ? [[0, '#1f2030'], [1, '#3a3730']] : [[0, '#8f8fae'], [0.55, '#e7b9a0'], [1, '#f3d9b0']];
  const c = night
    ? { far: ['#3a3a32', '#45433a', '#4e4a3e', '#323129'], mid: ['#57513f', '#625a47', '#4a4537'], front: ['#5e5440', '#6a5e47', '#4f4736', '#77694f'], fore: ['#4a4134', '#5a4e3e'], tip: '#7c7aa6' }
    : { far: ['#9a8f7a', '#a59a84', '#8c826f'], mid: ['#b0a17c', '#bba985', '#9d8f6c'], front: ['#c2ab7a', '#d1b98a', '#a8925f', '#b9a171'], fore: ['#8c7a55', '#9d8962'], tip: '#d9c7e0' };
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}
    ${night ? blobs(3, 60, [-96, 2016], [-54, 300], [1, 2.2], '#cfd6ff').replaceAll('<circle', '<circle opacity=".5"') : `<circle cx="1500" cy="420" r="70" fill="#fff1d6" opacity=".9" filter="url(#b6)"/>`}
    ${grass(11, 1500, { yBase: H + 54, topMin: 120, topMax: 520, colors: c.far, wMin: 2, wMax: 5, xMin: -96, xMax: 2016, filter: 'blur12', tips: { p: 0.25, color: c.tip } })}
    ${grad('haze', [[0, '#c9b9a0', 0], [0.55, night ? '#c9b9a0' : '#fff3e0', night ? 0.14 : 0.45], [1, '#c9b9a0', 0]])}${R(-96, 250, LW, 520, 'url(#haze)')}`;
  const mid = `${grass(12, 650, { yBase: H + 54, topMin: 330, topMax: 600, colors: c.mid, wMin: 2, wMax: 4, xMin: -96, xMax: 2016, filter: 'blur6' })}`;
  const front = grass(13, 700, { yBase: H + 54, topMin: 700, topMax: 790, colors: c.front, wMin: 3, wMax: 6, lean: 50, xMin: -96, xMax: 2016, filter: 'blur1' });
  const fore = grass(14, 130, { yBase: H + 110, topMin: 760, topMax: 1000, colors: c.fore, wMin: 12, wMax: 24, lean: 110, xMin: -96, xMax: 2016, filter: 'blur12' });
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'mid', depth: 0.55, svg: mid }, 'ACTORS', { id: 'front', depth: 1.05, svg: front }, { id: 'fore', depth: 1.3, svg: fore }],
    tint: night ? { color: '#1a1830', op: 0.4 } : { color: '#f3d2b0', op: 0.12 },
    darken: night ? 0.38 : 0,
    lights: [], fx: night ? { dust: 60, bokeh: 18, fireflies: 10 } : { dust: 80, bokeh: 10, fog: 0.5 }, shadows: false, candleGlow: night,
  };
}

// ---------------------------------------------------------------- rural road at dusk
function road() {
  const far = `${grad('sky', [[0, '#3d3a78'], [0.45, '#b76a8e'], [0.8, '#f2a46b'], [1, '#f7c98a']])}${FULL('url(#sky)')}
    <circle cx="1380" cy="470" r="80" fill="#ffe2a8"/><circle cx="1380" cy="470" r="200" fill="#ffd08a" opacity=".25" filter="url(#b24)"/>
    <g filter="url(#b3)" fill="#5a3f5e">${blobs(5, 70, [-96, 2016], [470, 520], [20, 60], '#5a3f5e')}${R(-96, 500, LW, 40, '#5a3f5e')}</g>
    <g filter="url(#b1)">${[120, 420, 760, 1610, 1880].map((x, i) => palm(x, 530, 230 + (i % 2) * 60, '#3e2b43')).join('')}</g>`;
  const mid = `${grad('field', [[0, '#7d6a4e'], [1, '#a88d5a']])}${R(-96, 530, LW, 200, 'url(#field)')}
    ${grass(21, 1200, { yBase: 740, topMin: 540, topMax: 620, colors: ['#8e7a50', '#a08a58', '#7a6844', '#b39c66'], wMin: 2, wMax: 3, xMin: -96, xMax: 2016, lean: 12, filter: 'blur1' })}
    ${[300, 900, 1500].map((x) => palm(x, 640, 330, '#2e2233')).join('')}`;
  const ground = `${grad('rd', [[0, '#6b5650'], [1, '#4a3a38']])}${R(-96, 720, LW, 420, 'url(#rd)')}
    <path d="M-96,760 L2016,760" stroke="#8a6f5e" stroke-width="4"/><path d="M-96,900 L2016,900" stroke="#e8d7b0" stroke-width="6" stroke-dasharray="70 60" opacity=".55"/>
    ${grass(22, 300, { yBase: 770, topMin: 700, topMax: 740, colors: ['#6f6a3e', '#857a46'], wMin: 2, wMax: 4, xMin: -96, xMax: 2016 })}`;
  const fore = grass(23, 70, { yBase: H + 110, topMin: 860, topMax: 1010, colors: ['#3e3530', '#4a3d34'], wMin: 12, wMax: 22, lean: 100, xMin: -96, xMax: 2016, filter: 'blur12' });
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'mid', depth: 0.5, svg: mid }, { id: 'ground', depth: 0.85, svg: ground }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: { color: '#4a3060', op: 0.16 }, lights: [{ x: 1380, y: 470, r: 520, color: '#ffc47a', op: 0.35 }], fx: { dust: 50, bokeh: 10 }, shadows: true,
  };
}

// ---------------------------------------------------------------- grandma's stilt house at dusk / night
function house({ time = 'dusk' } = {}) {
  const night = time === 'night', day = time === 'day';
  const r = rng(7);
  let planks = '';
  for (let x = 0; x < 980; x += 46) planks += R(x, 40, 44, 340, ['#6b4e3d', '#735443', '#64483a'][Math.floor(r() * 3)]);
  const cloths = ['#c44b4b', '#e28a3c', '#7c4fa0', '#3f6bb0', '#c64f8a', '#4f9a6a'].map((c, i) => `<path d="M${120 + i * 130},96 l90,0 l-6,${90 + (i % 2) * 30} l-78,0 Z" fill="${c}" opacity=".85"/>`).join('');
  const sky = night ? [[0, '#141629'], [0.6, '#272a45'], [1, '#3b3a55']] : day ? [[0, '#8fb0cf'], [0.6, '#dfe3dc'], [1, '#f2e6cc']] : [[0, '#4a4384'], [0.55, '#b56a9c'], [1, '#f0a27e']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}
    ${night ? `<circle cx="1560" cy="200" r="48" fill="#f4f1e0"/><circle cx="1560" cy="200" r="160" fill="#cfd6ff" opacity=".2" filter="url(#b24)"/>` : day ? '' : `<circle cx="1560" cy="250" r="44" fill="#ffe1b8" opacity=".9"/>`}
    <g filter="url(#b6)">${blobs(8, 40, [900, 2016], [290, 340], [20, 50], night ? '#1d2030' : day ? '#8a9a86' : '#5d4766')}</g>
    ${grad('gr', night ? [[0, '#3a3440'], [1, '#2a2430']] : day ? [[0, '#b0927a'], [1, '#8e6e5a']] : [[0, '#8e6a5c'], [1, '#6b4a40']])}${R(-96, 330, LW, 860, 'url(#gr)')}`;
  const win = night ? `${R(560, 150, 150, 120, '#ffcf7a')}${R(560, 150, 150, 120, 'none', 'stroke="#3a2a22" stroke-width="8"')}<path d="M635,150 L635,270" stroke="#3a2a22" stroke-width="6"/>` : '';
  const mid = `<g filter="url(#b1)">
      ${planks}${R(0, 40, 980, 340, '#2a1a18', `opacity="${night ? 0.5 : 0.25}"`)}${win}
      <path d="M-20,40 L1000,40 L960,-10 L20,-10 Z" fill="#5e5852"/>
      ${night ? '' : `<path d="M100,96 L900,96" stroke="#3a2a22" stroke-width="3"/>${cloths}`}
      ${R(0, 370, 980, 26, '#4e362b')}
      ${[40, 300, 560, 820].map((x) => R(x, 390, 22, 200, '#4a3228')).join('')}
      ${R(0, 470, 300, 14, '#7a5a44')}${R(0, 484, 12, 80, '#5a4030')}${R(280, 484, 12, 80, '#5a4030')}
      <g stroke="#3e2a22" stroke-width="10"><path d="M980,590 L1310,40"/><path d="M1040,590 L1370,40"/></g>
      ${Array.from({ length: 12 }, (_, i) => `<path d="M${990 + i * 27.5},${560 - i * 45.8} l58,0" stroke="#5a3e30" stroke-width="8"/>`).join('')}
      <path d="M580,560 l30,0 l-4,40 l-22,0 Z" fill="#d9d4cc"/><path d="M595,560 q-14,-40 -24,-60 M595,560 q2,-46 4,-70 M595,560 q16,-40 26,-56" stroke="#5d8a4a" stroke-width="6" fill="none"/>
      <path d="M790,580 l34,0 l-5,36 l-24,0 Z" fill="#c9714c"/><circle cx="800" cy="566" r="12" fill="#e39a3a"/><circle cx="816" cy="560" r="12" fill="#f0b04a"/>
      ${banana(1750, 600, 380, night ? '#1c2a22' : '#3e5a3a')}
    </g>`;
  let tufts = '';
  const q = rng(9);
  for (let i = 0; i < 110; i++) { const x = q() * LW - 96, y = 600 + q() * 520; tufts += `<path d="M${x},${y} l-4,-16 M${x},${y} l2,-20 M${x},${y} l7,-14" stroke="${night ? '#3c4a38' : '#6f8a4a'}" stroke-width="3" stroke-linecap="round" opacity=".7"/>`; }
  const fore = `<g filter="url(#b12)">${banana(-40, 1150, 620, night ? '#0f1712' : '#2e4430')}${banana(1990, 1180, 560, night ? '#0f1712' : '#2e4430')}</g>`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'mid', depth: 0.6, svg: mid }, { id: 'ground', depth: 0.9, svg: tufts }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: night ? { color: '#1a1c38', op: 0.42 } : day ? { color: '#c9b8a0', op: 0.1 } : { color: '#3a2550', op: 0.2 },
    lights: night ? [{ x: 635, y: 210, r: 380, color: '#ffb25e', op: 0.5, flicker: 0.15 }] : day ? [{ x: 1700, y: 80, r: 700, color: '#fff0d0', op: 0.35 }] : [{ x: 1560, y: 250, r: 300, color: '#ffc98a', op: 0.4 }],
    fx: night ? { dust: 30, fireflies: 18, fog: 0.35 } : { dust: 50, bokeh: 8 }, shadows: true,
  };
}

// ---------------------------------------------------------------- inside the wooden house at night
function interior({ window: open = false } = {}) {
  const r = rng(17);
  let planks = '';
  for (let x = -96; x < 2016; x += 58) planks += R(x, -54, 56, 760, ['#4e3628', '#553b2c', '#4a3326', '#5a3f2f'][Math.floor(r() * 4)]);
  const winX = 1250, winY = 170, ww = 330, wh = 300;
  const windowSvg = open
    ? `${R(winX, winY, ww, wh, '#0c1020')}${blobs(4, 30, [winX, winX + ww], [winY, winY + wh * 0.5], [1, 2], '#cfd6ff')}
       ${grass(31, 160, { yBase: winY + wh, topMin: winY + 120, topMax: winY + 230, colors: ['#1c2220', '#232a26'], wMin: 2, wMax: 4, xMin: winX, xMax: winX + ww })}
       <path d="M${winX},${winY} l-120,30 l0,${wh - 20} l120,-10 Z" fill="#3a281e"/><path d="M${winX + ww},${winY} l120,30 l0,${wh - 20} l-120,-10 Z" fill="#3a281e"/>`
    : `${R(winX, winY, ww / 2, wh, '#3e2a1f')}${R(winX + ww / 2, winY, ww / 2, wh, '#432d21')}<path d="M${winX + ww / 2},${winY} l0,${wh}" stroke="#241811" stroke-width="6"/>${R(winX - 10, winY + wh / 2 - 8, ww + 20, 16, '#2b1d15')}`;
  const back = `${planks}${R(-96, -54, LW, 760, '#120c0a', 'opacity=".35"')}
    ${R(winX - 18, winY - 18, ww + 36, wh + 36, '#2a1c14')}${windowSvg}
    ${R(260, 210, 300, 18, '#6a4a34')}<rect x="380" y="150" width="60" height="62" rx="6" fill="#c9a64a"/><circle cx="410" cy="140" r="22" fill="#d8b85a"/>
    <rect x="300" y="180" width="8" height="30" fill="#efe6cf"/><path d="M304,166 c5,6 5,10 0,14 c-5,-4 -5,-8 0,-14z" fill="#ffd27a"/>
    <rect x="510" y="186" width="20" height="24" fill="#8a4a3a"/>
    ${R(-96, 700, LW, 500, '#3b2a20')}${Array.from({ length: 14 }, (_, i) => `<path d="M-96,${720 + i * 32} L2016,${720 + i * 32}" stroke="#2c1f17" stroke-width="3" opacity=".6"/>`).join('')}`;
  const netBack = `<path d="M180,240 L1740,240 L1800,860 L120,860 Z" fill="#e9e6f2" opacity=".10"/><path d="M180,240 L1740,240" stroke="#e9e6f2" stroke-width="3" opacity=".3"/>
    <rect x="220" y="760" width="1480" height="90" rx="20" fill="#c9b9d8" opacity=".35"/><rect x="260" y="740" width="160" height="40" rx="18" fill="#e7e1ef" opacity=".55"/><rect x="1500" y="740" width="160" height="40" rx="18" fill="#e7e1ef" opacity=".55"/>`;
  const netFront = `<g opacity=".16">${Array.from({ length: 80 }, (_, i) => `<path d="M${120 + i * 21},860 L${180 + i * 19.5},240" stroke="#f2eef8" stroke-width="1.2"/>`).join('')}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${180 - i * 2},${240 + i * 21} L${1740 + i * 2},${240 + i * 21}" stroke="#f2eef8" stroke-width="1.2"/>`).join('')}</g>
    <path d="M120,860 L180,240 L1740,240 L1800,860" stroke="#f2eef8" stroke-width="4" fill="none" opacity=".35"/>`;
  const lamp = `<g filter="url(#b1)"><ellipse cx="1840" cy="960" rx="70" ry="16" fill="#000" opacity=".4"/><path d="M1810,960 l60,0 l-8,-60 l-44,0 Z" fill="#5a4a3a"/><ellipse cx="1840" cy="880" rx="26" ry="34" fill="#f3e2b0" opacity=".85"/><path d="M1840,868 c8,10 8,18 0,24 c-8,-6 -8,-14 0,-24z" fill="#ffb24a"/></g>`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, { id: 'netback', depth: 0.8, svg: netBack }, 'ACTORS', { id: 'netfront', depth: 1.0, svg: netFront }, { id: 'lamp', depth: 1.15, svg: lamp }],
    tint: { color: '#1b1430', op: 0.38 },
    lights: [{ id: 'lamp', x: 1840, y: 880, r: 760, color: '#ffa850', op: 0.55, flicker: 0.12 }, { id: 'shrine', x: 304, y: 172, r: 160, color: '#ffc070', op: 0.6, flicker: 0.2 }, ...(open ? [{ x: winX + ww / 2, y: winY + wh / 2, r: 340, color: '#8aa0ff', op: 0.22 }] : [])],
    fx: { dust: 40 }, shadows: true,
  };
}

// ---------------------------------------------------------------- outside window: dark yard
function yard() {
  const far = `${grad('sky', [[0, '#0e1020'], [1, '#262a40']])}${FULL('url(#sky)')}
    <circle cx="300" cy="170" r="40" fill="#eef0e0"/><circle cx="300" cy="170" r="160" fill="#cfd6ff" opacity=".2" filter="url(#b24)"/>
    ${grass(41, 900, { yBase: H + 54, topMin: 420, topMax: 640, colors: ['#1e2420', '#252c27', '#1a1f1c'], wMin: 2, wMax: 4, xMin: -96, xMax: 2016, filter: 'blur6' })}`;
  const mid = `<g filter="url(#b1)">${R(900, -54, 1120, 760, '#2a1f19')}${Array.from({ length: 19 }, (_, i) => R(910 + i * 58, -54, 4, 760, '#1c1410')).join('')}
    ${R(1280, 160, 300, 260, '#e7a85a')}${R(1280, 160, 300, 260, 'none', 'stroke="#140e0b" stroke-width="16"')}<path d="M1430,160 l0,260" stroke="#140e0b" stroke-width="10"/>
    ${R(900, 700, 1120, 24, '#1c1410')}${[960, 1300, 1660, 1980].map((x) => R(x, 720, 24, 460, '#18110d')).join('')}
    ${banana(600, 860, 520, '#0d1410')}</g>`;
  const ground = `${grad('gr', [[0, '#1c1c24'], [1, '#121218']])}${R(-96, 760, LW, 430, 'url(#gr)')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.65, svg: mid }, { id: 'ground', depth: 0.9, svg: ground }, 'ACTORS'],
    tint: { color: '#141830', op: 0.4 },
    lights: [{ x: 1430, y: 290, r: 520, color: '#ffae5a', op: 0.45, flicker: 0.1 }],
    fx: { fog: 0.6, fireflies: 8, dust: 20 }, shadows: true,
  };
}

// ---------------------------------------------------------------- rule card / title backdrop
function card() {
  const q = rng(51); let stains = '';
  for (let i = 0; i < 40; i++) stains += `<circle cx="${q() * 1920}" cy="${q() * 1080}" r="${20 + q() * 120}" fill="#3a2a1a" opacity="${0.03 + q() * 0.05}"/>`;
  const back = `${grad('pp', [[0, '#1a1512'], [1, '#0d0a09']])}${FULL('url(#pp)')}
    <rect x="360" y="170" width="1200" height="700" rx="10" fill="#d9c9a6"/><g filter="url(#b12)">${stains}</g>
    <rect x="360" y="170" width="1200" height="700" rx="10" fill="none" stroke="#6b5232" stroke-width="18" opacity=".5" filter="url(#b6)"/>
    <rect x="400" y="210" width="1120" height="620" fill="none" stroke="#7a5f3a" stroke-width="3" opacity=".6"/>`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS'],
    tint: { color: '#20140a', op: 0.25 }, lights: [{ x: 1640, y: 820, r: 700, color: '#ffa850', op: 0.5, flicker: 0.15 }], fx: { dust: 40, bokeh: 8 }, shadows: false,
  };
}

function black() {
  return { layers: [{ id: 'back', depth: 0.5, svg: FULL('#050507') }, 'ACTORS'], tint: { color: '#000', op: 0 }, lights: [], fx: { dust: 25 }, shadows: false };
}


// ================================================================ EP02: 24-hour convenience store
const FONT = (() => { let c; return () => (c ??= `<style>${fontCss()}</style>`); })();
const T = (x, y, size, fill, text, extra = '') => `<text x="${x}" y="${y}" font-family="Kanit" font-weight="600" font-size="${size}" fill="${fill}" ${extra}>${text}</text>`;
const PRODUCT = ['#d94a3a', '#f0b43c', '#3c8ad9', '#4fb06a', '#e46aa0', '#f2e2c2', '#8a5ad0', '#f07a3a'];
function shelfRow(seed, x, y, w, h, n) { // products sitting on one shelf board
  const q = rng(seed); let s = ''; let cx = x + 6;
  while (cx < x + w - 10) { const bw = 18 + q() * 30, bh = h * (0.55 + q() * 0.4); s += R(cx.toFixed(0), (y - bh).toFixed(0), bw.toFixed(0), bh.toFixed(0), PRODUCT[Math.floor(q() * PRODUCT.length)], 'rx="3"'); cx += bw + 4; }
  return s + R(x, y, w, 8, '#9aa3a8');
}
function fridges(x0, n, y = 150, h = 560, w = 190, seed = 61) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * (w + 10);
    s += R(x, y, w, h, '#e9f6f4') + R(x, y, w, h, 'none', 'stroke="#6f7b80" stroke-width="10"');
    for (let k = 1; k <= 4; k++) s += shelfRow(seed + i * 7 + k, x + 8, y + k * (h / 4.4), w - 16, h / 5.2);
    s += R(x + w - 26, y + h * 0.35, 8, 120, '#5c666b', 'rx="4"');
  }
  return s;
}
function storeExt({ time = 'night' } = {}) {
  const night = time === 'night';
  const q = rng(71);
  let city = '';
  for (let i = 0; i < 16; i++) { const bx = -96 + i * 140 + q() * 40, bh = 240 + q() * 260, bw = 110 + q() * 60; city += R(bx.toFixed(0), (560 - bh).toFixed(0), bw.toFixed(0), bh.toFixed(0), night ? '#1a1d2c' : '#8c94a8');
    for (let k = 0; k < 6; k++) if (q() < (night ? 0.25 : 0)) city += R((bx + 14 + (k % 3) * 30).toFixed(0), (580 - bh + 30 + Math.floor(k / 3) * 46).toFixed(0), 16, 22, '#ffd98a', 'opacity=".7"'); }
  const far = `${grad('sky', night ? [[0, '#0b0d1c'], [1, '#262a44']] : [[0, '#7d8fb8'], [0.6, '#e8b8a8'], [1, '#f6d8b0']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${city}</g>
    <path d="M-96,160 Q480,230 960,180 T2016,200" stroke="#0a0a10" stroke-width="3" fill="none" opacity=".8"/><path d="M-96,190 Q480,260 960,210 T2016,230" stroke="#0a0a10" stroke-width="2" fill="none" opacity=".7"/>`;
  const inside = `${R(420, 330, 1080, 420, night ? '#f2f8ec' : '#dfe8e0')}
    ${[0, 1, 2, 3].map((k) => shelfRow(80 + k, 440, 420 + k * 95, 420, 60)).join('')}${[0, 1, 2, 3].map((k) => shelfRow(90 + k, 1060, 420 + k * 95, 420, 60)).join('')}
    ${R(420, 330, 1080, 420, '#bfe6ff', 'opacity=".18"')}`;
  const mid = `<g filter="url(#b1)">${FONT()}
    ${R(330, 150, 1260, 620, '#d9d6cc')}${R(330, 150, 1260, 40, '#b8b4a8')}
    ${R(330, 200, 1260, 110, '#2f8f5a')}${R(330, 300, 1260, 12, '#f0b43c')}
    ${T(560, 285, 86, '#ffffff', 'สุขใจมาร์ท')}${T(1110, 285, 70, '#ffe48a', '24 ชม.')}
    ${inside}
    ${[420, 690, 960, 1230, 1500].map((x) => R(x - 8, 330, 16, 420, '#5c6670')).join('')}
    ${R(840, 380, 240, 370, '#9fd0e8', 'opacity=".25"')}${R(840, 380, 240, 370, 'none', 'stroke="#4a545c" stroke-width="10"')}
    ${R(1300, 520, 150, 60, '#e04a3a', 'rx="8"')}${T(1318, 562, 34, '#fff', 'ลดราคา')}
    ${R(330, 750, 1260, 20, '#8c8a82')}</g>`;
  const ground = `${grad('rd', night ? [[0, '#2a2c36'], [1, '#17181f']] : [[0, '#8c8a90'], [1, '#6a686e']])}${R(-96, 770, LW, 420, 'url(#rd)')}
    ${R(-96, 770, LW, 60, night ? '#3c3e48' : '#a8a6a8')}
    ${[200, 620, 1300, 1720].map((x) => `<path d="M${x},860 L${x - 60},1140" stroke="#e8e6dc" stroke-width="8" opacity=".35"/>`).join('')}
    <ellipse cx="960" cy="880" rx="700" ry="60" fill="#e8fff0" opacity="${night ? 0.12 : 0.05}" filter="url(#b24)"/>`;
  const fore = `<g filter="url(#b12)">${R(1760, -54, 46, 1250, '#15161c')}<path d="M1783,60 L1640,60" stroke="#15161c" stroke-width="20"/>${R(1590, 50, 80, 26, '#2a2c34', 'rx="8"')}
    ${R(-96, 900, 260, 300, '#141518', 'rx="20"')}</g>`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'mid', depth: 0.6, svg: mid }, { id: 'ground', depth: 0.9, svg: ground }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: night ? { color: '#1a2038', op: 0.32 } : { color: '#e8c8b0', op: 0.1 },
    lights: night ? [{ x: 960, y: 540, r: 760, color: '#e0fff0', op: 0.38, flicker: 0.04 }, { x: 1630, y: 80, r: 420, color: '#ffb060', op: 0.45 }] : [{ x: 1500, y: 120, r: 700, color: '#ffe0b8', op: 0.3 }],
    fx: night ? { dust: 20, bokeh: 16 } : { dust: 40, bokeh: 8 }, shadows: true,
  };
}

function storeIn() { // looking down aisle 4 toward the fridges
  const back = `${R(-96, -54, LW, 260, '#e4e8e2')}${[0, 1, 2].map((k) => R(160 + k * 600, 10, 380, 22, '#ffffff', 'rx="8"')).join('')}
    ${R(-96, 140, LW, 600, '#cfd6d2')}${fridges(60, 9, 160, 540, 190)}
    ${grad('fl', [[0, '#d8dcd6'], [1, '#b9bfba']])}${R(-96, 740, LW, 460, 'url(#fl)')}
    ${Array.from({ length: 12 }, (_, i) => `<path d="M${960 + (i - 5.5) * 60},740 L${960 + (i - 5.5) * 360},1190" stroke="#a6aca7" stroke-width="3"/>`).join('')}
    ${[800, 880, 990, 1140].map((y) => `<path d="M-96,${y} L2016,${y}" stroke="#a6aca7" stroke-width="3"/>`).join('')}
    ${R(870, 40, 180, 60, '#2f8f5a', 'rx="10"')}<text x="960" y="86" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="44" fill="#fff">4</text>`;
  const side = (flip) => { let s = `<path d="M0,1190 L0,120 L330,300 L330,860 Z" fill="#8a949a"/>`;
    for (let k = 0; k < 6; k++) { const y0 = 260 + k * 150; s += `<path d="M0,${y0 + 60} L330,${380 + k * 90} L330,${388 + k * 90} L0,${y0 + 72} Z" fill="#c4cacc"/>`; const q = rng(200 + k + (flip ? 50 : 0)); for (let j = 0; j < 9; j++) { const x = 10 + j * 34, yy = y0 + 58 - (x / 330) * (y0 + 60 - 380 - k * 90) * -1; s += R(x, (yy - 50 + j * 0).toFixed(0), 26, 46, PRODUCT[Math.floor(q() * 8)], 'rx="3"'); } }
    return flip ? `<g transform="translate(1920,0) scale(-1,1)">${s}</g>` : s; };
  const shelves = `<g filter="url(#b1)">${side(false)}${side(true)}</g>`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, { id: 'shelves', depth: 0.95, svg: shelves }, 'ACTORS'],
    tint: { color: '#34505c', op: 0.55 },
    lights: [{ id: 'tube', x: 960, y: 40, r: 900, color: '#f0fff8', op: 0.1, flicker: 0.03 }, { id: 'fridge', x: 960, y: 420, r: 700, color: '#d8fff4', op: 0.12 }],
    fx: { dust: 25 }, shadows: true,
  };
}

function storeCounter({ clock = [3, 17] } = {}) { // customer-side view of the counter
  const [hh, mm] = clock, ha = ((hh % 12) + mm / 60) * 30, ma = mm * 6;
  const hand = (a, len, w) => `<path d="M1500,170 L${(1500 + Math.sin((a * Math.PI) / 180) * len).toFixed(1)},${(170 - Math.cos((a * Math.PI) / 180) * len).toFixed(1)}" stroke="#222" stroke-width="${w}" stroke-linecap="round"/>`;
  const back = `${R(-96, -54, LW, 800, '#dde2dc')}${R(-96, -54, LW, 60, '#f4f6f2')}
    ${[0, 1, 2, 3].map((k) => shelfRow(300 + k, 300, 300 + k * 110, 900, 70)).join('')}${R(290, 220, 920, 470, 'none', 'stroke="#8a949a" stroke-width="10"')}
    <circle cx="1500" cy="170" r="70" fill="#fff" stroke="#444" stroke-width="8"/>${Array.from({ length: 12 }, (_, i) => { const a = (i * 30 * Math.PI) / 180; return `<circle cx="${(1500 + Math.sin(a) * 56).toFixed(1)}" cy="${(170 - Math.cos(a) * 56).toFixed(1)}" r="4" fill="#444"/>`; }).join('')}${hand(ha, 34, 8)}${hand(ma, 52, 5)}
    ${R(1340, 300, 330, 400, '#232a30')}${R(1360, 320, 290, 360, '#0b1418')}${R(1360, 320, 290, 360, '#4fd0a0', 'opacity=".06"')}
    ${R(-96, 740, LW, 460, '#b9bfba')}`;
  const counter = `<g filter="url(#b1)">${R(-96, 800, LW, 30, '#e8ece6')}${R(-96, 830, LW, 380, '#2f8f5a')}${R(-96, 830, LW, 14, '#f0b43c')}
    ${R(1150, 700, 260, 110, '#3a3f45', 'rx="10"')}${R(1170, 715, 220, 60, '#9fe0c0')}${R(1180, 640, 150, 70, '#2c3036', 'rx="6"')}${R(1190, 650, 130, 46, '#7fd0ff', 'opacity=".7"')}
    ${R(380, 740, 180, 70, '#f2d24a', 'rx="8"')}${[0, 1, 2, 3, 4].map((i) => `<circle cx="${400 + i * 34}" cy="740" r="16" fill="${PRODUCT[i]}"/>`).join('')}</g>`;
  return {
    layers: [{ id: 'back', depth: 0.65, svg: back }, 'ACTORS', { id: 'counter', depth: 1.05, svg: counter }],
    tint: { color: '#34505c', op: 0.55 },
    lights: [{ id: 'tube', x: 760, y: -20, r: 1000, color: '#f0fff8', op: 0.12, flicker: 0.03 }, { x: 1505, y: 500, r: 260, color: '#6fe0b0', op: 0.18 }],
    fx: { dust: 20 }, shadows: false,
  };
}

function cctv({ who = false } = {}) { // 2x2 security monitor, pane 4 bottom-right
  const pane = (x, y, i) => { const w = 700, h = 390; let s = R(x, y, w, h, '#0d1712');
    s += `<path d="M${x + w * 0.2},${y + h} L${x + w * 0.42},${y + h * 0.3} L${x + w * 0.58},${y + h * 0.3} L${x + w * 0.8},${y + h}" fill="#1c2a22"/>`;
    s += R(x + w * 0.42, y + h * 0.12, w * 0.16, h * 0.18, '#26382d') + R(x, y, w, h, 'none', 'stroke="#2a3a30" stroke-width="6"');
    s += `<text x="${x + 20}" y="${y + 40}" font-family="monospace" font-size="28" fill="#cfe8d8">CAM ${i}</text><text x="${x + w - 190}" y="${y + 40}" font-family="monospace" font-size="28" fill="#cfe8d8">03:17:0${i}</text>`;
    return s; };
  const back = `${FULL('#050607')}${R(220, 90, 1480, 860, '#1a1d20', 'rx="30"')}${R(250, 120, 1420, 800, '#000')}
    ${pane(250, 120, 1)}${pane(970, 120, 2)}${pane(250, 530, 3)}${pane(970, 530, 4)}
    ${who ? `<g opacity=".85" filter="url(#b3)"><path d="M1305,830 C1290,790 1290,760 1300,740 C1285,720 1290,690 1320,686 C1350,690 1355,720 1340,740 C1350,760 1350,790 1335,830 Z" fill="#000"/></g>` : ''}
    ${Array.from({ length: 70 }, (_, i) => `<path d="M250,${124 + i * 11.4} L1670,${124 + i * 11.4}" stroke="#000" stroke-width="3" opacity=".35"/>`).join('')}`;
  return { layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'], tint: { color: '#a8ffd0', op: 0.08 }, lights: [{ x: 960, y: 520, r: 900, color: '#7fffc0', op: 0.12, flicker: 0.12 }], fx: { dust: 10 }, shadows: false };
}

function stockDoor() {
  const back = `${FONT()}${R(-96, -54, LW, 800, '#bfc6c2')}${R(-96, 740, LW, 460, '#9fa6a2')}
    ${R(700, 160, 520, 600, '#7d868a')}${R(720, 180, 480, 580, '#8e979b')}${R(1120, 450, 40, 18, '#2a2c2e', 'rx="6"')}
    ${R(860, 240, 200, 120, '#101418')}${R(860, 240, 200, 120, 'none', 'stroke="#5a6266" stroke-width="8"')}
    ${R(820, 400, 280, 70, '#f4f2ea', 'rx="6"')}${T(842, 450, 40, '#c0392b', 'ห้องสต็อก')}
    ${R(1300, 120, 160, 60, '#1f8a4c', 'rx="6"')}<text x="1380" y="162" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="34" fill="#fff">EXIT</text>
    ${R(720, 752, 480, 10, '#fff3c0')}
    ${[[260, 600], [360, 560], [300, 500]].map(([x, y]) => R(x, y, 150, 120, '#b98a5a') + `<path d="M${x},${y + 30} L${x + 150},${y + 30}" stroke="#8a6440" stroke-width="5"/>`).join('')}
    ${R(1500, 560, 170, 170, '#b98a5a')}${R(1520, 430, 140, 130, '#c79a68')}`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: { color: '#20283a', op: 0.3 },
    lights: [{ id: 'under', x: 960, y: 760, r: 300, color: '#fff0b0', op: 0.45, flicker: 0.35 }, { x: 1380, y: 150, r: 260, color: '#40ff90', op: 0.3 }],
    fx: { dust: 25 }, shadows: true,
  };
}

function glassDoor() { // from inside, looking out through the glass front before dawn
  const far = `${grad('sky', [[0, '#121a36'], [1, '#3a4266']])}${FULL('url(#sky)')}
    ${R(-96, 300, LW, 400, '#161a26')}${R(-96, 690, LW, 500, '#22242e')}${R(-96, 690, LW, 40, '#30323c')}
    <circle cx="300" cy="200" r="14" fill="#ffd090"/><circle cx="300" cy="200" r="120" fill="#ffb060" opacity=".25" filter="url(#b24)"/>`;
  const glass = `${R(-96, -54, LW, 180, '#d9d6cc')}${R(-96, 1000, LW, 200, '#9fa6a2')}
    ${[120, 700, 1220, 1800].map((x) => R(x - 14, 120, 28, 880, '#4a545c')).join('')}
    ${R(700, 560, 520, 18, '#6a747c')}
    <g opacity=".22">${[[200, 140, 260], [820, 200, 300], [1400, 160, 280]].map(([x, y, l]) => `<path d="M${x},${y} l${l * 0.6},${l}" stroke="#ffffff" stroke-width="40"/>`).join('')}</g>
    ${R(-96, 120, LW, 880, '#cfeaff', 'opacity=".07"')}
    ${R(880, 420, 160, 60, '#f4f2ea', 'rx="8"')}<text x="960" y="462" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="34" fill="#2f8f5a">PUSH</text>`;
  return {
    layers: [{ id: 'far', depth: 0.6, svg: far }, 'ACTORS', { id: 'glass', depth: 1.0, svg: glass }],
    tint: { color: '#1c2440', op: 0.3 }, lights: [{ x: 960, y: 0, r: 900, color: '#e8fff4', op: 0.22 }], fx: { dust: 15, fog: 0.3 }, shadows: false,
  };
}


// ================================================================ EP03: seven-night funeral at a village temple
const TA = { hair: 'messy', hairColor: '#e4e0d8', eyes: 'happy', mouth: 'smile', outfit: 'polo', outfitColor: '#f1ede2', innerColor: '#c9c2b0', pantsColor: '#3a3a36', skin: '#d9a982' };
function portrait(cx, cy, w = 150, h = 190) { // framed photo of grandpa with black ribbon
  const id = 'pf' + cx;
  return `<defs><clipPath id="${id}"><rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}"/></clipPath></defs>
    <rect x="${cx - w / 2 - 16}" y="${cy - h / 2 - 16}" width="${w + 32}" height="${h + 32}" fill="#c9a24a" rx="6"/>
    <rect x="${cx - w / 2}" y="${cy - h / 2}" width="${w}" height="${h}" fill="#8a8f96"/>
    <g clip-path="url(#${id})">${chibi({ ...TA, x: cx, y: cy + h * 0.95, scale: h / 260 }, 'sticker')}</g>
    <path d="M${cx - w / 2 - 16},${cy - h / 2 + 30} L${cx - w / 2 + 30},${cy - h / 2 - 16}" stroke="#111" stroke-width="18"/>
    <path d="M${cx + w / 2 + 16},${cy - h / 2 + 30} L${cx + w / 2 - 30},${cy - h / 2 - 16}" stroke="#111" stroke-width="18"/>`;
}
function wreath(x, y, r, seed) { // funeral wreath on a stand
  const q = rng(seed); const cols = ['#f4f1e6', '#f0c64a', '#e8e2f0', '#7fa0d8', '#f4f1e6'];
  let f = '';
  for (let i = 0; i < 26; i++) { const a = (i / 26) * Math.PI * 2; f += `<circle cx="${(x + Math.cos(a) * r).toFixed(0)}" cy="${(y + Math.sin(a) * r).toFixed(0)}" r="${(r * 0.22 + q() * 8).toFixed(0)}" fill="${cols[Math.floor(q() * cols.length)]}"/>`; }
  return `<path d="M${x - r * 0.6},${y + r * 3} L${x},${y} L${x + r * 0.6},${y + r * 3}" stroke="#3a2a22" stroke-width="6" fill="none"/>${f}
    <rect x="${x - r * 0.55}" y="${y - r * 0.2}" width="${r * 1.1}" height="${r * 0.9}" fill="#f8f6ee"/><rect x="${x - r * 0.12}" y="${y + r * 0.5}" width="${r * 0.24}" height="${r * 1.2}" fill="#2a3a8a"/>`;
}
function flowerVase(x, y, s, seed) {
  const q = rng(seed); let f = '';
  for (let i = 0; i < 14; i++) f += `<circle cx="${(x + (q() - 0.5) * 90 * s).toFixed(0)}" cy="${(y - 60 * s - q() * 70 * s).toFixed(0)}" r="${(10 + q() * 8) * s}" fill="${['#f4f1e6', '#f0d04a', '#e8e6f6'][i % 3]}"/>`;
  return `<path d="M${x - 24 * s},${y} L${x + 24 * s},${y} L${x + 30 * s},${y - 60 * s} L${x - 30 * s},${y - 60 * s} Z" fill="#c9a24a"/>${f}`;
}
function coffin(cx, y, w = 640) { // white coffin with gold trim on a gilded stand, photo on top-front
  const h = 150, x = cx - w / 2;
  return `<rect x="${x - 60}" y="${y + h}" width="${w + 120}" height="120" fill="#7a2a24"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${x - 40 + i * ((w + 80) / 8)},${y + h + 20} l30,40 l-30,40 l-30,-40 Z" fill="#d9b04a" opacity=".85"/>`).join('')}
    <rect x="${x - 60}" y="${y + h}" width="${w + 120}" height="14" fill="#e8c460"/>
    <path d="M${x},${y + h} L${x + 20},${y} L${x + w - 20},${y} L${x + w},${y + h} Z" fill="#f2eee4"/>
    <path d="M${x - 10},${y + 10} L${x + w + 10},${y + 10} L${x + w - 10},${y - 40} L${x + 10},${y - 40} Z" fill="#f8f4ea"/>
    <path d="M${x},${y + h} L${x + 20},${y} L${x + w - 20},${y} L${x + w},${y + h}" stroke="#d9b04a" stroke-width="10" fill="none"/>
    <path d="M${x + 10},${y - 40} L${x + w - 10},${y - 40}" stroke="#d9b04a" stroke-width="8"/>
    ${Array.from({ length: 6 }, (_, i) => `<circle cx="${x + 70 + i * ((w - 140) / 5)}" cy="${y + h / 2}" r="22" fill="none" stroke="#d9b04a" stroke-width="6"/>`).join('')}`;
}
function templeRoof(x, y, w, color, dark) { // tiered Thai roof silhouette with chofa finials
  let s = '';
  for (let k = 0; k < 3; k++) { const ww = w - k * w * 0.22, yy = y - k * w * 0.12, xx = x + (w - ww) / 2;
    s += `<path d="M${xx},${yy} L${xx + ww * 0.5},${yy - w * 0.2} L${xx + ww},${yy} Z" fill="${k ? color : dark}"/>`;
    s += `<path d="M${xx + ww * 0.5},${yy - w * 0.2} q8,-30 -6,-46 M${xx},${yy} q-26,-6 -32,-32 M${xx + ww},${yy} q26,-6 32,-32" stroke="${dark}" stroke-width="8" fill="none" stroke-linecap="round"/>`; }
  return s;
}
function sala({ dark = false } = {}) { // open-sided temple pavilion at night, coffin at the back
  const q = rng(91);
  const far = `${grad('sky', [[0, '#0b0c18'], [1, '#22233a']])}${FULL('url(#sky)')}
    ${blobs(5, 50, [-96, 2016], [-54, 260], [1, 2], '#cfd6ff').replaceAll('<circle', '<circle opacity=".45"')}
    <g filter="url(#b3)">${templeRoof(1320, 470, 520, '#232032', '#16141f')}${R(1380, 470, 400, 160, '#1a1824')}
    ${blobs(9, 50, [-96, 1300], [380, 470], [30, 80], '#10131a')}${R(-96, 450, LW, 400, '#0e1016')}</g>
    ${[180, 640].map((x) => `<circle cx="${x}" cy="500" r="5" fill="#ffd38a"/><circle cx="${x}" cy="500" r="40" fill="#ffb060" opacity=".25" filter="url(#b12)"/>`).join('')}`;
  let tiles = '';
  for (let i = 0; i < 16; i++) tiles += `<path d="M${960 + (i - 7.5) * 120},700 L${960 + (i - 7.5) * 300},1190" stroke="#8a7f70" stroke-width="2" opacity=".5"/>`;
  const hall = `<g filter="url(#b1)">
    ${R(-96, -54, LW, 150, '#3a2622')}${Array.from({ length: 9 }, (_, i) => R(-96 + i * 260, 60, 30, 60, '#2a1a16')).join('')}
    ${R(-96, 90, LW, 18, '#c9a24a')}
    ${[0, 1, 2].map((k) => R(300 + k * 560, 130, 300, 16, dark ? '#9aa0a8' : '#f4fff8', 'rx="6"')).join('')}
    ${R(-96, 700, LW, 500, '#b3a48c')}${tiles}${[760, 840, 950, 1100].map((y) => `<path d="M-96,${y} L2016,${y}" stroke="#8a7f70" stroke-width="2" opacity=".5"/>`).join('')}
    ${R(80, 560, 420, 150, '#c9a24a')}${R(80, 560, 420, 20, '#e8c460')}${[0, 1, 2].map((i) => R(120 + i * 130, 520, 100, 40, '#d97a3a', 'rx="10"')).join('')}
    ${coffin(960, 470)}${portrait(960, 330)}
    ${flowerVase(560, 620, 1.2, 3)}${flowerVase(1360, 620, 1.2, 4)}
    ${wreath(1560, 380, 70, 11)}${wreath(1760, 400, 70, 12)}${wreath(1660, 300, 60, 13)}${wreath(330, 300, 60, 14)}
    ${[-30, 640, 1280, 1950].map((x) => R(x, 100, 60, 620, '#e9e2d6') + R(x, 100, 60, 40, '#b23a2a') + R(x, 680, 60, 40, '#b23a2a')).join('')}
    <path d="M420,860 L1500,860 L1640,1190 L280,1190 Z" fill="#c9a46a" opacity=".55"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${420 + i * 83},860 L${280 + i * 105},1190" stroke="#8a6a3a" stroke-width="3" opacity=".45"/>`).join('')}
  </g>`;
  const fore = `<g filter="url(#b12)">${R(-96, -54, 170, 1260, '#1a1412')}${R(1846, -54, 170, 1260, '#1a1412')}${R(-96, -54, LW, 90, '#140f0d')}</g>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'hall', depth: 0.62, svg: hall }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: dark ? { color: '#141a34', op: 0.62 } : { color: '#1e2236', op: 0.42 },
    lights: dark ? [{ id: 'lamp', x: 960, y: 560, r: 420, color: '#ffb25e', op: 0.4, flicker: 0.3 }]
      : [{ id: 'tube', x: 960, y: 100, r: 1000, color: '#eafff4', op: 0.12, flicker: 0.03 }, { id: 'lamp', x: 960, y: 560, r: 520, color: '#ffb25e', op: 0.38, flicker: 0.15 }],
    fx: { dust: 30, fog: dark ? 0.3 : 0 }, shadows: true,
  };
}
function coffinClose() { // close on the head of the coffin: portrait, incense bowl, oil lamp spot
  const back = `${grad('bg', [[0, '#1a1214'], [1, '#2a1c18']])}${FULL('url(#bg)')}
    <g transform="translate(960,620) scale(1.9) translate(-960,-470)">${coffin(960, 470)}</g>
    ${portrait(960, 300, 230, 290)}
    ${flowerVase(560, 760, 2, 5)}${flowerVase(1360, 760, 2, 6)}
    ${R(-96, 860, LW, 340, '#3a2620')}${R(-96, 860, LW, 12, '#c9a24a')}
    <path d="M1180,860 q0,-50 60,-50 q60,0 60,50 Z" fill="#9a8a6a"/>${[1210, 1240, 1270].map((x, i) => `<path d="M${x},812 L${x + (i - 1) * 6},700" stroke="#c94a3a" stroke-width="4"/><circle cx="${x + (i - 1) * 6}" cy="700" r="4" fill="#ffb060"/>`).join('')}`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: { color: '#1e1a2e', op: 0.45 },
    lights: [{ id: 'lamp', x: 760, y: 720, r: 600, color: '#ffb25e', op: 0.4, flicker: 0.15 }, { x: 960, y: 300, r: 300, color: '#fff0d0', op: 0.12 }],
    fx: { dust: 30, smoke: 0 }, shadows: false,
  };
}
function templeDay({ time = 'day' } = {}) {
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3d3a78'], [0.55, '#c47a8a'], [1, '#f2b27a']] : [[0, '#7fa6d0'], [0.7, '#d8e4e8'], [1, '#f2ead6']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${blobs(12, 60, [-96, 2016], [470, 560], [30, 90], dusk ? '#3a2a40' : '#5a7a5a')}</g>`;
  const mid = `<g filter="url(#b1)">
    ${templeRoof(260, 380, 720, '#d9792e', '#2f6a4a')}${R(330, 380, 580, 260, '#f2ece0')}${[0, 1, 2, 3].map((i) => R(380 + i * 140, 440, 60, 120, '#3a2a1e', 'rx="30"')).join('')}${R(300, 640, 640, 30, '#e0d6c4')}
    ${R(1500, 160, 60, 380, '#d8cfc0')}${R(1480, 140, 100, 30, '#c9a24a')}${R(1390, 520, 280, 140, '#e8e0d2')}${templeRoof(1370, 520, 320, '#c9a24a', '#8a6a3a')}
    <path d="M1140,660 C1130,520 1160,420 1120,300" stroke="#4a3a2a" stroke-width="40" fill="none"/>
    ${blobs(14, 40, [960, 1320], [160, 380], [50, 90], dusk ? '#2e3a2a' : '#4f7a3e')}</g>`;
  const ground = `${grad('gr', dusk ? [[0, '#8a6a5a'], [1, '#6a4a40']] : [[0, '#e6d6b4'], [1, '#d2bf98']])}${R(-96, 660, LW, 540, 'url(#gr)')}`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'mid', depth: 0.6, svg: mid }, { id: 'ground', depth: 0.9, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a3060', op: 0.2 } : { color: '#f0dcc0', op: 0.08 },
    lights: dusk ? [{ x: 1700, y: 400, r: 600, color: '#ffc47a', op: 0.35 }] : [{ x: 1700, y: 60, r: 800, color: '#fff0d0', op: 0.3 }],
    fx: { dust: 50, bokeh: 8 }, shadows: true,
  };
}
function phonePhoto() { // the sala as seen in a phone photo (landscape), with a phone bezel in front
  const L = sala();
  const bezel = `<path fill-rule="evenodd" d="M-96,-54 H2016 V1134 H-96 Z M300,110 H1620 A40,40 0 0 1 1660,150 V930 A40,40 0 0 1 1620,970 H300 A40,40 0 0 1 260,930 V150 A40,40 0 0 1 300,110 Z" fill="#050507"/>
    <rect x="230" y="80" width="1460" height="920" rx="70" fill="none" stroke="#2a2a30" stroke-width="22"/>
    <circle cx="1760" cy="540" r="34" fill="none" stroke="#bbb" stroke-width="6"/><circle cx="1760" cy="540" r="24" fill="#ddd"/>
    <rect x="140" y="500" width="60" height="80" rx="10" fill="#333"/>`;
  return { ...L, layers: [...L.layers, { id: 'bezel', depth: 1.0, svg: bezel }], fx: { dust: 0 } };
}


// ================================================================ EP04: the 3 a.m. dark-moon market
function plantern(x, y, r = 30, color = '#c93a2a', lit = true, str = 60) { // hanging paper lantern
  return `<path d="M${x},${y - r - str} L${x},${y - r}" stroke="#2a1a14" stroke-width="2.5"/>
    ${lit ? `<circle cx="${x}" cy="${y}" r="${r * 2.6}" fill="#ff9a4a" opacity=".22" filter="url(#b12)"/>` : ''}
    <ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.15}" fill="${lit ? color : '#3a2a28'}"/>
    ${lit ? `<ellipse cx="${x}" cy="${y}" rx="${r * 0.55}" ry="${r * 0.8}" fill="#ffd28a" opacity=".55" filter="url(#b3)"/>` : ''}
    ${[-0.5, 0, 0.5].map((k) => `<path d="M${x + k * r},${y - r * 1.1} Q${x + k * r * 1.5},${y} ${x + k * r},${y + r * 1.1}" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>`).join('')}
    <rect x="${x - r * 0.5}" y="${y - r * 1.25}" width="${r}" height="${r * 0.22}" fill="#2a1a14"/><rect x="${x - r * 0.5}" y="${y + r * 1.05}" width="${r}" height="${r * 0.22}" fill="#2a1a14"/>
    <path d="M${x},${y + r * 1.27} L${x},${y + r * 1.9}" stroke="${lit ? '#e8b040' : '#4a3a2a'}" stroke-width="4"/>`;
}
const lanternLights = (pts, op = 0.32, r = 260) => pts.map(([x, y]) => ({ id: 'lamp', x, y, r, color: '#ff9a4a', op, flicker: 0.25 }));
function rainTree(x, y, w, color) { // umbrella-shaped rain tree silhouette
  return `<path d="M${x - w * 0.04},${y} C${x - w * 0.03},${y - w * 0.25} ${x - w * 0.1},${y - w * 0.35} ${x - w * 0.25},${y - w * 0.42} M${x},${y - w * 0.2} C${x + w * 0.05},${y - w * 0.3} ${x + w * 0.15},${y - w * 0.38} ${x + w * 0.3},${y - w * 0.42}" stroke="${color}" stroke-width="${w * 0.05}" fill="none"/>
    ${R(x - w * 0.04, y - w * 0.3, w * 0.08, w * 0.3, color)}
    ${blobs(Math.round(x), 26, [x - w * 0.5, x + w * 0.5], [y - w * 0.56, y - w * 0.4], [w * 0.05, w * 0.11], color)}`;
}
function stallBox(x, y, w, h, awn, seed, vendor = true) { // a market stall seen from the lane
  const q = rng(seed);
  let goods = '';
  for (let i = 0; i < 6; i++) goods += R((x + 14 + i * (w - 28) / 6).toFixed(0), (y + h * 0.55 - 20 - q() * 20).toFixed(0), ((w - 40) / 7).toFixed(0), (20 + q() * 20).toFixed(0), ['#8a6a4a', '#b8a888', '#6a7a6a', '#a05a4a', '#d8d0b8'][Math.floor(q() * 5)], 'rx="4"');
  return `${R(x, y, w, h, '#1a1416')}
    ${vendor ? `<g opacity=".95"><ellipse cx="${x + w / 2}" cy="${y + h * 0.42}" rx="${w * 0.14}" ry="${h * 0.2}" fill="#0c0a0c"/><path d="M${x + w / 2 - w * 0.26},${y + h * 0.28} L${x + w / 2},${y + h * 0.1} L${x + w / 2 + w * 0.26},${y + h * 0.28} Z" fill="#6a5a3a"/></g>` : ''}
    ${R(x - 10, y + h * 0.55, w + 20, h * 0.45, '#5a3e2c')}${R(x - 10, y + h * 0.55, w + 20, 10, '#7a5a3a')}${goods}
    <path d="M${x - 20},${y} L${x + w + 20},${y} L${x + w + 40},${y + 46} L${x - 40},${y + 46} Z" fill="${awn}"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${x - 40 + i * (w + 80) / 6},${y + 46} q${(w + 80) / 12},18 ${(w + 80) / 6},0" fill="${awn}"/>`).join('')}`;
}
function roadNight({ lanterns = false } = {}) {
  const pts = [[420, 600], [520, 590], [610, 604], [700, 588], [800, 598], [880, 592]];
  const far = `${grad('sky', [[0, '#05060f'], [1, '#1c1e30']])}${FULL('url(#sky)')}
    ${blobs(7, 90, [-96, 2016], [-54, 420], [1, 2.2], '#cfd6ff').replaceAll('<circle', '<circle opacity=".5"')}
    <g filter="url(#b3)">${blobs(17, 70, [-96, 2016], [520, 580], [20, 60], '#0b0c12')}${R(-96, 560, LW, 60, '#0b0c12')}</g>
    ${lanterns ? pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#ffc070"/><circle cx="${x}" cy="${y}" r="30" fill="#ff9a4a" opacity=".35" filter="url(#b12)"/>`).join('') : ''}`;
  const mid = `<g filter="url(#b1)">${grad('fd', [[0, '#141612'], [1, '#22241c']])}${R(-96, 600, LW, 200, 'url(#fd)')}
    ${rainTree(1450, 640, 900, '#07080b')}
    ${grass(41, 900, { yBase: 800, topMin: 610, topMax: 690, colors: ['#1c1f18', '#262a20', '#151711'], wMin: 2, wMax: 3, xMin: -96, xMax: 2016, lean: 14 })}</g>`;
  const ground = `${grad('rd', [[0, '#2a2620'], [1, '#141210']])}<path d="M760,760 L1160,760 L1700,1190 L220,1190 Z" fill="url(#rd)"/><path d="M760,760 L1160,760 L1700,1190 L220,1190 Z" fill="#8a7a5a" opacity=".35"/>
    <path d="M960,770 L960,1190" stroke="#3a342a" stroke-width="30" opacity=".5" stroke-dasharray="1 0"/>
    ${grass(42, 300, { yBase: 1190, topMin: 760, topMax: 1100, colors: ['#1a1c15', '#22251c'], wMin: 2, wMax: 4, xMin: -96, xMax: 400 })}${grass(43, 300, { yBase: 1190, topMin: 760, topMax: 1100, colors: ['#1a1c15', '#22251c'], wMin: 2, wMax: 4, xMin: 1520, xMax: 2016 })}`;
  const fore = grass(44, 80, { yBase: H + 110, topMin: 880, topMax: 1020, colors: ['#0e0f0b', '#15160f'], wMin: 12, wMax: 22, lean: 100, xMin: -96, xMax: 2016, filter: 'blur12' });
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'mid', depth: 0.5, svg: mid }, { id: 'ground', depth: 0.9, svg: ground }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: { color: '#141a34', op: 0.22 },
    lights: [{ x: 960, y: 980, r: 800, color: '#fff2c8', op: 0.26 }, { x: 1400, y: 300, r: 900, color: '#8a9aff', op: 0.12 }, ...(lanterns ? [{ x: 650, y: 595, r: 420, color: '#ff9a4a', op: 0.28, flicker: 0.2 }] : [])],
    fx: { dust: 20, fireflies: 12 }, shadows: true,
  };
}
function marketGate() {
  const lane = [[700, 520, 14], [820, 500, 12], [1100, 500, 12], [1220, 520, 14]];
  const far = `${grad('sky', [[0, '#05060f'], [1, '#1c1a2a']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${rainTree(960, 520, 1100, '#08080c')}${R(-96, 500, LW, 200, '#0c0b10')}
    ${[560, 760, 1160, 1360].map((x, i) => stallBox(x - 80, 440, 160, 110, i % 2 ? '#4a2a3a' : '#3a2a4a', 70 + i, false)).join('')}</g>
    <g filter="url(#b1)">${lane.map(([x, y, r]) => plantern(x, y, r, '#c93a2a', true, 30)).join('')}</g>`;
  const gate = `<g filter="url(#b1)">
    ${R(-96, 700, LW, 500, '#2a2420')}<path d="M820,700 L1100,700 L1500,1190 L420,1190 Z" fill="#4a3c2e"/>
    ${R(470, 150, 54, 640, '#8a7a4a')}${R(1396, 150, 54, 640, '#8a7a4a')}${[0, 1, 2, 3, 4, 5].map((k) => R(470, 200 + k * 100, 54, 8, '#5a4a2a') + R(1396, 200 + k * 100, 54, 8, '#5a4a2a')).join('')}
    ${R(400, 150, 1120, 46, '#7a6a3e')}${R(400, 196, 1120, 10, '#4a3a22')}
    <path d="M560,206 Q960,300 1360,206" stroke="#2a1a14" stroke-width="3" fill="none"/>
    ${[640, 800, 960, 1120, 1280].map((x, i) => plantern(x, 300 - Math.abs(i - 2) * 22, 34, i === 2 ? '#e8d8b0' : '#c93a2a', true, 40)).join('')}
    ${[[560, 760], [1360, 760]].map(([x, y]) => `<path d="M${x - 50},${y} L${x + 50},${y} L${x + 40},${y + 40} L${x - 40},${y + 40} Z" fill="#6a4a2a"/>${R(x - 4, y - 70, 8, 70, '#c94a3a')}`).join('')}
  </g>`;
  const fore = grass(45, 70, { yBase: H + 110, topMin: 880, topMax: 1020, colors: ['#0e0f0b', '#15160f'], wMin: 12, wMax: 22, lean: 100, xMin: -96, xMax: 2016, filter: 'blur12' });
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'gate', depth: 0.75, svg: gate }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: { color: '#1a1430', op: 0.4 },
    lights: [...lanternLights([[640, 256], [800, 278], [960, 300], [1120, 278], [1280, 256]], 0.3, 280), { id: 'lamp', x: 960, y: 520, r: 500, color: '#ff8a3a', op: 0.2, flicker: 0.2 }],
    fx: { dust: 30, fog: 0.4, fireflies: 8 }, shadows: true,
  };
}
function market({ dark = false } = {}) { // the lane between two rows of stalls, lanterns strung overhead
  const far = `${grad('sky', [[0, '#05060f'], [1, '#1a1826']])}${FULL('url(#sky)')}
    <g filter="url(#b6)">${rainTree(960, 560, 900, '#07070a')}${R(-96, 520, LW, 300, '#0b0a0e')}</g>
    <g filter="url(#b3)">${[700, 820, 1100, 1220].map((x, i) => stallBox(x - 60, 420, 120, 100, '#3a2434', 80 + i, true)).join('')}
    ${[[760, 380], [960, 360], [1160, 380]].map(([x, y]) => plantern(x, y, 10, '#c93a2a', !dark, 20)).join('')}</g>`;
  const L = [[220, 260], [560, 230], [960, 220], [1360, 230], [1700, 260]];
  const stalls = `<g filter="url(#b1)">
    ${R(-96, 640, LW, 560, '#2a2220')}<path d="M760,640 L1160,640 L1720,1190 L200,1190 Z" fill="#3e3226"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${760 + i * 57},640 L${200 + i * 217},1190" stroke="#2a2018" stroke-width="2" opacity=".5"/>`).join('')}
    ${stallBox(-60, 320, 420, 420, '#6a2a2a', 1)}${stallBox(380, 400, 300, 300, '#2e3a5a', 2)}
    ${stallBox(1240, 400, 300, 300, '#5a4a2a', 3)}${stallBox(1560, 320, 420, 420, '#3a2a4a', 4)}
    <path d="M-96,150 Q480,250 960,200 T2016,150" stroke="#1a1210" stroke-width="3" fill="none"/>
    ${L.map(([x, y], i) => plantern(x, y + 20, 30, i === 2 ? '#e8d8b0' : '#c93a2a', !dark || i === 2, 50)).join('')}
  </g>`;
  const fore = `<g filter="url(#b12)">${R(-96, -54, 120, 1260, '#0c0a0a')}${R(1896, -54, 120, 1260, '#0c0a0a')}</g>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'stalls', depth: 0.7, svg: stalls }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: dark ? { color: '#0e1228', op: 0.5 } : { color: '#1e1630', op: 0.26 },
    lights: dark ? lanternLights([[960, 240]], 0.3, 360) : [...lanternLights(L.map(([x, y]) => [x, y + 20]), 0.26, 300), { x: 960, y: 900, r: 800, color: '#ff9a4a', op: 0.12 }],
    fx: { dust: 30, fog: dark ? 0.5 : 0.25, bokeh: dark ? 0 : 10 }, shadows: true,
  };
}
function stall({ kind = 'odd' } = {}) { // close on one stall from the customer side; the vendor stands between back and table
  const q = rng(kind === 'odd' ? 101 : 102);
  const back = `${grad('bg', [[0, '#120c10'], [1, '#22161a']])}${FULL('url(#bg)')}
    ${R(-96, -54, LW, 160, kind === 'odd' ? '#5a2424' : '#2a3a5a')}${Array.from({ length: 12 }, (_, i) => `<path d="M${-96 + i * 180},106 q90,40 180,0" fill="${kind === 'odd' ? '#5a2424' : '#2a3a5a'}"/>`).join('')}
    ${R(140, 200, 1640, 520, '#2a1e1c')}${R(140, 200, 1640, 520, '#000', 'opacity=".25"')}
    ${plantern(300, 300, 46, '#c93a2a', true, 80)}${plantern(1620, 300, 46, '#c93a2a', true, 80)}`;
  let goods = '';
  if (kind === 'odd') { // stopped clocks, old photos, combs, jars
    for (let i = 0; i < 5; i++) { const x = 260 + i * 330, y = 760; goods += `<circle cx="${x}" cy="${y}" r="52" fill="#d8ccb0" stroke="#6a4a2a" stroke-width="10"/><path d="M${x},${y} L${x},${y - 34} M${x},${y} L${x + 26},${y}" stroke="#2a1a14" stroke-width="6" stroke-linecap="round"/>`; }
    for (let i = 0; i < 4; i++) { const x = 400 + i * 330, y = 880; goods += `<rect x="${x}" y="${y}" width="110" height="80" fill="#e8e0c8" transform="rotate(${(q() - 0.5) * 14} ${x + 55} ${y + 40})"/><rect x="${x + 10}" y="${y + 10}" width="90" height="60" fill="#6a6058" transform="rotate(${(q() - 0.5) * 14} ${x + 55} ${y + 40})"/>`; }
  } else { // khanom krok pan with steam
    goods = `<ellipse cx="960" cy="840" rx="330" ry="90" fill="#1a1a1c"/><ellipse cx="960" cy="830" rx="300" ry="76" fill="#2c2c30"/>
      ${Array.from({ length: 14 }, (_, i) => { const a = (i / 14) * Math.PI * 2, x = 960 + Math.cos(a) * 200, y = 830 + Math.sin(a) * 46; return `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="34" ry="14" fill="#f2e6c8"/><ellipse cx="${x.toFixed(0)}" cy="${(y - 2).toFixed(0)}" rx="18" ry="7" fill="#e8c88a"/>`; }).join('')}
      <ellipse cx="960" cy="830" rx="34" ry="14" fill="#f2e6c8"/>
      <g filter="url(#b12)" opacity=".35">${[860, 960, 1060].map((x) => `<path d="M${x},780 C${x - 40},700 ${x + 40},640 ${x},560" stroke="#fff" stroke-width="30" fill="none"/>`).join('')}</g>
      ${R(300, 860, 160, 70, '#7a5a3a', 'rx="8"')}${R(1460, 860, 160, 70, '#7a5a3a', 'rx="8"')}`;
  }
  const table = `<g>${R(-96, 720, LW, 500, '#5a3e2c')}${R(-96, 720, LW, 18, '#7a5a3a')}${R(-96, 1000, LW, 220, '#3a281c')}${goods}</g>`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS', { id: 'table', depth: 0.95, svg: table }],
    tint: { color: '#1e1428', op: 0.3 },
    lights: lanternLights([[300, 300], [1620, 300]], 0.36, 420),
    fx: { dust: 30, smoke: kind === 'food' ? 1 : 0 }, shadows: false,
  };
}
function darkStall() { // a stall with no lantern: just a black mouth in the lane
  const L = market({ dark: true });
  const hole = `<g filter="url(#b3)">${R(620, 260, 680, 560, '#2a1e1c')}${R(660, 330, 600, 500, '#000')}
    <path d="M580,260 L1340,260 L1380,330 L540,330 Z" fill="#2a1a1a"/>${plantern(960, 420, 34, '#2a2222', false, 60)}
    <ellipse cx="930" cy="610" rx="7" ry="4" fill="#d8e0ff" opacity=".0"/></g>`;
  return { ...L, layers: [L.layers[0], L.layers[1], { id: 'hole', depth: 0.8, svg: hole }, 'ACTORS', L.layers[3]], lights: lanternLights([[300, 250]], 0.18, 300), fx: { dust: 20, fog: 0.6 } };
}
function bigTree() { // the huge rain tree at the heart of the market: ribbons, offerings, lanterns in branches
  const far = `${grad('sky', [[0, '#05060f'], [1, '#1a1826']])}${FULL('url(#sky)')}
    <g filter="url(#b6)">${[200, 1700].map((x, i) => stallBox(x - 120, 480, 240, 180, '#3a2434', 90 + i, true)).join('')}${R(-96, 600, LW, 300, '#0b0a0e')}</g>`;
  const pts = [[520, 320], [760, 240], [1180, 250], [1420, 330], [960, 180]];
  const tree = `<g filter="url(#b1)">
    ${R(-96, 760, LW, 440, '#2a2220')}
    <path d="M860,780 C880,560 820,420 640,300 M1060,780 C1040,560 1100,420 1300,300 M940,600 C930,400 960,260 980,120" stroke="#1e1612" stroke-width="70" fill="none" stroke-linecap="round"/>
    <path d="M800,800 C840,600 860,500 900,420 L1020,420 C1060,500 1080,600 1120,800 Z" fill="#241a14"/>
    ${blobs(301, 40, [-96, 2016], [-54, 200], [80, 160], '#0e100c')}
    ${[[-0, '#d84a3a'], [24, '#e8c040'], [48, '#3a8a4a']].map(([dy, c]) => `<path d="M800,${640 + dy} Q960,${670 + dy} 1120,${640 + dy}" stroke="${c}" stroke-width="18" fill="none"/>`).join('')}
    ${[[700, 800], [1220, 800]].map(([x, y]) => `<path d="M${x - 60},${y} L${x + 60},${y} L${x + 50},${y + 40} L${x - 50},${y + 40} Z" fill="#8a6a3a"/>${[-24, 0, 24].map((d) => `<path d="M${x + d},${y} L${x + d * 1.4},${y - 90}" stroke="#c94a3a" stroke-width="4"/>`).join('')}`).join('')}
    ${[[820, 830], [1100, 830]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="40" ry="14" fill="#e8d8b0"/><path d="M${x - 30},${y} q30,-50 60,0" fill="#e8a040"/>`).join('')}
    ${pts.map(([x, y]) => plantern(x, y, 26, '#c93a2a', true, 70)).join('')}
  </g>`;
  const fore = grass(46, 60, { yBase: H + 110, topMin: 900, topMax: 1030, colors: ['#0e0f0b', '#15160f'], wMin: 12, wMax: 22, lean: 100, xMin: -96, xMax: 2016, filter: 'blur12' });
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'tree', depth: 0.7, svg: tree }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: { color: '#141030', op: 0.4 },
    lights: lanternLights(pts, 0.28, 280),
    fx: { dust: 30, fog: 0.35, fireflies: 10 }, shadows: true,
  };
}
function lanternShop() { // the last stall: walls of lanterns, an old man behind the counter
  const q = rng(111); let wall = '';
  const pts = [];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const x = 140 + c * 205 + (r % 2) * 60, y = 120 + r * 150; const lit = q() < 0.7; wall += plantern(x, y, 30 + q() * 10, ['#c93a2a', '#e8d8b0', '#d8902a', '#8a2a4a'][Math.floor(q() * 4)], lit, 30); if (lit && (c + r) % 3 === 0) pts.push([x, y]); }
  const back = `${grad('bg', [[0, '#140c0e'], [1, '#2a1814']])}${FULL('url(#bg)')}<g filter="url(#b1)">${wall}</g>`;
  const table = `${R(-96, 760, LW, 460, '#4a3020')}${R(-96, 760, LW, 18, '#6a4a2a')}${plantern(1500, 700, 40, '#e8d8b0', true, 0)}${R(300, 800, 260, 60, '#2a1a14', 'rx="8"')}`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS', { id: 'table', depth: 0.95, svg: table }],
    tint: { color: '#20140a', op: 0.2 },
    lights: [...lanternLights(pts, 0.2, 260), { id: 'lamp', x: 1500, y: 700, r: 500, color: '#ffcf8a', op: 0.35, flicker: 0.15 }],
    fx: { dust: 40, bokeh: 12 }, shadows: false,
  };
}
function carMirror() { // inside the car at night: windshield, dashboard, the rear-view mirror shows the market behind
  const back = `${grad('sky', [[0, '#05060f'], [1, '#14161e']])}${FULL('url(#sky)')}
    <path d="M760,620 L1160,620 L1700,1000 L220,1000 Z" fill="#2a2620"/><ellipse cx="960" cy="760" rx="600" ry="160" fill="#fff2c8" opacity=".16" filter="url(#b24)"/>
    ${blobs(19, 40, [-96, 2016], [520, 640], [20, 60], '#07080b')}`;
  const cabin = `<path fill-rule="evenodd" d="M-96,-54 H2016 V1134 H-96 Z M260,120 Q960,60 1660,120 L1820,760 Q960,720 100,760 Z" fill="#0c0c10"/>
    ${R(-96, 760, LW, 440, '#16161c')}<path d="M100,760 Q960,700 1820,760 L1820,800 Q960,740 100,800 Z" fill="#202028"/>
    <circle cx="560" cy="980" r="240" fill="none" stroke="#1e1e24" stroke-width="44"/><circle cx="560" cy="980" r="60" fill="#1e1e24"/>
    ${R(1180, 820, 220, 60, '#0a1a12', 'rx="8"')}<text x="1290" y="864" text-anchor="middle" font-family="monospace" font-size="40" fill="#5aff9a">03:00</text>
    ${R(950, 120, 20, 70, '#1a1a20')}
    <g><rect x="700" y="180" width="520" height="150" rx="40" fill="#1a1a20"/>
      <clipPath id="mclip"><rect x="720" y="196" width="480" height="118" rx="32"/></clipPath>
      <g clip-path="url(#mclip)"><rect x="720" y="196" width="480" height="118" fill="#0a0a12"/>
        ${[780, 840, 900, 960, 1020, 1080, 1140].map((x, i) => `<circle cx="${x}" cy="${262 + (i % 2) * 6}" r="16" fill="#ff9a4a" opacity=".35"/><circle cx="${x}" cy="${262 + (i % 2) * 6}" r="5" fill="#ffd28a"/>`).join('')}
        <path d="M1010,312 L1010,250 Q1010,232 1022,232 Q1034,232 1034,250 L1034,312 Z" fill="#000"/><circle cx="1022" cy="228" r="13" fill="#000"/>
        <path d="M1034,252 L1056,226" stroke="#000" stroke-width="8" stroke-linecap="round"/>
      </g></g>`;
  return {
    layers: [{ id: 'back', depth: 0.5, svg: back }, 'ACTORS', { id: 'cabin', depth: 0.95, svg: cabin }],
    tint: { color: '#0e1228', op: 0.3 },
    lights: [{ x: 960, y: 255, r: 300, color: '#ff9a4a', op: 0.16, flicker: 0.2 }, { x: 1290, y: 850, r: 160, color: '#5aff9a', op: 0.12 }],
    fx: { dust: 10 }, shadows: false,
  };
}
function watchClose() { // dawn light, Boss's wrist on the steering wheel, the watch stopped at 3:00
  const back = `${grad('sky', [[0, '#7d8fb8'], [0.6, '#e8b8a8'], [1, '#f6d8b0']])}${FULL('url(#sky)')}
    <g filter="url(#b12)">${R(-96, 600, LW, 600, '#5a5048')}<circle cx="1500" cy="380" r="140" fill="#fff0d0" opacity=".7"/></g>
    <path d="M-96,1134 C300,820 700,700 1100,700 C1500,700 1800,820 2016,1000 L2016,1134 Z" fill="#1c1c22"/>
    <path d="M-96,860 C300,800 600,760 900,770 L1500,760 L1560,960 L-96,1100 Z" fill="#d9a982"/>
    <rect x="900" y="660" width="140" height="300" rx="20" fill="#2a2a30"/>
    <circle cx="970" cy="810" r="130" fill="#c9c0aa" stroke="#3a3a40" stroke-width="18"/><circle cx="970" cy="810" r="108" fill="#f2ecdc"/>
    ${Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<path d="M${(970 + Math.sin(a) * 92).toFixed(0)},${(810 - Math.cos(a) * 92).toFixed(0)} L${(970 + Math.sin(a) * 102).toFixed(0)},${(810 - Math.cos(a) * 102).toFixed(0)}" stroke="#3a3a40" stroke-width="${i % 3 ? 3 : 7}"/>`; }).join('')}
    <path d="M970,810 L970,725 M970,810 L1035,810" stroke="#1a1a20" stroke-width="9" stroke-linecap="round"/><circle cx="970" cy="810" r="9" fill="#1a1a20"/>
    <path d="M970,812 L962,880" stroke="#c93a2a" stroke-width="3"/>`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: { color: '#e8c8b0', op: 0.08 }, lights: [{ x: 1500, y: 380, r: 800, color: '#ffe0b8', op: 0.3 }], fx: { dust: 40 }, shadows: false,
  };
}

// ================================================================ EP05: the old girls' dorm on the mountain
function pine(x, y, h, color) {
  let s = R(x - h * 0.02, y - h * 0.25, h * 0.04, h * 0.25, color);
  for (let k = 0; k < 4; k++) { const w = h * (0.32 - k * 0.06), yy = y - h * 0.18 - k * h * 0.2; s += `<path d="M${x - w},${yy} L${x},${yy - h * 0.32} L${x + w},${yy} Z" fill="${color}"/>`; }
  return s;
}
function bunk(x, y, w, { top = 'blue', low = 'blue', made = true } = {}) { // metal bunk bed; y = floor line
  const blanket = (c) => ({ blue: '#4a5a8a', pink: '#b86a7a', grey: '#8a8a90', none: '#c9c4b4' }[c]);
  const mat = (yy, c) => `${R(x + 10, yy - 46, w - 20, 46, '#e8e2d2', 'rx="8"')}${c !== 'none' ? R(x + 70, yy - 52, w - 90, 40, blanket(c), 'rx="10"') + R(x + 16, yy - 62, 70, 26, '#f4f0e6', 'rx="10"') : ''}`;
  return `${[x, x + w - 16].map((px) => R(px, y - 560, 16, 560, '#6a7078')).join('')}
    ${mat(y - 120, low)}${R(x, y - 120, w, 14, '#6a7078')}
    ${mat(y - 400, top)}${R(x, y - 400, w, 14, '#6a7078')}${R(x, y - 470, w, 10, '#6a7078')}
    ${[0, 1, 2, 3].map((k) => R(x + w - 60, y - 390 + k * 70, 44, 8, '#6a7078')).join('')}`;
}
function dorm({ dark = false, sleeper = false, fog = false } = {}) {
  const back = `${R(-96, -54, LW, 900, '#b9c9b4')}${R(-96, 520, LW, 330, '#7a8a76')}${R(-96, 516, LW, 10, '#5a6a56')}
    ${R(-96, -54, LW, 60, '#9aa894')}${R(700, 10, 520, 18, dark ? '#8a9098' : '#f6fff8', 'rx="8"')}
    ${R(640, 180, 380, 340, fog ? '#c9ccd4' : '#141a2c')}${fog ? `<g filter="url(#b12)">${blobs(55, 20, [640, 1020], [180, 520], [40, 90], '#e8eaf0')}</g>` : blobs(53, 25, [640, 1020], [180, 360], [1, 2], '#cfd6ff')}
    ${fog ? '' : pine(760, 520, 260, '#0c1018') + pine(930, 520, 320, '#0c1018')}
    ${R(626, 166, 408, 368, 'none', 'stroke="#e8e4d8" stroke-width="20"')}${[0, 1, 2, 3, 4].map((k) => R(690 + k * 70, 180, 8, 340, '#3a3a40')).join('')}<path d="M640,350 L1020,350" stroke="#e8e4d8" stroke-width="12"/>
    ${R(1080, 230, 250, 620, '#8a5a3a')}${R(1080, 230, 250, 620, 'none', 'stroke="#5a3a24" stroke-width="12"')}<circle cx="1300" cy="560" r="12" fill="#d8c070"/>
    ${R(1120, 300, 170, 220, '#f2ecd8')}${[0, 1, 2, 3, 4, 5, 6].map((k) => R(1136, 336 + k * 24, 110 - (k % 3) * 20, 6, '#6a5a4a')).join('')}${R(1150, 306, 110, 14, '#b23a2a')}
    ${grad('fl', [[0, '#7a5a3e'], [1, '#5a3e2a']])}${R(-96, 850, LW, 350, 'url(#fl)')}${Array.from({ length: 10 }, (_, i) => `<path d="M-96,${870 + i * 34} L2016,${870 + i * 34}" stroke="#4a3220" stroke-width="2" opacity=".5"/>`).join('')}
    ${bunk(100, 880, 480, { top: 'pink', low: 'blue' })}${bunk(1400, 880, 480, { top: 'none', low: sleeper ? 'grey' : 'none' })}
    ${sleeper ? `<path d="M1440,770 Q1470,650 1620,660 Q1760,650 1860,700 L1860,770 Z" fill="#b4b4be"/><path d="M1500,700 Q1640,690 1840,720" stroke="#8a8a96" stroke-width="6" fill="none"/>
      <ellipse cx="1452" cy="700" rx="44" ry="36" fill="#0b090b"/>
      ${[0, 1, 2, 3, 4, 5, 6].map((k) => `<path d="M${1420 + k * 9},${712 + k * 2} C${1400 + k * 8},${790} ${1396 + k * 10},${880} ${1388 + k * 12},${960 - k * 6}" stroke="#0b090b" stroke-width="9" fill="none" stroke-linecap="round"/>`).join('')}
      <path d="M1560,770 C1556,820 1552,860 1548,900" stroke="#e8e2dc" stroke-width="16" stroke-linecap="round"/><ellipse cx="1547" cy="908" rx="12" ry="16" fill="#e8e2dc"/>` : ''}`;
  const lights = dark
    ? [{ x: 830, y: 350, r: 600, color: fog ? '#d8dce8' : '#8aa0ff', op: 0.2 }]
    : [{ id: 'lamp', x: 960, y: 20, r: 1100, color: '#f6fff4', op: 0.16, flicker: 0.03 }, { x: 830, y: 350, r: 400, color: '#8aa0ff', op: 0.1 }];
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: dark ? { color: '#101830', op: 0.6 } : { color: '#1e2a36', op: 0.3 },
    lights, fx: { dust: dark ? 20 : 30, fog: fog ? 0.3 : 0 }, shadows: !dark,
  };
}
function doorGap({ feet = false } = {}) { // low angle on the closed door, light leaking underneath
  const back = `${R(-96, -54, LW, 1000, '#5a6a56')}${R(-96, -54, LW, 1000, '#000', 'opacity=".55"')}
    ${R(560, -54, 800, 900, '#6a4228')}${R(560, -54, 800, 900, 'none', 'stroke="#3a2416" stroke-width="20"')}${R(640, 40, 640, 300, 'none', 'stroke="#4a2e1c" stroke-width="10"')}${R(640, 420, 640, 330, 'none', 'stroke="#4a2e1c" stroke-width="10"')}
    <circle cx="1290" cy="460" r="22" fill="#a89050"/>
    ${R(560, 840, 800, 16, '#fff6d8')}<rect x="560" y="836" width="800" height="24" fill="#fff0c0" opacity=".6" filter="url(#b6)"/>
    ${feet ? R(780, 836, 110, 24, '#060404') + R(1010, 836, 110, 24, '#060404') : ''}
    ${grad('fl', [[0, '#3a281a'], [1, '#1e140c']])}${R(-96, 856, LW, 340, 'url(#fl)')}
    <path d="M560,860 L300,1190 L1620,1190 L1360,860 Z" fill="#fff0c0" opacity=".12" filter="url(#b12)"/>`;
  return {
    layers: [{ id: 'back', depth: 0.75, svg: back }, 'ACTORS'],
    tint: { color: '#101830', op: 0.4 },
    lights: [{ id: 'lamp', x: 960, y: 860, r: 700, color: '#fff0c0', op: 0.3, flicker: 0.08 }], fx: { dust: 25 }, shadows: false,
  };
}
function corridor({ dark = false } = {}) {
  let doors = '';
  for (let k = 0; k < 5; k++) { const t = k / 5, xl = 60 + t * 640, xr = 1860 - t * 640, h = 620 * (1 - t * 0.75), top = 200 + t * 280, w = 110 * (1 - t * 0.7);
    doors += `<path d="M${xl},${top} L${xl + w},${top + 20 * (1 - t)} L${xl + w},${top + h - 20 * (1 - t)} L${xl},${top + h} Z" fill="#6a4228"/><path d="M${xr},${top} L${xr - w},${top + 20 * (1 - t)} L${xr - w},${top + h - 20 * (1 - t)} L${xr},${top + h} Z" fill="#6a4228"/>`; }
  const back = `${R(-96, -54, LW, 1250, '#9aa894')}
    <path d="M-96,-54 L800,420 L1120,420 L2016,-54 Z" fill="#d8dccf"/>
    <path d="M-96,1190 L800,640 L1120,640 L2016,1190 Z" fill="#6a5a46"/>
    <path d="M-96,-54 L800,420 L800,640 L-96,1190 Z" fill="#a8b6a2"/><path d="M2016,-54 L1120,420 L1120,640 L2016,1190 Z" fill="#a0ae9a"/>
    ${R(800, 420, 320, 220, dark ? '#05060a' : '#1a2234')}${R(880, 450, 160, 140, dark ? '#0a0c14' : '#2a3450')}
    ${doors}
    ${[0, 1, 2, 3].map((k) => { const t = k / 4, y = -20 + t * 400, w = 200 * (1 - t * 0.8); return R(960 - w / 2, y, w, 18 * (1 - t * 0.6), dark && k !== 2 ? '#7a8088' : '#f4fff6', 'rx="6"'); }).join('')}`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: dark ? { color: '#0c1228', op: 0.62 } : { color: '#1e2a36', op: 0.36 },
    lights: dark ? [{ id: 'lamp', x: 960, y: 200, r: 500, color: '#e8fff0', op: 0.18, flicker: 0.4 }] : [{ id: 'lamp', x: 960, y: 100, r: 1000, color: '#f0fff4', op: 0.14, flicker: 0.05 }],
    fx: { dust: 20, fog: dark ? 0.2 : 0 }, shadows: true,
  };
}
function bathroom() { // sinks and a mirror on the left, a row of stalls on the right, the last door closed
  let tiles = '';
  for (let i = 0; i < 40; i++) tiles += `<path d="M${-96 + i * 54},-54 L${-96 + i * 54},1190" stroke="#8aa0a0" stroke-width="1.5" opacity=".35"/>`;
  for (let j = 0; j < 24; j++) tiles += `<path d="M-96,${-54 + j * 54} L2016,${-54 + j * 54}" stroke="#8aa0a0" stroke-width="1.5" opacity=".35"/>`;
  let stalls = '';
  for (let k = 0; k < 4; k++) { const t = k / 4, x = 1820 - t * 640, w = 220 * (1 - t * 0.55), top = 160 + t * 200, h = 700 * (1 - t * 0.5); const shut = k === 3;
    stalls += `<path d="M${x},${top} L${x - w},${top + 30 * (1 - t)} L${x - w},${top + h} L${x},${top + h + 20} Z" fill="${shut ? '#5a6a6a' : '#7a8a8a'}"/>${shut ? '' : `<path d="M${x - w},${top + 30 * (1 - t)} L${x - w - w * 0.5},${top + 50 * (1 - t)} L${x - w - w * 0.5},${top + h - 10} L${x - w},${top + h} Z" fill="#8a9a9a"/>`}`; }
  const back = `${R(-96, -54, LW, 1250, '#c8d6d2')}${tiles}
    ${R(-96, 860, LW, 340, '#9aaaa6')}
    ${R(80, 200, 520, 300, '#2a3238')}${R(96, 216, 488, 268, '#5a6a74')}<path d="M140,240 L300,460 M260,230 L420,460" stroke="#fff" stroke-width="8" opacity=".12"/>
    ${R(60, 560, 560, 60, '#e8eeec', 'rx="10"')}${[180, 460].map((x) => `<ellipse cx="${x}" cy="580" rx="90" ry="18" fill="#b8c4c2"/>`).join('')}${R(60, 620, 560, 240, '#8a9a96')}
    ${stalls}${R(840, 60, 240, 16, '#f4fff6', 'rx="6"')}`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: { color: '#0e1a28', op: 0.5 },
    lights: [{ id: 'lamp', x: 960, y: 70, r: 900, color: '#e8fff6', op: 0.16, flicker: 0.25 }], fx: { dust: 15 }, shadows: true,
  };
}
function fogWindow({ who = false } = {}) { // close on the window when the mist comes in
  const back = `${grad('fg', [[0, '#9aa0b0'], [1, '#c8ccd6']])}${FULL('url(#fg)')}
    <g filter="url(#b12)">${blobs(57, 30, [-96, 2016], [-54, 1134], [60, 160], '#e4e6ee')}</g>
    ${who ? `<g filter="url(#b6)" opacity=".85"><ellipse cx="960" cy="420" rx="120" ry="130" fill="#1a1a22"/><path d="M820,1134 L840,560 Q960,500 1080,560 L1100,1134 Z" fill="#1a1a22"/><path d="M840,330 C780,500 800,700 820,800 M1080,330 C1140,500 1120,700 1100,800" stroke="#1a1a22" stroke-width="50" fill="none"/></g>
      <g opacity=".7">${[[-34, 0], [-14, -12], [6, -14], [26, -8], [40, 14]].map(([dx, dy]) => `<ellipse cx="${1180 + dx}" cy="${560 + dy - 60}" rx="9" ry="34" fill="#f4f6fa"/>`).join('')}<ellipse cx="1180" cy="580" rx="46" ry="54" fill="#f4f6fa"/></g>` : ''}`;
  const frame = `<path fill-rule="evenodd" d="M-96,-54 H2016 V1134 H-96 Z M300,60 H1620 V1020 H300 Z" fill="#b9c9b4"/>${R(-96, -54, LW, 1200, '#000', 'opacity=".45"')}
    ${R(280, 40, 1360, 1000, 'none', 'stroke="#e8e4d8" stroke-width="40"')}${[0, 1, 2, 3, 4, 5].map((k) => R(470 + k * 200, 60, 16, 960, '#2a2a30')).join('')}<path d="M300,540 L1620,540" stroke="#e8e4d8" stroke-width="30"/>
    ${R(930, 500, 60, 80, '#a89050', 'rx="8"')}`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS', { id: 'frame', depth: 0.95, svg: frame }],
    tint: { color: '#101830', op: 0.35 },
    lights: [{ x: 960, y: 540, r: 900, color: '#d8dce8', op: 0.15 }], fx: { dust: 10, fog: 0.5 }, shadows: false,
  };
}
function mountainSchool({ time = 'day' } = {}) {
  const night = time === 'night';
  const far = `${grad('sky', night ? [[0, '#05060f'], [1, '#1c2030']] : [[0, '#8fa6c0'], [1, '#dfe4e8']])}${FULL('url(#sky)')}
    <path d="M-96,520 L200,300 L520,460 L860,240 L1240,440 L1560,280 L2016,480 L2016,700 L-96,700 Z" fill="${night ? '#10141e' : '#7a8a9a'}" filter="url(#b3)"/>
    <path d="M-96,600 L300,420 L700,560 L1100,400 L1500,560 L2016,420 L2016,760 L-96,760 Z" fill="${night ? '#0c1018' : '#5a6e70'}" filter="url(#b3)"/>
    <g filter="url(#b12)" opacity="${night ? 0.25 : 0.6}">${R(-96, 520, LW, 120, '#f0f2f6')}</g>`;
  const mid = `<g filter="url(#b1)">${[-40, 120, 1720, 1880, 1560].map((x, i) => pine(x, 780, 420 + (i % 2) * 80, night ? '#06080c' : '#2a3a2e')).join('')}
    ${R(500, 360, 920, 420, night ? '#3a2a20' : '#8a6040')}<path d="M460,370 L960,230 L1460,370 Z" fill="${night ? '#2a1c16' : '#6a3a2a'}"/>
    ${R(500, 560, 920, 16, night ? '#24180f' : '#5a3a24')}
    ${[0, 1].map((r) => [0, 1, 2, 3, 4, 5].map((c) => R(560 + c * 145, 400 + r * 200, 80, 110, night ? (r === 1 && c === 2 ? '#ffd48a' : '#0c0e14') : '#d8e0e8')).join('')).join('')}
    ${R(870, 660, 180, 120, night ? '#140e0a' : '#4a2e1c')}${R(820, 300, 280, 50, '#efe8d8')}<text x="960" y="338" text-anchor="middle" font-family="sans-serif" font-weight="700" font-size="34" fill="#3a2a1e">หอพักหญิง</text></g>`;
  const ground = `${grad('gr', night ? [[0, '#141a14'], [1, '#0c0e0c']] : [[0, '#7a8a5a'], [1, '#5a6a44']])}${R(-96, 780, LW, 420, 'url(#gr)')}
    <path d="M880,780 L1040,780 L1300,1190 L620,1190 Z" fill="${night ? '#2a2620' : '#b8a888'}"/>`;
  const fore = `<g filter="url(#b12)" opacity="${night ? 0.3 : 0.5}">${blobs(59, 16, [-96, 2016], [900, 1150], [80, 160], '#f0f2f6')}</g>`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'mid', depth: 0.6, svg: mid }, { id: 'ground', depth: 0.9, svg: ground }, 'ACTORS', { id: 'fore', depth: 1.3, svg: fore }],
    tint: night ? { color: '#101830', op: 0.42 } : { color: '#d0d8e0', op: 0.1 },
    lights: night ? [{ x: 1060, y: 655, r: 320, color: '#ffc070', op: 0.35, flicker: 0.1 }] : [{ x: 1500, y: 100, r: 900, color: '#fff6e0', op: 0.25 }],
    fx: night ? { dust: 20, fog: 0.5 } : { dust: 30, fog: 0.6 }, shadows: !night,
  };
}

// ================================================================ HISTORY KIT (EP06+): maps, Ayutthaya, courts, battlefields
// map projection for mainland Southeast Asia: 100 px per degree, top-left = 91.5°E 22.6°N
export const GEO = (lon, lat) => [Math.round((lon - 91.5) * 100), Math.round((22.6 - lat) * 100)];
const LAND = [[91.5, 23.6], [111, 23.6], [107.5, 21.5], [106.5, 20], [105.8, 19], [106.5, 17.5], [107.5, 16], [108.8, 15], [109.3, 13], [109.2, 11.4],
  [102.9, 11.4], [102.6, 12.1], [102.1, 12.5], [101.3, 12.65], [100.9, 12.7], [100.95, 13.35], [100.5, 13.5], [100.0, 13.4], [100.05, 12.9], [99.95, 12.5], [99.75, 11.4],
  [98.7, 11.4], [98.5, 12.5], [98.2, 13.5], [98.0, 14.5], [97.7, 15.5], [97.6, 16.4], [97.0, 16.9], [96.3, 16.6], [95.5, 15.8], [94.5, 16.0], [94.3, 17.5], [93.9, 19.0], [93.0, 20.2], [92.3, 21.2], [91.9, 22.3], [91.5, 22.6]];
export const CITY = { ava: [95.97, 21.85], chiangmai: [98.98, 18.79], phitsanulok: [100.26, 16.82], ayutthaya: [100.57, 14.35], bangrachan: [100.3, 14.9],
  tavoy: [98.2, 14.08], martaban: [97.6, 16.5], rayong: [101.28, 12.68], chanthaburi: [102.1, 12.6], thonburi: [100.49, 13.73], kanchanaburi: [99.53, 14.0], sukhothai: [99.8, 17.0],
  pegu: [96.48, 17.33], threepagodas: [98.4, 15.3], suphanburi: [100.12, 14.47], nongsarai: [99.9, 14.75], kraeng: [97.2, 16.1], sittaung: [96.9, 17.4], uttaradit: [100.1, 17.62],
  sithep: [101.15, 15.47], lopburi: [100.62, 14.8], nakhonpathom: [100.06, 13.82], angkor: [103.87, 13.41] };
const CITY_TH = { ava: 'อังวะ', chiangmai: 'เชียงใหม่', phitsanulok: 'พิษณุโลก', ayutthaya: 'กรุงศรีอยุธยา', bangrachan: 'บางระจัน', tavoy: 'ทวาย', martaban: 'เมาะตะมะ',
  rayong: 'ระยอง', chanthaburi: 'จันทบุรี', thonburi: 'ธนบุรี', kanchanaburi: 'กาญจนบุรี', sukhothai: 'สุโขทัย',
  pegu: 'หงสาวดี', threepagodas: 'ด่านเจดีย์สามองค์', suphanburi: 'สุพรรณบุรี', nongsarai: 'หนองสาหร่าย', kraeng: 'เมืองแครง', sittaung: 'แม่น้ำสะโตง', uttaradit: 'อุตรดิตถ์ (ลับแล)', sithep: 'ศรีเทพ', lopburi: 'ลพบุรี', nakhonpathom: 'นครปฐม', angkor: 'เมืองพระนคร' };
const pts = (arr) => arr.map(([lo, la]) => GEO(lo, la).join(',')).join(' ');
function mapOld({ cities = [], regions = true } = {}) {
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${-96 + (i % 6) * 380 + (i % 2) * 120},${-20 + Math.floor(i / 6) * 240} q30,-14 60,0 t60,0" stroke="#7a9e9c" stroke-width="3" fill="none" opacity=".6"/>`).join('')}`;
  const river = (arr) => `<polyline points="${pts(arr)}" fill="none" stroke="#7fa8b8" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const land = `<polygon points="${pts(LAND)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5" stroke-linejoin="round"/>
    <polygon points="${pts(LAND)}" fill="none" stroke="#c9b083" stroke-width="22" stroke-linejoin="round" opacity=".5" transform="translate(0,0)"/>
    ${river([[100.26, 16.82], [100.1, 15.7], [100.2, 15.0], [100.57, 14.35], [100.5, 13.7], [100.55, 13.5]])}
    ${river([[95.97, 21.85], [95.4, 20.2], [95.2, 18.8], [95.0, 17.2], [95.3, 16.0]])}
    ${river([[98.98, 18.79], [99.3, 17.6], [99.9, 16.6], [100.1, 15.7]])}
    ${blobs(81, 26, [GEO(97, 0)[0], GEO(99.5, 0)[0]], [GEO(0, 20)[1], GEO(0, 15)[1]], [18, 34], '#c9b083')}
    ${blobs(82, 20, [GEO(102.5, 0)[0], GEO(105.5, 0)[0]], [GEO(0, 21)[1], GEO(0, 17)[1]], [18, 34], '#c9b083')}`;
  const T = (x, y, size, fill, text, extra = '') => `<text x="${x}" y="${y}" font-family="Kanit" font-weight="600" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${text}</text>`;
  const labels = `${FONT()}${regions ? `${T(...GEO(94.3, 20.4), 44, '#5a3a24', 'อาณาจักรอังวะ', 'opacity=".75"')}${T(...GEO(94.3, 19.9), 32, '#5a3a24', '(พม่า)', 'opacity=".7"')}
    ${T(...GEO(103.4, 15.6), 54, '#5a3a24', 'อาณาจักรอยุธยา', 'opacity=".75"')}${T(...GEO(103.4, 15.0), 36, '#5a3a24', '(สยาม)', 'opacity=".7"')}
    ${T(...GEO(99.8, 20.2), 34, '#5a3a24', 'ล้านนา', 'opacity=".7"')}
    ${T(...GEO(101.0, 12.0), 40, '#3a5a5a', 'อ่าวไทย', 'opacity=".8"')}${T(...GEO(96.0, 13.2), 40, '#3a5a5a', 'ทะเลอันดามัน', 'opacity=".8"')}` : ''}
    ${cities.map((k) => { const [x, y] = GEO(...CITY[k]); const cap = k === 'ayutthaya' || k === 'ava' || k === 'pegu';
      return `<circle cx="${x}" cy="${y}" r="${cap ? 15 : 10}" fill="${cap ? '#b23a2a' : '#3a2a1e'}" stroke="#f6ecd2" stroke-width="4"/>${cap ? `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="#b23a2a" stroke-width="4"/>` : ''}
        <text x="${x + 22}" y="${y + 12}" font-family="Kanit" font-weight="700" font-size="${cap ? 40 : 32}" fill="#2a1a10" stroke="#f6ecd2" stroke-width="8" paint-order="stroke">${CITY_TH[k]}</text>`; }).join('')}`;
  const paper = `<g opacity=".35">${blobs(83, 40, [-96, 2016], [-54, 1134], [40, 140], '#8a6a3a').replaceAll('<circle', '<circle opacity=".12"')}</g>
    <rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>
    <g transform="translate(1760,120)" opacity=".7"><circle r="60" fill="none" stroke="#4a3220" stroke-width="4"/><path d="M0,-80 L12,0 L0,80 L-12,0 Z" fill="#4a3220"/><text y="-90" text-anchor="middle" font-family="Kanit" font-weight="700" font-size="30" fill="#4a3220">N</text></g>`;
  return {
    layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: land + labels + paper }, 'ACTORS'],
    tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false,
  };
}
function thaiTemple(x, y, h, color) { // Ayutthaya-style prang tower silhouette
  return `<path d="M${x - h * 0.22},${y} L${x - h * 0.16},${y - h * 0.45} C${x - h * 0.16},${y - h * 0.75} ${x - h * 0.06},${y - h * 0.88} ${x},${y - h} C${x + h * 0.06},${y - h * 0.88} ${x + h * 0.16},${y - h * 0.75} ${x + h * 0.16},${y - h * 0.45} L${x + h * 0.22},${y} Z" fill="${color}"/>
    <path d="M${x},${y - h} L${x},${y - h * 1.12}" stroke="${color}" stroke-width="${h * 0.02}"/>
    ${[0.25, 0.5, 0.7].map((k) => `<path d="M${x - h * 0.17},${y - h * k} L${x + h * 0.17},${y - h * k}" stroke="#000" stroke-opacity=".2" stroke-width="${h * 0.012}"/>`).join('')}`;
}
function chedi(x, y, h, color) { // bell-shaped stupa
  return `<path d="M${x - h * 0.3},${y} L${x - h * 0.24},${y - h * 0.12} C${x - h * 0.26},${y - h * 0.4} ${x - h * 0.08},${y - h * 0.48} ${x - h * 0.05},${y - h * 0.5} L${x},${y - h} L${x + h * 0.05},${y - h * 0.5} C${x + h * 0.08},${y - h * 0.48} ${x + h * 0.26},${y - h * 0.4} ${x + h * 0.24},${y - h * 0.12} L${x + h * 0.3},${y} Z" fill="${color}"/>`;
}
function ayutthaya({ mode = 'day' } = {}) { // the island city seen across the river: walls, prangs, chedis
  const siege = mode === 'siege', fire = mode === 'fire', night = fire;
  const sky = fire ? [[0, '#1a0a0a'], [0.6, '#6a2010'], [1, '#c8501e']] : siege ? [[0, '#6a6a78'], [1, '#c8b8a0']] : [[0, '#7fa6d0'], [0.7, '#e8dcc4'], [1, '#f2e2c0']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}
    ${fire ? `<g filter="url(#b24)" opacity=".7">${blobs(91, 18, [200, 1800], [100, 500], [80, 180], '#3a1a12')}</g>` : siege ? `<g filter="url(#b12)" opacity=".5">${blobs(92, 14, [-96, 2016], [0, 300], [80, 160], '#5a5a60')}</g>` : ''}`;
  const wc = fire ? '#3a1e16' : '#b8644a', tc = fire ? '#2a1410' : '#c9a06a', tc2 = fire ? '#24100c' : '#a8805a';
  const city = `<g filter="url(#b1)">
    ${thaiTemple(560, 520, 360, tc)}${thaiTemple(960, 520, 440, tc)}${thaiTemple(1380, 520, 340, tc)}
    ${chedi(760, 540, 300, tc2)}${chedi(1180, 540, 280, tc2)}${chedi(1640, 540, 240, tc2)}${chedi(300, 540, 220, tc2)}
    ${blobs(93, 30, [-96, 2016], [480, 560], [30, 60], fire ? '#1a0c08' : '#4a6a3a')}
    ${R(-96, 540, LW, 120, wc)}${Array.from({ length: 44 }, (_, i) => R(-96 + i * 50, 520, 30, 24, wc)).join('')}
    ${[200, 760, 1300, 1820].map((x) => R(x - 40, 480, 80, 180, wc) + `<path d="M${x - 50},480 L${x},430 L${x + 50},480 Z" fill="${fire ? '#2a1410' : '#7a3a2a'}"/>`).join('')}
    ${R(-96, 650, LW, 14, fire ? '#2a1410' : '#8a4a34')}</g>`;
  const water = `${grad('rv', fire ? [[0, '#5a2a18'], [1, '#2a1410']] : [[0, '#7aa0a8'], [1, '#5a8088']])}${R(-96, 660, LW, 260, 'url(#rv)')}
    ${Array.from({ length: 14 }, (_, i) => `<path d="M${-60 + i * 150},${720 + (i % 3) * 50} q40,-10 80,0" stroke="${fire ? '#e8803a' : '#c8dce0'}" stroke-width="4" fill="none" opacity=".5"/>`).join('')}
    ${grad('bank', fire ? [[0, '#2a1a10'], [1, '#140c08']] : [[0, '#8a9a5a'], [1, '#6a7a44']])}${R(-96, 900, LW, 300, 'url(#bank)')}`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'city', depth: 0.55, svg: city }, { id: 'water', depth: 0.85, svg: water }, 'ACTORS'],
    tint: fire ? { color: '#3a0a04', op: 0.25 } : siege ? { color: '#5a5060', op: 0.18 } : { color: '#f0dcc0', op: 0.06 },
    lights: fire ? [{ x: 960, y: 500, r: 1100, color: '#ff7a2a', op: 0.4, flicker: 0.25 }] : [{ x: 1600, y: 100, r: 900, color: '#fff0d0', op: siege ? 0.1 : 0.25 }],
    fx: fire ? { dust: 80, bokeh: 20 } : { dust: 30, fog: siege ? 0.3 : 0 }, shadows: true,
  };
}
function throneHall({ kind = 'siam' } = {}) { // royal audience hall; ACTORS stand on the floor in front of the throne
  const siam = kind === 'siam';
  const wall = siam ? '#7a2a22' : '#3a2a5a', gold = '#d9a531';
  let pattern = '';
  for (let i = 0; i < 12; i++) for (let j = 0; j < 6; j++) pattern += `<path d="M${-60 + i * 180},${40 + j * 120} l20,-30 l20,30 l-20,30 Z" fill="${gold}" opacity=".25"/>`;
  const back = `${R(-96, -54, LW, 900, wall)}${pattern}
    ${[100, 520, 1400, 1820].map((x) => R(x - 40, -54, 80, 900, siam ? '#5a1a14' : '#2a1a40') + R(x - 40, 60, 80, 16, gold) + R(x - 40, 760, 80, 16, gold)).join('')}
    <path d="M700,200 L960,40 L1220,200 L1180,200 L960,80 L740,200 Z" fill="${gold}"/>
    ${R(760, 200, 400, 420, siam ? '#9a3a2a' : '#4a3a6a')}${R(760, 200, 400, 420, 'none', `stroke="${gold}" stroke-width="14"`)}
    ${siam ? `<g fill="${gold}">${[0, 1, 2, 3, 4].map((k) => `<path d="M${880 + k * 0},${180 - k * 34} L${1040},${180 - k * 34} L${1030},${150 - k * 34} L${890},${150 - k * 34} Z" opacity=".9"/>`).join('')}<path d="M950,10 L960,-40 L970,10 Z"/></g>` : `<g fill="${gold}"><path d="M820,200 L960,-20 L1100,200 Z" opacity=".9"/><path d="M860,150 L1060,150 M890,100 L1030,100 M920,50 L1000,50" stroke="#8a6218" stroke-width="6"/></g>`}
    ${R(700, 600, 520, 60, gold)}${R(660, 660, 600, 50, '#8a6218')}${R(620, 710, 680, 40, gold)}
    ${grad('fl', [[0, siam ? '#5a2a1a' : '#2a2034'], [1, siam ? '#3a1a10' : '#1a1424']])}${R(-96, 750, LW, 450, 'url(#fl)')}
    <path d="M760,750 L1160,750 L1500,1190 L420,1190 Z" fill="${siam ? '#b23a2a' : '#6a3a8a'}" opacity=".7"/>`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: { color: siam ? '#3a1a10' : '#1a1030', op: 0.2 },
    lights: [{ x: 960, y: 380, r: 700, color: '#ffd28a', op: 0.3 }, { x: 960, y: 900, r: 900, color: '#ffb060', op: 0.1 }],
    fx: { dust: 40, bokeh: 10 }, shadows: true,
  };
}
function battlefield({ time = 'day', smoke = false, tree = false } = {}) { // open plain for armies facing each other
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3d2a4a'], [0.5, '#c46a4a'], [1, '#f2b27a']] : [[0, '#8fa8c0'], [1, '#e8dcc0']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${blobs(95, 50, [-96, 2016], [470, 560], [30, 80], dusk ? '#3a2a30' : '#6a7a5a')}${R(-96, 540, LW, 80, dusk ? '#3a2a30' : '#6a7a5a')}</g>
    ${[180, 520, 1500, 1800].map((x, i) => palm(x, 600, 220 + (i % 2) * 50, dusk ? '#2a1a24' : '#4a5a3a')).join('')}`;
  const ground = `${grad('gr', dusk ? [[0, '#8a5a3a'], [1, '#5a3a24']] : [[0, '#b8a878'], [1, '#8a7a50']])}${R(-96, 600, LW, 600, 'url(#gr)')}
    ${grass(97, 600, { yBase: 1190, topMin: 620, topMax: 1150, colors: dusk ? ['#6a4a2a', '#7a5a34'] : ['#9a8a5a', '#a89a6a', '#7a6a44'], wMin: 2, wMax: 4, xMin: -96, xMax: 2016, lean: 10 })}
    ${tree ? `<path d="M1560,900 C1570,760 1540,640 1500,560 L1560,560 C1600,640 1640,700 1660,620 L1700,640 C1660,720 1640,800 1650,900 Z" fill="${dusk ? '#3a2418' : '#5a3e26'}"/>${blobs(102, 26, [1240, 1980], [240, 620], [70, 150], dusk ? '#2a3020' : '#3e5a2e')}${blobs(103, 14, [1300, 1900], [260, 520], [50, 110], dusk ? '#3a4228' : '#567a3a')}` : ''}
    ${smoke ? `<g filter="url(#b24)" opacity=".55">${blobs(98, 16, [-96, 2016], [380, 720], [90, 180], '#d8d0c4')}</g>` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.85, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.15 } : { color: '#f0dcc0', op: 0.06 },
    lights: dusk ? [{ x: 1600, y: 450, r: 900, color: '#ffb060', op: 0.3 }] : [{ x: 1600, y: 80, r: 900, color: '#fff0d0', op: 0.25 }],
    fx: { dust: 50, fog: smoke ? 0.4 : 0 }, shadows: true,
  };
}
function stockade({ fire = false } = {}) { // Bang Rachan village behind a log palisade
  const far = `${grad('sky', fire ? [[0, '#1a0a0a'], [1, '#8a3418']] : [[0, '#8fa8c0'], [1, '#e8dcc0']])}${FULL('url(#sky)')}
    ${[200, 600, 1400, 1760].map((x, i) => palm(x, 560, 240 + (i % 2) * 60, fire ? '#140808' : '#3a4a30')).join('')}
    ${[[420, 520], [980, 500], [1240, 520]].map(([x, y]) => `<path d="M${x - 110},${y} L${x},${y - 90} L${x + 110},${y} Z" fill="${fire ? '#2a1410' : '#8a6a3a'}"/>${R(x - 90, y, 180, 70, fire ? '#24100c' : '#a8845a')}`).join('')}`;
  const wall = `<g filter="url(#b1)">${Array.from({ length: 52 }, (_, i) => `<path d="M${-96 + i * 42},900 L${-96 + i * 42},${600 + (i % 3) * 14} L${-75 + i * 42},${572 + (i % 3) * 14} L${-54 + i * 42},${600 + (i % 3) * 14} L${-54 + i * 42},900 Z" fill="${fire ? '#3a1e12' : '#7a5a32'}" stroke="#2a1a0c" stroke-width="3"/>`).join('')}
    ${R(-96, 700, LW, 14, '#3a2414')}${R(-96, 820, LW, 14, '#3a2414')}
    ${R(860, 640, 200, 260, fire ? '#140808' : '#3a2414')}</g>
    ${grad('gr', fire ? [[0, '#3a1e12'], [1, '#1a0c08']] : [[0, '#a89a6a'], [1, '#7a6a44']])}${R(-96, 900, LW, 300, 'url(#gr)')}`;
  return {
    layers: [{ id: 'far', depth: 0.35, svg: far }, { id: 'wall', depth: 0.75, svg: wall }, 'ACTORS'],
    tint: fire ? { color: '#3a0a04', op: 0.25 } : { color: '#f0dcc0', op: 0.06 },
    lights: fire ? [{ x: 960, y: 500, r: 1000, color: '#ff7a2a', op: 0.4, flicker: 0.25 }] : [{ x: 1600, y: 80, r: 900, color: '#fff0d0', op: 0.25 }],
    fx: fire ? { dust: 70, bokeh: 16 } : { dust: 40 }, shadows: true,
  };
}
function siegeCamp({ flood = false, night = false } = {}) { // Burmese camps ringing the city; Ayutthaya on the horizon
  const far = `${grad('sky', night ? [[0, '#0a0c18'], [1, '#2a2a3a']] : flood ? [[0, '#5a6070'], [1, '#a8a8a8']] : [[0, '#8fa8c0'], [1, '#e8dcc0']])}${FULL('url(#sky)')}
    ${flood ? `<g filter="url(#b12)" opacity=".6">${blobs(99, 16, [-96, 2016], [-54, 300], [90, 180], '#4a4e5a')}</g>` : ''}
    <g filter="url(#b3)" opacity=".85">${thaiTemple(1500, 470, 220, night ? '#14141e' : '#8a7a6a')}${chedi(1320, 480, 160, night ? '#14141e' : '#8a7a6a')}${chedi(1680, 480, 140, night ? '#14141e' : '#8a7a6a')}${R(1150, 460, 700, 40, night ? '#14141e' : '#8a6a5a')}</g>`;
  const ground = `${flood ? `${grad('fw', [[0, '#7a8a90'], [1, '#5a6a70']])}${R(-96, 500, LW, 700, 'url(#fw)')}${Array.from({ length: 20 }, (_, i) => `<path d="M${-60 + i * 110},${560 + (i % 4) * 140} q40,-10 80,0" stroke="#c8d4d8" stroke-width="4" fill="none" opacity=".5"/>`).join('')}`
    : `${grad('gr', night ? [[0, '#1a1e18'], [1, '#0e100c']] : [[0, '#a89a6a'], [1, '#7a6a44']])}${R(-96, 500, LW, 700, 'url(#gr)')}<path d="M1000,500 C900,560 700,600 -96,640 L-96,700 C700,660 940,600 1100,500 Z" fill="${night ? '#1e2a34' : '#7aa0a8'}"/>`}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.85, svg: ground }, 'ACTORS'],
    tint: night ? { color: '#101830', op: 0.45 } : flood ? { color: '#4a5060', op: 0.2 } : { color: '#f0dcc0', op: 0.06 },
    lights: night ? [{ x: 960, y: 700, r: 900, color: '#ff9a4a', op: 0.15 }] : [{ x: 1600, y: 80, r: 900, color: '#fff0d0', op: flood ? 0.08 : 0.25 }],
    fx: flood ? { dust: 10, fog: 0.4 } : { dust: 40 }, shadows: !flood,
  };
}
function seaCoast({ time = 'day' } = {}) { // Chanthaburi coast with Phraya Tak's fleet
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3d3a78'], [0.55, '#c47a8a'], [1, '#f2b27a']] : [[0, '#7fa6d0'], [1, '#e8e4d8']])}${FULL('url(#sky)')}
    <circle cx="1500" cy="420" r="70" fill="${dusk ? '#ffd08a' : '#fff6e0'}" opacity=".9"/>`;
  const sea = `${grad('sw', dusk ? [[0, '#6a5a7a'], [1, '#3a3a5a']] : [[0, '#5a90a8'], [1, '#3a6a88']])}${R(-96, 480, LW, 720, 'url(#sw)')}
    ${Array.from({ length: 26 }, (_, i) => `<path d="M${-80 + (i % 9) * 240},${520 + Math.floor(i / 9) * 160} q40,-12 80,0" stroke="#e8f0f4" stroke-width="4" fill="none" opacity=".45"/>`).join('')}
    <path d="M-96,1000 C400,960 900,1010 1300,980 L2016,1000 L2016,1200 L-96,1200 Z" fill="${dusk ? '#8a6a50' : '#e0cc98'}"/>`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'sea', depth: 0.8, svg: sea }, 'ACTORS'],
    tint: dusk ? { color: '#4a3060', op: 0.15 } : { color: '#f0dcc0', op: 0.05 },
    lights: [{ x: 1500, y: 420, r: 800, color: dusk ? '#ffc47a' : '#fff6e0', op: 0.3 }], fx: { dust: 20 }, shadows: true,
  };
}
function ruinsToday() { // the brick ruins of Ayutthaya today, calm afternoon
  const far = `${grad('sky', [[0, '#7fa6d0'], [0.7, '#e8dcc4'], [1, '#f2e2c0']])}${FULL('url(#sky)')}`;
  const ruins = `<g filter="url(#b1)">${thaiTemple(960, 760, 520, '#9a5a44')}${chedi(560, 780, 360, '#8a4e3a')}${chedi(1380, 780, 340, '#8a4e3a')}${chedi(260, 780, 240, '#7a4434')}${chedi(1680, 780, 260, '#7a4434')}
    ${[[620, 700], [1300, 690], [800, 740], [1120, 730]].map(([x, y]) => R(x - 20, y, 40, 90, '#9a5a44')).join('')}
    ${blobs(101, 24, [-96, 2016], [600, 760], [30, 70], '#5a7a44')}</g>
    ${grad('gr', [[0, '#8aa05a'], [1, '#6a8044']])}${R(-96, 780, LW, 420, 'url(#gr)')}`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'ruins', depth: 0.6, svg: ruins }, 'ACTORS'],
    tint: { color: '#f0d0a0', op: 0.1 }, lights: [{ x: 1600, y: 200, r: 900, color: '#ffd8a0', op: 0.3 }], fx: { dust: 40, bokeh: 8 }, shadows: true,
  };
}

function donChedi() { // the Don Chedi monument: a large bell-shaped chedi on an open plain
  const far = `${grad('sky', [[0, '#7fa6d0'], [0.7, '#e8dcc4'], [1, '#f2e2c0']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${blobs(104, 40, [-96, 2016], [560, 640], [30, 70], '#6a8a4a')}</g>`;
  const mon = `${R(560, 700, 800, 60, '#9a8e78')}${R(620, 660, 680, 50, '#a89c84')}${chedi(960, 680, 470, '#b3a68c')}<path d="M960,210 L960,680 L1100,680 C1110,600 1060,470 1000,420 L975,380 Z" fill="#000" opacity=".12"/>
    <path d="M960,210 L960,170" stroke="#d9a531" stroke-width="8"/><circle cx="960" cy="164" r="10" fill="#d9a531"/>
    ${grad('gr', [[0, '#8aa05a'], [1, '#6a8044']])}${R(-96, 760, LW, 440, 'url(#gr)')}
    ${R(820, 760, 280, 440, '#a89c84')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mon', depth: 0.7, svg: mon }, 'ACTORS'],
    tint: { color: '#f0d0a0', op: 0.08 }, lights: [{ x: 1600, y: 150, r: 700, color: '#ffd8a0', op: 0.15 }], fx: { dust: 30 }, shadows: true,
  };
}
function riverWide({ time = 'day' } = {}) { // a broad river (the Sittaung) seen from the bank
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3d2a4a'], [0.5, '#c46a4a'], [1, '#f2b27a']] : [[0, '#8fa8c0'], [1, '#e8dcc0']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${blobs(105, 40, [-96, 2016], [430, 500], [30, 60], dusk ? '#3a2a30' : '#5a7a4a')}${R(-96, 470, LW, 40, dusk ? '#3a2a30' : '#5a7a4a')}</g>`;
  const water = `${grad('rw', dusk ? [[0, '#8a5a5a'], [1, '#4a3a4a']] : [[0, '#8ab0b8'], [1, '#5a8890']])}${R(-96, 500, LW, 420, 'url(#rw)')}
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${-60 + (i % 8) * 270},${540 + Math.floor(i / 8) * 120} q40,-10 80,0" stroke="#e8f0f0" stroke-width="4" fill="none" opacity=".45"/>`).join('')}
    ${grad('bank', dusk ? [[0, '#6a4a30'], [1, '#3a2a1a']] : [[0, '#a89a6a'], [1, '#7a6a44']])}<path d="M-96,900 C400,880 1200,920 2016,890 L2016,1200 L-96,1200 Z" fill="url(#bank)"/>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'water', depth: 0.85, svg: water }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.15 } : { color: '#f0dcc0', op: 0.05 },
    lights: [{ x: 1600, y: 300, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.25 }], fx: { dust: 25 }, shadows: true,
  };
}

// ================================================================ LEGEND KIT (EP08): Lablae, the hidden town
function ridge(seed, y, amp, color, n = 9) { // soft mountain ridge band from y to the bottom
  let d = `M-96,${y}`; let r = seed;
  for (let i = 0; i <= n; i++) { r = (r * 16807) % 2147483647; const x = -96 + (i * 2112) / n, yy = y - amp * (0.4 + (r % 1000) / 1600); d += ` Q${x - 2112 / n / 2},${yy - amp * 0.5} ${x},${yy}`; }
  return `<path d="${d} L2016,1200 L-96,1200 Z" fill="${color}"/>`;
}
function tallTree(x, y, h, c1, c2) {
  return `<path d="M${x - 10},${y} L${x - 6},${y - h * 0.5} L${x + 6},${y - h * 0.5} L${x + 10},${y} Z" fill="${c2}"/>${[0.45, 0.62, 0.78].map((k, i) => `<ellipse cx="${x}" cy="${y - h * k}" rx="${h * (0.26 - i * 0.05)}" ry="${h * 0.14}" fill="${c1}"/>`).join('')}`;
}
function mtnForest({ time = 'day' } = {}) { // misty mountain forest path into the hills
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#4a3a6a'], [0.6, '#d88a6a'], [1, '#f4c08a']] : [[0, '#9fc2d8'], [1, '#eef0e4']])}${FULL('url(#sky)')}
    <g filter="url(#b6)" opacity=".9">${ridge(7, 430, 160, dusk ? '#8a6a8a' : '#b8cbc8')}</g>
    <g filter="url(#b3)">${ridge(11, 540, 150, dusk ? '#6a4a6a' : '#8fae9a')}</g>
    <g filter="url(#b12)" opacity=".7">${blobs(201, 14, [-96, 2016], [540, 640], [90, 170], dusk ? '#e8b8a0' : '#f2f4ee')}</g>`;
  const mid = `<g filter="url(#b1)">${ridge(13, 660, 120, dusk ? '#3e3048' : '#4f7a52')}
    ${[60, 260, 1600, 1820, 1980].map((x, i) => tallTree(x, 760, 380 + (i % 3) * 60, dusk ? '#2e2638' : '#3e6a42', dusk ? '#241c2a' : '#5a3e2a')).join('')}</g>`;
  const ground = `${grad('gr', dusk ? [[0, '#5a4048'], [1, '#2e2028']] : [[0, '#7a9a54'], [1, '#56763a']])}${R(-96, 760, LW, 440, 'url(#gr)')}
    <path d="M820,760 C900,820 700,960 760,1200 L1160,1200 C1080,980 1060,840 1000,760 Z" fill="${dusk ? '#7a5a50' : '#c8b088'}"/>
    ${grass(205, 140, { yBase: 1190, topMin: 780, topMax: 1150, colors: dusk ? ['#3a2a34', '#4a3440'] : ['#5a7e3a', '#6a8e44', '#4a6e30'], wMin: 3, wMax: 5, xMin: -96, xMax: 2016, lean: 14 })}
    <g filter="url(#b12)" opacity=".45">${blobs(206, 10, [-96, 2016], [800, 1000], [80, 150], dusk ? '#e8c0b0' : '#ffffff')}</g>`;
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'mid', depth: 0.55, svg: mid }, { id: 'ground', depth: 0.85, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2a40', op: 0.15 } : { color: '#e8f0e0', op: 0.05 },
    lights: [{ x: 1500, y: 260, r: 900, color: dusk ? '#ffb070' : '#fff6e0', op: 0.25 }], fx: { dust: 30, fog: 0.25 }, shadows: true,
  };
}
function stiltHouse(x, y, w, roof, wall) {
  return `${[0.1, 0.5, 0.9].map((k) => R(x - w / 2 + w * k - 8, y - 120, 16, 120, '#4a3020')).join('')}
    ${R(x - w / 2, y - 260, w, 140, wall)}${R(x - w / 2, y - 130, w, 12, '#4a3020')}
    ${R(x - 40, y - 230, 80, 90, '#3a2416')}${R(x - w / 2 + 30, y - 230, 60, 50, '#3a2416')}${R(x + w / 2 - 90, y - 230, 60, 50, '#3a2416')}
    <path d="M${x - w / 2 - 50},${y - 250} L${x},${y - 420} L${x + w / 2 + 50},${y - 250} Z" fill="${roof}"/>
    <path d="M${x},${y - 420} L${x + 16},${y - 450}" stroke="${roof}" stroke-width="10"/><path d="M${x},${y - 420} L${x - 16},${y - 450}" stroke="${roof}" stroke-width="10"/>
    <path d="M${x + w / 2 - 10},${y - 120} L${x + w / 2 + 70},${y}" stroke="#5a3a24" stroke-width="10"/>`;
}
function lablaeVillage({ time = 'day' } = {}) { // the hidden town: a bright valley of stilt houses ringed by misty peaks
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#4a3a6a'], [0.6, '#e09a72'], [1, '#f6d0a0']] : [[0, '#8fc0e0'], [1, '#f4f2e0']])}${FULL('url(#sky)')}
    <g filter="url(#b6)">${ridge(21, 380, 240, dusk ? '#8a6a8a' : '#a8c4c0', 7)}</g><g filter="url(#b3)">${ridge(23, 500, 180, dusk ? '#6a4a62' : '#7aa486', 8)}</g>
    <g filter="url(#b12)" opacity=".8">${blobs(211, 18, [-96, 2016], [420, 560], [80, 160], dusk ? '#f0c8b0' : '#ffffff')}</g>`;
  const mid = `<g filter="url(#b1)">${grad('vf', dusk ? [[0, '#8a7a4a'], [1, '#6a5a3a']] : [[0, '#a8c46a'], [1, '#86a650']])}${R(-96, 560, LW, 300, 'url(#vf)')}
    ${blobs(212, 30, [-96, 2016], [560, 640], [24, 50], dusk ? '#4a5a30' : '#5e8a3e')}
    ${stiltHouse(380, 760, 300, dusk ? '#5a2e22' : '#8a3e2a', dusk ? '#8a6040' : '#c49a64')}${stiltHouse(1520, 770, 320, dusk ? '#5a2e22' : '#7a3424', dusk ? '#8a6040' : '#b88a56')}
    ${stiltHouse(960, 680, 220, dusk ? '#4a2a20' : '#9a4a30', dusk ? '#7a5838' : '#c8a070')}
    ${[[140, 760], [700, 770], [1240, 760], [1840, 770]].map(([x, y]) => tallTree(x, y, 300, dusk ? '#3a4a28' : '#4a7a3a', '#5a3e2a')).join('')}</g>`;
  const ground = `${grad('gr', dusk ? [[0, '#7a6a40'], [1, '#4a3e26']] : [[0, '#a8b870'], [1, '#7e9650']])}${R(-96, 860, LW, 340, 'url(#gr)')}
    <path d="M-96,980 C500,940 1300,1000 2016,960 L2016,1040 C1300,1080 500,1020 -96,1060 Z" fill="${dusk ? '#a08060' : '#e0cc98'}"/>
    ${blobs(213, 26, [-96, 2016], [880, 960], [6, 12], dusk ? '#d0a070' : '#f2d860')}${blobs(214, 20, [-96, 2016], [1080, 1180], [6, 12], dusk ? '#c08080' : '#f08aa0')}`;
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'mid', depth: 0.55, svg: mid }, { id: 'ground', depth: 0.85, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2a40', op: 0.12 } : { color: '#fff4e0', op: 0.04 },
    lights: [{ x: 1500, y: 200, r: 1000, color: dusk ? '#ffb070' : '#fff6e0', op: 0.3 }], fx: { dust: 40, bokeh: 10, fireflies: dusk ? 20 : 0 }, shadows: true,
  };
}
function woodRoom({ night = false } = {}) { // inside a Lablae stilt house: plank walls, window to the valley, a cloth cradle
  const back = `${R(-96, -54, LW, 860, night ? '#4a3020' : '#a8784a')}
    ${Array.from({ length: 22 }, (_, i) => R(-96 + i * 100, -54, 6, 860, '#000', 'opacity=".12"')).join('')}
    ${R(1240, 160, 420, 320, night ? '#1a2040' : '#bfe0f0')}${night ? '<circle cx="1560" cy="240" r="34" fill="#f4f1e0"/>' : '<path d="M1240,400 Q1350,330 1450,390 T1660,360 L1660,480 L1240,480 Z" fill="#8fb07a"/>'}
    ${R(1240, 160, 420, 320, 'none', 'stroke="#5a3a20" stroke-width="22"')}${R(1440, 160, 20, 320, '#5a3a20')}
    <path d="M300,-54 L300,420" stroke="#5a3a20" stroke-width="6"/><path d="M520,-54 L520,420" stroke="#5a3a20" stroke-width="6"/>
    <path d="M300,420 C340,560 480,560 520,420 Z" fill="${night ? '#6a3a4a' : '#c0567a'}"/><path d="M300,420 C340,520 480,520 520,420" stroke="#f2d0a0" stroke-width="6" fill="none"/>
    ${grad('fl', [[0, night ? '#3a2416' : '#8a5e36'], [1, night ? '#24160c' : '#6a4426']])}${R(-96, 760, LW, 440, 'url(#fl)')}
    ${Array.from({ length: 8 }, (_, i) => R(-96, 790 + i * 50, LW, 3, '#000', 'opacity=".15"')).join('')}`;
  return {
    layers: [{ id: 'back', depth: 0.75, svg: back }, 'ACTORS'],
    tint: night ? { color: '#14183a', op: 0.26 } : { color: '#ffe8c8', op: 0.08 },
    lights: night ? [{ id: 'lamp', x: 800, y: 600, r: 900, color: '#ffb060', op: 0.45, flicker: 0.1 }] : [{ x: 1450, y: 320, r: 800, color: '#fff2d0', op: 0.3 }],
    fx: { dust: 30 }, shadows: true,
  };
}
function orchard() { // a durian and langsat orchard on the hills of Lablae today
  const far = `${grad('sky', [[0, '#8fc0e0'], [1, '#f4f2e0']])}${FULL('url(#sky)')}<g filter="url(#b6)">${ridge(41, 420, 200, '#a8c4c0', 7)}</g><g filter="url(#b3)">${ridge(43, 560, 150, '#6f9a6e', 8)}</g>`;
  const trees = `${[[200, 900, 520], [620, 880, 470], [1050, 900, 540], [1480, 880, 480], [1860, 900, 520]].map(([x, y, h]) => `${tallTree(x, y, h, '#3f6e36', '#5a3e2a')}
    ${[[-50, 0.5], [40, 0.55], [-10, 0.42], [60, 0.4]].map(([dx, k]) => `<g transform="translate(${x + dx},${y - h * k})"><ellipse rx="18" ry="22" fill="#9aa83a"/>${Array.from({ length: 8 }, (_, j) => `<path d="M${Math.cos(j * 0.8) * 16},${Math.sin(j * 0.8) * 20} l${Math.cos(j * 0.8) * 7},${Math.sin(j * 0.8) * 7}" stroke="#7a8a2a" stroke-width="4"/>`).join('')}</g>`).join('')}`).join('')}
    ${grad('gr', [[0, '#8aa858'], [1, '#6a8a40']])}${R(-96, 880, LW, 320, 'url(#gr)')}`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'trees', depth: 0.7, svg: trees }, 'ACTORS'],
    tint: { color: '#fff4e0', op: 0.04 }, lights: [{ x: 1500, y: 180, r: 900, color: '#fff6e0', op: 0.3 }], fx: { dust: 30, bokeh: 6 }, shadows: true,
  };
}

// ================================================================ TRAIN KIT (EP09): night train, rural platform, the unnamed station
function trainSide(x0, y, n, lit = true, ghost = false) { // a row of cream-and-red carriages seen from the side; y = rail level
  let g = '';
  for (let i = 0; i < n; i++) {
    const x = x0 + i * 760;
    g += `${R(x, y - 300, 740, 270, ghost ? '#8a8a84' : '#e8dcc0', 'rx="18"')}${R(x, y - 120, 740, 44, ghost ? '#5a5a58' : '#b8282a')}${R(x, y - 300, 740, 26, ghost ? '#6a6a66' : '#5a5a5e', 'rx="10"')}
      ${Array.from({ length: 6 }, (_, j) => R(x + 40 + j * 116, y - 250, 86, 100, lit ? (ghost ? '#c8d4c0' : '#ffe0a0') : '#1a2030', 'rx="8"')).join('')}
      ${R(x + 10, y - 30, 720, 18, '#2a2a2e')}${[120, 220, 520, 620].map((cx) => `<circle cx="${x + cx}" cy="${y - 10}" r="30" fill="#1e1e22"/>`).join('')}`;
  }
  return g;
}
function stationPlatform({ time = 'night', train = false, ghost = false } = {}) { // small rural station at night (or dawn)
  const dawn = time === 'dawn';
  const signName = ghost ? '' : dawn ? 'ลำปาง' : 'ชุมทางบ้านโป่ง';
  const far = `${grad('sky', dawn ? [[0, '#6a7aa8'], [0.6, '#e8a890'], [1, '#f6d8a8']] : ghost ? [[0, '#0e1418'], [1, '#2a3434']] : [[0, '#0a0c1a'], [1, '#22263a']])}${FULL('url(#sky)')}
    ${dawn ? '' : blobs(301, 40, [-96, 2016], [-54, 300], [1, 2], '#cfd6ff').replaceAll('<circle', '<circle opacity=".45"')}
    <g filter="url(#b3)">${ridge(303, 560, 90, dawn ? '#6a5a70' : '#141824', 8)}</g>
    ${ghost ? `<g filter="url(#b24)" opacity=".75">${blobs(304, 16, [-96, 2016], [300, 700], [120, 220], '#a8b4b0')}</g>` : ''}`;
  const bld = `<g filter="url(#b1)">
    ${R(260, 360, 900, 300, ghost ? '#4a4e4a' : dawn ? '#c8a878' : '#5a4a3a')}<path d="M200,370 L710,250 L1220,370 Z" fill="${ghost ? '#3a3e3c' : dawn ? '#8a3a2a' : '#3a2620'}"/>
    ${[380, 560, 860, 1040].map((x) => R(x, 440, 90, 150, ghost ? '#2a2e2c' : dawn ? '#3a2a20' : '#ffd890', 'opacity=".95"')).join('')}
    ${R(520, 300, 380, 70, ghost ? '#d8d8d0' : '#f4f0e4', 'stroke="#2a2a2a" stroke-width="6"')}
    ${FONT()}<text x="710" y="350" font-family="Kanit" font-weight="700" font-size="46" fill="#1a1a1a" text-anchor="middle">${signName}</text>
    ${[1400, 1800].map((x) => `${R(x - 6, 380, 12, 300, '#2a2a2a')}${R(x - 40, 370, 80, 20, '#2a2a2a')}<circle cx="${x}" cy="395" r="16" fill="${ghost ? '#c8e0c0' : '#ffe6a8'}"/>`).join('')}</g>`;
  const trn = train ? `<g>${trainSide(-300, 820, 4, true, ghost)}</g>` : `${R(-96, 790, LW, 14, '#5a5a5e')}${R(-96, 812, LW, 10, '#3a3a3e')}`;
  const plat = `${grad('pl', dawn ? [[0, '#a89a88'], [1, '#7a6e60']] : ghost ? [[0, '#3a403e'], [1, '#1e2220']] : [[0, '#4a4650'], [1, '#26242c']])}${R(-96, 840, LW, 360, 'url(#pl)')}
    ${R(-96, 840, LW, 24, dawn ? '#e8d060' : '#c8b040')}${Array.from({ length: 30 }, (_, i) => R(-96 + i * 72, 840, 36, 24, '#2a2a2a', 'opacity=".5"')).join('')}
    ${[200, 1700].map((x) => `${R(x - 90, 960, 180, 16, '#6a4a2a')}${R(x - 80, 976, 12, 50, '#3a2a1a')}${R(x + 68, 976, 12, 50, '#3a2a1a')}`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'bld', depth: 0.45, svg: bld }, { id: 'train', depth: 0.7, svg: trn }, { id: 'plat', depth: 0.9, svg: plat }, 'ACTORS'],
    tint: dawn ? { color: '#f0c8a0', op: 0.08 } : ghost ? { color: '#1a2a2a', op: 0.4 } : { color: '#101830', op: 0.35 },
    lights: dawn ? [{ x: 1600, y: 450, r: 900, color: '#ffc890', op: 0.3 }] : [{ id: 'lamp', x: 1400, y: 395, r: 420, color: ghost ? '#c8e8c0' : '#ffd890', op: 0.45, flicker: ghost ? 0.35 : 0.05 }, { id: 'lamp', x: 1800, y: 395, r: 420, color: ghost ? '#c8e8c0' : '#ffd890', op: 0.45, flicker: ghost ? 0.3 : 0.05 }, { x: 710, y: 520, r: 600, color: '#ffd890', op: ghost ? 0.05 : 0.2 }],
    fx: ghost ? { dust: 20, fog: 0.5 } : { dust: 20 }, shadows: true,
  };
}
function carriage({ mode = 'night' } = {}) { // inside a third-class carriage: windows along the back, wooden benches, ceiling fans
  const dark = mode === 'dark', dawn = mode === 'dawn';
  const win = dawn ? '#f2c898' : '#0c1220';
  const back = `${R(-96, -54, LW, 900, dark ? '#2a2a2e' : '#c8b89a')}${R(-96, 520, LW, 330, dark ? '#1e1e22' : '#7a5a3a')}
    ${Array.from({ length: 5 }, (_, i) => `${R(40 + i * 400, 180, 300, 260, win, 'rx="16"')}${dawn ? `<path d="M${40 + i * 400},380 Q${190 + i * 400},330 ${340 + i * 400},370 L${340 + i * 400},440 L${40 + i * 400},440 Z" fill="#8a7a6a"/>` : `<circle cx="${120 + i * 400}" cy="${260 + (i % 2) * 40}" r="3" fill="#cfd6ff" opacity=".6"/>`}${R(40 + i * 400, 180, 300, 260, 'none', `stroke="${dark ? '#3a3a3e' : '#5a4a3a'}" stroke-width="16" rx="16"`)}${R(40 + i * 400, 300, 300, 10, dark ? '#3a3a3e' : '#5a4a3a')}`).join('')}
    ${R(-96, -54, LW, 120, dark ? '#1a1a1e' : '#e8e0cc')}${[300, 960, 1620].map((x) => `${R(x - 4, 66, 8, 40, '#3a3a3a')}<ellipse cx="${x}" cy="110" rx="90" ry="10" fill="#5a5a5a"/>`).join('')}
    ${[160, 760, 1360].map((x) => `${R(x, 60, 200, 16, dark ? '#2a2a2e' : '#f8f4e0', 'rx="6"')}`).join('')}
    ${Array.from({ length: 5 }, (_, i) => `${R(-20 + i * 400, 560, 320, 30, '#6a4424', 'rx="6"')}${R(-20 + i * 400, 470, 30, 230, '#5a3a1e')}${R(270 + i * 400, 470, 30, 230, '#5a3a1e')}`).join('')}
    ${grad('fl', [[0, dark ? '#1a1a1c' : '#5a5048'], [1, dark ? '#0e0e10' : '#3a342e']])}${R(-96, 850, LW, 350, 'url(#fl)')}`;
  return {
    layers: [{ id: 'back', depth: 0.75, svg: back }, 'ACTORS'],
    tint: dark ? { color: '#0a0e1a', op: 0.55 } : dawn ? { color: '#f0d0a0', op: 0.06 } : { color: '#1a1a30', op: 0.12 },
    lights: dark ? [{ x: 960, y: 300, r: 500, color: '#8aa0c0', op: 0.1 }] : dawn ? [{ x: 960, y: 300, r: 1100, color: '#ffd0a0', op: 0.3 }] : [{ id: 'lamp', x: 260, y: 70, r: 420, color: '#fff2d0', op: 0.3, flicker: 0.04 }, { id: 'lamp', x: 860, y: 70, r: 420, color: '#fff2d0', op: 0.3, flicker: 0.04 }, { id: 'lamp', x: 1460, y: 70, r: 420, color: '#fff2d0', op: 0.3, flicker: 0.06 }],
    fx: { dust: 25 }, shadows: true,
  };
}
function trainWindow({ who = false } = {}) { // close-up of a carriage window at night: fog outside, maybe a figure on the platform
  const out = `${grad('sky', [[0, '#0e1418'], [1, '#2a3434']])}${FULL('url(#sky)')}
    <g filter="url(#b12)" opacity=".8">${blobs(321, 14, [-96, 2016], [200, 900], [120, 220], '#7a8884')}</g>
    ${R(-96, 760, LW, 440, '#1e2422')}${R(-96, 760, LW, 16, '#8a8a50')}
    ${who ? `<g filter="url(#b3)" opacity=".85"><circle cx="1180" cy="520" r="52" fill="#0a0c0c"/><path d="M1110,800 C1110,640 1130,580 1180,580 C1230,580 1250,640 1250,800 Z" fill="#0a0c0c"/></g>` : ''}`;
  const frame = `<path d="M-96,-54 L2016,-54 L2016,1134 L-96,1134 Z M260,120 L1660,120 L1660,900 L260,900 Z" fill="#c8b89a" fill-rule="evenodd"/>
    ${R(260, 120, 1400, 780, 'none', 'stroke="#5a4a3a" stroke-width="40" rx="30"')}${R(260, 470, 1400, 26, '#5a4a3a')}
    ${R(260, 120, 1400, 360, '#ffffff', 'opacity=".05"')}${R(-96, 900, LW, 300, '#7a5a3a')}`;
  return {
    layers: [{ id: 'out', depth: 0.3, svg: out }, { id: 'frame', depth: 0.9, svg: frame }, 'ACTORS'],
    tint: { color: '#101830', op: 0.3 }, lights: [{ x: 960, y: 40, r: 700, color: '#fff2d0', op: 0.2 }], fx: { dust: 15, fog: 0.2 }, shadows: false,
  };
}

// ---- EP12 old standalone cinema kit ----
const bulbs = (x0, x1, y, step, color = '#ffe8a0') => Array.from({ length: Math.floor((x1 - x0) / step) + 1 }, (_, i) => `<circle cx="${x0 + i * step}" cy="${y}" r="7" fill="${color}"/>`).join('');
function cinemaFront({ time = 'night', gone = false } = {}) { // 1970s standalone cinema facade on a quiet street
  const day = time === 'day';
  const sky = `${grad('sky', day ? [[0, '#5a8ab8'], [1, '#a8c4d8']] : [[0, '#05070e'], [1, '#1a1e2e']])}${FULL('url(#sky)')}${day ? '' : `<circle cx="1640" cy="160" r="50" fill="#e8e4d0" opacity=".85"/>`}`;
  const bld = gone ? `${R(-96, 760, LW, 440, day ? '#9a8a74' : '#2a2620')}${blobs(331, 12, [300, 1600], [720, 820], [30, 70], day ? '#7a8a5a' : '#2a3a2a')}
      ${Array.from({ length: 24 }, (_, i) => `${R(140 + i * 70, 620, 10, 200, '#8a8a8a')}`).join('')}${R(130, 640, 1700, 12, '#a0a0a0')}${R(130, 720, 1700, 12, '#a0a0a0')}
      ${R(760, 560, 400, 120, '#f2efe6', 'rx="8"')}<text x="960" y="636" font-family="Kanit" font-weight="700" font-size="46" fill="#b8282a" text-anchor="middle">เขตก่อสร้าง ห้ามเข้า</text>`
    : `${R(420, 160, 1080, 700, day ? '#c8b89a' : '#3a3430')}${R(420, 160, 1080, 40, day ? '#a89878' : '#2a2420')}
      ${Array.from({ length: 6 }, (_, i) => R(470 + i * 170, 220, 110, 150, day ? '#8a9aa8' : '#0e1018', 'rx="6"'))}
      ${R(380, 420, 1160, 150, day ? '#e8e0cc' : '#1a1410')}${day ? '' : `${bulbs(400, 1520, 430, 40)}${bulbs(400, 1520, 560, 40)}`}
      <text x="960" y="520" font-family="Kanit" font-weight="700" font-size="96" fill="${day ? '#8a2a2a' : '#ff5a4a'}" text-anchor="middle" ${day ? '' : 'filter="url(#b3)"'}>ศรีนคร</text>
      ${day ? '' : '<text x="960" y="520" font-family="Kanit" font-weight="700" font-size="96" fill="#ffd0c0" text-anchor="middle">ศรีนคร</text>'}
      ${R(520, 620, 880, 240, day ? '#6a5a4a' : '#120e0c')}${R(560, 650, 220, 210, day ? '#2a2a2a' : '#2a1a10', 'rx="4"')}${R(1140, 650, 220, 210, day ? '#2a2a2a' : '#2a1a10', 'rx="4"')}
      ${R(840, 660, 240, 140, day ? '#8a7a6a' : '#ffcf7a', 'rx="10" opacity=".9"')}${R(860, 700, 200, 70, '#3a2a1a')}
      ${[440, 1410].map((x) => `${R(x, 620, 70, 220, day ? '#f2efe6' : '#3a3020')}${R(x + 8, 630, 54, 90, day ? '#c87a5a' : '#6a3a2a')}`).join('')}`;
  const street = `${R(-96, 860, LW, 340, day ? '#8a8682' : '#1a1a1e')}${R(-96, 860, LW, 14, day ? '#b0aca6' : '#3a3a3e')}
    ${[-40, 1840].map((x) => `${R(x, 300, 18, 560, '#2a2a2a')}<ellipse cx="${x + 9}" cy="300" rx="50" ry="14" fill="#3a3a3a"/>`).join('')}`;
  return {
    layers: [{ id: 'sky', depth: 0.2, svg: sky }, { id: 'bld', depth: 0.6, svg: FONT() + bld + street }, 'ACTORS'],
    tint: day ? { color: '#fff0d8', op: 0.04 } : { color: '#0a1028', op: 0.3 },
    lights: day ? [{ x: 960, y: 200, r: 1300, color: '#fff6e0', op: 0.06 }] : gone ? [{ x: 1850, y: 300, r: 500, color: '#ffd890', op: 0.25 }] : [{ id: 'lamp', x: 960, y: 490, r: 700, color: '#ffcf7a', op: 0.35, flicker: 0.05 }, { x: 960, y: 730, r: 260, color: '#ffcf7a', op: 0.3 }],
    fx: { dust: day ? 0 : 20, fog: day ? 0 : 0.15 }, shadows: true,
  };
}
function cinemaLobby() { // dim lobby: ticket booth window, old posters, a single bulb
  const back = `${R(-96, -54, LW, 1200, '#3a2a24')}${Array.from({ length: 14 }, (_, i) => R(-96 + i * 160, -54, 80, 940, '#341f1a'))}
    ${R(620, 220, 680, 520, '#5a3a2a', 'rx="12"')}${R(680, 280, 560, 300, '#1a1410', 'rx="8"')}${R(680, 280, 560, 300, 'none', 'stroke="#c8a060" stroke-width="10" rx="8"')}
    ${R(860, 520, 200, 40, '#0a0806', 'rx="14"')}${R(600, 740, 720, 30, '#8a5a3a')}
    <text x="960" y="250" font-family="Kanit" font-weight="700" font-size="40" fill="#e0c080" text-anchor="middle">จำหน่ายบัตร</text>
    ${[[120, 200, '#7a3a3a'], [360, 240, '#3a4a6a'], [1420, 210, '#5a6a3a'], [1660, 240, '#6a3a5a']].map(([x, y, c]) => `${R(x, y, 180, 270, c, 'rx="4"')}${R(x + 20, y + 30, 140, 140, '#000', 'opacity=".25"')}${R(x + 20, y + 190, 140, 20, '#e8d8b0', 'opacity=".6"')}${R(x + 20, y + 225, 100, 14, '#e8d8b0', 'opacity=".4"')}`).join('')}
    ${grad('fl', [[0, '#5a2a24'], [1, '#2a1410']])}${R(-96, 860, LW, 340, 'url(#fl)')}${R(-96, 860, LW, 10, '#7a4a3a')}
    ${R(956, -54, 8, 110, '#2a2a2a')}<circle cx="960" cy="70" r="22" fill="#fff2c0"/>`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: FONT() + back }, 'ACTORS'],
    tint: { color: '#1a0e0a', op: 0.25 }, lights: [{ id: 'lamp', x: 960, y: 80, r: 620, color: '#ffd890', op: 0.4, flicker: 0.07 }, { x: 960, y: 430, r: 300, color: '#ffcf7a', op: 0.2 }],
    fx: { dust: 30 }, shadows: true,
  };
}
const seatRow = (y, w, color, n, x0 = -60, gap = 150) => Array.from({ length: n }, (_, i) => `${R(x0 + i * gap, y, w, 120, color, 'rx="18"')}${R(x0 + i * gap, y + 90, w, 40, '#000', 'opacity=".25" rx="10"')}`).join('');
function cinemaHall({ mode = 'lit' } = {}) { // audience seen from the screen: rows of red seats, projector window at the back
  const dark = mode !== 'lit', red = mode === 'red';
  const beam = dark ? `<path d="M960,170 L-200,1134 L2120,1134 Z" fill="${red ? '#ff3a2a' : '#cfe0ff'}" opacity="${red ? 0.16 : 0.1}"/>` : '';
  const back = `${R(-96, -54, LW, 1200, dark ? '#140c0c' : '#4a2a26')}${Array.from({ length: 14 }, (_, i) => R(-96 + i * 160, -54, 70, 700, dark ? '#100808' : '#3e2220'))}
    ${R(900, 130, 120, 80, red ? '#ff5a4a' : dark ? '#e8f0ff' : '#5a4a3a', 'rx="6"')}${R(900, 130, 120, 80, 'none', 'stroke="#1a1010" stroke-width="10" rx="6"')}
    ${[40, 1840].map((x) => `${R(x, 380, 46, 40, '#2a8a4a', 'rx="4"')}`).join('')}
    ${seatRow(360, 120, dark ? '#3a1414' : '#8a2a2a', 14)}${seatRow(450, 130, dark ? '#401616' : '#962e2e', 14, -40, 150)}${seatRow(560, 140, dark ? '#461818' : '#a03232', 13, -80, 160)}${beam}`;
  const front = `${seatRow(860, 170, dark ? '#4a1a1a' : '#a83434', 11, -100, 190)}${R(-96, 980, LW, 220, dark ? '#0e0808' : '#2a1414')}`;
  return {
    layers: [{ id: 'back', depth: 0.75, svg: back }, 'ACTORS', { id: 'front', depth: 1.05, svg: front }],
    tint: red ? { color: '#3a0808', op: 0.4 } : dark ? { color: '#0a0a18', op: 0.45 } : { color: '#2a1410', op: 0.12 },
    lights: dark ? [{ id: 'lamp', x: 960, y: 600, r: 900, color: red ? '#ff4a3a' : '#cfe0ff', op: red ? 0.25 : 0.18, flicker: 0.08 }] : [{ x: 960, y: 200, r: 1200, color: '#ffd8a0', op: 0.25 }],
    fx: { dust: 40 }, shadows: !dark,
  };
}
function cinemaScreen({ film = 'normal' } = {}) { // the big screen between red curtains, seen over the front row heads
  const img = film === 'static' ? `${R(260, 120, 1400, 680, '#8a8a8a')}${blobs(341, 160, [260, 1660], [120, 800], [4, 10], '#e8e8e8')}${blobs(342, 120, [260, 1660], [120, 800], [4, 10], '#2a2a2a')}`
    : film === 'self' ? `${R(260, 120, 1400, 680, '#2a2a30')}${seatRow(520, 150, '#4a2a2a', 8, 300, 170)}<g fill="#0a0a0c"><circle cx="1120" cy="470" r="44"/><path d="M1060,620 C1060,540 1080,510 1120,510 C1160,510 1180,540 1180,620 Z"/></g>${R(260, 120, 1400, 680, '#fff', 'opacity=".06"')}`
    : film === 'off' ? R(260, 120, 1400, 680, '#0c0c10')
    : `${grad('fs', [[0, '#c8b890'], [1, '#8a7a5a']])}${R(260, 120, 1400, 680, 'url(#fs)')}${R(260, 600, 1400, 200, '#6a5a3a')}<g fill="#3a2a1a" opacity=".8"><circle cx="760" cy="460" r="40"/><path d="M710,620 C710,540 730,500 760,500 C790,500 810,540 810,620 Z"/><circle cx="1160" cy="470" r="38"/><path d="M1110,620 C1110,540 1130,505 1160,505 C1190,505 1210,540 1210,620 Z"/></g>`;
  const back = `${R(-96, -54, LW, 1200, '#0c0808')}${img}<g opacity=".18">${Array.from({ length: 8 }, (_, i) => `<path d="M${300 + i * 170},120 L${310 + i * 170},800" stroke="#fff" stroke-width="2"/>`).join('')}</g>
    ${['M-96,-54 L300,-54 Q240,400 300,860 L-96,860 Z', 'M2016,-54 L1620,-54 Q1680,400 1620,860 L2016,860 Z'].map((d) => `<path d="${d}" fill="#7a1a1a"/>`).join('')}
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${-60 + i * 45},-54 L${-60 + i * 45},860" stroke="#4a0e0e" stroke-width="8" opacity=".5"/><path d="M${1660 + i * 45},-54 L${1660 + i * 45},860" stroke="#4a0e0e" stroke-width="8" opacity=".5"/>`).join('')}
    ${R(-96, -54, LW, 90, '#5a1212')}`;
  const heads = `<g fill="#050405">${[160, 420, 700, 1240, 1520, 1780].map((x, i) => `<circle cx="${x}" cy="${960 + (i % 2) * 20}" r="70"/>${R(x - 110, 1000 + (i % 2) * 20, 220, 200, '#050405', 'rx="60"')}`).join('')}</g>`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS', { id: 'front', depth: 1.05, svg: heads }],
    tint: { color: '#0a0a18', op: 0.25 }, lights: film === 'off' ? [] : [{ id: 'lamp', x: 960, y: 460, r: 900, color: film === 'self' ? '#a0b0ff' : '#fff0d0', op: 0.22, flicker: 0.1 }],
    fx: { dust: 35 }, shadows: false,
  };
}
function exitDoor() { // side corridor with a glowing green exit sign and a heavy door
  const back = `${R(-96, -54, LW, 1200, '#16100e')}${R(700, 200, 520, 680, '#2a1e18', 'rx="6"')}${R(720, 220, 480, 660, '#3a2a20')}${R(1130, 520, 40, 20, '#c8a060', 'rx="6"')}
    ${R(810, 90, 300, 90, '#1a8a4a', 'rx="8"')}<text x="960" y="152" font-family="Kanit" font-weight="700" font-size="52" fill="#e8ffe8" text-anchor="middle">ทางออก</text>
    ${R(-96, 880, LW, 320, '#0e0a08')}<path d="M720,880 L1200,880 L1500,1134 L420,1134 Z" fill="#1a8a4a" opacity=".12"/>`;
  return {
    layers: [{ id: 'back', depth: 0.75, svg: FONT() + back }, 'ACTORS'],
    tint: { color: '#06100a', op: 0.3 }, lights: [{ id: 'lamp', x: 960, y: 140, r: 700, color: '#4aff8a', op: 0.3, flicker: 0.05 }],
    fx: { dust: 20, fog: 0.15 }, shadows: false,
  };
}

// ---- EP13 WW2 1941 kit ----
export const GM = (lon, lat) => [Math.round((lon - 93) * 120), Math.round((14.8 - lat) * 120)];
const GULF = [[97.6, 15.4], [98.0, 14.6], [98.2, 13.5], [98.5, 12.5], [98.7, 11.4], [98.6, 10.5], [98.4, 9.9], [98.3, 9.0], [98.4, 8.1], [98.6, 7.8], [99.2, 7.3], [99.6, 6.6], [100.1, 6.4], [100.3, 5.5], [100.4, 4.6],
  [103.4, 4.6], [103.4, 5.3], [103.1, 5.4], [102.3, 6.1], [101.3, 6.9], [100.6, 7.2], [100.4, 7.8], [100.3, 8.5], [100.2, 9.2], [99.4, 9.3], [99.2, 10.2], [99.2, 10.6], [99.6, 11.2], [99.8, 11.8], [99.95, 12.5], [100.05, 12.9],
  [100.0, 13.4], [100.5, 13.5], [100.95, 13.35], [100.9, 12.7], [101.3, 12.65], [102.1, 12.5], [102.6, 12.1], [102.9, 11.4], [103.0, 11.0], [103.5, 10.6], [104.4, 10.4], [104.9, 9.6], [105.0, 8.6], [106.0, 9.3], [106.6, 10.4], [107.5, 10.5], [109.2, 11.4], [109.3, 13], [109.0, 15.4]];
export const GULF_CITY = { bangkok: [[100.5, 13.75], 'กรุงเทพฯ'], bangpu: [[100.66, 13.52], 'บางปู'], prachuap: [[99.8, 11.81], 'ประจวบคีรีขันธ์'], chumphon: [[99.18, 10.49], 'ชุมพร'],
  surat: [[99.33, 9.14], 'สุราษฎร์ธานี'], nakhon: [[99.96, 8.43], 'นครศรีธรรมราช'], songkhla: [[100.6, 7.2], 'สงขลา'], pattani: [[101.25, 6.87], 'ปัตตานี'], kotabharu: [[102.24, 6.13], 'โกตาบารู (มลายา)'] };
function mapGulf({ cities = Object.keys(GULF_CITY) } = {}) { // Gulf of Thailand 1941: landing sites along the coast
  const P = (arr) => arr.map(([lo, la]) => GM(lo, la).join(',')).join(' ');
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${-96 + (i % 6) * 380 + (i % 2) * 120},${-20 + Math.floor(i / 6) * 240} q30,-14 60,0 t60,0" stroke="#7a9e9c" stroke-width="3" fill="none" opacity=".6"/>`).join('')}`;
  const T = (x, y, size, fill, text) => `<text x="${x}" y="${y}" font-family="Kanit" font-weight="600" font-size="${size}" fill="${fill}" text-anchor="middle" opacity=".75">${text}</text>`;
  const land = `<polygon points="${P(GULF)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5" stroke-linejoin="round"/>
    ${T(...GM(101.6, 14.3), 50, '#5a3a24', 'ประเทศไทย (สยาม)')}${T(...GM(101.6, 10.0), 46, '#3a5a5a', 'อ่าวไทย')}${T(...GM(96.4, 11.0), 40, '#3a5a5a', 'ทะเลอันดามัน')}${T(...GM(105.6, 13.2), 38, '#5a3a24', 'อินโดจีนฝรั่งเศส')}
    ${cities.map((k) => { const [[lo, la], name] = GULF_CITY[k]; const [x, y] = GM(lo, la); const cap = k === 'bangkok';
      const left = ['chumphon', 'surat', 'nakhon', 'prachuap'].includes(k);
      return `<circle cx="${x}" cy="${y}" r="${cap ? 15 : 10}" fill="${cap ? '#b23a2a' : '#3a2a1e'}" stroke="#f6ecd2" stroke-width="4"/>
        <text x="${left ? x - 22 : x + 22}" y="${y + 12}" font-family="Kanit" font-weight="700" font-size="${cap ? 38 : 30}" fill="#2a1a10" stroke="#f6ecd2" stroke-width="8" paint-order="stroke" text-anchor="${left ? 'end' : 'start'}">${name}</text>`; }).join('')}
    <rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>`;
  return {
    layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: FONT() + land }, 'ACTORS'],
    tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false,
  };
}
const ship = (x, y, k, c = '#1a1e26') => `<g transform="translate(${x},${y}) scale(${k})" fill="${c}"><path d="M-260,0 L260,0 L220,50 L-230,50 Z"/>${R(-120, -70, 160, 70, c)}${R(-60, -130, 60, 60, c)}${R(60, -40, 120, 40, c)}<path d="M-20,-130 L-20,-210 M120,-40 L120,-150" stroke="${c}" stroke-width="10"/></g>`;
function landingBeach({ time = 'night' } = {}) { // dark beach before dawn, transport ships offshore, rough sea
  const dawn = time === 'dawn';
  const far = `${grad('sky', dawn ? [[0, '#2a2a4a'], [0.6, '#7a5a6a'], [1, '#d89a7a']] : [[0, '#05070e'], [1, '#1a2232']])}${FULL('url(#sky)')}
    ${dawn ? '' : blobs(351, 40, [-96, 2016], [-40, 400], [1, 3], '#e8ecff')}`;
  const sea = `${grad('sw', dawn ? [[0, '#4a4a6a'], [1, '#2a2a40']] : [[0, '#141c2a'], [1, '#0a0e16']])}${R(-96, 520, LW, 700, 'url(#sw)')}
    ${ship(380, 560, 0.7)}${ship(1180, 540, 0.55)}${ship(1720, 570, 0.8)}
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${-80 + (i % 8) * 270},${620 + Math.floor(i / 8) * 130} q40,-14 80,0" stroke="#8a9ab8" stroke-width="4" fill="none" opacity=".35"/>`).join('')}
    <path d="M-96,960 C400,930 900,980 1300,950 L2016,970 L2016,1200 L-96,1200 Z" fill="${dawn ? '#6a5a4a' : '#2a2620'}"/>`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'sea', depth: 0.8, svg: sea }, 'ACTORS'],
    tint: dawn ? { color: '#3a2a4a', op: 0.15 } : { color: '#0a1028', op: 0.35 },
    lights: dawn ? [{ x: 1600, y: 500, r: 900, color: '#ffb080', op: 0.25 }] : [{ x: 960, y: 300, r: 900, color: '#8aa0d0', op: 0.1 }], fx: { dust: 10, rain: dawn ? 0 : 0.4 }, shadows: false,
  };
}
const plane = (x, y, k, c = '#7a8a6a') => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-200,0 C-180,-40 160,-40 200,-10 L200,10 C160,30 -180,30 -200,0 Z" fill="${c}"/><path d="M-60,-6 L80,-6 L60,60 L-40,60 Z" fill="${c}" opacity=".85"/><path d="M-200,-10 L-230,-70 L-170,-12 Z" fill="${c}"/><circle cx="-10" cy="4" r="16" fill="#c0332a"/><circle cx="-10" cy="4" r="9" fill="#f2efe6"/><circle cx="-10" cy="4" r="4" fill="#2a3a8a"/><path d="M200,-40 L200,40" stroke="#3a3a3a" stroke-width="8"/></g>`;
function airbase({ time = 'dawn' } = {}) { // 1941 coastal air base: hangar, parked fighters, mountain behind
  const dawn = time === 'dawn';
  const far = `${grad('sky', dawn ? [[0, '#3a3a6a'], [0.6, '#b07a7a'], [1, '#f0b07a']] : [[0, '#7fa6d0'], [1, '#e8e4d8']])}${FULL('url(#sky)')}
    <path d="M-96,640 L200,420 L420,560 L640,380 L900,600 L-96,640 Z" fill="${dawn ? '#4a3a4a' : '#6a7a5a'}"/>`;
  const base = `${R(1100, 420, 700, 260, dawn ? '#5a5a5a' : '#9a9a8a')}<path d="M1080,430 Q1450,280 1820,430 Z" fill="${dawn ? '#4a4a4a' : '#8a8a7a'}"/>${R(1300, 520, 300, 160, '#1a1a1a')}
    ${grad('gr', dawn ? [[0, '#6a6a4a'], [1, '#4a4a34']] : [[0, '#a0a070'], [1, '#7a7a54']])}${R(-96, 680, LW, 520, 'url(#gr)')}${R(-96, 780, LW, 120, dawn ? '#5a5a54' : '#8a8a84')}
    ${plane(400, 740, 0.9)}${plane(900, 760, 0.8)}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'base', depth: 0.7, svg: base }, 'ACTORS'],
    tint: dawn ? { color: '#3a2a4a', op: 0.12 } : { color: '#f0dcc0', op: 0.05 },
    lights: [{ x: 1600, y: 300, r: 900, color: dawn ? '#ffb080' : '#fff6e0', op: 0.25 }], fx: { dust: 20, smoke: dawn ? 0.3 : 0 }, shadows: true,
  };
}
function bridgeTha() { // a steel railway bridge over a river at dawn (Chumphon)
  const far = `${grad('sky', [[0, '#4a4a7a'], [0.6, '#c08a8a'], [1, '#f2c08a']])}${FULL('url(#sky)')}${blobs(361, 30, [-96, 2016], [520, 620], [30, 70], '#3a4a3a')}`;
  const br = `${grad('rv', [[0, '#7a7a9a'], [1, '#4a4a6a']])}${R(-96, 700, LW, 500, 'url(#rv)')}
    ${R(-96, 520, LW, 30, '#3a3a3a')}${Array.from({ length: 12 }, (_, i) => `<path d="M${-96 + i * 180},550 L${-6 + i * 180},430 L${84 + i * 180},550" stroke="#3a3a3a" stroke-width="12" fill="none"/>`).join('')}${R(-96, 425, LW, 14, '#3a3a3a')}
    ${[200, 960, 1720].map((x) => R(x - 30, 550, 60, 200, '#5a5048')).join('')}
    <path d="M-96,900 C500,860 1200,920 2016,880 L2016,1200 L-96,1200 Z" fill="#5a5a3a"/>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'br', depth: 0.75, svg: br }, 'ACTORS'],
    tint: { color: '#3a2a4a', op: 0.1 }, lights: [{ x: 1600, y: 500, r: 900, color: '#ffb080', op: 0.25 }], fx: { dust: 15, smoke: 0.25 }, shadows: true,
  };
}
function govRoom() { // 1940s government meeting room: long table, ceiling fan, telephone, tall windows
  const back = `${R(-96, -54, LW, 1200, '#e8dcc0')}${R(-96, 620, LW, 600, '#7a5a3a')}${Array.from({ length: 4 }, (_, i) => `${R(140 + i * 460, 120, 240, 400, '#9ab8c8', 'rx="6"')}${R(140 + i * 460, 120, 240, 400, 'none', 'stroke="#6a4a2a" stroke-width="14" rx="6"')}${R(256 + i * 460, 120, 8, 400, '#6a4a2a')}`).join('')}
    ${R(956, -54, 8, 100, '#3a3a3a')}<ellipse cx="960" cy="50" rx="120" ry="12" fill="#4a4a4a"/>
    ${R(200, 760, 1520, 60, '#5a3a20', 'rx="10"')}${R(240, 820, 40, 200, '#4a2a14')}${R(1640, 820, 40, 200, '#4a2a14')}
    ${R(1300, 720, 70, 40, '#1a1a1a', 'rx="8"')}<path d="M1300,720 Q1335,690 1370,720" stroke="#1a1a1a" stroke-width="10" fill="none"/>${R(500, 735, 160, 26, '#f2efe6')}`;
  return {
    layers: [{ id: 'back', depth: 0.75, svg: back }, 'ACTORS'],
    tint: { color: '#2a1a10', op: 0.1 }, lights: [{ x: 960, y: 200, r: 1100, color: '#fff0d0', op: 0.2 }], fx: { dust: 25 }, shadows: true,
  };
}
function memorialWW() { // a soldier memorial at a coastal base today, with wreaths
  const far = `${grad('sky', [[0, '#7fa6d0'], [1, '#e8e4d8']])}${FULL('url(#sky)')}<path d="M-96,620 L300,380 L560,560 L860,360 L1200,620 Z" fill="#6a7a5a"/>`;
  const mon = `${grad('gr', [[0, '#8aa05a'], [1, '#6a8044']])}${R(-96, 700, LW, 500, 'url(#gr)')}${R(760, 600, 400, 120, '#b8b0a0')}${R(820, 540, 280, 70, '#c8c0b0')}
    ${R(900, 240, 120, 310, '#a8a090')}<path d="M900,240 L960,180 L1020,240 Z" fill="#a8a090"/>
    ${[700, 1220].map((x) => `<circle cx="${x}" cy="690" r="50" fill="#3a6a3a"/><circle cx="${x}" cy="690" r="30" fill="#e8d060"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mon', depth: 0.7, svg: mon }, 'ACTORS'],
    tint: { color: '#f0d0a0', op: 0.06 }, lights: [{ x: 1600, y: 150, r: 800, color: '#ffd8a0', op: 0.2 }], fx: { dust: 20 }, shadows: true,
  };
}

// ---- EP14 Jim Thompson kit ----
function cottage({ time = 'day' } = {}) { // a white-and-black Tudor-style highland bungalow with a garden, jungle hills behind
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#4a3a6a'], [0.6, '#c88a7a'], [1, '#f0c090']] : [[0, '#a8c8dc'], [1, '#eef2ea']])}${FULL('url(#sky)')}
    <g filter="url(#b6)" opacity=".9">${ridge(31, 420, 140, dusk ? '#7a6a8a' : '#a8c0b8')}</g><g filter="url(#b3)">${ridge(33, 520, 140, dusk ? '#4a4a5a' : '#6a8e74')}</g>
    ${blobs(371, 40, [-96, 2016], [480, 620], [30, 80], dusk ? '#3a4a3a' : '#4a7a4a')}`;
  const h = `${R(560, 380, 800, 340, '#f2efe6')}${[600, 760, 920, 1080, 1240].map((x) => R(x, 380, 18, 340, '#2a2420')).join('')}${R(560, 520, 800, 18, '#2a2420')}
    <path d="M520,390 L960,190 L1400,390 Z" fill="#6a3a2a"/><path d="M760,290 L960,200 L1160,290 L1160,380 L760,380 Z" fill="#f2efe6"/><path d="M960,200 L960,380 M860,245 L1060,335 M1060,245 L860,335" stroke="#2a2420" stroke-width="14"/>
    ${[640, 1120].map((x) => `${R(x, 560, 160, 110, dusk ? '#ffcf7a' : '#5a6a7a')}${R(x, 560, 160, 110, 'none', 'stroke="#2a2420" stroke-width="10"')}`).join('')}${R(890, 560, 140, 160, '#4a2a1a')}
    ${R(1500, 260, 40, 200, '#8a6a5a')}
    ${grad('gr', dusk ? [[0, '#4a5a3a'], [1, '#2a3a24']] : [[0, '#8ab06a'], [1, '#6a9050']])}${R(-96, 720, LW, 480, 'url(#gr)')}
    ${blobs(372, 30, [-96, 2016], [700, 760], [20, 40], dusk ? '#6a4a5a' : '#d86a8a')}${blobs(373, 20, [-96, 2016], [700, 760], [14, 26], dusk ? '#8a7a5a' : '#f2d060')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'house', depth: 0.7, svg: h }, 'ACTORS'],
    tint: dusk ? { color: '#3a2a4a', op: 0.12 } : { color: '#f0e8d8', op: 0.05 },
    lights: [{ x: 1600, y: 200, r: 900, color: dusk ? '#ffb080' : '#fff6e0', op: 0.25 }], fx: { dust: 15, fog: dusk ? 0.15 : 0.1 }, shadows: true,
  };
}
function silkCanal() { // a canal-side weaving community with bright silk drying on lines
  const far = `${grad('sky', [[0, '#9cc0d8'], [1, '#f2ecdc']])}${FULL('url(#sky)')}${blobs(381, 24, [-96, 2016], [380, 480], [40, 90], '#6a8a5a')}`;
  const silks = ['#d8285a', '#f2a020', '#2a8a7a', '#6a3aa8', '#e85a3a', '#2a5ab8', '#f2d030', '#c83a8a'];
  const mid = `${[200, 900, 1600].map((x, i) => stiltHouse(x, 640, 520, '#6a3a24', i % 2 ? '#a8784a' : '#9a6a40')).join('')}
    <path d="M-96,520 Q960,560 2016,520" stroke="#3a3a3a" stroke-width="3" fill="none"/>
    ${silks.map((c, i) => `<path d="M${40 + i * 240},${528 + Math.sin(i) * 6} l120,0 l-6,150 l-108,0 Z" fill="${c}"/><path d="M${40 + i * 240},${560} l120,0" stroke="#fff" stroke-opacity=".35" stroke-width="5"/>`).join('')}
    ${grad('wt', [[0, '#7a8a6a'], [1, '#4a5a44']])}${R(-96, 760, LW, 440, 'url(#wt)')}
    ${Array.from({ length: 16 }, (_, i) => `<path d="M${-60 + (i % 8) * 260},${820 + Math.floor(i / 8) * 110} q40,-10 80,0" stroke="#c8d8c0" stroke-width="4" fill="none" opacity=".4"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.7, svg: mid }, 'ACTORS'],
    tint: { color: '#f0dcc0', op: 0.05 }, lights: [{ x: 1500, y: 200, r: 1000, color: '#fff2d0', op: 0.25 }], fx: { dust: 15 }, shadows: true,
  };
}

// ---- EP15 river ferry kit ----
function pier({ time = 'night' } = {}) { // wooden ferry pier: lamp post, notice board, temple lights across the river
  const day = time === 'day';
  const far = `${grad('sky', day ? [[0, '#8ab8d8'], [1, '#f0ecdc']] : [[0, '#04060c'], [1, '#141a2a']])}${FULL('url(#sky)')}${day ? '' : '<circle cx="1620" cy="150" r="46" fill="#f2ecd8" opacity=".9"/>'}
    <g fill="${day ? '#8a7a6a' : '#0e1018'}">${thaiTemple(1300, 470, 260, day ? '#a8785a' : '#12141c')}${R(1000, 400, 700, 70, day ? '#8a6a5a' : '#0e1018')}${R(-96, 430, 700, 40, day ? '#6a7a5a' : '#0a0c10')}</g>
    ${day ? '' : [1060, 1180, 1420, 1560].map((x) => `<circle cx="${x}" cy="430" r="5" fill="#ffd890"/>`).join('')}`;
  const water = `${grad('rv', day ? [[0, '#7a9aa8'], [1, '#4a6a7a']] : [[0, '#121a28'], [1, '#05080e']])}${R(-96, 470, LW, 730, 'url(#rv)')}
    ${day ? '' : [1060, 1180, 1420, 1560].map((x) => `<path d="M${x},${490} L${x},${600}" stroke="#ffd890" stroke-width="5" opacity=".25" stroke-dasharray="10 14"/>`).join('')}
    ${Array.from({ length: 16 }, (_, i) => `<path d="M${-60 + (i % 8) * 260},${540 + Math.floor(i / 8) * 120} q40,-10 80,0" stroke="${day ? '#c8d8e0' : '#3a4a6a'}" stroke-width="4" fill="none" opacity=".5"/>`).join('')}`;
  const deck = `${R(-96, 820, 1500, 380, day ? '#8a6a48' : '#2a2018')}${Array.from({ length: 16 }, (_, i) => R(-96 + i * 95, 820, 4, 380, '#000', 'opacity=".2"')).join('')}
    ${[100, 700, 1300].map((x) => R(x, 820, 30, 380, day ? '#5a4030' : '#1a140e')).join('')}${R(-96, 800, 1500, 26, day ? '#6a4a30' : '#1e1610')}
    ${R(300, 340, 18, 480, '#2a2a2a')}<path d="M270,340 L350,340 L330,380 L290,380 Z" fill="#3a3a3a"/>${day ? '' : '<circle cx="310" cy="370" r="14" fill="#fff2c0"/>'}
    ${R(520, 560, 260, 180, day ? '#e8dcc0' : '#cfc4a8', 'rx="6"')}${R(640, 740, 16, 80, '#3a2a1a')}${[590, 620, 650, 680, 710].map((y) => R(545, y, 210, 8, '#5a4a3a', 'opacity=".5"')).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'water', depth: 0.6, svg: water }, { id: 'deck', depth: 0.85, svg: deck }, 'ACTORS'],
    tint: day ? { color: '#f0e0c8', op: 0.05 } : { color: '#0a1028', op: 0.15 },
    lights: day ? [{ x: 1500, y: 200, r: 1000, color: '#fff2d0', op: 0.25 }] : [{ id: 'lamp', x: 310, y: 380, r: 900, color: '#ffe0a0', op: 0.5, flicker: 0.05 }, { x: 960, y: 900, r: 700, color: '#ffe0a0', op: 0.2 }],
    fx: { dust: day ? 0 : 15, fog: day ? 0 : 0.25 }, shadows: true,
  };
}
function ferryDeck({ mode = 'night' } = {}) { // on the ferry: benches facing camera, roof posts, dark river behind
  const red = mode === 'chant';
  const far = `${grad('sky', [[0, '#04060c'], [1, '#141a2a']])}${FULL('url(#sky)')}${R(-96, 430, LW, 40, '#0a0c10')}${grad('rv', [[0, '#121a28'], [1, '#05080e']])}${R(-96, 470, LW, 730, 'url(#rv)')}
    ${red ? '<ellipse cx="960" cy="520" rx="260" ry="30" fill="#ffd890" opacity=".25" filter="url(#b12)"/>' : ''}`;
  const boat = `${R(-96, 120, LW, 40, '#3a2a1e')}${[60, 660, 1260, 1860].map((x) => R(x, 120, 26, 760, '#3a2a1e')).join('')}
    ${R(-96, 560, LW, 24, '#5a3a24')}${R(-96, 860, LW, 340, '#4a3424')}${Array.from({ length: 8 }, (_, i) => R(-96 + i * 300, 860, 6, 340, '#000', 'opacity=".2"')).join('')}
    ${R(120, 760, 1680, 30, '#6a4a30', 'rx="6"')}${R(160, 790, 24, 70, '#3a2a1a')}${R(1740, 790, 24, 70, '#3a2a1a')}
    ${R(1500, 600, 120, 120, '#e8a020', 'rx="60" opacity=".95"')}${R(1530, 630, 60, 60, '#2a2018', 'rx="30"')}`;
  const front = `${R(-96, 980, LW, 220, '#2a1e14')}${R(-96, 960, LW, 30, '#5a3a24')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'boat', depth: 0.8, svg: boat }, 'ACTORS', { id: 'front', depth: 1.05, svg: front }],
    tint: { color: '#0a1028', op: 0.3 }, lights: [{ id: 'lamp', x: 960, y: 150, r: 700, color: '#ffe0a0', op: 0.3, flicker: 0.05 }, ...(red ? [{ x: 960, y: 520, r: 600, color: '#ffd890', op: 0.25 }] : [])],
    fx: { dust: 15, fog: 0.3 }, shadows: false,
  };
}
function riverSurface({ extra = false } = {}) { // looking down at dark water: the boat rail and the passengers' rippling reflections
  const water = `${grad('rv', [[0, '#162234'], [1, '#05080e']])}${FULL('url(#rv)')}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${-80 + (i % 6) * 360},${120 + Math.floor(i / 6) * 200} q60,-14 120,0 t120,0" stroke="#4a5a7a" stroke-width="4" fill="none" opacity=".4"/>`).join('')}
    <g filter="url(#b6)" opacity=".55" fill="#8a9ac8">${(extra ? [300, 560, 820, 1080, 1340, 1600] : [560, 1080, 1340]).map((x, i) => `<circle cx="${x}" cy="${560 + (i % 2) * 20}" r="60"/><path d="M${x - 80},${900} C${x - 80},${700} ${x - 50},${640} ${x},${640} C${x + 50},${640} ${x + 80},${700} ${x + 80},${900} Z"/>`).join('')}</g>`;
  const rail = `${R(-96, -54, LW, 120, '#3a2a1e')}${R(-96, 60, LW, 20, '#5a3a24')}`;
  return {
    layers: [{ id: 'water', depth: 0.5, svg: water }, { id: 'rail', depth: 0.9, svg: rail }, 'ACTORS'],
    tint: { color: '#0a1028', op: 0.3 }, lights: [{ x: 960, y: 200, r: 800, color: '#ffe0a0', op: 0.15, flicker: 0.05 }], fx: { dust: 10, fog: 0.2 }, shadows: false,
  };
}

// ---- EP16 temple kit ----
const ubosot = (x, y, w, c = '#f2efe6', roof = '#b8402a', trim = '#e0b13a') => `${R(x - w / 2, y - 260, w, 260, c)}${R(x - w / 2 - 20, y - 20, w + 40, 30, '#d8d0c0')}
  ${[0.2, 0.4, 0.6, 0.8].map((k) => R(x - w / 2 + w * k - 14, y - 220, 28, 150, '#5a3a20', 'rx="4"')).join('')}
  <path d="M${x - w / 2 - 60},${y - 250} L${x - w * 0.18},${y - 470} L${x + w * 0.18},${y - 470} L${x + w / 2 + 60},${y - 250} Z" fill="${roof}"/>
  <path d="M${x - w / 2 + 10},${y - 330} L${x - w * 0.12},${y - 560} L${x + w * 0.12},${y - 560} L${x + w / 2 - 10},${y - 330} Z" fill="${roof}" opacity=".9"/>
  <path d="M${x - w / 2 - 60},${y - 250} L${x - w * 0.18},${y - 470} L${x + w * 0.18},${y - 470} L${x + w / 2 + 60},${y - 250}" stroke="${trim}" stroke-width="10" fill="none"/>
  <path d="M${x - w * 0.12},${y - 560} q-20,-50 -50,-60 M${x + w * 0.12},${y - 560} q20,-50 50,-60" stroke="${trim}" stroke-width="12" fill="none" stroke-linecap="round"/>
  <path d="M${x - w * 0.12},${y - 556} L${x},${y - 620} L${x + w * 0.12},${y - 556} Z" fill="${trim}" opacity=".85"/>`;
function wat({ time = 'day' } = {}) { // a canal-side temple with an ordination hall, big bodhi tree and a small shrine
  const night = time === 'night';
  const far = `${grad('sky', night ? [[0, '#05070e'], [1, '#1a2232']] : [[0, '#8ab8d8'], [1, '#f0ecdc']])}${FULL('url(#sky)')}${night ? '<circle cx="1660" cy="150" r="46" fill="#f2ecd8" opacity=".9"/>' : ''}
    ${blobs(391, 20, [-96, 700], [200, 420], [80, 140], night ? '#0e1a14' : '#4a7a4a')}${R(240, 380, 50, 400, night ? '#0e0a08' : '#5a3a24')}`;
  const mid = `${ubosot(1180, 780, 620, night ? '#2a2a34' : '#f2efe6', night ? '#3a1a14' : '#b8402a', night ? '#6a5a30' : '#e0b13a')}
    ${R(380, 600, 260, 180, night ? '#3a2a20' : '#c8a070')}<path d="M360,610 L510,520 L660,610 Z" fill="${night ? '#2a1a14' : '#8a3a2a'}"/>
    ${['#d8285a', '#f2a020', '#2a8a7a', '#c83a8a', '#e85a3a'].map((c, i) => `<path d="M${400 + i * 46},620 l36,0 l-4,70 l-28,0 Z" fill="${c}" opacity="${night ? 0.5 : 0.9}"/>`).join('')}
    ${grad('gr', night ? [[0, '#2a2a26'], [1, '#14140e']] : [[0, '#d8ccb0'], [1, '#b8a888']])}${R(-96, 780, LW, 420, 'url(#gr)')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.7, svg: mid }, 'ACTORS'],
    tint: night ? { color: '#0a1028', op: 0.25 } : { color: '#f0e0c8', op: 0.05 },
    lights: night ? [{ id: 'lamp', x: 510, y: 650, r: 400, color: '#ffd890', op: 0.4, flicker: 0.08 }] : [{ x: 1500, y: 200, r: 1000, color: '#fff2d0', op: 0.25 }],
    fx: { dust: night ? 20 : 15, fog: night ? 0.2 : 0 }, shadows: true,
  };
}

// ---- EP17 pad thai kit ----
function shophouse(x, y, w, wall, shutter, sign) { // two-storey Sino-Portuguese shophouse; y = street line
  const h = 470;
  return `${R(x, y - h, w, h, wall)}${R(x, y - h - 26, w, 30, '#5a3a2a')}${R(x + 10, y - h + 40, w - 20, 8, '#000', 'opacity=".15"')}
    ${[0, 1].map((k) => `<path d="M${x + 30 + k * (w / 2 - 10)},${y - h + 170} v-70 q${(w / 2 - 60) / 2},-40 ${w / 2 - 60},0 v70 Z" fill="${shutter}"/>`).join('')}
    ${R(x, y - 250, w, 14, '#6a4a34')}${R(x + 20, y - 236, w - 40, 236, '#2a1e16')}${Array.from({ length: 6 }, (_, i) => R(x + 26 + i * ((w - 52) / 6), y - 230, (w - 52) / 6 - 8, 230, shutter, 'opacity=".9"')).join('')}
    ${sign ? `${R(x + w / 2 - 110, y - 300, 220, 50, '#c0332a', 'rx="6"')}${T(x + w / 2, y - 262, 34, '#f8e8b8', sign, 'text-anchor="middle"')}` : ''}`;
}
function noodleCart(x, y) { // street noodle cart with a big wok, a charcoal stove and a glass case; y = ground
  return `${R(x - 170, y - 170, 340, 150, '#8a3a2a', 'rx="8"')}${R(x - 160, y - 160, 320, 10, '#c8a060')}
    ${R(x - 150, y - 330, 150, 160, '#d8e4e8', 'opacity=".55" rx="6"')}${R(x - 150, y - 330, 150, 160, 'none', 'stroke="#5a4030" stroke-width="8" rx="6"')}
    ${[0, 1, 2].map((k) => `<circle cx="${x - 120 + k * 45}" cy="${y - 200}" r="16" fill="${['#f2e2b0', '#e8a040', '#7ab04a'][k]}"/>`).join('')}
    ${R(x + 30, y - 200, 120, 34, '#3a3a3a')}<circle cx="${x + 90}" cy="${y - 196}" r="34" fill="#e86a2a" opacity=".5" filter="url(#b3)"/>
    <path d="M${x + 10},${y - 220} q80,50 160,0 Z" fill="#2a2a2a"/><path d="M${x + 30},${y - 222} q60,-12 120,0" stroke="#e8a050" stroke-width="12" fill="none"/>
    ${R(x + 160, y - 232, 70, 10, '#5a3a20')}
    ${[[x - 150, y - 20], [x + 150, y - 20]].map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="34" fill="#1a1410"/><circle cx="${cx}" cy="${cy}" r="12" fill="#6a6a6a"/>`).join('')}
    <g opacity=".45" filter="url(#b3)"><path d="M${x + 60},${y - 240} q-30,-60 10,-120 q30,-50 -10,-110" stroke="#f2f2f2" stroke-width="26" fill="none"/><path d="M${x + 120},${y - 240} q30,-60 -10,-120" stroke="#f2f2f2" stroke-width="20" fill="none"/></g>`;
}
function noodleStreet({ time = 'day' } = {}) { // a 1940s Bangkok street of shophouses with a noodle cart in front
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3a3058'], [0.6, '#c87a6a'], [1, '#f2b880']] : [[0, '#9cc4dc'], [1, '#f2ecdc']])}${FULL('url(#sky)')}
    <g filter="url(#b3)" opacity=".8">${blobs(391, 14, [-96, 2016], [300, 380], [50, 90], dusk ? '#3a3a4a' : '#7a9a7a')}</g>`;
  const walls = ['#e8d8a8', '#d8b890', '#e8c8a0', '#c8d0b0', '#e0c098'];
  const shutters = ['#3a6a5a', '#6a3a2a', '#2a4a6a', '#5a4a2a', '#3a5a3a'];
  const signs = ['', 'ร้านข้าว', '', 'ก๋วยเตี๋ยว', ''];
  const mid = `${FONT()}${walls.map((c, i) => shophouse(-96 + i * 430, 760, 420, c, shutters[i], signs[i])).join('')}
    ${dusk ? [260, 690, 1120, 1550].map((x) => `<circle cx="${x}" cy="380" r="9" fill="#ffd890"/>`).join('') : ''}
    ${R(-96, 760, LW, 440, dusk ? '#4a4038' : '#9a8a74')}${R(-96, 760, LW, 26, dusk ? '#6a5a4a' : '#bcae94')}
    <path d="M-96,980 L2016,980" stroke="${dusk ? '#5a5048' : '#a89a84'}" stroke-width="6" stroke-dasharray="60 50"/>`;
  const cart = noodleCart(1460, 1100);
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.65, svg: mid }, { id: 'cart', depth: 0.85, svg: cart }, 'ACTORS'],
    tint: dusk ? { color: '#3a2a4a', op: 0.12 } : { color: '#f2dcb8', op: 0.06 },
    lights: [{ x: 1500, y: 860, r: 420, color: '#ff9a4a', op: dusk ? 0.3 : 0.12, flicker: 0.2 }, { x: 300, y: 150, r: 1000, color: dusk ? '#ffb080' : '#fff2d0', op: 0.22 }],
    fx: { dust: 18 }, shadows: true,
  };
}
function padthaiTable() { // close on a plate of pad thai with lime, sprouts, chives and the four-jar condiment set
  const far = `${grad('wall', [[0, '#5a3a2a'], [1, '#3a2418']])}${FULL('url(#wall)')}<g filter="url(#b6)">${[300, 960, 1620].map((x) => `<circle cx="${x}" cy="260" r="60" fill="#ffc870" opacity=".55"/>`).join('')}</g>`;
  const noodles = Array.from({ length: 34 }, (_, i) => { const a = i * 0.55, r = 40 + (i * 37) % 200; return `<path d="M${960 + Math.cos(a) * r * 1.4},${780 + Math.sin(a) * r * 0.5} q${60 - (i % 5) * 30},${-30 + (i % 3) * 25} ${120 - (i % 4) * 50},${10 - (i % 3) * 12}" stroke="${i % 3 ? '#e8a85a' : '#d89040'}" stroke-width="16" stroke-linecap="round" fill="none"/>`; }).join('');
  const plate = `${grad('tb', [[0, '#8a5a3a'], [1, '#5a3a24']])}${R(-96, 560, LW, 640, 'url(#tb)')}${Array.from({ length: 8 }, (_, i) => R(-96, 600 + i * 80, LW, 3, '#000', 'opacity=".12"')).join('')}
    <ellipse cx="960" cy="800" rx="470" ry="190" fill="#000" opacity=".25"/><ellipse cx="960" cy="780" rx="460" ry="180" fill="#f4f0e8"/><ellipse cx="960" cy="780" rx="400" ry="150" fill="none" stroke="#4a7ab0" stroke-width="6"/>
    <ellipse cx="960" cy="770" rx="330" ry="120" fill="#d8904a"/>${noodles}
    ${[[800, 720], [1010, 700], [1120, 790], [880, 820], [1220, 730]].map(([x, y]) => `<path d="M${x},${y} q30,-34 60,0 q-10,16 -30,14" stroke="#f07a5a" stroke-width="16" fill="none" stroke-linecap="round"/>`).join('')}
    ${Array.from({ length: 22 }, (_, i) => `<circle cx="${780 + (i * 73) % 400}" cy="${710 + (i * 41) % 110}" r="7" fill="#c8a070"/>`).join('')}
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${740 + i * 46},${690 + (i % 3) * 30} l30,-8" stroke="#3a8a3a" stroke-width="7" stroke-linecap="round"/>`).join('')}
    <path d="M1290,760 a70,70 0 0,1 140,0 Z" fill="#7ac040"/><path d="M1300,760 a60,60 0 0,1 120,0" fill="#d8ec98"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${530 + i * 12},${740 + (i % 3) * 14} q20,40 50,52" stroke="#f2f2e0" stroke-width="9" stroke-linecap="round" fill="none"/>`).join('')}`;
  const jars = `${['#c0332a', '#f2f0e0', '#d87a2a', '#e8d8c0'].map((c, i) => `${R(140 + i * 90, 470, 70, 110, '#e8f0f4', 'opacity=".7" rx="10"')}${R(146 + i * 90, 510, 58, 64, c, 'rx="6"')}`).join('')}${R(120, 576, 380, 18, '#8a6a4a', 'rx="6"')}`;
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'plate', depth: 0.6, svg: plate }, { id: 'jars', depth: 0.75, svg: jars }, 'ACTORS'],
    tint: { color: '#f2c890', op: 0.06 }, lights: [{ x: 960, y: 600, r: 800, color: '#ffd8a0', op: 0.25 }], fx: { dust: 10, bokeh: 8 }, shadows: false,
  };
}
function thaiRestaurant() { // a Thai restaurant abroad: snowy street outside, warm lamps inside
  const far = `${grad('sky', [[0, '#2a3a5a'], [1, '#6a7a9a']])}${FULL('url(#sky)')}
    ${[[-60, 240, 260], [240, 160, 220], [500, 280, 200], [1400, 200, 260], [1700, 140, 300]].map(([x, y, w]) => `${R(x, y, w, 900, '#2a3048')}${Array.from({ length: 18 }, (_, k) => R(x + 20 + (k % 3) * (w / 3), y + 30 + Math.floor(k / 3) * 70, 30, 34, '#ffd890', 'opacity=".55"')).join('')}`).join('')}
    ${Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 197) % 1900}" cy="${(i * 113) % 640}" r="${3 + (i % 3)}" fill="#fff" opacity=".7"/>`).join('')}`;
  const room = `${FONT()}
    <path d="M-96,-100 H2016 V700 H-96 Z M200,120 H1720 V620 H200 Z" fill="#7a2e24" fill-rule="evenodd"/>${R(190, 110, 1540, 520, 'none', 'stroke="#3a1e14" stroke-width="20"')}${R(950, 110, 20, 520, '#3a1e14')}
    ${R(-96, 700, LW, 500, '#5a3a28')}${R(-96, 690, LW, 20, '#c8a060')}
    ${[[-60, 'Pad Thai'], [1780, 'ผัดไทย']].map(([x, t]) => `${R(x, 180, 190, 300, '#f2e2b8', 'rx="10"')}${T(x + 95, 260, 36, '#7a2e24', t, 'text-anchor="middle"')}${[310, 350, 390, 430].map((y) => R(x + 30, y, 130, 8, '#7a2e24', 'opacity=".35"')).join('')}`).join('')}
    ${[460, 1460].map((x) => `<path d="M${x},0 v60" stroke="#2a1a10" stroke-width="4"/><path d="M${x - 60},120 Q${x},40 ${x + 60},120 Z" fill="#d8a040"/>`).join('')}`;
  const tables = `${[[420, 960], [1500, 960]].map(([x, y]) => `${R(x - 220, y, 440, 26, '#3a2418', 'rx="8"')}${R(x - 200, y + 26, 22, 200, '#2a1a10')}${R(x + 178, y + 26, 22, 200, '#2a1a10')}<ellipse cx="${x}" cy="${y - 4}" rx="90" ry="20" fill="#f4f0e8"/><ellipse cx="${x}" cy="${y - 10}" rx="60" ry="12" fill="#d8904a"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'room', depth: 0.6, svg: room }, 'ACTORS', { id: 'tables', depth: 0.9, svg: tables }],
    tint: { color: '#f2b880', op: 0.05 }, lights: [{ x: 460, y: 120, r: 600, color: '#ffc070', op: 0.3 }, { x: 1460, y: 120, r: 600, color: '#ffc070', op: 0.3 }], fx: { bokeh: 10 }, shadows: true,
  };
}

// ---- EP18 old hospital kit ----
function hospExt({ time = 'night' } = {}) { // an old five-storey hospital wing; the 4th floor is dark
  const dawn = time === 'dawn';
  const far = `${grad('sky', dawn ? [[0, '#3a4a6a'], [0.6, '#c89a8a'], [1, '#f2d0a0']] : [[0, '#03050a'], [1, '#121a28']])}${FULL('url(#sky)')}
    ${dawn ? '' : '<circle cx="1640" cy="140" r="40" fill="#e8ecf2" opacity=".85"/>'}<g filter="url(#b3)">${blobs(401, 16, [-96, 2016], [620, 720], [60, 120], dawn ? '#3a4a3a' : '#070a0e')}</g>`;
  let win = '';
  for (let f = 0; f < 5; f++) for (let c = 0; c < 9; c++) {
    const floor = 5 - f, x = 520 + c * 100, y = 160 + f * 120;
    const lit = floor === 4 ? c === 6 : dawn ? (c + f) % 3 === 0 : (c * 7 + f * 3) % 5 < 3;
    win += R(x, y, 60, 70, lit ? (floor === 4 ? '#c8e8d8' : '#ffe8a8') : (dawn ? '#5a6070' : '#0a0e16'), lit ? `opacity="${floor === 4 ? 0.9 : 0.85}"` : '');
  }
  const bld = `${FONT()}${R(480, 120, 940, 640, dawn ? '#b8b0a0' : '#2a2c30')}${R(470, 100, 960, 30, dawn ? '#8a8478' : '#1a1c20')}${win}
    ${[0, 1, 2, 3, 4].map((f) => R(480, 240 + f * 120, 940, 8, '#000', 'opacity=".25"')).join('')}
    ${R(820, 640, 260, 120, dawn ? '#5a5a54' : '#0c0e12')}${R(780, 610, 340, 30, dawn ? '#8a8478' : '#1a1c20')}
    ${R(840, 40, 220, 60, dawn ? '#e8e4dc' : '#1a1c20', 'rx="8"')}${T(950, 84, 36, dawn ? '#a02a2a' : '#c84a4a', 'โรงพยาบาล', 'text-anchor="middle"')}
    ${R(1450, 380, 70, 70, '#c84a4a', 'rx="6"')}${R(1475, 390, 20, 50, '#f2f2f2')}${R(1460, 405, 50, 20, '#f2f2f2')}
    ${R(-96, 760, LW, 440, dawn ? '#6a6a62' : '#0c0e10')}<path d="M300,1190 L860,760 L1060,760 L1620,1190 Z" fill="${dawn ? '#8a867c' : '#16181c'}"/>
    ${[200, 1720].map((x) => `${R(x, 520, 14, 260, '#1a1a1a')}<circle cx="${x + 7}" cy="520" r="18" fill="${dawn ? '#8a8a7a' : '#ffe8b0'}"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.25, svg: far }, { id: 'bld', depth: 0.65, svg: bld }, 'ACTORS'],
    tint: dawn ? { color: '#4a3a5a', op: 0.12 } : { color: '#0a1428', op: 0.3 },
    lights: dawn ? [{ x: 1700, y: 300, r: 1000, color: '#ffc8a0', op: 0.25 }] : [{ id: 'lamp', x: 207, y: 520, r: 300, color: '#ffe0a0', op: 0.25 }, { id: 'lamp', x: 1727, y: 520, r: 300, color: '#ffe0a0', op: 0.25, flicker: 0.3 }, { x: 1150, y: 320, r: 200, color: '#c8ffe8', op: 0.2, flicker: 0.5 }],
    fx: { dust: 10, fog: dawn ? 0.1 : 0.2 }, shadows: true,
  };
}
function nurseStation({ dark = false, call = false } = {}) { // the night nurses' counter: call-light board, clock, phone
  const back = `${FONT()}${R(-96, -54, LW, 1250, dark ? '#5a6a64' : '#a8c0b4')}${Array.from({ length: 22 }, (_, i) => R(-96, 300 + i * 40, LW, 2, '#000', 'opacity=".08"')).join('')}
    ${R(-96, 760, LW, 440, dark ? '#3a403e' : '#7a8a84')}
    ${R(260, 140, 600, 300, '#2a2e30', 'rx="10"')}${T(560, 196, 34, '#e8e8e8', 'ไฟเรียกพยาบาล', 'text-anchor="middle"')}
    ${[401, 402, 403, 404, 405, 406, 407, 408, 409, 410, 411, 412].map((n, i) => { const x = 300 + (i % 6) * 92, y = 240 + Math.floor(i / 6) * 90, on = call && n === 412;
      return `${R(x, y, 74, 64, on ? '#ff4a3a' : '#4a4e50', 'rx="6"')}${T(x + 37, y + 44, 26, on ? '#fff' : '#9a9ea0', n, 'text-anchor="middle"')}`; }).join('')}
    <circle cx="1300" cy="250" r="100" fill="#f2f2ee" stroke="#2a2a2a" stroke-width="12"/><path d="M1300,250 L1300,175 M1300,250 L1300,330" stroke="#2a2a2a" stroke-width="12" stroke-linecap="round"/>
    ${R(1500, 160, 260, 340, '#e8e4d8', 'rx="6"')}${[220, 270, 320, 370, 420].map((y) => R(1530, y, 200, 10, '#5a5a5a', 'opacity=".35"')).join('')}`;
  const desk = `${R(-96, 860, LW, 340, dark ? '#6a6058' : '#c8bca8')}${R(-96, 840, LW, 30, dark ? '#8a8078' : '#e8dcc8')}
    ${R(1300, 790, 160, 60, '#2a2a2a', 'rx="10"')}<path d="M1310,790 q70,-60 140,0" stroke="#2a2a2a" stroke-width="18" fill="none"/>${R(500, 800, 200, 40, '#f2efe6')}`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS', { id: 'desk', depth: 0.9, svg: desk }],
    tint: dark ? { color: '#0a1428', op: 0.5 } : { color: '#102028', op: 0.25 },
    lights: [{ id: 'lamp', x: 960, y: 60, r: 900, color: '#e8fff0', op: dark ? 0.08 : 0.16, flicker: dark ? 0.4 : 0.05 }, ...(call ? [{ x: 830, y: 360, r: 200, color: '#ff3a2a', op: 0.4, flicker: 0.3 }] : [])],
    fx: { dust: 12, fog: dark ? 0.15 : 0 }, shadows: true,
  };
}
function wardHall({ mode = 'lit' } = {}) { // a long hospital corridor with a gurney and room signs; 'dark' or 'red' (exit-sign glow)
  const dark = mode !== 'lit', red = mode === 'red';
  let doors = '';
  for (let k = 0; k < 5; k++) { const t = k / 5, xl = 60 + t * 640, xr = 1860 - t * 640, h = 620 * (1 - t * 0.75), top = 200 + t * 280, w = 110 * (1 - t * 0.7);
    doors += `<path d="M${xl},${top} L${xl + w},${top + 20 * (1 - t)} L${xl + w},${top + h - 20 * (1 - t)} L${xl},${top + h} Z" fill="#5a7a8a"/><path d="M${xr},${top} L${xr - w},${top + 20 * (1 - t)} L${xr - w},${top + h - 20 * (1 - t)} L${xr},${top + h} Z" fill="#5a7a8a"/>`; }
  const back = `${R(-96, -54, LW, 1250, '#9ab0a8')}
    <path d="M-96,-54 L800,420 L1120,420 L2016,-54 Z" fill="#e0e6e0"/>
    <path d="M-96,1190 L800,640 L1120,640 L2016,1190 Z" fill="#8a9a96"/><path d="M-96,1190 L800,640 L1120,640 L2016,1190" stroke="#f2f2ee" stroke-width="3" opacity=".2" fill="none"/>
    <path d="M-96,-54 L800,420 L800,640 L-96,1190 Z" fill="#b8ccc4"/><path d="M2016,-54 L1120,420 L1120,640 L2016,1190 Z" fill="#b0c4bc"/>
    <path d="M-96,820 L800,600 M2016,820 L1120,600" stroke="#5a8a7a" stroke-width="16" opacity=".7"/>
    ${R(800, 420, 320, 220, dark ? '#05060a' : '#2a3438')}${R(910, 470, 100, 40, red ? '#ff3a2a' : '#3aaa5a', 'rx="4"')}
    ${doors}
    ${[0, 1, 2, 3].map((k) => { const t = k / 4, y = -20 + t * 400, w = 200 * (1 - t * 0.8); return R(960 - w / 2, y, w, 18 * (1 - t * 0.6), dark && k !== 1 ? '#6a7078' : '#f4fff6', 'rx="6"'); }).join('')}
    ${R(1300, 700, 300, 60, '#e8eeee', 'rx="8"')}${R(1310, 760, 10, 120, '#6a6a6a')}${R(1580, 760, 10, 120, '#6a6a6a')}<circle cx="1315" cy="890" r="14" fill="#2a2a2a"/><circle cx="1585" cy="890" r="14" fill="#2a2a2a"/>`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: red ? { color: '#3a0a0a', op: 0.55 } : dark ? { color: '#0c1228', op: 0.6 } : { color: '#1e2a36', op: 0.3 },
    lights: red ? [{ x: 960, y: 490, r: 500, color: '#ff3a2a', op: 0.35, flicker: 0.2 }] : dark ? [{ id: 'lamp', x: 960, y: 80, r: 500, color: '#e8fff0', op: 0.18, flicker: 0.45 }] : [{ id: 'lamp', x: 960, y: 100, r: 1000, color: '#f0fff4', op: 0.14, flicker: 0.05 }],
    fx: { dust: 20, fog: dark ? 0.2 : 0 }, shadows: true,
  };
}
function liftDoor({ floor = 'G', open = false } = {}) { // old elevator doors with a dial indicator above
  const back = `${FONT()}${R(-96, -54, LW, 1250, '#a8b8b0')}${R(-96, 860, LW, 340, '#6a7672')}
    ${R(560, 120, 800, 760, '#5a5e60')}${R(600, 260, 720, 620, open ? '#0a0c0e' : '#9aa4a8')}
    ${open ? `${R(600, 260, 90, 620, '#8a949a')}${R(1230, 260, 90, 620, '#8a949a')}${R(690, 860, 540, 20, '#3a3a3a')}` : `<path d="M960,260 V880" stroke="#5a6266" stroke-width="8"/>${R(600, 260, 720, 620, 'none', 'stroke="#6a7276" stroke-width="10"')}`}
    <path d="M800,220 a160,160 0 0,1 320,0" fill="#2a2a2a"/>${T(960, 206, 44, floor === '4' ? '#ff5a4a' : '#ffd890', floor, 'text-anchor="middle"')}
    ${['G', '1', '2', '3', '4', '5'].map((f, i) => { const a = Math.PI + (i / 5) * Math.PI; return `<circle cx="${960 + Math.cos(a) * 130}" cy="${220 + Math.sin(a) * 130}" r="6" fill="${f === floor ? '#ffd890' : '#6a6a6a'}"/>`; }).join('')}
    ${R(1420, 480, 80, 160, '#c8ccc8', 'rx="8"')}<circle cx="1460" cy="530" r="20" fill="#e8e4d8"/><circle cx="1460" cy="590" r="20" fill="#e8e4d8"/>
    ${R(220, 300, 220, 120, '#f2efe6', 'rx="6"')}${T(330, 375, 50, '#2a2a2a', 'ชั้น ' + (floor === 'G' ? 'G' : floor), 'text-anchor="middle"')}`;
  return {
    layers: [{ id: 'back', depth: 0.65, svg: back }, 'ACTORS'],
    tint: floor === '4' ? { color: '#0a1428', op: 0.55 } : { color: '#102028', op: 0.3 },
    lights: [{ id: 'lamp', x: 960, y: 40, r: 800, color: '#e8fff0', op: 0.15, flicker: floor === '4' ? 0.45 : 0.08 }, { x: 960, y: 200, r: 200, color: floor === '4' ? '#ff5a4a' : '#ffd890', op: 0.3 }],
    fx: { dust: 14, fog: floor === '4' ? 0.2 : 0 }, shadows: true,
  };
}
function liftPanel({ lit = '' } = {}) { // close on the brass button panel; the 4 button is covered with tape
  const btn = (f, x, y) => { const on = lit === f; return `<circle cx="${x}" cy="${y}" r="62" fill="#8a7a4a"/><circle cx="${x}" cy="${y}" r="50" fill="${on ? '#ffe8a0' : '#e8e4d8'}"/>${T(x, y + 20, 56, on ? '#a0402a' : '#3a3a3a', f, 'text-anchor="middle"')}${f === '4' ? `<path d="M${x - 80},${y - 40} L${x + 80},${y + 40}" stroke="#d8d0a8" stroke-width="40" opacity="${on ? 0.4 : 0.95}"/>` : ''}`; };
  const back = `${FONT()}${R(-96, -54, LW, 1250, '#6a7072')}${Array.from({ length: 12 }, (_, i) => R(-96 + i * 180, -54, 4, 1250, '#000', 'opacity=".12"')).join('')}
    ${R(640, 60, 640, 960, '#c8a860', 'rx="20"')}${R(670, 90, 580, 900, '#b8984e', 'rx="14"')}
    ${[['5', 820, 220], ['4', 1100, 220], ['3', 820, 440], ['2', 1100, 440], ['1', 820, 660], ['G', 1100, 660]].map(([f, x, y]) => btn(f, x, y)).join('')}
    ${R(760, 830, 400, 90, '#3a3a3a', 'rx="10"')}${T(960, 890, 40, '#e8e4d8', '◀ ▶', 'text-anchor="middle"')}`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS'],
    tint: { color: '#102028', op: 0.3 },
    lights: [{ id: 'lamp', x: 960, y: 0, r: 900, color: '#e8fff0', op: 0.15, flicker: 0.2 }, ...(lit ? [{ x: lit === '4' ? 1100 : 820, y: lit === '4' ? 220 : 660, r: 180, color: '#ffe8a0', op: 0.4 }] : [])],
    fx: { dust: 10 }, shadows: false,
  };
}
function wardRoom({ dark = false, shadow = false } = {}) { // a six-bed ward with curtains; the last curtain drawn
  const back = `${R(-96, -54, LW, 1250, dark ? '#4a5a56' : '#b8ccc4')}${R(-96, 780, LW, 420, dark ? '#3a4442' : '#8a9a96')}
    ${R(760, 120, 400, 300, dark ? '#0a1020' : '#4a6a8a')}${R(760, 120, 400, 300, 'none', 'stroke="#e8eeec" stroke-width="18"')}<path d="M960,120 V420" stroke="#e8eeec" stroke-width="12"/>
    ${[160, 560, 1360].map((x) => `${R(x - 20, 500, 40, 140, '#d8dcdc')}${R(x - 150, 620, 300, 90, '#e8eeee', 'rx="12"')}${R(x - 150, 600, 90, 40, '#f8f8f4', 'rx="14"')}${R(x - 140, 710, 10, 120, '#8a8a8a')}${R(x + 130, 710, 10, 120, '#8a8a8a')}`).join('')}
    <path d="M1540,180 H2016" stroke="#9aa0a0" stroke-width="8"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${1560 + i * 56},186 q28,300 0,640 h56 q-28,-340 0,-640 Z" fill="${dark ? '#7a9a92' : '#a8d0c4'}" opacity=".96"/>`).join('')}
    ${shadow ? `<g opacity=".85" filter="url(#b3)"><ellipse cx="1760" cy="520" rx="70" ry="80" fill="#0a0e10"/><path d="M1670,820 L1690,600 Q1760,560 1830,600 L1850,820 Z" fill="#0a0e10"/></g>` : ''}`;
  return {
    layers: [{ id: 'back', depth: 0.65, svg: back }, 'ACTORS'],
    tint: dark ? { color: '#0a1428', op: 0.55 } : { color: '#102028', op: 0.2 },
    lights: dark ? [{ x: 960, y: 260, r: 600, color: '#a8c0e8', op: 0.18 }, { x: 1760, y: 500, r: 300, color: '#c8ffe8', op: 0.15, flicker: 0.4 }] : [{ id: 'lamp', x: 960, y: 60, r: 1000, color: '#f0fff4', op: 0.16 }],
    fx: { dust: 12, fog: dark ? 0.18 : 0 }, shadows: true,
  };
}

// ---- EP20 Mekong naga fireball kit ----
function nagaStatue(x, y, s, color, crest) { // a rearing naga balustrade head seen from the side, facing right; y = base
  const body = 'M-220,0 C-140,-10 -70,-50 -70,-150 C-70,-250 20,-270 30,-360';
  const spikes = Array.from({ length: 7 }, (_, i) => { const t = i / 6, bx = -66 + t * 70, by = -170 - t * 220; return `<path d="M${bx - 24},${by + 14} L${bx - 70},${by - 36} L${bx},${by - 10} Z" fill="${crest}"/>`; }).join('');
  return `<g transform="translate(${x},${y}) scale(${s})">${spikes}
    <path d="${body}" stroke="${color}" stroke-width="86" fill="none" stroke-linecap="round"/><path d="${body}" stroke="#fff" stroke-opacity=".22" stroke-width="26" fill="none" stroke-linecap="round" transform="translate(16,4)"/>
    ${Array.from({ length: 9 }, (_, i) => `<circle cx="${-190 + i * 24 + (i > 4 ? -i * 12 : 0)}" cy="${-8 - i * 38}" r="7" fill="${crest}" opacity=".5"/>`).join('')}
    <path d="M-20,-400 C10,-450 110,-450 170,-410 C190,-396 186,-378 160,-374 L60,-360 C20,-356 -10,-370 -20,-400 Z" fill="${color}"/>
    <path d="M60,-362 L168,-372 C160,-350 120,-336 70,-340 Z" fill="${crest}"/>
    <circle cx="70" cy="-410" r="14" fill="#fff"/><circle cx="74" cy="-410" r="7" fill="#1a1414"/>
    <path d="M-10,-430 C20,-500 60,-500 70,-450" stroke="${crest}" stroke-width="14" fill="none" stroke-linecap="round"/>
    ${R(-260, 0, 400, 34, '#5a4a3a')}</g>`;
}
function mekong({ time = 'night', balls = 0, crowd = true } = {}) { // the Mekong at Nong Khai on the last night of Buddhist Lent
  const dusk = time === 'dusk', day = time === 'day';
  const far = `${grad('sky', day ? [[0, '#8ab8d8'], [1, '#f2ecdc']] : dusk ? [[0, '#2a2a4a'], [0.6, '#b8708a'], [1, '#f2a870']] : [[0, '#02040a'], [1, '#101a2e']])}${FULL('url(#sky)')}
    ${day || dusk ? '' : '<circle cx="1480" cy="170" r="60" fill="#f4f0e0"/><circle cx="1480" cy="170" r="120" fill="#f4f0e0" opacity=".12"/>'}
    <g filter="url(#b3)">${ridge(201, 470, 60, day ? '#6a8a6a' : dusk ? '#3a3448' : '#060a12')}</g>
    ${day ? '' : [300, 520, 860, 1240, 1660].map((x) => `<circle cx="${x}" cy="${488 + (x % 7)}" r="4" fill="#ffd890" opacity=".8"/>`).join('')}`;
  const water = `${grad('mk', day ? [[0, '#a8906a'], [1, '#7a6a4a']] : dusk ? [[0, '#8a6a7a'], [1, '#3a2e3e']] : [[0, '#1e2e48'], [1, '#0a1020']])}${R(-96, 500, LW, 700, 'url(#mk)')}
    ${day || dusk ? '' : '<path d="M1480,520 L1480,760" stroke="#f4f0e0" stroke-width="40" opacity=".18" stroke-dasharray="14 18"/>'}
    ${Array.from({ length: 18 }, (_, i) => `<path d="M${-60 + (i % 9) * 240},${560 + Math.floor(i / 9) * 110} q40,-10 80,0" stroke="${day ? '#d8c8a8' : '#4a5a7a'}" stroke-width="4" fill="none" opacity=".5"/>`).join('')}
    ${Array.from({ length: balls }, (_, i) => { const x = 260 + ((i * 337) % 1400), y = 470 - ((i * 113) % 300); return `<circle cx="${x}" cy="${y}" r="60" fill="#ff7a4a" opacity=".45" filter="url(#b6)"/><circle cx="${x}" cy="${y}" r="22" fill="#ffd8b0"/><path d="M${x},${y + 20} L${x},${y + 140}" stroke="#ff7a4a" stroke-width="6" opacity=".25"/>`; }).join('')}`;
  const bank = `${R(-96, 820, LW, 380, day ? '#b8ac94' : '#2a2620')}${R(-96, 800, LW, 30, day ? '#d8ccb0' : '#3a342c')}
    ${Array.from({ length: 30 }, (_, i) => R(-96 + i * 72, 740, 10, 64, day ? '#e8e0c8' : '#4a443a')).join('')}${R(-96, 734, LW, 14, day ? '#e8e0c8' : '#4a443a')}
    ${nagaStatue(240, 820, 1.0, day ? '#e0b040' : '#a8883a', day ? '#2a8a5a' : '#2a5a4a')}`;
  const front = crowd ? `${Array.from({ length: 22 }, (_, i) => { const x = -60 + i * 96 + (i % 3) * 14, y = 1110 + (i % 2) * 30; return `<circle cx="${x}" cy="${y - 70}" r="44" fill="${day ? '#3a3430' : '#0a0a0e'}"/><path d="M${x - 70},${y + 120} Q${x},${y - 40} ${x + 70},${y + 120} Z" fill="${day ? '#3a3430' : '#0a0a0e'}"/>`; }).join('')}` : '';
  const lights = balls ? Array.from({ length: Math.min(balls, 4) }, (_, i) => ({ x: 260 + ((i * 337) % 1400), y: 470 - ((i * 113) % 300), r: 220, color: '#ff8a4a', op: 0.35, flicker: 0.3 })) : [];
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'water', depth: 0.45, svg: water }, { id: 'bank', depth: 0.75, svg: bank }, 'ACTORS', ...(crowd ? [{ id: 'crowd', depth: 0.95, svg: front }] : [])],
    tint: day ? { color: '#f0dcc0', op: 0.05 } : dusk ? { color: '#3a2a4a', op: 0.12 } : { color: '#0a1428', op: 0.12 },
    lights: [...lights, ...(day ? [{ x: 1500, y: 200, r: 1000, color: '#fff2d0', op: 0.22 }] : dusk ? [{ x: 1500, y: 420, r: 900, color: '#ffb080', op: 0.25 }] : [{ x: 1480, y: 170, r: 900, color: '#e8ecf8', op: 0.25 }, { x: 960, y: 900, r: 900, color: '#ffc070', op: 0.12 }])],
    fx: { dust: 12, fog: day ? 0 : 0.12, bokeh: dusk || !day ? 8 : 0 }, shadows: true,
  };
}

// ---- EP21 Si Thep kit ----
function lateriteBase(x, y, w, h, c1, c2, figures = true) { // the stepped laterite base of a Dvaravati stupa with stucco figures in niches; y = ground
  let t = '';
  for (let k = 0; k < 4; k++) { const ww = w * (1 - k * 0.16), hh = h / 4, yy = y - (k + 1) * hh;
    t += `${R(x - ww / 2, yy, ww, hh, k % 2 ? c2 : c1)}${Array.from({ length: Math.floor(ww / 44) }, (_, i) => R(x - ww / 2 + i * 44 + (k % 2) * 22, yy + 4, 2, hh - 8, '#000', 'opacity=".12"')).join('')}`;
    if (figures && k === 1) t += Array.from({ length: Math.floor(ww / 120) }, (_, i) => { const fx = x - ww / 2 + 50 + i * 120; return `${R(fx, yy + 10, 60, hh - 20, '#000', 'opacity=".22"')}<circle cx="${fx + 30}" cy="${yy + 30}" r="12" fill="#c8b8a0" opacity=".8"/><path d="M${fx + 14},${yy + hh - 12} Q${fx + 30},${yy + 36} ${fx + 46},${yy + hh - 12} Z" fill="#c8b8a0" opacity=".8"/>`; }).join('');
  }
  return t;
}
function khmerPrang(x, y, h, c, d) { // a Khmer-style laterite/brick prang tower; y = ground
  const w = h * 0.36;
  return `${R(x - w * 0.7, y - h * 0.16, w * 1.4, h * 0.16, d)}${R(x - w / 2, y - h * 0.62, w, h * 0.46, c)}${R(x - w * 0.18, y - h * 0.5, w * 0.36, h * 0.34, '#1a1410', 'opacity=".75"')}
    ${[0, 1, 2, 3].map((k) => { const ww = w * (0.92 - k * 0.18), yy = y - h * 0.62 - (k + 1) * h * 0.08; return `<path d="M${x - ww / 2},${yy + h * 0.08} L${x - ww / 2 + 8},${yy} L${x + ww / 2 - 8},${yy} L${x + ww / 2},${yy + h * 0.08} Z" fill="${k % 2 ? d : c}"/>`; }).join('')}
    <path d="M${x - w * 0.2},${y - h * 0.94} Q${x},${y - h * 1.06} ${x + w * 0.2},${y - h * 0.94} Z" fill="${d}"/>`;
}
function siThep({ mode = 'ruin' } = {}) { // 'ruin' Khao Klang Nai, 'prang' Prang Si Thep, 'moat' the round inner moat, 'past' the living town, 'dusk' ruin at dusk
  const dusk = mode === 'dusk', past = mode === 'past';
  const far = `${grad('sky', dusk ? [[0, '#3a3058'], [0.6, '#d08a6a'], [1, '#f2c090']] : [[0, '#8ab8d8'], [1, '#f2ecdc']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${ridge(211, 470, 90, dusk ? '#5a4a6a' : '#8aa8a0')}</g>${blobs(212, 20, [-96, 2016], [470, 560], [40, 90], dusk ? '#3a4a3a' : '#5a8a50')}`;
  let mid = '';
  if (mode === 'ruin' || dusk) mid = `${grad('gr', dusk ? [[0, '#6a6a40'], [1, '#3a4024']] : [[0, '#9ab868'], [1, '#6a9048']])}${R(-96, 760, LW, 440, 'url(#gr)')}
    ${lateriteBase(960, 780, 1000, 300, dusk ? '#8a5a3a' : '#a8683e', dusk ? '#7a4a30' : '#94583a')}${R(770, 380, 380, 100, dusk ? '#7a4a30' : '#9a5e3a')}
    ${[[200, 760], [1720, 760]].map(([x, yy]) => `${R(x - 14, yy - 260, 28, 260, '#5a4030')}<circle cx="${x}" cy="${yy - 300}" r="130" fill="${dusk ? '#2a3a24' : '#4a7a3a'}"/><circle cx="${x - 70}" cy="${yy - 250}" r="90" fill="${dusk ? '#2a3a24' : '#5a8a44'}"/>`).join('')}`;
  if (mode === 'prang') mid = `${grad('gr', [[0, '#9ab868'], [1, '#6a9048']])}${R(-96, 760, LW, 440, 'url(#gr)')}${R(500, 740, 920, 40, '#a89880')}
    ${khmerPrang(960, 760, 560, '#b07048', '#8a5236')}${khmerPrang(1400, 760, 300, '#a86a44', '#7a4a30')}${lateriteBase(560, 780, 300, 90, '#a8683e', '#94583a', false)}`;
  if (mode === 'moat') mid = `${grad('gr', [[0, '#9ab868'], [1, '#6a9048']])}${R(-96, 520, LW, 680, 'url(#gr)')}
    <path d="M-96,760 Q960,560 2016,760 L2016,900 Q960,700 -96,900 Z" fill="#6a9ab0"/><path d="M-96,760 Q960,560 2016,760" stroke="#c8e0e8" stroke-width="5" opacity=".5" fill="none"/>
    <path d="M-96,720 Q960,520 2016,720 L2016,760 Q960,560 -96,760 Z" fill="#8a7a50"/>${blobs(213, 26, [-96, 2016], [600, 700], [20, 50], '#4a7a3a')}`;
  if (past) mid = `${grad('gr', [[0, '#c8b080'], [1, '#a89060']])}${R(-96, 760, LW, 440, 'url(#gr)')}
    ${lateriteBase(1300, 700, 560, 200, '#c08a5a', '#b07a4e', true)}<path d="M1300,300 C1240,360 1200,420 1200,500 L1400,500 C1400,420 1360,360 1300,300 Z" fill="#e8d8b0"/>${R(1290, 220, 20, 90, '#d9a531')}
    ${[200, 560].map((x) => `${R(x, 520, 260, 190, '#a8784a')}<path d="M${x - 30},530 L${x + 130},400 L${x + 290},530 Z" fill="#6a4a2a"/>${R(x + 20, 710, 14, 60, '#5a3a20')}${R(x + 226, 710, 14, 60, '#5a3a20')}`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.7, svg: mid }, 'ACTORS'],
    tint: dusk ? { color: '#3a2a4a', op: 0.12 } : past ? { color: '#f2c890', op: 0.1 } : { color: '#f0e8d8', op: 0.05 },
    lights: [{ x: 1600, y: 200, r: 1000, color: dusk ? '#ffb080' : '#fff6e0', op: 0.25 }], fx: { dust: 15 }, shadows: true,
  };
}
function suryaRoom() { // a museum gallery: a stone Surya statue with a tall cylindrical hat on a pedestal, spotlit
  const back = `${R(-96, -54, LW, 1250, '#2a2624')}${R(-96, 820, LW, 380, '#3a3430')}${R(-96, 800, LW, 24, '#4a423c')}
    <ellipse cx="960" cy="200" rx="420" ry="120" fill="#fff2d8" opacity=".08"/>
    ${R(800, 640, 320, 180, '#d8d0c4')}${R(780, 620, 360, 30, '#e8e0d4')}
    <g fill="#8a8478"><path d="M920,150 L1000,150 L1004,260 L916,260 Z"/><ellipse cx="960" cy="300" rx="52" ry="60"/>
    <path d="M880,360 Q960,340 1040,360 L1050,520 Q960,540 870,520 Z"/><path d="M880,520 L900,620 L940,620 L950,530 Z M1040,520 L1020,620 L980,620 L970,530 Z"/>
    <path d="M870,370 L830,470 L860,480 L890,400 Z M1050,370 L1090,470 L1060,480 L1030,400 Z"/></g>
    <path d="M916,180 L1004,180 M916,220 L1004,220" stroke="#6a6458" stroke-width="5"/><path d="M930,300 Q960,316 990,300" stroke="#6a6458" stroke-width="4" fill="none"/>
    ${R(840, 720, 240, 40, '#bab2a4')}`;
  return {
    layers: [{ id: 'back', depth: 0.6, svg: back }, 'ACTORS'],
    tint: { color: '#1a1410', op: 0.2 }, lights: [{ x: 960, y: 300, r: 420, color: '#fff0d0', op: 0.4 }], fx: { dust: 18 }, shadows: true,
  };
}

// ---- EP22 mountain campsite kit ----
function domeTent(x, y, w, color, open = false, glow = false) { // a dome tent seen from the front; y = ground
  const h = w * 0.62;
  return `<path d="M${x - w / 2},${y} Q${x},${y - h * 1.5} ${x + w / 2},${y} Z" fill="${color}"/>${glow ? `<path d="M${x - w / 2},${y} Q${x},${y - h * 1.5} ${x + w / 2},${y} Z" fill="#ffd890" opacity=".35"/>` : ''}
    <path d="M${x - w / 2},${y} Q${x},${y - h * 1.5} ${x + w / 2},${y}" stroke="#000" stroke-opacity=".25" stroke-width="5" fill="none"/>
    <path d="M${x},${y - h * 0.74} L${x},${y}" stroke="#000" stroke-opacity=".3" stroke-width="4"/>
    ${open ? `<path d="M${x},${y - h * 0.7} L${x - w * 0.18},${y} L${x + w * 0.18},${y} Z" fill="#0a0a0e"/>` : `<path d="M${x - w * 0.16},${y} Q${x},${y - h * 1.1} ${x + w * 0.16},${y}" stroke="#000" stroke-opacity=".3" stroke-width="4" fill="none"/>`}`;
}
function campsite({ time = 'night', extra = false, fire = 'orange', sign = false } = {}) { // a hilltop clearing with tents around a campfire
  const day = time === 'day' || time === 'dawn', dusk = time === 'dusk', dawn = time === 'dawn';
  const far = `${grad('sky', dawn ? [[0, '#6a7aa8'], [0.6, '#e8b0a0'], [1, '#f8dcb0']] : time === 'day' ? [[0, '#8ab8d8'], [1, '#eef2ea']] : dusk ? [[0, '#2a2a4a'], [0.6, '#b8708a'], [1, '#f2a870']] : [[0, '#02040a'], [1, '#0e1626']])}${FULL('url(#sky)')}
    ${day || dusk ? '' : Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 173) % 2000 - 40}" cy="${(i * 97) % 420}" r="${1 + (i % 3)}" fill="#fff" opacity=".7"/>`).join('')}
    <g filter="url(#b3)">${ridge(221, 430, 120, day ? '#8aa0b8' : dusk ? '#4a3a5a' : '#0a101c')}</g><g filter="url(#b1)">${ridge(222, 520, 90, day ? '#5a7a6a' : dusk ? '#2a2a3a' : '#060a12')}</g>
    ${Array.from({ length: 14 }, (_, i) => pine(-60 + i * 150 + (i % 3) * 30, 640, 220 + (i % 4) * 40, day ? '#3a5a44' : '#05080c')).join('')}`;
  const tents = [[260, '#e86a2a'], [620, '#2a8ac8'], [1300, '#3aa860'], [1660, '#d8c030']];
  const ground = `${grad('gr', day ? [[0, '#7a9a5a'], [1, '#5a7a44']] : dusk ? [[0, '#4a4a3a'], [1, '#2a2a24']] : [[0, '#1a2018'], [1, '#0a0c0a']])}${R(-96, 640, LW, 560, 'url(#gr)')}
    ${tents.map(([x, c], i) => domeTent(x, 760 + (i % 2) * 20, 260, c, false, !day && !dusk && i === 1)).join('')}
    ${extra ? domeTent(1000, 700, 200, day ? '#e8e8e4' : '#c8ccd4') : ''}
    ${sign ? `${FONT()}${R(1820, 520, 16, 260, '#5a3a20')}${R(1700, 520, 260, 130, '#7a5a34', 'rx="8"')}${T(1830, 575, 30, '#f2e8c8', 'ลานกางเต็นท์', 'text-anchor="middle"')}${T(1830, 620, 26, '#f2e8c8', 'ดอยผาหมอก', 'text-anchor="middle"')}` : ''}
    ${fire !== 'none' ? `<g transform="translate(960,900)">${R(-60, -10, 120, 20, '#3a2a1a', 'rx="8" transform="rotate(12)"')}${R(-60, -10, 120, 20, '#3a2a1a', 'rx="8" transform="rotate(-12)"')}
      <path d="M0,-10 C-40,-30 -40,-90 -10,-140 C0,-100 20,-110 14,-160 C50,-110 54,-40 30,-10 Z" fill="${fire === 'blue' ? '#4aa8ff' : '#ff7a1a'}"/><path d="M0,-10 C-20,-20 -20,-60 0,-90 C8,-60 26,-50 16,-10 Z" fill="${fire === 'blue' ? '#c8f0ff' : '#ffd84a'}"/></g>` : ''}`;
  const lights = fire === 'none' ? [] : [{ id: 'fire', x: 960, y: 820, r: 520, color: fire === 'blue' ? '#4aa8ff' : '#ff9a4a', op: day ? 0.1 : 0.4, flicker: 0.35 }];
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.7, svg: ground }, 'ACTORS'],
    tint: dawn ? { color: '#4a3a5a', op: 0.1 } : time === 'day' ? { color: '#f0e8d8', op: 0.05 } : dusk ? { color: '#3a2a4a', op: 0.12 } : { color: '#0a1428', op: 0.4 },
    lights: [...lights, ...(day ? [{ x: 1600, y: 200, r: 1000, color: '#fff2d0', op: 0.22 }] : [])],
    fx: { dust: 10, fog: day ? 0.1 : 0.22 }, shadows: true,
  };
}
function tentInside({ shadow = false, zip = false } = {}) { // inside a dark tent: sleeping bags, a lantern, the door flap; a shadow on the wall
  const back = `${R(-96, -54, LW, 1250, '#1a2a38')}<path d="M-96,1190 L300,-54 L1620,-54 L2016,1190 Z" fill="#24384a"/>
    <path d="M300,-54 L960,200 L1620,-54" stroke="#0e1a24" stroke-width="10" fill="none"/>
    <path d="M760,1190 L960,300 L1160,1190" stroke="#0e1a24" stroke-width="8" fill="none"/>${zip ? `<path d="M960,300 L960,${1190}" stroke="#c8ccd4" stroke-width="6" stroke-dasharray="10 8"/><path d="M930,700 L990,700" stroke="#c8ccd4" stroke-width="16" stroke-linecap="round"/>` : ''}
    ${shadow ? `<g opacity=".7" filter="url(#b6)"><ellipse cx="1340" cy="420" rx="90" ry="110" fill="#05080c"/><path d="M1220,1000 L1250,560 Q1340,500 1430,560 L1460,1000 Z" fill="#05080c"/><path d="M1260,620 C1180,700 1160,760 1170,820" stroke="#05080c" stroke-width="40" fill="none"/></g>` : ''}
    ${R(-96, 900, LW, 300, '#2a3a2a')}<path d="M-96,960 Q400,900 800,960 L800,1190 L-96,1190 Z" fill="#3a6a8a"/><path d="M1120,960 Q1600,900 2016,960 L2016,1190 L1120,1190 Z" fill="#8a3a3a"/>
    ${R(900, 860, 60, 80, '#c8a040', 'rx="10"')}<circle cx="930" cy="880" r="20" fill="#ffe8a8"/>`;
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, 'ACTORS'],
    tint: { color: '#0a1428', op: 0.35 }, lights: [{ id: 'lamp', x: 930, y: 860, r: 600, color: '#ffd890', op: 0.3, flicker: shadow ? 0.4 : 0.1 }], fx: { dust: 8 }, shadows: true,
  };
}

// ---- EP23 rice kit ----
function paddy({ time = 'day', gold = false } = {}) { // green (or golden) paddy fields with dikes, a field hut and palms
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3a3058'], [0.6, '#d08a6a'], [1, '#f2c090']] : [[0, '#8ab8d8'], [1, '#f2ecdc']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${ridge(231, 470, 70, dusk ? '#5a4a6a' : '#9ab0b8')}</g>${[180, 520, 1480, 1800].map((x, i) => palm(x, 520, 200 + i * 20, dusk ? '#2a2a24' : '#3a5a34')).join('')}`;
  const c1 = gold ? '#d8b040' : '#7ac04a', c2 = gold ? '#c8a030' : '#6ab040';
  const mid = `${R(-96, 520, LW, 680, c1)}${Array.from({ length: 8 }, (_, i) => `<path d="M-96,${560 + i * i * 10} L2016,${560 + i * i * 10}" stroke="#8a7a4a" stroke-width="${4 + i * 2}" opacity=".7"/>`).join('')}
    ${Array.from({ length: 7 }, (_, j) => Array.from({ length: 26 }, (_, i) => { const y = 580 + j * j * 11 + j * 20, h = 10 + j * 6; return `<path d="M${-80 + i * 80 + (j % 2) * 40},${y} l-${h / 3},-${h} M${-80 + i * 80 + (j % 2) * 40},${y} l0,-${h * 1.2} M${-80 + i * 80 + (j % 2) * 40},${y} l${h / 3},-${h}" stroke="${c2}" stroke-width="${2 + j}" stroke-linecap="round"/>`; }).join('')).join('')}
    ${R(1300, 470, 220, 110, '#a8784a')}<path d="M1270,480 L1410,400 L1550,480 Z" fill="#8a6a3a"/>${R(1320, 580, 12, 60, '#5a3a20')}${R(1490, 580, 12, 60, '#5a3a20')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.7, svg: mid }, 'ACTORS'],
    tint: dusk ? { color: '#3a2a4a', op: 0.12 } : { color: '#f0e8d8', op: 0.05 },
    lights: [{ x: 1600, y: 200, r: 1000, color: dusk ? '#ffb080' : '#fff6e0', op: 0.25 }], fx: { dust: 15 }, shadows: true,
  };
}
function riceTable({ kind = 'sticky' } = {}) { // close on a meal: sticky rice in a woven basket with jaew and som tam, or a plate of steamed rice with spoon and fork
  const sticky = kind === 'sticky', both = kind === 'both';
  const far = `${R(-96, -54, LW, 1250, sticky ? '#6a4a2a' : '#c8b898')}${sticky ? Array.from({ length: 14 }, (_, i) => R(-96 + i * 150, -54, 8, 700, '#000', 'opacity=".15"')).join('') : R(-96, 380, LW, 12, '#a89878')}
    <g filter="url(#b6)">${[400, 1500].map((x) => `<circle cx="${x}" cy="260" r="70" fill="#ffd890" opacity=".4"/>`).join('')}</g>`;
  const basket = (x, y, k = 1) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-90,-150 Q0,-190 90,-150 L80,40 Q0,60 -80,40 Z" fill="#c89a5a"/>${Array.from({ length: 8 }, (_, i) => `<path d="M-88,${-130 + i * 22} Q0,${-150 + i * 22} 88,${-130 + i * 22}" stroke="#8a6a3a" stroke-width="5" fill="none"/>`).join('')}
    <path d="M-60,-160 Q0,-260 60,-160" stroke="#8a6a3a" stroke-width="10" fill="none"/><ellipse cx="0" cy="-150" rx="80" ry="22" fill="#a87a44"/><ellipse cx="0" cy="-154" rx="60" ry="14" fill="#f4f0e4"/></g>`;
  const plateRice = (x, y, k = 1) => `<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="0" rx="200" ry="70" fill="#f4f4f0"/><ellipse cx="0" cy="0" rx="170" ry="56" fill="none" stroke="#6a9ac8" stroke-width="5"/>
    <ellipse cx="-20" cy="-14" rx="110" ry="40" fill="#fbfaf4"/>${Array.from({ length: 18 }, (_, i) => `<ellipse cx="${-110 + (i * 37) % 200}" cy="${-30 + (i * 13) % 34}" rx="7" ry="3" fill="#e8e4d8"/>`).join('')}
    <path d="M230,-60 L250,60" stroke="#c8ccd0" stroke-width="12" stroke-linecap="round"/><ellipse cx="226" cy="-80" rx="20" ry="30" fill="#c8ccd0"/><path d="M-240,-70 L-250,60 M-230,-70 L-236,-30 M-250,-70 L-254,-30 M-240,-70 L-244,-30" stroke="#c8ccd0" stroke-width="8" stroke-linecap="round"/></g>`;
  const table = `${grad('tb', [[0, sticky ? '#8a5a34' : '#a87a4a'], [1, sticky ? '#5a3a20' : '#7a5232']])}${R(-96, 620, LW, 580, 'url(#tb)')}
    ${sticky || both ? basket(both ? 560 : 700, 800, both ? 1.8 : 2.0) : ''}${!sticky ? plateRice(both ? 1340 : 960, 800, both ? 1.6 : 2.0) : ''}
    ${sticky ? `<g transform="translate(-60,-90) scale(1.1)"><ellipse cx="1280" cy="880" rx="170" ry="60" fill="#f4f0e4"/><ellipse cx="1280" cy="870" rx="130" ry="40" fill="#e88a3a"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${1180 + i * 14},${860 + (i % 3) * 8} l40,-6" stroke="#e8e0a0" stroke-width="6"/>`).join('')}<circle cx="1230" cy="860" r="12" fill="#e83a2a"/><circle cx="1320" cy="874" r="12" fill="#e83a2a"/>
      <ellipse cx="1560" cy="900" rx="80" ry="30" fill="#f4f0e4"/><ellipse cx="1560" cy="894" rx="60" ry="20" fill="#8a3a1a"/></g>` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.2, svg: far }, { id: 'table', depth: 0.65, svg: table }, 'ACTORS'],
    tint: { color: '#f2c890', op: 0.06 }, lights: [{ x: 960, y: 500, r: 900, color: '#ffe0b0', op: 0.22 }], fx: { dust: 8, bokeh: 6 }, shadows: false,
  };
}


// ---- EP24 Hannibal kit ----
export const MG = (lon, lat) => [Math.round((lon + 9.5) * 64), Math.round((46.5 - lat) * 86)];
const MPTS = (a) => a.map(([lo, la]) => MG(lo, la).join(',')).join(' ');
const EUROPE = [[-1.8, 47.5], [-1.2, 44.5], [-1.8, 43.4], [-4.5, 43.4], [-9, 43.6], [-9.3, 43], [-8.8, 41.5], [-9.5, 39.4], [-8.8, 38.7], [-8.9, 37], [-7.4, 37.2], [-6.3, 36.6], [-5.6, 36], [-4.4, 36.7], [-2.2, 36.7], [-1.5, 37.5], [-0.4, 38.4], [0.2, 38.8], [-0.3, 39.5], [0.9, 41], [3.2, 41.9], [3.1, 43], [4.5, 43.4], [6, 43.1], [7.5, 43.8], [8.8, 44.4], [10.2, 43.9], [10.5, 42.9], [11.2, 42.4], [12.4, 41.7], [13.6, 41.2], [14.3, 40.8], [15.6, 40.1], [16.0, 39.0], [15.7, 38.0], [16.1, 38.0], [17.1, 38.9], [16.6, 39.8], [17.2, 40.4], [18.5, 40.1], [18.4, 40.6], [16.0, 41.4], [15.2, 41.9], [14.0, 42.7], [13.6, 43.5], [12.3, 44.5], [12.4, 45.4], [13.6, 45.7], [14.5, 45.3], [15.9, 43.6], [17.5, 43.0], [18.6, 42.4], [19.4, 41.8], [19.5, 40.5], [19.9, 39.6], [21.5, 39.6], [21.5, 47.5]];
const AFRICA = [[-9.5, 33], [-6.8, 34], [-6.0, 35.8], [-5.3, 35.9], [-2, 35.1], [1, 36.5], [3, 36.8], [6.5, 37.1], [8.6, 36.9], [9.9, 37.3], [10.3, 36.8], [11.1, 37.1], [10.6, 35.8], [11.1, 35.2], [10.1, 34.2], [10.5, 33], [-9.5, 33]];
const ISLES = [[[12.4, 37.8], [13.4, 38.2], [15.6, 38.3], [15.1, 37.3], [15.2, 36.7], [14.3, 37.0], [12.6, 37.6]], [[8.4, 39.0], [9.0, 39.0], [9.6, 39.2], [9.8, 40.9], [9.2, 41.2], [8.2, 40.9], [8.4, 40.0]], [[9.4, 43.0], [9.6, 42.2], [9.2, 41.4], [8.6, 41.8], [8.6, 42.6]]];
export const MCITY = { carthage: [10.32, 36.85], rome: [12.5, 41.9], cartagena: [-0.98, 37.6], saguntum: [-0.27, 39.68], cannae: [16.13, 41.3], trebia: [9.7, 45.05], trasimene: [12.1, 43.13], zama: [9.4, 36.3], rhone: [4.7, 44.1] };
const MCITY_TH = { carthage: 'คาร์เธจ', rome: 'โรม', cartagena: 'คาร์เธจใหม่', saguntum: 'ซากุนตุม', cannae: 'คานเน', trebia: 'เทรเบีย', trasimene: 'ทราซิเมเน', zama: 'ซามา', rhone: 'แม่น้ำโรน' };
function mapMed({ cities = [], labels = true } = {}) {
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${-96 + (i % 6) * 380 + (i % 2) * 120},${-20 + Math.floor(i / 6) * 240} q30,-14 60,0 t60,0" stroke="#7a9e9c" stroke-width="3" fill="none" opacity=".6"/>`).join('')}`;
  const poly = (a) => `<polygon points="${MPTS(a)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5" stroke-linejoin="round"/>`;
  const mtn = (pts, h, snow) => pts.map(([lo, la], i) => { const [x, y] = MG(lo, la), hh = h + (i % 2) * 14; return `<path d="M${x - hh},${y + hh * 0.4} L${x},${y - hh} L${x + hh},${y + hh * 0.4} Z" fill="#a8885a" stroke="#6a5232" stroke-width="3"/>${snow ? `<path d="M${x - hh * 0.35},${y - hh * 0.4} L${x},${y - hh} L${x + hh * 0.35},${y - hh * 0.4} Z" fill="#fff"/>` : ''}`; }).join('');
  const river = (a) => `<polyline points="${MPTS(a)}" fill="none" stroke="#7fa8b8" stroke-width="8" stroke-linecap="round"/>`;
  const land = `${poly(EUROPE)}${poly(AFRICA)}${ISLES.map(poly).join('')}<circle cx="${MG(2.9, 39.6)[0]}" cy="${MG(2.9, 39.6)[1]}" r="16" fill="#e6d3a8" stroke="#6a5232" stroke-width="4"/>
    ${river([[4.8, 43.4], [4.8, 44.9], [4.9, 45.8], [5.5, 46.4]])}${river([[7.6, 45.0], [9.7, 45.1], [11.6, 45.0], [12.4, 44.9]])}
    ${mtn([[-1.4, 43.0], [-0.2, 42.8], [1.0, 42.7], [2.2, 42.5]], 30, false)}
    ${mtn([[6.2, 44.2], [6.6, 44.8], [6.9, 45.4], [7.4, 45.9], [8.3, 46.3], [9.3, 46.4], [10.3, 46.4], [11.3, 46.5], [12.3, 46.4]], 40, true)}`;
  const T2 = (lo, la, size, fill, text, extra = '') => { const [x, y] = MG(lo, la); return `<text x="${x}" y="${y}" font-family="Kanit" font-weight="600" font-size="${size}" fill="${fill}" text-anchor="middle" ${extra}>${text}</text>`; };
  const lab = `${FONT()}${labels ? `${T2(-4.6, 40.3, 46, '#5a3a24', 'ไอบีเรีย', 'opacity=".75"')}${T2(-4.6, 39.8, 32, '#5a3a24', '(สเปน)', 'opacity=".7"')}
    ${T2(2.4, 45.6, 44, '#5a3a24', 'กอล', 'opacity=".75"')}${T2(2.4, 45.1, 30, '#5a3a24', '(ฝรั่งเศส)', 'opacity=".7"')}
    ${T2(15.6, 42.4, 40, '#5a3a24', 'อิตาลี', 'opacity=".75"')}${T2(2.6, 34.5, 40, '#5a3a24', 'แอฟริกาเหนือ', 'opacity=".75"')}
    ${T2(5.6, 38.9, 36, '#3a5a5a', 'ทะเลเมดิเตอร์เรเนียน', 'opacity=".8"')}
    ${T2(9.2, 45.75, 30, '#3a2414', 'เทือกเขาแอลป์', 'stroke="#f6ecd2" stroke-width="6" paint-order="stroke"')}${T2(0.4, 42.1, 26, '#3a2414', 'พิเรนีส', 'stroke="#f6ecd2" stroke-width="6" paint-order="stroke"')}` : ''}
    ${cities.map((k) => { const [x, y] = MG(...MCITY[k]); const cap = k === 'carthage' || k === 'rome', col = k === 'rome' ? '#2a4a8a' : k === 'carthage' || k === 'cartagena' ? '#b23a2a' : '#3a2a1e';
      return `<circle cx="${x}" cy="${y}" r="${cap ? 15 : 10}" fill="${col}" stroke="#f6ecd2" stroke-width="4"/>${cap ? `<circle cx="${x}" cy="${y}" r="26" fill="none" stroke="${col}" stroke-width="4"/>` : ''}
        <text x="${x + 22}" y="${y + 12}" font-family="Kanit" font-weight="700" font-size="${cap ? 40 : 32}" fill="#2a1a10" stroke="#f6ecd2" stroke-width="8" paint-order="stroke">${MCITY_TH[k]}</text>`; }).join('')}`;
  const paper = `<g opacity=".35">${blobs(83, 40, [-96, 2016], [-54, 1134], [40, 140], '#8a6a3a').replaceAll('<circle', '<circle opacity=".12"')}</g>
    <rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>`;
  return {
    layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: land + lab + paper }, 'ACTORS'],
    tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false,
  };
}
function snowPeak(x, y, w, h, rock, snow) {
  return `<path d="M${x - w},${y} L${x - w * 0.2},${y - h * 0.8} L${x},${y - h} L${x + w * 0.3},${y - h * 0.7} L${x + w},${y} Z" fill="${rock}"/>
    <path d="M${x - w * 0.42},${y - h * 0.52} L${x - w * 0.2},${y - h * 0.8} L${x},${y - h} L${x + w * 0.3},${y - h * 0.7} L${x + w * 0.5},${y - h * 0.45} L${x + w * 0.2},${y - h * 0.55} L${x},${y - h * 0.42} L${x - w * 0.18},${y - h * 0.58} Z" fill="${snow}"/>`;
}
function alps({ mode = 'climb' } = {}) { // Alpine pass: climb / snow (storm) / summit (view to Italy) / rock (boulder blocks the path) / today
  const storm = mode === 'snow', summit = mode === 'summit', today = mode === 'today';
  const sky = storm ? [[0, '#5a6070'], [1, '#b8c0c8']] : summit ? [[0, '#7aa8d8'], [0.7, '#e8e4d8'], [1, '#f2e8d0']] : [[0, '#8ab4dc'], [1, '#eef2f4']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}
    <g filter="url(#b3)" opacity="${storm ? 0.5 : 0.9}">${snowPeak(200, 640, 360, 420, '#8a94a8', '#f4f6fa')}${snowPeak(760, 640, 420, 520, '#7a8498', '#f4f6fa')}${snowPeak(1400, 640, 400, 460, '#8a94a8', '#f4f6fa')}${snowPeak(1900, 640, 300, 360, '#7a8498', '#f4f6fa')}</g>
    ${summit ? `${R(-96, 620, LW, 200, '#9ab87a')}<g filter="url(#b3)">${blobs(241, 30, [-96, 2016], [620, 760], [20, 50], '#7a9a5a')}</g><path d="M200,700 C600,680 900,740 1400,700 S1900,720 2016,710" stroke="#9ac0d0" stroke-width="10" fill="none" opacity=".8"/>` : ''}`;
  const rock = storm ? '#5a5a64' : '#7a7068', snowC = storm ? '#d8dce4' : '#f6f8fc';
  const mid = summit
    ? `<path d="M-96,1200 L-96,820 C300,780 700,860 1000,900 C1300,860 1600,800 2016,840 L2016,1200 Z" fill="${rock}"/><path d="M-96,840 C300,800 700,880 1000,920 C1300,880 1600,820 2016,860 L2016,900 C1600,870 1300,930 1000,960 C700,920 300,850 -96,880 Z" fill="${snowC}"/>
       ${R(-96, 960, LW, 240, snowC)}`
    : `<path d="M-96,-60 L-96,980 L1100,980 C900,900 760,760 700,640 L640,640 C600,500 560,300 480,120 L420,-60 Z" fill="${rock}" opacity="${storm ? 0.75 : 1}"/>
       <path d="M420,-60 L480,120 C560,300 600,500 640,640 L600,640 C560,500 520,300 440,140 L380,-60 Z" fill="${snowC}" opacity=".85"/>
       ${R(-96, 640, 760, 26, snowC)}${R(-96, 666, 740, 16, '#000', 'opacity=".12"')}
       <path d="M1100,980 L2016,980 L2016,820 C1800,800 1600,860 1400,900 Z" fill="${rock}" opacity=".85"/>
       ${blobs(242, 12, [-96, 600], [100, 900], [40, 110], '#000').replaceAll('<circle', '<circle opacity=".07"')}
       ${R(-96, 940, LW, 260, snowC)}<path d="M-96,940 C400,920 1200,960 2016,930 L2016,960 C1200,990 400,950 -96,970 Z" fill="#c8d0dc"/>
       ${mode === 'rock' ? `<path d="M1180,960 C1160,760 1260,640 1420,620 C1580,600 1700,700 1720,820 C1740,900 1700,960 1660,970 Z" fill="#6a6058" stroke="#3a3430" stroke-width="6"/><path d="M1300,700 L1380,800 L1340,880 M1500,660 L1480,760 L1560,860" stroke="#3a3430" stroke-width="6" fill="none"/>` : ''}
       ${today ? `${R(-96, 930, LW, 20, '#8a7a6a')}${R(1500, 760, 12, 180, '#5a4a3a')}${R(1440, 760, 140, 60, '#e8c040', 'rx="6"')}` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.75, svg: mid }, 'ACTORS'],
    tint: storm ? { color: '#4a5468', op: 0.22 } : { color: '#e8eef8', op: 0.06 },
    lights: storm ? [] : [{ x: 1600, y: 150, r: 1000, color: '#fff4dc', op: 0.25 }],
    fx: storm ? { dust: 140, fog: 0.45 } : { dust: today ? 10 : 30, fog: 0.08 }, shadows: !storm,
  };
}
function ancientHall({ kind = 'carthage' } = {}) { // Carthage: temple with an altar flame / Rome: senate with white columns
  const carth = kind === 'carthage';
  const wall = carth ? '#7a4a3a' : '#e8e0d0', col = carth ? '#c8a878' : '#f6f2ea', drape = carth ? '#5a2a6a' : '#a8282a';
  const back = `${R(-96, -54, LW, 1260, wall)}${Array.from({ length: 6 }, (_, i) => { const x = 80 + i * 360; return `${R(x, 60, 110, 860, col)}${R(x - 20, 40, 150, 40, col)}${R(x - 20, 900, 150, 40, col)}${Array.from({ length: 4 }, (_, j) => R(x + 14 + j * 24, 90, 8, 800, '#000', 'opacity=".06"')).join('')}`; }).join('')}
    ${(carth ? [260, 980, 1700] : [260, 1700]).map((x) => `<path d="M${x - 130},0 Q${x},120 ${x + 130},0 L${x + 120},400 Q${x},300 ${x - 120},400 Z" fill="${drape}" opacity=".9"/>`).join('')}
    ${carth ? `<path d="M960,200 l-60,40 l60,40 l60,-40 Z" fill="#d9a531"/><circle cx="960" cy="180" r="30" fill="none" stroke="#d9a531" stroke-width="10"/>` : `${FONT()}${T(960, 210, 90, '#a8282a', 'SPQR', 'text-anchor="middle" letter-spacing="12"')}`}
    ${R(-96, 940, LW, 260, carth ? '#5a3a2a' : '#c8bca8')}${Array.from({ length: 12 }, (_, i) => R(-96 + i * 180, 940, 2, 260, '#000', 'opacity=".15"')).join('')}`;
  const front = carth ? `${R(860, 820, 200, 140, '#8a6a4a')}${R(840, 800, 240, 30, '#a8885a')}<path d="M960,800 C910,770 910,700 950,640 C955,690 980,700 975,620 C1020,690 1020,770 960,800 Z" fill="#ff8a2a"/><path d="M960,800 C935,780 940,740 960,710 C970,740 990,760 960,800 Z" fill="#ffe06a"/>` : '';
  return {
    layers: [{ id: 'back', depth: 0.7, svg: back }, ...(front ? [{ id: 'altar', depth: 0.8, svg: front }] : []), 'ACTORS'],
    tint: carth ? { color: '#3a1a10', op: 0.18 } : { color: '#f0e8d8', op: 0.05 },
    lights: carth ? [{ id: 'fire', x: 960, y: 720, r: 700, color: '#ff9a4a', op: 0.35, flicker: 0.3 }] : [{ x: 960, y: 200, r: 1000, color: '#fff4dc', op: 0.2 }],
    fx: { dust: 25 }, shadows: true,
  };
}
function rhone({ raft = false } = {}) { // the broad Rhone: far bank with Gaulish warriors' woods, rafts in mid-river
  const far = `${grad('sky', [[0, '#8fa8c0'], [1, '#e8e4d8']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${Array.from({ length: 16 }, (_, i) => pine(-60 + i * 135, 520, 160 + (i % 3) * 40, '#3a5a44')).join('')}${R(-96, 500, LW, 40, '#4a6a4a')}</g>`;
  const water = `${grad('rw', [[0, '#7aa0b0'], [1, '#4a7888']])}${R(-96, 520, LW, 420, 'url(#rw)')}
    ${Array.from({ length: 22 }, (_, i) => `<path d="M${-60 + (i % 8) * 270},${560 + Math.floor(i / 8) * 120} q40,-10 80,0" stroke="#e8f0f0" stroke-width="4" fill="none" opacity=".45"/>`).join('')}
    ${raft ? `${R(420, 820, 1080, 60, '#8a6a3a')}${Array.from({ length: 22 }, (_, i) => R(420 + i * 49, 820, 4, 60, '#5a3a20')).join('')}${R(440, 800, 1040, 24, '#7a8a4a')}` : ''}
    ${grad('bank', [[0, '#a89a6a'], [1, '#7a6a44']])}<path d="M-96,960 C400,940 1200,980 2016,950 L2016,1200 L-96,1200 Z" fill="url(#bank)"/>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'water', depth: 0.85, svg: water }, 'ACTORS'],
    tint: { color: '#f0dcc0', op: 0.05 }, lights: [{ x: 1600, y: 200, r: 900, color: '#fff0d0', op: 0.22 }], fx: { dust: 20 }, shadows: true,
  };
}
function italyPlain({ mode = 'winter' } = {}) { // north Italian river valley: winter (snowy Alps behind) / fog (lake mist) / summer (dry plain)
  const fog = mode === 'fog', summer = mode === 'summer';
  const far = `${grad('sky', fog ? [[0, '#9aa4b0'], [1, '#d8dce0']] : summer ? [[0, '#8fb0d0'], [1, '#f2e4c4']] : [[0, '#8a9ab0'], [1, '#e4e8ec']])}${FULL('url(#sky)')}
    <g filter="url(#b3)" opacity="${fog ? 0.3 : 0.85}">${summer ? ridge(251, 520, 60, '#9a9a7a') : `${snowPeak(400, 560, 420, 300, '#8a94a8', '#f4f6fa')}${snowPeak(1200, 560, 520, 360, '#7a8498', '#f4f6fa')}${snowPeak(1850, 560, 380, 280, '#8a94a8', '#f4f6fa')}`}</g>`;
  const g1 = summer ? '#c8b070' : mode === 'winter' ? '#c8ccc0' : '#7a8a6a', g2 = summer ? '#a89050' : mode === 'winter' ? '#a8b0a0' : '#5a6a4a';
  const ground = `${grad('gr', [[0, g1], [1, g2]])}${R(-96, 560, LW, 640, 'url(#gr)')}
    ${fog ? `${grad('lk', [[0, '#a8b8c0'], [1, '#8aa0a8']])}<path d="M-96,560 L2016,560 L2016,700 C1400,720 600,690 -96,720 Z" fill="url(#lk)"/>` : `<path d="M-96,760 C400,700 900,800 1400,700 S1900,640 2016,660 L2016,700 C1900,690 1500,750 1400,750 C900,850 400,750 -96,810 Z" fill="${mode === 'winter' ? '#9ab0c0' : '#7aa0b0'}"/>`}
    ${[120, 380, 1560, 1840].map((x, i) => `<path d="M${x},${640 + (i % 2) * 20} L${x},${520 + (i % 2) * 20} M${x},${560 + (i % 2) * 20} l-30,-40 M${x},${580 + (i % 2) * 20} l34,-44" stroke="${summer ? '#5a4a2a' : '#4a3a2a'}" stroke-width="10" stroke-linecap="round"/>${summer ? `<circle cx="${x}" cy="${510 + (i % 2) * 20}" r="60" fill="#6a7a3a"/>` : ''}`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: fog ? { color: '#a0a8b0', op: 0.2 } : mode === 'winter' ? { color: '#c8d4e4', op: 0.12 } : { color: '#f0dcc0', op: 0.06 },
    lights: [{ x: 1600, y: 150, r: 900, color: '#fff2d8', op: fog ? 0.08 : 0.2 }],
    fx: fog ? { dust: 10, fog: 0.6 } : mode === 'winter' ? { dust: 80, fog: 0.15 } : { dust: 40 }, shadows: !fog,
  };
}


// ---- EP25 Thai ghosts kit: each ghost is an overlay layer on an existing night scene ----
const glowC = (x, y, r, c, op = 0.45) => `<g filter="url(#b24)"><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${op}"/></g>`;
const ghostFace = (x, y, k = 1, o = {}) => { // pale chibi-ghost face with hollow eyes
  const sk = o.skin || '#e8e6de';
  return `<ellipse cx="${x}" cy="${y}" rx="${78 * k}" ry="${88 * k}" fill="${sk}"/>
    <ellipse cx="${x - 28 * k}" cy="${y + 4 * k}" rx="${13 * k}" ry="${17 * k}" fill="#1a1414"/><ellipse cx="${x + 28 * k}" cy="${y + 4 * k}" rx="${13 * k}" ry="${17 * k}" fill="#1a1414"/>
    <circle cx="${x - 24 * k}" cy="${y - 2 * k}" r="${4 * k}" fill="${o.eye || '#fff'}"/><circle cx="${x + 32 * k}" cy="${y - 2 * k}" r="${4 * k}" fill="${o.eye || '#fff'}"/>
    ${o.mouth === 'pin' ? `<circle cx="${x}" cy="${y + 44 * k}" r="${3 * k}" fill="#1a1414"/>` : `<path d="M${x - 12 * k},${y + 44 * k} Q${x},${y + 52 * k} ${x + 12 * k},${y + 44 * k}" stroke="${o.lip || '#a8282a'}" stroke-width="${6 * k}" fill="none" stroke-linecap="round"/>`}
    <ellipse cx="${x - 46 * k}" cy="${y + 30 * k}" rx="${12 * k}" ry="${6 * k}" fill="#b8a8c0" opacity=".35"/><ellipse cx="${x + 46 * k}" cy="${y + 30 * k}" rx="${12 * k}" ry="${6 * k}" fill="#b8a8c0" opacity=".35"/>`;
};
const longHair = (x, y, k, len, c = '#120e10') => `<path d="M${x - 88 * k},${y + 10 * k} C${x - 100 * k},${y - 90 * k} ${x + 100 * k},${y - 90 * k} ${x + 88 * k},${y + 10 * k} L${x + 84 * k},${y + len * k} C${x + 60 * k},${y + (len - 20) * k} ${x + 50 * k},${y + (len + 10) * k} ${x + 30 * k},${y + len * k} L${x + 56 * k},${y - 20 * k} C${x + 20 * k},${y - 50 * k} ${x - 20 * k},${y - 50 * k} ${x - 56 * k},${y - 20 * k} L${x - 30 * k},${y + len * k} C${x - 50 * k},${y + (len + 10) * k} ${x - 60 * k},${y + (len - 20) * k} ${x - 84 * k},${y + len * k} Z" fill="${c}"/>`;
const GHOSTS = {
  krasue: (x = 1300, y = 420) => `${glowC(x, y + 120, 260, '#9aff7a', 0.4)}
    ${[-34, -12, 12, 34].map((d, i) => `<path d="M${x + d},${y + 80} C${x + d - 20},${y + 160} ${x + d + 24},${y + 230} ${x + d - 10},${y + 320 + i * 20}" stroke="#c8ff9a" stroke-width="12" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')}
    <g filter="url(#b6)" opacity=".7">${[-34, 34].map((d) => `<path d="M${x + d},${y + 80} C${x + d - 20},${y + 160} ${x + d + 24},${y + 230} ${x + d - 10},${y + 330}" stroke="#eaffd0" stroke-width="18" fill="none"/>`).join('')}</g>
    ${longHair(x, y, 1, 90)}${ghostFace(x, y)}`,
  krahang: (x = 1250, y = 380) => `${glowC(x, y + 60, 220, '#ffd08a', 0.25)}
    <path d="M${x - 300},${y + 260} L${x + 260},${y + 120}" stroke="#8a6a3a" stroke-width="22" stroke-linecap="round"/>
    ${[-1, 1].map((sd) => `<g transform="translate(${x + sd * 200},${y + 40}) rotate(${sd * -14})"><ellipse rx="150" ry="120" fill="#c8a060" stroke="#7a5a2a" stroke-width="8"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${-140 + i * 35},-100 L${-140 + i * 35},100" stroke="#a8803a" stroke-width="4" opacity=".6"/><path d="M-140,${-100 + i * 25} L140,${-100 + i * 25}" stroke="#a8803a" stroke-width="4" opacity=".6"/>`).join('')}</g>`).join('')}
    <path d="M${x - 50},${y + 60} L${x + 50},${y + 60} L${x + 44},${y + 190} L${x - 44},${y + 190} Z" fill="#6a4a3a"/><path d="M${x - 50},${y + 150} L${x + 50},${y + 150} L${x + 40},${y + 200} L${x - 40},${y + 200} Z" fill="#a8282a"/>
    ${[-1, 1].map((sd) => `<path d="M${x + sd * 40},${y + 80} L${x + sd * 110},${y + 50}" stroke="#a87a5a" stroke-width="22" stroke-linecap="round"/>`).join('')}
    <path d="M${x - 30},${y + 196} L${x - 40},${y + 270} M${x + 30},${y + 196} L${x + 40},${y + 270}" stroke="#a87a5a" stroke-width="22" stroke-linecap="round"/>
    <circle cx="${x}" cy="${y - 10}" r="80" fill="#a87a5a"/><path d="M${x - 80},${y - 20} C${x - 80},${y - 110} ${x + 80},${y - 110} ${x + 80},${y - 20} C${x + 40},${y - 60} ${x - 40},${y - 60} ${x - 80},${y - 20} Z" fill="#1a1414"/>
    <ellipse cx="${x - 26}" cy="${y}" rx="11" ry="9" fill="#ffd84a"/><ellipse cx="${x + 26}" cy="${y}" rx="11" ry="9" fill="#ffd84a"/><path d="M${x - 16},${y + 38} L${x + 16},${y + 38}" stroke="#2a1a14" stroke-width="6" stroke-linecap="round"/>`,
  pop: (x = 1380, y = 560) => `<g opacity=".95"><path d="M${x - 90},${y + 420} L${x - 70},${y + 80} Q${x},${y + 20} ${x + 70},${y + 80} L${x + 90},${y + 420} Z" fill="#0a0808"/><circle cx="${x}" cy="${y}" r="84" fill="#0a0808"/>
    <path d="M${x - 90},${y - 10} C${x - 110},${y + 80} ${x - 100},${y + 160} ${x - 80},${y + 200} M${x + 90},${y - 10} C${x + 110},${y + 80} ${x + 100},${y + 160} ${x + 80},${y + 200}" stroke="#0a0808" stroke-width="30"/></g>
    ${glowC(x - 26, y, 40, '#ff2a2a', 0.8)}${glowC(x + 26, y, 40, '#ff2a2a', 0.8)}<ellipse cx="${x - 26}" cy="${y}" rx="12" ry="8" fill="#ff5a4a"/><ellipse cx="${x + 26}" cy="${y}" rx="12" ry="8" fill="#ff5a4a"/>`,
  phong: (x = 1300, y = 600) => `<g opacity=".9"><path d="M${x - 70},${y + 420} L${x - 56},${y + 80} Q${x},${y + 30} ${x + 56},${y + 80} L${x + 70},${y + 420} Z" fill="#0c0a0a"/><circle cx="${x}" cy="${y}" r="70" fill="#0c0a0a"/></g>
    ${glowC(x + 70, y + 10, 160, '#ffd06a', 0.6)}<circle cx="${x + 70}" cy="${y + 10}" r="22" fill="#fff4c8"/><circle cx="${x + 70}" cy="${y + 10}" r="40" fill="#ffd06a" opacity=".5"/>`,
  takhian: (x = 1380, y = 520) => `${glowC(x, y + 200, 280, '#9adcff', 0.25)}<g opacity=".88">
    <path d="M${x - 80},${y + 520} L${x - 60},${y + 110} Q${x},${y + 80} ${x + 60},${y + 110} L${x + 80},${y + 520} Z" fill="#3a7a5a"/><path d="M${x - 62},${y + 130} L${x + 62},${y + 200} L${x + 60},${y + 230} L${x - 64},${y + 160} Z" fill="#d9a531"/>
    <path d="M${x - 60},${y + 260} L${x + 60},${y + 260}" stroke="#d9a531" stroke-width="10"/>
    ${longHair(x, y, 0.9, 170)}${ghostFace(x, y, 0.9, { skin: '#eef0ea' })}</g>`,
  phrai: (x = 1200, y = 600) => `${glowC(x, y + 160, 260, '#7ac8ff', 0.35)}<g opacity=".85">
    <path d="M${x - 80},${y + 260} L${x - 64},${y + 110} Q${x},${y + 80} ${x + 64},${y + 110} L${x + 80},${y + 260} Z" fill="#c8d8e0"/>
    <path d="M${x - 64},${y + 120} C${x - 130},${y + 60} ${x - 160},${y + 40} ${x - 170},${y + 10}" stroke="#d8e4e8" stroke-width="24" stroke-linecap="round" fill="none"/>
    ${longHair(x, y, 0.95, 200, '#0e1418')}${ghostFace(x, y, 0.95, { skin: '#dce8ec', lip: '#5a7a8a' })}</g>
    ${[0, 1, 2].map((i) => `<ellipse cx="${x}" cy="${y + 262}" rx="${130 + i * 70}" ry="${20 + i * 10}" fill="none" stroke="#c8e8f4" stroke-width="5" opacity="${0.7 - i * 0.2}"/>`).join('')}`,
  kongkoi: (x = 1300, y = 820) => `<g transform="translate(${x},${y})">
    <path d="M0,40 L-6,200 M-6,200 L-40,210" stroke="#5a3a24" stroke-width="22" stroke-linecap="round"/>
    <path d="M-110,40 C-130,-80 -60,-150 0,-150 C60,-150 130,-80 110,40 C80,70 -80,70 -110,40 Z" fill="#6a4a2a"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${-110 + i * 14},${44 + (i % 2) * 8} l6,22" stroke="#6a4a2a" stroke-width="8" stroke-linecap="round"/>`).join('')}
    <circle cx="-36" cy="-60" r="30" fill="#ffe07a"/><circle cx="36" cy="-60" r="30" fill="#ffe07a"/><circle cx="-32" cy="-58" r="12" fill="#1a1414"/><circle cx="40" cy="-58" r="12" fill="#1a1414"/>
    <path d="M-20,0 Q0,16 20,0" stroke="#2a1a10" stroke-width="6" fill="none"/>${[-1, 1].map((sd) => `<path d="M${sd * 100},-20 C${sd * 150},10 ${sd * 160},50 ${sd * 140},80" stroke="#6a4a2a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join('')}</g>`,
  pret: (x = 1400, y = 150) => `${glowC(x, y + 300, 300, '#b8c8d8', 0.2)}<g opacity=".9">
    <path d="M${x - 40},1090 L${x - 26},${y + 80} Q${x},${y + 60} ${x + 26},${y + 80} L${x + 40},1090 Z" fill="#8a8a94"/>
    <path d="M${x - 26},${y + 140} C${x - 70},${y + 300} ${x - 80},${y + 460} ${x - 70},${y + 620} M${x + 26},${y + 140} C${x + 70},${y + 300} ${x + 80},${y + 460} ${x + 70},${y + 620}" stroke="#8a8a94" stroke-width="16" fill="none" stroke-linecap="round"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${x - 24},${y + 160 + i * 20} L${x + 24},${y + 160 + i * 20}" stroke="#6a6a74" stroke-width="4"/>`).join('')}
    <ellipse cx="${x}" cy="${y}" rx="56" ry="66" fill="#9a9aa4"/><path d="M${x - 50},${y - 30} C${x - 40},${y - 80} ${x + 40},${y - 80} ${x + 50},${y - 30}" stroke="#4a4a54" stroke-width="10" fill="none"/>
    <ellipse cx="${x - 20}" cy="${y + 2}" rx="9" ry="12" fill="#1a1a20"/><ellipse cx="${x + 20}" cy="${y + 2}" rx="9" ry="12" fill="#1a1a20"/><circle cx="${x}" cy="${y + 34}" r="3" fill="#1a1a20"/>
    <path d="M${x - 30},${y - 16} L${x - 10},${y - 10} M${x + 30},${y - 16} L${x + 10},${y - 10}" stroke="#3a3a44" stroke-width="4"/></g>`,
  shrine: (x = 1400, y = 1060) => `${R(x - 16, y - 380, 32, 380, '#8a6a4a')}${R(x - 150, y - 400, 300, 24, '#a8805a')}
    ${R(x - 120, y - 600, 240, 200, '#c89a5a')}<path d="M${x - 170},${y - 590} L${x},${y - 720} L${x + 170},${y - 590} Z" fill="#a8402a"/><path d="M${x - 170},${y - 590} L${x},${y - 720} L${x + 170},${y - 590}" stroke="#d9a531" stroke-width="8" fill="none"/>
    ${R(x - 60, y - 560, 120, 140, '#5a3a24')}<circle cx="${x - 24}" cy="${y - 480}" r="16" fill="#e8d8c0"/><circle cx="${x + 24}" cy="${y - 480}" r="16" fill="#e8d8c0"/>${R(x - 36, y - 466, 24, 30, '#e8e0d0')}${R(x + 12, y - 466, 24, 30, '#e8e0d0')}
    ${[-1, 1].map((sd) => `<path d="M${x + sd * 110},${y - 590} C${x + sd * 120},${y - 520} ${x + sd * 110},${y - 470} ${x + sd * 100},${y - 430}" stroke="#f2e8c8" stroke-width="12" stroke-dasharray="4 10" stroke-linecap="round" fill="none"/>`).join('')}
    ${R(x - 130, y - 440, 26, 40, '#c8282a', 'rx="6"')}${R(x + 104, y - 440, 26, 40, '#c8282a', 'rx="6"')}${[-50, 0, 50].map((d) => `<path d="M${x + d},${y - 400} L${x + d},${y - 450}" stroke="#a8282a" stroke-width="4"/><circle cx="${x + d}" cy="${y - 452}" r="4" fill="#ffb060"/>`).join('')}`,
};
function ghostOver(baseKey, ghost, { gx, gy, light = null, tint = null, k = 1, ax = 1300, ay = 600 } = {}) {
  const b = LOCATIONS[baseKey]();
  const i = b.layers.indexOf('ACTORS');
  const raw = GHOSTS[ghost](gx, gy);
  const svg = k === 1 ? raw : `<g transform="translate(${ax},${ay}) scale(${k}) translate(${-ax},${-ay})">${raw}</g>`;
  const layers = [...b.layers.slice(0, i), { id: 'ghost', depth: 0.8, svg }, ...b.layers.slice(i)];
  return { ...b, layers, lights: [...(b.lights || []), ...(light ? [light] : [])], tint: tint || b.tint };
}


// ---- EP26 pyramid kit ----
function pyramid(x, y, w, h, lit = '#e8c98a', dark = '#b8935a', top = 1) { // finished (top=1) or unfinished (top<1, flat top) pyramid
  const ty = y - h * top, hw = w / 2 * (1 - top);
  return top < 1
    ? `<path d="M${x - w / 2},${y} L${x - hw},${ty} L${x},${ty} L${x},${y} Z" fill="${lit}"/><path d="M${x},${y} L${x},${ty} L${x + hw},${ty} L${x + w / 2},${y} Z" fill="${dark}"/>
       ${Array.from({ length: Math.floor(h * top / 26) }, (_, i) => { const yy = y - i * 26, ww = w / 2 * (1 - (i * 26) / h); return `<path d="M${x - ww},${yy} L${x + ww},${yy}" stroke="#000" stroke-opacity=".1" stroke-width="3"/>`; }).join('')}`
    : `<path d="M${x - w / 2},${y} L${x},${y - h} L${x},${y} Z" fill="${lit}"/><path d="M${x},${y} L${x},${y - h} L${x + w / 2},${y} Z" fill="${dark}"/>`;
}
function giza({ mode = 'today' } = {}) { // today / dusk / build (unfinished pyramid with a ramp and workers' blocks) / night
  const dusk = mode === 'dusk', build = mode === 'build', night = mode === 'night';
  const sky = night ? [[0, '#0a0c1a'], [1, '#2a2a40']] : dusk ? [[0, '#3a2a5a'], [0.55, '#d0705a'], [1, '#f4b070']] : [[0, '#6aa0d8'], [0.7, '#e8dcc0'], [1, '#f4e4c0']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}${night ? Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * 173) % 2000 - 40}" cy="${(i * 97) % 500}" r="${1 + (i % 3)}" fill="#fff" opacity=".7"/>`).join('') : `<circle cx="1640" cy="${dusk ? 560 : 160}" r="${dusk ? 80 : 60}" fill="${dusk ? '#ffd08a' : '#fff6dc'}" opacity=".9"/>`}
    <g filter="url(#b1)">${build ? `${pyramid(1300, 660, 900, 560, '#e8c98a', '#c8a46a', 0.55)}` : `${pyramid(560, 660, 760, 470, night ? '#3a3448' : dusk ? '#d0905a' : '#e8c98a', night ? '#24202e' : dusk ? '#8a5a3a' : '#b8935a')}${pyramid(1180, 660, 680, 420, night ? '#34304a' : dusk ? '#c8885a' : '#e2c28a', night ? '#201c2a' : dusk ? '#7a5034' : '#b08a56')}${pyramid(1640, 660, 360, 220, night ? '#302c44' : dusk ? '#c08050' : '#dcbc84', night ? '#1c1828' : dusk ? '#704a30' : '#a8844e')}`}</g>`;
  const sand = night ? '#4a4258' : dusk ? '#c8885a' : '#e8cc98', sand2 = night ? '#3a3448' : dusk ? '#a86a44' : '#d8b880';
  const ground = `${grad('gr', [[0, sand], [1, sand2]])}${R(-96, 640, LW, 560, 'url(#gr)')}
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${-96 + i * 230},${720 + (i % 3) * 90} q60,-16 120,0" stroke="${sand2}" stroke-width="6" fill="none" opacity=".7"/>`).join('')}
    ${build ? `<path d="M300,900 L1010,640 L1090,640 L420,900 Z" fill="#c8a46a" stroke="#8a6a3a" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => R(160 + i * 150, 920 + (i % 2) * 40, 120, 80, '#e2c48e', 'stroke="#a8844e" stroke-width="4"')).join('')}` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: night ? { color: '#101430', op: 0.4 } : dusk ? { color: '#5a2a3a', op: 0.12 } : { color: '#f4e0b8', op: 0.06 },
    lights: night ? [] : [{ x: 1640, y: dusk ? 560 : 160, r: 1000, color: '#fff0c8', op: 0.28 }],
    fx: { dust: night ? 10 : 50 }, shadows: !night,
  };
}
function quarry({ water = false } = {}) { // limestone quarry: stepped cut faces and half-cut blocks; or (water) a wet-sand sledge track
  const far = `${grad('sky', [[0, '#6aa0d8'], [1, '#f4e4c0']])}${FULL('url(#sky)')}${water ? `<g filter="url(#b3)">${pyramid(1400, 620, 700, 380, '#e8c98a', '#c8a46a', 0.7)}${pyramid(500, 620, 420, 260, '#e2c28a', '#b08a56')}</g>` : ''}`;
  const mid = water
    ? `${grad('gr', [[0, '#e8cc98'], [1, '#d8b880']])}${R(-96, 600, LW, 600, 'url(#gr)')}<path d="M-96,860 L2016,860 L2016,1000 L-96,1000 Z" fill="#b8925e"/><path d="M700,860 L2016,860 L2016,1000 L700,1000 Z" fill="#9a7a4e" opacity=".8"/>
       ${Array.from({ length: 14 }, (_, i) => R(-60 + i * 150, 990, 110, 16, '#8a6a3a', 'rx="6"')).join('')}`
    : `<path d="M-96,1200 L-96,240 L300,240 L300,380 L760,380 L760,520 L1300,520 L1300,640 L2016,640 L2016,1200 Z" fill="#d8c090"/>
       ${[[300, 380], [760, 520], [1300, 640]].map(([x, y]) => R(x - 10, y - 140, 14, 140, '#b8a070')).join('')}
       ${Array.from({ length: 20 }, (_, i) => `<path d="M${-96 + i * 110},${240 + (i > 3 ? 140 : 0) + (i > 7 ? 140 : 0) + (i > 12 ? 120 : 0)} l0,${60 + (i % 3) * 30}" stroke="#a8905e" stroke-width="4"/>`).join('')}
       ${R(980, 700, 300, 160, '#e8d4a4', 'stroke="#a8905e" stroke-width="5"')}<path d="M980,700 L1280,700" stroke="#7a6a44" stroke-width="10" stroke-dasharray="20 14"/>
       ${R(1440, 760, 260, 140, '#e8d4a4', 'stroke="#a8905e" stroke-width="5"')}${R(-96, 900, LW, 300, '#e0c898')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.75, svg: mid }, 'ACTORS'],
    tint: { color: '#f4e0b8', op: 0.06 }, lights: [{ x: 1600, y: 120, r: 1000, color: '#fff0c8', op: 0.28 }], fx: { dust: 70 }, shadows: true,
  };
}
function nileBoat({ boat = true } = {}) { // the Nile with papyrus banks; a wooden cargo boat carrying a stone block
  const far = `${grad('sky', [[0, '#6aa0d8'], [1, '#f2e8cc']])}${FULL('url(#sky)')}<g filter="url(#b3)">${pyramid(1500, 520, 300, 170, '#e2c28a', '#b08a56')}${pyramid(1760, 520, 220, 130, '#dcbc84', '#a8844e')}${[200, 420, 860].map((x, i) => palm(x, 540, 200 + i * 20, '#4a6a3a')).join('')}${R(-96, 500, LW, 40, '#8aa05a')}</g>`;
  const water = `${grad('nl', [[0, '#5a90a0'], [1, '#3a6a7a']])}${R(-96, 540, LW, 380, 'url(#nl)')}
    ${Array.from({ length: 20 }, (_, i) => `<path d="M${-60 + (i % 8) * 270},${580 + Math.floor(i / 8) * 110} q40,-10 80,0" stroke="#e8f0f0" stroke-width="4" fill="none" opacity=".45"/>`).join('')}
    ${boat ? `<path d="M460,820 C600,900 1300,900 1460,820 L1400,860 C1200,920 700,920 520,860 Z" fill="#7a5a34"/><path d="M500,800 L1420,800 L1460,820 C1300,890 600,890 460,820 Z" fill="#9a7444"/>${R(820, 690, 280, 120, '#e8d4a4', 'stroke="#a8905e" stroke-width="5"')}<path d="M1240,800 L1240,420" stroke="#5a3a20" stroke-width="12"/><path d="M1240,440 L1240,760 L1060,700 Z" fill="#f2ead8" opacity=".9"/>` : ''}
    ${grad('bank', [[0, '#a8a06a'], [1, '#7a7a44']])}<path d="M-96,920 C400,900 1200,940 2016,910 L2016,1200 L-96,1200 Z" fill="url(#bank)"/>
    ${Array.from({ length: 18 }, (_, i) => `<path d="M${-80 + i * 120},940 L${-70 + i * 120},${820 - (i % 3) * 30}" stroke="#5a7a3a" stroke-width="6"/><ellipse cx="${-70 + i * 120}" cy="${812 - (i % 3) * 30}" rx="26" ry="14" fill="#6a8a3a"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'water', depth: 0.85, svg: water }, 'ACTORS'],
    tint: { color: '#f4e0b8', op: 0.05 }, lights: [{ x: 1600, y: 160, r: 900, color: '#fff0c8', op: 0.25 }], fx: { dust: 25 }, shadows: true,
  };
}
function workersTown() { // the workers' town: mud-brick houses, bread ovens, beer jars, the pyramids behind
  const far = `${grad('sky', [[0, '#6aa0d8'], [1, '#f4e4c0']])}${FULL('url(#sky)')}<g filter="url(#b3)">${pyramid(1300, 600, 700, 420, '#e8c98a', '#c8a46a', 0.8)}</g>`;
  const mid = `${R(-96, 600, LW, 600, '#d8b880')}${[[-40, 520], [360, 540], [1500, 530]].map(([x, y]) => `${R(x, y, 340, 220, '#b88a5a')}${R(x + 130, y + 110, 70, 110, '#5a3a24')}${R(x - 10, y - 20, 360, 26, '#a87a4a')}`).join('')}
    ${[780, 960].map((x) => `<path d="M${x - 80},900 C${x - 80},780 ${x + 80},780 ${x + 80},900 Z" fill="#9a6a44"/><circle cx="${x}" cy="860" r="24" fill="#ff8a3a"/>`).join('')}
    ${[1160, 1230, 1300].map((x, i) => `<path d="M${x - 30},${930 - (i % 2) * 6} C${x - 50},860 ${x - 20},820 ${x},820 C${x + 20},820 ${x + 50},860 ${x + 30},${930 - (i % 2) * 6} Z" fill="#c07a4a" stroke="#7a4a2a" stroke-width="4"/>`).join('')}
    ${R(-96, 930, LW, 270, '#d0ae78')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.75, svg: mid }, 'ACTORS'],
    tint: { color: '#f4e0b8', op: 0.06 }, lights: [{ x: 870, y: 860, r: 400, color: '#ff9a4a', op: 0.2, flicker: 0.2 }, { x: 1600, y: 120, r: 900, color: '#fff0c8', op: 0.25 }], fx: { dust: 40 }, shadows: true,
  };
}
const EG = (lon, lat) => [Math.round((lon - 28.5) * 300), Math.round((31.8 - lat) * 300)];
function mapEgypt({ branch = false } = {}) { // the lower Nile: delta, Giza, Tura quarries across the river, Wadi al-Jarf on the Red Sea
  const P2 = (a) => a.map(([lo, la]) => EG(lo, la).join(',')).join(' ');
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}`;
  const desert = `<polygon points="${P2([[28, 31.0], [29.6, 31.0], [30.4, 31.5], [31.4, 31.6], [32.3, 31.3], [32.6, 30.0], [32.5, 29.5], [32.7, 28.9], [33.3, 27.8], [35, 27.8], [35, 25], [28, 25]])}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5"/>
    <polygon points="${P2([[30.1, 31.4], [31.2, 31.55], [32.1, 31.2], [31.3, 30.4], [31.15, 30.0], [30.9, 30.4], [30.2, 30.9]])}" fill="#b8c88a" opacity=".8"/>
    <polyline points="${P2([[31.0, 25], [31.1, 26.5], [30.9, 28.0], [31.2, 29.2], [31.25, 30.05]])}" fill="none" stroke="#6a9ab0" stroke-width="12" stroke-linecap="round"/>
    <polyline points="${P2([[31.0, 25], [31.1, 26.5], [30.9, 28.0], [31.2, 29.2], [31.25, 30.05]])}" fill="none" stroke="#9ac07a" stroke-width="40" stroke-linecap="round" opacity=".35"/>
    ${branch ? `<polyline points="${P2([[30.95, 29.0], [31.0, 29.5], [31.05, 29.85], [31.1, 30.1]])}" fill="none" stroke="#3a8ac8" stroke-width="10" stroke-dasharray="18 10"/>` : ''}`;
  const cities = { giza: [31.13, 29.98], tura: [31.28, 29.93], jarf: [32.63, 29.03], cairo: [31.24, 30.04] };
  const th = { giza: 'กีซา', tura: 'เหมืองหินตูรา', jarf: 'วาดีอัลจาร์ฟ', cairo: '' };
  const lab = `${FONT()}${Object.entries(cities).filter(([k]) => th[k]).map(([k, c]) => { const [x, y] = EG(...c); const dx = k === 'tura' ? 24 : k === 'giza' ? -24 : 24; return `<circle cx="${x}" cy="${y}" r="12" fill="${k === 'giza' ? '#b23a2a' : '#3a2a1e'}" stroke="#f6ecd2" stroke-width="4"/><text x="${x + dx}" y="${y + 12}" font-family="Kanit" font-weight="700" font-size="34" fill="#2a1a10" stroke="#f6ecd2" stroke-width="8" paint-order="stroke" text-anchor="${k === 'giza' ? 'end' : 'start'}">${th[k]}</text>`; }).join('')}
    ${T(...EG(29.3, 28.7), 46, '#5a3a24', 'อียิปต์', 'opacity=".75"')}${T(...EG(31.0, 31.75), 34, '#3a5a5a', 'ทะเลเมดิเตอร์เรเนียน', 'opacity=".8"')}${T(...EG(33.3, 28.6), 30, '#3a5a5a', 'ทะเลแดง', 'opacity=".8"')}${T(...EG(31.35, 28.5), 34, '#2a5a7a', 'แม่น้ำไนล์', 'opacity=".8"')}`;
  const paper = `<rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>`;
  return {
    layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: desert + lab + paper }, 'ACTORS'],
    tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false,
  };
}


// ---- EP27 night call-centre kit ----
function cubicleRow(y, k, n, glow, darkFrom = 99, who = -1) { // a row of cubicles with monitors; desks from index darkFrom are unlit
  return Array.from({ length: n }, (_, i) => { const w = 2112 / n, x = -96 + i * w, lit = (i < darkFrom && glow) || i === who;
    return `${R(x + 6, y - 90 * k, w - 12, 90 * k, lit ? '#3a4458' : '#1a1e28')}${R(x + w * 0.3, y - 150 * k, w * 0.4, 70 * k, '#0e1018', `rx="${4 * k}"`)}${R(x + w * 0.3 + 5 * k, y - 145 * k, w * 0.4 - 10 * k, 60 * k, lit ? '#8ac8f0' : '#10141c')}
      ${R(x + 4, y - 100 * k, w - 8, 14 * k, lit ? '#5a6478' : '#22262e')}${i === who ? `<g opacity=".95" transform="translate(${x + w / 2},${y - 90 * k}) scale(1.3) translate(${-(x + w / 2)},${-(y - 90 * k)})"><ellipse cx="${x + w / 2}" cy="${y - 190 * k}" rx="${44 * k}" ry="${52 * k}" fill="#05060a"/><path d="M${x + w / 2 - 60 * k},${y - 90 * k} Q${x + w / 2},${y - 160 * k} ${x + w / 2 + 60 * k},${y - 90 * k} Z" fill="#05060a"/><path d="M${x + w / 2 - 46 * k},${y - 200 * k} C${x + w / 2 - 50 * k},${y - 260 * k} ${x + w / 2 + 50 * k},${y - 260 * k} ${x + w / 2 + 46 * k},${y - 200 * k}" stroke="#2a2a30" stroke-width="${6 * k}" fill="none"/></g>` : ''}`; }).join('');
}
function callFloor({ mode = 'normal' } = {}) { // open-plan call-centre floor at night: window city lights, ceiling panels, rows of desks; row 4 at the back
  const dark4 = mode === 'dark4' || mode === 'who', who = mode === 'who', empty = mode === 'empty', dawn = mode === 'dawn';
  const back = `${R(-96, -54, LW, 1260, dawn ? '#3a3a4a' : '#14161e')}
    ${R(-96, 120, LW, 300, dawn ? '#8a7a9a' : '#0a0e1c')}${dawn ? '' : Array.from({ length: 80 }, (_, i) => R((i * 137) % 2100 - 96, 200 + (i * 53) % 200, 6, 10, ['#ffd890', '#a8d0ff', '#fff'][i % 3], 'opacity=".7"')).join('')}
    ${Array.from({ length: 9 }, (_, i) => R(-96 + i * 240, 120, 10, 300, '#2a2e38')).join('')}
    ${Array.from({ length: 6 }, (_, i) => R(-40 + i * 360, 20, 220, 26, dark4 && i % 2 ? '#2a2e38' : '#e8f0ff', 'rx="6"')).join('')}
    ${cubicleRow(560, 0.6, 12, !empty, dark4 ? 0 : 99, who ? 8 : -1)}
    ${R(1500, 420, 520, 260, '#1e2230')}${R(1520, 440, 480, 220, dawn ? '#5a6a7a' : '#c8d8e8', 'opacity=".25"')}${FONT()}${T(1760, 470, 26, '#8a96aa', 'ห้องหัวหน้าทีม', 'text-anchor="middle"')}`;
  const floor = `${R(-96, 680, LW, 520, dawn ? '#3a3e4a' : '#1e2028')}${Array.from({ length: 10 }, (_, i) => `<path d="M${-96 + i * 230},1200 L${700 + i * 70},680" stroke="#000" stroke-opacity=".2" stroke-width="3"/>`).join('')}
    ${cubicleRow(820, 0.9, 7, !empty)}`;
  const front = `${cubicleRow(1210, 1.35, 4, !empty)}`;
  return {
    layers: [{ id: 'back', depth: 0.4, svg: back }, { id: 'floor', depth: 0.7, svg: floor }, 'ACTORS', { id: 'front', depth: 1.15, svg: front }],
    tint: dawn ? { color: '#4a3a5a', op: 0.12 } : { color: '#0a1428', op: 0.3 },
    lights: empty ? [] : [{ x: 960, y: 60, r: 1100, color: '#dfe8ff', op: dark4 ? 0.08 : 0.16 }, { x: 960, y: 760, r: 700, color: '#8ac8f0', op: 0.12 }],
    fx: { dust: 12 }, shadows: false,
  };
}
function agentDesk({ screen = 'idle', headset = 'none' } = {}) { // close-up of the agent's desk: monitor UI, desk phone, mug; ACTORS sit behind the desk
  const scr = {
    idle: ['พร้อมรับสาย', '#3aa860', 'คิวรอ: 0 สาย', ''],
    call: ['กำลังสนทนา', '#e8a030', 'ลูกค้า: ไม่ระบุชื่อ', '02:14'],
    own: ['สายเรียกเข้า', '#d83a3a', '089-000-0417', '(เบอร์ของคุณ)'],
    log: ['ประวัติการโทร', '#3a6ab8', '03:00  รับแล้ว  07:00 นาที', '089-000-0417'],
  }[screen];
  const back = `${R(-96, -54, LW, 1260, '#14161e')}${R(-96, 300, LW, 420, '#1e222c')}${Array.from({ length: 4 }, (_, i) => R(80 + i * 520, 380, 360, 200, '#262a36', 'rx="8"')).join('')}`;
  const desk = `${R(-96, 820, LW, 400, '#4a4038')}${R(-96, 800, LW, 30, '#5a5048')}
    ${R(1180, 300, 640, 420, '#0e1018', 'rx="14"')}${R(1200, 320, 600, 360, '#eef2f8')}${R(1200, 320, 600, 60, scr[1])}${FONT()}
    ${T(1500, 362, 34, '#fff', scr[0], 'text-anchor="middle"')}${T(1500, 470, screen === 'own' ? 56 : 36, '#1a1e28', scr[2], 'text-anchor="middle"')}${T(1500, 540, 30, screen === 'own' ? '#d83a3a' : '#5a6478', scr[3], 'text-anchor="middle"')}
    ${screen === 'own' ? `${R(1260, 590, 220, 64, '#3aa860', 'rx="10"')}${T(1370, 634, 30, '#fff', 'รับสาย', 'text-anchor="middle"')}${R(1520, 590, 220, 64, '#d83a3a', 'rx="10"')}${T(1630, 634, 30, '#fff', 'ปฏิเสธ', 'text-anchor="middle"')}` : screen === 'log' ? `${R(1260, 590, 480, 64, '#3a6ab8', 'rx="10"')}${T(1500, 634, 30, '#fff', '▶ ฟังเสียงบันทึก', 'text-anchor="middle"')}` : ''}
    ${R(1460, 720, 80, 100, '#0e1018')}${R(1380, 800, 240, 20, '#0e1018')}
    ${R(160, 760, 220, 70, '#2a2a30', 'rx="12"')}${R(180, 740, 180, 30, '#3a3a40', 'rx="10"')}
    ${R(500, 740, 70, 80, '#c8c8c0', 'rx="8"')}
    ${headset === 'down' ? `<g transform="translate(760,780)"><path d="M-90,0 C-90,-80 90,-80 90,0" stroke="#2a2a30" stroke-width="12" fill="none" transform="scale(1,-1) translate(0,-30)"/><rect x="-104" y="-10" width="28" height="44" rx="10" fill="#2a2a30"/><rect x="76" y="-10" width="28" height="44" rx="10" fill="#2a2a30"/></g>` : ''}`;
  return {
    layers: [{ id: 'back', depth: 0.4, svg: back }, 'ACTORS', { id: 'desk', depth: 1.0, svg: desk }],
    tint: { color: '#0a1428', op: 0.25 }, lights: [{ x: 1500, y: 500, r: 700, color: screen === 'own' ? '#ff6a5a' : '#cfe4ff', op: 0.22, flicker: screen === 'own' ? 0.3 : 0 }],
    fx: { dust: 8 }, shadows: false,
  };
}
function officeExt({ time = 'night' } = {}) { // office tower from the street; one floor lit at night
  const dawn = time === 'dawn';
  const far = `${grad('sky', dawn ? [[0, '#3a3a6a'], [0.6, '#d8889a'], [1, '#f4c08a']] : [[0, '#05070e'], [1, '#1a1e34']])}${FULL('url(#sky)')}
    ${R(1500, 200, 300, 800, dawn ? '#4a4a64' : '#0e1018')}${R(80, 300, 260, 700, dawn ? '#4a4a64' : '#0e1018')}`;
  const tower = `${R(560, -54, 800, 1100, dawn ? '#5a5a74' : '#161a26')}${Array.from({ length: 14 }, (_, r) => Array.from({ length: 8 }, (_, c) => R(600 + c * 96, 20 + r * 72, 70, 44, r === 6 ? (dawn ? '#f2e0b0' : '#bfe0ff') : dawn ? '#6a6a84' : '#0a0c14', r === 6 ? '' : 'opacity=".9"')).join('')).join('')}
    ${R(-96, 1000, LW, 200, dawn ? '#4a4a54' : '#14161c')}${R(-96, 990, LW, 14, '#c8b040', 'opacity=".5"')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'tower', depth: 0.7, svg: tower }, 'ACTORS'],
    tint: dawn ? { color: '#4a3a5a', op: 0.1 } : { color: '#0a1428', op: 0.3 }, lights: [{ x: 960, y: 470, r: 700, color: dawn ? '#ffd8a0' : '#bfe0ff', op: 0.2 }], fx: { dust: 10 }, shadows: false,
  };
}


// ---- EP28 Thai time-telling kit ----
function drumTower({ time = 'day' } = {}) { // old town square with a tall wooden drum tower (drum above, gong below)
  const night = time === 'night', dusk = time === 'dusk', dawn = time === 'dawn';
  const sky = night ? [[0, '#070a18'], [1, '#1e2238']] : dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : dawn ? [[0, '#5a6aa0'], [0.6, '#e8a8a0'], [1, '#f8d8b0']] : [[0, '#7fa6d0'], [1, '#f0e4cc']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}${night ? `<circle cx="1600" cy="160" r="50" fill="#f4f0d8"/>${Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 173) % 2000 - 40}" cy="${(i * 97) % 420}" r="${1 + (i % 3)}" fill="#fff" opacity=".7"/>`).join('')}` : ''}
    <g filter="url(#b3)">${[200, 520, 1500, 1800].map((x, i) => palm(x, 600, 220 + (i % 2) * 40, night ? '#0a0c14' : '#4a5a3a')).join('')}
    ${[[380, 600], [1640, 610]].map(([x, y]) => `<path d="M${x - 140},${y - 100} L${x},${y - 190} L${x + 140},${y - 100} Z" fill="${night ? '#14141e' : '#8a4a2a'}"/>${R(x - 120, y - 100, 240, 100, night ? '#1a1a24' : '#b8946a')}`).join('')}</g>`;
  const wood = night ? '#2a1e18' : '#7a4a2a', wood2 = night ? '#1e1610' : '#5a3420';
  const tower = `${R(-96, 600, LW, 600, night ? '#1a1c22' : dusk ? '#a87a5a' : '#c8b088')}
    ${[780, 1140].map((x) => R(x - 14, 160, 28, 760, wood)).join('')}${R(740, 520, 440, 22, wood2)}${R(740, 160, 440, 22, wood2)}
    <path d="M700,170 L960,40 L1220,170 Z" fill="${night ? '#2a1414' : '#a8402a'}"/><path d="M700,170 L960,40 L1220,170" stroke="#d9a531" stroke-width="6" fill="none"/>
    <g transform="translate(960,350)"><rect x="-120" y="-110" width="240" height="220" rx="40" fill="${night ? '#5a2a1a' : '#a8402a'}"/><ellipse cx="0" cy="-110" rx="120" ry="30" fill="${night ? '#c8b088' : '#efe0c0'}"/><ellipse cx="0" cy="110" rx="120" ry="30" fill="${night ? '#4a1e14' : '#8a3020'}"/>${Array.from({ length: 10 }, (_, i) => `<circle cx="${-108 + i * 24}" cy="-96" r="4" fill="#d9a531"/>`).join('')}</g>
    <g transform="translate(960,700)"><path d="M-110,-110 L110,-110" stroke="${wood2}" stroke-width="14"/><path d="M0,-110 L0,-70" stroke="#3a2a1a" stroke-width="6"/><circle r="80" cy="10" fill="#c8962e" stroke="#7a5a18" stroke-width="8"/><circle r="26" cy="10" fill="#e0b13a" stroke="#7a5a18" stroke-width="6"/></g>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'tower', depth: 0.75, svg: tower }, 'ACTORS'],
    tint: night ? { color: '#0a1428', op: 0.4 } : dusk ? { color: '#4a2a3a', op: 0.12 } : { color: '#f0e0c0', op: 0.05 },
    lights: night ? [{ x: 960, y: 500, r: 600, color: '#ffb060', op: 0.18, flicker: 0.2 }] : [{ x: 1600, y: 150, r: 900, color: '#fff0d0', op: 0.22 }],
    fx: { dust: 30 }, shadows: !night,
  };
}
function clockDial({ hl = 'all' } = {}) { // 24-hour dial, coloured by the six-hour Thai periods; hl picks which period to light up
  const P = [['ti', 1, 5, '#3a3a8a', 'ตี'], ['chao', 6, 11, '#e8a030', 'โมงเช้า'], ['bai', 13, 18, '#d86a3a', 'บ่าย / โมงเย็น'], ['thum', 19, 23, '#5a3a8a', 'ทุ่ม']];
  const cx = 960, cy = 560, r1 = 420, r0 = 250;
  const arc = (h0, h1, c, on) => { const a0 = ((h0 - 0.5) / 24) * 2 * Math.PI - Math.PI / 2, a1 = ((h1 + 0.5) / 24) * 2 * Math.PI - Math.PI / 2, lg = a1 - a0 > Math.PI ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
    return `<path d="M${p(r0, a0)} L${p(r1, a0)} A${r1},${r1} 0 ${lg} 1 ${p(r1, a1)} L${p(r0, a1)} A${r0},${r0} 0 ${lg} 0 ${p(r0, a0)} Z" fill="${c}" opacity="${on ? 1 : 0.22}" stroke="#f6ecd2" stroke-width="6"/>`; };
  const word = (h) => h === 0 ? 'เที่ยงคืน' : h === 12 ? 'เที่ยง' : h < 6 ? `ตี${h}` : h < 12 ? (h === 6 ? '6 โมงเช้า' : h === 7 ? '7 โมง' : `${h - 6} โมง`) : h < 16 ? `บ่าย${h === 13 ? 'โมง' : h - 12}` : h < 19 ? `${h - 12} โมงเย็น` : `${h - 18} ทุ่ม`;
  const isOn = (h) => hl === 'all' || P.some(([k, a, b]) => k === hl && h >= a && h <= b) || (hl === 'noon' && (h === 12 || h === 0));
  const bg = `${grad('bgc', [[0, '#2a2438'], [1, '#14121e']])}${FULL('url(#bgc)')}
    <circle cx="${cx}" cy="${cy}" r="${r1 + 40}" fill="#f6ecd2"/>${P.map(([k, a, b, c]) => arc(a, b, c, hl === 'all' || hl === k)).join('')}${arc(0, 0, '#1a1a2a', isOn(0))}${arc(12, 12, '#e8c040', isOn(12))}
    <circle cx="${cx}" cy="${cy}" r="${r0 - 10}" fill="#f6ecd2"/>${FONT()}
    ${Array.from({ length: 24 }, (_, h) => { const a = (h / 24) * 2 * Math.PI - Math.PI / 2, rr = (r0 + r1) / 2; return `<text x="${(cx + rr * Math.cos(a)).toFixed(1)}" y="${(cy + rr * Math.sin(a) + 10).toFixed(1)}" font-family="Kanit" font-weight="700" font-size="${isOn(h) ? 26 : 22}" fill="#fff" opacity="${isOn(h) ? 1 : 0.55}" text-anchor="middle">${word(h)}</text>`; }).join('')}
    ${Array.from({ length: 24 }, (_, h) => { const a = (h / 24) * 2 * Math.PI - Math.PI / 2; return `<text x="${(cx + (r1 + 22) * Math.cos(a)).toFixed(1)}" y="${(cy + (r1 + 22) * Math.sin(a) + 8).toFixed(1)}" font-family="Kanit" font-weight="600" font-size="20" fill="#5a4a3a" text-anchor="middle">${String(h).padStart(2, '0')}:00</text>`; }).join('')}
    ${T(cx, cy - 20, 54, '#3a2a1e', 'นาฬิกาไทย', 'text-anchor="middle"')}${T(cx, cy + 40, 32, '#7a6a5a', '4 ช่วง ช่วงละ 6 ชั่วโมง', 'text-anchor="middle"')}`;
  return { layers: [{ id: 'dial', depth: 1.0, svg: bg }, 'ACTORS'], tint: { color: '#000', op: 0 }, lights: [], fx: { dust: 10 }, shadows: false };
}


// ---- EP29 Thermopylae kit ----
export const GR = (lon, lat) => [Math.round((lon - 19) * 175), Math.round((42 - lat) * 154)];
function mapGreece({ cities = [] } = {}) {
  const P3 = (a) => a.map(([lo, la]) => GR(lo, la).join(',')).join(' ');
  const MAIN = [[18, 43], [19.4, 41.8], [19.5, 40.9], [20.0, 39.7], [20.6, 39.1], [21.1, 38.6], [21.6, 38.35], [22.4, 38.2], [22.95, 37.95], [23.4, 37.95], [24.02, 37.65], [24.05, 38.15], [23.55, 38.5], [22.95, 38.85], [22.6, 38.85], [22.8, 39.0], [23.3, 39.15], [22.9, 39.4], [23.1, 39.9], [22.6, 40.4], [22.9, 40.6], [23.7, 40.2], [24.0, 40.5], [24.4, 40.9], [25.5, 40.9], [26.0, 40.8], [26.6, 40.6], [26.2, 40.05], [26.4, 40.0], [26.1, 39.5], [26.9, 39.5], [26.7, 38.9], [26.3, 38.6], [27.0, 38.4], [26.5, 38.2], [27.2, 37.9], [27.3, 37.3], [28.0, 36.8], [29.0, 36.6], [31, 36.4], [31, 43]];
  const PELO = [[21.3, 38.2], [21.1, 37.8], [21.6, 37.3], [21.7, 36.8], [22.1, 37.0], [22.4, 36.4], [22.8, 36.8], [23.1, 36.45], [23.2, 37.0], [22.9, 37.5], [23.2, 37.6], [23.0, 37.9], [22.5, 38.1], [21.8, 38.3]];
  const EUB = [[22.8, 38.95], [23.6, 38.6], [24.3, 38.1], [24.6, 38.0], [24.0, 38.5], [23.4, 39.0], [23.0, 39.05]];
  const CRETE = [[23.5, 35.6], [24.5, 35.3], [26.3, 35.2], [26.2, 34.9], [24.5, 34.8], [23.5, 35.2]];
  const poly = (a) => `<polygon points="${P3(a)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5" stroke-linejoin="round"/>`;
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}`;
  const CT = { athens: [23.73, 37.98, 'เอเธนส์'], sparta: [22.43, 37.07, 'สปาร์ตา'], thermo: [22.53, 38.8, 'เทอร์มอพิลี'], salamis: [23.48, 37.9, 'ซาลามิส'], sardis: [28.04, 38.49, 'ซาร์ดิส'], hellespont: [26.4, 40.2, 'ช่องแคบเฮลเลสปอนต์'], troy: [26.24, 39.96, 'ทรอย'], mycenae: [22.75, 37.73, 'ไมซีนี'] };
  const lab = `${FONT()}${T(...GR(21.6, 39.6), 50, '#5a3a24', 'กรีซ', 'opacity=".75"')}${T(...GR(28.4, 39.6), 46, '#5a3a24', 'จักรวรรดิเปอร์เซีย', 'opacity=".75" text-anchor="middle"')}${T(...GR(25.2, 37.4), 36, '#3a5a5a', 'ทะเลอีเจียน', 'opacity=".8"')}
    ${cities.map((k) => { const [lo, la, th] = CT[k]; const [x, y] = GR(lo, la); const col = k === 'sardis' ? '#6a3a8a' : k === 'thermo' || k === 'troy' ? '#b23a2a' : '#3a2a1e';
      return `<circle cx="${x}" cy="${y}" r="13" fill="${col}" stroke="#f6ecd2" stroke-width="4"/><text x="${x + (k === 'salamis' ? -20 : 22)}" y="${y + (k === 'salamis' ? 40 : 12)}" font-family="Kanit" font-weight="700" font-size="34" fill="#2a1a10" stroke="#f6ecd2" stroke-width="8" paint-order="stroke" text-anchor="${k === 'salamis' ? 'end' : 'start'}">${th}</text>`; }).join('')}`;
  const land = `${poly(MAIN)}${poly(PELO)}${poly(EUB)}${poly(CRETE)}<rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>`;
  return {
    layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: land + lab }, 'ACTORS'],
    tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false,
  };
}
function thermoPass({ mode = 'day' } = {}) { // the narrow pass: cliffs on the left, the sea on the right; wall = old Phocian wall; night; today = monument and road
  const night = mode === 'night', dusk = mode === 'dusk', today = mode === 'today';
  const sky = night ? [[0, '#070a18'], [1, '#1e2238']] : dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : [[0, '#7aa8d8'], [1, '#eef0e8']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}${today ? `${R(-96, 520, LW, 80, '#a8b07a')}` : `${grad('sea', night ? [[0, '#1a2a3a'], [1, '#0e1824']] : dusk ? [[0, '#a8708a'], [1, '#5a4a6a']] : [[0, '#5a90b8'], [1, '#3a6a98']])}<path d="M900,520 L2016,520 L2016,900 L1100,900 Z" fill="url(#sea)"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${1150 + (i % 4) * 220},${560 + Math.floor(i / 4) * 100} q40,-12 80,0" stroke="#e8f0f4" stroke-width="4" fill="none" opacity=".4"/>`).join('')}`}`;
  const rock = night ? '#3a3440' : dusk ? '#6a4a4a' : '#9a8a72', rock2 = night ? '#2a2430' : dusk ? '#4a3434' : '#7a6a56';
  const mid = `<path d="M-96,-60 L700,-60 C760,120 820,300 860,520 C880,640 940,760 1000,900 L-96,900 Z" fill="${rock}"/><path d="M-96,-60 L300,-60 C380,200 420,400 460,900 L-96,900 Z" fill="${rock2}"/>
    ${Array.from({ length: 8 }, (_, i) => `<path d="M${120 + i * 90},${100 + i * 90} l60,-20" stroke="#000" stroke-opacity=".12" stroke-width="6"/>`).join('')}
    ${[[120, 200], [260, 120], [520, 300], [640, 520]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="50" fill="${night ? '#2a3a30' : '#5a6a3a'}"/>`).join('')}
    ${grad('pth', night ? [[0, '#2a2620'], [1, '#1a1814']] : [[0, '#c8b088'], [1, '#a8906a']])}<path d="M-96,880 L2016,880 L2016,1200 L-96,1200 Z" fill="url(#pth)"/>
    ${mode === 'wall' ? `${Array.from({ length: 9 }, (_, i) => R(-96 + i * 130, 760 + (i % 2) * 6, 124, 120, night ? '#3a3430' : '#b8a888', 'stroke="#6a5a48" stroke-width="4"')).join('')}` : ''}
    ${today ? `${R(1200, 620, 260, 280, '#b8b0a0')}<g transform="translate(1330,620)"><circle cy="-150" r="40" fill="#5a5a50"/><path d="M-40,-110 L40,-110 L50,0 L-50,0 Z" fill="#5a5a50"/><path d="M40,-100 L90,-260" stroke="#5a5a50" stroke-width="10"/><circle cx="-60" cy="-60" r="44" fill="#4a4a40"/></g>${R(-96, 960, LW, 70, '#4a4a4a')}${Array.from({ length: 10 }, (_, i) => R(-60 + i * 210, 990, 90, 10, '#f2e8c0')).join('')}` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.75, svg: mid }, 'ACTORS'],
    tint: night ? { color: '#0a1428', op: 0.22 } : dusk ? { color: '#4a2030', op: 0.14 } : { color: '#f0e0c0', op: 0.05 },
    lights: night ? [{ x: 1500, y: 160, r: 900, color: '#c8d8ff', op: 0.22 }, { x: 600, y: 900, r: 700, color: '#ff9a4a', op: 0.14, flicker: 0.2 }] : [{ x: 1600, y: 150, r: 900, color: '#fff0d0', op: dusk ? 0.3 : 0.22 }],
    fx: { dust: night ? 15 : 40, fog: dusk ? 0.1 : 0 }, shadows: !night,
  };
}
function persianCamp({ time = 'day' } = {}) { // the vast Persian camp on the plain: endless tents and banners, a royal canopy
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : [[0, '#8ab0d0'], [1, '#f0e4cc']])}${FULL('url(#sky)')}<g filter="url(#b3)">${ridge(291, 480, 90, dusk ? '#5a3a4a' : '#8a9a7a')}</g>`;
  const tent = (x, y, k, c) => `<path d="M${x - 60 * k},${y} L${x},${y - 70 * k} L${x + 60 * k},${y} Z" fill="${c}"/><path d="M${x},${y - 70 * k} L${x},${y - 100 * k}" stroke="#5a3a20" stroke-width="${3 * k}"/><path d="M${x},${y - 100 * k} l${22 * k},${8 * k} l-${22 * k},${8 * k} Z" fill="#b8282a"/>`;
  const ground = `${grad('gr', dusk ? [[0, '#9a6a4a'], [1, '#6a4a30']] : [[0, '#c8b080'], [1, '#a89060']])}${R(-96, 560, LW, 640, 'url(#gr)')}
    ${Array.from({ length: 3 }, (_, r) => Array.from({ length: 9 - r * 2 }, (_, i) => tent(-40 + i * (240 + r * 120) + (r % 2) * 110, 610 + r * 90, 0.6 + r * 0.35, ['#e8d8b0', '#d8b888', '#c8a8d0', '#e8c0a0'][(i + r) % 4])).join('')).join('')}
    <path d="M1300,880 L1700,880 L1660,760 L1340,760 Z" fill="#6a3a8a"/><path d="M1320,760 L1500,690 L1680,760 Z" fill="#d9a531"/>${[1340, 1660].map((x) => R(x - 6, 760, 12, 130, '#d9a531')).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.14 } : { color: '#f0e0c0', op: 0.05 },
    lights: [{ x: 1600, y: dusk ? 450 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.25 }], fx: { dust: 50 }, shadows: true,
  };
}


// ---- EP30 Krai Thong & Chalawan kit ----
function crocCave({ mode = 'palace' } = {}) { // the crocodile king's cave under the river: palace (crystal lit, human form) / dark / dive (looking down through water)
  const dark = mode === 'dark', dive = mode === 'dive';
  if (dive) {
    const far = `${grad('uw', [[0, '#5aa0a8'], [0.5, '#2a6a78'], [1, '#0e2a3a']])}${FULL('url(#uw)')}
      ${Array.from({ length: 7 }, (_, i) => `<path d="M${100 + i * 280},-60 L${40 + i * 280},1200 L${140 + i * 280},1200 Z" fill="#e8ffff" opacity=".07"/>`).join('')}
      ${Array.from({ length: 30 }, (_, i) => `<circle cx="${(i * 233) % 1980}" cy="${(i * 157) % 1100}" r="${4 + (i % 4) * 3}" fill="none" stroke="#dff" stroke-width="2" opacity=".35"/>`).join('')}`;
    const mid = `<path d="M-96,980 C300,940 700,1000 1100,960 C1500,930 1800,990 2016,960 L2016,1200 L-96,1200 Z" fill="#1a3030"/>
      ${[[200, 980], [520, 1000], [1600, 970], [1820, 990]].map(([x, y]) => `<path d="M${x},${y} q-20,-120 10,-240 q-30,120 30,240" fill="#2a5a3a"/>`).join('')}
      <path d="M1200,1000 C1200,860 1500,820 1640,1000 Z" fill="#081418"/><ellipse cx="1420" cy="960" rx="120" ry="60" fill="#3affc8" opacity=".25" filter="url(#b12)"/>`;
    return { layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
      tint: { color: '#0a3a4a', op: 0.2 }, lights: [{ x: 600, y: 0, r: 900, color: '#bbffff', op: 0.2 }, { x: 1420, y: 940, r: 400, color: '#3affc8', op: 0.3 }], fx: { dust: 60 }, shadows: false };
  }
  const far = `${grad('cv', dark ? [[0, '#0a1414'], [1, '#050a0a']] : [[0, '#1a3a3a'], [1, '#0e2222']])}${FULL('url(#cv)')}
    <path d="M-96,-60 L2016,-60 L2016,200 C1700,320 1400,160 1100,260 C800,360 500,180 200,300 C60,350 -40,300 -96,320 Z" fill="#0a1818"/>
    ${Array.from({ length: 9 }, (_, i) => `<path d="M${40 + i * 230},${200 + (i % 3) * 40} l26,${120 + (i % 2) * 60} l26,-${120 + (i % 2) * 60} Z" fill="#0a1818"/>`).join('')}`;
  const mid = `${grad('flr', [[0, '#2a4a40'], [1, '#14241e']])}${R(-96, 860, LW, 340, 'url(#flr)')}
    ${[300, 1620].map((x) => `${R(x - 40, 380, 80, 500, '#5a6a5a')}${R(x - 60, 360, 120, 40, '#d9a531')}${R(x - 60, 860, 120, 30, '#d9a531')}`).join('')}
    <path d="M700,860 L1220,860 L1180,780 L740,780 Z" fill="#d9a531"/><path d="M760,780 L1160,780 L1120,560 L800,560 Z" fill="#3a6a4a" stroke="#d9a531" stroke-width="8"/>
    ${dark ? '' : `<g transform="translate(960,470)"><circle r="120" fill="#3affc8" opacity=".25" filter="url(#b12)"/><path d="M0,-70 L46,0 L0,70 L-46,0 Z" fill="#bfffee" stroke="#fff" stroke-width="4"/><path d="M0,-70 L0,70 M-46,0 L46,0" stroke="#7affd8" stroke-width="3"/></g>`}
    ${Array.from({ length: 16 }, (_, i) => `<circle cx="${(i * 271) % 1980}" cy="${(i * 173) % 700}" r="${3 + (i % 3) * 3}" fill="none" stroke="#9ff" stroke-width="2" opacity=".3"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: { color: '#0a3a3a', op: dark ? 0.35 : 0.15 },
    lights: dark ? [{ x: 960, y: 500, r: 400, color: '#3affc8', op: 0.1 }] : [{ x: 960, y: 470, r: 700, color: '#3affc8', op: 0.35, flicker: 0.1 }],
    fx: { dust: 40 }, shadows: false,
  };
}
function phichitPark({ time = 'day' } = {}) { // a riverside park today with a giant crocodile statue and a sign
  const dusk = time === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3d2a4a'], [0.5, '#c46a4a'], [1, '#f2b27a']] : [[0, '#7ab0e0'], [1, '#eef4f0']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${blobs(77, 30, [-96, 2016], [470, 540], [40, 80], dusk ? '#3a3a30' : '#4f8a4a')}</g>`;
  const croc = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-300,-20 C-200,-40 -150,-90 0,-100 C120,-104 200,-90 260,-70 C300,-60 330,-50 360,-36 L360,-20 C300,-12 200,0 -300,-4 Z" fill="#5a8a4a" stroke="#2a4a2a" stroke-width="6"/>
    ${Array.from({ length: 10 }, (_, i) => `<path d="M${-200 + i * 40},${-74 - (i > 2 && i < 8 ? 20 : 0)} l14,-22 l14,22 Z" fill="#3a6a32"/>`).join('')}<circle cx="250" cy="-96" r="22" fill="#5a8a4a" stroke="#2a4a2a" stroke-width="5"/><circle cx="254" cy="-98" r="10" fill="#f2d040"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${280 + i * 13},-40 l5,10 l5,-10 Z" fill="#fff"/>`).join('')}</g>`;
  const ground = `${grad('gr', dusk ? [[0, '#5a6a3a'], [1, '#3a4a2a']] : [[0, '#8ac06a'], [1, '#5a9a4a']])}${R(-96, 560, LW, 640, 'url(#gr)')}
    ${grad('rw', [[0, '#7ab0c0'], [1, '#4a8090']])}<path d="M-96,600 C400,620 900,590 1300,610 L1300,680 C900,660 400,690 -96,670 Z" fill="url(#rw)"/>
    ${R(1050, 760, 640, 140, '#c8c0b0', 'stroke="#8a8270" stroke-width="5"')}${croc(1370, 760, 1.0)}
    ${R(300, 700, 14, 200, '#5a4a3a')}${R(180, 640, 260, 90, '#2a6a8a', 'rx="10"')}${FONT()}${T(310, 700, 40, '#fff', 'บึงสีไฟ', 'text-anchor="middle"')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.14 } : { color: '#f0e0c0', op: 0.04 },
    lights: [{ x: 1600, y: dusk ? 450 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.22 }], fx: { dust: 20 }, shadows: true,
  };
}


// ---- EP31 Zheng He kit ----
export const IO = (lon, lat) => [Math.round((lon - 36) * 21.5), Math.round((38 - lat) * 21.5)];
function mapIO({ routes = false } = {}) { // Indian Ocean & South China Sea, 36E-125E, 38N to -12S
  const P = (a) => a.map(([lo, la]) => IO(lo, la).join(',')).join(' ');
  const ASIA = [[36, 38], [36, 33], [34.5, 29.5], [39, 22], [42.8, 14], [43.5, 12.7], [45, 13], [52, 16.5], [56, 18], [59.8, 22.5], [56.3, 26], [56.5, 27.2], [52, 27.8], [50, 30], [48, 30], [50.5, 26.5], [51.5, 24], [54, 24.2], [56.2, 26.2], [57.5, 25.6], [61.6, 25.2], [66.6, 25.4], [68.5, 23.5], [70.2, 22.5], [72.8, 21], [73, 17], [74.5, 13], [76.3, 9.6], [77.5, 8.1], [78.2, 9], [79.8, 10.3], [80.2, 13.5], [80.3, 15.8], [82.3, 16.6], [86.5, 19.8], [87, 21.6], [90.5, 22], [92.3, 20.6], [94.3, 16.2], [95.4, 15.7], [97.6, 16.4], [98.6, 13.2], [98.5, 9.5], [98.3, 7.8], [100.3, 5.5], [101.3, 2.8], [103.5, 1.3], [104.2, 1.4], [103.4, 4.5], [102.2, 6.2], [100.3, 7.6], [100.0, 9.3], [99.2, 10.5], [100.0, 12.6], [100.5, 13.5], [101.0, 12.7], [102.6, 12.1], [104.8, 8.6], [106.8, 10.4], [109.2, 11.8], [109.4, 13], [108.7, 15.5], [106.6, 17.5], [105.7, 19], [106.7, 20.7], [108.2, 21.5], [110.5, 21.2], [113.5, 22.5], [116.5, 23], [119.5, 25.8], [121.5, 28], [122, 30.8], [120.5, 33.5], [119.2, 35], [125, 38]];
  const AFR = [[36, 0], [36, -12], [40.4, -12], [40.4, -10.5], [39.3, -6.8], [39.6, -4.8], [41, -2], [43.5, 0.5], [46.5, 2.5], [49, 6], [51.2, 11.8], [48.5, 11.3], [44.5, 10.4], [43.3, 11.5], [42.5, 13], [41, 14.5], [38.7, 18], [37.2, 21.5], [36, 22]];
  const SL = [[79.9, 9.8], [79.8, 7], [80.6, 5.9], [81.8, 7.4], [80.8, 9.3]], SUM = [[95.2, 5.6], [97.5, 5.2], [100.4, 2.2], [104.5, -1.5], [106, -3.5], [106, -6], [102, -4], [100, -1], [98.6, 1.7], [96.9, 3.6]];
  const JAVA = [[105.2, -6.8], [108, -6.2], [111, -6.5], [114.5, -7.7], [114.4, -8.7], [110.5, -8.2], [106, -7.4]], BOR = [[109, 1.5], [109.6, -1], [111, -3], [114.5, -3.8], [116.5, -2], [118, 1], [119, 5], [117, 7], [115.5, 5], [113, 3.2], [111, 1.7]];
  const TW = [[120.1, 23], [121, 22], [121.9, 24.6], [121.5, 25.3], [120.7, 24.6]], LUZ = [[120, 16], [120.6, 14.4], [121.8, 13.8], [124, 12.5], [124.2, 14], [122.5, 18.4], [120.6, 18.5]];
  const poly = (a) => `<polygon points="${P(a)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5" stroke-linejoin="round"/>`;
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}`;
  const CT = { nanjing: [118.8, 32.05, 'หนานจิง', 'start'], champa: [109.2, 13.8, 'จามปา', 'start'], ayutthaya: [100.57, 14.35, 'อยุธยา', 'end'], malacca: [102.25, 2.2, 'มะละกา', 'end'], calicut: [75.78, 11.25, 'กาลิกัต', 'end'], hormuz: [56.3, 27.1, 'ฮอร์มุซ', 'end'], mogadishu: [45.3, 2.05, 'โมกาดิชู', 'end'], malindi: [40.1, -3.2, 'มาลินดี', 'start'] };
  const lab = `${FONT()}${T(...IO(104, 30), 50, '#5a3a24', 'จีน (ราชวงศ์หมิง)', 'opacity=".75" text-anchor="middle"')}${T(...IO(78, 25), 44, '#5a3a24', 'อินเดีย', 'opacity=".7" text-anchor="middle"')}${T(...IO(40, 5), 40, '#5a3a24', 'แอฟริกา', 'opacity=".7"')}${T(...IO(72, 0), 42, '#3a5a5a', 'มหาสมุทรอินเดีย', 'opacity=".8" text-anchor="middle"')}
    ${Object.entries(CT).map(([k, [lo, la, th, an]]) => { const [x, y] = IO(lo, la); return `<circle cx="${x}" cy="${y}" r="11" fill="${k === 'nanjing' ? '#b23a2a' : '#3a2a1e'}" stroke="#f6ecd2" stroke-width="4"/><text x="${x + (an === 'end' ? -18 : 18)}" y="${y + 11}" font-family="Kanit" font-weight="700" font-size="30" fill="#2a1a10" stroke="#f6ecd2" stroke-width="7" paint-order="stroke" text-anchor="${an}">${th}</text>`; }).join('')}`;
  return {
    layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: `${[ASIA, AFR, SL, SUM, JAVA, BOR, TW, LUZ].map(poly).join('')}${lab}<rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>` }, 'ACTORS'],
    tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false,
  };
}
function treasureShip(x, y, k, sails = 9) { // giant 9-masted treasure junk (as described in Ming records)
  return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-500,-120 L520,-140 C510,-40 380,20 0,26 C-380,20 -490,-40 -500,-120 Z" fill="#6a4424" stroke="#2a1a0c" stroke-width="6"/>
    <path d="M-500,-120 L-540,-200 L-380,-140 Z M520,-140 L560,-230 L400,-150 Z" fill="#5a3a1e"/>${R(-470, -160, 960, 30, '#8a5a30')}
    ${Array.from({ length: sails }, (_, i) => { const sx = -420 + i * (860 / (sails - 1)), h = 360 + (i % 2 ? -90 : 40) - Math.abs(i - (sails - 1) / 2) * 30;
      return `<path d="M${sx},-150 L${sx},${-150 - h}" stroke="#3a2a1a" stroke-width="7"/><path d="M${sx - 36},${-170 - h * 0.92} L${sx + 36},${-170 - h * 0.92} L${sx + 42},-180 L${sx - 42},-180 Z" fill="${i % 2 ? '#c8602a' : '#b8402a'}" stroke="#5a1a10" stroke-width="4"/>${Array.from({ length: 5 }, (_, j) => `<path d="M${sx - 38},${-180 - (h * 0.82 * (j + 1)) / 6} L${sx + 38},${-180 - (h * 0.82 * (j + 1)) / 6}" stroke="#5a1a10" stroke-width="3"/>`).join('')}`; }).join('')}
    <circle cx="430" cy="-90" r="22" fill="#f2e8c0" stroke="#2a1a0c" stroke-width="4"/><circle cx="436" cy="-90" r="9" fill="#1a1a10"/></g>`;
}
function caravel(x, y, k) {
  return `<g transform="translate(${x},${y}) scale(${k})"><path d="M-110,-40 L120,-50 C110,-10 60,10 0,12 C-60,10 -100,-10 -110,-40 Z" fill="#7a5030" stroke="#2a1a0c" stroke-width="4"/>
    ${[-50, 30].map((sx, i) => `<path d="M${sx},-48 L${sx},${-200 + i * 30}" stroke="#3a2a1a" stroke-width="5"/><path d="M${sx - 40},${-180 + i * 30} Q${sx + 10},${-130 + i * 20} ${sx - 40},-70 L${sx + 40},-70 Q${sx + 60},${-130 + i * 20} ${sx + 40},${-180 + i * 30} Z" fill="#f2ece0" stroke="#8a7a60" stroke-width="3"/>`).join('')}</g>`;
}
function zhSea({ mode = 'fleet' } = {}) { // fleet at sea / compare (scale view) / port (arriving at a tropical port)
  const cmp = mode === 'compare', port = mode === 'port', dusk = mode === 'dusk';
  const far = `${grad('sky', dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : cmp ? [[0, '#e8e0cc'], [1, '#d8ccb0']] : [[0, '#6aa0d8'], [1, '#e8f0ec']])}${FULL('url(#sky)')}
    ${cmp ? '' : `${grad('sea', dusk ? [[0, '#a8708a'], [1, '#3a3a5a']] : [[0, '#4a90b8'], [1, '#2a5a88']])}${R(-96, 560, LW, 640, 'url(#sea)')}${Array.from({ length: 16 }, (_, i) => `<path d="M${-60 + (i % 6) * 360},${620 + Math.floor(i / 6) * 150} q50,-14 100,0" stroke="#e8f0f4" stroke-width="5" fill="none" opacity=".4"/>`).join('')}`}
    ${port ? `${R(-96, 520, 900, 120, '#c8b080')}${Array.from({ length: 6 }, (_, i) => `<path d="M${-40 + i * 140},520 q20,-160 0,-220" stroke="#6a5030" stroke-width="12" fill="none"/><path d="M${-40 + i * 140},300 q-70,10 -100,60 M${-40 + i * 140},300 q70,10 100,60 M${-40 + i * 140},300 q-40,-30 -80,-20 M${-40 + i * 140},300 q40,-30 80,-20" stroke="#3a7a3a" stroke-width="18" fill="none" stroke-linecap="round"/>`).join('')}` : ''}`;
  let mid;
  if (cmp) {
    mid = `${R(-96, 860, LW, 340, '#c8b898')}${treasureShip(900, 860, 1.25)}${caravel(1700, 860, 0.9)}
      ${R(260, 120, 1310, 8, '#3a2a1e')}${R(260, 100, 8, 48, '#3a2a1e')}${R(1562, 100, 8, 48, '#3a2a1e')}${FONT()}${T(915, 90, 44, '#3a2a1e', 'ตามบันทึก: ราว 120 เมตร', 'text-anchor="middle"')}${T(1700, 560, 34, '#3a5a8a', 'เรือโคลัมบัส ~20 ม.', 'text-anchor="middle"')}`;
  } else {
    mid = port ? `${treasureShip(1350, 760, 0.7)}${treasureShip(1820, 640, 0.35)}` : `${treasureShip(500, 620, 0.32)}${treasureShip(1500, 600, 0.28)}${treasureShip(1100, 680, 0.45)}${treasureShip(160, 720, 0.4)}${treasureShip(960, 900, 0.85)}`;
    mid += `${port ? `${grad('pt', [[0, '#a89070'], [1, '#7a6a50']])}<path d="M-96,880 L2016,880 L2016,1200 L-96,1200 Z" fill="url(#pt)"/>${Array.from({ length: 12 }, (_, i) => R(-96 + i * 180, 880, 170, 14, '#6a5038')).join('')}` : ''}`;
  }
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.14 } : { color: '#f0e0c0', op: 0.05 },
    lights: [{ x: 1600, y: dusk ? 450 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.22 }], fx: { dust: cmp ? 10 : 30 }, shadows: port,
  };
}
function mingHall({ mode = 'court' } = {}) { // Ming palace hall: red pillars, gold screen; archive = shelves of scrolls; fire = scrolls burning (soft glow only)
  const arch = mode === 'archive' || mode === 'fire', fire = mode === 'fire';
  const far = `${grad('wall', [[0, '#5a1a14'], [1, '#3a100c']])}${FULL('url(#wall)')}
    ${arch ? Array.from({ length: 4 }, (_, c) => `${R(80 + c * 470, 160, 400, 680, '#4a2a14', 'stroke="#2a1a0c" stroke-width="6"')}${Array.from({ length: 5 }, (_, r) => `${R(80 + c * 470, 280 + r * 130, 400, 14, '#2a1a0c')}${Array.from({ length: 9 }, (_, j) => `<circle cx="${110 + c * 470 + j * 42}" cy="${255 + r * 130}" r="18" fill="#e8d8b0" stroke="#8a6a3a" stroke-width="3"/>`).join('')}`).join('')}`).join('')
      : `${R(560, 180, 800, 560, '#d9a531', 'stroke="#8a6a1a" stroke-width="10"')}${Array.from({ length: 4 }, (_, i) => R(580 + i * 195, 200, 175, 520, '#c8942a', 'stroke="#8a6a1a" stroke-width="4"')).join('')}<path d="M760,400 q100,-80 200,0 q100,80 200,0" stroke="#8a1a1a" stroke-width="16" fill="none"/>`}
    ${[120, 400, 1520, 1800].map((x) => `${R(x - 40, 0, 80, 880, '#a8241a')}${R(x - 50, 0, 100, 30, '#d9a531')}`).join('')}`;
  const flr = `${grad('flr', [[0, '#5a4a3a'], [1, '#2a2018']])}${R(-96, 860, LW, 340, 'url(#flr)')}${Array.from({ length: 8 }, (_, i) => `<path d="M${-96 + i * 300},860 L${-400 + i * 400},1200" stroke="#1a1410" stroke-width="3" opacity=".5"/>`).join('')}
    ${fire ? `<g transform="translate(960,900)"><ellipse rx="180" ry="40" fill="#3a2010"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${-120 + i * 48},0 q-20,-90 10,-${150 + (i % 2) * 60} q20,80 30,150 Z" fill="${i % 2 ? '#ff9a2a' : '#ffd04a'}" opacity=".9"/>`).join('')}</g>` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.4, svg: far }, { id: 'flr', depth: 0.85, svg: flr }, 'ACTORS'],
    tint: { color: '#3a1a10', op: fire ? 0.2 : 0.12 },
    lights: fire ? [{ x: 960, y: 820, r: 700, color: '#ff8a2a', op: 0.4, flicker: 0.3 }] : [{ x: 960, y: 400, r: 900, color: '#ffd080', op: 0.25 }],
    fx: { dust: 25 }, shadows: true,
  };
}


// ---- EP32 old tutoring building kit (fictional) ----
function tutorExt({ time = 'night' } = {}) { // old 5-storey shophouse tutoring school, only the 5th floor lit
  const dawn = time === 'dawn';
  const far = `${grad('sky', dawn ? [[0, '#6a7aa8'], [1, '#f2c8a0']] : [[0, '#05070f'], [1, '#1a1c2c']])}${FULL('url(#sky)')}
    ${[[-96, 300, 360], [1500, 200, 520]].map(([x, y, w]) => R(x, y, w, 900, dawn ? '#5a5a6a' : '#0c0e16')).join('')}`;
  const win = (x, y, lit) => R(x, y, 120, 90, lit ? '#f2e8a8' : dawn ? '#8a8a9a' : '#141620', 'stroke="#2a2a30" stroke-width="5"');
  const mid = `${R(420, 80, 1080, 900, dawn ? '#b8a890' : '#3a3630')}${R(420, 80, 1080, 30, dawn ? '#8a7a64' : '#24201c')}
    ${Array.from({ length: 5 }, (_, f) => Array.from({ length: 6 }, (_, i) => win(470 + i * 170, 130 + f * 160, !dawn && f === 0 && i !== 4)).join('')).join('')}
    ${R(540, 560, 840, 90, dawn ? '#2a4a8a' : '#1a2440', 'rx="8"')}${FONT()}${T(960, 625, 56, dawn ? '#f2e8c0' : '#c8c0a0', 'สถาบันกวดวิชารุ่งอรุณ', 'text-anchor="middle" opacity=".9"')}
    ${R(820, 800, 280, 180, dawn ? '#5a5048' : '#0a0a0c')}${R(-96, 970, LW, 230, dawn ? '#6a6a6a' : '#1a1a1e')}
    ${dawn ? '' : `<circle cx="1530" cy="430" r="10" fill="#ffd860"/>`}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: dawn ? { color: '#f0c8a0', op: 0.08 } : { color: '#0a0c20', op: 0.3 },
    lights: dawn ? [{ x: 960, y: 900, r: 1000, color: '#ffd8a0', op: 0.2 }] : [{ x: 960, y: 170, r: 700, color: '#f2e8a8', op: 0.18, flicker: 0.05 }], fx: { dust: 15 }, shadows: dawn,
  };
}
function tutorRoom({ mode = 'normal' } = {}) { // classroom seen from the front: back wall with clock and door, rows of desks; dark / who (21st student) / empty
  const dark = mode === 'dark' || mode === 'who', who = mode === 'who', empty = mode === 'empty';
  const far = `${grad('wl', dark ? [[0, '#1a2026'], [1, '#10141a']] : [[0, '#d8dcd0'], [1, '#b8bcb0']])}${FULL('url(#wl)')}
    ${R(160, 180, 220, 440, dark ? '#2a2420' : '#8a6a4a', 'stroke="#3a2a1a" stroke-width="6"')}${R(200, 220, 140, 100, dark ? '#0a0c10' : '#c8d8e0')}
    <circle cx="960" cy="200" r="70" fill="${dark ? '#2a2a2a' : '#f2f2ee'}" stroke="#2a2a2a" stroke-width="8"/><path d="M960,200 L960,150 M960,200 L1000,215" stroke="#1a1a1a" stroke-width="7" stroke-linecap="round"/>
    ${R(1300, 140, 520, 300, dark ? '#20242a' : '#e8ecd8', 'stroke="#5a5a5a" stroke-width="5"')}${FONT()}${T(1560, 230, 40, dark ? '#5a6050' : '#3a5a3a', 'เป้าหมาย: ติดคณะในฝัน', 'text-anchor="middle"')}
    ${Array.from({ length: 12 }, (_, i) => R(1330 + (i % 6) * 82, 270 + Math.floor(i / 6) * 70, 64, 48, dark ? '#3a3a40' : ['#f2d060', '#8ac0e8', '#f29a9a'][i % 3])).join('')}`;
  const desk = (x, y, k, lamp) => `${R(x - 120 * k, y, 240 * k, 26 * k, dark ? '#2a2420' : '#c8a878')}${R(x - 110 * k, y + 26 * k, 14 * k, 120 * k, '#3a3a3a')}${R(x + 96 * k, y + 26 * k, 14 * k, 120 * k, '#3a3a3a')}${lamp ? `<ellipse cx="${x}" cy="${y}" rx="${100 * k}" ry="${20 * k}" fill="#f2e8a8" opacity=".35"/>` : ''}`;
  const back = `${Array.from({ length: 5 }, (_, i) => desk(300 + i * 330, 700, 0.75, false)).join('')}
    ${who ? `<g opacity=".75"><circle cx="1660" cy="610" r="56" fill="#c8ccd0"/><path d="M1608,690 q52,-40 104,0 L1720,700 L1600,700 Z" fill="#c8ccd0"/><path d="M1620,580 q40,-60 84,0 L1710,650 L1610,650 Z" fill="#1a1a1e"/><circle cx="1660" cy="620" r="70" fill="#dff" opacity=".12"/></g>` : ''}`;
  const front = `${Array.from({ length: 4 }, (_, i) => desk(260 + i * 470, 1010, 1.25, !empty && dark && i === 1)).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.4, svg: far }, { id: 'back', depth: 0.6, svg: back }, 'ACTORS', { id: 'front', depth: 1.05, svg: front }],
    tint: dark ? { color: '#0a1020', op: 0.35 } : { color: '#e8f0e0', op: 0.04 },
    lights: dark ? [{ x: 730, y: 900, r: 420, color: '#f2e8a8', op: 0.25 }, ...(who ? [{ x: 1660, y: 620, r: 240, color: '#bfe8ff', op: 0.18 }] : [])] : [{ x: 960, y: 0, r: 1200, color: '#ffffff', op: 0.15 }],
    fx: { dust: dark ? 20 : 10 }, shadows: false,
  };
}
function tutorScreen({ mode = 'teach' } = {}) { // the recorded video lecture on a TV: teach / look (the teacher stops and stares) / static
  const look = mode === 'look', stat = mode === 'static';
  const far = `${R(-96, -54, LW, 1200, '#1a1c22')}${R(260, 100, 1400, 800, '#0a0a0a', 'rx="20"')}${R(300, 140, 1320, 720, stat ? '#4a4a4a' : '#e8ecf0')}
    ${stat ? Array.from({ length: 120 }, (_, i) => R(300 + ((i * 397) % 1300), 140 + ((i * 211) % 700), 20 + (i % 5) * 8, 4, i % 2 ? '#fff' : '#111', 'opacity=".7"')).join('') : `
    ${R(340, 180, 760, 440, '#f8f8f4', 'stroke="#c8c8c0" stroke-width="4"')}${FONT()}${T(720, 280, 52, '#2a4a8a', 'sin²θ + cos²θ = 1', 'text-anchor="middle"')}${T(720, 380, 40, '#b23a2a', 'ออกสอบทุกปี!', 'text-anchor="middle"')}
    <g transform="translate(1340,${look ? 560 : 600})"><circle cy="-120" r="${look ? 130 : 110}" fill="#e2b48c"/><path d="M-110,-150 q110,-110 220,0 q-110,-60 -220,0" fill="#1a1414"/>
      ${look ? `<circle cx="-40" cy="-120" r="16" fill="#1a1a1a"/><circle cx="40" cy="-120" r="16" fill="#1a1a1a"/><path d="M-20,-60 L20,-60" stroke="#5a3a2a" stroke-width="6"/>` : `<path d="M-50,-120 q10,-10 20,0 M30,-120 q10,-10 20,0" stroke="#1a1a1a" stroke-width="6" fill="none"/><path d="M-24,-70 q24,20 48,0" stroke="#5a3a2a" stroke-width="6" fill="none"/>`}
      <path d="M-150,40 q150,-110 300,0 L160,260 L-160,260 Z" fill="#3a5a8a"/></g>`}
    ${R(-96, 900, LW, 300, '#2a2420')}${R(860, 900, 200, 30, '#3a3a3a')}`;
  return {
    layers: [{ id: 'far', depth: 0.5, svg: far }, 'ACTORS'],
    tint: { color: '#0a1020', op: look || stat ? 0.25 : 0.12 },
    lights: [{ x: 960, y: 500, r: 900, color: stat ? '#c8c8c8' : '#d8e8ff', op: 0.25, flicker: stat ? 0.4 : 0.05 }], fx: { dust: 10 }, shadows: false,
  };
}
function tutorDesk({ mode = 'desk' } = {}) { // ground-floor reception counter with the sign-out book; book / book_own close-ups
  if (mode !== 'desk') {
    const own = mode === 'book_own';
    const rows = [['ภูมิ', '20:58'], ['ฟ้า', '21:01'], ['ต้นข้าว', '21:02'], ['เมย์', '21:05']];
    const far = `${R(-96, -54, LW, 1200, '#3a2a1e')}<g transform="rotate(-3 960 540)">${R(300, 80, 1320, 900, '#f2ead6', 'stroke="#c8b890" stroke-width="6"')}${FONT()}
      ${T(960, 170, 50, '#3a2a1e', 'สมุดลงชื่อออก — ชั้น 5', 'text-anchor="middle"')}${R(360, 200, 1200, 4, '#8a7a60')}
      ${Array.from({ length: 7 }, (_, i) => R(360, 300 + i * 100, 1200, 3, '#c8b8a0')).join('')}
      ${(own ? rows : rows.slice(0, 3)).map(([n, t], i) => `${T(440, 280 + i * 100, 48, i === 3 ? '#8a1a1a' : '#2a3a6a', n, 'font-style="italic"')}${T(1400, 280 + i * 100, 44, i === 3 ? '#8a1a1a' : '#2a3a6a', t)}`).join('')}</g>`;
    return { layers: [{ id: 'far', depth: 0.5, svg: far }, 'ACTORS'], tint: { color: '#2a1a10', op: 0.2 }, lights: [{ x: 960, y: 400, r: 800, color: '#ffe0a0', op: 0.3 }], fx: { dust: 15 }, shadows: false };
  }
  const far = `${R(-96, -54, LW, 1200, '#3a3a34')}${R(-96, 700, LW, 500, '#2a2a26')}${R(1300, 120, 420, 560, '#1a1a1a', 'stroke="#5a5a50" stroke-width="8"')}${R(1330, 150, 360, 500, '#4a4a44')}
    ${FONT()}${T(400, 220, 46, '#d8d0b0', 'ประชาสัมพันธ์', 'text-anchor="middle"')}${R(200, 250, 400, 6, '#8a8270')}
    <circle cx="960" cy="200" r="60" fill="#f2f2ee" stroke="#2a2a2a" stroke-width="7"/><path d="M960,200 L960,160 M960,200 L990,212" stroke="#1a1a1a" stroke-width="6"/>`;
  const counter = `${R(-96, 820, 1300, 380, '#6a4a30', 'stroke="#3a2a1a" stroke-width="6"')}${R(-96, 800, 1300, 30, '#8a6a48')}${R(560, 770, 260, 40, '#f2ead6', 'stroke="#c8b890" stroke-width="4"')}<path d="M820,780 l60,-30" stroke="#2a2a6a" stroke-width="8"/>`;
  return {
    layers: [{ id: 'far', depth: 0.5, svg: far }, 'ACTORS', { id: 'counter', depth: 1.02, svg: counter }],
    tint: { color: '#1a1810', op: 0.2 }, lights: [{ x: 700, y: 300, r: 700, color: '#f2e8b0', op: 0.25, flicker: 0.05 }], fx: { dust: 15 }, shadows: false,
  };
}
function tutorHall({ mode = 'hall' } = {}) { // 5th-floor corridor: doors 501–504, 504 closed with a chained door; lift at the end
  const lift = mode === 'lift';
  const far = `${grad('hw', [[0, '#2a2e34'], [1, '#14161a']])}${FULL('url(#hw)')}
    <path d="M-96,-54 L700,300 L1220,300 L2016,-54 Z" fill="#20242a"/><path d="M-96,1200 L700,760 L1220,760 L2016,1200 Z" fill="#3a3630"/>
    ${R(700, 300, 520, 460, lift ? '#1a1c20' : '#262a30')}
    ${lift ? `${R(780, 360, 360, 400, '#8a8a90', 'stroke="#4a4a50" stroke-width="6"')}${R(950, 360, 20, 400, '#4a4a50')}${R(1180, 480, 30, 60, '#2a2a2a')}<circle cx="1195" cy="510" r="10" fill="#ffd860"/>${FONT()}${T(960, 345, 40, '#f2a020', '5', 'text-anchor="middle"')}` : `${R(860, 430, 200, 330, '#4a3a2a')}${FONT()}${T(960, 410, 34, '#c8c0a0', 'ลิฟต์', 'text-anchor="middle"')}`}
    ${[[160, 380, 1.6, '501'], [460, 420, 1.15, '502'], [1500, 420, 1.15, '503'], [1780, 380, 1.6, '504']].map(([x, y, k, n]) => `<g transform="translate(${x},${y}) scale(${k})">${R(-70, -40, 140, 300, n === '504' ? '#3a2a20' : '#5a4a3a', 'stroke="#2a1a10" stroke-width="5"')}${R(-36, -80, 72, 30, '#d8d0b0')}${T(0, -56, 24, '#2a1a10', n, 'text-anchor="middle"')}${n === '504' ? '<path d="M-70,60 L70,140 M-70,140 L70,60" stroke="#8a8a8a" stroke-width="8"/>' : ''}</g>`).join('')}
    ${Array.from({ length: 4 }, (_, i) => `<rect x="${860 - i * 60}" y="${-20 + i * 70}" width="${200 + i * 120}" height="14" fill="#e8f0e0" opacity="${i === 2 ? 0.15 : 0.6}"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.5, svg: far }, 'ACTORS'],
    tint: { color: '#0a1018', op: 0.3 }, lights: [{ x: 960, y: 200, r: 800, color: '#d8f0e0', op: 0.2, flicker: 0.15 }], fx: { dust: 15 }, shadows: false,
  };
}


// ---- EP33 spoon & fork kit ----
function tableTop({ mode = 'spoonfork' } = {}) { // top-down view of a meal: spoonfork / hands (banana-leaf tray, no cutlery) / knife (western steak set) / chopsticks (noodle bowl) / all
  const wood = `${grad('wd', [[0, '#a87a4a'], [1, '#8a5a30']])}${FULL('url(#wd)')}${Array.from({ length: 9 }, (_, i) => `<path d="M-96,${60 + i * 130} C500,${40 + i * 130} 1400,${90 + i * 130} 2016,${60 + i * 130}" stroke="#6a4424" stroke-width="4" fill="none" opacity=".4"/>`).join('')}`;
  const plate = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#f6f4ee" stroke="#d8d4c8" stroke-width="6"/><circle cx="${x}" cy="${y}" r="${r * 0.72}" fill="none" stroke="#e8e4d8" stroke-width="4"/>`;
  const rice = (x, y, r) => `<ellipse cx="${x - r * 0.25}" cy="${y}" rx="${r * 0.42}" ry="${r * 0.36}" fill="#f8eccc" stroke="#d8c8a0" stroke-width="5"/>${Array.from({ length: 14 }, (_, i) => `<ellipse cx="${x - r * 0.25 + Math.cos(i) * r * 0.3}" cy="${y + Math.sin(i * 1.7) * r * 0.25}" rx="7" ry="3" fill="#e8e4d8"/>`).join('')}`;
  const curry = (x, y, r) => `<ellipse cx="${x + r * 0.3}" cy="${y + 10}" rx="${r * 0.34}" ry="${r * 0.3}" fill="#c8802a"/>${Array.from({ length: 6 }, (_, i) => `<rect x="${x + r * 0.08 + (i % 3) * r * 0.14}" y="${y - r * 0.12 + Math.floor(i / 3) * r * 0.18}" width="${r * 0.1}" height="${r * 0.1}" rx="8" fill="${i % 2 ? '#7a9a3a' : '#e8c8a0'}"/>`).join('')}`;
  const spoon = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><ellipse cy="-150" rx="38" ry="56" fill="#d8dce0" stroke="#8a8e94" stroke-width="5"/><rect x="-9" y="-96" width="18" height="230" rx="9" fill="#d8dce0" stroke="#8a8e94" stroke-width="5"/></g>`;
  const fork = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})">${[-24, -8, 8, 24].map((dx) => `<rect x="${dx - 5}" y="-210" width="10" height="70" rx="5" fill="#d8dce0" stroke="#8a8e94" stroke-width="4"/>`).join('')}<path d="M-30,-150 L30,-150 L12,-100 L-12,-100 Z" fill="#d8dce0" stroke="#8a8e94" stroke-width="5"/><rect x="-9" y="-104" width="18" height="230" rx="9" fill="#d8dce0" stroke="#8a8e94" stroke-width="5"/></g>`;
  const knife = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><path d="M-12,-220 C20,-200 22,-120 14,-90 L-12,-90 Z" fill="#e8ecf0" stroke="#8a8e94" stroke-width="5"/><rect x="-12" y="-92" width="24" height="220" rx="10" fill="#3a2a1e"/></g>`;
  const chop = (x, y, rot) => `<g transform="translate(${x},${y}) rotate(${rot})"><rect x="-8" y="-240" width="12" height="460" rx="5" fill="#c8a060"/><rect x="14" y="-240" width="12" height="460" rx="5" fill="#c8a060"/></g>`;
  let mid = '';
  if (mode === 'spoonfork' || mode === 'all') mid += `${plate(960, 560, 420)}${rice(960, 560, 420)}${curry(960, 560, 420)}${fork(440, 640, -8)}${spoon(1480, 640, 8)}`;
  if (mode === 'hands') mid += `<circle cx="960" cy="560" r="380" fill="#3a7a3a"/><circle cx="960" cy="560" r="330" fill="#5a9a4a"/>${rice(960, 560, 400)}${curry(960, 560, 400)}<ellipse cx="760" cy="760" rx="70" ry="40" fill="#f2f0e8"/><g transform="translate(1440,900)"><path d="M-80,40 C-90,-40 -40,-90 0,-80 C40,-90 90,-40 80,40 Z" fill="#d29a6a"/>${[-50, -18, 14, 46].map((dx, i) => `<rect x="${dx - 14}" y="${-170 + Math.abs(i - 1.5) * 18}" width="28" height="110" rx="14" fill="#d29a6a"/>`).join('')}</g>`;
  if (mode === 'knife') mid += `${plate(960, 560, 420)}<ellipse cx="960" cy="560" rx="240" ry="170" fill="#7a3a24"/><path d="M820,540 q140,-60 280,0" stroke="#5a2a14" stroke-width="10" fill="none"/>${fork(440, 640, -8)}${knife(1480, 640, 8)}`;
  if (mode === 'guava') mid += `${plate(960, 560, 420)}${Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2, x = 960 + Math.cos(a) * 220, y = 560 + Math.sin(a) * 200; return `<g transform="translate(${x},${y}) rotate(${(a * 180) / Math.PI + 90})"><path d="M-60,0 C-60,-70 60,-70 60,0 Z" fill="#a8d060" stroke="#6a9a3a" stroke-width="6"/><path d="M-48,-4 C-48,-54 48,-54 48,-4 Z" fill="#f2f6e0"/></g>`; }).join('')}<circle cx="960" cy="560" r="70" fill="#f2ece0" stroke="#c8402a" stroke-width="8"/><circle cx="960" cy="560" r="54" fill="#d8c8b8"/>${Array.from({ length: 12 }, (_, i) => `<circle cx="${930 + (i % 4) * 20}" cy="${535 + Math.floor(i / 4) * 22}" r="5" fill="#c8402a"/>`).join('')}<g transform="translate(1520,520)"><circle r="120" fill="#a8d060" stroke="#6a9a3a" stroke-width="8"/><path d="M-10,-120 l10,-30 l14,30" fill="#5a4a2a"/></g>`;
  if (mode === 'somtam' || mode === 'somtam_old') { // clay mortar seen from above with pestle; somtam_old = cucumber/mango version (no papaya, no chili)
    const old = mode === 'somtam_old';
    mid += `<circle cx="900" cy="560" r="400" fill="#8a4a2a" stroke="#5a2a14" stroke-width="10"/><circle cx="900" cy="560" r="330" fill="#6a3418"/><circle cx="900" cy="560" r="300" fill="${old ? '#a8a040' : '#c8b060'}" opacity=".35"/>
      ${Array.from({ length: 60 }, (_, i) => { const a = i * 2.4, r = 40 + (i * 37) % 250; const x = 900 + Math.cos(a) * r, y = 560 + Math.sin(a) * r; return `<path d="M${x},${y} q${30 + (i % 5) * 6},${-10 + (i % 7) * 4} ${70 + (i % 4) * 10},${(i % 3) * 8}" stroke="${old ? (i % 2 ? '#c8e0a0' : '#f2d860') : '#d8e8a0'}" stroke-width="12" fill="none" stroke-linecap="round"/>`; }).join('')}
      ${old ? '' : Array.from({ length: 5 }, (_, i) => `<path d="M${780 + i * 60},${420 + (i % 2) * 220} q30,-30 50,0" stroke="#d82a2a" stroke-width="14" fill="none" stroke-linecap="round"/>`).join('')}
      ${[[760, 560], [1040, 480], [960, 700]].map(([x, y]) => `<path d="M${x - 50},${y} a50,50 0 0 1 100,0 Z" fill="#e8402a"/><path d="M${x - 40},${y - 6} a40,40 0 0 1 80,0" fill="#f8c0a0" opacity=".5"/>`).join('')}
      ${Array.from({ length: 4 }, (_, i) => `<rect x="${800 + i * 70}" y="${640 - (i % 2) * 300}" width="90" height="16" rx="8" fill="#5a8a2a" transform="rotate(${-20 + i * 15} ${840 + i * 70} ${640 - (i % 2) * 300})"/>`).join('')}
      <g transform="translate(1380,380) rotate(35)"><rect x="-40" y="-260" width="80" height="520" rx="40" fill="#c89a6a" stroke="#8a6a3a" stroke-width="6"/></g>
      <g transform="translate(1520,820)"><circle r="70" fill="#7ab83a"/><circle r="56" fill="#c8e88a"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0,0 L${Math.cos(i * 0.785) * 54},${Math.sin(i * 0.785) * 54}" stroke="#7ab83a" stroke-width="4"/>`).join('')}</g>`;
  }
  if (mode === 'pepper') { // black peppercorns vs red chilies, side by side on two small dishes
    mid += `${plate(560, 560, 300)}${plate(1360, 560, 300)}${Array.from({ length: 70 }, (_, i) => `<circle cx="${560 + Math.cos(i * 2.4) * (i * 3)}" cy="${560 + Math.sin(i * 2.4) * (i * 3)}" r="16" fill="#2a2420" stroke="#4a4038" stroke-width="3"/>`).join('')}
      ${Array.from({ length: 9 }, (_, i) => `<g transform="translate(${1360 + Math.cos(i * 0.7) * 120},${560 + Math.sin(i * 0.7) * 110}) rotate(${i * 40})"><path d="M-70,0 C-60,-26 50,-24 80,0 C50,14 -50,18 -70,0 Z" fill="#d82a2a" stroke="#8a1a1a" stroke-width="4"/><path d="M-70,0 l-20,-10" stroke="#3a7a2a" stroke-width="8" stroke-linecap="round"/></g>`).join('')}`;
  }
  if (mode === 'chopsticks') mid += `<circle cx="960" cy="580" r="300" fill="#f2f0e8" stroke="#b83a2a" stroke-width="16"/><circle cx="960" cy="580" r="250" fill="#d8a050"/>${Array.from({ length: 10 }, (_, i) => `<path d="M${760 + i * 40},${470 + (i % 3) * 30} q40,80 0,180" stroke="#f6e8b0" stroke-width="10" fill="none"/>`).join('')}<circle cx="880" cy="520" r="40" fill="#e8a8a0"/><circle cx="1040" cy="640" r="36" fill="#5a9a3a"/>${chop(1360, 560, 18)}`;
  return {
    layers: [{ id: 'far', depth: 0.6, svg: wood }, { id: 'mid', depth: 0.9, svg: mid }, 'ACTORS'],
    tint: { color: '#f0d8b0', op: 0.06 }, lights: [{ x: 960, y: 400, r: 900, color: '#fff0d0', op: 0.08 }], fx: { dust: 8 }, shadows: false,
  };
}


// ---- EP34 Troy kit ----
function woodHorse(x, y, k, o = {}) { // big wooden horse on a wheeled platform, facing right, base at y
  const w = o.color || '#a8743a', d = '#6a4424';
  return `<g transform="translate(${x},${y}) scale(${k})">${R(-260, -60, 520, 40, d)}${[-200, -70, 70, 200].map((cx) => `<circle cx="${cx}" cy="-14" r="34" fill="#5a3a1e" stroke="#3a2210" stroke-width="6"/><circle cx="${cx}" cy="-14" r="8" fill="#3a2210"/>`).join('')}
    ${[-180, -100, 110, 190].map((lx) => R(lx - 22, -360, 44, 300, w, `stroke="${d}" stroke-width="5"`)).join('')}
    <path d="M-240,-380 C-250,-470 -150,-520 40,-510 C180,-505 240,-470 250,-400 L240,-330 C120,-300 -120,-300 -240,-330 Z" fill="${w}" stroke="${d}" stroke-width="6"/>
    ${Array.from({ length: 6 }, (_, i) => `<path d="M${-220 + i * 80},-500 L${-220 + i * 80},-310" stroke="${d}" stroke-width="4" opacity=".6"/>`).join('')}
    <path d="M170,-470 C200,-580 230,-680 300,-720 L380,-700 C400,-660 390,-620 360,-600 L300,-590 C280,-540 270,-480 250,-420 Z" fill="${w}" stroke="${d}" stroke-width="6"/>
    <path d="M300,-722 C260,-700 220,-640 190,-560 L170,-520 C200,-600 230,-680 280,-730 Z" fill="#5a3a1e"/><circle cx="330" cy="-680" r="10" fill="#1a1a10"/>
    <path d="M-240,-440 C-300,-430 -330,-380 -320,-320" stroke="#5a3a1e" stroke-width="22" fill="none" stroke-linecap="round"/>
    ${o.door ? `${R(-60, -360, 120, 60, '#2a1a0c')}<path d="M-60,-300 L-110,-200" stroke="#c8a060" stroke-width="6"/>` : ''}</g>`;
}
function troyCity({ mode = 'day' } = {}) { // the walls of Troy on a hill above the plain; night / horse (the horse at the gate) / beach (Greek camp gone) / ruins (Hisarlik today)
  const night = mode === 'night' || mode === 'horse_night', ruins = mode === 'ruins', beach = mode === 'beach';
  const sky = night ? [[0, '#070a18'], [1, '#1e2238']] : beach ? [[0, '#e8a87a'], [1, '#f8e0c0']] : [[0, '#7aa8d8'], [1, '#eef0e8']];
  const far = `${grad('sky', sky)}${FULL('url(#sky)')}${night ? `<circle cx="1600" cy="160" r="50" fill="#f2ecd0"/>` : ''}
    ${beach ? `${grad('sea', [[0, '#7a9ab8'], [1, '#4a6a8a']])}${R(-96, 520, LW, 200, 'url(#sea)')}${R(-96, 700, LW, 500, '#e8d0a0')}${Array.from({ length: 7 }, (_, i) => `<path d="M${100 + i * 280},${820 + (i % 2) * 60} l30,-60 l30,60 Z" fill="#3a2a1e" opacity=".5"/><circle cx="${130 + i * 280}" cy="${840 + (i % 2) * 60}" r="14" fill="#5a5a5a" opacity=".5"/>`).join('')}` : `<g filter="url(#b3)">${ridge(53, 520, 70, night ? '#1a2230' : '#9aa88a')}</g>`}`;
  let mid = '';
  if (!beach) {
    const st = night ? '#4a4450' : ruins ? '#b8a888' : '#c8b490', st2 = night ? '#2e2a34' : '#a89470';
    mid = `${grad('hill', night ? [[0, '#2a3020'], [1, '#141810']] : [[0, '#a8a870'], [1, '#8a8a58']])}<path d="M-96,700 C300,560 1500,540 2016,680 L2016,1200 L-96,1200 Z" fill="url(#hill)"/>`;
    if (ruins) mid += `${[[200, 620, 300, 90], [600, 590, 420, 120], [1150, 600, 360, 100], [1550, 640, 300, 70]].map(([x, y, w, h]) => `${R(x, y, w, h, st, `stroke="${st2}" stroke-width="6"`)}${Array.from({ length: Math.floor(w / 60) }, (_, i) => `<path d="M${x + i * 60},${y} l0,${h}" stroke="${st2}" stroke-width="3"/>`).join('')}`).join('')}<path d="M500,720 L1400,720 L1300,860 L600,860 Z" fill="#8a7a5a" opacity=".6"/>${R(400, 900, 1100, 14, '#6a5a40')}`;
    else mid += `<path d="M120,640 L240,320 L1680,320 L1800,640 Z" fill="${st}" stroke="${st2}" stroke-width="8"/>${Array.from({ length: 22 }, (_, i) => R(240 + i * 66, 290, 40, 40, st)).join('')}
      ${[300, 760, 1160, 1620].map((x) => `${R(x - 70, 200, 140, 440, st, `stroke="${st2}" stroke-width="6"`)}${Array.from({ length: 3 }, (_, i) => R(x - 70 + i * 52, 170, 36, 34, st)).join('')}`).join('')}
      ${Array.from({ length: 8 }, (_, r) => `<path d="M${200 + r * 8},${360 + r * 36} L${1720 - r * 8},${360 + r * 36}" stroke="${st2}" stroke-width="2" opacity=".5"/>`).join('')}
      <path d="M880,640 L880,470 Q960,400 1040,470 L1040,640 Z" fill="${mode === 'horse' || mode === 'horse_night' ? '#1a1410' : '#5a3a1e'}"/>${night ? [520, 1400].map((x) => `<circle cx="${x}" cy="300" r="10" fill="#ffb040"/>`).join('') : ''}`;
    if (mode === 'horse' || mode === 'horse_night') mid += woodHorse(1000, 900, 0.95, { color: night ? '#6a4a2a' : '#a8743a', door: mode === 'horse_night' });
  } else mid = woodHorse(1100, 940, 0.9);
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: night ? { color: '#0a1428', op: 0.3 } : beach ? { color: '#f0b080', op: 0.08 } : { color: '#f0e0c0', op: 0.05 },
    lights: night ? [{ x: 1600, y: 160, r: 700, color: '#c8d8ff', op: 0.2 }, { x: 520, y: 300, r: 300, color: '#ffb040', op: 0.15, flicker: 0.2 }] : [{ x: 1600, y: 150, r: 900, color: '#fff0d0', op: 0.22 }],
    fx: { dust: night ? 15 : 35 }, shadows: !night,
  };
}


// ---- EP35 Phadaeng & Nang Ai kit ----
function bangFai({ mode = 'ready' } = {}) { // rocket festival field: bamboo launch towers, rockets on the ramp; launch (smoke trail up) / fail (rocket fizzles) / today (festival with banners)
  const today = mode === 'today';
  const far = `${grad('sky', [[0, '#5a9ad8'], [1, '#eef0e4']])}${FULL('url(#sky)')}<g filter="url(#b3)">${blobs(331, 30, [-96, 2016], [520, 600], [40, 80], '#5a8a4a')}</g>
    ${mode === 'launch' ? `<path d="M1180,640 C1200,420 1260,200 1330,-60" stroke="#f2f2ee" stroke-width="60" fill="none" opacity=".85" filter="url(#b6)"/><path d="M1330,-40 l30,-60 l10,70 Z" fill="#c8402a"/>` : ''}
    ${mode === 'fail' ? `<path d="M700,660 C760,620 820,640 860,700" stroke="#8a8a8a" stroke-width="60" fill="none" opacity=".7" filter="url(#b6)"/>` : ''}`;
  const tower = (x, h) => `<path d="M${x - 60},900 L${x},${900 - h} L${x + 60},900" stroke="#b89a5a" stroke-width="14" fill="none"/><path d="M${x - 40},${900 - h * 0.4} L${x + 40},${900 - h * 0.4} M${x - 20},${900 - h * 0.75} L${x + 20},${900 - h * 0.75}" stroke="#b89a5a" stroke-width="8"/>
    ${mode !== 'launch' || x !== 1180 ? `<g transform="translate(${x + 16},${900 - h * 0.6}) rotate(-8)">${R(-14, -200, 28, 200, '#e8d8a8', 'stroke="#8a6a3a" stroke-width="4"')}<path d="M-14,-200 L0,-240 L14,-200 Z" fill="#c8402a"/>${R(-3, 0, 6, 120, '#6a5a3a')}</g>` : ''}`;
  const ground = `${grad('gr', [[0, '#c8b070'], [1, '#a89050']])}${R(-96, 620, LW, 580, 'url(#gr)')}${tower(700, 420)}${tower(1180, 520)}${tower(1600, 380)}
    ${today ? Array.from({ length: 8 }, (_, i) => `<path d="M${40 + i * 250},620 L${40 + i * 250},380" stroke="#5a3a1e" stroke-width="6"/><path d="M${40 + i * 250},390 l90,20 l-90,24 Z" fill="${['#c8402a', '#e0b13a', '#2a7ab8', '#3a9a5a'][i % 4]}"/>`).join('') : ''}
    ${mode === 'fail' ? `<g transform="translate(820,780) rotate(70)">${R(-14, -200, 28, 200, '#c8b888', 'stroke="#6a5a3a" stroke-width="4"')}</g>` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: { color: '#f0e0c0', op: 0.05 }, lights: [{ x: 1600, y: 150, r: 900, color: '#fff0d0', op: 0.22 }], fx: { dust: 40 }, shadows: true,
  };
}
function nongHan({ mode = 'today' } = {}) { // the great lake; flood = night, a city sinking while a naga coils in the water; town = the old city by the lake
  const flood = mode === 'flood', town = mode === 'town';
  const far = `${grad('sky', flood ? [[0, '#05070f'], [1, '#1a2030']] : [[0, '#6aa8d8'], [1, '#f2f0e4']])}${FULL('url(#sky)')}${flood ? Array.from({ length: 5 }, (_, i) => `<path d="M${200 + i * 400},-40 l-30,200 l40,-20 l-40,220" stroke="#dfe8ff" stroke-width="5" fill="none" opacity=".35"/>`).join('') : `<g filter="url(#b3)">${blobs(77, 26, [-96, 2016], [470, 520], [30, 60], '#4f8a4a')}</g>`}`;
  const house = (x, y, k, sink) => `<g transform="translate(${x},${y}) scale(${k})" opacity="${sink ? 0.8 : 1}">${R(-60, -70, 120, 70, flood ? '#3a2a20' : '#8a5a30')}<path d="M-80,-70 L0,-140 L80,-70 Z" fill="${flood ? '#2a1e18' : '#6a3a1e'}"/>${R(-50, 0, 10, 60, '#5a3a1e')}${R(40, 0, 10, 60, '#5a3a1e')}</g>`;
  let mid = `${grad('lk', flood ? [[0, '#1a2a3a'], [1, '#0a141e']] : [[0, '#7ab8c8'], [1, '#4a8aa0']])}${R(-96, 520, LW, 680, 'url(#lk)')}`;
  if (town) mid = `${grad('gr', [[0, '#a8b070'], [1, '#8a9a58']])}${R(-96, 560, LW, 640, 'url(#gr)')}${Array.from({ length: 9 }, (_, i) => house(80 + i * 220, 760 + (i % 2) * 40, 1.1, false)).join('')}${R(-96, 520, LW, 50, '#7ab8c8')}`;
  else if (flood) mid += `${Array.from({ length: 7 }, (_, i) => house(180 + i * 260, 700 + (i % 2) * 30, 1.0, true)).join('')}${R(-96, 690, LW, 510, '#14283a', 'opacity=".75"')}
    <path d="M300,900 C500,760 700,1000 900,860 C1100,720 1300,960 1500,820 C1620,740 1700,760 1760,700" stroke="#3a7a5a" stroke-width="70" fill="none" stroke-linecap="round"/>
    <path d="M300,900 C500,760 700,1000 900,860 C1100,720 1300,960 1500,820 C1620,740 1700,760 1760,700" stroke="#7ac89a" stroke-width="14" fill="none" stroke-dasharray="20 30"/>
    <path d="M1740,720 C1780,620 1860,600 1900,640 L1880,700 Z" fill="#3a7a5a"/><path d="M1760,640 l-20,-70 l40,40 l10,-80 l20,80 l40,-40 l-20,70 Z" fill="#e0b13a"/><circle cx="1860" cy="650" r="9" fill="#ff4a3a"/>`;
  else mid += `${Array.from({ length: 22 }, (_, i) => `<g transform="translate(${(i * 197) % 2000 - 60},${640 + (i * 53) % 420})"><ellipse rx="46" ry="16" fill="#3a8a4a"/>${i % 3 === 0 ? `<path d="M0,-6 l-14,-30 l14,10 l14,-10 Z" fill="#e88aa8"/>` : ''}</g>`).join('')}${R(-96, 1040, LW, 160, '#6a5a3a')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: flood ? { color: '#0a1428', op: 0.3 } : { color: '#f0e0c0', op: 0.05 },
    lights: flood ? [{ x: 960, y: 200, r: 900, color: '#bcd0ff', op: 0.12, flicker: 0.4 }] : [{ x: 1600, y: 150, r: 900, color: '#fff0d0', op: 0.22 }],
    fx: { dust: flood ? 10 : 25, rain: flood ? 0.6 : 0 }, shadows: !flood,
  };
}


// ---- EP36 Atlantis kit ----
function atlantisCity({ mode = 'glory' } = {}) { // Plato's ring city seen from above at an angle: rings of land and water, a temple at the centre; sink = storm and waves swallowing it
  const sink = mode === 'sink';
  const far = `${grad('sky', sink ? [[0, '#0a0c18'], [1, '#2a2a3a']] : [[0, '#5aa0e0'], [1, '#e8f4f0']])}${FULL('url(#sky)')}
    ${grad('sea', sink ? [[0, '#1a2a3a'], [1, '#0a1420']] : [[0, '#3a8ac0'], [1, '#1a5a90']])}${R(-96, 360, LW, 840, 'url(#sea)')}`;
  const rings = [[700, 300, '#c8b888'], [600, 258, sink ? '#1a2a3a' : '#3a8ac0'], [500, 215, '#a8c070'], [400, 172, sink ? '#1a2a3a' : '#3a8ac0'], [300, 130, '#d8c8a0'], [200, 86, sink ? '#1a2a3a' : '#3a8ac0'], [120, 52, '#e8dcc0']];
  let mid = `<g transform="translate(960,720)">${rings.map(([rx, ry, c]) => `<ellipse rx="${rx}" ry="${ry}" fill="${c}"/>`).join('')}
    ${R(-40, -300, 80, 600, sink ? '#1a2a3a' : '#3a8ac0', 'opacity=".9"')}
    ${Array.from({ length: 16 }, (_, i) => { const a = (i / 16) * Math.PI * 2, x = Math.cos(a) * 450, y = Math.sin(a) * 194; return `${R(x - 18, y - 40, 36, 40, '#f2ece0')}<path d="M${x - 22},${y - 40} L${x},${y - 60} L${x + 22},${y - 40} Z" fill="#b8402a"/>`; }).join('')}
    <path d="M-80,-10 L80,-10 L70,-90 L-70,-90 Z" fill="#f2ece0"/><path d="M-90,-90 L0,-140 L90,-90 Z" fill="#e0b13a"/>${[-55, -20, 20, 55].map((x) => R(x - 6, -88, 12, 76, '#d8d0c0')).join('')}</g>`;
  if (sink) mid += `${Array.from({ length: 10 }, (_, i) => `<path d="M${-96 + i * 220},${820 + (i % 2) * 60} q110,-140 220,0" fill="#2a4a6a" opacity=".85"/><path d="M${-96 + i * 220},${820 + (i % 2) * 60} q110,-140 220,0" stroke="#dfe8f0" stroke-width="6" fill="none" opacity=".5"/>`).join('')}${R(-96, 860, LW, 340, '#14283a', 'opacity=".8"')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: sink ? { color: '#0a1428', op: 0.3 } : { color: '#f0e0c0', op: 0.04 },
    lights: sink ? [{ x: 960, y: 300, r: 900, color: '#bcd0ff', op: 0.12, flicker: 0.4 }] : [{ x: 1500, y: 100, r: 1000, color: '#fff4d8', op: 0.25 }],
    fx: { dust: sink ? 10 : 20 }, shadows: false,
  };
}
function santorini({ mode = 'today' } = {}) { // the caldera: a broken ring of cliffs around a bay; eruption = ash column over the island
  const erupt = mode === 'eruption';
  const far = `${grad('sky', erupt ? [[0, '#3a2a2a'], [1, '#8a5a4a']] : [[0, '#5aa0e0'], [1, '#eef4f8']])}${FULL('url(#sky)')}
    ${erupt ? `<path d="M900,620 C860,400 700,200 760,-60 L1200,-60 C1260,200 1060,400 1020,620 Z" fill="#4a3a3a" opacity=".9" filter="url(#b6)"/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${780 + (i * 97) % 380}" cy="${80 + (i * 61) % 360}" r="${80 + (i % 3) * 30}" fill="#5a4a48" opacity=".8" filter="url(#b6)"/>`).join('')}` : ''}
    ${grad('sea', [[0, erupt ? '#3a4a5a' : '#2a7ac0'], [1, erupt ? '#1a2a3a' : '#1a4a80']])}${R(-96, 560, LW, 640, 'url(#sea)')}`;
  const mid = erupt ? `<path d="M700,640 L860,520 L1060,520 L1220,640 Z" fill="#3a2a24"/><path d="M880,530 L1040,530 L980,470 L940,470 Z" fill="#ff7a2a" opacity=".8"/>`
    : `<path d="M-96,620 C200,520 500,480 760,540 L760,700 C500,640 200,700 -96,760 Z" fill="#8a5a4a"/><path d="M1160,540 C1420,470 1760,500 2016,560 L2016,720 C1760,660 1420,640 1160,700 Z" fill="#8a5a4a"/>
      ${Array.from({ length: 18 }, (_, i) => { const x = i < 9 ? 40 + i * 80 : 1200 + (i - 9) * 90, y = i < 9 ? 520 - Math.sin(i / 3) * 30 : 500 + Math.sin(i) * 10; return `${R(x, y, 50, 36, '#f6f6f2')}${i % 3 === 0 ? `<path d="M${x},${y} q25,-30 50,0" fill="#2a6ab8"/>` : ''}`; }).join('')}
      <path d="M860,760 C900,720 1020,720 1060,760 L1040,780 L880,780 Z" fill="#3a2a24"/>`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: erupt ? { color: '#3a1a10', op: 0.25 } : { color: '#f0e0c0', op: 0.04 },
    lights: erupt ? [{ x: 960, y: 520, r: 500, color: '#ff7a2a', op: 0.3, flicker: 0.3 }] : [{ x: 1500, y: 100, r: 1000, color: '#fff4d8', op: 0.25 }],
    fx: { dust: erupt ? 80 : 15 }, shadows: false,
  };
}
function richat() { // the Eye of the Sahara seen from orbit
  const far = `${R(-96, -54, LW, 1200, '#c89a5a')}${Array.from({ length: 40 }, (_, i) => `<ellipse cx="${(i * 233) % 2100 - 60}" cy="${(i * 151) % 1180 - 40}" rx="${60 + (i % 5) * 30}" ry="${20 + (i % 4) * 10}" fill="${i % 2 ? '#b8884a' : '#d8aa6a'}" opacity=".5"/>`).join('')}
    <g transform="translate(960,540)">${[[420, '#8a6a4a'], [360, '#c8a070'], [300, '#7a5a3a'], [230, '#b8905a'], [160, '#6a4a30'], [90, '#a8804a'], [40, '#5a3a24']].map(([r, c]) => `<ellipse rx="${r}" ry="${r * 0.92}" fill="${c}" stroke="#4a3220" stroke-width="3" opacity=".9"/>`).join('')}</g>
    ${R(-96, -54, LW, 1200, 'none', 'stroke="#000" stroke-width="0"')}${FONT()}${T(1700, 1040, 32, '#2a1a10', 'ภาพจำลองมุมมองจากอวกาศ', 'text-anchor="middle" opacity=".7"')}`;
  return { layers: [{ id: 'far', depth: 0.5, svg: far }, 'ACTORS'], tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 900, color: '#fff0d0', op: 0.15 }], fx: { dust: 10 }, shadows: false };
}
function academy() { // Plato's Athens: a stone portico with columns and an olive tree
  const far = `${grad('sky', [[0, '#7aa8d8'], [1, '#f0ece0']])}${FULL('url(#sky)')}`;
  const mid = `${R(200, 260, 1520, 60, '#e8e0cc', 'stroke="#a89a80" stroke-width="5"')}<path d="M180,260 L960,140 L1740,260 Z" fill="#e8e0cc" stroke="#a89a80" stroke-width="5"/>
    ${Array.from({ length: 9 }, (_, i) => `${R(260 + i * 175, 320, 60, 560, '#f2ece0', 'stroke="#c8bca0" stroke-width="4"')}${R(245 + i * 175, 860, 90, 30, '#d8ccb0')}`).join('')}
    ${R(-96, 880, LW, 320, '#c8b898')}<circle cx="1820" cy="640" r="160" fill="#7a8a5a"/>${R(1810, 760, 24, 140, '#5a4a3a')}`;
  return { layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'], tint: { color: '#f0e0c0', op: 0.05 }, lights: [{ x: 1500, y: 150, r: 900, color: '#fff0d0', op: 0.22 }], fx: { dust: 25 }, shadows: true };
}


// ---- EP37 Songkran at Grandma's (fictional) ----
function songkranYard({ time = 'day' } = {}) { // yard of an old wooden house: big water jars, silver bowls, flower strings; dusk / night (lantern only)
  const dusk = time === 'dusk', night = time === 'night';
  const far = `${grad('sky', night ? [[0, '#05070f'], [1, '#1a1c2c']] : dusk ? [[0, '#3d2a4a'], [0.5, '#c46a4a'], [1, '#f2b27a']] : [[0, '#6ab0e8'], [1, '#f4f0e0']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${blobs(91, 24, [-96, 2016], [420, 520], [50, 90], night ? '#0e1410' : dusk ? '#3a3030' : '#4f8a4a')}</g>`;
  const wood = night ? '#2a1e16' : dusk ? '#5a3a24' : '#8a5a30', wood2 = night ? '#1a120c' : '#6a4424';
  const jar = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-70,0 C-110,-60 -100,-160 -50,-190 L50,-190 C100,-160 110,-60 70,0 Z" fill="${night ? '#3a2418' : '#8a4a2a'}" stroke="#4a2414" stroke-width="5"/><ellipse cy="-190" rx="52" ry="14" fill="#2a4a5a"/></g>`;
  const mid = `${R(180, 180, 1200, 460, wood, `stroke="${wood2}" stroke-width="6"`)}<path d="M120,190 L780,-20 L1440,190 Z" fill="${wood2}"/>
    ${Array.from({ length: 6 }, (_, i) => R(260 + i * 190, 260, 110, 160, night ? (i === 2 ? '#c89a4a' : '#0a0806') : '#3a2a1a')).join('')}
    ${Array.from({ length: 8 }, (_, i) => R(200 + i * 160, 640, 22, 240, wood2)).join('')}${R(180, 620, 1200, 30, wood2)}
    <path d="M200,180 Q500,240 800,180 Q1100,240 1380,180" stroke="#e0b13a" stroke-width="5" fill="none"/>${Array.from({ length: 14 }, (_, i) => `<circle cx="${230 + i * 85}" cy="${200 + Math.sin(i) * 20}" r="10" fill="${['#f2f2ee', '#e0b13a', '#e88aa8'][i % 3]}"/>`).join('')}
    ${grad('gr', night ? [[0, '#1a1c16'], [1, '#0e100c']] : [[0, '#c8b890'], [1, '#a89870']])}${R(-96, 880, LW, 320, 'url(#gr)')}
    ${jar(1560, 960, 1.2)}${jar(1780, 990, 1.0)}<ellipse cx="1400" cy="990" rx="60" ry="16" fill="#d8dce0" stroke="#8a8e94" stroke-width="4"/>
    ${night ? `<path d="M1700,520 L1700,620" stroke="#5a4a3a" stroke-width="4"/><circle cx="1700" cy="640" r="26" fill="#ffb040"/>` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: night ? { color: '#0a0c20', op: 0.35 } : dusk ? { color: '#4a2030', op: 0.15 } : { color: '#f0e0c0', op: 0.04 },
    lights: night ? [{ x: 1700, y: 640, r: 500, color: '#ffb040', op: 0.25, flicker: 0.2 }, { x: 700, y: 340, r: 300, color: '#c89a4a', op: 0.15 }] : [{ x: 1600, y: dusk ? 450 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.22 }],
    fx: { dust: night ? 15 : 30 }, shadows: !night,
  };
}
function photoWall({ mode = 'normal' } = {}) { // wooden wall with old family photos; 'empty' = the great-grandfather's frame is empty
  const empty = mode === 'empty';
  const far = `${R(-96, -54, LW, 1200, '#5a3a24')}${Array.from({ length: 14 }, (_, i) => R(-96 + i * 150, -54, 6, 1200, '#3a2414')).join('')}
    ${[[420, 300, 300, 380, 'man'], [960, 260, 360, 440, 'great'], [1500, 320, 280, 340, 'couple']].map(([x, y, w, h, who]) => `<g transform="translate(${x},${y})">${R(-w / 2 - 20, -20, w + 40, h + 40, '#2a1a0c')}${R(-w / 2, 0, w, h, '#d8cca8')}
      ${who === 'great' && empty ? '' : who === 'couple' ? `<circle cx="-50" cy="${h * 0.4}" r="44" fill="#8a7a5a"/><circle cx="50" cy="${h * 0.4}" r="44" fill="#8a7a5a"/><path d="M-110,${h} q60,-120 120,0 M-10,${h} q60,-120 120,0" fill="#6a5a40"/>` : `<circle cy="${h * 0.38}" r="${w * 0.2}" fill="#7a6a4a"/><path d="M${-w * 0.36},${h} q${w * 0.36},${-h * 0.5} ${w * 0.72},0" fill="#5a4a34"/>`}
      ${who === 'great' ? `${FONT()}${T(0, h + 70, 30, '#e8dcc0', 'ทวด 2490', 'text-anchor="middle"')}` : ''}</g>`).join('')}
    ${R(-96, 900, LW, 300, '#3a2414')}`;
  return { layers: [{ id: 'far', depth: 0.5, svg: far }, 'ACTORS'], tint: { color: '#2a1a10', op: empty ? 0.3 : 0.15 }, lights: [{ x: 960, y: 400, r: 800, color: '#ffd8a0', op: 0.25, flicker: empty ? 0.2 : 0.05 }], fx: { dust: 20 }, shadows: false };
}


// ---- EP39 Genghis Khan kit ----
function steppe({ mode = 'day' } = {}) { // endless grassland with gers; dusk; camp (many gers + banners); winter (snow)
  const dusk = mode === 'dusk', camp = mode === 'camp', winter = mode === 'winter';
  const far = `${grad('sky', dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : winter ? [[0, '#5a6a80'], [1, '#a8b4c0']] : [[0, '#3a8ad8'], [1, '#e0ecf4']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${ridge(141, 520, 110, dusk ? '#5a3a5a' : winter ? '#7a8698' : '#8aa0b0')}</g>`;
  const ger = (x, y, k) => `<g transform="translate(${x},${y}) scale(${k})"><path d="M-90,0 L-90,-70 L90,-70 L90,0 Z" fill="${winter ? '#e8e8e4' : '#f2ece0'}" stroke="#8a7a60" stroke-width="4"/><path d="M-100,-70 Q0,-140 100,-70 Z" fill="${winter ? '#f2f2f2' : '#e8e0cc'}" stroke="#8a7a60" stroke-width="4"/>${R(-20, -50, 40, 50, '#b8402a')}<path d="M-90,-50 L90,-50" stroke="#b8402a" stroke-width="5"/></g>`;
  const banner = (x, y) => `<path d="M${x},${y} L${x},${y - 260}" stroke="#3a2a1a" stroke-width="7"/>${Array.from({ length: 9 }, (_, i) => `<path d="M${x - 30 + i * 7},${y - 260} q${-6 + i * 1.5},40 ${-4 + i},80" stroke="#f2efe6" stroke-width="6" fill="none"/>`).join('')}<circle cx="${x}" cy="${y - 266}" r="10" fill="#d9a531"/>`;
  const ground = `${grad('gr', dusk ? [[0, '#6a6a3a'], [1, '#4a4a2a']] : winter ? [[0, '#c8d0dc'], [1, '#9aa6b4']] : [[0, '#8ab05a'], [1, '#6a9040']])}${R(-96, 600, LW, 600, 'url(#gr)')}
    ${camp ? `${Array.from({ length: 3 }, (_, r) => Array.from({ length: 10 - r * 2 }, (_, i) => ger(-20 + i * (220 + r * 60) + r * 100, 660 + r * 90, 0.5 + r * 0.3)).join('')).join('')}${banner(1500, 900)}${banner(400, 880)}` : `${ger(1500, 820, 1.0)}${ger(1780, 760, 0.6)}`}
    ${Array.from({ length: 30 }, (_, i) => `<path d="M${(i * 173) % 2100 - 60},${880 + (i * 37) % 300} l6,-20 l6,20" stroke="${winter ? '#b8c0c8' : '#5a7a30'}" stroke-width="4" fill="none"/>`).join('')}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.14 } : winter ? { color: '#2a3a5a', op: 0.12 } : { color: '#f0e0c0', op: 0.04 },
    lights: [{ x: 1600, y: dusk ? 450 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.22 }], fx: { dust: winter ? 60 : 30 }, shadows: true,
  };
}
export const EU = (lon, lat) => [Math.round((lon - 10) * 15.6), Math.round((60 - lat) * 25)];
function mapEurasia({ phase = 1 } = {}) { // Eurasia 10E–135E, 60N–17N with the empire spreading: phase 1 (1206), 2 (1227), 3 (1279)
  const P = (a) => a.map(([lo, la]) => EU(lo, la).join(',')).join(' ');
  const LAND = [[10, 60], [135, 60], [135, 40], [129, 35], [126, 37], [125, 40], [121, 39], [122, 37], [119, 35], [121, 31], [122, 30], [120, 26], [116, 23], [110, 21], [108, 21.5], [106, 20], [109, 15], [109, 11], [105, 9], [103, 10.5], [101, 13], [100, 13.5], [100, 17], [94, 17], [92, 22], [88, 22], [86, 20], [80, 15], [80, 10], [77, 8], [76, 10], [73, 17], [72, 21], [68, 23.5], [62, 25], [57, 25.6], [56, 27], [52, 28], [50, 30], [48, 30], [48, 29], [50, 26.5], [51, 24], [55, 24.5], [56, 24], [59, 22.5], [56, 18], [52, 16.5], [45, 13], [43, 13], [39, 22], [35, 28], [34.5, 29.5], [33, 31], [35, 33], [36, 36], [30, 36.5], [27, 37], [26, 40], [29, 41], [28, 43], [30, 45], [33, 45], [37, 47], [33, 46.5], [30, 46.5], [28, 44], [27, 42], [23, 40], [20, 42], [19, 41], [16, 41], [18, 40], [16, 38], [12, 44], [10, 44]];
  const EMP = {
    1: [[90, 50], [118, 50], [122, 46], [112, 42], [100, 42], [90, 45]],
    2: [[50, 52], [80, 55], [118, 52], [126, 46], [118, 38], [104, 36], [90, 38], [75, 35], [62, 30], [52, 38], [46, 45]],
    3: [[24, 55], [50, 57], [80, 56], [120, 54], [133, 46], [126, 37], [121, 30], [118, 22], [108, 21], [100, 22], [94, 28], [84, 30], [70, 32], [62, 26], [52, 28], [44, 32], [36, 37], [38, 42], [30, 46]],
  };
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}`;
  const land = `<polygon points="${P(LAND)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="5" stroke-linejoin="round"/><polygon points="${P([[46.5, 37], [54, 37], [54, 41], [50, 46.8], [47, 45], [49, 42]])}" fill="#a9c3c0" stroke="#6a5232" stroke-width="4"/>
    <polygon points="${P(EMP[phase])}" fill="#b23a2a" opacity=".35" stroke="#8a1a1a" stroke-width="6" stroke-dasharray="14 10"/>
    ${FONT()}${[[106, 47.9, 'คาราโครัม'], [116.4, 39.9, 'ปักกิ่ง'], [44.4, 33.3, 'แบกแดด'], [37.6, 55.7, 'มอสโก'], [66.9, 39.6, 'ซามาร์คันด์']].map(([lo, la, n]) => { const [x, y] = EU(lo, la); return `<circle cx="${x}" cy="${y}" r="14" fill="#3a2a1e" stroke="#f6ecd2" stroke-width="5"/><text x="${x + 20}" y="${y + 14}" font-family="Kanit" font-weight="700" font-size="44" fill="#2a1a10" stroke="#f6ecd2" stroke-width="9" paint-order="stroke">${n}</text>`; }).join('')}
    <rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>`;
  return { layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: land }, 'ACTORS'], tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false };
}


// ---- EP40 Koh Nu Koh Maew kit ----
function songkhla({ mode = 'bay' } = {}) { // bay (beach + rat & cat islands + hill) / dusk / today (statues) / deck (on a junk at sea) / swim (night sea, no ship)
  const dusk = mode === 'dusk', today = mode === 'today', deck = mode === 'deck', swim = mode === 'swim';
  const night = swim;
  const skyC = night ? [[0, '#0e1430'], [1, '#2a3a5a']] : dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : [[0, '#4a9ad8'], [1, '#dcecf2']];
  const seaC = night ? [[0, '#1a2a48'], [1, '#0a1428']] : dusk ? [[0, '#c08070'], [1, '#3a4a6a']] : [[0, '#5ab0c8'], [1, '#2a7aa0']];
  const isl = (x, y, k, cat) => cat
    ? `<g transform="translate(${x},${y}) scale(${k})"><path d="M-260,0 C-240,-60 -160,-120 -60,-130 L-40,-170 L-10,-128 L30,-128 L60,-168 L70,-120 C160,-100 240,-50 270,0 Z" fill="${night ? '#1a2a24' : '#3a6a3a'}"/><path d="M-200,-10 C-120,-60 0,-80 120,-40" stroke="${night ? '#24342c' : '#4a8a4a'}" stroke-width="20" fill="none" opacity=".6"/></g>`
    : `<g transform="translate(${x},${y}) scale(${k})"><path d="M-200,0 C-190,-40 -100,-80 40,-80 C100,-80 140,-60 160,-40 L190,-30 C200,-20 200,-6 196,0 Z" fill="${night ? '#1a2a24' : '#4a7a3a'}"/><path d="M-200,-4 C-250,-10 -290,10 -320,0" stroke="${night ? '#1a2a24' : '#4a7a3a'}" stroke-width="10" fill="none"/></g>`;
  const far = `${grad('sky', skyC)}${FULL('url(#sky)')}${night ? Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 197) % 2100 - 90}" cy="${(i * 89) % 480}" r="${1 + (i % 3)}" fill="#fff" opacity=".7"/>`).join('') + '<circle cx="1600" cy="160" r="60" fill="#f2ecd0"/>' : ''}
    ${grad('sea', seaC)}${R(-96, 560, LW, 700, 'url(#sea)')}
    ${deck || swim ? '' : `${isl(1300, 590, 0.9, true)}${isl(620, 600, 0.75, false)}`}
    ${swim ? `${isl(1500, 590, 0.55, true)}${isl(760, 596, 0.4, false)}` : ''}
    ${Array.from({ length: 18 }, (_, i) => `<path d="M${-60 + (i % 6) * 360 + (i % 2) * 120},${640 + Math.floor(i / 6) * 120} q50,-14 100,0" stroke="${night ? '#6a7aa0' : '#e8f4f4'}" stroke-width="5" fill="none" opacity=".45"/>`).join('')}`;
  let mid = '';
  if (deck) {
    mid = `<path d="M1500,900 L1500,40" stroke="#3a2414" stroke-width="22"/><path d="M1500,120 L1880,170 L1890,760 L1500,740 Z" fill="#c96a3a" stroke="#5a2a14" stroke-width="6"/>${Array.from({ length: 6 }, (_, i) => `<path d="M1500,${210 + i * 90} L1888,${250 + i * 86}" stroke="#5a2a14" stroke-width="5"/>`).join('')}
      ${grad('dk', [[0, '#8a5a30'], [1, '#5a3a1c']])}<path d="M-96,820 L2016,820 L2016,1200 L-96,1200 Z" fill="url(#dk)"/>${Array.from({ length: 9 }, (_, i) => R(-96, 860 + i * 40, LW, 4, '#4a2a14')).join('')}
      ${R(-96, 780, LW, 40, '#6a4424')}${Array.from({ length: 12 }, (_, i) => R(-60 + i * 180, 700, 16, 90, '#6a4424')).join('')}${R(-96, 690, LW, 18, '#6a4424')}
      <g transform="translate(260,860)">${R(-90, -150, 180, 150, '#9a6a3a')}${R(-90, -150, 180, 20, '#7a4a24')}${R(60, -220, 140, 220, '#b8865a')}</g>`;
  } else if (!swim) {
    mid = `${grad('sand', dusk ? [[0, '#d8b890'], [1, '#b89870']] : [[0, '#fbf4e4'], [1, '#e8dcc0']])}<path d="M-96,860 C400,820 900,850 1300,830 C1600,820 1800,840 2016,830 L2016,1200 L-96,1200 Z" fill="url(#sand)"/>
      <path d="M-96,860 C400,820 900,850 1300,830 C1600,820 1800,840 2016,830" stroke="#fff" stroke-width="8" fill="none" opacity=".7"/>
      ${[0, 2, 4].map((i) => `<path d="M${80 + i * 420},${1000 + (i % 2) * 60} q30,-180 -10,-360" stroke="#7a5a3a" stroke-width="14" fill="none"/><path d="M${70 + i * 420},${640 + (i % 2) * 60} q-90,10 -130,70 M${70 + i * 420},${640 + (i % 2) * 60} q90,10 130,70 M${70 + i * 420},${640 + (i % 2) * 60} q-50,-40 -110,-30 M${70 + i * 420},${640 + (i % 2) * 60} q50,-40 110,-30" stroke="#2a6a3a" stroke-width="20" fill="none" stroke-linecap="round"/>`).join('')}
      ${today ? `<g transform="translate(1560,920) scale(1.7)">${R(-120, -30, 240, 40, '#c8c0b0')}<path d="M-80,-30 C-90,-120 -40,-170 0,-170 L-6,-210 L20,-180 L44,-208 L44,-160 C70,-130 60,-60 50,-30 Z" fill="#d8d4cc" stroke="#8a8478" stroke-width="5"/></g><g transform="translate(1230,920) scale(1.7)">${R(-80, -24, 160, 34, '#c8c0b0')}<path d="M-60,-24 C-60,-70 -10,-90 30,-80 L60,-60 C40,-40 20,-30 0,-24 Z" fill="#d8d4cc" stroke="#8a8478" stroke-width="5"/></g>` : ''}`;
  }
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: night ? { color: '#0a1a40', op: 0.2 } : dusk ? { color: '#4a2030', op: 0.14 } : { color: '#f0e0c0', op: 0.04 },
    lights: [{ x: 1600, y: night ? 160 : dusk ? 450 : 150, r: 900, color: night ? '#c8d8ff' : dusk ? '#ffb060' : '#fff0d0', op: night ? 0.16 : 0.22 }], fx: { dust: 20 }, shadows: !swim,
  };
}


// ---- EP41 Nazca kit ----
const NZ_BIRD = 'M0,-600 L0,-340 M-34,-300 A34,34 0 1 1 34,-300 A34,34 0 1 1 -34,-300 M-40,-270 C-60,-150 -50,0 0,60 C50,0 60,-150 40,-270 M-45,-210 L-330,-340 L-370,-270 L-300,-240 L-350,-190 L-270,-170 L-310,-120 L-50,-130 M45,-210 L330,-340 L370,-270 L300,-240 L350,-190 L270,-170 L310,-120 L50,-130 M-25,40 L-100,270 L-45,235 L0,310 L45,235 L100,270 L25,40';
const NZ_MONKEY = 'M-200,40 C-260,-60 -180,-160 -80,-120 C-20,-100 20,-40 80,-60 C160,-90 200,-20 160,40 C120,100 40,90 0,60 C-60,20 -120,120 -200,40 Z M80,-60 C100,-160 200,-200 260,-140 C320,-80 280,0 220,-20 C180,-40 200,-100 240,-100 M-200,40 l-40,90 M-140,70 l-20,100 M120,60 l20,100 M160,40 l60,80';
const NZ_SPIDER = 'M0,-120 C60,-120 80,-40 60,0 C80,40 60,120 0,120 C-60,120 -80,40 -60,0 C-80,-40 -60,-120 0,-120 Z M-60,-60 L-200,-180 L-240,-100 M-60,-20 L-240,-40 M-60,30 L-240,60 M-60,70 L-200,180 M60,-60 L200,-180 L240,-100 M60,-20 L240,-40 M60,30 L240,60 M60,70 L200,180';
function nazca({ mode = 'ground' } = {}) { // ground (eye level) / aerial (top-down bird) / aerial2 (monkey+spider+lines) / tower (viewing tower) / dusk / dig (researchers + drone)
  const aerial = mode === 'aerial' || mode === 'aerial2', dusk = mode === 'dusk', tower = mode === 'tower', dig = mode === 'dig';
  if (aerial) {
    const two = mode === 'aerial2';
    const far = `${grad('ds', [[0, '#c08a5a'], [1, '#a8724a']])}${FULL('url(#ds)')}${Array.from({ length: 220 }, (_, i) => `<circle cx="${(i * 137) % 2112 - 96}" cy="${(i * 263) % 1188 - 54}" r="${3 + (i % 4)}" fill="#7a4a2a" opacity=".5"/>`).join('')}
      ${[[-96, 200, 2016, 900], [200, -54, 1500, 1134], [-96, 1000, 2016, 100]].map(([a, b, c, d]) => `<path d="M${a},${b} L${c},${d}" stroke="#e8c8a0" stroke-width="22" opacity=".75"/>`).join('')}
      <path d="M1400,-54 L1900,1134 L1700,1134 Z" fill="#e0bc90" opacity=".45"/>`;
    const fig = two
      ? `<g transform="translate(620,560) scale(1.25)"><path d="${NZ_MONKEY}" fill="none" stroke="#f6e6cc" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/></g><g transform="translate(1440,420) scale(.9)"><path d="${NZ_SPIDER}" fill="none" stroke="#f6e6cc" stroke-width="16" stroke-linejoin="round"/></g>`
      : `<g transform="translate(960,580) scale(0.95)"><path d="${NZ_BIRD}" fill="none" stroke="#f6e6cc" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"/></g>`;
    return { layers: [{ id: 'far', depth: 0.95, svg: far }, { id: 'mid', depth: 1.0, svg: fig }, 'ACTORS'], tint: { color: '#f0c080', op: 0.06 }, lights: [{ x: 960, y: 400, r: 1100, color: '#fff0d0', op: 0.15 }], fx: { dust: 25 }, shadows: false };
  }
  const far = `${grad('sky', dusk ? [[0, '#3a2a5a'], [0.6, '#d0705a'], [1, '#f2b070']] : [[0, '#5aa0e0'], [1, '#f0e8d8']])}${FULL('url(#sky)')}
    <g filter="url(#b3)">${ridge(151, 560, 140, dusk ? '#6a4a5a' : '#b08a6a')}</g>`;
  const ground = `${grad('gd', dusk ? [[0, '#9a6a4a'], [1, '#6a4a30']] : [[0, '#c89a6a'], [1, '#a8744a']])}${R(-96, 600, LW, 600, 'url(#gd)')}
    ${Array.from({ length: 160 }, (_, i) => `<ellipse cx="${(i * 137) % 2112 - 96}" cy="${640 + (i * 71) % 560}" rx="${6 + (i % 5) * 2}" ry="${3 + (i % 3)}" fill="#6a3a1e" opacity=".6"/>`).join('')}
    <path d="M700,1200 L930,620 L990,620 L1220,1200 Z" fill="#ecd0a8" opacity=".85"/><path d="M-96,900 L600,640 L620,646 L-96,940 Z" fill="#ecd0a8" opacity=".6"/>
    ${tower ? `<g transform="translate(1500,1060)">${R(-12, -620, 24, 620, '#8a8a8a')}${R(-130, -620, 24, 620, '#8a8a8a')}${R(-160, -640, 200, 26, '#6a6a6a')}${R(-160, -400, 200, 18, '#6a6a6a')}${R(-160, -180, 200, 18, '#6a6a6a')}<path d="M-118,-180 L-24,-400 M-118,-400 L-24,-620" stroke="#7a7a7a" stroke-width="10"/></g>` : ''}
    ${dig ? `${R(200, 860, 260, 80, '#e8e0cc')}<path d="M220,860 L330,800 L440,860" fill="#e8e0cc" stroke="#8a8478" stroke-width="4"/><g transform="translate(1300,380)">${R(-50, -14, 100, 28, '#2a2a2a')}${[[-90, -40], [90, -40], [-90, 40], [90, 40]].map(([x, y]) => `<path d="M0,0 L${x},${y}" stroke="#2a2a2a" stroke-width="8"/><ellipse cx="${x}" cy="${y}" rx="44" ry="10" fill="#4a4a4a" opacity=".6"/>`).join('')}<circle r="10" fill="#c84a2a"/></g>` : ''}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'ground', depth: 0.8, svg: ground }, 'ACTORS'],
    tint: dusk ? { color: '#4a2030', op: 0.14 } : { color: '#f0c080', op: 0.06 },
    lights: [{ x: 1600, y: dusk ? 460 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.24 }], fx: { dust: 35 }, shadows: true,
  };
}


// ---- EP42 sugarcane hut kit ----
function caneField({ mode = 'day' } = {}) { // day / dusk / night (hut lantern) / light (a lantern moving deep in the cane) / dawn / inside (inside the hut looking out)
  const dusk = mode === 'dusk', night = mode === 'night' || mode === 'light' || mode === 'inside', dawn = mode === 'dawn', inside = mode === 'inside', light = mode === 'light';
  const skyC = night ? [[0, '#0a0e20'], [1, '#2a3048']] : dusk ? [[0, '#3d2a4a'], [0.5, '#c46a4a'], [1, '#f2b27a']] : dawn ? [[0, '#6a7aa0'], [1, '#f2c8a0']] : [[0, '#6ab0e8'], [1, '#f4f0e0']];
  const cane = (y, h, col, col2, seed, gap = 0) => Array.from({ length: 70 }, (_, i) => { const x = -96 + i * 31 + ((i * seed) % 13); if (gap && x > 860 && x < 1060) return ''; const hh = h + ((i * seed * 7) % 60); return `<path d="M${x},${y} L${x + ((i % 3) - 1) * 8},${y - hh}" stroke="${col}" stroke-width="9"/><path d="M${x},${y - hh * 0.7} q-60,10 -90,60 M${x},${y - hh * 0.85} q60,0 90,50 M${x},${y - hh} q-40,-30 -70,-10" stroke="${col2}" stroke-width="10" fill="none" stroke-linecap="round"/>`; }).join('');
  const nc = night ? ['#1e2a22', '#2a3a2c'] : dusk ? ['#4a4a2a', '#5a6a2a'] : dawn ? ['#5a6a3a', '#7a8a4a'] : ['#7a8a3a', '#5a9a3a'];
  const far = `${grad('sky', skyC)}${FULL('url(#sky)')}${night ? Array.from({ length: 50 }, (_, i) => `<circle cx="${(i * 197) % 2100 - 90}" cy="${(i * 89) % 420}" r="${1 + (i % 2)}" fill="#fff" opacity=".6"/>`).join('') : ''}
    <g filter="url(#b3)">${cane(560, 160, nc[0], nc[0], 7)}</g>${light ? '<circle cx="460" cy="500" r="14" fill="#ffb040"/><circle cx="460" cy="500" r="44" fill="#ffb040" opacity=".25"/>' : ''}`;
  if (inside) {
    const mid = `${R(-96, -54, LW, 1200, '#1a120c')}${Array.from({ length: 30 }, (_, i) => R(-96 + i * 72, -54, 8, 1200, '#120c08')).join('')}
      <rect x="560" y="180" width="800" height="440" fill="#0a0e1a"/>${Array.from({ length: 26 }, (_, i) => `<path d="M${575 + i * 30},620 L${580 + i * 30},${380 + (i * 37) % 120}" stroke="#141c16" stroke-width="8"/>`).join('')}${R(560, 180, 800, 440, 'none', 'stroke="#2a1a10" stroke-width="30"')}
      ${R(940, 180, 30, 440, '#2a1a10')}${R(-96, 860, LW, 340, '#2a1c12')}${Array.from({ length: 10 }, (_, i) => R(-96, 880 + i * 32, LW, 4, '#1a100a')).join('')}
      <path d="M300,40 L300,120" stroke="#5a4a3a" stroke-width="4"/><path d="M276,120 L324,120 L316,190 L284,190 Z" fill="#c89a4a" opacity=".9"/><circle cx="300" cy="160" r="18" fill="#ffd070"/>
      <path d="M1450,860 L1500,300 L1880,300 L1920,860" fill="#e8e4d8" opacity=".07"/>${Array.from({ length: 14 }, (_, i) => `<path d="M${1480 + i * 30},300 L${1460 + i * 34},860" stroke="#c8c4b8" stroke-width="2" opacity=".25"/>`).join('')}`;
    return { layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.9, svg: mid }, 'ACTORS'], tint: { color: '#0a0c20', op: 0.18 }, lights: [{ x: 300, y: 160, r: 700, color: '#ffb040', op: 0.3, flicker: 0.2 }], fx: { dust: 15 }, shadows: false };
  }
  const wood = night ? '#2a1e16' : dusk ? '#5a3a24' : '#8a6a40', wood2 = night ? '#1a120c' : '#5a4024';
  const hut = `<g transform="translate(1420,900)">${[-220, -60, 100, 220].map((x) => R(x, -330, 20, 330, wood2)).join('')}${R(-250, -340, 500, 26, wood2)}
    ${R(-230, -620, 460, 280, wood, `stroke="${wood2}" stroke-width="6"`)}${Array.from({ length: 10 }, (_, i) => R(-230 + i * 46, -620, 4, 280, wood2)).join('')}
    <path d="M-300,-600 L0,-780 L300,-600 Z" fill="${night ? '#2a2414' : '#b8a060'}" stroke="${wood2}" stroke-width="6"/>${Array.from({ length: 12 }, (_, i) => `<path d="M${-280 + i * 48},-605 l20,-${30 + (i % 3) * 10}" stroke="${night ? '#3a3420' : '#8a7a40'}" stroke-width="5"/>`).join('')}
    ${R(-150, -560, 140, 150, night ? '#ffb040' : '#2a1a10')}${night ? R(-150, -560, 140, 150, '#c87020', 'opacity=".4"') : ''}
    ${Array.from({ length: 7 }, (_, i) => R(150 - i * 26, -330 + i * 47, 120, 10, wood2)).join('')}<path d="M140,-330 L330,0 M260,-330 L450,0" stroke="${wood2}" stroke-width="10"/></g>`;
  const mid = `${cane(760, 300, nc[1], nc[1], 11, 1)}${grad('gr', night ? [[0, '#2a2820'], [1, '#1a1812']] : [[0, '#c8a878'], [1, '#a88858']])}${R(-96, 860, LW, 340, 'url(#gr)')}
    <path d="M860,760 L1060,760 L1300,1200 L620,1200 Z" fill="${night ? '#24201a' : '#d8b888'}"/>${hut}`;
  return {
    layers: [{ id: 'far', depth: 0.3, svg: far }, { id: 'mid', depth: 0.8, svg: mid }, 'ACTORS'],
    tint: night ? { color: '#0a0c20', op: 0.2 } : dusk ? { color: '#4a2030', op: 0.15 } : dawn ? { color: '#f0a070', op: 0.08 } : { color: '#f0e0c0', op: 0.04 },
    lights: night ? [{ x: 1350, y: 420, r: 450, color: '#ffb040', op: 0.25, flicker: 0.2 }, ...(light ? [{ x: 460, y: 500, r: 300, color: '#ffb040', op: 0.35, flicker: 0.3 }] : [])] : [{ x: 1600, y: dusk ? 450 : 150, r: 900, color: dusk ? '#ffb060' : '#fff0d0', op: 0.22 }],
    fx: { dust: night ? 15 : 30 }, shadows: !night,
  };
}


// ---- EP43 world exchange map ----
export const WM = (lon, lat) => [Math.round((lon + 125) * 6.3), Math.round((62 - lat) * 9.2)];
function worldMap({ route = 'none' } = {}) { // simplified world (125W–175E, 62N–55S); route: papaya (Americas → Manila/Malacca → Siam) / chili (Americas → Lisbon → India → Siam)
  const P = (a) => a.map(([lo, la]) => WM(lo, la).join(',')).join(' ');
  const LAND = [
    [[-125, 49], [-95, 60], [-60, 55], [-66, 44], [-76, 35], [-81, 25], [-82, 30], [-90, 29], [-97, 26], [-97, 20], [-90, 21], [-87, 16], [-83, 10], [-79, 9], [-77, 7], [-80, 0], [-81, -5], [-76, -14], [-70, -18], [-71, -30], [-73, -45], [-70, -54], [-65, -55], [-63, -42], [-57, -38], [-48, -26], [-39, -15], [-35, -7], [-50, 0], [-60, 9], [-72, 12], [-77, 9], [-84, 11], [-88, 14], [-105, 20], [-110, 23], [-117, 33], [-124, 40]],
    [[-10, 36], [-9, 43], [-2, 44], [-5, 48], [8, 54], [12, 56], [20, 60], [30, 62], [60, 62], [100, 62], [140, 62], [175, 62], [175, 60], [160, 55], [140, 50], [135, 43], [129, 35], [127, 38], [121, 40], [118, 38], [121, 31], [120, 25], [111, 21], [106, 20], [109, 12], [105, 9], [100, 13], [99, 9], [101, 6], [103, 1.5], [98, 4], [98, 8], [97, 17], [94, 19], [91, 22], [86, 20], [80, 15], [77, 8], [73, 18], [72, 22], [67, 25], [57, 25], [52, 27], [56, 24], [59, 22], [52, 16], [43, 13], [51, 12], [40, -2], [40, -15], [35, -24], [32, -29], [20, -35], [17, -29], [12, -17], [13, -5], [9, 4], [5, 6], [-8, 4], [-17, 15], [-17, 21], [-10, 30], [-6, 36], [10, 37], [20, 32], [32, 31], [35, 36], [27, 37], [23, 40], [12, 44], [10, 44], [3, 43], [-2, 37]],
    [[114, -22], [122, -18], [130, -12], [137, -12], [142, -11], [146, -19], [153, -26], [151, -34], [146, -39], [138, -35], [130, -32], [115, -34]],
    [[95, 5], [106, -6], [104, -3], [98, 2]], [[110, -7], [114, -8], [106, -6]], [[120, 18], [122, 14], [125, 7], [126, 10], [121, 18]], [[130, 33], [142, 40], [141, 45], [136, 35]],
  ];
  const routes = {
    papaya: [[[-99, 19], [-110, 17], [-125, 14]], [[175, 13], [150, 13], [125, 14], [121, 14.6]], [[121, 14.6], [110, 10], [101, 13.7]]],
    chili: [[[-70, 18], [-50, 25], [-30, 35], [-9, 38.7]], [[-9, 38.7], [-15, 20], [-10, 0], [10, -30], [20, -36], [40, -20], [60, 0], [74, 15]], [[74, 15], [85, 8], [100, 3], [101, 13.7]]],
  };
  const sea = `${grad('sea', [[0, '#a9c3c0'], [1, '#8fb0ae']])}${FULL('url(#sea)')}`;
  const land = `${LAND.map((l) => `<polygon points="${P(l)}" fill="#e6d3a8" stroke="#6a5232" stroke-width="4" stroke-linejoin="round"/>`).join('')}
    ${(routes[route] || []).map((seg) => `<polyline points="${P(seg)}" fill="none" stroke="#b8282a" stroke-width="9" stroke-dasharray="20 12" stroke-linecap="round"/>`).join('')}
    ${FONT()}${(route === 'none' ? [[-99, 19, 'เม็กซิโก'], [101, 13.7, 'สยาม']] : route === 'papaya' ? [[-99, 19, 'อเมริกากลาง'], [121, 14.6, 'มะนิลา'], [101, 13.7, 'สยาม']] : [[-70, 10, 'อเมริกาใต้'], [-9, 38.7, 'ลิสบอน'], [74, 15, 'กัว (อินเดีย)'], [101, 13.7, 'สยาม']]).map(([lo, la, n]) => { const [x, y] = WM(lo, la); const L = n === 'สยาม'; return `<circle cx="${x}" cy="${y}" r="14" fill="#3a2a1e" stroke="#f6ecd2" stroke-width="5"/><text x="${L ? x - 20 : x + 20}" y="${y + (L ? 50 : 14)}" ${L ? 'text-anchor="end"' : ''} font-family="Kanit" font-weight="700" font-size="42" fill="#2a1a10" stroke="#f6ecd2" stroke-width="9" paint-order="stroke">${n}</text>`; }).join('')}
    <rect x="-80" y="-40" width="2080" height="1160" fill="none" stroke="#4a3220" stroke-width="16" opacity=".6"/>`;
  return { layers: [{ id: 'sea', depth: 0.98, svg: sea }, { id: 'land', depth: 1.0, svg: land }, 'ACTORS'], tint: { color: '#5a3a20', op: 0.08 }, lights: [{ x: 960, y: 540, r: 1100, color: '#fff0d0', op: 0.12 }], fx: { dust: 15 }, shadows: false };
}

export const LOCATIONS = {
  field_night: () => field({ time: 'night' }),
  field_dawn: () => field({ time: 'dawn' }),
  road_dusk: () => road(),
  house_dusk: () => house({ time: 'dusk' }),
  house_night: () => house({ time: 'night' }),
  house_day: () => house({ time: 'day' }),
  interior: () => interior({ window: false }),
  interior_open: () => interior({ window: true }),
  yard_night: () => yard(),
  card: () => card(),
  black: () => black(),
  store_night: () => storeExt({ time: 'night' }),
  store_dawn: () => storeExt({ time: 'dawn' }),
  store_in: () => storeIn(),
  counter: () => storeCounter({ clock: [11, 52] }),
  counter_217: () => storeCounter({ clock: [2, 17] }),
  counter_317: () => storeCounter({ clock: [3, 17] }),
  counter_540: () => storeCounter({ clock: [5, 40] }),
  cctv: () => cctv({ who: false }),
  cctv_who: () => cctv({ who: true }),
  stock_door: () => stockDoor(),
  glass_door: () => glassDoor(),
  sala: () => sala(),
  sala_dark: () => sala({ dark: true }),
  coffin: () => coffinClose(),
  temple_day: () => templeDay({ time: 'day' }),
  temple_dusk: () => templeDay({ time: 'dusk' }),
  photo: () => phonePhoto(),
  road_night: () => roadNight(),
  road_lanterns: () => roadNight({ lanterns: true }),
  gate: () => marketGate(),
  market: () => market(),
  market_dark: () => market({ dark: true }),
  stall_odd: () => stall({ kind: 'odd' }),
  stall_food: () => stall({ kind: 'food' }),
  dark_stall: () => darkStall(),
  big_tree: () => bigTree(),
  lantern_shop: () => lanternShop(),
  mirror: () => carMirror(),
  watch: () => watchClose(),
  school_day: () => mountainSchool({ time: 'day' }),
  school_night: () => mountainSchool({ time: 'night' }),
  dorm: () => dorm(),
  dorm_dark: () => dorm({ dark: true }),
  dorm_sleeper: () => dorm({ dark: true, sleeper: true }),
  dorm_fog: () => dorm({ dark: true, fog: true }),
  dorm_day: () => dorm({ sleeper: false }),
  door_gap: () => doorGap(),
  door_feet: () => doorGap({ feet: true }),
  corridor: () => corridor(),
  corridor_dark: () => corridor({ dark: true }),
  bathroom: () => bathroom(),
  window_fog: () => fogWindow(),
  window_who: () => fogWindow({ who: true }),
  map: () => mapOld({ cities: ['ava', 'chiangmai', 'phitsanulok', 'ayutthaya', 'tavoy', 'martaban', 'bangrachan'] }),
  map_east: () => mapOld({ cities: ['ayutthaya', 'thonburi', 'rayong', 'chanthaburi', 'ava'] }),
  ayutthaya: () => ayutthaya({ mode: 'day' }),
  ayutthaya_siege: () => ayutthaya({ mode: 'siege' }),
  ayutthaya_fire: () => ayutthaya({ mode: 'fire' }),
  throne_siam: () => throneHall({ kind: 'siam' }),
  throne_ava: () => throneHall({ kind: 'ava' }),
  battle: () => battlefield({ time: 'day' }),
  battle_smoke: () => battlefield({ time: 'day', smoke: true }),
  battle_dusk: () => battlefield({ time: 'dusk', smoke: true }),
  bangrachan: () => stockade(),
  bangrachan_fire: () => stockade({ fire: true }),
  camp: () => siegeCamp(),
  camp_flood: () => siegeCamp({ flood: true }),
  camp_night: () => siegeCamp({ night: true }),
  coast: () => seaCoast({ time: 'day' }),
  coast_dusk: () => seaCoast({ time: 'dusk' }),
  ruins: () => ruinsToday(),
  map_west: () => mapOld({ cities: ['ayutthaya', 'pegu', 'threepagodas', 'kanchanaburi', 'nongsarai', 'kraeng'] }),
  battle_tree: () => battlefield({ time: 'day', smoke: true, tree: true }),
  battle_tree_dusk: () => battlefield({ time: 'dusk', smoke: true, tree: true }),
  donchedi: () => donChedi(),
  river: () => riverWide(),
  river_dusk: () => riverWide({ time: 'dusk' }),
  forest: () => mtnForest(),
  forest_dusk: () => mtnForest({ time: 'dusk' }),
  lablae: () => lablaeVillage(),
  lablae_dusk: () => lablaeVillage({ time: 'dusk' }),
  room: () => woodRoom(),
  room_night: () => woodRoom({ night: true }),
  orchard: () => orchard(),
  map_north: () => mapOld({ cities: ['chiangmai', 'uttaradit', 'phitsanulok', 'ayutthaya'] }),
  platform: () => stationPlatform(),
  platform_train: () => stationPlatform({ train: true }),
  platform_dawn: () => stationPlatform({ time: 'dawn', train: true }),
  ghost_station: () => stationPlatform({ ghost: true }),
  ghost_station_train: () => stationPlatform({ ghost: true, train: true }),
  carriage: () => carriage(),
  carriage_dark: () => carriage({ mode: 'dark' }),
  carriage_dawn: () => carriage({ mode: 'dawn' }),
  train_window: () => trainWindow(),
  train_window_who: () => trainWindow({ who: true }),
  cinema_front: () => cinemaFront(),
  cinema_gone: () => cinemaFront({ time: 'day', gone: true }),
  cinema_gone_night: () => cinemaFront({ gone: true }),
  lobby: () => cinemaLobby(),
  hall: () => cinemaHall(),
  hall_dark: () => cinemaHall({ mode: 'dark' }),
  hall_red: () => cinemaHall({ mode: 'red' }),
  screen: () => cinemaScreen(),
  screen_static: () => cinemaScreen({ film: 'static' }),
  screen_self: () => cinemaScreen({ film: 'self' }),
  screen_off: () => cinemaScreen({ film: 'off' }),
  exit_door: () => exitDoor(),
  map_gulf: () => mapGulf(),
  beach_night: () => landingBeach(),
  beach_dawn: () => landingBeach({ time: 'dawn' }),
  airbase: () => airbase(),
  airbase_day: () => airbase({ time: 'day' }),
  bridge: () => bridgeTha(),
  gov_room: () => govRoom(),
  memorial: () => memorialWW(),
  cottage: () => cottage(),
  cottage_dusk: () => cottage({ time: 'dusk' }),
  silk_canal: () => silkCanal(),
  pier: () => pier(),
  pier_day: () => pier({ time: 'day' }),
  ferry: () => ferryDeck(),
  ferry_chant: () => ferryDeck({ mode: 'chant' }),
  water: () => riverSurface(),
  water_extra: () => riverSurface({ extra: true }),
  wat: () => wat(),
  wat_night: () => wat({ time: 'night' }),
  noodle_street: () => noodleStreet(),
  noodle_street_dusk: () => noodleStreet({ time: 'dusk' }),
  padthai: () => padthaiTable(),
  restaurant: () => thaiRestaurant(),
  hosp: () => hospExt(),
  hosp_dawn: () => hospExt({ time: 'dawn' }),
  nurse: () => nurseStation(),
  nurse_dark: () => nurseStation({ dark: true }),
  nurse_call: () => nurseStation({ dark: true, call: true }),
  hall_ward: () => wardHall(),
  hall_ward_dark: () => wardHall({ mode: 'dark' }),
  hall_ward_red: () => wardHall({ mode: 'red' }),
  lift: () => liftDoor(),
  lift_open: () => liftDoor({ open: true }),
  lift_4: () => liftDoor({ floor: '4' }),
  lift_4_open: () => liftDoor({ floor: '4', open: true }),
  panel: () => liftPanel(),
  panel_g: () => liftPanel({ lit: 'G' }),
  panel_4: () => liftPanel({ lit: '4' }),
  ward: () => wardRoom(),
  ward_dark: () => wardRoom({ dark: true }),
  ward_shadow: () => wardRoom({ dark: true, shadow: true }),
  mekong_day: () => mekong({ time: 'day', crowd: false }),
  mekong_dusk: () => mekong({ time: 'dusk' }),
  mekong_night: () => mekong(),
  mekong_balls: () => mekong({ balls: 7 }),
  mekong_empty: () => mekong({ crowd: false }),
  mekong_balls_empty: () => mekong({ balls: 5, crowd: false }),
  sithep: () => siThep(),
  sithep_dusk: () => siThep({ mode: 'dusk' }),
  sithep_prang: () => siThep({ mode: 'prang' }),
  sithep_moat: () => siThep({ mode: 'moat' }),
  sithep_past: () => siThep({ mode: 'past' }),
  surya: () => suryaRoom(),
  map_sithep: () => mapOld({ cities: ['sithep', 'lopburi', 'nakhonpathom', 'angkor', 'sukhothai'], regions: false }),
  camp_day: () => campsite({ time: 'day', fire: 'none', sign: true }),
  camp_dusk: () => campsite({ time: 'dusk' }),
  camp_n: () => campsite(),
  camp_extra: () => campsite({ extra: true }),
  camp_blue: () => campsite({ extra: true, fire: 'blue' }),
  camp_dawn: () => campsite({ time: 'dawn', fire: 'none' }),
  camp_dawn_extra: () => campsite({ time: 'dawn', fire: 'none', extra: true }),
  tent: () => tentInside(),
  tent_shadow: () => tentInside({ shadow: true }),
  tent_zip: () => tentInside({ shadow: true, zip: true }),
  paddy: () => paddy(),
  paddy_gold: () => paddy({ gold: true }),
  paddy_dusk: () => paddy({ time: 'dusk', gold: true }),
  rice_sticky: () => riceTable({ kind: 'sticky' }),
  rice_steamed: () => riceTable({ kind: 'steamed' }),
  rice_both: () => riceTable({ kind: 'both' }),
  med: () => mapMed(),
  med_rome: () => mapMed({ cities: ['carthage', 'rome'] }),
  med_route: () => mapMed({ cities: ['carthage', 'rome', 'cartagena', 'saguntum', 'rhone'] }),
  med_italy: () => mapMed({ cities: ['carthage', 'rome', 'trebia', 'trasimene', 'cannae'] }),
  med_zama: () => mapMed({ cities: ['carthage', 'rome', 'zama', 'cannae'] }),
  alps: () => alps({ mode: 'climb' }),
  alps_snow: () => alps({ mode: 'snow' }),
  alps_summit: () => alps({ mode: 'summit' }),
  alps_rock: () => alps({ mode: 'rock' }),
  alps_today: () => alps({ mode: 'today' }),
  carthage_hall: () => ancientHall({ kind: 'carthage' }),
  senate: () => ancientHall({ kind: 'rome' }),
  rhone: () => rhone(),
  rhone_raft: () => rhone({ raft: true }),
  italy_winter: () => italyPlain({ mode: 'winter' }),
  italy_fog: () => italyPlain({ mode: 'fog' }),
  italy_summer: () => italyPlain({ mode: 'summer' }),
  g_krasue: () => ghostOver('yard_night', 'krasue', { k: 1.35, ax: 1300, ay: 420, light: { x: 1300, y: 560, r: 600, color: '#9aff7a', op: 0.25, flicker: 0.2 } }),
  g_krahang: () => ghostOver('yard_night', 'krahang', { light: { x: 1250, y: 420, r: 600, color: '#ffd08a', op: 0.15 } }),
  g_pop: () => ghostOver('house_night', 'pop'),
  g_phong: () => ghostOver('forest_dusk', 'phong', { light: { x: 1370, y: 610, r: 500, color: '#ffd06a', op: 0.35, flicker: 0.3 }, tint: { color: '#0a1428', op: 0.45 } }),
  g_takhian: () => ghostOver('big_tree', 'takhian', { tint: { color: '#0a1428', op: 0.4 } }),
  g_phrai: () => ghostOver('water', 'phrai', { light: { x: 1200, y: 700, r: 600, color: '#7ac8ff', op: 0.25 } }),
  g_kongkoi: () => ghostOver('forest_dusk', 'kongkoi', { k: 1.4, ax: 1300, ay: 1000, tint: { color: '#0a1428', op: 0.4 } }),
  g_pret: () => ghostOver('wat_night', 'pret', { light: { x: 1400, y: 400, r: 600, color: '#b8c8d8', op: 0.2 } }),
  g_shrine: () => ghostOver('house_day', 'shrine', { gx: 1500, gy: 1060 }),
  forest_night: () => { const b = LOCATIONS.forest_dusk(); return { ...b, tint: { color: '#0a1428', op: 0.45 } }; },
  giza: () => giza(),
  giza_dusk: () => giza({ mode: 'dusk' }),
  giza_night: () => giza({ mode: 'night' }),
  giza_build: () => giza({ mode: 'build' }),
  quarry: () => quarry(),
  sledge: () => quarry({ water: true }),
  nile_boat: () => nileBoat(),
  workers_town: () => workersTown(),
  map_egypt: () => mapEgypt(),
  map_egypt_branch: () => mapEgypt({ branch: true }),
  cc_ext: () => officeExt(),
  cc_ext_dawn: () => officeExt({ time: 'dawn' }),
  cc_floor: () => callFloor(),
  cc_floor_dark4: () => callFloor({ mode: 'dark4' }),
  cc_floor_who: () => callFloor({ mode: 'who' }),
  cc_floor_dawn: () => callFloor({ mode: 'dawn' }),
  cc_desk: () => agentDesk(),
  cc_desk_call: () => agentDesk({ screen: 'call' }),
  cc_desk_own: () => agentDesk({ screen: 'own' }),
  cc_desk_down: () => agentDesk({ screen: 'call', headset: 'down' }),
  cc_desk_log: () => agentDesk({ screen: 'log' }),
  tower: () => drumTower(),
  tower_dawn: () => drumTower({ time: 'dawn' }),
  tower_dusk: () => drumTower({ time: 'dusk' }),
  tower_night: () => drumTower({ time: 'night' }),
  dial: () => clockDial(),
  dial_chao: () => clockDial({ hl: 'chao' }),
  dial_bai: () => clockDial({ hl: 'bai' }),
  dial_thum: () => clockDial({ hl: 'thum' }),
  dial_ti: () => clockDial({ hl: 'ti' }),
  dial_noon: () => clockDial({ hl: 'noon' }),
  greece: () => mapGreece({ cities: ['athens', 'sparta', 'sardis'] }),
  greece_route: () => mapGreece({ cities: ['sardis', 'hellespont', 'thermo', 'athens', 'sparta'] }),
  greece_end: () => mapGreece({ cities: ['thermo', 'athens', 'salamis', 'sparta'] }),
  thermo: () => thermoPass(),
  thermo_wall: () => thermoPass({ mode: 'wall' }),
  thermo_dusk: () => thermoPass({ mode: 'dusk' }),
  thermo_night: () => thermoPass({ mode: 'night' }),
  thermo_today: () => thermoPass({ mode: 'today' }),
  persian_camp: () => persianCamp(),
  persian_camp_dusk: () => persianCamp({ time: 'dusk' }),
  croc_cave: () => crocCave(),
  croc_cave_dark: () => crocCave({ mode: 'dark' }),
  croc_dive: () => crocCave({ mode: 'dive' }),
  phichit_park: () => phichitPark(),
  phichit_park_dusk: () => phichitPark({ time: 'dusk' }),
  map_io: () => mapIO(),
  zh_fleet: () => zhSea(),
  zh_fleet_dusk: () => zhSea({ mode: 'dusk' }),
  zh_compare: () => zhSea({ mode: 'compare' }),
  zh_port: () => zhSea({ mode: 'port' }),
  ming_court: () => mingHall(),
  ming_archive: () => mingHall({ mode: 'archive' }),
  ming_fire: () => mingHall({ mode: 'fire' }),
  tu_ext: () => tutorExt(),
  tu_ext_dawn: () => tutorExt({ time: 'dawn' }),
  tu_room: () => tutorRoom(),
  tu_room_dark: () => tutorRoom({ mode: 'dark' }),
  tu_room_who: () => tutorRoom({ mode: 'who' }),
  tu_room_empty: () => tutorRoom({ mode: 'empty' }),
  tu_screen: () => tutorScreen(),
  tu_screen_look: () => tutorScreen({ mode: 'look' }),
  tu_screen_static: () => tutorScreen({ mode: 'static' }),
  tu_desk: () => tutorDesk(),
  tu_book: () => tutorDesk({ mode: 'book' }),
  tu_book_own: () => tutorDesk({ mode: 'book_own' }),
  tu_hall: () => tutorHall(),
  tu_lift: () => tutorHall({ mode: 'lift' }),
  tt_spoonfork: () => tableTop(),
  tt_hands: () => tableTop({ mode: 'hands' }),
  tt_knife: () => tableTop({ mode: 'knife' }),
  tt_chop: () => tableTop({ mode: 'chopsticks' }),
  greece_troy: () => mapGreece({ cities: ['mycenae', 'athens', 'troy'] }),
  troy: () => troyCity(),
  troy_night: () => troyCity({ mode: 'night' }),
  troy_horse: () => troyCity({ mode: 'horse' }),
  troy_horse_night: () => troyCity({ mode: 'horse_night' }),
  troy_beach: () => troyCity({ mode: 'beach' }),
  troy_ruins: () => troyCity({ mode: 'ruins' }),
  bangfai: () => bangFai(),
  bangfai_launch: () => bangFai({ mode: 'launch' }),
  bangfai_fail: () => bangFai({ mode: 'fail' }),
  bangfai_today: () => bangFai({ mode: 'today' }),
  nonghan: () => nongHan(),
  nonghan_town: () => nongHan({ mode: 'town' }),
  nonghan_flood: () => nongHan({ mode: 'flood' }),
  atlantis: () => atlantisCity(),
  atlantis_sink: () => atlantisCity({ mode: 'sink' }),
  santorini: () => santorini(),
  santorini_erupt: () => santorini({ mode: 'eruption' }),
  richat: () => richat(),
  academy: () => academy(),
  sk_yard: () => songkranYard(),
  sk_yard_dusk: () => songkranYard({ time: 'dusk' }),
  sk_yard_night: () => songkranYard({ time: 'night' }),
  sk_photos: () => photoWall(),
  sk_photos_empty: () => photoWall({ mode: 'empty' }),
  tt_guava: () => tableTop({ mode: 'guava' }),
  steppe: () => steppe(),
  steppe_dusk: () => steppe({ mode: 'dusk' }),
  steppe_camp: () => steppe({ mode: 'camp' }),
  steppe_winter: () => steppe({ mode: 'winter' }),
  eurasia_1: () => mapEurasia({ phase: 1 }),
  eurasia_2: () => mapEurasia({ phase: 2 }),
  eurasia_3: () => mapEurasia({ phase: 3 }),
  sk_bay: () => songkhla(),
  sk_bay_dusk: () => songkhla({ mode: 'dusk' }),
  sk_bay_today: () => songkhla({ mode: 'today' }),
  sk_deck: () => songkhla({ mode: 'deck' }),
  sk_swim: () => songkhla({ mode: 'swim' }),
  nz_ground: () => nazca(),
  nz_dusk: () => nazca({ mode: 'dusk' }),
  nz_tower: () => nazca({ mode: 'tower' }),
  nz_dig: () => nazca({ mode: 'dig' }),
  nz_bird: () => nazca({ mode: 'aerial' }),
  nz_monkey: () => nazca({ mode: 'aerial2' }),
  cane: () => caneField(),
  cane_dusk: () => caneField({ mode: 'dusk' }),
  cane_night: () => caneField({ mode: 'night' }),
  cane_light: () => caneField({ mode: 'light' }),
  cane_dawn: () => caneField({ mode: 'dawn' }),
  cane_hut: () => caneField({ mode: 'inside' }),
  tt_somtam: () => tableTop({ mode: 'somtam' }),
  tt_somtam_old: () => tableTop({ mode: 'somtam_old' }),
  tt_pepper: () => tableTop({ mode: 'pepper' }),
  world: () => worldMap(),
  world_papaya: () => worldMap({ route: 'papaya' }),
  world_chili: () => worldMap({ route: 'chili' }),
};
