#!/usr/bin/env python3
"""Cut a finished 16:9 episode into vertical 9:16 parts for YouTube Shorts, Reels and TikTok.

  python3 scripts/make_shorts.py ep01 --tag "กฎต้องห้าม" --cuts 101,220,310 [--src out/ep01/other.mp4] [--only 1]

--cuts are part boundaries in seconds (pick shot starts from out/<ep>/timeline.json so no sentence is cut).
Output: out/<ep>/shorts/<ep>_part01.mp4 ... (1080x1920, 30 fps) and a contact sheet.

Layout: blurred fill, header (series tag, title, part number) on top, the video (cropped above the burned-in
subtitle band) in the middle, and large re-timed captions below it. The bottom ~25% stays clear for app buttons.
"""
import argparse, json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1080, 1920
CROP = (1400, 920, 260, 0)          # w, h, x, y of the 1920x1080 source kept (drops the subtitle band at y≈935–995)
VID_Y = 400                         # top of the video inside the vertical frame
VID_H = round(CROP[1] * W / CROP[0])  # 710


def fonts_dir():
    d = os.path.join(ROOT, 'out', '_fonts')
    if os.path.exists(os.path.join(d, 'Kanit-700.ttf')):
        return d
    os.makedirs(d, exist_ok=True)
    from fontTools.ttLib import TTFont  # pip install fonttools
    from fontTools.merge import Merger
    src = os.path.join(ROOT, 'node_modules', '@fontsource', 'kanit', 'files')
    for w in ('600', '700', '800'):
        parts = []
        for sub in ('thai', 'latin'):
            f = TTFont(os.path.join(src, f'kanit-{sub}-{w}-normal.woff')); f.flavor = None
            p = os.path.join(d, f'_{sub}-{w}.ttf'); f.save(p); parts.append(p)
        Merger().merge(parts).save(os.path.join(d, f'Kanit-{w}.ttf'))
        for p in parts: os.remove(p)
    return d


def ts(t):
    t = max(0, t); h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'


def esc(s):
    return s.replace('\\', '').replace('{', '(').replace('}', ')').replace('\n', '\\N')


def ass_file(path, title, tag, part, total, subs, dur):
    cap_y = VID_Y + VID_H + 60
    head = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Tag,Kanit,42,&H0040D8F8,&H000000FF,&H00000000,&H64000000,0,0,0,0,100,100,1,0,1,4,0,8,60,60,140,1
Style: Title,Kanit,78,&H00FFFFFF,&H000000FF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,3,8,50,50,190,1
Style: Part,Kanit,44,&H00FFFFFF,&H000000FF,&H002A2AC8,&H002A2AC8,-1,0,0,0,100,100,1,0,3,10,0,8,60,60,0,1
Style: Cap,Kanit,70,&H00FFFFFF,&H000000FF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,1,7,4,8,60,60,{cap_y},1
Style: Next,Kanit,60,&H0040D8F8,&H000000FF,&H00000000,&H96000000,-1,0,0,0,100,100,0,0,1,6,2,8,60,60,{H - 600},1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    ev = [f'Dialogue: 0,{ts(0)},{ts(dur)},Tag,,0,0,0,,{esc(tag)}',
          f'Dialogue: 0,{ts(0)},{ts(dur)},Title,,0,0,0,,{esc(title)}']
    part_y = 190 + 90 * (2 if len(title) > 24 else 1) + 10
    ev.append(f'Dialogue: 0,{ts(0)},{ts(dur)},Part,,0,0,{part_y},,  พาร์ท {part}/{total}  ')
    for s, e, text in subs:
        ev.append(f'Dialogue: 1,{ts(s)},{ts(e)},Cap,,0,0,0,,{esc(text)}')
    nxt = f'ดูพาร์ท {part + 1} ต่อ ▶' if part < total else 'ดูเต็มเรื่องได้ที่ YouTube'
    ev.append(f'Dialogue: 1,{ts(dur - 3.5)},{ts(dur)},Next,,0,0,0,,{{\\fad(300,0)}}{nxt}')
    open(path, 'w', encoding='utf-8').write(head + '\n'.join(ev) + '\n')


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('ep'); ap.add_argument('--tag', default=''); ap.add_argument('--cuts', required=True)
    ap.add_argument('--src'); ap.add_argument('--title'); ap.add_argument('--only', type=int)
    ap.add_argument('--end', type=float, help='stop the last part here (default: end of timeline)')
    a = ap.parse_args()
    ep = a.ep; o = os.path.join(ROOT, 'out', ep)
    t = json.load(open(os.path.join(o, 'timeline.json'), encoding='utf-8'))
    src = a.src or os.path.join(o, f'{ep}_youtube_1080p_final.mp4')
    title = a.title or t['meta']['title']
    end = a.end or t['duration']
    edges = [0.0] + [float(x) for x in a.cuts.split(',')] + [end]
    total = len(edges) - 1
    fd = fonts_dir(); sd = os.path.join(o, 'shorts'); os.makedirs(sd, exist_ok=True)
    cw, ch, cx, cy = CROP
    for i in range(total):
        n = i + 1
        if a.only and n != a.only: continue
        s0, s1 = edges[i], edges[i + 1]; dur = s1 - s0
        subs = [(max(0, x['s'] - s0), min(dur, x['e'] - s0), x['text']) for x in t['subs'] if x['e'] > s0 + 0.05 and x['s'] < s1 - 0.05]
        ass = os.path.join(sd, f'part{n:02d}.ass'); ass_file(ass, title, a.tag, n, total, subs, dur)
        out = os.path.join(sd, f'{ep}_part{n:02d}.mp4')
        fc = (f'[0:v]crop={cw}:{ch}:{cx}:{cy},split[a][b];'
              f'[a]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},boxblur=28:2,eq=brightness=-0.22:saturation=0.8[bg];'
              f'[b]scale={W}:{VID_H}[fg];'
              f"[bg][fg]overlay=0:{VID_Y},ass='{ass}':fontsdir='{fd}',fade=t=in:st=0:d=0.25,format=yuv420p[v]")
        af = f'afade=t=in:st=0:d=0.25,afade=t=out:st={max(0, dur - 0.4):.2f}:d=0.4'
        cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-ss', f'{s0:.3f}', '-t', f'{dur:.3f}', '-i', src,
               '-filter_complex', fc, '-map', '[v]', '-map', '0:a', '-af', af, '-r', '30',
               '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-profile:v', 'high', '-c:a', 'aac', '-b:a', '192k',
               '-movflags', '+faststart', out]
        subprocess.run(cmd, check=True)
        print(f'part {n}/{total}: {s0:.1f}–{s1:.1f}s ({dur:.0f}s) → {out}', flush=True)


if __name__ == '__main__':
    main()
