/* Animated lesson: Chronic kidney disease, stones and urinary tumors (MedPath Pathology). Original content. */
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

S('CKD definition','Chronic kidney disease: slow, lasting loss',
 [['What C K D means',['Damage over 3 months','Filtration keeps falling','Often silent early','Found by blood tests']],
  ['Common causes',['Diabetes first','High blood pressure','Glomerular disease','Obstruction, cysts']],
  ['Kidneys shrink',['Scarred, granular','Small shrunken kidneys','Thin cortex','Except diabetes, amyloid']]],
 'C K D is months of damage, not a sudden injury',
 ["Chronic kidney disease, or C K D, means kidney damage or reduced filtration lasting more than three months. Early disease is often silent, so creatinine, estimated filtration rate, and urine albumin testing matter. Diabetes and hypertension cause most cases, while glomerular disease, obstruction, cysts, and repeated infection also scar nephrons gradually over years.",
  "As nephrons are lost, remaining units hyperfilter and work harder, which can raise albumin leakage and speed further scarring. Blood pressure rises, fluid balance worsens, and waste clearance falls. This explains why controlling pressure, glucose, proteinuria, salt intake, and nephrotoxic drugs can slow progression even when lost nephrons cannot be restored.",
  "On imaging and pathology, advanced C K D usually shows small shrunken kidneys with thin cortex and granular scarring from chronic glomerular, vascular, and tubulointerstitial injury. Important exceptions keep normal or large kidneys, including diabetes early, amyloidosis, polycystic disease, and obstruction, so kidney size alone never proves the exact cause."]);

S('CKD anemia and uremia','Anemia and uremia: lost kidney jobs',
 [['Anemia in C K D',['Less erythropoietin','Normocytic anemia','Fatigue, pallor','Iron may also be low']],
  ['Uremia builds up',['Waste toxins retained','Nausea, itching','Confusion, pericarditis','Platelets work poorly']],
  ['Other lost jobs',['Vitamin D activation falls','Acid excretion falls','Potassium excretion falls','Salt and water retained']]],
 'The kidney filters, makes hormones, and balances chemistry',
 ["Healthy peritubular cells make erythropoietin, the hormone that tells bone marrow to produce red blood cells. In C K D, scarred kidneys make too little erythropoietin, causing a normocytic anemia with fatigue, pallor, and breathlessness on exertion. Iron deficiency, inflammation, and blood loss can add to it, so they still need checking.",
  "Uremia is the clinical syndrome from retained waste products and toxins when filtration becomes severely reduced. Patients may develop nausea, poor appetite, itching, restless legs, confusion, seizures, pericarditis, and bleeding from platelet dysfunction. Uremia is therefore much more than a high urea number; it reflects failure of many kidney functions together.",
  "The kidney also activates vitamin D, excretes acid and potassium, and regulates salt and water. Losing these jobs explains bone disease, metabolic acidosis, hyperkalemia, edema, and hypertension in advanced C K D. When you see this cluster, think beyond filtration and ask which endocrine and chemical functions have also failed."]);

S('Mineral bone disorder','Mineral and bone disorder in C K D',
 [['Phosphate retained',['Filtration falls','Phosphate rises','Calcium tends to fall','Vitamin D falls']],
  ['Parathyroid responds',['Secondary hyperparathyroidism','P T H rises strongly','Bone resorption rises','Calcium pulled from bone']],
  ['Bone and vessels',['Bone pain, fractures','Osteitis fibrosa cystica','Vascular calcification','Itching, calcific deposits']]],
 'High phosphate and low vitamin D drive high P T H',
 ["Mineral and bone disorder begins when failing kidneys retain phosphate and cannot activate enough vitamin D. Intestinal calcium absorption falls, blood calcium tends to drop, and phosphate rises. The parathyroid glands sense this pattern and secrete more parathyroid hormone, or P T H, trying to defend blood calcium levels.",
  "That compensatory rise is secondary hyperparathyroidism, secondary because the parathyroid glands are responding to kidney failure rather than starting the problem. Persistently high P T H pulls calcium and phosphate from bone, weakening it and causing bone pain, fractures, deformity, and the high turnover lesion called osteitis fibrosa cystica.",
  "The danger is not bone alone. Excess calcium and phosphate can deposit in blood vessels and soft tissues, stiffening arteries and increasing cardiovascular risk, which is a major killer in C K D. So the classic laboratory pattern is high phosphate, low or normal calcium, low active vitamin D, and high P T H."]);

S('CKD chemistry and casts','Hyperkalemia, acidosis, and waxy casts',
 [['Hyperkalemia risk',['Potassium excretion falls','Peaked T waves','Wide Q R S, arrest','Worse with acidosis']],
  ['Metabolic acidosis',['Acid cannot be excreted','Bicarbonate falls','Muscle and bone loss','Breathing compensates']],
  ['Urine clues',['Broad waxy casts','Dilated stagnant tubules','Low specific gravity','Proteinuria varies']]],
 'Broad waxy casts point to chronic, stagnant tubules',
 ["Hyperkalemia develops when failing kidneys cannot excrete the daily potassium load, especially with acidosis, tissue breakdown, or drugs blocking the renin angiotensin system. High potassium destabilizes cardiac membranes, producing peaked T waves, widened Q R S complexes, and potentially fatal arrhythmia. That is why potassium is checked urgently in advanced kidney failure.",
  "Metabolic acidosis follows because kidneys cannot excrete hydrogen ions or regenerate bicarbonate normally. Blood bicarbonate falls, breathing deepens to blow off carbon dioxide, and chronic acid buffering leaches bone and breaks down muscle. Acidosis also shifts potassium out of cells, worsening hyperkalemia and making both abnormalities more dangerous together.",
  "In urine sediment, broad waxy casts form in dilated, stagnant tubules where flow is very slow, a setting typical of chronic kidney disease. Their broad width reflects the enlarged tubule, and their waxy, refractile look signals long standing stasis. They differ from red cell casts of glomerular bleeding and white cell casts of infection."]);

S('Calcium stones','Kidney stones: calcium stones lead',
 [['Stone pain pattern',['Flank pain to groin','Colicky, restless patient','Blood in urine','Nausea and vomiting']],
  ['Calcium oxalate',['Most common stone','Envelope crystals','High urine calcium','Hyperoxaluria also risks']],
  ['Calcium phosphate',['Alkaline urine favors','High urine p H','Hyperparathyroidism link','Renal tubular acidosis']]],
 'Calcium oxalate is commonest; check urine chemistry',
 ["Kidney stones form when urine becomes supersaturated with crystal forming salts, especially with low urine volume and dehydration. A stone moving into the ureter causes severe colicky flank pain radiating to the groin, restlessness, nausea, and blood in urine. The patient often cannot find a comfortable position, unlike peritonitis where stillness helps.",
  "Calcium oxalate is the most common stone type, linked to high urine calcium, high oxalate absorption, low citrate, and concentrated urine. Crystals can look like envelopes under the microscope, and stones are usually visible on imaging. Hyperparathyroidism, excess vitamin D, sarcoidosis, and bowel disease raising oxalate absorption are important underlying causes.",
  "Calcium phosphate stones form more readily in alkaline urine, so high urine p H is a clue. Distal renal tubular acidosis and primary hyperparathyroidism can create that setting, along with high urine calcium. Identifying stone composition matters because prevention differs: fluids for all, but alkali, thiazides, or treating parathyroidism only for selected patients."]);

SC.push(CHECK(1,[
 ['Anemia mechanism in C K D?','Low erythropoietin',"Checkpoint one. Pause and answer. First: why does chronic kidney disease cause anemia? The answer: scarred kidneys produce too little erythropoietin, so bone marrow makes fewer red cells. Iron deficiency can coexist, but loss of this hormone is the classic mechanism examiners want you to name first."],
 ['Bone pattern in C K D?','High P T H, high phosphate',"Second: what laboratory pattern drives mineral and bone disorder in C K D? The answer: phosphate is retained, active vitamin D and calcium fall, and parathyroid hormone rises secondarily. That high P T H then resorbs bone, weakens the skeleton, and promotes vascular calcification and cardiovascular risk over time."],
 ['Most common stone type?','Calcium oxalate',"Third: which kidney stone is most common, and what crystal shape is classic? The answer: calcium oxalate, with envelope shaped crystals. Remember concentrated urine, high urine calcium, and excess oxalate absorption all raise risk, while citrate normally protects by binding calcium in solution and preventing crystal growth and aggregation in urine."]]));

S('Other stone types','Struvite, uric acid, and cystine stones',
 [['Struvite staghorn',['Urease organisms split urea','Proteus classic culprit','Alkaline urine forms','Staghorn fills pelvis']],
  ['Uric acid stones',['Acidic urine favors','Gout, high cell turnover','Radiolucent on X ray','Visible on C T scan']],
  ['Cystine stones',['Inherited transport defect','Hexagonal crystals','Young, recurrent stones','Poorly soluble cystine']]],
 'Stone type reveals infection, p H, or genes',
 ["Struvite stones are magnesium ammonium phosphate stones formed when urease producing organisms, classically Proteus, split urea into ammonia and make urine alkaline. They can grow rapidly into staghorn calculi that fill the renal pelvis and calyces, acting as a persistent source of infection and obstruction. Complete stone removal plus antibiotics is often required.",
  "Uric acid stones form in persistently acidic urine, especially with gout, high purine intake, dehydration, or rapid cell turnover from chemotherapy. They are radiolucent on plain X ray because they lack enough calcium density, yet they are visible on C T. Raising urine p H with alkali can dissolve them, unlike most other stones.",
  "Cystine stones come from an inherited defect in renal tubular reabsorption of cystine and related amino acids. Excess cystine precipitates because it is poorly soluble, forming recurrent stones from youth. Hexagonal crystals in urine are the memorable clue. Prevention needs very high fluid intake and urine alkalinization, sometimes with cystine binding drugs."]);

S('Obstruction hydronephrosis','Obstruction and hydronephrosis',
 [['Blockage causes',['Stone in ureter','Prostate enlargement','Tumor compressing','Stricture or clot']],
  ['Pressure backs up',['Pelvis and calyces dilate','Hydronephrosis develops','Tubules atrophy','Filtration falls']],
  ['Why urgent',['Infection behind blockage','Sepsis can follow fast','Single kidney at risk','Relieve blockage promptly']]],
 'Dilated collecting system means pressure upstream',
 ["Urinary obstruction can occur anywhere from renal pelvis to urethra, caused by stones, prostate enlargement, tumors, strictures, blood clots, or external compression. The level matters: a ureteric stone blocks one kidney, while bladder outlet obstruction from an enlarged prostate backs pressure up to both kidneys and can cause renal failure.",
  "Hydronephrosis is dilation of the renal pelvis and calyces from backed up urine under pressure. Continued pressure flattens papillae, thins cortex, injures tubules, and reduces filtration; early relief may recover function, but prolonged obstruction causes irreversible atrophy and fibrosis. A dilated system therefore asks urgently where and why flow is blocked.",
  "Obstruction plus infection is an emergency because infected urine cannot drain, pressure forces bacteria into blood, and sepsis can develop quickly. Fever with flank pain and a blocked kidney needs urgent antibiotics and decompression by stent or nephrostomy. Anuria, a single kidney, or rising creatinine also makes obstruction especially dangerous."]);

S('Pyelonephritis','Pyelonephritis: infection reaches kidney',
 [['Ascending route',['Bladder infection first','Bacteria climb ureters','E coli most common','Vesicoureteric reflux risks']],
  ['Acute picture',['Fever, flank pain','Burning urination','White cell casts','Neutrophils in interstitium']],
  ['Chronic scarring',['Repeated infection, reflux','Thyroidization of tubules','Coarse cortical scars','Blunted calyces']]],
 'White cell casts mean kidney, not just bladder',
 ["Pyelonephritis is bacterial infection of renal pelvis and parenchyma, most often by ascending spread from bladder infection up the ureters. Escherichia coli dominates because its adhesins help it colonize urinary epithelium. Pregnancy, obstruction, stones, catheters, diabetes, and vesicoureteric reflux all make ascent easier and infection more likely to reach kidney tissue.",
  "Acute pyelonephritis causes fever, flank pain, nausea, burning urination, and urinary frequency, distinguishing it from simple cystitis. White cell casts in urine are a powerful clue because casts form inside tubules, proving inflammation is within kidney rather than only bladder. Histology shows neutrophils filling tubules and interstitium, sometimes with microabscesses.",
  "Chronic pyelonephritis follows repeated infection, reflux, or obstruction and leaves coarse cortical scars over blunted calyces. Scarred tubules become dilated and filled with eosinophilic casts resembling thyroid follicles, called thyroidization. Over years this tubulointerstitial scarring can reduce filtration, raise blood pressure, and contribute to chronic kidney disease."]);

S('RCC clear cell','Renal cell carcinoma: clear cell type',
 [['Clear cell R C C',['Most common renal cancer','Proximal tubule origin','Clear cytoplasm, lipid','Rich delicate vessels']],
  ['V H L gene loss',['V H L normally degrades','Hypoxia factor builds up','V E G F drives vessels','Sporadic or inherited']],
  ['Inherited clue',['Von Hippel Lindau','Bilateral, younger tumors','Retinal, brain lesions','Pheochromocytoma risk']]],
 'Clear cells plus V H L loss drive angiogenesis',
 ["Renal cell carcinoma is the main malignant tumor of adult kidney cortex, and clear cell type is the most common subtype. Tumor cells look clear because lipid and glycogen wash out during processing, arranged in nests separated by delicate, branching blood vessels. It arises from proximal tubular epithelium and often forms a yellow, hemorrhagic mass.",
  "Clear cell tumors characteristically lose the V H L tumor suppressor gene. Normal V H L protein helps destroy hypoxia inducible factor when oxygen is plentiful; without it, that factor accumulates and switches on growth signals such as vascular endothelial growth factor. The result is a highly vascular tumor that behaves as if starved of oxygen.",
  "Inherited von Hippel Lindau disease carries a germline V H L mutation, so patients develop clear cell renal cancers younger and often in both kidneys. They also risk retinal and central nervous system hemangioblastomas and pheochromocytoma. Sporadic clear cell cancer usually needs acquired loss of both V H L copies in one renal cell."]);

S('RCC presentation','R C C presentation and spread',
 [['Classic triad, late',['Hematuria','Flank pain','Palpable mass','Often found incidentally']],
  ['Paraneoplastic effects',['Erythropoietin: polycythemia','P T H related protein','High calcium results','Fever, weight loss']],
  ['Vein invasion',['Renal vein invasion','Inferior vena cava','Tumor thrombus extends','Lung metastases common']]],
 'Renal vein tumor thrombus is a signature move',
 ["The classic triad of renal cell carcinoma is hematuria, flank pain, and a palpable abdominal mass, but it is late and uncommon today. Many tumors are found incidentally on imaging done for other reasons. Smoking, obesity, hypertension, chronic kidney disease, and acquired cystic disease increase risk, and men are affected more often than women.",
  "Paraneoplastic syndromes reflect hormones made by tumor tissue. Excess erythropoietin can cause secondary polycythemia, the opposite of anemia in kidney failure, while P T H related protein raises blood calcium by mimicking parathyroid hormone. Fever, weight loss, high sedimentation rate, and liver dysfunction without metastases can also accompany this cancer.",
  "Renal cell carcinoma has a striking tendency to invade the renal vein and grow as tumor thrombus into the inferior vena cava, sometimes toward the heart. Blood borne spread favors lungs, bone, liver, and brain. Imaging must therefore assess vein involvement carefully because it changes surgery, even when the primary tumor looks localized."]);

SC.push(CHECK(2,[
 ['Staghorn stone organism clue?','Urease producers, Proteus',"Checkpoint two. Pause and answer. First: a staghorn stone with alkaline urine suggests which organisms? The answer: urease producers such as Proteus, which split urea into ammonia, alkalinize urine, and build struvite stones. These stones shelter bacteria, so drainage, removal, and antibiotics may all be needed."],
 ['White cell casts mean?','Kidney inflammation',"Second: what do white cell casts tell you in a febrile patient with flank pain? The answer: inflammation is inside renal tubules, supporting pyelonephritis rather than bladder infection alone. Casts take the shape of tubules, so their contents localize disease to the kidney itself rather than the lower urinary tract."],
 ['Clear cell R C C gene?','V H L loss',"Third: which tumor suppressor loss drives clear cell renal cell carcinoma? The answer: V H L. Losing it stabilizes hypoxia inducible factor, increases vascular growth signals, and creates a richly vascular clear cell tumor, inherited in von Hippel Lindau disease or acquired sporadically in a single renal tubular cell over time."]]));

S('Wilms tumor','Wilms tumor: childhood kidney cancer',
 [['Childhood mass',['Age two to five years','Large abdominal mass','Often smooth, unilateral','Hematuria less common']],
  ['W T 1 gene',['W T 1 on chromosome 11','Kidney development gene','Loss blocks maturation','Blastemal tumor remains']],
  ['Syndrome links',['W A G R syndrome','Wilms, aniridia','Genital anomalies','Retardation, now disability']]],
 'W T 1 loss leaves embryonic kidney tissue growing',
 ["Wilms tumor, also called nephroblastoma, is the most common primary renal malignancy of childhood, typically presenting between ages two and five. A parent or clinician finds a large, smooth abdominal mass, sometimes with pain, fever, hypertension, or blood in urine. The mass usually does not cross the midline, helping separate it from neuroblastoma.",
  "The W T 1 gene on chromosome eleven normally guides kidney and gonadal development and helps embryonic cells mature. Losing its function leaves primitive blastemal tissue that keeps proliferating instead of forming mature nephrons. Histology can show blastema, epithelial tubules, and stroma together, reflecting a tumor stuck in fetal kidney development.",
  "W A G R syndrome links Wilms tumor with aniridia, genitourinary anomalies, and intellectual disability from a chromosome eleven deletion involving W T 1 and nearby genes. Denys Drash and Beckwith Wiedemann syndromes also raise risk through related developmental pathways. Recognizing these patterns prompts surveillance imaging in at risk children before symptoms appear."]);

S('Bladder cancers','Bladder cancer: transitional vs squamous',
 [['Transitional cell type',['Urothelial carcinoma','Most bladder cancers','Painless hematuria','Smoking major risk']],
  ['Chemical exposures',['Aniline dyes historically','Aromatic amines at work','Rubber, leather, paint','Cyclophosphamide also']],
  ['Squamous cell type',['Chronic irritation','Schistosoma haematobium','Bladder stones, catheters','Keratinizing squamous cells']]],
 'Painless hematuria in a smoker: think urothelium',
 ["Transitional cell carcinoma, now usually called urothelial carcinoma, accounts for most bladder cancers and arises from the lining that stretches with urine. Its classic presentation is painless gross hematuria, sometimes with frequency or urgency, in an older adult. Smoking is the strongest risk factor because carcinogens are concentrated and stored in urine.",
  "Occupational exposure to aniline dyes and other aromatic amines in dye, rubber, leather, and paint work historically caused many urothelial cancers after long latency. Cyclophosphamide, chronic analgesic abuse, and pelvic radiation also increase risk. Because the whole urothelium is exposed, tumors can be multifocal and recur in bladder, ureters, or renal pelvis.",
  "Squamous cell carcinoma of bladder is less common overall but dominates where Schistosoma haematobium infection is endemic. Chronic egg deposition, inflammation, stones, long term catheters, and repeated irritation drive squamous metaplasia and then malignant change. So painless hematuria suggests urothelial cancer first, while schistosomiasis points strongly toward squamous cell carcinoma."]);

SC.push({title:'Comparison: stones and tumors',steps:["Use this table to separate stones by chemistry and setting. Calcium oxalate is commonest and radiopaque, calcium phosphate favors alkaline urine, and struvite staghorn stones signal urease infection. The pattern of urine p H, imaging visibility, and crystal shape often reveals composition before laboratory stone analysis returns.",
"Next compare uric acid and cystine stones. Uric acid stones hide on plain X ray, form in acidic urine, and can dissolve with alkalinization. Cystine stones begin young from inherited transport failure and show hexagonal crystals. Both recur often, so prevention must target the specific urine abnormality, not fluids alone.",
"Finally anchor tumor clues beside stone clues. Clear cell renal cancer links V H L loss, vein invasion, and paraneoplastic hormones; Wilms tumor links childhood mass and W T 1; bladder urothelial cancer links smoking and painless hematuria; squamous bladder cancer links schistosomiasis and chronic irritation."],
 html:()=>TABLE('Stones and tumors compared',['Piece','Mechanism','Clue'],
  [['Calcium oxalate','High calcium or oxalate','Envelope crystals',0],['Struvite staghorn','Urease infection, alkaline','Proteus, fills pelvis',0],
   ['Uric acid stone','Acidic urine, gout','Radiolucent on X ray',1],['Cystine stone','Inherited transport defect','Hexagonal crystals',1],
   ['Clear cell R C C','V H L loss, vessels','Renal vein thrombus',2],['Bladder S C C','Schistosoma irritation','Squamous, endemic area',2]],
  'Chemistry and exposure name the lesion')});
SC.push({title:'Summary: kidney and urinary tract',steps:["Summarize chronic kidney disease as lost filtration plus lost hormone and chemistry control. Anemia follows erythropoietin loss, mineral and bone disorder follows phosphate retention with secondary hyperparathyroidism, and uremia, hyperkalemia, and acidosis mark advancing failure. Small shrunken kidneys and broad waxy casts reinforce chronicity rather than sudden injury.",
"Then organize stones, obstruction, and infection together. Stone composition predicts urine p H, crystals, and imaging, while obstruction causes hydronephrosis and makes infection dangerous. Ascending pyelonephritis gives fever, flank pain, and white cell casts, and chronic scarring shows thyroidization with blunted calyces over coarse cortical scars.",
"Finish with tumors by age, gene, and exposure. Clear cell renal carcinoma means V H L, vascular growth, vein invasion, and paraneoplastic effects. Wilms tumor means childhood mass and W T 1. Bladder cancer means painless hematuria, smoking and aniline dyes for urothelial type, and Schistosoma haematobium for squamous type."],
 html:()=>TABLE('Kidney and urinary tract at a glance',['Piece','Mechanism','Clue'],
  [['C K D anemia','Erythropoietin loss','Normocytic anemia',0],['Bone disorder','Phosphate up, P T H up','Osteitis fibrosa',0],
   ['Hydronephrosis','Pressure backs up','Dilated calyces',1],['Pyelonephritis','Ascending E coli','White cell casts',1],
   ['Wilms tumor','W T 1 loss, childhood','Abdominal mass',2],['Urothelial cancer','Smoking, aniline dyes','Painless hematuria',2]],
  'Mechanism plus clue solves the vignette')});

const Q=[
 {q:"A patient with advanced chronic kidney disease has normocytic anemia. What is the main mechanism?",o:["Reduced erythropoietin production by scarred kidneys","Excess erythropoietin causing marrow exhaustion","Autoimmune destruction of red cells in spleen","Vitamin B12 malabsorption from ileal disease","Acute blood loss into the urinary tract"],a:0,w:"Scarred kidneys make too little erythropoietin, so marrow red cell production falls and normocytic anemia develops."},
 {q:"Which laboratory pattern best fits mineral and bone disorder of chronic kidney disease?",o:["High phosphate, low active vitamin D, high parathyroid hormone","Low phosphate, high calcium, low parathyroid hormone","High calcium, high vitamin D, low phosphate","Low parathyroid hormone with severe hypercalcemia","Normal phosphate with isolated low magnesium"],a:0,w:"Phosphate retention and reduced vitamin D activation drive secondary hyperparathyroidism with high parathyroid hormone."},
 {q:"Broad waxy casts in urine sediment most strongly suggest what?",o:["Chronic kidney disease with dilated stagnant tubules","Acute glomerular bleeding with red cell casts","Bladder infection without kidney involvement","Rapidly progressive glomerulonephritis with crescents","Normal concentrated urine after exercise"],a:0,w:"Broad waxy casts form in dilated tubules with very slow flow, typical of chronic kidney disease."},
 {q:"What is the most common kidney stone type?",o:["Calcium oxalate","Struvite","Uric acid","Cystine","Calcium phosphate"],a:0,w:"Calcium oxalate is the most common stone, associated with hypercalciuria, hyperoxaluria, low citrate, and concentrated urine."},
 {q:"A staghorn calculus with alkaline urine and recurrent Proteus infection is most likely composed of what?",o:["Struvite, magnesium ammonium phosphate","Uric acid","Cystine","Calcium oxalate","Cholesterol"],a:0,w:"Urease organisms split urea, alkalinize urine, and promote struvite staghorn stones."},
 {q:"Which stone is radiolucent on plain abdominal X ray but visible on computed tomography?",o:["Uric acid stone","Calcium oxalate stone","Struvite stone","Cystine stone with heavy calcification","Calcium phosphate stone"],a:0,w:"Uric acid stones lack calcium density, so they are radiolucent on plain film yet seen on computed tomography."},
 {q:"Fever, flank pain, dysuria, and white cell casts most strongly support which diagnosis?",o:["Acute pyelonephritis","Simple cystitis only","Urethritis without kidney disease","Nephrotic syndrome","Renal artery stenosis"],a:0,w:"White cell casts form in renal tubules, localizing inflammation to kidney in acute pyelonephritis."},
 {q:"Clear cell renal cell carcinoma is most closely linked to loss of which gene?",o:["VHL tumor suppressor gene","WT1 gene","APC gene","BRCA1 gene","NF1 gene"],a:0,w:"VHL loss stabilizes hypoxia inducible factor and drives vascular growth in clear cell renal cell carcinoma."},
 {q:"A three year old child has a large smooth abdominal mass and aniridia. Which gene is implicated?",o:["WT1","VHL","RB1","TP53 only","MEN1"],a:0,w:"Wilms tumor with aniridia suggests WAGR syndrome from chromosome 11 deletion involving WT1."},
 {q:"Squamous cell carcinoma of the bladder is most strongly associated with which exposure?",o:["Schistosoma haematobium chronic infection","Aniline dye exposure alone","High dietary calcium","Vesicoureteric reflux in infancy","Erythropoietin excess"],a:0,w:"Chronic Schistosoma haematobium irritation drives squamous metaplasia and squamous cell carcinoma of bladder."}
];
const V=[
 {t:"Fatigue in kidney failure",s:"A 68 year old with diabetes, small shrunken kidneys, high creatinine, high phosphate, high parathyroid hormone, and normocytic anemia reports fatigue and bone pain.",q:"Which pairing best explains anemia and bone pain?",o:["Low erythropoietin and secondary hyperparathyroidism","High erythropoietin and primary hyperparathyroidism","Iron overload and osteomalacia from excess vitamin D","Autoimmune hemolysis and Paget disease","B12 deficiency and hypoparathyroidism"],a:0,
  w:["Correct: erythropoietin loss causes anemia, while phosphate retention drives secondary hyperparathyroidism and bone resorption.","Wrong: erythropoietin is reduced in kidney failure, and parathyroid hormone rises secondarily, not primarily.","Wrong: active vitamin D is low, not excess, and iron overload does not explain this pattern.","Wrong: no hemolysis clues are given, and bone disease here follows mineral disorder of kidney failure.","Wrong: parathyroid hormone is high in this setting, and B12 deficiency would be macrocytic."]},
 {t:"Staghorn stone and infection",s:"A woman has recurrent urinary infections with Proteus, alkaline urine, flank discomfort, and imaging showing a stone filling the renal pelvis and calyces.",q:"What stone type and mechanism fit best?",o:["Struvite from urease splitting urea","Uric acid from acidic urine","Cystine from inherited transport defect","Calcium oxalate from hyperoxaluria","Cholesterol from gallbladder disease"],a:0,
  w:["Correct: Proteus urease alkalinizes urine and forms struvite staghorn calculi that shelter bacteria.","Wrong: uric acid stones form in acidic urine and are radiolucent, not staghorn infection stones.","Wrong: cystine stones show hexagonal crystals and begin young from transport failure.","Wrong: calcium oxalate is common but does not explain Proteus, alkaline urine, and staghorn shape.","Wrong: cholesterol stones are gallstones, not urinary staghorn calculi."]},
 {t:"Mass, hematuria, high calcium",s:"A 60 year old smoker has painless hematuria, flank pain, weight loss, high hemoglobin, high calcium, and a vascular renal mass extending into the renal vein.",q:"Which tumor and paraneoplastic pattern fit best?",o:["Clear cell renal cell carcinoma with erythropoietin and PTHrP effects","Wilms tumor with WT1 loss in childhood","Urothelial bladder cancer with schistosomiasis","Squamous bladder cancer from aniline dyes","Benign oncocytoma with vein invasion"],a:0,
  w:["Correct: clear cell renal carcinoma invades renal vein and can secrete erythropoietin and PTH related protein.","Wrong: Wilms tumor affects young children and presents as abdominal mass, not this adult vein invasion pattern.","Wrong: bladder urothelial cancer causes hematuria but not a renal mass with renal vein thrombus.","Wrong: squamous bladder cancer links to schistosomiasis or chronic irritation, not renal vein tumor thrombus.","Wrong: oncocytoma is benign and does not show malignant vein invasion or this paraneoplastic pattern."]},
 {t:"Painless blood in urine",s:"A 65 year old former dye factory worker who smokes heavily notices painless gross hematuria without fever or flank pain. Cystoscopy shows a papillary bladder mass.",q:"What is the most likely diagnosis?",o:["Urothelial transitional cell carcinoma of bladder","Squamous cell carcinoma from Schistosoma haematobium","Acute pyelonephritis with white cell casts","Calcium phosphate stone in alkaline urine","Wilms tumor of kidney"],a:0,
  w:["Correct: smoking and aniline dye aromatic amines cause urothelial carcinoma presenting with painless hematuria.","Wrong: squamous bladder cancer is linked to schistosomiasis and chronic irritation, not dye exposure.","Wrong: pyelonephritis causes fever and flank pain, not a papillary bladder mass.","Wrong: stones cause colicky pain and do not form papillary bladder tumors.","Wrong: Wilms tumor is a childhood kidney tumor, not an adult bladder mass."]}
];
ANIM.lesson({slug:"ckd-stones-renal-tumors-bladder",audio:1,les:["p-ckd","p-stones","p-renalca","p-uro"],title:"Chronic kidney disease, stones and urinary tumors",
 crumb:"Pathology · Kidney and urinary tract",lede:"Chronic kidney disease removes filtration, hormone production, and chemical balance, causing anemia, bone disorder, uremia, hyperkalemia, and acidosis. Stones, obstruction, and ascending infection then injure the tract, while clear cell renal carcinoma, Wilms tumor, and bladder cancers are separated by gene, age, exposure, and presentation.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Chronic kidney disease</td><td>Damage over three months; small shrunken kidneys and broad waxy casts signal chronicity</td></tr>
<tr><td>Anemia and uremia</td><td>Erythropoietin loss causes normocytic anemia; retained toxins cause nausea, itching, confusion, pericarditis</td></tr>
<tr><td>Mineral bone disorder</td><td>High phosphate, low active vitamin D, secondary hyperparathyroidism, bone resorption, vascular calcification</td></tr>
<tr><td>Calcium stones</td><td>Calcium oxalate commonest with envelope crystals; calcium phosphate favors alkaline urine</td></tr>
<tr><td>Other stones</td><td>Struvite staghorn with urease organisms; uric acid radiolucent; cystine hexagonal crystals</td></tr>
<tr><td>Obstruction</td><td>Hydronephrosis from backed up pressure; infected obstruction is an emergency needing drainage</td></tr>
<tr><td>Pyelonephritis</td><td>Ascending E coli infection, fever, flank pain, white cell casts; chronic thyroidization and scars</td></tr>
<tr><td>Clear cell renal carcinoma</td><td>VHL loss, hematuria flank pain mass, erythropoietin or PTHrP effects, renal vein invasion</td></tr>
<tr><td>Wilms tumor</td><td>Childhood abdominal mass, WT1 loss, WAGR syndrome with aniridia and genital anomalies</td></tr>
<tr><td>Bladder cancers</td><td>Urothelial from smoking and aniline dyes; squamous from Schistosoma haematobium chronic irritation</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Casts localize.</b> Broad waxy means chronic stagnant tubules; white cell means kidney infection; red cell means glomerular bleeding.</div>
<div class="pearl"><b>Stone chemistry is diagnosis.</b> Alkaline staghorn means urease infection, radiolucent means uric acid, hexagonal means cystine.</div>
<div class="pearl"><b>Tumors by clue.</b> VHL and vein thrombus for clear cell, WT1 childhood mass for Wilms, painless hematuria for bladder urothelium.</div></div>`,quiz:Q,cases:V});
