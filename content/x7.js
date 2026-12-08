/* Unit 7 extras: Endocrine and reproductive physiology */
MP.x("hpaxis",{
flow:{t:"Negative feedback in the hypothalamic–pituitary–adrenal axis",s:[
["Stress or circadian signal","The hypothalamus responds to morning rhythm, stress, illness or low glucose."],
["CRH released","Corticotropin-releasing hormone travels through the hypophyseal portal veins."],
["Anterior pituitary secretes ACTH","Corticotrophs cleave POMC into ACTH (and MSH — the reason for hyperpigmentation when ACTH is high)."],
["Adrenal cortex makes cortisol","ACTH acts on MC2R in the zona fasciculata."],
["Cortisol acts on tissues","Raises glucose, breaks down protein, suppresses inflammation, permits vascular response to catecholamines."],
["Cortisol feeds back","Cortisol inhibits both CRH and ACTH release."],
["Diagnostic logic","Exogenous steroids suppress the whole axis; high-dose dexamethasone suppresses pituitary (Cushing disease) but not ectopic ACTH or adrenal tumors."]]},
quiz:[
{q:"Which hormone is released from the posterior pituitary?",o:["ACTH","Prolactin","Oxytocin","TSH"],a:2,e:"Posterior: ADH and oxytocin (made in the hypothalamus). Anterior: FLAT PiG (FSH, LH, ACTH, TSH, prolactin, GH)."},
{q:"Insulin, IGF-1 and growth hormone receptors signal through:",o:["Gs/cAMP","Tyrosine kinase or JAK/STAT","Nuclear receptors","Ion channels"],a:1,e:"Insulin and IGF-1 = intrinsic tyrosine kinase; GH and prolactin = JAK/STAT."},
{q:"GH excess in adults causes:",o:["Gigantism","Acromegaly","Dwarfism","Hypoglycemia"],a:1,e:"After epiphyses close: coarse features, large hands and feet, diabetes. Screen with IGF-1; confirm with failed GH suppression after oral glucose."},
{q:"A prolactinoma in a man commonly presents with:",o:["Galactorrhea only","Low libido and headaches or visual field defects","Hyperthyroidism","Hypercalcemia"],a:1,e:"Prolactin suppresses GnRH. Men often present late with mass effect (bitemporal hemianopia)."},
{q:"Which hormone uses cAMP as its second messenger?",o:["Oxytocin","GnRH","TSH","Insulin"],a:2,e:"FLAT ChAMPs CHuGG… TSH, FSH, LH, ACTH, PTH, glucagon, calcitonin, CRH, V₂ use cAMP. GnRH, oxytocin, TRH, ADH-V₁ use IP₃."},
{q:"Dopamine agonists (cabergoline) treat prolactinomas because dopamine:",o:["Stimulates prolactin","Inhibits prolactin secretion","Blocks estrogen","Increases TSH"],a:1,e:"Prolactin is under tonic dopamine inhibition; antipsychotics (D₂ blockers) cause hyperprolactinemia."},
{q:"Thyroid hormone acts through:",o:["Membrane G-protein receptors","Nuclear receptors that change gene transcription","Tyrosine kinase","Ion channels"],a:1,e:"T₃ binds nuclear receptors (with RXR) to regulate genes like Na⁺/K⁺-ATPase and β₁ receptors."}],
cases:[
{stem:`A 34-year-old woman has 8 months of missed periods and milky nipple discharge. She has had headaches. Pregnancy test is negative. She takes no medications. Visual field testing shows loss of the outer (temporal) half of vision in both eyes.

Prolactin 210 ng/mL (normal < 25). MRI shows a 1.4-cm pituitary mass.`,q:"Why has she stopped menstruating?",
o:["Prolactin inhibits hypothalamic GnRH, lowering LH and FSH","Prolactin directly destroys ovarian follicles","The tumor secretes excess estrogen","High prolactin stimulates FSH, causing early menopause","Prolactin blocks progesterone receptors in the endometrium"],a:0,
why:["Correct. Hyperprolactinemia suppresses pulsatile GnRH, so LH and FSH fall and the ovaries become inactive (hypogonadotropic hypogonadism). Cabergoline lowers prolactin and usually shrinks the tumor.","Prolactin does not destroy follicles.","Prolactinomas do not secrete estrogen.","FSH is reduced, not raised.","Not the mechanism."],
take:"Prolactin → ↓ GnRH → ↓ LH/FSH → amenorrhea, infertility and low libido. Macroadenomas compress the optic chiasm."},
{stem:`A 48-year-old man has gained weight in his trunk, developed purple stretch marks on his abdomen and easy bruising. Blood pressure is 158/96 mm Hg; glucose is 210 mg/dL.

24-hour urinary free cortisol is high. Plasma ACTH is high. High-dose dexamethasone reduces cortisol by more than 50%. MRI shows a 6-mm pituitary lesion.`,q:"What is the diagnosis?",
o:["Cushing disease (ACTH-secreting pituitary adenoma)","Ectopic ACTH from small cell lung cancer","Adrenal adenoma secreting cortisol","Exogenous glucocorticoid use","Primary hyperaldosteronism"],a:0,
why:["Correct. High ACTH that suppresses with high-dose dexamethasone points to a pituitary source; the pituitary adenoma still partly responds to feedback.","Ectopic ACTH does not suppress with dexamethasone.","Adrenal tumors have low ACTH.","Exogenous steroids suppress ACTH.","Hyperaldosteronism causes hypertension and hypokalemia without cushingoid features."],
take:"Cushing workup: confirm high cortisol → ACTH level (low = adrenal) → high-dose dex (suppresses = pituitary; no = ectopic)."}]
});

MP.x("thyroid",{
flow:{t:"How the thyroid makes T₄ and T₃",s:[
["TSH stimulates the follicle","TSH binds its Gs receptor on follicular cells."],
["Iodide trapped","The Na⁺/I⁻ symporter (NIS) concentrates iodide. Blocked by perchlorate and pertechnetate."],
["Oxidation by TPO","Thyroid peroxidase oxidizes I⁻ to I₂ at the colloid border."],
["Organification","TPO attaches iodine to tyrosines on thyroglobulin → MIT and DIT. Blocked by PTU and methimazole."],
["Coupling","TPO joins DIT + DIT = T₄ and MIT + DIT = T₃."],
["Endocytosis and release","Thyroglobulin is taken back in and broken down; T₄ (mostly) and T₃ are released."],
["Peripheral activation","5′-deiodinase converts T₄ to active T₃ in tissues. PTU, β blockers and steroids inhibit this."]]},
quiz:[
{q:"Most circulating thyroid hormone is bound to:",o:["Albumin","Thyroxine-binding globulin","Transthyretin only","Free in plasma"],a:1,e:"TBG carries most; only free hormone is active."},
{q:"Graves disease is caused by:",o:["Anti-TPO antibodies destroying the gland","TSH receptor-stimulating antibodies","Pituitary adenoma","Excess iodine"],a:1,e:"Diffuse goiter, ophthalmopathy, pretibial myxedema; low TSH, high free T₄."},
{q:"The Wolff-Chaikoff effect is:",o:["Increased hormone synthesis with iodine excess","Temporary inhibition of hormone synthesis by large iodine doses","Iodine deficiency goiter","Conversion of T₄ to T₃"],a:1,e:"Used to prepare for thyroid surgery and in thyroid storm (after a thionamide)."},
{q:"Congenital hypothyroidism (cretinism) presents with:",o:["Tall stature","Pot belly, puffy face, umbilical hernia, protruding tongue and intellectual disability","Tachycardia","Weight loss"],a:1,e:"Screened at birth; early treatment prevents intellectual disability."},
{q:"Thyroid hormone increases heart rate mainly by:",o:["Decreasing β₁ receptors","Increasing β₁ receptor expression","Blocking vagal tone directly","Raising K⁺"],a:1,e:"This is why β blockers rapidly relieve thyrotoxic symptoms."},
{q:"Hashimoto thyroiditis is associated with:",o:["TSH receptor-stimulating antibodies","Anti-TPO and anti-thyroglobulin antibodies","Painful neck after a virus","Iodine excess only"],a:1,e:"Most common cause of hypothyroidism in iodine-sufficient regions; risk of thyroid lymphoma."},
{q:"Subclinical hypothyroidism means:",o:["Low TSH, normal T₄","High TSH, normal free T₄","High TSH, low T₄","Normal TSH, low T₃"],a:1,e:"The pituitary is working harder to keep T₄ normal."}],
cases:[
{stem:`A 32-year-old woman has 3 months of weight loss despite a good appetite, palpitations, heat intolerance and anxiety. Her eyes appear to bulge, and she has thickened, raised skin over her shins. The thyroid is diffusely enlarged with a bruit. Pulse is 118/min.

TSH < 0.01 mU/L; free T₄ 4.2 ng/dL (high). Radioiodine uptake is diffusely increased.`,q:"What drives her thyroid overactivity?",
o:["IgG antibodies that stimulate the TSH receptor","High TSH from a pituitary adenoma","Destruction of follicles releasing stored hormone","An autonomous single toxic nodule","Excess iodine intake"],a:0,
why:["Correct. Graves disease: thyroid-stimulating immunoglobulins mimic TSH, causing diffuse hyperplasia and high uptake. The same autoimmunity affects orbital fibroblasts (exophthalmos) and skin (pretibial myxedema).","TSH is suppressed.","Thyroiditis (subacute, painless) has LOW uptake.","A toxic adenoma shows a single hot nodule with suppressed tissue elsewhere.","Iodine-induced hyperthyroidism typically has low uptake."],
take:"Hyperthyroid with high diffuse uptake = Graves; with low uptake = thyroiditis or exogenous hormone."},
{stem:`A 58-year-old woman has 6 months of fatigue, constipation, cold intolerance, weight gain, dry skin and heavy periods. Her voice is hoarse. Reflexes show a slow relaxation phase. Pulse 54/min.

TSH 42 mU/L (high), free T₄ 0.4 ng/dL (low). Anti-TPO antibodies are strongly positive. Cholesterol is 290 mg/dL.`,q:"Which mechanism explains her high cholesterol?",
o:["Reduced hepatic LDL receptor expression lowers LDL clearance","Increased dietary cholesterol absorption","Thyroid hormone excess increasing hepatic synthesis","TSH directly stimulating cholesterol production in fat","Reduced bile acid secretion only"],a:0,
why:["Correct. T₃ normally induces LDL receptor genes. In hypothyroidism LDL receptors fall, so LDL accumulates. Treating with levothyroxine lowers cholesterol.","Absorption is not the main driver.","She is hypothyroid.","Not the main mechanism.","Not the main mechanism."],
take:"Always check TSH in new hyperlipidemia: hypothyroidism is a reversible cause."}]
});

MP.x("adrenal",{
flow:{t:"The adrenal gland from outside to inside — 'salt, sugar, sex'",s:[
["Capsule","Fibrous outer layer."],
["Zona glomerulosa → aldosterone","Controlled by angiotensin II and K⁺ (not much by ACTH). Na⁺ retention and K⁺/H⁺ excretion."],
["Zona fasciculata → cortisol","Controlled by ACTH; glucose, anti-inflammatory and vascular tone effects."],
["Zona reticularis → androgens","DHEA and androstenedione; ACTH-dependent."],
["21-hydroxylase deficiency","No aldosterone or cortisol; precursors shunted into androgens: salt wasting and ambiguous genitalia in girls."],
["Medulla → catecholamines","Chromaffin cells (neural crest) make epinephrine; cortisol from the cortex flows through and induces PNMT."],
["Pheochromocytoma","Medullary tumor: episodic headache, sweating, palpitations and hypertension; α blockade before β blockade."]]},
quiz:[
{q:"Primary adrenal insufficiency (Addison) causes:",o:["Hyponatremia, hyperkalemia and hypotension","Hypernatremia and hypokalemia","Hypertension","Low ACTH"],a:0,e:"Both cortisol and aldosterone are lost; ACTH is high (hyperpigmentation)."},
{q:"Secondary adrenal insufficiency (pituitary) differs from primary because:",o:["Aldosterone is preserved and there is no hyperpigmentation","Hyperkalemia is worse","ACTH is high","Salt wasting is more severe"],a:0,e:"Aldosterone is regulated mainly by RAAS, not ACTH."},
{q:"Conn syndrome (primary hyperaldosteronism) shows:",o:["High renin, high aldosterone","Low renin, high aldosterone, hypokalemia, hypertension","High renin, low aldosterone","Low renin, low aldosterone"],a:1,e:"Screen with aldosterone-to-renin ratio. Aldosterone escape prevents edema."},
{q:"Pheochromocytoma is best screened with:",o:["Serum cortisol","Plasma free metanephrines","ACTH","Renin"],a:1,e:"Metanephrines are continuously made from catecholamines in the tumor."},
{q:"Which hormone is the first-line drug for septic shock that does not respond to fluids and pressors?",o:["Hydrocortisone","Insulin","Aldosterone alone","Thyroxine"],a:0,e:"Cortisol permits vascular response to catecholamines."},
{q:"17α-hydroxylase deficiency causes:",o:["Hypotension and virilization","Hypertension, hypokalemia and lack of sex hormones","Salt wasting only","High cortisol"],a:1,e:"Excess mineralocorticoid precursors (11-deoxycorticosterone) cause hypertension; no androgens or estrogens."},
{q:"Cortisol raises blood glucose mainly by:",o:["Increasing insulin","Stimulating gluconeogenesis and causing insulin resistance","Blocking glucagon","Increasing glucose excretion"],a:1,e:"Steroid-induced hyperglycemia is common."}],
cases:[
{stem:`A 38-year-old woman has 6 months of fatigue, weight loss, salt craving and dizziness on standing. Her skin has darkened, especially the palmar creases and gums. She has hypothyroidism treated with levothyroxine.

BP 88/56 mm Hg. Na⁺ 128, K⁺ 5.9 mEq/L; glucose 62 mg/dL. 8 AM cortisol 2 µg/dL; ACTH markedly elevated. Cosyntropin stimulation produces no cortisol rise.`,q:"Which best explains her hyperkalemia?",
o:["Loss of aldosterone from destruction of the adrenal cortex","High ACTH stimulating K⁺ release","Cortisol deficiency causing K⁺ shift out of muscle","Hypothyroidism reducing K⁺ excretion","Excess salt intake"],a:0,
why:["Correct. Autoimmune Addison disease (with Hashimoto in autoimmune polyendocrine syndrome type 2) destroys all cortical zones. Without aldosterone, principal cells cannot secrete K⁺ or reabsorb Na⁺: hyperkalemia, hyponatremia, hypovolemia.","ACTH does not cause hyperkalemia.","Cortisol deficiency contributes to hypoglycemia and hypotension, not hyperkalemia.","Not the main cause.","Salt craving is a consequence."],
take:"Primary adrenal failure: no cortisol + no aldosterone + high ACTH = hypotension, hyperkalemia, hyponatremia, hyperpigmentation."},
{stem:`A 42-year-old man has had attacks of pounding headache, sweating and palpitations several times a week for 3 months. During an attack in clinic, BP is 220/120 mm Hg and pulse 128/min; between attacks it is 150/94.

Plasma free metanephrines are markedly elevated. CT shows a 4-cm right adrenal mass.`,q:"Before surgery, what should be started first, and why?",
o:["An α blocker (phenoxybenzamine), because β blockade alone leaves α₁ vasoconstriction unopposed","A β blocker, to slow the heart first","An ACE inhibitor","A loop diuretic to reduce volume","Spironolactone"],a:0,
why:["Correct. Pheochromocytoma: start α blockade 1–2 weeks before surgery and expand volume; add a β blocker only after α blockade. Unopposed α stimulation can cause a hypertensive crisis.","β blockers first are dangerous.","Not the key step.","Patients are already volume-contracted from vasoconstriction.","Not relevant."],
take:"Pheo: 'α before β.' Episodic headache, sweating, tachycardia with high metanephrines."}]
});

MP.x("pancreas",{
flow:{t:"How a β cell decides to release insulin",s:[
["Glucose enters via GLUT2","Blood glucose rises after a meal."],
["Glucokinase phosphorylates glucose","High Km enzyme = glucose sensor. Mutations cause MODY 2."],
["ATP rises","Glycolysis and oxidative metabolism increase the ATP/ADP ratio."],
["K_ATP channels close","ATP binds the channel (Kir6.2/SUR1). Sulfonylureas close it directly; diazoxide keeps it open."],
["Membrane depolarizes","Voltage-gated L-type Ca²⁺ channels open."],
["Ca²⁺ triggers exocytosis","Insulin and C-peptide are released in equal amounts."],
["Incretins amplify","GLP-1 and GIP (via cAMP) boost release only when glucose is high — low hypoglycemia risk."]]},
quiz:[
{q:"Glucagon raises blood glucose mainly by:",o:["Muscle glycogenolysis","Hepatic glycogenolysis and gluconeogenesis","Decreasing insulin","Increasing intestinal absorption"],a:1,e:"Muscle lacks glucagon receptors."},
{q:"Which is NOT an action of insulin?",o:["Stimulating lipogenesis","Moving K⁺ into cells","Stimulating hormone-sensitive lipase","Promoting glycogen synthesis"],a:2,e:"Insulin inhibits hormone-sensitive lipase, stopping fat breakdown (no ketones)."},
{q:"Type 1 diabetes is characterized by:",o:["Insulin resistance with obesity","Autoimmune destruction of β cells, absolute insulin deficiency","Normal C-peptide","Amyloid deposition in islets"],a:1,e:"Anti-GAD and other antibodies; prone to DKA."},
{q:"Sulfonylureas can cause:",o:["Hyperkalemia","Hypoglycemia and weight gain","Lactic acidosis","Genital infections"],a:1,e:"They release insulin regardless of glucose."},
{q:"Which tissue takes up glucose independently of insulin?",o:["Skeletal muscle","Adipose","Brain and RBCs","Heart at rest"],a:2,e:"Brain (GLUT1/3), RBCs (GLUT1), liver (GLUT2), β cells, kidney and lens don't need insulin."},
{q:"Metformin lowers glucose mainly by:",o:["Releasing insulin","Decreasing hepatic gluconeogenesis","Blocking SGLT2","Increasing GLP-1"],a:1,e:"Activates AMPK; no hypoglycemia alone; rare lactic acidosis."},
{q:"In type 2 diabetes, DKA is uncommon because:",o:["Insulin is absent","Residual insulin suppresses lipolysis and ketogenesis","Glucagon is low","Glucose is low"],a:1,e:"Small amounts of insulin block ketogenesis; hyperosmolar hyperglycemic state is more typical."}],
cases:[
{stem:`A 42-year-old woman has episodes of confusion, sweating and tremor before breakfast and after exercise that resolve when she eats. She has gained 7 kg this year.

During a monitored fast at 22 hours: glucose 38 mg/dL, insulin high, C-peptide high, proinsulin high. Sulfonylurea screen negative. CT shows a 1.5-cm pancreatic mass.`,q:"What is the diagnosis?",
o:["Insulinoma","Factitious insulin injection","Sulfonylurea ingestion","Adrenal insufficiency","Glucagonoma"],a:0,
why:["Correct. Endogenous hyperinsulinism: high insulin AND high C-peptide with a negative sulfonylurea screen and a pancreatic mass = insulinoma (Whipple triad).","Injected insulin has no C-peptide, so C-peptide would be low.","Sulfonylureas also raise C-peptide, but the screen is negative.","Adrenal insufficiency would have low insulin during hypoglycemia.","Glucagonoma causes hyperglycemia."],
take:"Hypoglycemia: low C-peptide = exogenous insulin; high C-peptide = insulinoma or sulfonylurea (check drug screen)."},
{stem:`A 12-year-old boy has 3 weeks of thirst, frequent urination and weight loss, and today has vomiting and abdominal pain. He is breathing deeply and his breath smells fruity.

Glucose 480 mg/dL, pH 7.12, HCO₃⁻ 9 mEq/L, anion gap 26; serum β-hydroxybutyrate high.`,q:"Why does insulin deficiency cause ketone production?",
o:["Without insulin, hormone-sensitive lipase is active and the liver oxidizes the flood of fatty acids into ketone bodies","Glucose itself is converted to ketones","Ketones come from muscle protein only","Insulin deficiency blocks ketone excretion","Glucagon is suppressed"],a:0,
why:["Correct. Insulin normally inhibits lipolysis. Without it (and with high glucagon), fatty acids pour into the liver, where β-oxidation produces acetyl-CoA beyond the TCA cycle's capacity, generating acetoacetate and β-hydroxybutyrate.","Glucose is not converted to ketones.","Ketones come mostly from fatty acids.","The problem is overproduction.","Glucagon is high."],
take:"DKA = no insulin + high glucagon → lipolysis → ketogenesis → high AG acidosis. Treat: fluids, insulin, K⁺ monitoring."}]
});

MP.x("calcium",{
flow:{t:"When blood calcium falls: the PTH response",s:[
["Ionized Ca²⁺ falls","Calcium-sensing receptors on parathyroid chief cells detect it."],
["PTH is released","Within minutes."],
["Bone: osteoclasts activated (indirectly)","PTH acts on osteoblasts, which express RANKL; RANKL activates osteoclasts to release Ca²⁺ and phosphate."],
["Kidney DCT: more Ca²⁺ reabsorbed","PTH increases distal Ca²⁺ reabsorption."],
["Kidney PCT: phosphate excreted","PTH removes NaPi-2 transporters — 'phosphate trashing hormone.'"],
["Kidney: 1α-hydroxylase activated","Calcitriol is made in the proximal tubule."],
["Gut: calcitriol absorbs Ca²⁺ and phosphate","Calcium rises back to normal and PTH falls."]]},
quiz:[
{q:"Primary hyperparathyroidism typically shows:",o:["High Ca²⁺, low phosphate, high PTH","Low Ca²⁺, high PTH","High Ca²⁺, low PTH","Low Ca²⁺, low phosphate"],a:0,e:"Usually a parathyroid adenoma: 'stones, bones, groans, thrones and psychiatric overtones.'"},
{q:"In chronic kidney disease, secondary hyperparathyroidism occurs because of:",o:["High calcitriol","Phosphate retention, low calcitriol and high FGF23","Parathyroid adenoma","High serum calcium"],a:1,e:"Low Ca²⁺ and high phosphate drive PTH up; renal osteodystrophy follows."},
{q:"Trousseau sign (carpal spasm with BP cuff inflation) indicates:",o:["Hypercalcemia","Hypocalcemia","Hypokalemia","Hypernatremia"],a:1,e:"Low Ca²⁺ increases nerve excitability (Na⁺ channels open more easily). Chvostek sign: facial twitch."},
{q:"Calcitonin is made by:",o:["Parathyroid chief cells","Thyroid parafollicular C cells","Kidney","Osteoblasts"],a:1,e:"Minor role in humans; a tumor marker for medullary thyroid carcinoma."},
{q:"Vitamin D deficiency in children causes:",o:["Osteoporosis","Rickets","Paget disease","Osteopetrosis"],a:1,e:"Poor mineralization: bowed legs, rachitic rosary. In adults: osteomalacia."},
{q:"After thyroidectomy, a patient develops perioral numbness. The most likely cause is:",o:["Hypercalcemia","Hypoparathyroidism from removed or injured parathyroids","Hyperkalemia","Thyroid storm"],a:1,e:"Low PTH → hypocalcemia within 1–2 days."},
{q:"Hypomagnesemia causes hypocalcemia because low Mg²⁺:",o:["Increases calcitonin","Impairs PTH secretion and action","Binds calcium","Increases vitamin D"],a:1,e:"Correct magnesium first."}],
cases:[
{stem:`A 56-year-old woman has 6 months of fatigue, constipation and low mood. She passed a kidney stone last year. Bone densitometry shows osteoporosis at the distal radius.

Serum Ca²⁺ 11.6 mg/dL, phosphate 2.2 mg/dL, PTH 140 pg/mL (high), creatinine normal. 24-hour urinary calcium is high.`,q:"What is the most likely cause?",
o:["Parathyroid adenoma","Humoral hypercalcemia of malignancy","Familial hypocalciuric hypercalcemia","Vitamin D intoxication","Secondary hyperparathyroidism from kidney disease"],a:0,
why:["Correct. Primary hyperparathyroidism: high Ca²⁺ with inappropriately high PTH, low phosphate (phosphaturia), kidney stones and cortical bone loss.","PTHrP-mediated hypercalcemia suppresses PTH.","FHH has low urinary calcium.","Vitamin D excess suppresses PTH and raises phosphate.","Secondary hyperparathyroidism has low or normal Ca²⁺."],
take:"High Ca²⁺ + high (or 'normal') PTH = primary hyperparathyroidism. High Ca²⁺ + low PTH = malignancy, vitamin D, granulomas."},
{stem:`A 64-year-old man on hemodialysis for 6 years has bone pain and itching.

Serum Ca²⁺ 8.2 mg/dL (low-normal), phosphate 7.8 mg/dL (high), PTH 920 pg/mL (very high), 1,25-(OH)₂D low. X-ray shows subperiosteal bone resorption of the finger phalanges.`,q:"Which mechanism best explains his PTH level?",
o:["Phosphate retention and loss of 1α-hydroxylase activity lower Ca²⁺ and calcitriol, driving parathyroid hyperplasia","A parathyroid adenoma secreting autonomously from the start","PTH-related peptide from a tumor","Excess vitamin D supplements","Hypermagnesemia"],a:0,
why:["Correct. Secondary hyperparathyroidism of CKD: failing kidneys retain phosphate and cannot make calcitriol; FGF23 rises. All drive PTH up and the glands enlarge (renal osteodystrophy). Treat with phosphate binders, calcitriol analogs and calcimimetics.","Autonomous secretion (tertiary) can develop later, with high Ca²⁺.","PTHrP would suppress PTH.","Vitamin D excess would raise Ca²⁺ and suppress PTH.","Not the mechanism."],
take:"CKD: ↑ phosphate, ↓ calcitriol, ↓ Ca²⁺ → ↑ PTH (secondary). If Ca²⁺ becomes high with high PTH → tertiary."}]
});

MP.x("repro",{
curve:{t:"Hormones across a 28-day menstrual cycle",x:"Day of cycle",y:"Relative level",xr:[0,28],yr:[0,105],xt:[0,7,14,21,28],yt:[0,50,100],
pts:[[0,10],[4,12],[8,13],[11,16],[12.5,30],[14,100],[15.5,30],[17,12],[21,8],[25,8],[28,10]],
ex:[{m:1,lab:"Estradiol",pts:[[0,8],[4,14],[8,30],[12,72],[13,60],[15,30],[18,40],[21,48],[25,30],[28,8]],at:3},{m:4,lab:"Progesterone",pts:[[0,3],[10,3],[14,6],[17,30],[21,68],[24,45],[28,4]],at:4}],
m:[[1,"Menses and early follicular phase","Low estrogen and progesterone. FSH rises and recruits follicles."],
[3,"Dominant follicle grows","Granulosa cells make rising estradiol (aromatase converts theca androgens). The endometrium proliferates."],
[5,"LH surge — day 14","When estradiol stays high (> ~200 pg/mL for ~2 days), negative feedback flips to positive feedback and triggers the LH surge."],
[6,"Ovulation","About 24–36 hours after the surge the follicle ruptures; basal body temperature rises."],
[8,"Luteal phase","The corpus luteum secretes progesterone (and estradiol); the endometrium becomes secretory. The luteal phase is fixed at ~14 days."],
[10,"Luteolysis and menses","Without hCG, the corpus luteum dies; progesterone falls and the lining sheds."]]},
flow:{t:"From fertilization to a positive pregnancy test",s:[
["Fertilization in the ampulla","Within 24 hours of ovulation."],
["Cleavage and travel","The zygote divides as it moves down the fallopian tube."],
["Implantation (day 6–7)","The blastocyst implants in the secretory endometrium."],
["Syncytiotrophoblast makes hCG","hCG has an α subunit identical to LH, FSH and TSH; its β subunit is unique."],
["hCG rescues the corpus luteum","Progesterone keeps the endometrium; no menses."],
["Positive test","Serum hCG is detectable about 8 days after fertilization; levels double every ~2 days early on."],
["Placenta takes over (weeks 8–10)","The placenta then makes enough progesterone itself."]]},
quiz:[
{q:"Which cells make testosterone in response to LH?",o:["Sertoli cells","Leydig cells","Granulosa cells","Spermatogonia"],a:1,e:"FSH acts on Sertoli cells (ABP, inhibin, spermatogenesis)."},
{q:"Basal body temperature rises after ovulation because of:",o:["Estradiol","Progesterone","FSH","Prolactin"],a:1,e:"Progesterone is thermogenic."},
{q:"Menopause is characterized by:",o:["Low FSH","High FSH and LH with low estradiol","High estradiol","Low LH"],a:1,e:"Ovarian failure removes feedback; FSH is the most sensitive marker."},
{q:"Which hormone makes the endometrium secretory?",o:["Estrogen","Progesterone","FSH","Oxytocin"],a:1,e:"Estrogen = proliferative; progesterone = secretory."},
{q:"Klinefelter syndrome (47,XXY) shows:",o:["Low FSH and LH","High FSH and LH, low testosterone, small firm testes","High testosterone","Normal hormones"],a:1,e:"Primary hypogonadism with seminiferous tubule dysgenesis."},
{q:"Combined oral contraceptives prevent ovulation mainly by:",o:["Blocking LH surge through negative feedback on GnRH, LH and FSH","Destroying follicles","Increasing FSH","Thinning cervical mucus only"],a:0,e:"Progestin also thickens cervical mucus and thins the endometrium."},
{q:"The length of which phase varies most between cycles?",o:["Luteal","Follicular","Menses","Ovulation"],a:1,e:"Ovulation occurs 14 days before menses; the follicular phase varies."}],
cases:[
{stem:`A 26-year-old woman has irregular periods every 2–4 months since menarche, acne and excess hair on her chin and abdomen. BMI is 33. She is trying to conceive.

LH/FSH ratio is 3:1; testosterone is mildly elevated; prolactin and TSH are normal. Fasting insulin is high. Ultrasound shows enlarged ovaries with many small peripheral follicles.`,q:"Why does she not ovulate regularly?",
o:["High LH and androgens with insulin resistance stop follicles from maturing to dominance","Low FSH from hyperprolactinemia","Primary ovarian failure","Low LH from GnRH deficiency","Thyroid hormone excess"],a:0,
why:["Correct. Polycystic ovary syndrome: high LH drives theca cell androgen production, insulin amplifies it, and the relatively low FSH means no follicle becomes dominant — anovulation. Weight loss, metformin and letrozole can help fertility.","Prolactin is normal.","Ovarian failure has high FSH and low estrogen.","LH is high.","TSH is normal."],
take:"PCOS: anovulation + hyperandrogenism + polycystic ovaries; associated with insulin resistance. Unopposed estrogen raises endometrial cancer risk."},
{stem:`A 29-year-old woman has 7 weeks of amenorrhea and new lower abdominal pain with light vaginal bleeding. She is lightheaded. BP 96/60 mm Hg.

Serum β-hCG 3,200 mIU/mL. Transvaginal ultrasound shows no intrauterine gestational sac and free fluid in the pelvis.`,q:"What is the most likely diagnosis?",
o:["Ruptured ectopic pregnancy","Normal early intrauterine pregnancy","Complete abortion","Corpus luteum cyst without pregnancy","Molar pregnancy"],a:0,
why:["Correct. With β-hCG above the discriminatory zone (~1,500–3,500), an intrauterine sac should be visible. Its absence, pelvic fluid and hypotension indicate a ruptured ectopic pregnancy — usually tubal (prior PID is a risk factor). Emergency surgery.","An intrauterine sac would be seen at this hCG.","After a complete abortion hCG falls and there is no free fluid with hypotension.","hCG would be negative.","Molar pregnancy shows a 'snowstorm' uterus and very high hCG."],
take:"Positive hCG + empty uterus above the discriminatory zone = ectopic until proven otherwise."}]
});
