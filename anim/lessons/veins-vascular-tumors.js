/* Animated lesson: Veins, lymphatics and vascular tumors (MedPath Pathology, blood vessels and heart). Original content. */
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
const VEIN=(x,y,s=1,c='#3a6bc2')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -95 C-38 -55 38 -25 0 12 C-38 48 30 72 0 105" fill="none" stroke="${c}" stroke-width="30" stroke-linecap="round"/><path d="M0 -95 C-38 -55 38 -25 0 12 C-38 48 30 72 0 105" fill="none" stroke="#8fb4ea" stroke-width="10" stroke-linecap="round"/></g>`;
const VASC=(x,y,r,c1='#e0657a',c2='#b3243a')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c1}"/>${[[-.45,-.3,.3],[.3,-.45,.24],[.45,.3,.32],[-.25,.42,.26],[.02,.02,.2]].map(([a,b,s])=>`<circle cx="${a*r}" cy="${b*r}" r="${s*r}" fill="${c2}" opacity=".75"/>`).join('')}</g>`;

SC.push({title:'Varicose veins: valves that leak',steps:[
 "Varicose veins are dilated, tortuous superficial veins of the leg. The core defect is valve failure: incompetent valves let blood fall backward under gravity instead of returning to the heart, so pressure builds in the superficial system, especially with prolonged standing, obesity, pregnancy and a family tendency.",
 "Chronic venous hypertension forces fluid and red cells into the skin. The result is aching, heaviness and edema that worsen through the day, brown hemosiderin pigmentation, and stasis dermatitis: itchy, scaly, inflamed skin over the lower leg.",
 "The end stage is a venous stasis ulcer, classically shallow and irregular just above the medial malleolus, in the gaiter area. Varicosities can also bleed briskly if traumatized and can develop superficial thrombophlebitis. Medial ankle ulcer plus pigmentation means venous stasis until proven otherwise."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Varicose veins: valve failure, blood falls backward','t-h2','data-s="0"')}
<g data-s="0">${VEIN(205,205,1)}${T(205,345,'dilated, tortuous superficial vein','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'venous hypertension → edema, aching','#fff4d6','#7a5400',13)}${PILL(565,205,'stasis dermatitis, brown pigmentation','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'shallow ulcer above medial malleolus','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'medial malleolus ulcer = venous stasis')}</g>
</svg>`});

SC.push({title:'Varices elsewhere: esophagus, rectum, cord',steps:[
 "The same idea, a dilated vein under pressure, is dangerous in the esophagus. Portal hypertension diverts blood through submucosal esophageal varices, thin-walled channels that can rupture and cause massive, life-threatening hematemesis. Here the pressure comes from the portal system, usually cirrhosis.",
 "In the anal canal, dilated submucosal veins form hemorrhoids, promoted by straining, constipation and pregnancy. Internal hemorrhoids sit above the dentate line and bleed painlessly; external hemorrhoids below it are painfully sensitive, especially when thrombosed.",
 "A varicocele is dilation of the pampiniform plexus of the spermatic cord, felt as a bag of worms, usually on the left because the left testicular vein drains into the renal vein. It can impair fertility. A sudden right-sided varicocele should prompt a search for obstruction, such as a renal tumor."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Dilated veins in three classic places','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Esophageal varices',['portal hypertension','thin submucosal veins','rupture: massive','hematemesis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Hemorrhoids',['internal: painless bleeding','above dentate line','external: painful','especially if thrombosed'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Varicocele',['pampiniform plexus','bag of worms, left side','can impair fertility','sudden right: seek obstruction'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'pressure source differs; the vein pays the price')}</g>
</svg>`});

SC.push({title:'Deep vein thrombosis and embolism',steps:[
 "Deep vein thrombosis, D V T, forms in the deep veins of the calf and thigh when Virchow triad aligns: stasis from immobility, endothelial injury from surgery or trauma, and hypercoagulability from cancer, pregnancy, estrogen or inherited thrombophilia. One leg swells and aches.",
 "The feared complication is pulmonary embolism: clot breaks free, travels through the right heart and lodges in the pulmonary arteries. Sudden dyspnea, pleuritic chest pain, tachycardia and hypoxemia follow; a large saddle embolus can cause obstructive shock and sudden death.",
 "Not every D V T embolizes, and not every embolus announces its source, so unexplained dyspnea after surgery, travel or childbirth demands urgent evaluation. Survivors can develop post-thrombotic syndrome: chronic pain, swelling and skin change from damaged valves."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'DVT: Virchow triad, then the lung pays','t-h2','data-s="0"')}
<g data-s="0">${PILL(215,145,'stasis','#e3ecf9','#1f4a8a',14)}${PILL(400,145,'endothelial injury','#fff4d6','#7a5400',14)}${PILL(600,145,'hypercoagulability','#fde8eb','#b3243a',14)}${T(400,205,'Virchow triad → deep vein clot, one swollen leg','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${VEIN(215,300,.62)}<circle cx="205" cy="285" r="20" fill="#d1344b"/>${ARR(270,300,430,300,'#d1344b')}${PILL(600,300,'pulmonary embolism: dyspnea, hypoxemia','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,398,580,'sudden dyspnea after immobility: think embolism')}</g>
</svg>`});

SC.push({title:'Thrombophlebitis and Trousseau sign',steps:[
 "Thrombophlebitis is inflammation of a vein with thrombosis, most often a superficial leg vein, sometimes over a varicosity. It presents as a tender, red, cord-like vein with local warmth and pain, usually without the whole-leg swelling of deep vein thrombosis.",
 "When superficial thrombophlebitis keeps appearing at different sites, one vein healing as another flares, that is migratory thrombophlebitis, the Trousseau sign of malignancy. Classically it signals a mucin-producing adenocarcinoma, especially of the pancreas, also lung and other sites.",
 "Tumor mucin and tissue factor create a hypercoagulable state, so the clotting is a paraneoplastic clue, not a local vein problem. Recurrent, migratory, unexplained thrombophlebitis should trigger a search for an occult cancer."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'A tender red cord — and when it migrates','t-h2','data-s="0"')}
<g data-s="0">${VEIN(205,205,.95,'#b3243a')}${T(205,345,'tender, red, cord-like superficial vein','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,150,'migratory: new sites, again and again','#fff4d6','#7a5400',13)}${PILL(565,215,'Trousseau sign of malignancy','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,285,'mucinous adenocarcinoma: pancreas first','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'migratory thrombophlebitis: search for cancer')}</g>
</svg>`});

SC.push({title:'Superior vena cava syndrome',steps:[
 "The superior vena cava is a thin-walled, low-pressure vein, easily compressed. Superior vena cava syndrome results from obstruction by a mediastinal tumor, classically lung cancer or lymphoma, or by thrombosis around an indwelling catheter. Blood cannot drain from the head and arms.",
 "The face, neck and upper limbs swell, with facial plethora, a dusky red fullness, cyanosis, distended neck veins and prominent collateral veins across the chest. Headache and breathlessness worsen on bending forward or lying flat, when venous congestion increases.",
 "Because the usual culprit is a mediastinal malignancy, this syndrome is an oncologic clue as much as a venous one. Identify the obstructing lesion; relieving the obstruction and treating its cause, not the vein alone, is the goal."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'SVC syndrome: the head and arms cannot drain','t-h2','data-s="0"')}
<g data-s="0"><circle cx="215" cy="150" r="58" fill="#f6c8b8" stroke="#c47a5a" stroke-width="3"/><rect x="140" y="208" width="150" height="105" rx="24" fill="#fde8eb"/>${[160,200,240].map(x=>`<path d="M${x} 220 Q${x-14} 262 ${x} 305" fill="none" stroke="#3a6bc2" stroke-width="6"/>`).join('')}
${T(215,350,'facial plethora, chest collaterals','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,150,'lung cancer, lymphoma, catheter clot','#fde8eb','#b3243a',13)}${PILL(565,215,'face, neck, arm swelling; headache','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,285,'worse bending forward or lying flat','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'SVC obstruction: find the mediastinal cause')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Medial malleolus ulcer with brown pigmentation?','Venous stasis from valve failure',"Checkpoint one. Pause and answer. First: a shallow ulcer just above the medial malleolus with brown pigmentation and stasis dermatitis. What mechanism? The answer: chronic venous hypertension from varicose vein valve failure, blood falling backward instead of returning to the heart."],
 ['Migratory superficial thrombophlebitis suggests?','Trousseau sign: occult mucinous cancer',"Second: tender red vein cords keep appearing at new sites, one healing as another flares. What is this, and what must you search for? The answer: migratory thrombophlebitis, the Trousseau sign of malignancy, classically mucin-producing pancreatic adenocarcinoma."],
 ['Facial plethora with distended chest veins?','Superior vena cava obstruction',"Third: a swollen, dusky-red face, distended neck veins and collateral veins across the chest, worse lying flat. What syndrome? The answer: superior vena cava syndrome, usually from a mediastinal tumor such as lung cancer or lymphoma compressing the vein."]]));

SC.push({title:'Lymphangitis and lymphedema',steps:[
 "Lymphangitis is acute bacterial infection of lymphatic channels, usually streptococcal, spreading from a skin break: a painful red streak climbs the limb toward tender, enlarged nodes, with fever. The streak follows lymph drainage, unlike the cord of a thrombosed vein.",
 "Lymphedema is chronic accumulation of protein-rich lymph when drainage fails. Primary forms are developmental; Milroy disease is congenital lymphedema from a mutation in the vascular endothelial growth factor receptor three gene, present from birth, usually in the legs.",
 "Secondary lymphedema is commoner: lymph node surgery, radiation, tumor obstruction, or filariasis, where Wuchereria worms block lymphatics and can cause elephantiasis. The swollen limb develops thickened skin, recurrent cellulitis, and, rarely, a late angiosarcoma in the chronically lymphedematous arm after mastectomy: Stewart-Treves syndrome."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Lymphatics: infection streaks up, fluid stays behind','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Lymphangitis',['red streak up the limb','tender enlarged nodes','fever; streptococcal','from a skin break'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Primary lymphedema',['Milroy disease','congenital, from birth','VEGFR3 mutation','legs, protein-rich fluid'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Secondary lymphedema',['surgery, radiation, tumor','filariasis: elephantiasis','recurrent cellulitis','Stewart-Treves angiosarcoma'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'chronic lymphedema can breed angiosarcoma')}</g>
</svg>`});

SC.push({title:'Hemangioma: capillary and cavernous',steps:[
 "Now the vascular tumors, starting benign. A hemangioma is a benign proliferation of endothelial cells forming blood-filled channels. The commonest tumor of infancy, the infantile or strawberry hemangioma, appears in the first weeks, grows rapidly, then slowly involutes over years.",
 "Histology separates capillary hemangioma, tight clusters of small thin-walled capillaries, from cavernous hemangioma, large dilated blood-filled spaces. Cavernous hemangioma of the liver is a common incidental finding in adults, a well-circumscribed spongy red mass that usually needs no treatment.",
 "Site decides significance: a hemangioma in the airway, orbit or brain can obstruct or bleed, while most skin and liver lesions are harmless. Benign endothelium, no atypia, no metastasis: the danger, when there is one, is location, not malignancy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hemangioma: benign endothelium, blood-filled channels','t-h2','data-s="0"')}
<g data-s="0">${VASC(205,195,72)}${T(205,305,'infantile strawberry: grows, then involutes','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,150,'capillary: small tight channels','#fde8eb','#b3243a',13)}${PILL(565,215,'cavernous: large dilated spaces','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,285,'liver cavernous hemangioma: incidental','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'benign tumor: location, not spread, is the risk')}</g>
</svg>`});

SC.push({title:'Pyogenic granuloma, glomus tumor, lymphangioma',steps:[
 "Pyogenic granuloma is neither pyogenic nor a granuloma: it is a lobular capillary hemangioma, a rapidly growing, friable red papule that bleeds easily, often after minor trauma, on skin or gingiva, and in pregnancy. Its name is a trap; its vessels are the truth.",
 "A glomus tumor arises from the glomus body, the thermoregulatory shunt of modified smooth muscle cells. Classically it sits under a fingernail and causes paroxysmal pain out of proportion to its size, triggered by cold and pressure. Tiny tumor, exquisite pain: think glomus.",
 "Lymphangioma is the lymphatic counterpart: dilated lymph channels forming a soft, cystic neck or axillary mass in a child, the cystic hygroma, which transilluminates. A large cystic hygroma is associated with Turner syndrome. Blood vessels make hemangiomas; lymph channels make lymphangiomas."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three benign lesions, three signatures','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pyogenic granuloma',['lobular capillary growth','friable, bleeds easily','after trauma; pregnancy','not infection, not granuloma'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Glomus tumor',['under the fingernail','paroxysmal severe pain','cold and pressure trigger','modified smooth muscle'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Lymphangioma',['cystic hygroma of neck','child; transilluminates','dilated lymph channels','associated with Turner'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'bleeds, hurts, or transilluminates: name it')}</g>
</svg>`});

SC.push({title:'Bacillary angiomatosis: vessels with bacteria',steps:[
 "Bacillary angiomatosis is a vascular proliferation driven by infection: Bartonella henselae or Bartonella quintana in a severely immunocompromised host, classically advanced AIDS with a very low C D four count. Red to purple papules and nodules erupt on skin and can involve viscera.",
 "It mimics Kaposi sarcoma and pyogenic granuloma, so biopsy decides. Under the microscope there are lobules of small vessels with plump endothelium, and the giveaway: neutrophils with granular clumps of bacteria between the vessels, highlighted by silver stains such as Warthin-Starry.",
 "The distinction matters because bacillary angiomatosis is curable with antibiotics, while Kaposi sarcoma is not an infection to sterilize. Vascular papules in AIDS plus neutrophils and bacterial clumps on biopsy: treat the Bartonella."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bacillary angiomatosis: Bartonella builds vessels','t-h2','data-s="0"')}
<g data-s="0">${VASC(205,195,72,'#f2a0ae','#8a2a4a')}${T(205,305,'red papules in advanced AIDS','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,150,'Bartonella henselae / quintana','#fde8eb','#b3243a',13)}${PILL(565,215,'neutrophils + bacterial clumps','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,285,'mimics Kaposi; antibiotics cure it','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'vascular papules + neutrophils: think Bartonella')}</g>
</svg>`});

SC.push({title:'Kaposi sarcoma: HHV-8 stages and forms',steps:[
 "Kaposi sarcoma is a vascular tumor of endothelial origin caused by human herpesvirus eight, also called Kaposi sarcoma herpesvirus. It evolves through stages: flat patches, then raised plaques, then nodular tumors, often violaceous, on skin, mouth, gut and lung.",
 "Four clinical forms share the virus. Classic Kaposi affects older men of Mediterranean or Eastern European origin, indolently, on the lower legs. Endemic Kaposi occurs in Africa. Iatrogenic Kaposi follows transplant immunosuppression, and epidemic Kaposi is the AIDS-associated form.",
 "Histology shows spindle cells forming slit-like vascular spaces, extravasated red cells, hemosiderin and hyaline globules. Unlike bacillary angiomatosis there are no neutrophil-rich bacterial clumps. Same purple papule, different biology: virus-driven spindle cells versus Bartonella."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Kaposi sarcoma: HHV-8, patches to plaques to nodules','t-h2','data-s="0"')}
<g data-s="0"><ellipse cx="160" cy="185" rx="62" ry="30" fill="#c98ac9"/><rect x="285" y="150" width="120" height="62" rx="28" fill="#a85aa8"/><circle cx="540" cy="180" r="52" fill="#7a3d8f"/>
${T(160,252,'patch','t-s','style="font-size:14px;font-weight:700"')}${T(345,252,'plaque','t-s','style="font-size:14px;font-weight:700"')}${T(540,252,'nodule','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,305,'classic · endemic · transplant · AIDS forms','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,362,580,'spindle cells, slit-like vessels, HHV-8 positive')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Congenital leg lymphedema from birth?','Milroy disease, VEGFR3 mutation',"Checkpoint two. Pause and answer. First: a baby born with swollen legs from failed lymph drainage. What disease and gene? The answer: Milroy disease, congenital primary lymphedema from mutation of the vascular endothelial growth factor receptor three gene."],
 ['Painful subungual tumor, cold-triggered pain?','Glomus tumor',"Second: a tiny tumor under a fingernail causing paroxysmal severe pain with cold and pressure. What is it? The answer: a glomus tumor, from the thermoregulatory glomus body of modified smooth muscle cells."],
 ['Purple papules in AIDS, neutrophils on biopsy?','Bacillary angiomatosis, Bartonella',"Third: red-purple vascular papules in advanced AIDS; biopsy shows vessels with neutrophils and granular bacterial clumps. Diagnosis? The answer: bacillary angiomatosis from Bartonella, curable with antibiotics, unlike Kaposi sarcoma."]]));

SC.push({title:'Angiosarcoma: the malignant endothelium',steps:[
 "Angiosarcoma is the malignant counterpart: a cancer of endothelial cells. In the elderly it arises on sun-damaged scalp and face as a bruise-like patch that becomes nodular and ulcerates. It also follows radiation, for example in the breast, and chronic lymphedema, the Stewart-Treves setting.",
 "In the liver, angiosarcoma is the classic exposure tumor: vinyl chloride from plastic manufacture, arsenic, and Thorotrast, the old radioactive contrast agent, are the named culprits. A hepatic vascular malignancy should always prompt an exposure history.",
 "Histology shows irregular, anastomosing vascular channels lined by atypical, multilayered endothelium, and the tumor stains for endothelial markers C D thirty-one and E R G. It bleeds, recurs and metastasizes, often to lung. Benign hemangioma to angiosarcoma: atypia and invasion decide."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Angiosarcoma: atypical endothelium, CD31 and ERG','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Skin and soft tissue',['elderly scalp and face','bruise-like, then nodular','post-radiation breast','chronic lymphedema'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Liver exposures',['vinyl chloride','arsenic','Thorotrast contrast','ask the exposure history'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Pathology',['anastomosing channels','atypical multilayered cells','CD31 and ERG positive','bleeds, metastasizes'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'elderly scalp bruise that grows: biopsy it')}</g>
</svg>`});

SC.push({title:'HHT: telangiectasia and AVMs',steps:[
 "Hereditary hemorrhagic telangiectasia, H H T, is an autosomal dominant disorder of vessel formation, from mutations in endoglin, A C V R L one, or related transforming growth factor beta pathway genes. Vessels form as fragile direct connections without a normal capillary bed.",
 "The hallmarks are recurrent spontaneous epistaxis, often from childhood, and mucocutaneous telangiectasias: small blanching red spots on the lips, tongue, face and fingertips that bleed easily. Iron deficiency from chronic blood loss is common.",
 "Internally, arteriovenous malformations, A V M s, occur in lung, brain, liver and gut. Pulmonary A V M s cause hypoxemia and paradoxical emboli; hepatic shunting can cause high-output heart failure. Nosebleeds plus telangiectasia plus a visceral A V M: that triad is H H T."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'HHT: fragile vessels, nosebleeds, AVMs','t-h2','data-s="0"')}
<g data-s="0">${[0,1,2,3,4].map(i=>`<circle cx="${140+i*42}" cy="${150+(i%2)*46}" r="15" fill="#d1344b"/>`).join('')}${T(225,262,'telangiectasia: lips, tongue, fingertips','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,150,'recurrent epistaxis from childhood','#fde8eb','#b3243a',13)}${PILL(575,215,'autosomal dominant: ENG, ACVRL1','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(575,285,'AVMs: lung, brain, liver, gut','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'epistaxis + telangiectasia + AVM = HHT')}</g>
</svg>`});

SC.push({title:'Sturge-Weber: port-wine stain and brain',steps:[
 "Sturge-Weber syndrome is a vascular malformation, not a tumor and not inherited: a somatic activating mutation in G N A Q during development. Its visible mark is a port-wine stain, a capillary malformation, in the ophthalmic, V one, distribution of the face, including forehead and eyelid.",
 "On the same side, a leptomeningeal angioma over the cerebral cortex causes seizures, often in infancy, and can impair development and cause weakness. Tram-track calcifications in the underlying cortex are the classic imaging finding.",
 "The eye is the third territory: glaucoma, especially when the stain involves the eyelid. So a V one port-wine stain mandates looking deeper: brain imaging for the leptomeningeal lesion and eye examination for glaucoma. The skin marks the map."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sturge-Weber: V1 stain, leptomeningeal angioma','t-h2','data-s="0"')}
<g data-s="0"><circle cx="215" cy="195" r="82" fill="#f6e3d3" stroke="#c9a45c" stroke-width="3"/><path d="M140 140 Q190 95 250 125 Q270 175 215 195 Q155 200 140 140" fill="#a83a5a" opacity=".85"/><circle cx="185" cy="205" r="8" fill="#13284d"/><circle cx="250" cy="205" r="8" fill="#13284d"/>
${T(215,318,'port-wine stain, V1 distribution','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,150,'ipsilateral leptomeningeal angioma','#fde8eb','#b3243a',13)}${PILL(565,215,'seizures; tram-track calcification','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,285,'glaucoma: examine the eye','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'V1 port-wine stain: image brain, check eyes')}</g>
</svg>`});

SC.push({title:'Summary: veins, lymphatics, tumors, malformations',steps:[
 "Line it up. Veins fail by pressure and by clot: varicose veins from valve failure ulcerate above the medial malleolus; esophageal varices rupture under portal pressure; deep vein thrombosis embolizes to the lung; migratory thrombophlebitis warns of mucinous cancer; and S V C obstruction swells the face.",
 "Lymphatics fail by infection and by blockage: lymphangitis streaks upward, Milroy disease is congenital, and secondary lymphedema follows surgery, radiation or filariasis, with Stewart-Treves angiosarcoma as its late danger. Benign tumors bleed, hurt or transilluminate: pyogenic granuloma, glomus tumor, cystic hygroma.",
 "Infection and virus build vessels too: Bartonella causes bacillary angiomatosis with neutrophils, human herpesvirus eight causes Kaposi sarcoma in patches, plaques and nodules, and angiosarcoma is the C D thirty-one positive malignancy of scalp, radiation fields and exposed liver. Malformations, H H T and Sturge-Weber, complete the map."],
html:()=>TABLE('Veins, lymphatics and vascular tumors at a glance',['Lesion','Mechanism','Signature'],[
 ['Varicose veins','valve failure, venous hypertension','medial malleolus ulcer, stasis skin',0],
 ['DVT / thrombophlebitis','Virchow triad; migratory = Trousseau','PE; search mucinous cancer',0],
 ['SVC syndrome','mediastinal compression or clot','facial plethora, chest collaterals',1],
 ['Lymphedema','Milroy primary; surgery, filariasis','protein-rich swelling, Stewart-Treves',1],
 ['Kaposi / bacillary','HHV-8 versus Bartonella','spindle cells versus neutrophils',2],
 ['Angiosarcoma / HHT','CD31, ERG; ENG, ACVRL1','scalp, liver exposures; epistaxis, AVM',2]],
 'pressure, clot, blockage, proliferation, malformation')});

const Q=[
 {q:"A shallow ulcer above the medial malleolus with brown pigmentation is most typical of:",o:["Venous stasis from varicose vein valve failure","Arterial insufficiency","Diabetic neuropathic ulcer of the sole","Pyoderma gangrenosum"],a:0,e:"Chronic venous hypertension from incompetent valves causes stasis dermatitis, hemosiderin pigmentation and ulceration in the gaiter area above the medial malleolus.",w:"Chronic venous hypertension from incompetent valves causes stasis dermatitis, hemosiderin pigmentation and ulceration in the gaiter area above the medial malleolus."},
 {q:"Esophageal varices rupture because of:",o:["Portal hypertension diverting blood through submucosal veins","Systemic arterial hypertension","Valve failure in the azygos vein","Bartonella infection of the esophagus"],a:0,e:"Portal hypertension, usually from cirrhosis, opens portosystemic collaterals; thin-walled submucosal esophageal varices can rupture with massive hematemesis.",w:"Portal hypertension, usually from cirrhosis, opens portosystemic collaterals; thin-walled submucosal esophageal varices can rupture with massive hematemesis."},
 {q:"A sudden new right-sided varicocele in an older man should prompt search for:",o:["Obstruction of venous drainage, such as a renal tumor","Turner syndrome","Filariasis","A glomus tumor"],a:0,e:"Varicocele is usually left-sided; a sudden right-sided one suggests obstruction of the spermatic vein drainage, classically by a renal or retroperitoneal tumor.",w:"Varicocele is usually left-sided; a sudden right-sided one suggests obstruction of the spermatic vein drainage, classically by a renal or retroperitoneal tumor."},
 {q:"Virchow triad consists of:",o:["Stasis, endothelial injury, hypercoagulability","Hypertension, hyperlipidemia, smoking","Fever, rash, lymphadenopathy","Anemia, jaundice, splenomegaly"],a:0,e:"Deep vein thrombosis forms when stasis, endothelial injury and hypercoagulability align; the clot can embolize to the pulmonary arteries.",w:"Deep vein thrombosis forms when stasis, endothelial injury and hypercoagulability align; the clot can embolize to the pulmonary arteries."},
 {q:"Migratory superficial thrombophlebitis (Trousseau sign) classically signals:",o:["Mucin-producing adenocarcinoma, especially pancreatic","Milroy disease","Sturge-Weber syndrome","Cavernous hemangioma of liver"],a:0,e:"Recurrent thrombophlebitis at changing sites is a paraneoplastic hypercoagulable state, classically from mucinous pancreatic adenocarcinoma.",w:"Recurrent thrombophlebitis at changing sites is a paraneoplastic hypercoagulable state, classically from mucinous pancreatic adenocarcinoma."},
 {q:"Facial plethora, neck swelling and chest collateral veins indicate:",o:["Superior vena cava obstruction","Lymphangitis","Varicocele","Glomus tumor"],a:0,e:"SVC obstruction, usually by lung cancer, lymphoma or catheter thrombosis, prevents drainage from head and arms, causing facial plethora and collateral veins.",w:"SVC obstruction, usually by lung cancer, lymphoma or catheter thrombosis, prevents drainage from head and arms, causing facial plethora and collateral veins."},
 {q:"Congenital lymphedema present from birth (Milroy disease) is caused by mutation in:",o:["VEGFR3","ENG","GNAQ","HHV-8"],a:0,e:"Milroy disease is primary congenital lymphedema from mutation of the vascular endothelial growth factor receptor 3 gene, impairing lymphatic development.",w:"Milroy disease is primary congenital lymphedema from mutation of the vascular endothelial growth factor receptor 3 gene, impairing lymphatic development."},
 {q:"A painful subungual tumor with cold-triggered paroxysmal pain is a:",o:["Glomus tumor","Pyogenic granuloma","Cystic hygroma","Kaposi sarcoma"],a:0,e:"Glomus tumors arise from thermoregulatory glomus bodies, classically under a fingernail, causing severe pain triggered by cold and pressure.",w:"Glomus tumors arise from thermoregulatory glomus bodies, classically under a fingernail, causing severe pain triggered by cold and pressure."},
 {q:"Vascular papules in AIDS whose biopsy shows neutrophils and granular bacterial clumps indicate:",o:["Bacillary angiomatosis from Bartonella","Kaposi sarcoma from HHV-8","Angiosarcoma","Infantile hemangioma"],a:0,e:"Bacillary angiomatosis is Bartonella-driven vascular proliferation in immunocompromised hosts; neutrophils with bacterial clumps distinguish it from Kaposi sarcoma, and antibiotics cure it.",w:"Bacillary angiomatosis is Bartonella-driven vascular proliferation in immunocompromised hosts; neutrophils with bacterial clumps distinguish it from Kaposi sarcoma, and antibiotics cure it."},
 {q:"Hepatic angiosarcoma is classically associated with exposure to:",o:["Vinyl chloride, arsenic and Thorotrast","Asbestos and silica","Benzene and chloramphenicol","Aflatoxin and hepatitis B"],a:0,e:"Liver angiosarcoma is the exposure tumor of vinyl chloride, arsenic and Thorotrast; the malignant endothelium stains for CD31 and ERG.",w:"Liver angiosarcoma is the exposure tumor of vinyl chloride, arsenic and Thorotrast; the malignant endothelium stains for CD31 and ERG."}];
const V=[
 {t:"Ankle ulcer that will not heal",s:"A 68-year-old woman with long-standing tortuous, dilated superficial leg veins has aching, evening ankle swelling, itchy scaly skin with brown pigmentation over the lower leg, and a shallow irregular ulcer just above the medial malleolus. Foot pulses are palpable.",q:"Most likely mechanism?",o:["Venous hypertension from valve failure","Arterial occlusion with ischemic ulcer","Bartonella infection of skin vessels","HHV-8 spindle cell proliferation","Lymphatic obstruction by filarial worms"],a:0,w:["Varicose veins, stasis dermatitis, hemosiderin pigmentation and a medial malleolus ulcer define chronic venous hypertension from incompetent valves.","Arterial ulcers are typically distal, punched-out and painful with absent pulses, not over the medial malleolus with pigmentation.","Bartonella causes bacillary angiomatosis, vascular papules in immunocompromised hosts, not stasis ulceration.","That describes Kaposi sarcoma, violaceous patches, plaques and nodules.","Filariasis causes lymphedema and elephantiasis, not this stasis picture with varicosities."]},
 {t:"Vein cords that keep moving",s:"A 62-year-old man reports three episodes in two months of a tender, red, cord-like superficial vein, first on the calf, then the thigh, then the forearm, each settling as the next appears. He has lost weight and has vague upper abdominal discomfort.",q:"Most likely underlying cause to search for?",o:["Mucin-producing adenocarcinoma, especially pancreatic","Milroy disease","Superior vena cava obstruction","Cavernous hemangioma of the liver","Hereditary hemorrhagic telangiectasia"],a:0,w:["Migratory superficial thrombophlebitis is the Trousseau sign of malignancy, a paraneoplastic hypercoagulable state classically from mucinous pancreatic adenocarcinoma.","Milroy disease is congenital lymphedema from a VEGFR3 mutation.","SVC obstruction causes facial plethora and chest collaterals, not migratory vein cords.","Liver cavernous hemangioma is a benign incidental lesion without thrombophlebitis.","HHT causes epistaxis, telangiectasia and AVMs, not migratory thrombophlebitis."]},
 {t:"Purple papules in advanced HIV",s:"A 38-year-old man with advanced AIDS and a CD4 count of 40 develops multiple red-purple vascular papules on the skin. Biopsy shows lobules of small vessels with plump endothelium, many neutrophils, and granular clumps of bacteria on silver stain.",q:"Most likely diagnosis?",o:["Bacillary angiomatosis","Kaposi sarcoma","Angiosarcoma","Pyogenic granuloma","Glomus tumor"],a:0,w:["Bartonella-driven bacillary angiomatosis mimics Kaposi sarcoma but shows neutrophils with bacterial clumps and is curable with antibiotics.","Kaposi sarcoma is HHV-8-driven spindle cells with slit-like vessels, without neutrophil-rich bacterial clumps.","Angiosarcoma is a malignant endothelial tumor of elderly scalp, radiation fields or exposed liver, with atypical multilayered endothelium.","Pyogenic granuloma is a solitary friable lobular capillary lesion, without bacterial clumps.","Glomus tumor is a painful subungual lesion of modified smooth muscle."]},
 {t:"Nosebleeds and red spots",s:"A 29-year-old woman has recurrent spontaneous nosebleeds since childhood, small blanching red spots on her lips, tongue and fingertips, iron deficiency, and a pulmonary arteriovenous malformation found after an episode of hypoxemia. Her father had similar nosebleeds.",q:"Most likely diagnosis?",o:["Hereditary hemorrhagic telangiectasia","Sturge-Weber syndrome","Stewart-Treves syndrome","Waldenström macroglobulinemia","Bacillary angiomatosis"],a:0,w:["Recurrent epistaxis, mucocutaneous telangiectasia and a visceral AVM with autosomal dominant inheritance define HHT, from ENG or ACVRL1 pathway mutations.","Sturge-Weber is a somatic GNAQ malformation with a V1 port-wine stain and leptomeningeal angioma, not inherited epistaxis and telangiectasia.","Stewart-Treves is angiosarcoma arising in chronic lymphedema.","Waldenström is monoclonal IgM disease with hyperviscosity, not telangiectasia and AVMs.","Bacillary angiomatosis is Bartonella vascular proliferation in immunocompromised hosts."]}];
ANIM.lesson({slug:"veins-vascular-tumors",audio:1,les:["p-veins"],title:"7.5 Veins, lymphatics and vascular tumors",crumb:"Pathology · Blood vessels and heart",
 lede:"How veins fail by pressure and clot — varicose veins and stasis ulcer, esophageal varices, hemorrhoids and varicocele, DVT and pulmonary embolism, migratory thrombophlebitis and SVC syndrome — how lymphatics fail by infection and blockage, and how vascular tumors range from hemangioma, glomus tumor and cystic hygroma through Bartonella and Kaposi sarcoma to angiosarcoma, closing with HHT and Sturge-Weber malformations.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Varicose veins</td><td>Valve failure lets blood fall backward; chronic venous hypertension causes edema, stasis dermatitis, brown hemosiderin pigmentation and shallow ulcer above the medial malleolus</td></tr>
<tr><td>Varices elsewhere</td><td>Esophageal varices: portal hypertension, rupture with massive hematemesis. Hemorrhoids: internal painless bleeding above dentate line, external painful. Varicocele: pampiniform plexus bag of worms, usually left, can impair fertility; sudden right-sided suggests obstruction</td></tr>
<tr><td>DVT and embolism</td><td>Virchow triad: stasis, endothelial injury, hypercoagulability; unilateral leg swelling; pulmonary embolism causes sudden dyspnea, pleuritic pain, tachycardia, hypoxemia</td></tr>
<tr><td>Thrombophlebitis</td><td>Tender red cord-like superficial vein; migratory thrombophlebitis is Trousseau sign of malignancy, classically mucin-producing pancreatic adenocarcinoma</td></tr>
<tr><td>SVC syndrome</td><td>Obstruction by lung cancer, lymphoma or catheter thrombosis; facial plethora, face/neck/arm swelling, distended neck and chest collateral veins, worse lying flat</td></tr>
<tr><td>Lymphangitis / lymphedema</td><td>Lymphangitis: streptococcal red streak to tender nodes with fever. Milroy disease: congenital primary lymphedema, VEGFR3 mutation. Secondary: node surgery, radiation, tumor, filariasis with elephantiasis; chronic lymphedema can develop Stewart-Treves angiosarcoma</td></tr>
<tr><td>Hemangioma</td><td>Benign endothelium; infantile strawberry hemangioma grows then involutes; capillary = small channels, cavernous = large dilated spaces, common incidental liver lesion in adults</td></tr>
<tr><td>Benign trio</td><td>Pyogenic granuloma: lobular capillary hemangioma, friable, bleeds, after trauma or in pregnancy. Glomus tumor: subungual, paroxysmal cold-triggered pain. Lymphangioma/cystic hygroma: cystic neck mass in a child, transilluminates, associated with Turner syndrome</td></tr>
<tr><td>Bacillary angiomatosis</td><td>Bartonella henselae/quintana in advanced AIDS; red-purple papules mimicking Kaposi; biopsy shows neutrophils with granular bacterial clumps; curable with antibiotics</td></tr>
<tr><td>Kaposi sarcoma</td><td>HHV-8 driven; patches → plaques → nodules; classic (older Mediterranean/Eastern European men), endemic, transplant-associated and AIDS forms; spindle cells, slit-like vessels, extravasated red cells</td></tr>
<tr><td>Angiosarcoma</td><td>Malignant endothelium, CD31 and ERG positive; elderly scalp/face, post-radiation, chronic lymphedema (Stewart-Treves); liver form from vinyl chloride, arsenic, Thorotrast</td></tr>
<tr><td>Malformations</td><td>HHT: autosomal dominant ENG/ACVRL1, recurrent epistaxis, mucocutaneous telangiectasia, visceral AVMs in lung, brain, liver, gut. Sturge-Weber: somatic GNAQ, V1 port-wine stain, ipsilateral leptomeningeal angioma with seizures and tram-track calcification, glaucoma</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Pressure and clot:</b> medial malleolus ulcer means venous valve failure; migratory vein cords mean search for mucinous cancer; facial plethora means SVC obstruction.</div>
<div class="pearl"><b>Purple papule, two biologies:</b> neutrophils with bacterial clumps is Bartonella bacillary angiomatosis and antibiotics cure it; HHV-8 spindle cells with slit-like vessels is Kaposi sarcoma.</div>
<div class="pearl"><b>Signatures:</b> painful subungual = glomus; transilluminating neck cyst in Turner = cystic hygroma; epistaxis plus telangiectasia plus AVM = HHT; V1 port-wine stain = image brain, check eyes.</div></div>`,quiz:Q,cases:V});
