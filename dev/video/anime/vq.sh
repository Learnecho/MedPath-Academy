A=/home/claude/medpath-academy/dev/video/anime; cd /home/claude/w; touch vq
while [ ! -f vq.stop ]; do for e in $(cat vq); do [ -f $e/voiced ] && continue; [ -f $A/episodes/$e/scenes.js ] || touch $A/episodes/$e/scenes.js; bash $A/setup.sh $e >/dev/null; cd $e; python3 tts.py > tts.log 2>&1 && python3 check_voice.py > voice.txt 2>/dev/null; touch voiced; cd ..; done; sleep 5; done
