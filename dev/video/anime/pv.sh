# pv.sh EP : syntax check, preview, sweep, dense, thumb
cd /home/claude/medpath-academy/dev/video/anime; cat kit.js episodes/$1/scenes.js > /tmp/x.js; node --check /tmp/x.js || exit 1; bash pre.sh $1; cd /home/claude/w/pre/$1; python3 dup.py; python3 sweep.py; python3 dense.py; python3 thumb.py
