# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Irina tunes pianos. Her hands must be calm. But since spring, they shake so much that every string sounds wrong. Her heart runs at one hundred thirty, even at night. She eats for two, and still, nine kilos are gone. And yesterday, she shouted at a piano. What is burning in her?"),
("hook","b","Meet Tyro. He is thyroid hormone, T four: a clover leaf with four iodine beads. In the cells, he drops one bead, and becomes T three. And T three turns up the fire, everywhere. Irina has far too many Tyros. Today, you'll learn how to stop the factory, and how to replace it."),
("fac","a","How is Tyro made? First, the gland pumps iodide out of the blood. Second, an enzyme, T P O, glues iodine onto a big protein, and joins the pieces. Third, the finished Tyros wait in the store. It's enough for weeks! Fourth, a signal from the brain, T S H, opens the store. Fifth, in the organs, T four becomes T three. Five steps. So, five places for a drug."),
("met","a","Methimazole blocks T P O. No new Tyros! But the store is still full. So Irina feels better only after some weeks. That's why she also gets propranolol. It doesn't stop the factory. But it calms the hands and the heart, today. With asthma, be careful with it."),
("met","b","Now, the danger. Rarely, the white blood cells vanish. The sign is fever, or a sore throat, mostly in the first three months. So stop the tablets, and check the blood the same day! Then there's a sister drug: propylthiouracil, P T U. It also keeps T four from becoming T three. But it can destroy the liver. That's its boxed warning. So methimazole comes first."),
("ck1","a","Quick check. A man has taken methimazole for six weeks. Now he has a fever, and a very sore throat. What do you do first?"),
("ck1","b","Stop the drug, and count the white cells."),
("preg","a","And in pregnancy? Early on, methimazole can harm the child: a hole in the skin of the head, or a closed nose or gullet. So before pregnancy, and in the first three months, P T U is used. And later? Many doctors change back, to protect the mother's liver. But the guideline of twenty twenty six says: it isn't clear which way is better. And with mild disease, some women need no drug at all."),
("rai","a","Two ways are final. Radioactive iodine goes in through the same pump, and burns the factory from inside. That takes months. Never in pregnancy, or while breastfeeding: the child's gland would burn, too. And it can make sick eyes worse. The other way is surgery. After both, the factory is mostly gone. So Irina will need Tyro as a tablet, for life."),
("eye","a","In Graves disease, the tissue behind the eyes can swell, too. Smoking makes it much worse. Two antibodies cover a growth receptor there: teprotumumab, and since June twenty twenty six, veligrotug. So the eyes go back. The price: muscle cramps, high sugar, and sometimes, lost hearing."),
("storm","a","Now, the worst night: thyroid storm. High fever, a racing heart, confusion, vomiting. First, propranolol, for the heart. Second, P T U, to close the factory, and to keep T three low. Third, but at least one hour later: iodine drops. So much iodine shocks the gland, and it closes the store. But if it comes too early, the factory builds new Tyros from it! Fourth, hydrocortisone."),
("storm","b","Cool the patient with acetaminophen, not with aspirin. Aspirin pushes Tyro off his carrier protein. And look for the trigger: an infection, surgery, or forgotten tablets."),
("ck2","a","Quick check. A woman is in thyroid storm. When do you give the iodine drops?"),
("ck2","b","At least one hour after P T U. First close the factory."),
("inf","a","But not every fast thyroid makes too much. In thyroiditis, the gland is inflamed, and the store leaks. The factory is already resting. So methimazole is useless here! Propranolol helps, and for the painful kind, ibuprofen, or prednisone. And amiodarone, a heart drug full of iodine, can push the gland both ways: too fast, or too slow."),
("lev","a","Now, the opposite: too little. Cold, tired, slow, and T S H is high. The answer is Tyro himself: levothyroxine. From him, the body makes as much T three as it needs. He stays in the blood for about a week. So one tablet a day is enough. And we check T S H only after six to eight weeks."),
("lev","b","Take him with water, on an empty stomach, before breakfast. Iron and calcium hold him in the gut: four hours apart! When pregnancy begins, the need goes up at once, by about a quarter. In old people with weak hearts, start low. Too much Tyro means atrial fibrillation, and thin bones. And he is no diet pill. That's his boxed warning."),
("ck3","a","Quick check. A woman is well on levothyroxine. Then she starts iron tablets. Two months later, her T S H is high. Why?"),
("ck3","b","Iron holds the hormone in the gut. Keep them four hours apart."),
("myx","a","And the coldest night: myxedema coma. An old woman, thirty-two degrees, a slow heart, hardly awake. Hydrocortisone comes first, because her adrenal glands may be weak, too. Then levothyroxine, into the vein. And normal blankets, no hot water bottle: heat opens the vessels, and the pressure falls."),
("back","a","Back to Irina. Methimazole and propranolol. After five weeks, her hands were still. But two years later, the fire came back. So she chose radioactive iodine. Today, she swallows one Tyro every morning. Then she opens the big piano in the concert hall, and strikes one key. She listens for a long time. One note. Perfectly clean."),
("case1","a","Now, three patients. Case one. A woman has Graves disease. She takes methimazole, and she wants a baby this year. What do you suggest?"),
("case1","b","Change to P T U before the pregnancy, or cure the disease first."),
("case2","a","Case two. After a cold, a man has a painful neck. He's sweaty and fast. His iodine scan is almost empty. Which drug is useless?"),
("case2","b","Methimazole. The store is leaking, and the factory is resting."),
("case3","a","Case three. An old man with angina has a slow thyroid. How do you start levothyroxine?"),
("case3","b","With a small dose, and slowly up. His heart needs time."),
("end","a","So remember Tyro. Methimazole: blocks T P O, and fever means stop. P T U: early pregnancy and storm, but watch the liver. Iodine drops: one hour after P T U. Radioactive iodine: never in pregnancy. Levothyroxine: empty stomach, T S H after six weeks. Propranolol: calms at once."),
("end","b","This is MedPath Academy. Next: a blanket for every fire. Corticosteroids."),
]
SAY=[]
IPA={'irina': 'ɪɹˈiːnə', 'tyro': 'tˈaɪɹoʊ', 'tyros': 'tˈaɪɹoʊz', 'methimazole': 'məθˈɪməzˌoʊl', 'propylthiouracil': 'pɹˌoʊpəlθˌaɪoʊjˈʊɹəsˌɪl', 'teprotumumab': 'tˌɛpɹətˈuːməmˌæb', 'veligrotug': 'vəlˈɪɡɹətˌʌɡ', 'levothyroxine': 'lˌiːvoʊθaɪɹˈɑːksiːn', 'myxedema': 'mˌɪksədˈiːmə', 'propranolol': 'pɹoʊpɹˈænəlˌɑːl', 'thyroiditis': 'θˌaɪɹɔɪdˈaɪɾɪs', 'hydrocortisone': 'hˌaɪdɹoʊkˈɔːɹtɪzˌoʊn', 'amiodarone': 'ˌæmiˈoʊdəɹˌoʊn', 'iodide': 'ˈaɪədˌaɪd', 'gullet': 'ɡˈʌlɪt', 'adrenal': 'ədɹˈiːnəl', 'angina': 'ændʒˈaɪnə', 'aspirin': 'ˈæspɹɪn', 'asthma': 'ˈæzmə', 'atrial': 'ˈeɪtɹiəl', 'fibrillation': 'fˌɪbɹɪlˈeɪʃən', 'graves': 'ɡɹˈeɪvz', 'hormone': 'hˈɔːɹmoʊn', 'ibuprofen': 'ˌaɪbjuːpɹˈoʊfən', 'iodine': 'ˈaɪədˌaɪn', 'iron': 'ˈaɪɚn', 'prednisone': 'pɹˈɛdnɪsˌoʊn', 'thyroid': 'θˈaɪɹɔɪd', 'vein': 'vˈeɪn'}
MED=1
KEY=2
BPM=104
POPS=[("fac","a",.03),("met","a",.03),("preg","a",.03),("rai","a",.03),("eye","a",.03),("inf","a",.03),("lev","a",.03)]
HITS=[("hook","a",.9),("hook","b",.03),("met","b",.02),("storm","a",.03),("myx","a",.03),("back","a",.9)]
