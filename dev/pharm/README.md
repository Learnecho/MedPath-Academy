# Pharmacology: complete course with anime films (asked for by the owner, Dec 27, 2026)
Plan: `syllabus.json`, 53 lessons in teaching order (30 old ids to deepen, 23 new). `scope` is the minimum a lesson must cover; add what is missing. "NARROW when ..." = when that new lesson is written, keep a short summary in the old lesson and give it the narrower title from the syllabus in content/rx0.js (not before).

For every lesson, in this order:
1. Pick: `python3 dev/video/anime/claim.py next 5 --pharm`, then `claim.py take <ids>`.
2. Written lesson (`MP.les`, format in dev/AUTHORING.md): 600-1,000 words of notes besides tables, usmle points, flow of 6 steps, rounds, 10 quiz questions, 3 vignettes, a 4-5 block first-principles chain. Every drug class: target, mechanism, what the body does next, uses, side effects explained from the mechanism, contraindications, interactions, clearance, reversal or antidote, name-ending clues.
   - Old lesson: edit it in its rx*.js file and KEEP ITS ID (student progress). Chains in content/pfp*.js win over a chain in rx*.js.
   - New lesson: rx11.js, rx12.js ... (about 5 per file). Add it to rx0.js at its place in the syllabus ONLY when it is written, never as "Coming soon" (that locks the final exam).
3. Film: slug = the lesson id. Kit and steps: dev/video/anime/README.md. Text: `node dev/video/anime/lesson.js ID`; quiz: `lesson.js ID --quiz > q.json`, then pub.py with `quiz` and `les` = the x- id.
4. Checks from dev/AUTHORING.md, then publish. Update the lesson count in README.md, EXPANSION.md and index.html when a new lesson is added.

Rules: check mechanisms, boxed warnings, contraindications and antidotes against current labels and guidelines. No doses unless needed, then "typical adult teaching value". No advice for a viewer's own treatment. Toxicology and opioid lessons teach recognition, mechanism and treatment, never amounts or methods. Generic drug names only. Never copy other courses' mnemonic pictures. Overdose cases are neutral (accidental or cause not stated) and show the patient receiving care.
Drawing rule: the drug at its target AND the effect on the organ (curve, action potential, synapse, vessel, nephron, bacterium).
Do not repeat g-pharm (pharmacogenomics) or b-signal (second messengers): refer to them.

Characters: Dot, Miko (with his ligands), Cypri, Libby, Syma and Para, Esta, Rocco and Suga, Eppi and Nora, Manny, Nate may come back as guests (Syma and Para in every autonomic, heart and eye lesson, Miko's ligands for every agonist or antagonist). Full list at the end of dev/video/anime/README.md.
Progress (done = film in content/rvx.js; `claim.py next 5 --pharm` prints how many are left):
- Dec 27, run 1: x-pk (Dot), x-pd (Miko), x-metab (Cypri) deepened in rx1.js; x-pop (Libby), x-ans (Syma and Para) new in rx11.js. 
- Dec 27, run 2: x-chol (Esta), x-adren (Eppi and Nora), x-htn (Manny) deepened in rx2.js; x-diur (Nate) deepened in rx4.js and moved after x-htn in rx0.js; x-nmj (Rocco and Suga) new in rx11.js (rx11 now holds x-pop, x-ans, x-nmj; two more fit, then rx12.js). x-chol keeps one short paragraph about the muscle. Next: x-hfarr with x-arr (narrow the first when the second is written), x-angina with x-lipid, x-coag.
Facts that changed lately and are already in the lessons: 2025 AHA/ACC blood pressure guideline (two drugs in one pill from 140/90, goal below 130/80, aldosterone test for all resistant hypertension); aprocitentan; baxdrostat (FDA, May 2026); finerenone for heart failure with EF 40% or more (2025); 2026 sepsis guideline (norepinephrine first, then vasopressin); 2023 ASA guideline (train-of-four ratio 0.9, measured at the thumb).
