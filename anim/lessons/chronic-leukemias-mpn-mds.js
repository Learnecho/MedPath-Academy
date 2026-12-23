/* Animated lesson: Chronic leukemias, MPN and MDS (MedPath Pathology, blood). Original content. */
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
const CELL=(x,y,r,fill,nuc)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${fill}" stroke="${nuc}" stroke-width="3"/><circle r="${r*.52}" fill="${nuc}"/></g>`;
const SPLEEN=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-18,-62 C42,-58 58,-18 42,28 C28,66 -28,78 -48,42 C-64,12 -52,-56 -18,-62 Z" fill="#8e3b63"/><path d="M-28,-42 C8,-40 28,-14 20,24" fill="none" stroke="#c97ba1" stroke-width="7" stroke-linecap="round"/></g>`;

SC.push({title:'The chronic clonal marrow map',steps:[
 "Chronic leukemias, myeloproliferative neoplasms and myelodysplastic syndromes are clonal disorders of a hematopoietic stem cell. The key contrast with acute leukemia is differentiation: chronic disorders still make maturing cells, at least at first, so counts are often high rather than absent.",
 "Sort by lineage and behavior. Chronic myeloid leukemia, the myeloproliferative neoplasms and myelodysplastic syndromes are myeloid. Chronic lymphocytic leukemia and hairy cell leukemia are mature B-cell neoplasms that flood blood, marrow, spleen and nodes with long-lived lymphocytes.",
 "Three questions organize every case. Which lineage is expanded? Is production effective, excessive or dysplastic? And what driver mutation defines it: BCR-ABL in chronic myeloid leukemia, JAK2 in many myeloproliferative neoplasms, BRAF in hairy cell leukemia. Drivers become drug targets."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One stem cell clone, several chronic patterns','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Myeloid, overproducing',['CML: BCR-ABL','PV, ET, myelofibrosis','maturing cells, high counts'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#f3e2f7','#6b3d8f','Mature B cells',['CLL / SLL','hairy cell leukemia','blood, marrow, spleen, nodes'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Myeloid, dysplastic',['MDS: ineffective production','cytopenias despite','a cellular marrow'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'lineage + behavior + driver mutation')}</g>
</svg>`});

SC.push({title:'CML: BCR-ABL and the Philadelphia chromosome',steps:[
 "Chronic myeloid leukemia is defined by a reciprocal translocation between chromosomes nine and twenty-two, written t(9;22). The ABL1 tyrosine kinase gene from chromosome nine fuses to BCR on chromosome twenty-two, creating the shortened Philadelphia chromosome.",
 "The fusion protein, BCR-ABL, is a constitutively active tyrosine kinase. It never switches off, so growth and survival signaling through pathways such as RAS, PI3K and STAT5 drives granulocytic proliferation while maturation is largely preserved.",
 "That single driver explains the disease and its treatment. Detect BCR-ABL by cytogenetics, FISH or PCR; PCR transcript levels then monitor response. A leukemia caused by one always-on kinase is a leukemia that a kinase inhibitor can control."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'t(9;22) creates BCR-ABL, an always-on kinase','t-h2','data-s="0"')}
<g data-s="0">${PILL(190,150,'chromosome 9 · ABL1','#e3ecf9','#1f4a8a',14)}${PILL(610,150,'chromosome 22 · BCR','#fde8eb','#b3243a',14)}
${ARR(330,185,455,235,'#d1344b')}${ARR(470,185,345,235,'#1f4a8a')}</g>
<g data-s="1">${PILL(400,270,'BCR-ABL fusion kinase: always on','#fff4d6','#7a5400',15)}
${PILL(400,330,'granulocytes proliferate and still mature','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(130,384,540,'Philadelphia chromosome · PCR tracks the transcript')}</g>
</svg>`});

SC.push({title:'CML: presentation and laboratory signature',steps:[
 "Chronic phase CML often presents insidiously: fatigue, weight loss, night sweats and early satiety from a markedly enlarged spleen. Some patients are found by chance on a blood count, and very high white counts can cause leukostasis symptoms, though less often than in acute leukemia.",
 "The blood shows striking leukocytosis with a full left shift: neutrophils at every maturation stage, plus increased basophils and eosinophils. Basophilia is a classic clue. Platelets are often high, anemia is mild, and blasts remain low in chronic phase.",
 "Leukocyte alkaline phosphatase, LAP, is low in CML despite the neutrophilia, because the clonal neutrophils are functionally abnormal. That separates CML from a leukemoid reaction to infection or stress, where LAP is high and basophilia and splenomegaly are absent. Low LAP, basophilia, big spleen: think CML."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Basophilia, splenomegaly and low LAP','t-h2','data-s="0"')}
<g data-s="0">${SPLEEN(190,205,1.15)}${T(190,330,'marked splenomegaly','t-s','style="font-size:14px;font-weight:700"')}
${PILL(560,140,'fatigue · sweats · early satiety','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${CELL(475,235,34,'#f3e2f7','#6b3d8f')}${CELL(565,235,34,'#e3ecf9','#1f4a8a')}${CELL(655,235,34,'#fde8eb','#b3243a')}
${T(565,305,'left shift + basophilia + eosinophilia','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'LAP low in CML · LAP high in leukemoid reaction')}</g>
</svg>`});

SC.push({title:'CML phases and imatinib',steps:[
 "Untreated CML evolves through phases. Chronic phase has few blasts and preserved maturation. Accelerated phase brings rising blasts, basophilia, falling platelets or new cytogenetic abnormalities, signaling additional mutations and loss of control.",
 "Blast crisis is transformation to acute leukemia, myeloid in most cases and lymphoid in a minority, with blasts dominating blood or marrow. It behaves like acute leukemia and carries a poor prognosis, which is why preventing progression is the whole strategy.",
 "Imatinib, a BCR-ABL tyrosine kinase inhibitor, transformed CML from a fatal disease into a controllable chronic one for most patients. Later-generation inhibitors and PCR monitoring for molecular response guide therapy; resistance mutations such as T315I can require a change of drug."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chronic, accelerated, blast crisis — treat before it transforms','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,225,'#e3f5ea','#1f6b3c','Chronic phase',['few blasts','maturation preserved','often years if treated'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,225,'#fff4d6','#7a5400','Accelerated phase',['blasts and basophils rise','platelets may fall','new mutations appear'],13)}</g>
<g data-s="1" class="up">${CARD(530,84,250,225,'#fde8eb','#b3243a','Blast crisis',['acute leukemia','usually myeloid','poor prognosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,345,580,'imatinib blocks BCR-ABL · PCR monitors molecular response')}</g>
</svg>`});

SC.push({title:'CLL and SLL: one disease, two presentations',steps:[
 "Chronic lymphocytic leukemia and small lymphocytic lymphoma are the same mature B-cell neoplasm. When blood and marrow dominate it is called CLL; when lymph nodes dominate with little blood involvement, SLL. It is the commonest adult leukemia in Western populations and rises with age.",
 "The cells are small, mature-looking lymphocytes that accumulate because they resist apoptosis, overexpressing BCL2, rather than because they divide rapidly. The smear shows absolute lymphocytosis with smudge cells, fragile lymphocytes crushed during slide preparation.",
 "Immunophenotyping is diagnostic: the B cells coexpress CD5, a T-cell marker, together with CD23, CD19 and dim surface immunoglobulin. CD5 plus CD23 separates CLL from mantle cell lymphoma, which is CD5 positive but usually CD23 negative and carries t(11;14)."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'CLL / SLL: small B cells that refuse to die','t-h2','data-s="0"')}
<g data-s="0">${CELL(190,185,46,'#e3ecf9','#1f4a8a')}${CELL(300,185,46,'#e3ecf9','#1f4a8a')}
${T(245,272,'absolute lymphocytosis','t-s','style="font-size:14px;font-weight:700"')}
${PILL(585,165,'blood = CLL · nodes = SLL','#f3e2f7','#6b3d8f',13)}</g>
<g data-s="1"><ellipse cx="245" cy="335" rx="78" ry="24" fill="#9db9dd"/>${T(245,390,'smudge cell','t-s','style="font-size:14px;font-weight:700"')}
${PILL(585,245,'BCL2: apoptosis resistance','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(585,330,'CD5 + CD23 + dim surface Ig','#e3f5ea','#1f6b3c',14)}</g>
</svg>`});

SC.push({title:'CLL: immune chaos and Richter transformation',steps:[
 "CLL is as much an immune disorder as a leukemia. Hypogammaglobulinemia causes recurrent bacterial infections, while immune dysregulation produces autoimmune hemolytic anemia and immune thrombocytopenia. A positive direct antiglobulin test with spherocytes points to warm autoimmune hemolysis.",
 "Marrow infiltration and splenomegaly eventually cause anemia and thrombocytopenia, which define advanced stage and worse prognosis. Adverse genetics include deletion 17p with TP53 loss and unmutated IGHV; these shape modern targeted therapy choices.",
 "Richter transformation is the feared turn: CLL converts to an aggressive diffuse large B-cell lymphoma, heralded by rapidly enlarging nodes, fever, weight loss and rising LDH. A node that suddenly outgrows the rest needs biopsy, not reassurance."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Infections, autoimmunity, and Richter transformation','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Immune failure',['hypogammaglobulinemia','recurrent bacterial','infections'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Autoimmunity + stage',['warm AIHA, ITP','anemia, low platelets','del 17p / TP53 adverse'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Richter transformation',['to diffuse large B-cell','lymphoma: fast node,','fever, LDH rises — biopsy'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'one node outgrowing the rest: biopsy it')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['CML driver and translocation?','BCR-ABL from t(9;22)',"Checkpoint one. Pause and answer. First: which fusion gene and translocation define chronic myeloid leukemia? The answer: BCR-ABL from t(9;22), the Philadelphia chromosome, encoding a constitutively active tyrosine kinase targeted by imatinib."],
 ['Low LAP with basophilia suggests?','CML, not a leukemoid reaction',"Second: neutrophilia with basophilia, splenomegaly and low leukocyte alkaline phosphatase. CML or leukemoid reaction? The answer: CML. A leukemoid reaction to infection has high LAP and lacks basophilia and marked splenomegaly."],
 ['CLL immunophenotype and smear clue?','CD5+ CD23+ B cells; smudge cells',"Third: an older adult with lymphocytosis and smudge cells. What immunophenotype confirms CLL? The answer: mature B cells coexpressing CD5 and CD23 with dim surface immunoglobulin. CD5 without CD23 would raise mantle cell lymphoma."]]));

SC.push({title:'Hairy cell leukemia',steps:[
 "Hairy cell leukemia is an uncommon mature B-cell neoplasm of middle-aged and older adults, more often men. The cells carry fine cytoplasmic projections, the hairs, and infiltrate marrow and splenic red pulp, producing massive splenomegaly with little or no lymphadenopathy.",
 "The blood picture is pancytopenia, often with monocytopenia, rather than a high white count, and the marrow is fibrotic, so aspiration gives a dry tap. Hairy cells classically stain for tartrate-resistant acid phosphatase, TRAP, a beloved board association.",
 "The driver is BRAF V600E in the great majority of classic cases, activating MAPK signaling. Immunophenotype shows CD11c, CD25, CD103 and CD123. Purine analogues such as cladribine give deep, durable remissions, and BRAF inhibition is an option in relapse."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hairy projections, big spleen, dry tap','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(215 200)"><circle r="52" fill="#e3ecf9" stroke="#1f4a8a" stroke-width="3"/><circle r="27" fill="#1f4a8a"/>${[0,40,80,120,160,200,240,280,320].map(a=>`<line x1="${52*Math.cos(a*Math.PI/180)}" y1="${52*Math.sin(a*Math.PI/180)}" x2="${74*Math.cos(a*Math.PI/180)}" y2="${74*Math.sin(a*Math.PI/180)}" stroke="#1f4a8a" stroke-width="4" stroke-linecap="round"/>`).join('')}</g>
${T(215,320,'hairy cytoplasmic projections','t-s','style="font-size:14px;font-weight:700"')}
${SPLEEN(585,195,1.2)}${T(585,320,'massive splenomegaly','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,368,'pancytopenia · monocytopenia · dry tap','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'TRAP positive · BRAF V600E · cladribine responsive')}</g>
</svg>`});

SC.push({title:'Myeloproliferative neoplasms and JAK2',steps:[
 "The classic BCR-ABL-negative myeloproliferative neoplasms are polycythemia vera, essential thrombocythemia and primary myelofibrosis. All overproduce one or more mature myeloid lines, share thrombosis and bleeding risks, and can progress to marrow fibrosis or acute myeloid leukemia.",
 "The shared driver is constitutive JAK-STAT signaling. JAK2 V617F is present in almost all polycythemia vera and about half of essential thrombocythemia and primary myelofibrosis; CALR and MPL mutations account for many of the rest in the latter two.",
 "Think of JAK2 as a growth-factor receptor stuck in the on position: erythropoietin, thrombopoietin and granulocyte signals fire without ligand. That explains panmyelosis in polycythemia vera, platelet excess in essential thrombocythemia, and megakaryocyte-driven fibrosis in myelofibrosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MPNs: JAK-STAT signaling stuck on','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Polycythemia vera',['red cell mass rises','often all three lines','JAK2 in almost all'],13)}</g>
<g data-s="0" class="up">${CARD(275,84,250,230,'#e3ecf9','#1f4a8a','Essential thrombocythemia',['platelets dominate','thrombosis and bleeding','JAK2, CALR or MPL'],13)}</g>
<g data-s="0" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Primary myelofibrosis',['marrow scars','spleen takes over','cytopenias develop'],13)}</g>
<g data-s="1">${PILL(400,352,'JAK2 V617F · CALR · MPL','#f3e2f7','#6b3d8f',14)}</g>
<g data-s="2" class="pop tb">${BAR(120,404,560,'growth signals without ligand: overproduction')}</g>
</svg>`});

SC.push({title:'Polycythemia vera',steps:[
 "Polycythemia vera is an absolute increase in red cell mass, usually with leukocytosis and thrombocytosis too: panmyelosis. Serum erythropoietin is low because production is autonomous, which separates it from secondary polycythemia due to hypoxia or erythropoietin-secreting tumors.",
 "Hyperviscosity causes headache, visual disturbance, hypertension and thrombosis, arterial and venous, including unusual sites such as hepatic and portal veins. Aquagenic pruritus after a hot shower and erythromelalgia, burning red hands and feet, are classic symptoms; gout follows increased cell turnover.",
 "Management centers on phlebotomy to control hematocrit, low-dose aspirin, and cytoreduction such as hydroxyurea in higher-risk patients, with JAK inhibitors in selected cases. Late disease can burn out into post-polycythemia myelofibrosis, and a minority transform to acute myeloid leukemia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Polycythemia vera: too many red cells, low EPO','t-h2','data-s="0"')}
<g data-s="0">${[[180,170],[255,140],[330,175],[215,245],[300,250]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="34" fill="#e0657a"/><circle cx="${x}" cy="${y}" r="15" fill="#f6c3cd"/>`).join('')}
${T(255,330,'raised red cell mass','t-s','style="font-size:14px;font-weight:700"')}
${PILL(590,155,'erythropoietin: low','#e3f5ea','#1f6b3c',14)}${PILL(590,220,'JAK2 V617F: almost all','#f3e2f7','#6b3d8f',13)}</g>
<g data-s="1">${PILL(590,290,'itch after hot shower · erythromelalgia','#fff4d6','#7a5400',12)}</g>
<g data-s="2" class="pop tb">${BAR(110,384,580,'phlebotomy + aspirin · watch thrombosis and fibrosis')}</g>
</svg>`});

SC.push({title:'Essential thrombocythemia',steps:[
 "Essential thrombocythemia is sustained thrombocytosis from clonal megakaryocyte proliferation, after excluding reactive causes such as iron deficiency, inflammation, bleeding and splenectomy, and excluding the other myeloproliferative neoplasms and CML.",
 "The paradox is clotting and bleeding together. Abnormal platelets cause arterial and venous thrombosis and microvascular symptoms such as erythromelalgia and transient visual or neurologic episodes, while very high counts can acquire von Willebrand factor deficiency and bleed.",
 "JAK2, CALR or MPL mutations support the diagnosis, and CALR-mutated disease tends to run a more indolent course. Aspirin and, for higher-risk patients, cytoreduction reduce thrombosis. Progression to myelofibrosis or acute leukemia occurs but is less common than in primary myelofibrosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Essential thrombocythemia: platelets that clot and bleed','t-h2','data-s="0"')}
<g data-s="0">${[[190,160],[275,135],[360,165],[230,240],[325,245]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="34" ry="22" fill="#f2c14e" stroke="#b8860b" stroke-width="3"/>`).join('')}
${T(275,325,'sustained thrombocytosis','t-s','style="font-size:14px;font-weight:700"')}
${PILL(595,150,'exclude reactive causes first','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(595,225,'thrombosis + acquired von Willebrand bleeding','#fde8eb','#b3243a',12)}</g>
<g data-s="2" class="pop tb">${BAR(110,384,580,'JAK2 · CALR · MPL — aspirin, cytoreduce if high risk')}</g>
</svg>`});

SC.push({title:'Primary myelofibrosis',steps:[
 "In primary myelofibrosis, clonal megakaryocytes release fibrogenic cytokines such as TGF-beta and PDGF, and reactive fibroblasts lay down reticulin and collagen. The marrow scars, hematopoiesis moves to spleen and liver, and massive splenomegaly with early satiety and portal hypertension follows.",
 "The blood film is the signature: teardrop red cells, dacrocytes, squeezed through fibrotic marrow and spleen, plus a leukoerythroblastic picture with nucleated red cells and immature white cells, and giant abnormal platelets. It is extramedullary hematopoiesis written on the smear.",
 "Patients suffer anemia, constitutional symptoms, gout and thrombosis, and the disease can transform to acute myeloid leukemia. JAK inhibitors such as ruxolitinib shrink the spleen and ease symptoms; allogeneic stem cell transplantation is the only curative option for eligible patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Myelofibrosis: scarred marrow, teardrop cells','t-h2','data-s="0"')}
<g data-s="0">${SPLEEN(185,200,1.25)}${T(185,332,'extramedullary hematopoiesis','t-s','style="font-size:14px;font-weight:700"')}
${PILL(565,140,'megakaryocyte cytokines scar marrow','#fff4d6','#7a5400',13)}</g>
<g data-s="1"><path d="M470,235 C505,200 545,205 550,240 C555,275 515,295 488,278 C462,262 455,258 470,235 Z" fill="#e0657a"/>
${CELL(645,240,34,'#e3ecf9','#1f4a8a')}
${T(565,322,'teardrop cells + leukoerythroblastic film','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,384,580,'ruxolitinib for spleen and symptoms · transplant can cure')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Hairy cell leukemia driver and stain?','BRAF V600E; TRAP positive',"Checkpoint two. Pause and answer. First: pancytopenia, massive splenomegaly, a dry tap and cells with cytoplasmic hairs. Driver and classic stain? The answer: BRAF V600E and tartrate-resistant acid phosphatase, TRAP, positivity in hairy cell leukemia."],
 ['Low erythropoietin with panmyelosis means?','Polycythemia vera, usually JAK2 mutated',"Second: raised hemoglobin with leukocytosis, thrombocytosis and low serum erythropoietin. What diagnosis, and which mutation? The answer: polycythemia vera, with JAK2 V617F in almost all cases. Secondary polycythemia has high erythropoietin."],
 ['Teardrop cells + leukoerythroblastic film?','Primary myelofibrosis',"Third: teardrop red cells, nucleated red cells and immature white cells with massive splenomegaly. What process? The answer: primary myelofibrosis, where scarred marrow forces extramedullary hematopoiesis in the spleen."]]));

SC.push({title:'MDS: dysplasia with cytopenias',steps:[
 "Myelodysplastic syndromes are clonal stem cell disorders of ineffective hematopoiesis. The marrow is usually hypercellular yet the blood is cytopenic: anemia almost always, often with neutropenia and thrombocytopenia. Production is busy but defective, and cells die before release.",
 "Dysplasia is the morphologic hallmark in one or more lineages: hypolobated Pelger-Huet-like neutrophils with poor granulation, macrocytic red cells, and small hypolobated megakaryocytes. Blasts are increased but below the acute leukemia threshold, and their percentage drives risk.",
 "MDS typically affects older adults and may follow chemotherapy or radiation, therapy-related disease with adverse genetics. Infections, bleeding and transfusion burden cause much of the morbidity, and the clone carries an inherent risk of transforming to acute myeloid leukemia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MDS: busy marrow, empty blood, dysplastic cells','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','Ineffective production',['hypercellular marrow','peripheral cytopenias','anemia almost always'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Dysplasia',['hypolobated neutrophils','macrocytic red cells','abnormal megakaryocytes'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Risk',['blasts below AML range','infection and bleeding','AML transformation risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'cytopenias plus dysplasia in an older adult: think MDS')}</g>
</svg>`});

SC.push({title:'MDS signatures: ring sideroblasts and 5q deletion',steps:[
 "Ring sideroblasts are erythroid precursors whose iron-laden mitochondria encircle the nucleus, visible on Prussian blue stain. They mark defective heme synthesis, often from SF3B1 mutation, and define a subtype with prominent anemia and iron overload risk.",
 "Isolated deletion of the long arm of chromosome five, del(5q), defines another subtype: older women, macrocytic anemia, normal or high platelets and hypolobated megakaryocytes. Loss of RPS14 disturbs ribosome function, and lenalidomide is strikingly effective in this group.",
 "Other genetics stratify risk sharply. TP53 mutation, complex karyotype and chromosome seven loss are adverse, especially in therapy-related MDS. Modern classification blends morphology, blast count and mutations, because genetics predicts both prognosis and drug response."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Ring sideroblasts and del(5q): MDS fingerprints','t-h2','data-s="0"')}
<g data-s="0"><circle cx="220" cy="205" r="72" fill="#f8cdd5"/><circle cx="220" cy="205" r="34" fill="#6b3d8f"/>
${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="${220+50*Math.cos(a*Math.PI/180)}" cy="${205+50*Math.sin(a*Math.PI/180)}" r="8" fill="#1f4a8a"/>`).join('')}
${T(220,322,'ring sideroblast: iron around the nucleus','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(585,150,'del(5q): macrocytic anemia, platelets preserved','#e3f5ea','#1f6b3c',12)}
${PILL(585,225,'lenalidomide responsive','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2">${PILL(585,300,'TP53 / complex karyotype: adverse','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(140,384,520,'SF3B1 with ring sideroblasts · genetics sets the risk')}</g>
</svg>`});

SC.push({title:'Progression, AML risk and the whole map',steps:[
 "Every disorder in this lesson can progress. CML enters blast crisis, CLL undergoes Richter transformation, myeloproliferative neoplasms fibrose or transform, and MDS evolves to acute myeloid leukemia as blasts rise and new mutations accumulate. Rising blasts, worsening cytopenias and new symptoms demand reassessment.",
 "Treatment follows the driver and the risk. Kinase inhibitors for BCR-ABL, BTK and BCL2 inhibitors in CLL, cladribine in hairy cell leukemia, phlebotomy and aspirin in polycythemia vera, JAK inhibitors in myelofibrosis, and hypomethylating agents or transplantation in higher-risk MDS.",
 "Close with the contrasts. High mature counts with basophilia and low LAP: CML. Smudge cells with CD5 and CD23: CLL. Hairs, TRAP and BRAF: hairy cell. JAK2 with red cells, platelets or teardrops: the MPNs. Dysplasia with cytopenias, ring sideroblasts or del(5q): MDS."],
html:()=>TABLE('Chronic leukemias, MPN and MDS at a glance',['Disorder','Signature','Driver / key'],[
 ['CML','basophilia, splenomegaly, low LAP','BCR-ABL t(9;22), imatinib',0],
 ['CLL / SLL','smudge cells, CD5+ CD23+','BCL2; Richter, AIHA',0],
 ['Hairy cell','hairs, dry tap, TRAP+','BRAF V600E, cladribine',1],
 ['PV / ET / MF','JAK2; teardrops in MF','JAK2, CALR, MPL',1],
 ['MDS','dysplasia + cytopenias','ring sideroblasts, del(5q)',2],
 ['Progression','blast crisis, Richter, AML','rising blasts: reassess',2]],
 'lineage, behavior and driver separate them all')});

const Q=[
 {q:"CML is defined by:",o:["BCR-ABL fusion from t(9;22)","JAK2 V617F","BRAF V600E"],a:0,w:"The Philadelphia chromosome t(9;22) creates BCR-ABL, a constitutively active tyrosine kinase. JAK2 drives the BCR-ABL-negative MPNs and BRAF drives hairy cell leukemia."},
 {q:"Low leukocyte alkaline phosphatase with basophilia and splenomegaly points to:",o:["Chronic myeloid leukemia","A leukemoid reaction to infection","Polycythemia vera"],a:0,w:"CML neutrophils have low LAP despite neutrophilia, with basophilia and marked splenomegaly. A leukemoid reaction has high LAP and lacks those features."},
 {q:"Blast crisis in CML means:",o:["Transformation to acute leukemia, usually myeloid","A sudden rise in platelets","Autoimmune hemolysis"],a:0,w:"Blast crisis is progression to acute leukemia, myeloid in most cases, after chronic and accelerated phases. Imatinib and later kinase inhibitors aim to prevent it."},
 {q:"CLL cells characteristically express:",o:["CD5 and CD23 with dim surface immunoglobulin","CD10 and TdT","Myeloperoxidase and CD13"],a:0,w:"CLL is a mature B-cell neoplasm coexpressing CD5 and CD23, with smudge cells on the smear. CD10/TdT suggests lymphoblastic disease and myeloperoxidase suggests myeloid blasts."},
 {q:"Richter transformation is:",o:["CLL converting to diffuse large B-cell lymphoma","CML entering accelerated phase","MDS acquiring del(5q)"],a:0,w:"Richter transformation heralds aggressive large B-cell lymphoma in CLL: rapidly enlarging nodes, fever, weight loss and rising LDH, requiring biopsy."},
 {q:"Warm autoimmune hemolytic anemia in CLL reflects:",o:["Immune dysregulation accompanying the leukemia","BCR-ABL kinase activity","Iron-laden mitochondria in erythroid precursors"],a:0,w:"CLL causes hypogammaglobulinemia with infections and autoimmune cytopenias such as warm AIHA and ITP. Ring sideroblasts belong to MDS."},
 {q:"Hairy cell leukemia is associated with:",o:["BRAF V600E, TRAP positivity and a dry marrow tap","t(9;22) and low LAP","Del(5q) and lenalidomide response"],a:0,w:"Hairy cells with cytoplasmic projections, pancytopenia, massive splenomegaly, TRAP positivity and BRAF V600E define hairy cell leukemia; marrow fibrosis causes the dry tap."},
 {q:"Polycythemia vera typically shows:",o:["Low serum erythropoietin and JAK2 mutation","High erythropoietin from hypoxia","Isolated thrombocytosis with CALR mutation only"],a:0,w:"Autonomous red cell production suppresses erythropoietin, and JAK2 V617F is present in almost all PV. Secondary polycythemia has high erythropoietin."},
 {q:"Teardrop red cells with a leukoerythroblastic film indicate:",o:["Primary myelofibrosis with extramedullary hematopoiesis","Essential thrombocythemia","Hairy cell leukemia"],a:0,w:"Dacrocytes plus nucleated red cells and immature white cells reflect fibrotic marrow and splenic hematopoiesis in primary myelofibrosis."},
 {q:"Ring sideroblasts and del(5q) are signatures of:",o:["Myelodysplastic syndromes","Chronic lymphocytic leukemia","Essential thrombocythemia"],a:0,w:"MDS shows dysplasia with cytopenias; ring sideroblasts (often SF3B1) and isolated del(5q), which responds to lenalidomide, are classic subtypes with AML transformation risk."}];
const V=[
 {t:"High white count, big spleen, low LAP",s:"A 52-year-old man has fatigue, night sweats and early satiety. The spleen reaches the umbilicus. White cells are 148,000 with neutrophils at all maturation stages, basophils 7%, platelets 520,000, blasts 2%, and leukocyte alkaline phosphatase is low.",q:"Most likely diagnosis and defining test?",o:["CML; BCR-ABL from t(9;22) on PCR or cytogenetics","Leukemoid reaction; high LAP expected","CLL; CD5 and CD23 coexpression","Polycythemia vera; low erythropoietin","Hairy cell leukemia; BRAF V600E"],a:0,w:["Left-shifted leukocytosis with basophilia, thrombocytosis, massive splenomegaly, few blasts and low LAP is chronic phase CML, defined by BCR-ABL.","A leukemoid reaction has high LAP and lacks basophilia and massive splenomegaly.","CLL is a lymphocytosis with smudge cells, not a granulocytic left shift.","PV centers on raised red cell mass with low erythropoietin, not this white cell picture.","Hairy cell leukemia usually causes pancytopenia with a dry tap, not marked leukocytosis."]},
 {t:"Lymphocytosis with falling hemoglobin",s:"A 71-year-old woman with known CLL, CD5 and CD23 positive with smudge cells, develops jaundice and hemoglobin falling from 12.1 to 8.4 g/dL. Reticulocytes are high, spherocytes are seen, LDH and indirect bilirubin are raised, and the direct antiglobulin test is positive. Nodes are unchanged.",q:"What complication explains the anemia?",o:["Warm autoimmune hemolytic anemia from CLL immune dysregulation","Richter transformation to large B-cell lymphoma","Blast crisis","Iron deficiency from phlebotomy","Marrow fibrosis with teardrop cells"],a:0,w:["Spherocytes, reticulocytosis, raised LDH and indirect bilirubin with a positive direct antiglobulin test is warm AIHA, a classic CLL autoimmune complication.","Richter transformation gives rapidly enlarging nodes, fever and rising LDH from lymphoma, not Coombs-positive hemolysis with stable nodes.","Blast crisis is CML progression to acute leukemia.","She has had no phlebotomy, and iron deficiency does not cause spherocytes or a positive antiglobulin test.","Teardrop cells point to myelofibrosis, not this hemolytic picture."]},
 {t:"Itch after showers and a red face",s:"A 60-year-old man reports burning red hands, itching after hot showers and headaches. Hemoglobin is 18.9 g/dL, hematocrit 57%, white cells and platelets are also raised, erythropoietin is low, and JAK2 V617F is detected. Oxygen saturation is normal.",q:"Most likely diagnosis?",o:["Polycythemia vera","Secondary polycythemia from hypoxia","Essential thrombocythemia","CML in blast crisis","Hairy cell leukemia"],a:0,w:["Panmyelosis with low erythropoietin, JAK2 V617F, aquagenic pruritus and erythromelalgia is polycythemia vera.","Hypoxic secondary polycythemia has high erythropoietin, normal saturation here, and no JAK2 mutation or panmyelosis.","ET is platelet-dominant without this red cell mass elevation.","Blast crisis shows abundant blasts and acute leukemia behavior.","Hairy cell leukemia causes pancytopenia and splenomegaly, not erythrocytosis."]},
 {t:"Cytopenias with ring sideroblasts",s:"A 76-year-old woman has progressive macrocytic anemia, neutropenia and thrombocytopenia. Marrow is hypercellular with dysplastic hypolobated neutrophils, blasts 6%, and many ring sideroblasts on iron stain. B12 and folate are normal.",q:"Most likely diagnosis and key risk?",o:["Myelodysplastic syndrome; transformation to acute myeloid leukemia","CLL; Richter transformation","CML; blast crisis","Polycythemia vera; thrombosis","Hairy cell leukemia; dry tap"],a:0,w:["Hypercellular marrow with peripheral cytopenias, dysplasia, increased blasts below the AML threshold and ring sideroblasts defines MDS, which can transform to AML.","CLL is a mature B-cell lymphocytosis with smudge cells; Richter transformation is its lymphoma complication.","CML shows leukocytosis with basophilia and BCR-ABL, not dysplastic cytopenias.","PV overproduces red cells rather than causing pancytopenia with dysplasia.","Hairy cell leukemia has hairy projections, TRAP positivity and BRAF mutation, not ring sideroblasts."]}];
ANIM.lesson({slug:"chronic-leukemias-mpn-mds",audio:1,les:["p-leuk","p-mpn","p-marrow"],title:"6.3 Chronic leukemias, MPN and MDS",crumb:"Pathology · Blood and lymph nodes",
 lede:"How chronic clonal marrow disorders differ by lineage, behavior and driver: BCR-ABL in CML, CD5/CD23 smudge cells in CLL, BRAF hairy cells, JAK2-driven polycythemia vera, essential thrombocythemia and myelofibrosis, and dysplastic cytopenias in MDS.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Framework</td><td>Clonal stem cell disorders with preserved maturation at first; sort by lineage, behavior (overproduction versus dysplasia) and driver mutation</td></tr>
<tr><td>CML genetics</td><td>t(9;22) Philadelphia chromosome fuses BCR to ABL1; BCR-ABL is a constitutively active tyrosine kinase driving granulocytic proliferation with maturation</td></tr>
<tr><td>CML presentation</td><td>Marked leukocytosis with full left shift, basophilia and eosinophilia, thrombocytosis, massive splenomegaly, few blasts in chronic phase; leukocyte alkaline phosphatase low, unlike a leukemoid reaction</td></tr>
<tr><td>CML phases</td><td>Chronic, then accelerated (rising blasts/basophils, falling platelets, new mutations), then blast crisis: acute leukemia, usually myeloid; imatinib and later BCR-ABL inhibitors plus PCR monitoring prevent progression</td></tr>
<tr><td>CLL / SLL</td><td>Same mature B-cell neoplasm: blood/marrow is CLL, nodal is SLL; apoptosis resistance via BCL2, absolute lymphocytosis, smudge cells, CD5+ CD23+ dim surface immunoglobulin</td></tr>
<tr><td>CLL complications</td><td>Hypogammaglobulinemia with bacterial infections, warm autoimmune hemolytic anemia and ITP, marrow failure cytopenias, adverse del(17p)/TP53; Richter transformation to diffuse large B-cell lymphoma needs biopsy of a rapidly growing node</td></tr>
<tr><td>Hairy cell leukemia</td><td>Mature B cells with cytoplasmic hairs infiltrating marrow and splenic red pulp: massive splenomegaly, pancytopenia with monocytopenia, dry tap from fibrosis, TRAP positive, BRAF V600E, CD11c/CD25/CD103/CD123, cladribine responsive</td></tr>
<tr><td>MPN drivers</td><td>BCR-ABL-negative MPNs share constitutive JAK-STAT signaling: JAK2 V617F in almost all PV and about half of ET/myelofibrosis, plus CALR and MPL; thrombosis, bleeding, fibrosis and AML risks</td></tr>
<tr><td>Polycythemia vera</td><td>Raised red cell mass with panmyelosis and low erythropoietin; hyperviscosity, thrombosis including splanchnic veins, aquagenic pruritus, erythromelalgia, gout; phlebotomy, aspirin, cytoreduction if high risk</td></tr>
<tr><td>Essential thrombocythemia</td><td>Sustained clonal thrombocytosis after excluding reactive causes; thrombosis plus bleeding from acquired von Willebrand deficiency at very high counts; aspirin and cytoreduction by risk</td></tr>
<tr><td>Primary myelofibrosis</td><td>Megakaryocyte cytokines scar the marrow; extramedullary hematopoiesis, massive splenomegaly, teardrop red cells and leukoerythroblastic film, anemia and constitutional symptoms; ruxolitinib for spleen/symptoms, transplant potentially curative</td></tr>
<tr><td>MDS</td><td>Ineffective hematopoiesis: hypercellular marrow, peripheral cytopenias, dysplasia (hypolobated neutrophils, macrocytosis, abnormal megakaryocytes), blasts below AML threshold, infection/bleeding morbidity and AML transformation risk</td></tr>
<tr><td>MDS signatures</td><td>Ring sideroblasts with iron-laden mitochondria around the nucleus, often SF3B1; isolated del(5q) with macrocytic anemia, preserved platelets and lenalidomide response; TP53, complex karyotype and chromosome 7 loss adverse</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Driver first:</b> BCR-ABL means CML and imatinib, BRAF means hairy cell leukemia, JAK2/CALR/MPL mean an MPN — the mutation names the disease and often the drug.</div>
<div class="pearl"><b>Smear shortcuts:</b> basophilia with low LAP is CML, smudge cells are CLL, hairs are hairy cell, teardrops with nucleated red cells are myelofibrosis, dysplasia with cytopenias is MDS.</div>
<div class="pearl"><b>Watch the turn:</b> blast crisis, Richter transformation, post-MPN fibrosis and MDS-to-AML all announce themselves with rising blasts, worsening cytopenias or one node outgrowing the rest — reassess and biopsy.</div></div>`,quiz:Q,cases:V});
