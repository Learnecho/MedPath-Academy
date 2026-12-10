/* Disease atlas: bone, joints, muscle and skin (pathology) */
{
const D=(id,les,sys,o)=>MP.dz(id,Object.assign({les,sys},o));
const B="Bone, joints and muscle",S="Skin";

/* bone */
D("paget-bone","p-bone",B,{n:"Paget disease of bone",def:"Disordered remodelling: osteoclastic then osteoblastic phases producing thick weak bone.",micro:"Mosaic pattern of lamellar bone.",clin:"Older adults; bone pain, enlarging skull (hat size), hearing loss, high-output heart failure, isolated ↑ ALP; osteosarcoma risk.",tx:"Bisphosphonates."});
D("osteomyelitis","p-bone",B,{n:"Osteomyelitis",def:"Infection of bone.",cause:"S. aureus (most), Salmonella (sickle cell), Pseudomonas (puncture through shoe, IV drug use), TB (Pott disease), polymicrobial (diabetic foot).",micro:"Sequestrum (dead bone), involucrum (new bone).",tx:"Prolonged antibiotics, debridement."});
D("avn","p-bone",B,{n:"Avascular necrosis (osteonecrosis)",def:"Infarction of bone and marrow.",cause:"Steroids, alcohol, sickle cell, trauma (femoral neck, scaphoid), Gaucher, caisson disease, SLE.",clin:"Pain; crescent sign; collapse."});
D("oi","p-bone",B,{n:"Osteogenesis imperfecta",def:"Defective type I collagen (COL1A1/A2).",clin:"Multiple fractures, blue sclerae, hearing loss, dentinogenesis imperfecta; mimics abuse."});
D("achondroplasia","p-bone",B,{n:"Achondroplasia",def:"Activating FGFR3 mutation impairing endochondral ossification.",clin:"Short limbs, normal trunk and head size, normal intelligence; most cases new mutations (paternal age)."});
D("osteopetrosis","p-pedbone",B,{n:"Osteopetrosis",def:"Failure of osteoclast resorption (carbonic anhydrase II, others).",clin:"Dense brittle bones, marrow failure, cranial nerve palsies, hydrocephalus.",tx:"Stem cell transplant."});
D("fibrous-dysplasia","p-pedbone",B,{n:"Fibrous dysplasia",def:"Replacement of bone by fibrous tissue and woven bone (GNAS).",micro:"Chinese-letter trabeculae without osteoblast rimming.",clin:"Ground-glass lesion, fractures, deformity; McCune–Albright."});
D("fracture-healing","p-pedbone",B,{n:"Fractures and healing",def:"Healing by hematoma, soft callus, hard callus and remodelling.",comp:"Nonunion, malunion, AVN, fat embolism, compartment syndrome, infection."});
D("fat-embolism","p-pedbone",B,{n:"Fat embolism syndrome",def:"Systemic fat emboli after long bone fracture.",clin:"Hypoxemia, confusion, petechial rash 24–72 h after injury."});
D("compartment","p-pedbone",B,{n:"Compartment syndrome",def:"Raised pressure within a fascial compartment compromising perfusion.",clin:"Pain out of proportion, pain on passive stretch; fasciotomy."});
D("ddh","p-pedbone",B,{n:"Developmental dysplasia of the hip",def:"Abnormal hip joint development with instability.",clin:"Girls, breech; Ortolani/Barlow; Pavlik harness."});
D("perthes","p-pedbone",B,{n:"Legg–Calvé–Perthes disease",def:"Idiopathic avascular necrosis of the femoral head in children 4–10."});
D("scfe","p-pedbone",B,{n:"Slipped capital femoral epiphysis",def:"Displacement of femoral epiphysis through the growth plate.",clin:"Obese adolescents; hip or knee pain, limp.",tx:"Pinning."});
D("osgood","p-pedbone",B,{n:"Osgood–Schlatter disease",def:"Traction apophysitis of the tibial tubercle in active adolescents."});
D("scurvy","p-pedbone",B,{n:"Scurvy",def:"Vitamin C deficiency with defective collagen hydroxylation.",clin:"Bleeding gums, perifollicular hemorrhages, corkscrew hairs, subperiosteal hemorrhage, poor wound healing."});

/* joints */
D("oa","p-joint",B,{n:"Osteoarthritis",def:"Degenerative disease of articular cartilage.",micro:"Fibrillation, eburnation, osteophytes, subchondral cysts.",clin:"Pain worse with use, brief morning stiffness, Heberden and Bouchard nodes; weight-bearing joints."});
D("ra","p-joint",B,{n:"Rheumatoid arthritis",def:"Autoimmune synovitis destroying cartilage and bone.",micro:"Pannus, rheumatoid nodules (fibrinoid necrosis with palisading histiocytes).",clin:"Symmetric MCP/PIP, morning stiffness > 1 h, ulnar deviation, swan neck; RF, anti-CCP; ILD, vasculitis, Felty.",tx:"Methotrexate, biologics."});
D("gout","p-joint",B,{n:"Gout",def:"Monosodium urate crystal deposition.",cause:"Underexcretion (most), overproduction (tumour lysis, Lesch–Nyhan); alcohol, thiazides, red meat.",micro:"Needle-shaped negatively birefringent crystals; tophi.",clin:"Podagra; tophi; uric acid stones.",tx:"NSAIDs, colchicine, steroids acutely; allopurinol, febuxostat long term."});
D("cppd","p-joint",B,{n:"Calcium pyrophosphate deposition (pseudogout)",def:"CPPD crystal arthritis.",micro:"Rhomboid weakly positively birefringent crystals; chondrocalcinosis.",clin:"Knee in elderly; hemochromatosis, hyperparathyroidism, hypomagnesemia."});
D("septic-arthritis","p-joint",B,{n:"Septic arthritis",def:"Bacterial joint infection.",cause:"S. aureus (most); N. gonorrhoeae in young sexually active.",clin:"Hot swollen joint, fever; synovial WBC > 50,000.",tx:"Drainage, IV antibiotics."});
D("as","p-joint",B,{n:"Ankylosing spondylitis",def:"HLA-B27 seronegative spondyloarthropathy of spine and sacroiliac joints.",clin:"Young men, inflammatory back pain, bamboo spine, uveitis, aortic regurgitation."});
D("reactive-arthritis","p-joint",B,{n:"Reactive arthritis",def:"Post-infectious arthritis after GI (Shigella, Salmonella, Campylobacter, Yersinia) or chlamydial infection.",clin:"Arthritis, urethritis, conjunctivitis; HLA-B27."});
D("psoriatic-arthritis","p-joint",B,{n:"Psoriatic arthritis",def:"Seronegative arthritis with psoriasis.",clin:"DIP involvement, dactylitis, nail pitting, pencil-in-cup deformity."});
D("jia","p-joint",B,{n:"Juvenile idiopathic arthritis",def:"Chronic arthritis beginning before 16.",clin:"Oligoarticular (uveitis, ANA+), polyarticular, systemic (fever, rash)."});

/* connective tissue */
D("sle","p-ctd",B,{n:"Systemic lupus erythematosus",def:"Multisystem autoimmune disease with antinuclear antibodies.",clin:"Malar rash, arthritis, serositis, cytopenias, nephritis, CNS; anti-dsDNA, anti-Smith, low complement.",tx:"Hydroxychloroquine, steroids, immunosuppressants."});
D("drug-lupus","p-ctd",B,{n:"Drug-induced lupus",def:"Lupus-like syndrome from drugs (hydralazine, procainamide, isoniazid, minocycline, TNF inhibitors).",clin:"Anti-histone; kidneys and CNS spared; resolves on stopping."});
D("ssc","p-ctd",B,{n:"Systemic sclerosis",def:"Autoimmune fibrosis and vasculopathy.",clin:"Limited (CREST, anti-centromere) or diffuse (anti-Scl-70; ILD, renal crisis).",tx:"Organ-specific; ACE inhibitor for renal crisis."});
D("mctd","p-ctd",B,{n:"Mixed connective tissue disease",def:"Overlap of SLE, scleroderma and myositis with anti-U1 RNP."});
D("pmr","p-ctd",B,{n:"Polymyalgia rheumatica",def:"Inflammatory girdle pain and stiffness in older adults.",clin:"High ESR, normal CK; giant cell arteritis overlap.",tx:"Low-dose prednisone."});
D("fibromyalgia","p-ctd",B,{n:"Fibromyalgia",def:"Chronic widespread pain with central sensitisation.",clin:"Fatigue, poor sleep, normal labs.",tx:"Exercise, CBT, duloxetine, pregabalin."});
D("still","p-ctd",B,{n:"Adult-onset Still disease",def:"Systemic autoinflammatory disease.",clin:"Daily spiking fevers, salmon-pink rash, arthritis, very high ferritin; MAS risk."});
D("sarcoid","p-ctd",B,{n:"Sarcoidosis",def:"Multisystem non-caseating granulomatous disease.",clin:"Hilar nodes, lung, skin (erythema nodosum, lupus pernio), eyes, heart, hypercalcemia, ↑ ACE.",tx:"Steroids when needed."});
D("behcet","p-ctd",B,{n:"Behçet disease",def:"Variable-vessel vasculitis of the Silk Road region; HLA-B51.",clin:"Oral and genital ulcers, uveitis, pathergy, thrombosis, neuro-Behçet."});
D("igg4","p-ctd",B,{n:"IgG4-related disease",def:"Fibroinflammatory disease with IgG4 plasma cells.",micro:"Storiform fibrosis, obliterative phlebitis.",clin:"Autoimmune pancreatitis, sclerosing cholangitis, sialadenitis, retroperitoneal fibrosis.",tx:"Steroids, rituximab."});

/* bone tumours */
D("osteosarcoma","p-bonetumor",B,{n:"Osteosarcoma",def:"Malignant tumour producing osteoid.",cause:"Teens; RB1, TP53; Paget, radiation in older adults.",clin:"Metaphysis around the knee; Codman triangle, sunburst; lung metastases.",tx:"Chemotherapy + surgery."});
D("ewing","p-bonetumor",B,{n:"Ewing sarcoma",def:"Small round blue cell tumour with EWSR1-FLI1 t(11;22).",clin:"Boys 10–20; diaphysis of long bones and pelvis; onion-skin periosteal reaction; fever mimics infection; CD99."});
D("chondrosarcoma","p-bonetumor",B,{n:"Chondrosarcoma",def:"Malignant cartilage tumour of adults.",clin:"Pelvis, shoulder, proximal femur; IDH1/2; resistant to chemo."});
D("gct","p-bonetumor",B,{n:"Giant cell tumour of bone",def:"Locally aggressive tumour with osteoclast-like giant cells (RANKL).",clin:"Epiphysis of distal femur/proximal tibia in 20–40s; soap-bubble; denosumab."});
D("osteochondroma","p-bonetumor",B,{n:"Osteochondroma",def:"Most common benign bone tumour: cartilage-capped bony outgrowth.",clin:"Multiple in hereditary multiple exostoses (EXT1/2)."});
D("osteoid-osteoma","p-bonetumor",B,{n:"Osteoid osteoma",def:"Small benign tumour with a nidus of osteoid.",clin:"Night pain relieved by NSAIDs; young men."});
D("enchondroma","p-bonetumor",B,{n:"Enchondroma",def:"Benign medullary cartilage tumour of the hands and feet.",clin:"Ollier disease, Maffucci syndrome (with hemangiomas)."});
D("bone-mets","p-bonetumor",B,{n:"Bone metastases",def:"Most common malignant bone tumours.",clin:"Lytic (lung, kidney, thyroid, myeloma), blastic (prostate), mixed (breast)."});

/* soft tissue */
D("lipoma","p-softtissue",B,{n:"Lipoma",def:"Benign tumour of mature fat; most common soft tissue tumour."});
D("liposarcoma","p-softtissue",B,{n:"Liposarcoma",def:"Malignant adipocytic tumour: well-differentiated/dedifferentiated (MDM2), myxoid (FUS-DDIT3), pleomorphic.",clin:"Retroperitoneum, thigh."});
D("nodular-fasciitis","p-softtissue",B,{n:"Nodular fasciitis",def:"Self-limited fast-growing myofibroblastic proliferation (USP6)."});
D("dfsp","p-softtissue",B,{n:"Dermatofibrosarcoma protuberans",def:"Low-grade CD34+ dermal sarcoma (COL1A1-PDGFB).",clin:"Trunk plaque; local recurrence; imatinib."});
D("synovial-sarcoma","p-softtissue",B,{n:"Synovial sarcoma",def:"Translocation sarcoma t(X;18) SS18-SSX.",clin:"Young adults near joints; lung metastases."});
D("rms","p-softtissue",B,{n:"Rhabdomyosarcoma",def:"Most common soft tissue sarcoma of children.",clin:"Embryonal (head and neck, GU), alveolar (PAX-FOXO1, extremities); desmin, myogenin."});
D("ups","p-softtissue",B,{n:"Undifferentiated pleomorphic sarcoma",def:"High-grade pleomorphic sarcoma without line of differentiation; elderly thigh."});
D("hemangioma-infant","p-softtissue",B,{n:"Infantile hemangioma",def:"Benign endothelial tumour appearing after birth, proliferating then involuting.",tx:"Propranolol if problematic."});

/* muscle */
D("dmd","p-muscle",B,{n:"Duchenne muscular dystrophy",def:"X-linked frameshift deletion in dystrophin.",clin:"Boys; Gowers sign, calf pseudohypertrophy, very high CK, cardiomyopathy; death in 20s–30s.",tx:"Steroids, exon-skipping, gene therapy, cardiac care."});
D("bmd","p-muscle",B,{n:"Becker muscular dystrophy",def:"In-frame dystrophin deletion with partial function; milder, later onset."});
D("myotonic","p-muscle",B,{n:"Myotonic dystrophy",def:"Autosomal dominant CTG repeat in DMPK.",clin:"Myotonia, distal weakness, cataracts, frontal balding, testicular atrophy, arrhythmias, insulin resistance."});
D("fshd","p-muscle",B,{n:"Facioscapulohumeral dystrophy",def:"Dominant dystrophy (D4Z4 contraction).",clin:"Facial and shoulder weakness, scapular winging."});
D("dermatomyositis","p-muscle",B,{n:"Dermatomyositis",def:"Inflammatory myopathy with complement-mediated microangiopathy.",micro:"Perifascicular atrophy.",clin:"Heliotrope rash, Gottron papules, proximal weakness; malignancy association.",tx:"Steroids, immunosuppressants, IVIG."});
D("polymyositis","p-muscle",B,{n:"Polymyositis and antisynthetase syndrome",def:"CD8 T-cell inflammatory myopathy.",clin:"Proximal weakness, high CK; anti-Jo-1 with ILD, mechanic's hands."});
D("ibm","p-muscle",B,{n:"Inclusion body myositis",def:"Degenerative inflammatory myopathy of older men.",micro:"Rimmed vacuoles.",clin:"Quadriceps and finger flexor weakness; steroid-resistant."});
D("imnm","p-muscle",B,{n:"Immune-mediated necrotising myopathy",def:"Necrotising myopathy with anti-HMGCR (statins) or anti-SRP."});
D("mg","p-muscle",B,{n:"Myasthenia gravis",def:"Autoantibodies to postsynaptic acetylcholine receptors (or MuSK).",clin:"Fatigable ptosis, diplopia, bulbar and limb weakness; thymoma.",tx:"Pyridostigmine, immunosuppression, thymectomy; IVIG/PLEX for crisis."});
D("lems","p-muscle",B,{n:"Lambert–Eaton myasthenic syndrome",def:"Antibodies to presynaptic voltage-gated calcium channels.",clin:"Proximal weakness improving with use, autonomic symptoms; small cell lung cancer."});
D("botulism","p-muscle",B,{n:"Botulism",def:"Botulinum toxin blocks presynaptic acetylcholine release.",clin:"Descending paralysis, dilated pupils; infant botulism from honey.",tx:"Antitoxin, supportive."});
D("mcardle","p-muscle",B,{n:"McArdle disease",def:"Myophosphorylase deficiency (glycogen storage type V).",clin:"Exercise cramps, myoglobinuria, second-wind phenomenon."});
D("mito-myopathy","p-muscle",B,{n:"Mitochondrial myopathies",def:"Maternally inherited oxidative phosphorylation defects (MELAS, MERRF, Kearns–Sayre).",micro:"Ragged red fibres."});
D("rhabdo","p-muscle",B,{n:"Rhabdomyolysis",def:"Breakdown of skeletal muscle releasing myoglobin, potassium and CK.",cause:"Crush, extreme exercise, seizures, drugs (statins), alcohol, heat stroke.",clin:"Muscle pain, dark urine, AKI, hyperkalemia.",tx:"Aggressive IV fluids."});
D("malignant-hyperthermia","p-muscle",B,{n:"Malignant hyperthermia",def:"RYR1 channelopathy triggered by volatile anesthetics and succinylcholine.",clin:"Rigidity, hyperthermia, hypercarbia, rhabdomyolysis.",tx:"Dantrolene."});

/* skin */
D("psoriasis","p-skin",S,{n:"Psoriasis",def:"Immune (IL-17/IL-23) hyperproliferative skin disease.",micro:"Acanthosis with elongated rete, parakeratosis, Munro microabscesses, thin suprapapillary plates (Auspitz sign).",clin:"Silvery plaques on extensor surfaces, nail pitting, arthritis.",tx:"Topicals, phototherapy, methotrexate, biologics."});
D("eczema","p-skin",S,{n:"Atopic dermatitis (eczema)",def:"Chronic itchy dermatitis with barrier defect (filaggrin) and Th2 inflammation.",micro:"Spongiosis.",clin:"Flexural rash in children; asthma, allergic rhinitis."});
D("contact-derm","p-skin",S,{n:"Contact dermatitis",def:"Allergic (type IV: nickel, poison ivy) or irritant dermatitis."});
D("lichen-planus","p-skin",S,{n:"Lichen planus",def:"T-cell interface dermatitis.",micro:"Saw-tooth rete, band-like lymphocytes, Civatte bodies.",clin:"Pruritic purple polygonal planar papules, Wickham striae; hepatitis C."});
D("urticaria","p-skin",S,{n:"Urticaria",def:"Mast cell degranulation causing transient wheals.",clin:"Itchy wheals resolving within 24 h; angioedema."});
D("em-sjs","p-skin",S,{n:"Erythema multiforme, SJS and TEN",def:"Spectrum of keratinocyte death: EM (HSV, targets), SJS (< 10% BSA) and TEN (> 30%) usually from drugs.",cause:"Sulfonamides, anticonvulsants, allopurinol, NSAIDs, nevirapine.",clin:"Mucosal involvement, full-thickness necrosis, Nikolsky positive."});
D("pemphigus","p-skin",S,{n:"Pemphigus vulgaris",def:"IgG against desmoglein 3 (and 1) causing intraepidermal acantholysis.",clin:"Flaccid blisters and oral erosions; Nikolsky +; fishnet IF.",tx:"Steroids, rituximab."});
D("bp","p-skin",S,{n:"Bullous pemphigoid",def:"IgG against hemidesmosome BP180/BP230; subepidermal blister.",clin:"Elderly; tense blisters, no oral lesions; linear IF at basement membrane."});
D("bcc","p-skin",S,{n:"Basal cell carcinoma",def:"Most common skin cancer.",micro:"Basaloid nests with peripheral palisading, retraction artefact.",clin:"Pearly papule with telangiectasia, rolled edges; upper face; rarely metastasises; Gorlin (PTCH1)."});
D("cscc","p-skin",S,{n:"Cutaneous squamous cell carcinoma",def:"Malignant keratinocyte tumour.",cause:"UV, actinic keratosis, immunosuppression (transplant), arsenic, burns (Marjolin ulcer), HPV.",clin:"Scaly nodule, lower lip; can metastasise."});
D("melanoma","p-skin",S,{n:"Melanoma",def:"Malignant melanocytic tumour.",cause:"UV (intermittent intense), fair skin, many/atypical nevi, CDKN2A, BRAF V600E.",clin:"ABCDE; superficial spreading, nodular, lentigo maligna, acral lentiginous (darker skin); Breslow depth = prognosis.",tx:"Excision, BRAF/MEK inhibitors, immunotherapy."});
D("sk","p-skin",S,{n:"Seborrheic keratosis",def:"Benign stuck-on pigmented epidermal tumour.",micro:"Horn cysts.",clin:"Leser–Trélat sign when eruptive."});
D("ak","p-skin",S,{n:"Actinic keratosis",def:"Sun-induced premalignant keratinocyte dysplasia; rough scaly patches."});
D("nevus","p-skin",S,{n:"Melanocytic nevus",def:"Benign melanocyte proliferation: junctional, compound, intradermal; dysplastic nevi increase melanoma risk."});

D("impetigo","p-skininf",S,{n:"Impetigo",def:"Superficial S. aureus/S. pyogenes infection.",clin:"Honey-crusted lesions or bullae in children."});
D("cellulitis","p-skininf",S,{n:"Cellulitis and erysipelas",def:"Infection of dermis/subcutis (cellulitis) or upper dermis (erysipelas).",tx:"Antibiotics covering strep ± staph."});
D("nec-fasc","p-skininf",S,{n:"Necrotising fasciitis",def:"Rapidly spreading infection of fascia.",clin:"Pain out of proportion, crepitus, shock.",tx:"Emergency debridement, antibiotics including clindamycin."});
D("ssss","p-skininf",S,{n:"Staphylococcal scalded skin syndrome",def:"Exfoliative toxin cleaving desmoglein 1.",clin:"Infants; widespread superficial peeling; mucosa spared."});
D("molluscum","p-skininf",S,{n:"Molluscum contagiosum",def:"Poxvirus infection with umbilicated papules; extensive in HIV."});
D("warts","p-skininf",S,{n:"Cutaneous warts",def:"HPV-induced papillomas (verruca vulgaris, plantar, plane)."});
D("zoster","p-skininf",S,{n:"Herpes zoster",def:"VZV reactivation in a dermatome.",clin:"Painful vesicles; postherpetic neuralgia; ophthalmicus; vaccine."});
D("tinea","p-skininf",S,{n:"Dermatophytosis (tinea)",def:"Superficial fungal infection of skin, hair or nails.",clin:"Ring-shaped scaly plaques; KOH hyphae.",tx:"Topical or oral antifungals."});
D("pityriasis-versicolor","p-skininf",S,{n:"Pityriasis versicolor",def:"Malassezia infection causing hypo- or hyperpigmented scaly patches."});
D("sporotrichosis","p-skininf",S,{n:"Sporotrichosis",def:"Sporothrix infection after thorn injury; lymphocutaneous nodules.",tx:"Itraconazole."});
D("scabies","p-skininf",S,{n:"Scabies",def:"Infestation by Sarcoptes scabiei.",clin:"Nocturnal itch, burrows; crusted scabies in immunosuppressed.",tx:"Permethrin, ivermectin; treat contacts."});
D("cl","p-skininf",S,{n:"Cutaneous leishmaniasis",def:"Leishmania infection of skin via sand fly bite.",micro:"Macrophages with amastigotes (kinetoplast).",clin:"Painless ulcer with raised border (Kabul sore, oriental sore); scarring.",tx:"Antimonials, cryotherapy, miltefosine."});
D("lupus-vulgaris","p-skininf",S,{n:"Cutaneous tuberculosis",def:"Skin TB: lupus vulgaris (apple-jelly nodules), scrofuloderma, verrucosa cutis."});

D("vitiligo","p-skin2",S,{n:"Vitiligo",def:"Autoimmune destruction of melanocytes.",clin:"Sharp depigmented patches; thyroid disease, diabetes."});
D("albinism","p-skin2",S,{n:"Albinism",def:"Defective melanin synthesis with normal melanocyte number.",clin:"Pale skin and hair, nystagmus, high skin cancer risk."});
D("melasma","p-skin2",S,{n:"Melasma",def:"Facial hyperpigmentation linked to hormones (pregnancy, OCPs) and sun."});
D("acne","p-skin2",S,{n:"Acne vulgaris",def:"Disease of the pilosebaceous unit.",clin:"Comedones, papules, pustules, cysts, scarring.",tx:"Retinoids, benzoyl peroxide, antibiotics, isotretinoin."});
D("rosacea","p-skin2",S,{n:"Rosacea",def:"Chronic facial flushing, telangiectasia and papulopustules; rhinophyma."});
D("hidradenitis","p-skin2",S,{n:"Hidradenitis suppurativa",def:"Chronic follicular occlusion disease of axillae and groin with abscesses and sinus tracts."});
D("alopecia-areata","p-skin2",S,{n:"Alopecia areata",def:"Autoimmune non-scarring patchy hair loss with exclamation-mark hairs."});
D("dh","p-skin2",S,{n:"Dermatitis herpetiformis",def:"IgA deposits in dermal papillae; itchy extensor vesicles; celiac disease.",tx:"Gluten-free diet, dapsone."});
D("erythema-nodosum","p-skin2",S,{n:"Erythema nodosum",def:"Septal panniculitis with tender shin nodules.",cause:"Strep, sarcoid, IBD, TB, pregnancy, OCPs."});
D("pg","p-skin2",S,{n:"Pyoderma gangrenosum",def:"Neutrophilic ulcerating dermatosis with undermined violaceous edge; IBD, RA; pathergy."});
D("dress","p-skin2",S,{n:"DRESS syndrome",def:"Severe drug reaction with eosinophilia and systemic symptoms (hepatitis, nephritis) weeks after starting a drug."});
D("keratoacanthoma","p-skin2",S,{n:"Keratoacanthoma",def:"Rapidly growing crateriform squamous lesion; treated as low-grade SCC."});
D("merkel","p-skin2",S,{n:"Merkel cell carcinoma",def:"Aggressive neuroendocrine skin cancer; Merkel cell polyomavirus; CK20 dot."});
D("mf","p-skin2",S,{n:"Mycosis fungoides and Sézary syndrome",def:"Cutaneous CD4 T-cell lymphoma.",micro:"Epidermotropism, Pautrier microabscesses.",clin:"Patches, plaques, tumours; Sézary: erythroderma and blood involvement."});
D("pct","p-skin2",S,{n:"Porphyria cutanea tarda",def:"Uroporphyrinogen decarboxylase deficiency.",clin:"Blisters on sun-exposed hands, hypertrichosis; hepatitis C, alcohol, iron.",tx:"Phlebotomy, hydroxychloroquine."});
D("acanthosis","p-skin2",S,{n:"Acanthosis nigricans",def:"Velvety hyperpigmented plaques in flexures.",cause:"Insulin resistance; sudden onset suggests gastric adenocarcinoma."});
D("keloid","p-skin2",S,{n:"Keloid",def:"Excess collagen scar extending beyond the wound; more common in darker skin."});
}
