# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Grace is forty five. After a flight of eleven hours, her left leg is thick, warm, and painful. Two days later, she can't breathe! A clot from her leg is stuck in her lung. Tonight, her life hangs on one small protein in her own blood. And on a chain of sugar that wakes him up."),
("hook","b","Meet Andy. He is antithrombin, the policeman of the blood. He catches the two most dangerous clotting factors: ten A, and thrombin. But Andy is slow. He yawns, he walks. Then comes heparin, a chain of sugar. It takes his hand, and suddenly, he is a thousand times faster!"),
("scene","a","Look at the crime scene. A vessel is hurt, or the blood stands still. One factor wakes the next, like falling dominoes. All roads meet at factor ten A. Ten A makes thrombin. And Rin, the thrombin flame, turns fibrinogen into fibrin, the net that holds the clot."),
("scene","b","People say: blood thinner. But these drugs don't make blood thin, and they don't dissolve the clot. They take one domino away. So the clot can't grow, and the body has time to clean it up."),
("hep","a","Drug one: heparin into the vein. The long chain holds Andy and thrombin together. So thrombin and ten A are both caught. It works at once, and it's gone in a few hours. That's good before an operation, or with sick kidneys. We measure it with the a P T T, or with the anti ten A test."),
("hep","b","The short chains, like enoxaparin, can't hold thrombin. So they mostly stop ten A. One or two injections a day under the skin, usually without tests. But they leave through the kidney. And the antidote? Protamine. It's positive, heparin is negative, so they stick together. For the short chains, it works only in part."),
("hit","a","And now, a strange trap. Between day five and ten of heparin, the platelets fall by half. You expect bleeding. But the patient gets clots! Antibodies grab heparin, together with a platelet protein, P F four, and wake up all the platelets. This is called HIT."),
("hit","b","So stop every heparin, even the flush in the line. And give another blood thinner, like argatroban or bivalirudin. No platelets, if there's no bleeding. And no warfarin, until the platelets are back."),
("ck1","a","Quick check. Day seven of heparin. The platelets fall from two hundred and forty to ninety, and the leg swells. What do you do?"),
("ck1","b","Stop all heparin, and give argatroban. This is HIT, until you prove it's not."),
("warf","a","Drug two: warfarin. The liver gives four factors a hook, so they can hold on to the clot: two, seven, nine, and ten. For this hook, it needs vitamin K. Warfarin blocks the recycling of vitamin K. So new factors come out without a hook. But the old ones are still there! That's why the full effect needs about five days."),
("warf","b","And the start is dangerous. Protein C, one of the brakes, needs the same hook, and it disappears early. So in the first days, blood can clot more easily, and even skin can die. That's why we give heparin together with it, for at least five days, until the I N R is between two and three."),
("diva","a","Warfarin is a diva. Many antibiotics, amiodarone, and azole antifungals push the I N R up. Rifampin, carbamazepine, and Saint John's wort push it down. So does a sudden pile of spinach. And in pregnancy, it can harm the baby. Pregnant women get heparin, because it can't cross the placenta."),
("ck2","a","Quick check. Why do we give heparin during the first days of warfarin?"),
("ck2","b","Because protein C, a natural brake, falls early. Heparin protects the patient until warfarin really works."),
("doac","a","Drug three: the direct ones. Rivaroxaban, apixaban, and edoxaban sit right in factor ten A. It's in the name: X A ban! Dabigatran sits in thrombin. Just tablets, no I N R, few problems with food, and less bleeding in the brain. So they are the first choice for most vein clots, and for most people with atrial fibrillation."),
("doac","b","But not for everyone! Not with a mechanical heart valve. Not with a very narrow mitral valve. Not in pregnancy. And not in severe antiphospholipid syndrome. Check the kidney. And don't stop them without a plan, because then the clots come back."),
("rev","a","And when it bleeds? Stop the drug, press, and give blood if needed. After warfarin: vitamin K, and PCC, a concentrate of the missing factors. Vitamin K needs hours. PCC works in minutes. After dabigatran: idarucizumab, an antibody that catches it. After the X A bans: PCC. The decoy, andexanet, left the American market at the end of twenty twenty five, because of too many clots."),
("ck3","a","Quick check. A man on warfarin falls, and bleeds into his brain. His I N R is six. What does he need?"),
("ck3","b","Vitamin K into the vein, and PCC. One is for later, and one is for right now."),
("grace","a","Back to Grace. Heparin at once, and Andy runs! Her pressure is stable, so she doesn't need a drug that dissolves clots. The next day, she breathes better, and she changes to apixaban. At least three months. And then, her team asks: how high is the risk of a new clot? And how high is the risk of bleeding?"),
("grace","b","Half a year later, she flies again. She stands up, she walks, she drinks water. Her leg is thin. And Andy? He walks through her blood, slowly, and yawns. A quiet night for the police."),
("case1","a","Now, three patients. Case one. A woman has a mechanical heart valve. She is tired of blood tests, and asks for apixaban instead of warfarin. What do you say?"),
("case1","b","No. With a mechanical valve, only warfarin is proven. The direct drugs let clots grow on it."),
("case2","a","Case two. A man takes warfarin, and his I N R was always fine. Five days ago, he started trimethoprim with sulfamethoxazole. Now his gums bleed, and the I N R is seven. Why?"),
("case2","b","The antibiotic blocks the enzyme that breaks down warfarin. So the level climbs."),
("case3","a","Case three. A woman takes dabigatran. She has a car accident, and bleeds into her belly. Which drug brings her clotting back in minutes?"),
("case3","b","Idarucizumab. It catches dabigatran, and holds it tight."),
("end","a","So remember Andy. Heparin makes him fast: antidote, protamine. Falling platelets with new clots: HIT, stop all heparin. Warfarin takes the hook away: watch the I N R. Its antidote is vitamin K with PCC. The X A bans and dabigatran go straight to the target. And all of them have the same price: bleeding."),
("end","b","This is MedPath Academy. Next: the drugs that calm the platelets."),
]
SAY=[("a P T T","ay-pee-tee-tee"),("PCC","pee-see-see"),("X A ban!","ex ay ban!"),("X A bans","ex ay bans"),("ten A","ten-ay"),("Ten A","ten-ay")]
IPA={"ay-pee-tee-tee":"ˌeɪpˌiːtˌiːtˈiː","pee-see-see":"pˌiːsˌiːsˈiː","ten-ay":"tˌɛnˈeɪ","ex":"ˈɛks","ay":"ˈeɪ","andy":"ˈændi","rin":"ɹˈɪn","antithrombin":"ˌæntiθɹˈɑːmbɪn","thrombin":"θɹˈɑːmbɪn","fibrinogen":"faɪbɹˈɪnədʒən","fibrin":"fˈaɪbɹɪn","heparin":"hˈɛpɚɹɪn","enoxaparin":"ɪnˌɑːksəpˈæɹɪn","protamine":"pɹˈoʊtəmˌiːn","argatroban":"ɑːɹɡˈætɹəbˌæn","bivalirudin":"bˌaɪvəlˈɪɹuːdɪn","warfarin":"wˈɔːɹfɚɹɪn","amiodarone":"ˌæmiˈoʊdəɹˌoʊn","azole":"ˈeɪzoʊl","rifampin":"ɹɪfˈæmpɪn","carbamazepine":"kˌɑːɹbəmˈæzəpˌiːn","rivaroxaban":"ɹˌɪvəɹˈɑːksəbˌæn","apixaban":"əpˈɪksəbˌæn","edoxaban":"ɛdˈɑːksəbˌæn","dabigatran":"dˌæbɪɡˈætɹæn","mitral":"mˈaɪtɹəl","atrial":"ˈeɪtɹiəl","fibrillation":"fˌɪbɹɪlˈeɪʃən","antiphospholipid":"ˌæntifˌɑːsfoʊlˈɪpɪd","idarucizumab":"ˌaɪdəɹuːsˈɪzuːmˌæb","andexanet":"ændˈɛksənˌɛt","trimethoprim":"tɹaɪmˈɛθəpɹˌɪm","sulfamethoxazole":"sˌʌlfəmɛθˈɑːksəzˌoʊl","diva":"dˈiːvə","placenta":"pləsˈɛntə"}
MED=1
KEY=-4
BPM=122
POPS=[("scene","a",.2),("scene","a",.28),("scene","a",.36),("doac","b",.12),("doac","b",.28),("doac","b",.42)]
HITS=[("hook","a",.45),("hook","b",.03),("hook","b",.88),("hit","a",.02),("hit","a",.42),("warf","a",.45),("grace","a",.08)]
