/* Animated lesson: Pancreatic cysts and tumors (MedPath Pathology). Original content. */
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

S('A map of pancreatic cysts','First ask: lining or no lining?',
 [['Pseudocyst',['After pancreatitis','No true lining','Enzyme-rich fluid','Not a neoplasm']],
  ['Serous cystadenoma',['Many tiny cysts','Clear glycogen fluid','Usually benign','Central scar']],
  ['Mucinous lesions',['Thick mucin made','Cancer risk varies','M C N and I P M N','Need risk sorting']]],
 'Lining, fluid and duct link sort the cyst',
 ["A pancreatic cyst is a description, not a diagnosis. The first sorting question is whether the wall has a true epithelial lining. A pseudocyst has no lining and follows inflammation, while serous, mucinous and intraductal papillary mucinous neoplasms are true epithelial growths with very different cancer risks and management paths.",
  "Imaging patterns help before any needle is used. Many tiny honeycomb cysts with a central scar suggest serous cystadenoma. A single larger mucin-filled cyst in the tail suggests a mucinous cystic neoplasm. A cyst that clearly connects with a dilated pancreatic duct points toward an intraductal papillary mucinous neoplasm instead.",
  "History matters just as much as the scan. Recent severe pancreatitis, trauma or a leaking duct makes pseudocyst likely, especially with pain and a collection outside the gland. An incidental cyst in an older adult without pancreatitis needs neoplasm thinking, careful risk features, and often specialist surveillance or surgical referral."]);

S('Pseudocyst','Pseudocyst: leaked juice, walled off',
 [['Cause',['Acute pancreatitis','Chronic pancreatitis','Trauma or surgery','Duct leak persists']],
  ['Wall and fluid',['Granulation tissue','Fibrous wall only','High amylase fluid','No epithelium']],
  ['Problems',['Pain, early satiety','Infection, bleeding','Rupture, obstruction','Drain if symptomatic']]],
 'No lining, high amylase, post-pancreatitis',
 ["When pancreatic enzymes leak after pancreatitis or trauma, the surrounding tissue walls the fluid off with granulation tissue and fibrosis. Because there is no epithelial lining, it is called a pseudocyst rather than a true cyst. It may sit inside the gland, beside it, or extend into nearby spaces.",
  "The fluid is typically rich in amylase because it comes from pancreatic secretions, and imaging shows a round fluid collection without a solid enhancing nodule. That pattern separates it from mucinous tumors, although an infected or hemorrhagic pseudocyst can look messy and still needs urgent clinical correlation and specialist input.",
  "Many pseudocysts shrink on their own, so treatment targets symptoms and complications. Persistent pain, gastric outlet blockage, infection, bleeding or rupture may need endoscopic, percutaneous or surgical drainage. Draining a misdiagnosed mucinous neoplasm as if it were a pseudocyst is a classic error, so the history must fit."]);

S('Serous cystadenoma','Serous cystadenoma: honeycomb and calm',
 [['Who and where',['Often older women','Head more common','Incidental finding','Slow growth']],
  ['Structure',['Many small cysts','Cuboidal lining','Glycogen-rich cells','Central scar, sunburst']],
  ['Behavior',['Almost always benign','No mucin production','Observe if classic','Resect if uncertain']]],
 'Microcystic honeycomb means serous and benign',
 ["Serous cystadenoma is a benign epithelial tumor made of countless tiny cysts lined by glycogen-rich cuboidal cells. It often appears in older women and may be found by chance in the pancreatic head. The cells make clear serous fluid, not thick mucin, which helps separate it from mucinous neoplasms.",
  "On imaging the classic lesion looks like a honeycomb or bunch of grapes, sometimes with a central scar that may calcify in a sunburst pattern. A macrocystic variant can mimic other cysts, so a single large cavity does not exclude it, but the microcystic pattern is the board favorite clue.",
  "Malignant change is exceedingly rare, so a classic asymptomatic serous cystadenoma is usually observed rather than removed. Surgery is reserved for symptoms, rapid growth, or diagnostic uncertainty where a mucinous lesion cannot be excluded. The key contrast is simple: serous means benign behavior, mucinous means respect the cancer risk."]);

S('Mucinous cystic neoplasm','Mucinous cystic neoplasm: respect it',
 [['Who and where',['Middle-aged women','Body or tail','Single large cyst','No duct connection']],
  ['Structure',['Mucin-producing cells','Ovarian-like stroma','Thick viscous fluid','Eggshell calcification']],
  ['Behavior',['Premalignant lesion','Can become cancer','Resect when fit','Do not just watch']]],
 'Tail cyst plus ovarian stroma: resect it',
 ["Mucinous cystic neoplasm, or M C N, typically arises in the body or tail of middle-aged women as one large cyst, or a few large compartments, filled with thick mucin. Unlike an intraductal papillary mucinous neoplasm, it does not communicate with the pancreatic duct system, an important imaging distinction.",
  "Under the microscope the mucin-producing epithelium sits on dense ovarian-like stroma, the defining feature of this tumor. Peripheral eggshell calcification may appear on imaging. Cyst fluid often has high carcinoembryonic antigen and low amylase, reflecting mucinous epithelium rather than leaked pancreatic juice from a pseudocyst.",
  "This lesion is premalignant and can progress to invasive mucinous cystadenocarcinoma, sometimes with only a small malignant focus hidden in a large cyst wall. Because sampling can miss that focus, fit patients are generally offered resection. Watching a classic M C N indefinitely risks missing the window for cure."]);

S('IPMN','IPMN: mucin inside the duct',
 [['Origin',['Duct epithelium grows','Papillary projections','Mucin fills duct','Main or branch duct']],
  ['Clues',['Duct dilation seen','Fish-mouth ampulla','Mucin extruding','Recurrent pancreatitis']],
  ['Risk',['Main duct: higher','Branch duct: lower','Nodule, jaundice bad','Surveil or resect']]],
 'Duct connection plus mucin equals I P M N',
 ["Intraductal papillary mucinous neoplasm, or I P M N, grows from the lining of the pancreatic ducts themselves. Papillary epithelial projections produce abundant mucin that fills and dilates the duct. It can involve the main duct, side branches, or both, and that anatomic pattern strongly influences malignant risk.",
  "Thick mucin can intermittently block the duct, causing recurrent pancreatitis, pain, or malabsorption. At endoscopy, a patulous fish-mouth ampulla with mucin extruding from it is a memorable clue. Imaging showing a cystic lesion communicating with a dilated duct separates I P M N from mucinous cystic neoplasm.",
  "Main duct I P M N carries a much higher risk of high-grade dysplasia and invasive cancer, so resection is often recommended. Branch duct lesions are risk-stratified: jaundice, an enhancing mural nodule, or a very dilated main duct are high-risk stigmata, while smaller stable lesions may be surveyed closely."]);

SC.push(CHECK(1,[
 ['Cyst after pancreatitis, no lining?','Pseudocyst',"Checkpoint one. Pause and answer. First: a fluid collection after pancreatitis has no epithelial lining and high amylase. What is it? The answer: a pseudocyst, walled off by granulation tissue and fibrosis rather than true epithelium, so it is not a neoplasm at all, despite sometimes reaching a very large size."],
 ['Honeycomb cyst, central scar?','Serous cystadenoma',"Second: an older woman has a honeycomb microcystic pancreatic lesion with a central scar. What tumor is this? The answer: serous cystadenoma, a benign glycogen-rich lesion making clear fluid, usually observed when classic and asymptomatic rather than resected, because malignant transformation is exceedingly rare in this particular tumor type overall."],
 ['Tail cyst, ovarian-like stroma?','Mucinous cystic neoplasm',"Third: a middle-aged woman has a single large tail cyst with ovarian-like stroma and no duct connection. What is it? The answer: mucinous cystic neoplasm, a premalignant mucin-producing lesion that is generally resected in fit patients because invasive cancer can hide within its wall and sampling may easily miss that focus."]]));

S('Ductal adenocarcinoma origins','Ductal cancer: four genes, one road',
 [['Precursors',['Pan I N dysplasia','I P M N, M C N','Chronic pancreatitis','Smoking, obesity']],
  ['Gene sequence',['K R A S first','C D K N 2 A lost','T P 53 lost','S M A D 4 lost']],
  ['Tumor character',['Duct-like glands','Dense desmoplasia','Hard, gritty mass','Early invasion']]],
 'K R A S starts it; suppressors fall later',
 ["Pancreatic ductal adenocarcinoma is the dominant pancreatic cancer and usually develops through pancreatic intraepithelial neoplasia, called Pan I N, a microscopic duct dysplasia. Cystic precursors such as I P M N and mucinous cystic neoplasm can also progress. Smoking, chronic pancreatitis, obesity and some inherited syndromes raise risk.",
  "The molecular road is remarkably consistent. Activating K R A S mutation comes early and drives growth signaling. Loss of C D K N 2 A removes a cell-cycle brake, then T P 53 loss disables genome guarding, and S M A D 4 loss breaks transforming growth factor beta control in many tumors.",
  "Histology shows irregular duct-like glands embedded in dense fibrous desmoplasia, which makes the tumor hard and poorly perfused. That stroma helps explain drug resistance and a gritty cut surface. Perineural invasion is common, so pain can be severe, and spread to nodes, liver and peritoneum often occurs early."]);

S('Head versus body and tail','Location writes the presentation',
 [['Head tumors',['Block common bile duct','Painless jaundice','Pale stool, dark urine','Courvoisier gallbladder']],
  ['Body and tail',['Silent for longer','Epigastric, back pain','Weight loss, diabetes','Splenic vein clot']],
  ['Shared clues',['New diabetes, older adult','Anorexia, cachexia','Itching from bile salts','Depression sometimes']]],
 'Head blocks bile; tail hides until late',
 ["About two thirds of ductal cancers arise in the pancreatic head, where even a small mass can compress the common bile duct. Bile cannot reach the gut, so bilirubin rises, stools turn pale, urine darkens, and bile salts cause itching. Classically the jaundice is painless, unlike a painful obstructing gallstone.",
  "A palpable, nontender, enlarged gallbladder with painless jaundice is Courvoisier sign, suggesting malignant distal bile duct obstruction rather than stones, where chronic inflammation usually makes the gallbladder shrunken and fibrotic. It is a useful clue, not an absolute rule, and imaging still must define the level and cause.",
  "Body and tail tumors have room to grow without blocking bile flow, so they present later with epigastric pain radiating to the back, weight loss, or splenic vein thrombosis with gastric varices. New-onset diabetes in an older adult with weight loss can be an early metabolic clue to pancreatic cancer."]);

S('Spread and paraneoplastic clues','Trousseau, clots and wasting',
 [['Local spread',['Portal vein invasion','Superior mesenteric vein','Celiac, S M A encased','Duodenum blocked']],
  ['Distant spread',['Liver metastases','Peritoneal spread','Lung, nodes','Ascites late']],
  ['Systemic clues',['Trousseau sign','Migratory phlebitis','Cachexia, anorexia','New diabetes']]],
 'Migratory clots plus wasting: think pancreas',
 ["Pancreatic cancer spreads locally into the portal vein, superior mesenteric vessels and celiac axis, which often decides whether surgery is possible. It also invades nerves and the duodenum, causing back pain and gastric outlet obstruction. Lymph nodes, liver and peritoneum are frequent early sites of distant spread.",
  "Tumor mucins and tissue factor create a strong hypercoagulable state. Trousseau sign in this setting means migratory superficial thrombophlebitis: tender red cords appear in one vein, settle, then pop up elsewhere. Deep vein thrombosis and pulmonary embolism are also common and may precede the cancer diagnosis.",
  "Profound weight loss reflects anorexia, malabsorption from duct blockage, and cancer cachexia driven by inflammatory cytokines. Fatty, foul stools suggest exocrine insufficiency. These systemic clues matter because many patients first present with clots, diabetes, depression or back pain rather than a neat pancreatic mass story."]);

S('CA 19-9 and diagnosis','CA 19-9 helps, but never alone',
 [['C A 19-9 uses',['Supports diagnosis','Tracks treatment','Rises with recurrence','Baseline before therapy']],
  ['C A 19-9 limits',['Raised in cholangitis','Raised in obstruction','Absent in Lewis-negative','Normal in early cancer']],
  ['Better diagnosis',['Pancreas-protocol C T','M R I and M R C P','Endoscopic ultrasound','Biopsy when needed']]],
 'C A 19-9 monitors; imaging and tissue decide',
 ["C A nineteen nine is a carbohydrate antigen shed by pancreatic and biliary epithelium. It supports the diagnosis, gives a baseline before treatment, and helps track response or recurrence. Very high values often correlate with advanced disease, but the number alone never proves pancreatic cancer or excludes it.",
  "Benign bile duct obstruction and cholangitis can raise C A nineteen nine substantially, so jaundice itself confounds interpretation. People who are Lewis antigen negative cannot make it at all, giving a falsely reassuring zero. Early small cancers may also have normal levels, so screening the general population fails.",
  "Diagnosis rests on pancreas-protocol contrast C T for staging and vessel involvement, with M R I, M R C P or endoscopic ultrasound for detail and tissue sampling. Biopsy is essential before chemotherapy or when imaging is atypical, but a classic resectable mass may proceed to surgery without preoperative proof."]);

S('Whipple and treatment','Whipple: big surgery, narrow window',
 [['Resectable head tumor',['Whipple procedure','Head, duodenum removed','Gallbladder, bile duct','Rebuild drainage paths']],
  ['Unresectable disease',['Arterial encasement','Liver metastases','Biliary stent placed','Chemotherapy mainstay']],
  ['Supportive care',['Pancreatic enzymes','Diabetes control','Pain, nerve block','Nutrition, clot care']]],
 'Only localized disease can be cut for cure',
 ["For a localized head tumor without distant spread and with reconstructible vessels, the Whipple procedure, or pancreaticoduodenectomy, offers the only chance of cure. It removes the pancreatic head, duodenum, gallbladder, distal bile duct and sometimes distal stomach, then reconnects the remaining pancreas, bile duct and stomach to jejunum.",
  "Body and tail tumors are treated by distal pancreatectomy, often with splenectomy, when localized. Borderline resectable disease may receive chemotherapy first to shrink vessel involvement. Arterial encasement or liver and peritoneal metastases usually make curative surgery impossible, so systemic chemotherapy and symptom control become the main plan.",
  "Even after resection, recurrence is common, so adjuvant chemotherapy improves survival for fit patients. Palliative care is active care: biliary stenting for jaundice, pancreatic enzyme replacement, diabetes management, anticoagulation for clots, and celiac plexus block for pain. Overall prognosis remains poor because diagnosis is so often late."]);

SC.push(CHECK(2,[
 ['Painless jaundice, palpable gallbladder?','Courvoisier sign',"Checkpoint two. Pause and answer. First: painless jaundice with a palpable nontender gallbladder suggests what sign? The answer: Courvoisier sign, pointing to malignant distal bile duct obstruction such as a pancreatic head cancer rather than chronic gallstone disease with a shrunken, scarred gallbladder that cannot distend under pressure from below."],
 ['Migratory superficial thrombophlebitis?','Trousseau sign',"Second: tender superficial vein clots keep appearing in new places in a patient losing weight. What is this called? The answer: Trousseau sign, migratory thrombophlebitis from the hypercoagulable state of pancreatic adenocarcinoma, driven by tumor mucins and tissue factor activating clotting in superficial veins at changing sites."],
 ['Early gene in ductal cancer?','K R A S mutation',"Third: which activating mutation appears earliest in pancreatic ductal adenocarcinoma and its Pan I N precursors? The answer: K R A S mutation, followed later by loss of C D K N 2 A, T P 53 and often S M A D 4 tumor suppressors."]]));

S('Insulinoma and gastrinoma','NETs: hormone tells the story',
 [['Insulinoma',['Whipple triad present','Low glucose symptoms','Relief with glucose','High insulin, C-peptide']],
  ['Gastrinoma',['Zollinger Ellison','Refractory ulcers','Diarrhea, reflux','High gastrin, low p H']],
  ['Shared N E T facts',['Islet cell origin','Chromogranin positive','Synaptophysin positive','Often slow growing']]],
 'Name the hormone, name the syndrome',
 ["Pancreatic neuroendocrine tumors arise from islet cells and often secrete a hormone that creates a recognizable syndrome. They stain for chromogranin and synaptophysin, grow more slowly than ductal cancer, and may still metastasize, especially to liver. Functioning tumors announce themselves by hormone excess, not just mass effect.",
  "Insulinoma secretes insulin despite low blood glucose, causing Whipple triad: hypoglycemic symptoms, documented low glucose, and relief when glucose is given. Neuroglycopenic confusion, sweating and palpitations occur, often fasting or with exercise. Insulin and C-peptide are inappropriately high, proving endogenous insulin production rather than injected insulin.",
  "Gastrinoma secretes gastrin, driving massive gastric acid in Zollinger Ellison syndrome. The result is refractory peptic ulcers, sometimes beyond the duodenal bulb, with diarrhea and reflux. Fasting gastrin is high despite low gastric p H. Many gastrinomas arise in the duodenum or pancreatic head within the gastrinoma triangle."]);

S('Other NETs and MEN1','Glucagon, VIP, somatostatin, MEN1',
 [['Glucagonoma',['Necrolytic migratory rash','Diabetes, weight loss','Glossitis, anemia','High glucagon level']],
  ['V I Poma, somatostatinoma',['Watery diarrhea, low K','Achlorhydria, flushing','Gallstones, diabetes','Steatorrhea, mild signs']],
  ['M E N 1 link',['Parathyroid hyperplasia','Pituitary adenoma','Pancreatic N E T','Menin gene mutation']]],
 'M E N 1: parathyroid, pituitary, pancreas',
 ["Glucagonoma secretes glucagon, raising glucose and breaking down amino acids. The classic picture is diabetes, weight loss, glossitis, anemia and necrolytic migratory erythema, a painful blistering rash around the mouth, groin and legs. Amino acid deficiency helps explain the skin and tongue changes that make this tumor recognizable.",
  "V I Poma secretes vasoactive intestinal peptide, causing profuse secretory watery diarrhea with hypokalemia and achlorhydria, sometimes called pancreatic cholera. Somatostatinoma does the opposite, inhibiting many gut hormones, so patients develop gallstones, diabetes, steatorrhea and hypochlorhydria, a quieter inhibitory syndrome that is often diagnosed late.",
  "Multiple endocrine neoplasia type one, or M E N one, links parathyroid hyperplasia with hypercalcemia, pituitary adenomas such as prolactinoma, and pancreatic neuroendocrine tumors, especially gastrinoma and insulinoma. It is caused by loss of the menin tumor suppressor. Multiple, early or recurrent pancreatic N E Ts should prompt M E N one thinking."]);

SC.push({title:'Cyst comparison',steps:[
 "Compare the four cysts by lining, fluid and duct connection. Pseudocyst has no lining, high amylase and follows pancreatitis. Serous cystadenoma is microcystic, glycogen rich and benign. Mucinous cystic neoplasm sits in the tail with ovarian-like stroma. I P M N grows inside ducts and extrudes mucin.",
 "Cancer risk drives action. Serous lesions can usually be watched when classic, and pseudocysts are drained only for complications. Mucinous cystic neoplasm is generally resected because invasive cancer may hide in its wall. I P M N is stratified, with main duct disease and mural nodules pushing strongly toward surgery.",
 "Fluid analysis supports the pattern but does not replace imaging and history. High amylase favors pseudocyst or duct-connected I P M N, high carcinoembryonic antigen favors mucinous epithelium, and low values fit serous lesions. The safest diagnosis combines patient profile, location, duct anatomy, fluid and risk features together."],
 html:()=>TABLE('Pancreatic cysts compared',['Lesion','Key structure','Risk and action'],
  [['Pseudocyst','No lining, high amylase','Drain if complicated',0],['Serous cystadenoma','Honeycomb, central scar','Benign, observe',0],
   ['Mucinous cystic neoplasm','Tail, ovarian stroma','Premalignant, resect',1],['I P M N, branch duct','Duct-connected cyst','Stratify, surveil',1],
   ['I P M N, main duct','Dilated mucin duct','High risk, resect',2],['Mural nodule, jaundice','High-risk stigmata','Surgical referral',2]],
  'Mucin plus risk features means act, not watch')});

SC.push({title:'Summary: pancreas tumors',steps:[
 "Pancreatic tumors split into cystic lesions, ductal adenocarcinoma and neuroendocrine tumors. Cysts are sorted by lining, mucin and duct connection. Ductal cancer follows K R A S, C D K N 2 A, T P 53 and S M A D 4 changes, blocks bile in the head, and hides in the tail.",
 "Clinical clues carry the diagnosis: painless jaundice with Courvoisier gallbladder, migratory thrombophlebitis of Trousseau sign, new diabetes with weight loss, and back pain from perineural invasion. C A nineteen nine supports and monitors disease, but obstruction, cholangitis and Lewis-negative status limit it, so imaging and tissue decide.",
 "Neuroendocrine tumors speak through hormones: insulin causing hypoglycemia, gastrin causing refractory ulcers, glucagon causing rash and diabetes, V I P causing watery diarrhea, and somatostatin causing inhibition. When pancreatic tumors are multiple or early, remember M E N one with its parathyroid and pituitary disease completing the classic three organ pattern."],
 html:()=>TABLE('Pancreatic tumors at a glance',['Piece','Mechanism','Clue'],
  [['Pseudocyst','Leaked enzymes, no lining','After pancreatitis',0],['Serous cystadenoma','Glycogen microcysts','Honeycomb, benign',0],
   ['M C N and I P M N','Mucinous epithelium','Premalignant, resect risk',1],['Ductal adenocarcinoma','K R A S, suppressor loss','Jaundice, Trousseau',1],
   ['C A 19-9','Shed carbohydrate antigen','Monitors, many limits',2],['Neuroendocrine tumors','Hormone secretion','Syndrome names tumor',2]],
  'Lining, location and hormone name the tumor')});

const Q=[
 {q:"A fluid collection after severe pancreatitis has no epithelial lining and very high amylase. What is it?",o:["Pseudocyst","Serous cystadenoma","Mucinous cystic neoplasm","Intraductal papillary mucinous neoplasm","Pancreatic neuroendocrine tumor"],a:0,w:"Pseudocysts are walled off by granulation tissue and fibrosis without epithelium, and contain enzyme-rich fluid after pancreatitis."},
 {q:"Which pancreatic cyst is microcystic and honeycomb-like with a central scar and is almost always benign?",o:["Serous cystadenoma","Mucinous cystic neoplasm","Main duct IPMN","Pseudocyst","Solid pseudopapillary neoplasm"],a:0,w:"Serous cystadenoma has glycogen-rich cuboidal cells forming many tiny cysts, often with a central scar, and rarely behaves malignantly."},
 {q:"A middle-aged woman has a large pancreatic tail cyst with ovarian-like stroma and no duct communication. Best management if fit?",o:["Surgical resection","Observation only forever","Endoscopic drainage as pseudocyst","Chemotherapy alone","Biliary stenting"],a:0,w:"Mucinous cystic neoplasm is premalignant and may hide invasive cancer, so resection is generally recommended in fit patients."},
 {q:"Mucin extruding from a patulous fish-mouth ampulla with a dilated pancreatic duct suggests which lesion?",o:["Intraductal papillary mucinous neoplasm","Serous cystadenoma","Pseudocyst","Insulinoma","Acute pancreatitis only"],a:0,w:"IPMN grows in pancreatic ducts and produces thick mucin that dilates the duct and may extrude from the ampulla."},
 {q:"Which mutation is the earliest, near-universal driver in pancreatic ductal adenocarcinoma?",o:["Activating KRAS mutation","Loss of SMAD4 only","BRAF V600E","EGFR amplification","RET mutation"],a:0,w:"KRAS activation occurs early in PanIN precursors, followed by CDKN2A, TP53 and often SMAD4 loss."},
 {q:"Painless jaundice with a palpable nontender enlarged gallbladder most suggests:",o:["Malignant distal bile duct obstruction","Chronic gallstone disease with shrunken gallbladder","Acute cholecystitis","Viral hepatitis","Hemolysis"],a:0,w:"Courvoisier sign suggests malignant obstruction such as pancreatic head cancer, because the gallbladder is distended rather than scarred."},
 {q:"Migratory superficial thrombophlebitis in a patient with weight loss is called:",o:["Trousseau sign","Courvoisier sign","Grey Turner sign","Cullen sign","Murphy sign"],a:0,w:"Trousseau sign is migratory thrombophlebitis from the hypercoagulable state of pancreatic adenocarcinoma."},
 {q:"Which statement about CA 19-9 is correct?",o:["It can be raised by benign biliary obstruction and absent in Lewis-negative people","It is a reliable screening test for early pancreatic cancer","A normal level excludes pancreatic cancer","It is specific to pancreatic tissue only","It replaces imaging for staging"],a:0,w:"CA 19-9 is confounded by obstruction and cholangitis, cannot be made by Lewis-negative people, and may be normal in early cancer."},
 {q:"Fasting hypoglycemia with inappropriately high insulin and C-peptide, relieved by glucose, suggests:",o:["Insulinoma","Gastrinoma","Glucagonoma","VIPoma","Somatostatinoma"],a:0,w:"Insulinoma causes Whipple triad with endogenous hyperinsulinism, shown by high insulin and C-peptide during hypoglycemia."},
 {q:"MEN1 combines pancreatic neuroendocrine tumors with which other tumors?",o:["Parathyroid hyperplasia and pituitary adenoma","Medullary thyroid cancer and pheochromocytoma","Adrenal cortical cancer and glioma","Ovarian cancer and breast cancer","Renal cell cancer and hemangioblastoma"],a:0,w:"MEN1, from menin loss, links parathyroid, pituitary and pancreatic neuroendocrine tumors; medullary thyroid cancer with pheochromocytoma is MEN2."}
];
const V=[
 {t:"Cyst after pancreatitis",s:"A 46-year-old man develops early satiety six weeks after severe alcoholic pancreatitis. Imaging shows a 9 cm round fluid collection beside the pancreas without a solid nodule. Aspirated fluid has very high amylase and low CEA.",q:"What is the most likely diagnosis?",o:["Pancreatic pseudocyst","Mucinous cystic neoplasm","Serous cystadenoma","Main duct IPMN","Pancreatic ductal adenocarcinoma"],a:0,
  w:["Correct: post-pancreatitis timing, no solid component and high-amylase fluid fit a pseudocyst walled off without epithelium.","MCN is usually a tail cyst in middle-aged women with ovarian-like stroma and high CEA, not post-pancreatitis high amylase.","Serous cystadenoma is a microcystic honeycomb lesion with clear fluid, not a large post-inflammatory collection.","Main duct IPMN dilates the duct with mucin and may extrude mucin from the ampulla; history here points to leak.","Ductal cancer forms a solid desmoplastic mass, not a simple high-amylase fluid collection after pancreatitis."]},
 {t:"Painless jaundice",s:"A 68-year-old woman has painless jaundice, pale stools, dark urine, itching and 8 kg weight loss. Examination finds a palpable nontender gallbladder. CT shows a pancreatic head mass dilating the bile and pancreatic ducts.",q:"What sign and diagnosis best fit?",o:["Courvoisier sign from pancreatic head adenocarcinoma","Murphy sign from acute cholecystitis","Trousseau sign from insulinoma","Grey Turner sign from pseudocyst","Courvoisier sign from gallstone ileus"],a:0,
  w:["Correct: painless jaundice with a distended nontender gallbladder is Courvoisier sign, here from a pancreatic head cancer blocking the bile duct.","Murphy sign is inspiratory arrest with right upper quadrant palpation in acute cholecystitis, usually painful.","Trousseau sign is migratory thrombophlebitis; insulinoma causes hypoglycemia, not obstructive jaundice.","Grey Turner sign is flank bruising in hemorrhagic pancreatitis, not this presentation.","Gallstone ileus causes bowel obstruction, and Courvoisier sign points away from chronic gallstone disease."]},
 {t:"Refractory ulcers",s:"A 39-year-old man has recurrent duodenal and jejunal ulcers despite acid suppression, with chronic diarrhea. Fasting gastrin is markedly high while gastric pH is very low. Calcium is high and prolactin is elevated.",q:"What syndrome unifies these findings?",o:["MEN1 with gastrinoma","MEN2 with medullary thyroid cancer","Insulinoma with Whipple triad","Glucagonoma with necrolytic rash","VIPoma with watery diarrhea"],a:0,
  w:["Correct: gastrinoma causing Zollinger Ellison syndrome plus hyperparathyroidism and prolactinoma fits MEN1 from menin loss.","MEN2 causes medullary thyroid cancer and pheochromocytoma, not gastrinoma with parathyroid and pituitary disease.","Insulinoma causes fasting hypoglycemia relieved by glucose, not refractory ulcers and high gastrin.","Glucagonoma causes diabetes, weight loss and necrolytic migratory erythema, not acid hypersecretion.","VIPoma causes profuse secretory diarrhea with hypokalemia and achlorhydria, opposite to low gastric pH here."]},
 {t:"Rash and diabetes",s:"A 58-year-old woman has new diabetes, weight loss, glossitis, anemia and a painful blistering rash around the mouth and groin that migrates and heals with pigmentation. Imaging shows a pancreatic tail mass.",q:"Which hormone is most likely overproduced?",o:["Glucagon","Insulin","Gastrin","Vasoactive intestinal peptide","Somatostatin"],a:0,
  w:["Correct: glucagonoma causes diabetes, amino acid deficiency, glossitis, anemia and necrolytic migratory erythema.","Insulin excess causes hypoglycemia, not diabetes with necrolytic migratory erythema.","Gastrin excess causes refractory peptic ulcers and diarrhea from acid hypersecretion.","VIP excess causes profuse watery diarrhea, hypokalemia and achlorhydria.","Somatostatin excess inhibits gut hormones, causing gallstones, diabetes and steatorrhea without this rash."]}
];
ANIM.lesson({slug:"pancreatic-cysts-tumors",audio:1,les:["p-pancneo"],title:"Pancreatic cysts and tumors",
 crumb:"Pathology · Pancreas, gallbladder and liver",lede:"Sort pancreatic cysts by lining, mucin and duct connection, then follow ductal adenocarcinoma from KRAS-driven precursors to jaundice, Trousseau sign, CA 19-9 limits and the Whipple window. Finish with hormone-secreting neuroendocrine tumors and MEN1.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Pseudocyst</td><td>No epithelial lining, high amylase, follows pancreatitis; drain only if complicated</td></tr>
<tr><td>Serous cystadenoma</td><td>Microcystic honeycomb, central scar, glycogen-rich, almost always benign</td></tr>
<tr><td>Mucinous cystic neoplasm</td><td>Body/tail in women, ovarian-like stroma, no duct link, premalignant, resect</td></tr>
<tr><td>IPMN</td><td>Mucin-producing duct neoplasm; main duct, mural nodule and jaundice are high risk</td></tr>
<tr><td>Ductal adenocarcinoma genes</td><td>KRAS early, then CDKN2A, TP53 and SMAD4 loss; dense desmoplasia</td></tr>
<tr><td>Head vs body/tail</td><td>Head: painless jaundice, Courvoisier gallbladder. Tail: silent, pain, splenic vein clot</td></tr>
<tr><td>Trousseau sign</td><td>Migratory superficial thrombophlebitis from tumor hypercoagulability</td></tr>
<tr><td>CA 19-9</td><td>Monitors disease; raised by obstruction/cholangitis, absent if Lewis-negative</td></tr>
<tr><td>Whipple</td><td>Pancreaticoduodenectomy for localized head tumors; only curative option</td></tr>
<tr><td>Neuroendocrine tumors</td><td>Insulinoma, gastrinoma, glucagonoma, VIPoma, somatostatinoma; MEN1 link</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Lining first.</b> No lining means pseudocyst; mucin means respect malignant potential.</div>
<div class="pearl"><b>Location speaks.</b> Head tumors jaundice early, tail tumors hide until pain, clots or diabetes appear.</div>
<div class="pearl"><b>Hormone names it.</b> In neuroendocrine tumors, the secreted hormone predicts the syndrome.</div></div>`,quiz:Q,cases:V});
