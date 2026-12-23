/* Animated lesson: Intrinsic hemolysis (MedPath Pathology, red blood cells). Original content. */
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
const CELL=(x,y,rx=44,ry=30,bg='#d1344b')=>`<g transform="translate(${x} ${y})"><ellipse rx="${rx}" ry="${ry}" fill="${bg}"/><ellipse rx="${rx*.45}" ry="${ry*.45}" fill="#f6c9d2"/></g>`;
const SPH=(x,y,r=28)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#b3243a"/><circle cx="${-r*.35}" cy="${-r*.3}" r="${r*.25}" fill="#fff" opacity=".35"/></g>`;

SC.push({title:'Intrinsic hemolysis: the map',steps:[
 "Intrinsic hemolysis means the red cell itself is defective, so it dies early even in a normal environment. Extrinsic hemolysis is the opposite: a normal red cell is attacked from outside, by antibody, complement, infection, a mechanical valve or a toxin.",
 "Inside the cell, four parts can fail. The membrane skeleton can be weak, as in hereditary spherocytosis. Enzymes can fail, as in G6PD and pyruvate kinase deficiency. Hemoglobin can be abnormal, as in sickle cell disease and the thalassemias.",
 "One acquired intrinsic defect completes the map: paroxysmal nocturnal hemoglobinuria, where a stem cell clone loses its complement shields. Most intrinsic defects are inherited, the direct antiglobulin, or Coombs, test is usually negative, and the smear often names the disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'The defect is inside the red cell','t-h2','data-s="0"')}
<g data-s="0">${CELL(215,150,58,38)}${T(215,222,'intrinsic: defective cell','t-s','style="font-size:14px;font-weight:700"')}
${CELL(585,150,58,38,'#7a8aa0')}${T(585,222,'extrinsic: normal cell, attacked','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[['membrane',130],['enzymes',310],['hemoglobin',490],['PNH: lost shields',665]].map(([t,x])=>PILL(x,290,t,'#fde8eb','#b3243a',14)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'usually inherited · Coombs negative · smear names it')}</g>
</svg>`});

SC.push({title:'The hemolysis lab signature',steps:[
 "Every hemolytic anemia shares a signature. The marrow compensates, so the reticulocyte count rises and the MCV may climb from young, larger cells. Hemoglobin breakdown raises unconjugated bilirubin and lactate dehydrogenase, and haptoglobin falls as it mops up free hemoglobin.",
 "Where cells die matters. In extravascular hemolysis, splenic macrophages eat defective cells: splenomegaly and pigment gallstones follow, with little hemoglobin in the urine. In intravascular hemolysis, cells burst in the bloodstream: haptoglobin crashes, and hemoglobinuria and hemosiderinuria appear.",
 "So read the pattern before the gene. Reticulocytosis, indirect bilirubin, high LDH and low haptoglobin say hemolysis. Spherocytes, bite cells, sickle cells or target cells on the smear, plus the Coombs result, say which kind."],
html:()=>TABLE('Hemolysis: shared labs, two places to die',['Finding','Extravascular','Intravascular'],[
 ['Reticulocytes','raised: marrow compensates','raised: marrow compensates',0],
 ['Bilirubin / LDH','indirect bilirubin up, LDH up','indirect bilirubin up, LDH up',0],
 ['Haptoglobin','low to normal','very low or absent',1],
 ['Spleen / gallstones','splenomegaly, pigment stones','usually less prominent',1],
 ['Urine','urobilinogen up, no blood pigment','hemoglobinuria, hemosiderinuria',2],
 ['Classic settings','spherocytosis, warm AIHA','PNH, G6PD crisis, ABO mismatch',2]],
 'retics + indirect bilirubin + LDH + low haptoglobin = hemolysis')});

SC.push({title:'Built to bend: membrane and skeleton',steps:[
 "A red cell has no nucleus and no mitochondria. It is a bag of hemoglobin that must fold through capillaries and splenic slits narrower than itself, about one hundred twenty days of bending before it is retired.",
 "Bending depends on a two-layer design: a lipid bilayer outside, and a spectrin skeleton inside, anchored to the membrane by ankyrin, band 3 and protein 4.2. The biconcave disc gives extra surface area for deformation and gas exchange.",
 "Lose surface area or weaken the anchors and the disc rounds into a sphere. A sphere cannot fold, so the spleen traps and destroys it. That single mechanical failure explains hereditary spherocytosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Extra surface area is the secret of bending','t-h2','data-s="0"')}
<g data-s="0">${CELL(220,180,80,52)}${T(220,268,'biconcave disc: folds easily','t-s','style="font-size:14px;font-weight:700"')}
${SPH(580,180,46)}${T(580,268,'sphere: rigid, trapped','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[['spectrin skeleton',200],['ankyrin',400],['band 3 · protein 4.2',600]].map(([t,x])=>PILL(x,330,t,'#e3ecf9','#1f4a8a',14)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(140,378,520,'lose surface area → sphere → splenic destruction')}</g>
</svg>`});

SC.push({title:'Hereditary spherocytosis',steps:[
 "Hereditary spherocytosis is the commonest inherited hemolytic anemia in Northern European ancestry, usually autosomal dominant. Defects in ankyrin, spectrin, band 3 or protein 4.2 uncouple the bilayer from the skeleton, and membrane vesicles are shed.",
 "Each lost vesicle steals surface area. The cell becomes a dense spherocyte with no central pallor, a raised MCHC and raised RDW, and the spleen culls it: chronic extravascular hemolysis, jaundice, splenomegaly and black pigment gallstones, sometimes from childhood.",
 "Two crises interrupt the steady state. Parvovirus B19 can halt red cell production for days, an aplastic crisis with reticulocytes near zero. And chronic hemolysis consumes folate, so folate deficiency can add a megaloblastic crisis on top."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Spherocytes: no pallor, high MCHC, culled by the spleen','t-h2','data-s="0"')}
<g data-s="0">${SPH(170,170,42)}${SPH(290,205,34)}${CELL(470,180,56,36)}${T(230,262,'spherocytes','t-s','style="font-size:14px;font-weight:700"')}${T(470,262,'normal disc','t-s','style="font-size:14px;font-weight:700"')}
${PILL(655,180,'ankyrin · spectrin · band 3','#fde8eb','#b3243a',13)}</g>
<g data-s="1">${[['jaundice',170],['splenomegaly',365],['pigment gallstones',585]].map(([t,x])=>PILL(x,320,t,'#fff4d6','#7a5400',14)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(110,372,580,'parvovirus B19: aplastic crisis, reticulocytes crash')}</g>
</svg>`});

SC.push({title:'Spherocytosis: diagnosis and treatment',steps:[
 "The trap is autoimmune hemolytic anemia, which also makes spherocytes, because splenic macrophages nibble antibody-coated membrane. The Coombs test separates them: positive in autoimmune disease, negative in hereditary spherocytosis. Family history and lifelong jaundice point the same way.",
 "Confirmatory tests probe the missing surface. Spherocytes lyse early in hypotonic saline, the osmotic fragility test. The eosin-5-maleimide, or EMA, binding test is now preferred, with reduced fluorescence when band 3 complexes are lost. Genetic testing can name the protein.",
 "Treatment is folate supplementation and transfusion only when needed. Splenectomy cures the hemolysis, though spherocytes remain, but it trades hemolysis for lifelong infection risk from encapsulated bacteria, so vaccination and timing matter, and partial splenectomy is an option in children."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Spherocytes plus Coombs: inherited or autoimmune?','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,220,'#e3ecf9','#1f4a8a','Hereditary spherocytosis',['Coombs negative','family history, lifelong','jaundice and gallstones'],14)}</g>
<g data-s="0" class="up">${CARD(410,84,360,220,'#fde8eb','#b3243a','Warm autoimmune hemolysis',['Coombs positive for IgG','acquired, often with','lymphoma, lupus or drugs'],14)}</g>
<g data-s="1">${[['osmotic fragility up',240],['EMA binding down',540]].map(([t,x])=>PILL(x,340,t,'#fff4d6','#7a5400',14)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(110,384,580,'splenectomy cures hemolysis; vaccinate first')}</g>
</svg>`});

SC.push({title:'G6PD deficiency: the antioxidant shield',steps:[
 "G6PD deficiency is the commonest enzyme defect of red cells, X-linked, so males are hit hardest. G6PD runs the pentose phosphate pathway, the red cell only source of NADPH, which keeps glutathione reduced and ready to neutralize oxidants.",
 "Without that shield, an oxidant stress denatures hemoglobin into Heinz bodies stuck to the membrane. Splenic macrophages bite them out, leaving bite and blister cells, while badly damaged cells burst intravascularly. The result is an acute episodic hemolysis, not a steady one.",
 "Between episodes the patient is usually well, with a normal hemoglobin. That episodic pattern, hemolysis only after a trigger, is the fingerprint that separates G6PD deficiency from the chronic hemolysis of membrane and hemoglobin defects."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'No NADPH, no glutathione shield, Heinz bodies form','t-h2','data-s="0"')}
<g data-s="0">${[['G6PD',150],['NADPH',330],['reduced glutathione',545]].map(([t,x])=>PILL(x,140,t,'#e3f5ea','#1f6b3c',14)).join('')}
${ARR(215,140,262,140,'#1f8a4c')}${ARR(398,140,425,140,'#1f8a4c')}</g>
<g data-s="1">${CELL(240,255,62,40)}${SPH(258,242,14)}${T(240,332,'Heinz body: denatured hemoglobin','t-s','style="font-size:14px;font-weight:700"')}
${PILL(560,255,'bite and blister cells','#fde8eb','#b3243a',14)}</g>
<g data-s="2" class="pop tb">${BAR(130,378,540,'episodic hemolysis after a trigger; well between attacks')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Spherocytes, Coombs negative, gallstones?','Hereditary spherocytosis',"Checkpoint one. Pause and answer. First: lifelong jaundice, splenomegaly, pigment gallstones, spherocytes with a negative Coombs test. The answer: hereditary spherocytosis, a membrane skeleton defect, usually ankyrin or spectrin, with surface area loss and splenic destruction."],
 ['Aplastic crisis in spherocytosis: culprit?','Parvovirus B19',"Second: a spherocytosis patient suddenly worsens and reticulocytes fall to near zero. The answer: parvovirus B19 infecting red cell precursors, an aplastic crisis on top of chronic hemolysis."],
 ['Heinz bodies and bite cells mean what?','G6PD deficiency, oxidant injury',"Third: Heinz bodies and bite cells during acute hemolysis. The answer: G6PD deficiency; without NADPH and reduced glutathione, oxidants denature hemoglobin, and the spleen bites the inclusions out."]]));

SC.push({title:'G6PD: triggers, testing and care',steps:[
 "Triggers are oxidants: infections most commonly, fava beans in favism, and drugs such as primaquine, rasburicase, dapsone, nitrofurantoin and high-dose aspirin. Methylene blue, the antidote for methemoglobinemia, is itself an oxidant and needs G6PD to work, so it can worsen hemolysis here.",
 "An attack brings jaundice, back or abdominal pain and dark, cola-colored urine one to three days after exposure, then self-limits as the oldest, most enzyme-poor cells are destroyed and reticulocytes, rich in enzyme, take over. In newborns the same defect causes severe hyperbilirubinemia.",
 "Timing fools the enzyme assay: during a crisis the surviving young cells test falsely normal, so repeat testing weeks later, or use genetic testing. Care is removing the trigger, hydration, transfusion if severe, and lifelong avoidance education. Splenectomy does not help."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Oxidant in, hemolysis out: know the triggers','t-h2','data-s="0"')}
<g data-s="0">${[['infection',140],['fava beans',300],['primaquine',470],['rasburicase · dapsone',650]].map(([t,x])=>PILL(x,130,t,'#fde8eb','#b3243a',13)).join('')}</g>
<g data-s="1" class="up">${CARD(30,180,360,150,'#fff4d6','#7a5400','The attack',['jaundice, back pain','dark cola urine','self-limited in days'],14)}</g>
<g data-s="2" class="up">${CARD(410,180,360,150,'#e3ecf9','#1f4a8a','Testing trap',['enzyme assay falsely normal','during crisis: young cells','retest later or genotype'],14)}</g>
<g data-s="2" class="pop tb">${BAR(120,368,560,'remove trigger · avoid oxidants · no splenectomy')}</g>
</svg>`});

SC.push({title:'Pyruvate kinase deficiency: no ATP',steps:[
 "Pyruvate kinase deficiency is the commonest glycolytic enzyme defect, autosomal recessive. The red cell has no mitochondria, so glycolysis is its only ATP source, and pyruvate kinase catalyzes its final ATP-making step.",
 "Starved of ATP, membrane pumps fail, potassium and water leak out, and the cell dehydrates into a rigid, spiky echinocyte that the spleen destroys. Unlike G6PD deficiency, hemolysis is chronic from birth, with jaundice, splenomegaly and pigment gallstones.",
 "Two clues help. Accumulated 2,3-bisphosphoglycerate shifts the oxygen curve right, so patients tolerate anemia surprisingly well. And iron overload can develop even without many transfusions. Enzyme assay and genetics confirm it; mitapivat, a pyruvate kinase activator, and splenectomy in severe cases can raise hemoglobin."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Glycolysis is the red cell only power plant','t-h2','data-s="0"')}
<g data-s="0">${[['glucose',150],['glycolysis',340],['pyruvate kinase',545],['ATP',700]].map(([t,x])=>PILL(x,135,t,'#e3ecf9','#1f4a8a',14)).join('')}
${ARR(212,135,262,135,'#1f4a8a')}${ARR(408,135,448,135,'#1f4a8a')}${ARR(642,135,660,135,'#1f4a8a')}</g>
<g data-s="1">${CELL(240,260,54,38,'#8a5a2b')}${T(240,332,'rigid echinocyte, culled by spleen','t-s','style="font-size:14px;font-weight:700"')}
${PILL(560,260,'chronic hemolysis from birth','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'2,3-BPG up: right shift · watch iron overload')}</g>
</svg>`});

SC.push({title:'Sickle cell: one amino acid',steps:[
 "Sickle cell disease begins with one substitution: valine replaces glutamate at position six of the beta globin chain, making hemoglobin S. Deoxygenated hemoglobin S polymerizes into stiff fibers that deform the red cell into a sickle.",
 "Sickling is promoted by hypoxia, acidosis, dehydration, cold and infection, and early sickling reverses with reoxygenation. Repeated cycles scar the membrane, producing irreversibly sickled cells that hemolyze, while sticky sickled cells obstruct small vessels.",
 "Inheritance is autosomal recessive. Trait carriers, with one sickle gene, are usually healthy, resist severe malaria, and sickle only under extreme hypoxia, with renal papillary necrosis and hematuria as classic exceptions. Disease means two abnormal beta genes, or sickle with beta thalassemia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Beta 6 glutamate to valine: hemoglobin S polymerizes','t-h2','data-s="0"')}
<g data-s="0"><path d="M180 300 Q300 120 470 150 Q330 190 300 320 Q230 340 180 300 Z" fill="#b3243a"/>
${T(330,372,'sickled cell','t-s','style="font-size:14px;font-weight:700"')}${CELL(630,215,62,40)}${T(630,292,'normal disc','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[['hypoxia',140],['acidosis',300],['dehydration',475],['cold · infection',650]].map(([t,x])=>PILL(x,105,t,'#fde8eb','#b3243a',13)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(120,398,560,'trait: malaria protection, usually no anemia')}</g>
</svg>`});

SC.push({title:'Sickle cell: crises and organ damage',steps:[
 "Vaso-occlusion is the engine of damage. Painful crises strike bones, chest and abdomen; dactylitis swells an infant hands and feet; stroke can follow large vessel vasculopathy; and acute chest syndrome, with fever, hypoxia and a new infiltrate, is a leading killer.",
 "The spleen tells the age story. In young children it can suddenly trap blood, splenic sequestration with shock, so parents learn to palpate it. Repeated infarction then destroys it, autosplenectomy, leaving Howell-Jolly bodies and vulnerability to encapsulated bacteria such as pneumococcus.",
 "Hemolysis adds jaundice, pigment gallstones and leg ulcers, while chronic damage brings priapism, renal papillary necrosis with hematuria, avascular necrosis of the femoral head and retinopathy. Parvovirus B19 again causes aplastic crisis, as in spherocytosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Vaso-occlusion plus hemolysis, organ by organ','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Vaso-occlusive',['painful crises, dactylitis','stroke','acute chest syndrome'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Spleen story',['sequestration in childhood','then autosplenectomy','Howell-Jolly bodies','pneumococcal risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Chronic damage',['pigment gallstones','leg ulcers, priapism','papillary necrosis','avascular necrosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'acute chest and stroke are the emergencies')}</g>
</svg>`});

SC.push({title:'Sickle cell: diagnosis and treatment',steps:[
 "The smear shows sickle cells, target cells and Howell-Jolly bodies, with reticulocytosis and hemolysis labs. Hemoglobin electrophoresis or HPLC is definitive: in sickle cell anemia there is hemoglobin S and raised fetal hemoglobin, but no hemoglobin A. Newborn screening catches it before symptoms.",
 "Foundations save lives: penicillin prophylaxis and pneumococcal vaccination in childhood, folate, hydration, and prompt treatment of fever and pain. Hydroxyurea raises fetal hemoglobin, which blocks polymerization, and cuts crises, acute chest episodes and mortality.",
 "Transfusion treats severe anemia, sequestration and acute chest syndrome, and exchange transfusion is used for stroke. Allogeneic stem cell transplantation can cure, and approved gene therapies now modify the patient own stem cells. The goal at every level: less hemoglobin S polymerization."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'No hemoglobin A, mostly S: electrophoresis decides','t-h2','data-s="0"')}
<g data-s="0">${[['HbS: major',190],['HbF: raised',400],['HbA: absent',610]].map(([t,x])=>PILL(x,140,t,'#fde8eb','#b3243a',14)).join('')}</g>
<g data-s="1" class="up">${CARD(30,190,360,150,'#e3f5ea','#1f6b3c','Foundations',['penicillin + vaccines','folate, hydration','hydroxyurea raises HbF'],14)}</g>
<g data-s="2" class="up">${CARD(410,190,360,150,'#e3ecf9','#1f4a8a','Escalation',['transfusion, exchange','for stroke, acute chest','stem cell or gene therapy'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,378,540,'raise HbF, dilute HbS, stop polymerization')}</g>
</svg>`});

SC.push({title:'Thalassemia: the hemoglobin link',steps:[
 "Thalassemias are the quantity counterpart to sickle quality defect. Reduced alpha or beta globin synthesis leaves unmatched chains that precipitate, damaging developing red cells in the marrow, ineffective erythropoiesis, and shortening survival of cells that reach the blood.",
 "Because each cell carries less hemoglobin, thalassemia is microcytic, unlike most hemolysis here, with target cells and basophilic stippling. Beta thalassemia trait raises hemoglobin A2. Alpha thalassemia trait has normal electrophoresis and needs genetic testing.",
 "Severe beta thalassemia major needs regular transfusion, with iron overload, bone expansion from marrow hyperplasia, splenomegaly and gallstones as the price. Remember the link: sickle changes hemoglobin structure, thalassemia changes hemoglobin amount, both hemolyze."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Too little globin: chain imbalance poisons the cell','t-h2','data-s="0"')}
<g data-s="0">${[['alpha chains',220],['beta chains',580]].map(([t,x])=>PILL(x,135,t,'#e3ecf9','#1f4a8a',14)).join('')}
${T(400,205,'unmatched chains precipitate','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${[['microcytic',170],['target cells',370],['basophilic stippling',590]].map(([t,x])=>PILL(x,285,t,'#fff4d6','#7a5400',14)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(110,352,580,'sickle = wrong structure · thalassemia = wrong amount')}</g>
</svg>`});

SC.push({title:'PNH: lost complement shields',steps:[
 "Paroxysmal nocturnal hemoglobinuria is acquired, not inherited. A somatic PIGA mutation in a stem cell blocks GPI anchors, so daughter cells lack the complement regulators CD55 and CD59. Unchecked complement then bursts red cells intravascularly.",
 "The classic triad is hemolysis, pancytopenia from associated marrow failure such as aplastic anemia, and thrombosis in unusual veins: hepatic, portal and cerebral. Dark morning urine reflects overnight hemolysis and concentrated urine. Iron deficiency follows urinary iron loss.",
 "Flow cytometry is diagnostic, showing loss of CD55 and CD59, or FLAER binding, on red and white cells. Complement C5 inhibitors such as eculizumab and ravulizumab stop intravascular hemolysis and thrombosis; anticoagulate clots, and reserve stem cell transplantation for marrow failure."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'No CD55, no CD59: complement bursts the cell','t-h2','data-s="0"')}
<g data-s="0">${CELL(250,185,66,44)}${T(250,262,'unshielded red cell','t-s','style="font-size:14px;font-weight:700"')}
${PILL(575,160,'PIGA mutation: no GPI anchor','#fde8eb','#b3243a',13)}${PILL(575,212,'CD55 and CD59 absent','#fde8eb','#b3243a',13)}</g>
<g data-s="1">${[['hemolysis',150],['pancytopenia',360],['hepatic vein thrombosis',600]].map(([t,x])=>PILL(x,330,t,'#fff4d6','#7a5400',13)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(110,384,580,'flow cytometry diagnoses · C5 blockade treats')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Episodic hemolysis after fava beans?','G6PD deficiency',"Checkpoint two. Pause and answer. First: acute jaundice and dark urine two days after fava beans, with bite cells. The answer: G6PD deficiency, an X-linked failure of NADPH and glutathione defense against oxidants."],
 ['Chronic hemolysis, echinocytes, iron overload?','Pyruvate kinase deficiency',"Second: chronic hemolysis from birth, rigid echinocytes and iron overload out of proportion to transfusions. The answer: pyruvate kinase deficiency; no glycolytic ATP, membrane pumps fail, and the spleen destroys dehydrated cells."],
 ['Hemolysis, pancytopenia, hepatic vein clot?','PNH: test CD55 and CD59',"Third: intravascular hemolysis with pancytopenia and hepatic vein thrombosis. The answer: paroxysmal nocturnal hemoglobinuria; a PIGA clone lacks CD55 and CD59, so complement lyses red cells and drives unusual-site thrombosis."]]));

SC.push({title:'Summary: intrinsic hemolysis at a glance',steps:[
 "Line it up by the broken part. Membrane: hereditary spherocytosis, spherocytes, high MCHC, Coombs negative, cured by splenectomy. Enzymes: G6PD deficiency with episodic oxidant hemolysis and bite cells, and pyruvate kinase deficiency with chronic ATP-starved hemolysis.",
 "Hemoglobin: sickle cell disease, one beta chain substitution, polymerization, vaso-occlusion and hemolysis, treated by raising fetal hemoglobin; thalassemia, too little globin, microcytic cells, ineffective erythropoiesis and iron overload in severe disease.",
 "And the acquired exception: PNH, a PIGA clone without CD55 and CD59, intravascular hemolysis, marrow failure and thrombosis, diagnosed by flow cytometry and treated with complement blockade. Name the part, read the smear, check the Coombs."],
html:()=>TABLE('Intrinsic hemolysis at a glance',['Defect','Smear / clue','Remember'],[
 ['Membrane: spherocytosis','spherocytes, MCHC up','Coombs negative; splenectomy cures',0],
 ['Enzyme: G6PD','bite cells, Heinz bodies','episodic, oxidant triggers, X-linked',0],
 ['Enzyme: pyruvate kinase','echinocytes, chronic','no ATP; iron overload; mitapivat',1],
 ['Hemoglobin: sickle','sickles, Howell-Jolly','vaso-occlusion; hydroxyurea raises HbF',1],
 ['Hemoglobin: thalassemia','microcytic, target cells','too little globin; HbA2 up in beta trait',2],
 ['Acquired: PNH','no CD55 / CD59 on flow','hemolysis + pancytopenia + thrombosis',2]],
 'name the part, read the smear, check the Coombs')});

const Q=[
 {q:"Intrinsic hemolysis is best defined as:",o:["A defective red cell destroyed early, even in a normal environment","A normal red cell destroyed by antibody","Failure of the marrow to make red cells","Blood loss from the gastrointestinal tract"],a:0,w:"Intrinsic defects live inside the cell: membrane, enzyme or hemoglobin. Extrinsic hemolysis attacks a normal cell from outside; underproduction and blood loss are not hemolysis."},
 {q:"The shared laboratory signature of hemolysis is:",o:["Reticulocytosis, raised indirect bilirubin and LDH, low haptoglobin","Low reticulocytes and high ferritin","Raised direct bilirubin with normal LDH","Thrombocytosis and leukopenia"],a:0,w:"Marrow compensation raises reticulocytes; hemoglobin breakdown raises unconjugated bilirubin and LDH; haptoglobin falls as it binds free hemoglobin."},
 {q:"Hereditary spherocytosis is most often caused by defects in:",o:["Ankyrin, spectrin, band 3 or protein 4.2","G6PD","Beta globin position 6","PIGA and GPI anchors"],a:0,w:"Membrane skeleton anchor defects shed surface area, making rigid spherocytes culled by the spleen. G6PD is an enzyme defect, beta 6 is sickle, PIGA is PNH."},
 {q:"Spherocytes with a positive Coombs test point to:",o:["Warm autoimmune hemolytic anemia","Hereditary spherocytosis","G6PD deficiency","Pyruvate kinase deficiency"],a:0,w:"Both hereditary spherocytosis and warm AIHA make spherocytes; Coombs positivity for IgG identifies the autoimmune, extrinsic cause."},
 {q:"G6PD deficiency causes hemolysis because red cells cannot make enough:",o:["NADPH to keep glutathione reduced","ATP from glycolysis","Spectrin for the membrane skeleton","Beta globin chains"],a:0,w:"G6PD is the red cell source of NADPH; without reduced glutathione, oxidants denature hemoglobin into Heinz bodies. ATP failure is pyruvate kinase deficiency."},
 {q:"A G6PD enzyme assay during an acute crisis may be falsely normal because:",o:["Surviving reticulocytes are young and enzyme-rich","Heinz bodies block the assay","Haptoglobin binds the enzyme","The spleen removes the deficient cells first and only normal cells remain genetically"],a:0,w:"The oldest, most deficient cells hemolyze; young reticulocytes with near-normal enzyme dominate the sample. Retest weeks later or genotype."},
 {q:"Pyruvate kinase deficiency produces chronic hemolysis mainly through:",o:["ATP starvation, membrane pump failure and rigid echinocytes","Oxidant denaturation of hemoglobin","Loss of CD55 and CD59","Polymerization of deoxygenated hemoglobin"],a:0,w:"No mitochondria means glycolysis is the only ATP source. ATP loss dehydrates the cell into a rigid echinocyte destroyed by the spleen."},
 {q:"Sickle hemoglobin results from:",o:["Valine replacing glutamate at beta chain position 6","Deletion of alpha globin genes","Loss of GPI anchors","A spectrin mutation"],a:0,w:"The beta 6 glutamate-to-valine substitution makes deoxyhemoglobin S polymerize. Alpha deletions cause thalassemia; GPI loss is PNH."},
 {q:"Beta thalassemia trait is suggested by microcytosis with:",o:["Raised hemoglobin A2","Absent hemoglobin A","Positive Coombs test","Heinz bodies"],a:0,w:"Reduced beta chain synthesis raises the proportion of HbA2 (alpha2-delta2). Absent HbA with mostly HbS is sickle cell anemia."},
 {q:"PNH is diagnosed by flow cytometry showing loss of:",o:["CD55 and CD59 (GPI-anchored proteins)","CD20 on B cells","Hemoglobin A","Band 3 binding only"],a:0,w:"A somatic PIGA mutation removes GPI anchors, so CD55 and CD59 complement regulators are absent; FLAER testing shows the same loss."}];
const V=[
 {t:"Lifelong jaundice and gallstones",s:"A 19-year-old man has lifelong intermittent jaundice, a palpable spleen and pigment gallstones. Hemoglobin is 10.8 g/dL, reticulocytes 8%, MCHC raised, smear shows spherocytes without central pallor, and the Coombs test is negative. His father had a splenectomy as a teenager.",q:"Most likely diagnosis?",o:["Hereditary spherocytosis","Warm autoimmune hemolytic anemia","G6PD deficiency","Sickle cell trait","PNH"],a:0,w:["Lifelong extravascular hemolysis, spherocytes, high MCHC, negative Coombs and an affected parent define hereditary spherocytosis, a membrane skeleton defect.","Warm AIHA also makes spherocytes but is acquired and Coombs positive.","G6PD hemolysis is episodic after oxidant triggers, with bite cells and Heinz bodies.","Sickle trait does not cause chronic hemolysis, spherocytes or splenomegaly.","PNH is acquired intravascular hemolysis with pancytopenia and thrombosis, not spherocytes."]},
 {t:"Dark urine after a new drug",s:"A 26-year-old man of Mediterranean ancestry starts primaquine for malaria prophylaxis. Two days later he has jaundice, back pain and cola-colored urine. Hemoglobin falls by 3 g/dL; smear shows bite and blister cells, and a supravital stain shows Heinz bodies.",q:"What is the underlying defect?",o:["G6PD deficiency with inadequate NADPH and reduced glutathione","Pyruvate kinase deficiency with ATP failure","Ankyrin deficiency with spherocyte formation","PIGA mutation with loss of CD59","Beta globin chain underproduction"],a:0,w:["Oxidant-triggered episodic hemolysis with Heinz bodies and bite cells is G6PD deficiency; primaquine is a classic trigger.","Pyruvate kinase deficiency causes chronic hemolysis from birth, not drug-triggered Heinz body formation.","Ankyrin defects cause hereditary spherocytosis with spherocytes, not bite cells.","PNH causes complement-mediated intravascular hemolysis with pancytopenia and thrombosis.","Beta thalassemia is microcytic with target cells and raised HbA2 in trait."]},
 {t:"Pain, fever and a new infiltrate",s:"A 7-year-old girl with sickle cell anemia presents with chest pain, fever, hypoxia and a new pulmonary infiltrate three days after a painful vaso-occlusive episode. Hemoglobin is below her baseline and reticulocytes are raised.",q:"Most likely diagnosis and priority?",o:["Acute chest syndrome; oxygen, antibiotics, transfusion evaluation","Aplastic crisis; reassurance only","Splenic sequestration; splenectomy now","G6PD crisis; stop primaquine","Hereditary spherocytosis; osmotic fragility testing"],a:0,w:["Fever, hypoxia, chest pain and a new infiltrate in sickle cell disease is acute chest syndrome, a leading cause of death needing oxygen, antibiotics and often transfusion or exchange.","Aplastic crisis from parvovirus B19 shows reticulocytes near zero, not raised.","Sequestration is sudden splenic pooling with shock and a rapidly enlarging spleen in young children.","No oxidant drug or bite cells are described.","Spherocytosis does not cause acute chest infiltrates or vaso-occlusive pain."]},
 {t:"Morning dark urine and a liver clot",s:"A 38-year-old woman has fatigue, dark urine most mornings, pancytopenia and a hepatic vein thrombosis. LDH is markedly raised, haptoglobin undetectable, Coombs negative, and iron studies show iron deficiency without blood loss.",q:"Which test confirms the diagnosis?",o:["Flow cytometry for loss of CD55 and CD59 / FLAER","Osmotic fragility testing","Hemoglobin electrophoresis for HbS","G6PD enzyme assay during the crisis","EMA binding test"],a:0,w:["Intravascular hemolysis, marrow failure and unusual-site thrombosis is PNH; flow cytometry shows GPI-anchor loss (CD55/CD59, FLAER).","Osmotic fragility tests spherocyte surface loss in hereditary spherocytosis.","Electrophoresis diagnoses sickle and thalassemia patterns, not complement shield loss.","G6PD assay can be falsely normal in crisis and does not explain pancytopenia or hepatic thrombosis.","EMA binding is reduced in hereditary spherocytosis."]}];
ANIM.lesson({slug:"intrinsic-hemolysis",audio:1,les:["p-anemia2"],title:"Intrinsic hemolysis: membrane, enzyme and hemoglobin defects",crumb:"Pathology · Blood and lymph nodes",
 lede:"Intrinsic hemolysis from mechanism to bedside: the shared hemolysis lab signature and extravascular versus intravascular destruction, hereditary spherocytosis and the membrane skeleton, G6PD and pyruvate kinase enzyme defects, sickle cell disease and the thalassemia link, and paroxysmal nocturnal hemoglobinuria — with the smear, Coombs test and confirmatory tests that separate them.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Definition</td><td>Defective red cell dies early (intrinsic) vs normal cell attacked from outside (extrinsic); usually inherited, Coombs usually negative</td></tr>
<tr><td>Hemolysis labs</td><td>Reticulocytosis, indirect bilirubin and LDH raised, haptoglobin low; extravascular = splenomegaly + pigment gallstones, intravascular = hemoglobinuria + hemosiderinuria</td></tr>
<tr><td>Hereditary spherocytosis</td><td>Ankyrin/spectrin/band 3/protein 4.2 defects, usually autosomal dominant; surface loss → spherocytes, MCHC and RDW raised, splenic culling; parvovirus B19 aplastic crisis; Coombs negative (vs warm AIHA); osmotic fragility raised, EMA binding reduced; folate, splenectomy cures hemolysis after vaccination</td></tr>
<tr><td>G6PD deficiency</td><td>X-linked; no NADPH → glutathione not reduced → Heinz bodies, bite/blister cells; episodic hemolysis 1–3 days after infection, fava beans or oxidant drugs (primaquine, rasburicase, dapsone); methylene blue harmful; enzyme assay falsely normal in crisis; avoid triggers, no splenectomy</td></tr>
<tr><td>Pyruvate kinase deficiency</td><td>Autosomal recessive glycolytic defect; ATP starvation → rigid echinocytes, chronic hemolysis from birth, splenomegaly, gallstones, iron overload; 2,3-BPG raised (right shift); mitapivat, splenectomy if severe</td></tr>
<tr><td>Sickle cell disease</td><td>Beta 6 glutamate→valine, HbS polymerizes when deoxygenated (hypoxia, acidosis, dehydration, cold); vaso-occlusive pain, dactylitis, stroke, acute chest syndrome; splenic sequestration then autosplenectomy (Howell-Jolly bodies, pneumococcal risk); electrophoresis: HbS + HbF, no HbA; penicillin/vaccines, hydroxyurea raises HbF, transfusion/exchange, stem cell and gene therapy</td></tr>
<tr><td>Thalassemia link</td><td>Too little alpha or beta globin; unmatched chains precipitate → ineffective erythropoiesis + hemolysis; microcytic, target cells, basophilic stippling; beta trait HbA2 raised, alpha trait needs genetics; major disease: transfusion, iron overload, bone expansion</td></tr>
<tr><td>PNH</td><td>Acquired somatic PIGA mutation, no GPI anchors → CD55/CD59 absent → complement intravascular hemolysis; triad with pancytopenia/marrow failure and unusual-site venous thrombosis (hepatic, portal, cerebral); dark morning urine, iron deficiency; flow cytometry (CD55/CD59, FLAER); C5 inhibitors eculizumab/ravulizumab</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Name the broken part:</b> membrane (spherocytes), enzyme (bite cells or echinocytes), hemoglobin (sickles or microcytic targets), or lost shields (PNH).</div>
<div class="pearl"><b>Coombs separates spherocytes:</b> negative and lifelong = hereditary spherocytosis; positive IgG and acquired = warm autoimmune hemolysis.</div>
<div class="pearl"><b>Episodic vs chronic:</b> hemolysis only after oxidants = G6PD; hemolysis from birth every day = membrane, pyruvate kinase, sickle or thalassemia.</div></div>`,quiz:Q,cases:V});
