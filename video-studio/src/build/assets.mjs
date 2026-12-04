// Renders every background layer (normal + depth-of-field soft version) and every character/prop
// sprite an episode needs into PNG files. Cached by content hash, so re-runs only render changes.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from 'playwright';
import { LOCATIONS, wrapLayer, LW, LH } from '../lib/locations.mjs';
import { chibi, shadowFigure, candle } from '../lib/chibi.mjs';

export const SPRITE = { scale: 2.4, x0: -210, y0: -390, w: 420, h: 430 }; // local box → px = box*scale
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 16);

export function actorSpec(cast, a) {
  const base = { ...cast[a.id] };
  for (const k of ['eyes', 'mouth', 'armL', 'armR', 'candle', 'flip']) if (a[k] !== undefined) base[k] = a[k];
  delete base.name;
  return base;
}

function spriteSvg(inner) {
  const { scale, x0, y0, w, h } = SPRITE;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w * scale}" height="${h * scale}" viewBox="${x0} ${y0} ${w} ${h}">${inner}</svg>`;
}

export function actorVariants(cast, a) {
  const spec = actorSpec(cast, a);
  const mk = (over) => spriteSvg(chibi({ ...spec, ...over, x: 0, y: 0, scale: 1, flip: false }, 'sticker'));
  const v = { base: mk({}) };
  if (spec.eyes !== 'closed') v.blink = mk({ eyes: 'closed' });
  if (spec.mouth !== 'open') v.talk = mk({ mouth: 'open' });
  return v;
}

export function propSvg(p) {
  switch (p.type) {
    case 'shadow': {
      let s = shadowFigure({ eyes: p.eyes !== false, scale: 1, opacity: 1 });
      if (p.wave) s = s.replace('M100,-420 C150,-360 160,-260 150,-170', 'M100,-420 C150,-470 170,-560 160,-640');
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${420 * 2}" height="${720 * 2}" viewBox="-210 -680 420 720">${s}</svg>`;
    }
    case 'cat': // black cat sitting, two glowing eyes
      return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="380" viewBox="-120 -170 240 190">
        <path d="M60,-10 C120,-10 130,-70 96,-80" stroke="#0b0b0f" stroke-width="14" fill="none" stroke-linecap="round"/>
        <path d="M-50,0 C-62,-60 -40,-100 -10,-104 C20,-104 52,-70 50,0 Z" fill="#0b0b0f"/>
        <path d="M-40,-118 L-46,-160 L-14,-132 Z M40,-118 L46,-160 L14,-132 Z" fill="#0b0b0f"/>
        <ellipse cx="0" cy="-112" rx="44" ry="36" fill="#0b0b0f"/>
        <ellipse cx="-16" cy="-116" rx="9" ry="7" fill="#e8f27a"/><ellipse cx="16" cy="-116" rx="9" ry="7" fill="#e8f27a"/>
        <ellipse cx="-16" cy="-116" rx="2.5" ry="6" fill="#111"/><ellipse cx="16" cy="-116" rx="2.5" ry="6" fill="#111"/></svg>`;
    case 'candle':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="200" viewBox="-30 -50 60 100">${candle(0, 0)}</svg>`;
    case 'lantern': // hand-held red paper lantern on a short bamboo stick; glow centre at local y -28
      return `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="200" viewBox="-30 -50 60 100">
        <path d="M0,-49 L0,-46" stroke="#3a2a1a" stroke-width="3"/><path d="M0,-49 L0,10" stroke="#8a6a3a" stroke-width="0"/>
        <ellipse cx="0" cy="-28" rx="17" ry="19" fill="#d23a2a"/><ellipse cx="0" cy="-28" rx="9" ry="13" fill="#ffd28a" opacity=".6"/>
        <path d="M-9,-46 Q-14,-28 -9,-10 M9,-46 Q14,-28 9,-10 M0,-47 L0,-9" stroke="#000" stroke-opacity=".25" stroke-width="1.5" fill="none"/>
        <rect x="-9" y="-49" width="18" height="5" fill="#2a1a14"/><rect x="-9" y="-12" width="18" height="5" fill="#2a1a14"/>
        <path d="M0,-7 L0,4" stroke="#e8b040" stroke-width="2.5"/></svg>`;
    case 'car':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${640 * 2}" height="${300 * 2}" viewBox="-320 -280 640 300">
        <path d="M-290,-40 L-290,-150 Q-290,-170 -270,-175 L-150,-180 L-90,-255 Q-80,-265 -60,-265 L150,-265 Q175,-265 190,-245 L250,-170 L285,-160 Q300,-155 300,-135 L300,-40 Z" fill="#c9b48a" stroke="#2c2724" stroke-width="7"/>
        <path d="M-80,-245 L-130,-180 L-10,-180 L-10,-245 Z M10,-245 L10,-180 L130,-180 L130,-245 Z M150,-245 L150,-180 L230,-175 L180,-240 Z" fill="#3c4660" stroke="#2c2724" stroke-width="5"/>
        <path d="M-290,-110 L300,-110" stroke="#8a6f4a" stroke-width="10"/><rect x="270" y="-140" width="26" height="18" rx="4" fill="#ffe7a0"/>
        <circle cx="-180" cy="-40" r="46" fill="#26221f"/><circle cx="-180" cy="-40" r="18" fill="#8d8d86"/>
        <circle cx="190" cy="-40" r="46" fill="#26221f"/><circle cx="190" cy="-40" r="18" fill="#8d8d86"/></svg>`;
    case 'tree': {
      const bells = [[-170, -330], [-95, -420], [-20, -300], [60, -455], [130, -360], [200, -290]].map(([x, y], i) =>
        `<path d="M${x},${y - 70} L${x},${y - 12}" stroke="#e8e2d0" stroke-width="2.5"/><path d="M${x - 16},${y - 14} L${x + 16},${y - 14} L${x + 22},${y + 30} L${x - 22},${y + 30} Z" fill="#7a5a3a" stroke="#3a2a1a" stroke-width="3" transform="rotate(${(i % 2 ? 6 : -5)} ${x} ${y - 14})"/>`).join('');
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${640 * 2}" height="${680 * 2}" viewBox="-320 -660 640 680">
        <g stroke="#2e241e" stroke-linecap="round" fill="none">
          <path d="M0,0 C-10,-120 12,-220 -6,-330" stroke-width="40"/>
          <path d="M-6,-300 C-60,-360 -120,-380 -190,-410" stroke-width="18"/><path d="M-4,-330 C-40,-420 -90,-470 -110,-520" stroke-width="14"/>
          <path d="M-6,-320 C40,-400 70,-480 70,-560" stroke-width="15"/><path d="M0,-280 C70,-320 150,-330 230,-370" stroke-width="16"/>
          <path d="M-150,-395 C-170,-430 -200,-450 -230,-460 M200,-355 C230,-400 250,-430 280,-440 M60,-500 C90,-530 120,-560 120,-600" stroke-width="7"/>
        </g>${bells}
        <ellipse cx="0" cy="0" rx="120" ry="16" fill="#000" opacity=".25"/></svg>`;
    }
    case 'footprints': {
      let f = ''; const pts = [];
      for (let i = 0; i < 26; i++) { const a = (i / 13) * Math.PI * 2; pts.push([Math.cos(a) * (240 - i * 3), Math.sin(a) * (60 - i), a]); }
      for (let i = 0; i < 8; i++) pts.push([260 + i * 70, 20 + (i % 2) * 22, 0]);
      pts.forEach(([x, y, a], i) => { const r = ((a + Math.PI / 2) * 180) / Math.PI; f += `<g transform="translate(${x.toFixed(0)},${(y + (i % 2 ? 10 : -10)).toFixed(0)}) rotate(${r.toFixed(0)})"><ellipse rx="8" ry="15" fill="#3a2a22" opacity=".55"/><circle cx="-5" cy="-19" r="3" fill="#3a2a22" opacity=".5"/><circle cx="1" cy="-21" r="3" fill="#3a2a22" opacity=".5"/><circle cx="6" cy="-19" r="2.6" fill="#3a2a22" opacity=".5"/></g>`; });
      return `<svg xmlns="http://www.w3.org/2000/svg" width="${1100 * 2}" height="${240 * 2}" viewBox="-300 -120 1100 240">${f}</svg>`;
    }
    default: throw new Error('unknown prop ' + p.type);
  }
}

export async function buildAssets({ shots, cast, outDir }) {
  fs.mkdirSync(outDir, { recursive: true });
  const jobs = new Map(); // file -> svg
  const manifest = { layers: {}, actors: [], props: [] };

  const locs = [...new Set(shots.map((s) => s.loc))];
  for (const loc of locs) {
    const L = LOCATIONS[loc]();
    manifest.layers[loc] = { ...L, layers: L.layers.map((ly) => {
      if (ly === 'ACTORS') return 'ACTORS';
      const svg = wrapLayer(ly.svg);
      const soft = wrapLayer(`<g filter="url(#b6)">${ly.svg}</g>`);
      const f = `L_${loc}_${ly.id}_${hash(svg)}.png`, fs2 = `L_${loc}_${ly.id}_${hash(soft)}_soft.png`;
      jobs.set(f, svg); jobs.set(fs2, soft);
      return { id: ly.id, depth: ly.depth, src: f, soft: fs2 };
    }) };
  }

  shots.forEach((s, si) => {
    s._actors = (s.actors || []).map((a) => {
      const v = actorVariants(cast, a), out = {};
      for (const [k, svg] of Object.entries(v)) { const f = `A_${a.id}_${k}_${hash(svg)}.png`; jobs.set(f, svg); out[k] = f; }
      return { ...a, sprites: out };
    });
    s._props = (s.props || []).map((p) => { const svg = propSvg(p); const f = `P_${p.type}_${hash(svg)}.png`; jobs.set(f, svg); return { ...p, src: f }; });
  });

  const todo = [...jobs.entries()].filter(([f]) => !fs.existsSync(path.join(outDir, f)));
  if (todo.length) {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: LW, height: LH } });
    let i = 0;
    for (const [f, svg] of todo) {
      const w = +svg.match(/width="(\d+(?:\.\d+)?)"/)[1], h = +svg.match(/height="(\d+(?:\.\d+)?)"/)[1];
      await page.setViewportSize({ width: Math.ceil(w), height: Math.ceil(h) });
      await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
      await page.screenshot({ path: path.join(outDir, f), omitBackground: true, clip: { x: 0, y: 0, width: Math.ceil(w), height: Math.ceil(h) } });
      if (++i % 25 === 0) console.log(`  assets ${i}/${todo.length}`);
    }
    await browser.close();
  }
  console.log(`assets: ${jobs.size} total, ${todo.length} rendered`);
  return manifest;
}
