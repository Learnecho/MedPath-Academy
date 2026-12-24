/* Animated lesson: Acute and chronic pancreatitis (MedPath Pathology). Original content. */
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

S('A gland that digests itself','Pancreatitis is autodigestion',
 [['Normal safeguards',['Enzymes made inactive','Trypsinogen stays off','Inhibitors guard tissue','Duct washes juice out']],
  ['When safeguards fail',['Enzymes switch on early','Inside the gland itself','Acinar cells are injured','Inflammation follows fast']],
  ['Two patterns',['Acute: sudden attack','May fully recover','Chronic: lasting damage','Fibrosis replaces tissue']]],
 'The pancreas is injured by its own enzymes',
 ["The pancreas makes powerful digestive enzymes, so it protects itself carefully. Most enzymes leave the acinar cells as inactive precursors, travel through the duct, and only switch on inside the intestine, where food, not pancreatic tissue, is waiting to be digested safely. That separation between maker and meal is the whole safety design.",
  "Pancreatitis begins when that protection fails and enzymes activate inside the gland. The pancreas then digests its own tissue, a process called autodigestion. Injured acinar cells release more enzymes and inflammatory signals, so a small local problem can quickly amplify into a major illness. That is why early treatment aims to interrupt this self-reinforcing cycle.",
  "Acute pancreatitis is a sudden inflammatory attack that may resolve completely if the gland survives. Chronic pancreatitis is lasting, irreversible damage after repeated or persistent injury, with fibrosis replacing working tissue. The same organ, but two very different time courses and outcomes. Keeping that distinction clear makes every later detail fall into place."]);

S('Acute causes','Gallstones and alcohol lead',
 [['Gallstones',['Stone blocks ampulla','Duct pressure rises','Juice backs up','Often women, older']],
  ['Alcohol',['Direct acinar toxicity','Thickens duct secretions','Sphincter spasm too','Binge or long use']],
  ['Other causes',['High triglycerides','High calcium levels','Drugs and trauma','After E R C P scope']]],
 'Two causes explain most acute attacks',
 ["Gallstones are the commonest cause of acute pancreatitis in many populations. A stone passing through or lodging at the ampulla can block outflow, raise duct pressure, and disturb acinar cells. Even a tiny stone that passes quickly can trigger a full attack. Ultrasound of the gallbladder is therefore routine in a first attack.",
  "Alcohol is the other leading cause. It injures acinar cells directly, makes duct secretions thicker and more likely to plug small ducts, and can provoke spasm at the outlet. Attacks may follow a binge, but years of heavy drinking also set the stage. An honest alcohol history is essential, because recurrence follows continued drinking.",
  "Other causes matter when neither gallstones nor alcohol fits. Very high triglycerides, high blood calcium, certain drugs, abdominal trauma, infections, and procedures such as E R C P can all trigger pancreatitis. Finding the cause matters because removing it prevents the next attack. A careful cause search is part of treating the first attack."]);

S('Trypsin activation','Trypsin is the master switch',
 [['Inside the acinar cell',['Trypsinogen activated','Too early, wrong place','Calcium helps it along','Inhibitors overwhelmed']],
  ['Cascade unleashed',['Trypsin activates others','Lipase digests fat','Elastase attacks vessels','Proteases digest tissue']],
  ['Inflammation amplifies',['Cytokines pour out','Neutrophils rush in','Vessels leak fluid','Edema worsens injury']]],
 'Early trypsin activation drives the injury',
 ["The key event is trypsinogen being converted to active trypsin inside acinar cells instead of in the intestine. Abnormal calcium signals inside the cell help this happen, and the natural trypsin inhibitor that normally mops up stray trypsin becomes overwhelmed. This intracellular activation is the spark that starts the fire.",
  "Trypsin is dangerous because it is a master switch. It activates other enzyme precursors, including lipase, which digests fat, elastase, which attacks blood vessel walls, and proteases that break down tissue proteins. One misplaced enzyme therefore unleashes the whole digestive arsenal at once. Each enzyme then creates its own characteristic pattern of tissue damage.",
  "Injured cells also release inflammatory cytokines, recruiting neutrophils and making blood vessels leaky. Fluid pours into the gland, causing edema, which further impairs blood flow and injures more cells. This loop explains why pancreatitis can worsen rapidly over the first day or two. Systemic inflammation, not just local pain, is what threatens life."]);

S('Fat necrosis and calcium','Fat necrosis traps calcium',
 [['Lipase at work',['Escapes injured cells','Splits triglycerides','In surrounding fat','Free fatty acids form']],
  ['Saponification',['Fatty acids bind calcium','Chalky white deposits','Soap-like material','Seen at surgery']],
  ['Hypocalcemia',['Calcium trapped in fat','Blood calcium falls','Tingling, spasms possible','Marks severe disease']]],
 'Chalky fat necrosis explains low calcium',
 ["When lipase escapes from injured acinar cells, it reaches the fat around and inside the pancreas and splits triglycerides into free fatty acids. The fat cells die, producing the pale, firm areas pathologists call fat necrosis, a hallmark of acute pancreatitis. Fat necrosis is therefore a direct footprint of escaped lipase.",
  "Those free fatty acids bind calcium ions and form insoluble calcium soaps. This is saponification, and it creates the chalky white deposits a surgeon may see scattered over the pancreas and omentum. It is chemistry you can literally see with the naked eye. Pathologists recognize these deposits instantly on the cut surface of tissue.",
  "Because calcium is being trapped in necrotic fat, blood calcium falls. Hypocalcemia in pancreatitis can cause tingling around the mouth, muscle spasms, and heart rhythm changes. It is also a severity clue, because more fat necrosis means more calcium consumed. Correcting the number matters less than recognizing the severity behind it."]);

S('Hemorrhage and shock','When vessels give way',
 [['Elastase digests vessels',['Vessel walls weaken','Bleeding into gland','Hemorrhagic pancreatitis','Blood tracks to skin']],
  ['Skin signs',['Grey Turner: flanks','Cullen: around navel','Bluish discoloration','Late, serious signs']],
  ['Shock develops',['Fluid leaks out','Blood volume falls','Pressure drops','Organs underperfused']]],
 'Bleeding and fluid loss cause shock',
 ["Elastase and other proteases digest the walls of blood vessels running through the inflamed gland. Vessels rupture, blood floods into pancreatic and surrounding tissue, and the picture becomes hemorrhagic pancreatitis, the most destructive form, with extensive necrosis of the gland itself. Necrotic, blood-soaked tissue also becomes a fertile site for later infection.",
  "Blood tracking through tissue planes can eventually reach the skin. Bluish discoloration of the flanks is called the Grey Turner sign, and around the umbilicus it is the Cullen sign. Both appear late and signal severe retroperitoneal bleeding, not a mild attack. Their absence, however, never excludes severe disease in its early hours.",
  "Meanwhile, leaky vessels and vomiting drain fluid from the circulation, and bleeding removes more. Blood pressure falls, the heart races, and kidneys and other organs are underperfused. This hypovolemic shock is why aggressive early fluid resuscitation is central to treatment. Under-resuscitation early is one of the commonest reasons patients deteriorate."]);

SC.push(CHECK(1,[
 ['What process injures the gland?','Autodigestion',"Checkpoint one. Pause and answer. First: what process injures the pancreas in pancreatitis? The answer: autodigestion, because its own digestive enzymes activate inside the gland and begin breaking down pancreatic tissue, fat, and blood vessels instead of digesting food in the intestine. Every later complication in this lesson traces back to that mechanism."],
 ['Two leading acute causes?','Gallstones and alcohol',"Second: which two causes account for most acute pancreatitis? The answer: gallstones, which block outflow at the ampulla, and alcohol, which injures acinar cells and thickens duct secretions. High triglycerides, high calcium, drugs, and trauma explain many of the remaining cases. Removing a gallstone source or stopping alcohol prevents many recurrences."],
 ['Why does calcium fall?','Saponification in fat',"Third: why does blood calcium fall in severe acute pancreatitis? The answer: lipase splits fat into free fatty acids, which bind calcium as insoluble soaps during saponification. Calcium is trapped in necrotic fat, so less remains circulating in the blood. So a low calcium is a severity marker, not a curiosity."]]));

S('Labs and diagnosis','Amylase and lipase tell the story',
 [['Typical pain',['Severe upper abdomen','Bores through to back','Vomiting, tenderness','Leaning forward helps']],
  ['Enzyme levels',['Lipase rises higher','Stays up longer','Amylase rises early','Falls within days']],
  ['Making diagnosis',['Two of three needed','Pain, enzymes, imaging','Three times normal','C T if uncertain']]],
 'Lipase is the more reliable enzyme',
 ["The classic presentation is severe upper abdominal pain that bores straight through to the back, often with vomiting and tenderness. Patients may lean forward because that position eases the pain slightly. The story alone should make you suspect acute pancreatitis immediately. Few other abdominal conditions combine this pain pattern so characteristically.",
  "Injured acinar cells leak enzymes into the blood. Amylase rises early but falls within a few days and can rise in other conditions. Lipase rises higher, stays elevated longer, and is more specific to the pancreas, so lipase is generally the preferred test. A normal amylase late in the illness therefore proves very little.",
  "Diagnosis usually needs two of three features: characteristic pain, amylase or lipase at least three times the upper limit of normal, and imaging showing pancreatic inflammation. A C T scan is reserved for uncertainty, deterioration, or suspected complications, not needed in every case. Enzyme height alone, though, does not reliably predict how severe disease becomes."]);

S('Severity and organ failure','Severity is about organs',
 [['Mild versus severe',['Most attacks mild','Settle in days','Severe: organ failure','Necrosis may develop']],
  ['Lungs: A R D S',['Cytokines reach lungs','Alveoli fill fluid','Oxygen falls sharply','Breathing fails']],
  ['Other organs',['Kidneys: acute injury','Heart: shock state','Gut: ileus develops','Persistent failure kills']]],
 'Persistent organ failure defines severe disease',
 ["Most acute attacks are mild, with edema and inflammation that settle over a few days with fluids, pain control, and rest. A minority become severe, with pancreatic necrosis and failure of organs far from the pancreas. That distinction drives monitoring and prognosis. Early recognition of the severe minority is the real clinical skill.",
  "Inflammatory cytokines spilling into the bloodstream can injure the lungs, producing A R D S, acute respiratory distress syndrome. The alveolar walls leak, air spaces fill with fluid, oxygen levels plunge, and patients may need intensive care and ventilatory support despite a primarily abdominal disease. Breathlessness in pancreatitis should always trigger urgent oxygen and assessment.",
  "The kidneys suffer acute injury from low blood pressure and inflammation, the circulation may collapse into shock, and the gut often stops moving, causing ileus. Persistent organ failure lasting more than forty-eight hours is the strongest marker of severe, life-threatening pancreatitis. Supporting failing organs buys time while pancreatic inflammation burns out."]);

S('Local complications','Pseudocysts and collections',
 [['Fluid collections',['Leaked pancreatic juice','Around the gland','Early: no wall yet','May resolve alone']],
  ['Pseudocyst',['Four weeks or more','Fibrous wall forms','No true epithelium','Hence pseudo, false']],
  ['Why it matters',['Pain, early satiety','Can rupture or bleed','Can become infected','Drainage if symptomatic']]],
 'A pseudocyst has a wall but no lining',
 ["Enzyme-rich fluid leaking from the injured gland collects in and around the pancreas. Early collections have no organized wall and often resolve on their own as inflammation settles. Others persist, enlarge, and become organized over the following weeks, changing their name and management. Imaging over time shows whether collections are shrinking or organizing.",
  "A pseudocyst is a collection of pancreatic juice enclosed by a fibrous wall that forms over four weeks or more. It is called pseudo, meaning false, because the wall lacks a true epithelial lining, unlike a genuine cyst. It contains fluid rich in amylase. That absent lining is exactly what examination questions love to test.",
  "Many pseudocysts cause no symptoms and simply need watching. Large ones cause pain, nausea, and early satiety by pressing on the stomach. They can also rupture, bleed, obstruct ducts, or become infected, and symptomatic or complicated pseudocysts may need endoscopic or surgical drainage. Infection of a collection, by contrast, demands prompt drainage and antibiotics."]);

S('Chronic causes','Chronic pancreatitis: causes',
 [['Alcohol, again',['Years of heavy use','Repeated acute attacks','Cumulative scarring','Commonest adult cause']],
  ['Cystic fibrosis',['Faulty C F T R channel','Thick duct secretions','Ducts plug and dilate','Young patients affected']],
  ['P R S S 1 mutation',['Trypsin gene altered','Trypsin resists switch-off','Hereditary pancreatitis','Childhood attacks recur']]],
 'Repeated injury, several roads in',
 ["Alcohol is also the commonest cause of chronic pancreatitis in adults. Years of heavy drinking produce repeated attacks of acute inflammation, and each episode leaves scar tissue behind. Over time the gland is gradually replaced by fibrosis, and function is lost permanently. Abstinence can slow progression, but established fibrosis does not reverse.",
  "In cystic fibrosis, the faulty C F T R chloride channel makes pancreatic duct secretions thick and sticky. Plugs block small ducts, pressure builds, and acinar tissue upstream is destroyed. Pancreatic insufficiency is often one of the earliest features of cystic fibrosis in children. Thick secretions also explain why enzyme replacement is needed so early.",
  "Hereditary pancreatitis comes from mutations in the P R S S 1 gene, which encodes trypsinogen. The altered trypsin resists being switched off, so it stays active too long inside the gland. Recurrent attacks begin in childhood and progress to chronic damage unusually early. A family history of early pancreatitis should always prompt genetic thinking."]);

S('Chronic pathology','Fibrosis and calcification',
 [['Scar replaces gland',['Acini lost over time','Dense fibrosis forms','Gland shrinks, hardens','Irreversible damage']],
  ['Duct changes',['Ducts dilate, distort','Protein plugs form','Calcium stones deposit','Calcification on imaging']],
  ['Islets survive longer',['Endocrine loss comes late','Exocrine fails first','A clue to sequence','Diabetes appears later']]],
 'A shrunken, calcified, scarred gland',
 ["Under the microscope, chronic pancreatitis shows acinar cells disappearing and being replaced by dense fibrous tissue. The gland becomes shrunken, firm, and distorted. Unlike acute inflammation, this scarring is irreversible, and lost acinar tissue does not regenerate in any meaningful way. Function lost to scar tissue is function lost for good.",
  "The ducts become irregularly dilated and distorted, with protein plugs inside them that later calcify into stones. Pancreatic calcification visible on imaging is a classic sign of chronic pancreatitis, especially alcohol-related disease, and helps separate it from other causes of abdominal pain. Calcification therefore points strongly toward chronic rather than acute disease.",
  "The islets of Langerhans are relatively resistant and survive longer than the enzyme-producing acini. So exocrine failure, with maldigestion, usually appears before endocrine failure and diabetes. That sequence, digestion first and glucose later, is a useful clinical clue to the pathology. Diabetes arriving years after steatorrhea fits this pathological sequence perfectly."]);

SC.push(CHECK(2,[
 ['Which enzyme test is preferred?','Lipase',"Checkpoint two. Pause and answer. First: which blood enzyme test is preferred for diagnosing acute pancreatitis, and why? The answer: lipase, because it rises higher, stays elevated longer, and is more specific to the pancreas than amylase, which falls within a few days. Timing of the blood test matters when interpreting a borderline result."],
 ['Why is a pseudocyst pseudo?','No epithelial lining',"Second: why is a pancreatic pseudocyst called pseudo rather than a true cyst? The answer: its wall is fibrous tissue formed over weeks around leaked pancreatic juice, and it has no true epithelial lining, unlike a genuine cyst. Four weeks of organization is the other half of that definition."],
 ['Gene in hereditary disease?','P R S S 1',"Third: which gene mutation causes hereditary pancreatitis? The answer: P R S S 1, encoding trypsinogen. The altered trypsin resists being switched off, so recurrent attacks start in childhood and progress early to chronic pancreatic damage. That family pattern also carries the highest pancreatic cancer risk."]]));

S('Chronic consequences','Steatorrhea, diabetes, pain',
 [['Exocrine failure',['Lipase output falls','Fat not digested','Steatorrhea: greasy stool','Vitamins A D E K lost']],
  ['Endocrine failure',['Islets eventually lost','Insulin falls','Diabetes develops','Glucagon lost too']],
  ['Pain',['Deep upper abdomen','To the back, relapsing','Worse after meals','Weight loss follows']]],
 'Digestion, glucose, and pain all fail',
 ["When lipase output falls too low, dietary fat cannot be digested or absorbed. The result is steatorrhea: pale, bulky, greasy, foul-smelling stools that are hard to flush. Fat-soluble vitamins A, D, E, and K are lost with the fat, causing deficiency over time. Enzyme capsules taken with meals can substantially improve fat absorption.",
  "Eventually the islets are destroyed as fibrosis advances, insulin production falls, and diabetes develops. Glucagon-producing cells are lost too, so blood sugar can swing unpredictably and hypoglycemia is a real risk. This pancreatic diabetes is sometimes called type three c. Insulin treatment therefore needs unusual care to avoid dangerous lows.",
  "Pain is often the dominant symptom: deep upper abdominal pain radiating to the back, relapsing over years and worsened by meals and alcohol. Fear of eating, maldigestion, and weight loss follow. Enzyme replacement, stopping alcohol, and pain control are the mainstays of care. Good chronic care treats pain, nutrition, glucose, and alcohol together."]);

S('Cancer risk and vigilance','Cancer risk rises',
 [['Chronic inflammation',['Decades of injury','D N A damage accrues','Duct cells transform','Adenocarcinoma risk up']],
  ['Hereditary risk highest',['P R S S 1 families','Risk many times higher','Earlier onset disease','Surveillance discussed']],
  ['Watch for change',['New jaundice appears','Pain pattern changes','Rapid weight loss','Do not assume flare']]],
 'New symptoms may mean cancer, not a flare',
 ["Years of chronic inflammation mean repeated cycles of injury and repair in pancreatic duct cells. That environment favors accumulating D N A damage and malignant transformation, so chronic pancreatitis raises the risk of pancreatic adenocarcinoma, particularly after decades of disease. Inflammation-driven cancer risk is a theme across many organs, pancreas included.",
  "The risk is highest in hereditary pancreatitis from P R S S 1 mutations, where inflammation begins in childhood and lifetime cancer risk is many times that of the general population. Smoking further multiplies the risk, which is another reason cessation matters so much. Surveillance decisions in these families belong in specialist pancreatic clinics.",
  "Clinically, the trap is assuming every symptom is another flare. New jaundice, a changed pain pattern, rapid weight loss, or suddenly worsening diabetes in chronic pancreatitis should prompt imaging for a tumor. Cancer and chronic pancreatitis can look deceptively alike. Vigilance, not reassurance, is the safe response to changed symptoms."]);

SC.push({title:'Acute versus chronic',steps:[
 "Compare the two patterns side by side. Acute pancreatitis is a sudden attack, usually from gallstones or alcohol, with enzyme leak, fat necrosis, and possibly hemorrhage. Chronic pancreatitis is years of cumulative injury, most often alcohol-related, ending in fibrosis and calcification. Same gland, opposite tempos: that contrast organizes the entire topic.",
 "Their laboratory signatures differ too. Acute disease shows markedly raised lipase and sometimes low calcium from saponification. In chronic disease, enzymes may be unimpressive because little gland remains, while imaging shows calcification, dilated ducts, and a shrunken, scarred pancreas instead. Imaging patterns therefore mirror the underlying pathology in each disease.",
 "Finally, the consequences diverge. Acute pancreatitis threatens shock, A R D S, and pseudocysts over days to weeks. Chronic pancreatitis threatens steatorrhea, diabetes, relentless pain, and increased cancer risk over years. Timing tells you which disease you are facing. Ask first whether this is days or years of disease."],
 html:()=>TABLE('Acute versus chronic',['Feature','Acute','Chronic'],
  [['Onset','Sudden attack','Years of injury',0],['Main causes','Gallstones, alcohol','Alcohol, C F, P R S S 1',0],
   ['Pathology','Necrosis, hemorrhage','Fibrosis, calcification',1],['Lipase','Markedly raised','Often normal or low',1],
   ['Key risks','Shock, A R D S, cyst','Steatorrhea, diabetes',2],['Cancer risk','Not the main issue','Raised over decades',2]],
  'Sudden necrosis versus slow scarring')});
SC.push({title:'Summary: pancreatitis',steps:[
 "Let us pull the whole lesson together. Pancreatitis is autodigestion: trypsin activates inside the gland and unleashes lipase, elastase, and proteases. Gallstones and alcohol cause most acute attacks, while alcohol, cystic fibrosis, and P R S S 1 drive chronic disease. Mechanism first, then causes, then consequences: that order never fails.",
 "The pathology explains the bedside signs. Fat necrosis with saponification lowers calcium, elastase-driven bleeding produces Grey Turner and Cullen signs, cytokines cause A R D S and shock, and leaked juice walled off by fibrous tissue becomes a pseudocyst without an epithelial lining. Each bedside sign is simply visible chemistry or visible anatomy.",
 "Chronic disease replaces gland with scar and calcium, so fat maldigestion causes steatorrhea, islet loss causes diabetes, and pain dominates daily life. Remember the sequence, respect new symptoms as possible cancer, and you have the framework for any pancreatitis question. That framework will carry you through almost any pancreatitis vignette."],
 html:()=>TABLE('Pancreatitis at a glance',['Piece','Mechanism','Clue'],
  [['Autodigestion','Trypsin on too early','Pain to the back',0],['Fat necrosis','Saponification traps Ca','Low blood calcium',0],
   ['Hemorrhage','Elastase digests vessels','Grey Turner, Cullen',1],['Severity','Cytokine organ injury','A R D S, shock',1],
   ['Pseudocyst','Juice, fibrous wall','No epithelial lining',2],['Chronic gland','Fibrosis, calcification','Steatorrhea, diabetes',2]],
  'Enzymes in the wrong place explain it all')});

const Q=[
 {q:"What is the central mechanism of acute pancreatitis?",o:["Premature activation of trypsin inside acinar cells, causing autodigestion","Autoimmune destruction of pancreatic islets","Bacterial invasion of the pancreatic duct","Obstruction of the cystic duct by a stone","Excess insulin secretion from a tumor"],a:0,w:"Trypsinogen converts to trypsin within the gland instead of the intestine; trypsin then activates other enzymes and the pancreas digests itself."},
 {q:"Which pair causes most cases of acute pancreatitis?",o:["Gallstones and alcohol","Viral infection and trauma","Hypercalcemia and hypothyroidism","Cystic fibrosis and hemochromatosis","Pregnancy and oral contraceptives"],a:0,w:"Gallstones blocking the ampulla and alcohol injuring acinar cells together account for the majority of acute attacks."},
 {q:"Hypocalcemia in severe acute pancreatitis is mainly due to:",o:["Calcium binding to free fatty acids in areas of fat necrosis (saponification)","Excess parathyroid hormone secretion","Vitamin D overdose","Calcium loss in the urine from diuretics","Failure of intestinal calcium absorption alone"],a:0,w:"Lipase splits fat into free fatty acids, which trap calcium as insoluble soaps, lowering circulating calcium."},
 {q:"Bluish discoloration of the flanks in pancreatitis is called:",o:["Grey Turner sign","Cullen sign","Murphy sign","Courvoisier sign","Trousseau sign"],a:0,w:"Grey Turner sign is flank ecchymosis from retroperitoneal blood tracking to the skin; Cullen sign is periumbilical."},
 {q:"Which enzyme test is generally preferred to diagnose acute pancreatitis?",o:["Lipase, because it is more specific and stays elevated longer","Amylase, because it never rises in other conditions","Alkaline phosphatase, because it reflects duct obstruction","Trypsinogen in stool, because it is fastest","Insulin, because it falls immediately"],a:0,w:"Lipase rises higher, persists longer, and is more pancreas-specific than amylase."},
 {q:"Severe acute pancreatitis is best defined by:",o:["Persistent organ failure such as ARDS, shock, or kidney injury","Amylase more than ten times normal","Pain lasting more than one hour","Presence of gallstones on ultrasound","Fever above 38 degrees"],a:0,w:"Persistent organ failure beyond 48 hours, driven by systemic inflammation, marks severe disease and predicts mortality."},
 {q:"A pancreatic pseudocyst differs from a true cyst because it:",o:["Has a fibrous wall without an epithelial lining","Contains keratin and hair","Is lined by mucin-producing epithelium","Always communicates with the stomach","Is present from birth"],a:0,w:"A pseudocyst is leaked pancreatic juice walled off by fibrous tissue over weeks; hence 'pseudo'."},
 {q:"Hereditary pancreatitis is most often caused by mutation in:",o:["PRSS1, encoding trypsinogen","CFTR chloride channel only in adults","MEN1 tumor suppressor","APC tumor suppressor","BRCA2 DNA repair gene"],a:0,w:"PRSS1 mutations make trypsin resistant to inactivation, causing recurrent childhood attacks progressing to chronic disease."},
 {q:"Steatorrhea in chronic pancreatitis results from:",o:["Loss of lipase output, so dietary fat is not digested","Excess bile salt production","Rapid gastric emptying after meals","Overgrowth of fat-producing islet cells","Blockage of the thoracic duct"],a:0,w:"Exocrine failure means insufficient lipase; undigested fat appears in pale, greasy stools and fat-soluble vitamins are lost."},
 {q:"Which finding is classic on imaging in chronic pancreatitis?",o:["Pancreatic calcification with dilated, distorted ducts","A uniformly enlarged, edematous gland","A single thin-walled epithelial cyst","Complete absence of the pancreas","Gas in the pancreatic duct in every case"],a:0,w:"Calcified protein plugs and stones in distorted ducts within a shrunken fibrotic gland are the hallmark of chronic pancreatitis."}
];
const V=[
 {t:"Pain boring to the back",s:"A 52-year-old woman with known gallstones develops sudden severe upper abdominal pain radiating to her back, with vomiting. Lipase is eight times the upper limit of normal. Ultrasound shows a stone near the ampulla.",q:"What is the most likely mechanism of her illness?",o:["Premature intrapancreatic trypsin activation causing autodigestion","Autoimmune attack on beta cells","Rupture of a pancreatic pseudocyst","Malignant obstruction of the bile duct","Bacterial cholangitis with sepsis"],a:0,w:["Gallstone obstruction triggers early trypsin activation inside acinar cells; enzymes digest the gland itself, producing pain and a markedly raised lipase.","Beta-cell autoimmunity causes type 1 diabetes, not acute severe pain with high lipase.","No prior pancreatitis or collection is described, and rupture would not explain the gallstone presentation.","Cancer obstruction causes painless progressive jaundice, not sudden pain with very high lipase.","Cholangitis causes fever, jaundice, and right upper quadrant pain; lipase would not be eight times normal."]},
 {t:"Falling calcium and breathlessness",s:"A 45-year-old man admitted with alcohol-related acute pancreatitis becomes hypotensive on day two, with falling blood calcium and worsening oxygen levels. Imaging shows pancreatic necrosis with chalky deposits in surrounding fat.",q:"What best explains the hypocalcemia?",o:["Saponification: calcium binding free fatty acids in fat necrosis","Primary hypoparathyroidism unmasked by illness","Excess calcitonin from a thyroid tumor","Calcium chelation by transfused blood products","Vitamin D deficiency from poor diet alone"],a:0,w:["Lipase-driven fat necrosis releases fatty acids that trap calcium as soaps; the chalky deposits are saponification, and breathlessness suggests ARDS from systemic inflammation.","No neck surgery or chronic features suggest hypoparathyroidism; the timing fits severe pancreatitis.","Medullary thyroid carcinoma is not suggested and calcitonin excess rarely lowers calcium this way.","No transfusion is mentioned, and citrate effects are transient.","Chronic deficiency would not explain the abrupt fall alongside necrosis and shock."]},
 {t:"Greasy stools and new diabetes",s:"A 58-year-old man with decades of heavy alcohol use reports pale, bulky, greasy stools, weight loss, and chronic upper abdominal pain radiating to his back. Imaging shows a shrunken pancreas with calcifications. Fasting glucose is elevated.",q:"What is the underlying pathology?",o:["Chronic pancreatitis with fibrosis replacing acini and islets","Acute hemorrhagic pancreatitis","Pancreatic pseudocyst compressing the stomach","Autoimmune pancreatitis with sausage-shaped gland","Cystic fibrosis presenting for the first time"],a:0,w:["Years of alcohol injury produce irreversible fibrosis and calcification; lipase loss causes steatorrhea and islet loss causes diabetes.","Acute hemorrhagic disease is a sudden catastrophic attack, not years of steatorrhea with calcification.","A pseudocyst causes pressure symptoms, not calcification, steatorrhea, and diabetes together.","Autoimmune pancreatitis typically shows diffuse enlargement and responds to steroids; calcification and this history fit alcohol-related chronic disease.","Cystic fibrosis presents in childhood with lung disease, not first at 58 with heavy alcohol use."]},
 {t:"Attacks since childhood",s:"A 19-year-old has had recurrent episodes of acute pancreatitis since age nine. Her father had the same pattern and developed chronic pancreatitis and diabetes by age forty. Genetic testing is planned.",q:"Which gene is most likely mutated?",o:["PRSS1 encoding trypsinogen","MEN1","APC","HFE","LDL receptor"],a:0,w:["PRSS1 mutations make trypsin resistant to switch-off, causing hereditary pancreatitis with childhood onset and high later cancer risk.","MEN1 causes parathyroid, pituitary, and pancreatic endocrine tumors, not recurrent childhood pancreatitis.","APC mutation causes familial adenomatous polyposis of the colon.","HFE mutation causes hemochromatosis with iron overload.","LDL receptor mutation causes familial hypercholesterolemia."]}
];
ANIM.lesson({slug:"pancreas-pancreatitis",audio:1,les:["p-pancreas"],title:"Acute and chronic pancreatitis",
 crumb:"Pathology · Pancreas, gallbladder and liver",lede:"How the pancreas digests itself: gallstones, alcohol, and premature trypsin activation in acute pancreatitis, fat necrosis, hemorrhage, ARDS, and pseudocysts, then fibrosis, calcification, steatorrhea, and diabetes in chronic disease.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Core mechanism</td><td>Premature trypsin activation inside acinar cells; autodigestion</td></tr>
<tr><td>Acute causes</td><td>Gallstones and alcohol lead; also high triglycerides, high calcium, drugs, trauma, ERCP</td></tr>
<tr><td>Fat necrosis</td><td>Lipase splits fat; saponification traps calcium, causing hypocalcemia</td></tr>
<tr><td>Hemorrhage</td><td>Elastase digests vessels; Grey Turner (flanks) and Cullen (umbilicus) signs</td></tr>
<tr><td>Diagnosis</td><td>Two of three: typical pain, lipase or amylase 3x normal, imaging; lipase preferred</td></tr>
<tr><td>Severity</td><td>Persistent organ failure: ARDS, shock, kidney injury</td></tr>
<tr><td>Pseudocyst</td><td>Leaked juice in a fibrous wall after 4+ weeks; no epithelial lining</td></tr>
<tr><td>Chronic causes</td><td>Alcohol, cystic fibrosis (CFTR), hereditary PRSS1 mutation</td></tr>
<tr><td>Chronic gland</td><td>Fibrosis and calcification; steatorrhea, diabetes, chronic pain</td></tr>
<tr><td>Cancer risk</td><td>Raised after decades of inflammation, highest in hereditary disease</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Trypsin is the switch:</b> activate it in the wrong place and lipase, elastase, and proteases follow.</div>
<div class="pearl"><b>Low calcium means fat necrosis:</b> saponification is chemistry you can see as chalky deposits.</div>
<div class="pearl"><b>New jaundice in chronic disease:</b> do not assume a flare; image for pancreatic cancer.</div></div>`,quiz:Q,cases:V});
