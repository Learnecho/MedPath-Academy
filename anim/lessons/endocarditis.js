/* Animated lesson: Infective and noninfective endocarditis (MedPath Pathology, blood vessels and heart). Original content. */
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
const VALVE=(x,y,c='#e0657a')=>`<g transform="translate(${x} ${y})"><path d="M-85 -70 Q0 35 85 -70 L85 75 Q0 5 -85 75 Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><path d="M-85 -70 Q0 35 85 -70" fill="none" stroke="#8a2a3a" stroke-width="5"/>${[[-42,-18,18],[0,-2,24],[42,-20,16],[-18,16,14],[24,12,13]].map(([a,b,r])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}" opacity=".9"/>`).join('')}</g>`;

SC.push({title:'Pathogenesis: injured endothelium plus bacteremia',steps:[
 "Infective endocarditis is infection of the endocardial surface, usually a heart valve. It needs two ingredients: a susceptible surface and bacteria in the blood. Turbulent flow across a damaged, congenitally abnormal or prosthetic valve injures endothelium and exposes matrix where platelets and fibrin first deposit.",
 "That sterile platelet-fibrin nidus is then seeded during bacteremia, from the mouth, skin, gut, urinary tract, an intravenous line, or injected drugs. Organisms that stick well, using surface adhesins that bind fibrin, fibronectin and platelets, colonize the nidus instead of being washed away.",
 "Once attached, bacteria multiply inside layers of fibrin and platelets that shield them from neutrophils and antibiotics. The growing mass is a vegetation. Highly virulent organisms such as Staphylococcus aureus can also invade previously normal valves, so a normal valve does not exclude the disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two ingredients: injured surface, bacteria in blood','t-h2','data-s="0"')}
<g data-s="0">${VALVE(205,205)}${T(205,330,'damaged valve: platelet-fibrin nidus','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'bacteremia seeds the nidus','#fff4d6','#7a5400',13)}${PILL(565,205,'mouth, skin, gut, lines, injection','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'fibrin shield: bacteria multiply inside','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'vegetation = bacteria buried in fibrin and platelets')}</g>
</svg>`});

SC.push({title:'Acute versus subacute tempo',steps:[
 "Tempo reflects virulence. Acute infective endocarditis evolves over days to a few weeks with high fever, rigors and rapid valve destruction. Staphylococcus aureus is the classic cause, and it can attack normal valves, form abscesses, and embolize early. Untreated, it is rapidly fatal.",
 "Subacute disease smoulders over weeks to months with low-grade fever, malaise, weight loss, anemia and splenomegaly. It usually affects previously abnormal valves and is caused by less virulent organisms, classically Streptococcus viridans group from the mouth after dental work or poor dentition.",
 "The contrast is a bedside compass, not an absolute rule: acute, toxic and destructive points to staphylococcus; indolent, wasting and immunologic points to viridans streptococci and their kin. Either tempo can embolize, so tempo guides urgency and empiric thinking, never reassurance."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Acute destroys fast; subacute smoulders','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fde8eb','#b3243a','Acute: days to weeks',['Staphylococcus aureus','high fever, rigors','normal valves attacked','rapid destruction, abscess'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Subacute: weeks to months',['Streptococcus viridans group','low fever, weight loss','previously abnormal valve','anemia, splenomegaly'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'tempo reflects virulence — both can embolize')}</g>
</svg>`});

SC.push({title:'Organisms by setting: injection use and prosthetic valves',steps:[
 "Setting predicts organism and valve. In people who inject drugs, Staphylococcus aureus from skin dominates and the tricuspid valve is characteristically involved, because injected material reaches the right heart first. Fever with septic pulmonary emboli, cough, pleuritic pain and multiple lung infiltrates, is the signature.",
 "Prosthetic valve endocarditis splits by time. Early disease, within about two months of surgery, reflects perioperative contamination, especially Staphylococcus epidermidis and Staphylococcus aureus. The sewing ring is involved, so dehiscence, paravalvular leak and abscess are common and surgery is often needed.",
 "Late prosthetic disease, beyond about two months and increasingly like native valve disease over the first year, is seeded from community bacteremia: viridans streptococci, staphylococci and enterococci. Early means the operating room; late means the bloodstream met the prosthesis later."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Setting predicts organism and valve','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Injecting drug use',['Staphylococcus aureus','tricuspid valve','septic pulmonary emboli','cough, pleuritic pain'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Prosthetic, early',['within about two months','S. epidermidis, S. aureus','sewing ring, abscess','dehiscence, leak'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Prosthetic, late',['community bacteremia','viridans, enterococci','staphylococci too','like native valve disease'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'early prosthetic = contamination; late = seeding')}</g>
</svg>`});

SC.push({title:'Organisms by clue: colon, HACEK, culture-negative',steps:[
 "Some organisms announce a hidden source. Streptococcus gallolyticus, formerly Streptococcus bovis, in blood or on a valve is strongly associated with colorectal neoplasia, adenomas and carcinoma, and with liver disease. Finding it mandates colon evaluation, even when the patient came in only with fever.",
 "The HACEK group, Haemophilus, Aggregatibacter, Cardiobacterium, Eikenella and Kingella, are fastidious oral gram-negative organisms that grow slowly and cause subacute endocarditis, often with large vegetations. Modern blood culture systems usually recover them, given enough incubation time.",
 "Culture-negative endocarditis has two big causes: antibiotics given before cultures, and organisms that do not grow routinely. Coxiella burnetii, from farm animals and parturient products, and Bartonella species, from cats, lice and homelessness, need serology or molecular testing. Negative cultures never end the search."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'The organism can point to the source','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','S. gallolyticus',['formerly S. bovis','colorectal neoplasia','adenoma and carcinoma','evaluate the colon'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','HACEK group',['oral gram-negatives','fastidious, slow growing','subacute course','often large vegetations'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Culture-negative',['prior antibiotics first','Coxiella: farm exposure','Bartonella: cats, lice','serology, molecular tests'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'gallolyticus means scope the colon')}</g>
</svg>`});

SC.push({title:'Vegetations: what they look like, where they sit',steps:[
 "A vegetation is a friable, irregular mass of fibrin, platelets, inflammatory cells and colonies of organisms, attached to a valve leaflet or endocardium. Infective vegetations are typically larger, more irregular and more destructive than sterile ones, and pieces break off easily into the circulation.",
 "They form on the low-pressure side of the valve, where flow eddies deposit material: the atrial surface of the mitral valve and the ventricular surface of the aortic valve. Mitral and aortic valves are involved most often in native left-sided disease; tricuspid dominates in injection use.",
 "Underlying valves matter: rheumatic scarring, bicuspid aortic valve, mitral valve prolapse with regurgitation, degenerative calcification and congenital lesions all create the turbulent jet that starts the process. A vegetation on imaging plus sustained bacteremia is the core of diagnosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Friable masses on the low-pressure side','t-h2','data-s="0"')}
<g data-s="0">${VALVE(205,205)}${T(205,330,'fibrin, platelets, organisms, neutrophils','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'mitral: atrial surface','#fff4d6','#7a5400',13)}${PILL(565,205,'aortic: ventricular surface','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'rheumatic, bicuspid, prolapse, prosthetic','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'large, irregular, friable, destructive: infective')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Acute, toxic, normal valve destroyed?','Staphylococcus aureus',"Checkpoint one. Pause and answer. First: days of high fever and rigors with rapid destruction of a previously normal valve. Which organism? The answer: Staphylococcus aureus, the classic acute, highly virulent cause that needs no prior valve damage."],
 ['Injecting drug use, fever, lung infiltrates?','Tricuspid S. aureus, septic pulmonary emboli',"Second: a person who injects drugs has fever, cough and multiple peripheral lung infiltrates. Which valve and organism? The answer: tricuspid valve Staphylococcus aureus, embolizing to the lungs as septic pulmonary emboli."],
 ['S. gallolyticus bacteremia mandates?','Colon evaluation for neoplasia',"Third: blood cultures grow Streptococcus gallolyticus. Beyond treating endocarditis, what must you do? The answer: evaluate the colon, because this organism is strongly associated with colorectal adenoma and carcinoma."]]));

SC.push({title:'Duke criteria: major and minor evidence',steps:[
 "Diagnosis is structured by the modified Duke criteria, combining microbiology, imaging and clinical features. Major criteria are sustained bacteremia with typical organisms from separate blood cultures, and endocardial involvement on echocardiography: vegetation, abscess, prosthetic dehiscence, or new valvular regurgitation.",
 "Minor criteria are predisposition, such as a prosthetic valve or injecting drug use; fever above thirty-eight degrees; vascular phenomena, including arterial emboli, septic pulmonary infarcts, mycotic aneurysm, intracranial hemorrhage and Janeway lesions; immunologic phenomena; and microbiologic evidence short of major.",
 "Definite endocarditis requires two major criteria, or one major with three minor, or five minor. The practical lesson comes first, though: draw multiple blood culture sets from separate sites before antibiotics whenever the patient is stable enough, because sterilized cultures erase the strongest evidence."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Duke criteria: weigh the evidence','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fde8eb','#b3243a','Major criteria',['typical organism, separate','blood culture sets','vegetation or abscess','new regurgitation, dehiscence'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Minor criteria',['predisposition; fever','vascular phenomena','immunologic phenomena','weaker microbiology'],13)}</g>
<g data-s="2" class="pop tb">${BAR(90,350,620,'definite: 2 major, or 1 major + 3 minor, or 5 minor')}</g>
</svg>`});

SC.push({title:'Peripheral signs: Janeway versus Osler',steps:[
 "The skin tells two different stories. Janeway lesions are painless, flat, red macules on the palms and soles. They are septic microemboli: infected material lodged in small vessels, a vascular phenomenon, more typical of acute staphylococcal disease. Painless means embolic; remember Janeway as painless.",
 "Osler nodes are the opposite: painful, tender, raised red nodules on the finger and toe pads. They reflect immune complex deposition and inflammation, an immunologic phenomenon of subacute disease. Painful means immune; remember Osler as ouch. The exam loves swapping these two.",
 "Both are clues, neither is required, and both are uncommon in the antibiotic era. Their value is classification: Janeway counts with vascular phenomena in Duke criteria, Osler with immunologic phenomena, alongside glomerulonephritis, Roth spots and positive rheumatoid factor."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Painless Janeway, painful Osler','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fde8eb','#b3243a','Janeway lesions',['painless flat macules','palms and soles','septic microemboli','vascular phenomenon'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Osler nodes',['painful tender nodules','finger and toe pads','immune complex injury','immunologic phenomenon'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'Janeway painless embolic; Osler painful immune')}</g>
</svg>`});

SC.push({title:'Roth spots, splinters, conjunctiva, and the whole picture',steps:[
 "The eye and nails add smaller print. Roth spots are retinal hemorrhages with pale centers on fundoscopy, an immunologic phenomenon. Splinter hemorrhages are thin dark lines under the nails from microemboli or trauma, so they support but never prove the diagnosis on their own.",
 "Conjunctival hemorrhages, small bleeding spots on the inner eyelid, are another vascular clue. Add fever, a new or changing murmur, splenomegaly, anemia, raised inflammatory markers, microscopic hematuria and immune complex glomerulonephritis, and the subacute syndrome assembles piece by piece.",
 "No single sign makes the diagnosis, and absence excludes nothing. The pattern that should trigger cultures and echocardiography is sustained fever or bacteremia plus any of: a predisposed or prosthetic valve, a new murmur, embolic events, or these peripheral stigmata."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Small signs, assembled into a syndrome','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Eye and nails',['Roth spots: retina','pale-centered hemorrhage','splinter hemorrhages','under the nails'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Conjunctiva and beyond',['conjunctival hemorrhages','fever, new murmur','splenomegaly, anemia','glomerulonephritis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Trigger to act',['sustained fever or','bacteremia, plus valve','risk, murmur, emboli','or peripheral stigmata'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'no single sign proves it; the pattern demands cultures')}</g>
</svg>`});

SC.push({title:'Cardiac complications: destruction and abscess',steps:[
 "Locally, infection eats the valve. Leaflet perforation, ruptured chordae and destroyed cusps cause acute severe regurgitation, pulmonary edema and cardiogenic shock. A new regurgitant murmur with heart failure in endocarditis is a surgical emergency until proven otherwise.",
 "Infection can burrow beyond the leaflet into the annulus and myocardium as a paravalvular abscess, especially with aortic valve and prosthetic disease. Abscess can fistulize between chambers, dehisce a prosthesis, and invade the conduction system, producing heart block: a lengthening P R interval is a warning.",
 "That is why echocardiography escalates from transthoracic to transesophageal imaging when suspicion is high, the valve is prosthetic, or complications are feared. Finding abscess, dehiscence or severe regurgitation changes management from antibiotics alone toward urgent surgery."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'When infection eats beyond the leaflet','t-h2','data-s="0"')}
<g data-s="0">${VALVE(205,205,'#b3243a')}${T(205,330,'perforation, ruptured chordae, regurgitation','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'paravalvular abscess, fistula','#fff4d6','#7a5400',13)}${PILL(565,205,'heart block: lengthening PR interval','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'TEE when prosthetic or complicated','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'heart failure or heart block: think surgery')}</g>
</svg>`});

SC.push({title:'Embolic complications: brain, spleen, kidney, arteries',steps:[
 "Fragments of vegetation embolize wherever blood flows. Left-sided disease sends septic emboli to brain, causing stroke, cerebral abscess and hemorrhage; to spleen, causing infarction and abscess; to kidneys, gut and limbs. A stroke with fever is endocarditis until proven otherwise.",
 "An embolus that lodges in an arterial wall weakens it into a mycotic aneurysm, despite the name usually bacterial, which can rupture days later, including inside the skull. Right-sided disease instead embolizes to the lungs, producing septic pulmonary emboli, cavitation and empyema.",
 "Embolic risk is highest early, with large mobile vegetations, mitral involvement and Staphylococcus aureus, and falls after effective antibiotics begin. Every new focal deficit, flank pain or cold limb during treatment should be read as a possible embolus, not bad luck."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Fragments travel: left side systemic, right side lung','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Brain, spleen, kidney',['stroke, cerebral abscess','splenic infarct, abscess','renal and gut infarcts','limb ischemia'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Mycotic aneurysm',['embolus weakens wall','usually bacterial','can rupture later','including intracranial'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Right-sided disease',['septic pulmonary emboli','cavitation, empyema','pleuritic pain, cough','tricuspid source'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'stroke plus fever: endocarditis until proven otherwise')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Painless palm macules versus painful finger nodules?','Janeway embolic; Osler immune',"Checkpoint two. Pause and answer. First: painless flat red macules on the palms, versus painful tender nodules on the finger pads. Name each. The answer: painless Janeway lesions are septic microemboli; painful Osler nodes are immune complex injury."],
 ['New heart block during aortic endocarditis?','Paravalvular abscess invading conduction',"Second: during aortic valve endocarditis the P R interval lengthens into heart block. What complication must you suspect? The answer: a paravalvular abscess burrowing into the annulus and conduction system, a reason for urgent transesophageal imaging and surgical evaluation."],
 ['Definite endocarditis by Duke criteria?','2 major, or 1 major + 3 minor, or 5 minor',"Third: what combinations make definite endocarditis by modified Duke criteria? The answer: two major criteria, or one major with three minor, or five minor criteria, combining sustained typical bacteremia, imaging and clinical phenomena."]]));

SC.push({title:'Nonbacterial thrombotic endocarditis: marantic vegetations',steps:[
 "Not every vegetation is infected. Nonbacterial thrombotic endocarditis, also called marantic endocarditis, deposits sterile masses of fibrin and platelets on valve leaflets, usually along the lines of closure. There are no organisms, no neutrophil-rich destruction, and blood cultures are negative.",
 "It rides on hypercoagulable states: advanced malignancy, classically mucin-producing adenocarcinomas of pancreas and lung, disseminated intravascular coagulation, sepsis, burns and other wasting, prothrombotic illnesses. Marantic comes from marasmus, wasting; the patient is often gravely ill with cancer.",
 "The vegetations are small, friable and easily embolize, causing stroke and systemic infarcts that may be the presenting problem, while valve function is usually preserved because leaflets are not destroyed. Sterile fibrin, cancer, emboli, quiet valve: that is marantic endocarditis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Marantic vegetations: sterile fibrin, hypercoagulable host','t-h2','data-s="0"')}
<g data-s="0">${VALVE(205,205,'#c9a45c')}${T(205,330,'small sterile fibrin-platelet masses','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'mucinous cancer: pancreas, lung','#fff4d6','#7a5400',13)}${PILL(565,205,'DIC, sepsis, wasting illness','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'emboli common; valve function preserved','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'sterile, small, friable, cancer-associated: NBTE')}</g>
</svg>`});

SC.push({title:'Libman-Sacks endocarditis in lupus',steps:[
 "Libman-Sacks endocarditis is the lupus counterpart: sterile verrucous vegetations in systemic lupus erythematosus, often with antiphospholipid antibodies. Immune complexes and complement deposit in valve tissue with fibrinoid necrosis, and the masses are fibrin, platelets and immune material, not organisms.",
 "Its signature is geography: vegetations sit on both surfaces of a leaflet, and can involve chordae and mural endocardium, unlike infective vegetations on the low-pressure side and marantic ones along closure lines. Mitral and aortic valves are favored; thickening, regurgitation and stenosis can follow.",
 "Clinically it may be silent, found on echocardiography, or embolize and cause stroke, especially with antiphospholipid syndrome. Fever and positive cultures should not be blamed on lupus until infective endocarditis is excluded, because immunosuppressed patients get both."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Libman-Sacks: lupus vegetations on both surfaces','t-h2','data-s="0"')}
<g data-s="0">${VALVE(205,205,'#a85aa8')}${T(205,330,'both leaflet surfaces, chordae too','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'SLE, antiphospholipid antibodies','#fff4d6','#7a5400',13)}${PILL(565,205,'immune complexes, fibrinoid necrosis','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'thickening, regurgitation, emboli','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'both surfaces in lupus: Libman-Sacks')}</g>
</svg>`});

SC.push({title:'Sorting infective from sterile vegetations',steps:[
 "Sort by company kept. Infective vegetations come with sustained bacteremia, fever, larger irregular destructive masses on the low-pressure side, and embolic plus immunologic phenomena. Cultures before antibiotics and echocardiography, escalating to transesophageal imaging, are the diagnostic backbone.",
 "Marantic vegetations come with cancer or another hypercoagulable wasting state, negative cultures, small friable masses along closure lines and emboli with a quiet valve. Libman-Sacks comes with lupus and antiphospholipid antibodies, vegetations on both surfaces, and valve thickening over time.",
 "The dangerous error is assuming sterile in a febrile patient, or assuming infection in a patient with cancer or lupus whose cultures stay negative. Treat the pattern, keep culturing and imaging, and remember that a sterile vegetation can later become infected."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sort vegetations by the company they keep','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Infective',['fever, sustained bacteremia','large, destructive masses','low-pressure side','embolic + immunologic signs'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Marantic (NBTE)',['cancer, hypercoagulable','negative cultures','small, along closure line','emboli, quiet valve'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Libman-Sacks',['lupus, antiphospholipid','both leaflet surfaces','valve thickening','regurgitation, emboli'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'cultures before antibiotics; echo, then TEE if needed')}</g>
</svg>`});

SC.push({title:'Summary: infective and noninfective endocarditis',steps:[
 "Line it up. Infective endocarditis is injured endothelium plus bacteremia, organisms sheltered in fibrin vegetations. Acute and destructive means Staphylococcus aureus, even on normal valves; subacute and wasting means viridans streptococci on damaged valves; injecting drug use means tricuspid staphylococcus with septic lung emboli.",
 "Clues name organisms: gallolyticus points to colon cancer, HACEK are fastidious oral gram-negatives, and culture-negative disease means prior antibiotics or Coxiella and Bartonella. Duke criteria weigh cultures and imaging against fever, predisposition, vascular Janeway and immunologic Osler, Roth and glomerulonephritis.",
 "Complications decide urgency: valve destruction with heart failure, paravalvular abscess with heart block, and septic emboli to brain, spleen, kidney, arteries or lung. Sterile mimics split cleanly: marantic fibrin in hypercoagulable cancer, and Libman-Sacks on both surfaces in lupus."],
html:()=>TABLE('Endocarditis at a glance',['Form','Setting / organism','Signature'],[
 ['Acute infective','S. aureus, normal valves','days, destruction, abscess, emboli',0],
 ['Subacute infective','viridans, damaged valves','weeks, wasting, Osler, Roth, GN',0],
 ['IVDU / prosthetic','tricuspid S. aureus; early S. epidermidis','septic lung emboli; sewing-ring abscess',1],
 ['Clue organisms','gallolyticus; HACEK; Coxiella, Bartonella','colon cancer; fastidious; culture-negative',1],
 ['Marantic NBTE','mucinous cancer, hypercoagulable','small sterile, closure line, emboli',2],
 ['Libman-Sacks','SLE, antiphospholipid','both surfaces, thickening, regurgitation',2]],
 'injured surface + bacteremia, or sterile fibrin with a story')});

const Q=[
 {q:"Infective endocarditis most fundamentally requires:",o:["A susceptible endocardial surface seeded during bacteremia","A congenitally absent valve","Sterile fibrin deposition in advanced cancer","Immune complex deposition in lupus"],a:0,e:"Turbulent flow injures endothelium, platelet-fibrin deposits form, and bacteremia seeds the nidus; organisms then multiply sheltered in fibrin. Sterile fibrin in cancer is NBTE and immune deposition in lupus is Libman-Sacks.",w:"Turbulent flow injures endothelium, platelet-fibrin deposits form, and bacteremia seeds the nidus; organisms then multiply sheltered in fibrin. Sterile fibrin in cancer is NBTE and immune deposition in lupus is Libman-Sacks."},
 {q:"Acute infective endocarditis with rapid destruction of a normal valve is most often caused by:",o:["Staphylococcus aureus","Streptococcus viridans group","Coxiella burnetii","HACEK organisms"],a:0,e:"S. aureus is highly virulent, attacks normal valves, and causes acute disease over days with abscess and emboli. Viridans and HACEK cause subacute disease; Coxiella is culture-negative.",w:"S. aureus is highly virulent, attacks normal valves, and causes acute disease over days with abscess and emboli. Viridans and HACEK cause subacute disease; Coxiella is culture-negative."},
 {q:"In a person who injects drugs, fever with septic pulmonary emboli points to:",o:["Tricuspid valve Staphylococcus aureus endocarditis","Mitral Libman-Sacks endocarditis","Marantic aortic vegetations","Early prosthetic S. epidermidis"],a:0,e:"Injected material reaches the right heart first; tricuspid S. aureus vegetations embolize to the lungs. Libman-Sacks and marantic vegetations are sterile.",w:"Injected material reaches the right heart first; tricuspid S. aureus vegetations embolize to the lungs. Libman-Sacks and marantic vegetations are sterile."},
 {q:"Early prosthetic valve endocarditis (within about two months) is most often due to:",o:["Perioperative contamination, especially S. epidermidis and S. aureus","Streptococcus gallolyticus from colon cancer","Coxiella from farm animals","Viridans streptococci from dental work"],a:0,e:"Early prosthetic disease reflects operative contamination involving the sewing ring, with abscess and dehiscence; late disease resembles native valve seeding.",w:"Early prosthetic disease reflects operative contamination involving the sewing ring, with abscess and dehiscence; late disease resembles native valve seeding."},
 {q:"Streptococcus gallolyticus endocarditis mandates evaluation for:",o:["Colorectal neoplasia","Lupus nephritis","Pulmonary arteriovenous malformation","Rheumatic mitral stenosis"],a:0,e:"S. gallolyticus (formerly S. bovis) is strongly associated with colorectal adenoma and carcinoma, so colon evaluation is required.",w:"S. gallolyticus (formerly S. bovis) is strongly associated with colorectal adenoma and carcinoma, so colon evaluation is required."},
 {q:"Culture-negative endocarditis with farm animal exposure most suggests:",o:["Coxiella burnetii","Staphylococcus aureus","Streptococcus viridans","Enterococcus faecalis"],a:0,e:"Coxiella burnetii and Bartonella do not grow in routine cultures and need serology or molecular testing; prior antibiotics are the other major cause of culture-negative disease.",w:"Coxiella burnetii and Bartonella do not grow in routine cultures and need serology or molecular testing; prior antibiotics are the other major cause of culture-negative disease."},
 {q:"Painless macules on palms and soles versus painful finger-pad nodules are, respectively:",o:["Janeway lesions (septic emboli) and Osler nodes (immune complex)","Osler nodes and Janeway lesions","Roth spots and splinter hemorrhages","Libman-Sacks and marantic vegetations"],a:0,e:"Janeway lesions are painless vascular phenomena from septic microemboli; Osler nodes are painful immunologic phenomena from immune complex deposition. Roth spots are retinal.",w:"Janeway lesions are painless vascular phenomena from septic microemboli; Osler nodes are painful immunologic phenomena from immune complex deposition. Roth spots are retinal."},
 {q:"New heart block during aortic valve endocarditis most likely indicates:",o:["Paravalvular abscess invading the conduction system","Sterile marantic vegetations","Roth spots","Splenic infarction"],a:0,e:"Abscess burrowing into the annulus can invade conduction tissue, lengthening the PR interval; it prompts TEE and surgical evaluation.",w:"Abscess burrowing into the annulus can invade conduction tissue, lengthening the PR interval; it prompts TEE and surgical evaluation."},
 {q:"Small sterile fibrin vegetations along valve closure lines in pancreatic adenocarcinoma with stroke indicate:",o:["Nonbacterial thrombotic (marantic) endocarditis","Libman-Sacks endocarditis","Acute S. aureus endocarditis","HACEK endocarditis"],a:0,e:"NBTE occurs in hypercoagulable states such as mucin-producing adenocarcinoma; vegetations are sterile, small and friable, embolize, and usually preserve valve function.",w:"NBTE occurs in hypercoagulable states such as mucin-producing adenocarcinoma; vegetations are sterile, small and friable, embolize, and usually preserve valve function."},
 {q:"Vegetations on both surfaces of valve leaflets in a patient with SLE indicate:",o:["Libman-Sacks endocarditis","Marantic endocarditis","Infective endocarditis on the low-pressure side","Rheumatic verrucae only"],a:0,e:"Libman-Sacks vegetations in lupus, often with antiphospholipid antibodies, involve both leaflet surfaces and chordae, with immune complex deposition and valve thickening.",w:"Libman-Sacks vegetations in lupus, often with antiphospholipid antibodies, involve both leaflet surfaces and chordae, with immune complex deposition and valve thickening."}];
const V=[
 {t:"Fever, cough and lung nodules",s:"A 34-year-old man who injects heroin presents with five days of high fever and rigors, cough and pleuritic chest pain. Imaging shows multiple peripheral cavitating lung infiltrates. A soft murmur is heard at the left lower sternal border, louder on inspiration. Blood cultures grow Staphylococcus aureus.",q:"Most likely site and mechanism?",o:["Tricuspid valve vegetation embolizing to the lungs","Mitral vegetation embolizing to the brain","Sterile marantic vegetations from cancer","Libman-Sacks vegetations in lupus","Aortic paravalvular abscess with heart block"],a:0,w:["Injecting drug use seeds the tricuspid valve with S. aureus; fragments cause septic pulmonary emboli with cavitating infiltrates.","Mitral emboli go systemic, to brain, spleen and kidney, not primarily to lung.","Marantic vegetations are sterile, culture-negative and associated with hypercoagulable malignancy.","Libman-Sacks is sterile lupus disease on both leaflet surfaces, without S. aureus bacteremia.","Abscess with heart block is an aortic complication, not this right-sided embolic picture."]},
 {t:"Weeks of fever after dental work",s:"A 58-year-old woman with mitral valve prolapse and regurgitation reports six weeks of low-grade fever, fatigue and weight loss after dental extraction. She has splenomegaly, painful tender nodules on her finger pads, and retinal hemorrhages with pale centers. Cultures grow Streptococcus viridans group.",q:"Best classification of this illness?",o:["Subacute infective endocarditis with immunologic phenomena","Acute infective endocarditis with Janeway lesions","Nonbacterial thrombotic endocarditis","Libman-Sacks endocarditis","Culture-negative Coxiella endocarditis"],a:0,w:["Indolent course, damaged valve, viridans streptococci, painful Osler nodes and Roth spots define subacute disease with immunologic phenomena.","Acute disease is days, toxic and destructive, usually S. aureus, with painless Janeway lesions.","NBTE is sterile and hypercoagulable, typically cancer-associated, with negative cultures.","Libman-Sacks occurs in lupus with vegetations on both surfaces and negative cultures.","Coxiella is culture-negative with farm exposure; here cultures grow viridans streptococci."]},
 {t:"Stroke in advanced pancreatic cancer",s:"A 71-year-old man with metastatic mucin-producing pancreatic adenocarcinoma suffers an embolic stroke. He is afebrile, repeated blood cultures are negative, and echocardiography shows small friable masses along the mitral leaflet closure line without leaflet destruction or significant regurgitation.",q:"Most likely diagnosis?",o:["Nonbacterial thrombotic (marantic) endocarditis","Acute Staphylococcus aureus endocarditis","Libman-Sacks endocarditis","HACEK endocarditis","Early prosthetic valve endocarditis"],a:0,w:["Sterile fibrin-platelet vegetations in a hypercoagulable malignancy, embolizing with a quiet valve and negative cultures, define marantic NBTE.","S. aureus disease is febrile, culture-positive and destructive.","Libman-Sacks is lupus-associated with vegetations on both surfaces.","HACEK organisms cause subacute culture-positive infective endocarditis.","There is no prosthetic valve and cultures are negative."]},
 {t:"Lupus, stroke and thickened valves",s:"A 29-year-old woman with systemic lupus erythematosus and antiphospholipid antibodies has an embolic stroke. She is afebrile with negative blood cultures. Echocardiography shows verrucous masses on both surfaces of the mitral leaflets and chordae, with leaflet thickening and moderate regurgitation.",q:"Most likely diagnosis?",o:["Libman-Sacks endocarditis","Marantic endocarditis of malignancy","Subacute viridans endocarditis","Acute tricuspid endocarditis","Rheumatic fever with Aschoff bodies"],a:0,w:["Lupus with antiphospholipid antibodies and sterile vegetations on both leaflet surfaces is Libman-Sacks endocarditis.","Marantic vegetations sit along closure lines in hypercoagulable cancer, not both surfaces in lupus.","Viridans disease is febrile and culture-positive on the low-pressure side.","Tricuspid acute disease follows injecting drug use with septic pulmonary emboli.","Rheumatic fever follows streptococcal pharyngitis in children and does not explain this lupus picture."]}];
ANIM.lesson({slug:"endocarditis",audio:1,les:["p-ie"],title:"8.4 Infective and noninfective endocarditis",crumb:"Pathology · Blood vessels and heart",
 lede:"How injured endothelium plus bacteremia builds a fibrin vegetation — acute Staphylococcus aureus versus subacute viridans disease, organisms by setting from injecting drug use and prosthetic valves to gallolyticus, HACEK and culture-negative Coxiella and Bartonella — Duke criteria, Janeway, Osler, Roth, splinter and conjunctival signs, embolic and destructive complications, and the sterile mimics: marantic NBTE in hypercoagulable cancer versus Libman-Sacks on both surfaces in lupus.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Pathogenesis</td><td>Turbulent flow injures endothelium on damaged, congenital or prosthetic valves; platelet-fibrin nidus is seeded during bacteremia; organisms multiply sheltered in fibrin vegetation. S. aureus can infect normal valves</td></tr>
<tr><td>Acute vs subacute</td><td>Acute: days, high fever, rapid destruction, classically S. aureus. Subacute: weeks–months, wasting, anemia, splenomegaly, previously abnormal valve, classically Streptococcus viridans group</td></tr>
<tr><td>By setting</td><td>Injecting drug use: tricuspid S. aureus, septic pulmonary emboli. Early prosthetic (within ~2 months): S. epidermidis/S. aureus, sewing-ring abscess and dehiscence. Late prosthetic: community organisms like native valve disease</td></tr>
<tr><td>By clue</td><td>Streptococcus gallolyticus → colorectal neoplasia, evaluate colon. HACEK: fastidious oral gram-negatives, subacute, large vegetations. Culture-negative: prior antibiotics, Coxiella burnetii (farm), Bartonella (cats, lice) — serology/molecular testing</td></tr>
<tr><td>Vegetations</td><td>Friable fibrin, platelets, inflammatory cells and organisms; low-pressure side (mitral atrial, aortic ventricular surface); mitral/aortic most common left-sided, tricuspid in injecting drug use</td></tr>
<tr><td>Duke criteria</td><td>Major: sustained typical bacteremia from separate cultures; imaging vegetation/abscess/dehiscence/new regurgitation. Minor: predisposition, fever, vascular phenomena, immunologic phenomena, weaker microbiology. Definite: 2 major, or 1 major + 3 minor, or 5 minor. Cultures before antibiotics</td></tr>
<tr><td>Peripheral signs</td><td>Janeway: painless palm/sole macules, septic emboli, vascular. Osler: painful finger/toe pad nodules, immune complex, immunologic. Roth spots: pale-centered retinal hemorrhages. Splinter hemorrhages and conjunctival hemorrhages support but do not prove</td></tr>
<tr><td>Complications</td><td>Leaflet perforation/ruptured chordae → acute regurgitation and heart failure; paravalvular abscess, fistula, prosthetic dehiscence, heart block; septic emboli to brain, spleen, kidney, gut, limbs; mycotic aneurysm; right-sided septic pulmonary emboli</td></tr>
<tr><td>NBTE (marantic)</td><td>Sterile fibrin-platelet vegetations along closure lines in hypercoagulable states, classically mucin-producing pancreatic/lung adenocarcinoma, DIC, wasting illness; small, friable, embolize, valve function usually preserved, cultures negative</td></tr>
<tr><td>Libman-Sacks</td><td>Sterile verrucous vegetations in SLE, often antiphospholipid antibodies; immune complexes and fibrinoid necrosis; both leaflet surfaces plus chordae; thickening, regurgitation/stenosis, emboli</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Tempo and setting name the bug:</b> acute destructive = S. aureus; subacute wasting = viridans; injecting drug use = tricuspid; early prosthetic = S. epidermidis; gallolyticus = scope the colon.</div>
<div class="pearl"><b>Painless versus painful:</b> Janeway painless embolic, Osler painful immune; Roth spots and glomerulonephritis join Osler as immunologic phenomena in Duke criteria.</div>
<div class="pearl"><b>Sterile split:</b> marantic small fibrin along closure lines in cancer; Libman-Sacks on both surfaces in lupus; infective large, destructive, low-pressure side with sustained bacteremia.</div></div>`,quiz:Q,cases:V});
