/* Animated lesson: Secondary hemostasis (MedPath Pathology, hemostasis). Original content. */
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

SC.push({title:'The fibrin scaffold',steps:[
 "The platelet plug is a quick patch, but it is loose and temporary. Secondary hemostasis is the coagulation cascade: a chain of clotting factor activations that ends in fibrin, a protein mesh woven through the plug to make it strong.",
 "Most clotting factors are made in the liver and circulate as inactive precursors. Each activated factor activates the next, so a tiny trigger is amplified enormously. Calcium and platelet membrane surfaces are required for the complexes to assemble.",
 "When this system fails, bleeding is deep and delayed: into joints, muscles and body cavities, often hours after injury or with no injury at all. That pattern is the mirror image of platelet bleeding."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Secondary hemostasis: fibrin through the plug','t-h2','data-s="0"')}
<g data-s="0">${BOX(90,170,620,150,'#f8e6ea')}${PLT(200,245,32)}${PLT(330,225,32)}${PLT(470,225,32)}${PLT(600,245,32)}
${[0,1,2,3,4].map(i=>`<path d="M120 ${195+i*28} q140 ${i%2?26:-26} 280 0 t280 0" fill="none" stroke="#1f4a8a" stroke-width="3.5" opacity=".65"/>`).join('')}
${T(400,352,'fibrin mesh stabilizes the platelet plug','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,128,'liver-made factors · cascade amplification · Ca²⁺ + platelet surface','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(140,388,520,'factor failure = deep, delayed bleeding')}</g>
</svg>`});

SC.push({title:'Extrinsic pathway: the trigger',steps:[
 "In the body, clotting starts with tissue factor. Damaged tissue and activated cells expose tissue factor, which binds factor VII and activates it. The tissue factor and factor VIIa complex is the spark of hemostasis.",
 "That complex activates factor X, entering the common pathway, and also activates factor IX, linking into the intrinsic side. Tissue factor pathway inhibitor then shuts the spark down, so the initial burst is brief.",
 "Because the spark is small and quickly inhibited, sustained clotting needs amplification on the platelet surface. That is the job of the intrinsic pathway factors, especially VIII and IX."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Extrinsic: tissue factor + VIIa lights the spark','t-h2','data-s="0"')}
<g data-s="0">${PILL(200,180,'tissue factor','#fde8eb','#b3243a',15)}${T(320,186,'+','t-l','style="font-size:20px"')}${PILL(420,180,'factor VIIa','#fff4d6','#7a5400',15)}${ARR(510,180,575,180,'#1f4a8a')}${PILL(660,180,'factor Xa','#e3ecf9','#1f4a8a',15)}
${T(400,245,'also activates factor IX — the pathways link','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,300,'TFPI shuts the spark down quickly','#f6f8fb','#13284d',14)}</g>
<g data-s="2" class="pop tb">${BAR(140,356,520,'small spark, then platelet-surface amplification')}</g>
</svg>`});

SC.push({title:'Intrinsic pathway: amplification',steps:[
 "The intrinsic pathway is the amplification loop. Factor XI activates factor IX, and factor IXa joins factor VIIIa on the platelet surface to form the tenase complex, which activates factor X far more powerfully than tissue factor alone.",
 "Factor XII starts this pathway in the laboratory when blood touches glass, which is why it is called the contact pathway. But factor XII deficiency does not cause bleeding in the body, a favorite exam trap: the lab pathway is not the whole physiology.",
 "Factors VIII and IX are the clinically critical amplifiers. Lose either one and the fibrin burst is too weak, even though tissue factor still fires. That is hemophilia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Intrinsic: IXa + VIIIa amplify on platelets','t-h2','data-s="0"')}
<g data-s="0">${PILL(150,190,'XI','#f6f8fb','#13284d',15)}${ARR(195,190,245,190,'#b3243a')}${PILL(320,190,'IXa','#fde8eb','#b3243a',15)}${T(395,196,'+','t-l','style="font-size:20px"')}${PILL(475,190,'VIIIa','#fff4d6','#7a5400',15)}${ARR(545,190,600,190,'#1f4a8a')}${PILL(675,190,'Xa','#e3ecf9','#1f4a8a',15)}
${T(400,250,'tenase complex on the platelet surface','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,305,'XII: contact activation in vitro, no bleeding if absent','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(150,362,500,'lose VIII or IX and amplification fails: hemophilia')}</g>
</svg>`});

SC.push({title:'Common pathway: thrombin and fibrin',steps:[
 "Both pathways converge on factor X. Factor Xa joins factor Va on the platelet surface as the prothrombinase complex, converting prothrombin, factor II, into thrombin. Thrombin is the central enzyme of hemostasis.",
 "Thrombin cleaves fibrinogen into fibrin strands, activates platelets, and switches on factors V, VIII, XI and XIII in positive feedback. Factor XIII then crosslinks the fibrin mesh, turning a soft gel into a tough, stable clot.",
 "So the cascade reads: tissue factor and VII spark it, IX and VIII amplify it, X and V make thrombin, and thrombin makes fibrin. Every lab test and drug in this lesson maps onto that sentence."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Common: Xa + Va → thrombin → fibrin','t-h2','data-s="0"')}
<g data-s="0">${PILL(170,175,'Xa + Va','#e3ecf9','#1f4a8a',15)}${ARR(255,175,315,175,'#b3243a')}${PILL(425,175,'prothrombin (II) → thrombin','#fde8eb','#b3243a',14)}${ARR(555,175,610,175,'#1f6b3c')}${PILL(685,175,'fibrin','#e3f5ea','#1f6b3c',15)}</g>
<g data-s="1">${PILL(250,262,'thrombin feedback: V, VIII, XI, platelets','#fff4d6','#7a5400',13)}${PILL(575,262,'XIII crosslinks fibrin','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,340,620,'spark VII · amplify IX/VIII · thrombin · fibrin')}</g>
</svg>`});

SC.push({title:'PT and PTT: reading the cascade',steps:[
 "Two lab tests dissect the cascade. The prothrombin time, PT, adds tissue factor to plasma, so it tests the extrinsic and common pathways: factors VII, X, V, II and fibrinogen. The INR is the standardized PT used to monitor warfarin.",
 "The partial thromboplastin time, PTT, activates the contact pathway, so it tests intrinsic and common factors: XII, XI, IX, VIII, then X, V, II and fibrinogen. Heparin is monitored with the PTT, or with anti-factor Xa levels.",
 "Read the pattern: PT prolonged alone points at factor VII or early warfarin and vitamin K deficiency. PTT prolonged alone points at VIII, IX, XI, XII, von Willebrand disease or heparin. Both prolonged means common pathway, liver disease, DIC or strong anticoagulation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'PT = extrinsic · PTT = intrinsic · both share common','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','PT / INR',['tissue factor added','VII → X, V, II, fibrinogen','warfarin monitored here'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','PTT (aPTT)',['contact activation','XII, XI, IX, VIII → common','heparin monitored here'],14)}</g>
<g data-s="2">${PILL(200,362,'PT only: VII / early warfarin','#fff4d6','#7a5400',12)}${PILL(455,362,'PTT only: VIII, IX, heparin, vWD','#e3ecf9','#1f4a8a',12)}${PILL(680,362,'both: common, liver, DIC','#fde8eb','#b3243a',12)}</g>
</svg>`});

SC.push({title:'Vitamin K factors',steps:[
 "Four clotting factors need vitamin K to work: II, VII, IX and X, plus the natural anticoagulants protein C and protein S. Vitamin K enables gamma-carboxylation, adding the calcium-binding groups that let these factors grip platelet membranes.",
 "Vitamin K comes from diet and gut bacteria, and its absorption needs bile and fat absorption. Deficiency follows malabsorption, prolonged antibiotics, poor intake, or newborns who have not yet built stores, hence the vitamin K shot at birth.",
 "Factor VII has the shortest half-life, so PT prolongs first in vitamin K deficiency and early warfarin therapy. Warfarin works precisely by blocking vitamin K recycling in the liver."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Vitamin K: II, VII, IX, X + protein C and S','t-h2','data-s="0"')}
<g data-s="0">${[['II',190],['VII',320],['IX',450],['X',580]].map(([t,x])=>PILL(x,165,'factor '+t,'#e3f5ea','#1f6b3c',15)).join('')}
${T(400,222,'γ-carboxylation → calcium binding → membrane grip','t-s','style="font-size:14px;font-weight:700"')}
${PILL(400,268,'also: protein C + protein S (anticoagulants)','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(240,330,'malabsorption · antibiotics · newborns','#fde8eb','#b3243a',13)}${PILL(575,330,'warfarin blocks vitamin K recycling','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(140,388,520,'factor VII falls first: PT prolongs first')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['What sparks clotting in vivo?','Tissue factor + factor VIIa',"Checkpoint one. Pause and answer. First: what actually starts coagulation in the body? The answer: tissue factor binding and activating factor VII. The intrinsic pathway then amplifies on the platelet surface."],
 ['PTT prolonged, PT normal: which factors?','Intrinsic: XII, XI, IX, VIII',"Second: an isolated prolonged PTT with normal PT points at which factors? The answer: the intrinsic factors XII, XI, IX and VIII, or heparin effect and von Willebrand disease."],
 ['Which factors need vitamin K?','II, VII, IX, X (+ protein C/S)',"Third: name the vitamin K dependent factors. The answer: two, seven, nine and ten, plus protein C and protein S. Factor VII falls first, so PT prolongs first."]]));

SC.push({title:'Cascade and tests at a glance',steps:[
 "Map the whole system on one table. Extrinsic is tissue factor and VII, tested by PT. Intrinsic is XII, XI, IX and VIII, tested by PTT. Common is X, V, II and fibrinogen, tested by both.",
 "Attach the diseases: hemophilia A and B prolong PTT only. Warfarin and vitamin K deficiency prolong PT first, then both. Heparin prolongs PTT. Liver disease and DIC prolong both, with low platelets in DIC.",
 "If you can redraw this table from memory, most coagulation questions become pattern matching: which test, which factor, which disease."],
html:()=>TABLE('Cascade, tests and diseases',['Pathway','Factors','Test / disease'],[
 ['Extrinsic','tissue factor + VII','PT/INR · early warfarin',0],
 ['Intrinsic','XII, XI, IX, VIII','PTT · hemophilia A/B, heparin',0],
 ['Common','X, V, II, fibrinogen','both PT and PTT',1],
 ['Vitamin K','II, VII, IX, X, protein C/S','warfarin, malabsorption',1],
 ['Crosslink','XIII stabilizes fibrin','normal PT/PTT if absent',2],
 ['Consumption','all factors + platelets','DIC: both prolonged, D-dimer up',2]],
 'which test, which factor, which disease')});

SC.push({title:'Hemophilia A and B',steps:[
 "Hemophilia A is factor VIII deficiency and hemophilia B is factor IX deficiency. Both are X-linked recessive, so boys are affected and girls are usually carriers. Severity tracks the factor level; severe disease bleeds spontaneously.",
 "The bleeding is deep: hemarthrosis into knees, elbows and ankles, deep muscle hematomas, and prolonged bleeding after surgery or dental work. Repeated joint bleeds destroy cartilage and cause chronic arthropathy. Petechiae are not part of the picture.",
 "Labs show a prolonged PTT with normal PT, normal platelet count and normal bleeding time, because primary hemostasis is intact. Treatment replaces the missing factor; desmopressin can raise factor VIII in mild hemophilia A."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hemophilia: deep bleeding, PTT prolonged','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','A = VIII · B = IX',['X-linked recessive','boys affected','severity = factor level'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Deep bleeding',['hemarthrosis: knee, elbow, ankle','muscle hematomas','no petechiae'],14)}</g>
<g data-s="2">${PILL(240,362,'PTT ↑ · PT normal · platelets normal','#e3ecf9','#1f4a8a',13)}${PILL(575,362,'replace factor · DDAVP in mild A','#e3f5ea','#1f6b3c',13)}</g>
</svg>`});

SC.push({title:'Von Willebrand disease vs hemophilia',steps:[
 "Von Willebrand disease and hemophilia A can both lower factor VIII and prolong the PTT, so exams love to contrast them. In von Willebrand disease the primary defect is adhesion, so bleeding is mucocutaneous and bleeding time is prolonged.",
 "In hemophilia A, von Willebrand factor is normal, platelets work, and bleeding is deep into joints and muscles with a normal bleeding time. Inheritance differs too: von Willebrand disease is usually autosomal dominant, affecting women prominently through heavy periods; hemophilia is X-linked.",
 "Ask two questions: skin and mucosa or joints and muscle? And is ristocetin activity low? Mucocutaneous plus low ristocetin means von Willebrand disease; hemarthrosis means hemophilia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Both lower FVIII — bleeding pattern separates them','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Von Willebrand disease',['mucocutaneous bleeding','bleeding time prolonged','ristocetin activity low','autosomal dominant'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Hemophilia A',['hemarthrosis, deep hematomas','bleeding time normal','ristocetin normal','X-linked recessive'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'mucosa + low ristocetin = vWD · joints = hemophilia')}</g>
</svg>`});

SC.push({title:'DIC: everything consumed',steps:[
 "Disseminated intravascular coagulation is systemic, uncontrolled activation of clotting: tissue factor floods the circulation in sepsis, major trauma, obstetric catastrophe or certain cancers, and microthrombi form everywhere.",
 "Clotting consumes platelets and factors faster than they can be replaced, so the patient clots and bleeds at the same time: oozing from lines and wounds, purpura, and organ ischemia from microthrombi.",
 "Labs tell the story: low platelets, prolonged PT and PTT, low fibrinogen, and high D-dimer from fibrin breakdown, often with schistocytes. Treat the underlying cause first; replace platelets, plasma and cryoprecipitate for bleeding."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'DIC: clotting everywhere, then bleeding','t-h2','data-s="0"')}
<g data-s="0">${PILL(220,150,'sepsis · trauma · obstetric · cancer','#fde8eb','#b3243a',13)}${ARR(385,150,445,150,'#b3243a')}${PILL(590,150,'tissue factor flood → microthrombi','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(240,225,'platelets + factors consumed','#e3ecf9','#1f4a8a',13)}${PILL(560,225,'clots AND bleeding together','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(200,305,'platelets ↓','#f6f8fb','#13284d',13)}${PILL(360,305,'PT + PTT ↑','#f6f8fb','#13284d',13)}${PILL(520,305,'fibrinogen ↓','#f6f8fb','#13284d',13)}${PILL(670,305,'D-dimer ↑','#f6f8fb','#13284d',13)}
${T(400,365,'treat the cause · replace what bleeding consumes','t-s','style="font-size:14px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Liver disease and coagulopathy',steps:[
 "The liver makes nearly all clotting factors, so liver failure prolongs PT early and PTT later. Factor VIII is the exception: it is made by endothelium, so it stays normal or high in liver disease, unlike DIC where it is consumed.",
 "Platelets also fall in advanced liver disease, from splenic sequestration in portal hypertension and reduced thrombopoietin. Yet anticoagulant proteins fall too, so hemostasis is rebalanced and fragile rather than simply anticoagulated.",
 "That is why an elevated INR in cirrhosis does not reliably predict bleeding, and correcting it with plasma before every procedure is often unhelpful. Vitamin K helps only if deficiency, not synthetic failure, is the problem."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Liver failure: factors fall, except VIII','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Factor synthesis ↓',['PT prolongs first','factor VIII spared','(endothelial-made)'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Platelets ↓',['splenic sequestration','low thrombopoietin','portal hypertension'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Rebalanced, fragile',['anticoagulants fall too','INR ≠ bleeding risk','vitamin K only if deficient'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'VIII normal/high favors liver over DIC')}</g>
</svg>`});

SC.push({title:'Warfarin and heparin: labs and reversal',steps:[
 "Warfarin blocks vitamin K recycling, so functional factors II, VII, IX and X fall over days. Monitor with PT and INR. Early on, protein C falls fast too, creating a brief prothrombotic window, which is why heparin bridging is used in high-risk starts.",
 "Heparin works immediately by supercharging antithrombin, which inactivates thrombin and factor Xa. Unfractionated heparin is monitored with PTT or anti-Xa levels; low-molecular-weight heparin mainly anti-Xa and usually needs no monitoring.",
 "Reversal: vitamin K restores warfarin factors slowly, while four-factor PCC replaces them immediately for serious bleeding. Protamine neutralizes heparin. Match the antidote to the drug and the urgency."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Warfarin: PT/INR · Heparin: PTT/anti-Xa','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fff4d6','#7a5400','Warfarin',['blocks vitamin K recycling','II, VII, IX, X fall over days','reverse: vitamin K, PCC'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Heparin',['boosts antithrombin','anti-IIa and anti-Xa, immediate','reverse: protamine'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'slow oral warfarin · immediate IV heparin')}</g>
</svg>`});

SC.push({title:'Deep bleeding: the approach',steps:[
 "Pull the pattern together. Deep, delayed bleeding with hemarthrosis means secondary hemostasis: think hemophilia in a boy, acquired factor VIII inhibitor in an older adult with new bruising and a prolonged PTT that does not correct on mixing study.",
 "The mixing study separates deficiency from inhibitor: patient plasma mixed with normal plasma corrects if a factor is simply missing, but stays prolonged if an inhibitor, such as a factor VIII autoantibody or lupus anticoagulant, is present.",
 "Then order the specific factor levels. Pattern, PT and PTT, mixing study, factor assay: that sequence, plus platelet count from the last lesson, solves nearly every bleeding question."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pattern → PT/PTT → mixing → factor level','t-h2','data-s="0"')}
<g data-s="0">${PILL(220,155,'hemarthrosis: hemophilia','#fde8eb','#b3243a',13)}${PILL(560,155,'new deep bruising, older adult: inhibitor?','#fff4d6','#7a5400',13)}</g>
<g data-s="1" class="up">${CARD(30,200,360,120,'#e3f5ea','#1f6b3c','Mixing corrects',['factor deficiency','normal plasma supplies it'],14)}</g>
<g data-s="1" class="up">${CARD(410,200,360,120,'#fde8eb','#b3243a','Mixing does not correct',['inhibitor present','anti-VIII or lupus anticoagulant'],14)}</g>
<g data-s="2" class="pop tb">${BAR(130,362,540,'then assay the specific factor')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Boy, hemarthrosis, PTT up, PT normal?','Hemophilia: VIII (A) or IX (B) deficiency',"Checkpoint two. Pause and answer. First: a boy with recurrent knee hemarthrosis, prolonged PTT and normal PT and platelets. The answer: hemophilia, factor VIII deficiency in type A or factor IX in type B, both X-linked."],
 ['Low platelets, PT+PTT up, fibrinogen low, D-dimer high?','DIC: consumption coagulopathy',"Second: low platelets, both PT and PTT prolonged, low fibrinogen and high D-dimer in a septic patient. The answer: disseminated intravascular coagulation. Treat the underlying cause and replace what bleeding consumes."],
 ['Warfarin vs heparin monitoring and reversal?','PT/INR + vit K/PCC · PTT + protamine',"Third: how are warfarin and heparin monitored and reversed? The answer: warfarin by PT and INR, reversed with vitamin K or PCC; heparin by PTT or anti-Xa, reversed with protamine."]]));

SC.push({title:'Summary: secondary hemostasis',steps:[
 "Line it up. Tissue factor and factor VII spark clotting, factors IX and VIII amplify it on platelets, factor X and V generate thrombin, and thrombin builds crosslinked fibrin through the platelet plug.",
 "PT tests extrinsic and common pathways and monitors warfarin; PTT tests intrinsic and common and monitors heparin. Vitamin K factors are II, VII, IX and X. Hemophilia A and B give deep bleeding and hemarthrosis with isolated PTT prolongation.",
 "DIC consumes everything: both tests prolonged, platelets and fibrinogen low, D-dimer high. Liver disease mimics it but spares factor VIII. Deep delayed bleeding plus the PT-PTT pattern names the defect."],
html:()=>TABLE('Secondary hemostasis at a glance',['Piece','Key point','Remember'],[
 ['Extrinsic','tissue factor + VII spark','PT/INR, early warfarin',0],
 ['Intrinsic','IXa + VIIIa tenase amplification','PTT, hemophilia A/B',0],
 ['Common','Xa + Va → thrombin → fibrin','XIII crosslinks; both tests',1],
 ['Vitamin K','II, VII, IX, X, protein C/S','VII falls first, PT first',1],
 ['DIC','consumption: clots + bleeding','↓platelets/fibrinogen, ↑D-dimer',2],
 ['Liver / drugs','VIII spared in liver failure','warfarin INR · heparin PTT',2]],
 'deep delayed bleeding points at factors')});

const Q=[
 {q:"In vivo, coagulation is initiated mainly by:",o:["Tissue factor activating factor VII","Factor XII contacting collagen","Platelet glycoprotein Ib binding vWF"],a:0,w:"Tissue factor–VIIa is the physiologic spark. XII is contact activation in vitro; GPIb–vWF is platelet adhesion."},
 {q:"The tenase complex that amplifies factor X activation is:",o:["Factor IXa with factor VIIIa","Factor Xa with factor Va","Thrombin with fibrinogen"],a:0,w:"IXa+VIIIa on the platelet surface is tenase. Xa+Va is prothrombinase, making thrombin."},
 {q:"An isolated prolonged PT with normal PTT most suggests:",o:["Factor VII deficiency or early warfarin effect","Hemophilia A","Heparin therapy"],a:0,w:"PT tests extrinsic (VII) plus common. Hemophilia and heparin prolong PTT with normal PT."},
 {q:"Vitamin K is required for functional:",o:["Factors II, VII, IX and X","Factors VIII and XIII","Fibrinogen and factor V"],a:0,w:"Vitamin K enables γ-carboxylation of II, VII, IX, X and protein C/S. VIII, XIII, V and fibrinogen do not need it."},
 {q:"Hemophilia A is deficiency of factor:",o:["VIII","IX","XI"],a:0,w:"A = VIII, B = IX, both X-linked recessive with deep bleeding and prolonged PTT. XI deficiency is usually milder, often autosomal."},
 {q:"Which finding favors von Willebrand disease over hemophilia A?",o:["Mucocutaneous bleeding with prolonged bleeding time","Recurrent hemarthrosis","Normal ristocetin cofactor activity"],a:0,w:"vWD impairs adhesion: mucocutaneous bleeding, long bleeding time, low ristocetin activity. Hemophilia causes joint bleeding with normal bleeding time."},
 {q:"DIC laboratory pattern is:",o:["Low platelets, prolonged PT/PTT, low fibrinogen, high D-dimer","Isolated prolonged PTT, normal platelets","High fibrinogen and high platelets"],a:0,w:"DIC consumes platelets and factors while fibrinolysis raises D-dimer. Isolated PTT prolongation suggests intrinsic factor deficiency or heparin."},
 {q:"In liver failure, which factor is typically preserved or elevated?",o:["Factor VIII","Factor VII","Prothrombin (II)"],a:0,w:"Factor VIII is made by endothelium, not hepatocytes, so it is spared in liver disease but consumed in DIC."},
 {q:"Warfarin anticoagulation is monitored and urgently reversed by:",o:["PT/INR; four-factor PCC for serious bleeding","PTT; protamine","Bleeding time; desmopressin"],a:0,w:"Warfarin lowers vitamin K factors: monitor PT/INR, reverse slowly with vitamin K or immediately with PCC. PTT/protamine belong to heparin."},
 {q:"A prolonged PTT that does not correct on mixing study suggests:",o:["An inhibitor such as anti-factor VIII antibody","Simple factor VIII deficiency","Vitamin K deficiency"],a:0,w:"Normal plasma corrects a deficiency but not an inhibitor. Non-correction points to anti-VIII antibody or lupus anticoagulant."}];
const V=[
 {t:"Swollen knee in a toddler",s:"A 2-year-old boy develops a painful swollen knee after a minor fall, his second such episode. His maternal uncle had similar joint bleeds. Platelet count and PT are normal; PTT is prolonged. Factor VIII level is 2% of normal.",q:"Diagnosis and inheritance?",o:["Hemophilia A, X-linked recessive","Von Willebrand disease, autosomal dominant","ITP, immune platelet destruction","Factor VII deficiency, autosomal recessive","DIC from occult sepsis"],a:0,w:["Hemarthrosis, isolated PTT prolongation, low factor VIII and an affected maternal uncle define hemophilia A, X-linked recessive.","vWD causes mucocutaneous bleeding with prolonged bleeding time and usually autosomal dominant inheritance.","ITP lowers platelets and causes petechiae, not hemarthrosis with normal platelets.","Factor VII deficiency prolongs PT, not isolated PTT.","DIC consumes platelets and fibrinogen and prolongs both PT and PTT in a sick patient."]},
 {t:"Bleeding and clotting in sepsis",s:"A 57-year-old woman with gram-negative sepsis oozes from IV sites and develops purpuric toes. Labs: platelets 48,000/µL, PT and PTT both prolonged, fibrinogen low, D-dimer markedly elevated, schistocytes present.",q:"Most likely process and first priority?",o:["DIC; treat the underlying sepsis and support hemostasis","TTP; plasma exchange","Hemophilia A; factor VIII concentrate","Vitamin K deficiency; oral vitamin K only","HIT; stop heparin"],a:0,w:["Sepsis with consumption of platelets/factors, low fibrinogen, high D-dimer and simultaneous clotting and bleeding is DIC; treating the cause is paramount.","TTP has normal PT/PTT and fibrinogen; both are abnormal here.","Hemophilia prolongs PTT only, with normal platelets and fibrinogen.","Vitamin K deficiency does not consume platelets or fibrinogen or raise D-dimer this way.","HIT follows heparin with thrombosis and a platelet fall, but PT/PTT and fibrinogen stay largely normal."]},
 {t:"High INR on warfarin with bleeding",s:"A 72-year-old man on warfarin for atrial fibrillation presents with a large flank hematoma and hemoglobin drop. INR is 6.8. He needs urgent reversal for significant bleeding.",q:"Best immediate therapy?",o:["Four-factor PCC plus vitamin K","Protamine infusion","Desmopressin","Platelet transfusion","Fresh frozen plasma alone as the fastest option"],a:0,w:["Serious warfarin bleeding needs immediate factor replacement with four-factor PCC, plus vitamin K to sustain synthesis.","Protamine reverses heparin, not warfarin.","Desmopressin releases vWF/factor VIII; it does not replace vitamin K factors.","Platelets are not the defect in warfarin excess.","Plasma works but is slower, larger volume and less concentrated than PCC for urgent reversal."]},
 {t:"Cirrhosis with prolonged PT",s:"A 60-year-old man with decompensated cirrhosis has platelets 68,000/µL, prolonged PT/INR and mildly prolonged PTT, normal fibrinogen, modestly elevated D-dimer, and factor VIII level above normal. He is not acutely septic and has no oozing.",q:"Best interpretation?",o:["Liver synthetic dysfunction with rebalanced hemostasis; INR alone poorly predicts bleeding","DIC requiring heparin","Hemophilia A unmasked in adulthood","Isolated vitamin K deficiency proven by the INR","TTP requiring plasma exchange"],a:0,w:["Cirrhosis lowers most factors and platelets but spares endothelial factor VIII; pro- and anticoagulants fall together, so INR poorly predicts bleeding.","DIC would consume factor VIII and fibrinogen with high D-dimer and a triggering catastrophe; VIII is high here.","Hemophilia A is X-linked from childhood with isolated PTT prolongation and low factor VIII.","Vitamin K deficiency is possible but not proven; synthetic failure gives the same PT pattern and VIII sparing fits liver disease.","TTP shows schistocytic hemolysis with normal PT/PTT, not this pattern."]}];
ANIM.lesson({slug:"secondary-hemostasis",audio:1,les:["p-hemostasis"],title:"4.2 Secondary hemostasis: the coagulation cascade",crumb:"Pathology · Hemostasis",
 lede:"How fibrin stabilizes the platelet plug and how it fails: tissue factor and factor VII spark, factors IX and VIII amplify, factor X and V make thrombin — then PT versus PTT, vitamin K factors, hemophilia A and B, von Willebrand disease versus hemophilia, DIC, liver disease, and warfarin and heparin labs and reversal.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Extrinsic</td><td>Tissue factor + VIIa sparks clotting in vivo; TFPI limits it; tested by PT/INR</td></tr>
<tr><td>Intrinsic</td><td>XI → IXa + VIIIa tenase amplifies on platelets; XII is contact/in vitro only; tested by PTT</td></tr>
<tr><td>Common</td><td>Xa + Va prothrombinase → thrombin (II) → fibrin; XIII crosslinks; both PT and PTT</td></tr>
<tr><td>Vitamin K</td><td>γ-carboxylation of II, VII, IX, X + protein C/S; VII falls first so PT prolongs first</td></tr>
<tr><td>Hemophilia</td><td>A = VIII, B = IX; X-linked recessive; hemarthrosis and deep hematomas; PTT ↑, PT/platelets/bleeding time normal</td></tr>
<tr><td>vWD vs hemophilia</td><td>vWD: mucocutaneous, bleeding time ↑, ristocetin ↓, autosomal dominant. Hemophilia: joints, bleeding time normal, X-linked</td></tr>
<tr><td>DIC</td><td>Systemic tissue factor → microthrombi + consumption: platelets ↓, PT/PTT ↑, fibrinogen ↓, D-dimer ↑; treat the cause</td></tr>
<tr><td>Liver disease</td><td>Most factors ↓ and platelets ↓, but factor VIII spared/high; rebalanced hemostasis, INR ≠ bleeding risk</td></tr>
<tr><td>Warfarin</td><td>Blocks vitamin K recycling; monitor PT/INR; reverse vitamin K (slow) or 4-factor PCC (immediate)</td></tr>
<tr><td>Heparin</td><td>Boosts antithrombin (anti-IIa/Xa), immediate; monitor PTT/anti-Xa; reverse protamine</td></tr>
<tr><td>Mixing study</td><td>Corrects = factor deficiency; fails to correct = inhibitor (anti-VIII, lupus anticoagulant)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>One sentence cascade:</b> tissue factor/VII spark · IX/VIII amplify · X/V make thrombin · thrombin makes fibrin · XIII crosslinks it.</div>
<div class="pearl"><b>PT vs PTT:</b> PT only = VII/early warfarin · PTT only = VIII, IX, XI, XII, heparin, vWD · both = common pathway, liver, DIC, strong anticoagulation.</div>
<div class="pearl"><b>DIC vs liver:</b> both prolong PT/PTT with low platelets, but DIC consumes fibrinogen and factor VIII with high D-dimer; liver failure spares factor VIII.</div></div>`,quiz:Q,cases:V});
