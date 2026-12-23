/* Animated lesson: Embolism (MedPath Pathology, hemostasis). Original content. */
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
const EMB=(x,y,r=26,bg='#b3243a')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${bg}"/><circle cx="${-r*.35}" cy="${-r*.3}" r="${r*.28}" fill="#fff" opacity=".35"/></g>`;

SC.push({title:'What is an embolus?',steps:[
 "An embolus is material that travels through the bloodstream and lodges in a vessel too narrow to let it pass. A thrombus forms in place; an embolus is the traveler. Most emboli are pieces of thrombus that broke free: thromboembolism.",
 "But the traveler can be other material: fat from fractured marrow, air or nitrogen bubbles, amniotic fluid contents, tumor fragments, infected vegetation, or cholesterol crystals from a ruptured plaque. The material names the syndrome.",
 "Where it lodges decides the damage. Block an artery and downstream tissue becomes ischemic and may infarct. Block the pulmonary circulation and the right heart strains. Same mechanism, very different emergencies."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'A traveler that lodges where the vessel narrows','t-h2','data-s="0"')}
<g data-s="0">${BOX(60,185,470,86,'#f8e6ea')}<path d="M530 185 L740 215 L740 241 L530 271 Z" fill="#f8e6ea"/>
${EMB(180,228,30)}${ARR(235,228,430,228,'#d1344b')}${EMB(575,228,22)}
${T(180,312,'thrombus forms in place','t-s','style="font-size:14px;font-weight:700"')}
${T(600,312,'embolus lodges downstream','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[['fat',140],['air',255],['amniotic fluid',410],['tumor',560],['septic',660]].map(([t,x])=>PILL(x,130,t,'#fff4d6','#7a5400',14)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(150,362,500,'the material names the syndrome')}</g>
</svg>`});

SC.push({title:'Venous thromboembolism: DVT to PE',steps:[
 "The classic journey starts in a deep vein of the leg or pelvis. A deep vein thrombosis forms under Virchow conditions: stasis, endothelial injury and hypercoagulability, as after surgery, immobility, cancer or estrogen exposure.",
 "A fragment breaks off and rides the venous return: inferior vena cava, right atrium, right ventricle, and into the pulmonary arteries. That is a pulmonary embolism. Most significant pulmonary emboli come from proximal leg veins, above the calf.",
 "Notice what the lungs do for us here: the pulmonary circulation is a filter that traps venous emboli before they reach the brain and body. When that filter is bypassed, we get paradoxical embolism, coming soon."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Leg vein → right heart → pulmonary arteries','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,110,230,210,'#fde8eb','#b3243a','Deep vein thrombosis',['leg or pelvic vein','stasis · injury','hypercoagulability'],14)}</g>
<g data-s="1">${ARR(258,215,320,215,'#d1344b')}${CARD(328,110,230,210,'#fff4d6','#7a5400','The journey',['inferior vena cava','right atrium','right ventricle'],14)}
${ARR(566,215,628,215,'#d1344b')}${CARD(636,110,150,210,'#e3ecf9','#1f4a8a','Lungs',['pulmonary','embolism','the filter'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,362,540,'proximal DVT is the usual source of PE')}</g>
</svg>`});

SC.push({title:'Pulmonary embolism: the spectrum',steps:[
 "Pulmonary embolism ranges from silent to lethal. Small emboli may cause no symptoms, or pleuritic chest pain and a small wedge of lung infarction with blood-streaked sputum, because bronchial arteries still supply the lung tissue.",
 "The classic presentation is sudden dyspnea, pleuritic pain, tachycardia and hypoxemia, sometimes with a swollen leg. A large embolus obstructs flow, the right ventricle dilates and fails, and blood pressure falls: obstructive shock.",
 "Diagnosis follows probability. D-dimer helps exclude embolism only when clinical suspicion is low or intermediate. CT pulmonary angiography shows the filling defect. Sinus tachycardia is the commonest ECG finding; troponin and BNP mark right ventricular strain."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Silent, breathless, or in shock','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Small PE',['silent, or pleuritic pain','hemoptysis if infarct','bronchial supply protects'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Classic PE',['sudden dyspnea','pleuritic pain, tachycardia','hypoxemia, swollen leg'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Large PE + tests',['RV dilation and failure','hypotension: shock','CT angiography confirms'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'D-dimer excludes only at low probability')}</g>
</svg>`});

SC.push({title:'Saddle embolus and the right ventricle',steps:[
 "A saddle embolus straddles the bifurcation of the main pulmonary artery, blocking flow to both lungs at once. It is an anatomic description; what kills is the physiology: a sudden, massive rise in right ventricular afterload.",
 "The thin-walled right ventricle cannot generate that pressure. It dilates, the septum bows into the left ventricle, left ventricular filling falls, and cardiac output collapses. Syncope, hypotension and sudden death follow: acute cor pulmonale.",
 "That physiology defines high-risk pulmonary embolism and its treatment urgency: restore flow fast, with thrombolysis, catheter intervention or surgical embolectomy, while supporting the failing right ventricle. Anticoagulation alone may be too slow."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Saddle PE: both lungs blocked at the bifurcation','t-h2','data-s="0"')}
<g data-s="0"><path d="M400 330 L400 210 M400 210 L250 120 M400 210 L550 120" stroke="#f4b5ca" stroke-width="46" fill="none" stroke-linecap="round"/>
${EMB(400,205,34)}${T(400,382,'embolus astride the bifurcation','t-s','style="font-size:14px;font-weight:700"')}
${T(215,105,'left lung','t-s','style="font-size:14px;font-weight:700"')}${T(585,105,'right lung','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(235,300,'RV dilates, septum bows left','#fde8eb','#b3243a',13)}${PILL(575,300,'LV filling and output fall','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,404,560,'high-risk PE: restore flow fast, not anticoagulation alone')}</g>
</svg>`});

SC.push({title:'Paradoxical embolism',steps:[
 "Paradoxical embolism is a venous clot reaching the arterial side. It needs a right-to-left doorway: usually a patent foramen ovale, sometimes an atrial septal defect or a pulmonary arteriovenous malformation.",
 "Normally left atrial pressure keeps the foramen flap shut. But a pulmonary embolism, coughing or a Valsalva maneuver raises right-sided pressure, the flap opens, and a venous embolus crosses into the systemic circulation.",
 "The result is a stroke, or a cold painful limb, in a patient who also has a deep vein thrombosis or pulmonary embolism. Venous clot plus arterial event: think paradoxical, and look for the doorway with echocardiography."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Venous clot, arterial event: find the doorway','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3ecf9','#1f4a8a','The doorway',['patent foramen ovale','atrial septal defect','pulmonary AV malformation'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','The pressure flip',['PE or Valsalva raises','right atrial pressure','flap opens right-to-left'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'DVT or PE + stroke = paradoxical embolism')}</g>
</svg>`});

SC.push({title:'Systemic arterial emboli',steps:[
 "Arterial emboli usually start in the left heart. Atrial fibrillation lets clot form in the left atrial appendage. A recent myocardial infarction leaves a mural thrombus on akinetic left ventricular wall. Valvular vegetations and prosthetic valves shed fragments too.",
 "Aortic atherosclerotic plaque is the other great source, showering debris downstream. Destinations follow flow: brain causing stroke, limbs causing acute limb ischemia, gut, kidneys and spleen causing infarcts.",
 "Embolic occlusion strikes abruptly, often in a limb with previously normal pulses and no collateral development, so ischemia is severe. Thrombosis in place, by contrast, usually builds on chronic atherosclerosis with collaterals. Sudden and source-driven: that is embolism."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Left heart and aorta: sources of arterial emboli','t-h2','data-s="0"')}
<g data-s="0">${[['atrial fibrillation',200,140],['LV mural thrombus post-MI',520,140],['valve vegetations',200,212],['aortic plaque',520,212]].map(([t,x,y])=>PILL(x,y,t,'#fde8eb','#b3243a',14)).join('')}</g>
<g data-s="1">${[['brain: stroke',170,300],['limb: acute ischemia',400,300],['gut · kidney · spleen',625,300]].map(([t,x,y])=>PILL(x,y,t,'#e3ecf9','#1f4a8a',13)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(120,362,560,'abrupt occlusion, no collaterals: think embolus')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Most PE fragments come from where?','Proximal leg or pelvic deep veins',"Checkpoint one. Pause and answer. First: most clinically significant pulmonary emboli break off from which veins? The answer: proximal deep veins of the leg or pelvis, traveling through the inferior vena cava and right heart into the pulmonary arteries."],
 ['Saddle PE kills by what physiology?','Acute RV failure, obstructive shock',"Second: a saddle embolus straddles the pulmonary bifurcation. What physiology makes it lethal? The answer: a sudden rise in right ventricular afterload; the right ventricle dilates, left ventricular filling falls, and obstructive shock follows."],
 ['Paradoxical embolism needs what two things?','A right-to-left doorway + pressure flip',"Third: paradoxical embolism needs which two ingredients? The answer: a right-to-left doorway such as a patent foramen ovale, and a rise in right-sided pressure, from pulmonary embolism or Valsalva, to push a venous clot across."]]));

SC.push({title:'Fat embolism',steps:[
 "Fat embolism follows long bone or pelvic fractures, and sometimes orthopedic surgery: marrow fat globules enter torn veins and lodge in the lungs, then pass or are pushed into the systemic circulation.",
 "Fat embolism syndrome declares itself after a delay, typically twenty-four to seventy-two hours: hypoxemia, confusion or other neurologic signs, and a petechial rash over the upper body, axillae and conjunctivae. That is the classic triad.",
 "Free fatty acids released from the globules injure endothelium and amplify inflammation, so the syndrome is chemical as well as mechanical. Treatment is supportive: oxygen, ventilation if needed, and early fracture stabilization to stop further embolization."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Fat embolism syndrome: the delayed triad','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,128,'long bone or pelvic fracture: marrow fat enters veins','#fff4d6','#7a5400',14)}</g>
<g data-s="1">${[['hypoxemia',180,215],['confusion',400,215],['petechiae: axilla, conjunctiva',610,215]].map(([t,x,y])=>PILL(x,y,t,'#fde8eb','#b3243a',13)).join('')}
${T(400,272,'onset 24–72 hours after injury','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(130,340,540,'supportive care + early fracture fixation')}</g>
</svg>`});

SC.push({title:'Air embolism',steps:[
 "Venous air embolism happens when air is sucked into open veins: central line insertion or removal, neck and neurosurgery, or trauma. A large bolus collects in the right ventricle and outflow tract, an air lock that blocks ejection, sometimes with a mill-wheel murmur.",
 "Arterial air is more dangerous per milliliter: from lung barotrauma, cardiopulmonary bypass, or paradoxical crossing, bubbles reach brain and coronary arteries and cause stroke or cardiac arrest. Divers get the cousin syndrome: nitrogen bubbles on decompression.",
 "Principles: stop more air entering, give one hundred percent oxygen to shrink bubbles, place venous air patients left side down and head down to trap air in the right ventricular apex, aspirate through a central line if present, and use hyperbaric oxygen for arterial gas embolism and decompression sickness."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Air: an air lock in the right heart','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3ecf9','#1f4a8a','Venous air',['lines, surgery, trauma','air lock in RV outflow','mill-wheel murmur'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','Arterial air / nitrogen',['barotrauma, bypass, diving','brain and coronary bubbles','stroke, arrest, bends'],14)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'stop entry · 100% oxygen · hyperbaric for arterial gas')}</g>
</svg>`});

SC.push({title:'Amniotic fluid embolism',steps:[
 "Amniotic fluid embolism is a rare catastrophe of labor, delivery or the immediate postpartum period. Amniotic fluid and fetal material enter the maternal circulation through torn uterine or cervical veins.",
 "The response is anaphylactoid as much as mechanical: sudden hypoxemia, hypotension, seizures or coma, then disseminated intravascular coagulation with profuse hemorrhage. Cardiovascular collapse plus DIC in a delivering mother is the signature.",
 "It is a clinical diagnosis of exclusion with high mortality. Treatment is aggressive support: oxygenation and ventilation, vasopressors, correction of coagulopathy with blood products, and delivery of the fetus if not yet delivered. Speed and teamwork save lives."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Collapse plus DIC in labor: amniotic fluid embolism','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,130,'fetal material enters torn uterine veins','#fff4d6','#7a5400',14)}</g>
<g data-s="1">${[['sudden hypoxemia',190,215],['hypotension, seizures',420,215],['DIC + hemorrhage',640,215]].map(([t,x,y])=>PILL(x,y,t,'#fde8eb','#b3243a',13)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(110,320,580,'support oxygenation and pressure · replace blood products')}</g>
</svg>`});

SC.push({title:'Tumor, septic and cholesterol emboli',steps:[
 "Tumor emboli are fragments of cancer traveling in veins or arteries. Renal cell carcinoma famously grows into the renal vein and inferior vena cava; hepatocellular carcinoma invades hepatic veins. Pulmonary tumor emboli cause progressive dyspnea that mimics thromboembolism but does not respond to anticoagulation.",
 "Septic emboli are infected fragments, classically valvular vegetations in infective endocarditis. Left-sided lesions shower brain, spleen, kidneys and skin, causing infarcts, abscesses, Janeway lesions and mycotic aneurysms. Right-sided lesions seed the lungs.",
 "Cholesterol emboli shower from disrupted atherosclerotic plaque, often after angiography, vascular surgery or thrombolysis. Crystals occlude small vessels: livedo reticularis, a blue toe with palpable pulses, worsening kidney function and eosinophilia. Pulses present, toes blue: think cholesterol."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three non-thrombotic travelers','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Tumor',['renal cell into IVC','hepatocellular, hepatic v.','dyspnea, no response','to anticoagulation'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Septic',['endocarditis vegetations','infarcts + abscesses','mycotic aneurysms','Janeway lesions'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Cholesterol',['after catheter or surgery','livedo, blue toe','pulses still palpable','kidney injury, eosinophilia'],13)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'blue toe with pulses = cholesterol emboli')}</g>
</svg>`});

SC.push({title:'Infarction: red versus white',steps:[
 "Infarction is ischemic necrosis from loss of blood supply, most often embolic or thrombotic occlusion. Infarcts come in two colors, and the color is predictable from the tissue and the circulation.",
 "Red, hemorrhagic infarcts occur in loose tissue, in organs with dual blood supply such as lung and intestine, after venous occlusion such as ovarian or testicular torsion, and when flow returns into damaged vessels. Blood leaks into the dead tissue.",
 "White, anemic infarcts occur in solid organs with end-arterial supply: spleen, kidney and heart. Dense tissue limits hemorrhage, so the infarct stays pale. Ask two questions: is the tissue loose or solid, and is the supply dual or end-arterial?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Red or white: tissue and supply decide','t-h2','data-s="0"')}
<g data-s="1" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Red (hemorrhagic)',['loose tissue, dual supply','lung, intestine','venous occlusion, torsion','reperfusion into damage'],14)}</g>
<g data-s="2" class="up">${CARD(410,84,360,230,'#f6f8fb','#13284d','White (anemic)',['solid organ, end-arterial','spleen, kidney, heart','dense tissue limits','hemorrhage: stays pale'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'loose + dual = red · solid + end-arterial = white')}</g>
</svg>`});

SC.push({title:'Infarct shape, necrosis and fate',steps:[
 "Arterial infarcts are typically wedge-shaped: the apex points at the occluded vessel and the base lies at the organ surface, mapping the territory that vessel supplied. A splenic or renal wedge on imaging is an infarct until proven otherwise.",
 "Most infarcts show coagulative necrosis, preserving tissue outlines at first. The brain is the exception: cerebral infarction undergoes liquefactive necrosis and eventually leaves a cystic cavity. Infected emboli produce septic infarcts that suppurate into abscesses.",
 "Healing follows the usual script: inflammation clears dead tissue and scar replaces it, with loss of function proportional to size and site. A small splenic wedge is a clue; a large myocardial or cerebral infarct is a catastrophe."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Wedge-shaped: apex at the vessel, base at the surface','t-h2','data-s="0"')}
<g data-s="0"><path d="M400 130 L240 340 L560 340 Z" fill="#f4b5ca" stroke="#b3243a" stroke-width="3"/>
${EMB(400,128,20)}${T(400,382,'occluded vessel at the apex','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(235,215,'coagulative: most organs','#e3ecf9','#1f4a8a',13)}${PILL(570,215,'liquefactive: brain','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(400,425,'septic infarct → abscess · healing by scar','#fde8eb','#b3243a',13)}</g>
</svg>`});

SC.push({title:'Prevention and treatment principles',steps:[
 "Prevention beats rescue. Mobilize patients early, use mechanical compression, and give pharmacologic prophylaxis with heparin or low molecular weight heparin when thrombotic risk outweighs bleeding risk, especially after surgery, trauma and during hospitalization.",
 "For established venous thromboembolism, anticoagulation with heparin, low molecular weight heparin or a direct oral anticoagulant prevents clot extension and recurrence while the body dissolves the clot. It does not instantly melt it. An inferior vena cava filter is reserved for patients who cannot be anticoagulated.",
 "High-risk pulmonary embolism with hypotension needs reperfusion: thrombolysis, catheter-directed therapy or surgical embolectomy. Arterial embolism needs anticoagulation, embolectomy or thrombolysis to save tissue, and treatment of the source, from atrial fibrillation to endocarditis. Match the therapy to the material and the physiology."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Prevent, anticoagulate, reperfuse when unstable','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Prevention',['early mobilization','compression','prophylactic heparin','when risk outweighs bleeding'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#e3ecf9','#1f4a8a','Anticoagulation',['stops extension + recurrence','body dissolves the clot','IVC filter only if','anticoagulation impossible'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Reperfusion',['high-risk PE: thrombolysis','catheter or surgical','embolectomy; treat','the embolic source'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'match therapy to material and physiology')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Delayed triad after femur fracture?','Fat embolism syndrome',"Checkpoint two. Pause and answer. First: one to three days after a femur fracture, hypoxemia, confusion and axillary petechiae appear. The answer: fat embolism syndrome, marrow fat plus free fatty acid endothelial injury. Treatment is supportive with early fracture fixation."],
 ['Collapse + DIC during delivery?','Amniotic fluid embolism',"Second: sudden hypoxemia, hypotension and disseminated intravascular coagulation during labor. The answer: amniotic fluid embolism, an anaphylactoid catastrophe needing aggressive cardiopulmonary support and blood products."],
 ['Blue toe, pulses present, after angiography?','Cholesterol embolization',"Third: a blue toe with palpable pulses, livedo and rising creatinine after angiography. The answer: cholesterol embolization from disrupted plaque occluding small vessels, not a large arterial occlusion."]]));

SC.push({title:'Summary: embolism at a glance',steps:[
 "Line it up. An embolus travels and lodges. Thromboembolism dominates: deep vein thrombosis to pulmonary embolism, saddle embolus causing acute right ventricular failure, and paradoxical crossing through a patent foramen ovale to the systemic side.",
 "Systemic arterial emboli come from atrial fibrillation, left ventricular mural thrombus, vegetations and aortic plaque. The non-thrombotic travelers each carry a signature: fat with its delayed triad, air with its air lock, amniotic fluid with collapse and DIC, septic with abscesses, cholesterol with blue toes and palpable pulses.",
 "Infarcts are red in loose, dual-supply tissue and white in solid, end-arterial organs, wedge-shaped, coagulative except in brain. Prevent with mobilization and prophylaxis, anticoagulate to stop extension, and reperfuse fast when physiology collapses."],
html:()=>TABLE('Embolism at a glance',['Piece','Key point','Remember'],[
 ['Venous','DVT → IVC → right heart → PE','proximal leg veins, the source',0],
 ['Saddle / paradoxical','RV failure; PFO right-to-left','shock; DVT plus stroke',0],
 ['Arterial sources','AF, LV thrombus, vegetations','aortic plaque; abrupt ischemia',1],
 ['Fat / air','delayed triad; RV air lock','fracture; lines and diving',1],
 ['Amniotic / septic','collapse + DIC; abscesses','labor; endocarditis',2],
 ['Cholesterol / infarct','blue toe, pulses present','red loose-dual, white solid-end',2]],
 'name the material, the route, and the physiology')});

const Q=[
 {q:"Most clinically significant pulmonary emboli originate from:",o:["Proximal deep veins of the leg or pelvis","The left atrial appendage","Aortic atherosclerotic plaque"],a:0,w:"Venous thromboembolism: proximal DVT fragments travel via the IVC and right heart to the pulmonary arteries. Left atrial and aortic sources cause systemic arterial emboli."},
 {q:"A saddle embolus is lethal mainly because it causes:",o:["Acute right ventricular failure and obstructive shock","Bronchospasm and air trapping","Left ventricular rupture"],a:0,w:"Obstruction at the pulmonary bifurcation abruptly raises RV afterload; the RV dilates, LV filling falls, and cardiac output collapses."},
 {q:"Paradoxical embolism requires:",o:["A right-to-left shunt such as a patent foramen ovale","A left-to-right shunt only","Mitral stenosis"],a:0,w:"A venous clot crosses to the arterial side through a PFO, ASD or pulmonary AV malformation when right-sided pressure rises."},
 {q:"The most common source of systemic arterial emboli is:",o:["Left heart: atrial fibrillation or LV mural thrombus","Calf vein thrombosis","Renal vein thrombosis"],a:0,w:"AF (left atrial appendage clot) and post-MI LV mural thrombus lead; vegetations and aortic plaque follow. Venous clots normally filter in the lungs."},
 {q:"Fat embolism syndrome typically appears:",o:["24–72 hours after long bone fracture, with hypoxemia, confusion and petechiae","Immediately at the moment of fracture, with a mill-wheel murmur","During labor, with DIC"],a:0,w:"The delayed triad is hypoxemia, neurologic signs and upper-body petechiae. Mill-wheel murmur is air embolism; labor collapse with DIC is amniotic fluid embolism."},
 {q:"Venous air embolism obstructs circulation by:",o:["An air lock in the right ventricle and outflow tract","Cholesterol crystals in small vessels","Uncleaved von Willebrand multimers"],a:0,w:"Air collects in the RV outflow, blocking ejection. Treatment: stop entry, 100% oxygen, left lateral head-down positioning, aspiration, hyperbaric oxygen for arterial gas."},
 {q:"Sudden hypoxemia, hypotension and DIC during labor suggest:",o:["Amniotic fluid embolism","Fat embolism","Cholesterol embolization"],a:0,w:"Amniotic fluid embolism is an anaphylactoid cardiopulmonary collapse with DIC in labor or immediately postpartum; treatment is aggressive support and blood products."},
 {q:"Blue toe with palpable pulses, livedo and rising creatinine after angiography indicates:",o:["Cholesterol embolization","Saddle pulmonary embolism","Paradoxical embolism"],a:0,w:"Cholesterol crystals from disrupted plaque occlude small vessels while large-vessel pulses remain; eosinophilia and kidney injury accompany it."},
 {q:"A white (anemic) infarct is expected in:",o:["Spleen or kidney: solid, end-arterial organs","Lung: loose tissue with dual supply","Ovary after venous torsion"],a:0,w:"Solid end-arterial organs give white infarcts. Loose dual-supply tissue and venous occlusion give red hemorrhagic infarcts."},
 {q:"Anticoagulation for pulmonary embolism works by:",o:["Preventing clot extension and recurrence while the body dissolves clot","Instantly dissolving the embolus","Replacing the need for reperfusion in shock"],a:0,w:"Heparin, LMWH and DOACs stop propagation; endogenous fibrinolysis clears clot. High-risk PE with hypotension needs thrombolysis, catheter therapy or embolectomy."}];
const V=[
 {t:"Collapse after hip surgery",s:"A 71-year-old woman, three days after hip replacement, suddenly becomes dyspneic, tachycardic and hypotensive at 78/40 mmHg, with distended neck veins and a swollen right leg. Bedside echo shows a dilated, hypokinetic right ventricle.",q:"What is the physiology and priority treatment?",o:["High-risk PE with acute RV failure; reperfusion with thrombolysis or embolectomy plus anticoagulation","Small PE; reassurance and mobilization","Fat embolism; supportive care only","Air embolism; hyperbaric oxygen","Amniotic fluid embolism; blood products"],a:0,w:["Postoperative DVT embolizing to the pulmonary arteries with hypotension and RV dilation is high-risk PE: restore flow fast with thrombolysis, catheter therapy or surgical embolectomy, with anticoagulation.","Hypotension and RV failure exclude a small, benign embolus.","Fat embolism follows fractures with a delayed triad of hypoxemia, confusion and petechiae, without this obstructive shock picture.","No line or diving exposure; hyperbaric oxygen treats arterial gas embolism.","She is not in labor and has no DIC hemorrhage."]},
 {t:"Confusion a day after a femur fracture",s:"A 24-year-old man with a comminuted femur fracture from a motorcycle crash is stable initially. Thirty-six hours later he is hypoxemic, confused, and has petechiae in both axillae and conjunctivae.",q:"Most likely diagnosis?",o:["Fat embolism syndrome","Septic embolism from endocarditis","Cholesterol embolization","Paradoxical embolism","Amniotic fluid embolism"],a:0,w:["Delayed hypoxemia, neurologic signs and upper-body petechiae after a long bone fracture is the fat embolism syndrome triad; treatment is supportive with early fracture stabilization.","No fever, murmur or vegetation story; septic emboli cause infarcts and abscesses.","Cholesterol emboli follow plaque disruption or angiography, with blue toes and livedo.","Paradoxical embolism is a venous clot crossing a right-to-left shunt causing arterial events such as stroke.","Amniotic fluid embolism occurs in labor with collapse and DIC."]},
 {t:"Stroke with a swollen leg",s:"A 45-year-old woman develops sudden left-sided weakness. Brain imaging shows an embolic-appearing infarct. She also has a painful swollen right calf, and CT shows a pulmonary embolism. Echocardiography with bubble study shows right-to-left shunting.",q:"What mechanism links her findings?",o:["Paradoxical embolism through a patent foramen ovale","Left atrial appendage thrombus from atrial fibrillation","Septic embolism from a valve vegetation","Cholesterol embolization after angiography","Tumor embolism from renal cell carcinoma"],a:0,w:["Venous thrombosis plus PE raising right-sided pressure, with a right-to-left shunt and an arterial stroke, is paradoxical embolism through a PFO.","AF could cause stroke but does not explain DVT, PE and demonstrated right-to-left shunting.","No fever or vegetation is described; septic emboli would suggest endocarditis.","No angiography or blue toe/livedo picture is given.","No renal mass or IVC tumor is described, and tumor emboli do not explain the shunt."]},
 {t:"Blue toes after catheterization",s:"A 68-year-old man undergoes coronary angiography. Five days later he has painful blue toes with palpable pedal pulses, livedo reticularis on both legs, creatinine rising from 1.0 to 2.4 mg/dL, and peripheral eosinophilia.",q:"Most likely diagnosis?",o:["Cholesterol embolization from disrupted aortic plaque","Acute arterial thromboembolism occluding the femoral artery","Fat embolism syndrome","Heparin-induced thrombocytopenia with thrombosis","Septic embolism"],a:0,w:["After catheter manipulation of atherosclerotic aorta: blue toes with preserved pulses, livedo, kidney injury and eosinophilia are cholesterol embolization into small vessels.","A large arterial occlusion would abolish pedal pulses and cause a cold, pale, pulseless limb.","Fat embolism follows long bone fracture with hypoxemia, confusion and petechiae.","HIT causes platelet fall and thrombosis 5–10 days after heparin, but pulses would be lost in a large clot and eosinophilia/livedo point elsewhere.","Septic emboli come from endocarditis vegetations with fever and abscesses."]}];
ANIM.lesson({slug:"embolism",audio:1,les:["p-hemostasis"],title:"4.5 Embolism: when clots travel",crumb:"Pathology · Hemostasis",
 lede:"Embolism from mechanism to emergency: thromboembolism from deep vein thrombosis to pulmonary embolism, saddle embolus and acute right ventricular failure, paradoxical embolism through a patent foramen ovale, systemic arterial sources, and the non-thrombotic travelers — fat, air, amniotic fluid, tumor, septic and cholesterol emboli — plus red versus white infarction and prevention and treatment principles.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Definition</td><td>Material travels and lodges where the vessel narrows; thromboembolism is most common</td></tr>
<tr><td>Venous route</td><td>Proximal leg/pelvic DVT → IVC → right atrium/ventricle → pulmonary arteries; lungs act as a filter</td></tr>
<tr><td>PE spectrum</td><td>Silent or pleuritic pain/hemoptysis → sudden dyspnea, tachycardia, hypoxemia → RV failure and obstructive shock; CT pulmonary angiography confirms, D-dimer excludes only at low/intermediate probability</td></tr>
<tr><td>Saddle PE</td><td>Straddles the pulmonary bifurcation; acute cor pulmonale: RV dilates, septum bows left, LV filling and output fall</td></tr>
<tr><td>Paradoxical</td><td>Venous clot crosses a PFO/ASD/pulmonary AV malformation when right-sided pressure rises; DVT or PE plus stroke</td></tr>
<tr><td>Arterial sources</td><td>Atrial fibrillation, LV mural thrombus post-MI, valve vegetations/prostheses, aortic plaque; abrupt ischemia without collaterals</td></tr>
<tr><td>Fat</td><td>Long bone/pelvic fracture; delayed 24–72 h triad: hypoxemia, confusion, upper-body petechiae; supportive care, early fixation</td></tr>
<tr><td>Air</td><td>Lines/surgery/trauma: RV air lock, mill-wheel murmur; arterial gas and decompression nitrogen threaten brain/coronaries; stop entry, 100% O2, positioning/aspiration, hyperbaric oxygen</td></tr>
<tr><td>Amniotic fluid</td><td>Labor/delivery: sudden hypoxemia, hypotension, seizures, then DIC and hemorrhage; aggressive support, blood products, deliver</td></tr>
<tr><td>Tumor / septic</td><td>Renal cell into IVC, hepatocellular into hepatic veins; endocarditis vegetations → infarcts, abscesses, mycotic aneurysms, Janeway lesions</td></tr>
<tr><td>Cholesterol</td><td>Plaque disruption, often post-angiography: livedo, blue toe with palpable pulses, kidney injury, eosinophilia</td></tr>
<tr><td>Infarction</td><td>Red: loose tissue, dual supply (lung, gut), venous occlusion/torsion, reperfusion. White: solid end-arterial organs (spleen, kidney, heart). Wedge-shaped; coagulative necrosis except liquefactive in brain; septic infarct → abscess</td></tr>
<tr><td>Prevention / treatment</td><td>Mobilize, compress, prophylactic heparin when risk outweighs bleeding; anticoagulation stops extension/recurrence (IVC filter only if anticoagulation impossible); high-risk PE needs thrombolysis, catheter therapy or embolectomy; treat the source</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Name three things:</b> the material (clot, fat, air, fluid, tumor, septic, cholesterol), the route (venous, arterial, paradoxical), and the physiology (ischemia, RV failure, DIC).</div>
<div class="pearl"><b>Signature pairs:</b> DVT + stroke = paradoxical via PFO · blue toe + palpable pulses = cholesterol · collapse + DIC in labor = amniotic fluid · delayed triad after fracture = fat.</div>
<div class="pearl"><b>Red vs white in one breath:</b> loose tissue or dual supply bleeds into the infarct (red); solid end-arterial organs stay pale (white); brain liquefies, the rest coagulate.</div></div>`,quiz:Q,cases:V});
