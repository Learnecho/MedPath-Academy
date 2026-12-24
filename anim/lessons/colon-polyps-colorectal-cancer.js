/* Animated lesson: Colonic polyps and colorectal cancer (MedPath Pathology, gastrointestinal). Original content. */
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
const COLON=(x,y,c='#e0657a')=>`<g transform="translate(${x} ${y})"><path d="M-70 95 L-70 -70 Q-70 -95 -45 -95 L55 -95 Q80 -95 80 -70 L80 55 Q80 80 55 80 L20 80" fill="none" stroke="#b3243a" stroke-width="34" stroke-linecap="round" opacity=".28"/><path d="M-70 95 L-70 -70 Q-70 -95 -45 -95 L55 -95 Q80 -95 80 -70 L80 55 Q80 80 55 80 L20 80" fill="none" stroke="#b3243a" stroke-width="3" stroke-linecap="round"/><circle cx="-70" cy="20" r="17" fill="${c}"/><circle cx="5" cy="-95" r="14" fill="${c}" opacity=".8"/><circle cx="80" cy="10" r="17" fill="${c}" opacity=".9"/></g>`;

SC.push({title:'Hyperplastic vs sessile serrated lesions',steps:[
 "Not every polyp is a cancer precursor. Hyperplastic polyps are common, usually small and in the left colon and rectum, with a saw-tooth, serrated surface but orderly maturation and no dysplasia. A small distal hyperplastic polyp carries essentially no malignant potential and needs no intensive follow-up.",
 "Sessile serrated lesions look deceptively flat and pale, often in the right colon, with serration extending to the crypt bases and distorted, boot-shaped crypts. They are true precursors: many carry a B R A F mutation and widespread promoter methylation, the C P G island methylator phenotype, called C I M P.",
 "When methylation silences the M L H 1 mismatch repair gene, the resulting cancer shows microsatellite instability, M S I. So the serrated route is B R A F, then C I M P, then sometimes M L H 1 silencing and M S I. Flat, right-sided, serrated to the base: respect it and remove it completely."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Serrated does not always mean safe','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Hyperplastic polyp',['small, left colon, rectum','serrated surface only','no dysplasia','negligible cancer risk'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Sessile serrated lesion',['flat, pale, right colon','serration to crypt base','boot-shaped crypts','true cancer precursor'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Molecular route',['BRAF mutation','CIMP methylation','MLH1 silenced','then MSI cancer'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'flat and right-sided serrated: remove completely')}</g>
</svg>`});

SC.push({title:'Adenomas: tubular, villous, and cancer risk',steps:[
 "Adenomatous polyps are benign glandular neoplasms with dysplasia, and they are the classic precursor of colorectal cancer. Architecture names them: tubular adenomas are mostly tube-like glands, villous adenomas are finger-like fronds, and tubulovillous adenomas mix both patterns. Most sporadic cancers begin this way.",
 "Cancer risk climbs with three features: larger size, especially over one centimeter, villous architecture, and high-grade dysplasia. A large villous adenoma with high-grade dysplasia is an advanced adenoma, and finding one shortens the surveillance interval because the whole colon has declared a tendency to form dangerous polyps.",
 "Villous adenomas can also secrete copious mucus and potassium-rich fluid, causing secretory diarrhea with hypokalemia, a memorable clinical clue. Removal by polypectomy interrupts the adenoma to carcinoma sequence, which is exactly why screening colonoscopy prevents cancer rather than merely finding it early."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Adenoma: dysplasia with a size and shape warning','t-h2','data-s="0"')}
<g data-s="0">${COLON(200,215)}${T(200,350,'adenoma: glandular dysplasia','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'tubular, villous, tubulovillous','#fff4d6','#7a5400',13)}${PILL(565,205,'risk: size over 1 cm, villous','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'high-grade dysplasia; K+ diarrhea','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'polypectomy breaks adenoma to carcinoma')}</g>
</svg>`});

SC.push({title:'FAP: APC, Gardner, Turcot, colectomy',steps:[
 "Familial adenomatous polyposis, F A P, is autosomal dominant loss of the A P C tumor suppressor on chromosome 5. A P C normally restrains beta-catenin signaling, so one inherited bad copy plus a second hit in each polyp produces hundreds to thousands of adenomas, usually by the teens or twenties.",
 "Without treatment, colorectal cancer is essentially inevitable, often by age forty. Because no surveillance can safely watch thousands of polyps forever, prophylactic colectomy, removal of the colon, is recommended once polyps emerge, with continued surveillance of any retained rectum or pouch and of the duodenum.",
 "Variants add signatures. Gardner syndrome adds osteomas of the jaw and skull, desmoid tumors, epidermoid cysts and dental abnormalities. Turcot syndrome pairs polyposis with brain tumors, classically medulloblastoma with A P C mutations. Hundreds of polyps plus jaw osteomas or desmoids: think A P C."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'FAP: a thousand polyps, one gene','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','APC loss, chromosome 5',['autosomal dominant','beta-catenin unrestrained','hundreds to thousands','of adenomas, teens onward'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Inevitable cancer',['cancer by about age 40','if colon left in place','prophylactic colectomy','survey rectum, duodenum'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Gardner and Turcot',['Gardner: osteomas,','desmoids, cysts, teeth','Turcot: brain tumors','medulloblastoma with APC'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'thousands of polyps: remove the colon')}</g>
</svg>`});

SC.push({title:'Lynch syndrome: mismatch repair failure',steps:[
 "Lynch syndrome, hereditary nonpolyposis colorectal cancer, is autosomal dominant failure of DNA mismatch repair: M L H 1, M S H 2, M S H 6 or P M S 2. The colon does not carpet with polyps; instead, the few adenomas that form progress to cancer unusually fast because replication errors go uncorrected.",
 "Cancers favor the right colon, arise younger than sporadic cancers, and show microsatellite instability with many tumor-infiltrating lymphocytes. A right-sided cancer under age fifty, or several relatives with early colorectal cancer across generations, should trigger mismatch repair testing of the tumor and germline testing.",
 "The risk is not confined to the colon. Endometrial cancer is the other flagship, with ovarian, gastric, small bowel, urinary tract, pancreatic and sebaceous skin tumors also increased. Lynch families need frequent colonoscopy, endometrial vigilance, and cascade testing of relatives, because knowing the gene changes surveillance for everyone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Lynch: few polyps, fast cancers','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mismatch repair loss',['MLH1, MSH2, MSH6, PMS2','autosomal dominant','errors go uncorrected','adenomas progress fast'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Right-sided, young, MSI',['proximal colon favored','microsatellite instability','tumor lymphocytes','test tumor, then germline'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Extracolonic cancers',['endometrial flagship','ovary, stomach, urinary','small bowel, pancreas','sebaceous skin tumors'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'young right-sided cancer: test mismatch repair')}</g>
</svg>`});

SC.push({title:'Peutz-Jeghers and juvenile polyposis',steps:[
 "Peutz-Jeghers syndrome is autosomal dominant loss of S T K 11, a serine threonine kinase. Its polyps are hamartomas, disorganized but mature tissue, with a branching tree of smooth muscle in the core, found throughout the gut and most often in the small intestine, where they can cause intussusception and bleeding.",
 "The giveaway outside the gut is mucocutaneous pigmentation: dark freckle-like spots on the lips, mouth, fingers and toes, appearing in childhood. Cancer risk rises in the gut and beyond, including pancreas, breast, ovary and testis, so surveillance spans several organs, not just the colon.",
 "Juvenile polyps are hamartomas too, with cystically dilated glands in inflamed stroma, and a single one in a child is usually harmless. But juvenile polyposis syndrome, many such polyps, often from S M A D 4 or B M P R 1 A mutations, carries real colorectal and gastric cancer risk. S M A D 4 disease may also cause hereditary hemorrhagic telangiectasia features."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hamartomas with signatures outside the gut','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Peutz-Jeghers, STK11',['hamartomas, smooth muscle','branching tree core','small bowel favored','intussusception, bleeding'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Pigmentation clue',['dark spots: lips, mouth','fingers and toes','childhood onset','pancreas, breast risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Juvenile polyposis',['cystic glands, inflamed','SMAD4 or BMPR1A','many polyps: cancer risk','SMAD4: telangiectasia'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'lip pigmentation plus hamartomas: Peutz-Jeghers')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Flat right-sided serrated lesion, BRAF?','Sessile serrated lesion, CIMP route',"Checkpoint one. Pause and answer. First: a flat, pale, right-sided polyp has serration to the crypt bases and a B R A F mutation. What is it and where does it lead? The answer: a sessile serrated lesion on the C I M P route, sometimes silencing M L H 1 to give an M S I cancer."],
 ['Thousands of adenomas, jaw osteomas?','FAP, APC; Gardner syndrome',"Second: a teenager has thousands of colonic adenomas and jaw osteomas. Gene and syndrome? The answer: A P C loss causing familial adenomatous polyposis, with osteomas and desmoids marking the Gardner variant; prophylactic colectomy prevents near-inevitable cancer."],
 ['Young right-sided cancer, endometrial cancer in mother?','Lynch syndrome, mismatch repair',"Third: a forty-year-old has a right-sided M S I cancer and her mother had endometrial cancer. Diagnosis? The answer: Lynch syndrome, germline mismatch repair failure in M L H 1, M S H 2, M S H 6 or P M S 2."]]));

SC.push({title:'The CIN pathway: APC, KRAS, TP53',steps:[
 "Most sporadic colorectal cancers follow chromosomal instability, C I N, the classic adenoma to carcinoma sequence. It begins with A P C loss, freeing beta-catenin to drive growth, producing an adenoma. This first hit is the gatekeeper event in the majority of sporadic tumors, just as it is inherited in F A P.",
 "Next, activating K R A S mutation locks growth signaling on and the adenoma enlarges, acquiring villous features and higher-grade dysplasia. Further losses accumulate, including chromosome 18 genes such as S M A D 4 and D C C, as the lesion becomes an advanced adenoma on the edge of invasion.",
 "Finally, T P 53 loss removes the guardian that would arrest or kill a genomically damaged cell, and carcinoma emerges. Order matters for memory: A P C first, K R A S in the middle, T P 53 last. Aneuploid, chromosomally unstable cancers, often left-sided, are the product of this road."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'CIN: APC first, KRAS middle, TP53 last','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','1. APC loss',['beta-catenin freed','gatekeeper event','adenoma forms','as inherited in FAP'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','2. KRAS activation',['growth signal locked on','adenoma enlarges','villous, high-grade','SMAD4, DCC losses'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','3. TP53 loss',['guardian removed','damaged cells survive','carcinoma emerges','aneuploid, often left'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'APC, then KRAS, then TP53: the classic road')}</g>
</svg>`});

SC.push({title:'MSI and serrated pathways compared',steps:[
 "The second road is microsatellite instability. When mismatch repair fails, either from germline Lynch mutations or from acquired M L H 1 promoter methylation, short repeated D N A stretches slip and mutate. Frameshifts disable growth-control genes, and the tumor fills with lymphocytes reacting to its many abnormal proteins.",
 "The third road is the serrated pathway: B R A F mutation and C I M P methylation in a sessile serrated lesion, sometimes silencing M L H 1 and converging on M S I, sometimes proceeding without it. These cancers are often right-sided and can arise between colonoscopies if flat lesions were missed.",
 "Read the table as three roads to one destination. C I N is A P C, K R A S, T P 53 with chromosomal chaos. M S I is repair failure, germline in Lynch or methylated in sporadic tumors. Serrated is B R A F and C I M P from a flat precursor. The road predicts side, family risk and immunotherapy response."],
html:()=>TABLE('Three roads to colorectal cancer',['Pathway','Key events','Clues'],[
 ['CIN, classic','APC, KRAS, TP53','aneuploid, often left-sided',0],
 ['MSI, Lynch','germline MMR loss','young, right, endometrial',0],
 ['MSI, sporadic','MLH1 methylation','older, right, BRAF often',1],
 ['Serrated','BRAF, CIMP','flat sessile precursor',1],
 ['All roads','adenoma or serrated first','removal prevents cancer',2],
 ['MSI tumors','many neoantigens','lymphocytes, immunotherapy',2]],
 'the road predicts side and family risk')});

SC.push({title:'Right vs left: presentation and Strep gallolyticus',steps:[
 "Anatomy writes the presentation. Right-sided cancers grow into a wide lumen with liquid stool, so they bleed occultly and present with iron deficiency anemia, fatigue and weight loss, sometimes a palpable mass, but rarely obstruction. Iron deficiency anemia in an older adult is colorectal cancer until proven otherwise.",
 "Left-sided cancers grow in a narrower colon with formed stool, so they announce themselves with changed bowel habit, narrower caliber stools, visible blood mixed with stool, cramping and obstruction. A napkin-ring, apple-core stricture on imaging is the classic left-sided picture.",
 "One infection points back at the colon: Streptococcus gallolyticus, formerly bovis, bacteremia or endocarditis is strongly associated with occult colorectal neoplasia. When this organism grows from blood, examine the heart valves and then scope the colon, because the tumor is often the portal of entry."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Right bleeds silently; left obstructs loudly','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Right-sided cancer',['wide lumen, liquid stool','occult bleeding','iron deficiency anemia','fatigue, weight loss'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Left-sided cancer',['narrow lumen, formed stool','changed bowel habit','visible blood, cramps','obstruction, apple-core'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Strep gallolyticus',['bacteremia, endocarditis','occult colon neoplasia','check valves','then scope the colon'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'iron deficiency in an older adult: scope it')}</g>
</svg>`});

SC.push({title:'Screening from 45 and prevention',steps:[
 "Because the adenoma to carcinoma sequence takes years, screening can prevent cancer by removing precursors, not just detect cancer early. Average-risk screening now begins at age forty-five, reflecting rising incidence in younger adults, with colonoscopy as the reference test that both finds and removes polyps in one session.",
 "Alternatives include stool-based tests such as fecal immunochemical testing for blood, stool D N A testing, C T colonography and flexible sigmoidoscopy, each with different intervals and a positive result leading to colonoscopy. The best test is the one actually completed, repeated on schedule.",
 "Higher risk means earlier and more often: a first-degree relative with colorectal cancer or advanced adenoma, inflammatory bowel disease, and above all F A P and Lynch syndrome, where surveillance starts in youth or early adulthood. Aspirin and lifestyle measures modestly lower risk, but they never replace screening."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Screen at 45: remove the precursor','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Average risk, age 45',['screening begins at 45','colonoscopy: find + remove','prevents, not just detects','rising young incidence'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Other options',['FIT stool blood test','stool DNA testing','CT colonography','positive: colonoscopy'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Higher risk, earlier',['family history, IBD','FAP: from youth','Lynch: frequent scopes','aspirin never replaces it'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'the best screening test is the completed one')}</g>
</svg>`});

SC.push({title:'Staging, liver spread, and CEA',steps:[
 "Depth of invasion drives staging: how far through the bowel wall the tumor has grown, whether regional lymph nodes are involved, and whether distant metastases exist, the T N M system. Tumor confined to the wall with clear nodes may be cured by surgery; nodal spread usually adds chemotherapy.",
 "Venous drainage from the colon goes through the portal vein to the liver, so the liver is the commonest distant site, followed by lung and peritoneum. Rectal cancers also reach the lung more directly through systemic veins. Limited liver metastases can sometimes be resected or ablated with curative intent.",
 "Carcinoembryonic antigen, C E A, is not a screening test, because it rises in smokers and benign disease and misses early cancers. Its role is follow-up: a level that falls after resection and later climbs again warns of recurrence, prompting imaging. Marker for monitoring, never for diagnosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Depth, nodes, liver: then CEA watches','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','TNM staging',['depth through wall','regional nodes','distant metastases','nodes add chemotherapy'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Spread: liver first',['portal vein drainage','liver commonest site','then lung, peritoneum','limited liver mets: resect'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','CEA follow-up',['not a screening test','rises in smokers, benign','falls after resection','climb warns recurrence'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'CEA monitors recurrence; it never diagnoses')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Iron deficiency anemia, fatigue, older adult?','Right-sided colorectal cancer',"Checkpoint two. Pause and answer. First: an older adult has iron deficiency anemia and fatigue without visible bleeding. Which side and disease? The answer: a right-sided colorectal cancer bleeding occultly into a wide lumen; iron deficiency in an older adult is cancer until proven otherwise."],
 ['Strep gallolyticus endocarditis: next scope?','Colonoscopy for occult neoplasia',"Second: blood cultures grow Streptococcus gallolyticus with endocarditis. After the valves, what must be examined? The answer: the colon, because this organism is strongly associated with occult colorectal neoplasia."],
 ['CEA climbs a year after resection?','Suspect recurrence, image',"Third: C E A normalized after resection, then climbs a year later. Meaning? The answer: suspect recurrence and image; C E A is for follow-up monitoring, not screening or diagnosis."]]));

SC.push({title:'Carcinoid and neuroendocrine tumors',steps:[
 "Neuroendocrine tumors, historically called carcinoids, arise from enterochromaffin cells and are commonest in the appendix, small intestine and rectum in the gut. They stain for chromogranin and synaptophysin, grow more slowly than adenocarcinoma, and small appendiceal tumors are often cured by appendectomy alone.",
 "Their secretions matter when they escape liver breakdown. Serotonin and other mediators reaching the systemic circulation cause carcinoid syndrome: flushing, secretory diarrhea, bronchospasm and right-sided heart valve fibrosis, tricuspid regurgitation and pulmonary stenosis, because the lung inactivates mediators before the left heart.",
 "That anatomy explains the rule: a gut neuroendocrine tumor causes syndrome mainly after liver metastases, when mediators drain into hepatic veins and bypass first-pass breakdown. Urinary 5-H I A A, the serotonin metabolite, supports the diagnosis, and somatostatin analogues control secretion. Flushing plus diarrhea plus right heart disease: find the tumor and its liver spread."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Carcinoid syndrome needs a liver bypass','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Neuroendocrine tumor',['enterochromaffin cells','appendix, ileum, rectum','chromogranin, synaptophysin','slow growth'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Carcinoid syndrome',['serotonin: flushing','secretory diarrhea','bronchospasm','right valve fibrosis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Liver metastases first',['mediators bypass liver','5-HIAA in urine','somatostatin analogues','left heart spared'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'flushing syndrome means check the liver')}</g>
</svg>`});

SC.push({title:'GIST: KIT, imatinib, not a carcinoma',steps:[
 "Gastrointestinal stromal tumors, G I S T s, are mesenchymal tumors of the interstitial cells of Cajal, the gut pacemaker cells, commonest in stomach and small intestine. They grow in the bowel wall as spindle or epithelioid cells and stain strongly for K I T, also called C D 117.",
 "Most are driven by activating K I T mutations, with P D G F R A mutations in many of the rest, locking a growth receptor permanently on. That single driver made them a model of targeted therapy: imatinib, a tyrosine kinase inhibitor, can shrink advanced G I S T dramatically and is used before and after surgery in high-risk disease.",
 "Do not confuse G I S T with adenocarcinoma or leiomyosarcoma: it is a stromal, K I T-positive tumor that spreads to liver and peritoneum, rarely to lymph nodes, and responds to kinase inhibition rather than conventional carcinoma chemotherapy. Wall mass, C D 117, imatinib: that chain is G I S T."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'GIST: KIT-driven, imatinib-sensitive','t-h2','data-s="0"')}
<g data-s="0">${COLON(200,215,'#7a3a8a')}${T(200,350,'bowel-wall stromal mass','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'cells of Cajal; stomach, ileum','#fff4d6','#7a5400',13)}${PILL(565,205,'KIT / CD117 positive','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'imatinib targets the kinase','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'wall mass plus CD117: think GIST')}</g>
</svg>`});

SC.push({title:'Anal SCC, HPV, and sorting gut tumors',steps:[
 "Anal squamous cell carcinoma is a different disease from rectal adenocarcinoma, arising in the anal canal squamous epithelium and strongly linked to human papillomavirus, H P V, especially type 16, with risk higher in immunosuppression including H I V. It presents with bleeding, pain, a mass or non-healing ulcer, easily mistaken for hemorrhoids.",
 "Because it is squamous and radiosensitive, treatment is usually combined chemoradiation rather than upfront radical surgery, preserving the sphincter in many patients. Prevention follows H P V vaccination. Any persistent anal lesion that does not heal deserves biopsy, not repeated hemorrhoid cream.",
 "Sort the gut tumors by cell of origin. Glandular dysplasia gives adenoma and adenocarcinoma. Enterochromaffin cells give neuroendocrine tumors with serotonin syndrome after liver spread. Cajal cells give K I T-positive G I S T treated with imatinib. Anal squamous epithelium with H P V gives squamous carcinoma treated with chemoradiation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Anal SCC: HPV, squamous, chemoradiation','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Anal squamous cancer',['HPV type 16 linked','immunosuppression risk','bleeding, pain, mass','mistaken for hemorrhoids'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Treatment differs',['chemoradiation first','sphincter preserved','HPV vaccine prevents','biopsy non-healing lesion'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Sort by cell of origin',['glands: adenocarcinoma','enterochromaffin: NET','Cajal: GIST, KIT','squamous anal: SCC'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'cell of origin chooses the treatment')}</g>
</svg>`});

SC.push({title:'Summary: polyps and colorectal cancer',steps:[
 "Line up the polyps. Hyperplastic: small, left, harmless. Sessile serrated: flat, right, B R A F and C I M P, a true precursor. Adenoma: tubular or villous dysplasia, risk rising with size over one centimeter, villous pattern and high-grade dysplasia, and villous tumors can waste potassium in mucus diarrhea.",
 "Line up the syndromes and roads. F A P is A P C, thousands of polyps, Gardner osteomas and desmoids, Turcot brain tumors, prophylactic colectomy. Lynch is mismatch repair loss, right-sided M S I cancers and endometrial cancer. Peutz-Jeghers is S T K 11 with lip pigmentation; juvenile polyposis is S M A D 4. Roads: C I N is A P C, K R A S, T P 53; M S I is repair failure; serrated is B R A F and C I M P.",
 "Clinically: right-sided cancer bleeds occultly with iron deficiency, left-sided obstructs with changed habit and visible blood, Streptococcus gallolyticus points to occult neoplasia, screening starts at forty-five, spread goes to liver first, and C E A monitors recurrence. Beyond adenocarcinoma: carcinoid syndrome needs liver metastases, G I S T is K I T-positive and imatinib-sensitive, and anal squamous cancer is H P V-driven."],
html:()=>TABLE('Polyps and colorectal cancer at a glance',['Entity','Gene / route','Signature'],[
 ['Sessile serrated','BRAF, CIMP','flat, right, true precursor',0],
 ['Adenoma','APC first','size, villous, high-grade risk',0],
 ['FAP / Lynch','APC / mismatch repair','thousands polyps / right MSI',1],
 ['Peutz-Jeghers, juvenile','STK11 / SMAD4','lip spots / cystic hamartomas',1],
 ['CRC presentation','CIN, MSI, serrated','right anemia, left obstruction',2],
 ['NET, GIST, anal SCC','serotonin / KIT / HPV','liver syndrome, imatinib, CRT',2]],
 'polyp, pathway, side: read all three')});

const Q=[
 {q:"A flat, pale, right-sided polyp with serration to the crypt bases and a BRAF mutation is:",o:["Sessile serrated lesion on the CIMP pathway","Small distal hyperplastic polyp with no risk","Tubular adenoma with high-grade dysplasia","Juvenile hamartomatous polyp","Peutz-Jeghers hamartoma"],a:0,w:"Sessile serrated lesions are flat right-sided precursors with BRAF mutation and CIMP methylation, sometimes silencing MLH1 to produce MSI cancer; small distal hyperplastic polyps are harmless."},
 {q:"Colorectal cancer risk in an adenoma rises most with:",o:["Size over 1 cm, villous architecture and high-grade dysplasia","Small size and purely tubular pattern","Location in the rectum alone","Absence of dysplasia","Mucin secretion without dysplasia"],a:0,w:"Advanced adenomas are large, villous or high-grade dysplastic; villous adenomas can also cause potassium-rich secretory diarrhea."},
 {q:"Hundreds to thousands of adenomas by the twenties, with jaw osteomas and desmoid tumors, indicate:",o:["FAP from APC loss, Gardner variant","Lynch syndrome from MLH1 loss","Peutz-Jeghers syndrome from STK11 loss","Juvenile polyposis from SMAD4 loss","Sporadic sessile serrated lesions"],a:0,w:"APC loss causes FAP with near-inevitable cancer without colectomy; osteomas, desmoids and cysts mark Gardner syndrome, brain tumors mark Turcot."},
 {q:"Young right-sided MSI colorectal cancer plus endometrial cancer in relatives indicates:",o:["Lynch syndrome, germline mismatch repair failure","FAP from APC loss","Peutz-Jeghers syndrome","Juvenile polyposis syndrome","Hyperplastic polyposis only"],a:0,w:"Lynch syndrome is MLH1, MSH2, MSH6 or PMS2 failure: few polyps, fast right-sided MSI cancers, and endometrial and other extracolonic cancers."},
 {q:"Mucocutaneous pigmentation of lips and fingers with hamartomatous gut polyps indicates:",o:["Peutz-Jeghers syndrome, STK11","Lynch syndrome, MSH2","FAP, APC","Juvenile polyposis, SMAD4","Gardner syndrome, APC"],a:0,w:"Peutz-Jeghers hamartomas have branching smooth-muscle cores, favor small bowel, and come with lip and finger pigmentation from STK11 loss."},
 {q:"The classic CIN adenoma-to-carcinoma sequence order is:",o:["APC loss, then KRAS activation, then TP53 loss","TP53 loss, then APC loss, then KRAS activation","BRAF, then CIMP, then MLH1 silencing","KIT activation, then imatinib resistance","MLH1 germline loss, then APC loss"],a:0,w:"Chromosomal instability begins with APC gatekeeper loss, enlarges with KRAS, and becomes carcinoma after TP53 loss; BRAF/CIMP is the serrated road."},
 {q:"Iron deficiency anemia with fatigue and weight loss in an older adult most suggests:",o:["Right-sided colorectal cancer with occult bleeding","Left-sided cancer with apple-core obstruction","Anal squamous carcinoma from HPV","Carcinoid syndrome with flushing","GIST with KIT mutation"],a:0,w:"Right-sided cancers bleed occultly into a wide lumen causing iron deficiency; left-sided cancers cause changed habit, visible blood and obstruction."},
 {q:"Streptococcus gallolyticus bacteremia or endocarditis should prompt:",o:["Colonoscopy to seek occult colorectal neoplasia","No further workup after antibiotics","CEA screening alone","Appendectomy","HPV vaccination only"],a:0,w:"Strep gallolyticus (formerly bovis) is strongly associated with occult colorectal neoplasia, so examine valves and scope the colon."},
 {q:"Average-risk colorectal cancer screening now begins at age:",o:["45 years","25 years","35 years","55 years","65 years"],a:0,w:"Screening starts at 45 for average risk; colonoscopy finds and removes precursors, and higher-risk patients start earlier and scope more often."},
 {q:"A bowel-wall spindle-cell tumor staining for KIT/CD117 and responding to imatinib is:",o:["Gastrointestinal stromal tumor (GIST)","Colorectal adenocarcinoma","Carcinoid neuroendocrine tumor","Anal squamous cell carcinoma","Sessile serrated lesion"],a:0,w:"GIST arises from cells of Cajal, is KIT/CD117 positive from activating KIT or PDGFRA mutations, spreads to liver/peritoneum, and responds to imatinib."}
];
const V=[
 {t:"Anemia without visible bleeding",s:"A 68-year-old man has fatigue, weight loss and iron deficiency anemia. Stool is not visibly bloody and bowel habit is unchanged. Colonoscopy finds a fungating mass in the ascending colon; biopsy shows adenocarcinoma and imaging shows two liver lesions.",q:"Best explanation of the presentation and spread?",o:["Right-sided cancer bleeding occultly, portal spread to liver","Left-sided cancer obstructing formed stool","Anal SCC from HPV with sphincter spread","Carcinoid syndrome from serotonin","GIST spreading to lymph nodes"],a:0,w:["Right-sided cancers bleed occultly causing iron deficiency, and portal venous drainage makes liver the commonest distant site.","Left-sided cancers cause changed habit, visible blood and obstruction, not silent anemia.","Anal SCC presents with pain, bleeding and a non-healing anal lesion.","Carcinoid syndrome gives flushing and diarrhea after liver metastases of a neuroendocrine tumor.","GIST spreads to liver and peritoneum, rarely nodes, and is KIT-positive, not adenocarcinoma."]},
 {t:"Thousands of polyps at nineteen",s:"A 19-year-old has hundreds of colonic adenomas on colonoscopy. Her father had a colectomy at 30 and jaw osteomas. Genetic testing shows a pathogenic APC variant.",q:"Diagnosis and definitive prevention?",o:["FAP, Gardner variant; prophylactic colectomy","Lynch syndrome; frequent colonoscopy only","Peutz-Jeghers; small-bowel surveillance","Juvenile polyposis; SMAD4 testing only","Sporadic adenomas; repeat in 10 years"],a:0,w:["APC loss with hundreds of adenomas and osteomas is FAP/Gardner; cancer is near-inevitable without prophylactic colectomy.","Lynch has few polyps and mismatch repair loss, not thousands of adenomas with osteomas.","Peutz-Jeghers has hamartomas and lip pigmentation from STK11.","Juvenile polyposis has cystic hamartomas from SMAD4 or BMPR1A.","Hundreds of adenomas in a teenager is never sporadic or safe to watch for a decade."]},
 {t:"Endocarditis that points to the colon",s:"A 71-year-old woman treated for Streptococcus gallolyticus endocarditis recovers on antibiotics. She has mild iron deficiency anemia and no bowel symptoms.",q:"Most important next investigation?",o:["Colonoscopy for occult colorectal neoplasia","CEA level as a screening test","Repeat echocardiogram only, no gut workup","Anal biopsy for HPV disease","Urinary 5-HIAA for carcinoid syndrome"],a:0,w:["Strep gallolyticus bacteremia/endocarditis is strongly associated with occult colorectal neoplasia; scope the colon.","CEA monitors recurrence and never screens or diagnoses cancer.","Valve follow-up matters but misses the likely colonic portal of entry.","No anal lesion is described; HPV anal SCC is a different presentation.","5-HIAA tests serotonin excess in carcinoid syndrome, not this association."]},
 {t:"Flushing, diarrhea, right heart murmur",s:"A 58-year-old man has episodic flushing, secretory diarrhea and a tricuspid regurgitation murmur. Imaging shows an ileal mass with multiple liver metastases; biopsy stains for chromogranin and synaptophysin. Urinary 5-HIAA is high.",q:"Most likely diagnosis and why syndrome appeared?",o:["Neuroendocrine tumor; liver metastases bypass serotonin breakdown","Adenocarcinoma; CEA secretion causes flushing","GIST; KIT activation causes valve fibrosis","Anal SCC; HPV causes diarrhea","Lynch cancer; MSI causes flushing"],a:0,w:["Carcinoid syndrome from serotonin appears when liver metastases let mediators bypass first-pass breakdown, causing flushing, diarrhea and right valve fibrosis.","Adenocarcinoma does not secrete serotonin or stain as neuroendocrine tumor.","GIST is KIT-positive and imatinib-sensitive, without carcinoid syndrome.","Anal SCC is HPV squamous disease treated with chemoradiation.","MSI Lynch cancers do not cause serotonin syndrome or high 5-HIAA."]}];
ANIM.lesson({slug:"colon-polyps-colorectal-cancer",audio:1,les:["p-colon","p-gitumor"],title:"10.5 Colonic polyps and colorectal cancer",crumb:"Pathology · Gastrointestinal",
 lede:"Polyps that matter and cancers that follow — hyperplastic versus sessile serrated lesions with BRAF, CIMP and MSI; tubular and villous adenomas and size/dysplasia risk; FAP from APC with Gardner and Turcot variants and colectomy; Lynch mismatch-repair failure; Peutz-Jeghers and juvenile polyposis — then the CIN, MSI and serrated roads to colorectal cancer, right- versus left-sided presentation, Strep gallolyticus, screening from 45, staging, liver spread and CEA, plus carcinoid syndrome, GIST and anal SCC.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Serrated polyps</td><td>Hyperplastic: small, left colon/rectum, no dysplasia, negligible risk. Sessile serrated lesion: flat, pale, right colon, serration to crypt base, BRAF + CIMP, may silence MLH1 → MSI cancer; remove completely</td></tr>
<tr><td>Adenomas</td><td>Glandular dysplasia; tubular, villous, tubulovillous. Risk rises with size &gt;1 cm, villous architecture, high-grade dysplasia (advanced adenoma). Villous: mucus/potassium secretory diarrhea. Polypectomy prevents cancer</td></tr>
<tr><td>FAP</td><td>APC (chr 5), autosomal dominant, hundreds–thousands of adenomas from teens, cancer near-inevitable by ~40 without prophylactic colectomy. Gardner: osteomas, desmoids, cysts, dental. Turcot: brain tumors (medulloblastoma with APC)</td></tr>
<tr><td>Lynch syndrome</td><td>Germline mismatch repair loss (MLH1, MSH2, MSH6, PMS2); few polyps, fast progression, right-sided MSI cancers, young onset; endometrial flagship plus ovary, stomach, urinary, small bowel, pancreas, sebaceous. Frequent colonoscopy, cascade testing</td></tr>
<tr><td>Hamartoma syndromes</td><td>Peutz-Jeghers: STK11, branching smooth-muscle hamartomas (small bowel, intussusception), lip/mouth/finger pigmentation, pancreas/breast risk. Juvenile polyposis: SMAD4/BMPR1A, cystic glands, colorectal/gastric risk; SMAD4 may add telangiectasia</td></tr>
<tr><td>CRC pathways</td><td>CIN (classic): APC → KRAS → TP53, aneuploid, often left. MSI: mismatch repair failure, germline Lynch or sporadic MLH1 methylation, lymphocyte-rich, immunotherapy-responsive. Serrated: BRAF + CIMP from sessile serrated lesion, often right</td></tr>
<tr><td>Presentation</td><td>Right: occult bleeding, iron deficiency anemia, fatigue, weight loss, mass, rare obstruction. Left: changed habit, narrow stools, visible blood, cramps, obstruction, apple-core stricture. Strep gallolyticus bacteremia/endocarditis → scope colon</td></tr>
<tr><td>Screening</td><td>Average risk from age 45; colonoscopy finds and removes polyps; FIT, stool DNA, CT colonography, sigmoidoscopy alternatives, positive → colonoscopy. Family history/IBD earlier; FAP from youth, Lynch frequent</td></tr>
<tr><td>Staging / spread / CEA</td><td>TNM: wall depth, nodes, metastases; nodes usually add chemotherapy. Portal drainage → liver commonest, then lung/peritoneum; limited liver mets may be resected. CEA for recurrence follow-up only, never screening/diagnosis</td></tr>
<tr><td>NET / carcinoid</td><td>Enterochromaffin cells, appendix/ileum/rectum, chromogranin/synaptophysin. Syndrome (flushing, diarrhea, bronchospasm, right valve fibrosis) mainly after liver metastases bypass serotonin breakdown; urinary 5-HIAA, somatostatin analogues</td></tr>
<tr><td>GIST / anal SCC</td><td>GIST: cells of Cajal, stomach/ileum wall mass, KIT/CD117 (or PDGFRA), liver/peritoneal spread, imatinib. Anal SCC: HPV16, immunosuppression, bleeding/pain/mass mimicking hemorrhoids, chemoradiation, HPV vaccine prevention</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Flat, right and serrated is a precursor:</b> sessile serrated lesions carry BRAF and CIMP and can silence MLH1 — do not dismiss them as hyperplastic.</div>
<div class="pearl"><b>Side tells the story:</b> right-sided cancer hides as iron deficiency anemia, left-sided obstructs with visible blood — and Strep gallolyticus in blood means scope the colon.</div>
<div class="pearl"><b>Gene chooses surveillance:</b> APC means colectomy, mismatch-repair loss means frequent scopes and endometrial vigilance, KIT means imatinib, HPV anal SCC means chemoradiation.</div></div>`,quiz:Q,cases:V});
