# MedPath Academy: full-depth expansion plan

Goal: a complete virtual medical school course, "zero to mastery". Every disease of every system gets a disease card, and each system gets enough lessons to teach it at medical-school depth. Work one system per session and push to GitHub after each.

## Conventions
- Syllabus: `content/p0.js` (units and lesson titles; `soon` lessons show as "Soon").
- Lessons: `MP.les(id, {mins, obj, found, usmle, flow, lab, rounds, quiz(10), cases(3)})` in `content/p*.js`.
- Disease cards: `MP.dz(id, {n, aka, les, sys, def, epi, cause, mech, gross, micro, clin, dx, tx, comp, hy})` in `content/d*.js` (one file per system, numbered like the unit).
- After adding files: run the tag script (adds `<script>` tags, bumps `version.json`), test every tab in a browser, push.
- Keep existing lesson ids so student progress is preserved.

## Pathology status
| System | Lessons | Disease cards | Status |
|---|---|---|---|
| General pathology (units 1–5) | 21 | 49 | **Done** |
| Blood vessels + Heart | 14 | 87 | **Done (full depth)** |
| Lung (incl. pleura, upper airway) | 10 | 73 | **Done (full depth)** |
| Kidney and urinary | 10 | 79 | **Done (full depth)** |
| Blood and lymph nodes | 10 | 78 | **Done (full depth)** |
| GI tract (incl. oral cavity, salivary) | 10 | 74 | **Done (full depth)** |
| Liver, biliary, pancreas | 10 | 73 | **Done (full depth)** |
| Endocrine | 8 | 70 | **Done (full depth)** |
| Breast and reproductive | 10 | 97 | **Done (full depth)** |
| Nervous system (+ eye, peripheral nerve) | 11 | 108 | **Done (full depth)** |
| Bone, joints, muscle, skin | 10 | 109 | **Done (full depth)** |
| Special topics: head and neck, pediatric, transplant | 3 | 18 | **Done (full depth)** |

## After pathology
1. Physiology: **done** — expanded from 43 to 77 lessons (signalling, homeostasis, blood and immunity, synapses, Guyton curves, special circulations, reflexes, PFTs, pulmonary circulation, sleep, ventilation, RAAS, water, renal acid, micturition, liver, energy, gut, GH, menstrual cycle, lactation, fetal, stress, bone, vision, hearing, pain, cerebellum/basal ganglia, limbic, CSF, ECG, lymphatics).
2. Year 1 foundations: **Histology done** (19 lessons), **Biochemistry done** (18 lessons), **Genetics done** (12 lessons, 3 block exams). **Anatomy done** (Dec 12–13): 27 lessons in 4 units (back and limbs; thorax, abdomen and pelvis; head and neck; neuroanatomy and embryology), each with a labelled anatomy lab and first-principles chain, block exams ab-1 to ab-4 and ab-final. Anatomy atlas & full course at `anatomy/` (92 lessons, interactive atlas, imaging, 432 vignettes), linked from every anatomy lesson.
3. Year 2: **Pharmacology done** (Dec 14–17): 30 lessons in 4 units (`content/rx0.js`–`rx10.js`, ids `x-…`), each with a first-principles chain, plus block exams px-1 to px-4 and px-final. **Next:** Microbiology; then Immunology, Behavioral science.
4. Clinical years.

## First principles
Done (Dec 12, 2026): course logic chains for all live courses and a first-principles chain for every written lesson (content/pfp.js–pfp5.js). Every new lesson and course must add its own chain (see dev/AUTHORING.md).

## Animated lessons (started Dec 19, 2026)
Goal: an original animated lesson for every topic in every course, benchmarked against the major review resources so nothing is missing (coverage map: anim/COVERAGE.md). Done: Pathology › Cell injury: cellular adaptations, cellular injury, cell death, free radical injury, amyloidosis; Pathology › Inflammation and repair: acute inflammation 1–3, chronic inflammation; Pathology › Immune: primary immunodeficiency, autoimmune disorders; Pathology › Blood and lymph nodes: normocytic anemia and hemolysis, microcytic anemias. Next: the rest of Blood and lymph nodes (macrocytic, hemolytic anemias, marrow failure, white cells, bleeding, leukemias, lymphomas), then the other pathology units, then physiology and the remaining courses.

Update Dec 23, 2026: 51 animated lessons live, benchmark chapters 1–10 complete (cell injury through gastrointestinal). Next: chapter 11 onward (liver, biliary and pancreas; kidney; reproductive; breast; endocrine; bone and muscle; skin; nervous system).
