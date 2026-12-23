// MedPath animated lessons catalog. Each row is a lesson page at anim/#<slug> (file anim/lessons/<slug>.js).
// vid: row is a narrated video in the Video library (opens #vid-<vid>, quiz in content/rv.js).
// les: MedPath lesson ids that link to it from their Learn tab. Best scores saved in localStorage "mp-anim-v1".
window.MP=window.MP||{};
MP.anims=[
 {slug:"cellular-adaptations",les:["p-adapt"],course:"Pathology",unit:"Cell injury, adaptation and death",title:"Cellular adaptations",mins:16,scenes:12},
 {slug:"cellular-injury",les:["p-injury"],course:"Pathology",unit:"Cell injury, adaptation and death",title:"Cellular injury",mins:18,scenes:14},
 {slug:"cell-death",les:["p-injury","p-apop"],course:"Pathology",unit:"Cell injury, adaptation and death",title:"Cell death: necrosis and apoptosis",mins:16,scenes:20},
 {slug:"free-radicals",les:["p-accum"],course:"Pathology",unit:"Cell injury, adaptation and death",title:"Free radical injury",mins:12,scenes:12},
 {slug:"amyloidosis",les:["p-amyloid","p-accum"],course:"Pathology",unit:"Cell injury, adaptation and death",title:"Amyloidosis",mins:12,scenes:14},
 {slug:"acute-inflammation-1",les:["p-acute","p-mediators"],course:"Pathology",unit:"Inflammation and repair",title:"Acute inflammation 1: triggers and mediators",mins:12,scenes:10},
 {slug:"acute-inflammation-2",les:["p-acute"],course:"Pathology",unit:"Inflammation and repair",title:"Acute inflammation 2: neutrophils at work",mins:12,scenes:12},
 {slug:"acute-inflammation-3",les:["p-acute","p-mediators"],course:"Pathology",unit:"Inflammation and repair",title:"Acute inflammation 3: macrophages and outcomes",mins:7,scenes:7},
 {slug:"chronic-inflammation",les:["p-chronic"],course:"Pathology",unit:"Inflammation and repair",title:"Chronic inflammation",mins:13,scenes:16},
 {slug:"wound-healing",les:["p-repair"],course:"Pathology",unit:"Inflammation and repair",title:"Wound healing",mins:13,scenes:16},
 {slug:"neoplasia-definitions",les:["p-neo"],course:"Pathology",unit:"Neoplasia",title:"Neoplasia 1: definitions and naming",mins:13,scenes:16},
 {slug:"carcinogenesis",les:["p-neo"],course:"Pathology",unit:"Neoplasia",title:"Neoplasia 2: carcinogenesis",mins:13,scenes:16},
 {slug:"tumor-progression",les:["p-neo"],course:"Pathology",unit:"Neoplasia",title:"Neoplasia 3: tumor progression",mins:13,scenes:16},
 {slug:"tumor-clinical-characteristics",les:["p-neo"],course:"Pathology",unit:"Neoplasia",title:"Neoplasia 4: clinical characteristics of tumors",mins:13,scenes:16},
 {slug:"primary-hemostasis",les:["p-hemostasis"],course:"Pathology",unit:"Hemostasis",title:"4.1 Primary hemostasis: the platelet plug",mins:13,scenes:16},
 {slug:"secondary-hemostasis",les:["p-hemostasis"],course:"Pathology",unit:"Hemostasis",title:"4.2 Secondary hemostasis: the coagulation cascade",mins:13,scenes:16},
 {slug:"other-hemostasis-disorders",les:["p-hemostasis"],course:"Pathology",unit:"Hemostasis",title:"4.3 Other hemostasis disorders: DIC and hypercoagulable states",mins:13,scenes:16},
 {slug:"thrombosis",les:["p-hemostasis"],course:"Pathology",unit:"Hemostasis",title:"4.4 Thrombosis: Virchow triad and the fate of a clot",mins:13,scenes:16},
 {slug:"embolism",les:["p-hemostasis"],course:"Pathology",unit:"Hemostasis",title:"4.5 Embolism: when clots travel",mins:14,scenes:16},
 {slug:"primary-immunodeficiency",les:["p-hyper"],course:"Pathology",unit:"Immune, genetic and environmental disease",title:"Primary immunodeficiency",mins:11,scenes:10},
 {slug:"autoimmune-disorders",les:["p-hyper"],course:"Pathology",unit:"Immune, genetic and environmental disease",title:"Autoimmune disorders",mins:13,scenes:12},
 {slug:"normocytic-anemia",les:["p-anemia2","p-anemia1"],course:"Pathology",unit:"Blood and lymph nodes",title:"Normocytic anemia and hemolysis",mins:15,scenes:12},
 {slug:"microcytic-anemias",les:["p-anemia1"],course:"Pathology",unit:"Blood and lymph nodes",title:"Microcytic anemias",mins:18,scenes:11},
 {slug:"macrocytic-anemias",les:["p-anemia1"],course:"Pathology",unit:"Blood and lymph nodes",title:"Macrocytic anemias: B12, folate and beyond",mins:14,scenes:16},
 {slug:"intrinsic-hemolysis",les:["p-anemia2"],course:"Pathology",unit:"Blood and lymph nodes",title:"Intrinsic hemolysis: membrane, enzyme and hemoglobin defects",mins:15,scenes:16},
 {slug:"extrinsic-hemolysis-polycythemia",les:["p-anemia2"],course:"Pathology",unit:"Blood and lymph nodes",title:"Extrinsic hemolysis and polycythemia",mins:15,scenes:16},
 {slug:"wbc-basics-leukocytosis",les:["p-leuk"],course:"Pathology",unit:"Blood and lymph nodes",title:"6.1 WBC basics: leukopenia, leukocytosis and mono",mins:14,scenes:16},
 {slug:"acute-leukemias",les:["p-leuk"],course:"Pathology",unit:"Blood and lymph nodes",title:"6.2 Acute leukemias: ALL and AML",mins:14,scenes:16},
 {slug:"chronic-leukemias-mpn-mds",les:["p-leuk","p-mpn","p-marrow"],course:"Pathology",unit:"Blood and lymph nodes",title:"6.3 Chronic leukemias, MPN and MDS",mins:14,scenes:16},
 {slug:"lymphomas",les:["p-lymph"],course:"Pathology",unit:"Blood and lymph nodes",title:"6.4 Lymphomas: Hodgkin and non-Hodgkin",mins:14,scenes:16},
 {slug:"plasma-cell-disorders-lch",les:["p-lymph","p-marrow"],course:"Pathology",unit:"Blood and lymph nodes",title:"6.5 Plasma cell disorders and Langerhans cell histiocytosis",mins:14,scenes:16}
];
