/* Animated lesson: Cellular injury (MedPath Pathology, unit 1). Original content. */
const CELL=(x,y,w,h,fill='#f6e3e8',st='#d6a9b6',nr=9,nf='#7a4a6e',cls='',extra='')=>`<g transform="translate(${x} ${y})"><g class="tb ${cls}" ${extra}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${Math.min(w,h)*.28}" fill="${fill}" stroke="${st}" stroke-width="2"/><circle r="${nr}" fill="${nf}"/></g></g>`;
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
/* hemoglobin "seats": o = oxygen, c = carbon monoxide, x = blocked (Fe3+), e = empty */
const HBC=(x,y,seats,lbl='')=>`<g transform="translate(${x} ${y})"><circle r="44" fill="url(#gR)"/>${seats.split('').map((k,i)=>{const a=-Math.PI/4+i*Math.PI/2,cx=(Math.cos(a)*22).toFixed(1),cy=(Math.sin(a)*22).toFixed(1);
 return k==='o'?`<circle cx="${cx}" cy="${cy}" r="11" fill="#3d7fd6" stroke="#fff" stroke-width="2"/><text x="${cx}" y="${+cy+4}" text-anchor="middle" style="font:800 10px system-ui;fill:#fff">O₂</text>`
 :k==='c'?`<circle cx="${cx}" cy="${cy}" r="11" fill="#4b5563" stroke="#fff" stroke-width="2"/><text x="${cx}" y="${+cy+4}" text-anchor="middle" style="font:800 10px system-ui;fill:#fff">CO</text>`
 :k==='x'?`<circle cx="${cx}" cy="${cy}" r="11" fill="#7a4a2a" stroke="#fff" stroke-width="2"/><text x="${cx}" y="${+cy+4}" text-anchor="middle" style="font:800 9px system-ui;fill:#fff">Fe³⁺</text>`
 :`<circle cx="${cx}" cy="${cy}" r="11" fill="#fff" stroke="#e0a0aa" stroke-width="2" stroke-dasharray="3 3"/>`}).join('')}${lbl?T(0,70,lbl,'t-s','style="font-size:14px;font-weight:700"'):''}</g>`;

SC.push({title:'When stress is too much',steps:[
 "In the last lesson, cells met stress by adapting: growing, multiplying, shrinking or changing type. But every cell has a limit.",
 "When a stress exceeds the cell's ability to adapt, the cell is injured instead. At first the injury is reversible; if it goes on, it becomes irreversible and the cell dies.",
 "This lesson follows that slide from injury to the point of no return, using low oxygen as the model, because it's the most common and best understood cause."],
html:()=>{const st=[['Normal','#e3ecf9','#1f4a8a'],['Adaptation','#e3f5ea','#1f6b3c'],['Reversible injury','#fff1c2','#7a5400'],['Irreversible injury','#fde2cf','#a2521b'],['Cell death','#fde8eb','#b3243a']];
const xs=[85,240,400,565,720];
return `<svg viewBox="0 0 800 450">
${T(400,52,'Past the limit of adaptation','t-h2','data-s="0"')}
<g data-s="0">${st.map(([t,b,f],i)=>`${i?ARR(xs[i-1]+62,150,xs[i]-62,150):''}<rect x="${xs[i]-66}" y="122" width="132" height="56" rx="14" fill="${b}"/>${t.includes(' ')?`<text x="${xs[i]}" y="145" text-anchor="middle" style="font:700 16px system-ui;fill:${f}">${t.split(' ')[0]}</text><text x="${xs[i]}" y="166" text-anchor="middle" style="font:700 16px system-ui;fill:${f}">${t.split(' ')[1]}</text>`:`<text x="${xs[i]}" y="156" text-anchor="middle" style="font:700 17px system-ui;fill:${f}">${t}</text>`}`).join('')}
<rect x="172" y="114" width="136" height="72" rx="18" fill="none" stroke="#a9b3c4" stroke-width="3" stroke-dasharray="6 5"/>${T(240,104,'last lesson','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${T(565,102,'stress > ability to adapt','t-s f-coral','style="font-size:15px;font-weight:700"')}<rect x="332" y="114" width="466" height="72" rx="18" fill="none" stroke="#d1344b" stroke-width="4"/>${T(565,212,'this lesson','t-s f-coral','style="font-size:16px;font-weight:700"')}</g>
<g data-s="2" class="up"><rect x="120" y="250" width="560" height="170" rx="22" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(400,288,'Model for injury: hypoxia','t-l','style="font-size:22px"')}
${CELL(250,355,90,70)}<g transform="translate(250 355)">${[0,1,2,3,4].map(i=>`<circle cx="${-70+i*35}" cy="-56" r="9" fill="#3d7fd6" opacity="${i<2?1:.18}"/>`).join('')}</g>
${T(500,345,'too little oxygen →','t-s','style="font-size:17px"')}${T(500,372,'too little energy →','t-s','style="font-size:17px"')}${T(500,399,'injured cell','t-s f-coral','style="font-size:17px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Adapt or be injured?',steps:[
 "Three things decide whether cells adapt or are injured. First, the type of stress: some stresses, like a mild inflammation, are more likely to trigger adaptation than injury.",
 "Second, severity and speed. If a renal artery narrows slowly, the kidney atrophies. If a clot from the heart suddenly plugs the same artery, the kidney tissue dies: an infarct.",
 "Third, the type of cell. Neurons survive only about three to five minutes without oxygen. Skeletal muscle can hold out for hours."],
html:()=>{const kid=(x,y,s,fill)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -46 C-34 -46 -42 -8 -36 18 C-30 44 -6 52 10 40 C22 30 10 14 14 0 C18 -14 30 -20 24 -34 C18 -46 10 -46 0 -46Z" fill="${fill}"/>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'What decides the outcome?','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,70,230,360,'#f6f8fb')}${T(145,104,'1. Type of stress','t-l','style="font-size:19px"')}
${PILL(145,160,'inflammation','#e3ecf9','#1f4a8a',15)}${PILL(145,204,'nutrition','#e3ecf9','#1f4a8a',15)}${PILL(145,248,'low oxygen','#e3ecf9','#1f4a8a',15)}${PILL(145,292,'trauma','#e3ecf9','#1f4a8a',15)}
${T(145,350,'some favor adaptation,','t-s','style="font-size:15px"')}${T(145,372,'others injury','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up">${BOX(280,70,240,360,'#f6f8fb')}${T(400,104,'2. Severity + speed','t-l','style="font-size:19px"')}
${T(340,140,'slow narrowing','t-s','style="font-size:14px;font-weight:700"')}${kid(340,200,.62,'#c98a7f')}${T(340,262,'atrophy','t-s f-teal','style="font-size:16px;font-weight:700"')}
${T(462,140,'sudden clot','t-s','style="font-size:14px;font-weight:700"')}${kid(462,200,.95,'#a4473f')}<path d="M440 182 l18 14 l-6 18 l22 10" fill="#3a2020" stroke="#3a2020" stroke-width="10" stroke-linejoin="round" opacity=".7"/>${T(462,262,'infarct','t-s f-coral','style="font-size:16px;font-weight:700"')}
${T(400,330,'same artery,','t-s','style="font-size:15px"')}${T(400,352,'different speed,','t-s','style="font-size:15px"')}${T(400,374,'different result','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up">${BOX(540,70,230,360,'#f6f8fb')}${T(655,104,'3. Type of cell','t-l','style="font-size:19px"')}
<g transform="translate(655 172)"><circle r="18" fill="#cdbde6"/><circle r="8" fill="#5b4a8a"/>${[0,1,2,3,4].map(i=>{const a=i*1.256;return `<path d="M${(Math.cos(a)*18).toFixed(0)} ${(Math.sin(a)*18).toFixed(0)} L${(Math.cos(a)*42).toFixed(0)} ${(Math.sin(a)*42).toFixed(0)}" stroke="#8a74b8" stroke-width="4" stroke-linecap="round"/>`}).join('')}</g>
${T(655,240,'neuron: 3–5 min','t-s f-coral','style="font-size:16px;font-weight:700"')}
<rect x="585" y="280" width="140" height="34" rx="16" fill="#e8a0a0"/><path d="M600 297 h110" stroke="#c96262" stroke-width="2" stroke-dasharray="4 4"/>
${T(655,342,'skeletal muscle:','t-s f-teal','style="font-size:16px;font-weight:700"')}${T(655,364,'hours','t-s f-teal','style="font-size:16px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Common causes of injury',steps:[
 "Injury has many causes you'll meet again in every organ: inflammation and infection, too little or too much nutrition, low oxygen, trauma, and genetic mutations that leave proteins missing or misfolded.",
 "Low oxygen, or hypoxia, means too little oxygen is delivered to tissues. It's behind heart attacks and most strokes.",
 "Why does oxygen matter so much? Oxygen is the final electron acceptor in the mitochondrial electron transport chain. Without it, oxidative phosphorylation slows, ATP falls, and the cell runs out of energy."],
html:()=>{const C=[['Inflammation','infection, autoimmune'],['Nutrition','deficiency or excess'],['Hypoxia','low O₂ delivery'],['Trauma','e.g. a wound'],['Genetic','faulty proteins']];
return `<svg viewBox="0 0 800 450">
${T(400,50,'Many causes, one model','t-h2','data-s="0"')}
<g data-s="0">${C.map(([a,b],i)=>`<g class="up" data-s="0" style="transition-delay:${(i*.2).toFixed(1)}s"><rect x="${28+i*152}" y="72" width="136" height="92" rx="16" fill="${i===2?'#e3ecf9':'#f6f8fb'}" id="cz${i}" stroke="${i===2?'#3d7fd6':'#dfe5ef'}" stroke-width="2"/>${T(96+i*152,110,a,'t-l','style="font-size:17px"')}${T(96+i*152,138,b,'t-s','style="font-size:13px"')}</g>`).join('')}</g>
<g data-s="1"><path d="M400 168 V196" stroke="#3d7fd6" stroke-width="4" marker-end="url(#ah)"/>${PILL(400,220,'Hypoxia = too little oxygen delivered to tissue','#13284d','#fff',17)}</g>
<g data-s="2"><g transform="translate(400 330)"><ellipse rx="300" ry="70" fill="#fdf0e2" stroke="#e0a56a" stroke-width="3"/><path d="M-280 0 Q-150 -40 0 0 T280 0" fill="none" stroke="#e0a56a" stroke-width="3"/>
${[-220,-130,-40].map((x,i)=>`<circle class="tb popc" style="animation-delay:${(.3+i*.35).toFixed(2)}s" cx="${x}" cy="-14" r="11" fill="#e0a526"/><text x="${x}" y="-10" text-anchor="middle" style="font:800 10px system-ui;fill:#fff">e⁻</text>`).join('')}
<circle cx="70" cy="-10" r="16" fill="#3d7fd6"/><text x="70" y="-5" text-anchor="middle" style="font:800 12px system-ui;fill:#fff">O₂</text>${ARR(92,-10,150,-10,'#1f8a4c')}
<rect x="160" y="-32" width="92" height="44" rx="12" fill="#1f8a4c"/><text x="206" y="-4" text-anchor="middle" style="font:800 18px system-ui;fill:#fff">ATP</text></g>
${T(400,428,'oxygen takes the last electron, so ATP can be made','t-s','style="font-size:15px;font-weight:700"')}</g>
</svg>`},fx:{1:'pop'}});

SC.push({title:'Three roads to hypoxia',steps:[
 "Oxygen reaches tissue in three stages: blood must flow to the organ, the blood must pick up enough oxygen in the lungs, and the blood must be able to carry it.",
 "Break any stage and you get hypoxia: poor blood flow is ischemia, low oxygen in the blood is hypoxemia, and poor carrying is a decreased oxygen-carrying capacity. We'll take them one at a time."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Three ways to starve a tissue of oxygen','t-h2','data-s="0"')}
<g data-s="0">${[['Lungs load the blood','🫁',140],['Hemoglobin carries it','🩸',400],['Blood flows to tissue','➜',660]].map(([t,ic,x],i)=>`<g class="up" data-s="0" style="transition-delay:${(i*.3).toFixed(1)}s">${BOX(x-120,84,240,150,'#f6f8fb')}<text x="${x}" y="150" text-anchor="middle" style="font-size:40px">${ic}</text>${T(x,206,t,'t-l','style="font-size:17px"')}</g>`).join('')}</g>
<g data-s="1">${[['Hypoxemia','low O₂ in blood','#e3ecf9','#1f4a8a',140],['↓ O₂-carrying capacity','anemia · CO · metHb','#fff1c2','#7a5400',400],['Ischemia','low blood flow','#fde8eb','#b3243a',660]].map(([t,s,b,f,x],i)=>`<g class="pop tb" data-s="1" style="animation-delay:${(i*.25).toFixed(2)}s">${ARR(x,240,x,272,f)}<rect x="${x-125}" y="282" width="250" height="96" rx="18" fill="${b}"/>${T(x,320,t,'t-l','style="font-size:18px;fill:'+f+'"')}${T(x,350,s,'t-s','style="font-size:15px"')}</g>`).join('')}
${T(400,420,'all three end the same way: hypoxia → low ATP → injury','t-s f-coral','style="font-size:16px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Ischemia: blocked flow',steps:[
 "Ischemia is decreased blood flow through an organ. Picture an artery bringing fresh blood in and a vein carrying it out.",
 "The familiar way is a blocked inflow: atherosclerosis narrows an artery, as in the coronary arteries in angina.",
 "Less obvious, and a favorite exam point: blocking the outflow also causes ischemia, because fresh blood can't move through. In Budd–Chiari syndrome a clot in the hepatic vein causes liver infarction. Its most common cause is polycythemia vera, whose thick blood clots easily; other clotting states, like lupus anticoagulant, also do it.",
 "The third way is shock: a body-wide drop in blood flow to vital organs, from a failing heart, blood loss, sepsis, anaphylaxis or nerve injury."],
html:()=>{let dots='';for(let i=0;i<8;i++)dots+=`<circle class="fl" r="7" fill="#d1344b" data-i="${i}"/>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'Ischemia: less blood through the organ','t-h2','data-s="0"')}
<g data-s="0"><path id="flowP" d="M60 170 H300 M300 170 C330 170 330 140 360 140 H440 C470 140 470 170 500 170 H740" fill="none" stroke="none"/>
<rect x="60" y="156" width="250" height="28" rx="14" fill="#fbe1e4" stroke="#e0a0aa" stroke-width="2"/><rect x="490" y="156" width="250" height="28" rx="14" fill="#e0e6f5" stroke="#9fb0d6" stroke-width="2"/>
<rect x="300" y="96" width="200" height="140" rx="40" fill="#f0d7c9" stroke="#c99b86" stroke-width="3"/>${T(400,174,'organ','t-l','style="font-size:19px;fill:#7a4a2a"')}
${T(185,214,'artery (in)','t-s','style="font-size:15px;font-weight:700"')}${T(615,214,'vein (out)','t-s','style="font-size:15px;font-weight:700"')}<g id="dots">${dots}</g></g>
<g data-s="1" class="pop tb"><rect x="200" y="150" width="26" height="40" rx="6" fill="#e0a526"/>${T(213,136,'plaque','t-s','style="font-size:14px;font-weight:700"')}${PILL(150,268,'Inflow blocked: atherosclerosis','#fde8eb','#b3243a',15)}</g>
<g data-s="2" class="pop tb"><rect x="580" y="150" width="26" height="40" rx="6" fill="#6b1f2a"/>${T(593,136,'clot','t-s','style="font-size:14px;font-weight:700"')}
<rect x="430" y="250" width="350" height="96" rx="16" fill="#13284d"/>${T(605,280,'Outflow blocked: Budd–Chiari','t-l f-white','style="font-size:17px"')}${T(605,306,'hepatic vein clot → liver infarction','t-s f-white','style="font-size:14px"')}${T(605,330,'#1 cause: polycythemia vera','t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"')}</g>
<g data-s="3" class="up"><rect x="20" y="360" width="760" height="70" rx="18" fill="#fff4d6"/>${T(80,402,'Shock','t-l','style="font-size:20px;fill:#7a5400"')}
${['cardiogenic','hypovolemic','septic','anaphylactic','neurogenic'].map((s,i)=>PILL(205+i*122,396,s,'#fff','#7a5400',14)).join('')}</g>
</svg>`},
on:{0:()=>{const P=$s('#flowP'),L=P.getTotalLength(),ds=[...stage.querySelectorAll('.fl')];let t=0;loop(dt=>{const sp=stage.dataset.slow?40:110;t+=dt*sp;ds.forEach((d,i)=>{const p=P.getPointAtLength((t+i*L/8)%L);d.setAttribute('cx',p.x);d.setAttribute('cy',p.y)})})},
 1:()=>{stage.dataset.slow=1},2:()=>{stage.dataset.slow=1}},fx:{1:'lock',2:'lock'}});

SC.push({title:'Hypoxemia: the oxygen relay',steps:[
 "Hypoxemia means a low partial pressure of oxygen in arterial blood: PaO₂ below about 60 mm Hg, which usually means a saturation (SaO₂) below about 90 percent.",
 "Think of oxygen as a relay. Inspired air (FiO₂) fills the alveoli (PAO₂). That pressure pushes oxygen across the wall into the arteries (PaO₂), and the arterial pressure loads hemoglobin (SaO₂). Weaken an early runner and every later number falls.",
 "At high altitude, the air itself holds less oxygen, so FiO₂ is effectively lower and everything downstream drops.",
 "Carbon dioxide and oxygen share the space in the alveoli. When carbon dioxide builds up, from hypoventilation or the trapped air of COPD, alveolar oxygen must fall.",
 "In interstitial fibrosis, the wall between alveolus and capillary is thick, so oxygen can't cross well even when the alveoli are full of it.",
 "A MedPath addition: mismatched airflow and blood flow (V/Q mismatch), and right-to-left shunts, also cause hypoxemia. They're the commonest causes in real patients."],
html:()=>{const R=[['FiO₂','inspired air',100],['PAO₂','alveoli',300],['PaO₂','arteries',500],['SaO₂','hemoglobin',700]];
return `<svg viewBox="0 0 800 450">
${T(400,50,'Hypoxemia: low oxygen in the blood','t-h2','data-s="0"')}
<g data-s="0" class="pop tb"><rect x="190" y="64" width="420" height="48" rx="24" fill="#13284d"/>${T(400,95,'PaO₂ < 60 mm Hg  ·  SaO₂ < 90%','t-l f-white','style="font-size:19px"')}</g>
<g data-s="1">${R.map(([a,b,x],i)=>`<g class="up" data-s="1" style="transition-delay:${(i*.35).toFixed(2)}s">${i?ARR(x-150,200,x-72,200,'#3d7fd6'):''}<rect id="rb${i}" x="${x-68}" y="150" width="136" height="100" rx="18" fill="#e3ecf9" stroke="#3d7fd6" stroke-width="3" style="transition:fill 1s,stroke 1s"/>${T(x,196,a,'t-l','style="font-size:24px;fill:#1f4a8a"')}${T(x,226,b,'t-s','style="font-size:15px"')}</g>`).join('')}</g>
<g data-s="2" class="up">${PILL(100,290,'⛰ high altitude','#fde8eb','#b3243a',15)}${ARR(100,272,100,256,'#d1344b')}</g>
<g data-s="3" class="up">${PILL(300,330,'↑ CO₂: hypoventilation, COPD','#fde8eb','#b3243a',15)}${ARR(300,312,300,256,'#d1344b')}</g>
<g data-s="4" class="up">${PILL(410,290,'thick wall: fibrosis','#fde8eb','#b3243a',15)}${ARR(410,272,400,212,'#d1344b')}</g>
<g data-s="5" class="up"><rect x="90" y="368" width="620" height="62" rx="18" fill="#e3f5ea"/>${T(400,396,'MedPath addition: V/Q mismatch and right-to-left shunt','t-l f-teal','style="font-size:17px"')}${T(400,419,'the most common causes in practice','t-s','style="font-size:14px"')}</g>
</svg>`},
on:{2:()=>{[0,1,2,3].forEach(i=>later(()=>{const r=$s('#rb'+i);r.style.fill='#fde8eb';r.style.stroke='#d1344b'},instantFlag?0:300+i*350))},
 3:()=>{[1,2,3].forEach(i=>{const r=$s('#rb'+i);r.style.fill='#fde8eb';r.style.stroke='#d1344b'})},4:()=>{[2,3].forEach(i=>{const r=$s('#rb'+i);r.style.fill='#fde8eb';r.style.stroke='#d1344b'})}}});

SC.push({title:'Anemia: fewer carriers',steps:[
 "Almost all the oxygen in blood rides on hemoglobin inside red cells. So the third road to hypoxia is losing that carrying power, even when the lungs work perfectly.",
 "In anemia, there are fewer red cells. The lungs load oxygen normally, so PaO₂ is normal. Every remaining hemoglobin is still full, so SaO₂ is normal too.",
 "The problem is the total: fewer full carriers means less oxygen reaches the tissue. Like a bus company with fewer buses, every bus is full, but fewer passengers get delivered."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Anemia: full carriers, but fewer of them','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,350,250,'#f6f8fb')}${T(205,106,'Normal','t-l f-teal','style="font-size:20px"')}${HBC(110,200,'oooo')}${HBC(205,200,'oooo')}${HBC(300,200,'oooo')}${T(205,300,'3 cells, all full','t-s','style="font-size:15px"')}</g>
<g data-s="1">${BOX(420,74,350,250,'#fde8eb')}${T(595,106,'Anemia','t-l f-coral','style="font-size:20px"')}${HBC(540,200,'oooo')}${HBC(650,200,'oooo')}${T(595,300,'2 cells, each still full','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up">${PILL(220,358,'PaO₂ normal','#e3f5ea','#1f6b3c',16)}${PILL(400,358,'SaO₂ normal','#e3f5ea','#1f6b3c',16)}${PILL(590,358,'O₂ content ↓','#fde8eb','#b3243a',16)}</g>
<g data-s="2" class="pop tb"><rect x="130" y="390" width="540" height="46" rx="23" fill="#13284d"/>${T(400,420,'the saturation is a percentage, not a total','t-l f-white','style="font-size:17px"')}</g>
</svg>`});

SC.push({title:'Carbon monoxide',steps:[
 "Carbon monoxide is a colorless, odorless gas that binds hemoglobin more than 200 times as tightly as oxygen and doesn't let go. Each seat it takes is a seat oxygen can't use.",
 "The lungs are fine, so PaO₂ is normal. But the share of hemoglobin carrying oxygen drops, so the true SaO₂ is decreased.",
 "Classic exposures: smoke from fires, car exhaust in a closed space, and faulty gas heaters or furnaces, often in winter, with several people in one home sick at once.",
 "The classic sign is cherry-red skin, which is misleading because the tissues are starved of oxygen. Headache is the earliest symptom; heavier exposure brings confusion, then coma and death.",
 "MedPath additions: a standard pulse oximeter can read falsely normal, because it can't tell carboxyhemoglobin from oxyhemoglobin. Treat with 100 percent oxygen, and hyperbaric oxygen for severe cases."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Carbon monoxide steals the seats','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,70,300,200,'#f6f8fb')}${HBC(110,160,'oooo','normal')}<g id="coHb">${HBC(250,160,'ococ','with CO')}</g>${T(180,250,'CO grabs Hb >200× harder than O₂','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${PILL(110,300,'PaO₂ normal','#e3f5ea','#1f6b3c',15)}${PILL(260,300,'SaO₂ ↓','#fde8eb','#b3243a',15)}</g>
<g data-s="2" class="up">${BOX(360,70,410,140,'#fff4d6')}${T(565,100,'Where it comes from','t-l','style="font-size:18px;fill:#7a5400"')}
${PILL(455,140,'🔥 fire smoke','#fff','#7a5400',15)}${PILL(650,140,'🚗 car exhaust','#fff','#7a5400',15)}${PILL(565,184,'gas heater / furnace','#fff','#7a5400',15)}</g>
<g data-s="3" class="up">${BOX(360,224,410,120,'#fde8eb')}<circle cx="420" cy="284" r="34" fill="#ef5a6f"/><circle cx="410" cy="276" r="4" fill="#3a1f24"/><circle cx="430" cy="276" r="4" fill="#3a1f24"/><path d="M410 296 q10 6 20 0" stroke="#3a1f24" stroke-width="3" fill="none"/>
${T(600,262,'cherry-red skin (misleading)','t-l f-coral','style="font-size:16px"')}${T(600,290,'first: headache','t-s','style="font-size:15px;font-weight:700"')}${T(600,316,'then confusion → coma → death','t-s','style="font-size:15px"')}</g>
<g data-s="4" class="up"><rect x="30" y="352" width="740" height="80" rx="18" fill="#e3f5ea"/>${T(400,382,'MedPath addition: pulse oximeter may read falsely normal','t-l f-teal','style="font-size:17px"')}${T(400,410,'treat: 100% O₂ · hyperbaric O₂ if severe','t-s','style="font-size:15px;font-weight:700"')}</g>
</svg>`,fx:{0:'lock'}});

SC.push({title:'Methemoglobinemia',steps:[
 "Heme iron must be in the ferrous state, Fe²⁺, to carry oxygen. An easy rule: Fe two binds O two. When iron is oxidized to ferric Fe³⁺, it can't bind oxygen. That's methemoglobin.",
 "As with carbon monoxide, the lungs are fine: PaO₂ is normal, but SaO₂ is decreased.",
 "It's caused by oxidant stress: classically sulfa drugs and nitrates, and in MedPath's list also dapsone and topical anesthetics like benzocaine. Newborns are prone too, because their enzymes that reduce iron back to Fe²⁺ are still immature.",
 "The classic picture is cyanosis with chocolate-colored blood. Treatment is IV methylene blue, which helps reduce Fe³⁺ back to Fe²⁺."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Methemoglobinemia: iron in the wrong state','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,70,370,180,'#f6f8fb')}
<circle cx="110" cy="150" r="36" fill="#d1344b"/><text x="110" y="157" text-anchor="middle" style="font:800 20px system-ui;fill:#fff">Fe²⁺</text>${ARR(150,150,190,150,'#1f8a4c')}<circle cx="212" cy="150" r="18" fill="#3d7fd6"/><text x="212" y="155" text-anchor="middle" style="font:800 12px system-ui;fill:#fff">O₂</text>${T(150,214,'binds O₂','t-s f-teal','style="font-size:15px;font-weight:700"')}
<g class="pop tb" data-s="0" style="animation-delay:.8s"><circle cx="310" cy="150" r="36" fill="#7a4a2a"/><text x="310" y="157" text-anchor="middle" style="font:800 20px system-ui;fill:#fff">Fe³⁺</text><path d="M350 130 l30 40 M380 130 l-30 40" stroke="#d1344b" stroke-width="5" stroke-linecap="round"/>${T(325,214,"can't bind O₂",'t-s f-coral','style="font-size:15px;font-weight:700"')}</g></g>
<g data-s="1" class="up">${PILL(110,282,'PaO₂ normal','#e3f5ea','#1f6b3c',15)}${PILL(275,282,'SaO₂ ↓','#fde8eb','#b3243a',15)}</g>
<g data-s="2" class="up">${BOX(420,70,350,180,'#fff4d6')}${T(595,100,'Oxidant stress','t-l','style="font-size:18px;fill:#7a5400"')}
${PILL(520,140,'sulfa drugs','#fff','#7a5400',15)}${PILL(680,140,'nitrates','#fff','#7a5400',15)}${PILL(595,182,'+ dapsone, benzocaine','#fff','#1f6b3c',14)}${PILL(595,224,'newborns: immature enzymes','#fff','#7a5400',14)}</g>
<g data-s="3" class="up"><rect x="30" y="316" width="740" height="116" rx="18" fill="#f6f8fb"/>
<path d="M90 346 h40 v60 a20 20 0 0 1 -40 0z" fill="#fff" stroke="#a9b3c4" stroke-width="2"/><path d="M92 370 h36 v36 a18 18 0 0 1 -36 0z" fill="#6b3a1f"/>
${T(300,360,'cyanosis + chocolate-colored blood','t-l','style="font-size:18px;fill:#6b3a1f"')}${T(300,392,'treat: IV methylene blue','t-l','style="font-size:18px;fill:#1f4a8a"')}
<circle cx="560" cy="374" r="26" fill="#7a4a2a"/><text x="560" y="380" text-anchor="middle" style="font:800 14px system-ui;fill:#fff">Fe³⁺</text>${ARR(590,374,654,374,'#2f5fd0')}<circle cx="684" cy="374" r="26" fill="#d1344b"/><text x="684" y="380" text-anchor="middle" style="font:800 14px system-ui;fill:#fff">Fe²⁺</text></g>
</svg>`,fx:{3:'right'}});

SC.push({title:'Reading the numbers',steps:[
 "Lining the causes up shows a pattern that examiners love. Only hypoxemia lowers PaO₂. Anemia leaves both numbers normal.",
 "Carbon monoxide and methemoglobin keep PaO₂ normal but lower SaO₂. Tell them apart by the clue: cherry-red skin and a fire or heater, or cyanosis with chocolate-colored blood after an oxidant drug."],
html:()=>{const R=[['Hypoxemia','↓','↓','lung or air problem',0],['Anemia','normal','normal','fewer red cells',0],['Carbon monoxide','normal','↓','cherry-red · headache',1],['Methemoglobinemia','normal','↓','chocolate blood · cyanosis',1]];
const X=[40,300,420,540];const c=v=>v==='↓'?'#b3243a':'#1f6b3c';
return `<svg viewBox="0 0 800 450">
${T(400,50,'PaO₂ and SaO₂ by cause','t-h2','data-s="0"')}
<g data-s="0">${['Cause','PaO₂','SaO₂','Clue'].map((h,i)=>`<text x="${X[i]+(i&&i<3?30:8)}" y="92" ${i&&i<3?'text-anchor="middle"':''} class="t-l" style="font-size:16px;fill:#56627a">${h}</text>`).join('')}</g>
${R.map((r,i)=>`<g class="up" data-s="${r[4]}" style="transition-delay:${(i%2*.3).toFixed(1)}s"><rect x="24" y="${108+i*72}" width="752" height="62" rx="14" fill="${i%2?'#fff':'#f6f8fb'}"/>
<text x="${X[0]+8}" y="${146+i*72}" style="font:800 18px system-ui;fill:#13284d">${r[0]}</text>
<text x="${X[1]+30}" y="${146+i*72}" text-anchor="middle" style="font:800 18px system-ui;fill:${c(r[1])}">${r[1]}</text>
<text x="${X[2]+30}" y="${146+i*72}" text-anchor="middle" style="font:800 18px system-ui;fill:${c(r[2])}">${r[2]}</text>
<text x="${X[3]+8}" y="${146+i*72}" style="font:500 15px system-ui;fill:#0f1b30">${r[3]}</text></g>`).join('')}
<g data-s="1" class="pop tb"><rect x="150" y="402" width="500" height="40" rx="20" fill="#13284d"/>${T(400,428,'normal PaO₂ + low SaO₂ → think Hb problem','t-l f-white','style="font-size:16px"')}</g>
</svg>`}});

SC.push({title:'No oxygen, no ATP',steps:[
 "Whatever the road, hypoxia stalls oxidative phosphorylation and ATP falls. Three ATP-powered systems fail first.",
 "The sodium–potassium pump stops. Sodium builds up inside the cell, water follows it in, and the cell swells.",
 "The calcium pumps fail. The cell normally keeps calcium in the cytosol extremely low, pushing it out or storing it in the ER and mitochondria. Now cytosolic calcium rises, and calcium switches on damaging enzymes.",
 "The cell falls back on anaerobic glycolysis. It makes little ATP and produces lactic acid, and the falling pH makes proteins and DNA clump and precipitate."],
html:()=>{let na='';for(let i=0;i<8;i++)na+=`<circle class="tb popc" style="animation-delay:${(.2+i*.12).toFixed(2)}s" cx="${110+(i%4)*32}" cy="${240+Math.floor(i/4)*30}" r="9" fill="#e0a526"/>`;
let ca='';for(let i=0;i<7;i++)ca+=`<circle class="tb popc" style="animation-delay:${(.2+i*.12).toFixed(2)}s" cx="${345+(i%4)*36}" cy="${240+Math.floor(i/4)*34}" r="8" fill="#8a4fc4"/>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'Low ATP breaks three machines','t-h2','data-s="0"')}
<g data-s="0"><rect x="250" y="62" width="300" height="60" rx="30" fill="#fde8eb"/>${T(400,100,'ATP ↓','t-l f-coral','style="font-size:24px"')}
<g id="atpbar"><rect x="570" y="80" width="160" height="24" rx="12" fill="#e5e9f0"/><rect id="atpfill" x="570" y="80" width="160" height="24" rx="12" fill="#1f8a4c" style="transition:width 2.5s"/></g></g>
<g data-s="1" class="up">${BOX(30,140,236,290,'#fff4d6')}${T(148,170,'Na⁺–K⁺ pump','t-l','style="font-size:18px;fill:#7a5400"')}<rect x="80" y="200" width="136" height="110" rx="30" fill="#e3ecf9" stroke="#8fa9cf" stroke-width="3" id="swc" style="transition:all 2s"/>${na}
${T(148,346,'Na⁺ in, water follows','t-s','style="font-size:15px"')}${T(148,372,'→ cell swells','t-s','style="font-size:16px;font-weight:700"')}</g>
<g data-s="2" class="up">${BOX(282,140,236,290,'#efe0f2')}${T(400,170,'Ca²⁺ pumps','t-l','style="font-size:18px;fill:#6b3a85"')}<rect x="330" y="200" width="140" height="110" rx="30" fill="#fff" stroke="#b991c9" stroke-width="3"/>${ca}
${T(400,346,'cytosolic Ca²⁺ ↑','t-s','style="font-size:15px"')}${T(400,372,'→ enzymes switch on','t-s','style="font-size:16px;font-weight:700"')}</g>
<g data-s="3" class="up">${BOX(534,140,236,290,'#fde8eb')}${T(652,170,'Anaerobic glycolysis','t-l f-coral','style="font-size:17px"')}
${T(652,214,'glucose → lactic acid','t-s','style="font-size:15px;font-weight:700"')}${T(652,240,'little ATP','t-s','style="font-size:15px"')}
<rect x="590" y="262" width="124" height="34" rx="10" fill="#fff" stroke="#e0a0aa" stroke-width="2"/>${T(652,285,'pH ↓','t-l f-coral','style="font-size:18px"')}
${T(652,346,'proteins + DNA','t-s','style="font-size:15px"')}${T(652,372,'precipitate','t-s','style="font-size:16px;font-weight:700"')}</g>
</svg>`},
on:{0:()=>{later(()=>{const f=$s('#atpfill');if(f)f.setAttribute('width',36)},instantFlag?0:400)},1:()=>{later(()=>{const c=$s('#swc');c.setAttribute('x',66);c.setAttribute('y',190);c.setAttribute('width',164);c.setAttribute('height',130)},instantFlag?0:900)}}});

SC.push({title:'Reversible injury: the swollen cell',steps:[
 "The early phase of injury is reversible: restore oxygen and the cell recovers. Its hallmark is cellular swelling, and almost every other early change follows from it.",
 "Cells with microvilli, like proximal tubule cells and gut lining cells, lose them. As the cell fills with water, the fine folds are pulled flat, the way a crumpled paper bag smooths out when you blow into it.",
 "Water also pushes the membrane away from the cytoskeleton beneath it, forming bubbles on the surface: membrane blebs.",
 "Inside, the rough endoplasmic reticulum swells. Its ribosomes are only loosely attached, so they fall off, and protein synthesis drops."],
html:()=>{let mv='';for(let i=0;i<9;i++)mv+=`<rect class="mv" x="${168+i*22}" y="110" width="12" height="44" rx="6" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2" style="transition:all 2s"/>`;
let rb='';for(let i=0;i<10;i++){const x=298+(i%5)*30,y=i<5?252:318;rb+=`<circle class="rb" cx="${x}" cy="${y}" r="5" fill="#2f5fd0" style="transition:transform 1.6s ${(i*.08).toFixed(2)}s,opacity 1.6s"/>`}
return `<svg viewBox="0 0 800 450">
${T(400,50,'Reversible injury: everything swells','t-h2','data-s="0"')}
<g data-s="0"><g id="rcell" style="transition:transform 2s;transform-origin:280px 260px">${mv}<rect x="150" y="146" width="260" height="230" rx="26" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="3"/>
<circle cx="225" cy="230" r="30" fill="#7a4a6e"/>
<path id="rer" d="M290 264 h134 M290 306 h134" stroke="#8fa9cf" style="stroke-width:12px;transition:stroke-width 1.6s" stroke-linecap="round" fill="none"/>${rb}
<g id="blebs" style="opacity:0;transition:opacity 1.4s"><circle cx="410" cy="220" r="22" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="3"/><circle cx="150" cy="320" r="18" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="3"/></g></g>
${T(280,412,'hypoxic cell','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="0" class="pop tb">${PILL(620,110,'Hallmark: swelling','#fff1c2','#7a5400',17)}</g>
<g data-s="1" class="up">${PILL(620,170,'lost microvilli','#fff','#13284d',16)}</g>
<g data-s="2" class="up">${PILL(620,224,'membrane blebs','#fff','#13284d',16)}</g>
<g data-s="3" class="up">${PILL(620,278,'swollen rough ER','#fff','#13284d',16)}${PILL(620,332,'ribosomes fall off','#fff','#13284d',16)}${PILL(620,386,'↓ protein synthesis','#fde8eb','#b3243a',16)}</g>
</svg>`},
on:{0:()=>{later(()=>{const c=$s('#rcell');if(c)c.style.transform='scale(1.08)'},instantFlag?0:600)},
 1:()=>{stage.querySelectorAll('.mv').forEach(m=>{m.setAttribute('y',140);m.setAttribute('height',10)})},
 2:()=>{$s('#blebs').style.opacity=1},
 3:()=>{$s('#rer').style.strokeWidth='24px';stage.querySelectorAll('.rb').forEach((r,i)=>{r.style.transform=`translate(${(i%3-1)*12}px,${i<5?-22-(i%3)*8:24+(i%3)*8}px)`;r.style.opacity=.35})}},fx:{2:'pop'}});

SC.push({title:'Irreversible injury: broken membranes',steps:[
 "If injury continues, it crosses a point of no return. The hallmark of irreversible injury is membrane damage, and three membranes matter most.",
 "The plasma membrane. Contents leak out into the blood, which is exactly what we measure: troponin after a heart attack, liver enzymes in hepatitis. Their presence in blood means cells have been irreversibly injured. Calcium also floods in from outside.",
 "The mitochondrial membranes. The electron transport chain sits on the inner mitochondrial membrane, so once it's damaged, the cell can't make ATP even if oxygen returns. And cytochrome c leaks into the cytosol, where it triggers apoptosis.",
 "The lysosomal membrane. Lysosomes hold enzymes that break molecules down. When they leak, and calcium is already high to activate them, the enzymes digest the cell from within."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Irreversible injury: membranes break','t-h2','data-s="0"')}
<g data-s="0"><rect x="40" y="76" width="300" height="300" rx="34" fill="#fde2cf" stroke="#c96262" stroke-width="4" stroke-dasharray="40 12" id="pm"/>
<circle cx="110" cy="160" r="26" fill="#7a4a6e"/>
<g transform="translate(220 270)"><ellipse rx="66" ry="34" fill="#f8d9b8" stroke="#c97e3c" stroke-width="3"/><path d="M-50 0 q12 -22 24 0 t24 0 t24 0 t24 0" fill="none" stroke="#c97e3c" stroke-width="3"/></g>
<g transform="translate(250 150)"><circle r="28" fill="#efe0f2" stroke="#b991c9" stroke-width="3"/>${[[-8,-6],[8,4],[-2,12]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#6b3a85"/>`).join('')}</g>
${PILL(560,90,'Hallmark: membrane damage','#fde8eb','#b3243a',17)}</g>
<g data-s="1" class="up"><g>${[0,1,2,3].map(i=>`<circle class="tb popc" style="animation-delay:${(.2+i*.25).toFixed(2)}s" cx="${352+(i%2)*14}" cy="${150+i*26}" r="7" fill="#d1344b"/>`).join('')}${[0,1,2].map(i=>`<circle class="tb popc" style="animation-delay:${(.4+i*.25).toFixed(2)}s" cx="${70+i*40}" cy="${390-i*4}" r="7" fill="#8a4fc4"/>`).join('')}</g>
<rect x="400" y="124" width="370" height="84" rx="16" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(585,152,'1 · Plasma membrane','t-l','style="font-size:17px"')}${T(585,178,'enzymes leak to blood: troponin, liver enzymes','t-s','style="font-size:14px"')}${T(585,198,'Ca²⁺ floods in','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="up"><rect x="400" y="218" width="370" height="84" rx="16" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(585,246,'2 · Mitochondrial membrane','t-l','style="font-size:17px;fill:#a2521b"')}${T(585,272,'inner membrane (ETC) lost: no ATP even with O₂','t-s','style="font-size:14px"')}${T(585,292,'cytochrome c leaks → apoptosis','t-s','style="font-size:14px;font-weight:700"')}
${[0,1,2].map(i=>`<circle class="tb popc" style="animation-delay:${(.3+i*.25).toFixed(2)}s" cx="${180+i*22}" cy="${318+i*6}" r="6" fill="#c97e3c"/>`).join('')}</g>
<g data-s="3" class="up"><rect x="400" y="312" width="370" height="84" rx="16" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(585,340,'3 · Lysosomal membrane','t-l','style="font-size:17px;fill:#6b3a85"')}${T(585,366,'digestive enzymes leak,','t-s','style="font-size:14px"')}${T(585,386,'activated by Ca²⁺ → cell digests itself','t-s','style="font-size:14px;font-weight:700"')}
${[0,1,2,3].map(i=>`<circle class="tb popc" style="animation-delay:${(.3+i*.2).toFixed(2)}s" cx="${210+(i%2)*40}" cy="${110+Math.floor(i/2)*80}" r="6" fill="#6b3a85"/>`).join('')}</g>
</svg>`,fx:{1:'burst',2:'burst',3:'burst'}});

SC.push({title:'Putting it together',steps:[
 "Here is the whole chain on one screen: three roads to hypoxia, the energy failure they share, and the two stages of injury.",
 "Remember the two hallmarks: swelling means reversible, membrane damage means irreversible. The end result of irreversible injury is cell death, which is the next lesson."],
html:()=>`<svg viewBox="0 0 800 450">
<g data-s="0">${[['Ischemia','artery · vein · shock','#fde8eb','#b3243a'],['Hypoxemia','PaO₂ < 60','#e3ecf9','#1f4a8a'],['↓ O₂ carrying','anemia · CO · metHb','#fff1c2','#7a5400']].map(([t,s,b,f],i)=>`<g class="up" data-s="0" style="transition-delay:${(i*.2).toFixed(1)}s"><rect x="24" y="${60+i*80}" width="200" height="66" rx="14" fill="${b}"/>${T(124,88+i*80,t,'t-l','style="font-size:17px;fill:'+f+'"')}${T(124,112+i*80,s,'t-s','style="font-size:13px"')}${ARR(228,93+i*80,268,170,'#a9b3c4')}</g>`).join('')}
<rect x="274" y="134" width="150" height="74" rx="16" fill="#13284d"/>${T(349,166,'Hypoxia','t-l f-white','style="font-size:18px"')}${T(349,190,'ATP ↓','t-s f-white','style="font-size:15px"')}${ARR(428,171,458,171)}
<rect x="462" y="74" width="148" height="194" rx="16" fill="#fff1c2"/>${T(536,104,'Reversible','t-l','style="font-size:17px;fill:#7a5400"')}${T(536,132,'SWELLING','t-l','style="font-size:15px;fill:#7a5400"')}${['microvilli lost','blebs','RER swells','↓ protein'].map((s,i)=>T(536,164+i*24,s,'t-s','style="font-size:13px"')).join('')}${ARR(614,171,640,171,'#d1344b')}
<rect x="644" y="74" width="140" height="194" rx="16" fill="#fde2cf"/>${T(714,104,'Irreversible','t-l','style="font-size:16px;fill:#a2521b"')}${T(714,132,'MEMBRANES','t-l','style="font-size:14px;fill:#a2521b"')}${['plasma: enzymes','mito: cyt c','lysosome: digests'].map((s,i)=>T(714,164+i*24,s,'t-s','style="font-size:13px"')).join('')}
${T(400,316,'PaO₂ ↓ only in hypoxemia · SaO₂ ↓ in hypoxemia, CO, metHb','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="pop tb"><rect x="70" y="350" width="660" height="76" rx="24" fill="#d1344b"/>${T(400,382,'Swelling = reversible · membrane damage = irreversible','t-l f-white','style="font-size:19px"')}${T(400,410,'next lesson: cell death','t-s f-white','style="font-size:15px"')}</g>
</svg>`});

const Q=[
 {q:"Which factor best explains why a slowly narrowing renal artery causes atrophy, but a sudden embolus to the same artery causes infarction?",o:["Severity and speed of the stress","Type of cell affected","Genetic susceptibility of the kidney"],a:0,w:"Same stress, same organ: a slow, partial loss of blood flow allows adaptation, a sudden complete loss causes injury and death."},
 {q:"Which cell type tolerates hypoxia for the shortest time?",o:["Neurons","Skeletal muscle cells","Fibroblasts"],a:0,w:"Neurons are injured after only about 3–5 minutes without oxygen; skeletal muscle tolerates hours."},
 {q:"Why does hypoxia lower ATP?",o:["Oxygen is the final electron acceptor of the electron transport chain","Oxygen is needed to make glucose","Oxygen directly phosphorylates ADP"],a:0,w:"Without oxygen to accept electrons, oxidative phosphorylation stalls and ATP production falls."},
 {q:"The most common cause of Budd–Chiari syndrome is:",o:["Polycythemia vera","Hepatitis B","Alcohol use"],a:0,w:"Thick, clot-prone blood in polycythemia vera thromboses the hepatic vein, blocking outflow and causing liver infarction."},
 {q:"A patient with severe anemia will most likely have:",o:["Normal PaO₂ and normal SaO₂","Low PaO₂ and low SaO₂","Normal PaO₂ and low SaO₂"],a:0,w:"The lungs load oxygen normally and every remaining hemoglobin is full; total oxygen content is what falls."},
 {q:"Which change lowers alveolar PO₂ (PAO₂)?",o:["Buildup of carbon dioxide in the alveoli","A drop in red cell mass","Carbon monoxide bound to hemoglobin"],a:0,w:"Gases share alveolar space; when CO₂ rises (hypoventilation, COPD), alveolar O₂ must fall."},
 {q:"What is the earliest symptom of carbon monoxide poisoning?",o:["Headache","Coma","Cherry-red skin"],a:0,w:"Headache comes first; heavier exposure brings confusion, coma and death. Cherry-red skin is a classic but often late sign."},
 {q:"Cyanosis with chocolate-colored blood after a sulfa drug is best treated with:",o:["IV methylene blue","Hyperbaric oxygen","Vitamin K"],a:0,w:"This is methemoglobinemia; methylene blue helps reduce Fe³⁺ back to Fe²⁺ so hemoglobin can bind oxygen again."},
 {q:"Which finding is the hallmark of reversible cell injury?",o:["Cellular swelling","Leak of cytochrome c","Rupture of lysosomes"],a:0,w:"Sodium and water enter when the Na⁺–K⁺ pump fails; loss of microvilli, blebs and swollen ER all follow from swelling."},
 {q:"A raised serum troponin after chest pain mainly tells you that:",o:["Myocyte plasma membranes are damaged, so the injury is irreversible","Myocytes are swelling but will recover","The coronary artery has fully reopened"],a:0,w:"Enzymes leak into blood only when the plasma membrane is damaged, the hallmark of irreversible injury."}];
const V=[
 {t:"A cold night at home",s:"In January, a 34-year-old woman and her two children come to the emergency department with headache, nausea and confusion that began during the night. They heat their apartment with an old gas heater. Arterial blood gas shows a normal PaO₂; the pulse oximeter reads 99%.",q:"What is the most likely diagnosis?",o:["Carbon monoxide poisoning","Methemoglobinemia","Iron deficiency anemia","Hypoxemia from pneumonia","Viral gastroenteritis"],a:0,w:["Several people in one home, a gas heater, headache first and a normal PaO₂: carbon monoxide. The pulse oximeter can't tell carboxyhemoglobin from oxyhemoglobin, so it reads falsely normal; co-oximetry confirms it. Treat with 100% oxygen.","Methemoglobinemia follows an oxidant drug and causes cyanosis with chocolate-colored blood, not a household cluster with a gas heater.","Anemia develops slowly and wouldn't strike a whole family overnight.","Pneumonia lowers PaO₂; this PaO₂ is normal.","Gastroenteritis can cluster, but it doesn't explain confusion with a gas-heater exposure."]},
 {t:"Blue after a throat spray",s:"A 60-year-old man becomes short of breath and dusky blue minutes after his throat is sprayed with benzocaine before an endoscopy. Oxygen doesn't help. His PaO₂ is normal and drawn blood looks chocolate-brown.",q:"What is the best treatment?",o:["IV methylene blue","Hyperbaric oxygen","Blood transfusion","IV antibiotics","Inhaled bronchodilator"],a:0,w:["Benzocaine is an oxidant that turns Fe²⁺ to Fe³⁺ (methemoglobin). Methylene blue helps reduce the iron back to Fe²⁺.","Hyperbaric oxygen is for severe carbon monoxide poisoning, not methemoglobinemia.","He isn't anemic; his hemoglobin can't bind oxygen because the iron is oxidized.","There's no infection; the drug exposure explains it.","His airways and PaO₂ are fine; the problem is in hemoglobin."]},
 {t:"A swollen liver",s:"A 52-year-old man with a very high red cell count has two weeks of right upper abdominal pain, an enlarged tender liver and new ascites. Doppler ultrasound shows no flow in the hepatic veins.",q:"What is the mechanism of his liver injury?",o:["Ischemia from blocked venous outflow","Ischemia from blocked arterial inflow","Hypoxemia from low PaO₂","Reduced oxygen-carrying capacity","Direct viral injury of hepatocytes"],a:0,w:["Polycythemia vera makes thick, clot-prone blood; a hepatic vein clot (Budd–Chiari) stops blood moving through the liver, causing ischemia and infarction.","The hepatic veins, not the arteries, are blocked here.","His lungs are normal; the problem is flow through the liver.","He has more red cells than normal, not fewer.","Nothing suggests hepatitis; the imaging shows a vein clot."]}];
ANIM.lesson({slug:"cellular-injury",audio:1,les:["p-injury"],title:"Cellular injury",crumb:"Pathology · Cell injury, adaptation and death",
 lede:"What happens when stress overwhelms a cell: the three roads to hypoxia, why low ATP harms the cell, and the line between reversible and irreversible injury.",
 recap:`<table class="tbl"><thead><tr><th>Cause</th><th>PaO₂</th><th>SaO₂</th><th>Key point</th></tr></thead><tbody>
<tr><td>Ischemia</td><td>normal</td><td>normal</td><td>Arterial block, venous block (Budd–Chiari, PCV), shock</td></tr>
<tr><td>Hypoxemia</td><td>↓</td><td>↓</td><td>Altitude, hypoventilation/COPD, fibrosis; V/Q mismatch, shunt</td></tr>
<tr><td>Anemia</td><td>normal</td><td>normal</td><td>Fewer red cells; O₂ content ↓</td></tr>
<tr><td>Carbon monoxide</td><td>normal</td><td>↓</td><td>Fire, exhaust, gas heater; headache first; cherry-red</td></tr>
<tr><td>Methemoglobinemia</td><td>normal</td><td>↓</td><td>Fe³⁺; sulfa, nitrates, newborns; chocolate blood; methylene blue</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Low ATP:</b> Na⁺–K⁺ pump fails (swelling), Ca²⁺ rises (enzymes on), lactic acid (pH ↓).</div>
<div class="pearl"><b>Reversible:</b> cellular swelling → lost microvilli, blebs, swollen RER, ↓ protein synthesis.</div>
<div class="pearl"><b>Irreversible:</b> membrane damage → enzymes leak (troponin, liver enzymes), cytochrome c → apoptosis, lysosomes digest the cell.</div>
<div class="pearl"><b>Cell type matters:</b> neurons last 3–5 minutes without oxygen; skeletal muscle, hours.</div></div>`,quiz:Q,cases:V});
