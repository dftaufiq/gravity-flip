#!/bin/bash
# Final video assembly for GRAVITY FLIP (post-x bounty 20261201).
# Timeline (1280x720, 30fps, H.264, silent):
#   0.0-3.0 hook | 3.0-7.0 prompt | 7.0-12.0 agent working | 12.0-28.467 gameplay (1.25x)
#   28.467-33.467 CTA over frozen gameplay frame
#   30.967-33.467 press-pack 16:9 end card overlaid (transparent webm, as-is)
#   + referral code bqc0tvks typed into the card field after it comes to rest.
set -e
cd "$(dirname "$0")/.."
B=video
FONT=/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf
MONO=/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf

# 1. CTA segment (5 s): frozen gameplay frame + call to come build.
ffmpeg -y -v error -loop 1 -t 5 -i frames/gameplay-v3/f0300.jpg \
  -vf "drawtext=fontfile=$FONT:text='Come build on make.fun':fontsize=66:fontcolor=white:x=(w-text_w)/2:y=280:shadowcolor=black:shadowx=3:shadowy=3,drawtext=fontfile=$FONT:text='One prompt is all it takes.':fontsize=32:fontcolor=#e2e8f0:x=(w-text_w)/2:y=380:shadowcolor=black:shadowx=2:shadowy=2,format=yuv420p" \
  -c:v libx264 -preset medium -crf 18 -r 30 -video_track_timescale 30 $B/seg-cta.mp4

# 2. Main timeline: hook + prompt + terminal + gameplay + CTA = 33.467 s.
printf "file 'seg-hook.mp4'\nfile 'seg-prompt.mp4'\nfile 'seg-terminal.mp4'\nfile 'seg-gameplay.mp4'\nfile 'seg-cta.mp4'\n" > $B/concat-main.txt
ffmpeg -y -v error -f concat -safe 0 -i $B/concat-main.txt -c copy $B/main.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 $B/main.mp4

# 3. Final: end card over the last 2.5 s (card starts 30.967 s; field rests at
#    30.967+1.433 = 32.400 s; code typed 32.400 -> 32.925, 8 chars).
#    Card decoded with libvpx-vp9 so its alpha plane survives (native vp9 drops it).
CODE="bqc0tvks"
DRAW=""
for i in $(seq 0 7); do
  SUB=${CODE:0:$((i+1))}
  T0=$(python3 -c "print(f'{32.400 + $i*0.075:.3f}')")
  DRAW="$DRAW,drawtext=fontfile=$MONO:text='$SUB':fontsize=41:fontcolor=#191419:x=288:y=468:enable='between(t,$T0,33.467)'"
done
ffmpeg -y -v error -i $B/main.mp4 -c:v libvpx-vp9 -i assets/endcard-16x9-transparent.webm \
  -filter_complex \
"[0:v]trim=0:30.967,setpts=PTS-STARTPTS[head]; \
 [0:v]trim=30.967,setpts=PTS-STARTPTS,gblur=sigma=19,eq=saturation=0.35[tail]; \
 [1:v]scale=1280:720,format=yuva420p,setpts=PTS-STARTPTS[card]; \
 [tail][card]overlay=0:0:format=yuv420[tailov]; \
 [head][tailov]concat=n=2:v=1:a=0,drawbox=x=287:y=461:w=6:h=54:color=white:enable='between(t,32.400,33.467)'$DRAW,format=yuv420p[out]" \
  -map "[out]" -c:v libx264 -preset medium -crf 18 -r 30 -video_track_timescale 30 \
  -movflags +faststart $B/gravity-flip-final.mp4
ffprobe -v error -show_entries format=duration,size -show_entries stream=codec_name,width,height,r_frame_rate -of default=noprint_wrappers=1 $B/gravity-flip-final.mp4
sha256sum $B/gravity-flip-final.mp4
