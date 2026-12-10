/* Disease atlas: nervous system and eye (pathology) */
{
const D=(id,les,sys,o)=>MP.dz(id,Object.assign({les,sys},o));
const N="Nervous system",E="Eye";

/* malformations */
D("anencephaly","p-cnsdev",N,{n:"Anencephaly",def:"Failure of anterior neural tube closure; absent forebrain and skull vault.",clin:"Polyhydramnios, ↑ AFP; incompatible with life; folate prevents."});
D("myelomeningocele","p-cnsdev",N,{n:"Spina bifida (myelomeningocele)",def:"Posterior neural tube defect with herniation of meninges and cord.",clin:"Paralysis, neurogenic bladder, Chiari II, hydrocephalus; ↑ AFP.",tx:"Surgical closure; folic acid prevention."});
D("holoprosencephaly","p-cnsdev",N,{n:"Holoprosencephaly",def:"Failure of forebrain division into hemispheres.",cause:"SHH mutations, trisomy 13, maternal diabetes, alcohol.",clin:"Cyclopia, cleft lip/palate, single central incisor."});
D("lissencephaly","p-cnsdev",N,{n:"Lissencephaly",def:"Smooth brain from failed neuronal migration (LIS1, Miller–Dieker).",clin:"Severe intellectual disability, seizures."});
D("chiari1","p-cnsdev",N,{n:"Chiari malformations",def:"Type I: cerebellar tonsils below foramen magnum (adults, syringomyelia); type II: vermis and medulla herniate with myelomeningocele and hydrocephalus."});
D("dandy-walker","p-cnsdev",N,{n:"Dandy–Walker malformation",def:"Hypoplastic vermis with cystic enlargement of the 4th ventricle.",clin:"Hydrocephalus, ataxia."});
D("syringomyelia","p-cnsdev",N,{n:"Syringomyelia",def:"Fluid cavity in the central spinal cord.",clin:"Cape-like loss of pain and temperature, hand weakness; Chiari I, trauma."});
D("hydrocephalus","p-cnsdev",N,{n:"Hydrocephalus",def:"Excess CSF with ventricular dilation: obstructive or communicating.",cause:"Aqueductal stenosis, tumours, post-meningitis or SAH scarring.",clin:"Infants: enlarging head; adults: headache, vomiting, papilledema.",tx:"Shunt, endoscopic third ventriculostomy."});
D("nph","p-cnsdev",N,{n:"Normal pressure hydrocephalus",def:"Communicating hydrocephalus in the elderly with normal opening pressure.",clin:"Gait apraxia, urinary incontinence, dementia.",tx:"VP shunt."});
D("iih","p-cnsdev",N,{n:"Idiopathic intracranial hypertension",def:"Raised ICP without mass or hydrocephalus.",clin:"Obese young women; headache, papilledema, CN VI palsy, vision loss.",tx:"Weight loss, acetazolamide, stop causative drugs."});
D("pvl","p-cnsdev",N,{n:"Perinatal brain injury",def:"Germinal matrix hemorrhage and periventricular leukomalacia in preterm infants; hypoxic-ischemic encephalopathy at term.",clin:"Cerebral palsy (spastic diplegia), epilepsy, intellectual disability."});
D("cerebral-palsy","p-cnsdev",N,{n:"Cerebral palsy",def:"Non-progressive motor disorder from injury to the developing brain.",clin:"Spastic, dyskinetic or ataxic types."});

/* vascular */
D("ischemic-stroke","p-cnsvasc",N,{n:"Ischemic stroke",def:"Brain infarction from arterial occlusion: thrombotic, embolic or lacunar.",micro:"Red neurons (12–24 h), neutrophils (1–3 d), macrophages (3–7 d), gliosis and cyst (weeks).",clin:"Sudden focal deficit.",tx:"Thrombolysis within 4.5 h, thrombectomy, antiplatelets."});
D("lacunar","p-cnsvasc",N,{n:"Lacunar infarct",def:"Small deep infarct from hyaline arteriolosclerosis of penetrating arteries.",cause:"Hypertension, diabetes.",clin:"Pure motor or pure sensory stroke."});
D("tia","p-cnsvasc",N,{n:"Transient ischemic attack",def:"Transient neurological deficit without infarction.",clin:"High early stroke risk; urgent assessment (carotid, AF)."});
D("ich","p-cnsvasc",N,{n:"Hypertensive intracerebral hemorrhage",def:"Bleeding into brain from Charcot–Bouchard microaneurysms.",clin:"Basal ganglia, thalamus, pons, cerebellum; headache, deficit, coma."});
D("caa","p-cnsvasc",N,{n:"Cerebral amyloid angiopathy",def:"β-amyloid in cortical vessel walls.",clin:"Recurrent lobar hemorrhages in elderly; Alzheimer association."});
D("sah","p-cnsvasc",N,{n:"Subarachnoid hemorrhage",def:"Bleeding into the subarachnoid space, usually from a ruptured berry aneurysm.",cause:"ADPKD, Ehlers–Danlos, Marfan, hypertension, smoking.",clin:"Thunderclap headache, neck stiffness; xanthochromia; vasospasm at days 3–10.",tx:"Coiling or clipping, nimodipine."});
D("avm","p-cnsvasc",N,{n:"Arteriovenous malformation",def:"Tangle of abnormal vessels without capillaries.",clin:"Hemorrhage and seizures in young adults."});
D("cvst","p-cnsvasc",N,{n:"Cerebral venous sinus thrombosis",def:"Clot in dural venous sinuses.",cause:"Pregnancy, OCPs, thrombophilia, dehydration, infection.",clin:"Headache, seizures, papilledema, hemorrhagic infarcts."});
D("herniation","p-cnsvasc",N,{n:"Brain herniation",def:"Displacement of brain across fixed barriers by raised ICP.",clin:"Subfalcine (ACA infarct), uncal (CN III palsy, ipsilateral blown pupil, Kernohan notch), tonsillar (respiratory arrest), Duret hemorrhages."});

/* trauma */
D("epidural","p-cnstrauma",N,{n:"Epidural hematoma",def:"Arterial bleeding (middle meningeal) between skull and dura.",clin:"Lucid interval; biconvex; uncal herniation.",tx:"Emergency evacuation."});
D("subdural","p-cnstrauma",N,{n:"Subdural hematoma",def:"Venous bleeding from bridging veins beneath the dura.",clin:"Elderly, alcoholics, anticoagulated, infants (abuse); crescent shape; acute or chronic."});
D("contusion","p-cnstrauma",N,{n:"Cerebral contusion",def:"Bruising of gyral crests at coup and contrecoup sites (frontal and temporal poles)."});
D("dai","p-cnstrauma",N,{n:"Diffuse axonal injury",def:"Shearing of axons from rotational forces.",micro:"Axonal spheroids, β-APP.",clin:"Coma with minimal CT findings."});
D("cte","p-cnstrauma",N,{n:"Chronic traumatic encephalopathy",def:"Tauopathy after repeated head impacts.",clin:"Mood and behaviour change, memory loss, parkinsonism."});
D("basilar-fracture","p-cnstrauma",N,{n:"Basilar skull fracture",def:"Fracture of the skull base.",clin:"Raccoon eyes, Battle sign, CSF leak, hemotympanum, cranial nerve palsies."});
D("sci","p-cnstrauma",N,{n:"Spinal cord injury",def:"Traumatic cord damage: complete, central cord, anterior cord, Brown-Séquard.",clin:"Spinal and neurogenic shock; autonomic dysreflexia."});
D("cauda-equina","p-cnstrauma",N,{n:"Cauda equina syndrome",def:"Compression of lumbosacral nerve roots.",clin:"Saddle anesthesia, retention, leg weakness; emergency."});

/* acute infections and demyelination (original lesson) */
D("bact-meningitis","p-cnsinf",N,{n:"Bacterial meningitis",def:"Pyogenic infection of the leptomeninges.",cause:"Neonates: GBS, E. coli, Listeria; children/adults: S. pneumoniae, N. meningitidis; elderly: pneumococcus, Listeria.",clin:"Fever, headache, neck stiffness, confusion; CSF neutrophils, low glucose, high protein.",tx:"Ceftriaxone + vancomycin (+ ampicillin), dexamethasone."});
D("viral-meningitis","p-cnsinf",N,{n:"Viral meningitis",def:"Aseptic meningitis, mostly enteroviruses.",clin:"Milder; CSF lymphocytes, normal glucose."});
D("hsv-enceph","p-cnsinf",N,{n:"HSV encephalitis",def:"Necrotising hemorrhagic encephalitis of the temporal lobes.",clin:"Fever, confusion, seizures, personality change; CSF RBCs; PCR.",tx:"IV acyclovir immediately."});
D("brain-abscess","p-cnsinf",N,{n:"Brain abscess",def:"Focal suppurative infection.",cause:"Sinusitis, otitis, dental, endocarditis, cyanotic heart disease.",clin:"Headache, fever, focal signs; ring-enhancing lesion."});
D("ms","p-demyel",N,{n:"Multiple sclerosis",def:"Autoimmune demyelination of the CNS disseminated in space and time.",micro:"Perivenular plaques with macrophages; axons spared early.",clin:"Optic neuritis, INO, sensory symptoms, weakness, bladder; oligoclonal bands.",tx:"Steroids for relapses; disease-modifying drugs."});
D("nmosd","p-demyel",N,{n:"Neuromyelitis optica spectrum disorder",def:"Aquaporin-4 antibody astrocytopathy.",clin:"Severe optic neuritis, longitudinally extensive myelitis, area postrema syndrome.",tx:"Steroids, plasma exchange, rituximab, eculizumab."});
D("mogad","p-demyel",N,{n:"MOG antibody-associated disease",def:"Demyelination with antibodies to myelin oligodendrocyte glycoprotein.",clin:"ADEM, optic neuritis, myelitis; often children."});
D("adem","p-demyel",N,{n:"Acute disseminated encephalomyelitis",def:"Monophasic post-infectious demyelination.",clin:"Encephalopathy, multifocal deficits in children."});
D("ods","p-demyel",N,{n:"Osmotic demyelination syndrome",def:"Demyelination of the pons and other areas after rapid sodium correction.",clin:"Dysarthria, dysphagia, quadriplegia, locked-in."});
D("pml","p-demyel",N,{n:"Progressive multifocal leukoencephalopathy",def:"JC virus infection of oligodendrocytes in immunosuppressed patients.",clin:"Subacute focal deficits; non-enhancing white matter lesions."});
D("mld","p-demyel",N,{n:"Metachromatic leukodystrophy",def:"Arylsulfatase A deficiency with sulfatide accumulation.",clin:"Progressive motor and cognitive decline in children."});
D("krabbe","p-demyel",N,{n:"Krabbe disease",def:"Galactocerebrosidase deficiency; globoid cells.",clin:"Infant irritability, spasticity, peripheral neuropathy, optic atrophy."});
D("x-ald","p-demyel",N,{n:"X-linked adrenoleukodystrophy",def:"ABCD1 defect with very-long-chain fatty acid accumulation.",clin:"Boys: behaviour change, vision loss, adrenal insufficiency."});

/* chronic infections */
D("tb-meningitis","p-cnsinf2",N,{n:"Tuberculous meningitis",def:"Basal granulomatous meningitis from M. tuberculosis.",clin:"Subacute headache, fever, cranial nerve palsies, hydrocephalus, infarcts; CSF lymphocytes, very high protein, very low glucose.",tx:"Anti-TB drugs + dexamethasone."});
D("neurosyphilis","p-cnsinf2",N,{n:"Neurosyphilis",def:"CNS infection by T. pallidum.",clin:"Meningovascular stroke, general paresis, tabes dorsalis, Argyll Robertson pupils.",tx:"IV penicillin."});
D("crypto-mening","p-cnsinf2",N,{n:"Cryptococcal meningitis",def:"Fungal meningitis in immunosuppressed (AIDS).",clin:"Subacute headache, raised pressure; CrAg positive.",tx:"Amphotericin + flucytosine; serial LPs."});
D("mucor","p-cnsinf2",N,{n:"Rhinocerebral mucormycosis",def:"Invasive Mucorales infection in DKA or neutropenia.",clin:"Facial pain, black eschar, cavernous sinus thrombosis.",tx:"Surgical debridement, amphotericin."});
D("ncc","p-cnsinf2",N,{n:"Neurocysticercosis",def:"Taenia solium larval cysts in the brain.",clin:"Seizures, hydrocephalus.",tx:"Albendazole, steroids, antiepileptics."});
D("toxo-cns","p-cnsinf2",N,{n:"Cerebral toxoplasmosis",def:"Reactivated Toxoplasma in AIDS.",clin:"Multiple ring-enhancing basal ganglia lesions.",tx:"Pyrimethamine + sulfadiazine."});
D("cerebral-malaria","p-cnsinf2",N,{n:"Cerebral malaria",def:"P. falciparum with sequestration of parasitised red cells in brain capillaries.",clin:"Coma, seizures; ring hemorrhages.",tx:"IV artesunate."});
D("naegleria","p-cnsinf2",N,{n:"Primary amebic meningoencephalitis",def:"Naegleria fowleri entering through cribriform plate after freshwater swimming; rapidly fatal."});
D("rabies","p-cnsinf2",N,{n:"Rabies",def:"Lyssavirus encephalitis after animal bite.",micro:"Negri bodies.",clin:"Hydrophobia, agitation, paralysis; nearly always fatal.",tx:"Post-exposure vaccine and immunoglobulin."});
D("polio","p-cnsinf2",N,{n:"Poliomyelitis",def:"Enterovirus destroying anterior horn cells.",clin:"Asymmetric flaccid paralysis; post-polio syndrome.",tx:"Vaccine prevents."});
D("sspe","p-cnsinf2",N,{n:"Subacute sclerosing panencephalitis",def:"Persistent measles infection years later.",clin:"Behaviour change, myoclonus, dementia, death."});
D("hand","p-cnsinf2",N,{n:"HIV-associated neurocognitive disorder",def:"HIV infection of microglia and macrophages.",micro:"Microglial nodules, multinucleated giant cells."});

/* neurodegeneration */
D("alzheimer","p-neurodeg",N,{n:"Alzheimer disease",def:"Most common dementia: β-amyloid plaques and tau neurofibrillary tangles.",cause:"Age, APOE ε4; early onset APP, PSEN1, PSEN2; Down syndrome.",clin:"Progressive memory loss, then language, visuospatial and executive decline.",tx:"Cholinesterase inhibitors, memantine, anti-amyloid antibodies."});
D("vascular-dementia","p-neurodeg",N,{n:"Vascular dementia",def:"Cognitive decline from multiple infarcts or small vessel disease.",clin:"Stepwise decline, focal signs."});
D("dlb","p-neurodeg",N,{n:"Dementia with Lewy bodies",def:"Cortical α-synuclein Lewy bodies.",clin:"Fluctuating cognition, visual hallucinations, parkinsonism, REM sleep behaviour disorder; antipsychotic sensitivity."});
D("ftd","p-neurodeg",N,{n:"Frontotemporal dementia",def:"Frontal and temporal atrophy with tau (Pick bodies) or TDP-43.",clin:"Early personality change, disinhibition, language problems."});
D("cjd","p-neurodeg",N,{n:"Creutzfeldt–Jakob disease",def:"Prion disease with misfolded PrPSc.",micro:"Spongiform change.",clin:"Rapid dementia, myoclonus, periodic sharp waves on EEG, 14-3-3 protein."});
D("parkinson","p-neurodeg",N,{n:"Parkinson disease",def:"Loss of dopaminergic neurons in substantia nigra with Lewy bodies.",clin:"Resting tremor, rigidity, bradykinesia, postural instability.",tx:"Levodopa, dopamine agonists, MAO-B inhibitors, DBS."});
D("huntington","p-neurodeg",N,{n:"Huntington disease",def:"Autosomal dominant CAG repeat expansion in HTT (anticipation).",micro:"Caudate atrophy.",clin:"Chorea, depression, dementia, onset 30s–40s."});
D("als","p-neurodeg",N,{n:"Amyotrophic lateral sclerosis",def:"Degeneration of upper and lower motor neurons.",cause:"SOD1, C9orf72.",clin:"Mixed UMN/LMN signs, fasciculations, bulbar weakness; no sensory loss.",tx:"Riluzole, edaravone, supportive."});
D("friedreich","p-neurodeg",N,{n:"Friedreich ataxia",def:"Autosomal recessive GAA repeat in frataxin.",clin:"Ataxia, loss of position sense, pes cavus, scoliosis, hypertrophic cardiomyopathy, diabetes."});
D("sma","p-neurodeg",N,{n:"Spinal muscular atrophy",def:"SMN1 deletion with anterior horn cell loss.",clin:"Floppy baby, tongue fasciculations (type 1).",tx:"Nusinersen, gene therapy."});

/* toxic-metabolic */
D("wernicke","p-cnstox",N,{n:"Wernicke–Korsakoff syndrome",def:"Thiamine deficiency damaging mammillary bodies and periaqueductal grey.",clin:"Confusion, ophthalmoplegia, ataxia; Korsakoff amnesia with confabulation.",tx:"IV thiamine before glucose."});
D("subacute-cd","p-cnstox",N,{n:"Subacute combined degeneration",def:"B12 deficiency myelopathy of dorsal columns and lateral corticospinal tracts.",clin:"Loss of vibration/position sense, spastic weakness; nitrous oxide abuse."});
D("hie","p-cnstox",N,{n:"Global hypoxic-ischemic encephalopathy",def:"Brain injury after cardiac arrest or hypoxia.",micro:"Red neurons in CA1, Purkinje cells, laminar necrosis, watershed infarcts."});
D("co-poisoning","p-cnstox",N,{n:"Carbon monoxide poisoning",def:"CO binds hemoglobin and cytochrome oxidase.",clin:"Headache, confusion, coma; bilateral globus pallidus necrosis; delayed syndrome.",tx:"100% oxygen, hyperbaric."});
D("methanol","p-cnstox",N,{n:"Methanol poisoning",def:"Formic acid toxicity.",clin:"Blindness, putamen necrosis, metabolic acidosis.",tx:"Fomepizole, dialysis."});
D("lead-neuro","p-cnstox",N,{n:"Lead neurotoxicity",def:"Lead poisoning of the nervous system.",clin:"Children: encephalopathy, learning problems; adults: wrist/foot drop."});
D("epilepsy","p-cnstox",N,{n:"Epilepsy",def:"Recurrent unprovoked seizures.",cause:"Genetic, perinatal injury, trauma, tumours, stroke, infection (neurocysticercosis), mesial temporal sclerosis.",tx:"Antiseizure drugs; surgery for focal drug-resistant epilepsy."});
D("mts","p-cnstox",N,{n:"Mesial temporal sclerosis",def:"Hippocampal neuronal loss and gliosis.",clin:"Drug-resistant focal seizures; cured by temporal lobectomy in many."});

/* tumours */
D("gbm","p-cnstumor",N,{n:"Glioblastoma",def:"Grade 4 IDH-wildtype astrocytic tumour; most common malignant primary brain tumour in adults.",micro:"Pseudopalisading necrosis, microvascular proliferation.",clin:"Butterfly lesion crossing corpus callosum; median survival ~15 months.",tx:"Surgery, radiation, temozolomide (MGMT methylation predicts response)."});
D("astrocytoma","p-cnstumor",N,{n:"Diffuse astrocytoma, IDH-mutant",def:"Infiltrating glioma of young adults with IDH1/2 and ATRX mutation; grades 2–4."});
D("oligodendroglioma","p-cnstumor",N,{n:"Oligodendroglioma",def:"IDH-mutant glioma with 1p/19q codeletion.",micro:"Fried-egg cells, chicken-wire capillaries, calcification.",clin:"Seizures; better prognosis."});
D("meningioma","p-cnstumor",N,{n:"Meningioma",def:"Usually benign tumour of arachnoid cap cells.",micro:"Whorls, psammoma bodies.",clin:"Women; dural tail; NF2; seizures, focal signs."});
D("pilocytic","p-cnstumor",N,{n:"Pilocytic astrocytoma",def:"Low-grade glioma of children, usually cerebellar.",micro:"Rosenthal fibres, eosinophilic granular bodies; BRAF fusion.",clin:"Cystic lesion with mural nodule; excellent prognosis."});
D("medulloblastoma","p-cnstumor",N,{n:"Medulloblastoma",def:"Malignant embryonal tumour of the cerebellar vermis in children.",micro:"Small round blue cells, Homer Wright rosettes.",clin:"Ataxia, hydrocephalus; drop metastases."});
D("ependymoma","p-cnstumor",N,{n:"Ependymoma",def:"Glial tumour of ependymal cells; 4th ventricle in children, spinal cord in adults (NF2).",micro:"Perivascular pseudorosettes."});
D("pcnsl","p-cnstumor",N,{n:"Primary CNS lymphoma",def:"Diffuse large B-cell lymphoma confined to CNS.",clin:"Immunosuppressed (EBV) or elderly; periventricular; responds to methotrexate."});
D("hemangioblastoma","p-cnstumor",N,{n:"Hemangioblastoma",def:"Vascular tumour of the cerebellum, retina or cord; VHL; may cause polycythemia."});
D("brain-mets","p-cnstumor",N,{n:"Brain metastases",def:"Most common brain tumours in adults.",cause:"Lung, breast, melanoma, kidney, colon.",clin:"Multiple lesions at grey-white junction."});

/* peripheral nerve */
D("gbs","p-nerve",N,{n:"Guillain–Barré syndrome",def:"Acute immune polyradiculoneuropathy.",cause:"Campylobacter, CMV, EBV, Zika.",clin:"Ascending weakness, areflexia, autonomic instability, respiratory failure; albuminocytologic dissociation.",tx:"IVIG or plasma exchange."});
D("cidp","p-nerve",N,{n:"Chronic inflammatory demyelinating polyneuropathy",def:"Chronic or relapsing demyelinating neuropathy over > 8 weeks.",tx:"Steroids, IVIG, plasma exchange."});
D("diabetic-neuropathy","p-nerve",N,{n:"Diabetic neuropathy",def:"Length-dependent sensorimotor, autonomic and focal neuropathies of diabetes.",clin:"Glove-and-stocking sensory loss, foot ulcers, Charcot joints, gastroparesis, pupil-sparing CN III."});
D("leprosy","p-nerve",N,{n:"Leprosy neuropathy",def:"M. leprae infection of Schwann cells.",clin:"Tuberculoid: few anesthetic patches, thick nerves; lepromatous: diffuse, many bacilli, leonine facies.",tx:"Multidrug therapy."});
D("cmt","p-nerve",N,{n:"Charcot–Marie–Tooth disease",def:"Inherited motor and sensory neuropathy (PMP22 duplication most common).",clin:"Foot drop, pes cavus, distal wasting."});
D("toxic-neuropathy","p-nerve",N,{n:"Toxic and nutritional neuropathies",def:"Neuropathy from alcohol, chemotherapy (vincristine, cisplatin), isoniazid (B6), arsenic, B1/B12 deficiency."});
D("carpal-tunnel","p-nerve",N,{n:"Carpal tunnel syndrome",def:"Median nerve compression at the wrist.",cause:"Pregnancy, hypothyroidism, RA, diabetes, amyloid, acromegaly, repetitive use.",clin:"Night tingling of thumb to ring finger, thenar wasting."});
D("schwannoma","p-nerve",N,{n:"Schwannoma",def:"Benign encapsulated tumour of Schwann cells.",micro:"Antoni A (Verocay bodies) and B areas; S-100.",clin:"Vestibular schwannoma: hearing loss, tinnitus; bilateral in NF2."});
D("neurofibroma","p-nerve",N,{n:"Neurofibroma and NF1",def:"Benign nerve sheath tumour; plexiform type in NF1.",clin:"NF1: café-au-lait, freckling, Lisch nodules, optic glioma; MPNST risk."});
D("mpnst","p-nerve",N,{n:"Malignant peripheral nerve sheath tumour",def:"Sarcoma from nerve sheath; NF1 or after radiation."});

/* eye */
D("trachoma","p-eye",E,{n:"Trachoma",def:"Chronic chlamydial keratoconjunctivitis (serotypes A–C).",clin:"Scarring, trichiasis, corneal opacity, blindness.",tx:"SAFE strategy: surgery, antibiotics (azithromycin), facial cleanliness, environment."});
D("hsv-keratitis","p-eye",E,{n:"Herpes simplex keratitis",def:"HSV infection of the cornea.",clin:"Dendritic ulcer; recurrences cause scarring; avoid steroids alone."});
D("cataract","p-eye",E,{n:"Cataract",def:"Opacification of the lens.",cause:"Age, diabetes, steroids, UV, smoking, galactosemia, congenital rubella.",tx:"Surgery."});
D("poag","p-eye",E,{n:"Primary open-angle glaucoma",def:"Chronic optic neuropathy with cupping and peripheral field loss.",clin:"Silent; ↑ IOP common.",tx:"Prostaglandin analogues, β-blockers, laser, surgery."});
D("acg","p-eye",E,{n:"Acute angle-closure glaucoma",def:"Sudden obstruction of aqueous outflow by iris.",clin:"Painful red eye, halos, mid-dilated fixed pupil, vomiting.",tx:"Pressure lowering, laser iridotomy."});
D("uveitis","p-eye",E,{n:"Uveitis",def:"Inflammation of the uveal tract.",cause:"HLA-B27, sarcoidosis, JIA, Behçet, toxoplasma, TB, CMV.",clin:"Anterior: pain, photophobia, ciliary flush."});
D("diabetic-retinopathy","p-eye",E,{n:"Diabetic retinopathy",def:"Microvascular retinal disease from diabetes.",clin:"Non-proliferative (microaneurysms, hemorrhages, exudates) and proliferative (neovascularisation); macular edema.",tx:"Glucose/BP control, anti-VEGF, laser."});
D("htn-retinopathy","p-eye",E,{n:"Hypertensive retinopathy",def:"Retinal vascular changes from hypertension.",clin:"AV nicking, wiring, flame hemorrhages, cotton-wool spots, papilledema in malignant hypertension."});
D("crao","p-eye",E,{n:"Retinal artery and vein occlusion",def:"CRAO: embolic, cherry-red spot, sudden painless loss; CRVO: blood-and-thunder fundus."});
D("retinal-detachment","p-eye",E,{n:"Retinal detachment",def:"Separation of neurosensory retina from the pigment epithelium.",clin:"Flashes, floaters, curtain; myopia, trauma, diabetes (tractional).",tx:"Urgent surgery."});
D("amd","p-eye",E,{n:"Age-related macular degeneration",def:"Degeneration of the macula: dry (drusen, atrophy) or wet (choroidal neovascularisation).",clin:"Central vision loss, distortion.",tx:"Anti-VEGF for wet AMD."});
D("rp","p-eye",E,{n:"Retinitis pigmentosa",def:"Inherited degeneration of rods then cones.",clin:"Night blindness, tunnel vision, bone-spicule pigment."});
D("retinoblastoma","p-eye",E,{n:"Retinoblastoma",def:"Malignant retinal tumour of children from RB1 loss.",micro:"Flexner–Wintersteiner rosettes.",clin:"Leukocoria, strabismus; heritable form bilateral with osteosarcoma risk."});
D("uveal-melanoma","p-eye",E,{n:"Uveal melanoma",def:"Most common primary intraocular malignancy in adults.",mech:"GNAQ/GNA11; BAP1 loss = poor prognosis.",clin:"Liver metastases."});
D("thyroid-eye","p-eye",E,{n:"Thyroid eye disease",def:"Autoimmune orbitopathy (Graves).",clin:"Proptosis, lid retraction, diplopia, optic neuropathy."});
D("orbital-cellulitis","p-eye",E,{n:"Orbital cellulitis",def:"Infection behind the orbital septum, usually from ethmoid sinusitis.",clin:"Painful eye movements, proptosis, reduced vision; cavernous sinus thrombosis.",tx:"IV antibiotics, drainage."});
}
