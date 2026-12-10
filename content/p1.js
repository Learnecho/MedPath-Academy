/* Pathology Unit 1, lessons 1–2: Cellular adaptations; Cell injury and necrosis */
{
const T=MP.t;
const pin=(x,y,n,lx,ly,lab,anc)=>`<circle class="pin" cx="${x}" cy="${y}" r="8"/><text class="pint" x="${x}" y="${y+3.5}" text-anchor="middle">${n}</text><g class="lbl"><text x="${lx}" y="${ly}" text-anchor="${anc||"start"}">${lab}</text></g>`;
MP.pin=pin;

/* ---------- 1. Cellular adaptations ---------- */
MP.les("p-adapt",{mins:30,
obj:["Define hypertrophy, hyperplasia, atrophy and metaplasia, and give a physiologic and a pathologic example of each.",
"Explain why permanent cells (cardiac and skeletal muscle, neurons) adapt by hypertrophy rather than hyperplasia.",
"Describe the molecular pathways of atrophy: the ubiquitin–proteasome system and autophagy.",
"Recognise Barrett esophagus as intestinal metaplasia and explain why metaplasia can lead to cancer.",
"Distinguish metaplasia from dysplasia and carcinoma in situ."],
found:`<h3>Cells change to survive stress</h3><p>A cell normally lives in a steady state called <b>homeostasis</b>. When its workload, blood supply, hormones or environment change, it adapts. Adaptations are <b>reversible</b>: remove the stress and the tissue returns to normal. If the stress is too strong or lasts too long, adaptation fails and the cell is <b>injured</b>, and finally it <b>dies</b>. Pathology is largely the study of this sequence.</p>
<div class="key"><b>The sequence:</b> normal cell → adaptation → reversible injury → irreversible injury → cell death.</div>
<h3>The four adaptations</h3>
${T(["Adaptation","What changes","Physiologic example","Pathologic example"],[
["Hypertrophy","Cell <b>size</b> ↑ (more proteins and myofilaments)","Bodybuilder's skeletal muscle; uterine muscle in pregnancy","Left ventricle in chronic hypertension or aortic stenosis"],
["Hyperplasia","Cell <b>number</b> ↑","Breast at puberty; liver regrowth after partial hepatectomy","Endometrial hyperplasia from unopposed estrogen; benign prostatic hyperplasia"],
["Atrophy","Cell size and number ↓","Thymus in adults; uterus after menopause","Muscle wasting after denervation; brain atrophy from ischemia"],
["Metaplasia","One mature cell type is <b>replaced</b> by another","Cervical transformation zone at puberty","Barrett esophagus; squamous metaplasia in a smoker's bronchus"]])}
<h3>Hypertrophy vs hyperplasia</h3><p>Whether a tissue grows by hypertrophy or hyperplasia depends on whether its cells can divide.</p>
<ul><li><b>Labile cells</b> divide all the time (skin, gut lining, bone marrow), so they readily become hyperplastic.</li>
<li><b>Stable cells</b> rest but can re-enter the cell cycle when needed (hepatocytes, renal tubular cells).</li>
<li><b>Permanent cells</b> cannot divide (cardiac muscle, skeletal muscle, neurons). Heart and skeletal muscle can only enlarge, by <b>hypertrophy</b>.</li></ul>
<p>Many tissues use both. The pregnant uterus grows by hypertrophy <i>and</i> hyperplasia of smooth muscle.</p>
<h3>Atrophy: shrinking to save energy</h3><p>Causes of atrophy: <b>decreased workload</b> (a limb in a cast), <b>loss of nerve supply</b>, <b>reduced blood flow</b>, <b>poor nutrition</b>, <b>loss of hormonal stimulation</b>, and <b>pressure</b>. The cell breaks down its own components using two systems: the <b>ubiquitin–proteasome pathway</b> (proteins are tagged with ubiquitin and destroyed) and <b>autophagy</b> (organelles are wrapped in vacuoles and digested by lysosomes). Undigested debris remains as brown <b>lipofuscin</b> "wear-and-tear" pigment.</p>
<h3>Metaplasia: a trade-off</h3><p>In metaplasia, stem cells are reprogrammed to make a tougher cell type. In a smoker's bronchus, ciliated columnar cells are replaced by stratified squamous cells. These resist smoke better, but there are no cilia or mucus to clear particles. In <b>Barrett esophagus</b>, acid reflux turns squamous epithelium into <b>intestinal-type columnar epithelium with goblet cells</b>.</p>
<div class="key"><b>Why it matters:</b> metaplasia is reversible, but the same stress that caused it can push cells into <b>dysplasia</b> and then cancer. Barrett esophagus → adenocarcinoma; bronchial squamous metaplasia → squamous cell carcinoma.</div>
<p>Metaplasia can also happen in connective tissue: bone formation in muscle after trauma is called <b>myositis ossificans</b>. <b>Vitamin A deficiency</b> causes squamous metaplasia of the conjunctiva and airways, because vitamin A is needed to keep specialised epithelium differentiated.</p>
<h3>Dysplasia is not an adaptation</h3><p><b>Dysplasia</b> means disordered growth: cells vary in size and shape (pleomorphism), nuclei are large and dark (hyperchromatic), mitoses are increased, and the normal layering is lost. Low-grade dysplasia can regress. When atypical cells fill the <b>whole thickness</b> of the epithelium but the basement membrane is intact, it is <b>carcinoma in situ</b>. Once cells cross the basement membrane, it is <b>invasive carcinoma</b>.</p>`,
usmle:`<div class="hy"><h3>High-yield associations</h3>${T(["Finding","Think"],[
["Concentric LVH, \"fetal\" genes on (ANP, β-myosin heavy chain)","Pressure-overload hypertrophy (HTN, aortic stenosis)"],
["Postmenopausal bleeding + obesity or estrogen therapy","Endometrial hyperplasia → endometrial carcinoma risk"],
["BPH","Hyperplasia driven by DHT; NOT a premalignant lesion"],
["HPV wart (verruca)","Epithelial hyperplasia driven by viral proteins"],
["Smoker's bronchial biopsy, squamous cells","Squamous metaplasia; risk of squamous cell carcinoma"],
["Distal esophagus, columnar cells with goblet cells","Barrett esophagus (intestinal metaplasia) → adenocarcinoma"],
["Night blindness, Bitot spots, keratomalacia","Vitamin A deficiency → squamous metaplasia"],
["Brown granules in old heart, liver","Lipofuscin from autophagy (atrophy, aging)"]])}
<h3>Molecular pearls</h3><ul><li>Hypertrophy signals: mechanical stretch sensors, growth factors (IGF-1, TGF-β) and vasoactive agents (angiotensin II, endothelin) acting through PI3K/AKT and Gq pathways.</li>
<li>Atrophy: the ubiquitin ligases (e.g. atrogin-1 in muscle) mark proteins for the 26S proteasome.</li>
<li>Hyperplasia that persists without control can become neoplasia; hyperplasia that stops when the stimulus stops is an adaptation.</li>
<li>Metaplasia is reprogramming of <b>stem or reserve cells</b>, not transformation of mature cells.</li></ul>
<h3>Classic exam trap</h3><p>"Which adaptation is a risk factor for cancer?" Endometrial hyperplasia, Barrett metaplasia and bronchial metaplasia: yes. BPH and skeletal muscle hypertrophy: no.</p></div>`,
flow:{t:"How a cell adapts to stress",s:[
["Normal cell","A cell in balance with its environment. Here: a cardiac myocyte and a ciliated columnar airway cell."],
["Hypertrophy","Workload rises (for example, high blood pressure). The myocyte cannot divide, so it builds more sarcomeres and grows larger."],
["Hyperplasia","In tissues that can divide, a hormone or growth factor drives more cells. Each new cell is normal-sized."],
["Atrophy","Demand, blood supply or nerve input falls. Proteins are destroyed by proteasomes and organelles by autophagy, and the cell shrinks."],
["Metaplasia","Chronic irritation (smoke) reprograms airway stem cells: ciliated columnar cells are replaced by tough squamous cells."],
["If the stress persists","Metaplastic cells can become dysplastic: disordered, atypical cells that may progress to cancer."]],
scene:{svg:`<svg viewBox="0 0 360 230" role="img" aria-label="Animated drawing of hypertrophy, hyperplasia, atrophy and metaplasia">
<text x="180" y="18" text-anchor="middle" class="b" data-tx="1:Hypertrophy: bigger cell;2:Hyperplasia: more cells;3:Atrophy: smaller cell;4:Metaplasia: new cell type;5:Dysplasia: disordered cells">Normal cells</text>
<g data-show="0-3">
<g data-tf="1:scale(1.45);2:none;3:scale(.6)"><rect x="140" y="70" width="80" height="90" rx="14" class="fR"/><ellipse cx="180" cy="115" rx="12" ry="9" class="fP"/>
<path d="M150 90h60M150 100h60M150 130h60M150 140h60" class="ln" data-op="1:1;2:.6"/></g>
<g data-show="2"><rect x="44" y="70" width="80" height="90" rx="14" class="fR"/><ellipse cx="84" cy="115" rx="12" ry="9" class="fP"/><rect x="236" y="70" width="80" height="90" rx="14" class="fR"/><ellipse cx="276" cy="115" rx="12" ry="9" class="fP"/></g>
<g data-show="3"><circle cx="230" cy="100" r="9" class="fY"/><circle cx="246" cy="120" r="6" class="fY"/><text x="262" y="104" class="s">autophagic</text><text x="262" y="116" class="s">vacuoles</text><text x="262" y="134" class="s">→ lipofuscin</text></g>
<text x="180" y="205" text-anchor="middle" class="s" data-tx="1:more myofilaments · permanent cell;2:labile or stable cells divide;3:ubiquitin–proteasome + autophagy">cardiac myocyte</text></g>
<g data-show="4-">
<g data-op="4:1;5:.35"><g>${[0,1,2,3,4].map(i=>`<rect x="${40+i*40}" y="70" width="34" height="80" rx="6" class="fB"/><ellipse cx="${57+i*40}" cy="128" rx="7" ry="9" class="fP"/><path d="M${44+i*40} 70l-2-10M${52+i*40} 70v-10M${60+i*40} 70v-10M${68+i*40} 70l2-10" class="ln"/>`).join("")}</g></g>
<text x="120" y="172" text-anchor="middle" class="s">ciliated columnar</text>
<g data-tf="4:translate(0,0)"><g data-op="4:1;5:1">${[0,1,2].map(r=>[0,1,2].map(c=>`<rect x="${248+c*24}" y="${76+r*24}" width="22" height="${r===0?14:20}" rx="${r===0?2:5}" class="${r===0?"fY":"fK"}"/>`).join("")).join("")}</g></g>
<text x="284" y="172" text-anchor="middle" class="s">stratified squamous</text>
<path d="M232 110h10" class="ar"/>
<g data-show="5">${[[254,82,16,10],[278,90,10,14],[300,80,14,9],[258,108,9,15],[284,112,18,12],[306,106,8,8]].map(([x,y,w,h])=>`<rect x="${x}" y="${y}" width="${w+8}" height="${h+8}" rx="5" class="fK"/><ellipse cx="${x+(w+8)/2}" cy="${y+(h+8)/2}" rx="${w/2.4}" ry="${h/2.4}" class="dP"/>`).join("")}<text x="284" y="190" text-anchor="middle" class="s tR">pleomorphic · dark nuclei</text></g>
</g></svg>`}},
lab:{t:"Barrett esophagus: biopsy at the gastro-esophageal junction",intro:"A 55-year-old man with 10 years of heartburn has an endoscopic biopsy 2 cm above the gastro-esophageal junction. Identify the numbered structures.",
svg:`<svg viewBox="0 0 360 240" role="img" aria-label="Drawing of esophageal biopsy showing squamous epithelium next to columnar epithelium with goblet cells">
<rect width="360" height="240" fill="#f7e3ec"/>
<path d="M0 150 Q90 140 150 150 L150 240 L0 240Z" fill="#f2c4d6"/>
${Array.from({length:6},(_,r)=>Array.from({length:7},(_,c)=>`<path d="M${8+c*20+(r%2)*8} ${40+r*18} q9 -${r<2?3:7} 18 0 q-9 ${r<2?3:7} -18 0" fill="${r<2?"#f4b6cb":"#e9a0bb"}" stroke="#c27795" stroke-width=".8"/><ellipse cx="${17+c*20+(r%2)*8}" cy="${40+r*18}" rx="${r<2?4:3}" ry="${r<2?1.6:2.6}" fill="#4b2a6b"/>`).join("")).join("")}
<path d="M150 30 L150 150" stroke="#c27795" stroke-dasharray="3 3"/>
${Array.from({length:9},(_,i)=>{const x=162+i*21,g=i%3===1;return `<path d="M${x} 150 L${x} 52 Q${x+9} 42 ${x+18} 52 L${x+18} 150Z" fill="${g?"#f7eef3":"#f0a9c3"}" stroke="#b9708f" stroke-width=".8"/>${g?`<ellipse cx="${x+9}" cy="84" rx="7.5" ry="22" fill="#fdfafc" stroke="#c9a3b6"/><ellipse cx="${x+9}" cy="136" rx="3" ry="5" fill="#4b2a6b"/>`:`<ellipse cx="${x+9}" cy="134" rx="3.2" ry="6" fill="#4b2a6b"/>`}`}).join("")}
${Array.from({length:22},(_,i)=>`<circle cx="${(i*47)%340+12}" cy="${172+(i*29)%58}" r="2.6" fill="#5b3a80"/>`).join("")}
${pin(30,22,1,44,26,"squamous epithelium")}${pin(300,44,2,352,26,"columnar cells","end")}${pin(204,88,3,228,96,"goblet cell")}${pin(110,200,4,124,204,"lamina propria")}
</svg>`,
cap:"Schematic drawing in H&amp;E colours. Left: normal esophageal squamous epithelium. Right: columnar epithelium with goblet cells.",
marks:[["1","Stratified squamous epithelium","The normal lining of the esophagus."],["2","Columnar epithelial cells","Not normally found in the esophagus."],["3","Goblet cell","Pale mucin-filled cell. Its presence defines intestinal metaplasia."],["4","Lamina propria","Connective tissue with scattered inflammatory cells."]],
qs:[{q:"Which cell, if present, confirms the diagnosis of Barrett esophagus?",o:["Goblet cell (structure 3)","Basal squamous cell","Parietal cell","Lymphocyte in the lamina propria","Keratinocyte"],a:0,e:"Barrett esophagus is defined by intestinal metaplasia: columnar epithelium containing goblet cells in the distal esophagus."},
{q:"What kind of adaptation does this biopsy show?",o:["Metaplasia","Hyperplasia","Hypertrophy","Atrophy","Dysplasia"],a:0,e:"One mature epithelium (squamous) has been replaced by another (intestinal columnar). Dysplasia would show atypical nuclei and disordered architecture, not seen here."},
{q:"Without treatment, this patient is at increased risk of which tumor?",o:["Esophageal adenocarcinoma","Esophageal squamous cell carcinoma","Gastric MALT lymphoma","Leiomyoma","Small cell carcinoma"],a:0,e:"Barrett epithelium is glandular, so its malignant transformation produces adenocarcinoma of the distal esophagus."}]},
rounds:{t:"Cardiology clinic: \"I get breathless on the stairs\"",intro:"You are the third-year student on the cardiology service. Work through the case with your attending.",
steps:[{h:"Presentation",html:"<p>A 62-year-old man has had high blood pressure for 15 years but stopped his medicines 5 years ago. He now gets short of breath climbing one flight of stairs. BP is 178/104 mm Hg. The apex beat is forceful and sustained. There is an S4 gallop.</p>"},
{h:"Investigations",html:"<p>ECG: tall QRS voltages with a strain pattern in V5–V6. Echocardiogram: left-ventricular wall thickness 16 mm (normal ≤ 11), small cavity, ejection fraction 60%, impaired relaxation.</p>",
ask:{q:"What is happening to the left-ventricular myocytes?",o:["Hypertrophy: each myocyte is larger with more sarcomeres","Hyperplasia: myocytes are dividing to make more cells","Metaplasia: myocytes are becoming fibroblasts","Atrophy from chronic ischemia","Dysplasia"],a:0,e:"Pressure overload adds sarcomeres in parallel, thickening each myocyte (concentric hypertrophy). Adult cardiac myocytes are permanent cells, so hyperplasia does not occur."}},
{h:"Attending's question",html:"<p>\"Why doesn't the heart simply make more muscle cells, like the endometrium does each month?\"</p>",
ask:{q:"What is the best answer?",o:["Cardiac myocytes are permanent cells that have left the cell cycle","Cardiac myocytes lack growth-factor receptors","Hyperplasia requires estrogen","Myocytes divide only during sleep","The pericardium physically prevents cell division"],a:0,e:"Permanent cells (cardiac muscle, skeletal muscle, neurons) cannot re-enter the cell cycle in a useful way, so they adapt only by hypertrophy."}},
{h:"Follow-up",html:"<p>Molecular studies of hypertrophied myocardium show re-expression of fetal genes such as atrial natriuretic peptide and β-myosin heavy chain. Over years, the thickened wall outgrows its blood supply.</p>",
ask:{q:"If his blood pressure stays uncontrolled, what is the most likely long-term outcome?",o:["Myocyte injury, fibrosis and heart failure","Complete regression of the hypertrophy","Transformation into a cardiac sarcoma","Myocyte hyperplasia restoring normal function","Squamous metaplasia of the endocardium"],a:0,e:"Adaptation has limits. Persistent overload leads to ischemic injury of hypertrophied myocytes, interstitial fibrosis and eventually heart failure. Treating BP can make hypertrophy regress."}}],
pearl:"Adaptations are reversible only while the stress can be removed. Controlling blood pressure is the treatment for hypertrophy, and you should look for the earliest sign of adaptation failing: diastolic dysfunction, then systolic failure."},
quiz:[
{q:"An increase in the size of cells with no increase in their number is called:",o:["Hypertrophy","Hyperplasia","Metaplasia","Dysplasia","Anaplasia"],a:0,e:"Hypertrophy = bigger cells. Hyperplasia = more cells."},
{q:"Which tissue can enlarge only by hypertrophy?",o:["Cardiac muscle","Endometrium","Liver","Epidermis","Bone marrow"],a:0,e:"Cardiac myocytes are permanent cells. The other tissues contain labile or stable cells that can divide."},
{q:"Regrowth of the liver after a living donor gives part of it away is an example of:",o:["Compensatory hyperplasia","Hypertrophy alone","Metaplasia","Neoplasia","Atrophy"],a:0,e:"Hepatocytes are stable cells that re-enter the cell cycle, and growth factors drive compensatory hyperplasia."},
{q:"Which hyperplasia carries an increased risk of cancer?",o:["Endometrial hyperplasia","Benign prostatic hyperplasia","Breast hyperplasia at puberty","Compensatory liver hyperplasia","Erythroid hyperplasia at high altitude"],a:0,e:"Endometrial hyperplasia driven by unopposed estrogen can progress to endometrioid carcinoma. BPH is not premalignant."},
{q:"A patient's leg has been in a cast for 8 weeks. The calf muscle is smaller. Which pathway mainly breaks down the muscle proteins?",o:["Ubiquitin–proteasome pathway","Caspase-mediated apoptosis","Complement activation","Fat necrosis","Liquefactive necrosis"],a:0,e:"Disuse atrophy increases ubiquitin ligases that tag proteins for degradation by the proteasome, along with autophagy."},
{q:"Brown granular pigment seen in the heart and liver of elderly people is:",o:["Lipofuscin","Hemosiderin","Melanin","Bilirubin","Anthracotic pigment"],a:0,e:"Lipofuscin is an undigested residue of autophagy and lipid peroxidation: the \"wear-and-tear\" pigment of atrophy and aging."},
{q:"In a smoker, ciliated columnar epithelium of the bronchus is replaced by stratified squamous epithelium. The main cost of this change is:",o:["Loss of mucociliary clearance","Loss of the basement membrane","Increased gas exchange","Hyperplasia of type II pneumocytes","Fibrosis of the bronchial wall"],a:0,e:"Squamous cells resist injury but have no cilia or goblet cells, so the airway cannot clear mucus and particles."},
{q:"Vitamin A deficiency causes which change in the conjunctiva and airways?",o:["Squamous metaplasia","Columnar metaplasia","Osseous metaplasia","Atrophy","Hypertrophy"],a:0,e:"Retinoic acid is needed for specialised epithelial differentiation. Without it, epithelium becomes keratinising squamous (xerophthalmia)."},
{q:"Metaplasia results from reprogramming of which cells?",o:["Stem or reserve cells","Mature terminally differentiated cells","Fibroblasts only","Macrophages","Endothelial cells"],a:0,e:"Metaplasia is not a mature cell changing type. Signals reprogram stem cells to differentiate along a new pathway."},
{q:"Atypical cells occupy the full thickness of the cervical epithelium, but the basement membrane is intact. This is:",o:["Carcinoma in situ","Invasive carcinoma","Squamous metaplasia","Hyperplasia","Atrophy"],a:0,e:"Full-thickness dysplasia without invasion through the basement membrane is carcinoma in situ. It cannot metastasise until it invades."}],
cases:[
{stem:`A 54-year-old woman comes to the physician because of vaginal bleeding for 2 weeks. Her last menstrual period was 3 years ago. She has a BMI of 38 kg/m² and type 2 diabetes. She has never been pregnant. She takes no hormone therapy. Pelvic ultrasound shows an endometrial thickness of 14 mm. An endometrial biopsy shows crowded endometrial glands with a high gland-to-stroma ratio, without nuclear atypia.`,
q:"Which mechanism best explains the biopsy findings?",
o:["Estrogen from peripheral aromatization in adipose tissue stimulating endometrial cell proliferation","Progesterone excess causing secretory changes","Squamous metaplasia due to chronic irritation","Atrophy due to estrogen deficiency","Hypertrophy of endometrial stromal cells without proliferation"],a:0,
why:["Correct. Adipose tissue converts androgens to estrone via aromatase. Unopposed estrogen drives hyperplasia of endometrial glands.","Progesterone opposes estrogen and protects against hyperplasia.","Squamous metaplasia can occur in endometrium, but crowded glands indicate hyperplasia.","Atrophy causes a thin endometrium (usually < 4 mm), not a 14-mm one.","The defining feature is more glands: an increase in cell number, i.e. hyperplasia."],
take:"Endometrial hyperplasia is caused by unopposed estrogen (obesity, anovulation, estrogen-only therapy) and is a precursor of endometrial carcinoma, especially when atypia is present."},
{stem:`A 47-year-old man undergoes upper endoscopy because of 8 years of heartburn that partially responds to antacids. Endoscopy shows salmon-pink mucosa extending 4 cm above the gastro-esophageal junction. Biopsy shows columnar epithelium with goblet cells; nuclei are small and basally located.`,
q:"Which of the following is the most accurate description of this change?",
o:["Intestinal metaplasia that is reversible but predisposes to adenocarcinoma","Low-grade dysplasia that has already invaded the lamina propria","Hyperplasia of normal esophageal squamous cells","Squamous metaplasia that predisposes to squamous cell carcinoma","Normal gastric cardia mucosa"],a:0,
why:["Correct. Barrett esophagus is intestinal metaplasia caused by acid and bile reflux. It increases the risk of adenocarcinoma.","Bland basal nuclei mean there is no dysplasia, and dysplasia does not by definition invade.","The squamous lining has been replaced, not multiplied.","This is columnar (glandular) metaplasia, not squamous.","Gastric cardia has no goblet cells. Goblet cells define intestinal metaplasia."],
take:"Barrett esophagus = columnar epithelium with goblet cells in the distal esophagus. It needs surveillance endoscopy for dysplasia because it can progress to adenocarcinoma."},
{stem:`A 35-year-old man sustains a complete spinal cord transection at T10 in a motorcycle crash. Fourteen months later, his lower-limb muscles are markedly reduced in bulk. A muscle biopsy shows small, angulated fibres. Electron microscopy shows numerous autophagic vacuoles and membrane-bound granules of brown pigment.`,
q:"The brown pigment represents which of the following?",
o:["Lipofuscin derived from undigested lipid-peroxidation products","Hemosiderin from old hemorrhage","Melanin made by satellite cells","Bilirubin deposited from the blood","Calcium phosphate (dystrophic calcification)"],a:0,
why:["Correct. In atrophy, autophagy delivers organelles to lysosomes. Material that cannot be digested remains as lipofuscin.","Hemosiderin is golden-brown and comes from hemoglobin breakdown after bleeding; there is no hemorrhage here.","Satellite cells are muscle stem cells and do not make melanin.","Bilirubin causes jaundice and is not stored in muscle fibres.","Calcium deposits stain basophilic (purple), not brown, and appear in necrotic tissue."],
take:"Denervation causes muscle atrophy through the ubiquitin–proteasome system and autophagy. Lipofuscin is the marker of past autophagy."}]});

/* ---------- 2. Cell injury and necrosis ---------- */
MP.les("p-injury",{mins:35,
obj:["List the main causes of cell injury, with hypoxia as the most common.",
"Describe the biochemical sequence of hypoxic injury: ATP depletion, pump failure, swelling and loss of calcium homeostasis.",
"Distinguish the morphologic features of reversible and irreversible injury.",
"Recognise the six patterns of necrosis and the organs and diseases that produce each.",
"Use serum markers (troponin, CK-MB, ALT/AST) as evidence of irreversible cell injury."],
found:`<h3>What injures cells</h3><p>The causes are summarised by the word <b>"HIPPIE GaNG"</b>: <b>H</b>ypoxia, <b>I</b>nfections, <b>P</b>hysical agents (heat, trauma, radiation), <b>P</b>harmaceuticals and toxins, <b>I</b>mmunologic reactions, <b>E</b>ndocrine/nutritional imbalance, <b>Ge</b>netic defects and a<b>G</b>ing. The most common is <b>hypoxia</b>: not enough oxygen. Ischemia (loss of blood flow) is worse than pure hypoxia because it also stops delivery of glucose and removal of waste.</p>
<h3>The sequence of hypoxic injury</h3><ol><li><b>No oxygen → no oxidative phosphorylation → ATP falls.</b></li>
<li><b>The Na⁺/K⁺-ATPase fails.</b> Na⁺ and water enter the cell, so the cell and its organelles swell.</li>
<li><b>Anaerobic glycolysis</b> takes over, lactic acid builds up and pH falls. Nuclear chromatin clumps.</li>
<li><b>Ribosomes detach</b> from rough ER, so protein synthesis drops.</li>
<li><b>Ca²⁺ pumps fail</b> and Ca²⁺ floods the cytosol. Calcium activates destructive enzymes: phospholipases, proteases, endonucleases and ATPases. It also opens the mitochondrial permeability transition pore.</li></ol>
<div class="key"><b>Point of no return:</b> two events mark irreversible injury: <b>severe mitochondrial damage</b> (no recovery of ATP) and <b>loss of membrane integrity</b> (plasma and lysosomal membranes).</div>
<h3>Reversible vs irreversible injury under the microscope</h3>
${T(["Reversible","Irreversible (necrosis)"],[["Cellular swelling (hydropic change)","Plasma membrane rupture: enzymes leak into blood"],["Membrane blebs, loss of microvilli","Mitochondrial vacuoles and amorphous densities (Ca²⁺)"],["Fatty change (in liver, heart)","Lysosomal rupture, autodigestion"],["Ribosome detachment, clumped chromatin","Nuclear changes: pyknosis → karyorrhexis → karyolysis"],["Myelin figures (whorled phospholipid)","Intense eosinophilia of the cytoplasm"]])}
<p><b>Nuclear death</b> runs in a fixed order: <b>pyknosis</b> (the nucleus shrinks and darkens), <b>karyorrhexis</b> (it fragments), then <b>karyolysis</b> (it fades away).</p>
<h3>Six patterns of necrosis</h3>
${T(["Pattern","What you see","Typical setting"],[
["Coagulative","Tissue architecture preserved; \"ghost\" cells with no nuclei; firm","Ischemia of any solid organ except brain (heart, kidney, spleen)"],
["Liquefactive","Tissue digested into liquid","Brain infarct; abscess (bacterial or fungal pus)"],
["Caseous","Cheese-like, crumbly; granuloma with amorphous centre","Tuberculosis, systemic fungi (histoplasmosis)"],
["Fat","Chalky white spots (calcium soaps)","Acute pancreatitis; trauma to breast"],
["Fibrinoid","Bright pink fibrin-like deposits in vessel walls","Vasculitis, malignant hypertension, preeclampsia"],
["Gangrenous","Coagulative necrosis of a limb (dry); with infection (wet)","Diabetic foot, peripheral arterial disease"]])}
<p>Why the brain liquefies: it is rich in lipid and lysosomal enzymes and has little supporting connective tissue, so dead neurons are digested rather than preserved.</p>`,
usmle:`<div class="hy"><h3>Lab evidence of necrosis</h3>${T(["Organ","Leaked marker"],[["Heart","Troponin I/T (most specific), CK-MB"],["Liver","ALT (more liver-specific), AST"],["Skeletal muscle","CK (CK-MM), myoglobin → pigment nephropathy"],["Pancreas","Lipase, amylase"]])}
<h3>Ischemia–reperfusion injury</h3><p>Restoring blood flow to injured but living tissue can worsen damage: oxygen creates <b>reactive oxygen species</b>, Ca²⁺ floods in, neutrophils arrive, and complement is activated. Classic: rising troponin after successful PCI or thrombolysis.</p>
<h3>Associations</h3><ul><li>Coagulative necrosis: denaturation of structural proteins <i>and</i> enzymes (so the cell isn't digested quickly). Ischemic infarct in every solid organ except brain.</li>
<li>Fat necrosis: lipase releases fatty acids that combine with calcium (<b>saponification</b>) → hypocalcemia in severe pancreatitis.</li>
<li>Fibrinoid necrosis: immune complexes + fibrin in arteries (polyarteritis nodosa, malignant HTN).</li>
<li>Caseous necrosis: tuberculosis — Langhans giant cells around a caseous centre.</li>
<li>Most sensitive organelle to ischemia: mitochondria. Most sensitive cells: neurons (3–5 min), then myocytes (20–40 min); fibroblasts survive hours.</li>
<li>Most vulnerable brain regions: hippocampal CA1, Purkinje cells of the cerebellum, neocortex layers 3, 5, 6 (laminar necrosis), and watershed zones.</li></ul></div>`,
flow:{t:"From hypoxia to necrosis",s:[
["Oxygen falls","Mitochondria stop making ATP by oxidative phosphorylation."],
["Pumps fail","Without ATP, the Na⁺/K⁺ pump stops. Na⁺ and water flood in, and the cell swells. Still reversible."],
["Glycolysis and acidosis","Cells switch to anaerobic glycolysis. Lactic acid lowers pH and chromatin clumps."],
["Calcium floods in","Ca²⁺ activates phospholipases, proteases and endonucleases, and damages mitochondria."],
["Point of no return","Mitochondria fail permanently and membranes rupture. The cell is now dead."],
["Enzymes leak out","Contents such as troponin and ALT leak into the blood and inflammation begins."]],
scene:{svg:`<svg viewBox="0 0 360 230" role="img" aria-label="Animated cell swelling and rupturing during hypoxic injury">
<text x="180" y="18" text-anchor="middle" class="b" data-tx="1:Na⁺/K⁺ pump fails → swelling;2:Lactic acid ↓ pH;3:Ca²⁺ activates enzymes;4:Irreversible: membranes rupture;5:Troponin / ALT leak into blood">O₂ falls → ATP falls</text>
<text x="300" y="44" class="b" data-tx="1:ATP 40%;2:ATP 25%;3:ATP 10%;4:ATP 0;5:ATP 0">ATP 70%</text>
<rect x="296" y="52" width="40" height="8" rx="3" class="fN"/><rect x="296" y="52" width="40" height="8" rx="3" class="fG ol" data-tf="0:scaleX(.7);1:scaleX(.4);2:scaleX(.25);3:scaleX(.1);4:scaleX(.001)"/>
<g data-tf="1:scale(1.15);2:scale(1.2);3:scale(1.24);4:scale(1.24)"><ellipse cx="160" cy="125" rx="95" ry="68" class="fK" data-op="4:.5"/></g>
<ellipse cx="150" cy="125" rx="22" ry="17" class="fP" data-tf="2:scale(.8);3:scale(.6);4:scale(.35)" data-fill="2:#5b21b6"/>
<g data-tf="1:scale(1.3);3:scale(1.5)"><ellipse cx="210" cy="100" rx="16" ry="9" class="fO"/></g><g data-tf="1:scale(1.3);3:scale(1.5)"><ellipse cx="205" cy="160" rx="16" ry="9" class="fO"/></g>
<g data-show="1-"><g data-move="34,0" data-on="1-3" data-t="1.6s"><text x="40" y="96" class="tB b">Na⁺</text><text x="40" y="120" class="tB b">H₂O</text><text x="40" y="144" class="tB b">Na⁺</text></g></g>
<g data-show="2-"><text x="118" y="182" class="s">lactate ↑ · pH ↓</text></g>
<g data-show="3-"><g data-move="30,10" data-on="3-4" data-t="1.4s"><text x="80" y="66" class="tR b">Ca²⁺</text><text x="96" y="60" class="tR b">Ca²⁺</text></g><text x="232" y="132" class="s tR">phospholipase · protease</text></g>
<g data-show="4-"><path d="M250 90 l12 -6 M254 108 l16 0 M250 148 l14 8" class="hl"/></g>
<g data-show="5"><g data-move="70,0" data-on="5" data-t="1.6s"><text x="262" y="110" class="tR b">troponin</text><text x="262" y="130" class="tR b">ALT</text></g><text x="300" y="200" text-anchor="middle" class="s">blood</text></g>
</svg>`}},
lab:{t:"Myocardial infarction, day 2: coagulative necrosis",intro:"Heart tissue from a man who died 48 hours after chest pain began. Compare the viable myocardium (left) with the infarct (right).",
svg:`<svg viewBox="0 0 360 240" role="img" aria-label="Drawing of viable myocardium next to coagulative necrosis with ghost cells and neutrophils">
<rect width="360" height="240" fill="#f7e3ec"/>
${Array.from({length:9},(_,r)=>`<path d="M0 ${18+r*25} C40 ${12+r*25} 100 ${26+r*25} 165 ${18+r*25} L165 ${36+r*25} C100 ${44+r*25} 40 ${30+r*25} 0 ${36+r*25}Z" fill="#ee9bb7" stroke="#c46f90" stroke-width=".6"/>${[30,95,140].map(x=>`<ellipse cx="${x+(r%2)*12}" cy="${27+r*25}" rx="6" ry="2.3" fill="#4b2a6b"/>`).join("")}${[18,60,118].map(x=>`<path d="M${x} ${22+r*25}v10" stroke="#c46f90" stroke-width=".6"/>`).join("")}`).join("")}
${Array.from({length:9},(_,r)=>`<path d="M180 ${18+r*25} C220 ${12+r*25} 290 ${26+r*25} 360 ${18+r*25} L360 ${36+r*25} C290 ${44+r*25} 220 ${30+r*25} 180 ${36+r*25}Z" fill="#f56f9c" stroke="#d14f7f" stroke-width=".6"/>`).join("")}
${Array.from({length:26},(_,i)=>{const x=170+(i*37)%60,y=12+(i*53)%220;return `<g transform="translate(${x} ${y})"><circle r="4.6" fill="#f3b9cc" stroke="#b9708f" stroke-width=".5"/><circle cx="-1.6" cy="-1" r="1.4" fill="#4b2a6b"/><circle cx="1.4" cy="-1.2" r="1.3" fill="#4b2a6b"/><circle cx="0" cy="1.6" r="1.3" fill="#4b2a6b"/></g>`}).join("")}
<line x1="172" y1="0" x2="172" y2="240" stroke="#a05a7a" stroke-dasharray="3 4" opacity=".6"/>
${pin(70,28,1,84,14,"viable myocyte with nucleus")}${pin(290,95,2,282,80,"ghost cells: no nuclei","end")}${pin(196,150,3,212,150,"neutrophils at the border")}${pin(320,180,4,312,200,"hypereosinophilic cytoplasm","end")}
</svg>`,
cap:"Schematic drawing in H&amp;E colours. Left: viable myocardium. Right: infarct with preserved fibre outlines but no nuclei.",
marks:[["1","Viable myocyte","Pink cytoplasm with a central oval nucleus."],["2","Ghost cell outlines","Architecture is preserved, but nuclei have disappeared (karyolysis). This is coagulative necrosis."],["3","Neutrophils","Arrive at the edge of the infarct from about 12–24 h and peak at 1–3 days."],["4","Intensely eosinophilic cytoplasm","Denatured proteins bind more eosin."]],
qs:[{q:"Which pattern of necrosis is shown on the right?",o:["Coagulative necrosis","Liquefactive necrosis","Caseous necrosis","Fat necrosis","Fibrinoid necrosis"],a:0,e:"Cell outlines and tissue architecture are preserved but nuclei are gone: the classic picture of ischemic coagulative necrosis."},
{q:"Why is the architecture preserved for several days?",o:["Ischemia denatures the cell's own enzymes as well as its structural proteins","Collagen replaces the myocytes immediately","Macrophages cannot enter dead tissue","Calcium stabilises the cell membranes","Neutrophils do not release enzymes"],a:0,e:"Acidosis denatures proteolytic enzymes along with structural proteins, so the dead cells are not digested quickly."},
{q:"How old is this infarct most likely to be, given the neutrophils?",o:["1–3 days","Less than 4 hours","3–7 days, with macrophages dominant","2–4 weeks, with granulation tissue","More than 2 months, with a dense scar"],a:0,e:"Neutrophil infiltration peaks at 1–3 days. Macrophages dominate at 3–7 days, granulation tissue at 1–2 weeks, and scar at around 2 months."}]},
rounds:{t:"Emergency department: chest pain and a rising troponin",intro:"You're with the emergency medicine resident at 3 a.m.",
steps:[{h:"Presentation",html:"<p>A 58-year-old man with diabetes and a 40-pack-year smoking history has had crushing central chest pain for 90 minutes. He is sweaty and pale. ECG shows ST elevation in leads II, III and aVF.</p>"},
{h:"Pathophysiology check",html:"<p>The right coronary artery is occluded. The resident asks what is happening inside the inferior-wall myocytes right now.</p>",
ask:{q:"What is the first biochemical change in the myocytes after the artery closes?",o:["Loss of oxidative phosphorylation and falling ATP","Activation of caspase-9","Rupture of the plasma membrane","Neutrophil infiltration","Collagen deposition"],a:0,e:"Hypoxia stops oxidative phosphorylation within seconds. ATP falls, and everything else follows: pump failure, swelling, acidosis and Ca²⁺ influx."}},
{h:"Timing",html:"<p>He arrives at the cath lab at 120 minutes. The interventional cardiologist opens the artery with a stent. Within an hour his troponin rises sharply, more than before the procedure.</p>",
ask:{q:"Which process best explains the extra injury after flow returned?",o:["Reperfusion injury from reactive oxygen species and calcium overload","Liquefactive necrosis of the myocardium","Apoptosis caused by lack of growth factors","Fat necrosis from catecholamines","Metaplasia of cardiac myocytes"],a:0,e:"Reperfusion delivers oxygen that forms free radicals in damaged mitochondria, plus a rush of Ca²⁺ and inflammatory cells. Some cells that were reversibly injured die."}},
{h:"Pathologist's view",html:"<p>Three days later the patient dies of a ventricular arrhythmia. At autopsy the inferior wall is pale-yellow and soft at its edges.</p>",
ask:{q:"Which cells will the pathologist see filling the edge of the infarct at this time?",o:["Neutrophils","Granulation tissue with new capillaries","Dense collagen scar","Multinucleated giant cells","Plasma cells"],a:0,e:"Days 1–3: coagulative necrosis with a dense band of neutrophils. Macrophages take over from day 3–7."}}],
pearl:"Time is muscle. Myocytes survive 20–40 minutes of complete ischemia, so restoring flow early saves reversibly injured cells, even though reperfusion itself adds some injury."},
quiz:[
{q:"The most common cause of cell injury is:",o:["Hypoxia","Viral infection","Radiation","Genetic defects","Autoimmunity"],a:0,e:"Hypoxia, usually from ischemia, is the most frequent cause of cell injury in clinical medicine."},
{q:"The earliest change in reversible hypoxic injury seen with a light microscope is:",o:["Cellular swelling","Karyolysis","Plasma membrane rupture","Mitochondrial amorphous densities","Lysosomal rupture"],a:0,e:"Failure of the Na⁺/K⁺ pump lets Na⁺ and water in. Swelling (hydropic change) is the first visible change."},
{q:"Which finding indicates irreversible injury?",o:["Large amorphous densities in mitochondria","Ribosome detachment from the RER","Membrane blebbing","Fatty change","Chromatin clumping"],a:0,e:"Calcium-rich amorphous densities in mitochondria signal mitochondrial death. The others are reversible."},
{q:"The correct order of nuclear changes in necrosis is:",o:["Pyknosis → karyorrhexis → karyolysis","Karyolysis → pyknosis → karyorrhexis","Karyorrhexis → karyolysis → pyknosis","Pyknosis → karyolysis → karyorrhexis","Karyolysis → karyorrhexis → pyknosis"],a:0,e:"The nucleus shrinks and darkens (pyknosis), fragments (karyorrhexis), then fades (karyolysis)."},
{q:"Ischemic infarction of the brain produces which necrosis?",o:["Liquefactive","Coagulative","Caseous","Fat","Fibrinoid"],a:0,e:"The brain is the exception: infarcts liquefy because of high lipid and lysosomal enzyme content and little stroma."},
{q:"Chalky white deposits around the pancreas in acute pancreatitis are due to:",o:["Fat necrosis with calcium soap formation","Caseous necrosis","Dystrophic calcification of fibrin","Gout crystals","Metastatic calcification"],a:0,e:"Lipase releases fatty acids that bind calcium (saponification), producing chalky white spots."},
{q:"A granuloma with a cheesy, amorphous centre suggests infection with:",o:["Mycobacterium tuberculosis","Staphylococcus aureus","Streptococcus pyogenes","Clostridium perfringens","Influenza virus"],a:0,e:"Caseous necrosis is the hallmark of tuberculosis (and some fungi such as Histoplasma)."},
{q:"Bright pink deposits in the wall of small arteries in malignant hypertension are:",o:["Fibrinoid necrosis","Hyaline arteriolosclerosis","Amyloid","Caseous necrosis","Coagulative necrosis"],a:0,e:"Fibrinoid necrosis is immune-complex or fibrin deposition in vessel walls, seen in malignant hypertension and vasculitis."},
{q:"Which serum marker is most specific for myocardial necrosis?",o:["Cardiac troponin I","CK-MM","AST","LDH","Myoglobin"],a:0,e:"Troponins I and T are cardiac-specific and stay raised for 7–10 days."},
{q:"Which intracellular ion directly activates phospholipases, proteases and endonucleases in injured cells?",o:["Calcium","Sodium","Potassium","Chloride","Magnesium"],a:0,e:"Raised cytosolic Ca²⁺ activates a battery of degradative enzymes and damages mitochondria."}],
cases:[
{stem:`A 72-year-old woman with atrial fibrillation is brought to the emergency department 3 hours after sudden weakness of her right arm and leg and difficulty speaking. She does not take anticoagulants. Despite treatment she dies 10 days later of aspiration pneumonia. At autopsy, the left frontoparietal cortex contains a soft area with a cavity filled with cloudy fluid. Microscopy shows many foamy macrophages.`,
q:"Which feature of the brain best explains this pattern of necrosis?",
o:["High content of lipids and lysosomal hydrolytic enzymes with little supporting connective tissue","Lack of collateral circulation leading to hemorrhagic transformation","Presence of tuberculous granulomas","Release of pancreatic lipase","Deposition of immune complexes in vessel walls"],a:0,
why:["Correct. Brain tissue digests itself, producing liquefactive necrosis; macrophages then clear the lipid-rich debris.","Hemorrhagic transformation can happen, but it doesn't explain liquefaction.","Granulomas cause caseous necrosis and are unrelated to an embolic stroke.","Lipase causes fat necrosis in pancreatitis.","Immune complexes cause fibrinoid necrosis of vessels."],
take:"Ischemic infarcts are coagulative in every solid organ except the brain, where they become liquefactive and later a fluid-filled cyst."},
{stem:`A 45-year-old man is admitted with severe epigastric pain radiating to the back after a weekend of heavy drinking. Serum lipase is 10 times the upper limit of normal. On day 3, serum calcium is 7.2 mg/dL. CT shows peripancreatic fluid collections.`,
q:"Which process is most likely responsible for the low calcium?",
o:["Saponification of fatty acids released by lipase","Dystrophic calcification of necrotic pancreatic acinar cells","Hypoparathyroidism caused by alcohol","Vitamin D deficiency from malabsorption","Calcium loss in vomitus"],a:0,
why:["Correct. Lipase breaks down peripancreatic fat. Free fatty acids bind calcium to form soaps, removing calcium from the blood.","Dystrophic calcification is a later local event and does not explain an acute fall in serum calcium.","Alcohol can cause hypomagnesemia-related hypoparathyroidism, but saponification is the classic explanation here.","Malabsorption takes months to cause deficiency.","Vomiting causes metabolic alkalosis and hypokalemia, not significant hypocalcemia."],
take:"Fat necrosis in acute pancreatitis consumes calcium. Hypocalcemia is a marker of severe disease."},
{stem:`A 29-year-old man is found unconscious in his apartment after a drug overdose and has been lying on his left arm for about 14 hours. His urine is dark brown, and a urine dipstick is positive for blood, but microscopy shows no red cells. His creatinine is rising.`,
q:"Which serum finding is most likely?",
o:["Markedly raised creatine kinase","Raised lipase","Raised troponin with normal creatine kinase","Low potassium","Raised ALP with normal transaminases"],a:0,
why:["Correct. Pressure ischemia caused skeletal muscle necrosis (rhabdomyolysis). CK leaks out, and myoglobin damages the kidney.","Lipase reflects pancreatic injury.","Troponin may be mildly raised, but CK is the defining marker of muscle necrosis.","Necrotic cells release potassium, so hyperkalemia is expected.","ALP reflects bone or biliary disease."],
take:"Leaked enzymes identify which tissue has died: CK for muscle, troponin for heart, ALT for liver, lipase for pancreas. Myoglobin from muscle necrosis causes acute kidney injury."}]});
}
