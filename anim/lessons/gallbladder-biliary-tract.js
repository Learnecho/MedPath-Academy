/* Animated lesson: Gallbladder and biliary tract (MedPath Pathology). Original content. */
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

S('Two kinds of stones','Cholesterol stones versus pigment stones',
 [['Cholesterol stones',['Most common type','Pale yellow, hard','Cholesterol crystals','Often radiolucent']],
  ['Black pigment stones',['Calcium bilirubinate','Small, black, brittle','Chronic hemolysis','Cirrhosis also raises risk']],
  ['Brown pigment stones',['Calcium bilirubinate','Soft, brown, greasy','Bile duct infection','Form inside the ducts']]],
 'Stone chemistry tells you where the problem began',
 ["Most gallstones are cholesterol stones, built when bile holds more cholesterol than bile salts and lecithin can keep dissolved. Crystals nucleate, often on mucin, and grow while the gallbladder empties poorly. The finished stones are pale and hard, and pure cholesterol stones usually do not show on plain X ray films.",
  "Black pigment stones are made mainly of calcium bilirubinate, a dark insoluble salt formed when unconjugated bilirubin is abundant. Chronic hemolysis and cirrhosis increase bilirubin delivery to bile, so small black brittle stones form in the gallbladder. Unlike cholesterol stones, they are often visible on plain imaging.",
  "Brown pigment stones also contain calcium bilirubinate, but they form inside infected or stagnant bile ducts rather than mainly in the gallbladder. Bacterial enzymes deconjugate bilirubin and fatty acids, creating soft brown greasy stones. Their ductal origin explains recurrence after gallbladder removal if duct stasis persists."]);

S('Cholesterol risk factors','Why cholesterol bile becomes supersaturated',
 [['More cholesterol',['Obesity, metabolic risk','Estrogen, pregnancy','Rapid weight loss','Older age, family risk']],
  ['Fewer bile salts',['Ileal disease or loss','Bile salt pool shrinks','Less micelle protection','Crystals form more easily']],
  ['Gallbladder stasis',['Pregnancy slows emptying','Prolonged fasting','Total parenteral feeding','Mucin traps crystals']]],
 'Supersaturation plus stasis plus nucleation makes stones',
 ["Cholesterol stone risk rises when the liver secretes extra cholesterol into bile. Obesity, insulin resistance, estrogen exposure, pregnancy, rapid weight loss, older age, and certain ancestries all increase risk. The classic shorthand mentions female sex and fertility, but the real mechanism is cholesterol supersaturation of bile.",
  "Bile salts and lecithin normally package cholesterol into soluble micelles, so losing bile salts is dangerous. Ileal Crohn disease or ileal resection interrupts enterohepatic recycling, shrinking the bile salt pool. With less solubilizing power, the same cholesterol load precipitates as crystals and eventually stones. That is why ileal disease belongs in every gallstone history.",
  "Supersaturated bile still needs time and a scaffold to become a stone. Pregnancy, prolonged fasting, and total parenteral nutrition reduce gallbladder emptying, while excess mucin gives crystals a sticky gel to grow in. Stasis therefore converts a chemical risk into a physical stone. Ultrasound later finds stones that this chemistry predicted."]);

S('Pigment stone mechanisms','Too much bilirubin, or infected bile',
 [['Black stones: hemolysis',['Sickle cell disease','Hereditary spherocytosis','Thalassemia, valve hemolysis','Excess unconjugated pigment']],
  ['Black stones: liver',['Cirrhosis impairs handling','More bilirubin in bile','Calcium salt precipitates','Gallbladder is the site']],
  ['Brown stones: infection',['Bacterial beta glucuronidase','Deconjugates bilirubin','Duct stasis and parasites','Soft stones in ducts']]],
 'Black means bilirubin load, brown means infected ducts',
 ["Black pigment stones follow chronic hemolysis, as in sickle cell disease, hereditary spherocytosis, thalassemia, or mechanical valve hemolysis. Red cell breakdown floods the liver with unconjugated bilirubin, and excess pigment reaches bile. There it binds calcium and precipitates as calcium bilirubinate inside the gallbladder. Gallstones in a young patient should raise this possibility.",
  "Cirrhosis also favors black pigment stones because the diseased liver handles and conjugates bilirubin poorly. More unconjugated bilirubin enters bile, where calcium salts precipitate over time. So black stones should prompt you to ask about hemolysis first, and chronic liver disease second. Both routes converge on the same dark calcium pigment salt.",
  "Brown pigment stones arise when bacteria colonize stagnant bile ducts, sometimes with parasites or strictures. Bacterial beta glucuronidase deconjugates bilirubin, and phospholipases free fatty acids, so calcium salts precipitate in the ducts themselves. These soft brown stones are a duct disease, not simply gallbladder disease."]);

S('Biliary colic','A stone blocks the cystic duct, briefly',
 [['The trigger',['Fatty meal releases','C C K, gallbladder squeezes','Stone lodges in neck','Or in cystic duct']],
  ['The pain',['Right upper quadrant','Radiates to right scapula','Steady, severe, hours','Nausea, restlessness']],
  ['What is absent',['No fever usually','No jaundice usually','Normal white cell count','Pain resolves fully']]],
 'Colic is obstruction without inflammation or infection',
 ["After a fatty meal, cholecystokinin makes the gallbladder contract to expel bile. If a stone is pushed into the gallbladder neck or cystic duct, outflow is blocked and pressure rises. The gallbladder keeps squeezing against the obstruction, producing visceral pain often called biliary colic. The gallbladder is obstructed, but not yet inflamed.",
  "The pain is steady rather than truly colicky, centered in the right upper quadrant or epigastrium, and it may radiate to the right scapula or shoulder. It builds over minutes, lasts thirty minutes to several hours, and often brings nausea and restlessness after evening meals.",
  "In pure biliary colic there is obstruction without established inflammation or infection, so fever, jaundice, and leukocytosis are usually absent. When the stone falls back or passes, pain resolves completely. Persistence beyond about six hours should make you suspect acute cholecystitis instead. Duration is a diagnostic clue, not just a detail."]);

S('Acute cholecystitis','Persistent cystic duct obstruction inflames',
 [['Mechanism',['Stone stays impacted','Mucosal injury, distension','Chemical inflammation','Bacteria join secondarily']],
  ['Clinical picture',['Pain over six hours','Fever, leukocytosis','Murphy sign positive','Right upper quadrant guard']],
  ['Complications',['Gangrene, perforation','Empyema of gallbladder','Pericholecystic abscess','Fistula to bowel']]],
 'Long pain plus fever plus Murphy sign is cholecystitis',
 ["Acute cholecystitis begins when a stone remains impacted in the cystic duct instead of falling back. Trapped bile injures the mucosa, the gallbladder distends, blood flow suffers, and chemical inflammation develops. Bacteria often colonize secondarily, worsening edema and sometimes causing pus to fill the lumen.",
  "Clinically the pain persists beyond six hours and is joined by fever, leukocytosis, and right upper quadrant tenderness. A positive Murphy sign, inspiratory arrest when the examiner presses under the right costal margin, reflects the inflamed gallbladder descending onto the examining hand during inspiration. Ultrasound tenderness over the gallbladder is the sonographic equivalent.",
  "If obstruction and ischemia progress, the wall can become gangrenous and perforate, causing pericholecystic abscess or generalized peritonitis. An empyema is a gallbladder filled with pus. Rarely, inflammation erodes into bowel and creates a fistula, the doorway to gallstone ileus later in this lesson. Early treatment prevents most of these dangerous local complications."]);

SC.push(CHECK(1,[
 ['Pale stone, obesity, estrogen?','Cholesterol stone',"Checkpoint one. Pause and answer. First: a pale hard stone in a patient with obesity and estrogen exposure points to which stone type? The answer: a cholesterol stone, from bile supersaturated with cholesterol relative to bile salts and lecithin, helped by gallbladder stasis. Remember supersaturation, nucleation, and stasis as the three required ingredients."],
 ['Black stones in sickle cell?','Calcium bilirubinate',"Second: black pigment stones in sickle cell disease are composed mainly of what material? The answer: calcium bilirubinate, precipitated because chronic hemolysis delivers excess unconjugated bilirubin into bile, where it binds calcium in the gallbladder. The stone color itself clues you to chronic hemolysis as the underlying cause."],
 ['Pain six hours, fever, Murphy?','Acute cholecystitis',"Third: right upper quadrant pain lasting over six hours with fever and a positive Murphy sign indicates what diagnosis? The answer: acute cholecystitis, persistent cystic duct obstruction with gallbladder inflammation, rather than brief biliary colic alone. Fever is the feature that most changes urgency and management."]]));

S('Chronic cholecystitis','Repeated attacks scar the gallbladder',
 [['Mechanism',['Repeated colic episodes','Chronic inflammation','Fibrosis thickens wall','Mucosa may ulcerate']],
  ['Pathology clues',['Rokitansky Aschoff sinuses','Mucosa herniates into wall','Muscle hypertrophy','Stones usually present']],
  ['Clinical course',['Recurrent biliary pain','Fatty food intolerance','Flatulence, dyspepsia','Definitive: cholecystectomy']]],
 'Chronic cholecystitis is scarring from repeated obstruction',
 ["Chronic cholecystitis results from repeated episodes of cystic duct obstruction and low grade inflammation, usually with gallstones present. Over years the wall becomes fibrotic and thickened, the mucosa may ulcerate, and the gallbladder often shrinks around its stones. Bacteria are not required for this process.",
  "A classic microscopic clue is the Rokitansky Aschoff sinus, where mucosa herniates through gaps in the muscular wall under pressure. These outpouchings can trap stones and bacteria, perpetuating inflammation. They are a pressure phenomenon, not a primary mucosal disease. Muscle hypertrophy from squeezing against obstruction also thickens the wall in chronic disease. That thickened, scarred wall is what imaging often shows.",
  "Patients describe recurrent biliary pain, fatty food intolerance, flatulence, and dyspepsia between attacks, without the fever of acute infection. Because the scarred gallbladder and its stones remain, symptoms tend to recur. Cholecystectomy removes both the stones and the diseased organ definitively. Leaving it behind simply invites the next painful attack."]);

S('Choledocholithiasis','A stone reaches the common bile duct',
 [['How it happens',['Stone passes cystic duct','Lodges in common duct','Or brown stone forms there','Bile outflow obstructed']],
  ['Clinical picture',['Jaundice, dark urine','Pale stools, pruritus','Right upper quadrant pain','Cholestatic liver tests']],
  ['Why it matters',['Obstructive jaundice','Risk of cholangitis','Gallstone pancreatitis','Duct dilation upstream']]],
 'Duct stone means jaundice until proved otherwise',
 ["Choledocholithiasis means a stone sits in the common bile duct, usually after migrating from the gallbladder through the cystic duct. Brown pigment stones are the exception, because they can form within the duct itself. Either way, bile outflow to the duodenum becomes obstructed. The level of blockage has now moved beyond the gallbladder.",
  "Obstruction produces conjugated hyperbilirubinemia with jaundice, dark urine from bilirubin excretion, pale stools lacking bile pigment, and pruritus from retained bile salts. Liver tests show a cholestatic pattern, with alkaline phosphatase and G G T rising more than transaminases, and ducts dilate upstream. Dilated ducts on imaging confirm that obstruction is mechanical.",
  "A duct stone matters because stagnant obstructed bile invites bacterial infection, and a stone near the ampulla can also block the pancreatic duct. That gives the two feared complications: ascending cholangitis and gallstone pancreatitis. Relieving the obstruction is therefore urgent when infection appears. Drainage treats the source in a way antibiotics cannot."]);

S('Ascending cholangitis','Infected bile behind an obstruction',
 [['Mechanism',['Duct obstruction first','Bacteria ascend from gut','Pressure drives sepsis','Gram negative organisms']],
  ['Charcot triad',['Fever with rigors','Right upper quadrant pain','Jaundice']],
  ['Reynolds pentad',['Charcot triad plus','Hypotension','Altered mental status','Suppurative emergency']]],
 'Fever, pain, jaundice: drain the duct, treat sepsis',
 ["Ascending cholangitis is bacterial infection of the bile ducts behind an obstruction, most often a common duct stone, sometimes a stricture or tumor. Bacteria ascend from the duodenum into stagnant bile, and rising duct pressure forces organisms and endotoxin into the bloodstream, causing sepsis. That pressure driven bacteremia explains the rigors patients describe.",
  "The classic Charcot triad combines fever with rigors, right upper quadrant pain, and jaundice. Not every patient shows all three, especially older or immunosuppressed patients, so unexplained sepsis with cholestatic liver tests should still raise suspicion. Blood cultures often grow gram negative enteric organisms. Escherichia coli and Klebsiella are among the usual culprits.",
  "When hypotension and altered mental status join the triad, that is Reynolds pentad, signaling suppurative cholangitis and septic shock. Antibiotics alone cannot sterilize bile behind a blocked duct. Urgent biliary drainage, usually by endoscopic stone extraction and stenting, is the lifesaving step. Delay for prolonged observation only deepens septic shock here."]);

S('Gallstone ileus','A stone erodes into bowel and obstructs',
 [['Mechanism',['Chronic cholecystitis','Fistula to duodenum','Large stone enters bowel','Impacts at ileocecal valve']],
  ['Clinical picture',['Small bowel obstruction','Vomiting, distension','Older woman typical','Intermittent tumbling pain']],
  ['Imaging triad',['Rigler triad on film','Bowel obstruction','Pneumobilia, ectopic stone','Air in biliary tree']]],
 'Gallstone ileus is obstruction, not a true ileus',
 ["Gallstone ileus begins with chronic cholecystitis eroding through the gallbladder wall into adjacent bowel, usually the duodenum, forming a cholecystoenteric fistula. A large stone passes through that fistula into the intestine. The gallbladder may decompress, so biliary symptoms can paradoxically improve. The fistula decompresses the gallbladder while endangering the bowel.",
  "The stone tumbles downstream causing intermittent obstruction, then impacts at the narrow ileocecal valve, the commonest site. The patient, typically an older woman, presents with small bowel obstruction: vomiting, distension, constipation, and colicky pain. Despite the name, this is mechanical obstruction, not paralytic ileus. The name misleads, so always picture a mechanical blockage.",
  "Rigler triad on imaging combines small bowel obstruction, pneumobilia meaning air in the biliary tree through the fistula, and an ectopic gallstone at the obstruction point. Seeing two of the three strongly suggests the diagnosis. Treatment is surgical relief of the bowel obstruction. Removing the impacted stone relieves the obstructed intestine."]);

S('Porcelain gallbladder, cancer','A calcified wall and a silent cancer',
 [['Porcelain gallbladder',['Dystrophic wall calcification','Blue brittle gallbladder','Chronic inflammation','Associated cancer risk']],
  ['Gallbladder carcinoma',['Adenocarcinoma usual','Gallstones in most cases','Older women predominate','Fundus commonest site']],
  ['Presentation',['Often incidental, late','Weight loss, jaundice','Right upper quadrant mass','Spreads to liver early']]],
 'Porcelain wall: remove it before cancer declares itself',
 ["Porcelain gallbladder is extensive dystrophic calcification of the gallbladder wall after chronic inflammation, giving a blue, brittle, eggshell organ on imaging or at surgery. It was once linked very strongly to carcinoma; the association is real but more modest, especially with stippled mucosal calcification. Imaging pattern therefore matters when judging individual cancer risk.",
  "Gallbladder carcinoma is usually an adenocarcinoma, arising most often in the fundus, and gallstones are present in the great majority of cases. Chronic stone irritation, porcelain gallbladder, and anomalous pancreaticobiliary junctions raise risk. It predominantly affects older women, mirroring gallstone epidemiology. Stones, sex, and age cluster together in this cancer.",
  "Early gallbladder cancer is often silent or found incidentally after cholecystectomy for stones, which is why prognosis is poor when jaundice, weight loss, or a palpable mass appear. The tumor spreads early into the liver bed and regional nodes. Prophylactic cholecystectomy is advised for porcelain gallbladder."]);

SC.push(CHECK(2,[
 ['Fever, pain, jaundice together?','Charcot triad, cholangitis',"Checkpoint two. Pause and answer. First: fever, right upper quadrant pain, and jaundice together form which triad, and of what disease? The answer: Charcot triad of ascending cholangitis, infected bile behind a duct obstruction, usually a common duct stone. Obstruction plus infection is the combination that kills quickly."],
 ['Obstruction plus pneumobilia?','Gallstone ileus',"Second: small bowel obstruction with air in the biliary tree and an ectopic stone indicates what condition? The answer: gallstone ileus, where a large stone erodes through a cholecystoenteric fistula and impacts, usually at the ileocecal valve. That narrow valve is where the tumbling stone finally lodges."],
 ['Calcified brittle gallbladder wall?','Porcelain gallbladder',"Third: a diffusely calcified, brittle gallbladder wall from chronic inflammation is called what, and why does it matter? The answer: porcelain gallbladder, which carries an increased association with gallbladder carcinoma, so prophylactic cholecystectomy is generally advised before symptoms ever develop, because late cancer is rarely curable."]]));

S('P S C versus P B C','Two chronic cholestatic diseases compared',
 [['Primary sclerosing type',['P S C: intra plus extra ducts','Onion skin periductal fibrosis','Beaded ducts on imaging','Ulcerative colitis link']],
  ['Primary biliary type',['P B C: small intrahepatic ducts','Florid duct lesion, granuloma','Antimitochondrial antibody','Middle aged women']],
  ['Shared destination',['Chronic cholestasis','Pruritus, fatigue, jaundice','Fat soluble vitamin loss','Biliary cirrhosis, transplant']]],
 'P S C beads big ducts, P B C destroys small ducts',
 ["Primary sclerosing cholangitis, or P S C, is fibrosing inflammation of intrahepatic and extrahepatic bile ducts, with concentric onion skin fibrosis around ducts. Imaging shows alternating strictures and dilations, a beaded appearance. It strongly associates with ulcerative colitis and raises cholangiocarcinoma risk considerably. Surveillance and transplant referral become long term considerations here.",
  "Primary biliary cholangitis, or P B C, is autoimmune destruction of small intrahepatic bile ducts, mainly in middle aged women. Antimitochondrial antibodies are the serologic hallmark, and biopsy may show a florid duct lesion with granulomatous duct destruction. Extrahepatic ducts are spared, unlike P S C.",
  "Both diseases cause chronic cholestasis with pruritus, fatigue, jaundice, hypercholesterolemia, and fat soluble vitamin malabsorption. Over years, duct loss leads to biliary cirrhosis and liver failure, sometimes requiring transplantation. Distinguishing them rests on duct size, antibody status, sex pattern, and bowel association. Those four features answer most examination questions on this pair."]);

S('Biliary atresia','The newborn duct that never opens',
 [['Mechanism',['Progressive duct obliteration','Inflammatory, fibrosing','Extrahepatic ducts lost','Bile cannot drain']],
  ['Clinical picture',['Persistent neonatal jaundice','Acholic pale stools','Dark urine, hepatomegaly','Conjugated bilirubin high']],
  ['Outcome, treatment',['Kasai portoenterostomy','Early surgery matters','Cirrhosis if untreated','Transplant often needed']]],
 'Pale stools in a jaundiced newborn: think biliary atresia',
 ["Biliary atresia is progressive inflammatory obliteration of the extrahepatic bile ducts in early infancy, possibly after a perinatal viral or immune insult. The ducts that should drain bile to the duodenum become fibrotic cords. Bile is trapped in the liver from the first weeks of life.",
  "Affected infants have persistent conjugated hyperbilirubinemia beyond two weeks of age, with acholic pale stools, dark urine, and hepatomegaly. This separates it from physiologic unconjugated jaundice. Acholic stools in a jaundiced newborn are the red flag that should trigger urgent hepatobiliary evaluation. Do not dismiss pale stools as a feeding variation.",
  "The Kasai portoenterostomy connects a loop of jejunum to the porta hepatis to restore bile drainage, and success depends heavily on operating early, ideally before about sixty days. Without drainage, biliary cirrhosis and liver failure follow, and many children ultimately require liver transplantation. Timing of the Kasai operation shapes that entire trajectory."]);

SC.push({title:'Comparison: duct diseases',steps:[
 "Use this table to separate the chronic duct diseases and the duct emergencies. Primary sclerosing cholangitis beads large ducts and travels with ulcerative colitis, while primary biliary cholangitis destroys small intrahepatic ducts in middle aged women with antimitochondrial antibodies. Duct size is the fastest discriminator. Start every comparison there before reaching for antibody results.",
 "For emergencies, ask where the stone sits. In the cystic duct it inflames the gallbladder, in the common duct it obstructs and jaundices, and infected obstructed bile becomes ascending cholangitis. In bowel, through a fistula, it obstructs the ileum as gallstone ileus. Location alone predicts the syndrome in each of these cases.",
 "Finally, remember the age extremes. A newborn with acholic stools has biliary atresia until proved otherwise, while an older woman with a calcified gallbladder wall has porcelain gallbladder and cancer risk. The same biliary tree produces very different diseases across a lifetime. Age is therefore part of the biliary differential diagnosis."],
 html:()=>TABLE('Duct diseases side by side',['Disease','Target','Signature clue'],
  [['P S C','Large bile ducts','Beaded ducts, colitis',0],['P B C','Small intrahepatic ducts','Antimitochondrial Ab',0],
   ['Cholangitis','Obstructed duct, infected','Charcot triad',1],['Gallstone ileus','Ileum via fistula','Pneumobilia, obstruction',1],
   ['Biliary atresia','Extrahepatic ducts, infant','Acholic stools',2],['Porcelain gallbladder','Calcified gallbladder wall','Carcinoma association',2]],
  'Duct size, age, and stone location separate them')});

SC.push({title:'Summary: biliary tract',steps:[
 "Summarize stones first. Cholesterol stones come from supersaturated bile and stasis, black pigment stones from bilirubin overload in hemolysis or cirrhosis, and brown pigment stones from infected stagnant ducts. Chemistry points back to mechanism, and mechanism points to the underlying disease to seek. Treat the stone, but also ask why it formed.",
 "Next, follow the stone. Brief cystic duct blockage gives biliary colic, persistent blockage gives acute cholecystitis, repeated attacks scar into chronic cholecystitis, common duct blockage gives jaundice, infected blockage gives cholangitis, and erosion into bowel gives gallstone ileus at the ileocecal valve. Each step downstream adds a new and more dangerous complication.",
 "Close with the non stone diseases. Porcelain gallbladder warns of carcinoma, primary sclerosing cholangitis beads large ducts with ulcerative colitis, primary biliary cholangitis destroys small ducts with antimitochondrial antibodies, and biliary atresia obliterates newborn ducts, demanding early Kasai surgery before cirrhosis. That single timeline captures the whole biliary story well."],
 html:()=>TABLE('Gallbladder and ducts at a glance',['Piece','Mechanism','Clue'],
  [['Cholesterol stone','Supersaturated bile','Obesity, estrogen, stasis',0],['Black pigment stone','Bilirubin overload','Hemolysis, cirrhosis',0],
   ['Acute cholecystitis','Cystic duct impacted','Fever, Murphy sign',1],['Ascending cholangitis','Infected obstructed duct','Charcot, Reynolds signs',1],
   ['P S C versus P B C','Large versus small ducts','Colitis versus A M A',2],['Biliary atresia','Duct obliteration, infant','Acholic stools, Kasai',2]],
  'Follow the stone, then check the ducts themselves')});

const Q=[
 {q:"Which mechanism best explains most cholesterol gallstones?",o:["Bile supersaturated with cholesterol relative to bile salts and lecithin, with gallbladder stasis","Bacterial deconjugation of bilirubin inside infected bile ducts","Chronic hemolysis flooding bile with unconjugated bilirubin","Autoimmune destruction of small intrahepatic bile ducts","Progressive obliteration of extrahepatic ducts in infancy"],a:0,w:"Cholesterol stones form when cholesterol exceeds the solubilizing capacity of bile salts and lecithin, and stasis plus mucin let crystals grow."},
 {q:"Black pigment gallstones are most strongly associated with which condition?",o:["Chronic hemolysis such as sickle cell disease","Estrogen therapy with gallbladder stasis","Bacterial infection of stagnant bile ducts","Ulcerative colitis with beaded bile ducts","Antimitochondrial antibody positive cholestasis"],a:0,w:"Black stones are calcium bilirubinate from excess unconjugated bilirubin, classically from chronic hemolysis and also cirrhosis."},
 {q:"Brown pigment stones typically form where, and why?",o:["Inside bile ducts, where bacterial enzymes deconjugate bilirubin in stagnant bile","In the gallbladder, from cholesterol supersaturation","In the ileum, after erosion through a fistula","In small intrahepatic ducts destroyed by autoimmunity","In the gallbladder wall, as dystrophic calcification"],a:0,w:"Brown stones form within infected, stagnant ducts; bacterial beta glucuronidase deconjugates bilirubin so calcium salts precipitate."},
 {q:"Which feature best separates biliary colic from acute cholecystitis?",o:["Colic resolves within hours without fever; cholecystitis persists with fever and Murphy sign","Colic causes jaundice; cholecystitis never causes pain","Colic shows pneumobilia; cholecystitis shows acholic stools","Colic affects newborns; cholecystitis affects older women only","Colic has Reynolds pentad; cholecystitis has Charcot triad"],a:0,w:"Biliary colic is transient cystic duct obstruction without inflammation; persistent obstruction with fever, leukocytosis, and Murphy sign is acute cholecystitis."},
 {q:"Rokitansky Aschoff sinuses are a classic finding in which condition?",o:["Chronic cholecystitis","Ascending cholangitis","Primary biliary cholangitis","Biliary atresia","Gallstone ileus"],a:0,w:"These mucosal herniations through the muscular wall develop under pressure in chronic cholecystitis with gallstones."},
 {q:"A common bile duct stone most directly causes which laboratory pattern?",o:["Conjugated hyperbilirubinemia with raised alkaline phosphatase and G G T","Unconjugated hyperbilirubinemia with normal alkaline phosphatase","Isolated transaminase rise in the thousands","Low bilirubin with fat soluble vitamin excess","Antimitochondrial antibodies with normal bilirubin"],a:0,w:"Duct obstruction causes cholestasis: conjugated bilirubin, alkaline phosphatase, and G G T rise, with dark urine and pale stools."},
 {q:"Charcot triad, and its extension Reynolds pentad, describe which emergency?",o:["Ascending cholangitis from infected bile behind a duct obstruction","Acute cholecystitis from cystic duct impaction","Gallstone ileus at the ileocecal valve","Porcelain gallbladder with carcinoma","Primary sclerosing cholangitis with ulcerative colitis"],a:0,w:"Fever, right upper quadrant pain, and jaundice form Charcot triad; adding hypotension and confusion gives Reynolds pentad of suppurative cholangitis."},
 {q:"Gallstone ileus most often obstructs at which site, after passing through what?",o:["Ileocecal valve, after a cholecystoenteric fistula","Cystic duct, after a fatty meal","Common bile duct, after hemolysis","Ampulla, after duct infection","Duodenum, after porcelain calcification"],a:0,w:"A large stone erodes through a fistula into bowel and impacts at the narrow ileocecal valve, causing mechanical small bowel obstruction."},
 {q:"Which pairing correctly contrasts P S C with P B C?",o:["P S C beads large ducts with ulcerative colitis; P B C destroys small ducts with antimitochondrial antibodies","P S C destroys small ducts in women; P B C beads large ducts with colitis","P S C causes acholic stools in newborns; P B C causes gallstone ileus","P S C is calcium bilirubinate; P B C is cholesterol supersaturation","P S C needs Kasai surgery; P B C needs cholecystectomy"],a:0,w:"P S C is onion skin fibrosis of large ducts linked to ulcerative colitis; P B C is autoimmune small duct loss with antimitochondrial antibodies."},
 {q:"A three week old infant has conjugated jaundice and acholic stools. Most likely diagnosis and key treatment?",o:["Biliary atresia; early Kasai portoenterostomy","Physiologic jaundice; reassurance only","Choledocholithiasis; endoscopic stone extraction","Primary biliary cholangitis; ursodiol","Gallstone ileus; bowel surgery"],a:0,w:"Persistent conjugated jaundice with pale stools indicates biliary atresia; early Kasai portoenterostomy offers the best chance of bile drainage."}
];
const V=[
 {t:"Pain after a fatty meal",s:"A 42 year old woman with obesity develops steady right upper quadrant pain radiating to the right scapula two hours after a fatty meal. It lasts three hours with nausea, then resolves completely. She is afebrile with a normal white cell count.",q:"What is the most likely diagnosis?",o:["Biliary colic from transient cystic duct obstruction by a cholesterol stone","Acute cholecystitis with gallbladder gangrene","Ascending cholangitis with septic shock","Gallstone ileus at the ileocecal valve","Primary biliary cholangitis"],a:0,
  w:["Correct: brief obstruction without fever or leukocytosis, resolving fully, is biliary colic, and her risk profile favors cholesterol stones.","Acute cholecystitis persists beyond six hours with fever, leukocytosis, and Murphy sign, none present here.","Cholangitis needs jaundice and fever from infected obstructed bile, absent in this vignette.","Gallstone ileus causes small bowel obstruction with vomiting and distension in an older patient.","P B C causes chronic cholestasis with pruritus in middle aged women, not episodic postprandial pain."]},
 {t:"Fever, pain and jaundice",s:"A 68 year old man presents with rigors, right upper quadrant pain, and jaundice. Blood pressure is 88 over 54, he is confused, and imaging shows a dilated common bile duct with a stone.",q:"What is the diagnosis and most urgent definitive step?",o:["Suppurative ascending cholangitis, Reynolds pentad; urgent biliary drainage with antibiotics","Biliary colic; reassurance and low fat diet","Chronic cholecystitis; elective cholecystectomy next month","Porcelain gallbladder; prophylactic cholecystectomy","Biliary atresia; Kasai portoenterostomy"],a:0,
  w:["Correct: Charcot triad plus hypotension and confusion is Reynolds pentad; antibiotics plus urgent duct drainage are lifesaving.","Colic has no fever, jaundice, hypotension, or confusion, and would not explain a dilated duct with sepsis.","Chronic cholecystitis is recurrent pain and scarring without this septic presentation.","Porcelain gallbladder is calcified wall from chronic inflammation, not acute septic jaundice.","Biliary atresia is a disease of newborn infants with acholic stools."]},
 {t:"Obstruction in an older woman",s:"An 82 year old woman has vomiting, abdominal distension, and constipation. Imaging shows dilated small bowel, air in the biliary tree, and a calcified stone in the right lower quadrant.",q:"What condition explains all three imaging findings?",o:["Gallstone ileus through a cholecystoenteric fistula, Rigler triad","Choledocholithiasis with obstructive jaundice","Acute cholecystitis with empyema","Primary sclerosing cholangitis with beaded ducts","Black pigment stones from hemolysis"],a:0,
  w:["Correct: obstruction, pneumobilia, and ectopic stone form Rigler triad of gallstone ileus.","A duct stone causes jaundice and cholestasis, not bowel obstruction with pneumobilia.","Empyema is pus in the gallbladder with fever and right upper quadrant pain, not this triad.","P S C beads bile ducts and associates with ulcerative colitis, without bowel obstruction.","Hemolysis explains black stone composition, not fistula, pneumobilia, or obstruction."]},
 {t:"Itching, fatigue and antibodies",s:"A 52 year old woman reports years of pruritus and fatigue, with raised alkaline phosphatase and cholesterol. Antimitochondrial antibodies are strongly positive, and imaging shows normal large bile ducts.",q:"What is the most likely diagnosis?",o:["Primary biliary cholangitis destroying small intrahepatic ducts","Primary sclerosing cholangitis with onion skin fibrosis","Ascending cholangitis behind a duct stone","Gallbladder carcinoma in a porcelain gallbladder","Brown pigment stones from infected ducts"],a:0,
  w:["Correct: middle aged woman, chronic cholestasis, antimitochondrial antibodies, and spared large ducts define P B C.","P S C affects large ducts with beading and ulcerative colitis, and antimitochondrial antibodies are not its hallmark.","Cholangitis is acute fever, pain, and jaundice from obstruction, not years of pruritus.","Carcinoma presents late with weight loss, jaundice, or mass, not this antibody pattern.","Brown stones cause duct obstruction episodes, not chronic antibody positive cholestasis."]}
];
ANIM.lesson({slug:"gallbladder-biliary-tract",audio:1,les:["p-biliary"],title:"Gallbladder and biliary tract",
 crumb:"Pathology · Pancreas, gallbladder and liver",lede:"How cholesterol and pigment stones form, what happens as a stone moves from cystic duct to common duct to bowel, and the chronic duct diseases that mimic obstruction. Covers cholecystitis, cholangitis, gallstone ileus, porcelain gallbladder and carcinoma, P S C versus P B C, and biliary atresia.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Cholesterol stones</td><td>Supersaturated bile, stasis, mucin; obesity, estrogen, rapid weight loss</td></tr>
<tr><td>Black pigment stones</td><td>Calcium bilirubinate from hemolysis or cirrhosis, in gallbladder</td></tr>
<tr><td>Brown pigment stones</td><td>Form in infected stagnant ducts; bacterial enzymes deconjugate bilirubin</td></tr>
<tr><td>Biliary colic</td><td>Transient cystic duct block; hours of pain, no fever or jaundice</td></tr>
<tr><td>Acute / chronic cholecystitis</td><td>Persistent block: fever, Murphy sign; repeated attacks: fibrosis, Rokitansky Aschoff sinuses</td></tr>
<tr><td>Choledocholithiasis</td><td>Common duct stone; conjugated jaundice, dark urine, pale stools, pruritus</td></tr>
<tr><td>Ascending cholangitis</td><td>Charcot triad; Reynolds pentad adds hypotension and confusion; drain urgently</td></tr>
<tr><td>Gallstone ileus</td><td>Fistula to bowel, impacts ileocecal valve; Rigler triad with pneumobilia</td></tr>
<tr><td>Porcelain gallbladder / cancer</td><td>Calcified wall, carcinoma association; adenocarcinoma, stones in most cases</td></tr>
<tr><td>P S C vs P B C / atresia</td><td>Large beaded ducts with colitis vs small ducts with antimitochondrial Ab; infant acholic stools need early Kasai</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Follow the stone.</b> Cystic duct gives colic or cholecystitis, common duct gives jaundice, infected duct gives cholangitis, bowel fistula gives ileus.</div>
<div class="pearl"><b>Chemistry is mechanism.</b> Cholesterol means supersaturation, black means bilirubin overload, brown means infected ducts.</div>
<div class="pearl"><b>Age extremes.</b> Acholic stools in a newborn mean biliary atresia; a calcified gallbladder in an older woman means porcelain gallbladder and cancer risk.</div></div>`,quiz:Q,cases:V});
