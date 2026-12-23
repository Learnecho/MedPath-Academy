/* Animated lesson: Lung tumors and pleural disease (MedPath Pathology, respiratory). Original content. */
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
const LUNG=(x,y,c='#e0657a',tx=0,ty=0)=>`<g transform="translate(${x} ${y})"><path d="M-15 -95 Q-95 -70 -90 30 Q-88 95 -20 95 Q15 95 12 40 L8 -60 Q5 -95 -15 -95 Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><path d="M15 -95 Q95 -70 90 30 Q88 95 20 95 Q-15 95 -12 40 L-8 -60 Q-5 -95 15 -95 Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3" transform="translate(0 0) scale(-1 1)"/><path d="M0 -120 L0 -55 M0 -55 L-38 -25 M0 -55 L38 -25" stroke="#8a2a3a" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="24" fill="${c}" opacity=".92"/><circle cx="${tx-14}" cy="${ty+12}" r="13" fill="${c}" opacity=".7"/></g>`;

SC.push({title:'Epidemiology: smoke, radon, asbestos',steps:[
 "Lung cancer is among the commonest cancers and the leading cause of cancer death in many countries. Cigarette smoking dominates the risk: most lung cancers occur in current or former smokers, risk rises with pack-years, and quitting lowers risk over time without ever fully erasing it.",
 "The second great inhaled carcinogen is radon, a radioactive gas from soil and rock that accumulates in poorly ventilated basements. Radon is the leading cause in never-smokers in some regions and multiplies risk in smokers. Occupational exposures add arsenic, chromium, nickel, polycyclic hydrocarbons and diesel exhaust.",
 "Asbestos deserves its own line: inhaled fibers cause pleural plaques, asbestosis, mesothelioma, and also bronchogenic carcinoma, with smoking and asbestos multiplying each other. Air pollution, prior radiation, pulmonary fibrosis and family history contribute smaller shares. Exposure history is therefore part of every lung tumor diagnosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Inhaled carcinogens write the risk','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Cigarette smoking',['dominant risk factor','pack-years matter','quitting lowers risk','risk never fully erased'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Radon gas',['from soil and rock','collects in basements','top cause, never-smokers','multiplies smoking risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Asbestos and work',['plaques, asbestosis','mesothelioma, carcinoma','arsenic, chromium, nickel','diesel, air pollution'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'smoke first, radon second, asbestos multiplies')}</g>
</svg>`});

SC.push({title:'Adenocarcinoma: peripheral, targetable drivers',steps:[
 "Adenocarcinoma is now the commonest lung cancer overall and the commonest in women and in never-smokers. It usually grows in the lung periphery, away from the main bronchi, so it may stay silent until imaging or spread reveals it. Glands and mucin define it under the microscope.",
 "Its molecular story matters for treatment. Many tumors carry driver alterations: E G F R mutations, A L K or R O S 1 rearrangements, and others, especially in never-smokers, and these can be targeted with specific drugs. K R A S mutations are commoner in smokers and historically harder to target.",
 "A special growth pattern is lepidic growth, tumor cells spreading along intact alveolar walls like butterflies on a fence, preserving lung architecture. Pure lepidic, noninvasive tumors behave indolently, while invasive components worsen prognosis. Peripheral mass, gland formation, targetable driver: think adenocarcinoma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Adenocarcinoma: peripheral glands, driver mutations','t-h2','data-s="0"')}
<g data-s="0">${LUNG(205,215,'#e0657a',-58,35)}${T(205,345,'peripheral mass, glands, mucin','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'commonest overall; never-smokers','#fff4d6','#7a5400',13)}${PILL(565,205,'EGFR, ALK, ROS1: targetable','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'KRAS in smokers; lepidic growth','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'test the drivers: they choose the drug')}</g>
</svg>`});

SC.push({title:'Squamous cell carcinoma: central, cavitary, PTHrP',steps:[
 "Squamous cell carcinoma is strongly tied to smoking and usually arises centrally, in a main or lobar bronchus, where it can obstruct the airway and cause collapse, infection beyond the blockage, cough and blood-streaked sputum. Central tumors announce themselves earlier than peripheral ones.",
 "Under the microscope it makes keratin: keratin pearls, concentric whorls of keratin, and intercellular bridges between tumor cells. Large central masses often outgrow their blood supply, undergo central necrosis, and cavitate, leaving a thick-walled hollow lesion on imaging.",
 "Its classic paraneoplastic trick is secreting parathyroid hormone related protein, P T H r P, which raises blood calcium without raising parathyroid hormone itself: hypercalcemia with confusion, constipation, thirst and kidney injury. Central, cavitary, keratin, calcium: that chain is squamous carcinoma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Squamous: central, cavitary, keratin, calcium','t-h2','data-s="0"')}
<g data-s="0">${LUNG(205,215,'#c96a2c',-8,-28)}${T(205,345,'central bronchial mass, obstruction','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'keratin pearls, intercellular bridges','#fff4d6','#7a5400',13)}${PILL(565,205,'necrosis and cavitation','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'PTHrP: hypercalcemia','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'smoking, center, cavity, calcium: squamous')}</g>
</svg>`});

SC.push({title:'Small cell carcinoma: neuroendocrine, paraneoplastic',steps:[
 "Small cell lung carcinoma is a high-grade neuroendocrine tumor, almost always in heavy smokers, usually central with bulky lymph node spread at diagnosis. The cells are small with scant cytoplasm, dark nuclei, nuclear molding, and very high mitotic rate. It grows fast and metastasizes early.",
 "Neuroendocrine markers confirm the lineage: chromogranin and synaptophysin stain positive, along with markers such as C D 56. Because it disseminates early, surgery rarely helps; instead it is strikingly sensitive to chemotherapy and radiation at first, though relapse is common and prognosis remains poor.",
 "Its secretions cause famous paraneoplastic syndromes: antidiuretic hormone causing S I A D H with hyponatremia, A C T H causing Cushing syndrome, and autoimmunity causing Lambert-Eaton myasthenic syndrome, proximal weakness that improves with activity. Small cell secretes, spreads, and shrinks with chemotherapy, then returns."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Small cell: neuroendocrine, fast, secretory','t-h2','data-s="0"')}
<g data-s="0">${LUNG(205,215,'#7a3a8a',0,-20)}${T(205,345,'central mass, bulky nodes','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'chromogranin, synaptophysin positive','#fff4d6','#7a5400',13)}${PILL(565,205,'chemo-sensitive, early spread','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'SIADH, Cushing, Lambert-Eaton','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'small cells, big secretions, early metastases')}</g>
</svg>`});

SC.push({title:'Large cell carcinoma and carcinoid tumors',steps:[
 "Large cell carcinoma is the diagnosis left when a poorly differentiated non-small cell tumor shows neither gland formation nor keratinization: large pleomorphic cells, prominent nucleoli, abundant cytoplasm, often a large peripheral mass in a smoker with necrosis. It behaves aggressively, like other non-small cell cancers.",
 "Carcinoid tumors sit at the gentler end of the neuroendocrine spectrum. They occur in younger patients, often under fifty, with no strong smoking link. Central carcinoids cause cough, wheeze mislabeled as asthma, recurrent pneumonia and hemoptysis; peripheral ones are often incidental nodules.",
 "Carcinoids stain for neuroendocrine markers like small cell tumors but divide slowly, and typical carcinoids metastasize uncommonly and carry a far better prognosis. Flushing and diarrhea from serotonin, carcinoid syndrome, are rare from a lung primary unless metastases bypass hepatic breakdown."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Large cell by exclusion; carcinoid slow and young','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fde8eb','#b3243a','Large cell carcinoma',['no glands, no keratin','large pleomorphic cells','peripheral mass, necrosis','smoker, aggressive'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Carcinoid tumor',['younger, not smoking-linked','central: wheeze, hemoptysis','neuroendocrine markers','slow, better prognosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'flushing syndrome is rare without liver metastases')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Peripheral tumor, never-smoker, EGFR mutation?','Adenocarcinoma',"Checkpoint one. Pause and answer. First: a peripheral lung mass in a never-smoker carries an E G F R mutation. Which tumor type? The answer: adenocarcinoma, the commonest lung cancer overall and in never-smokers, often driven by targetable E G F R, A L K or R O S 1 alterations."],
 ['Central cavitary mass, keratin pearls, high calcium?','Squamous cell carcinoma, PTHrP',"Second: a central cavitating mass shows keratin pearls and intercellular bridges, and blood calcium is high. Name the tumor and the mediator. The answer: squamous cell carcinoma secreting parathyroid hormone related protein."],
 ['SIADH, Cushing syndrome, Lambert-Eaton?','Small cell carcinoma',"Third: hyponatremia from S I A D H, Cushing syndrome from A C T H, and Lambert-Eaton weakness cluster around which tumor? The answer: small cell carcinoma, the high-grade neuroendocrine tumor staining for chromogranin and synaptophysin."]]));

SC.push({title:'Local invasion: Pancoast, SVC, nerves',steps:[
 "Where a tumor sits decides its local symptoms. An apical tumor, a Pancoast tumor, invades the chest wall and brachial plexus, causing shoulder and arm pain, rib destruction, and sometimes Horner syndrome, drooping eyelid, small pupil and reduced sweating, from sympathetic chain involvement.",
 "A central or mediastinal mass can compress the thin-walled superior vena cava, producing S V C syndrome: swelling of face, neck and arms, distended neck and chest veins, headache and breathlessness worse lying flat. It is an oncologic urgency, most often from lung cancer or lymphoma.",
 "Nerves tell the side and site: recurrent laryngeal nerve invasion causes hoarseness from a paralyzed vocal cord, classically on the left where the nerve loops under the aortic arch; phrenic nerve involvement paralyzes a hemidiaphragm, raising it and causing breathlessness. Hoarseness plus a lung mass is invasion until proven otherwise."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Location writes the local syndrome','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pancoast tumor',['lung apex, chest wall','shoulder and arm pain','rib destruction','Horner syndrome'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','SVC syndrome',['face, neck, arm swelling','distended chest veins','worse lying flat','oncologic urgency'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Nerve invasion',['recurrent laryngeal:','hoarse voice, left side','phrenic: raised','hemidiaphragm'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'apex, vena cava, nerves: read the anatomy')}</g>
</svg>`});

SC.push({title:'Spread: nodes, distant sites, metastases to lung',steps:[
 "Lung cancer spreads first through lymphatics to hilar and mediastinal nodes, then by blood. Favored distant sites are brain, bone, liver, adrenal glands and the opposite lung. Adrenal and brain metastases are so common that staging imaging deliberately hunts for them before curative surgery is offered.",
 "Pleural involvement produces malignant effusion, often blood-stained, and pericardial spread can tamponade the heart. Bone metastases cause pain and fractures; brain metastases cause headache, seizures and focal deficits, sometimes as the very first presentation of an occult lung primary.",
 "Traffic also runs the other way: the lung is a favorite destination for metastases from breast, colon, kidney, prostate, melanoma and sarcoma, typically as multiple round peripheral nodules, cannonballs, in both lungs. Multiple bilateral nodules usually mean metastases to lung, not many primaries."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Nodes first, then brain, bone, liver, adrenal','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Lymphatic spread',['hilar nodes','mediastinal nodes','staging decides surgery','pleural effusion'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Blood-borne sites',['brain, bone, liver','adrenal glands','opposite lung','pericardium, tamponade'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Metastases to lung',['breast, colon, kidney','melanoma, sarcoma','multiple round nodules','both lungs: cannonballs'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'many bilateral nodules: think metastases in')}</g>
</svg>`});

SC.push({title:'Paraneoplastic syndromes at a glance',steps:[
 "Paraneoplastic syndromes are effects at a distance, from hormones the tumor secretes or immunity it provokes, and they can precede the cancer diagnosis. Squamous carcinoma secretes P T H r P and raises calcium; small cell carcinoma secretes antidiuretic hormone and A C T H.",
 "So hyponatremia with concentrated urine points to S I A D H from small cell; Cushing syndrome with severe hypokalemia and hyperpigmentation points to ectopic A C T H, also small cell. Hypercalcemia with suppressed parathyroid hormone points to P T H r P, classically squamous.",
 "Neurologic and skeletal syndromes complete the set: Lambert-Eaton weakness improving with activity in small cell cancer, and hypertrophic pulmonary osteoarthropathy, painful clubbing and periosteal new bone, more with adenocarcinoma. Read the table: each syndrome names its tumor."],
html:()=>TABLE('Paraneoplastic syndromes',['Syndrome','Mediator / mechanism','Classic tumor'],[
 ['Hypercalcemia','PTHrP secretion','squamous cell',0],
 ['SIADH, hyponatremia','ADH secretion','small cell',0],
 ['Cushing syndrome','ectopic ACTH','small cell',1],
 ['Lambert-Eaton','anti-calcium-channel Ab','small cell',1],
 ['Clubbing, osteoarthropathy','periosteal new bone','adenocarcinoma',2],
 ['Carcinoid syndrome','serotonin, liver mets','carcinoid',2]],
 'the syndrome names the tumor')});

SC.push({title:'Pleural effusion: transudate versus exudate, Light criteria',steps:[
 "Fluid collects in the pleural space when formation outruns drainage. Transudates are low-protein, low-cell fluid pushed out by pressure or low oncotic forces: heart failure, cirrhosis, nephrotic syndrome, severe hypoalbuminemia. They are often bilateral, and treating the cause, not the pleura, is the answer.",
 "Exudates are protein-rich fluid leaking from inflamed or infiltrated pleura: pneumonia, tuberculosis, malignancy, pulmonary embolism, autoimmune disease. They are usually unilateral and demand a search for the local cause. Light criteria separate the two using pleural fluid compared with serum.",
 "An effusion is an exudate if any one holds: pleural to serum protein ratio above zero point five, pleural to serum L D H ratio above zero point six, or pleural L D H above two-thirds the upper limit of normal serum L D H. Meet none, and it is a transudate."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pressure pushes transudate; inflammation leaks exudate','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Transudate',['heart failure, cirrhosis','nephrotic, low albumin','low protein, few cells','often bilateral'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Exudate',['pneumonia, TB, cancer','embolism, autoimmune','protein-rich, cellular','usually unilateral'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Light criteria',['protein ratio over 0.5','LDH ratio over 0.6','or LDH over 2/3 ULN','any one: exudate'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'any one Light criterion makes an exudate')}</g>
</svg>`});

SC.push({title:'Empyema, hemothorax, chylothorax',steps:[
 "Some effusions have names that dictate action. Empyema is pus in the pleural space, usually complicating pneumonia: fever, pleuritic pain, very low pleural p H and glucose, high L D H, organisms on Gram stain. It needs drainage plus antibiotics; antibiotics alone cannot sterilize a pus pocket.",
 "Hemothorax is blood in the pleural space, from trauma, ruptured vessels, malignancy or a torn adhesion after pneumothorax. A pleural hematocrit above half the blood hematocrit confirms it. Large or ongoing bleeding needs tube drainage and often surgery to find and stop the source.",
 "Chylothorax is milky lymph, chyle, leaking from a damaged thoracic duct, after surgery, trauma, or obstruction by lymphoma and other tumors. It is rich in triglycerides and lymphocytes and poor in cholesterol. Losing chyle drains fat, protein and immune cells, so the leak must be closed."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pus, blood, chyle: name the fluid, act on it','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Empyema',['pus, post-pneumonia','low pH, low glucose','organisms on Gram stain','drain plus antibiotics'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Hemothorax',['blood: trauma, cancer','hematocrit over half','of blood hematocrit','drain; surgery if ongoing'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Chylothorax',['milky chyle, duct leak','high triglycerides','lymphocyte-rich','surgery, trauma, lymphoma'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'empyema drains; chyle leaks must close')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Apical tumor, shoulder pain, Horner syndrome?','Pancoast tumor',"Checkpoint two. Pause and answer. First: an apical lung tumor causes shoulder and arm pain with a drooping eyelid and small pupil. What is it called? The answer: a Pancoast tumor invading chest wall, brachial plexus and sympathetic chain, causing Horner syndrome."],
 ['Protein ratio 0.7 in pleural fluid?','Exudate by Light criteria',"Second: pleural to serum protein ratio is zero point seven. Transudate or exudate? The answer: exudate, because any one Light criterion, protein ratio above zero point five, L D H ratio above zero point six, or pleural L D H above two-thirds the normal upper limit, defines an exudate."],
 ['Milky effusion, high triglycerides?','Chylothorax, thoracic duct leak',"Third: a milky pleural effusion rich in triglycerides and lymphocytes follows chest surgery. Diagnosis? The answer: chylothorax from thoracic duct injury, leaking chyle into the pleural space."]]));

SC.push({title:'Pneumothorax: primary, secondary, tension',steps:[
 "Pneumothorax is air in the pleural space collapsing the lung. Primary spontaneous pneumothorax strikes tall, thin young people, often men, when small subpleural blebs at the lung apex rupture. Sudden pleuritic pain and breathlessness in a healthy twenty-year-old is the classic story.",
 "Secondary pneumothorax complicates diseased lung, above all chronic obstructive pulmonary disease with emphysematous bullae, also fibrosis, infection and malignancy. The same volume of air is far more dangerous when reserve is already poor, so these patients decompensate quickly and need admission and drainage more often.",
 "Tension pneumothorax is the emergency: a one-way valve lets air in but not out, pressure builds, the mediastinum shifts, venous return to the heart is strangled, and blood pressure collapses. Tracheal deviation away, absent breath sounds, distended neck veins and shock demand immediate decompression, before any imaging."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Air where it should not be','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Primary spontaneous',['tall, thin, young','apical subpleural blebs','sudden pleuritic pain','healthy lung otherwise'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Secondary',['COPD, emphysema bullae','fibrosis, infection, cancer','poor reserve','decompensates fast'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Tension: emergency',['one-way valve, pressure','mediastinal shift','venous return strangled','decompress before imaging'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'tension kills by pressure: decompress first')}</g>
</svg>`});

SC.push({title:'Mesothelioma: asbestos, plaques, calretinin',steps:[
 "Malignant mesothelioma is a tumor of mesothelial lining, pleura above all, strongly linked to asbestos exposure decades earlier, often occupational in shipyard, insulation and construction work. Latency is long, twenty to forty years, so today's cases reflect yesterday's workplaces.",
 "Asbestos also leaves benign calling cards: pleural plaques, discrete hyalinized, sometimes calcified patches on the parietal pleura and diaphragm, and diffuse pleural thickening. Plaques mark exposure; they are not themselves premalignant, but they should prompt a careful exposure history and vigilance.",
 "Mesothelioma grows as a rind encasing the lung, causing chest pain, breathlessness and recurrent effusion, and invades chest wall and mediastinum. Histology splits into epithelioid, sarcomatoid and biphasic patterns; calretinin and other mesothelial markers stain positive, helping separate it from metastatic adenocarcinoma. Prognosis is generally poor."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mesothelioma: asbestos rind around the lung','t-h2','data-s="0"')}
<g data-s="0">${LUNG(205,215,'#2c7a6b',-62,0)}${T(205,345,'pleural rind, recurrent effusion','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'asbestos, latency 20 to 40 years','#fff4d6','#7a5400',13)}${PILL(565,205,'plaques mark exposure, benign','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'calretinin positive; poor prognosis','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'plaques are footprints; mesothelioma is the rind')}</g>
</svg>`});

SC.push({title:'Solitary fibrous tumor and sorting pleural disease',steps:[
 "Not every pleural mass is mesothelioma. Solitary fibrous tumor is a localized mesenchymal neoplasm of the pleura, often a well-circumscribed, pedunculated mass found incidentally, unrelated to asbestos. Most behave benignly and are cured by resection, though a minority recur or metastasize, so follow-up matters.",
 "Large solitary fibrous tumors can secrete insulin-like growth factor two and cause hypoglycemia, Doege-Potter syndrome, a neat paraneoplastic signature. Under the microscope they show patternless spindle cells with ropey collagen and staghorn vessels, and stain for S T A T 6 from a characteristic gene fusion.",
 "Sort pleural disease by pattern: diffuse rind plus effusion plus asbestos is mesothelioma; a single circumscribed mass is solitary fibrous tumor; calcified plaques are exposure footprints; and fluid is read by Light criteria into transudate, exudate, pus, blood or chyle. Pattern first, then proof."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One circumscribed mass is not a rind','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Solitary fibrous tumor',['single circumscribed mass','often pedunculated','not asbestos-related','usually benign, resect'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Doege-Potter syndrome',['IGF-2 secretion','hypoglycemia','large tumors','spindle cells, STAT6'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Sort the pleura',['rind + asbestos: meso','plaques: exposure marks','fluid: Light criteria','pus, blood, chyle named'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'pattern first: rind, mass, plaque, or fluid')}</g>
</svg>`});

SC.push({title:'Summary: lung tumors and pleural disease',steps:[
 "Line up the tumors. Adenocarcinoma: peripheral, commonest, never-smokers, E G F R, A L K, K R A S drivers, lepidic growth. Squamous: central, smoking, cavitation, keratin pearls, P T H r P hypercalcemia. Small cell: central neuroendocrine, chromogranin and synaptophysin, S I A D H, Cushing, Lambert-Eaton, chemo-sensitive, early spread.",
 "Large cell is poorly differentiated by exclusion; carcinoid is slow, young, not smoking-linked, flushing only with liver spread. Local invasion gives Pancoast pain and Horner syndrome, S V C syndrome, hoarseness and raised hemidiaphragm; spread favors nodes, brain, bone, liver and adrenal, while many bilateral nodules mean metastases to lung.",
 "For the pleura: Light criteria split transudate from exudate; empyema is pus to drain, hemothorax blood, chylothorax milky triglyceride-rich lymph. Pneumothorax is primary in tall thin youth, secondary in C O P D, and tension is decompress-first. Mesothelioma is the asbestos rind, calretinin positive; solitary fibrous tumor is one circumscribed mass."],
html:()=>TABLE('Lung tumors and pleura at a glance',['Entity','Site / setting','Signature'],[
 ['Adenocarcinoma','peripheral, never-smokers','EGFR, ALK, KRAS; lepidic growth',0],
 ['Squamous cell','central, smoking, cavitary','keratin pearls; PTHrP calcium',0],
 ['Small cell','central, bulky nodes','SIADH, Cushing, Lambert-Eaton',1],
 ['Carcinoid / large cell','young slow / by exclusion','flushing rare / pleomorphic',1],
 ['Effusion, pneumothorax','Light criteria; blebs, COPD','exudate rules; tension decompress',2],
 ['Mesothelioma / SFT','asbestos rind / single mass','calretinin / IGF-2 hypoglycemia',2]],
 'site, secretion and pattern name the disease')});

const Q=[
 {
  "q": "The commonest lung cancer overall, and in never-smokers, usually peripheral, is:",
  "o": [
   "Adenocarcinoma",
   "Squamous cell carcinoma",
   "Small cell carcinoma",
   "Large cell carcinoma",
   "Carcinoid tumor"
  ],
  "a": 0,
  "e": "Adenocarcinoma is now commonest overall and in never-smokers, typically peripheral, with gland formation and targetable EGFR, ALK or ROS1 drivers in many cases.",
  "w": "Adenocarcinoma is now commonest overall and in never-smokers, typically peripheral, with gland formation and targetable EGFR, ALK or ROS1 drivers in many cases."
 },
 {
  "q": "Keratin pearls, intercellular bridges, cavitation and hypercalcemia from PTHrP indicate:",
  "o": [
   "Squamous cell carcinoma",
   "Adenocarcinoma",
   "Small cell carcinoma",
   "Carcinoid tumor",
   "Mesothelioma"
  ],
  "a": 0,
  "e": "Squamous carcinoma is central, smoking-linked, keratinizing and often cavitary, and classically secretes PTHrP causing hypercalcemia.",
  "w": "Squamous carcinoma is central, smoking-linked, keratinizing and often cavitary, and classically secretes PTHrP causing hypercalcemia."
 },
 {
  "q": "Chromogranin and synaptophysin positivity with SIADH and Lambert-Eaton syndrome indicates:",
  "o": [
   "Small cell carcinoma",
   "Squamous cell carcinoma",
   "Adenocarcinoma",
   "Large cell carcinoma",
   "Solitary fibrous tumor"
  ],
  "a": 0,
  "e": "Small cell carcinoma is high-grade neuroendocrine, staining for chromogranin and synaptophysin, secreting ADH and ACTH, and associated with Lambert-Eaton syndrome.",
  "w": "Small cell carcinoma is high-grade neuroendocrine, staining for chromogranin and synaptophysin, secreting ADH and ACTH, and associated with Lambert-Eaton syndrome."
 },
 {
  "q": "Radon exposure is best described as:",
  "o": [
   "A radioactive gas from soil and rock, a leading cause in never-smokers",
   "A fiber causing pleural plaques only",
   "A metal found only in cigarette filters",
   "Harmless below ground level",
   "The cause of carcinoid tumors"
  ],
  "a": 0,
  "e": "Radon accumulates in basements, is a leading cause of lung cancer in never-smokers, and multiplies risk in smokers. Asbestos causes plaques and mesothelioma.",
  "w": "Radon accumulates in basements, is a leading cause of lung cancer in never-smokers, and multiplies risk in smokers. Asbestos causes plaques and mesothelioma."
 },
 {
  "q": "Shoulder pain, rib destruction and Horner syndrome from an apical lung tumor define:",
  "o": [
   "Pancoast tumor",
   "SVC syndrome",
   "Carcinoid syndrome",
   "Doege-Potter syndrome",
   "Lambert-Eaton syndrome"
  ],
  "a": 0,
  "e": "Pancoast tumors at the lung apex invade chest wall, brachial plexus and sympathetic chain, causing shoulder-arm pain and Horner syndrome.",
  "w": "Pancoast tumors at the lung apex invade chest wall, brachial plexus and sympathetic chain, causing shoulder-arm pain and Horner syndrome."
 },
 {
  "q": "Multiple round bilateral lung nodules most often represent:",
  "o": [
   "Metastases to the lung",
   "Multiple primary adenocarcinomas",
   "Primary spontaneous pneumothorax",
   "Pleural plaques",
   "Lepidic growth"
  ],
  "a": 0,
  "e": "The lung is a favored metastatic site for breast, colon, kidney, melanoma and sarcoma, giving multiple bilateral cannonball nodules.",
  "w": "The lung is a favored metastatic site for breast, colon, kidney, melanoma and sarcoma, giving multiple bilateral cannonball nodules."
 },
 {
  "q": "By Light criteria, pleural fluid is an exudate if:",
  "o": [
   "Any one of protein ratio over 0.5, LDH ratio over 0.6, or pleural LDH over two-thirds the serum upper limit",
   "All three criteria are met together",
   "The fluid is milky",
   "The fluid hematocrit exceeds half the blood hematocrit",
   "It is bilateral"
  ],
  "a": 0,
  "e": "Any single Light criterion defines an exudate. Milky fluid is chylothorax; high hematocrit is hemothorax; bilateral effusions favor transudates.",
  "w": "Any single Light criterion defines an exudate. Milky fluid is chylothorax; high hematocrit is hemothorax; bilateral effusions favor transudates."
 },
 {
  "q": "Primary spontaneous pneumothorax classically occurs in:",
  "o": [
   "Tall, thin young people with apical subpleural blebs",
   "Elderly patients with COPD bullae",
   "Patients with tension physiology and shock",
   "Asbestos workers with plaques",
   "Patients with thoracic duct injury"
  ],
  "a": 0,
  "e": "Primary spontaneous pneumothorax follows rupture of apical blebs in tall thin youth; COPD bullae cause secondary pneumothorax.",
  "w": "Primary spontaneous pneumothorax follows rupture of apical blebs in tall thin youth; COPD bullae cause secondary pneumothorax."
 },
 {
  "q": "A pleural rind encasing the lung, recurrent effusion, asbestos exposure and calretinin positivity indicate:",
  "o": [
   "Malignant mesothelioma",
   "Solitary fibrous tumor",
   "Adenocarcinoma, lepidic type",
   "Empyema",
   "Carcinoid tumor"
  ],
  "a": 0,
  "e": "Mesothelioma follows asbestos exposure after long latency, grows as a pleural rind, and stains for mesothelial markers such as calretinin.",
  "w": "Mesothelioma follows asbestos exposure after long latency, grows as a pleural rind, and stains for mesothelial markers such as calretinin."
 },
 {
  "q": "Hypoglycemia from IGF-2 secretion by a large circumscribed pleural mass is:",
  "o": [
   "Doege-Potter syndrome of solitary fibrous tumor",
   "Carcinoid syndrome",
   "SIADH from small cell carcinoma",
   "PTHrP hypercalcemia from squamous carcinoma",
   "SVC syndrome"
  ],
  "a": 0,
  "e": "Solitary fibrous tumors can secrete IGF-2 causing Doege-Potter hypoglycemia; they are single circumscribed masses, not asbestos-related rinds.",
  "w": "Solitary fibrous tumors can secrete IGF-2 causing Doege-Potter hypoglycemia; they are single circumscribed masses, not asbestos-related rinds."
 }
];
const V=[
 {t:"Hoarseness and a central mass",s:"A 66-year-old heavy smoker has cough, blood-streaked sputum, weight loss and new hoarseness. Imaging shows a central left lung mass with a thick-walled cavity and bulky hilar nodes. Calcium is 12.4 mg/dL with suppressed PTH. Biopsy shows keratin pearls and intercellular bridges.",q:"Most likely diagnosis and mechanism of hypercalcemia?",o:["Squamous cell carcinoma secreting PTHrP","Adenocarcinoma with EGFR mutation","Small cell carcinoma secreting ADH","Carcinoid tumor secreting serotonin","Mesothelioma invading the pleura"],a:0,w:["Central cavitary keratinizing tumor in a smoker with PTHrP hypercalcemia and recurrent laryngeal invasion is squamous cell carcinoma.","Adenocarcinoma is usually peripheral, in never-smokers, with targetable drivers, not keratin pearls.","Small cell carcinoma is neuroendocrine with SIADH, Cushing and Lambert-Eaton, not keratinization.","Carcinoid occurs in younger non-smokers and flushing needs liver metastases.","Mesothelioma is a pleural rind after asbestos, not a central cavitary bronchial mass."]},
 {t:"Weakness, low sodium, bulky nodes",s:"A 61-year-old heavy smoker presents with proximal leg weakness that improves as he keeps walking, confusion, sodium 118 mmol/L with concentrated urine, and a central lung mass with bulky mediastinal nodes. Biopsy shows small cells with nuclear molding staining for chromogranin and synaptophysin.",q:"Most likely diagnosis?",o:["Small cell carcinoma with SIADH and Lambert-Eaton syndrome","Squamous carcinoma with PTHrP hypercalcemia","Adenocarcinoma with lepidic growth","Typical carcinoid tumor","Large cell carcinoma by exclusion"],a:0,w:["Neuroendocrine markers, SIADH hyponatremia and Lambert-Eaton weakness improving with activity define small cell carcinoma.","Squamous carcinoma raises calcium via PTHrP and shows keratin pearls.","Lepidic adenocarcinoma is peripheral and indolent, without these secretions.","Carcinoid is slow-growing in younger non-smokers, not bulky and secretory like this.","Large cell carcinoma lacks neuroendocrine markers and this paraneoplastic cluster."]},
 {t:"Sudden breathlessness with shock",s:"A 74-year-old man with severe COPD on a ventilator suddenly becomes hypotensive and hypoxic. Breath sounds are absent on the right, neck veins are distended, and the trachea is deviated to the left. The right chest is hyperresonant.",q:"Immediate action?",o:["Immediate needle or finger decompression of the right chest, then tube drainage","CT chest before any intervention","Diuretics for heart failure","Bronchoscopy to clear a mucus plug","Pleural fluid Light criteria"],a:0,w:["Tension pneumothorax strangles venous return; decompress immediately on clinical grounds, before imaging, then place a chest tube.","Imaging delays life-saving decompression in tension pneumothorax.","This is obstructive shock from pressure, not fluid overload.","A mucus plug does not cause tracheal deviation with distended neck veins and shock.","Light criteria classify effusions; this is air under tension."]},
 {t:"Recurrent effusion in a shipyard worker",s:"A 72-year-old retired shipyard insulation worker has progressive breathlessness, chest pain and recurrent right pleural effusion. Imaging shows circumferential pleural thickening encasing the lung and calcified pleural plaques. Biopsy of pleural tissue stains positive for calretinin.",q:"Most likely diagnosis?",o:["Malignant mesothelioma from asbestos exposure","Solitary fibrous tumor","Metastatic adenocarcinoma with lepidic growth","Empyema complicating pneumonia","Chylothorax from thoracic duct leak"],a:0,w:["Asbestos exposure, plaques, pleural rind, recurrent effusion and calretinin positivity define malignant mesothelioma.","Solitary fibrous tumor is a single circumscribed mass, not a diffuse rind, and is not asbestos-related.","Lepidic adenocarcinoma grows along alveolar walls in lung parenchyma, not as a pleural rind.","Empyema is pus with fever and low pleural pH, not a calretinin-positive rind.","Chylothorax is milky triglyceride-rich fluid from duct injury."]}];
ANIM.lesson({slug:"lung-tumors-and-pleura",audio:1,les:["p-lungca","p-pleura"],title:"9.5 Lung tumors and pleural disease",crumb:"Pathology · Respiratory",
 lede:"Lung cancer from exposure to secretion — smoking, radon and asbestos; peripheral adenocarcinoma with EGFR, ALK and KRAS drivers and lepidic growth; central cavitary squamous carcinoma with keratin pearls and PTHrP hypercalcemia; neuroendocrine small cell carcinoma with SIADH, Cushing and Lambert-Eaton; large cell and carcinoid — then Pancoast, SVC and nerve invasion, spread and metastases to lung, paraneoplastic syndromes, and the pleura: Light criteria, empyema, hemothorax, chylothorax, pneumothorax, mesothelioma and solitary fibrous tumor.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Epidemiology</td><td>Smoking dominant (pack-years); radon from soil/rock in basements, leading cause in never-smokers, multiplies smoking risk; asbestos causes plaques, asbestosis, mesothelioma and bronchogenic carcinoma; also arsenic, chromium, nickel, diesel, air pollution</td></tr>
<tr><td>Adenocarcinoma</td><td>Commonest overall and in never-smokers/women; peripheral; glands and mucin; EGFR, ALK, ROS1 targetable drivers (never-smokers), KRAS commoner in smokers; lepidic growth along intact alveolar walls</td></tr>
<tr><td>Squamous cell</td><td>Strongly smoking-linked; central bronchial mass, obstruction, cavitation from necrosis; keratin pearls and intercellular bridges; PTHrP secretion → hypercalcemia with suppressed PTH</td></tr>
<tr><td>Small cell</td><td>High-grade neuroendocrine, heavy smokers, central with bulky nodes, early metastases; small cells, nuclear molding; chromogranin/synaptophysin positive; chemo-sensitive but relapses; SIADH, ectopic ACTH Cushing, Lambert-Eaton</td></tr>
<tr><td>Large cell / carcinoid</td><td>Large cell: poorly differentiated by exclusion, no glands or keratin, large pleomorphic peripheral mass. Carcinoid: younger, not smoking-linked, central wheeze/hemoptysis or peripheral nodule, slow, neuroendocrine markers; carcinoid syndrome rare without liver metastases</td></tr>
<tr><td>Local invasion</td><td>Pancoast apical tumor: shoulder/arm pain, rib destruction, Horner syndrome. SVC syndrome: face/neck/arm swelling, distended veins, worse lying flat. Recurrent laryngeal invasion: hoarseness (left); phrenic: raised hemidiaphragm</td></tr>
<tr><td>Spread</td><td>Lymphatics to hilar/mediastinal nodes; blood to brain, bone, liver, adrenal, opposite lung; malignant pleural effusion, pericardial tamponade. Metastases TO lung (breast, colon, kidney, melanoma, sarcoma): multiple bilateral cannonball nodules</td></tr>
<tr><td>Paraneoplastic</td><td>Hypercalcemia/PTHrP—squamous; SIADH and Cushing/ACTH and Lambert-Eaton—small cell; hypertrophic pulmonary osteoarthropathy/clubbing—adenocarcinoma; carcinoid syndrome—serotonin with liver metastases; Doege-Potter IGF-2 hypoglycemia—solitary fibrous tumor</td></tr>
<tr><td>Effusion</td><td>Transudate: heart failure, cirrhosis, nephrotic, low albumin, often bilateral. Exudate: pneumonia, TB, malignancy, embolism, autoimmune. Light criteria, any one = exudate: protein ratio &gt;0.5, LDH ratio &gt;0.6, pleural LDH &gt;2/3 serum ULN</td></tr>
<tr><td>Named fluids</td><td>Empyema: pus post-pneumonia, low pH/glucose, drain + antibiotics. Hemothorax: pleural hematocrit &gt;half blood. Chylothorax: milky, triglyceride- and lymphocyte-rich, thoracic duct leak (surgery, trauma, lymphoma)</td></tr>
<tr><td>Pneumothorax</td><td>Primary spontaneous: tall thin young, apical blebs. Secondary: COPD/emphysema and other lung disease, poor reserve. Tension: one-way valve, mediastinal shift, strangled venous return, shock — decompress immediately before imaging</td></tr>
<tr><td>Pleural tumors</td><td>Mesothelioma: asbestos, 20–40 year latency, pleural rind, recurrent effusion, calretinin positive, poor prognosis; plaques are benign exposure footprints. Solitary fibrous tumor: single circumscribed/pedunculated mass, not asbestos-related, usually benign, STAT6, IGF-2 hypoglycemia</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Site plus secretion names the tumor:</b> peripheral + EGFR = adenocarcinoma; central + cavity + calcium = squamous; central + SIADH/Cushing/Lambert-Eaton = small cell.</div>
<div class="pearl"><b>Read the anatomy:</b> apex gives Pancoast pain and Horner, mediastinum gives SVC syndrome and hoarseness, and many bilateral nodules mean metastases into lung, not many primaries.</div>
<div class="pearl"><b>Pleural pattern first:</b> Light criteria split fluid, pus/blood/chyle have names and actions, tension pneumothorax is decompressed before imaging, asbestos rind is mesothelioma, one circumscribed mass is solitary fibrous tumor.</div></div>`,quiz:Q,cases:V});
