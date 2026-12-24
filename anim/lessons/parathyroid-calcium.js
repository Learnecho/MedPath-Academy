/* Animated lesson: Parathyroid and calcium disorders (MedPath Pathology). Original content. */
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

S('Calcium sensing','Four tiny glands guard blood calcium',
 [['Parathyroid glands',['Usually four glands','Behind the thyroid','Chief cells make PTH','Tiny but powerful']],
  ['Calcium sensing',['Sensor reads ionized Ca','Low calcium: PTH rises','High calcium: PTH falls','Feedback keeps balance']],
  ['Why calcium matters',['Nerves need it steady','Muscles and heart too','Bones store most of it','Blood level tightly kept']]],
 'PTH is the rescue hormone for low calcium',
 ["Four small parathyroid glands usually sit behind the thyroid, and their chief cells release parathyroid hormone, called P T H. Although tiny, these glands defend blood calcium within a narrow range, because nerves, muscles, heart rhythm, and clotting all depend on ionized calcium staying remarkably steady every day.",
  "Chief cells carry a calcium sensing receptor that reads ionized calcium in blood. When calcium falls, the receptor quiets and P T H secretion rises quickly. When calcium climbs, receptor signaling suppresses P T H. This negative feedback loop is the central logic behind almost every disorder in this lesson.",
  "Most body calcium is stored in bone as a mineral reservoir, while only a small fraction circulates in blood. That small fraction is defended fiercely. If blood calcium drops, P T H borrows from bone and conserves calcium elsewhere, trading skeletal strength to protect nerve and muscle function."]);

S('PTH actions','PTH raises calcium three ways',
 [['Bone',['Osteoblasts signal first','RANKL recruits osteoclasts','Bone resorption rises','Calcium and phosphate out']],
  ['Kidney',['Calcium reabsorbed more','Phosphate wasted in urine','Active vitamin D made','Net calcium rises']],
  ['Gut, indirectly',['Active vitamin D acts','Intestinal absorption up','Calcium and phosphate in','Slower, sustained effect']]],
 'Bone out, kidney saves, gut absorbs',
 ["In bone, P T H does not mainly attack osteoclasts directly. It stimulates osteoblast lineage cells to display more R A N K L, which recruits and activates osteoclasts. Those osteoclasts resorb mineralized bone, releasing both calcium and phosphate into blood. Chronic excess therefore thins cortical bone and weakens the skeleton.",
  "In the kidney, P T H increases distal calcium reabsorption, so less calcium is lost in urine. At the same time it blocks proximal phosphate reabsorption, causing phosphate wasting. It also activates the enzyme that converts vitamin D into calcitriol, its powerful active hormonal form, linking kidney to gut.",
  "Calcitriol then increases intestinal absorption of calcium and phosphate from food. So P T H raises blood calcium through bone release, renal conservation, and gut absorption, while lowering phosphate through renal wasting. Remember that pattern: calcium up, phosphate down, when P T H action is truly driving events."]);

S('Primary hyperparathyroidism','Primary disease: gland ignores feedback',
 [['Single adenoma',['About 85 percent','One benign tumor','Autonomous PTH release','Most common cause']],
  ['Hyperplasia',['All glands enlarged','Often syndromic','MEN linked cases','Younger patients clue']],
  ['Carcinoma, rare',['Very high calcium','Palpable neck mass','Severe bone disease','Under 1 percent']]],
 'One rogue adenoma explains most cases',
 ["Primary hyperparathyroidism means the gland itself is the problem, secreting P T H despite high blood calcium that should switch it off. A single benign parathyroid adenoma accounts for roughly eighty five percent of cases. It is the most common cause of hypercalcemia in outpatients, especially postmenopausal women.",
  "Hyperplasia involves enlargement of all four glands and is more often linked to inherited syndromes or longstanding stimulation. Parathyroid carcinoma is rare, under one percent, but tends to cause strikingly high calcium, a palpable neck mass, and severe bone or kidney disease. Severity should raise that suspicion.",
  "Because secretion is autonomous, laboratory results show high calcium with P T H that is high or inappropriately normal. A normal P T H during hypercalcemia is never reassuring; healthy glands should be suppressed. That single reasoning step separates parathyroid driven hypercalcemia from most malignancy driven hypercalcemia."]);

S('Stones bones groans','Stones, bones, groans, moans',
 [['Stones and kidneys',['Calcium kidney stones','Nephrocalcinosis risk','Polyuria, thirst','Dehydration worsens it']],
  ['Bones',['Bone pain, fractures','Subperiosteal resorption','Brown tumors rarely','Osteitis fibrosa cystica']],
  ['Groans and moans',['Constipation, nausea','Abdominal pain','Fatigue, low mood','Confusion if severe']]],
 'High calcium slows gut and clouds mind',
 ["The classic phrase is stones, bones, groans, moans, and psychiatric overtones. Stones means calcium kidney stones and calcium deposition in kidney tissue. Excess filtered calcium overwhelms reabsorption, so urine calcium rises. Polyuria and thirst follow because hypercalcemia impairs renal concentrating ability, and dehydration then worsens hypercalcemia further.",
  "Bones reflects chronic osteoclast resorption: bone pain, fractures, and loss of cortical density, classically subperiosteal resorption along the radial side of the middle phalanges. Severe longstanding disease produces osteitis fibrosa cystica, with cystic brown tumors made of fibrous tissue, hemorrhage, and giant cells, not true neoplasms.",
  "Groans covers constipation, nausea, abdominal pain, and increased ulcer or pancreatitis risk, because high calcium reduces gut motility and stimulates gastrin. Moans and psychiatric overtones cover fatigue, depression, poor concentration, and confusion. Many modern patients, however, are found incidentally with mild calcium elevation and few symptoms."]);

S('Diagnosis and surgery','Confirm it, then judge severity',
 [['Laboratory pattern',['Calcium high, PTH high','Phosphate often low','Vitamin D checked','Creatinine and urine Ca']],
  ['Exclude mimics',['Thiazides, lithium','Familial hypocalciuric','Low urine calcium clue','Repeat calcium first']],
  ['Surgery helps',['Stones or bone loss','Young or very high Ca','Kidney function falling','Definitive cure']]],
 'Imaging locates; labs make diagnosis',
 ["Diagnosis begins by repeating calcium, ideally ionized or albumin corrected, alongside P T H, phosphate, creatinine, and vitamin D. Primary disease shows hypercalcemia with elevated or inappropriately normal P T H and often low phosphate. Neck imaging does not make the diagnosis; it only localizes glands before surgery.",
  "Before labeling primary disease, exclude thiazide diuretics and lithium, which can raise calcium or shift the sensing set point. Also consider familial hypocalciuric hypercalcemia, an inherited calcium sensing receptor defect with very low urine calcium. Operating on that condition does not help, so urine calcium matters.",
  "Parathyroidectomy is the definitive cure for symptomatic disease, stones, significant bone loss, reduced kidney function, marked hypercalcemia, or younger age. Removing a single adenoma usually normalizes calcium quickly. Watch afterward for hungry bone syndrome, where remineralizing bone avidly pulls calcium and phosphate from blood, causing hypocalcemia."]);

SC.push(CHECK(1,[
 ['PTH effect on phosphate?','Phosphate falls in blood',"Checkpoint one. Pause and answer. First: what does P T H do to blood phosphate through the kidney? The answer: it causes phosphate wasting in urine, so blood phosphate falls even while bone and gut add phosphate. That calcium up, phosphate down pattern is classic."],
 ['Most common primary cause?','Single parathyroid adenoma',"Second: what causes most primary hyperparathyroidism? The answer: a single benign parathyroid adenoma, in about eighty five percent of cases. Hyperplasia is less common, and carcinoma is rare but produces unusually severe hypercalcemia, sometimes with a palpable neck mass and major bone disease in affected patients."],
 ['Normal PTH, high calcium?','Still abnormal, unsuppressed',"Third: calcium is high and P T H is merely normal. Is that reassuring? The answer: no, it is inappropriately normal. Healthy glands should be suppressed by hypercalcemia, so unsuppressed P T H still points toward primary hyperparathyroidism or another parathyroid driven process requiring further careful evaluation."]]));

S('Secondary hyperparathyroidism','Secondary disease: glands compensate',
 [['Chronic kidney disease',['Phosphate retained','Calcitriol falls','Calcium tends low','PTH rises to compensate']],
  ['Vitamin D deficiency',['Gut absorption falls','Calcium tends low','PTH rises secondarily','Bone softens: osteomalacia']],
  ['Laboratory pattern',['PTH high','Calcium low or normal','Phosphate high in CKD','Alkaline phosphatase up']]],
 'High PTH here is compensation, not autonomy',
 ["Secondary hyperparathyroidism is compensation, not autonomy. The glands respond appropriately to a chronic tendency toward low calcium, so P T H rises while calcium is low or normal. The commonest setting is chronic kidney disease, where failing kidneys retain phosphate and cannot make enough calcitriol, the active vitamin D.",
  "Retained phosphate binds calcium and further suppresses calcitriol production, while low calcitriol reduces gut calcium absorption. Blood calcium threatens to fall, chief cells sense it, and all four glands hypertrophy under constant stimulation. Over years this drives renal osteodystrophy, vascular calcification, itching, and bone pain.",
  "Vitamin D deficiency from poor intake, malabsorption, or little sunlight produces a similar compensatory rise, with soft poorly mineralized bone called osteomalacia in adults. Laboratory clues are high P T H, low or normal calcium, and in kidney disease high phosphate, separating secondary from primary disease."]);

S('Tertiary disease','Tertiary disease: compensation escapes',
 [['Long stimulation',['Years of secondary drive','Glands become autonomous','Set point shifts upward','Hypercalcemia appears']],
  ['After transplant',['Kidney function improves','PTH stays very high','Calcium climbs high','Glands fail to switch off']],
  ['Treatment logic',['Treat underlying cause','Calcimimetics sometimes','Surgery if severe','Subtotal parathyroidectomy']]],
 'Tertiary means autonomous after years of drive',
 ["Tertiary hyperparathyroidism develops after years of secondary stimulation, usually in advanced kidney disease. Chronically overworked glands become autonomous, with nodular hyperplasia and a shifted calcium set point. Now P T H remains very high even when calcium rises above normal, so the pattern begins mimicking primary disease.",
  "It is often unmasked after kidney transplantation. The new kidney excretes phosphate and makes calcitriol again, yet enlarged autonomous glands keep secreting P T H. Calcium climbs, threatening the graft, bones, and vessels. The history of longstanding secondary disease is the key distinguishing clue in that setting.",
  "Treatment targets the underlying mineral disorder first: phosphate control, vitamin D analogues, and calcimimetics that make the calcium sensor more sensitive. Severe, refractory, or symptomatic tertiary disease may need subtotal parathyroidectomy. The sequence matters for exams: secondary is compensation, tertiary is autonomy after compensation has persisted for years."]);

S('Hypoparathyroidism','Too little PTH: nerves fire easily',
 [['Causes',['Neck surgery injury','Autoimmune destruction','DiGeorge syndrome','Magnesium deficiency']],
  ['Signs of tetany',['Perioral tingling','Carpopedal spasm','Chvostek sign','Trousseau sign']],
  ['Laboratory pattern',['Calcium low','Phosphate high','PTH low','QT interval prolonged']]],
 'Low calcium makes membranes hyperexcitable',
 ["Hypoparathyroidism is deficient P T H secretion or action, most commonly after thyroid or parathyroid neck surgery injures or removes the glands. Autoimmune destruction, DiGeorge syndrome with absent glands, infiltrative disease, and severe magnesium deficiency also cause it. Magnesium matters because it is required for P T H release.",
  "Low ionized calcium lowers the threshold for nerve firing, so membranes become hyperexcitable. Patients report perioral and fingertip tingling, muscle cramps, and carpopedal spasm. Tapping the facial nerve causing facial twitching is Chvostek sign, while inflating a blood pressure cuff provoking hand spasm is Trousseau sign.",
  "Laboratory results show low calcium, high phosphate, and low P T H, because without P T H the kidney cannot waste phosphate or conserve calcium properly. The electrocardiogram shows a prolonged Q T interval, risking arrhythmia. Chronic disease can calcify basal ganglia and cause cataracts, so treatment uses calcium and calcitriol."]);

S('Pseudohypoparathyroidism','Hormone present, tissue deaf to it',
 [['GNAS defect',['Gs alpha signaling fails','PTH receptor cannot signal','Kidney resists PTH','Calcium low, PTH high']],
  ['Albright phenotype',['Short stature','Round face, obesity','Short 4th metacarpal','Subcutaneous ossification']],
  ['Imprinting twist',['Maternal copy matters','Kidney uses maternal','Paternal: phenotype only','No hormone resistance']]],
 'Pseudohypo: high PTH, low calcium, resistance',
 ["Pseudohypoparathyroidism looks like hypoparathyroidism clinically, with low calcium and high phosphate, but P T H is high rather than low. The defect is end organ resistance, usually from loss of function in G N A S, which encodes the stimulatory G protein alpha subunit needed by the P T H receptor.",
  "Many patients show Albright hereditary osteodystrophy: short stature, round face, obesity, shortened fourth metacarpal, and subcutaneous ossifications. That phenotype reflects G N A S haploinsufficiency in many tissues. Resistance may extend to other hormones using the same signaling pathway, including thyroid stimulating hormone, causing hypothyroidism in some patients.",
  "Genomic imprinting creates the classic twist. In kidney, mainly the maternal G N A S copy is expressed, so inheriting the defect from mother causes hormone resistance plus phenotype. Inheriting it from father gives the phenotype without renal resistance, sometimes called pseudopseudohypoparathyroidism. Parent of origin therefore changes the disease."]);

S('Malignancy and PTHrP','Cancer can mimic PTH without PTH',
 [['PTHrP secretion',['Squamous lung cancer','Breast, renal cancers','Acts on PTH receptor','PTH itself suppressed']],
  ['Humoral hypercalcemia',['Calcium often very high','Phosphate often low','Rapid onset, ill patient','No bone metastases needed']],
  ['Why it works',['PTHrP resembles PTH','Bone resorption rises','Kidney saves calcium','Tumor is the source']]],
 'High calcium, low PTH: think malignancy',
 ["Humoral hypercalcemia of malignancy is driven by parathyroid hormone related protein, P T H r P, secreted by tumors such as squamous cell lung cancer, breast cancer, and renal cell carcinoma. Its amino terminal end resembles P T H closely enough to activate the same receptor in bone and kidney.",
  "Bone resorption rises and renal calcium conservation increases, so calcium can climb rapidly to dangerous levels, often with low phosphate. Crucially, measured P T H itself is suppressed, because healthy parathyroid glands sense hypercalcemia and switch off. That suppressed P T H separates this from primary hyperparathyroidism.",
  "No bone metastases are required, because the tumor hormone travels through blood, hence humoral. Patients are often visibly ill with weight loss and a known or discoverable cancer, unlike the slow incidental course of a parathyroid adenoma. Treating calcium urgently and treating the tumor are both essential."]);

SC.push(CHECK(2,[
 ['Secondary vs tertiary clue?','Calcium low, then high',"Checkpoint two. Pause and answer. First: how do secondary and tertiary disease differ in calcium? The answer: secondary compensation keeps calcium low or normal despite high P T H, while tertiary autonomy after years of prolonged stimulation pushes calcium high, closely mimicking primary disease in practice."],
 ['Chvostek and Trousseau mean?','Tetany from low calcium',"Second: what do Chvostek and Trousseau signs indicate? The answer: neuromuscular hyperexcitability, or tetany, from low ionized calcium, classically after neck surgery removes or injures parathyroids. Tapping the facial nerve or inflating a cuff provokes spasm because nerve membranes fire far too easily when ionized calcium falls."],
 ['High Ca, suppressed PTH?','Malignancy, PTHrP likely',"Third: calcium is very high but P T H is suppressed in a patient with squamous lung cancer. The answer: humoral hypercalcemia from tumor P T H r P activating the P T H receptor. The glands are behaving correctly; the tumor hormone is driving bone resorption."]]));

S('Myeloma and vitamin D','Other roads to high calcium',
 [['Multiple myeloma',['Osteoclast activating factors','Punched out bone lesions','Anemia, renal failure','PTH suppressed']],
  ['Vitamin D excess',['Granulomas make calcitriol','Sarcoidosis classic','Lymphoma also possible','Gut absorption rises']],
  ['Other causes',['Thiazides, lithium','Immobilization','Milk alkali, excess intake','Hyperthyroidism mild']]],
 'Suppressed PTH opens a wide differential',
 ["Multiple myeloma raises calcium through local osteoclast activating factors released in marrow, including R A N K L driven signaling from malignant plasma cells. The result is punched out lytic bone lesions without sclerotic rims, plus anemia, renal failure, bone pain, and a monoclonal protein. P T H is suppressed.",
  "Excess active vitamin D is another suppressed P T H pathway. In sarcoidosis and other granulomatous diseases, macrophages express the activating enzyme outside normal feedback control, producing calcitriol that increases gut absorption. Some lymphomas do the same. Vitamin D intoxication from supplements instead raises the storage form markedly.",
  "A practical differential also includes thiazide diuretics reducing urine calcium, lithium shifting the sensor set point, prolonged immobilization accelerating bone resorption, excessive calcium and alkali intake, and mild hypercalcemia in hyperthyroidism. Always pair calcium with P T H first; that one branch point organizes the entire search."]);

S('MEN link and approach','MEN links glands that seem separate',
 [['MEN 1',['Parathyroid hyperplasia','Pancreatic neuroendocrine','Pituitary adenoma','Menin tumor suppressor']],
  ['MEN 2A',['Medullary thyroid cancer','Pheochromocytoma','Parathyroid hyperplasia','RET proto-oncogene']],
  ['Bedside approach',['Calcium plus PTH first','High PTH: gland driven','Low PTH: search elsewhere','Check phosphate, vitamin D']]],
 'Young hyperplasia: think inherited syndrome',
 ["Multiple endocrine neoplasia type one, M E N one, combines parathyroid hyperplasia, pancreatic neuroendocrine tumors such as gastrinoma or insulinoma, and pituitary adenomas, often prolactinoma. It results from loss of the menin tumor suppressor. Hyperparathyroidism is usually the earliest manifestation, appearing younger and involving multiple glands.",
  "M E N two A combines medullary thyroid carcinoma, pheochromocytoma, and parathyroid hyperplasia, caused by activating R E T mutations. Here medullary thyroid cancer dominates risk, and pheochromocytoma must be excluded before surgery. Parathyroid disease is generally milder than in M E N one but still signals the syndrome.",
  "At the bedside, start every calcium disorder with paired calcium and P T H. High calcium with unsuppressed P T H means parathyroid driven disease, then ask primary, tertiary, familial, or syndromic. High calcium with suppressed P T H means search malignancy, myeloma, vitamin D, drugs, and immobilization instead."]);

SC.push({title:'Comparing calcium disorders',steps:[
 "Use this comparison to lock in the patterns. Primary disease has high calcium with unsuppressed P T H and usually a single adenoma. Secondary disease has high P T H compensating for low or normal calcium, most often from kidney failure or vitamin D deficiency, with phosphate depending on the cause.",
 "Tertiary disease is autonomy after years of secondary drive, so calcium finally rises high. Hypoparathyroidism after neck surgery gives low calcium, high phosphate, and low P T H with tetany signs. Pseudohypoparathyroidism gives the same calcium and phosphate but high P T H, because tissues resist the hormone.",
 "Malignancy flips the pattern again: calcium high, P T H suppressed, driven by P T H r P, myeloma osteoclast factors, or excess calcitriol from granulomas. If you can place any patient on this table from calcium, phosphate, and P T H alone, the differential becomes orderly rather than memorized."],
 html:()=>TABLE('Calcium disorders compared',['Condition','Calcium / PTH','Key clue'],
  [['Primary hyperpara','Ca high, PTH high','Single adenoma, stones',0],
   ['Secondary hyperpara','Ca low-normal, PTH high','Kidney failure, vit D low',0],
   ['Tertiary hyperpara','Ca high, PTH very high','Years of secondary drive',1],
   ['Hypoparathyroid','Ca low, PTH low','Post-surgery, tetany',1],
   ['Pseudohypopara','Ca low, PTH high','GNAS, short metacarpal',2],
   ['Malignancy','Ca high, PTH suppressed','PTHrP, myeloma, calcitriol',2]],
  'Calcium plus PTH sorts the differential')});
SC.push({title:'Summary: calcium logic',steps:[
 "Summarize the physiology first. P T H defends blood calcium by resorbing bone through R A N K L, conserving calcium and wasting phosphate in kidney, and raising calcitriol to absorb more from gut. The calcium sensing receptor closes the feedback loop, so every disorder is feedback working, failing, or bypassed.",
 "Then sort by hormone level. Unsuppressed P T H with high calcium means adenoma, hyperplasia, tertiary autonomy, familial sensing defects, lithium, or M E N syndromes. Suppressed P T H with high calcium means cancer, myeloma, vitamin D excess, granulomas, thiazides, or immobilization. That branch point prevents diagnostic wandering.",
 "Finally, low calcium splits by P T H as well: low hormone after surgery causes tetany with Chvostek and Trousseau signs, while high hormone with resistance points to G N A S pseudohypoparathyroidism. Keep stones, bones, groans, and moans beside these patterns, and the whole topic becomes one coherent story."],
 html:()=>TABLE('Parathyroid at a glance',['Piece','Mechanism','Clue'],
  [['PTH physiology','Bone, kidney, gut','Ca up, phosphate down',0],
   ['Primary adenoma','Autonomous secretion','Stones, bones, groans',0],
   ['Secondary / tertiary','Compensate, then escape','Kidney disease history',1],
   ['Hypoparathyroid','Too little hormone','Tetany, prolonged QT',1],
   ['Pseudohypopara','GNAS resistance','Albright phenotype',2],
   ['MEN 1 and 2A','Inherited gland tumors','Young, multigland disease',2]],
  'Feedback logic explains every pattern')});

const Q=[
 {q:"A postmenopausal woman has high calcium, low phosphate, and elevated PTH. Most likely cause?",o:["Single parathyroid adenoma","PTHrP secreting lung cancer","Multiple myeloma","Sarcoidosis with excess calcitriol","Thiazide induced hypercalcemia"],a:0,w:"Primary hyperparathyroidism is most often a single benign adenoma, with unsuppressed PTH and phosphate wasting. Malignancy, myeloma, and granulomas suppress PTH."},
 {q:"How does PTH raise calcium from bone?",o:["Stimulating osteoblast RANKL, recruiting osteoclasts","Directly dissolving hydroxyapatite crystals","Blocking osteoblast activity completely","Increasing intestinal osteoclast migration","Suppressing calcitriol production"],a:0,w:"PTH acts on osteoblast lineage cells to raise RANKL, which activates osteoclasts to resorb bone and release calcium and phosphate."},
 {q:"Chronic kidney disease with low-normal calcium, high phosphate, and high PTH indicates:",o:["Secondary hyperparathyroidism","Primary hyperparathyroidism","Pseudohypoparathyroidism","Humoral hypercalcemia of malignancy","Familial hypocalciuric hypercalcemia"],a:0,w:"Failing kidneys retain phosphate and make less calcitriol, so glands compensate with high PTH while calcium stays low or normal."},
 {q:"After years of secondary disease and kidney transplant, calcium and PTH are both very high. Diagnosis?",o:["Tertiary hyperparathyroidism","Hypoparathyroidism","Vitamin D intoxication","Milk alkali syndrome","Pseudopseudohypoparathyroidism"],a:0,w:"Chronically stimulated glands become autonomous; after transplant they fail to switch off and drive hypercalcemia."},
 {q:"Two days after thyroidectomy, a patient has perioral tingling and carpopedal spasm when a cuff inflates. Cause?",o:["Hypoparathyroidism with low calcium","Primary hyperparathyroidism","PTHrP secretion","Excess calcitriol","Hyperthyroidism"],a:0,w:"Surgical parathyroid injury lowers PTH and calcium, causing tetany; cuff induced spasm is Trousseau sign."},
 {q:"Low calcium, high phosphate, high PTH, short fourth metacarpal, and round face suggest:",o:["Pseudohypoparathyroidism from GNAS defect","DiGeorge syndrome","Parathyroid carcinoma","Secondary hyperparathyroidism from CKD","Sarcoidosis"],a:0,w:"GNAS loss causes PTH resistance with Albright hereditary osteodystrophy features, so PTH is high despite hypocalcemia."},
 {q:"Squamous lung cancer, calcium 14 mg/dL, phosphate low, PTH suppressed. Mechanism?",o:["Tumor PTHrP activates PTH receptor","Parathyroid adenoma autonomy","Granuloma calcitriol excess","Myeloma osteoclast factors","Lithium shifting calcium sensor"],a:0,w:"Humoral hypercalcemia of malignancy is driven by PTHrP; native PTH is suppressed by hypercalcemia."},
 {q:"Punched out lytic lesions, anemia, renal failure, hypercalcemia, and suppressed PTH point to:",o:["Multiple myeloma","Primary hyperparathyroidism","MEN 1","Pseudohypoparathyroidism","Vitamin D deficiency"],a:0,w:"Myeloma plasma cells activate osteoclasts locally, causing lytic lesions and hypercalcemia with suppressed PTH."},
 {q:"Sarcoidosis causes hypercalcemia mainly by:",o:["Macrophage production of calcitriol","PTHrP secretion by granulomas","Parathyroid hyperplasia","Renal phosphate retention","Osteoclast RANKL from plasma cells"],a:0,w:"Granuloma macrophages express 1-alpha hydroxylase outside feedback, raising calcitriol and gut calcium absorption; PTH is suppressed."},
 {q:"Young patient with multigland parathyroid hyperplasia, gastrinoma, and prolactinoma has:",o:["MEN 1, menin loss","MEN 2A, RET activation","MEN 2B, RET activation","Familial hypocalciuric hypercalcemia","DiGeorge syndrome"],a:0,w:"MEN 1 combines parathyroid, pancreatic neuroendocrine, and pituitary tumors from menin tumor suppressor loss."}
];
const V=[
 {t:"Kidney stones and fatigue",s:"A 58-year-old woman has recurrent calcium kidney stones, constipation, and low mood. Calcium is high, phosphate low, PTH elevated, and urine calcium high.",q:"Most likely diagnosis and cause?",o:["Primary hyperparathyroidism from single adenoma","Humoral hypercalcemia from PTHrP","Secondary hyperparathyroidism from CKD","Pseudohypoparathyroidism","Sarcoidosis"],a:0,w:["Stones, groans, and psychiatric overtones with unsuppressed PTH fit primary disease, usually one adenoma.","PTHrP suppresses native PTH, unlike this elevated value.","Secondary disease keeps calcium low or normal.","Pseudohypoparathyroidism causes low calcium with resistance.","Sarcoid calcitriol excess suppresses PTH."]},
 {t:"Spasm after neck surgery",s:"A 44-year-old man develops fingertip tingling and facial twitching when tapped over the facial nerve, one day after total thyroidectomy. Calcium is low, phosphate high, PTH low, QT prolonged.",q:"What sign and diagnosis are shown?",o:["Chvostek sign in hypoparathyroidism","Trousseau sign in hyperparathyroidism","Chvostek sign in pseudohypoparathyroidism","Tetany from hypercalcemia","Carpopedal spasm from PTHrP"],a:0,w:["Facial twitching on tapping is Chvostek sign; surgical gland injury causes low PTH hypocalcemia and tetany.","Trousseau uses a blood pressure cuff, and hyperparathyroidism raises calcium.","Pseudohypoparathyroidism has high PTH, not low.","High calcium causes groans and confusion, not tetany.","PTHrP raises calcium and suppresses PTH."]},
 {t:"Dialysis patient, calcium climbs",s:"A 62-year-old woman on dialysis for eight years had high PTH with low-normal calcium. After transplant, calcium rises to 12.5 mg/dL and PTH remains markedly elevated.",q:"Best explanation?",o:["Tertiary hyperparathyroidism, autonomous glands","New single parathyroid adenoma only","Vitamin D deficiency worsening","Hypoparathyroidism from transplant surgery","Myeloma with suppressed PTH"],a:0,w:["Years of secondary stimulation made glands autonomous; restored kidney function unmasked hypercalcemia.","A new adenoma would not explain the long secondary history and multigland drive.","Vitamin D deficiency lowers calcium and causes secondary, not tertiary, patterns.","Hypoparathyroidism gives low calcium and low PTH.","Myeloma suppresses PTH rather than raising it markedly."]},
 {t:"Cancer with severe hypercalcemia",s:"A 70-year-old smoker with squamous cell lung cancer has confusion, dehydration, calcium 15 mg/dL, low phosphate, suppressed PTH, and elevated PTHrP. No bone metastases are seen.",q:"Mechanism of hypercalcemia?",o:["Humoral hypercalcemia via PTHrP","Primary hyperparathyroidism","Granulomatous calcitriol excess","Tertiary hyperparathyroidism","Familial hypocalciuric hypercalcemia"],a:0,w:["Tumor PTHrP activates PTH receptors in bone and kidney without metastases; native PTH is suppressed.","Primary disease has unsuppressed PTH and slower course.","Granulomas raise calcitriol, not PTHrP, and fit sarcoidosis.","Tertiary disease follows years of secondary hyperparathyroidism with high PTH.","Familial hypocalciuric disease is mild, lifelong, with low urine calcium."]}
];
ANIM.lesson({slug:"parathyroid-calcium",audio:1,les:["p-calcium","p-pitpara"],title:"Parathyroid and calcium disorders",
 crumb:"Pathology · Endocrine",lede:"How parathyroid hormone defends blood calcium, and what happens when glands overwork, compensate, fail, or are bypassed by cancer. Covers primary, secondary, and tertiary hyperparathyroidism, hypoparathyroidism, pseudohypoparathyroidism, malignancy related hypercalcemia, and MEN syndromes.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>PTH physiology</td><td>Bone resorption via RANKL, renal calcium saving and phosphate wasting, calcitriol driven gut absorption; calcium up, phosphate down</td></tr>
<tr><td>Primary hyperparathyroidism</td><td>Single adenoma in about 85 percent; high calcium, unsuppressed PTH; stones, bones, groans, moans</td></tr>
<tr><td>Secondary</td><td>Compensation for CKD or vitamin D deficiency; PTH high, calcium low or normal, phosphate high in CKD</td></tr>
<tr><td>Tertiary</td><td>Autonomy after years of secondary drive; calcium and PTH both high, often unmasked after transplant</td></tr>
<tr><td>Hypoparathyroidism</td><td>Usually post-surgical; low calcium, high phosphate, low PTH; Chvostek, Trousseau, prolonged QT</td></tr>
<tr><td>Pseudohypoparathyroidism</td><td>GNAS resistance; low calcium, high PTH, Albright phenotype, maternal imprinting determines resistance</td></tr>
<tr><td>Malignancy</td><td>PTHrP humoral effect, myeloma osteoclast factors, granuloma or lymphoma calcitriol; PTH suppressed</td></tr>
<tr><td>MEN 1</td><td>Parathyroid hyperplasia, pancreatic neuroendocrine tumors, pituitary adenoma; menin loss</td></tr>
<tr><td>MEN 2A</td><td>Medullary thyroid carcinoma, pheochromocytoma, parathyroid hyperplasia; RET activation</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Pair calcium with PTH.</b> Unsuppressed PTH means gland driven; suppressed PTH means search cancer, myeloma, vitamin D, and drugs.</div>
<div class="pearl"><b>Normal PTH can be abnormal.</b> During hypercalcemia healthy glands suppress, so a normal value still points to primary disease.</div>
<div class="pearl"><b>Low calcium splits by PTH.</b> Low hormone is gland failure with tetany; high hormone is resistance from GNAS or compensation.</div></div>`,quiz:Q,cases:V});
