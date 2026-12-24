/* Animated lesson: Vulva, vagina and cervix (MedPath Pathology). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
const CARD=(x,y,w,h,bg,fg,title,lines,fs=15)=>`${BOX(x,y,w,h,bg)}${T(x+w/2,y+34,title,'t-l','style="font-size:18px;fill:'+fg+'"')}${lines.map((l,i)=>T(x+w/2,y+62+i*24,l,'t-s','style="font-size:'+fs+'px"')).join('')}`;
const BAR=(x,y,w,t,s,bg='#13284d')=>`<rect x="${x}" y="${y}" width="${w}" height="${s?60:46}" rx="18" fill="${bg}"/>${T(x+w/2,y+(s?27:30),t,'t-l f-white','style="font-size:17px"')}${s?T(x+w/2,y+49,s,'t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"'):''}`;
function CHECK(n,items){return {title:'Checkpoint '+n,steps:items.map(it=>it[2]),html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint '+n+': pause and answer','t-h2','data-s="0"')}
${items.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`,fx:{0:'right',1:'right',2:'right'}}}
function TABLE(title,cols,rows,foot){const h=Math.min(46,Math.floor(300/rows.length));return `<svg viewBox="0 0 800 450">
${T(400,46,title,'t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(130,84,cols[0],'t-l f-white','style="font-size:15px"')}${T(390,84,cols[1],'t-l f-white','style="font-size:15px"')}${T(640,84,cols[2],'t-l f-white','style="font-size:15px"')}</g>
${rows.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up"><rect x="20" y="${102+i*h}" width="760" height="${h-5}" rx="10" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(130,102+i*h+h/2+1,a,'t-l f-coral','style="font-size:15px"')}${T(390,102+i*h+h/2+1,b,'t-s','style="font-size:14px"')}${T(640,102+i*h+h/2+1,c,'t-s','style="font-size:14px"')}</g>`).join('')}
${foot?`<g data-s="${rows[rows.length-1][3]}" class="pop tb">${BAR(60,396,680,foot)}</g>`:''}
</svg>`}
const PAL=[['#fde8eb','#b3243a'],['#fff4d6','#7a5400'],['#e3ecf9','#1f4a8a']];
function S(title,head,cards,bar,steps){SC.push({title,steps,html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,head,'t-h2','data-s="0"')}
${cards.map((c,i)=>`<g data-s="${i}" class="up">${CARD(20+i*255,84,250,230,PAL[i][0],PAL[i][1],c[0],c[1],13)}</g>`).join('')}
<g data-s="2" class="pop tb">${BAR(110,350,580,bar)}</g>
</svg>`})}

S('Lichen sclerosus','Lichen sclerosus: thin, white, itchy skin',
 [['Who and where',['postmenopausal women','vulva and perianal skin','figure of eight pattern','spares the vagina']],
  ['What patient feels',['intense itching','burning and tearing','pain with intercourse','scratching worsens it']],
  ['Under microscope',['thin epidermis','loss of rete ridges','pale swollen dermis','band of lymphocytes']]],
 'White atrophic plaque: biopsy, steroids, watch for cancer',
 ["Lichen sclerosus is a chronic inflammatory skin disorder, most often in postmenopausal women, although children can also be affected. It favors vulvar and perianal skin in a figure of eight pattern, while the vagina itself is spared. That distribution helps separate it from vaginal inflammatory diseases during examination.",
  "Patients usually report intense itching, burning, tearing, and pain with intercourse. The skin looks porcelain white, thin, and wrinkled, sometimes with small hemorrhages from scratching. Over time, scarring can fuse the labia and narrow the vaginal opening, so early treatment protects both comfort and normal anatomy.",
  "Microscopy shows a thinned epidermis with flattened rete ridges, pale swollen collagen in the upper dermis, and a band of lymphocytes below. Potent topical steroids calm inflammation and itching. Because a small minority develop squamous cell carcinoma in affected skin, any persistent ulcer, lump, or thickened area needs biopsy."]);

S('Vulvar HSIL','Vulvar H S I L: the H P V driven precursor',
 [['Cause',['high risk H P V','often type sixteen','sexually transmitted','smoking adds risk']],
  ['Appearance',['raised or flat plaques','white, red or pigmented','multifocal lesions','itching or no symptoms']],
  ['Microscopy',['full thickness atypia','disordered maturation','many mitoses','basement membrane intact']]],
 'V I N means high grade lesion, not yet invasion',
 ["Vulvar high grade squamous intraepithelial lesion, shortened to H S I L and formerly called V I N, is the precursor driven mainly by high risk human papillomavirus, especially type sixteen. It tends to occur in younger women than the non viral pathway and is often multifocal, reflecting a wider field of infection.",
  "Lesions may be raised or flat, white, red, or pigmented, and may itch, burn, or cause no symptoms at all. Because benign warts, eczema, and lichen sclerosus can look similar, a persistent or atypical vulvar plaque should be biopsied rather than treated blindly for months with antifungal or steroid creams.",
  "Under the microscope, atypical squamous cells occupy much or all of the epithelial thickness, maturation is disordered, and mitoses appear high in the epithelium. The basement membrane remains intact, so this is not yet invasive cancer. Treatment removes or destroys the lesion, and close follow up matters because recurrence is common."]);

S('Vulvar squamous carcinoma','Vulvar cancer: two roads to squamous carcinoma',
 [['H P V related road',['younger patients','from vulvar H S I L','basaloid or warty type','p sixteen positive']],
  ['Differentiated road',['older patients','from lichen sclerosus','differentiated V I N','p fifty three mutated']],
  ['Clinical picture',['itch, lump or ulcer','bleeding or pain','groin nodes spread','biopsy confirms it']]],
 'Same cancer name, different precursor and age group',
 ["Most vulvar cancers are squamous cell carcinomas, but they arrive by two different roads. The H P V related road begins with vulvar H S I L in relatively younger patients and produces basaloid or warty tumors. These cancers usually stain strongly for p sixteen, a surrogate marker of transforming viral infection.",
  "The differentiated road occurs in older women, often on a background of lichen sclerosus. Its precursor, differentiated V I N, looks deceptively subtle, with atypia mainly in the basal layer and abnormal keratin maturation above. Mutations in the p fifty three gene are common, and progression to invasion can be rapid.",
  "Either road can present with itching, a lump, a nonhealing ulcer, bleeding, or pain, so persistent vulvar lesions deserve biopsy. Tumors spread first to inguinal groin lymph nodes, making nodal status central to staging and prognosis. Surgery is the main treatment, with radiation or chemotherapy added for advanced disease."]);

S('Extramammary Paget disease','Extramammary Paget: eczema that is not eczema',
 [['Presentation',['older women mainly','red, scaly vulvar plaque','itching and burning','slowly enlarges']],
  ['The malignant cells',['large pale Paget cells','within the epidermis','glandular differentiation','mucin in cytoplasm']],
  ['Why it matters',['often only in situ','can invade dermis','recurs after excision','check other cancers']]],
 'Unilateral red plaque unresponsive to cream: biopsy it',
 ["Extramammary Paget disease of the vulva mainly affects older women and presents as a red, scaly, sometimes weeping plaque that itches or burns and slowly enlarges. It is frequently mistaken for eczema or fungal infection. The clue is persistence: a unilateral plaque that does not respond to topical treatment needs a biopsy.",
  "Microscopy reveals large pale Paget cells scattered singly and in clusters within the epidermis. These are malignant glandular cells, often containing mucin, sitting among normal squamous cells. Their pale cytoplasm and prominent nuclei make them stand out, and immunostains help separate them from melanoma or squamous carcinoma in situ.",
  "Most vulvar Paget disease remains confined to the epidermis, but some cases invade the dermis or arise from an underlying adenocarcinoma, which worsens prognosis. Lesions often extend beyond the visible edge, so recurrence after excision is common. Clinicians also consider associated internal malignancies, especially in perianal disease."]);

S('Bartholin cyst and abscess','Bartholin cyst: a blocked gland at the introitus',
 [['The gland',['posterolateral introitus','lubricates the vagina','duct opens near hymen','normally not palpable']],
  ['Cyst formation',['duct becomes blocked','secretions accumulate','painless soft swelling','unilateral, round']],
  ['When infected',['abscess forms','painful, red, tender','pain sitting, walking','needs drainage']]],
 'Painful posterolateral swelling: think Bartholin abscess',
 ["The Bartholin glands sit deep at the posterolateral sides of the vaginal opening and provide lubrication. Their ducts open near the hymen, and a normal gland is not palpable. When a duct becomes blocked by inflammation or debris, secretions accumulate behind the obstruction and a cyst gradually forms.",
  "A Bartholin cyst is a round, soft, usually painless unilateral swelling at the lower side of the introitus. Small cysts may need no treatment. In a woman over forty, a new persistent Bartholin mass should be evaluated more carefully, because a rare Bartholin gland carcinoma can mimic a benign cyst.",
  "If bacteria infect the cyst, a Bartholin abscess develops: a hot, red, exquisitely tender swelling that makes sitting and walking painful. Antibiotics alone often fail because pus is trapped under pressure. Treatment is drainage, commonly with a small catheter left temporarily to create a lasting opening and prevent recurrence."]);

SC.push(CHECK(1,[
 ['White atrophic vulvar plaque?','Lichen sclerosus',"Checkpoint one. Pause and answer. First: an older woman has porcelain white, thin, intensely itchy vulvar and perianal skin, sparing the vagina. What is the diagnosis? The answer: lichen sclerosus, a chronic inflammatory disorder treated with potent topical steroids and monitored carefully for squamous carcinoma over time."],
 ['Precursor in lichen sclerosus?','Differentiated V I N',"Second: which precursor arises in lichen sclerosus in older women, looks subtle under the microscope, and often carries a p fifty three mutation? The answer: differentiated V I N, the non viral precursor to vulvar squamous cell carcinoma, distinct from H P V related high grade lesions."],
 ['Painful posterolateral swelling?','Bartholin abscess',"Third: a woman has a hot, red, very tender swelling at the posterolateral vaginal opening and cannot sit comfortably. What has happened? The answer: a Bartholin cyst has become infected, forming an abscess that usually needs drainage rather than antibiotics alone to relieve the trapped pus."]]));

S('Vaginal clear cell carcinoma','Vaginal clear cell cancer and D E S exposure',
 [['The exposure',['D E S in pregnancy','given decades ago','daughters exposed','risk in young women']],
  ['The tumor',['clear cell adenocarcinoma','upper vagina, cervix','clear cytoplasm, hobnails','glycogen rich cells']],
  ['Vagina in context',['primary cancer rare','squamous type commonest','metastasis more common','melanoma also occurs']]],
 'Young woman, clear cells: ask about D E S exposure',
 ["Diethylstilbestrol, shortened to D E S, was once given in pregnancy in the mistaken belief that it prevented miscarriage. Daughters exposed before birth carry an increased risk of vaginal clear cell adenocarcinoma, typically presenting in adolescence or young adulthood. It is a classic example of a prenatal exposure causing cancer years later.",
  "The tumor usually arises in the upper vagina or cervix and may cause abnormal bleeding or discharge. Its cells have abundant clear cytoplasm because glycogen washes out during processing, and hobnail nuclei bulge into gland lumens. D E S exposure also causes vaginal adenosis, where glandular epithelium replaces normal squamous lining.",
  "Primary vaginal cancer overall is uncommon. Squamous cell carcinoma is the most frequent primary type and is linked to high risk H P V, while melanoma and embryonal rhabdomyosarcoma in young children are rarer possibilities. In practice, cancer found in the vagina is more often spread from cervix, uterus, or elsewhere."]);

S('Cervix and transformation zone','The transformation zone: where cervical cancer starts',
 [['Two epithelia meet',['ectocervix squamous','endocervix glandular','squamocolumnar junction','moves with age']],
  ['Metaplasia happens',['columnar cells replaced','by squamous epithelium','transformation zone','actively dividing cells']],
  ['Why virus strikes here',['immature metaplastic cells','vulnerable to H P V','most precursors here','sampled by Pap test']]],
 'Most cervical precursors arise in the transformation zone',
 ["The cervix has two linings. The outer ectocervix is covered by sturdy stratified squamous epithelium, like the vagina, while the inner endocervical canal is lined by mucus producing columnar glandular cells. Where these two meet is the squamocolumnar junction, and its position shifts with age, hormones, and childbirth.",
  "Columnar epithelium exposed to the acidic vagina is gradually replaced by squamous epithelium through metaplasia. This region of replacement is the transformation zone. During adolescence and pregnancy it is especially active, and its immature, dividing metaplastic cells are particularly vulnerable to persistent infection by high risk human papillomavirus.",
  "That vulnerability explains why most cervical precancers and cancers arise in the transformation zone. It also explains screening: a Pap test or H P V sample must collect cells from this zone to be adequate. When the junction retreats into the canal after menopause, sampling and colposcopy become more difficult."]);

S('HPV mechanism and koilocytes','H P V sixteen and eighteen: E six and E seven',
 [['The culprits',['type sixteen commonest','type eighteen second','sexually transmitted','most infections clear']],
  ['Viral oncoproteins',['E six disables p fifty three','E seven disables R b','cell cycle unchecked','D N A damage tolerated']],
  ['Koilocytes',['perinuclear halo','wrinkled enlarged nucleus','raisin like chromatin','sign of H P V effect']]],
 'E six hits p fifty three, E seven hits R b',
 ["Human papillomavirus types sixteen and eighteen cause most cervical cancers, with type sixteen the single most important. Infection is sexually transmitted and very common, yet most infections are cleared by the immune system within a year or two. Cancer follows persistent infection, not a brief encounter with the virus.",
  "High risk viral proteins drive transformation. E six promotes destruction of p fifty three, removing the guardian that pauses the cell cycle or triggers death after D N A damage. E seven disables the retinoblastoma protein, R b, releasing the brake on entry into D N A synthesis. Together they force growth with accumulating mutations.",
  "Infected squamous cells may become koilocytes: cells with a clear halo around an enlarged, wrinkled, raisin like nucleus. Koilocytes signal H P V effect in a Pap smear or biopsy, typically in low grade lesions. They are a cytologic footprint of viral replication, while high grade lesions show more severe atypia."]);

S('CIN grading','C I N grading: how much epithelium is atypical',
 [['C I N one',['lower third atypical','koilocytes common','often regresses','low grade lesion']],
  ['C I N two and three',['two thirds, then full','high grade lesion','less likely to regress','treatment usually']],
  ['The key boundary',['basement membrane','intact means in situ','breached means invasion','depth guides staging']]],
 'Grade rises as atypia climbs the epithelial thickness',
 ["Cervical intraepithelial neoplasia, or C I N, grades precancer by how much of the epithelial thickness is occupied by atypical, poorly maturing cells. In C I N one, atypia is confined to the lower third and koilocytes are common. This low grade lesion often reflects productive viral infection and frequently regresses spontaneously.",
  "In C I N two, atypia extends into the middle third, and in C I N three it occupies the full thickness, formerly called carcinoma in situ. These high grade lesions are less likely to regress and more likely to progress, so they are usually treated by excision or ablation after colposcopic assessment.",
  "Throughout C I N, the basement membrane stays intact, so abnormal cells cannot yet spread to lymph nodes. Once tumor cells breach that membrane into the stroma, the diagnosis becomes invasive carcinoma. The depth and width of invasion then help determine stage, treatment choice, and whether fertility sparing surgery is possible."]);

S('Pap and HPV screening','Screening: Pap cytology and H P V testing',
 [['Pap test',['cells scraped, examined','looks for atypia','koilocytes, dysplasia','repeated at intervals']],
  ['H P V test',['detects viral D N A','types sixteen, eighteen','more sensitive','guides triage']],
  ['After abnormal result',['colposcopy magnifies','acetic acid whitens','biopsy worst areas','treat high grade']]],
 'Screening finds precancer years before invasion',
 ["The Pap test collects exfoliated and scraped cells from the cervix, especially the transformation zone, and examines them for atypia, koilocytes, and dysplastic cells. It does not diagnose cancer by itself; it is a screening sieve. Regular Pap screening dramatically reduced cervical cancer deaths by catching precancer while it is curable.",
  "H P V testing detects D N A from high risk viral types and is more sensitive than cytology for high grade disease, so many programs now use it as the primary screen, alone or combined with Pap testing. Knowing whether type sixteen or eighteen is present helps decide who needs immediate colposcopy.",
  "An abnormal screening result leads to colposcopy, where the cervix is magnified and acetic acid is applied; abnormal areas turn white and show abnormal vessels. Biopsies of the worst looking areas confirm the grade. Vaccination against H P V prevents infection in the first place, complementing rather than replacing screening."]);

SC.push(CHECK(2,[
 ['Clear cell cancer exposure?','D E S before birth',"Checkpoint two. Pause and answer. First: a young woman develops clear cell adenocarcinoma of the upper vagina. What prenatal exposure should you ask about? The answer: diethylstilbestrol, or D E S, given to her mother during pregnancy, a classic transplacental carcinogen in exposed daughters years later."],
 ['E six and E seven targets?','p fifty three and R b',"Second: high risk H P V proteins E six and E seven disable which two tumor suppressors? The answer: E six promotes destruction of p fifty three, and E seven disables the retinoblastoma protein, together removing cell cycle brakes and allowing damaged cells to keep dividing."],
 ['Full thickness atypia, intact base?','C I N three, in situ',"Third: a cervical biopsy shows atypical cells through the full epithelial thickness, but the basement membrane is intact. What is this? The answer: C I N three, a high grade intraepithelial lesion, not yet invasive carcinoma because tumor cells have not breached into the stroma."]]));

S('Cervical squamous carcinoma','Cervical squamous carcinoma: bleeding after intercourse',
 [['Presentation',['postcoital bleeding','abnormal discharge','pelvic pain late','found by screening']],
  ['Pathology',['from C I N precursor','keratin pearls possible','H P V sixteen driven','p sixteen positive']],
  ['Spread pattern',['local invasion first','parametria, bladder','pelvic lymph nodes','ureters can block']]],
 'Postcoital bleeding demands a look at the cervix',
 ["Invasive cervical squamous cell carcinoma often presents with bleeding after intercourse, bleeding between periods, or an abnormal discharge. Early disease may cause no symptoms and be found through screening or examination. Any visible cervical lesion should be biopsied directly, even if a recent Pap test was reported as normal.",
  "The tumor grows from a C I N precursor in the transformation zone and is driven in most cases by high risk H P V, especially type sixteen, with strong p sixteen staining. Well differentiated tumors form keratin pearls and intercellular bridges, while poorly differentiated tumors show sheets of atypical cells with little keratin.",
  "Cervical cancer spreads first by local invasion into the parametria beside the cervix, then to vagina, bladder, or rectum, and through lymphatics to pelvic nodes. Lateral spread can strangle the ureters and cause kidney failure, a classic cause of death in untreated disease. Stage, more than grade, drives prognosis."]);

S('Cervical adenocarcinoma','Cervical adenocarcinoma: the glandular counterpart',
 [['Origin',['endocervical glands','adenocarcinoma in situ','H P V eighteen linked','higher in canal']],
  ['Why it hides',['less visible lesion','Pap less sensitive','barrel shaped cervix','bleeding still occurs']],
  ['Squamous comparison',['squamous commonest','adenocarcinoma rising','both H P V driven','staging similar']]],
 'Glandular precursor hides higher in the canal',
 ["Cervical adenocarcinoma arises from the mucus producing glandular epithelium of the endocervical canal, through a precursor called adenocarcinoma in situ. It is strongly linked to high risk H P V, with type eighteen relatively more prominent than in squamous carcinoma. Its share of cervical cancers has risen as screening prevents squamous tumors.",
  "Because the lesion sits higher in the canal, it may be less visible on examination and less reliably sampled by a Pap test, so diagnosis can be delayed. An infiltrating tumor can expand the cervix into a barrel shape while the surface looks deceptively smooth. Abnormal bleeding remains the symptom that should prompt evaluation.",
  "Squamous cell carcinoma remains the commonest cervical cancer, but both major types are usually H P V driven and share principles of staging based on tumor size, local spread, and nodal involvement. A minority of cervical adenocarcinomas are H P V independent, such as gastric type, and these behave more aggressively."]);

SC.push({title:'Comparison: two vulvar roads, two cervical types',steps:[
 "This table contrasts the patterns you must not confuse. On the vulva, H P V related disease affects younger women through high grade squamous intraepithelial lesion, while differentiated disease affects older women through lichen sclerosus and subtle differentiated V I N. Age, precursor, and p sixteen or p fifty three changes separate them.",
 "In the cervix, squamous carcinoma arises from C I N in the transformation zone and is the commonest type, whereas adenocarcinoma arises from glandular epithelium higher in the canal and is relatively more linked to type eighteen. Both can bleed, both are usually viral, but adenocarcinoma hides more easily from screening.",
 "Use the clues as a set rather than alone. A white atrophic vulva suggests lichen sclerosus, koilocytes suggest viral effect, clear cells in a young woman suggest D E S exposure, and a red eczema like plaque that ignores creams suggests Paget disease. Each pattern points to a different biopsy interpretation."],
 html:()=>TABLE('Compare the pathways',['Disease','Precursor or cause','Key clue'],
  [['Vulvar H S I L','H P V sixteen','younger, multifocal',0],['Differentiated V I N','lichen sclerosus','older, p53 mutated',0],
   ['Cervical squamous','C I N, H P V sixteen','transformation zone',1],['Cervical adenoca.','glandular, H P V 18','higher in canal',1],
   ['Vaginal clear cell','D E S exposure','young woman',2],['Vulvar Paget','glandular cells','eczema-like plaque',2]],
  'Precursor plus age plus site names the disease')});

SC.push({title:'Summary: vulva, vagina, cervix',steps:[
 "Summary first half. Lichen sclerosus gives white, thin, itchy vulvar skin and a small risk of differentiated squamous carcinoma. Vulvar H S I L is the H P V driven precursor in younger women. Paget disease mimics eczema with pale malignant glandular cells, and a Bartholin abscess is a painful infected blocked gland.",
 "Summary second half. Vaginal clear cell adenocarcinoma recalls prenatal D E S exposure. In the cervix, persistent H P V sixteen or eighteen uses E six against p fifty three and E seven against R b, producing koilocytes, then C I N of increasing grade in the transformation zone, then invasive cancer if untreated.",
 "Final takeaway: screening and biopsy are the two habits that save lives here. Pap and H P V testing find cervical precancer years before invasion, vaccination prevents the infection, and any persistent vulvar plaque, lump, or ulcer deserves tissue diagnosis rather than another course of cream. Patterns plus pathology give the answer."],
 html:()=>TABLE('Vulva, vagina, cervix at a glance',['Piece','Mechanism','Clue'],
  [['Lichen sclerosus','chronic inflammation','white, thin, itchy',0],['Vulvar H S I L','H P V sixteen','multifocal plaques',0],
   ['Paget disease','glandular cells in skin','eczema that persists',1],['Bartholin abscess','blocked, infected gland','painful swelling',1],
   ['Clear cell ca.','D E S before birth','young, upper vagina',2],['Cervical cancer','H P V, E6 and E7','postcoital bleeding',2]],
  'Screen the cervix, biopsy persistent vulvar lesions')});

const Q=[
 {q:"A postmenopausal woman has porcelain-white, thin, intensely itchy vulvar and perianal skin sparing the vagina. Biopsy shows thinned epidermis and pale dermal collagen. Diagnosis?",o:["Lichen sclerosus","Vulvar Paget disease","Bartholin abscess","Clear cell adenocarcinoma","Condyloma acuminatum"],a:0,w:"Lichen sclerosus causes white atrophic itchy vulvar skin in a figure-of-eight pattern, with thinned epidermis and homogenized dermal collagen."},
 {q:"Which precursor of vulvar squamous cell carcinoma arises in older women on a background of lichen sclerosus and often has TP53 mutation?",o:["Differentiated VIN","Vulvar HSIL","Adenocarcinoma in situ","CIN 3","Vaginal adenosis"],a:0,w:"Differentiated VIN is the HPV-independent, p53-associated precursor arising in lichen sclerosus, unlike HPV-driven vulvar HSIL."},
 {q:"A red, scaly, unilateral vulvar plaque in an older woman fails months of steroid cream. Biopsy shows large pale mucin-containing cells within the epidermis. Diagnosis?",o:["Extramammary Paget disease","Lichen sclerosus","Vulvar HSIL","Melanoma in situ only","Bartholin cyst"],a:0,w:"Paget cells are malignant glandular cells scattered in the epidermis, producing an eczema-like plaque that does not respond to topical therapy."},
 {q:"A painful, red, tender swelling at the posterolateral vaginal opening prevents sitting. The most likely diagnosis is:",o:["Bartholin abscess","Gartner duct cyst","Urethral diverticulum","Vulvar HSIL","Skene gland cyst"],a:0,w:"An infected Bartholin cyst forms a hot, tender posterolateral abscess that usually requires drainage."},
 {q:"Clear cell adenocarcinoma of the upper vagina in a young woman is classically associated with:",o:["Prenatal diethylstilbestrol exposure","HPV type 6 infection","Lichen sclerosus","Bartholin duct obstruction","Chronic candidiasis"],a:0,w:"Daughters exposed to DES in utero have increased risk of vaginal clear cell adenocarcinoma."},
 {q:"High-risk HPV E6 and E7 oncoproteins promote cervical cancer mainly by disabling:",o:["p53 and Rb respectively","BRCA1 and BRCA2","APC and beta-catenin","VHL and HIF","MLH1 and MSH2"],a:0,w:"E6 promotes p53 degradation and E7 inactivates Rb, removing cell-cycle and DNA-damage checkpoints."},
 {q:"Koilocytes on a Pap smear are characterized by:",o:["Perinuclear halo with enlarged wrinkled nucleus","Keratin pearls and bridges","Clear cytoplasm with hobnail nuclei","Signet-ring cells in stroma","Multinucleated giant cells"],a:0,w:"Koilocytes show a perinuclear halo and an enlarged, irregular raisin-like nucleus, reflecting HPV effect."},
 {q:"A cervical biopsy shows atypia through the full epithelial thickness with an intact basement membrane. This is:",o:["CIN 3","Invasive squamous carcinoma","CIN 1","Adenocarcinoma in situ","Koilocytic atypia only"],a:0,w:"Full-thickness atypia without basement-membrane breach is CIN 3, a high-grade intraepithelial lesion."},
 {q:"Most cervical precancers arise in which region?",o:["Transformation zone","Upper endocervical canal only","Posterior fornix","Ectocervix far from the junction","Vaginal introitus"],a:0,w:"Immature metaplastic cells of the transformation zone are vulnerable to persistent high-risk HPV infection."},
 {q:"Compared with cervical squamous carcinoma, cervical adenocarcinoma is relatively more associated with:",o:["HPV type 18 and a glandular precursor in the canal","HPV type 6 and koilocytes","Lichen sclerosus","DES exposure","Bartholin gland origin"],a:0,w:"Adenocarcinoma arises from endocervical glands via adenocarcinoma in situ, with HPV 18 relatively prominent."}
];
const V=[
 {t:"Itchy white vulva",s:"A 68-year-old woman reports years of vulvar itching and tearing. Examination shows thin porcelain-white skin around the vulva and anus, with early labial fusion. The vagina looks normal.",q:"What is the most likely diagnosis and its key long-term risk?",o:["Lichen sclerosus; differentiated squamous cell carcinoma","Vulvar HSIL; clear cell carcinoma","Paget disease; Bartholin abscess","Lichen planus; vaginal adenosis","Eczema; melanoma"],a:0,
  w:["Correct: lichen sclerosus gives white atrophic figure-of-eight skin and a small risk of HPV-independent squamous carcinoma.","HSIL is HPV-driven, often multifocal and pigmented or raised, not porcelain-white atrophic skin.","Paget disease is a red eczema-like plaque with pale glandular cells, not atrophic white skin.","Lichen planus can involve the vagina and mouth and does not show this classic figure-of-eight atrophy.","Eczema would not cause labial fusion, and melanoma is not its key risk."]},
 {t:"Bleeding after intercourse",s:"A 38-year-old woman has postcoital bleeding. A friable cervical lesion is biopsied, showing nests of atypical squamous cells with keratin pearls invading stroma. p16 is diffusely positive.",q:"What drove this tumor?",o:["Persistent high-risk HPV, likely type 16","Prenatal DES exposure","Lichen sclerosus with TP53 mutation","Bartholin duct obstruction","Chronic bacterial vaginosis"],a:0,
  w:["Correct: invasive cervical squamous carcinoma with keratin pearls and p16 positivity is usually HPV 16 driven.","DES causes vaginal clear cell adenocarcinoma in young women, not keratinizing cervical squamous cancer.","That pathway produces differentiated vulvar carcinoma, not cervical cancer.","Bartholin obstruction causes cysts or abscesses at the introitus.","Bacterial vaginosis does not cause invasive cervical squamous carcinoma."]},
 {t:"Abnormal screening result",s:"A 29-year-old woman has a Pap smear showing koilocytes and high-grade squamous cells. HPV testing is positive for type 16. Colposcopy shows acetowhite epithelium in the transformation zone.",q:"What is the best next step?",o:["Colposcopy-directed biopsy of the abnormal area","Reassure and repeat screening in ten years","Immediate hysterectomy without biopsy","Antifungal cream for three months","Bartholin gland drainage"],a:0,
  w:["Correct: biopsy confirms the grade of CIN and excludes invasion before treatment.","HPV 16 with high-grade cytology needs prompt evaluation, not long-interval reassurance.","Treatment without histologic confirmation risks overtreatment and missing invasion or glandular disease.","Antifungals do not address high-grade HPV-related cervical disease.","There is no Bartholin abscess in this presentation."]},
 {t:"Young woman with vaginal bleeding",s:"A 21-year-old woman has vaginal bleeding. Examination finds a polypoid upper vaginal mass. Biopsy shows clear glycogen-rich cells with hobnail nuclei. Her mother took a hormone drug in pregnancy to prevent miscarriage.",q:"What is the diagnosis?",o:["Clear cell adenocarcinoma related to DES exposure","Squamous cell carcinoma from CIN 3","Embryonal rhabdomyosarcoma","Vulvar Paget disease","Bartholin gland carcinoma"],a:0,
  w:["Correct: clear cells, hobnail nuclei, upper vagina, young age, and maternal DES exposure are classic.","Squamous carcinoma would show squamous differentiation and usually arises on the cervix.","Embryonal rhabdomyosarcoma occurs in young children as a grape-like mass, without clear hobnail cells.","Paget disease affects vulvar skin with pale cells in the epidermis.","Bartholin carcinoma presents as a posterolateral introitus mass in older women."]}
];
ANIM.lesson({slug:"vulva-vagina-cervix",audio:1,les:["p-vulva"],title:"Vulva, vagina and cervix",
 crumb:"Pathology · Female genital and gestational",lede:"This lesson covers lichen sclerosus, vulvar HSIL and the two pathways to vulvar squamous carcinoma, extramammary Paget disease, and Bartholin cysts. It then follows DES-related vaginal clear cell carcinoma and cervical disease from HPV 16 and 18 through CIN grading, Pap and HPV screening, to squamous carcinoma versus adenocarcinoma.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Lichen sclerosus</td><td>White, thin, itchy vulvar skin; small risk of differentiated SCC</td></tr>
<tr><td>Vulvar HSIL (VIN)</td><td>HPV 16 driven precursor, younger women, often multifocal</td></tr>
<tr><td>Differentiated VIN</td><td>Arises in lichen sclerosus, TP53 mutated, subtle histology</td></tr>
<tr><td>Paget disease</td><td>Red eczema-like plaque; large pale glandular Paget cells</td></tr>
<tr><td>Bartholin cyst</td><td>Blocked duct at posterolateral introitus; infection makes abscess</td></tr>
<tr><td>Clear cell carcinoma</td><td>Upper vagina in young women after prenatal DES exposure</td></tr>
<tr><td>HPV 16/18</td><td>E6 disables p53, E7 disables Rb; koilocytes show viral effect</td></tr>
<tr><td>CIN grading</td><td>Atypia climbs epithelial thirds; intact basement membrane</td></tr>
<tr><td>Screening</td><td>Pap cytology and HPV testing, then colposcopy and biopsy</td></tr>
<tr><td>Cervical cancers</td><td>Squamous commonest; adenocarcinoma glandular, HPV 18 linked</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Biopsy persistence.</b> A vulvar plaque, lump, or ulcer that does not heal deserves tissue diagnosis, not another cream.</div>
<div class="pearl"><b>Two vulvar roads.</b> HPV and HSIL in younger women; lichen sclerosus and differentiated VIN in older women.</div>
<div class="pearl"><b>Screen and vaccinate.</b> Pap and HPV testing find CIN before invasion, and vaccination prevents the causal infection.</div></div>`,quiz:Q,cases:V});
