/* Animated lesson: Thrombosis (MedPath Pathology, hemostasis). Original content. */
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


SC.push({title:"Thrombosis: hemostasis in the wrong place",steps:[
 "A thrombus is a blood clot formed inside a living vessel or heart chamber, built from platelets, fibrin and trapped red cells. It is hemostasis happening where and when it should not.",
 "That distinguishes it from a postmortem clot, which forms after circulation stops, and from a hematoma, blood escaped outside the vessel. A thrombus is attached to the vessel wall and can obstruct flow or break off and embolize.",
 "This lesson asks three questions: why thrombi form, how arterial and venous thrombi differ, and what becomes of them. The answers run through Virchow's triad, lines of Zahn, and the fate of a clot."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Thrombosis: hemostasis in the wrong place",'t-h2','data-s="0"')}
<g data-s="0">${VESSEL(70,170,660)}${RBC2(150,213)}${RBC2(235,213)}${PLT(565,213)}${PLT(650,213)}${T(400,140,"flowing blood: platelets + red cells",'t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(330,186,140,54,'#d1344b')}${T(400,220,"THROMBUS",'t-l f-white','style="font-size:16px"')}${SHARD(400,310)}${T(400,352,"attached to the vessel wall",'t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(140,384,520,"a clot inside a living vessel, attached to its wall")}</g>
</svg>`});

SC.push({title:"Virchow triad: why thrombi form",steps:[
 "Rudolf Virchow grouped the causes of thrombosis into three: endothelial injury, abnormal blood flow, and hypercoagulability of the blood. Every thrombus can be traced to one or more of the three.",
 "Endothelial injury exposes collagen and tissue factor and removes the endothelium's natural anticoagulant surface. Abnormal flow, whether stasis or turbulence, lets platelets and factors linger where they should be washed away.",
 "Hypercoagulability tilts the blood itself toward clotting, inherited or acquired. The next three scenes take each leg of the triad in turn, then we compare the thrombi they produce."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Virchow triad: why thrombi form",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","1 · Endothelial injury",["collagen exposed", "tissue factor exposed", "anticoagulant surface lost"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","2 · Abnormal flow",["stasis: blood lingers", "turbulence: platelets", "driven to the wall"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","3 · Hypercoagulability",["brakes missing", "procoagulants excess", "blood tips to clotting"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"injury · abnormal flow · hypercoagulability")}</g>
</svg>`});

SC.push({title:"Leg one: endothelial injury",steps:[
 "Intact endothelium is actively antithrombotic: it makes nitric oxide and prostacyclin, displays thrombomodulin to activate protein C, and keeps platelets from touching collagen. Injury strips all of that away.",
 "The dominant cause in arteries is atherosclerosis: a ruptured or eroded plaque exposes a thrombogenic core, and platelets pile on within minutes. Hypertension, smoking, diabetes and high lipids injure endothelium chronically and feed the plaque.",
 "Other injuries include vasculitis, trauma, surgery, indwelling catheters, and toxins such as bacterial endotoxin. Wherever the lining breaks, the clotting machinery reads it as a wound to seal."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Leg one: endothelial injury",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Healthy endothelium",["nitric oxide, prostacyclin", "thrombomodulin → protein C", "platelets kept away"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Atherosclerosis",["plaque rupture or erosion", "thrombogenic core exposed", "platelets pile on fast"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Other injury",["vasculitis · trauma", "catheters · endotoxin", "smoking, hypertension"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"a broken lining reads as a wound")}</g>
</svg>`});

SC.push({title:"Leg two: stasis and abnormal flow",steps:[
 "Flowing blood protects itself: it dilutes activated factors, washes them to the liver for clearance, and keeps platelets in the center of the stream. Stasis removes that protection, and factors accumulate where they are made.",
 "Venous stasis is the everyday example: immobility after surgery or on a long flight, heart failure, varicose veins, and compression of pelvic veins in pregnancy. Deep vein thrombosis is stasis meeting hypercoagulability.",
 "Turbulence injures and activates too: at arterial bifurcations, in aneurysms where blood swirls, and in a fibrillating atrium where the appendage barely empties and clot forms. Slow or swirling, abnormal flow lets clot start."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Leg two: stasis and abnormal flow",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Flow protects",["dilutes activated factors", "clears them to liver", "platelets stay central"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Stasis",["immobility · heart failure", "varicose veins", "pregnancy compression"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Turbulence",["bifurcations · aneurysms", "atrial fibrillation", "appendage clot"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"slow or swirling blood lets clot start")}</g>
</svg>`});

SC.push({title:"Leg three: hypercoagulability, a recap",steps:[
 "The third leg is the blood itself, the subject of the last lesson. Inherited causes remove brakes: factor V Leiden, protein C, protein S and antithrombin deficiency, and the prothrombin gene mutation adds push.",
 "Acquired causes are commoner: cancer releasing tissue factor, estrogen and pregnancy, antiphospholipid syndrome, heparin-induced thrombocytopenia, smoking and obesity. Many patients carry one inherited and one acquired hit together.",
 "Hypercoagulability alone rarely clots a healthy, flowing vein; it needs a partner from the triad, usually stasis or injury. That is why a long flight unmasks factor V Leiden."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Leg three: hypercoagulability, a recap",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","Inherited",["factor V Leiden", "prothrombin mutation", "protein C / S deficiency", "antithrombin deficiency"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","Acquired",["cancer · estrogen", "pregnancy · APS", "HIT · smoking", "obesity · prior clot"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"hypercoagulability needs a partner leg")}</g>
</svg>`});

SC.push({title:"Arterial versus venous thrombi",steps:[
 "Where a thrombus forms shapes what it is made of. Arterial thrombi form under fast flow, usually on a ruptured atherosclerotic plaque, and are platelet-rich and pale: white thrombi. They grow against the flow and occlude the artery.",
 "Venous thrombi form under slow flow, are rich in red cells trapped in fibrin, and look red. They propagate in the direction of flow, often with a long free-floating tail that can detach and embolize to the lungs.",
 "The treatment logic follows composition: arterial clots are fought mainly with antiplatelet drugs, venous clots with anticoagulants. White and platelet, red and fibrin: flow decides."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Arterial versus venous thrombi",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","Arterial thrombus",["fast flow, plaque rupture", "platelet-rich, pale: white", "grows against flow", "occludes: MI, stroke", "antiplatelet therapy"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","Venous thrombus",["slow flow, stasis", "red-cell rich, red", "propagates with flow", "tail embolizes to lungs", "anticoagulant therapy"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"white platelet arterial · red fibrin venous")}</g>
</svg>`});

SC.push(CHECK(1,[
 ["Name Virchow triad", "Endothelial injury, abnormal flow, hypercoagulability", "Checkpoint one. Pause and answer. First: name Virchow's triad. The answer: endothelial injury, abnormal blood flow from stasis or turbulence, and hypercoagulability of the blood."],
 ["Arterial vs venous thrombus composition?", "Arterial white platelet-rich; venous red fibrin/RBC", "Second: how do arterial and venous thrombi differ in composition? The answer: arterial thrombi are pale and platelet-rich on ruptured plaque; venous thrombi are red, rich in fibrin and trapped red cells from stasis."],
 ["Why does a long flight unmask factor V Leiden?", "Stasis partners hypercoagulability", "Third: why does a long flight unmask factor V Leiden? The answer: hypercoagulability alone rarely clots a flowing vein; stasis from immobility supplies the second leg of the triad."]]));

SC.push({title:"Lines of Zahn and telling clots apart",steps:[
 "Under the microscope and on cut section, a thrombus formed in flowing blood shows lines of Zahn: alternating pale layers of platelets and fibrin and darker layers of red cells, laid down as flow pulses over the growing clot.",
 "Lines of Zahn prove the clot formed during life in flowing blood. A postmortem clot has no such lamination: it is gelatinous, unattached, and separates into a dark red dependent part, currant jelly, and a pale upper part, chicken fat.",
 "Attachment matters too: a thrombus is fixed to the vessel wall at its origin, while a postmortem clot lifts out as a cast. For the pathologist, lamination plus attachment equals antemortem thrombus."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Lines of Zahn and telling clots apart",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Lines of Zahn",["pale platelet-fibrin layers", "dark red-cell layers", "formed in flowing blood"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Postmortem clot",["no lamination", "currant jelly below", "chicken fat above"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Attachment",["thrombus fixed to wall", "postmortem clot lifts out", "as a loose cast"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"laminated + attached = formed in life")}</g>
</svg>`});

SC.push({title:"Fate one: dissolution",steps:[
 "A thrombus is not necessarily permanent. The fibrinolytic system, plasmin generated from plasminogen by tissue plasminogen activator, can dissolve a fresh thrombus completely, especially a small one, restoring flow.",
 "That is the basis of thrombolytic therapy: drugs such as alteplase drive plasmin formation to dissolve an occlusive coronary or large pulmonary clot, at the price of bleeding risk elsewhere.",
 "Dissolution works best early, while the clot is fresh fibrin. An older, organized thrombus resists lysis, which is why timing decides thrombolysis in stroke and heart attack."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Fate one: dissolution",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Fibrinolysis",["plasminogen → plasmin", "tPA drives conversion", "fibrin broken down"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Thrombolytic drugs",["alteplase and kin", "dissolve occlusive clot", "bleeding risk is price"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Timing",["fresh fibrin lyses", "organized clot resists", "early treatment wins"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"fresh clot can dissolve: plasmin at work")}</g>
</svg>`});

SC.push({title:"Fates two to four: organize, recanalize, embolize",steps:[
 "If a thrombus is not dissolved, it organizes: macrophages clear debris, fibroblasts and capillaries grow in from the wall, and the clot becomes scar-like tissue incorporated into the vessel wall.",
 "Within that organized tissue, new small channels can form through the old clot: recanalization, partially restoring flow. It is why an old occluded vein may reopen as several small lumens instead of one.",
 "The dangerous fates are propagation, extension along the vessel, and embolization, when a fragment breaks off and lodges downstream. Propagation and embolization, dissolution, organization with recanalization: the four fates of every thrombus."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Fates two to four: organize, recanalize, embolize",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Organization",["macrophages clear debris", "fibroblasts, capillaries", "clot becomes scar"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Recanalization",["new channels form", "through organized clot", "flow partly restored"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Propagate / embolize",["extends along vessel", "fragment breaks off", "lodges downstream"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"dissolve · organize · recanalize · embolize")}</g>
</svg>`});

SC.push({title:"Deep vein thrombosis",steps:[
 "Deep vein thrombosis, DVT, usually forms in the deep veins of the calf and can propagate into the popliteal, femoral and iliac veins. The larger and more proximal the clot, the greater the embolic risk.",
 "Risk is Virchow in action: surgery and immobility for stasis, cancer and inherited defects for hypercoagulability, vein injury from trauma or catheters. Estrogen, pregnancy, obesity and prior DVT add further risk.",
 "Signs are unilateral leg swelling, pain and warmth, but many DVTs are silent, and the first sign may be a pulmonary embolism. That silence is why prophylaxis, not symptom-watching, protects surgical patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Deep vein thrombosis",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Where",["calf deep veins first", "propagates proximally", "proximal = more risk"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Why",["surgery, immobility", "cancer, inherited defects", "estrogen, pregnancy"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","How it shows",["unilateral swelling, pain", "often silent", "first sign may be PE"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"silent calf clot, dangerous proximal tail")}</g>
</svg>`});

SC.push({title:"Pulmonary embolism",steps:[
 "A pulmonary embolism is usually a fragment of leg DVT that traveled through the right heart into the pulmonary arteries. Most are small and may be silent; a saddle embolus straddling the bifurcation can kill suddenly.",
 "Typical features are sudden breathlessness, pleuritic chest pain, rapid heart rate and sometimes coughing blood. A large embolus strains the right ventricle, drops blood pressure, and causes obstructive shock.",
 "Lung infarction is the exception, not the rule, because bronchial arteries also supply the lung; infarction follows when that collateral supply is poor. Recurrent small emboli can scar the pulmonary circulation into chronic pulmonary hypertension."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Pulmonary embolism",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","The journey",["leg DVT fragment", "through right heart", "into pulmonary arteries"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","The presentation",["sudden breathlessness", "pleuritic pain, tachycardia", "large: RV strain, shock"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","The lung",["bronchial supply protects", "infarction is exception", "recurrent: pulmonary", "hypertension"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"sudden dyspnea after DVT risk: think PE")}</g>
</svg>`});

SC.push({title:"Plaque thrombosis: heart attack and stroke",steps:[
 "In arteries, thrombosis is usually the final act of atherosclerosis. A plaque ruptures or erodes, its lipid core and tissue factor meet blood, and platelets adhere, activate and aggregate into an occlusive white thrombus within minutes.",
 "In a coronary artery that means myocardial infarction; in a carotid or cerebral artery, ischemic stroke; in a leg artery, acute limb ischemia. The plaque took decades; the thrombus takes minutes.",
 "This is why antiplatelet drugs such as aspirin, and statins that stabilize plaque, prevent arterial events, while anticoagulants are reserved for selected cases. Treat the platelet and the plaque, not just the clot."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Plaque thrombosis: heart attack and stroke",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,"#fde8eb","#b3243a","Plaque event",["rupture or erosion", "lipid core + tissue factor", "meet flowing blood"],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,"#fff4d6","#7a5400","Occlusion",["coronary: heart attack", "cerebral: stroke", "leg: limb ischemia"],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,"#e3ecf9","#1f4a8a","Prevention",["aspirin antiplatelet", "statin stabilizes plaque", "decades vs minutes"],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,"plaque decades, thrombus minutes")}</g>
</svg>`});

SC.push({title:"Prevention and treatment principles",steps:[
 "Prevention attacks the triad: mobilize early after surgery, use compression and prophylactic heparin in high-risk inpatients, stop estrogen before major surgery where appropriate, and treat the underlying cancer or inflammation.",
 "Established venous clot is treated with anticoagulation, heparin first then an oral agent, to stop propagation while the body's fibrinolysis and organization clear the clot. Arterial clot leans on antiplatelet therapy, with thrombolysis or intervention for occlusive emergencies.",
 "An inferior vena cava filter is a last resort when anticoagulation is impossible and embolic risk is high. Match the drug to the clot: anticoagulant for red venous, antiplatelet for white arterial."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,"Prevention and treatment principles",'t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,"#fde8eb","#b3243a","Prevent",["early mobilization", "compression stockings", "prophylactic heparin", "remove provoking factors"],15)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,"#fff4d6","#7a5400","Treat",["venous: anticoagulate", "arterial: antiplatelet", "occlusive: lyse or intervene", "IVC filter: last resort"],15)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,"match the drug to the clot")}</g>
</svg>`});

SC.push(CHECK(2,[
 ["Lines of Zahn prove what?", "Clot formed in life, in flowing blood", "Checkpoint two. Pause and answer. First: what do lines of Zahn prove? The answer: the thrombus formed during life in flowing blood, unlike an unlaminated, unattached postmortem clot."],
 ["Four fates of a thrombus?", "Dissolve, organize, recanalize, embolize/propagate", "Second: the fates of a thrombus? The answer: dissolution by plasmin, organization into scar, recanalization with new channels, and propagation or embolization."],
 ["Why is lung infarction uncommon in PE?", "Bronchial arterial collateral supply", "Third: why does pulmonary embolism seldom infarct the lung? The answer: bronchial arteries provide a second blood supply, so infarction needs that collateral to fail too."]]));

SC.push({title:"Summary: thrombosis at a glance",steps:[
 "Line it up. Thrombi form by Virchow's triad: endothelial injury, abnormal flow from stasis or turbulence, and hypercoagulability, inherited or acquired. Usually two legs combine.",
 "Flow shapes the clot: arterial thrombi are white and platelet-rich on ruptured plaque; venous thrombi are red, fibrin and red-cell rich, with tails that embolize. Lines of Zahn and wall attachment prove a clot formed in life.",
 "Every thrombus meets a fate: dissolution by plasmin, organization into scar, recanalization with new channels, or propagation and embolization, as DVT to pulmonary embolism. Prevent by attacking the triad; treat venous with anticoagulants, arterial with antiplatelets."],
html:()=>TABLE("Summary: thrombosis at a glance",["Piece", "Key point", "Remember"],[["Virchow triad", "injury · abnormal flow · hypercoagulability", "usually two legs combine", 0], ["Arterial thrombus", "white, platelet-rich, plaque rupture", "MI and stroke; antiplatelet", 0], ["Venous thrombus", "red, fibrin/red-cell rich, stasis", "DVT tail → PE; anticoagulant", 1], ["Lines of Zahn", "pale/dark lamination, attached", "vs currant jelly / chicken fat", 1], ["Fates", "dissolve · organize · recanalize", "propagate and embolize", 2], ["Prevention", "mobilize, prophylactic heparin", "match drug to clot", 2]],"injury, flow, hypercoagulability: then fate decides")});

const Q=[
 {
  "q": "Virchow triad consists of:",
  "o": [
   "Endothelial injury, abnormal flow, hypercoagulability",
   "Platelets, fibrin, red cells",
   "Stasis, vasospasm, anemia"
  ],
  "a": 0,
  "w": "Injury, stasis/turbulence and hypercoagulability are the three legs; most thrombi combine two."
 },
 {
  "q": "Arterial thrombi are typically:",
  "o": [
   "Pale and platelet-rich, on ruptured plaque",
   "Red and red-cell rich, from stasis",
   "Unattached gelatinous casts"
  ],
  "a": 0,
  "w": "Fast flow over ruptured plaque builds a white platelet thrombus; red stasis thrombi are venous."
 },
 {
  "q": "Lines of Zahn indicate:",
  "o": [
   "A thrombus formed in flowing blood during life",
   "A postmortem clot",
   "A hematoma outside the vessel"
  ],
  "a": 0,
  "w": "Alternating pale platelet-fibrin and dark red-cell layers form only in flowing blood."
 },
 {
  "q": "A postmortem clot differs from a thrombus by being:",
  "o": [
   "Unattached, unlaminated, currant jelly and chicken fat",
   "Firmly attached with lines of Zahn",
   "Platelet-rich and white"
  ],
  "a": 0,
  "w": "After death blood settles into dark red and pale layers without lamination or wall attachment."
 },
 {
  "q": "Recanalization means:",
  "o": [
   "New channels form through an organized thrombus",
   "A thrombus breaks off and embolizes",
   "Plasmin dissolves fresh fibrin"
  ],
  "a": 0,
  "w": "Organization brings capillaries into the clot; channels through it partly restore flow."
 },
 {
  "q": "Most pulmonary emboli originate from:",
  "o": [
   "Deep veins of the leg",
   "Coronary arteries",
   "Portal vein"
  ],
  "a": 0,
  "w": "Leg DVT fragments travel via the right heart into pulmonary arteries."
 },
 {
  "q": "Lung infarction after PE is uncommon because:",
  "o": [
   "Bronchial arteries provide collateral supply",
   "Pulmonary arteries carry no blood",
   "Emboli never occlude vessels"
  ],
  "a": 0,
  "w": "Dual supply protects lung tissue unless bronchial collateral flow is poor."
 },
 {
  "q": "Atrial fibrillation promotes thrombosis mainly through:",
  "o": [
   "Stasis in the atrial appendage",
   "Endothelial plaque rupture",
   "Factor V Leiden"
  ],
  "a": 0,
  "w": "The appendage barely empties, so stasis lets clot form and later embolize to the brain."
 },
 {
  "q": "The final event in most myocardial infarctions is:",
  "o": [
   "Platelet-rich thrombosis on ruptured plaque",
   "Venous stasis in the leg",
   "DIC with consumption"
  ],
  "a": 0,
  "w": "Plaque rupture exposes tissue factor and lipid core; white thrombus occludes the coronary artery."
 },
 {
  "q": "Venous thromboembolism is treated primarily with:",
  "o": [
   "Anticoagulation to stop propagation",
   "Antiplatelet drugs alone",
   "Thrombolysis in every case"
  ],
  "a": 0,
  "w": "Anticoagulants halt extension while fibrinolysis and organization clear the red venous clot; lysis is for selected emergencies."
 }
];

const V=[
 {
  "t": "Swollen leg after hip surgery",
  "s": "A 68-year-old woman is five days post hip replacement and has been mostly in bed. Her left calf is swollen, warm and tender; the right leg is normal. Ultrasound shows thrombus in the femoral vein.",
  "q": "Which legs of Virchow triad best explain this?",
  "o": [
   "Stasis from immobility plus postoperative hypercoagulability and vein injury",
   "Endothelial plaque rupture in a coronary artery",
   "ADAMTS13 deficiency",
   "Platelet destruction by IgG",
   "Vitamin K deficiency"
  ],
  "a": 0,
  "w": [
   "Surgery gives tissue injury and a procoagulant state, bed rest gives stasis: a classic postoperative DVT.",
   "Plaque rupture causes arterial white thrombus, not femoral vein clot.",
   "ADAMTS13 deficiency causes TTP microthrombi with schistocytes.",
   "IgG platelet destruction is ITP, a bleeding disorder.",
   "Vitamin K deficiency impairs clotting factor production and causes bleeding."
  ]
 },
 {
  "t": "Sudden breathlessness on day seven",
  "s": "The same patient, now on day seven, suddenly becomes breathless with pleuritic chest pain, heart rate 122, and oxygen saturation 89 percent. Blood pressure is maintained.",
  "q": "Most likely diagnosis and mechanism?",
  "o": [
   "Pulmonary embolism from leg DVT fragment",
   "Myocardial infarction from plaque rupture",
   "TTP with microthrombi",
   "DIC with consumption",
   "Spontaneous pneumothorax from stasis"
  ],
  "a": 0,
  "w": [
   "Sudden dyspnea and pleuritic pain after DVT is pulmonary embolism until proven otherwise: a fragment traveled through the right heart.",
   "MI causes central crushing pain, not pleuritic pain after DVT.",
   "TTP gives schistocytes and severe thrombocytopenia, not this picture.",
   "DIC gives bleeding with consumption labs in a critically ill patient.",
   "Pneumothorax is not caused by stasis and lacks the DVT context."
  ]
 },
 {
  "t": "Crushing chest pain at dawn",
  "s": "A 59-year-old man with diabetes and a long smoking history wakes with crushing central chest pain radiating to the jaw, sweating and nausea. ECG shows ST elevation in the anterior leads.",
  "q": "What is the immediate vessel event?",
  "o": [
   "Platelet-rich thrombus on ruptured coronary plaque",
   "Red venous thrombus propagating with flow",
   "Postmortem clot formation",
   "Fibrin microthrombi consuming factors",
   "Vasculitis of the coronary vein"
  ],
  "a": 0,
  "w": [
   "Atherosclerotic plaque rupture exposes tissue factor; a white platelet thrombus occludes the coronary artery causing STEMI.",
   "Red stasis thrombi form in veins, not coronary arteries.",
   "Postmortem clots form after death and are unattached.",
   "That describes DIC, with bleeding and consumption.",
   "Coronary events are arterial plaque thrombosis, not venous vasculitis."
  ]
 },
 {
  "t": "Stroke with an irregular pulse",
  "s": "A 76-year-old woman with untreated atrial fibrillation develops sudden weakness of the right arm and slurred speech. Imaging shows an embolic infarct in the left middle cerebral artery territory; carotid arteries show no significant plaque.",
  "q": "Where did the embolus most likely form, and by which triad leg?",
  "o": [
   "Left atrial appendage, from stasis",
   "Leg deep vein, from hypercoagulability",
   "Coronary plaque, from endothelial injury",
   "Portal vein, from turbulence",
   "Aortic valve vegetation only"
  ],
  "a": 0,
  "w": [
   "In atrial fibrillation the left atrial appendage empties poorly; stasis thrombus embolizes to the brain.",
   "Leg DVT embolizes to lungs, not brain, without a right-to-left shunt.",
   "No carotid plaque and an embolic pattern point away from local plaque.",
   "Portal vein clot does not reach the cerebral arteries.",
   "Vegetation is possible in endocarditis but AF stasis fits best here."
  ]
 }
];

ANIM.lesson({slug:"thrombosis",audio:1,les:["p-hemostasis"],title:"4.4 Thrombosis: Virchow triad and the fate of a clot",crumb:"Pathology · Hemostasis",
 lede:"Why clots form inside living vessels: Virchow triad (endothelial injury, stasis and turbulence, hypercoagulability recap), arterial white versus venous red thrombi, lines of Zahn versus postmortem clot, the four fates (dissolution, organization, recanalization, embolization), DVT and pulmonary embolism, plaque thrombosis in heart attack and stroke, and prevention matched to the clot.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Virchow triad</td><td>Endothelial injury · abnormal flow (stasis/turbulence) · hypercoagulability; usually two legs combine</td></tr>
<tr><td>Endothelial injury</td><td>Atherosclerotic plaque rupture/erosion, vasculitis, trauma, catheters, endotoxin; healthy endothelium is antithrombotic</td></tr>
<tr><td>Abnormal flow</td><td>Stasis: immobility, heart failure, varicose veins, pregnancy; turbulence: bifurcations, aneurysms, atrial fibrillation appendage</td></tr>
<tr><td>Hypercoagulability</td><td>Inherited: factor V Leiden, prothrombin mutation, protein C/S, antithrombin; acquired: cancer, estrogen, pregnancy, APS, HIT</td></tr>
<tr><td>Arterial thrombus</td><td>White, platelet-rich, on ruptured plaque, grows against flow; MI, stroke, limb ischemia; antiplatelet therapy</td></tr>
<tr><td>Venous thrombus</td><td>Red, fibrin and red-cell rich, from stasis, propagates with flow, tail embolizes; anticoagulant therapy</td></tr>
<tr><td>Lines of Zahn</td><td>Alternating pale platelet-fibrin and dark red-cell layers, attached to wall = formed in life; postmortem clot is unattached currant jelly + chicken fat</td></tr>
<tr><td>Fates</td><td>Dissolution by plasmin (thrombolytics, early) · organization into scar · recanalization with new channels · propagation and embolization</td></tr>
<tr><td>DVT → PE</td><td>Calf veins propagate proximally, often silent; PE: sudden dyspnea, pleuritic pain, RV strain if large; infarction uncommon (bronchial supply)</td></tr>
<tr><td>Prevention</td><td>Mobilize, compression, prophylactic heparin; match drug to clot: anticoagulant venous, antiplatelet arterial; IVC filter last resort</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Flow decides composition:</b> fast arterial flow makes white platelet thrombus; slow venous flow makes red fibrin/red-cell thrombus.</div>
<div class="pearl"><b>Laminated + attached = antemortem:</b> lines of Zahn separate a true thrombus from a postmortem currant-jelly/chicken-fat clot.</div>
<div class="pearl"><b>Silent DVT, loud PE:</b> many leg clots give no signs until a fragment reaches the lungs — prophylaxis beats symptom-watching.</div></div>`,quiz:Q,cases:V});
