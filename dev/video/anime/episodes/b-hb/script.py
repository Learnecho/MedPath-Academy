# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A young man gets a throat spray before a stomach test. Twenty minutes later, he's blue! The doctors give him pure oxygen. Nothing changes. Then they take some blood. It isn't red. It's brown, like chocolate. What happened to his blood?"),
("hook","b","This is Tetra. She's hemoglobin: four protein chains, with four seats for oxygen. And she has two opposite jobs. In the lungs, she must hold oxygen tight. In the muscles, she must let it go. How can one molecule do both?"),
("heme","a","Look at one seat. It's called heme: a flat ring, with an iron in the middle. This iron is iron two plus. It holds one oxygen. From the other side, a histidine holds the iron. So one hemoglobin carries four oxygens. And one red cell has about two hundred seventy million hemoglobins!"),
("myo","a","Muscle has her little brother: myoglobin. He has only one chain, and one seat. He grabs oxygen, and he holds it very tight. He gives it back only when the muscle is almost empty. He's a good store, but a bad delivery man."),
("tr","a","Tetra is smarter. She has two shapes. Without oxygen, she's tense: the T state. Salt bridges tie her four chains together, and the seats are hard to take. The first oxygen has to push. But when it sits down, it pulls on the iron, and some bridges break."),
("tr","b","Now she begins to relax: the R state. The next oxygens sit down easily. One helps the other. This is called cooperativity."),
("curve","a","That's why her curve looks like an S. In the lungs, the oxygen pressure is about one hundred, and she's almost full. In resting tissue, it's forty. She's still seventy-five percent full: a good reserve. In a working muscle, it's twenty. Now she has given away about two thirds. She's half full at twenty-seven. This number is called P50."),
("ck1","a","Quick check. Which shape of hemoglobin holds oxygen tightly?"),
("ck1","b","The R state: relaxed, full, and tight. The T state lets oxygen go."),
("bohr","a","But how does she know which muscle needs more? The muscle tells her! It makes carbon dioxide, acid, and heat. The protons build the salt bridges again. So she becomes tense, and drops her oxygen exactly there. The curve moves to the right. This is the Bohr effect."),
("co2","a","On the way back, she takes the trash. About seventy percent of the carbon dioxide travels as bicarbonate, in the plasma. A part sits on the ends of her chains, never on the iron. In the lungs, new oxygen pushes protons and carbon dioxide off again. This is the Haldane effect."),
("bpg","a","She has one more helper: BPG. Red cells make it from glycolysis. It's very negative, and it fits into the middle of the tense shape, like a wedge in a door. So she lets oxygen go more easily. High in the mountains, or with anemia, red cells make more BPG. In old stored blood, there's less of it."),
("hbf","a","A baby in the womb uses another hemoglobin: HbF. It has two alpha chains, and two gamma chains. Gamma chains hold BPG only weakly. So HbF holds oxygen tighter, and can take it from the mother's blood. After birth, beta chains slowly replace the gamma chains. This takes about six months."),
("ck2","a","Quick check. A muscle works hard. Acid, heat, and carbon dioxide go up. Where does the curve move?"),
("ck2","b","To the right. That means: more oxygen for the muscle that needs it."),
("co","a","Now, the thieves. Carbon monoxide has no color, and no smell. It sits on the same iron, more than two hundred times stronger than oxygen. And it does a second bad thing. It locks the other seats in the R state. So the oxygen that's left can't get out. The curve moves left."),
("co","b","And the normal finger sensor is fooled. It can show one hundred percent, while the brain is starving! So don't trust it. Give pure oxygen at once, and measure carbon monoxide in the blood."),
("met","a","And our blue man? The spray changed his iron, from two plus to three plus. That's methemoglobin. Iron three plus can't hold oxygen. And the other seats hold their oxygen too tight. The blood turns brown, and the finger sensor stays near eighty-five percent, even with pure oxygen."),
("met","b","The treatment is methylene blue. It helps the red cell to change the iron back to two plus. Yes! He turns pink again. But be careful with G6PD deficiency. There, the drug doesn't work, and it can destroy red cells."),
("hbs","a","Now, one wrong bead. In HbS, glutamate number six of the beta chain becomes valine. Valine is oily, so it makes a sticky patch. When oxygen leaves, the molecules join into long fibers, and the red cell becomes a sickle. In HbC, the same glutamate becomes lysine. HbC makes crystals, not fibers, and the disease is milder."),
("thal","a","Sometimes a chain is normal, but there's too little of it. This is thalassemia. For alpha, you have four genes, and usually some are deleted. For beta, you have two genes, usually with small mutations. In severe beta thalassemia, the lonely alpha chains stick together, and kill young red cells in the bone marrow."),
("ck3","a","Quick check. Which iron can't carry oxygen?"),
("ck3","b","Iron three plus. Hemoglobin with this iron is called methemoglobin."),
("case1","a","Now, three patients. Case one. On a cold night, a mother and two children wake up with headache and vomiting. There's an old gas heater in the room. The finger sensor shows ninety-nine percent. What do you do first?"),
("case1","b","Give pure oxygen, and measure carbon monoxide. The sensor can't see the difference."),
("case2","a","Case two. A woman moves to a town, four thousand meters high. In the first days, she's weak. After some days, her tissues get more oxygen. Her lungs didn't change. What went up inside her red cells?"),
("case2","b","BPG. It moves the curve to the right, so hemoglobin lets go more easily."),
("case3","a","Case three. A boy was healthy at birth. Now he's eight months old, very pale, and his spleen is big. He has almost only HbF. Why did he become sick only now?"),
("case3","b","Beta chains are missing. Gamma chains protected him, until they were switched off. It's beta thalassemia major."),
("end","a","So remember Tetra. Tense lets go, relaxed holds tight. Right shift means release: acid, heat, carbon dioxide, and BPG. Left shift means locked: carbon monoxide, HbF, and methemoglobin. And only iron two plus can carry oxygen."),
("end","b","This is MedPath Academy. Next: collagen, the rope that holds you together."),
]
SAY=[("P50","peefx"),("BPG","beepx"),("HbF","aitchbeef"),("HbS","aitchbees"),("HbC","aitchbeec"),("G6PD","geesixpd"),("T state","teex state"),("R state","arx state"),("an S.","an essx.")]
IPA={"tetra":"tˈɛtɹə","peefx":"pˈiː fˈɪfti","beepx":"bˌiːpˌiːdʒˈiː","aitchbeef":"ˌeɪtʃbˌiːˈɛf","aitchbees":"ˌeɪtʃbˌiːˈɛs","aitchbeec":"ˌeɪtʃbˌiːsˈiː","geesixpd":"dʒˌiːsˌɪkspˌiːdˈiː","teex":"tˈiː","arx":"ˈɑːɹ","essx":"ˈɛs","heme":"hˈiːm","histidine":"hˈɪstədˌiːn","myoglobin":"mˌaɪəɡlˈoʊbɪn","hemoglobin":"hˈiːməɡlˌoʊbɪn","hemoglobins":"hˈiːməɡlˌoʊbɪnz","methemoglobin":"mɛthˈiːməɡlˌoʊbɪn","cooperativity":"koʊˌɑːpɚɹətˈɪvɪɾi","bohr":"bˈɔːɹ","haldane":"hˈɔːldeɪn","bicarbonate":"baɪkˈɑːɹbənət","glycolysis":"ɡlaɪkˈɑːləsɪs","methylene":"mˈɛθəlˌiːn","glutamate":"ɡlˈuːtəmˌeɪt","valine":"vˈeɪliːn","lysine":"lˈaɪsiːn","thalassemia":"θˌæləsˈiːmiə","monoxide":"mənˈɑːksaɪd","anemia":"ənˈiːmiə","gamma":"ɡˈæmə","plasma":"plˈæzmə"}
MED=1
KEY=-2
BPM=104
POPS=[("heme","a",.12),("heme","a",.3),("heme","a",.55),("tr","a",.3),("tr","b",.3),("bpg","a",.4),("hbs","a",.3),("thal","a",.3),("thal","a",.55)]
HITS=[("hook","a",.33),("hook","a",.78),("co","a",.2),("met","b",.45),("co","b",.2)]
