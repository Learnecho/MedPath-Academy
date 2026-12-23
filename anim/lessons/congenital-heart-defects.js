/* Animated lesson: Congenital heart defects (MedPath Pathology, blood vessels and heart). Original content. */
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
const HEART=(x,y,s=1,c='#e0657a')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 78 C-78 28 -92 -28 -48 -58 C-22 -76 0 -58 0 -38 C0 -58 22 -76 48 -58 C92 -28 78 28 0 78" fill="${c}" stroke="#b3243a" stroke-width="4"/><path d="M0 -38 L0 62" stroke="#fff" stroke-width="5" opacity=".7"/></g>`;

SC.push({title:'Fetal circulation: three shunts, one placenta',steps:[
 "Before birth the placenta, not the lung, oxygenates blood. Umbilical venous blood reaches the inferior vena cava through the ductus venosus, largely bypassing the liver. Because fetal lungs are collapsed and pulmonary vascular resistance is high, most right sided blood must find another route to the body.",
 "Two further shunts provide it. The foramen ovale lets oxygenated blood cross from right atrium to left atrium, then to the left ventricle and brain. The ductus arteriosus connects pulmonary artery to aorta, diverting right ventricular output away from the unexpanded lungs into systemic circulation.",
 "At birth, breathing lowers pulmonary resistance, pulmonary flow surges, left atrial pressure rises and the foramen ovale flap closes. Rising oxygen and falling prostaglandins constrict the ductus arteriosus. Congenital defects matter because they preserve, reverse or depend on these fetal pathways after birth."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Fetal circulation: placenta oxygenates, lungs wait','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,205,1)}${T(205,325,'ductus venosus: bypass liver','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'foramen ovale: right to left atrium','#fde8eb','#b3243a',13)}${PILL(565,205,'ductus arteriosus: pulmonary to aorta','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'birth: lungs open, shunts close','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'oxygen closes ductus; pressure closes foramen')}</g>
</svg>`});

SC.push({title:'Left-to-right shunts and VSD',steps:[
 "Left to right shunts are acyanotic at first because oxygenated blood recirculates to the lungs instead of bypassing them. The infant may be well, then develop tachypnea, poor feeding, sweating, failure to thrive and recurrent respiratory infections as pulmonary resistance falls and shunt flow increases.",
 "Ventricular septal defect, V S D, is the commonest congenital heart defect overall. A hole in the interventricular septum, usually membranous, lets left ventricular blood jet into the right ventricle during systole, producing a harsh holosystolic murmur best heard at the left lower sternal border.",
 "Small V S D s often close spontaneously and may be loud despite being harmless. Large defects cause pulmonary overcirculation, left atrial and ventricular volume overload, heart failure, and eventually pulmonary vascular remodeling. Murmur intensity does not equal defect size; physiology and growth tell the real story."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'VSD: commonest defect, left-to-right shunt','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,205,1)}<circle cx="205" cy="195" r="16" fill="#fff" stroke="#13284d" stroke-width="3"/>${ARR(160,195,245,195,'#ffd36b')}${T(205,325,'septal hole: LV to RV','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'harsh holosystolic murmur','#fde8eb','#b3243a',13)}${PILL(565,205,'left lower sternal border','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'large: failure, poor growth','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'small VSD loud; large VSD makes lungs wet')}</g>
</svg>`});

SC.push({title:'ASD and atrioventricular canal',steps:[
 "Atrial septal defect, A S D, shunts at atrial level, so presentation is often later and quieter. The commonest type is ostium secundum, a defect in the region of the fossa ovalis. Right atrial and ventricular volume overload develops, with a soft systolic flow murmur and fixed splitting of the second heart sound.",
 "Ostium primum A S D sits low in the septum, beside the atrioventricular valves, and belongs to the atrioventricular canal spectrum. A cleft mitral valve may accompany it. Remember the pairing: secundum is commonest and isolated; primum points toward endocardial cushion development and Down syndrome.",
 "Complete atrioventricular canal, also called atrioventricular septal defect, combines primum A S D, inlet V S D and a common atrioventricular valve. It is strongly associated with Down syndrome, trisomy twenty one. Large left to right shunting plus valve regurgitation causes early heart failure and pulmonary hypertension if unrepaired."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ASD types: secundum common, primum is cushion','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Secundum ASD',['commonest ASD type','fossa ovalis region','fixed split S2','right heart overload'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Primum ASD',['low atrial septum','endocardial cushion','cleft mitral valve','Down association'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','AV canal defect',['primum ASD + inlet VSD','common AV valve','strongly Down syndrome','early heart failure'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'fixed split S2: think atrial septal defect')}</g>
</svg>`});

SC.push({title:'Patent ductus arteriosus',steps:[
 "Patent ductus arteriosus, P D A, is persistence of the fetal channel between pulmonary artery and aorta. After birth aortic pressure exceeds pulmonary pressure throughout the cardiac cycle, so blood flows continuously left to right, into the pulmonary circulation, stealing from systemic output and overloading the left heart.",
 "That continuous gradient explains the classic continuous machinery murmur, loudest under the left clavicle, with bounding pulses and a wide pulse pressure from diastolic runoff into the pulmonary artery. Premature infants are especially prone because their ductus is less responsive to oxygen.",
 "Prostaglandin E keeps the ductus open, so prostaglandin inhibitors such as indomethacin or ibuprofen can close a significant P D A in premature infants. Conversely, prostaglandin E one infusion preserves ductal flow when a cyanotic defect depends on it. Same vessel, opposite therapeutic goals."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'PDA: continuous machinery murmur','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,215,.95)}<path d="M160 120 Q205 82 255 120" fill="none" stroke="#3a6bc2" stroke-width="14" stroke-linecap="round"/>${T(205,330,'aorta to pulmonary artery','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'continuous murmur, left clavicle','#fde8eb','#b3243a',13)}${PILL(565,205,'bounding pulses, wide pressure','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'indomethacin closes; PGE1 opens','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'continuous flow makes continuous murmur')}</g>
</svg>`});

SC.push({title:'Eisenmenger syndrome: shunt reversal',steps:[
 "A large unrepaired left to right shunt exposes pulmonary vessels to high flow and pressure for years. Medial hypertrophy, intimal proliferation and plexiform remodeling narrow the pulmonary arterioles. Pulmonary vascular resistance climbs, shunt flow falls, the murmur softens, and right ventricular hypertrophy takes over.",
 "When pulmonary resistance exceeds systemic resistance, the shunt reverses to right to left: Eisenmenger syndrome. Deoxygenated blood now enters systemic circulation, causing cyanosis, clubbing, secondary polycythemia, hemoptysis and exertional syncope. A formerly pink child becomes blue, often in adolescence or adult life.",
 "Eisenmenger physiology is largely irreversible, and closing the defect at this stage can be fatal because the hole acts as a pressure relief valve for the right ventricle. Prevention is timely repair before pulmonary vascular disease becomes fixed. Late closure is not rescue; it is harm."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Eisenmenger: lungs remodel, shunt reverses','t-h2','data-s="0"')}
<g data-s="0">${PILL(215,150,'years of high pulmonary flow','#fde8eb','#b3243a',13)}${ARR(360,150,470,150,'#b3243a')}</g>
<g data-s="1">${PILL(600,150,'right-to-left: cyanosis','#3a6bc2','#ffffff',13)}${PILL(400,230,'clubbing, polycythemia, syncope','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(400,305,'late closure can be fatal','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'repair early, before vessels become fixed')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Commonest congenital heart defect?','Ventricular septal defect',"Checkpoint one. Pause and answer. First: what is the commonest congenital heart defect overall, with a harsh holosystolic murmur at the left lower sternal border? The answer: ventricular septal defect, a left to right shunt that may close if small or cause failure if large."],
 ['Continuous machinery murmur, bounding pulses?','Patent ductus arteriosus',"Second: a continuous machinery murmur under the left clavicle with bounding pulses and wide pulse pressure. What lesion? The answer: patent ductus arteriosus, continuous aorta to pulmonary artery flow; prostaglandin inhibitors can close it in premature infants."],
 ['Pink child becomes cyanotic years later?','Eisenmenger shunt reversal',"Third: a large unrepaired shunt, years later cyanosis, clubbing and polycythemia as the murmur softens. What happened? The answer: Eisenmenger syndrome, pulmonary vascular remodeling raised resistance until the shunt reversed right to left."]]));

SC.push({title:'Tetralogy of Fallot',steps:[
 "Tetralogy of Fallot is the commonest cyanotic congenital heart defect presenting beyond the newborn period. Its four features are a large V S D, an overriding aorta, right ventricular outflow obstruction from pulmonic stenosis, and right ventricular hypertrophy. The stenosis decides how blue the child becomes.",
 "When outflow obstruction is severe, deoxygenated right ventricular blood crosses the V S D into the aorta: right to left shunting and cyanosis. Squatting during a tet spell increases systemic vascular resistance and venous return, reducing right to left shunt and improving oxygenation. The child has learned physiology.",
 "Chest imaging shows a boot shaped heart, coeur en sabot, from right ventricular hypertrophy lifting the apex and a concave pulmonary segment. Associated features include right aortic arch and DiGeorge syndrome. Definitive treatment is surgical repair: close the V S D and relieve outflow obstruction."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Tetralogy of Fallot: four features, one stenosis','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','The four features',['large VSD','overriding aorta','pulmonic stenosis','right ventricle hypertrophy'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Tet spell',['right-to-left shunt','cyanosis worsens','squatting helps','raises systemic resistance'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Clues',['boot-shaped heart','coeur en sabot','DiGeorge association','repair: close + relieve'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'stenosis severity decides cyanosis severity')}</g>
</svg>`});

SC.push({title:'Transposition of the great arteries',steps:[
 "In transposition of the great arteries, the aorta arises from the right ventricle and the pulmonary artery from the left ventricle. Two parallel circuits replace the normal series circuit: deoxygenated blood recirculates to the body, oxygenated blood recirculates to the lungs. Without mixing, this is incompatible with life.",
 "Survival depends on a mixing shunt: patent foramen ovale, A S D, V S D or P D A. The newborn is profoundly cyanotic, often with little murmur, and cyanosis does not correct with oxygen. Prostaglandin E one keeps the ductus open as a bridge, and balloon atrial septostomy can improve mixing.",
 "Chest imaging classically shows an egg on a string silhouette: a globular heart with a narrow mediastinum because the great vessels lie front to back. Maternal diabetes is an association. Definitive treatment is the arterial switch operation in the newborn period, restoring each vessel to its correct ventricle."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Transposition: two parallel circuits','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,205,1,'#8fb4ea')}${T(205,325,'aorta from RV, pulmonary from LV','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'needs mixing shunt to survive','#fde8eb','#b3243a',13)}${PILL(565,205,'PGE1 keeps ductus open','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'egg-on-string; arterial switch','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'profound cyanosis, little murmur: transpose')}</g>
</svg>`});

SC.push({title:'Tricuspid atresia and truncus arteriosus',steps:[
 "Tricuspid atresia means no tricuspid valve and a hypoplastic right ventricle. Systemic venous blood cannot enter the right ventricle, so it must cross an A S D or foramen ovale to the left side: an obligatory right to left shunt at atrial level, with cyanosis from birth.",
 "Pulmonary blood flow then depends on a V S D into the small right ventricle or on a P D A. Left axis deviation on electrocardiogram is a useful clue because the left ventricle does the work alone. Prostaglandin may be lifesaving, and staged single ventricle palliation toward Fontan circulation follows.",
 "Truncus arteriosus is failure of the embryonic outflow tract to divide: one great vessel overrides a V S D and gives rise to aorta, pulmonary arteries and coronaries. Mixing causes cyanosis, but torrential pulmonary flow causes heart failure. It is strongly associated with DiGeorge syndrome, deletion twenty two q eleven."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Tricuspid atresia and truncus: mixing lesions','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Tricuspid atresia',['no tricuspid valve','hypoplastic right ventricle','must cross ASD to left','cyanosis from birth'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Flow clues',['PDA or VSD to lungs','left axis deviation','PGE may save life','Fontan palliation path'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Truncus arteriosus',['one vessel over VSD','aorta + pulmonary + coronaries','cyanosis plus failure','DiGeorge 22q11'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'one outflow vessel: think DiGeorge')}</g>
</svg>`});

SC.push({title:'Total anomalous pulmonary venous return',steps:[
 "Total anomalous pulmonary venous return, T A P V R, means all pulmonary veins drain somewhere other than the left atrium: to the right atrium, coronary sinus, superior vena cava or below the diaphragm. Oxygenated blood returns to the right side, so systemic output requires a right to left shunt through an A S D.",
 "If the anomalous pathway is unobstructed, the picture is right heart volume overload with mild cyanosis and heart failure, rather like a large A S D. The classic snowman or figure of eight silhouette appears with supracardiac drainage, dilated veins forming the snowman head above the heart.",
 "If the pathway is obstructed, especially infradiaphragmatic drainage, the newborn presents in extremis: severe cyanosis, respiratory distress and pulmonary edema with a normal sized heart, and oxygen or prostaglandin will not fix it. This is a surgical emergency; the veins must be reconnected to the left atrium."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'TAPVR: pulmonary veins miss the left atrium','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,205,1)}${ARR(120,110,180,175,'#b3243a')}${ARR(290,110,235,175,'#b3243a')}${T(205,325,'all veins to right side','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'needs ASD for systemic output','#fde8eb','#b3243a',13)}${PILL(565,205,'snowman sign: supracardiac type','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'obstructed: edema, emergency surgery','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'cyanosis plus pulmonary edema: obstructed TAPVR')}</g>
</svg>`});

SC.push({title:'Coarctation of the aorta',steps:[
 "Coarctation is a narrowing of the aorta, usually near the ductus arteriosus insertion. In the infantile, preductal form, narrowing is proximal to the ductus and lower body perfusion depends on right ventricular blood crossing the ductus. When the ductus closes, the baby collapses with shock and acidosis.",
 "In the adult, postductal form, narrowing is distal to the ligamentum arteriosum and collateral vessels develop around it. The classic signs are hypertension in the arms, weak delayed femoral pulses, radiofemoral delay, and leg claudication or headaches. Upper body pressure, lower body pulse deficit: compare all four limbs.",
 "Chronic collaterals through intercostal arteries erode the undersides of ribs, producing rib notching on chest imaging, with a figure three sign at the coarctation site. Associations are Turner syndrome and bicuspid aortic valve. Complications include left ventricular hypertrophy, aortic dissection, endocarditis and berry aneurysm rupture."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Coarctation: arms hypertensive, legs pulseless','t-h2','data-s="0"')}
<g data-s="0"><path d="M205 105 Q205 70 260 80 Q300 95 285 145 L285 315" fill="none" stroke="#b3243a" stroke-width="26" stroke-linecap="round"/><rect x="262" y="168" width="46" height="16" rx="8" fill="#ffd36b"/>${T(205,355,'narrowing near ductus','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'preductal: ductus closure, shock','#fde8eb','#b3243a',13)}${PILL(565,205,'postductal: arm hypertension','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'rib notching; Turner, bicuspid','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'weak femoral pulses: always palpate them')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Squatting relieves cyanotic spells in?','Tetralogy of Fallot',"Checkpoint two. Pause and answer. First: a cyanotic toddler squats during spells and imaging shows a boot shaped heart. What defect, and name its four features. The answer: Tetralogy of Fallot: V S D, overriding aorta, pulmonic stenosis and right ventricular hypertrophy."],
 ['Egg-on-string heart, needs PGE1 and mixing?','Transposition of great arteries',"Second: a profoundly cyanotic newborn, egg on a string silhouette, who needs prostaglandin E one and a mixing shunt. What lesion? The answer: transposition of the great arteries, two parallel circuits, treated definitively by the arterial switch operation."],
 ['Arm hypertension, weak femoral pulses, rib notching?','Coarctation of the aorta',"Third: hypertension in the arms, weak delayed femoral pulses and rib notching from intercostal collaterals. What lesion, and its associations? The answer: postductal coarctation of the aorta, associated with Turner syndrome and bicuspid aortic valve."]]));

SC.push({title:'Aortic and pulmonic stenosis',steps:[
 "Obstructive lesions cause pressure overload rather than shunting. Congenital aortic stenosis, often from a bicuspid aortic valve, forces the left ventricle to hypertrophy. A systolic ejection murmur radiates to the carotids, with a slow rising pulse in severe disease; exertional syncope, angina and sudden death are the feared symptoms.",
 "Bicuspid aortic valve is the commonest congenital cardiac anomaly in adults, and it predisposes to earlier calcific stenosis, aortic regurgitation, infective endocarditis and ascending aortic dilation with dissection. It travels with coarctation, so finding one should prompt a search for the other.",
 "Congenital pulmonic stenosis obstructs right ventricular outflow, usually at a domed valve, causing right ventricular hypertrophy and a systolic ejection murmur at the left upper sternal border with an ejection click. It is associated with Noonan syndrome and with congenital rubella. Severe neonatal disease may be ductus dependent."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Stenosis: pressure overload, hypertrophy','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Aortic stenosis',['often bicuspid valve','LV hypertrophy','murmur to carotids','syncope, angina, death'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bicuspid valve',['commonest adult anomaly','early calcific stenosis','endocarditis, dissection','search for coarctation'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Pulmonic stenosis',['domed pulmonary valve','RV hypertrophy, click','Noonan syndrome','congenital rubella'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'ejection murmur plus hypertrophy: find valve')}</g>
</svg>`});

SC.push({title:'Associations: syndromes and teratogens',steps:[
 "Associations turn a defect into a diagnosis. Down syndrome brings atrioventricular canal and V S D. Turner syndrome brings coarctation and bicuspid aortic valve. DiGeorge syndrome, deletion twenty two q eleven, brings conotruncal defects: truncus arteriosus, Tetralogy of Fallot and interrupted aortic arch, with thymic and parathyroid hypoplasia.",
 "Maternal exposures matter. Congenital rubella classically causes P D A and pulmonic stenosis, with cataracts and deafness. Maternal diabetes is associated with transposition and hypertrophic cardiomyopathy. Fetal alcohol exposure favors septal defects, and maternal phenylketonuria also raises congenital heart disease risk.",
 "Drugs complete the list: lithium in pregnancy is associated with Ebstein anomaly, downward displacement of the tricuspid valve into the right ventricle, causing tricuspid regurgitation, right atrial enlargement and cyanosis from right to left atrial shunting. Always ask what syndrome, what infection, what exposure."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Associations: syndrome, infection, drug','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Syndromes',['Down: AV canal, VSD','Turner: coarct, bicuspid','DiGeorge: truncus, TOF','Noonan: pulmonic stenosis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Maternal factors',['rubella: PDA, cataract','rubella: pulmonic stenosis','diabetes: transposition','alcohol: septal defects'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Lithium: Ebstein',['tricuspid displaced down','into right ventricle','regurgitation, big RA','cyanosis via ASD'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'defect plus context usually names cause')}</g>
</svg>`});

SC.push({title:'Reading a congenital case',steps:[
 "Sort first by color and timing. A pink infant who develops failure over weeks as pulmonary resistance falls suggests a left to right shunt: V S D, A S D, P D A or atrioventricular canal. A blue newborn from day one suggests right to left shunting, mixing or parallel circuits.",
 "Then listen and palpate. Holosystolic murmur: V S D. Continuous machinery murmur with bounding pulses: P D A. Fixed split second sound: A S D. Ejection murmur with hypertrophy: stenosis. Weak femoral pulses with arm hypertension: coarctation. Profound cyanosis with little murmur: transposition until proven otherwise.",
 "Finally ask what keeps the baby alive. Ductus dependent pulmonary flow, ductus dependent systemic flow and mixing dependent transposition all need prostaglandin E one before definitive repair. And always screen the context: chromosomes, syndrome features, maternal infection, diabetes and drug exposure complete the picture."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sort by color, timing, murmur, pulses','t-h2','data-s="0"')}
<g data-s="0">${PILL(215,145,'pink + failure weeks later: L-to-R','#fde8eb','#b3243a',13)}${PILL(600,145,'blue day one: R-to-L / mixing','#3a6bc2','#ffffff',13)}</g>
<g data-s="1">${PILL(400,225,'murmur type + pulses name lesion','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(400,300,'ductus or mixing dependent? PGE1','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'color, timing, murmur, pulses, context')}</g>
</svg>`});

SC.push({title:'Summary: congenital heart defects',steps:[
 "Line it up. Fetal shunts, ductus venosus, foramen ovale and ductus arteriosus, close after birth; defects preserve or depend on them. Left to right shunts are pink first: V S D commonest, secundum A S D with fixed split second sound, primum and atrioventricular canal with Down syndrome, P D A with machinery murmur.",
 "Unrepaired, pulmonary vessels remodel and Eisenmenger reversal makes the patient blue. Cyanotic lesions: Tetralogy with squatting and boot shaped heart, transposition with egg on string needing mixing and prostaglandin, tricuspid atresia, truncus with DiGeorge, and T A P V R with snowman sign or obstructed pulmonary edema.",
 "Obstruction overloads pressure: coarctation with arm hypertension, weak femorals and rib notching, aortic stenosis often bicuspid, pulmonic stenosis with Noonan or rubella. Close with associations: rubella P D A and cataract, maternal diabetes transposition, lithium Ebstein anomaly. Color, timing, murmur and pulses solve most cases."],
html:()=>TABLE('Congenital heart defects at a glance',['Lesion','Physiology','Signature'],[
 ['VSD / ASD / PDA','left-to-right, pink first','holosystolic / fixed split / machinery',0],
 ['AV canal','L-to-R plus valve regurgitation','Down syndrome, early failure',0],
 ['Eisenmenger','pulmonary remodeling, reversal','late cyanosis, clubbing',1],
 ['TOF / transposition','R-to-L / parallel circuits','squatting, boot / egg-on-string',1],
 ['Tricuspid / truncus / TAPVR','mixing, obligatory shunt','left axis / DiGeorge / snowman',2],
 ['Coarctation / stenosis','pressure overload','weak femorals, rib notching; bicuspid',2]],
 'color, timing, murmur, pulses, context')});

const Q=[
 {q:"The commonest congenital heart defect overall is:",o:["Ventricular septal defect","Atrial septal defect","Tetralogy of Fallot","Coarctation of the aorta"],a:0,e:"VSD is the commonest congenital heart defect, typically membranous, with a harsh holosystolic murmur at the left lower sternal border.",w:"VSD is the commonest congenital heart defect, typically membranous, with a harsh holosystolic murmur at the left lower sternal border."},
 {q:"Fixed splitting of the second heart sound is classic for:",o:["Ostium secundum atrial septal defect","Patent ductus arteriosus","Transposition of the great arteries","Ebstein anomaly"],a:0,e:"ASD, commonest at the fossa ovalis (secundum), causes right heart volume overload and fixed splitting of S2.",w:"ASD, commonest at the fossa ovalis (secundum), causes right heart volume overload and fixed splitting of S2."},
 {q:"A continuous machinery murmur with bounding pulses indicates:",o:["Patent ductus arteriosus","Ventricular septal defect","Pulmonic stenosis","Tricuspid atresia"],a:0,e:"PDA flow from aorta to pulmonary artery continues through systole and diastole, causing a continuous machinery murmur, bounding pulses and wide pulse pressure.",w:"PDA flow from aorta to pulmonary artery continues through systole and diastole, causing a continuous machinery murmur, bounding pulses and wide pulse pressure."},
 {q:"Eisenmenger syndrome is:",o:["Reversal of a left-to-right shunt after pulmonary vascular remodeling","Closure of the ductus arteriosus at birth","Squatting during a tet spell","Displacement of the tricuspid valve"],a:0,e:"Chronic pulmonary overcirculation remodels pulmonary vessels; when pulmonary resistance exceeds systemic, the shunt reverses right-to-left with cyanosis and clubbing.",w:"Chronic pulmonary overcirculation remodels pulmonary vessels; when pulmonary resistance exceeds systemic, the shunt reverses right-to-left with cyanosis and clubbing."},
 {q:"The four features of Tetralogy of Fallot are VSD, overriding aorta, right ventricular hypertrophy and:",o:["Pulmonic stenosis","Aortic stenosis","Coarctation","Patent ductus arteriosus"],a:0,e:"Right ventricular outflow obstruction from pulmonic stenosis determines the degree of right-to-left shunting and cyanosis in Tetralogy of Fallot.",w:"Right ventricular outflow obstruction from pulmonic stenosis determines the degree of right-to-left shunting and cyanosis in Tetralogy of Fallot."},
 {q:"An egg-on-a-string cardiac silhouette with profound neonatal cyanosis suggests:",o:["Transposition of the great arteries","Total anomalous pulmonary venous return","Atrioventricular canal defect","Bicuspid aortic valve"],a:0,e:"Transposition creates parallel circuits, needs a mixing shunt and prostaglandin E1, shows egg-on-string, and is repaired by arterial switch.",w:"Transposition creates parallel circuits, needs a mixing shunt and prostaglandin E1, shows egg-on-string, and is repaired by arterial switch."},
 {q:"Truncus arteriosus is strongly associated with:",o:["DiGeorge syndrome, 22q11 deletion","Turner syndrome","Maternal lithium use","Congenital rubella"],a:0,e:"Conotruncal defects including truncus arteriosus and Tetralogy of Fallot are associated with DiGeorge syndrome.",w:"Conotruncal defects including truncus arteriosus and Tetralogy of Fallot are associated with DiGeorge syndrome."},
 {q:"Arm hypertension, weak femoral pulses and rib notching indicate:",o:["Postductal coarctation of the aorta","Preductal coarctation with ductal closure","Pulmonic stenosis","Ostium primum ASD"],a:0,e:"Postductal coarctation causes upper-body hypertension, radiofemoral delay and intercostal collateral rib notching; associations include Turner syndrome and bicuspid aortic valve.",w:"Postductal coarctation causes upper-body hypertension, radiofemoral delay and intercostal collateral rib notching; associations include Turner syndrome and bicuspid aortic valve."},
 {q:"Congenital rubella classically causes cataracts, deafness and:",o:["Patent ductus arteriosus and pulmonic stenosis","Transposition and truncus","Ebstein anomaly","Atrioventricular canal defect"],a:0,e:"Congenital rubella is associated with PDA and pulmonic stenosis, plus cataracts and sensorineural deafness.",w:"Congenital rubella is associated with PDA and pulmonic stenosis, plus cataracts and sensorineural deafness."},
 {q:"Maternal lithium exposure is associated with:",o:["Ebstein anomaly","Coarctation of the aorta","Total anomalous pulmonary venous return","Ostium secundum ASD"],a:0,e:"Lithium is associated with Ebstein anomaly, downward displacement of the tricuspid valve into the right ventricle with regurgitation and right atrial enlargement.",w:"Lithium is associated with Ebstein anomaly, downward displacement of the tricuspid valve into the right ventricle with regurgitation and right atrial enlargement."}];
const V=[
 {t:"Pink baby, wet lungs",s:"A 6-week-old infant feeds poorly, sweats with feeds, breathes fast and gains little weight. Examination shows a harsh holosystolic murmur at the left lower sternal border, tachypnea and hepatomegaly. She is not cyanotic.",q:"Most likely defect?",o:["Large ventricular septal defect","Tetralogy of Fallot","Transposition of the great arteries","Tricuspid atresia","Obstructed TAPVR"],a:0,w:["A large VSD causes left-to-right shunting as pulmonary resistance falls, with pulmonary overcirculation, heart failure and poor growth; VSD is the commonest congenital defect.","Tetralogy causes cyanosis from right-to-left shunting, not pink heart failure with a holosystolic murmur.","Transposition causes profound cyanosis from day one with little murmur.","Tricuspid atresia causes cyanosis from birth with obligatory atrial right-to-left shunt.","Obstructed TAPVR causes severe cyanosis with pulmonary edema in a newborn."]},
 {t:"Blue toddler who squats",s:"A 2-year-old boy with cyanosis and clubbing becomes deeply blue and breathless while crying, then squats and improves. Chest imaging shows a boot-shaped heart with a concave pulmonary segment.",q:"Most likely diagnosis?",o:["Tetralogy of Fallot","Ostium secundum ASD","Patent ductus arteriosus","Coarctation of the aorta","Bicuspid aortic stenosis"],a:0,w:["Tetralogy of Fallot: VSD, overriding aorta, pulmonic stenosis and RV hypertrophy; squatting raises systemic resistance and reduces right-to-left shunt; boot-shaped heart is classic.","ASD is acyanotic with fixed split S2.","PDA gives a continuous machinery murmur and bounding pulses, pink unless Eisenmenger develops late.","Coarctation gives arm hypertension and weak femoral pulses.","Aortic stenosis gives an ejection murmur radiating to carotids, not squatting cyanotic spells."]},
 {t:"Cyanotic newborn, quiet heart",s:"A newborn girl of a diabetic mother is profoundly cyanotic from birth, unresponsive to oxygen, with no significant murmur. Imaging shows a globular heart with a narrow mediastinum, an egg-on-a-string silhouette. Prostaglandin E1 improves saturation.",q:"Most likely diagnosis and definitive repair?",o:["Transposition of the great arteries; arterial switch","Tricuspid atresia; Fontan only","Truncus arteriosus; ductal closure","Large VSD; watchful waiting","Coarctation; rib resection"],a:0,w:["Transposition creates parallel circuits requiring mixing and PGE1; egg-on-string and maternal diabetes fit; arterial switch is definitive.","Tricuspid atresia has left axis deviation and hypoplastic RV, not egg-on-string.","Truncus has one outflow vessel, cyanosis plus heart failure, DiGeorge association.","Large VSD is pink first with failure over weeks.","Coarctation presents with pulse and blood pressure discrepancy, not egg-on-string cyanosis."]},
 {t:"Hypertensive arms, absent femorals",s:"A 16-year-old girl with short stature and a webbed neck has blood pressure 165/95 in the arms, weak delayed femoral pulses, headaches, and rib notching on chest imaging. Echocardiography also shows a bicuspid aortic valve.",q:"Most likely aortic lesion?",o:["Postductal coarctation of the aorta","Preductal coarctation in a newborn","Interrupted aortic arch with truncus","Aortic regurgitation from Ebstein anomaly","Pulmonic stenosis from Noonan syndrome"],a:0,w:["Postductal coarctation causes arm hypertension, radiofemoral delay and rib notching from intercostal collaterals; Turner syndrome and bicuspid aortic valve are associations.","Preductal coarctation presents in infancy with collapse when the ductus closes.","Interrupted arch is a conotruncal-associated neonatal lesion, not this chronic collateral picture.","Ebstein anomaly is tricuspid displacement associated with lithium.","Pulmonic stenosis causes RV hypertrophy and an ejection click, not pulse discrepancy."]}];
ANIM.lesson({slug:"congenital-heart-defects",audio:1,les:["p-chd1","p-chd2"],title:"8.1 Congenital heart defects",crumb:"Pathology · Blood vessels and heart",
 lede:"From fetal shunts to postnatal physiology: left-to-right lesions (VSD, ASD, AV canal, PDA) and Eisenmenger reversal, cyanotic lesions (Tetralogy of Fallot, transposition, tricuspid atresia, truncus, TAPVR), obstructive lesions (coarctation, aortic and pulmonic stenosis), and the syndrome and teratogen associations that name the cause.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Fetal circulation</td><td>Placenta oxygenates; ductus venosus bypasses liver, foramen ovale right-to-left atrium, ductus arteriosus pulmonary artery to aorta. Birth: lungs open, pulmonary resistance falls, foramen closes by pressure, ductus constricts with oxygen and falling prostaglandins</td></tr>
<tr><td>VSD</td><td>Commonest congenital defect, usually membranous; harsh holosystolic murmur left lower sternal border; small may close, large causes pulmonary overcirculation, failure, poor growth</td></tr>
<tr><td>ASD / AV canal</td><td>Secundum (fossa ovalis) commonest ASD, fixed split S2, right heart overload. Primum is endocardial cushion, cleft mitral valve. Complete AV canal: primum ASD + inlet VSD + common AV valve, strongly Down syndrome</td></tr>
<tr><td>PDA</td><td>Continuous machinery murmur under left clavicle, bounding pulses, wide pulse pressure; prematurity and congenital rubella; indomethacin/ibuprofen close it, prostaglandin E1 keeps it open</td></tr>
<tr><td>Eisenmenger</td><td>Chronic left-to-right shunt remodels pulmonary vessels; resistance exceeds systemic, shunt reverses right-to-left: cyanosis, clubbing, polycythemia; late closure can be fatal, repair early</td></tr>
<tr><td>Tetralogy of Fallot</td><td>VSD, overriding aorta, pulmonic stenosis, RV hypertrophy; stenosis severity decides cyanosis; squatting raises systemic resistance and helps tet spells; boot-shaped heart; DiGeorge association</td></tr>
<tr><td>Transposition</td><td>Aorta from RV, pulmonary from LV, parallel circuits; needs mixing shunt (PFO/ASD/VSD/PDA) and PGE1; profound cyanosis, little murmur; egg-on-string; maternal diabetes; arterial switch</td></tr>
<tr><td>Tricuspid atresia / truncus</td><td>Tricuspid atresia: no tricuspid valve, hypoplastic RV, obligatory atrial right-to-left shunt, left axis deviation, Fontan path. Truncus: one vessel overrides VSD giving aorta, pulmonary and coronaries; cyanosis plus failure; DiGeorge 22q11</td></tr>
<tr><td>TAPVR</td><td>All pulmonary veins drain to right side; systemic output needs ASD; supracardiac snowman sign; obstructed type: severe cyanosis, pulmonary edema, normal heart size, surgical emergency</td></tr>
<tr><td>Coarctation</td><td>Preductal/infantile: lower body ductus-dependent, collapse on ductal closure. Postductal/adult: arm hypertension, weak delayed femorals, radiofemoral delay, rib notching, figure-3 sign; Turner syndrome and bicuspid aortic valve</td></tr>
<tr><td>Stenosis</td><td>Aortic stenosis often bicuspid valve (commonest adult congenital anomaly): LV hypertrophy, murmur to carotids, syncope/angina, endocarditis and dissection risk. Pulmonic stenosis: domed valve, RV hypertrophy, ejection click, Noonan syndrome and congenital rubella</td></tr>
<tr><td>Associations</td><td>Down: AV canal/VSD. Turner: coarctation/bicuspid. DiGeorge: truncus/TOF. Rubella: PDA, pulmonic stenosis, cataract, deafness. Maternal diabetes: transposition. Lithium: Ebstein anomaly (tricuspid displaced into RV)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Color and timing:</b> pink with failure over weeks is left-to-right shunt; blue from day one is right-to-left, mixing or parallel circuits.</div>
<div class="pearl"><b>Murmur and pulses:</b> holosystolic VSD, continuous machinery PDA, fixed split ASD, weak femorals coarctation, profound cyanosis with little murmur transposition.</div>
<div class="pearl"><b>What keeps them alive:</b> ductus-dependent or mixing-dependent babies need prostaglandin E1 before repair; Eisenmenger reversal means repair came too late.</div></div>`,quiz:Q,cases:V});
