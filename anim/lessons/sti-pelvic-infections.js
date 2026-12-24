/* Animated lesson: Sexually transmitted and pelvic infections (MedPath Pathology). Original content. */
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

S('Ascending infection','From cervix upward: the pelvic route',
 [['Lower tract first',['vagina and cervix','often silent infection','discharge or bleeding','partners may carry it']],
  ['Ascending spread',['through uterus','into fallopian tubes','then ovaries, peritoneum','pain and fever follow']],
  ['Why it matters',['tubal scarring','infertility risk','ectopic pregnancy','chronic pelvic pain']]],
 'Silent lower infection can scar the tubes above',
 ["Most pelvic infections begin quietly in the cervix or vagina, where organisms arrive during sexual contact and may cause no symptoms at all. Because the lower tract feels normal, infection can persist for months, be passed to partners, and still ascend. That silence is exactly why screening matters more than waiting for pain or discharge.",
  "Ascending spread means organisms travel through the uterus into the fallopian tubes, then reach the ovaries and pelvic peritoneum. Inflamed tubes swell, fill with pus, and stick to nearby structures with fibrin. The patient then develops lower abdominal pain, fever, abnormal discharge, and pain when the cervix is moved during examination.",
  "The lasting harm is usually tubal damage rather than the acute fever itself. Healing leaves scars and adhesions that narrow or block the tube, so an egg cannot pass normally. That single mechanism explains later infertility, ectopic pregnancy in a damaged tube, and chronic pelvic pain long after antibiotics end."]);

S('Chlamydia and gonorrhea','Chlamydia and gonorrhea: cervicitis pair',
 [['Chlamydia trachomatis',['obligate intracellular','often asymptomatic','mucopurulent cervicitis','most common bacterial STI']],
  ['Neisseria gonorrhoeae',['gram-negative diplococci','purulent discharge','dysuria, bleeding','rising drug resistance']],
  ['Testing and partners',['NAAT swab or urine','test for both together','treat partners too','retest after treatment']]],
 'Test for both, treat both partners, then retest',
 ["Chlamydia trachomatis lives inside cells and commonly infects the cervix without causing any complaint, which makes it the most common bacterial sexually transmitted infection. When symptoms appear, they include mucopurulent discharge, bleeding after intercourse, and burning on urination. Its quiet course hides ongoing tubal inflammation that only declares itself years later as infertility.",
  "Neisseria gonorrhoeae is a gram negative diplococcus that tends to produce more obvious purulent discharge and dysuria, although asymptomatic infection is still frequent. It can also infect the rectum and throat depending on exposure. Rising antibiotic resistance makes culture and current guideline treatment important, and coinfection with chlamydia is common enough to always consider.",
  "Diagnosis relies on nucleic acid amplification testing, often called N A A T, from a swab or urine sample, usually testing for both organisms together. Treatment must include partner evaluation and treatment, temporary abstinence, and retesting because reinfection is common. Finding one infection should also prompt testing for H I V and syphilis."]);

S('Pelvic inflammatory disease','Pelvic inflammatory disease: tender tubes',
 [['Clinical picture',['lower abdominal pain','cervical motion tenderness','adnexal tenderness','fever, discharge']],
  ['Often polymicrobial',['chlamydia, gonorrhea','anaerobes join later','vaginal flora ascend','recent instrumentation']],
  ['Act early',['pregnancy test first','broad antibiotics','admit if severe','exclude appendicitis']]],
 'Treat on clinical suspicion, do not wait for proof',
 ["Pelvic inflammatory disease, or P I D, is infection and inflammation of the uterus, tubes, and ovaries, usually ascending from the cervix. The classic picture is lower abdominal pain with cervical motion tenderness, adnexal tenderness, fever, and abnormal discharge. Pain when the cervix is gently moved is a bedside clue that upper tract structures are inflamed.",
  "Although chlamydia and gonorrhea often start the process, established P I D is frequently polymicrobial, with anaerobes and other vaginal organisms joining as tissue becomes damaged. Recent childbirth, abortion, or uterine instrumentation can also let organisms ascend. That mixed microbiology is why treatment covers several organism groups rather than one named pathogen.",
  "Management begins with a pregnancy test, because ectopic pregnancy can mimic pelvic pain, plus testing for sexually transmitted infections. Antibiotics should start on clinical suspicion without waiting for every result, since delay increases tubal scarring. Severe pain, vomiting, pregnancy, or a possible abscess usually means hospital admission and imaging."]);

S('Fitz-Hugh-Curtis syndrome','Fitz-Hugh-Curtis: pain under the ribs',
 [['Perihepatitis',['inflamed liver capsule','right upper quadrant pain','worse with breathing','often with PID']],
  ['Violin-string adhesions',['thin bands to liver','seen at laparoscopy','capsule, not liver tissue','liver enzymes near normal']],
  ['Do not be fooled',['mimics gallbladder pain','mimics hepatitis','pelvic exam helps','test chlamydia, gonorrhea']]],
 'Right upper pain plus pelvic infection is the clue',
 ["Fitz-Hugh-Curtis syndrome is perihepatitis, meaning inflammation of the capsule around the liver, occurring as a complication of pelvic inflammatory disease. Infected fluid tracks upward along the right side of the abdomen to the liver surface. The patient complains of sharp right upper quadrant pain that worsens with breathing, coughing, or movement.",
  "At laparoscopy the healed inflammation can leave thin violin string adhesions between the liver capsule and the abdominal wall or diaphragm. The liver tissue itself is largely spared, so liver enzymes are normal or only mildly raised. That distinction separates perihepatitis from true hepatitis, where hepatocytes are injured and enzymes climb much higher.",
  "The trap is mistaking this pain for gallbladder disease or hepatitis and forgetting the pelvis entirely. A young patient with right upper quadrant pain plus lower abdominal pain, discharge, or cervical motion tenderness deserves testing for chlamydia and gonorrhea. Treating the underlying pelvic infection is what settles the capsular inflammation."]);

S('Tubo-ovarian abscess','Tubo-ovarian abscess: a walled-off mass',
 [['How it forms',['tube and ovary fuse','pus collects inside','inflammatory mass','often after PID']],
  ['Presentation',['fever, pelvic pain','tender adnexal mass','raised white cell count','may look septic']],
  ['Danger and drainage',['rupture can kill','broad antibiotics first','drain if not improving','surgery if ruptured']]],
 'A tender mass with fever after PID is an abscess',
 ["A tubo-ovarian abscess forms when an inflamed fallopian tube and ovary stick together and pus collects within the fused, walled off mass. It usually follows pelvic inflammatory disease, especially when treatment was delayed or incomplete. Ultrasound or C T shows a complex adnexal mass, which helps separate abscess from a simple ovarian cyst.",
  "Patients typically have fever, lower abdominal or pelvic pain, and a tender adnexal mass on examination, often with a raised white blood cell count. Some look frankly septic, while others have a slower course with weight loss and persistent pain. A mass plus fever after pelvic infection should always raise this diagnosis.",
  "The feared event is rupture, which spills pus into the peritoneal cavity and can cause life threatening peritonitis and sepsis. Treatment starts with broad spectrum antibiotics and close observation. Drainage by imaging guidance or surgery follows if the patient fails to improve, and ruptured abscess is a surgical emergency."]);

SC.push(CHECK(1,[
 ['Most common bacterial STI?','Chlamydia trachomatis',"Checkpoint one. Pause and answer. First: which organism is the most common bacterial sexually transmitted infection, often silent in the cervix? The answer: chlamydia trachomatis, an intracellular organism whose quiet course lets tubal damage accumulate before anyone suspects infection is present at all, which is why routine screening of young and at risk patients, partner treatment, and retesting after therapy are essential parts of care."],
 ['Violin-string adhesions mean?','Fitz-Hugh-Curtis syndrome',"Second: thin violin string adhesions between the liver capsule and abdominal wall point to which syndrome? The answer: Fitz-Hugh-Curtis perihepatitis, a complication of pelvic inflammatory disease causing right upper quadrant pain while liver tissue itself remains largely uninjured, so enzymes stay near normal and the pelvic examination plus infection testing reveal the true source of the pain."],
 ['Fever plus tender mass?','Tubo-ovarian abscess',"Third: fever, pelvic pain, and a tender adnexal mass after pelvic inflammatory disease most suggest what? The answer: a tubo-ovarian abscess, a walled off collection of pus in fused tube and ovary that can rupture and cause peritonitis, so broad antibiotics, imaging, close observation, and drainage or surgery when improvement fails are the safe sequence of care."]]));

S('Sequelae','After PID: infertility and ectopic risk',
 [['Tubal scarring',['cilia destroyed','lumen narrowed','egg transport fails','adhesions form']],
  ['Infertility',['rises with each episode','delay worsens outcome','may need IVF','partners treated too']],
  ['Ectopic pregnancy',['fertilized egg trapped','implants in tube','rupture, bleeding','early scan next pregnancy']]],
 'Each episode and each delay raises tubal damage',
 ["Inside a healthy tube, delicate cilia sweep the egg toward the uterus. Pelvic infection destroys those cilia and scars the lining, narrowing the lumen and gluing the tube to nearby structures. Even when the tube stays open, transport is slow and unreliable, so both infertility and tubal implantation become more likely.",
  "Infertility risk climbs with each repeated episode of pelvic inflammatory disease and with longer delay before antibiotics begin. Some patients eventually need in vitro fertilization because the tubes cannot recover. Treating partners and preventing reinfection are therefore fertility protection, not just infection control, and repeat infection is a preventable second injury.",
  "An ectopic pregnancy happens when a fertilized egg is trapped in a scarred tube and implants there instead of reaching the uterus. As it grows, the tube can rupture and bleed dangerously into the abdomen. Anyone pregnant after pelvic infection needs an early ultrasound to confirm the pregnancy is inside the uterus."]);

S('HPV and condyloma','HPV: warts below, cancer risk above',
 [['Low-risk types 6, 11',['condyloma acuminata','soft cauliflower warts','vulva, vagina, cervix','usually benign']],
  ['High-risk types 16, 18',['cervical intraepithelial','neoplasia over years','then invasive cancer','no wart needed']],
  ['Prevention',['HPV vaccination','cervical screening','treat visible warts','virus may persist']]],
 'Warts come from low risk types, cancer from high risk',
 ["Human papillomavirus, or H P V, types six and eleven usually cause condyloma acuminata, the soft cauliflower like genital warts on the vulva, vagina, cervix, or around the anus. These growths are benign but can enlarge, bleed, and cause distress. Removing visible warts helps symptoms, although the virus itself may persist in nearby skin.",
  "High risk H P V types, especially sixteen and eighteen, behave very differently and usually cause no warts at all. Persistent infection drives cervical intraepithelial neoplasia, a precancerous change that can progress over years to invasive cervical cancer. That slow timeline is precisely what makes screening effective, because precancer can be found and treated first.",
  "Prevention rests on H P V vaccination before exposure where possible, plus regular cervical screening with cytology or H P V testing according to local guidelines. Condoms reduce but do not eliminate transmission because virus can shed from uncovered skin. A wart tells you about low risk types, not about cancer risk."]);

S('Herpes simplex','HSV: painful vesicles that return',
 [['Primary episode',['grouped vesicles','painful shallow ulcers','fever, swollen nodes','urinary retention possible']],
  ['Latency and recurrence',['hides in sacral ganglia','reactivates with stress','prodrome tingling','shorter, milder episodes']],
  ['Pregnancy concern',['neonatal herpes severe','new infection riskiest','suppression near term','cesarean if lesions']]],
 'Painful grouped vesicles that recur mean herpes',
 ["Genital herpes, usually H S V type two and sometimes type one, begins with grouped small vesicles on a red base that break into painful shallow ulcers. A first episode can bring fever, muscle aches, tender groin lymph nodes, and even urinary retention from pain. The painfulness helps separate herpes from the painless chancre of syphilis.",
  "After the skin heals, the virus retreats along nerves and stays latent in sacral ganglia for life. Stress, illness, or local trauma can reactivate it, often with a tingling prodrome before vesicles appear. Recurrences are usually shorter and milder than the first episode, but shedding can occur even without visible lesions.",
  "The major danger is neonatal herpes, which can devastate a newborn brain and organs if virus passes during delivery. A brand new maternal infection near term carries the highest risk because protective antibodies are lacking. Suppressive antiviral treatment late in pregnancy and cesarean delivery when lesions are present reduce that risk."]);

S('Syphilis','Syphilis: three acts, one spirochete',
 [['Primary and secondary',['painless chancre','then rash, palms, soles','condyloma lata, hair loss','highly infectious']],
  ['Latent stage',['no symptoms','serology stays positive','early or late latent','still needs treatment']],
  ['Tertiary damage',['gummas in organs','aortitis, aneurysm','neurosyphilis, tabes','penicillin is key']]],
 'Painless chancre, palm rash, then silent damage',
 ["Syphilis is caused by the spirochete Treponema pallidum. Primary disease is a single painless chancre with firm edges that heals on its own, which falsely reassures the patient. Weeks later, secondary syphilis spreads through the blood, causing a rash that characteristically involves palms and soles, moist wart like condyloma lata, and patchy hair loss.",
  "After secondary signs fade, infection enters latency, where there are no symptoms but blood tests remain positive and internal damage can quietly continue. Early latent disease can still relapse into infectious secondary lesions. Finding syphilis at this stage through screening, and treating it fully, prevents the destructive late complications that follow years later.",
  "Tertiary syphilis produces gummas, which are rubbery destructive granulomas in skin, bone, and organs, plus cardiovascular damage such as aortitis and aortic aneurysm. Neurosyphilis can cause tabes dorsalis with loss of position sense, dementia, and stroke like events. Penicillin remains the treatment of choice, with stage deciding dose and duration."]);

S('Trichomoniasis','Trichomonas: frothy discharge, strawberry cervix',
 [['The organism',['flagellated protozoan','sexually transmitted','vagina and urethra','often no symptoms']],
  ['Clinical clues',['frothy yellow-green','malodorous discharge','itching, dysuria','strawberry cervix']],
  ['Treatment rules',['metronidazole class','treat partners always','no alcohol warning','retest for reinfection']]],
 'Frothy discharge plus strawberry cervix is trichomonas',
 ["Trichomonas vaginalis is a flagellated protozoan parasite transmitted sexually, infecting the vagina and urethra in women and often causing no symptoms in male partners. Because partners can carry it silently, treating only the symptomatic patient invites reinfection. Microscopy may show motile organisms, while nucleic acid testing is more sensitive and increasingly standard.",
  "When symptoms occur, the classic description is a frothy yellow green, malodorous discharge with vulvar itching, burning, and dysuria. Examination may reveal a strawberry cervix, dotted with tiny hemorrhages from inflamed tissue. Vaginal p H tends to rise above normal, which also helps separate trichomoniasis from candidiasis, where p H stays low.",
  "Treatment uses a nitroimidazole drug such as metronidazole, and sexual partners must be treated at the same time, with abstinence until therapy is complete. Patients are warned about alcohol interaction with this drug class. Retesting is recommended because reinfection is common, and other sexually transmitted infections should be excluded too."]);

SC.push(CHECK(2,[
 ['Cauliflower genital warts?','HPV types 6 and 11',"Checkpoint two. Pause and answer. First: soft cauliflower like genital warts, called condyloma acuminata, come from which virus types? The answer: low risk human papillomavirus types six and eleven, while high risk types sixteen and eighteen drive cervical precancer instead, usually without any warts, which is why vaccination and regular cervical screening both remain necessary."],
 ['Painful vesicles, recurrence?','Herpes simplex virus',"Second: grouped painful vesicles that heal, then return after tingling, point to which infection? The answer: genital herpes simplex, latent in sacral ganglia between episodes, and dangerous to a newborn if transmitted during delivery, especially when the mother acquired infection near term and has not yet made protective antibodies for the baby."],
 ['Rash on palms and soles?','Secondary syphilis',"Third: a rash involving palms and soles with condyloma lata follows a healed painless chancre in which stage? The answer: secondary syphilis, the blood borne stage, before latency and possible tertiary gumma, aortitis, or neurosyphilis, so finding and treating syphilis at this highly infectious stage prevents both transmission and late organ destruction."]]));

S('Vaginitis: BV and candida','Vaginitis: clue cells versus cottage cheese',
 [['Bacterial vaginosis',['Gardnerella, anaerobes','thin gray discharge','fishy odor, clue cells','raised pH, little itch']],
  ['Candida vaginitis',['thick white discharge','intense itching, redness','normal pH','after antibiotics, diabetes']],
  ['Why the contrast',['BV: flora imbalance','candida: yeast overgrowth','different treatments','look at pH and cells']]],
 'Clue cells mean BV, itchy curds mean candida',
 ["Bacterial vaginosis is not one organism but a shift in vaginal flora, with loss of protective lactobacilli and overgrowth of Gardnerella and anaerobes. It causes thin gray discharge with a fishy odor, often worse after intercourse, and usually little itching or inflammation. Under the microscope, clue cells are vaginal epithelial cells coated with bacteria.",
  "Candida vaginitis looks and feels almost opposite: thick white cottage cheese discharge with intense itching, redness, and soreness. Vaginal p H remains normal because yeast thrives in the usual acidic environment. Recent antibiotics, diabetes, pregnancy, and immune suppression all favor candida by disturbing flora or host defenses that normally hold yeast in check.",
  "Separating these two matters because treatment differs completely, with antibiotics for bacterial vaginosis and antifungals for candida. Discharge character, p H, odor, and microscopy together make the call. Bacterial vaginosis also raises the risk of acquiring other infections and of ascending infection, so it is more than a nuisance odor."]);

S('Toxic shock and screening','Toxic shock, then screening saves tubes',
 [['Toxic shock syndrome',['Staph aureus toxin','tampon association','fever, rash, hypotension','peeling skin later']],
  ['Superantigen storm',['T cells overactivated','massive cytokine release','shock, organ failure','remove source, support']],
  ['Screening and prevention',['chlamydia screening','HPV vaccine, Pap tests','syphilis, HIV testing','condoms, partner care']]],
 'Toxin shock is fast, screening is quietly lifesaving',
 ["Toxic shock syndrome is a toxin mediated emergency classically linked to Staphylococcus aureus growing in a retained tampon, though wounds and other sites can be sources. The patient develops high fever, a diffuse sunburn like rash, vomiting or diarrhea, and falling blood pressure. Skin peeling, especially on palms and soles, appears later during recovery.",
  "The toxin acts as a superantigen, overactivating huge numbers of T cells at once and triggering massive cytokine release. That storm dilates blood vessels, leaks fluid from capillaries, and injures kidneys, liver, and other organs. Treatment means removing the source immediately, aggressive fluids and organ support, and antibiotics that also shut down toxin production.",
  "Prevention closes the loop for this whole lesson: routine chlamydia screening in young and at risk patients, H P V vaccination and cervical screening, and testing for syphilis and H I V when any infection is found. Condoms, partner treatment, and retesting after therapy stop the cycle of silent reinfection and tubal damage."]);

SC.push({title:'Discharge compared',steps:[
 "Compare the discharge syndromes by their signature clues. Trichomoniasis gives frothy yellow green discharge and a strawberry cervix, bacterial vaginosis gives thin gray discharge with fishy odor and clue cells, and candida gives thick white curds with intense itching. Chlamydia and gonorrhea instead inflame the cervix itself, producing mucopurulent or purulent discharge.",
 "Vaginal p H helps sort the vaginitis group: it rises in trichomoniasis and bacterial vaginosis, but stays normal in candida. Itching points strongly toward candida, odor toward bacterial vaginosis, and froth with cervical hemorrhages toward trichomonas. Cervical discharge with pelvic pain, however, should always make you think of ascending infection and pelvic inflammatory disease.",
 "Treatment follows the mechanism each time: nitroimidazole for trichomonas with partner treatment, antibiotics for bacterial vaginosis, antifungals for candida, and guideline therapy plus partner care for chlamydia and gonorrhea. Whenever one sexually transmitted infection is diagnosed, test for the others, because coinfection is common and each missed infection keeps transmission going."],
 html:()=>TABLE('Discharge: read the signature',['Condition','Signature clue','Key test or trait'],
  [['Trichomoniasis','frothy, strawberry cervix','raised pH, protozoan',0],['Bacterial vaginosis','fishy odor, clue cells','raised pH, flora shift',0],
   ['Candida','thick curds, severe itch','normal pH, yeast',1],['Chlamydia','often silent cervicitis','NAAT, intracellular',1],
   ['Gonorrhea','purulent discharge','NAAT, diplococci',2],['PID','pain, cervical tenderness','treat clinically, early',2]],
  'Signature plus pH sorts most discharge')});
SC.push({title:'Summary: pelvic infections',steps:[
 "Summarize the ascending story first: silent chlamydia or gonorrhea in the cervix can climb into tubes and ovaries as pelvic inflammatory disease, form a tubo-ovarian abscess, or inflame the liver capsule in Fitz-Hugh-Curtis syndrome. The price of delay is tubal scarring, infertility, ectopic pregnancy, and chronic pain, so early treatment protects fertility.",
 "Next, keep the surface infections apart by appearance: H P V types six and eleven make condyloma warts, herpes makes painful recurrent vesicles, syphilis moves from painless chancre to palm and sole rash to late gumma and aortitis, and trichomonas makes frothy discharge with a strawberry cervix. Each signature points to a different organism.",
 "Finally, remember bacterial vaginosis with clue cells, candida with itchy curds and normal p H, and toxic shock syndrome as a superantigen emergency needing source removal. Screening, vaccination, condoms, partner treatment, and retesting prevent most of this lesson. If you recall mechanisms and signatures together, the clinical questions become pattern recognition."],
 html:()=>TABLE('Pelvic infections at a glance',['Piece','Mechanism','Clue'],
  [['Chlamydia / gonorrhea','ascending cervicitis','silent or purulent',0],['PID / abscess','tubal inflammation, pus','pain, tender mass',0],
   ['Fitz-Hugh-Curtis','liver capsule inflamed','right upper pain',1],['HPV / HSV','warts / latent vesicles','condyloma / painful',1],
   ['Syphilis','spirochete, three stages','chancre, palm rash',2],['BV / candida / TSS','flora / yeast / toxin','clue cells / curds / shock',2]],
  'Screen early, treat partners, protect tubes')});

const Q=[
 {q:"Which organism is the most common bacterial sexually transmitted infection and often causes silent cervicitis?",o:["Chlamydia trachomatis","Neisseria gonorrhoeae","Treponema pallidum","Trichomonas vaginalis","Candida albicans"],a:0,w:"Chlamydia is an obligate intracellular organism that frequently infects the cervix without symptoms, allowing ascending tubal damage before detection."},
 {q:"Violin-string adhesions between the liver capsule and abdominal wall indicate which condition?",o:["Fitz-Hugh-Curtis perihepatitis","Acute cholecystitis","Viral hepatitis","Tubo-ovarian abscess","Endometriosis"],a:0,w:"Fitz-Hugh-Curtis syndrome is perihepatitis complicating pelvic inflammatory disease, leaving thin adhesions on the liver capsule."},
 {q:"Fever, pelvic pain, and a tender adnexal mass after pelvic inflammatory disease most suggest what?",o:["Tubo-ovarian abscess","Simple ovarian cyst","Ectopic pregnancy","Ovarian torsion","Corpus luteum cyst"],a:0,w:"A tubo-ovarian abscess is a walled-off pus collection in fused tube and ovary; rupture can cause peritonitis."},
 {q:"Condyloma acuminata is most often caused by which HPV types?",o:["Types 6 and 11","Types 16 and 18","Types 31 and 33","Types 1 and 2","Types 40 and 42"],a:0,w:"Low-risk HPV 6 and 11 cause genital warts, whereas high-risk 16 and 18 drive cervical precancer and cancer."},
 {q:"Grouped painful genital vesicles that recur after a tingling prodrome indicate what?",o:["Herpes simplex virus infection","Primary syphilis","Condyloma acuminata","Chancroid","Bacterial vaginosis"],a:0,w:"HSV stays latent in sacral ganglia and reactivates as painful grouped vesicles, unlike the painless chancre of syphilis."},
 {q:"A rash involving palms and soles with condyloma lata is characteristic of which stage?",o:["Secondary syphilis","Primary syphilis","Latent syphilis","Tertiary syphilis","Congenital syphilis only"],a:0,w:"Secondary syphilis is the disseminated stage with palm and sole rash, condyloma lata, and patchy hair loss."},
 {q:"Frothy yellow-green discharge with a strawberry cervix points to which organism?",o:["Trichomonas vaginalis","Gardnerella vaginalis","Candida albicans","Chlamydia trachomatis","Treponema pallidum"],a:0,w:"Trichomoniasis classically causes frothy malodorous discharge, raised pH, and punctate cervical hemorrhages."},
 {q:"Clue cells on microscopy with thin gray fishy discharge indicate what?",o:["Bacterial vaginosis","Candida vaginitis","Trichomoniasis","Gonococcal cervicitis","Atrophic vaginitis"],a:0,w:"Clue cells are epithelial cells coated with bacteria, the microscopic hallmark of bacterial vaginosis."},
 {q:"Which vaginitis keeps vaginal pH normal and causes intense itching with thick white discharge?",o:["Candida vaginitis","Bacterial vaginosis","Trichomoniasis","Desquamative vaginitis","Gonorrhea"],a:0,w:"Candida thrives at normal acidic pH and produces curd-like discharge with marked itching and redness."},
 {q:"Toxic shock syndrome causes shock mainly through which mechanism?",o:["Superantigen-driven cytokine release","Direct bacterial invasion of blood","Allergic vasodilation to latex","Endotoxin from gram-negative rods","Complement consumption only"],a:0,w:"Staphylococcal toxin acts as a superantigen, overactivating T cells and causing massive cytokine release and capillary leak."}
];
const V=[
 {t:"Right upper pain, pelvic clues",s:"A 22-year-old woman has sharp right upper quadrant pain worse with breathing, lower abdominal pain, discharge, and cervical motion tenderness. Liver enzymes are near normal and gallbladder ultrasound is unremarkable.",q:"What is the most likely diagnosis?",o:["Fitz-Hugh-Curtis perihepatitis","Acute cholecystitis","Viral hepatitis","Choledocholithiasis","Pyelonephritis"],a:0,
  w:["Perihepatitis from ascending pelvic infection inflames the liver capsule, causing right upper pain with pelvic signs and near-normal enzymes.","Cholecystitis would show gallbladder wall thickening or stones and would not explain cervical motion tenderness.","Hepatitis injures hepatocytes and raises enzymes substantially, without pelvic inflammatory signs.","A bile duct stone causes jaundice and duct dilation, not discharge or cervical tenderness.","Pyelonephritis causes flank pain, fever, and urinary findings rather than right upper quadrant capsular pain."]},
 {t:"Fever and a tender mass",s:"A 29-year-old woman treated late for pelvic inflammatory disease now has fever, worsening pelvic pain, raised white cell count, and a tender complex adnexal mass on ultrasound.",q:"What complication has most likely developed?",o:["Tubo-ovarian abscess","Simple follicular cyst","Ovarian fibroma","Endometrioma","Mature teratoma"],a:0,
  w:["Fused tube and ovary containing pus forms a tubo-ovarian abscess, presenting with fever and a tender complex mass.","A simple follicular cyst is thin-walled and does not cause fever or leukocytosis.","A fibroma is a solid benign tumor without acute infectious signs.","An endometrioma causes chronic pain and a ground-glass cyst, not acute fever after PID.","A teratoma is a germ cell tumor, unrelated to recent pelvic infection and fever."]},
 {t:"Discharge with clue cells",s:"A 26-year-old woman reports thin gray discharge with a fishy odor, worse after intercourse, with minimal itching. Vaginal pH is raised and microscopy shows epithelial cells coated with bacteria.",q:"What is the diagnosis?",o:["Bacterial vaginosis","Candida vaginitis","Trichomoniasis","Chlamydial cervicitis","Genital herpes"],a:0,
  w:["Fishy odor, raised pH, and clue cells define bacterial vaginosis from flora shift and lactobacillus loss.","Candida causes thick curds, intense itching, and normal pH, the opposite pattern.","Trichomoniasis gives frothy yellow-green discharge and a strawberry cervix.","Chlamydia inflames the cervix and needs NAAT; it does not produce clue cells.","Herpes causes painful vesicles and ulcers, not fishy discharge with clue cells."]},
 {t:"Shock with a rash",s:"A 19-year-old woman using tampons develops high fever, diffuse sunburn-like rash, vomiting, confusion, and blood pressure of 80 over 50. A retained tampon is found.",q:"What mechanism best explains her shock?",o:["Superantigen toxin causing cytokine storm","Gram-negative endotoxin release","Anaphylaxis to tampon material","Septic embolism to lungs","Adrenal hemorrhage"],a:0,
  w:["Staphylococcal toxic shock toxin is a superantigen that overactivates T cells, causing cytokine release, vasodilation, and capillary leak.","Endotoxin comes from gram-negative organisms; toxic shock is toxin-mediated from Staphylococcus aureus.","Anaphylaxis would show airway swelling, wheeze, or urticaria and lacks fever and diffuse rash pattern.","Septic emboli cause focal lung findings, not diffuse rash with retained tampon.","Adrenal hemorrhage causes shock in meningococcemia, not this tampon-associated toxin syndrome."]}
];
ANIM.lesson({slug:"sti-pelvic-infections",audio:1,les:["p-pelvicinf"],title:"Sexually transmitted and pelvic infections",
 crumb:"Pathology · Female genital and gestational",lede:"From silent chlamydia and gonorrhea ascending to pelvic inflammatory disease, tubo-ovarian abscess, and Fitz-Hugh-Curtis syndrome, through HPV, herpes, syphilis, trichomonas, bacterial vaginosis, candida, and toxic shock. The thread throughout is mechanism, signature clues, sequelae such as infertility and ectopic pregnancy, and screening that prevents them.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Chlamydia / gonorrhea</td><td>Often silent cervicitis; NAAT, partner treatment, retest</td></tr>
<tr><td>Pelvic inflammatory disease</td><td>Ascending polymicrobial infection; treat on suspicion</td></tr>
<tr><td>Fitz-Hugh-Curtis</td><td>Perihepatitis, violin-string adhesions, right upper pain</td></tr>
<tr><td>Tubo-ovarian abscess</td><td>Fever plus tender mass; rupture causes peritonitis</td></tr>
<tr><td>Sequelae</td><td>Tubal scarring causes infertility and ectopic pregnancy</td></tr>
<tr><td>HPV / HSV</td><td>Types 6/11 warts, 16/18 cancer risk; HSV latent, recurrent</td></tr>
<tr><td>Syphilis</td><td>Chancre, palm-sole rash, latency, gumma and aortitis</td></tr>
<tr><td>Trichomonas</td><td>Frothy discharge, strawberry cervix, treat partners</td></tr>
<tr><td>BV / candida</td><td>Clue cells and raised pH versus curds, itch, normal pH</td></tr>
<tr><td>Toxic shock / screening</td><td>Superantigen storm; screen, vaccinate, treat partners</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Silent does not mean harmless.</b> Chlamydia scars tubes without symptoms, so screening and partner treatment protect fertility.</div>
<div class="pearl"><b>Read the signature.</b> Strawberry cervix, clue cells, curds, condyloma, vesicles, and palm rash each name a different organism.</div>
<div class="pearl"><b>Delay is damage.</b> In pelvic inflammatory disease, start antibiotics on clinical suspicion rather than waiting for proof.</div></div>`,quiz:Q,cases:V});
