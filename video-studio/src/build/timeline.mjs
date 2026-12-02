// Turns the script + voice clip durations into an absolute timeline (shots, subtitles, talk spans, audio cues).
const LEAD = 0.4, GAP = 0.45, TAIL = 0.75, SUB_MAX = 42;

// Split a Thai line into subtitle chunks at spaces (Thai phrases are space-separated).
export function chunkLine(text, max = SUB_MAX) {
  const words = [];
  for (const w of text.split(' ')) { if ((w === 'ๆ' || w === 'ๆ...') && words.length) words[words.length - 1] += ' ' + w; else words.push(w); }
  const out = []; let cur = '';
  for (const w of words) {
    if (cur && (cur + ' ' + w).length > max) { out.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w;
  }
  if (cur) out.push(cur);
  // avoid a tiny orphan chunk at the end
  if (out.length > 1 && out[out.length - 1].length < 8) { const last = out.pop(); out[out.length - 1] += ' ' + last; }
  return out;
}

// clip: { duration, alignment? {characters, character_start_times_seconds, character_end_times_seconds} }
function chunkTimes(text, chunks, clip) {
  const dur = clip.duration;
  const al = clip.alignment;
  let pos = 0; const res = [];
  for (const c of chunks) {
    const a = text.indexOf(c, pos), b = a + c.length; pos = b;
    let s, e;
    if (al && al.characters?.length) {
      const n = al.characters.length;
      const ai = Math.min(Math.round((a / text.length) * n), n - 1), bi = Math.min(Math.round((b / text.length) * n) - 1, n - 1);
      s = al.character_start_times_seconds[ai]; e = al.character_end_times_seconds[Math.max(ai, bi)];
    } else { s = (a / text.length) * dur; e = (b / text.length) * dur; }
    res.push({ text: c, s, e });
  }
  // make chunks contiguous
  res.forEach((r, i) => { r.s = i === 0 ? 0 : res[i - 1].e; if (i === res.length - 1) r.e = dur; });
  return res;
}

export function buildTimeline({ shots, clipFor, fps = 30 }) {
  let T = 0;
  const out = { fps, shots: [], subs: [], talk: [], voice: [], sfx: [], music: [], amb: [] };
  for (const [si, shot] of shots.entries()) {
    const start = T;
    let t = shot.lines.length ? LEAD : 0.2;
    for (const [li, raw] of shot.lines.entries()) {
      const line = typeof raw === 'string' ? { t: raw } : raw;
      const clip = clipFor(si, li, line);
      out.voice.push({ at: start + t, file: clip.file, dur: clip.duration });
      for (const c of chunkTimes(line.t, chunkLine(line.t), clip)) out.subs.push({ s: start + t + c.s, e: start + t + c.e + 0.05, text: c.text });
      if (line.who) out.talk.push({ who: line.who, s: start + t, e: start + t + clip.duration });
      t += clip.duration + (li < shot.lines.length - 1 ? GAP : 0);
    }
    const dur = t + (shot.lines.length ? TAIL : 0) + (shot.hold || 0);
    const { lines, actors, props, _actors, _props, ...rest } = shot;
    out.shots.push({ ...rest, idx: si, start, dur, actors: _actors || [], props: _props || [] });
    for (const fx of shot.sfx || []) out.sfx.push({ id: fx.id, at: start + fx.at, vol: fx.vol ?? 1 });
    if (shot.music) out.music.push({ id: shot.music, at: start });
    if (shot.amb) out.amb.push({ id: shot.amb, at: start });
    T += dur;
  }
  out.duration = T;
  // close music/amb sections
  for (const key of ['music', 'amb']) out[key].forEach((m, i, arr) => { m.end = i < arr.length - 1 ? arr[i + 1].at : T; });
  return out;
}
