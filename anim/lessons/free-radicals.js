/* Animated lesson: Free radical injury (MedPath Pathology, unit 1). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
/* molecule bubble with optional unpaired-electron dot */
const MOL=(x,y,t,bg,fg,rad=false,r=38)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${bg}"/><text y="7" text-anchor="middle" style="font:800 ${r>34?20:16}px system-ui;fill:${fg}">${t}</text>${rad?`<circle class="pulse" cx="${r*.72}" cy="${-r*.72}" r="8" fill="#e0a526" stroke="#fff" stroke-width="2"/>`:''}</g>`;
const RBOX=(x,y,w,t,s,bg,fg)=>`<rect x="${x}" y="${y}" width="${w}" height="74" rx="16" fill="${bg}"/>${T(x+w/2,y+32,t,'t-l','style="font-size:17px;fill:'+fg+'"')}${T(x+w/2,y+56,s,'t-s','style="font-size:14px"')}`;

SC.push({title:'What is a free radical?',steps:[
 "Electrons like to travel in pairs. A free radical is a molecule with an unpaired electron in its outer shell.",
 "That lone electron makes it unstable and reactive. It snatches an electron from the nearest molecule, which then becomes a radical itself, and the damage spreads in a chain reaction.",
 "So the danger isn't one radical. It's the chain it starts through membranes, proteins and DNA, unless something stops it."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'A free radical has an unpaired electron','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(220 200)"><circle r="70" fill="#e3ecf9"/><circle r="22" fill="#1f4a8a"/><circle r="56" fill="none" stroke="#9fb0d6" stroke-width="2" stroke-dasharray="4 4"/>
<circle cx="-56" cy="-8" r="7" fill="#1f4a8a"/><circle cx="-56" cy="8" r="7" fill="#1f4a8a"/><circle cx="56" cy="-8" r="7" fill="#1f4a8a"/><circle cx="56" cy="8" r="7" fill="#1f4a8a"/></g>${T(220,300,'stable: electrons in pairs','t-s f-teal','style="font-size:16px;font-weight:700"')}
<g transform="translate(560 200)"><circle r="70" fill="#fde8eb"/><circle r="22" fill="#b3243a"/><circle r="56" fill="none" stroke="#e0a0aa" stroke-width="2" stroke-dasharray="4 4"/>
<circle cx="-56" cy="-8" r="7" fill="#b3243a"/><circle cx="-56" cy="8" r="7" fill="#b3243a"/><circle class="pulse" cx="56" cy="0" r="9" fill="#e0a526"/></g>${T(560,300,'free radical: one alone','t-s f-coral','style="font-size:16px;font-weight:700"')}</g>
<g data-s="1">${[0,1,2,3].map(i=>`<g class="tb popc" style="animation-delay:${(i*.4).toFixed(1)}s">${MOL(130+i*180,375,'',i?'#fde8eb':'#fbd0d6','#b3243a',true,26)}${i<3?ARR(160+i*180,375,250+i*180,375,'#d1344b'):''}</g>`).join('')}</g>
<g data-s="2" class="pop tb"><rect x="190" y="410" width="420" height="34" rx="17" fill="#13284d"/>${T(400,433,'one radical → a chain reaction','t-l f-white','style="font-size:16px"')}</g>
</svg>`,fx:{1:'burst'}});

SC.push({title:'Normal production: oxygen and mitochondria',steps:[
 "Every cell makes some free radicals just by living. At the end of the electron transport chain, cytochrome c oxidase hands four electrons to oxygen, turning it safely into water.",
 "But sometimes oxygen gets only part of the job. One electron gives superoxide. Two give hydrogen peroxide. Three give the hydroxyl radical, the most dangerous of all.",
 "This partial reduction happens all the time. It's normal, and healthy cells clear it. Disease comes when production outpaces clearance."],
html:()=>{const S=[['O₂','oxygen','#e3ecf9','#1f4a8a',0],['O₂•⁻','superoxide','#fff1c2','#7a5400',1],['H₂O₂','hydrogen peroxide','#fde2cf','#a2521b',0],['•OH','hydroxyl','#d1344b','#fff',1],['H₂O','water','#e3f5ea','#1f6b3c',0]];const X=[90,245,400,555,710];
return `<svg viewBox="0 0 800 450">
${T(400,50,'Oxygen, one electron at a time','t-h2','data-s="0"')}
<g data-s="0">${MOL(90,180,'O₂','#e3ecf9','#1f4a8a')}${ARR(140,180,660,180,'#1f8a4c')}${T(400,160,'+ 4 electrons (cytochrome c oxidase)','t-s f-teal','style="font-size:16px;font-weight:700"')}${MOL(710,180,'H₂O','#e3f5ea','#1f6b3c')}</g>
<g data-s="1">${S.map(([a,b,bg,fg,r],i)=>`<g class="up" style="transition-delay:${(i*.35).toFixed(2)}s">${i?ARR(X[i-1]+42,300,X[i]-42,300,'#d1344b'):''}${MOL(X[i],300,a,bg,fg,!!r)}${T(X[i],362,b,'t-s','style="font-size:14px;font-weight:700"')}${i&&i<4?T((X[i-1]+X[i])/2,282,'+e⁻','t-s','style="font-size:13px"'):''}</g>`).join('')}</g>
<g data-s="2" class="pop tb"><rect x="140" y="390" width="520" height="46" rx="20" fill="#13284d"/>${T(400,420,'disease = production outpaces clearance','t-l f-white','style="font-size:17px"')}</g>
</svg>`}});

SC.push({title:'Disease sources 1: radiation and inflammation',steps:[
 "In disease, radicals come from four main sources. The first is ionizing radiation, such as X-rays and gamma rays. It splits water in tissue into hydroxyl radicals, which damage DNA. That's how radiation therapy kills cancer cells.",
 "The second is inflammation. Neutrophils and macrophages use an enzyme, NADPH oxidase, to make superoxide on purpose. This oxidative burst kills bacteria, but it also injures nearby tissue."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Radiation and inflammation','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,360,350,'#f6f8fb')}${T(210,108,'1. Ionizing radiation','t-l','style="font-size:19px"')}
${[0,1,2].map(i=>`<path d="M${60+i*30} 130 l20 30 l-16 6 l22 34" stroke="#e0a526" stroke-width="5" fill="none" stroke-linecap="round"/>`).join('')}
${MOL(230,200,'H₂O','#e3ecf9','#1f4a8a')}${ARR(230,242,230,276,'#d1344b')}${MOL(230,318,'•OH','#d1344b','#fff',true)}
${T(210,392,'splits water → hydroxyl radicals','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,74,360,350,'#fde8eb')}${T(590,108,'2. Inflammation','t-l f-coral','style="font-size:19px"')}
${MAC(560,220,1,'')}${[0,1,2,3,4].map(i=>`<g class="tb popc" style="animation-delay:${(i*.25).toFixed(2)}s"><circle cx="${660+(i%2)*28}" cy="${170+i*24}" r="9" fill="#e0a526"/></g>`).join('')}
${[0,1].map(i=>`<ellipse cx="${700+i*30}" cy="${310+i*14}" rx="14" ry="8" fill="#6b8f3a"/>`).join('')}
${T(590,368,'NADPH oxidase → superoxide','t-s','style="font-size:15px;font-weight:700"')}${T(590,392,'oxidative burst kills bacteria','t-s','style="font-size:15px"')}</g>
</svg>`});

SC.push({title:'Disease sources 2: metals and drugs',steps:[
 "The third source is free metal, mainly iron and copper. Free iron reacts with hydrogen peroxide and turns it into the hydroxyl radical. This is the Fenton reaction. It's why iron overload in hemochromatosis, and copper overload in Wilson disease, damage the liver.",
 "The fourth is drugs and chemicals. Acetaminophen is the classic: the liver's P450 enzymes turn it into a toxic product called NAPQI. Normally glutathione neutralizes it. In an overdose, glutathione runs out and the liver cells die.",
 "A MedPath addition: the antidote, N-acetylcysteine, works by refilling glutathione. It works best when given early."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Metals and drugs','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,360,350,'#fff4d6')}${T(210,108,'3. Free metals (Fe, Cu)','t-l','style="font-size:19px;fill:#7a5400"')}
${MOL(110,190,'Fe²⁺','#8a5a2a','#fff',false,32)}${T(165,196,'+','t-l','style="font-size:24px"')}${MOL(225,190,'H₂O₂','#fde2cf','#a2521b',false,34)}${ARR(262,190,300,190,'#d1344b')}${MOL(338,190,'•OH','#d1344b','#fff',true,32)}
${T(210,260,'Fenton reaction','t-l','style="font-size:17px;fill:#7a5400"')}${PILL(210,310,'iron: hemochromatosis','#fff','#7a5400',15)}${PILL(210,354,'copper: Wilson disease','#fff','#7a5400',15)}</g>
<g data-s="1" class="up">${BOX(410,74,360,350,'#fde8eb')}${T(590,108,'4. Drugs: acetaminophen','t-l f-coral','style="font-size:19px"')}
${PILL(590,150,'acetaminophen','#fff','#b3243a',15)}${ARR(590,170,590,196,'#d1344b')}${T(650,190,'P450','t-s','style="font-size:13px;font-weight:700"')}${PILL(590,216,'NAPQI (toxic)','#d1344b','#fff',15)}
<g transform="translate(590 290)">${[0,1,2,3,4,5].map(i=>`<rect class="gsh" x="${-120+i*42}" y="-16" width="34" height="32" rx="8" fill="#2f9e60" style="transition:opacity .5s ${(i*.25).toFixed(2)}s"/>`).join('')}</g>${T(590,332,'glutathione neutralizes it','t-s f-teal','style="font-size:15px;font-weight:700"')}
${T(590,360,'overdose: glutathione runs out','t-s f-coral','style="font-size:15px;font-weight:700"')}${T(590,384,'→ liver cells die','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb"><rect x="440" y="396" width="300" height="40" rx="16" fill="#13284d"/>${T(590,422,'antidote: N-acetylcysteine','t-l f-white','style="font-size:15px"')}</g>
</svg>`,on:{1:()=>{later(()=>stage.querySelectorAll('.gsh').forEach((e,i)=>{if(i>0)e.style.opacity=.15}),instantFlag?0:2600)}}});

SC.push({title:'How radicals damage the cell',steps:[
 "Free radicals damage cells in two main ways. The first is peroxidation of lipids: radicals attack the fats in cell membranes, setting off a chain reaction that leaves the membrane leaky.",
 "The second is oxidation of DNA and proteins. Damaged DNA can lead to mutations and cancer, and this is part of why cells age. Damaged proteins fold wrongly and stop working.",
 "Remember: membrane damage is the hallmark of irreversible injury. That's how radicals push a cell past the point of no return."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two kinds of damage','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,360,300,'#fde8eb')}${T(210,108,'Lipid peroxidation','t-l f-coral','style="font-size:19px"')}
<g transform="translate(210 210)">${Array.from({length:11},(_,i)=>`<g transform="translate(${-150+i*30} 0)"><circle cy="-34" r="10" fill="${i===5||i===6?'#d1344b':'#f0a9b0'}"/><path d="M-3 -24 V20 M3 -24 V20" stroke="#d6a9b6" stroke-width="3"/><circle cy="34" r="10" fill="#f0a9b0"/></g>`).join('')}
<g class="tb popc" style="animation-delay:.8s">${MOL(0,-80,'•','#d1344b','#fff',true,18)}</g><g class="tb popc" style="animation-delay:1.6s"><rect x="-6" y="-46" width="12" height="92" fill="#fde8eb"/></g></g>
${T(210,310,'membrane fats attacked in a chain','t-s','style="font-size:15px;font-weight:700"')}${T(210,334,'→ leaky membrane','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,74,360,300,'#e3ecf9')}${T(590,108,'Oxidation of DNA + proteins','t-l','style="font-size:19px;fill:#1f4a8a"')}
<path d="M480 150 C520 180 560 120 600 150 S680 180 700 150 M480 190 C520 160 560 220 600 190 S680 160 700 190" stroke="#3d5aa8" stroke-width="4" fill="none"/>${MOL(600,170,'•','#d1344b','#fff',true,14)}
${T(590,240,'DNA: mutations, cancer, aging','t-s','style="font-size:15px;font-weight:700"')}<path d="M500 280 q20 -20 40 0 t40 0 t40 0 t40 0" stroke="#7a5400" stroke-width="5" fill="none"/><path d="M640 280 l14 18 l10 -24" stroke="#d1344b" stroke-width="4" fill="none"/>
${T(590,330,'proteins misfold, stop working','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb"><rect x="100" y="390" width="600" height="46" rx="20" fill="#d1344b"/>${T(400,420,'membrane damage = irreversible injury','t-l f-white','style="font-size:18px"')}</g>
</svg>`,fx:{0:'burst'}});

SC.push({title:'Clearing radicals 1: antioxidants',steps:[
 "The body has three defenses against free radicals: antioxidants, enzymes, and proteins that lock up free metal.",
 "Antioxidants donate an electron to a radical and end the chain safely. The key ones are glutathione, and vitamins A, C and E. Vitamin E is the main guard inside cell membranes."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three lines of defense','t-h2','data-s="0"')}
<g data-s="0">${[['Antioxidants','donate an electron','#e3f5ea','#1f6b3c'],['Enzymes','dismantle radicals','#e3ecf9','#1f4a8a'],['Metal carriers','lock up Fe and Cu','#fff4d6','#7a5400']].map(([a,b,bg,fg],i)=>`<g class="up" style="transition-delay:${(i*.3).toFixed(1)}s"><rect x="${40+i*250}" y="76" width="220" height="90" rx="18" fill="${bg}"/>${T(150+i*250,112,a,'t-l','style="font-size:19px;fill:'+fg+'"')}${T(150+i*250,142,b,'t-s','style="font-size:15px"')}</g>`).join('')}</g>
<g data-s="1">${MOL(200,290,'•OH','#d1344b','#fff',true)}<g class="tb popc" style="animation-delay:.6s">${ARR(370,290,250,290,'#1f8a4c')}${T(310,270,'e⁻','t-l f-teal','style="font-size:17px"')}</g>${MOL(420,290,'GSH','#2f9e60','#fff')}
${T(310,350,'the chain stops','t-s f-teal','style="font-size:16px;font-weight:700"')}
${PILL(640,236,'glutathione','#e3f5ea','#1f6b3c',16)}${PILL(640,280,'vitamin A','#e3f5ea','#1f6b3c',16)}${PILL(640,324,'vitamin C','#e3f5ea','#1f6b3c',16)}${PILL(640,368,'vitamin E (membranes)','#e3f5ea','#1f6b3c',16)}</g>
</svg>`,fx:{1:'right'}});

SC.push({title:'Clearing radicals 2: enzymes',steps:[
 "The enzymes clear radicals step by step, along the same path oxygen took. Superoxide dismutase, or SOD, turns superoxide into hydrogen peroxide.",
 "Catalase, inside peroxisomes, breaks hydrogen peroxide into water and oxygen.",
 "Glutathione peroxidase uses glutathione to turn hydrogen peroxide and the hydroxyl radical into water. A MedPath addition: a mutation in the SOD1 gene is one cause of familial ALS."],
html:()=>{const X=[110,300,490,690];
return `<svg viewBox="0 0 800 450">
${T(400,50,'Enzymes dismantle radicals step by step','t-h2','data-s="0"')}
<g data-s="0">${MOL(X[0],200,'O₂•⁻','#fff1c2','#7a5400',true)}${ARR(X[0]+42,200,X[1]-42,200,'#1f8a4c')}${MOL(X[1],200,'H₂O₂','#fde2cf','#a2521b')}<g class="pop tb">${PILL((X[0]+X[1])/2,250,'SOD','#2f9e60','#fff',17)}</g></g>
<g data-s="1">${ARR(X[1]+42,200,X[3]-42,200,'#1f8a4c')}${MOL(X[3],200,'H₂O','#e3f5ea','#1f6b3c')}<g class="pop tb">${PILL((X[1]+X[3])/2,170,'catalase','#2f9e60','#fff',17)}</g></g>
<g data-s="2">${MOL(X[2],310,'•OH','#d1344b','#fff',true)}${ARR(X[2]+42,300,X[3]-30,236,'#1f8a4c')}${ARR(X[1]+20,238,X[2]-36,290,'#1f8a4c')}<g class="pop tb">${PILL(X[2],370,'glutathione peroxidase','#2f9e60','#fff',16)}</g>
<g class="up"><rect x="110" y="400" width="580" height="42" rx="16" fill="#e3f5ea"/>${T(400,428,'MedPath addition: SOD1 mutation → familial ALS','t-l f-teal','style="font-size:16px"')}</g></g>
</svg>`}});

SC.push({title:'Clearing radicals 3: metal carriers',steps:[
 "Free iron and copper make radicals, so the body almost never lets them float free. Iron travels in the blood bound to transferrin, and is stored inside cells in ferritin.",
 "Copper travels bound to ceruloplasmin.",
 "When these carriers are overwhelmed, free metal builds up and drives the Fenton reaction. In Wilson disease, ceruloplasmin is low and copper builds up in the liver and brain. In hemochromatosis, iron overload damages the liver, heart and pancreas."],
html:()=>{const cage=(x,y,c,t)=>`<g transform="translate(${x} ${y})"><circle r="56" fill="none" stroke="${c}" stroke-width="6" stroke-dasharray="14 8"/>${MOL(0,0,t,c,'#fff',false,26)}</g>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'Lock up the metals','t-h2','data-s="0"')}
<g data-s="0">${cage(130,180,'#8a5a2a','Fe')}${T(130,268,'transferrin (blood)','t-s','style="font-size:15px;font-weight:700"')}${cage(330,180,'#8a5a2a','Fe')}${T(330,268,'ferritin (stores)','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${cage(560,180,'#c97a2a','Cu')}${T(560,268,'ceruloplasmin','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up"><rect x="40" y="300" width="350" height="120" rx="18" fill="#fde8eb"/>${T(215,334,'Hemochromatosis','t-l f-coral','style="font-size:18px"')}${T(215,362,'too much iron','t-s','style="font-size:15px"')}${T(215,388,'liver · heart · pancreas','t-s','style="font-size:15px;font-weight:700"')}
<rect x="410" y="300" width="350" height="120" rx="18" fill="#fde8eb"/>${T(585,334,'Wilson disease','t-l f-coral','style="font-size:18px"')}${T(585,362,'low ceruloplasmin, copper builds up','t-s','style="font-size:15px"')}${T(585,388,'liver · brain','t-s','style="font-size:15px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Checkpoint 1',steps:[
 "Checkpoint one. Pause and answer. First: which free radical is the most damaging? The answer: the hydroxyl radical.",
 "Second: a man takes a large overdose of acetaminophen. Which protective molecule runs out in his liver? The answer: glutathione, and the antidote N-acetylcysteine refills it.",
 "Third: which enzyme converts superoxide into hydrogen peroxide? The answer: superoxide dismutase, or SOD."],
html:()=>{const Q=[['Which free radical is the most damaging?','Hydroxyl radical (•OH)'],['Acetaminophen overdose: what runs out?','Glutathione (antidote: NAC)'],['Superoxide → hydrogen peroxide: which enzyme?','Superoxide dismutase (SOD)']];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint 1: pause and answer','t-h2','data-s="0"')}
${Q.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`},fx:{0:'right',1:'right',2:'right'}});

SC.push({title:'Example 1: carbon tetrachloride',steps:[
 "Two classic examples of free radical injury. The first is carbon tetrachloride, CCl₄, an old solvent once used in dry cleaning.",
 "In the liver, P450 enzymes turn it into the CCl₃ free radical, which attacks the hepatocytes.",
 "The injured cells swell, and their rough ER can't make enough apolipoproteins. Without them, fat can't be packaged and shipped out, so it builds up inside the cells. This is fatty change, seen as clear fat droplets in the hepatocytes under the microscope."],
html:()=>{let cells='';seed=21;for(let i=0;i<12;i++){const x=470+(i%4)*76,y=150+Math.floor(i/4)*76;cells+=`<g transform="translate(${x} ${y})"><rect x="-34" y="-34" width="68" height="68" rx="16" fill="#f3b4c8" stroke="#d27094" stroke-width="2"/><circle cx="-14" cy="-12" r="9" fill="#5b4a8a"/>${i%3!==1?`<circle class="tb popc" style="animation-delay:${(rnd()*1.2).toFixed(2)}s" cx="10" cy="10" r="${(12+rnd()*8).toFixed(0)}" fill="#fff"/>`:''}</g>`}
return `<svg viewBox="0 0 800 450">
${T(400,50,'Carbon tetrachloride poisons the liver','t-h2','data-s="0"')}
<g data-s="0">${PILL(200,120,'CCl₄ (old dry-cleaning solvent)','#e3ecf9','#1f4a8a',16)}</g>
<g data-s="1">${ARR(200,142,200,192,'#d1344b')}${T(250,172,'liver P450','t-s','style="font-size:14px;font-weight:700"')}${MOL(200,236,'CCl₃•','#d1344b','#fff',true,42)}${T(200,302,'attacks hepatocytes','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2"><g class="up">${cells}</g>${T(584,400,'fatty change: fat droplets fill the cells','t-l','style="font-size:16px;fill:#a2521b"')}
<rect x="40" y="330" width="320" height="96" rx="18" fill="#fff4d6"/>${T(200,362,'RER swells → ↓ apolipoproteins','t-s','style="font-size:15px;font-weight:700"')}${T(200,388,'fat can\'t be shipped out','t-s','style="font-size:15px"')}${T(200,412,'→ builds up in cells','t-s','style="font-size:15px"')}</g>
</svg>`},fx:{1:'burst'}});

SC.push({title:'Example 2: reperfusion injury',steps:[
 "The second example is reperfusion injury. After a heart attack, opening the blocked artery with a stent or clot-busting drug saves heart muscle. But restoring blood flow causes some extra damage of its own.",
 "Returning oxygen meets cells whose defenses are weakened, and a burst of free radicals forms. Inflammatory cells arrive with the blood and add their own oxidative burst.",
 "That's why cardiac enzymes, like troponin, often keep rising after the artery has been reopened. The extra injury comes from the radicals, not from the original blockage."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Reperfusion: blood returns, radicals follow','t-h2','data-s="0"')}
<g data-s="0"><path d="M60 150 H460" stroke="#f0a9b0" stroke-width="40" stroke-linecap="round"/><rect x="240" y="128" width="40" height="44" rx="8" fill="#6b1f2a" id="clot" style="transition:opacity 1s"/>
<g class="pop tb"><rect x="225" y="122" width="70" height="56" rx="10" fill="none" stroke="#9fb0d6" stroke-width="4" stroke-dasharray="6 4"/>${T(260,214,'stent opens the artery','t-s','style="font-size:15px;font-weight:700"')}</g>
<rect x="490" y="96" width="270" height="110" rx="40" fill="#e8a0a0" stroke="#c96262" stroke-width="3"/>${T(625,158,'heart muscle','t-l','style="font-size:18px;fill:#7a2030"')}</g>
<g data-s="1">${[0,1,2,3,4,5,6,7].map(i=>`<g class="tb popc" style="animation-delay:${(i*.15).toFixed(2)}s">${MOL(520+(i%4)*64,250+Math.floor(i/4)*40,'',i%2?'#e0a526':'#d1344b','#fff',false,10)}</g>`).join('')}${T(625,345,'O₂ returns + inflammatory cells','t-s f-coral','style="font-size:15px;font-weight:700"')}${T(625,368,'→ burst of free radicals','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2"><g transform="translate(70 260)"><path d="M0 140 H340 M0 140 V0" stroke="#a9b3c4" stroke-width="2"/><path d="M0 130 C60 120 100 70 150 60 C190 52 210 50 230 34 C260 14 300 10 340 8" stroke="#d1344b" stroke-width="4" fill="none"/>
<path d="M150 0 V140" stroke="#2f9e60" stroke-width="3" stroke-dasharray="6 5"/>${T(150,-8,'artery reopened','t-s f-teal','style="font-size:13px;font-weight:700"')}${T(290,40,'troponin','t-s f-coral','style="font-size:14px;font-weight:700"')}${T(170,166,'time','t-s','style="font-size:13px"')}</g></g>
</svg>`,on:{0:()=>{later(()=>{const c=$s('#clot');if(c)c.style.opacity=0},instantFlag?0:1800)}},fx:{1:'burst'}});

SC.push({title:'Summary: free radical injury',steps:[
 "To sum up. Free radicals have an unpaired electron. They form normally during oxidative phosphorylation, and in disease from radiation, inflammation, free iron and copper, and drugs like acetaminophen.",
 "They damage cells by lipid peroxidation of membranes, and by oxidizing DNA and proteins. The body clears them with antioxidants, with the enzymes SOD, catalase and glutathione peroxidase, and with metal carriers.",
 "The two classic examples: carbon tetrachloride, which gives fatty change in the liver, and reperfusion injury, where troponin keeps rising after the artery is opened."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Free radical injury at a glance','t-h2','data-s="0"')}
<g data-s="0" class="up">${RBOX(20,70,370,'Made by','oxidative phosphorylation (normal)','#e3ecf9','#1f4a8a')}${RBOX(410,70,370,'Disease sources','radiation · inflammation · Fe/Cu · drugs','#fde8eb','#b3243a')}</g>
<g data-s="1" class="up">${RBOX(20,160,370,'Damage','lipid peroxidation · DNA + protein oxidation','#fde2cf','#a2521b')}${RBOX(410,160,370,'Cleared by','antioxidants · SOD, catalase, GPx · carriers','#e3f5ea','#1f6b3c')}</g>
<g data-s="2" class="up">${RBOX(20,250,370,'CCl₄','liver P450 → CCl₃• → fatty change','#fff4d6','#7a5400')}${RBOX(410,250,370,'Reperfusion','troponin rises after reopening','#fff4d6','#7a5400')}
<rect x="120" y="350" width="560" height="64" rx="22" fill="#13284d"/>${T(400,380,'unpaired electron → chain reaction → membrane damage','t-l f-white','style="font-size:17px"')}${T(400,404,'next lesson: accumulations and amyloid','t-s f-white','style="font-size:14px"')}</g>
</svg>`});

const Q=[
 {q:"What defines a free radical?",o:["An unpaired electron in its outer orbit","A positive charge on an oxygen atom","A broken carbon–carbon bond"],a:0,w:"The lone, unpaired electron makes the molecule unstable; it steals electrons from neighbors and starts a chain reaction."},
 {q:"Which free radical is the most reactive and damaging?",o:["Hydroxyl radical (•OH)","Superoxide (O₂•⁻)","Hydrogen peroxide (H₂O₂)"],a:0,w:"Hydroxyl is the most dangerous product of partial oxygen reduction. Hydrogen peroxide isn't itself a radical, but iron turns it into hydroxyl."},
 {q:"Neutrophils make superoxide to kill bacteria using which enzyme?",o:["NADPH oxidase","Myeloperoxidase","Catalase"],a:0,w:"NADPH oxidase drives the oxidative burst. It also injures tissue near the infection."},
 {q:"Free iron converts hydrogen peroxide into hydroxyl radicals through the:",o:["Fenton reaction","Krebs cycle","Haber process"],a:0,w:"That's why iron overload in hemochromatosis damages organs, and why iron is kept bound to transferrin and ferritin."},
 {q:"In acetaminophen overdose, liver injury occurs mainly because:",o:["Glutathione is used up by the toxic metabolite NAPQI","Acetaminophen blocks hepatic arterial flow","Acetaminophen triggers Fas-mediated apoptosis directly"],a:0,w:"P450 makes NAPQI; glutathione normally neutralizes it. When glutathione runs out, hepatocytes die. N-acetylcysteine refills glutathione."},
 {q:"Lipid peroxidation damages which part of the cell first?",o:["Cell membranes","Ribosomes","The nucleolus"],a:0,w:"Radicals attack membrane fats in a chain reaction; membrane damage is the hallmark of irreversible injury."},
 {q:"Which enzyme converts superoxide to hydrogen peroxide?",o:["Superoxide dismutase","Catalase","Glutathione peroxidase"],a:0,w:"SOD acts first; catalase and glutathione peroxidase then turn hydrogen peroxide into water."},
 {q:"Which vitamin is the main antioxidant protecting cell membranes?",o:["Vitamin E","Vitamin B12","Vitamin K"],a:0,w:"Vitamin E is fat-soluble and sits in membranes, ending lipid peroxidation chains. Vitamins A and C and glutathione are also antioxidants."},
 {q:"Carbon tetrachloride causes fatty change in the liver because:",o:["The CCl₃ radical damages RER, so fewer apolipoproteins are made","It blocks fat absorption in the gut","It increases bile flow"],a:0,w:"Without apolipoproteins, fat can't be packaged and exported, so it collects as droplets in hepatocytes."},
 {q:"After a coronary stent opens a blocked artery, troponin keeps rising for a while. The best explanation is:",o:["Reperfusion injury from free radicals","The stent itself releasing troponin","A new clot forming in the same artery"],a:0,w:"Returning oxygen and inflammatory cells generate free radicals that injure more myocytes after blood flow is restored."}];
const V=[
 {t:"A deliberate overdose",s:"An 18-year-old woman is brought in 6 hours after swallowing a whole bottle of acetaminophen tablets. She feels nauseated but otherwise well. Her serum acetaminophen level is high, and her liver enzymes are still normal.",q:"What is the best next step?",o:["Start N-acetylcysteine now","Wait for liver enzymes to rise before treating","Give IV methylene blue","Start hyperbaric oxygen","Give vitamin K"],a:0,w:["NAC refills glutathione so it can neutralize NAPQI. It works best when started early, before liver injury shows up in the blood tests.","Waiting wastes the window when the antidote works best; liver enzymes rise only after the damage is done.","Methylene blue treats methemoglobinemia.","Hyperbaric oxygen is for severe carbon monoxide poisoning.","Vitamin K reverses warfarin; it doesn't prevent the liver injury."]},
 {t:"Bronze and tired",s:"A 52-year-old man has fatigue, joint pain, new diabetes and darkened skin. His liver is enlarged. Serum ferritin and transferrin saturation are both very high.",q:"How does his condition injure his organs?",o:["Free iron produces hydroxyl radicals via the Fenton reaction","Copper accumulates because ceruloplasmin is low","Autoantibodies attack the liver","Neutrophils release NADPH oxidase products","Low glutathione from acetaminophen"],a:0,w:["This is hemochromatosis. Excess free iron turns hydrogen peroxide into hydroxyl radicals, damaging the liver, pancreas (diabetes), heart and skin.","That describes Wilson disease, a copper disorder.","Nothing here points to autoimmune hepatitis; the iron studies explain it.","The oxidative burst is part of inflammation, not iron overload.","There's no acetaminophen exposure."]},
 {t:"After the stent",s:"A 61-year-old man with a large heart attack has his blocked coronary artery opened with a stent 90 minutes after his pain began. The artery stays open on repeat angiography, yet his troponin keeps rising for several more hours.",q:"What best explains the rising troponin?",o:["Reperfusion injury from free radicals","The stent has failed and the artery is blocked again","Troponin is made by the stent","Liquefactive necrosis of the myocardium","Metastatic calcification of the heart"],a:0,w:["Returning oxygen and inflammatory cells generate free radicals that injure more myocytes after flow is restored, so cardiac enzymes keep rising.","Repeat angiography shows the artery is still open.","Troponin comes from injured heart muscle, not the stent.","Myocardial infarction causes coagulative necrosis.","Calcification doesn't raise troponin."]}];
ANIM.lesson({slug:"free-radicals",audio:1,les:["p-accum"],title:"Free radical injury",crumb:"Pathology · Cell injury, adaptation and death",
 lede:"How a single unpaired electron injures a cell: where free radicals come from, how they damage membranes and DNA, how the body clears them, and two classic examples.",
 recap:`<table class="tbl"><thead><tr><th>Topic</th><th>Key points</th></tr></thead><tbody>
<tr><td>Definition</td><td>Unpaired electron in outer orbit → chain reaction</td></tr>
<tr><td>Normal source</td><td>Oxidative phosphorylation: partial reduction of O₂ → O₂•⁻, H₂O₂, •OH</td></tr>
<tr><td>Disease sources</td><td>Ionizing radiation (splits water), inflammation (NADPH oxidase), free Fe/Cu (Fenton), drugs (acetaminophen → NAPQI)</td></tr>
<tr><td>Damage</td><td>Lipid peroxidation of membranes; oxidation of DNA and proteins</td></tr>
<tr><td>Clearance</td><td>Antioxidants (glutathione, vitamins A, C, E); enzymes (SOD, catalase, glutathione peroxidase); carriers (transferrin, ferritin, ceruloplasmin)</td></tr>
<tr><td>Examples</td><td>CCl₄ → CCl₃• → fatty change; reperfusion injury (troponin keeps rising)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Most dangerous radical:</b> hydroxyl (•OH).</div>
<div class="pearl"><b>Acetaminophen:</b> glutathione runs out; antidote N-acetylcysteine, best given early.</div>
<div class="pearl"><b>Metals:</b> hemochromatosis (iron) and Wilson disease (copper, low ceruloplasmin) injure via the Fenton reaction.</div>
<div class="pearl"><b>MedPath addition:</b> SOD1 mutation causes some familial ALS.</div></div>`,quiz:Q,cases:V});
