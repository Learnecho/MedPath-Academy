/* Animated lesson: Cardiomyopathies, myocarditis and pericardial disease (MedPath Pathology, blood vessels and heart). Original content. */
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
const HEART=(x,y,s=1,c='#d1344b',w=14)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 78 C-78 28 -88 -28 -48 -52 C-22 -68 0 -52 0 -34 C0 -52 22 -68 48 -52 C88 -28 78 28 0 78Z" fill="${c}" opacity=".18" stroke="${c}" stroke-width="${w}"/></g>`;

SC.push({title:'Heart failure: left versus right',steps:[
 "Heart failure means the heart cannot meet the body needs at normal filling pressures. It is a syndrome, not one disease: ischemic injury, hypertension, valve disease and cardiomyopathies all converge here. Forward failure gives fatigue and poor perfusion; backward failure gives congestion upstream of the failing chamber.",
 "Left-sided failure backs blood into the lungs. Expect exertional dyspnea, orthopnea, paroxysmal nocturnal dyspnea, crackles, and pink frothy sputum when alveoli flood. Chronic pulmonary congestion leaves hemosiderin-laden macrophages, the heart failure cells, and can eventually strain the right ventricle too.",
 "Right-sided failure backs blood into the systemic veins: raised jugular venous pressure, dependent pitting edema, hepatomegaly with a nutmeg liver from centrilobular congestion, ascites and pleural effusions. The commonest cause of right failure is left failure, so many patients eventually show both sides congested."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Heart failure: congestion tells you the side','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,1.15)}${T(205,330,'forward failure: fatigue, poor perfusion','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'left: orthopnea, crackles, pink froth','#fde8eb','#b3243a',13)}${PILL(565,205,'lungs congested; heart failure cells','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'right: JVP up, edema, nutmeg liver','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'left floods lungs; right floods the body')}</g>
</svg>`});

SC.push({title:'Systolic versus diastolic, BNP and congestion',steps:[
 "Systolic failure is a squeeze problem: the ventricle dilates, ejection fraction falls, and stroke volume drops, as after a large myocardial infarction or in dilated cardiomyopathy. Diastolic failure is a filling problem: a stiff, often hypertrophied ventricle relaxes poorly, so pressures rise despite a preserved ejection fraction.",
 "Congestion signs follow pressure, not ejection fraction. Raised jugular pressure, a third heart sound in a dilated volume-overloaded ventricle, a fourth sound when the atrium kicks into a stiff ventricle, edema, weight gain and effusions all say filling pressures are high.",
 "Stretch of ventricular myocytes releases B-type natriuretic peptide, B N P, and its inactive partner N T-pro B N P. Both rise in heart failure and help separate cardiac dyspnea from lung disease, though obesity lowers levels and kidney failure or atrial fibrillation can raise them."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Weak squeeze or stiff filling — both congest','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Systolic failure',['dilated ventricle','ejection fraction low','poor squeeze','S3 gallop, volume overload'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Diastolic failure',['stiff, hypertrophied wall','ejection fraction kept','poor relaxation, filling','S4: atrial kick'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','BNP / NT-proBNP',['released by stretch','supports cardiac dyspnea','low in obesity','high in renal failure, AF'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'congestion follows pressure, not ejection fraction')}</g>
</svg>`});

SC.push({title:'Dilated cardiomyopathy: the stretched pump',steps:[
 "Dilated cardiomyopathy is the commonest cardiomyopathy: all chambers, especially the left ventricle, enlarge with eccentric hypertrophy, meaning sarcomeres added in series, thin relative walls, and a globular heart that squeezes poorly. Mural thrombus, mitral regurgitation from annular dilation, arrhythmia and emboli follow.",
 "Causes are many. Alcohol is the classic toxic cause, also anthracycline chemotherapy such as doxorubicin, cocaine and chronic tachycardia. Viral myocarditis can burn out into dilation, peripartum cardiomyopathy strikes late in pregnancy or months after delivery, and genetic forms often involve cytoskeletal proteins such as titin.",
 "Metabolic and infiltrative causes matter: hemochromatosis deposits iron, hypothyroidism and thiamine deficiency weaken the pump, and sarcoid or amyloid usually restrict but can dilate late. A young patient with a big weak heart needs a cause hunt, because several causes are reversible if caught early."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Dilated: big, globular, weak — eccentric growth','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,1.35,'#d1344b',7)}${T(205,340,'thin relative walls, low ejection fraction','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'alcohol, doxorubicin, viral, peripartum','#fde8eb','#b3243a',13)}${PILL(565,205,'genetic: titin and cytoskeleton','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'iron overload, thyroid, thiamine: reversible','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'big weak heart: hunt the reversible cause')}</g>
</svg>`});

SC.push({title:'Hypertrophic cardiomyopathy: thick and obstructing',steps:[
 "Hypertrophic cardiomyopathy is a sarcomere disease, autosomal dominant, most often from mutations in M Y H seven, the beta-myosin heavy chain, or M Y B P C three, myosin-binding protein C. Myocytes hypertrophy and disarray, interstitial fibrosis increases, and the wall thickens without a pressure load to explain it.",
 "The signature is asymmetric septal hypertrophy: the interventricular septum bulges into the outflow tract, the mitral leaflet is drawn toward it during systole, and a dynamic obstruction appears. The murmur grows louder on standing or Valsalva, when less filling worsens the gradient, opposite to fixed aortic stenosis.",
 "This is the classic cause of sudden death in a young athlete: disarrayed, fibrotic muscle is electrically unstable, and exertion can trigger ventricular arrhythmia. Syncope, chest pain and dyspnea warn beforehand. Family screening matters, because inheritance is dominant and expression varies widely."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hypertrophic: sarcomere genes, asymmetric septum','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,.95,'#7a3d8f',30)}${T(205,330,'thick wall, small cavity, myocyte disarray','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'MYH7 and MYBPC3: autosomal dominant','#f3e8f7','#7a3d8f',13)}${PILL(565,205,'dynamic obstruction: louder standing','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'sudden death in a young athlete','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'Valsalva louder = dynamic, not fixed, obstruction')}</g>
</svg>`});

SC.push({title:'Restrictive cardiomyopathy: stiff walls',steps:[
 "Restrictive cardiomyopathy is the filling disease: ventricles are normal or small, walls are stiff and noncompliant, atria dilate, and ejection fraction is often preserved until late. Diastolic pressures equalize, the neck veins stay up, and congestion dominates while the pump still squeezes.",
 "Amyloidosis is the prototype: misfolded protein deposits between myocytes, thickening walls that look hypertrophic on imaging but generate low voltage on the E C G, a mismatch that is a board favorite. A L amyloid comes from light chains, A T T R amyloid from transthyretin, inherited or wild-type in older men.",
 "Other stiffeners include sarcoid granulomas, which also cause heart block and ventricular arrhythmia, hemochromatosis iron deposition, radiation fibrosis, and endomyocardial fibrosis with eosinophils in Löffler endocarditis. Thick wall plus low voltage means infiltrate, not true hypertrophy, until proven otherwise."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Restrictive: stiff walls, atria dilate, squeeze kept','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Amyloidosis',['AL: light chains','ATTR: transthyretin','thick wall on imaging','low ECG voltage'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Sarcoid / iron',['granulomas: heart block','ventricular arrhythmia','hemochromatosis iron','can also dilate late'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Fibrosis',['radiation fibrosis','Löffler: eosinophils','endomyocardial fibrosis','biatrial enlargement'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'thick wall + low voltage = amyloid infiltrate')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Pink froth, orthopnea, crackles: which side?','Left-sided heart failure',"Checkpoint one. Pause and answer. First: orthopnea, crackles and pink frothy sputum. Which side is failing? The answer: the left side, backing blood into the lungs, while right failure gives raised jugular pressure, edema and a nutmeg liver."],
 ['Murmur louder on standing in a young athlete?','Hypertrophic cardiomyopathy, dynamic obstruction',"Second: a young athlete with asymmetric septal hypertrophy whose murmur gets louder on standing and Valsalva. Diagnosis? The answer: hypertrophic cardiomyopathy from sarcomere mutations such as M Y H seven, with dynamic outflow obstruction and sudden death risk."],
 ['Thick ventricular wall but low ECG voltage?','Cardiac amyloidosis, restrictive',"Third: imaging shows thick walls, yet the E C G voltage is low, with stiff filling and dilated atria. What infiltrate? The answer: amyloidosis, A L from light chains or A T T R from transthyretin, causing restrictive cardiomyopathy."]]));

SC.push({title:'Myocarditis: viral and lymphocytic',steps:[
 "Myocarditis is inflammation of heart muscle, and viruses lead the list: Coxsackie B virus is the classic board answer, with adenovirus, parvovirus B nineteen, human herpesvirus six and influenza also implicated. A viral prodrome, then chest pain, dyspnea, palpitations, raised troponin and a new weak ventricle is the story.",
 "The usual histology is lymphocytic myocarditis: lymphocytes and macrophages infiltrate between myocytes with myocyte necrosis not explained by ischemia. Injury is part direct viral damage, part immune attack, which is why inflammation can continue after the virus clears and why the heart can dilate over time.",
 "Most cases recover, some smolder into dilated cardiomyopathy, and a minority present catastrophically with cardiogenic shock or malignant arrhythmia, a cause of sudden death in young adults. When coronary arteries are clean but troponin and dysfunction are real, think myocarditis and look with cardiac magnetic resonance imaging."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Myocarditis: viral prodrome, then a weak heart','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,1.1,'#e07a2a',13)}${T(205,330,'chest pain, troponin up, clean coronaries','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'Coxsackie B classic; parvovirus B19','#fff0e0','#8a4a00',13)}${PILL(565,205,'lymphocytes + myocyte necrosis','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'recover, dilate, or shock and arrhythmia','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'clean arteries + troponin + weak heart: myocarditis')}</g>
</svg>`});

SC.push({title:'Giant cell, eosinophilic and Chagas myocarditis',steps:[
 "Giant cell myocarditis is the fulminant autoimmune form: multinucleated giant cells with lymphocytes and eosinophils destroy myocytes, often with other autoimmune disease. It presents with rapid heart failure, ventricular arrhythmia and heart block, carries a grim prognosis, and needs biopsy and immunosuppression rather than watchful waiting.",
 "Eosinophilic, or hypersensitivity, myocarditis follows drugs such as clozapine or some antibiotics, also parasitic infection and hypereosinophilic syndromes. Eosinophils degranulate toxic proteins onto myocytes and endocardium, producing necrosis, mural thrombus and later endomyocardial fibrosis, the Löffler picture, with restrictive physiology.",
 "Chagas disease, from Trypanosoma cruzi transmitted by triatomine bugs in Latin America, causes acute myocarditis and then a chronic dilated cardiomyopathy years later: apical aneurysm, right bundle branch block with left anterior fascicular block, heart block and sudden death. Geography plus that E C G pattern names it."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three myocarditides not to miss','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Giant cell',['fulminant, autoimmune','giant cells on biopsy','arrhythmia, heart block','immunosuppression needed'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Eosinophilic',['drug hypersensitivity','clozapine classic','eosinophil toxins injure','Löffler fibrosis later'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Chagas disease',['Trypanosoma cruzi','apical aneurysm','RBBB + left fascicular block','chronic dilation, block'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'cell type and geography name the myocarditis')}</g>
</svg>`});

SC.push({title:'Pericarditis: fibrin, rub and ECG',steps:[
 "Acute pericarditis inflames the sac around the heart. Causes mirror myocarditis: viruses most often, also bacterial infection, tuberculosis, uremia, post-myocardial-infarction inflammation including Dressler syndrome weeks later, autoimmune disease, radiation and malignancy. The inflamed layers exude fibrin, giving a shaggy bread-and-butter surface.",
 "Pain is sharp and pleuritic, worse lying flat and better sitting up and leaning forward, the opposite of ischemic pain behavior. Inflamed layers grating together produce a pericardial friction rub, a scratchy sound with up to three components, best heard at the left sternal edge with the patient leaning forward.",
 "The E C G is diffuse rather than territorial: widespread concave S T elevation with P R depression in most leads, and reciprocal change only in a V R. That pattern separates pericarditis from a single-territory infarction. Fibrinous exudate, positional pain, rub and diffuse S T elevation travel together."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pericarditis: fibrin, friction rub, diffuse ST rise','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,1.05,'#b3243a',20)}${T(205,330,'shaggy fibrin: bread-and-butter heart','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'pain worse flat, better leaning forward','#fde8eb','#b3243a',13)}${PILL(565,205,'scratchy friction rub, three components','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'diffuse concave ST up, PR depression','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'diffuse, not territorial: that is pericarditis')}</g>
</svg>`});

SC.push({title:'Effusion and tamponade: pressure in the sac',steps:[
 "Pericardial effusion is fluid in the sac: transudate in heart failure, exudate in infection or malignancy, blood after trauma, rupture or aortic dissection, and chylous or myxedema fluid rarely. Speed matters more than volume: slow fluid stretches the sac, fast fluid strangles the heart.",
 "Cardiac tamponade is compression physiology: rising intrapericardial pressure limits diastolic filling, stroke volume falls, and chambers collapse in diastole. Beck triad is hypotension, distended neck veins and muffled heart sounds. Electrical alternans, beat-to-beat Q R S amplitude change, reflects the heart swinging in fluid.",
 "Pulsus paradoxus is an exaggerated inspiratory fall in systolic pressure, more than ten millimeters of mercury: inspiration boosts right-sided filling, the septum bows left, and left output drops inside the fixed sac. Tamponade is obstructive shock, relieved by draining the fluid, not by fluids and pressors alone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Tamponade: the sac squeezes, filling fails','t-h2','data-s="0"')}
<g data-s="0"><circle cx="205" cy="200" r="105" fill="#bcd6f5" opacity=".8"/>${HEART(205,200,.82,'#1f4a8a',12)}${T(205,340,'fluid: speed matters more than volume','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'Beck triad: low BP, JVP up, muffled','#e3ecf9','#1f4a8a',13)}${PILL(565,205,'electrical alternans: swinging heart','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'pulsus paradoxus: inspiratory BP fall','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'tamponade is obstructive shock: drain it')}</g>
</svg>`});

SC.push({title:'Constrictive pericarditis: the rigid shell',steps:[
 "Chronic pericarditis can heal by fibrosis and calcification, welding the sac into a rigid shell: constrictive pericarditis. Tuberculosis was the classic cause and remains important worldwide; today cardiac surgery, radiation, prior viral or idiopathic pericarditis and connective tissue disease are frequent antecedents.",
 "The shell caps diastolic filling abruptly: early filling is rapid, then stops dead, producing a pericardial knock, a sharp early diastolic sound, and a dip-and-plateau, or square-root, pressure tracing. Chambers equalize in diastole, atria enlarge, and systemic congestion dominates with edema, ascites and hepatomegaly.",
 "Kussmaul sign, jugular pressure rising instead of falling with inspiration, fits a right heart that cannot accept the inspiratory surge. Calcification on imaging supports the diagnosis, and separating constriction from restrictive cardiomyopathy matters, because stripping the pericardium can cure constriction."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Constrictive: calcified shell, filling stops dead','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,1.0,'#5a6b7d',26)}${T(205,330,'fibrosis and calcification of the sac','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'pericardial knock; dip-and-plateau','#eef2f6','#33475c',13)}${PILL(565,205,'edema, ascites, hepatomegaly','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'Kussmaul sign: JVP rises on inspiration','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'constriction can be cured by stripping the shell')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Diffuse ST elevation with PR depression?','Acute pericarditis',"Checkpoint two. Pause and answer. First: sharp pain worse lying flat, a friction rub, and diffuse concave S T elevation with P R depression. Diagnosis? The answer: acute fibrinous pericarditis, diffuse rather than territorial on the E C G."],
 ['Hypotension, raised JVP, muffled sounds?','Cardiac tamponade, Beck triad',"Second: hypotension, distended neck veins and muffled heart sounds, with pulsus paradoxus. What physiology? The answer: cardiac tamponade, Beck triad, obstructive shock from fluid compressing the heart, relieved by drainage."],
 ['JVP rises on inspiration, pericardial knock?','Constrictive pericarditis, Kussmaul sign',"Third: jugular pressure rises on inspiration, there is a pericardial knock and a calcified pericardium. Diagnosis? The answer: constrictive pericarditis with Kussmaul sign, a rigid shell capping diastolic filling."]]));

SC.push({title:'Cardiac myxoma: the great mimicker',steps:[
 "Primary cardiac tumors are rare, and the commonest benign one in adults is the myxoma, usually in the left atrium attached by a stalk to the interatrial septum near the fossa ovalis. It is gelatinous, with stellate myxoma cells in a myxoid matrix, and pieces can embolize.",
 "A mobile left atrial myxoma can prolapse through the mitral valve in diastole, causing a tumor plop, positional dyspnea and syncope that mimic mitral stenosis, but symptoms change with posture and the murmur varies. Fever, weight loss and raised inflammatory markers add a systemic, cytokine-driven picture.",
 "Sporadic myxomas are solitary; familial cases, in Carney complex with spotty pigmentation and endocrine tumors, are multiple and recur. The lesson is brief but tested: left atrial mass on a stalk, positional obstruction, emboli and constitutional symptoms equal myxoma until proven otherwise."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Myxoma: left atrial stalk, positional obstruction','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,200,1.05,'#2a9d8f',13)}<circle cx="185" cy="155" r="34" fill="#2a9d8f" opacity=".75"/>${T(205,330,'gelatinous mass on septal stalk','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'tumor plop; mimics mitral stenosis','#e2f4f1','#14665c',13)}${PILL(565,205,'positional syncope, emboli, fever','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'Carney complex: familial, multiple','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'left atrial stalk mass: myxoma first')}</g>
</svg>`});

SC.push({title:'Three cardiomyopathies side by side',steps:[
 "Put the three shapes together. Dilated: big cavity, thin relative wall, weak squeeze, low ejection fraction, eccentric hypertrophy. Hypertrophic: small cavity, very thick wall, hyperdynamic squeeze, dynamic obstruction, myocyte disarray. Restrictive: normal cavity, stiff wall, preserved squeeze, dilated atria, infiltrate or fibrosis.",
 "Ejection fraction alone misleads: it is low in dilation, high in hypertrophic disease, and often normal in restriction, yet all three congest because filling pressures rise. Ask three questions instead: how big is the cavity, how thick and stiff is the wall, and what is deposited or mutated?",
 "Causes cross categories, which is the trap. Hemochromatosis and sarcoid can restrict or dilate; amyloid thickens like hypertrophy but lowers voltage; viral myocarditis dilates; alcohol dilates while sarcomere mutations thicken. Shape plus tissue diagnosis, not shape alone, finishes the answer."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cavity, wall, squeeze: separate the three','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Dilated',['big cavity, thin wall','weak squeeze, EF low','eccentric hypertrophy','alcohol, viral, peripartum'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#f3e8f7','#7a3d8f','Hypertrophic',['small cavity, thick wall','hyperdynamic, obstruction','myocyte disarray','MYH7, MYBPC3 sarcomere'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Restrictive',['normal cavity, stiff wall','squeeze kept, atria big','amyloid, sarcoid, iron','radiation, Löffler fibrosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'all three congest; tissue names the cause')}</g>
</svg>`});

SC.push({title:'Pericardium versus myocardium: final distinctions',steps:[
 "Pericardial and myocardial disease imitate each other, so use the discriminators. Pericarditis pain is positional with a rub and diffuse E C G change; myocarditis gives troponin, arrhythmia and a weak ventricle; myopericarditis does both. Tamponade muffles sounds and drops pressure with inspiration; constriction knocks and raises neck veins with inspiration.",
 "Two inspiratory signs, opposite meanings, are heavily tested. Pulsus paradoxus, systolic pressure falling more than ten millimeters on inspiration, belongs to tamponade. Kussmaul sign, jugular pressure rising on inspiration, belongs to constriction and other stiff right-heart states. Keep pressure fall and venous rise in separate boxes.",
 "Finally, remember the sudden-death and shock shortcuts: hypertrophic cardiomyopathy in the athlete, myocarditis or Chagas in the young with arrhythmia, giant cell disease when failure is fulminant, and tamponade when shock comes with distended neck veins. Each shortcut points to a different tissue and a different rescue."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two inspiratory signs, opposite meanings','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,140,'pericarditis: positional pain, rub, diffuse ECG','#fde8eb','#b3243a',13)}${PILL(400,205,'myocarditis: troponin, arrhythmia, weak ventricle','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(400,275,'tamponade: pulsus paradoxus, BP falls in','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(400,335,'constriction: Kussmaul, JVP rises in','#e2f4f1','#14665c',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,388,580,'pressure fall versus venous rise: do not swap them')}</g>
</svg>`});

SC.push({title:'Summary: muscle, inflammation and sac',steps:[
 "Line it up. Heart failure congests backward and starves forward: left failure floods lungs, right failure swells neck veins, liver and legs, systolic failure cannot squeeze, diastolic failure cannot fill, and B N P reports ventricular stretch. Shape then sorts the cardiomyopathies: dilated, hypertrophic and restrictive.",
 "Muscle inflammation has signatures: Coxsackie B lymphocytic myocarditis, fulminant giant cell disease, eosinophilic drug injury with Löffler fibrosis, and Chagas dilation with apical aneurysm and conduction block. Alcohol, peripartum change, iron and sarcomere mutations complete the muscle map.",
 "The sac finishes the story: fibrinous pericarditis with rub and diffuse S T elevation, effusion progressing to tamponade with Beck triad and pulsus paradoxus, constriction with calcification, knock and Kussmaul sign, and a left atrial myxoma on a stalk mimicking mitral stenosis."],
html:()=>TABLE('Cardiomyopathy, myocarditis, pericardium at a glance',['Lesion','Mechanism','Signature'],[
 ['Heart failure','squeeze or filling failure','lungs versus body; BNP up',0],
 ['Dilated','eccentric, weak squeeze','alcohol, viral, peripartum, iron',0],
 ['Hypertrophic','sarcomere MYH7, MYBPC3','asymmetric septum, athlete death',1],
 ['Restrictive','amyloid, sarcoid, fibrosis','thick wall, low voltage',1],
 ['Myocarditis','Coxsackie; giant cell; Chagas','troponin, arrhythmia, block',2],
 ['Pericardium','fibrin, fluid, calcified shell','rub; Beck triad; Kussmaul',2]],
 'shape, cell type and sac physiology name it')});

const Q=[
 {q:"Orthopnea, crackles and pink frothy sputum indicate:",o:["Left-sided heart failure with pulmonary congestion","Right-sided failure with nutmeg liver","Cardiac tamponade","Constrictive pericarditis"],a:0,e:"Left failure backs blood into the lungs, causing orthopnea, paroxysmal nocturnal dyspnea, crackles and pink frothy sputum; right failure gives raised JVP, edema and hepatomegaly.",w:"Left failure backs blood into the lungs, causing orthopnea, paroxysmal nocturnal dyspnea, crackles and pink frothy sputum; right failure gives raised JVP, edema and hepatomegaly."},
 {q:"BNP and NT-proBNP rise in heart failure because they are released by:",o:["Stretched ventricular myocytes","Congested hepatocytes","Inflamed pericardium","Atrial myxoma cells"],a:0,e:"Ventricular stretch releases BNP and NT-proBNP, helping separate cardiac from pulmonary dyspnea; obesity lowers levels, renal failure and atrial fibrillation raise them.",w:"Ventricular stretch releases BNP and NT-proBNP, helping separate cardiac from pulmonary dyspnea; obesity lowers levels, renal failure and atrial fibrillation raise them."},
 {q:"Dilated cardiomyopathy is characterized by:",o:["Eccentric hypertrophy, globular chambers, low ejection fraction","Asymmetric septal hypertrophy with dynamic obstruction","Stiff walls with low ECG voltage","Calcified pericardial shell"],a:0,e:"Dilated cardiomyopathy enlarges chambers with sarcomeres in series, thin relative walls and weak squeeze; causes include alcohol, viral myocarditis, peripartum change and iron overload.",w:"Dilated cardiomyopathy enlarges chambers with sarcomeres in series, thin relative walls and weak squeeze; causes include alcohol, viral myocarditis, peripartum change and iron overload."},
 {q:"Hypertrophic cardiomyopathy most often results from mutations in:",o:["MYH7 or MYBPC3 sarcomere genes","VEGFR3","ENG or ACVRL1","GNAQ"],a:0,e:"Autosomal dominant sarcomere mutations, chiefly MYH7 beta-myosin heavy chain and MYBPC3, cause myocyte hypertrophy and disarray, asymmetric septal thickening and sudden death in athletes.",w:"Autosomal dominant sarcomere mutations, chiefly MYH7 beta-myosin heavy chain and MYBPC3, cause myocyte hypertrophy and disarray, asymmetric septal thickening and sudden death in athletes."},
 {q:"A murmur that becomes louder on standing and Valsalva suggests:",o:["Dynamic outflow obstruction of hypertrophic cardiomyopathy","Fixed aortic stenosis","Mitral stenosis","Pericardial friction rub"],a:0,e:"Reduced filling on standing or Valsalva worsens the dynamic gradient in hypertrophic cardiomyopathy, so the murmur intensifies, opposite to fixed aortic stenosis.",w:"Reduced filling on standing or Valsalva worsens the dynamic gradient in hypertrophic cardiomyopathy, so the murmur intensifies, opposite to fixed aortic stenosis."},
 {q:"Thick ventricular walls on imaging with low ECG voltage most suggests:",o:["Cardiac amyloidosis causing restrictive physiology","Hypertrophic cardiomyopathy","Dilated cardiomyopathy","Athlete heart"],a:0,e:"Amyloid deposits thicken walls without true myocyte hypertrophy, so voltage falls; AL is from light chains and ATTR from transthyretin.",w:"Amyloid deposits thicken walls without true myocyte hypertrophy, so voltage falls; AL is from light chains and ATTR from transthyretin."},
 {q:"The classic viral cause of lymphocytic myocarditis is:",o:["Coxsackie B virus","HHV-8","Bartonella henselae","Trypanosoma cruzi"],a:0,e:"Coxsackie B is the classic myocarditis virus; biopsy shows lymphocytic infiltrate with myocyte necrosis, and disease can recover, dilate or cause shock and arrhythmia.",w:"Coxsackie B is the classic myocarditis virus; biopsy shows lymphocytic infiltrate with myocyte necrosis, and disease can recover, dilate or cause shock and arrhythmia."},
 {q:"Apical aneurysm with right bundle branch block and left anterior fascicular block suggests:",o:["Chronic Chagas cardiomyopathy","Giant cell myocarditis","Eosinophilic myocarditis from clozapine","Peripartum cardiomyopathy"],a:0,e:"Trypanosoma cruzi Chagas disease causes chronic dilated cardiomyopathy with apical aneurysm, conduction block including RBBB with left anterior fascicular block, and sudden death.",w:"Trypanosoma cruzi Chagas disease causes chronic dilated cardiomyopathy with apical aneurysm, conduction block including RBBB with left anterior fascicular block, and sudden death."},
 {q:"Beck triad of hypotension, distended neck veins and muffled heart sounds indicates:",o:["Cardiac tamponade","Constrictive pericarditis","Acute pericarditis","Hypertrophic cardiomyopathy"],a:0,e:"Tamponade compresses the heart, limiting diastolic filling; Beck triad plus pulsus paradoxus and electrical alternans point to drainage of the effusion.",w:"Tamponade compresses the heart, limiting diastolic filling; Beck triad plus pulsus paradoxus and electrical alternans point to drainage of the effusion."},
 {q:"Kussmaul sign, pericardial knock and pericardial calcification indicate:",o:["Constrictive pericarditis","Cardiac tamponade","Fibrinous pericarditis","Left atrial myxoma"],a:0,e:"A fibrotic, calcified pericardial shell caps diastolic filling, causing Kussmaul sign, pericardial knock, dip-and-plateau pressures and systemic congestion; pericardial stripping can cure it.",w:"A fibrotic, calcified pericardial shell caps diastolic filling, causing Kussmaul sign, pericardial knock, dip-and-plateau pressures and systemic congestion; pericardial stripping can cure it."}];
const V=[
 {t:"Athlete who collapsed",s:"A 19-year-old sprinter collapses during a race. Echocardiography in his brother shows asymmetric septal hypertrophy with a small left ventricular cavity, and his systolic murmur had been noted to grow louder on standing. Family history includes a sudden death at age 24.",q:"Most likely underlying disease?",o:["Hypertrophic cardiomyopathy from a sarcomere mutation","Dilated cardiomyopathy from alcohol","Cardiac amyloidosis","Constrictive pericarditis","Left atrial myxoma"],a:0,w:["Asymmetric septal hypertrophy, dynamic obstruction louder on standing, dominant family history and sudden death in a young athlete define hypertrophic cardiomyopathy, usually MYH7 or MYBPC3.","Dilated cardiomyopathy gives big globular chambers and weak squeeze, not asymmetric septal thickening in a teenager.","Amyloid thickens walls with low ECG voltage and restrictive filling, typically in older patients.","Constriction is a calcified pericardial shell with Kussmaul sign and pericardial knock, not septal hypertrophy.","Myxoma is a left atrial stalk mass mimicking mitral stenosis, not septal hypertrophy."]},
 {t:"Weak heart after a viral illness",s:"A 28-year-old woman develops dyspnea, palpitations and chest discomfort two weeks after a febrile viral illness. Troponin is elevated, coronary arteries are normal, ejection fraction is 30 percent, and biopsy shows lymphocytic infiltrate with myocyte necrosis.",q:"Most likely diagnosis and classic virus?",o:["Lymphocytic myocarditis, Coxsackie B","Giant cell myocarditis","Eosinophilic myocarditis from clozapine","Chagas cardiomyopathy","Fibrinous pericarditis"],a:0,w:["Viral prodrome, troponin rise, clean coronaries, new ventricular dysfunction and lymphocytic infiltrate define viral myocarditis, classically Coxsackie B.","Giant cell myocarditis is fulminant autoimmune disease with multinucleated giant cells, arrhythmia and block.","Eosinophilic myocarditis follows drugs such as clozapine and shows eosinophil-rich injury.","Chagas disease is Trypanosoma cruzi infection with apical aneurysm and conduction block years later.","Pericarditis gives positional pain, friction rub and diffuse ST elevation, not lymphocytic myocyte necrosis."]},
 {t:"Shock with distended neck veins",s:"A 64-year-old man with metastatic lung cancer presents hypotensive with distended neck veins, muffled heart sounds, a systolic pressure fall of 18 mmHg on inspiration, and beat-to-beat variation in QRS amplitude. Ultrasound shows a large effusion with diastolic chamber collapse.",q:"Most likely physiology and immediate principle of treatment?",o:["Cardiac tamponade; drain the pericardial fluid","Constrictive pericarditis; strip the pericardium","Left heart failure; give a beta blocker","Hypertrophic obstruction; give an inotrope","Myocarditis; start clozapine"],a:0,w:["Beck triad, pulsus paradoxus, electrical alternans and diastolic collapse define tamponade, obstructive shock relieved by draining the effusion.","Constriction causes Kussmaul sign, pericardial knock and calcification, not muffled sounds with pulsus paradoxus.","Left failure floods the lungs with crackles and pink froth; neck vein distension with muffled sounds points to tamponade.","Inotropes worsen dynamic obstruction in hypertrophic cardiomyopathy and do not treat tamponade.","Clozapine can cause eosinophilic myocarditis; it is not a treatment here."]},
 {t:"Positional syncope and a plop",s:"A 47-year-old woman has positional dyspnea and syncope, fever, weight loss and a prior embolic stroke. Examination finds an early diastolic tumor plop, and imaging shows a gelatinous mobile mass on a stalk attached to the interatrial septum in the left atrium.",q:"Most likely diagnosis?",o:["Left atrial myxoma","Mitral stenosis from rheumatic disease","Cardiac amyloidosis","Dilated cardiomyopathy with mural thrombus","Constrictive pericarditis"],a:0,w:["A left atrial stalk mass near the fossa ovalis causing positional obstruction, tumor plop, emboli and constitutional symptoms is a myxoma, the commonest benign primary cardiac tumor in adults.","Rheumatic mitral stenosis gives a fixed diastolic rumble and opening snap, not a mobile stalk mass with positional syncope.","Amyloid causes restrictive stiff walls with low ECG voltage, not a mobile atrial mass.","Mural thrombus forms in a dilated weak ventricle, not as a septal stalk mass in the left atrium.","Constriction is a rigid calcified pericardium with Kussmaul sign and knock."]}];
ANIM.lesson({slug:"cardiomyopathy-myocarditis-pericardium",audio:1,les:["p-cmp","p-myoperi","p-hf"],title:"8.5 Cardiomyopathies, myocarditis and pericardial disease",crumb:"Pathology · Blood vessels and heart",
 lede:"Heart failure by side and by squeeze versus filling, with BNP and congestion signs; the three cardiomyopathy shapes — dilated from alcohol, virus, peripartum change and iron, hypertrophic from sarcomere mutations with dynamic obstruction, and restrictive from amyloid, sarcoid and fibrosis; myocarditis from Coxsackie virus, giant cells, eosinophils and Chagas disease; and the pericardium from fibrinous pericarditis through tamponade and constriction, closing with cardiac myxoma.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Heart failure sides</td><td>Left failure: orthopnea, paroxysmal nocturnal dyspnea, crackles, pink frothy sputum, heart failure cells. Right failure: raised JVP, dependent edema, nutmeg liver, ascites; commonest cause is left failure</td></tr>
<tr><td>Systolic vs diastolic</td><td>Systolic: dilated, weak squeeze, low ejection fraction, S3. Diastolic: stiff hypertrophied ventricle, preserved ejection fraction, S4. BNP/NT-proBNP released by ventricular stretch; low in obesity, high in renal failure and atrial fibrillation</td></tr>
<tr><td>Dilated cardiomyopathy</td><td>Globular chambers, eccentric hypertrophy, thin relative walls, low ejection fraction, mural thrombus and functional mitral regurgitation. Causes: alcohol, doxorubicin, viral myocarditis, peripartum, genetic titin/cytoskeleton, hemochromatosis, hypothyroidism, thiamine deficiency</td></tr>
<tr><td>Hypertrophic cardiomyopathy</td><td>Autosomal dominant sarcomere disease, MYH7 and MYBPC3; asymmetric septal hypertrophy, myocyte disarray, dynamic outflow obstruction louder on standing/Valsalva, sudden death in young athletes</td></tr>
<tr><td>Restrictive cardiomyopathy</td><td>Stiff noncompliant walls, normal/small cavities, biatrial dilation, preserved ejection fraction. Amyloidosis AL (light chains) and ATTR (transthyretin): thick wall, low ECG voltage. Also sarcoid, hemochromatosis, radiation, Löffler endomyocardial fibrosis</td></tr>
<tr><td>Myocarditis</td><td>Coxsackie B classic viral lymphocytic myocarditis with myocyte necrosis, troponin rise and clean coronaries; can recover, dilate or cause shock/arrhythmia. Giant cell: fulminant autoimmune, biopsy and immunosuppression. Eosinophilic: drug hypersensitivity such as clozapine, Löffler fibrosis</td></tr>
<tr><td>Chagas disease</td><td>Trypanosoma cruzi; chronic dilated cardiomyopathy with apical aneurysm, RBBB with left anterior fascicular block, heart block and sudden death</td></tr>
<tr><td>Pericarditis</td><td>Fibrinous bread-and-butter exudate; sharp pain worse lying flat, better leaning forward; friction rub; diffuse concave ST elevation with PR depression. Causes: viral, bacterial, TB, uremia, post-MI/Dressler, autoimmune, radiation, malignancy</td></tr>
<tr><td>Tamponade</td><td>Effusion compressing the heart; speed matters more than volume. Beck triad: hypotension, distended neck veins, muffled heart sounds; pulsus paradoxus over 10 mmHg, electrical alternans; obstructive shock relieved by drainage</td></tr>
<tr><td>Constrictive pericarditis</td><td>Fibrotic calcified shell, classically after TB, also surgery and radiation; pericardial knock, dip-and-plateau pressures, Kussmaul sign, edema/ascites/hepatomegaly; pericardial stripping can cure</td></tr>
<tr><td>Cardiac myxoma</td><td>Commonest benign primary cardiac tumor in adults; left atrium, stalk on interatrial septum near fossa ovalis; tumor plop, positional obstruction mimicking mitral stenosis, emboli, constitutional symptoms; familial in Carney complex</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Shape sorts muscle:</b> dilated is big and weak, hypertrophic is thick with dynamic obstruction louder on standing, restrictive is stiff with dilated atria — and thick wall plus low voltage means amyloid.</div>
<div class="pearl"><b>Cell type names myocarditis:</b> lymphocytes after Coxsackie B, giant cells when fulminant, eosinophils after drugs such as clozapine, and Chagas when apical aneurysm meets conduction block.</div>
<div class="pearl"><b>Two inspiratory signs:</b> pulsus paradoxus with Beck triad is tamponade and needs drainage; Kussmaul sign with pericardial knock and calcification is constriction and can be stripped.</div></div>`,quiz:Q,cases:V});
