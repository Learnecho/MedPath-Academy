/* First principles: pathology lesson chains, part 1 (general pathology, vessels, heart, lung, kidney). Block = [title, core idea, link to next (last: Putting it together), real-life example]. */
{
MP.fpl=MP.fpl||{};const L=(k,b)=>{MP.fpl[k]=b};
L("p-apop",[
["Cells can die on purpose","Apoptosis removes unwanted cells quietly, without inflammation.","It is triggered through two main pathways.","A planned retirement rather than an accident."],
["Two pathways","Intrinsic (mitochondrial: BCL-2 family, cytochrome c) and extrinsic (death receptors: Fas, TNF) both activate caspases.","Caspases dismantle the cell in an orderly way.","Two doors leading to the same exit."],
["Orderly breakdown","Cell shrinks, chromatin condenses, fragments into apoptotic bodies eaten by macrophages.","Too little or too much apoptosis causes disease.","Packing up a house neatly before moving."],
["Disease links","Too little: cancer (BCL-2 overexpression); too much: neurodegeneration, ischemic injury. Other death forms (necroptosis, pyroptosis) add inflammation.","Putting it together: trigger → caspases → tidy removal explains why apoptosis causes no inflammation and how cancers escape it.","A demolition crew that never shows up leaves an unsafe building."]]);
L("p-accum",[
["Oxygen can make free radicals","Radiation, reperfusion and toxins create reactive oxygen species that damage lipids, proteins and DNA.","Cells defend with antioxidants; when overwhelmed, damage accumulates.","Rust forming on metal."],
["Accumulations show overload","Fat (steatosis), cholesterol, proteins, glycogen and pigments (lipofuscin, hemosiderin) build up when processing fails.","Calcium can also deposit in tissues.","A warehouse filling with goods it cannot ship."],
["Two kinds of calcification","Dystrophic: in damaged tissue with normal calcium; metastatic: in normal tissue with high calcium or phosphate.","Putting it together: identify what accumulated and why the cell could not process it, and you know the cause.","Scale forming in a damaged pipe versus in hard water everywhere."]]);
L("p-mediators",[
["Chemicals run inflammation","Histamine, prostaglandins, leukotrienes, cytokines, complement and kinins cause the signs of inflammation.","Each mediator has a specific job.","Different staff in an emergency team."],
["Matching mediators to signs","Vasodilation (histamine, PGI₂, NO), leakiness (histamine, leukotrienes), pain (PGE₂, bradykinin), fever (IL-1, TNF, PGE₂).","Knowing the mediator explains drug effects.","Each alarm has its own sound."],
["Drugs block mediators","NSAIDs block prostaglandins, steroids block many, antihistamines block histamine.","Inflammation then resolves, scars, or becomes chronic.","Turning off one alarm at a time."],
["Outcomes","Resolution, abscess, fibrosis or chronic inflammation depending on the cause and the tissue.","Putting it together: mediator → sign → drug target explains clinical inflammation.","The fire goes out, smolders, or leaves a scar."]]);
L("p-chronic",[
["Persistent cause = chronic inflammation","Infections, toxins and autoimmunity that are not cleared keep inflammation going.","The cell types change: lymphocytes, macrophages, plasma cells.","A fire that keeps smoldering."],
["Destruction and repair together","Tissue damage, fibrosis and new vessels occur at the same time.","Some agents provoke a special pattern: granulomas.","Rebuilding while still fighting."],
["Granulomas wall off agents","Activated macrophages (epithelioid cells, giant cells) surround hard-to-kill agents (TB, fungi, foreign bodies, sarcoidosis), driven by Th1 cells and IFN-γ.","Caseating granulomas suggest infection (TB).","Building a wall around a fire that cannot be put out."],
["Clinical links","TNF blockers can reactivate TB because TNF maintains granulomas.","Putting it together: persistent agent → macrophages and T cells → granuloma explains disease and drug risks.","Removing the wall releases the fire."]]);
L("p-repair",[
["Tissue repairs by regeneration or scar","Labile and stable cells can regenerate; permanent cells cannot.","Repair depends on the tissue and its framework.","Replacing tiles versus pouring concrete."],
["Healing steps","Inflammation → granulation tissue (fibroblasts, new vessels) → scar remodeling (collagen III → I).","Wound size and conditions change the process.","Scaffolding, rough work, then finishing."],
["Primary vs secondary intention","Clean, closed wounds heal fast; open wounds need more granulation and contraction.","Many factors delay healing.","Mending a clean cut versus a torn gap."],
["Problems","Infection, diabetes, poor blood supply, steroids, malnutrition; keloids and contractures.","Putting it together: cell type and conditions explain how well a tissue heals.","Bad weather slows a building project."]]);
L("p-edema",[
["Fluid leaves vessels by Starling forces","Hydrostatic pressure pushes out; oncotic pressure pulls in.","Changing either causes edema.","Water escaping a leaky hose."],
["Causes","High venous pressure, low albumin, leaky vessels, blocked lymphatics, sodium retention.","Increased blood in tissue is hyperemia or congestion.","Turning up the pressure or thinning the hose."],
["Hyperemia vs congestion","Hyperemia is active (more arterial inflow, red); congestion is passive (blocked outflow, blue).","Chronic congestion damages organs.","Opening the tap versus blocking the drain."],
["Organ effects","Lung congestion with hemosiderin-laden macrophages; nutmeg liver from right heart failure.","Putting it together: Starling forces and outflow explain edema type and location.","Water collects where the drain is blocked."]]);
L("p-embol",[
["Something travels in the blood","Emboli are clots, fat, air, amniotic fluid or tumor carried downstream.","Where they lodge depends on where they started.","A rock carried by a stream."],
["Pulmonary vs systemic","Venous emboli go to the lungs; left heart and arterial emboli go to the brain, kidneys and limbs.","Blocking an artery causes infarction.","Rocks from different streams land in different lakes."],
["Infarction","Ischemic necrosis; red infarcts in tissues with dual supply or loose tissue, pale in solid organs with end arteries.","Severity depends on speed and collateral supply.","A neighborhood losing its only water main."],
["Outcome factors","Speed of occlusion, collaterals, tissue sensitivity (brain and heart most sensitive).","Putting it together: source → lodging site → tissue response explains embolic disease.","A second water main prevents the shortage."]]);
L("p-shock",[
["Shock is failed perfusion","Oxygen delivery is too low to meet tissue needs.","There are four mechanisms.","A city without supplies."],
["Mechanisms","Hypovolemic (volume), cardiogenic (pump), obstructive (blockage), distributive (vessel dilation: sepsis, anaphylaxis).","The body compensates at first.","Empty tank, broken pump, blocked pipe, leaky pipes."],
["Stages","Compensated → progressive (lactic acidosis, organ failure) → irreversible.","Cell injury then damages organs.","Running on reserves until they run out."],
["Organ damage","Acute tubular necrosis, ARDS, shock liver, DIC.","Putting it together: mechanism → stage → organ injury explains shock and its treatment.","Each district fails as supplies run out."]]);
L("p-onc",[
["Two kinds of cancer genes","Oncogenes accelerate growth when activated; tumor suppressors brake it when present.","Mutations change their function in opposite ways.","Gas pedal and brake."],
["Oncogenes","Gain of function, one hit: RAS, MYC, HER2, BCR-ABL.","Suppressors need both copies lost.","A stuck gas pedal."],
["Tumor suppressors","Loss of function, two hits: RB, TP53, APC, BRCA.","Many hits together produce cancer.","Two broken brakes."],
["Targeted therapy","Drugs target activated oncogenes: imatinib, trastuzumab.","Putting it together: gain vs loss explains inheritance patterns and drug targets.","Fixing the stuck pedal directly."]]);
L("p-hallmarks",[
["Cancer cells gain abilities","Self-sufficient growth, ignoring brakes, avoiding death, endless division, new vessels, invasion, metastasis.","Invasion requires breaking boundaries.","A criminal gaining new skills."],
["Invasion","Loss of E-cadherin, protease digestion of basement membrane, migration.","To grow beyond 1–2 mm, tumors need vessels.","Breaking out of a locked room."],
["Angiogenesis","VEGF stimulates new vessels; anti-VEGF drugs slow growth.","Spread then follows vessels and lymphatics.","Building roads to a new town."],
["Metastasis","Lymphatics (carcinomas), blood (sarcomas), body cavities; organ preference.","Putting it together: each hallmark is a step and a possible drug target.","A gang spreading city by city."]]);
L("p-carcin",[
["Agents damage DNA","Chemicals, radiation and viruses cause mutations.","The immune system can sometimes destroy tumor cells.","A hammer chipping at a wall."],
["Carcinogens","Smoking, aflatoxin, UV, ionizing radiation, HPV, EBV, HBV.","Tumors try to escape immunity.","Specific tools leave specific marks."],
["Tumor immunity","Cytotoxic T cells kill tumor cells; tumors hide with PD-L1; checkpoint inhibitors release the brake.","Tumors also cause effects far away.","Guards who are tricked into looking away."],
["Paraneoplastic syndromes","Hormones and antibodies made by tumors (SIADH, hypercalcemia, Lambert-Eaton).","Putting it together: cause → mutation → immune escape → distant effects.","A criminal's actions felt across town."]]);
L("p-grade",[
["Grade: how abnormal","Grade measures differentiation and mitoses.","Stage measures spread.","How rough the criminal looks."],
["Stage: how far","TNM: tumor size, nodes, metastasis.","Stage predicts outcome better than grade.","How far the criminal has traveled."],
["Tumor markers","PSA, CEA, AFP, CA-125, hCG help diagnosis, monitoring and recurrence detection.","Putting it together: grade, stage and markers together guide treatment and follow-up.","Wanted posters, maps and tracking devices."]]);
L("p-hyper",[
["Immune responses can harm","Hypersensitivity is an excessive or misdirected immune response.","There are four mechanisms.","A security system that overreacts."],
["Types I and II","Type I: IgE and mast cells (anaphylaxis, asthma). Type II: antibodies against cell or tissue antigens (hemolysis, Goodpasture, Graves).","Types III and IV involve complexes and T cells.","Alarm bells versus tagging the wrong person."],
["Types III and IV","Type III: immune complexes deposit (SLE, post-strep GN). Type IV: T cells (TB test, contact dermatitis).","Timing and tests differ by type.","Debris clogging pipes versus guards attacking on sight."],
["Recognizing the type","Speed (minutes vs days), antibody vs T cell, local vs systemic.","Putting it together: mechanism explains timing, tests and treatment.","Identifying which part of security overreacted."]]);
L("p-amyloid",[
["Proteins misfold into sheets","Amyloid is misfolded protein forming β-pleated sheets.","Different proteins make different types.","A folded paper that cannot be unfolded."],
["Types","AL (light chains, myeloma), AA (chronic inflammation), ATTR (transthyretin), β₂-microglobulin (dialysis), Aβ (Alzheimer).","Deposits damage organs.","Different factories making the same bad product."],
["Organ effects","Restrictive cardiomyopathy, nephrotic syndrome, neuropathy, hepatosplenomegaly.","Diagnosis uses special stains.","Clutter filling rooms."],
["Diagnosis","Congo red with apple-green birefringence; fat pad biopsy.","Putting it together: protein source → deposit → organ dysfunction.","Finding the source of the clutter."]]);
L("p-genetic",[
["Genetic errors cause disease","Single-gene, chromosomal and multifactorial disorders.","Pattern and timing depend on the error.","A recipe with errors."],
["Pediatric disease","Congenital anomalies, prematurity, infections, SIDS, inborn errors.","Causes differ by age.","Problems appearing at different stages."],
["Malformations","Malformation, deformation, disruption, sequence.","Putting it together: type of error and timing explain childhood disease.","Mistakes in design versus damage during building."]]);
L("p-env",[
["Environment injures tissue","Smoking, alcohol, drugs, pollution, radiation and nutrition affect health.","Each agent has a typical target.","Weather damaging different parts of a house."],
["Major exposures","Smoking (lung, bladder, heart), alcohol (liver, brain), lead (anemia, nerves), CO (hypoxia).","Nutrition problems add risk.","Each storm hits a different spot."],
["Nutrition","Malnutrition (marasmus, kwashiorkor), obesity, vitamin deficiencies.","Putting it together: agent → target → disease explains prevention.","Poor materials weaken the house."]]);
L("p-athero",[
["Endothelial injury starts it","Hypertension, smoking, LDL and diabetes injure the endothelium.","LDL enters and is oxidized.","Cracks in a pipe lining."],
["Fatty streak to plaque","Macrophages eat lipid (foam cells); smooth muscle forms a fibrous cap.","Plaques narrow arteries or rupture.","Rust building up inside a pipe."],
["Stable vs unstable","Stable plaques cause angina; thin-cap plaques rupture and cause thrombosis (MI, stroke).","Risk factor control slows the process.","A slow blockage versus a sudden burst."],
["Prevention","Statins, blood pressure control, quitting smoking.","Putting it together: injury → lipid → plaque → rupture explains coronary events.","Fixing the lining before the pipe bursts."]]);
L("p-htn",[
["High pressure damages vessels","Arterioles thicken in response to pressure.","Different patterns appear with benign vs malignant hypertension.","A hose wall thickening under pressure."],
["Arteriolosclerosis","Hyaline (benign, diabetes) and hyperplastic onion-skin (malignant).","Large vessels can weaken and dilate.","Gradual versus sudden damage."],
["Aneurysms and dissection","AAA (atherosclerosis), thoracic aneurysm (hypertension, Marfan), dissection (intimal tear).","Rupture is the main danger.","A weak spot bulging in a tire."],
["Clinical links","Kidney damage, stroke, heart failure, aortic rupture.","Putting it together: pressure → wall change → weakness or narrowing explains hypertensive disease.","Too much pressure eventually breaks something."]]);
L("p-vasc",[
["Vasculitis = vessel inflammation","Immune attack on vessel walls narrows or weakens them.","Classify by vessel size.","Inflamed pipes."],
["Large vessel","Giant cell (temporal) arteritis, Takayasu.","Medium vessels have their own diseases.","Main water mains."],
["Medium and small","Polyarteritis nodosa, Kawasaki (medium); granulomatosis with polyangiitis, microscopic polyangiitis, IgA vasculitis (small).","Antibodies help diagnosis.","Neighborhood pipes."],
["Diagnosis","ANCA, biopsy, symptoms by organ.","Putting it together: vessel size → organs affected → tests.","Finding which pipes are inflamed."]]);
L("p-veins",[
["Veins have low pressure and valves","Valve failure lets blood pool.","Pooling causes varicose veins and clots.","One-way gates in a slow stream."],
["Venous disease","Varicose veins, DVT, superficial thrombophlebitis.","Lymphatics can also fail.","Broken gates flood the street."],
["Lymphatics","Lymphedema from obstruction or surgery.","Vascular tumors range from benign to malignant.","A blocked drain."],
["Vascular tumors","Hemangioma (benign), Kaposi sarcoma (HHV-8), angiosarcoma.","Putting it together: flow, valves and drainage explain venous and lymphatic disease.","Different problems with the drainage system."]]);
L("p-hf",[
["The heart adapts to load","Pressure load → concentric hypertrophy; volume load → eccentric hypertrophy.","Adaptation eventually fails.","Muscles growing from different exercises."],
["Heart failure","Reduced or preserved EF; output falls or filling pressure rises.","Left and right failure cause different signs.","A pump that weakens or stiffens."],
["Left vs right","Left: pulmonary congestion; right: systemic congestion (edema, liver).","Hormone activation worsens it.","Backflow before the weak pump."],
["Neurohormonal cycle","RAAS and sympathetic activation retain fluid and remodel the heart.","Putting it together: load → adaptation → failure → hormones explains treatment.","Overworking a pump makes it fail faster."]]);
L("p-chd1",[
["Holes cause left-to-right shunts","ASD, VSD and PDA let blood flow from high-pressure left to low-pressure right.","Extra flow overloads the lungs and right side.","A leak between two tanks."],
["Effects","Increased pulmonary flow, volume overload, possible pulmonary hypertension.","Long-standing pulmonary hypertension can reverse the shunt.","Too much water through a pipe."],
["Eisenmenger","Shunt reverses to right-to-left, causing late cyanosis.","Putting it together: pressure difference → shunt direction → consequences.","Pressure changes reverse the leak."]]);
L("p-chd2",[
["Cyanosis means blue blood reaches the body","Right-to-left shunts or parallel circulations deliver unoxygenated blood.","Common causes start with T.","Dirty water mixed into clean supply."],
["Cyanotic lesions","Tetralogy of Fallot, transposition, truncus arteriosus, tricuspid atresia, TAPVR.","Some lesions obstruct instead.","Pipes connected wrongly."],
["Obstructive lesions","Coarctation, pulmonary and aortic stenosis.","Ductal dependence shapes neonatal care.","A narrowed pipe."],
["Ductal dependence","Prostaglandin E₁ keeps the ductus open until surgery.","Putting it together: anatomy → shunt or obstruction → oxygen and pressure effects.","Keeping a bypass road open."]]);
L("p-ihd",[
["Demand exceeds supply","Coronary narrowing limits oxygen delivery.","Severity depends on how fast and how complete.","Traffic exceeding a road's capacity."],
["Spectrum","Stable angina, unstable angina, NSTEMI, STEMI, sudden death.","Infarcts change over time.","From slow traffic to complete blockage."],
["Infarct timeline","Hours: coagulative necrosis; days: neutrophils then macrophages; weeks: scar.","Complications follow this timeline.","Damage then cleanup then repair."],
["Complications","Arrhythmia (early), free wall or papillary rupture (days 3–7), aneurysm, Dressler.","Putting it together: timeline predicts complications.","Each repair stage has its risk."]]);
L("p-scd",[
["Electrical failure kills suddenly","Most sudden cardiac death is ventricular fibrillation.","Underlying disease creates the substrate.","A power failure."],
["Substrates","Ischemia, scar, cardiomyopathy, channelopathies (long QT, Brugada).","Triggers set off arrhythmia.","A faulty wiring system."],
["Triggers","Electrolytes, drugs, exercise, sympathetic surge.","Putting it together: substrate + trigger → arrhythmia → sudden death; ICDs treat it.","A spark in faulty wiring."]]);
L("p-valve",[
["Valves fail by stenosis or regurgitation","Narrowing causes pressure overload; leaking causes volume overload.","Causes depend on age and history.","A stuck door or one that will not shut."],
["Rheumatic heart disease","Immune cross-reaction after strep (molecular mimicry); mitral most affected.","Degeneration dominates in older adults.","An immune attack scars the door."],
["Degenerative disease","Calcific aortic stenosis, mitral valve prolapse.","Putting it together: cause → valve change → load on the heart.","Wear and tear over time."]]);
L("p-ie",[
["Germs settle on valves","Damaged valves or bacteremia allow vegetations.","Organism and valve determine course.","Barnacles on a ship."],
["Acute vs subacute","S. aureus (acute, normal valves), viridans strep (subacute, damaged valves).","Vegetations break off.","Fast versus slow attackers."],
["Embolic and immune signs","Splinter hemorrhages, Janeway lesions, Osler nodes, Roth spots, glomerulonephritis.","Noninfective vegetations also exist.","Pieces breaking off."],
["Noninfective","Libman-Sacks (SLE), marantic (cancer).","Putting it together: organism, valve and emboli explain diagnosis (Duke criteria).","Clues left by the attacker."]]);
L("p-cmp",[
["The muscle itself is sick","Cardiomyopathies are diseases of heart muscle.","Three main patterns.","An engine with a faulty block."],
["Dilated","Weak, enlarged ventricles; causes include genetic, alcohol, viral, drugs.","Thick walls form a second pattern.","A stretched balloon."],
["Hypertrophic","Thick septum, outflow obstruction, sudden death in young athletes.","Stiff walls form the third pattern.","A thick, stiff muscle."],
["Restrictive","Infiltration (amyloid, sarcoid, hemochromatosis); stiff filling.","Putting it together: shape → function → symptoms.","A balloon that cannot stretch."]]);
L("p-myoperi",[
["Inflammation of muscle or sac","Myocarditis affects muscle; pericarditis the sac.","Causes are often viral.","Inflamed engine or casing."],
["Myocarditis","Viral (coxsackie), drugs, autoimmune; can cause heart failure or arrhythmia.","Pericarditis has distinctive signs.","An engine running poorly."],
["Pericarditis","Chest pain better leaning forward, friction rub, diffuse ST elevation.","Fluid can compress the heart.","A rubbing casing."],
["Tamponade and constriction","Tamponade: fluid compresses; constriction: stiff sac.","Putting it together: location of inflammation → findings → complications.","A casing that squeezes the engine."]]);
L("p-ctumor",[
["Cardiac tumors are rare","Most are metastases; primary ones are usually benign.","Type depends on age.","Rare guests in the heart."],
["Primary tumors","Myxoma (adults, left atrium), rhabdomyoma (children, tuberous sclerosis).","Transplants have their own problems.","Different guests at different ages."],
["Transplant and systemic disease","Rejection, allograft vasculopathy; systemic diseases (carcinoid, amyloid, sarcoid).","Putting it together: tumor type and context explain symptoms.","Problems from outside affecting the heart."]]);
L("p-lungdev",[
["Lungs develop in stages","Structural and surfactant development continue until birth.","Prematurity and anomalies cause disease.","A building finished late."],
["Pediatric disease","Neonatal RDS, bronchopulmonary dysplasia, congenital malformations.","Collapse of alveoli is atelectasis.","Unfinished rooms."],
["Atelectasis","Resorption (obstruction), compression (fluid, air), contraction (fibrosis).","Putting it together: development and mechanism explain lung collapse.","Rooms collapsing for different reasons."]]);
L("p-obst",[
["Obstruction limits airflow","Airways narrow or collapse during expiration.","Different diseases cause it differently.","Breathing through a pinched straw."],
["COPD","Emphysema (alveolar wall loss) and chronic bronchitis (mucus).","Asthma is reversible.","Holes in the walls and mucus in pipes."],
["Asthma","Type 2 inflammation, bronchospasm, eosinophils; reversible.","Bronchiectasis is permanent dilation.","Temporary tightening."],
["Bronchiectasis","Permanent dilation after infection or CF.","Putting it together: mechanism → FEV₁/FVC → treatment.","Stretched pipes trapping mucus."]]);
L("p-restr",[
["Restriction limits expansion","Stiff lungs or chest wall reduce volumes.","Lung tissue causes include fibrosis.","A stiff balloon."],
["Fibrosis","Idiopathic pulmonary fibrosis (usual interstitial pneumonia), honeycombing.","Occupational dusts cause pneumoconioses.","Scar making the balloon stiff."],
["Pneumoconioses","Coal, silica, asbestos, beryllium.","Putting it together: cause → fibrosis → restrictive pattern.","Different dusts scarring different areas."]]);
L("p-granlung",[
["Granulomatous and immune lung disease","Sarcoidosis and hypersensitivity pneumonitis cause interstitial inflammation.","Distribution and history distinguish them.","Different reasons for scar tissue."],
["Sarcoidosis","Noncaseating granulomas, hilar nodes, high ACE and calcium.","Inhaled antigens cause another pattern.","Walls built without a clear invader."],
["Hypersensitivity pneumonitis","Farmer's lung; exposure history is key.","Putting it together: granuloma type and exposure guide diagnosis.","Allergy to something you breathe."]]);
L("p-pneum",[
["Germs reach the lung","Aspiration or inhalation brings organisms into alveoli.","The pattern depends on the organism.","Invaders entering a building."],
["Patterns","Lobar (S. pneumoniae), bronchopneumonia, interstitial (atypical).","Setting predicts the organism.","Different invasion styles."],
["TB","Primary (Ghon complex) vs secondary (apical cavitation); caseating granulomas.","Putting it together: organism, pattern and host explain pneumonia and TB.","Knowing the invader by its tactics."]]);
L("p-lunginf2",[
["Weak immunity invites unusual organisms","Fungi, viruses and opportunists infect immunocompromised hosts.","Geography helps identify fungi.","Unguarded doors."],
["Fungi","Histoplasma, Blastomyces, Coccidioides, Aspergillus, Pneumocystis.","Viruses also cause pneumonia.","Region-specific invaders."],
["Opportunistic","CD4 count predicts organisms in HIV.","Putting it together: host + region → likely organism.","Knowing which doors are open."]]);
L("p-pulvasc",[
["Lung vessels can block or narrow","Emboli block; pulmonary hypertension narrows.","ARDS damages the alveolar–capillary barrier.","Blocked or narrowed pipes."],
["Pulmonary embolism","From DVT; V/Q mismatch, infarction or sudden death.","Long-standing high pressure strains the RV.","A clot in the main pipe."],
["Pulmonary hypertension and ARDS","PH groups; ARDS with hyaline membranes and leaky capillaries.","Putting it together: vessel vs barrier injury explains each syndrome.","Narrow pipes versus leaky walls."]]);
L("p-lungca",[
["Smoking drives most lung cancer","Carcinogens mutate airway cells.","Types differ in location and behavior.","Repeated damage leads to faults."],
["Types","Adenocarcinoma (peripheral), squamous (central, hypercalcemia), small cell (central, paraneoplastic), large cell.","Paraneoplastic effects add clues.","Different tumors in different places."],
["Spread and targets","Brain, bone, adrenal; EGFR, ALK targeted drugs.","Putting it together: type predicts location, behavior and therapy.","Knowing the type picks the tool."]]);
L("p-pleura",[
["The pleura can fill or tear","Fluid (effusion) or air (pneumothorax) in the pleural space.","Fluid type points to cause.","A water or air leak in a sealed space."],
["Effusions","Transudate (pressure) vs exudate (inflammation, cancer), Light's criteria.","Air leaks collapse the lung.","Clear versus cloudy leaks."],
["Pneumothorax and tumors","Spontaneous or tension pneumothorax; mesothelioma from asbestos.","Putting it together: what fills the space and why.","A punctured seal."]]);
L("p-uaw",[
["Upper airway conditions","Infection, allergy and tumors affect nose, sinuses and larynx.","Exposure and viruses matter.","The entrance to a house."],
["Inflammation and polyps","Rhinitis, sinusitis, nasal polyps (aspirin-exacerbated).","Tumors have specific causes.","Swelling at the entrance."],
["Tumors","Nasopharyngeal carcinoma (EBV), laryngeal carcinoma (smoking), papillomas (HPV).","Putting it together: exposure → site → tumor type.","Specific damage at the doorway."]]);
L("p-renaldev",[
["Kidneys can form abnormally","Developmental anomalies affect position, number or structure.","Cysts are common.","A building with a design flaw."],
["Anomalies","Horseshoe kidney, agenesis (Potter sequence), dysplasia.","Inherited cysts follow inheritance patterns.","Misplaced rooms."],
["Cystic diseases","ADPKD (adults, berry aneurysms), ARPKD (infants, liver fibrosis).","Putting it together: inheritance and age explain cystic kidney disease.","Different blueprints causing different cysts."]]);
L("p-nephritic",[
["Inflammation damages the glomerulus","Immune injury causes hematuria, hypertension and some proteinuria.","Causes are grouped by immune mechanism.","An inflamed filter."],
["Causes","Post-strep GN, IgA nephropathy, RPGN, Alport.","Biopsy patterns separate them.","Different attackers on the filter."],
["RPGN types","Anti-GBM (linear), immune complex (granular), pauci-immune (ANCA).","Putting it together: immune pattern → biopsy → diagnosis.","Reading the marks left by attackers."]]);
L("p-nephrotic",[
["The filter leaks protein","Podocyte or basement membrane injury lets protein through.","Protein loss causes systemic effects.","A sieve with holes."],
["Consequences","Edema, low albumin, high lipids, clots.","Causes differ by age.","Losing supplies through a leak."],
["Causes","Minimal change (children), FSGS, membranous, diabetic, amyloid.","Putting it together: injury type predicts treatment response.","Different holes in the sieve."]]);
L("p-gnsys",[
["Systemic diseases hit kidneys","Diabetes, hypertension, lupus and vasculitis damage glomeruli and vessels.","Each has a typical pattern.","Problems from outside affecting the filter."],
["Diabetes and hypertension","Diabetic nephropathy (Kimmelstiel-Wilson), hypertensive nephrosclerosis.","Autoimmune diseases add their own pattern.","Slow damage over years."],
["Lupus and others","Lupus nephritis classes, amyloid, myeloma kidney.","Putting it together: systemic disease → kidney pattern.","Knowing the source of damage."]]);
L("p-aki",[
["Kidney function drops quickly","AKI from prerenal, intrinsic or postrenal causes.","Each cause has its own lab pattern.","A sudden factory shutdown."],
["Intrinsic causes","ATN (ischemic, toxic), interstitial nephritis (drugs).","Clues in urine distinguish them.","Damage inside the factory."],
["Urine clues","Muddy brown casts (ATN), WBC casts (AIN), FENa.","Putting it together: location → lab clues → treatment.","Reading the factory's output."]]);
L("p-tubule",[
["Tubules can fail selectively","Inherited channel defects mimic diuretics.","Acquired injuries add patterns.","Specific workers missing."],
["Inherited","Bartter (like loop diuretic), Gitelman (like thiazide), Liddle (ENaC gain), Fanconi.","RTA affects acid handling.","Workers missing at different stations."],
["Clinical","Electrolyte and acid–base patterns guide diagnosis.","Putting it together: transporter defect predicts labs.","Each missing worker leaves a clue."]]);
L("p-ckd",[
["Kidney function falls slowly","Nephron loss over months to years.","Remaining nephrons overwork and fail.","A factory losing workers gradually."],
["Consequences","Anemia, bone disease, acidosis, hyperkalemia, hypertension.","Vascular disease causes and complicates CKD.","Losing many factory functions."],
["Vascular and transplant","Renal artery stenosis; transplant rejection.","Putting it together: nephron loss → systemic effects → treatment.","Rebuilding the factory with a new one."]]);
L("p-stones",[
["Stones form from supersaturated urine","Calcium, uric acid, struvite or cystine crystallize.","Urine conditions determine type.","Salt crystals in concentrated water."],
["Types","Calcium oxalate (most common), struvite (urease bacteria), uric acid (acidic urine), cystine.","Stones obstruct flow.","Different crystals in different conditions."],
["Obstruction","Hydronephrosis, infection, kidney damage.","Putting it together: urine chemistry → stone type → prevention.","A blocked pipe backs up water."]]);
L("p-renalca",[
["Kidney tumors vary by age","Children: Wilms; adults: renal cell carcinoma.","Genetics matter.","Different weeds in different seasons."],
["RCC","Clear cell (VHL), hematuria, flank mass; paraneoplastic effects.","Urothelial tumors arise elsewhere.","A specific broken gene."],
["Others","Oncocytoma (benign), angiomyolipoma (tuberous sclerosis).","Putting it together: age, gene and features guide diagnosis.","Knowing the weed by its season."]]);
L("p-uro",[
["Urothelium lines the urinary tract","It can become inflamed or malignant.","Exposure drives cancer.","The lining of a pipe."],
["Cancer risk","Smoking, aniline dyes, cyclophosphamide, schistosoma (squamous).","Infections are common.","Chemicals damaging the lining."],
["Infections","Cystitis, pyelonephritis (WBC casts).","Putting it together: exposure and infection explain bladder disease.","A damaged pipe lining."]]);
}
