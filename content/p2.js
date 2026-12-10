/* Pathology Unit 2: Inflammation and repair */
{
const T=MP.t,H=MP.H,F=MP.flowOf,pin=H.pin,C=H.C;

MP.les("p-acute",{mins:35,
obj:["List the five cardinal signs of inflammation and explain each in terms of vascular and cellular events.",
"Describe the vascular changes of acute inflammation: vasodilation, increased permeability and stasis; distinguish exudate from transudate.",
"Explain the steps of leukocyte recruitment: margination, rolling, adhesion, transmigration and chemotaxis, naming the key molecules.",
"Describe phagocytosis and killing, including the oxygen-dependent (respiratory burst) and oxygen-independent mechanisms.",
"Recognise inherited defects of leukocyte function: LAD, Chédiak–Higashi and chronic granulomatous disease."],
found:`<h3>What inflammation is for</h3><p>Inflammation is the body's response to infection or tissue damage. It brings <b>white cells and plasma proteins</b> from the blood into the tissue to destroy the cause and clear dead cells. <b>Acute</b> inflammation is fast (minutes to days) and dominated by <b>neutrophils</b> and fluid.</p>
<p>The five cardinal signs: <b>rubor</b> (redness) and <b>calor</b> (heat) from vasodilation, <b>tumor</b> (swelling) from leaky vessels, <b>dolor</b> (pain) from prostaglandins and bradykinin, and <b>functio laesa</b> (loss of function).</p>
<h3>Triggers</h3><p>Cells sense danger with receptors: <b>Toll-like receptors</b> recognise microbial patterns (PAMPs, e.g. LPS via TLR4); the <b>inflammasome</b> senses damage signals (DAMPs: uric acid, ATP, cholesterol crystals) and activates caspase-1 to release <b>IL-1</b>.</p>
<h3>Vascular events</h3><ol><li><b>Brief vasoconstriction</b> (seconds).</li><li><b>Vasodilation</b> of arterioles (histamine, NO, prostaglandins) → redness and heat.</li><li><b>Increased permeability</b> of post-capillary venules: endothelial cells contract (histamine, bradykinin, leukotrienes), opening gaps. Protein-rich fluid leaks out.</li><li><b>Stasis</b>: blood thickens and slows, letting leukocytes reach the vessel wall.</li></ol>
${T(["","Exudate (inflammation)","Transudate (pressure / low protein)"],[["Protein","High (> 3 g/dL)","Low"],["Specific gravity","> 1.020","< 1.012"],["Cells","Many","Few"],["Cause","Leaky vessels","Heart failure, cirrhosis, nephrotic syndrome"]])}
<h3>Getting neutrophils out of the blood</h3>${T(["Step","Molecules on endothelium","On the neutrophil"],[["Margination and rolling","E-selectin, P-selectin (from Weibel–Palade bodies)","Sialyl-Lewis X"],["Tight adhesion","ICAM-1","Integrins LFA-1, Mac-1 (CD18)"],["Transmigration (diapedesis)","PECAM-1 (CD31)","PECAM-1"],["Chemotaxis","—","Follows C5a, IL-8 (CXCL8), LTB4, bacterial peptides (fMLP)"]])}
<h3>Phagocytosis and killing</h3><p>Neutrophils and macrophages recognise microbes coated with <b>opsonins</b> (IgG, C3b), engulf them into a phagosome, and fuse it with lysosomes. Killing:</p><ul><li><b>Oxygen-dependent</b>: NADPH oxidase makes superoxide (the respiratory burst) → H₂O₂ → myeloperoxidase turns H₂O₂ + Cl⁻ into <b>HOCl (bleach)</b>.</li><li><b>Oxygen-independent</b>: lysozyme, defensins, lactoferrin, major basic protein (eosinophils).</li><li><b>NETs</b>: neutrophils extrude chromatin nets that trap microbes.</li></ul>
<h3>Outcomes</h3><p>Acute inflammation ends in <b>complete resolution</b>, <b>abscess</b> (pus walled off), <b>healing by fibrosis</b> (scar) or progression to <b>chronic inflammation</b>.</p>`,
usmle:`<div class="hy"><h3>Leukocyte defects</h3>${T(["Disease","Defect","Clue"],[["LAD type 1","CD18 (β2 integrin) — no tight adhesion","Delayed umbilical cord separation (> 30 days), neutrophilia, no pus"],["LAD type 2","Fucosylation of sialyl-Lewis X — no rolling","Like LAD1 + Bombay blood group, intellectual disability"],["Chédiak–Higashi","LYST: microtubule/lysosome trafficking","Giant granules, albinism, neuropathy, recurrent pyogenic infection"],["Chronic granulomatous disease","NADPH oxidase — no respiratory burst","Infections with catalase-positive organisms (S. aureus, Aspergillus, Burkholderia, Serratia, Nocardia); abnormal DHR flow test"],["MPO deficiency","No HOCl","Usually mild; Candida infections"]])}
<ul><li>Transudate vs exudate in pleural fluid: Light's criteria (fluid/serum protein > 0.5, LDH > 0.6, or LDH > 2/3 upper limit).</li><li>Glucocorticoids raise the neutrophil count by releasing marginated neutrophils (they reduce adhesion molecules).</li><li>Histamine: from mast cells, basophils and platelets; immediate transient response, venules.</li></ul></div>`,
flow:F("Neutrophils leave the blood",[
["Vasodilation","histamine · NO|PGI₂","fR","","Vasodilation","Arterioles widen, so more blood flows in: redness and heat."],
["Leaky venules","endothelial gaps|protein-rich exudate","fB","","Increased permeability","Endothelial cells contract and leave gaps; plasma proteins and fluid leak out: swelling."],
["Rolling","selectins ↔|sialyl-Lewis X","fP","","Margination and rolling","Slow blood flow pushes neutrophils to the wall; selectins make them roll."],
["Tight adhesion","ICAM-1 ↔|integrins (CD18)","fO","","Tight adhesion","IL-1 and TNF switch on ICAM-1; integrins lock the neutrophil to the endothelium."],
["Transmigration","PECAM-1|between cells","fK","","Transmigration","The neutrophil squeezes between endothelial cells through the basement membrane."],
["Chemotaxis + kill","C5a · IL-8 · LTB4|phagocytose · burst","fG","","Chemotaxis and killing","It follows a chemical gradient to the microbe, engulfs it and kills it with the respiratory burst."]]),
lab:{t:"Acute appendicitis",intro:"An appendix removed from a 14-year-old with right-lower-quadrant pain. Look at the muscular wall.",
svg:H.svg("Drawing of appendix wall with neutrophils between muscle fibres and a congested vessel",H.bg()+
Array.from({length:7},(_,r)=>`<path d="M0 ${30+r*30} C90 ${22+r*30} 270 ${38+r*30} 360 ${30+r*30}" stroke="#ee9bb7" stroke-width="18" fill="none"/>`).join("")+
H.scatter(90,10,20,340,200,3.2,C.nucD,3)+H.scatter(40,10,20,340,200,1.6,"#7a4b9b",11)+H.vessel(280,60,24,{inside:"#fff"})+H.rbc([[272,56],[284,62],[278,70],[288,52],[268,66]])+
`<path d="M0 220 h360 v20 h-360z" fill="#f4d4e0"/>`+pin(60,40,1,74,30,"neutrophils in muscle")+pin(282,92,2,268,104,"congested vessel","end")+pin(150,140,3,164,150,"smooth muscle fibre")+pin(40,226,4,56,232,"serosa with fibrin")),
cap:"Schematic drawing. Neutrophils (small dark multilobed nuclei) infiltrate the muscularis propria.",
marks:[["1","Neutrophils","Polymorphonuclear cells with lobed nuclei. Neutrophils in the muscularis propria define acute appendicitis."],["2","Congested vessel","Dilated and packed with red cells: vasodilation and stasis."],["3","Smooth muscle","The muscular wall of the appendix."],["4","Serosa","Covered by fibrin and neutrophils when inflammation reaches the surface (periappendicitis)."]],
qs:[{q:"Which cell dominates this infiltrate?",o:["Neutrophil","Lymphocyte","Plasma cell","Eosinophil","Macrophage"],a:0,e:"Acute inflammation in its first 6–24 hours is dominated by neutrophils."},
{q:"Which molecule mediates tight adhesion of these cells to the endothelium?",o:["Integrins (CD18) binding ICAM-1","E-selectin","PECAM-1","Histamine","Sialyl-Lewis X"],a:0,e:"Rolling uses selectins; firm adhesion uses β2 integrins binding ICAM-1."},
{q:"If untreated, which complication is most likely?",o:["Perforation with peritonitis or abscess","Granuloma formation","Amyloidosis","Metaplasia","Calcification"],a:0,e:"Ongoing acute inflammation causes necrosis of the wall, perforation, and spread of infection."}]},
rounds:{t:"Pediatric ward: an infant with no pus",intro:"You're on the pediatric infectious-diseases service.",
steps:[{h:"Presentation",html:"<p>A 4-month-old boy has his third skin infection. The umbilical stump didn't fall off until day 35. The current infection is a red, swollen area on his thigh, but there is no pus. WBC is 38,000/µL with 85% neutrophils.</p>"},
{h:"Puzzle",html:"<p>The resident notes: \"Lots of neutrophils in the blood, none in the tissue.\"</p>",
ask:{q:"Which step of neutrophil recruitment is most likely defective?",o:["Tight adhesion through CD18 integrins","Production in the bone marrow","Respiratory burst","Lysosome fusion","Rolling through E-selectin"],a:0,e:"Leukocyte adhesion deficiency type 1: without β2 integrins neutrophils can't stick and leave the vessel, so they pile up in blood and no pus forms. Delayed cord separation is a classic clue."}},
{h:"Confirmation",html:"<p>Flow cytometry shows absent CD18 on neutrophils.</p>",
ask:{q:"What is the definitive treatment?",o:["Hematopoietic stem cell transplant","Lifelong IFN-γ","Splenectomy","IVIG every month","Corticosteroids"],a:0,e:"Severe LAD1 is fatal without a stem cell transplant. IFN-γ helps chronic granulomatous disease."}},
{h:"Compare",html:"<p>The attending contrasts him with a child in the next room who has recurrent <i>S. aureus</i> abscesses and an <i>Aspergillus</i> pneumonia, with plenty of pus.</p>",
ask:{q:"That child's dihydrorhodamine (DHR) test is abnormal. Which enzyme is missing?",o:["NADPH oxidase","Myeloperoxidase","Catalase","Superoxide dismutase","LYST"],a:0,e:"Chronic granulomatous disease: neutrophils arrive and engulf microbes but can't produce the respiratory burst. Catalase-positive organisms destroy their own H₂O₂, so the cell has none to borrow."}}],
pearl:"No pus despite neutrophilia → adhesion defect. Pus and abscesses with catalase-positive organisms → killing defect (CGD). Giant granules and albinism → Chédiak–Higashi."},
quiz:[
{q:"Redness and heat in acute inflammation are mainly caused by:",o:["Arteriolar vasodilation","Increased vascular permeability","Neutrophil migration","Fibrosis","Lymphatic obstruction"],a:0,e:"Vasodilation (histamine, NO, prostaglandins) increases blood flow: rubor and calor."},
{q:"Increased permeability in acute inflammation occurs mainly in:",o:["Post-capillary venules","Arterioles","Large arteries","Lymphatics","Capillaries of the brain"],a:0,e:"Endothelial contraction in post-capillary venules opens gaps."},
{q:"Pleural fluid with protein 4.5 g/dL, many neutrophils and specific gravity 1.026 is:",o:["Exudate","Transudate","Lymph","Plasma ultrafiltrate","Normal pleural fluid"],a:0,e:"High protein, high cell count and high specific gravity indicate an inflammatory exudate."},
{q:"Rolling of leukocytes depends on:",o:["Selectins","Integrins","PECAM-1","Immunoglobulins","Collagen"],a:0,e:"Selectins (E, P, L) and sialyl-Lewis X carbohydrates mediate weak rolling contacts."},
{q:"Which pair are potent neutrophil chemoattractants?",o:["C5a and IL-8","Histamine and serotonin","IL-4 and IL-5","IgE and IgA","Bradykinin and NO"],a:0,e:"C5a, IL-8, LTB4 and bacterial fMLP attract neutrophils."},
{q:"Myeloperoxidase converts H₂O₂ and Cl⁻ into:",o:["Hypochlorous acid","Superoxide","Nitric oxide","Hydroxyl radical","Water"],a:0,e:"HOCl (bleach) is the most potent bactericidal product of neutrophils."},
{q:"A child with recurrent S. aureus and Aspergillus infections and an abnormal DHR test has a defect in:",o:["NADPH oxidase","CD18","LYST","Fas","Complement C1 inhibitor"],a:0,e:"Chronic granulomatous disease."},
{q:"Giant cytoplasmic granules in neutrophils, partial albinism and recurrent infections suggest:",o:["Chédiak–Higashi syndrome","LAD type 1","CGD","Bruton agammaglobulinemia","DiGeorge syndrome"],a:0,e:"LYST mutation impairs lysosome trafficking."},
{q:"Which cytokines upregulate ICAM-1 and E-selectin on endothelium?",o:["IL-1 and TNF","IL-4 and IL-13","IL-10 and TGF-β","IL-2 and IFN-γ","IL-5 and IL-3"],a:0,e:"IL-1 and TNF activate endothelium within hours."},
{q:"Which receptor recognises bacterial lipopolysaccharide?",o:["TLR4","TLR3","NOD2","Fc-ε receptor","CD4"],a:0,e:"TLR4 with CD14 senses LPS of gram-negative bacteria."}],
cases:[
{stem:`A 22-year-old woman cuts her finger on a kitchen knife. Within 24 hours the finger is red, hot, swollen and throbbing. Fluid expressed from the wound is cloudy and yellow. Gram stain shows gram-positive cocci in clusters and many cells with multilobed nuclei.`,
q:"Which cells arrived first and dominate the fluid?",o:["Neutrophils","Monocytes","Lymphocytes","Plasma cells","Eosinophils"],a:0,
why:["Correct. Neutrophils dominate the first 6–24 hours; pus is neutrophils, debris and fluid.","Monocytes/macrophages dominate after 24–48 hours.","Lymphocytes mark chronic or viral inflammation.","Plasma cells indicate chronic inflammation.","Eosinophils suggest allergy or parasites."],
take:"Acute bacterial infection → neutrophils within hours → pus. Later, macrophages take over."},
{stem:`A 3-year-old boy has had recurrent liver abscesses and lymphadenitis caused by Staphylococcus aureus and one episode of Serratia pneumonia. A lymph node biopsy shows granulomas. Neutrophil counts are normal, and his neutrophils migrate normally toward chemoattractants.`,
q:"Which test result would confirm the most likely diagnosis?",o:["Abnormal dihydrorhodamine (DHR) flow cytometry","Absent CD18 on neutrophils","Giant granules on blood smear","Low IgG levels","Absent thymic shadow"],a:0,
why:["Correct. In CGD, neutrophils cannot oxidise DHR because NADPH oxidase is missing.","Absent CD18 = LAD1, with no pus and no granulomas.","Giant granules = Chédiak–Higashi.","Low IgG suggests antibody deficiency, with sinopulmonary infections by encapsulated bacteria.","Absent thymus = DiGeorge syndrome."],
take:"CGD: catalase-positive organisms, granulomas, abnormal DHR (or nitroblue tetrazolium) test. Treat with prophylactic TMP-SMX, itraconazole and IFN-γ."},
{stem:`A 65-year-old man has worsening shortness of breath. He has a history of heart failure with an ejection fraction of 25%. Chest X-ray shows bilateral pleural effusions. Thoracentesis shows pleural fluid protein 1.4 g/dL (serum 7.0 g/dL), LDH ratio 0.3 and few cells.`,
q:"Which mechanism produced this fluid?",o:["Increased hydrostatic pressure","Increased endothelial permeability","Lymphatic invasion by tumour","Bacterial infection","Neutrophil recruitment"],a:0,
why:["Correct. A low-protein, low-cell transudate from raised venous pressure in heart failure.","Permeability produces a protein-rich exudate.","Malignant effusions are usually exudates.","Infection (parapneumonic) produces an exudate with neutrophils.","Neutrophil recruitment marks an exudate."],
take:"Transudate = pressure or oncotic problem (heart failure, cirrhosis, nephrotic). Exudate = leaky vessels (infection, cancer, inflammation)."}]});

MP.les("p-mediators",{mins:35,
obj:["Name the cell-derived mediators (histamine, prostaglandins, leukotrienes, cytokines) and their main effects.",
"Trace the arachidonic acid pathways and the drugs that block them (NSAIDs, COX-2 inhibitors, steroids, leukotriene antagonists).",
"Describe the three complement pathways and the functions of C3a, C3b, C5a and C5b–9.",
"Explain the systemic acute-phase response: fever, leukocytosis and acute-phase proteins.",
"Describe the four possible outcomes of acute inflammation."],
found:`<h3>Who sends the signals</h3>${T(["Mediator","Source","Main effects"],[["Histamine","Mast cells, basophils, platelets","Vasodilation, venular permeability (immediate)"],["Prostaglandins (PGE₂, PGI₂)","Arachidonic acid via COX","Vasodilation, pain, fever"],["Thromboxane A₂","Platelets (COX-1)","Vasoconstriction, platelet aggregation"],["Leukotrienes B₄","Neutrophils, macrophages","Neutrophil chemotaxis"],["Leukotrienes C₄, D₄, E₄","Mast cells","Bronchospasm, permeability"],["TNF, IL-1","Macrophages","Endothelial activation, fever, acute-phase response"],["IL-6","Macrophages","Liver acute-phase proteins (CRP, fibrinogen, hepcidin)"],["Bradykinin","Plasma kinin system","Pain, permeability, vasodilation"],["NO","Endothelium, macrophages","Vasodilation, microbial killing"]])}
<h3>Arachidonic acid</h3><p>Phospholipase A₂ releases arachidonic acid from membranes. Two enzymes then process it:</p><ul><li><b>Cyclooxygenase (COX)</b> → prostaglandins and thromboxane. Blocked by <b>NSAIDs and aspirin</b> (COX-1 and 2), and selectively by <b>celecoxib</b> (COX-2).</li><li><b>5-lipoxygenase</b> → leukotrienes. Blocked by <b>zileuton</b>; receptors blocked by <b>montelukast</b>.</li><li><b>Glucocorticoids</b> act higher up: they reduce phospholipase A₂ and COX-2 production.</li></ul>
<div class="key"><b>Lipoxins</b> are anti-inflammatory arachidonic acid products that help turn inflammation off.</div>
<h3>Complement</h3><p>Three routes all cleave <b>C3</b>: <b>classical</b> (antibody IgG/IgM + C1), <b>alternative</b> (microbial surfaces, spontaneous), <b>lectin</b> (mannose-binding lectin). Results:</p><ul><li><b>C3a, C5a</b>: anaphylatoxins → mast cell histamine release. C5a also attracts neutrophils.</li><li><b>C3b</b>: opsonin (coats microbes for phagocytosis).</li><li><b>C5b–C9</b>: membrane attack complex punches holes in cells.</li></ul>
<h3>The whole-body response</h3><p>IL-1, TNF and IL-6 cause <b>fever</b> (PGE₂ in the hypothalamus), <b>leukocytosis</b> (often with band forms, the "left shift"), <b>acute-phase proteins</b> (CRP, fibrinogen → high ESR, serum amyloid A, hepcidin), fatigue and anorexia. In severe sepsis, too much TNF causes shock.</p>
<h3>Outcomes</h3><ol><li><b>Resolution</b>: little damage, labile/stable cells regenerate.</li><li><b>Abscess</b>: pyogenic bacteria; pus walled off by fibrosis.</li><li><b>Fibrosis (scar)</b>: much destruction, or permanent cells.</li><li><b>Chronic inflammation</b>: the agent persists.</li></ol>`,
usmle:`<div class="hy"><h3>Complement deficiencies</h3>${T(["Deficiency","Result"],[["C1 inhibitor","Hereditary angioedema (excess bradykinin; ACE inhibitors contraindicated)"],["C3","Severe recurrent pyogenic infection, immune-complex disease"],["C5–C9","Recurrent Neisseria infection"],["C1q, C2, C4","SLE-like disease"],["DAF (CD55) / CD59","Paroxysmal nocturnal hemoglobinuria"]])}
<ul><li>Aspirin irreversibly acetylates COX → no thromboxane for the platelet's life (7–10 days).</li><li>ESR rises because fibrinogen makes red cells stack (rouleaux).</li><li>Hepcidin (IL-6 induced) traps iron → anemia of chronic disease.</li><li>Pain: bradykinin and PGE₂. Fever: IL-1/TNF → PGE₂ → hypothalamic set point (antipyretics block COX).</li><li>Mast cell degranulation triggers: IgE cross-linking, C3a/C5a, trauma, cold, heat.</li></ul></div>`,
flow:F("From membrane lipid to inflammation",[
["Phospholipid","cell membrane","fN","","Membrane phospholipids","Cell injury activates phospholipase A₂, which steroids inhibit."],
["Arachidonic acid","released by PLA₂","fY","","Arachidonic acid","Free arachidonic acid is the substrate for two enzyme families."],
["COX-1 / COX-2","NSAIDs block|celecoxib: COX-2","fO","","Cyclooxygenase","COX makes prostaglandin H₂, the parent of prostaglandins and thromboxane."],
["PGE₂ · PGI₂ · TXA₂","pain · fever|vasodilation · clotting","fR","","Prostanoids","PGE₂ causes pain and fever; PGI₂ dilates vessels; TXA₂ aggregates platelets."],
["5-lipoxygenase","zileuton blocks","fP","","5-lipoxygenase","The other branch makes leukotrienes."],
["Leukotrienes","LTB₄: chemotaxis|LTC₄–E₄: bronchospasm","fB","","Leukotrienes","LTB₄ attracts neutrophils; LTC₄, D₄, E₄ constrict bronchi (montelukast blocks the receptor)."]]),
lab:{t:"Lung abscess",intro:"Tissue from the edge of a lung abscess in a man who aspirated while intoxicated.",
svg:H.svg("Drawing of an abscess with central pus, a rim of granulation tissue and fibrosis",H.bg()+`<circle cx="160" cy="120" r="88" fill="#f6c9d9"/><circle cx="160" cy="120" r="64" fill="#eec2d4"/><circle cx="160" cy="120" r="50" fill="#f9ecf2"/>`+
H.scatter(120,115,75,90,90,2.6,C.nucD,5)+H.scatter(50,104,64,112,112,1.2,"#9b6bb8",9)+
Array.from({length:10},(_,i)=>{const a=i/10*Math.PI*2;return `<path d="M${(160+56*Math.cos(a)).toFixed(0)} ${(120+56*Math.sin(a)).toFixed(0)} L${(160+80*Math.cos(a+.1)).toFixed(0)} ${(120+80*Math.sin(a+.1)).toFixed(0)}" stroke="#e0566f" stroke-width="3"/>`}).join("")+
Array.from({length:6},(_,i)=>`<path d="M${250+i*16} 30 L${262+i*16} 220" stroke="#f0d3de" stroke-width="6"/>`).join("")+H.cells(266,40,3,4,30,40,()=>({fill:"#f8dbe6",nr:3}))+
pin(160,120,1,174,116,"pus: neutrophils + debris")+pin(110,176,2,124,206,"granulation tissue")+pin(236,128,3,230,152,"fibrous wall","end")+pin(300,60,4,312,40,"lung","end")),
cap:"Schematic drawing. A cavity of pus surrounded by new capillaries, then collagen.",
marks:[["1","Pus","Liquefactive necrosis: living and dead neutrophils, bacteria and debris."],["2","Granulation tissue","New capillaries and fibroblasts trying to wall off the infection."],["3","Fibrous capsule","Collagen laid down around the abscess."],["4","Adjacent lung","Alveoli, often with organising pneumonia."]],
qs:[{q:"Which type of necrosis is present in the centre?",o:["Liquefactive","Coagulative","Caseous","Fibrinoid","Fat"],a:0,e:"Neutrophil enzymes liquefy the tissue, forming pus."},
{q:"Which outcome of acute inflammation does this represent?",o:["Abscess formation","Complete resolution","Granulomatous inflammation","Metaplasia","Amyloidosis"],a:0,e:"Pyogenic infection that isn't cleared is walled off as an abscess."},
{q:"Why do antibiotics alone often fail to cure an abscess?",o:["The fibrous wall and pus limit drug penetration, so drainage is needed","Abscess bacteria are always resistant","Antibiotics kill neutrophils","Pus inactivates all antibiotics","Abscesses are sterile"],a:0,e:"Poor blood supply to the centre and the capsule limit antibiotic delivery; large abscesses usually need drainage."}]},
rounds:{t:"Clinic: swelling with no hives",intro:"You're in the allergy and immunology clinic.",
steps:[{h:"Presentation",html:"<p>A 25-year-old woman has had episodes of painless swelling of her lips, hands and once her larynx since adolescence. There is no itch and no hives. Antihistamines don't help. Her father had similar attacks. A dental extraction triggered the last one.</p>"},
{h:"Mechanism",html:"<p>C4 is low between attacks.</p>",
ask:{q:"Which protein is most likely deficient?",o:["C1 esterase inhibitor","C3","C5","Decay-accelerating factor","Mannose-binding lectin"],a:0,e:"Hereditary angioedema: without C1 inhibitor, complement and the kallikrein system run unchecked. C4 is consumed."}},
{h:"Mediator",html:"<p>The attending asks why antihistamines failed.</p>",
ask:{q:"Which mediator causes the swelling?",o:["Bradykinin","Histamine","Leukotriene B₄","Thromboxane A₂","IL-6"],a:0,e:"C1 inhibitor also controls kallikrein. Excess kallikrein makes bradykinin, which increases vascular permeability."}},
{h:"Medication safety",html:"<p>She's later diagnosed with hypertension.</p>",
ask:{q:"Which drug class must she avoid?",o:["ACE inhibitors","Thiazides","Calcium channel blockers","Beta blockers","ARBs are equally risky as ACE inhibitors"],a:0,e:"ACE breaks down bradykinin; ACE inhibitors raise bradykinin and can trigger fatal laryngeal swelling."}}],
pearl:"Swelling without itch or hives that doesn't respond to antihistamines points to bradykinin, not histamine: think hereditary angioedema or ACE-inhibitor angioedema."},
quiz:[
{q:"Which mediator causes the immediate, transient increase in vascular permeability?",o:["Histamine","Leukotriene B₄","IL-6","TGF-β","Thromboxane A₂"],a:0,e:"Preformed histamine from mast cells acts within seconds."},
{q:"Aspirin reduces fever by inhibiting synthesis of:",o:["Prostaglandin E₂","Histamine","Leukotriene D₄","Bradykinin","IL-1"],a:0,e:"IL-1 and TNF cause the hypothalamus to make PGE₂; COX inhibition prevents it."},
{q:"Which drug blocks 5-lipoxygenase?",o:["Zileuton","Montelukast","Celecoxib","Ibuprofen","Prednisone"],a:0,e:"Zileuton blocks 5-LOX; montelukast blocks the CysLT1 receptor."},
{q:"Glucocorticoids inhibit inflammation partly by reducing activity of:",o:["Phospholipase A₂","Thromboxane synthase only","Lipoxin","Complement C9","Catalase"],a:0,e:"Steroids induce annexin A1 (lipocortin) and reduce COX-2 and cytokine transcription."},
{q:"The major opsonin of the complement system is:",o:["C3b","C5a","C3a","C9","C1q"],a:0,e:"C3b coats microbes for phagocytosis (with IgG)."},
{q:"Recurrent Neisseria meningitidis infections suggest deficiency of:",o:["C5–C9","C1 inhibitor","C3a","DAF","Factor XII"],a:0,e:"The membrane attack complex is needed to kill Neisseria."},
{q:"Which cytokine induces the liver to make CRP and hepcidin?",o:["IL-6","IL-4","IL-10","IL-2","IL-5"],a:0,e:"IL-6 drives the acute-phase protein response."},
{q:"An elevated ESR is mainly due to increased plasma:",o:["Fibrinogen","Albumin","Ferritin","Transferrin","Immunoglobulin A"],a:0,e:"Fibrinogen promotes rouleaux, so red cells settle faster."},
{q:"Thromboxane A₂ is produced mainly by:",o:["Platelets","Endothelium","Mast cells","Neutrophils","Hepatocytes"],a:0,e:"Platelet COX-1 makes TXA₂, which aggregates platelets and constricts vessels. Endothelium makes PGI₂, which does the opposite."},
{q:"Which outcome is most likely after acute inflammation destroys cardiac muscle?",o:["Fibrosis (scar)","Complete regeneration","Abscess","Metaplasia","Granuloma"],a:0,e:"Permanent cells cannot regenerate, so the area heals by scar."}],
cases:[
{stem:`A 30-year-old woman with asthma develops wheezing, nasal congestion and flushing 1 hour after taking aspirin for a headache. She has nasal polyps.`,
q:"Which mechanism best explains her reaction?",o:["COX inhibition shunts arachidonic acid toward leukotriene production","IgE-mediated release of histamine","Complement activation by immune complexes","Inhibition of phospholipase A₂","Excess bradykinin from ACE inhibition"],a:0,
why:["Correct. Aspirin-exacerbated respiratory disease: with COX blocked, more arachidonic acid goes to 5-lipoxygenase, producing bronchoconstricting leukotrienes.","It is not an IgE allergy.","No immune complexes are involved.","Aspirin doesn't block PLA₂; steroids do.","Bradykinin excess comes from ACE inhibitors."],
take:"Samter triad: asthma, nasal polyps, aspirin sensitivity. Leukotriene modifiers can help."},
{stem:`A 70-year-old man is admitted with pneumonia. Temperature is 39.4°C. WBC is 19,000/µL with 15% band forms. CRP is 210 mg/L and ESR is 85 mm/h. Hemoglobin is 11.2 g/dL with low serum iron and high ferritin.`,
q:"Which cytokine is most directly responsible for the high CRP and low serum iron?",o:["IL-6","IL-4","IL-10","IL-2","IFN-α"],a:0,
why:["Correct. IL-6 drives the liver to make CRP, fibrinogen and hepcidin; hepcidin traps iron in macrophages.","IL-4 drives Th2 and IgE responses.","IL-10 is anti-inflammatory.","IL-2 drives T-cell growth.","IFN-α is antiviral."],
take:"Acute-phase response: fever (IL-1/TNF via PGE₂), neutrophilia with left shift, CRP and hepcidin (IL-6)."},
{stem:`A 32-year-old woman has episodes of dark urine in the morning, fatigue, and a recent hepatic vein thrombosis. Hemoglobin is 8.9 g/dL, LDH is high, haptoglobin is low and the Coombs test is negative.`,
q:"Deficiency of which surface proteins is most likely?",o:["CD55 (DAF) and CD59","C1 inhibitor","CD18","C3","Factor H in plasma"],a:0,
why:["Correct. In PNH, a PIGA mutation prevents GPI anchors, so DAF and CD59 are missing and complement lyses red cells.","C1 inhibitor deficiency causes angioedema.","CD18 deficiency causes LAD1.","C3 deficiency causes infections.","Factor H defects cause atypical HUS."],
take:"Complement regulators protect our own cells. Losing CD55/CD59 → intravascular hemolysis and thrombosis (PNH); treated with eculizumab."}]});

MP.les("p-chronic",{mins:35,
obj:["Define chronic inflammation and list its causes.",
"Describe the roles of M1 and M2 macrophages, lymphocytes and plasma cells.",
"Define a granuloma and describe its components, including epithelioid histiocytes and giant cells.",
"Distinguish caseating from non-caseating granulomas and list the diseases causing each.",
"Explain the role of Th1 cells, IFN-γ and TNF in granuloma formation and why anti-TNF therapy reactivates TB."],
found:`<h3>Inflammation that doesn't stop</h3><p><b>Chronic inflammation</b> lasts weeks to years. Active inflammation, tissue destruction and attempts at repair go on at the same time. Causes:</p><ul><li><b>Persistent infection</b>: TB, Treponema, fungi, viruses.</li><li><b>Prolonged exposure to toxins</b>: silica, asbestos, lipids (atherosclerosis).</li><li><b>Autoimmunity and hypersensitivity</b>: rheumatoid arthritis, IBD, asthma.</li></ul>
<h3>The cells</h3>${T(["Cell","Role"],[["Macrophage","Central cell. M1 (classical, activated by IFN-γ): kills microbes, drives inflammation. M2 (alternative, IL-4/IL-13): repair and fibrosis (TGF-β)"],["T lymphocytes","Th1 (IFN-γ) activate macrophages; Th17 recruit neutrophils; Th2 recruit eosinophils"],["B cells / plasma cells","Make antibody; plasma cells have a clock-face nucleus"],["Eosinophils","Parasites and allergy (major basic protein)"],["Mast cells","Both acute and chronic"]])}
<h3>Granulomatous inflammation</h3><p>A <b>granuloma</b> is a small collection of <b>activated macrophages called epithelioid histiocytes</b> (pink, abundant cytoplasm, look like epithelium), often with <b>multinucleated giant cells</b> and surrounded by a cuff of lymphocytes. It forms when the body can't eliminate something and walls it off.</p>
<p>How it forms: a macrophage presents antigen on MHC II → CD4⁺ T cells become <b>Th1</b> (driven by <b>IL-12</b>) → Th1 cells release <b>IFN-γ</b> → macrophages turn into epithelioid cells and fuse into giant cells; <b>TNF</b> keeps the granuloma together.</p>
${T(["Caseating (necrotic centre)","Non-caseating"],[["Tuberculosis","Sarcoidosis"],["Fungi: histoplasmosis, coccidioidomycosis, blastomycosis","Crohn disease"],["","Foreign bodies (sutures, talc)"],["","Berylliosis, cat-scratch disease (stellate), leprosy (tuberculoid), syphilis (gumma: often necrotic)"]])}
<div class="key"><b>Giant cells:</b> Langhans type (nuclei in a horseshoe at the edge) in TB and sarcoid; foreign-body type (nuclei scattered) around foreign material.</div>`,
usmle:`<div class="hy"><ul><li><b>Anti-TNF drugs</b> (infliximab, adalimumab) dissolve granulomas → latent TB reactivates. Screen with IGRA or PPD before starting.</li>
<li><b>Sarcoidosis</b>: African-American women, bilateral hilar lymphadenopathy, erythema nodosum, high ACE, hypercalcemia (granuloma 1α-hydroxylase makes calcitriol), asteroid and Schaumann bodies, CD4:CD8 high in BAL.</li>
<li><b>IL-12 / IFN-γ receptor defects</b> → disseminated mycobacterial infections (e.g. after BCG).</li>
<li>Hypercalcemia in TB, sarcoidosis and some lymphomas: macrophage 1α-hydroxylase.</li>
<li>Plasma cells: Russell bodies (Ig), clock-face chromatin, perinuclear halo (Golgi).</li>
<li>Cat-scratch disease (Bartonella): stellate necrotising granulomas with neutrophils.</li></ul></div>`,
flow:F("How a granuloma forms",[
["Macrophage eats","persistent antigen|e.g. M. tuberculosis","fB","","Antigen persists","A macrophage engulfs a microbe it cannot kill."],
["Presents on MHC II","IL-12 →","fP","","Presentation","It presents antigen to CD4⁺ T cells and secretes IL-12."],
["Th1 cell","releases IFN-γ","fO","","Th1 response","IL-12 drives Th1 differentiation; Th1 cells release IFN-γ."],
["Epithelioid cells","activated|macrophages","fK","","Epithelioid transformation","IFN-γ activates macrophages, which become large epithelioid histiocytes."],
["Giant cells","macrophages fuse","fR","","Fusion","Some fuse into multinucleated Langhans giant cells."],
["Granuloma","TNF holds it|together","fG","","A walled-off granuloma","A ball of epithelioid cells and giant cells ringed by lymphocytes contains the infection; TNF maintains it."]]),
lab:{t:"Tuberculosis: caseating granuloma",intro:"A lymph node from a patient with fever, night sweats and weight loss.",
svg:H.svg("Drawing of a granuloma with a caseous centre, epithelioid histiocytes, a Langhans giant cell and lymphocyte cuff",H.bg()+`<circle cx="170" cy="120" r="104" fill="#f3d0dd"/>`+H.scatter(160,70,20,200,200,2.8,C.nucD,21)+`<circle cx="170" cy="120" r="78" fill="#f4b5ca"/>`+
Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2,r=62;return `<ellipse cx="${(170+r*Math.cos(a)).toFixed(0)}" cy="${(120+r*Math.sin(a)).toFixed(0)}" rx="7" ry="2.4" transform="rotate(${(a*180/Math.PI+90).toFixed(0)} ${(170+r*Math.cos(a)).toFixed(0)} ${(120+r*Math.sin(a)).toFixed(0)})" fill="#7a5aa0"/>`}).join("")+
`<circle cx="170" cy="120" r="44" fill="#f7e3ea"/><circle cx="170" cy="120" r="40" fill="#efd6df" opacity=".9"/>`+H.scatter(20,140,95,60,50,1.4,"#b89ac9",4)+
`<g transform="translate(236 74)"><circle r="18" fill="#f1b3c8" stroke="#c07895"/>${Array.from({length:9},(_,i)=>{const a=Math.PI*(0.25+i/8*1.5);return `<ellipse cx="${(14*Math.cos(a)).toFixed(1)}" cy="${(14*Math.sin(a)).toFixed(1)}" rx="3" ry="2" fill="${C.nuc}"/>`}).join("")}</g>`+
pin(170,120,1,184,124,"caseous necrosis")+pin(112,80,2,48,62,"epithelioid histiocytes")+pin(258,74,3,350,50,"Langhans giant cell","end")+pin(80,196,4,94,224,"lymphocyte cuff")),
cap:"Schematic drawing. Amorphous pink centre, a ring of elongated macrophages, a giant cell with peripheral nuclei, and lymphocytes outside.",
marks:[["1","Caseous necrosis","Amorphous, granular, cheese-like debris with no cell outlines."],["2","Epithelioid histiocytes","Activated macrophages with elongated slipper-shaped nuclei and pink cytoplasm."],["3","Langhans giant cell","Fused macrophages with nuclei in a horseshoe at the periphery."],["4","Lymphocyte cuff","CD4⁺ Th1 cells and others."]],
qs:[{q:"Which cytokine converts macrophages into the cells at structure 2?",o:["IFN-γ","IL-4","IL-10","IL-5","TGF-β"],a:0,e:"Th1-derived IFN-γ activates macrophages into epithelioid histiocytes."},
{q:"Which stain would best show the organism?",o:["Ziehl–Neelsen (acid-fast)","Gram stain","Congo red","Prussian blue","PAS"],a:0,e:"Mycobacteria have mycolic acid–rich walls and stain acid-fast."},
{q:"Which disease typically produces non-caseating granulomas?",o:["Sarcoidosis","Tuberculosis","Histoplasmosis","Coccidioidomycosis","Blastomycosis"],a:0,e:"Sarcoidosis, Crohn disease and foreign bodies typically form non-caseating granulomas."}]},
rounds:{t:"Rheumatology clinic: before starting a biologic",intro:"You're with a rheumatology fellow.",
steps:[{h:"Presentation",html:"<p>A 52-year-old woman born in the Philippines has severe rheumatoid arthritis not controlled on methotrexate. The fellow plans to add infliximab, an anti-TNF antibody.</p>"},
{h:"Screening",html:"<p>The fellow orders an interferon-γ release assay first.</p>",
ask:{q:"Why?",o:["TNF maintains granulomas; blocking it can reactivate latent TB","Infliximab causes false-positive TB tests","TB makes infliximab ineffective","The IGRA measures infliximab levels","IGRA screens for hepatitis B"],a:0,e:"TNF holds granulomas together. Anti-TNF therapy can dissolve them, releasing dormant mycobacteria."}},
{h:"Result",html:"<p>The IGRA is positive. Chest X-ray shows a small calcified nodule in the right lower lobe with a calcified hilar node.</p>",
ask:{q:"What is this X-ray finding?",o:["Ghon complex from primary TB","Sarcoid bilateral hilar lymphadenopathy","Lung cancer","Asbestos plaque","Active cavitary TB"],a:0,e:"A calcified subpleural focus plus a calcified hilar node is a healed Ghon complex (the Ranke complex), marking primary infection."}},
{h:"Plan",html:"<p>She has no symptoms and sputum is negative.</p>",
ask:{q:"What should be done before infliximab?",o:["Treat latent TB (e.g. rifampin for 4 months or isoniazid-based regimen)","Start full four-drug TB therapy for 6 months","Never use infliximab","Give BCG vaccine","Nothing; proceed"],a:0,e:"Latent TB is treated before (or with) starting the biologic, to prevent reactivation."}}],
pearl:"Granulomas are a truce, not a victory. Anything that weakens Th1 or TNF (anti-TNF drugs, HIV, steroids, age) can let the organism escape."},
quiz:[
{q:"The dominant cell of chronic inflammation is the:",o:["Macrophage","Neutrophil","Eosinophil","Basophil","Platelet"],a:0,e:"Macrophages, with lymphocytes and plasma cells."},
{q:"Epithelioid histiocytes are:",o:["Activated macrophages","Epithelial cells","Fibroblasts","Plasma cells","Endothelial cells"],a:0,e:"IFN-γ–activated macrophages with abundant pink cytoplasm."},
{q:"Which cytokine drives differentiation of CD4⁺ cells into Th1 cells?",o:["IL-12","IL-4","IL-5","IL-10","IL-17"],a:0,e:"Macrophage IL-12 drives Th1 differentiation."},
{q:"Caseating granulomas are typical of:",o:["Tuberculosis","Sarcoidosis","Crohn disease","Berylliosis","Foreign body reaction"],a:0,e:"Caseous necrosis = TB and systemic fungi."},
{q:"Hypercalcemia in sarcoidosis is due to:",o:["1α-hydroxylase activity in macrophages","PTH secretion by granulomas","Bone metastases","Vitamin D deficiency","Excess calcium intake"],a:0,e:"Activated macrophages convert 25-OH vitamin D to calcitriol."},
{q:"Which drug class most increases the risk of reactivating latent TB?",o:["TNF-α inhibitors","ACE inhibitors","Statins","Proton pump inhibitors","Loop diuretics"],a:0,e:"TNF maintains granulomas."},
{q:"Clock-face chromatin and a perinuclear clear zone describe:",o:["Plasma cells","Neutrophils","Eosinophils","Mast cells","Epithelioid cells"],a:0,e:"The clear zone is the Golgi, busy making antibody."},
{q:"Which macrophage type promotes tissue repair and fibrosis?",o:["M2 (alternatively activated)","M1 (classically activated)","Langhans giant cell","Kupffer cell only","Osteoclast"],a:0,e:"IL-4/IL-13 induce M2 macrophages, which secrete TGF-β and growth factors."},
{q:"Stellate necrotising granulomas in an axillary lymph node after a cat scratch suggest:",o:["Bartonella henselae","Mycobacterium tuberculosis","Sarcoidosis","Toxoplasma","Histoplasma"],a:0,e:"Cat-scratch disease produces stellate necrotising granulomas with neutrophils."},
{q:"Granulomas form when:",o:["The body cannot eliminate an agent and walls it off","Neutrophils kill bacteria quickly","Antibodies neutralise a toxin","Mast cells degranulate","Platelets aggregate"],a:0,e:"Granulomas contain persistent agents that resist degradation."}],
cases:[
{stem:`A 34-year-old African-American woman has a dry cough, painful red nodules on her shins and blurred vision. Chest X-ray shows bilateral hilar lymphadenopathy. Serum calcium is 11.6 mg/dL and ACE is raised. Transbronchial biopsy shows tight granulomas without necrosis; stains for acid-fast bacilli and fungi are negative.`,
q:"What is the most likely diagnosis?",o:["Sarcoidosis","Tuberculosis","Histoplasmosis","Lymphoma","Berylliosis"],a:0,
why:["Correct. Non-caseating granulomas, bilateral hilar nodes, erythema nodosum, uveitis, hypercalcemia and raised ACE.","TB granulomas usually caseate and stains may show AFB.","Histoplasmosis granulomas often caseate; the patient's features fit sarcoid better.","Lymphoma doesn't produce granulomas with these features.","Berylliosis needs occupational exposure (aerospace, electronics)."],
take:"Sarcoidosis is a diagnosis of exclusion: non-caseating granulomas plus a typical clinical picture, after ruling out infection."},
{stem:`A 6-month-old girl develops disseminated infection with Mycobacterium bovis after BCG vaccination. She also had Salmonella bacteremia. Her neutrophil oxidative burst is normal.`,
q:"A defect in which pathway is most likely?",o:["IL-12 / IFN-γ axis","NADPH oxidase","Complement C5–C9","CD18 integrins","BTK (B-cell development)"],a:0,
why:["Correct. Mendelian susceptibility to mycobacterial disease: without IL-12/IFN-γ signalling, macrophages can't be activated to kill intracellular organisms.","Her oxidative burst is normal, so not CGD.","Terminal complement deficiency causes Neisseria infections.","CD18 defects cause LAD1.","BTK defects cause low antibodies and bacterial sinopulmonary infections."],
take:"Defenses against intracellular bacteria depend on Th1 → IFN-γ → activated macrophages. Defects cause mycobacterial and Salmonella infections."},
{stem:`A 60-year-old man who had abdominal surgery 2 years ago has a firm nodule in his scar. Excision shows multinucleated giant cells with randomly scattered nuclei surrounding refractile material that is birefringent under polarised light.`,
q:"What is the cause of the nodule?",o:["Foreign-body granuloma around suture material","Tuberculosis","Recurrent carcinoma","Keloid","Sarcoidosis"],a:0,
why:["Correct. Foreign-body giant cells (scattered nuclei) around polarisable material such as suture.","TB granulomas contain Langhans cells and caseation.","There are no malignant cells.","A keloid is excess collagen, not giant cells.","Sarcoid granulomas lack foreign material."],
take:"Foreign-body granulomas form around indigestible material: sutures, talc (injected drugs), splinters. Polarised light shows the material."}]});

MP.les("p-repair",{mins:30,
obj:["Explain how cell type (labile, stable, permanent) decides between regeneration and scar.",
"Describe the steps of repair: hemostasis, inflammation, granulation tissue, collagen deposition and remodelling.",
"Name the key growth factors (PDGF, VEGF, FGF, TGF-β, EGF) and the role of matrix metalloproteinases.",
"Contrast healing by first and second intention and describe wound strength over time.",
"Recognise abnormal repair: dehiscence, hypertrophic scar, keloid, contracture, and the factors that impair healing."],
found:`<h3>Regenerate or scar?</h3><p>After injury, tissue is restored by <b>regeneration</b> (lost cells are replaced by the same type) or <b>repair by scar</b> (connective tissue fills the gap). Regeneration needs (1) cells that can divide and (2) an intact <b>extracellular matrix framework</b>. Labile and stable cells regenerate; permanent cells scar. The liver can regenerate, but if its framework is destroyed repeatedly, it forms cirrhosis.</p>
<h3>Steps of scar formation</h3><ol><li><b>Hemostasis</b>: clot forms a temporary scaffold (minutes).</li><li><b>Inflammation</b>: neutrophils then macrophages clear debris (days 1–3).</li><li><b>Granulation tissue</b> (days 3–5): pink, granular, bleeds easily. Made of <b>new capillaries</b> (angiogenesis, VEGF), <b>fibroblasts</b> and loose matrix with <b>type III collagen</b>.</li><li><b>Collagen deposition</b> (from ~1 week): fibroblasts, stimulated by <b>TGF-β</b>, lay down collagen.</li><li><b>Remodelling</b> (weeks to months): <b>type III collagen is replaced by type I</b>; matrix metalloproteinases (zinc-dependent) reshape the scar; <b>myofibroblasts</b> contract it.</li></ol>
${T(["Growth factor","Main action"],[["PDGF","Attracts and stimulates fibroblasts, smooth muscle cells"],["VEGF","Angiogenesis"],["FGF-2","Angiogenesis, fibroblast growth"],["TGF-β","Fibrosis (collagen synthesis), inhibits MMPs; anti-inflammatory"],["EGF / TGF-α","Epithelial proliferation"]])}
<h3>First vs second intention</h3><p><b>First (primary) intention</b>: a clean surgical incision with edges brought together; little granulation tissue, thin scar. <b>Second intention</b>: a large wound with lost tissue that stays open; lots of granulation tissue, <b>wound contraction</b> by myofibroblasts, and a bigger scar.</p>
<div class="key"><b>Wound strength:</b> about 10% at 1 week (when sutures come out), rising quickly to a plateau of about <b>70–80% of normal by 3 months</b>. A scar never regains full strength.</div>`,
usmle:`<div class="hy"><h3>Impaired or excessive repair</h3>${T(["Problem","Cause or feature"],[["Delayed healing","Infection (most common), diabetes, poor blood supply, malnutrition, glucocorticoids, foreign body, mechanical stress"],["Vitamin C deficiency","No hydroxylation of proline/lysine → weak collagen (scurvy: bleeding gums, poor healing)"],["Zinc deficiency","MMPs need zinc; poor healing, dysgeusia, rash"],["Copper deficiency","Lysyl oxidase needs copper for collagen cross-linking"],["Dehiscence","Wound rupture, often abdominal, from stress (vomiting, coughing, obesity)"],["Hypertrophic scar","Excess type III collagen, stays within wound borders, often regresses"],["Keloid","Excess type I/III collagen extends beyond the wound; more common in people of African descent; earlobes, chest"],["Contracture","Excess contraction, e.g. after burns over joints"]])}
<ul><li>Ehlers–Danlos (collagen defects) and Marfan (fibrillin) affect connective tissue strength.</li><li>Hypertrophic scars and keloids differ by whether they stay within the original wound.</li></ul></div>`,
flow:F("How a wound heals by scar",[
["Clot","fibrin scaffold|platelets: PDGF","fR","","Hemostasis","A fibrin clot plugs the wound; platelets release PDGF and TGF-β."],
["Inflammation","neutrophils → |macrophages","fO","","Inflammation","Neutrophils then macrophages clear debris; macrophages are the source of growth factors."],
["Granulation tissue","VEGF: capillaries|fibroblasts · collagen III","fK","","Granulation tissue","Days 3–5: new leaky capillaries and fibroblasts fill the defect."],
["Collagen","TGF-β → fibroblasts|lay down collagen","fP","","Collagen deposition","Fibroblasts make collagen; vitamin C is needed to hydroxylate it."],
["Remodelling","III → I · MMPs (Zn)|myofibroblasts contract","fB","","Remodelling","Over months, type III collagen is replaced by stronger type I and the scar contracts."],
["Scar","~70–80% strength|at 3 months","fG","","Mature scar","A pale, avascular scar that never regains full strength."]]),
lab:{t:"Granulation tissue, day 5",intro:"The base of a healing pressure ulcer. Identify the components.",
svg:H.svg("Drawing of granulation tissue: vertical new capillaries, plump fibroblasts and scattered inflammatory cells",H.bg("#f6dbe6")+
Array.from({length:8},(_,i)=>`<path d="M${30+i*42} 240 C${24+i*42} 170 ${40+i*42} 90 ${32+i*42} 24" stroke="#fff" stroke-width="7" fill="none"/><path d="M${30+i*42} 240 C${24+i*42} 170 ${40+i*42} 90 ${32+i*42} 24" stroke="#d98aa8" stroke-width="9" fill="none" opacity=".35"/>`).join("")+
Array.from({length:30},(_,i)=>{const x=(i*53)%340+12,y=(i*37)%200+20;return `<ellipse cx="${x}" cy="${y}" rx="8" ry="2.6" fill="#7a5aa0" transform="rotate(${(i*29)%60-30} ${x} ${y})"/>`}).join("")+H.scatter(40,10,10,340,220,2.4,C.nucD,17)+H.rbc([[34,120],[118,60],[200,150],[284,90]])+
`<path d="M0 0 h360 v16 h-360z" fill="#f0c3d3"/>`+H.scatter(30,0,0,360,16,2,C.nucD,2)+
pin(76,140,1,90,146,"new capillary")+pin(160,100,2,174,100,"fibroblasts")+pin(250,200,3,264,210,"inflammatory cells")+pin(330,8,4,320,30,"fibrin and neutrophils","end")),
cap:"Schematic drawing. Capillaries grow vertically toward the surface among plump fibroblasts in loose oedematous matrix.",
marks:[["1","New capillaries","Formed by angiogenesis (VEGF). They're leaky, so granulation tissue is oedematous and bleeds easily."],["2","Fibroblasts","Plump, spindle-shaped; making type III collagen."],["3","Inflammatory cells","Macrophages and lymphocytes; macrophages supply growth factors."],["4","Surface fibrin and neutrophils","The open wound surface."]],
qs:[{q:"Which growth factor mainly drives structure 1?",o:["VEGF","TGF-β","EGF","Erythropoietin","IL-4"],a:0,e:"VEGF drives angiogenesis."},
{q:"Which collagen predominates in early granulation tissue?",o:["Type III","Type I","Type II","Type IV","Type X"],a:0,e:"Type III appears first and is replaced by type I during remodelling."},
{q:"Which deficiency would most impair collagen production here?",o:["Vitamin C","Vitamin D","Vitamin B12","Vitamin K","Iodine"],a:0,e:"Vitamin C is a cofactor for prolyl and lysyl hydroxylases."}]},
rounds:{t:"Surgical ward: the wound that opened",intro:"You're the student on the general surgery team.",
steps:[{h:"Presentation",html:"<p>A 68-year-old woman had a midline laparotomy for bowel obstruction 8 days ago. She has diabetes (HbA1c 10.2%), COPD treated with prednisone, and BMI 41. After a violent coughing fit, pink fluid soaks her dressing and the skin edges separate.</p>"},
{h:"Diagnosis",html:"<p>The resident sees bowel loops beneath the separated fascia.</p>",
ask:{q:"What has happened?",o:["Wound dehiscence","Keloid formation","Contracture","Hypertrophic scar","Healing by first intention"],a:0,e:"Dehiscence is rupture of a wound, often at 5–10 days when strength is lowest, triggered by raised abdominal pressure."}},
{h:"Why now?",html:"<p>The attending asks how strong a wound is at about one week.</p>",
ask:{q:"Best estimate?",o:["About 10% of normal skin","About 50%","About 80%","100%","200%, due to suture support"],a:0,e:"About 10% at one week, rising to 70–80% at three months."}},
{h:"Risk factors",html:"<p>Several of her conditions impaired healing.</p>",
ask:{q:"How do glucocorticoids impair healing?",o:["They suppress inflammation, reducing growth factors and collagen synthesis","They increase angiogenesis excessively","They cause keloids","They deplete vitamin C","They block platelets"],a:0,e:"Steroids reduce macrophage activity and TGF-β-driven collagen synthesis, producing weak scars. Vitamin A can partly counteract this."}}],
pearl:"Most causes of poor healing are systemic: infection, diabetes, steroids, malnutrition and poor perfusion. Optimising them before surgery prevents more dehiscences than any suture technique."},
quiz:[
{q:"Complete regeneration after injury requires:",o:["Cells able to divide and an intact matrix framework","Only permanent cells","Type I collagen deposition","Granuloma formation","Infection"],a:0,e:"Labile or stable cells plus an intact scaffold."},
{q:"Granulation tissue is composed mainly of:",o:["New capillaries and fibroblasts","Granulomas","Dense type I collagen","Neutrophils only","Epithelial cells"],a:0,e:"Named for its granular gross appearance from capillary loops."},
{q:"The main growth factor for collagen synthesis and fibrosis is:",o:["TGF-β","VEGF","EGF","IL-1","Histamine"],a:0,e:"TGF-β stimulates fibroblasts and inhibits MMPs."},
{q:"Matrix metalloproteinases require which metal?",o:["Zinc","Iron","Copper","Magnesium","Selenium"],a:0,e:"Zinc-dependent enzymes remodel matrix."},
{q:"Wound contraction is mediated by:",o:["Myofibroblasts","Neutrophils","Plasma cells","Keratinocytes","Endothelial cells"],a:0,e:"Myofibroblasts contain actin and contract the wound."},
{q:"At 3 months, a skin wound has regained about what share of its original strength?",o:["70–80%","10%","30%","100%","150%"],a:0,e:"It plateaus at around 70–80% and never fully recovers."},
{q:"A raised scar extending beyond the original wound on an earlobe after piercing is a:",o:["Keloid","Hypertrophic scar","Contracture","Dehiscence","Granuloma"],a:0,e:"Keloids grow beyond the wound margin."},
{q:"Bleeding gums and poor wound healing in a man who eats no fruit or vegetables suggests deficiency of:",o:["Vitamin C","Vitamin A","Vitamin E","Niacin","Folate"],a:0,e:"Scurvy: collagen is not hydroxylated, so it is weak."},
{q:"Healing by second intention differs from first intention by having:",o:["More granulation tissue and wound contraction","Less inflammation","No collagen","No epithelialisation","Faster closure"],a:0,e:"Large open defects fill with granulation tissue and contract."},
{q:"Which is the most common cause of delayed wound healing?",o:["Infection","Vitamin C deficiency","Zinc deficiency","Copper deficiency","Ehlers–Danlos syndrome"],a:0,e:"Infection prolongs inflammation and tissue damage."}],
cases:[
{stem:`A 45-year-old man has a myocardial infarction. Eight weeks later, his echocardiogram shows a thin, non-contracting segment of the anterior wall. A biopsy of that area would show dense collagen with few cells.`,
q:"Why did this area heal by scar rather than regeneration?",o:["Cardiac myocytes are permanent cells","The matrix framework was intact","Fibroblasts were absent","Stem cells were overactive","The patient had zinc deficiency"],a:0,
why:["Correct. Cardiac muscle cannot regenerate meaningfully, so the infarct is replaced by collagen.","An intact matrix helps only if cells can divide.","Fibroblasts made the scar.","There is no evidence of excess stem cell activity.","Zinc deficiency would delay healing, not determine scar vs regeneration."],
take:"Permanent cells (heart, neurons) heal by scar. Labile and stable cells can regenerate if the framework survives."},
{stem:`A 23-year-old woman develops a firm, shiny, raised lesion on her chest 6 months after removal of a small mole. The lesion extends well beyond the original 1-cm incision and is itchy. It recurred after a previous excision.`,
q:"Which feature distinguishes this from a hypertrophic scar?",o:["It extends beyond the borders of the original wound","It contains collagen","It is raised","It formed after surgery","It is itchy"],a:0,
why:["Correct. Keloids invade beyond the original wound and often recur after excision; hypertrophic scars stay within it.","Both contain collagen.","Both are raised.","Both can form after surgery.","Both may itch."],
take:"Keloid = beyond the wound, recurs, more common with darker skin; treatments include steroid injection. Hypertrophic scar = within the wound, often regresses."},
{stem:`A 40-year-old man with severe alcohol use disorder and a diet of mostly beer has a leg wound that hasn't healed in 2 months. He has perifollicular haemorrhages, corkscrew hairs and swollen bleeding gums.`,
q:"Which step of collagen synthesis is impaired?",o:["Hydroxylation of proline and lysine residues","Glycosylation of hydroxylysine","Cleavage of procollagen propeptides","Cross-linking by lysyl oxidase","Transcription of collagen genes"],a:0,
why:["Correct. Prolyl and lysyl hydroxylases need vitamin C (ascorbate). Unhydroxylated collagen can't form a stable triple helix.","Glycosylation doesn't depend on vitamin C.","Procollagen peptidase defects cause some Ehlers–Danlos types.","Lysyl oxidase needs copper (Menkes disease).","Transcription is normal."],
take:"Scurvy: vitamin C deficiency → defective hydroxylation → weak collagen → bleeding and poor wound healing."}]});
}
