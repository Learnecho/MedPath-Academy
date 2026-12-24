/* Animated lesson: Thyroid gland (MedPath Pathology). Original content. */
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

S('The thyroid axis','One axis sets metabolic speed',
 [['Pituitary signal',['TRH from hypothalamus','TSH from pituitary','drives growth and uptake','rises when T4 falls']],
  ['Follicular cells',['trap dietary iodine','build thyroglobulin','release T4 and some T3','store hormone in colloid']],
  ['Feedback and action',['T4 converted to T3','T3 binds nuclear receptor','raises heat and heart rate','suppresses TSH release']]],
 'TSH reads free T4 and adjusts the gland',
 ["The hypothalamus releases T R H, prompting the pituitary to secrete T S H. T S H tells thyroid follicular cells to trap iodine, build thyroglobulin, and release mostly T 4 with some active T 3. Peripheral tissues convert T 4 into T 3, the hormone that binds nuclear receptors and raises metabolic activity throughout the body.",
  "Follicles store hormone safely as colloid, a reservoir of iodinated thyroglobulin inside a ring of epithelial cells. When T S H stimulates the gland, cells reclaim colloid, split off T 4 and T 3, and secrete them into blood. This stored supply explains why hormone can leak out during destructive thyroid inflammation.",
  "Negative feedback keeps the system calibrated. Rising T 4 and T 3 suppress pituitary T S H, while falling hormone lets T S H climb and drive the gland harder. So primary hyperthyroidism usually shows low T S H with high T 4, and primary hypothyroidism shows high T S H with low T 4."]);

S('Hyper versus hypothyroid','Too fast versus too slow',
 [['Hyperthyroid picture',['heat intolerance, sweating','weight loss, tremor','palpitations, diarrhea','warm moist skin, stare']],
  ['Hypothyroid picture',['cold intolerance, fatigue','weight gain, constipation','bradycardia, slow reflexes','dry skin, puffy face']],
  ['Reading the labs',['primary high: TSH low','primary low: TSH high','free T4 confirms level','antibodies name the cause']]],
 'Opposite speeds, opposite signs in almost every system',
 ["Excess thyroid hormone turns up oxygen use, heat production, and sensitivity to catecholamines. Patients feel hot, sweat, lose weight despite good appetite, and develop fine tremor, palpitations, frequent stools, anxiety, and warm moist skin. The heart may race or slip into atrial fibrillation, and bone turnover accelerates toward osteoporosis over time.",
  "Too little hormone slows nearly everything. Patients feel cold and tired, gain modest weight, think slowly, and become constipated, with dry coarse skin, hair loss, puffy features, hoarse voice, and delayed relaxation of tendon reflexes. Bradycardia, raised cholesterol, anemia, and fluid retention reflect reduced metabolic and cardiovascular activity in tissues.",
  "Laboratory patterns locate the fault. In primary gland failure, free T 4 falls and T S H rises as the pituitary compensates. In primary overactivity, free T 4 or T 3 rises and T S H is suppressed. Subclinical disease means abnormal T S H with normal free T 4, an early compensated stage."]);

S('Graves disease','Graves: an antibody drives the gland',
 [['TSI mechanism',['TSI mimics TSH','stimulates TSH receptor','diffuse gland growth','more T4 and T3 made']],
  ['Eye disease',['exophthalmos, proptosis','orbital fat and muscle','glycosaminoglycan buildup','lid lag, double vision']],
  ['Other clues',['pretibial myxedema','diffuse goiter, bruit','young women most often','other autoimmune disease']]],
 'TSI stimulates; the eyes tell you it is Graves',
 ["Graves disease is autoimmune hyperthyroidism caused by thyroid stimulating immunoglobulin, or T S I. This antibody binds the T S H receptor and switches it on continuously, so follicular cells grow and manufacture excess hormone. The gland enlarges diffusely and may have a bruit from greatly increased blood flow through hyperactive tissue.",
  "The same immune process attacks orbital tissues sharing receptor antigens. Fibroblasts produce water attracting glycosaminoglycans, fat expands, and extraocular muscles swell behind the eyeball. The result is exophthalmos, also called proptosis, with lid retraction, stare, double vision, and in severe cases corneal exposure or optic nerve compression threatening sight.",
  "Pretibial myxedema, thickened waxy skin over the shins, is another extrathyroidal clue, though less common than eye disease. Graves typically affects younger women and clusters with other autoimmune disorders. Diffuse goiter plus exophthalmos in a hyperthyroid patient points strongly to Graves rather than a toxic nodule or thyroiditis."]);

S('Hashimoto thyroiditis','Hashimoto: slow autoimmune destruction',
 [['Immune attack',['anti-TPO antibodies','anti-thyroglobulin too','lymphocytes infiltrate','germinal centers form']],
  ['Hurthle cells',['oxyphilic metaplasia','abundant mitochondria','pink granular cytoplasm','response to chronic injury']],
  ['Clinical course',['painless goiter early','then hypothyroidism','middle aged women','MALT lymphoma risk rises']]],
 'Anti-TPO plus Hurthle cells means Hashimoto',
 ["Hashimoto thyroiditis is chronic autoimmune destruction of the gland, most often in middle aged women. Antibodies against thyroid peroxidase, called anti T P O, and against thyroglobulin mark the process, while cytotoxic T cells and infiltrating lymphocytes gradually injure follicles. Hormone production falls slowly, producing primary hypothyroidism with raised T S H.",
  "Under the microscope the gland is packed with lymphocytes and germinal centers, and surviving follicular cells transform into Hurthle cells. These oxyphilic cells have abundant pink granular cytoplasm because they are stuffed with mitochondria, a metaplastic response to chronic immune injury. Fibrosis increases as follicles disappear, and the gland may eventually shrink.",
  "Early disease may present with a painless, rubbery goiter before failure develops, and a brief leak of stored hormone can occasionally cause transient thyrotoxicosis. Hashimoto also raises the risk of primary thyroid M A L T lymphoma, so a rapidly enlarging mass in a longstanding Hashimoto gland deserves prompt biopsy rather than reassurance."]);

S('Thyroiditis types','Painful, painless, and woody glands',
 [['Subacute de Quervain',['after viral illness','painful tender thyroid','pain radiates to jaw','granulomas, giant cells']],
  ['Course of de Quervain',['leak causes thyrotoxic phase','then hypothyroid phase','then usually recovery','low radioactive uptake']],
  ['Riedel thyroiditis',['dense woody fibrosis','IgG4 related disease','fixed hard gland','can compress trachea']]],
 'Tender after a virus: de Quervain; woody: Riedel',
 ["Subacute granulomatous thyroiditis, called de Quervain thyroiditis, often follows a viral upper respiratory illness. Inflammation disrupts follicles, producing a markedly tender enlarged gland with pain radiating to the jaw or ear, fever, and raised inflammatory markers. Histology shows granulomas and multinucleated giant cells gathered around damaged colloid, unlike autoimmune Hashimoto disease.",
  "Because stored hormone leaks from broken follicles, patients first pass through a thyrotoxic phase with low radioactive iodine uptake, since the gland is injured rather than overproducing. A hypothyroid phase follows while stores are depleted, then most patients recover normal function. Treatment targets pain and symptoms rather than blocking hormone synthesis.",
  "Riedel thyroiditis sits at the opposite extreme: dense fibrosis replaces the gland and extends into surrounding neck structures, making it hard, fixed, and woody, sometimes compressing the trachea or esophagus. It is linked to I g G 4 related disease and other fibrosing conditions. Its stony hardness can mimic anaplastic cancer clinically."]);

SC.push(CHECK(1,[
 ['Antibody that stimulates in Graves?','TSI, anti-TSH receptor',"Checkpoint one. Pause and answer. First: which antibody stimulates the gland in Graves disease? The answer: thyroid stimulating immunoglobulin, T S I, which activates the T S H receptor and drives excess hormone production plus diffuse gland growth, increased blood flow, and the eye changes that make this diagnosis recognizable at the bedside."],
 ['Hashimoto antibody and cell type?','Anti-TPO and Hurthle cells',"Second: which antibody and cell type mark Hashimoto thyroiditis? The answer: anti T P O antibodies, with Hurthle cells, the pink mitochondria rich oxyphilic cells seen among dense lymphocytic infiltrates and germinal centers in the chronically injured gland, explaining the slow progression from painless goiter to overt primary hypothyroidism over years."],
 ['Painful thyroid after a virus?','Subacute de Quervain',"Third: a tender thyroid with jaw pain after a viral illness suggests what diagnosis? The answer: subacute granulomatous de Quervain thyroiditis, where follicle destruction leaks stored hormone first, then causes a hypothyroid phase before recovery usually occurs, which is why antithyroid drugs that block synthesis are not the treatment here."]]));

S('Goiter and iodine','Goiter: growth when hormone falls short',
 [['Iodine deficiency',['commonest cause worldwide','low T4 raises TSH','follicular hyperplasia','endemic in inland areas']],
  ['Multinodular goiter',['years of stimulation','mixed nodules and colloid','some nodules autonomous','toxic multinodular goiter']],
  ['Effects and risks',['neck mass, compression','dysphagia, stridor','retrosternal extension','check nodules for cancer']]],
 'Iodine lack raises TSH; TSH grows the gland',
 ["Goiter simply means an enlarged thyroid, and worldwide the commonest cause is iodine deficiency. Without enough iodine, hormone output falls, T S H rises, and follicular cells hypertrophy and multiply trying to compensate. In endemic inland regions this produces diffuse enlargement, and severe deficiency in pregnancy can impair fetal brain development causing cretinism.",
  "Over years, cycles of stimulation and involution produce a multinodular goiter, with nodules of varying size, colloid, hemorrhage, and calcification. Some nodules become autonomous, making hormone without T S H control. When enough autonomous tissue accumulates, the patient develops toxic multinodular goiter, a common cause of hyperthyroidism in older adults.",
  "A large goiter can compress the trachea causing stridor, press the esophagus causing dysphagia, or extend behind the sternum where it is hard to feel. Most nodules are benign, but a dominant, hard, rapidly growing, or fixed nodule needs ultrasound and needle biopsy, because cancer can hide inside a multinodular gland."]);

S('Papillary carcinoma','Papillary: the common, lymph loving cancer',
 [['Nuclear features',['Orphan Annie eye nuclei','empty clear chromatin','nuclear grooves','pseudoinclusions']],
  ['Psammoma and spread',['psammoma bodies','laminated calcifications','spreads to neck nodes','lymphatic route favored']],
  ['Genetics and outlook',['BRAF mutation common','also RET rearrangements','prior radiation risk','excellent prognosis']]],
 'Orphan Annie nuclei plus psammoma: papillary',
 ["Papillary thyroid carcinoma is the most common thyroid cancer and is diagnosed by its nuclei rather than its architecture. Tumor cells show enlarged, overlapping nuclei with cleared chromatin nicknamed Orphan Annie eye nuclei, plus longitudinal nuclear grooves and cytoplasmic pseudoinclusions. These features can appear even in follicular patterned variants of the tumor.",
  "Papillary tumors often contain psammoma bodies, round laminated calcifications formed around dying tumor cells, a classic board clue. Spread favors regional lymph nodes in the neck through lymphatics, and nodal metastasis is common yet usually does not ruin the generally excellent prognosis, especially in younger patients treated with surgery and sometimes radioiodine.",
  "Activating B R A F mutations are frequent and drive growth signaling, while R E T rearrangements occur in some cases, particularly after radiation exposure. Childhood neck irradiation is a known risk factor. Because the tumor concentrates iodine, radioactive iodine can help treat residual disease, and thyroglobulin serves as a follow up marker."]);

S('Follicular carcinoma','Follicular: invasion proves the cancer',
 [['Looks like adenoma',['follicles, uniform cells','no papillary nuclei','needle biopsy limited','cannot judge invasion']],
  ['Proof of malignancy',['capsular invasion','vascular invasion','needs surgical specimen','RAS mutations common']],
  ['Spread pattern',['hematogenous spread','lungs and bone','nodes less often','iodine uptake retained']]],
 'Capsule or vessel invasion makes it follicular cancer',
 ["Follicular carcinoma forms neat follicles resembling normal thyroid or a benign follicular adenoma, without the distinctive nuclei of papillary cancer. That similarity creates a diagnostic trap: needle biopsy can show a follicular neoplasm but cannot tell adenoma from carcinoma, because the answer lies at the tumor capsule and blood vessels.",
  "Malignancy is proven only when tumor invades through its capsule or into blood vessels, findings that require examining the surgically removed specimen. R A S mutations are common drivers. A Hurthle cell variant, built from oxyphilic cells, behaves similarly and is judged by the same invasion criteria rather than by cell appearance alone.",
  "Follicular carcinoma spreads through the bloodstream, favoring lungs and bone, while lymph node spread is less prominent than in papillary cancer. Bone metastases can be pulsatile and destructive. Because tumor cells often retain iodine uptake and make thyroglobulin, radioiodine therapy and thyroglobulin monitoring remain useful after total thyroidectomy in appropriate patients."]);

S('Medullary carcinoma','Medullary: C cells, calcitonin, RET',
 [['C cell origin',['parafollicular C cells','secretes calcitonin','not follicular cells','diarrhea from peptides']],
  ['Amyloid stroma',['calcitonin derived amyloid','Congo red positive','apple green birefringence','nests of tumor cells']],
  ['RET and MEN 2',['RET proto-oncogene','MEN 2A and 2B','pheo plus parathyroid','prophylactic thyroidectomy']]],
 'Calcitonin plus RET plus MEN 2: medullary',
 ["Medullary thyroid carcinoma arises not from follicular cells but from parafollicular C cells, the neuroendocrine cells that normally secrete calcitonin. Tumors release calcitonin and other peptides, sometimes causing diarrhea and flushing. Serum calcitonin and carcinoembryonic antigen serve as tumor markers, and the cancer does not concentrate radioactive iodine like follicular tumors.",
  "Histology shows nests of tumor cells embedded in amyloid stroma. That amyloid is derived from calcitonin itself, staining with Congo red and showing apple green birefringence under polarized light. Finding amyloid in a thyroid tumor should immediately suggest medullary carcinoma rather than papillary or follicular cancer, which lack this feature.",
  "Germline activating R E T mutations cause hereditary medullary carcinoma in M E N 2 syndromes, combined with pheochromocytoma and, in M E N 2 A, parathyroid hyperplasia. M E N 2 B adds mucosal neuromas and a marfanoid habitus. Genetic testing matters because at risk children may need prophylactic thyroidectomy before cancer develops."]);

S('Anaplastic carcinoma','Anaplastic: fast, hard, and lethal',
 [['Patient and pace',['elderly patients','rapidly growing mass','weeks to months','often prior goiter']],
  ['Local invasion',['fixed hard neck mass','trachea compression','hoarseness, dysphagia','skin involvement']],
  ['Biology',['undifferentiated cells','p53 mutations common','giant and spindle cells','very poor prognosis']]],
 'Elderly, rapid, fixed mass: think anaplastic',
 ["Anaplastic thyroid carcinoma is an undifferentiated cancer of elderly patients, often arising in a longstanding goiter or differentiated thyroid cancer that dedifferentiates. It grows explosively over weeks to months, producing a rapidly enlarging neck mass. The tempo itself is a warning sign, contrasting sharply with the slow course of papillary or follicular tumors.",
  "The tumor invades locally with brutal efficiency, fixing to surrounding structures and compressing or infiltrating the trachea, esophagus, recurrent laryngeal nerve, and skin. Patients present with hoarseness, dysphagia, stridor, and pain. Airway compromise is often the immediate threat, and complete surgical removal is frequently impossible by the time of diagnosis.",
  "Microscopy shows pleomorphic giant and spindle cells with frequent mitoses and necrosis, losing thyroid differentiation markers. Mutations in p 53 are characteristic of this dedifferentiation, often alongside earlier B R A F or R A S changes. Prognosis is dismal, with most patients dying within a year despite combined therapy."]);

SC.push(CHECK(2,[
 ['Psammoma bodies and BRAF point to?','Papillary carcinoma',"Checkpoint two. Pause and answer. First: psammoma bodies, Orphan Annie nuclei, and B R A F mutations point to which cancer? The answer: papillary thyroid carcinoma, the common tumor that spreads to neck lymph nodes yet usually carries an excellent prognosis despite nodal spread, especially in younger patients treated surgically with radioiodine when indicated."],
 ['What proves follicular cancer?','Capsular or vascular invasion',"Second: what finding proves a follicular neoplasm is carcinoma rather than adenoma? The answer: invasion through the capsule or into blood vessels in the surgical specimen, because needle biopsy cannot assess invasion and the cells look deceptively uniform, so the surgical specimen must be examined carefully at the capsule and vessels."],
 ['Calcitonin, amyloid, and RET mean?','Medullary carcinoma, MEN 2',"Third: calcitonin secretion, amyloid stroma, and R E T mutations indicate which tumor? The answer: medullary thyroid carcinoma from C cells, hereditary in M E N 2 syndromes with pheochromocytoma, where genetic testing guides prophylactic thyroidectomy timing in children and screening for pheochromocytoma before any neck surgery is performed."]]));

S('Thyroid storm','Thyroid storm: hyperthyroidism unleashed',
 [['Triggers',['infection or surgery','trauma, childbirth','stopping antithyroid drug','iodine load, amiodarone']],
  ['Picture',['high fever, delirium','severe tachycardia','atrial fibrillation','heart failure, diarrhea']],
  ['Treatment logic',['beta blocker first','block synthesis: PTU','iodine after blockade','steroids, treat trigger']]],
 'Fever plus racing heart in thyrotoxicosis: storm',
 ["Thyroid storm is life threatening decompensated thyrotoxicosis, usually in untreated Graves disease when a stressor such as infection, surgery, trauma, childbirth, or stopping antithyroid medication tips the patient over. Hormone levels need not be far above ordinary thyrotoxicosis; the catastrophe is the exaggerated tissue response and loss of compensation.",
  "Patients develop high fever, profuse sweating, agitation or delirium, severe tachycardia or atrial fibrillation, heart failure, vomiting, diarrhea, and jaundice. It is a clinical diagnosis, and waiting for laboratory confirmation before treating can be fatal. Mortality remains substantial, so recognition from the picture matters more than any single test result.",
  "Treatment follows mechanism: beta blockers blunt catecholamine effects and slow the heart, thionamides such as P T U block new hormone synthesis, and inorganic iodine is given only after synthesis blockade to shut down hormone release. Steroids reduce peripheral conversion, while cooling, fluids, and treating the trigger complete supportive care."]);

S('Myxedema coma','Myxedema coma: hypothyroidism at its worst',
 [['Setting',['long untreated hypothyroid','elderly, winter months','infection or sedatives','stopping levothyroxine']],
  ['Picture',['hypothermia, bradycardia','hypoventilation, coma','puffy face, dry skin','hyponatremia, hypoglycemia']],
  ['Treatment logic',['IV levothyroxine','steroids until adrenal ok','warm slowly, support ABCs','find and treat trigger']]],
 'Cold, slow, and comatose: myxedema coma',
 ["Myxedema coma is decompensated severe hypothyroidism, typically in an elderly patient with long untreated disease who encounters a precipitant such as infection, cold exposure, sedatives, stroke, or stopping levothyroxine. Despite the name, patients may not be fully comatose, and myxedema refers to the puffy, nonpitting tissue swelling of hypothyroidism.",
  "The picture is everything slowed and cold: hypothermia, bradycardia, hypoventilation with carbon dioxide retention, hypotension, altered consciousness, dry puffy skin, and delayed reflexes. Laboratory clues include hyponatremia, hypoglycemia, raised creatine kinase, and high T S H with very low T 4 in primary disease. Mortality is high without rapid treatment.",
  "Management gives intravenous levothyroxine, often with liothyronine in selected cases, plus stress dose steroids until adrenal insufficiency is excluded, because thyroid hormone can unmask adrenal crisis. Support airway, ventilation, blood pressure, and slow rewarming, correct glucose and electrolytes, and search hard for the triggering infection or other precipitant."]);

SC.push({title:'Thyroid cancers compared',steps:[
 "Compare the four cancers by cell of origin and behavior. Papillary and follicular tumors come from follicular cells and usually retain iodine uptake. Medullary cancer comes from C cells and secretes calcitonin instead. Anaplastic cancer is undifferentiated, fast, and locally destructive, losing the orderly features of the other three types.",
 "Spread patterns separate papillary from follicular carcinoma. Papillary tumors travel through lymphatics to neck nodes and carry psammoma bodies and Orphan Annie nuclei. Follicular tumors invade vessels and spread through blood to lungs and bone, and malignancy requires capsular or vascular invasion rather than any single cell feature.",
 "Genetics anchor the hereditary and aggressive ends of the table. B R A F marks many papillary cancers, R A S many follicular cancers, germline R E T defines hereditary medullary cancer in M E N 2, and p 53 mutation signals anaplastic dedifferentiation. Matching gene, marker, and spread pattern solves most questions."],
 html:()=>TABLE('Four thyroid cancers',['Cancer','Signature','Spread or clue'],
  [['Papillary','Orphan Annie, psammoma','neck nodes, BRAF',0],['Follicular','capsule/vessel invasion','blood: lung, bone',0],
   ['Medullary','calcitonin, amyloid','RET, MEN 2',1],['Anaplastic','undifferentiated, p53','rapid local invasion',1],
   ['Graves (benign)','TSI stimulates receptor','exophthalmos',2],['Hashimoto (benign)','anti-TPO, Hurthle cells','hypothyroid, MALT risk',2]],
  'Origin plus spread pattern names the cancer')});
SC.push({title:'Summary: thyroid at a glance',steps:[
 "Summarize the gland by speed first. Excess hormone makes patients hot, thin, tremulous, and tachycardic with suppressed T S H, while deficiency makes them cold, puffy, constipated, and bradycardic with raised T S H. Graves disease and Hashimoto thyroiditis are the two great autoimmune causes at opposite ends of that spectrum.",
 "Then add the structural diseases. Iodine deficiency and multinodular change enlarge the gland as goiter, de Quervain thyroiditis hurts after a virus and leaks stored hormone, and Riedel thyroiditis turns the gland woody through fibrosis. Pain, texture, and tempo separate these conditions before laboratory results even return to you.",
 "Finally, keep the emergencies and cancers straight. Thyroid storm is fever and racing heart in thyrotoxicosis; myxedema coma is cold, slow, and obtunded hypothyroidism. Among cancers, papillary loves nodes, follicular loves blood vessels, medullary secretes calcitonin with R E T mutations, and anaplastic invades fast in elderly patients."],
 html:()=>TABLE('Thyroid gland at a glance',['Piece','Mechanism','Clue'],
  [['Hyperthyroid','excess T4/T3 action','hot, tremor, low TSH',0],['Hypothyroid','too little hormone','cold, puffy, high TSH',0],
   ['Graves','TSI stimulates receptor','exophthalmos, bruit',1],['Hashimoto','anti-TPO destruction','Hurthle cells, slow fail',1],
   ['de Quervain / Riedel','viral leak / fibrosis','tender gland / woody',2],['Cancers','papillary to anaplastic','nodes, blood, RET, p53',2]],
  'Speed, structure, then cancer pattern')});

const Q=[
 {q:"Which antibody causes Graves hyperthyroidism?",o:["Thyroid stimulating immunoglobulin activating the TSH receptor","Anti-TPO antibody destroying follicular cells","Anti-thyroglobulin antibody blocking iodine uptake","Antibody against calcitonin from C cells","Blocking antibody causing gland atrophy only"],a:0,w:"TSI mimics TSH and continuously stimulates the receptor, causing diffuse growth and excess hormone. Anti-TPO marks Hashimoto destruction instead."},
 {q:"Exophthalmos in Graves disease results mainly from what process?",o:["Orbital fibroblast glycosaminoglycan and fat expansion","Direct excess T4 swelling of the eyeball","Calcitonin deposition behind the eye","Psammoma body formation in the orbit","Amyloid infiltration of extraocular muscles"],a:0,w:"Autoimmune orbital inflammation expands fat and muscle with water-attracting glycosaminoglycans, pushing the eye forward as proptosis."},
 {q:"Which pair best fits Hashimoto thyroiditis?",o:["Anti-TPO antibodies and Hurthle cells","TSI and pretibial myxedema","Psammoma bodies and BRAF mutation","Calcitonin amyloid and RET mutation","Granulomas and a tender gland"],a:0,w:"Hashimoto shows anti-TPO antibodies, lymphocytic infiltrate with germinal centers, and pink mitochondria-rich Hurthle cells, progressing to hypothyroidism."},
 {q:"A tender thyroid after a viral illness with transient thyrotoxicosis and low radioiodine uptake suggests what?",o:["Subacute granulomatous de Quervain thyroiditis","Graves disease","Toxic multinodular goiter","Riedel thyroiditis","Papillary carcinoma"],a:0,w:"De Quervain thyroiditis destroys follicles, leaking stored hormone with low uptake, then a hypothyroid phase before recovery."},
 {q:"Worldwide, the most common cause of goiter is what?",o:["Iodine deficiency raising TSH","RET proto-oncogene mutation","Excess dietary iodine in all cases","Calcitonin overproduction","p53 mutation in follicular cells"],a:0,w:"Iodine deficiency lowers T4, raises TSH, and drives follicular hyperplasia, producing endemic goiter; severe fetal deficiency impairs brain development."},
 {q:"Orphan Annie eye nuclei, nuclear grooves, and psammoma bodies indicate which tumor?",o:["Papillary thyroid carcinoma","Follicular carcinoma","Medullary carcinoma","Anaplastic carcinoma","Hashimoto thyroiditis"],a:0,w:"Papillary carcinoma is defined by cleared overlapping nuclei with grooves and pseudoinclusions, often with psammoma bodies and BRAF mutations."},
 {q:"What finding distinguishes follicular carcinoma from follicular adenoma?",o:["Capsular or vascular invasion in the surgical specimen","Hurthle cell change alone","Presence of colloid in follicles","Uniform follicular cells on needle biopsy","Lymph node spread as the first event"],a:0,w:"Follicular carcinoma looks like adenoma cytologically; malignancy requires invasion through capsule or into vessels, so needle biopsy cannot decide."},
 {q:"Medullary thyroid carcinoma is associated with which marker and gene?",o:["Calcitonin secretion and RET mutation","Thyroglobulin only and BRAF mutation","Anti-TPO and HLA-DR5","TSI and TSH receptor mutation","Psammoma bodies and RAS mutation"],a:0,w:"Medullary cancer arises from C cells, secretes calcitonin with amyloid stroma, and germline RET mutations cause MEN 2 syndromes."},
 {q:"An elderly patient with a rapidly enlarging fixed neck mass, hoarseness, and stridor most likely has what?",o:["Anaplastic thyroid carcinoma","Papillary microcarcinoma","De Quervain thyroiditis","Simple colloid goiter","Graves disease"],a:0,w:"Anaplastic carcinoma is undifferentiated, p53-mutated, rapidly invasive in elderly patients, compressing airway and nerve structures with poor prognosis."},
 {q:"Fever, delirium, atrial fibrillation, and heart failure in untreated Graves disease after infection indicate what?",o:["Thyroid storm","Myxedema coma","Subclinical hyperthyroidism","Euthyroid sick syndrome","Riedel thyroiditis"],a:0,w:"Thyroid storm is decompensated thyrotoxicosis triggered by stressors like infection, treated with beta blockade, thionamides, then iodine and steroids."}
];
const V=[
 {t:"Bulging eyes and tremor",s:"A 32-year-old woman has weight loss, heat intolerance, fine tremor, diffuse goiter with a bruit, lid lag, and bilateral proptosis. TSH is suppressed and free T4 is high.",q:"What is the mechanism of her disease?",o:["TSI stimulating the TSH receptor in Graves disease","Anti-TPO destruction causing hormone leak","Autonomous nodule secreting calcitonin","Granulomatous destruction after viral illness","Iodine deficiency driving TSH secretion"],a:0,w:["Correct: Graves TSI activates the TSH receptor, and orbital autoimmunity causes exophthalmos.","Anti-TPO marks Hashimoto hypothyroidism, not sustained hyperthyroidism with proptosis.","Calcitonin comes from C cells in medullary cancer and does not cause this picture.","De Quervain thyroiditis is painful and transient, without exophthalmos or bruit.","Iodine deficiency causes goiter with low hormone, the opposite laboratory pattern."]},
 {t:"Painless goiter, now hypothyroid",s:"A 48-year-old woman has fatigue, cold intolerance, constipation, dry skin, and a rubbery painless goiter. TSH is high, free T4 is low, and anti-TPO antibodies are strongly positive.",q:"Biopsy of the gland would most likely show what?",o:["Lymphocytic infiltrate with germinal centers and Hurthle cells","Psammoma bodies and Orphan Annie nuclei","Amyloid derived from calcitonin","Granulomas with giant cells around colloid","Undifferentiated giant and spindle cells"],a:0,w:["Correct: Hashimoto thyroiditis shows chronic lymphocytic destruction and oxyphilic Hurthle cells.","Those nuclear features define papillary carcinoma, not autoimmune hypothyroidism.","Calcitonin amyloid indicates medullary carcinoma from C cells.","Granulomas with giant cells fit painful de Quervain thyroiditis.","Undifferentiated pleomorphic cells indicate anaplastic carcinoma in elderly patients."]},
 {t:"Neck nodes in a young adult",s:"A 27-year-old man has a painless thyroid nodule and enlarged cervical lymph nodes. Biopsy shows papillae, cleared overlapping nuclei with grooves, and laminated calcifications. A BRAF mutation is detected.",q:"What is the diagnosis and typical spread?",o:["Papillary carcinoma spreading via lymphatics to neck nodes","Follicular carcinoma spreading via blood to bone","Medullary carcinoma secreting calcitonin","Anaplastic carcinoma invading the trachea rapidly","Hashimoto thyroiditis progressing to lymphoma"],a:0,w:["Correct: Orphan Annie nuclei, psammoma bodies, BRAF, and nodal spread define papillary carcinoma.","Follicular cancer spreads hematogenously and lacks papillary nuclear features.","Medullary cancer shows calcitonin and amyloid, linked to RET and MEN 2.","Anaplastic cancer occurs in elderly patients with rapid fixed masses.","Hashimoto raises MALT lymphoma risk but does not show these tumor features."]},
 {t:"Cold and comatose in winter",s:"An 80-year-old woman with untreated hypothyroidism is found obtunded in winter after a urinary infection. She is hypothermic, bradycardic, hypoventilating, puffy, and hyponatremic, with very high TSH and low free T4.",q:"What is the best immediate management approach?",o:["IV levothyroxine plus steroids until adrenal insufficiency is excluded, with supportive care","Beta blocker, PTU, then inorganic iodine","Radioactive iodine ablation of the gland","Urgent total thyroidectomy","Reassurance and outpatient levothyroxine in one month"],a:0,w:["Correct: myxedema coma needs IV thyroid hormone, stress steroids until adrenal failure is excluded, airway and warming support, and treatment of the trigger.","That sequence treats thyroid storm, the hyperthyroid emergency, not hypothyroid coma.","Radioiodine treats hyperthyroidism and differentiated cancer, worsening hypothyroidism here.","Surgery has no role in decompensated hypothyroidism without a compressive mass.","Myxedema coma is life threatening and cannot wait for outpatient follow up."]}
];
ANIM.lesson({slug:"thyroid",audio:1,les:["p-thyroid","p-thyroid2"],title:"Thyroid gland",
 crumb:"Pathology · Endocrine",lede:"The thyroid sets metabolic speed, so its diseases read as too fast, too slow, inflamed, enlarged, or neoplastic. This lesson covers Graves and Hashimoto autoimmunity, the thyroiditides, goiter, the four thyroid cancers, and the storm and myxedema emergencies.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Hyperthyroid</td><td>Hot, tremor, weight loss, tachycardia; TSH suppressed, free T4/T3 high.</td></tr>
<tr><td>Hypothyroid</td><td>Cold, puffy, constipated, bradycardic, slow reflexes; TSH high, free T4 low.</td></tr>
<tr><td>Graves</td><td>TSI stimulates TSH receptor; diffuse goiter, exophthalmos, pretibial myxedema.</td></tr>
<tr><td>Hashimoto</td><td>Anti-TPO destruction, Hurthle cells, germinal centers; hypothyroidism, MALT lymphoma risk.</td></tr>
<tr><td>de Quervain / Riedel</td><td>Painful post-viral granulomatous leak versus woody IgG4-related fibrosis.</td></tr>
<tr><td>Goiter</td><td>Iodine deficiency commonest worldwide; multinodular glands can become toxic.</td></tr>
<tr><td>Papillary / follicular</td><td>Orphan Annie nuclei, psammoma, BRAF, nodes versus invasion-proven, blood spread to lung/bone.</td></tr>
<tr><td>Medullary / anaplastic</td><td>C-cell calcitonin, amyloid, RET/MEN 2 versus elderly rapid p53 undifferentiated invasion.</td></tr>
<tr><td>Storm / myxedema coma</td><td>Fever and racing heart versus cold, slow, obtunded; both need urgent mechanism-based treatment.</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Eyes name Graves.</b> Exophthalmos separates Graves from other causes of thyrotoxicosis.</div>
<div class="pearl"><b>Invasion proves follicular.</b> Needle biopsy cannot separate follicular adenoma from carcinoma.</div>
<div class="pearl"><b>Order matters in storm.</b> Block synthesis with a thionamide before giving inorganic iodine.</div></div>`,quiz:Q,cases:V});
