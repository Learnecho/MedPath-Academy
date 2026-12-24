/* Animated lesson: Acute kidney injury and tubular disorders (MedPath Pathology). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
const CARD=(x,y,w,h,bg,fg,title,lines,fs=15)=>`${BOX(x,y,w,h,bg)}${T(x+w/2,y+34,title,'t-l','style="font-size:18px;fill:'+fg+'"')}${lines.map((l,i)=>T(x+w/2,y+62+i*24,l,'t-s','style="font-size:'+fs+'px"')).join('')}`;
const BAR=(x,y,w,t,s,bg='#13284d')=>`<rect x="${x}" y="${y}" width="${w}" height="${s?60:46}" rx="18" fill="${bg}"/>${T(x+w/2,y+(s?27:30),t,'t-l f-white','style="font-size:17px"')}${s?T(x+w/2,y+49,s,'t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"'):''}`;
function CHECK(n,items){return {title:'Checkpoint '+n,steps:items.map(it=>it[2]),html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint '+n+': pause and answer','t-h2','data-s="0"')}
${items.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`,fx:{0:'right',1:'right',2:'right'}}}
function TABLE(title,cols,rows,foot){const h=Math.min(46,Math.floor(300/rows.length));return `<svg viewBox="0 0 800 450">
${T(400,46,title,'t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(130,84,cols[0],'t-l f-white','style="font-size:15px"')}${T(390,84,cols[1],'t-l f-white','style="font-size:15px"')}${T(640,84,cols[2],'t-l f-white','style="font-size:15px"')}</g>
${rows.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up"><rect x="20" y="${102+i*h}" width="760" height="${h-5}" rx="10" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(130,102+i*h+h/2+1,a,'t-l f-coral','style="font-size:15px"')}${T(390,102+i*h+h/2+1,b,'t-s','style="font-size:14px"')}${T(640,102+i*h+h/2+1,c,'t-s','style="font-size:14px"')}</g>`).join('')}
${foot?`<g data-s="${rows[rows.length-1][3]}" class="pop tb">${BAR(60,396,680,foot)}</g>`:''}
</svg>`}
const PAL=[['#fde8eb','#b3243a'],['#fff4d6','#7a5400'],['#e3ecf9','#1f4a8a']];
function S(title,head,cards,bar,steps){SC.push({title,steps,html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,head,'t-h2','data-s="0"')}
${cards.map((c,i)=>`<g data-s="${i}" class="up">${CARD(20+i*255,84,250,230,PAL[i][0],PAL[i][1],c[0],c[1],13)}</g>`).join('')}
<g data-s="2" class="pop tb">${BAR(110,350,580,bar)}</g>
</svg>`})}

S('Three places to look','Acute kidney injury: three places to look',
 [['Prerenal: before kidney',['Low effective perfusion','Heart failure, bleeding','Vomiting, diuretics','Kidney itself intact']],
  ['Intrinsic: inside kidney',['Tubules, interstitium','Glomeruli, vessels','A T N and A I N','Sediment often active']],
  ['Postrenal: after kidney',['Blocked urine outflow','Prostate, stones, tumor','Both sides or one kidney','Relieve the blockage']]],
 'Ask where the problem sits before naming a disease',
 ["Acute kidney injury, or A K I, means filtration falls over hours to days, so creatinine rises and urine output often drops. The first sorting step is location. Is perfusion too low before the kidney, is tissue inside the kidney injured, or is urine blocked after the kidney? That simple frame directs every later test.",
  "Prerenal injury is a perfusion problem, not yet structural damage. Bleeding, vomiting, diarrhea, diuretics, heart failure, and sepsis can all reduce effective blood flow reaching glomeruli. The tubules still work, so they avidly reclaim sodium and water. Restore perfusion early and function can recover quickly, but prolonged ischemia can progress to tubular necrosis.",
  "Intrinsic injury means kidney tissue itself is damaged, most often tubules, interstitium, glomeruli, or small vessels. Postrenal injury means outflow obstruction raises pressure backward into tubules, from an enlarged prostate, stones, clots, or pelvic tumors. Ultrasound looking for hydronephrosis helps, and relieving obstruction is urgent because pressure injury becomes permanent with time."]);

S('Reading the urine clues','BUN, creatinine and FENa tell a story',
 [['BUN to creatinine ratio',['Prerenal: over twenty','Urea reabsorbed more','Intrinsic: near ten','Bleeding can mimic it']],
  ['F E N a low',['Under one percent','Tubules reclaim sodium','Fits prerenal state','Diuretics can distort it']],
  ['F E N a high',['Over two percent','Tubules cannot reclaim','Fits tubular necrosis','Check sediment too']]],
 'Numbers support the story; they never replace it',
 ["The B U N to creatinine ratio compares urea handling with creatinine handling. When perfusion falls, slow tubular flow and antidiuretic hormone increase urea reabsorption, while creatinine is barely reabsorbed. So B U N rises out of proportion, giving a ratio above twenty to one in classic prerenal states. Gastrointestinal bleeding can falsely raise B U N.",
  "Fractional excretion of sodium, or F E N a, asks what fraction of filtered sodium escapes into urine. Healthy tubules in a prerenal state reclaim nearly all sodium, so F E N a is under one percent and urine sodium is low. Concentrated urine with high osmolality fits the same physiology: the kidney is conserving salt and water.",
  "When tubules are necrotic, they cannot reclaim sodium, so F E N a rises above two percent and urine becomes dilute, near plasma osmolality. Recent diuretics raise urine sodium and can spoil F E N a, so fractional excretion of urea may help then. Always read these indices beside history, examination, and urine sediment."]);

S('Acute tubular necrosis','Acute tubular necrosis: tubules die and slough',
 [['Ischemic A T N',['Shock, sepsis, surgery','Patchy tubular death','Straight segments hit','Basement membrane varies']],
  ['Toxic A T N',['Aminoglycosides, contrast','Myoglobin, heavy metals','Proximal tubule hit','Dose and duration matter']],
  ['Urine sediment',['Muddy brown casts','Granular debris casts','Tubular epithelial cells','Little protein or blood']]],
 'Muddy brown granular casts point to tubular necrosis',
 ["Acute tubular necrosis, or A T N, is the commonest intrinsic cause of A K I in hospital. Ischemic A T N follows prolonged hypotension from shock, sepsis, hemorrhage, or major surgery. The straight proximal tubule and thick ascending limb live on the edge of oxygen supply, so they die first, in a patchy pattern along nephrons.",
  "Toxic A T N comes from substances that poison tubular cells directly: aminoglycoside antibiotics, radiocontrast, cisplatin, heavy metals, and pigment from muscle or red cell breakdown. Proximal tubules concentrate these toxins while reclaiming filtrate, so they suffer most. Injury is more uniform than ischemic injury, and stopping the offending agent is central treatment.",
  "Dead tubular cells detach into the lumen and mix with protein, forming muddy brown granular casts that are the classic sediment finding. Obstructed lumens, back leak of filtrate, and vasoconstriction all reduce filtration further. Bland sediment argues against A T N, while red cell casts point glomerular and white cell casts point interstitial instead."]);

S('Phases of tubular necrosis','A T N moves through initiation to recovery',
 [['Initiation phase',['Insult happens','Filtration begins falling','Hours to a day','Window to intervene']],
  ['Maintenance phase',['Oliguria, rising creatinine','Days to weeks','Potassium, acid rise','Fluid overload risk']],
  ['Recovery phase',['Tubules regrow','Polyuria appears','Salt and water wasted','Creatinine then falls']]],
 'Recovery polyuria can dehydrate a patient who looks better',
 ["A T N unfolds in phases. During initiation, the ischemic or toxic insult injures cells and filtration starts to fall, but damage may still be limited if perfusion is restored and toxins are stopped. This early window is why recognizing shock, sepsis, and nephrotoxic drugs quickly matters so much for kidney survival.",
  "In the maintenance phase, established tubular damage keeps filtration low for days to weeks, often with oliguria. Potassium, acid, phosphate, and fluid accumulate because excretion fails, producing hyperkalemia, metabolic acidosis, and pulmonary edema. Care is supportive: control complications, adjust drug doses, avoid new insults, and use dialysis when medical measures cannot keep pace.",
  "Recovery begins when surviving tubular cells flatten, divide, and relined denuded basement membrane. New tubules filter before they concentrate well, so patients enter a polyuric phase losing salt and water. Creatinine lags behind, then falls. Most recover substantially, though some are left with chronic kidney disease, especially after prolonged or repeated injury."]);

S('Acute interstitial nephritis','Interstitial nephritis: allergy inside the kidney',
 [['Drug triggers',['Beta-lactam antibiotics','N S A I D drugs','P P I acid blockers','Days to weeks later']],
  ['Classic triad, often absent',['Fever','Rash','Eosinophils in blood','Many lack all three']],
  ['Kidney findings',['White cells in urine','White cell casts','Sterile pyuria','Mild proteinuria']]],
 'New drug plus rising creatinine: think interstitium',
 ["Acute interstitial nephritis, or A I N, is immune inflammation of the interstitium and tubules, usually a delayed hypersensitivity reaction to a drug. Beta-lactam antibiotics are classic, but nonsteroidal anti-inflammatory drugs and proton pump inhibitors are now frequent culprits. Onset is typically days to weeks after exposure, which makes the drug timeline essential history.",
  "Textbooks describe fever, rash, and blood eosinophilia, yet the full triad appears in only a minority, especially with proton pump inhibitors. Absence of rash therefore never excludes A I N. Eosinophils in urine were once emphasized but are neither sensitive nor specific enough to settle the diagnosis on their own.",
  "Urinalysis often shows white blood cells, white cell casts, and mild proteinuria without bacteria, called sterile pyuria. The key treatment is stopping the culprit drug promptly; corticosteroids are sometimes used when function does not improve. Delayed recognition risks interstitial fibrosis, turning a reversible allergic injury into permanent chronic kidney disease."]);

SC.push(CHECK(1,[
 ['Ratio over twenty suggests?','Prerenal physiology',"Checkpoint one. Pause and answer. First: a B U N to creatinine ratio above twenty, with concentrated urine, suggests which physiology? The answer: prerenal physiology, because slow flow lets tubules reabsorb urea while creatinine stays behind, so urea rises out of proportion, while concentrated urine and bland sediment confirm the tubules themselves are still working well."],
 ['Muddy brown casts mean?','Acute tubular necrosis',"Second: muddy brown granular casts in the sediment point to which lesion? The answer: acute tubular necrosis, because sloughed dead tubular cells and debris are molded into casts inside tubules, then washed into the urine where microscopy finds them, separating established tubular damage from a simple perfusion problem that fluids alone would reverse."],
 ['Fever, rash, eosinophils?','Interstitial nephritis',"Third: fever, rash, and eosinophilia after a new beta-lactam antibiotic suggest which kidney injury? The answer: acute interstitial nephritis, a delayed hypersensitivity reaction in the interstitium. Remember the full triad is often absent, so the drug timeline matters more than waiting for every textbook feature, and stopping the culprit drug promptly protects against permanent interstitial fibrosis."]]));

S('Papillary necrosis','Papillary necrosis: the tip loses its blood',
 [['Why the papilla dies',['Medulla is low oxygen','Tip is most vulnerable','Blood supply is tenuous','Necrotic tip sloughs']],
  ['Classic causes',['Sickle cell disease','Analgesic overuse','Diabetes with infection','Obstruction plus infection']],
  ['Clinical picture',['Blood in urine','Flank pain, colic','Sloughed tissue passes','Infection can follow']]],
 'Sickle cell, analgesics, diabetes: think papilla',
 ["The renal papilla lives in the inner medulla, where oxygen tension is naturally low because concentrating urine requires a delicate countercurrent system. Its blood supply through the vasa recta is easily compromised. When perfusion or oxygen delivery falls further, the papillary tip undergoes coagulative necrosis while the cortex may look relatively preserved.",
  "Sickle cell disease sickles red cells in the hypertonic, acidic medulla, plugging vasa recta and infarcting papillae. Chronic analgesic overuse, especially combined preparations, injures medullary vessels and cells. Diabetes with urinary infection, and obstruction with infection, also predispose, because infection and pressure raise tissue oxygen demand while delivery is already marginal.",
  "Necrotic papillae can slough into the collecting system, causing gross hematuria, flank pain resembling stone colic, and obstruction if tissue blocks the ureter. Ring shadows on imaging reflect contrast surrounding a detached papilla. Treatment removes the cause, treats infection, relieves obstruction, and protects remaining medulla from further analgesic or ischemic injury."]);

S('Fanconi syndrome','Fanconi syndrome: proximal tubule leaks all',
 [['What is lost',['Glucose, amino acids','Phosphate, bicarbonate','Uric acid, small proteins','Sodium, potassium, water']],
  ['Why it happens',['Inherited cystinosis','Multiple myeloma chains','Tenofovir, ifosfamide','Heavy metals']],
  ['Consequences',['Bone disease, rickets','Growth failure in children','Acidosis, low phosphate','Polyuria, dehydration']]],
 'Glucose in urine with normal blood sugar: proximal leak',
 ["The proximal tubule normally reclaims almost everything useful: glucose, amino acids, phosphate, bicarbonate, uric acid, and small proteins. In Fanconi syndrome, generalized proximal dysfunction spills all of these into urine together. The signature clue is glucose in urine despite normal blood glucose, separating tubular leak from diabetes mellitus hyperglycemia.",
  "In children, cystinosis is a leading inherited cause, with cystine crystals damaging proximal cells. In adults, think multiple myeloma light chains, tenofovir, ifosfamide, outdated tetracycline, and heavy metals such as lead or cadmium. Each cause injures proximal transport machinery, so many solutes fail at once rather than a single channel.",
  "Chronic phosphate wasting softens bone, causing rickets in children and osteomalacia in adults, while bicarbonate loss produces proximal renal tubular acidosis. Aminoaciduria, polyuria, and dehydration follow. Treatment targets the cause and replaces what is lost: phosphate, bicarbonate, potassium, vitamin D, and fluids, with monitoring of growth and bone health."]);

S('Renal tubular acidosis','Renal tubular acidosis: acid handling fails',
 [['Type one, distal',['Cannot excrete hydrogen','Urine pH stays high','Low potassium','Stones, nephrocalcinosis']],
  ['Type two, proximal',['Cannot reclaim bicarbonate','Fanconi overlap','Low potassium','Bone disease']],
  ['Type four',['Low aldosterone effect','High potassium','Diabetes, drugs','Mild acidosis']]],
 'Potassium direction separates type four from one and two',
 ["Renal tubular acidosis, or R T A, is metabolic acidosis from a tubular defect despite relatively preserved filtration. In type one, distal intercalated cells cannot secrete hydrogen ions, so urine pH stays above five point five even during systemic acidosis. Hypokalemia, calcium stones, and nephrocalcinosis follow because alkaline urine and bone buffering release calcium.",
  "Type two R T A is proximal: bicarbonate that should be reclaimed is wasted, often as part of Fanconi syndrome. Early urine is alkaline, but once blood bicarbonate falls below the lowered reabsorptive threshold, distal acidification can still acidify urine. Hypokalemia and bone disease are common, and large bicarbonate doses are needed for treatment.",
  "Type four R T A reflects aldosterone deficiency or resistance, classically diabetic hyporeninemic hypoaldosteronism, plus drugs like trimethoprim, heparin, and potassium sparing diuretics. The hallmark is hyperkalemia with a mild normal anion gap acidosis, because aldosterone normally drives sodium uptake in exchange for potassium and hydrogen secretion in the collecting duct."]);

S('Salt channel disorders','Bartter, Gitelman and Liddle contrasted',
 [['Bartter syndrome',['Thick ascending limb','Like loop diuretic','Low potassium, alkalosis','High urine calcium']],
  ['Gitelman syndrome',['Distal convoluted tubule','Like thiazide diuretic','Low magnesium','Low urine calcium']],
  ['Liddle syndrome',['Collecting duct channel','Sodium channel always on','Hypertension, low potassium','Low aldosterone']]],
 'Diuretic mimics: loop, thiazide, then sodium channel gain',
 ["Bartter syndrome disables salt reabsorption in the thick ascending limb, mimicking a loop diuretic that never switches off. Sodium, potassium, and chloride are wasted, causing hypokalemic metabolic alkalosis with normal or low blood pressure despite high renin and aldosterone. Urine calcium is high, so nephrocalcinosis and stones can develop, often presenting early in life.",
  "Gitelman syndrome disables the sodium chloride cotransporter of the distal convoluted tubule, mimicking a thiazide diuretic. It also causes hypokalemic alkalosis with normal blood pressure, but urine calcium is low and magnesium wasting with hypomagnesemia is prominent. Cramps, fatigue, and tetany may appear later, in adolescence or adulthood, milder than Bartter.",
  "Liddle syndrome is the mirror image: gain of function in the epithelial sodium channel of the collecting duct keeps sodium reabsorption switched on. Volume expansion causes early hypertension, while potassium and hydrogen loss cause hypokalemic alkalosis. Renin and aldosterone are suppressed, and amiloride, which blocks that channel, treats it better than spironolactone."]);

S('Nephrogenic diabetes insipidus','Nephrogenic diabetes insipidus: A D H ignored',
 [['The defect',['Collecting duct resists','A D H signal fails','Water cannot be reclaimed','Dilute urine, huge volume']],
  ['Causes',['Lithium therapy','Hypercalcemia','Low potassium','Inherited receptor defects']],
  ['Clues and care',['Thirst, polyuria, nocturia','Sodium rises if no water','Stop cause if possible','Thiazide paradox helps']]],
 'Lithium plus polyuria: kidney ignores antidiuretic hormone',
 ["Antidiuretic hormone, or A D H, normally inserts aquaporin channels in collecting duct cells so water leaves the tubule and urine concentrates. In nephrogenic diabetes insipidus, the kidney resists that signal, so large volumes of dilute urine continue despite rising plasma osmolality. Thirst usually protects sodium, until illness or no water access intervenes.",
  "Lithium is the classic acquired cause, entering principal cells and blunting A D H signaling over years of therapy. Hypercalcemia and chronic hypokalemia also impair concentrating ability, as do some drugs and obstructive uropathy. Inherited forms involve the A D H receptor or aquaporin genes and present in infancy with dehydration and poor growth.",
  "Desmopressin, a synthetic A D H analogue, concentrates urine in central diabetes insipidus but not in nephrogenic disease, helping separate them. Care includes treating the cause, ensuring water access, low salt diet, and paradoxically a thiazide diuretic, which contracts volume slightly and increases proximal reabsorption, reducing urine volume. Amiloride helps lithium cases."]);

SC.push(CHECK(2,[
 ['Glucose in urine, normal blood?','Fanconi syndrome',"Checkpoint two. Pause and answer. First: glucose and amino acids in urine with normal blood glucose indicate which syndrome? The answer: Fanconi syndrome, generalized proximal tubule failure, spilling glucose, phosphate, bicarbonate, amino acids, and small proteins together, eventually causing acidosis, bone disease, polyuria, and growth failure if the underlying cause continues untreated."],
 ['High potassium R T A?','Type four R T A',"Second: a normal anion gap acidosis with high potassium in a diabetic patient suggests which R T A? The answer: type four, from aldosterone deficiency or resistance, so the collecting duct cannot exchange sodium uptake for potassium and hydrogen secretion, a pattern also produced by potassium sparing diuretics, trimethoprim, and heparin in susceptible patients with diabetes or chronic kidney disease."],
 ['Hypertension, low aldosterone?','Liddle syndrome',"Third: early hypertension with hypokalemic alkalosis and suppressed aldosterone suggests which channel disorder? The answer: Liddle syndrome, gain of function in the collecting duct sodium channel, treated with amiloride rather than spironolactone, because aldosterone itself is already suppressed and the channel, not the hormone, is the true defect driving sodium retention."]]));

S('Pigment and tumor lysis','Pigment and tumor lysis overwhelm tubules',
 [['Rhabdomyolysis',['Crush, seizures, statins','Myoglobin floods tubules','Dark tea colored urine','C K very high']],
  ['Tumor lysis syndrome',['After chemotherapy','Potassium, phosphate rise','Uric acid crystals form','Calcium falls']],
  ['Shared injury path',['Casts obstruct tubules','Oxidative tubular damage','Volume depletion worsens','Fluids are protective']]],
 'Dark urine after crush injury is a kidney emergency',
 ["Rhabdomyolysis releases myoglobin from injured muscle after crush trauma, prolonged seizures, extreme exertion, or drug toxicity. Filtered myoglobin precipitates with tubular protein in acidic, concentrated urine, forming obstructing casts, while its heme iron drives oxidative tubular injury. Urine turns dark tea colored, dipstick reads blood, yet microscopy shows few red cells.",
  "Tumor lysis syndrome follows rapid destruction of bulky, chemosensitive cancers, spilling potassium, phosphate, and nucleic acids that become uric acid. Uric acid and calcium phosphate crystals precipitate in tubules, obstructing flow and injuring cells. Hyperkalemia and hyperphosphatemia with hypocalcemia can threaten heart rhythm before creatinine fully declares the kidney injury.",
  "Both conditions punish volume depletion: concentrated acidic urine favors cast and crystal formation. Aggressive isotonic fluids before and during risk, correcting electrolytes, and stopping nephrotoxins protect tubules. Rasburicase or allopurinol lowers uric acid in tumor lysis. Creatine kinase, or C K, tracks muscle injury, while potassium demands immediate attention."]);

S('Approach at the bedside','Putting it together at the bedside',
 [['First moves',['Stop nephrotoxic drugs','Restore perfusion','Relieve obstruction','Check bladder, ultrasound']],
  ['Sediment shortcuts',['Muddy brown: A T N','White cell casts: A I N','Bland: prerenal likely','Red cell casts: glomerular']],
  ['Watch the dangers',['Potassium and acidosis','Fluid overload','Uremic symptoms','Dialysis indications']]],
 'Location, sediment, timeline: the three bedside keys',
 ["A practical A K I approach starts with reversible threats: hold nephrotoxic drugs, restore perfusion without flooding the lungs, check for a blocked bladder, and image for obstruction. Review every new drug against the creatinine timeline, because interstitial nephritis and toxic tubular injury hide in medication lists more often than in rare diseases.",
  "Urine sediment then narrows the intrinsic causes quickly. Muddy brown granular casts mean tubular necrosis, white cells and white cell casts suggest interstitial nephritis, red cell casts point to glomerulonephritis, and a bland sediment with concentrated urine supports prerenal physiology. Indices like F E N a refine, but never override, that picture.",
  "Finally, monitor what actually harms patients: potassium, acidosis, fluid overload, and uremic complications such as pericarditis or encephalopathy. Dialysis is indicated when these cannot be controlled medically, not at a magic creatinine number. Recovery, drug dosing, and follow up of kidney function after discharge complete good A K I care."]);

SC.push({title:'Comparison: A K I patterns',steps:[
 "Compare the four patterns side by side. Prerenal kidneys conserve sodium and concentrate urine, with a high B U N ratio and bland sediment. Tubular necrosis wastes sodium, cannot concentrate, and sheds muddy brown casts. The same creatinine rise therefore means opposite tubular behavior, and treatment differs: fluids for one, support for the other.",
 "Interstitial nephritis announces itself through timing and inflammation: a new drug days to weeks earlier, white cells in urine, sometimes fever, rash, and eosinophils. Postrenal injury hides behind obstruction, so bladder scanning and ultrasound belong early, especially with prostate enlargement, pelvic cancer, stones, or a solitary kidney at risk.",
 "Tubular transport disorders form a second family: Fanconi leaks everything proximally, renal tubular acidosis mishandles acid, Bartter and Gitelman waste salt with alkalosis, Liddle retains sodium with hypertension, and nephrogenic diabetes insipidus wastes water. Naming the nephron segment and the solute explains nearly every laboratory pattern in this lesson."],
 html:()=>TABLE('A K I patterns compared',['Pattern','Urine clue','Key move'],
  [['Prerenal','F E N a under one percent','Restore perfusion',0],['Tubular necrosis','Muddy brown casts','Support, stop toxin',0],
   ['Interstitial nephritis','White cells, sterile pyuria','Stop culprit drug',1],['Postrenal','Hydronephrosis on imaging','Relieve obstruction',1],
   ['Fanconi syndrome','Glucose, phosphate lost','Replace, find cause',2],['Nephrogenic D I','Dilute urine despite A D H','Water, thiazide, cause',2]],
  'Segment plus solute explains the pattern')});

SC.push({title:'Summary: kidney injury',steps:[
 "Summarize by location first: prerenal perfusion failure, intrinsic tissue injury, and postrenal obstruction. Then use B U N ratio, F E N a, urine concentration, and sediment to test that first impression. Muddy brown casts, white cell casts, and bland sediment each steer management in a different, concrete direction at the bedside.",
 "Remember the tubular cast of characters: papillary necrosis from sickle cell disease, analgesics, and diabetes; Fanconi proximal leaks; distal, proximal, and type four acidosis separated by potassium and urine p H; Bartter and Gitelman salt wasting; Liddle sodium gain; and lithium causing A D H resistance with polyuria.",
 "Finish with prevention and rescue: fluids and perfusion early, stop nephrotoxins and culprit drugs, relieve obstruction, treat pigment and tumor lysis before casts and crystals form, and dialyze for uncontrolled potassium, acidosis, overload, or uremia. Most tubular injury recovers if the insult stops and complications are controlled."],
 html:()=>TABLE('Kidney injury at a glance',['Piece','Mechanism','Clue'],
  [['Prerenal','Low perfusion, intact tubules','Ratio over twenty',0],['A T N','Ischemic or toxic cell death','Muddy brown casts',0],
   ['A I N','Drug hypersensitivity','Fever, rash, eosinophils',1],['Papillary necrosis','Medullary ischemia','Sickle, analgesic, diabetes',1],
   ['Fanconi / R T A','Proximal or acid defects','Glucose leak, acidosis',2],['Bartter to Liddle','Salt channel defects','Potassium and pressure',2]],
  'Locate, read sediment, remove the cause')});

const Q=[
 {q:"A patient with vomiting and diarrhea has rising creatinine, BUN/creatinine ratio 28, FENa 0.4%, and bland sediment. Best interpretation?",o:["Prerenal physiology with intact tubules","Acute tubular necrosis","Acute interstitial nephritis","Postrenal obstruction","Glomerulonephritis"],a:0,w:"High ratio, low FENa and bland sediment show tubules conserving urea, sodium and water in response to low perfusion."},
 {q:"Muddy brown granular casts are most characteristic of:",o:["Acute tubular necrosis","Prerenal azotemia","Minimal change disease","Postrenal obstruction","Renal vein thrombosis"],a:0,w:"Sloughed necrotic tubular cells and debris form muddy brown granular casts in ATN."},
 {q:"Which drug group is a classic cause of acute interstitial nephritis?",o:["Beta-lactam antibiotics","Loop diuretics only","Statins","Beta blockers","Antihistamines"],a:0,w:"Beta-lactams are classic; NSAIDs and proton pump inhibitors are also frequent causes of AIN."},
 {q:"Fever, rash and eosinophilia after a new drug with sterile pyuria suggests:",o:["Acute interstitial nephritis","Acute tubular necrosis","Papillary necrosis","Fanconi syndrome","Liddle syndrome"],a:0,w:"This is the classic hypersensitivity picture of AIN, though the full triad is often absent."},
 {q:"Papillary necrosis is associated with all of the following EXCEPT:",o:["Minimal change disease","Sickle cell disease","Chronic analgesic overuse","Diabetes with urinary infection","Obstruction with infection"],a:0,w:"Sickle cell disease, analgesics, diabetes and obstruction with infection predispose to papillary necrosis."},
 {q:"Glucosuria with normal blood glucose plus phosphaturia and aminoaciduria indicates:",o:["Fanconi syndrome","Diabetes mellitus","Nephrogenic diabetes insipidus","Type 4 RTA","Bartter syndrome"],a:0,w:"Generalized proximal tubule failure spills glucose, phosphate, amino acids and bicarbonate."},
 {q:"Type 1 (distal) RTA is characterized by:",o:["Urine pH above 5.5 despite acidosis, hypokalemia, stones","Hyperkalemia as the hallmark","Glucosuria with normal blood glucose","Hypertension with suppressed aldosterone","Dilute polyuria resistant to ADH"],a:0,w:"Distal hydrogen secretion fails, so urine stays alkaline; hypokalemia and calcium stones follow."},
 {q:"Hyperkalemia with mild normal anion gap acidosis in diabetes suggests:",o:["Type 4 RTA","Type 1 RTA","Type 2 RTA","Gitelman syndrome","Fanconi syndrome"],a:0,w:"Aldosterone deficiency or resistance impairs potassium and hydrogen secretion, causing type 4 RTA."},
 {q:"Hypokalemic alkalosis, low urine calcium and hypomagnesemia mimicking thiazide effect is:",o:["Gitelman syndrome","Bartter syndrome","Liddle syndrome","Type 4 RTA","Nephrogenic diabetes insipidus"],a:0,w:"Gitelman disables the distal convoluted tubule Na-Cl cotransporter, like a thiazide."},
 {q:"Early hypertension, hypokalemic alkalosis and suppressed renin and aldosterone suggests:",o:["Liddle syndrome","Bartter syndrome","Gitelman syndrome","Primary aldosteronism","Fanconi syndrome"],a:0,w:"Gain of function in the epithelial sodium channel causes Liddle syndrome; amiloride treats it."}
];
const V=[
 {t:"Shock after surgery",s:"A 68-year-old develops prolonged hypotension after bowel surgery. Creatinine triples over three days, urine output falls, FENa is 3.1%, and sediment shows muddy brown granular casts.",q:"Most likely diagnosis?",o:["Ischemic acute tubular necrosis","Prerenal azotemia","Acute interstitial nephritis","Postrenal obstruction","Glomerulonephritis"],a:0,w:["Prolonged ischemia, high FENa and muddy brown casts define ischemic ATN.","Prerenal states show low FENa, concentrated urine and bland sediment, and improve with perfusion.","AIN follows a new drug with sterile pyuria, sometimes fever, rash and eosinophils.","Obstruction would show hydronephrosis and usually bland sediment.","Glomerulonephritis gives dysmorphic red cells and red cell casts."]},
 {t:"New antibiotic, rising creatinine",s:"A 54-year-old started a beta-lactam antibiotic two weeks ago. Creatinine rises, with fever, a truncal rash, blood eosinophilia, and sterile pyuria with white cell casts.",q:"Most likely diagnosis and first step?",o:["Acute interstitial nephritis; stop the drug","ATN; give aminoglycoside","Prerenal; restrict fluids","Papillary necrosis; start analgesics","Fanconi syndrome; replace phosphate"],a:0,w:["Drug timing plus hypersensitivity features and sterile pyuria fit AIN; stopping the culprit is key.","ATN shows muddy brown casts, and aminoglycosides are themselves nephrotoxic.","Prerenal injury has bland sediment and improves with perfusion, not fluid restriction.","Papillary necrosis causes hematuria and colic, linked to sickle cell, analgesics and diabetes.","Fanconi causes proximal solute losses like glucosuria with normal blood glucose."]},
 {t:"Polyuria on lithium",s:"A 47-year-old on lithium for years reports huge urine volumes, nocturia and intense thirst. Urine stays dilute despite desmopressin, and sodium rises when water is withheld.",q:"Most likely diagnosis?",o:["Nephrogenic diabetes insipidus","Central diabetes insipidus","Fanconi syndrome","Bartter syndrome","Type 2 RTA"],a:0,w:["Lithium causes collecting duct resistance to ADH, so desmopressin fails to concentrate urine.","Central DI lacks ADH and responds to desmopressin with concentrated urine.","Fanconi spills glucose, phosphate and amino acids from the proximal tubule.","Bartter wastes salt with hypokalemic alkalosis and high urine calcium.","Type 2 RTA wastes bicarbonate proximally, causing acidosis and hypokalemia."]},
 {t:"Crush injury, dark urine",s:"A worker trapped under rubble has dark tea-colored urine, dipstick strongly positive for blood with few red cells on microscopy, very high creatine kinase, hyperkalemia and rising creatinine.",q:"Mechanism of kidney injury?",o:["Myoglobin cast and oxidative tubular injury","Uric acid crystals from tumor lysis","Drug hypersensitivity in interstitium","Sodium channel gain of function","Proximal bicarbonate wasting"],a:0,w:["Rhabdomyolysis floods tubules with myoglobin, forming obstructing casts and oxidative injury.","Tumor lysis follows chemotherapy with high phosphate and uric acid.","AIN is a drug hypersensitivity reaction with sterile pyuria.","Sodium channel gain causes Liddle hypertension, not pigment injury.","Proximal bicarbonate wasting is type 2 RTA, often with Fanconi features."]}
];
ANIM.lesson({slug:"aki-tubulointerstitial",audio:1,les:["p-aki","p-tubule"],title:"Acute kidney injury and tubular disorders",
 crumb:"Pathology · Kidney and urinary tract",lede:"Sort acute kidney injury into prerenal, intrinsic and postrenal, then read BUN ratio, FENa and sediment to separate tubular necrosis from interstitial nephritis and obstruction. Then tour the tubular disorders: papillary necrosis, Fanconi syndrome, renal tubular acidosis, Bartter, Gitelman and Liddle syndromes, nephrogenic diabetes insipidus, and pigment or tumor lysis injury.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Prerenal</td><td>Low perfusion, intact tubules; BUN/creatinine over 20, FENa under 1%, bland sediment</td></tr>
<tr><td>Postrenal</td><td>Outflow obstruction; hydronephrosis; relieve blockage urgently</td></tr>
<tr><td>Acute tubular necrosis</td><td>Ischemic or toxic; muddy brown granular casts; initiation, maintenance, recovery polyuria</td></tr>
<tr><td>Acute interstitial nephritis</td><td>Beta-lactams, NSAIDs, PPIs; fever, rash, eosinophils often incomplete; sterile pyuria; stop drug</td></tr>
<tr><td>Papillary necrosis</td><td>Sickle cell, analgesics, diabetes with infection; hematuria, colic, sloughed papilla</td></tr>
<tr><td>Fanconi syndrome</td><td>Proximal leak of glucose, phosphate, bicarbonate, amino acids; bone disease</td></tr>
<tr><td>RTA types 1, 2, 4</td><td>Distal: alkaline urine, stones. Proximal: bicarbonate wasting. Type 4: hyperkalemia</td></tr>
<tr><td>Bartter / Gitelman / Liddle</td><td>Loop-like, thiazide-like salt wasting with alkalosis; Liddle sodium gain with hypertension</td></tr>
<tr><td>Nephrogenic diabetes insipidus</td><td>ADH resistance, lithium classic; dilute polyuria, desmopressin fails</td></tr>
<tr><td>Pigment / tumor lysis</td><td>Myoglobin casts; uric acid and phosphate crystals; fluids and electrolyte control</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Location first.</b> Prerenal, intrinsic or postrenal framing directs every test that follows.</div>
<div class="pearl"><b>Sediment speaks.</b> Muddy brown casts mean ATN; white cell casts mean interstitial nephritis; bland means prerenal.</div>
<div class="pearl"><b>Potassium separates RTA.</b> Types 1 and 2 waste potassium; type 4 retains it.</div></div>`,quiz:Q,cases:V});
