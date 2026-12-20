/* Animated lesson: Cell death, necrosis and apoptosis (MedPath Pathology, unit 1). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
/* a round cell: nucleus style n = normal | pyk | rhex | lysis | none */
function RC(x,y,r,n='normal',fill='#f8d3d7',st='#e17985',cls='',extra=''){let nu='';
 if(n==='normal')nu=`<circle r="${r*.38}" fill="#8a6fb8"/><circle cx="${-r*.1}" cy="${-r*.08}" r="${r*.09}" fill="#5b4a8a"/>`;
 else if(n==='pyk')nu=`<circle r="${r*.2}" fill="#2a1f4a"/>`;
 else if(n==='rhex')nu=[[-.2,-.15],[.18,-.2],[.05,.18],[-.22,.16],[.24,.1],[0,-.02]].map(([a,b])=>`<circle cx="${(a*r).toFixed(1)}" cy="${(b*r).toFixed(1)}" r="${(r*.07).toFixed(1)}" fill="#2a1f4a"/>`).join('');
 else if(n==='lysis')nu=`<circle r="${r*.38}" fill="#8a6fb8" opacity=".14"/>`;
 return `<g transform="translate(${x} ${y})"><g class="tb ${cls}" ${extra}><circle r="${r}" fill="${fill}" stroke="${st}" stroke-width="2.5"/>${nu}</g></g>`}
/* kidney tubule as a ring of cells; ghost = outlines kept, no nuclei */
function TUB(x,y,r,ghost=false,cls=''){let s=`<g transform="translate(${x} ${y})" class="${cls}">`;for(let i=0;i<12;i++){const a=i*Math.PI/6,cx=(Math.cos(a)*r).toFixed(1),cy=(Math.sin(a)*r).toFixed(1);
 s+=`<g transform="translate(${cx} ${cy}) rotate(${(a*180/Math.PI).toFixed(0)})"><rect x="-13" y="-11" width="26" height="22" rx="6" fill="${ghost?'#f7c6d0':'#f4b4c1'}" stroke="${ghost?'#e3a3b1':'#d77b91'}" stroke-width="2"/>${ghost?'':'<circle r="5" fill="#6b4f9a"/>'}</g>`}return s+'</g>'}
const ORGAN=(x,y,s,fill,st)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M-80 -20 C-90 -70 -20 -95 30 -78 C88 -60 102 -6 82 34 C60 82 -20 92 -58 62 C-92 38 -74 10 -80 -20 Z" fill="${fill}" stroke="${st}" stroke-width="3"/>`;

SC.push({title:'Where injury becomes permanent',steps:[
 "In the last lesson, a stressed cell first adapted, then was injured. Swelling could still recover. Once its membranes broke down, the injury became irreversible.",
 "Irreversible injury ends in cell death, and a cell can die in one of two ways: necrosis, or apoptosis.",
 "Necrosis is an accident: a whole group of cells dies messily and causes inflammation. Apoptosis is a program: one cell quietly takes itself apart. This lesson covers both, with two quiz checkpoints along the way."],
html:()=>{const st=[['Normal','#e3ecf9','#1f4a8a'],['Adaptation','#e3f5ea','#1f6b3c'],['Reversible','#fff1c2','#7a5400'],['Irreversible','#fde2cf','#a2521b']];const xs=[100,280,460,640];
return `<svg viewBox="0 0 800 450">
${T(400,50,'From injury to cell death','t-h2','data-s="0"')}
<g data-s="0">${st.map(([t,b,f],i)=>`${i?ARR(xs[i-1]+70,130,xs[i]-70,130):''}<rect x="${xs[i]-72}" y="104" width="144" height="54" rx="14" fill="${b}"/>${T(xs[i],137,t,'t-l','style="font-size:18px;fill:'+f+'"')}`).join('')}
<rect x="560" y="94" width="160" height="74" rx="18" fill="none" stroke="#d1344b" stroke-width="4"/>${T(640,190,'membranes break down','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${ARR(640,200,640,232,'#d1344b')}<rect x="540" y="236" width="200" height="50" rx="16" fill="#d1344b"/>${T(640,268,'Cell death','t-l f-white','style="font-size:19px"')}
${ARR(560,290,300,330,'#a9b3c4')}${ARR(700,290,700,330,'#a9b3c4')}</g>
<g data-s="1" class="pop tb"><rect x="130" y="334" width="300" height="96" rx="18" fill="#fde8eb"/>${T(280,368,'Necrosis','t-l f-coral','style="font-size:21px"')}</g>
<g data-s="1" class="pop tb" style="animation-delay:.25s"><rect x="560" y="334" width="230" height="96" rx="18" fill="#e3f5ea"/>${T(675,368,'Apoptosis','t-l f-teal','style="font-size:21px"')}</g>
<g data-s="2" class="up">${T(280,398,'accident · groups · inflammation','t-s','style="font-size:15px"')}${T(675,398,'program · single cells','t-s','style="font-size:15px"')}${T(675,418,'no inflammation','t-s','style="font-size:15px"')}
${[0,1,2].map(i=>RC(70,330+i*42,16,'rhex','#f2b8c0','#c9576a')).join('')}${RC(500,380,18,'pyk','#ef9fb8','#c94a74')}</g>
</svg>`}});

SC.push({title:'How to spot a dead cell',steps:[
 "Under the microscope, the hallmark of a dead cell is the loss of its nucleus. A living nucleus is pale purple with fine chromatin. It disappears in three steps.",
 "First, pyknosis: the nucleus shrinks and turns very dark, because its DNA condenses into a tight ball.",
 "Second, karyorrhexis: the dark nucleus breaks into fragments.",
 "Third, karyolysis: enzymes dissolve the fragments and the nucleus fades away. Meanwhile the cytoplasm turns deeper pink, because its proteins are denatured. An easy order to remember: shrink, shatter, vanish."],
html:()=>{const X=[110,300,490,680],N=['normal','pyk','rhex','lysis'],L=[['Normal','fine purple chromatin'],['Pyknosis','shrinks, very dark'],['Karyorrhexis','breaks into pieces'],['Karyolysis','fades away']];
return `<svg viewBox="0 0 800 450">
${T(400,50,'The nucleus tells you the cell is dead','t-h2','data-s="0"')}
${X.map((x,i)=>`<g data-s="${i}" class="${i?'pop tb':''}">${i?ARR(X[i-1]+70,200,x-70,200,'#a9b3c4'):''}${RC(x,200,62,N[i],i===3?'#ef8fa6':i?'#f3a7b7':'#f8d3d7',i?'#c94a74':'#e17985')}${T(x,300,L[i][0],'t-l '+(i?'f-coral':''),'style="font-size:20px"')}${T(x,326,L[i][1],'t-s','style="font-size:15px"')}</g>`).join('')}
<g data-s="3" class="up"><rect x="110" y="356" width="580" height="72" rx="20" fill="#13284d"/>${T(400,386,'shrink → shatter → vanish','t-l f-white','style="font-size:21px"')}${T(400,412,'cytoplasm turns deeper pink (eosinophilic)','t-s f-white','style="font-size:15px"')}</g>
</svg>`},fx:{1:'pop',2:'burst',3:'pop'}});

SC.push({title:'Necrosis vs apoptosis',steps:[
 "Necrosis and apoptosis differ in almost every way. Necrosis kills large groups of cells at once. Apoptosis removes single cells.",
 "Necrosis is passive and needs no energy: the cell simply fails. Apoptosis is an active program that needs ATP to run.",
 "In necrosis the cells swell and burst, spilling their contents, so inflammation follows. In apoptosis the cell shrinks and is eaten whole, so there is no inflammation.",
 "One more contrast: necrosis is always pathologic. Apoptosis can be normal, as in development, or caused by disease."],
html:()=>{const R=[['Cells','large groups','single cells'],['Energy (ATP)','not needed','needed (programmed)'],['Cell size','swells and bursts','shrinks'],['Inflammation','yes','no'],['Normal or disease?','always disease','either']];
return `<svg viewBox="0 0 800 450">
${T(400,46,'Two very different deaths','t-h2','data-s="0"')}
<g data-s="0"><rect x="40" y="66" width="720" height="48" rx="14" fill="#f6f8fb"/>${T(330,97,'Necrosis','t-l f-coral','style="font-size:19px"')}${T(600,97,'Apoptosis','t-l f-teal','style="font-size:19px"')}</g>
${R.map((r,i)=>{const s=[0,1,2,2,3][i];return `<g data-s="${s}" class="up" style="transition-delay:${i===3?'.3s':'0s'}"><rect x="40" y="${124+i*58}" width="720" height="50" rx="14" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(130,155+i*58,r[0],'t-l','style="font-size:16px"')}${T(330,155+i*58,r[1],'t-s','style="font-size:16px"')}${T(600,155+i*58,r[2],'t-s','style="font-size:16px"')}</g>`}).join('')}
</svg>`}});

SC.push({title:'Coagulative necrosis',steps:[
 "The most common pattern is coagulative necrosis. Start with living kidney tubules: a ring of cells, each with a nucleus.",
 "When their blood supply is cut off, the proteins inside the dead cells coagulate, like egg white setting when it's cooked. The tissue stays firm and keeps its outline, but the nuclei vanish. These are ghost cells.",
 "It's the pattern of ischemia in any organ except the brain: the heart in a myocardial infarction, the kidney, the spleen.",
 "Arteries branch like a tree as they spread through an organ. Block one branch, and everything it feeds dies, giving a wedge-shaped infarct with its point at the blockage and its base at the organ's surface."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Coagulative necrosis: the outline stays','t-h2','data-s="0"')}
<g data-s="0">${TUB(130,170,62)}${T(130,268,'living tubule','t-s f-teal','style="font-size:16px;font-weight:700"')}</g>
<g data-s="1" class="pop tb">${ARR(212,170,262,170,'#d1344b')}${TUB(340,170,62,true)}${T(340,268,'ghost cells: outline kept,','t-s f-coral','style="font-size:16px;font-weight:700"')}${T(340,290,'nuclei gone','t-s f-coral','style="font-size:16px;font-weight:700"')}</g>
<g data-s="2" class="up">${PILL(235,350,'ischemia anywhere except the brain','#13284d','#fff',16)}${PILL(235,398,'heart (MI) · kidney · spleen','#fde8eb','#b3243a',15)}</g>
<g data-s="3">${ORGAN(620,250,1.25,'#c9606b','#a4473f')}
<path d="M620 120 L540 345 L700 345 Z" fill="#f4e3cf"/><path d="M620 84 V120" stroke="#8a2e36" stroke-width="7"/><path d="M620 120 L585 190 L560 250 M585 190 L600 260 M620 120 L655 200 L640 270 M655 200 L685 250" stroke="#8a2e36" stroke-width="4" fill="none" opacity=".55"/>
<circle cx="620" cy="120" r="10" fill="#3a1f24"/>${T(668,112,'clot','t-s','style="font-size:15px;font-weight:700"')}
${T(620,410,'pale, wedge-shaped infarct','t-l','style="font-size:18px;fill:#a2521b"')}</g>
</svg>`,fx:{1:'lock',3:'lock'}});

SC.push({title:'Pale vs red infarcts',steps:[
 "Infarcts come in two colors. A pale, or white, infarct forms in solid organs with a single blood supply, like the heart, kidney and spleen. No blood returns to the dead wedge, so it stays pale.",
 "A red, or hemorrhagic, infarct needs two things: blood gets back into the dead tissue, and the tissue is loose enough to soak it up.",
 "Classic sites are the lung, with its double blood supply, the small bowel, the testis or ovary after torsion, and any tissue where blood flow is restored after an infarct. That's reperfusion."],
html:()=>{let spots='';seed=11;for(let i=0;i<34;i++){const a=rnd()*6.28,r=Math.sqrt(rnd())*82;spots+=`<circle cx="${(Math.cos(a)*r).toFixed(0)}" cy="${(Math.sin(a)*r).toFixed(0)}" r="${(4+rnd()*6).toFixed(1)}" fill="#7a0f1d" opacity=".75"/>`}
return `<svg viewBox="0 0 800 450">
${T(400,48,'Why some infarcts are red','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,70,350,350,'#f6f8fb')}${T(205,104,'Pale (white)','t-l','style="font-size:20px;fill:#a2521b"')}
<circle cx="205" cy="225" r="95" fill="#c9606b"/><path d="M205 135 L130 300 L280 300 Z" fill="#f4e3cf"/>
${T(205,356,'solid organ, one blood supply:','t-s','style="font-size:15px"')}${T(205,380,'heart · kidney · spleen','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${BOX(420,70,350,350,'#fde8eb')}${T(595,104,'Red (hemorrhagic)','t-l f-coral','style="font-size:20px"')}
<g transform="translate(595 225)"><circle r="95" fill="#b3243a"/>${spots}</g>
${T(595,356,'blood gets back in','t-s','style="font-size:15px;font-weight:700"')}${T(595,380,'+ loose tissue soaks it up','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up"><rect x="440" y="392" width="310" height="44" rx="14" fill="#13284d"/>${T(595,420,'lung · small bowel · torsion · reperfusion','t-s f-white','style="font-size:14px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Liquefactive necrosis',steps:[
 "In liquefactive necrosis, enzymes digest the dead tissue into liquid. The brain is the big exception to coagulative necrosis: after a stroke, enzymes from microglia, the brain's own immune cells, dissolve the dead tissue, which later leaves a fluid-filled cyst.",
 "In an abscess, neutrophils pour out their enzymes to kill bacteria, and they liquefy the tissue around them too. That's pus.",
 "In acute pancreatitis, the pancreas's own digestive enzymes leak out and digest the gland itself."],
html:()=>{let dots='';seed=5;for(let i=0;i<40;i++){const x=40+rnd()*180,y=40+rnd()*180,d=Math.hypot(x-130,y-130);if(d>58)dots+=`<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="4" fill="#6b4f9a"/>`}
let neu='';for(let i=0;i<9;i++){const a=i*0.7;neu+=`<g transform="translate(${(Math.cos(a)*56).toFixed(0)} ${(Math.sin(a)*56).toFixed(0)})"><circle r="15" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2"/><circle cx="-5" cy="-3" r="4" fill="#5b4a8a"/><circle cx="4" cy="-4" r="4" fill="#5b4a8a"/><circle cx="1" cy="5" r="4" fill="#5b4a8a"/></g>`}
return `<svg viewBox="0 0 800 450">
${T(400,48,'Liquefactive necrosis: digested into liquid','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(30 70)"><rect width="260" height="260" rx="18" fill="#f3c6d6"/>${dots}<path class="grow" d="M130 70 C175 72 192 110 188 140 C184 178 150 194 120 190 C82 186 70 150 74 120 C78 90 100 68 130 70Z" fill="#fdf6ea" stroke="#e0c9a8" stroke-width="3"/>${T(130,138,'fluid-filled','t-s','style="font-size:15px;font-weight:700"')}${T(130,158,'cyst','t-s','style="font-size:15px;font-weight:700"')}</g>
${T(160,362,'Brain infarct','t-l','style="font-size:19px"')}${T(160,388,'microglia enzymes','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up"><g transform="translate(410 200)"><circle r="40" fill="#f6e7a8" stroke="#d9b84a" stroke-width="3"/>${T(0,6,'pus','t-l','style="font-size:17px;fill:#7a5400"')}${neu}</g>
${T(410,362,'Abscess','t-l','style="font-size:19px"')}${T(410,388,'neutrophil enzymes','t-s','style="font-size:15px"')}</g>
<g data-s="2" class="up"><path transform="translate(640 200)" d="M-110 10 C-100 -30 -40 -40 0 -26 C40 -14 80 -34 110 -16 C122 0 104 24 80 22 C40 18 10 40 -30 38 C-70 36 -116 40 -110 10Z" fill="#f0c48a" stroke="#c98a3a" stroke-width="3"/>
${[[-70,4],[-20,10],[30,-2],[75,0]].map(([x,y],i)=>`<g class="tb popc" style="animation-delay:${(.2+i*.25).toFixed(2)}s"><path transform="translate(${640+x} ${200+y})" d="M-10 0 l6 -6 l6 6 l6 -6 l6 6" stroke="#b3243a" stroke-width="3" fill="none"/></g>`).join('')}
${T(640,362,'Acute pancreatitis','t-l','style="font-size:19px"')}${T(640,388,'gland digests itself','t-s','style="font-size:15px"')}</g>
<g data-s="2" class="up">${T(400,430,'common thread: enzymes turn tissue to liquid','t-s f-coral','style="font-size:16px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Gangrenous necrosis',steps:[
 "Gangrene is coagulative necrosis of a large area, usually a limb such as a toe, foot or leg, or the bowel. Think of a patient with diabetes or peripheral artery disease whose arteries are too narrow to feed the foot.",
 "Dry gangrene is coagulative necrosis on its own: the tissue dries out, turns black and looks mummified.",
 "If bacteria invade, their enzymes and the neutrophils they attract add liquefactive necrosis on top. The tissue becomes wet, swollen and foul-smelling. That's wet gangrene, an emergency."],
html:()=>{const FOOT=(x,fill,toe)=>`<g transform="translate(${x} 0)"><path d="M-40 90 H40 V290 C40 320 60 330 110 338 C150 344 150 392 100 396 H-40 Z" fill="${fill}" stroke="#a9b3c4" stroke-width="2"/>${toe}</g>`;
return `<svg viewBox="0 0 800 450">
${T(400,48,'Gangrene: necrosis of a whole region','t-h2','data-s="0"')}
<g data-s="0">${FOOT(170,'#f1c7a6','')}${PILL(560,120,'diabetes · peripheral artery disease','#fff4d6','#7a5400',15)}${T(560,170,'narrow arteries starve the foot','t-s','style="font-size:15px"')}</g>
<g data-s="1">${FOOT(170,'#f1c7a6','<path d="M60 330 C90 336 140 340 140 368 C140 392 110 396 90 396 H40 V328Z" fill="#2e2320"/>')}
<g class="up" data-s="1">${BOX(420,210,170,170,'#2e2320')}${T(505,258,'Dry','t-l f-white','style="font-size:20px"')}${T(505,290,'coagulative','t-s f-white','style="font-size:15px"')}${T(505,314,'black, dry,','t-s f-white','style="font-size:15px"')}${T(505,338,'mummified','t-s f-white','style="font-size:15px"')}</g></g>
<g data-s="2" class="up">${BOX(605,210,175,170,'#56604a')}${T(692,258,'Wet','t-l f-white','style="font-size:20px"')}${T(692,290,'+ infection','t-s f-white','style="font-size:15px"')}${T(692,314,'+ liquefactive','t-s f-white','style="font-size:15px"')}${T(692,338,'swollen, foul','t-s f-white','style="font-size:15px"')}
${[0,1,2,3,4].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s" cx="${262+i*14}" cy="${350+(i%2)*12}" r="5" fill="#9bbf4a"/>`).join('')}</g>
</svg>`}});

SC.push({title:'Caseous necrosis',steps:[
 "Caseous means cheese-like. The dead tissue is soft, white and crumbly, like cottage cheese. Under the microscope it's a mix of coagulative and liquefactive necrosis.",
 "It forms in the center of granulomas: a ring of macrophages, which fuse into giant cells, walls off the infection, and the center dies.",
 "The classic causes are tuberculosis and systemic fungal infections, such as histoplasmosis."],
html:()=>{let ring='';for(let i=0;i<22;i++){const a=i*Math.PI/11;ring+=`<g transform="translate(${(Math.cos(a)*112).toFixed(0)} ${(Math.sin(a)*112).toFixed(0)}) rotate(${(a*180/Math.PI+90).toFixed(0)})"><ellipse rx="10" ry="22" fill="#f0a9c0" stroke="#d27094" stroke-width="2"/><ellipse rx="4" ry="9" fill="#7a4a9a"/></g>`}
let lym='';seed=3;for(let i=0;i<40;i++){const a=rnd()*6.28,r=142+rnd()*22;lym+=`<circle cx="${(Math.cos(a)*r).toFixed(0)}" cy="${(Math.sin(a)*r).toFixed(0)}" r="5" fill="#3b2f7a"/>`}
return `<svg viewBox="0 0 800 450">
${T(400,46,'Caseous necrosis: cheese at the center','t-h2','data-s="0"')}
<g transform="translate(250 255)"><g data-s="1" class="up">${lym}<circle r="132" fill="#f8d3df"/>${ring}<g transform="translate(-20 -96)"><ellipse rx="34" ry="18" fill="#f6c1d2" stroke="#c9578a" stroke-width="2"/>${[-20,-10,0,10,20].map(x=>`<circle cx="${x}" cy="${x%20?4:-4}" r="4" fill="#7a4a9a"/>`).join('')}</g></g>
<g data-s="0"><path d="M0 -80 C50 -78 84 -40 80 4 C76 52 36 84 -6 80 C-56 76 -84 36 -80 -8 C-76 -50 -46 -82 0 -80Z" fill="#fbf4e2"/>${[[-30,-20],[20,-34],[34,20],[-16,34],[0,0],[-44,14],[46,-6]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="${5+Math.abs(a)%4}" fill="#efe3c2"/>`).join('')}${T(0,6,'caseous','t-l','style="font-size:18px;fill:#7a5400"')}</g></g>
<g data-s="0" class="up">${PILL(620,110,'soft, white, cheese-like','#fff4d6','#7a5400',16)}${T(620,150,'coagulative + liquefactive','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up">${T(620,206,'granuloma wall:','t-l','style="font-size:17px"')}${T(620,232,'macrophages + giant cells','t-s','style="font-size:15px"')}</g>
<g data-s="2" class="pop tb"><rect x="490" y="290" width="260" height="104" rx="20" fill="#13284d"/>${T(620,330,'Tuberculosis','t-l f-white','style="font-size:20px"')}${T(620,362,'systemic fungi (histoplasma)','t-s f-white','style="font-size:15px"')}</g>
</svg>`}});

SC.push({title:'Fat necrosis',steps:[
 "Fat necrosis is necrosis of fat cells. The two classic settings are acute pancreatitis, where leaking lipase digests the fat around the pancreas, and trauma to fatty tissue, such as the breast.",
 "When the fat cells burst, they release fatty acids.",
 "The fatty acids bind calcium and form chalky white deposits. This is saponification, the same chemistry as making soap. On a slide, the dead fat looks purple-blue from the calcium."],
html:()=>{const P=[[90,100],[180,100],[270,100],[90,190],[180,190],[270,190],[90,280],[180,280],[270,280]],dead=[0,2,4,6,8];
return `<svg viewBox="0 0 800 450">
${T(400,46,'Fat necrosis: from fat to chalk','t-h2','data-s="0"')}
<g transform="translate(50 20)">${P.map(([x,y],i)=>`<g id="fc${i}"><circle cx="${x}" cy="${y}" r="42" fill="#fbefc2" stroke="#e0c97a" stroke-width="3" class="fcb" style="transition:fill 1s"/></g>`).join('')}
<g data-s="1">${dead.map(i=>{const[x,y]=P[i];return `<g class="tb popc" style="animation-delay:${(i*.1).toFixed(1)}s">${[0,1,2,3,4,5].map(k=>{const a=k*1.05;return `<path d="M${(x+Math.cos(a)*46).toFixed(0)} ${(y+Math.sin(a)*46).toFixed(0)} l${(Math.cos(a)*10).toFixed(0)} ${(Math.sin(a)*10).toFixed(0)}" stroke="#d79a12" stroke-width="3"/>`}).join('')}</g>`}).join('')}</g>
<g data-s="2">${dead.map(i=>{const[x,y]=P[i];return `<circle class="tb popc" style="animation-delay:${(i*.12).toFixed(2)}s" cx="${x}" cy="${y}" r="40" fill="#8a93c9"/><circle class="tb popc" cx="${x-10}" cy="${y-8}" r="9" fill="#eef0fa"/><circle class="tb popc" cx="${x+12}" cy="${y+10}" r="7" fill="#eef0fa"/>`}).join('')}</g></g>
<g data-s="0" class="up">${PILL(600,110,'acute pancreatitis (lipase)','#fde8eb','#b3243a',15)}${PILL(600,156,'trauma to fat, e.g. breast','#fde8eb','#b3243a',15)}</g>
<g data-s="1" class="up">${PILL(600,220,'fat cells burst → fatty acids','#fff4d6','#7a5400',15)}</g>
<g data-s="2" class="pop tb"><rect x="440" y="262" width="320" height="120" rx="20" fill="#13284d"/>${T(600,298,'fatty acids + calcium','t-l f-white','style="font-size:18px"')}${T(600,328,'= saponification','t-l','style="font-size:20px;fill:#ffd36b"')}${T(600,358,'chalky white spots','t-s f-white','style="font-size:15px"')}</g>
</svg>`},fx:{1:'burst',2:'pop'}});

SC.push({title:'Dystrophic vs metastatic calcification',steps:[
 "Saponification is one example of dystrophic calcification: calcium settles on dead or damaged tissue, while the calcium level in the blood stays normal.",
 "Metastatic calcification is the opposite: blood calcium or phosphate is high, so calcium deposits in normal tissue throughout the body, especially the kidneys and lungs.",
 "Dystrophic examples include fat necrosis, psammoma bodies, atherosclerotic plaques and old damaged heart valves. Psammoma bodies are layered calcium spheres seen in papillary thyroid cancer, serous ovarian cancer and meningioma.",
 "Metastatic causes include hyperparathyroidism, kidney failure with high phosphate, and too much vitamin D."],
html:()=>{const R=[['Serum calcium','normal','high (or phosphate high)',0],['Where','dead or damaged tissue','normal tissue, widespread',1],['Examples','fat necrosis, psammoma bodies, plaques, old valves','hyperparathyroidism, kidney failure, vitamin D excess',2]];
const wrap=(x,y,s,w=24)=>{const ws=s.split(' '),ls=[''];ws.forEach(t=>{if((ls[ls.length-1]+' '+t).length>w)ls.push(t);else ls[ls.length-1]=(ls[ls.length-1]+' '+t).trim()});return ls.map((l,i)=>T(x,y+i*20,l,'t-s','style="font-size:15px"')).join('')};
return `<svg viewBox="0 0 800 450">
${T(400,46,'Two ways calcium settles in tissue','t-h2','data-s="0"')}
<g data-s="0"><rect x="30" y="64" width="740" height="48" rx="14" fill="#f6f8fb"/>${T(360,95,'Dystrophic','t-l f-teal','style="font-size:19px"')}</g>
<g data-s="1">${T(630,95,'Metastatic','t-l f-coral','style="font-size:19px"')}</g>
${R.map(([a,b,c,i])=>`<g data-s="${i===2?2:0}" class="up"><rect x="30" y="${122+i*76}" width="740" height="${i===2?100:66}" rx="14" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(110,160+i*76,a,'t-l','style="font-size:16px"')}${i===2?wrap(360,158+i*76,b):T(360,160+i*76,b,'t-s','style="font-size:15px"')}</g>
<g data-s="${i===2?3:1}" class="up">${i===2?wrap(630,158+i*76,c):T(630,160+i*76,c,'t-s','style="font-size:15px"')}</g>`).join('')}
<g data-s="2" class="pop tb"><g transform="translate(110 392)">${[30,22,14,7].map((r,i)=>`<circle r="${r}" fill="${i%2?'#b9c0e6':'#7d86c4'}"/>`).join('')}</g>${T(110,440,'psammoma body','t-s','style="font-size:13px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Fibrinoid necrosis',steps:[
 "The last pattern is fibrinoid necrosis, and it affects blood vessel walls.",
 "When the wall is damaged, plasma proteins, including fibrin, leak into it. On a slide the wall looks bright pink and smudgy.",
 "It's seen in malignant hypertension, where very high pressure tears the wall, in vasculitis, where an immune attack damages it, and in the placental vessels of preeclampsia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Fibrinoid necrosis: damaged vessel walls','t-h2','data-s="0"')}
<g transform="translate(250 245)"><g data-s="0"><circle r="150" fill="#f3b1c4" stroke="#d77b91" stroke-width="3"/>${Array.from({length:18},(_,i)=>{const a=i*Math.PI/9;return `<ellipse transform="translate(${(Math.cos(a)*118).toFixed(0)} ${(Math.sin(a)*118).toFixed(0)}) rotate(${(a*180/Math.PI).toFixed(0)})" rx="7" ry="16" fill="#8a5aa0" opacity=".7"/>`}).join('')}<circle r="72" fill="#fbf1f3" stroke="#e0a0aa" stroke-width="2"/>
${[[-20,-14],[12,-24],[24,10],[-6,20],[-28,12],[6,-2]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="13" fill="url(#gR)"/>`).join('')}${T(0,190,'vessel in cross-section','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1"><circle r="150" fill="#ff2f8a" opacity=".55"/><circle r="72" fill="#fbf1f3"/>${[[-20,-14],[12,-24],[24,10],[-6,20],[-28,12],[6,-2]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="13" fill="url(#gR)"/>`).join('')}${Array.from({length:16},(_,i)=>{const a=i*.39+.2,r=82+(i%3)*22;return `<circle class="tb popc" style="animation-delay:${(i*.08).toFixed(2)}s" cx="${(Math.cos(a)*r).toFixed(0)}" cy="${(Math.sin(a)*r).toFixed(0)}" r="5" fill="#ffd36b"/>`}).join('')}</g></g>
<g data-s="1" class="up">${PILL(600,110,'plasma proteins leak into the wall','#fde8eb','#b3243a',15)}${T(600,150,'bright pink, smudgy wall','t-l f-coral','style="font-size:17px"')}</g>
<g data-s="2">${['Malignant hypertension','Vasculitis','Preeclampsia'].map((t,i)=>`<g class="pop tb" style="animation-delay:${(i*.25).toFixed(2)}s"><rect x="470" y="${200+i*70}" width="260" height="54" rx="16" fill="#13284d"/>${T(600,234+i*70,t,'t-l f-white','style="font-size:18px"')}</g>`).join('')}</g>
</svg>`,fx:{1:'pop'}});

SC.push({title:'Checkpoint 1',steps:[
 "Checkpoint one. Pause and answer each question before the answer appears. First: a man with an alcohol binge has severe abdominal pain, and a scan shows chalky white spots in the fat around his pancreas. What process made them? The answer: saponification, fat necrosis with calcium, a dystrophic calcification.",
 "Second: three weeks after a stroke, the dead area of brain has become a fluid-filled cavity. Which pattern of necrosis is this? The answer: liquefactive necrosis, from microglial enzymes.",
 "Third: a patient with very high serum calcium from a parathyroid adenoma has calcium deposits in otherwise normal lungs and kidneys. Which type of calcification? The answer: metastatic, because the blood calcium is high and the tissue was healthy."],
html:()=>{const Q=[['Chalky spots in fat around an inflamed pancreas?','Saponification (fat necrosis)'],['Brain becomes a fluid-filled cavity after a stroke?','Liquefactive necrosis'],['High serum calcium, deposits in normal lungs and kidneys?','Metastatic calcification']];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint 1: pause and answer','t-h2','data-s="0"')}
${Q.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4.5s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`},fx:{0:'right',1:'right',2:'right'}});

SC.push({title:'Apoptosis: the tidy death',steps:[
 "Now the second way to die. Apoptosis is programmed, energy-dependent death of single cells. The cell takes itself apart from the inside.",
 "First it shrinks, and its cytoplasm turns more pink. The chromatin condenses and fragments: the same pyknosis and karyorrhexis you saw earlier.",
 "Then the membrane buds off small, sealed pieces called apoptotic bodies, each wrapped in membrane, so nothing leaks out.",
 "The dying cell flips a lipid called phosphatidylserine to its outer surface as an 'eat me' signal. Macrophages swallow the pieces, nothing leaks, and so there is no inflammation."],
html:()=>{const B=[[-80,-62],[70,-70],[100,20],[10,86],[-96,34],[0,-4]];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Apoptosis: quiet, tidy, no inflammation','t-h2','data-s="0"')}
<g id="ap0" style="transition:opacity .6s">${RC(230,220,90,'normal','#f8d3d7','#e17985')}</g>
<g data-s="1" id="ap1" style="transition:opacity .6s"><g class="pop tb">${RC(230,220,56,'pyk','#ef8fb0','#c94a74')}</g></g>
<g data-s="2" id="ap2" style="transition:transform 1.4s ease-in,opacity 1.4s ease-in;transform-origin:230px 220px">${B.map(([a,b],i)=>`<g class="tb popc" style="animation-delay:${(i*.15).toFixed(2)}s">${RC(230+a,220+b,24,i%2?'rhex':'none','#ef8fb0','#c94a74')}</g>`).join('')}
<g data-s="3">${B.map(([a,b],i)=>`<text x="${230+a}" y="${220+b-30}" text-anchor="middle" style="font:800 12px system-ui;fill:#1f6b3c">eat me</text>`).join('')}</g></g>
<g data-s="0">${T(230,370,'one cell dies, on purpose','t-s','style="font-size:16px;font-weight:700"')}</g>
<g data-s="1" class="up">${PILL(600,110,'shrinks · deeper pink','#fde8eb','#b3243a',15)}${PILL(600,152,'dark, fragmented nucleus','#fde8eb','#b3243a',15)}</g>
<g data-s="2" class="up">${PILL(600,206,'apoptotic bodies, each sealed','#fff4d6','#7a5400',15)}</g>
<g data-s="3"><g id="mac" style="transition:transform 1.6s ease-in-out">${MAC(640,300,.95,'<text x="10" y="44" text-anchor="middle" style="font:700 15px system-ui;fill:#1f4a8a">macrophage</text>')}</g>
<rect x="40" y="392" width="380" height="44" rx="16" fill="#e3f5ea"/>${T(230,420,'eaten whole → no inflammation','t-l f-teal','style="font-size:17px"')}</g>
</svg>`},
on:{1:()=>{$s('#ap0').style.opacity=0},2:()=>{$s('#ap0').style.opacity=0;$s('#ap1').style.opacity=0},
 3:()=>{$s('#ap0').style.opacity=0;$s('#ap1').style.opacity=0;const m=$s('#mac'),g=$s('#ap2');if(instantFlag){m.style.transition='none';g.style.transition='none'}
  later(()=>{m.style.transform='translate(-250px,-60px)'},instantFlag?0:2200);later(()=>{g.style.transform='scale(.25) translate(260px,40px)';g.style.opacity=0},instantFlag?0:3200)}},fx:{1:'pop',2:'pop'}});

SC.push({title:'Where apoptosis happens',steps:[
 "Apoptosis is often normal. Each month, endometrial cells die by apoptosis as hormone levels fall, and the lining sheds.",
 "In the embryo, apoptosis removes the webs between the fingers and toes. When it fails, the digits stay joined: syndactyly.",
 "In the thymus, apoptosis deletes T cells that react too strongly to the body's own proteins. That's negative selection.",
 "It's also how the body removes damaged or infected cells: cells with DNA damage they can't repair, virus-infected cells killed by CD8 T cells, and old cells that have done their job."],
html:()=>{const C=[['Endometrium','sheds each menstrual cycle','#fde8eb','#b3243a'],['Embryo','removes webs between fingers','#fff4d6','#7a5400'],['Thymus','deletes self-reactive T cells','#e3ecf9','#1f4a8a'],['Damage + infection','DNA damage · viruses · old cells','#e3f5ea','#1f6b3c']];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Where cells die on purpose','t-h2','data-s="0"')}
${C.map(([t,s,b,f],i)=>{const x=40+(i%2)*370,y=74+Math.floor(i/2)*180;return `<g data-s="${i}" class="up"><rect x="${x}" y="${y}" width="350" height="160" rx="20" fill="${b}"/>${T(x+175,y+46,t,'t-l','style="font-size:21px;fill:'+f+'"')}${T(x+175,y+78,s,'t-s','style="font-size:15px"')}
${i===1?`<g transform="translate(${x+175} ${y+118})"><path d="M-60 20 V-14 M-30 20 V-24 M0 20 V-28 M30 20 V-24 M60 20 V-12" stroke="#e8b48c" stroke-width="16" stroke-linecap="round"/><path class="slough" d="M-60 -2 H60 V14 H-60Z" fill="#f2cfae" opacity=".8"/></g>`:''}
${i===2?`<g transform="translate(${x+175} ${y+120})">${[-60,-20,20,60].map((a,k)=>RC(a,0,16,k===3?'pyk':'normal','#cfe0f6','#5a86c4',k===3?'pulse':'')).join('')}</g>`:''}
${i===0?`<g transform="translate(${x+175} ${y+118})"><rect x="-110" y="-12" width="220" height="24" rx="12" fill="#f0a0ad"/>${[-80,-40,0,40,80].map(a=>`<circle cx="${a}" cy="18" r="6" fill="#d1344b"/>`).join('')}</g>`:''}
${i===3?`<g transform="translate(${x+175} ${y+120})">${PILL(-70,0,'p53','#fff','#1f6b3c',15)}${PILL(10,0,'CD8','#fff','#1f6b3c',15)}${PILL(90,0,'aging','#fff','#1f6b3c',15)}</g>`:''}</g>`}).join('')}
</svg>`}});

SC.push({title:'Caspases: the demolition crew',steps:[
 "Apoptosis is carried out by enzymes called caspases. The starting ones are the initiator caspases: caspase 9 for the inside pathway, and caspase 8 for the outside pathway.",
 "Both switch on the executioner caspases, mainly caspase 3. These cut up the cytoskeleton and activate enzymes that chop DNA.",
 "There are three ways to switch the crew on: the intrinsic, or mitochondrial, pathway; the extrinsic, or death receptor, pathway; and direct killing by CD8 T cells and NK cells. We'll go through each."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Caspases: the demolition crew','t-h2','data-s="0"')}
<g data-s="0"><rect x="70" y="86" width="250" height="60" rx="18" fill="#e0a526"/>${T(195,123,'Initiator: caspase 9','t-l','style="font-size:18px;fill:#3a2a00"')}
<rect x="480" y="86" width="250" height="60" rx="18" fill="#e0a526"/>${T(605,123,'Initiator: caspase 8','t-l','style="font-size:18px;fill:#3a2a00"')}
${T(195,172,'inside (intrinsic)','t-s','style="font-size:15px;font-weight:700"')}${T(605,172,'outside (extrinsic)','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${ARR(195,186,370,228,'#d1344b')}${ARR(605,186,430,228,'#d1344b')}<g class="pop tb"><rect x="260" y="232" width="280" height="64" rx="20" fill="#d1344b"/>${T(400,271,'Executioner: caspase 3','t-l f-white','style="font-size:19px"')}</g>
${T(400,326,'cuts cytoskeleton · activates DNA-chopping enzymes','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2">${[['1 · Intrinsic','mitochondria'],['2 · Extrinsic','death receptors'],['3 · CD8 / NK','perforin + granzyme']].map(([a,b],i)=>`<g class="up" style="transition-delay:${(i*.25).toFixed(2)}s"><rect x="${50+i*240}" y="352" width="220" height="74" rx="16" fill="#13284d"/>${T(160+i*240,384,a,'t-l f-white','style="font-size:17px"')}${T(160+i*240,410,b,'t-s f-white','style="font-size:14px"')}</g>`).join('')}</g>
</svg>`,fx:{1:'burst'}});

SC.push({title:'Pathway 1: intrinsic (mitochondrial)',steps:[
 "In the intrinsic pathway, the signal comes from inside the cell. Proteins called BCL-2 guard the mitochondrial membrane and keep cytochrome c locked inside.",
 "Triggers include DNA damage, sensed by p53, other cell injury, and the loss of growth signals, like hormones being withdrawn. These tip the balance toward BAX and BAK, which punch holes in the outer mitochondrial membrane.",
 "Cytochrome c leaks into the cytoplasm. It joins a protein called Apaf-1 to build the apoptosome, which switches on caspase 9, then caspase 3.",
 "If BCL-2 is overproduced, cells refuse to die. That's the key mechanism of follicular lymphoma, with the t(14;18) translocation that puts BCL-2 next to the antibody heavy-chain gene. A MedPath addition: the drug venetoclax blocks BCL-2 and is used in some leukemias."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Intrinsic pathway: mitochondria release the signal','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(260 190)"><ellipse rx="190" ry="88" fill="#f29a7a" stroke="#c9603f" stroke-width="4"/><path d="M-150 0 C-130 -50 -110 50 -90 0 C-70 -50 -50 50 -30 0 C-10 -50 10 50 30 0 C50 -50 70 50 90 0 C110 -50 130 50 150 0" fill="none" stroke="#c9603f" stroke-width="3"/>
${[[-120,-72],[-20,-88],[80,-78],[-160,30],[-70,82]].map(([a,b])=>`<g transform="translate(${a} ${b})"><rect x="-30" y="-14" width="60" height="28" rx="8" fill="#2f9e60"/><text y="6" text-anchor="middle" style="font:800 13px system-ui;fill:#fff">BCL-2</text></g>`).join('')}
${[[-40,-20],[0,24],[40,-14],[-90,18]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="8" fill="#ffd36b" stroke="#c98a12" stroke-width="2"/>`).join('')}</g>${T(260,306,'cytochrome c locked inside','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${PILL(620,88,'DNA damage (p53)','#fde8eb','#b3243a',15)}${PILL(620,130,'cell injury','#fde8eb','#b3243a',15)}${PILL(620,172,'no growth signals','#fde8eb','#b3243a',15)}${ARR(530,150,470,170,'#d1344b')}
${[[150,-40],[176,20],[120,64]].map(([a,b],i)=>`<g transform="translate(${260+a} ${190+b})"><g class="tb popc" style="animation-delay:${(.6+i*.2).toFixed(1)}s"><rect x="-34" y="-14" width="68" height="28" rx="8" fill="#d1344b"/><text y="6" text-anchor="middle" style="font:800 12px system-ui;fill:#fff">BAX/BAK</text></g></g>`).join('')}</g>
<g data-s="2">${[0,1,2,3,4,5].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.18).toFixed(2)}s" cx="${490+(i%3)*40}" cy="${236+Math.floor(i/3)*30}" r="8" fill="#ffd36b" stroke="#c98a12" stroke-width="2"/>`).join('')}${T(560,214,'cytochrome c leaks out','t-s','style="font-size:14px;font-weight:700"')}
<rect x="440" y="300" width="340" height="50" rx="16" fill="#e0a526"/>${T(610,332,'Apaf-1 apoptosome → casp 9 → casp 3','t-l','style="font-size:16px;fill:#3a2a00"')}</g>
<g data-s="3" class="pop tb"><rect x="40" y="366" width="740" height="66" rx="18" fill="#d1344b"/>${T(410,394,'Too much BCL-2: cells refuse to die → follicular lymphoma, t(14;18)','t-l f-white','style="font-size:17px"')}${T(410,420,'MedPath addition: venetoclax blocks BCL-2','t-s f-white','style="font-size:14px"')}</g>
</svg>`,fx:{1:'lock',2:'burst'}});

SC.push({title:'Pathway 2: extrinsic (death receptor)',steps:[
 "In the extrinsic pathway, the signal comes from outside. An immune cell carries Fas ligand on its surface. It binds the Fas receptor, also called CD95, on the target cell.",
 "The receptor's inner tail recruits an adaptor called FADD, which switches on caspase 8, and the cell dies.",
 "TNF binding the TNF receptor can trigger the same kind of signal. Fas is how self-reactive T cells are removed in the thymus.",
 "If Fas or Fas ligand is defective, self-reactive lymphocytes survive and pile up. The result is autoimmune lymphoproliferative syndrome, or ALPS: huge lymph nodes, a big spleen and autoimmune disease in a child."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Extrinsic pathway: a death signal from outside','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(140 200)"><circle r="78" fill="#a7c4ec" stroke="#5a86c4" stroke-width="3"/><circle r="40" fill="#3d5aa8"/></g>${T(140,306,'T cell / immune cell','t-s','style="font-size:15px;font-weight:700"')}
<g transform="translate(540 200)"><path d="M-130 -10 C-130 -110 -20 -140 60 -120 C150 -96 170 10 140 80 C110 150 0 160 -60 130 C-120 100 -130 50 -130 -10Z" fill="#f8c3d0" stroke="#d77b91" stroke-width="3"/></g>${T(560,360,'target cell','t-s','style="font-size:15px;font-weight:700"')}
<g class="mv" id="fasl"><circle cx="232" cy="200" r="14" fill="#e0a526"/>${T(232,176,'FasL','t-s','style="font-size:14px;font-weight:700"')}</g>
<rect x="404" y="186" width="18" height="28" rx="5" fill="#2f9e60"/>${T(413,240,'Fas (CD95)','t-s f-teal','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up"><rect x="438" y="184" width="70" height="32" rx="10" fill="#13284d"/>${T(473,206,'FADD','t-s f-white','style="font-size:14px;font-weight:700"')}${ARR(510,200,548,200,'#d1344b')}<rect x="552" y="182" width="110" height="36" rx="12" fill="#e0a526"/>${T(607,206,'caspase 8','t-l','style="font-size:15px;fill:#3a2a00"')}</g>
<g data-s="2" class="up">${PILL(150,390,'also: TNF → TNF receptor','#e3ecf9','#1f4a8a',15)}${PILL(150,430,'thymus: negative selection','#e3ecf9','#1f4a8a',15)}</g>
<g data-s="3" class="pop tb"><rect x="380" y="376" width="400" height="62" rx="18" fill="#d1344b"/>${T(580,402,'Fas defect → ALPS','t-l f-white','style="font-size:19px"')}${T(580,426,'big nodes + spleen, autoimmunity','t-s f-white','style="font-size:14px"')}</g>
</svg>`,on:{0:()=>{const g=$s('#fasl');g.style.transition=instantFlag?'none':'transform 1.6s ease-in-out';later(()=>{g.style.transform='translateX(158px)'},instantFlag?0:500)},1:()=>{$s('#fasl').style.transform='translateX(158px)'},2:()=>{$s('#fasl').style.transform='translateX(158px)'},3:()=>{$s('#fasl').style.transform='translateX(158px)'}},fx:{1:'lock'}});

SC.push({title:'Pathway 3: CD8 T cells and NK cells',steps:[
 "The third way is direct killing. CD8 T cells recognize foreign antigen, such as viral protein, shown on MHC class I. Natural killer cells attack cells that have lost MHC class I.",
 "The killer cell releases perforin, which makes a pore in the target cell's membrane.",
 "Granzyme B passes through the pore and switches on the caspases directly, and the infected cell dies by apoptosis, without inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'CD8 T cells and NK cells kill directly','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(150 220)"><circle r="82" fill="#a7c4ec" stroke="#5a86c4" stroke-width="3"/><circle r="44" fill="#3d5aa8"/></g>${T(150,330,'CD8 T cell or NK cell','t-s','style="font-size:15px;font-weight:700"')}
<g transform="translate(560 220)"><circle r="128" fill="#f8c3d0" stroke="#d77b91" stroke-width="3"/>${[[-30,-40],[40,-20],[0,40],[50,50]].map(([a,b])=>`<path transform="translate(${a} ${b})" d="M-10 0 l10 -10 l10 10 l-10 10z" fill="#9b5fc0"/>`).join('')}</g>${T(560,380,'virus-infected cell','t-s','style="font-size:15px;font-weight:700"')}
<rect x="418" y="200" width="22" height="40" rx="6" fill="#2f9e60"/>${T(380,180,'MHC I + viral antigen','t-s f-teal','style="font-size:13px;font-weight:700"')}</g>
<g data-s="1">${[0,1,2,3].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s" cx="${250+i*40}" cy="260" r="7" fill="#d1344b"/>`).join('')}<circle class="tb popc" style="animation-delay:.9s" cx="434" cy="262" r="12" fill="#13284d"/>${T(330,292,'perforin → pore','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2"><g class="tb popc"><rect x="480" y="240" width="170" height="40" rx="12" fill="#d1344b"/>${T(565,266,'granzyme B → caspases','t-s f-white','style="font-size:14px;font-weight:700"')}</g>
<rect x="110" y="390" width="580" height="44" rx="16" fill="#13284d"/>${T(400,418,'infected cell dies by apoptosis, no inflammation','t-l f-white','style="font-size:16px"')}</g>
</svg>`,fx:{1:'pop',2:'burst'}});

SC.push({title:'Checkpoint 2',steps:[
 "Checkpoint two. Pause and answer. First: a lymph node biopsy shows follicular lymphoma. Which protein is overexpressed, and why does it matter? The answer: BCL-2, from t(14;18). It keeps cytochrome c inside the mitochondria, so the cells can't die by apoptosis.",
 "Second: a child has huge lymph nodes, a big spleen and autoimmune disease, caused by a Fas defect. What is the diagnosis? The answer: autoimmune lymphoproliferative syndrome, or ALPS.",
 "Third: which molecule does a CD8 T cell use to switch on the target cell's caspases? The answer: granzyme B, which enters through the pore made by perforin."],
html:()=>{const Q=[['Follicular lymphoma: which protein is too high?','BCL-2, t(14;18): cells can\'t die'],['Child, huge nodes + autoimmunity, Fas defect?','ALPS'],['CD8 T cell: what switches on the caspases?','Granzyme B (through perforin pores)']];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint 2: pause and answer','t-h2','data-s="0"')}
${Q.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4.5s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`},fx:{0:'right',1:'right',2:'right'}});

SC.push({title:'Summary: necrosis at a glance',steps:[
 "Let's put the six patterns of necrosis side by side. Coagulative: ischemia anywhere except the brain, with ghost cells and a pale wedge. Liquefactive: brain infarct, abscess and pancreatitis, digested by enzymes into liquid.",
 "Gangrenous: a limb or the bowel, dry, or wet if infected. Caseous: tuberculosis and fungi, with a cheesy center in a granuloma. Fat: pancreatitis and breast trauma, with saponification.",
 "Fibrinoid: vessel walls in malignant hypertension, vasculitis and preeclampsia. And remember the one rule that ties it together: necrosis means groups of cells and inflammation; apoptosis means single cells, caspases and no inflammation."],
html:()=>{const R=[['Coagulative','ischemia, all but brain','ghost cells, pale wedge',0],['Liquefactive','brain, abscess, pancreas','enzymes → liquid',0],['Gangrenous','limb, bowel','dry; wet if infected',1],['Caseous','TB, fungi','cheesy granuloma center',1],['Fat','pancreatitis, breast trauma','saponification, chalky',1],['Fibrinoid','malignant HTN, vasculitis, preeclampsia','bright pink vessel wall',2]];
return `<svg viewBox="0 0 800 450">
${T(400,50,'Necrosis at a glance','t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="38" rx="12" fill="#13284d"/>${T(110,85,'Type','t-l f-white','style="font-size:15px"')}${T(370,85,'Where','t-l f-white','style="font-size:15px"')}${T(640,85,'Clue','t-l f-white','style="font-size:15px"')}</g>
${R.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up" style="transition-delay:${((i%3)*.2).toFixed(1)}s"><rect x="20" y="${106+i*46}" width="760" height="40" rx="12" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(110,132+i*46,a,'t-l f-coral','style="font-size:15px"')}${T(370,132+i*46,b,'t-s','style="font-size:14px"')}${T(640,132+i*46,c,'t-s','style="font-size:14px"')}</g>`).join('')}
<g data-s="2" class="pop tb"><rect x="20" y="390" width="370" height="50" rx="16" fill="#fde8eb"/>${T(205,421,'Necrosis: groups · inflammation','t-l f-coral','style="font-size:16px"')}
<rect x="410" y="390" width="370" height="50" rx="16" fill="#e3f5ea"/>${T(595,421,'Apoptosis: single · caspases · quiet','t-l f-teal','style="font-size:16px"')}</g>
</svg>`}});

const Q=[
 {q:"Which nuclear change comes first as a cell dies?",o:["Pyknosis","Karyorrhexis","Karyolysis"],a:0,w:"The nucleus first shrinks and darkens (pyknosis), then fragments (karyorrhexis), then fades (karyolysis): shrink, shatter, vanish."},
 {q:"A renal infarct shows tubules whose outlines are preserved but whose cells have no nuclei. Which pattern of necrosis is this?",o:["Coagulative","Liquefactive","Caseous"],a:0,w:"Coagulated proteins keep the tissue firm and its architecture visible: ghost cells. It's the pattern of ischemia everywhere except the brain."},
 {q:"Ischemic injury to which organ produces liquefactive rather than coagulative necrosis?",o:["Brain","Heart","Kidney"],a:0,w:"Microglial enzymes digest dead brain tissue, which later leaves a fluid-filled cyst."},
 {q:"Which site most typically shows a red (hemorrhagic) infarct?",o:["Lung","Spleen","Heart"],a:0,w:"Red infarcts need blood returning plus loose tissue: the lung has a dual blood supply. Heart, kidney and spleen give pale infarcts."},
 {q:"A caseating granuloma in the lung is most suggestive of:",o:["Tuberculosis","Sarcoidosis","Acute bacterial pneumonia"],a:0,w:"Caseous necrosis forms in granulomas of TB and systemic fungi. Sarcoid granulomas are non-caseating; bacterial pneumonia causes abscesses."},
 {q:"Chalky white deposits after acute pancreatitis are best described as:",o:["Dystrophic calcification from saponification","Metastatic calcification from high calcium","Fibrinoid necrosis"],a:0,w:"Freed fatty acids bind calcium in dead fat. Blood calcium is normal, so this is dystrophic calcification."},
 {q:"Psammoma bodies are a feature of which tumor?",o:["Papillary thyroid carcinoma","Follicular lymphoma","Squamous cell carcinoma of the lung"],a:0,w:"Psammoma bodies are layered dystrophic calcifications seen in papillary thyroid carcinoma, serous ovarian carcinoma and meningioma."},
 {q:"Fibrinoid necrosis of arterioles is characteristic of:",o:["Malignant hypertension","Chronic stable angina","Iron deficiency anemia"],a:0,w:"Very high pressure damages the vessel wall, plasma proteins including fibrin leak in, and the wall looks bright pink. Vasculitis and preeclampsia do the same."},
 {q:"Which feature distinguishes apoptosis from necrosis?",o:["It needs ATP and causes no inflammation","It affects large groups of cells","The cell swells and bursts"],a:0,w:"Apoptosis is an energy-dependent program of single cells that are eaten whole, so nothing leaks and there's no inflammation."},
 {q:"Release of cytochrome c from mitochondria leads directly to activation of:",o:["Caspase 9 via the Apaf-1 apoptosome","Caspase 8 via FADD","Perforin"],a:0,w:"Cytochrome c joins Apaf-1 to form the apoptosome, which activates caspase 9 and then caspase 3. FADD and caspase 8 belong to the Fas pathway."}];
const V=[
 {t:"A long night of drinking",s:"A 45-year-old man comes in with severe upper abdominal pain radiating to his back after a weekend of heavy drinking. His serum lipase is very high. A CT scan shows a swollen pancreas with scattered chalky white spots in the surrounding fat. His serum calcium is mildly low.",q:"What best explains the white spots?",o:["Fat necrosis with saponification","Metastatic calcification","Caseous necrosis","Coagulative necrosis of the pancreas","Psammoma bodies"],a:0,w:["Leaked lipase digests peripancreatic fat; the freed fatty acids bind calcium (saponification), a dystrophic calcification. Calcium used up this way can lower the serum level.","Metastatic calcification needs high blood calcium or phosphate and occurs in normal tissue; his calcium is low.","Caseous necrosis is the cheesy center of TB or fungal granulomas.","The pancreas itself undergoes liquefactive, not coagulative, necrosis in pancreatitis.","Psammoma bodies are layered calcifications in certain tumors, such as papillary thyroid carcinoma."]},
 {t:"Weeks after a stroke",s:"A 72-year-old woman had a left middle cerebral artery stroke six weeks ago. Follow-up MRI shows a fluid-filled cavity where the infarcted brain tissue was.",q:"Which process produced the cavity?",o:["Liquefactive necrosis by microglial enzymes","Coagulative necrosis with ghost cells","Gangrenous necrosis","Fibrinoid necrosis of the vessel wall","Apoptosis without inflammation"],a:0,w:["The brain is the exception to coagulative necrosis: enzymes from microglia digest the dead tissue, leaving a fluid-filled cyst.","Coagulative necrosis is the pattern of ischemia in every organ except the brain.","Gangrene affects a limb or bowel.","Fibrinoid necrosis affects vessel walls, not brain tissue itself.","An infarct kills large groups of cells by necrosis, not single cells by apoptosis."]},
 {t:"A painless neck node",s:"A 58-year-old man has had slowly enlarging, painless lymph nodes in his neck and groin for two years. A biopsy shows crowded, back-to-back follicles. Genetic testing finds a t(14;18) translocation.",q:"What is the mechanism of this tumor?",o:["Overexpression of BCL-2 blocks apoptosis","Loss of Fas prevents removal of lymphocytes","Overexpression of p53 drives proliferation","Perforin deficiency","Excess caspase 3 activity"],a:0,w:["t(14;18) places BCL-2 next to the immunoglobulin heavy-chain gene. Excess BCL-2 keeps cytochrome c inside the mitochondria, so the cells refuse to die: follicular lymphoma.","Fas defects cause ALPS in children, with autoimmunity, not this translocation.","p53 promotes apoptosis after DNA damage; it's lost, not overexpressed, in many cancers.","Perforin deficiency causes immune problems, not follicular lymphoma.","More caspase 3 would mean more apoptosis, the opposite of this tumor."]},
 {t:"A boy with big nodes",s:"A 6-year-old boy has had large lymph nodes and a big spleen for a year, with repeated episodes of autoimmune hemolytic anemia and low platelets. Blood tests show many unusual T cells, and testing finds a FAS gene mutation.",q:"What is the most likely diagnosis?",o:["Autoimmune lymphoproliferative syndrome (ALPS)","Follicular lymphoma","DiGeorge syndrome","Infectious mononucleosis","Severe combined immunodeficiency"],a:0,w:["Fas–Fas ligand (the extrinsic pathway) removes self-reactive lymphocytes. Without it they pile up in nodes and spleen and attack the body's own cells.","Follicular lymphoma is an adult B-cell tumor driven by BCL-2 and t(14;18).","DiGeorge is thymic and parathyroid absence from a 22q11 deletion, with too few T cells, not too many.","Mono is a short viral illness, not a year-long problem with a FAS mutation.","SCID causes severe infections from too few lymphocytes, not lymphocyte buildup."]}];
ANIM.lesson({slug:"cell-death",audio:1,les:["p-injury","p-apop"],title:"Cell death: necrosis and apoptosis",crumb:"Pathology · Cell injury, adaptation and death",
 lede:"Where injury becomes permanent: how to spot a dead cell, the six patterns of necrosis, dystrophic and metastatic calcification, and the three pathways of apoptosis.",
 recap:`<table class="tbl"><thead><tr><th>Necrosis</th><th>Where</th><th>Clue</th></tr></thead><tbody>
<tr><td>Coagulative</td><td>Ischemia anywhere except brain</td><td>Ghost cells; pale wedge infarct</td></tr>
<tr><td>Liquefactive</td><td>Brain infarct, abscess, pancreatitis</td><td>Enzymes digest tissue to liquid</td></tr>
<tr><td>Gangrenous</td><td>Limb, bowel (diabetes, PAD)</td><td>Dry = coagulative; wet = + infection</td></tr>
<tr><td>Caseous</td><td>TB, systemic fungi</td><td>Cheese-like center of granuloma</td></tr>
<tr><td>Fat</td><td>Pancreatitis, breast trauma</td><td>Saponification, chalky white</td></tr>
<tr><td>Fibrinoid</td><td>Malignant HTN, vasculitis, preeclampsia</td><td>Bright pink vessel wall</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Dead nucleus:</b> pyknosis → karyorrhexis → karyolysis (shrink, shatter, vanish).</div>
<div class="pearl"><b>Infarcts:</b> pale in solid organs (heart, kidney, spleen); red in loose tissue with returning blood (lung, bowel, torsion, reperfusion).</div>
<div class="pearl"><b>Calcification:</b> dystrophic = normal serum Ca, dead tissue (fat necrosis, psammoma bodies, plaques, valves); metastatic = high Ca or phosphate, normal tissue (hyperparathyroidism, kidney failure, vitamin D).</div>
<div class="pearl"><b>Apoptosis:</b> single cells, ATP-dependent, shrinks, apoptotic bodies, phosphatidylserine "eat me", no inflammation. Normal in endometrium, embryo (syndactyly if it fails), thymus.</div>
<div class="pearl"><b>Intrinsic:</b> BCL-2 guards mitochondria; BAX/BAK → cytochrome c → Apaf-1 → caspase 9 → 3. Excess BCL-2 = follicular lymphoma, t(14;18).</div>
<div class="pearl"><b>Extrinsic:</b> FasL–Fas (CD95) → FADD → caspase 8; TNF too. Fas defect = ALPS. <b>CD8/NK:</b> perforin pore + granzyme B.</div></div>`,quiz:Q,cases:V});
