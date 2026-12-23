/* Animated lesson: Primary hemostasis (MedPath Pathology, hemostasis). Original content. */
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
const PLT=(x,y,r=26)=>`<g transform="translate(${x} ${y})"><ellipse rx="${r}" ry="${r*.72}" fill="#f4b5ca" stroke="#b3243a" stroke-width="2.5"/><circle cx="${-r*.3}" cy="0" r="3.5" fill="#b3243a"/><circle cx="${r*.25}" cy="${-r*.2}" r="3" fill="#b3243a"/><circle cx="${r*.1}" cy="${r*.28}" r="2.6" fill="#b3243a"/></g>`;

SC.push({title:'The first plug: platelets',steps:[
 "When a vessel is cut, the first response is vasoconstriction, and then primary hemostasis: platelets stick to the injury, switch on, and clump together into a platelet plug. It forms within minutes and seals small vessels.",
 "That plug is fast but fragile. Secondary hemostasis, the coagulation cascade, then lays fibrin through it to make the clot strong and durable. This lesson is the platelet half of the story.",
 "Keep the clinical clue in mind from the start: when primary hemostasis fails, bleeding is immediate and mucocutaneous, from skin and mucous membranes. When clotting factors fail, bleeding is deep and delayed."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Primary hemostasis: the platelet plug','t-h2','data-s="0"')}
<g data-s="0">${BOX(70,190,660,90,'#f8e6ea')}${BOX(360,190,80,90,'#fff')}${T(400,310,'injured vessel wall','t-s','style="font-size:14px;font-weight:700"')}
${PLT(150,235)}${PLT(235,220)}${PLT(565,220)}${PLT(650,235)}${PLT(400,235,30)}</g>
<g data-s="1">${PILL(230,140,'minutes: platelet plug','#fde8eb','#b3243a',14)}${PILL(565,140,'then: fibrin strengthens it','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'platelet failure = immediate skin and mucosal bleeding')}</g>
</svg>`});

SC.push({title:'Step 1: adhesion',steps:[
 "Injury strips away endothelium and exposes collagen in the vessel wall. Von Willebrand factor, made by endothelium and megakaryocytes, binds that exposed collagen and stretches out in the flowing blood like a rope.",
 "Platelets catch the rope with a surface receptor called glycoprotein Ib. That von Willebrand factor to glycoprotein Ib bond is adhesion, and it works even under high shear stress in small arteries.",
 "Adhesion is the tether, not the final clump. If von Willebrand factor or glycoprotein Ib is missing, platelets sweep past the injury and the plug never gets started. Remember the pair: von Willebrand factor plus glycoprotein Ib equals adhesion."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Adhesion: vWF catches platelets by GPIb','t-h2','data-s="0"')}
<g data-s="0">${BOX(60,300,680,64,'#fff4d6')}${T(400,338,'exposed collagen','t-s','style="font-size:15px;font-weight:700"')}
${[180,320,460,600].map(x=>`<path d="M${x} 300 q14 -44 44 -58" fill="none" stroke="#7a5400" stroke-width="5" stroke-linecap="round"/>`).join('')}
${T(400,392,'von Willebrand factor (vWF) ropes','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PLT(238,205,34)}${PLT(378,205,34)}${PLT(518,205,34)}${PLT(658,205,34)}
${T(400,128,'platelet GPIb receptor grabs vWF','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(170,404,460,'vWF + GPIb = adhesion')}</g>
</svg>`});

SC.push({title:'Step 2: activation',steps:[
 "Stuck platelets now switch on. They change shape, extend sticky projections, and release granule contents, above all ADP, which recruits more platelets through the P2Y12 receptor. This is why clopidogrel, a P2Y12 blocker, prevents clots.",
 "Activated platelets also make thromboxane A2 from arachidonic acid using the enzyme cyclooxygenase-1. Thromboxane is a powerful recruiter and vasoconstrictor. Aspirin irreversibly blocks cyclooxygenase-1 for the life of the platelet.",
 "ADP and thromboxane A2 are the two great amplifiers. Each activated platelet calls in its neighbors, so a few adherent platelets rapidly become a crowd at the injury."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Activation: ADP and thromboxane recruit','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','ADP → P2Y12',['dense granules release ADP','recruits more platelets','blocked by clopidogrel'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Thromboxane A2',['arachidonic acid → COX-1','recruiter + vasoconstrictor','blocked by aspirin'],14)}</g>
<g data-s="2">${PLT(250,372,24)}${PLT(340,362,24)}${PLT(430,372,24)}${PLT(520,362,24)}${T(400,420,'each platelet calls in its neighbors','t-s','style="font-size:14px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Step 3: aggregation',steps:[
 "Activation changes the platelet surface receptor glycoprotein IIb/IIIa into its high-affinity form. Now it can bind fibrinogen, and fibrinogen is a two-ended bridge: one molecule links two platelets together.",
 "Thousands of these bridges produce aggregation, the platelet clump that plugs the hole. Drugs that block glycoprotein IIb/IIIa, such as abciximab, are among the most potent antiplatelet agents we have.",
 "Adhesion, activation, aggregation: three steps, three receptor stories. Glycoprotein Ib for adhesion, ADP and thromboxane for activation, glycoprotein IIb/IIIa with fibrinogen for aggregation. Every disorder in this lesson breaks one of these."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Aggregation: fibrinogen bridges GPIIb/IIIa','t-h2','data-s="0"')}
<g data-s="0">${PLT(220,215,42)}${PLT(580,215,42)}
<line x1="268" y1="200" x2="532" y2="200" stroke="#1f4a8a" stroke-width="7" stroke-linecap="round"/>
<line x1="268" y1="232" x2="532" y2="232" stroke="#1f4a8a" stroke-width="7" stroke-linecap="round"/>
${T(400,172,'fibrinogen bridges','t-s','style="font-size:15px;font-weight:700"')}
${T(220,300,'GPIIb/IIIa','t-s','style="font-size:14px;font-weight:700"')}${T(580,300,'GPIIb/IIIa','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,345,'abciximab blocks GPIIb/IIIa','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2" class="pop tb">${BAR(140,388,520,'adhesion → activation → aggregation')}</g>
</svg>`});

SC.push({title:'How platelet bleeding looks',steps:[
 "Platelet-type bleeding is mucocutaneous: petechiae and purpura on the skin, nosebleeds, bleeding gums, heavy menstrual bleeding, and oozing from cuts that starts immediately. Small vessels everywhere leak because no plug seals them.",
 "Contrast that with clotting factor deficiency: deep muscle hematomas and bleeding into joints, often delayed after injury. The pattern of bleeding localizes the defect before any lab returns.",
 "Petechiae in particular point at platelets: tiny pinpoint hemorrhages that do not blanch. Deep joint bleeding almost never comes from a platelet problem. Pattern first, then tests."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mucocutaneous bleeding = platelet problem','t-h2','data-s="0"')}
<g data-s="0">${[['petechiae + purpura',200,150],['epistaxis',400,150],['bleeding gums',600,150],['heavy menses',300,222],['immediate oozing',520,222]].map(([t,x,y])=>PILL(x,y,t,'#fde8eb','#b3243a',14)).join('')}</g>
<g data-s="1" class="up">${CARD(170,268,460,96,'#e3ecf9','#1f4a8a','Not platelet-type',['deep hematomas · hemarthrosis · delayed bleeding'],14)}</g>
<g data-s="2" class="pop tb">${BAR(170,392,460,'petechiae point at platelets')}</g>
</svg>`});

SC.push({title:'Testing primary hemostasis',steps:[
 "Start with the platelet count, normally about 150,000 to 400,000 per microliter, and look at the blood smear: how many platelets, how big, and whether red cells are fragmented. The count separates too few platelets from platelets that do not work.",
 "The classic functional test is bleeding time, and its modern cousin is the platelet function analyzer closure time. Both prolong when platelets are few or dysfunctional, and in von Willebrand disease. They are screening tools, not specific diagnoses.",
 "Crucially, PT and PTT, which test clotting factors, are usually normal in pure platelet disorders. The one overlap is von Willebrand disease, because von Willebrand factor also carries factor VIII, so the PTT may prolong."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Count, smear, function — PT/PTT usually normal','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Platelet count + smear',['150,000–400,000/µL','number and size','schistocytes?'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bleeding time / PFA',['platelet function screen','prolonged if few,','dysfunctional, or vWD'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','PT / PTT',['usually normal','exception: vWD may','prolong PTT via FVIII'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'few platelets, or platelets that fail?')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Adhesion pair: vWF binds which receptor?','Glycoprotein Ib (GPIb)',"Checkpoint one. Pause and answer. First: von Willebrand factor tethers platelets to collagen through which platelet receptor? The answer: glycoprotein Ib. That bond is adhesion, and it holds under high shear."],
 ['Aspirin and clopidogrel block what?','COX-1/TXA2 and P2Y12/ADP',"Second: aspirin and clopidogrel each block one amplifier. Which? The answer: aspirin irreversibly blocks cyclooxygenase-1, stopping thromboxane A2; clopidogrel blocks the P2Y12 ADP receptor."],
 ['Aggregation bridge and receptor?','Fibrinogen bridging GPIIb/IIIa',"Third: what physically links platelets in aggregation? The answer: fibrinogen bridging activated glycoprotein IIb/IIIa receptors on neighboring platelets."]]));

SC.push({title:'Platelet disorders at a glance',steps:[
 "Organize every platelet disorder by mechanism. Too few platelets: immune destruction in ITP, consumption in TTP, HUS and HIT, or underproduction in marrow failure. Enough platelets that do not work: receptor defects, von Willebrand disease, aspirin and uremia.",
 "The count is the first fork. Low count with mucocutaneous bleeding asks: destroyed, consumed, or not made? Normal count with the same bleeding asks: which step of adhesion, activation or aggregation is broken?",
 "And watch for the paradoxes ahead: TTP and HIT have low platelets yet cause clots, not just bleeding. A low count does not always mean a bleeding patient."],
html:()=>TABLE('Platelet disorders by mechanism',['Mechanism','Examples','Clue'],[
 ['Immune destruction','ITP','isolated low count, well patient',0],
 ['Consumption in clots','TTP, HUS, HIT','schistocytes or heparin story',0],
 ['Adhesion defect','Bernard-Soulier, vWD','giant platelets, or low vWF',1],
 ['Aggregation defect','Glanzmann thrombasthenia','normal count, no clumping',1],
 ['Acquired dysfunction','aspirin, uremia','drug history, kidney failure',2],
 ['Underproduction','marrow failure, chemo','other cell lines often low',2]],
 'low count: destroyed, consumed, or not made?')});

SC.push({title:'ITP: immune platelet destruction',steps:[
 "Immune thrombocytopenic purpura is antibody-mediated destruction: IgG against platelet glycoproteins such as IIb/IIIa marks platelets for removal by splenic macrophages. The marrow compensates with more megakaryocytes, so young platelets are large.",
 "In children it often follows a viral illness and resolves on its own. In adults it tends to be chronic and may accompany other autoimmune disease, HIV, hepatitis C, or drugs. The patient is otherwise well: isolated thrombocytopenia, normal hemoglobin and white cells.",
 "Treatment is reserved for bleeding or very low counts: corticosteroids and IVIG first, then rituximab, thrombopoietin receptor agonists, or splenectomy. Avoid platelet transfusion unless bleeding is life-threatening; transfused platelets are destroyed too."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ITP: antibodies tag platelets for the spleen','t-h2','data-s="0"')}
<g data-s="0">${PLT(220,200,40)}${PLT(360,170,34)}${PLT(500,200,40)}
${T(360,275,'IgG anti-GPIIb/IIIa → splenic removal','t-s','style="font-size:15px;font-weight:700"')}
${PILL(640,180,'marrow: more megakaryocytes','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="1">${PILL(230,330,'child: post-viral, self-limited','#fff4d6','#7a5400',13)}${PILL(560,330,'adult: chronic, autoimmune links','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,388,560,'steroids · IVIG · TPO agonists · splenectomy')}</g>
</svg>`});

SC.push({title:'TTP and HUS: clots consume platelets',steps:[
 "Thrombotic thrombocytopenic purpura is a failure to cut von Willebrand factor. ADAMTS13, the enzyme that cleaves ultra-large von Willebrand multimers, is deficient, often from an autoantibody. Uncleaved multimers snag platelets into microthrombi throughout small vessels.",
 "Those microthrombi consume platelets and shred red cells, giving thrombocytopenia plus microangiopathic hemolytic anemia with schistocytes. Add fever, kidney injury and fluctuating neurologic signs and you have the classic pentad, though the full five are often absent. PT and PTT stay normal.",
 "Hemolytic uremic syndrome is its cousin: usually Shiga toxin from E. coli O157:H7 injures endothelium, and kidney failure dominates, especially in children. TTP is a plasma exchange emergency; do not transfuse platelets, which can fuel the microthrombi."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'TTP: uncleaved vWF snags platelets','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','TTP: ADAMTS13 deficient',['ultra-large vWF multimers','platelet microthrombi','neurologic signs, fever'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','The laboratory picture',['low platelets + schistocytes','hemolytic anemia','PT/PTT normal'],14)}</g>
<g data-s="2">${PILL(240,362,'HUS: Shiga toxin, kidneys dominate','#e3ecf9','#1f4a8a',13)}${PILL(575,362,'TTP: plasma exchange, no platelets','#fde8eb','#b3243a',13)}</g>
</svg>`});

SC.push({title:'HIT: heparin causes clots',steps:[
 "Heparin-induced thrombocytopenia is an immune paradox. IgG antibodies form against complexes of heparin and platelet factor 4, and those antibodies activate platelets, causing thrombosis while the platelet count falls, typically five to ten days after heparin starts.",
 "Suspect it when the count drops by more than half in that window, especially with a new venous or arterial clot. The 4Ts score formalizes the suspicion: thrombocytopenia, timing, thrombosis, and no other cause.",
 "Treatment is urgent and counterintuitive: stop all heparin immediately and start a non-heparin anticoagulant such as argatroban. Do not give warfarin alone early, and avoid platelet transfusion. Low platelets, yet the danger is clotting."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'HIT: low platelets, dangerous clots','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mechanism',['IgG vs heparin–PF4','platelets activated','thrombosis follows'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Timing + 4Ts',['day 5–10 of heparin','count falls >50%','new clot?'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3f5ea','#1f6b3c','Treatment',['stop ALL heparin','argatroban instead','no early warfarin alone'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'the danger is clotting, not bleeding')}</g>
</svg>`});

SC.push({title:'Bernard-Soulier vs Glanzmann',steps:[
 "Two inherited receptor defects test whether you know the steps. Bernard-Soulier syndrome lacks glycoprotein Ib, so adhesion fails. Platelets are giant, the count is mildly low, and ristocetin testing, which probes von Willebrand factor binding to glycoprotein Ib, is abnormal and not corrected by normal plasma.",
 "Glanzmann thrombasthenia lacks glycoprotein IIb/IIIa, so aggregation fails. The count and platelet size are normal, bleeding time is prolonged, and platelets cannot clump to ADP or collagen, but ristocetin response is preserved because adhesion is intact.",
 "Giant platelets and failed adhesion: Bernard-Soulier. Normal count and failed aggregation: Glanzmann. The receptor that is missing names the step that fails."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Missing receptor = failed step','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Bernard-Soulier: no GPIb',['adhesion fails','giant platelets, count lowish','ristocetin abnormal'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Glanzmann: no GPIIb/IIIa',['aggregation fails','normal count and size','ristocetin preserved'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'adhesion defect vs aggregation defect')}</g>
</svg>`});

SC.push({title:'Von Willebrand disease',steps:[
 "Von Willebrand disease is the most common inherited bleeding disorder. Von Willebrand factor does two jobs: it mediates platelet adhesion, and it carries and protects factor VIII in plasma. Lose it and you get mucocutaneous bleeding, sometimes with a prolonged PTT.",
 "Type 1 is a partial quantitative deficiency and the most common. Type 2 is qualitative: 2A loses large multimers, 2B gains function and binds platelets too eagerly causing thrombocytopenia, 2M impairs binding, and 2N cannot carry factor VIII. Type 3 is near-total absence, severe like hemophilia.",
 "Ristocetin cofactor activity is reduced because ristocetin tests von Willebrand factor binding to glycoprotein Ib. Treatment: desmopressin releases stored von Willebrand factor in type 1; concentrates replace it in severe disease. Avoid aspirin."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'vWD: adhesion fails, factor VIII unprotected','t-h2','data-s="0"')}
<g data-s="0">${PILL(240,140,'job 1: platelet adhesion','#fde8eb','#b3243a',14)}${PILL(560,140,'job 2: carries factor VIII','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1" class="up">${CARD(20,180,250,150,'#fff4d6','#7a5400','Type 1',['partial deficiency','most common','mild mucocutaneous'],13)}</g>
<g data-s="1" class="up">${CARD(275,180,250,150,'#fde8eb','#b3243a','Type 2',['qualitative defect','2A 2B 2M 2N','2B: low platelets'],13)}</g>
<g data-s="1" class="up">${CARD(530,180,250,150,'#e3ecf9','#1f4a8a','Type 3',['near-absent vWF','severe bleeding','low factor VIII'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,368,520,'DDAVP releases vWF · concentrates replace it')}</g>
</svg>`});

SC.push({title:'Aspirin and uremia: acquired dysfunction',steps:[
 "The commonest platelet dysfunction is pharmacologic. Aspirin irreversibly acetylates cyclooxygenase-1, so thromboxane A2 production stops until new platelets arrive, about a week. Other NSAIDs block the enzyme reversibly, only while the drug is present.",
 "Uremia in kidney failure also cripples platelets: uremic toxins impair adhesion and aggregation, so bleeding time prolongs despite a normal count. Dialysis improves it, and desmopressin can help before procedures.",
 "So a normal platelet count never ends the story. Ask about aspirin, NSAIDs, clopidogrel and kidney function. Acquired dysfunction is far more common than the inherited receptor defects."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Normal count, broken platelets','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Aspirin / NSAIDs',['COX-1 blocked, no TXA2','aspirin: irreversible, ~1 week','NSAIDs: reversible'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Uremia',['toxins impair adhesion','and aggregation','dialysis + DDAVP help'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'ask about drugs and kidneys, not just the count')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Low platelets + schistocytes + normal PT/PTT?','TTP/HUS microangiopathy',"Checkpoint two. Pause and answer. First: thrombocytopenia with schistocytes, hemolysis and normal PT and PTT points where? The answer: a thrombotic microangiopathy, TTP or HUS. In TTP, ADAMTS13 deficiency leaves ultra-large von Willebrand multimers uncleaved."],
 ['Day 7 heparin, count halved, new DVT?','HIT: stop heparin, start argatroban',"Second: on day seven of heparin the platelet count halves and a deep vein thrombosis appears. Diagnosis and move? The answer: heparin-induced thrombocytopenia. Stop all heparin and anticoagulate with a non-heparin agent such as argatroban."],
 ['Giant platelets, adhesion defect?','Bernard-Soulier (no GPIb)',"Third: giant platelets with failed adhesion and abnormal ristocetin testing. The answer: Bernard-Soulier syndrome, missing glycoprotein Ib. Glanzmann lacks glycoprotein IIb/IIIa and fails aggregation instead."]]));

SC.push({title:'Summary: primary hemostasis',steps:[
 "Line it up. Primary hemostasis is adhesion by von Willebrand factor and glycoprotein Ib, activation amplified by ADP and thromboxane A2, and aggregation by fibrinogen bridging glycoprotein IIb/IIIa. Failure means immediate mucocutaneous bleeding.",
 "Too few platelets: ITP destroys them, TTP and HUS consume them in microthrombi with schistocytes, and HIT activates them into clots five to ten days into heparin. Platelets that fail: Bernard-Soulier, Glanzmann, von Willebrand disease, aspirin and uremia.",
 "Test with count, smear and bleeding time or platelet function analysis; PT and PTT are usually normal, except von Willebrand disease through factor VIII. Pattern, count, mechanism: that sequence solves the platelet question."],
html:()=>TABLE('Primary hemostasis at a glance',['Piece','Key point','Remember'],[
 ['Adhesion','vWF binds GPIb on collagen','Bernard-Soulier, vWD',0],
 ['Activation','ADP/P2Y12 and TXA2/COX-1','clopidogrel, aspirin targets',0],
 ['Aggregation','fibrinogen bridges GPIIb/IIIa','Glanzmann thrombasthenia',1],
 ['Destruction','ITP: antiplatelet IgG, spleen','isolated low count, well patient',1],
 ['Consumption','TTP/HUS microthrombi, HIT clots','schistocytes; heparin day 5–10',2],
 ['Dysfunction','aspirin, uremia, vWD types','normal count can still bleed',2]],
 'mucocutaneous bleeding points at platelets')});

const Q=[
 {q:"Platelet adhesion to exposed collagen is mediated by:",o:["Von Willebrand factor binding glycoprotein Ib","Fibrinogen bridging glycoprotein IIb/IIIa","Thromboxane A2 binding its receptor"],a:0,w:"Adhesion is vWF–GPIb. Fibrinogen–GPIIb/IIIa is aggregation; thromboxane is an activation amplifier."},
 {q:"Aspirin prolongs bleeding by:",o:["Irreversibly blocking COX-1 and thromboxane A2 production","Blocking the P2Y12 ADP receptor","Destroying von Willebrand factor"],a:0,w:"Aspirin acetylates platelet COX-1 for the platelet's life (~a week). P2Y12 blockade is clopidogrel."},
 {q:"Which bleeding pattern suggests a platelet disorder?",o:["Petechiae, epistaxis and gum bleeding","Hemarthrosis after minor trauma","Delayed deep muscle hematoma"],a:0,w:"Platelet failure causes immediate mucocutaneous bleeding. Joint and deep muscle bleeding indicate clotting factor deficiency."},
 {q:"In a pure platelet disorder, PT and PTT are typically:",o:["Normal","Both prolonged","PT prolonged only"],a:0,w:"PT/PTT test clotting factors. They are usually normal in platelet disorders; vWD is the exception via low factor VIII prolonging PTT."},
 {q:"ITP is best described as:",o:["IgG-mediated platelet destruction in the spleen","ADAMTS13 deficiency with microthrombi","Antibodies against heparin–PF4 complexes"],a:0,w:"ITP: antiplatelet IgG, splenic removal, isolated thrombocytopenia. ADAMTS13 is TTP; heparin–PF4 is HIT."},
 {q:"TTP results from deficiency of:",o:["ADAMTS13, which cleaves ultra-large vWF multimers","Factor VIII","Glycoprotein IIb/IIIa"],a:0,w:"Uncleaved vWF multimers snag platelets into microthrombi: low platelets, schistocytes, normal PT/PTT. Plasma exchange is urgent."},
 {q:"A patient on heparin for 7 days has a 60% platelet fall and a new DVT. Best action?",o:["Stop all heparin and start argatroban","Transfuse platelets","Start warfarin alone"],a:0,w:"This is HIT: anti–heparin-PF4 antibodies activate platelets. Stop heparin, use a non-heparin anticoagulant; avoid platelet transfusion and early warfarin alone."},
 {q:"Giant platelets with defective adhesion indicate:",o:["Bernard-Soulier syndrome (no GPIb)","Glanzmann thrombasthenia (no GPIIb/IIIa)","ITP"],a:0,w:"Bernard-Soulier lacks GPIb: adhesion fails, platelets are giant, ristocetin abnormal. Glanzmann lacks GPIIb/IIIa: aggregation fails, count normal."},
 {q:"Von Willebrand factor has which two functions?",o:["Platelet adhesion and factor VIII carriage","Fibrin crosslinking and platelet aggregation","ADP release and vasoconstriction"],a:0,w:"vWF mediates adhesion via GPIb and carries/protects factor VIII, so vWD can prolong PTT. Crosslinking is factor XIII."},
 {q:"Uremic bleeding with a normal platelet count reflects:",o:["Acquired platelet dysfunction from uremic toxins","Factor VII deficiency","Immune platelet destruction"],a:0,w:"Uremia impairs platelet adhesion and aggregation despite a normal count; dialysis and desmopressin help."}];
const V=[
 {t:"Bruising after a cold",s:"A 5-year-old boy develops petechiae and gum bleeding two weeks after a viral illness. He is otherwise well. Platelet count is 18,000/µL; hemoglobin, white count, PT and PTT are normal. The smear shows a few large platelets and no schistocytes.",q:"Most likely diagnosis and mechanism?",o:["ITP: IgG-mediated platelet destruction","TTP: ADAMTS13 deficiency","HIT: anti–heparin-PF4 antibodies","Bernard-Soulier syndrome","DIC with factor consumption"],a:0,w:["Post-viral isolated thrombocytopenia in a well child with large young platelets is ITP: antibody-tagged platelets removed by the spleen.","TTP would show hemolysis with schistocytes and often neurologic or renal signs.","HIT requires heparin exposure and typically causes thrombosis, not isolated bleeding in a child.","Bernard-Soulier is a lifelong adhesion defect with giant platelets, not an acute post-viral drop.","DIC prolongs PT/PTT and consumes fibrinogen, usually in a critically ill patient."]},
 {t:"Confusion, fever, falling platelets",s:"A 38-year-old woman has fluctuating confusion, fever and petechiae. Labs: platelets 22,000/µL, hemoglobin 8.1 g/dL with schistocytes, LDH markedly elevated, creatinine mildly raised, PT and PTT normal.",q:"What is the urgent treatment?",o:["Plasma exchange for TTP","Platelet transfusion","Splenectomy","Vitamin K and fresh frozen plasma","High-dose aspirin"],a:0,w:["Thrombocytopenia plus microangiopathic hemolysis, neurologic signs and normal PT/PTT is TTP until proven otherwise; plasma exchange removes antibody and replaces ADAMTS13.","Platelet transfusion can fuel microthrombi in TTP and is avoided unless life-threatening bleeding.","Splenectomy is a later option in chronic ITP, not an emergency TTP therapy.","Vitamin K/FFP treat factor deficiency; PT/PTT here are normal.","Aspirin worsens platelet dysfunction and does not treat TTP."]},
 {t:"Clot on heparin",s:"A 64-year-old man is on a heparin infusion after surgery. On day 8 his platelet count falls from 240,000 to 95,000/µL and he develops a swollen leg; ultrasound confirms a new deep vein thrombosis.",q:"Best next step?",o:["Stop all heparin and start argatroban","Increase the heparin infusion","Transfuse platelets to normalize the count","Start warfarin alone and continue heparin","Give IVIG"],a:0,w:["Day 5–10 platelet fall >50% with new thrombosis is HIT: stop every heparin source and anticoagulate with a non-heparin agent such as argatroban.","More heparin feeds the immune platelet activation causing the clots.","Platelet transfusion can worsen thrombosis in HIT and is avoided without serious bleeding.","Warfarin alone early can precipitate skin necrosis/gangrene from protein C depletion; heparin must stop.","IVIG is used in ITP, not first-line HIT management."]},
 {t:"Lifelong nosebleeds and heavy periods",s:"A 24-year-old woman reports lifelong epistaxis, easy bruising, gum bleeding and heavy menstrual periods. Platelet count is normal, bleeding time is prolonged, ristocetin cofactor activity is low, and PTT is mildly prolonged with reduced factor VIII.",q:"Most likely diagnosis?",o:["Von Willebrand disease","Glanzmann thrombasthenia","Hemophilia A","ITP","Aspirin effect alone"],a:0,w:["Mucocutaneous bleeding, low ristocetin cofactor activity and low factor VIII with prolonged PTT fit vWD: defective adhesion plus loss of factor VIII carriage.","Glanzmann lacks GPIIb/IIIa: aggregation fails but ristocetin response and factor VIII are preserved.","Hemophilia A causes deep/joint bleeding in males with normal bleeding time and ristocetin activity.","ITP lowers the platelet count; here the count is normal.","Aspirin prolongs bleeding time but does not lower ristocetin cofactor activity or factor VIII."]}];
ANIM.lesson({slug:"primary-hemostasis",audio:1,les:["p-hemostasis"],title:"4.1 Primary hemostasis: the platelet plug",crumb:"Pathology · Hemostasis",
 lede:"How the platelet plug forms and fails: adhesion by von Willebrand factor and glycoprotein Ib, activation amplified by ADP and thromboxane A2, aggregation by fibrinogen bridging glycoprotein IIb/IIIa — then mucocutaneous bleeding, platelet count and bleeding time, and the disorders ITP, TTP/HUS, HIT, Bernard-Soulier, Glanzmann, von Willebrand disease, aspirin and uremia.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Adhesion</td><td>vWF binds exposed collagen and platelet GPIb; holds under high shear</td></tr>
<tr><td>Activation</td><td>Shape change + granule release; ADP→P2Y12 (clopidogrel target), COX-1→thromboxane A2 (aspirin target)</td></tr>
<tr><td>Aggregation</td><td>Activated GPIIb/IIIa binds fibrinogen, bridging platelets (abciximab target)</td></tr>
<tr><td>Bleeding pattern</td><td>Immediate mucocutaneous: petechiae, purpura, epistaxis, gums, menorrhagia — not hemarthrosis</td></tr>
<tr><td>Tests</td><td>Platelet count + smear; bleeding time/PFA prolonged; PT/PTT usually normal (vWD may prolong PTT via FVIII)</td></tr>
<tr><td>ITP</td><td>Antiplatelet IgG, splenic destruction; isolated low count, large young platelets; steroids/IVIG, TPO agonists, splenectomy</td></tr>
<tr><td>TTP / HUS</td><td>ADAMTS13 deficiency → uncleaved vWF microthrombi; schistocytes, hemolysis, normal PT/PTT; plasma exchange. HUS: Shiga toxin, kidneys dominate</td></tr>
<tr><td>HIT</td><td>Anti–heparin-PF4 IgG activates platelets; day 5–10, count falls &gt;50%, thrombosis; stop heparin, argatroban</td></tr>
<tr><td>Receptor defects</td><td>Bernard-Soulier: no GPIb, giant platelets, adhesion fails. Glanzmann: no GPIIb/IIIa, normal count, aggregation fails</td></tr>
<tr><td>vWD</td><td>Most common inherited bleeding disorder; type 1 quantitative, type 2 qualitative (2A/2B/2M/2N), type 3 near-absent; low ristocetin activity; DDAVP or concentrates</td></tr>
<tr><td>Acquired</td><td>Aspirin irreversible COX-1 block (~1 week); uremia impairs adhesion/aggregation, dialysis + DDAVP help</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Three steps, three pairs:</b> vWF–GPIb adhesion · ADP/TXA2 activation · fibrinogen–GPIIb/IIIa aggregation. Name the broken step and the disorder follows.</div>
<div class="pearl"><b>Low platelets can clot:</b> TTP and HIT consume or activate platelets into thrombi — schistocytes or a heparin day 5–10 story changes everything.</div>
<div class="pearl"><b>Normal count ≠ normal platelets:</b> Glanzmann, vWD, aspirin and uremia all bleed with a normal count; bleeding time/PFA and history expose them.</div></div>`,quiz:Q,cases:V});
