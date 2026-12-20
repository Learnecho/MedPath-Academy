/* Animated lesson: acute-inflammation-2 (MedPath Pathology). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
/* a card with title + lines */
const CARD=(x,y,w,h,bg,fg,title,lines,fs=15)=>`${BOX(x,y,w,h,bg)}${T(x+w/2,y+34,title,'t-l','style="font-size:18px;fill:'+fg+'"')}${lines.map((l,i)=>T(x+w/2,y+62+i*24,l,'t-s','style="font-size:'+fs+'px"')).join('')}`;
const BAR=(x,y,w,t,s,bg='#13284d')=>`<rect x="${x}" y="${y}" width="${w}" height="${s?60:46}" rx="18" fill="${bg}"/>${T(x+w/2,y+(s?27:30),t,'t-l f-white','style="font-size:17px"')}${s?T(x+w/2,y+49,s,'t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"'):''}`;
/* checkpoint scene builder */
function CHECK(n,items){return {title:'Checkpoint '+n,steps:items.map(it=>it[2]),html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint '+n+': pause and answer','t-h2','data-s="0"')}
${items.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`,fx:{0:'right',1:'right',2:'right'}}}
/* summary table builder: rows [a,b,c,step] */
function TABLE(title,cols,rows,foot){const h=Math.min(46,Math.floor(300/rows.length));return `<svg viewBox="0 0 800 450">
${T(400,46,title,'t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(130,84,cols[0],'t-l f-white','style="font-size:15px"')}${T(390,84,cols[1],'t-l f-white','style="font-size:15px"')}${T(640,84,cols[2],'t-l f-white','style="font-size:15px"')}</g>
${rows.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up"><rect x="20" y="${102+i*h}" width="760" height="${h-5}" rx="10" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(130,102+i*h+h/2+1,a,'t-l f-coral','style="font-size:15px"')}${T(390,102+i*h+h/2+1,b,'t-s','style="font-size:14px"')}${T(640,102+i*h+h/2+1,c,'t-s','style="font-size:14px"')}</g>`).join('')}
${foot?`<g data-s="${rows[rows.length-1][3]}" class="pop tb">${BAR(60,396,680,foot)}</g>`:''}
</svg>`}

const NEU=(x,y,r=18)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2"/><circle cx="${-r*.33}" cy="${-r*.22}" r="${r*.22}" fill="#5b4a8a"/><circle cx="${r*.28}" cy="${-r*.28}" r="${r*.22}" fill="#5b4a8a"/><circle cx="${r*.05}" cy="${r*.33}" r="${r*.22}" fill="#5b4a8a"/></g>`;
const VESSEL=()=>`<rect x="20" y="90" width="760" height="150" rx="20" fill="#fbe1e4"/><rect x="20" y="232" width="760" height="16" fill="#f0c8cf"/>${Array.from({length:12},(_,i)=>`<rect x="${24+i*63}" y="234" width="58" height="12" rx="6" fill="#e9a8b6"/>`).join('')}${T(80,118,'blood vessel','t-s','style="font-size:13px;font-weight:700"')}${T(80,290,'tissue','t-s','style="font-size:13px;font-weight:700"')}`;

SC.push({title:'Getting neutrophils to the scene',steps:[
 "Neutrophils are in the bloodstream, but the trouble is in the tissue. To get there, they go through five steps.",
 "Margination and rolling, then tight adhesion, then transmigration through the vessel wall, then chemotaxis toward the problem. Finally, phagocytosis and destruction of the microbe or debris. We'll take each step in turn."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Five steps from blood to battle','t-h2','data-s="0"')}
<g data-s="0">${VESSEL()}${NEU(120,150)}${NEU(260,200)}${NEU(400,226)}${NEU(540,300)}${NEU(680,360)}</g>
<g data-s="1">${[['1','margination + rolling',120],['2','tight adhesion',260],['3','transmigration',400],['4','chemotaxis',540],['5','phagocytosis',680]].map(([n,t,x],i)=>`<g class="pop tb" style="animation-delay:${(i*.3).toFixed(1)}s"><circle cx="${x}" cy="${i<3?70:420}" r="15" fill="#13284d"/>${T(x,(i<3?75:425),n,'t-l f-white','style="font-size:14px"')}${T(x+(i<3?0:0),(i<3?102:400),t,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}</g>
</svg>`});

SC.push({title:'Step 1: margination and rolling',steps:[
 "Vasodilation slows the blood. Neutrophils drift out of the fast central stream to the edge of the vessel. That's margination.",
 "At the edge, they roll along the wall, held loosely by selectins on the endothelium. P-selectin is released from Weibel–Palade bodies, triggered by histamine. E-selectin is made by endothelial cells in response to TNF and IL-1.",
 "Selectins bind sialyl Lewis X on the neutrophil. The grip is weak, so the neutrophil tumbles along like a ball on Velcro."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Margination and rolling: selectins','t-h2','data-s="0"')}
<g data-s="0">${VESSEL()}<g id="rl" style="transition:transform 3s linear">${NEU(160,170)}</g>${ARR(240,150,340,150,'#a9b3c4')}${T(300,136,'slow flow','t-s','style="font-size:13px"')}</g>
<g data-s="1">${[0,1,2,3,4,5,6,7,8,9].map(i=>`<g class="tb popc" style="animation-delay:${(i*.1).toFixed(1)}s"><path d="M${60+i*70} 232 V214 M${54+i*70} 208 l6 6 l6 -6" stroke="#e0a526" stroke-width="4" fill="none"/></g>`).join('')}
${PILL(200,320,'P-selectin: Weibel–Palade (histamine)','#fff4d6','#7a5400',14)}${PILL(580,320,'E-selectin: made after TNF, IL-1','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="up">${PILL(400,372,'selectin ↔ sialyl Lewis X on neutrophil','#e8e1f4','#4a3d8f',15)}${T(400,416,'weak grip → rolling','t-l','style="font-size:16px"')}</g>
</svg>`,on:{1:()=>{const g=$s('#rl');g.style.transform='translate(80px,44px)';later(()=>{g.style.transform='translate(420px,44px)'},instantFlag?0:300)}}});

SC.push({title:'Step 2: tight adhesion',steps:[
 "Next, the neutrophil stops and sticks firmly. The endothelium raises adhesion molecules, ICAM and VCAM, in response to TNF and IL-1.",
 "The neutrophil raises integrins, which grip ICAM tightly. Integrins are switched on by C5a and LTB4, the same signals that call neutrophils in.",
 "A memory hook: selectins let the cell slow down, integrins make it stop."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Tight adhesion: integrins grip ICAM','t-h2','data-s="0"')}
<g data-s="0">${VESSEL()}${NEU(400,206,26)}${[340,370,430,460].map(x=>`<rect x="${x-5}" y="214" width="10" height="20" rx="3" fill="#2f9e60"/>`).join('')}${PILL(170,320,'ICAM, VCAM ↑ (TNF, IL-1)','#e3f5ea','#1f6b3c',14)}</g>
<g data-s="1" class="up">${[350,380,420,450].map(x=>`<rect x="${x-4}" y="196" width="8" height="22" rx="3" fill="#d1344b"/>`).join('')}${PILL(610,320,'integrins ↑ (C5a, LTB4)','#fde8eb','#b3243a',14)}</g>
<g data-s="2" class="pop tb">${BAR(150,370,500,'selectins slow · integrins stop')}</g>
</svg>`,fx:{1:'lock'}});

SC.push({title:'Leukocyte adhesion deficiency',steps:[
 "If integrins don't work, neutrophils roll but never stop. That's leukocyte adhesion deficiency, LAD, caused by an autosomal recessive defect in the integrin subunit CD18.",
 "Three classic clues. First, delayed separation of the umbilical cord, beyond about three weeks, because neutrophils are needed to break down the cord.",
 "Second, a very high blood neutrophil count, because the neutrophils that normally cling to vessel walls can't, and stay in the blood. Third, recurrent bacterial infections that lack pus, because the neutrophils can't reach the tissue."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Leukocyte adhesion deficiency (LAD)','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,740,90,'#fde8eb')}${T(400,108,'CD18 integrin defect · autosomal recessive','t-l f-coral','style="font-size:18px"')}${T(400,140,'neutrophils roll but can\'t stop','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${CARD(30,184,230,190,'#fff4d6','#7a5400','Late cord fall',['umbilical cord','stays > 3 weeks'])}<circle cx="145" cy="310" r="26" fill="#f1c7a6"/><path d="M145 336 q10 30 30 24" stroke="#c9a06a" stroke-width="8" fill="none"/></g>
<g data-s="2" class="up">${CARD(285,184,230,190,'#e8e1f4','#4a3d8f','↑↑ neutrophils',['marginated pool','stays in blood'])}${[0,1,2,3,4].map(i=>NEU(320+i*40,320,13)).join('')}
${CARD(540,184,230,190,'#e3ecf9','#1f4a8a','Infections, no pus',['recurrent bacterial','infections'])}</g>
</svg>`});

SC.push({title:'Steps 3 and 4: transmigration and chemotaxis',steps:[
 "Once stuck, the neutrophil squeezes between endothelial cells and crosses the wall. This transmigration happens in postcapillary venules, the same place fluid leaks out.",
 "In the tissue, it follows a trail of chemical signals toward the problem. That's chemotaxis. The attractants are bacterial products, IL-8, C5a and LTB4. A hook: 'C5a, LTB4 and IL-8: the neutrophil's map'."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Through the wall and up the trail','t-h2','data-s="0"')}
<g data-s="0">${VESSEL()}<g id="tm" style="transition:transform 2s ease-in-out">${NEU(220,210,22)}</g>${T(230,140,'postcapillary venule','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[0,1,2,3,4,5,6,7].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.12).toFixed(2)}s" cx="${330+i*50}" cy="${300+i*10}" r="${4+i*.8}" fill="#e0a526" opacity="${.3+i*.09}"/>`).join('')}<g transform="translate(720 380)"><ellipse rx="34" ry="20" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="3"/>${T(0,6,'bacteria','t-s','style="font-size:12px;font-weight:700"')}</g>
${PILL(220,390,'bacterial products','#fff4d6','#7a5400',14)}${PILL(400,390,'IL-8','#fff4d6','#7a5400',14)}${PILL(490,390,'C5a','#fff4d6','#7a5400',14)}${PILL(580,390,'LTB4','#fff4d6','#7a5400',14)}</g>
</svg>`,on:{0:()=>{const g=$s('#tm');later(()=>{g.style.transform='translate(20px,80px)'},instantFlag?0:900)},1:()=>{const g=$s('#tm');g.style.transform='translate(20px,80px)';later(()=>{g.style.transform='translate(440px,160px)'},instantFlag?0:600)}}});

SC.push({title:'Step 5: phagocytosis',steps:[
 "Neutrophils eat what they find. Phagocytosis works much better when the target is coated with opsonins, molecules that tag it for eating. The two key opsonins are IgG and C3b.",
 "The neutrophil wraps around the target and pulls it inside a phagosome.",
 "The phagosome then fuses with a lysosome to form a phagolysosome, where the killing happens."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Opsonize, engulf, fuse','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(150 230)"><ellipse rx="44" ry="26" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="3"/>${[0,1,2,3,4,5,6,7].map(k=>{const a=k*.785;return `<path transform="translate(${(Math.cos(a)*46).toFixed(0)} ${(Math.sin(a)*28).toFixed(0)}) rotate(${(a*57.3+90).toFixed(0)})" d="M0 0 V-10 M-5 -15 L0 -10 L5 -15" stroke="${k%2?'#3d5aa8':'#2f9e60'}" stroke-width="3" fill="none"/>`}).join('')}</g>
${PILL(150,320,'IgG','#e3ecf9','#1f4a8a',15)}${PILL(150,362,'C3b','#e3f5ea','#1f6b3c',15)}${T(150,150,'opsonized microbe','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${ARR(220,230,290,230)}<g transform="translate(400 230)"><circle r="80" fill="#e8e1f4" stroke="#8a74b8" stroke-width="3"/><circle r="38" fill="#fff" stroke="#8a74b8" stroke-width="2"/><ellipse rx="22" ry="13" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="2"/></g>${T(400,340,'phagosome','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up">${ARR(490,230,560,230)}<g transform="translate(660 230)"><circle r="80" fill="#e8e1f4" stroke="#8a74b8" stroke-width="3"/><circle r="40" fill="#f3d6e6" stroke="#c96a9a" stroke-width="2"/><ellipse rx="18" ry="10" fill="#b8c98f"/>${[0,1,2,3,4].map(k=>`<circle cx="${(Math.cos(k*1.26)*28).toFixed(0)}" cy="${(Math.sin(k*1.26)*28).toFixed(0)}" r="4" fill="#c96a9a"/>`).join('')}</g>${T(660,340,'phagolysosome','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Chediak–Higashi syndrome',steps:[
 "In Chediak–Higashi syndrome, a protein trafficking defect, autosomal recessive and in the LYST gene, stops the phagosome from fusing with the lysosome, and microtubules don't work properly.",
 "The result is a set of clues: more infections, giant granules visible inside neutrophils, defective primary hemostasis because platelet granules are abnormal too, albinism from faulty pigment granules, and peripheral neuropathy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chediak–Higashi: the fusion fails','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(200 230)"><circle r="110" fill="#e8e1f4" stroke="#8a74b8" stroke-width="3"/><circle cx="-30" cy="-30" r="32" fill="#fff" stroke="#8a74b8" stroke-width="2"/><ellipse cx="-30" cy="-30" rx="16" ry="10" fill="#d9e9c4"/>
<circle cx="40" cy="30" r="34" fill="#7a3a8a"/><circle cx="-40" cy="56" r="24" fill="#7a3a8a"/><path d="M-4 -10 L18 10" stroke="#d1344b" stroke-width="6"/><path d="M18 -10 L-4 10" stroke="#d1344b" stroke-width="6"/></g>${T(200,370,'giant granules · no fusion','t-s f-coral','style="font-size:15px;font-weight:700"')}
${PILL(560,100,'LYST trafficking defect · AR','#13284d','#fff',15)}</g>
<g data-s="1">${['↑ infections','giant granules in neutrophils','bleeding (platelet granules)','albinism','peripheral neuropathy'].map((t,i)=>`<g class="up" style="transition-delay:${(i*.2).toFixed(1)}s">${PILL(560,160+i*50,t,'#fde8eb','#b3243a',15)}</g>`).join('')}</g>
</svg>`});

SC.push({title:'Destruction: oxygen-dependent killing',steps:[
 "The most effective way to kill a microbe uses oxygen. NADPH oxidase converts oxygen into superoxide. This sudden use of oxygen is the oxidative burst.",
 "Superoxide dismutase turns superoxide into hydrogen peroxide.",
 "Then myeloperoxidase, MPO, combines hydrogen peroxide with chloride to make hypochlorous acid, HOCl. That's essentially bleach, and it destroys the microbe."],
html:()=>{const M=(x,t,bg,fg)=>`<g transform="translate(${x} 220)"><circle r="44" fill="${bg}"/>${T(0,7,t,'t-l','style="font-size:19px;fill:'+fg+'"')}</g>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'The oxidative burst makes bleach','t-h2','data-s="0"')}
<g data-s="0">${M(90,'O₂','#e3ecf9','#1f4a8a')}${ARR(140,220,230,220,'#d1344b')}${PILL(185,170,'NADPH oxidase','#d1344b','#fff',14)}${M(280,'O₂•⁻','#fff1c2','#7a5400')}</g>
<g data-s="1" class="up">${ARR(330,220,420,220,'#d1344b')}${PILL(375,270,'SOD','#2f9e60','#fff',14)}${M(470,'H₂O₂','#fde2cf','#a2521b')}</g>
<g data-s="2" class="up">${ARR(520,220,610,220,'#d1344b')}${PILL(565,170,'MPO + Cl⁻','#d1344b','#fff',14)}${M(670,'HOCl','#13284d','#fff')}${T(670,296,'bleach!','t-l f-coral','style="font-size:17px"')}
${BAR(140,350,520,'oxidative burst → most effective killing')}</g>
</svg>`},fx:{2:'burst'}});

SC.push({title:'Chronic granulomatous disease',steps:[
 "In chronic granulomatous disease, CGD, NADPH oxidase is broken, usually X-linked, sometimes autosomal recessive. No superoxide, so no bleach from the patient's own neutrophils.",
 "Patients get recurrent infections and granulomas, specifically from catalase-positive organisms. These organisms destroy their own hydrogen peroxide, so the neutrophil can't borrow it. The classic list: Staphylococcus aureus, Burkholderia cepacia, Serratia marcescens, Nocardia and Aspergillus.",
 "Screen with the nitroblue tetrazolium, NBT, test: normal cells turn the dye blue; CGD cells leave it colorless. A MedPath addition: today the dihydrorhodamine flow test is preferred."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chronic granulomatous disease (CGD)','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,740,80,'#fde8eb')}${T(400,106,'NADPH oxidase broken (usually X-linked)','t-l f-coral','style="font-size:18px"')}${T(400,134,'no superoxide → no bleach','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${['S. aureus','Burkholderia cepacia','Serratia','Nocardia','Aspergillus'].map((t,i)=>`<g class="up" style="transition-delay:${(i*.2).toFixed(1)}s">${PILL([120,320,520,680,400][i],[200,200,200,200,250][i],t,'#fff4d6','#7a5400',15)}</g>`).join('')}${T(400,296,'catalase-positive: they destroy their own H₂O₂','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up"><circle cx="230" cy="370" r="36" fill="#3d5aa8"/>${T(230,430,'normal: blue','t-s','style="font-size:14px;font-weight:700"')}<circle cx="400" cy="370" r="36" fill="#f6f8fb" stroke="#a9b3c4" stroke-width="2"/>${T(400,430,'CGD: colorless','t-s f-coral','style="font-size:14px;font-weight:700"')}${T(310,376,'NBT','t-l','style="font-size:17px"')}
${PILL(630,370,'MedPath: DHR flow test','#e3f5ea','#1f6b3c',14)}</g>
</svg>`});

SC.push({title:'MPO deficiency and oxygen-independent killing',steps:[
 "In myeloperoxidase deficiency, the neutrophil makes superoxide and hydrogen peroxide but can't make bleach. Most patients have no symptoms. Some get more Candida infections. The NBT test is normal, because the oxidative burst still happens.",
 "Neutrophils also have oxygen-independent ways to kill, using enzymes in their granules, like lysozyme, and, in eosinophils, major basic protein. These are less effective than the oxidative burst.",
 "When the threat is cleared, neutrophils die by apoptosis and disappear, usually within about 24 hours."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MPO deficiency and backup killing','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,74,360,200,'#fff4d6','#7a5400','MPO deficiency',['O₂ → O₂•⁻ → H₂O₂ works','but no HOCl','usually no symptoms','↑ Candida · NBT normal'])}</g>
<g data-s="1" class="up">${CARD(410,74,360,200,'#e3ecf9','#1f4a8a','O₂-independent killing',['granule enzymes','lysozyme','major basic protein (eosinophils)','less effective'])}</g>
<g data-s="2" class="up">${[0,1,2].map(i=>`<g transform="translate(${260+i*140} 340)"><circle r="${22-i*4}" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2" opacity="${1-i*.3}"/></g>`).join('')}${BAR(160,384,480,'job done → neutrophils die by apoptosis (~24 h)')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Baby: cord still attached at 4 weeks, ↑↑ neutrophils?','LAD (CD18 integrin defect)',"Checkpoint. Pause and answer. First: a baby's umbilical cord is still attached at four weeks, and the neutrophil count is very high. What's the diagnosis? The answer: leukocyte adhesion deficiency, a CD18 integrin defect."],
 ['Recurrent S. aureus + Aspergillus, NBT colorless?','Chronic granulomatous disease',"Second: a boy has recurrent Staph aureus and Aspergillus infections, and the NBT test stays colorless. The answer: chronic granulomatous disease, from broken NADPH oxidase."],
 ['Which enzyme makes bleach from H₂O₂?','Myeloperoxidase (MPO)',"Third: which enzyme makes hypochlorous acid from hydrogen peroxide? The answer: myeloperoxidase."]]));

SC.push({title:'Summary: the neutrophil journey',steps:[
 "Let's review the journey and what breaks at each step. Rolling uses selectins binding sialyl Lewis X. Tight adhesion uses integrins binding ICAM, and fails in LAD. Transmigration happens at postcapillary venules, and chemotaxis follows C5a, LTB4, IL-8 and bacterial products.",
 "Phagocytosis is helped by IgG and C3b, and fails at the fusion step in Chediak–Higashi. Killing uses NADPH oxidase, SOD and MPO, and fails in CGD and MPO deficiency. Next lesson: macrophages, and how inflammation ends."],
html:()=>TABLE('The neutrophil journey',['Step','Molecules','When it fails'],[
 ['Rolling','selectins ↔ sialyl Lewis X','—',0],['Tight adhesion','integrins (CD18) ↔ ICAM','LAD: late cord, ↑ neutrophils',0],['Transmigration','postcapillary venules','—',0],['Chemotaxis','C5a, LTB4, IL-8, bacteria','—',0],
 ['Phagocytosis','IgG, C3b; phagolysosome','Chediak–Higashi',1],['O₂-dependent killing','NADPH oxidase, SOD, MPO','CGD; MPO deficiency',1]],'next lesson: macrophages and outcomes')});

const Q=[
 {q:"Which molecule mediates neutrophil rolling?",o:["Selectins","Integrins","ICAM"],a:0,w:"P- and E-selectin on endothelium loosely bind sialyl Lewis X on neutrophils."},
 {q:"P-selectin is released from:",o:["Weibel–Palade bodies","Neutrophil granules","Platelet dense granules only"],a:0,w:"Histamine triggers release of P-selectin from Weibel–Palade bodies in endothelial cells."},
 {q:"Neutrophil integrins are upregulated by:",o:["C5a and LTB4","Histamine","PGE2"],a:0,w:"C5a and LTB4 switch on integrins; TNF and IL-1 raise ICAM and VCAM on endothelium."},
 {q:"Leukocyte adhesion deficiency is caused by a defect in:",o:["CD18 integrin","NADPH oxidase","LYST"],a:0,w:"Without CD18, neutrophils can't stick and stay in the blood: high counts, delayed cord separation, infections without pus."},
 {q:"Neutrophil transmigration occurs mainly at:",o:["Postcapillary venules","Arterioles","Large arteries"],a:0,w:"The same site where fluid leaks out during inflammation."},
 {q:"Which pair are the key opsonins?",o:["IgG and C3b","IgE and C5a","IgM and LTB4"],a:0,w:"IgG and C3b coat microbes so phagocytes can bind and engulf them."},
 {q:"Giant granules in neutrophils, albinism and neuropathy suggest:",o:["Chediak–Higashi syndrome","Chronic granulomatous disease","MPO deficiency"],a:0,w:"A LYST trafficking defect stops phagolysosome formation and affects platelet, pigment and nerve granules."},
 {q:"In chronic granulomatous disease, which enzyme is defective?",o:["NADPH oxidase","Myeloperoxidase","Superoxide dismutase"],a:0,w:"No superoxide is made, so there's no oxidative burst; the NBT test stays colorless."},
 {q:"CGD patients are especially prone to infection with:",o:["Catalase-positive organisms","Catalase-negative streptococci","Gram-negative diplococci only"],a:0,w:"Catalase-positive organisms destroy the hydrogen peroxide they make, so the neutrophil can't use it."},
 {q:"In MPO deficiency, the NBT test is:",o:["Normal","Colorless","Strongly red"],a:0,w:"The oxidative burst still makes superoxide; only the final step to bleach is missing."}];
const V=[
 {t:"A baby with a lingering cord",s:"A 5-week-old boy still has his umbilical cord attached. He now has a red, swollen area of skin on his leg with no pus. His white cell count is 48,000/µL, mostly neutrophils.",q:"Which molecule is most likely defective?",o:["CD18 integrin","NADPH oxidase","LYST protein","Myeloperoxidase","C5"],a:0,w:["Leukocyte adhesion deficiency: neutrophils roll but can't stick, so the cord doesn't separate, infections form no pus and neutrophils pile up in the blood.","NADPH oxidase defects cause CGD, with granulomas from catalase-positive organisms, not delayed cord separation.","LYST defects cause Chediak–Higashi syndrome, with giant granules and albinism.","MPO deficiency is usually silent.","C5 deficiency affects the membrane attack complex and Neisseria."]},
 {t:"Recurrent abscesses",s:"A 6-year-old boy has had three liver abscesses from Staphylococcus aureus and a lung infection with Aspergillus. Biopsies show granulomas. His brother had similar infections.",q:"What test result would you expect?",o:["Nitroblue tetrazolium stays colorless","Very low CD18 on neutrophils","Giant granules in neutrophils","Absent B cells","Low serum IgA"],a:0,w:["Chronic granulomatous disease (often X-linked, so brothers): no NADPH oxidase, no oxidative burst, so NBT isn't reduced to blue.","Low CD18 is leukocyte adhesion deficiency.","Giant granules point to Chediak–Higashi syndrome.","Absent B cells is Bruton agammaglobulinemia.","IgA deficiency causes mostly mucosal infections."]},
 {t:"Pale and bruising",s:"A 4-year-old girl with very light skin and silvery hair has had repeated skin and lung infections. She bruises easily and has numbness in her feet. A blood smear shows huge granules in her neutrophils.",q:"What is the underlying defect?",o:["Defective phagolysosome formation from a trafficking protein","Absent NADPH oxidase","Absent CD18 integrin","Absent C1 inhibitor","Defective B-cell maturation"],a:0,w:["Chediak–Higashi syndrome: a LYST defect blocks phagosome–lysosome fusion and disturbs granules in platelets, melanocytes and nerves.","NADPH oxidase defects cause CGD without albinism or giant granules.","CD18 defects cause LAD.","C1 inhibitor deficiency causes hereditary angioedema.","That's Bruton agammaglobulinemia."]}];
ANIM.lesson({slug:"acute-inflammation-2",audio:1,les:["p-acute"],title:"Acute inflammation 2: neutrophils at work",crumb:"Pathology · Inflammation and repair",
 lede:"How neutrophils leave the blood and kill: rolling, adhesion, transmigration, chemotaxis, phagocytosis and the oxidative burst, plus the disorders that break each step.",
 recap:`<table class="tbl"><thead><tr><th>Step</th><th>Key molecules</th><th>Disorder</th></tr></thead><tbody>
<tr><td>Margination, rolling</td><td>P-selectin (Weibel–Palade, histamine), E-selectin (TNF, IL-1) ↔ sialyl Lewis X</td><td>—</td></tr>
<tr><td>Tight adhesion</td><td>ICAM, VCAM (TNF, IL-1); integrins (C5a, LTB4)</td><td>LAD (CD18): late cord, ↑ neutrophils, no pus</td></tr>
<tr><td>Transmigration, chemotaxis</td><td>Postcapillary venules; C5a, LTB4, IL-8, bacterial products</td><td>—</td></tr>
<tr><td>Phagocytosis</td><td>Opsonins IgG, C3b; phagolysosome</td><td>Chediak–Higashi (LYST)</td></tr>
<tr><td>O₂-dependent killing</td><td>NADPH oxidase → O₂•⁻ → SOD → H₂O₂ → MPO → HOCl</td><td>CGD (NBT colorless); MPO deficiency (Candida, NBT normal)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>CGD organisms:</b> catalase-positive: S. aureus, B. cepacia, Serratia, Nocardia, Aspergillus.</div>
<div class="pearl"><b>Chediak–Higashi:</b> infections, giant granules, bleeding, albinism, neuropathy.</div>
<div class="pearl"><b>Resolution:</b> neutrophils undergo apoptosis within about 24 hours.</div></div>`,quiz:Q,cases:V});
