# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a. Part 2 of the lesson extrinsic-hemolysis-polycythemia.
S=[
("hook","a","A man steps out of a hot shower. And his whole skin starts to itch, like fire. His face is deep red. His head hurts. And in his vessels, the blood is as thick as syrup. He doesn't have too few red cells. He has far too many! Who ordered them?"),
("hook","b","This is Epo. That's short for erythropoietin. He's a messenger from the kidney. When oxygen is low, he runs to the bone marrow, and he calls: more red cells, please! So today, we ask one question. Was it Epo?"),
("what","a","Too many red cells: that's polycythemia. Hemoglobin and hematocrit are high. Thick blood flows slowly. So it can clot. But first, be sure. The hematocrit is a share: how much of the blood is red cells. Now, take away some plasma. The number of cells is the same. But their share goes up! This is relative polycythemia."),
("what","b","Think of a patient who lost water. Or took too many diuretics. Or has bad burns. Or a stressed smoker, with high blood pressure. Give the fluid back, and the hematocrit is normal again."),
("fork","a","But if there really are too many red cells, it's absolute polycythemia. And now, measure Epo. Is Epo low? Then nobody ordered these cells. The marrow works on its own. That's polycythemia vera. Is Epo high? Then somebody ordered them. That's secondary polycythemia. One hormone, and the road splits."),
("ck1","a","Quick check. A man worked all day in the hot sun, and drank nothing. His hematocrit is fifty-six. After two liters of fluid, it's normal. Which type was it?"),
("ck1","b","Relative. He never had too many red cells. He had too little plasma."),
("jak","a","Now, polycythemia vera. On a normal day, Epo rings at the young red cell. Inside, a switch goes on. It's called JAK2. The cell divides, and the switch goes off again. In polycythemia vera, one mutation holds the switch down: V617F. Now it's always on. The marrow doesn't need Epo anymore. And it's not only red cells. White cells and platelets go up, too. The kidney sees plenty of oxygen, and keeps Epo at home. So Epo is low."),
("see","a","What does the patient feel? Headache, and blurred vision, because the blood is thick. A red face. Itching after a hot shower, because histamine is set free. Burning, red hands and feet: tiny platelet clots. The spleen is big. So many cells are made and broken down that uric acid goes up. That means gout. Stomach ulcers. And clots in strange places, like the veins of the liver. This is Budd-Chiari syndrome."),
("trt","a","The treatment is almost too simple. Take blood away, again and again, until the hematocrit is under forty-five. Add aspirin in a low dose, against clots. If the risk is high, because of age, or an old clot, add hydroxyurea. Ruxolitinib is another choice. It blocks the switch. And watch the patient for life. After many years, the marrow can turn into a scar, or into acute leukemia."),
("ck2","a","Quick check. The hematocrit is fifty-eight. Epo is low. The JAK2 switch is stuck, and the spleen is big. What do you do first?"),
("ck2","b","Take blood. Bring the hematocrit under forty-five, and give low-dose aspirin."),
("sec","a","Now, the other road. Epo is high. Most often, he has a good reason: there's too little oxygen. Sick lungs, as in COPD. Life on a high mountain. A heart defect, where blue blood skips the lungs. Sleep apnea. And smoking, because carbon monoxide takes the seats of oxygen. The marrow does what Epo says. But only red cells go up. White cells and platelets are normal. The spleen isn't big, and there's no itching."),
("sec","b","But what if there's enough oxygen, and Epo is still high? Then somebody sends false orders. Look for a tumor. First, in the kidney. Then the liver, the cerebellum, and the uterus. Or somebody used a needle: doping, with Epo, or with testosterone."),
("ck3","a","Quick check. A man has a high hematocrit, and high Epo. His lungs are fine, and his oxygen is normal. There's blood in his urine. What do you look for?"),
("ck3","b","A kidney tumor. It makes Epo, without any need for it."),
("plan","a","So, three types, and three answers. Vera: take blood away. Secondary: treat the reason. Give oxygen, stop smoking, find the tumor. Relative: give fluid. If you mix them up, you can do harm. So measure Epo, test JAK2, and look at the oxygen, before you treat."),
("case1","a","Now, three patients. Case one. A man of sixty-two itches after every hot shower. His face is red, and his hands burn. Red cells, white cells, and platelets are all high. Epo is low. Which gene is mutated?"),
("case1","b","JAK2. This is polycythemia vera. All three cell lines are up, without any order."),
("case2","a","Case two. A man of sixty-five has smoked for forty years. He has COPD, and his oxygen is low. The hematocrit is fifty-five. White cells and platelets are normal. How is his Epo?"),
("case2","b","High. The kidney feels the low oxygen, and calls for more red cells."),
("case3","a","Case three. A woman of thirty-eight has belly pain, and her liver is swollen. There's a clot in the liver veins. The hematocrit is fifty-two, and the platelets are high. Which test do you order for her blood disease?"),
("case3","b","A JAK2 test. A clot in the liver veins can be the first sign of polycythemia vera."),
("end","a","So: a high hematocrit, and one question. Is it real? If plasma is missing, it's relative. Epo low, and JAK2 stuck: vera. Itching, big spleen, clots. Take blood. Epo high: secondary. Low oxygen, or a tumor. And the danger is always thick blood, and clots."),
("end","b","This is MedPath Academy. Epo can rest now. But in the marrow, another army is getting ready. Next: the white blood cells."),
]
SAY=[("Epo","eepo"),("JAK2","jack two"),("V617F","V six seventeen F"),("COPD","C O P D"),("MedPath","Med Path")]
IPA={"eepo":"ˈiːpoʊ","erythropoietin":"ᵻɹˌɪθɹoʊpˈɔɪətɪn","polycythemia":"pˌɑːlisaɪθˈiːmiə","hematocrit":"hᵻmˈæɾəkɹɪt","vera":"vˈɛɹə","diuretics":"dˌaɪjʊɹˈɛɾɪks","budd":"bˈʌd","chiari":"kiˈɑːɹi","hydroxyurea":"haɪdɹˌɑːksijʊɹˈiːə","ruxolitinib":"ɹˌʌksoʊlˈɪɾɪnɪb","apnea":"ˈæpniə","cerebellum":"sˌɛɹəbˈɛləm","testosterone":"tɛstˈɑːstəɹoʊn","histamine":"hˈɪstəmiːn","uric":"jˈʊɹɪk","gout":"ɡˈaʊt","aspirin":"ˈæspɹɪn"}
MED=1
KEY=-1
BPM=106
POPS=[("sec","a",.28),("sec","a",.36),("sec","a",.45),("sec","a",.53),("plan","a",.2),("plan","a",.4),("plan","a",.6)]
HITS=[("hook","a",.12),("jak","a",.45),("trt","a",.15)]
