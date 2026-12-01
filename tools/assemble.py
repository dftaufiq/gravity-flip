#!/usr/bin/env python3
"""Assemble a damage-driven screencast (frames + times.json) into a fixed-
duration 30fps segment, holding each frame until the next one arrived.
Usage: assemble.py <framedir> <trim_start_s> <duration_s> <out.mp4> [speed]
speed>1 plays faster (setpts). Frames are fNNNN.jpg + times.json in framedir.
"""
import json, os, subprocess, sys

framedir, trim, dur, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
speed = float(sys.argv[5]) if len(sys.argv) > 5 else 1.0
times = json.load(open(os.path.join(framedir, 'times.json')))
frames = sorted(times['frames'], key=lambda f: f['t'])
total_ms = times['seconds'] * 1000
# Build (file, hold_seconds) list covering [trim*1000, trim*1000 + dur*1000/speed... ]
# We first build the raw timeline in source-time, then apply speed via setpts.
start_ms = trim * 1000
end_ms = start_ms + dur * 1000 * speed  # source ms consumed (speed>1 consumes more source)
events = []
for i, f in enumerate(frames):
    t = f['t']
    nxt = frames[i + 1]['t'] if i + 1 < len(frames) else total_ms
    if nxt <= start_ms or t >= end_ms:
        continue
    s = max(t, start_ms)
    e = min(nxt, end_ms)
    if e > s:
        events.append((f['n'], (e - s) / 1000.0))
if not events:
    raise SystemExit('no frames in range')
# Merge consecutive same-frame entries (shouldn't happen) and write concat list.
lst = os.path.join(framedir, 'concat.txt')
with open(lst, 'w') as fh:
    for n, hold in events:
        fh.write(f"file 'f{n:04d}.jpg'\nduration {hold:.4f}\n")
    # concat demuxer needs the last file repeated to honour its duration
    fh.write(f"file 'f{events[-1][0]:04d}.jpg'\n")
vf = 'fps=30,format=yuv420p'
if speed != 1.0:
    vf = f'setpts=PTS/{speed},' + vf
cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst,
       '-vf', vf, '-c:v', 'libx264', '-preset', 'medium', '-crf', '18',
       '-video_track_timescale', '30', '-t', f'{dur:.3f}', out]
print(' '.join(cmd))
r = subprocess.run(cmd, capture_output=True, text=True)
if r.returncode != 0:
    print(r.stderr); raise SystemExit(1)
probe = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration',
                        '-show_entries', 'stream=width,height,r_frame_rate', '-of', 'default=noprint_wrappers=1', out],
                       capture_output=True, text=True)
print(probe.stdout)
