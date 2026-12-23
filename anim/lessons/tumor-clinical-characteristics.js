/* Animated lesson: Clinical characteristics of tumors (MedPath Pathology, neoplasia). Original content. */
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
const CELL=(x,y,r,bg='#fde8eb',nuc='#b3243a')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${bg}" stroke="${nuc}" stroke-width="2.5"/><circle r="${r*.45}" fill="${nuc}" opacity=".75"/></g>`;
const DNA=(x,y)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4].map(i=>`<line x1="${-34+i*17}" y1="-26" x2="${-34+i*17}" y2="26" stroke="#a9b3c4" stroke-width="3"/><circle cx="${-34+i*17}" cy="-26" r="6" fill="#3d7fd6"/><circle cx="${-34+i*17}" cy="26" r="6" fill="#d1344b"/>`).join('')}</g>`;

SC.push({title:'How tumors make patients ill',steps:[
 "A tumor harms a patient in four broad ways: local effects where it grows, systemic effects such as weight loss and fever, paraneoplastic syndromes at a distance, and the consequences of spread to other organs.",
 "Some tumors cause no symptoms at all and are found by screening or by chance on imaging. Others announce themselves early, like a small tumor blocking a bile duct, while a large tumor in a silent area may hide for years.",
 "So symptoms depend less on size than on site, growth pattern, secreted products and spread. This lesson maps each mechanism to the clues it leaves."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Local · systemic · paraneoplastic · spread','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,185,230,'#fde8eb','#b3243a','Local',['compression','obstruction','bleeding','pain'],14)}</g>
<g data-s="1" class="up">${CARD(215,84,185,230,'#fff4d6','#7a5400','Systemic',['cachexia','fever','anemia','clotting'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,185,230,'#e3ecf9','#1f4a8a','Paraneoplastic',['hormones','autoimmune','skin signs','remote effects'],13)}</g>
<g data-s="2" class="up">${CARD(605,84,185,230,'#e3f5ea','#1f6b3c','Spread',['nodes','liver, lung','bone, brain','organ failure'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'site and secretions beat size')}</g>
</svg>`});

SC.push({title:'Local effects: mass, block, bleed',steps:[
 "Locally, a tumor compresses and obstructs. Colon cancer narrows the bowel and causes obstruction; a pancreatic head tumor blocks the bile duct and causes painless jaundice; a lung tumor blocks a bronchus and causes collapse and infection beyond it.",
 "Ulcerated tumors bleed: iron deficiency anemia from a colon cancer, blood in urine from a bladder tumor, coughing blood from a lung tumor. Tumors can also perforate a hollow organ, form fistulas, or cause effusions by blocking lymph drainage.",
 "Invasion destroys function where it lands: bone metastases weaken bone and fracture, brain tumors raise pressure and cause seizures, and marrow replacement causes anemia and low platelets. Local anatomy writes the symptom list."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Compress · obstruct · ulcerate · invade','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Obstruction',['colon: bowel block','pancreas head: jaundice','bronchus: collapse','and infection'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bleeding and leaks',['iron deficiency anemia','blood in urine or sputum','perforation, fistula','effusions'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Function destroyed',['bone fracture','brain pressure, seizures','marrow replacement','low counts'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'local anatomy writes the symptoms')}</g>
</svg>`});

SC.push({title:'Cachexia and systemic effects',steps:[
 "Cachexia is the wasting of advanced cancer: loss of fat and skeletal muscle with weakness and poor appetite. It is driven by inflammatory cytokines such as tumor necrosis factor, interleukin-1, interleukin-6 and interferon gamma, which raise metabolic rate and break down protein and fat.",
 "Cachexia is not simple starvation. Feeding alone does not reverse it, because the body is being actively dismantled by cytokine signaling, and muscle loss predicts poor survival and poor treatment tolerance.",
 "Other systemic effects include fever from cytokines, anemia of chronic disease from hepcidin and marrow suppression, and a hypercoagulable state: cancer patients clot veins easily, sometimes before the tumor is even found."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cachexia: cytokines dismantle the body','t-h2','data-s="0"')}
<g data-s="0">${PILL(200,165,'TNF · IL-1 · IL-6 · IFN-gamma','#fde8eb','#b3243a',14)}${ARR(340,165,385,165,'#d1344b')}${PILL(560,165,'muscle and fat broken down','#fff4d6','#7a5400',14)}</g>
<g data-s="1" class="up">${CARD(90,215,620,84,'#f6f8fb','#13284d','Not starvation',['feeding alone does not reverse it; muscle loss predicts survival'],14)}</g>
<g data-s="2">${PILL(200,368,'fever and anemia','#e3ecf9','#1f4a8a',14)}${PILL(470,368,'veins clot easily','#e3f5ea','#1f6b3c',14)}</g>
</svg>`});

SC.push({title:'Paraneoplastic syndromes: remote signals',steps:[
 "Paraneoplastic syndromes are effects at a distance that are not caused by the tumor mass or its metastases. They come from hormones, cytokines or immune responses the tumor provokes.",
 "They matter for three reasons: they may be the first sign of a hidden cancer, they can mimic metastatic disease and mislead staging, and they often improve when the tumor is treated, so they can track its course.",
 "The classic pairings are exam favorites: small cell lung cancer with SIADH and Cushing syndrome, squamous lung cancer with high calcium, and pancreatic cancer with migrating vein clots. Learn syndrome to tumor, both directions."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Remote effects, not mass or metastasis','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Mechanisms',['ectopic hormones','cytokines','autoantibodies','immune attack'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Why they matter',['first sign of cancer','mimic metastasis','improve with','tumor treatment'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Classic pairs',['small cell: SIADH','squamous: calcium up','pancreas: vein clots','learn both directions'],13)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'the tumor speaks from a distance')}</g>
</svg>`});

SC.push({title:'Endocrine paraneoplastic syndromes',steps:[
 "Small cell lung cancer secretes antidiuretic hormone, ADH, causing SIADH: water retention, dilutional low sodium, concentrated urine and confusion in severe cases. The same tumor can secrete ACTH, causing ectopic Cushing syndrome with high cortisol, weakness, high glucose and low potassium.",
 "Squamous cell cancers, classically of lung, secrete parathyroid hormone-related protein, PTHrP, which raises blood calcium by resorbing bone and retaining calcium in kidney. Note the pattern: calcium high, true parathyroid hormone low.",
 "Anchor the lung pairing: small cell makes ADH and ACTH; squamous makes PTHrP. Two lung cancers, three hormones, and the electrolyte abnormality names the tumor."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Small cell: ADH, ACTH · squamous: PTHrP','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','SIADH',['small cell lung','ADH secreted','sodium diluted low','urine concentrated'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Ectopic Cushing',['small cell lung','ACTH secreted','cortisol high','potassium low'],14)}</g>
<g data-s="1" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Hypercalcemia',['squamous lung','PTHrP secreted','bone resorbed','true PTH low'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'the electrolyte names the tumor')}</g>
</svg>`});

SC.push({title:'Nerve, skin and clotting clues',steps:[
 "Lambert-Eaton syndrome is an autoimmune attack on presynaptic calcium channels, linked to small cell lung cancer. Proximal muscle weakness improves briefly with repeated effort, the opposite pattern to myasthenia gravis, and reflexes are reduced.",
 "Skin can signal internal cancer: acanthosis nigricans, velvety dark thickening in body folds, is associated with gastric adenocarcinoma; clubbing and hypertrophic osteoarthropathy accompany lung cancer; dermatomyositis in an adult should prompt a cancer search.",
 "Trousseau syndrome is migratory superficial thrombophlebitis: tender clotted veins appearing at changing sites, classically with mucin-producing pancreatic adenocarcinoma. Clot, skin and nerve signs can each be the presenting clue."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Nerve, skin and vein signs point inside','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Lambert-Eaton',['small cell lung','anti-calcium channel','weakness improves','with effort'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Skin signs',['acanthosis nigricans','gastric cancer','clubbing: lung','dermatomyositis: search'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Trousseau',['migratory vein clots','tender, changing sites','pancreatic cancer','mucin-producing'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'the presenting clue may be remote')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['SIADH with low sodium points to which tumor?','Small cell lung cancer (ADH)',"Checkpoint one. Pause and answer. First: SIADH with dilutional low sodium points to which tumor? The answer: small cell lung cancer secreting ADH. The same tumor can secrete ACTH and cause ectopic Cushing syndrome."],
 ['High calcium, low PTH, lung mass: mediator?','PTHrP from squamous cell cancer',"Second: high calcium with suppressed true parathyroid hormone and a lung mass: what is the mediator? The answer: parathyroid hormone-related protein, PTHrP, from squamous cell carcinoma."],
 ['Cachexia is driven by what?','Cytokines: TNF, IL-1, IL-6',"Third: what drives cancer cachexia, and why does feeding not fix it? The answer: inflammatory cytokines such as tumor necrosis factor and interleukins 1 and 6 actively break down muscle and fat, so it is not simple starvation."]]));

SC.push({title:'Tumor markers: principles first',steps:[
 "Tumor markers are substances measured in blood that some cancers produce. Most are not specific enough to diagnose cancer or screen healthy people, because benign conditions raise them and early cancers may not.",
 "Their real value is monitoring: establish a level before treatment, then follow the trend for response, residual disease and recurrence. A rising marker after treatment often warns of relapse before imaging does.",
 "Interpret with caution: smoking raises CEA, liver disease raises AFP, prostatitis and benign enlargement raise PSA, and many markers rise in pregnancy or inflammation. Trend in the right patient beats a single value in anyone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Markers monitor; they rarely diagnose','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Weak for diagnosis',['benign disease raises them','early cancer may not','poor screening tests'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3f5ea','#1f6b3c','Strong for monitoring',['baseline before treatment','trend: response, recurrence','rise can precede imaging'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'trend in the right patient wins')}</g>
</svg>`});

SC.push({title:'Markers: gut, pancreas, ovary, breast',steps:[
 "CEA, carcinoembryonic antigen, is followed in colorectal cancer after surgery; a rising CEA suggests recurrence, but smoking and inflammation also raise it, so it is not a screening test.",
 "CA 19-9 is associated with pancreatic cancer and helps monitor it, though bile duct blockage and pancreatitis raise it too. CA 125 is followed in ovarian cancer, but endometriosis, fibroids, pregnancy and peritoneal irritation all raise it.",
 "CA 15-3 is used to monitor metastatic breast cancer. Notice the pattern: each marker pairs with one main cancer for follow-up, and each has benign mimics that forbid using it alone."],
html:()=>TABLE('Markers to monitor, with mimics',['Marker','Main cancer','Benign raises'],[
 ['CEA','colorectal','smoking, inflammation',0],
 ['CA 19-9','pancreatic','bile blockage, pancreatitis',1],
 ['CA 125','ovarian','endometriosis, pregnancy',1],
 ['CA 15-3','breast, metastatic','liver and benign breast disease',2]],
 'follow the trend, respect the mimics')});

SC.push({title:'Markers: liver, germ cell, prostate, thyroid',steps:[
 "AFP, alpha-fetoprotein, is raised in hepatocellular carcinoma and in yolk sac tumors; pregnancy and liver regeneration also raise it. Beta-hCG marks choriocarcinoma and some germ cell tumors, and is also the pregnancy hormone, so context is everything.",
 "PSA, prostate specific antigen, is organ-specific, not cancer-specific: benign enlargement, prostatitis and biopsy all raise it. It is used in screening discussions and to follow prostate cancer after treatment, where a rising PSA signals recurrence.",
 "Calcitonin marks medullary thyroid carcinoma and is followed after surgery, while thyroglobulin monitors differentiated thyroid cancer once the thyroid is removed. Pair marker to tumor, then ask what else raises it."],
html:()=>TABLE('Marker pairs to know cold',['Marker','Main tumor','Caution'],[
 ['AFP','hepatocellular, yolk sac','pregnancy, liver regeneration',0],
 ['beta-hCG','choriocarcinoma, germ cell','pregnancy',0],
 ['PSA','prostate','benign enlargement, prostatitis',1],
 ['Calcitonin','medullary thyroid','follow after surgery',2],
 ['Thyroglobulin','differentiated thyroid','after thyroid removal',2]],
 'pair the marker, then name the mimic')});

SC.push({title:'Grading versus staging',steps:[
 "Grading describes the tumor cells under the microscope: how differentiated they look, how many mitoses, how much they resemble their tissue of origin. Well differentiated is low grade; poorly differentiated or anaplastic is high grade and usually more aggressive.",
 "Staging describes how far the cancer has spread in the body: size and local invasion, lymph node involvement and distant metastasis. Stage, not grade, is usually the strongest predictor of survival.",
 "Do not confuse them: grade is what the cells look like, stage is where the disease has gone. A low-grade tumor found late can still be lethal, and a high-grade tumor caught at stage one can be cured."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Grade: looks · stage: spread','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fff4d6','#7a5400','Grade (microscope)',['differentiation','mitotic rate','low grade: resembles tissue','high grade: anaplastic'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Stage (body)',['size and invasion','nodes involved','distant metastasis','strongest survival predictor'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'low grade late can kill; high grade early can cure')}</g>
</svg>`});

SC.push({title:'TNM staging in practice',steps:[
 "The TNM system scores three things. T is the primary tumor: its size and depth of invasion. N is regional lymph nodes: none, few or many. M is distant metastasis: absent or present. M1 disease is stage four in most solid tumors.",
 "Staging can be clinical, from examination and imaging before treatment, or pathologic, from the resected specimen and sampled nodes. Pathologic staging is more accurate and guides further therapy.",
 "Sentinel node biopsy refines the N: the first draining node is removed and examined, sparing full node dissection when it is negative, as in breast cancer and melanoma. T, N and M together set treatment and prognosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'T tumor · N nodes · M metastasis','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','T: primary',['size','depth of invasion','local extent','organ involvement'],14)}</g>
<g data-s="0" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','N: nodes',['regional nodes','none, few, many','sentinel node','refines the N'],14)}</g>
<g data-s="1" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','M: metastasis',['distant spread','absent or present','M1: stage four','in most solid tumors'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'clinical first, pathologic is precise')}</g>
</svg>`});

SC.push({title:'Screening principles and biases',steps:[
 "Screening tests healthy people to find cancer early, so the test must be safe, acceptable and accurate, and early treatment must actually improve outcome. Examples include mammography, cervical screening with Pap and HPV testing, colorectal screening, and low-dose CT for high-risk smokers.",
 "Two biases inflate apparent benefit. Lead-time bias: diagnosis is earlier, so survival from diagnosis looks longer even if death is not delayed. Length bias: screening preferentially finds slow-growing tumors, which were less deadly anyway.",
 "Overdiagnosis finds cancers that would never have caused harm, exposing people to treatment risk. Judge screening by reduced cancer mortality in trials, not by earlier diagnosis or five-year survival alone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Earlier is not automatically better','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Good screening',['safe, acceptable','accurate test','early treatment helps','mammogram, Pap, colon'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Two biases',['lead-time: earlier label','survival looks longer','length: slow tumors','found preferentially'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Overdiagnosis',['cancers that would','never cause harm','treatment risk','judge by mortality'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'mortality reduction is the endpoint')}</g>
</svg>`});

SC.push({title:'Prognosis: what predicts outcome',steps:[
 "Stage dominates prognosis: a small node-negative tumor without metastasis is often curable, while distant metastasis usually is not, whatever the grade. Resectability and clear surgical margins matter for the same reason.",
 "Biology refines the estimate: grade, growth rate, hormone receptors and HER2 in breast cancer, EGFR or ALK alterations in lung cancer, and response to initial therapy all shift outlook and choose treatment.",
 "The patient matters too: performance status, weight loss from cachexia, other illnesses and age affect tolerance of therapy. Prognosis is stage plus biology plus host, and five-year survival statistics describe groups, not the person in front of you."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Prognosis = stage + biology + host','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Stage first',['nodes, metastasis','resectability','clear margins','curable vs not'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Biology refines',['grade, growth rate','ER, HER2 in breast','EGFR, ALK in lung','response to therapy'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3f5ea','#1f6b3c','Host matters',['performance status','cachexia, weight loss','other illnesses','treatment tolerance'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'statistics describe groups, not persons')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['CEA rising after colon surgery suggests?','Recurrence: markers monitor, not diagnose',"Checkpoint two. Pause and answer. First: CEA rises steadily a year after colon cancer surgery. What does it suggest, and what is the principle? The answer: likely recurrence. Tumor markers monitor known cancer; they do not diagnose or screen by themselves."],
 ['Grade versus stage: which predicts survival?','Stage: how far it has spread',"Second: grade or stage, which usually predicts survival best? The answer: stage, the extent of spread by TNM. Grade describes how the cells look under the microscope."],
 ['Lead-time bias means what?','Earlier diagnosis, same death date',"Third: what is lead-time bias in screening? The answer: screening moves diagnosis earlier, so survival measured from diagnosis looks longer even if the time of death is unchanged. Judge screening by mortality."]]));

SC.push({title:'Summary: clinical characteristics at a glance',steps:[
 "Line it up. Tumors cause local effects by compression, obstruction, bleeding and invasion; systemic effects through cytokine-driven cachexia, fever, anemia and clotting; and remote paraneoplastic syndromes that can be the first clue.",
 "Know the pairings: small cell lung with SIADH, ectopic Cushing and Lambert-Eaton; squamous lung with PTHrP hypercalcemia; gastric with acanthosis nigricans; pancreatic with Trousseau migratory thrombophlebitis.",
 "Markers monitor rather than diagnose: CEA colon, CA 19-9 pancreas, CA 125 ovary, CA 15-3 breast, AFP liver, beta-hCG germ cell, PSA prostate, calcitonin medullary thyroid. Grade is appearance, stage by TNM is spread and the top prognostic factor, and screening must prove mortality benefit beyond lead-time and length bias."],
html:()=>TABLE('Clinical characteristics at a glance',['Piece','Key point','Remember'],[
 ['Local','compress, obstruct, bleed, invade','jaundice, obstruction, anemia',0],
 ['Systemic','cachexia, fever, anemia, clots','cytokines TNF, IL-1, IL-6',0],
 ['Paraneoplastic','remote hormone or immune effects','small cell SIADH, squamous PTHrP',1],
 ['Markers','monitor trend, not diagnosis','CEA, CA 19-9, CA 125, AFP, PSA',1],
 ['Grade vs stage','looks vs spread, TNM','stage predicts survival best',2],
 ['Screening','prove mortality benefit','lead-time, length bias, overdiagnosis',2]],
 'site, secretions, stage: read the clues')});

const Q=[
 {q:"Cancer cachexia is best described as:",o:["Cytokine-driven loss of muscle and fat, not simple starvation","Weight loss fully reversed by feeding","Loss of fat only, with muscle preserved"],a:0,w:"TNF, IL-1, IL-6 and interferon gamma drive proteolysis and lipolysis; feeding alone does not reverse cachexia."},
 {q:"SIADH with hyponatremia as a paraneoplastic syndrome points to:",o:["Small cell lung cancer","Squamous cell lung cancer","Pancreatic adenocarcinoma"],a:0,w:"Small cell lung cancer secretes ADH causing SIADH, and can also secrete ACTH. Squamous tumors secrete PTHrP."},
 {q:"Hypercalcemia with low PTH in a patient with a lung mass is due to:",o:["PTHrP from squamous cell carcinoma","Ectopic ADH","Calcitonin secretion"],a:0,w:"Squamous cell cancers secrete parathyroid hormone-related protein, raising calcium while suppressing true PTH."},
 {q:"Lambert-Eaton syndrome differs from myasthenia gravis because weakness:",o:["Improves briefly with repeated effort","Worsens with repeated effort","Affects only the eyes"],a:0,w:"Lambert-Eaton targets presynaptic calcium channels, often with small cell lung cancer; strength improves with effort, unlike myasthenia."},
 {q:"Migratory superficial thrombophlebitis (Trousseau syndrome) is classically associated with:",o:["Pancreatic adenocarcinoma","Medullary thyroid carcinoma","Follicular lymphoma"],a:0,w:"Mucin-producing pancreatic cancer causes Trousseau syndrome, tender clotted veins at changing sites."},
 {q:"The main clinical use of most tumor markers is:",o:["Monitoring known cancer for response and recurrence","Screening healthy people","Diagnosing cancer without biopsy"],a:0,w:"Markers lack specificity for diagnosis or screening; trends monitor treatment response and recurrence."},
 {q:"CA 125 is followed mainly in which cancer?",o:["Ovarian","Colorectal","Prostate"],a:0,w:"CA 125 monitors ovarian cancer; CEA monitors colorectal and PSA monitors prostate cancer."},
 {q:"AFP is a marker for:",o:["Hepatocellular carcinoma and yolk sac tumors","Medullary thyroid carcinoma","Breast cancer"],a:0,w:"Alpha-fetoprotein rises in hepatocellular carcinoma and yolk sac tumors, and in pregnancy and liver regeneration."},
 {q:"Grading a tumor describes:",o:["Differentiation and mitotic activity under the microscope","Size, nodes and metastasis","Response to chemotherapy"],a:0,w:"Grade is microscopic appearance; stage (TNM) is extent of spread and the stronger prognostic factor."},
 {q:"Lead-time bias in screening means:",o:["Earlier diagnosis lengthens measured survival without delaying death","Screening only finds fast-growing tumors","Treatment starts before symptoms"],a:0,w:"Lead-time bias inflates survival from diagnosis; screening benefit must be shown as reduced mortality."}];
const V=[
 {t:"Confusion and low sodium",s:"A 67-year-old heavy smoker presents with confusion. Sodium is 112, serum osmolality is low, urine is concentrated, and he is clinically euvolemic. Chest imaging shows a central lung mass with bulky lymph nodes.",q:"What is the mechanism and likely tumor?",o:["ADH secretion by small cell lung cancer causing SIADH","PTHrP from squamous cell carcinoma","Aldosterone excess from adrenal tumor","Diabetes insipidus from pituitary metastasis","Salt wasting from cisplatin"],a:0,w:["Euvolemic hyponatremia with concentrated urine is SIADH; small cell lung cancer secretes ADH and presents centrally with bulky nodes.","PTHrP causes hypercalcemia, not hyponatremia, and fits squamous tumors.","Aldosterone excess causes hypertension and low potassium, not dilutional hyponatremia.","Diabetes insipidus causes dilute urine and high sodium, the opposite pattern.","He has not received chemotherapy, and cisplatin wasting would show volume depletion."]},
 {t:"High calcium, low PTH",s:"A 61-year-old man has bone pain, constipation and confusion. Calcium is markedly high, parathyroid hormone is suppressed, and imaging shows a cavitary upper-lobe lung mass without bone metastases.",q:"What mediator explains the calcium?",o:["Parathyroid hormone-related protein from squamous cell carcinoma","ADH from small cell carcinoma","Calcitonin from medullary thyroid cancer","Ectopic ACTH causing cortisol excess","Vitamin D from lymphoma macrophages"],a:0,w:["Squamous cell lung cancer secretes PTHrP, resorbing bone and raising calcium while true PTH is suppressed; no bone metastases are needed.","ADH causes SIADH and hyponatremia.","Calcitonin lowers calcium and marks medullary thyroid carcinoma.","ACTH excess causes Cushing syndrome with low potassium, not this calcium pattern.","Calcitriol-mediated hypercalcemia occurs in granulomas and some lymphomas, not with a cavitary squamous lung mass."]},
 {t:"Rising marker after surgery",s:"A 70-year-old woman had stage II colon cancer resected a year ago. She feels well, but CEA, normal after surgery, has risen steadily on three checks. She does not smoke.",q:"What is the best interpretation and next step?",o:["Likely recurrence; image to locate disease","Reassure her; CEA diagnoses nothing","Diagnose a new primary cancer by CEA alone","Repeat CEA in five years","Start screening colonoscopy in her children only"],a:0,w:["A steadily rising CEA after curative resection suggests recurrence before symptoms; imaging looks for resectable relapse.","Markers monitor known cancer, and a rising trend after normalization is a warning, not reassurance.","CEA cannot diagnose cancer or its site without imaging and tissue.","Waiting five years would miss potentially treatable recurrence.","Family screening matters, but her own rising marker needs evaluation now."]},
 {t:"Weak legs that warm up",s:"A 63-year-old smoker reports difficulty climbing stairs that eases after a few steps, dry mouth and reduced reflexes. Imaging shows a hilar mass. Antibodies target presynaptic voltage-gated calcium channels.",q:"What syndrome and tumor association fit?",o:["Lambert-Eaton syndrome with small cell lung cancer","Myasthenia gravis with thymoma","Guillain-Barre syndrome after infection","Polymyositis with gastric cancer","Motor neuron disease"],a:0,w:["Proximal weakness improving with effort, autonomic dryness, reduced reflexes and anti-calcium-channel antibodies define Lambert-Eaton, linked to small cell lung cancer.","Myasthenia worsens with effort, often affects eyes, and associates with thymoma.","Guillain-Barre causes ascending weakness with areflexia after infection, not improvement with effort.","Polymyositis causes proximal weakness without this antibody or warm-up pattern.","Motor neuron disease shows upper and lower motor neuron signs without autonomic features or this antibody."]}];
ANIM.lesson({slug:"tumor-clinical-characteristics",audio:1,les:["p-neo"],title:"Neoplasia 4: clinical characteristics of tumors",crumb:"Pathology · Neoplasia",
 lede:"How tumors present and how clinicians measure them: local effects, cytokine-driven cachexia and systemic effects, paraneoplastic syndromes (SIADH, PTHrP hypercalcemia, ectopic Cushing, Lambert-Eaton, acanthosis nigricans, Trousseau), tumor markers and their limits, grading versus TNM staging, screening principles and biases, and what determines prognosis.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Local effects</td><td>Compression, obstruction (bowel, bile duct jaundice, bronchus), ulceration and bleeding, perforation, effusions, invasion destroying function</td></tr>
<tr><td>Cachexia</td><td>Cytokine-driven (TNF, IL-1, IL-6, IFN-gamma) muscle and fat loss; not starvation, feeding does not reverse it</td></tr>
<tr><td>Systemic</td><td>Fever, anemia of chronic disease, hypercoagulable state with venous clots</td></tr>
<tr><td>Paraneoplastic</td><td>Remote hormone/cytokine/immune effects, not mass or metastasis; may be first sign, mimic spread, track treatment</td></tr>
<tr><td>Endocrine pairs</td><td>Small cell lung: ADH → SIADH, ACTH → ectopic Cushing · squamous lung: PTHrP → hypercalcemia, true PTH low</td></tr>
<tr><td>Nerve/skin/clot</td><td>Lambert-Eaton (small cell, weakness improves with effort) · acanthosis nigricans (gastric) · clubbing (lung) · Trousseau migratory thrombophlebitis (pancreatic)</td></tr>
<tr><td>Markers: use</td><td>Monitor response/recurrence by trend; not diagnosis or screening; benign mimics for every marker</td></tr>
<tr><td>Markers: pairs</td><td>CEA colorectal · CA 19-9 pancreatic · CA 125 ovarian · CA 15-3 breast · AFP hepatocellular/yolk sac · beta-hCG choriocarcinoma/germ cell · PSA prostate · calcitonin medullary thyroid</td></tr>
<tr><td>Grade vs stage</td><td>Grade = differentiation/mitoses (microscope); stage = TNM spread (T size/invasion, N nodes, M metastasis; M1 = stage IV); stage predicts survival best</td></tr>
<tr><td>Screening</td><td>Safe, accurate test plus effective early treatment; lead-time bias, length bias, overdiagnosis; judge by mortality reduction</td></tr>
<tr><td>Prognosis</td><td>Stage + biology (grade, ER/HER2, EGFR/ALK, response) + host (performance status, cachexia, comorbidity)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Lung pairing:</b> small cell makes ADH and ACTH (and Lambert-Eaton); squamous makes PTHrP. The electrolyte names the tumor.</div>
<div class="pearl"><b>Markers monitor:</b> a rising trend after treatment warns of recurrence; a single value in a healthy person diagnoses nothing.</div>
<div class="pearl"><b>Grade is looks, stage is spread:</b> TNM stage, not grade, is usually the strongest predictor of survival.</div></div>`,quiz:Q,cases:V});
