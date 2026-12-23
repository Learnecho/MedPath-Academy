/* Animated lesson: Macrocytic anemias (MedPath Pathology, blood). Original content. */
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

SC.push({title:'What macrocytic means',steps:[
 "Macrocytic anemia means the red cells are too big: a mean corpuscular volume, the MCV, above one hundred femtoliters. The first fork in the road is whether the marrow is megaloblastic or not, because the causes and urgency differ.",
 "Megaloblastic macrocytosis, from vitamin B12 or folate deficiency, shows macro-ovalocytes, large oval red cells, and hypersegmented neutrophils with five or more nuclear lobes. Those two smear findings point straight at impaired DNA synthesis.",
 "Non-megaloblastic macrocytosis gives round macrocytes without hypersegmented neutrophils: alcohol, liver disease, hypothyroidism, drugs, marrow disorders, or a flood of young reticulocytes. Big cells, two very different stories. The smear separates them."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MCV above 100: megaloblastic or not?','t-h2','data-s="0"')}
<g data-s="0">${OVAL(215,165)}${T(215,235,'macro-ovalocyte','t-s','style="font-size:14px;font-weight:700"')}
${RBC(565,165,26)}${T(565,235,'normal red cell','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${NEUT(215,320)}${T(215,392,'hypersegmented neutrophil','t-s','style="font-size:14px;font-weight:700"')}
${PILL(565,320,'B12 or folate deficiency','#fde8eb','#b3243a',14)}</g>
<g data-s="2" class="pop tb">${BAR(130,404,540,'round macrocytes, no hypersegmentation: think beyond vitamins')}</g>
</svg>`});

SC.push({title:'Megaloblastic: DNA synthesis fails',steps:[
 "Folate and vitamin B12 are needed to build DNA. Without them, nuclear division lags while cytoplasm keeps maturing and hemoglobin keeps filling: nuclear-cytoplasmic asynchrony. Precursors grow large, divide late, and many die inside the marrow.",
 "That intramedullary destruction is ineffective hematopoiesis. The marrow is hypercellular and busy, yet output is poor: anemia with a low reticulocyte count, often with low white cells and platelets too, a pancytopenia.",
 "Dying precursors spill their contents: lactate dehydrogenase rises sharply and indirect bilirubin climbs, mimicking hemolysis, but the reticulocyte count stays low and haptoglobin is often normal. High LDH, low reticulocytes: think megaloblastic."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Nucleus lags, cytoplasm matures: asynchrony','t-h2','data-s="0"')}
<g data-s="0"><circle cx="230" cy="190" r="78" fill="#f8cdd5"/><circle cx="230" cy="190" r="40" fill="#6b3d8f"/>
${T(230,305,'giant precursor, immature nucleus','t-s','style="font-size:14px;font-weight:700"')}
${ARR(330,190,450,190,'#d1344b')}${OVAL(565,190,52,34)}
${T(565,305,'few, oversized red cells escape','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(230,360,'hypercellular marrow, poor output','#fff4d6','#7a5400',13)}${PILL(570,360,'low reticulocytes · pancytopenia','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,404,560,'LDH and indirect bilirubin up, reticulocytes down')}</g>
</svg>`});

SC.push({title:'Folate, B12 and the methyl trap',steps:[
 "Folate carries one-carbon units. Tetrahydrofolate delivers a methyl group to convert deoxyuridine monophosphate into thymidine monophosphate, a building block of DNA. Starve that reaction and DNA replication stalls in every rapidly dividing cell.",
 "Vitamin B12 is the cofactor for methionine synthase, which recycles methyl-tetrahydrofolate back to tetrahydrofolate while converting homocysteine to methionine. Without B12, folate is trapped in its methyl form: the methyl trap, a functional folate deficiency.",
 "B12 has a second job: methylmalonyl-CoA mutase, which needs adenosylcobalamin. When it fails, methylmalonic acid accumulates. That second pathway is the laboratory key: methylmalonic acid rises in B12 deficiency, not in folate deficiency."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One pathway for DNA, one marker to separate them','t-h2','data-s="0"')}
<g data-s="0">${PILL(200,140,'tetrahydrofolate','#e3f5ea','#1f6b3c',14)}${ARR(310,140,420,140,'#1f8a4c')}${PILL(560,140,'thymidine for DNA','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1">${PILL(400,225,'B12 recycles methyl-THF: no B12, folate is trapped','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(400,305,'methylmalonic acid rises only when B12 is lacking','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(140,362,520,'homocysteine rises in both deficiencies')}</g>
</svg>`});

SC.push({title:'Folate deficiency: causes',steps:[
 "Folate stores last only a few months, so deficiency develops relatively quickly. The classic cause is poor intake, especially with alcohol use disorder, poverty, or a diet lacking leafy greens, legumes and fortified grains.",
 "Demand and losses matter too. Pregnancy and lactation raise requirements, as do chronic hemolysis and exfoliative skin disease. Malabsorption, from celiac disease or jejunal disease and surgery, blocks uptake where folate is absorbed: the proximal small bowel.",
 "Drugs complete the list. Methotrexate blocks dihydrofolate reductase; trimethoprim, pyrimethamine, phenytoin and sulfasalazine also impair folate. The picture is megaloblastic anemia with glossitis and diarrhea, but no neurologic disease. Remember that contrast."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Folate: stores for months, not years','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Poor intake',['alcohol use disorder','few greens or legumes','stores last months'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Demand + malabsorption',['pregnancy, lactation','chronic hemolysis','celiac, jejunal disease'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Drugs',['methotrexate','trimethoprim, phenytoin','glossitis, diarrhea','no neurologic signs'],13)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'folate deficiency spares the nervous system')}</g>
</svg>`});

SC.push({title:'The B12 journey: mouth to ileum',steps:[
 "Vitamin B12, cobalamin, comes from animal products. Stomach acid and pepsin free it from food protein, and it first binds haptocorrin from saliva, a protective escort through the acidic stomach.",
 "In the duodenum, pancreatic enzymes digest haptocorrin, and B12 transfers to intrinsic factor, made by gastric parietal cells. The intrinsic factor-B12 complex travels to the terminal ileum, where cubilin receptors absorb it.",
 "Transcobalamin then carries B12 in blood to the marrow and liver. Hepatic stores hold two to five years of supply, so deficiency after absorption stops is slow. Every step of this journey is a place where deficiency can begin."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'B12 absorption: a relay race to the ileum','t-h2','data-s="0"')}
<g data-s="0">${[['food B12',130],['haptocorrin',310],['intrinsic factor',500],['ileal cubilin',680]].map(([t,x])=>PILL(x,150,t,'#e3ecf9','#1f4a8a',13)).join('')}
${ARR(205,150,235,150,'#1f4a8a')}${ARR(385,150,415,150,'#1f4a8a')}${ARR(585,150,615,150,'#1f4a8a')}</g>
<g data-s="1">${PILL(400,235,'pancreatic enzymes hand B12 to intrinsic factor','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(400,315,'liver stores: two to five years of B12','#e3f5ea','#1f6b3c',14)}</g>
<g data-s="2" class="pop tb">${BAR(130,372,540,'every handoff is a possible point of failure')}</g>
</svg>`});

SC.push({title:'B12 deficiency: causes',steps:[
 "Because stores are large, B12 deficiency is usually an absorption problem, not a diet problem. The leading cause is pernicious anemia, autoimmune destruction of parietal cells and intrinsic factor, which gets its own scene next.",
 "Surgery and bowel disease break the relay: gastrectomy or gastric bypass removes acid and intrinsic factor; Crohn disease or resection of the terminal ileum removes the absorptive site; pancreatic insufficiency prevents the haptocorrin handoff.",
 "The rest of the list: a strict vegan diet over years, metformin and long-term acid suppression reducing absorption, the fish tapeworm Diphyllobothrium latum competing for B12, and nitrous oxide inactivating B12 outright, even with normal stores."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'B12 deficiency is usually malabsorption','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pernicious anemia',['autoimmune parietal cell','and intrinsic factor loss','the leading cause'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Surgery + bowel',['gastrectomy, bypass','Crohn disease, ileal','resection; pancreatic failure'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Also consider',['vegan diet over years','metformin, acid suppression','fish tapeworm, nitrous oxide'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'nitrous oxide inactivates B12 despite normal stores')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Macro-ovalocytes + hypersegmented neutrophils mean?','Megaloblastic: B12 or folate deficiency',"Checkpoint one. Pause and answer. First: the smear shows macro-ovalocytes and neutrophils with six lobes. What process is this? The answer: megaloblastic macrocytosis from impaired DNA synthesis, vitamin B12 or folate deficiency. Round macrocytes without hypersegmentation point elsewhere."],
 ['Which metabolite rises only in B12 deficiency?','Methylmalonic acid',"Second: homocysteine rises in both B12 and folate deficiency. Which metabolite rises only when B12 is lacking? The answer: methylmalonic acid, because methylmalonyl-CoA mutase needs adenosylcobalamin. It is the laboratory separator."],
 ['Why does B12 deficiency take years to appear?','Liver stores hold 2–5 years of B12',"Third: folate deficiency develops in months, but B12 deficiency often takes years after absorption stops. Why? The answer: hepatic stores hold two to five years of vitamin B12, while folate stores last only a few months."]]));

SC.push({title:'Pernicious anemia',steps:[
 "Pernicious anemia is autoimmune gastritis aimed at the parietal cell. Antibodies against intrinsic factor block B12 binding or uptake, and anti-parietal cell antibodies mark the attack. Acid and intrinsic factor both disappear: achlorhydria with B12 malabsorption.",
 "Loss of acid removes feedback on gastrin, so gastrin levels rise and enterochromaffin-like cells hyperplasia follows. The atrophic stomach carries increased risk of gastric adenocarcinoma and gastric neuroendocrine tumors, a surveillance point worth remembering.",
 "It clusters with other autoimmune diseases: Hashimoto thyroiditis, type one diabetes, vitiligo. Anti-intrinsic factor antibodies are specific but not perfectly sensitive; anti-parietal cell antibodies are sensitive but less specific. The old Schilling test is history; antibodies and gastrin do the work now."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pernicious anemia: autoimmunity against the parietal cell','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','The attack',['anti-intrinsic factor','anti-parietal cell','no acid, no intrinsic factor'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Consequences',['gastrin rises','ECL cell hyperplasia','gastric cancer and','neuroendocrine tumor risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'clusters with Hashimoto, type 1 diabetes, vitiligo')}</g>
</svg>`});

SC.push({title:'B12 and the nervous system',steps:[
 "Vitamin B12 deficiency injures the spinal cord: subacute combined degeneration. The dorsal columns fail first, so vibration and proprioception are lost, with sensory ataxia and a positive Romberg sign. Tingling in hands and feet is often the earliest complaint.",
 "The lateral corticospinal tracts are hit too: weakness, spasticity, brisk reflexes and upgoing toes, combined with the dorsal column signs. Add glossitis, cognitive slowing, irritability and even psychosis, and the syndrome is unmistakable.",
 "Two warnings. Neurologic injury can precede anemia and a normal MCV, so do not wait for macrocytosis. And nitrous oxide abuse can trigger the same cord syndrome acutely by inactivating B12. Early treatment reverses much; late treatment may not."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Subacute combined degeneration: dorsal + lateral columns','t-h2','data-s="0"')}
<g data-s="0"><ellipse cx="250" cy="215" rx="105" ry="125" fill="#f3e2f7" stroke="#9b6bb5" stroke-width="3"/>
<ellipse cx="215" cy="130" rx="26" ry="40" fill="#b3243a"/><ellipse cx="285" cy="130" rx="26" ry="40" fill="#b3243a"/>
<ellipse cx="160" cy="235" rx="20" ry="45" fill="#d79a12"/><ellipse cx="340" cy="235" rx="20" ry="45" fill="#d79a12"/>
${T(250,378,'spinal cord cross-section','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(585,150,'dorsal: vibration + position lost','#fde8eb','#b3243a',13)}${PILL(585,215,'lateral: spasticity, upgoing toes','#fff4d6','#7a5400',13)}${PILL(585,280,'glossitis, cognitive slowing','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'neurology can precede anemia: treat early')}</g>
</svg>`});

SC.push({title:'Labs: separating B12 from folate',steps:[
 "Start with the pattern: macrocytosis, macro-ovalocytes, hypersegmented neutrophils, low reticulocytes, high LDH. Then measure serum B12 and folate, remembering that borderline values are common and assays have blind spots.",
 "Metabolites settle arguments. Homocysteine rises in both deficiencies. Methylmalonic acid rises only in B12 deficiency, though kidney failure can raise it too. A low B12 with high methylmalonic acid confirms tissue B12 deficiency.",
 "Beware traps. Serum folate swings with recent meals, so red cell folate better reflects stores. Pregnancy, myeloma and oral contraceptives can lower measured B12 without tissue deficiency, while liver disease and myeloproliferative disorders can raise it and mask deficiency."],
html:()=>TABLE('B12 versus folate deficiency',['Test','B12 deficiency','Folate deficiency'],[
 ['Methylmalonic acid','raised','normal',0],
 ['Homocysteine','raised','raised',0],
 ['Neurologic signs','yes: cord, cognition','no',1],
 ['Stores before deficiency','2–5 years','a few months',1],
 ['Usual mechanism','malabsorption','intake, demand, drugs',2],
 ['Smear','macro-ovalocytes, hypersegmented','macro-ovalocytes, hypersegmented',2]],
 'same smear, different metabolites and neurology')});

SC.push({title:'Non-megaloblastic: alcohol, liver, thyroid',steps:[
 "Now the round macrocytes. Alcohol is the commonest non-megaloblastic cause: direct marrow toxicity plus poor nutrition, so alcohol-related macrocytosis often mixes both mechanisms. The MCV falls within weeks to months of abstinence.",
 "Chronic liver disease enlarges red cells through excess membrane lipid, cholesterol and phospholipid loading the membrane, often with target cells and thrombocytopenia from portal hypertension. The macrocytosis is usually modest.",
 "Hypothyroidism slows marrow turnover and produces a mild macrocytosis, sometimes with a normocytic anemia of chronic disease alongside. Check thyroid function when macrocytosis has no vitamin, drug or alcohol explanation, especially with fatigue, cold intolerance and weight gain."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Round macrocytes: alcohol, liver, thyroid','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Alcohol',['direct marrow toxicity','plus poor nutrition','MCV falls with abstinence'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Liver disease',['membrane lipid excess','target cells','low platelets, portal','hypertension'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Hypothyroidism',['slowed marrow turnover','mild macrocytosis','fatigue, cold intolerance','check thyroid function'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'no hypersegmentation: look beyond the vitamins')}</g>
</svg>`});

SC.push({title:'Drugs, marrow disorders, reticulocytes',steps:[
 "Drugs that interfere with DNA synthesis mimic megaloblastic change: hydroxyurea, zidovudine, methotrexate and other chemotherapy. Here macrocytosis can even signal that the drug is being taken and working, as with hydroxyurea in sickle cell disease.",
 "Primary marrow disorders are the must-not-miss group. Myelodysplastic syndromes produce macrocytosis with dysplastic neutrophils, blasts or other cytopenias, typically in older adults. Aplastic anemia and pure red cell aplasia can also present with large cells.",
 "Finally, reticulocytes are big. A brisk reticulocytosis after hemorrhage or hemolysis raises the MCV because young red cells are larger. Check the reticulocyte count before labeling macrocytosis: high reticulocytes explain big cells without any vitamin problem."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Drugs, marrow disease, and young red cells','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Drugs',['hydroxyurea, zidovudine','methotrexate, chemotherapy','macrocytosis may signal','adherence and effect'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Marrow disorders',['myelodysplastic syndromes','dysplasia, blasts,','other cytopenias','older adults: be alert'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3f5ea','#1f6b3c','Reticulocytosis',['young red cells are large','after bleeding or hemolysis','high reticulocyte count','explains the MCV'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'always read the MCV beside the reticulocyte count')}</g>
</svg>`});

SC.push({title:'Treatment and the folate trap',steps:[
 "Replace what is missing and fix the cause. Folate is given orally; B12 can be intramuscular or high-dose oral, since a small fraction is absorbed by passive diffusion even without intrinsic factor. Pernicious anemia needs lifelong replacement.",
 "The classic trap: giving folate alone to a B12-deficient patient. The anemia improves as folate bypasses the methyl trap, masking the diagnosis, while spinal cord injury marches on and may become irreversible. Check B12 before, or treat both when in doubt.",
 "Expect a reticulocyte surge within about a week. Watch potassium, which falls as new cells consume it, and unmasked iron deficiency as production accelerates. Transfuse cautiously, only for severe symptomatic anemia, since volume overload is a real risk."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Treat the vitamin, fix the cause, avoid the trap','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3f5ea','#1f6b3c','Replacement',['folate orally','B12 injection or high-dose oral','pernicious anemia: lifelong'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','The folate trap',['folate alone fixes anemia','cord injury continues','check B12 first, or treat both'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'reticulocytes surge in a week · watch potassium and iron')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Folate given alone in B12 deficiency risks what?','Masked anemia, progressing cord injury',"Checkpoint two. Pause and answer. First: a B12-deficient patient receives folate alone and the blood count improves. What is the danger? The answer: the anemia is masked while subacute combined degeneration progresses, possibly irreversibly. Always check B12 before folate, or treat both."],
 ['Macrocytosis with dysplasia and other cytopenias?','Myelodysplastic syndrome',"Second: an older adult has macrocytosis, dysplastic neutrophils, thrombocytopenia and normal B12 and folate. What must you consider? The answer: a myelodysplastic syndrome, a primary marrow disorder needing hematology evaluation and usually a marrow biopsy."],
 ['High MCV with a high reticulocyte count suggests?','Young, large reticulocytes after bleeding or hemolysis',"Third: the MCV is high but so is the reticulocyte count, after a gastrointestinal bleed. What explains the big cells? The answer: reticulocytes are larger than mature red cells, so brisk reticulocytosis raises the MCV without any vitamin deficiency."]]));

SC.push({title:'A diagnostic approach',steps:[
 "Put it together in order. Confirm macrocytosis and read the smear: macro-ovalocytes and hypersegmented neutrophils mean megaloblastic until proven otherwise. Check the reticulocyte count to exclude a young-cell artifact and to see marrow output.",
 "Measure B12 and folate, adding methylmalonic acid and homocysteine when values are borderline or suspicion is high. Take the history that matters: diet, alcohol, drugs, gastric or ileal surgery, nitrous oxide, pregnancy, thyroid symptoms.",
 "If vitamins are normal, work the non-megaloblastic list: alcohol, liver, thyroid, drugs, and marrow disorders, especially with other cytopenias or dysplasia. Treat promptly when B12 deficiency is likely; neurology does not wait for perfect paperwork."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Smear first, vitamins second, history always','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','1 · Smear + reticulocytes',['macro-ovalocytes?','hypersegmented neutrophils?','marrow output high or low?'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','2 · Vitamins + metabolites',['B12 and folate','methylmalonic acid','homocysteine if borderline'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','3 · History + beyond',['diet, alcohol, drugs, surgery','nitrous oxide, thyroid','marrow if cytopenias persist'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'likely B12 deficiency with neurology: treat now')}</g>
</svg>`});

SC.push({title:'Summary: macrocytic anemias at a glance',steps:[
 "Line it up. Macrocytosis splits by the smear. Macro-ovalocytes with hypersegmented neutrophils mean megaloblastic: DNA synthesis starved of folate or vitamin B12, ineffective hematopoiesis, low reticulocytes, high LDH.",
 "Folate fails in months from intake, demand, malabsorption or drugs, and spares the nervous system. B12 fails over years, usually from malabsorption, pernicious anemia first, and injures dorsal and lateral spinal columns. Methylmalonic acid separates them.",
 "Round macrocytes point to alcohol, liver disease, hypothyroidism, drugs, marrow disorders or reticulocytosis. Replace the missing vitamin, never let folate mask B12 deficiency, and remember that neurology can precede the blood count."],
html:()=>TABLE('Macrocytic anemias at a glance',['Piece','Key point','Remember'],[
 ['Megaloblastic smear','macro-ovalocytes, hypersegmented','DNA synthesis impaired',0],
 ['Folate deficiency','months: intake, demand, drugs','no neurologic signs',0],
 ['B12 deficiency','years: malabsorption, pernicious','cord injury, glossitis',1],
 ['Metabolites','MMA up only in B12 deficiency','homocysteine up in both',1],
 ['Non-megaloblastic','alcohol, liver, thyroid, drugs','MDS, reticulocytosis',2],
 ['Treatment trap','folate alone masks B12 deficiency','check B12, or treat both',2]],
 'read the smear, then the metabolites, then the history')});

const Q=[
 {q:"Macro-ovalocytes with hypersegmented neutrophils indicate:",o:["Megaloblastic macrocytosis from B12 or folate deficiency","Alcohol-related macrocytosis","Reticulocytosis after hemorrhage"],a:0,w:"That smear pair means impaired DNA synthesis: vitamin B12 or folate deficiency. Alcohol and reticulocytosis give round macrocytes without hypersegmentation."},
 {q:"In megaloblastic anemia, the reticulocyte count is typically:",o:["Low, despite a hypercellular marrow","High, matching the raised LDH","Normal with a normal LDH"],a:0,w:"Ineffective hematopoiesis: precursors die in the marrow, so output and reticulocytes are low while LDH and indirect bilirubin rise from intramedullary destruction."},
 {q:"Methylmalonic acid is elevated in:",o:["Vitamin B12 deficiency only","Folate deficiency only","Both B12 and folate deficiency"],a:0,w:"Methylmalonyl-CoA mutase needs adenosylcobalamin, so methylmalonic acid rises only in B12 deficiency (kidney failure aside). Homocysteine rises in both."},
 {q:"The methyl trap refers to:",o:["Folate stuck as methyl-THF when B12 is lacking, causing functional folate deficiency","Iron trapped in macrophages in chronic disease","B12 trapped by haptocorrin in the stomach"],a:0,w:"Without B12, methionine synthase cannot recycle methyl-tetrahydrofolate to tetrahydrofolate, so DNA synthesis stalls despite folate being present."},
 {q:"Pernicious anemia is caused by:",o:["Autoimmune destruction of parietal cells and intrinsic factor","Dietary B12 deficiency in vegans","Terminal ileum resection"],a:0,w:"Autoimmune gastritis removes acid and intrinsic factor, causing B12 malabsorption, high gastrin, and gastric cancer and neuroendocrine tumor risk. Vegan diet and ileal resection are other B12 causes."},
 {q:"Subacute combined degeneration affects:",o:["Dorsal and lateral columns of the spinal cord","Anterior horn cells only","Peripheral nerves only, sparing the cord"],a:0,w:"B12 deficiency injures dorsal columns (vibration, proprioception) and lateral corticospinal tracts (spasticity, upgoing toes), plus cognition and glossitis."},
 {q:"Folate stores last approximately:",o:["A few months","Two to five years","Ten years"],a:0,w:"Folate deficiency develops within months. B12 liver stores last two to five years, so B12 deficiency after malabsorption begins is slow."},
 {q:"Which is a non-megaloblastic cause of macrocytosis?",o:["Hypothyroidism","Methotrexate","Pernicious anemia"],a:0,w:"Hypothyroidism, alcohol, liver disease, marrow disorders and reticulocytosis give round macrocytes. Methotrexate impairs folate and pernicious anemia lacks B12: both megaloblastic."},
 {q:"Giving folate alone to a B12-deficient patient is dangerous because:",o:["Anemia improves while spinal cord injury progresses","Folate blocks B12 absorption in the ileum","Folate causes hyperkalemia"],a:0,w:"Folate bypasses the methyl trap and fixes the blood count, masking B12 deficiency while subacute combined degeneration advances, possibly irreversibly."},
 {q:"Nitrous oxide causes B12 deficiency by:",o:["Inactivating vitamin B12, even with normal stores","Blocking intrinsic factor production","Destroying terminal ileum receptors"],a:0,w:"Nitrous oxide oxidizes and inactivates cobalamin, and can precipitate megaloblastic anemia and cord injury in people with borderline stores or heavy exposure."}];
const V=[
 {t:"Tingling, unsteady gait, big red cells",s:"A 68-year-old woman reports months of tingling in her hands and feet, unsteadiness in the dark, and a sore tongue. Hemoglobin is 9.8 g/dL, MCV 118 fL, with macro-ovalocytes and hypersegmented neutrophils. Vibration sense is absent at the ankles and Romberg sign is positive. She has Hashimoto thyroiditis.",q:"Most likely diagnosis and confirmatory pattern?",o:["B12 deficiency, likely pernicious anemia; methylmalonic acid and homocysteine both raised","Folate deficiency; methylmalonic acid raised, homocysteine normal","Alcohol-related macrocytosis; round macrocytes","Myelodysplastic syndrome; blasts on smear","Hypothyroidism; normal smear"],a:0,w:["Megaloblastic smear plus dorsal column signs, glossitis and autoimmune thyroid disease point to B12 deficiency from pernicious anemia; both methylmalonic acid and homocysteine rise.","Folate deficiency spares the nervous system and does not raise methylmalonic acid.","Alcohol gives round macrocytes without hypersegmentation and does not explain dorsal column loss.","MDS shows dysplasia and other cytopenias, not hypersegmented neutrophils with cord signs.","Hypothyroidism causes mild round macrocytosis, not this smear or neurology."]},
 {t:"Macrocytosis in pregnancy",s:"A 29-year-old woman at 30 weeks of pregnancy has hemoglobin 9.5 g/dL, MCV 112 fL, macro-ovalocytes and hypersegmented neutrophils. She eats few vegetables, takes no supplements, and has no neurologic symptoms. B12 is normal.",q:"Most likely cause?",o:["Folate deficiency from increased demand and poor intake","Pernicious anemia","Fish tapeworm infestation","Nitrous oxide inactivation of B12","Myelodysplastic syndrome"],a:0,w:["Pregnancy raises folate demand, stores last only months, and poor intake completes the picture: megaloblastic anemia without neurology and with normal B12.","Pernicious anemia causes B12 deficiency with possible cord signs; B12 here is normal.","Diphyllobothrium latum competes for B12, which is normal here.","No nitrous oxide exposure, and B12 is normal.","MDS is a marrow disorder of older adults with dysplasia, not this setting."]},
 {t:"Big cells after a bleed",s:"A 55-year-old man recovering from a bleeding duodenal ulcer has hemoglobin rising from 7.9 to 9.6 g/dL, MCV 108 fL, reticulocyte count 8%, and a smear with polychromasia but no hypersegmented neutrophils. B12 and folate are normal.",q:"What explains the macrocytosis?",o:["Reticulocytosis: young red cells are larger","Folate deficiency","Pernicious anemia","Hypothyroidism","Hydroxyurea effect"],a:0,w:["A brisk reticulocyte response to blood loss raises the MCV because reticulocytes are larger than mature red cells; no hypersegmentation and normal vitamins fit.","Folate deficiency would show hypersegmented neutrophils and low reticulocytes.","B12 deficiency likewise gives a megaloblastic smear with low reticulocyte output.","Hypothyroidism gives mild round macrocytosis, not polychromasia with 8% reticulocytes.","He is not taking hydroxyurea, and that drug suppresses rather than raises reticulocytes."]},
 {t:"Macrocytosis with falling platelets",s:"A 76-year-old man has hemoglobin 10.1 g/dL, MCV 114 fL, platelets 82,000, and neutrophils with hypolobated nuclei and hypogranular cytoplasm. B12, folate, thyroid function and liver tests are normal, and he drinks no alcohol.",q:"Most concerning diagnosis?",o:["Myelodysplastic syndrome","Folate deficiency","Alcohol-related macrocytosis","Pernicious anemia","Reticulocytosis"],a:0,w:["Macrocytosis with another cytopenia and dysplastic, hypolobated neutrophils in an older adult with normal vitamins is a myelodysplastic syndrome until proven otherwise; marrow examination is needed.","Folate deficiency gives hypersegmented, not hypolobated, neutrophils.","He drinks no alcohol, and alcohol does not cause dysplastic neutrophils.","Pernicious anemia would lower B12 and hypersegment neutrophils.","Reticulocytosis raises MCV with polychromasia, not dysplasia and thrombocytopenia."]}];
ANIM.lesson({slug:"macrocytic-anemias",audio:1,les:["p-anemia1"],title:"Macrocytic anemias: B12, folate and beyond",crumb:"Pathology · Blood and lymph nodes",
 lede:"Why red cells get big, and how the smear, metabolites and history separate megaloblastic B12 and folate deficiency — including pernicious anemia and subacute combined degeneration — from alcohol, liver disease, hypothyroidism, drugs, marrow disorders and reticulocytosis.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Definition</td><td>MCV above 100 fL; first fork is megaloblastic versus non-megaloblastic</td></tr>
<tr><td>Megaloblastic smear</td><td>Macro-ovalocytes + hypersegmented neutrophils (5+ lobes) = impaired DNA synthesis: B12 or folate deficiency</td></tr>
<tr><td>Mechanism</td><td>Nuclear-cytoplasmic asynchrony; ineffective hematopoiesis: hypercellular marrow, low reticulocytes, pancytopenia, high LDH and indirect bilirubin</td></tr>
<tr><td>Pathways</td><td>Folate (tetrahydrofolate) supplies thymidine for DNA; B12 recycles methyl-THF via methionine synthase (methyl trap when absent) and powers methylmalonyl-CoA mutase</td></tr>
<tr><td>Folate deficiency</td><td>Stores last months; poor intake/alcohol, pregnancy and other demand, celiac/jejunal malabsorption, methotrexate and related drugs; glossitis, diarrhea, no neurology</td></tr>
<tr><td>B12 journey</td><td>Food protein → acid/pepsin release → haptocorrin → pancreatic handoff → intrinsic factor → terminal ileum cubilin → transcobalamin; liver stores 2–5 years</td></tr>
<tr><td>B12 deficiency</td><td>Usually malabsorption: pernicious anemia, gastrectomy/bypass, Crohn disease or ileal resection, pancreatic insufficiency; also vegan diet, metformin/acid suppression, fish tapeworm, nitrous oxide inactivation</td></tr>
<tr><td>Pernicious anemia</td><td>Autoimmune parietal cell/intrinsic factor loss; achlorhydria, high gastrin, ECL hyperplasia, gastric adenocarcinoma and neuroendocrine tumor risk; clusters with Hashimoto, type 1 diabetes, vitiligo</td></tr>
<tr><td>Neurology</td><td>Subacute combined degeneration: dorsal columns (vibration/position, sensory ataxia) + lateral corticospinal tracts (spasticity, upgoing toes); glossitis, cognitive slowing; can precede anemia</td></tr>
<tr><td>Labs</td><td>Homocysteine raised in both; methylmalonic acid raised only in B12 deficiency; serum folate swings with meals (red cell folate reflects stores); B12 assay traps in pregnancy, myeloma, liver disease</td></tr>
<tr><td>Non-megaloblastic</td><td>Round macrocytes, no hypersegmentation: alcohol, liver disease (membrane lipid, target cells), hypothyroidism, hydroxyurea/zidovudine/chemotherapy, myelodysplastic syndromes and other marrow disorders, reticulocytosis</td></tr>
<tr><td>Treatment</td><td>Replace the vitamin (folate oral; B12 injection or high-dose oral; lifelong in pernicious anemia) and fix the cause; reticulocyte surge in about a week, watch potassium and unmasked iron deficiency; transfuse only if severe and symptomatic</td></tr>
<tr><td>The trap</td><td>Folate alone in B12 deficiency fixes the anemia while cord injury progresses: check B12 first, or treat both when in doubt</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Read the smear first:</b> macro-ovalocytes + hypersegmented neutrophils = megaloblastic; round macrocytes without hypersegmentation = alcohol, liver, thyroid, drugs, marrow, reticulocytes.</div>
<div class="pearl"><b>Separate the vitamins:</b> methylmalonic acid rises only in B12 deficiency, homocysteine in both; neurology means B12 until proven otherwise, and it can precede anemia.</div>
<div class="pearl"><b>Never mask B12:</b> folate alone repairs the blood count while the cord keeps degenerating — check B12 before folate, or give both.</div></div>`,quiz:Q,cases:V});
