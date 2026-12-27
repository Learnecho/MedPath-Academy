# Biochemistry: complete course with anime films (asked for by the owner, Dec 25, 2026)
Why: the 18 lessons written on Dec 10 were called "complete" but each has only about 50-220 words of notes, and whole topics were missing. He wants the full course, each lesson with an anime film like pathology, 5 lessons a day.
Plan: `syllabus.json`, 58 lessons in teaching order (18 old ids to deepen, 40 new). `scope` is the minimum a lesson must cover; add what is missing.

For every lesson, in this order:
1. Pick: `python3 dev/video/anime/claim.py next 5 --bioc`, then `claim.py take <ids>`.
2. Write or deepen the written lesson (`MP.les`, format in dev/AUTHORING.md). Depth: 600-1,000 words of notes besides tables, from first principles, every step of a pathway with its enzyme, cofactor, control and disease; usmle points; flow of 6 steps; rounds; 10 quiz questions; 3 vignettes; a 4-5 block first-principles chain (`MP.fpl[id]`).
   - Old lesson: edit it in its b*.js file and KEEP ITS ID (student progress). If part of its topic now has its own lesson, keep a short summary and give it a narrower title in b0.js.
   - New lesson: put it in content/b5.js, b6.js ... (about 5 per file). Add it to b0.js at its place in the syllabus ONLY when it is written, never as "Coming soon", because a coming-soon lesson locks the final exam.
3. Film: slug = the lesson id. Same kit and steps as pathology (dev/video/anime/README.md). Read the text with `node dev/video/anime/lesson.js ID`; the video quiz comes from `lesson.js ID --quiz > q.json`, then `add.py N ID out.mp4 thumb.jpg cap.srt "Title" "Subtitle" "ID" --quiz=q.json`. Bigger molecules, fewer words: show the carbon count, what enters, what leaves and who holds the brake. Heroes are molecules, enzymes or organs with a job and a problem; a dry pathway must become a story about a patient.
4. Checks from dev/AUTHORING.md, then publish.py. It must print a "button on ID" link. Update the lesson count in README.md, EXPANSION.md and the course text in index.html.
When all 58 are done: physiology next (its written lessons already exist, 77, in the same way: film first, deepen notes under 400 words), then microbiology, immunology and behavioral science, which do not exist yet and need a syllabus first.
Phone check: put &shy; inside long enzyme names in 4-column tables (Phospho&shy;fructo&shy;kinase) and look at the lesson at 390 px wide. Tables scroll inside .tw.
Model for biochemistry, written and film: b-glyco (content/b2.js, episodes/b-glyco: a six-wagon train = six carbons, stations = enzymes, coins = ATP).
Keep phosphates on the right carbon in drawings and thumbnails.
Progress: done = lessons with a film in content/rvx.js (`claim.py next 5 --bioc` prints how many are left). Dec 25: b-glyco. Dec 26: b-water, b-energy, b-carb, b-lipid (new, content/b5.js) and b-protein (deepened in b1.js). Next new lessons: content/b6.js. Dec 27: b-hb, b-collagen (new, content/b6.js), b-enzyme (deepened in b1.js), b-enzreg, b-signal (new, b6.js). b6.js is full: next new lessons go to content/b7.js.
