/* Animated lesson: Congenital and cystic kidney disease (MedPath Pathology). Original content. */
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

S('Renal agenesis and Potter','No kidneys, no urine, no amniotic fluid',
 [['Renal agenesis',['kidney never forms','unilateral: often silent','bilateral: lethal','ureteric bud failure']],
  ['Potter sequence',['low amniotic fluid','flattened face, low ears','limb contractures','underdeveloped lungs']],
  ['Why lungs fail',['fluid needed to grow','compression in uterus','pulmonary hypoplasia','main cause of death']]],
 'Potter sequence is compression from too little fluid',
 ["Renal agenesis means a kidney never forms during development, often because the ureteric bud fails to induce the surrounding tissue. One missing kidney is commonly silent, and the other kidney enlarges to compensate. When both kidneys are absent, the fetus makes almost no urine, so amniotic fluid falls severely before birth.",
  "The Potter sequence is the chain of changes caused by prolonged low amniotic fluid, whatever the underlying cause. Compression in the uterus flattens the face, pushes the ears low, and fixes the limbs in contractures. It is a sequence, not a single malformation, because one early problem produces many later deformations.",
  "The lungs are the critical issue in bilateral renal agenesis. Amniotic fluid and fetal breathing movements are needed for normal lung growth, so severe fluid loss causes pulmonary hypoplasia. A newborn may therefore die from respiratory failure even before kidney failure itself becomes the immediate problem."]);

S('Horseshoe and ectopic kidney','Kidneys in the wrong place or joined together',
 [['Horseshoe kidney',['lower poles fused','isthmus across midline','caught under aorta branch','often incidental finding']],
  ['What goes wrong',['poor drainage of urine','stones and infection','hydronephrosis risk','trauma more likely']],
  ['Ectopic kidney',['fails to ascend','pelvic kidney common','short ureter','may mimic pelvic mass']]],
 'Position problems mainly cause drainage problems',
 ["A horseshoe kidney forms when the lower poles of the two kidneys fuse across the midline, creating an isthmus of tissue. As the kidneys try to ascend, the isthmus catches beneath a branch of the aorta, so the joined kidney stays lower than normal. Many people never know they have it.",
  "The clinical importance of a horseshoe kidney is mainly drainage. Ureters may cross the isthmus awkwardly, so urine drains poorly and stasis develops. That predisposes to stones, urinary infection, and hydronephrosis, meaning dilation from backed up urine. The low, unprotected position also makes traumatic injury more likely than usual.",
  "An ectopic kidney is one that fails to ascend to its normal flank position and most often remains in the pelvis. Its ureter is short, and its blood supply may come from nearby pelvic vessels. It can be mistaken for a pelvic mass, and poor drainage again raises the risk of infection and stones."]);

S('ADPKD genetics','ADPKD: dominant cysts that enlarge both kidneys',
 [['Inheritance',['autosomal dominant','adult presentation','family history common','both kidneys involved']],
  ['Genes',['PKD1 most cases','PKD2 later, milder','polycystin proteins','cilia sensing defect']],
  ['Kidney picture',['many cysts, both sides','kidneys hugely enlarged','cysts from tubules','slow loss of function']]],
 'PKD1 is earlier and more severe than PKD2',
 ["Autosomal dominant polycystic kidney disease, shortened to A D P K D, is the common inherited cystic kidney disease of adults. Because inheritance is dominant, an affected parent passes the risk to about half of each child, so a family history is often present. Both kidneys develop many cysts over decades.",
  "Most cases come from mutations in P K D 1, and the rest mainly from P K D 2. These genes encode polycystin proteins involved in the primary cilium, a tiny sensing structure on tubule cells. When sensing fails, tubule cells proliferate and secrete fluid, so cysts form and steadily expand.",
  "Cysts arise from tubules throughout both kidneys and gradually replace working tissue, so the kidneys can become enormously enlarged and palpable. Kidney function usually declines slowly, often reaching failure in middle age. P K D 1 disease tends to progress earlier and faster than P K D 2 disease."]);

S('ADPKD beyond the kidney','ADPKD is a whole body disease, not just cysts',
 [['Blood vessels and heart',['berry aneurysm in brain','subarachnoid hemorrhage','mitral valve prolapse','hypertension early']],
  ['Other organs',['liver cysts common','pancreatic cysts possible','diverticula in colon','hernias more frequent']],
  ['Kidney symptoms',['flank pain','visible hematuria','cyst infection','stones also occur']]],
 'Ask about family deaths from brain hemorrhage',
 ["A D P K D also weakens blood vessel walls, so some patients develop a berry aneurysm, a small sac like bulge on a brain artery. Rupture causes subarachnoid hemorrhage, which is why a family history of sudden brain bleeding matters. Mitral valve prolapse is another recognized cardiac association in these patients.",
  "Cysts are not confined to the kidney in A D P K D. Liver cysts are very common and can enlarge the liver, although liver function is usually preserved. Pancreatic cysts, colonic diverticula, and abdominal hernias also occur more often, reflecting a wider connective tissue and epithelial problem.",
  "Hypertension often appears early in A D P K D, even before kidney function falls, and controlling it protects remaining kidney tissue. Patients may present with flank pain from an enlarging or bleeding cyst, visible hematuria, urinary infection, or stones. A painful infected cyst can be hard to distinguish from ordinary pyelonephritis."]);

S('ARPKD','ARPKD: the recessive childhood form with liver disease',
 [['Inheritance',['autosomal recessive','presents in childhood','parents usually carriers','PKHD1 gene defect']],
  ['Kidney picture',['tiny collecting duct cysts','enlarged echogenic kidneys','poor function early','Potter features possible']],
  ['Liver picture',['congenital hepatic fibrosis','portal hypertension','varices and splenomegaly','cholangitis risk']]],
 'ARPKD pairs childhood kidneys with hepatic fibrosis',
 ["Autosomal recessive polycystic kidney disease, shortened to A R P K D, presents in infancy or childhood rather than adult life. It is caused by defects in the P K H D 1 gene, encoding fibrocystin, another ciliary related protein. Parents are usually healthy carriers, so there may be no family history.",
  "In A R P K D the cysts are tiny dilations of collecting ducts, giving greatly enlarged, bright kidneys on ultrasound rather than a few large cysts. Severe cases produce little urine before birth, so Potter features and underdeveloped lungs can occur. Kidney failure may develop during childhood in many affected patients.",
  "The liver is central to A R P K D because congenital hepatic fibrosis develops alongside the kidney disease. Fibrosis around portal tracts causes portal hypertension, splenomegaly, and esophageal varices. Abnormal bile ducts also predispose to cholangitis, so fever with right upper abdominal pain needs urgent assessment in these children."]);

SC.push(CHECK(1,[
 ['Bilateral agenesis: lethal why?','Pulmonary hypoplasia',"Checkpoint one. Pause and answer. First: why is bilateral renal agenesis lethal at birth? The answer: prolonged low amniotic fluid causes pulmonary hypoplasia, so the newborn cannot breathe adequately. The flattened face and contractures are the visible Potter sequence, but the lungs decide survival in the first minutes after delivery."],
 ['Horseshoe kidney: main risk?','Stones and infection',"Second: what problems does a horseshoe kidney mainly cause? The answer: poor urinary drainage, leading to stones, infection, and hydronephrosis. The fused lower poles and low position are the anatomy, but stasis of urine is what usually brings the patient to medical attention in adult life."],
 ['ADPKD berry aneurysm risk?','Subarachnoid hemorrhage',"Third: what dangerous complication links A D P K D with the brain? The answer: a berry aneurysm that can rupture and cause subarachnoid hemorrhage. Remember also liver cysts, mitral valve prolapse, early hypertension, flank pain, and hematuria as part of the same inherited disease process."]]));

S('Medullary sponge kidney','Medullary sponge kidney: dilated ducts, stones, infection',
 [['The lesion',['dilated collecting ducts','medulla looks spongy','small cystic spaces','usually both kidneys']],
  ['Clinical pattern',['calcium stones','recurrent infection','hematuria episodes','often found in adults']],
  ['Function',['kidney function preserved','not progressive failure','treat stones, infection','hydrate well']]],
 'Sponge kidney causes stones, not kidney failure',
 ["Medullary sponge kidney is a developmental dilation of the collecting ducts within the renal medulla, the inner part of the kidney. The dilated ducts form small cystic spaces, giving a spongy appearance on imaging. It usually affects both kidneys and is often discovered in adults during investigation for stones.",
  "Urine stagnates inside those dilated medullary ducts, and calcium salts precipitate there, so kidney stones are the hallmark complication. Recurrent urinary tract infection and episodes of hematuria also occur, sometimes when a stone passes. Flank pain in this condition is usually stone pain rather than cyst expansion.",
  "Unlike the polycystic diseases, medullary sponge kidney does not usually destroy kidney function or progress to kidney failure. Management focuses on preventing stones with good hydration, treating infections promptly, and dealing with obstructing stones. The key distinction is a medullary drainage problem rather than widespread cortical cyst replacement."]);

S('Acquired cystic disease','Dialysis kidneys grow cysts, and cancer risk rises',
 [['Setting',['long term dialysis','shrunken failed kidneys','many small cysts','acquired, not inherited']],
  ['Why it matters',['bleeding into cysts','pain and hematuria','renal cell carcinoma','risk rises with time']],
  ['Action',['image native kidneys','watch for solid masses','screen long dialysis','transplant assessment']]],
 'Acquired cysts on dialysis mean watch for RCC',
 ["Acquired cystic kidney disease develops in kidneys that have failed, especially after years on dialysis. The native kidneys are usually small and scarred, yet they develop numerous cysts over time. This is an acquired response to chronic kidney failure, not an inherited polycystic disease, and family members are not at risk.",
  "The important danger is malignant change: acquired cystic disease carries an increased risk of renal cell carcinoma, shortened to R C C. Cysts can also bleed, causing pain and hematuria that may mimic cancer. Risk rises with longer duration of dialysis, so time on dialysis is part of the history.",
  "Because the native kidneys still matter, imaging them remains worthwhile in long term dialysis patients, particularly when hematuria or a solid mass appears. A solid enhancing lesion should never be dismissed as just another cyst. This vigilance also matters during transplant assessment, when an occult kidney cancer would change management."]);

S('Simple cysts','Simple cysts: common, benign, usually left alone',
 [['Appearance',['single or few cysts','thin smooth wall','clear fluid inside','no solid component']],
  ['Who gets them',['increasing with age','often incidental scan','usually no symptoms','function normal']],
  ['When to worry',['thick wall or septa','solid enhancing nodule','rapid growth','needs specialist review']]],
 'A truly simple cyst needs no treatment',
 ["Simple renal cysts are fluid filled sacs with a thin smooth wall and clear fluid, and they become increasingly common with age. They are usually found incidentally on ultrasound or cross sectional imaging done for another reason. A single cyst, or a few cysts, with normal kidney size is typical.",
  "Most simple cysts cause no symptoms and do not impair kidney function, so they need no treatment and often no follow up. Occasionally a large cyst causes flank discomfort, or bleeding into a cyst causes sudden pain and hematuria. Even then, the underlying lesion remains benign in the great majority.",
  "Concern arises when a cyst is not simple: a thick wall, multiple septa, calcification, or a solid enhancing nodule raises the possibility of cystic renal cell carcinoma. Those features need specialist imaging review rather than reassurance. The distinction between simple and complex cysts is therefore a practical safety point."]);

S('Von Hippel-Lindau','Von Hippel-Lindau: cysts plus clear cell cancer',
 [['Inheritance',['autosomal dominant','VHL tumor suppressor','young adult tumors','many organs involved']],
  ['Tumor triad to recall',['clear cell RCC','cerebellar hemangioblastoma','pheochromocytoma']],
  ['Cysts and screening',['kidney and pancreas cysts','retinal hemangioblastoma','lifelong surveillance','family screening']]],
 'VHL links cysts, hemangioblastoma, pheochromocytoma',
 ["Von Hippel Lindau disease, shortened to V H L, is an autosomal dominant condition caused by loss of a tumor suppressor gene. Without that brake, cells behave as if oxygen is low and switch on growth and blood vessel signals. Tumors therefore appear in several organs, often beginning in young adult life.",
  "Three tumors define the classic V H L picture: clear cell renal cell carcinoma in the kidney, hemangioblastoma in the cerebellum or retina, and pheochromocytoma in the adrenal medulla. Kidney cancers in V H L are often multiple and bilateral, unlike a single sporadic tumor in an older patient.",
  "Patients with V H L also develop cysts in the kidneys and pancreas, so cysts in a young person with a family history should prompt thought. Because new tumors keep arising, lifelong surveillance imaging and eye checks are needed, and relatives should be offered genetic screening before symptoms appear."]);

S('Reading the cyst pattern','Age and pattern separate the cystic diseases',
 [['Child with big kidneys',['think ARPKD','check liver fibrosis','Potter features possible','recessive inheritance']],
  ['Adult, family history',['think ADPKD','liver cysts, aneurysm','hypertension, hematuria','dominant inheritance']],
  ['Other patterns',['stones: sponge kidney','dialysis: acquired cysts','single cyst: simple cyst']]],
 'Ask age, family, dialysis, and stone history',
 ["Pattern recognition starts with age. A baby or child with huge kidneys and liver fibrosis points to A R P K D, especially with Potter features at birth. An adult with enlarged cystic kidneys and an affected parent points to A D P K D, where liver cysts and berry aneurysms complete the picture.",
  "Other histories redirect you quickly. Recurrent calcium stones with medullary changes suggest medullary sponge kidney, while years of dialysis with small cystic native kidneys suggest acquired cystic disease and its cancer risk. A single thin walled cyst in an older adult is most often simply a benign simple cyst.",
  "Young onset multiple tumors change the frame again: bilateral clear cell kidney cancers with hemangioblastoma or pheochromocytoma mean von Hippel Lindau disease until proven otherwise. So four questions sort most cases: how old, what family history, any dialysis, and are stones or tumors part of the story."]);

SC.push(CHECK(2,[
 ['Sponge kidney hallmark?','Calcium stones',"Checkpoint two. Pause and answer. First: what is the hallmark complication of medullary sponge kidney? The answer: calcium stones from stagnant urine in dilated medullary collecting ducts, with recurrent infection and hematuria. Kidney function is usually preserved, unlike the inherited polycystic kidney diseases described earlier in this lesson."],
 ['Dialysis cysts: feared risk?','Renal cell carcinoma',"Second: why do acquired cysts in dialysis kidneys matter? The answer: they carry an increased risk of renal cell carcinoma, and bleeding cysts can cause pain and hematuria. A solid mass in a native kidney on dialysis must never be dismissed as a simple cyst."],
 ['VHL tumor triad?','RCC, hemangioblastoma, pheo',"Third: name the von Hippel Lindau tumor triad. The answer: clear cell renal cell carcinoma, hemangioblastoma of cerebellum or retina, and pheochromocytoma. Kidney and pancreatic cysts accompany the tumors, and lifelong surveillance plus family screening are essential parts of long term care for every affected patient."]]));

S('Complications across diseases','Pain, blood, infection: reading cyst complications',
 [['Flank pain',['cyst bleeding','cyst expansion','passing a stone','infected cyst']],
  ['Hematuria',['cyst rupture to urine','stone trauma','tumor in acquired cysts','needs evaluation']],
  ['Fever',['cyst infection','pyelonephritis','cholangitis in ARPKD','sepsis risk']]],
 'Same symptoms, different source: locate the lesion',
 ["Flank pain in cystic kidney disease has several sources, and separating them matters. A cyst that bleeds or expands causes dull or sudden pain, while a passing stone causes severe colicky pain radiating to the groin. In A D P K D and sponge kidney alike, asking about pain character narrows the cause.",
  "Hematuria occurs when a cyst ruptures into the urinary tract, when a stone injures the lining, or when a tumor develops in acquired cystic disease or von Hippel Lindau disease. Blood in the urine should never be attributed to cysts without evaluation, because cancer can hide among benign cysts.",
  "Fever points to infection, but the site differs by disease. An infected cyst in A D P K D may not respond like ordinary pyelonephritis because antibiotics penetrate cysts poorly. In A R P K D, fever may instead be cholangitis from abnormal bile ducts, which is an emergency in a child."]);

S('Management principles','Protect function, control pressure, watch for cancer',
 [['Slow progression',['control hypertension','avoid kidney toxins','treat infection early','specialist follow up']],
  ['Family and genetics',['screen relatives','counsel inheritance','image at risk adults','aneurysm history']],
  ['Cancer vigilance',['solid mass is warning','dialysis kidneys','VHL surveillance','complex cyst review']]],
 'Treat pressure, screen family, respect solid masses',
 ["There is no cure that removes established cysts in the inherited diseases, so care focuses on slowing progression. Controlling hypertension is the single most important everyday measure, alongside avoiding kidney damaging drugs where possible and treating infections early. Specialist follow up tracks kidney function, cyst burden, and complications over time.",
  "Because A D P K D and von Hippel Lindau disease are dominant, relatives deserve screening and genetic counseling before symptoms force the issue. A family history of subarachnoid hemorrhage should prompt discussion of brain aneurysm screening in A D P K D. In recessive A R P K D, counseling focuses on carrier parents.",
  "Across all these conditions, a solid enhancing mass is the finding that changes everything, whether in a dialysis kidney, a complex cyst, or von Hippel Lindau surveillance. Cysts themselves are usually watched; solid tissue is investigated. Holding that distinction prevents both unnecessary alarm and dangerous reassurance."]);

SC.push({title:'Comparing cystic diseases',steps:[
 "This comparison table lines up the main cystic conditions by inheritance, age, and the clue that separates them. A D P K D is dominant and adult, A R P K D is recessive and childhood with liver fibrosis, and sponge kidney is a medullary stone forming condition rather than a failure causing disease.",
 "Notice how the non cystic clues do the diagnostic work: berry aneurysm and liver cysts for A D P K D, portal hypertension for A R P K D, calcium stones for sponge kidney, and years of dialysis for acquired cysts. Simple cysts and von Hippel Lindau disease sit at opposite ends of concern.",
 "Use the table in reverse at the bedside. Start from the clue in front of you, such as stones, dialysis, a brain tumor, or an affected parent, and read across to the disease it predicts. That habit turns a long list of cystic conditions into a short, testable differential diagnosis."],
 html:()=>TABLE('Cystic diseases compared',['Disease','Pattern','Separating clue'],
  [['ADPKD','dominant, adult','berry aneurysm, liver cysts',0],['ARPKD','recessive, childhood','hepatic fibrosis, Potter',0],
   ['Sponge kidney','medullary ducts dilated','calcium stones, infection',1],['Acquired cystic','years on dialysis','renal cell carcinoma risk',1],
   ['Simple cyst','single, older adult','thin wall, leave alone',2],['Von Hippel-Lindau','dominant, young tumors','hemangioblastoma, pheo',2]],
  'Age plus clue names the cystic disease')});
SC.push({title:'Summary: congenital cystic',steps:[
 "To summarize, developmental errors give the first group: renal agenesis with the Potter sequence, horseshoe kidney with drainage problems, and ectopic kidney that fails to ascend. In each case the anatomy is only half the story; fluid loss, stasis, or position explains the clinical consequences that follow.",
 "The inherited cystic diseases split by age and inheritance: dominant A D P K D in adults with berry aneurysms, liver cysts, mitral valve prolapse, hypertension, and hematuria, and recessive A R P K D in children with hepatic fibrosis. Sponge kidney adds stones, while dialysis acquired cysts add cancer risk.",
 "Finish with the two judgment calls: a truly simple cyst needs no treatment, but a solid mass, a complex cyst, or von Hippel Lindau tumors need action. Ask age, family history, dialysis, and stone history, and most cystic kidney presentations sort themselves into the right diagnosis."],
 html:()=>TABLE('Congenital cystic at a glance',['Piece','Mechanism','Clue'],
  [['Renal agenesis','no urine, low fluid','Potter face, lung failure',0],['Horseshoe kidney','fused lower poles','stones, infection, trauma',0],
   ['ADPKD','PKD1 or PKD2, cilia','aneurysm, liver cysts',1],['ARPKD','recessive, collecting ducts','hepatic fibrosis, child',1],
   ['Sponge / acquired','stasis / dialysis change','stones / cancer risk',2],['Simple cyst / VHL','benign sac / tumor gene','leave alone / triad',2]],
  'Age, family, dialysis, stones: sort the cysts')});

const Q=[
 {q:"A newborn with bilateral renal agenesis dies shortly after birth. The immediate cause is most likely:",o:["Pulmonary hypoplasia from prolonged low amniotic fluid","Severe hyperkalemia from absent kidneys","Uncontrolled hypertension","Massive proteinuria","Severe anemia"],a:0,w:"Bilateral agenesis causes little fetal urine, severe oligohydramnios, and pulmonary hypoplasia; respiratory failure is the immediate lethal problem in the Potter sequence."},
 {q:"Which feature belongs to the Potter sequence?",o:["Flattened face with low-set ears and limb contractures","Polydactyly with cleft palate","Webbed neck with shield chest","Macroglossia with omphalocele","Single palmar crease"],a:0,w:"Potter sequence is compression deformation from low amniotic fluid: flattened facies, low ears, contractures, and lung hypoplasia."},
 {q:"A horseshoe kidney is most predisposed to which complication?",o:["Stones and urinary infection from poor drainage","Clear cell renal cell carcinoma in childhood","Nephrotic syndrome","Renal vein thrombosis","Membranous nephropathy"],a:0,w:"Fusion and abnormal ureteric course impair drainage, causing stasis, stones, infection, and hydronephrosis."},
 {q:"Most cases of autosomal dominant polycystic kidney disease are caused by mutations in:",o:["PKD1","PKHD1","VHL","WT1","APOL1"],a:0,w:"PKD1 accounts for most ADPKD and progresses earlier; PKD2 is the other main gene, while PKHD1 causes ARPKD."},
 {q:"An ADPKD patient dies suddenly from subarachnoid hemorrhage. The underlying lesion is:",o:["A ruptured berry aneurysm","A ruptured liver cyst","Mitral valve prolapse with embolism","A bleeding renal cyst","A ruptured pancreatic cyst"],a:0,w:"ADPKD is associated with intracranial berry aneurysms, whose rupture causes subarachnoid hemorrhage."},
 {q:"Which extrarenal finding is common in ADPKD?",o:["Liver cysts","Congenital hepatic fibrosis with portal hypertension","Cerebellar hemangioblastoma","Pheochromocytoma","Retinal hemangioblastoma"],a:0,w:"Liver cysts are very common in ADPKD; hepatic fibrosis points to ARPKD and hemangioblastoma or pheochromocytoma to VHL."},
 {q:"A child with enlarged echogenic kidneys and congenital hepatic fibrosis most likely has:",o:["Autosomal recessive polycystic kidney disease","Autosomal dominant polycystic kidney disease","Medullary sponge kidney","Acquired cystic kidney disease","Horseshoe kidney"],a:0,w:"ARPKD presents in childhood with collecting duct dilation and congenital hepatic fibrosis causing portal hypertension."},
 {q:"Medullary sponge kidney most characteristically causes:",o:["Calcium kidney stones and recurrent infection","Rapid progression to kidney failure","Berry aneurysms","Bilateral clear cell carcinoma","Pulmonary hypoplasia"],a:0,w:"Dilated medullary collecting ducts cause urinary stasis, calcium stones, infection, and hematuria, with function usually preserved."},
 {q:"Acquired cystic kidney disease in a long-term dialysis patient chiefly raises the risk of:",o:["Renal cell carcinoma","Berry aneurysm rupture","Hepatic fibrosis","Mitral valve prolapse","Hepatic fibrosis"],a:0,w:"Cysts developing in failed native kidneys on dialysis carry increased renal cell carcinoma risk, rising with dialysis duration."},
 {q:"Bilateral clear cell renal carcinoma with cerebellar hemangioblastoma and pheochromocytoma indicates:",o:["Von Hippel-Lindau disease","ADPKD","ARPKD","Medullary sponge kidney","Simple renal cyst"],a:0,w:"VHL tumor suppressor loss causes clear cell RCC, hemangioblastomas, pheochromocytoma, and renal or pancreatic cysts."}
];
const V=[
 {t:"Sudden headache in ADPKD",s:"A 38-year-old man with autosomal dominant polycystic kidney disease and hypertension develops a sudden thunderclap headache and neck stiffness. His father died suddenly at 45. Imaging shows subarachnoid blood.",q:"What lesion most likely ruptured?",o:["Intracranial berry aneurysm","Liver cyst","Renal cyst","Mitral valve vegetation","Colonic diverticulum"],a:0,w:["ADPKD weakens cerebral arteries and is associated with berry aneurysms that rupture into the subarachnoid space.","Liver cysts are common in ADPKD but do not cause subarachnoid hemorrhage.","A bleeding renal cyst causes flank pain and hematuria, not thunderclap headache.","Mitral valve prolapse occurs in ADPKD, but vegetation is not the described lesion.","Colonic diverticula occur in ADPKD but cannot cause subarachnoid blood."]},
 {t:"Child with big kidneys and varices",s:"A 6-year-old girl has enlarged echogenic kidneys, declining kidney function, splenomegaly, and esophageal varices. Her parents are healthy. Liver biopsy shows congenital hepatic fibrosis.",q:"What is the diagnosis?",o:["Autosomal recessive polycystic kidney disease","Autosomal dominant polycystic kidney disease","Medullary sponge kidney","Simple renal cysts","Horseshoe kidney"],a:0,w:["Childhood presentation, collecting duct dilation, and congenital hepatic fibrosis with portal hypertension define ARPKD.","ADPKD is dominant and adult onset, with liver cysts rather than hepatic fibrosis.","Sponge kidney causes medullary stones in adults, not childhood liver fibrosis.","Simple cysts are incidental benign lesions of older adults.","Horseshoe kidney causes drainage problems, not hepatic fibrosis or varices."]},
 {t:"Stones again and again",s:"A 34-year-old woman has recurrent calcium kidney stones, two urinary infections, and intermittent hematuria. Imaging shows dilated medullary collecting ducts in both kidneys. Kidney function is normal.",q:"What condition best fits?",o:["Medullary sponge kidney","ARPKD","Acquired cystic kidney disease","Von Hippel-Lindau disease","ADPKD"],a:0,w:["Dilated medullary ducts with stasis cause calcium stones, infection, and hematuria while function is preserved.","ARPKD presents in childhood with hepatic fibrosis and progressive failure.","Acquired cystic disease requires failed kidneys, usually on dialysis.","VHL causes tumors such as clear cell RCC and hemangioblastoma, not isolated medullary stone disease.","ADPKD gives large bilateral cortical cysts and family history, not isolated medullary duct dilation."]},
 {t:"Mass in a dialysis kidney",s:"A 58-year-old man on dialysis for nine years develops hematuria. Imaging of his small native kidneys shows many cysts and one solid enhancing mass.",q:"What is the greatest concern?",o:["Renal cell carcinoma arising in acquired cystic disease","A simple cyst that needs no follow-up","Berry aneurysm rupture","Congenital hepatic fibrosis","Medullary sponge kidney"],a:0,w:["Long-term dialysis acquired cystic disease increases RCC risk, and a solid enhancing mass must be investigated.","A solid mass is by definition not a simple cyst and cannot be dismissed.","Berry aneurysms belong to ADPKD, not dialysis acquired cysts.","Hepatic fibrosis is the liver lesion of ARPKD in childhood.","Sponge kidney is a medullary stone condition in functioning kidneys, not dialysis kidneys."]}
];
ANIM.lesson({slug:"congenital-cystic-kidney",audio:1,les:["p-renaldev"],title:"Congenital and cystic kidney disease",
 crumb:"Pathology · Kidney and urinary tract",lede:"Developmental kidney errors and cystic diseases sorted by age and pattern: renal agenesis with the Potter sequence, horseshoe and ectopic kidney, ADPKD and ARPKD, medullary sponge kidney, acquired cysts on dialysis, simple cysts, and von Hippel-Lindau disease.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Renal agenesis</td><td>Bilateral: no urine, low fluid, Potter sequence, lethal lung hypoplasia</td></tr>
<tr><td>Horseshoe kidney</td><td>Fused lower poles, low position; poor drainage, stones, infection</td></tr>
<tr><td>Ectopic kidney</td><td>Fails to ascend, often pelvic; may mimic a pelvic mass</td></tr>
<tr><td>ADPKD</td><td>Dominant, PKD1/PKD2; berry aneurysm, liver cysts, mitral prolapse</td></tr>
<tr><td>ARPKD</td><td>Recessive, childhood; collecting duct cysts, hepatic fibrosis</td></tr>
<tr><td>Medullary sponge</td><td>Dilated medullary ducts; calcium stones, infection, function kept</td></tr>
<tr><td>Acquired cystic</td><td>Years on dialysis; increased renal cell carcinoma risk</td></tr>
<tr><td>Simple cyst</td><td>Thin wall, clear fluid, older adult; usually leave alone</td></tr>
<tr><td>Von Hippel-Lindau</td><td>Clear cell RCC, hemangioblastoma, pheochromocytoma, cysts</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Age sorts cysts.</b> Child plus liver fibrosis is ARPKD; adult plus family history is ADPKD.</div>
<div class="pearl"><b>Solid beats cystic.</b> A solid enhancing mass in any cystic kidney needs investigation, never reassurance.</div>
<div class="pearl"><b>Ask four questions.</b> Age, family history, dialysis, and stones separate most cystic kidney diseases.</div></div>`,quiz:Q,cases:V});
