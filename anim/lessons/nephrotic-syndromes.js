/* Animated lesson: Nephrotic syndromes (MedPath Pathology). Original content. */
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

S('The nephrotic picture','Heavy protein loss defines the syndrome',
 [['Proteinuria',['Over 3.5 grams per day','in adults, mostly albumin','foamy urine is common','dipstick strongly positive']],
  ['Low albumin, edema',['Hypoalbuminemia follows','oncotic pressure falls','periorbital swelling early','then legs, ascites, effusions']],
  ['High lipids',['Liver makes more lipid','cholesterol and triglycerides','rise in the blood','fat also appears in urine']]],
 'Proteinuria drives every other feature',
 ["Nephrotic syndrome begins when the glomerular filter leaks protein faster than the body can replace it. In adults, proteinuria over three point five grams per day is the defining threshold, and most of that protein is albumin. Patients often notice foamy urine long before anyone measures the exact daily amount.",
  "As albumin is lost, blood albumin falls, a state called hypoalbuminemia, and the oncotic pressure that holds fluid inside vessels drops with it. Fluid escapes into tissues, producing soft pitting edema. Loose tissue around the eyes swells first, especially on waking, and dependent legs, ascites, and pleural effusions can follow.",
  "The liver senses low albumin and increases production of many proteins, including lipoproteins, so cholesterol and triglycerides rise and hyperlipidemia becomes part of the classic picture. The full pattern is heavy proteinuria, hypoalbuminemia, edema, and hyperlipidemia, with lipid also spilling into the urine as we will see next."]);

S('A broken glomerular filter','Podocyte injury opens the filter',
 [['Normal barrier',['Fenestrated endothelium','basement membrane mesh','podocyte foot processes','size and charge selectivity']],
  ['What goes wrong',['Foot processes flatten','slit diaphragms are lost','negative charge is reduced','albumin slips through']],
  ['Why albumin first',['Albumin is small and','negatively charged','it escapes earliest','larger proteins follow later']]],
 'Most causes injure the podocyte',
 ["A healthy glomerulus filters water and small solutes while holding back cells and most plasma protein. Three layers do the work: fenestrated endothelium, the basement membrane, and podocytes whose interlocking foot processes form narrow slits. Together they select by both size and electrical charge, keeping albumin in blood.",
  "In nephrotic diseases the podocyte is usually the main victim. Its foot processes flatten and spread out, a change called effacement, slit diaphragms disappear, and the negative charge that repels albumin is reduced. The barrier becomes leaky, and albumin pours into the urinary space in gram quantities each day.",
  "Albumin escapes first because it is relatively small and strongly negatively charged, so loss of charge selectivity hits it hardest. When injury is mild, mainly albumin is lost and proteinuria is selective. With deeper structural damage, larger proteins such as immunoglobulins also escape, and proteinuria becomes nonselective and harder to reverse."]);

S('Edema, lipids and urine fat','Sodium retention deepens the swelling',
 [['Edema mechanism',['Low oncotic pressure','kidney retains sodium','aldosterone often rises','weight climbs quickly']],
  ['Hyperlipidemia',['Hepatic lipoprotein output','rises with albumin loss','LDL and triglycerides up','long term vascular risk']],
  ['Lipiduria',['Oval fat bodies in urine','fatty casts form','Maltese crosses in','polarized light']]],
 'Fatty casts mark nephrotic urine',
 ["Edema is not explained by low oncotic pressure alone. The kidney itself retains sodium, partly through aldosterone and partly through direct tubular effects of proteinuria, so total body salt and water expand. That is why weight can climb several kilograms in days and why diuretics must remove sodium, not just water.",
  "Hyperlipidemia follows the same hepatic response that tries to replace lost albumin. The liver increases lipoprotein production while clearance of lipid particles falls, so low density lipoprotein and triglycerides rise together. If proteinuria persists for years, this lipid burden adds to cardiovascular risk on top of the kidney disease itself.",
  "Filtered lipid is taken up by tubular cells and shed into urine, producing lipiduria. Under the microscope there are oval fat bodies, which are lipid filled tubular cells, and fatty casts formed inside tubules. Under polarized light the lipid droplets show Maltese crosses, a classic clue pointing to nephrotic syndrome."]);

S('Clots and infections','Lost protective proteins cause harm',
 [['Hypercoagulability',['Antithrombin lost in urine','clotting factors rise','platelets more reactive','venous clots predominate']],
  ['Renal vein thrombosis',['Flank pain, hematuria','sudden worsening function','classic in membranous','disease, watch closely']],
  ['Infection risk',['Immunoglobulin G lost','complement factors lost','pneumococcus is feared','peritonitis in children']]],
 'Think clot and infection in relapse',
 ["Protein loss is not selective for albumin alone. Antithrombin, a natural anticoagulant, escapes in urine while the liver overproduces fibrinogen and other clotting factors, and platelets become more reactive. The result is hypercoagulability, a tendency to form venous clots in legs, lungs, and even the renal veins themselves.",
  "Renal vein thrombosis is the signature clot of nephrotic syndrome and is especially associated with membranous nephropathy. It may present with flank pain, visible hematuria, and a sudden drop in kidney function, or it may be silent. Any abrupt deterioration in a nephrotic patient should prompt imaging of the renal veins.",
  "Protective immune proteins are lost as well. Immunoglobulin G and complement factors fall, weakening opsonization of encapsulated bacteria. Children with minimal change disease classically risk pneumococcal peritonitis, and adults face pneumonia and cellulitis in edematous skin. Vaccination and early treatment of infection are important parts of long term care."]);

S('Nephrotic or nephritic','Bland sediment points one way',
 [['Nephrotic clues',['Heavy proteinuria','bland urine sediment','oval fat bodies','normal blood pressure often']],
  ['Nephritic clues',['Red cell casts','dysmorphic red cells','hypertension, oliguria','inflammation dominates']],
  ['First steps',['Quantify urine protein','check albumin, lipids','search secondary causes','biopsy most adults']]],
 'Protein quantity separates the patterns',
 ["The urine sediment helps separate nephrotic from nephritic disease. Nephrotic urine is relatively bland, with few cells, because the problem is a leaky barrier rather than glomerular inflammation. Fatty casts and oval fat bodies appear instead, blood pressure is often normal, and protein loss dominates the clinical picture.",
  "Nephritic syndrome looks different because inflamed glomeruli bleed. Red cell casts and dysmorphic red cells fill the sediment, urine output falls, blood pressure rises, and proteinuria is usually milder. Some diseases overlap both patterns, so the sediment guides thinking but never replaces measuring protein and examining tissue when needed.",
  "Initial evaluation quantifies proteinuria with a urine protein to creatinine ratio or timed collection, then checks albumin, lipids, kidney function, and glucose. Clinicians search for secondary causes such as diabetes, infection, malignancy, and drugs. Most adults need a kidney biopsy, while typical childhood cases are treated first without one."]);
SC.push(CHECK(1,[
 ['Protein threshold in adults?','Over 3.5 grams per day',"Checkpoint one. Pause and answer. First: what daily protein loss defines nephrotic syndrome in adults? The answer: proteinuria over three point five grams per day, mostly albumin, accompanied by hypoalbuminemia, edema, and hyperlipidemia in the classic full picture of the syndrome. That threshold separates nephrotic range loss from milder proteinuria seen in many other kidney conditions."],
 ['Which clot is classic?','Renal vein thrombosis',"Second: which thrombosis is the signature clot, especially in membranous nephropathy? The answer: renal vein thrombosis, driven by urinary loss of antithrombin and increased hepatic production of clotting factors, sometimes presenting with flank pain, hematuria, and worsening kidney function. Anticoagulation decisions balance this clotting risk against bleeding risk in each individual patient carefully."],
 ['What casts suggest fat?','Fatty casts, oval fat bodies',"Third: which urine findings show lipid spilling into the urine? The answer: lipiduria with oval fat bodies and fatty casts, whose lipid droplets form Maltese crosses under polarized light, reflecting filtered lipid taken up and shed by tubular cells. Their presence strongly supports nephrotic syndrome rather than an inflammatory nephritic process with bleeding."]]));

S('Minimal change disease','The childhood classic, steroid responsive',
 [['Who gets it',['Commonest in children','peak age two to six','also adults sometimes','linked to N S A I D use']],
  ['Biopsy findings',['Light microscopy normal','no immune deposits','electron microscopy shows','foot process effacement']],
  ['Course',['Steroid responsive','remission usually rapid','relapses are common','prognosis generally good']]],
 'Normal light microscopy, sick podocytes',
 ["Minimal change disease is the commonest cause of nephrotic syndrome in children, typically between two and six years of age, though adults can develop it too. In adults and older patients, nonsteroidal anti inflammatory drugs, spelled N S A I D, are an important trigger, as are some lymphomas such as Hodgkin disease.",
  "The biopsy explains the name. Light microscopy looks almost normal and immunofluorescence shows no immune deposits, so nothing dramatic is seen at first glance. Electron microscopy tells the real story: podocyte foot processes are diffusely effaced, flattened over the basement membrane, which is exactly the lesion that lets albumin escape.",
  "The disease is famously steroid responsive, and most children enter remission within weeks of corticosteroid therapy, which is why biopsy is often deferred in typical childhood cases. Relapses are common, sometimes after infections, but long term kidney prognosis is generally good because scarring is minimal if remissions are achieved."]);

S('Focal segmental sclerosis','Scarring in some glomeruli, some segments',
 [['Pattern of injury',['Focal: some glomeruli','segmental: part of tuft','sclerosis and hyalinosis','podocyte loss drives it']],
  ['Associations',['H I V infection','heroin use historically','A P O L 1 risk variants','obesity, hyperfiltration']],
  ['Course',['Often steroid resistant','proteinuria persists','progresses to kidney','failure in many cases']]],
 'F S G S scars where podocytes are lost',
 ["Focal segmental glomerulosclerosis, or F S G S, describes a pattern rather than one disease. Focal means only some glomeruli are affected, and segmental means only part of each affected tuft is scarred. Podocytes are lost, the bare basement membrane sticks to Bowmans capsule, and that segment gradually turns to scar.",
  "Associations are heavily tested. F S G S occurs with H I V infection, historically with heroin use, and with high risk variants of the A P O L 1 gene that raise risk in people of African ancestry. Obesity and reduced kidney mass cause hyperfiltration injury, producing secondary forms with enlarged glomeruli.",
  "Unlike minimal change disease, F S G S is often steroid resistant, proteinuria persists, and many patients progress toward kidney failure over years. Because early biopsy samples may miss the focal scars, a normal looking sample does not exclude it. Controlling blood pressure and proteinuria slows, but rarely reverses, established segmental scars."]);

S('Membranous nephropathy','Immune deposits thicken the wall',
 [['Mechanism',['Antibodies to podocyte','P L A 2 R antigen','subepithelial deposits','basement membrane reacts']],
  ['Biopsy pattern',['Thick capillary walls','spike and dome pattern','granular I g G staining','little cell proliferation']],
  ['Associations',['Malignancy in adults','hepatitis B infection','drugs, autoimmune disease','renal vein thrombosis']]],
 'Spike and dome means membranous',
 ["Membranous nephropathy is a leading cause of nephrotic syndrome in adults. In most primary cases, autoantibodies target the P L A 2 R antigen on podocytes, forming immune deposits on the outer, subepithelial side of the basement membrane. Complement activation injures the podocyte and protein leaks heavily into urine.",
  "The biopsy is distinctive. Capillary walls look thickened, immunofluorescence shows granular immunoglobulin G along the basement membrane, and silver stains reveal spikes of new basement membrane growing between deposits. Electron microscopy shows electron dense deposits with basement membrane domes over them, the famous spike and dome pattern.",
  "Secondary causes must be excluded in every adult. Membranous nephropathy is associated with solid malignancy, hepatitis B infection, drugs such as penicillamine, and autoimmune diseases like lupus. It also carries the highest risk of renal vein thrombosis among nephrotic causes, so sudden flank pain deserves urgent evaluation."]);

S('Diabetic nephropathy','Sugar injury, albumin first',
 [['Early sign',['Microalbuminuria appears','before overt proteinuria','screen urine yearly','tight control helps']],
  ['Biopsy findings',['Thick basement membrane','mesangial expansion','Kimmelstiel Wilson','nodules in glomeruli']],
  ['Clinical setting',['Long standing diabetes','retinopathy often present','slow steady progression','leading cause overall']]],
 'Microalbuminuria is the early warning',
 ["Diabetic nephropathy is the commonest cause of nephrotic range proteinuria overall, developing after years of diabetes. The earliest sign is microalbuminuria, small amounts of albumin in urine below dipstick detection, which is why yearly urine screening matters. At that stage, glucose and blood pressure control can still slow progression substantially.",
  "Chronic hyperglycemia thickens the glomerular basement membrane and expands the mesangium with matrix. In advanced disease, rounded balls of matrix called Kimmelstiel Wilson nodules form within glomeruli, a classic biopsy finding. Arterioles also thicken, and the whole kidney gradually scars as functioning glomeruli are lost over time.",
  "Clinically, proteinuria rises slowly over years rather than appearing abruptly, and diabetic retinopathy often coexists, supporting the diagnosis without biopsy in typical cases. Blood pressure control and drugs that block the renin angiotensin system reduce proteinuria. Once heavy proteinuria and falling filtration appear, progression to kidney failure accelerates."]);

S('Amyloidosis in kidney','Misfolded protein deposits in glomeruli',
 [['The deposits',['Amyloid fibrils collect','in mesangium and walls','proteinuria often heavy','kidneys may be enlarged']],
  ['Staining clue',['Congo red positive','apple green color','under polarized light','birefringence is classic']],
  ['Types to consider',['A L from plasma cells','A A from chronic','inflammation, test both','search for myeloma']]],
 'Congo red with apple green birefringence',
 ["Amyloidosis deposits misfolded protein fibrils in glomeruli, especially the mesangium and capillary walls, disrupting the filter and causing often heavy proteinuria. Unlike most chronic kidney diseases, the kidneys may be normal sized or enlarged because deposited material adds bulk even as filtration function steadily declines over time.",
  "The diagnostic stain is Congo red. Amyloid deposits bind the dye and, under polarized light, show apple green birefringence, a color shift that is essentially diagnostic of amyloid. Electron microscopy confirms randomly arranged fibrils. This staining pair, Congo red plus apple green birefringence, is a favorite examination clue.",
  "Typing the amyloid guides treatment. A L amyloidosis comes from abnormal plasma cells and requires a search for multiple myeloma, while A A amyloidosis follows chronic inflammation or infection. Cardiac involvement is common and dangerous, so nephrotic syndrome with thick heart walls and low electrocardiogram voltage suggests systemic amyloidosis."]);
SC.push(CHECK(2,[
 ['Normal light microscopy?','Minimal change disease',"Checkpoint two. Pause and answer. First: which childhood disease shows normal light microscopy with only foot process effacement on electron microscopy? The answer: minimal change disease, linked in adults to N S A I D use and famously responsive to corticosteroid therapy. That pattern explains abrupt edema with bland sediment and heavy albumin loss in young children."],
 ['Spike and dome pattern?','Membranous nephropathy',"Second: which disease shows subepithelial deposits with a spike and dome pattern and antibodies to P L A 2 R? The answer: membranous nephropathy, associated with malignancy and hepatitis B, and carrying high risk of renal vein thrombosis. Always search for secondary causes and ask about flank pain suggesting renal vein thrombosis."],
 ['Kimmelstiel Wilson nodules?','Diabetic nephropathy',"Third: which disease produces Kimmelstiel Wilson nodules after years of microalbuminuria? The answer: diabetic nephropathy, where chronic hyperglycemia thickens basement membranes and expands mesangial matrix, slowly progressing from microalbuminuria to heavy proteinuria and kidney failure. Retinopathy often accompanies it, and blood pressure control slows further loss of kidney function."]]));

S('Preeclampsia and pregnancy','Proteinuria plus hypertension in pregnancy',
 [['The syndrome',['After twenty weeks','hypertension develops','proteinuria appears','headache, visual change']],
  ['Kidney lesion',['Glomerular endotheliosis','endothelium swells','capillary lumens narrow','usually reversible']],
  ['Why it matters',['Eclampsia seizures risk','placental disease drives it','delivery is definitive','treatment when severe']]],
 'Pregnancy changes the meaning of proteinuria',
 ["In pregnancy, new proteinuria together with hypertension after twenty weeks defines preeclampsia until proven otherwise. Protein loss can reach nephrotic range, and edema is common, but the dangerous features are rising blood pressure, headache, visual disturbance, and liver or platelet abnormalities signaling severe disease that threatens mother and baby.",
  "The kidney lesion is glomerular endotheliosis: endothelial cells swell and capillary lumens narrow, reducing filtration while the injured barrier leaks protein. Podocyte changes can also occur. Reassuringly, the lesion usually reverses after delivery, and proteinuria resolves over weeks, unlike most other nephrotic diseases in this lesson.",
  "Preeclampsia is driven by abnormal placental signaling that injures maternal endothelium everywhere, not just kidney. The definitive treatment is delivery, timed against fetal maturity and maternal severity, with blood pressure control and seizure prevention meanwhile. Persistent proteinuria months after delivery should prompt evaluation for underlying primary kidney disease."]);

S('Workup and principles','Treat cause, protect the kidney',
 [['Find the cause',['History, drugs, infections','glucose, hepatitis tests','malignancy screen adults','biopsy when indicated']],
  ['Reduce proteinuria',['Blood pressure control','renin angiotensin blockade','salt restriction, diuretics','statins for lipids']],
  ['Prevent complications',['Watch for clots','vaccinate, treat infection','monitor kidney function','refer nephrology early']]],
 'Cause first, then protein and risk control',
 ["Management starts with identifying the cause, because treatment differs completely between minimal change disease, membranous nephropathy, diabetes, and amyloidosis. History covers drugs and infections, tests include glucose and hepatitis serologies, adults are screened for malignancy, and kidney biopsy is performed when the diagnosis is uncertain or atypical.",
  "Whatever the cause, reducing proteinuria protects remaining glomeruli. Blood pressure control, renin angiotensin system blockade, dietary salt restriction, and diuretics for edema form the backbone. Statins address hyperlipidemia, and immunosuppression is reserved for immune mediated diseases where benefits outweigh infection risk, guided by biopsy pattern and severity.",
  "Complication prevention runs in parallel. Clinicians watch for venous thrombosis, consider anticoagulation when albumin is very low, vaccinate against pneumococcus and influenza, and treat infections early. Kidney function, potassium, and proteinuria are monitored over time, and early nephrology referral improves planning if filtration continues to decline despite therapy."]);
SC.push({title:'Comparing the causes',steps:[
 "Now compare the main causes side by side. Minimal change disease affects children, shows only foot process effacement, and responds to steroids, while F S G S scars segments of some glomeruli, links to H I V, A P O L 1 variants and obesity, and often resists steroid therapy.",
 "Membranous nephropathy shows spike and dome deposits with P L A 2 R antibodies and strong links to malignancy, hepatitis B, and renal vein thrombosis. Diabetic nephropathy begins with microalbuminuria and forms Kimmelstiel Wilson nodules, while amyloidosis stains with Congo red and shows apple green birefringence.",
 "Use the pattern of onset and associations to narrow the diagnosis before biopsy. Abrupt edema in a young child suggests minimal change disease, slow proteinuria with retinopathy suggests diabetes, and nephrotic syndrome in an older adult demands exclusion of malignancy, hepatitis, and amyloidosis. Biopsy then confirms the pattern and guides immunosuppression, supportive care, and prognosis discussions with patients."],
 html:()=>TABLE('Nephrotic causes compared',['Cause','Biopsy clue','Association'],
  [['Minimal change','Foot process effacement','Children, N S A I D use',0],['F S G S','Segmental scars','H I V, A P O L 1, obesity',0],
   ['Membranous','Spike and dome deposits','P L A 2 R, malignancy',1],['Diabetic','Kimmelstiel Wilson nodules','Microalbuminuria first',1],
   ['Amyloidosis','Congo red positive','Apple green birefringence',2],['Preeclampsia','Glomerular endotheliosis','Hypertension in pregnancy',2]],
  'Biopsy pattern names the disease')});
SC.push({title:'Summary: nephrotic syndromes',steps:[
 "To summarize, nephrotic syndrome means proteinuria over three point five grams per day with hypoalbuminemia, edema, and hyperlipidemia, usually from podocyte injury. Lipiduria with fatty casts, hypercoagulability from antithrombin loss, and infection risk from immunoglobulin loss all follow directly from the proteins escaping in urine.",
 "Each cause has a signature. Minimal change disease is steroid responsive in children, F S G S scars segments and resists steroids, membranous nephropathy shows spike and dome deposits, diabetic nephropathy starts with microalbuminuria, and amyloidosis shows Congo red staining with apple green birefringence under polarized light.",
 "Finally, remember context changes meaning: proteinuria with hypertension in pregnancy is preeclampsia with glomerular endotheliosis until proven otherwise. Quantify the protein, search for secondary causes, biopsy most adults, reduce proteinuria, and guard against clots and infection while treating the underlying disease. Early recognition prevents the clots, infections, and progressive scarring that cause most long term harm."],
 html:()=>TABLE('Nephrotic syndromes at a glance',['Piece','Mechanism','Clue'],
  [['Proteinuria','Leaky podocyte barrier','Over 3.5 grams daily',0],['Edema','Low albumin, sodium retention','Periorbital then legs',0],
   ['Hyperlipidemia','Hepatic overproduction','Fatty casts in urine',1],['Clots','Antithrombin lost in urine','Renal vein thrombosis',1],
   ['Infection','Immunoglobulin loss','Pneumococcal risk',2],['Causes','Podocyte or deposit injury','Biopsy pattern decides',2]],
  'Heavy protein loss explains it all')});

const Q=[
 {q:"What daily protein loss defines nephrotic syndrome in adults?",o:["Over 3.5 grams per day","Over 150 milligrams per day","Over 30 milligrams per day","Over 1 gram per week","Any detectable protein"],a:0,w:"Nephrotic range proteinuria in adults is over 3.5 grams per day, mostly albumin, producing hypoalbuminemia, edema, and hyperlipidemia."},
 {q:"A child with abrupt edema has normal light microscopy but diffuse foot process effacement. Diagnosis?",o:["Minimal change disease","Membranous nephropathy","Diabetic nephropathy","Amyloidosis","Focal segmental glomerulosclerosis"],a:0,w:"Minimal change disease is the commonest childhood cause, with normal light microscopy, isolated foot process effacement, and good steroid responsiveness."},
 {q:"Which association fits focal segmental glomerulosclerosis?",o:["HIV, APOL1 variants and obesity","PLA2R antibodies and malignancy","Congo red positive deposits","Kimmelstiel-Wilson nodules","Glomerular endotheliosis"],a:0,w:"FSGS is associated with HIV, heroin use historically, APOL1 high risk variants, and hyperfiltration from obesity or reduced kidney mass."},
 {q:"Spike and dome deposits with anti-PLA2R antibodies indicate which disease?",o:["Membranous nephropathy","Minimal change disease","Diabetic nephropathy","Amyloidosis","Preeclampsia"],a:0,w:"Membranous nephropathy shows subepithelial immune deposits, basement membrane spikes and domes, and often anti-PLA2R antibodies."},
 {q:"Which secondary causes should be excluded in adult membranous nephropathy?",o:["Malignancy and hepatitis B","HIV and heroin use","Diabetes and obesity","Pneumococcal infection","Pregnancy and hypertension"],a:0,w:"Secondary membranous nephropathy is associated with solid malignancy, hepatitis B, certain drugs, and autoimmune disease."},
 {q:"What is the earliest renal sign of diabetic nephropathy?",o:["Microalbuminuria","Fatty casts","Renal vein thrombosis","Gross hematuria","Red cell casts"],a:0,w:"Microalbuminuria appears years before overt proteinuria, which is why annual urine albumin screening is recommended in diabetes."},
 {q:"Congo red staining with apple-green birefringence identifies which deposit?",o:["Amyloid","Immune complexes","Fibrin","Hyaline arteriolar change","Lipid in tubular cells"],a:0,w:"Amyloid binds Congo red and shows apple-green birefringence under polarized light, with randomly arranged fibrils on electron microscopy."},
 {q:"Why are nephrotic patients hypercoagulable?",o:["Urinary antithrombin loss with increased clotting factors","Loss of platelets in urine","Excess vitamin K absorption","Low fibrinogen production","Immobility from edema alone"],a:0,w:"Antithrombin is lost in urine while hepatic production of fibrinogen and clotting factors rises, favoring venous thrombosis including renal vein thrombosis."},
 {q:"Fatty casts and oval fat bodies in urine indicate what?",o:["Lipiduria from nephrotic syndrome","Glomerular bleeding","Acute tubular necrosis","Urinary tract infection","Crystal nephropathy"],a:0,w:"Filtered lipid is taken up by tubular cells and shed as oval fat bodies and fatty casts, showing Maltese crosses under polarized light."},
 {q:"Proteinuria with new hypertension after 20 weeks of pregnancy most suggests what?",o:["Preeclampsia with glomerular endotheliosis","Minimal change disease","Membranous nephropathy","Diabetic nephropathy","Amyloidosis"],a:0,w:"Preeclampsia combines hypertension and proteinuria in pregnancy, with glomerular endotheliosis on biopsy, and usually resolves after delivery."}
];
const V=[
 {t:"Puffy-eyed toddler",s:"A 4-year-old boy develops periorbital swelling over one week, then leg edema. Urine protein is 4+, albumin is low, cholesterol is high, and sediment is bland.",q:"What is the most likely diagnosis and expected treatment response?",o:["Minimal change disease, steroid responsive","FSGS, usually steroid resistant","Membranous nephropathy, anti-PLA2R positive","Diabetic nephropathy with nodules","Amyloidosis with Congo red deposits"],a:0,
  w:["Correct: minimal change disease is the commonest childhood cause, with foot process effacement only and rapid steroid response.","FSGS can occur in children but is less common at this age and often steroid resistant with segmental scars.","Membranous nephropathy mainly affects adults and shows spike and dome deposits.","Diabetic nephropathy requires years of diabetes and begins with microalbuminuria.","Amyloidosis affects older adults and shows Congo red positive deposits with apple-green birefringence."]},
 {t:"Flank pain and clot",s:"A 58-year-old man with nephrotic syndrome and anti-PLA2R antibodies develops sudden flank pain, hematuria, and rising creatinine. Imaging shows renal vein thrombosis.",q:"Which underlying disease and mechanism best explain this?",o:["Membranous nephropathy with antithrombin loss","Minimal change disease with immunoglobulin loss","Diabetic nephropathy with microalbuminuria","Preeclampsia with endotheliosis","Amyloidosis with fibril deposition"],a:0,
  w:["Correct: membranous nephropathy has the highest renal vein thrombosis risk, driven by urinary antithrombin loss and increased clotting factors.","Minimal change disease causes immunoglobulin loss and infection risk, and anti-PLA2R points elsewhere.","Diabetic nephropathy progresses slowly from microalbuminuria and does not explain anti-PLA2R antibodies.","Preeclampsia occurs in pregnancy with hypertension and glomerular endotheliosis.","Amyloidosis deposits fibrils and stains with Congo red, without anti-PLA2R antibodies."]},
 {t:"Slow protein rise",s:"A 62-year-old woman with 18 years of diabetes and retinopathy has proteinuria rising slowly from microalbuminuria to 4 grams daily. Biopsy shows mesangial nodules.",q:"What are these nodules called?",o:["Kimmelstiel-Wilson nodules","Spike and dome deposits","Segmental scars","Fatty casts","Oval fat bodies"],a:0,
  w:["Correct: Kimmelstiel-Wilson nodules are rounded mesangial matrix balls in diabetic nephropathy.","Spike and dome describes membranous nephropathy basement membrane reaction to subepithelial deposits.","Segmental scars describe FSGS, not diabetic mesangial nodules.","Fatty casts are urine findings of lipiduria, not biopsy nodules.","Oval fat bodies are lipid-filled tubular cells in urine, not glomerular nodules."]},
 {t:"Proteinuria in pregnancy",s:"A 29-year-old woman at 34 weeks of pregnancy has blood pressure 158/102, headache, and 3.8 grams of protein in urine daily. Platelets are falling.",q:"What kidney lesion is expected and what is definitive treatment?",o:["Glomerular endotheliosis; delivery","Foot process effacement; steroids","Spike and dome deposits; rituximab","Segmental sclerosis; dialysis","Congo red deposits; chemotherapy"],a:0,
  w:["Correct: preeclampsia causes glomerular endotheliosis, and delivery is definitive treatment when severe.","Foot process effacement with steroids describes minimal change disease, not preeclampsia.","Spike and dome deposits describe membranous nephropathy, unrelated to pregnancy hypertension.","Segmental sclerosis is FSGS and does not explain acute hypertension in pregnancy.","Congo red deposits indicate amyloidosis, not an acute pregnancy syndrome."]}
];
ANIM.lesson({slug:"nephrotic-syndromes",audio:1,les:["p-nephrotic"],title:"Nephrotic syndromes",
 crumb:"Pathology · Kidney and urinary tract",lede:"Nephrotic syndrome is heavy proteinuria with hypoalbuminemia, edema, and hyperlipidemia, plus clot and infection risks from lost protective proteins. This lesson compares minimal change disease, FSGS, membranous nephropathy, diabetic nephropathy, amyloidosis, and preeclampsia.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Definition</td><td>Proteinuria over 3.5 g/day, hypoalbuminemia, edema, hyperlipidemia</td></tr>
<tr><td>Lipiduria</td><td>Oval fat bodies and fatty casts; Maltese crosses in polarized light</td></tr>
<tr><td>Hypercoagulability</td><td>Antithrombin loss; renal vein thrombosis, especially membranous</td></tr>
<tr><td>Infection</td><td>Immunoglobulin and complement loss; pneumococcal risk</td></tr>
<tr><td>Minimal change</td><td>Children, NSAID link, foot process effacement, steroid responsive</td></tr>
<tr><td>FSGS</td><td>HIV, heroin, APOL1, obesity; segmental scars, often steroid resistant</td></tr>
<tr><td>Membranous</td><td>PLA2R, malignancy, hepatitis B; spike and dome deposits</td></tr>
<tr><td>Diabetic</td><td>Microalbuminuria first; Kimmelstiel-Wilson nodules</td></tr>
<tr><td>Amyloidosis</td><td>Congo red positive, apple-green birefringence</td></tr>
<tr><td>Preeclampsia</td><td>Proteinuria plus hypertension in pregnancy; glomerular endotheliosis</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Podocyte first.</b> Most nephrotic diseases begin with podocyte injury and foot process effacement.</div>
<div class="pearl"><b>Clot plus infection.</b> Lost antithrombin and immunoglobulin explain thrombosis and pneumococcal risk.</div>
<div class="pearl"><b>Biopsy signatures.</b> Spike and dome, Kimmelstiel-Wilson nodules, and Congo red each name a disease.</div></div>`,quiz:Q,cases:V});
