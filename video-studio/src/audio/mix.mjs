// Mixes voice clips, SFX, looping ambience and music cues into one stereo track.
// Music and ambience duck automatically under the narration (sidechain compression).
import { execFileSync } from 'node:child_process';

// One-shot sound effects level (was 0.8; halved on viewer feedback that effects were too loud).
export const SFX_GAIN = 0.4;

export function mixAudio({ timeline, sfxFiles, ambFiles, musicFiles, out }) {
  const D = timeline.duration;
  const inputs = [], filters = [];
  const add = (file, extra = []) => { inputs.push(...extra, '-i', file); return inputs.filter((x) => x === '-i').length - 1; };
  const ms = (s) => Math.max(0, Math.round(s * 1000));

  // voice bus
  const vLabels = [];
  for (const v of timeline.voice) if (v.file) { const i = add(v.file); filters.push(`[${i}]aresample=44100,aformat=channel_layouts=stereo,adelay=${ms(v.at)}|${ms(v.at)}[v${i}]`); vLabels.push(`[v${i}]`); }
  // sfx bus
  const sLabels = [];
  for (const s of timeline.sfx) { const f = sfxFiles[s.id]; if (!f) continue; const i = add(f); filters.push(`[${i}]aresample=44100,aformat=channel_layouts=stereo,volume=${(SFX_GAIN * s.vol).toFixed(2)},adelay=${ms(s.at)}|${ms(s.at)}[s${i}]`); sLabels.push(`[s${i}]`); }
  // ambience + music beds (looped, faded at section edges)
  const bLabels = [];
  const bed = (list, files, vol, tag) => list.forEach((m) => {
    const f = files[m.id]; if (!f) return;
    const len = m.end - m.at; const i = add(f, ['-stream_loop', '-1']);
    filters.push(`[${i}]aresample=44100,aformat=channel_layouts=stereo,atrim=0:${len.toFixed(2)},asetpts=N/SR/TB,afade=t=in:d=1.2,afade=t=out:st=${Math.max(0, len - 1.5).toFixed(2)}:d=1.5,volume=${vol},adelay=${ms(m.at)}|${ms(m.at)}[${tag}${i}]`);
    bLabels.push(`[${tag}${i}]`);
  });
  bed(timeline.amb, ambFiles, 0.175, 'a'); // ambience halved (was 0.35)
  bed(timeline.music, musicFiles, 0.30, 'm');

  const mixN = (labels, name) => {
    if (!labels.length) { filters.push(`anullsrc=r=44100:cl=stereo,atrim=0:${D.toFixed(2)}[${name}]`); return; }
    filters.push(`${labels.join('')}amix=inputs=${labels.length}:normalize=0:dropout_transition=0,apad=whole_dur=${D.toFixed(2)},atrim=0:${D.toFixed(2)}[${name}]`);
  };
  mixN(vLabels, 'voice'); mixN(sLabels, 'fx'); mixN(bLabels, 'beds');
  filters.push('[voice]asplit=2[voiceA][voiceSC]');
  filters.push('[beds][voiceSC]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=400[bedsDucked]');
  filters.push('[voiceA][fx][bedsDucked]amix=inputs=3:normalize=0,alimiter=limit=0.95,loudnorm=I=-15:TP=-1.5:LRA=11[out]');

  const script = filters.join(';\n');
  execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...inputs, '-filter_complex', script, '-map', '[out]', '-ar', '48000', '-c:a', 'aac', '-b:a', '192k', out], { stdio: 'inherit', maxBuffer: 1 << 26 });
  return out;
}
