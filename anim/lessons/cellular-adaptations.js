/* Animated lesson: Cellular adaptations (MedPath Pathology, unit 1). Original content. */
const CELL=(x,y,w,h,fill='#f6e3e8',st='#d6a9b6',nr=9,nf='#7a4a6e',cls='',extra='')=>`<g transform="translate(${x} ${y})"><g class="tb ${cls}" ${extra}><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${Math.min(w,h)*.28}" fill="${fill}" stroke="${st}" stroke-width="2"/><circle r="${nr}" fill="${nf}"/></g></g>`;
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};

SC.push({title:'Cells under stress',steps:[
 "Every organ is matched to the work it normally does. Change that workload, and its cells respond along a spectrum.",
 "Mild or gradual change: the cells adapt. Too much stress for too long: they're injured, at first reversibly, then irreversibly, and finally they die.",
 "Cells adapt in four ways: they get bigger (hypertrophy), more numerous (hyperplasia), smaller (atrophy), or switch to a different cell type (metaplasia)."],
html:()=>{const st=[['Normal','#e3ecf9','#1f4a8a'],['Adaptation','#e3f5ea','#1f6b3c'],['Reversible injury','#fff1c2','#7a5400'],['Irreversible injury','#fde2cf','#a2521b'],['Cell death','#fde8eb','#b3243a']];
const xs=[85,240,400,565,720];
return `<svg viewBox="0 0 800 450">
${T(400,52,'How cells respond to stress','t-h2','data-s="0"')}
<g data-s="0">${st.map(([t,b,f],i)=>`${i?ARR(xs[i-1]+62,150,xs[i]-62,150):''}<rect x="${xs[i]-66}" y="${122}" width="132" height="56" rx="14" fill="${b}"/>${t.length>12?`<text x="${xs[i]}" y="145" text-anchor="middle" style="font:700 16px system-ui;fill:${f}">${t.split(' ')[0]}</text><text x="${xs[i]}" y="166" text-anchor="middle" style="font:700 16px system-ui;fill:${f}">${t.split(' ')[1]}</text>`:`<text x="${xs[i]}" y="156" text-anchor="middle" style="font:700 17px system-ui;fill:${f}">${t}</text>`}`).join('')}</g>
<g data-s="1"><path class="draw" data-s="1" pathLength="1" d="M30 208 H770" stroke="#d1344b" stroke-width="4" fill="none" marker-end="url(#ah)"/>${T(400,236,'more stress, for longer →','t-s f-coral','style="font-size:17px;font-weight:700"')}
<rect x="172" y="114" width="136" height="72" rx="18" fill="none" stroke="#1f8a4c" stroke-width="4"/>${T(240,104,'this lesson','t-s f-teal','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2">${[['Bigger','hypertrophy',110],['More','hyperplasia',300],['Smaller','atrophy',500],['Different','metaplasia',690]].map(([a,b,x],i)=>`<g class="up" data-s="2" style="transition-delay:${(i*.3).toFixed(1)}s"><rect x="${x-84}" y="270" width="168" height="150" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>
${i===0?CELL(x,330,56,44):i===1?CELL(x-20,330,30,30,undefined,undefined,6)+CELL(x+20,330,30,30,undefined,undefined,6):i===2?CELL(x,330,26,22,undefined,undefined,5):CELL(x-18,330,26,46,'#e3ecf9','#8fa9cf',6,'#1f4a8a')+`<path d="M${x+2} 330 h14" stroke="#a9b3c4" stroke-width="3" marker-end="url(#ah)"/>`+`<rect x="${x+20}" y="320" width="44" height="20" rx="6" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2"/>`}
${T(x,384,a,'t-l','style="font-size:20px"')}${T(x,408,b,'t-s','style="font-size:16px"')}</g>`).join('')}</g>
</svg>`}});

SC.push({title:'Bigger or more?',steps:[
 "When an organ must do more work, it can grow in two ways: make each cell bigger, or make more cells. Think of a team that must move more boxes: train each worker to lift more, or hire more workers.",
 "Hypertrophy is bigger cells, built by switching on genes for structural proteins and adding organelles such as mitochondria. Hyperplasia is more cells, made by dividing cells or stem cells.",
 "Most tissues do both at once. The pregnant uterus grows through hypertrophy and hyperplasia of its smooth muscle."],
html:()=>{const mito=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="4" fill="#e08a3c"/>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'More work: bigger cells or more cells?','t-h2','data-s="0"')}
<g data-s="0"><rect x="30" y="80" width="360" height="270" rx="20" fill="#e3f5ea"/>${T(210,114,'Hypertrophy','t-l f-teal')}${T(210,140,'each cell gets bigger','t-s','style="font-size:17px"')}
<rect x="410" y="80" width="360" height="270" rx="20" fill="#e3ecf9"/>${T(590,114,'Hyperplasia','t-l','style="font-size:23px;fill:#1f4a8a"')}${T(590,140,'more cells','t-s','style="font-size:17px"')}
${[0,1,2].map(i=>`<g transform="translate(${110+i*100} 240)"><g class="tb hyx" id="hy${i}" style="transition:transform 2.4s ease"><rect x="-26" y="-40" width="52" height="80" rx="14" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2"/><circle r="9" fill="#7a4a6e"/><g class="mitos" style="opacity:0;transition:opacity 1.5s 1s">${mito(-12,-24)}${mito(12,22)}${mito(10,-20)}</g></g></g>`).join('')}
${[0,1,2].map(i=>CELL(500+i*90,240,52,80)).join('')}</g>
<g data-s="1">
${[0,1,2].map(i=>`<g transform="translate(${455+i*90} 240)"><g class="tb popc" style="animation-delay:${(.3+i*.25).toFixed(2)}s"><rect x="-22" y="-36" width="44" height="72" rx="12" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2"/><circle r="8" fill="#7a4a6e"/></g></g>`).join('')}
${T(210,330,'genes → proteins + organelles','t-s','style="font-size:16px;font-weight:700"')}${T(590,330,'new cells from dividing cells','t-s','style="font-size:16px;font-weight:700"')}</g>
<g data-s="2" class="pop tb"><rect x="110" y="372" width="580" height="56" rx="28" fill="#13284d"/>${T(400,407,'Usually both: the pregnant uterus','t-l f-white','style="font-size:20px"')}</g>
</svg>`},
on:{1:()=>{[0,1,2].forEach(i=>{const c=$s('#hy'+i);c.style.transform='scale(1.45,1.25)';c.querySelector('.mitos').style.opacity=1})}},fx:{1:'pop'}});

SC.push({title:'Who can divide?',steps:[
 "Whether hyperplasia is possible depends on whether the cells can divide. Labile cells divide all the time: skin, the gut lining, bone marrow.",
 "Stable cells usually rest but can re-enter the cell cycle when needed, like liver cells after part of the liver is removed. Permanent cells (heart muscle, skeletal muscle and neurons) can't divide.",
 "So the heart and skeletal muscle can grow only by hypertrophy. That's a favorite exam point."],
html:()=>{const col=(x,t,c,b,ico,l1,l2,s)=>`<g data-s="${s}" class="up"><rect x="${x-118}" y="80" width="236" height="250" rx="20" fill="${b}"/>${T(x,116,t,'t-l','style="font-size:22px;fill:'+c+'"')}${ico}${T(x,270,l1,'t-s','style="font-size:16px"')}${T(x,294,l2,'t-s','style="font-size:16px"')}</g>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'Who can divide?','t-h2','data-s="0"')}
${col(140,'Labile','#1f6b3c','#e3f5ea',`${CELL(140,190,60,60,'#e3f5ea','#7fbf96',10,'#1f6b3c')}<path d="M95 150 a62 62 0 1 1 -6 74" fill="none" stroke="#1f8a4c" stroke-width="4" marker-end="url(#ah)"/>`,'always dividing','skin · gut · marrow',0)}
${col(400,'Stable','#7a5400','#fff4d6',`${CELL(400,190,60,60,'#fff4d6','#d9b45a',10,'#7a5400')}<rect x="388" y="232" width="8" height="24" rx="2" fill="#7a5400"/><rect x="404" y="232" width="8" height="24" rx="2" fill="#7a5400"/>`,'resting, can restart','liver · kidney tubules',1)}
${col(660,'Permanent','#b3243a','#fde8eb',`${CELL(660,190,60,60,'#fde8eb','#e0a0aa',10,'#b3243a')}<path d="M620 150 l80 80 M700 150 l-80 80" stroke="#d1344b" stroke-width="5" stroke-linecap="round" opacity=".8"/>`,'cannot divide','heart · skeletal muscle · neurons',1)}
<g data-s="2" class="pop tb"><rect x="90" y="356" width="620" height="60" rx="30" fill="#d1344b"/>${T(400,393,'Permanent cells adapt by hypertrophy only','t-l f-white','style="font-size:21px"')}</g>
</svg>`}});

SC.push({title:'Hypertrophy: the heart',steps:[
 "The left ventricle normally pumps against systemic blood pressure, and its wall is sized for that load.",
 "Add a chronic pressure load, from hypertension or aortic stenosis, and the wall thickens to cope. The right ventricle, under no extra load, stays normal.",
 "Because cardiac myocytes are permanent cells, the thickening comes from bigger myocytes, not more of them. Weight training enlarges skeletal muscle the same way."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Hypertrophy under pressure','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(230 240)">
<path d="M-40 -100 C-170 -110 -190 60 -60 90" fill="none" stroke="#c97e7e" stroke-width="18" stroke-linecap="round"/>
<circle id="lv" r="72" fill="#fbeeee" stroke="#b84a4a" style="stroke-width:20px;transition:stroke-width 2.4s ease,r 2.4s ease"/></g>
${T(230,382,'cross-section','t-s','style="font-size:16px"')}${T(310,160,'LV','t-l','style="font-size:20px"')}${T(70,150,'RV','t-l','style="font-size:20px"')}</g>
<g data-s="1"><path d="M470 240 H340" stroke="#d1344b" stroke-width="6" marker-end="url(#ah)"/>${T(560,214,'chronic pressure load','t-l f-coral','style="font-size:19px"')}
${T(560,244,'hypertension','t-s','style="font-size:17px"')}${T(560,268,'aortic stenosis','t-s','style="font-size:17px"')}</g>
<g data-s="2" class="up"><rect x="430" y="300" width="340" height="130" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>
${T(600,328,'Each myocyte gets thicker','t-l','style="font-size:18px"')}
<rect x="460" y="350" width="120" height="16" rx="8" fill="#e8a0a0"/>${T(520,392,'normal','t-s','style="font-size:15px"')}
<rect x="610" y="342" width="130" height="32" rx="14" fill="#c96262"/>${T(675,392,'hypertrophied','t-s','style="font-size:15px"')}
${T(600,420,'same number of cells','t-s f-teal','style="font-size:15px;font-weight:700"')}</g>
</svg>`,
on:{1:()=>{const l=$s('#lv');l.style.strokeWidth='42px';l.setAttribute('r',64)}}});

SC.push({title:'Hyperplasia: helpful or harmful',steps:[
 "Physiologic hyperplasia is the body responding to a normal need: breast tissue at puberty, or the liver regrowing after part of it is removed. It doesn't raise cancer risk.",
 "Pathologic hyperplasia comes from abnormal stimulation and can progress to dysplasia and cancer. Classic case: estrogen without progesterone drives endometrial hyperplasia, which can become endometrial carcinoma.",
 "The big exception is benign prostatic hyperplasia: it's pathologic, but it doesn't increase the risk of prostate cancer."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Hyperplasia: helpful or harmful?','t-h2','data-s="0"')}
<g data-s="0"><rect x="30" y="76" width="740" height="104" rx="18" fill="#e3f5ea"/>${T(150,112,'Physiologic','t-l f-teal','style="font-size:21px"')}${T(150,140,'no cancer risk','t-s','style="font-size:16px"')}
${node(400,128,'Breast at puberty','#fff','#1f6b3c')}${node(635,128,'Liver regrowth','#fff','#1f6b3c')}</g>
<g data-s="1"><rect x="30" y="196" width="740" height="130" rx="18" fill="#fde8eb"/>${T(150,232,'Pathologic','t-l f-coral','style="font-size:21px"')}${T(150,260,'can lead to cancer','t-s','style="font-size:16px"')}
${node(330,232,'Excess estrogen')}${ARR(410,232,440,232)}${node(560,232,'Endometrial hyperplasia')}
${ARR(560,256,560,276,'#a9b3c4')}${node(470,298,'Dysplasia')}${ARR(530,298,560,298)}${node(670,298,'Carcinoma','#fff','#b3243a')}</g>
<g data-s="2" class="pop tb"><rect x="120" y="346" width="560" height="84" rx="20" fill="#13284d"/>${T(400,380,'Exception: benign prostatic hyperplasia','t-l f-white','style="font-size:20px"')}${T(400,410,'pathologic, but no added cancer risk','t-s f-white','style="font-size:17px"')}</g>
</svg>`});

SC.push({title:'Atrophy: shrinking to fit',steps:[
 "Atrophy is shrinkage when demand falls: disuse (a limb in a cast), loss of nerve supply, less blood flow, poor nutrition, loss of hormone signals (as after menopause), or chronic pressure.",
 "To lose cells, the tissue removes them by apoptosis. To shrink cells, structural proteins are tagged with ubiquitin and shredded by the proteasome.",
 "Unneeded organelles are wrapped in autophagic vacuoles, which fuse with lysosomes and are digested. Undigested residue can persist as brown lipofuscin pigment."],
html:()=>{const causes=['Disuse','Lost nerve','Less blood','Poor nutrition','Lost hormones','Pressure'];
let ub='';for(let i=0;i<4;i++)ub+=`<circle cx="${0}" cy="${-14-i*12}" r="6" fill="#e0a526" class="tb popc" style="animation-delay:${(.3+i*.2).toFixed(1)}s"/>`;
return `<svg viewBox="0 0 800 450">
${T(400,46,'Atrophy: shrinking to fit','t-h2','data-s="0"')}
<g data-s="0">${causes.map((c,i)=>PILL(90+i*124,98,c,'#eef2f8','#13284d',15)).join('')}${T(400,140,'less demand → smaller organ','t-s','style="font-size:16px"')}</g>
<g data-s="1"><rect x="30" y="160" width="230" height="270" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(145,190,'Fewer cells','t-l','style="font-size:19px"')}
${CELL(105,270,58,58,'#f6e3e8','#d6a9b6',10)}${ARR(140,270,168,270)}<g transform="translate(205 270)"><circle cx="-12" cy="-10" r="12" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2"/><circle cx="12" cy="-4" r="10" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2"/><circle cx="-4" cy="14" r="11" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="2"/><circle cx="-4" cy="14" r="4" fill="#7a4a6e"/></g>
${T(145,350,'apoptosis','t-l f-coral','style="font-size:18px"')}${T(145,376,'tidy, programmed','t-s','style="font-size:15px"')}${T(145,398,'cell removal','t-s','style="font-size:15px"')}
<rect x="275" y="160" width="250" height="270" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(400,190,'Smaller cells','t-l','style="font-size:19px"')}
<g transform="translate(330 280)"><path d="M-20 0 q10 -16 20 0 t20 0 t20 0" stroke="#8a6ab0" stroke-width="5" fill="none"/>${ub}</g>
${ARR(392,280,420,280)}<g transform="translate(470 280)"><rect x="-40" y="-24" width="80" height="48" rx="12" fill="#13284d"/><text y="5" text-anchor="middle" style="font:700 12px system-ui;fill:#fff">proteasome</text></g>
${T(400,350,'ubiquitin tag →','t-l','style="font-size:17px;fill:#a2521b"')}${T(400,376,'proteins shredded','t-s','style="font-size:15px"')}</g>
<g data-s="2"><rect x="540" y="160" width="230" height="270" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(655,190,'Autophagy','t-l','style="font-size:19px"')}
<g transform="translate(600 270)"><circle r="28" fill="none" stroke="#8fa9cf" stroke-width="3" stroke-dasharray="6 4"/><ellipse rx="14" ry="8" fill="#e08a3c"/></g>${ARR(632,270,656,270)}
<g transform="translate(700 270)"><circle r="30" fill="#efe0f2" stroke="#b991c9" stroke-width="3"/>${[[-8,-6],[8,4],[-2,12],[10,-12]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="4" fill="#9a6a1c"/>`).join('')}</g>
${T(655,350,'vacuole + lysosome','t-l','style="font-size:16px;fill:#6b3a85"')}${T(655,376,'leftovers =','t-s','style="font-size:15px"')}${T(655,398,'lipofuscin (brown)','t-s','style="font-size:15px;font-weight:700;fill:#9a6a1c"')}</g>
</svg>`},fx:{1:'pop',2:'pop'}});

SC.push({title:'Metaplasia: swapping cell types',steps:[
 "Metaplasia swaps one mature cell type for another that copes better with a new stress. It usually involves surface epithelium, and it happens because stem cells are reprogrammed.",
 "In a smoker's airway, ciliated columnar cells are replaced by tough squamous cells. They resist smoke better but can't sweep away mucus and particles: a trade-off.",
 "In Barrett esophagus, acid reflux turns the squamous lining of the lower esophagus into intestinal-type columnar epithelium with goblet cells, which tolerates acid better.",
 "Metaplasia is reversible if the stress stops, but if it continues it can progress to dysplasia and cancer: Barrett esophagus to adenocarcinoma. The exception: apocrine metaplasia in fibrocystic breast change carries no added cancer risk."],
html:()=>{let col='',sq='',smoke='',bsq='',bcol='';
for(let i=0;i<7;i++){const x=58+i*44;col+=`<g><rect x="${x}" y="170" width="38" height="92" rx="9" fill="#e3ecf9" stroke="#8fa9cf" stroke-width="2"/><circle cx="${x+19}" cy="240" r="7" fill="#1f4a8a"/>${[6,14,22,30].map(d=>`<line x1="${x+d+2}" y1="170" x2="${x+d}" y2="156" stroke="#5a7fb8" stroke-width="2"/>`).join('')}</g>`}
for(let r=0;r<4;r++)for(let i=0;i<(r%2?6:7);i++){const x=58+i*44+(r%2?22:0);sq+=`<rect x="${x}" y="${182+r*21}" width="40" height="19" rx="8" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="1.5"/>`}
for(let i=0;i<9;i++)smoke+=`<circle cx="${70+((i*61)%280)}" cy="${100+((i*23)%40)}" r="${5+(i%3)*2}" fill="#9aa3b2" opacity=".65"/>`;
for(let r=0;r<4;r++)for(let i=0;i<6;i++)bsq+=`<rect x="${448+i*50+(r%2?24:0)}" y="${182+r*21}" width="46" height="19" rx="8" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="1.5"/>`;
for(let i=0;i<7;i++){const x=448+i*44;bcol+=`<g><rect x="${x}" y="170" width="38" height="92" rx="9" fill="#e9f2e3" stroke="#8dbf7a" stroke-width="2"/><circle cx="${x+19}" cy="244" r="7" fill="#3d6b2e"/>${i%2?`<ellipse cx="${x+19}" cy="198" rx="12" ry="17" fill="#fff" stroke="#8dbf7a" stroke-width="1.5"/>`:''}</g>`}
return `<svg viewBox="0 0 800 450">
${T(400,44,'Metaplasia: a better-suited cell type','t-h2','data-s="0"')}
<g data-s="0"><rect x="30" y="70" width="360" height="236" rx="18" fill="#f6f8fb"/>${T(210,96,'Airway of a smoker','t-l','style="font-size:19px"')}${smoke}
<g id="colG" style="transition:opacity 2s">${col}</g><g id="sqG" style="opacity:0;transition:opacity 2s">${sq}</g>
<line x1="50" y1="268" x2="370" y2="268" stroke="#8b7a8e" stroke-width="3"/>${T(210,292,'ciliated columnar','t-s','id="awLbl" style="font-size:15px;font-weight:700"')}</g>
<g data-s="2"><rect x="410" y="70" width="360" height="236" rx="18" fill="#f6f8fb"/>${T(590,96,'Lower esophagus + acid','t-l','style="font-size:19px"')}
${[0,1,2,3,4].map(i=>`<circle cx="${460+i*70}" cy="${130+(i%2)*16}" r="6" fill="#e0a526"/>`).join('')}
<g id="bsq" style="transition:opacity 2s">${bsq}</g><g id="bcol" style="opacity:0;transition:opacity 2s">${bcol}</g>
<line x1="430" y1="268" x2="750" y2="268" stroke="#8b7a8e" stroke-width="3"/>${T(590,292,'squamous → columnar + goblet cells','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="3" class="up">${PILL(150,340,'Reversible if stress stops','#e3f5ea','#1f6b3c',16)}${PILL(470,340,'Can progress: Barrett → adenocarcinoma','#fde8eb','#b3243a',16)}
${PILL(400,392,'Exception: apocrine metaplasia (breast), no added risk','#13284d','#fff',16)}</g>
</svg>`},
on:{1:()=>{$s('#colG').style.opacity=0;$s('#sqG').style.opacity=1;$s('#awLbl').textContent='squamous: tougher, no cilia'},2:()=>{later(()=>{$s('#bsq').style.opacity=0;$s('#bcol').style.opacity=1},instantFlag?0:700)}}});

SC.push({title:'Vitamin A and specialized epithelium',steps:[
 "Vitamin A (as retinoic acid) keeps specialized epithelia in their proper form. The conjunctiva and cornea, for example, must stay thin, moist and clear.",
 "Without vitamin A, that delicate surface undergoes keratinizing squamous metaplasia: it becomes dry, thick and cloudy, which can progress to keratomalacia. Night blindness is usually the first sign of deficiency.",
 "Retinoic acid also drives white cell maturation. In acute promyelocytic leukemia, the t(15;17) translocation disrupts the retinoic acid receptor and blasts can't mature; all-trans retinoic acid (ATRA) lets them mature."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Vitamin A keeps epithelium specialized','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(220 230)"><path d="M-170 0 Q0 -120 170 0 Q0 120 -170 0Z" fill="#fff" stroke="#c7cfdc" stroke-width="3"/>
<circle r="62" fill="#4a7fd0"/><circle r="26" fill="#13284d"/><circle cx="-10" cy="-12" r="8" fill="#fff" opacity=".8"/>
<circle id="cloud" r="62" fill="#e8e4d8" style="opacity:0;transition:opacity 2.5s"/>
<path id="conj" d="M-150 -6 Q0 -104 150 -6" fill="none" stroke="#9ed0e8" style="stroke-width:4px;transition:stroke-width 2.5s,stroke 2.5s"/></g>
${T(220,370,'clear, moist surface','t-s','id="eyeLbl" style="font-size:16px;font-weight:700"')}</g>
<g data-s="1" class="up"><rect x="440" y="90" width="330" height="150" rx="18" fill="#fde8eb"/>${T(605,124,'Vitamin A deficiency','t-l f-coral','style="font-size:19px"')}
${T(605,154,'night blindness first','t-s','style="font-size:16px"')}${T(605,180,'squamous metaplasia of the eye','t-s','style="font-size:16px"')}${T(605,206,'dry, thick, cloudy → keratomalacia','t-s','style="font-size:16px"')}</g>
<g data-s="2" class="up"><rect x="440" y="258" width="330" height="170" rx="18" fill="#e3ecf9"/>${T(605,290,'Same vitamin, white cells','t-l','style="font-size:18px;fill:#1f4a8a"')}
<circle cx="500" cy="350" r="26" fill="#cdbde6"/><circle cx="500" cy="350" r="16" fill="#5b4a8a"/>${T(500,398,'stuck blast','t-s','style="font-size:14px"')}
${ARR(534,350,640,350,'#1f8a4c')}${T(588,336,'ATRA','t-l f-teal','style="font-size:16px"')}
<circle cx="680" cy="350" r="26" fill="#f1e7f0"/>${[[-9,-6],[6,-8],[8,8],[-6,9]].map(([a,b])=>`<circle cx="${680+a}" cy="${350+b}" r="6" fill="#6b4a8a"/>`).join('')}${T(680,398,'mature neutrophil','t-s','style="font-size:14px"')}
${T(605,420,'APL: t(15;17) hits the retinoic acid receptor','t-s','style="font-size:13px;font-weight:700"')}</g>
</svg>`,
on:{1:()=>{later(()=>{$s('#cloud').style.opacity=.7;const c=$s('#conj');c.style.strokeWidth='16px';c.style.stroke='#d8d2c0';$s('#eyeLbl').textContent='dry, thick, cloudy surface'},instantFlag?0:300)}}});

SC.push({title:'Bone in muscle',steps:[
 "Connective (mesenchymal) tissues can undergo metaplasia too. In myositis ossificans, an injured muscle heals with bone forming inside it.",
 "Don't mistake it for osteosarcoma. Myositis ossificans sits in the muscle, separate from the normal bone next to it, and follows an injury. Osteosarcoma grows from the bone itself and destroys it."],
html:()=>{const xr=(x,lbl,mass)=>`<rect x="${x}" y="86" width="340" height="260" rx="16" fill="#1d2433"/><rect x="${x+150}" y="96" width="46" height="240" rx="20" fill="#d8dde6"/>${mass}${T(x+170,376,lbl,'t-l','style="font-size:19px"')}`;
return `<svg viewBox="0 0 800 450">
${T(400,48,'Metaplasia of connective tissue','t-h2','data-s="0"')}
<g data-s="0">${xr(40,'Myositis ossificans',`<g class="tb pop" data-s="0" style="animation-delay:.6s"><ellipse cx="${300}" cy="210" rx="34" ry="44" fill="#8f99a8"/><ellipse cx="300" cy="210" rx="34" ry="44" fill="none" stroke="#e6eaf0" stroke-width="5"/></g>`)}
${T(300,276,'bone in muscle','t-s f-white','style="font-size:14px"')}${T(210,410,'after injury · separate from bone · mature rim','t-s','style="font-size:15px"')}</g>
<g data-s="1">${xr(420,'Osteosarcoma',`<path d="M616 170 C660 150 700 190 690 230 C682 270 640 280 616 262 Z" fill="#8f99a8"/>${[0,1,2,3,4,5].map(i=>`<line x1="${640}" y1="${180+i*16}" x2="${700+((i*13)%20)}" y2="${165+i*20}" stroke="#c7ced9" stroke-width="2"/>`).join('')}`)}
${T(590,410,'grows from the bone · destroys it · malignant','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Dysplasia: the warning stage',steps:[
 "Dysplasia means disordered growth: cells of varying size and shape, with large, dark nuclei, and loss of the normal orderly maturation from base to surface. It's a precancerous change.",
 "It usually arises from long-standing pathologic hyperplasia or metaplasia, such as endometrial hyperplasia or Barrett esophagus. In the cervix it's called CIN, graded 1 to 3 by how much of the lining it involves.",
 "Dysplasia can still reverse if the stress is removed. Once abnormal cells break through the basement membrane, it's carcinoma, and that is irreversible."],
html:()=>{const ep=(x0,kind)=>{let s='';for(let r=0;r<5;r++){const n=6,h=r<2?22:r<4?18:12;for(let i=0;i<n;i++){const y=290-r*40,x=x0+12+i*34;
 if(kind==='n'){const w=r<2?24:30-r;s+=`<rect x="${x}" y="${y-h/2}" width="${w}" height="${h}" rx="6" fill="#f6e3e8" stroke="#d6a9b6" stroke-width="1.5"/><circle cx="${x+w/2}" cy="${y}" r="${r<2?5:3}" fill="#7a4a6e"/>`}
 else{const w=18+((i*7+r*5)%14),hh=16+((i*5+r*3)%12);s+=`<rect x="${x}" y="${y-hh/2}" width="${w}" height="${hh}" rx="5" fill="#f3d9e0" stroke="#c98a9b" stroke-width="1.5"/><circle cx="${x+w/2}" cy="${y}" r="${6+((i+r)%3)*2}" fill="#3d1f45"/>`}}}return s};
let inv='';for(let i=0;i<5;i++)inv+=`<g class="tb popc" style="animation-delay:${(.4+i*.2).toFixed(1)}s"><rect x="${560+i*36}" y="${320+((i*7)%14)}" width="22" height="16" rx="5" fill="#f3d9e0" stroke="#c98a9b"/><circle cx="${572+i*36}" cy="${328+((i*7)%14)}" r="6" fill="#3d1f45"/></g>`;
return `<svg viewBox="0 0 800 450">
${T(400,44,'Dysplasia: disordered growth','t-h2','data-s="0"')}
<g data-s="0">${ep(20,'n')}<line x1="20" y1="314" x2="250" y2="314" stroke="#8b7a8e" stroke-width="4"/>${T(135,346,'Normal','t-l f-teal','style="font-size:19px"')}${T(135,370,'orderly layers','t-s','style="font-size:15px"')}
${ep(280,'d')}<line x1="280" y1="314" x2="510" y2="314" stroke="#8b7a8e" stroke-width="4"/>${T(395,346,'Dysplasia','t-l','style="font-size:19px;fill:#a2521b"')}${T(395,370,'big dark nuclei, disorder','t-s','style="font-size:15px"')}</g>
<g data-s="1"><path d="M286 78 h8 v236 h-8" fill="none" stroke="#e0a526" stroke-width="3"/>${T(296,70,'cervix: CIN 1–3 = how far up','t-s','style="font-size:13px;font-weight:700;text-anchor:start"')}</g>
<g data-s="2">${ep(540,'d')}<path d="M540 314 H610 L622 322 L634 306 L646 314 H770" stroke="#8b7a8e" stroke-width="4" fill="none"/>${inv}
${T(655,370,'Carcinoma','t-l f-coral','style="font-size:19px"')}${T(655,394,'through the membrane','t-s','style="font-size:15px"')}
${PILL(395,404,'reversible','#e3f5ea','#1f6b3c',15)}${PILL(655,428,'irreversible','#fde8eb','#b3243a',15)}</g>
</svg>`},fx:{2:'wrong'}});

SC.push({title:'When organs fail to form',steps:[
 "Two more terms describe development, not adaptation. Aplasia is failure of an organ's cells to form during embryonic development, as in unilateral renal agenesis.",
 "Hypoplasia is too little cell production during development, leaving a small organ, like the streak ovaries of Turner syndrome."],
html:()=>{const kid=(x,y,s,o=1)=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 -46 C-34 -46 -42 -8 -36 18 C-30 44 -6 52 10 40 C22 30 10 14 14 0 C18 -14 30 -20 24 -34 C18 -46 10 -46 0 -46Z" fill="#a4473f" opacity="${o}"/>`;
return `<svg viewBox="0 0 800 450">
${T(400,46,'Development, not adaptation','t-h2','data-s="0"')}
<g data-s="0"><rect x="30" y="80" width="230" height="280" rx="18" fill="#f6f8fb"/>${T(145,112,'Normal','t-l f-teal','style="font-size:20px"')}${kid(105,220,1)}<g transform="translate(185 220) scale(-1 1)">${kid(0,0,1)}</g>
<rect x="285" y="80" width="230" height="280" rx="18" fill="#fde8eb"/>${T(400,112,'Aplasia','t-l f-coral','style="font-size:20px"')}${kid(360,220,1)}<g transform="translate(440 220)"><path d="M-26 -30 l52 60 M26 -30 l-52 60" stroke="#d1344b" stroke-width="5" stroke-linecap="round"/></g>
${T(400,320,'no cells formed','t-s','style="font-size:16px"')}${T(400,344,'unilateral renal agenesis','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1"><rect x="540" y="80" width="230" height="280" rx="18" fill="#fff4d6"/>${T(655,112,'Hypoplasia','t-l','style="font-size:20px;fill:#7a5400"')}
<ellipse cx="610" cy="220" rx="30" ry="9" fill="#e7c9a8"/><ellipse cx="700" cy="220" rx="30" ry="9" fill="#e7c9a8"/>${T(655,320,'too few cells, small organ','t-s','style="font-size:16px"')}${T(655,344,'streak ovaries (Turner)','t-s','style="font-size:15px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Putting it together',steps:[
 "Here is the whole lesson on one screen: what changes, how it happens, and the classic example to remember for each.",
 "One thread runs through it all: every one of these changes can reverse if the stress is removed, until cells cross the basement membrane and become carcinoma."],
html:()=>{const R=[['Hypertrophy','↑ cell size','genes → proteins, organelles','LV in hypertension'],['Hyperplasia','↑ cell number','dividing / stem cells','endometrium'],['Atrophy','↓ size + number','apoptosis · proteasome · autophagy','limb in a cast'],['Metaplasia','new cell type','stem cell reprogramming','Barrett esophagus'],['Dysplasia','disordered growth','precancerous','CIN (cervix)']];
const X=[30,175,325,628];
return `<svg viewBox="0 0 800 450">
<g data-s="0">${['','Change','How','Classic example'].map((h,i)=>`<text x="${X[i]+8}" y="58" class="t-l" style="font-size:16px;fill:#56627a">${h}</text>`).join('')}
${R.map((r,i)=>`<g class="up" data-s="0" style="transition-delay:${(i*.25).toFixed(2)}s"><rect x="24" y="${72+i*62}" width="752" height="54" rx="12" fill="${i%2?'#fff':'#f6f8fb'}"/>${r.map((c,j)=>`<text x="${X[j]+8}" y="${105+i*62}" style="font:${j?500:800} ${j?15:18}px system-ui;fill:${j?'#0f1b30':'#13284d'}">${c}</text>`).join('')}</g>`).join('')}</g>
<g data-s="1" class="pop tb"><rect x="70" y="390" width="660" height="48" rx="24" fill="#1f8a4c"/>${T(400,421,'Reversible… until carcinoma crosses the basement membrane','t-l f-white','style="font-size:18px"')}</g>
</svg>`}});

const Q=[
 {q:"A tissue made of permanent cells is placed under a heavier workload. How does it adapt?",o:["Hypertrophy only","Hyperplasia only","Hypertrophy and hyperplasia together"],a:0,w:"Permanent cells (cardiac muscle, skeletal muscle, neurons) can't divide, so they can only get bigger."},
 {q:"Which change is the main way cells enlarge in hypertrophy?",o:["Gene activation with more structural proteins and organelles","Division of resident stem cells","Uptake of extra water into the cytoplasm"],a:0,w:"Hypertrophy builds more cytoskeleton and organelles; making new cells is hyperplasia."},
 {q:"The pregnant uterus enlarges mainly by:",o:["Hypertrophy and hyperplasia of smooth muscle","Hypertrophy of smooth muscle alone","Metaplasia of the endometrium"],a:0,w:"Uterine smooth muscle can divide, so it uses both mechanisms."},
 {q:"Which hyperplasia does NOT increase cancer risk?",o:["Benign prostatic hyperplasia","Endometrial hyperplasia from unopposed estrogen","Atypical endometrial hyperplasia"],a:0,w:"BPH is pathologic hyperplasia but isn't a precursor of prostate cancer; endometrial hyperplasia can progress to carcinoma."},
 {q:"In atrophy, which system breaks down the cytoskeleton to shrink a cell?",o:["Ubiquitin–proteasome pathway","Caspase-mediated necrosis","Peroxisomal β-oxidation"],a:0,w:"Proteins are tagged with ubiquitin and degraded by the proteasome; autophagy removes organelles."},
 {q:"Brown 'wear-and-tear' pigment in atrophic tissue is:",o:["Lipofuscin, the undigested residue of autophagy","Hemosiderin from red cell breakdown","Melanin from melanocytes"],a:0,w:"Lipofuscin is what remains after lysosomes digest organelles inside autophagic vacuoles."},
 {q:"Barrett esophagus is best described as:",o:["Squamous epithelium replaced by intestinal-type columnar epithelium with goblet cells","Columnar epithelium replaced by squamous epithelium","Dysplasia of the gastric mucosa"],a:0,w:"Acid reflux reprograms stem cells to make acid-tolerant columnar cells with goblet cells."},
 {q:"Which metaplasia carries no increased risk of cancer?",o:["Apocrine metaplasia in fibrocystic breast change","Barrett esophagus","Squamous metaplasia of the bronchus"],a:0,w:"Apocrine metaplasia is the classic exception; the others can progress to carcinoma."},
 {q:"Keratomalacia from vitamin A deficiency is an example of:",o:["Metaplasia of specialized surface epithelium","Atrophy of the cornea","Hypoplasia of the eye"],a:0,w:"Without retinoic acid, the delicate eye surface becomes keratinizing squamous epithelium."},
 {q:"What best separates dysplasia from carcinoma?",o:["Dysplasia can reverse; carcinoma has invaded the basement membrane and is irreversible","Dysplasia has normal nuclei","Carcinoma always arises without a precursor"],a:0,w:"Dysplasia is precancerous and potentially reversible; invasion through the basement membrane defines carcinoma."}];
const V=[
 {t:"A thick heart wall",s:"A 62-year-old man with 15 years of poorly controlled hypertension has an echocardiogram showing a concentric thickened left ventricular wall with a normal right ventricle.",q:"What explains the thickened left ventricle?",o:["Enlargement of existing cardiac myocytes","Increased number of cardiac myocytes","Replacement of myocytes by fibrous tissue","Fatty infiltration of the myocardium"],a:0,w:["Cardiac myocytes are permanent cells, so a chronic pressure load makes them bigger (hypertrophy), not more numerous.","Myocytes can't divide, so hyperplasia isn't the mechanism.","Fibrosis follows injury such as infarction; it isn't the adaptive thickening of pressure overload.","Fatty infiltration doesn't thicken the wall in response to pressure."]},
 {t:"Long-term heartburn",s:"A 55-year-old man has had heartburn most days for 12 years. Endoscopy shows salmon-colored mucosa extending up from the gastroesophageal junction. Biopsy shows columnar cells with goblet cells and no dysplasia.",q:"Which statement about this change is most accurate?",o:["It's a reversible metaplasia that raises the risk of adenocarcinoma","It's carcinoma in situ and needs surgery","It's an irreversible change with no cancer risk","It's hyperplasia of normal squamous cells"],a:0,w:["This is Barrett esophagus: metaplasia that can regress if reflux is controlled but can progress to dysplasia and adenocarcinoma.","There's no dysplasia, let alone carcinoma, on the biopsy.","Metaplasia is potentially reversible, and Barrett esophagus clearly raises cancer risk.","The squamous lining has been replaced by a different cell type, which defines metaplasia."]},
 {t:"A hard lump in the thigh",s:"A 19-year-old soccer player was kicked in the thigh 5 weeks ago. He now has a firm, tender mass in the quadriceps. X-ray shows a calcified mass within the muscle, with a mature rim, separate from the normal femur.",q:"What is the most likely diagnosis?",o:["Myositis ossificans","Osteosarcoma","Hypertrophy of the quadriceps","Dysplasia of the femur"],a:0,w:["Bone forming in injured muscle, separate from the normal femur, after trauma: mesenchymal metaplasia.","Osteosarcoma arises from the bone itself and destroys it; this mass is separate from a normal femur.","Hypertrophy enlarges muscle fibers; it doesn't produce bone.","Dysplasia describes disordered epithelial growth, not bone in muscle."]}];
ANIM.lesson({slug:"cellular-adaptations",audio:1,les:["p-adapt"],title:"Cellular adaptations",crumb:"Pathology · Cell injury, adaptation and death",
 lede:"How cells grow, shrink or change type under stress, and when that change turns dangerous.",
 recap:`<table class="tbl"><thead><tr><th></th><th>Change</th><th>Classic example</th></tr></thead><tbody>
<tr><td>Hypertrophy</td><td>Bigger cells (proteins, organelles)</td><td>LV in hypertension; permanent cells adapt this way only</td></tr>
<tr><td>Hyperplasia</td><td>More cells</td><td>Endometrium with unopposed estrogen (cancer risk); BPH (no cancer risk)</td></tr>
<tr><td>Atrophy</td><td>Fewer, smaller cells</td><td>Disuse, denervation, ischemia, lost hormones; apoptosis, proteasome, autophagy</td></tr>
<tr><td>Metaplasia</td><td>One cell type replaced by another</td><td>Barrett esophagus, smoker's bronchus, vitamin A deficiency, myositis ossificans</td></tr>
<tr><td>Dysplasia</td><td>Disordered, precancerous growth</td><td>CIN; reversible until invasion</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Permanent cells</b> (heart, skeletal muscle, neurons) grow by hypertrophy only.</div>
<div class="pearl"><b>Exceptions:</b> BPH and apocrine metaplasia don't raise cancer risk.</div>
<div class="pearl"><b>Vitamin A</b> keeps specialized epithelia; deficiency causes metaplasia (keratomalacia). ATRA treats APL.</div>
<div class="pearl"><b>Aplasia vs hypoplasia:</b> no cells formed (renal agenesis) vs too few (streak ovary in Turner).</div></div>`,quiz:Q,cases:V});
