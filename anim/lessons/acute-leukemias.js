/* Animated lesson: Acute leukemias ALL and AML (MedPath Pathology, blood). Original content. */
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
const OVAL=(x,y,rx=44,ry=30)=>`<g transform="translate(${x} ${y})"><ellipse rx="${rx}" ry="${ry}" fill="#e0657a"/><ellipse rx="${rx*.45}" ry="${ry*.45}" fill="#f6c3cd"/></g>`;
const NEUT=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="34" fill="#f3e2f7" stroke="#9b6bb5" stroke-width="3"/>${[[-20,-8],[-7,10],[6,-12],[18,6],[24,-14]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="9" fill="#6b3d8f"/>`).join('')}</g>`;
const BLAST=(x,y,auer=false)=>`<g transform="translate(${x} ${y})"><circle r="52" fill="#dbeafe" stroke="#1f4a8a" stroke-width="3"/><circle r="38" fill="#6b3d8f"/><circle cx="-14" cy="-10" r="7" fill="#e9d5ff"/><circle cx="15" cy="8" r="6" fill="#e9d5ff"/>${auer?'<rect x="18" y="-34" width="8" height="58" rx="4" fill="#d1344b" transform="rotate(28)"/>':''}</g>`;

SC.push({title:'What acute leukemia means',steps:[
 "Acute leukemia is a clonal cancer of a hematopoietic precursor whose maturation is blocked. The immature cells are blasts: large cells with a high nuclear to cytoplasmic ratio, fine chromatin and prominent nucleoli, unable to do the work of mature blood cells.",
 "The defining threshold is twenty percent or more blasts in the bone marrow or peripheral blood. Below that, a myeloid neoplasm may be a myelodysplastic syndrome; at or above it, with the right context, the diagnosis is acute leukemia. Certain defining genetic lesions can establish acute myeloid leukemia even with fewer blasts.",
 "The two great families follow lineage. Acute lymphoblastic leukemia, ALL, arises from B-cell or T-cell precursors. Acute myeloid leukemia, AML, arises from myeloid precursors: granulocytic, monocytic, erythroid or megakaryocytic. Lineage decides markers, genetics and therapy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Blasts at or above 20%: acute leukemia','t-h2','data-s="0"')}
<g data-s="0">${BLAST(230,180)}${T(230,275,'blast: large nucleus, nucleoli','t-s','style="font-size:14px;font-weight:700"')}${PILL(565,180,'maturation blocked','#fde8eb','#b3243a',15)}</g>
<g data-s="1">${PILL(400,320,'≥20% blasts in marrow or blood','#fff4d6','#7a5400',15)}</g>
<g data-s="2" class="pop tb">${BAR(130,372,540,'ALL = lymphoid precursor · AML = myeloid precursor')}</g>
</svg>`});

SC.push({title:'Marrow failure: the presenting triad',steps:[
 "Blasts crowd out normal hematopoiesis, so patients present over days to weeks with marrow failure. Anemia causes fatigue, pallor and dyspnea. That is the first limb of the triad, and it reflects lost red cell production.",
 "Neutropenia causes infection and fever, sometimes without pus or localizing signs because neutrophils are missing. Thrombocytopenia causes petechiae, gum bleeding, epistaxis and, at the extreme, intracranial hemorrhage. Fever plus bleeding plus pallor should trigger an urgent blood count and smear.",
 "The white cell count itself can be low, normal or very high: blasts may flood the blood or stay in the marrow. Bone pain, hepatosplenomegaly and lymphadenopathy reflect tissue infiltration, especially in ALL. A normal white count never excludes acute leukemia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Marrow failure triad: anemia, infection, bleeding','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Anemia',['fatigue, pallor','dyspnea','red cell production lost'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Neutropenia',['fever and infection','few localizing signs','neutrophils missing'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Thrombocytopenia',['petechiae, gum bleeding','epistaxis','intracranial bleed risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'white count may be low, normal or very high')}</g>
</svg>`});

SC.push({title:'ALL: the childhood leukemia',steps:[
 "Acute lymphoblastic leukemia is the commonest cancer of childhood, peaking between two and five years of age, though it also occurs in adults with a worse prognosis. Presentation is often abrupt: fever, bone pain, pallor, bruising, lymphadenopathy and hepatosplenomegaly.",
 "Children with Down syndrome have a markedly increased risk of ALL, as well as of myeloid leukemia. Inherited bone marrow failure and prior chemotherapy or radiation also raise risk, but most childhood ALL arises without a clear exposure, from acquired genetic lesions in a lymphoid precursor.",
 "Bone pain and refusal to walk can mimic arthritis or osteomyelitis, and mediastinal widening suggests T-cell disease. The smear shows lymphoblasts: scant cytoplasm, no granules, no Auer rods. Morphology raises the suspicion; immunophenotyping proves the lineage."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ALL peaks at age 2–5 years','t-h2','data-s="0"')}
<g data-s="0">${BLAST(215,185)}${T(215,278,'lymphoblast: scant cytoplasm','t-s','style="font-size:14px;font-weight:700"')}${PILL(565,160,'fever · bone pain · bruising','#fde8eb','#b3243a',14)}${PILL(565,220,'nodes, liver, spleen enlarged','#fff4d6','#7a5400',14)}</g>
<g data-s="1">${PILL(400,330,'Down syndrome: ALL risk markedly increased','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2" class="pop tb">${BAR(120,378,560,'no granules, no Auer rods: think lymphoblast')}</g>
</svg>`});

SC.push({title:'ALL lineage: B-cell versus T-cell',steps:[
 "Most ALL is B-cell precursor ALL. The blasts express terminal deoxynucleotidyl transferase, TdT, a marker of lymphoblasts, plus B-lineage markers CD19, cytoplasmic CD79a and often CD10, the common ALL antigen. CD20 is usually absent or dim, unlike mature B-cell lymphoma.",
 "T-cell ALL expresses cytoplasmic CD3, the defining T-lineage marker, often with CD7 and variable CD2, CD5 and CD8, and TdT is usually positive too. Surface CD3 may be absent because the cell is immature. T-ALL often presents in adolescent boys with a mediastinal mass and very high white counts.",
 "Two distinctions matter. TdT separates lymphoblasts from mature lymphocytes and from most AML. And cytoplasmic markers matter: cytoplasmic CD3 for T lineage, cytoplasmic CD79a for B lineage, cytoplasmic myeloperoxidase for myeloid lineage. Flow cytometry reads this fingerprint cell by cell."],
html:()=>TABLE('ALL immunophenotype',['Lineage','Key markers','Clues'],[
 ['B-ALL (most)','TdT+, CD19+, CD10 often+','childhood peak; CD20 dim/absent',0],
 ['T-ALL','TdT+, cytoplasmic CD3+','mediastinal mass, high WBC',1],
 ['Lymphoblast marker','TdT positive','separates from mature cells, most AML',1],
 ['Cytoplasmic rule','cCD3 / cCD79a / cMPO','T / B / myeloid lineage',2],
 ['Mature B-cell disease','surface Ig, CD20 bright','leukemia/lymphoma, not precursor ALL',2]],
 'TdT plus lineage markers name the blast')});

SC.push({title:'ALL genetics: good versus poor risk',steps:[
 "Genetics stratifies ALL powerfully. The translocation t(12;21), creating ETV6-RUNX1, is the commonest lesion in childhood B-ALL and carries a favorable prognosis. It is cryptic on karyotype, so FISH or molecular testing is needed to find it.",
 "High hyperdiploidy, more than fifty chromosomes in the blast, is also favorable in childhood B-ALL, partly because those blasts are especially sensitive to chemotherapy. Favorable genetics plus a rapid early response to therapy define the lowest-risk groups.",
 "At the other end, t(9;22) creating BCR-ABL1, the Philadelphia chromosome, was historically very poor risk in ALL and is now targeted with tyrosine kinase inhibitors added to chemotherapy. Hypodiploidy and KMT2A rearrangements in infants are also adverse. Genetics is not decoration: it directs treatment intensity."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ALL genetics: favorable versus adverse','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3f5ea','#1f6b3c','Favorable',['t(12;21) ETV6-RUNX1','commonest in childhood B-ALL','high hyperdiploidy, >50 chromosomes'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3f5ea','#1f6b3c','Why it matters',['blasts chemosensitive','rapid early response','lower-intensity therapy possible'],13)}</g>
<g data-s="2" class="up">${CARD(220,330,360,70,'#fde8eb','#b3243a','Adverse: t(9;22) BCR-ABL1 — add TKI',[],13)}</g>
</svg>`});

SC.push({title:'Sanctuary sites: CNS and testes',steps:[
 "ALL blasts can hide where chemotherapy penetrates poorly: the central nervous system and the testes. These sanctuary sites were classic sites of relapse when treatment focused only on blood and marrow, so modern ALL therapy deliberately treats them from the start.",
 "CNS prophylaxis with intrathecal chemotherapy, and in selected patients cranial irradiation, is built into ALL protocols. A diagnostic lumbar puncture checks for blasts in cerebrospinal fluid, timed carefully to avoid seeding the CNS during a traumatic tap with circulating blasts.",
 "Testicular involvement presents as painless enlargement and can be a site of isolated relapse. The lesson generalizes: in ALL, remission in the marrow is not enough. Sanctuary-directed therapy is one reason childhood ALL cure rates transformed from dismal to excellent."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sanctuary sites hide ALL from chemotherapy','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3ecf9','#1f4a8a','Central nervous system',['poor drug penetration','intrathecal chemotherapy','lumbar puncture for blasts'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Testes',['painless enlargement','isolated relapse site','examine and follow'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'marrow remission alone is not enough in ALL')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Acute leukemia blast threshold?','≥20% blasts in marrow or blood',"Checkpoint one. Pause and answer. First: what blast percentage defines acute leukemia? The answer: twenty percent or more blasts in bone marrow or peripheral blood, with certain defining genetic lesions able to establish AML below that threshold."],
 ['B-ALL marker pattern?','TdT+, CD19+, often CD10+',"Second: a child's blasts are TdT positive, CD19 positive and CD10 positive, without Auer rods. What lineage is this? The answer: B-cell precursor ALL, the commonest childhood leukemia. Cytoplasmic CD3 would instead define T-ALL."],
 ['Favorable versus adverse ALL genetics?','t(12;21) good; t(9;22) adverse',"Third: which ALL lesions are favorable and which is adverse? The answer: t(12;21) ETV6-RUNX1 and high hyperdiploidy are favorable in childhood B-ALL; t(9;22) BCR-ABL1 is adverse and needs a tyrosine kinase inhibitor added."]]));

SC.push({title:'AML: adults, Auer rods, MPO',steps:[
 "Acute myeloid leukemia is mainly a disease of adults, with median age in the late sixties, arising de novo or after myelodysplasia, prior chemotherapy or radiation. Presentation mirrors ALL: marrow failure with anemia, infection and bleeding, but lymphadenopathy and organomegaly are less prominent.",
 "The myeloblast gives itself away. Auer rods are needle-like pink crystals of myeloperoxidase in the cytoplasm, pathognomonic of myeloid blasts, and the enzyme myeloperoxidase, MPO, stains positive by cytochemistry and flow cytometry. Lymphoblasts have neither Auer rods nor MPO.",
 "Myeloid markers include CD13, CD33, CD117 and HLA-DR in many subtypes, with CD34 on immature blasts. But one subtype breaks the pattern and bleeds: acute promyelocytic leukemia. Recognizing it fast saves lives, as the next scenes show."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'AML: myeloblasts with Auer rods and MPO','t-h2','data-s="0"')}
<g data-s="0">${BLAST(230,185,true)}${T(230,278,'Auer rod: crystal of MPO','t-s','style="font-size:14px;font-weight:700"')}${PILL(570,160,'mainly adults, median late 60s','#e3ecf9','#1f4a8a',14)}${PILL(570,220,'MPO positive blasts','#fde8eb','#b3243a',14)}</g>
<g data-s="1">${PILL(400,330,'Auer rods never occur in ALL','#fff4d6','#7a5400',15)}</g>
<g data-s="2" class="pop tb">${BAR(130,378,540,'CD13 · CD33 · CD117: myeloid fingerprint')}</g>
</svg>`});

SC.push({title:'AML genetics: core-binding-factor leukemia',steps:[
 "Two AML translocations carry a relatively favorable prognosis and share a mechanism: they disrupt the core-binding factor transcription complex that drives myeloid maturation. The first is t(8;21), creating RUNX1-RUNX1T1, often with long, tapered Auer rods and salmon-pink granules.",
 "The second is inversion 16, inv(16), creating CBFB-MYH11, classically with abnormal eosinophils bearing coarse basophilic granules in the marrow. Together they are called core-binding-factor AML, and both respond well to high-dose cytarabine-based consolidation.",
 "Contrast adverse AML genetics: complex karyotype, monosomy five or seven, TP53 mutation, and many secondary or therapy-related cases. As in ALL, the karyotype and molecular panel are prognostic instruments, guiding consolidation and whether allogeneic transplant is offered in first remission."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Core-binding-factor AML: favorable risk','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3f5ea','#1f6b3c','t(8;21) RUNX1-RUNX1T1',['long tapered Auer rods','salmon-pink granules','favorable prognosis'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3f5ea','#1f6b3c','inv(16) CBFB-MYH11',['abnormal eosinophils','coarse basophilic granules','favorable prognosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'adverse: complex karyotype, TP53, monosomy 5/7')}</g>
</svg>`});

SC.push({title:'APL: t(15;17), DIC and ATRA',steps:[
 "Acute promyelocytic leukemia, APL, is defined by t(15;17) creating PML-RARA, which blocks retinoic acid signaling and freezes maturation at the promyelocyte stage. The marrow fills with hypergranular promyelocytes, often with bundles of Auer rods called faggot cells.",
 "APL is a bleeding emergency. The promyelocytes release procoagulant and fibrinolytic material, causing disseminated intravascular coagulation with low fibrinogen, raised D-dimer and life-threatening hemorrhage, especially intracranial. The white count may be low, so the danger is easy to underestimate.",
 "Treatment is targeted and urgent: all-trans retinoic acid, ATRA, releases the differentiation block so promyelocytes mature, usually combined with arsenic trioxide. Start ATRA on suspicion, before genetic confirmation, and support fibrinogen and platelets aggressively. Watch later for differentiation syndrome: fever, dyspnea, edema and effusions."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'APL: t(15;17) PML-RARA — treat on suspicion','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','The cell',['hypergranular promyelocytes','faggot cells: Auer rod bundles','maturation frozen'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','DIC emergency',['low fibrinogen, high D-dimer','intracranial hemorrhage risk','support platelets, fibrinogen'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3f5ea','#1f6b3c','ATRA + arsenic',['ATRA releases the block','start before confirmation','watch differentiation syndrome'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'suspected APL: ATRA now, genetics second')}</g>
</svg>`});

SC.push({title:'Monocytic AML and tissue infiltration',steps:[
 "Monocytic differentiation changes the geography of AML. Blasts with monocytic features, expressing CD14, CD64 and lysozyme and staining for nonspecific esterase, infiltrate tissues: gums, skin, lymph nodes and the central nervous system.",
 "Gingival hyperplasia, swollen bleeding gums, is the classic board clue to monocytic AML, along with leukemia cutis, violaceous skin nodules. These patients also have higher rates of CNS involvement, so sanctuary thinking is not only for ALL.",
 "Monocytic AML often carries KMT2A rearrangements, especially in younger patients and therapy-related disease after topoisomerase inhibitors. The pattern to retain: tissue infiltration plus gum swelling points to monocytic blasts, just as mediastinal mass points to T-ALL."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Monocytic AML infiltrates gums and skin','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Monocytic markers',['CD14, CD64, lysozyme','nonspecific esterase positive','monoblasts and promonocytes'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Tissue infiltration',['gingival hyperplasia','leukemia cutis','nodes and CNS'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Genetic clue',['KMT2A rearrangements','younger patients','therapy-related disease'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'swollen bleeding gums: think monocytic AML')}</g>
</svg>`});

SC.push({title:'Down syndrome: transient disease and AMKL',steps:[
 "Down syndrome links both leukemias. In newborns with Down syndrome, a transient abnormal myelopoiesis can appear: circulating blasts, often megakaryoblasts with a GATA1 mutation, that usually resolve spontaneously within weeks to months without chemotherapy.",
 "But the story may not end there. A minority of those children later develop acute megakaryoblastic leukemia, AMKL, typically before age four, as additional mutations accumulate on the GATA1-mutant clone. Megakaryoblasts may show cytoplasmic blebs and express platelet markers CD41 and CD61, with marrow fibrosis.",
 "Paradoxically, Down syndrome AMKL is exquisitely sensitive to cytarabine and has an excellent prognosis with reduced-intensity therapy, while non-Down AMKL is harder to treat. Same morphology, different biology, different treatment: genetics and host context rule."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Down syndrome: transient blasts, then AMKL risk','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fff4d6','#7a5400','Transient abnormal myelopoiesis',['newborn with Down syndrome','GATA1-mutant megakaryoblasts','usually resolves spontaneously'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','Acute megakaryoblastic leukemia',['later, usually before age 4','CD41, CD61, cytoplasmic blebs','marrow fibrosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'Down AMKL: cytarabine-sensitive, excellent prognosis')}</g>
</svg>`});

SC.push({title:'Emergencies: leukostasis and tumor lysis',steps:[
 "When the white count climbs very high, usually above one hundred thousand, blasts sludge in small vessels: leukostasis. Lungs fail with hypoxia and infiltrates, the brain suffers confusion, visual change and hemorrhage, and priapism can occur. AML blasts are larger and stickier, so symptoms start at lower counts than in ALL.",
 "Leukostasis is a clinical diagnosis and an emergency: urgent cytoreduction with hydroxyurea or chemotherapy, sometimes leukapheresis, plus support. Avoid red cell transfusion that raises viscosity unless essential, and correct coagulopathy. Do not wait for a magic number if organs are failing.",
 "The second emergency is tumor lysis syndrome, as blasts die spontaneously or with chemotherapy: potassium, phosphate and uric acid surge, calcium falls, and kidneys fail from uric acid and calcium phosphate precipitation. Prevention is hydration, allopurinol or rasburicase, and close electrolyte monitoring, especially in high-burden ALL."],
html:()=>TABLE('Two acute leukemia emergencies',['Emergency','Mechanism','Action'],[
 ['Leukostasis','blast sludging, WBC usually >100k','cytoreduction, ± leukapheresis',0],
 ['Leukostasis organs','lung hypoxia, brain, priapism','clinical diagnosis, act fast',0],
 ['Tumor lysis labs','K+, phosphate, uric acid up; Ca2+ down','hydration, monitor electrolytes',1],
 ['Tumor lysis kidney','uric acid / Ca-phosphate precipitation','allopurinol or rasburicase',1],
 ['APL bleeding','DIC from promyelocytes','ATRA now, fibrinogen, platelets',2],
 ['High-burden ALL','spontaneous lysis risk','prophylaxis before chemotherapy',2]],
 'organs failing means treat the emergency, not the number')});

SC.push(CHECK(2,[
 ['Auer rods + DIC + faggot cells: diagnosis?','APL, t(15;17): start ATRA now',"Checkpoint two. Pause and answer. First: hypergranular promyelocytes with bundles of Auer rods, low fibrinogen and bleeding. What is this and what do you do? The answer: acute promyelocytic leukemia with t(15;17) PML-RARA causing DIC. Start ATRA immediately on suspicion, with arsenic and aggressive fibrinogen and platelet support."],
 ['Gingival hyperplasia in AML suggests?','Monocytic differentiation',"Second: an AML patient has swollen bleeding gums and violaceous skin nodules. What differentiation is likely? The answer: monocytic AML, whose blasts infiltrate gums, skin, nodes and CNS and express CD14, CD64 and lysozyme."],
 ['High K+, phosphate, uric acid; low calcium?','Tumor lysis syndrome',"Third: after chemotherapy starts, potassium, phosphate and uric acid surge while calcium falls and creatinine rises. What syndrome is this? The answer: tumor lysis syndrome. Treat with hydration, rasburicase or allopurinol, electrolyte correction and renal support."]]));

SC.push({title:'Diagnosis: flow, cytogenetics, molecular',steps:[
 "Diagnosis starts with the blood count, smear and marrow aspirate and biopsy: blast percentage, morphology, Auer rods, dysplasia and fibrosis. But morphology alone cannot assign lineage or risk reliably, so every case needs the full laboratory panel before therapy, unless APL or leukostasis forces immediate action.",
 "Flow cytometry immunophenotyping assigns lineage and maturation: TdT and cytoplasmic CD3, CD79a or MPO for lineage; CD19 and CD10 for B-ALL; CD13, CD33, CD117 and monocytic markers for AML. It also establishes a leukemia-associated pattern for later measurable residual disease monitoring.",
 "Cytogenetics and molecular testing complete the picture: karyotype and FISH for t(12;21), t(9;22), t(8;21), inv(16) and t(15;17), plus sequencing for mutations such as NPM1, FLT3, CEBPA, TP53 and KMT2A rearrangements. Add lumbar puncture in ALL, coagulation studies in APL, and HLA typing when transplant may follow."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Diagnosis: morphology, flow, genetics','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','1 · Count, smear, marrow',['blast percentage ≥20%','Auer rods, dysplasia','fibrosis, cellularity'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','2 · Flow cytometry',['TdT, cCD3, cCD79a, cMPO','CD19/CD10 or CD13/CD33','residual disease baseline'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','3 · Cytogenetics + molecular',['karyotype and FISH','NPM1, FLT3, TP53, KMT2A','risk and targeted therapy'],13)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'APL or leukostasis: treat first, complete tests in parallel')}</g>
</svg>`});

SC.push({title:'Summary: ALL and AML at a glance',steps:[
 "Line it up. Acute leukemia means at least twenty percent blasts with blocked maturation and marrow failure: anemia, neutropenic infection and thrombocytopenic bleeding. The white count can be anything; the smear and marrow decide.",
 "ALL is the childhood leukemia, increased in Down syndrome: TdT-positive B-ALL with CD19 and CD10, or T-ALL with cytoplasmic CD3 and a mediastinal mass. t(12;21) and hyperdiploidy are favorable, t(9;22) adverse, and CNS and testes are sanctuary sites needing directed prophylaxis.",
 "AML is mainly adult: Auer rods and MPO, favorable t(8;21) and inv(16), monocytic gum infiltration, and APL with t(15;17), DIC and urgent ATRA. Down syndrome adds transient myelopoiesis and cytarabine-sensitive AMKL. Flow cytometry plus cytogenetics and molecular testing name, risk-stratify and direct therapy for every case."],
html:()=>TABLE('Acute leukemias at a glance',['Piece','Key point','Remember'],[
 ['Definition','≥20% blasts, maturation blocked','marrow failure triad',0],
 ['ALL','children, Down syndrome risk','TdT+; CD19/CD10 or cCD3',0],
 ['ALL genetics','t(12;21), hyperdiploidy good','t(9;22) adverse, add TKI',1],
 ['Sanctuary sites','CNS and testes in ALL','intrathecal prophylaxis',1],
 ['AML','adults, Auer rods, MPO+','t(8;21), inv(16) favorable',2],
 ['APL + emergencies','t(15;17), DIC, ATRA now','leukostasis, tumor lysis',2]],
 'lineage by flow, risk by genetics, emergencies first')});

const Q=[
 {q:"Acute leukemia is defined by a blast percentage of at least:",o:["20% in marrow or blood","5% in marrow or blood","50% in marrow or blood"],a:0,w:"Twenty percent or more blasts in bone marrow or peripheral blood defines acute leukemia, with certain defining genetic lesions able to establish AML below that threshold."},
 {q:"The marrow failure triad of acute leukemia is:",o:["Anemia, neutropenic infection, thrombocytopenic bleeding","Polycythemia, leukocytosis, thrombocytosis","Anemia, eosinophilia, basophilia"],a:0,w:"Blasts crowd out normal hematopoiesis: anemia causes pallor and fatigue, neutropenia causes fever and infection, thrombocytopenia causes petechiae and bleeding."},
 {q:"B-cell ALL blasts typically express:",o:["TdT, CD19 and often CD10","Myeloperoxidase and Auer rods","CD41 and CD61"],a:0,w:"B-ALL is TdT positive with CD19, cytoplasmic CD79a and often CD10. MPO and Auer rods mean AML; CD41/CD61 mean megakaryoblastic lineage."},
 {q:"Cytoplasmic CD3 defines:",o:["T-cell ALL","B-cell ALL","Acute promyelocytic leukemia"],a:0,w:"Cytoplasmic CD3 is the defining T-lineage marker, often with TdT positivity, a mediastinal mass and a very high white count in T-ALL."},
 {q:"Favorable genetics in childhood B-ALL include:",o:["t(12;21) ETV6-RUNX1 and high hyperdiploidy","t(9;22) BCR-ABL1","Hypodiploidy"],a:0,w:"t(12;21) and high hyperdiploidy with more than fifty chromosomes are favorable. t(9;22) BCR-ABL1 and hypodiploidy are adverse."},
 {q:"Sanctuary sites requiring directed prophylaxis in ALL are:",o:["Central nervous system and testes","Liver and spleen","Skin and gums"],a:0,w:"Chemotherapy penetrates CNS and testes poorly, so intrathecal prophylaxis and testicular vigilance are built into ALL therapy. Gum and skin infiltration point to monocytic AML."},
 {q:"Auer rods are:",o:["Crystals of myeloperoxidase in myeloblasts, never in ALL","Crystals of immunoglobulin in lymphoblasts","Seen only in mature neutrophils"],a:0,w:"Auer rods are needle-like myeloperoxidase crystals pathognomonic of myeloid blasts; bundles in APL are called faggot cells."},
 {q:"Favorable core-binding-factor AML lesions are:",o:["t(8;21) and inv(16)","t(15;17) and t(9;22)","Complex karyotype and TP53 mutation"],a:0,w:"t(8;21) RUNX1-RUNX1T1 and inv(16) CBFB-MYH11 disrupt core-binding factor and carry favorable prognosis. Complex karyotype and TP53 are adverse; t(15;17) is APL."},
 {q:"Suspected APL with DIC should receive immediately:",o:["ATRA, before genetic confirmation","Observation until karyotype returns","Leukapheresis as sole therapy"],a:0,w:"APL with t(15;17) PML-RARA causes life-threatening DIC. Start all-trans retinoic acid on suspicion, with arsenic and aggressive fibrinogen and platelet support."},
 {q:"Tumor lysis syndrome shows:",o:["High potassium, phosphate and uric acid with low calcium","Low potassium, phosphate and uric acid with high calcium","High calcium and low uric acid only"],a:0,w:"Dying blasts release potassium, phosphate and uric acid; calcium falls as calcium phosphate precipitates, and kidneys fail. Hydration and rasburicase or allopurinol prevent and treat it."}];
const V=[
 {t:"Bone pain and bruising in a 4-year-old",s:"A 4-year-old boy has three weeks of fever, leg pain with refusal to walk, pallor and bruising. Hemoglobin is 8.1 g/dL, platelets 42,000, white count 18,000 with blasts showing scant cytoplasm and no granules. Flow cytometry: TdT positive, CD19 positive, CD10 positive, MPO negative. FISH shows ETV6-RUNX1.",q:"Diagnosis and prognosis?",o:["B-cell ALL with t(12;21), favorable risk","T-cell ALL with mediastinal mass","AML with t(8;21)","Acute promyelocytic leukemia with DIC","Transient abnormal myelopoiesis"],a:0,w:["Childhood peak age, marrow failure, lymphoblast morphology and TdT/CD19/CD10 define B-ALL; ETV6-RUNX1 from t(12;21) is favorable.","T-ALL needs cytoplasmic CD3 and often a mediastinal mass; markers here are B-lineage.","AML blasts express MPO and may show Auer rods; this child has lymphoblasts.","APL shows hypergranular promyelocytes, faggot cells and DIC, not B-ALL markers.","Transient abnormal myelopoiesis occurs in newborns with Down syndrome with GATA1-mutant megakaryoblasts."]},
 {t:"Bleeding, low fibrinogen, faggot cells",s:"A 38-year-old woman presents with gum bleeding, widespread bruising and a severe headache. White count is 2,100, platelets 28,000, fibrinogen very low and D-dimer markedly raised. The marrow shows hypergranular promyelocytes with bundles of Auer rods.",q:"Most likely diagnosis and immediate action?",o:["APL, t(15;17): start ATRA now with fibrinogen and platelet support","B-ALL: start intrathecal chemotherapy","Monocytic AML: leukapheresis","Core-binding-factor AML: observe","Tumor lysis: rasburicase only"],a:0,w:["Faggot cells, hypergranular promyelocytes and DIC define APL from t(15;17) PML-RARA; ATRA must start on suspicion before genetic confirmation.","ALL blasts are lymphoblasts without Auer rod bundles, and DIC with faggot cells is not ALL.","Monocytic AML infiltrates gums and skin but does not show faggot cells with this DIC picture.","t(8;21) and inv(16) AML are favorable but still need chemotherapy, and this morphology is APL.","Tumor lysis labs are potassium, phosphate and uric acid; the emergency here is APL DIC."]},
 {t:"Swollen gums and skin nodules",s:"A 52-year-old man has fatigue, fever, markedly swollen bleeding gums and violaceous skin nodules. White count is 64,000 with blasts expressing CD13, CD33, CD14, CD64 and lysozyme, with nonspecific esterase positivity.",q:"Most likely subtype?",o:["AML with monocytic differentiation","B-cell ALL","T-cell ALL","Acute megakaryoblastic leukemia","APL"],a:0,w:["Gingival hyperplasia and leukemia cutis with CD14, CD64, lysozyme and esterase positivity define monocytic AML, which infiltrates gums, skin, nodes and CNS.","B-ALL expresses TdT, CD19 and CD10, not monocytic markers or gum infiltration.","T-ALL expresses cytoplasmic CD3 and favors mediastinum, not gums and skin.","AMKL expresses CD41/CD61 with cytoplasmic blebs, classically in young children with Down syndrome.","APL shows hypergranular promyelocytes, faggot cells and DIC rather than monocytic tissue infiltration."]},
 {t:"Confusion and hypoxia with WBC 180,000",s:"A 61-year-old man with newly found AML, white count 182,000, becomes confused and hypoxic with diffuse pulmonary infiltrates and blurred vision. Hemoglobin is 9.0 g/dL and platelets 55,000.",q:"Most likely emergency and principle of treatment?",o:["Leukostasis: urgent cytoreduction, possible leukapheresis, avoid raising viscosity","Tumor lysis: calcium replacement as sole therapy","Sanctuary relapse: intrathecal chemotherapy","Differentiation syndrome: stop ATRA permanently","Transient myelopoiesis: observation"],a:0,w:["Very high blast count with lung, brain and eye symptoms is leukostasis from blast sludging; treatment is urgent cytoreduction with hydroxyurea or chemotherapy, sometimes leukapheresis, avoiding transfusion that raises viscosity.","Tumor lysis shows high potassium, phosphate and uric acid with low calcium, not this sludging picture.","CNS sanctuary disease is an ALL relapse pattern, not acute hypoxia with extreme leukocytosis.","Differentiation syndrome follows ATRA or arsenic in APL, which this patient does not have.","Transient abnormal myelopoiesis is a newborn Down syndrome phenomenon that usually resolves."]}];
ANIM.lesson({slug:"acute-leukemias",audio:1,les:["p-leuk"],title:"6.2 Acute leukemias: ALL and AML",crumb:"Pathology · Blood and lymph nodes",
 lede:"Blasts at or above twenty percent, marrow failure, and how lineage markers and genetics separate childhood ALL — B-cell and T-cell, favorable t(12;21) from adverse t(9;22), CNS and testicular sanctuaries — from adult AML with Auer rods, core-binding-factor lesions, APL with DIC, monocytic infiltration, Down syndrome leukemia, leukostasis and tumor lysis.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Definition</td><td>Clonal precursor cancer with blocked maturation; ≥20% blasts in marrow or blood (some defining genetics establish AML below 20%)</td></tr>
<tr><td>Marrow failure triad</td><td>Anemia (fatigue, pallor), neutropenia (fever, infection), thrombocytopenia (petechiae, bleeding); WBC may be low, normal or very high</td></tr>
<tr><td>ALL epidemiology</td><td>Commonest childhood cancer, peak age 2–5; risk markedly increased in Down syndrome; bone pain, nodes, hepatosplenomegaly</td></tr>
<tr><td>B-ALL</td><td>Most ALL; TdT+, CD19+, cytoplasmic CD79a+, often CD10+; CD20 dim/absent; scant cytoplasm, no Auer rods</td></tr>
<tr><td>T-ALL</td><td>TdT+, cytoplasmic CD3+ (defining); adolescent boys, mediastinal mass, very high WBC</td></tr>
<tr><td>ALL genetics</td><td>Favorable: t(12;21) ETV6-RUNX1, high hyperdiploidy (&gt;50 chromosomes); adverse: t(9;22) BCR-ABL1 (add tyrosine kinase inhibitor), hypodiploidy, infant KMT2A</td></tr>
<tr><td>Sanctuary sites</td><td>CNS and testes in ALL: poor drug penetration, relapse sites; intrathecal CNS prophylaxis built into protocols</td></tr>
<tr><td>AML basics</td><td>Mainly adults, median late 60s; myeloblasts with Auer rods (MPO crystals) and MPO positivity; CD13, CD33, CD117</td></tr>
<tr><td>Core-binding-factor AML</td><td>Favorable: t(8;21) RUNX1-RUNX1T1 (long Auer rods) and inv(16) CBFB-MYH11 (abnormal eosinophils); adverse: complex karyotype, monosomy 5/7, TP53</td></tr>
<tr><td>APL</td><td>t(15;17) PML-RARA; hypergranular promyelocytes, faggot cells; DIC with low fibrinogen; ATRA + arsenic, start ATRA on suspicion; watch differentiation syndrome</td></tr>
<tr><td>Monocytic AML</td><td>CD14, CD64, lysozyme, nonspecific esterase; gingival hyperplasia, leukemia cutis, nodal and CNS infiltration; KMT2A rearrangements</td></tr>
<tr><td>Down syndrome</td><td>Transient abnormal myelopoiesis in newborns (GATA1 megakaryoblasts, usually resolves), later acute megakaryoblastic leukemia (CD41/CD61, blebs, fibrosis) that is cytarabine-sensitive with excellent prognosis</td></tr>
<tr><td>Emergencies</td><td>Leukostasis (usually WBC &gt;100k: lung, brain, eye, priapism; urgent cytoreduction ± leukapheresis) and tumor lysis (K+, phosphate, uric acid up, calcium down, renal failure; hydration, allopurinol/rasburicase)</td></tr>
<tr><td>Diagnosis</td><td>Count, smear, marrow blast %; flow cytometry for lineage (TdT, cCD3/cCD79a/cMPO) and residual-disease baseline; karyotype, FISH and molecular panel for risk and targeted therapy</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Twenty percent plus lineage:</b> ≥20% blasts defines acute leukemia; TdT/CD19/CD10 or cytoplasmic CD3 means ALL, Auer rods and MPO mean AML.</div>
<div class="pearl"><b>Genetics directs therapy:</b> t(12;21) and hyperdiploidy favorable in ALL, t(9;22) needs a TKI; t(8;21) and inv(16) favorable in AML, t(15;17) APL needs ATRA immediately.</div>
<div class="pearl"><b>Treat emergencies first:</b> APL DIC, leukostasis and tumor lysis kill before genetics return — ATRA on suspicion, cytoreduction for sludging organs, hydration and uric-acid control for lysis.</div></div>`,quiz:Q,cases:V});
