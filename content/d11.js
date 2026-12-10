/* Disease atlas: liver, gallbladder and pancreas (pathology) */
{
const D=(id,les,sys,o)=>MP.dz(id,Object.assign({les,sys},o));
const L="Liver, biliary and pancreas";

/* jaundice and liver failure */
D("gilbert","p-jaundice",L,{n:"Gilbert syndrome",def:"Mild reduction of UGT1A1 causing harmless unconjugated hyperbilirubinemia.",clin:"Jaundice with fasting, stress, illness; normal enzymes and blood count.",tx:"None."});
D("crigler-najjar","p-jaundice",L,{n:"Crigler–Najjar syndrome",def:"Absent (type I) or severely reduced (type II) UGT1A1.",clin:"Type I: severe neonatal jaundice and kernicterus; type II: milder, responds to phenobarbital.",tx:"Phototherapy, liver transplant (type I)."});
D("dubin-johnson","p-jaundice",L,{n:"Dubin–Johnson syndrome",def:"MRP2 defect impairing conjugated bilirubin excretion.",gross:"Black liver.",clin:"Benign conjugated hyperbilirubinemia."});
D("rotor","p-jaundice",L,{n:"Rotor syndrome",def:"Benign conjugated hyperbilirubinemia from impaired hepatic storage; liver not pigmented."});
D("neonatal-jaundice","p-jaundice",L,{n:"Neonatal jaundice",def:"Hyperbilirubinemia in the newborn.",cause:"Physiological (immature UGT), breastfeeding/breast milk, hemolysis (ABO/Rh, G6PD), sepsis, biliary atresia.",comp:"Kernicterus.",tx:"Phototherapy, exchange transfusion."});
D("kernicterus","p-jaundice",L,{n:"Kernicterus",def:"Bilirubin encephalopathy from unconjugated bilirubin deposited in the basal ganglia.",clin:"Lethargy, hypotonia then hypertonia, opisthotonus; later choreoathetosis, deafness."});
D("alf","p-jaundice",L,{n:"Acute liver failure",def:"Coagulopathy and encephalopathy within 26 weeks in a previously normal liver.",cause:"Acetaminophen, viral hepatitis (A, B, E), drugs, Wilson, AIH, ischemia, Budd–Chiari, AFLP, Amanita.",micro:"Massive hepatic necrosis.",comp:"Cerebral edema, sepsis, renal failure.",tx:"NAC, ICU, transplant."});
D("acetaminophen","p-jaundice",L,{n:"Acetaminophen (paracetamol) hepatotoxicity",def:"Dose-dependent zone 3 necrosis from NAPQI.",clin:"Early nausea, then ALT in thousands at 24–72 h, liver failure.",tx:"N-acetylcysteine guided by nomogram; transplant."});

/* drug, vascular, pregnancy */
D("dili","p-livertox",L,{n:"Drug-induced liver injury",def:"Liver damage from drugs or herbs, hepatocellular, cholestatic or mixed.",cause:"Isoniazid, amoxicillin-clavulanate, valproate, methotrexate, amiodarone, statins, herbal supplements.",tx:"Stop the drug."});
D("reye","p-livertox",L,{n:"Reye syndrome",def:"Microvesicular steatosis and encephalopathy in children given aspirin during viral infections.",clin:"Vomiting, confusion, coma; hypoglycemia, high ammonia."});
D("budd-chiari","p-livertox",L,{n:"Budd–Chiari syndrome",def:"Obstruction of hepatic venous outflow.",cause:"Polycythemia vera (JAK2), PNH, OCPs, pregnancy, thrombophilia, HCC, webs.",clin:"Painful hepatomegaly, ascites, jaundice; caudate lobe hypertrophy.",tx:"Anticoagulation, angioplasty, TIPS, transplant."});
D("pvt","p-livertox",L,{n:"Portal vein thrombosis",def:"Clot in the portal vein.",cause:"Cirrhosis, pancreatitis, umbilical sepsis, thrombophilia, cancer.",clin:"Presinusoidal portal hypertension with varices; cavernous transformation."});
D("nutmeg","p-livertox",L,{n:"Congestive hepatopathy",def:"Liver congestion from right heart failure.",gross:"Nutmeg liver: dark centrilobular and pale periportal zones.",comp:"Cardiac cirrhosis."});
D("ischemic-hep","p-livertox",L,{n:"Ischemic hepatitis (shock liver)",def:"Zone 3 necrosis after hypotension.",clin:"ALT/AST in the thousands that fall quickly once perfusion is restored."});
D("sos","p-livertox",L,{n:"Sinusoidal obstruction syndrome",def:"Veno-occlusive disease: sinusoidal endothelial injury.",cause:"Stem cell transplant conditioning (busulfan, cyclophosphamide), pyrrolizidine alkaloids (bush tea).",clin:"Weight gain, painful hepatomegaly, jaundice."});
D("icp","p-livertox",L,{n:"Intrahepatic cholestasis of pregnancy",def:"Cholestasis in the third trimester.",clin:"Itching of palms and soles; ↑ bile acids; stillbirth risk; resolves after delivery.",tx:"Ursodiol; early delivery."});
D("hellp","p-livertox",L,{n:"HELLP syndrome",def:"Severe preeclampsia variant: hemolysis, elevated liver enzymes, low platelets.",micro:"Periportal hemorrhage and fibrin.",comp:"Hepatic hematoma/rupture, DIC.",tx:"Deliver."});
D("aflp","p-livertox",L,{n:"Acute fatty liver of pregnancy",def:"Microvesicular steatosis in the third trimester causing liver failure.",cause:"Fetal LCHAD deficiency.",clin:"Nausea, jaundice, hypoglycemia, coagulopathy, encephalopathy.",tx:"Deliver."});
D("aih","p-livertox",L,{n:"Autoimmune hepatitis",def:"Chronic immune-mediated hepatitis.",micro:"Interface hepatitis with plasma cells, rosettes.",clin:"Young women; ↑ IgG; ANA/anti-smooth muscle (type 1), anti-LKM1 (type 2).",tx:"Steroids, azathioprine."});

/* viral hepatitis */
D("hav","p-hepatitis",L,{n:"Hepatitis A",def:"Picornavirus spread fecal-orally.",clin:"Acute, self-limited; never chronic; outbreaks, travel.",dx:"Anti-HAV IgM.",tx:"Supportive; vaccine."});
D("hbv","p-hepatitis",L,{n:"Hepatitis B",def:"Partially double-stranded DNA hepadnavirus spread by blood, sex and birth.",micro:"Ground-glass hepatocytes (HBsAg).",clin:"Acute; chronic in ~90% of neonates and ~5% of adults; cirrhosis, HCC; PAN, membranous GN.",dx:"HBsAg, anti-HBc IgM (window period), HBeAg, HBV DNA.",tx:"Tenofovir, entecavir; vaccine."});
D("hcv","p-hepatitis",L,{n:"Hepatitis C",def:"RNA flavivirus spread by blood (IV drug use).",micro:"Lymphoid aggregates, macrovesicular steatosis.",clin:"Chronic in most; cirrhosis, HCC; cryoglobulinemia, MPGN, porphyria cutanea tarda, lichen planus.",tx:"Direct-acting antivirals cure > 95%."});
D("hdv","p-hepatitis",L,{n:"Hepatitis D",def:"Defective RNA virus needing HBsAg.",clin:"Coinfection or superinfection with HBV; superinfection worsens disease."});
D("hev","p-hepatitis",L,{n:"Hepatitis E",def:"Fecal-oral RNA virus.",clin:"Waterborne outbreaks; high mortality in pregnancy; chronic in transplant patients."});

/* cirrhosis and fatty liver */
D("nafld","p-cirrhosis",L,{n:"Metabolic dysfunction-associated steatotic liver disease",def:"Fatty liver associated with obesity, diabetes and dyslipidemia (formerly NAFLD/NASH).",micro:"Macrovesicular steatosis; steatohepatitis with ballooning and Mallory–Denk bodies.",comp:"Fibrosis, cirrhosis, HCC.",tx:"Weight loss, diabetes control, resmetirom."});
D("ald","p-cirrhosis",L,{n:"Alcohol-related liver disease",def:"Fatty liver, alcoholic hepatitis and cirrhosis from alcohol.",micro:"Steatosis, ballooned hepatocytes, Mallory–Denk bodies, neutrophils, perivenular fibrosis.",clin:"AST:ALT > 2; alcoholic hepatitis: fever, jaundice, tender liver.",tx:"Abstinence; steroids in severe hepatitis."});
D("cirrhosis","p-cirrhosis",L,{n:"Cirrhosis",def:"Diffuse fibrosis with regenerative nodules replacing normal liver architecture.",mech:"Activated stellate cells deposit collagen.",clin:"Portal hypertension, ascites, varices, encephalopathy, coagulopathy, gynecomastia, spider angiomas, HCC.",tx:"Treat cause; manage complications; transplant."});
D("sbp","p-cirrhosis",L,{n:"Spontaneous bacterial peritonitis",def:"Infection of ascitic fluid without a surgical source.",dx:"Ascitic neutrophils ≥ 250/µL.",tx:"Cefotaxime/ceftriaxone, albumin; prophylaxis."});
D("hepatic-enceph","p-cirrhosis",L,{n:"Hepatic encephalopathy",def:"Reversible brain dysfunction from liver failure and portosystemic shunting (ammonia).",clin:"Confusion, asterixis; triggers: bleeding, infection, constipation, sedatives.",tx:"Lactulose, rifaximin."});
D("hrs","p-cirrhosis",L,{n:"Hepatorenal syndrome",def:"Functional kidney failure in advanced liver disease from splanchnic vasodilation and renal vasoconstriction.",tx:"Albumin + terlipressin; transplant."});

/* metabolic and cholestatic */
D("hemochromatosis","p-liverx",L,{n:"Hereditary hemochromatosis",def:"Iron overload from HFE (C282Y) mutation and low hepcidin.",clin:"Cirrhosis, diabetes, bronze skin, cardiomyopathy, arthropathy (2nd/3rd MCP), hypogonadism; HCC.",dx:"Transferrin saturation, ferritin, HFE genotype.",tx:"Phlebotomy."});
D("wilson","p-liverx",L,{n:"Wilson disease",def:"ATP7B defect causing copper accumulation.",clin:"Liver disease, Kayser–Fleischer rings, basal ganglia signs, psychiatric symptoms, hemolysis; low ceruloplasmin.",tx:"Penicillamine, trientine, zinc."});
D("a1at-liver","p-liverx",L,{n:"α1-antitrypsin deficiency (liver)",def:"Misfolded PiZZ protein trapped in hepatocytes.",micro:"PAS-positive, diastase-resistant globules.",clin:"Neonatal hepatitis, cirrhosis, HCC; emphysema in lungs."});
D("pbc","p-liverx",L,{n:"Primary biliary cholangitis",def:"Autoimmune destruction of small intrahepatic bile ducts.",micro:"Florid duct lesion with granulomas.",clin:"Middle-aged women; itching, fatigue, ↑ ALP; anti-mitochondrial antibody; Sjögren, thyroid disease.",tx:"Ursodiol, obeticholic acid."});
D("psc","p-liverx",L,{n:"Primary sclerosing cholangitis",def:"Inflammation and fibrosis of intra- and extrahepatic bile ducts.",micro:"Onion-skin periductal fibrosis; beaded ducts on MRCP.",clin:"Men with ulcerative colitis; p-ANCA; cholangiocarcinoma risk.",tx:"Transplant."});

/* infections */
D("pyogenic-abscess","p-liverinf",L,{n:"Pyogenic liver abscess",def:"Bacterial abscess of the liver.",cause:"Biliary disease, portal spread (appendicitis, diverticulitis), bacteremia; E. coli, Klebsiella, anaerobes, S. anginosus.",tx:"Drainage plus antibiotics."});
D("amebic-abscess","p-liverinf",L,{n:"Amebic liver abscess",def:"Liver abscess from Entamoeba histolytica.",clin:"Young men; single right-lobe abscess; anchovy-paste contents.",dx:"Serology.",tx:"Metronidazole then paromomycin."});
D("hydatid","p-liverinf",L,{n:"Hydatid (echinococcal) cyst",def:"Larval cyst of Echinococcus granulosus.",clin:"Slow-growing cyst with daughter cysts and calcified wall; rupture → anaphylaxis.",tx:"Albendazole; surgery or PAIR."});
D("schisto-liver","p-liverinf",L,{n:"Hepatic schistosomiasis",def:"Egg granulomas of S. mansoni/japonicum in portal tracts.",micro:"Pipestem (Symmers) fibrosis.",clin:"Presinusoidal portal hypertension, varices, splenomegaly.",tx:"Praziquantel."});
D("liver-fluke","p-liverinf",L,{n:"Liver flukes",def:"Clonorchis, Opisthorchis, Fasciola living in bile ducts.",clin:"Cholangitis, stones; cholangiocarcinoma (Clonorchis/Opisthorchis).",tx:"Praziquantel; triclabendazole for Fasciola."});
D("leptospirosis","p-liverinf",L,{n:"Leptospirosis",def:"Spirochete infection from rat urine.",clin:"Fever, myalgia, conjunctival suffusion; Weil disease: jaundice, renal failure, bleeding.",tx:"Doxycycline, penicillin."});

/* tumours */
D("hemangioma-liver","p-livertumor",L,{n:"Hepatic cavernous hemangioma",def:"Most common benign liver tumour; blood-filled vascular spaces.",clin:"Usually incidental; peripheral nodular enhancement; avoid biopsy."});
D("fnh","p-livertumor",L,{n:"Focal nodular hyperplasia",def:"Hyperplastic nodule around an anomalous artery.",gross:"Central stellate scar.",clin:"Young women; benign, no treatment."});
D("hca","p-livertumor",L,{n:"Hepatocellular adenoma",def:"Benign hepatocyte tumour.",cause:"OCPs, anabolic steroids, glycogen storage disease, obesity.",comp:"Rupture and bleeding; malignant change (β-catenin type).",tx:"Stop hormones; resect if > 5 cm."});
D("hcc","p-livertumor",L,{n:"Hepatocellular carcinoma",def:"Malignant tumour of hepatocytes.",cause:"Cirrhosis, HBV, HCV, alcohol, MASLD, hemochromatosis, aflatoxin.",clin:"Decompensation, mass, ↑ AFP, portal vein invasion, paraneoplastic syndromes.",dx:"Arterial enhancement + washout on CT/MRI.",tx:"Resection, ablation, transplant, TACE, immunotherapy."});
D("fibrolamellar","p-livertumor",L,{n:"Fibrolamellar carcinoma",def:"HCC variant in young people without cirrhosis; lamellar fibrosis; DNAJB1-PRKACA."});
D("hepatoblastoma","p-livertumor",L,{n:"Hepatoblastoma",def:"Embryonal liver cancer of young children.",cause:"Beckwith–Wiedemann, FAP, prematurity.",clin:"Abdominal mass, ↑ AFP."});
D("angiosarcoma-liver","p-livertumor",L,{n:"Hepatic angiosarcoma",def:"Malignant vascular tumour of the liver.",cause:"Vinyl chloride, arsenic, Thorotrast."});
D("icc","p-livertumor",L,{n:"Cholangiocarcinoma",def:"Adenocarcinoma of bile ducts (intrahepatic, perihilar/Klatskin, distal).",cause:"PSC, liver flukes, choledochal cysts, hepatolithiasis, HBV/HCV.",clin:"Painless jaundice, weight loss; ↑ CA 19-9."});
D("liver-mets","p-livertumor",L,{n:"Liver metastases",def:"Secondary tumours; most common liver malignancy.",cause:"Colon, pancreas, breast, lung, stomach, melanoma, NETs."});

/* biliary */
D("cholelithiasis","p-biliary",L,{n:"Gallstones",def:"Cholesterol (most), black pigment (hemolysis, cirrhosis) or brown pigment (infection) stones.",cause:"Female, fertile, forty, fat; pregnancy, OCPs, rapid weight loss, ileal disease, Native Americans.",clin:"Biliary colic after fatty meals; often silent."});
D("acute-chole","p-biliary",L,{n:"Acute cholecystitis",def:"Acute gallbladder inflammation, usually from a stone in the cystic duct.",clin:"RUQ pain > 6 h, fever, Murphy sign; acalculous in ICU patients.",dx:"Ultrasound.",tx:"Antibiotics, cholecystectomy."});
D("chronic-chole","p-biliary",L,{n:"Chronic cholecystitis",def:"Chronic gallbladder inflammation from stones.",micro:"Rokitansky–Aschoff sinuses; porcelain gallbladder (calcified)."});
D("choledocho","p-biliary",L,{n:"Choledocholithiasis and cholangitis",def:"Stones in the common bile duct; infection of obstructed bile.",clin:"Charcot triad (fever, jaundice, RUQ pain); Reynolds pentad adds shock and confusion.",tx:"Antibiotics, ERCP."});
D("gallstone-ileus","p-biliary",L,{n:"Gallstone ileus",def:"Gallstone passes through a cholecystoenteric fistula and blocks the terminal ileum.",clin:"Elderly; pneumobilia, small bowel obstruction (Rigler triad)."});
D("gb-ca","p-biliary",L,{n:"Gallbladder carcinoma",def:"Adenocarcinoma of the gallbladder.",cause:"Gallstones, porcelain gallbladder, chronic infection (Salmonella), anomalous pancreaticobiliary junction.",clin:"Late presentation; poor prognosis."});
D("biliary-atresia","p-biliary",L,{n:"Biliary atresia",def:"Progressive fibro-obliteration of extrahepatic bile ducts in infancy.",clin:"Jaundice beyond 2 weeks, pale stools, dark urine.",tx:"Kasai portoenterostomy before 60 days; transplant."});
D("choledochal","p-biliary",L,{n:"Choledochal cyst",def:"Congenital cystic dilation of the bile ducts.",clin:"Pain, jaundice, mass; cholangiocarcinoma risk.",tx:"Excision."});

/* pancreas */
D("acute-panc","p-pancreas",L,{n:"Acute pancreatitis",def:"Acute inflammation from premature activation of pancreatic enzymes.",cause:"Gallstones, alcohol, hypertriglyceridemia, hypercalcemia, ERCP, drugs, trauma, mumps, scorpion venom.",clin:"Epigastric pain to the back, vomiting; lipase ≥ 3× normal; Grey Turner and Cullen signs.",comp:"Necrosis, pseudocyst, ARDS, DIC, hypocalcemia.",tx:"Fluids, analgesia, early feeding."});
D("chronic-panc","p-pancreas",L,{n:"Chronic pancreatitis",def:"Irreversible fibrosis and loss of exocrine and endocrine tissue.",cause:"Alcohol, smoking, CF, hereditary (PRSS1), autoimmune (IgG4).",clin:"Chronic pain, steatorrhea, diabetes; calcifications.",tx:"Enzymes, analgesia, alcohol cessation."});
D("aip","p-pancreas",L,{n:"Autoimmune pancreatitis",def:"IgG4-related (type 1) or duct-centric (type 2) pancreatitis.",clin:"Sausage-shaped pancreas, painless jaundice mimicking cancer; steroid responsive."});
D("panc-adeno","p-pancreas",L,{n:"Pancreatic ductal adenocarcinoma",def:"Malignant ductal tumour, mostly in the head.",mech:"KRAS, CDKN2A, TP53, SMAD4; PanIN precursors.",cause:"Smoking, chronic pancreatitis, diabetes, obesity, BRCA2, Peutz–Jeghers.",clin:"Painless jaundice, Courvoisier sign, weight loss, migratory thrombophlebitis (Trousseau); ↑ CA 19-9.",tx:"Whipple resection if possible; chemotherapy."});
D("panc-divisum","p-pancneo",L,{n:"Pancreas divisum",def:"Failed fusion of dorsal and ventral ducts.",clin:"Usually silent; recurrent pancreatitis."});
D("annular-panc","p-pancneo",L,{n:"Annular pancreas",def:"Ring of pancreatic tissue around the duodenum.",clin:"Duodenal obstruction; Down syndrome."});
D("pseudocyst","p-pancneo",L,{n:"Pancreatic pseudocyst",def:"Fluid collection without epithelial lining after pancreatitis.",clin:"Pain, early satiety; infection, rupture, bleeding.",tx:"Endoscopic drainage if large or symptomatic."});
D("ipmn","p-pancneo",L,{n:"Intraductal papillary mucinous neoplasm",def:"Mucin-producing papillary tumour within pancreatic ducts.",clin:"Older men; main-duct type high cancer risk; mucin from papilla.",tx:"Resection or surveillance."});
D("mcn","p-pancneo",L,{n:"Mucinous cystic neoplasm",def:"Mucinous cyst with ovarian-type stroma, no duct communication.",clin:"Women; body/tail; premalignant; resect."});
D("serous-cyst","p-pancneo",L,{n:"Serous cystadenoma",def:"Benign microcystic tumour of glycogen-rich cells with central scar.",clin:"Older women; VHL."});
D("spn","p-pancneo",L,{n:"Solid pseudopapillary neoplasm",def:"Low-grade malignant tumour with β-catenin mutation.",clin:"Young women; pancreatic tail; cured by resection in most."});
D("insulinoma","p-pancneo",L,{n:"Insulinoma",def:"Insulin-secreting β-cell tumour.",clin:"Whipple triad; high insulin and C-peptide; usually benign; MEN1.",tx:"Resection."});
D("glucagonoma","p-pancneo",L,{n:"Glucagonoma",def:"Glucagon-secreting α-cell tumour.",clin:"Necrolytic migratory erythema, diabetes, weight loss, DVT, glossitis."});
D("vipoma","p-pancneo",L,{n:"VIPoma",def:"VIP-secreting tumour.",clin:"WDHA: watery diarrhea, hypokalemia, achlorhydria."});
D("somatostatinoma","p-pancneo",L,{n:"Somatostatinoma",def:"Somatostatin-secreting δ-cell tumour.",clin:"Diabetes, gallstones, steatorrhea, achlorhydria."});
}
