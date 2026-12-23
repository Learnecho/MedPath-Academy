/* Animated lesson: Chronic inflammation (MedPath Pathology, inflammation and repair). Original content. */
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
/* small cells: lymphocyte, plasma cell, neutrophil */
const LYM=(x,y,r=20)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#a7c4ec" stroke="#5a86c4" stroke-width="2.5"/><circle r="${r*.62}" fill="#3d5aa8"/></g>`;
const PLA=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="30" ry="23" fill="#cfd8f3" stroke="#6b7fc4" stroke-width="2"/><circle cx="-10" r="11" fill="#3b4f9a"/><circle cx="12" cy="-4" r="7" fill="#fff" opacity=".85"/></g>`;
const NEU=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="20" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2.5"/><circle cx="-6" cy="-3" r="6" fill="#4a3d8f"/><circle cx="5" cy="4" r="6" fill="#4a3d8f"/><circle cx="6" cy="-7" r="5" fill="#4a3d8f"/></g>`;
/* granuloma drawing: centre, epithelioid ring, giant cell, lymphocyte cuff */
function GRAN(x,y,R,caseous){let s=`<g transform="translate(${x} ${y})"><circle r="${R}" fill="#dbe7f7"/>`;
 for(let i=0;i<14;i++){const a=i/14*Math.PI*2;s+=`<g transform="translate(${(Math.cos(a)*R*.86).toFixed(0)} ${(Math.sin(a)*R*.86).toFixed(0)})"><circle r="${R*.13}" fill="#a7c4ec" stroke="#5a86c4" stroke-width="1.5"/><circle r="${R*.08}" fill="#3d5aa8"/></g>`}
 s+=`<circle r="${R*.72}" fill="#f4b5ca"/>`;
 for(let i=0;i<12;i++){const a=i/12*Math.PI*2;s+=`<ellipse cx="${(Math.cos(a)*R*.58).toFixed(0)}" cy="${(Math.sin(a)*R*.58).toFixed(0)}" rx="${R*.16}" ry="${R*.07}" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${(Math.cos(a)*R*.58).toFixed(0)} ${(Math.sin(a)*R*.58).toFixed(0)})" fill="#e58aa5" stroke="#c9627f" stroke-width="1.5"/>`}
 s+=caseous?`<circle r="${R*.4}" fill="#f7e8c8" stroke="#d9b84a" stroke-width="2" stroke-dasharray="5 4"/>`:`<circle r="${R*.4}" fill="#e58aa5"/>`;
 s+=`<g transform="translate(${R*.34} ${-R*.34})"><circle r="${R*.2}" fill="#f1b3c8" stroke="#c07895" stroke-width="2"/>`;
 for(let i=0;i<8;i++){const a=Math.PI*(0.2+i/7*1.6);s+=`<ellipse cx="${(Math.cos(a)*R*.14).toFixed(0)}" cy="${(Math.sin(a)*R*.14).toFixed(0)}" rx="4" ry="2.6" fill="#6b4f9a"/>`}
 return s+'</g></g>'}

SC.push({title:'What chronic inflammation means',steps:[
 "Chronic inflammation is inflammation that lasts for weeks, months or years, because the trigger is never fully cleared. It is not simply acute inflammation that got old: the cells and the tissue picture are different.",
 "In acute inflammation the hallmarks are edema and neutrophils, and it starts within minutes. In chronic inflammation the main cells are macrophages, lymphocytes and plasma cells, and blood vessels and fibrosis grow into the area.",
 "The key idea is that three things happen at the same time: active inflammation, tissue destruction, and attempts at repair. That mixture is why chronic inflammation slowly scars and disables organs."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chronic: inflammation that does not stop','t-h2','data-s="0"')}
<g data-s="0">${CARD(30,76,360,190,'#e8e1f4','#4a3d8f','Acute',['minutes to days','edema + neutrophils','trigger cleared or abscess'],15)}${NEU(120,240)}${NEU(300,240)}</g>
<g data-s="1" class="up">${CARD(410,76,360,190,'#fde8eb','#b3243a','Chronic',['weeks to years','macrophages, lymphocytes,','plasma cells · vessels · fibrosis'],15)}${LYM(500,240,17)}${PLA(680,240)}</g>
<g data-s="2">${[['active','inflammation','#fde8eb','#b3243a',150],['tissue','destruction','#fff4d6','#7a5400',400],['attempted','repair','#e3f5ea','#1f6b3c',650]].map(([a,b,bg,fg,x],i)=>`<g class="up" style="transition-delay:${(i*.18).toFixed(2)}s">${BOX(x-105,300,210,92,bg)}${T(x,338,a,'t-l','style="font-size:18px;fill:'+fg+'"')}${T(x,364,b,'t-l','style="font-size:18px;fill:'+fg+'"')}</g>`).join('')}
${T(400,424,'all three at the same time','t-s','style="font-size:15px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'The three causes',steps:[
 "Chronic inflammation has three broad causes. First, a persistent infection the body cannot finish off: tuberculosis, some fungi, syphilis, and certain viruses that hide inside cells.",
 "Second, prolonged exposure to something harmful that keeps injuring tissue: silica dust in the lungs, asbestos, or the lipid in an atherosclerotic plaque. The material cannot be digested, so the reaction never switches off.",
 "Third, autoimmunity and hypersensitivity, where the immune system attacks the body's own tissues or overreacts to harmless material: rheumatoid arthritis, inflammatory bowel disease and asthma are examples."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Why it never switches off','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,240,'#fde8eb','#b3243a','Persistent infection',['tuberculosis','systemic fungi','syphilis · some viruses','microbe survives inside cells'],14)}
${[0,1,2].map(i=>`<g transform="translate(${95+i*55} 290)"><rect x="-22" y="-6" width="44" height="12" rx="6" fill="#c9505f" transform="rotate(${i*28-24})"/></g>`).join('')}</g>
<g data-s="1" class="up">${CARD(275,84,250,240,'#fff4d6','#7a5400','Prolonged toxin exposure',['silica dust · asbestos','lipid in a plaque','material cannot be','digested or removed'],14)}
${[[-40,-14],[0,10],[42,-8],[-18,26],[30,28]].map(([a,b])=>`<polygon points="${400+a},${282+b} ${412+a},${296+b} ${388+a},${296+b}" fill="#d9b84a" stroke="#a5804a" stroke-width="1.5"/>`).join('')}</g>
<g data-s="2" class="up">${CARD(530,84,250,240,'#e3ecf9','#1f4a8a','Autoimmunity',['rheumatoid arthritis','inflammatory bowel disease','asthma (hypersensitivity)','immune system attacks self'],14)}
${LYM(610,290,18)}${ARR(640,290,676,290,'#d1344b')}<circle cx="700" cy="290" r="17" fill="#f2a3b5" stroke="#d27094" stroke-width="2"/></g>
<g data-s="2" class="pop tb">${BAR(170,356,460,'the trigger persists, so the response persists')}</g>
</svg>`});

SC.push({title:'The cells of chronic inflammation',steps:[
 "The central cell is the macrophage. It eats microbes and debris, presents antigen to T cells, and releases the cytokines and growth factors that run the whole process.",
 "Around it are lymphocytes, mainly T cells that direct the macrophages, and plasma cells, which make antibody. A plasma cell has a clock-face nucleus pushed to one side, with a pale zone beside it where antibody is assembled.",
 "Two other cells join in special settings: eosinophils in parasite infections and allergy, where their granules damage parasites but also tissue, and mast cells, which take part in both acute and chronic inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Macrophage in the middle','t-h2','data-s="0"')}
<g data-s="0">${MAC(400,205,1.35,'')}${PILL(400,330,'macrophage: eats · presents · directs','#e3ecf9','#1f4a8a',15)}</g>
<g data-s="1" class="up">${LYM(120,150,26)}${LYM(180,230,22)}${T(150,296,'T lymphocytes','t-s','style="font-size:15px;font-weight:700"')}${T(150,318,'direct the macrophages','t-s','style="font-size:13px"')}
${PLA(640,170)}${PLA(700,250)}${T(665,296,'plasma cells','t-s','style="font-size:15px;font-weight:700"')}${T(665,318,'clock-face nucleus · antibody','t-s','style="font-size:13px"')}
${ARR(210,200,300,200)}${ARR(590,200,500,200)}</g>
<g data-s="2">${PILL(230,386,'eosinophils: parasites + allergy','#fde8eb','#b3243a',15)}${PILL(570,386,'mast cells: acute and chronic','#fff4d6','#7a5400',15)}</g>
</svg>`});

SC.push({title:'Where macrophages come from',steps:[
 "Tissue macrophages come mainly from monocytes in the blood. Chemical attractants such as CCL2 call monocytes out of vessels into the inflamed tissue, where they mature into macrophages.",
 "Once there, macrophages are long-lived. They can also divide locally, so the population renews itself in the tissue. That is one reason chronic inflammation can maintain itself for years.",
 "Compare that with neutrophils, which live only a day or so and then undergo apoptosis. Chronic inflammation is built from cells that stay, not cells that pass through."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Monocytes arrive, macrophages stay','t-h2','data-s="0"')}
<g data-s="0"><rect x="30" y="110" width="740" height="86" rx="40" fill="#f6c7cb"/><rect x="30" y="138" width="740" height="30" fill="#fbe9ee"/>
${[150,300,450].map(x=>`<g transform="translate(${x} 153)"><circle r="24" fill="#cfe0f2" stroke="#7fa8c9" stroke-width="2.5"/><ellipse cx="-4" rx="13" ry="9" fill="#5a86c4"/></g>`).join('')}
${T(660,146,'blood monocytes','t-s','style="font-size:14px;font-weight:700"')}${T(660,168,'called by CCL2','t-s','style="font-size:13px"')}
${ARR(300,205,300,258,'#3d7fd6')}${ARR(450,205,450,258,'#3d7fd6')}</g>
<g data-s="1" class="up">${MAC(300,330,.95,'')}${MAC(455,330,.8,'')}${T(378,424,'macrophages: long-lived, can divide locally','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up">${NEU(650,320)}${T(650,364,'neutrophil','t-s','style="font-size:14px;font-weight:700"')}${T(650,386,'lives ~1 day, then apoptosis','t-s','style="font-size:13px"')}</g>
</svg>`});

SC.push({title:'M1 and M2 macrophages',steps:[
 "Macrophages can be switched into two broad programs. Classical activation, called M1, is driven by interferon-gamma from T cells and by microbial products. M1 macrophages are killers: they make reactive oxygen and nitrogen species and inflammatory cytokines.",
 "Alternative activation, called M2, is driven by IL-4 and IL-13. M2 macrophages calm inflammation and promote repair and fibrosis, releasing growth factors and TGF-beta.",
 "Real tissue contains a spectrum between the two, not a clean split. But for exams, remember the pairing: interferon-gamma makes M1 killers, IL-4 and IL-13 make M2 repair cells."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two macrophage programs','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,76,360,300,'#fde8eb')}${T(210,110,'M1 · classical','t-l f-coral','style="font-size:20px"')}${MAC(210,205,1.0,'')}${PILL(210,300,'IFN-γ + microbial products','#fff','#b3243a',14)}${T(210,344,'kills microbes · inflammation','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,76,360,300,'#e3f5ea')}${T(590,110,'M2 · alternative','t-l f-teal','style="font-size:20px"')}${MAC(590,205,1.0,'')}${PILL(590,300,'IL-4 + IL-13','#fff','#1f6b3c',14)}${T(590,344,'repair · fibrosis · TGF-β','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(120,392,560,'IFN-γ → M1 killer · IL-4/IL-13 → M2 repair')}</g>
</svg>`});

SC.push({title:'What macrophages release',steps:[
 "Macrophages are chemical factories. Their cytokines include TNF, IL-1 and IL-6, which drive fever and the acute phase response, IL-8, which attracts neutrophils, and IL-12, which pushes T cells toward the Th1 type.",
 "They also release weapons that damage tissue: reactive oxygen species and lysosomal enzymes. These help kill microbes, but leaked into surrounding tissue they digest it too. That is much of the tissue destruction in chronic inflammation.",
 "And they release builders: growth factors that attract fibroblasts, grow new blood vessels and lay down collagen. One cell type, three toolkits: signal, destroy, rebuild."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Signal, destroy, rebuild','t-h2','data-s="0"')}
<g data-s="0">${MAC(400,190,1.15,'')}</g>
<g data-s="0" class="up">${CARD(20,96,220,190,'#e3ecf9','#1f4a8a','Signal',['TNF · IL-1 · IL-6','fever, acute phase','IL-8 → neutrophils','IL-12 → Th1'],14)}</g>
<g data-s="1" class="up">${CARD(290,300,220,120,'#fde8eb','#b3243a','Destroy',['reactive oxygen species','lysosomal enzymes'],14)}</g>
<g data-s="2" class="up">${CARD(560,96,220,190,'#e3f5ea','#1f6b3c','Rebuild',['growth factors','new blood vessels','fibroblasts + collagen','(TGF-β, PDGF, VEGF)'],14)}</g>
</svg>`});

SC.push({title:'The T-cell and macrophage loop',steps:[
 "Chronic inflammation keeps itself going through a loop. A macrophage presents antigen on MHC class two to a CD4 helper T cell, and releases IL-12.",
 "IL-12 drives that T cell to become a Th1 cell. The Th1 cell releases interferon-gamma, which strongly activates macrophages: more killing, more antigen presentation, more IL-12.",
 "So each side switches the other on. Other helper types tune the response: Th2 cells recruit eosinophils in allergy and parasites, and Th17 cells recruit neutrophils. But the Th1 loop is the engine of classic chronic inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'A loop that feeds itself','t-h2','data-s="0"')}
<g data-s="0">${MAC(190,220,1.2,'')}${T(190,340,'macrophage','t-s','style="font-size:15px;font-weight:700"')}
<rect x="272" y="196" width="40" height="24" rx="7" fill="#2f9e60"/>${T(292,182,'MHC II','t-s f-teal','style="font-size:13px;font-weight:700"')}
${LYM(430,212,42)}${T(430,286,'CD4 helper T cell','t-s','style="font-size:15px;font-weight:700"')}
${PILL(430,330,'IL-12 → Th1','#e8e1f4','#4a3d8f',15)}</g>
<g data-s="1" class="up"><path d="M430 150 C360 84 240 84 196 140" stroke="#d1344b" stroke-width="4" fill="none" marker-end="url(#ah)"/>
${PILL(315,92,'IFN-γ activates macrophages','#fde8eb','#b3243a',15)}
${[0,1,2].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s" cx="${560+i*34}" cy="${180+(i%2)*34}" r="7" fill="#e0a526"/>`).join('')}
${T(600,262,'more killing,','t-s','style="font-size:14px;font-weight:700"')}${T(600,284,'more IL-12','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${PILL(230,398,'Th2 → eosinophils (allergy, parasites)','#fff4d6','#7a5400',14)}${PILL(575,398,'Th17 → neutrophils','#fff4d6','#7a5400',14)}</g>
</svg>`,fx:{1:'pop'}});

SC.push(CHECK(1,[
 ['Which cells dominate chronic inflammation?','Macrophages, lymphocytes, plasma cells',"Checkpoint one. Pause and answer. First: which cells dominate chronic inflammation? The answer: macrophages, lymphocytes and plasma cells, not neutrophils."],
 ['IFN-γ makes which macrophage type?','M1, the killer',"Second: interferon-gamma switches macrophages to which program? The answer: M1, the classically activated killer. IL-4 and IL-13 make M2 repair cells."],
 ['Which cytokine makes Th1 cells?','IL-12 from macrophages',"Third: which cytokine from macrophages drives CD4 T cells to become Th1 cells? The answer: IL-12. The Th1 cells then return interferon-gamma."]]));

SC.push({title:'Granulomatous inflammation',steps:[
 "Sometimes the body cannot eliminate an agent but can fence it in. It builds a granuloma: a small, organized ball of activated macrophages. This pattern is called granulomatous inflammation.",
 "The activated macrophages in the ball are called epithelioid histiocytes. They have abundant pink cytoplasm and elongated nuclei, so packed together they look a little like epithelium, hence the name. They are not epithelial cells.",
 "Around the ball sits a cuff of lymphocytes, mostly Th1 cells. The granuloma is a truce: the agent is contained, but not destroyed."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'The granuloma: a fence, not a victory','t-h2','data-s="0"')}
<g data-s="0">${GRAN(300,245,150,true)}</g>
<g data-s="1" class="up">${PILL(610,130,'epithelioid histiocytes','#fde8eb','#b3243a',15)}${T(610,164,'activated macrophages,','t-s','style="font-size:14px"')}${T(610,186,'pink cytoplasm, packed tight','t-s','style="font-size:14px"')}
${ARR(520,150,388,198,'#d1344b')}</g>
<g data-s="2" class="up">${PILL(610,260,'lymphocyte cuff','#e3ecf9','#1f4a8a',15)}${T(610,294,'mostly Th1 cells','t-s','style="font-size:14px"')}
${ARR(520,260,448,250,'#3d7fd6')}
${PILL(610,360,'agent contained, not destroyed','#13284d','#ffd36b',14)}</g>
</svg>`});

SC.push({title:'Giant cells: Langhans vs foreign-body',steps:[
 "Inside a granuloma, some macrophages fuse into multinucleated giant cells, one big cell with many nuclei sharing the cytoplasm.",
 "In a Langhans giant cell, the nuclei line up around the edge in a horseshoe. Langhans cells are classic in tuberculosis, and also seen in sarcoidosis.",
 "In a foreign-body giant cell, the nuclei are scattered randomly through the cell. These form around indigestible material such as suture thread, talc or a splinter. Horseshoe at the edge, or scattered: that is the exam distinction."],
html:()=>{const GIANT=(x,y,lang)=>{let s=`<g transform="translate(${x} ${y})"><circle r="78" fill="#f1b3c8" stroke="#c07895" stroke-width="3"/>`;
 if(lang){for(let i=0;i<10;i++){const a=Math.PI*(0.15+i/9*1.7);s+=`<ellipse cx="${(Math.cos(a)*60).toFixed(0)}" cy="${(Math.sin(a)*60).toFixed(0)}" rx="9" ry="6" fill="#6b4f9a"/>`}}
 else{[[-38,-30],[8,-44],[42,-16],[-16,2],[30,22],[-44,28],[2,44],[48,40]].forEach(([a,b])=>{s+=`<ellipse cx="${a}" cy="${b}" rx="9" ry="6" fill="#6b4f9a"/>`})}
 return s+'</g>'};
return `<svg viewBox="0 0 800 450">
${T(400,50,'Two kinds of giant cell','t-h2','data-s="0"')}
<g data-s="0"><rect x="200" y="66" width="400" height="48" rx="18" fill="#13284d"/>${T(400,97,'macrophages fuse → many nuclei, one cell','t-l f-white','style="font-size:16px"')}</g>
<g data-s="1" class="up">${GIANT(200,240,true)}${T(200,350,'Langhans giant cell','t-l f-coral','style="font-size:18px"')}${T(200,376,'nuclei in a horseshoe at the edge','t-s','style="font-size:14px;font-weight:700"')}${T(200,398,'tuberculosis · sarcoidosis','t-s','style="font-size:14px"')}</g>
<g data-s="2" class="up">${GIANT(600,240,false)}${T(600,350,'Foreign-body giant cell','t-l','style="font-size:18px;fill:#7a5400"')}${T(600,376,'nuclei scattered randomly','t-s','style="font-size:14px;font-weight:700"')}${T(600,398,'sutures · talc · splinters','t-s','style="font-size:14px"')}</g>
</svg>`}});

SC.push({title:'Caseating vs non-caseating',steps:[
 "Granulomas come in two flavors. Caseating granulomas have a necrotic center that looks soft and cheese-like; caseous means cheese-like. The classic causes are tuberculosis and the systemic fungi: histoplasmosis, coccidioidomycosis and blastomycosis.",
 "Non-caseating granulomas have no necrotic center. Think sarcoidosis, Crohn disease, foreign bodies, berylliosis, and chronic granulomatous disease, where defective killing lets microbes persist. Cat-scratch disease is a special pattern: stellate, star-shaped granulomas with neutrophils.",
 "Exam rule: cheese-like necrosis points to infection, above all tuberculosis, until proved otherwise. No necrosis, think sarcoid and Crohn, but still exclude infection first."],
html:()=>TABLE('Caseating or not?',['Granuloma','Center','Classic causes'],[
 ['Caseating','cheese-like necrosis','tuberculosis',0],
 ['Caseating','caseous necrosis','fungi: histo, cocci, blasto',0],
 ['Non-caseating','no necrosis','sarcoidosis · Crohn disease',1],
 ['Non-caseating','no necrosis','foreign body · berylliosis · CGD',1],
 ['Stellate','star-shaped + neutrophils','cat-scratch disease (Bartonella)',1]],
 'necrosis → infection first, above all TB')});

SC.push({title:'IFN-gamma, TNF and anti-TNF drugs',steps:[
 "Two cytokines hold a granuloma together. Interferon-gamma from Th1 cells activates the macrophages into epithelioid cells, and TNF maintains the structure of the ball.",
 "That is why anti-TNF drugs such as infliximab and adalimumab, used for rheumatoid arthritis and inflammatory bowel disease, can reactivate latent tuberculosis: the granuloma dissolves and dormant bacteria escape. Patients are screened for latent TB before starting.",
 "The same logic explains inherited defects: children who cannot make or respond to IL-12 or interferon-gamma develop disseminated mycobacterial infections, for example after BCG vaccination. A MedPath addition: in chronic granulomatous disease, the oxidative burst is defective, so granulomas form around microbes that cannot be killed."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'What holds the fence up','t-h2','data-s="0"')}
<g data-s="0">${GRAN(215,240,130,true)}${PILL(215,404,'granuloma containing TB','#fde8eb','#b3243a',14)}
${PILL(560,120,'IFN-γ: activates macrophages','#e3ecf9','#1f4a8a',15)}${PILL(560,168,'TNF: maintains the structure','#fff4d6','#7a5400',15)}</g>
<g data-s="1" class="up">${ARR(430,240,490,240,'#d1344b')}${CARD(500,196,280,120,'#fde8eb','#b3243a','Anti-TNF drugs',['infliximab · adalimumab','granuloma dissolves','latent TB reactivates'],14)}
${PILL(640,352,'screen for latent TB first','#13284d','#ffd36b',14)}</g>
<g data-s="2" class="up"><rect x="30" y="392" width="440" height="44" rx="15" fill="#e3f5ea"/>${T(250,420,'MedPath: IL-12/IFN-γ defects · CGD','t-l f-teal','style="font-size:14px"')}</g>
</svg>`,fx:{1:'burst'}});

SC.push({title:'Repair, angiogenesis and fibrosis',steps:[
 "While destruction goes on, repair runs beside it. Macrophages release VEGF, which grows new small blood vessels into the area: angiogenesis. That is why chronically inflamed tissue looks red and granular.",
 "Fibroblasts lay down collagen, driven strongly by TGF-beta. Over time the loose early matrix is replaced by dense scar. The scar is strong, but it does not do the organ's job.",
 "Repeated cycles of injury and scarring distort whole organs: a cirrhotic liver, a scarred lung in silicosis, a narrowed bowel in Crohn disease. Fibrosis is often what finally causes organ failure."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Building scar while damage continues','t-h2','data-s="0"')}
<g data-s="0"><rect x="40" y="90" width="720" height="210" rx="20" fill="#f8e6ea"/>
${[0,1,2,3].map(i=>`<path d="M${90+i*60} 300 C${110+i*60} 230 ${70+i*60} 190 ${120+i*60} 120" stroke="#d1344b" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
${PILL(220,340,'VEGF → angiogenesis','#fde8eb','#b3243a',15)}</g>
<g data-s="1" class="up">${[0,1,2,3,4].map(i=>`<path d="M430 ${140+i*34} C520 ${120+i*34} 600 ${160+i*34} 720 ${136+i*34}" stroke="#c9a06a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}
${PILL(575,340,'TGF-β → fibroblasts → collagen','#fff4d6','#7a5400',14)}</g>
<g data-s="2">${PILL(180,402,'cirrhotic liver','#13284d','#fff',14)}${PILL(400,402,'scarred lung (silicosis)','#13284d','#fff',14)}${PILL(630,402,'narrowed bowel (Crohn)','#13284d','#fff',14)}</g>
</svg>`});

SC.push({title:'Whole-body effects',steps:[
 "Chronic inflammation is not only local. TNF and IL-1 act on the brain to cause fever and loss of appetite, and TNF drives muscle and fat breakdown: the wasting called cachexia, seen in tuberculosis and cancer.",
 "IL-6 tells the liver to make acute phase proteins such as CRP and serum amyloid A, and also hepcidin. Hepcidin locks iron away inside macrophages, so red cells are starved of iron: the anemia of chronic disease, with low serum iron but full iron stores.",
 "And remember the link to our amyloidosis lesson: years of high serum amyloid A can deposit as AA amyloid, mainly in the kidneys, causing nephrotic syndrome."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Effects on the whole body','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,220,'#fde8eb','#b3243a','TNF + IL-1',['fever','loss of appetite','muscle + fat breakdown','→ cachexia (wasting)'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,220,'#fff4d6','#7a5400','IL-6 → liver',['CRP + serum amyloid A','hepcidin locks iron away','→ anemia of chronic disease','low iron, full stores'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,220,'#e3ecf9','#1f4a8a','Years of SAA',['AA amyloid deposits','mainly in kidneys','→ nephrotic syndrome','(amyloidosis lesson)'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,340,500,'local fire, systemic smoke','fever · wasting · anemia · amyloid')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Cheese-like center in a granuloma?','Caseating: think TB and fungi',"Checkpoint two. Pause and answer. First: a granuloma has a cheese-like necrotic center. What is it called, and what causes it? The answer: caseating, classically tuberculosis and systemic fungi."],
 ['Why screen for TB before infliximab?','Anti-TNF dissolves granulomas',"Second: why screen for latent tuberculosis before starting infliximab? The answer: TNF maintains granulomas, so blocking it can dissolve them and reactivate dormant tuberculosis."],
 ['Low iron but full iron stores: why?','Hepcidin locks iron in macrophages',"Third: in chronic inflammation, serum iron is low but iron stores are full. Why? The answer: IL-6 raises hepcidin, which locks iron inside macrophages and starves red cell production."]]));

SC.push({title:'Summary: chronic inflammation at a glance',steps:[
 "Let's line it up. Chronic inflammation lasts weeks to years, with macrophages, lymphocytes and plasma cells, and destruction and repair happening together. Causes: persistent infection, prolonged toxin exposure, and autoimmunity.",
 "Macrophages run it: M1 killers under interferon-gamma, M2 repair cells under IL-4 and IL-13, releasing TNF, IL-1, IL-6, IL-8 and IL-12, plus enzymes, reactive oxygen and growth factors. The Th1 loop, IL-12 out and interferon-gamma back, keeps it burning.",
 "Granulomas fence off what cannot be killed: epithelioid histiocytes, giant cells, a lymphocyte cuff, held together by TNF. Caseating means tuberculosis and fungi; non-caseating means sarcoid, Crohn and foreign bodies. And the whole body feels it: fever, cachexia, anemia of chronic disease and AA amyloid."],
html:()=>TABLE('Chronic inflammation at a glance',['Piece','Key cells / signals','Remember'],[
 ['Definition','macrophages · lymphocytes · plasma','destruction + repair together',0],
 ['Causes','microbe · toxin · autoimmunity','trigger never cleared',0],
 ['Macrophage','M1 (IFN-γ) kills · M2 (IL-4/13) repairs','TNF, IL-1, IL-6, IL-8, IL-12',1],
 ['Loop','IL-12 → Th1 → IFN-γ → macrophage','self-sustaining',1],
 ['Granuloma','epithelioid + giant cells + cuff','TNF holds it; anti-TNF → TB',2],
 ['Caseating','necrotic cheese-like center','TB + systemic fungi',2],
 ['Systemic','fever · cachexia · anemia','AA amyloid in kidneys',2]],
 'fence it in, scar it over, feel it everywhere')});

const Q=[
 {q:"Which cells dominate chronic inflammation?",o:["Macrophages, lymphocytes and plasma cells","Neutrophils and edema fluid","Eosinophils and basophils"],a:0,w:"Chronic inflammation is built from long-lived cells: macrophages in the center, with lymphocytes and plasma cells around them."},
 {q:"The hallmark tissue picture of chronic inflammation is:",o:["Inflammation, destruction and repair at the same time","Edema with a neutrophil infiltrate only","Complete regeneration with no scar"],a:0,w:"Active inflammation, tissue destruction and attempted repair run together, which is why organs slowly scar."},
 {q:"Classical (M1) macrophage activation is driven by:",o:["Interferon-γ","IL-4 and IL-13","IL-10"],a:0,w:"IFN-γ from Th1 cells (plus microbial products) makes M1 killer macrophages. IL-4/IL-13 make M2 repair macrophages."},
 {q:"Which cytokine from macrophages drives Th1 differentiation?",o:["IL-12","IL-8","IL-6"],a:0,w:"Macrophage IL-12 pushes CD4 cells to Th1; Th1 cells return IFN-γ, forming a self-sustaining loop."},
 {q:"Epithelioid histiocytes are:",o:["Activated macrophages with abundant pink cytoplasm","Epithelial cells lining a granuloma","Fibroblasts that make collagen"],a:0,w:"They are macrophages activated by IFN-γ, packed so tightly they resemble epithelium. They are not epithelial cells."},
 {q:"A Langhans giant cell has:",o:["Nuclei in a horseshoe around the edge","Nuclei scattered randomly","A single huge nucleus"],a:0,w:"Langhans cells (TB, sarcoid) have peripheral horseshoe nuclei. Foreign-body giant cells have scattered nuclei."},
 {q:"Caseating granulomas are most typical of:",o:["Tuberculosis and systemic fungi","Sarcoidosis and Crohn disease","Foreign-body reactions"],a:0,w:"Cheese-like necrotic centers point to infection first: TB and fungi such as histoplasmosis."},
 {q:"Anti-TNF therapy increases the risk of:",o:["Reactivating latent tuberculosis","Developing AA amyloidosis","Neutrophil adhesion defects"],a:0,w:"TNF maintains granulomas. Blocking it can dissolve them and release dormant mycobacteria, so screen for latent TB first."},
 {q:"Anemia of chronic disease is caused mainly by:",o:["Hepcidin locking iron inside macrophages","Blood loss into the gut","Vitamin B12 deficiency"],a:0,w:"IL-6 raises hepcidin, which traps iron in macrophages: low serum iron but full iron stores."},
 {q:"Years of chronic inflammation can cause kidney failure through:",o:["AA amyloid deposition","AL amyloid from light chains","β2-microglobulin deposition"],a:0,w:"Persistently high serum amyloid A deposits as AA amyloid, mainly in the kidneys, causing nephrotic syndrome."}];
const V=[
 {t:"Cough, night sweats and weight loss",s:"A 38-year-old man has three months of cough, drenching night sweats and 8 kg weight loss. Chest imaging shows a cavitary lesion in the right upper lobe. A lymph node biopsy shows granulomas with cheese-like necrotic centers and Langhans giant cells.",q:"What is the most likely diagnosis?",o:["Tuberculosis","Sarcoidosis","Crohn disease","Berylliosis","Foreign-body reaction"],a:0,w:["Caseating granulomas with Langhans giant cells, upper-lobe cavitation and systemic wasting are classic for tuberculosis.","Sarcoid granulomas are non-caseating and usually involve both hila, not a single cavitary upper-lobe lesion.","Crohn disease affects the bowel and its granulomas are non-caseating.","Berylliosis needs occupational beryllium exposure and forms non-caseating granulomas.","Foreign-body granulomas form around material such as sutures, with scattered nuclei in giant cells."]},
 {t:"Before starting a biologic",s:"A 52-year-old woman with severe rheumatoid arthritis is about to start infliximab, an anti-TNF antibody. She feels well. Her doctor orders an interferon-γ release assay and a chest X-ray first.",q:"Why is this screening done?",o:["TNF maintains granulomas; blocking it can reactivate latent TB","Infliximab causes false-positive TB tests","TB makes infliximab stop working","The test measures infliximab levels","It screens for hepatitis B"],a:0,w:["TNF holds granulomas together. Anti-TNF therapy can dissolve them, releasing dormant mycobacteria, so latent TB is treated first.","The concern is real reactivation, not test interference.","The risk is to the patient, not to the drug's effect.","Drug levels are not measured by this assay.","Hepatitis screening is separate; this test is for tuberculosis."]},
 {t:"Dry cough and painful shins",s:"A 34-year-old woman has a dry cough, tender red nodules on both shins and blurred vision. Imaging shows enlarged lymph nodes at both lung hila. Serum calcium is high. Biopsy shows tight granulomas without necrosis, and stains for acid-fast bacilli and fungi are negative.",q:"What is the most likely diagnosis?",o:["Sarcoidosis","Tuberculosis","Histoplasmosis","Lymphoma","Cat-scratch disease"],a:0,w:["Non-caseating granulomas, bilateral hilar nodes, erythema nodosum, eye involvement and hypercalcemia fit sarcoidosis, after excluding infection.","TB granulomas usually caseate and stains may show acid-fast bacilli.","Histoplasmosis granulomas often caseate; this picture fits sarcoid better.","Lymphoma does not produce granulomas with this clinical pattern.","Cat-scratch disease causes stellate granulomas in a regional node after a scratch, usually in the arm or neck."]},
 {t:"Anemia that will not correct with iron",s:"A 67-year-old man with long-standing rheumatoid arthritis has fatigue and a hemoglobin of 9.8 g/dL. Serum iron is low, ferritin is high, and oral iron has not helped. He also has new leg swelling with heavy proteinuria.",q:"Which pair of mechanisms best explains his findings?",o:["Hepcidin trapping iron, plus AA amyloid in the kidneys","Iron deficiency from gut blood loss, plus AL amyloid","B12 deficiency, plus diabetic nephropathy","Hemolysis, plus β2-microglobulin amyloid","Marrow failure, plus minimal change disease"],a:0,w:["Chronic inflammation raises IL-6 and hepcidin, locking iron in macrophages (low iron, high ferritin), and years of high serum amyloid A deposit as AA amyloid in the kidneys, causing nephrotic syndrome.","Iron deficiency would give low ferritin, and AL amyloid needs a plasma cell clone.","Nothing suggests B12 deficiency or diabetes here.","There is no hemolysis, and β2-microglobulin amyloid follows years of dialysis.","The pattern is explained by inflammation itself, not primary marrow failure."]}];
ANIM.lesson({slug:"chronic-inflammation",audio:1,les:["p-chronic"],title:"Chronic inflammation",crumb:"Pathology · Inflammation and repair",
 lede:"Inflammation that does not stop: why it persists, the macrophage at its center, M1 and M2 programs, the Th1 loop, granulomas and giant cells, caseating versus non-caseating causes, fibrosis, and the whole-body effects.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Definition</td><td>Weeks to years; macrophages, lymphocytes, plasma cells; inflammation, destruction and repair together</td></tr>
<tr><td>Causes</td><td>Persistent infection (TB, fungi, syphilis), prolonged toxins (silica, asbestos, plaque lipid), autoimmunity (RA, IBD, asthma)</td></tr>
<tr><td>M1 macrophage</td><td>IFN-γ driven; kills microbes, inflammatory cytokines</td></tr>
<tr><td>M2 macrophage</td><td>IL-4/IL-13 driven; repair and fibrosis (TGF-β)</td></tr>
<tr><td>Macrophage products</td><td>TNF, IL-1, IL-6, IL-8, IL-12; reactive oxygen and enzymes; growth factors (VEGF, PDGF)</td></tr>
<tr><td>Th1 loop</td><td>Macrophage IL-12 → Th1 → IFN-γ → more macrophage activation</td></tr>
<tr><td>Granuloma</td><td>Epithelioid histiocytes + giant cells + lymphocyte cuff; TNF maintains it</td></tr>
<tr><td>Giant cells</td><td>Langhans: horseshoe nuclei (TB, sarcoid). Foreign-body: scattered nuclei (sutures, talc)</td></tr>
<tr><td>Caseating</td><td>Tuberculosis, systemic fungi</td></tr>
<tr><td>Non-caseating</td><td>Sarcoidosis, Crohn disease, foreign body, berylliosis, CGD; cat-scratch is stellate</td></tr>
<tr><td>Systemic</td><td>Fever, cachexia (TNF), anemia of chronic disease (hepcidin), AA amyloidosis</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Anti-TNF drugs</b> dissolve granulomas and can reactivate latent TB: screen before starting.</div>
<div class="pearl"><b>IL-12 / IFN-γ defects</b> cause disseminated mycobacterial infection, e.g. after BCG.</div>
<div class="pearl"><b>Caseating = infection first</b>, above all tuberculosis, until proved otherwise.</div></div>`,quiz:Q,cases:V});
