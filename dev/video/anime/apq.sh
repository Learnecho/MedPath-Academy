touch apq; while [ ! -f apq.stop ]; do for e in $(cat apq); do [ -f $e/approved ] && continue; [ -f $e/voiced ] || continue; bash ap.sh $e; touch $e/approved; done; sleep 5; done
