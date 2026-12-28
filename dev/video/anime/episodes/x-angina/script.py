# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","The first snow. Hank is sixty one, and he shovels. After five minutes, a heavy stone sits on his chest. He stops, and the stone goes away. He shovels again: the stone is back! In his pocket, there's a tiny tablet. He puts it under his tongue, and two minutes later, the pain melts. But what did it open? Not what you think!"),
("hook","b","Meet Noa. She is a puff of gas: nitric oxide. Two atoms, and she lives only for seconds. Wherever she goes, vessels relax. The tiny tablet is full of her. Today, she shows us how to help a hungry heart, and which drug she must never meet."),
("money","a","Think of money. The heart earns oxygen, and it spends oxygen. It already takes almost all the oxygen out of its blood. So if it works more, it needs more flow. And the left heart gets its blood mostly in the pause between two beats. A fast heart has short pauses. So it spends more, and earns less!"),
("money","b","What costs the most? Three things. A fast beat. A strong squeeze. And a tight wall: a big, full heart that pushes against high pressure. In Hank, a plaque makes the pipe narrow. At rest, it's enough. With the shovel, it isn't. We can't wash the plaque away in two minutes. But we can make the heart spend less!"),
("vein","a","So what does Noa do? In the muscle of the vessel, she switches on an enzyme that makes cyclic GMP. The muscle relaxes. And now the surprise: at low doses, she opens mostly the veins. Blood waits in the legs, and less comes back. The heart gets smaller, its wall gets soft, and it needs less oxygen. That's the main trick!"),
("vein","b","She also opens the big coronary arteries, and stops a cramp. Under the tongue, the drug goes directly into the blood, and skips the liver. Patients learn: sit down first, because the pressure falls. And if the pain is not better after five minutes, it could be a heart attack: call the ambulance."),
("side","a","The side effects are the same trick in the wrong place. Vessels around the brain open: headache! The skin gets warm. The pressure falls: dizzy. And the body answers with a fast heart, and that costs oxygen again. So we often add a beta blocker."),
("side","b","And vessels get tired of her. If the nitrate is there all day and all night, it hardly works after one day. This is tolerance. So give the vessels a pause of ten to twelve hours, mostly at night."),
("ck1","a","Quick check. What is the main way nitroglycerin helps Hank?"),
("ck1","b","It opens the veins. Less blood comes back, the heart gets smaller, and needs less oxygen."),
("never","a","Now, the forbidden meeting. Noa makes cyclic GMP. An enzyme, P D E five, clears it away. Sildenafil and tadalafil block this enzyme. Together with a nitrate, the messenger piles up, all vessels open, and the pressure crashes! At least one day apart for sildenafil, two days for tadalafil. So always ask, kindly, and without shame."),
("never","b","And two hearts need a lot of blood coming back: a heart attack of the right ventricle, and a thick heart that closes its own exit. Don't take the blood away from them."),
("beta","a","Weapon two: beta blockers. The heart beats slower and softer, and the pressure falls. Everything gets cheaper. And the pause gets longer, so more blood flows in. But never stop them suddenly! The receptors have multiplied, and the angina comes back like a storm. And be careful in asthma, or with a very slow pulse."),
("calc","a","Weapon three: calcium blockers. Two families. Amlodipine works on the arteries. The pressure falls, and the heart pushes more easily. The price: swollen ankles. Verapamil and diltiazem work on the heart, too: slower, and softer. But don't mix them with a beta blocker: the heart could almost stop. And not in a weak heart."),
("cramp","a","And sometimes, there's no big plaque at all. Mia wakes up at five in the morning, with strong chest pain. The E C G is wild, and ten minutes later, everything is normal. Her artery had a cramp! This is vasospastic angina. Calcium blockers and nitrates stop it. Beta blockers can make it worse. Smoking, cocaine, and migraine drugs like sumatriptan can start it."),
("ck2","a","Quick check. Chest pain at rest, early in the morning, and clean coronary arteries. Which drug prevents the next attack?"),
("ck2","b","Diltiazem, a calcium blocker. It keeps the artery from cramping."),
("leak","a","Still not enough? Ranolazine. In a hungry heart cell, a sodium door closes too slowly. Sodium leaks in, then calcium, and the muscle can't relax. Ranolazine closes this late leak. Heart rate and pressure stay the same! It makes the Q T a little longer. And keep it away from clarithromycin, and from liver cirrhosis."),
("team","a","Now look at the team. The nitrate makes the heart fast. The beta blocker stops that. The beta blocker makes the heart bigger. The nitrate stops that. Two drugs, and each one repairs the mistake of the other. Beautiful!"),
("team","b","But to be honest: these drugs stop the pain. They don't stop the plaque. A longer life comes from a statin, from aspirin, from no more smoking, and from good blood pressure. And pain at rest, or pain that gets worse every day? That's an emergency."),
("ck3","a","Quick check. A man took tadalafil yesterday evening. Now he has chest pain. Which drug must he not get?"),
("ck3","b","Nitroglycerin. Within two days of tadalafil, his pressure could crash."),
("hill","a","Back to Hank. He gets a beta blocker, a statin, aspirin, and his little tablets. They live in their dark glass bottle, because light and air destroy them. In spring, he walks up the hill with his granddaughter, and the stone stays away. And the snow? Now, his neighbor has a machine!"),
("case1","a","Now, three patients. Case one. A man wears a nitrate patch, day and night. In the first days, it was wonderful. Now, after two weeks, his angina is back. What do you do?"),
("case1","b","Take the patch off every night. The vessels need a pause, and then it works again."),
("case2","a","Case two. A woman takes metoprolol. Another doctor adds verapamil. The next day, she faints, and her pulse is thirty two. What happened?"),
("case2","b","Both drugs slow the A V node. Together, they almost stopped it."),
("case3","a","Case three. A man has a heart attack, with low pressure and clear lungs. The right side of his heart is hit. He gets nitroglycerin, and his pressure falls to sixty. Why?"),
("case3","b","His right heart needs full veins. The nitrate took the blood away. He needs fluid, and an open artery."),
("end","a","So remember Noa. Angina is about oxygen: earn more, or spend less. Nitrates open veins, and make the heart small and soft. Beta blockers make it slow and gentle. Calcium blockers open arteries, and stop cramps. Ranolazine closes the late leak. Give nitrates a pause at night, and never sildenafil!"),
("end","b","This is MedPath Academy. Next: how to fish cholesterol out of the blood."),
]
SAY=[("cyclic GMP","cyclic gee-em-pee")]
IPA={"gee-em-pee":"dʒˌiːˌɛmpˈiː","noa":"nˈoʊə","mia":"mˈiːə","nitric":"nˈaɪtɹɪk","nitrate":"nˈaɪtɹeɪt","nitrates":"nˈaɪtɹeɪts","nitroglycerin":"nˌaɪtɹoʊɡlˈɪsɚɹɪn","sildenafil":"sɪldˈɛnəfˌɪl","tadalafil":"tədˈæləfˌɪl","amlodipine":"æmlˈoʊdɪpˌiːn","verapamil":"vəɹˈæpəmˌɪl","diltiazem":"dɪltˈaɪəzˌɛm","metoprolol":"mətˈoʊpɹəlˌɔːl","ranolazine":"ɹənˈoʊləzˌiːn","clarithromycin":"klɐɹˌɪθɹoʊmˈaɪsɪn","cirrhosis":"sɚɹˈoʊsɪs","angina":"ændʒˈaɪnə","vasospastic":"vˌeɪzoʊspˈæstɪk","coronary":"kˈɔːɹənˌɛɹi","sumatriptan":"sˌuːmətɹˈɪptæn","ventricle":"vˈɛntɹɪkəl","statin":"stˈætɪn","sodium":"sˈoʊdiəm","plaque":"plˈæk"}
MED=1
KEY=0
BPM=104
POPS=[("money","b",.1),("money","b",.16),("money","b",.24),("side","a",.35),("side","a",.5),("side","a",.62)]
HITS=[("hook","a",.2),("hook","a",.45),("hook","b",.03),("vein","a",.38),("never","a",.6),("cramp","a",.42),("hill","a",.55)]
