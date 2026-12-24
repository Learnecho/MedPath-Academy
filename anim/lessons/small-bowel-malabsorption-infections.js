/* Animated lesson: Small bowel malabsorption, infections and obstruction (MedPath Pathology, gastrointestinal). Original content. */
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
const VILLUS=(x,y,c='#e0657a')=>`<g transform="translate(${x} ${y})"><path d="M-110 90 Q-100 -30 -70 -70 Q-55 -95 -40 -70 Q-25 -30 -30 90 Q0 -40 18 -78 Q32 -102 46 -74 Q60 -30 55 90 Q85 -20 105 -55 Q120 -78 128 -48 Q132 10 125 90 Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><circle cx="20" cy="-20" r="14" fill="${c}" opacity=".9"/><circle cx="-52" cy="25" r="11" fill="${c}" opacity=".65"/><circle cx="88" cy="35" r="11" fill="${c}" opacity=".65"/></g>`;

SC.push({title:'The absorption map: site decides the deficit',steps:[
 "Digestion turns food into absorbable units in stages: salivary and pancreatic amylase split starch, pepsin and pancreatic proteases split protein, and bile salts plus pancreatic lipase emulsify and split fat. The small bowel then absorbs across an enormous folded surface of plicae, villi and microvilli. Lose surface, enzymes or bile, and malabsorption follows.",
 "Sites specialize. Iron and calcium are absorbed mainly in the duodenum, folate in the proximal jejunum, and most carbohydrate, amino acids and fat across the jejunum. The terminal ileum alone reclaims bile acids and the vitamin B twelve intrinsic factor complex, so ileal disease causes B twelve deficiency and bile acid diarrhea.",
 "Malabsorption therefore announces itself by what is missing: bulky greasy steatorrhea from fat loss, weight loss, iron or folate anemia, B twelve deficiency with neurologic signs, calcium and vitamin D loss with bone disease, and vitamin K loss with easy bruising. Always ask which step failed: digestion, mucosal surface, transport, or lymphatic drainage."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Digestion first, then a vast absorptive surface','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Luminal digestion',['amylase splits starch','proteases split protein','bile salts emulsify fat','pancreatic lipase splits fat'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Site map',['duodenum: iron, calcium','jejunum: folate, most food','terminal ileum: B12','and bile acid reclaim'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','What is missing',['steatorrhea, weight loss','anemia, bone disease','bruising: vitamin K','B12: neurologic signs'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'name the failed step and the missing nutrient')}</g>
</svg>`});

SC.push({title:'Celiac disease: gluten, HLA, villous atrophy',steps:[
 "Celiac disease is an immune reaction to gluten, the protein in wheat, barley and rye, in genetically susceptible people carrying H L A D Q 2 or D Q 8. Tissue transglutaminase deamidates gliadin peptides, making them more immunogenic, and the resulting T cell response injures the proximal small bowel mucosa. Removing gluten removes the trigger.",
 "Biopsy shows the classic triad: villous atrophy with flattened villi, crypt hyperplasia as the bowel tries to regenerate, and increased intraepithelial lymphocytes. Damage is worst proximally, so iron and folate deficiency dominate early, with diarrhea, bloating, steatorrhea, weight loss and, in children, growth failure. Serology shows anti tissue transglutaminase I g A antibodies, with total I g A checked because I g A deficiency both accompanies celiac disease and hides the test.",
 "Outside the gut, dermatitis herpetiformis gives intensely itchy grouped blisters on elbows, knees and buttocks from I g A deposits in skin. Long-standing untreated disease raises the risk of enteropathy associated T cell lymphoma, E A T L, a feared complication suggested by refractory symptoms despite a strict gluten free diet. A gluten free diet heals mucosa and skin, slowly."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Celiac: gluten meets HLA-DQ2 or DQ8','t-h2','data-s="0"')}
<g data-s="0">${VILLUS(205,215)}${T(205,345,'flattened villi, deep crypts','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'anti-tTG IgA; check total IgA','#fff4d6','#7a5400',13)}${PILL(565,205,'iron, folate deficiency first','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'dermatitis herpetiformis; EATL risk','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'gluten free diet heals bowel and skin')}</g>
</svg>`});

SC.push({title:'Tropical sprue, Whipple disease, lactose intolerance',steps:[
 "Tropical sprue mimics celiac disease with villous atrophy and malabsorption, but it follows residence in or travel to tropical regions and is thought to involve an infectious trigger and folate and B twelve deficiency. Unlike celiac disease it affects the whole small bowel, including ileum, so B twelve deficiency is prominent. It responds to folate and prolonged antibiotics such as tetracycline, not to gluten withdrawal.",
 "Whipple disease is a rare systemic infection by Tropheryma whipplei, classically in middle aged men: malabsorption and diarrhea with migratory arthralgias, lymphadenopathy, skin hyperpigmentation, and later neurologic and cardiac involvement. Macrophages stuffed with P A S positive, diastase resistant granules pack the lamina propria and block lymphatic drainage. It is curable with prolonged antibiotics, so missing it is costly.",
 "Lactose intolerance is simpler: brush border lactase is deficient, most often from the normal adult decline in lactase expression, so undigested lactose stays in the lumen. It draws water osmotically and is fermented by colonic bacteria, causing bloating, gas and watery diarrhea after dairy. The mucosa is normal, there is no steatorrhea or deficiency, and symptoms track the lactose dose."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three mimics, three different mechanisms','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Tropical sprue',['tropics, whole bowel','folate and B12 low','villous atrophy','folate + tetracycline'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Whipple disease',['Tropheryma whipplei','arthralgia, nodes, skin','PAS+ macrophages','prolonged antibiotics'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Lactose intolerance',['brush border lactase low','osmotic water, gas','normal mucosa','dose-tracked symptoms'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'sprue treats with antibiotics, not gluten withdrawal')}</g>
</svg>`});

SC.push({title:'Pancreas, bile, bacteria, short bowel, fat transport',steps:[
 "Pancreatic insufficiency starves digestion at the enzyme step: chronic pancreatitis and cystic fibrosis destroy acinar tissue, lipase falls first in effect, and fat passes undigested as greasy, foul, difficult to flush steatorrhea with fat soluble vitamin deficiency. In cystic fibrosis, thick secretions also obstruct ducts from birth. Enzyme replacement with meals is the treatment.",
 "Bile acid problems cut both ways. Too little bile reaching the lumen, from obstruction or ileal loss, breaks micelle formation and fat absorption; too much bile acid spilling into the colon after ileal resection or dysfunction secretes water and causes bile acid diarrhea. Small intestinal bacterial overgrowth, S I B O, adds bloating and deconjugates bile salts, worsening fat malabsorption, while bacteria consume B twelve yet produce folate, a useful clue.",
 "Short bowel syndrome follows extensive resection: too little surface remains, transit is fast, and fluids, electrolytes and nutrients are lost, sometimes requiring parenteral nutrition while the remnant adapts. Finally, abetalipoproteinemia is the rare transport failure: no apolipoprotein B, so chylomicrons cannot leave enterocytes, fat accumulates in them, and acanthocytes, ataxia and retinitis appear."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Enzymes, bile, bacteria, length, transport','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pancreatic failure',['chronic pancreatitis, CF','lipase loss: steatorrhea','fat-soluble vitamins low','enzyme replacement'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bile and SIBO',['no micelles: fat loss','colon bile: secretory','SIBO: B12 low, folate up','bloating, deconjugation'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Short bowel; no apoB',['resection: surface lost','fluid, nutrient losses','abetalipoproteinemia:','acanthocytes, ataxia'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'greasy stool asks: enzyme, bile, or surface?')}</g>
</svg>`});

SC.push({title:'Diarrhea patterns: secretory versus invasive',steps:[
 "Sort infectious diarrhea by mechanism. Secretory, noninflammatory diarrhea is toxin driven: enterocytes pour out water and electrolytes, stool is watery and voluminous, there is no blood and little fever, and it continues even when fasting. Cholera and enterotoxigenic E coli are the prototypes, and rehydration is the lifesaving treatment.",
 "Cholera toxin permanently switches on adenylate cyclase through G s, raising cyclic A M P and opening chloride channels; water follows salt into the lumen, producing profuse rice water stools and rapid dehydration. Enterotoxigenic E coli, E T E C, the classic travelers diarrhea, uses heat labile toxin like cholera toxin and heat stable toxin raising cyclic G M P. Both are watery, not bloody.",
 "Invasive, inflammatory diarrhea is the opposite pattern: organisms invade mucosa or produce cytotoxins, causing fever, cramps, tenesmus, and stool with blood, mucus and white cells. Shigella, Campylobacter, invasive Salmonella and Entamoeba live here. The pattern, watery versus bloody, plus fever and exposures, narrows the organism before any culture returns."],
html:()=>TABLE('Watery secretory versus bloody invasive',['Pattern','Mechanism','Prototypes'],[
 ['Secretory, watery','toxin raises cAMP or cGMP','cholera, ETEC',0],
 ['Rice-water stool','chloride and water pour out','cholera: rehydrate',0],
 ['Travelers diarrhea','heat-labile + heat-stable toxin','ETEC',1],
 ['Invasive, bloody','mucosal invasion, cytotoxin','Shigella, Campylobacter',1],
 ['Fever, tenesmus','inflammation, WBC in stool','invasive Salmonella',2],
 ['Amebic dysentery','tissue invasion, ulcers','Entamoeba histolytica',2]],
 'watery rehydrates; bloody invades')});

SC.push(CHECK(1,[
 ['Villous atrophy, anti-tTG IgA, itchy blisters?','Celiac disease, dermatitis herpetiformis',"Checkpoint one: pause and answer. First, villous atrophy with crypt hyperplasia, positive anti tissue transglutaminase I g A, and intensely itchy grouped blisters on the elbows: what is the diagnosis? The answer: celiac disease with dermatitis herpetiformis, in an H L A D Q 2 or D Q 8 carrier reacting to gluten."],
 ['PAS-positive macrophages, arthralgia, malabsorption?','Whipple disease',"Second: malabsorption with migratory arthralgias, lymphadenopathy and P A S positive macrophages packing the lamina propria. Diagnosis? The answer: Whipple disease, infection by Tropheryma whipplei, curable with prolonged antibiotics."],
 ['Profuse rice-water stool, no blood or fever?','Cholera, secretory diarrhea',"Third: profuse rice water stools without blood or fever, with rapid dehydration. Mechanism and organism? The answer: secretory diarrhea from cholera toxin raising cyclic A M P; rehydration is the lifesaving treatment."]]));

SC.push({title:'EHEC and HUS; Shigella and Campylobacter',steps:[
 "Enterohemorrhagic E coli, E H E C, classically O157 H7 from undercooked beef and unpasteurized products, produces Shiga like toxin that injures endothelium. It causes crampy bloody diarrhea, often without fever, and can progress to hemolytic uremic syndrome: microangiopathic hemolytic anemia with schistocytes, thrombocytopenia and acute kidney injury, especially in children.",
 "Here is the trap: antibiotics and antimotility agents increase toxin release and raise the risk of hemolytic uremic syndrome in E H E C infection, so they are avoided; treatment is supportive with careful hydration. The same toxin logic explains Shigella dysenteriae, whose Shiga toxin can also cause the syndrome.",
 "Shigella itself is the invasive prototype: very low infectious dose, person to person spread, fever, tenesmus and small volume bloody mucoid stools with many white cells, from colonic invasion and ulceration. Campylobacter jejuni, from poultry, causes fever and bloody diarrhea and is followed in a minority by Guillain Barre syndrome from molecular mimicry, and by reactive arthritis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bloody diarrhea: toxin, invasion, aftermath','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','EHEC O157:H7',['undercooked beef','Shiga-like toxin','bloody, often afebrile','HUS: anemia, low platelets'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Avoid antibiotics',['in EHEC: more toxin','higher HUS risk','no antimotility agents','supportive hydration'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Shigella; Campylobacter',['low dose, tenesmus','small-volume bloody stool','poultry: Campylobacter','then Guillain-Barre risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'EHEC plus antibiotics can trigger HUS: avoid')}</g>
</svg>`});

SC.push({title:'Salmonella, typhoid fever, Yersinia',steps:[
 "Non-typhoidal Salmonella, from poultry, eggs and reptiles, invades ileum and colon and causes fever with inflammatory diarrhea that is usually self limited; antibiotics are reserved for severe disease or vulnerable hosts because they can prolong carriage. Bloodstream invasion threatens infants, older adults and the immunocompromised.",
 "Salmonella Typhi is different: typhoid fever is a systemic illness from contaminated water and food, with sustained fever, headache, abdominal pain, constipation or diarrhea, rose spots, relative bradycardia, and ileal Peyer patch ulceration that can perforate or bleed in later weeks. Chronic carriers harbor it in the gallbladder. It needs antibiotics and public health follow up.",
 "Yersinia enterocolitica, from pork and unpasteurized milk, invades terminal ileum and mesenteric nodes, mimicking appendicitis with right lower quadrant pain, fever and diarrhea, pseudoappendicitis. It is also linked to reactive arthritis and erythema nodosum, and thrives in iron overload states. Right sided pain plus diarrhea should raise Yersinia and Crohn disease alongside appendicitis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Salmonella spectrum and the appendicitis mimic','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Salmonella enteritis',['poultry, eggs, reptiles','fever, inflammatory stool','usually self-limited','antibiotics prolong carriage'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Typhoid fever',['S. Typhi, water and food','sustained fever, rose spots','Peyer patch ulceration','gallbladder carriers'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Yersinia',['pork, unpasteurized milk','terminal ileum, nodes','pseudoappendicitis','reactive arthritis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'typhoid is systemic; Yersinia mimics appendix')}</g>
</svg>`});

SC.push({title:'C. difficile; norovirus and rotavirus',steps:[
 "Clostridioides difficile strikes after antibiotics disturb colonic flora, classically clindamycin, cephalosporins and fluoroquinolones, and in hospitals and older adults. Its toxins A and B glucosylate Rho proteins, destroying the cytoskeleton and tight junctions of colonic epithelium. The result ranges from watery diarrhea to fulminant colitis with toxic megacolon.",
 "The signature lesion is the pseudomembrane: raised yellow white plaques of fibrin, mucus and inflammatory debris on an inflamed colon, volcano lesions on histology. Diagnosis rests on stool toxin or P C R testing in a patient with compatible diarrhea, and treatment is oral vancomycin or fidaxomicin, stopping the offending antibiotic, and strict spore precautions, since alcohol gel does not kill spores.",
 "Viruses cause much watery diarrhea. Norovirus is the outbreak champion of cruise ships, schools and care homes: sudden vomiting and watery diarrhea, very low infectious dose, brief illness, no blood. Rotavirus historically caused severe dehydrating diarrhea in infants and young children, with villous injury in the proximal small bowel; vaccination has greatly reduced its burden where used."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Antibiotics open the door; viruses spread fast','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','C. difficile',['after antibiotics','toxins A and B, Rho','pseudomembranes','toxic megacolon risk'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Treat and contain',['oral vancomycin','or fidaxomicin','stop culprit antibiotic','spores resist alcohol gel'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Norovirus; rotavirus',['outbreaks, vomiting','low infectious dose','rotavirus: infants','vaccine prevents severity'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'pseudomembranes after antibiotics: C. difficile')}</g>
</svg>`});

SC.push({title:'Protozoa: Giardia, Cryptosporidium, ameba',steps:[
 "Giardia lamblia, from contaminated water including mountain streams and daycare spread, attaches to duodenal and jejunal mucosa with a suction disc without invading. It causes bloating, flatulence, greasy malabsorptive stools and lactose intolerance, without blood or much fever. Trophozoites look like falling leaves; cysts pass in stool, and I g A deficiency predisposes.",
 "Cryptosporidium causes watery diarrhea from oocysts in water supplies; in healthy hosts it is self limited, but in advanced H I V and other T cell deficiency it becomes profuse, chronic and wasting. Acid fast staining shows oocysts, and restoring immunity is the decisive treatment. Cystoisospora and microsporidia behave similarly in immunodeficiency.",
 "Entamoeba histolytica is the invasive protozoan: flask shaped colonic ulcers, bloody dysentery with relatively few white cells because the amebae kill them, and spread through the portal vein to form a liver abscess, classically right lobe, with anchovy paste contents. Trophozoites may contain ingested red blood cells. Metronidazole treats tissue disease, followed by a luminal agent to clear cysts."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Attach, flood, or invade: three protozoa','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Giardia lamblia',['streams, daycare water','suction disc, no invasion','greasy stools, bloating','IgA deficiency predisposes'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Cryptosporidium',['waterborne oocysts','acid-fast stain','severe in T-cell loss','restore immunity'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Entamoeba histolytica',['flask-shaped ulcers','bloody dysentery','right-lobe liver abscess','metronidazole + luminal'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'Giardia greases, Crypto floods, ameba invades')}</g>
</svg>`});

SC.push({title:'Helminths: key associations',steps:[
 "Roundworms give classic pairings. Ascaris lumbricoides, the giant intestinal roundworm, can obstruct bowel in heavy burdens and its larvae migrate through lung causing eosinophilic pneumonitis. Enterobius vermicularis, pinworm, causes nocturnal perianal itching in children, diagnosed by the tape test. Trichuris, whipworm, in heavy infection causes dysentery and rectal prolapse.",
 "Hookworms, Necator and Ancylostoma, enter through skin, often bare feet on soil, migrate through lung, then attach in small bowel and drink blood, causing iron deficiency anemia. Strongyloides can autoinfect for decades and, under immunosuppression, hyperinfect fatally with larvae disseminating and carrying gut bacteria into blood.",
 "Tapeworms and flukes complete the map: Taenia solium from pork can cause neurocysticercosis when eggs, not pork, are ingested; Diphyllobothrium from raw fish consumes B twelve; Schistosoma mansoni eggs drive portal fibrosis; and Fasciola and Clonorchis inhabit bile ducts, the latter linked to cholangiocarcinoma. Eosinophilia is the helminth clue in blood."],
html:()=>TABLE('Helminths by association',['Worm','Route / site','Signature'],[
 ['Ascaris','eggs; lung then bowel','obstruction, Loeffler lung',0],
 ['Enterobius (pinworm)','perianal eggs, children','night itching, tape test',0],
 ['Hookworm','skin, bare feet on soil','iron deficiency anemia',1],
 ['Strongyloides','autoinfection','hyperinfection if suppressed',1],
 ['Taenia solium eggs','fecal-oral eggs','neurocysticercosis',2],
 ['Diphyllobothrium','raw fish','vitamin B12 deficiency',2]],
 'eosinophilia is the helminth clue')});

SC.push(CHECK(2,[
 ['Bloody diarrhea, then anemia, low platelets, renal failure?','EHEC with hemolytic uremic syndrome',"Checkpoint two: pause and answer. First, bloody diarrhea after undercooked beef, followed by anemia with schistocytes, thrombocytopenia and kidney injury: what is the diagnosis? The answer: enterohemorrhagic E coli with hemolytic uremic syndrome from Shiga like toxin, and antibiotics are avoided because they raise that risk."],
 ['Pseudomembranes after clindamycin?','Clostridioides difficile colitis',"Second: watery diarrhea after clindamycin, with yellow white pseudomembranes on colonoscopy. Diagnosis? The answer: Clostridioides difficile colitis from toxins A and B, treated with oral vancomycin or fidaxomicin."],
 ['Greasy stools after stream water, no blood?','Giardia lamblia',"Third: bloating and greasy malabsorptive stools after drinking stream water, without blood or fever. Organism? The answer: Giardia lamblia, which attaches to proximal bowel without invading."]]));

SC.push({title:'Obstruction: causes and the strangulation question',steps:[
 "Small bowel obstruction means the lumen is blocked and contents cannot pass: colicky central abdominal pain, vomiting, distension, and absolute constipation with no flatus. Proximal obstruction vomits early and distends little; distal obstruction distends greatly and vomits late, sometimes feculently. Plain imaging shows dilated loops with air fluid levels and collapsed bowel beyond.",
 "In adults with prior surgery, adhesions are the commonest cause, followed by hernias and malignancy; strictures from Crohn disease, radiation or ischemia, gallstone ileus, bezoars and intussusception complete the list. In a virgin abdomen, think hernia, tumor or inflammation first. The history of previous operations is therefore a diagnostic test in itself.",
 "The urgent question is strangulation: is the blood supply cut off? Continuous pain out of proportion, tenderness with peritonism, fever, tachycardia, rising lactate and leukocytosis warn of ischemic, dying bowel that will perforate. Simple obstruction may settle with nasogastric decompression and fluids; strangulated obstruction needs urgent surgery."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Blocked lumen, and is the bowel dying?','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Obstruction picture',['colicky central pain','vomiting, distension','no stool, no flatus','dilated loops, air-fluid'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Common causes',['adhesions after surgery','hernias, malignancy','Crohn or other strictures','gallstone ileus, bezoar'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Strangulation signs',['continuous severe pain','peritonism, fever','tachycardia, lactate up','urgent surgery'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'simple may decompress; strangulated must operate')}</g>
</svg>`});

SC.push({title:'Volvulus, intussusception, hernia strangulation',steps:[
 "Volvulus is bowel twisting on its mesentery, closing both lumen and blood vessels at once, so ischemia comes fast. Sigmoid volvulus in older, constipated adults gives a huge coffee bean loop on imaging and may be untwisted endoscopically if bowel is viable; cecal volvulus usually needs surgery. Midgut volvulus in a newborn with bilious vomiting is a surgical emergency from malrotation.",
 "Intussusception is one segment telescoping into the next, dragged by peristalsis. In infants, often after a viral illness with hypertrophied Peyer patches as lead point, it causes episodic colicky pain with legs drawn up, vomiting, a sausage shaped mass, and currant jelly stools of blood and mucus. Air or contrast enema can reduce it; in adults, suspect a tumor lead point.",
 "Hernias obstruct when bowel is trapped in the sac, incarceration, and strangulate when the tight neck cuts off blood flow. Groin hernias are commonest, femoral hernias strangulate most readily, and a tender, irreducible, red hernia with obstruction signs is strangulated until proven otherwise. Do not force it back; it needs urgent surgical assessment."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Twist, telescope, trap: mechanical emergencies','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Volvulus',['twist on mesentery','lumen + vessels closed','sigmoid: coffee bean','newborn midgut: emergency'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Intussusception',['telescoping segment','infant colic, legs up','currant jelly stool','adult: tumor lead point'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Hernia strangulation',['incarcerated: trapped','strangulated: no blood','femoral: highest risk','tender, red, irreducible'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'twist and trap kill bowel by ischemia')}</g>
</svg>`});

SC.push({title:'Meckel diverticulum and developmental anchors',steps:[
 "Meckel diverticulum is the commonest congenital gut anomaly, a remnant of the vitelline duct on the antimesenteric ileum, remembered by the rule of twos: about two percent of people, two feet from the ileocecal valve, two inches long, often presenting before age two. It may contain ectopic gastric or pancreatic tissue.",
 "Ectopic gastric mucosa secretes acid and ulcerates adjacent ileum, causing painless rectal bleeding in a child, the classic presentation. Meckel diverticulum can also inflame like appendicitis, obstruct by intussusception or volvulus around a band, or perforate. A technetium scan finds ectopic gastric mucosa when bleeding is unexplained.",
 "Three developmental anchors complete the bowel. Hirschsprung disease lacks ganglion cells in distal colon from failed neural crest migration, causing neonatal failure to pass meconium and megacolon above the aganglionic segment. Pyloric stenosis gives projectile nonbilious vomiting at a few weeks with a palpable olive and hypochloremic alkalosis. Duodenal atresia, linked to Down syndrome, gives bilious vomiting with a double bubble on imaging."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Congenital remnants and missing pieces','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Meckel diverticulum',['vitelline duct remnant','rule of twos','ectopic gastric mucosa','painless bleeding, child'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Meckel complications',['ulcer bleeding','diverticulitis','obstruction, volvulus','technetium scan finds it'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Developmental anchors',['Hirschsprung: no ganglia','pyloric: projectile vomit','duodenal atresia:','double bubble, Down link'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'Meckel bleeds painlessly in a young child')}</g>
</svg>`});

SC.push({title:'Summary: malabsorption, infection, obstruction',steps:[
 "For malabsorption, name the failed step. Celiac disease: gluten, H L A D Q 2 or 8, anti tissue transglutaminase, villous atrophy, dermatitis herpetiformis, E A T L risk. Tropical sprue and Whipple disease mimic it but answer to antibiotics; lactose intolerance is brush border and dose tracked. Pancreatic insufficiency and cystic fibrosis lose lipase, bile problems break micelles or flood the colon, S I B O lowers B twelve, short bowel loses surface, and abetalipoproteinemia cannot export fat.",
 "For diarrhea, split watery secretory from bloody invasive. Cholera and E T E C secrete, norovirus and rotavirus flood, Giardia greases and Cryptosporidium wastes the immunodeficient. E H E C bleeds and causes hemolytic uremic syndrome, and antibiotics are avoided; Shigella, Campylobacter, Salmonella, typhoid and Yersinia invade in their own patterns; C difficile follows antibiotics with pseudomembranes; ameba invades to liver; helminths pair with anemia, itching, cysts and eosinophilia.",
 "For obstruction, adhesions, hernias and tumors block, and strangulation decides urgency. Volvulus twists, intussusception telescopes with currant jelly stools, femoral hernias strangulate, and Meckel diverticulum bleeds painlessly from ectopic gastric mucosa. Hirschsprung lacks ganglia, pyloric stenosis vomits projectiles without bile, and duodenal atresia shows a double bubble. Mechanism first, organism and anatomy second."],
html:()=>TABLE('Small bowel at a glance',['Problem','Mechanism','Signature'],[
 ['Celiac disease','gluten, HLA-DQ2/8, anti-tTG','villous atrophy, DH, EATL',0],
 ['Pancreas / bile / SIBO','lipase, micelles, bacteria','steatorrhea, B12 low',0],
 ['Cholera / ETEC','toxin, cAMP or cGMP','rice-water, rehydrate',1],
 ['EHEC / C. difficile','Shiga-like toxin / toxins A,B','HUS, avoid Abx / membranes',1],
 ['Giardia / ameba / worms','attach / invade / migrate','greasy / liver abscess',2],
 ['Obstruction / Meckel','adhesions, twist, telescope','strangulation / painless bleed',2]],
 'mechanism first, then organism and anatomy')});

const Q=[
 {
  "q": "Villous atrophy, crypt hyperplasia, increased intraepithelial lymphocytes and anti-tTG IgA indicate:",
  "o": [
   "Celiac disease",
   "Tropical sprue",
   "Whipple disease",
   "Lactose intolerance",
   "Abetalipoproteinemia"
  ],
  "a": 0,
  "e": "Celiac disease is the gluten-driven, HLA-DQ2/8-associated enteropathy with that biopsy triad and anti-tissue transglutaminase IgA; dermatitis herpetiformis and EATL are its skin and lymphoma associations.",
  "w": "Celiac disease is the gluten-driven, HLA-DQ2/8-associated enteropathy with that biopsy triad and anti-tissue transglutaminase IgA; dermatitis herpetiformis and EATL are its skin and lymphoma associations."
 },
 {
  "q": "Malabsorption with migratory arthralgias, lymphadenopathy, hyperpigmentation and PAS-positive macrophages indicates:",
  "o": [
   "Whipple disease",
   "Celiac disease",
   "Tropical sprue",
   "Giardiasis",
   "Pancreatic insufficiency"
  ],
  "a": 0,
  "e": "Whipple disease, from Tropheryma whipplei, packs lamina propria macrophages with PAS-positive granules and causes systemic features; prolonged antibiotics cure it.",
  "w": "Whipple disease, from Tropheryma whipplei, packs lamina propria macrophages with PAS-positive granules and causes systemic features; prolonged antibiotics cure it."
 },
 {
  "q": "In cystic fibrosis and chronic pancreatitis, greasy foul steatorrhea mainly reflects loss of:",
  "o": [
   "Pancreatic lipase",
   "Brush border lactase",
   "Bile acid reabsorption in ileum",
   "Apolipoprotein B",
   "Intrinsic factor"
  ],
  "a": 0,
  "e": "Pancreatic insufficiency loses lipase first in effect, so fat passes undigested; enzyme replacement with meals treats it. Lactase loss causes osmotic diarrhea, apoB loss is abetalipoproteinemia.",
  "w": "Pancreatic insufficiency loses lipase first in effect, so fat passes undigested; enzyme replacement with meals treats it. Lactase loss causes osmotic diarrhea, apoB loss is abetalipoproteinemia."
 },
 {
  "q": "Profuse rice-water stools without blood or fever, from toxin raising cAMP, indicate:",
  "o": [
   "Cholera",
   "Shigellosis",
   "Campylobacter enteritis",
   "Amebic dysentery",
   "C. difficile colitis"
  ],
  "a": 0,
  "e": "Cholera toxin locks Gs on, raising cAMP and chloride secretion, producing secretory rice-water diarrhea; rehydration is lifesaving. The others are invasive or toxin-mediated colitis with inflammation.",
  "w": "Cholera toxin locks Gs on, raising cAMP and chloride secretion, producing secretory rice-water diarrhea; rehydration is lifesaving. The others are invasive or toxin-mediated colitis with inflammation."
 },
 {
  "q": "In EHEC O157:H7 bloody diarrhea, antibiotics should be avoided because they:",
  "o": [
   "Increase Shiga-like toxin release and HUS risk",
   "Cause pseudomembranous colitis in all patients",
   "Prolong Salmonella carriage",
   "Trigger Guillain-Barre syndrome",
   "Prevent rehydration"
  ],
  "a": 0,
  "e": "Antibiotics and antimotility agents in EHEC increase toxin release and hemolytic uremic syndrome risk; treatment is supportive hydration.",
  "w": "Antibiotics and antimotility agents in EHEC increase toxin release and hemolytic uremic syndrome risk; treatment is supportive hydration."
 },
 {
  "q": "Fever, tenesmus and small-volume bloody mucoid stools after a very low infectious dose exposure indicate:",
  "o": [
   "Shigella",
   "ETEC",
   "Norovirus",
   "Giardia lamblia",
   "Rotavirus"
  ],
  "a": 0,
  "e": "Shigella invades colon with a tiny inoculum, causing dysentery with tenesmus. ETEC, norovirus, Giardia and rotavirus cause watery, non-bloody diarrhea.",
  "w": "Shigella invades colon with a tiny inoculum, causing dysentery with tenesmus. ETEC, norovirus, Giardia and rotavirus cause watery, non-bloody diarrhea."
 },
 {
  "q": "Sustained fever, rose spots, relative bradycardia and Peyer patch ulceration indicate:",
  "o": [
   "Typhoid fever from Salmonella Typhi",
   "Yersinia pseudoappendicitis",
   "Campylobacter enteritis",
   "Cholera",
   "Enterobius infection"
  ],
  "a": 0,
  "e": "Typhoid is systemic Salmonella Typhi infection with rose spots and ileal Peyer patch ulceration that can bleed or perforate; gallbladder carriers sustain spread.",
  "w": "Typhoid is systemic Salmonella Typhi infection with rose spots and ileal Peyer patch ulceration that can bleed or perforate; gallbladder carriers sustain spread."
 },
 {
  "q": "Yellow-white pseudomembranes on colonoscopy after clindamycin indicate:",
  "o": [
   "Clostridioides difficile colitis",
   "Amebic colitis",
   "Celiac disease",
   "Intussusception",
   "Hirschsprung disease"
  ],
  "a": 0,
  "e": "C. difficile toxins A and B injure colonic epithelium after antibiotics, forming pseudomembranes; treat with oral vancomycin or fidaxomicin and spore precautions.",
  "w": "C. difficile toxins A and B injure colonic epithelium after antibiotics, forming pseudomembranes; treat with oral vancomycin or fidaxomicin and spore precautions."
 },
 {
  "q": "Currant jelly stools, episodic colicky pain and a sausage-shaped mass in an infant indicate:",
  "o": [
   "Intussusception",
   "Sigmoid volvulus",
   "Meckel diverticulitis",
   "Pyloric stenosis",
   "Duodenal atresia"
  ],
  "a": 0,
  "e": "Intussusception telescopes bowel, causing colic, vomiting, a sausage mass and blood-mucus currant jelly stools; air enema can reduce it in infants.",
  "w": "Intussusception telescopes bowel, causing colic, vomiting, a sausage mass and blood-mucus currant jelly stools; air enema can reduce it in infants."
 },
 {
  "q": "Painless rectal bleeding in a young child from ectopic gastric mucosa in an ileal outpouching indicates:",
  "o": [
   "Meckel diverticulum",
   "Hirschsprung disease",
   "Hookworm infection",
   "Taenia solium infection",
   "Femoral hernia"
  ],
  "a": 0,
  "e": "Meckel diverticulum, a vitelline duct remnant obeying the rule of twos, may harbor gastric mucosa whose acid ulcerates ileum and bleeds painlessly.",
  "w": "Meckel diverticulum, a vitelline duct remnant obeying the rule of twos, may harbor gastric mucosa whose acid ulcerates ileum and bleeds painlessly."
 }
];
const V=[
 {t:"Itchy blisters and anemia",s:"A 34-year-old woman has bloating, diarrhea, weight loss, iron and folate deficiency anemia, and intensely itchy grouped blisters on elbows and knees. Anti-tTG IgA is strongly positive with normal total IgA. Duodenal biopsy shows villous atrophy, crypt hyperplasia and increased intraepithelial lymphocytes.",q:"Most likely diagnosis and treatment?",o:["Celiac disease; strict gluten-free diet","Tropical sprue; folate and tetracycline","Whipple disease; prolonged antibiotics","Lactose intolerance; avoid dairy","Giardiasis; metronidazole"],a:0,w:["Gluten-driven HLA-DQ2/8 enteropathy with anti-tTG, villous atrophy and dermatitis herpetiformis is celiac disease, healed by gluten withdrawal.","Tropical sprue follows tropical residence, affects whole bowel with B12 deficiency, and answers to folate plus tetracycline.","Whipple disease has arthralgias, lymphadenopathy and PAS-positive macrophages.","Lactose intolerance has normal mucosa and no anemia or blistering skin disease.","Giardia causes greasy stools without villous atrophy of this pattern or dermatitis herpetiformis."]},
 {t:"Bloody diarrhea, then kidney failure",s:"A 6-year-old develops crampy bloody diarrhea without fever two days after eating an undercooked hamburger. Four days later she is pale and oliguric; labs show anemia with schistocytes, platelets 62,000 and rising creatinine.",q:"Most likely diagnosis, and what must be avoided?",o:["EHEC with hemolytic uremic syndrome; avoid antibiotics","Shigellosis; avoid rehydration","C. difficile colitis; avoid vancomycin","Campylobacter; avoid poultry only","Amebic dysentery; avoid metronidazole"],a:0,w:["EHEC O157:H7 Shiga-like toxin causes bloody diarrhea then HUS; antibiotics raise toxin release and HUS risk, so supportive hydration is used.","Shigella causes febrile dysentery with tenesmus and needs hydration, not avoidance.","C. difficile follows antibiotics with pseudomembranes and is treated with oral vancomycin.","Campylobacter causes febrile bloody diarrhea and Guillain-Barre risk, not this HUS picture.","Ameba causes flask-shaped ulcers and liver abscess, treated with metronidazole."]},
 {t:"Diarrhea after antibiotics in hospital",s:"A 78-year-old inpatient treated with clindamycin develops profuse watery diarrhea, cramps, fever and leukocytosis. Colonoscopy shows raised yellow-white plaques over inflamed mucosa. Stool testing is positive for toxins A and B.",q:"Most likely diagnosis and treatment?",o:["C. difficile colitis; oral vancomycin or fidaxomicin","Cholera; aggressive rehydration only","Norovirus; supportive care only","Ulcerative colitis; steroids","Giardiasis; metronidazole"],a:0,w:["Antibiotic-disrupted flora, toxins A and B and pseudomembranes define C. difficile colitis; oral vancomycin or fidaxomicin plus spore precautions.","Cholera is secretory rice-water diarrhea without pseudomembranes or antibiotic trigger.","Norovirus causes brief vomiting and watery diarrhea in outbreaks, not pseudomembranes.","Steroids would worsen infectious colitis and do not explain toxin positivity.","Giardia attaches proximally causing greasy stools, not colonic pseudomembranes."]},
 {t:"Colic and currant jelly stool",s:"A 9-month-old infant has episodes of screaming with legs drawn up, vomiting, and stools of blood and mucus resembling currant jelly. Examination finds a sausage-shaped mass in the right abdomen. Ultrasound shows a target sign.",q:"Most likely diagnosis and initial treatment if stable?",o:["Intussusception; air or contrast enema reduction","Sigmoid volvulus; endoscopic detorsion","Pyloric stenosis; pyloromyotomy","Hirschsprung disease; pull-through surgery","Meckel bleeding; technetium scan"],a:0,w:["Telescoping bowel in an infant gives colic, currant jelly stools, sausage mass and target sign; enema reduction works if no perforation or peritonism.","Sigmoid volvulus affects older constipated adults with a coffee-bean loop.","Pyloric stenosis gives projectile nonbilious vomiting and an olive mass at a few weeks of age.","Hirschsprung presents with failure to pass meconium and megacolon from absent ganglion cells.","Meckel causes painless bleeding, not colic with a sausage mass and target sign."]}];
ANIM.lesson({slug:"small-bowel-malabsorption-infections",audio:1,les:["p-giinf","p-ibd","p-gidev"],title:"10.3 Small bowel: malabsorption, infections and obstruction",crumb:"Pathology · Gastrointestinal",
 lede:"The small bowel by mechanism — digestion and the absorption map, then malabsorption: celiac disease with HLA-DQ2/8, anti-tTG, villous atrophy, dermatitis herpetiformis and EATL, tropical sprue, Whipple disease, lactose intolerance, pancreatic insufficiency and cystic fibrosis, bile acid diarrhea, SIBO, short bowel and abetalipoproteinemia. Then infectious diarrhea split secretory versus invasive: cholera and ETEC, EHEC with HUS and why antibiotics are avoided, Shigella, Campylobacter, Salmonella, typhoid, Yersinia, C. difficile pseudomembranes, norovirus and rotavirus, Giardia, Cryptosporidium, ameba and helminth associations. Finally obstruction: adhesions, hernias and strangulation, volvulus, intussusception, Meckel diverticulum, and Hirschsprung, pyloric stenosis and duodenal atresia anchors.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Absorption map</td><td>Duodenum: iron, calcium. Proximal jejunum: folate; jejunum: most carbohydrate, amino acids, fat. Terminal ileum: vitamin B12–intrinsic factor and bile acid reclaim. Name the failed step: digestion, surface, transport or lymph drainage</td></tr>
<tr><td>Celiac disease</td><td>Gluten in wheat/barley/rye + HLA-DQ2 or DQ8; tissue transglutaminase deamidates gliadin; villous atrophy, crypt hyperplasia, intraepithelial lymphocytes, worst proximally; anti-tTG IgA (check total IgA); dermatitis herpetiformis; EATL risk if refractory; gluten-free diet heals</td></tr>
<tr><td>Sprue / Whipple / lactose</td><td>Tropical sprue: tropics, whole bowel, folate + B12 deficiency, folate and tetracycline. Whipple: Tropheryma whipplei, arthralgia, nodes, hyperpigmentation, PAS-positive macrophages, prolonged antibiotics. Lactose intolerance: brush-border lactase loss, osmotic diarrhea and gas, normal mucosa</td></tr>
<tr><td>Pancreas, bile, SIBO</td><td>Chronic pancreatitis and cystic fibrosis: lipase loss, greasy steatorrhea, fat-soluble vitamin deficiency, enzyme replacement. Bile lack breaks micelles; bile spill into colon secretes water. SIBO deconjugates bile salts, consumes B12, produces folate. Short bowel loses surface; abetalipoproteinemia lacks apoB: acanthocytes, ataxia, retinitis</td></tr>
<tr><td>Secretory diarrhea</td><td>Toxin-driven, watery, voluminous, no blood, little fever, continues fasting. Cholera toxin raises cAMP: rice-water stool, rehydrate. ETEC travelers diarrhea: heat-labile and heat-stable toxins. Norovirus outbreaks with vomiting; rotavirus dehydrates infants, vaccine-preventable</td></tr>
<tr><td>Bloody / invasive</td><td>EHEC O157:H7 Shiga-like toxin: bloody, often afebrile, HUS (schistocytes, thrombocytopenia, renal failure) — avoid antibiotics and antimotility agents. Shigella: low dose, tenesmus, small-volume dysentery. Campylobacter (poultry): Guillain-Barré and reactive arthritis after</td></tr>
<tr><td>Salmonella / Yersinia</td><td>Non-typhoidal Salmonella: poultry, eggs, reptiles, usually self-limited, antibiotics prolong carriage. Typhoid (S. Typhi): sustained fever, rose spots, Peyer patch ulceration, gallbladder carriers. Yersinia: pork, terminal ileum and nodes, pseudoappendicitis, reactive arthritis</td></tr>
<tr><td>C. difficile</td><td>After antibiotics (clindamycin, cephalosporins, fluoroquinolones); toxins A and B destroy Rho cytoskeleton; pseudomembranes, toxic megacolon risk; oral vancomycin or fidaxomicin, stop culprit drug, spore precautions (alcohol gel fails)</td></tr>
<tr><td>Protozoa</td><td>Giardia: stream/daycare water, suction disc, greasy stools, no invasion, IgA deficiency predisposes. Cryptosporidium: waterborne oocysts, acid-fast, severe in T-cell deficiency. Entamoeba histolytica: flask-shaped ulcers, bloody dysentery, right-lobe liver abscess; metronidazole then luminal agent</td></tr>
<tr><td>Helminths</td><td>Ascaris: obstruction, Loeffler lung. Pinworm: night perianal itching, tape test. Hookworm: skin entry, iron deficiency. Strongyloides: autoinfection, fatal hyperinfection if immunosuppressed. Taenia solium eggs: neurocysticercosis. Diphyllobothrium: B12 deficiency. Eosinophilia clue</td></tr>
<tr><td>Obstruction</td><td>Colicky pain, vomiting, distension, absolute constipation; adhesions commonest after surgery, then hernias and malignancy. Strangulation (continuous pain, peritonism, fever, lactate) needs urgent surgery; simple obstruction may decompress</td></tr>
<tr><td>Twist / telescope / trap</td><td>Volvulus twists lumen and vessels: sigmoid coffee-bean, newborn midgut emergency. Intussusception telescopes: infant colic, sausage mass, currant jelly stool, adult tumor lead point. Femoral hernias strangulate most; tender red irreducible hernia is strangulated until proven otherwise</td></tr>
<tr><td>Meckel / developmental</td><td>Meckel: vitelline remnant, rule of twos, ectopic gastric mucosa, painless bleeding in a child, diverticulitis, obstruction; technetium scan. Hirschsprung: no ganglion cells, no meconium, megacolon. Pyloric stenosis: projectile nonbilious vomiting, olive, hypochloremic alkalosis. Duodenal atresia: Down syndrome, double bubble</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Name the failed step:</b> enzyme, bile, surface, transport or length — and the missing nutrient points back to the site, from duodenal iron to ileal B12.</div>
<div class="pearl"><b>Watery rehydrates, bloody invades:</b> cholera and ETEC secrete; EHEC bleeds and causes HUS, where antibiotics are avoided; pseudomembranes after antibiotics are C. difficile.</div>
<div class="pearl"><b>Strangulation decides urgency:</b> adhesions block, volvulus twists, intussusception telescopes, hernias trap — continuous pain with peritonism means dying bowel and urgent surgery.</div></div>`,quiz:Q,cases:V});
