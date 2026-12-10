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
| General pathology (units 1–5) | 21 | — | Lessons done; cards to add |
| Blood vessels + Heart | 14 | 87 | **Done (full depth)** |
| Lung | 5 | 0 | Expand next: ~10 lessons (congenital/pediatric, atelectasis, COPD, asthma, bronchiectasis, ILD, pneumoconioses, sarcoid, pneumonias, TB, fungal, vascular, ARDS, tumours, pleura, head and neck/larynx) |
| Kidney and urinary | 5 | 0 | ~10 lessons |
| Blood and lymph nodes | 5 | 0 | ~10 lessons |
| GI tract | 4 | 0 | ~10 lessons (oral cavity, salivary glands, esophagus, stomach, small bowel, colon, appendix, anus, polyps, cancers) |
| Liver, biliary, pancreas | 5 | 0 | ~9 lessons |
| Endocrine | 4 | 0 | ~8 lessons |
| Breast and reproductive | 4 | 0 | ~10 lessons |
| Nervous system (+ eye, peripheral nerve) | 4 | 0 | ~12 lessons |
| Bone, joints, muscle, skin | 4 | 0 | ~10 lessons |
| New units | — | — | Head and neck; pediatric and perinatal; transplant |

## After pathology
1. Physiology: expand to ~85 lessons (exercise, temperature, pregnancy, fetal/newborn, aging, deeper neuro).
2. Year 1 foundations: Histology, Biochemistry, Genetics, Anatomy.
3. Year 2: Pharmacology, Microbiology, Immunology, Behavioral science.
4. Clinical years.
