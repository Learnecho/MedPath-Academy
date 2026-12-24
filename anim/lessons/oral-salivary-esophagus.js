/* Animated lesson: Oral cavity, salivary glands and esophagus (MedPath Pathology, gastrointestinal). Original content. */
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
const ESOPH=(x,y,c='#e0657a',label='')=>`<g transform="translate(${x} ${y})"><path d="M-34 -120 L-34 55 Q-34 95 0 95 Q34 95 34 55 L34 -120" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><path d="M-34 55 Q0 80 34 55 L34 78 Q0 102 -34 78 Z" fill="${c}" opacity=".85"/><path d="M-90 118 Q0 92 90 118 L90 140 L-90 140 Z" fill="#f3c6a5" stroke="#a85a2a" stroke-width="2"/>${label?T(0,-138,label,'t-s','style="font-size:14px;font-weight:700"'):''}</g>`;

SC.push({title:'Mouth ulcers: aphthous versus herpes',steps:[
 "Recurrent aphthous ulcers, canker sores, are among the commonest mouth lesions: small, round, shallow ulcers with a yellow-gray base and red halo on movable, non-keratinized mucosa such as the inner cheek, lips and underside of the tongue. They hurt out of proportion to their size, heal in a week or two, and keep coming back.",
 "Herpes simplex behaves differently. Primary H S V 1 infection, often in children, causes herpetic gingivostomatitis: fever, swollen bleeding gums, and clusters of tiny vesicles that rupture into ulcers across the mouth. The virus then hides in the trigeminal ganglion for life.",
 "Reactivation gives cold sores at the lip border, and inside the mouth it favors keratinized, fixed mucosa: the hard palate and attached gingiva, often as a tight cluster of small ulcers. Movable mucosa, single round sore: aphthous. Keratinized mucosa, clustered vesicles: herpes. That map settles most cases."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Where the ulcer sits names it','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Aphthous ulcer',['movable mucosa: cheek, lip','round, yellow-gray base','red halo, very painful','heals, then recurs'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Primary HSV-1',['herpetic gingivostomatitis','fever, swollen gums','vesicle clusters rupture','latent in trigeminal ganglion'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Recurrent herpes',['cold sore at lip border','hard palate, attached gingiva','keratinized, fixed mucosa','tight cluster of ulcers'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'movable mucosa: aphthous; keratinized: herpes')}</g>
</svg>`});

SC.push({title:'White and red patches: thrush to erythroplakia',steps:[
 "Oral candidiasis, thrush, forms creamy white plaques that scrape off, leaving a raw red base underneath. It appears when local or systemic immunity dips: inhaled steroids, antibiotics, diabetes, or advanced H I V. Scrapable white is the bedside clue, and pseudohyphae confirm it under the microscope.",
 "Oral hairy leukoplakia is the mimic that does not scrape off. E B V drives corrugated, hairy white patches on the lateral tongue in immunosuppression, classically advanced H I V. Despite the name it is not premalignant; it is a flag of immune failure, not of cancer risk.",
 "True leukoplakia is a white patch that cannot be scraped off and cannot be explained by another disease; erythroplakia is its red counterpart. Both are clinical labels, not diagnoses, and both need biopsy: erythroplakia in particular very often shows severe dysplasia or carcinoma in situ. Red and non-scrapable means biopsy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Scrape it: the white patch test','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','Thrush (Candida)',['creamy white plaques','scrapes off, red base','steroids, antibiotics, HIV','pseudohyphae on scope'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#e3ecf9','#1f4a8a','Hairy leukoplakia',['EBV, lateral tongue','corrugated, hairy, fixed','immunosuppression flag','not premalignant'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Leuko / erythroplakia',['white or red, fixed','unexplained: biopsy it','red patch: often severe','dysplasia or carcinoma'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'scrapes off: thrush; red and fixed: biopsy')}</g>
</svg>`});

SC.push({title:'Oral squamous carcinoma and HPV oropharynx',steps:[
 "Squamous cell carcinoma is the dominant oral cancer. In the oral cavity proper it is driven by tobacco and alcohol together, and by betel quid and areca nut chewing in parts of Asia, which also causes oral submucous fibrosis. The lateral tongue and floor of mouth are favorite sites, presenting as a non-healing ulcer or red-white patch.",
 "Field cancerization is the concept to keep: the whole exposed mucosa carries damage, so second primary tumors in mouth, pharynx, larynx and esophagus are common. Spread goes first to cervical lymph nodes, and a painless neck lump may be the presenting sign.",
 "Oropharyngeal cancer, tonsil and base of tongue, is increasingly a different disease: H P V driven, especially type 16, in younger patients without heavy smoking. These tumors stain strongly for p16, present with nodal spread, yet respond better to treatment and carry a better prognosis than tobacco-driven cancers."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two roads to squamous carcinoma','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Oral cavity SCC',['tobacco plus alcohol','betel quid, areca nut','lateral tongue, floor','non-healing ulcer'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Field cancerization',['whole mucosa damaged','second primaries common','mouth, pharynx, esophagus','neck nodes first'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','HPV oropharynx',['tonsil, base of tongue','HPV 16, p16 positive','younger, less smoking','better prognosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'tobacco in the mouth; HPV in the oropharynx')}</g>
</svg>`});

SC.push({title:'Salivary glands: stones, infection, mumps, Sjögren',steps:[
 "Sialolithiasis is a stone blocking a salivary duct, commonest in the submandibular gland because its saliva is thicker and flows uphill. The gland swells painfully at mealtimes when saliva is made but cannot escape, then subsides. Stasis invites bacterial sialadenitis, usually Staphylococcus aureus, with a hot, tender gland and pus at the duct opening.",
 "Mumps is viral parotitis: a paramyxovirus causing painful swelling of one or both parotid glands, fever, and pain on chewing, now uncommon where vaccination is routine. Its complications travel: orchitis after puberty, pancreatitis, and aseptic meningitis.",
 "Sjögren syndrome is autoimmune destruction of lacrimal and salivary glands: dry eyes, dry mouth, dental decay, and swollen parotids, often with anti-Ro and anti-La antibodies and a lymphocytic infiltrate on lip biopsy. It carries a raised risk of B-cell lymphoma, especially M A L T lymphoma, in the glands."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Blocked, infected, viral, autoimmune','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fff4d6','#7a5400','Stone + sialadenitis',['submandibular commonest','swells at mealtimes','stasis, then Staph. aureus','pus at duct opening'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#e3ecf9','#1f4a8a','Mumps',['paramyxovirus parotitis','one or both parotids','orchitis, pancreatitis','aseptic meningitis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Sjögren syndrome',['dry eyes, dry mouth','anti-Ro, anti-La','lymphocytes on lip biopsy','MALT lymphoma risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'mealtime swelling means a blocked duct')}</g>
</svg>`});

SC.push({title:'Salivary tumors: benign pair, malignant pair',steps:[
 "Pleomorphic adenoma is the commonest salivary tumor, usually in the parotid: a slow, painless, rubbery lump mixing epithelial and myxochondroid tissue. It is benign but sends out microscopic pseudopods, so simple shelling-out recurs; proper surgery takes a margin of normal gland. Rarely, carcinoma arises within a long-standing one.",
 "Warthin tumor is the other benign classic: almost only in the parotid tail of older male smokers, often bilateral, cystic, with oncocytic epithelium over lymphoid tissue. Bilateral parotid lumps in a smoker should make you think Warthin before lymphoma.",
 "Two malignant names matter most. Mucoepidermoid carcinoma is the commonest malignant salivary tumor, mixing mucus and squamous cells, graded from indolent to aggressive. Adenoid cystic carcinoma grows slowly but invades along nerves, perineural spread, causing pain and facial weakness, and recurs late, even decades on, often in the lungs."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Four salivary tumors to know cold','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Pleomorphic adenoma',['commonest, parotid','painless, slow, rubbery','pseudopods: recurs if','shelled out; take margin'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Warthin tumor',['parotid tail, older men','smokers, often bilateral','cystic, oncocytic cells','over lymphoid tissue'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Malignant pair',['mucoepidermoid: commonest','malignant, mucus + squamous','adenoid cystic: perineural','pain, late lung recurrence'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'adenoid cystic crawls along nerves')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Corrugated white patch, lateral tongue, HIV?','Hairy leukoplakia, EBV',"Checkpoint one. Pause and answer. First: a corrugated white patch on the side of the tongue in advanced H I V does not scrape off. What is it? The answer: oral hairy leukoplakia from E B V, a flag of immunosuppression, not a premalignant lesion. Unlike thrush, it cannot be scraped away."],
 ['Tonsil cancer, p16 positive, young non-smoker?','HPV-driven oropharyngeal SCC',"Second: a tonsil cancer in a younger non-smoker stains strongly for p16. What drives it, and how does prognosis compare? The answer: H P V type 16 driven oropharyngeal squamous carcinoma, which responds better and carries a better prognosis than tobacco-driven cancer."],
 ['Slow parotid tumor, pain, facial weakness?','Adenoid cystic carcinoma',"Third: a slow-growing salivary tumor causes pain and facial weakness and recurs in the lungs many years later. Name it. The answer: adenoid cystic carcinoma, famous for perineural invasion and very late recurrence."]]));

SC.push({title:'Achalasia and other motility disorders',steps:[
 "Achalasia is failure of the lower esophageal sphincter to relax, with loss of peristalsis in the esophageal body, because inhibitory neurons of the myenteric plexus are destroyed. Food and liquid both stick, gradually, with regurgitation of undigested food, weight loss, and a dilated esophagus tapering to a bird-beak at the sphincter.",
 "Dysphagia to solids and liquids from the start points to motility failure rather than a narrowing, where solids stick first. Achalasia also raises squamous carcinoma risk in the stagnant esophagus, and in South America the same picture comes from Chagas disease destroying the plexus.",
 "Two cousins complete the set. Diffuse esophageal spasm gives simultaneous, uncoordinated contractions, chest pain and intermittent dysphagia, a corkscrew esophagus on barium. Nutcracker, or hypercontractile, esophagus squeezes with excessive force, causing chest pain that mimics angina. Pain-dominant is spasm or nutcracker; stasis-dominant is achalasia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Achalasia: the sphincter will not open','t-h2','data-s="0"')}
<g data-s="0">${ESOPH(205,215,'#b3243a','dilated body, bird-beak LES')}${T(205,375,'solids and liquids stick','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'myenteric inhibitory neurons lost','#fff4d6','#7a5400',13)}${PILL(565,205,'regurgitation, weight loss, SCC risk','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'spasm: corkscrew; nutcracker: pain','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'solids plus liquids from day one: motility')}</g>
</svg>`});

SC.push({title:'Webs, rings and Zenker diverticulum',steps:[
 "An esophageal web is a thin mucosal shelf, usually in the upper esophagus, causing intermittent dysphagia to solids. With iron deficiency anemia, glossitis and koilonychia, spoon nails, it forms Plummer-Vinson syndrome, which carries a raised risk of upper esophageal squamous carcinoma.",
 "A Schatzki ring is a mucosal ring at the squamocolumnar junction in the lower esophagus, often with a hiatal hernia. It causes episodic solid-food dysphagia, classically a steakhouse episode: meat sticks, then passes or is removed, with normal swallowing in between.",
 "Zenker diverticulum is an outpouching through a weak point, Killian dehiscence, just above the upper sphincter, pushed out by pressure: a false, pulsion diverticulum of mucosa and submucosa only. Food collects in the pouch, causing regurgitation of undigested food, halitosis, gurgling in the neck and aspiration."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Shelves, rings and a pouch','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Web: Plummer-Vinson',['thin shelf, upper esophagus','iron deficiency, glossitis','spoon nails (koilonychia)','upper SCC risk raised'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Schatzki ring',['ring at lower junction','hiatal hernia partner','episodic solid dysphagia','steakhouse episode'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Zenker diverticulum',['pouch above upper sphincter','false, pulsion type','regurgitation, halitosis','gurgling, aspiration'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'web up top, ring down low, pouch in neck')}</g>
</svg>`});

SC.push({title:'GERD: reflux and its complications',steps:[
 "Gastroesophageal reflux disease is acid, and sometimes bile, washing back into the lower esophagus because the lower sphincter relaxes inappropriately or a hiatal hernia disrupts the barrier. Heartburn and acid regurgitation, worse lying flat, after meals, and with obesity, pregnancy or smoking, are the classic symptoms.",
 "The squamous lining responds to repeated injury with basal zone hyperplasia, elongated papillae and inflammatory cells, and endoscopy may show erosions, ulcers or a stricture. Reflux also reaches beyond the esophagus: chronic cough, laryngitis, hoarseness, dental erosion and worsened asthma.",
 "Alarm features change the pathway: progressive dysphagia, weight loss, anemia, vomiting blood or persistent vomiting demand endoscopy to exclude stricture, Barrett esophagus and cancer. Most reflux is managed by weight loss, avoiding triggers, and acid suppression with proton pump inhibitors."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Acid washing the wrong way','t-h2','data-s="0"')}
<g data-s="0">${ESOPH(205,215,'#c96a2c','lower esophagus injured')}${T(205,375,'heartburn, worse lying flat','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'hiatal hernia, obesity, smoking','#fff4d6','#7a5400',13)}${PILL(565,205,'erosions, ulcer, stricture','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'cough, laryngitis, dental erosion','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'alarm features mean endoscopy, not reassurance')}</g>
</svg>`});

SC.push({title:'Barrett esophagus: metaplasia to adenocarcinoma',steps:[
 "Barrett esophagus is the esophagus defending itself: after years of reflux, the normal squamous lining of the lower esophagus is replaced by intestinal-type columnar epithelium with goblet cells. That switch, metaplasia, is visible endoscopically as salmon-pink tongues rising above the junction.",
 "Metaplasia is a trade: tougher against acid, but now on the road to cancer. The sequence runs metaplasia, then low-grade and high-grade dysplasia, then invasive adenocarcinoma, so patients enter endoscopic surveillance with biopsies, and dysplasia is ablated or resected before it invades.",
 "Risk concentrates in older white men with long-standing reflux, central obesity and smoking. Remember the direction of travel: reflux injures squamous epithelium, Barrett replaces it with intestinal epithelium, and adenocarcinoma is the cancer that grows from that soil, in the lower esophagus."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Barrett: squamous traded for intestinal','t-h2','data-s="0"')}
<g data-s="0">${ESOPH(205,215,'#e8a0b4','salmon-pink tongues, goblet cells')}${T(205,375,'intestinal metaplasia','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'years of GERD first','#fff4d6','#7a5400',13)}${PILL(565,205,'metaplasia, dysplasia, cancer','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'surveillance biopsies; ablate dysplasia','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'Barrett soil grows adenocarcinoma')}</g>
</svg>`});

SC.push({title:'Eosinophilic, infectious and pill esophagitis',steps:[
 "Eosinophilic esophagitis is an allergic, immune-mediated disease, often in young men with asthma, eczema or food allergy. Solid food sticks, food impaction sends them to the emergency department, and endoscopy shows stacked rings, furrows and white exudates: a trachealized esophagus packed with eosinophils on biopsy.",
 "Infectious esophagitis strikes the immunosuppressed. Candida gives white plaques like oral thrush; herpes simplex gives small, punched-out ulcers; cytomegalovirus gives large, linear, shallow ulcers. Odynophagia, painful swallowing, dominates, and the ulcer shape names the organism.",
 "Pill esophagitis is direct chemical injury where a tablet lodges: doxycycline, potassium chloride, iron, bisphosphonates and N S A I D s are classic culprits, especially taken lying down with little water. A single deep ulcer at a narrowing, with that drug history, is the picture; prevention is water and staying upright."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Three inflamed esophagi, three stories','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Eosinophilic',['young, atopic, allergic','food impaction, dysphagia','rings, furrows, exudates','eosinophils on biopsy'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Infectious',['immunosuppressed host','Candida: white plaques','HSV: punched-out ulcers','CMV: large linear ulcers'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Pill injury',['doxycycline, KCl, iron','bisphosphonates, NSAIDs','tablet lodges, burns','take upright with water'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'ulcer shape names the organism')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Solids and liquids stick, bird-beak on barium?','Achalasia',"Checkpoint two. Pause and answer. First: dysphagia to solids and liquids from the start, regurgitation, and a dilated esophagus tapering to a bird-beak. Diagnosis? The answer: achalasia, loss of inhibitory myenteric neurons so the lower sphincter cannot relax and peristalsis fails."],
 ['Iron deficiency, spoon nails, upper web?','Plummer-Vinson syndrome',"Second: iron deficiency anemia, glossitis, spoon nails and an upper esophageal web. Name the syndrome and its cancer risk. The answer: Plummer-Vinson syndrome, with raised risk of upper esophageal squamous carcinoma."],
 ['Goblet cells in salmon-pink lower esophagus?','Barrett esophagus',"Third: salmon-pink tongues in the lower esophagus show intestinal epithelium with goblet cells after years of reflux. What is it, and what cancer follows? The answer: Barrett esophagus, metaplasia that can progress through dysplasia to adenocarcinoma."]]));

SC.push({title:'Mallory-Weiss tear versus Boerhaave rupture',steps:[
 "A Mallory-Weiss tear is a longitudinal mucosal laceration at the gastroesophageal junction after forceful vomiting or retching, classically after alcohol. It bleeds, sometimes briskly, causing hematemesis, but the tear is partial thickness, so most stop on their own or with endoscopic therapy.",
 "Boerhaave syndrome is the full-thickness version: the esophagus ruptures, usually the left posterolateral wall of the lower esophagus, after vomiting against a closed sphincter. Air, food and bacteria flood the mediastinum, causing mediastinitis, pleural effusion, subcutaneous emphysema and septic shock. It kills without rapid repair.",
 "Separate them at the bedside. Vomiting, then blood, patient otherwise stable: Mallory-Weiss tear. Vomiting, then severe chest pain, breathlessness, crackly air under the skin of the neck and collapse: Boerhaave rupture until proven otherwise. Mackler triad is vomiting, chest pain and subcutaneous emphysema."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Tear versus rupture: depth is destiny','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fff4d6','#7a5400','Mallory-Weiss tear',['mucosal tear at junction','forceful vomiting, alcohol','hematemesis, partial depth','usually stops or scoped'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#fde8eb','#b3243a','Boerhaave rupture',['full-thickness rupture','mediastinitis, effusion','air under skin, shock','surgical emergency'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'blood after vomiting: tear; pain and air: rupture')}</g>
</svg>`});

SC.push({title:'Esophageal varices: portal hypertension bleeds',steps:[
 "Esophageal varices are dilated submucosal veins in the lower esophagus, collateral channels that open when portal pressure rises, usually from cirrhosis. Blood seeking a way around the scarred liver distends thin-walled veins just under the mucosa, where they sit exposed to swallowed food and acid.",
 "Rupture causes sudden, large-volume hematemesis, often with melena and shock, and each bleed carries high mortality. Risk rises with variceal size, red signs on the wall, and severity of liver disease. This is bleeding from pressure, not from an ulcer.",
 "Management follows the physiology: resuscitate, give vasoactive drugs such as octreotide and antibiotics, band the varices endoscopically, and lower portal pressure long term with beta blockers or a T I P S shunt. Never mistake variceal bleeding for a Mallory-Weiss tear: volume, liver stigmata and shock point to varices."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Varices: pressure finds a thin wall','t-h2','data-s="0"')}
<g data-s="0">${ESOPH(205,215,'#7a3a8a','dilated submucosal veins')}${T(205,375,'portal hypertension, cirrhosis','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'sudden large hematemesis, shock','#fff4d6','#7a5400',13)}${PILL(565,205,'size and red signs predict rupture','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'octreotide, banding, beta blocker, TIPS','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'bleeding from pressure, not from an ulcer')}</g>
</svg>`});

SC.push({title:'Esophageal cancer: squamous versus adenocarcinoma',steps:[
 "Squamous cell carcinoma dominates worldwide and sits in the upper and middle esophagus. Its drivers are tobacco and alcohol together, very hot drinks, betel chewing, achalasia, Plummer-Vinson webs and prior caustic injury: a mucosal injury story, mirroring oral squamous cancer and its field effect.",
 "Adenocarcinoma is the rising cancer of the lower esophagus in Western countries, growing from Barrett metaplasia after chronic reflux, with obesity as a partner risk. Same organ, opposite ends, opposite exposures: squamous above from smoke and alcohol, adenocarcinoma below from reflux and Barrett.",
 "Both present late with progressive solid-food dysphagia, weight loss, anemia and sometimes hoarseness or fistula to the airway, because the esophagus stretches silently and has no serosa, so tumors invade neighbors and nodes early. Progressive dysphagia with weight loss is cancer until endoscopy proves otherwise."],
html:()=>TABLE('Two esophageal cancers',['Cancer','Site','Drivers'],[
 ['Squamous cell','upper and middle','tobacco, alcohol, hot drinks',0],
 ['Squamous cell','upper and middle','achalasia, webs, caustic injury',0],
 ['Adenocarcinoma','lower esophagus','GERD, Barrett, obesity',1],
 ['Adenocarcinoma','lower esophagus','goblet-cell metaplasia first',1],
 ['Both','progressive dysphagia','weight loss, anemia, late spread',2],
 ['Both','no serosa','invades neighbors and nodes early',2]],
 'squamous above, adenocarcinoma below')});

SC.push({title:'Summary: mouth, salivary glands, esophagus',steps:[
 "In the mouth, location and scraping sort the lesions: aphthous ulcers on movable mucosa, herpes on keratinized mucosa and lip border, thrush that scrapes off, hairy leukoplakia on the lateral tongue in immunosuppression, and fixed red or white patches that need biopsy. Oral squamous cancer follows tobacco, alcohol and betel; oropharyngeal cancer increasingly follows H P V.",
 "In the salivary glands, mealtime swelling means a stone, usually submandibular; mumps is viral parotitis with orchitis and pancreatitis; Sjögren is dry eyes and mouth with lymphoma risk. Pleomorphic adenoma and Warthin are the benign pair; mucoepidermoid is the commonest malignant tumor, and adenoid cystic crawls along nerves and recurs late.",
 "In the esophagus, solids and liquids sticking is achalasia; webs, rings and Zenker pouch obstruct mechanically; reflux injures, Barrett replaces with goblet-cell epithelium, and adenocarcinoma follows below while squamous cancer sits above. Tears bleed, Boerhaave ruptures, and varices bleed from portal pressure. Read the table once more."],
html:()=>TABLE('Mouth, salivary, esophagus at a glance',['Entity','Setting','Signature'],[
 ['Aphthous vs HSV','movable vs keratinized','round sore vs vesicle cluster',0],
 ['Thrush / hairy / erythro','scrapes / EBV tongue / red','Candida / HIV flag / biopsy',0],
 ['Oral SCC vs HPV','tobacco, betel / tonsil','field effect / p16, better outcome',1],
 ['Salivary tumors','parotid lumps','pleomorphic, Warthin; perineural',1],
 ['Achalasia, webs, rings','motility vs mechanical','bird-beak; Plummer-Vinson; Zenker',2],
 ['GERD, Barrett, cancers','reflux below, smoke above','goblet cells; adeno vs squamous',2]],
 'location, scraping and pressure name the lesion')});

const Q=[
 {
  "q": "Recurrent painful round ulcers on the inner cheek and underside of tongue, healing in 1-2 weeks, are most likely:",
  "o": [
   "Recurrent aphthous ulcers",
   "Herpes simplex reactivation",
   "Oral candidiasis",
   "Hairy leukoplakia",
   "Erythroplakia"
  ],
  "a": 0,
  "e": "Aphthous ulcers favor movable non-keratinized mucosa (cheek, lips, ventral tongue), are round with a yellow-gray base and red halo, and recur. Herpes favors keratinized mucosa and the lip border.",
  "w": "Aphthous ulcers favor movable non-keratinized mucosa (cheek, lips, ventral tongue), are round with a yellow-gray base and red halo, and recur. Herpes favors keratinized mucosa and the lip border."
 },
 {
  "q": "Creamy white oral plaques that scrape off leaving a red base indicate:",
  "o": [
   "Oral candidiasis (thrush)",
   "Hairy leukoplakia",
   "Leukoplakia",
   "Lichen planus",
   "Squamous cell carcinoma"
  ],
  "a": 0,
  "e": "Thrush scrapes off; hairy leukoplakia and true leukoplakia do not. Thrush follows steroids, antibiotics, diabetes or immunosuppression.",
  "w": "Thrush scrapes off; hairy leukoplakia and true leukoplakia do not. Thrush follows steroids, antibiotics, diabetes or immunosuppression."
 },
 {
  "q": "A fixed red patch in the mouth (erythroplakia) most often shows on biopsy:",
  "o": [
   "Severe dysplasia or carcinoma in situ",
   "Candida pseudohyphae",
   "EBV-infected epithelium",
   "Normal mucosa",
   "Granulation tissue only"
  ],
  "a": 0,
  "e": "Erythroplakia very often harbors severe dysplasia or carcinoma in situ and must be biopsied. EBV causes hairy leukoplakia; Candida causes scrapable thrush.",
  "w": "Erythroplakia very often harbors severe dysplasia or carcinoma in situ and must be biopsied. EBV causes hairy leukoplakia; Candida causes scrapable thrush."
 },
 {
  "q": "HPV-driven oropharyngeal squamous carcinoma typically:",
  "o": [
   "Arises in tonsil/base of tongue, stains for p16, and has a better prognosis",
   "Arises on the lateral tongue from betel chewing",
   "Never spreads to lymph nodes",
   "Occurs only in heavy smokers",
   "Is premalignant but never invasive"
  ],
  "a": 0,
  "e": "HPV-16 oropharyngeal cancers (tonsil, tongue base) are p16-positive, often present with nodal spread in younger non-smokers, and respond better than tobacco-driven cancers.",
  "w": "HPV-16 oropharyngeal cancers (tonsil, tongue base) are p16-positive, often present with nodal spread in younger non-smokers, and respond better than tobacco-driven cancers."
 },
 {
  "q": "Painful submandibular swelling at mealtimes that subsides afterward suggests:",
  "o": [
   "Sialolithiasis blocking the duct",
   "Warthin tumor",
   "Mumps",
   "Sjögren syndrome",
   "Adenoid cystic carcinoma"
  ],
  "a": 0,
  "e": "A duct stone, commonest submandibular, blocks saliva flow when secretion rises at meals, causing transient painful swelling and predisposing to bacterial sialadenitis.",
  "w": "A duct stone, commonest submandibular, blocks saliva flow when secretion rises at meals, causing transient painful swelling and predisposing to bacterial sialadenitis."
 },
 {
  "q": "Bilateral cystic parotid tail masses in an older male smoker are classic for:",
  "o": [
   "Warthin tumor",
   "Pleomorphic adenoma",
   "Mucoepidermoid carcinoma",
   "Adenoid cystic carcinoma",
   "MALT lymphoma"
  ],
  "a": 0,
  "e": "Warthin tumor occurs almost only in the parotid tail of older male smokers, is often bilateral and cystic, with oncocytic epithelium over lymphoid tissue.",
  "w": "Warthin tumor occurs almost only in the parotid tail of older male smokers, is often bilateral and cystic, with oncocytic epithelium over lymphoid tissue."
 },
 {
  "q": "Dysphagia to both solids and liquids from the onset, with regurgitation and a bird-beak lower esophagus, indicates:",
  "o": [
   "Achalasia",
   "Schatzki ring",
   "Esophageal adenocarcinoma",
   "Zenker diverticulum",
   "Eosinophilic esophagitis"
  ],
  "a": 0,
  "e": "Achalasia, from loss of inhibitory myenteric neurons, prevents sphincter relaxation and peristalsis, so solids and liquids both stick; barium shows dilation with bird-beak tapering.",
  "w": "Achalasia, from loss of inhibitory myenteric neurons, prevents sphincter relaxation and peristalsis, so solids and liquids both stick; barium shows dilation with bird-beak tapering."
 },
 {
  "q": "Barrett esophagus is defined by:",
  "o": [
   "Intestinal-type columnar epithelium with goblet cells replacing squamous epithelium",
   "Squamous hyperplasia with elongated papillae",
   "Eosinophil-packed squamous epithelium",
   "Dilated submucosal veins",
   "A mucosal ring at the squamocolumnar junction"
  ],
  "a": 0,
  "e": "Barrett is intestinal metaplasia with goblet cells in the lower esophagus after chronic reflux, progressing via dysplasia to adenocarcinoma.",
  "w": "Barrett is intestinal metaplasia with goblet cells in the lower esophagus after chronic reflux, progressing via dysplasia to adenocarcinoma."
 },
 {
  "q": "Vomiting followed by severe chest pain, subcutaneous emphysema and shock indicates:",
  "o": [
   "Boerhaave esophageal rupture",
   "Mallory-Weiss tear",
   "Esophageal variceal rupture",
   "Diffuse esophageal spasm",
   "Pill esophagitis"
  ],
  "a": 0,
  "e": "Boerhaave is full-thickness rupture with mediastinitis and Mackler triad (vomiting, chest pain, subcutaneous emphysema). Mallory-Weiss is a partial mucosal tear causing hematemesis.",
  "w": "Boerhaave is full-thickness rupture with mediastinitis and Mackler triad (vomiting, chest pain, subcutaneous emphysema). Mallory-Weiss is a partial mucosal tear causing hematemesis."
 },
 {
  "q": "Adenocarcinoma of the esophagus typically arises:",
  "o": [
   "In the lower esophagus from Barrett metaplasia after chronic reflux",
   "In the upper esophagus from tobacco and alcohol",
   "From Plummer-Vinson webs",
   "In a Zenker diverticulum",
   "From achalasia with stasis"
  ],
  "a": 0,
  "e": "Lower-esophageal adenocarcinoma grows from Barrett intestinal metaplasia driven by GERD and obesity; upper/middle squamous carcinoma follows tobacco, alcohol, webs and achalasia.",
  "w": "Lower-esophageal adenocarcinoma grows from Barrett intestinal metaplasia driven by GERD and obesity; upper/middle squamous carcinoma follows tobacco, alcohol, webs and achalasia."
 }
];
const V=[
 {t:"White patch that will not scrape",s:"A 38-year-old man with untreated HIV has corrugated white patches on both sides of his tongue. They cannot be scraped off and are painless. He also had creamy plaques on the palate last month that scraped away leaving a red base.",q:"The tongue lesion is most likely:",o:["Oral hairy leukoplakia from EBV","Oral candidiasis","Erythroplakia with carcinoma in situ","Aphthous ulceration","Betel-related leukoplakia"],a:0,w:["Corrugated, fixed white patches on the lateral tongue in immunosuppression are EBV hairy leukoplakia, a marker of immune failure, not premalignant.","Thrush scrapes off, as his palatal plaques did; hairy leukoplakia does not.","Erythroplakia is a fixed red patch, usually in tobacco/alcohol exposure, needing biopsy.","Aphthous ulcers are painful round ulcers on movable mucosa.","Betel leukoplakia follows areca nut chewing, not this HIV lateral-tongue picture."]},
 {t:"Mealtime gland swelling",s:"A 52-year-old woman reports recurrent painful swelling under the right jaw whenever she eats, settling over an hour. Today the gland is hot and tender with pus expressible from the duct opening in the floor of mouth.",q:"Most likely underlying cause?",o:["Submandibular duct stone with bacterial sialadenitis","Mumps parotitis","Pleomorphic adenoma","Sjögren syndrome","Adenoid cystic carcinoma"],a:0,w:["Mealtime swelling means duct obstruction, classically a submandibular stone; stasis has now caused Staphylococcus aureus sialadenitis with pus at the duct.","Mumps swells the parotid, usually with fever, not mealtime submandibular swelling.","Pleomorphic adenoma is a painless slow parotid lump, not episodic mealtime swelling.","Sjögren causes dry eyes and mouth with parotid swelling, not duct pus.","Adenoid cystic carcinoma is a slow malignant tumor with perineural pain, not this picture."]},
 {t:"Food sticks in a young man with asthma",s:"A 24-year-old man with asthma and eczema presents twice with meat impacted in his esophagus. Endoscopy shows stacked rings, longitudinal furrows and white exudates; biopsies show dense eosinophils in squamous epithelium.",q:"Most likely diagnosis?",o:["Eosinophilic esophagitis","Achalasia","Schatzki ring","Candida esophagitis","Pill esophagitis"],a:0,w:["Atopic young man, food impaction, ringed trachealized esophagus and eosinophil-packed biopsies define eosinophilic esophagitis.","Achalasia causes dysphagia to solids and liquids with a dilated bird-beak esophagus.","A Schatzki ring is a single lower ring causing episodic steakhouse dysphagia, without eosinophils.","Candida plaques occur in immunosuppression with odynophagia.","Pill injury gives a focal ulcer after a lodged tablet, not diffuse rings and eosinophils."]},
 {t:"Vomiting, blood, then collapse",s:"A 67-year-old man with cirrhosis vomits a large volume of fresh blood, passes melena, and becomes hypotensive. He has spider naevi, palmar erythema and splenomegaly. There was no preceding retching against resistance, chest pain or subcutaneous emphysema.",q:"Most likely source of bleeding?",o:["Ruptured esophageal varices from portal hypertension","Mallory-Weiss tear","Boerhaave rupture","Barrett ulcer","Pill esophagitis"],a:0,w:["Large-volume hematemesis with shock and cirrhosis stigmata is variceal rupture from portal hypertension, treated with resuscitation, octreotide, antibiotics and banding.","Mallory-Weiss tears follow forceful retching and usually bleed less catastrophically without liver stigmata.","Boerhaave rupture causes chest pain, mediastinitis and subcutaneous emphysema, not isolated massive hematemesis.","Barrett esophagus predisposes to adenocarcinoma, not sudden massive variceal-type bleeding.","Pill esophagitis causes odynophagia and a focal ulcer, not shock with melena."]}];
ANIM.lesson({slug:"oral-salivary-esophagus",audio:1,les:["p-oral","p-esoph"],title:"10.1 Oral cavity, salivary glands and esophagus",crumb:"Pathology · Gastrointestinal",
 lede:"The front door of the gut — aphthous ulcers on movable mucosa versus herpes on keratinized mucosa, thrush that scrapes off versus EBV hairy leukoplakia and biopsy-demanding erythroplakia, oral squamous carcinoma from tobacco, alcohol and betel versus HPV-driven oropharyngeal cancer; salivary stones, sialadenitis, mumps and Sjögren, then pleomorphic adenoma, Warthin, mucoepidermoid and perineural adenoid cystic carcinoma; and the esophagus: achalasia, spasm and nutcracker, webs, rings and Zenker pouch, GERD, Barrett metaplasia, eosinophilic, infectious and pill esophagitis, Mallory-Weiss tear versus Boerhaave rupture, varices, and squamous versus adenocarcinoma.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Mouth ulcers</td><td>Aphthous: round painful ulcers, yellow-gray base, red halo, on movable non-keratinized mucosa (cheek, lips, ventral tongue), heal and recur. HSV-1: primary gingivostomatitis with fever and vesicles; latent in trigeminal ganglion; recurrence at lip border and keratinized mucosa (hard palate, attached gingiva)</td></tr>
<tr><td>White/red patches</td><td>Thrush (Candida): creamy plaques that scrape off leaving red base; steroids, antibiotics, diabetes, HIV. Hairy leukoplakia: EBV, corrugated fixed white patches on lateral tongue in immunosuppression, not premalignant. Leukoplakia/erythroplakia: fixed unexplained white/red patches, biopsy; erythroplakia often severe dysplasia/carcinoma in situ</td></tr>
<tr><td>Oral cancer</td><td>Oral cavity SCC: tobacco + alcohol, betel quid/areca nut (submucous fibrosis), lateral tongue/floor of mouth, non-healing ulcer; field cancerization, second primaries, cervical nodes. Oropharyngeal SCC: HPV-16, tonsil/tongue base, p16-positive, younger non-smokers, nodal presentation, better prognosis</td></tr>
<tr><td>Salivary non-neoplastic</td><td>Sialolithiasis: submandibular commonest, mealtime swelling, stasis → Staph. aureus sialadenitis with duct pus. Mumps: paramyxovirus parotitis, orchitis, pancreatitis, aseptic meningitis. Sjögren: autoimmune dry eyes/mouth, anti-Ro/La, lip-biopsy lymphocytes, MALT lymphoma risk</td></tr>
<tr><td>Salivary tumors</td><td>Pleomorphic adenoma: commonest, parotid, painless, pseudopods recur if shelled out, rare carcinoma ex-pleomorphic. Warthin: parotid tail, older male smokers, bilateral, cystic oncocytic over lymphoid tissue. Mucoepidermoid: commonest malignant, mucus + squamous. Adenoid cystic: slow, perineural invasion, pain/facial weakness, late lung recurrence</td></tr>
<tr><td>Motility</td><td>Achalasia: inhibitory myenteric neurons lost, LES fails to relax, no peristalsis; solids + liquids stick, regurgitation, dilated bird-beak esophagus, SCC risk; Chagas mimic. Diffuse spasm: corkscrew, pain + intermittent dysphagia. Nutcracker/hypercontractile: excessive squeeze, angina-like pain</td></tr>
<tr><td>Webs, rings, pouch</td><td>Web: thin upper shelf; Plummer-Vinson = web + iron deficiency, glossitis, koilonychia, upper SCC risk. Schatzki ring: lower squamocolumnar junction, hiatal hernia, episodic steakhouse dysphagia. Zenker: false pulsion pouch above upper sphincter (Killian dehiscence), regurgitation, halitosis, aspiration</td></tr>
<tr><td>GERD and Barrett</td><td>GERD: sphincter relaxation/hiatal hernia, heartburn worse lying flat, erosions, stricture, cough, laryngitis, dental erosion; alarm features → endoscopy. Barrett: intestinal metaplasia with goblet cells, salmon-pink tongues; metaplasia → dysplasia → adenocarcinoma; surveillance and ablation of dysplasia</td></tr>
<tr><td>Other esophagitis</td><td>Eosinophilic: atopic young men, food impaction, rings/furrows/exudates, eosinophils on biopsy. Infectious (immunosuppressed): Candida white plaques, HSV punched-out ulcers, CMV large linear ulcers; odynophagia. Pill: doxycycline, KCl, iron, bisphosphonates, NSAIDs lodging and burning</td></tr>
<tr><td>Tear, rupture, varices</td><td>Mallory-Weiss: mucosal tear at junction after vomiting/alcohol, hematemesis, partial thickness. Boerhaave: full-thickness rupture, mediastinitis, subcutaneous emphysema, shock (Mackler triad), surgical emergency. Varices: portal hypertension/cirrhosis, dilated submucosal veins, massive hematemesis; octreotide, antibiotics, banding, beta blockers/TIPS</td></tr>
<tr><td>Esophageal cancer</td><td>Squamous: upper/middle, tobacco + alcohol, hot drinks, betel, achalasia, webs, caustic injury. Adenocarcinoma: lower, GERD/Barrett/obesity. Both: progressive solid dysphagia, weight loss, anemia, early invasion (no serosa)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Location and scraping sort the mouth:</b> movable mucosa = aphthous, keratinized = herpes, scrapes off = thrush, fixed lateral-tongue white in HIV = hairy leukoplakia, fixed red = biopsy.</div>
<div class="pearl"><b>Two exposures, two cancers:</b> tobacco/alcohol/betel drive oral and upper-esophageal squamous carcinoma with field cancerization; HPV-16 drives p16-positive oropharyngeal cancer with better prognosis; reflux/Barrett drives lower-esophageal adenocarcinoma.</div>
<div class="pearl"><b>Depth and pressure kill:</b> Mallory-Weiss tears bleed, Boerhaave ruptures into the mediastinum, and varices bleed from portal pressure — chest pain with subcutaneous air after vomiting is rupture until proven otherwise.</div></div>`,quiz:Q,cases:V});
