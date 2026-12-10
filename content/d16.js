/* Disease atlas: general pathology and special topics */
{
const D=(id,les,sys,o)=>MP.dz(id,Object.assign({les,sys},o));
const G="General pathology",SP="Special topics";

/* cell injury */
D("hypertrophy","p-adapt",G,{n:"Hypertrophy and hyperplasia",def:"Increase in cell size (hypertrophy) or number (hyperplasia) in response to demand or hormones.",clin:"Physiological (uterus in pregnancy, athlete's heart) or pathological (hypertensive LVH, endometrial hyperplasia, BPH)."});
D("atrophy","p-adapt",G,{n:"Atrophy",def:"Shrinkage of cells by loss of substance (ubiquitin–proteasome, autophagy).",cause:"Disuse, denervation, ischemia, malnutrition, loss of hormones, pressure, aging."});
D("metaplasia","p-adapt",G,{n:"Metaplasia",def:"Reversible replacement of one differentiated cell type by another.",clin:"Squamous metaplasia in smokers' bronchi, Barrett esophagus; can progress to dysplasia (not in myositis ossificans).",hy:"Vitamin A deficiency causes squamous metaplasia (keratomalacia)."});
D("necrosis-types","p-injury",G,{n:"Patterns of necrosis",def:"Coagulative (ischemia, most organs), liquefactive (brain, abscess), caseous (TB, fungi), fat (pancreatitis, breast trauma), fibrinoid (vasculitis, malignant hypertension), gangrenous (limbs, bowel)."});
D("reperfusion","p-injury",G,{n:"Ischemia–reperfusion injury",def:"Extra damage when blood flow returns to ischemic tissue.",mech:"Free radicals, calcium overload, neutrophils, complement.",clin:"After thrombolysis, PCI, transplant; contraction band necrosis in heart."});
D("apoptosis","p-apop",G,{n:"Apoptosis",def:"Programmed cell death without inflammation.",mech:"Intrinsic (mitochondrial, BCL2 family, cytochrome c) and extrinsic (Fas, TNF) pathways converge on caspases.",micro:"Shrunken eosinophilic cells, pyknosis, karyorrhexis, apoptotic bodies.",clin:"Too little: cancer (BCL2 in follicular lymphoma), autoimmunity; too much: neurodegeneration, ischemic injury."});
D("pyroptosis","p-apop",G,{n:"Necroptosis, pyroptosis and ferroptosis",def:"Regulated forms of cell death: RIPK-mediated necroptosis, inflammasome/caspase-1 pyroptosis, iron-dependent ferroptosis."});
D("fatty-change","p-accum",G,{n:"Steatosis (fatty change)",def:"Abnormal accumulation of triglycerides in parenchymal cells, mainly liver.",cause:"Alcohol, obesity/insulin resistance, toxins, protein malnutrition (kwashiorkor), drugs."});
D("dystrophic-calcification","p-accum",G,{n:"Dystrophic and metastatic calcification",def:"Dystrophic: calcium in damaged tissue with normal serum calcium (atheroma, valves, TB, psammoma bodies); metastatic: in normal tissue with hypercalcemia (kidney, lung, stomach)."});
D("lipofuscin","p-accum",G,{n:"Pigment accumulations",def:"Lipofuscin (wear-and-tear, aging), hemosiderin (iron, bruises, hemorrhage), melanin, bilirubin, carbon (anthracosis)."});

/* inflammation and repair */
D("acute-inflammation","p-acute",G,{n:"Acute inflammation",def:"Rapid response with vascular changes and neutrophil recruitment.",mech:"Vasodilation, increased permeability, margination, rolling (selectins), adhesion (integrins), transmigration, chemotaxis, phagocytosis.",clin:"Rubor, calor, tumor, dolor, functio laesa."});
D("lad-gen","p-acute",G,{n:"Leukocyte adhesion deficiency",def:"Defective integrin (CD18, type 1) or selectin ligand (type 2) causing failure of neutrophil adhesion.",clin:"Delayed umbilical cord separation, recurrent infections without pus, neutrophilia."});
D("abscess","p-acute",G,{n:"Abscess",def:"Localised collection of pus (neutrophils, necrotic debris) walled off by fibrosis.",cause:"S. aureus commonly.",tx:"Drainage."});
D("sepsis-mediators","p-mediators",G,{n:"Systemic effects of inflammation",def:"Acute phase response driven by IL-1, IL-6, TNF.",clin:"Fever (PGE2 in hypothalamus), leukocytosis, raised CRP, ESR, ferritin, hepcidin; sepsis when dysregulated."});
D("hereditary-angioedema","p-mediators",G,{n:"Hereditary angioedema",def:"C1 inhibitor deficiency with excess bradykinin.",clin:"Recurrent non-itchy swelling of face, airway, gut; ACE inhibitors worsen.",tx:"C1-INH concentrate, icatibant."});
D("granuloma","p-chronic",G,{n:"Granulomatous inflammation",def:"Collections of activated epithelioid macrophages ± giant cells, driven by Th1 (IFN-γ).",cause:"Caseating: TB, fungi; non-caseating: sarcoid, Crohn, foreign body, cat-scratch, berylliosis, leprosy, syphilis (gumma)."});
D("chronic-inflammation","p-chronic",G,{n:"Chronic inflammation",def:"Prolonged inflammation with lymphocytes, macrophages and plasma cells, tissue destruction and fibrosis."});
D("keloid-healing","p-repair",G,{n:"Abnormal wound healing",def:"Deficient (dehiscence, ulcers) or excessive (hypertrophic scar, keloid, contracture) repair.",cause:"Poor healing: infection, diabetes, ischemia, malnutrition, vitamin C/zinc deficiency, steroids."});
D("wound-healing","p-repair",G,{n:"Wound healing",def:"Inflammation, then granulation tissue (fibroblasts, new vessels via VEGF), then collagen type III → type I remodelling.",clin:"Primary vs secondary intention; scar reaches ~80% of original strength."});

/* hemodynamics */
D("edema-gen","p-edema",G,{n:"Edema",def:"Excess interstitial fluid.",mech:"↑ hydrostatic pressure (heart failure), ↓ oncotic pressure (nephrotic, cirrhosis, malnutrition), lymphatic obstruction (filariasis, surgery), ↑ permeability (inflammation), sodium retention."});
D("arterial-thrombus","p-thromb",G,{n:"Arterial thrombosis",def:"Platelet-rich thrombus on ruptured atheroma.",micro:"Lines of Zahn (layers of platelets/fibrin and red cells) show it formed in flowing blood.",clin:"MI, stroke, limb ischemia."});
D("infarct","p-embol",G,{n:"Infarction",def:"Ischemic necrosis from arterial or venous occlusion.",clin:"Red (hemorrhagic: lung, bowel, testis, venous, reperfusion) vs white (anemic: heart, kidney, spleen — solid organs with end arteries)."});
D("air-embolism","p-embol",G,{n:"Gas, fat and amniotic fluid embolism",def:"Air embolism (lines, decompression sickness — the bends), fat embolism (fractures), amniotic fluid embolism (labour)."});
D("shock-types","p-shock",G,{n:"Shock",def:"Systemic hypoperfusion: hypovolemic, cardiogenic, obstructive, distributive (septic, anaphylactic, neurogenic).",clin:"Hypotension, tachycardia, oliguria, lactic acidosis; warm skin in early septic shock.",comp:"Acute tubular necrosis, ARDS, DIC, shock liver, bowel ischemia."});

/* neoplasia */
D("dysplasia","p-neo",G,{n:"Dysplasia and carcinoma in situ",def:"Disordered growth with atypia not invading the basement membrane; full-thickness = carcinoma in situ."});
D("benign-vs-malignant","p-neo",G,{n:"Benign versus malignant tumours",def:"Malignancy is defined by invasion and metastasis; features include anaplasia, pleomorphism, high N:C ratio, atypical mitoses, necrosis."});
D("oncogenes","p-onc",G,{n:"Oncogenes and tumour suppressors",def:"Gain-of-function oncogenes (RAS, MYC, HER2, BCR-ABL, BRAF) and loss-of-function suppressors (TP53, RB1, APC, BRCA, VHL, NF1, PTEN; two-hit hypothesis)."});
D("metastasis","p-hallmarks",G,{n:"Invasion and metastasis",def:"Loss of E-cadherin, matrix degradation (MMPs), migration, intravasation, survival in blood, extravasation.",clin:"Carcinomas spread by lymphatics, sarcomas by blood (with exceptions)."});
D("paraneoplastic-gen","p-carcin",G,{n:"Paraneoplastic syndromes",def:"Effects of tumours not due to local or metastatic growth: hormones (ACTH, PTHrP, ADH, EPO), autoimmune (LEMS, anti-Hu, myasthenia), skin (acanthosis), Trousseau syndrome, hypertrophic osteoarthropathy."});
D("cachexia","p-carcin",G,{n:"Cancer cachexia",def:"Loss of fat and lean mass driven by TNF, IL-6 and other cytokines; not reversed by feeding alone."});
D("carcinogens","p-carcin",G,{n:"Chemical, radiation and viral carcinogens",def:"Tobacco, aflatoxin, asbestos, benzene, vinyl chloride, arsenic, nitrosamines; UV and ionising radiation; HPV, EBV, HBV, HCV, HHV-8, HTLV-1, H. pylori."});
D("tumour-markers","p-grade",G,{n:"Tumour markers",def:"Serum markers used mainly for monitoring: PSA, CEA, AFP, β-hCG, CA-125, CA 19-9, calcitonin, LDH, chromogranin."});
D("staging","p-grade",G,{n:"Grading and staging",def:"Grade = differentiation (how abnormal cells look); stage = extent (TNM: tumour, nodes, metastasis); stage matters more for prognosis."});

/* immune, genetic, environment */
D("anaphylaxis","p-hyper",G,{n:"Anaphylaxis",def:"Type I IgE-mediated systemic mast cell degranulation.",clin:"Urticaria, bronchospasm, hypotension, angioedema within minutes.",tx:"IM adrenaline."});
D("type2-hs","p-hyper",G,{n:"Type II–IV hypersensitivity",def:"II: antibody against cell/matrix antigens (AIHA, Goodpasture, Graves, MG); III: immune complexes (SLE, PSGN, serum sickness, Arthus); IV: T-cell mediated (TB test, contact dermatitis, type 1 DM, MS)."});
D("scid","p-hyper",G,{n:"Primary immunodeficiencies",def:"SCID (ADA, IL2RG), Bruton agammaglobulinemia (BTK), DiGeorge, CVID, selective IgA deficiency, hyper-IgM (CD40L), Wiskott–Aldrich, chronic granulomatous disease, complement deficiencies."});
D("hiv-aids","p-hyper",G,{n:"HIV/AIDS",def:"Retroviral infection of CD4 cells causing progressive immunodeficiency.",clin:"Opportunistic infections and cancers at low CD4 counts (PCP < 200, toxo/crypto < 100, MAC/CMV < 50).",tx:"Antiretroviral therapy."});
D("amyloidosis","p-amyloid",G,{n:"Amyloidosis",def:"Extracellular deposition of misfolded β-pleated sheet proteins.",mech:"AL (light chains, myeloma), AA (serum amyloid A, chronic inflammation, FMF), ATTR (transthyretin, wild-type senile cardiac or hereditary), β2-microglobulin (dialysis), Aβ (Alzheimer).",micro:"Congo red apple-green birefringence.",clin:"Nephrotic syndrome, restrictive cardiomyopathy, macroglossia, neuropathy, hepatomegaly, carpal tunnel."});
D("down","p-genetic",G,{n:"Down syndrome (trisomy 21)",def:"Most common chromosomal cause of intellectual disability; maternal age, nondisjunction.",clin:"Flat face, epicanthal folds, single palmar crease, AV septal defects, duodenal atresia, Hirschsprung, leukemia, early Alzheimer, hypothyroidism."});
D("edwards-patau","p-genetic",G,{n:"Trisomy 18 and 13",def:"Edwards (18): clenched fists with overlapping fingers, rocker-bottom feet, micrognathia; Patau (13): holoprosencephaly, cleft lip, polydactyly, cutis aplasia."});
D("marfan","p-genetic",G,{n:"Marfan syndrome",def:"Autosomal dominant fibrillin-1 defect.",clin:"Tall, long limbs, lens subluxation (upward), aortic root dilation and dissection, mitral valve prolapse."});
D("ehlers-danlos","p-genetic",G,{n:"Ehlers–Danlos syndromes",def:"Collagen defects causing hyperelastic skin and hypermobile joints; vascular type (COL3A1) causes arterial rupture."});
D("lysosomal","p-genetic",G,{n:"Lysosomal storage diseases",def:"Tay–Sachs (hexosaminidase A), Gaucher, Niemann–Pick, Fabry (X-linked), Krabbe, MLD, Hurler/Hunter mucopolysaccharidoses."});
D("fragile-x","p-genetic",G,{n:"Fragile X syndrome",def:"CGG repeat expansion in FMR1 (X-linked).",clin:"Intellectual disability, long face, large ears, macroorchidism, autism features."});
D("kwashiorkor","p-env",G,{n:"Protein-energy malnutrition",def:"Marasmus (calorie deficiency: wasting) and kwashiorkor (protein deficiency: edema, fatty liver, skin and hair changes)."});
D("vitamin-def","p-env",G,{n:"Vitamin deficiencies",def:"A (night blindness, Bitot spots), D (rickets), K (bleeding), B1 (beriberi, Wernicke), B3 (pellagra), B12 and folate (megaloblastic), C (scurvy)."});
D("smoking","p-env",G,{n:"Tobacco-related disease",def:"Smoking causes lung, oral, laryngeal, esophageal, bladder, kidney, pancreatic and cervical cancers, COPD, atherosclerosis, low birth weight."});
D("heat-cold","p-env",G,{n:"Thermal and radiation injury",def:"Burns, heat stroke, hypothermia, frostbite; ionising radiation injures dividing cells (marrow, gut, gonads), causes cancers later."});

/* special topics */
D("otitis-media","p-hn",SP,{n:"Otitis media and externa",def:"Middle ear infection (children; pneumococcus, H. influenzae, Moraxella) or external canal infection (Pseudomonas); malignant otitis externa in diabetics."});
D("cholesteatoma","p-hn",SP,{n:"Cholesteatoma",def:"Keratin-filled squamous sac in the middle ear that erodes bone.",clin:"Foul discharge, conductive loss; surgery."});
D("otosclerosis","p-hn",SP,{n:"Otosclerosis",def:"Abnormal bone fixes the stapes footplate; conductive hearing loss in young adults."});
D("meniere","p-hn",SP,{n:"Ménière disease",def:"Endolymphatic hydrops with episodic vertigo, fluctuating hearing loss, tinnitus, aural fullness."});
D("vocal-nodule","p-hn",SP,{n:"Vocal cord nodules, polyps and papillomas",def:"Benign laryngeal lesions: nodules (voice abuse), polyps (smokers), papillomatosis (HPV 6/11)."});
D("branchial-cyst","p-hn",SP,{n:"Branchial cleft cyst and cystic hygroma",def:"Lateral neck cyst from branchial remnant; cystic hygroma is a posterior neck lymphatic malformation (Turner)."});
D("potter","p-peds",SP,{n:"Potter sequence",def:"Oligohydramnios (renal agenesis, obstruction, PROM) causing pulmonary hypoplasia, flat face, limb deformities."});
D("torch","p-peds",SP,{n:"Congenital (TORCH) infections",def:"Toxoplasma, syphilis, rubella, CMV, HSV, Zika, parvovirus, VZV.",clin:"Growth restriction, microcephaly, calcifications, chorioretinitis, deafness, cataracts, hepatosplenomegaly."});
D("sids","p-peds",SP,{n:"Sudden infant death syndrome",def:"Unexplained sudden death of an infant during sleep after full investigation.",cause:"Prone sleep, soft bedding, bed-sharing, maternal smoking, prematurity."});
D("teratogens","p-peds",SP,{n:"Teratogens",def:"Agents causing birth defects in organogenesis: alcohol, isotretinoin, valproate, warfarin, ACE inhibitors, lithium, thalidomide, tetracyclines, maternal diabetes."});
D("childhood-cancer","p-peds",SP,{n:"Childhood cancers",def:"Leukemia, CNS tumours, lymphoma, neuroblastoma, Wilms, rhabdomyosarcoma, retinoblastoma, bone tumours, hepatoblastoma, germ cell tumours."});
D("hyperacute","p-transplant",SP,{n:"Hyperacute rejection",def:"Immediate graft thrombosis from preformed antibodies (ABO, HLA)."});
D("acute-rejection","p-transplant",SP,{n:"Acute rejection",def:"T-cell-mediated (tubulitis, endarteritis) or antibody-mediated (capillaritis, C4d) rejection weeks to months after transplant.",tx:"Steroids, ATG; plasma exchange/IVIG for antibody-mediated."});
D("chronic-rejection","p-transplant",SP,{n:"Chronic rejection",def:"Slow graft failure with graft arteriosclerosis, fibrosis, bronchiolitis obliterans (lung), vanishing bile ducts (liver), allograft vasculopathy (heart)."});
D("gvhd","p-transplant",SP,{n:"Graft-versus-host disease",def:"Donor T cells attacking recipient tissues after stem cell transplant.",clin:"Acute: skin, liver, gut; chronic: scleroderma-like skin, sicca, bronchiolitis obliterans."});
D("ptld","p-transplant",SP,{n:"Post-transplant lymphoproliferative disorder",def:"EBV-driven B-cell proliferation under immunosuppression.",tx:"Reduce immunosuppression, rituximab."});
D("cni-toxicity","p-transplant",SP,{n:"Calcineurin inhibitor toxicity",def:"Tacrolimus/cyclosporine nephrotoxicity (arteriolar hyalinosis), hypertension, tremor, diabetes, hyperkalemia; cyclosporine gingival hyperplasia and hirsutism."});
D("bk-nephropathy","p-transplant",SP,{n:"BK polyomavirus nephropathy",def:"Reactivated BK virus in kidney transplants; viral inclusions in tubules; mimics rejection.",tx:"Reduce immunosuppression."});
}
