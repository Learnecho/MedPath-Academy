/* Pathology Unit 1, lessons 3–4: Apoptosis; Free radicals, accumulations and calcification */
{
const T=MP.t,pin=MP.pin;

/* ---------- 3. Apoptosis ---------- */
MP.les("p-apop",{mins:35,
obj:["Contrast apoptosis with necrosis in mechanism, morphology and consequences.",
"Describe the intrinsic (mitochondrial) pathway and the roles of BCL-2, BAX/BAK, cytochrome c and caspase-9.",
"Describe the extrinsic (death receptor) pathway through Fas/FasL, TNF receptors and caspase-8, and how cytotoxic T cells kill.",
"Give physiologic and pathologic examples of apoptosis, including diseases caused by too much or too little of it.",
"Outline necroptosis, pyroptosis and ferroptosis."],
found:`<h3>A tidy, programmed death</h3><p><b>Apoptosis</b> is a regulated suicide program. The cell spends ATP to dismantle itself in an orderly way, packages its contents in membrane-bound fragments, and is eaten by neighbours <b>before anything leaks out</b>. That's why apoptosis causes <b>no inflammation</b>, unlike necrosis.</p>
${T(["Feature","Apoptosis","Necrosis"],[["Cell size","Shrinks","Swells"],["Nucleus","Condenses, fragments in a regular pattern","Pyknosis → karyorrhexis → karyolysis"],["Membrane","Intact; blebs into apoptotic bodies","Ruptures; contents leak"],["Inflammation","None","Yes"],["Energy","Needs ATP","Passive (ATP lost)"],["Scale","Single cells","Groups of cells / tissue"]])}
<h3>Under the microscope</h3><p>An apoptotic cell is a small, round, <b>intensely pink (eosinophilic) body</b> with dense or fragmented nuclear chromatin, often sitting in a clear halo. In the liver these are called <b>acidophil (Councilman) bodies</b>.</p>
<h3>The two pathways</h3><p><b>1. Intrinsic (mitochondrial) pathway.</b> This is the most common route. It is triggered by internal trouble: loss of growth-factor signals, DNA damage (through <b>p53</b>), or misfolded proteins. Sensor proteins tip the balance in the BCL-2 family toward death:</p>
<ul><li><b>Anti-apoptotic:</b> BCL-2, BCL-XL guard the mitochondrial membrane.</li>
<li><b>Pro-apoptotic effectors:</b> BAX and BAK form channels in the outer mitochondrial membrane.</li>
<li><b>Sensors (BH3-only):</b> BIM, BID, BAD, PUMA, NOXA switch off BCL-2 and switch on BAX/BAK.</li></ul>
<p><b>Cytochrome c</b> leaks out of the mitochondria and joins <b>APAF-1</b> to form the <b>apoptosome</b>, which activates <b>caspase-9</b>.</p>
<p><b>2. Extrinsic (death receptor) pathway.</b> Signals come from outside: <b>FasL</b> on a T cell binds <b>Fas (CD95)</b>, or TNF binds TNF receptor 1. The adapter <b>FADD</b> activates <b>caspase-8</b>.</p>
<p>Both pathways converge on the <b>executioner caspases 3, 6 and 7</b>, which cut the cytoskeleton and activate DNases. The dying cell flips <b>phosphatidylserine</b> to the outside of its membrane, an "eat me" signal for macrophages.</p>
<div class="key"><b>Cytotoxic T cells</b> use both: FasL, and <b>perforin + granzyme B</b>. Granzyme enters through perforin pores and activates caspases directly.</div>
<h3>When it goes right and when it goes wrong</h3>
${T(["Physiologic","Pathologic: too much","Pathologic: too little"],[["Separation of fingers in the embryo","Viral hepatitis (Councilman bodies)","Cancer, e.g. follicular lymphoma with BCL-2 overexpression"],["Thymic deletion of self-reactive T cells","Neurodegeneration (Alzheimer, ALS)","Autoimmunity, e.g. defective Fas in ALPS"],["Endometrial shedding; breast involution after weaning","Graft-versus-host disease; DNA damage from radiation or chemotherapy","p53-mutant tumours that survive DNA damage"]])}`,
usmle:`<div class="hy"><h3>Other regulated cell deaths</h3>${T(["Type","Key molecules","Feature"],[["Necroptosis","RIPK1, RIPK3, MLKL (caspase-independent)","Looks like necrosis but is programmed; inflammatory"],["Pyroptosis","Inflammasome, caspase-1, gasdermin","Releases IL-1β; infection-related, causes fever"],["Ferroptosis","Iron-dependent lipid peroxidation; glutathione depletion","Caused by loss of GPX4 activity"],["Autophagy","Beclin-1, LC3, ATG genes","Self-eating for survival; can end in death"]])}
<h3>Lab clues</h3><ul><li><b>DNA laddering</b>: endonucleases cut between nucleosomes into ~180–200 bp multiples. Necrosis gives a random smear.</li><li><b>Annexin V</b> binds exposed phosphatidylserine; <b>TUNEL</b> labels DNA breaks.</li></ul>
<h3>Clinical connections</h3><ul><li><b>Follicular lymphoma</b>: t(14;18) puts <i>BCL2</i> next to the immunoglobulin heavy-chain promoter → cells don't die.</li>
<li><b>Venetoclax</b>: a BH3 mimetic that blocks BCL-2, used in CLL and AML.</li>
<li><b>Autoimmune lymphoproliferative syndrome (ALPS)</b>: Fas or FasL mutations → lymphadenopathy, autoimmune cytopenias, double-negative T cells.</li>
<li><b>p53</b>: "guardian of the genome"; arrests the cycle at G1 and triggers apoptosis via PUMA/NOXA if DNA can't be repaired.</li>
<li>Glucocorticoids induce apoptosis of lymphocytes, the basis of their use in lymphoid cancers.</li></ul></div>`,
flow:{t:"The intrinsic pathway, step by step",s:[
["Stress signal","DNA damage activates p53, or survival growth factors are withdrawn."],
["BH3 sensors switch on","BIM, PUMA and NOXA neutralise BCL-2 and activate BAX and BAK."],
["Cytochrome c escapes","BAX/BAK channels open in the outer mitochondrial membrane and cytochrome c leaks into the cytosol."],
["Apoptosome","Cytochrome c + APAF-1 assemble and activate caspase-9, which activates caspases 3, 6 and 7."],
["Dismantling","The cell shrinks, chromatin condenses, the nucleus fragments and the membrane blebs into apoptotic bodies."],
["Clean-up","Phosphatidylserine flips outward and macrophages engulf the fragments. Nothing leaks, so there is no inflammation."]],
scene:{svg:`<svg viewBox="0 0 360 230" role="img" aria-label="Animated intrinsic apoptosis: cytochrome c release, caspase activation, apoptotic bodies and phagocytosis">
<text x="180" y="18" text-anchor="middle" class="b" data-tx="1:BCL-2 blocked · BAX/BAK activated;2:Cytochrome c leaks out;3:Apoptosome → caspase-9 → caspase-3;4:Shrinks and buds into apoptotic bodies;5:Macrophage engulfs: no inflammation">DNA damage → p53</text>
<g data-show="0-3"><ellipse cx="160" cy="125" rx="110" ry="80" class="fK"/>
<ellipse cx="110" cy="125" rx="28" ry="22" class="fP"/><text x="110" y="129" text-anchor="middle" class="s" data-tx="0:p53 ↑">DNA</text>
<ellipse cx="215" cy="100" rx="38" ry="20" class="fO"/><text x="215" y="104" text-anchor="middle" class="s">mitochondrion</text>
<g data-show="0"><rect x="185" y="78" width="10" height="8" rx="2" class="fG"/><text x="168" y="74" class="s tG">BCL-2</text></g>
<g data-show="1-"><rect x="200" y="78" width="8" height="10" rx="2" class="fR"/><rect x="224" y="78" width="8" height="10" rx="2" class="fR"/><text x="236" y="74" class="s tR">BAX/BAK</text></g>
<g data-show="2-"><g data-move="-30,50" data-on="2-3" data-t="1.8s"><circle cx="205" cy="104" r="4" class="dR"/><circle cx="222" cy="104" r="4" class="dR"/><circle cx="214" cy="110" r="4" class="dR"/></g><text x="150" y="190" class="s tR">cytochrome c</text></g>
<g data-show="3"><circle cx="180" cy="160" r="16" class="fY"/><text x="180" y="164" text-anchor="middle" class="s b">APAF-1</text><path d="M197 160h22" class="ar"/><text x="222" y="158" class="s b">casp-9 → casp-3</text></g></g>
<g data-show="4-"><g data-tf="5:translate(-20px,0)"><circle cx="130" cy="120" r="34" class="fK"/><circle cx="126" cy="118" r="12" class="dP"/><circle cx="182" cy="92" r="14" class="fK"/><circle cx="182" cy="92" r="5" class="dP"/><circle cx="178" cy="150" r="12" class="fK"/><circle cx="176" cy="150" r="4" class="dP"/><circle cx="92" cy="168" r="10" class="fK"/></g>
<text x="130" y="200" text-anchor="middle" class="s">apoptotic bodies · membrane intact</text></g>
<g data-show="5"><path d="M250 70 q60 10 70 60 q-10 60 -70 60 q-30 -20 -20 -60 q-6 -40 20 -60z" class="fB"/><circle cx="270" cy="128" r="9" class="fK"/><text x="300" y="214" text-anchor="middle" class="s tB">macrophage</text><text x="246" y="58" class="s">PS "eat me"</text></g>
</svg>`}},
lab:{t:"Acute viral hepatitis: liver biopsy",intro:"A 30-year-old with jaundice and ALT of 1,800 U/L has a liver biopsy. Find the apoptotic cell.",
svg:`<svg viewBox="0 0 360 240" role="img" aria-label="Drawing of liver plates with an acidophil body and lymphocytes">
<rect width="360" height="240" fill="#f8e6ee"/>
${Array.from({length:6},(_,r)=>Array.from({length:8},(_,c)=>{const x=10+c*44+(r%2)*20,y=12+r*38;if(r===2&&c===4)return"";return `<path d="M${x} ${y} h34 l4 14 l-4 14 h-34 l-4 -14z" fill="#f2a9c2" stroke="#c07895" stroke-width=".7"/><circle cx="${x+17}" cy="${y+14}" r="5" fill="#5b3a80"/><circle cx="${x+18}" cy="${y+13}" r="1.3" fill="#d9c7ec"/>`}).join("")).join("")}
<circle cx="214" cy="102" r="20" fill="#fbf1f5" stroke="#d9bccb"/><circle cx="214" cy="102" r="12" fill="#e8417a" stroke="#b8255a"/><circle cx="210" cy="99" r="3" fill="#2d1650"/><circle cx="217" cy="104" r="2.4" fill="#2d1650"/>
${[[120,96],[136,104],[262,140],[280,132],[300,150],[90,176],[104,184]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.2" fill="#3b1d63"/>`).join("")}
<path d="M0 72 C80 64 160 80 360 70" stroke="#e7c6d4" stroke-width="5" fill="none"/>
${pin(46,28,1,60,32,"normal hepatocyte")}${pin(232,122,2,246,126,"acidophil body")}${pin(128,86,3,140,80,"lymphocytes")}${pin(320,72,4,312,90,"sinusoid","end")}
</svg>`,
cap:"Schematic drawing. One hepatocyte has shrunk into a round, deeply eosinophilic body with fragments of condensed chromatin.",
marks:[["1","Normal hepatocyte","Polygonal cell with a round central nucleus and prominent nucleolus."],["2","Acidophil (Councilman) body","An apoptotic hepatocyte: shrunken, intensely eosinophilic, with condensed fragmented chromatin and a clear halo."],["3","Lymphocytes","Cytotoxic T cells attacking virus-infected hepatocytes."],["4","Sinusoid","Vascular channel between hepatocyte plates."]],
qs:[{q:"Structure 2 represents which process?",o:["Apoptosis","Coagulative necrosis","Fatty change","Hydropic swelling","Mitosis"],a:0,e:"A single shrunken, eosinophilic cell with condensed chromatin and no surrounding inflammation: an apoptotic (Councilman) body."},
{q:"Which mechanism kills these infected hepatocytes?",o:["Cytotoxic T cells using perforin–granzyme and Fas ligand","Complement-mediated lysis by IgE","Ischemia from sinusoidal thrombosis","Neutrophil myeloperoxidase","Direct lysis by the virus"],a:0,e:"Hepatitis viruses are not very cytopathic; CD8⁺ T cells cause the damage by triggering apoptosis."},
{q:"Why is there little neutrophilic inflammation around structure 2?",o:["Its membrane stays intact, so contents do not leak out","Hepatocytes cannot signal to immune cells","Neutrophils cannot enter the liver","Councilman bodies release anti-inflammatory steroids","Bilirubin kills neutrophils"],a:0,e:"Apoptotic cells keep their membranes intact and are cleared by phagocytes, so they do not release danger signals."}]},
rounds:{t:"Hematology clinic: lumps that come and go",intro:"You're shadowing the hematology-oncology fellow.",
steps:[{h:"Presentation",html:"<p>A 61-year-old woman has painless lumps in her neck and groin that have grown and shrunk over 18 months. She has no fever or weight loss. Several firm, rubbery nodes, 2–3 cm, are palpable in both sites.</p>"},
{h:"Biopsy",html:"<p>An excisional node biopsy shows closely packed follicles of small cleaved B cells. The cells are BCL-2 positive inside the follicles (normal germinal-centre B cells are BCL-2 negative). Cytogenetics: t(14;18).</p>",
ask:{q:"What does the translocation do?",o:["Places BCL2 under the IgH promoter, so the cells overproduce an anti-apoptotic protein","Activates MYC, driving rapid proliferation","Deletes TP53","Fuses BCR to ABL","Inactivates Fas ligand"],a:0,e:"t(14;18) moves BCL2 next to the immunoglobulin heavy-chain enhancer on chromosome 14. Excess BCL-2 blocks the mitochondrial pathway, so B cells that should die survive and accumulate."}},
{h:"Fellow's question",html:"<p>\"So is this tumour fast-growing?\"</p>",
ask:{q:"What is the best answer?",o:["No: cells accumulate because they fail to die, not because they divide quickly","Yes: BCL-2 drives the cell cycle forward","Yes: it is the most rapidly growing lymphoma","No, because the cells are permanent cells","Yes, because the cells undergo pyroptosis"],a:0,e:"Follicular lymphoma is indolent. Its problem is too little apoptosis, not too much proliferation, which is also why standard chemotherapy (which targets dividing cells) rarely cures it."}},
{h:"Treatment idea",html:"<p>Years later, she is enrolled in a trial of a drug that mimics BH3-only proteins.</p>",
ask:{q:"How would such a drug kill her lymphoma cells?",o:["It binds BCL-2, freeing BAX/BAK to release cytochrome c","It blocks caspase-9","It stimulates BCL-XL","It inhibits APAF-1","It blocks Fas"],a:0,e:"BH3 mimetics such as venetoclax occupy BCL-2's binding groove, so BAX and BAK are no longer restrained and the intrinsic pathway resumes."}}],
pearl:"Cancer can come from too much growth or too little death. Ask which side of the balance a tumour has broken: it changes which treatments make sense."},
quiz:[
{q:"Which feature distinguishes apoptosis from necrosis?",o:["Intact plasma membrane with no inflammation","Cell swelling","Random DNA smear on gel","Loss of ATP before death","Involvement of large groups of cells"],a:0,e:"Apoptotic cells shrink, keep their membranes intact and are removed without inflammation."},
{q:"Release of which molecule from mitochondria activates the apoptosome?",o:["Cytochrome c","ATP","Calcium","Superoxide","Acetyl-CoA"],a:0,e:"Cytochrome c binds APAF-1 to form the apoptosome, which activates caspase-9."},
{q:"Which protein forms channels in the mitochondrial membrane to promote apoptosis?",o:["BAX","BCL-2","BCL-XL","FADD","Caspase-8"],a:0,e:"BAX and BAK oligomerise in the outer mitochondrial membrane. BCL-2 and BCL-XL prevent this."},
{q:"The initiator caspase of the extrinsic pathway is:",o:["Caspase-8","Caspase-9","Caspase-3","Caspase-1","Caspase-7"],a:0,e:"Fas/TNF-R1 → FADD → caspase-8 (extrinsic). Caspase-9 is intrinsic; 3, 6, 7 are executioners; caspase-1 is pyroptosis."},
{q:"Cytotoxic T cells kill target cells by inserting which protease through perforin pores?",o:["Granzyme B","Trypsin","Cathepsin G","Elastase","Collagenase"],a:0,e:"Granzyme B enters through perforin pores and activates caspases."},
{q:"What signal lets macrophages recognise an apoptotic cell?",o:["Phosphatidylserine on the outer membrane leaflet","MHC class I upregulation","IL-1 release","Loss of cytochrome c","IgE coating"],a:0,e:"Phosphatidylserine normally faces inward. Flipped outward, it is an \"eat me\" signal (detected in the lab with annexin V)."},
{q:"Gel electrophoresis showing DNA fragments in multiples of ~180 bp suggests:",o:["Apoptosis","Necrosis","Normal mitosis","Autophagy","Viral replication"],a:0,e:"Endonucleases cut between nucleosomes, producing a \"ladder\". Necrosis gives a smear."},
{q:"t(14;18) in follicular lymphoma causes overexpression of:",o:["BCL-2","MYC","Cyclin D1","BCR-ABL","p53"],a:0,e:"BCL2 is placed under the IgH promoter; t(11;14) is cyclin D1 (mantle cell); t(8;14) is MYC (Burkitt)."},
{q:"A child has big lymph nodes, autoimmune hemolytic anemia and increased CD4⁻CD8⁻ T cells. A defect in which molecule is most likely?",o:["Fas","BCL-2","Caspase-9","p53","Cytochrome c"],a:0,e:"Autoimmune lymphoproliferative syndrome results from defective Fas-mediated apoptosis of lymphocytes."},
{q:"Pyroptosis is characterised by activation of:",o:["Caspase-1 and release of IL-1β","RIPK3 and MLKL","Iron-dependent lipid peroxidation","BCL-2","Caspase-8 alone"],a:0,e:"Pyroptosis is inflammasome-driven death with caspase-1 activation and IL-1 release. RIPK3/MLKL = necroptosis; iron = ferroptosis."}],
cases:[
{stem:`A 9-year-old boy receives 30 Gy of radiation to the abdomen for a Wilms tumour. A biopsy of the small intestine taken a few days later shows scattered individual crypt epithelial cells that are shrunken and intensely eosinophilic, with dense fragmented nuclei. There is no surrounding inflammation.`,
q:"Which protein was most likely responsible for triggering death of these cells?",
o:["p53","BCL-2","Fas ligand","Caspase-1","RIPK3"],a:0,
why:["Correct. Radiation damages DNA. p53 accumulates, arrests the cell cycle and, if repair fails, induces PUMA and NOXA to trigger the intrinsic pathway.","BCL-2 prevents apoptosis.","Fas ligand triggers the extrinsic pathway, used mainly by immune cells.","Caspase-1 drives pyroptosis, an inflammatory death.","RIPK3 drives necroptosis, which is inflammatory."],
take:"DNA damage → p53 → intrinsic (mitochondrial) apoptosis. Rapidly dividing cells such as gut crypts and bone marrow are most sensitive to radiation."},
{stem:`A 40-year-old woman has a bone marrow transplant from her HLA-matched sister for AML. Four weeks later she develops a maculopapular rash on her palms and soles, profuse watery diarrhoea and a raised bilirubin. Skin biopsy shows lymphocytes at the dermal–epidermal junction with scattered shrunken, hypereosinophilic keratinocytes.`,
q:"Which mechanism best explains the death of the keratinocytes?",
o:["Donor cytotoxic T cells inducing apoptosis through perforin–granzyme and Fas ligand","Host antibodies binding the keratinocytes and activating complement","Ischemic coagulative necrosis","Pyroptosis due to bacterial infection","Atrophy from malnutrition"],a:0,
why:["Correct. In graft-versus-host disease, donor CD8⁺ T cells recognise host antigens and kill epithelial cells by apoptosis.","Antibody-mediated injury is not the main mechanism of GVHD.","There is no vascular occlusion.","Pyroptosis is driven by inflammasomes in infected cells.","Atrophy shrinks tissues but doesn't produce isolated dead keratinocytes."],
take:"Scattered single-cell apoptosis with lymphocytes nearby is the signature of T-cell–mediated injury: GVHD, viral hepatitis and transplant rejection."},
{stem:`A 66-year-old man with chronic lymphocytic leukaemia that relapsed after two lines of therapy is started on an oral drug. Within 24 hours his lymphocyte count falls dramatically, and his potassium, phosphate and uric acid rise. Lab tests on his leukaemic cells before treatment showed very high BCL-2 expression.`,
q:"The drug most likely works by which mechanism?",
o:["Binding BCL-2 so that BAX/BAK can permeabilise mitochondria","Blocking tyrosine kinase signalling from BCR-ABL","Inhibiting DNA topoisomerase","Activating caspase-1","Blocking the Fas receptor"],a:0,
why:["Correct. Venetoclax is a BH3 mimetic. Freed BAX/BAK release cytochrome c, and the leukaemic cells die rapidly, causing tumour lysis.","BCR-ABL is the target in CML (imatinib).","Topoisomerase inhibitors damage DNA; they are not specific to BCL-2.","Caspase-1 activation causes inflammatory pyroptosis.","Blocking Fas would prevent extrinsic apoptosis."],
take:"Tumours that depend on BCL-2 can be killed by restoring the intrinsic apoptotic pathway. Rapid death of many cells can cause tumour lysis syndrome."}]});

/* ---------- 4. Free radicals, accumulations and calcification ---------- */
MP.les("p-accum",{mins:35,
obj:["Explain how free radicals are generated (radiation, Fenton reaction, inflammation, drug metabolism, reperfusion) and how cells neutralise them.",
"Describe lipid peroxidation, protein oxidation and DNA damage as the main consequences of oxidative stress.",
"Explain the mechanism of acetaminophen toxicity and its antidote.",
"Recognise intracellular accumulations: fat, cholesterol, protein, glycogen and pigments (lipofuscin, hemosiderin, melanin, carbon).",
"Distinguish dystrophic from metastatic calcification and give examples of each, including psammoma bodies."],
found:`<h3>Free radicals</h3><p>A <b>free radical</b> has an unpaired electron in its outer orbit, which makes it highly reactive. The most important are <b>reactive oxygen species (ROS)</b>: superoxide (O₂•⁻), hydrogen peroxide (H₂O₂, not itself a radical) and the most damaging, the <b>hydroxyl radical (•OH)</b>.</p>
${T(["Source","Example"],[["Normal metabolism","Mitochondria leak electrons during oxidative phosphorylation"],["Radiation","Ionising radiation splits water into •OH"],["Metals","Fenton reaction: Fe²⁺ + H₂O₂ → Fe³⁺ + •OH + OH⁻ (iron and copper overload)"],["Inflammation","NADPH oxidase in neutrophils (respiratory burst); myeloperoxidase makes HOCl (bleach)"],["Drugs and chemicals","Acetaminophen → NAPQI; carbon tetrachloride → •CCl₃"],["Reperfusion","Oxygen returns to damaged mitochondria"]])}
<h3>What they damage</h3><ul><li><b>Lipid peroxidation</b> of membranes: one radical starts a chain reaction through polyunsaturated fatty acids.</li><li><b>Protein oxidation</b>: cross-linking and fragmentation; enzymes stop working.</li><li><b>DNA damage</b>: strand breaks and mutations, linked to aging and cancer.</li></ul>
<h3>How cells defend themselves</h3>${T(["Defence","Action"],[["Superoxide dismutase (SOD)","O₂•⁻ → H₂O₂"],["Catalase","H₂O₂ → H₂O + O₂ (in peroxisomes)"],["Glutathione peroxidase","Uses glutathione (GSH) to break down H₂O₂ and lipid peroxides"],["Antioxidant vitamins","E (in membranes), C, A/β-carotene"],["Metal-binding proteins","Transferrin, ferritin, ceruloplasmin keep iron and copper out of the Fenton reaction"]])}
<div class="key"><b>Acetaminophen overdose:</b> excess drug is metabolised by CYP2E1 to the toxic <b>NAPQI</b>. Glutathione normally detoxifies it; once glutathione is used up, NAPQI damages hepatocytes around the central vein (<b>zone 3</b>). <b>N-acetylcysteine</b> restores glutathione.</div>
<h3>Things that build up inside cells</h3>${T(["Accumulation","Examples"],[["Fat (steatosis)","Liver: alcohol, obesity, diabetes, kwashiorkor (low apoproteins), toxins"],["Cholesterol","Foam cells in atherosclerosis; xanthomas; cholesterolosis of gallbladder"],["Protein","Russell bodies (immunoglobulin) in plasma cells; Mallory–Denk bodies (alcoholic liver); α1-antitrypsin globules (PAS-positive) in liver"],["Glycogen","Diabetes; glycogen storage diseases"],["Pigments","Carbon (anthracosis in lungs), lipofuscin, melanin, hemosiderin (iron), bilirubin"]])}
<h3>Pathologic calcification</h3><p>Calcium salts deposit in tissues in two settings:</p>
${T(["","Dystrophic","Metastatic"],[["Serum calcium","Normal","High (or high phosphate)"],["Where","Damaged or dead tissue","Normal tissue"],["Examples","Atheromas, aging or damaged valves (aortic stenosis), TB caseous necrosis, fat necrosis, psammoma bodies","Kidney (nephrocalcinosis), lung, stomach, blood vessels"],["Causes","Local injury","Hyperparathyroidism, vitamin D excess, malignancy, chronic kidney disease, milk-alkali syndrome"]])}
<p>On H&amp;E, calcium looks <b>dark purple-blue (basophilic)</b> and granular.</p>`,
usmle:`<div class="hy"><h3>High-yield pearls</h3><ul>
<li><b>Psammoma bodies</b> (laminated dystrophic calcification): <b>P</b>apillary thyroid carcinoma, <b>S</b>erous ovarian cystadenocarcinoma, <b>M</b>eningioma, <b>M</b>esothelioma ("PSaMMoma").</li>
<li>Metastatic calcification favours tissues that excrete acid and so have an alkaline internal compartment: gastric mucosa, kidneys, lungs.</li>
<li><b>Hemosiderin</b> stains blue with <b>Prussian blue</b>. Local: bruise, heart-failure cells in the lung. Systemic: hemosiderosis vs hereditary hemochromatosis (HFE C282Y, parenchymal damage).</li>
<li><b>Fatty liver mechanism</b>: alcohol raises NADH/NAD⁺, increasing glycerol-3-phosphate and fatty acid synthesis and reducing β-oxidation. Kwashiorkor and CCl₄ block apoprotein synthesis so fat can't leave.</li>
<li><b>Carbon tetrachloride</b>: CYP450 → •CCl₃ → lipid peroxidation of ER → apoprotein synthesis stops → fatty liver.</li>
<li><b>Iron overload + Fenton reaction</b> → cirrhosis, cardiomyopathy and diabetes in hemochromatosis.</li>
<li><b>Retinopathy of prematurity</b> and <b>bronchopulmonary dysplasia</b>: oxygen toxicity in newborns.</li>
<li>Stains: Prussian blue (iron), von Kossa/alizarin red (calcium), PAS (glycogen, α1-antitrypsin), Oil Red O/Sudan (fat, needs frozen section).</li></ul></div>`,
flow:{t:"A free-radical chain reaction and how it is stopped",s:[
["Radical formed","Fe²⁺ reacts with H₂O₂ (the Fenton reaction) to make a hydroxyl radical, •OH."],
["Attack on the membrane","•OH steals an electron from a fatty acid in the cell membrane, creating a lipid radical."],
["Chain reaction","The lipid radical reacts with oxygen and attacks the next fatty acid: lipid peroxidation spreads through the membrane."],
["Damage","Membranes leak, proteins cross-link and DNA strands break."],
["Defences","SOD converts superoxide to H₂O₂; catalase and glutathione peroxidase turn H₂O₂ into water; vitamin E breaks the chain."]],
scene:{svg:`<svg viewBox="0 0 360 220" role="img" aria-label="Animated lipid peroxidation chain reaction in a membrane and antioxidant defences">
<text x="180" y="18" text-anchor="middle" class="b" data-tx="1:•OH attacks a membrane lipid;2:Lipid peroxidation chain reaction;3:Membrane, protein and DNA damage;4:Antioxidants break the chain">Fe²⁺ + H₂O₂ → •OH</text>
<g>${Array.from({length:14},(_,i)=>`<g><circle cx="${24+i*24}" cy="110" r="8" class="fY" ${i>=5&&i<=9?`data-fill="${i===5?1:i<8?2:3}:#f87171"`:""}/><path d="M${20+i*24} 118v30M${28+i*24} 118v30" class="ln"/></g>`).join("")}</g>
<text x="24" y="172" class="s">cell membrane (phospholipids)</text>
<g data-show="0-1"><circle cx="70" cy="56" r="12" class="fO"/><text x="70" y="60" text-anchor="middle" class="b">Fe²⁺</text><text x="110" y="60" class="s">+ H₂O₂</text></g>
<g data-show="1-3"><g data-move="0,36" data-on="1" data-t="1.4s"><text x="136" y="62" class="tR b">•OH</text></g></g>
<g data-show="2-3"><g data-move="96,0" data-on="2-3" data-t="2s"><circle cx="150" cy="96" r="5" class="dR"/></g><text x="190" y="80" class="s tR">LOO• → next lipid</text></g>
<g data-show="3"><text x="40" y="200" class="s tR">leaky membrane · cross-linked proteins · DNA breaks</text></g>
<g data-show="4"><rect x="200" y="36" width="150" height="50" rx="10" class="fG"/><text x="210" y="52" class="s b">SOD · catalase</text><text x="210" y="66" class="s b">glutathione peroxidase</text><text x="210" y="80" class="s b">vitamin E (in membrane)</text><text x="60" y="200" class="s tG">H₂O₂ → H₂O · chain stopped</text></g>
</svg>`}},
lab:{t:"Alcoholic fatty liver",intro:"A liver biopsy from a 45-year-old man who drinks 8 beers a day. Identify the numbered features.",
svg:`<svg viewBox="0 0 360 240" role="img" aria-label="Drawing of hepatocytes with large fat vacuoles, peripheral nuclei, a Mallory-Denk body and a central vein">
<rect width="360" height="240" fill="#f8e6ee"/>
${Array.from({length:5},(_,r)=>Array.from({length:7},(_,c)=>{const x=6+c*50+(r%2)*16,y=8+r*46,fat=(r+c)%3!==0;if(r===2&&(c===3))return"";return `<rect x="${x}" y="${y}" width="44" height="40" rx="8" fill="#f2a9c2" stroke="#c07895" stroke-width=".7"/>${fat?`<circle cx="${x+24}" cy="${y+20}" r="15" fill="#fffafc" stroke="#e1c3d2"/><ellipse cx="${x+6}" cy="${y+20}" rx="2.6" ry="6" fill="#5b3a80"/>`:`<circle cx="${x+22}" cy="${y+20}" r="5" fill="#5b3a80"/>`}`}).join("")).join("")}
<circle cx="182" cy="122" r="20" fill="#fbf3f7" stroke="#c07895" stroke-width="2"/>
<path d="M290 152 q8 -6 14 0 q4 8 -4 12 q-10 2 -10 -12z" fill="#d6236b"/>
${pin(70,32,1,84,26,"fat droplet")}${pin(24,72,2,30,96,"nucleus pushed aside")}${pin(182,122,3,206,128,"central vein")}${pin(312,150,4,300,182,"Mallory–Denk body","end")}
</svg>`,
cap:"Schematic drawing. Most hepatocytes contain one large clear vacuole (fat dissolves during processing).",
marks:[["1","Macrovesicular fat droplet","A single large lipid vacuole. Fat dissolves during tissue processing, leaving a clear space."],["2","Displaced nucleus","The fat droplet pushes the nucleus to the cell edge."],["3","Central vein","Zone 3, the area most sensitive to alcohol and hypoxia."],["4","Mallory–Denk body","Clumped, damaged intermediate filaments (keratins 8 and 18): a marker of alcoholic hepatitis."]],
qs:[{q:"The clear vacuoles are empty on H&E because:",o:["Lipid dissolves out during routine processing","They contained glycogen","They are artefacts of freezing","They are filled with water from pump failure","They contain amyloid"],a:0,e:"Alcohol and xylene in tissue processing dissolve fat. To prove it is lipid, a frozen section is stained with Oil Red O or Sudan black."},
{q:"How does alcohol cause fat to build up in hepatocytes?",o:["High NADH/NAD⁺ ratio increases fatty acid synthesis and decreases β-oxidation","Alcohol blocks lipoprotein lipase in adipose tissue","Alcohol destroys glycogen","Alcohol stimulates insulin secretion","Alcohol increases bile flow"],a:0,e:"Metabolising ethanol generates NADH, which favours glycerol-3-phosphate and fatty acid synthesis and suppresses fatty-acid oxidation."},
{q:"If he stops drinking now, what will happen to the fat?",o:["It is reversible and will clear","It will become fibrosis within days","It will calcify","It will become a hepatocellular carcinoma","It will become amyloid"],a:0,e:"Simple steatosis is reversible. Continued drinking can progress to alcoholic hepatitis, fibrosis and cirrhosis."}]},
rounds:{t:"Toxicology consult: a deliberate overdose",intro:"You're on call with the toxicology team.",
steps:[{h:"Presentation",html:"<p>A 19-year-old woman is brought in 6 hours after taking about 30 extra-strength acetaminophen tablets after an argument. She feels nauseated but otherwise well. Her 4-hour level, plotted late, is well above the treatment line.</p>"},
{h:"Mechanism",html:"<p>The attending asks you to explain why a drug that is safe at normal doses can destroy the liver.</p>",
ask:{q:"Which mechanism causes the liver injury?",o:["CYP2E1 makes NAPQI; once glutathione runs out, NAPQI damages hepatocytes","Acetaminophen directly blocks the Na⁺/K⁺ pump","Immune complexes deposit in hepatic sinusoids","Acetaminophen causes portal vein thrombosis","It activates Fas on hepatocytes"],a:0,e:"At normal doses, most acetaminophen is glucuronidated or sulfated. In overdose these pathways saturate; more goes through CYP2E1 to NAPQI, which binds proteins and generates free radicals once glutathione is depleted."}},
{h:"Treatment",html:"<p>N-acetylcysteine is started. Two days later her ALT is 6,200 U/L and INR is 2.1. A liver biopsy is not needed, but your attending shows you the classic slide.</p>",
ask:{q:"Which area of the liver lobule is most damaged?",o:["Zone 3, around the central vein","Zone 1, around the portal triad","The bile ducts","The portal veins","Kupffer cells only"],a:0,e:"Zone 3 hepatocytes have the most CYP2E1 and the least oxygen, so centrilobular necrosis is typical of acetaminophen."}},
{h:"Risk factors",html:"<p>Her mother asks whether her drinking or fasting could have made it worse.</p>",
ask:{q:"Which situation increases the risk of acetaminophen toxicity?",o:["Chronic alcohol use, which induces CYP2E1 and lowers glutathione","Taking it with food","Being under 6 years old","Taking vitamin C","High-protein diet"],a:0,e:"Chronic alcohol use induces CYP2E1 and lowers glutathione stores; fasting and malnutrition also deplete glutathione."}}],
pearl:"Give N-acetylcysteine early — ideally within 8 hours — but it still helps later. Glutathione is the cell's main free-radical buffer, and restoring it is the antidote."},
quiz:[
{q:"The most reactive and damaging oxygen free radical is:",o:["Hydroxyl radical (•OH)","Superoxide","Hydrogen peroxide","Nitric oxide","Molecular oxygen"],a:0,e:"•OH reacts with almost any molecule it touches. H₂O₂ is not itself a radical."},
{q:"The Fenton reaction requires which metal?",o:["Iron (Fe²⁺)","Zinc","Magnesium","Sodium","Calcium"],a:0,e:"Fe²⁺ + H₂O₂ → Fe³⁺ + •OH + OH⁻. This is why iron overload damages organs."},
{q:"Which enzyme converts hydrogen peroxide to water and oxygen in peroxisomes?",o:["Catalase","Superoxide dismutase","Myeloperoxidase","NADPH oxidase","Xanthine oxidase"],a:0,e:"Catalase breaks down H₂O₂. SOD makes H₂O₂ from superoxide; MPO uses H₂O₂ to make bleach."},
{q:"Which antioxidant vitamin acts mainly within cell membranes to stop lipid peroxidation?",o:["Vitamin E","Vitamin C","Vitamin B12","Vitamin K","Vitamin D"],a:0,e:"Fat-soluble vitamin E sits in membranes and breaks lipid peroxidation chains."},
{q:"Protein malnutrition (kwashiorkor) causes fatty liver mainly because:",o:["Apoproteins needed to export fat are not made","Fatty acid oxidation increases","Insulin rises","Glycogen is stored as fat","Bile acids are not made"],a:0,e:"Without enough protein, hepatocytes cannot make apolipoproteins, so triglycerides cannot leave as VLDL."},
{q:"Golden-brown pigment in lung macrophages of a patient with chronic left heart failure stains blue with Prussian blue. It is:",o:["Hemosiderin","Lipofuscin","Melanin","Carbon","Bilirubin"],a:0,e:"Red cells leak into alveoli; macrophages break them down and store iron as hemosiderin (\"heart-failure cells\")."},
{q:"Calcification of a damaged aortic valve in a patient with normal serum calcium is:",o:["Dystrophic calcification","Metastatic calcification","Psammoma bodies","Ossification","Fat necrosis"],a:0,e:"Calcium deposits in injured tissue with normal blood levels = dystrophic."},
{q:"Which condition causes metastatic calcification?",o:["Primary hyperparathyroidism","Tuberculosis","Atherosclerosis","Fat necrosis of the breast","Old myocardial infarction"],a:0,e:"High serum calcium from hyperparathyroidism deposits calcium in normal tissues (kidney, lung, stomach)."},
{q:"Psammoma bodies are characteristically found in:",o:["Papillary thyroid carcinoma","Follicular thyroid carcinoma","Hepatocellular carcinoma","Small cell lung carcinoma","Colon adenocarcinoma"],a:0,e:"PSaMMoma: papillary thyroid, serous ovarian, meningioma, mesothelioma."},
{q:"PAS-positive, diastase-resistant globules in periportal hepatocytes indicate:",o:["α1-antitrypsin deficiency","Glycogen storage disease","Hemochromatosis","Wilson disease","Alcoholic hepatitis"],a:0,e:"Misfolded α1-antitrypsin (PiZZ) accumulates in the ER of hepatocytes as PAS-positive, diastase-resistant globules."}],
cases:[
{stem:`A 58-year-old man has fatigue, joint pain in his second and third metacarpophalangeal joints, a bronze tint to his skin and new-onset diabetes. His transferrin saturation is 78% and ferritin is 2,400 ng/mL. Liver biopsy shows coarse golden-brown granules in hepatocytes that stain blue with Prussian blue, with bridging fibrosis.`,
q:"Which mechanism best explains how the iron damages his organs?",
o:["Free iron catalyses hydroxyl radical formation through the Fenton reaction","Iron activates the extrinsic apoptotic pathway through Fas","Iron blocks the Na⁺/K⁺-ATPase","Iron precipitates as calcium phosphate","Iron causes immune-complex deposition"],a:0,
why:["Correct. Excess iron in parenchymal cells drives •OH production, causing lipid peroxidation, fibrosis and organ failure.","Fas mediates immune killing, not iron toxicity.","Pump failure is the mechanism of hypoxic injury.","Calcium phosphate deposits are calcification.","Hemochromatosis is not an immune-complex disease."],
take:"Hereditary hemochromatosis (HFE mutation) causes iron overload; iron injures liver, pancreas, heart, joints and skin through free radicals."},
{stem:`A 52-year-old woman is evaluated for kidney stones and constipation. Serum calcium is 12.4 mg/dL, phosphate is low, and PTH is raised. Abdominal X-ray shows fine calcification throughout both kidneys.`,
q:"Which statement about the kidney calcification is correct?",
o:["It is metastatic calcification in previously normal tissue caused by hypercalcemia","It is dystrophic calcification in necrotic renal tissue","It is the result of psammoma bodies from a renal tumour","It reflects caseous necrosis from renal tuberculosis","It is a normal finding with aging"],a:0,
why:["Correct. Hypercalcemia from primary hyperparathyroidism deposits calcium in normal tissue (nephrocalcinosis).","Dystrophic calcification occurs in damaged tissue with normal serum calcium.","Psammoma bodies form in papillary tumours, not diffuse nephrocalcinosis.","TB calcification is focal, in caseous lesions.","Diffuse renal calcification is not normal at any age."],
take:"High serum calcium (or phosphate) → metastatic calcification in normal tissues, especially kidneys, lungs and stomach."},
{stem:`A 34-year-old woman has a painless neck lump. Ultrasound shows a 2-cm thyroid nodule with microcalcifications. Fine-needle aspiration shows papillary clusters of cells with clear "Orphan Annie eye" nuclei, nuclear grooves and laminated, concentric calcified bodies.`,
q:"The laminated calcified bodies are an example of:",
o:["Dystrophic calcification of dead tumour cells","Metastatic calcification due to hypercalcemia","Calcium oxalate crystals","Ossification of the thyroid cartilage","Amyloid deposition"],a:0,
why:["Correct. Psammoma bodies form when calcium is deposited on single necrotic tumour cells at the tips of papillae, with normal serum calcium.","Her serum calcium is not given as raised, and psammoma bodies form in damaged tissue.","Oxalate crystals are seen in ethylene glycol poisoning and kidney stones.","Cartilage ossification is unrelated to a thyroid nodule.","Amyloid appears in medullary thyroid carcinoma (from calcitonin), not papillary."],
take:"Psammoma bodies are laminated dystrophic calcification, typical of papillary thyroid carcinoma, serous ovarian tumours, meningioma and mesothelioma."}]});
}
