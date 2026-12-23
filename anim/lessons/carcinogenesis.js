/* Animated lesson: Carcinogenesis (MedPath Pathology, neoplasia). Original content. */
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

SC.push({title:'Cancer is a genetic disease',steps:[
 "Cancer begins with damage to DNA in a single cell. Mutations accumulate in genes that control growth, division, death and repair, and the altered cell passes them to all its descendants: a clone.",
 "One mutation is rarely enough. Most cancers need several driver mutations, gathered over years, which is why cancer incidence rises steeply with age and why precancerous lesions come first.",
 "The classic sequence is colon cancer: loss of APC starts a polyp, KRAS mutation drives growth, and loss of p53 helps the final step to carcinoma. Normal, then adenoma, then cancer: carcinogenesis is multistep."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One cell, accumulating mutations','t-h2','data-s="0"')}
<g data-s="0">${CELL(150,210,52,'#e3f5ea','#1f8a4c')}${DNA(150,330)}${T(150,292,'DNA damage','t-s','style="font-size:14px;font-weight:700"')}
${ARR(225,210,300,210,'#d1344b')}${CELL(370,210,52)}${T(370,292,'mutated clone','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${[0,1,2,3,4,5].map(i=>CELL(540+(i%3)*78,168+Math.floor(i/3)*86,34)).join('')}${T(618,292,'driver mutations add up','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${PILL(210,378,'APC loss → polyp','#fff4d6','#7a5400',14)}${PILL(420,378,'KRAS → growth','#fde8eb','#b3243a',14)}${PILL(615,378,'p53 loss → carcinoma','#e3ecf9','#1f4a8a',14)}</g>
</svg>`});

SC.push({title:'Gas pedal and brakes',steps:[
 "Two gene families run the story. Proto-oncogenes are the gas pedal: normal genes that promote growth. Mutate one into an oncogene and the pedal sticks down. Only one copy needs to change, so oncogenes act dominantly.",
 "Tumor suppressor genes are the brakes: they restrain growth, enforce checkpoints and trigger death of damaged cells. Both copies usually must be lost before the brake fails, so suppressor loss is recessive at the cell level.",
 "Cancer is the combination: pedals stuck down and brakes cut. Every gene in this lesson is one or the other, so classify first and memorize second."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Oncogene = stuck gas · suppressor loss = cut brakes','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Oncogene (gain)',['proto-oncogene mutated','growth signal always ON','one copy is enough','dominant'],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Tumor suppressor (loss)',['brake on growth','checkpoint · repair · death','both copies must go','recessive in the cell'],15)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'pedal down + brakes cut = cancer')}</g>
</svg>`});

SC.push({title:'Switching an oncogene on',steps:[
 "There are three classic ways to activate a proto-oncogene. First, a point mutation changes the protein so it is permanently active: KRAS locked in its on state is the famous example.",
 "Second, gene amplification makes many extra copies, so the cell overproduces a normal protein: HER2 in breast cancer and N-MYC in neuroblastoma.",
 "Third, a chromosomal translocation moves a gene next to a powerful promoter or fuses it to another gene: MYC in Burkitt lymphoma and BCR-ABL in chronic myeloid leukemia. Mutation, amplification, translocation: three roads to too much growth signal."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three ways to turn the pedal on','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Point mutation',['protein stuck ON','KRAS in colon,','pancreas, lung'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Amplification',['many gene copies','HER2: breast','N-MYC: neuroblastoma'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Translocation',['new promoter or fusion','MYC: Burkitt','BCR-ABL: CML'],14)}</g>
<g data-s="2" class="pop tb">${BAR(170,350,460,'too much signal, three roads')}</g>
</svg>`});

SC.push({title:'Growth factor receptors',steps:[
 "Growth signals start at the cell surface. Some tumors make their own growth factor and stimulate themselves, an autocrine loop. Others overproduce the receptor, so even a whisper of signal becomes a shout.",
 "HER2 is the model: amplification of this receptor gene drives a subset of breast and gastric cancers, and it is a drug target, blocked by trastuzumab. EGFR plays a similar role in lung cancer and glioblastoma.",
 "Notice the pattern: the same pathway can be hit at the factor, the receptor, or below. Exams ask which level, so anchor HER2 to amplification and to targeted therapy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Too many receptors, too much signal','t-h2','data-s="0"')}
<g data-s="0">${BOX(90,240,620,120,'#f8e6ea')}${T(400,392,'tumor cell','t-s','style="font-size:14px;font-weight:700"')}
${[0,1,2,3,4,5,6].map(i=>`<g transform="translate(${160+i*80} 240)"><line x1="0" y1="0" x2="0" y2="-64" stroke="#b3243a" stroke-width="6" stroke-linecap="round"/><circle cx="0" cy="-76" r="13" fill="#f4b5ca" stroke="#b3243a" stroke-width="3"/></g>`).join('')}
${T(400,120,'amplified receptors crowd the surface','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${PILL(230,196,'HER2 amplified: breast, stomach','#fde8eb','#b3243a',14)}${PILL(565,196,'EGFR: lung, glioblastoma','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="pop tb">${BAR(160,404,480,'HER2 → trastuzumab: gene to drug')}</g>
</svg>`});

SC.push({title:'RAS and BCR-ABL: signals stuck on',steps:[
 "Inside the cell, RAS is a molecular switch: on when bound to GTP, off when it hydrolyzes GTP to GDP. Mutant KRAS cannot switch off, so growth signaling runs constantly. KRAS mutations appear in colon, pancreatic and lung cancers.",
 "A translocation between chromosomes 9 and 22 creates BCR-ABL, a fusion tyrosine kinase that is always active. It drives chronic myeloid leukemia, and the drug imatinib blocks it: the first great targeted cancer therapy.",
 "Both teach the same lesson: one stuck switch can drive a cancer, and a stuck switch can be a drug target."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Switches that cannot turn off','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,84,360,220,'#fde8eb')}${T(210,118,'RAS stuck ON','t-l f-coral','style="font-size:18px"')}
${T(210,158,'GTP bound = on · GDP = off','t-s','style="font-size:14px"')}
${T(210,196,'mutant KRAS cannot hydrolyze GTP','t-s','style="font-size:14px;font-weight:700"')}
${T(210,240,'colon · pancreas · lung','t-s','style="font-size:14px"')}</g>
<g data-s="1" class="up">${BOX(410,84,360,220,'#e3ecf9')}${T(590,118,'BCR-ABL fusion kinase','t-l','style="font-size:18px;fill:#1f4a8a"')}
${T(590,158,'t(9;22) · Philadelphia chromosome','t-s','style="font-size:14px"')}
${T(590,196,'always-active tyrosine kinase → CML','t-s','style="font-size:14px;font-weight:700"')}
${T(590,240,'blocked by imatinib','t-s','style="font-size:14px"')}</g>
<g data-s="2" class="pop tb">${BAR(150,340,500,'a stuck switch can be a drug target')}</g>
</svg>`});

SC.push({title:'MYC and the cell-cycle engine',steps:[
 "Some oncogenes act in the nucleus as transcription factors. MYC switches on genes for growth and division. In Burkitt lymphoma a translocation between chromosomes 8 and 14 places MYC beside the immunoglobulin heavy chain promoter, so it never turns off.",
 "Other oncogenes drive the cell-cycle engine directly. Cyclin D1 pushes cells from G1 into S phase; its translocation in mantle cell lymphoma, and amplification in some breast cancers, keep the cycle turning.",
 "Receptor, signal, transcription factor, cycle engine: wherever the pedal is stuck, the result is the same, division without permission."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'In the nucleus: MYC and cyclin D1','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','MYC transcription factor',['t(8;14) in Burkitt lymphoma','beside Ig heavy-chain promoter','growth genes always on'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Cyclin D1',['drives G1 → S phase','t(11;14) mantle cell lymphoma','amplified in some breast cancers'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'division without permission')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['One copy mutated is enough for which?','An oncogene (dominant gain)',"Checkpoint one. Pause and answer. First: mutation of a single copy is enough to drive growth for which gene family? The answer: an oncogene, a dominant gain of function. Tumor suppressors need both copies lost."],
 ['KRAS mutation does what to the switch?','Locks RAS in the GTP-bound ON state',"Second: what does a KRAS point mutation do? The answer: it prevents GTP hydrolysis, locking RAS in its on state so growth signaling never stops."],
 ['BCR-ABL: disease and drug?','CML, blocked by imatinib',"Third: the BCR-ABL fusion kinase drives which disease, and what blocks it? The answer: chronic myeloid leukemia, blocked by imatinib."]]));

SC.push({title:'Oncogenes at a glance',steps:[
 "Organize oncogenes by where they act in the pathway. At the surface: HER2 and EGFR receptors. In signal transduction: RAS and the BCR-ABL kinase. In the nucleus: MYC. At the cycle engine: cyclin D1 and CDK4.",
 "Match each to its activation mechanism: HER2 amplified, KRAS point-mutated, BCR-ABL and MYC translocated. The mechanism is often the exam question, not just the gene name.",
 "And remember BCL2, which we meet again with the hallmarks: it does not push division, it blocks cell death. Growth is only half the equation; survival is the other half."],
html:()=>TABLE('Oncogenes by level of action',['Gene','Mechanism','Classic tumor'],[
 ['HER2 / EGFR','amplification','breast / lung, glioblastoma',0],
 ['KRAS','point mutation, stuck on','colon, pancreas, lung',0],
 ['BCR-ABL','t(9;22) fusion kinase','chronic myeloid leukemia',1],
 ['MYC','t(8;14) translocation','Burkitt lymphoma',1],
 ['Cyclin D1','t(11;14) / amplification','mantle cell lymphoma',1],
 ['BCL2','t(14;18), blocks apoptosis','follicular lymphoma',2]],
 'surface · signal · nucleus · cycle · survival')});

SC.push({title:'Two hits: the Knudson model',steps:[
 "Tumor suppressors follow the two-hit rule. Each cell has two copies; cancer risk explodes only when both are lost. Knudson worked this out from retinoblastoma, a childhood eye tumor.",
 "In hereditary retinoblastoma, a child inherits one defective RB copy in every cell, so one more hit in a retinal cell starts a tumor: early onset, often both eyes. In sporadic disease, both hits must strike the same cell by chance: later, one eye, one tumor.",
 "That pattern, inherited first hit then somatic second hit, explains many familial cancer syndromes. The family history is the first hit made visible."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Both copies must go','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,84,360,230,'#e3ecf9')}${T(210,118,'Hereditary RB','t-l','style="font-size:18px;fill:#1f4a8a"')}
${T(210,156,'hit 1 inherited in every cell','t-s','style="font-size:14px;font-weight:700"')}
${T(210,192,'one more hit → tumor','t-s','style="font-size:14px"')}
${T(210,228,'early · both eyes · multiple','t-s','style="font-size:14px"')}</g>
<g data-s="1" class="up">${BOX(410,84,360,230,'#f6f8fb')}${T(590,118,'Sporadic RB','t-l','style="font-size:18px"')}
${T(590,156,'both hits by chance, same cell','t-s','style="font-size:14px;font-weight:700"')}
${T(590,192,'rare and slow','t-s','style="font-size:14px"')}
${T(590,228,'later · one eye · single','t-s','style="font-size:14px"')}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'family history = the first hit, visible')}</g>
</svg>`});

SC.push({title:'RB and p53: the gatekeepers',steps:[
 "RB protein guards the gate from G1 to S phase by holding the transcription factor E2F. Growth signals phosphorylate RB, E2F is released, and the cell divides. Lose RB, and the gate stands open. Human papillomavirus exploits this: its E7 protein disables RB.",
 "p53 is the guardian of the genome. DNA damage raises p53, which pauses the cycle for repair or, if damage is severe, triggers apoptosis. Lose p53 and damaged cells survive and divide. Inherited p53 mutation causes Li-Fraumeni syndrome, many cancers at young ages.",
 "HPV disables both gatekeepers: E6 destroys p53 and E7 disables RB. That one-two punch is how a virus causes cervical cancer."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'RB holds the gate · p53 guards the genome','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3ecf9','#1f4a8a','RB → E2F gate',['RB holds E2F, blocks G1 → S','phosphorylation releases E2F','HPV E7 disables RB'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3f5ea','#1f6b3c','p53 guardian',['DNA damage → arrest or apoptosis','loss: damaged cells survive','Li-Fraumeni if inherited'],14)}</g>
<g data-s="2">${PILL(240,362,'HPV E6 destroys p53','#fde8eb','#b3243a',14)}${PILL(545,362,'HPV E7 disables RB','#fde8eb','#b3243a',14)}</g>
</svg>`});

SC.push({title:'More brakes: APC, PTEN, NF1, VHL',steps:[
 "APC normally helps destroy beta-catenin, a growth-promoting transcription factor. Lose APC and beta-catenin accumulates: polyps form, and with more hits, colon cancer. Inherited APC loss is familial adenomatous polyposis, hundreds of polyps.",
 "PTEN is the brake on the PI3K growth pathway; its loss is common in prostate and endometrial cancers. NF1 normally switches RAS off, so losing it leaves RAS signaling high and causes neurofibromas.",
 "VHL tags hypoxia-inducible factor for destruction when oxygen is plentiful. Lose VHL and the cell behaves as if starved of oxygen, making VEGF and new vessels: clear cell kidney cancer and hemangioblastomas. Each brake, when cut, names a syndrome."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cut brakes, named syndromes','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,185,230,'#fff4d6','#7a5400','APC',['β-catenin rises','polyps → colon','cancer','FAP if inherited'],13)}</g>
<g data-s="1" class="up">${CARD(215,84,185,230,'#fde8eb','#b3243a','PTEN',['PI3K brake off','prostate and','endometrial','cancers'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,185,230,'#e3ecf9','#1f4a8a','NF1',['RAS stays on','neurofibromas','café-au-lait','spots'],13)}</g>
<g data-s="2" class="up">${CARD(605,84,185,230,'#e3f5ea','#1f6b3c','VHL',['HIF not destroyed','VEGF, vessels','clear cell RCC','hemangioblastoma'],13)}</g>
<g data-s="2" class="pop tb">${BAR(170,350,460,'each cut brake names a syndrome')}</g>
</svg>`});

SC.push({title:'Caretakers: DNA repair genes',steps:[
 "Some suppressors are caretakers: they repair DNA. Lose them and mutations accumulate everywhere, feeding carcinogenesis. BRCA1 and BRCA2 repair double-strand breaks by homologous recombination; inherited loss means high breast and ovarian cancer risk.",
 "Mismatch repair genes such as MLH1 and MSH2 fix copying errors. Lose them, as in Lynch syndrome, and short repeated DNA stretches become unstable: microsatellite instability, with colon and endometrial cancers.",
 "Nucleotide excision repair removes bulky damage such as ultraviolet-induced dimers. Its failure is xeroderma pigmentosum: extreme sun sensitivity and skin cancers in childhood. Gatekeepers control growth; caretakers protect the genome itself."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Caretakers protect the genome','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','BRCA1 / BRCA2',['double-strand break repair','homologous recombination','breast + ovarian risk'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','MLH1 / MSH2',['mismatch repair','Lynch syndrome','microsatellite instability'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Excision repair',['removes UV dimers','xeroderma pigmentosum','childhood skin cancers'],13)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'gatekeepers govern · caretakers repair')}</g>
</svg>`});

SC.push({title:'The hallmarks of cancer',steps:[
 "Step back and ask what every cancer must achieve, whatever the genes. The classic hallmarks: sustain growth signaling, resist growth suppressors, evade cell death, and replicate without limit.",
 "Add two more: induce new blood vessels to feed the tumor, and activate invasion and metastasis to spread. Newer additions include reprogrammed energy metabolism, the Warburg effect, and evading immune destruction.",
 "The hallmarks are a checklist for therapy: each one is a vulnerability. Block the vessel signal, restore death, cut the growth pathway. Genes differ; the capabilities converge."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'What every cancer must achieve','t-h2','data-s="0"')}
<g data-s="0">${[['growth signals on',180,150,'#fde8eb','#b3243a'],['ignore suppressors',400,150,'#e3ecf9','#1f4a8a'],['evade cell death',620,150,'#fff4d6','#7a5400']].map(([t,x,y,bg,fg])=>PILL(x,y,t,bg,fg,14)).join('')}</g>
<g data-s="1">${[['replicate forever',180,222,'#e3f5ea','#1f6b3c'],['grow blood vessels',400,222,'#fde8eb','#b3243a'],['invade + metastasize',620,222,'#e3ecf9','#1f4a8a']].map(([t,x,y,bg,fg])=>PILL(x,y,t,bg,fg,14)).join('')}
${CELL(400,322,40)}</g>
<g data-s="2">${PILL(255,392,'Warburg metabolism','#f6f8fb','#13284d',14)}${PILL(545,392,'evade immune destruction','#f6f8fb','#13284d',14)}</g>
</svg>`});

SC.push({title:'Hallmarks in action',steps:[
 "Evading death: in follicular lymphoma a translocation between chromosomes 14 and 18 overproduces BCL2, which blocks apoptosis. The cells do not divide faster; they simply refuse to die, and slowly accumulate.",
 "Replicating forever and feeding growth: most cancers reactivate telomerase to maintain chromosome ends, and secrete VEGF to build their own blood supply. A tumor beyond a few millimeters cannot grow without angiogenesis.",
 "Invading: cancer cells lose E-cadherin, the glue between epithelial cells, secrete enzymes that digest basement membrane, and enter vessels. Invasion and metastasis, not growth alone, are what make a tumor malignant."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Refuse to die · feed · invade','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','BCL2 t(14;18)',['blocks apoptosis','follicular lymphoma','cells accumulate','by not dying'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#e3f5ea','#1f6b3c','Telomerase + VEGF',['chromosome ends kept','own blood supply','growth beyond','a few millimeters'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Invasion',['E-cadherin lost','enzymes digest','basement membrane','→ metastasis'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'invasion is what makes it malignant')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Hereditary RB: why both eyes, early?','First hit inherited in every cell',"Checkpoint two. Pause and answer. First: why does hereditary retinoblastoma appear early and in both eyes? The answer: the first hit is inherited in every cell, so only one more hit is needed, and it can happen in both retinas."],
 ['HPV E6 and E7 disable what?','E6 destroys p53, E7 disables RB',"Second: which gatekeepers do HPV proteins E6 and E7 disable? The answer: E6 destroys p53 and E7 disables RB, removing both the guardian and the gate."],
 ['BCL2 in follicular lymphoma does what?','Blocks apoptosis: cells refuse to die',"Third: how does BCL2 overproduction cause follicular lymphoma? The answer: it blocks apoptosis, so lymphocytes accumulate by failing to die rather than by dividing faster."]]));

SC.push({title:'Summary: carcinogenesis at a glance',steps:[
 "Line it up. Cancer is clonal, genetic and multistep: driver mutations accumulate over years, as in the APC, KRAS, p53 colon sequence.",
 "Oncogenes are dominant gains, activated by point mutation, amplification or translocation: HER2, KRAS, BCR-ABL, MYC, cyclin D1. Tumor suppressors are recessive losses needing two hits: RB, p53, APC, PTEN, NF1, VHL, plus caretakers BRCA, mismatch repair and excision repair.",
 "Whatever the genes, cancers converge on the hallmarks: growth on, suppressors ignored, death evaded, telomerase, angiogenesis, invasion, Warburg metabolism and immune evasion. Classify the gene, name the mechanism, and the syndrome follows."],
html:()=>TABLE('Carcinogenesis at a glance',['Piece','Key point','Remember'],[
 ['Nature','clonal, genetic, multistep','APC → KRAS → p53 in colon',0],
 ['Oncogenes','dominant gain, one copy','mutation · amplification · translocation',0],
 ['Examples','HER2, KRAS, BCR-ABL, MYC','cyclin D1 drives the cycle',1],
 ['Suppressors','recessive loss, two hits','RB gate, p53 guardian',1],
 ['Caretakers','DNA repair lost','BRCA · Lynch · xeroderma pigmentosum',2],
 ['Hallmarks','capabilities every cancer needs','death evaded, vessels, invasion',2]],
 'pedal down, brakes cut, genome unguarded')});

const Q=[
 {q:"An oncogene differs from a tumor suppressor gene in that:",o:["One mutated copy is enough to drive growth","Both copies must be lost","It repairs DNA damage"],a:0,w:"Oncogenes are dominant gains of function: one activated copy suffices. Suppressors are recessive losses needing two hits."},
 {q:"KRAS point mutation promotes cancer by:",o:["Locking RAS in the GTP-bound on state","Amplifying the RAS gene","Fusing RAS to an immunoglobulin promoter"],a:0,w:"Mutant KRAS cannot hydrolyze GTP, so signaling stays on. Amplification is HER2/N-MYC; promoter translocation is MYC."},
 {q:"HER2 in breast cancer is typically activated by:",o:["Gene amplification","Point mutation","Loss of both copies"],a:0,w:"HER2 amplification overproduces the receptor and predicts response to trastuzumab."},
 {q:"The BCR-ABL fusion kinase is found in:",o:["Chronic myeloid leukemia","Burkitt lymphoma","Follicular lymphoma"],a:0,w:"t(9;22) BCR-ABL drives CML and is blocked by imatinib. Burkitt is MYC t(8;14); follicular is BCL2 t(14;18)."},
 {q:"MYC translocation beside the immunoglobulin heavy chain promoter causes:",o:["Burkitt lymphoma","Mantle cell lymphoma","Retinoblastoma"],a:0,w:"t(8;14) MYC drives Burkitt lymphoma. Mantle cell is cyclin D1 t(11;14); retinoblastoma is RB loss."},
 {q:"Hereditary retinoblastoma presents early and bilaterally because:",o:["The first RB hit is inherited in every cell","Both hits are inherited","RB is an oncogene"],a:0,w:"Knudson two-hit model: one inherited defective copy, then a single somatic second hit in a retinal cell."},
 {q:"HPV causes cervical cancer mainly by:",o:["E6 destroying p53 and E7 disabling RB","Amplifying HER2","Blocking mismatch repair"],a:0,w:"E6 targets p53 and E7 targets RB, removing both gatekeepers."},
 {q:"Loss of APC promotes colon cancer by:",o:["Allowing beta-catenin to accumulate","Locking RAS on","Blocking apoptosis via BCL2"],a:0,w:"APC normally helps destroy beta-catenin; its loss drives polyp formation, the first step in the colon sequence."},
 {q:"Lynch syndrome results from defective:",o:["DNA mismatch repair","Nucleotide excision repair","Homologous recombination"],a:0,w:"MLH1/MSH2 mismatch repair loss causes microsatellite instability. Excision repair loss is xeroderma pigmentosum; homologous recombination is BRCA."},
 {q:"BCL2 overproduction in follicular lymphoma acts by:",o:["Blocking apoptosis so cells accumulate","Driving the G1 to S transition","Inducing angiogenesis"],a:0,w:"t(14;18) BCL2 prevents cell death; lymphocytes accumulate by refusing to die."}];
const V=[
 {t:"White pupil in a toddler",s:"A 14-month-old girl is brought in because her left pupil looks white in photographs. Examination shows a retinal mass in the left eye and a smaller one in the right. Her father had an eye removed in childhood for the same disease.",q:"What mechanism best explains her presentation?",o:["Inherited first RB hit, somatic second hit in retinal cells","KRAS point mutation","BCL2 translocation blocking apoptosis","HER2 amplification","Defective mismatch repair"],a:0,w:["Bilateral early retinoblastoma with an affected parent is hereditary RB: one defective copy inherited in every cell, one more hit starts each tumor.","KRAS drives epithelial cancers such as colon and pancreas, not bilateral retinal tumors.","BCL2 t(14;18) causes follicular lymphoma by blocking apoptosis.","HER2 amplification drives breast and gastric cancers.","Mismatch repair loss causes Lynch syndrome, colon and endometrial cancers."]},
 {t:"Fatigue and a huge spleen",s:"A 52-year-old man reports months of fatigue and early satiety. His white cell count is 180,000 with a full spectrum of maturing myeloid forms, and his spleen is markedly enlarged. Cytogenetics shows a translocation between chromosomes 9 and 22.",q:"Which drug targets the driver of his disease?",o:["Imatinib, blocking the BCR-ABL kinase","Trastuzumab, blocking HER2","A VEGF antibody","A BCL2 inhibitor","Retinoic acid"],a:0,w:["t(9;22) creates BCR-ABL, the always-active kinase of CML; imatinib blocks it.","Trastuzumab targets HER2-amplified breast and gastric cancers.","VEGF blockade targets angiogenesis, not this fusion kinase.","BCL2 inhibition fits follicular lymphoma and CLL biology, not CML.","Retinoic acid treats acute promyelocytic leukemia with t(15;17)."]},
 {t:"Hundreds of colon polyps",s:"A 19-year-old man has hundreds of adenomatous polyps throughout his colon on screening colonoscopy. His mother had colon cancer at age 34. Genetic testing shows a germline mutation in a gene that normally helps destroy beta-catenin.",q:"What is the gene and the risk if untreated?",o:["APC; near-certain colon cancer without colectomy","KRAS; pancreatic cancer","MLH1; microsatellite-unstable tumors only","TP53; sarcomas in childhood","VHL; clear cell kidney cancer"],a:0,w:["Familial adenomatous polyposis: germline APC loss, beta-catenin accumulation, hundreds of polyps and near-inevitable colon cancer.","KRAS is a somatic oncogene in the adenoma sequence, not a germline polyposis gene.","MLH1 loss is Lynch syndrome: few polyps, early colon and endometrial cancers.","Germline TP53 is Li-Fraumeni syndrome, many young cancers but not polyposis.","VHL loss causes hemangioblastomas and clear cell renal carcinoma."]},
 {t:"Sun-sensitive child with skin cancers",s:"A 6-year-old girl develops severe sunburn after minutes outdoors, heavy freckling of sun-exposed skin, and two basal cell carcinomas before age seven. Her cells cannot remove ultraviolet-induced DNA dimers.",q:"Which repair pathway is defective?",o:["Nucleotide excision repair","Mismatch repair","Homologous recombination","Base excision of oxidative damage alone","Telomere maintenance"],a:0,w:["Xeroderma pigmentosum: nucleotide excision repair cannot remove bulky UV dimers, causing extreme sun sensitivity and childhood skin cancers.","Mismatch repair loss is Lynch syndrome, colon and endometrial cancers.","Homologous recombination loss is BRCA1/2, breast and ovarian risk.","Oxidative base damage repair does not explain UV dimer persistence.","Telomerase maintains chromosome ends; it does not repair UV damage."]}];
ANIM.lesson({slug:"carcinogenesis",audio:1,les:["p-neo"],title:"Neoplasia 2: carcinogenesis",crumb:"Pathology · Neoplasia",
 lede:"How cancer starts: clonal multistep mutation, oncogenes as a stuck gas pedal (KRAS, HER2, BCR-ABL, MYC, cyclin D1), tumor suppressors as cut brakes needing two hits (RB, p53, APC, PTEN, NF1, VHL), DNA repair caretakers (BRCA, Lynch, xeroderma pigmentosum), and the hallmarks every cancer must achieve.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Nature</td><td>Clonal, genetic, multistep; driver mutations accumulate (colon: APC → KRAS → p53)</td></tr>
<tr><td>Oncogenes</td><td>Dominant gain, one copy enough; point mutation, amplification or translocation</td></tr>
<tr><td>Surface / signal</td><td>HER2 amplified (breast, trastuzumab) · KRAS stuck on (colon, pancreas, lung) · BCR-ABL t(9;22) kinase (CML, imatinib)</td></tr>
<tr><td>Nucleus / cycle</td><td>MYC t(8;14) Burkitt · cyclin D1 t(11;14) mantle cell · BCL2 t(14;18) blocks apoptosis, follicular lymphoma</td></tr>
<tr><td>Suppressors</td><td>Recessive loss, two hits (Knudson); hereditary RB early and bilateral</td></tr>
<tr><td>Gatekeepers</td><td>RB holds E2F at G1→S; p53 guardian: arrest or apoptosis; HPV E6 destroys p53, E7 disables RB</td></tr>
<tr><td>More brakes</td><td>APC/β-catenin (FAP) · PTEN/PI3K · NF1 switches RAS off · VHL/HIF/VEGF (clear cell RCC)</td></tr>
<tr><td>Caretakers</td><td>BRCA1/2 homologous recombination · MLH1/MSH2 mismatch repair, Lynch, MSI · excision repair, xeroderma pigmentosum</td></tr>
<tr><td>Hallmarks</td><td>Growth on, suppressors ignored, death evaded, telomerase, angiogenesis (VEGF), invasion/metastasis, Warburg metabolism, immune evasion</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Classify first:</b> pedal (oncogene, dominant gain) or brake (suppressor, two-hit loss) — then the mechanism and syndrome follow.</div>
<div class="pearl"><b>Translocation trio:</b> t(9;22) BCR-ABL CML · t(8;14) MYC Burkitt · t(14;18) BCL2 follicular lymphoma (plus t(11;14) cyclin D1 mantle cell).</div>
<div class="pearl"><b>Gatekeeper vs caretaker:</b> RB/p53 govern growth directly; BRCA, mismatch and excision repair protect the genome, so their loss feeds mutation everywhere.</div></div>`,quiz:Q,cases:V});
