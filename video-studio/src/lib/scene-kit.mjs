// Shared helpers for building 1920x1080 scenes.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const W = 1920, H = 1080;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}

export function fontCss() {
  const f = (w) => fs.readFileSync(path.join(root, `node_modules/@fontsource/kanit/files/kanit-thai-${w}-normal.woff2`)).toString('base64');
  const fl = (w) => fs.readFileSync(path.join(root, `node_modules/@fontsource/kanit/files/kanit-latin-${w}-normal.woff2`)).toString('base64');
  return [400, 600].map((w) => `@font-face{font-family:Kanit;font-weight:${w};src:url(data:font/woff2;base64,${f(w)}) format('woff2');unicode-range:U+0E01-0E5B,U+200C-200D,U+25CC;}
@font-face{font-family:Kanit;font-weight:${w};src:url(data:font/woff2;base64,${fl(w)}) format('woff2');}`).join('\n');
}

export const glow = (x, y, r, color, op = 0.6) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#glow)" style="mix-blend-mode:screen" opacity="${op}" data-color="${color}"/>`;

export function globalDefs({ glowColor = '#ffb060' } = {}) {
  return `<defs>
    <radialGradient id="glow"><stop offset="0" stop-color="${glowColor}" stop-opacity="1"/><stop offset=".35" stop-color="${glowColor}" stop-opacity=".35"/><stop offset="1" stop-color="${glowColor}" stop-opacity="0"/></radialGradient>
    <radialGradient id="vignette" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/></filter>
    <filter id="blur1"><feGaussianBlur stdDeviation="1.5"/></filter>
    <filter id="blur3"><feGaussianBlur stdDeviation="3.5"/></filter>
    <filter id="blur6"><feGaussianBlur stdDeviation="7"/></filter>
    <filter id="bloom" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB">
      <feColorMatrix in="SourceGraphic" type="matrix" values="1.8 0 0 0 -1.05  0 1.8 0 0 -1.05  0 0 1.8 0 -1.05  0 0 0 1 0" result="bright"/>
      <feGaussianBlur in="bright" stdDeviation="28" result="b1"/>
      <feGaussianBlur in="bright" stdDeviation="7" result="b2"/>
      <feGaussianBlur in="SourceGraphic" stdDeviation="9" result="soft"/>
      <feComponentTransfer in="soft" result="softA"><feFuncA type="linear" slope=".2"/></feComponentTransfer>
      <feBlend in="SourceGraphic" in2="b1" mode="screen" result="s1"/>
      <feBlend in="s1" in2="b2" mode="screen" result="s2"/>
      <feBlend in="softA" in2="s2" mode="screen"/>
    </filter>
    <filter id="blur12"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>`;
}

export const finishing = ({ vignette = 0.85, grain = 0.07 } = {}) =>
  `<rect width="${W}" height="${H}" fill="url(#vignette)" opacity="${vignette}"/>
   <rect width="${W}" height="${H}" filter="url(#grain)" opacity="${grain}" style="mix-blend-mode:overlay"/>`;

export function dust(seed, n, color = '#fff3d6', area = [0, 0, W, H]) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = area[0] + r() * area[2], y = area[1] + r() * area[3], rad = 1 + r() * 2.6;
    s += `<circle class="dust" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(1)}" fill="${color}" opacity="${(0.25 + r() * 0.6).toFixed(2)}"/>`;
  }
  return `<g filter="url(#blur1)">${s}</g>`;
}

export function bokeh(seed, n, color = '#ffd9a0', area = [0, 0, W, H], rMin = 14, rMax = 46) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = area[0] + r() * area[2], y = area[1] + r() * area[3], rad = rMin + r() * (rMax - rMin);
    s += `<circle class="bokeh" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(0)}" fill="${color}" opacity="${(0.06 + r() * 0.14).toFixed(2)}"/>`;
  }
  return `<g filter="url(#blur3)" style="mix-blend-mode:screen">${s}</g>`;
}

export function rain(seed, n, angle = 12, color = '#dfe8ea', op = 0.32) {
  const r = rng(seed); let s = '';
  const dx = Math.tan((angle * Math.PI) / 180);
  for (let i = 0; i < n; i++) {
    const x = r() * (W + 200) - 100, y = r() * H, len = 18 + r() * 34;
    s += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${(x - dx * len).toFixed(1)}" y2="${(y + len).toFixed(1)}" stroke="${color}" stroke-width="${(1 + r() * 1.4).toFixed(1)}" opacity="${(op * (0.4 + r() * 0.6)).toFixed(2)}"/>`;
  }
  return `<g class="rain" stroke-linecap="round">${s}</g>`;
}

export function grass(seed, n, { yBase = H + 20, topMin, topMax, colors, wMin = 2, wMax = 5, xMin = -40, xMax = W + 40, lean = 30, filter = '', tips } = {}) {
  const r = rng(seed); let s = '';
  for (let i = 0; i < n; i++) {
    const x = xMin + r() * (xMax - xMin), top = topMin + r() * (topMax - topMin), l = (r() - 0.5) * lean;
    const c = colors[Math.floor(r() * colors.length)];
    s += `<path d="M${x.toFixed(1)},${yBase} Q${(x + l * 0.3).toFixed(1)},${((yBase + top) / 2).toFixed(1)} ${(x + l).toFixed(1)},${top.toFixed(1)}" stroke="${c}" stroke-width="${(wMin + r() * (wMax - wMin)).toFixed(1)}" fill="none" opacity="${(0.55 + r() * 0.45).toFixed(2)}"/>`;
    if (tips && r() < tips.p) s += `<ellipse cx="${(x + l).toFixed(1)}" cy="${(top + 14).toFixed(1)}" rx="3" ry="16" fill="${tips.color}" opacity=".7" transform="rotate(${(l * 0.6).toFixed(1)} ${(x + l).toFixed(1)} ${(top + 14).toFixed(1)})"/>`;
  }
  return `<g stroke-linecap="round" ${filter ? `filter="url(#${filter})"` : ''}>${s}</g>`;
}

export function page({ svg, subtitle = '', subStyle = '' }) {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss()}
  html,body{margin:0;width:${W}px;height:${H}px;overflow:hidden;background:#000}
  .wrap{position:relative;width:${W}px;height:${H}px}
  .sub{position:absolute;left:0;right:0;bottom:78px;text-align:center;font-family:Kanit;font-weight:600;font-size:60px;color:#fff;
    text-shadow:0 0 3px #000,0 3px 0 rgba(0,0,0,.65),0 0 18px rgba(0,0,0,.55);letter-spacing:.5px;${subStyle}}
  </style></head><body><div class="wrap">${svg}<div class="sub">${subtitle}</div></div></body></html>`;
}
