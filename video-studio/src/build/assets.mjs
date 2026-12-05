// Renders every background layer (normal + depth-of-field soft version) and every character/prop
// sprite an episode needs into PNG files. Cached by content hash, so re-runs only render changes.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { chromium } from 'playwright';
import { LOCATIONS, wrapLayer, LW, LH } from '../lib/locations.mjs';
import { chibi, shadowFigure, candle } from '../lib/chibi.mjs';

export const SPRITE = { scale: 2.4, x0: -210, y0: -560, w: 420, h: 600 }; // local box → px = box*scale
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 16);

export function actorSpec(cast, a) {
  const base = { ...cast[a.id] };
  for (const k of ['eyes', 'mouth', 'armL', 'armR', 'candle', 'flip', 'weapon', 'vein', 'sweat', 'hat', 'flagColor']) if (a[k] !== undefined) base[k] = a[k];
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
    case 'cannon': // bronze siege cannon on a wooden carriage, barrel to the right
      return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="280" viewBox="-160 -120 320 140">
        <path d="M-120,-30 L80,-30 L60,-6 L-110,-6 Z" fill="#6a4424" stroke="#3a2414" stroke-width="4"/>
        <path d="M-110,-58 L130,-86 L134,-66 L-106,-28 Z" fill="#a8823a" stroke="#5a4218" stroke-width="4"/><circle cx="-112" cy="-44" r="16" fill="#a8823a" stroke="#5a4218" stroke-width="4"/>
        <path d="M-40,-66 L-36,-40 M40,-76 L44,-50" stroke="#5a4218" stroke-width="5"/>
        <circle cx="-70" cy="-6" r="26" fill="#4a3018" stroke="#2a1a0c" stroke-width="5"/><circle cx="50" cy="-6" r="26" fill="#4a3018" stroke="#2a1a0c" stroke-width="5"/>
        <circle cx="-70" cy="-6" r="6" fill="#2a1a0c"/><circle cx="50" cy="-6" r="6" fill="#2a1a0c"/></svg>`;
    case 'tent': // Burmese siege camp: cloth pavilion behind a log stockade
      return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="560" viewBox="-200 -260 400 280">
        <path d="M-150,-120 L0,-240 L150,-120 Z" fill="${p.color || '#e8dcc0'}" stroke="#6a5a3a" stroke-width="4"/><rect x="-130" y="-120" width="260" height="90" fill="${p.color || '#e8dcc0'}" stroke="#6a5a3a" stroke-width="4"/>
        <path d="M0,-240 L0,-270" stroke="#5a3a1a" stroke-width="5"/><path d="M0,-270 L46,-262 L0,-250 Z" fill="#2f7a4a"/>
        <rect x="-26" y="-100" width="52" height="70" fill="#3a2a1a"/>
        ${Array.from({ length: 17 }, (_, i) => `<path d="M${-190 + i * 24},10 L${-190 + i * 24},-60 L${-180 + i * 24},-74 L${-170 + i * 24},-60 L${-170 + i * 24},10 Z" fill="#7a5a32" stroke="#3a2414" stroke-width="3"/>`).join('')}
        <path d="M-196,-36 L210,-36" stroke="#3a2414" stroke-width="6"/></svg>`;
    case 'boat': // Siamese long war boat with rowers' oars and a curved prow
      return `<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="460" viewBox="-360 -200 720 230">
        <path d="M-340,-60 C-300,-10 300,-10 330,-70 C340,-120 320,-170 300,-190 C310,-140 300,-100 280,-80 L-300,-80 C-320,-110 -330,-140 -340,-150 Z" fill="#8a2a22" stroke="#3a140e" stroke-width="5"/>
        <path d="M-300,-80 L280,-80" stroke="#d9a531" stroke-width="7"/>
        ${Array.from({ length: 12 }, (_, i) => `<path d="M${-250 + i * 44},-74 L${-280 + i * 44},10" stroke="#6a4424" stroke-width="6" stroke-linecap="round"/>`).join('')}
        <path d="M-20,-80 L-20,-150 L40,-150 L40,-80" fill="#c0332a" stroke="#6a1a14" stroke-width="4"/></svg>`;
    case 'junk': // Chinese-style junk with battened sails (Phraya Tak's fleet)
      return `<svg xmlns="http://www.w3.org/2000/svg" width="1040" height="900" viewBox="-260 -420 520 450">
        <path d="M-240,-90 L240,-110 C230,-40 160,10 0,14 C-150,10 -230,-30 -240,-90 Z" fill="#6a4424" stroke="#2a1a0c" stroke-width="5"/>
        <path d="M-240,-90 L-250,-140 L-170,-100 Z M240,-110 L260,-160 L170,-104 Z" fill="#6a4424" stroke="#2a1a0c" stroke-width="5"/>
        ${[[-60, 300, 150], [90, 250, 120]].map(([x, h, w]) => `<path d="M${x},-100 L${x},${-100 - h - 20}" stroke="#3a2414" stroke-width="7"/><path d="M${x},${-100 - h} L${x + w},${-100 - h + 30} L${x + w + 10},-130 L${x},-120 Z" fill="${p.color || '#c96a3a'}" stroke="#5a2a14" stroke-width="4"/>${Array.from({ length: 6 }, (_, i) => `<path d="M${x},${-120 - (i + 1) * h / 7} L${x + w + 4},${-130 - (i + 1) * (h - 30) / 7}" stroke="#5a2a14" stroke-width="3"/>`).join('')}`).join('')}
        <circle cx="180" cy="-70" r="12" fill="#f2e6c8"/><circle cx="183" cy="-70" r="5" fill="#2a1a0c"/></svg>`;
    case 'fire': // a cluster of flames; glow is added by the player
      return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="420" viewBox="-80 -200 160 210">
        <path d="M-70,0 C-80,-60 -40,-90 -46,-140 C-20,-110 -10,-90 -4,-60 C0,-110 20,-150 10,-196 C50,-150 70,-100 60,-60 C70,-80 76,-90 74,-110 C90,-70 86,-20 70,0 Z" fill="#e8602a"/>
        <path d="M-46,0 C-50,-40 -20,-60 -24,-96 C0,-70 6,-50 8,-30 C14,-60 30,-80 28,-110 C50,-80 56,-40 46,0 Z" fill="#f6b23a"/>
        <path d="M-20,0 C-20,-24 0,-36 -2,-56 C16,-40 22,-20 18,0 Z" fill="#fff0a8"/></svg>`;
    case 'croc': { // big cartoon crocodile facing right, belly baseline y=0; p.crown adds a gold crest (Chalawan)
      const g = p.color || '#4a6a3a', d = '#34502a', b = '#c8c890';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="-300 -180 600 200">
        <path d="M-120,-40 C-200,-40 -250,-20 -296,-4 C-250,-8 -190,0 -120,0 Z" fill="${g}" stroke="${d}" stroke-width="4"/>
        <path d="M-130,-60 C-120,-100 120,-100 160,-70 L170,-10 C120,0 -100,4 -130,-4 Z" fill="${g}" stroke="${d}" stroke-width="5"/>
        <path d="M-120,-8 C-60,4 100,4 160,-10" stroke="${b}" stroke-width="10" fill="none"/>
        ${Array.from({ length: 8 }, (_, i) => `<path d="M${-110 + i * 32},-84 l12,-16 l12,16 Z" fill="${d}"/>`).join('')}
        ${[-90, 90].map((x) => `<path d="M${x - 18},-16 L${x - 26},14 L${x + 18},14 L${x + 12},-16 Z" fill="${g}" stroke="${d}" stroke-width="4"/>`).join('')}
        <path d="M150,-74 C190,-84 250,-70 296,-46 L296,-30 C250,-24 200,-20 160,-14 Z" fill="${g}" stroke="${d}" stroke-width="5"/>
        <path d="M160,-14 C210,-16 260,-20 294,-26 L292,-8 C250,-2 200,0 166,-2 Z" fill="${g}" stroke="${d}" stroke-width="5"/>
        ${Array.from({ length: 6 }, (_, i) => `<path d="M${190 + i * 17},-28 l6,10 l6,-10 Z" fill="#fff"/>`).join('')}
        <circle cx="196" cy="-86" r="18" fill="${g}" stroke="${d}" stroke-width="4"/><circle cx="200" cy="-88" r="10" fill="${p.eye || '#f2d040'}"/><ellipse cx="202" cy="-88" rx="3" ry="8" fill="#1a1a10"/>
        ${p.crown ? `<path d="M170,-100 L178,-136 L192,-112 L204,-146 L214,-112 L228,-134 L232,-100 Z" fill="#e0b13a" stroke="#8a6a1a" stroke-width="3"/><circle cx="204" cy="-118" r="6" fill="#b8282a"/>` : ''}
      </svg>`;
    }
    case 'squirrel': // small white squirrel with a tiny gold bell, facing right, feet at y=0
      return `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300" viewBox="-75 -140 150 150">
        <path d="M-20,-20 C-70,-30 -80,-90 -50,-130 C-30,-100 -40,-60 -10,-50 Z" fill="#f6f4ee" stroke="#c8c4b8" stroke-width="3"/>
        <ellipse cx="10" cy="-36" rx="30" ry="32" fill="#fbfaf6" stroke="#c8c4b8" stroke-width="3"/><circle cx="34" cy="-74" r="20" fill="#fbfaf6" stroke="#c8c4b8" stroke-width="3"/>
        <path d="M28,-92 l4,-16 l8,14 Z" fill="#fbfaf6" stroke="#c8c4b8" stroke-width="2"/><circle cx="42" cy="-76" r="4" fill="#c83a4a"/><circle cx="54" cy="-70" r="3" fill="#e8a8a8"/>
        <circle cx="26" cy="-52" r="7" fill="#e0b13a" stroke="#8a6a1a" stroke-width="2"/><path d="M0,-4 l6,-14 M24,-4 l4,-14" stroke="#c8c4b8" stroke-width="5" stroke-linecap="round"/>
      </svg>`;
    case 'kitty': // cute ginger cat standing, facing right, feet at y=0
      return `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="360" viewBox="-100 -170 200 180">
        <path d="M-60,-40 C-100,-50 -100,-110 -80,-120" stroke="${p.color || '#e08a3a'}" stroke-width="14" fill="none" stroke-linecap="round"/>
        <ellipse cx="-10" cy="-40" rx="56" ry="34" fill="${p.color || '#e08a3a'}" stroke="#7a4a1a" stroke-width="4"/>
        <path d="M-50,-10 l0,10 M-24,-10 l0,10 M10,-10 l0,10 M34,-10 l0,10" stroke="#7a4a1a" stroke-width="12" stroke-linecap="round"/>
        <circle cx="44" cy="-86" r="40" fill="${p.color || '#e08a3a'}" stroke="#7a4a1a" stroke-width="4"/>
        <path d="M14,-112 L18,-150 L40,-122 Z M56,-122 L78,-148 L78,-108 Z" fill="${p.color || '#e08a3a'}" stroke="#7a4a1a" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="34" cy="-90" r="6" fill="#2a1a10"/><circle cx="62" cy="-90" r="6" fill="#2a1a10"/><circle cx="36" cy="-92" r="2" fill="#fff"/><circle cx="64" cy="-92" r="2" fill="#fff"/>
        <path d="M46,-76 l6,0 l-3,5 Z" fill="#e87a8a"/><path d="M30,-74 l-30,-4 M30,-70 l-30,4 M66,-74 l30,-4 M66,-70 l30,4" stroke="#7a4a1a" stroke-width="2"/>
        <path d="M-40,-66 l10,20 M-20,-72 l8,22 M0,-72 l4,20" stroke="#b8602a" stroke-width="6" stroke-linecap="round"/></svg>`;
    case 'dog': // friendly brown dog standing, facing right, feet at y=0
      return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="400" viewBox="-120 -190 240 200">
        <path d="M-80,-70 C-110,-90 -110,-120 -96,-130" stroke="${p.color || '#a8743a'}" stroke-width="16" fill="none" stroke-linecap="round"/>
        <ellipse cx="-14" cy="-56" rx="74" ry="40" fill="${p.color || '#a8743a'}" stroke="#4a2a10" stroke-width="4"/>
        <path d="M-66,-24 l0,22 M-36,-24 l0,22 M20,-24 l0,22 M46,-24 l0,22" stroke="#4a2a10" stroke-width="16" stroke-linecap="round"/>
        <ellipse cx="58" cy="-112" rx="42" ry="38" fill="${p.color || '#a8743a'}" stroke="#4a2a10" stroke-width="4"/><ellipse cx="96" cy="-100" rx="24" ry="18" fill="#e8d0a8" stroke="#4a2a10" stroke-width="4"/>
        <ellipse cx="22" cy="-112" rx="14" ry="30" fill="#6a4020" transform="rotate(20 22 -112)"/><circle cx="110" cy="-108" r="8" fill="#1a1010"/>
        <circle cx="66" cy="-122" r="6" fill="#1a1010"/><circle cx="68" cy="-124" r="2" fill="#fff"/><path d="M96,-88 q8,10 0,16" stroke="#c84a4a" stroke-width="6" fill="none"/></svg>`;
    case 'rat': // small gray rat, facing right, feet at y=0; p.orb puts a glowing crystal in its mouth
      return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="220" viewBox="-80 -80 180 110">
        <path d="M-40,-14 C-70,-14 -76,10 -60,20" stroke="#c8a0a0" stroke-width="5" fill="none" stroke-linecap="round"/>
        <ellipse cx="0" cy="-22" rx="42" ry="24" fill="${p.color || '#8a8a92'}" stroke="#3a3a42" stroke-width="3"/>
        <path d="M36,-34 C50,-46 66,-30 72,-20 C60,-14 44,-12 36,-16 Z" fill="${p.color || '#8a8a92'}" stroke="#3a3a42" stroke-width="3"/>
        <circle cx="34" cy="-46" r="12" fill="#c8a0a8" stroke="#3a3a42" stroke-width="3"/><circle cx="52" cy="-32" r="4" fill="#1a1a1a"/><circle cx="72" cy="-22" r="4" fill="#e87a8a"/>
        <path d="M-20,-2 l0,6 M16,-2 l0,6" stroke="#3a3a42" stroke-width="6" stroke-linecap="round"/>
        ${p.orb ? '<circle cx="78" cy="-16" r="13" fill="#e8f8ff" stroke="#7ac8e8" stroke-width="3"/><circle cx="74" cy="-20" r="4" fill="#fff"/>' : ''}</svg>`;
    case 'orb': // glowing magic crystal ball on a small stand, base at y=0
      return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="280" viewBox="-60 -140 120 140">
        <defs><radialGradient id="og" cx=".4" cy=".35"><stop offset="0" stop-color="#ffffff"/><stop offset=".5" stop-color="#bfe8ff"/><stop offset="1" stop-color="#5ab0e0"/></radialGradient></defs>
        <circle cx="0" cy="-130" r="0" fill="none"/>${p.stand === false ? '' : '<path d="M-36,0 L36,0 L24,-24 L-24,-24 Z" fill="#b8862e" stroke="#5a3a14" stroke-width="4"/>'}
        <circle cx="0" cy="-70" r="46" fill="url(#og)" stroke="#3a8ac0" stroke-width="4"/><circle cx="-16" cy="-86" r="10" fill="#fff" opacity=".9"/></svg>`;
    case 'elephant': { // war elephant facing right, feet baseline y=0; rider sits at local (90,-220)
      const g = p.gray || '#85818e', d = '#615d6a', cap = p.color || '#b8282a', gold = '#e0b13a';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="860" viewBox="-320 -420 640 430">
        <path d="M-236,-250 C-262,-210 -262,-160 -250,-118" stroke="${d}" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M-256,-130 l-10,26 l22,-6 Z" fill="#3a3a40"/>
        <rect x="-170" y="-150" width="66" height="150" rx="22" fill="${d}"/><rect x="100" y="-150" width="66" height="150" rx="22" fill="${d}"/>
        <ellipse cx="-30" cy="-205" rx="215" ry="132" fill="${g}"/>
        <path d="M168,-250 C270,-250 268,-160 250,-110 C236,-70 244,-30 270,-14 C286,-6 296,-18 288,-28" stroke="${g}" stroke-width="58" fill="none" stroke-linecap="round"/>
        <circle cx="160" cy="-262" r="104" fill="${g}"/>
        <path d="M206,-176 C246,-150 286,-150 312,-176" stroke="#f4efe2" stroke-width="20" fill="none" stroke-linecap="round"/>
        <path d="M110,-330 C40,-340 20,-260 40,-190 C60,-150 110,-150 130,-190 Z" fill="${d}"/>
        <path d="M118,-356 Q190,-386 258,-336 L250,-312 Q190,-352 124,-330 Z" fill="${gold}" stroke="#8a6218" stroke-width="4"/><circle cx="190" cy="-360" r="12" fill="${cap}"/>
        <path d="M196,-276 l22,-8" stroke="#2a2420" stroke-width="7" stroke-linecap="round"/><circle cx="208" cy="-264" r="9" fill="#2a2420"/>
        <path d="M-180,-306 C-110,-338 -10,-340 40,-318 L30,-176 C-40,-166 -120,-166 -186,-178 Z" fill="${cap}"/>
        <path d="M-180,-306 C-110,-338 -10,-340 40,-318 M30,-176 C-40,-166 -120,-166 -186,-178" stroke="${gold}" stroke-width="10" fill="none"/>
        ${[-160, -110, -60, -10].map((x) => `<path d="M${x},-172 l12,26 l12,-26 Z" fill="${gold}"/>`).join('')}
        <path d="M-120,-250 Q-50,-270 20,-250" stroke="${gold}" stroke-width="6" fill="none" opacity=".7"/>
        <rect x="-110" y="-150" width="70" height="152" rx="22" fill="${g}"/><rect x="164" y="-160" width="70" height="162" rx="22" fill="${g}"/>
        ${[-110, 164].map((x) => `<rect x="${x}" y="-34" width="70" height="12" fill="${gold}"/>`).join('')}
        ${[-104, -84, -64, 170, 190, 210].map((x) => `<path d="M${x},2 a8,8 0 0 1 16,0" fill="#ece4d4"/>`).join('')}</svg>`;
    }
    case 'block': // limestone block on a wooden sledge, with tow ropes to the left
      return `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="320" viewBox="-160 -140 320 160">
        <path d="M-130,-10 L120,-10 L140,-24 L150,-24 L130,4 L-130,4 Z" fill="#6a4424" stroke="#3a2414" stroke-width="3"/>
        <rect x="-110" y="-120" width="210" height="110" fill="#e8d4a4" stroke="#a8905e" stroke-width="4"/><path d="M-110,-80 L100,-80 M-40,-120 L-40,-80 M40,-80 L40,-10" stroke="#c8b07e" stroke-width="3"/>
        <path d="M-130,-4 L-170,-30 M-130,-2 L-170,10" stroke="#a8845a" stroke-width="5"/></svg>`;
    case 'bag': // woven cloth shoulder bag
      return `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="280" viewBox="-60 -130 120 140">
        <path d="M-30,-70 C-40,-130 40,-130 30,-70" stroke="#8a4a2a" stroke-width="7" fill="none"/>
        <path d="M-46,-74 L46,-74 L52,0 L-52,0 Z" fill="#c0563a"/>${[-58, -42, -26].map((y) => `<path d="M-48,${y} L48,${y}" stroke="#f2d27a" stroke-width="5"/>`).join('')}
        <path d="M-52,0 L-50,8 M-30,0 L-30,10 M-10,0 L-10,10 M10,0 L10,10 M30,0 L30,10 M50,0 L50,8" stroke="#c0563a" stroke-width="4"/></svg>`;
    case 'turmeric': case 'gold': { // a small heap of turmeric roots, or the same heap turned to gold
      const g = p.type === 'gold', c = g ? '#f2c230' : '#d98a2a', d = g ? '#b8861a' : '#9a5a1a';
      return `<svg xmlns="http://www.w3.org/2000/svg" width="320" height="160" viewBox="-80 -60 160 70">
        ${[[-40, -6, 16], [-14, -10, 18], [12, -6, 15], [36, -4, 13], [-24, -26, 14], [4, -28, 15], [24, -22, 12]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.7}" fill="${c}" stroke="${d}" stroke-width="3"/>${g ? `<ellipse cx="${x - r * 0.3}" cy="${y - r * 0.25}" rx="${r * 0.3}" ry="${r * 0.15}" fill="#fff6c0"/>` : ''}`).join('')}</svg>`;
    }
    case 'banner': // war banner on a pole
      return `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="680" viewBox="-20 -330 180 340">
        <path d="M0,10 L0,-320" stroke="#5a3a1a" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="-322" r="8" fill="#d9a531"/>
        <path d="M0,-310 L150,-290 L128,-250 L150,-210 L0,-220 Z" fill="${p.color || '#c0332a'}" stroke="#000" stroke-opacity=".25" stroke-width="3"/>
        ${p.mark ? `<circle cx="62" cy="-262" r="24" fill="${p.mark}"/>` : ''}</svg>`;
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
    s._props = (s.props || []).map((p) => { if (p.type === 'route') return { ...p }; const svg = propSvg(p); const f = `P_${p.type}_${hash(svg)}.png`; jobs.set(f, svg); return { ...p, src: f }; });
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
