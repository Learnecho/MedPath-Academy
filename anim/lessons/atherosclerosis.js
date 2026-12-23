/* Animated lesson: Atherosclerosis and arteriosclerosis (MedPath Pathology, blood vessels and heart). Original content. */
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
const VESSEL=(x,y,cap)=>`<g transform="translate(${x} ${y})"><circle r="86" fill="#f6c9a8" stroke="#c47a4a" stroke-width="5"/><circle r="62" fill="#e8a0a8"/><circle r="46" fill="#fff5f5"/><path d="M-46 0 A46 46 0 0 1 46 0 Q20 ${cap} 0 ${cap} Q-24 ${cap} -46 0" fill="#f2c14e" stroke="#b98a12" stroke-width="3"/></g>`;
const FOAM=(x,y,r=34)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fde9b8" stroke="#c49a1a" stroke-width="3"/>${[[-14,-10],[12,-14],[0,4],[-16,14],[16,12]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="9" fill="#fff7dd" stroke="#d9b84a" stroke-width="2"/>`).join('')}<circle cx="${-r*.45}" cy="${-r*.45}" r="${r*.28}" fill="#7a5a12"/></g>`;

SC.push({title:'Arteriosclerosis: one word, three diseases',steps:[
 "Arteriosclerosis is the umbrella term for arterial wall thickening and stiffening, literally hardening of the arteries. It is not one disease. Where in the wall the change sits, and in which size of vessel, separates three patterns you must not confuse.",
 "First, Monckeberg medial calcific sclerosis calcifies the media of medium muscular arteries. Second, arteriolosclerosis thickens the walls of small arteries and arterioles, the pattern of hypertension and diabetes. Third, atherosclerosis builds lipid-rich plaques in the intima of large and medium arteries.",
 "Only atherosclerosis creates a fatty, inflamed plaque that can rupture and trigger thrombosis, so it dominates heart attacks and strokes. Keep the map simple: media calcified, small vessels thickened, or intimal plaque. The layer tells you the disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Arteriosclerosis: hardening, by layer and vessel size','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Monckeberg',['media calcified','medium muscular','arteries','lumen usually spared'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Arteriolosclerosis',['small arteries','and arterioles','hypertension, diabetes','wall thickening'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Atherosclerosis',['intimal lipid plaque','large + medium arteries','inflammation, rupture','thrombosis risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'the layer tells you the disease')}</g>
</svg>`});

SC.push({title:'Monckeberg medial calcific sclerosis',steps:[
 "In Monckeberg medial calcific sclerosis, calcium is deposited in the medial layer of medium-sized muscular arteries, such as the radial, ulnar and tibial arteries. It is seen with aging, diabetes and chronic kidney disease with disturbed calcium and phosphate balance.",
 "On imaging the calcified media outlines the vessel like a tram track, or a pipestem artery you can feel as a rigid cord. Crucially, the intima is not primarily diseased and the lumen is usually not narrowed, so this pattern by itself rarely causes ischemia.",
 "That makes Monckeberg a favorite distractor: a hard, calcified artery that does not explain a blocked lumen. If a patient has exertional leg pain or a heart attack, look for intimal atherosclerotic plaque, not medial calcium alone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Monckeberg: calcium in the media, lumen spared','t-h2','data-s="0"')}
<g data-s="0"><circle cx="230" cy="205" r="100" fill="#f6c9a8" stroke="#c47a4a" stroke-width="4"/><circle cx="230" cy="205" r="72" fill="none" stroke="#6b7280" stroke-width="16" stroke-dasharray="18 10"/><circle cx="230" cy="205" r="48" fill="#fff5f5"/>${T(230,345,'calcified media, open lumen','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,150,'tram-track, pipestem artery','#e3ecf9','#1f4a8a',13)}${PILL(575,215,'aging · diabetes · kidney disease','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(575,280,'rarely narrows the lumen itself','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,398,560,'a hard artery is not automatically a blocked artery')}</g>
</svg>`});

SC.push({title:'Arteriolosclerosis: hyaline versus hyperplastic',steps:[
 "Arteriolosclerosis affects small arteries and arterioles. In the hyaline pattern, plasma proteins leak into the wall and basement membrane material accumulates, producing a thick, pink, glassy wall with a narrowed lumen. Chronic hypertension and diabetes are the classic settings.",
 "Hyaline arteriolosclerosis in the kidney contributes to benign nephrosclerosis: shrunken, granular kidneys with slowly declining function. In diabetes, afferent and efferent arterioles can both be involved, a useful clue alongside diabetic glomerular change.",
 "The hyperplastic pattern is different and more dangerous: severe, malignant hypertension drives concentric, laminated smooth muscle proliferation, the onion-skin appearance, sometimes with fibrinoid necrosis of the wall. Onion skin plus very high blood pressure means malignant hypertension until proven otherwise."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Small vessels: glassy wall or onion skin','t-h2','data-s="0"')}
<g data-s="0"><circle cx="215" cy="195" r="88" fill="#f3c6d3" stroke="#b3243a" stroke-width="4"/><circle cx="215" cy="195" r="34" fill="#fff5f5"/>${T(215,322,'hyaline: pink, glassy, thick wall','t-s','style="font-size:14px;font-weight:700"')}${T(215,346,'chronic hypertension, diabetes','t-s','style="font-size:13px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,150,'kidney: benign nephrosclerosis','#fff4d6','#7a5400',13)}</g>
<g data-s="2"><g transform="translate(575 245)">${[78,62,46,30].map((r,i)=>`<circle r="${r}" fill="none" stroke="${i%2?'#d1344b':'#f2a0ae'}" stroke-width="13"/>`).join('')}<circle r="16" fill="#fff5f5"/></g>${T(575,352,'hyperplastic: onion skin, malignant hypertension','t-s','style="font-size:13px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Risk factors you cannot change',steps:[
 "Atherosclerosis risk rises with age, is higher in men earlier in life, and increases in women after menopause as estrogen protection falls. A family history of premature coronary disease signals inherited risk that deserves early, serious prevention.",
 "The clearest genetic model is familial hypercholesterolemia: a defective LDL receptor means LDL cholesterol cannot be cleared efficiently from blood, so LDL levels are very high from birth and plaques form decades early. Tendon xanthomas and corneal arcus are bedside clues.",
 "In homozygous familial hypercholesterolemia, with essentially no working LDL receptors, myocardial infarction can occur in childhood or adolescence. The lesson generalizes: the longer artery walls bathe in high LDL, the earlier and worse the plaque burden."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Nonmodifiable risk: age, sex, family, LDL receptor','t-h2','data-s="0"')}
<g data-s="0">${PILL(220,140,'age · male sex · postmenopause','#e3ecf9','#1f4a8a',13)}${PILL(220,205,'premature family history','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(575,140,'familial hypercholesterolemia','#fde8eb','#b3243a',13)}${PILL(575,205,'defective LDL receptor → LDL stays high','#fde8eb','#b3243a',12)}${PILL(575,270,'tendon xanthomas, corneal arcus','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(100,360,600,'lifelong high LDL means plaque decades early')}</g>
</svg>`});

SC.push({title:'Risk factors you can change',steps:[
 "The modifiable drivers are the ones prevention attacks: high LDL cholesterol, hypertension, cigarette smoking, diabetes and insulin resistance, obesity, physical inactivity and a diet rich in saturated fat. Each injures endothelium or supplies more lipid to the wall.",
 "Smoking and hypertension are especially potent endothelial toxins, while diabetes glycates proteins, raises triglycerides and small dense LDL, and promotes inflammation. Risk factors multiply rather than merely add, which is why combined risk scores guide treatment intensity.",
 "Raised lipoprotein little a, chronic kidney disease, chronic inflammation and elevated homocysteine can add further risk in selected patients. But never lose the core four: lipids, blood pressure, smoking and diabetes. Control those and plaque progression slows."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Modifiable risk: the prevention targets','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Lipids + pressure',['high LDL cholesterol','hypertension','endothelial injury','more lipid entry'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Smoking + diabetes',['cigarette smoking','diabetes, insulin','resistance','inflammation'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Lifestyle + extras',['obesity, inactivity','saturated-fat diet','lipoprotein(a), CKD','chronic inflammation'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'core four: lipids, pressure, smoking, diabetes')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Calcium in the media, lumen open: which pattern?','Monckeberg medial calcific sclerosis',"Checkpoint one. Pause and answer. First: a rigid radial artery with tram-track calcification in the media and an open lumen. Which pattern is this? The answer: Monckeberg medial calcific sclerosis, which by itself rarely causes ischemia."],
 ['Onion-skin arterioles with severe hypertension?','Hyperplastic arteriolosclerosis',"Second: small arteries show concentric onion-skin thickening in a patient with malignant hypertension. What is the pattern? The answer: hyperplastic arteriolosclerosis, sometimes with fibrinoid necrosis, unlike the glassy hyaline pattern of chronic hypertension and diabetes."],
 ['Very high LDL from birth, tendon xanthomas?','Familial hypercholesterolemia, LDL receptor defect',"Third: a young patient has extremely high LDL cholesterol and tendon xanthomas. What defect explains it? The answer: familial hypercholesterolemia, a defective LDL receptor that prevents efficient LDL clearance and causes premature atherosclerosis."]]));

SC.push({title:'Response to injury: endothelium and LDL',steps:[
 "The modern model is response to injury. Chronic insults, hypertension, smoking, hyperlipidemia, diabetes and disturbed flow at branch points, cause endothelial dysfunction: the lining becomes leakier, stickier and less able to make protective nitric oxide.",
 "LDL particles slip into the intima and are retained by proteoglycans. Trapped there, LDL is oxidized by free radicals and enzymes. Oxidized LDL is the villain: it injures endothelium, attracts monocytes and is avidly eaten by macrophages through scavenger receptors.",
 "Note the sequence, because exams test it: endothelial dysfunction first, then LDL entry and oxidation. Without retained, modified LDL in the intima, the classic lipid plaque does not form, however stiff the artery may be."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Step one: leaky endothelium lets LDL in','t-h2','data-s="0"')}
<g data-s="0"><rect x="70" y="150" width="660" height="34" rx="17" fill="#7fb2e5"/>${T(400,173,'dysfunctional endothelium: leaky, sticky, low nitric oxide','t-s','style="font-size:13px;font-weight:700;fill:#fff"')}
<rect x="70" y="184" width="660" height="130" rx="18" fill="#fdeeda"/>${T(400,330,'intima','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${[180,320,470,610].map(x=>`<g><circle cx="${x}" cy="120" r="20" fill="#f2c14e" stroke="#b98a12" stroke-width="3"/>${T(x,126,'LDL','t-s','style="font-size:11px;font-weight:800"')}${ARR(x,142,x,205,'#d79a12')}</g>`).join('')}
${[250,400,550].map(x=>`<circle cx="${x}" cy="252" r="22" fill="#d1344b"/><text x="${x}" y="258" text-anchor="middle" style="font:800 11px system-ui;fill:#fff">ox</text>`).join('')}
${T(400,300,'retained LDL is oxidized in the intima','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,372,580,'dysfunction → LDL entry → oxidation → inflammation')}</g>
</svg>`});

SC.push({title:'Monocytes, macrophages and the fatty streak',steps:[
 "Dysfunctional endothelium displays adhesion molecules and releases chemokines such as MCP-1. Circulating monocytes stick, squeeze between endothelial cells into the intima, and mature into macrophages. Inflammation has now moved inside the artery wall.",
 "Macrophages ingest oxidized LDL through scavenger receptors that, unlike the LDL receptor, are not switched off when the cell is full. Stuffed with lipid droplets, they become foam cells. T cells join in and amplify the inflammatory response.",
 "A collection of foam cells in the intima is the fatty streak, the earliest visible lesion, seen even in children and young adults. Fatty streaks can regress, but with continued risk-factor exposure they progress into raised fibrous plaques."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Monocytes enter, macrophages become foam cells','t-h2','data-s="0"')}
<g data-s="0"><rect x="70" y="140" width="660" height="30" rx="15" fill="#7fb2e5"/>${T(400,160,'endothelium: adhesion molecules + MCP-1','t-s','style="font-size:13px;font-weight:700;fill:#fff"')}
${[200,400,600].map(x=>`<g><circle cx="${x}" cy="105" r="24" fill="#d6e7f4" stroke="#7fa8c9" stroke-width="3"/><circle cx="${x-6}" cy="100" r="10" fill="#274b8f"/>${ARR(x,130,x,185,'#1f4a8a')}</g>`).join('')}
${T(400,205,'monocytes migrate into the intima','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${FOAM(250,285,42)}${FOAM(400,285,42)}${FOAM(550,285,42)}${T(400,360,'foam cells: macrophages stuffed with oxidized LDL','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(130,398,540,'fatty streak: earliest lesion, can still regress')}</g>
</svg>`});

SC.push({title:'Building the plaque: cap and necrotic core',steps:[
 "Growth factors and cytokines recruit smooth muscle cells from the media into the intima. There they proliferate, some take up lipid, and they lay down collagen and matrix. That collagen-rich layer facing the lumen becomes the fibrous cap of the plaque.",
 "Meanwhile foam cells die and release their lipid, building a soft necrotic core of extracellular lipid, dead cells and debris. Dissolved cholesterol leaves needle-like empty spaces, the cholesterol clefts, and dystrophic calcification often develops in older plaques.",
 "So a mature atheroma has an architecture: a fibrous cap over a necrotic lipid core, with foam cells and inflammatory cells at the shoulders, cholesterol clefts inside, and sometimes calcium. Cap and core: remember that pairing for stability."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Plaque architecture: fibrous cap over necrotic core','t-h2','data-s="0"')}
<g data-s="0">${VESSEL(300,215,18)}${T(300,345,'lumen above, plaque in intima','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(605,150,'smooth muscle cells migrate in','#e3ecf9','#1f4a8a',12)}${PILL(605,215,'collagen forms the fibrous cap','#e3f5ea','#1f6b3c',12)}</g>
<g data-s="2">${PILL(605,280,'necrotic core: cholesterol clefts, calcium','#fde8eb','#b3243a',12)}</g>
<g data-s="2" class="pop tb">${BAR(120,398,560,'cap over core: the pairing that decides stability')}</g>
</svg>`});

SC.push({title:'Stable versus vulnerable plaque',steps:[
 "A stable plaque has a thick fibrous cap, a smaller lipid core and relatively little inflammation. It tends to narrow the lumen gradually, producing predictable exertional symptoms such as stable angina or claudication when flow cannot rise to meet demand.",
 "A vulnerable plaque is the dangerous opposite: a thin cap stretched over a large necrotic lipid core, packed with macrophages at its shoulders. Inflammatory cytokines stop smooth muscle cells making collagen, while matrix metalloproteinases digest the cap that remains.",
 "That is why a modest, non-obstructive plaque can suddenly rupture and cause a heart attack, while a tighter stable plaque causes years of exertional pain. Stenosis severity and rupture risk are related, but they are not the same thing."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Thick cap, quiet plaque — or thin cap, ready to rupture','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,240,'#e3f5ea','#1f6b3c','Stable plaque',['thick fibrous cap','smaller lipid core','little inflammation','gradual stenosis','exertional symptoms'],14)}</g>
<g data-s="1" class="up">${CARD(420,84,340,240,'#fde8eb','#b3243a','Vulnerable plaque',['thin fibrous cap','large necrotic core','macrophage-rich shoulders','MMPs digest collagen','rupture + thrombosis'],14)}</g>
<g data-s="2" class="pop tb">${BAR(90,362,620,'a mild stenosis can still be the one that ruptures')}</g>
</svg>`});

SC.push({title:'Where plaques form — and where they spare',steps:[
 "Plaques favor sites of disturbed, non-laminar flow: branch points and bifurcations. The abdominal aorta is the most heavily involved vessel, followed by the coronary arteries, the popliteal arteries behind the knee, and the carotid bifurcation in the neck.",
 "Intracranially, the circle of Willis and its branches are classic sites, setting up ischemic stroke. Aneurysms from atherosclerotic weakening also favor the abdominal aorta, especially below the renal arteries, where plaque burden is greatest.",
 "Just as telling is what is spared: the upper extremity arteries are relatively protected, and the internal mammary artery is famously resistant, which is why surgeons use it as a coronary bypass graft. Sites and sparing are both examinable."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Plaque geography: bifurcations suffer, mammary spared','t-h2','data-s="0"')}
<g data-s="0">${PILL(250,140,'abdominal aorta: worst hit','#fde8eb','#b3243a',13)}${PILL(250,205,'coronary arteries','#fde8eb','#b3243a',13)}${PILL(250,270,'popliteal arteries','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(565,140,'carotid bifurcation','#fff4d6','#7a5400',13)}${PILL(565,205,'circle of Willis','#e3ecf9','#1f4a8a',13)}${PILL(565,270,'branch points: disturbed flow','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(80,352,640,'spared: upper limb arteries and internal mammary')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Earliest visible lesion, foam cells in intima?','Fatty streak',"Checkpoint two. Pause and answer. First: macrophages stuffed with oxidized LDL collect in the intima of a young artery. What is this earliest visible lesion called? The answer: the fatty streak, which can regress or progress to a fibrous plaque."],
 ['Thin cap, large core, many macrophages?','Vulnerable plaque, rupture-prone',"Second: a plaque has a thin fibrous cap, a large necrotic lipid core and macrophage-rich shoulders secreting matrix metalloproteinases. Stable or vulnerable? The answer: vulnerable and rupture-prone, even if stenosis is only modest."],
 ['Which artery is spared and used for bypass grafts?','Internal mammary artery',"Third: which artery is famously resistant to atherosclerosis and therefore prized as a coronary bypass graft? The answer: the internal mammary artery; upper extremity arteries are also relatively spared."]]));

SC.push({title:'Complications: stenosis, rupture, thrombosis',steps:[
 "Slow plaque growth narrows the lumen: stenosis. Downstream tissue gets enough blood at rest but not on exertion, giving stable angina in the heart, claudication in the legs, or chronic mesenteric ischemia in the gut. Critical narrowing can cause rest pain and tissue loss.",
 "The catastrophic event is plaque rupture or erosion. The fibrous cap tears, thrombogenic core material meets blood, platelets activate and a thrombus forms within minutes. In a coronary artery that is myocardial infarction; in carotid or cerebral arteries, ischemic stroke.",
 "Thrombus may occlude the vessel, partly block it with unstable symptoms, or embolize downstream. This is why acute coronary syndromes are treated with antiplatelet drugs, anticoagulation and urgent reperfusion: the enemy is clot on ruptured plaque."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Narrow slowly, or rupture suddenly and clot','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,240,'#fff4d6','#7a5400','Stenosis',['gradual lumen narrowing','stable angina','leg claudication','rest pain if critical','chronic ischemia'],14)}</g>
<g data-s="1" class="up">${CARD(420,84,340,240,'#fde8eb','#b3243a','Rupture + thrombosis',['cap tears, core exposed','platelets + fibrin clot','myocardial infarction','ischemic stroke','acute, unstable symptoms'],14)}</g>
<g data-s="2" class="pop tb">${BAR(90,362,620,'acute syndromes: clot on ruptured plaque')}</g>
</svg>`});

SC.push({title:'Emboli, aneurysm and the dissection link',steps:[
 "Plaque material can embolize. After arterial instrumentation or thrombolysis, cholesterol crystals shower downstream as cholesterol emboli: livedo reticularis, blue toes with palpable pulses, kidney failure and eosinophilia, with needle-shaped clefts occluding small arteries on biopsy.",
 "Atherosclerosis also weakens the wall. Medial thinning beneath plaque lets the abdominal aorta dilate into an aneurysm, which can rupture with catastrophic hemorrhage or form mural thrombus that embolizes. Aneurysm is dilation, the opposite geometry from stenosis, from the same disease.",
 "Aortic dissection is related but distinct: blood tears into the media, usually in a hypertensive aorta, sometimes at an atherosclerotic ulcer. Do not equate them: atherosclerosis mainly causes plaque, stenosis and aneurysm; dissection is a medial tear with a false lumen."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Same disease, three geometries: embolus, dilation, tear','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Cholesterol emboli',['blue toes, pulses present','livedo reticularis','kidney failure','eosinophilia','needle clefts on biopsy'],12)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Aneurysm',['wall weakened, dilates','abdominal aorta classic','mural thrombus','rupture risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Dissection link',['blood tears into media','hypertension driven','false lumen forms','distinct from plaque'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'stenosis narrows, aneurysm dilates, dissection tears')}</g>
</svg>`});

SC.push({title:'Prevention and treatment principles',steps:[
 "Prevention attacks the drivers. Statins lower LDL by blocking HMG-CoA reductase and upregulating LDL receptors, and they stabilize plaque beyond the cholesterol number. Ezetimibe and PCSK9 inhibitors add LDL lowering when risk or levels remain high.",
 "Stop smoking, control blood pressure, treat diabetes, encourage exercise, weight loss and a Mediterranean-style diet. Each measure reduces endothelial injury and inflammation, and together they slow progression and can even shrink plaque volume modestly.",
 "Once atherosclerotic disease is established, antiplatelet therapy such as aspirin, or dual therapy after stenting or acute events, prevents thrombus on plaque. Severe symptomatic stenosis may need stenting or bypass, but drugs and risk control remain the foundation for every patient."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Treat the drivers, stabilize plaque, prevent clot','t-h2','data-s="0"')}
<g data-s="0">${PILL(250,140,'statins: lower LDL, stabilize plaque','#e3f5ea','#1f6b3c',12)}${PILL(250,205,'ezetimibe, PCSK9 inhibitors if needed','#e3ecf9','#1f4a8a',12)}</g>
<g data-s="1">${PILL(565,140,'stop smoking, control pressure','#fff4d6','#7a5400',12)}${PILL(565,205,'diabetes, exercise, diet, weight','#fff4d6','#7a5400',12)}</g>
<g data-s="2">${PILL(400,282,'antiplatelet therapy once disease is established','#fde8eb','#b3243a',12)}</g>
<g data-s="2" class="pop tb">${BAR(110,352,580,'revascularize selected lesions; treat risk in everyone')}</g>
</svg>`});

SC.push({title:'Summary: layer, lipid, cap, clot',steps:[
 "Line it up by layer. Monckeberg calcifies the media and spares the lumen; arteriolosclerosis thickens small vessels, hyaline in chronic hypertension and diabetes, onion-skin hyperplastic in malignant hypertension; atherosclerosis builds intimal lipid plaque in large and medium arteries.",
 "Plaque forms by response to injury: endothelial dysfunction, LDL entry and oxidation, monocytes becoming foam cells in a fatty streak, smooth muscle migration building a fibrous cap over a necrotic core with cholesterol clefts and calcification, worst in the abdominal aorta, coronaries, popliteal and carotid bifurcation.",
 "Outcome depends on the cap: thick and quiet gives gradual stenosis, thin and inflamed ruptures and thromboses, causing myocardial infarction and stroke, with cholesterol emboli and aneurysm as other complications. Lower LDL, control pressure and diabetes, stop smoking, and use antiplatelet therapy when disease is established."],
html:()=>TABLE('Arteriosclerosis and atherosclerosis at a glance',['Pattern','Where / layer','Signature'],[
 ['Monckeberg','media, muscular arteries','tram-track calcium, lumen spared',0],
 ['Hyaline arteriolosclerosis','small vessels, glassy wall','chronic hypertension, diabetes',0],
 ['Hyperplastic','small vessels, onion skin','malignant hypertension',1],
 ['Atherosclerosis','intima, large/medium arteries','lipid plaque, cap over core',1],
 ['Vulnerable plaque','thin cap, large core, MMPs','rupture, thrombosis, MI/stroke',2],
 ['Prevention','LDL, pressure, smoking, diabetes','statins, antiplatelet if established',2]],
 'layer names the disease; the cap decides the event')});

const Q=[
 {q:"Monckeberg medial calcific sclerosis is characterized by:",o:["Calcification of the media of muscular arteries, usually sparing the lumen","Intimal lipid plaque with a necrotic core","Onion-skin thickening of arterioles","Fibrinoid necrosis in malignant hypertension"],a:0,w:"Monckeberg calcifies the media (tram-track, pipestem artery) with aging, diabetes and kidney disease; the intima and lumen are usually spared, so it rarely causes ischemia alone."},
 {q:"Hyaline arteriolosclerosis is most associated with:",o:["Malignant hypertension with onion-skin change","Chronic hypertension and diabetes, with a thick glassy vessel wall","Familial hypercholesterolemia","Cholesterol embolization after catheterization"],a:1,w:"Hyaline arteriolosclerosis gives thick, pink, glassy small-vessel walls in chronic hypertension and diabetes (kidney: benign nephrosclerosis). Onion-skin change is the hyperplastic pattern of malignant hypertension."},
 {q:"Familial hypercholesterolemia results from:",o:["Defective LDL receptors, impairing LDL clearance","Excess lipoprotein lipase activity","Absent apolipoprotein A-I only","Increased hepatic LDL receptor expression"],a:0,w:"A defective LDL receptor leaves LDL high from birth, causing tendon xanthomas, corneal arcus and premature atherosclerosis; homozygotes can infarct in adolescence."},
 {q:"The earliest visible lesion of atherosclerosis is the:",o:["Fibrous cap","Fatty streak of intimal foam cells","Calcified plaque","Cholesterol embolus"],a:1,w:"Foam cells (macrophages stuffed with oxidized LDL) collecting in the intima form the fatty streak, seen in the young and potentially reversible."},
 {q:"In plaque formation, macrophages become foam cells by ingesting:",o:["Native LDL via the LDL receptor only","Oxidized LDL via scavenger receptors that are not downregulated","Triglycerides via lipoprotein lipase","Calcium from the media"],a:1,w:"Scavenger receptors keep taking up oxidized LDL without feedback shut-off, so macrophages overfill with lipid and become foam cells."},
 {q:"A vulnerable plaque typically has:",o:["A thick cap and small lipid core","A thin cap, large necrotic core and macrophage-rich inflammation","Dense calcification only","No lipid core"],a:1,w:"Thin cap + large necrotic core + inflammation with matrix metalloproteinases digesting collagen makes rupture and thrombosis likely, even without severe stenosis."},
 {q:"Which site is most heavily affected by atherosclerosis?",o:["Internal mammary artery","Radial artery","Abdominal aorta","Pulmonary artery"],a:2,w:"The abdominal aorta is worst affected, followed by coronary, popliteal and carotid bifurcation; upper limb and internal mammary arteries are relatively spared."},
 {q:"Blue toes with palpable pulses, livedo reticularis and renal failure after arterial catheterization suggest:",o:["Monckeberg sclerosis","Cholesterol embolization","Hyaline arteriolosclerosis","Stable angina"],a:1,w:"Cholesterol crystals shower downstream after instrumentation: blue toes with pulses present, livedo, kidney injury, eosinophilia and needle-shaped clefts in small arteries."},
 {q:"An abdominal aortic aneurysm in an older smoker most often reflects:",o:["Medial calcification alone","Atherosclerotic wall weakening with dilation","Onion-skin arteriolosclerosis","A fatty streak"],a:1,w:"Plaque with medial thinning weakens the abdominal aortic wall, which dilates into an aneurysm that can rupture or embolize mural thrombus."},
 {q:"Statins reduce atherosclerotic events mainly by:",o:["Blocking platelet ADP receptors","Lowering LDL and stabilizing plaque","Dissolving cholesterol emboli","Raising blood pressure"],a:1,w:"Statins inhibit HMG-CoA reductase, upregulate LDL receptors, lower LDL and stabilize plaque; antiplatelet drugs separately prevent thrombus on established disease."}];
const V=[
 {t:"Exertional chest pain, high LDL",s:"A 58-year-old man who smokes has predictable chest tightness climbing stairs, relieved by rest. Blood pressure is 158/94 mmHg, LDL cholesterol is markedly elevated, and he has diabetes. Coronary angiography shows a smooth, severe narrowing of the left anterior descending artery.",q:"Most likely mechanism of his symptoms?",o:["Stable atherosclerotic plaque causing flow-limiting stenosis","Monckeberg medial calcification occluding the lumen","Hyaline arteriolosclerosis of coronary arterioles","Cholesterol embolization","Aortic dissection"],a:0,w:["Exertional, rest-relieved angina with smoking, hypertension, diabetes and high LDL is stable plaque stenosis limiting flow on demand.","Monckeberg calcifies the media and usually spares the lumen.","Hyaline change affects small vessels in chronic hypertension/diabetes, not a severe epicardial stenosis.","Cholesterol emboli cause blue toes, livedo and renal failure after instrumentation.","Dissection is a medial tear with a false lumen, typically tearing pain, not exertional angina."]},
 {t:"Sudden crushing chest pain",s:"A 64-year-old woman develops crushing central chest pain at rest with sweating. ECG shows ST elevation and troponin rises sharply. Angiography finds a thrombotic occlusion at a site that, on prior imaging, had only a moderate, non-obstructive plaque.",q:"What most likely happened at that plaque?",o:["Gradual hyaline thickening finally closed the artery","A thin-capped, inflamed vulnerable plaque ruptured and thrombosed","Medial calcium fractured into the lumen","A fatty streak embolized","Onion-skin arteriolosclerosis occluded the vessel"],a:1,w:["A moderate plaque causing sudden occlusion is classic vulnerable-plaque rupture: thin cap, large necrotic core, inflammation, then platelet-rich thrombus and myocardial infarction.","Hyaline arteriolosclerosis is small-vessel disease and does not abruptly thrombose an epicardial artery.","Monckeberg medial calcium spares the lumen and does not explain acute thrombotic occlusion.","Fatty streaks are early intimal foam-cell lesions, not embolic sources.","Hyperplastic onion-skin change occurs in malignant hypertension in small vessels."]},
 {t:"Blue toes after angiography",s:"A 72-year-old man undergoes femoral arterial catheterization. Days later he has mottled, lacy discoloration of both legs, painful blue toes despite palpable pedal pulses, rising creatinine and peripheral eosinophilia. Skin biopsy shows needle-shaped empty clefts occluding small arteries.",q:"Most likely diagnosis?",o:["Cholesterol embolization from disrupted plaque","Monckeberg medial calcific sclerosis","Hyaline arteriolosclerosis","Familial hypercholesterolemia","Stable claudication"],a:0,w:["Instrumentation dislodging cholesterol crystals gives livedo reticularis, blue toes with pulses present, renal failure, eosinophilia and cholesterol clefts on biopsy.","Monckeberg is medial calcification sparing the lumen, without this shower pattern.","Hyaline small-vessel thickening is chronic, not an acute post-procedure shower.","Familial hypercholesterolemia causes lifelong high LDL and premature plaque, not this acute picture.","Claudication is exertional pain from stenosis, not blue toes with palpable pulses and renal failure."]},
 {t:"Young man with tendon xanthomas",s:"A 24-year-old man has thickened Achilles tendons with xanthomas, corneal arcus, LDL cholesterol above 300 mg/dL since childhood, and a father who had a myocardial infarction at age 38. He now reports exertional chest pain.",q:"Most likely underlying defect?",o:["Defective LDL receptor causing familial hypercholesterolemia","Absent scavenger receptors on macrophages","Excess nitric oxide production","Medial calcification of coronary arteries","Lipoprotein lipase overactivity"],a:0,w:["Lifelong very high LDL, tendon xanthomas, corneal arcus and premature family coronary disease define familial hypercholesterolemia from a defective LDL receptor.","Scavenger receptors mediate foam-cell formation in plaque; their absence would not raise plasma LDL like this.","Nitric oxide is protective; endothelial dysfunction reduces it.","Monckeberg medial calcification spares the lumen and does not cause this lipid picture.","Lipoprotein lipase clears triglycerides; overactivity would not cause isolated extreme LDL elevation."]}];
ANIM.lesson({slug:"atherosclerosis",audio:1,les:["p-athero"],title:"7.1 Atherosclerosis and arteriosclerosis",crumb:"Pathology · Blood vessels and heart",
 lede:"How arteries harden three different ways — Monckeberg medial calcification, hyaline versus onion-skin arteriolosclerosis, and intimal atherosclerotic plaque — then how response-to-injury builds a fatty streak into a capped necrotic-core plaque, why thin-capped vulnerable plaques rupture and thrombose, where plaques form and spare, and how statins, risk control and antiplatelet therapy prevent events.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Arteriosclerosis</td><td>Umbrella term for arterial thickening/stiffening; the layer and vessel size name the pattern</td></tr>
<tr><td>Monckeberg</td><td>Medial calcification of medium muscular arteries (aging, diabetes, CKD); tram-track/pipestem artery; intima and lumen usually spared, rarely ischemic alone</td></tr>
<tr><td>Hyaline arteriolosclerosis</td><td>Small arteries/arterioles with thick, pink, glassy walls in chronic hypertension and diabetes; kidney = benign nephrosclerosis</td></tr>
<tr><td>Hyperplastic arteriolosclerosis</td><td>Concentric onion-skin thickening, sometimes fibrinoid necrosis, in malignant hypertension</td></tr>
<tr><td>Nonmodifiable risk</td><td>Age, male sex earlier, postmenopausal rise, premature family history; familial hypercholesterolemia = defective LDL receptor, lifelong very high LDL, tendon xanthomas, corneal arcus, premature MI</td></tr>
<tr><td>Modifiable risk</td><td>High LDL, hypertension, smoking, diabetes/insulin resistance, obesity, inactivity, saturated-fat diet; plus lipoprotein(a), CKD, chronic inflammation in selected patients; risks multiply</td></tr>
<tr><td>Response to injury</td><td>Endothelial dysfunction (leaky, sticky, low nitric oxide) → LDL enters and is retained in intima → LDL oxidation → monocyte adhesion/migration (MCP-1) → macrophages ingest oxidized LDL via scavenger receptors → foam cells</td></tr>
<tr><td>Fatty streak → plaque</td><td>Intimal foam cells = fatty streak (earliest lesion, may regress); smooth muscle cells migrate from media, proliferate and lay collagen = fibrous cap; dead foam cells form necrotic lipid core with cholesterol clefts and calcification</td></tr>
<tr><td>Stable vs vulnerable</td><td>Stable: thick cap, smaller core, little inflammation, gradual stenosis and exertional symptoms. Vulnerable: thin cap, large necrotic core, macrophage-rich shoulders, MMPs digest collagen, rupture-prone even without severe stenosis</td></tr>
<tr><td>Sites</td><td>Abdominal aorta worst, then coronary, popliteal, carotid bifurcation, circle of Willis; branch points/disturbed flow; spared: upper extremity arteries and internal mammary artery (bypass graft)</td></tr>
<tr><td>Complications</td><td>Stenosis/chronic ischemia (stable angina, claudication); rupture/erosion + thrombosis (MI, ischemic stroke); cholesterol emboli (blue toes with pulses, livedo, renal failure, eosinophilia); aneurysm from wall weakening; dissection is a distinct medial tear, hypertension-driven</td></tr>
<tr><td>Prevention/treatment</td><td>Statins lower LDL and stabilize plaque (add ezetimibe/PCSK9 inhibitors as needed); stop smoking, control blood pressure and diabetes, exercise, weight and diet; antiplatelet therapy once disease is established; stent/bypass for selected severe symptomatic lesions</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Layer names it:</b> media calcified = Monckeberg, small-vessel glassy or onion-skin = arteriolosclerosis, intimal lipid plaque = atherosclerosis.</div>
<div class="pearl"><b>Cap decides the event:</b> thick cap narrows gradually; thin, inflamed cap over a large core ruptures and thromboses — a moderate stenosis can still cause MI.</div>
<div class="pearl"><b>Sites and sparing:</b> abdominal aorta, coronaries, popliteal, carotid bifurcation and circle of Willis suffer; the internal mammary artery is spared and prized for bypass grafts.</div></div>`,quiz:Q,cases:V});
