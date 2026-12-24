/* Animated lesson: Stomach gastritis, peptic ulcer and gastric cancer (MedPath Pathology, gastrointestinal). Original content. */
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
const STOM=(x,y,c='#e0657a',tx=0,ty=0)=>`<g transform="translate(${x} ${y})"><path d="M-55 -95 Q-15 -110 5 -80 Q25 -45 55 -20 Q95 15 80 60 Q65 100 5 95 Q-70 90 -85 35 Q-95 -15 -70 -55 Q-85 -85 -55 -95 Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><path d="M-55 -95 L-45 -125 M80 60 L115 75" stroke="#8a2a3a" stroke-width="9" fill="none" stroke-linecap="round"/><circle cx="${tx}" cy="${ty}" r="22" fill="${c}" opacity=".92"/><circle cx="${tx-16}" cy="${ty+14}" r="12" fill="${c}" opacity=".7"/></g>`;

SC.push({title:'Gastric defenses and acid physiology',steps:[
 "The stomach is an acid vat that must not digest itself, so defense and attack are balanced. Parietal cells in the body and fundus secrete hydrochloric acid and intrinsic factor, chief cells secrete pepsinogen, and G cells in the antrum secrete gastrin, the hormone that drives acid production.",
 "Gastrin, histamine and acetylcholine all stimulate the parietal cell, converging on the proton pump that exchanges hydrogen for potassium. Somatostatin from D cells brakes the system, and acid in the antrum itself switches gastrin off. That negative feedback loop is why losing acid raises gastrin.",
 "Defense is layered: a mucus gel holding bicarbonate at the surface keeps epithelial p H near neutral, tight junctions seal the lining, prostaglandins maintain mucosal blood flow and mucus and bicarbonate secretion, and rapid epithelial renewal repairs small breaks. Gastritis and ulcer begin when attack overwhelms these layers."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Acid attack versus layered defense','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Acid makers',['parietal: acid, intrinsic','factor; chief: pepsinogen','antral G cells: gastrin','proton pump is the exit'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Control loop',['gastrin, histamine, ACh','all drive the parietal cell','somatostatin brakes','acid switches gastrin off'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Mucosal defense',['mucus plus bicarbonate','tight junctions, renewal','prostaglandins keep','blood flow and mucus'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'ulcer is attack beating defense')}</g>
</svg>`});

SC.push({title:'Acute gastritis and stress ulcers: Curling, Cushing',steps:[
 "Acute gastritis is sudden mucosal inflammation with erosions, often with neutrophils, from alcohol, nonsteroidal anti-inflammatory drugs, corrosives, severe infection, or ischemia. It can be silent, or cause pain, nausea, vomiting and upper gastrointestinal bleeding with coffee-ground vomit or black stools.",
 "In critical illness, mucosal blood flow falls and stress erosions and ulcers form, a major reason for acid suppression in intensive care. Burns give Curling ulcers, classically duodenal, from hypovolemia and reduced mucosal perfusion after extensive skin loss.",
 "Raised intracranial pressure gives Cushing ulcers, gastric, duodenal or esophageal, driven by vagal stimulation and excess acid, and they perforate more readily. Remember the pairing by first letters: Curling follows burns, Cushing follows the cranium. Both are stress injury, but the mechanisms differ."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Acute injury: erosions that can bleed','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Acute gastritis',['alcohol, NSAIDs, corrosives','infection, ischemia','erosions, neutrophils','pain, bleeding, melena'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Curling ulcer',['after extensive burns','hypovolemia, low flow','classically duodenal','stress erosions'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Cushing ulcer',['raised intracranial pressure','vagal drive, excess acid','stomach, duodenum, esophagus','perforates readily'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'Curling burns; Cushing cranium')}</g>
</svg>`});

SC.push({title:'Helicobacter pylori: antral chronic gastritis',steps:[
 "Helicobacter pylori is a spiral, urease-producing bacterium that lives in gastric mucus, using urease to make ammonia and buffer acid around itself. It usually colonizes the antrum first, causing chronic active gastritis with neutrophils on top of chronic inflammation, and it is the commonest cause of chronic gastritis worldwide.",
 "Antral-predominant infection raises gastrin and acid output, predisposing to duodenal ulcer. Over years, inflammation can spread to the body, producing atrophic gastritis with intestinal metaplasia, then dysplasia: the stepwise road to intestinal-type gastric cancer, especially with salty, smoked diets and smoking.",
 "The same infection also drives gastric M A L T lymphoma, which can regress when the bacterium is eradicated, a rare cancer cured by antibiotics. Eradication also heals most peptic ulcers and prevents recurrence. One bacterium thus links gastritis, ulcer, lymphoma and carcinoma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'H. pylori: antrum first, consequences for decades','t-h2','data-s="0"')}
<g data-s="0">${STOM(205,215,'#c96a2c',45,55)}${T(205,345,'antral chronic active gastritis','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'urease makes ammonia shield','#fff4d6','#7a5400',13)}${PILL(565,205,'high gastrin, acid: duodenal ulcer','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'atrophy, metaplasia, dysplasia, cancer','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'eradicate it: ulcers heal, MALT can regress')}</g>
</svg>`});

SC.push({title:'Autoimmune gastritis: body, pernicious anemia, NET',steps:[
 "Autoimmune gastritis attacks the body and fundus, sparing the antrum. Antibodies against parietal cells and intrinsic factor destroy acid-producing glands, so the mucosa becomes atrophic, acid falls or vanishes, and the antrum, sensing no acid, pours out gastrin. High gastrin with low acid is the signature.",
 "Without intrinsic factor, vitamin B twelve cannot be absorbed in the ileum, causing pernicious anemia: megaloblastic anemia with large red cells, glossitis, and potentially irreversible spinal cord and nerve damage. Iron deficiency can coexist because acid helps absorb iron. Other autoimmune diseases often accompany it.",
 "Chronic high gastrin also stimulates enterochromaffin-like cells in the body, producing hyperplasia and sometimes well-differentiated neuroendocrine tumors, usually multiple small gastric polyps with a relatively indolent course. Atrophy also raises gastric cancer risk. Body atrophy, B twelve loss, gastrin excess: one chain."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Autoimmune gastritis: body burns, antrum shouts','t-h2','data-s="0"')}
<g data-s="0">${STOM(205,215,'#7a3a8a',-30,-35)}${T(205,345,'body and fundus atrophy','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'anti-parietal, anti-intrinsic factor','#fff4d6','#7a5400',13)}${PILL(565,205,'no acid, high gastrin, B12 loss','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'ECL hyperplasia, neuroendocrine tumors','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'pernicious anemia is the B12 face of it')}</g>
</svg>`});

SC.push({title:'NSAID and chemical injury: defense switched off',steps:[
 "Nonsteroidal anti-inflammatory drugs injure the stomach two ways: directly irritating the mucosa, and, more importantly, blocking cyclooxygenase and prostaglandin production. Without prostaglandins, mucus and bicarbonate fall, mucosal blood flow falls, and acid and pepsin attack an undefended wall.",
 "The result is erosions and ulcers, often gastric, sometimes multiple, and they can bleed or perforate with little warning pain, especially in older patients and with steroids, anticoagulants or alcohol alongside. Aspirin, even at low cardiac doses, carries this risk. Selective C O X two drugs reduce but do not abolish it.",
 "Chemical or reactive gastropathy from bile reflux, alcohol and these drugs shows foveolar hyperplasia and smooth muscle fibers in the lamina propria with little inflammation, a repair pattern rather than true gastritis. Prevention is dose reduction, food, acid suppression, or prostaglandin replacement with misoprostol in selected patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'NSAIDs switch off prostaglandin defense','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mechanism',['COX blockade','prostaglandins fall','mucus, bicarbonate down','mucosal blood flow down'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Result',['erosions, gastric ulcers','bleed or perforate','often little pain','worse: age, steroids,','anticoagulants, alcohol'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Reactive gastropathy',['bile, alcohol, NSAIDs','foveolar hyperplasia','little inflammation','repair, not gastritis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'no prostaglandins, no shield')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Burns with duodenal stress ulcer?','Curling ulcer',"Checkpoint one. Pause and answer. First: after extensive burns, a duodenal stress ulcer bleeds. Its name? The answer: Curling ulcer, from hypovolemia and poor mucosal perfusion. Raised intracranial pressure instead gives a Cushing ulcer through vagal acid drive."],
 ['Antral gastritis, high acid, duodenal ulcer?','Helicobacter pylori',"Second: chronic active antral gastritis with raised gastrin and acid predisposes to duodenal ulcer. Which organism? The answer: Helicobacter pylori, the urease-producing spiral bacterium whose eradication heals ulcers and can regress gastric M A L T lymphoma."],
 ['Body atrophy, no acid, B12 deficiency?','Autoimmune gastritis, pernicious anemia',"Third: body and fundus atrophy, absent acid, high gastrin and vitamin B twelve deficiency. Diagnosis? The answer: autoimmune gastritis with pernicious anemia, from antibodies to parietal cells and intrinsic factor, with enterochromaffin-like cell hyperplasia and neuroendocrine tumors as a further risk."]]));

SC.push({title:'Peptic ulcer: duodenal versus gastric',steps:[
 "A peptic ulcer is a chronic breach through the muscularis mucosae, deeper than an erosion, caused by acid and pepsin where defense fails. The two great causes are Helicobacter pylori infection and nonsteroidal anti-inflammatory drugs; smoking impairs healing and promotes recurrence. Most ulcers sit in the duodenal bulb or gastric antrum and lesser curve.",
 "Duodenal ulcers follow high acid, usually from antral Helicobacter infection, and cause epigastric pain hours after meals or at night, relieved by food or antacids, with weight sometimes preserved. They are almost never malignant. Gastric ulcers follow failed defense with normal or low acid, pain soon after eating, food fear and weight loss.",
 "That difference drives practice: a gastric ulcer must be biopsied and followed to healing because cancer can masquerade as a benign ulcer, while a duodenal ulcer needs Helicobacter testing and eradication. Clean punched-out base with radiating folds favors benign; raised irregular rolled edges favor malignancy."],
html:()=>TABLE('Duodenal versus gastric ulcer',['Feature','Duodenal ulcer','Gastric ulcer'],[
 ['Main mechanism','high acid, antral H. pylori','failed defense, NSAIDs',0],
 ['Pain timing','hours after food, night','soon after eating',0],
 ['Food effect','relieves pain','provokes pain, weight loss',1],
 ['Acid output','increased','normal or low',1],
 ['Malignancy','almost never','biopsy, follow to healing',2],
 ['Site','duodenal bulb','antrum, lesser curve',2]],
 'gastric ulcer: always exclude cancer')});

SC.push({title:'Ulcer complications: bleeding, perforation, obstruction',steps:[
 "Bleeding is the commonest complication, from erosion into a vessel in the ulcer base, presenting with vomiting blood, coffee-ground vomit, black tarry stools, faintness and shock. A posterior duodenal ulcer erodes the gastroduodenal artery; a lesser-curve gastric ulcer threatens the left gastric artery. A visible vessel or adherent clot predicts rebleeding.",
 "Perforation spills acid, food and bacteria into the peritoneum: sudden severe epigastric pain, a rigid board-like abdomen, absent bowel sounds, and free air under the diaphragm on imaging. Anterior duodenal ulcers perforate; posterior ones bleed or penetrate into the pancreas, causing back pain. Perforation is a surgical emergency.",
 "Chronic scarring near the pylorus narrows the outlet, gastric outlet obstruction: early satiety, vomiting of undigested food hours later, weight loss, and a succussion splash. Loss of hydrochloric acid in vomit causes hypochloremic, hypokalemic metabolic alkalosis, the classic electrolyte signature. Bleed, perforate, obstruct: the three exits."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bleed, perforate, obstruct','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Bleeding',['commonest complication','posterior duodenal:','gastroduodenal artery','lesser curve: left gastric'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Perforation',['anterior ulcer, free air','rigid board-like abdomen','peritonitis','surgical emergency'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Outlet obstruction',['pyloric scarring','vomits undigested food','succussion splash','low Cl, low K, alkalosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'posterior bleeds, anterior perforates')}</g>
</svg>`});

SC.push({title:'Zollinger-Ellison syndrome and MEN 1',steps:[
 "Zollinger-Ellison syndrome is acid hypersecretion from a gastrin-secreting neuroendocrine tumor, a gastrinoma, usually in the duodenum or pancreas. Relentless gastrin drives parietal cell hyperplasia and torrents of acid, causing multiple, recurrent, refractory ulcers, often beyond the duodenal bulb into jejunum, plus diarrhea from acid inactivating pancreatic enzymes.",
 "Suspect it when ulcers recur despite treatment, are multiple or unusually sited, or accompany chronic diarrhea and weight loss. Fasting gastrin is very high with low gastric p H; note that proton pump inhibitors and autoimmune gastritis also raise gastrin, but there acid is low, so always pair gastrin with acidity.",
 "About a quarter occur in multiple endocrine neoplasia type one, M E N one, with parathyroid hyperplasia causing hypercalcemia, pituitary adenomas, and pancreatic neuroendocrine tumors; calcium itself stimulates gastrin, worsening acid. Sporadic tumors are single; M E N one tumors are often multiple small duodenal ones. High gastrin plus high acid is the tell."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Gastrinoma: gastrin flood, acid torrent','t-h2','data-s="0"')}
<g data-s="0">${STOM(205,215,'#b3243a',0,10)}${T(205,345,'multiple refractory ulcers','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'duodenal or pancreatic gastrinoma','#fff4d6','#7a5400',13)}${PILL(565,205,'ulcers beyond bulb, diarrhea','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'MEN 1: parathyroid, pituitary, pancreas','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'high gastrin with high acid: Zollinger-Ellison')}</g>
</svg>`});

SC.push({title:'Menetrier disease and gastric polyps',steps:[
 "Menetrier disease is a hypertrophic gastropathy: giant thickened gastric folds, especially in the body, from massive foveolar hyperplasia with loss of parietal and chief cells. Acid falls, and protein leaks across the enlarged mucosa, causing protein-losing gastropathy with low albumin, edema, weight loss and diarrhea.",
 "It is linked in adults to excess transforming growth factor alpha signaling, and in children often follows cytomegalovirus infection and resolves. Giant folds are a pattern, not a diagnosis: lymphoma, infiltrating carcinoma and Zollinger-Ellison syndrome can mimic it, so deep biopsies are needed. Cancer risk is modestly increased.",
 "Gastric polyps are usually incidental. Hyperplastic and fundic gland polyps are commonest and benign, fundic gland polyps being linked to proton pump inhibitor use and to familial adenomatous polyposis. Gastric adenomas are true neoplasms with dysplasia and cancer risk, and are removed. Small neuroendocrine polyps point back to autoimmune gastritis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Giant folds leak protein; polyps need sorting','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Menetrier disease',['giant body folds','foveolar hyperplasia','parietal cells lost','protein-losing, edema'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Giant-fold mimics',['lymphoma, carcinoma','Zollinger-Ellison','deep biopsies needed','child: CMV, resolves'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Gastric polyps',['hyperplastic: benign','fundic gland: PPI, FAP','adenoma: dysplasia, remove','NET polyp: autoimmune'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'adenoma is the polyp that matters most')}</g>
</svg>`});

SC.push({title:'Gastric cancer: intestinal versus diffuse',steps:[
 "Gastric adenocarcinoma comes in two great patterns. Intestinal type forms a bulky, gland-forming mass, often ulcerated, on the lesser curve and antrum, arising through the Helicobacter road of atrophy, intestinal metaplasia and dysplasia, favored by salt, smoked foods, smoking and low fresh produce. It metastasizes to liver and nodes.",
 "Diffuse type is made of discohesive signet-ring cells, nucleus pushed aside by a mucin vacuole, infiltrating the wall cell by cell without forming a mass. Loss of the adhesion protein E-cadherin underlies it, and inherited C D H one mutations cause hereditary diffuse gastric cancer in young families. It spreads across peritoneum and to ovaries.",
 "When diffuse infiltration stiffens the whole stomach, it becomes a rigid, nondistensible leather bottle: linitis plastica, with early satiety and weight loss but deceptively normal-looking mucosa, so biopsies can miss it. Intestinal is a mass on a metaplastic field; diffuse is signet rings stiffening the wall."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Intestinal mass versus diffuse signet rings','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Intestinal type',['bulky glandular mass','antrum, lesser curve','H. pylori, atrophy,','metaplasia, dysplasia'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Diffuse type',['signet-ring cells','E-cadherin lost, CDH1','infiltrates, no mass','peritoneum, ovaries'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Linitis plastica',['rigid leather-bottle','stomach, early satiety','mucosa looks deceptive','biopsies can miss'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'mass versus stiff wall: two cancers')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Posterior duodenal ulcer bleeding vessel?','Gastroduodenal artery',"Checkpoint two. Pause and answer. First: a posterior duodenal ulcer bleeds catastrophically. Which artery is eroded? The answer: the gastroduodenal artery. A lesser-curve gastric ulcer instead threatens the left gastric artery, and anterior ulcers perforate rather than bleed."],
 ['Refractory ulcers beyond bulb, diarrhea?','Zollinger-Ellison, gastrinoma',"Second: multiple refractory ulcers beyond the duodenal bulb with chronic diarrhea and very high gastrin with low gastric p H. Diagnosis? The answer: Zollinger-Ellison syndrome from a gastrinoma, sometimes part of M E N one with parathyroid and pituitary tumors."],
 ['Signet rings, rigid leather-bottle stomach?','Diffuse cancer, linitis plastica',"Third: signet-ring cells infiltrate and stiffen the whole stomach into a leather bottle. Name the pattern. The answer: diffuse-type gastric adenocarcinoma causing linitis plastica, from loss of E-cadherin, with hereditary C D H one cases in young families."]]));

SC.push({title:'Spread of gastric cancer: Virchow, Sister Mary Joseph, Krukenberg',steps:[
 "Gastric cancer spreads through the wall to regional nodes, then widely. A palpable left supraclavicular node, a Virchow node, signals abdominal malignancy draining via the thoracic duct, classically gastric cancer. An umbilical nodule, a Sister Mary Joseph nodule, means peritoneal spread reaching the umbilicus.",
 "Transcoelomic spread seeds the peritoneum, causing ascites and bowel obstruction, and in women metastasizes to both ovaries as Krukenberg tumors, signet-ring cells in a cellular ovarian stroma, often from diffuse gastric cancer. Blood spread favors liver first, then lung and bone.",
 "Presenting clues are often late and vague: weight loss, early satiety, iron-deficiency anemia from chronic oozing, vomiting from outlet narrowing, and a palpable epigastric mass or enlarged liver. Early gastric cancer, confined to mucosa or submucosa, is curable, which is why biopsy of gastric ulcers and alarm symptoms matters."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Named deposits that betray the stomach','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Virchow node',['left supraclavicular node','via thoracic duct','abdominal malignancy','classically gastric'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Sister Mary Joseph',['umbilical nodule','peritoneal spread','ascites, obstruction','late sign'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Krukenberg tumor',['both ovaries','signet-ring cells','from diffuse gastric','liver is blood route'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'node, umbilicus, ovaries: read the deposits')}</g>
</svg>`});

SC.push({title:'Gastric MALT lymphoma',steps:[
 "The stomach is the commonest site of extranodal marginal zone lymphoma of mucosa-associated lymphoid tissue, M A L T lymphoma. Chronic Helicobacter pylori infection recruits lymphoid tissue into a stomach that normally has little, and years of antigen stimulation select a clonal B-cell population. The translocation t eleven eighteen is a recurrent marker.",
 "It presents like gastritis or ulcer: dyspepsia, pain, bleeding, sometimes a mass or thickened folds, and endoscopy with biopsy, showing lymphoepithelial lesions, makes the diagnosis. Early disease stays localized to the stomach for long periods and behaves indolently compared with nodal lymphomas.",
 "The remarkable point is treatment: eradicating Helicobacter pylori induces regression in most early cases, because the lymphoma still depends on bacterial antigen drive. Tumors with the translocation, deep invasion or nodal spread respond less and need radiation or systemic therapy, and transformation to diffuse large B-cell lymphoma can occur."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MALT lymphoma: antigen-driven, antibiotic-curable','t-h2','data-s="0"')}
<g data-s="0">${STOM(205,215,'#2c7a6b',-10,20)}${T(205,345,'lymphoid tissue recruited by H. pylori','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'marginal zone B cells, t(11;18)','#fff4d6','#7a5400',13)}${PILL(565,205,'lymphoepithelial lesions on biopsy','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'eradicate H. pylori: regression','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'early MALT still needs the bacterium')}</g>
</svg>`});

SC.push({title:'GIST and sorting gastric masses',steps:[
 "Gastrointestinal stromal tumor, G I S T, is the commonest mesenchymal tumor of the gut and the stomach its commonest site. It arises from the interstitial cells of Cajal, the pacemaker cells, usually driven by activating K I T or P D G F R A mutations, and stains for C D one seventeen, the K I T protein.",
 "G I S T grows within the wall, often as a submucosal mass that ulcerates and bleeds, and spreads to liver and peritoneum rather than lymph nodes. Risk is judged by size and mitotic rate, not by benign-versus-malignant labels, and K I T inhibitors such as imatinib transformed its treatment, including shrinking tumors before surgery.",
 "Sort a gastric mass by layer and lineage: mucosal glandular mass is adenocarcinoma, signet-ring stiffening is diffuse carcinoma, lymphoid thickening regressing with antibiotics is M A L T lymphoma, submucosal C D one seventeen positive spindle tumor is G I S T, and small body polyps with high gastrin are neuroendocrine tumors. Layer first, then lineage."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'GIST: Cajal cells, KIT-driven, wall mass','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','GIST',['interstitial cells of Cajal','KIT or PDGFRA mutation','CD117 positive','stomach commonest site'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Behavior',['submucosal, bleeds','liver, peritoneum spread','nodes usually spared','size + mitoses = risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Sort the mass',['adenocarcinoma: glands','MALT: lymphoid, H. pylori','GIST: CD117 spindle','NET: high gastrin polyps'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'imatinib targets the KIT driver')}</g>
</svg>`});

SC.push({title:'Summary: stomach gastritis, ulcer and cancer',steps:[
 "Hold the balance first: parietal acid and intrinsic factor, antral gastrin, somatostatin brake, mucus-bicarbonate and prostaglandin defense. Acute injury gives erosions; burns give Curling ulcers, raised intracranial pressure gives Cushing ulcers. Helicobacter pylori colonizes antrum, raises acid, and over decades drives atrophy, metaplasia, cancer and M A L T lymphoma.",
 "Autoimmune gastritis destroys body glands: no acid, high gastrin, pernicious anemia from B twelve loss, and enterochromaffin-like neuroendocrine tumors. Nonsteroidal drugs remove prostaglandin defense. Duodenal ulcers are high-acid and almost never malignant; gastric ulcers are defense failure and must be biopsied. Complications are bleeding, perforation and outlet obstruction with hypochloremic alkalosis.",
 "Zollinger-Ellison gastrinoma floods gastrin and acid, sometimes in M E N one; Menetrier giant folds leak protein. Intestinal cancer is a glandular mass on metaplastic field; diffuse signet-ring cancer stiffens the wall into linitis plastica and seeds peritoneum, ovaries as Krukenberg tumors, Virchow node and umbilicus. M A L T regresses with eradication; G I S T is K I T-driven and imatinib-sensitive."],
html:()=>TABLE('Stomach at a glance',['Entity','Site / setting','Signature'],[
 ['H. pylori gastritis','antrum, chronic active','duodenal ulcer, cancer, MALT',0],
 ['Autoimmune gastritis','body atrophy, antrum spared','no acid, high gastrin, B12 loss, NET',0],
 ['Peptic ulcer','duodenal bulb / lesser curve','bleed, perforate, obstruct',1],
 ['Zollinger-Ellison','gastrinoma, MEN 1','refractory ulcers, diarrhea',1],
 ['Gastric cancer','intestinal mass / diffuse','metaplasia road / signet-ring, linitis',2],
 ['MALT / GIST','lymphoid / Cajal cells','antibiotic regression / CD117, imatinib',2]],
 'site, acid and lineage name the disease')});

const Q=[
 {q:"Curling ulcers, classically duodenal stress ulcers, follow:",o:["Extensive burns with hypovolemia","Raised intracranial pressure","Autoimmune gastritis","Helicobacter eradication","Menetrier disease"],a:0,w:"Curling ulcers follow burns through hypovolemia and mucosal hypoperfusion; raised intracranial pressure gives Cushing ulcers via vagal acid drive."},
 {q:"Antral-predominant Helicobacter pylori gastritis predisposes to duodenal ulcer mainly by:",o:["Raising gastrin and acid output","Destroying parietal cells","Blocking prostaglandins","Causing protein-losing gastropathy","Producing signet-ring cells"],a:0,w:"Antral infection raises gastrin and acid, favoring duodenal ulcer; body atrophy over years instead leads toward intestinal-type cancer."},
 {q:"Pernicious anemia results from autoimmune gastritis because of loss of:",o:["Intrinsic factor from parietal cells","Gastrin from G cells","Pepsinogen from chief cells","Somatostatin from D cells","Mucus from foveolar cells"],a:0,w:"Anti-parietal and anti-intrinsic-factor antibodies destroy body glands; without intrinsic factor, vitamin B12 cannot be absorbed, causing megaloblastic anemia."},
 {q:"High gastrin with absent acid, body atrophy and small neuroendocrine polyps indicates:",o:["Autoimmune gastritis with ECL hyperplasia","Zollinger-Ellison syndrome","Duodenal ulcer","Gastric MALT lymphoma","GIST"],a:0,w:"Loss of acid removes feedback, gastrin rises and stimulates enterochromaffin-like cells; in Zollinger-Ellison gastrin is high but acid is also high."},
 {q:"NSAID gastric injury is mainly due to:",o:["Prostaglandin loss reducing mucus, bicarbonate and blood flow","Direct acid hypersecretion","Urease production","E-cadherin loss","KIT mutation"],a:0,w:"COX blockade removes prostaglandin defense, so acid and pepsin attack an unshielded mucosa, causing erosions and ulcers that may bleed silently."},
 {q:"A gastric ulcer, unlike a duodenal ulcer, must be biopsied and followed to healing because:",o:["Cancer can masquerade as a benign gastric ulcer","Duodenal ulcers are usually malignant","Gastric ulcers never bleed","Acid output is always high","It always indicates MEN 1"],a:0,w:"Duodenal ulcers are almost never malignant; gastric ulcers can be or harbor adenocarcinoma, so biopsy and documented healing are required."},
 {q:"A posterior duodenal ulcer bleeding catastrophically has eroded the:",o:["Gastroduodenal artery","Left gastric artery","Splenic vein","Portal vein","Cystic artery"],a:0,w:"Posterior duodenal ulcers erode the gastroduodenal artery; lesser-curve gastric ulcers threaten the left gastric artery, and anterior ulcers perforate."},
 {q:"Multiple refractory ulcers beyond the duodenal bulb with diarrhea and high gastrin plus low gastric pH indicate:",o:["Zollinger-Ellison syndrome from gastrinoma","Autoimmune gastritis","Menetrier disease","Reactive gastropathy","Diffuse gastric cancer"],a:0,w:"Gastrinoma floods gastrin and acid, causing refractory distal ulcers and acid diarrhea; about a quarter occur in MEN 1."},
 {q:"Signet-ring cells, E-cadherin loss and a rigid leather-bottle stomach define:",o:["Diffuse gastric cancer with linitis plastica","Intestinal-type gastric cancer","Gastric MALT lymphoma","GIST","Hyperplastic polyp"],a:0,w:"Diffuse carcinoma infiltrates discohesively with signet-ring cells, stiffening the wall as linitis plastica and seeding peritoneum and ovaries."},
 {q:"Early gastric MALT lymphoma often regresses with:",o:["Eradication of Helicobacter pylori","Imatinib","Vitamin B12 replacement","Prostaglandin replacement alone","Gastrectomy in all cases"],a:0,w:"Early MALT lymphoma remains dependent on H. pylori antigen drive, so eradication induces regression; GIST is the imatinib-treated tumor."}
];
const V=[
 {t:"Burns, then black stools",s:"A 34-year-old man with 45 percent body surface burns develops melena and hypotension on day four. Endoscopy shows multiple duodenal erosions and an ulcer with a visible vessel. He takes no NSAIDs and Helicobacter testing is negative.",q:"Most likely diagnosis?",o:["Curling stress ulcer from burn hypovolemia","Cushing ulcer from raised intracranial pressure","Autoimmune gastritis with pernicious anemia","Zollinger-Ellison syndrome","Diffuse gastric cancer"],a:0,w:["Burns with hypovolemia and mucosal hypoperfusion cause Curling stress ulcers, classically duodenal.","Cushing ulcers follow raised intracranial pressure with vagal acid drive, absent here.","Autoimmune gastritis causes body atrophy and B12 loss, not acute duodenal bleeding after burns.","Gastrinoma causes chronic refractory multiple ulcers with diarrhea, not post-burn stress ulceration.","Diffuse cancer stiffens the stomach with signet-ring cells and presents chronically."]},
 {t:"Tingling, large red cells, no acid",s:"A 62-year-old woman has fatigue, glossitis, tingling feet, hemoglobin low with MCV 118, and low vitamin B12. Gastric biopsies show body atrophy with intestinal metaplasia, antrum spared; gastrin is very high and gastric pH is 6. Small body polyps stain as neuroendocrine tumors.",q:"Unifying diagnosis?",o:["Autoimmune gastritis with pernicious anemia and ECL NETs","Zollinger-Ellison syndrome in MEN 1","Helicobacter antral gastritis with duodenal ulcer","Menetrier disease","Gastric adenoma"],a:0,w:["Body atrophy, achlorhydria, high gastrin, B12 malabsorption and enterochromaffin-like tumors define autoimmune gastritis.","Gastrinoma gives high gastrin with high acid and refractory ulcers, not achlorhydria and B12 loss.","Antral H. pylori raises acid and causes duodenal ulcer, sparing this body-atrophy picture.","Menetrier causes giant folds and protein loss with edema, not pernicious anemia.","Adenoma is a dysplastic polyp, not this systemic autoimmune syndrome."]},
 {t:"Ulcers that will not heal, diarrhea",s:"A 48-year-old man has recurrent ulcers in the duodenum and proximal jejunum despite acid suppression, chronic watery diarrhea, weight loss and kidney stones with high calcium. Fasting gastrin is markedly elevated with gastric pH 1.5. His father had parathyroid and pituitary tumors.",q:"Most likely syndrome?",o:["Zollinger-Ellison syndrome as part of MEN 1","Autoimmune gastritis","NSAID reactive gastropathy","Gastric MALT lymphoma","Krukenberg tumor"],a:0,w:["Refractory distal ulcers, acid diarrhea, high gastrin with high acid, hyperparathyroidism and family history indicate gastrinoma in MEN 1.","Autoimmune gastritis has high gastrin but no acid and B12 deficiency.","NSAID injury causes gastric erosions without gastrin flood or family endocrine tumors.","MALT lymphoma is antigen-driven lymphoid disease regressing with eradication.","Krukenberg tumors are ovarian metastases from diffuse gastric cancer."]},
 {t:"Early satiety, stiff stomach, ovarian masses",s:"A 55-year-old woman reports early satiety and weight loss. Endoscopy shows a rigid, nondistensible stomach with near-normal mucosa; deep biopsies show signet-ring cells. Imaging finds bilateral ovarian masses and a left supraclavicular node.",q:"Most likely diagnosis and deposits?",o:["Diffuse gastric cancer, linitis plastica, Krukenberg tumors and Virchow node","Intestinal gastric cancer with liver metastases only","GIST with CD117 positivity","Gastric MALT lymphoma regressing with antibiotics","Menetrier disease with protein loss"],a:0,w:["Signet-ring infiltration stiffens the stomach as linitis plastica and spreads to ovaries as Krukenberg tumors and to the Virchow node.","Intestinal type forms a glandular mass on metaplastic field and favors liver and nodes, not this rigid signet-ring picture.","GIST is a submucosal KIT-driven wall mass spreading to liver and peritoneum, not signet-ring linitis.","MALT is lymphoid, H. pylori-driven and indolent, without signet-ring ovarian deposits.","Menetrier causes giant folds and protein-losing edema, not malignant deposits."]}];
ANIM.lesson({slug:"stomach-gastritis-ulcer-cancer",audio:1,les:["p-stomach"],title:"10.2 Stomach: gastritis, peptic ulcer and gastric cancer",crumb:"Pathology · Gastrointestinal",
 lede:"The stomach balanced between acid and defense — parietal, chief and G cells, gastrin feedback and prostaglandin shield; acute and stress injury with Curling and Cushing ulcers; Helicobacter pylori antral gastritis and its road to ulcer, atrophy, cancer and MALT lymphoma; autoimmune body gastritis with pernicious anemia and neuroendocrine tumors; NSAID injury; duodenal versus gastric ulcer and bleeding, perforation and obstruction; Zollinger-Ellison and MEN 1; Menetrier disease and polyps; intestinal versus diffuse signet-ring cancer with linitis plastica, Virchow, Sister Mary Joseph and Krukenberg spread; MALT lymphoma and GIST.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Physiology</td><td>Parietal cells (body/fundus): acid + intrinsic factor; chief: pepsinogen; antral G cells: gastrin; gastrin/histamine/ACh drive proton pump, somatostatin brakes, acid switches gastrin off. Defense: mucus-bicarbonate, tight junctions, prostaglandin-maintained blood flow, rapid renewal</td></tr>
<tr><td>Acute / stress</td><td>Acute gastritis: alcohol, NSAIDs, corrosives, infection, ischemia; erosions, bleeding. Curling ulcer: burns, hypovolemia, classically duodenal. Cushing ulcer: raised intracranial pressure, vagal acid drive, perforates readily</td></tr>
<tr><td>H. pylori</td><td>Urease-producing, antral chronic active gastritis; raises gastrin/acid → duodenal ulcer; years → body atrophy, intestinal metaplasia, dysplasia → intestinal cancer; also gastric MALT lymphoma. Eradication heals ulcers, regresses early MALT</td></tr>
<tr><td>Autoimmune</td><td>Body/fundus atrophy, antrum spared; anti-parietal/anti-intrinsic-factor; no acid, high gastrin; pernicious anemia (B12 malabsorption, megaloblastic, neurology), iron deficiency; ECL hyperplasia → neuroendocrine tumors; cancer risk</td></tr>
<tr><td>NSAID injury</td><td>COX blockade → prostaglandin loss → mucus/bicarbonate/blood flow fall; erosions and gastric ulcers, bleed/perforate with little pain; worse with age, steroids, anticoagulants, alcohol. Reactive gastropathy: foveolar hyperplasia, little inflammation</td></tr>
<tr><td>Peptic ulcer</td><td>Duodenal: high acid, antral H. pylori, pain hours after food/at night relieved by food, almost never malignant. Gastric: failed defense/NSAIDs, pain soon after eating, weight loss, normal/low acid — biopsy and follow to healing to exclude cancer</td></tr>
<tr><td>Complications</td><td>Bleeding (posterior duodenal → gastroduodenal artery; lesser curve → left gastric artery); perforation (anterior, rigid abdomen, free air, surgical emergency; posterior penetrates pancreas); outlet obstruction (pyloric scarring, undigested vomiting, succussion splash, hypochloremic hypokalemic metabolic alkalosis)</td></tr>
<tr><td>Zollinger-Ellison</td><td>Gastrinoma (duodenum/pancreas): gastrin flood, parietal hyperplasia, multiple refractory ulcers beyond bulb, acid diarrhea; high gastrin WITH low pH. ~25% MEN 1: parathyroid hyperplasia/hypercalcemia, pituitary adenoma, pancreatic NETs</td></tr>
<tr><td>Menetrier / polyps</td><td>Menetrier: giant body folds, foveolar hyperplasia, parietal loss, protein-losing gastropathy, edema, low acid; mimics lymphoma/carcinoma/ZES, deep biopsies; childhood CMV resolves. Polyps: hyperplastic and fundic gland benign (PPI, FAP); adenoma dysplastic, remove; NET polyp → autoimmune gastritis</td></tr>
<tr><td>Gastric cancer</td><td>Intestinal: bulky glandular mass, antrum/lesser curve, H. pylori atrophy-metaplasia-dysplasia road, liver/nodes. Diffuse: signet-ring cells, E-cadherin/CDH1 loss, infiltrative, linitis plastica leather-bottle stomach, peritoneum/ovaries; biopsies can miss</td></tr>
<tr><td>Spread</td><td>Virchow node (left supraclavicular, thoracic duct); Sister Mary Joseph umbilical nodule (peritoneal); Krukenberg bilateral ovarian signet-ring metastases; ascites, obstruction; blood to liver first. Alarm: weight loss, early satiety, iron-deficiency anemia</td></tr>
<tr><td>MALT / GIST</td><td>MALT lymphoma: H. pylori antigen-driven marginal zone B cells, t(11;18), lymphoepithelial lesions, indolent, regresses with eradication. GIST: interstitial cells of Cajal, KIT/PDGFRA, CD117+, submucosal bleeding mass, liver/peritoneum not nodes, size + mitoses = risk, imatinib-sensitive</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Pair gastrin with acid:</b> high gastrin + high acid = gastrinoma; high gastrin + no acid = autoimmune body atrophy with pernicious anemia and ECL tumors.</div>
<div class="pearl"><b>Site decides danger:</b> posterior duodenal ulcer bleeds from gastroduodenal artery, anterior perforates, gastric ulcer is biopsied until cancer is excluded.</div>
<div class="pearl"><b>Two cancers, two shapes:</b> intestinal is a glandular mass on a metaplastic field; diffuse signet-ring cancer stiffens the wall, seeds peritoneum and ovaries, and hides from superficial biopsy.</div></div>`,quiz:Q,cases:V});
