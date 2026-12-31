# ap.sh EP: checks with the real voice, then approve for the render queue
cd /home/claude/w/$1; until [ -f voiced ]; do sleep 5; done; bash /home/claude/medpath-academy/dev/video/anime/setup.sh $1 >/dev/null; while pgrep -f allframes.py >/dev/null; do sleep 4; done; python3 allframes.py > af.log 2>&1; python3 contrast.py > con.log 2>&1; grep -q "all frames ok" af.log && echo $1 >> ../rq
