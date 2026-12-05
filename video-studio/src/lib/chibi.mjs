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
    case 'chada': { // Thai royal crown: gold band, tiered tall spire, ear flaps
      const g = c.hatColor || '#e0b13a', d = '#a87818';
      let t = `<path d="M-92,-250 Q0,-276 92,-250 L86,-226 Q0,-248 -86,-226 Z" fill="${g}" stroke="${d}" stroke-width="3"/>`;
      for (let i = 0; i < 6; i++) { const w = 70 - i * 10, y0 = -262 - i * 34; t += `<path d="M${-w},${y0} L${w},${y0} L${w - 8},${y0 - 34} L${-w + 8},${y0 - 34} Z" fill="${g}" stroke="${d}" stroke-width="3"/><circle cx="0" cy="${y0 - 16}" r="5" fill="#c9302c"/>`; }
      t += `<path d="M-14,-466 L0,-540 L14,-466 Z" fill="${g}" stroke="${d}" stroke-width="3"/>`;
      t += `<path d="M-92,-246 C-118,-230 -116,-196 -104,-178 L-90,-200 Z M92,-246 C118,-230 116,-196 104,-178 L90,-200 Z" fill="${g}" stroke="${d}" stroke-width="3"/>`;
      return t;
    }
    case 'burmese_crown': { // tall gold crown with flared side wings
      const g = c.hatColor || '#d9a531', d = '#8a6218';
      return `<path d="M-90,-246 Q0,-272 90,-246 L84,-222 Q0,-244 -84,-222 Z" fill="${g}" stroke="${d}" stroke-width="3"/>
        <path d="M-60,-258 C-70,-330 -30,-400 0,-470 C30,-400 70,-330 60,-258 Z" fill="${g}" stroke="${d}" stroke-width="3"/>
        <path d="M-30,-300 L30,-300 M-22,-350 L22,-350 M-12,-400 L12,-400" stroke="${d}" stroke-width="5"/>
        <path d="M-86,-250 C-150,-300 -160,-360 -130,-380 C-128,-330 -100,-290 -70,-270 Z M86,-250 C150,-300 160,-360 130,-380 C128,-330 100,-290 70,-270 Z" fill="${g}" stroke="${d}" stroke-width="3"/>
        <circle cx="0" cy="-286" r="9" fill="#2f8a5a"/>`;
    }
    case 'lompok': // tall white conical noble's hat with gold band
      return `<path d="M-70,-250 L0,-430 L70,-250 Z" fill="${c.hatColor || '#f2efe6'}" stroke="#bdb6a6" stroke-width="3"/><path d="M-76,-252 Q0,-272 76,-252 L72,-236 Q0,-256 -72,-236 Z" fill="#d9a531"/>`;
    case 'headband': // red cloth headband with tails (Siamese soldier)
      return `<path d="M-92,-236 Q0,-262 92,-236 L90,-214 Q0,-240 -90,-214 Z" fill="${c.hatColor || '#c0332a'}"/><path d="M88,-226 C110,-220 122,-200 118,-176 M88,-220 C104,-206 104,-186 96,-168" stroke="${c.hatColor || '#c0332a'}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
    case 'gaungbaung': // Burmese wrapped turban with side knot
      return `<path d="M-92,-226 C-96,-296 96,-296 92,-226 Q0,-246 -92,-226 Z" fill="${c.hatColor || '#efe9dc'}"/>
        <path d="M-88,-246 Q0,-270 88,-246 M-80,-268 Q0,-290 80,-268" stroke="#000" stroke-opacity=".15" stroke-width="5" fill="none"/>
        <path d="M70,-262 C110,-280 128,-262 118,-236 C108,-250 90,-252 74,-244 Z" fill="${c.hatColor || '#efe9dc'}" stroke="#000" stroke-opacity=".15" stroke-width="3"/>`;
    case 'mala': { // Thai royal war hat: tall tiered crown with a wide tilted brim
      const g = c.hatColor || '#e0b13a', d = '#8a6218';
      return `<path d="M-128,-236 Q0,-276 128,-236 Q0,-252 -128,-236 Z" fill="${g}" stroke="${d}" stroke-width="5"/>
        <path d="M-70,-250 C-72,-320 -30,-350 0,-400 C30,-350 72,-320 70,-250 Z" fill="${c.innerColor || '#7a2a22'}" stroke="${d}" stroke-width="4"/>
        <path d="M-60,-282 Q0,-296 60,-282 M-44,-322 Q0,-334 44,-322" stroke="${g}" stroke-width="8" fill="none"/>
        <path d="M-8,-396 L0,-440 L8,-396 Z" fill="${g}"/><circle cx="0" cy="-300" r="10" fill="${g}"/>`;
    }
    case 'chonmage': // samurai topknot: shaved crown band + folded knot on top
      return `<path d="M-60,-262 Q0,-282 60,-262 L54,-236 Q0,-252 -54,-236 Z" fill="${c.skin || '#e2b48c'}" opacity=".9"/><path d="M-14,-262 C-16,-300 -4,-318 6,-318 L40,-312 C46,-306 44,-298 36,-296 L10,-298 C8,-288 12,-276 14,-262 Z" fill="${c.hairColor || '#1a1414'}"/><path d="M-12,-282 L14,-282" stroke="#f2efe6" stroke-width="4"/>`;
    case 'jingasa': // flat conical lacquered war hat (ashigaru)
      return `<path d="M-130,-232 Q0,-330 130,-232 Q0,-250 -130,-232 Z" fill="${c.hatColor || '#2a2a2a'}" stroke="#111" stroke-width="3"/><circle cx="0" cy="-272" r="10" fill="#d9a531"/>`;
    case 'jp_cap': // WW2 field cap with a star and neck flaps
      return `<path d="M-92,-230 C-92,-300 92,-300 92,-230 Z" fill="${c.hatColor || '#7a7448'}"/><path d="M-96,-232 Q0,-246 96,-232 L120,-222 Q0,-234 -120,-222 Z" fill="${c.hatColor || '#7a7448'}" stroke="#000" stroke-opacity=".2" stroke-width="3"/>
        <path d="M0,-284 l6,14 l15,0 l-12,9 l5,15 l-14,-9 l-14,9 l5,-15 l-12,-9 l15,0 Z" fill="#e0b13a"/><path d="M-96,-228 L-104,-150 L-80,-150 L-74,-226 M96,-228 L104,-150 L80,-150 L74,-226" fill="${c.hatColor || '#7a7448'}" opacity=".85"/>`;
    case 'helmet_ww2': // round steel helmet with a brim
      return `<path d="M-100,-226 C-100,-320 100,-320 100,-226 Z" fill="${c.hatColor || '#5a6a4a'}" stroke="#2a3020" stroke-width="3"/><path d="M-124,-224 Q0,-246 124,-224 L118,-212 Q0,-232 -118,-212 Z" fill="${c.hatColor || '#5a6a4a'}" stroke="#2a3020" stroke-width="3"/>`;
    case 'peaked': // officer's peaked cap with a badge
      return `<path d="M-100,-262 C-100,-300 100,-300 100,-262 L92,-236 L-92,-236 Z" fill="${c.hatColor || '#6a6a4a'}"/><path d="M-92,-240 L92,-240 L92,-226 L-92,-226 Z" fill="#2a2a1a"/><path d="M-70,-226 Q0,-200 70,-226 Z" fill="#1a1a14"/><circle cx="0" cy="-262" r="13" fill="#e0b13a"/>`;
    case 'nurse': // folded white nurse's cap with a stripe
      return `<path d="M-70,-262 L-56,-300 L56,-300 L70,-262 Q0,-276 -70,-262 Z" fill="${c.hatColor || '#f8f8f4'}" stroke="#c8c8c0" stroke-width="3"/><path d="M-60,-288 L60,-288" stroke="${c.innerColor || '#3a6aa8'}" stroke-width="7"/>`;
    case 'galea': // Roman bronze helmet with cheek guards and a red transverse crest
      return `<path d="M-98,-228 C-98,-318 98,-318 98,-228 Z" fill="${c.hatColor || '#c8962e'}" stroke="#7a5a18" stroke-width="4"/><path d="M-104,-228 Q0,-244 104,-228 L100,-214 Q0,-230 -100,-214 Z" fill="${c.hatColor || '#c8962e'}" stroke="#7a5a18" stroke-width="3"/>
        <path d="M-98,-226 L-104,-160 L-78,-150 L-74,-222 M98,-226 L104,-160 L78,-150 L74,-222" fill="${c.hatColor || '#c8962e'}" stroke="#7a5a18" stroke-width="3"/>
        <path d="M-70,-296 C-60,-360 60,-360 70,-296 L56,-300 C40,-330 -40,-330 -56,-300 Z" fill="${c.innerColor || '#b8282a'}"/>`;
    case 'carth_helm': // Hellenistic bronze helmet with a tall horsehair plume (Carthaginian army)
      return `<path d="M-96,-226 C-100,-300 -40,-322 0,-322 C40,-322 100,-300 96,-226 Z" fill="${c.hatColor || '#b8a070'}" stroke="#5a4a2a" stroke-width="4"/><path d="M-100,-226 Q0,-246 100,-226" stroke="#5a4a2a" stroke-width="8" fill="none"/>
        <path d="M-6,-320 C-30,-380 -10,-430 30,-440 C10,-400 40,-360 14,-318 Z" fill="${c.innerColor || '#e8e0c8'}"/><path d="M-98,-224 L-100,-170 L-80,-166 L-78,-222" fill="${c.hatColor || '#b8a070'}" stroke="#5a4a2a" stroke-width="3"/>`;
    case 'wreath': // laurel wreath
      return `${Array.from({ length: 7 }, (_, i) => `<ellipse cx="${-90 + i * 14}" cy="${-236 - i * 6}" rx="14" ry="7" fill="#5a8a3a" transform="rotate(${-40 + i * 6} ${-90 + i * 14} ${-236 - i * 6})"/><ellipse cx="${90 - i * 14}" cy="${-236 - i * 6}" rx="14" ry="7" fill="#5a8a3a" transform="rotate(${40 - i * 6} ${90 - i * 14} ${-236 - i * 6})"/>`).join('')}`;
    case 'fur': // fur hood of an Alpine tribesman
      return `<path d="M-104,-210 C-110,-320 110,-320 104,-210 L84,-216 C80,-290 -80,-290 -84,-216 Z" fill="${c.hatColor || '#8a6a4a'}"/><path d="M-104,-210 C-90,-200 -70,-214 -60,-204 M104,-210 C90,-200 70,-214 60,-204" stroke="${c.hatColor || '#8a6a4a'}" stroke-width="12" stroke-linecap="round"/>`;
    case 'nemes': // Egyptian striped royal headcloth with lappets
      return `<path d="M-100,-224 C-104,-310 104,-310 100,-224 L120,-150 L92,-140 L84,-220 L-84,-220 L-92,-140 L-120,-150 Z" fill="${c.hatColor || '#2a4a9a'}"/>
        ${[-260, -240, -220, -200, -180, -160].map((y, i) => `<path d="M${-104 - i * 3},${y} L${-84},${y + 4} M${104 + i * 3},${y} L${84},${y + 4}" stroke="#e0b13a" stroke-width="7"/>`).join('')}
        <path d="M-98,-250 Q0,-276 98,-250" stroke="#e0b13a" stroke-width="10" fill="none"/><path d="M-6,-280 C-14,-300 14,-300 6,-280 L4,-262 L-4,-262 Z" fill="#e0b13a"/>`;
    case 'headcloth': // simple white workman's headcloth
      return `<path d="M-96,-222 C-100,-300 100,-300 96,-222 L104,-180 L84,-176 L80,-224 L-80,-224 L-84,-176 L-104,-180 Z" fill="${c.hatColor || '#efe9dc'}"/>`;
    case 'headset': // call-centre headset: band over the head, ear cup and mic boom
      return `<path d="M-96,-200 C-100,-320 100,-320 96,-200" stroke="${c.hatColor || '#2a2a30'}" stroke-width="12" fill="none"/><rect x="-112" y="-214" width="26" height="50" rx="10" fill="${c.hatColor || '#2a2a30'}"/><rect x="86" y="-214" width="26" height="50" rx="10" fill="${c.hatColor || '#2a2a30'}"/>
        <path d="M-100,-168 C-96,-120 -60,-100 -24,-104" stroke="${c.hatColor || '#2a2a30'}" stroke-width="7" fill="none"/><circle cx="-22" cy="-104" r="8" fill="#5a5a64"/>`;
    case 'corinthian': // Greek bronze helmet with nose guard and a front-to-back red crest
      return `<path d="M-98,-224 C-104,-318 104,-318 98,-224 L100,-150 L56,-150 L50,-200 L-50,-200 L-56,-150 L-100,-150 Z" fill="${c.hatColor || '#c8962e'}" stroke="#7a5a18" stroke-width="4"/>
        <path d="M-8,-200 L8,-200 L6,-150 L-6,-150 Z" fill="${c.hatColor || '#c8962e'}" stroke="#7a5a18" stroke-width="3"/>
        <path d="M-90,-300 C-60,-400 60,-400 90,-300 C60,-350 -60,-350 -90,-300 Z" fill="${c.innerColor || '#b8282a'}"/><path d="M-6,-312 L6,-312 L6,-270 L-6,-270 Z" fill="#7a5a18"/>`;
    case 'tiara': // soft Persian felt cap with side flaps
      return `<path d="M-96,-220 C-100,-310 -20,-340 30,-330 C90,-320 104,-280 96,-220 Z" fill="${c.hatColor || '#e8d8b0'}"/><path d="M-96,-222 L-100,-150 L-76,-150 L-74,-220 M96,-222 L100,-150 L76,-150 L74,-220" fill="${c.hatColor || '#e8d8b0'}"/><path d="M-92,-236 Q0,-256 92,-236" stroke="${c.innerColor || '#3a5aa8'}" stroke-width="8" fill="none"/>`;
    case 'futou': // Ming official's black gauze hat with two stiff side wings
      return `<path d="M-90,-230 C-96,-300 96,-300 90,-230 Z" fill="${c.hatColor || '#1a1a1a'}"/><path d="M-60,-290 C-60,-330 60,-330 60,-290 Z" fill="${c.hatColor || '#1a1a1a'}"/><path d="M-90,-262 L-170,-280 L-172,-262 L-90,-248 M90,-262 L170,-280 L172,-262 L90,-248" fill="${c.hatColor || '#1a1a1a'}" stroke="${c.hatColor || '#1a1a1a'}" stroke-width="6"/>`;
    case 'mongol': // Mongol fur-trimmed hat with a pointed top
      return `<path d="M-100,-235 C-100,-310 -40,-345 0,-365 C40,-345 100,-310 100,-235 Z" fill="${c.hatColor || '#8a2a2a'}"/><path d="M-108,-250 C-60,-222 60,-222 108,-250 L108,-222 C60,-198 -60,-198 -108,-222 Z" fill="${c.innerColor || '#6a4a2a'}"/><circle cy="-362" r="10" fill="#d9a531"/>`;
    case 'helmet_thai': // conical lacquered helmet
      return `<path d="M-96,-232 C-90,-310 -40,-330 0,-372 C40,-330 90,-310 96,-232 Q0,-256 -96,-232 Z" fill="${c.hatColor || '#5a2a22'}" stroke="#2a1410" stroke-width="3"/><path d="M-96,-234 Q0,-258 96,-234" stroke="#d9a531" stroke-width="7" fill="none"/>`;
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
    case 'angry': // V-shaped brows pressing down toward the nose
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y + 4}" rx="6" ry="7" fill="${L}"/><path d="M${k * dx + 18 * k},${y - 26} L${k * dx - 16 * k},${y - 10}" stroke="${L}" stroke-width="${s.faceLine + 2.5}" stroke-linecap="round"/>`).join('');
    case 'fierce': // white eyes with tiny pupils and heavy brows
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y + 2}" rx="15" ry="12" fill="#f6f2ea" stroke="${L}" stroke-width="${s.faceLine}"/><circle cx="${k * dx - 3 * k}" cy="${y + 3}" r="4" fill="${L}"/><path d="M${k * dx + 20 * k},${y - 24} L${k * dx - 18 * k},${y - 12}" stroke="${L}" stroke-width="${s.faceLine + 3}" stroke-linecap="round"/>`).join('');
    default: // dot
      return [-1, 1].map((k) => `<ellipse cx="${k * dx}" cy="${y}" rx="6" ry="8" fill="${L}"/><circle cx="${k * dx + 2}" cy="${y - 3}" r="1.8" fill="#fff"/>`).join('');
  }
}

const R2 = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="3" rx="3"/>`;
function mouth(c, s) {
  const L = s.line, y = -170;
  switch (c.mouth) {
    case 'flat': return `<path d="M-10,${y} L10,${y}" stroke="${L}" stroke-width="${s.faceLine}" stroke-linecap="round"/>`;
    case 'o': return `<ellipse cx="0" cy="${y}" rx="7" ry="10" fill="#5a2e2a" stroke="${L}" stroke-width="2"/>`;
    case 'wavy': return `<path d="M-14,${y} l5,-4 l5,4 l5,-4 l5,4 l5,-4" stroke="${L}" stroke-width="${s.faceLine - 0.4}" fill="none" stroke-linejoin="round"/>`;
    case 'open': return `<path d="M-13,${y - 5} Q0,${y - 2} 13,${y - 5} Q10,${y + 12} 0,${y + 12} Q-10,${y + 12} -13,${y - 5} Z" fill="#6b2f2c" stroke="${L}" stroke-width="2"/><ellipse cx="0" cy="${y + 7}" rx="6" ry="3.5" fill="#d9746c"/>`;
    case 'grit': return `<rect x="-16" y="${y - 7}" width="32" height="14" rx="4" fill="#fff" stroke="${L}" stroke-width="2.5"/><path d="M-16,${y} L16,${y} M-8,${y - 7} L-8,${y + 7} M0,${y - 7} L0,${y + 7} M8,${y - 7} L8,${y + 7}" stroke="${L}" stroke-width="1.6"/>`;
    case 'shout': return `<path d="M-18,${y - 8} Q0,${y - 12} 18,${y - 8} Q14,${y + 20} 0,${y + 20} Q-14,${y + 20} -18,${y - 8} Z" fill="#6b2f2c" stroke="${L}" stroke-width="2.5"/><path d="M-14,${y - 7} L14,${y - 7}" stroke="#fff" stroke-width="5"/><ellipse cx="0" cy="${y + 12}" rx="8" ry="4" fill="#d9746c"/>`;
    case 'frown': return `<path d="M-12,${y + 4} Q0,${y - 6} 12,${y + 4}" stroke="${L}" stroke-width="${s.faceLine}" fill="none" stroke-linecap="round"/>`;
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
    case 'royal': // gold brocade with jewelled collar and crossed chains
      out += `<path d="${top}" fill="${o || '#c99a2e'}"/>
        <path d="M-52,-146 Q0,-112 52,-146 L46,-128 Q0,-96 -46,-128 Z" fill="#f2d27a" stroke="#8a6218" stroke-width="2"/>
        <path d="M-46,-128 L40,-62 M46,-128 L-40,-62" stroke="#f2d27a" stroke-width="7"/>${[-110, -86].map((y) => `<circle cx="0" cy="${y}" r="6" fill="#c9302c"/>`).join('')}
        <path d="M-72,-70 L72,-70" stroke="#8a6218" stroke-width="6"/>`;
      break;
    case 'thai_soldier': // short jacket with gold trim and a cloth sash
      out += `<path d="${top}" fill="${o}"/><path d="M-50,-146 L-36,-60 M50,-146 L36,-60" stroke="#d9a531" stroke-width="5"/>
        <path d="M-60,-140 L56,-70" stroke="${c.innerColor || '#e8d9a0'}" stroke-width="16"/><path d="M-72,-68 L72,-68" stroke="#3a2a1e" stroke-width="10"/>`;
      break;
    case 'burmese': // high-collared jacket, gold buttons, sash
      out += `<path d="${top}" fill="${o}"/><path d="M-22,-148 L0,-128 L22,-148" stroke="#000" stroke-opacity=".25" stroke-width="4" fill="none"/>
        ${[-118, -98, -78].map((y) => `<circle cx="-14" cy="${y}" r="4.5" fill="#d9a531"/>`).join('')}<path d="M-72,-66 L72,-66" stroke="${c.innerColor || '#a8302a'}" stroke-width="12"/>`;
      break;
    case 'khaki': // military shirt: buttons, two chest pockets, belt, optional medals (innerColor)
      out += `<path d="${top}" fill="${o || '#8a8458'}"/><path d="M0,-146 L0,-72" stroke="#000" stroke-opacity=".2" stroke-width="3"/>${[-128, -108, -88].map((y) => `<circle cx="0" cy="${y}" r="4" fill="#d9c070"/>`).join('')}
        ${R2(-46, -128, 30, 26)}${R2(16, -128, 30, 26)}<path d="M-72,-70 L72,-70" stroke="#4a3a1e" stroke-width="12"/><rect x="-10" y="-78" width="20" height="16" fill="#d9c070"/>
        ${c.innerColor ? `<path d="M-46,-136 L-16,-136" stroke="${c.innerColor}" stroke-width="8"/><path d="M-46,-144 L-16,-144" stroke="#d9a531" stroke-width="6"/>` : ''}`;
      break;
    case 'kimono': // crossed-collar robe with a wide obi, optional crest
      out += `<path d="${top}" fill="${o}"/><path d="M-30,-148 L22,-80 M30,-148 L-8,-100" stroke="${c.innerColor || '#efe9dc'}" stroke-width="10"/>
        <path d="M-72,-80 L72,-80" stroke="${c.pantsColor || '#2a2a3a'}" stroke-width="16"/><circle cx="-44" cy="-118" r="9" fill="none" stroke="#f2efe6" stroke-width="3"/>`;
      break;
    case 'tunic': // ancient belted tunic with a cloak over one shoulder (innerColor)
      out += `<path d="${top}" fill="${o}"/><path d="M-24,-148 Q0,-132 24,-148" stroke="#000" stroke-opacity=".2" stroke-width="4" fill="none"/>
        <path d="M-72,-72 L72,-72" stroke="#5a3a1e" stroke-width="10"/>${c.innerColor ? `<path d="M-52,-148 C-80,-120 -78,-90 -74,-60 L-56,-60 C-60,-100 -40,-130 30,-150 Z" fill="${c.innerColor}"/>` : ''}`;
      break;
    case 'cuirass': // bronze muscle cuirass over a tunic, leather strips at the hem
      out += `<path d="${top}" fill="${o || '#c8962e'}"/><path d="M-30,-128 Q-16,-116 -2,-126 M30,-128 Q16,-116 2,-126 M-20,-100 Q0,-92 20,-100" stroke="#000" stroke-opacity=".22" stroke-width="4" fill="none"/>
        ${Array.from({ length: 7 }, (_, i) => `<rect x="${-66 + i * 19}" y="-72" width="15" height="22" rx="3" fill="#6a4a2a"/>`).join('')}${c.innerColor ? `<path d="M50,-148 C78,-120 80,-90 74,-60 L56,-60 C60,-100 40,-130 -30,-150 Z" fill="${c.innerColor}"/>` : ''}`;
      break;
    case 'kilt': // bare chest with a white linen kilt (shendyt) and optional broad collar (innerColor)
      out += `<path d="${top}" fill="${c.skin || '#b8804a'}"/><path d="M-30,-128 Q-16,-120 -4,-126 M30,-128 Q16,-120 4,-126" stroke="#000" stroke-opacity=".15" stroke-width="3" fill="none"/>
        <path d="M-74,-74 L74,-74 L80,-26 L-80,-26 Z" fill="${o || '#f2efe6'}"/><path d="M-10,-74 L20,-28" stroke="#000" stroke-opacity=".12" stroke-width="4"/>${c.innerColor ? `<path d="M-52,-148 Q0,-100 52,-148 L46,-126 Q0,-84 -46,-126 Z" fill="${c.innerColor}" stroke="#e0b13a" stroke-width="3"/>` : ''}`;
      break;
    case 'noble': // white court jacket with a gold-edged sash
      out += `<path d="${top}" fill="${o || '#f2efe6'}"/><path d="M-26,-148 L0,-124 L26,-148" stroke="#bdb6a6" stroke-width="3" fill="none"/><path d="M50,-144 L-46,-66" stroke="${c.innerColor || '#3a5a8a'}" stroke-width="14"/><path d="M50,-144 L-46,-66" stroke="#d9a531" stroke-width="3"/>`;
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

function weapon(kind, hx, hy, c) { // held in the right hand
  switch (kind) {
    case 'spear': return `<path d="M${hx},${hy + 80} L${hx},${hy - 250}" stroke="#7a5a32" stroke-width="7" stroke-linecap="round"/><path d="M${hx},${hy - 300} L${hx + 11},${hy - 250} L${hx - 11},${hy - 250} Z" fill="#c9ccd2" stroke="#55585e" stroke-width="2"/><path d="M${hx - 12},${hy - 246} L${hx + 12},${hy - 246}" stroke="#c0332a" stroke-width="6"/>`;
    case 'sword': return `<path d="M${hx},${hy} C${hx + 30},${hy - 60} ${hx + 50},${hy - 110} ${hx + 48},${hy - 170}" stroke="#d8dce2" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M${hx - 14},${hy + 6} L${hx + 16},${hy - 10}" stroke="#d9a531" stroke-width="7" stroke-linecap="round"/><path d="M${hx},${hy} L${hx - 12},${hy + 28}" stroke="#4a2a1a" stroke-width="8" stroke-linecap="round"/>`;
    case 'flag': return `<path d="M${hx},${hy + 80} L${hx},${hy - 280}" stroke="#7a5a32" stroke-width="6" stroke-linecap="round"/><path d="M${hx},${hy - 280} L${hx + 120},${hy - 262} L${hx + 100},${hy - 230} L${hx + 124},${hy - 196} L${hx},${hy - 204} Z" fill="${c.flagColor || '#c0332a'}" stroke="#000" stroke-opacity=".2" stroke-width="2"/>`;
    case 'ngao': return `<path d="M${hx},${hy + 90} L${hx + 10},${hy - 240}" stroke="#6a3a1a" stroke-width="8" stroke-linecap="round"/><path d="M${hx + 10},${hy - 236} C${hx + 50},${hy - 270} ${hx + 50},${hy - 330} ${hx + 20},${hy - 360} C${hx + 30},${hy - 320} ${hx + 20},${hy - 280} ${hx + 6},${hy - 250} Z" fill="#dfe3ea" stroke="#5a5e66" stroke-width="3"/><rect x="${hx}" y="${hy - 246}" width="20" height="12" fill="#e0b13a"/>`;
    case 'musket': return `<path d="M${hx - 30},${hy + 40} L${hx + 10},${hy - 10}" stroke="#6a4424" stroke-width="14" stroke-linecap="round"/><path d="M${hx + 6},${hy - 6} L${hx + 60},${hy - 230}" stroke="#4a4a50" stroke-width="7" stroke-linecap="round"/>`;
    default: return '';
  }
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
  if (c.weapon) parts.push(weapon(c.weapon, aR.hx, aR.hy, c));
  if (c.vein) parts.push(`<g transform="translate(58,-268)" stroke="#d93a2a" stroke-width="7" stroke-linecap="round" fill="none"><path d="M-14,-4 Q-4,-4 -4,-14 M14,-4 Q4,-4 4,-14 M-14,4 Q-4,4 -4,14 M14,4 Q4,4 4,14"/></g>`);
  if (c.sweat) parts.push(`<path d="M-74,-262 C-86,-240 -88,-226 -76,-220 C-64,-226 -66,-240 -74,-262 Z" fill="#9fd2f2" stroke="#4a8ab8" stroke-width="2.5"/>`);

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
