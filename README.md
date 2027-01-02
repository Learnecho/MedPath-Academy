# MedPath Academy

A virtual medical school: each subject is taught from zero to mastery, the way top medical schools run their courses.

## Courses
- **Physiology** (Year 1): 10 units, 77 lessons, mastery exams.
- **Biochemistry** (Year 1): 3 units, 40 lessons and 4 block exams.
- **Histology** (Year 1): 3 units, 20 lessons with virtual microscope slides and 4 block exams.
- **Genetics** (Year 1): 2 units, 12 lessons (principles of inheritance; clinical genetics: chromosomal, dominant, recessive, X-linked, repeat/imprinting disorders, cancer genetics, prenatal and newborn screening, genetic testing and pharmacogenomics) and 3 block exams.
- **Pathology** (Year 2): 16 units, 127 lessons. General pathology, Systemic pathology I (vessels, heart, lung, kidney, blood) and Systemic pathology II (GI, liver, endocrine, breast and reproductive, nervous system and eye, bone, muscle and skin) plus special topics (head and neck, pediatric, transplant), with four timed block exams and a disease atlas of 900+ conditions.
- **Anatomy** (Year 1, complete): 27 lessons in 4 units — back and limbs; thorax, abdomen and pelvis; head and neck; neuroanatomy and embryology. Every lesson has a labelled anatomy lab (e.g. vertebra and disc herniation, brachial plexus, intercostal space, heart and great vessels, inguinal canal, celiac/SMA/IMA, perineum, skull base, brainstem and cranial nerves, larynx, orbit, ear, spinal cord tracts, circle of Willis, basal ganglia, ventricles, fetal circulation), rounds, a 10-question quiz and 3 clinical vignettes, plus block exams 1–4 and the anatomy final. Its companion **Anatomy atlas & full course** (`anatomy/`) adds 92 region-by-region lessons, a seven-region interactive atlas and lab (Gray's plates, dissection photographs, X-rays, guided dissections, movement demos, nerve and dermatome maps), 20 imaging cases and 432 USMLE-style vignettes. Every anatomy lesson links to the matching atlas lessons under "Go deeper in the Anatomy atlas".
- **Pharmacology** (Year 2, complete; being expanded to 53 lessons with a film each, see `dev/pharm/README.md`): 50 lessons in 4 units — principles and autonomic drugs; cardiovascular, renal and CNS drugs; antimicrobials and oncology; endocrine, respiratory, GI drugs and toxicology. Each class is taught from its target (mechanism tables, adverse effects, interactions, clinical use, reversal) with a first-principles chain, a prescribing ward round, a 10-question quiz and three vignettes; block exams px-1 to px-4 and the pharmacology final.
- Planned: Microbiology, Immunology, Behavioral science, Internal medicine.

## Animated lessons
Every concept is being rebuilt as a narrated, step-by-step animation (`anim/`, linked from each lesson's Learn tab and the course home page). Each animated lesson has animated scenes with captions, narration (device voice), light sound effects, interactive pieces where useful, a recap, a 10-question quiz and 3 USMLE-style vignettes. All wording, examples and drawings are original. Narration: pre-recorded audio per caption in `anim/audio/<slug>/<scene>-<step>.mp3` (Kokoro-82M voice, Apache-2.0); device speech is the fallback. Live so far (see `anim/COVERAGE.md`): **Pathology** → Cellular adaptations; Cellular injury; Cell death; Free radical injury; Amyloidosis; Acute inflammation 1–3; Chronic inflammation; Primary immunodeficiency; Autoimmune disorders; Normocytic anemia and hemolysis; Microcytic anemias.

## First principles
Every course page opens with "The logic of <course>" and every lesson (340 across Physiology, Pathology, Biochemistry, Histology, Genetics, Anatomy and Pharmacology) opens with a First principles chain: the topic rebuilt from its most basic ideas, each block linked to the next with a real-life example (`content/pfp.js` … `pfp5.js`).

## Each pathology lesson
1. **Learn**: learning objectives, lecture notes (Foundation or USMLE depth) and an animated mechanism.
2. **Lab**: a virtual microscope slide with labels to test yourself, plus identification questions.
3. **Rounds**: a case-based session that unfolds step by step with an attending's teaching point.
4. **Quiz**: 10 questions with explanations.
5. **Vignettes**: 3 USMLE Step 1-style clinical cases with an explanation for every answer.

A student **transcript** page tracks lessons mastered and exam scores. Progress is saved in the browser.

## Files
- `index.html`: the app.
- `content/u*.js, x*.js, s*.js`: physiology lessons, extras and animations.
- `content/p0.js`: pathology syllabus and drawing helpers; `content/p1.js` … `p16.js` (and `p*b.js` expansions): pathology lessons by unit.
- `content/d6.js` … `d16.js`: disease atlas cards by system.
- `content/b0.js` … `b10.js`: biochemistry syllabus and lessons.
- `content/h0.js` … `h3.js`: histology syllabus, slide helpers and lessons.
- `content/g1.js`, `g2.js`: genetics syllabus and lessons (unit 1 and unit 2).
- `content/a0.js`: anatomy syllabus (4 units) and the course logic chain; `a1.js`: unit 1 (back and limbs); `a2.js`/`a2b.js`: unit 2 (thorax, abdomen, pelvis); `a3.js`/`a3b.js`: unit 3 (head and neck); `a4.js`/`a4b.js`: unit 4 (neuroanatomy and embryology) — each lesson with its first-principles chain.
- `content/rx0.js`: pharmacology syllabus (4 units) and course logic chain; `rx1.js`–`rx10.js`: the first 30 lessons (ids `x-…`), three per file; `rx11.js`–`rx15.js`: new lessons, each with its first-principles chain. (Prefix `r` because `x1`–`x9.js` are physiology extras.)
- `anatomy/index.html` + `anatomy/img/`: the Anatomy atlas & full course (standalone page; progress saved in the browser under `mp-anat-atlas-v1`; `#L-<id>` opens a lesson). The MedPath-to-atlas lesson map is `MP.atlas` at the end of `content/a0.js`.
- `content/ph1.js` … `ph6.js`: physiology expansion lessons (added to the existing physiology units).
- `anim/index.html`, `anim/engine.js`, `anim/engine.css`: the animated lesson player (`anim/#<slug>`; no hash shows the library). `anim/lessons/<slug>.js`: one file per animated lesson. `content/ran.js`: the catalog (`MP.anims`), which links each animated lesson to its MedPath lesson ids. Scores saved under `mp-anim-v1`.
- `content/rv.js` + `videos/`: the **Video library** (`#videos`, `#vid-<id>`; button on every course home page). `MP.vids` lists each animated video (Rapid Review and Deep Dive series, narrated by the mascot Neura) with its poster and a quiz (answer = option 0, shuffled). Best scores and watched flags are saved in the browser under `mp-vid-v1`. The `Anime lessons` series (first film in `dev/video/neo`, all others in `dev/video/anime`) holds full character lessons plus a vertical Short. Add a video: put `mp-<id>.mp4` (H.264, faststart) and a poster `.jpg` in `videos/`, append a row to `MP.vids`.

- `content/rvx.js`: anime lesson rows added by `dev/video/anime/add.py`; their video files live on Cloudflare R2, not in this repo (see `dev/cloud/README.md`). Kit and steps: `dev/video/anime/README.md`.
- `upload/`: the owner's page of videos to upload to YouTube by hand (`upload/list.js`; not linked from the app).

Open `index.html` or visit https://learnecho.github.io/MedPath-Academy/
