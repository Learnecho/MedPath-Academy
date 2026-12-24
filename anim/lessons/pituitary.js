/* Animated lesson: Pituitary gland (MedPath Pathology). Original content. */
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

S('Two lobes, two jobs','A small gland with two different jobs',
 [['Anterior pituitary',['hormones made here','GH and prolactin','ACTH and TSH','FSH and LH']],
  ['Posterior pituitary',['nerve endings release','ADH for water','oxytocin for labor','made in hypothalamus']],
  ['Stalk connection',['portal blood vessels','releasing hormones','dopamine blocks','prolactin release']]],
 'Anterior makes hormones; posterior releases them',
 ["The pituitary sits in the sella turcica below the hypothalamus, close to the optic chiasm above and cavernous sinuses at the sides. That crowded neighborhood explains why even a benign growth here can disturb vision, eye movement, and several hormone systems at the same time in one patient.",
  "The anterior lobe is glandular tissue that manufactures growth hormone, prolactin, A C T H, T S H, and the gonadotropins F S H and L H. Hypothalamic releasing hormones reach it through portal blood vessels in the stalk, while dopamine traveling the same route normally keeps prolactin secretion restrained.",
  "The posterior lobe is different because it is neural tissue, essentially an extension of the hypothalamus down the stalk. It does not manufacture its hormones; nerve cell bodies above make A D H and oxytocin, send them down axons, and release them from posterior terminals into the blood."]);

S('Adenomas and prolactinoma','Adenomas: one cell line escapes control',
 [['Pituitary adenoma',['usually benign clone','micro under 10 mm','macro 10 mm or more','functioning or silent']],
  ['Prolactinoma',['most common type','galactorrhea','amenorrhea, infertility','low libido in men']],
  ['Why prolactin rises',['tumor secretion','stalk compression','less dopamine delivery','pregnancy, drugs too']]],
 'Prolactinoma is the most common functioning adenoma',
 ["Most pituitary tumors are benign adenomas arising from one anterior cell type, so the clinical picture follows whichever hormone that clone secretes. Small microadenomas usually declare themselves through hormone excess, whereas larger macroadenomas also compress nearby structures and can suppress the remaining normal gland tissue around them.",
  "Prolactinoma is the most common functioning pituitary adenoma. Excess prolactin stimulates milk production, causing galactorrhea, and suppresses gonadotropin release, causing amenorrhea and infertility in women and reduced libido, erectile dysfunction, and infertility in men. Bone loss can follow prolonged sex hormone deficiency in either sex.",
  "Prolactin can also rise without a prolactinoma when any mass compresses the stalk and interrupts dopamine delivery, releasing normal lactotroph cells from inhibition. That stalk effect usually produces modest elevation, while a true prolactinoma often gives much higher levels, although pregnancy, medications, and hypothyroidism must also be considered."]);

S('Growth hormone excess','Growth hormone excess remodels the body',
 [['Before puberty',['growth plates open','gigantism','very tall stature','proportional growth']],
  ['After puberty',['growth plates closed','acromegaly','large jaw and hands','coarse facial features']],
  ['Systemic effects',['insulin resistance','hypertension, apnea','arthropathy, sweating','colon polyp risk']]],
 'Timing decides gigantism versus acromegaly',
 ["Growth hormone acts largely through I G F 1 made in the liver, driving growth of bone, cartilage, and soft tissues throughout the body. A growth hormone secreting adenoma therefore produces a slowly progressive overgrowth syndrome that patients and families may notice only by comparing old photographs over several years.",
  "If excess begins before puberty while growth plates remain open, long bones lengthen and the child develops gigantism with extreme tall stature. If excess begins in adult life after the plates have fused, height changes little, but the jaw, brow, hands, feet, and internal organs enlarge in acromegaly.",
  "Acromegaly is more than appearance, because excess growth hormone antagonizes insulin and promotes hypertension, sleep apnea, joint damage, excessive sweating, and cardiac hypertrophy. Enlarged rings, shoes, and dental spacing are classic clues, and an elevated I G F 1 followed by failure of glucose to suppress growth hormone confirms it."]);

S('ACTH and other adenomas','ACTH excess drives cortisol excess',
 [['Corticotroph adenoma',['ACTH secretion','bilateral adrenal growth','Cushing disease','often microadenoma']],
  ['Cushing features',['central weight gain','purple striae, bruising','proximal weakness','hyperglycemia, hypertension']],
  ['Other adenomas',['TSH: hyperthyroid','gonadotroph: often silent','null cell: mass effect','hormone panel sorts it']]],
 'Pituitary ACTH excess is Cushing disease',
 ["A corticotroph adenoma secretes excess A C T H, which stimulates both adrenal glands to overproduce cortisol. When the source is pituitary, the syndrome is called Cushing disease, distinguishing it from cortisol excess caused by an adrenal tumor, ectopic A C T H production, or prescribed glucocorticoid medication.",
  "Sustained cortisol excess redistributes fat centrally, thins skin, weakens proximal muscles, raises blood pressure and glucose, and suppresses immunity and bone formation. Patients may show a rounded face, dorsocervical fat, wide purple striae, easy bruising, and poor wound healing, a pattern quite different from simple generalized obesity.",
  "Less common adenomas complete the picture: thyrotroph tumors secrete T S H and cause hyperthyroidism with inappropriately high T S H, while gonadotroph and null cell tumors often secrete little effective hormone and present mainly through mass effect. A full pituitary hormone panel therefore matters before treatment decisions."]);

S('Mass effect','Mass effect: pressure on the optic chiasm',
 [['Upward growth',['optic chiasm pressure','crossing nasal fibers','bitemporal hemianopia','outer fields lost']],
  ['Sideways growth',['cavernous sinus','cranial nerves III, IV, VI','double vision','facial numbness possible']],
  ['Downward, gland loss',['sella expansion','headache','hypopituitarism','stalk effect prolactin']]],
 'Bitemporal hemianopia points to the chiasm',
 ["As a macroadenoma expands upward out of the sella, it presses on the optic chiasm sitting directly above the gland. Fibers from the nasal half of each retina cross in the chiasm and carry information from the temporal visual fields, so those crossing fibers are injured first by compression.",
  "The result is bitemporal hemianopia, loss of the outer visual field in both eyes, sometimes described as tunnel-like difficulty seeing cars approaching from the side. Because the loss begins gradually and symmetrically, formal visual field testing often reveals far more than the patient had consciously noticed beforehand.",
  "Sideways expansion into the cavernous sinus can affect the third, fourth, and sixth cranial nerves and cause double vision, while compression of normal gland and stalk causes hypopituitarism and modest prolactin elevation. Headache from dural stretching may accompany these findings, especially when growth or bleeding is rapid."]);

SC.push(CHECK(1,[
 ['Most common functioning adenoma?','Prolactinoma',"Checkpoint one. Pause and answer each question before the answer appears. First: what is the most common functioning pituitary adenoma, causing galactorrhea and infertility? The answer: prolactinoma, a lactotroph adenoma whose prolactin excess also suppresses gonadotropin release and sex hormone production in women and men."],
 ['Outer visual fields lost: lesion?','Optic chiasm compression',"Second: a patient loses the outer visual field in both eyes, bumping into door frames on either side. Which structure is being compressed, and by what growing lesion below it? The answer: the optic chiasm, compressed from below by an expanding pituitary macroadenoma, injuring crossing nasal retinal fibers and producing bitemporal hemianopia."],
 ['Pituitary ACTH excess is called?','Cushing disease',"Third: cortisol excess is traced to a pituitary adenoma secreting A C T H. What specific name distinguishes this from other causes of Cushing syndrome? The answer: Cushing disease, reserved for the pituitary source, as opposed to adrenal tumors, ectopic A C T H, or steroid medication."]]));

S('Hypopituitarism','Hypopituitarism: hormones fail in order',
 [['Typical order lost',['GH first','LH and FSH next','TSH after that','ACTH later']],
  ['Clinical clues',['fatigue, low libido','infertility, amenorrhea','cold intolerance','hypotension if ACTH low']],
  ['Important exception',['prolactin may rise','stalk compression','dopamine cannot arrive','not true secretion']]],
 'GH fails first; ACTH failure is most dangerous',
 ["When a tumor, surgery, radiation, or infarction destroys anterior pituitary tissue, hormones are typically lost in a predictable sequence rather than all at once. Growth hormone deficiency appears first, followed by gonadotropins, then T S H, and finally A C T H, with prolactin deficiency generally occurring last of all.",
  "Each loss adds its own picture: growth failure in children, infertility and low libido from gonadotropin loss, fatigue and cold intolerance from secondary hypothyroidism, and nausea, hypotension, and hypoglycemia when A C T H and cortisol finally fall. Cortisol deficiency is the component that can become life threatening quickly.",
  "One apparent exception helps localize the lesion: prolactin often rises rather than falls when the stalk is compressed, because dopamine inhibition cannot reach otherwise healthy lactotroph cells. So a large nonfunctioning mass with low target hormones but modestly raised prolactin fits stalk effect rather than prolactinoma."]);

S('Sheehan syndrome','Sheehan syndrome: infarction after childbirth',
 [['Setting',['severe postpartum bleed','hypotension, shock','pregnant gland enlarged','vulnerable blood supply']],
  ['Mechanism',['anterior lobe infarction','ischemic necrosis','posterior usually spared','scarring over time']],
  ['Presentation',['failure to lactate','amenorrhea persists','fatigue, cold intolerance','later adrenal failure']]],
 'No lactation after postpartum hemorrhage: think Sheehan',
 ["During pregnancy the anterior pituitary enlarges, largely from lactotroph hyperplasia preparing for breastfeeding, while its blood supply remains relatively tenuous through the portal system. That combination leaves the gland unusually vulnerable to ischemia if blood pressure falls sharply during or immediately after delivery in a complicated childbirth.",
  "Sheehan syndrome follows severe postpartum hemorrhage with hypotension, causing ischemic necrosis of the anterior lobe. The posterior lobe usually survives because it receives a more direct arterial blood supply, which is why diabetes insipidus is uncommon even when anterior hormone failure becomes extensive after the event.",
  "The earliest clue is often failure to lactate, because prolactin producing cells have died, followed by persistent amenorrhea and later features of hypothyroidism and adrenal insufficiency. Symptoms may evolve over months or years as scarring replaces necrotic tissue, so the obstetric history is the key diagnostic thread."]);

S('Pituitary apoplexy','Apoplexy: sudden hemorrhage into an adenoma',
 [['Trigger setting',['existing adenoma','sudden hemorrhage','or infarction','rapid gland swelling']],
  ['Abrupt symptoms',['thunderclap headache','vision loss','double vision','vomiting, meningism']],
  ['Danger and action',['acute cortisol failure','hypotension, shock','urgent steroids','urgent imaging, surgery']]],
 'Sudden headache plus vision loss: pituitary apoplexy',
 ["Pituitary apoplexy is sudden hemorrhage or infarction, usually within a preexisting adenoma that the patient may not even know about. The gland swells abruptly inside the confined sella, so a chronic slow growing tumor converts within hours into an acute compressive and endocrine emergency requiring immediate recognition.",
  "Patients typically present with sudden severe headache, often with vomiting, visual field loss or reduced acuity from chiasmal compression, and double vision from cavernous sinus nerve involvement. Neck stiffness and fever can mimic meningitis or subarachnoid hemorrhage, making urgent pituitary imaging essential when this pattern appears.",
  "The immediate danger is acute A C T H deficiency causing cortisol collapse, hypotension, and shock, so stress dose glucocorticoids should not wait for complete endocrine testing. Urgent magnetic resonance imaging, ophthalmology assessment, and neurosurgical decompression are considered promptly, especially when vision is deteriorating or consciousness is impaired."]);

S('Craniopharyngioma','Craniopharyngioma: a childhood suprasellar tumor',
 [['Origin and age',['Rathke pouch remnant','children, bimodal age','above the sella','adamantinomatous type']],
  ['Tumor features',['cystic and solid','calcification common','cholesterol rich fluid','wet keratin nodules']],
  ['Effects',['growth failure','diabetes insipidus','bitemporal hemianopia','hydrocephalus possible']]],
 'Calcified suprasellar cyst in a child: craniopharyngioma',
 ["Craniopharyngioma arises from remnants of Rathke pouch, the embryonic structure that forms the anterior pituitary, and typically grows above the sella near the stalk and hypothalamus. The adamantinomatous type predominates in children, with a second smaller peak in older adults, and it is benign histologically but locally troublesome.",
  "These tumors are often partly cystic and partly solid, and calcification is a hallmark, especially in childhood cases, helping distinguish them from pituitary adenomas on imaging. The cyst fluid is classically dark and cholesterol rich, and microscopy shows palisading epithelium with nodules of wet keratin debris.",
  "Because of its suprasellar position, craniopharyngioma commonly causes growth failure and hypopituitarism, diabetes insipidus from stalk or hypothalamic involvement, and bitemporal visual loss from chiasmal pressure. Complete removal is difficult without injuring the hypothalamus, so recurrence and long term endocrine replacement are frequent management challenges."]);

S('Diabetes insipidus','Diabetes insipidus: water escapes the kidney',
 [['ADH normally',['insert aquaporins','collecting duct','water reabsorbed','urine concentrated']],
  ['When ADH effect fails',['large dilute urine','polyuria, polydipsia','nocturia','hypernatremia risk']],
  ['Central causes',['head trauma, surgery','tumor, craniopharyngioma','autoimmune, genetic','ADH not released']]],
 'Dilute polyuria means ADH action is missing',
 ["A D H, also called vasopressin, is released from the posterior pituitary when plasma osmolality rises, and it inserts aquaporin water channels into collecting duct cells. Water then leaves the tubular fluid and returns to the blood, concentrating the urine and protecting plasma sodium from rising too high.",
  "Diabetes insipidus is failure of that water conservation system, producing large volumes of dilute urine with compensatory thirst and polydipsia. If thirst or access to water is impaired, dehydration and hypernatremia develop quickly, distinguishing this water diuresis from the glucose driven osmotic diuresis of diabetes mellitus.",
  "In central diabetes insipidus the problem is inadequate A D H release from hypothalamic or posterior pituitary injury, as after head trauma, pituitary surgery, tumors such as craniopharyngioma, or autoimmune destruction. The kidney itself is capable of responding; it simply never receives enough hormonal signal to concentrate urine."]);

SC.push(CHECK(2,[
 ['Hormone lost first in hypopituitarism?','Growth hormone',"Checkpoint two. Pause and answer. First: when anterior pituitary function fails progressively, which hormone is typically lost first, before gonadotropins, T S H, and A C T H? The answer: growth hormone, with A C T H loss coming later but carrying the greatest immediate danger."],
 ['No lactation after postpartum bleed?','Sheehan syndrome',"Second: after severe postpartum hemorrhage with prolonged low blood pressure, a woman cannot lactate and her periods never return in the following months. What syndrome explains this pattern of anterior hormone failure? The answer: Sheehan syndrome, ischemic necrosis of the enlarged anterior pituitary during hypotension, with the posterior lobe usually spared by its direct arterial supply."],
 ['Calcified suprasellar cyst, child?','Craniopharyngioma',"Third: a child with growth failure, excessive thirst, and visual loss is found to have a calcified cystic suprasellar tumor above the sella. What is the most likely diagnosis here? The answer: adamantinomatous craniopharyngioma, arising from Rathke pouch remnants, often cystic with cholesterol rich fluid and wet keratin nodules seen on microscopy."]]));

S('Central versus nephrogenic DI','Central versus nephrogenic: test the response',
 [['Nephrogenic DI',['kidney resists ADH','lithium, hypercalcemia','hypokalemia, genetics','ADH level normal, high']],
  ['Water deprivation',['urine stays dilute','in both forms','plasma osmolality rises','then give desmopressin']],
  ['Desmopressin response',['central: urine concentrates','nephrogenic: little change','guides treatment','treat underlying cause']]],
 'Desmopressin response separates central from nephrogenic',
 ["In nephrogenic diabetes insipidus, A D H is released appropriately but the kidney cannot respond to it, because of receptor or aquaporin defects. Acquired causes include lithium therapy, hypercalcemia, and hypokalemia, while inherited forms usually involve the vasopressin receptor or aquaporin genes and present early in life.",
  "Both forms produce dilute urine, so testing first asks whether urine concentrates when water is withheld under supervision as plasma osmolality rises. In true diabetes insipidus it remains inappropriately dilute, whereas primary polydipsia patients usually concentrate urine once the excess water intake stimulus is removed.",
  "Desmopressin, a synthetic A D H analogue, then separates the two: central disease concentrates urine briskly because the kidney was only missing signal, while nephrogenic disease shows little response. Treatment follows that logic, replacing hormone centrally or removing lithium and correcting calcium and potassium in nephrogenic cases."]);

S('SIADH','SIADH: too much ADH, too little sodium',
 [['Mechanism',['ADH despite low osmolality','water retained','urine concentrated','plasma diluted']],
  ['Causes',['small cell lung cancer','CNS disease, pneumonia','drugs, pain, nausea','postoperative state']],
  ['Clinical picture',['hyponatremia, euvolemic','low serum osmolality','urine sodium not low','confusion, seizures']]],
 'SIADH: concentrated urine with dilute plasma',
 ["S I A D H is inappropriate A D H secretion, meaning vasopressin continues acting even though plasma osmolality is already low and should switch it off. Collecting ducts keep reabsorbing water, urine stays concentrated, and retained water dilutes plasma sodium, producing hyponatremia without major edema or dehydration.",
  "Causes include ectopic A D H production by small cell lung cancer, central nervous system disorders, pneumonia and other lung disease, and drugs that stimulate release or enhance renal action. Pain, nausea, and the postoperative state are common transient triggers that must be separated from persistent underlying causes.",
  "The laboratory pattern is low serum sodium and osmolality with inappropriately concentrated urine and urine sodium that is not low, in a clinically euvolemic patient with normal thyroid and adrenal function. Symptoms follow brain cell swelling, from nausea and confusion to seizures, and overly rapid correction risks osmotic demyelination."]);

SC.push({title:'Comparison: water disorders',steps:[
 "Use this comparison to keep the three water disorders straight by asking one question first: is A D H absent, ignored, or present in excess? Central diabetes insipidus lacks hormone, nephrogenic disease ignores it at the kidney, and S I A D H has too much hormonal action for the plasma osmolality.",
 "Notice how urine concentration mirrors that logic exactly. Both forms of diabetes insipidus produce dilute urine despite rising plasma osmolality, while S I A D H produces concentrated urine despite falling plasma osmolality, which is why paired serum and urine osmolality measurements are so diagnostically powerful together.",
 "Finally, sodium tells you the consequence for plasma: water loss without replacement pushes sodium up in diabetes insipidus, while water retention pushes sodium down in S I A D H. Desmopressin response then separates central from nephrogenic disease when the urine findings alone look identical."],
 html:()=>TABLE('Water disorders compared',['Disorder','Mechanism','Clue'],
  [['Central DI','ADH not released','desmopressin works',0],['Nephrogenic DI','kidney resists ADH','lithium, calcium',0],
   ['SIADH','ADH in excess','low sodium, euvolemic',1],['Primary polydipsia','excess water intake','concentrates on testing',1],
   ['Central DI urine','large and dilute','hypernatremia risk',2],['SIADH urine','small, concentrated','urine sodium not low',2]],
  'Ask: absent, ignored, or excess ADH?')});

SC.push({title:'Summary: pituitary',steps:[
 "Summarize the gland by direction of failure: adenomas cause hormone excess plus mass effect, destruction causes hypopituitarism in a predictable order, and posterior or stalk disease disturbs water balance. Keeping those three directions separate prevents most confusion when a stem mixes visual, endocrine, and electrolyte findings together.",
 "Anchor each classic presentation firmly to its underlying mechanism: prolactinoma with galactorrhea and infertility, acromegaly with enlarging jaw and hands, Cushing disease with central obesity and purple striae, bitemporal hemianopia from chiasmal pressure, Sheehan syndrome after severe postpartum hemorrhage, and apoplexy with sudden headache and vision loss in an adenoma.",
 "Finish with water: diabetes insipidus loses dilute urine because A D H is absent or ignored, while S I A D H retains water and dilutes sodium because A D H acts inappropriately. If you can explain each from first principles, the pituitary becomes a reasoning exercise rather than memorization."],
 html:()=>TABLE('Pituitary gland at a glance',['Piece','Mechanism','Clue'],
  [['Prolactinoma','prolactin excess','galactorrhea, infertility',0],['GH adenoma','IGF-1 excess','acromegaly, gigantism',0],
   ['ACTH adenoma','cortisol excess','Cushing disease',1],['Macroadenoma','chiasm compression','bitemporal hemianopia',1],
   ['Sheehan, apoplexy','infarction, hemorrhage','no lactation; sudden pain',2],['DI versus SIADH','ADH absent or excess','dilute urine; low sodium',2]],
  'Excess, deficiency, mass effect, water: four directions')});

const Q=[
 {q:"What is the most common functioning pituitary adenoma?",o:["Prolactinoma","Growth hormone adenoma","ACTH adenoma","TSH adenoma","Gonadotroph adenoma"],a:0,w:"Prolactinoma is the most common functioning adenoma, causing galactorrhea and hypogonadism from prolactin excess."},
 {q:"A pituitary macroadenoma expanding upward most characteristically causes which visual defect?",o:["Bitemporal hemianopia","Binasal hemianopia","Homonymous hemianopia","Central scotoma","Complete blindness in one eye"],a:0,w:"Upward growth compresses crossing nasal retinal fibers in the optic chiasm, losing both temporal visual fields."},
 {q:"Excess growth hormone beginning after puberty causes:",o:["Acromegaly","Gigantism","Dwarfism","Cushing disease","Galactorrhea"],a:0,w:"After growth plate fusion, excess GH enlarges jaw, hands, feet, and organs as acromegaly rather than increasing height."},
 {q:"Cushing disease specifically refers to cortisol excess caused by:",o:["Pituitary ACTH adenoma","Adrenal cortisol tumor","Ectopic ACTH from lung cancer","Exogenous glucocorticoids","Adrenal hyperplasia alone"],a:0,w:"Cushing disease is the pituitary ACTH-secreting adenoma form of Cushing syndrome."},
 {q:"In progressive hypopituitarism, which hormone is usually lost first?",o:["Growth hormone","ACTH","TSH","Prolactin","ADH"],a:0,w:"GH is typically lost first, then gonadotropins, TSH, and ACTH; prolactin deficiency comes last."},
 {q:"Failure to lactate after severe postpartum hemorrhage suggests:",o:["Sheehan syndrome","Prolactinoma","Pituitary apoplexy","Craniopharyngioma","SIADH"],a:0,w:"Sheehan syndrome is anterior pituitary ischemic necrosis after postpartum hemorrhage and hypotension, so prolactin production fails."},
 {q:"Sudden severe headache, vision loss, and hypotension in a patient with a pituitary adenoma suggests:",o:["Pituitary apoplexy","Sheehan syndrome","Nephrogenic diabetes insipidus","Acromegaly","Stalk effect"],a:0,w:"Apoplexy is hemorrhage or infarction within an adenoma, causing acute mass effect and ACTH deficiency with shock."},
 {q:"A calcified cystic suprasellar tumor in a child is most likely:",o:["Adamantinomatous craniopharyngioma","Prolactinoma","Meningioma","Pituitary carcinoma","Rathke cleft cyst"],a:0,w:"Adamantinomatous craniopharyngioma in children is often cystic and calcified, arising from Rathke pouch remnants."},
 {q:"Urine concentrates briskly after desmopressin in a patient with dilute polyuria. Diagnosis?",o:["Central diabetes insipidus","Nephrogenic diabetes insipidus","SIADH","Primary polydipsia with maximal concentration","Osmotic diuresis"],a:0,w:"In central DI the kidney can respond; replacing missing ADH signal with desmopressin concentrates urine."},
 {q:"Euvolemic hyponatremia with concentrated urine and urine sodium not low suggests:",o:["SIADH","Central diabetes insipidus","Nephrogenic diabetes insipidus","Adrenal insufficiency with volume depletion","Diuretic-induced hypovolemia"],a:0,w:"SIADH retains water under inappropriate ADH action, diluting plasma sodium while urine remains concentrated."}
];
const V=[
 {t:"Galactorrhea and amenorrhea",s:"A 29-year-old woman has milky nipple discharge, amenorrhea for eight months, and infertility. Pregnancy test is negative. Prolactin is markedly elevated and imaging shows an 8 mm pituitary lesion.",q:"What is the most likely diagnosis?",o:["Prolactinoma","Sheehan syndrome","Craniopharyngioma","TSH-secreting adenoma","Pituitary apoplexy"],a:0,
  w:["Correct: marked prolactin elevation with a microadenoma, galactorrhea, and hypogonadism fits prolactinoma.","Sheehan causes prolactin deficiency after postpartum hemorrhage, with failure to lactate, not galactorrhea.","Craniopharyngioma is a suprasellar, often calcified tumor, mainly in children, causing hypopituitarism and DI.","TSH adenoma causes hyperthyroidism with inappropriately high TSH, not isolated hyperprolactinemia.","Apoplexy presents acutely with headache, vision loss, and shock, not chronic galactorrhea."]},
 {t:"Enlarging jaw and rings",s:"A 46-year-old man reports his wedding ring and shoes no longer fit, his jaw protrudes, and he sweats excessively. IGF-1 is elevated and glucose fails to suppress growth hormone.",q:"What is the underlying lesion?",o:["Growth hormone-secreting pituitary adenoma","Prolactinoma","ACTH-secreting adenoma","Craniopharyngioma","Posterior pituitary tumor"],a:0,
  w:["Correct: adult GH excess causes acromegaly with enlarged jaw, hands, and feet and raised IGF-1.","Prolactinoma causes galactorrhea and hypogonadism, not acral enlargement.","ACTH adenoma causes Cushing disease with central obesity, striae, and weakness.","Craniopharyngioma causes hypopituitarism, DI, and visual loss, not GH excess.","Posterior pituitary disease affects ADH and water balance, not growth."]},
 {t:"Child with growth failure",s:"A 9-year-old child has growth failure, excessive thirst with dilute urine, and bitemporal visual loss. Imaging shows a calcified cystic suprasellar mass.",q:"What is the most likely tumor?",o:["Adamantinomatous craniopharyngioma","Prolactinoma","Growth hormone adenoma","ACTH adenoma","Pituitary apoplexy"],a:0,
  w:["Correct: calcified cystic suprasellar tumor in a child with hypopituitarism, DI, and chiasmal signs is craniopharyngioma.","Prolactinoma is an intrasellar adenoma causing hyperprolactinemia, usually without calcified cystic change.","GH adenoma in a child would cause gigantism, the opposite of growth failure.","ACTH adenoma causes Cushing disease, not DI with a calcified suprasellar cyst.","Apoplexy is acute hemorrhage into an adenoma with sudden headache and vision loss."]},
 {t:"Polyuria on lithium",s:"A 58-year-old man taking lithium for years produces 6 liters of dilute urine daily. Urine remains dilute during water deprivation and barely concentrates after desmopressin.",q:"What is the mechanism?",o:["Nephrogenic diabetes insipidus: kidney resistant to ADH","Central diabetes insipidus: ADH not released","SIADH: excess ADH action","Osmotic diuresis from hyperglycemia","Primary polydipsia"],a:0,
  w:["Correct: lithium causes renal ADH resistance, so desmopressin produces little urine concentration.","Central DI would concentrate urine after desmopressin because the kidney can respond.","SIADH causes concentrated urine and hyponatremia, not dilute polyuria.","Osmotic diuresis urine is not maximally dilute and follows hyperglycemia, absent here.","Primary polydipsia usually concentrates urine during water deprivation once intake stops."]}
];
ANIM.lesson({slug:"pituitary",audio:1,les:["p-pitpara"],title:"Pituitary gland",
 crumb:"Pathology · Endocrine",lede:"The pituitary gland in four directions: functioning adenomas such as prolactinoma, acromegaly, and Cushing disease; mass effect with bitemporal hemianopia; hypopituitarism from Sheehan syndrome and apoplexy; and water disorders from diabetes insipidus to SIADH, with craniopharyngioma in children.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Prolactinoma</td><td>Most common functioning adenoma; galactorrhea, amenorrhea, infertility, low libido.</td></tr>
<tr><td>GH adenoma</td><td>Gigantism before puberty, acromegaly after; raised IGF-1, glucose fails to suppress GH.</td></tr>
<tr><td>ACTH adenoma</td><td>Cushing disease: central obesity, purple striae, proximal weakness, hypertension, hyperglycemia.</td></tr>
<tr><td>Mass effect</td><td>Upward growth compresses optic chiasm causing bitemporal hemianopia; sideways affects III, IV, VI.</td></tr>
<tr><td>Hypopituitarism</td><td>Order lost: GH, then LH/FSH, then TSH, then ACTH; prolactin may rise from stalk effect.</td></tr>
<tr><td>Sheehan syndrome</td><td>Anterior infarction after postpartum hemorrhage; failure to lactate is the early clue.</td></tr>
<tr><td>Pituitary apoplexy</td><td>Hemorrhage into adenoma; sudden headache, vision loss, acute cortisol failure.</td></tr>
<tr><td>Craniopharyngioma</td><td>Adamantinomatous in children; calcified cystic suprasellar tumor, growth failure, DI.</td></tr>
<tr><td>Diabetes insipidus</td><td>Central lacks ADH and responds to desmopressin; nephrogenic kidney resists ADH, as with lithium.</td></tr>
<tr><td>SIADH</td><td>Inappropriate ADH: euvolemic hyponatremia, concentrated urine, urine sodium not low.</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Stalk effect:</b> modest prolactin rise with low other hormones means dopamine cannot arrive, not necessarily prolactinoma.</div>
<div class="pearl"><b>ACTH danger:</b> cortisol failure in hypopituitarism or apoplexy can cause shock; give steroids urgently.</div>
<div class="pearl"><b>Water logic:</b> DI loses dilute urine; SIADH retains water and dilutes sodium. Desmopressin separates central from nephrogenic DI.</div></div>`,quiz:Q,cases:V});
