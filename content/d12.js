/* Disease atlas: endocrine (pathology) */
{
const D=(id,les,sys,o)=>MP.dz(id,Object.assign({les,sys},o));
const E="Endocrine";

/* thyroid */
D("graves","p-thyroid",E,{n:"Graves disease",def:"Autoimmune hyperthyroidism from TSH-receptor stimulating antibodies.",micro:"Hyperplastic follicles with scalloped pale colloid.",clin:"Diffuse goitre, ophthalmopathy (exophthalmos), pretibial myxedema, thyroid acropachy; low TSH, high T4, diffuse uptake.",tx:"Methimazole (PTU in 1st trimester), radioiodine, surgery; β-blockers."});
D("hashimoto","p-thyroid",E,{n:"Hashimoto thyroiditis",def:"Autoimmune destruction of the thyroid; most common cause of hypothyroidism where iodine is sufficient.",micro:"Lymphoid follicles with germinal centres, Hürthle (oncocytic) cells.",clin:"Painless goitre, hypothyroidism; anti-TPO; ↑ B-cell lymphoma risk.",tx:"Levothyroxine."});
D("subacute-thyroiditis","p-thyroid",E,{n:"Subacute granulomatous (de Quervain) thyroiditis",def:"Painful thyroiditis after a viral infection.",micro:"Granulomas with giant cells around colloid.",clin:"Tender gland, fever, high ESR; transient hyperthyroidism then hypothyroidism; low uptake.",tx:"NSAIDs, steroids, β-blockers."});
D("painless-thyroiditis","p-thyroid",E,{n:"Painless and postpartum thyroiditis",def:"Lymphocytic thyroiditis with transient thyrotoxicosis, often after pregnancy.",clin:"Painless; low uptake; may become permanent hypothyroidism."});
D("multinodular-goitre","p-thyroid",E,{n:"Multinodular goitre",def:"Enlarged nodular thyroid from repeated hyperplasia and involution.",cause:"Iodine deficiency (endemic), dyshormonogenesis.",clin:"Compression (trachea, esophagus), toxic MNG (Plummer)."});
D("toxic-adenoma","p-thyroid",E,{n:"Toxic adenoma",def:"Autonomous hyperfunctioning follicular adenoma.",mech:"TSH receptor or GNAS mutations.",clin:"Hot nodule; rest of gland suppressed."});
D("follicular-adenoma","p-thyroid",E,{n:"Follicular adenoma",def:"Benign encapsulated follicular tumour without capsular or vascular invasion."});
D("ptc","p-thyroid",E,{n:"Papillary thyroid carcinoma",def:"Most common thyroid cancer.",cause:"Radiation; BRAF V600E, RET/PTC.",micro:"Papillae, Orphan Annie nuclei, grooves, psammoma bodies.",clin:"Neck nodes; excellent prognosis.",tx:"Thyroidectomy ± radioiodine."});
D("ftc","p-thyroid",E,{n:"Follicular thyroid carcinoma",def:"Malignant follicular tumour defined by capsular/vascular invasion.",cause:"RAS, PAX8-PPARG; iodine deficiency.",clin:"Hematogenous spread to bone and lung."});
D("mtc","p-thyroid",E,{n:"Medullary thyroid carcinoma",def:"Malignant tumour of parafollicular C cells.",mech:"RET (sporadic or MEN2).",micro:"Nests of cells in amyloid stroma (calcitonin).",clin:"Calcitonin, CEA; diarrhea, flushing.",tx:"Total thyroidectomy."});
D("atc","p-thyroid",E,{n:"Anaplastic thyroid carcinoma",def:"Undifferentiated, highly aggressive thyroid cancer.",clin:"Elderly; rapidly enlarging neck mass, stridor, dysphagia; TP53; near-uniformly fatal."});
D("thyroglossal","p-thyroid2",E,{n:"Thyroglossal duct cyst",def:"Remnant of the thyroglossal duct.",clin:"Midline neck cyst that moves with swallowing and tongue protrusion; infection.",tx:"Sistrunk operation."});
D("congenital-hypothyroid","p-thyroid2",E,{n:"Congenital hypothyroidism",def:"Thyroid hormone deficiency from birth.",cause:"Dysgenesis, dyshormonogenesis, iodine deficiency (cretinism).",clin:"Poor feeding, jaundice, macroglossia, umbilical hernia, hypotonia; intellectual disability if untreated.",tx:"Levothyroxine after newborn screening."});
D("thyroid-storm","p-thyroid2",E,{n:"Thyroid storm",def:"Life-threatening decompensated thyrotoxicosis.",cause:"Surgery, infection, childbirth, iodine load in untreated hyperthyroidism.",clin:"Fever, tachyarrhythmia, heart failure, delirium, vomiting.",tx:"β-blocker, PTU, iodine, steroids, cooling."});
D("myxedema-coma","p-thyroid2",E,{n:"Myxedema coma",def:"Decompensated severe hypothyroidism.",clin:"Hypothermia, bradycardia, hyponatremia, hypoventilation, coma.",tx:"IV levothyroxine and hydrocortisone."});
D("riedel","p-thyroid2",E,{n:"Riedel thyroiditis",def:"IgG4-related fibrosis of the thyroid extending into neck structures.",clin:"Rock-hard fixed goitre mimicking cancer; hypothyroidism, hypoparathyroidism."});
D("amiodarone-thyroid","p-thyroid2",E,{n:"Amiodarone thyroid disease",def:"Iodine-rich drug causing hypothyroidism or thyrotoxicosis (type 1 iodine-induced, type 2 destructive)."});

/* pituitary and parathyroid */
D("prolactinoma","p-pitpara",E,{n:"Prolactinoma",def:"Most common functioning pituitary adenoma.",clin:"Galactorrhea, amenorrhea, infertility, low libido; mass effect in men.",tx:"Dopamine agonists (cabergoline)."});
D("acromegaly","p-pitpara",E,{n:"Acromegaly and gigantism",def:"GH excess from a somatotroph adenoma.",clin:"Coarse features, large hands/feet, jaw, macroglossia, sweating, diabetes, cardiomyopathy; gigantism before epiphyseal fusion.",dx:"High IGF-1; GH not suppressed by glucose.",tx:"Transsphenoidal surgery, octreotide, pegvisomant."});
D("cushing-disease","p-pitpara",E,{n:"Cushing disease",def:"ACTH-secreting pituitary adenoma.",dx:"High ACTH, suppression with high-dose dexamethasone, MRI, petrosal sinus sampling."});
D("nonfunc-adenoma","p-pitpara",E,{n:"Non-functioning pituitary adenoma",def:"Hormonally inactive pituitary tumour (often gonadotroph).",clin:"Bitemporal hemianopia, headache, hypopituitarism, mild hyperprolactinemia (stalk effect)."});
D("sheehan","p-pitpara",E,{n:"Sheehan syndrome",def:"Postpartum pituitary infarction after hemorrhage.",clin:"Failure to lactate, amenorrhea, hypothyroidism, adrenal insufficiency."});
D("apoplexy","p-pitpara",E,{n:"Pituitary apoplexy",def:"Hemorrhage or infarction of a pituitary adenoma.",clin:"Sudden headache, visual loss, ophthalmoplegia, adrenal crisis.",tx:"Steroids; surgical decompression."});
D("craniopharyngioma","p-pitpara",E,{n:"Craniopharyngioma",def:"Benign suprasellar tumour from Rathke pouch remnants.",micro:"Calcified, cystic; machinery-oil fluid; wet keratin (adamantinomatous).",clin:"Children: bitemporal hemianopia, growth failure, diabetes insipidus."});
D("di","p-pitpara",E,{n:"Diabetes insipidus",def:"Central (no ADH) or nephrogenic (renal resistance) failure to concentrate urine.",cause:"Central: trauma, surgery, tumours, LCH; nephrogenic: lithium, hypercalcemia, hypokalemia, V2/AQP2 mutations.",clin:"Polyuria, polydipsia, hypernatremia.",dx:"Water deprivation then desmopressin.",tx:"Desmopressin (central); thiazides, amiloride (nephrogenic)."});
D("siadh","p-pitpara",E,{n:"SIADH",def:"Excess ADH causing euvolemic hyponatremia.",cause:"Small cell lung cancer, CNS disease, lung disease, drugs (SSRIs, carbamazepine, cyclophosphamide).",tx:"Fluid restriction, salt tablets, tolvaptan; correct slowly (osmotic demyelination)."});
D("phpt","p-pitpara",E,{n:"Primary hyperparathyroidism",def:"Autonomous PTH secretion, usually from a single adenoma.",clin:"Often asymptomatic hypercalcemia; stones, bones, groans, psychiatric overtones.",tx:"Parathyroidectomy."});
D("shpt","p-pitpara",E,{n:"Secondary and tertiary hyperparathyroidism",def:"PTH rise from low calcium/high phosphate (CKD, vitamin D deficiency); tertiary when glands become autonomous."});
D("hypopara","p-pitpara",E,{n:"Hypoparathyroidism",def:"Low PTH.",cause:"Thyroid/parathyroid surgery, autoimmune (APS-1), DiGeorge, hypomagnesemia.",clin:"Tetany, Chvostek/Trousseau, seizures, long QT, basal ganglia calcification."});

/* calcium and bone */
D("hypercalcemia-malig","p-calcium",E,{n:"Hypercalcemia of malignancy",def:"Raised calcium from PTHrP, osteolytic metastases or calcitriol.",clin:"Often severe and rapid; low PTH.",tx:"Saline, bisphosphonate, denosumab, calcitonin."});
D("fhh","p-calcium",E,{n:"Familial hypocalciuric hypercalcemia",def:"Inactivating CaSR mutation raising the calcium set point.",clin:"Mild asymptomatic hypercalcemia, low urine calcium; no treatment."});
D("pseudohypopara","p-calcium",E,{n:"Pseudohypoparathyroidism",def:"PTH resistance from GNAS mutation.",clin:"Low calcium, high phosphate, high PTH; Albright hereditary osteodystrophy."});
D("rickets","p-calcium",E,{n:"Rickets",def:"Defective mineralisation of growing bone.",cause:"Vitamin D deficiency, X-linked hypophosphatemia, CKD.",clin:"Bowed legs, rachitic rosary, wide wrists, craniotabes; low phosphate, high ALP."});
D("osteomalacia","p-calcium",E,{n:"Osteomalacia",def:"Defective mineralisation of adult bone.",clin:"Bone pain, proximal weakness, Looser zones."});
D("osteoporosis","p-calcium",E,{n:"Osteoporosis",def:"Low bone mass with normal mineralisation.",cause:"Menopause, aging, steroids, smoking, alcohol, hyperthyroidism, heparin.",clin:"Vertebral, hip and wrist fractures; normal labs.",tx:"Bisphosphonates, denosumab, teriparatide, romosozumab."});
D("renal-osteodystrophy","p-calcium",E,{n:"Renal osteodystrophy",def:"Bone disease of CKD.",clin:"Secondary hyperparathyroidism, osteitis fibrosa cystica, adynamic bone, vascular calcification (calciphylaxis)."});

/* adrenal */
D("cushing-syndrome","p-adrenal",E,{n:"Cushing syndrome",def:"Chronic glucocorticoid excess.",cause:"Exogenous steroids (most), pituitary adenoma, ectopic ACTH, adrenal adenoma/carcinoma.",clin:"Central obesity, moon face, buffalo hump, purple striae, proximal weakness, diabetes, hypertension, osteoporosis.",dx:"24-h urine cortisol, late-night salivary cortisol, low-dose dexamethasone test; then ACTH."});
D("conn","p-adrenal",E,{n:"Primary aldosteronism",def:"Autonomous aldosterone secretion (adenoma or bilateral hyperplasia).",clin:"Hypertension, hypokalemia, metabolic alkalosis; high aldosterone, low renin.",tx:"Adrenalectomy (adenoma), spironolactone."});
D("cah","p-adrenal",E,{n:"Congenital adrenal hyperplasia",def:"Inherited cortisol synthesis defects with ACTH-driven adrenal hyperplasia.",mech:"21-hydroxylase (most): salt wasting, virilisation; 11β-hydroxylase: virilisation + hypertension; 17α-hydroxylase: hypertension, no sex steroids.",clin:"Ambiguous genitalia in girls, salt-wasting crisis in neonates; ↑ 17-OH progesterone.",tx:"Glucocorticoids, fludrocortisone."});
D("addison","p-adrenal",E,{n:"Primary adrenal insufficiency (Addison disease)",def:"Destruction of the adrenal cortex.",cause:"Autoimmune (most in developed countries), TB (worldwide), metastases, hemorrhage, HIV-related infections.",clin:"Fatigue, weight loss, hyperpigmentation, hypotension, hyponatremia, hyperkalemia.",tx:"Hydrocortisone, fludrocortisone; sick-day rules."});
D("waterhouse","p-adrenal",E,{n:"Waterhouse–Friderichsen syndrome",def:"Bilateral adrenal hemorrhage in fulminant sepsis (meningococcus).",clin:"Shock, purpura, DIC, adrenal crisis."});
D("pheo","p-adrenal",E,{n:"Pheochromocytoma",def:"Catecholamine-secreting tumour of adrenal medulla chromaffin cells.",clin:"Episodic headache, sweating, palpitations, hypertension; MEN2, VHL, NF1, SDH.",dx:"Plasma/urine metanephrines.",tx:"α-blockade then β-blockade, then adrenalectomy."});
D("neuroblastoma","p-adrenal",E,{n:"Neuroblastoma",def:"Malignant neural crest tumour of children, often adrenal.",micro:"Small round blue cells, Homer Wright rosettes.",clin:"Abdominal mass crossing midline, opsoclonus-myoclonus, raccoon eyes; ↑ HVA/VMA; MYCN amplification = poor."});
D("adrenal-incidentaloma","p-adrenal",E,{n:"Adrenal incidentaloma and adrenocortical carcinoma",def:"Adrenal mass found on imaging; most are non-functioning adenomas.",clin:"Test for cortisol, aldosterone, catecholamines; carcinoma if large (> 4–6 cm), heterogeneous, mixed hormones."});

/* diabetes */
D("t1dm","p-diabetes",E,{n:"Type 1 diabetes",def:"Autoimmune β-cell destruction causing absolute insulin deficiency.",micro:"Insulitis (lymphocytes in islets).",clin:"Young; polyuria, polydipsia, weight loss, DKA; anti-GAD, IA-2, ZnT8; HLA-DR3/DR4.",tx:"Insulin."});
D("t2dm","p-diabetes",E,{n:"Type 2 diabetes",def:"Insulin resistance with progressive β-cell failure.",micro:"Islet amyloid (amylin).",clin:"Obesity, family history; HHS; microvascular and macrovascular complications.",tx:"Lifestyle, metformin, SGLT2 inhibitors, GLP-1 agonists, insulin."});
D("dka","p-diabetes",E,{n:"Diabetic ketoacidosis",def:"Insulin deficiency with ketosis and anion gap acidosis.",clin:"Kussmaul breathing, fruity breath, abdominal pain, dehydration; total body potassium depleted.",tx:"Fluids, insulin, potassium."});
D("hhs","p-diabetes",E,{n:"Hyperosmolar hyperglycemic state",def:"Extreme hyperglycemia and hyperosmolarity without significant ketosis.",clin:"Elderly type 2; confusion, coma, severe dehydration."});
D("diab-nephropathy","p-diabetes",E,{n:"Diabetic complications",def:"Microvascular (retinopathy, nephropathy — Kimmelstiel–Wilson nodules, neuropathy) and macrovascular (MI, stroke, PAD) disease.",mech:"Non-enzymatic glycation (AGEs), polyol pathway (sorbitol), PKC activation."});
D("gdm","p-diabetes",E,{n:"Gestational diabetes",def:"Glucose intolerance first recognised in pregnancy.",clin:"Macrosomia, shoulder dystocia, neonatal hypoglycemia; later type 2 diabetes."});
D("mody","p-diabetes",E,{n:"Maturity-onset diabetes of the young",def:"Monogenic autosomal dominant diabetes (GCK, HNF1A).",clin:"Young, non-obese, strong family history; HNF1A responds to sulfonylureas."});

/* growth and puberty */
D("ghd","p-growth",E,{n:"Growth hormone deficiency",def:"Low GH causing poor growth velocity in children.",dx:"Low IGF-1, failed stimulation tests.",tx:"Recombinant GH."});
D("constitutional-delay","p-growth",E,{n:"Constitutional delay of growth and puberty",def:"Normal variant: slow growth, late puberty, delayed bone age, normal final height."});
D("precocious-puberty","p-growth",E,{n:"Precocious puberty",def:"Puberty before 8 (girls) or 9 (boys).",cause:"Central: idiopathic, hypothalamic hamartoma, CNS lesions; peripheral: CAH, McCune–Albright, tumours, exogenous steroids.",tx:"GnRH agonist for central."});
D("mccune-albright","p-growth",E,{n:"McCune–Albright syndrome",def:"Mosaic activating GNAS mutation.",clin:"Café-au-lait spots (coast of Maine), polyostotic fibrous dysplasia, peripheral precocious puberty, other hormone excess."});
D("klinefelter","p-growth",E,{n:"Klinefelter syndrome",def:"47,XXY primary hypogonadism.",micro:"Hyalinised tubules, Leydig clusters.",clin:"Tall, small firm testes, gynecomastia, infertility; ↑ breast cancer, germ cell tumours."});
D("turner","p-growth",E,{n:"Turner syndrome",def:"45,X (or mosaic) with ovarian failure.",clin:"Short stature, webbed neck, shield chest, lymphedema, streak ovaries, bicuspid aortic valve, coarctation, horseshoe kidney.",tx:"GH, estrogen."});
D("kallmann","p-growth",E,{n:"Kallmann syndrome",def:"Hypogonadotropic hypogonadism with anosmia from failed GnRH neuron migration."});
D("ais","p-growth",E,{n:"Androgen insensitivity syndrome",def:"46,XY with androgen receptor defect.",clin:"Female phenotype, blind vagina, no uterus, undescended testes; high testosterone and LH."});
D("pcos","p-growth",E,{n:"Polycystic ovary syndrome",def:"Hyperandrogenism, ovulatory dysfunction and polycystic ovaries.",clin:"Hirsutism, acne, irregular periods, infertility, obesity, insulin resistance; endometrial cancer risk.",tx:"Weight loss, OCPs, metformin, letrozole for fertility."});
D("gynecomastia","p-growth",E,{n:"Gynecomastia",def:"Benign enlargement of male breast glandular tissue.",cause:"Puberty, aging, cirrhosis, drugs (spironolactone), Klinefelter, testicular tumours."});
D("metabolic-syndrome","p-growth",E,{n:"Metabolic syndrome",def:"Cluster of central obesity, high triglycerides, low HDL, hypertension and high fasting glucose.",clin:"Insulin resistance; acanthosis nigricans; cardiovascular disease and type 2 diabetes risk."});

/* MEN and others */
D("men1","p-men",E,{n:"Multiple endocrine neoplasia type 1",def:"MEN1 (menin) mutation.",clin:"Parathyroid hyperplasia, pituitary adenoma, pancreatic/duodenal NETs."});
D("men2a","p-men",E,{n:"Multiple endocrine neoplasia type 2A",def:"RET activating mutation.",clin:"Medullary thyroid carcinoma, pheochromocytoma, parathyroid hyperplasia."});
D("men2b","p-men",E,{n:"Multiple endocrine neoplasia type 2B",def:"RET M918T mutation.",clin:"Early aggressive medullary carcinoma, pheochromocytoma, mucosal neuromas, marfanoid habitus."});
D("vhl","p-men",E,{n:"von Hippel–Lindau syndrome",def:"VHL tumour suppressor loss (chromosome 3p).",clin:"Hemangioblastomas, clear cell RCC, pheochromocytoma, pancreatic cysts/NETs."});
D("carney","p-men",E,{n:"Carney complex",def:"PRKAR1A mutation.",clin:"Spotty pigmentation, cardiac and skin myxomas, PPNAD (Cushing), acromegaly."});
D("paraganglioma","p-men",E,{n:"Paraganglioma",def:"Extra-adrenal neural crest tumour.",micro:"Zellballen nests with sustentacular cells.",clin:"Carotid body, jugulotympanic, sympathetic chain; SDH mutations."});
D("paraneoplastic-endo","p-men",E,{n:"Paraneoplastic endocrine syndromes",def:"Hormones made by non-endocrine tumours.",clin:"Ectopic ACTH and SIADH (small cell lung), PTHrP (squamous cell), EPO (RCC, HCC), IGF-2 (large mesenchymal tumours), hCG (germ cell)."});
D("pineal-tumour","p-men",E,{n:"Pineal tumours",def:"Germinoma (most common), pineocytoma, pineoblastoma.",clin:"Parinaud syndrome, obstructive hydrocephalus, precocious puberty (hCG)."});
}
