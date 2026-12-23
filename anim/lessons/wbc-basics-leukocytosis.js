/* Animated lesson: WBC basics, leukopenia, leukocytosis and mono (MedPath Pathology, blood). Original content. */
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
const NEUT=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="34" fill="#f3e2f7" stroke="#9b6bb5" stroke-width="3"/>${[[-20,-8],[-7,10],[6,-12],[18,6],[24,-14]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="9" fill="#6b3d8f"/>`).join('')}</g>`;
const LYMPH=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="32" fill="#dbeafe" stroke="#1f4a8a" stroke-width="3"/><circle r="24" fill="#1f4a8a"/></g>`;

SC.push({title:'White cells: who does what',steps:[
 "The white cell count is a team sheet, not one number. Neutrophils are the rapid-response phagocytes against bacteria and fungi; lymphocytes run adaptive immunity, T cells killing infected cells and B cells making antibody; monocytes leave blood to become tissue macrophages.",
 "Eosinophils fight helminth parasites and amplify allergic inflammation, their granules packed with major basic protein. Basophils, the rarest, release histamine and heparin in allergy, close cousins of tissue mast cells. Each lineage answers a different kind of threat.",
 "Leukopenia means too few white cells and leukocytosis too many, but the differential decides the meaning. Always ask which lineage moved, by how much in absolute terms, and whether the cells look mature and reactive or immature and clonal."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Five lineages, five different jobs','t-h2','data-s="0"')}
<g data-s="0">${NEUT(150,150)}${T(150,215,'neutrophil','t-s','style="font-size:14px;font-weight:700"')}${LYMPH(330,150)}${T(330,215,'lymphocyte','t-s','style="font-size:14px;font-weight:700"')}${PILL(580,150,'monocyte to macrophage','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="1">${PILL(220,285,'eosinophil: helminths + allergy','#fde8eb','#b3243a',13)}${PILL(580,285,'basophil: histamine, allergy','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,362,560,'read the differential, not just the total count')}</g>
</svg>`});

SC.push({title:'Neutropenia: causes',steps:[
 "Neutropenia is an absolute neutrophil count below about fifteen hundred per microliter, severe below five hundred. Production can fail: chemotherapy and radiation, aplastic anemia, marrow infiltration by leukemia or metastases, and vitamin B12 or folate deficiency all starve the marrow.",
 "Destruction and consumption form the second group: overwhelming sepsis consuming neutrophils faster than the marrow replaces them, autoimmune neutropenia, and splenic sequestration in hypersplenism. A big spleen can trap neutrophils along with red cells and platelets.",
 "Drugs are the cause never to miss, because stopping them can reverse it. Clozapine, carbimazole and other antithyroid drugs, sulfasalazine, trimethoprim-sulfamethoxazole and many chemotherapy agents can trigger abrupt agranulocytosis, so a new drug plus fever demands an urgent count."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Neutropenia: production, destruction, drugs','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Marrow failure',['chemotherapy, radiation','aplastic anemia','leukemia, metastases','B12 or folate deficiency'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Destruction + pooling',['overwhelming sepsis','autoimmune neutropenia','splenic sequestration','hypersplenism'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Drugs',['clozapine','antithyroid drugs','sulfasalazine, TMP-SMX','abrupt agranulocytosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'severe neutropenia: absolute count below 500')}</g>
</svg>`});

SC.push({title:'Neutropenia: consequences',steps:[
 "Without neutrophils, bacterial and fungal defense collapses. Infections come from the patient own skin and gut flora: Staphylococcus, streptococci, gram-negative rods including Pseudomonas, and fungi such as Candida and Aspergillus when neutropenia is prolonged.",
 "The cruel twist is that inflammation needs neutrophils, so pus may not form and signs can be muted. Fever may be the only clue, with mouth ulcers, sore throat, perianal pain or a subtle skin lesion marking the entry point. Absence of pus never excludes infection here.",
 "Febrile neutropenia is an emergency: cultures first, then immediate broad-spectrum antibiotics covering Pseudomonas, without waiting for results. Depth and duration of neutropenia set the risk, and growth factors such as G-CSF can shorten recovery in selected patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'No neutrophils: infection without pus','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','The invaders',['skin and gut flora','Pseudomonas, gram-negatives','Candida, Aspergillus','risk rises with depth + duration'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Muted signs',['fever may be the only clue','mouth ulcers, perianal pain','little or no pus','do not be reassured'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'febrile neutropenia: cultures, then antibiotics now')}</g>
</svg>`});

SC.push({title:'Neutrophilia: left shift and toxic change',steps:[
 "Neutrophilia usually means acute bacterial infection, but also tissue necrosis, myocardial infarction, surgery, seizures, severe stress, smoking, and drugs: corticosteroids and epinephrine demarginate neutrophils from vessel walls, while G-CSF drives production. Steroids raise the count without infection.",
 "A left shift means immature forms, bands and metamyelocytes, are released early because demand outruns the mature reserve. It signals a marrow working hard, most often against bacterial infection, and it is one of the oldest clues on the differential.",
 "Toxic granulation, coarse dark azurophilic granules, and Dohle bodies, pale blue cytoplasmic patches of rough endoplasmic reticulum, mark neutrophils made in a hurry under inflammatory cytokines. Together with left shift, they say reactive, not malignant."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Neutrophilia: infection, stress, steroids','t-h2','data-s="0"')}
<g data-s="0">${PILL(220,140,'bacterial infection, necrosis','#fde8eb','#b3243a',13)}${PILL(580,140,'steroids demarginate neutrophils','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(400,225,'left shift: bands and metamyelocytes released early','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(220,310,'toxic granulation','#f3e2f7','#6b3d8f',13)}${PILL(560,310,'Dohle bodies: pale blue patches','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(140,362,520,'toxic change plus left shift means reactive marrow')}</g>
</svg>`});

SC.push({title:'Leukemoid reaction versus CML',steps:[
 "A leukemoid reaction is an extreme reactive leukocytosis, often above fifty thousand, mimicking leukemia but driven by severe infection, inflammation, or a paraneoplastic cytokine surge. The cells are mature, with left shift and toxic change, and the cause is usually obvious.",
 "Chronic myeloid leukemia, CML, also gives a huge count with the full spectrum of myeloid maturation, but two clues betray it: basophilia, which reactive states rarely produce, and a low leukocyte alkaline phosphatase score, LAP, in the neutrophils.",
 "In a leukemoid reaction the LAP score is high, because activated neutrophils make more enzyme, and basophils are not increased. Modern confirmation is molecular: CML carries the BCR-ABL1 fusion from the Philadelphia chromosome, t(9;22). LAP and basophils point; BCR-ABL1 proves."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Very high count: reactive or CML?','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3f5ea','#1f6b3c','Leukemoid reaction',['severe infection or inflammation','mature cells, toxic change','LAP score high','no basophilia'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','CML',['full myeloid spectrum','basophilia present','LAP score low','splenomegaly common'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'BCR-ABL1, t(9;22), confirms CML')}</g>
</svg>`});

SC.push({title:'Eosinophilia',steps:[
 "Eosinophilia, an absolute eosinophil count above about five hundred, has a classic short list. Allergy and asthma lead in developed settings, along with drug reactions, including DRESS, where eosinophilia accompanies rash, fever and organ injury weeks after a new drug.",
 "Helminth parasites are the other great cause, especially tissue-invasive worms such as Strongyloides, Ascaris during lung migration, and Trichinella. Remember Strongyloides before giving steroids: immunosuppression can unleash fatal hyperinfection.",
 "The rest: eosinophilic granulomatosis with polyangiitis, adrenal insufficiency, some lymphomas and leukemias, and hypereosinophilic syndrome, where persistent marked eosinophilia damages heart, lungs, nerves and skin. The count plus the organs involved guide the search."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Eosinophilia: allergy, drugs, worms','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Allergy + drugs',['asthma, allergic disease','drug reactions','DRESS: rash, fever,','organ injury'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Helminths',['Strongyloides','Ascaris lung migration','Trichinella','check before steroids'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Also consider',['EGPA vasculitis','adrenal insufficiency','lymphoma, leukemia','hypereosinophilic syndrome'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'steroids plus Strongyloides can be fatal')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Fever with an absolute neutrophil count of 300 is?','Febrile neutropenia: cultures, immediate antibiotics',"Checkpoint one. Pause and answer. First: a patient on chemotherapy has fever and an absolute neutrophil count of three hundred, with no pus anywhere. What is this and what do you do? The answer: febrile neutropenia, an emergency. Take cultures, then start broad-spectrum antibiotics covering Pseudomonas immediately; absent pus does not exclude infection."],
 ['High LAP score, toxic granulation, no basophilia?','Leukemoid reaction, not CML',"Second: the white count is eighty thousand with left shift, toxic granulation, a high leukocyte alkaline phosphatase score and no basophilia. Reactive or CML? The answer: a leukemoid reaction. CML shows basophilia, a low LAP score, and BCR-ABL1."],
 ['Eosinophilia before starting steroids: exclude what?','Strongyloides infection',"Third: a patient with eosinophilia needs high-dose steroids. Which parasite must you think of first? The answer: Strongyloides, because immunosuppression can trigger hyperinfection with larvae disseminating through gut and lungs, often fatally."]]));

SC.push({title:'Lymphocytosis: reactive or clonal',steps:[
 "Lymphocytosis in a child or young adult is usually reactive and viral: infectious mononucleosis, cytomegalovirus, acute HIV, viral hepatitis, plus pertussis, where Bordetella toxin blocks lymphocytes leaving the blood, and toxoplasmosis. The cells look varied, with atypical forms.",
 "In an older adult, persistent lymphocytosis raises chronic lymphocytic leukemia, CLL: a clonal B-cell expansion with monotonous small mature lymphocytes and smudge cells, fragile cells crushed on the smear. Persistence over months, not a single count, is the warning.",
 "Age, duration and morphology separate them. Reactive lymphocytosis is transient, pleomorphic and tied to an illness; clonal lymphocytosis persists, looks uniform, and may bring lymphadenopathy, splenomegaly and cytopenias. Flow cytometry settles clonality when in doubt."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Lymphocytosis: age and morphology decide','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3f5ea','#1f6b3c','Reactive, usually young',['EBV, CMV, acute HIV','pertussis, toxoplasmosis','varied, atypical cells','transient with illness'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','Clonal, usually older',['CLL: clonal B cells','monotonous small lymphocytes','smudge cells on smear','persists for months'],13)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'persistent uniform lymphocytosis: flow cytometry')}</g>
</svg>`});

SC.push({title:'Infectious mononucleosis: EBV',steps:[
 "Infectious mononucleosis is usually Epstein-Barr virus, spread in saliva, the kissing disease of adolescents and young adults. EBV infects B cells through the CD21 receptor, the same receptor complement C3d uses, and the illness is largely the immune response to those infected B cells.",
 "The classic triad is fever, pharyngitis and lymphadenopathy, especially posterior cervical nodes, with profound fatigue that can linger for weeks. Examination often finds splenomegaly and sometimes hepatomegaly with mild hepatitis and raised transaminases.",
 "A famous trap: amoxicillin or ampicillin given for the sore throat triggers a widespread morbilliform rash in many mono patients. It is not true penicillin allergy, but it is a strong diagnostic clue, and the antibiotic was never needed for a viral pharyngitis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mono: fever, pharyngitis, posterior cervical nodes','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,140,'EBV infects B cells via CD21','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1">${PILL(220,225,'fever + sore throat','#fde8eb','#b3243a',13)}${PILL(560,225,'posterior cervical nodes, fatigue','#fff4d6','#7a5400',13)}${PILL(400,295,'splenomegaly, mild hepatitis','#f3e2f7','#6b3d8f',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,362,580,'amoxicillin rash in mono is a clue, not true allergy')}</g>
</svg>`});

SC.push({title:'Mono labs: atypical lymphocytes, heterophile, spleen',steps:[
 "The blood shows lymphocytosis with atypical lymphocytes: large activated T cells, mostly CD8, with abundant blue cytoplasm that hugs neighboring red cells. Despite EBV infecting B cells, the atypical cells are the T-cell army responding to them.",
 "The heterophile antibody test, the Monospot, detects IgM that agglutinates sheep or horse red cells; it is quick but can be negative early and in young children. EBV-specific serology is definitive: viral capsid antigen IgM marks acute infection, while EBNA IgG appears later and means past infection.",
 "The complication to prevent is splenic rupture. The enlarged, soft spleen can rupture with contact sports, heavy lifting or even minor trauma, typically in the first few weeks. Counsel rest and no contact sports until cleared, and treat sudden left upper quadrant pain as an emergency."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Atypical lymphocytes are responding T cells','t-h2','data-s="0"')}
<g data-s="0">${LYMPH(200,165)}${T(200,235,'atypical lymphocyte','t-s','style="font-size:14px;font-weight:700"')}${PILL(560,165,'mostly CD8 T cells, not B cells','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="1">${PILL(220,300,'heterophile (Monospot) IgM','#fff4d6','#7a5400',13)}${PILL(580,300,'VCA IgM acute · EBNA IgG past','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,362,580,'no contact sports: protect the enlarged spleen')}</g>
</svg>`});

SC.push({title:'Mono-like illness: CMV and toxoplasmosis',steps:[
 "A mono-like syndrome with negative heterophile testing points to cytomegalovirus, CMV. It tends to give more fever and hepatitis and less pharyngitis and lymphadenopathy than EBV, with atypical lymphocytes all the same. In pregnancy and immunocompromise, CMV carries far higher stakes.",
 "Toxoplasmosis, from undercooked meat or cat feces, also mimics mono, often with prominent posterior cervical lymphadenopathy and milder systemic upset. Like CMV, it matters most in pregnancy, where it can injure the fetus, and in advanced HIV, where it reactivates in the brain.",
 "Complete the mono-like list with acute HIV seroconversion, viral hepatitis, rubella and, in the right setting, secondary syphilis. The shared pattern is fever, atypical lymphocytosis and hepatitis; heterophile negativity is the fork that starts this differential."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Heterophile-negative mono: think CMV, toxo','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','CMV',['fever, hepatitis','less pharyngitis, fewer nodes','atypical lymphocytes','pregnancy, immunocompromise'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Toxoplasmosis',['undercooked meat, cat feces','posterior cervical nodes','fetal injury in pregnancy','brain reactivation in HIV'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Also mono-like',['acute HIV seroconversion','viral hepatitis','rubella','secondary syphilis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'same atypical lymphocytes, different virus or parasite')}</g>
</svg>`});

SC.push({title:'Lymphadenopathy: reactive patterns',steps:[
 "Lymphadenopathy means enlarged nodes, and most are reactive: nodes swelling as lymphocytes proliferate against an infection. Reactive nodes are typically tender, soft or rubbery, mobile, and appear in the drainage area of the problem, such as cervical nodes with pharyngitis.",
 "Distribution tells a story. Localized adenopathy suggests a local cause: dental infection, scalp infection, cat-scratch disease from Bartonella, or a limb infection draining to epitrochlear or inguinal nodes. Generalized adenopathy suggests systemic disease: EBV, HIV, toxoplasmosis, or a lymphoid malignancy.",
 "Tempo helps too. Reactive nodes rise over days with the illness and shrink over weeks as it resolves. A node that keeps growing after the infection clears, or never hurts and never shrinks, has left the reactive script and needs a different explanation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Reactive nodes: tender, mobile, draining the problem','t-h2','data-s="0"')}
<g data-s="0">${PILL(220,140,'tender, soft, mobile','#e3f5ea','#1f6b3c',13)}${PILL(580,140,'cervical nodes with pharyngitis','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="1">${PILL(220,225,'localized: local infection','#fff4d6','#7a5400',13)}${PILL(580,225,'generalized: systemic disease','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(130,320,540,'reactive nodes shrink as the illness resolves')}</g>
</svg>`});

SC.push({title:'Lymphadenopathy: malignant clues',steps:[
 "Malignant nodes feel different: hard, fixed to surrounding tissue, non-tender, and steadily enlarging. Rock-hard suggests metastatic carcinoma; rubbery, painless, matted nodes suggest lymphoma. Supraclavicular nodes are especially ominous, Virchow node on the left draining abdominal malignancy via the thoracic duct.",
 "Systemic clues raise the stakes: B symptoms of fever, drenching night sweats and weight loss, age over forty, a node larger than about two centimeters, persistence beyond four to six weeks, and accompanying splenomegaly, cytopenias or a very high LDH.",
 "When clues point malignant, tissue is the answer: excisional lymph node biopsy preserves architecture for lymphoma diagnosis, better than fine-needle aspiration. Do not let repeated antibiotics or steroids delay biopsy of a hard, fixed, growing node."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hard, fixed, painless, growing: biopsy it','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Feel and site',['hard and fixed: metastasis','rubbery, matted: lymphoma','supraclavicular: ominous','Virchow node, left side'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Red flags',['B symptoms, weight loss','age over 40, node over 2 cm','persists beyond 4 to 6 weeks','splenomegaly, cytopenias'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'excisional biopsy preserves node architecture')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Atypical lymphocytes in EBV mono are mainly?','Activated CD8 T cells responding to infected B cells',"Checkpoint two. Pause and answer. First: EBV infects B cells, so what are the atypical lymphocytes on the smear? The answer: activated T cells, mostly CD8, responding to the infected B cells, with abundant blue cytoplasm hugging red cells."],
 ['Mono-like illness, heterophile negative, hepatitis prominent?','CMV (also consider toxoplasmosis, acute HIV)',"Second: fever, atypical lymphocytosis and hepatitis, but little pharyngitis and a negative Monospot. What leads the list? The answer: cytomegalovirus, with toxoplasmosis and acute HIV close behind in the heterophile-negative mono-like differential."],
 ['Hard, fixed, painless supraclavicular node needs?','Prompt tissue diagnosis: excisional biopsy',"Third: a hard, fixed, painless supraclavicular node keeps growing over six weeks. What is the move? The answer: prompt tissue diagnosis, excisional biopsy when lymphoma is in play, rather than more antibiotics or watchful waiting."]]));

SC.push({title:'Approach to an abnormal white count',steps:[
 "Work in order. First, which lineage moved, in absolute numbers: neutrophils, lymphocytes, eosinophils, monocytes or basophils. A percentage alone misleads; a high lymphocyte percentage may simply mean neutropenia. Absolute counts name the problem correctly.",
 "Second, read the morphology. Left shift with toxic granulation and Dohle bodies says reactive neutrophilia; atypical lymphocytes say viral response; monotonous small lymphocytes with smudge cells say CLL; blasts say acute leukemia until proven otherwise. The smear often answers before serology does.",
 "Third, match tempo and context: days with fever suggests infection, months of painless rise suggests clonal disease, and drugs, steroids, spleen size, nodes and B symptoms complete the picture. Basophilia or a huge count without infection should always raise CML and prompt BCR-ABL1 testing."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Lineage, morphology, tempo: in that order','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','1 · Which lineage?',['absolute counts,','not percentages','neutrophil, lymphocyte','eosinophil, basophil'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','2 · Morphology',['toxic change: reactive','atypical lymphocytes: viral','smudge cells: CLL','blasts: acute leukemia'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','3 · Tempo + context',['days and fever: infection','months, painless: clonal','drugs, steroids, spleen','basophilia: test BCR-ABL1'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'the differential and smear do most of the work')}</g>
</svg>`});

SC.push({title:'Summary: WBC basics at a glance',steps:[
 "Line it up. Neutropenia, from marrow failure, destruction or drugs, invites bacterial and fungal infection without pus; fever there is an emergency. Neutrophilia with left shift, toxic granulation and Dohle bodies is a reactive marrow, usually fighting bacterial infection.",
 "Extreme counts split by LAP and basophils: leukemoid reaction is high LAP without basophilia, CML is low LAP with basophilia and BCR-ABL1. Eosinophilia means allergy, drugs or helminths; lymphocytosis is viral and atypical in the young, clonal and monotonous in the older adult.",
 "Mono is EBV in B cells and CD8 T cells on the smear, heterophile positive, spleen at risk; CMV and toxoplasmosis mimic it heterophile-negative. Nodes that are tender and mobile reassure; hard, fixed, painless and growing demand biopsy."],
html:()=>TABLE('WBC basics at a glance',['Piece','Key point','Remember'],[
 ['Neutropenia','marrow failure, destruction, drugs','fever is an emergency',0],
 ['Neutrophilia','left shift, toxic granulation, Dohle','reactive, usually bacterial',0],
 ['Leukemoid vs CML','LAP high vs low; basophilia in CML','BCR-ABL1 confirms CML',1],
 ['Eosinophilia','allergy, drugs, helminths','exclude Strongyloides pre-steroids',1],
 ['Mono (EBV)','atypical CD8 T cells, heterophile +','protect the spleen',2],
 ['Nodes','tender mobile vs hard fixed painless','growing node: excisional biopsy',2]],
 'lineage, morphology, tempo: read all three')});

const Q=[
 {q:"Severe neutropenia is an absolute neutrophil count below about:",o:["500 per microliter","1,500 per microliter","4,000 per microliter"],a:0,w:"Neutropenia begins below about 1,500 per microliter and is severe below 500, where bacterial and fungal infection risk climbs sharply, especially if prolonged."},
 {q:"Which drug is a classic cause of abrupt agranulocytosis?",o:["Clozapine","Metformin","Lisinopril"],a:0,w:"Clozapine, antithyroid drugs such as carbimazole, sulfasalazine and trimethoprim-sulfamethoxazole can cause abrupt agranulocytosis; a new drug plus fever demands an urgent count."},
 {q:"In febrile neutropenia, the correct first moves are:",o:["Cultures, then immediate broad-spectrum antibiotics covering Pseudomonas","Wait for culture results before antibiotics","Reassure if no pus is found"],a:0,w:"Febrile neutropenia is an emergency: cultures first, then immediate empiric antibiotics. Pus may not form without neutrophils, so absent pus never excludes infection."},
 {q:"Toxic granulation and Dohle bodies in neutrophils indicate:",o:["Reactive neutrophilia, usually bacterial infection","Chronic myeloid leukemia","Vitamin B12 deficiency"],a:0,w:"Toxic granulation and pale blue Dohle bodies mark neutrophils produced rapidly under inflammatory cytokines, with left shift: a reactive marrow. B12 deficiency gives hypersegmented neutrophils."},
 {q:"Leukemoid reaction differs from CML by:",o:["High LAP score and no basophilia","Low LAP score and basophilia","Presence of BCR-ABL1"],a:0,w:"A leukemoid reaction has a high leukocyte alkaline phosphatase score, toxic change and no basophilia. CML has low LAP, basophilia, and the BCR-ABL1 fusion from t(9;22)."},
 {q:"Basophilia with a very high white count most suggests:",o:["Chronic myeloid leukemia","Acute bacterial infection","Infectious mononucleosis"],a:0,w:"Reactive states rarely raise basophils. Basophilia with marked leukocytosis and the full myeloid spectrum points to CML; confirm with BCR-ABL1 testing."},
 {q:"Eosinophilia is most characteristically caused by:",o:["Allergy, drug reactions and helminth parasites","Acute bacterial infection","Corticosteroid therapy"],a:0,w:"Allergy and asthma, drugs including DRESS, and tissue helminths lead the list. Steroids lower eosinophils, and Strongyloides must be considered before giving them."},
 {q:"Atypical lymphocytes in infectious mononucleosis are:",o:["Activated CD8 T cells responding to EBV-infected B cells","EBV-infected B cells themselves","Clonal B cells of CLL"],a:0,w:"EBV infects B cells via CD21, but the large atypical lymphocytes are the responding T-cell population, mostly CD8, with abundant blue cytoplasm."},
 {q:"EBV serology showing VCA IgM positive and EBNA IgG negative means:",o:["Acute EBV infection","Past EBV infection","No EBV infection"],a:0,w:"Viral capsid antigen IgM marks acute infection; EBNA IgG appears later and persists, so its absence with VCA IgM present fits acute mono. Heterophile tests can be negative early."},
 {q:"A hard, fixed, painless, enlarging supraclavicular node should prompt:",o:["Prompt tissue diagnosis, excisional biopsy if lymphoma is possible","Reassurance and review in a year","Repeated courses of antibiotics"],a:0,w:"Hard, fixed, painless, growing nodes, especially supraclavicular, are malignant until proven otherwise. Excisional biopsy preserves architecture for lymphoma diagnosis."}];
const V=[
 {t:"Fever on chemotherapy, no pus",s:"A 54-year-old woman receiving chemotherapy for breast cancer presents with fever of 39.2 C, mouth ulcers and perianal pain. White count is 900 per microliter with 30 percent neutrophils. No abscess or pus is found on examination.",q:"What is the diagnosis and immediate action?",o:["Febrile neutropenia: cultures, then immediate broad-spectrum antibiotics covering Pseudomonas","Viral pharyngitis: reassurance and fluids","Leukemoid reaction: check LAP score","Infectious mononucleosis: heterophile test","Allergic drug reaction: antihistamines"],a:0,w:["Absolute neutrophil count is about 270, severe neutropenia with fever: an emergency. Cultures, then empiric antibiotics covering Pseudomonas without waiting; pus may not form without neutrophils.","Fever with severe neutropenia is never reassured as viral until bacterial infection is covered.","The count is low, not a leukemoid reaction.","No pharyngitis, nodes or atypical lymphocytosis pattern; the danger here is neutropenic sepsis.","Mouth ulcers and fever with agranulocytosis-range counts demand antibiotics, not antihistamines."]},
 {t:"White count of 95,000 with basophilia",s:"A 61-year-old man has fatigue and a spleen palpable 8 cm below the costal margin. White count is 95,000 per microliter with neutrophils, bands, metamyelocytes, myelocytes and 6 percent basophils. Leukocyte alkaline phosphatase score is low. He has no fever or infection.",q:"Most likely diagnosis and confirmatory test?",o:["Chronic myeloid leukemia; BCR-ABL1 testing for t(9;22)","Leukemoid reaction; repeat count after antibiotics","Infectious mononucleosis; heterophile test","CLL; flow cytometry for clonal B cells","Eosinophilic leukemia; bone marrow biopsy"],a:0,w:["Marked leukocytosis with full myeloid maturation, basophilia, low LAP and splenomegaly without infection is CML; BCR-ABL1 from the Philadelphia chromosome confirms it.","Leukemoid reaction has high LAP, toxic change, no basophilia, and an obvious severe infection.","Mono gives atypical lymphocytosis, not myeloid left shift with basophilia.","CLL is a monotonous small B-cell lymphocytosis, usually in older adults, not this myeloid picture.","Eosinophils are not the expanded lineage here."]},
 {t:"Sore throat, nodes and a rash on amoxicillin",s:"A 19-year-old student has five days of fever, severe pharyngitis, posterior cervical lymphadenopathy and crushing fatigue. The spleen is palpable. Amoxicillin given two days ago was followed by a widespread morbilliform rash. Blood shows lymphocytosis with many atypical lymphocytes.",q:"Most likely diagnosis and key advice?",o:["Infectious mononucleosis from EBV; avoid contact sports while the spleen is enlarged","Streptococcal pharyngitis with true penicillin allergy; lifelong avoidance","Acute HIV; start antiretrovirals today","Toxoplasmosis; start pyrimethamine","Lymphoma; urgent excisional node biopsy"],a:0,w:["Fever, pharyngitis, posterior cervical nodes, fatigue, splenomegaly, atypical lymphocytes and an amoxicillin rash form classic EBV mono. Protect the enlarged spleen from rupture: no contact sports until cleared.","The rash in mono is not true penicillin allergy, and strep does not explain atypical lymphocytosis or splenomegaly.","Acute HIV is mono-like and worth testing, but this classic picture with amoxicillin rash favors EBV first.","Toxoplasmosis can mimic mono with posterior cervical nodes, but pharyngitis and the rash point to EBV.","Tender nodes with acute pharyngitis and atypical lymphocytes are reactive, not a biopsy-first picture."]},
 {t:"A node that will not go away",s:"A 67-year-old man reports a left supraclavicular node enlarging painlessly over two months, with 6 kg weight loss and drenching night sweats. The node is 3 cm, hard and fixed. He has finished two courses of antibiotics without change.",q:"Best next step?",o:["Prompt tissue diagnosis with excisional lymph node biopsy","A third course of broader antibiotics","Reassure: nodes often take a year to shrink","Start corticosteroids to shrink the node","Fine-needle aspiration only, then reassure if negative"],a:0,w:["Hard, fixed, painless, growing supraclavicular adenopathy with B symptoms is malignant until proven otherwise. Excisional biopsy gives architecture for lymphoma and tissue for metastasis.","Antibiotics have already failed twice and delay diagnosis of likely malignancy.","Reactive nodes are tender, mobile and shrink over weeks; this node does the opposite.","Steroids can mask lymphoma histology and must not precede biopsy.","Aspiration lacks architecture and a negative result would not exclude lymphoma or metastasis here."]}];
ANIM.lesson({slug:"wbc-basics-leukocytosis",audio:1,les:["p-leuk"],title:"6.1 WBC basics: leukopenia, leukocytosis and mono",crumb:"Pathology · Blood and lymph nodes",
 lede:"How to read the white cell differential: neutropenia and febrile neutropenia, reactive neutrophilia with left shift and toxic change, leukemoid reaction versus CML, eosinophilia, lymphocytosis, EBV mono and its mimics, and reactive versus malignant lymphadenopathy.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Lineages</td><td>Neutrophils: bacterial/fungal phagocytes; lymphocytes: adaptive immunity; monocytes become macrophages; eosinophils: helminths and allergy; basophils: histamine in allergy. Read absolute counts, not percentages</td></tr>
<tr><td>Neutropenia causes</td><td>Absolute neutrophil count below 1,500, severe below 500: marrow failure (chemotherapy, aplastic anemia, infiltration, B12/folate deficiency), destruction or splenic sequestration, and drugs (clozapine, antithyroid drugs, sulfasalazine, TMP-SMX)</td></tr>
<tr><td>Neutropenia consequences</td><td>Skin/gut flora, Pseudomonas, Candida and Aspergillus; pus may not form, so fever may be the only sign. Febrile neutropenia: cultures, then immediate broad-spectrum antibiotics</td></tr>
<tr><td>Neutrophilia</td><td>Bacterial infection, necrosis, stress, seizures, smoking; steroids and epinephrine demarginate, G-CSF drives production. Left shift = bands/metamyelocytes; toxic granulation and Dohle bodies = reactive marrow</td></tr>
<tr><td>Leukemoid vs CML</td><td>Leukemoid reaction: extreme reactive count, mature cells, toxic change, LAP high, no basophilia. CML: full myeloid spectrum, basophilia, LAP low, splenomegaly, BCR-ABL1 from t(9;22)</td></tr>
<tr><td>Eosinophilia</td><td>Above about 500: allergy/asthma, drug reactions including DRESS, helminths (Strongyloides, Ascaris, Trichinella); also EGPA, adrenal insufficiency, some malignancies, hypereosinophilic syndrome. Exclude Strongyloides before steroids</td></tr>
<tr><td>Lymphocytosis</td><td>Young and transient with atypical cells: EBV, CMV, acute HIV, pertussis, toxoplasmosis. Older, persistent and monotonous with smudge cells: CLL; flow cytometry proves clonality</td></tr>
<tr><td>Infectious mono (EBV)</td><td>EBV infects B cells via CD21; fever, pharyngitis, posterior cervical nodes, fatigue, splenomegaly, mild hepatitis; amoxicillin rash is a clue, not true allergy</td></tr>
<tr><td>Mono labs + spleen</td><td>Atypical lymphocytes are activated CD8 T cells; heterophile (Monospot) IgM quick but may be negative early; VCA IgM = acute, EBNA IgG = past. No contact sports: splenic rupture risk</td></tr>
<tr><td>Mono-like illness</td><td>Heterophile-negative: CMV (more hepatitis, less pharyngitis), toxoplasmosis (posterior cervical nodes; fetal and HIV brain risk), acute HIV, viral hepatitis, rubella, secondary syphilis</td></tr>
<tr><td>Reactive nodes</td><td>Tender, soft/rubbery, mobile, draining a local infection; generalized suggests systemic disease (EBV, HIV, toxoplasmosis, malignancy); shrink over weeks as illness resolves</td></tr>
<tr><td>Malignant nodes</td><td>Hard, fixed, painless, growing; supraclavicular/Virchow node ominous; B symptoms, age over 40, node over 2 cm, persistence beyond 4-6 weeks. Excisional biopsy preserves architecture; do not delay with antibiotics or steroids</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Lineage, morphology, tempo:</b> name the absolute count that moved, read the smear (toxic change, atypical lymphocytes, smudge cells, blasts), then match days-and-fever against months-and-painless.</div>
<div class="pearl"><b>Two emergencies hide here:</b> febrile neutropenia needs cultures and immediate Pseudomonas cover, and the enlarged mono spleen needs protection from rupture — no contact sports until cleared.</div>
<div class="pearl"><b>Basophilia and hard nodes betray malignancy:</b> basophilia with a huge count means test BCR-ABL1 for CML, and a hard, fixed, painless, growing node means excisional biopsy, not more antibiotics.</div></div>`,quiz:Q,cases:V});
