/* Animated lesson: Plasma cell disorders and Langerhans cell histiocytosis (MedPath Pathology, blood). Original content. */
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
const PLASMA=(x,y,r=46)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#7fb2e5" stroke="#1f4a8a" stroke-width="3"/><ellipse cx="${-r*.18}" cy="${r*.08}" rx="${r*.42}" ry="${r*.34}" fill="#eaf3ff"/><circle cx="${-r*.42}" cy="${-r*.3}" r="${r*.52}" fill="#274b8f"/>${[0,60,120,180,240,300].map(a=>`<circle cx="${-r*.42+Math.cos(a*Math.PI/180)*r*.3}" cy="${-r*.3+Math.sin(a*Math.PI/180)*r*.3}" r="${r*.11}" fill="#dbe8ff"/>`).join('')}</g>`;
const LCHC=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="48" fill="#fde3c8" stroke="#c47a1a" stroke-width="3"/><path d="M-30 -18 Q0 12 30 -18 Q34 22 0 34 Q-34 22 -30 -18" fill="#8a5a12"/><path d="M-30 -18 Q0 10 30 -18" fill="none" stroke="#fde3c8" stroke-width="7"/></g>`;

SC.push({title:'One clone, one antibody',steps:[
 "A plasma cell is an antibody factory: eccentric nucleus with clock-face chromatin, a pale perinuclear hof where the Golgi sits, and abundant blue cytoplasm packed with rough endoplasmic reticulum. In health, many clones make many different antibodies: a polyclonal pattern.",
 "In a plasma cell disorder, one clone expands and secretes one identical immunoglobulin, or just its light chains. That monoclonal protein, the M protein, is the fingerprint of the clone, and its type and amount help classify the disease.",
 "The family ranges from a quiet precursor, MGUS, through smoldering myeloma, to multiple myeloma with organ damage, plus AL amyloidosis, Waldenström macroglobulinemia and heavy chain disease. Same idea, very different consequences. Burden and damage separate them."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'A plasma cell clone makes one identical antibody','t-h2','data-s="0"')}
<g data-s="0">${PLASMA(215,190,62)}${T(215,292,'eccentric nucleus, clock-face chromatin','t-s','style="font-size:14px;font-weight:700"')}${T(215,318,'perinuclear hof, blue cytoplasm','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,150,'one clone → one M protein','#fde8eb','#b3243a',14)}${PILL(565,215,'whole Ig, or light chains only','#fff4d6','#7a5400',14)}</g>
<g data-s="2">${PILL(565,285,'MGUS → smoldering → myeloma','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2" class="pop tb">${BAR(120,378,560,'classify by clone burden and organ damage')}</g>
</svg>`});

SC.push({title:'The M spike and rouleaux',steps:[
 "Serum protein electrophoresis separates proteins into bands. A monoclonal protein crowds into one narrow zone, usually in the gamma region, producing a tall, sharp M spike, unlike the broad hump of polyclonal inflammation. Immunofixation then names the heavy and light chain type.",
 "Excess M protein coats red cells and lets them stack like coins: rouleaux on the blood smear, with a very high erythrocyte sedimentation rate. It can also cause a low anion gap and pseudohyponatremia, laboratory clues that paraprotein is present.",
 "Some clones secrete only free light chains, kappa or lambda, which electrophoresis may miss. So testing pairs electrophoresis and immunofixation with the serum free light chain assay and urine studies. A normal spike hunt does not exclude a light-chain clone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Electrophoresis: a narrow spike betrays the clone','t-h2','data-s="0"')}
<g data-s="0"><path d="M70 300 L150 300 Q180 190 215 300 L300 300 Q340 255 380 300 L455 300 L492 300 L510 105 L528 300 L700 300" fill="none" stroke="#1f4a8a" stroke-width="5"/>
${T(510,82,'M spike','t-l f-coral','style="font-size:17px"')}${T(360,338,'albumin · alpha · beta · gamma','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[0,1,2,3,4].map(i=>`<ellipse cx="${150+i*34}" cy="392" rx="24" ry="13" fill="#e0657a"/>`).join('')}${T(470,398,'rouleaux: red cells stacked like coins','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(90,404,620,'add immunofixation and serum free light chains')}</g>
</svg>`});

SC.push({title:'MGUS: the quiet precursor',steps:[
 "MGUS, monoclonal gammopathy of undetermined significance, is a small clone without damage: M protein under three grams per deciliter, clonal plasma cells under ten percent of the marrow, and no myeloma-defining event or end-organ injury attributable to the clone.",
 "It is common with aging, present in a few percent of people over fifty, and usually found by accident. Most people never progress, but the risk persists for life at roughly one percent per year toward myeloma or a related disorder.",
 "MGUS needs no anti-clone treatment, but it is not nothing: follow the M protein and blood counts, and remember its associations, including peripheral neuropathy, especially with IgM, and a higher risk of fractures and thrombosis. Quiet, watched, not treated."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MGUS: small clone, no damage','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','The thresholds',['M protein under 3 g/dL','marrow plasma cells','under 10 percent','no end-organ damage'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','The natural history',['common after age 50','usually incidental','progression about','1 percent per year'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Management',['no anti-clone therapy','periodic M protein','and blood counts','watch neuropathy, bone'],13)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'MGUS: quiet, watched, not treated')}</g>
</svg>`});

SC.push({title:'Smoldering myeloma: more clone, still no damage',steps:[
 "Smoldering multiple myeloma is the middle ground: a bigger clone, M protein at least three grams per deciliter and or clonal marrow plasma cells from ten to under sixty percent, but still no CRAB features and no myeloma-defining biomarker.",
 "The word smoldering warns that progression risk is much higher than MGUS, especially early, on the order of ten percent per year in the first years for higher-risk patients. Burden markers, free light chain ratio and evolving M protein refine that risk.",
 "Traditionally smoldering myeloma is observed closely rather than treated, though trials and selected high-risk approaches are evolving. The exam point is the boundary: once a defining event appears, it is myeloma and treatment begins. No damage, not yet myeloma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Smoldering: bigger clone, still no defining event','t-h2','data-s="0"')}
<g data-s="0">${PILL(215,145,'MGUS: M under 3 · marrow under 10%','#e3f5ea','#1f6b3c',13)}${ARR(355,145,445,145,'#d79a12')}${PILL(600,145,'smoldering: M 3+ and/or marrow 10–60%','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(400,232,'higher progression risk, especially early and high-risk','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(400,312,'close observation; treat when it becomes myeloma','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(130,372,540,'no CRAB, no defining biomarker: not yet myeloma')}</g>
</svg>`});

SC.push({title:'Multiple myeloma and CRAB',steps:[
 "Multiple myeloma is a clonal plasma cell neoplasm, usually at least ten percent clonal marrow plasma cells or a biopsy-proven plasmacytoma, plus a myeloma-defining event. The classic events spell CRAB: hyperCalcemia, Renal failure, Anemia and Bone lesions.",
 "Modern criteria add biomarkers that predict near-inevitable damage, sometimes called SLiM: Sixty percent or more clonal marrow plasma cells, an involved to uninvolved free Light chain ratio of one hundred or more, and more than one focal lesion on MRI.",
 "So myeloma is not diagnosed by the M spike alone, and a patient can have myeloma with a modest M protein if damage is present, or smoldering disease with a large one if it is not. Clone plus consequence: that is the definition."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Myeloma = clone plus a defining event: CRAB','t-h2','data-s="0"')}
<g data-s="0">${[['C','calcium up',115,'#fde8eb','#b3243a'],['R','renal failure',300,'#fff4d6','#7a5400'],['A','anemia',485,'#e3ecf9','#1f4a8a'],['B','bone lesions',670,'#e3f5ea','#1f6b3c']].map(([a,b,x,bg,fg])=>`<circle cx="${x}" cy="150" r="42" fill="${bg}"/><text x="${x}" y="164" text-anchor="middle" style="font:800 36px system-ui;fill:${fg}">${a}</text>${T(x,222,b,'t-s','style="font-size:14px;font-weight:700"')}`).join('')}</g>
<g data-s="1">${PILL(400,282,'SLiM: marrow 60%+ · light chain ratio 100+ · MRI focal lesions','#f3e2f7','#6b3d8f',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,348,580,'the M spike alone never makes the diagnosis')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['MGUS versus smoldering myeloma?','Clone burden: M under 3 and marrow under 10% versus larger',"Checkpoint one. Pause and answer. First: both MGUS and smoldering myeloma lack organ damage. What separates them? The answer: clone burden. MGUS has M protein under three grams per deciliter and marrow plasma cells under ten percent; smoldering disease exceeds one or both thresholds."],
 ['What do the letters CRAB stand for?','HyperCalcemia, Renal failure, Anemia, Bone lesions',"Second: name the classic myeloma-defining end-organ features. The answer: CRAB, hyperCalcemia, Renal failure, Anemia and Bone lesions, attributable to the plasma cell clone."],
 ['A narrow gamma spike with rouleaux suggests?','A monoclonal M protein',"Third: electrophoresis shows a tall narrow gamma spike and the smear shows red cells stacked like coins. What is this? The answer: a monoclonal M protein from one plasma cell clone, causing rouleaux and a high sedimentation rate."]]));

SC.push({title:'Bone disease and hypercalcemia',steps:[
 "Myeloma loves bone. Tumor and stromal signals, including RANKL, recruit and activate osteoclasts, while osteoblasts are suppressed, in part by DKK1. Bone is eaten away without repair, so imaging shows punched-out lytic lesions with no sclerotic rim.",
 "The skull, spine, ribs and pelvis are classic sites. Consequences are bone pain, pathologic fractures, vertebral compression with height loss, and cord compression when disease breaches the vertebra. A lytic lesion without new bone formation is the radiologic signature.",
 "Resorbed bone floods the blood with calcium. Hypercalcemia causes thirst, polyuria, constipation, abdominal pain, confusion and kidney injury, the C of CRAB. Stones, bones, groans and moans, here driven by osteoclasts rather than parathyroid hormone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Punched-out lytic lesions: osteoclasts on, osteoblasts off','t-h2','data-s="0"')}
<g data-s="0"><rect x="120" y="105" width="330" height="210" rx="26" fill="#f6ead2" stroke="#c9a45c" stroke-width="3"/>
${[[190,165,34],[300,145,24],[365,220,40],[225,265,27],[330,285,20]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#8a6a2a" stroke-width="3"/>`).join('')}
${T(285,352,'lytic holes, no sclerotic rim','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(615,150,'RANKL: osteoclasts activated','#fde8eb','#b3243a',13)}${PILL(615,215,'DKK1: osteoblasts suppressed','#fff4d6','#7a5400',13)}${PILL(615,280,'pain, fractures, cord compression','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'bone resorption → hypercalcemia: thirst, confusion, renal injury')}</g>
</svg>`});

SC.push({title:'Kidney injury and Bence Jones protein',steps:[
 "The kidney is the other great victim, the R of CRAB. Filtered free light chains overwhelm the tubules and, with Tamm-Horsfall protein, form obstructing casts in the distal tubule: cast nephropathy, often precipitated by dehydration, hypercalcemia or infection.",
 "Light chains in urine are Bence Jones protein. They may not show on a routine urine dipstick, which detects albumin, so a negative dipstick with heavy proteinuria on quantification is a clue. Urine immunofixation identifies the monoclonal light chain.",
 "Light chains can also injure the proximal tubule, causing Fanconi syndrome with wasting of phosphate, glucose and amino acids, or deposit as amyloid or monoclonal immunoglobulin deposition disease. In myeloma kidney failure, think light chains first."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Free light chains obstruct and injure tubules','t-h2','data-s="0"')}
<g data-s="0"><path d="M120 150 Q300 95 430 150 Q560 205 680 150" fill="none" stroke="#1f4a8a" stroke-width="26" stroke-linecap="round"/>
${[250,360,470].map(x=>`<rect x="${x}" y="126" width="52" height="48" rx="14" fill="#d1344b"/>`).join('')}
${T(400,245,'light chain + Tamm-Horsfall casts block the distal tubule','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,305,'Bence Jones protein: monoclonal light chains in urine','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,362,620,'dipstick misses light chains: quantify and immunofix urine')}</g>
</svg>`});

SC.push({title:'AL amyloidosis: light chains that misfold',steps:[
 "In AL amyloidosis, monoclonal light chains misfold into insoluble beta-pleated sheets and deposit as amyloid in tissues. Congo red stains deposits and shows apple-green birefringence under polarized light. The clone may be small; the deposits do the damage.",
 "The heart becomes thick-walled but stiff, with restrictive physiology, low voltage on ECG despite increased wall thickness, and raised troponin and natriuretic peptides. That mismatch, thick heart, small voltage, is a classic board and bedside clue.",
 "Elsewhere: nephrotic-range proteinuria, hepatomegaly, peripheral and autonomic neuropathy, macroglossia with tooth indentations, and periorbital purpura from fragile vessels. AL amyloid can accompany myeloma or stand alone with a small clone, so always type the amyloid."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'AL amyloid: misfolded light chains deposit everywhere','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','The deposit',['beta-pleated sheets','Congo red positive','apple-green','birefringence'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Heart + kidney',['thick, stiff heart','low ECG voltage','restrictive failure','nephrotic proteinuria'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Clues elsewhere',['macroglossia','periorbital purpura','hepatomegaly','neuropathy'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'thick heart, small voltage: think amyloid, then type it')}</g>
</svg>`});

SC.push({title:'Waldenström: IgM and hyperviscosity',steps:[
 "Waldenström macroglobulinemia is a lymphoplasmacytic lymphoma secreting monoclonal IgM, often with a MYD88 mutation. The marrow and lymph nodes contain a mix of small lymphocytes, plasmacytoid cells and plasma cells, and lytic bone lesions are characteristically absent.",
 "IgM is a huge pentamer that stays in the bloodstream and thickens it. Hyperviscosity causes blurred vision with dilated, sausage-link retinal veins, headache, dizziness, confusion and mucosal bleeding. Symptoms track viscosity more than the IgM number alone.",
 "IgM can also act as a cold agglutinin, form cryoglobulins, and target myelin-associated glycoprotein, causing a demyelinating peripheral neuropathy. Symptomatic hyperviscosity is an emergency treated with plasma exchange while clone-directed therapy is arranged."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Waldenström: monoclonal IgM thickens the blood','t-h2','data-s="0"')}
<g data-s="0">${[0,72,144,216,288].map(a=>`<g transform="translate(${215+Math.cos(a*Math.PI/180)*52} ${195+Math.sin(a*Math.PI/180)*52}) rotate(${a+90})"><path d="M0 0 L-16 -38 M0 0 L16 -38" stroke="#1f4a8a" stroke-width="9" stroke-linecap="round"/></g>`).join('')}
${T(215,330,'IgM pentamer: large, intravascular','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,145,'blurred vision, retinal vein engorgement','#fde8eb','#b3243a',13)}${PILL(575,210,'headache, confusion, mucosal bleeding','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(575,275,'cold agglutinin · cryoglobulin · anti-MAG neuropathy','#e3ecf9','#1f4a8a',12)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'symptomatic hyperviscosity: plasma exchange, urgently')}</g>
</svg>`});

SC.push({title:'Heavy chain disease and plasmacytoma',steps:[
 "Heavy chain diseases are the mirror image of light-chain disease: the clone secretes a truncated heavy chain with no attached light chain. They are rare, so recognize the pattern and the named forms rather than expecting them often.",
 "Alpha heavy chain disease is the commonest, a MALT-type lymphoma of the small intestine, classically in young adults from the Mediterranean and Middle East, with malabsorption and diarrhea. Gamma heavy chain disease, Franklin disease, involves lymph nodes and spleen.",
 "A solitary plasmacytoma is a single mass of clonal plasma cells in bone or soft tissue without myeloma elsewhere; it can progress to myeloma and needs staging marrow and imaging. One lesion, no CRAB: plasmacytoma, not yet systemic myeloma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Truncated heavy chain, no light chain attached','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Alpha chain',['small-intestinal MALT','Mediterranean, Middle East','malabsorption, diarrhea'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Gamma + mu chain',['gamma: Franklin disease','nodes and spleen','mu: rare, often with CLL-like picture'],12)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Solitary plasmacytoma',['one clonal plasma cell mass','bone or soft tissue','stage fully: may progress','to multiple myeloma'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'rare forms: know the pattern, stage the single lesion')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Punched-out skull lesions, high calcium, back pain?','Multiple myeloma bone disease',"Checkpoint two. Pause and answer. First: punched-out lytic skull lesions without sclerotic rims, hypercalcemia and back pain in a patient with an M spike. What process? The answer: multiple myeloma bone disease, osteoclast activation with osteoblast suppression."],
 ['Blurred vision and bleeding with monoclonal IgM?','Waldenström hyperviscosity',"Second: monoclonal IgM, blurred vision, engorged retinal veins and gum bleeding. What syndrome, and what urgent treatment? The answer: Waldenström macroglobulinemia with hyperviscosity, treated urgently with plasma exchange."],
 ['Thick heart, low ECG voltage, macroglossia?','AL amyloidosis',"Third: a thick-walled stiff heart with low ECG voltage, nephrotic proteinuria and an enlarged tongue. What diagnosis? The answer: AL amyloidosis from misfolded monoclonal light chains, Congo red positive with apple-green birefringence."]]));

SC.push({title:'LCH: the cell and its fingerprints',steps:[
 "Now a different actor: Langerhans cell histiocytosis, a clonal proliferation of dendritic cells resembling epidermal Langerhans cells, often driven by MAPK pathway mutations such as BRAF V600E. It is a neoplasm with an inflammatory entourage, rich in eosinophils.",
 "Under the electron microscope, Birbeck granules are rod-shaped structures with a bulbous end, the famous tennis racket. Immunostains are CD1a positive, langerin, also called CD207, positive, and S100 positive. Langerin is the protein that builds Birbeck granules.",
 "The lesional cells have grooved, folded, coffee-bean nuclei and sit among eosinophils, lymphocytes and macrophages. Grooved nucleus plus eosinophils plus CD1a and langerin: that constellation names LCH before you even hear the clinical story."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'LCH: grooved nuclei, eosinophils, Birbeck granules','t-h2','data-s="0"')}
<g data-s="0">${LCHC(200,190)}${T(200,275,'grooved, coffee-bean nucleus','t-s','style="font-size:14px;font-weight:700"')}
${[[320,150],[345,225],[300,285]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#f6a8c1"/><circle cx="${x-5}" cy="${y}" r="7" fill="#7a2a4a"/><circle cx="${x+6}" cy="${y+2}" r="7" fill="#7a2a4a"/>`).join('')}
${T(322,338,'eosinophil-rich background','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1"><g transform="translate(590 175)"><rect x="-7" y="-58" width="14" height="82" rx="7" fill="#c47a1a"/><ellipse cx="0" cy="48" rx="30" ry="38" fill="none" stroke="#c47a1a" stroke-width="8"/></g>
${T(590,275,'Birbeck granule: tennis racket','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,360,580,'CD1a + langerin (CD207) + S100 positive')}</g>
</svg>`});

SC.push({title:'LCH: where it strikes',steps:[
 "Bone is the commonest site: a painful lytic lesion, classically in the skull, or a collapsed vertebra plana in a child. Lesions can look punched-out, so LCH belongs in the differential of lytic bone disease, especially in the young.",
 "Skin disease mimics stubborn seborrheic dermatitis: scaly, crusted, sometimes purpuric papules on the scalp, behind the ears, in skin folds and the diaper area. Chronic otitis with a draining ear, swollen gums and loose teeth are other local clues.",
 "Infiltration of the pituitary stalk causes central diabetes insipidus, often the presenting feature, and orbital disease causes exophthalmos. In adults, pulmonary LCH is strongly linked to smoking, with cysts and nodules in the upper lobes."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'LCH strikes bone, skin, pituitary, orbit, lung','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Bone',['painful lytic lesion','skull, vertebra plana','punched-out look','in the young: think LCH'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Skin, ear, mouth',['seborrheic-like rash','scalp, folds, diaper area','draining otitis','swollen gums, loose teeth'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Pituitary, orbit, lung',['central diabetes insipidus','exophthalmos','adult lung disease','in smokers: cysts, nodules'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'lytic bone + diabetes insipidus in a child: think LCH')}</g>
</svg>`});

SC.push({title:'LCH syndromes: old names, one disease',steps:[
 "The old eponyms describe extent, not separate diseases. A solitary bone lesion, once called eosinophilic granuloma, is single-system LCH and may heal or need only local treatment, though staging excludes disease elsewhere.",
 "Hand-Schüller-Christian disease is multifocal disease with the classic triad: calvarial bone defects, diabetes insipidus and exophthalmos. The full triad is present in only a minority, but any two should trigger the thought.",
 "Letterer-Siwe disease is the disseminated form in infants: widespread skin rash, bone lesions, hepatosplenomegaly, lymphadenopathy and marrow involvement with cytopenias. Risk-organ involvement, liver, spleen and marrow, drives prognosis and the need for systemic therapy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One disease, graded by extent','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Eosinophilic granuloma',['solitary bone lesion','single-system LCH','stage to exclude','disease elsewhere'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Hand-Schüller-Christian',['calvarial defects','diabetes insipidus','exophthalmos','the classic triad'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Letterer-Siwe',['disseminated, in infants','skin, bone, liver, spleen','marrow cytopenias','risk organs: treat systemically'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'extent and risk organs set the treatment intensity')}</g>
</svg>`});

SC.push({title:'Summary: clone, protein, damage — and LCH',steps:[
 "Line it up. A plasma cell clone secretes an M protein seen as an M spike, with rouleaux. MGUS is a small clone without damage; smoldering myeloma is a larger clone still without a defining event; myeloma adds CRAB or a SLiM biomarker.",
 "Myeloma damage has mechanisms: osteoclast-driven punched-out lytic lesions and hypercalcemia, light-chain cast nephropathy with Bence Jones protein, anemia from marrow replacement, and AL amyloid when light chains misfold into Congo-red-positive sheets.",
 "IgM disease is Waldenström, with hyperviscosity rather than lytic bone lesions; heavy chain disease secretes truncated heavy chain alone. And LCH stands apart: CD1a and langerin positive cells, Birbeck tennis rackets, eosinophils, lytic bone, skin rash and diabetes insipidus."],
html:()=>TABLE('Plasma cell disorders and LCH at a glance',['Disease','Clone / marker','Signature'],[
 ['MGUS','M under 3 g/dL, marrow under 10%','no damage; about 1%/yr progression',0],
 ['Smoldering myeloma','M 3+ and/or marrow 10–60%','no CRAB or SLiM event yet',0],
 ['Multiple myeloma','clonal plasma cells + CRAB/SLiM','punched-out lytic lesions, casts',1],
 ['AL amyloidosis','misfolded light chains','Congo red, thick heart, low voltage',1],
 ['Waldenström','monoclonal IgM, MYD88','hyperviscosity, no lytic lesions',2],
 ['LCH','CD1a+, langerin+, S100+','Birbeck rackets, eosinophils, DI',2]],
 'burden plus damage classify the clone; markers name LCH')});

const Q=[
 {q:"MGUS is defined by:",o:["M protein under 3 g/dL, marrow plasma cells under 10%, no end-organ damage","M protein over 3 g/dL with lytic bone lesions","IgM paraprotein with hyperviscosity"],a:0,w:"MGUS is a small clone without myeloma-defining events. Larger burden without damage is smoldering myeloma; damage makes it myeloma."},
 {q:"CRAB features of multiple myeloma are:",o:["Hypercalcemia, renal failure, anemia, bone lesions","Cryoglobulinemia, rash, arthritis, blindness","Calcium low, renal stones, anemia, bleeding"],a:0,w:"CRAB: hyperCalcemia, Renal failure, Anemia and Bone lesions attributable to the plasma cell clone."},
 {q:"Myeloma bone lesions are typically:",o:["Punched-out and lytic, without a sclerotic rim","Blastic with dense new bone","Confined to the small bones of the hands"],a:0,w:"Osteoclast activation with osteoblast suppression eats bone without repair, giving punched-out lytic lesions in skull, spine, ribs and pelvis."},
 {q:"Bence Jones protein is:",o:["Monoclonal free light chains in urine","Albumin lost in nephrotic syndrome","Tamm-Horsfall protein alone"],a:0,w:"Filtered monoclonal light chains appear in urine as Bence Jones protein; a dipstick, which detects albumin, can miss them."},
 {q:"Cast nephropathy in myeloma results from:",o:["Free light chains precipitating with Tamm-Horsfall protein in tubules","Immune complex deposition in glomeruli","Oxalate crystal deposition"],a:0,w:"Light chains plus Tamm-Horsfall protein form obstructing distal tubular casts, often precipitated by dehydration or hypercalcemia."},
 {q:"AL amyloidosis deposits stain with Congo red showing:",o:["Apple-green birefringence under polarized light","Bright red fluorescence","No staining; only electron microscopy works"],a:0,w:"Amyloid beta-pleated sheets bind Congo red and show apple-green birefringence; typing then proves the AL, light-chain, origin."},
 {q:"A thick-walled heart with low ECG voltage and macroglossia suggests:",o:["AL amyloidosis","Hypertrophic cardiomyopathy","Constrictive pericarditis alone"],a:0,w:"Amyloid infiltrates the myocardium, thickening walls while voltage falls; macroglossia and periorbital purpura are classic AL clues."},
 {q:"Waldenström macroglobulinemia is characterized by:",o:["Monoclonal IgM with hyperviscosity and no lytic bone lesions","Monoclonal IgG with punched-out skull lesions","Truncated alpha heavy chains in the gut"],a:0,w:"Waldenström is a lymphoplasmacytic lymphoma secreting IgM; hyperviscosity, cold agglutinins and anti-MAG neuropathy occur, lytic lesions do not."},
 {q:"Alpha heavy chain disease typically involves:",o:["The small intestine, with malabsorption","The skull, with lytic lesions","The pituitary, with diabetes insipidus"],a:0,w:"Alpha heavy chain disease is an intestinal MALT-type process of young adults in the Mediterranean and Middle East, secreting truncated alpha chains."},
 {q:"Langerhans cell histiocytosis cells are:",o:["CD1a and langerin positive, with Birbeck granules and eosinophils nearby","CD20 positive with clock-face chromatin","Myeloperoxidase positive with Auer rods"],a:0,w:"LCH cells express CD1a, langerin (CD207) and S100, contain tennis-racket Birbeck granules, and sit in an eosinophil-rich background."}];
const V=[
 {t:"Back pain, high calcium, M spike",s:"A 72-year-old man has months of back pain, fatigue and thirst. Hemoglobin is 9.4 g/dL, calcium 12.1 mg/dL, creatinine 2.3 mg/dL. Electrophoresis shows an IgG kappa M spike of 4.2 g/dL, the smear shows rouleaux, and skull imaging shows multiple punched-out lytic lesions without sclerotic rims.",q:"Most likely diagnosis?",o:["Multiple myeloma with CRAB features","MGUS","Waldenström macroglobulinemia","Alpha heavy chain disease","Langerhans cell histiocytosis"],a:0,w:["An IgG M spike with hypercalcemia, renal failure, anemia and punched-out lytic bone lesions is multiple myeloma: clone plus CRAB damage.","MGUS by definition has no end-organ damage and a smaller clone.","Waldenström secretes IgM and causes hyperviscosity, not lytic bone lesions or hypercalcemia.","Alpha heavy chain disease is an intestinal process with malabsorption.","LCH causes lytic lesions mainly in the young, without an IgG M spike or CRAB pattern."]},
 {t:"Small spike, stiff heart",s:"A 64-year-old woman has progressive breathlessness, ankle swelling with 5 g/day proteinuria, an enlarged tongue with tooth indentations, and easy bruising around the eyes. Echocardiography shows a thick-walled, stiff left ventricle, but the ECG shows low voltage. A small lambda M protein is present.",q:"Most likely diagnosis?",o:["AL amyloidosis","Multiple myeloma without amyloid","MGUS, unrelated to symptoms","Waldenström macroglobulinemia","Hand-Schüller-Christian disease"],a:0,w:["Thick stiff heart with low voltage, nephrotic proteinuria, macroglossia and periorbital purpura with a lambda clone is AL amyloidosis from misfolded light chains.","Myeloma alone does not explain the thick heart with low voltage or macroglossia; amyloid deposition does.","A small clone with this organ pattern is not incidental MGUS; AL amyloid often has a small clone.","Waldenström is IgM disease with hyperviscosity, not restrictive amyloid heart disease.","That is multifocal LCH: calvarial defects, diabetes insipidus and exophthalmos."]},
 {t:"Blurred vision and gum bleeding",s:"A 70-year-old man reports blurred vision, headache and bleeding gums. Funduscopy shows dilated, sausage-link retinal veins. Hemoglobin is 10.2 g/dL, calcium and creatinine are normal, skeletal survey shows no lytic lesions, and electrophoresis shows a large IgM kappa M spike. Marrow shows lymphoplasmacytic infiltrate.",q:"Most likely diagnosis and urgent step if symptomatic?",o:["Waldenström macroglobulinemia with hyperviscosity; plasma exchange","Multiple myeloma; urgent dialysis","MGUS; reassurance only","Letterer-Siwe disease; systemic chemotherapy","Solitary plasmacytoma; local radiation"],a:0,w:["Monoclonal IgM, lymphoplasmacytic marrow, retinal vein engorgement and mucosal bleeding without lytic lesions is Waldenström with hyperviscosity, treated urgently by plasma exchange.","Myeloma usually secretes IgG or IgA or light chains and causes lytic lesions, hypercalcemia and renal failure.","A large IgM spike with hyperviscosity symptoms is not MGUS.","Letterer-Siwe is disseminated LCH in infants.","A single plasmacytoma does not produce a large IgM spike with hyperviscosity."]},
 {t:"Thirsty child with a skull lesion",s:"A 6-year-old girl has a painful, punched-out lytic lesion of the skull, a scaly crusted rash behind the ears and in the diaper area, and new intense thirst with large volumes of dilute urine. Biopsy of the bone lesion shows grooved-nucleus cells among many eosinophils, CD1a and langerin positive.",q:"Most likely diagnosis?",o:["Langerhans cell histiocytosis","Multiple myeloma","Ewing sarcoma","AL amyloidosis","Waldenström macroglobulinemia"],a:0,w:["Lytic skull lesion, seborrheic-like rash, central diabetes insipidus and CD1a/langerin-positive grooved cells with eosinophils define LCH; Birbeck granules are the ultrastructural fingerprint.","Myeloma is a disease of older adults with an M protein and CRAB features, not this picture.","Ewing sarcoma is a small round blue cell tumor of bone without CD1a/langerin or diabetes insipidus.","AL amyloid deposits misfolded light chains in heart and kidney, not grooved CD1a-positive cells in bone.","Waldenström is IgM disease of older adults with hyperviscosity."]}];
ANIM.lesson({slug:"plasma-cell-disorders-lch",audio:1,les:["p-lymph","p-marrow"],title:"6.5 Plasma cell disorders and Langerhans cell histiocytosis",crumb:"Pathology · Blood and lymph nodes",
 lede:"How one plasma cell clone is classified by burden and damage — MGUS, smoldering myeloma and multiple myeloma with CRAB — plus M spike and rouleaux, punched-out lytic lesions, light-chain kidney injury and Bence Jones protein, AL amyloidosis, Waldenström IgM hyperviscosity, heavy chain disease, and Langerhans cell histiocytosis with Birbeck granules.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>The clone</td><td>One plasma cell clone secretes one identical immunoglobulin or light chains: the monoclonal M protein; plasma cells show eccentric clock-face nuclei and a perinuclear hof</td></tr>
<tr><td>M spike</td><td>Narrow, tall gamma spike on serum protein electrophoresis (versus broad polyclonal hump); immunofixation types it; rouleaux, high ESR, low anion gap and pseudohyponatremia are clues; add serum free light chains for light-chain-only clones</td></tr>
<tr><td>MGUS</td><td>M protein under 3 g/dL, clonal marrow plasma cells under 10%, no myeloma-defining event; common with age, progression about 1% per year; observe, do not treat the clone</td></tr>
<tr><td>Smoldering myeloma</td><td>M protein 3 g/dL or more and/or clonal marrow plasma cells 10–60%, still no CRAB or SLiM event; higher progression risk, close observation</td></tr>
<tr><td>Multiple myeloma</td><td>Clonal marrow plasma cells 10% or more (or plasmacytoma) plus a defining event: CRAB (hyperCalcemia, Renal failure, Anemia, Bone lesions) or SLiM biomarkers (marrow 60%+, free light chain ratio 100+, more than one MRI focal lesion)</td></tr>
<tr><td>Bone disease</td><td>RANKL-driven osteoclast activation with osteoblast suppression (DKK1): punched-out lytic lesions without sclerotic rim in skull, spine, ribs, pelvis; pain, fractures, cord compression, hypercalcemia</td></tr>
<tr><td>Kidney disease</td><td>Free light chains + Tamm-Horsfall protein form obstructing casts (cast nephropathy); Bence Jones protein is monoclonal light chains in urine, missed by albumin dipstick; also Fanconi syndrome, amyloid and deposition disease</td></tr>
<tr><td>AL amyloidosis</td><td>Misfolded monoclonal light chains deposit as beta-pleated amyloid: Congo red positive, apple-green birefringence; thick stiff heart with low ECG voltage, nephrotic proteinuria, macroglossia, periorbital purpura, hepatomegaly, neuropathy; always type the amyloid</td></tr>
<tr><td>Waldenström</td><td>Lymphoplasmacytic lymphoma secreting monoclonal IgM (often MYD88 mutated); hyperviscosity with blurred vision, engorged retinal veins, headache and mucosal bleeding; cold agglutinin, cryoglobulin, anti-MAG neuropathy; no lytic lesions; plasma exchange for symptomatic hyperviscosity</td></tr>
<tr><td>Heavy chain disease</td><td>Truncated heavy chain secreted without light chain; alpha form is intestinal MALT-type disease with malabsorption (Mediterranean/Middle East), gamma is Franklin disease</td></tr>
<tr><td>Solitary plasmacytoma</td><td>Single clonal plasma cell mass in bone or soft tissue without myeloma; stage fully, may progress to myeloma</td></tr>
<tr><td>LCH cell</td><td>Clonal dendritic cells, often MAPK/BRAF V600E driven; grooved coffee-bean nuclei in an eosinophil-rich background; CD1a+, langerin (CD207)+, S100+; Birbeck granules are tennis-racket shaped</td></tr>
<tr><td>LCH disease</td><td>Lytic bone lesions (skull, vertebra plana), seborrheic-like skin rash, draining otitis, swollen gums, pituitary stalk infiltration with central diabetes insipidus, exophthalmos, smoking-related adult lung cysts; Hand-Schüller-Christian triad = calvarial defects + diabetes insipidus + exophthalmos; Letterer-Siwe = disseminated infant disease with risk-organ involvement</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Burden plus damage:</b> MGUS and smoldering myeloma differ by clone size; myeloma begins when CRAB or a SLiM biomarker appears — the M spike alone never diagnoses myeloma.</div>
<div class="pearl"><b>Mechanism clues:</b> punched-out lytic lesions and hypercalcemia mean osteoclasts unopposed; renal failure with dipstick-negative proteinuria means light chains; thick heart with low voltage means amyloid.</div>
<div class="pearl"><b>IgM versus LCH:</b> monoclonal IgM with blurred vision and bleeding is Waldenström hyperviscosity, not myeloma; lytic bone plus diabetes insipidus in a child with CD1a/langerin-positive cells is LCH.</div></div>`,quiz:Q,cases:V});
