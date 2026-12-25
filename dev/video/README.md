# YouTube lesson film kit (first film: how a neutrophil hunts and kills)
Work in a scratch copy. `npm i @fontsource/bricolage-grotesque @fontsource/figtree` inside `f/`; Kokoro model files `k.onnx` + `voices-v1.0.bin` from the kokoro-onnx GitHub release (not kept here).
script.py (narration) -> tts.py -> tl.py (timeline.json) -> film.js scenes D.<id>(t) -> render.py START END NAME PORT (frame ranges, join with ffmpeg concat) -> audio.py (music, effects, cap.srt) -> thumb.py.
Rules: original script and drawings, large labels, no benchmark names, 4-6 minutes, end with a question. Owner reviews medical facts before upload.

## Lesson buttons
Every new full anime lesson must have `les:["<lesson id>"]` in its MP.vids row (content/rv.js). The matching written lesson then shows a "Watch the anime lesson" button at the top of its Learn tab. Test it by opening the lesson page.
