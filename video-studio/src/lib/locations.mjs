// Location generators. Each returns depth layers (rendered to transparent PNGs with a 5% margin
// for camera moves), plus lighting/tint/particle defaults used by the canvas player.
import { W, H, rng, grass } from './scene-kit.mjs';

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
};
