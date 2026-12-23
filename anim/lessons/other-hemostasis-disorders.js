/* Animated lesson: Other hemostasis disorders (MedPath Pathology, hemostasis). Original content. */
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
const PLT=(x,y,r=24)=>`<g transform="translate(${x} ${y})"><ellipse rx="${r}" ry="${r*.72}" fill="#f4b5ca" stroke="#b3243a" stroke-width="2.5"/><circle cx="${-r*.3}" cy="0" r="3.5" fill="#b3243a"/><circle cx="${r*.25}" cy="${-r*.2}" r="3" fill="#b3243a"/></g>`;
const RBC2=(x,y,r=26)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f6c6cd" stroke="#b3243a" stroke-width="2.5"/><circle r="${r*.48}" fill="#e88a97"/></g>`;
const SHARD=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-26 12 L8 -18 L26 10 L-4 18 Z" fill="#f6c6cd" stroke="#b3243a" stroke-width="2.5"/></g>`;
const VESSEL=(x,y,w)=>`<g>${BOX(x,y,w,86,'#f8e6ea')}${BOX(x,y+16,w,54,'#fff')}${T(x+w/2,y+112,'vessel lumen','t-s','style="font-size:14px;font-weight:700"')}</g>`;


SC.push({title:"When balance breaks: clot and bleed",steps:[
 "Hemostasis is a balance: enough clotting to seal injury, enough control to keep blood flowing. This lesson covers what happens when that balance breaks in both directions at once, or tips too far toward clotting.",
 "Disseminated intravascular coagulation, DIC, is the paradox: widespread microclots consume platelets and factors, so the patient clots in small vessels and bleeds from everywhere else.",
 "Then we turn to hypercoagulable states, inherited and acquired conditions that make venous clots too likely. Ask of every disorder: is the problem consumption, a missing brake, or an extra push to clot?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"When balance breaks: clot and bleed",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Too little clotting",["platelets or factors", "missing or consumed", "bleeding dominates"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","DIC: both at once",["microthrombi form", "platelets + factors used up", "clotting AND bleeding"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Too much clotting",["brake missing or", "push too strong", "venous thrombosis"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"consumption · missing brake · extra push")}</g>
</svg>`});

SC.push({title:"DIC: what sets it off",steps:[
 "DIC is never a primary disease; it is triggered by something that floods the circulation with tissue factor or injures endothelium everywhere. Sepsis, especially gram-negative infection, is the classic trigger.",
 "Obstetric catastrophes such as placental abruption and amniotic fluid embolism release tissue-factor-rich material. Major trauma, burns and severe pancreatitis do the same through tissue destruction.",
 "Malignancy is the fourth group, above all acute promyelocytic leukemia, whose blasts release procoagulant granules. Find the trigger, because treating DIC means treating its cause."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"DIC: what sets it off",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,185,230,"#fde8eb","#b3243a","Sepsis",["gram-negative", "endotoxin", "cytokines", "endothelium injured"],13)}</g>
<g data-s="1" class="up">${CARD(215,84,185,230,"#fff4d6","#7a5400","Obstetric",["abruption", "amniotic fluid", "embolism", "tissue factor flood"],13)}</g>
<g data-s="1" class="up">${CARD(410,84,185,230,"#e3ecf9","#1f4a8a","Trauma",["major injury", "burns", "pancreatitis", "tissue destruction"],13)}</g>
<g data-s="2" class="up">${CARD(605,84,185,230,"#e3f5ea","#1f6b3c","Malignancy",["acute promyelocytic", "leukemia", "procoagulant", "granules"],13)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"DIC always has a trigger: find it")}</g>
</svg>`});

SC.push({title:"DIC: the mechanism",steps:[
 "Tissue factor activates the extrinsic pathway throughout the microcirculation, generating thrombin everywhere instead of only at a wound. Fibrin strands form across small vessels in kidney, lung, brain and skin.",
 "Making all that fibrin consumes platelets, fibrinogen and clotting factors faster than the liver and marrow can replace them. The tank empties while the clotting continues.",
 "At the same time, plasmin breaks down fibrin, producing fibrin degradation products including D-dimer, which themselves impair clot formation. Microthrombi, consumption and fibrinolysis: that triad is DIC."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"DIC: the mechanism",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Thrombin everywhere",["tissue factor flood", "fibrin in small vessels", "kidney · lung · brain"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Consumption",["platelets used up", "fibrinogen falls", "factors depleted"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Fibrinolysis",["plasmin breaks fibrin", "D-dimer rises", "degradation products", "impair clotting"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"microthrombi + consumption + fibrinolysis")}</g>
</svg>`});

SC.push({title:"DIC: labs, smear and the patient",steps:[
 "The laboratory pattern follows the mechanism: platelet count falls, fibrinogen falls, and both PT and PTT prolong as factors are consumed. D-dimer and fibrin degradation products rise sharply.",
 "On the blood smear, red cells sheared by fibrin strands appear as schistocytes, fragmented helmet-shaped cells. That gives a microangiopathic hemolytic anemia alongside the coagulopathy.",
 "Clinically the patient bleeds from venipuncture sites, gums and wounds, while microthrombi cause organ ischemia: renal failure, respiratory distress, confusion, and in meningococcemia, purpura fulminans. Bleeding plus clotting is the signature."],
html:()=>TABLE("DIC: labs, smear and the patient",["Test", "DIC result", "Why"],[["Platelets", "↓ consumed", "trapped in microthrombi", 0], ["Fibrinogen", "↓ consumed", "converted to fibrin", 0], ["PT and PTT", "↑ prolonged", "factors depleted", 1], ["D-dimer / FDPs", "↑↑ raised", "fibrin broken down", 1], ["Blood smear", "schistocytes", "red cells sheared by fibrin", 2], ["Patient", "bleeds + organ ischemia", "consumption meets microclots", 2]],"low platelets, low fibrinogen, long PT/PTT, high D-dimer")});

SC.push({title:"DIC: treatment principles",steps:[
 "The first treatment is the trigger: antibiotics and source control in sepsis, delivery in obstetric DIC, chemotherapy in leukemia. DIC does not resolve while tissue factor keeps pouring in.",
 "Support what is missing when the patient is bleeding or needs a procedure: platelets, fresh frozen plasma for factors, and cryoprecipitate when fibrinogen is very low. Do not transfuse numbers in a patient who is not bleeding.",
 "Heparin has a narrow role: when thrombosis dominates, such as large-vessel clots or purpura fulminans with acral ischemia, and bleeding is controlled. It is never routine in bleeding DIC."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"DIC: treatment principles",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Treat the trigger",["antibiotics, source control", "deliver the placenta", "treat the leukemia"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Replace if bleeding",["platelets", "plasma for factors", "cryoprecipitate if", "fibrinogen very low"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Heparin: selective",["thrombosis dominant", "acral ischemia", "never routine", "in bleeding DIC"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"cause first, replace for bleeding")}</g>
</svg>`});

SC.push({title:"TTP versus DIC",steps:[
 "Thrombotic thrombocytopenic purpura, TTP, also gives thrombocytopenia, schistocytes and microthrombi, so it is DIC's great mimic. The difference is mechanism: TTP is a platelet problem, not a factor-consumption problem.",
 "In TTP, deficiency of ADAMTS13 leaves ultra-large von Willebrand factor multimers uncleaved; platelets stick to them and form platelet-rich microthrombi. Because factors are not consumed, PT, PTT and fibrinogen stay normal.",
 "That single contrast decides treatment: TTP needs urgent plasma exchange to remove antibody and supply ADAMTS13, and platelet transfusion can worsen it. Normal coagulation tests with schistocytes and very low platelets: think TTP, act fast."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"TTP versus DIC",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","DIC",["factors consumed", "PT/PTT prolonged", "fibrinogen low", "sick trigger present", "treat cause + support"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","TTP",["ADAMTS13 deficient", "PT/PTT normal", "fibrinogen normal", "platelets very low", "urgent plasma exchange"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"normal PT/PTT + schistocytes: think TTP")}</g>
</svg>`});

SC.push(CHECK(1,[
 ["DIC labs: platelets, fibrinogen, PT/PTT, D-dimer?", "↓ ↓ prolonged ↑↑", "Checkpoint one. Pause and answer. First: in DIC, what happens to platelets, fibrinogen, PT and PTT, and D-dimer? The answer: platelets and fibrinogen fall from consumption, PT and PTT prolong, and D-dimer rises sharply."],
 ["Schistocytes, very low platelets, normal PT/PTT?", "TTP: ADAMTS13 deficiency", "Second: schistocytes and severe thrombocytopenia but normal PT, PTT and fibrinogen. Diagnosis? The answer: thrombotic thrombocytopenic purpura from ADAMTS13 deficiency. It needs urgent plasma exchange."],
 ["Why does DIC bleed and clot at the same time?", "Microthrombi consume platelets/factors", "Third: why bleeding and clotting together in DIC? The answer: fibrin microthrombi consume platelets and factors, so small vessels clot while the depleted blood cannot clot at wound sites."]]));

SC.push({title:"Hypercoagulable states: the map",steps:[
 "Now the opposite problem: blood that clots too easily, mainly in veins. Inherited causes are defects in the natural anticoagulant brakes or excess of a procoagulant factor, and they present with venous thromboembolism, often young or recurrent.",
 "Acquired causes are more common overall: immobility, surgery, cancer, estrogen, pregnancy, obesity and antiphospholipid syndrome. Usually an inherited tendency plus an acquired trigger together produce the clot.",
 "So the history matters: unprovoked clot, clot at a young age, recurrent clots, clots in unusual sites, or strong family history point to an inherited cause worth testing."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Hypercoagulable states: the map",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","Inherited",["brake missing: protein C,", "protein S, antithrombin", "push stronger: factor V", "Leiden, prothrombin gene"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","Acquired",["immobility · surgery", "cancer · estrogen", "pregnancy · obesity", "antiphospholipid syndrome"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"inherited tendency + acquired trigger = clot")}</g>
</svg>`});

SC.push({title:"Factor V Leiden",steps:[
 "Factor V Leiden is the most common inherited hypercoagulable state. A point mutation changes factor Va so activated protein C cannot cut and inactivate it: the cofactor survives, thrombin generation continues, and venous clot risk rises.",
 "This is called activated protein C resistance. Heterozygotes have a several-fold risk, homozygotes much more, and risk multiplies with estrogen contraceptives, pregnancy or immobility.",
 "Note what it does not do: it mainly causes venous, not arterial, thrombosis, and routine PT and PTT are normal. The defect is in switching factor Va off, not in the cascade tests."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Factor V Leiden",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","The mutation",["factor V point mutation", "factor Va resists", "activated protein C"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","The effect",["Va not switched off", "thrombin generation", "continues → venous clot"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","The context",["most common inherited", "risk × estrogen,", "pregnancy, immobility"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"factor Va that protein C cannot cut")}</g>
</svg>`});

SC.push({title:"Prothrombin mutation and homocysteine",steps:[
 "The prothrombin gene mutation, G20210A, raises plasma prothrombin levels, so more thrombin can be generated. It is the second most common inherited cause of venous thrombosis, after factor V Leiden.",
 "Homocysteine is different: elevated levels injure endothelium and promote clotting in both arteries and veins. Causes include folate or vitamin B12 deficiency and inherited enzyme defects such as cystathionine beta-synthase deficiency.",
 "Severe homocysteinemia in childhood also brings lens dislocation and skeletal changes, the homocystinuria picture. For the exam: prothrombin mutation means more thrombin; homocysteine means arterial plus venous risk."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Prothrombin mutation and homocysteine",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","Prothrombin G20210A",["more prothrombin", "in plasma", "more thrombin made", "venous thrombosis", "second most common"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","Homocysteine ↑",["endothelial injury", "arterial + venous clots", "folate / B12 deficiency", "cystathionine synthase", "defect: homocystinuria"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"more thrombin · injured endothelium")}</g>
</svg>`});

SC.push({title:"Protein C and protein S deficiency",steps:[
 "Protein C is a natural brake: activated by thrombin bound to endothelial thrombomodulin, and with protein S as its cofactor, it inactivates factors Va and VIIIa. Deficiency of either removes that brake.",
 "Heterozygous deficiency causes venous thromboembolism, often young. Severe homozygous protein C deficiency in a newborn causes purpura fulminans, widespread skin thrombosis and necrosis.",
 "The classic trap is warfarin skin necrosis: warfarin lowers protein C early, before the procoagulant factors fall, so a protein-C-deficient patient started on warfarin without heparin cover can thrombose skin vessels. Bridge first."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Protein C and protein S deficiency",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","The brake",["protein C + protein S", "inactivate Va and VIIIa", "thrombomodulin activates"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Deficiency",["venous clots, young", "newborn homozygous:", "purpura fulminans"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Warfarin trap",["protein C falls first", "skin necrosis if", "no heparin bridging"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"brake on Va/VIIIa: protein C with S")}</g>
</svg>`});

SC.push({title:"Antithrombin deficiency",steps:[
 "Antithrombin is the other great brake: it inactivates thrombin and factor Xa, and heparin works by accelerating antithrombin a thousand-fold. Deficiency therefore causes venous thrombosis and a very practical problem.",
 "That problem is heparin resistance: standard heparin doses fail to prolong the PTT because there is too little antithrombin for heparin to work through. Think of it when heparin simply does not take.",
 "Antithrombin is also lost in urine in nephrotic syndrome, an acquired deficiency that helps explain renal vein thrombosis in those patients. Missing brake, heparin cannot work: that pairing is the pearl."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Antithrombin deficiency",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","The brake",["antithrombin inactivates", "thrombin and factor Xa", "heparin accelerates it"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Deficiency",["venous thrombosis", "heparin resistance:", "PTT will not prolong"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Acquired loss",["nephrotic syndrome", "antithrombin in urine", "renal vein thrombosis"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"no antithrombin, heparin has nothing to amplify")}</g>
</svg>`});

SC.push({title:"Antiphospholipid syndrome",steps:[
 "Antiphospholipid syndrome is the acquired hypercoagulable state that breaks the venous-only rule: it causes arterial and venous thrombosis, plus recurrent pregnancy loss from placental thrombosis.",
 "Three antibodies define it: lupus anticoagulant, anticardiolipin, and anti-beta-2 glycoprotein I. Anticardiolipin cross-reacts with the syphilis test, giving a false-positive VDRL.",
 "Lupus anticoagulant is the paradox: it prolongs the PTT in the test tube by interfering with phospholipid, yet promotes clotting in the patient. A long PTT with clots, not bleeding, should make you think of it."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Antiphospholipid syndrome",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Clinical",["arterial + venous clots", "recurrent pregnancy loss", "placental thrombosis"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Antibodies",["lupus anticoagulant", "anticardiolipin:", "false-positive VDRL", "anti-β2-glycoprotein I"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","The paradox",["PTT prolonged in vitro", "clotting in vivo", "long PTT, yet clots"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"clots + pregnancy loss + false-positive VDRL")}</g>
</svg>`});

SC.push({title:"Acquired risks, heparin and warfarin",steps:[
 "Most clots need no gene: surgery, immobility, cancer releasing tissue factor, estrogen, pregnancy, obesity, smoking and prior clot are the everyday drivers. Prevention and treatment therefore target the cascade itself.",
 "Heparin activates antithrombin, works immediately, is monitored by PTT or anti-Xa level, and is reversed by protamine. Its danger is heparin-induced thrombocytopenia, a platelet-activating antibody causing clots as platelets fall.",
 "Warfarin blocks vitamin K recycling, lowering factors II, VII, IX and X and proteins C and S. It is slow, monitored by PT and INR, reversed by vitamin K or plasma products, and needs heparin bridging at the start."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Acquired risks, heparin and warfarin",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","Heparin",["activates antithrombin", "immediate · IV or SC", "monitor PTT / anti-Xa", "reverse: protamine", "risk: HIT clots"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","Warfarin",["blocks vitamin K cycle", "factors II VII IX X ↓", "proteins C and S ↓", "monitor PT / INR", "slow: bridge with heparin"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"heparin now, warfarin later: bridge the gap")}</g>
</svg>`});

SC.push(CHECK(2,[
 ["Most common inherited hypercoagulable state?", "Factor V Leiden (APC resistance)", "Checkpoint two. Pause and answer. First: the most common inherited hypercoagulable state? The answer: factor V Leiden, where factor Va resists inactivation by activated protein C."],
 ["Heparin will not prolong the PTT: think?", "Antithrombin deficiency", "Second: heparin resistance, where the PTT will not prolong despite large doses. Think what? The answer: antithrombin deficiency, because heparin works through antithrombin."],
 ["Long PTT, clots, pregnancy loss, false + VDRL?", "Antiphospholipid syndrome", "Third: prolonged PTT yet arterial and venous clots, recurrent pregnancy loss and a false-positive VDRL. The answer: antiphospholipid syndrome, with lupus anticoagulant prolonging the PTT in vitro while promoting clotting in vivo."]]));

SC.push({title:"Summary: other hemostasis disorders",steps:[
 "Line it up. DIC is consumption: tissue factor flood, microthrombi, platelets and fibrinogen down, PT and PTT up, D-dimer up, schistocytes on the smear, bleeding and organ ischemia together. Treat the trigger.",
 "TTP mimics DIC but spares the factors: ADAMTS13 deficiency, platelet-rich microthrombi, normal PT, PTT and fibrinogen, and it needs urgent plasma exchange, not platelets.",
 "Hypercoagulable states remove brakes or add push: factor V Leiden, prothrombin mutation, protein C, protein S and antithrombin deficiency, homocysteine, and antiphospholipid syndrome with its paradoxical long PTT. Name the brake, and the clot explains itself."],
html:()=>TABLE("Summary: other hemostasis disorders",["Disorder", "Mechanism", "Signature"],[["DIC", "tissue factor, consumption", "↓ platelets/fibrinogen, ↑ PT/PTT, ↑ D-dimer", 0], ["TTP", "ADAMTS13 deficient", "schistocytes, normal PT/PTT", 0], ["Factor V Leiden", "Va resists protein C", "most common inherited, venous", 1], ["Protein C / S ↓", "brake on Va/VIIIa lost", "warfarin skin necrosis", 1], ["Antithrombin ↓", "thrombin/Xa unchecked", "heparin resistance", 2], ["Antiphospholipid", "autoantibodies", "arterial + venous, pregnancy loss", 2]],"consumption, missing brake, or extra push")});

const Q=[
 {
  "q": "In DIC, the typical laboratory pattern is:",
  "o": [
   "Low platelets, low fibrinogen, prolonged PT/PTT, high D-dimer",
   "High platelets, high fibrinogen, short PT/PTT",
   "Normal platelets with isolated prolonged PTT"
  ],
  "a": 0,
  "w": "Consumption lowers platelets and fibrinogen and prolongs PT/PTT, while fibrinolysis raises D-dimer."
 },
 {
  "q": "Schistocytes in DIC result from:",
  "o": [
   "Red cells sheared by fibrin strands in small vessels",
   "Antibody-mediated red cell destruction",
   "Iron-deficient red cell production"
  ],
  "a": 0,
  "w": "Fibrin strands across microvessels fragment passing red cells: microangiopathic hemolysis."
 },
 {
  "q": "Which is a classic trigger of DIC?",
  "o": [
   "Acute promyelocytic leukemia",
   "Iron deficiency anemia",
   "Vitamin B12 deficiency"
  ],
  "a": 0,
  "w": "APL blasts release procoagulant granules; sepsis, obstetric catastrophe and trauma are the other classic triggers."
 },
 {
  "q": "TTP is distinguished from DIC by:",
  "o": [
   "Normal PT, PTT and fibrinogen",
   "Absent schistocytes",
   "High fibrinogen and high platelets"
  ],
  "a": 0,
  "w": "TTP consumes platelets into von Willebrand factor-rich microthrombi but does not consume clotting factors, so coagulation tests stay normal."
 },
 {
  "q": "Factor V Leiden causes thrombosis because factor Va:",
  "o": [
   "Resists inactivation by activated protein C",
   "Cannot be produced",
   "Binds heparin abnormally"
  ],
  "a": 0,
  "w": "The mutation removes a protein C cleavage site: activated protein C resistance."
 },
 {
  "q": "The prothrombin G20210A mutation acts by:",
  "o": [
   "Raising plasma prothrombin levels",
   "Destroying antithrombin",
   "Blocking protein S synthesis"
  ],
  "a": 0,
  "w": "More prothrombin means more thrombin can be generated; second most common inherited cause."
 },
 {
  "q": "Warfarin skin necrosis in protein C deficiency occurs because:",
  "o": [
   "Protein C falls before procoagulant factors",
   "Warfarin directly destroys skin vessels",
   "Platelets are activated by warfarin"
  ],
  "a": 0,
  "w": "Protein C has a short half-life, so the brake disappears first; heparin bridging prevents it."
 },
 {
  "q": "Heparin resistance suggests deficiency of:",
  "o": [
   "Antithrombin",
   "Factor VIII",
   "Von Willebrand factor"
  ],
  "a": 0,
  "w": "Heparin works by accelerating antithrombin; without it, the PTT does not prolong."
 },
 {
  "q": "Lupus anticoagulant is paradoxical because it:",
  "o": [
   "Prolongs PTT in vitro but promotes clotting in vivo",
   "Shortens PTT and causes bleeding",
   "Only affects arterial vessels"
  ],
  "a": 0,
  "w": "It interferes with phospholipid in the assay yet is prothrombotic in the patient, in antiphospholipid syndrome."
 },
 {
  "q": "Elevated homocysteine increases risk of:",
  "o": [
   "Both arterial and venous thrombosis",
   "Only mucocutaneous bleeding",
   "Only hemolytic anemia"
  ],
  "a": 0,
  "w": "Homocysteine injures endothelium; folate/B12 deficiency and cystathionine beta-synthase defects raise it."
 }
];

const V=[
 {
  "t": "Bleeding after placental abruption",
  "s": "A 29-year-old woman delivers after a placental abruption and then oozes from every venipuncture site. Platelets 62,000/µL, fibrinogen very low, PT and PTT prolonged, D-dimer markedly elevated, and the smear shows schistocytes.",
  "q": "Most likely diagnosis and first principle of treatment?",
  "o": [
   "DIC; treat the trigger and replace components if bleeding",
   "TTP; urgent plasma exchange",
   "ITP; IVIG and steroids",
   "Hemophilia A; factor VIII concentrate",
   "Antiphospholipid syndrome; lifelong warfarin"
  ],
  "a": 0,
  "w": [
   "Obstetric catastrophe with consumption labs and schistocytes is DIC: remove the trigger and support platelets, plasma and cryoprecipitate for bleeding.",
   "TTP spares PT/PTT and fibrinogen; here all are consumed.",
   "ITP is isolated thrombocytopenia with normal coagulation tests.",
   "Hemophilia prolongs PTT alone with normal platelets and fibrinogen.",
   "APS causes clots and pregnancy loss, not acute consumption bleeding."
  ]
 },
 {
  "t": "Confusion, purpura, normal coagulation",
  "s": "A 41-year-old woman has fluctuating confusion, fever, petechiae and dark urine. Platelets 14,000/µL, hemoglobin low with many schistocytes, creatinine mildly raised, but PT, PTT and fibrinogen are normal.",
  "q": "Best immediate treatment?",
  "o": [
   "Urgent plasma exchange for TTP",
   "Platelet transfusion to normalize the count",
   "Heparin infusion for DIC",
   "Vitamin K and plasma for warfarin reversal",
   "Splenectomy"
  ],
  "a": 0,
  "w": [
   "Microangiopathic hemolysis, severe thrombocytopenia, neurologic signs and normal coagulation tests point to TTP from ADAMTS13 deficiency: plasma exchange is urgent.",
   "Platelet transfusion can fuel microthrombi in TTP and is avoided without life-threatening bleeding.",
   "DIC would prolong PT/PTT and lower fibrinogen.",
   "No warfarin story and coagulation tests are normal.",
   "Splenectomy is not the acute treatment for TTP."
  ]
 },
 {
  "t": "Clot on the pill at nineteen",
  "s": "A 19-year-old woman develops a deep vein thrombosis two months after starting estrogen contraceptives. Her mother and maternal aunt both had venous clots in their twenties. Testing shows activated protein C resistance.",
  "q": "What is the underlying defect?",
  "o": [
   "Factor V Leiden: factor Va resists protein C",
   "Antithrombin deficiency with heparin resistance",
   "Lupus anticoagulant prolonging PTT",
   "Prothrombin deficiency",
   "ADAMTS13 deficiency"
  ],
  "a": 0,
  "w": [
   "Activated protein C resistance in a young woman with family history and estrogen-provoked venous clot is factor V Leiden, the most common inherited cause.",
   "Antithrombin deficiency presents with heparin resistance, not APC resistance.",
   "Lupus anticoagulant is an acquired antibody with arterial clots and pregnancy loss.",
   "Prothrombin gene mutation raises prothrombin; deficiency would bleed.",
   "ADAMTS13 deficiency causes TTP, not isolated DVT."
  ]
 },
 {
  "t": "Recurrent miscarriage and a stroke",
  "s": "A 34-year-old woman has had three first-trimester miscarriages and now an ischemic stroke. PTT is prolonged but does not correct on mixing study, VDRL is positive with a negative confirmatory treponemal test, and anti-beta-2 glycoprotein I antibodies are present.",
  "q": "Most likely diagnosis?",
  "o": [
   "Antiphospholipid syndrome",
   "Hemophilia carrier state",
   "DIC from sepsis",
   "Protein S deficiency alone",
   "Heparin-induced thrombocytopenia"
  ],
  "a": 0,
  "w": [
   "Arterial thrombosis, recurrent pregnancy loss, lupus anticoagulant effect on PTT, false-positive VDRL and anti-beta-2 glycoprotein I define antiphospholipid syndrome.",
   "A hemophilia carrier would bleed, not clot and miscarry.",
   "DIC is acute consumption in a critically ill patient.",
   "Protein S deficiency causes venous clots, not this antibody pattern.",
   "HIT follows heparin exposure with falling platelets."
  ]
 }
];

ANIM.lesson({slug:"other-hemostasis-disorders",audio:1,les:["p-hemostasis"],title:"4.3 Other hemostasis disorders: DIC and hypercoagulable states",crumb:"Pathology · Hemostasis",
 lede:"When clotting and bleeding collide: DIC in full (triggers, tissue-factor mechanism, consumption labs, schistocytes, treatment), TTP versus DIC, and the hypercoagulable states — factor V Leiden, prothrombin mutation, protein C/S and antithrombin deficiency, antiphospholipid syndrome, homocysteine, acquired risks, and heparin/warfarin basics.",
 recap:`<table class="tbl"><thead><tr><th>Disorder</th><th>Mechanism</th><th>Signature</th></tr></thead><tbody>
<tr><td>DIC</td><td>Tissue factor flood → microthrombi, consumption, fibrinolysis; triggers: sepsis, obstetric catastrophe, trauma, APL</td><td>Platelets ↓, fibrinogen ↓, PT/PTT ↑, D-dimer ↑↑, schistocytes; bleeding + organ ischemia; treat trigger, replace if bleeding</td></tr>
<tr><td>TTP vs DIC</td><td>ADAMTS13 deficiency → ultra-large vWF, platelet-rich microthrombi; factors not consumed</td><td>Schistocytes + very low platelets with normal PT/PTT/fibrinogen; urgent plasma exchange, avoid platelets</td></tr>
<tr><td>Factor V Leiden</td><td>Factor Va resists activated protein C</td><td>Most common inherited; venous clots, risk multiplied by estrogen/pregnancy</td></tr>
<tr><td>Prothrombin G20210A</td><td>Raised plasma prothrombin</td><td>Second most common inherited; venous thrombosis</td></tr>
<tr><td>Protein C / S ↓</td><td>Brake on Va/VIIIa lost (S is cofactor)</td><td>Venous clots young; newborn purpura fulminans; warfarin skin necrosis without bridging</td></tr>
<tr><td>Antithrombin ↓</td><td>Thrombin/Xa unchecked; heparin needs antithrombin</td><td>Heparin resistance; acquired loss in nephrotic syndrome → renal vein thrombosis</td></tr>
<tr><td>Antiphospholipid</td><td>Lupus anticoagulant, anticardiolipin, anti-β2-glycoprotein I</td><td>Arterial + venous clots, pregnancy loss, false-positive VDRL, PTT prolonged in vitro</td></tr>
<tr><td>Homocysteine ↑</td><td>Endothelial injury; folate/B12 deficiency, cystathionine synthase defect</td><td>Arterial + venous thrombosis; homocystinuria adds lens dislocation</td></tr>
<tr><td>Heparin / warfarin</td><td>Heparin activates antithrombin, immediate, PTT/anti-Xa, protamine reverses; warfarin blocks vitamin K, factors II VII IX X and proteins C/S fall, PT/INR</td><td>Bridge warfarin start with heparin; watch for HIT on heparin</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>DIC pattern:</b> platelets ↓, fibrinogen ↓, PT/PTT ↑, D-dimer ↑↑, schistocytes — bleeding and clotting together, always with a trigger.</div>
<div class="pearl"><b>TTP vs DIC:</b> normal PT/PTT/fibrinogen with schistocytes and very low platelets is TTP until proven otherwise — plasma exchange, not platelets.</div>
<div class="pearl"><b>Long PTT that clots:</b> lupus anticoagulant prolongs the test in vitro and thromboses the patient in vivo.</div></div>`,quiz:Q,cases:V});
