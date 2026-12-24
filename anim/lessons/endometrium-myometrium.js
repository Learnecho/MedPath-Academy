/* Animated lesson: Endometrium and myometrium (MedPath Pathology). Original content. */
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

S('Uterus layers and cycle','One organ, two very different tissues',
 [['Endometrium',['lines the cavity','basal layer persists','functional layer sheds','bleeding starts here']],
  ['Estrogen then progesterone',['estrogen builds lining','progesterone matures it','withdrawal sheds it','ovulation keeps order']],
  ['Myometrium',['smooth muscle wall','contracts in labour','fibroids arise here','sarcoma arises here']]],
 'Lining bleeds, muscle forms masses',
 ["The uterus has three practical layers for pathology: endometrium lining the cavity, myometrium made of smooth muscle, and outer serosa. The endometrium has a basal layer that persists and a functional layer that grows, matures, and sheds. Most bleeding disorders begin in endometrium, while most mass lesions arise from myometrium.",
  "The first half of the cycle is estrogen driven. Ovarian estrogen makes glands proliferate, stroma expand, and spiral arteries grow, preparing a thick lining. Histology shows tubular glands and mitoses. If estrogen continues without ovulation or progesterone opposition, growth becomes disordered and bleeding risk rises over time in susceptible patients.",
  "After ovulation, progesterone converts proliferative lining into secretory endometrium, with tortuous glands, vacuoles, and decidualized stroma ready for implantation. Without pregnancy, progesterone falls, spiral arteries constrict, tissue becomes ischemic, and the functional layer sheds as menses. Orderly shedding depends on ovulation, hormone withdrawal, and intact basal regeneration."]);

S('Abnormal uterine bleeding','Dysfunctional bleeding is a pattern, not a diagnosis',
 [['Anovulatory bleeding',['no ovulation, no luteum','estrogen unopposed','irregular heavy flow','teens and perimenopause']],
  ['Structural causes',['polyp or fibroid','adenomyosis','hyperplasia or cancer','image and biopsy']],
  ['Other causes',['pregnancy first','thyroid or prolactin','coagulopathy, drugs','infection, cervix lesion']]],
 'Always exclude pregnancy and cancer risk',
 ["Dysfunctional uterine bleeding traditionally meant abnormal bleeding without a structural lesion, most often from anovulation. Without ovulation there is no corpus luteum and no progesterone, so estrogen keeps building a fragile lining. That lining breaks down unevenly, producing irregular, prolonged, or heavy bleeding, classically near menarche and perimenopause.",
  "Modern practice sorts abnormal bleeding into structural and nonstructural causes rather than stopping at dysfunctional. Polyps, adenomyosis, leiomyomas, hyperplasia, and malignancy are structural. Coagulopathy, ovulatory dysfunction, endometrial disorders, medications, and systemic disease are nonstructural. The distinction matters because a fibroid uterus and anovulation need very different treatment.",
  "Age changes the stakes. In adolescents, anovulation and bleeding disorders are common, but pregnancy must still be excluded. In perimenopausal and postmenopausal patients, persistent bleeding demands endometrial sampling because hyperplasia and carcinoma become leading concerns. Postmenopausal bleeding is cancer until proven otherwise, even when atrophy is statistically more common."]);

S('Endometrial hyperplasia','Unopposed estrogen crowds the glands',
 [['Estrogen excess',['obesity, anovulation','estrogen therapy alone','estrogen secreting tumor','long estrogen exposure']],
  ['What pathologists see',['more glands than stroma','crowded back to back','atypia changes risk','PTEN loss is early']],
  ['Why it matters',['precursor to cancer','atypical type highest risk','progestin can reverse','hysterectomy if needed']]],
 'Atypia is the word that changes management',
 ["Endometrial hyperplasia is proliferation of glands relative to stroma from prolonged unopposed estrogen. Obesity converts androgens to estrogen in fat, chronic anovulation removes progesterone, and estrogen therapy without progestin stimulates the lining. The result is a thickened endometrium that bleeds irregularly and may progress along a neoplastic pathway.",
  "Under the microscope, glands become crowded and irregular, with less intervening stroma. The crucial distinction is cytologic atypia, now often called endometrial intraepithelial neoplasia. Loss of P T E N, a tumor suppressor that restrains growth signaling, is an early molecular event in this estrogen driven pathway toward endometrioid carcinoma.",
  "Hyperplasia without atypia often regresses with progestin therapy or correction of anovulation. Atypical hyperplasia carries a substantial risk of coexisting or future carcinoma, so definitive treatment is often hysterectomy when childbearing is complete. Sampling can miss focal cancer, which is why persistent bleeding after treatment needs reassessment."]);

S('Type I endometrial cancer','Type I: estrogen, PTEN and endometrioid',
 [['Patient pattern',['often postmenopausal','obesity, diabetes','nulliparity, anovulation','bleeding brings her in']],
  ['Molecular route',['PTEN loss early','M S I in some tumors','K R A S mutations','low grade endometrioid']],
  ['Lynch link',['mismatch repair defect','younger onset possible','colon cancer family','test tumor, refer genetics']]],
 'Bleeding plus estrogen risk equals biopsy',
 ["Type one endometrial carcinoma is the common endometrioid cancer arising through hyperplasia in an estrogen rich setting. Patients often have obesity, diabetes, hypertension, nulliparity, or chronic anovulation. Because bleeding occurs early while tumor is still confined to uterus, prognosis is often favorable when disease is detected and treated promptly.",
  "Molecularly, type one tumors show P T E N loss, K R A S mutation, and sometimes microsatellite instability from mismatch repair failure. Histology resembles endometrial glands, usually low grade, invading myometrium to varying depth. Depth of invasion, grade, lymphovascular invasion, and stage guide surgery and adjuvant therapy decisions.",
  "Lynch syndrome links endometrial and colorectal cancer through inherited mismatch repair gene defects. Endometrial cancer may be the sentinel cancer, sometimes before colon cancer and at younger age. Tumor testing for mismatch repair proteins, followed by germline referral when indicated, protects the patient and relatives through surveillance and prevention."]);

S('Type II serous carcinoma','Type II: p53, atrophy and aggression',
 [['Different soil',['older, thinner patient','atrophic endometrium','no hyperplasia pathway','estrogen not the driver']],
  ['Serous carcinoma',['p53 mutation hallmark','high grade nuclei','papillary architecture','spreads early, peritoneum']],
  ['Clinical warning',['small tumor, big risk','positive washings possible','needs full staging','do not be reassured']]],
 'Serous cancer behaves badly even when small',
 ["Type two endometrial carcinoma arises in atrophic endometrium of older patients, without the obesity and hyperplasia background of type one. Serous carcinoma is the prototype, with clear cell carcinoma in the same high grade family. These tumors are less common but account for a disproportionate share of deaths from endometrial cancer.",
  "The hallmark mutation is in p 53, producing markedly atypical nuclei, papillary growth, and high proliferative activity. A precursor called serous endometrial intraepithelial carcinoma can shed cells into the peritoneum even before deep invasion. That biology explains extrauterine spread from a tumor that looks deceptively tiny in the uterus.",
  "Clinically, any postmenopausal bleeding still needs tissue diagnosis, because imaging cannot separate atrophy, polyp, type one cancer, and serous cancer reliably. Serous histology triggers careful surgical staging and often chemotherapy. The board trap is assuming every endometrial cancer is estrogen driven; p 53 driven serous cancer is not."]);

SC.push(CHECK(1,[
 ['Unopposed estrogen precursor?','Atypical hyperplasia, PTEN loss',"Checkpoint one. Pause and answer. First: what precursor follows unopposed estrogen, and which gene is lost early? The answer: atypical hyperplasia, or endometrial intraepithelial neoplasia, with P T E N loss. Estrogen builds crowded glands, atypia marks neoplastic risk, and sampling may miss coexisting carcinoma nearby."],
 ['Serous carcinoma hallmark?','p53 mutation, atrophic lining',"Second: which mutation defines serous endometrial carcinoma, and in what background lining does it arise? The answer: p 53 mutation in atrophic endometrium. Unlike estrogen driven type one cancer, serous tumors are high grade, spread early to peritoneum, and remain dangerous even when apparently small."],
 ['Lynch syndrome clue?','Endometrial plus colon cancer',"Third: a younger patient has endometrial cancer and relatives with colon cancer. What syndrome should you consider? The answer: Lynch syndrome, from inherited mismatch repair defects. Test the tumor for mismatch repair loss and refer for germline evaluation, because surveillance can prevent cancers in relatives."]]));

S('Endometriosis basics','Endometrial tissue living outside the uterus',
 [['Definition',['glands plus stroma outside','ovary, peritoneum, bowel','responds to hormones','bleeds with each cycle']],
  ['Chocolate cyst',['ovarian endometrioma','old blood, brown fluid','repeated bleeding inside','can damage ovarian reserve']],
  ['Why it hurts',['inflammation, prostaglandins','adhesions tether organs','deep dyspareunia','pain before and during menses']]],
 'Cyclic pain plus infertility suggests endometriosis',
 ["Endometriosis is endometrial glands and stroma outside the uterus, most often on ovaries, pelvic peritoneum, uterosacral ligaments, bowel, and bladder. The ectopic tissue responds to ovarian hormones, proliferates, and bleeds cyclically into enclosed spaces. Repeated bleeding and inflammation produce fibrosis, adhesions, and pain that often worsens around menstruation.",
  "An ovarian endometrioma is a cyst filled with old degraded blood, giving thick brown chocolate like fluid. Repeated hemorrhage into the cyst wall, iron, and inflammation can injure surrounding ovarian cortex and reduce reserve. Imaging may suggest it, but tissue diagnosis and exclusion of malignancy matter when features are atypical.",
  "Pain comes from inflammatory mediators, prostaglandins, nerve involvement, and adhesions fixing pelvic organs. Patients describe dysmenorrhea, deep dyspareunia, dyschezia, and chronic pelvic pain. Pain severity correlates poorly with visible disease burden, so a normal examination or modest imaging findings do not exclude clinically important endometriosis."]);

S('Endometriosis and infertility','How endometriosis blocks conception',
 [['Mechanisms',['adhesions distort tubes','inflammatory fluid toxic','impaired egg pickup','altered implantation']],
  ['Theories',['retrograde menstruation','coelomic metaplasia','lymphatic spread','stem cell seeding']],
  ['Management logic',['suppress hormones for pain','surgery for anatomy','fertility treatment referral','pregnancy not a cure']]],
 'Treat pain and fertility as separate goals',
 ["Endometriosis causes infertility through several overlapping mechanisms. Adhesions distort tubo ovarian anatomy and prevent egg pickup, inflammatory peritoneal fluid impairs sperm, egg, and embryo function, endometriomas reduce ovarian reserve, and altered endometrial receptivity may hinder implantation. Even minimal disease can matter when couples have been trying unsuccessfully.",
  "Retrograde menstruation, where menstrual tissue refluxes through fallopian tubes, is the classic theory, but most women have some reflux and only some develop disease. Immune clearance, genetics, coelomic metaplasia, lymphatic spread, and stem cells likely contribute. No single theory explains ovarian, deep infiltrating, and distant lesions completely.",
  "Management separates pain control from fertility goals. Hormonal suppression with combined contraceptives, progestins, or gonadotropin releasing hormone analogues eases pain but prevents conception while used. Surgery can restore anatomy and remove endometriomas, balanced against ovarian reserve loss. Persistent infertility often needs assisted reproduction rather than repeated operations."]);

S('Adenomyosis','Endometrium buried inside the muscle wall',
 [['Definition',['glands and stroma in muscle','basal layer invades down','globular enlarged uterus','not a discrete tumor']],
  ['Symptoms',['heavy menstrual bleeding','severe dysmenorrhea','tender boggy uterus','often parous, forty plus']],
  ['Versus fibroid',['diffuse, ill defined','no capsule to shell out','M R I helps separate','hysterectomy definitive']]],
 'Adenomyosis is endometriosis inside the wall',
 ["Adenomyosis is endometrial glands and stroma deep within myometrium, surrounded by reactive smooth muscle hypertrophy. The basal endometrium appears to invaginate downward, so disease is diffuse rather than a discrete encapsulated mass. The uterus becomes globular, enlarged, and tender, sometimes described as boggy on examination during menstruation.",
  "Patients typically present in their forties with heavy menstrual bleeding and progressive dysmenorrhea, often after childbirth. Ectopic glands bleed within muscle, increasing uterine size and contractile pain, while enlarged surface area and abnormal contractility worsen blood loss. Adenomyosis frequently coexists with fibroids and endometriosis, complicating attribution.",
  "Distinguishing adenomyosis from leiomyoma matters for treatment. Fibroids are discrete whorled masses that can be enucleated, whereas adenomyosis blends into muscle without a surgical plane. Ultrasound and M R I can suggest junctional zone thickening. Hormonal therapy helps some patients, but hysterectomy is definitive when symptoms are severe."]);

S('Leiomyoma: fibroids','Fibroids: benign muscle tumors, real symptoms',
 [['What they are',['benign smooth muscle tumor','whorled, firm, pale','estrogen and progesterone','M E D 12 mutations common']],
  ['Locations matter',['submucosal bleeds most','intramural distorts cavity','subserosal causes pressure','pedunculated can twist']],
  ['Complications',['iron deficiency anemia','infertility, miscarriage','urinary frequency','red degeneration in pregnancy']]],
 'Location predicts symptoms better than size',
 ["Leiomyomas, called fibroids, are benign clonal smooth muscle tumors of myometrium and the commonest uterine tumors. They are firm, whorled, pale masses that grow during reproductive years under estrogen and progesterone, then often shrink after menopause. Many are incidental, but location determines whether they cause bleeding, pressure, or infertility.",
  "Submucosal fibroids projecting into the cavity cause heavy bleeding and implantation problems even when small. Intramural fibroids distort the uterus and increase bleeding, while subserosal fibroids cause pressure on bladder or bowel. Pedunculated fibroids can tort, and rapid growth after menopause should prompt reconsideration of another diagnosis.",
  "Complications include iron deficiency anemia from chronic blood loss, urinary frequency, constipation, infertility, miscarriage, and preterm labour. In pregnancy, red degeneration from hemorrhagic infarction causes acute pain and low grade fever. Fibroids do not transform into leiomyosarcoma; sarcoma arises separately, a distinction patients often need explained clearly."]);

S('Leiomyosarcoma','Leiomyosarcoma: the malignant muscle tumor',
 [['Red flags',['postmenopausal growth','rapid enlargement','pain, bleeding, mass','necrosis on imaging']],
  ['Pathology triad',['high mitotic rate','tumor cell necrosis','marked nuclear atypia','infiltrative margins']],
  ['Versus fibroid',['solitary, soft, fleshy','hemorrhage and necrosis','spreads to lungs','poor prognosis overall']]],
 'A growing postmenopausal mass is not just a fibroid',
 ["Leiomyosarcoma is a malignant smooth muscle tumor, usually arising de novo rather than from a benign fibroid. It typically presents around or after menopause with bleeding, pain, and an enlarging pelvic mass. Rapid growth alone does not prove sarcoma, but growth after menopause, when fibroids should regress, is concerning.",
  "Pathologists diagnose leiomyosarcoma using a combination of diffuse moderate to severe atypia, high mitotic activity, and coagulative tumor cell necrosis. No single feature is enough in isolation. Tumors are often solitary, soft, fleshy, hemorrhagic, and necrotic, unlike the firm whorled cut surface of ordinary leiomyoma.",
  "Leiomyosarcoma spreads hematogenously, especially to lungs, and has a poor prognosis despite surgery. Morcellation of an unsuspected sarcoma can disseminate disease, which changed surgical practice for presumed fibroids. The key contrast is benign fibroids are common and hormone responsive, while leiomyosarcoma is uncommon, autonomous, and aggressive."]);

SC.push(CHECK(2,[
 ['Chocolate cyst means what?','Ovarian endometrioma',"Checkpoint two. Pause and answer. First: what is a chocolate cyst, and why does it form? The answer: an ovarian endometrioma filled with old blood from repeated cyclic bleeding of ectopic endometrial tissue. It can cause pain, adhesions, infertility, and loss of ovarian reserve over time."],
 ['Adenomyosis versus fibroid?','Diffuse muscle invasion, no capsule',"Second: how does adenomyosis differ from a fibroid on pathology and surgery? The answer: adenomyosis is diffuse glands and stroma buried in myometrium without a capsule, while a leiomyoma is a discrete whorled smooth muscle mass. That is why adenomyosis cannot simply be shelled out."],
 ['Fibroid becomes sarcoma?','No, leiomyosarcoma is de novo',"Third: do benign fibroids transform into leiomyosarcoma? The answer: no, leiomyosarcoma generally arises de novo as a separate malignant smooth muscle tumor. Postmenopausal growth, necrosis, atypia, and high mitotic rate raise concern, and hematogenous spread to lung drives its poor prognosis despite complete surgical removal and adjuvant treatment in many cases."]]));

S('Endometrial polyps','Polyps: focal overgrowth, focal bleeding',
 [['What they are',['focal endometrial overgrowth','glands, stroma, vessels','single or multiple','sessile or pedunculated']],
  ['Presentation',['intermenstrual bleeding','postmenopausal bleeding','infertility sometimes','often incidental finding']],
  ['Cancer risk',['usually benign','risk rises after menopause','tamoxifen association','remove and examine tissue']]],
 'A polyp is a tissue diagnosis, not a guess',
 ["An endometrial polyp is a focal overgrowth of endometrial glands, stroma, and blood vessels projecting into the cavity. Polyps may be single or multiple, sessile or pedunculated, and range from millimeters to several centimeters. They are common, increase with age, and are associated with estrogen exposure and tamoxifen therapy.",
  "Polyps cause intermenstrual bleeding, heavy periods, postmenopausal bleeding, or infertility by disrupting the cavity surface and implantation. Many are found incidentally on ultrasound as a focal echogenic mass, sometimes with a feeding vessel. Blind sampling can miss a polyp, so hysteroscopy with directed removal gives both diagnosis and treatment.",
  "Most polyps are benign, but hyperplasia or carcinoma can arise within a polyp, especially after menopause or with bleeding, larger size, and tamoxifen use. That is why removed tissue goes to pathology rather than being discarded. A benign polyp explains bleeding only after malignancy in the polyp is excluded."]);

S('Asherman syndrome','Asherman: scarred cavity, absent periods',
 [['Cause',['curettage after pregnancy','postpartum or post abortion','infection worsens scarring','basal layer destroyed']],
  ['Presentation',['amenorrhea or light flow','infertility, miscarriage','cyclic pain if blocked','normal hormones']],
  ['Diagnosis and care',['hysteroscopy sees adhesions','cut adhesions carefully','estrogen to regrow lining','prevent recurrence']]],
 'No lining left means no period to shed',
 ["Asherman syndrome is intrauterine adhesions scarring the endometrial cavity, classically after vigorous curettage of a recently pregnant uterus, following delivery or miscarriage. The basal layer that regenerates lining is destroyed, and opposing walls fuse with fibrous bands. Infection and repeated instrumentation increase risk and severity of adhesion formation.",
  "Patients develop amenorrhea or very light periods despite normal ovarian hormones, plus infertility and recurrent miscarriage because embryos cannot implant on scar. If outflow is obstructed while some lining remains, cyclic pelvic pain occurs. The history of instrumentation followed by absent menses is the classic clinical clue.",
  "Hysteroscopy directly visualizes adhesions and allows adhesiolysis, followed by estrogen therapy and sometimes a temporary barrier to prevent re adhesion. Outcomes depend on how much healthy basal endometrium remains. Prevention matters most: gentle technique, avoiding unnecessary curettage, and treating infection protect future fertility and menstrual function."]);

SC.push({title:'Type I versus type II cancer',steps:[
 "Compare the two endometrial cancer pathways side by side. Type one is estrogen driven, endometrioid, P T E N related, and preceded by atypical hyperplasia. Type two is p 53 driven, serous, arises in atrophy, and spreads early. Same organ and same presenting bleeding, but biology and prognosis differ sharply.",
 "Notice the patient patterns. Obesity, diabetes, anovulation, and nulliparity point toward type one, while an older thinner patient with atrophic lining raises concern for serous carcinoma. Lynch syndrome sits mainly in the mismatch repair route, reminding you to ask about colon cancer and test tumors for repair protein loss.",
 "The practical lesson is that bleeding pattern alone cannot assign type or risk. Tissue diagnosis, histologic type, grade, invasion, and molecular features drive staging and therapy. Reassurance based on small size is unsafe in serous cancer, whereas many low grade endometrioid cancers are cured by surgery alone."],
 html:()=>TABLE('Endometrial cancer: two pathways',['Feature','Type I endometrioid','Type II serous'],
  [['Background','Hyperplasia, estrogen','Atrophic endometrium',0],['Patient','Obesity, diabetes','Older, often thin',0],
   ['Key gene','PTEN loss, MSI, KRAS','p53 mutation',1],['Histology','Gland forming, low grade','Papillary, high grade',1],
   ['Spread','Usually uterus confined','Early peritoneal spread',2],['Prognosis','Often favorable','Poor, aggressive',2]],
  'Same bleeding, very different biology')});

SC.push({title:'Summary: uterus at a glance',steps:[
 "Summarize the uterus as lining plus muscle. Endometrial diseases bleed: anovulation, hyperplasia, polyps, and carcinoma, with estrogen and P T E N on one pathway and p 53 serous cancer on the other. Postmenopausal bleeding always earns tissue sampling, and Lynch syndrome links endometrial cancer to colon cancer families.",
 "Ectopic endometrium explains pain and infertility. Endometriosis outside the uterus forms chocolate cysts, adhesions, and inflammatory infertility, while adenomyosis buries glands inside myometrium causing heavy painful periods and a globular uterus. Asherman syndrome is the opposite problem: scar replaces lining, so periods vanish despite normal hormones.",
 "Myometrial masses complete the picture. Leiomyomas are common benign hormone responsive fibroids whose location predicts bleeding or pressure, and they do not become sarcoma. Leiomyosarcoma is a separate de novo malignancy with atypia, mitoses, necrosis, and lung spread. Location, hormones, and histology separate nearly every diagnosis here."],
 html:()=>TABLE('Endometrium and myometrium at a glance',['Piece','Mechanism','Clue'],
  [['Hyperplasia','Unopposed estrogen, PTEN','Atypia raises cancer risk',0],['Endometrial cancer','Type I PTEN, type II p53','Postmenopausal bleeding',0],
   ['Endometriosis','Ectopic glands bleed','Chocolate cyst, infertility',1],['Adenomyosis','Glands inside muscle','Heavy, painful, globular',1],
   ['Leiomyoma','Benign muscle tumor','Location predicts symptoms',2],['Leiomyosarcoma','De novo malignant muscle','Atypia, mitoses, necrosis',2]],
  'Lining bleeds, ectopic tissue hurts, muscle masses')});

const Q=[
 {q:"A 52-year-old with obesity and chronic anovulation has irregular heavy bleeding. Biopsy shows crowded glands with cytologic atypia and PTEN loss. This lesion is best classified as:",o:["Atypical endometrial hyperplasia, a precursor of endometrioid carcinoma","Serous endometrial intraepithelial carcinoma","A benign endometrial polyp without malignant potential","Adenomyosis of the myometrium","Leiomyosarcoma"],a:0,w:"Unopposed estrogen with crowded atypical glands and PTEN loss is atypical hyperplasia / endometrial intraepithelial neoplasia, the precursor of type I endometrioid carcinoma."},
 {q:"Which molecular alteration is the hallmark of serous endometrial carcinoma arising in atrophic endometrium?",o:["TP53 mutation","PTEN loss alone","MED12 mutation","BRCA1 germline mutation","KRAS mutation alone"],a:0,w:"Serous carcinoma is a p53-driven, high-grade type II cancer of atrophic endometrium, unlike estrogen/PTEN-driven type I tumors."},
 {q:"A 44-year-old has endometrial carcinoma; her father and brother had colorectal cancer before age 50. Tumor shows loss of MLH1 and PMS2. The underlying syndrome is:",o:["Lynch syndrome","Li-Fraumeni syndrome","Peutz-Jeghers syndrome","Familial adenomatous polyposis","Cowden syndrome"],a:0,w:"Endometrial plus early colorectal cancer with mismatch repair loss indicates Lynch syndrome; tumor testing should prompt germline referral."},
 {q:"An ovarian cyst filled with thick brown old blood in a woman with dysmenorrhea and infertility is most likely:",o:["An endometrioma","A mature cystic teratoma","A corpus luteum cyst","A serous cystadenoma","A tubo-ovarian abscess"],a:0,w:"Repeated bleeding of ectopic endometrial tissue in the ovary forms a chocolate cyst, or endometrioma, associated with pain and infertility."},
 {q:"A 45-year-old parous woman has heavy painful periods and a diffusely enlarged globular tender uterus. Histology shows endometrial glands and stroma deep in myometrium with muscle hypertrophy. Diagnosis:",o:["Adenomyosis","Leiomyoma","Endometrial polyp","Asherman syndrome","Endometriosis of the ovary"],a:0,w:"Endometrial tissue buried within myometrium without a discrete capsule is adenomyosis, causing heavy bleeding, dysmenorrhea, and a globular uterus."},
 {q:"Which fibroid location most typically causes heavy menstrual bleeding and implantation failure even when small?",o:["Submucosal","Subserosal","Pedunculated subserosal","Broad ligament","Cervical"],a:0,w:"Submucosal leiomyomas project into the cavity, disrupting endometrium and implantation, so they bleed and impair fertility disproportionately to size."},
 {q:"A postmenopausal woman has a rapidly enlarging uterine mass. Pathology shows diffuse severe atypia, high mitotic rate, and coagulative tumor cell necrosis. This is:",o:["Leiomyosarcoma arising de novo","A benign leiomyoma undergoing malignant transformation","Red degeneration of a fibroid","Atypical hyperplasia","A cellular leiomyoma, always benign"],a:0,w:"Atypia, brisk mitoses, and tumor cell necrosis define leiomyosarcoma, which arises de novo rather than by transformation of a fibroid."},
 {q:"A 68-year-old on tamoxifen has postmenopausal bleeding and a focal intrauterine mass with a feeding vessel. The most appropriate next step is:",o:["Hysteroscopy with polypectomy and histology","Reassurance because polyps are always benign","Estrogen therapy","Blind reassurance after normal examination","Antibiotics"],a:0,w:"A probable endometrial polyp with postmenopausal bleeding needs directed removal and pathology because hyperplasia or carcinoma can arise within polyps."},
 {q:"Amenorrhea and infertility follow vigorous curettage after miscarriage, with normal ovarian hormones. Hysteroscopy is expected to show:",o:["Intrauterine adhesions of Asherman syndrome","A submucosal fibroid","Serous carcinoma","An endometrioma","Adenomyosis"],a:0,w:"Curettage of a recently pregnant uterus can destroy basal endometrium and scar the cavity, causing Asherman syndrome with amenorrhea despite normal hormones."},
 {q:"The commonest cause of dysfunctional uterine bleeding at the extremes of reproductive life is:",o:["Anovulation with unopposed estrogen","Leiomyosarcoma","Serous carcinoma","Asherman syndrome","Endometrioma"],a:0,w:"Near menarche and perimenopause, anovulatory cycles leave estrogen unopposed by progesterone, producing irregular breakdown bleeding."}
];
const V=[
 {t:"Postmenopausal bleeding with obesity",s:"A 61-year-old with obesity, diabetes, and nulliparity reports three months of postmenopausal bleeding. Ultrasound shows a thickened endometrium. Biopsy shows low-grade gland-forming carcinoma resembling endometrium, with PTEN loss.",q:"What is the best classification and pathway?",o:["Type I endometrioid carcinoma, estrogen and PTEN driven","Type II serous carcinoma, p53 driven in atrophy","Leiomyosarcoma of myometrium","Benign polyp with no cancer risk","Adenomyosis"],a:0,
  w:["Correct: obesity, estrogen excess, hyperplasia pathway, endometrioid histology, and PTEN loss define type I carcinoma.","Serous cancer is high grade, p53 driven, and arises in atrophy, usually in older thinner patients.","Leiomyosarcoma is a myometrial smooth muscle malignancy, not a gland-forming endometrial tumor.","A polyp would not show invasive gland-forming carcinoma on biopsy.","Adenomyosis is benign glands in muscle causing heavy painful periods, not postmenopausal carcinoma."]},
 {t:"Pain, infertility and a chocolate cyst",s:"A 32-year-old has severe dysmenorrhea, deep dyspareunia, and two years of infertility. Imaging shows a 5 cm ovarian cyst with homogeneous brown-appearing contents and pelvic adhesions.",q:"What is the most likely diagnosis and mechanism of infertility?",o:["Endometriosis with endometrioma; adhesions and inflammation impair egg pickup and implantation","Asherman syndrome; scarred cavity prevents shedding","Subserosal fibroid; pressure on bladder","Serous carcinoma; peritoneal spread","Adenomyosis; glands buried in myometrium"],a:0,
  w:["Correct: chocolate cyst, cyclic pain, dyspareunia, adhesions, and infertility are classic for endometriosis.","Asherman causes amenorrhea after curettage, not an ovarian chocolate cyst.","A subserosal fibroid causes pressure symptoms and would be a uterine muscle mass.","Serous carcinoma presents with postmenopausal bleeding and high-grade malignancy, not this picture.","Adenomyosis causes heavy painful periods and a globular uterus, not an ovarian cyst."]},
 {t:"Heavy periods and a globular uterus",s:"A 46-year-old with three children has progressively heavy, painful periods. Examination finds a diffusely enlarged, tender, globular uterus without a discrete mass. MRI shows thickened junctional zone.",q:"What is the most likely diagnosis?",o:["Adenomyosis","Submucosal leiomyoma","Endometrial polyp","Leiomyosarcoma","Asherman syndrome"],a:0,
  w:["Correct: parous, heavy painful periods, globular tender uterus, and junctional zone thickening indicate adenomyosis.","A fibroid is a discrete whorled mass, not diffuse junctional zone disease.","A polyp is a focal cavity lesion causing intermenstrual bleeding, not diffuse uterine enlargement.","Leiomyosarcoma is a malignant mass with necrosis, usually postmenopausal, not diffuse tender enlargement.","Asherman causes light or absent periods after curettage, the opposite presentation."]},
 {t:"No periods after curettage",s:"A 29-year-old had curettage for retained products after miscarriage. Since then she has amenorrhea and cannot conceive, though hormone levels are normal and she has cyclic pelvic discomfort.",q:"What is the diagnosis and definitive diagnostic test?",o:["Asherman syndrome; hysteroscopy showing intrauterine adhesions","Anovulation; progesterone challenge only","Endometriosis; ovarian cyst aspiration","Hyperplasia; endometrial thickness on ultrasound","Fibroids; pelvic examination alone"],a:0,
  w:["Correct: post-curettage amenorrhea with normal hormones is Asherman syndrome, confirmed and treated by hysteroscopy.","Normal hormones and the curettage history point away from anovulation as the main cause.","Endometriosis causes pain and infertility but not amenorrhea after curettage.","Hyperplasia causes irregular heavy bleeding, not absent periods after instrumentation.","Fibroids cause heavy bleeding and masses, not post-curettage amenorrhea."]}
];
ANIM.lesson({slug:"endometrium-myometrium",audio:1,les:["p-uterus","p-menstrual"],title:"Endometrium and myometrium",
 crumb:"Pathology · Female genital and gestational",lede:"How the endometrium bleeds, overgrows, and becomes cancer through estrogen-PTEN and p53 pathways, and how ectopic endometrium, polyps, scarring, fibroids, and leiomyosarcoma each produce their distinctive clinical picture.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Dysfunctional bleeding</td><td>Usually anovulation with unopposed estrogen; exclude pregnancy, structural lesions, and cancer by age</td></tr>
<tr><td>Hyperplasia</td><td>Unopposed estrogen, crowded glands, PTEN loss; atypia marks high cancer risk</td></tr>
<tr><td>Type I carcinoma</td><td>Endometrioid, estrogen driven, PTEN/MSI/KRAS, often obesity and bleeding early</td></tr>
<tr><td>Type II serous</td><td>p53 driven in atrophic lining, high grade, early peritoneal spread, poor prognosis</td></tr>
<tr><td>Lynch syndrome</td><td>Mismatch repair defect linking endometrial and colorectal cancer; test tumor, refer genetics</td></tr>
<tr><td>Endometriosis</td><td>Ectopic glands bleed cyclically; chocolate cyst, adhesions, pain, infertility</td></tr>
<tr><td>Adenomyosis</td><td>Glands buried in myometrium; heavy painful periods, globular tender uterus, no capsule</td></tr>
<tr><td>Leiomyoma</td><td>Benign hormone-responsive fibroid; location predicts bleeding, pressure, or infertility</td></tr>
<tr><td>Leiomyosarcoma</td><td>De novo malignant muscle tumor; atypia, mitoses, necrosis, lung spread</td></tr>
<tr><td>Polyp and Asherman</td><td>Polyp is focal overgrowth needing histology; Asherman is scarred cavity with amenorrhea</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Postmenopausal bleeding</b> always needs tissue diagnosis, whatever imaging suggests.</div>
<div class="pearl"><b>Fibroids do not become sarcoma</b> — leiomyosarcoma arises de novo, so postmenopausal growth is a red flag.</div>
<div class="pearl"><b>Location is destiny</b> — submucosal fibroids bleed, ectopic endometrium hurts, scarred endometrium stops periods.</div></div>`,quiz:Q,cases:V});
