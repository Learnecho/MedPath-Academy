/* Animated lesson: Ovarian cysts and tumors (MedPath Pathology). Original content. */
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

S('Functional cysts','Most simple cysts are the cycle, exaggerated',
 [['Follicular cyst',['Unruptured follicle','Clear serous fluid','Thin wall, one chamber','Often resolves alone']],
  ['Theca lutein cysts',['High hCG drive','Often both ovaries','Many luteinized cysts','Mole or multiples']],
  ['Corpus luteum cyst',['After ovulation','May bleed inside','Pain, delayed period','Rupture can mimic ectopic']]],
 'Functional cysts follow hormones, not true neoplasia',
 ["A follicular cyst forms when a dominant follicle fails to rupture and keeps filling with clear fluid under hormonal stimulation. It is usually a single thin walled chamber in a reproductive age woman, may cause dull pelvic pain or menstrual irregularity, and often shrinks without treatment over several cycles.",
  "Theca lutein cysts are different because strong stimulation by human chorionic gonadotropin luteinizes many follicles at once. They are often bilateral and multilocular, appearing with a hydatidiform mole, choriocarcinoma, multiple gestation, or fertility treatment. Removing the hormonal source usually lets both ovaries settle back toward normal size.",
  "A corpus luteum cyst persists after ovulation and may fill with blood, producing sharper pain and a delayed period. Rupture can spill blood into the peritoneum and imitate a ruptured ectopic pregnancy, so pregnancy testing and ultrasound matter. Most uncomplicated functional cysts need observation rather than immediate surgery."]);

S('PCOS','PCOS: many small follicles, no dominant one',
 [['Core pattern',['Oligo-ovulation','Hyperandrogenism','Polycystic ovaries','Two of three features']],
  ['Mechanism',['Insulin resistance','High LH drive','Theca androgen excess','Follicles arrest early']],
  ['Consequences',['Infertility, acne','Hirsutism, weight gain','Diabetes, lipids','Endometrial hyperplasia']]],
 'PCOS is endocrine first, ovarian picture second',
 ["Polycystic ovary syndrome, or P C O S, combines infrequent ovulation, excess androgen effect, and ovaries crowded with small arrested follicles. No single feature is required in every patient, and other causes of androgen excess or missed periods must be excluded before the diagnosis is accepted with confidence.",
  "Insulin resistance and increased luteinizing hormone signaling push theca cells to make more androgens, while follicles stall before one becomes dominant. The ovary therefore shows many peripheral small cystic follicles around denser stroma, a pearl necklace pattern on ultrasound, rather than one large true tumor growing unchecked.",
  "Clinically, patients may have irregular periods, infertility, acne, hirsutism, and weight gain, with higher long term risk of type two diabetes and cardiovascular disease. Chronic anovulation also leaves estrogen unopposed by progesterone, raising endometrial hyperplasia risk, so cycle control and metabolic screening are both important parts of care."]);

S('Serous tumors','Serous tumors: fallopian tube-like lining',
 [['Benign serous',['Cystadenoma','Clear watery fluid','Thin wall, smooth','Often one side']],
  ['High-grade serous',['Most lethal type','TP53 mutation','Often tubal origin','Psammoma bodies']],
  ['Spread pattern',['Peritoneal seeding','Ascites, omental cake','CA-125 often raised','Late presentation']]],
 'High-grade serous cancer hides, then seeds the abdomen',
 ["Surface epithelial tumors arise from modified peritoneum covering the ovary and are classified by the lining they resemble. Serous tumors imitate fallopian tube epithelium, contain clear watery fluid when benign, and form cystadenomas with smooth thin walls. Benign lesions are common and usually confined to one ovary.",
  "High grade serous carcinoma is the most common and lethal ovarian cancer, strongly linked to T P fifty three mutation and often beginning in the fimbriated end of the fallopian tube. Under the microscope, crowded malignant glands may contain psammoma bodies, which are laminated round calcifications within tumor papillae.",
  "Because early symptoms are vague bloating, fullness, or urinary frequency, many patients present after peritoneal spread has already occurred. Tumor implants stud the omentum and bowel serosa, ascites accumulates, and C A one twenty five is often elevated, although that marker is neither perfectly sensitive nor specific."]);

S('Mucinous and Brenner','Mucinous giants and transitional Brenner nests',
 [['Mucinous tumors',['Huge multilocular cyst','Thick gelatinous mucin','Goblet cells present','Rule out GI primary']],
  ['Brenner tumor',['Transitional-like nests','Coffee-bean nuclei','Dense fibrous stroma','Usually benign, solid']],
  ['Key trap',['Mucinous cancer rare','Appendix or gut source','Bilateral favors spread','Pseudomyxoma concern']]],
 'A mucinous ovary demands a search for another primary',
 ["Mucinous cystadenomas can become enormous, filling the abdomen with many compartments of thick gelatinous mucin produced by intestinal type goblet cells. Their sheer size causes pressure, distension, and torsion risk, yet most are benign. Malignant mucinous tumors are less common and require careful sampling for invasion.",
  "Brenner tumors look entirely different, forming firm solid masses of transitional type epithelial nests embedded in dense fibrous stroma. Their nuclei often show a longitudinal groove, described as coffee bean nuclei. Most Brenner tumors are benign and incidental, sometimes found beside a mucinous cystadenoma in the same ovary.",
  "The important trap is metastasis: a mucinous tumor in both ovaries, especially with surface involvement, often comes from appendix, colon, stomach, or pancreas rather than starting in the ovary. Rupture of mucinous neoplasms can also contribute to pseudomyxoma peritonei, where gelatinous mucin progressively fills the abdominal cavity."]);

S('Endometrioid clear cell','Endometriosis-linked cancers: two distinct faces',
 [['Endometrioid',['Resembles endometrium','Linked to endometriosis','PTEN, ARID1A changes','Often lower stage']],
  ['Clear cell',['Clear glycogen cells','Hobnail nuclei','Also endometriosis-linked','Chemo resistant']],
  ['Shared clue',['Chocolate cyst history','Endometrioma precursor','Atypical endometriosis','Pain plus mass']]],
 'Endometriosis can seed endometrioid and clear cell cancer',
 ["Endometrioid carcinoma resembles glands of the uterine lining and frequently arises in association with endometriosis or an endometrioma. Loss of P T E N and changes in A R I D one A are characteristic molecular events. It may coexist with endometrial carcinoma, so the uterus also needs assessment.",
  "Clear cell carcinoma also grows from endometriosis in many cases, but its cells look pale because abundant glycogen washes out during processing. Nuclei bulge into gland lumens like hobnails on a boot. Despite often presenting at lower stage, clear cell tumors respond poorly to standard platinum chemotherapy.",
  "The shared clinical clue is a long history of pelvic pain, infertility, or a chocolate cyst that changes behavior, enlarges after menopause, or develops solid mural nodules. Atypical endometriosis can be the bridge between benign ectopic endometrium and carcinoma, which is why suspicious endometriomas deserve complete pathologic examination."]);

SC.push(CHECK(1,[
 ['Bilateral theca lutein cysts suggest?','Very high hCG stimulation',"Checkpoint one. Pause and answer. First: bilateral multilocular theca lutein cysts in a patient with a molar pregnancy suggest what underlying drive? Think about the hormone stimulating many follicles at once. The answer: very high human chorionic gonadotropin stimulation, which usually settles when the source is removed."],
 ['Psammoma bodies in ovarian cancer?','High-grade serous carcinoma',"Second: laminated calcifications called psammoma bodies within crowded malignant papillae point toward which ovarian cancer? Recall the fallopian tube like lining and early peritoneal seeding pattern. The answer: high grade serous carcinoma, the common lethal type strongly associated with T P fifty three mutation and tubal origin."],
 ['Bilateral mucinous ovarian tumors?','Think GI metastasis first',"Third: mucinous tumors involving both ovaries should make you think of what possibility before calling them primary ovarian cancers? Consider appendix, colon, stomach, and pancreas as sources. The answer: metastasis from a gastrointestinal primary, especially when tumors are bilateral, smaller, or involve the ovarian surface."]]));

S('Borderline and BRCA','Borderline is not benign, and BRCA changes risk',
 [['Borderline tumor',['Atypical proliferation','No destructive invasion','Younger patients','Implants can occur']],
  ['BRCA1 and BRCA2',['Inherited repair defect','Breast and ovary risk','High-grade serous type','Risk-reducing surgery']],
  ['Other risk clues',['Nulliparity, late births','Endometriosis link','Lynch syndrome','Oral contraceptives protect']]],
 'Borderline lacks invasion; BRCA lacks DNA repair',
 ["Borderline tumors, also called tumors of low malignant potential, show epithelial proliferation and atypia without destructive stromal invasion. They tend to affect younger women than frank carcinoma and carry a much better prognosis, yet they can recur or form peritoneal implants, so they are not simply dismissed as benign.",
  "Inherited B R C A one and B R C A two mutations cripple homologous recombination repair of double stranded D N A breaks. Carriers face high lifetime risk of breast cancer and high grade serous ovarian or tubal carcinoma. Risk reducing removal of tubes and ovaries is offered after childbearing.",
  "Other clues include nulliparity, early menarche, late menopause, endometriosis for certain subtypes, and Lynch syndrome for endometrioid tumors. Pregnancy, breastfeeding, tubal ligation, and combined oral contraceptives reduce risk by reducing ovulatory cycles or tubal exposure. Family history therefore changes screening, genetic testing, and prevention decisions substantially."]);

S('Teratoma','Mature teratoma: tissues from all three layers',
 [['Mature cystic teratoma',['Dermoid cyst','Hair, sebum, teeth','Ectoderm predominates','Young women, torsion']],
  ['Immature teratoma',['Neuroectoderm present','Grades by amount','Malignant behavior','Children, adolescents']],
  ['Complications',['Torsion most common','Rupture, chemical pain','Anti-NMDA encephalitis','Squamous cancer rare']]],
 'Hair and teeth mean teratoma until proven otherwise',
 ["A mature cystic teratoma, or dermoid cyst, is a germ cell tumor containing mature tissues from multiple germ layers, especially skin, hair, sebaceous material, cartilage, and sometimes teeth. It is the most common ovarian germ cell tumor and typically affects young women, often as an incidental adnexal mass.",
  "An immature teratoma contains embryonic tissue, most importantly immature neuroectoderm resembling fetal brain, and grading depends on how much of that tissue is present. Unlike its mature cousin, it behaves as a malignancy in children and adolescents, spreads beyond the ovary, and usually requires surgery plus chemotherapy.",
  "The classic complication is ovarian torsion because the heavy cyst twists on its pedicle, cutting off venous outflow and then arterial flow, causing sudden severe pain. Rupture spills irritating contents, and rarely neural tissue triggers anti N M D A receptor encephalitis or the cyst undergoes squamous transformation."]);

S('Dysgerminoma yolk sac','Dysgerminoma and yolk sac: markers split them',
 [['Dysgerminoma',['Seminoma counterpart','Fried-egg cells','LDH, placental ALP','Very radiosensitive']],
  ['Yolk sac tumor',['AFP markedly raised','Schiller-Duval bodies','Young, fast growing','Endodermal sinus type']],
  ['Shared setting',['Adolescents, young','Unilateral mass','Fertility sparing aim','Chemo often curative']]],
 'LDH points one way, AFP the other',
 ["Dysgerminoma is the ovarian counterpart of testicular seminoma, built from uniform germ cells with clear cytoplasm and central nuclei, the fried egg appearance, separated by lymphocyte rich septa. It is the most common malignant germ cell tumor, may raise lactate dehydrogenase and placental alkaline phosphatase, and is exquisitely treatment sensitive.",
  "Yolk sac tumor, also called endodermal sinus tumor, secretes alpha fetoprotein, or A F P, often to very high levels that track treatment response. Its signature Schiller Duval body is a central blood vessel surrounded by tumor cells inside a cystic space, resembling a primitive glomerulus under the microscope.",
  "Both tumors favor adolescents and young women and often present as a rapidly enlarging unilateral pelvic mass with pain or abdominal distension. Because patients are young, fertility sparing surgery is pursued when safe, and modern platinum chemotherapy cures many even with spread, making marker follow up especially valuable."]);

S('Choriocarcinoma','Choriocarcinoma: hCG, hemorrhage, early blood spread',
 [['Pure choriocarcinoma',['Syncytiotrophoblast','Cytotrophoblast','hCG very high','Hemorrhagic mass']],
  ['Behavior',['Bloodstream spread','Lung, brain deposits','Precocious puberty','Irregular bleeding']],
  ['Distinguish',['Gestational type','After mole or pregnancy','Non-gestational germ cell','Mixed tumors common']]],
 'Very high hCG plus bleeding mass: choriocarcinoma territory',
 ["Ovarian choriocarcinoma is a germ cell tumor of trophoblast, mixing syncytiotrophoblast cells that secrete human chorionic gonadotropin with cytotrophoblast cells in a hemorrhagic mass. Pure tumors are rare and often part of a mixed germ cell neoplasm, but the hormone signal is powerful and clinically unmistakable.",
  "Because trophoblast normally invades maternal blood vessels, this tumor spreads early through the bloodstream to lung and brain rather than creeping across the peritoneum. Patients may have irregular bleeding, a positive pregnancy test without pregnancy, or precocious puberty when hormone levels stimulate ovarian estrogen production in a child.",
  "Distinguish gestational choriocarcinoma, arising after a mole, miscarriage, or pregnancy and usually exquisitely chemotherapy sensitive, from non gestational germ cell choriocarcinoma in the ovary. The history, age, and presence of other germ cell elements such as yolk sac tumor or teratoma help separate these two settings."]);

S('Granulosa cell','Granulosa cell tumor: estrogen with an inhibin tag',
 [['Adult granulosa',['Estrogen secreting','Call-Exner bodies','Coffee-bean nuclei','FOXL2 mutation']],
  ['Estrogen effects',['Precocious puberty','Postmenopausal bleeding','Endometrial hyperplasia','Endometrial cancer risk']],
  ['Marker and course',['Inhibin raised','Late recurrences','Often stage one','Long surveillance']]],
 'Estrogen plus inhibin means granulosa until proven otherwise',
 ["Adult granulosa cell tumor is the classic estrogen secreting sex cord stromal tumor, composed of granulosa cells forming small follicle like spaces called Call Exner bodies around pink material. Grooved coffee bean nuclei and a characteristic F O X L two mutation help pathologists confirm the diagnosis confidently.",
  "Estrogen excess explains the presentation across ages: precocious puberty in a young girl, menstrual irregularity in reproductive years, or postmenopausal bleeding in an older woman. The same estrogen stimulates the endometrium, so hyperplasia and even concurrent endometrial carcinoma must be looked for and sampled when this tumor is found.",
  "Inhibin, normally made by granulosa cells to suppress follicle stimulating hormone, serves as a useful tumor marker for diagnosis and follow up. Most tumors are stage one with good prognosis, yet recurrences can arrive many years or decades later, so surveillance continues far longer than patients expect."]);

SC.push(CHECK(2,[
 ['AFP very high in a young ovarian mass?','Yolk sac tumor',"Checkpoint two. Pause and answer. First: an adolescent with a rapidly growing ovarian mass and very high alpha fetoprotein most likely has which germ cell tumor? Recall the Schiller Duval body as its microscopic signature. The answer: yolk sac tumor, also called endodermal sinus tumor."],
 ['Estrogen plus inhibin secretion?','Granulosa cell tumor',"Second: postmenopausal bleeding, endometrial hyperplasia, Call Exner bodies, and raised inhibin point to which sex cord stromal tumor? Think about the cell that normally makes estrogen and inhibin in the follicle. The answer: adult granulosa cell tumor, typically carrying a characteristic F O X L two mutation."],
 ['Hair, sebum, and teeth in a cyst?','Mature cystic teratoma',"Third: a cystic ovarian mass in a young woman containing hair, greasy sebaceous material, and a tooth is what lesion? Consider mature tissues from multiple germ layers and torsion as the classic complication. The answer: mature cystic teratoma, commonly called a dermoid cyst, usually benign."]]));

S('Sertoli-Leydig','Sertoli-Leydig: androgens virilize, DICER1 lurks',
 [['Sertoli-Leydig cell',['Androgen secreting','Sertoli tubules','Leydig cells between','DICER1 mutation']],
  ['Virilization',['Amenorrhea first','Hirsutism, acne','Deep voice, clitoromegaly','Breast atrophy']],
  ['Other sex cord',['Thecoma estrogenic','Fibroma solid benign','Sclerosing stromal','Steroid cell tumors']]],
 'Rapid virilization in a young woman demands a tumor search',
 ["Sertoli Leydig cell tumor is the androgen secreting counterpart in the sex cord stromal family, mixing Sertoli cell tubules with Leydig cells that produce testosterone. It usually affects young women, and many cases carry D I C E R one mutations, linking the tumor to a broader familial syndrome.",
  "Androgen excess first stops periods, then produces hirsutism, acne, temporal balding, deepening voice, increased muscle mass, breast atrophy, and clitoromegaly. Speed matters: rapid virilization over months suggests a tumor rather than polycystic ovary syndrome, where changes evolve slowly and virilizing signs are usually much milder.",
  "Neighboring sex cord stromal tumors complete the picture: thecomas may secrete estrogen, fibromas are solid benign collagenous masses, and steroid cell tumors can produce androgens or cortisol. Hormone pattern, age, imaging, and pathology together separate these look alike masses and guide how much surgery is needed."]);

S('Krukenberg and Meigs','Krukenberg signet rings and the Meigs triad',
 [['Krukenberg tumor',['Signet-ring cells','Mucin pushes nucleus','Usually stomach primary','Often both ovaries']],
  ['Meigs syndrome',['Ovarian fibroma','Ascites present','Pleural effusion','Resolves after removal']],
  ['Do not confuse',['Pseudo-Meigs other tumors','Cancer can mimic Meigs','Signet ring not primary','Search the stomach']]],
 'Signet rings mean stomach; fibroma plus fluid means Meigs',
 ["A Krukenberg tumor is metastatic signet ring cell carcinoma to the ovary, classically from diffuse gastric cancer, although breast and colorectal primaries also occur. Mucin fills the cytoplasm and pushes the nucleus to the edge, creating the signet ring shape, and both ovaries are involved in many cases.",
  "Meigs syndrome is the triad of a benign ovarian fibroma, ascites, and pleural effusion, usually on the right side, that resolves after the tumor is removed. It is a famous mimic of advanced ovarian cancer because fluid in abdomen and chest suggests malignancy, yet the underlying tumor is benign.",
  "Pseudo Meigs describes the same fluid picture with other pelvic tumors, including some malignancies, so the label only fits after pathology and resolution confirm it. Together these two eponyms teach opposite lessons: Krukenberg warns that the ovary may be a metastasis, while Meigs warns that fluid does not prove cancer."]);

SC.push({title:'Comparison: markers and hormones',steps:[
 "Use this comparison to sort ovarian masses by their loudest signal rather than memorizing names in isolation. Alpha fetoprotein points to yolk sac tumor, human chorionic gonadotropin to choriocarcinoma or theca lutein stimulation, inhibin and estrogen to granulosa cell tumor, and androgens to Sertoli Leydig cell tumor.",
 "Epithelial tumors speak more quietly through structure and spread: serous carcinoma seeds peritoneum with raised C A one twenty five, mucinous tumors grow huge and raise suspicion for a gut primary, and endometrioid or clear cell cancers grow out of endometriosis. Brenner and borderline tumors test microscopic recognition.",
 "Finally, remember the two great mimics and messengers at the bottom of the table. Signet ring cells mean metastatic Krukenberg tumor until a primary elsewhere is excluded, while a fibroma with ascites and pleural effusion that resolves after removal defines Meigs syndrome rather than disseminated cancer."],
 html:()=>TABLE('Ovarian tumors by loudest clue',['Tumor','Signal','Clue'],
  [['Yolk sac','AFP very high','Schiller-Duval bodies',0],['Choriocarcinoma','hCG very high','Hemorrhage, lung spread',0],
   ['Granulosa cell','Estrogen, inhibin','Call-Exner bodies',1],['Sertoli-Leydig','Androgens','Rapid virilization',1],
   ['Krukenberg','Signet-ring cells','Stomach primary',2],['Meigs / fibroma','Ascites + effusion','Resolves after removal',2]],
  'Markers and hormones sort the ovary fast')});

SC.push({title:'Summary: ovarian cysts and tumors',steps:[
 "Summarize the ovary in four families. Functional cysts and polycystic ovary syndrome follow hormones and ovulation failure. Surface epithelial tumors imitate tube, gut, endometrium, clear cells, or transitional epithelium, ranging from benign cystadenoma through borderline tumors to high grade serous carcinoma with B R C A risk.",
 "Germ cell tumors dominate in the young: mature teratoma with hair and teeth, immature teratoma with neuroectoderm, dysgerminoma like seminoma, yolk sac tumor secreting alpha fetoprotein, and choriocarcinoma secreting human chorionic gonadotropin. Their markers make diagnosis, treatment response, and recurrence surveillance unusually measurable over time.",
 "Sex cord stromal tumors announce their hormones, estrogen and inhibin from granulosa cell tumor, androgens from Sertoli Leydig cell tumor, and fluid from a fibroma in Meigs syndrome. Add Krukenberg metastasis as the reminder to search elsewhere, and almost every ovarian mass question becomes a pattern recognition exercise."],
 html:()=>TABLE('Ovarian cysts and tumors at a glance',['Piece','Mechanism','Clue'],
  [['Functional cysts','Hormone-driven','Follicular, theca lutein',0],['PCOS','Androgen, anovulation','Many small follicles',0],
   ['Serous cancer','TP53, tubal origin','Psammoma, peritoneal seed',1],['Germ cell','AFP / hCG / teratoma','Young patient, markers',1],
   ['Sex cord stromal','Estrogen or androgen','Inhibin, virilization',2],['Krukenberg / Meigs','Metastasis / fibroma','Signet ring; fluid triad',2]],
  'Family, hormone, marker: that order solves most cases')});

const Q=[
 {q:"Bilateral multilocular theca lutein cysts in a patient with a hydatidiform mole are driven mainly by:",o:["Very high hCG stimulation","BRCA1 loss","FOXL2 mutation","DICER1 mutation","TP53 mutation"],a:0,w:"Theca lutein cysts result from intense hCG stimulation luteinizing many follicles, and they regress when the hCG source is removed."},
 {q:"Which feature best supports polycystic ovary syndrome rather than an androgen-secreting tumor?",o:["Slowly progressive hirsutism with oligomenorrhea","Rapid virilization over two months","Clitoromegaly with deepening voice","Markedly raised testosterone with a solid mass","Amenorrhea with breast atrophy"],a:0,w:"PCOS evolves slowly with oligomenorrhea and mild hyperandrogenism; rapid virilization suggests an androgen-secreting tumor such as Sertoli-Leydig cell tumor."},
 {q:"High-grade serous ovarian carcinoma is most strongly associated with:",o:["TP53 mutation and fallopian tube origin","PTEN loss and endometriosis only","DICER1 mutation","Signet-ring cells from stomach","Call-Exner bodies"],a:0,w:"High-grade serous carcinoma usually carries TP53 mutation, often begins in the tubal fimbria, and seeds the peritoneum early."},
 {q:"Psammoma bodies are a classic microscopic clue to:",o:["Serous carcinoma","Mucinous cystadenoma","Brenner tumor","Yolk sac tumor","Granulosa cell tumor"],a:0,w:"Laminated calcified psammoma bodies within malignant papillae are characteristic of serous tumors, especially high-grade serous carcinoma."},
 {q:"A huge multilocular ovarian cyst filled with gelatinous mucin and goblet cells is most likely:",o:["Mucinous cystadenoma","Dermoid cyst","Dysgerminoma","Thecoma","Follicular cyst"],a:0,w:"Mucinous cystadenomas grow very large with multilocular gelatinous mucin produced by intestinal-type goblet cells."},
 {q:"Coffee-bean nuclei in transitional-type epithelial nests within dense stroma describe:",o:["Brenner tumor","Clear cell carcinoma","Immature teratoma","Krukenberg tumor","Sertoli-Leydig cell tumor"],a:0,w:"Brenner tumors show transitional-like nests with grooved coffee-bean nuclei in fibrous stroma and are usually benign."},
 {q:"Clear cell and endometrioid ovarian carcinomas share a strong association with:",o:["Endometriosis","Hydatidiform mole","Polycystic ovary syndrome","Meigs syndrome","Ovarian torsion"],a:0,w:"Both endometrioid and clear cell carcinomas frequently arise in association with endometriosis or an endometrioma."},
 {q:"A borderline ovarian tumor is defined by epithelial proliferation and atypia with:",o:["No destructive stromal invasion","Signet-ring cells","Immature neuroectoderm","Very high AFP","Androgen secretion"],a:0,w:"Borderline tumors show atypical proliferation without destructive invasion, giving a much better prognosis than frank carcinoma."},
 {q:"Very high AFP in a teenager with a rapidly growing ovarian mass points to:",o:["Yolk sac tumor","Dysgerminoma","Granulosa cell tumor","Mucinous cystadenoma","Brenner tumor"],a:0,w:"Yolk sac tumor secretes AFP and shows Schiller-Duval bodies; dysgerminoma instead raises LDH and placental alkaline phosphatase."},
 {q:"Ascites and pleural effusion that resolve after removal of a benign ovarian fibroma define:",o:["Meigs syndrome","Krukenberg tumor","Pseudomyxoma peritonei","Borderline tumor","Theca lutein cysts"],a:0,w:"Meigs syndrome is the triad of ovarian fibroma, ascites, and pleural effusion resolving after tumor removal."}
];
const V=[
 {t:"Postmenopausal bleeding",s:"A 62-year-old woman has postmenopausal bleeding and a unilateral solid-cystic ovarian mass. Endometrial sampling shows hyperplasia. Serum inhibin is raised, and pathology shows Call-Exner bodies.",q:"What is the most likely tumor?",o:["Adult granulosa cell tumor","Sertoli-Leydig cell tumor","Yolk sac tumor","Krukenberg tumor","Mucinous cystadenoma"],a:0,
  w:["Estrogen secretion causing endometrial hyperplasia, raised inhibin, and Call-Exner bodies define adult granulosa cell tumor.","Sertoli-Leydig tumors secrete androgens and cause virilization, not estrogenic bleeding with inhibin.","Yolk sac tumor occurs in the young, secretes AFP, and shows Schiller-Duval bodies.","Krukenberg tumor is metastatic signet-ring carcinoma, usually from stomach, without inhibin secretion.","Mucinous cystadenoma is a huge gelatinous cyst without estrogen or inhibin effects."]},
 {t:"Rapid virilization",s:"A 24-year-old woman develops amenorrhea, hirsutism, acne, deepening voice, and clitoromegaly over four months. Testosterone is markedly elevated and imaging shows a solid ovarian mass.",q:"What is the most likely diagnosis?",o:["Sertoli-Leydig cell tumor","Polycystic ovary syndrome","Granulosa cell tumor","Mature cystic teratoma","Follicular cyst"],a:0,
  w:["Rapid virilization with very high testosterone and a solid mass fits an androgen-secreting Sertoli-Leydig cell tumor, often DICER1-associated.","PCOS evolves slowly with mild hyperandrogenism and does not cause rapid clitoromegaly or voice change.","Granulosa cell tumor secretes estrogen and inhibin, causing bleeding rather than virilization.","Mature teratoma contains hair, sebum, and teeth and does not secrete androgens.","Follicular cysts are simple hormone-driven cysts without androgen excess."]},
 {t:"Bilateral signet rings",s:"A 55-year-old woman with weight loss and early satiety has bilateral solid ovarian masses. Biopsy shows mucin-filled signet-ring cells pushing nuclei to the cell edge.",q:"What is the best interpretation?",o:["Krukenberg tumor, likely gastric primary","Primary mucinous cystadenoma","Borderline serous tumor","Dysgerminoma","Meigs syndrome"],a:0,
  w:["Bilateral ovarian signet-ring carcinoma is a Krukenberg tumor, classically metastatic from diffuse gastric cancer.","Primary mucinous cystadenoma is a benign huge cyst, not bilateral solid signet-ring carcinoma.","Borderline serous tumors lack destructive invasion and do not show signet-ring cells.","Dysgerminoma affects young patients with fried-egg germ cells and raised LDH.","Meigs syndrome is a benign fibroma with ascites and effusion, not signet-ring carcinoma."]},
 {t:"Acute pain and a dermoid",s:"A 19-year-old woman has sudden severe right pelvic pain and vomiting. Ultrasound shows an ovarian cyst with echogenic fat, hair, and a calcified tooth-like structure; blood flow is reduced.",q:"What complication has most likely occurred?",o:["Ovarian torsion of a mature cystic teratoma","Rupture of a theca lutein cyst","Peritoneal seeding of serous carcinoma","Transformation to choriocarcinoma","Meigs syndrome"],a:0,
  w:["Fat, hair, and teeth identify a mature cystic teratoma, whose weight predisposes to torsion with sudden pain and reduced flow.","Theca lutein cysts are bilateral hCG-driven cysts, not fat- and tooth-containing masses.","Serous carcinoma seeds peritoneum in older patients and does not contain hair or teeth.","Choriocarcinoma secretes hCG and spreads through blood; it is not a dermoid complication.","Meigs syndrome involves fibroma with ascites and pleural effusion, not acute torsion pain."]}
];
ANIM.lesson({slug:"ovarian-cysts-tumors",audio:1,les:["p-ovary"],title:"Ovarian cysts and tumors",
 crumb:"Pathology · Female genital and gestational",lede:"Ovarian masses sort into hormone-driven functional cysts and PCOS, surface epithelial tumors from serous to clear cell, germ cell tumors with AFP and hCG markers, and sex cord stromal tumors announcing estrogen or androgen excess. Krukenberg metastasis and Meigs syndrome complete the classic traps.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Functional cysts</td><td>Follicular from unruptured follicle; theca lutein from very high hCG, often bilateral</td></tr>
<tr><td>PCOS</td><td>Anovulation, hyperandrogenism, many small follicles; insulin resistance and endometrial risk</td></tr>
<tr><td>Serous</td><td>Tube-like; high-grade type has TP53, psammoma bodies, peritoneal seeding, BRCA risk</td></tr>
<tr><td>Mucinous / Brenner</td><td>Huge gelatinous multilocular cyst; Brenner has transitional nests and coffee-bean nuclei</td></tr>
<tr><td>Endometrioid / clear cell</td><td>Both linked to endometriosis; clear cell has hobnail nuclei and chemo resistance</td></tr>
<tr><td>Borderline</td><td>Atypical proliferation without destructive invasion; better prognosis, can implant</td></tr>
<tr><td>Germ cell</td><td>Teratoma hair and teeth; yolk sac AFP; choriocarcinoma hCG; dysgerminoma like seminoma</td></tr>
<tr><td>Sex cord stromal</td><td>Granulosa estrogen and inhibin; Sertoli-Leydig androgens and virilization</td></tr>
<tr><td>Krukenberg / Meigs</td><td>Signet-ring metastasis usually gastric; fibroma plus ascites and effusion resolving after removal</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Markers first.</b> AFP means yolk sac, hCG means choriocarcinoma or theca lutein drive, inhibin means granulosa cell tumor.</div>
<div class="pearl"><b>Bilateral mucin or signet rings.</b> Search for a gastrointestinal or gastric primary before calling the ovary the source.</div>
<div class="pearl"><b>Speed of virilization.</b> Months of rapid virilization is a tumor until proven otherwise; PCOS evolves slowly and mildly.</div></div>`,quiz:Q,cases:V});
