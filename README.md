# MedPath Academy

A medical learning platform that teaches each subject from zero to mastery, covering a full medical school curriculum (basic sciences through clinical years).

Every lesson follows three steps:
1. **Learn** – animated, step-by-step diagrams plus the concept, with a Foundation / USMLE depth switch
2. **Quiz** – 10 knowledge checks with explanations
3. **Vignettes** – 3 USMLE-style clinical cases with an explanation for every answer choice

## Status
- **Physiology – complete first draft.** 4 levels, 9 units, 43 lessons, each with an animated pathway diagram (plus animated graphs in 8 key lessons), a Foundation/USMLE reading, a 10-question quiz and 3 USMLE-style vignettes, plus 3 timed mixed mastery exams (20, 20 and 40 questions) drawn from the whole course.
- Other subjects are planned.

## Structure
- `index.html` – the app (roadmap, lessons, exams, progress tracking)
- `content/u1.js` … `content/u9.js` – core lesson content, one file per unit
- `content/x1.js` … `content/x9.js` – animated diagrams, extra quiz questions and extra vignettes, one file per unit

Open `index.html` in a browser, or visit https://learnecho.github.io/MedPath-Academy/
