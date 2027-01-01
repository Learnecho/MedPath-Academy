# pr.sh EP
A=/home/claude/medpath-academy/dev/video/anime; cd $A; cat kit.js episodes/$1/scenes.js > /tmp/x_$1.js; node --check /tmp/x_$1.js 2>/tmp/nc || { head -6 /tmp/nc|cut -c1-400; exit 1; }
bash pre.sh $1; cd /home/claude/w/pre/$1; [ -f /home/claude/w/$1/voiced ] && cp /home/claude/w/$1/timeline.json timeline.json
python3 err.py || exit 1
python3 dup.py; python3 sweep.py 2>&1| head -40; python3 rows.py $2 2>&1 | tail -5; python3 contrast.py 2>&1|tail -12; for i in 1 2 3; do python3 thumb.py 2>/dev/null && break; sleep 4; done
