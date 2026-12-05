// ElevenLabs client. The API key is injected by the session's network proxy (header xi-api-key),
// or read from ELEVENLABS_API_KEY when running elsewhere.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const API = 'https://api.elevenlabs.io';
const KEY = process.env.ELEVENLABS_API_KEY || 'proxy-injected';
const hash = (o) => crypto.createHash('sha1').update(JSON.stringify(o)).digest('hex').slice(0, 16);

async function call(pathname, body, { json = true, retries = 4 } = {}) {
  for (let i = 0; ; i++) {
    const r = await fetch(API + pathname, { method: 'POST', headers: { 'xi-api-key': KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    if (r.ok) return json ? r.json() : Buffer.from(await r.arrayBuffer());
    const txt = await r.text();
    if ((r.status === 429 || r.status >= 500) && i < retries) { await new Promise((s) => setTimeout(s, 2000 * (i + 1))); continue; }
    const err = new Error(`ElevenLabs ${pathname} ${r.status}: ${txt.slice(0, 300)}`); err.status = r.status; throw err;
  }
}

export function probeDuration(file) {
  return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file]).toString().trim();
}

// Text-to-speech with character timestamps (used to time subtitles).
export async function tts({ text, voiceId, modelId = 'eleven_multilingual_v2', settings = {}, prev, next, dir }) {
  const body = { text, model_id: modelId, voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.25, use_speaker_boost: true, speed: 0.95, ...settings } };
  if (prev) body.previous_text = prev;
  if (next) body.next_text = next;
  const id = hash({ ...body, voiceId });
  const mp3 = path.join(dir, `${id}.mp3`), meta = path.join(dir, `${id}.json`);
  if (fs.existsSync(mp3) && fs.existsSync(meta)) return { file: mp3, ...JSON.parse(fs.readFileSync(meta, 'utf8')) };
  fs.mkdirSync(dir, { recursive: true });
  const d = await call(`/v1/text-to-speech/${voiceId}/with-timestamps?output_format=mp3_44100_128`, body);
  fs.writeFileSync(mp3, Buffer.from(d.audio_base64, 'base64'));
  // Rarely the API returns minutes of trailing silence after the speech; cut the clip just after the last spoken character.
  const lastEnd = Math.max(0, ...(d.alignment?.character_end_times_seconds || [0]));
  if (lastEnd > 0 && probeDuration(mp3) > lastEnd + 2) {
    const tmp = `${mp3}.tmp.mp3`;
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-i', mp3, '-t', String(lastEnd + 0.3), '-c:a', 'libmp3lame', '-b:a', '128k', '-ar', '44100', tmp]);
    fs.renameSync(tmp, mp3);
  }
  const out = { text, duration: probeDuration(mp3), alignment: d.alignment };
  fs.writeFileSync(meta, JSON.stringify(out));
  return { file: mp3, ...out };
}

export async function sfx({ id, prompt, dur, loop = false, dir }) {
  const body = { text: prompt, duration_seconds: dur, prompt_influence: 0.5, ...(loop ? { loop: true } : {}) };
  const f = path.join(dir, `${id}_${hash(body)}.mp3`);
  if (fs.existsSync(f)) return f;
  fs.mkdirSync(dir, { recursive: true });
  let buf;
  try { buf = await call('/v1/sound-generation?output_format=mp3_44100_128', body, { json: false }); }
  catch (e) { if (loop && e.status === 400) { delete body.loop; buf = await call('/v1/sound-generation?output_format=mp3_44100_128', body, { json: false }); } else throw e; }
  fs.writeFileSync(f, buf);
  return f;
}

export async function music({ id, prompt, ms, dir }) {
  const body = { prompt, music_length_ms: Math.max(10000, Math.min(300000, Math.round(ms))), force_instrumental: true };
  const f = path.join(dir, `${id}_${hash(body)}.mp3`);
  if (fs.existsSync(f)) return f;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(f, await call('/v1/music?output_format=mp3_44100_128', body, { json: false }));
  return f;
}
