# MedPath Academy

A virtual medical school: each subject is taught from zero to mastery, the way top medical schools run their courses.

## Courses
- **Physiology** (Year 1): 10 units, 77 lessons, mastery exams.
- **Biochemistry** (Year 1): 3 units, 18 lessons and 4 block exams.
- **Histology** (Year 1): 3 units, 19 lessons with virtual microscope slides and 4 block exams.
- **Genetics** (Year 1): 2 units, 12 lessons (principles of inheritance; clinical genetics: chromosomal, dominant, recessive, X-linked, repeat/imprinting disorders, cancer genetics, prenatal and newborn screening, genetic testing and pharmacogenomics) and 3 block exams.
- **Pathology** (Year 2): 16 units, 127 lessons. General pathology, Systemic pathology I (vessels, heart, lung, kidney, blood) and Systemic pathology II (GI, liver, endocrine, breast and reproductive, nervous system and eye, bone, muscle and skin) plus special topics (head and neck, pediatric, transplant), with four timed block exams and a disease atlas of 900+ conditions.
- Planned: Anatomy, Pharmacology, Microbiology, Immunology, Behavioral science, Internal medicine.

## First principles
Every course page opens with "The logic of <course>" and every lesson (253 across Physiology, Pathology, Biochemistry, Histology and Genetics) opens with a First principles chain: the topic rebuilt from its most basic ideas, each block linked to the next with a real-life example (`content/pfp.js` … `pfp5.js`).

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
- `content/b0.js` … `b4.js`: biochemistry syllabus and lessons.
- `content/h0.js` … `h3.js`: histology syllabus, slide helpers and lessons.
- `content/g1.js`, `g2.js`: genetics syllabus and lessons (unit 1 and unit 2).
- `content/ph1.js` … `ph6.js`: physiology expansion lessons (added to the existing physiology units).

Open `index.html` or visit https://learnecho.github.io/MedPath-Academy/
