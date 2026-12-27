# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","This baby is six weeks old. She's pink, and she looks healthy. But watch her when she drinks. She stops after a minute. She sweats. She breathes fast, and she doesn't gain weight. And her heart makes a loud, rough sound. In the first week, she was fine! So what happened?"),
("hook","b","Ask Duke. Duke is the ductus arteriosus, a small bridge between two big arteries. Before birth, he's a hero. After birth, he must close, and go to sleep. And he knows the secret of every baby's heart."),
("fet","a","Before birth, the baby doesn't breathe air. The oxygen comes from the placenta. The lungs are folded, and their vessels are tight. So the blood takes three shortcuts. One: the ductus venosus, around the liver. Two: the foramen ovale, a little door from the right atrium to the left. And three: Duke. He sends the blood from the lung artery straight into the aorta."),
("fet","b","Then comes the first cry! The lungs fill with air, and their vessels open. More blood comes back to the left atrium, and it pushes the little door shut. Oxygen goes up, prostaglandins go down, and Duke closes. Over the next weeks, the pressure in the lungs falls, and falls. And now you understand our baby. If there's a hole, more and more blood can rush into the lungs."),
("lr","a","After birth, the left side is strong, and the right side is weak. So through a hole, the blood flows from left to right. It's red blood, so the baby is pink. But it runs to the lungs again, and again, and again. The lungs get wet, and the heart does double work. That's why she breathes fast, and sweats, and can't drink."),
("vsd","a","Hole number one: the ventricular septal defect, VSD. It's the most common one in babies. The hole is between the two ventricles, usually near the top. With every beat, blood shoots through it. So you hear a harsh murmur during the whole systole, at the left lower edge of the breastbone. And here's the trap: a small hole can be louder than a big one! Small holes often close by themselves. The big ones flood the lungs."),
("ck1","a","Quick check. A baby of two months breathes fast, and doesn't grow. A harsh murmur lasts the whole systole, at the left lower sternal border. What is it?"),
("ck1","b","A ventricular septal defect. Left to right, so she's pink."),
("asd","a","Hole number two is between the atria: the atrial septal defect, ASD. The pressure difference is small, so it's quiet. Some people only find out as adults. The right heart always gets too much blood. So the pulmonary valve always closes late, breathing in, or breathing out. That's the clue: a fixed split of the second heart sound. Most of these holes are in the middle: secundum. A low one, next to the valves, is called primum."),
("asd","b","And sometimes, the whole center of the heart is missing. That's the atrioventricular canal. One big hole, one common valve, and all four rooms are connected. Think of Down syndrome. Almost half of these children have a heart defect, and this is the typical one. So every newborn with Down syndrome gets an echo of the heart."),
("pda","a","And number three is Duke himself. Sometimes he stays open, above all in premature babies. Now, blood runs from the aorta into the lung artery, in systole, and in diastole. It never stops. So the murmur never stops. It sounds like a machine, under the left collarbone. And the pulse is strong and jumping, because blood runs away in diastole. Prostaglandin E keeps Duke awake. So ibuprofen or indomethacin can put him to sleep. And rubella in pregnancy can leave him open."),
("ck2","a","Quick check. A premature baby has a murmur that never stops, like a machine, and a jumping pulse. Which drug can close the ductus?"),
("ck2","b","Ibuprofen, or indomethacin. Less prostaglandin, and the ductus closes."),
("eis","a","Now, the story that nobody wants. A big hole stays open, for years. The lung arteries get too much blood, and too much pressure. So they build thick walls, and they get narrow and hard. The pressure on the right side climbs, and climbs. The murmur gets softer, and the parents think: it's better! No. One day, the right side is stronger than the left. And the blood turns around. Dark blood flows into the body, and the pink child turns blue. That's Eisenmenger syndrome."),
("eis","b","The fingertips get thick and round: clubbing. The bone marrow makes too many red cells. And now, closing the hole can kill! It's the emergency exit of the right heart. So the rule is simple: close a big hole early, before the lungs change."),
("ck3","a","Quick check. A woman of twenty-four had a big VSD, and nobody closed it. Now she's blue, and her fingertips are thick. The murmur is almost gone. What happened?"),
("ck3","b","The shunt turned around. Eisenmenger syndrome: now it's right to left."),
("case1","a","Now, three patients. Case one is our baby. Six weeks old, and pink. She sweats when she drinks, and she has a VSD. Why was she fine in the first week?"),
("case1","b","The pressure in her lungs was still high. When it fell, the blood rushed in."),
("case2","a","Case two. A woman of thirty-five gets tired on the stairs. There's a soft murmur, and the second heart sound is split, breathing in, and breathing out. What is it?"),
("case2","b","An atrial septal defect. The fixed split gives it away."),
("case3","a","Case three. A newborn with Down syndrome breathes fast. The echo shows one big hole in the center, and one valve instead of two. What is it?"),
("case3","b","A complete atrioventricular canal."),
("end","a","So, before birth, there are three shortcuts. After birth, the left side wins, and a hole floods the lungs: a pink baby with wet lungs. The whole systole: VSD. A fixed split: ASD. A machine that never stops: the open ductus. The whole center: think of Down syndrome. And if a big hole stays open, the blood turns around, and pink turns blue."),
("end","b","This is MedPath Academy. And Duke? He finally sleeps. But some babies are blue from the first day, and they need Duke awake. Next: blue babies, and narrow places."),
]
SAY=[("VSD","V S D"),("ASD","A S D"),("MedPath","Med Path")]
IPA={"ductus":"dˈʌktəs","arteriosus":"ɑːɹtˌɪɹiˈoʊsəs","venosus":"vɪnˈoʊsəs","foramen":"fɚɹˈeɪmən","ovale":"oʊvˈɑːleɪ","aorta":"eɪˈɔːɹtə","atrium":"ˈeɪtɹiəm","atria":"ˈeɪtɹiə","atrial":"ˈeɪtɹiəl","septal":"sˈɛptəl","systole":"sˈɪstəliː","diastole":"daɪˈæstəliː","secundum":"sɪkˈʌndəm","primum":"pɹˈaɪməm","atrioventricular":"ˌeɪtɹioʊvɛntɹˈɪkjʊlɚ","prostaglandin":"pɹˌɑːstəɡlˈændɪn","prostaglandins":"pɹˌɑːstəɡlˈændɪnz","ibuprofen":"ˌaɪbjuːpɹˈoʊfən","indomethacin":"ˌɪndoʊmˈɛθəsɪn","rubella":"ɹuːbˈɛlə","eisenmenger":"ˈaɪzənmˌɛŋɚ","placenta":"pləsˈɛntə","sternal":"stˈɜːnəl","echo":"ˈɛkoʊ"}
MED=1
KEY=5
BPM=92
POPS=[("fet","a",.42),("fet","a",.58),("fet","a",.78)]
HITS=[("fet","b",.03),("eis","a",.7),("vsd","a",.62)]
