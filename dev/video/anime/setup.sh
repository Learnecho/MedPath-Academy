#!/bin/bash
# setup.sh <slug>  -> scratch build folder /home/claude/w/<slug> (needs /home/claude/w with node_modules fonts + Kokoro files, see README)
D=$(cd "$(dirname "$0")" && pwd); W=/home/claude/w/$1; mkdir -p $W; for f in $D/*.py $D/kit.js $D/film.html $D/episodes/$1/*; do ln -sf $f $W/; done; ln -sfn /home/claude/w/node_modules $W/node_modules; echo $W
