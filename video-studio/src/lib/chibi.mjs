// Code-drawn chibi character builder (SVG). Origin = feet centre, character ~310 units tall.
let UID = 0;
const uid = (p) => `${p}${++UID}`;

export const STYLES = {
  // A: paper-sticker look, thick cream outline, soft volume shading
  sticker: { outline: '#e6dccb', outlineW: 6, line: '#2b2522', shade: 0.38, cheek: 0.0, armW: 7, faceLine: 3 },
  // B: flat pastel storybook, thin dark outline, rosy cheeks
  pastel: { outline: '#3a2b2e', outlineW: 2.5, line: '#3a2b2e', shade: 0.18, cheek: 0.45, armW: 6, faceLine: 3 },
  // C: muted ink, light outline, deeper shading
  ink: { outline: '#d9dcd4', outlineW: 4, line: '#22262a', shade: 0.45, cheek: 0.12, armW: 6, faceLine: 2.6 },
};

const HEAD = { cx: 0, cy: -215, rx: 88, ry: 82 };
const BODY = 'M-50,-148 C-64,-146 -72,-112 -72,-66 L-72,-40 Q-72,-28 -60,-28 L60,-28 Q72,-28 72,-40 L72,-66 C72,-112 64,-146 50,-148 Z';

function hairBack(c) {
  switch (c.hair) {
    case 'long': return `<path d="M-96,-215 C-104,-140 -86,-120 -60,-118 L60,-118 C86,-120 104,-140 96,-215 Z" fill="${c.hairColor}"/>`;
    case 'curly': {
      let s = '';
      for (let i = 0; i < 9; i++) { const a = Math.PI * (0.95 + i * 0.14); s += `<circle cx="${(Math.cos(a) * 92).toFixed(1)}" cy="${(-215 + Math.sin(a) * 86).toFixed(1)}" r="30" fill="${c.hairColor}"/>`; }
      return s;
    }
    default: return '';
  }
}

function bumpyEdge(x0, x1, y, n, amp) {
  // bangs edge going right->left with scallops
  let d = '';
  const w = (x1 - x0) / n;
  for (let i = n - 1; i >= 0; i--) {
    const xa = x0 + i * w;
    d += ` Q${(xa + w / 2).toFixed(1)},${(y + amp + (i % 2) * 6).toFixed(1)} ${xa.toFixed(1)},${(y - (i === 0 ? -12 : 0)).toFixed(1)}`;
  }
  return d;
}

function hairFront(c) {
  const f = c.hairColor;
  const hl = `<path d="M-40,-280 Q0,-292 40,-280" stroke="#fff" stroke-opacity=".18" stroke-width="7" fill="none" stroke-linecap="round"/>`;
  switch (c.hair) {
    case 'bowl':
      return `<path d="M-94,-196 A96,90 0 1 1 94,-196 C84,-236 50,-244 0,-242 C-50,-244 -84,-236 -94,-196 Z" fill="${f}"/>${hl}`;
    case 'swoop':
      return `<path d="M-94,-190 A96,90 0 1 1 94,-186 C76,-252 26,-252 -28,-238 C-62,-228 -82,-214 -94,-190 Z" fill="${f}"/>${hl}`;
    case 'messy':
      return `<path d="M-94,-196 A97,92 0 1 1 94,-196${bumpyEdge(-94, 94, -236, 7, 16)} Z" fill="${f}"/>
        <path d="M-20,-296 q8,-20 22,-14 M18,-294 q10,-16 22,-6" stroke="${f}" stroke-width="10" fill="none" stroke-linecap="round"/>${hl}`;
    case 'wavy':
      return `<path d="M-98,-186 A100,96 0 1 1 98,-186 C92,-212 86,-226 70,-236 C50,-226 30,-246 6,-238 C-16,-250 -40,-228 -62,-240 C-80,-232 -92,-214 -98,-186 Z" fill="${f}"/>
        <path d="M-60,-276 q20,-10 34,4 q16,-14 34,-2 q18,-10 32,6" stroke="#000" stroke-opacity=".15" stroke-width="5" fill="none"/>${hl}`;
    case 'long':
      return `<path d="M-96,-180 A98,100 0 1 1 96,-180 C88,-230 60,-246 10,-246 C-30,-246 -70,-236 -96,-180 Z" fill="${f}"/>${hl}`;
    case 'curly': {
      let s = '';
      const pts = [[-70, -262], [-36, -284], [0, -290], [36, -284], [70, -262], [-88, -232], [88, -232], [-52, -252], [-14, -262], [24, -260], [56, -248]];
      for (const [x, y] of pts) s += `<circle cx="${x}" cy="${y}" r="27" fill="${f}"/>`;
      for (const [x, y] of pts.slice(0, 5)) s += `<path d="M${x - 12},${y + 4} q12,-14 24,0" stroke="#fff" stroke-opacity=".28" stroke-width="3" fill="none"/>`;
      return s;
    }
    case 'bun':
      return `<circle cx="0" cy="-298" r="30" fill="${f}"/><path d="M-94,-196 A96,90 0 1 1 94,-196 C84,-236 50,-244 0,-242 C-50,-244 -84,-236 -94,-196 Z" fill="${f}"/>${hl}`;
    default: return '';
  }
}

function hat(c) {
  const h = c.hatColor || '#6b5a44';
  switch (c.hat) {
    case 'newsboy':
      return `<path d="M-100,-238 A102,80 0 0 1 104,-236 Q0,-250 -100,-238 Z" fill="${h}"/>
        <path d="M-70,-238 Q0,-262 74,-238 Q0,-226 -70,-238 Z" fill="#000" fill-opacity=".25"/>
        <circle cx="0" cy="-310" r="7" fill="#000" fill-opacity=".2"/>`;
    case 'cap':
      return `<path d="M-98,-232 A98,76 0 0 1 98,-232 Z" fill="${h}"/>
        <path d="M-60,-236 Q30,-262 120,-228 Q40,-214 -60,-236 Z" fill="${h}" stroke="#000" stroke-opacity=".2" stroke-width="3"/>
        <path d="M0,-318 L0,-236" stroke="#000" stroke-opacity=".15" stroke-width="3"/><circle cx="0" cy="-318" r="6" fill="${h}"/>`;
    case 'straw':
      return `<ellipse cx="0" cy="-246" rx="150" ry="34" fill="${h}"/>
        <path d="M-80,-248 C-86,-330 86,-330 80,-248 Z" fill="${h}"/>
        <path d="M-82,-262 Q0,-276 82,-262 L80,-246 Q0,-260 -80,-246 Z" fill="#2e2a28"/>
        <ellipse cx="0" cy="-246" rx="150" ry="34" fill="none" stroke="#000" stroke-opacity=".12" stroke-width="3"/>`;
    default: return '';
  }
}

function eyes(c, s) {
  const L = s.line, y = -206, dx = 32;
  switch (c.eyes) {
    case 'closed':
      return [-1, 1].map((k) => `<path d="M${k * dx - 11},${y} Q${k * dx},${y + 8} ${k * dx + 11},${y}" stroke="${L}" stroke-width="${s.faceLine + 0.5}" fill="none" stroke-linecap="round"/>`).join('');
    case 'sad':
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y + 2}" rx="5.5" ry="7.5" fill="${L}"/><path d="M${k * dx - 12 * k},${y - 27} L${k * dx + 13 * k},${y - 18}" stroke="${L}" stroke-width="${s.faceLine}" stroke-linecap="round"/><path d="M${k * dx + 4 * k},${y + 14} q2,10 0,16" stroke="#8fc6ef" stroke-width="4" fill="none" stroke-linecap="round"/>`).join('');
    case 'wide':
      return [-1, 1].map((k) => `<circle cx="${k * dx}" cy="${y}" r="27" fill="#f6f2ea" stroke="${L}" stroke-width="${s.faceLine}"/><circle cx="${k * dx + k * 2}" cy="${y + 1}" r="3.6" fill="${L}"/>`).join('');
    case 'happy':
      return [-1, 1].map((k) => `<path d="M${k * dx - 10},${y + 3} Q${k * dx},${y - 9} ${k * dx + 10},${y + 3}" stroke="${L}" stroke-width="${s.faceLine + 1}" fill="none" stroke-linecap="round"/>`).join('');
    case 'smug':
      return [-1, 1].map((k) => `<path d="M${k * dx - 12},${y - 2} Q${k * dx},${y - 8} ${k * dx + 12},${y - 2}" stroke="${L}" stroke-width="${s.faceLine}" fill="none" stroke-linecap="round"/><ellipse cx="${k * dx}" cy="${y + 4}" rx="5" ry="4" fill="${L}"/>`).join('');
    case 'determined':
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y + 2}" rx="6" ry="8" fill="${L}"/><path d="M${k * dx - 14 * k},${y - 14} L${k * dx + 16 * k},${y - 26}" stroke="${L}" stroke-width="${s.faceLine + 1}" stroke-linecap="round"/>`).join('');
    case 'worried':
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y + 2}" rx="5.5" ry="7.5" fill="${L}"/><path d="M${k * dx - 12 * k},${y - 27} L${k * dx + 13 * k},${y - 18}" stroke="${L}" stroke-width="${s.faceLine}" stroke-linecap="round"/>`).join('');
    default: // dot
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y}" rx="6" ry="8" fill="${L}"/><circle cx="${k * dx + 2}" cy="${y - 3}" r="1.8" fill="#fff"/>`).join('');
  }
}

function mouth(c, s) {
  const L = s.line, y = -170;
  switch (c.mouth) {
    case 'flat': return `<path d="M-10,${y} L10,${y}" stroke="${L}" stroke-width="${s.faceLine}" stroke-linecap="round"/>`;
    case 'o': return `<ellipse cx="0" cy="${y}" rx="7" ry="10" fill="#5a2e2a" stroke="${L}" stroke-width="2"/>`;
    case 'wavy': return `<path d="M-14,${y} l5,-4 l5,4 l5,-4 l5,4 l5,-4" stroke="${L}" stroke-width="${s.faceLine - 0.4}" fill="none" stroke-linejoin="round"/>`;
    case 'open': return `<path d="M-13,${y - 5} Q0,${y - 2} 13,${y - 5} Q10,${y + 12} 0,${y + 12} Q-10,${y + 12} -13,${y - 5} Z" fill="#6b2f2c" stroke="${L}" stroke-width="2"/><ellipse cx="0" cy="${y + 7}" rx="6" ry="3.5" fill="#d9746c"/>`;
    default: return `<path d="M-12,${y - 3} Q0,${y + 7} 12,${y - 3}" stroke="${L}" stroke-width="${s.faceLine}" fill="none" stroke-linecap="round"/>`;
  }
}

function outfit(c, s, patId) {
  const o = c.outfitColor, pants = c.pantsColor || '#3b3f4a';
  let out = '';
  // pants / skirt band
  if (c.outfit === 'floral') {
    out += `<path d="M-72,-66 L72,-66 L72,-40 Q72,-28 60,-28 L-60,-28 Q-72,-28 -72,-40 Z" fill="${c.skirtColor || '#a8576f'}"/>
      <path d="M-72,-48 L72,-48 M-72,-40 L72,-40" stroke="#e9c27a" stroke-width="3" stroke-dasharray="6 4"/>`;
  } else {
    out += `<path d="M-72,-62 L72,-62 L72,-40 Q72,-28 60,-28 L-60,-28 Q-72,-28 -72,-40 Z" fill="${pants}"/>`;
  }
  const top = `M-50,-148 C-64,-146 -72,-112 -72,-66 L-72,-58 L72,-58 L72,-66 C72,-112 64,-146 50,-148 Z`;
  switch (c.outfit) {
    case 'jacket':
      out += `<path d="${top}" fill="${o}"/>
        <path d="M-22,-146 L22,-146 L14,-58 L-14,-58 Z" fill="${c.innerColor || '#efe8dc'}"/>
        <path d="M-22,-146 L-8,-118 L-26,-112 Z M22,-146 L8,-118 L26,-112 Z" fill="${c.innerColor || '#efe8dc'}" stroke="#000" stroke-opacity=".15" stroke-width="2"/>
        <path d="M-24,-146 L-16,-58 M24,-146 L16,-58" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`;
      break;
    case 'hoodie':
      out += `<path d="${top}" fill="${o}"/>
        <path d="M-46,-150 Q0,-120 46,-150" stroke="#000" stroke-opacity=".25" stroke-width="10" fill="none"/>
        <path d="M-12,-132 L-14,-104 M12,-132 L14,-104" stroke="#e8e3da" stroke-width="3" stroke-linecap="round"/>
        <path d="M-34,-84 L34,-84 L28,-62 L-28,-62 Z" fill="#000" fill-opacity=".14"/>`;
      break;
    case 'polo':
      out += `<path d="${top}" fill="${o}"/>
        <path d="M-30,-148 L0,-128 L30,-148 L20,-134 L0,-118 L-20,-134 Z" fill="${c.innerColor || '#3e4a6a'}"/>
        <path d="M0,-128 L0,-104" stroke="#000" stroke-opacity=".25" stroke-width="3"/>`;
      break;
    case 'shirt_tie':
      out += `<path d="${top}" fill="${o}"/>
        <path d="M-26,-148 L0,-128 L26,-148" stroke="#000" stroke-opacity=".2" stroke-width="3" fill="none"/>
        <path d="M0,-130 L-7,-118 L0,-82 L7,-118 Z" fill="${c.innerColor || '#26304f'}"/>`;
      break;
    case 'safari':
      out += `<path d="${top}" fill="${o}"/>
        <path d="M-30,-148 L0,-122 L30,-148 L22,-132 L0,-116 L-22,-132 Z" fill="#000" fill-opacity=".22"/>
        <rect x="-50" y="-112" width="28" height="22" rx="3" fill="#000" fill-opacity=".14"/><rect x="22" y="-112" width="28" height="22" rx="3" fill="#000" fill-opacity=".14"/>
        <rect x="24" y="-124" width="22" height="8" rx="2" fill="#f2f0ea"/>`;
      break;
    case 'floral':
      out += `<path d="${top}" fill="url(#${patId})"/>
        <path d="M-24,-148 L0,-126 L24,-148" stroke="#fff" stroke-width="5" fill="none"/>
        ${[-118, -98, -78].map((y) => `<circle cx="0" cy="${y}" r="4" fill="#fff"/>`).join('')}`;
      break;
    default: // tee
      out += `<path d="${top}" fill="${o}"/><path d="M-24,-148 Q0,-132 24,-148" stroke="#000" stroke-opacity=".2" stroke-width="4" fill="none"/>`;
  }
  return out;
}

function arm(side, pose, s) {
  const k = side === 'L' ? -1 : 1;
  const sx = 56 * k, sy = -128;
  let d, hx, hy;
  switch (pose) {
    case 'wave': d = `M${sx},${sy} C${sx + 30 * k},${sy - 10} ${sx + 40 * k},${sy - 50} ${sx + 46 * k},${sy - 84}`; hx = sx + 46 * k; hy = sy - 84; break;
    case 'hold': d = `M${sx},${sy} C${sx + 18 * k},${sy + 30} ${12 * k},${sy + 70} ${8 * k},${sy + 58}`; hx = 8 * k; hy = sy + 58; break;
    case 'point': d = `M${sx},${sy} C${sx + 40 * k},${sy + 6} ${sx + 70 * k},${sy - 4} ${sx + 104 * k},${sy - 8}`; hx = sx + 104 * k; hy = sy - 8; break;
    case 'hip': d = `M${sx},${sy} C${sx + 30 * k},${sy + 20} ${sx + 24 * k},${sy + 46} ${sx + 6 * k},${sy + 58}`; hx = sx + 6 * k; hy = sy + 58; break;
    default: d = `M${sx},${sy} C${sx + 18 * k},${sy + 24} ${sx + 22 * k},${sy + 54} ${sx + 18 * k},${sy + 78}`; hx = sx + 18 * k; hy = sy + 78;
  }
  return { svg: `<path d="${d}" stroke="${s.line}" stroke-width="${s.armW}" fill="none" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="${s.armW + 1}" fill="${s.line}"/>`, hx, hy };
}

export function candle(x, y, flameId = 0) {
  return `<g class="candle" transform="translate(${x},${y})">
    <rect x="-5" y="-6" width="10" height="40" rx="3" fill="#f3ead2"/>
    <path d="M0,-6 L0,-12" stroke="#333" stroke-width="2"/>
    <path class="flame" d="M0,-34 C7,-24 8,-16 0,-11 C-8,-16 -7,-24 0,-34 Z" fill="#ffd27a"/>
    <path d="M0,-26 C3,-21 3,-16 0,-14 C-3,-16 -3,-21 0,-26 Z" fill="#fff6d8"/>
  </g>`;
}

export function chibi(c, style = 'sticker') {
  const s = STYLES[style];
  const id = uid('c');
  const patId = `${id}p`;
  const skin = c.skin || '#f0c9a0';
  const parts = [];

  // defs: shading gradient + optional pattern
  const lightX = c.lightFrom === 'right' ? 1 : c.lightFrom === 'left' ? 0 : 0.5;
  const defs = `<defs>
    <linearGradient id="${id}g" x1="${lightX}" y1="0" x2="${1 - lightX}" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".45" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${s.shade}"/>
    </linearGradient>
    <pattern id="${patId}" width="34" height="34" patternUnits="userSpaceOnUse">
      <rect width="34" height="34" fill="${c.outfitColor}"/>
      <g fill="${c.flowerColor || '#fbe2a6'}"><circle cx="9" cy="9" r="4"/><circle cx="13" cy="5" r="4"/><circle cx="5" cy="5" r="4"/><circle cx="9" cy="1" r="3"/></g><circle cx="9" cy="6" r="2" fill="#d98b5c"/>
      <g fill="#f7c6c9"><circle cx="26" cy="24" r="4"/><circle cx="30" cy="28" r="4"/><circle cx="22" cy="28" r="4"/></g><circle cx="26" cy="27" r="2" fill="#c66"/>
    </pattern>
    <clipPath id="${id}k"><ellipse cx="${HEAD.cx}" cy="${HEAD.cy}" rx="${HEAD.rx}" ry="${HEAD.ry}"/><circle cx="-86" cy="-202" r="15"/><circle cx="86" cy="-202" r="15"/><path d="${BODY}"/></clipPath>
    <filter id="${id}f" x="-40%" y="-40%" width="180%" height="180%">
      <feMorphology in="SourceAlpha" operator="dilate" radius="${s.outlineW}" result="d"/>
      <feFlood flood-color="${s.outline}"/><feComposite in2="d" operator="in" result="o"/>
      <feGaussianBlur in="o" stdDeviation=".7" result="o2"/>
      <feMerge><feMergeNode in="o2"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
  </defs>`;

  // legs
  const legC = c.legColor || s.line;
  parts.push(`<path d="M-26,-34 L-28,-2 M26,-34 L28,-2" stroke="${legC}" stroke-width="9" stroke-linecap="round"/>
    <path d="M-28,-2 l-10,0 M28,-2 l10,0" stroke="${s.line}" stroke-width="9" stroke-linecap="round"/>`);
  if (c.backpack) parts.push(`<rect x="-80" y="-140" width="160" height="96" rx="28" fill="${c.backpack}"/>`);
  if (c.outfit === 'hoodie') parts.push(`<path d="M-80,-150 Q-90,-240 0,-250 Q90,-240 80,-150 Z" fill="${c.outfitColor}"/><path d="M-80,-150 Q-90,-240 0,-250 Q90,-240 80,-150 Z" fill="#000" fill-opacity=".18"/>`);
  parts.push(hairBack(c));
  parts.push(`<path d="${BODY}" fill="${c.outfitColor}"/>`);
  parts.push(outfit(c, s, patId));
  if (c.backpack) parts.push(`<path d="M-44,-146 L-48,-74 M44,-146 L48,-74" stroke="${c.backpack}" stroke-width="12" stroke-linecap="round"/>`);
  if (c.lanyard) parts.push(`<path d="M-26,-146 L0,-104 L26,-146" stroke="#26262a" stroke-width="3" fill="none"/><rect x="-14" y="-104" width="28" height="36" rx="3" fill="#f4f1ea" stroke="#999" stroke-width="1.5"/><rect x="-9" y="-98" width="18" height="10" fill="#cfc8bb"/>`);
  if (c.bag) parts.push(`<path d="M-50,-146 L48,-64" stroke="#2c2724" stroke-width="7"/><rect x="${c.bagSide === 'L' ? -86 : 34}" y="-84" width="52" height="42" rx="8" fill="${c.bag}"/><circle cx="${c.bagSide === 'L' ? -60 : 60}" cy="-68" r="4" fill="#d9a441"/>`);
  if (c.camera) parts.push(`<path d="M-48,-146 L-20,-96 M48,-146 L20,-96" stroke="#222" stroke-width="3"/><rect x="-26" y="-104" width="52" height="34" rx="6" fill="#2d2d30"/><circle cx="0" cy="-87" r="11" fill="#555" stroke="#111" stroke-width="3"/><circle cx="0" cy="-87" r="4" fill="#9fb2c6"/>`);

  // head
  parts.push(`<circle cx="-86" cy="-202" r="15" fill="${skin}"/><circle cx="86" cy="-202" r="15" fill="${skin}"/>`);
  parts.push(`<ellipse cx="${HEAD.cx}" cy="${HEAD.cy}" rx="${HEAD.rx}" ry="${HEAD.ry}" fill="${skin}"/>`);
  if (s.cheek > 0) parts.push(`<ellipse cx="-50" cy="-178" rx="14" ry="8" fill="#f08a8a" opacity="${s.cheek}"/><ellipse cx="50" cy="-178" rx="14" ry="8" fill="#f08a8a" opacity="${s.cheek}"/>`);
  parts.push(eyes(c, s));
  parts.push(mouth(c, s));
  parts.push(hairFront(c));
  parts.push(hat(c));

  // shading overlay (clipped to silhouette)
  parts.push(`<rect x="-140" y="-340" width="280" height="340" fill="url(#${id}g)" clip-path="url(#${id}k)" style="mix-blend-mode:multiply"/>`);

  // arms (after body so they sit in front)
  const aL = arm('L', c.armL || 'down', s);
  const aR = arm('R', c.armR || 'down', s);
  parts.push(aL.svg, aR.svg);
  if (c.candle === 'L') parts.push(candle(aL.hx, aL.hy - 6));
  if (c.candle === 'R') parts.push(candle(aR.hx, aR.hy - 6));

  const flip = c.flip ? -1 : 1;
  return `<g transform="translate(${c.x},${c.y}) scale(${(c.scale || 1) * flip},${c.scale || 1})">${defs}<g filter="url(#${id}f)">${parts.join('')}</g></g>`;
}

// Tall shadow figure (non-graphic): soft dark silhouette with two faint eyes.
export function shadowFigure({ x = 0, y = 0, scale = 1, eyes = true, opacity = 0.9 } = {}) {
  return `<g transform="translate(${x},${y}) scale(${scale})" opacity="${opacity}">
    <defs><radialGradient id="sfE"><stop offset="0" stop-color="#fff6e0"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient>
    <linearGradient id="sfB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#07070b"/><stop offset=".8" stop-color="#0b0b10" stop-opacity=".95"/><stop offset="1" stop-color="#0b0b10" stop-opacity="0"/></linearGradient>
    <filter id="sfBlur" x="-30%" y="-10%" width="160%" height="120%"><feGaussianBlur stdDeviation="5"/></filter></defs>
    <g filter="url(#sfBlur)">
      <path d="M-34,-560 C-70,-560 -78,-500 -70,-470 C-120,-430 -120,-300 -110,-200 C-100,-100 -80,-20 -60,0 L60,0 C80,-20 100,-100 110,-200 C120,-300 120,-430 70,-470 C78,-500 70,-560 34,-560 Z" fill="url(#sfB)"/>
      <path d="M-100,-420 C-150,-360 -160,-260 -150,-170 M100,-420 C150,-360 160,-260 150,-170" stroke="#08080c" stroke-width="16" fill="none" stroke-linecap="round"/>
    </g>
    ${eyes ? '<circle cx="-16" cy="-505" r="9" fill="url(#sfE)"/><circle cx="16" cy="-505" r="9" fill="url(#sfE)"/>' : ''}
  </g>`;
}
