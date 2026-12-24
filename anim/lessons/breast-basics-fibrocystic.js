/* Animated lesson: Breast basics, inflammation and fibrocystic change (MedPath Pathology). Original content. */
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

S("Anatomy and hormones","The duct and lobule are the working unit",
 [["Terminal duct lobular unit",["called the T D L U","duct ends in lobule","acini make milk","most disease starts here"]],
  ["Two cell layers",["inner luminal cells","outer myoepithelial cells","basement membrane","intact layer means benign"]],
  ["Hormone control",["estrogen grows ducts","progesterone grows lobules","prolactin makes milk","oxytocin ejects milk"]]],
 "Know the T D L U and most breast disease follows",
 ["The breast is built from branching ducts that end in lobules, and each terminal duct with its lobule forms one functional unit where milk is made and where most benign change and most cancers begin. Remembering this single unit explains why diseases cluster in glandular tissue rather than in fat or skin alone.",
  "Every duct and acinus has inner luminal epithelial cells facing the lumen and outer myoepithelial cells sitting on a basement membrane, a two layer arrangement that pathologists use daily. When that outer layer and membrane remain intact, a proliferation is still contained, whereas invasion means tumor cells have crossed that boundary into stroma.",
  "Estrogen mainly drives duct growth and stromal development, progesterone promotes lobular growth during each cycle, prolactin stimulates milk production after delivery, and oxytocin contracts myoepithelial cells to eject milk. Cyclic hormone swings therefore cause premenstrual fullness and tenderness, while pregnancy and lactation produce dramatic but entirely physiologic lobular enlargement."]);

S("Symptoms and assessment","Lump, pain, discharge: sort by pattern",
 [["Lump clues",["new discrete lump matters","mobile versus fixed","skin or nipple change","axillary nodes checked"]],
  ["Pain and discharge",["cyclic pain often benign","focal persistent pain","bloody discharge worries","one duct discharge worries"]],
  ["Triple assessment",["clinical examination","imaging chosen by age","core needle biopsy","all three must agree"]]],
 "Triple assessment: examine, image, and biopsy",
 ["A new discrete lump is the presentation that demands explanation, especially when it is hard, irregular, fixed to skin or chest wall, or accompanied by nipple retraction, skin dimpling, or enlarged axillary lymph nodes. Smooth, mobile, rubbery lumps in young women are often benign, but examination alone can never safely exclude cancer.",
  "Breast pain that is bilateral, diffuse, and worse before menstruation usually reflects hormonal sensitivity and fibrocystic change, while persistent focal pain with a lump needs imaging. Discharge is more concerning when it is spontaneous, bloody, clear, from one duct in one breast, or associated with a palpable mass behind the nipple.",
  "Triple assessment combines careful clinical examination, imaging with ultrasound in younger women or mammography in older women, and core needle biopsy for tissue diagnosis when a lesion is suspicious or unexplained. The three results must agree with each other, and any discordance means repeat sampling or excision rather than reassurance."]);

S("Lactational mastitis","Milk stasis plus bacteria equals mastitis",
 [["How it starts",["cracked nipple entry","milk stasis helps","Staphylococcus aureus","early weeks of feeding"]],
  ["Picture",["hot red painful wedge","fever and flu feeling","one segment of breast","milk may look normal"]],
  ["Treatment logic",["keep feeding or pumping","empty the breast well","antibiotic for staph","watch for abscess"]]],
 "Keep emptying the breast; do not stop feeding",
 ["Lactational mastitis usually begins when Staphylococcus aureus from the skin or the infant mouth enters through a cracked nipple, and milk stasis from infrequent or incomplete emptying lets bacteria multiply in a duct segment. It most often appears in the early weeks of breastfeeding, when technique and engorgement problems are commonest.",
  "The classic picture is a hot, red, swollen, painful wedge of one breast with fever, chills, and a flu like aching feeling, quite different from simple engorgement which is usually bilateral and without high fever. A tender area that becomes fluctuant, or fever persisting beyond a day or two, raises concern for abscess.",
  "Treatment keeps milk flowing, because stopping feeding worsens stasis and raises abscess risk, so frequent feeding or pumping, warmth, fluids, and pain relief are combined with an antibiotic active against staphylococci. The infant can generally keep feeding from the affected side, since the milk itself is not harmful to the baby."]);

S("Abscess and periductal disease","Abscess, Zuska disease, and duct ectasia",
 [["Breast abscess",["pus collection forms","fluctuant tender mass","ultrasound guided drainage","culture the pus"]],
  ["Periductal mastitis",["also called Zuska disease","strong link to smoking","squamous metaplasia","fistula near areola"]],
  ["Duct ectasia",["dilated subareolar ducts","older women, perimenopause","thick green discharge","can mimic cancer"]]],
 "Smoking plus areolar fistula points to Zuska disease",
 ["A breast abscess is a localized collection of pus that complicates mastitis or periductal inflammation, presenting as a painful fluctuant mass with overlying redness and fever that fails to settle on antibiotics alone. Ultrasound confirms fluid and guides needle aspiration or drainage, and the pus should be cultured so therapy can be targeted.",
  "Periductal mastitis, also called Zuska disease, affects the large ducts beneath the areola and is strongly linked to cigarette smoking, which injures duct epithelium and promotes squamous metaplasia with keratin plugging. Blocked ducts rupture, causing recurrent periareolar abscesses and fistulas that drain at the edge of the areola, often needing surgery.",
  "Duct ectasia is dilatation of subareolar ducts with inspissated secretions and chronic inflammation, typically in perimenopausal women, causing thick green or brown discharge, nipple retraction, and sometimes a subareolar mass. Because retraction and a mass also occur in cancer, imaging and sometimes biopsy are needed before calling it benign."]);

S("Granulomatous and mimics","Benign lesions that can mimic cancer",
 [["Granulomatous mastitis",["young parous women","painful mass, sinuses","lobule centered granulomas","exclude infection first"]],
  ["Fat necrosis",["after trauma or surgery","firm irregular lump","calcified oil cyst","mimics carcinoma closely"]],
  ["Galactocele",["milk retention cyst","during or after lactation","smooth mobile lump","milky fluid on aspiration"]]],
 "Fat necrosis and granulomas mimic cancer; prove it",
 ["Granulomatous mastitis is a lobule centered chronic inflammation forming granulomas, usually in young women within a few years of pregnancy, presenting as a painful firm mass that may ulcerate or form draining sinuses. It closely mimics cancer and infection, so biopsy plus stains and cultures to exclude tuberculosis and fungi are essential.",
  "Fat necrosis follows trauma, surgery, radiation, or even unnoticed injury, when damaged fat cells release lipid, attract macrophages, and heal with fibrosis and calcification around an oil cyst. The result can be a firm irregular lump with skin retraction and calcifications on mammography, a notorious mimic that often requires biopsy for certainty.",
  "A galactocele is a milk filled retention cyst from a blocked duct during lactation or shortly after weaning, felt as a smooth, mobile, sometimes tender lump that may change size with feeding. Ultrasound shows a cystic lesion, and aspiration yielding milky fluid both confirms the diagnosis and often relieves the swelling."]);

SC.push(CHECK(1,[
 ['Where does most disease start?','The T D L U',"Checkpoint one. Pause and answer. First: in which functional unit do most benign changes and most cancers of the breast begin, at the end of a branching duct? The answer: the terminal duct lobular unit, where luminal and myoepithelial cells line acini that make milk."],
 ['Commonest lactation bug?','Staphylococcus aureus',"Second: which bacterium most often causes lactational mastitis after entering through a cracked nipple into a segment with milk stasis? The answer: Staphylococcus aureus, which is why treatment combines continued breast emptying with an antibiotic active against staphylococci and careful watchfulness for a developing breast abscess over the next few days."],
 ['Smoking and areolar fistula?','Periductal mastitis',"Third: a smoker has recurrent abscesses and a fistula at the edge of the areola from squamous metaplasia and keratin plugging of subareolar ducts. What is this called? The answer: periductal mastitis, or Zuska disease, which often recurs until the diseased subareolar ducts are completely excised and smoking is stopped for good."]]));

S("Fibrocystic change overview","Fibrocystic change: common, cyclic, benign",
 [["What it is",["commonest benign change","reproductive age women","hormone responsive tissue","lumpy tender breasts"]],
  ["Cysts",["dilated lobules fill","blue dome cysts grossly","smooth mobile lumps","fluid on aspiration"]],
  ["Apocrine metaplasia",["pink abundant cytoplasm","apocrine snouts seen","lines some cysts","no cancer risk itself"]]],
 "Blue dome cysts with apocrine lining are benign",
 ["Fibrocystic change is the commonest benign breast condition of reproductive age women, reflecting exaggerated responses of ducts, lobules, and stroma to cyclic estrogen and progesterone. Breasts feel lumpy and tender, often worse before menstruation and improving after it, and symptoms usually fade after menopause unless hormone therapy continues the stimulus.",
  "Cysts form when lobules dilate and fill with fluid, appearing grossly as smooth blue dome cysts because the fluid shows through the thin cyst wall, and they feel like smooth mobile round lumps. Ultrasound confirms a simple cyst, and aspiration of straw colored fluid that collapses the lump is both diagnostic and therapeutic.",
  "Apocrine metaplasia lines some cysts with large cells showing abundant pink cytoplasm and small apical snouts, resembling sweat gland epithelium rather than normal breast epithelium. It is a benign metaplastic change, often beside cysts, and by itself it does not increase future breast cancer risk or require any special treatment."]);

S("Fibrosis and adenosis","Fibrosis, adenosis, and calcifications",
 [["Fibrosis",["dense collagen stroma","after cyst rupture","firm rubbery areas","contributes to lumpiness"]],
  ["Adenosis",["more acini per lobule","enlarged lobules","pregnancy can cause it","benign gland increase"]],
  ["Sclerosing adenosis",["acini compressed by fibrosis","whorled distorted pattern","calcifications on imaging","mimics cancer on biopsy"]]],
 "Sclerosing adenosis calcifies and mimics cancer",
 ["Fibrosis is dense collagenous stroma laid down especially after cysts rupture and spill their contents, provoking chronic inflammation and scarring that makes areas of breast feel firm and rubbery. Together with cysts it produces the diffuse lumpiness women describe, but a dominant discrete mass within that lumpiness still needs separate evaluation.",
  "Adenosis means an increased number of acini within each lobule, so lobules enlarge while keeping their overall architecture and their myoepithelial cell layer. It can be striking in pregnancy and lactation as a physiologic response, and ordinary adenosis is a benign nonproliferative change that does not by itself raise cancer risk.",
  "Sclerosing adenosis combines adenosis with dense fibrosis that compresses and distorts acini into a whorled pattern, often with calcifications that appear on mammography and prompt biopsy. Under the microscope it can mimic invasive cancer, but retained myoepithelial cells and a lobular architecture reveal its benign nature to the pathologist."]);

S("Usual versus atypical hyperplasia","Hyperplasia: usual is messy, atypia is clonal",
 [["Usual ductal hyperplasia",["more cells in duct","mixed cell types","streaming, irregular spaces","slight risk increase"]],
  ["Atypical ductal hyperplasia",["uniform clonal cells","resembles low grade D C I S","but limited extent","risk clearly increased"]],
  ["Why it matters",["extent separates them","biopsy may under sample","excision often advised","surveillance planned"]]],
 "Atypia is clonal and uniform; usual is mixed",
 ["Usual ductal hyperplasia is a proliferation of epithelial cells filling ducts with a mixed population of cell types, streaming growth, and irregular slit like spaces at the periphery. It is a proliferative change without atypia, associated with only a modest increase in later cancer risk, and it needs no excision by itself.",
  "Atypical ductal hyperplasia is a clonal proliferation of uniform cells that look like low grade ductal carcinoma in situ, which is spelled D C I S in reports, but the involvement is limited in extent. Because a needle biopsy may have sampled only the edge of a larger lesion, surgical excision is often advised.",
  "The distinction matters because morphology predicts biology: mixed, disorganized usual hyperplasia behaves as a reactive proliferation, whereas uniform atypical cells already carry genetic changes of the low grade cancer pathway. Finding atypia therefore changes management toward excision, closer imaging surveillance, risk counseling, and sometimes discussion of preventive hormone therapy."]);

S("Atypical lobular and risk","Cancer risk follows the biopsy category",
 [["Atypical lobular hyperplasia",["lobular cells fill acini","loss of E cadherin","limited lobular extent","marker of risk both sides"]],
  ["Risk categories",["nonproliferative: none","proliferative: modest","atypia: highest benign","family history adds more"]],
  ["Numbers to know",["proliferative about double","atypia four to five fold","risk is future, either breast","not cancer itself"]]],
 "Atypia raises future risk four to five fold",
 ["Atypical lobular hyperplasia fills lobular acini with uniform discohesive cells that have lost E cadherin adhesion, resembling lobular carcinoma in situ but involving only part of the lobule. It acts mainly as a marker of increased risk in both breasts rather than a direct precursor at that exact spot.",
  "Benign biopsy findings sort into risk categories: nonproliferative changes such as cysts, apocrine metaplasia, fibrosis, and ordinary adenosis carry no increased cancer risk. Proliferative changes without atypia, such as usual hyperplasia, sclerosing adenosis, and papillomas, carry a modest increase, while atypical hyperplasia carries the highest risk among benign diagnoses.",
  "In round numbers, proliferative change without atypia raises future breast cancer risk about one and a half to two fold, and atypical ductal or lobular hyperplasia raises it about four to five fold. That risk applies to either breast over coming years, and a strong family history multiplies it further."]);

S("Galactorrhea and prolactin","Milky discharge outside lactation: prolactin",
 [["Galactorrhea",["milky discharge","not pregnant or nursing","often both breasts","multiple ducts"]],
  ["Causes",["prolactinoma commonest tumor","dopamine blocking drugs","hypothyroidism raises T R H","pregnancy always excluded"]],
  ["Workup",["pregnancy test first","serum prolactin level","thyroid function tests","pituitary imaging if high"]]],
 "Galactorrhea: check pregnancy, prolactin, thyroid",
 ["Galactorrhea is milky nipple discharge outside pregnancy and nursing, usually from both breasts and multiple ducts, because the whole gland is being stimulated by prolactin rather than one duct being diseased. That bilateral milky pattern separates it from the spontaneous bloody single duct discharge that raises concern for an intraductal tumor.",
  "Causes include a prolactin secreting pituitary adenoma, drugs that block dopamine such as many antipsychotics and metoclopramide, and hypothyroidism where raised T R H also stimulates prolactin release. Nipple stimulation, chest wall lesions, renal failure, and pregnancy itself complete the list, so a medication and menstrual history are essential.",
  "Workup starts with a pregnancy test in anyone of reproductive age, then serum prolactin and thyroid function, reviewing every drug that might raise prolactin before ordering scans. Markedly elevated prolactin, headaches, or visual field loss point to a pituitary tumor and prompt pituitary imaging and referral to endocrinology."]);

SC.push(CHECK(2,[
 ['Blue dome cyst lining?','Apocrine metaplasia',"Checkpoint two. Pause and answer. First: a cyst in fibrocystic change is lined by large pink cells with apical snouts resembling sweat gland epithelium. What is that lining called? The answer: apocrine metaplasia, a benign nonproliferative change that does not increase cancer risk by itself."],
 ['Risk with atypia?','Four to five fold',"Second: by roughly how much does atypical ductal or lobular hyperplasia on biopsy raise the future risk of breast cancer in either breast? The answer: about four to five fold, compared with no increase for nonproliferative change and about double for proliferative change without atypia."],
 ['Milky discharge workup?','Pregnancy, prolactin, thyroid',"Third: a nonpregnant woman has bilateral milky discharge from multiple ducts. Which three checks come first before pituitary imaging? The answer: a pregnancy test, serum prolactin, and thyroid function, together with carefully reviewing every dopamine blocking drug that commonly raises prolactin levels in everyday clinical practice."]]));

S("Gynecomastia","Gynecomastia: estrogen and androgen imbalance",
 [["What it is",["male glandular growth","tender subareolar disc","ducts and stroma grow","not just fat deposition"]],
  ["Causes",["puberty and old age","drugs: spironolactone","cirrhosis, low testosterone","Klinefelter syndrome"]],
  ["Red flags",["hard eccentric lump","bloody discharge","skin change or nodes","think male breast cancer"]]],
 "Gynecomastia is a tender disc under the areola",
 ["Gynecomastia is benign enlargement of male breast glandular tissue, felt as a firm or rubbery tender disc centered under the areola, with proliferation of ducts and stroma under estrogen stimulation. It differs from pseudogynecomastia, which is simply fat deposition in obesity without a discrete glandular disc on examination.",
  "The common thread is an increased estrogen to androgen effect: physiologic peaks at puberty and in old age, drugs such as spironolactone, some antiandrogens, digoxin, and cannabis, and diseases including cirrhosis, hypogonadism, hyperthyroidism, and Klinefelter syndrome. Estrogen secreting or hormone secreting tumors are rarer but important causes to exclude.",
  "Most gynecomastia is bilateral or centered under the nipple and settles when the cause is removed, but a hard eccentric lump, bloody discharge, skin ulceration, nipple retraction, or axillary nodes suggest male breast cancer instead. Those red flags need imaging and biopsy, and new gynecomastia deserves a drug and endocrine review."]);

S("Putting benign disease together","Benign does not mean ignore it",
 [["Reassuring patterns",["cyclic bilateral pain","simple cyst on ultrasound","milky bilateral discharge","tender subareolar disc"]],
  ["Needs tissue proof",["dominant persistent lump","bloody single duct flow","calcifications with atypia","discordant triple assessment"]],
  ["Counsel clearly",["name the risk category","explain surveillance plan","return if lump changes","smoking cessation helps"]]],
 "Match the pattern, then prove discordant lesions",
 ["Reassuring patterns include bilateral cyclic pain without a dominant lump, a simple cyst confirmed on ultrasound, bilateral milky discharge explained by prolactin, and a tender subareolar disc of gynecomastia in a man. Recognizing these patterns prevents unnecessary surgery while still documenting examination findings and arranging review if symptoms change.",
  "Tissue proof is needed for a dominant persistent lump, spontaneous bloody single duct discharge, suspicious calcifications, atypia on needle biopsy, or any case where examination, imaging, and pathology disagree with each other. Benign mimics such as fat necrosis and granulomatous mastitis earn their benign label only after that proof is obtained.",
  "Good counseling names the exact diagnosis and its risk category, explains whether surveillance, excision, or simply reassurance follows, and tells the patient which changes should prompt return. Smoking cessation deserves emphasis in periductal disease, continued feeding in lactational mastitis, and drug review in galactorrhea and gynecomastia alike."]);

SC.push({title:'Comparison: inflammations',steps:[
 "Compare the inflammations by setting first: lactational mastitis occurs in a breastfeeding woman with a cracked nipple, periductal mastitis in a smoker with subareolar disease, and granulomatous mastitis in a young woman after pregnancy. Setting plus location often narrows the diagnosis before any test result returns.",
 "Next compare the organism and mechanism: staphylococcal infection with milk stasis, squamous metaplasia with keratin plugging and duct rupture, or sterile lobule centered granulomas after excluding infection. Each mechanism dictates quite different treatment, from antibiotics and continued emptying, to duct excision, to anti inflammatory therapy and close surveillance.",
 "Finally compare the traps: an abscess needs drainage rather than antibiotics alone, duct ectasia and fat necrosis mimic cancer with retraction and calcification, and granulomatous disease mimics both cancer and tuberculosis. When the clinical story and the imaging findings disagree, biopsy and culture settle the question safely and prevent a missed cancer."],
 html:()=>TABLE('Inflammation and mimics compared',['Condition','Setting and clue','Key action'],
  [['Lactational mastitis','feeding, cracked nipple','empty plus antibiotic',0],['Breast abscess','fluctuant painful mass','drain and culture pus',0],
   ['Periductal mastitis','smoker, areolar fistula','stop smoking, excise',1],['Granulomatous mastitis','young, after pregnancy','biopsy, exclude infection',1],
   ['Fat necrosis','trauma, oil cyst','biopsy if uncertain',2],['Galactocele','lactation, milky aspirate','aspirate for relief',2]],
  'Setting and location narrow the diagnosis fast')});
SC.push({title:'Summary: breast basics',steps:[
 "Summary first pass: the terminal duct lobular unit is where disease begins, triple assessment sorts lump, pain, and discharge, and lactational mastitis from Staphylococcus aureus is treated by continued emptying plus antibiotics. Abscess needs drainage, and smoking related periductal disease forms recurrent areolar abscesses and fistulas that often need excision.",
 "Second pass: fibrocystic change combines cysts with blue dome appearance, apocrine metaplasia, fibrosis, adenosis, and sclerosing adenosis with calcifications. Usual hyperplasia is mixed and modest risk, while atypical ductal and lobular hyperplasia are clonal proliferations and raise future cancer risk about four to five fold overall.",
 "Final pass: galactorrhea means check pregnancy, prolactin, thyroid, and dopamine blocking drugs, while gynecomastia reflects estrogen and androgen imbalance from drugs, cirrhosis, hypogonadism, or Klinefelter syndrome. Benign mimics still need firm tissue proof whenever clinical examination, imaging, and pathology fail to agree with one another."],
 html:()=>TABLE('Breast basics at a glance',['Piece','Mechanism','Clue'],
  [['T D L U','duct plus lobule unit','disease starts here',0],['Triple assessment','examine, image, biopsy','all three must agree',0],
   ['Lactational mastitis','staph plus milk stasis','keep feeding, antibiotic',1],['Periductal mastitis','smoking, squamous change','areolar fistula',1],
   ['Fibrocystic change','cysts, fibrosis, adenosis','cyclic lumpy pain',2],['Atypia','clonal uniform cells','risk four to five fold',2]],
  'Pattern first, tissue proof when discordant')});

const Q=[
 {q:"Most benign change and most breast cancers arise in which structure?",o:["Terminal duct lobular unit","Large lactiferous sinus only","Nipple skin and areola","Axillary tail fat pad","Cooper ligament stroma"],a:0,w:"The terminal duct lobular unit is the functional glandular unit where milk is made and where most benign and malignant epithelial disease begins."},
 {q:"Which organism most often causes lactational mastitis?",o:["Staphylococcus aureus","Streptococcus pneumoniae","Escherichia coli","Candida albicans","Mycobacterium tuberculosis"],a:0,w:"Staphylococcus aureus enters through a cracked nipple and multiplies where milk stasis occurs, producing a hot painful segment with fever."},
 {q:"What is the correct advice for lactational mastitis without abscess?",o:["Keep feeding and emptying, plus antistaphylococcal antibiotic","Stop feeding immediately from both breasts","Bind the breast tightly and avoid pumping","Give estrogen to suppress lactation","Excise the affected duct segment"],a:0,w:"Continued emptying prevents worsening stasis and abscess formation, and the milk is generally safe for the infant."},
 {q:"Recurrent periareolar abscess and fistula in a smoker is most likely:",o:["Periductal mastitis (Zuska disease)","Galactocele","Sclerosing adenosis","Apocrine metaplasia","Gynecomastia"],a:0,w:"Smoking promotes squamous metaplasia and keratin plugging of subareolar ducts, causing rupture, abscess, and fistula at the areolar edge."},
 {q:"A firm irregular lump with skin retraction and a calcified oil cyst after trauma suggests:",o:["Fat necrosis","Simple cyst","Galactorrhea","Usual ductal hyperplasia","Duct ectasia"],a:0,w:"Fat necrosis heals with fibrosis and calcification around an oil cyst and is a classic cancer mimic requiring proof when uncertain."},
 {q:"Blue dome cysts in fibrocystic change are often lined by:",o:["Apocrine metaplasia","Squamous metaplasia","Atypical lobular cells","Granulomatous inflammation","Myoepithelial hyperplasia only"],a:0,w:"Apocrine metaplasia shows abundant pink cytoplasm with apical snouts and by itself does not increase cancer risk."},
 {q:"Which biopsy finding carries no increased future breast cancer risk?",o:["Cysts with apocrine metaplasia","Atypical ductal hyperplasia","Atypical lobular hyperplasia","Usual ductal hyperplasia","Sclerosing adenosis"],a:0,w:"Nonproliferative changes such as cysts, apocrine metaplasia, fibrosis, and ordinary adenosis do not increase risk."},
 {q:"Atypical ductal or lobular hyperplasia raises future cancer risk by about:",o:["Four to five fold","No increase at all","Twenty fold","Only in the same quadrant","Only before menopause"],a:0,w:"Atypia raises risk about four to five fold in either breast, versus about double for proliferative change without atypia."},
 {q:"Bilateral milky discharge outside lactation should first prompt checks of:",o:["Pregnancy, prolactin, thyroid, and drugs","Mammography only","Core biopsy of both breasts","Estrogen receptor status","Axillary lymph node sampling"],a:0,w:"Galactorrhea reflects prolactin stimulation from pregnancy, prolactinoma, hypothyroidism, or dopamine blocking drugs."},
 {q:"Gynecomastia is best explained by:",o:["Increased estrogen effect relative to androgen","Fat deposition alone in all cases","Staphylococcal duct infection","Loss of E cadherin in lobules","Milk retention in a blocked duct"],a:0,w:"Drugs, cirrhosis, hypogonadism, puberty, aging, and Klinefelter syndrome all shift the estrogen to androgen balance toward gland growth."}
];
const V=[
 {t:"Fever while breastfeeding",s:"A woman two weeks after delivery has a cracked nipple, a hot red painful wedge of one breast, fever, and flu like aching. No fluctuance is felt.",q:"What is the best management?",o:["Continue feeding or pumping plus antistaphylococcal antibiotic","Stop breastfeeding and bind the breast","Immediate mastectomy","Reassure without treatment","Excise all subareolar ducts"],a:0,w:["Lactational mastitis from Staphylococcus aureus needs continued emptying to relieve stasis plus antibiotic cover.","Stopping feeding worsens stasis and raises abscess risk.","Mastectomy has no role in uncomplicated mastitis.","Fever with a hot painful segment is infection, not simple engorgement.","Duct excision is for recurrent periductal disease, not acute lactational mastitis."]},
 {t:"Smoker with areolar fistula",s:"A 34 year old smoker has recurrent painful swellings under the areola that drain through a small opening at the areolar edge. Cultures are mixed.",q:"What is the underlying duct change?",o:["Squamous metaplasia with keratin plugging","Apocrine metaplasia lining cysts","Loss of E cadherin","Oil cyst calcification","Milk retention cyst"],a:0,w:["Periductal mastitis or Zuska disease follows smoking related squamous metaplasia and keratin plugging with duct rupture.","Apocrine metaplasia lines fibrocystic cysts and does not cause fistulas.","E cadherin loss defines lobular neoplasia, not periductal inflammation.","Oil cysts occur in fat necrosis after trauma.","A galactocele is a milk filled cyst during lactation."]},
 {t:"Calcifications on mammogram",s:"A 48 year old woman has clustered calcifications. Core biopsy shows distorted acini compressed by fibrosis in a whorled lobular pattern, with myoepithelial cells retained.",q:"What is the diagnosis?",o:["Sclerosing adenosis","Invasive ductal carcinoma","Granulomatous mastitis","Fat necrosis","Atypical lobular hyperplasia"],a:0,w:["Sclerosing adenosis compresses acini with fibrosis, calcifies, and mimics cancer while retaining myoepithelial cells.","Invasion requires loss of the myoepithelial layer and basement membrane.","Granulomatous mastitis shows lobule centered granulomas and usually a painful mass.","Fat necrosis shows lipid filled spaces and foamy macrophages after injury.","Atypical lobular hyperplasia fills acini with discohesive uniform cells."]},
 {t:"Tender disc in a man",s:"A 62 year old man with cirrhosis taking spironolactone notices bilateral tender discs centered under both areolae. No discharge or nodes are present.",q:"What is the most likely diagnosis?",o:["Gynecomastia from estrogen and androgen imbalance","Male breast carcinoma","Pseudogynecomastia from fat alone","Periductal mastitis","Galactocele"],a:0,w:["Cirrhosis and spironolactone both increase estrogen effect relative to androgen, causing glandular gynecomastia.","Cancer is usually a hard eccentric unilateral lump with possible discharge or nodes.","Fat alone gives no discrete tender subareolar glandular disc.","Periductal mastitis causes subareolar abscess and fistula, usually in smokers.","Galactoceles are milk cysts of lactation."]}
];
ANIM.lesson({slug:"breast-basics-fibrocystic",audio:1,les:["p-breast"],title:"Breast basics, inflammation and fibrocystic change",
 crumb:"Pathology · Breast",lede:"Start with the terminal duct lobular unit, hormones, and triple assessment, then work through mastitis, abscess, periductal and granulomatous inflammation, and cancer mimics. Finish with fibrocystic change, hyperplasia and atypia risk categories, galactorrhea, and gynecomastia.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>T D L U</td><td>Terminal duct lobular unit; luminal plus myoepithelial layers; most disease starts here.</td></tr>
<tr><td>Triple assessment</td><td>Examination, imaging by age, core biopsy; all three must agree or resample.</td></tr>
<tr><td>Lactational mastitis</td><td>Staphylococcus aureus via cracked nipple plus milk stasis; keep feeding, antibiotic.</td></tr>
<tr><td>Abscess</td><td>Fluctuant pus collection; ultrasound guided drainage and culture.</td></tr>
<tr><td>Periductal mastitis</td><td>Zuska disease; smoking, squamous metaplasia, keratin plugging, areolar fistula.</td></tr>
<tr><td>Granulomatous / fat necrosis</td><td>Both mimic cancer; biopsy and exclude infection or prove oil cyst change.</td></tr>
<tr><td>Fibrocystic change</td><td>Blue dome cysts, apocrine metaplasia, fibrosis, adenosis, sclerosing adenosis.</td></tr>
<tr><td>Hyperplasia risk</td><td>Nonproliferative none; proliferative about double; atypia four to five fold.</td></tr>
<tr><td>Galactorrhea</td><td>Check pregnancy, prolactin, thyroid, dopamine blocking drugs; prolactinoma.</td></tr>
<tr><td>Gynecomastia</td><td>Estrogen over androgen: drugs, cirrhosis, hypogonadism, Klinefelter syndrome.</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Keep emptying.</b> In lactational mastitis, stopping feeding worsens stasis and abscess risk.</div>
<div class="pearl"><b>Atypia is the risk jump.</b> Cysts and apocrine change add no risk; atypia adds four to five fold.</div>
<div class="pearl"><b>Mimics need proof.</b> Fat necrosis, granulomas, duct ectasia, and sclerosing adenosis earn benign labels only after concordant assessment.</div></div>`,quiz:Q,cases:V});
