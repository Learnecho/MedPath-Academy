/* Animated lesson: Gestational and placental pathology (MedPath Pathology). Original content. */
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
const PAL=[['#fde8eb','#b3243a'],['#fff4d6','#7a5400'],['#e3ecf9','#1f4a8a']];
function S(title,head,cards,bar,steps){SC.push({title,steps,html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,head,'t-h2','data-s="0"')}
${cards.map((c,i)=>`<g data-s="${i}" class="up">${CARD(20+i*255,84,250,230,PAL[i][0],PAL[i][1],c[0],c[1],13)}</g>`).join('')}
<g data-s="2" class="pop tb">${BAR(110,350,580,bar)}</g>
</svg>`})}

S('Ectopic pregnancy','Implantation outside the uterus',
 [['Where it implants',['Fallopian tube: most','Ampulla commonest site','Ovary, cervix, abdomen','Cornual sites also occur']],
  ['Why risk rises',['Prior tubal infection','Prior ectopic or surgery','Smoking, older age','Assisted reproduction']],
  ['How it declares',['Missed period, spotting','Unilateral pelvic pain','Rupture: shock, fainting','Shoulder-tip pain']]],
 'Positive hCG, empty uterus: think ectopic',
 ["An ectopic pregnancy implants outside the uterine cavity, most often in the fallopian tube, especially the ampulla. The tube cannot stretch like the uterus, so growing trophoblast invades its wall and blood vessels. That fragile implantation explains why rupture can cause sudden internal bleeding even when external vaginal bleeding looks deceptively small.",
  "Risk rises when tubal transport is damaged by prior pelvic infection, previous ectopic pregnancy, tubal surgery, smoking, or assisted reproduction. The classic story is a missed period with spotting and one-sided pelvic pain. A positive beta h C G test with no intrauterine pregnancy on ultrasound should keep ectopic pregnancy high on the list.",
  "Rupture is the emergency: severe pain, fainting, rapid pulse, low blood pressure, and sometimes shoulder-tip pain from blood irritating the diaphragm. Stable selected patients may receive methotrexate, which blocks folate in rapidly dividing trophoblast, while rupture or instability needs urgent surgery. Always check blood type and give anti-D when indicated."]);

S('Spontaneous abortion','Early pregnancy loss: causes',
 [['Embryo causes',['Chromosomal errors lead','Trisomies are common','Monosomy X possible','Risk rises with age']],
  ['Maternal causes',['Antiphospholipid syndrome','Uterine shape defects','Thyroid, diabetes','Infection, smoking']],
  ['Patterns matter',['Threatened: closed cervix','Inevitable: open cervix','Incomplete: tissue left','Missed: no expulsion']]],
 'Most early losses are chromosomal',
 ["Spontaneous abortion is pregnancy loss before viability, most often in the first trimester. The commonest cause is a chromosomal error in the embryo, such as a trisomy or monosomy X, which prevents normal development. That is why risk rises with maternal age, as egg chromosome separation errors become more frequent over time.",
  "Maternal causes matter especially with recurrent loss. Antiphospholipid syndrome promotes placental clotting, uterine anomalies distort implantation, and uncontrolled thyroid disease or diabetes can impair early development. Infections, smoking, alcohol, and some medicines also contribute. Recurrent losses therefore deserve a structured search rather than reassurance alone, including parental chromosome studies when appropriate.",
  "Names describe the examination. Threatened abortion has bleeding with a closed cervix and a viable pregnancy. Inevitable abortion has an open cervix, incomplete abortion leaves tissue behind, and missed abortion retains a nonviable pregnancy without expulsion. Septic abortion adds infection and fever, requiring urgent antibiotics and evacuation of infected tissue."]);

S('Preeclampsia mechanism','Preeclampsia: placenta to vessels',
 [['Failed remodeling',['Spiral arteries stay narrow','Shallow trophoblast invasion','Placental ischemia follows','Oxidative stress rises']],
  ['Antiangiogenic shift',['sFlt-1 rises in blood','VEGF signaling falls','Endothelium is injured','Vessels constrict widely']],
  ['Clinical definition',['After 20 weeks gestation','New hypertension present','Proteinuria or organ signs','Headache, visual change']]],
 'A placental disease, a vascular syndrome',
 ["Preeclampsia begins in the placenta. Normally trophoblast remodels maternal spiral arteries into wide, low-resistance vessels. When invasion is shallow, those arteries stay narrow and reactive, causing placental ischemia and oxidative stress. The stressed placenta then releases factors into maternal blood that injure endothelium throughout the body, converting a local defect into systemic disease.",
  "A key mediator is soluble fms-like tyrosine kinase one, an antiangiogenic factor that binds vascular endothelial growth factor and placental growth factor. With those signals blocked, endothelium becomes leaky and vasoconstricted. Blood pressure rises, protein leaks into urine, and organs such as brain, liver, kidney, and placenta suffer reduced perfusion.",
  "Clinically, preeclampsia is new hypertension after twenty weeks with proteinuria or evidence of organ injury. Headache, visual changes, upper abdominal pain, breathlessness, low platelets, or rising liver enzymes signal severity. Delivery of the placenta is the definitive treatment, timed against fetal maturity, while magnesium and blood pressure control protect the mother meanwhile."]);

S('Eclampsia and HELLP','Severe disease: brain and liver',
 [['Eclampsia',['Seizure in preeclampsia','Cerebral edema, spasm','Magnesium treats it','Protect airway first']],
  ['H E L L P syndrome',['Hemolysis of red cells','Elevated liver enzymes','Low platelets present','Right upper pain']],
  ['Other complications',['Placental abruption','Kidney failure, edema','Stroke, liver hematoma','Fetal growth restriction']]],
 'Seizure plus hypertension: eclampsia',
 ["Eclampsia is a seizure occurring in a patient with preeclampsia that cannot be explained by another cause. Cerebral vasospasm, edema, and loss of autoregulation make the brain irritable, so headache and visual disturbance may precede convulsions. Magnesium sulfate is the treatment of choice, alongside airway protection, blood pressure control, and planning delivery after stabilization.",
  "H E L L P syndrome spells hemolysis, elevated liver enzymes, and low platelets. Injured endothelium and fibrin deposits shred red cells, obstruct liver sinusoids, and consume platelets. Patients may report right upper abdominal pain, nausea, and malaise, sometimes with only modest hypertension. Severe liver swelling can rarely rupture, creating a surgical emergency.",
  "Severe preeclampsia threatens both patients. Mothers risk stroke, kidney failure, pulmonary edema, abruption, and disseminated clotting, while fetuses risk growth restriction and stillbirth from placental insufficiency. That dual risk explains close monitoring and early delivery when severe features appear, even before term, because the placenta drives the disease process."]);

S('Previa versus abruption','Two causes of antepartum bleeding',
 [['Placenta previa',['Placenta covers cervix','Painless bright bleeding','Soft, nontender uterus','Cesarean often needed']],
  ['Placental abruption',['Placenta separates early','Painful dark bleeding','Tense, tender uterus','Fetal distress common']],
  ['Shared dangers',['Maternal hemorrhage','Fetal hypoxia risk','Clotting consumption','Avoid vaginal exam']]],
 'Painless previa, painful abruption',
 ["Placenta previa means the placenta implants over or near the internal cervical opening. As the lower uterus stretches, placental vessels tear and cause painless bright red bleeding, often in the third trimester. The uterus usually feels soft and nontender, and the fetus may lie abnormally because the placenta occupies the pelvis.",
  "Placental abruption is premature separation of a normally implanted placenta before delivery. Blood collects behind the placenta, so visible bleeding may underestimate loss. The uterus becomes tense, tender, and irritable, pain is prominent, and fetal distress is common. Hypertension, trauma, smoking, cocaine use, and prior abruption raise the risk substantially.",
  "Both conditions can cause maternal hemorrhage and fetal hypoxia, but their signatures differ: painless bleeding with a soft uterus suggests previa, painful bleeding with a rigid uterus suggests abruption. Avoid digital vaginal examination until previa is excluded by ultrasound. Abruption can also trigger disseminated intravascular clotting by releasing tissue thromboplastin into circulation."]);

SC.push(CHECK(1,[
 ['Ectopic: commonest site?','Fallopian tube ampulla',"Checkpoint one. Pause and answer. First: where does an ectopic pregnancy most commonly implant, and why is that site so dangerous as the pregnancy grows? The answer: the ampulla of the fallopian tube, whose narrow wall cannot stretch and may rupture into the abdomen with life threatening internal bleeding."],
 ['Preeclampsia starts where?','Shallow placental invasion',"Second: what placental defect starts preeclampsia, and what happens to the maternal spiral arteries as a result of that early abnormal implantation? The answer: shallow trophoblast invasion leaves spiral arteries narrow and reactive, causing placental ischemia and release of antiangiogenic factors into maternal blood throughout the body."],
 ['Painful tense uterus?','Placental abruption',"Third: a pregnant patient has painful bleeding and a tense tender uterus with fetal distress. Which placental emergency best fits that combination of findings? The answer: placental abruption, premature separation of a normally implanted placenta, unlike the painless bleeding and soft uterus of placenta previa."]]));

S('Accreta spectrum','When placenta will not let go',
 [['The spectrum',['Accreta: stuck to muscle','Increta: into muscle','Percreta: through wall','Bladder may be invaded']],
  ['Why it happens',['Prior cesarean scar','Placenta previa present','Decidua is deficient','Villi anchor to myometrium']],
  ['Delivery danger',['No separation plane','Massive hemorrhage risk','Hysterectomy may be needed','Plan delivery early']]],
 'Scar plus previa: suspect accreta',
 ["The accreta spectrum describes abnormal adherence of placenta to uterine muscle because the normal decidual layer is deficient. In accreta, villi attach directly to myometrium. In increta they invade into muscle, and in percreta they penetrate through the uterine wall, sometimes into the bladder. Depth determines how difficult and bloody separation becomes.",
  "The classic setup is a placenta previa implanted over a prior cesarean scar, and risk climbs with each previous cesarean delivery. Scar tissue lacks normal decidua, so trophoblast anchors too deeply instead of stopping at a clean separation plane. Ultrasound signs include loss of the clear zone and abnormal vessels bridging toward the bladder.",
  "At delivery the placenta fails to separate, and forced removal can trigger catastrophic hemorrhage. That is why suspected accreta needs planned delivery at a center ready for massive transfusion, often with cesarean hysterectomy and the placenta left undisturbed. Antenatal recognition converts a surprise catastrophe into a controlled, multidisciplinary operation."]);

S('Molar pregnancy','Complete versus partial mole',
 [['Complete mole',['No embryo present','All paternal chromosomes','Diffuse villous swelling','Very high h C G']],
  ['Partial mole',['Embryo often present','Triploid chromosome set','Focal villous swelling','h C G moderately high']],
  ['Shared clues',['Bleeding, large uterus','Grape-like vesicles','Severe nausea, vomiting','Snowstorm ultrasound']]],
 'Complete: paternal only, no embryo',
 ["A complete hydatidiform mole arises when an egg without maternal chromosomes is fertilized, producing a genome that is entirely paternal, usually forty-six X X. No embryo develops. Instead, trophoblast proliferates around diffusely swollen, grape-like villi. Beta h C G is often markedly elevated, and the uterus may feel large for dates.",
  "A partial mole usually results from fertilization of a normal egg by two sperm, giving a triploid set of sixty-nine chromosomes. An embryo or fetus may be present but is typically abnormal and nonviable. Villous swelling and trophoblast proliferation are focal rather than diffuse, and beta h C G elevation is usually more modest.",
  "Both moles can cause first-trimester bleeding, severe nausea from high beta h C G, early preeclampsia, or hyperthyroidism because beta h C G weakly stimulates the thyroid receptor. Ultrasound may show a snowstorm pattern in complete mole. Evacuation is followed by serial beta h C G monitoring to detect persistent trophoblastic disease."]);

S('Choriocarcinoma and GTN','Trophoblast that keeps growing',
 [['Choriocarcinoma',['Malignant trophoblast','No villi are formed','Syncytiotrophoblast cells','Cytotrophoblast cells too']],
  ['Where it spreads',['Lungs: commonest site','Vagina, brain, liver','Bleeds very easily','Highly vascular tumor']],
  ['h C G guides care',['Plateau or rising h C G','Signals persistent disease','Tracks treatment response','Very chemo-sensitive']]],
 'Rising hCG after mole: treat',
 ["Choriocarcinoma is a malignant tumor of trophoblast composed of syncytiotrophoblast and cytotrophoblast without chorionic villi. It may follow a complete mole, a normal pregnancy, miscarriage, or ectopic pregnancy. Because it invades vessels aggressively and lacks supporting stroma, it bleeds readily and spreads through the bloodstream rather than mainly through lymphatics.",
  "The lungs are the commonest metastatic site, followed by vagina, brain, and liver. A patient may present with irregular bleeding after pregnancy, coughing blood, breathlessness, or neurologic symptoms. Beta h C G is markedly elevated and serves as an excellent tumor marker, reflecting viable syncytiotrophoblast burden throughout the body during treatment.",
  "Gestational trophoblastic neoplasia is the umbrella for persistent or malignant trophoblastic disease, diagnosed largely by plateauing or rising beta h C G after evacuation of a mole. Remarkably, these tumors are highly sensitive to chemotherapy, even with metastases. Serial beta h C G therefore guides diagnosis, staging risk, treatment choice, and confirmation of cure."]);

S('Amniotic fluid embolism','Sudden collapse in labor',
 [['The event',['Fluid enters circulation','During labor or delivery','Sudden hypoxia, collapse','Seizure may occur']],
  ['Two-phase response',['Pulmonary vasospasm first','Right heart strain follows','Then left heart failure','DIC often develops']],
  ['Recognition',['Diagnosis of exclusion','Abrupt breathlessness','Hypotension, cyanosis','Bleeding from DIC']]],
 'Collapse plus DIC in labor',
 ["Amniotic fluid embolism occurs when amniotic fluid and fetal material enter the maternal circulation, typically during labor or soon after delivery, through tears in uterine or cervical veins. It is rare but catastrophic. The presentation is abrupt: breathlessness, cyanosis, hypotension, seizure, or cardiac arrest in a previously stable laboring patient.",
  "The mechanism is less a simple mechanical blockage than an intense inflammatory and vasoactive response. Pulmonary vasospasm strains the right heart, then left heart failure and pulmonary edema may follow. At the same time, procoagulant material triggers disseminated intravascular clotting, so survivors of the initial collapse often bleed heavily from consumptive coagulopathy.",
  "There is no single confirmatory test in a living patient, so diagnosis rests on the clinical picture after excluding other causes of collapse. Management is supportive and urgent: oxygen, ventilation, vasopressors, correction of clotting with blood products, and rapid delivery if the fetus remains undelivered. Early recognition and resuscitation determine survival."]);

S('Chorioamnionitis','Infection of membranes and fluid',
 [['How infection starts',['Ascending vaginal bacteria','Prolonged membrane rupture','Long labor raises risk','Group B strep possible']],
  ['Mother and fetus',['Fever, fast pulse','Uterine tenderness','Foul amniotic fluid','Fetal tachycardia']],
  ['Why it matters',['Preterm labor trigger','Neonatal sepsis risk','Endometritis may follow','Antibiotics plus delivery']]],
 'Fever plus tender uterus: infection',
 ["Chorioamnionitis is infection and inflammation of the fetal membranes, amniotic fluid, and placenta, usually from bacteria ascending from the vagina. Prolonged rupture of membranes, long labor, and repeated examinations increase risk. Organisms are often polymicrobial, including group B streptococcus and Escherichia coli, which also threaten the newborn during delivery.",
  "The mother develops fever, rapid pulse, uterine tenderness, and sometimes foul-smelling fluid, while the fetus shows tachycardia. Inflammatory cytokines drive uterine contractions, so infection is also a major trigger of preterm labor and membrane rupture. Histology shows neutrophils infiltrating membranes and chorionic plate, confirming the inflammatory response after delivery.",
  "Treatment combines broad-spectrum antibiotics with delivery, because the infected intrauterine environment cannot be sterilized while pregnancy continues. Cesarean is reserved for obstetric indications rather than infection alone. Newborns need evaluation for sepsis and pneumonia, and mothers are watched for endometritis, since the same organisms can infect the uterine lining postpartum."]);

SC.push(CHECK(2,[
 ['Complete mole genome?','Entirely paternal, 46XX',"Checkpoint two. Pause and answer. First: what is the chromosome makeup of a complete hydatidiform mole, and is an embryo present in that type of molar pregnancy? The answer: the genome is entirely paternal, usually forty-six X X, and no embryo develops, unlike the triploid partial mole."],
 ['GTN followed by what?','Serial beta hCG levels',"Second: after evacuation of a molar pregnancy, what single blood test best detects persistent gestational trophoblastic neoplasia and tracks response to chemotherapy over time? The answer: serial beta h C G, because plateauing or rising levels signal persistent trophoblast while falling levels confirm treatment is working."],
 ['Collapse plus DIC?','Amniotic fluid embolism',"Third: during labor a patient suddenly becomes breathless and hypotensive, then develops disseminated clotting with heavy bleeding. Which rare obstetric catastrophe fits best? The answer: amniotic fluid embolism, where fetal material entering maternal circulation triggers cardiopulmonary collapse followed by consumptive coagulopathy and hemorrhage requiring urgent resuscitation and blood products."]]));

S('Intrauterine growth restriction','A fetus growing too slowly',
 [['Placental causes',['Uteroplacental insufficiency','Preeclampsia, hypertension','Infarcts reduce exchange','Abnormal Doppler flow']],
  ['Fetal and maternal',['Chromosomal disorders','Congenital infection','Smoking, poor nutrition','Severe maternal disease']],
  ['Consequences',['Stillbirth risk rises','Low oxygen reserve','Hypoglycemia at birth','Polycythemia possible']]],
 'Small fetus: ask why, not just how small',
 ["Intrauterine growth restriction means the fetus fails to reach its growth potential, often estimated below the tenth percentile for gestational age. The commonest pathway is uteroplacental insufficiency: diseased spiral arteries and placental infarcts reduce oxygen and nutrient transfer. Preeclampsia and chronic hypertension are frequent partners because they share that vascular pathology.",
  "Other causes act directly on the fetus or mother. Chromosomal disorders and congenital infections such as cytomegalovirus impair growth early and symmetrically, while smoking, poor nutrition, severe anemia, and maternal vascular disease restrict supply later. Timing and pattern help separate an intrinsically small healthy fetus from one that is truly starving.",
  "A growth-restricted fetus has little reserve, so labor contractions can provoke hypoxia, and stillbirth risk rises if placental function keeps failing. After birth, low glycogen stores cause hypoglycemia, chronic hypoxia may drive polycythemia, and temperature control is poor. Doppler studies of umbilical flow help time delivery before decompensation occurs."]);

S('Putting bleeding together','Timing and pain sort the cause',
 [['First trimester',['Ectopic pregnancy','Spontaneous abortion','Molar pregnancy','Check beta h C G']],
  ['Later pregnancy',['Previa: painless bleeding','Abruption: painful, tense','Accreta: delivery bleeding','Rupture: scar pain, shock']],
  ['Hypertension thread',['Preeclampsia, eclampsia','H E L L P syndrome','Abruption risk rises','Growth restriction too']]],
 'Pain, timing, tension: sort bleeding',
 ["Obstetric bleeding sorts first by timing. In the first trimester, think ectopic pregnancy, spontaneous abortion, and molar pregnancy, using beta h C G trends and ultrasound to locate the pregnancy and judge viability. Pain with a positive test and an empty uterus is ectopic until proved otherwise, because rupture can be rapidly fatal.",
  "Later in pregnancy, pain and uterine tone separate the major causes. Painless bleeding with a soft uterus suggests previa, painful bleeding with a tense uterus suggests abruption, and accreta declares itself when the placenta will not separate at delivery. Uterine rupture, usually through a prior scar, adds severe pain, fetal distress, and shock.",
  "Hypertension ties many threads together. Preeclampsia can progress to eclampsia or H E L L P syndrome, raises abruption risk, and starves the fetus into growth restriction. Seeing placenta as the common organ behind bleeding, hypertension, infection, and trophoblastic tumors turns a long list into one coherent story about implantation, vessels, and invasion."]);

SC.push({title:'Comparison: bleeding causes',steps:[
 "Compare the bleeding disorders by pain and uterine tone. Placenta previa bleeds painlessly with a soft uterus because the placenta covers the cervix. Abruption hurts, with a tense tender uterus and fetal distress, because blood separates the placenta and irritates the muscle. Those two bedside features separate them quickly.",
 "Accreta and ectopic pregnancy bleed at different moments. Ectopic bleeding is early, from a tube that ruptures in the first trimester. Accreta bleeding erupts at delivery when an abnormally adherent placenta cannot separate from a scarred uterus. Timing therefore matters as much as pain when sorting obstetric hemorrhage causes.",
 "Finally, remember what each condition threatens. Previa and abruption threaten fetal oxygenation, abruption adds disseminated clotting, accreta threatens massive surgical hemorrhage, and ruptured ectopic threatens hidden internal bleeding. Matching mechanism to moment guides imaging, blood preparation, and whether delivery, surgery, or methotrexate is the right response."],
 html:()=>TABLE('Obstetric bleeding compared',['Condition','Pain and uterus','Key clue'],
  [['Placenta previa','Painless, soft uterus','Covers cervical opening',0],['Abruption','Painful, tense uterus','Fetal distress, DIC risk',0],
   ['Ectopic pregnancy','Early unilateral pain','Empty uterus, positive hCG',1],['Accreta spectrum','Bleeds at delivery','Prior cesarean plus previa',1],
   ['Uterine rupture','Severe pain, shock','Prior scar, fetal distress',2],['Molar pregnancy','Early bleeding, nausea','Very high beta hCG',2]],
  'Pain, timing, tone sort the cause')});

SC.push({title:'Summary: gestational pathology',steps:[
 "Summarize implantation gone wrong. Ectopic pregnancy implants in the tube and may rupture, spontaneous abortion most often reflects embryonic chromosome errors, and accreta implants too deeply into a scarred uterus. Each is a disorder of where and how trophoblast anchors, and each announces itself through bleeding at a characteristic time.",
 "Next, summarize vessels and trophoblast growth. Preeclampsia, eclampsia, and H E L L P syndrome arise from shallow invasion and endothelial injury, while molar pregnancy and choriocarcinoma show trophoblast proliferating beyond control, tracked by beta h C G. Placental insufficiency links hypertension to abruption and intrauterine growth restriction in the fetus.",
 "Finally, keep the emergencies and infections ready. Amniotic fluid embolism collapses mother and clotting together during labor, and chorioamnionitis infects membranes, triggering preterm labor and neonatal sepsis. If you can explain each condition from implantation, vessels, invasion, or infection, you own this lesson rather than memorizing it."],
 html:()=>TABLE('Gestational pathology at a glance',['Piece','Mechanism','Clue'],
  [['Ectopic pregnancy','Tubal implantation','Pain, empty uterus',0],['Preeclampsia','Shallow invasion, sFlt-1','Hypertension, proteinuria',0],
   ['Previa / abruption','Low placenta / separation','Painless vs painful',1],['Accreta spectrum','Villi into myometrium','Scar plus previa',1],
   ['Mole / choriocarcinoma','Trophoblast overgrowth','High beta hCG',2],['IUGR','Placental insufficiency','Small fetus, Doppler',2]],
  'Implantation, vessels, invasion, infection')});

const Q=[
 {q:"What is the commonest site of ectopic pregnancy?",o:["Ampulla of the fallopian tube","Ovary","Cervix","Abdominal cavity","Cornual region of uterus"],a:0,w:"Most ectopic pregnancies implant in the fallopian tube, especially the ampulla; other sites are much less common."},
 {q:"What is the commonest cause of first-trimester spontaneous abortion?",o:["Embryonic chromosomal abnormality","Antiphospholipid syndrome","Uterine septum","Cervical insufficiency","Maternal hypothyroidism"],a:0,w:"Most early losses result from embryonic chromosome errors such as trisomies, with risk rising as maternal age increases."},
 {q:"Preeclampsia begins primarily with which placental defect?",o:["Shallow trophoblast invasion of spiral arteries","Placenta covering the cervix","Villi invading through myometrium","Ascending bacterial infection","Triploid fertilization"],a:0,w:"Shallow invasion leaves spiral arteries narrow, causing placental ischemia and release of antiangiogenic factors that injure maternal endothelium."},
 {q:"HELLP syndrome consists of hemolysis, elevated liver enzymes, and what?",o:["Low platelets","High platelets","Low blood pressure","Proteinuria alone","Seizures"],a:0,w:"HELLP stands for hemolysis, elevated liver enzymes, and low platelets, a severe form of preeclampsia-related endothelial injury."},
 {q:"Painless bright red third-trimester bleeding with a soft uterus suggests what?",o:["Placenta previa","Placental abruption","Uterine rupture","Chorioamnionitis","Ectopic pregnancy"],a:0,w:"Previa causes painless bleeding as the low-lying placenta separates from the stretching lower uterus; abruption is painful with a tense uterus."},
 {q:"Which combination most strongly predisposes to placenta accreta spectrum?",o:["Prior cesarean delivery with placenta previa","Prolonged rupture of membranes","Triploid conception","Chronic hypertension alone","Group B streptococcus colonization"],a:0,w:"A previa over a cesarean scar lacks normal decidua, so villi anchor into myometrium and cannot separate at delivery."},
 {q:"A complete hydatidiform mole typically has which genetic makeup?",o:["Entirely paternal genome, usually 46XX, no embryo","Triploid 69XXY with an embryo","Normal biparental 46XX with an embryo","Monosomy X with diffuse villous swelling","Entirely maternal genome with an embryo"],a:0,w:"Complete moles have only paternal chromosomes and no embryo; partial moles are triploid and may contain fetal tissue."},
 {q:"Choriocarcinoma is distinguished histologically by what feature?",o:["Trophoblast proliferation without chorionic villi","Diffuse swollen villi with cisterns","Neutrophils in fetal membranes","Villi invading bladder wall","Placental infarcts with fibrin"],a:0,w:"Choriocarcinoma consists of syncytiotrophoblast and cytotrophoblast without villi, invading vessels and spreading hematogenously, often to lung."},
 {q:"Sudden hypoxia, hypotension, and disseminated clotting during labor suggest what?",o:["Amniotic fluid embolism","Placenta previa","Complete mole","Chorioamnionitis","Threatened abortion"],a:0,w:"Amniotic fluid embolism causes abrupt cardiopulmonary collapse followed by consumptive coagulopathy during labor or soon after delivery."},
 {q:"Which finding best supports chorioamnionitis?",o:["Maternal fever with uterine tenderness and fetal tachycardia","Painless bleeding with soft uterus","Markedly elevated beta hCG with snowstorm ultrasound","Seizure with hypertension after 20 weeks","Small fetus with abnormal umbilical Doppler"],a:0,w:"Ascending membrane infection produces maternal fever and tachycardia, uterine tenderness, foul fluid, and fetal tachycardia."}
];
const V=[
 {t:"Missed period and shoulder pain",s:"A 29-year-old has six weeks of amenorrhea, spotting, left pelvic pain, fainting, and shoulder-tip pain. Blood pressure is 84/50 and beta hCG is positive; ultrasound shows free fluid and no intrauterine pregnancy.",q:"What is the most likely diagnosis?",o:["Ruptured tubal ectopic pregnancy","Threatened spontaneous abortion","Placenta previa","Complete hydatidiform mole","Chorioamnionitis"],a:0,w:["Pain, shock, positive hCG, empty uterus, and free fluid indicate ruptured ectopic pregnancy with internal bleeding.","Threatened abortion has a viable intrauterine pregnancy and does not cause hemorrhagic shock with free fluid.","Previa causes painless later-pregnancy bleeding, not first-trimester shock.","A mole causes high hCG and bleeding but not this rupture picture with free fluid and shoulder pain.","Chorioamnionitis causes fever and uterine tenderness, usually after membrane rupture."]},
 {t:"Headache and right upper pain",s:"At 34 weeks, a patient has blood pressure 168/112, headache, right upper abdominal pain, low platelets, elevated liver enzymes, and schistocytes on smear.",q:"What syndrome is present?",o:["HELLP syndrome with severe preeclampsia","Placenta accreta","Partial molar pregnancy","Amniotic fluid embolism","Intrauterine growth restriction alone"],a:0,w:["Hypertension with hemolysis, elevated liver enzymes, and low platelets defines HELLP in severe preeclampsia.","Accreta causes hemorrhage at delivery when placenta fails to separate, not this laboratory pattern.","Partial mole is an early triploid conception with focal villous swelling.","Amniotic fluid embolism causes sudden collapse and DIC during labor.","Growth restriction describes fetal size and does not explain maternal hemolysis and thrombocytopenia."]},
 {t:"Bleeding with a rigid uterus",s:"At 36 weeks, a hypertensive patient develops sudden painful vaginal bleeding, a tense tender uterus, and fetal heart rate decelerations.",q:"What is the most likely diagnosis?",o:["Placental abruption","Placenta previa","Ectopic pregnancy","Complete mole","Chorioamnionitis"],a:0,w:["Painful bleeding, tense uterus, hypertension, and fetal distress classic for premature placental separation.","Previa typically causes painless bleeding with a soft nontender uterus.","Ectopic pregnancy presents in the first trimester, not at 36 weeks.","Molar pregnancy presents early with very high hCG and grape-like villi.","Chorioamnionitis presents with fever, tenderness, and fetal tachycardia, not a rigid uterus with decelerations."]},
 {t:"Rising hCG after a mole",s:"Three months after evacuation of a complete mole, serial beta hCG first falls, then plateaus and rises. Chest imaging shows multiple nodules and the patient coughs blood.",q:"What is the most likely diagnosis?",o:["Gestational trophoblastic neoplasia, likely choriocarcinoma","New normal pregnancy","Placenta previa","Chorioamnionitis","Antiphospholipid syndrome"],a:0,w:["Rising hCG after a mole signals persistent trophoblastic neoplasia; lung metastases with hemoptysis fit choriocarcinoma.","A new pregnancy would not explain pulmonary nodules and hemoptysis after molar evacuation.","Previa is a placental location problem in an ongoing pregnancy.","Membrane infection does not cause rising hCG or lung nodules.","Antiphospholipid syndrome causes recurrent loss and thrombosis, not trophoblastic metastases."]}
];
ANIM.lesson({slug:"gestational-placental",audio:1,les:["p-pregnancy","p-obst"],title:"Gestational and placental pathology",
 crumb:"Pathology · Female genital and gestational",lede:"This lesson follows the placenta from implantation to delivery: ectopic pregnancy, pregnancy loss, preeclampsia and HELLP, bleeding from previa, abruption and accreta, molar pregnancy and choriocarcinoma, plus amniotic fluid embolism, chorioamnionitis, and growth restriction.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Ectopic pregnancy</td><td>Tubal ampulla commonest; rupture causes internal bleeding and shock</td></tr>
<tr><td>Spontaneous abortion</td><td>Mostly embryonic chromosomal errors; recurrent loss needs maternal workup</td></tr>
<tr><td>Preeclampsia / eclampsia</td><td>Shallow invasion, antiangiogenic factors, endothelial injury; seizure defines eclampsia</td></tr>
<tr><td>HELLP syndrome</td><td>Hemolysis, elevated liver enzymes, low platelets</td></tr>
<tr><td>Previa vs abruption</td><td>Painless soft uterus versus painful tense uterus with fetal distress</td></tr>
<tr><td>Accreta spectrum</td><td>Prior cesarean plus previa; villi into myometrium, hemorrhage at delivery</td></tr>
<tr><td>Molar pregnancy</td><td>Complete: paternal only, no embryo; partial: triploid, focal swelling</td></tr>
<tr><td>Choriocarcinoma / GTN</td><td>No villi, lung metastases, serial beta hCG guides chemotherapy</td></tr>
<tr><td>Amniotic fluid embolism</td><td>Sudden collapse in labor followed by DIC</td></tr>
<tr><td>Chorioamnionitis / IUGR</td><td>Ascending infection triggers preterm labor; insufficiency starves the fetus</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Pain sorts bleeding.</b> Painless and soft is previa; painful and tense is abruption.</div>
<div class="pearl"><b>hCG is the thread.</b> It locates ectopic risk and tracks molar disease to cure.</div>
<div class="pearl"><b>Placenta drives pressure.</b> Delivery treats preeclampsia because the diseased placenta is the source.</div></div>`,quiz:Q,cases:V});
