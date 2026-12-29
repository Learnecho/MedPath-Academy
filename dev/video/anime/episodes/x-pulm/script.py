# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Sofia is thirty four. At her sister's wedding, she dances for one minute, and then, everything goes black. For a year, doctors told her: it's stress, it's asthma. But the problem is hidden between her heart and her lungs. The small arteries there are almost closed!"),
("hook","b","Meet Gimi. He is cyclic G M P, a little ring who does yoga inside the muscle of the vessel. When Gimi stretches, the muscle relaxes, and the vessel opens. But someone hates yoga. P D E five, the cutter, cuts every ring he can find."),
("prob","a","Look at the plan. The right heart pumps blood through the lungs. Normally, this is easy, like blowing through a wide pipe. In pulmonary arterial hypertension, the small arteries are tight, and their walls grow thick. So the right heart pushes, gets big, and gets tired. First, short breath. Then swollen legs. Then fainting."),
("prob","b","And why are they tight? Four messages are out of balance. Two open the vessel: nitric oxide, and prostacyclin. Here, there's too little of both. One closes it: endothelin. Here, there's too much. And one says: grow! That's activin. So we have four roads, and four groups of drugs."),
("no","a","Road one: nitric oxide. Noa, the gas, slips from the lining into the muscle, and switches on an enzyme, guanylate cyclase. The enzyme makes Gimi, and the vessel opens. Then P D E five cuts Gimi. Sildenafil and tadalafil hold the cutter still. So Gimi lives longer, and the vessel stays open."),
("no","b","Riociguat takes another way. It pushes the enzyme itself, even when Noa is missing. So it makes more rings. But never give both together! More rings, and no cutter: the pressure in the whole body can crash. And riociguat harms a baby in the womb, so test for pregnancy first."),
("ck1","a","Quick check. Sildenafil works. But what does it need, to work at all?"),
("ck1","b","Nitric oxide. Without it, there are no rings to protect."),
("et","a","Road two: endothelin, the strongest squeezer in the body. Bosentan and macitentan block both of its receptors, A and B. Ambrisentan blocks mostly A. You can hear it in the name: sentan. Now the squeeze is gone, and the wall grows more slowly."),
("et","b","The price? They can badly harm an unborn child. So: a pregnancy test before the start, and safe contraception. Bosentan can hurt the liver, so we check the blood every month. It also makes birth control pills weaker. And all of them can bring swollen legs, and a little anemia."),
("pg","a","Road three: prostacyclin. It opens the vessel over cyclic A M P, and it calms platelets. Epoprostenol is the strongest helper for very sick patients. But it lives only for minutes, so a pump gives it into a vein, day and night. If the pump stops, the pressure in the lungs can jump back, and that can kill. Treprostinil lasts longer: under the skin, inhaled, or as a tablet. Selexipag is a tablet, too."),
("pg","b","And every open vessel tells you the side effects. A red, hot face. A headache. Pain in the jaw with the first bite. Diarrhea. And low blood pressure."),
("ck2","a","Quick check. A patient has epoprostenol through a pump. The line is blocked. How fast must you act?"),
("ck2","b","Within minutes. The drug is gone almost at once, and the pressure jumps back."),
("sota","a","Road four is new: sotatercept. The first three open the door. This one works on the wall. It catches activin, the message that says grow. So the thick wall can become thinner. One injection every three weeks. In a big study, it cut the risk of getting worse by about three quarters. The price: more red cells, fewer platelets, nosebleeds, and small red spots on the skin."),
("plan","a","So how do we begin? First, measure the pressure with a catheter in the right heart. Then ask: why is it high? If the left heart or the lung is the cause, treat that first. These drugs can even do harm there. If old clots are the cause, a surgeon may remove them. And in a few patients, a test with nitric oxide opens the vessels at once. They can live for years with a simple calcium channel blocker. Most others start with two drugs together."),
("ed","a","And now, the same ring in another place. For an erection, nerves release nitric oxide. Gimi relaxes the arteries of the penis, blood flows in, and fills two soft cylinders. They swell, and press the veins closed, so the blood stays. In many men, Gimi is cut too fast. Sildenafil, vardenafil, and tadalafil stop the cutter. But without desire, there's no nitric oxide, and nothing happens."),
("ed","b","The side effects? Headache, red face, a blocked nose. Sildenafil can make the world look blue, because it also touches the cutter in the eye. An erection for more than four hours is an emergency. And the big rule: never with nitrates, the drugs for chest pain! Both together make a flood of rings. The pressure crashes. And always ask about the heart, because weak erections can be the first sign of sick arteries."),
("ck3","a","Quick check. A man has chest pain. Last night, he took tadalafil. The nurse brings nitroglycerin. What do you say?"),
("ck3","b","Stop! After tadalafil, no nitrates for two days. After sildenafil, for one day."),
("sofia","a","Back to Sofia. The catheter shows a high pressure in her lung arteries, and a healthy left heart. She starts two tablets: tadalafil, and ambrisentan. She also learns about safe contraception. After four months, she walks further, but not far enough. So her team adds sotatercept."),
("sofia","b","One year later, there's another party. Sofia dances one song. Then a second song. Then she sits down, not because she must, but because the cake is here. And in her lungs, Gimi stretches."),
("case1","a","Now, three patients. Case one. A woman takes bosentan. After two months, she feels sick, and her liver enzymes are eight times too high. What do you do?"),
("case1","b","Stop bosentan. This is its best known danger."),
("case2","a","Case two. A man has a weak left heart. The pressure in his lungs is high, too. Someone wants to give him ambrisentan. What do you say?"),
("case2","b","No. The cause is the left heart. Treat the heart failure."),
("case3","a","Case three. A woman takes riociguat for old clots in her lungs. Her husband gives her his sildenafil, to try. What can happen?"),
("case3","b","Her blood pressure can crash. Riociguat and sildenafil never go together."),
("end","a","So remember Gimi. Sildenafil and tadalafil stop the cutter. Riociguat makes more rings. The sentans block the squeezer, and harm an unborn child. Prostacyclins open the vessels: never stop the pump. Sotatercept makes the wall thinner. And the golden rule: no nitrates with the cutter blockers."),
("end","b","This is MedPath Academy. Next: the drugs that calm the brain, and bring sleep."),
]
SAY=[("P D E five","pee-dee-ee-five")]
IPA={"pee-dee-ee-five":"pˌiːdˌiːˌiːfˈaɪv","gimi":"ɡˈiːmi","noa":"nˈoʊə","sofia":"soʊfˈiːə","guanylate":"ɡwˈɑːnəlˌeɪt","cyclase":"sˈaɪkleɪs","prostacyclin":"pɹˌɑːstəsˈaɪklɪn","prostacyclins":"pɹˌɑːstəsˈaɪklɪnz","endothelin":"ˌɛndoʊθˈiːlɪn","activin":"ˈæktɪvɪn","sildenafil":"sɪldˈɛnəfˌɪl","tadalafil":"tədˈæləfˌɪl","vardenafil":"vɑːɹdˈɛnəfˌɪl","riociguat":"ɹˌiːoʊsˈɪɡjuːˌæt","bosentan":"boʊsˈɛntən","macitentan":"mˌæsɪtˈɛntən","ambrisentan":"ˌæmbɹɪsˈɛntən","sentan":"sˈɛntən","sentans":"sˈɛntənz","epoprostenol":"ˌɛpoʊpɹˈɑːstənˌɔːl","treprostinil":"tɹɛpɹˈɑːstənˌɪl","selexipag":"səlˈɛksɪpˌæɡ","sotatercept":"sˌoʊtətˈɜːsɛpt","nitroglycerin":"nˌaɪtɹoʊɡlˈɪsɚɹɪn","nitrates":"nˈaɪtɹeɪts","penis":"pˈiːnɪs","contraception":"kˌɑːntɹəsˈɛpʃən","anemia":"ənˈiːmiə","catheter":"kˈæθɪɾɚ"}
MED=1
KEY=4
BPM=120
POPS=[("prob","b",.15),("prob","b",.3),("prob","b",.5),("prob","b",.65),("pg","b",.2),("pg","b",.4)]
HITS=[("hook","a",.38),("hook","b",.02),("hook","b",.75),("no","b",.4),("ed","b",.45),("sota","a",.05)]
