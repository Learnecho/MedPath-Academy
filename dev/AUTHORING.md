# MedPath Academy — authoring guide for build sessions

Read this before adding a course. The live site is https://learnecho.github.io/MedPath-Academy/ (GitHub Pages from `main`).
The owner, Sanaullah Safi, was a physician in Afghanistan. He is **not** a US physician, so never present him as one anywhere in the app.

## Structure
- `index.html` holds the app. Content lives in `content/*.js` and registers on the global `window.MP`.
- Subjects: the `SUBJ` map in index.html (keys phys, path, anat, bioc, hist, gen, pharm, micro, immu, beh, im). To make one live, set
  `{name,live:1,tag,title,blurb,lv:{1:"Unit 1 name",2:"Unit 2 name",3:"...",4:"Block exams"}}`.
  Block exams sit in level 4 by default. A subject that needs four unit levels (anatomy) sets `bx:5` and `lv[5]:"Block exams"`.
- Block exams: the `BLOCKS` array, entries `{id,subj,lvl,title,n}` (a final exam has no `lvl`). A block needs at least min(n,20) questions,
  so only add a block once its lessons are written. A final exam opens only when no lesson in the subject is `soon`.
- File-name prefixes loaded by `dev/tags.py`: p (pathology + physiology), d (pathology atlas), h (histology), b (biochemistry),
  g (genetics), a (anatomy), r (pharmacology, files rx*.js; lesson ids x-…). **For a new subject prefix, add the letter to both globs in `dev/tags.py`** (e.g. `pdhbgaxmiv`),
  e.g. m = microbiology, i = immunology, v = behavioral science, c = internal medicine.
  `p0.js` loads first because it defines the shared helpers (MP.H, MP.chain, MP.flowOf).

## Syllabus (in the subject's first file)
```js
const U=(level,title,ls)=>MP.unit({subj:"gen",level,title,lessons:ls.map(([id,t])=>({id,title:t,soon:1}))});
U(1,"Unit title",[["g-id","Lesson title"],...]);
```
A lesson stays "Coming soon" until an `MP.les(id,...)` exists for it.

## Lesson format (copy the style of content/g1.js or content/b1.js)
```js
const T=MP.t,F=MP.flowOf;
const W=(stem,q,o,why,take)=>({stem,q,o,a:0,why,take});   // clinical case, answer is always option 0 (shuffled at runtime)
const Q=(q,o,e)=>({q,o,a:0,e});                           // knowledge question, answer is option 0
MP.les("id",{mins:40,
 obj:[5 objectives],
 found:`HTML lecture notes: <h3>, <p>, T(headers,rows) tables, <div class="key">...</div>`,
 usmle:`<div class="hy"><ul><li>high-yield points</li></ul></div>`,
 flow:F("title",[[label,"small|text","fB|fP|fO|fR|fK|fG","",stepTitle,stepText] x6]),
 rounds:{t,intro,steps:[{h,html,ask:Q(...)} x3],pearl},
 quiz:[10 x Q], cases:[3 x W]   // each W has 5 options and 5 "why" strings
});
```
Optional `lab:{t,intro,svg,cap,marks,qs}` for image labs (see histology h1.js; uses MP.H drawing kit).
**First principles (required for every new lesson and course):** in the same lesson file add
`MP.fpl["lesson-id"]=[[block title, core idea, how it leads to the next block, one simple real-life example], …]` (4–5 blocks;
the last block's third field starts "Putting it together:" and shows how the blocks rebuild the whole topic), and for a new
course `MP.fps["subj"]={t:"The logic of <course>",b:[…same block format…]}`. Use `MP.fpl=MP.fpl||{}` first. Start from the most
basic idea, connect each block to the next, and aim for understanding the logic rather than memorizing facts.
It renders at the top of the Learn tab (lesson) and on the course page (course). Examples: content/pfp.js.
Lesson ids must be unique across all subjects (a duplicate 'cycle' once overwrote the cardiac cycle lesson).
Teaching level: "Harvard/Yale"-style, zero to mastery, USMLE-oriented. Content must be accurate; write original wording.

## Animated lessons (anim/)
- One file per lesson: `anim/lessons/<slug>.js`. It pushes scenes into `SC`, then calls
  `ANIM.lesson({slug,les:[MedPath lesson ids],title,crumb,lede,recap:`html`,quiz:Q,cases:V})`.
- Scene: `{title, steps:[caption,…], html:()=>svg (viewBox 0 0 800 450), on:{step:fn}, fx:{step:'pop'|'burst'|'lock'|'right'|'wrong'}, panel:{from,html,init,update}}`.
  Elements with `data-s="n"` appear at step n (classes `up`, `pop tb`, `draw` with pathLength=1, `d1`–`d3`, `popc`). Never put a `data-s` attribute on page HTML outside the stage.
- Helpers in `anim/engine.js`: RBC, RET, HYP, MAC, node, ARR, T, card, truck, star, grid; runtime `later`, `every`, `loop`, `$s`, `instantFlag`.
- Quiz rows `{q,o,a,w}` (10 per lesson); vignettes `{t,s,q,o,a,w:[why for each option]}` (3–4 per lesson). Original wording, examples and drawings only.
- Add a row to `MP.anims` in `content/ran.js` so the lesson's Learn tab shows the "Animated lesson" card. Test every scene at 900px and 390px wide.

## Checks (all must pass before pushing)
```
node --check content/NEW.js
python3 dev/tags.py 2026.MM.DDx          # bump version (any new unique string), rewrites script tags + version.json
python3 dev/check.py $PWD id1,id2,id3    # comma-separated ids; each should list tabs and "100% complete";
                                         # the only acceptable error is 'Failed to load resource: net::ERR_FAILED' (fonts)
python3 dev/blocks.py blockid1 blockid2  # each block page should end with "Start exam"
python3 dev/road.py gen                  # prints a subject's roadmap
node dev/audit.js $PWD                   # pathology/physiology integrity: dup [] badlinks [] notWritten [] orphan []
python3 dev/shots.py "id:lab:on:.slide"  # screenshot to /tmp for checking lab drawings
```
Playwright + Chromium are needed (`pip install playwright --break-system-packages && python3 -m playwright install --with-deps chromium`).

## After each session
Update `README.md`, `EXPANSION.md` (progress line) and the `<meta name="claude:search">` summary in index.html,
then commit (`Co-Authored-By: Claude <noreply@anthropic.com>`) and push to `main`.

## Schedule (agreed with the owner, Dec 2026)
- Fri Dec 11: Genetics unit 2 (g-aneuploid, g-ad, g-ar, g-xlinked, g-repeat, g-cancer, g-prenatal, g-pharm) + blocks gb-2 (lvl 2, n 40) and gb-final (n 40)
- Sat Dec 12: Anatomy part 1 (live subject, units on back/upper limb/lower limb/thorax)
- Sun Dec 13: Anatomy part 2 (abdomen, pelvis/perineum, head & neck, neuroanatomy) + anatomy block exams
- Mon Dec 14: Pharmacology part 1 (principles, autonomic, CVS, CNS)
- Tue Dec 15: Pharmacology part 2 (antimicrobials, oncology, endocrine, toxicology) + blocks
- Wed Dec 16: Microbiology (and Immunology / Behavioral science if time allows)
