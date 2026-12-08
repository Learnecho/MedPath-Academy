/* Unit 5 extras: Renal physiology and acid–base */
MP.x("gfr",{
flow:{t:"Filtration at the glomerulus and how the kidney protects GFR",s:[
["Blood enters by the afferent arteriole","Renal blood flow is about 1.2 L/min (~20% of cardiac output)."],
["Starling forces push fluid out","Glomerular capillary pressure (~50 mm Hg) far exceeds Bowman's space pressure and oncotic pressure."],
["The filtration barrier","Fenestrated endothelium → negatively charged basement membrane → podocyte slit diaphragms. Albumin is held back by size and charge."],
["GFR ≈ 125 mL/min","About 180 L/day is filtered; filtration fraction = GFR/RPF ≈ 20%."],
["Myogenic autoregulation","If pressure rises, the afferent arteriole stretches and constricts, keeping GFR stable between MAP ~80 and 180."],
["Tubuloglomerular feedback","Macula densa senses high NaCl and releases adenosine to constrict the afferent arteriole."],
["Angiotensin II backs up GFR","When perfusion falls, Ang II constricts the efferent arteriole, raising glomerular pressure. ACE inhibitors remove this support."]]},
quiz:[
{q:"PAH clearance is used to estimate:",o:["GFR","Effective renal plasma flow","Filtration fraction directly","Tubular reabsorption of glucose"],a:1,e:"PAH is filtered and secreted almost completely in one pass — clearance ≈ RPF."},
{q:"NSAIDs can lower GFR in volume-depleted patients by:",o:["Constricting the efferent arteriole","Blocking prostaglandin-mediated afferent arteriole dilation","Blocking ADH","Damaging podocytes directly"],a:1,e:"Prostaglandins dilate the afferent arteriole; without them, glomerular pressure falls."},
{q:"Filtration fraction rises when:",o:["The afferent arteriole dilates","The efferent arteriole constricts","Plasma protein concentration rises","Ureter is obstructed"],a:1,e:"Efferent constriction raises GFR while lowering RPF → FF ↑."},
{q:"Creatinine clearance slightly overestimates GFR because creatinine is:",o:["Reabsorbed","Partly secreted by the proximal tubule","Bound to albumin","Made in the kidney"],a:1,e:"A small amount of tubular secretion adds to filtered creatinine."},
{q:"A kidney stone obstructing the ureter reduces GFR by:",o:["Increasing Bowman's space hydrostatic pressure","Lowering plasma oncotic pressure","Dilating the afferent arteriole","Increasing glomerular capillary pressure"],a:0,e:"Back-pressure raises P_BS and opposes filtration."},
{q:"Renal clearance of glucose in a healthy person is:",o:["125 mL/min","About 0 mL/min","650 mL/min","Equal to creatinine clearance"],a:1,e:"All filtered glucose is reabsorbed below the threshold (~200 mg/dL)."},
{q:"Loss of the negative charge in the glomerular basement membrane leads to:",o:["Hematuria","Albuminuria","Glucosuria","Polyuria"],a:1,e:"Albumin is negatively charged; loss of charge barrier (as in minimal change disease) lets it leak."}],
cases:[
{stem:`A 78-year-old man with heart failure and osteoarthritis has been taking ibuprofen 800 mg three times daily for knee pain for 2 weeks. He also takes lisinopril and furosemide. He now feels tired and his urine output has dropped.

Creatinine has risen from 1.1 to 2.8 mg/dL. K⁺ is 5.9 mEq/L. Urinalysis is bland.`,q:"Which combination of arteriolar effects best explains his acute kidney injury?",
o:["Afferent constriction from NSAIDs plus loss of efferent constriction from the ACE inhibitor","Efferent dilation from NSAIDs plus afferent dilation from the ACE inhibitor","Glomerular basement membrane damage from furosemide","Increased oncotic pressure from dehydration","Ureteral obstruction from ibuprofen crystals"],a:0,
why:["Correct. The 'triple whammy': diuretic (low volume) + NSAID (blocks prostaglandin afferent dilation) + ACE inhibitor (blocks Ang II efferent constriction). Glomerular pressure collapses and GFR falls.","The directions are reversed.","Furosemide does not damage the GBM.","Oncotic pressure changes do not explain this fall.","Ibuprofen does not form crystals."],
take:"Prostaglandins dilate the afferent; Ang II constricts the efferent. Blocking both drops GFR — especially in volume-depleted patients."},
{stem:`A 35-year-old woman participates in a renal physiology study. Her plasma inulin concentration is 1 mg/mL; urine inulin is 100 mg/mL; urine flow is 1.2 mL/min. Plasma PAH is 0.02 mg/mL; urine PAH is 10 mg/mL. Hematocrit is 40%.`,q:"What is her filtration fraction?",
o:["0.20","0.12","0.30","0.40","0.08"],a:0,
why:["Correct. GFR = (100 × 1.2)/1 = 120 mL/min. RPF = (10 × 1.2)/0.02 = 600 mL/min. FF = 120/600 = 0.20.","This would require a GFR of 72.","This would require RPF of 400.","This would require a GFR of 240.","Too low for these numbers."],
take:"GFR = inulin clearance; RPF = PAH clearance; FF = GFR/RPF ≈ 20%. RBF = RPF / (1 − Hct) = 1,000 mL/min here."}]
});

MP.x("tubule",{
flow:{t:"Along the nephron: what each segment does",s:[
["Proximal convoluted tubule","Reabsorbs ~65% of Na⁺ and water isosmotically, all glucose and amino acids, most HCO₃⁻ and phosphate. Acetazolamide and SGLT2 inhibitors act here."],
["Thin descending limb","Permeable to water, not solute; fluid becomes concentrated."],
["Thick ascending limb","NKCC2 reabsorbs Na⁺, K⁺, 2Cl⁻; impermeable to water ('diluting segment'). Lumen-positive potential drives Mg²⁺ and Ca²⁺ reabsorption. Loop diuretics act here."],
["Early distal convoluted tubule","NCC (Na⁺–Cl⁻) cotransport; PTH increases Ca²⁺ reabsorption here. Thiazides act here."],
["Principal cells (collecting duct)","ENaC reabsorbs Na⁺, ROMK secretes K⁺ — both increased by aldosterone. ADH inserts aquaporin-2. Amiloride and spironolactone act here."],
["α-intercalated cells","Secrete H⁺ (H⁺-ATPase, H⁺/K⁺-ATPase) and reabsorb HCO₃⁻; aldosterone stimulates them."],
["Final urine","Less than 1% of filtered Na⁺ and water is excreted under normal conditions."]]},
quiz:[
{q:"Loop diuretics cause which change in urinary Ca²⁺?",o:["Decrease","Increase","No change","Variable"],a:1,e:"Blocking NKCC2 abolishes the lumen-positive potential that drives paracellular Ca²⁺ reabsorption — 'loops lose calcium.'"},
{q:"Spironolactone acts by:",o:["Blocking ENaC directly","Competing with aldosterone at the mineralocorticoid receptor","Blocking NKCC2","Inhibiting carbonic anhydrase"],a:1,e:"K⁺-sparing; can cause hyperkalemia and gynecomastia."},
{q:"Acetazolamide causes:",o:["Metabolic alkalosis","Hyperchloremic metabolic acidosis","Hyperkalemia","Respiratory acidosis"],a:1,e:"Blocking proximal HCO₃⁻ reabsorption loses bicarbonate in urine."},
{q:"Fanconi syndrome is a generalized defect of the:",o:["Loop of Henle","Proximal tubule","Distal tubule","Collecting duct"],a:1,e:"Glucosuria, aminoaciduria, phosphaturia and type 2 RTA."},
{q:"Bartter syndrome mimics the effects of:",o:["Thiazides","Loop diuretics","Spironolactone","Acetazolamide"],a:1,e:"Defective NKCC2 (or associated channels): hypokalemic alkalosis with hypercalciuria."},
{q:"Liddle syndrome is caused by:",o:["Loss of ENaC function","Gain of function of ENaC","Excess aldosterone","Deficient ADH"],a:1,e:"Hypertension, hypokalemia, alkalosis with LOW aldosterone and renin; treat with amiloride."},
{q:"Most filtered bicarbonate is reabsorbed in the:",o:["Proximal tubule","Thick ascending limb","Collecting duct","Distal tubule"],a:0,e:"About 80–85% via Na⁺/H⁺ exchanger and carbonic anhydrase."}],
cases:[
{stem:`A 16-year-old boy with short stature is evaluated for muscle cramps and polyuria since childhood. Blood pressure is 102/64 mm Hg.

Serum: K⁺ 2.8 mEq/L, HCO₃⁻ 33 mEq/L, Mg²⁺ normal. Renin and aldosterone are markedly elevated. 24-hour urinary calcium is high. Renal ultrasound shows nephrocalcinosis.`,q:"A defect in which transporter best explains his findings?",
o:["Na⁺-K⁺-2Cl⁻ cotransporter in the thick ascending limb","Na⁺-Cl⁻ cotransporter in the distal tubule","Epithelial Na⁺ channel in the collecting duct","Na⁺/H⁺ exchanger in the proximal tubule","Aquaporin-2 in the collecting duct"],a:0,
why:["Correct. Bartter syndrome (like taking furosemide forever): salt wasting, RAAS activation, hypokalemic alkalosis, high urinary Ca²⁺ and nephrocalcinosis, with normal BP.","NCC defect (Gitelman) gives LOW urinary calcium and low Mg²⁺.","ENaC gain (Liddle) causes hypertension with low renin; loss gives hyperkalemia.","Would cause proximal acidosis, not alkalosis.","Would cause nephrogenic diabetes insipidus."],
take:"Bartter = loop diuretic picture with high urinary Ca²⁺; Gitelman = thiazide picture with low urinary Ca²⁺ and low Mg²⁺."},
{stem:`A 28-year-old man has severe hypertension (176/108 mm Hg) not controlled by three drugs. His father also had early hypertension.

Serum: K⁺ 3.0 mEq/L, HCO₃⁻ 31 mEq/L. Plasma renin activity and aldosterone are both LOW. Spironolactone does not help, but amiloride normalizes his blood pressure.`,q:"Which mechanism best explains his condition?",
o:["Gain-of-function mutation in the epithelial Na⁺ channel","Aldosterone-secreting adrenal adenoma","Renal artery stenosis","Deficiency of 11β-hydroxysteroid dehydrogenase","Loss of NKCC2 function"],a:0,
why:["Correct. Liddle syndrome: ENaC is not removed from the membrane, so Na⁺ reabsorption and K⁺ secretion run continuously. Volume expansion suppresses renin and aldosterone; spironolactone does nothing because aldosterone is not the driver. Amiloride blocks ENaC.","Conn syndrome has high aldosterone and low renin, and spironolactone helps.","Renal artery stenosis has high renin.","Apparent mineralocorticoid excess responds to spironolactone (cortisol acts on the MR).","NKCC2 loss causes low or normal BP."],
take:"Hypertension + hypokalemia + low renin + low aldosterone: think Liddle, licorice/AME, or other mineralocorticoids."}]
});

MP.x("conc",{
flow:{t:"How ADH makes concentrated urine",s:[
["Plasma osmolality rises","Even a 1–2% rise is sensed by hypothalamic osmoreceptors (OVLT)."],
["ADH is released","Made in supraoptic and paraventricular nuclei, released from the posterior pituitary."],
["V₂ receptors on principal cells","Gs → cAMP → PKA."],
["Aquaporin-2 inserted","AQP2 water channels move to the luminal membrane of the collecting duct."],
["Water drawn into the hypertonic medulla","The countercurrent multiplier (thick ascending limb) and urea recycling build medullary osmolality up to ~1,200 mOsm/kg."],
["Vasa recta preserve the gradient","Countercurrent exchange in the vasa recta stops blood flow washing the gradient away."],
["Concentrated urine, water conserved","Urine osmolality can reach 1,200; plasma osmolality falls back to normal."]]},
quiz:[
{q:"The countercurrent multiplier depends mainly on active transport in the:",o:["Proximal tubule","Thin descending limb","Thick ascending limb","Collecting duct"],a:2,e:"NKCC2 pumps solute into the interstitium without water, creating the gradient."},
{q:"Loop diuretics impair urine concentration because they:",o:["Block ADH release","Wash out the medullary gradient","Block aquaporin-2","Increase urea recycling"],a:1,e:"Without NaCl pumped into the interstitium, the medulla cannot stay hypertonic."},
{q:"In central diabetes insipidus, giving desmopressin:",o:["Has no effect on urine osmolality","Increases urine osmolality significantly","Decreases urine osmolality","Causes hypernatremia"],a:1,e:"The kidney responds normally to ADH; the problem is ADH secretion."},
{q:"SIADH typically causes:",o:["Hypernatremia with dilute urine","Hyponatremia with inappropriately concentrated urine","Hypokalemia","Volume depletion"],a:1,e:"Euvolemic hyponatremia; urine osmolality > 100, urine Na⁺ > 40. Causes: small cell lung cancer, CNS disease, drugs."},
{q:"Free water clearance is positive when:",o:["Urine is hyperosmotic to plasma","Urine is hyposmotic to plasma","Urine equals plasma osmolality","GFR is zero"],a:1,e:"C_H₂O = V − C_osm. Dilute urine excretes free water."},
{q:"Urea contributes to the medullary gradient because ADH:",o:["Blocks urea transport","Increases urea permeability (UT-A1) in the inner medullary collecting duct","Converts urea to ammonia","Has no effect on urea"],a:1,e:"Urea moves into the deep medullary interstitium, contributing ~half the osmolality there."},
{q:"Primary polydipsia is distinguished from diabetes insipidus by:",o:["High serum Na⁺","Low-normal serum Na⁺ and urine that concentrates with water restriction","No response to water deprivation","High ADH levels at baseline"],a:1,e:"Compulsive water drinking suppresses ADH; restricting water allows normal concentration."}],
cases:[
{stem:`A 64-year-old man with a 70-pack-year smoking history has 2 weeks of confusion and nausea. He is clinically euvolemic, with no edema and normal blood pressure.

Serum Na⁺ 121 mEq/L; serum osmolality 252 mOsm/kg. Urine osmolality 520 mOsm/kg; urine Na⁺ 58 mEq/L. TSH and cortisol are normal. Chest x-ray shows a hilar mass.`,q:"Which mechanism explains his hyponatremia?",
o:["Ectopic ADH from small cell lung cancer causing water retention via V₂ receptors","Aldosterone deficiency causing salt wasting","Excess water intake overwhelming normal kidneys","Volume depletion stimulating ADH appropriately","Hyperglycemia drawing water out of cells"],a:0,
why:["Correct. SIADH: inappropriately concentrated urine despite low plasma osmolality, euvolemia, and high urine Na⁺. Small cell lung cancer is the classic ectopic ADH source.","Aldosterone deficiency causes hyperkalemia and hypovolemia.","Primary polydipsia produces maximally dilute urine (< 100 mOsm/kg).","He is euvolemic, and urine Na⁺ is high, arguing against hypovolemia.","Glucose would raise measured osmolality."],
take:"SIADH: low plasma osm, urine osm > 100, urine Na⁺ > 40, euvolemic. Correct Na⁺ slowly (≤ 8–10 mEq/L in 24 h) to avoid osmotic demyelination."},
{stem:`A 40-year-old woman with bipolar disorder treated with lithium for 12 years reports constant thirst and passing large volumes of urine (6 L/day). Serum Na⁺ 147 mEq/L.

Water deprivation test: after 8 hours urine osmolality is 180 mOsm/kg. After desmopressin, urine osmolality rises to only 200 mOsm/kg.`,q:"Which is the most likely cause of her polyuria?",
o:["Nephrogenic diabetes insipidus from lithium impairing the collecting duct response to ADH","Central diabetes insipidus from pituitary damage","Primary polydipsia","Osmotic diuresis from glucose","SIADH"],a:0,
why:["Correct. Lithium enters principal cells via ENaC and interferes with V₂ signaling and AQP2 expression. The kidney does not respond to desmopressin. Amiloride (blocks lithium entry) or thiazides can help.","In central DI, urine osmolality rises > 50% after desmopressin.","In primary polydipsia, urine concentrates with water deprivation and Na⁺ is low-normal.","No hyperglycemia is mentioned.","SIADH causes hyponatremia and concentrated urine."],
take:"No response to desmopressin = nephrogenic DI (lithium, hypercalcemia, hypokalemia, demeclocycline)."}]
});

MP.x("kca",{
flow:{t:"Handling a potassium load after a banana-rich meal",s:[
["K⁺ absorbed into blood","Without fast handling, a meal could raise plasma K⁺ dangerously."],
["Insulin shifts K⁺ into cells","Insulin stimulates the Na⁺/K⁺-ATPase in muscle and liver — the fastest buffer."],
["β₂ stimulation helps","Catecholamines also activate the pump (why albuterol treats hyperkalemia)."],
["Aldosterone is released","High K⁺ directly stimulates the zona glomerulosa."],
["Principal cells secrete K⁺","Aldosterone increases ENaC (Na⁺ in, more lumen-negative) and ROMK (K⁺ out)."],
["Flow and Na⁺ delivery matter","More distal flow (diuretics) washes K⁺ away and increases secretion."],
["Balance restored over hours","About 90% of the daily K⁺ intake leaves in urine."]]},
quiz:[
{q:"Which causes hyperkalemia by shifting K⁺ out of cells?",o:["Insulin","Alkalosis","Metabolic acidosis (inorganic)","β₂ agonists"],a:2,e:"H⁺ enters cells in exchange for K⁺. Other causes: insulin deficiency, digoxin, cell lysis, β blockers, hyperosmolarity."},
{q:"Most filtered calcium is reabsorbed in the:",o:["Proximal tubule","Thick ascending limb","Distal tubule","Collecting duct"],a:0,e:"~65% proximally, ~25% in TAL, ~8% in DCT (where PTH acts)."},
{q:"Thiazides are used for calcium stones because they:",o:["Increase urinary Ca²⁺","Decrease urinary Ca²⁺","Dissolve stones","Lower urine pH"],a:1,e:"Enhanced DCT Ca²⁺ reabsorption lowers urinary Ca²⁺."},
{q:"Which electrolyte disorder makes hypokalemia resistant to correction?",o:["Hypomagnesemia","Hypercalcemia","Hypophosphatemia","Hypernatremia"],a:0,e:"Low Mg²⁺ increases ROMK K⁺ secretion. Replace magnesium first."},
{q:"FGF23 lowers serum phosphate by:",o:["Increasing intestinal absorption","Decreasing proximal tubule phosphate reabsorption and calcitriol","Increasing bone formation","Stimulating PTH"],a:1,e:"Excess FGF23 causes hypophosphatemic rickets and tumor-induced osteomalacia."},
{q:"The first-line emergency treatment to stabilize the heart in hyperkalemia is:",o:["Insulin with glucose","Calcium gluconate","Kayexalate","Furosemide"],a:1,e:"Calcium does not lower K⁺; it protects the membrane. Then shift (insulin, albuterol) and remove (diuretics, binders, dialysis)."},
{q:"Familial hypocalciuric hypercalcemia is caused by:",o:["PTH adenoma","Inactivating mutation of the calcium-sensing receptor","Vitamin D excess","Malignancy"],a:1,e:"The set point is high: mild hypercalcemia, low urinary Ca²⁺, normal-high PTH; benign."}],
cases:[
{stem:`A 23-year-old woman with type 1 diabetes is brought in with vomiting and abdominal pain after running out of insulin. She is breathing deeply and fast.

Serum: glucose 560 mg/dL, K⁺ 5.8 mEq/L, HCO₃⁻ 8 mEq/L, pH 7.08, positive ketones.

She is started on IV fluids and an insulin infusion.`,q:"What will happen to her serum K⁺ with insulin, and what is her total body K⁺?",
o:["Serum K⁺ will fall quickly; total body K⁺ is actually depleted","Serum K⁺ will rise further; total body K⁺ is increased","Serum K⁺ will not change; total body K⁺ is normal","Serum K⁺ will fall; total body K⁺ is increased","Serum K⁺ will rise; total body K⁺ is depleted"],a:0,
why:["Correct. In DKA, insulin lack and hyperosmolarity shift K⁺ out of cells (high serum K⁺), while osmotic diuresis wastes it in urine (low total body K⁺). Insulin drives K⁺ back into cells and serum K⁺ can drop dangerously — add K⁺ to fluids once it falls below about 5.0–5.3.","Insulin moves K⁺ into cells.","It will change.","Total body K⁺ is depleted.","Insulin lowers serum K⁺."],
take:"DKA: high serum K⁺, low body K⁺. Check K⁺ before insulin; replace as it falls."},
{stem:`A 56-year-old man has a history of recurrent calcium oxalate kidney stones. He drinks 1 L of fluid per day and eats a high-salt diet. 24-hour urine shows high calcium and low volume.

His physician starts hydrochlorothiazide and recommends more fluids and less salt.`,q:"How does the thiazide reduce his urinary calcium?",
o:["Blocking NCC in the DCT lowers cell Na⁺, enhancing basolateral Na⁺/Ca²⁺ exchange and apical Ca²⁺ reabsorption","Blocking NKCC2 increases paracellular Ca²⁺ reabsorption","Stimulating PTH secretion","Lowering vitamin D activation","Binding calcium in the urine"],a:0,
why:["Correct. With NCC blocked, cell Na⁺ falls, which favors Ca²⁺ exit via NCX and entry via TRPV5. Mild volume depletion also increases proximal Ca²⁺ reabsorption.","Loop diuretics block NKCC2 and increase urinary Ca²⁺.","Thiazides do not stimulate PTH.","No direct vitamin D effect.","That is citrate, which binds urinary calcium."],
take:"Thiazides lower urinary Ca²⁺ (stones, osteoporosis); loop diuretics raise it (used in hypercalcemia)."}]
});

MP.x("acidbase",{
flow:{t:"A 5-step approach to any blood gas",s:[
["1. Look at the pH","< 7.35 acidemia; > 7.45 alkalemia."],
["2. Find the primary process","pH low with HCO₃⁻ low = metabolic acidosis; pH low with PaCO₂ high = respiratory acidosis (and vice versa for alkalosis)."],
["3. Check compensation","Metabolic acidosis: Winter's formula PaCO₂ = 1.5[HCO₃⁻] + 8 ± 2. Outside the range = a second disorder."],
["4. Calculate the anion gap","AG = Na⁺ − (Cl⁻ + HCO₃⁻); normal 8–12 (correct for low albumin: +2.5 per 1 g/dL drop)."],
["5a. High AG causes","MUDPILES: methanol, uremia, DKA, propylene glycol, iron/INH, lactic acidosis, ethylene glycol, salicylates."],
["5b. Normal AG causes","HARDASS: hyperalimentation, acetazolamide, RTA, diarrhea, Addison, spironolactone, saline infusion."],
["Delta-delta check","If ΔAG/ΔHCO₃⁻ > 2, a hidden metabolic alkalosis coexists; if < 1, a normal-AG acidosis coexists."]]},
quiz:[
{q:"pH 7.52, PaCO₂ 28, HCO₃⁻ 22. The primary disorder is:",o:["Metabolic alkalosis","Respiratory alkalosis","Metabolic acidosis","Respiratory acidosis"],a:1,e:"High pH with low PaCO₂ = respiratory alkalosis (anxiety, PE, early salicylate, high altitude)."},
{q:"Persistent vomiting causes:",o:["Hyperchloremic acidosis","Hypochloremic metabolic alkalosis","Respiratory acidosis","High AG acidosis"],a:1,e:"Loss of gastric HCl plus volume contraction (aldosterone) maintains the alkalosis; urine Cl⁻ is low."},
{q:"Early salicylate poisoning typically causes:",o:["Pure metabolic alkalosis","Respiratory alkalosis plus high-AG metabolic acidosis","Respiratory acidosis","Normal AG acidosis"],a:1,e:"Salicylates stimulate the respiratory center directly and uncouple oxidative phosphorylation."},
{q:"Type 1 (distal) RTA is characterized by:",o:["Urine pH < 5.5 always","Inability to acidify urine (pH > 5.5) and hypokalemia","Hyperkalemia","Bicarbonate wasting with Fanconi"],a:1,e:"Defective α-intercalated H⁺ secretion; calcium phosphate stones."},
{q:"Type 4 RTA is caused by:",o:["Proximal HCO₃⁻ wasting","Hypoaldosteronism (or resistance)","Carbonic anhydrase excess","Vomiting"],a:1,e:"Hyperkalemia with mild acidosis — diabetes, ACE inhibitors, spironolactone."},
{q:"In chronic respiratory acidosis, HCO₃⁻ rises by about how much per 10 mm Hg rise in PaCO₂?",o:["1 mEq/L","3.5 mEq/L","10 mEq/L","0 mEq/L"],a:1,e:"Acute: +1; chronic (renal compensation over days): +3.5."},
{q:"An ethylene glycol ingestion shows which pattern?",o:["Normal AG acidosis","High AG acidosis with a high osmolal gap and oxalate crystals","Metabolic alkalosis","Respiratory acidosis"],a:1,e:"Antifreeze: kidney injury and calcium oxalate crystals. Treat with fomepizole."}],
cases:[
{stem:`A 4-year-old girl is brought in with 5 days of profuse watery diarrhea. She is lethargic, with dry mucous membranes.

Serum: Na⁺ 136, K⁺ 3.0, Cl⁻ 116, HCO₃⁻ 12 mEq/L. ABG: pH 7.24, PaCO₂ 26 mm Hg.`,q:"Which best describes her acid–base status?",
o:["Normal anion gap metabolic acidosis with appropriate respiratory compensation","High anion gap metabolic acidosis","Metabolic acidosis with concurrent respiratory acidosis","Respiratory alkalosis with metabolic compensation","Metabolic alkalosis"],a:0,
why:["Correct. AG = 136 − (116 + 12) = 8 (normal). Diarrhea loses HCO₃⁻; Cl⁻ rises to keep electroneutrality. Expected PaCO₂ = 1.5 × 12 + 8 = 26 ± 2 — appropriately compensated.","The gap is normal.","PaCO₂ is exactly as Winter's formula predicts.","The pH is acidemic.","HCO₃⁻ is low."],
take:"Diarrhea = hyperchloremic (normal AG) metabolic acidosis with hypokalemia."},
{stem:`A 52-year-old man is found confused next to an empty bottle of antifreeze in his garage. He is breathing rapidly.

Serum: Na⁺ 140, Cl⁻ 100, HCO₃⁻ 8 mEq/L, glucose 90, BUN 14, creatinine 2.4. Measured osmolality 330 mOsm/kg. ABG: pH 7.10, PaCO₂ 20. Urinalysis shows envelope-shaped crystals.`,q:"Which is the best explanation and treatment?",
o:["Ethylene glycol metabolized to glycolic and oxalic acid; give fomepizole to block alcohol dehydrogenase","Methanol metabolized to formic acid; give methylene blue","Salicylate toxicity; give bicarbonate only","Diabetic ketoacidosis; give insulin","Lactic acidosis from seizures; give fluids only"],a:0,
why:["Correct. AG = 140 − 108 = 32. Calculated osm = 280 + 5 + 5 = 290; osmolal gap = 40, showing an unmeasured alcohol. Calcium oxalate crystals and AKI identify ethylene glycol. Fomepizole blocks alcohol dehydrogenase; dialysis may be needed.","Methanol causes vision loss and is also treated with fomepizole, not methylene blue; no crystals.","Salicylate toxicity has no osmolal gap or crystals.","Glucose is normal.","Does not explain the osmolal gap and crystals."],
take:"High AG + high osmolal gap = toxic alcohol. Oxalate crystals + kidney injury = ethylene glycol; vision loss = methanol."}]
});
