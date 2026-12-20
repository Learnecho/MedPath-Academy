/* Animated lesson: acute-inflammation-1 (MedPath Pathology). Original content. */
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

SC.push({title:'What is acute inflammation?',steps:[
 "Acute inflammation is the body's fast first response to harm. Its two hallmarks are edema, fluid leaking into the tissue, and neutrophils, the first white cells to arrive.",
 "It's triggered by two things: infection, where the goal is to kill the microbe, and tissue necrosis, where the goal is to clear away dead cells.",
 "It starts within minutes, it's part of innate immunity, so it reacts the same way to any threat, and it has limited specificity. If it doesn't clear the problem, chronic inflammation takes over."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Acute inflammation: fluid and neutrophils','t-h2','data-s="0"')}
<g data-s="0"><rect x="60" y="160" width="680" height="40" rx="20" fill="#f0a9b0"/>${[0,1,2,3,4,5].map(i=>`<circle cx="${110+i*110}" cy="180" r="12" fill="url(#gR)"/>`).join('')}
${[0,1,2,3,4,5,6,7].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.15).toFixed(2)}s" cx="${100+i*85}" cy="${236+(i%2)*20}" r="7" fill="#9fc3ea" opacity=".9"/>`).join('')}
${[0,1,2].map(i=>`<g transform="translate(${220+i*180} 290)"><circle r="18" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2"/><circle cx="-6" cy="-4" r="4" fill="#5b4a8a"/><circle cx="5" cy="-5" r="4" fill="#5b4a8a"/><circle cx="1" cy="6" r="4" fill="#5b4a8a"/></g>`).join('')}
${PILL(250,110,'edema: fluid leaks out','#e3ecf9','#1f4a8a',15)}${PILL(560,110,'neutrophils arrive','#e8e1f4','#4a3d8f',15)}</g>
<g data-s="1" class="up">${PILL(220,350,'infection → kill the microbe','#fde8eb','#b3243a',15)}${PILL(580,350,'necrosis → clear dead cells','#fff4d6','#7a5400',15)}</g>
<g data-s="2" class="pop tb">${BAR(110,384,580,'fast · innate · limited specificity','not cleared → chronic inflammation')}</g>
</svg>`});

SC.push({title:'How the alarm is raised',steps:[
 "Sentinel cells sit in every tissue: macrophages, dendritic cells and mast cells. They carry Toll-like receptors, or TLRs, that recognize patterns shared by many microbes.",
 "For example, lipopolysaccharide, LPS, on the outer wall of gram-negative bacteria, is recognized by CD14 on macrophages, working with a Toll-like receptor.",
 "The receptor switches on NF-kappa B, a master switch that turns on genes for inflammatory mediators. Dead and damaged cells release signals that set off the same alarm."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Toll-like receptors raise the alarm','t-h2','data-s="0"')}
<g data-s="0">${MAC(220,240,1.4,'')}${[[-60,-90],[10,-104],[80,-80]].map(([a,b])=>`<g transform="translate(${220+a} ${240+b})"><path d="M0 0 V-22 M-8 -30 L0 -22 L8 -30" stroke="#2f9e60" stroke-width="5" fill="none" stroke-linecap="round"/></g>`).join('')}${T(220,370,'macrophage with TLRs','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up"><g transform="translate(240 92)"><ellipse rx="44" ry="20" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="3"/>${T(0,6,'LPS','t-l','style="font-size:15px;fill:#3f5a1f"')}</g>${T(380,96,'gram-negative wall','t-s','style="font-size:14px;font-weight:700"')}${PILL(380,128,'CD14 + TLR','#e3f5ea','#1f6b3c',14)}</g>
<g data-s="2" class="up">${ARR(380,240,460,240,'#d1344b')}<rect x="470" y="210" width="140" height="60" rx="18" fill="#d1344b"/>${T(540,247,'NF-κB','t-l f-white','style="font-size:20px"')}${ARR(620,240,660,240,'#d1344b')}${T(710,232,'mediator','t-s','style="font-size:15px;font-weight:700"')}${T(710,254,'genes ON','t-s','style="font-size:15px;font-weight:700"')}
${PILL(560,330,'dead cells send the same alarm','#fff4d6','#7a5400',15)}</g>
</svg>`});

SC.push({title:'Arachidonic acid: two pathways',steps:[
 "Many inflammatory mediators are made from arachidonic acid, a fatty acid in cell membranes. Phospholipase A2 cuts it free.",
 "Cyclooxygenase, or COX, turns it into prostaglandins. Aspirin and other NSAIDs block COX.",
 "5-lipoxygenase turns it into leukotrienes. So one membrane fat feeds two families of mediators."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Arachidonic acid metabolites','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(400 100)">${Array.from({length:14},(_,i)=>`<circle cx="${-210+i*32}" cy="0" r="11" fill="#f0a9b0"/><path d="M${-213+i*32} 10 V40 M${-207+i*32} 10 V40" stroke="#d6a9b6" stroke-width="3"/>`).join('')}</g>${T(130,170,'cell membrane','t-s','style="font-size:14px;font-weight:700"')}
${ARR(400,150,400,196,'#d1344b')}${T(500,180,'phospholipase A2','t-s f-coral','style="font-size:15px;font-weight:700"')}<rect x="290" y="200" width="220" height="50" rx="18" fill="#e0a526"/>${T(400,232,'arachidonic acid','t-l','style="font-size:18px;fill:#3a2a00"')}</g>
<g data-s="1" class="up">${ARR(340,254,220,310,'#a9b3c4')}${T(240,272,'COX','t-l','style="font-size:16px"')}<rect x="80" y="314" width="260" height="56" rx="18" fill="#e3ecf9"/>${T(210,348,'prostaglandins','t-l','style="font-size:18px;fill:#1f4a8a"')}${PILL(210,404,'blocked by aspirin, NSAIDs','#fff','#1f4a8a',14)}</g>
<g data-s="2" class="up">${ARR(460,254,580,310,'#a9b3c4')}${T(570,272,'5-lipoxygenase','t-l','style="font-size:16px"')}<rect x="460" y="314" width="260" height="56" rx="18" fill="#fde8eb"/>${T(590,348,'leukotrienes','t-l f-coral','style="font-size:18px"')}</g>
</svg>`});

SC.push({title:'Prostaglandins and leukotrienes',steps:[
 "Prostaglandins I2, D2 and E2 open up arterioles, causing vasodilation, and make postcapillary venules leaky, increasing vascular permeability.",
 "PGE2 also causes pain, by sensitizing nerve endings, and fever, by acting on the hypothalamus.",
 "Leukotriene B4 attracts and activates neutrophils. An easy hook: B4 brings neutrophils in. Leukotrienes C4, D4 and E4 constrict vessels, constrict airways and make vessels leaky. They're major players in asthma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'What the metabolites do','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,74,360,170,'#e3ecf9','#1f4a8a','PGI2 · PGD2 · PGE2',['vasodilation (arterioles)','↑ permeability (venules)'])}</g>
<g data-s="1" class="up">${PILL(210,272,'PGE2: pain + fever','#13284d','#fff',16)}</g>
<g data-s="2" class="up">${CARD(410,74,360,110,'#e8e1f4','#4a3d8f','LTB4',['attracts + activates neutrophils'])}${CARD(410,200,360,150,'#fde8eb','#b3243a','LTC4 · LTD4 · LTE4',['vasoconstriction','bronchospasm','↑ permeability'])}${PILL(590,384,'key in asthma','#fff','#b3243a',15)}</g>
</svg>`});

SC.push({title:'Mast cells',steps:[
 "Mast cells sit in connective tissue near blood vessels, packed with granules. Three things activate them: tissue trauma, the complement fragments C3a and C5a, and allergens cross-linking IgE bound to their surface.",
 "The immediate response is release of pre-formed histamine from the granules. Histamine dilates arterioles and makes postcapillary venules leaky within seconds to minutes.",
 "The delayed response is new production of arachidonic acid metabolites, especially leukotrienes, which keep the reaction going for hours."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mast cells: fast histamine, slow leukotrienes','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(220 240)"><circle r="96" fill="#f3d6e6" stroke="#c96a9a" stroke-width="3"/><circle cx="-20" cy="-10" r="28" fill="#7a4a9a"/>${Array.from({length:22},(_,i)=>{const a=i*.29,r=40+(i%3)*16;return `<circle class="mg" cx="${(Math.cos(a)*r).toFixed(0)}" cy="${(Math.sin(a)*r).toFixed(0)}" r="6" fill="#6a2a7a"/>`}).join('')}</g>
${PILL(220,90,'tissue trauma','#fff4d6','#7a5400',14)}${PILL(110,130,'C3a · C5a','#fff4d6','#7a5400',14)}${PILL(330,130,'IgE cross-linked','#fff4d6','#7a5400',14)}</g>
<g data-s="1" class="up">${ARR(330,240,420,200,'#d1344b')}<rect x="430" y="160" width="330" height="80" rx="18" fill="#d1344b"/>${T(595,192,'Immediate: histamine','t-l f-white','style="font-size:18px"')}${T(595,220,'vasodilation + leaky venules','t-s f-white','style="font-size:14px"')}</g>
<g data-s="2" class="up">${ARR(330,280,420,310,'#a9b3c4')}<rect x="430" y="270" width="330" height="80" rx="18" fill="#e3ecf9"/>${T(595,302,'Delayed: leukotrienes','t-l','style="font-size:18px;fill:#1f4a8a"')}${T(595,330,'made new, last for hours','t-s','style="font-size:14px"')}</g>
</svg>`,fx:{1:'burst'}});

SC.push({title:'Complement',steps:[
 "Complement is a set of proteins that circulate in an inactive form and switch each other on in a cascade. There are three ways to start it.",
 "The classical pathway: C1 binds IgG or IgM stuck to an antigen. A hook: G-M makes classic cars. The alternative pathway: microbial surfaces activate complement directly. The lectin pathway: mannose-binding lectin binds mannose on microbes.",
 "All three build a C3 convertase, which splits C3 into C3a and C3b, and then a C5 convertase, which splits C5 into C5a and C5b.",
 "Each piece has a job. C3a and C5a trigger mast cells to release histamine. C5a also calls in neutrophils. C3b coats microbes so phagocytes can eat them: it's an opsonin. And C5b joins C6 to C9 to build the membrane attack complex, which punches holes in the microbe."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Complement: three starts, one cascade','t-h2','data-s="0"')}
<g data-s="0">${[['Classical','C1 + IgG or IgM'],['Alternative','microbial surface'],['Lectin','MBL binds mannose']].map(([a,b],i)=>`<g class="up" data-s="1" style="transition-delay:${(i*.25).toFixed(2)}s"><rect x="${30+i*255}" y="66" width="230" height="70" rx="16" fill="#e3ecf9"/>${T(145+i*255,96,a,'t-l','style="font-size:17px;fill:#1f4a8a"')}${T(145+i*255,120,b,'t-s','style="font-size:14px"')}${ARR(145+i*255,140,400,176,'#a9b3c4')}</g>`).join('')}</g>
<g data-s="2" class="up"><rect x="250" y="180" width="300" height="46" rx="16" fill="#e0a526"/>${T(400,210,'C3 convertase → C5 convertase','t-l','style="font-size:16px;fill:#3a2a00"')}</g>
<g data-s="3">${[['C3a + C5a','mast cells → histamine','#fff4d6','#7a5400'],['C5a','calls neutrophils','#e8e1f4','#4a3d8f'],['C3b','opsonin: eat me','#e3f5ea','#1f6b3c'],['C5b–C9','MAC punches holes','#fde8eb','#b3243a']].map(([a,b,bg,fg],i)=>`<g class="pop tb" style="animation-delay:${(i*.25).toFixed(2)}s"><rect x="${30+i*190}" y="250" width="175" height="96" rx="16" fill="${bg}"/>${T(117+i*190,286,a,'t-l','style="font-size:17px;fill:'+fg+'"')}${T(117+i*190,316,b,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}
<g transform="translate(400 396)"><circle r="30" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="3"/>${[0,1,2,3,4,5].map(k=>{const a=k*1.05;return `<circle cx="${(Math.cos(a)*30).toFixed(0)}" cy="${(Math.sin(a)*30).toFixed(0)}" r="5" fill="#d1344b"/>`}).join('')}</g></g>
</svg>`});

SC.push({title:'Hageman factor',steps:[
 "Hageman factor, also called factor twelve, is an inactive protein made in the liver that circulates in the blood.",
 "It's switched on when it touches subendothelial or tissue collagen, exposed by injury.",
 "Once active, it starts four systems at once: coagulation, fibrinolysis, complement, and the kinin system. The kinin system cleaves high-molecular-weight kininogen into bradykinin, which dilates vessels, makes them leaky and causes pain.",
 "Because it starts both clotting and clot-breaking, it's important in gram-negative sepsis, where widespread activation can lead to disseminated intravascular coagulation, or DIC."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Hageman factor (XII) starts four systems','t-h2','data-s="0"')}
<g data-s="0"><rect x="300" y="74" width="200" height="56" rx="18" fill="#e3ecf9"/>${T(400,108,'factor XII (inactive)','t-l','style="font-size:17px;fill:#1f4a8a"')}${T(620,106,'made in the liver','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${[0,1,2,3].map(i=>`<path d="M${80+i*20} 150 q20 20 0 40 t0 40" stroke="#c99b86" stroke-width="5" fill="none"/>`).join('')}${T(110,256,'collagen','t-s','style="font-size:14px;font-weight:700"')}${ARR(180,170,290,120,'#d1344b')}${T(400,160,'activated!','t-l f-coral','style="font-size:17px"')}</g>
<g data-s="2">${[['Coagulation','clots','#fde8eb','#b3243a'],['Fibrinolysis','breaks clots','#e3ecf9','#1f4a8a'],['Complement','cascade','#fff4d6','#7a5400'],['Kinin','HMWK → bradykinin','#e3f5ea','#1f6b3c']].map(([a,b,bg,fg],i)=>`<g class="pop tb" style="animation-delay:${(i*.25).toFixed(2)}s"><rect x="${30+i*190}" y="190" width="175" height="80" rx="16" fill="${bg}"/>${T(117+i*190,222,a,'t-l','style="font-size:17px;fill:'+fg+'"')}${T(117+i*190,250,b,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}
${PILL(665,300,'bradykinin: dilate · leak · pain','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="3" class="up">${BAR(110,350,580,'gram-negative sepsis → DIC','clotting and clot-breaking at once')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Which enzyme turns arachidonic acid into leukotrienes?','5-lipoxygenase',"Checkpoint one. Pause and answer. First: which enzyme turns arachidonic acid into leukotrienes? The answer: 5-lipoxygenase. Cyclooxygenase makes prostaglandins."],
 ['Which leukotriene calls in neutrophils?','LTB4',"Second: which leukotriene attracts neutrophils? The answer: LTB4."],
 ['Which complement piece is the key opsonin?','C3b',"Third: which complement fragment coats microbes so phagocytes can eat them? The answer: C3b. C5a calls in neutrophils, and C5b to C9 forms the membrane attack complex."]]));

SC.push({title:'The cardinal signs',steps:[
 "The mediators explain the classic signs of inflammation. Redness and warmth, rubor and calor, come from vasodilation, driven by histamine, prostaglandins and bradykinin.",
 "Swelling, tumor, comes from fluid leaking out of postcapillary venules: histamine, and direct damage to the vessel wall.",
 "Pain, dolor, comes from bradykinin and PGE2 sensitizing nerve endings. A MedPath addition: loss of function, functio laesa, is the fifth sign.",
 "Fever comes from pyrogens like LPS. Macrophages respond by releasing IL-1 and TNF, which increase COX activity in cells around the hypothalamus. The extra PGE2 raises the body's temperature set point."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Why inflamed tissue is red, hot, swollen and sore','t-h2','data-s="0"')}
${[['Redness + warmth','rubor, calor','histamine · PGs · bradykinin','#fde8eb','#b3243a',0],['Swelling','tumor','leaky venules: histamine, damage','#e3ecf9','#1f4a8a',1],['Pain','dolor','bradykinin · PGE2','#fff4d6','#7a5400',2]].map(([a,b,c,bg,fg,s],i)=>`<g data-s="${s}" class="up"><rect x="${30+i*250}" y="70" width="235" height="150" rx="18" fill="${bg}"/>${T(147+i*250,106,a,'t-l','style="font-size:18px;fill:'+fg+'"')}${T(147+i*250,132,b,'t-s','style="font-size:14px;font-style:italic"')}${T(147+i*250,170,c,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}
<g data-s="2" class="up">${PILL(400,244,'MedPath addition: loss of function (functio laesa)','#e3f5ea','#1f6b3c',14)}</g>
<g data-s="3">${[['LPS (pyrogen)','#e3ecf9','#1f4a8a'],['macrophage: IL-1, TNF','#e8e1f4','#4a3d8f'],['hypothalamus: ↑COX','#fff4d6','#7a5400'],['PGE2 → set point ↑','#d1344b','#fff']].map(([t,bg,fg],i)=>`<g class="up" style="transition-delay:${(i*.3).toFixed(1)}s">${i?ARR(20+i*195-28,330,20+i*195-4,330,'#d1344b'):''}<rect x="${20+i*195}" y="300" width="170" height="60" rx="16" fill="${bg}"/>${T(105+i*195,336,t,'t-s','style="font-size:13px;font-weight:800;fill:'+fg+'"')}</g>`).join('')}${T(400,404,'fever 🌡','t-l f-coral','style="font-size:20px"')}</g>
</svg>`});

SC.push({title:'Summary: mediators at a glance',steps:[
 "Here are the mediators side by side. Histamine from mast cells works first. Prostaglandins dilate vessels and, as PGE2, cause pain and fever. LTB4 calls neutrophils, and LTC4, D4 and E4 constrict vessels and airways.",
 "From complement: C3a and C5a activate mast cells, C5a calls neutrophils, C3b is the opsonin and C5b to C9 forms the membrane attack complex. Hageman factor starts the kinins, giving bradykinin. Next lesson: how neutrophils get to the scene."],
html:()=>TABLE('Mediators at a glance',['Mediator','Source','Main effect'],[
 ['Histamine','mast cells (pre-formed)','vasodilation, leaky venules',0],['PGI2, PGD2, PGE2','COX pathway','vasodilation, permeability',0],['PGE2','COX pathway','pain, fever',0],['LTB4','5-lipoxygenase','neutrophil chemotaxis',0],['LTC4, D4, E4','5-lipoxygenase','vaso- + bronchoconstriction',0],
 ['C3a, C5a / C3b','complement','mast cells / opsonin',1],['C5b–C9','complement','membrane attack complex',1],['Bradykinin','Hageman → kinins','dilation, leak, pain',1]],'next lesson: neutrophils arrive')});

const Q=[
 {q:"The two hallmarks of acute inflammation are:",o:["Edema and neutrophils","Fibrosis and macrophages","Granulomas and lymphocytes"],a:0,w:"Fluid leaks into tissue and neutrophils are the first cells to arrive."},
 {q:"LPS from gram-negative bacteria is recognized on macrophages by:",o:["CD14 working with a Toll-like receptor","The T-cell receptor","Fc receptors for IgE"],a:0,w:"TLR signaling activates NF-κB, which turns on genes for inflammatory mediators."},
 {q:"Which enzyme releases arachidonic acid from membrane phospholipids?",o:["Phospholipase A2","Cyclooxygenase","5-lipoxygenase"],a:0,w:"Phospholipase A2 frees arachidonic acid; COX and 5-lipoxygenase then make prostaglandins and leukotrienes."},
 {q:"Which mediator causes both pain and fever?",o:["PGE2","LTB4","C3b"],a:0,w:"PGE2 sensitizes nerve endings and raises the hypothalamic temperature set point."},
 {q:"Bronchospasm in asthma is driven mainly by:",o:["LTC4, LTD4 and LTE4","LTB4","PGI2"],a:0,w:"These leukotrienes constrict airways and vessels and increase permeability."},
 {q:"The immediate response of a mast cell is release of:",o:["Pre-formed histamine","Newly made leukotrienes","Bradykinin"],a:0,w:"Histamine is stored in granules and released at once; leukotrienes are made later."},
 {q:"The classical complement pathway is activated by:",o:["C1 binding IgG or IgM","Mannose-binding lectin","Microbial surfaces directly"],a:0,w:"'GM makes classic cars': IgG and IgM activate the classical pathway."},
 {q:"Which complement fragment is the main neutrophil chemoattractant?",o:["C5a","C3b","C5b"],a:0,w:"C5a calls in neutrophils; C3a and C5a also activate mast cells."},
 {q:"Hageman factor is activated by exposure to:",o:["Subendothelial or tissue collagen","Histamine","IgE"],a:0,w:"Activated factor XII starts coagulation, fibrinolysis, complement and the kinin system."},
 {q:"Fever during infection results from:",o:["IL-1 and TNF raising hypothalamic PGE2","Histamine acting on the skin","C5b–C9 damaging the hypothalamus"],a:0,w:"Pyrogens make macrophages release IL-1 and TNF, which increase COX activity in the hypothalamus; PGE2 raises the set point."}];
const V=[
 {t:"A bee sting",s:"A 25-year-old woman is stung by a bee on her forearm. Within a minute the area becomes red, warm and swollen, and a raised wheal appears. Several hours later the swelling is still increasing.",q:"Which mediator causes the swelling in the first minutes?",o:["Histamine released from mast cell granules","Leukotrienes made new by mast cells","Antibodies made by plasma cells","Bradykinin from the liver","IL-1 from macrophages"],a:0,w:["Mast cells release pre-formed histamine at once, dilating arterioles and making postcapillary venules leaky.","Leukotrienes are made new and explain the later, longer-lasting part of the reaction.","Plasma cells take days to make antibodies.","Bradykinin comes from the kinin system, activated by Hageman factor, not the first-minute wheal.","IL-1 drives fever, not the immediate wheal."]},
 {t:"Fever with pneumonia",s:"A 68-year-old man with pneumonia caused by a gram-negative bacterium has a temperature of 39.4°C. He takes ibuprofen and his fever falls within an hour.",q:"How did ibuprofen lower his temperature?",o:["It blocked COX, reducing PGE2 in the hypothalamus","It blocked 5-lipoxygenase, reducing LTB4","It killed the bacteria","It blocked histamine receptors","It blocked C5a"],a:0,w:["Pyrogens trigger IL-1 and TNF, which increase COX activity around the hypothalamus. NSAIDs block COX, lowering PGE2 and the set point.","5-lipoxygenase makes leukotrienes; NSAIDs block COX.","Ibuprofen isn't an antibiotic.","Antihistamines don't lower fever.","C5a is a complement fragment; NSAIDs don't affect it."]},
 {t:"Septic and bleeding",s:"A 54-year-old woman with a severe gram-negative urinary infection becomes hypotensive. She starts oozing blood from IV sites, her platelet count falls, and both clotting times are prolonged.",q:"Which protein links her infection to this clotting problem?",o:["Hageman factor (factor XII)","C5a","Histamine","LTB4","Mannose-binding lectin"],a:0,w:["Activated Hageman factor starts both coagulation and fibrinolysis; widespread activation in gram-negative sepsis contributes to DIC.","C5a calls neutrophils; it doesn't start the clotting cascade.","Histamine causes vasodilation and leakage, not DIC.","LTB4 attracts neutrophils.","MBL starts the lectin complement pathway."]}];
ANIM.lesson({slug:"acute-inflammation-1",audio:1,les:["p-acute","p-mediators"],title:"Acute inflammation 1: triggers and mediators",crumb:"Pathology · Inflammation and repair",
 lede:"What sets off acute inflammation and the chemical messengers behind it: Toll-like receptors, arachidonic acid metabolites, mast cells, complement and Hageman factor, and the signs they cause.",
 recap:`<table class="tbl"><thead><tr><th>Mediator</th><th>Source</th><th>Effect</th></tr></thead><tbody>
<tr><td>Histamine</td><td>Mast cells (immediate)</td><td>Vasodilation, leaky postcapillary venules</td></tr>
<tr><td>PGI2, PGD2, PGE2</td><td>COX</td><td>Vasodilation, ↑ permeability; PGE2: pain, fever</td></tr>
<tr><td>LTB4</td><td>5-lipoxygenase</td><td>Attracts and activates neutrophils</td></tr>
<tr><td>LTC4, LTD4, LTE4</td><td>5-lipoxygenase</td><td>Vasoconstriction, bronchospasm, ↑ permeability</td></tr>
<tr><td>C3a, C5a</td><td>Complement</td><td>Mast cell activation; C5a neutrophil chemotaxis</td></tr>
<tr><td>C3b</td><td>Complement</td><td>Opsonin</td></tr>
<tr><td>C5b–C9</td><td>Complement</td><td>Membrane attack complex</td></tr>
<tr><td>Bradykinin</td><td>Hageman factor → kinin</td><td>Vasodilation, permeability, pain</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Triggers:</b> infection and necrosis; TLRs (CD14 sees LPS) → NF-κB.</div>
<div class="pearl"><b>Complement starts:</b> classical (C1 + IgG/IgM), alternative (microbes), lectin (MBL).</div>
<div class="pearl"><b>Hageman factor:</b> activated by collagen; coagulation, fibrinolysis, complement, kinins; DIC in gram-negative sepsis.</div>
<div class="pearl"><b>Fever:</b> pyrogen → IL-1, TNF → ↑ COX in hypothalamus → PGE2 raises set point.</div></div>`,quiz:Q,cases:V});
