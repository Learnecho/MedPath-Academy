#!/bin/bash
# make.sh <episode folder>: voice, voice check, thumbnail, sound, render, contact sheet. Results in /home/claude/w/<ep>: out.mp4 thumb.jpg cap.srt voice.txt sheet.jpg done.txt
cd /home/claude/w/$1 || exit 1
python3 tts.py > tts.log 2>&1; python3 check_voice.py > voice.txt 2>/dev/null; python3 thumb.py; python3 audio.py && python3 render.py out.mp4 > r.log 2>&1
ffmpeg -v error -y -i out.mp4 -vf "fps=1/9,scale=384:-1,tile=8x8" -frames:v 1 -q:v 4 sheet.jpg
{ ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 out.mp4; ffmpeg -hide_banner -i out.mp4 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_vol|max_vol"; } > done.txt
