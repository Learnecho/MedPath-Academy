: "${SESSION:=}"; export SESSION  # link of the session, for the commit message
cd /home/claude/w; touch pq
while [ ! -f pq.stop ]; do while read -r e i; do [ -f $e/published ] && continue; [ -f $e/rendered ] || continue; python3 /home/claude/medpath-academy/dev/video/anime/pub.py $e /home/claude/w/$i > pub_$e.log 2>&1 && touch $e/published || touch $e/pubfail; [ -f $e/pubfail ] && exit 1; done < pq; sleep 5; done
