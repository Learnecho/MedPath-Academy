/* Animated lesson: Hypertension, aneurysm and aortic dissection (MedPath Pathology, blood vessels and heart). Original content. */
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
const VESSEL=(x,y,w,h,bulge=0)=>`<g transform="translate(${x} ${y})"><path d="M0 0 L${w*.32} 0 Q${w/2} ${-bulge} ${w*.68} 0 L${w} 0 L${w} ${h} L${w*.68} ${h} Q${w/2} ${h+bulge} ${w*.32} ${h} L0 ${h} Z" fill="#f6c9cf" stroke="#b3243a" stroke-width="4"/><path d="M0 ${h*.28} L${w} ${h*.28} M0 ${h*.72} L${w} ${h*.72}" stroke="#e0657a" stroke-width="3" fill="none"/></g>`;
const AORTA=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 120 L-22 -30 Q-22 -95 45 -95 Q112 -95 112 -25 L112 120" fill="none" stroke="#d1344b" stroke-width="34" stroke-linecap="round"/><path d="M-22 120 L-22 -30 Q-22 -95 45 -95 Q112 -95 112 -25 L112 120" fill="none" stroke="#f2a0ab" stroke-width="16" stroke-linecap="round"/></g>`;

SC.push({title:'Pressure is flow times resistance',steps:[
 "Start with one equation. Mean arterial pressure equals cardiac output times total peripheral resistance. Cardiac output is heart rate times stroke volume, so anything that raises blood volume, heart rate, contractility or arteriolar tone can raise pressure.",
 "Minute to minute, baroreceptors in the carotid sinus and aortic arch sense stretch and adjust sympathetic and vagal outflow. If pressure falls, sympathetic activity rises, vessels constrict and the heart beats faster and harder. If pressure rises, the reflex does the opposite.",
 "Over days to years, the kidney sets the long-term level. When pressure is high, healthy kidneys excrete more sodium and water, called pressure natriuresis, bringing volume and pressure back down. Sustained hypertension means this renal set point has shifted."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Blood pressure = cardiac output × resistance','t-h2','data-s="0"')}
<g data-s="0">${PILL(205,150,'cardiac output: rate × stroke volume','#fde8eb','#b3243a',13)}${T(400,157,'×','t-h2')}${PILL(590,150,'total peripheral resistance','#e3ecf9','#1f4a8a',13)}${PILL(400,225,'volume, rate, contractility, arteriolar tone','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(400,292,'baroreceptors: seconds-to-minutes reflex control','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,350,620,'the kidney sets the long-term pressure level')}</g>
</svg>`});

SC.push({title:'RAAS, sympathetic drive and the kidney',steps:[
 "The renin-angiotensin-aldosterone system is the kidney hormonal lever. Low renal perfusion, low sodium delivery or sympathetic stimulation makes juxtaglomerular cells release renin, which generates angiotensin one, converted by ACE to angiotensin two.",
 "Angiotensin two constricts arterioles, stimulates aldosterone release, promotes sodium reabsorption and thirst, and supports sympathetic activity. Aldosterone makes the distal nephron retain sodium and water while excreting potassium and hydrogen ions. Volume and resistance both rise.",
 "Sympathetic nerves add speed: they raise heart rate and contractility, constrict vessels, trigger renin release and increase renal sodium reabsorption. Natriuretic peptides from the heart push the other way. Hypertension is usually these systems reset too high, not absent."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Renin to angiotensin II to aldosterone','t-h2','data-s="0"')}
<g data-s="0">${PILL(150,155,'low perfusion → renin','#fff4d6','#7a5400',13)}${ARR(255,155,330,155,'#d79a12')}${PILL(425,155,'ACE → angiotensin II','#fde8eb','#b3243a',13)}${ARR(530,155,600,155,'#d1344b')}${PILL(685,155,'aldosterone','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="1">${PILL(400,235,'vasoconstriction + sodium and water retention','#fde8eb','#b3243a',13)}${PILL(400,295,'potassium and hydrogen ions excreted','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(80,356,640,'sympathetic drive raises output, resistance and renin')}</g>
</svg>`});

SC.push({title:'Essential hypertension: the common form',steps:[
 "Most hypertension is essential, also called primary: no single cause, emerging from many genes interacting with environment over decades. It typically appears gradually in middle age, often with a family history, and is a diagnosis made after secondary causes are considered.",
 "Risk rises with age, excess sodium intake, obesity, physical inactivity, alcohol, smoking, diabetes, dyslipidemia and chronic stress, with important differences in prevalence and severity among populations. In many patients, increased peripheral resistance is the dominant hemodynamic feature.",
 "Essential hypertension is usually silent, which is why it is dangerous. Symptoms are unreliable, so diagnosis rests on properly measured, repeated blood pressures, sometimes confirmed with home or ambulatory readings. The damage, not the feeling, tells the story."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Essential hypertension: many small pushes, one high pressure','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','What it is',['most cases of hypertension','no single cause','genes plus environment','gradual, middle age onward'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Risk amplifiers',['age, family history','high sodium, obesity','inactivity, alcohol, smoking','diabetes, dyslipidemia'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','The trap',['usually no symptoms','measure properly, repeat','home or ambulatory','confirmation helps'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'silent pressure, loud consequences')}</g>
</svg>`});

SC.push({title:'Secondary hypertension: renal artery narrowing',steps:[
 "Secondary hypertension has an identifiable driver, and clues include onset very young or abruptly late, resistant pressure, sudden worsening, or specific examination and laboratory findings. Kidney disease itself is a leading cause, and renal artery stenosis is the classic vascular one.",
 "In an older patient with atherosclerosis elsewhere, plaque at the origin of the renal artery narrows flow, the kidney senses underperfusion and releases renin. Angiotensin and aldosterone raise pressure, sometimes with flash pulmonary edema or worsening kidney function on ACE inhibitors.",
 "In a younger woman, think fibromuscular dysplasia: abnormal arterial wall growth, often in the mid to distal renal artery, giving a beaded string-of-beads appearance on imaging. Same renin mechanism, different patient, different lesion location. An abdominal bruit may be heard in either."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Renal artery stenosis: the kidney cries underperfusion','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,125,'young or abrupt onset, resistant, sudden worsening: look deeper','#fff4d6','#7a5400',13)}</g>
<g data-s="1" class="up">${CARD(60,165,320,165,'#fde8eb','#b3243a','Atherosclerosis',['older patient, plaque elsewhere','at the renal artery origin','renin, angiotensin, aldosterone up'],13)}</g>
<g data-s="2" class="up">${CARD(420,165,320,165,'#e3ecf9','#1f4a8a','Fibromuscular dysplasia',['younger woman','mid to distal renal artery','string-of-beads on imaging'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,362,580,'underperfused kidney → renin → high pressure')}</g>
</svg>`});

SC.push({title:'Secondary hypertension: hormones, aorta, sleep, drugs',steps:[
 "Primary aldosteronism is autonomous aldosterone excess, often from an adrenal adenoma or bilateral hyperplasia: hypertension with sodium retention, suppressed renin, and sometimes low potassium with metabolic alkalosis. Pheochromocytoma instead gives episodic catecholamine surges with headache, palpitations, sweating and pallor.",
 "Cushing syndrome raises pressure through cortisol excess with central weight gain, purple striae and glucose intolerance. Coarctation of the aorta narrows the arch, so arm pressures and pulses exceed those in the legs, with radiofemoral delay and rib notching from collaterals.",
 "Do not forget obstructive sleep apnea with nocturnal hypoxia and sympathetic surges, thyroid disease, and drugs or substances: oral contraceptives, glucocorticoids, NSAIDs, decongestants, stimulants, calcineurin inhibitors and excess alcohol or licorice. The medication list is part of the examination."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hormones, a narrowed aorta, sleep and drugs','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Adrenal causes',['aldosteronism: low renin','sometimes low potassium','pheochromocytoma: spells','headache, palpitations, sweat'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Cushing + coarctation',['cortisol excess, striae','coarctation: arms over legs','radiofemoral delay','rib notching, collaterals'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Often missed',['sleep apnea','thyroid disease','steroids, NSAIDs, stimulants','contraceptives, alcohol'],13)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'the medication list is part of the examination')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Mean arterial pressure equals?','Cardiac output × total peripheral resistance',"Checkpoint one. Pause and answer. First: mean arterial pressure is the product of which two quantities? The answer: cardiac output times total peripheral resistance, with the kidney setting the long-term level through sodium and water handling."],
 ['Young woman, beaded renal artery, hypertension?','Fibromuscular dysplasia',"Second: a young woman has hypertension and imaging shows a beaded, string-of-beads mid renal artery. What lesion is this? The answer: fibromuscular dysplasia, causing renal underperfusion and renin release. Contrast atherosclerotic stenosis at the artery origin in older patients."],
 ['Hypertension, low renin, low potassium?','Primary aldosteronism',"Third: hypertension with suppressed renin and low potassium points where? The answer: primary aldosteronism, autonomous aldosterone excess causing sodium retention and potassium wasting."]]));

SC.push({title:'Target organs: heart, kidney, eye, brain',steps:[
 "Chronic pressure overload makes the left ventricle thicken: concentric hypertrophy. The stiff, heavy ventricle relaxes poorly, needs more oxygen, and eventually fails or develops arrhythmias. Hypertension also accelerates atherosclerosis, so coronary disease and heart failure travel together.",
 "In the kidney, benign nephrosclerosis narrows small arteries and arterioles, producing ischemic glomerular scarring, tubular atrophy and slowly progressive chronic kidney disease, often with modest proteinuria. The kidney is both culprit and victim in hypertension.",
 "In the retina, chronic hypertension narrows arterioles and causes arteriovenous nicking, flame hemorrhages, exudates and, when severe, papilledema. In the brain it drives ischemic stroke, intracerebral hemorrhage and small-vessel disease with cognitive decline. Same pressure, four organs."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Target organs pay for chronic pressure','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Heart',['concentric LV hypertrophy','diastolic stiffness','heart failure, arrhythmia','atherosclerosis accelerated'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Kidney',['benign nephrosclerosis','ischemic glomerular scarring','slow chronic kidney disease','culprit and victim'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Eye + brain',['retinal narrowing, hemorrhages','exudates, papilledema if severe','ischemic stroke, hemorrhage','small-vessel cognitive decline'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'heart, kidney, retina, brain: read the damage')}</g>
</svg>`});

SC.push({title:'Malignant hypertension and small-vessel injury',steps:[
 "When pressure rises severely and rapidly with acute target-organ damage, that is a hypertensive emergency, historically called malignant hypertension. Look for encephalopathy, retinal hemorrhages with papilledema, acute kidney injury, cardiac ischemia or pulmonary edema. The number matters, but damage defines urgency.",
 "Under the microscope, severe pressure injures small vessel walls. Fibrinoid necrosis deposits fibrin-like material with wall necrosis, especially in renal afferent arterioles and glomeruli, and can trigger thrombotic microangiopathy with fragmented red cells and falling platelets.",
 "Arterioles also thicken in layers: hyperplastic arteriolosclerosis, the onion-skin pattern, narrowing the lumen further. Contrast benign hypertension, where hyaline arteriolosclerosis gives pink, glassy thickening. Onion skin plus fibrinoid necrosis means severe, dangerous pressure."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Severe pressure tears small vessel walls','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,130,'severe rise + acute organ damage = emergency','#fde8eb','#b3243a',13)}</g>
<g data-s="1"><circle cx="240" cy="245" r="72" fill="#f6c9cf" stroke="#b3243a" stroke-width="5"/><circle cx="240" cy="245" r="34" fill="#fff"/><path d="M185 200 Q240 245 295 290 M295 200 Q240 245 185 290" stroke="#d1344b" stroke-width="7" fill="none"/>
${T(240,352,'fibrinoid necrosis of the wall','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${[78,62,46].map(r=>`<circle cx="560" cy="245" r="${r}" fill="none" stroke="#7a5400" stroke-width="9"/>`).join('')}<circle cx="560" cy="245" r="24" fill="#fff"/>
${T(560,352,'hyperplastic onion-skin arteriolosclerosis','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,392,580,'benign: hyaline thickening · malignant: fibrinoid + onion skin')}</g>
</svg>`});

SC.push({title:'Aneurysm: true, false, and why walls fail',steps:[
 "An aneurysm is a localized, permanent dilation of a vessel, conventionally at least one and a half times its normal diameter. In a true aneurysm, the dilated wall still contains all three layers: intima, media and adventitia, however thinned and remodeled they may be.",
 "A false aneurysm, or pseudoaneurysm, is a contained leak: blood escapes through a wall defect and is held in by surrounding tissue or hematoma, not by the full vessel wall. Trauma, infection, vasculitis and procedures such as arterial puncture can produce one.",
 "Walls fail when the media weakens or stress overwhelms it: atherosclerosis with inflammation and matrix breakdown, inherited connective tissue disorders, infection, vasculitis, trauma and chronic hypertension. By the law of Laplace, larger radius means greater wall tension, so aneurysms tend to grow."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'True aneurysm keeps all three wall layers','t-h2','data-s="0"')}
<g data-s="0">${VESSEL(90,150,290,90,55)}${T(235,300,'true: intima, media, adventitia present','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${VESSEL(430,185,290,70,0)}<circle cx="575" cy="150" r="52" fill="#d1344b" opacity=".85"/><path d="M560 185 L575 150 L592 185" fill="#d1344b"/>
${T(575,300,'false: contained leak, hematoma wall','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(80,356,640,'weak media + pressure: larger radius, greater wall tension')}</g>
</svg>`});

SC.push({title:'Abdominal aortic aneurysm and rupture',steps:[
 "The classic abdominal aortic aneurysm sits below the renal arteries, in the infrarenal aorta, and is strongly associated with atherosclerosis, smoking, older age, male sex and family history. Inflammation and proteases degrade elastin and collagen in the media until the wall bulges.",
 "Most are silent and found on imaging or screening ultrasound, sometimes as a pulsatile abdominal mass. Risk of rupture rises steeply with diameter and rapid growth, which is why size thresholds and surveillance intervals guide elective repair, by open surgery or endovascular stent graft.",
 "Rupture is catastrophic: sudden severe abdominal, flank or back pain, a pulsatile abdominal mass and hypotension form the classic triad, though often incomplete. It can be mistaken for kidney stone or musculoskeletal pain. Suspected rupture means immediate resuscitation and vascular surgery involvement."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Infrarenal AAA: silent until it is not','t-h2','data-s="0"')}
<g data-s="0"><path d="M330 95 L330 205 Q330 285 400 285 Q470 285 470 205 L470 95" fill="none" stroke="#d1344b" stroke-width="30"/><ellipse cx="400" cy="255" rx="88" ry="78" fill="#f2a0ab" stroke="#b3243a" stroke-width="5"/>
${T(400,362,'below the renal arteries: infrarenal bulge','t-s','style="font-size:14px;font-weight:700"')}
${PILL(150,150,'smoking, atherosclerosis','#fff4d6','#7a5400',13)}${PILL(650,150,'older age, male, family','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="1">${PILL(150,235,'usually silent, found on imaging','#e3f5ea','#1f6b3c',13)}${PILL(650,235,'rupture risk climbs with size','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(70,392,660,'rupture triad: severe pain, pulsatile mass, hypotension')}</g>
</svg>`});

SC.push({title:'Thoracic, berry and other aneurysms',steps:[
 "Thoracic aneurysms split by cause. Tertiary syphilis inflames the vasa vasorum of the ascending aorta, starving the media; scarred intima wrinkles like tree bark and the valve ring can dilate. In Marfan syndrome, defective fibrillin causes cystic medial degeneration and aortic root dilation, predisposing to regurgitation and dissection.",
 "Saccular berry aneurysms bulge at branch points of the circle of Willis, where the media is thin, and are associated with autosomal dominant polycystic kidney disease, coarctation and family history. Rupture floods the subarachnoid space, causing a sudden thunderclap headache, vomiting, neck stiffness or coma.",
 "Other aneurysms complete the map: mycotic aneurysms from infected emboli, as in endocarditis; vasculitic aneurysms, notably coronary aneurysms in Kawasaki disease and visceral microaneurysms in polyarteritis nodosa; and traumatic false aneurysms. Cause, site and wall layers tell the story."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Tree-bark aorta, Marfan root, berry aneurysm','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','Thoracic aorta',['syphilis: tree-bark intima','vasa vasorum inflamed','Marfan: cystic medial','degeneration, root dilation'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Berry aneurysm',['circle of Willis branch points','linked to ADPKD, coarctation','rupture: thunderclap headache','subarachnoid hemorrhage'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Other causes',['mycotic: infected emboli','Kawasaki: coronary aneurysms','polyarteritis nodosa: visceral','microaneurysms; trauma: false'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'cause, site and wall layers name the aneurysm')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Pulsatile mass, back pain, hypotension?','Ruptured abdominal aortic aneurysm',"Checkpoint two. Pause and answer. First: sudden severe back pain, a pulsatile abdominal mass and hypotension in an older smoker. What catastrophe is this? The answer: ruptured abdominal aortic aneurysm, classically infrarenal and atherosclerotic."],
 ['Tree-bark ascending aorta suggests?','Tertiary syphilis aortitis',"Second: the ascending aorta shows wrinkled, tree-bark intimal scarring. What cause? The answer: tertiary syphilis, inflaming the vasa vasorum and starving the media. Contrast Marfan syndrome, with cystic medial degeneration and root dilation."],
 ['Thunderclap headache in ADPKD suggests?','Ruptured berry aneurysm, subarachnoid hemorrhage',"Third: a patient with autosomal dominant polycystic kidney disease develops a sudden thunderclap headache. What must you exclude? The answer: rupture of a berry aneurysm of the circle of Willis, causing subarachnoid hemorrhage."]]));

SC.push({title:'Aortic dissection: tear and false lumen',steps:[
 "Aortic dissection begins when blood tears through the intima into the media and splits the wall lengthwise, creating a true lumen lined by intima and a false lumen within the media, separated by an intimal flap. The false lumen can propagate, compress branches, or rupture outward.",
 "Two ingredients meet: a weakened media and high wall stress. Chronic hypertension is the commonest predisposition, while Marfan syndrome, bicuspid aortic valve, other connective tissue disorders, pregnancy, trauma and cocaine use weaken or stress the wall, often in younger patients.",
 "Note the distinction from aneurysm: an aneurysm is dilation of the vessel, while dissection is blood splitting the wall, though a dilated, weakened aorta is prone to dissect. An intramural hematoma is a related lesion, bleeding within the media without a clear intimal tear."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Intimal tear: blood splits the media','t-h2','data-s="0"')}
<g data-s="0"><path d="M170 320 L170 130 Q170 80 400 80 Q630 80 630 130 L630 320" fill="none" stroke="#d1344b" stroke-width="52"/><path d="M170 320 L170 130 Q170 80 400 80 Q630 80 630 130 L630 320" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 10"/>
${T(170,368,'true lumen','t-s','style="font-size:14px;font-weight:700"')}${T(630,368,'false lumen in media','t-s','style="font-size:14px;font-weight:700"')}${T(400,155,'intimal flap','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,242,'hypertension + Marfan, bicuspid valve, connective tissue disease','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,392,620,'aneurysm dilates · dissection splits the wall')}</g>
</svg>`});

SC.push({title:'Stanford A and B, and how dissection presents',steps:[
 "Stanford classification asks one question: is the ascending aorta involved? Type A involves the ascending aorta, whatever the tear site, and is a surgical emergency. Type B begins distal to the left subclavian artery, sparing the ascending aorta, and is usually managed medically unless complicated.",
 "The classic presentation is abrupt, severe tearing or ripping chest pain radiating to the back, maximal at onset, sometimes migrating as the flap propagates. Look for a pulse deficit or blood pressure difference between arms, a new aortic regurgitation murmur, and signs of branch-vessel ischemia.",
 "Dissection is a great mimicker, so resist anchoring on myocardial infarction alone: giving thrombolytics or anticoagulation to a dissection can be fatal. A widened mediastinum on chest imaging is a clue, but CT angiography is the usual definitive test in a stable patient."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Stanford: does it involve the ascending aorta?','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(60,90,320,200,'#fde8eb','#b3243a','Type A',['ascending aorta involved','surgical emergency','tamponade, regurgitation,','coronary involvement risk'],13)}</g>
<g data-s="0" class="up">${CARD(420,90,320,200,'#e3ecf9','#1f4a8a','Type B',['distal to left subclavian','ascending aorta spared','usually medical therapy','unless complicated'],13)}</g>
<g data-s="1">${PILL(400,335,'tearing pain to back · pulse or BP difference between arms','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(80,378,640,'do not thrombolyse a dissection: image the aorta')}</g>
</svg>`});

SC.push({title:'Dissection complications: where the flap goes',steps:[
 "Proximal dissection can rupture into the pericardium, causing tamponade, or undermine the aortic valve, causing acute aortic regurgitation and heart failure. If the flap occludes a coronary ostium, usually the right, it produces myocardial infarction, which can mislead the whole team.",
 "As the flap propagates, branch vessels are sheared or compressed: carotid involvement causes stroke or syncope, spinal arteries cause paraplegia, and renal, mesenteric or limb ischemia follows the territory involved. A pulse deficit is the examination footprint of a stolen branch.",
 "The false lumen can also rupture outward into the pleural space or mediastinum, with hemorrhagic shock, or re-enter the true lumen distally and stabilize. Every complication follows anatomy: name the branch, predict the deficit. That is how dissection questions are built."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Complications follow the flap and its branches','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','At the root',['pericardial tamponade','acute aortic regurgitation','coronary ostium occlusion','myocardial infarction'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Branch ischemia',['carotid: stroke, syncope','spinal: paraplegia','renal, mesenteric, limb','pulse deficit on examination'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Rupture or re-entry',['pleural or mediastinal','hemorrhage, shock','or distal re-entry','with stabilization'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'name the branch, predict the deficit')}</g>
</svg>`});

SC.push({title:'Management principles and summary',steps:[
 "Management starts with reducing aortic wall shear stress: control pain, then slow the heart and blunt contractility with beta blockade before vasodilation, because a vasodilator alone can trigger reflex tachycardia and extend the tear. Blood pressure and heart rate targets are pursued urgently with close monitoring.",
 "Type A dissection needs immediate cardiothoracic surgery to replace the ascending aorta. Uncomplicated type B is usually treated medically with strict pressure control and surveillance imaging, while rupture, malperfusion or refractory pain pushes toward endovascular stent grafting or surgery.",
 "Line it up. Pressure is output times resistance, set long term by the kidney and renin system. Secondary causes hide in renal arteries, adrenals, aorta, sleep and drugs. Aneurysms dilate, dissections split, and site plus cause predict the catastrophe."],
html:()=>TABLE('Hypertension, aneurysm, dissection at a glance',['Lesion','Mechanism','Signature'],[
 ['Essential hypertension','genes, environment, resistance up','silent; LVH, kidney, retina, brain',0],
 ['Renal artery stenosis','underperfusion → renin release','atherosclerosis origin; FMD beaded',0],
 ['Malignant hypertension','fibrinoid necrosis, onion skin','acute organ damage: emergency',1],
 ['Abdominal aneurysm','atherosclerotic media breakdown','infrarenal; rupture pain, mass, shock',1],
 ['Berry aneurysm','thin media at branch points','ADPKD; thunderclap subarachnoid bleed',2],
 ['Aortic dissection','intimal tear, false lumen in media','tearing pain; A surgery, B medical',2]],
 'reduce shear stress: beta blockade before vasodilation')});

const Q=[
 {q:"Mean arterial pressure is determined by:",o:["Cardiac output times total peripheral resistance","Heart rate alone","Blood viscosity alone","Venous capacitance alone"],a:0,w:"Mean arterial pressure equals cardiac output times total peripheral resistance; the kidney sets the long-term level through sodium and water handling.",e:"Mean arterial pressure equals cardiac output times total peripheral resistance; the kidney sets the long-term level through sodium and water handling."},
 {q:"A young woman with hypertension and a string-of-beads renal artery most likely has:",o:["Atherosclerotic renal artery stenosis","Fibromuscular dysplasia","Primary aldosteronism","Coarctation of the aorta"],a:1,w:"Fibromuscular dysplasia affects the mid to distal renal artery in younger women and looks beaded; atherosclerosis narrows the artery origin in older patients.",e:"Fibromuscular dysplasia affects the mid to distal renal artery in younger women and looks beaded; atherosclerosis narrows the artery origin in older patients."},
 {q:"Hypertension with suppressed renin, low potassium and metabolic alkalosis suggests:",o:["Pheochromocytoma","Renal artery stenosis","Primary aldosteronism","Cushing syndrome"],a:2,w:"Autonomous aldosterone retains sodium, wastes potassium and hydrogen ions, and suppresses renin.",e:"Autonomous aldosterone retains sodium, wastes potassium and hydrogen ions, and suppresses renin."},
 {q:"Arm hypertension with weak, delayed femoral pulses and rib notching indicates:",o:["Coarctation of the aorta","Berry aneurysm","Syphilitic aortitis","Malignant hypertension"],a:0,w:"Coarctation narrows the aortic arch, so upper-limb pressures exceed lower-limb pressures, with radiofemoral delay and collateral rib notching.",e:"Coarctation narrows the aortic arch, so upper-limb pressures exceed lower-limb pressures, with radiofemoral delay and collateral rib notching."},
 {q:"Onion-skin hyperplastic arteriolosclerosis with fibrinoid necrosis is characteristic of:",o:["Benign hypertension","Essential hypertension without damage","Malignant hypertension","Fibromuscular dysplasia"],a:2,w:"Severe, rapidly rising pressure causes fibrinoid necrosis and layered hyperplastic arteriolosclerosis; benign hypertension shows hyaline thickening.",e:"Severe, rapidly rising pressure causes fibrinoid necrosis and layered hyperplastic arteriolosclerosis; benign hypertension shows hyaline thickening."},
 {q:"A true aneurysm differs from a false aneurysm in that a true aneurysm:",o:["Contains all three vessel wall layers","Is a contained leak walled off by hematoma","Occurs only after arterial puncture","Never ruptures"],a:0,w:"A true aneurysm keeps intima, media and adventitia; a false aneurysm is blood contained outside a wall defect by surrounding tissue.",e:"A true aneurysm keeps intima, media and adventitia; a false aneurysm is blood contained outside a wall defect by surrounding tissue."},
 {q:"The classic rupture triad of an abdominal aortic aneurysm is:",o:["Fever, murmur and splinter hemorrhages","Severe pain, pulsatile abdominal mass and hypotension","Thunderclap headache, vomiting and neck stiffness","Tearing chest pain, pulse deficit and widened mediastinum"],a:1,w:"Ruptured infrarenal AAA classically gives sudden abdominal, flank or back pain, a pulsatile mass and hypotension, though the triad is often incomplete.",e:"Ruptured infrarenal AAA classically gives sudden abdominal, flank or back pain, a pulsatile mass and hypotension, though the triad is often incomplete."},
 {q:"Tree-bark scarring of the ascending aorta is associated with:",o:["Marfan syndrome","Kawasaki disease","Tertiary syphilis","Polyarteritis nodosa"],a:2,w:"Syphilitic aortitis inflames the vasa vasorum, starves the media and wrinkles the intima like tree bark; Marfan gives cystic medial degeneration.",e:"Syphilitic aortitis inflames the vasa vasorum, starves the media and wrinkles the intima like tree bark; Marfan gives cystic medial degeneration."},
 {q:"Berry aneurysms of the circle of Willis are associated with:",o:["Autosomal dominant polycystic kidney disease","Primary aldosteronism","Tertiary syphilis","Infective endocarditis emboli"],a:0,w:"Berry aneurysms occur at branch points with thin media and are linked to ADPKD, coarctation and family history; rupture causes subarachnoid hemorrhage.",e:"Berry aneurysms occur at branch points with thin media and are linked to ADPKD, coarctation and family history; rupture causes subarachnoid hemorrhage."},
 {q:"A Stanford type A aortic dissection is best managed by:",o:["Thrombolysis for presumed myocardial infarction","Vasodilator alone, avoiding beta blockade","Observation without imaging","Urgent surgical repair of the ascending aorta"],a:3,w:"Type A involves the ascending aorta and is a surgical emergency; reduce shear stress with beta blockade before vasodilation, and never thrombolyse a dissection.",e:"Type A involves the ascending aorta and is a surgical emergency; reduce shear stress with beta blockade before vasodilation, and never thrombolyse a dissection."}];
const V=[
 {t:"Resistant pressure in a young woman",s:"A 29-year-old woman has blood pressure 178/104 mmHg despite two drugs. She has no weight gain, striae or episodic palpitations. An abdominal bruit is heard. CT angiography shows alternating narrowing and dilation of the mid right renal artery, a string-of-beads pattern, with a normal artery origin.",q:"Most likely cause of her hypertension?",o:["Atherosclerotic renal artery stenosis","Fibromuscular dysplasia of the renal artery","Primary aldosteronism","Pheochromocytoma","Coarctation of the aorta"],a:1,w:["Atherosclerotic stenosis occurs at the renal artery origin in older patients with plaque elsewhere.","A young woman, abdominal bruit and beaded mid renal artery is fibromuscular dysplasia; renal underperfusion drives renin release.","Primary aldosteronism gives low renin and often low potassium, not a beaded renal artery.","Pheochromocytoma causes episodic headache, palpitations and sweating from catecholamine surges.","Coarctation gives arm-leg pressure differences, radiofemoral delay and rib notching."]},
 {t:"Back pain, pulsatile mass, shock",s:"A 74-year-old man who smokes develops sudden severe back and flank pain and collapses. Blood pressure is 78/46 mmHg, pulse 122. Examination finds a tender, pulsatile midline abdominal mass. He was previously told an ultrasound showed a 6.2 cm infrarenal aortic dilation.",q:"Most likely diagnosis?",o:["Ruptured abdominal aortic aneurysm","Renal colic from a kidney stone","Stanford type B aortic dissection","Acute pancreatitis","Mycotic coronary aneurysm"],a:0,w:["Sudden severe pain, pulsatile abdominal mass and hypotension with a known infrarenal aneurysm is rupture until proven otherwise: resuscitate and involve vascular surgery immediately.","A kidney stone causes colicky flank pain but not a pulsatile mass with hemorrhagic shock.","Type B dissection causes tearing pain but not a tender pulsatile abdominal mass from a known aneurysm.","Pancreatitis causes epigastric pain radiating to the back, without a pulsatile mass.","Mycotic aneurysms follow infected emboli, typically in endocarditis, and would not present this way."]},
 {t:"Tearing chest pain, unequal pulses",s:"A 58-year-old man with long-standing hypertension develops abrupt, maximal-at-onset tearing chest pain radiating between the shoulder blades. Blood pressure is 196/104 mmHg in the right arm and 142/88 mmHg in the left, with a weaker left radial pulse and a new diastolic murmur. ECG shows no ST elevation.",q:"Most likely diagnosis and next step?",o:["Myocardial infarction; give thrombolytics","Aortic dissection; urgent CT angiography and surgical consultation","Pericarditis; give NSAIDs","Pulmonary embolism; anticoagulate immediately","Berry aneurysm rupture; lumbar puncture"],a:1,w:["Thrombolysing a dissection can be fatal; tearing pain with pulse and pressure differences is not a thrombolysis case.","Tearing pain to the back, inter-arm pressure difference, pulse deficit and a new regurgitation murmur indicate aortic dissection; image the aorta urgently and involve surgery, reducing shear stress with beta blockade first.","Pericarditis pain is positional and pleuritic with diffuse ECG changes, not pulse deficits.","Pulmonary embolism causes dyspnea and pleuritic pain; anticoagulating a dissection is dangerous.","Berry aneurysm rupture causes thunderclap headache and subarachnoid hemorrhage."]},
 {t:"Thunderclap headache with kidney cysts",s:"A 44-year-old woman with autosomal dominant polycystic kidney disease and hypertension develops an instantaneous, worst-ever headache with vomiting and neck stiffness, then becomes drowsy. CT head shows blood in the basal cisterns and Sylvian fissures.",q:"Most likely source of bleeding?",o:["Hypertensive intracerebral hemorrhage in the basal ganglia","Ruptured berry aneurysm causing subarachnoid hemorrhage","Mycotic aneurysm from endocarditis","Arteriovenous malformation of the spinal cord","Cerebral venous sinus thrombosis"],a:1,w:["Hypertensive hemorrhage is intraparenchymal, typically basal ganglia, not blood filling the basal cisterns.","ADPKD is associated with berry aneurysms at circle of Willis branch points; rupture gives thunderclap headache and subarachnoid blood in the cisterns.","Mycotic aneurysms follow infected emboli in endocarditis, which is not described.","A spinal malformation would not fill the basal cisterns with blood.","Venous sinus thrombosis causes headache and seizures, not cisternal subarachnoid blood."]}];
ANIM.lesson({slug:"hypertension-aneurysm-dissection",audio:1,les:["p-htn"],title:"7.2 Hypertension, aneurysm and aortic dissection",crumb:"Pathology · Blood vessels and heart",
 lede:"How blood pressure is set by cardiac output, peripheral resistance, the renin-angiotensin-aldosterone system, sympathetic drive and the kidney — then essential versus secondary hypertension, target-organ and malignant small-vessel injury, true and false aneurysms from abdominal aorta to berry aneurysm, and aortic dissection with its Stanford types, complications and management principles.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Pressure equation</td><td>Mean arterial pressure = cardiac output (heart rate × stroke volume) × total peripheral resistance; baroreceptors buffer minute to minute, the kidney sets the long-term level by pressure natriuresis</td></tr>
<tr><td>RAAS + sympathetic</td><td>Low renal perfusion, low sodium delivery or sympathetic drive releases renin → angiotensin II (vasoconstriction, aldosterone, sodium retention) → aldosterone retains sodium and water, excretes potassium and hydrogen ions</td></tr>
<tr><td>Essential hypertension</td><td>Most cases; genes plus environment, gradual onset, risk from age, sodium, obesity, inactivity, alcohol, smoking, diabetes; usually silent, diagnosed by repeated proper measurements</td></tr>
<tr><td>Renal artery stenosis</td><td>Underperfused kidney releases renin; atherosclerosis narrows the artery origin in older patients, fibromuscular dysplasia gives a beaded mid-to-distal artery in younger women</td></tr>
<tr><td>Other secondary causes</td><td>Primary aldosteronism (low renin, sometimes low potassium), pheochromocytoma spells, Cushing syndrome, coarctation (arms over legs, radiofemoral delay, rib notching), sleep apnea, thyroid disease, and drugs including steroids, NSAIDs, stimulants and contraceptives</td></tr>
<tr><td>Target organs</td><td>Concentric left ventricular hypertrophy and heart failure; benign nephrosclerosis with slow chronic kidney disease; retinal narrowing, hemorrhages, exudates and papilledema; ischemic stroke, intracerebral hemorrhage and small-vessel cognitive decline</td></tr>
<tr><td>Malignant hypertension</td><td>Severe rapid rise with acute organ damage is a hypertensive emergency; fibrinoid necrosis of small vessels plus hyperplastic onion-skin arteriolosclerosis, versus hyaline thickening in benign hypertension</td></tr>
<tr><td>True vs false aneurysm</td><td>True aneurysm keeps intima, media and adventitia; false aneurysm is a contained leak walled by hematoma or tissue after trauma, infection, vasculitis or procedures; larger radius means greater wall tension</td></tr>
<tr><td>Abdominal aortic aneurysm</td><td>Usually infrarenal, atherosclerotic, linked to smoking, older age, male sex and family history; rupture triad is severe pain, pulsatile abdominal mass and hypotension</td></tr>
<tr><td>Thoracic + berry</td><td>Syphilis: vasa vasorum inflammation, tree-bark ascending aorta; Marfan: fibrillin defect, cystic medial degeneration, root dilation; berry aneurysms at circle of Willis branch points, linked to ADPKD, rupture causing thunderclap subarachnoid hemorrhage; mycotic and vasculitic aneurysms in endocarditis, Kawasaki disease and polyarteritis nodosa</td></tr>
<tr><td>Dissection mechanism</td><td>Intimal tear lets blood split the media, forming true and false lumens separated by a flap; hypertension is commonest, with Marfan syndrome, bicuspid aortic valve and connective tissue disorders weakening the wall</td></tr>
<tr><td>Stanford types</td><td>Type A involves the ascending aorta and needs urgent surgery; type B spares it, starting distal to the left subclavian, and is usually managed medically unless complicated</td></tr>
<tr><td>Presentation + complications</td><td>Abrupt tearing pain to the back, pulse or blood pressure difference between arms, new aortic regurgitation murmur; tamponade, coronary occlusion with infarction, stroke, spinal, renal, mesenteric or limb ischemia, and rupture</td></tr>
<tr><td>Management principles</td><td>Reduce aortic shear stress: analgesia, beta blockade to slow rate and contractility before vasodilation, strict pressure control, CT angiography when stable; surgery for type A, medical therapy or stent graft for complicated type B</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Ask where the renin comes from:</b> a beaded renal artery in a young woman is fibromuscular dysplasia, plaque at the origin in an older patient is atherosclerosis, and low renin with low potassium points to primary aldosteronism instead.</div>
<div class="pearl"><b>Site names the aneurysm:</b> infrarenal and atherosclerotic ruptures with pain, mass and shock; tree-bark ascending aorta is syphilis, cystic medial degeneration is Marfan, and a berry aneurysm with ADPKD ruptures as a thunderclap subarachnoid bleed.</div>
<div class="pearl"><b>Tearing pain is dissection until proven otherwise:</b> check pulses and pressures in both arms, image the aorta, beta-block before vasodilating, and never thrombolyse — type A goes to surgery.</div></div>`,quiz:Q,cases:V});
