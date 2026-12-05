// Canvas player: draws frame T of the timeline. Used headless for rendering and in a browser for preview.
const W = 1920, H = 1080, MX = 96, MY = 54;
const SPR = { scale: 2.4, ox: 210, oy: 560 };          // actor sprite anchor (local units)
const PROP_ANCHOR = { cat: [120, 170, 2], shadow: [210, 680, 2], car: [320, 280, 2], candle: [30, 50, 2], lantern: [30, 50, 2], tree: [320, 660, 2], footprints: [300, 120, 2], cannon: [160, 120, 2], elephant: [320, 420, 2], bag: [60, 130, 2], turmeric: [80, 60, 2], gold: [80, 60, 2], tent: [200, 260, 2], boat: [360, 200, 2], junk: [260, 420, 2], fire: [80, 200, 2], banner: [20, 330, 2], block: [160, 140, 2], croc: [300, 180, 2], squirrel: [75, 140, 2], kitty: [100, 170, 2], dog: [120, 190, 2], rat: [80, 80, 2], orb: [60, 140, 2] };
const THAI_NUM = '๐๑๒๓๔๕๖๗๘๙';

let TL, MAN, ASSET_BASE, cvs, ctx, small, sctx, prev, pctx;
const cache = new Map();
const thai = (n) => String(n).split('').map((d) => THAI_NUM[+d]).join('');
const lerp = (a, b, u) => a + (b - a) * u;
const ease = (u) => u * u * (3 - 2 * u);
const val = (v, u) => (Array.isArray(v) ? lerp(v[0], v[1], u) : v);
function hash(n) { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }
function noise(t, seed = 0) { const i = Math.floor(t), f = t - i; return lerp(hash(i + seed * 101), hash(i + 1 + seed * 101), ease(f)); }

function load(src) {
  if (!cache.has(src)) cache.set(src, new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = ASSET_BASE + src; }));
  return cache.get(src);
}
const img = (src) => cache.get(src)?._img;
async function ensure(shot) {
  const L = MAN.layers[shot.loc];
  const srcs = [];
  for (const ly of L.layers) if (ly !== 'ACTORS') srcs.push(shot.dof ? ly.soft : ly.src);
  for (const a of shot.actors) srcs.push(...Object.values(a.sprites));
  for (const p of shot.props) if (p.src) srcs.push(p.src);
  await Promise.all(srcs.map(async (s) => { const p = load(s); p._img = await p; }));
}
function evict(keepShots) {
  const keep = new Set();
  for (const sh of keepShots) { const L = MAN.layers[sh.loc]; for (const ly of L.layers) if (ly !== 'ACTORS') keep.add(sh.dof ? ly.soft : ly.src); sh.actors.forEach((a) => Object.values(a.sprites).forEach((s) => keep.add(s))); sh.props.forEach((p) => keep.add(p.src)); }
  for (const k of cache.keys()) if (!keep.has(k)) cache.delete(k);
}

// ---------- precomputed overlays ----------
let vignette, grains = [], fogTex, glowTex = new Map();
function makeOverlays() {
  vignette = document.createElement('canvas'); vignette.width = W; vignette.height = H;
  const v = vignette.getContext('2d'); const g = v.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.95);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.72)'); v.fillStyle = g; v.fillRect(0, 0, W, H);
  for (let k = 0; k < 4; k++) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); const d = x.createImageData(256, 256);
    for (let i = 0; i < d.data.length; i += 4) { const n = Math.random() * 255; d.data[i] = d.data[i + 1] = d.data[i + 2] = n; d.data[i + 3] = 255; }
    x.putImageData(d, 0, 0); grains.push(c);
  }
  fogTex = document.createElement('canvas'); fogTex.width = W * 2; fogTex.height = 600; const f = fogTex.getContext('2d');
  f.filter = 'blur(40px)';
  for (let i = 0; i < 60; i++) { f.fillStyle = `rgba(220,225,235,${0.05 + Math.random() * 0.08})`; f.beginPath(); f.ellipse(Math.random() * W * 2, 200 + Math.random() * 250, 200 + Math.random() * 300, 60 + Math.random() * 70, 0, 0, Math.PI * 2); f.fill(); }
}
function glow(color) {
  if (!glowTex.has(color)) {
    const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d');
    const g = x.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, color); g.addColorStop(0.3, color + '66'); g.addColorStop(1, color + '00');
    x.fillStyle = g; x.fillRect(0, 0, 256, 256); glowTex.set(color, c);
  }
  return glowTex.get(color);
}

// ---------- camera ----------
function camera(shot, u) {
  const c = shot.cam || {};
  const z = c.z ? lerp(c.z[0], c.z[1], ease(u)) : 1;
  const f = c.f || [W / 2, H / 2];
  const p = c.p ? [c.p[0] * ease(u), c.p[1] * ease(u)] : [0, 0];
  return { z, f, p };
}
function setLayerTransform(cam, depth) {
  const s = 1 + (cam.z - 1) * depth;
  ctx.setTransform(s, 0, 0, s, cam.f[0] - cam.f[0] * s + cam.p[0] * depth, cam.f[1] - cam.f[1] * s + cam.p[1] * depth);
}

// ---------- actors ----------
function talking(who, T) { return TL.talk.some((k) => k.who === who && T >= k.s && T <= k.e); }
function actorPose(a, i, t, u) {
  const x = val(a.x, a.walk ? u : ease(u)), y = val(a.y, u);
  const ph = i * 1.7 + (a.id?.length || 0);
  const bob = a.walk ? -Math.abs(Math.sin(t * 5 + ph)) * 7 : Math.sin(t * 2.1 + ph) * 1.6;
  return { x, y: y + bob * a.s, breathe: 1 + Math.sin(t * 2.1 + ph) * 0.006 };
}
function drawActor(a, i, t, T, u) {
  const { x, y, breathe } = actorPose(a, i, t, u);
  let key = 'base';
  const ph = (i * 1.37 + (a.id?.length || 0) * 0.71) % 3.9;
  if (a.sprites.blink && ((t + ph) % 3.9) < 0.13) key = 'blink';
  if (a.sprites.talk && talking(a.id, T) && Math.floor(T * 9 + i) % 2 === 0) key = 'talk';
  const im = img(a.sprites[key]); if (!im) return;
  const k = a.s / SPR.scale;
  ctx.save(); if (a.op != null) ctx.globalAlpha = a.op * (a.ghost ? 0.85 + 0.15 * noise(t * 0.9, i + 7) : 1);
  ctx.translate(x, y - (a.float || 0) * a.s); ctx.scale(a.flip ? -k : k, k * breathe);
  ctx.drawImage(im, -SPR.ox * SPR.scale, -SPR.oy * SPR.scale);
  ctx.restore();
}
function candlePoints(shot, t, u) {
  if (shot.noCandles) return [];
  const pts = [];
  shot.actors.forEach((a, i) => {
    const c = a.candle; if (!c) return;
    const { x, y } = actorPose(a, i, t, u);
    let hx = c === 'L' ? -8 : 8; if (a.flip) hx = -hx;
    pts.push([x + hx * a.s, y - 98 * a.s, a.s]);
  });
  shot.props.forEach((p) => { if (p.type === 'candle' || p.type === 'lantern' || p.type === 'gold') pts.push([val(p.x, u), val(p.y, u) - 28 * (p.s || 1), (p.s || 1) * 0.9]); if (p.type === 'fire') pts.push([val(p.x, u), val(p.y, u) - 70 * (p.s || 1), (p.s || 1) * 2.2]); });
  return pts;
}

function drawRoute(p, u) { // animated march arrow along a polyline (map scenes)
  const pts = p.pts, a = p.from ?? 0.1, b = p.to ?? 0.75;
  const k = Math.max(0, Math.min(1, (u - a) / (b - a))); if (k <= 0) return;
  const seg = []; let L = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
  let left = L * k; const path = [pts[0]];
  for (let i = 1; i < pts.length && left > 0; i++) { const d = seg[i - 1], f = Math.min(1, left / d); path.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]); left -= d; }
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const w = p.w || 16;
  ctx.strokeStyle = 'rgba(20,10,5,.45)'; ctx.lineWidth = w + 8; ctx.beginPath(); path.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
  ctx.strokeStyle = p.color || '#c0332a'; ctx.lineWidth = w; if (p.dash) ctx.setLineDash([w * 2, w * 1.4]); ctx.stroke(); ctx.setLineDash([]);
  const [x1, y1] = path[path.length - 1], [x0, y0] = path.length > 1 ? path[path.length - 2] : pts[0];
  const ang = Math.atan2(y1 - y0, x1 - x0), h = w * 2.6;
  ctx.fillStyle = p.color || '#c0332a'; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(ang) * h * 0.6, y1 + Math.sin(ang) * h * 0.6);
  ctx.lineTo(x1 + Math.cos(ang + 2.4) * h, y1 + Math.sin(ang + 2.4) * h); ctx.lineTo(x1 + Math.cos(ang - 2.4) * h, y1 + Math.sin(ang - 2.4) * h); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function drawProp(p, t, u) {
  if (p.type === 'route') return drawRoute(p, u);
  const im = img(p.src); if (!im) return;
  const [ax, ay, sc] = PROP_ANCHOR[p.type];
  let x = val(p.x, p.stop ? 1 - (1 - u) * (1 - u) : u), y = val(p.y, u);
  const s = (p.s || 1) / sc;
  ctx.save();
  if (p.type === 'shadow') { x += Math.sin(t * 0.7) * 6; ctx.globalAlpha = (p.op ?? 0.9) * (0.85 + 0.15 * noise(t * 0.8, 3)); }
  if (p.type === 'car') y += Math.sin(t * 14) * (p.stop && u > 0.9 ? 0 : 1.5);
  ctx.translate(x, y); ctx.scale(p.flip ? -s : s, s);
  ctx.drawImage(im, -ax * sc, -ay * sc);
  ctx.restore();
}

// ---------- particles ----------
function particles(fx, T) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = 'lighter';
  const n = (k) => fx[k] || 0;
  for (let i = 0; i < n('dust'); i++) {
    const x = ((hash(i) * W + T * (6 + hash(i + 9) * 14)) % (W + 40)) - 20, y = (hash(i + 3) * H + Math.sin(T * 0.5 + i) * 18 - T * (3 + hash(i + 5) * 6) % H + H) % H;
    const a = 0.25 + 0.45 * noise(T * 0.7 + i, i);
    ctx.fillStyle = `rgba(255,236,200,${a.toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, 1 + hash(i + 7) * 2.2, 0, 6.283); ctx.fill();
  }
  for (let i = 0; i < n('bokeh'); i++) {
    const x = (hash(i + 40) * W + T * (4 + hash(i + 41) * 8)) % W, y = hash(i + 42) * H * 0.9 + Math.sin(T * 0.3 + i) * 12;
    const r = 14 + hash(i + 43) * 50, a = 0.04 + 0.07 * noise(T * 0.4 + i, i + 5);
    ctx.fillStyle = `rgba(255,214,160,${a.toFixed(3)})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();
  }
  for (let i = 0; i < n('fireflies'); i++) {
    const x = hash(i + 80) * W + Math.sin(T * 0.6 + i * 2) * 60, y = 300 + hash(i + 81) * 550 + Math.cos(T * 0.5 + i) * 40;
    const a = Math.max(0, Math.sin(T * 1.3 + i * 1.9)) * 0.8;
    if (a > 0.02) { ctx.globalAlpha = a; ctx.drawImage(glow('#d8ff8a'), x - 18, y - 18, 36, 36); ctx.globalAlpha = 1; }
  }
  ctx.globalCompositeOperation = 'source-over';
  if (n('fog')) {
    ctx.globalAlpha = fx.fog; const off = (T * 14) % W;
    ctx.drawImage(fogTex, -off, H * 0.42); ctx.drawImage(fogTex, -off + W * 2, H * 0.42); ctx.globalAlpha = 1;
  }
}

// ---------- cards & text ----------
function textBlock(lines, x, y, size, color, weight = 600, lh = 1.45, stroke) {
  ctx.font = `${weight} ${size}px Kanit`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  lines.forEach((l, i) => {
    const yy = y + (i - (lines.length - 1) / 2) * size * lh;
    if (stroke) { ctx.lineJoin = 'round'; ctx.lineWidth = stroke[1]; ctx.strokeStyle = stroke[0]; ctx.strokeText(l, x, yy); }
    ctx.fillStyle = color; ctx.fillText(l, x, yy);
  });
}
function drawCards(shot, t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const a = Math.min(1, t / 0.5);
  ctx.globalAlpha = a;
  if (shot.title) {
    ctx.shadowColor = 'rgba(255,170,90,0.6)'; ctx.shadowBlur = 40;
    textBlock([TL.meta.title], W / 2, H / 2 - 30, 110, '#f3e6cf', 600);
    ctx.shadowBlur = 0;
    textBlock([TL.meta.disclaimer], W / 2, H / 2 + 90, 30, 'rgba(230,220,200,0.7)', 400);
  }
  if (shot.rule) {
    const [n, text] = shot.rule;
    textBlock([typeof n === 'string' ? n : `กฎข้อที่ ${thai(n)}`], W / 2, 330, 84, '#5a2a1a', 600);
    ctx.fillStyle = '#7a4a2a'; ctx.fillRect(W / 2 - 120, 400, 240, 4);
    textBlock(text.split('\n'), W / 2, 590, 66, '#2e1c12', 600, 1.5);
  }
  if (shot.endcard) {
    const ec = TL.meta.endcard || ['กฎข้อไหน', 'ที่คุณคิดว่าทำตามยากที่สุด?'];
    textBlock(ec, W / 2, 450, 78, '#2e1c12', 600, 1.35);
    textBlock(['คอมเมนต์บอกกันได้เลย'], W / 2, 690, 46, '#6a3a22', 400);
  }
  ctx.globalAlpha = 1;
}
function drawSubs(T) {
  const s = TL.subs.find((x) => T >= x.s && T < x.e);
  if (!s) return;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const a = Math.min(1, (T - s.s) / 0.12, (s.e - T) / 0.12);
  ctx.globalAlpha = Math.max(0, a);
  ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 3;
  textBlock([s.text], W / 2, H - 112, 60, '#ffffff', 600, 1.3, ['rgba(0,0,0,0.85)', 7]);
  ctx.shadowBlur = 0; ctx.shadowOffsetY = 0; ctx.globalAlpha = 1;
}

// ---------- one shot ----------
function drawShot(shot, T) {
  const t = T - shot.start, u = Math.min(1, Math.max(0, t / shot.dur));
  const L = MAN.layers[shot.loc];
  const cam = camera(shot, u);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
  const actorsIdx = L.layers.indexOf('ACTORS');
  const drawLayer = (ly) => { const im = img(shot.dof ? ly.soft : ly.src); if (!im) return; setLayerTransform(cam, ly.depth); ctx.drawImage(im, -MX, -MY); };
  L.layers.slice(0, actorsIdx).forEach(drawLayer);

  // props behind actors (depth < 1), then actors, then props in front
  const back = shot.props.filter((p) => (p.depth ?? 1) < 1), front = shot.props.filter((p) => (p.depth ?? 1) >= 1);
  for (const p of back) { setLayerTransform(cam, p.depth ?? 1); drawProp(p, t, u); }
  setLayerTransform(cam, 1);
  if (L.shadows) shot.actors.forEach((a, i) => { const { x, y } = actorPose(a, i, t, u); ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.beginPath(); ctx.ellipse(x, y + 2, 78 * a.s, 13 * a.s, 0, 0, 6.283); ctx.fill(); });
  shot.actors.forEach((a, i) => { if (a.fg || a.ride) return; setLayerTransform(cam, 1); drawActor(a, i, t, T, u); });
  shot.actors.forEach((a, i) => { if (!a.ride) return; setLayerTransform(cam, 1); drawActor(a, i, t, T, u); });
  for (const p of front) { setLayerTransform(cam, p.depth ?? 1); drawProp(p, t, u); }

  // lighting: tint, then additive lights
  const off = shot.lightsOff ? Math.min(1, Math.max(0, (t - shot.lightsOff.at) / 0.4)) : 0;
  const tint = shot.tintOverride || L.tint;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (tint.op > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = Math.min(1, tint.op + off * 0.18); ctx.fillStyle = tint.color; ctx.fillRect(0, 0, W, H); }
  if (off > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = off * 0.28; ctx.fillStyle = '#1c2458'; ctx.fillRect(0, 0, W, H); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'lighter';
  for (const [i, l] of L.lights.entries()) {
    let a = l.op * (1 - (l.flicker || 0) * noise(T * 3 + i, i));
    if (l.id === 'lamp' || l.id === 'shrine') a *= 1 - off;
    if (a <= 0.01) continue;
    setLayerTransform(cam, 0.8); ctx.globalAlpha = a; const r = l.r; ctx.drawImage(glow(l.color), l.x - r, l.y - r, r * 2, r * 2);
  }
  if (off > 0) { // moonlight fill when the lamp is out
    setLayerTransform(cam, 0.8);
    ctx.globalAlpha = 0.16 * off; ctx.drawImage(glow('#7d92ff'), 1415 - 900, 320 - 900, 1800, 1800);
    ctx.globalAlpha = 0.10 * off; ctx.drawImage(glow('#9fb0ff'), 960 - 1100, 560 - 900, 2200, 1800);
  }
  const flare = shot.flare ? Math.max(0, Math.min(1, (t - shot.flare.at) / 0.3)) * Math.exp(-Math.max(0, t - shot.flare.at - 0.3) * 0.5) : 0;
  const hard = shot.flickerHard ? 0.45 : 0.18;
  candlePoints(shot, t, u).forEach(([x, y, s], i) => {
    setLayerTransform(cam, 1);
    const f = 1 - hard * noise(T * 9 + i * 3, i + 20);
    const k = 1 + flare * 1.8;
    ctx.globalAlpha = Math.min(1, 0.42 * f * k); ctx.drawImage(glow('#ffb25e'), x - 270 * s * k, y - 270 * s * k, 540 * s * k, 540 * s * k);
    ctx.globalAlpha = Math.min(1, 0.75 * f); ctx.drawImage(glow('#ffc070'), x - 60 * s, y - 60 * s, 120 * s, 120 * s);
    ctx.globalAlpha = 1; ctx.drawImage(glow('#fff0c0'), x - 14 * s, y - 14 * s, 28 * s, 28 * s);
  });
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';

  L.layers.slice(actorsIdx + 1).forEach(drawLayer);
  shot.actors.forEach((a, i) => { if (!a.fg) return; setLayerTransform(cam, 1); drawActor(a, i, t, T, u); }); // customers in front of a stall table
  if (shot.blink) { // power flicker: n quick blackouts starting at blink.at
    const k = (t - shot.blink.at) / 0.32, n = shot.blink.n || 3;
    if (k >= 0 && k < n && (k % 1) < 0.5) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.82; ctx.fillStyle = '#04060a'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
  }
  particles({ ...L.fx, ...(shot.fx || {}) }, T);
  drawCards(shot, t);

  if (shot.photo) { // photo-print look
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = 0.35; ctx.fillStyle = '#888'; ctx.fillRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;
    ctx.strokeStyle = '#efe9dc'; ctx.lineWidth = 60; ctx.strokeRect(0, 0, W, H);
  }
}

// ---------- frame ----------
function shotAt(T) { let i = TL.shots.findIndex((s) => T < s.start + s.dur); if (i < 0) i = TL.shots.length - 1; return i; }
const XFADE = 0.35;

export async function init(timeline, manifest, assetBase) {
  TL = timeline; MAN = manifest; ASSET_BASE = assetBase;
  cvs = document.getElementById('c'); ctx = cvs.getContext('2d');
  prev = document.createElement('canvas'); prev.width = W; prev.height = H; pctx = prev.getContext('2d');
  small = document.createElement('canvas'); small.width = W / 8; small.height = H / 8; sctx = small.getContext('2d');
  makeOverlays();
  await document.fonts.load('600 60px Kanit', 'กขค'); await document.fonts.load('400 30px Kanit', 'กขค');
}

export async function renderFrame(T) {
  const i = shotAt(T), shot = TL.shots[i];
  const t = T - shot.start;
  const needPrev = i > 0 && t < XFADE && !shot.cut;
  await ensure(shot); if (needPrev) await ensure(TL.shots[i - 1]);
  evict(needPrev ? [shot, TL.shots[i - 1], TL.shots[i + 1] || shot] : [shot, TL.shots[i + 1] || shot]);

  if (needPrev) {
    drawShot(TL.shots[i - 1], T); pctx.drawImage(cvs, 0, 0);
  }
  drawShot(shot, T);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  if (needPrev) { ctx.globalAlpha = 1 - ease(t / XFADE); ctx.drawImage(prev, 0, 0); ctx.globalAlpha = 1; }

  // soft bloom: blurred bright-pass of a downscaled frame, screened back
  sctx.filter = 'brightness(0.9) contrast(1.9) blur(2px)'; sctx.clearRect(0, 0, small.width, small.height); sctx.drawImage(cvs, 0, 0, small.width, small.height);
  ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.32; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(small, 0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;

  ctx.drawImage(vignette, 0, 0);
  ctx.globalCompositeOperation = 'overlay'; ctx.globalAlpha = 0.07; ctx.fillStyle = ctx.createPattern(grains[Math.floor(T * 24) % 4], 'repeat'); ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1;

  // global fade in/out
  const fadeIn = Math.min(1, T / 1.0), fadeOut = Math.min(1, (TL.duration - T) / 1.5);
  const f = Math.min(fadeIn, fadeOut);
  if (f < 1) { ctx.fillStyle = `rgba(0,0,0,${1 - f})`; ctx.fillRect(0, 0, W, H); }

  drawSubs(T);
}

export function frameJpeg(q = 0.9) { return cvs.toDataURL('image/jpeg', q); }
