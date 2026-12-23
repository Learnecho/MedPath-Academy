/* Animated lesson: Neoplasia 1 - definitions, benign vs malignant, naming (MedPath Pathology, neoplasia). Original content. */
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
const CELL=(x,y,r,fill,nuc,nr=0.42)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${fill}" stroke="#8a74b8" stroke-width="2"/><circle r="${(r*nr).toFixed(1)}" fill="${nuc}"/></g>`;
const MASS=(x,y,r,fill,stroke)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="3"/>${[[-.45,-.3],[0,-.5],[.45,-.25],[-.5,.25],[-.05,.05],[.5,.3],[0,.55]].map(([a,b])=>`<circle cx="${a*r}" cy="${b*r}" r="${r*.2}" fill="#fff" opacity=".55"/><circle cx="${a*r}" cy="${b*r}" r="${r*.09}" fill="${stroke}"/>`).join('')}</g>`;

SC.push({title:'What is a neoplasm?',steps:[
 "A neoplasm is a new growth: an abnormal mass of tissue whose cells proliferate without normal control. The word tumor simply means a swelling or mass, but in pathology it usually means a neoplasm. Oncology is the study of tumors.",
 "The key word is autonomous. Normal growth answers to signals and stops when the job is done. A neoplasm keeps growing even after the original stimulus is removed, because acquired genetic changes have rewired its growth controls.",
 "So a neoplasm is not just extra cells. It is a clone of altered cells growing on its own program. That single idea separates neoplasia from every adaptation you have met so far."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Neoplasm: a new, autonomous growth','t-h2','data-s="0"')}
<g data-s="0" class="up">${MASS(220,215,95,'#f4b5ca','#b3243a')}${T(220,350,'tumor = mass','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${CARD(410,100,360,220,'#fff4d6','#7a5400','Autonomous growth',['keeps growing after','the stimulus is gone','acquired genetic changes','rewire growth control'],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,384,520,'extra cells, on their own program')}</g>
</svg>`});

SC.push({title:'Clonal growth',steps:[
 "Neoplasms are clonal: every tumor cell descends from one single altered cell, so the whole mass shares its founding genetic changes. Hyperplasia is the opposite: many different cells respond to a stimulus, which we call polyclonal, and it regresses when the stimulus stops.",
 "Clonality can be tested. A plasma cell tumor makes only one light chain type, kappa or lambda, instead of the normal mixture. Lymphoid tumors show one identical antigen receptor rearrangement in every cell.",
 "X chromosome inactivation gives another test in females: a clonal growth expresses the same X chromosome in all its cells. One founder, one clone, one shared signature."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One founder cell, one clone','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,84,360,240,'#e3ecf9')}${T(210,118,'Hyperplasia: polyclonal','t-l','style="font-size:17px;fill:#1f4a8a"')}
${[0,1,2,3,4,5].map(i=>CELL(105+(i%3)*105,175+Math.floor(i/3)*80,30,['#f4b5ca','#bfe3c8','#f7d9a8','#c9d8f4','#e8e1f4','#f9d2d8'][i],'#4a3d8f')).join('')}
${T(210,306,'many cells answer a stimulus','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,84,360,240,'#fde8eb')}${T(590,118,'Neoplasia: monoclonal','t-l f-coral','style="font-size:17px"')}
${[0,1,2,3,4,5].map(i=>CELL(485+(i%3)*105,175+Math.floor(i/3)*80,30,'#f4b5ca','#b3243a')).join('')}
${T(590,306,'all cells share one founder','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${PILL(210,376,'kappa OR lambda, not both','#fff4d6','#7a5400',14)}${PILL(575,376,'one receptor rearrangement','#e3f5ea','#1f6b3c',14)}</g>
</svg>`});

SC.push({title:'Parenchyma and stroma',steps:[
 "Every solid tumor has two parts. The parenchyma is the neoplastic cells themselves, and it decides the tumor name and behavior. The stroma is the supporting connective tissue and blood vessels the tumor recruits to feed itself.",
 "Stroma is not decoration. Without vessels, a tumor cannot grow beyond a tiny size, so tumors stimulate new vessel growth. Some carcinomas provoke a dense fibrous stroma called desmoplasia, making them hard and gritty, like a scirrhous breast cancer.",
 "When you name a tumor, you name its parenchyma. When you judge how it behaves, you judge the parenchyma too. The stroma is the scaffolding and supply line."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Parenchyma names it, stroma feeds it','t-h2','data-s="0"')}
<g data-s="0">${MASS(300,220,120,'#f4b5ca','#b3243a')}
${[0,1,2].map(i=>`<path d="M${120+i*30} 390 C${180+i*40} 330 ${230+i*40} 320 ${285+i*30} 300" stroke="#d1344b" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
${PILL(300,96,'parenchyma: neoplastic cells','#fde8eb','#b3243a',14)}</g>
<g data-s="1" class="up">${CARD(480,120,300,200,'#fff4d6','#7a5400','Stroma',['connective tissue','blood vessels','desmoplasia = dense','fibrous reaction'],15)}</g>
<g data-s="2" class="pop tb">${BAR(150,384,500,'name and behavior come from parenchyma')}</g>
</svg>`});

SC.push({title:'Benign vs malignant',steps:[
 "Benign and malignant tumors are judged on four features: differentiation, growth rate, local invasion, and metastasis. Benign tumors are well differentiated, slow growing, and stay put. Malignant tumors, the cancers, invade surrounding tissue and can spread to distant sites.",
 "Of the four, invasion and metastasis define malignancy. A tumor that has spread to a distant site is malignant by definition, whatever it looks like. No benign tumor metastasizes.",
 "Think of it as a spectrum judged feature by feature, not a single test. The next scenes take each feature in turn, because exams love to mix them up."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Four features decide','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,240,'#e3f5ea','#1f6b3c','Benign',['well differentiated','slow growth','no invasion','no metastasis'],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,240,'#fde8eb','#b3243a','Malignant',['poorly differentiated','rapid growth','invades locally','metastasizes'],15)}</g>
<g data-s="2" class="pop tb">${BAR(120,360,560,'metastasis = malignant, by definition')}</g>
</svg>`});

SC.push({title:'Differentiation and anaplasia',steps:[
 "Differentiation means how closely tumor cells resemble their tissue of origin. Benign tumors and well differentiated cancers still look and act like the parent tissue: glands form glands, squamous cells make keratin.",
 "Anaplasia is the loss of differentiation, the microscopic face of malignancy. Cells vary wildly in size and shape, called pleomorphism. Nuclei are large and dark, with a high nucleus to cytoplasm ratio and prominent nucleoli.",
 "Add abnormal mitoses, giant cells and loss of orderly polarity, and the cells barely remember what they were. The less a tumor resembles its origin, the more aggressive it tends to be."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'How much does it resemble its origin?','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,84,360,240,'#e3f5ea')}${T(210,118,'Well differentiated','t-l f-teal','style="font-size:18px"')}
${[0,1,2,3,4,5].map(i=>CELL(105+(i%3)*105,175+Math.floor(i/3)*80,30,'#bfe3c8','#1f6b3c',.38)).join('')}
${T(210,306,'uniform cells, glands form glands','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,84,360,240,'#fde8eb')}${T(590,118,'Anaplastic','t-l f-coral','style="font-size:18px"')}
${CELL(490,170,22,'#f4b5ca','#7a1030',.62)}${CELL(590,160,40,'#f4b5ca','#7a1030',.68)}${CELL(700,178,26,'#f4b5ca','#7a1030',.6)}
${CELL(500,262,34,'#f4b5ca','#7a1030',.66)}${CELL(625,268,20,'#f4b5ca','#7a1030',.62)}${CELL(715,258,30,'#f4b5ca','#7a1030',.7)}
${T(590,306,'pleomorphism, dark big nuclei','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${PILL(230,376,'high nucleus : cytoplasm','#fff4d6','#7a5400',14)}${PILL(565,376,'abnormal mitoses · giant cells','#fff4d6','#7a5400',14)}</g>
</svg>`});

SC.push({title:'Growth rate and mitoses',steps:[
 "Benign tumors usually grow slowly over years, and some stop or even regress. Malignant tumors generally grow faster, though the range is wide: some cancers creep, and a few benign tumors enlarge quickly, for example under hormone stimulation.",
 "Under the microscope, many mitoses, and especially abnormal tripolar or multipolar mitoses, point toward malignancy. Rapid growth can also outstrip the blood supply, leaving areas of necrosis and hemorrhage inside the tumor.",
 "Growth rate supports the diagnosis but never proves it. A slow tumor can still be cancer, and speed alone does not make a tumor malignant. Invasion and metastasis remain the deciding features."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Slow and orderly vs fast and chaotic','t-h2','data-s="0"')}
<g data-s="0"><line x1="90" y1="330" x2="720" y2="330" stroke="#a9b3c4" stroke-width="3"/><line x1="90" y1="330" x2="90" y2="110" stroke="#a9b3c4" stroke-width="3"/>
<path d="M100 326 C300 318 520 300 710 282" stroke="#1f8a4c" stroke-width="6" fill="none" stroke-linecap="round"/>
<path d="M100 326 C280 320 430 260 560 180 C620 142 670 124 710 116" stroke="#d1344b" stroke-width="6" fill="none" stroke-linecap="round"/>
${T(610,262,'benign: slow, years','t-s f-teal','style="font-size:14px;font-weight:700"')}
${T(590,102,'malignant: faster','t-s f-coral','style="font-size:14px;font-weight:700"')}
${T(400,366,'time','t-s','style="font-size:14px"')}</g>
<g data-s="1">${PILL(250,150,'many, abnormal mitoses','#fde8eb','#b3243a',14)}${PILL(250,198,'necrosis: outgrows supply','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="pop tb">${BAR(150,404,500,'speed supports, invasion decides')}</g>
</svg>`});

SC.push({title:'Capsule, borders, invasion',steps:[
 "Benign tumors often expand as a cohesive ball, pushing tissue aside and compressing it into a fibrous capsule. They feel circumscribed and shell out cleanly at surgery. Their border is a pushing border.",
 "Malignant tumors infiltrate. Irregular tongues and single cells invade surrounding tissue, destroying it, with no true capsule. That infiltrative border is why cancer surgery takes a margin of normal tissue around the tumor.",
 "Exceptions keep you honest. Some benign growths are locally aggressive, like desmoid fibromatosis, and some cancers rarely metastasize, like basal cell carcinoma. Behavior is a spectrum, judged on all features together."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pushing border vs infiltrative border','t-h2','data-s="0"')}
<g data-s="0" class="up"><circle cx="210" cy="215" r="105" fill="none" stroke="#1f8a4c" stroke-width="5" stroke-dasharray="10 6"/>${MASS(210,215,88,'#bfe3c8','#1f6b3c')}${T(210,356,'capsule, pushes tissue aside','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${MASS(590,215,80,'#f4b5ca','#b3243a')}
${[0,1,2,3,4,5,6,7].map(i=>{const a=i*Math.PI/4;return `<line x1="${590+Math.cos(a)*72}" y1="${215+Math.sin(a)*72}" x2="${590+Math.cos(a)*122}" y2="${215+Math.sin(a)*122}" stroke="#b3243a" stroke-width="6" stroke-linecap="round"/>`}).join('')}
${T(590,356,'infiltrates, no true capsule','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'a spectrum: judge all features together')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['What makes a neoplasm autonomous?','It grows after the stimulus is gone',"Checkpoint one. Pause and answer. First: what does autonomous growth mean? The answer: the neoplasm keeps growing even after the original stimulus is removed, because of acquired genetic changes."],
 ['Hyperplasia vs neoplasia: clonality?','Hyperplasia polyclonal, neoplasia monoclonal',"Second: how does clonality differ between hyperplasia and neoplasia? The answer: hyperplasia is polyclonal, many cells responding to a stimulus; a neoplasm is monoclonal, descended from one altered cell."],
 ['Two features that define malignancy?','Invasion and metastasis',"Third: which two features define a malignant tumor? The answer: local invasion and metastasis. A tumor that has metastasized is malignant by definition."]]));

SC.push({title:'Naming benign tumors',steps:[
 "Benign tumors usually take the cell or tissue name plus the suffix oma. Fat gives lipoma, cartilage gives chondroma, bone gives osteoma, smooth muscle gives leiomyoma, and blood vessels give hemangioma.",
 "Benign epithelial tumors have special names. An adenoma forms glands, a papilloma grows as finger-like projections from a surface, and a cystadenoma is a cystic glandular tumor, common in the ovary.",
 "The table pairs tissue with name. Learn the tissue roots, lipo, chondro, osteo, leio, rhabdo, and the names build themselves, benign and malignant alike."],
html:()=>TABLE('Benign naming: tissue + -oma',['Tissue','Benign tumor','Example site'],[
 ['Fat','lipoma','subcutaneous tissue',0],
 ['Cartilage / bone','chondroma / osteoma','joint / skull',0],
 ['Smooth muscle','leiomyoma','uterus (fibroid)',0],
 ['Skeletal muscle','rhabdomyoma','heart in children',1],
 ['Blood vessels','hemangioma','skin, liver',1],
 ['Glandular epithelium','adenoma','colon polyp, thyroid',2],
 ['Surface epithelium','papilloma','skin wart-like growth',2],
 ['Cystic glandular','cystadenoma','ovary',2]],
 'roots first: lipo · chondro · osteo · leio · rhabdo')});

SC.push({title:'Naming malignant tumors',steps:[
 "Malignant tumors split by lineage. Carcinoma means a malignant epithelial tumor: adenocarcinoma forms glands, squamous cell carcinoma resembles squamous epithelium. Sarcoma means a malignant mesenchymal tumor, from connective tissue or muscle.",
 "So the benign and malignant names pair up. Lipoma becomes liposarcoma, leiomyoma becomes leiomyosarcoma, osteoma becomes osteosarcoma. Same root, new suffix, completely different behavior.",
 "Blood cancers break the pattern in their own way: leukemia grows in marrow and blood, lymphoma forms masses in lymphoid tissue, and myeloma is a clonal plasma cell tumor in marrow."],
html:()=>TABLE('Malignant naming: carcinoma vs sarcoma',['Lineage','Malignant name','Examples'],[
 ['Epithelium','carcinoma','adenocarcinoma',0],
 ['Squamous epithelium','squamous cell carcinoma','skin, lung, cervix',0],
 ['Fat / cartilage','liposarcoma / chondrosarcoma','retroperitoneum, bone',1],
 ['Smooth muscle','leiomyosarcoma','uterus, gut wall',1],
 ['Bone / skeletal muscle','osteosarcoma / rhabdomyosarcoma','long bones, children',1],
 ['Marrow and blood','leukemia','acute and chronic forms',2],
 ['Lymphoid tissue','lymphoma','lymph nodes',2],
 ['Plasma cells','myeloma','bone marrow',2]],
 'carcinoma = epithelial · sarcoma = mesenchymal')});

SC.push({title:'The -oma exceptions',steps:[
 "Now the trap: some malignant tumors end in oma. Melanoma is malignant melanocytes, lymphoma is malignant lymphoid cells, seminoma is a malignant germ cell tumor of the testis, and mesothelioma is a malignant tumor of the pleura, linked to asbestos.",
 "These names are historical accidents, and exams exploit them. Never judge behavior by the suffix alone. Ask instead: does it invade, and can it metastasize?",
 "Hepatoma is another outdated name, for hepatocellular carcinoma. When a name sounds benign but the behavior is malignant, trust the behavior every time."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Ends in -oma, still malignant','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,180,220,'#fde8eb','#b3243a','Melanoma',['melanocytes','skin, eye','metastasizes','early'],14)}</g>
<g data-s="0" class="up">${CARD(212,84,180,220,'#fde8eb','#b3243a','Lymphoma',['lymphoid cells','nodes, organs','a true cancer'],14)}</g>
<g data-s="1" class="up">${CARD(404,84,180,220,'#fde8eb','#b3243a','Seminoma',['germ cells','testis','radiosensitive'],14)}</g>
<g data-s="1" class="up">${CARD(596,84,184,220,'#fde8eb','#b3243a','Mesothelioma',['pleura','asbestos link','infiltrative'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'judge behavior, never the suffix alone')}</g>
</svg>`});

SC.push({title:'Special names to know',steps:[
 "A teratoma comes from germ cells and contains tissues from more than one germ layer: skin, hair, teeth, gut, even neural tissue in one mass. Mature teratomas, like the ovarian dermoid cyst, are usually benign; immature ones are malignant.",
 "Two look-alikes are not true neoplasms. A hamartoma is disorganized mature tissue native to its site, and a choristoma is normal tissue in the wrong place, like pancreatic tissue in the stomach wall.",
 "Mixed tumors contain more than one neoplastic element from one clone, like the benign pleomorphic adenoma of salivary glands. And the suffix blastoma means an embryonal, immature tumor of childhood: neuroblastoma, retinoblastoma, nephroblastoma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Teratoma, hamartoma, blastoma','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','Teratoma',['germ cell origin','more than one','germ layer: skin,','hair, teeth, gut'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#e3ecf9','#1f4a8a','Not true neoplasms',['hamartoma: native','tissue, disorganized','choristoma: normal','tissue, wrong place'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','-blastoma',['embryonal, immature','childhood tumors','neuroblastoma','retinoblastoma'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'mixed tumor: one clone, several elements')}</g>
</svg>`});

SC.push({title:'Dysplasia to invasion',steps:[
 "Dysplasia is disordered, precancerous growth: cells lose orderly maturation and show atypia, but they have not invaded. It arises in settings like chronic inflammation, HPV infection of the cervix, or Barrett esophagus, and early dysplasia can still regress.",
 "When atypical cells fill the full thickness of the epithelium but the basement membrane is intact, that is carcinoma in situ. It looks like cancer under the microscope, yet it cannot metastasize, because it has not crossed the membrane.",
 "Once cells breach the basement membrane into the tissue beneath, it is invasive carcinoma, with access to vessels and lymphatics. That single membrane is the border between in situ and invasive disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'The basement membrane is the border','t-h2','data-s="0"')}
<g data-s="0"><rect x="60" y="150" width="680" height="90" rx="12" fill="#f8e6ea"/><rect x="60" y="240" width="680" height="10" fill="#13284d"/>
${T(400,282,'basement membrane','t-s','style="font-size:14px;font-weight:700"')}
${[0,1,2,3,4,5,6,7].map(i=>CELL(115+i*82,195,26,'#f4b5ca','#b3243a',.55)).join('')}
${T(400,128,'carcinoma in situ: full thickness, membrane intact','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${PILL(210,340,'dysplasia: disordered, not invaded','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${CELL(560,322,24,'#f4b5ca','#7a1030',.6)}${CELL(640,348,24,'#f4b5ca','#7a1030',.6)}${ARR(600,252,600,300,'#b3243a')}${PILL(590,398,'breach = invasive carcinoma','#fde8eb','#b3243a',13)}</g>
</svg>`});

SC.push({title:'Benign does not mean harmless',steps:[
 "Benign describes behavior, not danger. A benign meningioma inside the rigid skull can compress the brain. A benign polyp can obstruct the bowel, and a uterine leiomyoma can cause heavy bleeding and infertility.",
 "Benign endocrine tumors can secrete hormones: a pituitary prolactinoma, a parathyroid adenoma raising calcium, or an insulinoma causing dangerous hypoglycemia. Small mass, whole-body effects.",
 "And some benign tumors are precursors: a colonic adenoma can progress to adenocarcinoma over years. So the clinical question is never just benign or malignant. It is also where, how big, what it secretes, and what it may become."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Benign behavior, real danger','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','By location',['meningioma in skull','polyp obstructs bowel','leiomyoma: bleeding'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#e3ecf9','#1f4a8a','By secretion',['prolactinoma','parathyroid adenoma','insulinoma: low','blood sugar'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','By progression',['colonic adenoma','can become','adenocarcinoma','over years'],14)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'where, how big, what it secretes, what next')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Carcinoma vs sarcoma?','Carcinoma epithelial, sarcoma mesenchymal',"Checkpoint two. Pause and answer. First: what separates a carcinoma from a sarcoma? The answer: carcinoma is a malignant epithelial tumor; sarcoma is a malignant mesenchymal tumor."],
 ['Name two malignant -oma tumors','Melanoma and lymphoma (also seminoma)',"Second: name two malignant tumors that end in oma. The answer: melanoma and lymphoma, and also seminoma and mesothelioma. Never trust the suffix alone."],
 ['Carcinoma in situ vs invasive?','Basement membrane intact vs breached',"Third: what separates carcinoma in situ from invasive carcinoma? The answer: in situ disease has an intact basement membrane and cannot metastasize; invasion breaches that membrane."]]));

SC.push({title:'Summary: neoplasia at a glance',steps:[
 "Line it up. A neoplasm is an autonomous, clonal new growth that persists after its stimulus is gone. Its parenchyma gives the name and behavior; its stroma supplies vessels and support.",
 "Benign tumors are well differentiated, slow, circumscribed and never metastasize. Malignant tumors show anaplasia, faster growth, invasion and metastasis, and invasion with metastasis is the defining pair.",
 "Naming follows lineage: tissue plus oma for most benign tumors, carcinoma for malignant epithelium, sarcoma for malignant mesenchyme, with melanoma, lymphoma, seminoma and mesothelioma as the famous exceptions."],
html:()=>TABLE('Neoplasia at a glance',['Piece','Benign','Malignant'],[
 ['Differentiation','well, resembles origin','poor, anaplastic',0],
 ['Growth','slow, years','faster, necrosis',0],
 ['Border','capsule, pushing','infiltrative',1],
 ['Metastasis','never','can spread distantly',1],
 ['Epithelial name','adenoma, papilloma','carcinoma',2],
 ['Mesenchymal name','lipoma, leiomyoma','liposarcoma, leiomyosarcoma',2],
 ['Watch out','can still harm by site','melanoma, lymphoma are -oma',2]],
 'autonomous · clonal · invasion and metastasis decide')});

const Q=[
 {q:"A neoplasm is best defined as:",o:["An autonomous, clonal new growth persisting after the stimulus is removed","Any increase in cell number in response to a stimulus","A mass made only of inflammatory cells"],a:0,w:"Neoplasia is autonomous clonal proliferation driven by acquired genetic changes. Stimulus-dependent, polyclonal growth is hyperplasia."},
 {q:"Which finding proves a lymphoid proliferation is clonal?",o:["All cells share one identical antigen receptor rearrangement","The lymph node is enlarged","Many different cell types are present"],a:0,w:"A monoclonal population shares one receptor rearrangement (or one light chain type). A reactive node is polyclonal and mixed."},
 {q:"The component of a tumor that determines its name and behavior is the:",o:["Parenchyma","Stroma","Capsule"],a:0,w:"Parenchyma is the neoplastic cells; stroma is recruited connective tissue and vessels that support them."},
 {q:"Which feature alone establishes that a tumor is malignant?",o:["Metastasis to a distant site","Rapid growth","Large size"],a:0,w:"Metastasis defines malignancy. Benign tumors can grow fast or large, but they never metastasize."},
 {q:"Anaplasia refers to:",o:["Loss of differentiation, with pleomorphism and high nucleus to cytoplasm ratio","Orderly maturation of tumor cells","Formation of a fibrous capsule"],a:0,w:"Anaplastic cells barely resemble their origin: pleomorphic, hyperchromatic, prominent nucleoli, abnormal mitoses."},
 {q:"A benign tumor of smooth muscle is a:",o:["Leiomyoma","Leiomyosarcoma","Rhabdomyoma"],a:0,w:"Leio- means smooth muscle and -oma marks benign here. Leiomyosarcoma is the malignant counterpart; rhabdo- is skeletal muscle."},
 {q:"A malignant tumor of glandular epithelium is an:",o:["Adenocarcinoma","Adenoma","Cystadenoma"],a:0,w:"Carcinoma means malignant epithelium; adeno- adds gland formation. Adenoma and cystadenoma are benign."},
 {q:"Which of these -oma tumors is malignant?",o:["Melanoma","Lipoma","Chondroma"],a:0,w:"Melanoma, lymphoma, seminoma and mesothelioma are malignant despite the -oma ending. Lipoma and chondroma are benign."},
 {q:"A teratoma contains:",o:["Tissues from more than one germ layer","Only one mature tissue type","Normal tissue in an abnormal site only"],a:0,w:"Germ cell origin lets teratomas form skin, hair, teeth, gut and neural tissue in one mass. Normal tissue in the wrong place is a choristoma."},
 {q:"Carcinoma in situ cannot metastasize because:",o:["The basement membrane is still intact","The cells are well differentiated","It grows too slowly"],a:0,w:"Full-thickness atypia without basement membrane breach has no access to vessels or lymphatics. Breach makes it invasive carcinoma."}];
const V=[
 {t:"Uterine mass that shells out",s:"A 44-year-old woman has heavy menstrual bleeding. Imaging shows a round, well-circumscribed uterine mass. At surgery it shells out cleanly, and microscopy shows uniform smooth muscle cells in bundles with no atypia and rare normal mitoses.",q:"What is the most likely diagnosis?",o:["Leiomyoma","Leiomyosarcoma","Endometrial adenocarcinoma","Teratoma","Lymphoma"],a:0,w:["A circumscribed, uniform smooth muscle tumor with no atypia is a benign leiomyoma, the common uterine fibroid.","Leiomyosarcoma shows atypia, many and abnormal mitoses, necrosis and infiltrative borders.","Adenocarcinoma arises from endometrial glands, not smooth muscle bundles.","Teratomas contain multiple germ layer tissues, usually in the ovary.","Lymphoma is a malignant lymphoid mass, not smooth muscle."]},
 {t:"Pigmented lesion that spread",s:"A 58-year-old man has a dark, irregular skin lesion that has enlarged and changed color. Biopsy shows pleomorphic melanocytes invading the dermis, and imaging finds deposits in the liver.",q:"Which statement about this tumor is correct?",o:["It is malignant despite ending in -oma, proven by metastasis","It is benign because its name ends in -oma","It is a hamartoma of melanocytes","It is carcinoma in situ","It is a sarcoma of the skin"],a:0,w:["Melanoma is a malignant melanocytic tumor, and liver deposits are metastases, which define malignancy.","The -oma suffix misleads here; melanoma, lymphoma, seminoma and mesothelioma are malignant.","A hamartoma is disorganized native tissue without invasion or metastasis.","In situ disease has not invaded; this tumor invades dermis and has spread.","Sarcoma is malignant mesenchyme; melanoma arises from melanocytes."]},
 {t:"Cervical biopsy after abnormal Pap",s:"A 31-year-old woman with HPV infection has a cervical biopsy showing atypical cells replacing the full thickness of the squamous epithelium, with loss of maturation. The basement membrane is intact and there is no stromal invasion.",q:"What is the correct term?",o:["Carcinoma in situ","Invasive squamous cell carcinoma","Dysplasia limited to the basal layer only","Papilloma","Metaplasia"],a:0,w:["Full-thickness atypia with an intact basement membrane is carcinoma in situ; it cannot yet metastasize.","Invasive carcinoma requires breach of the basement membrane into stroma.","Full-thickness involvement goes beyond low-grade, basal-only dysplasia.","A papilloma is a benign finger-like epithelial growth.","Metaplasia is a change of cell type, not full-thickness atypia."]},
 {t:"Ovarian cyst with hair and teeth",s:"A 26-year-old woman has an ovarian cyst removed. Inside are hair, sebaceous material, skin and a formed tooth. Microscopy shows mature tissues only, with no immature neural elements.",q:"What is this tumor?",o:["Mature cystic teratoma, usually benign","Cystadenocarcinoma","Hamartoma of the ovary","Seminoma","Pleomorphic adenoma"],a:0,w:["Skin, hair and teeth are tissues from more than one germ layer: a mature teratoma, the classic ovarian dermoid cyst, usually benign.","Cystadenocarcinoma is a malignant glandular cystic tumor without hair and teeth.","A hamartoma is native tissue disorganized at its own site, not multiple germ layers.","Seminoma is a malignant germ cell tumor of the testis, without mature varied tissues.","Pleomorphic adenoma is a benign mixed tumor of salivary glands."]}];
ANIM.lesson({slug:"neoplasia-definitions",audio:1,les:["p-neo"],title:"Neoplasia 1: definitions and naming",crumb:"Pathology · Neoplasia",
 lede:"What a neoplasm is: autonomous clonal growth, parenchyma and stroma, benign versus malignant by differentiation, growth rate, invasion and metastasis, anaplasia, naming rules for benign tumors, carcinoma and sarcoma, the malignant -oma exceptions, teratoma and blastoma, dysplasia to carcinoma in situ to invasion.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Neoplasm</td><td>Autonomous, clonal new growth; persists after the stimulus is removed; acquired genetic changes</td></tr>
<tr><td>Hyperplasia vs neoplasia</td><td>Polyclonal and stimulus-dependent vs monoclonal and autonomous</td></tr>
<tr><td>Clonality tests</td><td>One light chain (kappa or lambda), one receptor rearrangement, one active X chromosome</td></tr>
<tr><td>Parenchyma / stroma</td><td>Neoplastic cells name and drive the tumor; stroma supplies vessels (desmoplasia = dense fibrous stroma)</td></tr>
<tr><td>Benign</td><td>Well differentiated, slow, circumscribed/capsule, no invasion, never metastasizes</td></tr>
<tr><td>Malignant</td><td>Poorly differentiated/anaplastic, faster, infiltrative; invasion + metastasis define malignancy</td></tr>
<tr><td>Anaplasia</td><td>Pleomorphism, hyperchromatic large nuclei, high N:C ratio, prominent nucleoli, abnormal mitoses</td></tr>
<tr><td>Benign naming</td><td>Tissue + -oma: lipoma, chondroma, leiomyoma; adenoma (glands), papilloma (finger-like), cystadenoma (cystic)</td></tr>
<tr><td>Malignant naming</td><td>Carcinoma = epithelial (adenocarcinoma, squamous cell); sarcoma = mesenchymal (liposarcoma, osteosarcoma)</td></tr>
<tr><td>-oma exceptions</td><td>Melanoma, lymphoma, seminoma, mesothelioma are malignant despite the suffix</td></tr>
<tr><td>Special names</td><td>Teratoma (more than one germ layer); hamartoma/choristoma not true neoplasms; -blastoma = embryonal childhood tumor</td></tr>
<tr><td>Dysplasia → CIS → invasion</td><td>Disordered precancerous growth; full thickness with intact basement membrane = in situ; breach = invasive carcinoma</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Metastasis settles it.</b> A tumor that has spread distantly is malignant by definition, whatever its name or appearance.</div>
<div class="pearl"><b>Never trust the suffix.</b> Melanoma, lymphoma, seminoma and mesothelioma end in -oma and are cancers.</div>
<div class="pearl"><b>Benign is behavior, not safety.</b> Location, hormone secretion and precursor potential can still make a benign tumor dangerous.</div></div>`,quiz:Q,cases:V});
