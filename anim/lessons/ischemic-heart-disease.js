/* Animated lesson: Ischemic heart disease and myocardial infarction (MedPath Pathology, blood vessels and heart). Original content. */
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
const HEART=(x,y,s=1,c='#d1344b')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 78 C-78 28 -92 -28 -52 -58 C-24 -78 0 -62 0 -38 C0 -62 24 -78 52 -58 C92 -28 78 28 0 78Z" fill="${c}"/><path d="M-42 -48 Q-10 -20 6 34" fill="none" stroke="#ffd36b" stroke-width="7" stroke-linecap="round"/><path d="M34 -50 Q30 -8 8 30" fill="none" stroke="#8fb4ea" stroke-width="7" stroke-linecap="round"/></g>`;
const ECG=(x,y,c='#1f8a4c')=>`<g transform="translate(${x} ${y})"><path d="M-110 0 H-60 L-42 -18 L-26 22 L-10 -62 L8 34 L22 0 H62 L78 -14 L94 0 H118" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/></g>`;

SC.push({title:'Supply versus demand: the core imbalance',steps:[
 "Ischemic heart disease is heart muscle starved of oxygen because coronary blood supply cannot meet myocardial demand. Supply falls with fixed atherosclerotic narrowing, acute thrombosis, vasospasm, severe hypotension or anemia. Demand rises with tachycardia, hypertension, increased contractility and greater wall stress from ventricular dilation or hypertrophy.",
 "The subendocardium suffers first. It faces the highest wall stress, is perfused mainly during diastole, and sits farthest from epicardial coronary arteries. So brief or moderate ischemia injures the inner layer, while prolonged complete occlusion eventually kills muscle across the full wall thickness.",
 "Whether ischemia is reversible depends on severity and duration. Minutes of imbalance cause angina without necrosis. Sustained severe ischemia causes myocardial infarction, irreversible myocyte death. Between those poles lie stunning, hibernation and unstable syndromes, but the governing question never changes: how much oxygen, for how long?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Ischemia: oxygen supply cannot meet demand','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,195,.95)}${T(205,318,'subendocardium suffers first','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'supply down: plaque, clot, spasm','#fde8eb','#b3243a',13)}${PILL(565,205,'demand up: rate, pressure, stress','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'minutes: angina · sustained: infarction','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'severity × duration decides reversible or dead')}</g>
</svg>`});

SC.push({title:'Stable angina: predictable exertional pain',steps:[
 "Stable angina is predictable chest discomfort triggered by exertion or emotional stress and relieved within minutes by rest or nitroglycerin. A fixed atherosclerotic plaque, often narrowing the lumen by about seventy percent or more, permits resting flow but cannot increase flow when demand rises.",
 "The pain is typically pressure, squeezing or heaviness behind the sternum, sometimes radiating to the arm, neck or jaw, with breathlessness or sweating. The electrocardiogram during pain may show S T segment depression from subendocardial ischemia, then normalize when the episode resolves.",
 "Crucially, stable angina means ischemia without myocyte necrosis, so troponin does not rise from the episode itself. The pattern is reproducible: a similar workload provokes similar symptoms. A change in pattern, pain at rest, or rapidly increasing frequency moves the patient out of stable territory."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Stable angina: fixed plaque, exertional pain','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Trigger',['exertion or stress','fixed severe narrowing','rest flow preserved','demand outruns supply'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Episode',['retrosternal pressure','arm, neck or jaw','ST depression possible','relieved by rest, nitrates'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Key point',['ischemia, no necrosis','troponin not raised','predictable pattern','change = unstable'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'predictable + relieved by rest = stable angina')}</g>
</svg>`});

SC.push({title:'Unstable angina: plaque event without necrosis',steps:[
 "Unstable angina is new, worsening, or rest angina: pain occurring with minimal exertion or at rest, lasting longer, or crescendo in frequency and severity. It signals an acute coronary syndrome, usually plaque disruption with a nonocclusive or transiently occlusive thrombus, sometimes with distal embolization.",
 "Unlike stable angina, flow is threatened even at rest, so symptoms are unpredictable and the risk of progression to myocardial infarction or death is high. The electrocardiogram may show S T depression or T wave inversion, but by definition there is no detectable myocyte necrosis.",
 "That last point separates unstable angina from non S T elevation myocardial infarction: both can look clinically identical, but infarction releases troponin from dead myocytes. In modern high-sensitivity troponin practice, many former unstable angina cases are reclassified as small infarctions once necrosis is detected."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Unstable angina: rest pain, threatened flow','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,195,.95,'#b3243a')}${T(205,318,'acute plaque event, partial clot','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'new, crescendo, or pain at rest','#fde8eb','#b3243a',13)}${PILL(565,205,'ST depression or T inversion','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'no necrosis: troponin negative','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'same story as NSTEMI, but troponin separates them')}</g>
</svg>`});

SC.push({title:'Prinzmetal angina: vasospasm at rest',steps:[
 "Prinzmetal, or vasospastic, angina flips the mechanism: instead of demand rising or plaque rupturing, a coronary artery transiently goes into intense spasm, often at a site of mild atherosclerosis. Episodes strike at rest, classically at night or in the early morning, not with exertion.",
 "Because spasm can occlude the vessel transmurally, the electrocardiogram during pain often shows transient S T segment elevation, mimicking infarction, then normalizes as spasm relaxes. Triggers include smoking, cocaine, alcohol withdrawal and hyperventilation; endothelial dysfunction and smooth muscle hyperreactivity underlie the spasm.",
 "Treatment logic follows mechanism: calcium channel blockers and nitrates relax the vessel, while nonselective beta blockers can worsen spasm by leaving alpha mediated vasoconstriction unopposed. Rest pain plus transient S T elevation that vanishes: think vasospasm before assuming a fixed occlusion."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Prinzmetal angina: spasm, not exertion','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mechanism',['coronary vasospasm','often mild plaque site','endothelial dysfunction','smooth muscle overreacts'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Pattern',['pain at rest, night','transient ST elevation','resolves as spasm eases','smoking, cocaine triggers'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Treatment logic',['calcium channel blockers','nitrates relax vessel','avoid nonselective','beta blockers'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'rest pain + vanishing ST elevation = vasospasm')}</g>
</svg>`});

SC.push({title:'Plaque rupture and thrombus: the acute event',steps:[
 "Most acute coronary syndromes begin when a vulnerable atherosclerotic plaque ruptures or erodes. A thin fibrous cap over a large lipid-rich necrotic core, inflamed by macrophages, tears open and exposes collagen and tissue factor to flowing blood. The culprit plaque need not have been the tightest stenosis.",
 "Platelets adhere, activate and aggregate while the coagulation cascade generates fibrin, building a thrombus within minutes. Whether it partially obstructs, transiently occludes, embolizes downstream or fully occludes the artery determines unstable angina, non S T elevation infarction, or S T elevation infarction.",
 "This is why antiplatelet drugs, anticoagulation and rapid reperfusion matter: the immediate enemy is fresh thrombus on a disrupted plaque. It also explains sudden deterioration in a previously stable patient. The plaque was quiet yesterday; its cap failed today, and clot did the rest."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Plaque rupture: cap tears, thrombus forms','t-h2','data-s="0"')}
<g data-s="0"><rect x="90" y="150" width="260" height="90" rx="42" fill="#f6c8b8"/><ellipse cx="220" cy="210" rx="92" ry="34" fill="#ffd36b"/><path d="M165 178 L220 205 L278 176" fill="none" stroke="#b3243a" stroke-width="7"/><circle cx="225" cy="185" r="26" fill="#d1344b"/>
${T(220,300,'thin cap, lipid core, fresh clot','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,150,'platelets + fibrin in minutes','#fde8eb','#b3243a',13)}${PILL(575,215,'partial or complete occlusion','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(575,285,'culprit need not be tightest plaque','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'cap failure + thrombus = acute coronary syndrome')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Exertional pain relieved by rest, troponin negative?','Stable angina, fixed plaque',"Checkpoint one. Pause and answer. First: predictable exertional chest pressure relieved within minutes by rest, with no troponin rise. What is it? The answer: stable angina from a fixed atherosclerotic narrowing, ischemia without myocyte necrosis."],
 ['Rest pain with transient ST elevation at night?','Prinzmetal vasospastic angina',"Second: chest pain at rest in the early morning with transient S T elevation that normalizes as pain resolves. What mechanism? The answer: Prinzmetal vasospastic angina, intense coronary spasm rather than exertional demand or fixed occlusion."],
 ['Unstable angina versus NSTEMI: separator?','Troponin: necrosis means infarction',"Third: two patients have identical rest pain and S T depression; one has a rising troponin. What separates unstable angina from non S T elevation infarction? The answer: detectable myocyte necrosis. Troponin release means infarction has occurred."]]));

SC.push({title:'MI types: transmural versus subendocardial',steps:[
 "Myocardial infarction is myocyte necrosis from prolonged ischemia. Type one infarction follows plaque rupture or erosion with thrombosis. Type two follows supply demand mismatch without acute plaque thrombosis, such as severe anemia, tachyarrhythmia, hypoxemia or hypotension stressing a narrowed coronary circulation.",
 "Anatomy gives another axis. Transmural infarction spans the full wall thickness, usually from prolonged complete occlusion, and typically presents with S T elevation. Subendocardial infarction is confined mainly to the inner third to half of the wall, from partial occlusion, transient occlusion, or severe demand stress.",
 "Subendocardial infarction usually presents without S T elevation, with S T depression or T wave changes, yet troponin rises because myocytes died. So remember two independent questions: what caused it, plaque event or mismatch, and how deep did necrosis extend through the ventricular wall?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Infarction: cause and depth are separate axes','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Type 1 vs type 2',['type 1: plaque + thrombus','type 2: supply-demand','anemia, tachycardia','hypotension, hypoxemia'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Transmural',['full wall thickness','prolonged occlusion','usually ST elevation','larger territory at risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Subendocardial',['inner third to half','partial or brief occlusion','ST depression pattern','troponin still rises'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'ask the cause, then ask how deep necrosis went')}</g>
</svg>`});

SC.push({title:'Territory and ECG: LAD anterior infarction',steps:[
 "The left anterior descending artery, the L A D, supplies the anterior wall, anterior septum and apex. Its occlusion causes anterior infarction with S T elevation in leads V one through V four, often with reciprocal depression inferiorly. A proximal occlusion endangers a large mass of left ventricle.",
 "Because so much pump muscle is at stake, anterior infarction carries high risk of heart failure, cardiogenic shock, ventricular arrhythmias and, later, apical aneurysm with mural thrombus. Septal involvement can also disrupt conduction below the atrioventricular node, producing bundle branch or high grade block.",
 "A useful bedside habit: read the electrocardiogram as a map. Anterior S T elevation points to the L A D, and the more proximal the lesion, the larger the territory. When you see V one to V four elevation, think front wall, septum, apex, and a ventricle in danger."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'LAD occlusion: anterior wall, septum, apex','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,185,.95)}${ECG(205,330,'#b3243a')}</g>
<g data-s="1">${PILL(565,140,'ST elevation V1 to V4','#fde8eb','#b3243a',14)}${PILL(565,205,'large LV mass at risk','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'failure, shock, aneurysm risk','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'anterior ST elevation: think LAD territory')}</g>
</svg>`});

SC.push({title:'Territory and ECG: RCA inferior, LCx lateral',steps:[
 "The right coronary artery, the R C A, usually supplies the inferior wall, the right ventricle, and in most people the atrioventricular node. Inferior infarction shows S T elevation in leads two, three and a V F, often greater in lead three than lead two, with reciprocal depression in a V L.",
 "Right ventricular infarction complicates some inferior infarctions, especially proximal R C A occlusion: hypotension, clear lungs and raised jugular venous pressure, with S T elevation in right-sided lead V four R. Bradycardia and atrioventricular block fit the nodal blood supply. Nitrates can collapse preload dependent output.",
 "The left circumflex artery supplies the lateral wall, giving S T elevation in leads one, a V L, V five and V six, though circumflex occlusion can be electrocardiographically quiet and present as posterior infarction with S T depression and tall R waves in V one to V three."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'RCA inferior and RV; circumflex lateral','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','RCA inferior MI',['ST up II, III, aVF','III greater than II','reciprocal aVL down','AV block, bradycardia'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Right ventricle',['hypotension, clear lungs','raised JVP','ST up in V4R','preload dependent'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Circumflex lateral',['ST up I, aVL, V5, V6','can be ECG quiet','posterior: ST down','tall R in V1 to V3'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'inferior + hypotension + clear lungs: check the RV')}</g>
</svg>`});

SC.push({title:'Biomarkers: troponin and CK-MB timing',steps:[
 "Cardiac troponin I and T are the preferred biomarkers of myocyte necrosis: sensitive and cardiac specific. With conventional assays troponin rises within about three to six hours of infarction, peaks around one to two days, and stays elevated for seven to fourteen days, a long diagnostic window.",
 "High-sensitivity troponin detects smaller injury earlier, but troponin signals myocardial injury, not automatically type one infarction: myocarditis, pulmonary embolism, sepsis and demand ischemia also raise it. Interpretation needs a rising or falling pattern plus a clinical ischemic context.",
 "C K M B, the M B fraction of creatine kinase, rises and falls faster: up within three to six hours, peak near one day, back to normal in about two to three days. That short course makes C K M B useful for detecting reinfarction when troponin is still elevated from the first event."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Biomarkers: troponin lingers, CK-MB resets','t-h2','data-s="0"')}
<g data-s="0"><path d="M90 300 H350 M110 300 V130" stroke="#13284d" stroke-width="4"/><path d="M110 300 Q170 285 205 170 Q245 120 285 190 Q320 255 350 285" fill="none" stroke="#b3243a" stroke-width="6"/><path d="M110 300 Q165 290 195 215 Q225 175 255 250 Q280 300 350 300" fill="none" stroke="#1f4a8a" stroke-width="6"/>
${T(220,345,'red troponin long · blue CK-MB short','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,150,'troponin up 3-6 h, lasts 7-14 days','#fde8eb','#b3243a',13)}${PILL(575,215,'injury is not always type 1 MI','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(575,285,'CK-MB normal in 2-3 days: reinfarction','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,378,580,'troponin for diagnosis, CK-MB timing for reinfarction')}</g>
</svg>`});

SC.push({title:'Histology timeline: from wavy fibers to scar',steps:[
 "Under the microscope, infarction evolves on a timetable. In the first hours, changes are subtle: wavy fibers at the border, then coagulative necrosis with hypereosinophilic myocytes losing their nuclei over the first day. Grossly the infarct is barely visible early, then becomes pale and mottled.",
 "Neutrophils flood in during days one to three, the classic dense neutrophilic infiltrate, and begin clearing dead muscle; this is when the wall is softening. Macrophages follow over days three to seven, phagocytosing debris, while granulation tissue with new vessels grows in during the first two weeks.",
 "By weeks, collagen replaces granulation tissue, and by about six weeks or more the infarct heals as a dense fibrous scar. That sequence explains complications: early electrical instability, rupture when necrotic wall is weakest before scar forms, and late aneurysm in thinned scarred wall."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Histology clock: wavy fibers to fibrous scar','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','First day',['wavy fibers early','coagulative necrosis','hypereosinophilic cells','nuclei lost'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Days 1 to 7',['neutrophils days 1-3','macrophages days 3-7','debris cleared','wall softens'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Weeks',['granulation tissue','new vessels, fibroblasts','collagen laid down','dense scar by ~6 weeks'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'neutrophils, macrophages, granulation, scar')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['ST elevation II, III, aVF with AV block?','RCA inferior infarction',"Checkpoint two. Pause and answer. First: S T elevation in leads two, three and a V F, greater in three, with bradycardia and atrioventricular block. Which artery? The answer: the right coronary artery, supplying inferior wall and usually the atrioventricular node."],
 ['Suspected reinfarction on day 4: which marker?','CK-MB, normalized in 2-3 days',"Second: four days after infarction, chest pain returns and troponin is still high from the first event. Which marker best detects reinfarction? The answer: C K M B, because it normalizes in about two to three days, so a fresh rise means new necrosis."],
 ['Dense neutrophils in infarcted myocardium: age?','About 1 to 3 days old',"Third: biopsy or autopsy of an infarct shows dense neutrophilic infiltrate clearing necrotic myocytes. How old is it? The answer: roughly one to three days; macrophages dominate later in the first week, then granulation tissue and scar."]]));

SC.push({title:'Early complications: arrhythmia and rupture',steps:[
 "The commonest early killer after infarction is arrhythmia. Ischemic, electrically unstable myocardium in the first hours generates ventricular fibrillation and sudden death, while inferior infarction adds bradycardia and atrioventricular block. Pump failure and cardiogenic shock follow when a large territory, especially anterior, is lost.",
 "Mechanical rupture strikes when necrotic wall has softened but scar has not yet formed, classically about three to seven days after infarction. Free wall rupture spills blood into the pericardium, causing tamponade and electromechanical dissociation. It is often a first, large, transmural infarct without prior collaterals.",
 "Septal rupture creates a new harsh murmur with left to right shunt and acute heart failure. Papillary muscle rupture, often from inferior infarction of the posteromedial papillary muscle, causes sudden severe mitral regurgitation and pulmonary edema. New murmur plus shock days after infarction: think rupture."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Early complications: electricity, pump, rupture','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','First hours',['ventricular fibrillation','sudden arrhythmic death','AV block if inferior','pump failure, shock'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Days 3 to 7 rupture',['free wall: tamponade','soft necrotic wall','no scar yet','electromechanical split'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','New murmur + shock',['septal rupture: shunt','papillary rupture','severe mitral leak','pulmonary edema'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'new murmur days after MI: rupture until proven otherwise')}</g>
</svg>`});

SC.push({title:'Late complications: Dressler, aneurysm, thrombus',steps:[
 "Pericarditis after infarction comes in two flavors. Early fibrinous pericarditis, within the first few days, is direct inflammation over a transmural infarct, with a friction rub. Dressler syndrome is later, weeks after infarction: autoimmune pericarditis, often with pleuritis, fever and raised inflammatory markers.",
 "Weeks to months later, thinned scarred wall can bulge outward as a true ventricular aneurysm, a dyskinetic segment that wastes stroke volume, harbors mural thrombus on its stagnant endocardial surface, and serves as a substrate for ventricular arrhythmias. Mural thrombus can embolize systemically, including to the brain.",
 "The long tail also includes chronic heart failure from lost muscle and adverse remodeling, recurrent ischemia, and sudden arrhythmic death from scar related reentry. Timing organizes everything: arrhythmia early, rupture in the first week, Dressler and aneurysm later. The calendar is a diagnostic instrument."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Late complications: pericardium, aneurysm, clot','t-h2','data-s="0"')}
<g data-s="0">${HEART(205,195,.95,'#7a3d8f')}${T(205,318,'scarred wall bulges, clot forms','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'early pericarditis: days, friction rub','#fde8eb','#b3243a',13)}${PILL(565,205,'Dressler: weeks, autoimmune','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'aneurysm + mural thrombus, emboli','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'timing separates early pericarditis from Dressler')}</g>
</svg>`});

SC.push({title:'Reperfusion injury and sudden cardiac death',steps:[
 "Restoring flow saves muscle, yet reperfusion itself can injure. When oxygen floods back into ischemic myocytes, reactive oxygen species, calcium overload and rapid p H normalization drive hypercontraction, producing contraction bands: dense eosinophilic transverse bands of hypercontracted sarcomeres, the histologic signature of reperfused infarct.",
 "Reperfusion also brings hemorrhage into necrotic tissue, myocardial stunning with temporarily weak but viable muscle, and reperfusion arrhythmias. None of this argues against reperfusion: early opening of the artery still limits infarct size and saves lives. The bands simply prove flow returned to dying cells.",
 "Sudden cardiac death is unexpected death from a cardiac cause, often within an hour of symptoms, usually ventricular fibrillation. In younger patients think hypertrophic cardiomyopathy, channelopathies and anomalous coronary arteries; in older adults, ischemic heart disease and scar related arrhythmia dominate. Prevention targets substrate and trigger."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Reperfusion bands and sudden cardiac death','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Reperfusion injury',['oxygen floods back','reactive oxygen species','calcium overload','hypercontraction'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Contraction bands',['dense eosinophilic bands','hypercontracted fibers','hemorrhage, stunning','reperfusion arrhythmia'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Sudden cardiac death',['usually VF','young: HCM, channels','older: ischemic scar','substrate plus trigger'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'contraction bands mean flow returned to dying cells')}</g>
</svg>`});

SC.push({title:'Summary: angina to infarction to scar',steps:[
 "Line it up. Supply failing demand gives angina when ischemia is brief and infarction when it is sustained. Stable angina is predictable and exertional from fixed plaque; unstable angina is rest or crescendo pain without necrosis; Prinzmetal angina is vasospasm with transient S T elevation at rest.",
 "Plaque rupture with thrombus drives most acute syndromes. Transmural infarction usually elevates S T; subendocardial infarction does not, yet troponin rises. Map the territory: L A D anterior V one to V four, right coronary inferior and right ventricle, circumflex lateral or posterior.",
 "Troponin lingers seven to fourteen days while C K M B resets in two to three, marking reinfarction. Histology marches from wavy fibers through neutrophils and macrophages to granulation and scar, and complications follow that clock: arrhythmia early, rupture days three to seven, Dressler and aneurysm late."],
html:()=>TABLE('Ischemic heart disease at a glance',['Piece','Mechanism','Signature'],[
 ['Stable / unstable','fixed plaque / plaque event','exertional vs rest pain',0],
 ['Prinzmetal angina','coronary vasospasm','rest pain, transient ST up',0],
 ['Transmural vs subendo','complete vs partial occlusion','ST elevation vs depression',1],
 ['LAD / RCA / LCx','anterior / inferior-RV / lateral','V1-V4 · II III aVF · I aVL V5-6',1],
 ['Troponin / CK-MB','necrosis markers','7-14 days vs 2-3 days',2],
 ['Complications clock','necrosis, softening, scar','VF early, rupture, Dressler late',2]],
 'supply, demand, thrombus, territory, timing')});

const Q=[
 {q:"Stable angina is best defined as:",o:["Predictable exertional ischemia without myocyte necrosis, relieved by rest or nitrates","Rest pain with troponin elevation","Transient ST elevation from coronary spasm","Chest pain with free wall rupture"],a:0,e:"Stable angina comes from a fixed atherosclerotic narrowing that cannot meet exertional demand; ischemia is reversible and troponin does not rise.",w:"Stable angina comes from a fixed atherosclerotic narrowing that cannot meet exertional demand; ischemia is reversible and troponin does not rise."},
 {q:"Unstable angina differs from NSTEMI because unstable angina has:",o:["No detectable myocyte necrosis, so troponin remains negative","ST elevation in V1-V4","Pain only on exertion","Coronary vasospasm at night"],a:0,e:"Both are acute coronary syndromes with similar symptoms and ECG changes; troponin release from necrotic myocytes defines infarction.",w:"Both are acute coronary syndromes with similar symptoms and ECG changes; troponin release from necrotic myocytes defines infarction."},
 {q:"Prinzmetal angina is caused by:",o:["Transient coronary artery vasospasm, often at rest with ST elevation","Fixed 90% plaque with exertional pain","Papillary muscle rupture","Autoimmune pericarditis"],a:0,e:"Vasospastic angina strikes at rest, classically at night, with transient transmural ischemia and ST elevation that resolves as spasm relaxes; calcium channel blockers and nitrates treat it.",w:"Vasospastic angina strikes at rest, classically at night, with transient transmural ischemia and ST elevation that resolves as spasm relaxes; calcium channel blockers and nitrates treat it."},
 {q:"Most type 1 myocardial infarctions begin with:",o:["Rupture or erosion of a vulnerable plaque with thrombus formation","Severe anemia alone","Coronary vasospasm only","Ventricular aneurysm formation"],a:0,e:"A thin fibrous cap over a lipid-rich inflamed core tears, exposing collagen and tissue factor; platelet-rich thrombus then partially or completely occludes the artery.",w:"A thin fibrous cap over a lipid-rich inflamed core tears, exposing collagen and tissue factor; platelet-rich thrombus then partially or completely occludes the artery."},
 {q:"Subendocardial infarction typically shows:",o:["Necrosis of the inner wall with ST depression and raised troponin","Full-thickness necrosis with ST elevation","No troponin rise","Contraction bands only"],a:0,e:"The subendocardium is most vulnerable; partial or transient occlusion or severe demand stress infarcts the inner layer, usually without ST elevation but with troponin release.",w:"The subendocardium is most vulnerable; partial or transient occlusion or severe demand stress infarcts the inner layer, usually without ST elevation but with troponin release."},
 {q:"ST elevation in V1-V4 localizes infarction to which artery?",o:["Left anterior descending artery","Right coronary artery","Left circumflex artery","Posterior descending vein"],a:0,e:"The LAD supplies anterior wall, anterior septum and apex, producing anterior ST elevation in V1-V4 and high risk of pump failure.",w:"The LAD supplies anterior wall, anterior septum and apex, producing anterior ST elevation in V1-V4 and high risk of pump failure."},
 {q:"Inferior MI with hypotension, clear lungs and raised JVP suggests:",o:["Right ventricular infarction from proximal RCA occlusion","Left ventricular aneurysm","Dressler syndrome","Prinzmetal angina"],a:0,e:"The RCA supplies inferior wall and right ventricle; RV infarction is preload dependent, with ST elevation in V4R and clear lungs despite hypotension.",w:"The RCA supplies inferior wall and right ventricle; RV infarction is preload dependent, with ST elevation in V4R and clear lungs despite hypotension."},
 {q:"CK-MB is most useful after MI for detecting:",o:["Reinfarction, because it normalizes in 2-3 days while troponin stays elevated","The first diagnosis weeks later","Vasospasm","Pericarditis"],a:0,e:"Troponin remains elevated 7-14 days, so a fresh CK-MB rise after it has normalized signals new necrosis and reinfarction.",w:"Troponin remains elevated 7-14 days, so a fresh CK-MB rise after it has normalized signals new necrosis and reinfarction."},
 {q:"An infarct with dense neutrophilic infiltrate is approximately:",o:["1-3 days old","6 hours old","6 weeks old","Several months old"],a:0,e:"Wavy fibers and coagulative necrosis appear in the first day, neutrophils dominate days 1-3, macrophages days 3-7, then granulation tissue and scar.",w:"Wavy fibers and coagulative necrosis appear in the first day, neutrophils dominate days 1-3, macrophages days 3-7, then granulation tissue and scar."},
 {q:"New harsh murmur with shock 5 days after MI most likely indicates:",o:["Septal or papillary muscle rupture","Stable angina","Dressler syndrome","Coronary vasospasm"],a:0,e:"Mechanical rupture occurs when necrotic wall softens before scar forms, classically days 3-7; septal rupture shunts left to right and papillary rupture causes severe mitral regurgitation.",w:"Mechanical rupture occurs when necrotic wall softens before scar forms, classically days 3-7; septal rupture shunts left to right and papillary rupture causes severe mitral regurgitation."}];
const V=[
 {t:"Pain at rest, troponin rising",s:"A 61-year-old man has two days of crescendo chest pressure, now occurring at rest for 25 minutes. ECG shows ST depression in V4-V6. High-sensitivity troponin is markedly elevated and rising on repeat testing.",q:"Most likely diagnosis?",o:["NSTEMI from plaque disruption with partial thrombotic occlusion","Stable angina","Prinzmetal angina","Dressler syndrome","Ventricular aneurysm"],a:0,w:["Rest pain with ST depression and rising troponin is non-ST elevation infarction: subendocardial necrosis from an acute plaque event without complete occlusion.","Stable angina is predictable, exertional, brief and troponin negative.","Prinzmetal angina gives transient ST elevation at rest from vasospasm, not this crescendo pattern with ST depression.","Dressler syndrome is autoimmune pericarditis weeks after infarction.","Aneurysm is a late scar complication, not an acute presentation."]},
 {t:"Inferior MI, pressure falling",s:"A 58-year-old woman with ST elevation in II, III and aVF becomes hypotensive with bradycardia. Lungs are clear, jugular venous pressure is elevated, and right-sided lead V4R shows ST elevation. Blood pressure falls further after nitroglycerin.",q:"Most likely complication?",o:["Right ventricular infarction","Papillary muscle rupture","Free wall rupture with tamponade","Dressler syndrome","Left ventricular aneurysm with mural thrombus"],a:0,w:["Proximal RCA occlusion infarcts inferior wall and right ventricle; the preload-dependent RV causes hypotension with clear lungs and raised JVP, worsened by nitrates.","Papillary rupture causes sudden severe mitral regurgitation with pulmonary edema, typically days later.","Free wall rupture causes tamponade, usually days 3-7, not this right-sided ECG pattern.","Dressler is late autoimmune pericarditis, weeks after MI.","Aneurysm and mural thrombus are late scar complications."]},
 {t:"Shock and a new murmur on day 5",s:"Five days after a large anterior MI, a 70-year-old man suddenly develops hypotension, pulmonary edema and a new harsh holosystolic murmur at the left sternal border. Echocardiography shows left-to-right flow across the interventricular septum.",q:"Most likely mechanism?",o:["Ventricular septal rupture through softened necrotic myocardium","Coronary vasospasm","Stable plaque progression","Autoimmune pericarditis","Reperfusion contraction bands"],a:0,w:["Septal rupture classically occurs days 3-7 when necrotic wall has softened but scar has not formed, producing a new murmur, shunt and acute heart failure.","Vasospasm causes transient angina with ST elevation, not a septal shunt.","Fixed plaque causes exertional angina, not acute mechanical failure.","Dressler syndrome is pericarditis weeks later, without a septal defect.","Contraction bands are a histologic reperfusion finding, not a shunt."]},
 {t:"Fever and chest pain weeks later",s:"Three weeks after an MI, a 55-year-old man develops fever, pleuritic chest pain relieved by leaning forward, a pericardial friction rub and raised inflammatory markers. Troponin is falling appropriately and ECG shows diffuse concave ST elevation.",q:"Most likely diagnosis?",o:["Dressler syndrome, autoimmune post-MI pericarditis","Early fibrinous pericarditis over the infarct","Reinfarction","Prinzmetal angina","Papillary muscle rupture"],a:0,w:["Dressler syndrome is autoimmune pericarditis arising weeks after infarction, often with pleuritis, fever and a friction rub.","Early post-MI pericarditis occurs within the first few days from direct inflammation over a transmural infarct.","Reinfarction would give ischemic pain, ECG changes in a territory and a fresh CK-MB rise.","Vasospasm causes transient rest angina with territorial ST elevation.","Papillary rupture causes acute mitral regurgitation and pulmonary edema, not pleuritic pain with a rub."]}];
ANIM.lesson({slug:"ischemic-heart-disease",audio:1,les:["p-ihd"],title:"8.2 Ischemic heart disease and myocardial infarction",crumb:"Pathology · Blood vessels and heart",
 lede:"How oxygen supply failing demand produces stable, unstable and Prinzmetal angina, how plaque rupture with thrombus causes type 1 infarction versus supply-demand type 2 injury, transmural versus subendocardial necrosis, LAD, RCA and circumflex territories on ECG, troponin and CK-MB timing, the histology clock from wavy fibers to scar, complications by timing, reperfusion contraction bands and sudden cardiac death.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Supply vs demand</td><td>Supply falls with plaque, thrombus, spasm, hypotension or anemia; demand rises with tachycardia, hypertension, contractility and wall stress. Subendocardium suffers first; minutes = angina, sustained severe ischemia = infarction</td></tr>
<tr><td>Stable angina</td><td>Fixed severe plaque; predictable exertional pressure relieved by rest or nitrates; ST depression possible; ischemia without necrosis, troponin negative</td></tr>
<tr><td>Unstable angina</td><td>New, crescendo or rest pain from plaque disruption with nonocclusive thrombus; ST depression or T inversion; no necrosis, troponin negative — troponin rise reclassifies as NSTEMI</td></tr>
<tr><td>Prinzmetal angina</td><td>Coronary vasospasm at rest, often night or early morning; transient ST elevation that resolves; smoking and cocaine triggers; calcium channel blockers and nitrates help, nonselective beta blockers can worsen</td></tr>
<tr><td>Plaque rupture</td><td>Thin cap over lipid-rich inflamed core tears or erodes, exposing collagen and tissue factor; platelets plus fibrin form thrombus in minutes; culprit need not be the tightest stenosis</td></tr>
<tr><td>MI types and depth</td><td>Type 1: plaque event with thrombus. Type 2: supply-demand mismatch (anemia, tachyarrhythmia, hypotension, hypoxemia). Transmural: full thickness, usually ST elevation. Subendocardial: inner wall, ST depression pattern, troponin still rises</td></tr>
<tr><td>Territories</td><td>LAD: anterior wall, septum, apex, ST elevation V1-V4. RCA: inferior II, III, aVF (III &gt; II), AV block, RV infarction with hypotension, clear lungs, raised JVP, ST elevation V4R. Circumflex: lateral I, aVL, V5-V6, or posterior pattern with ST depression and tall R in V1-V3</td></tr>
<tr><td>Biomarkers</td><td>Troponin rises in 3-6 hours, peaks 1-2 days, elevated 7-14 days; injury is not always type 1 MI. CK-MB normalizes in 2-3 days, useful for reinfarction</td></tr>
<tr><td>Histology timeline</td><td>Hours: wavy fibers. First day: coagulative necrosis, hypereosinophilic anucleate myocytes. Days 1-3: neutrophils. Days 3-7: macrophages. First 2 weeks: granulation tissue. By ~6 weeks: dense fibrous scar</td></tr>
<tr><td>Complications by timing</td><td>Hours: ventricular fibrillation, AV block, pump failure. Days 3-7: free wall rupture with tamponade, septal rupture with shunt, papillary muscle rupture with severe mitral regurgitation. Weeks: Dressler autoimmune pericarditis (early pericarditis is within days). Late: ventricular aneurysm, mural thrombus with systemic emboli, heart failure, scar arrhythmia</td></tr>
<tr><td>Reperfusion / sudden death</td><td>Reperfusion injury from reactive oxygen species and calcium overload causes hypercontraction and contraction bands, hemorrhage, stunning and arrhythmias, yet early reperfusion saves muscle. Sudden cardiac death is usually VF; young: hypertrophic cardiomyopathy, channelopathies; older: ischemic scar</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Three anginas:</b> predictable exertional = stable fixed plaque; rest or crescendo without troponin = unstable plaque event; rest with vanishing ST elevation = Prinzmetal vasospasm.</div>
<div class="pearl"><b>Map and clock:</b> V1-V4 is LAD, II/III/aVF with clear-lung hypotension is RCA plus RV, I/aVL/V5-V6 is circumflex; troponin lingers 7-14 days while CK-MB resets in 2-3 days for reinfarction.</div>
<div class="pearl"><b>Complications follow histology:</b> VF in the first hours, rupture days 3-7 when wall is soft and unscarred, Dressler and aneurysm with mural thrombus weeks to months later.</div></div>`,quiz:Q,cases:V});
