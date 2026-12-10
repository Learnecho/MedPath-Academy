/* Pathology syllabus: units and lessons. Lesson content lives in p1.js, p2.js … (MP.les). */
{
const U=(level,title,ls)=>MP.unit({subj:"path",level,title,lessons:ls.map(([id,t])=>({id,title:t,soon:1}))});
U(1,"Cell injury, adaptation and death",[["p-adapt","Cellular adaptations"],["p-injury","Cell injury and necrosis"],["p-apop","Apoptosis and other ways cells die"],["p-accum","Free radicals, accumulations and calcification"]]);
U(1,"Inflammation and repair",[["p-acute","Acute inflammation"],["p-mediators","Mediators and outcomes of inflammation"],["p-chronic","Chronic and granulomatous inflammation"],["p-repair","Tissue repair and wound healing"]]);
U(1,"Hemodynamic disorders",[["p-edema","Edema, hyperemia and congestion"],["p-thromb","Hemostasis and thrombosis"],["p-embol","Embolism and infarction"],["p-shock","Shock"]]);
U(1,"Neoplasia",[["p-neo","Benign vs malignant tumors"],["p-onc","Oncogenes and tumor suppressor genes"],["p-hallmarks","Invasion, metastasis and angiogenesis"],["p-carcin","Carcinogens, tumor immunity and paraneoplastic syndromes"],["p-grade","Grading, staging and tumor markers"]]);
U(1,"Immune, genetic and environmental disease",[["p-hyper","Hypersensitivity reactions"],["p-amyloid","Amyloidosis"],["p-genetic","Genetic and pediatric disorders"],["p-env","Environmental and nutritional pathology"]]);
U(2,"Blood vessels and heart",[["p-athero","Atherosclerosis"],["p-htn","Hypertensive vascular disease and aneurysms"],["p-vasc","Vasculitis"],["p-ihd","Ischemic heart disease and myocardial infarction"],["p-valve","Valvular and rheumatic heart disease"],["p-cmp","Cardiomyopathy, myocarditis and pericarditis"]]);
U(2,"Lung",[["p-obst","Obstructive lung disease"],["p-restr","Restrictive and interstitial lung disease"],["p-pneum","Pneumonia and tuberculosis"],["p-lungca","Lung tumors"],["p-pulvasc","Pulmonary embolism, hypertension and ARDS"]]);
U(2,"Kidney and urinary tract",[["p-nephritic","Nephritic syndromes"],["p-nephrotic","Nephrotic syndromes"],["p-aki","Acute kidney injury and tubulointerstitial disease"],["p-renalca","Cystic disease and renal tumors"],["p-uro","Urinary tract and bladder"]]);
U(2,"Blood and lymph nodes",[["p-anemia1","Microcytic and macrocytic anemias"],["p-anemia2","Hemolytic anemias"],["p-bleed","Bleeding and clotting disorders"],["p-leuk","Leukemias and myeloproliferative neoplasms"],["p-lymph","Lymphomas and plasma cell neoplasms"]]);
U(3,"Gastrointestinal tract",[["p-esoph","Esophagus"],["p-stomach","Stomach"],["p-ibd","Small bowel and inflammatory bowel disease"],["p-colon","Colon polyps and colorectal cancer"]]);
U(3,"Liver, gallbladder and pancreas",[["p-hepatitis","Hepatitis"],["p-cirrhosis","Fatty liver, alcohol and cirrhosis"],["p-liverx","Metabolic liver disease and liver tumors"],["p-biliary","Gallbladder and biliary tract"],["p-pancreas","Exocrine pancreas"]]);
U(3,"Endocrine",[["p-thyroid","Thyroid"],["p-pitpara","Pituitary and parathyroid"],["p-adrenal","Adrenal"],["p-diabetes","Diabetes mellitus"]]);
U(3,"Breast and reproductive",[["p-breast","Breast"],["p-uterus","Cervix and uterus"],["p-ovary","Ovary and gestational disease"],["p-male","Testis and prostate"]]);
U(3,"Nervous system",[["p-cnsvasc","Cerebrovascular disease and trauma"],["p-neurodeg","Neurodegenerative disease"],["p-cnsinf","CNS infection and demyelination"],["p-cnstumor","CNS tumors"]]);
U(3,"Bone, joints, muscle and skin",[["p-bone","Metabolic bone disease"],["p-joint","Arthritis"],["p-bonetumor","Bone and soft tissue tumors"],["p-skin","Skin"]]);
}
