/* Animated lesson: acute-inflammation-3 (MedPath Pathology). Original content. */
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

SC.push({title:'After the neutrophils: macrophages',steps:[
 "Neutrophils arrive first and peak in the first day. Then macrophages take over, peaking about two to three days after inflammation begins.",
 "Macrophages come from monocytes in the blood. They leave the vessel by the same steps as neutrophils: rolling, adhesion, transmigration and chemotaxis.",
 "They eat microbes and debris, and kill using enzymes in their lysosomes. But their most important job is to decide what happens next."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Macrophages follow the neutrophils','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(80 330)"><path d="M0 0 H640 M0 0 V-230" stroke="#a9b3c4" stroke-width="2"/><path d="M0 -6 C40 -200 90 -210 150 -120 C200 -50 260 -20 640 -14" stroke="#8a74b8" stroke-width="5" fill="none"/>
<path d="M0 -4 C120 -10 160 -100 260 -190 C330 -220 420 -170 640 -90" stroke="#3d7fd6" stroke-width="5" fill="none"/>
${T(120,-210,'neutrophils (day 1)','t-s','style="font-size:14px;font-weight:700;fill:#4a3d8f"')}${T(320,-226,'macrophages (day 2–3)','t-s','style="font-size:14px;font-weight:700;fill:#1f4a8a"')}${T(320,30,'time','t-s','style="font-size:13px"')}</g></g>
<g data-s="1" class="up">${PILL(400,382,'monocyte → macrophage · same 4 steps out of the vessel','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2" class="pop tb">${BAR(160,404,480,'eat · kill · then decide what happens next')}</g>
</svg>`});

SC.push({title:'Macrophages direct the outcome',steps:[
 "Macrophages release cytokines that steer inflammation down one of four roads.",
 "Road one: resolution and healing. Anti-inflammatory signals, IL-10 and TGF-beta, switch the reaction off, and the tissue repairs.",
 "Road two: continued acute inflammation. Macrophages release IL-8, a strong neutrophil attractant, calling in more neutrophils.",
 "Road three: an abscess. If the debris can't be cleared, macrophages release fibrogenic growth factors and cytokines that wall it off with fibrous tissue. Road four: chronic inflammation, when macrophages present antigen to CD4 helper T cells, and lymphocytes take over."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Four roads from the macrophage','t-h2','data-s="0"')}
<g data-s="0">${MAC(400,160,1.1,'')}</g>
${[['Resolution + healing','IL-10, TGF-β switch it off','#e3f5ea','#1f6b3c',120,1],['More acute inflammation','IL-8 calls neutrophils','#e8e1f4','#4a3d8f',310,2],['Abscess','fibrosis walls it off','#fff4d6','#7a5400',500,3],['Chronic inflammation','CD4 helper T cells','#fde8eb','#b3243a',690,3]].map(([a,b,bg,fg,x,s])=>`<g data-s="${s}" class="up">${ARR(400,220,x,268,'#a9b3c4')}<rect x="${x-88}" y="276" width="176" height="120" rx="18" fill="${bg}"/>${T(x,312,a.split(' ').slice(0,2).join(' '),'t-l','style="font-size:16px;fill:'+fg+'"')}${a.split(' ').length>2?T(x,334,a.split(' ').slice(2).join(' '),'t-l','style="font-size:16px;fill:'+fg+'"'):''}${T(x,368,b,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}
</svg>`});

SC.push({title:'Resolution and healing',steps:[
 "In the best outcome, the trigger is cleared. Macrophages release IL-10 and TGF-beta, which calm the inflammatory cells.",
 "Leftover neutrophils die by apoptosis and are eaten. Fluid is drained by lymphatics.",
 "The tissue is then repaired, either by regeneration of the same cells or by scarring, which we'll cover in the lesson on repair."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Resolution: switching inflammation off','t-h2','data-s="0"')}
<g data-s="0">${MAC(200,220,1.2,'')}${PILL(200,340,'IL-10 · TGF-β','#e3f5ea','#1f6b3c',17)}</g>
<g data-s="1" class="up">${[0,1,2].map(i=>`<g transform="translate(${430+i*60} 180)"><circle r="${16-i*3}" fill="#e8e1f4" stroke="#8a74b8" stroke-width="2" opacity="${1-i*.3}"/></g>`).join('')}${T(490,226,'neutrophils: apoptosis','t-s','style="font-size:14px;font-weight:700"')}
<path d="M420 280 C480 260 540 300 600 280 S700 260 740 280" stroke="#9fc3ea" stroke-width="10" fill="none"/>${T(580,316,'lymphatics drain the fluid','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(140,370,520,'repair: regeneration or scar','see: tissue repair lesson')}</g>
</svg>`});

SC.push({title:'Abscess',steps:[
 "An abscess forms when neutrophils and their enzymes liquefy tissue, but the cause can't be cleared, often a pyogenic bacterium such as Staphylococcus aureus.",
 "The center is pus: dead neutrophils, liquefied tissue and bacteria. Around it, macrophages release fibrogenic growth factors that lay down a fibrous wall.",
 "The wall keeps the infection in, but it also keeps antibiotics out. So abscesses usually need to be drained."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Abscess: walled-off pus','t-h2','data-s="0"')}
<g transform="translate(250 240)"><g data-s="2"><circle r="140" fill="none" stroke="#c9a06a" stroke-width="22"/>${Array.from({length:18},(_,i)=>{const a=i*.35;return `<path d="M${(Math.cos(a)*132).toFixed(0)} ${(Math.sin(a)*132).toFixed(0)} L${(Math.cos(a)*148).toFixed(0)} ${(Math.sin(a)*148).toFixed(0)}" stroke="#a5804a" stroke-width="3"/>`}).join('')}</g>
<g data-s="0"><circle r="118" fill="#f6e7a8" stroke="#d9b84a" stroke-width="3"/>${Array.from({length:16},(_,i)=>{const a=i*.39,r=40+(i%3)*24;return `<g transform="translate(${(Math.cos(a)*r).toFixed(0)} ${(Math.sin(a)*r).toFixed(0)})"><circle r="11" fill="#efe1b0" stroke="#c9a85a"/><circle cx="-3" cy="-2" r="3" fill="#8a7a5a"/><circle cx="3" cy="2" r="3" fill="#8a7a5a"/></g>`}).join('')}${T(0,6,'pus','t-l','style="font-size:22px;fill:#7a5400"')}</g></g>
<g data-s="0" class="up">${PILL(590,110,'S. aureus (pyogenic)','#fde8eb','#b3243a',15)}</g>
<g data-s="1" class="up">${PILL(590,170,'dead neutrophils + liquefied tissue','#fff4d6','#7a5400',14)}${PILL(590,214,'macrophages → fibrous wall','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="pop tb"><rect x="440" y="290" width="320" height="100" rx="18" fill="#13284d"/>${T(600,326,'wall keeps antibiotics out','t-l f-white','style="font-size:17px"')}${T(600,358,'treatment: drain it','t-s','style="font-size:15px;font-weight:700;fill:#ffd36b"')}</g>
</svg>`});

SC.push({title:'When inflammation becomes chronic',steps:[
 "If the trigger persists, macrophages present antigen on MHC class II to CD4 helper T cells. The helper T cells release cytokines that bring in lymphocytes and plasma cells.",
 "That's the switch to chronic inflammation: lymphocytes and plasma cells instead of neutrophils, often with fibrosis and new blood vessels. It's the subject of the next section, chronic inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'The handoff to chronic inflammation','t-h2','data-s="0"')}
<g data-s="0">${MAC(180,220,1.2,'')}<rect x="260" y="200" width="36" height="22" rx="6" fill="#2f9e60"/>${T(278,186,'MHC II','t-s f-teal','style="font-size:13px;font-weight:700"')}
<g transform="translate(400 212)"><circle r="44" fill="#a7c4ec" stroke="#5a86c4" stroke-width="3"/><circle r="26" fill="#3d5aa8"/></g>${T(400,286,'CD4 helper T cell','t-s','style="font-size:14px;font-weight:700"')}
${[0,1,2,3].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s" cx="${470+i*24}" cy="${190+(i%2)*30}" r="6" fill="#e0a526"/>`).join('')}</g>
<g data-s="1" class="up">${[0,1,2,3,4].map(i=>`<g transform="translate(${600+(i%3)*50} ${170+Math.floor(i/3)*60})"><circle r="16" fill="#a7c4ec" stroke="#5a86c4" stroke-width="2"/><circle r="10" fill="#3d5aa8"/></g>`).join('')}${T(650,300,'lymphocytes + plasma cells','t-s','style="font-size:14px;font-weight:700"')}
${BAR(160,350,480,'chronic inflammation','next section: Pathoma 2.2')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['When do macrophages peak in acute inflammation?','About 2–3 days in',"Checkpoint. Pause and answer. First: when do macrophages peak after inflammation begins? The answer: about two to three days, after the neutrophils."],
 ['Which cytokines switch inflammation off?','IL-10 and TGF-β',"Second: which two cytokines from macrophages switch inflammation off? The answer: IL-10 and TGF-beta."],
 ['Why must most abscesses be drained?','Fibrous wall keeps antibiotics out',"Third: why do most abscesses need to be drained? The answer: the fibrous wall keeps antibiotics from reaching the infection."]]));

SC.push({title:'Summary: outcomes of acute inflammation',steps:[
 "To sum up. Neutrophils arrive first, macrophages peak at two to three days. Macrophages eat, kill and then steer the outcome.",
 "IL-10 and TGF-beta lead to resolution and healing. IL-8 brings in more neutrophils. Fibrogenic factors wall off an abscess. And antigen presentation to CD4 helper T cells starts chronic inflammation."],
html:()=>TABLE('Outcomes of acute inflammation',['Outcome','Macrophage signal','Result'],[
 ['Resolution','IL-10, TGF-β','inflammation off, repair',0],['More acute','IL-8','more neutrophils',0],['Abscess','fibrogenic growth factors','pus walled off; drain',1],['Chronic','MHC II → CD4 T cells','lymphocytes, plasma cells',1]],'neutrophils first · macrophages at 2–3 days')});

const Q=[
 {q:"Macrophages in acute inflammation peak at about:",o:["2–3 days","1 hour","2 weeks"],a:0,w:"Neutrophils come first, in the first day; macrophages take over at 2–3 days."},
 {q:"Tissue macrophages are derived from:",o:["Blood monocytes","Neutrophils","Plasma cells"],a:0,w:"Monocytes leave the blood by the same steps as neutrophils and become macrophages."},
 {q:"Macrophages kill ingested microbes mainly with:",o:["Lysosomal enzymes","Perforin","Complement C5b–C9"],a:0,w:"Phagocytosed material is destroyed by enzymes in lysosomes."},
 {q:"Which pair of cytokines promotes resolution?",o:["IL-10 and TGF-β","IL-1 and TNF","IL-8 and LTB4"],a:0,w:"IL-10 and TGF-β are anti-inflammatory and switch the reaction off."},
 {q:"Macrophages call in more neutrophils by releasing:",o:["IL-8","IL-10","TGF-β"],a:0,w:"IL-8 is a strong neutrophil chemoattractant."},
 {q:"An abscess is walled off by:",o:["Fibrosis driven by macrophage growth factors","Granulomas of epithelioid cells","Amyloid deposits"],a:0,w:"Fibrogenic growth factors and cytokines lay down a fibrous wall around the pus."},
 {q:"The most common cause of a skin abscess is:",o:["Staphylococcus aureus","Mycobacterium tuberculosis","Candida albicans"],a:0,w:"S. aureus is a classic pyogenic (pus-forming) bacterium."},
 {q:"The switch to chronic inflammation begins when macrophages:",o:["Present antigen on MHC II to CD4 helper T cells","Undergo apoptosis","Release IL-10"],a:0,w:"Helper T cells then recruit lymphocytes and plasma cells."},
 {q:"Chronic inflammation is characterized by:",o:["Lymphocytes and plasma cells","Neutrophils and edema only","Eosinophils only"],a:0,w:"Chronic inflammation brings lymphocytes and plasma cells, often with fibrosis."},
 {q:"After the inflammatory trigger is cleared, neutrophils:",o:["Undergo apoptosis","Become macrophages","Return to the bone marrow"],a:0,w:"They die by apoptosis and are eaten by macrophages, without further inflammation."}];
const V=[
 {t:"A painful lump",s:"A 34-year-old man has a hot, tender, fluctuant swelling on his thigh that has grown over 5 days despite oral antibiotics. Ultrasound shows a fluid collection with a thick rim.",q:"What is the best next step?",o:["Incision and drainage","Switch to a different oral antibiotic only","Start corticosteroids","Excisional biopsy for cancer","Observe for 2 more weeks"],a:0,w:["This is an abscess: the fibrous wall keeps antibiotics out, so drainage is the main treatment.","Antibiotics alone often fail because they can't penetrate the wall.","Steroids would worsen the infection.","Nothing suggests cancer.","Waiting lets the abscess enlarge."]},
 {t:"Day three of pneumonia",s:"A 45-year-old woman is in hospital with bacterial pneumonia. A sample taken on day 1 showed mostly neutrophils. A sample on day 3 shows many large cells with abundant cytoplasm that have engulfed debris.",q:"Which cells predominate on day 3?",o:["Macrophages","Neutrophils","Eosinophils","Plasma cells","Mast cells"],a:0,w:["Macrophages, from blood monocytes, peak 2–3 days into acute inflammation and clean up debris.","Neutrophils peak in the first day.","Eosinophils feature in allergy and parasites.","Plasma cells mark chronic inflammation.","Mast cells release histamine early; they aren't the day-3 cleanup cells."]},
 {t:"It just won't settle",s:"A 52-year-old man has had a draining wound over his shin bone for 3 months after a fracture. A biopsy shows lymphocytes, plasma cells, fibrosis and new blood vessels.",q:"What type of inflammation is present now?",o:["Chronic inflammation","Acute inflammation","An early abscess only","Resolution","Fibrinoid necrosis"],a:0,w:["Persistent stimulus → macrophages present antigen to CD4 helper T cells → lymphocytes, plasma cells and fibrosis: chronic inflammation.","Acute inflammation is neutrophils and edema.","An abscess is a walled-off pus collection; this shows lymphocytes and plasma cells.","Resolution would mean the inflammation has stopped.","Fibrinoid necrosis affects vessel walls."]}];
ANIM.lesson({slug:"acute-inflammation-3",audio:1,les:["p-acute","p-mediators"],title:"Acute inflammation 3: macrophages and outcomes",crumb:"Pathology · Inflammation and repair",
 lede:"What happens after the neutrophils: macrophages arrive, clean up and steer the outcome toward healing, more inflammation, an abscess or chronic inflammation.",
 recap:`<table class="tbl"><thead><tr><th>Outcome</th><th>Macrophage signal</th><th>Result</th></tr></thead><tbody>
<tr><td>Resolution and healing</td><td>IL-10, TGF-β</td><td>Inflammation switched off; repair</td></tr>
<tr><td>Continued acute inflammation</td><td>IL-8</td><td>More neutrophils</td></tr>
<tr><td>Abscess</td><td>Fibrogenic growth factors, cytokines</td><td>Pus walled off by fibrosis; drain</td></tr>
<tr><td>Chronic inflammation</td><td>Antigen on MHC II → CD4 helper T cells</td><td>Lymphocytes and plasma cells</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Timing:</b> neutrophils first (day 1); macrophages peak at 2–3 days.</div>
<div class="pearl"><b>Macrophages:</b> from monocytes; same exit steps as neutrophils; kill with lysosomal enzymes.</div></div>`,quiz:Q,cases:V});
