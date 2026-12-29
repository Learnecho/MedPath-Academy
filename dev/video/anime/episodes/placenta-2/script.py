# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Week eleven. Her belly is much too big for the date. She vomits all day, and her heart is racing. Then comes the ultrasound. There's no baby. There's only a storm of snow. And her hCG is so high that the lab checks it twice. What is growing in there?"),
("hook","b","Ask Plum. She's the placenta: a whole tree, with thousands of little fingers, the villi. Inside, there's the baby's blood. Outside, there's the mother's blood. They come very close, but they never mix. And the skin of the fingers is made of trophoblasts, the diggers. They also make hCG. Today: the tree grows without a baby, the tree gets infected, and the tree gets tired."),
("mole","a","First, a strange rule. The father's genes push the placenta. The mother's genes are needed for the baby. Now take an egg that's empty, with nothing from the mother. One sperm gets in, and doubles itself. Forty-six chromosomes, all from the father. So you get a giant placenta, and no baby. That's a complete mole. All the fingers swell with water, like grapes. And hCG is sky-high."),
("mole","b","The partial mole is different: a normal egg, but two sperm. That makes sixty-nine chromosomes. So there are parts of a baby, but it can't live. Only some of the fingers swell, and hCG is less high. And one trick in the lab: p57 comes from the mother's gene. So in a complete mole, it's missing."),
("mole","c","And why is her heart racing? hCG looks a bit like TSH, so it can push the thyroid, too. And preeclampsia before week twenty? Think of a mole! The treatment: empty the uterus with gentle suction. And then comes the most important part. Measure hCG again and again, until it's gone, and stays gone. And no new pregnancy until then, because it would hide the signal."),
("ck1","a","Quick check. All forty-six chromosomes come from the father, and there's no baby. What is it?"),
("ck1","b","A complete mole."),
("gtn","a","Why do we watch hCG? Because sometimes, it doesn't go away. It stays the same, or it rises again. Then some diggers are still alive: gestational trophoblastic neoplasia. The most dangerous one is choriocarcinoma. Under the microscope, there are wild trophoblasts, but no villi any more. It can come after a mole, but also after a normal birth, or a miscarriage. And it does what diggers do: it breaks into vessels. So it bleeds, and it flies to the lungs, and then to the vagina, the brain, and the liver."),
("gtn","b","So if a young woman coughs blood, months after a pregnancy, do a pregnancy test! And now, the good news. Chemotherapy cures most of these women, even when it has spread. And every week, hCG tells you if you're winning."),
("cho","a","Next: the infection. The baby swims in a closed bag. When the water breaks, and hours go by, bacteria climb up from the vagina: group B strep, E. coli, and many others. That's chorioamnionitis. The mother gets a fever, and her uterus hurts. Her heart is fast, and so is the baby's. The fluid may smell bad. And inflammation makes the uterus squeeze, so the baby can come too early. In the membranes, you see neutrophils. The treatment is antibiotics, and birth. And check the newborn for sepsis."),
("afe","a","And now, the scariest one. A birth, and all is well. Suddenly, she can't breathe. She turns blue. The pressure crashes, and the heart can stop. Fluid from the bag got into her blood. It isn't just a plug. It's a storm: the vessels of the lung clamp down, and the heart fails. Then the clotting goes wild: DIC, and she bleeds from everywhere. This is amniotic fluid embolism. There's no quick test. So act: oxygen, CPR, blood, and get the baby out, fast."),
("fgr","a","And sometimes, Plum is just tired. Then the baby stays too small: fetal growth restriction, below the tenth percentile. When did it start? Early, from chromosomes, or an infection like CMV: then everything is small, the head, too. Late, from a weak placenta: then the body saves the brain. A normal head, and a thin belly. After birth, watch for low sugar, low temperature, and too many red cells. And a Doppler of the cord shows how hard Plum has to work, and when it's time for birth."),
("map","a","So if a pregnant woman bleeds, ask: when? Early: ectopic, miscarriage, or a mole. Late, soft, and no pain: previa. Late, hard, and painful: abruption. In labor, with an old scar, a sudden tearing pain, and the baby's heart drops: the uterus has ruptured. And after the birth, when the placenta won't come off: accreta."),
("ck2","a","Quick check. Four months after a normal birth, a woman coughs blood. There are round spots in her lungs. Which test do you do?"),
("ck2","b","hCG! It could be choriocarcinoma."),
("ck3","a","Quick check. During the birth, she suddenly can't breathe, and the pressure crashes. Then she bleeds from everywhere. What is it?"),
("ck3","b","An amniotic fluid embolism, with DIC."),
("case1","a","Three patients. Case one. Week ten. The uterus is too big, and she vomits all day. The ultrasound shows a snowstorm, and no baby. What do you do after you've emptied the uterus?"),
("case1","b","Measure hCG again and again."),
("case2","a","Case two. The water broke twenty-six hours ago. Now she has a fever of thirty-nine, and her uterus hurts. The baby's heart beats one hundred and eighty times a minute. What does she need?"),
("case2","b","Antibiotics, and birth. The bag is infected."),
("case3","a","Case three. Three months after a mole. hCG went down, but now it's rising again. There are spots in the lungs. She isn't pregnant. What helps?"),
("case3","b","Chemotherapy. It can cure her."),
("end","a","So, Plum's list. Empty egg, only the father: complete mole. Two sperm: partial mole. hCG comes back: chemotherapy. Fever, and the water broke: chorioamnionitis. Birth, no air, and bleeding: amniotic fluid embolism. Small baby: look at the placenta."),
("end","b","This is MedPath Academy. Our patient's hCG fell to zero, and it stayed there. So: after a mole, never stop counting too early. Next: infections that climb."),
]
SAY=[("MedPath","Med Path"),("DIC","D I C"),("hCG","H C G"),("TSH","T S H"),("p57","P fifty-seven"),("CPR","C P R"),("CMV","C M V"),("E. coli","E coli")]
IPA={"villi":"vˈɪlaɪ","trophoblasts":"tɹˈoʊfəblˌæsts","trophoblastic":"tɹˌoʊfəblˈæstɪk","neoplasia":"nˌiːoʊplˈeɪʒə","choriocarcinoma":"kˌoːɹioʊkˌɑːɹsɪnˈoʊmə","placenta":"pləsˈɛntə","preeclampsia":"pɹˌiːɪklˈæmpsiə","chorioamnionitis":"kˌoːɹioʊˌæmniənˈaɪɾɪs","amniotic":"ˌæmniˈɑːɾɪk","embolism":"ˈɛmbəlˌɪzəm","coli":"kˈoʊlaɪ","neutrophils":"nˈuːtɹəfˌɪlz","previa":"pɹˈiːviə","abruption":"əbɹˈʌpʃən","accreta":"əkɹˈiːɾə","ectopic":"ɛktˈɑːpɪk","chromosomes":"kɹˈoʊməsˌoʊmz","sepsis":"sˈɛpsɪs","doppler":"dˈɑːplɚ","gestational":"dʒɛstˈeɪʃənəl","thyroid":"θˈaɪɹɔɪd"}
MED=1
KEY=1
BPM=86
POPS=[("mole","a",.35),("mole","a",.45),("mole","b",.12),("map","a",.15),("map","a",.35),("map","a",.5)]
HITS=[("hook","a",.55),("afe","a",.12)]
