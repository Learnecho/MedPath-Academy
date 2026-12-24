/* Animated lesson: Invasive breast cancer (MedPath Pathology). Original content. */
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

S('Epidemiology and estrogen','Common cancer, estrogen driven',
 [['Burden',['commonest female cancer','excluding skin cancer','risk rises with age','most postmenopausal']],
  ['Estrogen years',['early menarche','late menopause','nulliparity','late first pregnancy']],
  ['Hormone exposure',['combined HRT raises risk','little or no lactation','early oophorectomy','lowers risk sharply']]],
 'Longer estrogen exposure means higher lifetime risk',
 ["Invasive breast cancer is the commonest cancer in women apart from skin cancer, and incidence climbs steadily with age, so most patients are postmenopausal, although younger women with inherited risk can present much earlier. Because breast epithelium responds to hormones across decades, cumulative exposure and accumulated genetic damage together explain that age pattern well.",
  "Early menarche, late menopause, nulliparity, a late first full term pregnancy, and little breastfeeding all lengthen the years during which estrogen and progesterone stimulate ductal and lobular epithelium. Each cycle of proliferation creates more chances for mutation, while early pregnancy and lactation mature the tissue and give lasting protection.",
  "Combined postmenopausal hormone therapy adds further estrogen exposure and raises risk modestly, whereas removing the ovaries early sharply lowers it, confirming the hormonal mechanism. Still, most patients have no single dramatic risk factor, so a reassuring history never excludes cancer when a suspicious lump or imaging abnormality is present."]);

S('Other risk factors','Body, breast tissue, and prior lesions',
 [['Metabolic and habits',['obesity after menopause','adipose makes estrogen','alcohol raises risk','dose related effect']],
  ['Breast itself',['dense breasts on imaging','harder to detect cancer','more glandular tissue','prior chest radiation']],
  ['Precursor lesions',['atypical hyperplasia','lobular carcinoma in situ','prior breast cancer','strong family history']]],
 'Risk stacks: tissue, hormones, and prior atypia',
 ["After menopause the ovaries stop making estrogen, but adipose tissue converts androgens into estrogen, so obesity becomes an important source of hormonal stimulation in older women. Alcohol also raises risk in a dose related way, partly through hormone levels and partly through toxic metabolites that damage epithelial D N A.",
  "Dense breasts contain more glandular and stromal tissue and less fat, which both increases risk and hides tumours on mammography, delaying detection. Ionizing radiation to the chest, especially during adolescence when the breast is developing, likewise raises later risk, as seen after treatment for childhood or Hodgkin lymphoma.",
  "Atypical ductal or lobular hyperplasia and lobular carcinoma in situ mark a breast field that has already taken steps toward malignancy, multiplying future risk in either breast. A previous breast cancer and a strong family history, including inherited B R C A mutations, further concentrate risk and change screening intensity."]);

S('Presentation','A hard, fixed, painless lump',
 [['The lump',['hard and irregular','poorly mobile, fixed','usually painless','upper outer quadrant']],
  ['Skin and nipple',['skin dimpling','nipple retraction','new nipple inversion','bloody discharge']],
  ['Nodes and beyond',['axillary lymphadenopathy','arm swelling late','bone pain or cough','often no symptoms early']]],
 'Fixation and retraction mean invasion until proven otherwise',
 ["The classic presentation is a solitary, hard, irregular, painless lump that feels fixed to surrounding tissue rather than rolling freely like a fibroadenoma. The upper outer quadrant is the commonest site simply because it contains the most glandular tissue, including the axillary tail extending toward the armpit.",
  "Infiltrating tumour and its fibrous reaction tether the suspensory ligaments of the breast, producing skin dimpling when the arm is raised and pulling the nipple inward. New nipple inversion, retraction, eczema like change, or spontaneous bloody discharge therefore demands investigation even when no discrete lump is felt.",
  "Many cancers are now found by screening mammography before any lump is palpable, which shifts diagnosis to smaller, node negative tumours with better outcomes. Palpable axillary nodes, skin ulceration, bone pain, or breathlessness suggest more advanced disease, although absence of symptoms never excludes spread on its own."]);

S('Invasive ductal carcinoma','No special type: the default pattern',
 [['Histology',['nests and cords of cells','invading past basement','membrane into stroma','variable gland formation']],
  ['Desmoplasia',['dense fibrous stroma','makes tumour hard','gritty on cutting','tethers skin and nipple']],
  ['Receptors',['often E R positive','P R variable','H E R 2 in a minority','guides systemic therapy']]],
 'Desmoplasia explains the hard, fixed, gritty mass',
 ["Invasive ductal carcinoma of no special type is the commonest form, defined by malignant epithelial cells that have breached the basement membrane and infiltrate stroma as nests, cords, and irregular glands. Because it lacks the defining features of the special types, it is essentially a diagnosis of pattern and exclusion.",
  "The tumour provokes a dense fibrous stromal reaction called desmoplasia, which makes the mass hard, gritty when cut, and fixed to adjacent tissue. That same fibrosis tethers skin ligaments and ducts, explaining dimpling and nipple retraction, and it produces the spiculated, stellate appearance seen on mammography.",
  "Most of these cancers express estrogen receptor, many express progesterone receptor, and a minority overexpress H E R 2, so receptor testing is mandatory on every biopsy. Those results, together with grade and stage, decide endocrine therapy, H E R 2 targeted drugs, chemotherapy, and overall prognosis for the patient."]);

S('Nottingham grade','Grade scores how abnormal it looks',
 [['Tubule formation',['many tubules, low score','few tubules, high score','glands mean','differentiation']],
  ['Nuclear pleomorphism',['small uniform nuclei','versus large, varied','prominent nucleoli','loss of polarity']],
  ['Mitotic count',['few mitoses, low score','many mitoses, high','grade one to three','grade predicts behaviour']]],
 'Tubules, pleomorphism, mitoses: the Nottingham trio',
 ["Nottingham grade sums three features, each scored from one to three, beginning with tubule formation, which measures how much of the tumour still forms recognizable glands. Well differentiated cancers make many tubules and score low, while solid sheets without glands score high and behave more aggressively.",
  "Nuclear pleomorphism compares tumour nuclei with normal epithelial nuclei, scoring size variation, chromatin pattern, nucleoli, and loss of polarity. Small uniform nuclei suggest a slower, hormone responsive cancer, whereas large bizarre nuclei with prominent nucleoli signal genomic instability and a greater capacity for growth and spread.",
  "The mitotic count, assessed in the most active area, captures proliferation directly and completes the score, giving grade one, two, or three overall. Grade predicts recurrence and chemotherapy benefit independently of size, which is why two tumours of identical diameter can receive very different treatment plans."]);

SC.push(CHECK(1,[
 ['What lengthens estrogen risk?','Long estrogen exposure years',"Checkpoint one. Pause and answer. First: which reproductive pattern lengthens estrogen exposure and raises breast cancer risk? The answer: early menarche with late menopause, especially with nulliparity, because the epithelium spends more years under hormonal stimulation and proliferative pressure over many decades of menstrual cycling before the menopause finally ends that stimulation."],
 ['Why is the lump hard and fixed?','Desmoplastic fibrous stroma',"Second: why does invasive ductal carcinoma feel hard and fixed rather than soft and mobile? The answer: desmoplasia, the dense fibrous stromal reaction around infiltrating tumour nests, which also tethers skin ligaments and produces dimpling and nipple retraction, which is why fixation on examination always demands urgent tissue diagnosis rather than reassurance."],
 ['Name the Nottingham trio','Tubules, nuclei, mitoses',"Third: name the three components of Nottingham grade. The answer: tubule formation, nuclear pleomorphism, and mitotic count, each scored from one to three and summed to give grade one, two, or three, which helps predict behaviour and treatment benefit, alongside tumour size, nodal status, and receptor results when the multidisciplinary team plans therapy."]]));

S('Invasive lobular carcinoma','Single file cells that hide',
 [['Histology',['single-file Indian file','cells in linear strands','targetoid around ducts','signet-ring forms']],
  ['E-cadherin loss',['adhesion protein lost','cells discohesive','no mass, no desmoplasia','imaging often occult']],
  ['Behaviour',['often bilateral','multifocal, multicentric','E R positive usually','odd metastatic sites']]],
 'Discohesive cells infiltrate without forming a lump',
 ["Invasive lobular carcinoma grows as discohesive cells arranged in single file linear strands, often called Indian file, threading between collagen fibres and circling ducts in a targetoid pattern. Some cells contain intracytoplasmic mucin that pushes the nucleus aside, creating signet ring forms within an otherwise subtle infiltrate.",
  "The defining defect is loss of E cadherin, the adhesion protein that normally holds epithelial cells together, often through mutation of its gene. Without adhesion the cells disperse individually, provoke little desmoplasia, and form no discrete mass, so mammography and even palpation can badly underestimate tumour extent.",
  "Lobular cancers are more often bilateral, multifocal, and multicentric than ductal cancers, and most are estrogen receptor positive with a deceptively low grade appearance. They metastasize to unusual sites including the gastrointestinal tract, gynaecological organs, peritoneum, and meninges, sometimes many years after the original diagnosis."]);

S('Mucinous and tubular','Special types with gentle behaviour',
 [['Mucinous carcinoma',['older women','gelatinous, soft mass','cells floating in mucin','E R positive']],
  ['Tubular carcinoma',['small, screen detected','well-formed tubules','single cell layer','excellent prognosis']],
  ['Shared lesson',['pure forms behave well','node spread uncommon','less chemotherapy','confirm purity first']]],
 'Pure mucinous and tubular cancers rarely spread',
 ["Mucinous carcinoma occurs mainly in older women and forms a soft, gelatinous, well circumscribed mass because clusters of tumour cells float in abundant extracellular mucin. It is usually estrogen receptor positive and low grade, and the pure form spreads to nodes uncommonly and carries a favourable prognosis.",
  "Tubular carcinoma is a small, often screen detected cancer made of well formed, angular tubules lined by a single layer of low grade cells, without a myoepithelial layer. Despite its deceptively orderly glands, it is truly invasive, yet nodal spread is rare and long term survival is excellent.",
  "These special types teach that histology itself carries prognostic weight beyond size and grade, so pure mucinous or tubular cancers may need less aggressive systemic therapy. The caution is sampling: a mixed tumour containing ordinary ductal carcinoma behaves according to its worst component, not its gentlest."]);

S('Medullary-like and metaplastic','Triple negative, opposite stories',
 [['Medullary-like',['syncytial sheets','dense lymphocytic infiltrate','pushing border','high grade nuclei']],
  ['Medullary context',['triple negative','linked to B R C A 1','better than grade suggests','immune response helps']],
  ['Metaplastic',['squamous or spindle cells','bone or cartilage matrix','triple negative','poor prognosis']]],
 'Same receptor profile, very different prognosis',
 ["Carcinoma with medullary features grows in syncytial sheets of large, high grade cells with scant intervening stroma, a pushing rather than infiltrating border, and a dense lymphocytic infiltrate. It looks alarming under the microscope, yet the prominent immune response appears to restrain it more than its grade suggests, showing how strongly the host immune response can modify tumour behaviour in practice.",
  "Medullary like cancers are usually triple negative, lacking estrogen receptor, progesterone receptor, and H E R 2, and they are enriched in carriers of B R C A 1 mutations. Paradoxically their prognosis is better than ordinary high grade triple negative cancer, a reminder that host immunity matters.",
  "Metaplastic carcinoma sits at the opposite extreme, differentiating into squamous, spindle cell, or matrix producing elements resembling bone and cartilage. It is also usually triple negative but chemoresistant, spreads early through the bloodstream, and carries a poor prognosis, so identical receptor results never guarantee identical behaviour."]);

S('Inflammatory and Paget','Skin signs that change everything',
 [['Inflammatory carcinoma',['rapid red, swollen breast','peau d orange skin','dermal lymphatic emboli','clinical T 4 d']],
  ['Versus mastitis',['no fever, no response','to antibiotics','older patient','biopsy if not settling']],
  ['Paget disease',['eczematous nipple change','Paget cells in epidermis','underlying cancer usual','often invasive, H E R 2']]],
 'Red breast ignoring antibiotics: exclude cancer first',
 ["Inflammatory breast cancer presents over weeks with a red, warm, swollen breast and peau d orange skin, where oedema pits around tethered hair follicles like orange peel. Tumour emboli block dermal lymphatics, causing that oedema, and the clinical picture alone defines stage T 4 d disease.",
  "The dangerous mimic is mastitis, but inflammatory cancer typically affects older, non lactating women, lacks fever, and fails to settle with antibiotics, often without a discrete lump. Any presumed mastitis that does not resolve promptly needs imaging and skin punch biopsy to find dermal lymphatic tumour emboli.",
  "Paget disease of the nipple causes persistent eczema like scaling, crusting, and erosion that does not heal with topical steroids. Malignant Paget cells spread within the nipple epidermis from an underlying ductal cancer, which is present in most cases and is often invasive and H E R 2 positive."]);

S('Male breast cancer','Rare, subareolar, hormone driven',
 [['Presentation',['subareolar lump','nipple retraction','bloody discharge','often diagnosed late']],
  ['Biology',['mostly ductal type','E R positive usually','lobular rare, few lobules','endocrine therapy key']],
  ['Risk factors',['Klinefelter syndrome','B R C A 2 mutation','radiation, liver disease','estrogen excess states']]],
 'A subareolar lump in a man is never just gynaecomastia',
 ["Male breast cancer is uncommon but real, presenting as a hard subareolar lump, sometimes with nipple retraction, ulceration, or bloody discharge. Because men and clinicians both overlook it, diagnosis is often delayed until nodes are involved, even though the small breast volume makes tumours palpable early.",
  "Most male cancers are invasive ductal carcinoma of no special type and strongly estrogen receptor positive, while lobular carcinoma is rare because the male breast has few developed lobules. Endocrine therapy therefore plays a central role, and management otherwise mirrors female disease stage for stage.",
  "Risk rises with Klinefelter syndrome, where an extra X chromosome alters hormone balance, and with inherited B R C A 2 mutations, which also raise prostate and pancreatic cancer risk. Chest radiation, chronic liver disease, obesity, and other estrogen excess states add further risk in susceptible men."]);

SC.push(CHECK(2,[
 ['Why is lobular cancer occult?','E-cadherin loss, discohesive',"Checkpoint two. Pause and answer. First: why does invasive lobular carcinoma hide on imaging and palpation? The answer: loss of E cadherin makes cells discohesive, so they infiltrate in single files without a mass or desmoplasia to detect, so a normal mammogram never excludes it when clinical suspicion or vague thickening persists."],
 ['Red breast, antibiotics fail?','Inflammatory carcinoma, T4d',"Second: a red, swollen breast with peau d orange skin fails to settle on antibiotics. What must you exclude? The answer: inflammatory breast cancer, clinical stage T 4 d, caused by tumour emboli blocking dermal lymphatics, needing urgent biopsy, because delay worsens outcomes in this rapidly progressive form of locally advanced breast cancer."],
 ['Medullary-like gene link?','B R C A 1, triple negative',"Third: carcinoma with medullary features is usually triple negative and linked to which inherited mutation? The answer: B R C A 1, and despite high grade syncytial sheets, its dense lymphocytic infiltrate gives a better prognosis than grade suggests, showing how strongly host immunity can modify tumour behaviour in everyday clinical practice."]]));

S('Spread and staging','Nodes first, then bone, lung, liver, brain',
 [['Lymphatic spread',['axillary nodes first','internal mammary chain','supraclavicular nodes','node count drives stage']],
  ['Blood spread',['bone, often lytic','lung and pleura','liver','brain, H E R 2 risk']],
  ['Staging tools',['T N M system','sentinel node biopsy','blue dye, tracer','spares full clearance']]],
 'Sentinel node status is the strongest staging clue',
 ["Breast cancer spreads first through lymphatics to axillary nodes, then to internal mammary and supraclavicular chains, and the number of involved nodes remains one of the strongest prognostic factors. Medial tumours drain more readily to internal mammary nodes, which are harder to examine and sample clinically.",
  "Haematogenous spread favours bone, where metastases are usually lytic and painful, as well as lung, pleura, liver, and brain. H E R 2 positive and triple negative cancers reach brain more often, while estrogen receptor positive disease has a particular affinity for bone and late relapse.",
  "The T N M system combines tumour size and local invasion, nodal involvement, and distant metastasis into stage groups that guide treatment intensity. Sentinel node biopsy samples the first draining node with tracer and dye, accurately staging the axilla while sparing most patients full clearance and lymphoedema."]);

S('Local therapy and recurrence','Conserve, remove, or treat first',
 [['Breast conservation',['wide local excision','plus radiotherapy','survival equals','mastectomy, selected cases']],
  ['Mastectomy and nodes',['large or multicentric','patient preference','axillary surgery','reconstruction options']],
  ['Neoadjuvant, recurrence',['shrink before surgery','inflammatory, H E R 2, triple','local versus distant','late E R positive relapse']]],
 'Neoadjuvant therapy shrinks and tests response',
 ["Breast conserving surgery removes the tumour with clear margins and, followed by radiotherapy, gives survival equivalent to mastectomy for suitably selected patients. Radiotherapy halves local recurrence after conservation, while mastectomy remains appropriate for large, multicentric, or centrally placed tumours, or when the patient prefers it.",
  "Axillary surgery has de escalated from routine clearance to sentinel node biopsy, with further treatment decided by nodal burden, tumour biology, and response to systemic therapy. Reconstruction, immediate or delayed, is part of planning whenever mastectomy is chosen, alongside discussion of contralateral risk and genetic testing where indicated.",
  "Neoadjuvant systemic therapy is given before surgery to shrink large tumours, convert mastectomy to conservation, treat inflammatory disease, and test drug sensitivity in H E R 2 positive and triple negative cancers. Recurrence may be local in breast or chest wall, regional in nodes, or distant, with estrogen receptor positive disease relapsing late."]);

SC.push({title:'Comparison: special types',steps:[
 "Compare the special types side by side, because each carries a signature microscopic pattern that predicts behaviour before any molecular test returns. Lobular cancer hides through discohesion, mucinous and tubular cancers behave gently, and medullary like cancer invites an immune response that softens its high grade appearance considerably.",
 "Inflammatory carcinoma and metaplastic carcinoma occupy the aggressive end, one defined clinically by dermal lymphatic blockade and the other by strange differentiation and chemoresistance. Recognizing these patterns at biopsy immediately changes urgency, staging investigations, genetic referral, and the conversation you have with the patient about prognosis.",
 "The practical habit is to ask three questions of every breast cancer: what type is it, what receptors does it express, and what stage has it reached. Type explains the presentation, receptors select systemic therapy, and stage estimates risk, and together they prevent both undertreatment and overtreatment."],
 html:()=>TABLE('Special types compared',['Type','Signature','Behaviour'],
  [['Ductal, no special type','desmoplastic mass','commonest, variable',0],['Lobular','single file, E-cadherin lost','occult, bilateral',0],
   ['Mucinous','cells floating in mucin','older, favourable',1],['Tubular','well-formed tubules','excellent prognosis',1],
   ['Medullary-like','syncytial, lymphocytes','B R C A 1, triple negative',2],['Inflammatory','dermal lymphatic emboli','T4d, urgent treatment',2]],
  'Histologic type predicts behaviour and urgency')});

SC.push({title:'Summary: invasive breast cancer',steps:[
 "In summary, invasive breast cancer grows from hormone driven epithelium, presents as a hard fixed lump or a screening abnormality, and declares its character through type, grade, and receptors. Desmoplasia, dimpling, and retraction are mechanical consequences of infiltration, not separate diseases, and they should always trigger tissue diagnosis.",
 "The special types are worth memorizing as patterns: lobular discohesion, mucinous gelatin, tubular order, medullary lymphocytes, metaplastic matrix, and inflammatory dermal lymphatic emboli. Each pattern answers a clinical puzzle, from the invisible tumour to the red breast that ignores antibiotics to the eczematous nipple that never heals.",
 "Finally, stage with sentinel node biopsy and T N M, treat locally with conservation plus radiation or mastectomy, and use neoadjuvant therapy when shrinkage or response information changes the plan. Bone, lung, liver, and brain are the distant sites to remember, with late relapse in hormone positive disease."],
 html:()=>TABLE('Invasive breast cancer at a glance',['Piece','Mechanism','Clue'],
  [['Risk','estrogen years, atypia','early menarche, density',0],['Presentation','infiltration, desmoplasia','hard fixed lump, dimpling',0],
   ['Ductal type','nests in fibrous stroma','spiculated mass',1],['Lobular type','E-cadherin loss','single file, occult',1],
   ['Inflammatory','dermal lymphatic emboli','peau d orange, T4d',2],['Spread','nodes, then blood','bone, lung, liver, brain',2]],
  'Type, receptors, and stage decide treatment')});

const Q=[
 {q:"Which reproductive history most increases breast cancer risk?",o:["Early menarche, late menopause, nulliparity","Late menarche and early menopause","Early first pregnancy with long lactation","Multiple pregnancies before age twenty-five","Early bilateral oophorectomy"],a:0,w:"Longer estrogen exposure from early menarche, late menopause, and nulliparity increases risk, while early pregnancy, lactation, and oophorectomy protect."},
 {q:"A hard, fixed breast lump with skin dimpling is best explained by:",o:["Desmoplastic stroma tethering ligaments","A fluid-filled simple cyst","Fat necrosis with calcification only","Lactational mastitis with abscess","A mobile fibroadenoma"],a:0,w:"Invasive ductal carcinoma provokes desmoplasia, dense fibrous stroma that fixes the mass and tethers suspensory ligaments, causing dimpling."},
 {q:"Nottingham grade is the sum of which three features?",o:["Tubule formation, pleomorphism, mitoses","Size, node count, receptor status","Necrosis, calcification, margins","Lymphatic invasion, grade, stage","Tubules, mucin, lymphocytic infiltrate"],a:0,w:"Nottingham grade scores tubule formation, nuclear pleomorphism, and mitotic count, each from one to three."},
 {q:"Single-file tumour cells with loss of E-cadherin indicate:",o:["Invasive lobular carcinoma","Tubular carcinoma","Mucinous carcinoma","Medullary-like carcinoma","Metaplastic carcinoma"],a:0,w:"Lobular carcinoma loses E-cadherin, so discohesive cells infiltrate in single-file Indian file strands and often hide on imaging."},
 {q:"Which special type has an excellent prognosis and well-formed tubules?",o:["Tubular carcinoma","Metaplastic carcinoma","Inflammatory carcinoma","Medullary-like carcinoma","Lobular carcinoma"],a:0,w:"Pure tubular carcinoma forms orderly single-layered tubules, rarely spreads to nodes, and has excellent long-term survival."},
 {q:"Syncytial sheets, pushing border, dense lymphocytes, triple negative:",o:["Carcinoma with medullary features","Mucinous carcinoma","Tubular carcinoma","Paget disease","Invasive lobular carcinoma"],a:0,w:"Medullary-like carcinoma shows syncytial high-grade sheets, a pushing border, and lymphocytic infiltrate, and is linked to BRCA1."},
 {q:"A red swollen breast with peau d'orange failing antibiotics suggests:",o:["Inflammatory carcinoma, stage T4d","Simple mastitis needing more time","A ruptured epidermal cyst","Fat necrosis","Mondor disease"],a:0,w:"Inflammatory carcinoma blocks dermal lymphatics with tumour emboli, causing peau d'orange, and is clinically staged T4d."},
 {q:"Paget disease of the nipple most often indicates:",o:["Underlying ductal carcinoma, often invasive","Benign eczema only","A nipple adenoma without cancer risk","Lobular carcinoma in situ only","Metastasis from melanoma"],a:0,w:"Paget cells spread from an underlying ductal carcinoma, present in most cases and often invasive and HER2 positive."},
 {q:"Male breast cancer is most strongly associated with:",o:["Klinefelter syndrome and BRCA2 mutation","BRCA1 with medullary features","Early menarche","Dense breasts","Lobular carcinoma in situ"],a:0,w:"Klinefelter syndrome and inherited BRCA2 mutations raise male breast cancer risk; most tumours are ER-positive ductal type."},
 {q:"Sentinel node biopsy is performed to:",o:["Stage the axilla while sparing full clearance","Remove the primary tumour","Test estrogen receptor status","Prevent bone metastases","Replace mammography"],a:0,w:"Sampling the first draining node stages the axilla accurately and spares most patients full clearance and lymphoedema."}];

const V=[
 {t:"The invisible tumour",s:"A 58-year-old woman has vague breast thickening. Mammography is near normal, but biopsy shows discohesive cells in single-file strands around ducts, E-cadherin negative.",q:"What is the diagnosis?",o:["Invasive lobular carcinoma","Tubular carcinoma","Mucinous carcinoma","Fibroadenoma","Medullary-like carcinoma"],a:0,w:["Correct: E-cadherin loss makes lobular cells discohesive, infiltrating in Indian file without a detectable mass.","Tubular carcinoma forms well-defined glands and a small screen-detected mass.","Mucinous carcinoma forms a gelatinous mass of cells floating in mucin.","Fibroadenoma is a benign, mobile, well-circumscribed lump, not infiltrating strands.","Medullary-like carcinoma forms syncytial sheets with dense lymphocytes and a pushing border."]},
 {t:"Red breast, no fever",s:"A 66-year-old non-lactating woman has three weeks of a red, swollen breast with peau d'orange skin. Two antibiotic courses have failed and she is afebrile.",q:"What is the most likely diagnosis and stage?",o:["Inflammatory breast cancer, T4d","Mastitis needing a third antibiotic","Breast abscess","Fat necrosis","Cellulitis from an insect bite"],a:0,w:["Correct: dermal lymphatic tumour emboli cause peau d'orange; the clinical picture defines T4d inflammatory carcinoma.","Mastitis usually affects lactating women with fever and responds to antibiotics.","An abscess is a fluctuant, painful, localized collection, usually with fever.","Fat necrosis follows trauma and forms a lump, not diffuse peau d'orange.","Cellulitis should improve with antibiotics and lacks this persistent oedema pattern."]},
 {t:"Gelatinous mass",s:"A 74-year-old woman has a soft, well-circumscribed, gelatinous breast mass. Histology shows tumour clusters floating in extracellular mucin, strongly ER positive, nodes negative.",q:"What is the expected behaviour?",o:["Favourable prognosis, pure mucinous type","Rapid brain metastasis expected","Triple negative chemoresistance","Bilateral occult spread typical","Stage T4d by definition"],a:0,w:["Correct: pure mucinous carcinoma in older women is ER positive, low grade, and spreads to nodes uncommonly.","Brain spread is more typical of HER2 positive or triple negative disease.","Metaplastic carcinoma is the triple negative, chemoresistant special type.","Bilateral, multifocal, occult spread describes lobular carcinoma.","T4d is inflammatory carcinoma with dermal lymphatic emboli, not a gelatinous mass."]},
 {t:"Lump in a man",s:"A 61-year-old man with Klinefelter syndrome has a hard subareolar lump with nipple retraction. Biopsy shows ductal carcinoma, strongly estrogen receptor positive.",q:"Which inherited mutation should also be considered?",o:["BRCA2","BRCA1 with medullary features","TP53 only, no breast risk","CDH1 causing lobular cancer","PTEN causing tubular cancer"],a:0,w:["Correct: BRCA2 mutations and Klinefelter syndrome are the classic male breast cancer risk factors.","BRCA1 is linked more to female triple negative and medullary-like cancers.","TP53 causes Li-Fraumeni syndrome; it is not the classic male breast link here.","CDH1 loss relates to lobular carcinoma and diffuse gastric cancer.","PTEN relates to Cowden syndrome, not specifically tubular carcinoma in men."]}];

ANIM.lesson({slug:"invasive-breast-cancer",audio:1,les:["p-breast","p-breast2"],title:"Invasive breast cancer",
 crumb:"Pathology · Breast",lede:"Invasive breast cancer from risk and presentation through ductal and lobular patterns, the special types, inflammatory and male disease, spread, staging, and local therapy. Type, grade, receptors, and stage together decide treatment and prognosis.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Risk</td><td>Age, estrogen years, postmenopausal obesity, alcohol, radiation, dense breasts, atypia</td></tr>
<tr><td>Presentation</td><td>Hard fixed painless lump, upper outer quadrant, dimpling, nipple retraction</td></tr>
<tr><td>Ductal, no special type</td><td>Commonest; desmoplasia makes it hard, fixed, spiculated</td></tr>
<tr><td>Nottingham grade</td><td>Tubule formation, nuclear pleomorphism, mitotic count</td></tr>
<tr><td>Lobular</td><td>E-cadherin loss, single file, occult, bilateral, GI/GYN/peritoneal spread</td></tr>
<tr><td>Special types</td><td>Mucinous and tubular favourable; medullary-like BRCA1; metaplastic poor</td></tr>
<tr><td>Inflammatory / Paget</td><td>Dermal lymphatic emboli, peau d'orange, T4d; Paget means underlying cancer</td></tr>
<tr><td>Male breast cancer</td><td>Subareolar, ER positive, Klinefelter syndrome, BRCA2</td></tr>
<tr><td>Spread and staging</td><td>Axillary nodes, then bone, lung, liver, brain; TNM and sentinel node biopsy</td></tr>
<tr><td>Treatment</td><td>Conservation plus radiation equals mastectomy survival; neoadjuvant when indicated</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Discohesive means invisible.</b> E-cadherin loss lets lobular cancer infiltrate without a mass.</div>
<div class="pearl"><b>Red breast, failed antibiotics.</b> Think inflammatory carcinoma, T4d, and biopsy the skin.</div>
<div class="pearl"><b>Type, receptors, stage.</b> Those three answers decide therapy more than size alone.</div></div>`,quiz:Q,cases:V});
