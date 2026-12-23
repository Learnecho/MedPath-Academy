/* Animated lesson: Pulmonary vascular disease, edema and ARDS (MedPath Pathology, respiratory). Original content. */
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
const ALV=(x,y,fill='#e3ecf9',wall='#1f4a8a')=>`<g transform="translate(${x} ${y})"><circle cx="0" cy="0" r="78" fill="${fill}" stroke="${wall}" stroke-width="4"/><path d="M-78 0 A78 78 0 0 1 78 0" fill="none" stroke="#b3243a" stroke-width="10" opacity=".65"/><circle cx="-28" cy="18" r="13" fill="#fff" opacity=".85"/><circle cx="24" cy="34" r="17" fill="#fff" opacity=".7"/><circle cx="34" cy="-24" r="10" fill="#fff" opacity=".8"/></g>`;

SC.push({title:'Pulmonary edema: pressure versus permeability',steps:[
 "Pulmonary edema is excess fluid in the lung interstitium and airspaces, and it has two great mechanisms. In cardiogenic, or hydrostatic, edema, raised pulmonary venous pressure pushes relatively protein-poor fluid across an intact alveolar-capillary membrane. Left heart failure and mitral stenosis are the classic drivers.",
 "In permeability edema, the membrane itself is injured, so protein-rich fluid and inflammatory cells leak even at normal pressures. That is the edema of acute respiratory distress syndrome, after sepsis, aspiration, pneumonia, trauma or pancreatitis. The fluid is exudative because the barrier, not the pressure, has failed.",
 "The distinction matters because treatment and prognosis differ: unload the failing heart and remove fluid in hydrostatic edema; treat the underlying injury and support gas exchange gently in permeability edema. Mixed pictures occur, so pressure clues, cardiac findings and the clinical trigger must be read together."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Edema: high pressure or leaky barrier?','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#e3ecf9','#1f4a8a','Cardiogenic / hydrostatic',['raised venous pressure','intact membrane','protein-poor fluid','left failure, mitral stenosis'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#fde8eb','#b3243a','Permeability / ARDS type',['injured alveolar barrier','normal pressure can leak','protein-rich fluid, cells','sepsis, aspiration, trauma'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'pressure pushes; injury lets protein through')}</g>
</svg>`});

SC.push({title:'Chronic congestion and heart failure cells',steps:[
 "Acute hydrostatic edema fills alveoli with pale pink, frothy, protein-poor fluid, producing breathlessness, orthopnea, crackles and pink frothy sputum when severe. Interstitial fluid thickens septa and cuffs airways and vessels, stiffening the lung before alveoli fully flood.",
 "With chronic passive congestion, capillaries stay engorged and leak small numbers of red blood cells into alveoli. Alveolar macrophages ingest those red cells and store the iron as hemosiderin, becoming heart failure cells: golden-brown, iron-laden macrophages that testify to long-standing left-sided congestion.",
 "Over time the interstitium fibroses, septa thicken, and the lung becomes firm and brown: brown induration. So brown pigment in alveolar macrophages means old hemorrhage from congestion, and it points back to chronic left heart failure or mitral stenosis, not to a primary lung disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chronic congestion leaves iron behind','t-h2','data-s="0"')}
<g data-s="0">${ALV(205,205,'#fde8eb','#b3243a')}${T(205,330,'pink frothy fluid, crackles, orthopnea','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'red cells leak into alveoli','#fff4d6','#7a5400',13)}${PILL(565,205,'macrophages store hemosiderin','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'heart failure cells; brown induration','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'hemosiderin macrophages = chronic left-sided congestion')}</g>
</svg>`});

SC.push({title:'Pulmonary embolism: where clots come from',steps:[
 "Most clinically significant pulmonary emboli are fragments of deep venous thrombosis, usually from proximal veins of the leg or pelvis, that travel through the inferior vena cava and right heart into the pulmonary arteries. The embolus is the traveler; the leg vein is usually the birthplace.",
 "Venous thrombosis follows Virchow triad: stasis from immobility, surgery, long travel or heart failure; endothelial injury from trauma or catheters; and hypercoagulability from cancer, pregnancy, estrogen, inherited thrombophilia or antiphospholipid syndrome. Several factors usually stack in one patient.",
 "Small emboli may be silent or cause pleuritic pain and breathlessness. Recurrent small emboli can organize and scar pulmonary arteries, raising pulmonary pressure over time. A single large embolus is a different emergency, because it obstructs outflow from the right ventricle all at once."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'PE usually starts as proximal leg DVT','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Source',['proximal leg or pelvic','deep vein thrombosis','via IVC and right heart','into pulmonary arteries'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Virchow triad',['stasis: immobility','endothelial injury','hypercoagulability','cancer, estrogen, pregnancy'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Fates',['small: silent or pleuritic','recurrent: scarring,','raised pulmonary pressure','large: right heart strain'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'stasis + injury + hypercoagulability')}</g>
</svg>`});

SC.push({title:'Saddle embolus, Hampton hump, Westermark, infarction',steps:[
 "A saddle embolus straddles the bifurcation of the main pulmonary artery and can abruptly obstruct flow to both lungs. The right ventricle faces a sudden afterload it cannot overcome, dilates and fails, left ventricular filling falls, and obstructive shock or sudden death follows. Size and speed kill here.",
 "Imaging signs have names. Westermark sign is focal lucency from oligemia, too little blood beyond the obstruction. Hampton hump is a peripheral, dome-shaped opacity, the shadow of hemorrhagic infarction. Both are classic but insensitive; computed tomography pulmonary angiography is the usual definitive test.",
 "Infarction is the exception, not the rule, because lung tissue also receives bronchial arterial blood. When infarction occurs, often with left heart failure or poor collateral flow, it is hemorrhagic: a red, wedge-shaped, pleural-based lesion with its apex toward the hilum, causing pleuritic pain and hemoptysis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Big clot, blocked outflow, red wedge','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Saddle embolus',['straddles bifurcation','sudden RV afterload','RV dilation and failure','obstructive shock'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Named signs',['Westermark: focal lucency','oligemia beyond clot','Hampton hump: dome','peripheral opacity'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Infarction',['uncommon: bronchial flow','red hemorrhagic wedge','pleural base, hilar apex','pleuritic pain, hemoptysis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'Hampton hump = infarct; Westermark = oligemia')}</g>
</svg>`});

SC.push({title:'Fat, amniotic fluid and air embolism',steps:[
 "Fat embolism follows long-bone fractures, especially femur and pelvis, or orthopedic instrumentation that forces marrow fat into veins. The classic triad appears one to three days later: hypoxemia and respiratory distress, neurologic confusion, and a petechial rash, often axillary and conjunctival. Fat globules obstruct and chemically injure capillaries.",
 "Amniotic fluid embolism is a catastrophic obstetric event during labor or soon after delivery: sudden hypoxemia, cardiovascular collapse and disseminated intravascular coagulation with hemorrhage. Fetal material entering maternal veins triggers intense pulmonary vasoconstriction, right heart failure and a consumptive coagulopathy.",
 "Air embolism enters through open veins, central lines, surgery or diving injury, and froths in the right heart and pulmonary outflow, obstructing flow; a large volume can be fatal, and air crossing to the arterial side can stroke the brain. Three non-clot emboli: fat with a triad, amniotic fluid with collapse and DIC, air with froth."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Non-clot emboli: fat, amniotic fluid, air','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Fat embolism',['long-bone fracture','hypoxemia, confusion','petechial rash','one to three days later'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Amniotic fluid',['labor or delivery','sudden collapse, hypoxia','DIC with hemorrhage','right heart failure'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Air embolism',['open veins, lines, diving','froth obstructs outflow','right heart failure','arterial air can stroke'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'fat triad; amniotic collapse + DIC; air froth')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Protein-poor edema, raised venous pressure?','Cardiogenic hydrostatic edema',"Checkpoint one. Pause and answer. First: pulmonary edema with protein-poor fluid and raised pulmonary venous pressure from left heart failure. Which mechanism? The answer: cardiogenic hydrostatic edema, pressure pushing fluid across an intact membrane."],
 ['Golden-brown hemosiderin macrophages in alveoli?','Heart failure cells: chronic congestion',"Second: alveolar macrophages stuffed with golden-brown hemosiderin. What are they and what do they mean? The answer: heart failure cells, marking chronic passive congestion with red cell leakage, as in long-standing left heart failure or mitral stenosis."],
 ['After femur fracture: hypoxia, confusion, petechiae?','Fat embolism syndrome',"Third: one to three days after a femur fracture, a patient develops hypoxemia, confusion and a petechial rash. Diagnosis? The answer: fat embolism syndrome, the classic triad after long-bone fracture."]]));

SC.push({title:'Pulmonary hypertension: groups and causes',steps:[
 "Pulmonary hypertension is raised pressure in the pulmonary arteries, and grouping by cause organizes the search. Group one, pulmonary arterial hypertension, includes idiopathic and heritable disease, connective tissue disease, HIV, portal hypertension, congenital heart disease and certain drugs. The small pulmonary arteries themselves remodel and narrow.",
 "Group two is left heart disease: left ventricular failure and mitral or aortic valve disease raise pulmonary venous pressure backward. Group three is lung disease and hypoxia: chronic obstructive pulmonary disease, interstitial lung disease, sleep apnea and high altitude, where hypoxic vasoconstriction and capillary loss raise resistance.",
 "Group four is chronic thromboembolic disease, organized clot that never cleared. Group five gathers miscellaneous causes such as sarcoidosis, hematologic and metabolic disorders. The grouping is practical: left heart and lung causes are common, and each group points to different treatment."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pulmonary hypertension, grouped by cause','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Group 1: arterial',['idiopathic, heritable','connective tissue, HIV','portal, congenital, drugs','small arteries remodel'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Groups 2 and 3',['2: left heart disease','valve disease, LV failure','3: lung disease, hypoxia','COPD, ILD, sleep apnea'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Groups 4 and 5',['4: chronic thromboembolic','organized uncleared clot','5: miscellaneous','sarcoid, blood, metabolic'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'arterial, left heart, lung, clot, miscellaneous')}</g>
</svg>`});

SC.push({title:'Plexiform lesions, cor pulmonale, Eisenmenger pointer',steps:[
 "In severe pulmonary arterial hypertension, small arteries show medial hypertrophy, intimal fibrosis and, in advanced disease, plexiform lesions: tangled, glomerulus-like tufts of proliferating endothelial channels within dilated arterial branches. Plexiform lesions signal severe, often irreversible vascular remodeling, classically in idiopathic disease.",
 "Whatever the group, sustained pulmonary hypertension loads the right ventricle. It hypertrophies, then dilates and fails: cor pulmonale, right heart failure caused by lung or pulmonary vascular disease. Signs are raised jugular venous pressure, hepatomegaly, peripheral edema and a loud pulmonary second sound, with clear lungs unless the cause is left-sided.",
 "A pointer to congenital disease: a large left-to-right shunt, such as a ventricular septal defect, can over years remodel pulmonary arteries until resistance exceeds systemic, the shunt reverses to right-to-left, and cyanosis appears. That reversal is Eisenmenger syndrome, and closing the defect then becomes harmful."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Remodelled arteries, strained right heart','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Plexiform lesions',['tangled endothelial tufts','glomerulus-like channels','severe arterial remodeling','often irreversible'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Cor pulmonale',['RV hypertrophy, dilation','right heart failure','raised JVP, edema','loud pulmonary S2'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Eisenmenger pointer',['large left-to-right shunt','pulmonary resistance rises','shunt reverses, cyanosis','do not close the defect'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'plexiform = severe; cor pulmonale = RV failure')}</g>
</svg>`});

SC.push({title:'ARDS: the Berlin concept and its causes',steps:[
 "Acute respiratory distress syndrome is acute, diffuse, inflammatory lung injury causing permeability edema and severe hypoxemia that is not fully explained by cardiac failure or fluid overload. The Berlin definition ties it together: onset within a week of a known insult, bilateral opacities on imaging, and impaired oxygenation despite positive pressure support.",
 "Causes split by route. Direct lung injury includes pneumonia, aspiration of gastric contents and pulmonary contusion. Indirect injury arrives through the bloodstream: sepsis, major trauma, pancreatitis, burns and transfusion reactions. Sepsis and aspiration are among the most common triggers in practice.",
 "The key bedside contrast is with cardiogenic edema: in ARDS the edema is protein-rich from a leaky barrier, filling pressures are not the driver, and hypoxemia is stubborn. Berlin is a clinical concept, not a biopsy; diffuse alveolar damage is the tissue pattern most often underneath."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ARDS: acute leaky lungs, bilateral, hypoxemic','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Berlin concept',['within a week of insult','bilateral opacities','impaired oxygenation','not explained by heart'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Direct injury',['pneumonia','aspiration','pulmonary contusion','inhalation injury'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Indirect injury',['sepsis','major trauma','pancreatitis, burns','transfusion reactions'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'sepsis and aspiration lead the trigger list')}</g>
</svg>`});

SC.push({title:'Diffuse alveolar damage and hyaline membranes',steps:[
 "The histologic pattern of ARDS is diffuse alveolar damage. The alveolar-capillary barrier is injured on both sides: capillary endothelium leaks and the thin type one pneumocytes that line most of the alveolar surface die and slough. Protein-rich fluid, fibrin and cell debris flood the airspaces.",
 "That exudate condenses along alveolar walls as eosinophilic hyaline membranes, the microscopic hallmark of the early exudative phase. Hyaline membranes are not a disease by themselves; they are the visible residue of leaked plasma proteins and necrotic epithelial cells plastered onto denuded alveolar walls.",
 "Repair falls to type two pneumocytes, the surfactant-producing cells, which proliferate and line the alveoli, later differentiating toward type one cells. Surfactant loss in the meantime raises surface tension and promotes alveolar collapse, compounding the shunt. Type one dies, type two rebuilds."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Diffuse alveolar damage: membranes form','t-h2','data-s="0"')}
<g data-s="0">${ALV(205,205,'#fff4d6','#7a5400')}${T(205,330,'protein-rich fluid floods alveoli','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'type I pneumocytes die and slough','#fff4d6','#7a5400',13)}${PILL(565,205,'hyaline membranes line alveolar walls','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'type II pneumocytes proliferate to repair','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'type I injury, hyaline membranes, type II repair')}</g>
</svg>`});

SC.push({title:'ARDS phases, shunt physiology, gentle ventilation',steps:[
 "ARDS evolves through phases. The exudative phase, the first week or so, is leak, edema, hyaline membranes and neutrophilic inflammation. The proliferative phase follows, with type two pneumocyte hyperplasia, organizing exudate and early repair. Some patients progress to a fibrotic phase with collagen deposition and distorted architecture.",
 "Physiology explains the stubborn hypoxemia: flooded and collapsed alveoli are perfused but not ventilated, creating intrapulmonary shunt. Blood passes without picking up oxygen, so raising inspired oxygen helps little; that is refractory hypoxemia. Stiff, heavy lungs also demand high pressures to inflate.",
 "Support therefore aims to avoid adding ventilator injury to injured lung: low tidal volume ventilation scaled to predicted body weight, limited plateau pressures, and positive end-expiratory pressure to recruit alveoli, while treating the underlying cause. Gentle ventilation saves lives in ARDS; large tidal volumes stretch and worsen the damage."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Phases, shunt, and gentle ventilation','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Phases',['exudative: leak, membranes','proliferative: type II repair','fibrotic: collagen,','distorted architecture'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Shunt physiology',['perfused, not ventilated','flooded, collapsed alveoli','refractory hypoxemia','oxygen alone helps little'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Support',['low tidal volume','by predicted body weight','PEEP recruits alveoli','treat the cause'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'shunt makes hypoxemia refractory; ventilate gently')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Plexiform lesions indicate?','Severe pulmonary arterial remodeling',"Checkpoint two. Pause and answer. First: tangled glomerulus-like endothelial tufts in small pulmonary arteries. What do they indicate? The answer: plexiform lesions of severe, often irreversible pulmonary arterial hypertension."],
 ['ARDS biopsy pattern and hallmark?','Diffuse alveolar damage, hyaline membranes',"Second: what tissue pattern underlies most ARDS, and what is its early microscopic hallmark? The answer: diffuse alveolar damage, with eosinophilic hyaline membranes lining alveolar walls in the exudative phase."],
 ['Why does oxygen fail in ARDS, and what ventilation helps?','Shunt; low tidal volume ventilation',"Third: why does raising inspired oxygen barely help in ARDS, and what ventilator strategy improves survival? The answer: perfused but unventilated alveoli create shunt with refractory hypoxemia; low tidal volume ventilation by predicted body weight limits further injury."]]));

SC.push({title:'Atelectasis: resorption, compression, contraction',steps:[
 "Atelectasis is collapse of lung tissue with loss of volume, and mediastinal structures shift toward the collapsed side. Resorption atelectasis follows complete airway obstruction, by a mucus plug, foreign body or tumor: air distal to the block is absorbed into blood and the segment collapses.",
 "Compression atelectasis is squeezed from outside: pleural effusion, pneumothorax, a large mass or raised diaphragm compresses lung and pushes air out. Here the mediastinum may shift away if the pleural process is large, the opposite direction from pure collapse, a useful bedside contrast.",
 "Contraction atelectasis is scarring: fibrosis contracts and prevents full expansion, as in fibrosing lung disease or old tuberculosis. A pointer to the newborn: neonatal respiratory distress from surfactant deficiency is atelectasis at microscopic scale, which is why surfactant and positive pressure help premature infants."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Atelectasis: blocked, squeezed, or scarred','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Resorption',['airway obstruction','plug, foreign body, tumor','distal air absorbed','shift toward collapse'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Compression',['pleural effusion','pneumothorax, mass','lung squeezed from outside','shift may go away'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Contraction',['fibrosis contracts lung','old TB, fibrosing disease','newborn pointer:','surfactant deficiency'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'obstruction resorbs; effusion compresses; scar contracts')}</g>
</svg>`});

SC.push({title:'Diffuse alveolar hemorrhage, Goodpasture pointer, PVOD',steps:[
 "Diffuse alveolar hemorrhage is bleeding into airspaces from injured alveolar capillaries, presenting with hemoptysis, falling hemoglobin, diffuse infiltrates and hypoxemia; hemosiderin-laden macrophages later mark the bleeding. Causes include small-vessel vasculitis and anti-glomerular basement membrane disease.",
 "That last cause is the Goodpasture pointer: autoantibodies against type four collagen in alveolar and glomerular basement membranes cause pulmonary hemorrhage with rapidly progressive glomerulonephritis. Lung plus kidney bleeding together should trigger that antibody test, because plasma exchange and immunosuppression are time-critical.",
 "Finally, pulmonary veno-occlusive disease is a rare trap: small pulmonary veins fibrose and obstruct, so pulmonary hypertension and edema coexist with a normal left heart and normal wedge pressure, and vasodilators can worsen edema by pushing more flow against blocked veins. Post-capillary block, pre-capillary numbers."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bleeding alveoli, and a venous trap','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Alveolar hemorrhage',['hemoptysis, anemia','diffuse infiltrates','capillary injury','vasculitis causes'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Goodpasture pointer',['anti-GBM antibodies','type IV collagen target','lung hemorrhage plus','rapid glomerulonephritis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Veno-occlusive disease',['small pulmonary veins','fibrose and obstruct','edema, normal wedge','vasodilators worsen it'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'lung + kidney bleeding: test anti-GBM')}</g>
</svg>`});

SC.push({title:'Sorting the breathless, hypoxemic lung',steps:[
 "Sort by mechanism. Wet lungs with raised venous pressure, orthopnea and a failing left heart are hydrostatic edema, and hemosiderin heart failure cells mark its chronic form. Wet lungs after sepsis, aspiration, trauma or pancreatitis, with bilateral opacities and refractory hypoxemia, are ARDS from diffuse alveolar damage.",
 "Blocked vessels sort separately: sudden pleuritic pain, tachycardia and right heart strain suggest pulmonary embolism from leg deep vein thrombosis, while fat, amniotic fluid and air each carry their setting and signature. Chronic pressure overload remodels arteries, forms plexiform lesions in severe arterial disease, and ends in cor pulmonale.",
 "Collapsed and bleeding lungs complete the map: obstruction resorbs, effusion compresses and scar contracts in atelectasis; capillary injury bleeds in diffuse alveolar hemorrhage, with Goodpasture disease when kidney and lung bleed together. Mechanism first, and the names fall into place."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sort by mechanism: wet, blocked, collapsed, bleeding','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Wet lungs',['hydrostatic: high pressure','heart failure cells chronic','ARDS: leaky barrier','refractory shunt hypoxia'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Blocked vessels',['PE from leg DVT','fat, amniotic, air','plexiform remodeling','cor pulmonale'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Collapsed / bleeding',['resorption, compression','contraction atelectasis','alveolar hemorrhage','Goodpasture lung + kidney'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'mechanism first, names second')}</g>
</svg>`});

SC.push({title:'Summary: pulmonary vascular disease, edema and ARDS',steps:[
 "Line it up. Edema is hydrostatic when venous pressure pushes protein-poor fluid across an intact membrane, chronic congestion leaving hemosiderin heart failure cells and brown induration; edema is permeability when injury leaks protein-rich fluid, the ARDS pattern. Pressure or barrier: ask that first.",
 "Emboli mostly travel from proximal leg deep veins under Virchow triad; saddle embolus obstructs both lungs and fails the right ventricle, Westermark shows oligemia, Hampton hump marks red wedge infarction. Fat brings hypoxia, confusion and petechiae; amniotic fluid brings collapse and DIC; air froths and obstructs.",
 "Pulmonary hypertension groups by cause: arterial, left heart, lung and hypoxia, chronic clot, miscellaneous; plexiform lesions mark severe arterial remodeling and cor pulmonale is its right heart price. ARDS is Berlin-concept bilateral leaky lungs over diffuse alveolar damage, hyaline membranes, type two repair, shunt physiology and low tidal volume support."],
html:()=>TABLE('Pulmonary vascular disease and ARDS at a glance',['Piece','Mechanism','Signature'],[
 ['Cardiogenic edema','raised venous pressure','protein-poor; heart failure cells',0],
 ['ARDS edema','permeability, DAD','protein-rich; hyaline membranes',0],
 ['Pulmonary embolism','proximal DVT, Virchow','saddle, Hampton, Westermark',1],
 ['Fat / amniotic / air','marrow, fetal material, gas','triad; collapse + DIC; froth',1],
 ['Pulmonary hypertension','groups 1–5 by cause','plexiform lesions; cor pulmonale',2],
 ['Atelectasis / hemorrhage','blocked, squeezed, scarred; capillary injury','volume loss; Goodpasture pointer',2]],
 'pressure or barrier, clot or collapse: mechanism first')});

const Q=[
 {
  "q": "Cardiogenic pulmonary edema differs from ARDS edema because it is:",
  "o": [
   "Protein-poor fluid pushed by raised venous pressure across an intact membrane",
   "Protein-rich fluid leaking through an injured barrier at normal pressure",
   "Blood filling alveoli from capillary vasculitis",
   "Airless collapse from airway obstruction",
   "Fat globules obstructing pulmonary capillaries"
  ],
  "a": 0,
  "w": "Correct: hydrostatic edema is protein-poor, driven by raised pulmonary venous pressure in left heart failure or mitral stenosis."
 },
 {
  "q": "Heart failure cells in alveoli are macrophages containing:",
  "o": [
   "Hemosiderin from chronic congestion with red cell leakage",
   "Fat globules from marrow embolism",
   "Hyaline membrane fragments",
   "Amniotic squames",
   "Uric acid crystals"
  ],
  "a": 0,
  "w": "Correct: chronic passive congestion leaks red cells; macrophages store iron as golden-brown hemosiderin."
 },
 {
  "q": "Most large pulmonary emboli originate from:",
  "o": [
   "Proximal deep veins of the leg or pelvis",
   "The left atrial appendage",
   "Aortic atherosclerotic plaque",
   "Pulmonary veins",
   "Coronary arteries"
  ],
  "a": 0,
  "w": "Correct: proximal DVT fragments travel via the IVC and right heart to the pulmonary arteries."
 },
 {
  "q": "A saddle embolus is lethal mainly because it causes:",
  "o": [
   "Acute right ventricular failure and obstructive shock",
   "Bronchospasm and air trapping",
   "Left ventricular rupture",
   "Diffuse alveolar hemorrhage",
   "Surfactant deficiency"
  ],
  "a": 0,
  "w": "Correct: obstruction at the pulmonary bifurcation abruptly raises RV afterload; the RV dilates, LV filling falls and output collapses."
 },
 {
  "q": "Hampton hump and Westermark sign are, respectively:",
  "o": [
   "Peripheral dome-shaped infarct opacity and focal lucency from oligemia",
   "Focal lucency and a dome-shaped opacity",
   "Hilar enlargement and pleural effusion",
   "Cavitating nodules and pneumothorax",
   "Bat-wing edema and Kerley lines"
  ],
  "a": 0,
  "w": "Correct: Hampton hump shadows hemorrhagic infarction; Westermark sign is oligemic lucency beyond the clot."
 },
 {
  "q": "Hypoxemia, confusion and petechial rash 1–3 days after femur fracture indicate:",
  "o": [
   "Fat embolism syndrome",
   "Amniotic fluid embolism",
   "Air embolism",
   "Goodpasture syndrome",
   "Pulmonary veno-occlusive disease"
  ],
  "a": 0,
  "w": "Correct: marrow fat entering veins after long-bone fracture gives the classic triad of hypoxia, neurologic change and petechiae."
 },
 {
  "q": "Plexiform lesions in small pulmonary arteries indicate:",
  "o": [
   "Severe pulmonary arterial hypertension with advanced remodeling",
   "Acute bacterial endocarditis",
   "Resorption atelectasis",
   "Diffuse alveolar damage",
   "Chronic passive congestion"
  ],
  "a": 0,
  "w": "Correct: tangled glomerulus-like endothelial tufts mark severe, often irreversible pulmonary arterial remodeling."
 },
 {
  "q": "The histologic hallmark of early ARDS (diffuse alveolar damage) is:",
  "o": [
   "Eosinophilic hyaline membranes lining alveolar walls",
   "Hemosiderin-laden macrophages",
   "Plexiform arterial lesions",
   "Red wedge-shaped infarction",
   "Noncaseating granulomas"
  ],
  "a": 0,
  "w": "Correct: leaked protein, fibrin and necrotic type I cell debris condense as hyaline membranes in the exudative phase."
 },
 {
  "q": "Hypoxemia in ARDS is refractory to supplemental oxygen mainly because of:",
  "o": [
   "Intrapulmonary shunt: perfused but unventilated flooded alveoli",
   "Hypoventilation from airway obstruction",
   "Low inspired oxygen at altitude",
   "Anemia reducing oxygen content",
   "Right-to-left shunt through a patent foramen ovale alone"
  ],
  "a": 0,
  "w": "Correct: blood perfusing flooded, collapsed alveoli never contacts gas, so raising inspired oxygen helps little."
 },
 {
  "q": "Compression atelectasis is caused by:",
  "o": [
   "Pleural effusion or pneumothorax squeezing lung from outside",
   "A mucus plug obstructing a bronchus",
   "Fibrosis contracting the lung",
   "Surfactant deficiency in a premature newborn",
   "A saddle pulmonary embolus"
  ],
  "a": 0,
  "w": "Correct: pleural fluid, air or a mass compresses lung and expels air."
 }
];
const V=[
 {s:"A 72-year-old woman with severe mitral stenosis has progressive orthopnea, crackles and pink frothy sputum. Imaging shows bilateral perihilar opacities and pleural effusions. At autopsy in a similar chronic case, alveoli contain golden-brown pigment-laden macrophages.",q:"Best mechanism and cell identification?",o:["Hydrostatic edema; heart failure cells with hemosiderin","Permeability edema; type II pneumocyte hyperplasia","Alveolar hemorrhage; anti-GBM disease","Fat embolism; marrow fat globules","Compression atelectasis; collapsed alveoli"],a:0,w:["Correct: raised pulmonary venous pressure pushes protein-poor fluid; chronic red cell leakage leaves hemosiderin-laden heart failure cells.","Permeability edema follows barrier injury such as sepsis or aspiration, not mitral stenosis.","Anti-GBM disease bleeds into alveoli with glomerulonephritis, not chronic orthopnea from mitral stenosis.","Fat embolism follows long-bone fracture with hypoxia, confusion and petechiae.","Compression atelectasis is squeezed lung from effusion or pneumothorax, not frothy edema."]},
 {s:"A 64-year-old man ten days after hip surgery develops sudden dyspnea, pleuritic pain, tachycardia and hypotension. CT shows a large embolus straddling the pulmonary artery bifurcation with right ventricular dilation. One peripheral dome-shaped opacity is present.",q:"Best interpretation?",o:["Saddle pulmonary embolism with RV failure; Hampton hump infarct","ARDS with hyaline membranes","Fat embolism syndrome","Cardiogenic edema with heart failure cells","Eisenmenger syndrome"],a:0,w:["Correct: postoperative DVT embolized to a saddle position, obstructing outflow and straining the RV; the dome opacity is Hampton hump.","ARDS is bilateral permeability edema after an insult such as sepsis, not a saddle clot.","Fat embolism follows long-bone fracture with confusion and petechiae, usually within days.","Cardiogenic edema is hydrostatic with orthopnea and protein-poor fluid.","Eisenmenger syndrome is reversed congenital shunt with cyanosis over years."]},
 {s:"A 45-year-old woman with septic shock from pneumonia develops severe hypoxemia within two days. Imaging shows bilateral opacities not explained by cardiac failure. Oxygen barely improves saturation despite high inspired oxygen. She is intubated.",q:"Best diagnosis and ventilator principle?",o:["ARDS from diffuse alveolar damage; low tidal volume ventilation","Cardiogenic edema; large tidal volumes","Pulmonary embolism; thrombolysis for saddle clot","Atelectasis; bronchoscopy for mucus plug","Goodpasture syndrome; plasma exchange"],a:0,w:["Correct: sepsis-triggered permeability edema with shunt physiology is ARDS; low tidal volume by predicted body weight limits ventilator injury.","Cardiac failure does not explain the picture, and large tidal volumes worsen ARDS.","No saddle embolus or RV obstruction is described.","Collapse from a plug would be lobar volume loss, not bilateral refractory hypoxemia.","No alveolar hemorrhage or glomerulonephritis is described."]},
 {s:"A 28-year-old man has hemoptysis, diffuse infiltrates, falling hemoglobin and rapidly rising creatinine with hematuria and red cell casts. Antibodies against type IV collagen are detected.",q:"Most likely diagnosis?",o:["Goodpasture syndrome: anti-GBM alveolar hemorrhage with glomerulonephritis","Fat embolism syndrome","Pulmonary veno-occlusive disease","Chronic thromboembolic pulmonary hypertension","Resorption atelectasis"],a:0,w:["Correct: anti-GBM antibodies attack alveolar and glomerular basement membranes, causing lung hemorrhage plus rapidly progressive glomerulonephritis.","Fat embolism follows fracture with hypoxia, confusion and petechiae, without glomerulonephritis.","PVOD obstructs pulmonary veins with edema and normal wedge, not hemoptysis with renal failure.","Chronic clot raises pulmonary pressure over time, without alveolar hemorrhage and casts.","Atelectasis is collapse from obstruction, not bleeding with renal disease."]}];
ANIM.lesson({slug:"pulmonary-vascular-ards",audio:1,les:["p-pulvasc","p-embol"],title:"9.4 Pulmonary vascular disease, edema and ARDS",crumb:"Pathology · Respiratory",
 lede:"How lung fluid, clots, pressure and collapse sort by mechanism — cardiogenic hydrostatic versus permeability edema with heart failure cells, pulmonary embolism from leg DVT through saddle obstruction, Hampton hump and Westermark sign, fat, amniotic fluid and air emboli, pulmonary hypertension groups with plexiform lesions and cor pulmonale, ARDS by the Berlin concept over diffuse alveolar damage with hyaline membranes, shunt physiology and low tidal volume support, plus atelectasis types, alveolar hemorrhage and veno-occlusive disease.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Pulmonary edema</td><td>Cardiogenic/hydrostatic: raised pulmonary venous pressure, intact membrane, protein-poor fluid (left heart failure, mitral stenosis). Permeability: injured alveolar-capillary barrier, protein-rich fluid at normal pressure (ARDS)</td></tr>
<tr><td>Chronic congestion</td><td>Engorged capillaries leak red cells; macrophages store iron as hemosiderin = heart failure cells; interstitial fibrosis and firm brown lung = brown induration</td></tr>
<tr><td>Pulmonary embolism</td><td>Usually proximal leg/pelvic DVT via IVC and right heart; Virchow triad: stasis, endothelial injury, hypercoagulability. Saddle embolus obstructs bifurcation → acute RV failure and obstructive shock</td></tr>
<tr><td>PE signs / infarct</td><td>Westermark sign: focal lucency from oligemia. Hampton hump: peripheral dome-shaped opacity of infarction. Infarct uncommon (bronchial collateral flow); when present, red hemorrhagic pleural-based wedge, apex to hilum</td></tr>
<tr><td>Non-clot emboli</td><td>Fat: long-bone fracture, 1–3 days, hypoxemia + confusion + petechial rash. Amniotic fluid: labor/delivery, sudden collapse, hypoxia, DIC. Air: open veins/lines/diving, froth obstructs right heart outflow</td></tr>
<tr><td>Pulmonary hypertension</td><td>Group 1 arterial (idiopathic/heritable, connective tissue, HIV, portal, congenital, drugs); 2 left heart; 3 lung disease/hypoxia; 4 chronic thromboembolic; 5 miscellaneous. Plexiform lesions = severe arterial remodeling; cor pulmonale = RV failure from lung/vascular disease; Eisenmenger = reversed congenital shunt with cyanosis</td></tr>
<tr><td>ARDS</td><td>Berlin concept: within a week of insult, bilateral opacities, impaired oxygenation on positive pressure, not explained by cardiac failure. Causes: pneumonia, aspiration, contusion (direct); sepsis, trauma, pancreatitis, burns, transfusion (indirect)</td></tr>
<tr><td>Diffuse alveolar damage</td><td>Type I pneumocyte death, endothelial leak, protein-rich exudate, eosinophilic hyaline membranes; type II pneumocyte hyperplasia repairs. Phases: exudative → proliferative → fibrotic. Shunt causes refractory hypoxemia; low tidal volume by predicted body weight</td></tr>
<tr><td>Atelectasis</td><td>Resorption: airway obstruction, distal air absorbed, shift toward collapse. Compression: effusion/pneumothorax/mass squeezes lung. Contraction: fibrosis. Neonatal pointer: surfactant deficiency</td></tr>
<tr><td>Hemorrhage / PVOD</td><td>Diffuse alveolar hemorrhage: capillary injury, hemoptysis, anemia, infiltrates; Goodpasture anti-GBM (type IV collagen) adds rapidly progressive glomerulonephritis. Pulmonary veno-occlusive disease: small veins obstruct, edema with normal wedge, vasodilators worsen edema</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Pressure or barrier:</b> protein-poor hydrostatic edema with heart failure cells versus protein-rich permeability edema of ARDS — ask which mechanism before naming the disease.</div>
<div class="pearl"><b>Embolus signatures:</b> saddle clot fails the right ventricle, Hampton hump is infarct, Westermark is oligemia; fat gives hypoxia, confusion and petechiae, amniotic fluid gives collapse with DIC.</div>
<div class="pearl"><b>ARDS core:</b> diffuse alveolar damage, hyaline membranes, type I injury with type II repair, shunt-refractory hypoxemia, and gentle low tidal volume ventilation.</div></div>`,quiz:Q,cases:V});
