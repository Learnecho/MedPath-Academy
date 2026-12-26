# Anime lesson kit (used for every MedPath pathology lesson)
kit.js: drawing helpers, Neo/bug, `cell(style,x,y,w,h,t,opts)` characters with anime faces, `card`, `pill`, `shout`, `speed`, `dusk`, quick-check and case screens (ASK rows + askAll()). Only add to kit.js things that several episodes need; never break older episodes.
episodes/<slug>/script.py: S = (scene, beat, text) rows, SAY = spelling for the voice, POPS/HITS = sounds. episodes/<slug>/scenes.js: one D.<scene>=t=>{} per scene, HERO, ASK, THUMB(). Model to copy the structure from (not the characters or layouts): episodes/cellular-adaptations.

0. Several runs a day work on this list. Start with `python3 dev/video/anime/claim.py next 5`, then `claim.py take <slugs>`; free a slug after publishing it. Take the anN number only when you publish (after git pull).
1. Once per session: in /home/claude/w run `npm init -y; npm i @fontsource/bricolage-grotesque @fontsource/figtree`, pip install kokoro-onnx soundfile faster-whisper, and download kokoro-v1.0.onnx + voices-v1.0.bin from https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/ into /home/claude/w.
2. ./setup.sh <slug> makes /home/claude/w/<slug> (links). Work there; files are edited in the repo's episodes folder. Create script.py and scenes.js before running setup.
3. python3 tts.py (about 5 min of computing for 8 min of speech; run it in the background while you draw) ; python3 check_voice.py (speech recognition: ignore spelling differences, fix wrong words through SAY).
4. python3 stills.py [scene ...] -> /tmp/s0.jpg ... LOOK at every sheet. Usual faults: labels over drawings, text off the edge, a nucleus that looks like a mouth, ghost shapes (globalAlpha), at() phrase not in the text.
5. python3 audio.py ; python3 render.py out.mp4 ; python3 thumb.py
6. From the repo: python3 dev/video/anime/add.py N SLUG out.mp4 thumb.jpg cap.srt "Title" "Subtitle" "p-ids" ; bump the version; test; commit; push.
   dev/video/anime/publish.py VERSION info.json does the upload list, the version bump and the browser test (info format is in its header).
   A long lesson can be split: same SLUG, two numbers, two episode folders, and --quiz=FILE.json for each part (example: cell-death, cell-death-2).
stills.py also prints TEXT OVERLAP / OFF EDGE faults. Kit extras: P() timed pill that stays in the frame, sky(), ball(), mito(). script.py may set KEY (semitones) and BPM for the music.
Voice: set MED=1 in script.py and the words in say.py are spoken from exact phonemes (add new ones there); use SAY only for abbreviations.
Shorts: episodes/short-co is the model (own film.html at 1080x1920; the file "base" names the lesson whose characters it borrows). OFF EDGE messages below y 1076 do not matter there.
Pages: push only when the last "pages build and deployment" run has finished; a deploy that times out blocks the next ones for about 30 minutes, then a new push works.
Quick tools: text.js (`node dev/video/anime/text.js anim/lessons/SLUG.js` prints every caption, quiz and case as plain text), make.sh EP (the whole build), live.sh ID VERSION (waits for the live site). Keep about 1 hour 40 minutes for 5 lessons: write and draw the next lesson while one renders.
Faults found by looking (the checker does not see them): a drawing under a pill or title, a shape that sets g.globalAlpha directly and stays visible after a fade (use g.globalAlpha*=), a nucleus under the mouth, a round enzyme with a wedge mouth (looks like a known game character: use scissors), pictures leaving their card. Thumbnail words must be about cells ("CELL DEATH"), never a phrase like "ways to die".
Run setup.sh again after creating scenes.js. Do not run two stills.py or thumb.py at the same time.
N = next free number after the last anN in content/rv.js + content/rvx.js.
Guest cast in kit.js (names start with g): gOrg(name,x,y,s) draws simple organs (liver lungs bone brain kidney stomach colon node pancreas heart ovary spleen breast), gMac, gMono, gLym, gPlas, gFib, gVes, gDrop, gBlob, gHat, gTick. Characters made so far: Mac (acute-inflammation-3), Tia the T cell (chronic-inflammation), Fia the fibroblast (wound-healing), Ben and Mal (neoplasia-definitions), Percy = p53 and Zip the cell-car (carcinogenesis).
mid.py: `python3 mid.py scene:beat:0.3 ...` -> /tmp/mid.jpg, stills at any moment of a beat (stills.py only shows 55% and 97%, so check the first half of long beats with this).
Lesson ids: the ids in content/ran.js are not always real lesson pages (p-hemostasis does not exist). Look at content/p0.js and give add.py ids that exist: thrombosis = p-thromb,p-bleed ; embolism = p-embol. publish.py must print a "button on ..." link, not an empty line.
A scene that opens with only a title for more than 3 seconds looks empty: show the hero until the first picture appears.
Characters added Dec 25: Captain Nika (NK cell) and Vex (tumor-progression), Sera the blood drop (tumor-clinical-characteristics), Patch the platelet and Willa = von Willebrand factor (primary-hemostasis), Rin = thrombin flame (secondary-hemostasis), Cici = protein C (other-hemostasis-disorders).
Other courses than pathology: `claim.py next 5 --bioc` and lesson.js (written lessons without an anim/lessons file). Biochemistry plan and rules: dev/biochem/README.md.

## Where films appear in the app
Films are filed by subject automatically from the first lesson id in `les` (content/rv.js `subjOf`), so always set `les` to real lesson ids. Each film then shows at the top of its subject page (`MP.vidStrip`), as 🎬 beside its lesson, inside the lesson, and in the Video library (`#videos`, or `#videos-<subj>` for one subject). A Short follows its `slug`; if it is not pathology and has no `les`, set `subj:"bioc"` (or phys, …) on its row.
