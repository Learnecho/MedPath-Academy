#!/bin/bash
# live.sh VIDEO_ID VERSION: waits until the site serves VERSION, then checks the row and the video
U=https://learnecho.github.io/MedPath-Academy
for i in $(seq 40); do v=$(curl -s -m 20 "$U/version.json?x=$RANDOM"); [[ "$v" == *"$2"* ]] && break; sleep 10; done; echo "live: $v"
echo "row: $(curl -s "$U/content/rvx.js?v=$2" | grep -c "\"$1\"")"; curl -s -r 0-99 -o /dev/null -w "video %{http_code} %{content_type} %{size_download}\n" "https://medpath-videos.sanaullahsafi.workers.dev/v/mp-$1.mp4"
