/* Animated lesson: Jaundice and hepatitis (MedPath Pathology). Original content. */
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

S('Bilirubin metabolism','Bilirubin: from heme to bile',
 [['Old red cells break down',['Spleen macrophages','Heme becomes biliverdin','Then unconjugated','bilirubin is released']],
  ['Liver makes it soluble',['Albumin carries it in','UGT1A1 adds glucuronic','acid inside hepatocyte']],
  ['Bile carries it out',['Conjugated bilirubin','enters bile canaliculi','Gut bacteria make','urobilinogen, stercobilin']]],
 'Jaundice means production, handling, or drainage has failed',
 ["Most bilirubin comes from old red blood cells removed by macrophages, mainly in the spleen. Their heme is opened to biliverdin, then reduced to unconjugated bilirubin. This form is fat soluble and potentially toxic, so it travels tightly bound to albumin and cannot be filtered into urine by the kidney.",
  "Inside the hepatocyte, the enzyme U G T 1 A 1 attaches glucuronic acid to bilirubin. This conjugation makes it water soluble and ready for excretion. The step matters clinically because reduced enzyme activity, liver injury, or overwhelming red cell breakdown can each raise mainly unconjugated bilirubin in blood.",
  "Conjugated bilirubin is pumped into bile canaliculi and flows to the intestine. Gut bacteria convert it to urobilinogen and stercobilin, which gives stool its brown color. Some urobilinogen is reabsorbed and excreted in urine, so changes in stool and urine color help localize where the pathway is blocked."]);

S('Unconjugated vs conjugated','Two fractions, two different stories',
 [['Unconjugated rises',['Too much production','Poor uptake or','poor conjugation','Urine bilirubin absent']],
  ['Conjugated rises',['Hepatocyte injury or','blocked bile flow','Water soluble, so','urine bilirubin present']],
  ['Bedside clues',['Pale stool: little bile','Dark urine: conjugated','Itching: bile salts','Scleral icterus first']]],
 'Fractionate bilirubin before guessing the cause',
 ["Unconjugated hyperbilirubinemia points before or at conjugation: excess heme production, impaired hepatic uptake, or reduced U G T 1 A 1 activity. Because this fraction is albumin bound and not water soluble, bilirubin does not appear in urine. The patient may look yellow, yet urine color from bilirubin stays normal.",
  "Conjugated hyperbilirubinemia means bilirubin was processed but cannot leave properly, either because hepatocytes are injured or bile ducts are obstructed. Being water soluble, it spills into urine and darkens it. Reduced bile reaching gut can pale the stool, while retained bile salts often cause troublesome itching.",
  "Jaundice becomes visible when serum bilirubin rises enough, often first in the sclera because elastin binds bilirubin. Always split total bilirubin into fractions and read it beside enzymes: A L T and A S T suggest hepatocyte injury, while alkaline phosphatase and G G T suggest cholestasis or duct obstruction."]);

S('Inherited bilirubin disorders','Inherited defects along the pathway',
 [['Gilbert and Crigler-Najjar',['Low UGT1A1 activity','Gilbert: mild, fasting','Crigler type 1: absent','Severe newborn jaundice']],
  ['Dubin-Johnson, Rotor',['Conjugated bilirubin','Export or reuptake flaw','Dubin: black liver','Rotor: no black liver']],
  ['Pattern recognition',['Gilbert: benign episodes','Crigler: kernicterus risk','Dubin/Rotor: mild','Otherwise well patient']]],
 'Enzyme absent is dangerous; export flaws are usually mild',
 ["Gilbert syndrome reflects mildly reduced U G T 1 A 1 expression, so unconjugated bilirubin rises during fasting, illness, or stress, then settles. Crigler-Najjar type one has essentially absent enzyme activity, causing severe unconjugated jaundice from birth. Type two retains some activity and is usually less severe but still important.",
  "Dubin-Johnson and Rotor syndromes cause conjugated hyperbilirubinemia despite otherwise fairly normal liver tests. Dubin-Johnson impairs canalicular export of conjugated bilirubin and darkens the liver with pigment. Rotor involves defective hepatic reuptake of conjugated bilirubin and does not produce that characteristic black liver appearance on biopsy.",
  "The danger is not yellow color alone but unconjugated bilirubin crossing into the newborn brain, causing kernicterus with movement and hearing injury. That risk explains urgent treatment in severe Crigler-Najjar and newborn hemolysis, whereas Gilbert, Dubin-Johnson, and Rotor are generally benign and need recognition more than aggressive therapy."]);

S('Hemolysis and jaundice','Hemolysis: production overwhelms the liver',
 [['Red cells destroyed early',['Heme load surges','Unconjugated fraction up','Liver conjugation','cannot keep pace']],
  ['Supporting labs',['Anemia, reticulocytosis','L D H raised','Haptoglobin low','Spherocytes or schistocytes']],
  ['Urine and stool',['No urine bilirubin','Urobilinogen may rise','Stool often darker','Gallstones more likely']]],
 'Jaundice plus anemia should make you hunt hemolysis',
 ["When red blood cells are destroyed faster than usual, macrophages process a surge of heme and release more unconjugated bilirubin than the liver can conjugate. Causes include autoimmune hemolysis, inherited membrane or enzyme defects, sickle cell disease, infections, and mechanical destruction across abnormal valves or clots.",
  "Look beyond bilirubin for the hemolysis pattern: anemia with reticulocytosis shows marrow compensation, lactate dehydrogenase rises from red cell contents, and haptoglobin falls as it scavenges free hemoglobin. The smear may show spherocytes, sickled cells, parasites, or schistocytes, each steering the search toward a different mechanism.",
  "Because the excess pigment is unconjugated, bilirubin itself stays out of urine, although urobilinogen excretion can increase and stool may darken from extra stercobilin. Chronic hemolysis also loads bile with pigment, predisposing to black pigment gallstones that can later add obstructive, conjugated jaundice on top."]);

S('Viral hepatitis A to E','Five viruses, different routes and risks',
 [['A and E: enteric',['Fecal-oral spread','Usually acute illness','No chronic hepatitis','E severe in pregnancy']],
  ['B, C, D: blood-borne',['Blood, sex, perinatal','B and C can persist','D needs hepatitis B','Chronic liver disease']],
  ['Shared acute picture',['Fatigue, nausea','Right upper pain','Dark urine, jaundice','A L T often very high']]],
 'Route predicts chronicity: A and E clear, B and C may stay',
 ["Hepatitis A and E spread mainly by the fecal oral route through contaminated food or water. They cause acute hepatitis and do not establish chronic infection. Hepatitis E is usually self limited too, but it can be especially severe during pregnancy, so that history should raise concern quickly.",
  "Hepatitis B and C spread through blood, sexual exposure, and from mother to baby, and both can persist for years. Hepatitis D is defective and needs hepatitis B surface antigen to replicate. Chronic B or C quietly drives fibrosis, cirrhosis, and hepatocellular carcinoma over decades.",
  "Acute viral hepatitis often begins with fatigue, nausea, appetite loss, and right upper abdominal discomfort before jaundice and dark urine appear. A L T may climb into the thousands as immune cells attack infected hepatocytes. Serology and viral nucleic acid tests, not symptoms alone, identify which virus is responsible."]);

SC.push(CHECK(1,[
 ['Which fraction appears in urine?','Conjugated bilirubin',"Checkpoint one. Pause and answer. First: which bilirubin fraction can appear in urine? The answer: conjugated bilirubin, because conjugation makes it water soluble. Unconjugated bilirubin travels bound to albumin, so even with obvious jaundice from hemolysis or Gilbert syndrome, urine bilirubin remains completely absent despite the yellow eyes."],
 ['Black liver, conjugated rise?','Dubin-Johnson syndrome',"Second: conjugated hyperbilirubinemia with a black pigmented liver points to which inherited disorder? The answer: Dubin-Johnson syndrome, from defective canalicular export. Rotor syndrome also raises conjugated bilirubin, but the liver is not black, and both are usually benign conditions in an otherwise completely well patient."],
 ['Which viruses turn chronic?','Hepatitis B and C',"Third: which hepatitis viruses commonly establish chronic infection? The answer: hepatitis B and C, with D only alongside B. Hepatitis A and E are enteric and acute, although E can be severe in pregnancy. Route of spread is therefore a powerful clue to long term risk."]]));

S('Hepatitis B markers','Hepatitis B markers tell the timeline',
 [['Surface antigen and antibody',['H B s A g: infection','Anti-H B s: immunity','From vaccine or','past infection']],
  ['Core and e markers',['Anti-H B c: exposure','I g M early, I g G later','H B e A g: replication','Anti-H B e: lower activity']],
  ['Window period',['H B s A g gone','Anti-H B s not yet','Anti-H B c I g M','may be the only clue']]],
 'Read B markers as a story, not as isolated positives',
 ["Hepatitis B surface antigen, H B s A g, signals current infection, whether acute or chronic. Antibody to surface antigen, anti-H B s, signals immunity after vaccination or recovery. A vaccinated person has anti-H B s alone, while someone who recovered naturally also carries antibody to core antigen.",
  "Core antibody, anti-H B c, marks real exposure to the virus because core antigen is not in the vaccine. I g M anti-H B c suggests recent acute infection, while I g G persists afterward. H B e A g generally indicates active replication and high infectivity; anti-H B e often marks lower replication.",
  "In the window period, surface antigen has cleared but surface antibody has not yet appeared, so both can be negative during resolving acute hepatitis B. I g M anti-H B c may be the only positive marker then. Missing this pattern can falsely reassure clinicians despite recent infection."]);

S('Chronic B and hepatitis D','Chronic hepatitis B and its partner D',
 [['Persistence beyond 6 months',['H B s A g stays positive','Immune tolerance early','Later immune clearance','Flares injure liver']],
  ['Silent damage',['Fibrosis progresses','Cirrhosis over years','Cancer can arise','even without cirrhosis']],
  ['Hepatitis D superinfection',['Needs H B s A g','Coinfection or later','Superinfection worse','Rapid severe disease']]],
 'Chronic B can scar quietly and seed cancer early',
 ["Chronic hepatitis B is defined by surface antigen persisting beyond six months. Early immune tolerant infection may show high viral load with little inflammation, especially after perinatal acquisition. Later, immune clearance attacks infected hepatocytes, causing flares of A L T and cumulative scarring over repeated episodes.",
  "Much of the damage is immune mediated rather than directly viral, so a person can feel well while fibrosis advances. Cirrhosis brings portal hypertension and liver failure, and hepatitis B can cause hepatocellular carcinoma even before cirrhosis because viral D N A integrates into hepatocyte genomes.",
  "Hepatitis D needs hepatitis B surface antigen as its envelope, so it only infects people with B. Simultaneous coinfection often clears with B, but superinfection of a chronic B carrier is more dangerous, frequently causing severe acute deterioration and faster progression to cirrhosis. Vaccinating against B prevents D."]);

S('Hepatitis C chronicity','Hepatitis C: quiet, chronic, curable',
 [['Acute infection is silent',['Often no jaundice','Antibody appears later','R N A proves virus','present right now']],
  ['Most become chronic',['About three quarters','persist without therapy','Slow fibrosis','Cirrhosis, cancer risk']],
  ['Extrahepatic clues',['Cryoglobulinemia','Membranoproliferative','glomerulonephritis','Porphyria cutanea tarda']]],
 'Antibody shows exposure; R N A shows active hepatitis C',
 ["Acute hepatitis C is often silent or mild, so many infections are discovered years later. Anti-H C V antibody shows exposure but cannot distinguish cleared infection from ongoing disease. Detecting H C V R N A proves virus is present now and is essential before labeling someone as chronically infected or needing treatment.",
  "Unlike hepatitis A, hepatitis C persists in roughly three quarters of infected people without treatment. Chronic inflammation slowly produces fibrosis, then cirrhosis, portal hypertension, and hepatocellular carcinoma. Modern direct acting antivirals can cure most infections, which makes finding these silent cases especially valuable for patients and contacts.",
  "Hepatitis C also causes immune complex and extrahepatic disease, including mixed cryoglobulinemia with purpura and joint pain, membranoproliferative glomerulonephritis, and porphyria cutanea tarda with fragile blistering skin. Those clues should prompt testing even when liver enzymes are only modestly abnormal or jaundice is completely absent."]);

S('Alcoholic vs viral hepatitis','Alcoholic versus viral hepatitis',
 [['Alcohol pattern',['A S T above A L T','Ratio about two to one','Values often under 300','G G T raised']],
  ['Viral pattern',['A L T often dominates','Can exceed 1000','Serology positive','Exposure history fits']],
  ['Tissue and course',['Ballooning, Mallory bodies','Neutrophils, steatosis','Abstinence helps','Severe disease: high risk']]],
 'Enzyme pattern hints, but history and serology decide',
 ["Alcoholic hepatitis classically shows A S T greater than A L T, often around two to one, with values usually below three hundred. Alcohol injures mitochondria rich in A S T and lowers pyridoxal phosphate needed for A L T activity. G G T often rises from enzyme induction and cholestasis.",
  "Acute viral hepatitis more often shows A L T equal to or above A S T, sometimes climbing well above one thousand during immune mediated hepatocyte necrosis. That contrast is a clue, not proof, because advanced cirrhosis, muscle injury, ischemia, and drugs can distort enzyme patterns.",
  "Under the microscope alcoholic hepatitis shows steatosis, hepatocyte ballooning, Mallory Denk bodies, and neutrophil rich inflammation, often on chronic fibrosis. Jaundice with coagulopathy signals severe disease and high short term mortality. Sustained abstinence is central treatment, while viral causes need specific serologic confirmation and antiviral planning."]);

S('Reading hepatitis serology','Serology patterns at the bedside',
 [['Hepatitis A and E',['I g M anti-H A V: acute','I g G anti-H A V: immune','I g M anti-H E V: acute','Travel, food, water']],
  ['Hepatitis B patterns',['Vaccine: anti-H B s only','Recovered: plus anti-H B c','Chronic: H B s A g stays','Window: I g M core only']],
  ['Hepatitis C pattern',['Antibody: exposure','R N A: active virus','Antibody stays positive','after cure or clearance']]],
 'Ask three questions: infected, immune, or replicating?',
 ["For hepatitis A, I g M anti-H A V marks acute infection, while I g G indicates past infection or vaccine immunity. Hepatitis E testing similarly uses I g M anti-H E V and sometimes R N A, especially with travel, contaminated water, pregnancy, or unexplained acute liver failure.",
  "Hepatitis B patterns separate cleanly when read together: vaccine immunity is anti-H B s alone, recovery adds anti-H B c, and chronic infection keeps H B s A g positive beyond six months. The window period hides between antigen loss and antibody gain, leaving I g M core antibody as the key clue.",
  "Hepatitis C antibody remains positive after spontaneous clearance or successful antiviral cure, so it cannot prove active disease. Always confirm with H C V R N A when deciding infectivity and treatment. The same logic applies broadly: antibody records immune memory, while antigen or nucleic acid records the virus."]);

SC.push(CHECK(2,[
 ['Only IgM core positive: when?','Hepatitis B window',"Checkpoint two. Pause and answer. First: surface antigen negative, surface antibody negative, but I g M core antibody positive. When does that happen? The answer: the hepatitis B window period, during resolving acute infection after antigen clears and before protective surface antibody finally appears in the blood."],
 ['AST twice ALT suggests?','Alcoholic hepatitis',"Second: A S T about twice A L T, both below three hundred, in a heavy drinker suggests what? The answer: alcoholic hepatitis. Viral hepatitis usually pushes A L T as high or higher, often far above one thousand, but serology and history still decide the final diagnosis."],
 ['Active hepatitis C proof?','H C V R N A positive',"Third: what proves active hepatitis C rather than past exposure? The answer: positive H C V R N A. Antibody stays positive after clearance or cure, so antibody alone cannot show current infection, infectivity, or need for antiviral therapy. Always confirm with the viral load test."]]));

S('Autoimmune hepatitis','Autoimmune hepatitis: immune attack on liver',
 [['Who and how it presents',['More often women','Fatigue, jaundice','Other autoimmune disease','Can flare acutely']],
  ['Laboratory signature',['A N A or anti-smooth','muscle antibody','High I g G level','Viral tests negative']],
  ['Biopsy and treatment',['Interface hepatitis','Plasma cell rich','Steroids, azathioprine','Relapse if stopped early']]],
 'Young woman, high I g G, plasma cells: think autoimmune',
 ["Autoimmune hepatitis occurs when immune tolerance to hepatocyte antigens breaks down, more often in women and sometimes alongside thyroid disease, ulcerative colitis, or other autoimmune disorders. Presentation ranges from silent enzyme elevation to jaundice and acute severe hepatitis that can closely mimic acute viral infection at first.",
  "The laboratory signature combines raised transaminases with high serum I g G and autoantibodies such as A N A or anti smooth muscle antibody in type one disease. Anti L K M one antibodies mark type two, more common in children. Viral serology should be negative.",
  "Biopsy typically shows interface hepatitis, where inflammation crosses the limiting plate, with a plasma cell rich infiltrate and hepatocyte rosettes. Corticosteroids with azathioprine usually induce remission, but stopping treatment early commonly relapses. Untreated disease can progress to cirrhosis despite having a clearly treatable immune mechanism driving it."]);

S('Drug injury and fulminant failure','Drug injury and fulminant liver failure',
 [['Acetaminophen toxicity',['Excess dose saturates','safe pathways, N A P Q I','Glutathione depleted','Centrilobular necrosis']],
  ['Other drug injury',['Days to months later','Hepatocellular or','cholestatic pattern','Stop the culprit drug']],
  ['Fulminant failure',['Encephalopathy plus','coagulopathy quickly','No prior cirrhosis','Transplant evaluation']]],
 'N A P Q I plus empty glutathione equals zone three necrosis',
 ["At normal doses acetaminophen is safely conjugated, but overdose saturates those pathways and shunts more drug through cytochrome P four fifty to toxic N A P Q I. Glutathione normally detoxifies it; once depleted, N A P Q I injures centrilobular hepatocytes, causing massive necrosis and very high transaminases.",
  "N acetylcysteine replenishes glutathione and works best early, so do not wait for jaundice before treating a significant overdose. Other drugs cause idiosyncratic injury days to months after starting, with hepatocellular, cholestatic, or mixed patterns. Stopping the culprit and documenting it are essential first steps.",
  "Fulminant, or acute, liver failure means encephalopathy and coagulopathy developing rapidly in someone without prior cirrhosis. Causes include acetaminophen, viral hepatitis, autoimmune disease, ischemia, and toxins. Hypoglycemia, kidney failure, cerebral edema, and infection can follow, so early transfer to a transplant center for evaluation can be truly lifesaving."]);

SC.push({title:'Comparison: hepatitis patterns',steps:[
 "Use this table to separate the main hepatitis patterns quickly. Hepatitis A and E are enteric and acute, B and C are blood borne and may persist, alcohol gives an A S T dominant pattern, and autoimmune disease adds autoantibodies with high I g G.",
 "Notice how each row pairs mechanism with a discriminating clue rather than relying on jaundice alone. Serology, viral nucleic acid, alcohol history, drug timeline, and enzyme pattern together narrow the cause far better than any single laboratory value viewed in isolation from the whole patient.",
 "When the pattern does not fit, reconsider mixed disease: a chronic hepatitis C carrier can also drink heavily, take hepatotoxic drugs, or develop autoimmune overlap. Naming every active mechanism matters because treatment differs, from antivirals and abstinence to immunosuppression or stopping an offending drug promptly and permanently."],
 html:()=>TABLE('Hepatitis patterns compared',['Cause','Pattern clue','Key test'],
  [['Hepatitis A / E','Enteric, acute only','IgM antibody',0],['Hepatitis B','HBsAg persists if chronic','HBV DNA, markers',0],
   ['Hepatitis C','Silent, often chronic','HCV RNA',1],['Alcoholic','AST about twice ALT','History, GGT',1],
   ['Autoimmune','High IgG, plasma cells','ANA, SMA, biopsy',2],['Acetaminophen','Zone 3 necrosis, huge ALT','Level, timeline',2]],
  'Mechanism plus clue beats jaundice alone')});

SC.push({title:'Summary: jaundice and hepatitis',steps:[
 "Summary first half: bilirubin begins as heme, travels unconjugated on albumin, is conjugated by U G T 1 A 1, then leaves in bile. Hemolysis and Gilbert raise the unconjugated fraction, while Dubin-Johnson, Rotor, hepatocyte injury, and duct blockage each raise the conjugated fraction instead.",
 "Summary second half: hepatitis A and E are acute and enteric, B and C may become chronic, and D needs B. Read B markers as a timeline, confirm C with R N A, and remember the window period where I g M core antibody stands alone.",
 "Finally, separate alcohol, autoimmune disease, and drugs by pattern and timeline, and treat fulminant failure as an emergency with encephalopathy and coagulopathy. Fractionate bilirubin, read enzymes together, test serology properly, and the yellow patient usually tells you exactly where the bilirubin pathway actually broke down."],
 html:()=>TABLE('Jaundice and hepatitis at a glance',['Piece','Mechanism','Clue'],
  [['Unconjugated rise','Overproduction, low UGT1A1','No urine bilirubin',0],['Conjugated rise','Export failure or blockage','Dark urine, pale stool',0],
   ['Hepatitis B window','Antigen gone, antibody late','IgM anti-HBc only',1],['Hepatitis C','Chronic in most untreated','RNA proves activity',1],
   ['Alcoholic hepatitis','Mitochondrial AST release','AST about twice ALT',2],['Fulminant failure','Massive hepatocyte loss','Encephalopathy, high INR',2]],
  'Fractionate, pattern-match, then confirm with tests')});

const Q=[
 {q:"Which bilirubin fraction appears in urine during obstructive jaundice?",o:["Conjugated bilirubin, because it is water soluble","Unconjugated bilirubin, because it binds albumin","Neither fraction ever appears in urine","Only bilirubin bound to haptoglobin","Only bilirubin inside red blood cells"],a:0,w:"Conjugation makes bilirubin water soluble, so conjugated bilirubin can be filtered into urine and darken it. Unconjugated bilirubin is albumin bound and does not appear in urine."},
 {q:"A teenager has mild unconjugated jaundice during fasting and illness, with otherwise normal liver tests. Most likely diagnosis?",o:["Gilbert syndrome from reduced UGT1A1 expression","Dubin-Johnson syndrome from export failure","Hepatitis C with chronic infection","Alcoholic hepatitis with AST dominance","Autoimmune hepatitis with high IgG"],a:0,w:"Gilbert syndrome mildly reduces UGT1A1 activity, causing episodic unconjugated hyperbilirubinemia with fasting or stress in an otherwise well person."},
 {q:"Which inherited disorder causes conjugated hyperbilirubinemia and a black pigmented liver?",o:["Dubin-Johnson syndrome","Gilbert syndrome","Crigler-Najjar type 1","Rotor syndrome","Hereditary spherocytosis"],a:0,w:"Dubin-Johnson impairs canalicular export of conjugated bilirubin and deposits dark pigment in hepatocytes. Rotor syndrome lacks the black liver."},
 {q:"Jaundice with anemia, reticulocytosis, raised LDH, and low haptoglobin most strongly suggests what mechanism?",o:["Hemolysis overwhelming conjugation","Common bile duct obstruction by stone","Defective canalicular export of bilirubin","Autoimmune attack on hepatocytes","Acetaminophen centrilobular necrosis"],a:0,w:"That laboratory pattern is hemolysis: red cell destruction floods the liver with heme, raising unconjugated bilirubin while marrow compensation raises reticulocytes."},
 {q:"Which hepatitis virus is most dangerous in pregnancy despite usually causing acute self-limited disease?",o:["Hepatitis E","Hepatitis A","Hepatitis C","Hepatitis D alone","Hepatitis B vaccine strain"],a:0,w:"Hepatitis E is enteric and acute like A, but it can cause severe or fulminant disease during pregnancy."},
 {q:"A vaccinated person with no prior hepatitis B infection should show which serologic pattern?",o:["Anti-HBs positive, anti-HBc negative","HBsAg positive, anti-HBs negative","IgM anti-HBc positive only","HBeAg positive, anti-HBe negative","Anti-HCV positive, HCV RNA negative"],a:0,w:"The vaccine contains surface antigen only, so immunity shows anti-HBs without anti-HBc. Core antibody marks natural exposure."},
 {q:"During the hepatitis B window period, which marker may be the only positive finding?",o:["IgM anti-HBc","HBsAg","Anti-HBs","HBeAg","Anti-HCV"],a:0,w:"In the window, HBsAg has cleared and anti-HBs has not yet appeared, leaving IgM anti-HBc as the clue to recent acute infection."},
 {q:"What test proves active hepatitis C infection rather than past cleared exposure?",o:["HCV RNA detection","Anti-HCV antibody alone","Raised alkaline phosphatase","IgM anti-HAV","Anti-smooth muscle antibody"],a:0,w:"Anti-HCV stays positive after clearance or cure. HCV RNA shows virus present now and confirms active infection."},
 {q:"AST about twice ALT, both under 300, with raised GGT in a heavy drinker most suggests which diagnosis?",o:["Alcoholic hepatitis","Acute hepatitis A","Autoimmune hepatitis","Dubin-Johnson syndrome","Gilbert syndrome"],a:0,w:"Alcoholic hepatitis classically shows AST greater than ALT, roughly two to one, usually below 300, unlike viral hepatitis where ALT often dominates and exceeds 1000."},
 {q:"Acetaminophen overdose injures which liver zone, through which toxic metabolite?",o:["Centrilobular zone 3, through NAPQI after glutathione depletion","Periportal zone 1, through unconjugated bilirubin","Midzonal zone 2, through anti-HBc immune complexes","Bile duct epithelium, through conjugated bilirubin","Kupffer cells only, through haptoglobin loss"],a:0,w:"Overdose shunts acetaminophen to NAPQI; once glutathione is depleted, centrilobular hepatocytes necrose. N-acetylcysteine restores glutathione and works best early."}
];
const V=[
 {t:"Yellow during exams",s:"A 19-year-old student notices yellow eyes during exam week after skipping meals. Bilirubin is mostly unconjugated, hemoglobin and liver enzymes are normal, and urine bilirubin is absent. Similar episodes resolved before.",q:"What is the most likely diagnosis?",o:["Gilbert syndrome","Dubin-Johnson syndrome","Acute hepatitis B","Alcoholic hepatitis","Autoimmune hepatitis"],a:0,
  w:["Correct: mild UGT1A1 reduction causes episodic unconjugated jaundice with fasting or stress and otherwise normal tests.","Dubin-Johnson raises conjugated bilirubin and would put bilirubin in urine.","Acute hepatitis B usually raises ALT markedly and shows HBsAg or IgM anti-HBc.","Alcoholic hepatitis shows AST dominance and a heavy drinking history, absent here.","Autoimmune hepatitis raises transaminases and IgG with autoantibodies, not isolated unconjugated bilirubin."]},
 {t:"Needle-stick follow-up",s:"A nurse tested months after exposure has anti-HCV positive, mildly raised ALT, and no jaundice. She asks whether she currently carries hepatitis C and needs treatment.",q:"Which test answers her question?",o:["HCV RNA viral load","Repeat anti-HCV antibody","IgM anti-HAV","Serum haptoglobin","Anti-smooth muscle antibody"],a:0,
  w:["Correct: HCV RNA proves active virus now; antibody only proves exposure and persists after clearance.","Repeating antibody cannot separate cleared from active infection.","IgM anti-HAV tests acute hepatitis A, not hepatitis C activity.","Haptoglobin assesses hemolysis, not viral replication.","Anti-smooth muscle antibody points toward autoimmune hepatitis, not HCV activity."]},
 {t:"Confusing B panel",s:"A patient recovering from acute jaundice has HBsAg negative, anti-HBs negative, and IgM anti-HBc positive. ALT is falling. A colleague says hepatitis B is excluded because surface markers are negative.",q:"How should this panel be interpreted?",o:["Window period of resolving acute hepatitis B","Vaccine immunity to hepatitis B","Chronic hepatitis B with high replication","Never exposed to hepatitis B","Hepatitis D infection without B"],a:0,
  w:["Correct: antigen has cleared before antibody appears, leaving IgM anti-HBc as the marker in the window period.","Vaccine immunity would show anti-HBs positive and anti-HBc negative.","Chronic B keeps HBsAg positive beyond six months, unlike this panel.","IgM anti-HBc proves recent exposure, so never exposed is wrong.","Hepatitis D requires HBsAg, which is absent, and does not explain IgM anti-HBc."]},
 {t:"Overdose and confusion",s:"A 24-year-old takes a large acetaminophen overdose, then develops vomiting, ALT in the thousands, rising INR, hypoglycemia, and confusion two days later. There is no prior liver disease.",q:"What is the best interpretation and priority?",o:["Acute liver failure; give N-acetylcysteine and arrange urgent transplant-center evaluation","Gilbert syndrome; reassure and discharge","Dubin-Johnson syndrome; observe as outpatient","Chronic hepatitis C; start routine outpatient antivirals","Alcoholic hepatitis; advise abstinence only"],a:0,
  w:["Correct: encephalopathy plus coagulopathy without prior cirrhosis is acute liver failure; N-acetylcysteine and early transplant evaluation are urgent.","Gilbert causes mild unconjugated jaundice, never encephalopathy, coagulopathy, or ALT in the thousands.","Dubin-Johnson is benign conjugated hyperbilirubinemia without liver failure.","Chronic HCV does not explain this abrupt post-overdose collapse.","Alcoholic hepatitis does not fit the overdose timeline, and abstinence alone would miss a life-threatening emergency."]}
];
ANIM.lesson({slug:"jaundice-hepatitis",audio:1,les:["p-jaundice","p-hepatitis"],title:"Jaundice and hepatitis",
 crumb:"Pathology · Pancreas, gallbladder and liver",lede:"Follow bilirubin from heme to bile to separate unconjugated from conjugated jaundice, inherited defects, and hemolysis. Then read hepatitis A to E serology, hepatitis B markers and the window period, hepatitis C chronicity, and the alcoholic, autoimmune, drug-induced, and fulminant patterns that mimic or complicate viral disease.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Bilirubin pathway</td><td>Heme to unconjugated bilirubin on albumin, UGT1A1 conjugation, then bile and gut conversion to stercobilin.</td></tr>
<tr><td>Unconjugated rise</td><td>Hemolysis, Gilbert, Crigler-Najjar; no bilirubin in urine; kernicterus risk when severe in newborns.</td></tr>
<tr><td>Conjugated rise</td><td>Hepatocyte injury, duct obstruction, Dubin-Johnson, Rotor; dark urine, pale stool, itching possible.</td></tr>
<tr><td>Hepatitis A and E</td><td>Fecal-oral, acute only, IgM antibody marks acute infection; E can be severe in pregnancy.</td></tr>
<tr><td>Hepatitis B markers</td><td>HBsAg is infection, anti-HBs immunity, anti-HBc exposure, HBeAg replication; window leaves IgM anti-HBc.</td></tr>
<tr><td>Hepatitis C</td><td>Often silent, chronic in most untreated; antibody is exposure, RNA proves active virus.</td></tr>
<tr><td>Alcoholic hepatitis</td><td>AST about twice ALT under 300, raised GGT, ballooning and Mallory bodies; abstinence is central.</td></tr>
<tr><td>Autoimmune hepatitis</td><td>High IgG, ANA or anti-smooth muscle antibody, plasma-cell interface hepatitis; steroids plus azathioprine.</td></tr>
<tr><td>Drug and fulminant</td><td>Acetaminophen NAPQI depletes glutathione causing zone 3 necrosis; encephalopathy plus coagulopathy is an emergency.</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Fractionate first.</b> Unconjugated points to production or conjugation; conjugated points to export, hepatocyte injury, or blocked ducts.</div>
<div class="pearl"><b>Antibody is memory.</b> Antigen or nucleic acid proves virus now, from HBsAg to HCV RNA.</div>
<div class="pearl"><b>Mind the window.</b> Resolving hepatitis B can hide between antigen loss and antibody gain, with IgM anti-HBc alone.</div></div>`,quiz:Q,cases:V});
