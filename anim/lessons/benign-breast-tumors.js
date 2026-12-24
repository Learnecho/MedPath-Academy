/* Animated lesson: Benign breast tumors (MedPath Pathology). Original content. */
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

S('The benign lump map','Benign lumps fall into families',
 [['Fibroepithelial',['fibroadenoma, young','phyllodes, older','stroma plus epithelium','stroma drives behavior']],
  ['Papillary',['intraductal papilloma','central, bloody discharge','fibrovascular core','myoepithelium present']],
  ['Other lumps',['adenomas, hamartoma','lipoma, radial scar','some mimic cancer','imaging plus biopsy']]],
 'Age, growth, and discharge sort most benign lumps',
 ["Most benign breast tumors sort into three families. Fibroepithelial tumors combine stroma and epithelium, and the stroma decides behavior. Papillary tumors grow inside ducts and present with discharge. The rest are assorted lumps, from fatty lipomas to radial scars that imitate cancer on imaging and therefore need tissue sampling before anyone is reassured.",
  "Age is the first sorting tool at the bedside. A mobile lump in a woman in her twenties is usually a fibroadenoma, a rapidly enlarging lump in her forties raises phyllodes tumor, and bloody discharge from one duct in midlife points to an intraductal papilloma. Each pattern reflects different biology, not just different names.",
  "Benign does not always mean ignore. Some lesions recur locally, some carry a small future cancer risk, and some cannot be separated from cancer without excision. The skill is matching the clinical story, the imaging appearance, and the microscope findings, and noticing when those three do not agree with one another."]);

S('Fibroadenoma: the patient','A rubbery mouse in a young breast',
 [['Who gets it',['teens to thirties','commonest benign tumor','often multiple','both breasts possible']],
  ['How it feels',['rubbery and firm','sharply circumscribed','freely mobile lump','the breast mouse']],
  ['Hormone link',['estrogen sensitive','grows in pregnancy','may shrink later','after menopause involutes']]],
 'Young, rubbery, mobile: think fibroadenoma first',
 ["Fibroadenoma is the commonest benign breast tumor, peaking in women in their teens, twenties, and thirties. It is often solitary, but multiple lumps in one or both breasts are common, especially in younger patients. Finding one fibroadenoma does not protect against another, so each new dominant lump still deserves its own assessment.",
  "On examination it feels rubbery, firm, smooth, and sharply circumscribed, and it slips away under the fingers, earning the nickname breast mouse. That mobility reflects a pushing border rather than infiltration, and the overlying skin and nipple look normal. A hard, fixed, irregular lump is a different story and should never be dismissed this way.",
  "The tumor is estrogen sensitive, so it may enlarge during pregnancy, with hormonal therapy, or across the menstrual cycle, then involute after menopause as estrogen falls. That hormone responsiveness explains both its age peak and its later calcification. A new growing lump in a postmenopausal woman should not be assumed to be a fibroadenoma."]);

S('Fibroadenoma: pathology','Two tissues, one hormone-driven lump',
 [['Biphasic tumor',['stromal proliferation','compressed ducts','pericanalicular pattern','intracanalicular pattern']],
  ['Driver mutation',['M E D 12 mutation','in stromal cells','very common finding','also in phyllodes']],
  ['Old lesions',['hyalinized stroma','coarse calcification','popcorn pattern','classic on mammogram']]],
 'Biphasic histology; popcorn calcium means old fibroadenoma',
 ["Under the microscope a fibroadenoma is biphasic, meaning two components grow together. Loose stromal cells proliferate around ducts and lobules, either cuffing them in a pericanalicular pattern or compressing them into slits in an intracanalicular pattern. The epithelium itself looks benign, with its normal two cell layers preserved throughout the lesion.",
  "Most fibroadenomas carry a mutation in the gene called M E D 12, found in the stromal cells, confirming that the stroma is the true neoplastic driver and the epithelium is largely a passenger. The same mutation appears in many phyllodes tumors, which fits their shared fibroepithelial family and overlapping appearance on small biopsies.",
  "With age and falling estrogen, the stroma hyalinizes and calcifies in coarse chunks. On a mammogram this produces large popcorn like calcifications inside a circumscribed mass, a classic benign signature that needs no biopsy. Contrast that with the fine, linear, branching calcifications of ductal carcinoma in situ, which always demand sampling."]);

S('Fibroadenoma variants','Giant, juvenile, and complex forms',
 [['Giant and juvenile',['over five centimeters','adolescents, rapid growth','stretches the skin','excise, preserve breast']],
  ['Complex fibroadenoma',['cysts over three mm','sclerosing adenosis','papillary apocrine change','slightly higher risk']],
  ['Natural course',['many stay stable','some regress fully','observe if classic','excise if growing']]],
 'Size and complexity change the plan, not the diagnosis',
 ["A giant fibroadenoma exceeds five centimeters, and in an adolescent a rapidly growing version is called juvenile fibroadenoma. It can stretch the skin, distort the breast, and mimic phyllodes tumor or even sarcoma clinically. Treatment is complete excision with breast preservation, because growth will not reliably stop and tissue is needed to exclude phyllodes tumor.",
  "Complex fibroadenoma contains cysts larger than three millimeters, sclerosing adenosis, epithelial calcifications, or papillary apocrine change. It carries a slightly increased long term breast cancer risk, roughly double, though the absolute risk stays low. The risk comes from the proliferative company it keeps rather than from the fibroadenoma itself transforming into cancer.",
  "Simple fibroadenomas do not become cancer, and many remain stable or regress, especially after menopause. A classic small lesion confirmed on core biopsy can be observed with imaging follow up. Excision is reserved for growth, large size, symptoms, patient preference, or any discordance between imaging, examination, and biopsy findings."]);

S('Phyllodes tumor: the patient','Older, bigger, and growing fast',
 [['Who gets it',['forties and fifties','about a decade older','than fibroadenoma','uncommon overall']],
  ['How it presents',['rapid enlargement','often over three cm','lobulated firm mass','skin stretched, veins']],
  ['Warning signs',['growth in weeks','recurrence after removal','older patient, big lump','do not just observe']]],
 'Rapid growth in an older woman: exclude phyllodes tumor',
 ["Phyllodes tumor is the older sibling of fibroadenoma, typically presenting in women in their forties and fifties, roughly a decade later, and it is far less common. That age gap is a useful bedside clue, because a new large fibroepithelial lump in a fifty year old is much more likely to be phyllodes than fibroadenoma.",
  "It often announces itself with rapid enlargement over weeks to months, reaching three centimeters or more, sometimes huge enough to stretch the skin and show dilated veins. The mass feels firm and lobulated but usually remains mobile, and the nipple is rarely involved. Speed of growth, more than pain, is the feature that should alarm.",
  "Any fibroepithelial lump that grows quickly, recurs after removal, or appears large in an older patient must be treated as possible phyllodes tumor until proven otherwise. Simple observation, reasonable for a classic fibroadenoma, is unsafe here, because even benign phyllodes tumors recur locally if they are shelled out without a margin of normal tissue."]);

SC.push(CHECK(1,[
 ['Rubbery mobile lump, age 24?','Fibroadenoma',"Checkpoint one. Pause and answer. First: a rubbery, freely mobile, sharply circumscribed lump in a twenty four year old is most likely what? The answer: fibroadenoma, the breast mouse, an estrogen sensitive biphasic tumor that may grow in pregnancy and involute after menopause, sometimes leaving popcorn calcifications behind."],
 ['Popcorn calcifications mean?','Old fibroadenoma',"Second: coarse popcorn like calcifications inside a circumscribed mammographic mass point to what? The answer: an old, hyalinized fibroadenoma. That chunky benign pattern contrasts with fine linear branching calcifications of ductal carcinoma in situ, which always require biopsy rather than reassurance and routine follow up."],
 ['Fast growing lump, age 48?','Phyllodes tumor',"Third: a firm lobulated lump enlarging rapidly over two months in a forty eight year old should make you exclude what? The answer: phyllodes tumor, the older, faster growing fibroepithelial relative of fibroadenoma, which needs wide excision because it recurs locally when simply shelled out."]]));

S('Phyllodes: pathology','Leaf-like clefts, busy stroma',
 [['Leaf pattern',['stroma overgrows','pushes epithelium','leaf-like clefts','phyllodes means leaf']],
  ['Grading features',['stromal cellularity','mitotic count','stromal atypia','margin, overgrowth']],
  ['Three grades',['benign, commonest','borderline','malignant, sarcoma-like','stroma decides grade']]],
 'The stroma grades the tumor: cellularity, mitoses, atypia',
 ["The name phyllodes comes from the Greek word for leaf. Stromal tissue overgrows and pushes the epithelium into elongated, leaf like clefts, so cut surfaces show bulging nodules separated by curved spaces. This architecture, with stromal expansion far beyond a fibroadenoma, is the microscopic signature, although small core samples may miss the diagnostic areas.",
  "Grading rests entirely on the stroma. Pathologists score stromal hypercellularity, mitotic count, stromal atypia, whether the border pushes or infiltrates, and whether stroma overgrows and crowds out the epithelium. The epithelium itself remains benign even in malignant tumors, a crucial point, because this is fundamentally a stromal neoplasm wearing epithelial decoration.",
  "Those features sort tumors into benign, borderline, and malignant grades. Most are benign, but malignant phyllodes tumor behaves like a sarcoma, with marked atypia, many mitoses, and stromal overgrowth. Because grading needs the whole lesion, a core biopsy often reports only fibroepithelial lesion and recommends excision to classify it properly."]);

S('Phyllodes: behavior','Wide margins, blood-borne spread',
 [['Local recurrence',['common if shelled out','wide excision needed','one centimeter margin','mastectomy if huge']],
  ['Distant spread',['malignant grade only','through the bloodstream','lungs and bone','nodes rarely involved']],
  ['No nodal surgery',['axilla usually spared','no sentinel biopsy','radiation sometimes','chemo limited role']]],
 'Excise wide; malignant tumors spread by blood, not nodes',
 ["The main threat from benign and borderline phyllodes tumors is local recurrence, which is common when the lump is simply shelled out along its capsule. Standard treatment is wide local excision with a rim of normal tissue, often one centimeter, and mastectomy only when the tumor is too large relative to the breast for clear margins.",
  "Only malignant phyllodes tumors metastasize, and they do so through the bloodstream like sarcomas, favoring the lungs and bone. Lymph node spread is rare, because the malignant component is stromal rather than epithelial. That single fact changes surgery, since routine axillary node clearance would add harm without addressing the actual route of spread.",
  "For the same reason, sentinel lymph node biopsy is not routinely performed for phyllodes tumor. Radiation is sometimes used after breast conserving surgery for borderline or malignant tumors with close margins, while chemotherapy has a limited, sarcoma like role in metastatic disease. Long term imaging follow up watches for local recurrence."]);

S('Fibroadenoma vs phyllodes','Same family, different temperament',
 [['Favors fibroadenoma',['younger patient','small, stable lump','even stroma','few mitoses']],
  ['Favors phyllodes',['older patient','rapid growth, large','leaf-like clefts','cellular busy stroma']],
  ['The gray zone',['core biopsy limited','fibroepithelial lesion','excise to classify','growth tips the scale']]],
 'Age plus growth rate separates the fibroepithelial pair',
 ["Several features favor fibroadenoma: a younger patient, a small lump that stays stable, evenly cellular stroma, and few mitoses. Both tumors share M E D 12 mutations and a biphasic pattern, so no single stain separates them. The distinction is architectural and quantitative, built from the whole lesion rather than one microscopic field.",
  "Features favoring phyllodes tumor are an older patient, rapid growth, large size, leaf like clefts, and hypercellular stroma with mitoses and atypia. Recurrence after previous excision also strongly suggests phyllodes tumor, because a completely removed fibroadenoma rarely returns, whereas an undertreated phyllodes tumor commonly regrows at the same site.",
  "Core needle biopsy samples only a sliver, so pathologists often report fibroepithelial lesion and recommend excision when phyllodes tumor cannot be excluded. Clinicians should not force a label from inadequate tissue. Growth on follow up imaging, size over three centimeters, or older age should tip the decision toward complete excision with margins."]);

S('Intraductal papilloma','Bloody discharge from one duct',
 [['Classic story',['single duct discharge','bloody or serous','spontaneous, persistent','middle-aged woman']],
  ['The lesion',['central, under nipple','solitary, large duct','fibrovascular core','two cell layers']],
  ['Key safeguard',['myoepithelial layer','present throughout','benign signature','absent in carcinoma']]],
 'Single-duct bloody discharge: intraductal papilloma leads',
 ["The classic story is spontaneous, persistent discharge from a single duct, often bloody or blood stained, in a middle aged woman. Discharge from many ducts that appears only with squeezing is usually physiological, but single duct bloody discharge localizes to one duct system and demands investigation for a papilloma or an underlying carcinoma.",
  "The usual lesion is a solitary central papilloma growing in a large duct beneath the nipple, sometimes palpable as a small subareolar lump. Microscopically, branching fronds of fibrovascular tissue are covered by epithelium, like a tiny cauliflower on a stalk inside the duct, and the fronds can twist and bleed into the duct lumen.",
  "The safeguard is the myoepithelial layer, which lines the fronds beneath the epithelial cells and is present throughout a benign papilloma. Papillary carcinoma lacks that layer within its fronds. Stains for myoepithelial markers therefore help pathologists separate benign from malignant papillary lesions when the architecture alone looks ambiguous."]);

S('Papilloma: risk and mimics','Central calm, peripheral caution',
 [['Vs papillary cancer',['myoepithelium absent','uniform atypical cells','encapsulated type','core biopsy may miss']],
  ['Peripheral papillomas',['multiple, smaller ducts','younger patients','more atypia nearby','higher cancer risk']],
  ['Management',['excise if atypia','excise if symptomatic','observe selected cases','imaging concordance']]],
 'Multiple peripheral papillomas carry more risk than one central',
 ["Papillary carcinoma can look deceptively tidy, especially the encapsulated type inside a dilated duct, but its fronds lack a myoepithelial layer and its cells are uniform and atypical. A core biopsy may sample only part of a papillary lesion, so atypia on core sampling generally leads to surgical excision to exclude a worse area nearby.",
  "Peripheral papillomas are different: they are multiple, arise in smaller ducts away from the nipple, occur in younger patients, and more often sit beside atypical hyperplasia. That company raises future breast cancer risk more than a solitary central papilloma does. Multiplicity and peripheral location are therefore risk clues, not just descriptive details.",
  "Management follows risk and symptoms. Excision is favored when there is atypia, bloody discharge, a palpable or imaging discordant lesion, or patient preference. A small, incidental, concordant papilloma without atypia on adequate core sampling may be observed in selected patients, with imaging follow up and clear instructions to return for discharge."]);

SC.push(CHECK(2,[
 ['What grades phyllodes?','The stroma',"Checkpoint two. Pause and answer. First: what component determines whether a phyllodes tumor is benign, borderline, or malignant? The answer: the stroma, scored for cellularity, mitotic count, atypia, border, and overgrowth, while the epithelium stays benign even in malignant tumors that behave like sarcomas."],
 ['Malignant phyllodes spreads?','Bloodstream, lungs',"Second: how does malignant phyllodes tumor spread, and where? The answer: through the bloodstream to lungs and bone, like a sarcoma, with lymph nodes rarely involved. That is why sentinel node biopsy is not routine and why wide local margins matter more than axillary surgery."],
 ['Benign papilloma safeguard?','Myoepithelial layer',"Third: what microscopic feature reassures you that a papillary lesion is a benign intraductal papilloma? The answer: an intact myoepithelial layer lining the fibrovascular fronds. Its absence within fronds, with uniform atypical cells, points instead toward papillary carcinoma and the need for excision."]]));

S('Other benign lumps','Adenomas, hamartoma, lipoma, PASH',
 [['Adenomas',['tubular: young, firm','lactating: pregnancy','secretory change','regresses after weaning']],
  ['Hamartoma and lipoma',['hamartoma: mixed tissue','breast within a breast','lipoma: pure fat','soft, radiolucent']],
  ['P A S H',['stromal hyperplasia','pseudoangiomatous slits','mimics angiosarcoma','benign, hormone linked']]],
 'Fat, mixed tissue, and slit-like stroma complete the list',
 ["Tubular adenoma is a circumscribed lump of tightly packed small tubules in young women, easily confused with fibroadenoma clinically. Lactating adenoma appears in pregnancy or breastfeeding, with secretory change and milk filled spaces, and usually regresses after weaning. Both are benign epithelial lumps whose timing and microscopy separate them from carcinoma.",
  "Hamartoma is a disorganized mixture of normal breast tissues, ducts, lobules, fat, and fibrous stroma, wrapped in a capsule, giving a breast within a breast appearance on mammography. Lipoma is simply mature fat, soft and radiolucent, and needs no treatment unless it grows or causes doubt. Fat density on imaging is reassuring.",
  "Pseudoangiomatous stromal hyperplasia, shortened to P A S H, is a hormone linked stromal proliferation forming empty slit like spaces that mimic blood vessels. It can form a palpable mass and frighten pathologists by resembling angiosarcoma, but the lining cells are myofibroblasts, not endothelium, and the lesion is benign, though it may recur if incompletely removed."]);

S('Mimics and decisions','Radial scar, nipple adenoma, biopsy',
 [['Radial scar',['stellate imaging lesion','central scar, trapped ducts','mimics cancer closely','excise to exclude cancer']],
  ['Nipple adenoma',['nipple erosion, discharge','mimics Paget disease','florid duct proliferation','excision curative']],
  ['Biopsy or excise',['core biopsy first','excise if discordant','atypia, phyllodes doubt','growth or symptoms']]],
 'When imaging and biopsy disagree, excise and find out',
 ["Radial scar, also called complex sclerosing lesion, is a stellate area of central scarring with entrapped ducts radiating outward. On mammography it looks alarmingly like invasive cancer, with spicules and distortion, yet there is no malignant epithelium. Because cancer can hide at its edges, these lesions are usually excised after core biopsy.",
  "Nipple adenoma, or florid papillomatosis of the nipple, causes nipple erosion, crusting, and discharge that mimic Paget disease of the nipple. Histology shows a benign proliferation of ducts with preserved myoepithelium, and complete excision is curative. The lesson is that nipple skin change is not always Paget disease, but it always needs tissue diagnosis.",
  "Imaging clues guide the pathway: circumscribed oval masses with popcorn calcium favor fibroadenoma, a large lobulated vascular mass suggests phyllodes tumor, and duct dilation with an intraductal mass fits papilloma. Core needle biopsy comes first for most lumps. Excise when findings are discordant, atypia appears, phyllodes tumor is possible, or the lesion grows."]);

SC.push({title:'Comparison: three lumps',steps:[
 "This table lines up the three lumps you must never confuse. Fibroadenoma belongs to young women, grows slowly, and can often be observed after a concordant core biopsy. Phyllodes tumor belongs to older women, grows fast, and needs wide excision. Intraductal papilloma hides under the nipple and declares itself through single duct bloody discharge.",
 "Notice how each row follows from biology. Stromal overgrowth explains phyllodes recurrence and blood borne spread, hormone sensitivity explains fibroadenoma growth in pregnancy and involution later, and a fragile fibrovascular frond inside a duct explains bloody discharge from a papilloma. Mechanism first, then the clinical picture becomes easy to predict.",
 "Use the table at the bedside in order: age first, then growth rate, then discharge, then what the microscope must show. If the story crosses columns, for example a fast growing lump in an older woman labeled fibroadenoma, stop and get more tissue. Discordance between columns is itself a finding that demands excision."],
 html:()=>TABLE('Three lumps compared',['Feature','Fibroadenoma','Phyllodes / papilloma'],
  [['Typical age','teens to thirties','forties; papilloma midlife',0],['Growth','slow, may regress','rapid; discharge instead',0],
   ['Signature','rubbery breast mouse','leaf clefts; bloody duct',1],['Microscope','biphasic, even stroma','busy stroma; myoepithelium',1],
   ['Spread','none','bloodstream if malignant',2],['Treatment','observe or excise','wide excision; duct excision',2]],
  'Age, growth, discharge: sort the lump before biopsy')});
SC.push({title:'Summary: benign breast tumors',steps:[
 "Benign breast tumors reward pattern recognition. A rubbery mobile lump in a young woman is a fibroadenoma, a rapidly enlarging lobulated mass in an older woman is phyllodes tumor until proven otherwise, and single duct bloody discharge points to intraductal papilloma. Age, growth, and discharge do most of the diagnostic work before imaging.",
 "Pathology then confirms or overturns the guess. Biphasic tissue with M E D 12 mutated stroma defines the fibroepithelial pair, stromal cellularity and mitoses grade phyllodes tumor, and an intact myoepithelial layer protects a papilloma from being called carcinoma. Radial scars and nipple adenomas remind us that benign lesions can mimic cancer closely.",
 "Management is proportional: observe classic concordant fibroadenomas, excise phyllodes tumors widely, excise papillary lesions with atypia or symptoms, and excise anything discordant, growing, or stellate. The safest clinician is not the one who names every lump, but the one who notices when story, imaging, and biopsy fail to agree."],
 html:()=>TABLE('Benign breast tumors at a glance',['Piece','Mechanism','Clue'],
  [['Fibroadenoma','estrogen sensitive stroma','young, rubbery, mobile',0],['Old fibroadenoma','hyalinized, calcified','popcorn calcifications',0],
   ['Phyllodes tumor','stromal overgrowth','older, rapid, leaf clefts',1],['Papilloma','fibrovascular frond','single duct bloody flow',1],
   ['Radial scar','scar, trapped ducts','stellate, mimics cancer',2],['Decision rule','concordance check','discordant means excise',2]],
  'Match story, imaging, and biopsy; excise discordance')});

const Q=[
 {q:"A 24-year-old has a 2 cm rubbery, sharply circumscribed, freely mobile breast lump. Most likely diagnosis?",o:["Fibroadenoma","Phyllodes tumor","Invasive ductal carcinoma","Radial scar","Fat necrosis"],a:0,w:"A rubbery, mobile breast mouse in a young woman is classic for fibroadenoma, an estrogen-sensitive biphasic tumor. Phyllodes tumor occurs older and grows rapidly, while carcinoma is typically hard and fixed."},
 {q:"Coarse popcorn-like calcifications within a circumscribed breast mass indicate:",o:["Old hyalinized fibroadenoma","Ductal carcinoma in situ","Malignant phyllodes tumor","Intraductal papilloma","Sclerosing adenosis with atypia"],a:0,w:"Chunky popcorn calcification is the classic benign signature of an involuting fibroadenoma. Fine linear branching calcifications would instead suggest ductal carcinoma in situ."},
 {q:"Most fibroadenomas carry a mutation in which gene, found in the stromal cells?",o:["MED12","BRCA1","TP53","ERBB2","CDH1"],a:0,w:"MED12 mutations in stromal cells drive most fibroadenomas and many phyllodes tumors, confirming the stroma as the neoplastic component. The other genes relate to hereditary or malignant breast disease."},
 {q:"Which feature most strongly favors phyllodes tumor over fibroadenoma?",o:["Rapid growth of a large lump in a 48-year-old","Mobility of the lump","Rubbery consistency","Presence in the upper outer quadrant","Bilateral lumps"],a:0,w:"Older age, large size, and rapid growth favor phyllodes tumor. Mobility and rubbery consistency occur in both fibroepithelial tumors and do not separate them."},
 {q:"Grading of phyllodes tumor as benign, borderline, or malignant depends mainly on:",o:["Stromal cellularity, mitoses, atypia, and overgrowth","Epithelial atypia in the clefts","Lymph node involvement","Estrogen receptor status","Size alone"],a:0,w:"Phyllodes grading is a stromal assessment: hypercellularity, mitotic count, atypia, margin, and stromal overgrowth. The epithelium remains benign even in malignant tumors."},
 {q:"Malignant phyllodes tumor most characteristically spreads by:",o:["Bloodstream to lungs and bone","Lymphatics to axillary nodes","Direct invasion of skin only","Perineural spread","Transcoelomic seeding"],a:0,w:"Malignant phyllodes behaves like a sarcoma, spreading hematogenously to lung and bone. Nodal spread is rare, so sentinel node biopsy is not routine."},
 {q:"Spontaneous bloody discharge from a single duct in a middle-aged woman most often reflects:",o:["Solitary central intraductal papilloma","Fibroadenoma","Lipoma","Hamartoma","Lactating adenoma"],a:0,w:"Single-duct bloody discharge classic for a central intraductal papilloma beneath the nipple, whose fibrovascular fronds bleed into the duct. Carcinoma must still be excluded."},
 {q:"The microscopic feature that supports benign intraductal papilloma over papillary carcinoma is:",o:["Intact myoepithelial layer lining the fronds","Absence of a fibrovascular core","Uniform atypical epithelial cells","Necrosis within the duct","Invasion of surrounding stroma"],a:0,w:"Benign papilloma retains myoepithelium along its fibrovascular fronds; papillary carcinoma lacks it and shows uniform atypical cells."},
 {q:"Multiple peripheral papillomas differ from a solitary central papilloma because they:",o:["More often accompany atypia and raise cancer risk","Never need follow-up","Occur only after menopause","Are always malignant","Lack fibrovascular cores"],a:0,w:"Peripheral, multiple papillomas arise in smaller ducts, occur younger, and more often sit beside atypical hyperplasia, conferring higher future cancer risk."},
 {q:"A stellate mammographic lesion with central scarring and entrapped ducts, mimicking cancer, is:",o:["Radial scar / complex sclerosing lesion","Lipoma","Tubular adenoma","Pseudoangiomatous stromal hyperplasia","Nipple adenoma"],a:0,w:"Radial scar produces spiculated distortion that imitates invasive carcinoma but contains no malignant epithelium; excision is usual because cancer can hide at its edges."}];
const V=[
 {t:"The breast mouse",s:"A 22-year-old student notices a painless lump that slips away when she presses it. Examination finds a 2.5 cm rubbery, smooth, mobile mass. Ultrasound shows a circumscribed oval hypoechoic lesion, and core biopsy shows biphasic stroma and compressed benign ducts.",q:"Best next step?",o:["Reassure and observe with imaging follow-up","Wide excision with 1 cm margin","Mastectomy with sentinel node biopsy","Chemotherapy","Axillary node clearance"],a:0,w:["Classic concordant fibroadenoma in a young woman can be observed; excision is for growth, symptoms, or preference.","Wide margins are for phyllodes tumor, not a classic small fibroadenoma.","No malignancy is present; radical surgery would be harmful overtreatment.","Chemotherapy has no role in benign fibroadenoma.","Nodes are not involved in fibroadenoma; axillary surgery is unjustified."]},
 {t:"Growing fast at 49",s:"A 49-year-old woman reports a breast lump that has doubled in two months. It is 6 cm, firm, lobulated, and mobile, with stretched overlying skin. Core biopsy is reported as fibroepithelial lesion; phyllodes tumor cannot be excluded.",q:"Most appropriate management?",o:["Wide local excision with a rim of normal tissue","Reassure and review in one year","Simple enucleation along the capsule","Sentinel lymph node biopsy alone","Endocrine therapy"],a:0,w:["Age, size, and rapid growth suggest phyllodes tumor; wide excision both classifies it and reduces local recurrence.","Observation risks further growth and recurrence of an undertreated phyllodes tumor.","Shelling out invites local recurrence, the main failure pattern of phyllodes tumor.","Nodal spread is rare; node surgery does not treat the primary lesion.","Endocrine therapy does not control phyllodes tumor."]},
 {t:"Bloody discharge",s:"A 45-year-old woman has spontaneous blood-stained discharge from one duct of the left nipple for three months. Imaging shows a dilated duct with a small intraductal mass under the nipple. Core biopsy shows papillary fronds with fibrovascular cores and an intact myoepithelial layer, without atypia.",q:"Diagnosis and plan?",o:["Intraductal papilloma; excise the involved duct","Fibroadenoma; observe only","Paget disease; mastectomy","Galactocele; aspirate milk","Mastitis; antibiotics alone"],a:0,w:["Single-duct bloody discharge with a central papillary lesion and preserved myoepithelium is intraductal papilloma; symptomatic lesions are excised.","Fibroadenoma does not cause single-duct bloody discharge.","Paget disease affects nipple skin and implies underlying carcinoma, not this histology.","Galactocele is a milk cyst in lactation, not a bleeding intraductal frond.","Persistent single-duct bloody discharge is not explained by simple mastitis."]},
 {t:"Stellate scare",s:"Screening mammography in a 56-year-old shows a stellate area of architectural distortion without a discrete mass. Core biopsy shows central scarring with entrapped benign ducts radiating outward and no carcinoma in the sampled tissue.",q:"What is this lesion, and what usually follows?",o:["Radial scar; surgical excision to exclude hidden cancer","Lipoma; no follow-up","Fibroadenoma; observe","Invasive carcinoma; immediate chemotherapy","Hamartoma; reassure"],a:0,w:["Radial scar mimics cancer on imaging; excision is usual because carcinoma may hide at the periphery beyond the core sample.","Lipoma is radiolucent fat, not a stellate distortion.","Fibroadenoma is a circumscribed oval mass, not stellate distortion.","No carcinoma has been shown; chemotherapy without diagnosis would be wrong.","Hamartoma is a circumscribed mixed-density breast-within-breast lesion."]}];
ANIM.lesson({slug:"benign-breast-tumors",audio:1,les:["p-breast"],title:"Benign breast tumors",
 crumb:"Pathology · Breast",lede:"Fibroadenoma in the young, phyllodes tumor growing fast in midlife, and intraductal papilloma bleeding from one duct. Learn the stromal clues, the myoepithelial safeguard, the cancer mimics, and when observation must give way to excision.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Fibroadenoma</td><td>Young, rubbery, mobile breast mouse; estrogen sensitive</td></tr>
<tr><td>Pathology</td><td>Biphasic; MED12-mutated stroma; popcorn calcification when old</td></tr>
<tr><td>Variants</td><td>Giant/juvenile excise; complex slightly raises long-term risk</td></tr>
<tr><td>Phyllodes tumor</td><td>Older, rapid growth, leaf-like clefts, stromal grading</td></tr>
<tr><td>Phyllodes behavior</td><td>Wide excision; malignant spreads by blood, nodes rare</td></tr>
<tr><td>Intraductal papilloma</td><td>Central, single-duct bloody discharge, myoepithelium intact</td></tr>
<tr><td>Peripheral papillomas</td><td>Multiple, more atypia nearby, higher future risk</td></tr>
<tr><td>Other lumps</td><td>Tubular/lactating adenoma, hamartoma, lipoma, PASH</td></tr>
<tr><td>Mimics</td><td>Radial scar mimics cancer; nipple adenoma mimics Paget disease</td></tr>
<tr><td>Decision rule</td><td>Core biopsy first; excise discordant, atypical, growing lesions</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Age plus speed.</b> Young and stable favors fibroadenoma; older and fast means exclude phyllodes tumor.</div>
<div class="pearl"><b>Stroma is the story.</b> In fibroepithelial tumors the stroma carries the mutation, the grade, and the recurrence risk.</div>
<div class="pearl"><b>Discordance means excise.</b> When examination, imaging, and biopsy disagree, more tissue beats reassurance.</div></div>`,quiz:Q,cases:V});
