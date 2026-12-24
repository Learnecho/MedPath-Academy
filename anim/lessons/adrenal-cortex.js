/* Animated lesson: Adrenal cortex (MedPath Pathology). Original content. */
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

S('Three zones, three jobs','The cortex makes three hormone families',
 [['Glomerulosa: salt',['Outermost thin zone','Makes aldosterone','Controlled by renin','And potassium levels']],
  ['Fasciculata: stress',['Thick middle zone','Makes cortisol','Controlled by ACTH','Daily rhythm matters']],
  ['Reticularis: androgens',['Innermost zone','Makes DHEA and more','ACTH also drives it','Puberty and hair clues']]],
 'Zone tells you which hormone to suspect first',
 ["The adrenal cortex is layered, and each layer answers to a different controller. The outer glomerulosa makes aldosterone for salt and potassium balance, mainly under renin control. The middle fasciculata makes cortisol under pituitary A C T H, and the inner reticularis makes weak androgens such as D H E A.",
  "This anatomy explains disease patterns before any laboratory test returns. Too much aldosterone causes hypertension with potassium loss, while too much cortisol reshapes fat, skin, bone, and glucose. Androgen excess causes virilization or early puberty signs. Ask first which hormone family is behaving badly, then ask why.",
  "Feedback keeps the system honest in health. Cortisol suppresses hypothalamic C R H and pituitary A C T H, aldosterone suppresses renin, and potassium directly stimulates aldosterone. When feedback fails, paired hormone measurements reveal the level of the problem, much like checking both a thermostat and a furnace."]);

S('Cushing syndrome picture','Cortisol excess writes on the whole body',
 [['Fat and face',['Central weight gain','Round moon face','Fat pad on neck','Thin arms and legs']],
  ['Skin and muscle',['Purple wide striae','Easy bruising, thin skin','Proximal muscle weakness','Slow wound healing']],
  ['Metabolic harm',['High blood pressure','High blood sugar','Bone loss, fractures','Infection risk rises']]],
 'Exogenous steroids are the commonest cause overall',
 ["Cushing syndrome means prolonged cortisol excess from any cause, including prescribed glucocorticoid medicines, which are the commonest source overall. Cortisol promotes central fat storage while breaking down muscle and skin collagen. The result is a round face, trunk obesity, thin limbs, purple striae, bruising, and proximal weakness climbing stairs.",
  "Cortisol also raises glucose production, antagonizes insulin, retains sodium at high levels, and suppresses immunity and bone formation. Patients develop hypertension, diabetes, osteoporosis, mood change, and infections. In children, weight gain with slowed height growth is especially concerning because cortisol directly restrains linear growth over time.",
  "Not every person with obesity or hypertension has Cushing syndrome, so discriminating signs matter most. Wide purple striae, easy bruising, proximal weakness, and unexplained osteoporosis point strongly toward cortisol excess. Simple obesity usually lacks those catabolic features, because ordinary fat gain does not dissolve muscle and skin."]);

S('Pituitary Cushing disease','ACTH-dependent: the pituitary drives both glands',
 [['Source',['Pituitary corticotroph tumor','Usually a microadenoma','ACTH inappropriately high','Both adrenals enlarged']],
  ['Tempo',['Slow, over years','Classic Cushing features','Women more often','Androgens mildly raised']],
  ['Name carefully',['Disease means pituitary','Syndrome means any cause','Most endogenous cases','Surgery can cure many']]],
 'Cushing disease is pituitary; syndrome is broader',
 ["When endogenous Cushing syndrome is A C T H dependent, the pituitary is the usual culprit and the condition is called Cushing disease. A small corticotroph adenoma secretes A C T H despite high cortisol, so both adrenal glands enlarge and produce excess cortisol and some androgen. Feedback is blunted, not absent.",
  "The tempo is typically slow, allowing classic fat redistribution, striae, weakness, hypertension, and glucose intolerance to accumulate over years. A C T H is normal or raised rather than suppressed, which immediately separates pituitary and ectopic sources from a primary adrenal tumor. That single paired result narrows the search greatly.",
  "Treatment aims at the pituitary source, usually transsphenoidal surgery by an experienced team, with medicines or radiation for persistent disease. Removing cortisol excess improves blood pressure, glucose, bone, and infection risk, although recovery takes months. The opposite gland tissue may need temporary steroid cover after successful surgery."]);

S('Ectopic ACTH syndrome','Ectopic ACTH: a tumor hijacks the axis',
 [['Sources',['Small cell lung cancer','Carcinoid tumors','Pancreatic neuroendocrine','Thymic tumors']],
  ['Fast and severe',['Rapid weakness, edema','Very high cortisol','Low potassium, alkalosis','Hyperpigmentation possible']],
  ['Why different',['Huge ACTH output','Mineralocorticoid effect','Little time for striae','Cancer signs may show']]],
 'Rapid severe Cushing with hypokalemia: think ectopic',
 ["Some nonpituitary tumors secrete A C T H or rarely C R H, driving the adrenals relentlessly. Classic sources include small cell lung cancer and neuroendocrine tumors such as bronchial or pancreatic carcinoids. Because A C T H output can be enormous, cortisol rises far beyond typical pituitary disease levels.",
  "Speed changes the picture. Patients may develop profound weakness, edema, hypertension, diabetes, and low potassium with metabolic alkalosis before classic striae or moon face appear. Excess cortisol overwhelms the kidney enzyme that normally protects mineralocorticoid receptors, so cortisol itself acts like aldosterone and wastes potassium.",
  "Very high A C T H can also stimulate melanocortin receptors and darken skin, especially in creases and scars. Finding and treating the tumor is central, while cortisol lowering medicines or even bilateral adrenalectomy may be needed urgently. Prognosis depends heavily on whether the underlying tumor is localized and resectable."]);

S('Adrenal Cushing syndrome','ACTH-independent: the adrenal acts alone',
 [['Sources',['Cortisol adenoma','Adrenocortical carcinoma','Bilateral hyperplasia','Exogenous steroids too']],
  ['Laboratory clue',['Cortisol high','ACTH suppressed low','Other adrenal shrinks','Androgens vary by tumor']],
  ['Tumor clues',['Adenoma: cortisol only','Carcinoma: mixed excess','Virilization warns','Large mass warns']]],
 'Suppressed ACTH points to adrenal or steroid drugs',
 ["In A C T H independent Cushing syndrome, cortisol comes from the adrenal itself or from steroid medicines, so pituitary A C T H is suppressed. A benign cortisol producing adenoma is a common adrenal source. The opposite adrenal cortex may shrink because it has lost its normal A C T H stimulation.",
  "Adrenocortical carcinoma can also secrete cortisol, often with androgens, causing rapid virilization, a large abdominal mass, weight loss, or pain. Bilateral macronodular hyperplasia and primary pigmented nodular disease are rarer causes. A careful medication history, including injections, creams, and inhalers, must always precede expensive imaging studies.",
  "Imaging follows biochemistry, never the reverse. Once A C T H is suppressed and exogenous steroids are excluded, adrenal computed tomography looks for a unilateral tumor or bilateral enlargement. Removing a single adenoma cures cortisol excess, but temporary glucocorticoid replacement is needed while the suppressed axis recovers."]);

SC.push(CHECK(1,[
 ['Commonest Cushing cause overall?','Exogenous glucocorticoids',"Checkpoint one. Pause and answer. First: what is the commonest cause of Cushing syndrome overall? The answer is exogenous glucocorticoid medicines, so always review prescriptions, injections, creams, inhalers, and supplements before imaging. Endogenous causes are important, but prescribed steroids outnumber them in everyday practice by far."],
 ['ACTH suppressed in Cushing?','Adrenal source or steroids',"Second: cortisol is high and A C T H is suppressed. What level is the problem? The answer is an adrenal source or exogenous steroids, because high cortisol has switched off the pituitary. A pituitary or ectopic tumor would keep A C T H normal or raised instead."],
 ['Rapid Cushing, low potassium?','Ectopic ACTH syndrome',"Third: severe Cushing develops quickly with edema, weakness, and low potassium. What should you suspect? The answer is ectopic A C T H syndrome, often from small cell lung cancer or a neuroendocrine tumor. Massive cortisol acts like aldosterone in the kidney and wastes potassium rapidly."]]));

S('Dexamethasone logic','Dexamethasone tests whether feedback still works',
 [['Screen first',['Late-night salivary cortisol','24-hour urine cortisol','1 mg overnight dex test','Repeat if borderline']],
  ['Low dose logic',['Normal axis suppresses','Cushing does not suppress','Confirms excess cortisol','Stress can false positive']],
  ['High dose logic',['Pituitary often suppresses','Ectopic usually resists','Adrenal already low ACTH','Imaging and sampling help']]],
 'Low dose screens; high dose helps localize ACTH source',
 ["Dexamethasone is a potent synthetic glucocorticoid that should suppress C R H and A C T H in a healthy axis, lowering morning cortisol. Screening options include late night salivary cortisol, twenty four hour urine free cortisol, and the overnight one milligram dexamethasone suppression test. Abnormal results usually need confirmation.",
  "In Cushing syndrome, cortisol fails to suppress adequately after low dose dexamethasone because feedback is broken or bypassed. False positives occur with severe illness, depression, alcohol excess, estrogen raising binding protein, and medicines speeding dexamethasone metabolism. Timing, adherence, and assay interference must be checked before labeling disease.",
  "High dose dexamethasone historically helped separate pituitary disease, which often retains partial feedback and suppresses, from ectopic A C T H, which usually resists. Overlap is real, so modern localization also uses pituitary imaging, corticotropin releasing hormone testing, and inferior petrosal sinus sampling when results conflict. Biochemistry leads, pictures follow."]);

S('Conn syndrome','Primary aldosteronism: salt retained, renin silenced',
 [['Mechanism',['Aldosterone excess','Sodium and water retained','Potassium, hydrogen lost','Renin suppressed low']],
  ['Clinical clues',['Resistant hypertension','Low potassium sometimes','Muscle weakness, cramps','Metabolic alkalosis']],
  ['Sources',['Aldosterone adenoma','Bilateral hyperplasia','Rare carcinoma, familial','Conn: adenoma classic']]],
 'High aldosterone with low renin defines the pattern',
 ["Primary aldosteronism, classically Conn syndrome from an aldosterone producing adenoma, means aldosterone secretion escapes normal renin control. Sodium and water retention expand volume and raise blood pressure, while potassium and hydrogen ions are lost in urine. The expanded volume suppresses renin, creating the diagnostic high aldosterone, low renin pattern.",
  "Many patients have resistant hypertension, and some have spontaneous or diuretic provoked hypokalemia, weakness, cramps, polyuria, or metabolic alkalosis. Normal potassium does not exclude disease, because most contemporary cases are normokalemic. Screening uses the aldosterone to renin ratio, interpreted carefully around medicines, posture, potassium, and sodium intake.",
  "After confirmatory testing, adrenal imaging and adrenal vein sampling distinguish a unilateral adenoma, which surgery can cure or greatly improve, from bilateral hyperplasia, treated with mineralocorticoid receptor blockers such as spironolactone. Correcting potassium and blood pressure reduces stroke, atrial fibrillation, kidney, and cardiac risk beyond pressure alone."]);

S('21-hydroxylase deficiency','Congenital adrenal hyperplasia: blocked cortisol synthesis',
 [['Blocked step',['21-hydroxylase deficient','Cortisol synthesis falls','ACTH rises strongly','Precursors diverted']],
  ['Androgen excess',['Virilized newborn girl','Ambiguous genitalia','Early pubic hair','Fast growth, short adult']],
  ['Salt wasting',['Aldosterone also low','Sodium loss, dehydration','High potassium, shock','17-OHP markedly raised']]],
 'High 17-OHP with virilization points to 21-hydroxylase',
 ["Congenital adrenal hyperplasia is most often caused by twenty one hydroxylase deficiency, blocking conversion toward cortisol and, in severe forms, aldosterone. Falling cortisol removes feedback, so A C T H rises and drives the adrenal to enlarge. Steroid precursors accumulate behind the block and spill into androgen pathways.",
  "Excess adrenal androgens virilize a newborn girl, sometimes causing ambiguous genitalia, while boys may look normal at birth and present later with early pubic hair, rapid growth, and advanced bone age. Without treatment, early epiphyseal closure can leave short adult height despite being tall in childhood.",
  "In salt wasting disease, aldosterone deficiency causes sodium loss, dehydration, hyperkalemia, hypoglycemia, and shock in the first weeks of life. Seventeen hydroxyprogesterone is markedly raised and newborn screening detects many cases. Treatment replaces glucocorticoid, adds mineralocorticoid and salt when needed, and suppresses excess A C T H drive."]);

S('Addison disease','Addison disease: primary adrenal failure',
 [['Causes',['Autoimmune adrenalitis','Tuberculosis worldwide','Fungal, HIV, metastases','Hemorrhage, medicines']],
  ['Hormones lost',['Cortisol low, ACTH high','Aldosterone low','Renin high','Androgens low']],
  ['Picture',['Fatigue, weight loss','Hyperpigmentation','Salt craving, dizziness','Low sodium, high potassium']]],
 'High ACTH with pigmentation means primary failure',
 ["Addison disease is primary adrenal insufficiency, where the cortex itself fails and both cortisol and aldosterone fall. Autoimmune adrenalitis is the leading cause in many high income settings, sometimes within autoimmune polyglandular syndromes. Tuberculosis remains a major cause worldwide, alongside fungal infection, infiltration, metastases, hemorrhage, and certain medicines.",
  "Loss of cortisol causes fatigue, anorexia, weight loss, nausea, abdominal pain, hypoglycemia, and poor stress response. Loss of aldosterone causes salt wasting, volume depletion, postural dizziness, hyponatremia, and hyperkalemia. A C T H rises because feedback is gone, and its melanocyte stimulating activity darkens skin, scars, gums, and creases.",
  "Diagnosis pairs low cortisol with high A C T H, often confirmed by a poor cortisol rise after synthetic A C T H stimulation. Treatment replaces hydrocortisone and fludrocortisone, with stress dosing during illness. Secondary pituitary failure differs: A C T H is low, aldosterone is largely preserved, and pigmentation is absent."]);

S('Waterhouse-Friderichsen','Waterhouse-Friderichsen: adrenal hemorrhage in sepsis',
 [['Trigger',['Meningococcal sepsis classic','Other severe sepsis too','DIC and shock','Children vulnerable']],
  ['Mechanism',['Bilateral adrenal bleeding','Cortical destruction','Acute cortisol failure','Vascular collapse worsens']],
  ['Response',['Purpuric rash, shock','Antibiotics immediately','Fluids, vasopressors','Stress dose steroids']]],
 'Septic shock plus purpura: consider adrenal hemorrhage',
 ["Waterhouse Friderichsen syndrome is acute bilateral adrenal hemorrhage complicating overwhelming sepsis, classically meningococcal disease. Endotoxin driven inflammation, disseminated intravascular coagulation, and vascular injury cause bleeding into both glands. The cortex is destroyed just when cortisol demand is highest, deepening shock, vascular instability, and metabolic collapse throughout the body.",
  "The clinical picture is fulminant: fever, rapidly spreading purpura, hypotension, altered consciousness, and multiorgan failure. Hyponatremia, hyperkalemia, and hypoglycemia may support adrenal failure, but treatment must never wait for cortisol results. Other severe infections and anticoagulation related hemorrhage can produce a similar final pathway of acute adrenal failure.",
  "Management is simultaneous resuscitation, immediate broad spectrum antibiotics, fluids, vasopressors, correction of coagulopathy, and stress dose glucocorticoids when adrenal crisis is suspected. Survivors may need long term replacement if cortical destruction is permanent. Speed matters because mortality rises with delayed antibiotics and delayed recognition of shock."]);

SC.push(CHECK(2,[
 ['Dexamethasone fails to suppress?','Cortisol excess confirmed',"Checkpoint two. Pause and answer. First: cortisol does not suppress after low dose dexamethasone. What does that support? The answer is true cortisol excess with broken feedback, after checking stress, estrogen, adherence, and drug metabolism. Screening confirms excess first, then A C T H localizes the source."],
 ['High aldosterone, low renin?','Primary aldosteronism',"Second: hypertension comes with high aldosterone and suppressed renin. What is the pattern? The answer is primary aldosteronism, classically Conn syndrome from an adenoma or bilateral hyperplasia. Potassium may be normal, so resistant hypertension alone can justify screening in the right patient even without obvious potassium loss."],
 ['Virilized newborn, salt loss?','21-hydroxylase deficiency',"Third: a virilized newborn develops dehydration, hyponatremia, and hyperkalemia. What enzyme is deficient? The answer is twenty one hydroxylase, causing congenital adrenal hyperplasia with cortisol and aldosterone deficiency plus androgen excess. Seventeen hydroxyprogesterone is markedly raised and immediate fluid, salt, and steroid treatment is urgent."]]));

S('Adenoma versus carcinoma','Adenoma versus carcinoma: size, invasion, secretion',
 [['Adenoma',['Small, well circumscribed','Lipid rich, yellow','Single hormone or none','No invasion, no spread']],
  ['Carcinoma',['Large, often over 6 cm','Necrosis, hemorrhage','Mixed hormone excess','Invasion, metastases']],
  ['Warning pattern',['Rapid virilization','Cushing plus androgens','Pain, weight loss','Irregular imaging margins']]],
 'Mixed secretion plus large mass should worry you',
 ["Adrenocortical adenomas are benign, usually small, well circumscribed, lipid rich tumors that may secrete cortisol, aldosterone, androgens, or nothing. Many are incidental findings with no hormone excess. Histology shows orderly cortical cells without invasion. A functioning adenoma still matters greatly because its hormone can harm heart, bone, blood vessels, and metabolism over years.",
  "Adrenocortical carcinoma is rare but aggressive, often larger than six centimeters with necrosis, hemorrhage, irregular margins, invasion, or metastases. It frequently secretes multiple steroids, so Cushing features combined with virilization are a red flag. Weight loss, flank pain, and rapid progression further separate carcinoma from a quiet, slow growing, harmless appearing adenoma in most cases.",
  "Imaging features, size, growth, and hormone profile together estimate risk; needle biopsy is usually avoided when carcinoma or pheochromocytoma is possible. Complete surgical resection offers the best chance for localized carcinoma, with mitotane considered in selected cases. Benign adenomas need surgery mainly for hormone excess or suspicious growth."]);

S('Adrenal incidentaloma','Incidentaloma: prove it is benign and silent',
 [['Two questions',['Is it malignant?','Is it secreting hormone?','Size and imaging density','Growth over time']],
  ['Hormone screen',['1 mg dex suppression','Aldosterone, renin if HTN','Metanephrines for pheo','Androgens if signs']],
  ['Decisions',['Small, lipid rich: watch','Large or suspicious: remove','Functioning: treat source','Repeat imaging selectively']]],
 'Every incidentaloma needs hormone and cancer risk checks',
 ["An adrenal incidentaloma is a mass found on imaging done for another reason, increasingly common as scans multiply. Most are benign nonfunctioning adenomas, but the clinician must answer two questions: could it be malignant, and is it secreting hormone? Size, density, washout, margins, and growth estimate cancer risk.",
  "Hormone screening usually includes an overnight dexamethasone suppression test for autonomous cortisol secretion and plasma or urine metanephrines to exclude pheochromocytoma before any procedure. Aldosterone and renin are checked with hypertension or hypokalemia, and androgens when virilization is present. Subtle cortisol excess still raises cardiometabolic, fracture, infection, and bone risk over time.",
  "Small homogeneous lipid rich lesions with benign imaging and no secretion can often be observed without endless scanning. Large, growing, heterogeneous, or functioning tumors generally prompt surgical referral. The plan balances missing a rare carcinoma or pheochromocytoma against operating on many harmless adenomas that would never cause trouble during the patient lifetime."]);

SC.push({title:'Comparison: adrenal patterns',steps:[
 "Compare the major patterns side by side. Cushing disease has high cortisol with A C T H present from the pituitary, ectopic disease has very high A C T H from a tumor, and adrenal Cushing suppresses A C T H. The paired hormone result localizes the lesion before imaging is chosen.",
 "Aldosterone and cortisol failure create opposite electrolyte stories. Primary aldosteronism retains sodium, wastes potassium, and suppresses renin, causing hypertension. Addison disease loses sodium, retains potassium, and raises renin and A C T H, causing hypotension and pigmentation. Reading sodium, potassium, renin, and A C T H together prevents confusion.",
 "Congenital adrenal hyperplasia and adrenal tumors remind us that precursor pathways matter. Twenty one hydroxylase deficiency lowers cortisol while raising androgens and seventeen hydroxyprogesterone. Carcinoma often mixes cortisol with androgen excess and grows large, whereas an adenoma is smaller and usually secretes one hormone or none."],
 html:()=>TABLE('Adrenal patterns compared',['Condition','Hormone pattern','Key clue'],
  [['Cushing disease','Cortisol up, ACTH up','Slow classic features',0],['Ectopic ACTH','Cortisol very high','Fast, low potassium',0],
   ['Adrenal Cushing','Cortisol up, ACTH low','Adenoma or carcinoma',1],['Conn syndrome','Aldosterone up, renin low','Resistant hypertension',1],
   ['Addison disease','Cortisol low, ACTH high','Pigmentation, salt craving',2],['21-hydroxylase CAH','17-OHP and androgens up','Virilization, salt loss',2]],
  'Pair the hormone with its controller every time')});

SC.push({title:'Summary: adrenal cortex',steps:[
 "Summary first. The cortex is organized by hormone family: aldosterone for salt, cortisol for stress and metabolism, and androgens for sexual development. Excess or failure in each family produces a recognizable pattern, and feedback controllers such as renin and A C T H reveal where the fault sits.",
 "Second, localize before you image. In Cushing syndrome, suppressed A C T H means adrenal or exogenous steroids, while present A C T H means pituitary or ectopic tumor. Dexamethasone tests feedback, dexamethasone screening also uncovers incidentaloma cortisol autonomy, and metanephrines must exclude pheochromocytoma before adrenal procedures.",
 "Finally, remember the emergencies and the tumors. Addisonian crisis and Waterhouse Friderichsen hemorrhage can kill through cortisol failure during stress or sepsis, so treatment precedes perfect confirmation. Adenomas are usually small and single hormone, carcinomas large and mixed, and every incidentaloma needs malignancy and secretion assessed."],
 html:()=>TABLE('Adrenal cortex at a glance',['Piece','Mechanism','Clue'],
  [['Cushing disease','Pituitary ACTH excess','Slow, classic features',0],['Ectopic ACTH','Tumor ACTH excess','Fast, hypokalemia',0],
   ['Conn syndrome','Aldosterone excess','HTN, renin suppressed',1],['CAH 21-hydroxylase','Cortisol block, androgens up','Virilization, salt loss',1],
   ['Addison disease','Cortical failure','Pigmentation, high ACTH',2],['Incidentaloma','Mass found by chance','Check cancer, hormones',2]],
  'Hormone plus controller localizes the lesion')});

const Q=[
 {q:"What is the most common cause of Cushing syndrome overall?",o:["Exogenous glucocorticoid use","Pituitary corticotroph adenoma","Ectopic ACTH from lung cancer","Cortisol-secreting adrenal adenoma","Bilateral adrenal hyperplasia"],a:0,w:"Prescribed glucocorticoids are the commonest cause overall, so a medication history comes before imaging."},
 {q:"Cortisol is high and ACTH is suppressed. Where is the source most likely?",o:["Adrenal gland or exogenous steroids","Pituitary corticotroph adenoma","Ectopic ACTH-secreting tumor","Hypothalamic CRH excess","Normal stress response"],a:0,w:"High cortisol with suppressed ACTH means the adrenal is autonomous or steroids are coming from outside."},
 {q:"Which finding best suggests ectopic ACTH syndrome rather than pituitary disease?",o:["Rapid severe Cushing with hypokalemia","Slow central weight gain over years","Wide purple abdominal striae","Mild hypertension and glucose intolerance","A small pituitary incidentaloma"],a:0,w:"Ectopic ACTH often causes very rapid, severe hypercortisolism with edema, weakness, and potassium wasting."},
 {q:"What does failure to suppress cortisol after low-dose dexamethasone indicate?",o:["Loss of normal glucocorticoid feedback","Primary aldosteronism","Adrenal insufficiency","A benign nonfunctioning adenoma","Normal pituitary function"],a:0,w:"Dexamethasone should suppress ACTH and cortisol; failure supports cortisol excess after confounders are checked."},
 {q:"High aldosterone with suppressed renin and resistant hypertension suggests what?",o:["Primary aldosteronism","Secondary aldosteronism from renal artery stenosis","Addison disease","21-hydroxylase deficiency","Cushing disease"],a:0,w:"Autonomous aldosterone expands volume, raises pressure, wastes potassium, and suppresses renin."},
 {q:"A virilized newborn with salt wasting and high 17-hydroxyprogesterone most likely has what?",o:["21-hydroxylase deficiency","11-beta-hydroxylase excess","Aldosterone-producing adenoma","Autoimmune Addison disease","Adrenocortical carcinoma"],a:0,w:"21-hydroxylase deficiency blocks cortisol and aldosterone synthesis while androgen precursors accumulate."},
 {q:"Hyperpigmentation, hyponatremia, hyperkalemia, low cortisol, and high ACTH indicate what?",o:["Primary adrenal insufficiency","Secondary adrenal insufficiency","Primary aldosteronism","Ectopic ACTH syndrome","Congenital adrenal hyperplasia"],a:0,w:"Primary cortical failure loses cortisol and aldosterone and raises ACTH, causing pigmentation and salt wasting."},
 {q:"Waterhouse-Friderichsen syndrome is classically associated with what?",o:["Meningococcal sepsis with bilateral adrenal hemorrhage","Pituitary apoplexy after childbirth","Aldosterone adenoma with hypokalemia","Chronic tuberculosis of one adrenal","Benign adrenal incidentaloma"],a:0,w:"Overwhelming sepsis, classically meningococcal, can cause bilateral adrenal hemorrhage and acute cortical failure."},
 {q:"Which pattern most strongly suggests adrenocortical carcinoma over adenoma?",o:["Large mass with cortisol plus androgen excess","Small lipid-rich homogeneous mass","No hormone secretion and stable size","Single aldosterone excess from a 1 cm lesion","Well-circumscribed yellow tumor"],a:0,w:"Carcinomas are often large, invasive, and mixed-secreting, especially cortisol with androgens and virilization."},
 {q:"An adrenal incidentaloma workup must always address which two questions?",o:["Malignancy risk and hormone secretion","Fertility and bone density only","Renin level and urine sodium only","Pituitary size and visual fields","Thyroid function and prolactin"],a:0,w:"Every incidentaloma needs assessment for cancer risk and autonomous hormone secretion, including pheochromocytoma exclusion."}
];
const V=[
 {t:"Slow weight gain and striae",s:"A 34-year-old woman gains central weight over three years with moon face, purple striae, proximal weakness, hypertension, and diabetes. Cortisol is high and ACTH is inappropriately normal-high. Pituitary imaging shows a 6 mm adenoma.",q:"What is the diagnosis?",o:["Cushing disease","Ectopic ACTH syndrome","Adrenal cortisol adenoma","Exogenous steroid effect","Primary aldosteronism"],a:0,w:["Correct: slow classic Cushing syndrome with ACTH present and a pituitary adenoma is Cushing disease.","Ectopic ACTH is usually rapid and severe with hypokalemia, not a slow three-year course.","An adrenal adenoma would suppress ACTH, which is not suppressed here.","Exogenous steroids would also suppress ACTH and usually give a medication history.","Aldosterone excess causes hypertension but not striae, moon face, or proximal weakness."]},
 {t:"Resistant hypertension",s:"A 52-year-old man has blood pressure 168/102 despite three medicines. Potassium is 3.1, bicarbonate is high, aldosterone is elevated, and renin is suppressed. Adrenal imaging shows a 1.4 cm unilateral nodule.",q:"What is the most likely diagnosis?",o:["Primary aldosteronism from an adenoma","Renal artery stenosis","Addison disease","21-hydroxylase deficiency","Pheochromocytoma"],a:0,w:["Correct: autonomous aldosterone with suppressed renin, hypokalemia, and alkalosis fits Conn syndrome.","Renal artery stenosis raises renin as well as aldosterone, so renin would not be suppressed.","Addison disease causes hypotension, hyperkalemia, and low aldosterone.","21-hydroxylase deficiency causes virilization and salt wasting, not isolated resistant hypertension.","Pheochromocytoma causes episodic catecholamine symptoms and does not suppress renin this way."]},
 {t:"Newborn in shock",s:"A 10-day-old infant with ambiguous genitalia presents with vomiting, dehydration, hyponatremia, hyperkalemia, and hypoglycemia. 17-hydroxyprogesterone is markedly elevated.",q:"What enzyme deficiency explains this?",o:["21-hydroxylase deficiency","Aromatase deficiency","17-alpha-hydroxylase excess","Aldosterone synthase excess","Cortisol receptor excess"],a:0,w:["Correct: blocked cortisol and aldosterone synthesis with androgen excess and high 17-hydroxyprogesterone is classic.","Aromatase deficiency does not produce this salt-wasting adrenal crisis pattern.","Excess enzyme activity would not block cortisol synthesis or raise 17-hydroxyprogesterone this way.","Aldosterone excess would cause hypertension and hypokalemia, the opposite pattern.","Receptor excess does not explain virilization with salt wasting and high precursor levels."]},
 {t:"Purpuric septic shock",s:"A 6-year-old with fever develops spreading purpura, hypotension, and disseminated intravascular coagulation. Blood cultures grow Neisseria meningitidis. Sodium is low, potassium is high, and shock worsens despite fluids.",q:"What adrenal complication should be suspected?",o:["Waterhouse-Friderichsen syndrome","Conn syndrome","Cushing disease","Adrenal adenoma","Congenital adrenal hyperplasia"],a:0,w:["Correct: meningococcal sepsis with bilateral adrenal hemorrhage causes acute cortical failure and worsening shock.","Conn syndrome is chronic aldosterone excess with hypertension, not septic purpuric shock.","Cushing disease is chronic cortisol excess, not acute collapse in sepsis.","A benign adenoma does not cause fulminant purpura and adrenal failure.","Congenital adrenal hyperplasia presents in infancy with virilization or salt wasting, not meningococcal purpura."]}
];
ANIM.lesson({slug:"adrenal-cortex",audio:1,les:["p-adrenal"],title:"Adrenal cortex",
 crumb:"Pathology · Endocrine",lede:"The adrenal cortex in three hormone families: cortisol excess and its ACTH-dependent, ectopic, and adrenal causes with dexamethasone logic, primary aldosteronism, congenital adrenal hyperplasia, Addison disease, adrenal hemorrhage, tumors, and incidentalomas.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Cushing syndrome</td><td>Cortisol excess; exogenous steroids commonest overall</td></tr>
<tr><td>Cushing disease</td><td>Pituitary ACTH adenoma; slow classic features</td></tr>
<tr><td>Ectopic ACTH</td><td>Rapid, severe, hypokalemia; lung and neuroendocrine tumors</td></tr>
<tr><td>Adrenal Cushing</td><td>Cortisol high, ACTH suppressed; adenoma or carcinoma</td></tr>
<tr><td>Dexamethasone</td><td>Low dose screens feedback; high dose helps localize</td></tr>
<tr><td>Conn syndrome</td><td>Aldosterone high, renin low, resistant hypertension</td></tr>
<tr><td>CAH</td><td>21-hydroxylase deficiency; virilization and salt wasting</td></tr>
<tr><td>Addison disease</td><td>Autoimmune or TB; pigmentation, high ACTH, salt loss</td></tr>
<tr><td>Waterhouse-Friderichsen</td><td>Meningococcal sepsis with bilateral adrenal hemorrhage</td></tr>
<tr><td>Incidentaloma</td><td>Assess malignancy risk and hormone secretion</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Pair hormones.</b> Cortisol with ACTH, aldosterone with renin: the controller localizes the lesion.</div>
<div class="pearl"><b>Tempo matters.</b> Slow Cushing suggests pituitary; rapid severe Cushing with hypokalemia suggests ectopic ACTH.</div>
<div class="pearl"><b>Treat crisis first.</b> Suspected adrenal failure in shock needs steroids and resuscitation before confirmatory results.</div></div>`,quiz:Q,cases:V});
