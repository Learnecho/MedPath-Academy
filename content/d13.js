/* Disease atlas: breast and reproductive (pathology) */
{
const D=(id,les,sys,o)=>MP.dz(id,Object.assign({les,sys},o));
const R="Breast and reproductive";

/* breast */
D("fibrocystic","p-breast",R,{n:"Fibrocystic change",def:"Common benign change of cysts, fibrosis and apocrine metaplasia.",clin:"Lumpy, tender breasts before periods; no increased cancer risk unless proliferative (ductal hyperplasia, sclerosing adenosis)."});
D("fibroadenoma","p-breast",R,{n:"Fibroadenoma",def:"Benign biphasic tumour of stroma and ducts.",clin:"Young women; mobile, rubbery, painless; grows in pregnancy."});
D("phyllodes","p-breast",R,{n:"Phyllodes tumour",def:"Fibroepithelial tumour with cellular stroma forming leaf-like projections.",clin:"Older than fibroadenoma patients (40s–50s); rapid growth; benign to malignant; wide excision."});
D("intraductal-papilloma","p-breast",R,{n:"Intraductal papilloma",def:"Benign papillary growth in a large duct beneath the nipple.",clin:"Bloody nipple discharge."});
D("fat-necrosis-breast","p-breast",R,{n:"Fat necrosis of the breast",def:"Saponified fat after trauma or surgery.",clin:"Firm mass, calcifications; mimics cancer."});
D("mastitis","p-breast",R,{n:"Acute mastitis and breast abscess",def:"Bacterial infection, usually S. aureus during breastfeeding.",tx:"Continue breastfeeding, antibiotics, drain abscess."});
D("dcis","p-breast",R,{n:"Ductal carcinoma in situ",def:"Malignant cells confined within ducts.",micro:"Comedo (central necrosis, calcification), cribriform, solid, papillary patterns.",clin:"Mammographic calcifications.",tx:"Excision ± radiation; tamoxifen if ER+."});
D("lcis","p-breast",R,{n:"Lobular carcinoma in situ",def:"Discohesive cells filling lobules; E-cadherin loss.",clin:"Incidental; marker of bilateral cancer risk."});
D("idc","p-breast",R,{n:"Invasive ductal carcinoma (no special type)",def:"Most common invasive breast cancer.",gross:"Hard gritty stellate mass.",clin:"Lump, skin dimpling, nipple retraction, axillary nodes."});
D("ilc","p-breast2",R,{n:"Invasive lobular carcinoma",def:"Discohesive single-file infiltrating cancer from CDH1 loss.",clin:"Bilateral, multicentric; peritoneal, GI, ovarian, meningeal metastases."});
D("tnbc","p-breast",R,{n:"Breast cancer molecular subtypes",def:"Luminal A/B (ER+), HER2-enriched, triple-negative/basal-like.",tx:"Endocrine therapy (tamoxifen, aromatase inhibitors), trastuzumab, chemotherapy, PARP inhibitors, immunotherapy."});
D("paget-nipple","p-breast",R,{n:"Paget disease of the nipple",def:"Malignant cells in nipple epidermis from underlying DCIS or carcinoma.",clin:"Eczematous, crusted, ulcerated nipple."});
D("inflammatory-bc","p-breast2",R,{n:"Inflammatory breast carcinoma",def:"Clinical presentation of carcinoma with dermal lymphatic emboli.",clin:"Red, swollen, warm breast with peau d'orange; poor prognosis."});
D("male-bc","p-breast",R,{n:"Male breast cancer",def:"Rare breast carcinoma in men.",cause:"BRCA2, Klinefelter, estrogen exposure, radiation."});
D("brca","p-breast2",R,{n:"Hereditary breast and ovarian cancer syndrome",def:"BRCA1/BRCA2 germline mutations impairing homologous recombination.",clin:"Early and bilateral breast cancer, ovarian high-grade serous cancer, male breast, prostate and pancreatic cancer.",tx:"MRI surveillance, risk-reducing surgery, PARP inhibitors."});
D("li-fraumeni","p-breast2",R,{n:"Li–Fraumeni syndrome",def:"Germline TP53 mutation.",clin:"Sarcomas, breast cancer, brain tumours, adrenocortical carcinoma, leukemia at young ages."});
D("cowden","p-breast2",R,{n:"Cowden syndrome",def:"PTEN hamartoma tumour syndrome.",clin:"Breast, follicular thyroid and endometrial cancers; trichilemmomas, macrocephaly."});
D("mucinous-bc","p-breast2",R,{n:"Mucinous and tubular breast carcinoma",def:"Special types with excellent prognosis.",micro:"Mucinous: cells floating in mucin; tubular: well-formed angulated tubules."});
D("breast-angiosarcoma","p-breast2",R,{n:"Breast angiosarcoma",def:"Malignant vascular tumour after radiation or chronic lymphedema (Stewart–Treves)."});

/* vulva and vagina */
D("lichen-sclerosus","p-vulva",R,{n:"Lichen sclerosus",def:"Chronic inflammatory disease with dermal hyalinisation and epidermal atrophy.",clin:"White parchment skin, itching, scarring; small SCC risk.",tx:"Potent topical steroids."});
D("lsc","p-vulva",R,{n:"Lichen simplex chronicus",def:"Thickened skin from chronic rubbing and scratching."});
D("bartholin","p-vulva",R,{n:"Bartholin cyst and abscess",def:"Obstruction of the Bartholin duct with cyst or infection.",tx:"Drainage, marsupialisation."});
D("condyloma","p-vulva",R,{n:"Condyloma acuminatum",def:"Benign anogenital wart from HPV 6/11.",micro:"Koilocytes."});
D("vin","p-vulva",R,{n:"Vulvar intraepithelial neoplasia",def:"HSIL (HPV-associated) or differentiated VIN (HPV-independent, TP53)."});
D("vulvar-scc","p-vulva",R,{n:"Vulvar squamous cell carcinoma",def:"Most common vulvar cancer.",cause:"HPV 16/18 (younger), lichen sclerosus (older).",clin:"Ulcer or mass; inguinal nodes."});
D("emp","p-vulva",R,{n:"Extramammary Paget disease",def:"Intraepidermal adenocarcinoma of vulvar skin.",clin:"Red crusted itchy plaque; usually no underlying carcinoma."});
D("vaginal-ccc","p-vulva",R,{n:"Vaginal clear cell adenocarcinoma",def:"Cancer arising from vaginal adenosis in DES-exposed daughters."});
D("sarcoma-botryoides","p-vulva",R,{n:"Embryonal rhabdomyosarcoma (sarcoma botryoides)",def:"Malignant skeletal muscle tumour in young girls.",clin:"Grape-like vaginal mass; desmin, myogenin."});
D("bv","p-vulva",R,{n:"Bacterial vaginosis",def:"Overgrowth of Gardnerella and anaerobes replacing lactobacilli.",clin:"Thin grey fishy discharge, clue cells, pH > 4.5.",tx:"Metronidazole."});
D("vvc","p-vulva",R,{n:"Vulvovaginal candidiasis",def:"Candida infection.",clin:"Itch, thick white discharge, normal pH; diabetes, antibiotics, pregnancy.",tx:"Azoles."});
D("trich","p-vulva",R,{n:"Trichomoniasis",def:"Sexually transmitted flagellate protozoan.",clin:"Frothy yellow-green discharge, strawberry cervix, pH > 4.5.",tx:"Metronidazole for patient and partner."});
D("mrkh","p-vulva",R,{n:"Müllerian agenesis (MRKH)",def:"Absent uterus and upper vagina in a 46,XX woman with normal ovaries.",clin:"Primary amenorrhea with normal breasts and pubic hair."});

/* cervix and uterus */
D("cin","p-uterus",R,{n:"Cervical intraepithelial neoplasia",def:"HPV-driven dysplasia of the transformation zone (LSIL/HSIL).",dx:"Pap smear, HPV testing, colposcopy.",tx:"LEEP for HSIL."});
D("cervical-ca","p-uterus",R,{n:"Cervical carcinoma",def:"Mostly squamous cell carcinoma from HPV 16/18.",cause:"HPV, smoking, early sexual activity, HIV.",clin:"Postcoital bleeding; hydronephrosis and renal failure in advanced disease.",tx:"Surgery or chemoradiation; vaccination and screening prevent."});
D("endometriosis","p-uterus",R,{n:"Endometriosis",def:"Endometrial glands and stroma outside the uterus.",clin:"Dysmenorrhea, dyspareunia, dyschezia, infertility; chocolate cysts; powder-burn lesions.",tx:"NSAIDs, hormonal suppression, surgery."});
D("adenomyosis","p-uterus",R,{n:"Adenomyosis",def:"Endometrial tissue within the myometrium.",clin:"Heavy painful periods, enlarged globular uterus."});
D("endo-hyperplasia","p-uterus",R,{n:"Endometrial hyperplasia",def:"Proliferation of glands from unopposed estrogen.",clin:"Atypical hyperplasia is the precursor of endometrioid carcinoma; PTEN."});
D("endometrial-ca","p-uterus",R,{n:"Endometrial carcinoma",def:"Most common gynecological cancer in developed countries.",mech:"Type I endometrioid (estrogen, PTEN, Lynch); type II serous (older, TP53, aggressive).",clin:"Postmenopausal bleeding."});
D("leiomyoma","p-uterus",R,{n:"Leiomyoma (fibroid)",def:"Benign smooth muscle tumour of the uterus.",clin:"Most common tumour in women; heavy bleeding, pressure, infertility; more common in Black women; estrogen-sensitive.",tx:"Hormonal, myomectomy, embolisation, hysterectomy."});
D("leiomyosarcoma","p-uterus",R,{n:"Uterine leiomyosarcoma",def:"Malignant smooth muscle tumour.",micro:"Atypia, mitoses, tumour necrosis.",clin:"Rapidly enlarging uterus in a postmenopausal woman."});
D("endometrial-polyp","p-uterus",R,{n:"Endometrial polyp",def:"Benign overgrowth of endometrial glands and stroma.",clin:"Intermenstrual or postmenopausal bleeding; tamoxifen."});

/* menstrual and infertility */
D("aub","p-menstrual",R,{n:"Abnormal uterine bleeding",def:"Bleeding abnormal in volume, timing or regularity (PALM-COEIN).",clin:"Exclude pregnancy, coagulopathy, structural lesions and cancer."});
D("asherman","p-menstrual",R,{n:"Asherman syndrome",def:"Intrauterine adhesions after curettage or infection.",clin:"Secondary amenorrhea, infertility."});
D("hypothalamic-amenorrhea","p-menstrual",R,{n:"Functional hypothalamic amenorrhea",def:"Suppressed GnRH from energy deficit, stress or exercise.",clin:"Low FSH/LH/estradiol; bone loss."});
D("poi","p-menstrual",R,{n:"Premature ovarian insufficiency",def:"Loss of ovarian function before 40.",cause:"Autoimmune, Turner mosaicism, fragile X premutation, chemo/radiation.",clin:"Amenorrhea, high FSH."});
D("menopause","p-menstrual",R,{n:"Menopause",def:"Permanent end of menses from follicle depletion.",clin:"Hot flushes, vaginal atrophy, osteoporosis; high FSH."});
D("female-infertility","p-menstrual",R,{n:"Female infertility",def:"Failure to conceive after 12 months.",cause:"Ovulatory (PCOS, hypothalamic), tubal (PID, endometriosis), uterine, age."});

/* ovary and gestational */
D("functional-cyst","p-ovary",R,{n:"Functional ovarian cysts",def:"Follicular and corpus luteum cysts.",clin:"Usually resolve; rupture or torsion."});
D("hgsc","p-ovary",R,{n:"High-grade serous carcinoma",def:"Most common and lethal ovarian cancer, often arising in the fallopian tube (STIC).",cause:"BRCA1/2, TP53.",clin:"Late presentation with ascites, omental cake; CA-125."});
D("serous-borderline","p-ovary",R,{n:"Serous and mucinous ovarian tumours",def:"Benign cystadenomas, borderline tumours and low-grade carcinomas; mucinous may be huge; pseudomyxoma usually from appendix."});
D("endometrioid-ovary","p-ovary",R,{n:"Endometrioid and clear cell ovarian carcinoma",def:"Carcinomas associated with endometriosis (ARID1A)."});
D("teratoma","p-ovary",R,{n:"Mature cystic teratoma (dermoid cyst)",def:"Benign germ cell tumour with tissues from all three germ layers.",clin:"Hair, teeth, sebum; torsion; struma ovarii; anti-NMDA receptor encephalitis."});
D("dysgerminoma","p-ovary",R,{n:"Dysgerminoma",def:"Ovarian counterpart of seminoma.",clin:"Young women; LDH; radiosensitive; Turner/gonadal dysgenesis."});
D("yolk-sac","p-ovary",R,{n:"Yolk sac (endodermal sinus) tumour",def:"Malignant germ cell tumour with Schiller–Duval bodies.",clin:"Children and young adults; ↑ AFP."});
D("granulosa","p-ovary",R,{n:"Granulosa cell tumour",def:"Estrogen-secreting sex cord–stromal tumour.",micro:"Call–Exner bodies; FOXL2.",clin:"Precocious puberty, postmenopausal bleeding, endometrial hyperplasia; inhibin."});
D("sertoli-leydig","p-ovary",R,{n:"Sertoli–Leydig cell tumour",def:"Androgen-secreting ovarian tumour.",clin:"Virilisation, hirsutism; Reinke crystals."});
D("fibroma-ovary","p-ovary",R,{n:"Ovarian fibroma and thecoma",def:"Benign stromal tumours.",clin:"Meigs syndrome: fibroma + ascites + pleural effusion."});
D("krukenberg","p-ovary",R,{n:"Krukenberg tumour",def:"Bilateral ovarian metastases of signet ring adenocarcinoma, usually gastric."});
D("mole","p-ovary",R,{n:"Hydatidiform mole",def:"Abnormal pregnancy with hydropic villi and trophoblast proliferation.",mech:"Complete: 46,XX paternal, no fetus, very high hCG; partial: 69,XXY triploid with fetal parts.",clin:"Bleeding, uterus large for dates, hyperemesis, early preeclampsia, hyperthyroidism; snowstorm ultrasound."});
D("choriocarcinoma","p-ovary",R,{n:"Choriocarcinoma",def:"Malignant trophoblast without villi.",clin:"After mole, abortion or normal pregnancy; hemorrhagic metastases (lung); very high hCG; chemosensitive (methotrexate)."});

/* placenta and pregnancy */
D("ectopic","p-pregnancy",R,{n:"Ectopic pregnancy",def:"Implantation outside the uterine cavity, usually the ampulla.",cause:"PID, prior ectopic, tubal surgery, IVF, IUD.",clin:"Amenorrhea, pain, bleeding; rupture with hemoperitoneum.",tx:"Methotrexate or surgery."});
D("miscarriage","p-pregnancy",R,{n:"Spontaneous abortion",def:"Pregnancy loss before 20 weeks.",cause:"Chromosomal anomalies, APS, uterine anomalies, infection, diabetes."});
D("previa","p-pregnancy",R,{n:"Placenta previa",def:"Placenta covering or near the cervical os.",clin:"Painless third-trimester bleeding; no digital exam; cesarean."});
D("accreta","p-pregnancy",R,{n:"Placenta accreta spectrum",def:"Abnormal adherence or invasion of placenta into myometrium (accreta, increta, percreta).",cause:"Prior cesarean, previa.",clin:"Massive postpartum hemorrhage."});
D("abruption","p-pregnancy",R,{n:"Placental abruption",def:"Premature separation of a normally sited placenta.",cause:"Hypertension, cocaine, smoking, trauma.",clin:"Painful bleeding, rigid uterus, fetal distress, DIC."});
D("preeclampsia","p-pregnancy",R,{n:"Preeclampsia and eclampsia",def:"Hypertension after 20 weeks with proteinuria or organ damage; eclampsia adds seizures.",mech:"Abnormal spiral artery remodelling, sFlt-1.",tx:"Delivery, magnesium sulfate, antihypertensives; aspirin prevention."});
D("chorioamnionitis","p-pregnancy",R,{n:"Chorioamnionitis",def:"Ascending infection of fetal membranes.",clin:"Maternal fever, tachycardia, preterm labour; neonatal sepsis."});
D("ttts","p-pregnancy",R,{n:"Twin–twin transfusion syndrome",def:"Unbalanced vascular anastomoses in monochorionic twins.",clin:"Donor: oligohydramnios, growth restriction; recipient: polyhydramnios, heart failure."});
D("afe","p-pregnancy",R,{n:"Amniotic fluid embolism",def:"Anaphylactoid reaction to amniotic fluid entering maternal circulation.",clin:"Sudden hypoxia, hypotension, DIC during labour."});

/* infections */
D("gonorrhea","p-pelvicinf",R,{n:"Gonorrhea",def:"Infection by Neisseria gonorrhoeae.",clin:"Urethritis, cervicitis, PID, disseminated infection (arthritis, tenosynovitis), ophthalmia neonatorum.",tx:"Ceftriaxone."});
D("chlamydia","p-pelvicinf",R,{n:"Genital chlamydia",def:"C. trachomatis serovars D–K.",clin:"Often silent; cervicitis, urethritis, PID, infertility, reactive arthritis, neonatal conjunctivitis/pneumonia.",tx:"Doxycycline."});
D("pid","p-pelvicinf",R,{n:"Pelvic inflammatory disease",def:"Ascending infection of uterus, tubes and ovaries.",clin:"Pelvic pain, cervical motion tenderness, fever; tubo-ovarian abscess, Fitz-Hugh–Curtis, infertility, ectopic."});
D("syphilis","p-pelvicinf",R,{n:"Syphilis",def:"Treponema pallidum infection.",clin:"Primary chancre; secondary rash (palms/soles), condylomata lata; tertiary gummas, aortitis, neurosyphilis; congenital syphilis.",micro:"Plasma cells, obliterative endarteritis.",tx:"Penicillin G."});
D("genital-hsv","p-pelvicinf",R,{n:"Genital herpes",def:"HSV-2 (or HSV-1) infection.",clin:"Painful grouped vesicles and ulcers, recurrences; neonatal herpes.",tx:"Acyclovir, valacyclovir."});
D("chancroid","p-pelvicinf",R,{n:"Chancroid",def:"Haemophilus ducreyi infection.",clin:"Painful ragged ulcer, suppurative inguinal buboes."});
D("lgv","p-pelvicinf",R,{n:"Lymphogranuloma venereum",def:"C. trachomatis L1–L3.",clin:"Painless ulcer, painful nodes with groove sign, proctocolitis, strictures."});
D("donovanosis","p-pelvicinf",R,{n:"Granuloma inguinale (donovanosis)",def:"Klebsiella granulomatis infection.",clin:"Painless beefy red bleeding ulcers; Donovan bodies."});
D("genital-tb","p-pelvicinf",R,{n:"Genital tuberculosis",def:"TB of tubes and endometrium (or epididymis in men).",clin:"Infertility, amenorrhea, pelvic pain."});

/* testis and prostate */
D("cryptorchidism","p-male",R,{n:"Cryptorchidism",def:"Undescended testis.",clin:"Infertility and germ cell tumour risk.",tx:"Orchiopexy before 1 year."});
D("torsion","p-male",R,{n:"Testicular torsion",def:"Twisting of the spermatic cord.",cause:"Bell-clapper deformity.",clin:"Sudden pain, high horizontal testis, absent cremasteric reflex.",tx:"Emergency surgery."});
D("seminoma","p-male",R,{n:"Seminoma",def:"Most common testicular germ cell tumour.",micro:"Fried-egg cells, lymphocytes; PLAP, OCT4.",clin:"Painless mass in men 15–35; radiosensitive; excellent prognosis."});
D("nsgct","p-male",R,{n:"Non-seminomatous germ cell tumours",def:"Embryonal carcinoma, yolk sac tumour (AFP), choriocarcinoma (hCG), teratoma; often mixed.",clin:"Earlier spread than seminoma; cisplatin-based chemotherapy cures many."});
D("leydig","p-male",R,{n:"Leydig cell tumour",def:"Androgen/estrogen-secreting testicular stromal tumour.",micro:"Reinke crystals.",clin:"Gynecomastia in men, precocious puberty in boys."});
D("testicular-lymphoma","p-male",R,{n:"Testicular lymphoma",def:"Most common testicular cancer in men over 60 (usually DLBCL)."});
D("bph","p-male",R,{n:"Benign prostatic hyperplasia",def:"DHT-driven nodular hyperplasia of the transition zone.",clin:"Hesitancy, weak stream, nocturia, retention, UTIs, hydronephrosis.",tx:"α1-blockers, 5α-reductase inhibitors, TURP."});
D("prostate-ca","p-male",R,{n:"Prostate adenocarcinoma",def:"Most common cancer in men; peripheral zone.",micro:"Small glands without basal cells; Gleason/grade group.",clin:"Often silent; osteoblastic bone metastases; PSA.",tx:"Surveillance, surgery, radiation, androgen deprivation."});
D("penile-scc","p-male",R,{n:"Penile squamous cell carcinoma",def:"Cancer of the penis.",cause:"Uncircumcised, HPV 16/18, phimosis, smoking.",clin:"Bowen disease and erythroplasia of Queyrat are precursors."});

/* penis, scrotum, infertility */
D("hypospadias","p-malegu2",R,{n:"Hypospadias and epispadias",def:"Ventral (hypospadias) or dorsal (epispadias, with bladder exstrophy) urethral opening."});
D("peyronie","p-malegu2",R,{n:"Peyronie disease",def:"Fibrous plaque in the tunica albuginea causing curved painful erections."});
D("priapism","p-malegu2",R,{n:"Priapism",def:"Prolonged erection > 4 hours.",cause:"Sickle cell disease, trazodone, intracavernosal drugs, PDE5 inhibitors.",tx:"Aspiration, phenylephrine; emergency."});
D("hydrocele","p-malegu2",R,{n:"Hydrocele and spermatocele",def:"Fluid around the testis (hydrocele) or sperm-filled epididymal cyst (spermatocele).",clin:"Transilluminate."});
D("varicocele","p-malegu2",R,{n:"Varicocele",def:"Dilated pampiniform plexus, usually left.",clin:"Bag of worms, infertility; right-sided or sudden suggests RCC."});
D("epididymitis","p-malegu2",R,{n:"Epididymitis and orchitis",def:"Inflammation of epididymis or testis.",cause:"Chlamydia/gonorrhea (young), E. coli (older), mumps (orchitis).",clin:"Gradual pain, swelling, Prehn sign."});
D("prostatitis","p-malegu2",R,{n:"Prostatitis",def:"Acute bacterial, chronic bacterial or chronic pelvic pain syndrome.",clin:"Acute: fever, perineal pain, tender boggy prostate; E. coli."});
D("male-infertility","p-malegu2",R,{n:"Male infertility",def:"Abnormal semen parameters causing infertility.",cause:"Varicocele, hypogonadism, obstruction (CBAVD in CF), Y microdeletions, Kartagener, anabolic steroids."});
D("ed","p-malegu2",R,{n:"Erectile dysfunction",def:"Persistent inability to achieve or maintain an erection.",cause:"Vascular disease, diabetes, drugs, hypogonadism, psychogenic.",tx:"PDE5 inhibitors (not with nitrates)."});
D("fournier","p-malegu2",R,{n:"Fournier gangrene",def:"Necrotising fasciitis of the perineum and genitals.",clin:"Diabetics; pain, crepitus, systemic toxicity.",tx:"Emergency debridement, antibiotics."});
}
