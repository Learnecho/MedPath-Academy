/* Animated lesson: Wound healing (MedPath Pathology, inflammation and repair). Original content. */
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
const NEU=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="20" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2.5"/><circle cx="-6" cy="-3" r="6" fill="#4a3d8f"/><circle cx="5" cy="4" r="6" fill="#4a3d8f"/><circle cx="6" cy="-7" r="5" fill="#4a3d8f"/></g>`;
const FIB=(x,y,r=0)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="34" ry="13" fill="#f7d9a8" stroke="#c9a06a" stroke-width="2"/><ellipse rx="13" ry="7" fill="#a5804a"/></g>`;
const SKIN=(gap)=>`<rect x="60" y="150" width="${340-gap/2}" height="46" rx="10" fill="#f2c9a0"/><rect x="${400+gap/2}" y="150" width="${340-gap/2}" height="46" rx="10" fill="#f2c9a0"/><rect x="60" y="196" width="680" height="130" rx="12" fill="#f8e6ea"/>`;

SC.push({title:'Regeneration or scar?',steps:[
 "When tissue is injured, the body has two ways to close the gap. Regeneration replaces the lost cells with the same kind of cells, so structure and function come back. Repair by scar fills the gap with fibrous connective tissue: strong, but it does not do the original job.",
 "Which one happens depends on the tissue and on how much of the supporting framework survives. If the basement membrane and scaffold are intact, cells can regrow along them. If the scaffold is destroyed, scar fills in.",
 "Most real wounds use a mixture: surface epithelium regenerates, while deeper tissue scars. Keep that pairing in mind for everything that follows."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two ways to close a gap','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,80,360,210,'#e3f5ea','#1f6b3c','Regeneration',['same cells replaced','structure + function return','needs intact scaffold'],15)}
${[0,1,2,3].map(i=>`<circle cx="${130+i*55}" cy="252" r="18" fill="#7fc98f" stroke="#1f8a4c" stroke-width="2"/>`).join('')}</g>
<g data-s="1" class="up">${CARD(410,80,360,210,'#fff4d6','#7a5400','Repair by scar',['fibrous tissue fills gap','strong, but no original function','scaffold destroyed'],15)}
${[0,1,2].map(i=>`<path d="M470 ${240+i*16} C540 ${224+i*16} 640 ${256+i*16} 720 ${238+i*16}" stroke="#c9a06a" stroke-width="6" fill="none" stroke-linecap="round"/>`).join('')}</g>
<g data-s="2" class="pop tb">${BAR(140,330,520,'most wounds: epithelium regenerates, depth scars')}</g>
</svg>`});

SC.push({title:'Labile, stable, permanent cells',steps:[
 "Tissues differ in how well they regenerate. Labile tissues divide continuously: skin surface, gut lining and bone marrow. Lose cells, and stem cells replace them quickly.",
 "Stable tissues rest quietly but can re-enter the cell cycle when needed: liver, kidney tubules and most glands. That is why the liver can regrow after part of it is removed.",
 "Permanent tissues have essentially left the cell cycle: neurons and cardiac muscle. A heart attack therefore heals by scar, not by new heart muscle, and lost neurons are not replaced."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Who can divide again?','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Labile',['divide continuously','skin · gut lining','bone marrow','fast replacement'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Stable',['rest, but can divide','liver · kidney tubules','glands','regrow when needed'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Permanent',['left the cell cycle','neurons','cardiac muscle','heal by scar'],14)}</g>
<g data-s="2" class="pop tb">${BAR(170,350,460,'heart attack → scar, not new muscle')}</g>
</svg>`});

SC.push({title:'The three phases',steps:[
 "Wound healing runs in three overlapping phases. First, inflammation, in the first days: clot, neutrophils, then macrophages clean the wound. Second, proliferation, over days to weeks: new vessels, fibroblasts and collagen build granulation tissue, and epithelium covers the surface.",
 "Third, remodeling, over weeks to months and beyond: collagen is reorganized and strengthened, and the scar matures and fades.",
 "The phases overlap; they are not separate boxes. But exams love the order and the main cell of each phase, so anchor it now: neutrophil and macrophage, then fibroblast and vessel, then collagen remodeling."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Inflammation → proliferation → remodeling','t-h2','data-s="0"')}
<g data-s="0"><rect x="50" y="200" width="700" height="14" rx="7" fill="#dfe5ef"/>
${[['1 · Inflammation','days','#fde8eb','#b3243a',160],['2 · Proliferation','days–weeks','#e3f5ea','#1f6b3c',400],['3 · Remodeling','weeks–months','#e3ecf9','#1f4a8a',640]].map(([a,b,bg,fg,x],i)=>`<g class="up" style="transition-delay:${(i*.15).toFixed(2)}s">${BOX(x-110,110,220,72,bg)}${T(x,140,a,'t-l','style="font-size:16px;fill:'+fg+'"')}${T(x,164,b,'t-s','style="font-size:13px"')}<circle cx="${x}" cy="207" r="12" fill="${fg}"/></g>`).join('')}</g>
<g data-s="1">${PILL(160,262,'clot · neutrophils · macrophages','#fde8eb','#b3243a',13)}${PILL(400,262,'vessels · fibroblasts · collagen','#e3f5ea','#1f6b3c',13)}${PILL(640,262,'collagen reorganized','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(150,330,500,'phases overlap — order is what exams test')}</g>
</svg>`});

SC.push({title:'Phase 1: clot and cleanup',steps:[
 "Healing starts with hemostasis. Platelets and fibrin form a clot that plugs the wound and becomes a temporary scaffold. Platelets also release growth factors that call in the repair crews.",
 "Neutrophils arrive first, within a day, to kill bacteria and clear debris. Then macrophages take over around day two to three: they finish the cleanup and, crucially, release the signals that start building.",
 "If this cleanup fails, for example with infection or dead tissue left behind, healing stalls. A clean wound is a healing wound."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'First: plug it, clean it','t-h2','data-s="0"')}
<g data-s="0">${SKIN(120)}<rect x="345" y="150" width="110" height="90" rx="14" fill="#c9505f"/>${T(400,202,'clot','t-l f-white','style="font-size:17px"')}${T(400,356,'platelets + fibrin: plug and scaffold','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${NEU(250,272)}${NEU(320,292)}${MAC(500,282,.62,'')}${T(285,340,'neutrophils day 1','t-s','style="font-size:13px"')}${T(520,340,'macrophages day 2–3','t-s','style="font-size:13px"')}</g>
<g data-s="2" class="pop tb">${BAR(150,384,500,'infection or dead tissue → healing stalls')}</g>
</svg>`});

SC.push({title:'Granulation tissue',steps:[
 "In the proliferation phase the wound fills with granulation tissue: a pink, granular, highly vascular new tissue. Under the microscope it is new small blood vessels, proliferating fibroblasts, and loose early matrix with inflammatory cells.",
 "Its red, bumpy look comes from the many new capillary loops. It bleeds easily when touched, which is a bedside clue that it is full of fragile new vessels.",
 "Granulation tissue is the foundation of the scar. As collagen accumulates, vessels regress, and it matures into pale, firm scar tissue. Do not confuse it with a granuloma: similar names, completely different things."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Granulation tissue: pink and vascular','t-h2','data-s="0"')}
<g data-s="0">${SKIN(260)}<rect x="275" y="170" width="250" height="156" rx="16" fill="#f4b5ca"/>
${[0,1,2,3].map(i=>`<path d="M${310+i*58} 326 C${330+i*58} 270 ${295+i*58} 240 ${335+i*58} 190" stroke="#d1344b" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
${FIB(340,300,-18)}${FIB(470,292,14)}</g>
<g data-s="1">${PILL(230,372,'new capillary loops → bleeds easily','#fde8eb','#b3243a',14)}${PILL(575,372,'fibroblasts + loose matrix','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="pop tb">${BAR(130,404,540,'granulation tissue ≠ granuloma')}</g>
</svg>`});

SC.push({title:'Angiogenesis: growing vessels',steps:[
 "New vessels grow mainly by sprouting from existing capillaries. Endothelial cells at the tip lead the way, following chemical signals, while cells behind them divide and form a tube.",
 "The master signal is VEGF, vascular endothelial growth factor, released by macrophages and by hypoxic tissue. FGF also promotes vessel growth, and angiopoietins help stabilize the new vessels.",
 "Without blood supply there is no healing: oxygen and nutrients cannot arrive. That is why poor circulation, from diabetes or arterial disease, is such a powerful enemy of wound closure."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sprouting new blood vessels','t-h2','data-s="0"')}
<g data-s="0"><path d="M80 300 C240 300 300 300 420 290" stroke="#d1344b" stroke-width="16" fill="none" stroke-linecap="round"/>
<path d="M420 290 C520 280 560 210 640 160" stroke="#e58aa5" stroke-width="9" fill="none" stroke-linecap="round"/>
<path d="M420 290 C510 300 580 320 680 310" stroke="#e58aa5" stroke-width="9" fill="none" stroke-linecap="round"/>
<circle cx="648" cy="154" r="13" fill="#b3243a"/>${T(648,128,'tip cell leads','t-s','style="font-size:13px;font-weight:700"')}</g>
<g data-s="1">${PILL(250,140,'VEGF: master signal','#fde8eb','#b3243a',15)}${PILL(250,192,'FGF helps · angiopoietins stabilize','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,384,560,'no blood supply, no healing')}</g>
</svg>`});

SC.push({title:'Collagen and contraction',steps:[
 "Fibroblasts lay down the early matrix, rich in type three collagen: thin, weak, and quick to make. Over weeks, type three is replaced by type one collagen, thick and strong. Remember: three early, one late.",
 "Some fibroblasts become myofibroblasts, with contractile actin bundles. They pull the wound edges together, shrinking the defect. Contraction is helpful in a skin wound, but across a joint it can limit movement.",
 "TGF-beta is the key driver here: it recruits fibroblasts, increases collagen production, and promotes myofibroblast change, while also calming inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Type III early, type I late','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,84,360,220,'#fff4d6')}${T(210,118,'Early matrix','t-l','style="font-size:18px;fill:#7a5400"')}
${[0,1,2,3].map(i=>`<path d="M70 ${160+i*30} C160 ${146+i*30} 260 ${174+i*30} 350 ${158+i*30}" stroke="#d9b84a" stroke-width="3" fill="none"/>`).join('')}
${T(210,292,'type III collagen: thin, weak, fast','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,84,360,220,'#e3f5ea')}${T(590,118,'Mature scar','t-l f-teal','style="font-size:18px"')}
${[0,1,2].map(i=>`<path d="M450 ${168+i*38} C540 ${150+i*38} 640 ${186+i*38} 730 ${166+i*38}" stroke="#1f8a4c" stroke-width="8" fill="none" stroke-linecap="round"/>`).join('')}
${T(590,292,'type I collagen: thick, strong','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${PILL(240,356,'myofibroblasts contract the wound','#e3ecf9','#1f4a8a',14)}${PILL(575,356,'TGF-β drives fibroblasts','#fde8eb','#b3243a',14)}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Main tissue filling a healing wound?','Granulation tissue',"Checkpoint one. Pause and answer. First: what pink, vascular tissue fills a healing wound in the proliferation phase? The answer: granulation tissue, new vessels plus fibroblasts in loose matrix."],
 ['Master signal for new vessels?','VEGF',"Second: which growth factor is the master signal for angiogenesis? The answer: VEGF, vascular endothelial growth factor."],
 ['Early vs late collagen types?','Type III early, type I late',"Third: which collagen comes first and which replaces it? The answer: type three early, replaced by strong type one in remodeling."]]));

SC.push({title:'Growth factors at a glance',steps:[
 "Five growth factors carry most exam questions. PDGF, from platelets and macrophages, attracts fibroblasts and smooth muscle cells. FGF drives fibroblast growth and angiogenesis.",
 "TGF-beta builds matrix and scar and suppresses inflammation. VEGF grows vessels. EGF and related factors drive epithelial cells to divide and migrate across the surface, re-covering the wound.",
 "Learn them by job, not by name: attract, grow vessels, build collagen, cover the surface. The table on screen is your map."],
html:()=>TABLE('Growth factors by job',['Factor','Main source','Job'],[
 ['PDGF','platelets, macrophages','attracts fibroblasts',0],
 ['FGF','macrophages, endothelium','fibroblasts + angiogenesis',0],
 ['TGF-β','macrophages, platelets','collagen, scar, calms inflammation',1],
 ['VEGF','macrophages, hypoxic tissue','new blood vessels',1],
 ['EGF family','platelets, macrophages','epithelium covers surface',2]],
 'attract · vessels · collagen · cover')});

SC.push({title:'Primary vs secondary intention',steps:[
 "A clean surgical cut with edges brought together heals by primary intention: minimal tissue loss, a thin scar, and fast closure. Sutures exist to create exactly this situation.",
 "A large open wound with tissue loss heals by secondary intention: much more granulation tissue, strong contraction, slower closure, and a bigger scar. Infected wounds are often left open to heal this way.",
 "Same phases in both; the difference is the size of the gap and how much new tissue must be built to fill it."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Small gap vs big gap','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,84,360,240,'#e3f5ea')}${T(210,118,'Primary intention','t-l f-teal','style="font-size:18px"')}
<rect x="70" y="160" width="130" height="34" rx="8" fill="#f2c9a0"/><rect x="220" y="160" width="130" height="34" rx="8" fill="#f2c9a0"/>
${[0,1,2].map(i=>`<line x1="${170+i*40}" y1="150" x2="${170+i*40}" y2="204" stroke="#13284d" stroke-width="3"/>`).join('')}
${T(210,248,'edges together · thin scar','t-s','style="font-size:14px;font-weight:700"')}${T(210,274,'clean surgical cut','t-s','style="font-size:14px"')}</g>
<g data-s="1" class="up">${BOX(410,84,360,240,'#fff4d6')}${T(590,118,'Secondary intention','t-l','style="font-size:18px;fill:#7a5400"')}
<rect x="440" y="160" width="80" height="34" rx="8" fill="#f2c9a0"/><rect x="660" y="160" width="80" height="34" rx="8" fill="#f2c9a0"/>
<rect x="520" y="160" width="140" height="60" rx="10" fill="#f4b5ca"/>
${T(590,248,'much granulation + contraction','t-s','style="font-size:14px;font-weight:700"')}${T(590,274,'large or infected wound','t-s','style="font-size:14px"')}</g>
<g data-s="2" class="pop tb">${BAR(170,360,460,'same phases, bigger gap')}</g>
</svg>`});

SC.push({title:'Strength of the scar',steps:[
 "A fresh wound has almost no strength of its own; sutures hold it. By about one week, when sutures often come out, the wound has only a small fraction of its final strength, which is why care is still needed.",
 "Strength climbs over weeks to months as type one collagen replaces type three and fibers align and cross-link. Even at best, a scar reaches roughly seventy to eighty percent of the original tissue strength, never one hundred.",
 "That ceiling matters: a scarred heart wall, bowel or skin is permanently weaker than the original. Remodeling improves, but it does not restore."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Strength returns slowly, never fully','t-h2','data-s="0"')}
<g data-s="0"><line x1="90" y1="340" x2="720" y2="340" stroke="#a9b3c4" stroke-width="3"/><line x1="90" y1="340" x2="90" y2="110" stroke="#a9b3c4" stroke-width="3"/>
<path d="M100 336 C220 330 300 300 420 240 C540 180 640 150 710 142" stroke="#1f8a4c" stroke-width="6" fill="none" stroke-linecap="round"/>
<line x1="90" y1="118" x2="720" y2="118" stroke="#d1344b" stroke-width="3" stroke-dasharray="8 6"/>
${T(620,104,'original strength 100%','t-s f-coral','style="font-size:13px;font-weight:700"')}
${T(400,376,'weeks → months','t-s','style="font-size:14px"')}</g>
<g data-s="1">${PILL(250,150,'~1 week: still weak','#fff4d6','#7a5400',14)}</g>
<g data-s="2">${PILL(560,196,'best scar ≈ 70–80%','#e3f5ea','#1f6b3c',15)}</g>
</svg>`});

SC.push({title:'What impairs healing',steps:[
 "Healing fails when the wound environment is wrong. Infection is the single most important local cause: bacteria consume resources and keep inflammation switched on. Dead tissue and foreign material do the same.",
 "Poor blood supply starves the wound of oxygen. Diabetes attacks on several fronts: small vessel disease, neuropathy with repeated unnoticed trauma, and impaired white cell function. That combination produces the classic diabetic foot ulcer.",
 "Systemic factors matter too: malnutrition and protein deficiency, vitamin C and zinc deficiency, steroids and other immunosuppressants, and advanced age. Smoking impairs healing through vasoconstriction and carbon monoxide."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Enemies of healing','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','In the wound',['infection (number one)','dead tissue','foreign material','keeps inflammation on'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Blood supply',['arterial disease','diabetes: vessels +','neuropathy + white cells','→ diabetic foot ulcer'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Whole body',['malnutrition, low protein','vitamin C · zinc','steroids · smoking','advanced age'],14)}</g>
<g data-s="2" class="pop tb">${BAR(190,350,420,'clean, perfused, nourished')}</g>
</svg>`});

SC.push({title:'Vitamin C and collagen chemistry',steps:[
 "Collagen strength depends on chemistry inside the fibroblast. Vitamin C is required for hydroxylation of proline and lysine residues, a step that lets collagen chains form a stable triple helix and cross-link properly.",
 "Without vitamin C, collagen is weak and wounds fail: scurvy. Gums bleed, old scars can reopen, and new wounds do not gain strength. It is a beautiful exam link between a vitamin and a structural protein.",
 "Two relatives: copper is needed by lysyl oxidase for collagen cross-linking, and zinc supports cell division and repair enzymes. But vitamin C and hydroxylation is the pairing to lock in."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Vitamin C builds strong collagen','t-h2','data-s="0"')}
<g data-s="0">${[0,1,2].map(i=>`<path d="M140 ${170+i*44} C280 ${130+i*44} 420 ${210+i*44} 560 ${166+i*44}" stroke="${['#d1344b','#3d7fd6','#1f8a4c'][i]}" stroke-width="7" fill="none" stroke-linecap="round"/>`).join('')}
${T(350,110,'collagen triple helix','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${PILL(620,180,'vitamin C → hydroxylation','#fff4d6','#7a5400',14)}${PILL(620,228,'proline + lysine','#e3ecf9','#1f4a8a',14)}${ARR(520,204,470,204,'#d9b84a')}</g>
<g data-s="2">${PILL(230,368,'no vitamin C → scurvy','#fde8eb','#b3243a',14)}${PILL(545,368,'bleeding gums · scars reopen','#fde8eb','#b3243a',13)}</g>
</svg>`});

SC.push({title:'Too much or too little repair',steps:[
 "Repair can overshoot. A hypertrophic scar is raised excess collagen that stays within the wound borders and often regresses over time. A keloid grows beyond the original wound, keeps enlarging, rarely regresses, and is more common in darker skin and after ear piercing or burns.",
 "Excess contraction causes contracture: scar shortening that limits joint movement or distorts structures, a major problem after burns. Inside the abdomen, fibrous adhesions can kink bowel.",
 "Too little repair is also dangerous: wound dehiscence, where a surgical wound bursts open, classically with a sudden gush of pink fluid, and chronic ulcers that never close. Balance is the whole game."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Overshoot and undershoot','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','Hypertrophic scar',['raised excess collagen','stays within borders','often regresses'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Keloid',['grows beyond borders','keeps enlarging','rarely regresses','darker skin · ear, burns'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Too little',['dehiscence: wound bursts','pink fluid gush','chronic ulcers','contracture limits joints'],14)}</g>
<g data-s="2" class="pop tb">${BAR(200,350,400,'balance is the whole game')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Keloid vs hypertrophic scar?','Keloid grows beyond the wound',"Checkpoint two. Pause and answer. First: how does a keloid differ from a hypertrophic scar? The answer: a keloid grows beyond the original wound borders and rarely regresses."],
 ['Best strength a scar reaches?','About 70–80% of original',"Second: what is the maximum strength a mature scar reaches? The answer: about seventy to eighty percent of the original tissue, never one hundred."],
 ['Vitamin C is needed for what step?','Hydroxylation of proline and lysine',"Third: vitamin C is required for which step in collagen synthesis? The answer: hydroxylation of proline and lysine, needed for a stable triple helix. Without it, scurvy."]]));

SC.push({title:'Summary: wound healing at a glance',steps:[
 "Line it up. Regeneration replaces like with like where scaffold and dividing cells allow; otherwise scar. Labile and stable tissues regenerate well; neurons and cardiac muscle do not.",
 "Phases: inflammation with clot, neutrophils then macrophages; proliferation with granulation tissue, VEGF-driven angiogenesis, fibroblasts and type three collagen; remodeling with type one collagen, contraction and strength up to about eighty percent.",
 "Primary intention is a small clean gap; secondary is a large open one. Infection, ischemia, diabetes, malnutrition, vitamin C deficiency and steroids impair healing; keloids, contractures and dehiscence are the failures of balance."],
html:()=>TABLE('Wound healing at a glance',['Piece','Key cells / signals','Remember'],[
 ['Regeneration','labile + stable tissues','permanent: neurons, heart',0],
 ['Inflammation','clot · neutrophils · macrophages','cleanup first',0],
 ['Proliferation','granulation tissue · VEGF','vessels + fibroblasts',1],
 ['Collagen','type III early → type I late','TGF-β drives scar',1],
 ['Strength','remodeling over months','best ≈ 70–80%',2],
 ['Impaired by','infection · ischemia · diabetes','vitamin C, steroids, smoking',2],
 ['Overshoot','keloid beyond borders','contracture, dehiscence',2]],
 'clean it, fill it, strengthen it')});

const Q=[
 {q:"Granulation tissue consists mainly of:",o:["New capillaries, fibroblasts and loose matrix","Epithelioid histiocytes and giant cells","Dense type I collagen with few vessels"],a:0,w:"Granulation tissue is pink, vascular new tissue: capillary loops, proliferating fibroblasts and loose early matrix. It is not a granuloma."},
 {q:"The master growth factor for angiogenesis is:",o:["VEGF","PDGF","EGF"],a:0,w:"VEGF, from macrophages and hypoxic tissue, drives endothelial sprouting. PDGF attracts fibroblasts; EGF covers the surface."},
 {q:"Early wound matrix is rich in which collagen?",o:["Type III, later replaced by type I","Type I, later replaced by type III","Type II throughout"],a:0,w:"Type III is thin and fast; remodeling replaces it with thick, strong type I. Three early, one late."},
 {q:"Which cells contract the wound?",o:["Myofibroblasts","Neutrophils","Endothelial cells"],a:0,w:"Myofibroblasts have contractile actin bundles and pull wound edges together, especially in secondary intention."},
 {q:"A mature scar reaches at most about:",o:["70–80% of original strength","100% of original strength","30% of original strength"],a:0,w:"Even after months of remodeling, scar strength plateaus around 70–80% of unwounded tissue."},
 {q:"Healing by secondary intention differs by:",o:["More granulation tissue, contraction and a larger scar","No inflammatory phase","Edges sutured together"],a:0,w:"Large open wounds must fill a bigger gap: more granulation tissue, stronger contraction, slower closure, bigger scar."},
 {q:"Vitamin C deficiency impairs healing because it is needed for:",o:["Hydroxylation of proline and lysine in collagen","Cross-linking by lysyl oxidase","Platelet aggregation"],a:0,w:"Vitamin C enables prolyl/lysyl hydroxylation for a stable triple helix. Deficiency causes scurvy. Lysyl oxidase needs copper."},
 {q:"A keloid is distinguished from a hypertrophic scar by:",o:["Growth beyond the original wound borders","Staying within the wound borders","Regressing quickly"],a:0,w:"Keloids extend beyond the wound, keep enlarging and rarely regress; hypertrophic scars stay within borders."},
 {q:"The most important local cause of impaired healing is:",o:["Infection","Advanced age","Zinc deficiency"],a:0,w:"Infection keeps inflammation switched on and consumes resources; it is the classic number-one local factor."},
 {q:"Cardiac muscle heals after infarction by:",o:["Scar formation, because it is permanent tissue","Regeneration of new myocytes","Hyperplasia of remaining myocytes"],a:0,w:"Cardiomyocytes have left the cell cycle, so lost muscle is replaced by fibrous scar."}];
const V=[
 {t:"Foot ulcer that will not close",s:"A 63-year-old man with long-standing diabetes has a painless ulcer under the ball of his foot for four months. Pulses are weak, sensation is reduced, and the wound base is pale with little granulation tissue.",q:"Which combination best explains the poor healing?",o:["Ischemia, neuropathy with repeated trauma, impaired white cell function","Vitamin C deficiency alone","Excess TGF-β causing keloid","Primary intention healing","Copper deficiency"],a:0,w:["Diabetes impairs healing on three fronts: small vessel ischemia, neuropathy so trauma goes unnoticed, and defective leukocyte function.","Scurvy causes bleeding gums and reopening scars, not this painless pressure ulcer pattern.","Keloid is excess scar, the opposite problem.","This open chronic ulcer is failing secondary intention, not primary.","Copper affects lysyl oxidase, but the diabetic triad explains this case."]},
 {t:"Ear piercing lump",s:"A 24-year-old woman develops a firm, raised lump at an ear piercing site. Over a year it grows well beyond the piercing hole, itches, and does not shrink. A previous excision was followed by an even larger lump.",q:"What is the most likely diagnosis?",o:["Keloid","Hypertrophic scar","Granuloma","Abscess","Contracture"],a:0,w:["Growth beyond the original wound, continued enlargement, recurrence after excision and an ear site are classic for keloid.","Hypertrophic scars stay within wound borders and often regress.","Granulomas are balls of epithelioid macrophages, not excess collagen masses like this.","There is no pain, pus or acute inflammation to suggest abscess.","Contracture is scar shortening limiting movement, not a growing lump."]},
 {t:"Wound bursts after coughing",s:"Six days after abdominal surgery, a malnourished patient on steroids feels a pop while coughing, with a sudden gush of pink fluid from the incision. The wound edges have separated.",q:"What has happened, and why was he at risk?",o:["Dehiscence; steroids and malnutrition impaired collagen deposition","Keloid formation; excess collagen","Secondary intention; normal healing","Hematoma; platelet failure","Contracture; myofibroblast excess"],a:0,w:["Wound dehiscence classically presents around a week after surgery with pink serosanguineous discharge; steroids and malnutrition weaken collagen formation.","Keloids are slow excess scar, not sudden separation.","Separation with a fluid gush is a complication, not normal secondary healing.","A hematoma would be a blood collection, not wound separation with pink fluid.","Contracture develops over weeks to months and limits movement."]},
 {t:"Bleeding gums and reopening scar",s:"A 41-year-old man who eats almost no fruits or vegetables has bleeding swollen gums, bruising around hair follicles, and an old surgical scar that has begun to split open. New cuts heal very slowly.",q:"Which defect explains his findings?",o:["Vitamin C deficiency impairing collagen hydroxylation","Zinc deficiency impairing taste","Vitamin D deficiency impairing bone","Iron deficiency impairing hemoglobin","Copper excess impairing vessels"],a:0,w:["Scurvy: without vitamin C, proline and lysine hydroxylation fails, collagen is unstable, so gums bleed and scars reopen.","Zinc deficiency affects taste and healing modestly, but not this picture.","Vitamin D deficiency causes bone disease, not scar failure.","Iron deficiency causes anemia, not reopening scars.","Copper is needed for cross-linking; excess does not cause scurvy."]}];
ANIM.lesson({slug:"wound-healing",audio:1,les:["p-repair"],title:"Wound healing",crumb:"Pathology · Inflammation and repair",
 lede:"How wounds close: regeneration versus scar, labile/stable/permanent tissues, the three phases, granulation tissue, angiogenesis, collagen types, growth factors, primary versus secondary intention, scar strength, impaired healing, vitamin C, keloids and dehiscence.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Regeneration vs scar</td><td>Same cells back if scaffold intact; otherwise fibrous scar (strong, no original function)</td></tr>
<tr><td>Cell types</td><td>Labile (skin, gut, marrow) · stable (liver, kidney) · permanent (neurons, cardiac muscle → scar)</td></tr>
<tr><td>Inflammation</td><td>Clot (platelets + fibrin), neutrophils day 1, macrophages day 2–3 direct repair</td></tr>
<tr><td>Proliferation</td><td>Granulation tissue: new capillaries + fibroblasts + loose matrix; bleeds easily</td></tr>
<tr><td>Angiogenesis</td><td>VEGF master signal; FGF helps, angiopoietins stabilize</td></tr>
<tr><td>Collagen</td><td>Type III early → type I late; TGF-β drives fibroblasts and scar</td></tr>
<tr><td>Contraction</td><td>Myofibroblasts pull edges together; excess → contracture</td></tr>
<tr><td>Growth factors</td><td>PDGF attracts · FGF fibroblasts/vessels · TGF-β collagen · VEGF vessels · EGF surface cover</td></tr>
<tr><td>Intention</td><td>Primary: small clean gap, thin scar. Secondary: large open, much granulation + contraction</td></tr>
<tr><td>Strength</td><td>Slow rise over months; best scar ≈ 70–80% of original</td></tr>
<tr><td>Impaired healing</td><td>Infection first; ischemia, diabetes, malnutrition, vitamin C/zinc, steroids, smoking, age</td></tr>
<tr><td>Overshoot</td><td>Hypertrophic scar within borders; keloid beyond borders, rarely regresses</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Granulation tissue ≠ granuloma.</b> One is healing tissue; the other is a ball of epithelioid macrophages.</div>
<div class="pearl"><b>Vitamin C</b> hydroxylates proline/lysine for stable collagen; deficiency = scurvy, scars reopen.</div>
<div class="pearl"><b>Dehiscence</b> around day 6–7 with pink fluid gush: think steroids, malnutrition, infection, coughing strain.</div></div>`,quiz:Q,cases:V});
