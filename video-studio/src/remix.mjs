// Re-mix the audio of an already-rendered episode (no video re-render) and swap it into a video file.
//   NODE_USE_ENV_PROXY=1 node src/remix.mjs ep01 <video-in.mp4> <video-out.mp4>
// Uses cached voice/sfx/music from data/ — no new API calls unless something is missing.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { sfx, music } from './audio/eleven.mjs';
import { mixAudio } from './audio/mix.mjs';

const [ep = 'ep01', vin, vout] = process.argv.slice(2);
const OUT = path.join('out', ep), DATA = 'data';
const { SFX, MUSIC } = await import(`./episodes/${ep}/script.mjs`);
const tl = JSON.parse(fs.readFileSync(path.join(OUT, 'timeline.json'), 'utf8'));

const sfxFiles = {}, ambFiles = {}, musicFiles = {};
for (const [id, s] of Object.entries(SFX)) (s.loop ? ambFiles : sfxFiles)[id] = await sfx({ id, ...s, dir: path.join(DATA, 'sfx') });
const need = {}; for (const m of tl.music) need[m.id] = Math.max(need[m.id] || 0, (m.end - m.at) * 1000);
for (const [id, ms] of Object.entries(need)) musicFiles[id] = await music({ id, prompt: MUSIC[id], ms: Math.min(ms + 4000, 240000), dir: path.join(DATA, 'music') });

const audio = path.join(OUT, 'mix.m4a');
mixAudio({ timeline: tl, sfxFiles, ambFiles, musicFiles, out: audio });
console.log(`mix: ${audio}`);
if (vin && vout) {
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', vin, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', vout]);
  console.log(`video: ${vout}`);
}
