#!/usr/bin/env node
// One command to build an episode:
//   node src/make.mjs ep01            full build: assets → voice → sfx/music → timeline → video → mix → final mp4
//   node src/make.mjs ep01 --stills   one still per shot (quick visual review, no API calls)
//   node src/make.mjs ep01 --no-api   build video with estimated timings and no audio
//   node src/make.mjs ep01 --from 60 --to 90   render only a time range (preview)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { buildAssets } from './build/assets.mjs';
import { buildTimeline } from './build/timeline.mjs';
import { renderStills, renderVideo } from './build/render.mjs';
import { tts, sfx, music } from './audio/eleven.mjs';
import { mixAudio } from './audio/mix.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const ep = args.find((a) => !a.startsWith('--')) || 'ep01';
const flag = (k) => args.includes(`--${k}`);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? +args[i + 1] : d; };

const { META, SHOTS, SFX, MUSIC } = await import(`./episodes/${ep}/script.mjs`);
const { CAST } = await import(`./episodes/${ep}/cast.mjs`);
const { CONFIG } = await import(`./episodes/${ep}/config.mjs`);
const OUT = path.join(ROOT, 'out', ep), DATA = path.join(ROOT, 'data');
fs.mkdirSync(OUT, { recursive: true });

const shots = SHOTS.map((s) => ({ ...s }));
const chars = shots.flatMap((s) => s.lines).reduce((n, l) => n + (typeof l === 'string' ? l : l.t).length, 0);
console.log(`${META.title}: ${shots.length} shots, ${chars} narration characters`);

// 1) visual assets
const manifest = await buildAssets({ shots, cast: CAST, outDir: path.join(ROOT, 'out/assets') });

// 2) voice
const useApi = !flag('no-api') && !flag('stills');
const clips = new Map();
if (useApi) {
  const all = shots.flatMap((s, si) => s.lines.map((l, li) => ({ si, li, line: typeof l === 'string' ? { t: l } : l })));
  let n = 0;
  for (const [k, { si, li, line }] of all.entries()) {
    const yai = line.voice === 'yai';
    const c = await tts({
      text: line.t, voiceId: yai ? CONFIG.voices.yai : CONFIG.voices.narrator, modelId: CONFIG.model,
      settings: yai ? CONFIG.yaiSettings : CONFIG.narratorSettings,
      prev: all[k - 1]?.line.t, next: all[k + 1]?.line.t, dir: path.join(DATA, 'tts'),
    });
    clips.set(`${si}:${li}`, c);
    if (++n % 20 === 0) console.log(`  voice ${n}/${all.length}`);
  }
}
const clipFor = (si, li, line) => clips.get(`${si}:${li}`) || { file: null, duration: Math.max(1.2, line.t.length / 13) };

// 3) timeline
const tl = buildTimeline({ shots, clipFor, fps: META.fps });
tl.meta = META;
fs.writeFileSync(path.join(OUT, 'timeline.json'), JSON.stringify(tl));
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest));
console.log(`timeline: ${(tl.duration / 60).toFixed(2)} min`);

// subtitles file (.srt) for YouTube upload as well
const ts = (s) => { const ms = Math.round(s * 1000); const h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, ss = Math.floor(ms / 1000) % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(ss).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };
fs.writeFileSync(path.join(OUT, `${ep}.th.srt`), tl.subs.map((s, i) => `${i + 1}\n${ts(s.s)} --> ${ts(s.e)}\n${s.text}\n`).join('\n'));

if (flag('plan')) process.exit(0);

if (flag('stills')) {
  const times = tl.shots.map((s) => s.start + s.dur * 0.6);
  const files = await renderStills({ root: ROOT, ep, times, outDir: path.join(OUT, 'stills') });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-pattern_type', 'glob', '-i', path.join(OUT, 'stills/still_*.jpg'), '-vf', 'scale=480:-1,tile=6x' + Math.ceil(files.length / 6), '-frames:v', '1', path.join(OUT, 'contact.jpg')]);
  console.log(`stills: ${files.length} → ${path.join(OUT, 'contact.jpg')}`);
  process.exit(0);
}

// 4) sound effects + music
const sfxFiles = {}, ambFiles = {}, musicFiles = {};
if (useApi) {
  for (const [id, s] of Object.entries(SFX)) {
    try { (s.loop ? ambFiles : sfxFiles)[id] = await sfx({ id, ...s, dir: path.join(DATA, 'sfx') }); }
    catch (e) { console.warn(`  sfx ${id} failed: ${e.message}`); }
  }
  const need = {}; for (const m of tl.music) need[m.id] = Math.max(need[m.id] || 0, (m.end - m.at) * 1000);
  for (const [id, ms] of Object.entries(need)) {
    try { musicFiles[id] = await music({ id, prompt: MUSIC[id], ms: Math.min(ms + 4000, 240000), dir: path.join(DATA, 'music') }); }
    catch (e) { console.warn(`  music ${id} failed: ${e.message}`); }
  }
}

// 5) video
const from = opt('from', 0), to = opt('to', tl.duration);
const video = path.join(OUT, 'video.mp4');
await renderVideo({ root: ROOT, ep, fps: tl.fps, duration: tl.duration, out: video, from, to, workers: opt('workers', 4) });

// 6) audio mix + mux
const final = path.join(OUT, `${ep}${from || to !== tl.duration ? '_preview' : ''}.mp4`);
if (useApi && clips.size) {
  const audio = path.join(OUT, 'mix.m4a');
  mixAudio({ timeline: tl, sfxFiles, ambFiles, musicFiles, out: audio });
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', video, '-ss', String(from), '-t', String(to - from), '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'copy', '-shortest', '-movflags', '+faststart', final]);
} else fs.copyFileSync(video, final);
console.log(`done: ${final}`);
