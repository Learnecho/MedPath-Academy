# render queue: rq holds episodes whose drawings are approved
A=/home/claude/medpath-academy/dev/video/anime; cd /home/claude/w; touch rq
while [ ! -f rq.stop ]; do for e in $(cat rq); do [ -f $e/rendered ] && continue; [ -f $e/voiced ] || continue; bash $A/setup.sh $e >/dev/null; cd $e; for i in 1 2 3; do python3 thumb.py && break; sleep 7; done; python3 audio.py > a.log 2>&1 && python3 render.py out.mp4 > r.log 2>&1
ffmpeg -v error -y -i out.mp4 -vf "fps=1/9,scale=384:-1,tile=8x8" -frames:v 1 -q:v 4 sheet.jpg
{ ffprobe -v error -show_entries stream=codec_name,width,height,duration -of csv=p=0 out.mp4; ffmpeg -hide_banner -i out.mp4 -af volumedetect -vn -f null - 2>&1 | grep -E "mean_vol|max_vol"; } > done.txt; touch rendered; cd ..; done; sleep 5; done
