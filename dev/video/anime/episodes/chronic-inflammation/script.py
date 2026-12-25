# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","This man coughs all night. He sweats through his shirt. He's losing weight. And it has gone on for three months."),
("hook","b","Deep in his lung, two cells are guarding a prison. Inside, the enemy is still alive. If the guards stop talking to each other, the wall falls."),
("hook","c","Why can't the body win? And why does the fight itself do so much damage?"),
("def","a","Chronic inflammation lasts for weeks, months, or years. And it's not just old acute inflammation. The cells are different. Acute means fluid and neutrophils. Chronic means macrophages, lymphocytes, and plasma cells."),
("def","b","And three things happen at the same time. Fighting. Breaking. And rebuilding. Imagine you repair a house while it's still on fire. That's why organs slowly fill with scars."),
("cause","a","So what keeps the fire burning? Something that won't go away. One: an infection the body can't finish, like tuberculosis, syphilis, or some fungi. Two: something it can't digest, like silica dust, asbestos, or the fat in an artery wall."),
("cause","b","Three: a target that is always there. In autoimmune disease, it's your own tissue, as in rheumatoid arthritis or inflammatory bowel disease. In asthma, it's harmless dust that comes back every day."),
("cast","a","Who does the work? In the center is Inspector Mac, the macrophage. He came from a blood monocyte. He lives long, and he can even divide in the tissue. And this is Tia. She's a CD4 helper T cell. She gives the orders."),
("cast","b","Plasma cells make antibodies. The nucleus sits on one side, and it looks like a clock face. Eosinophils come for parasites and allergy. And mast cells work in both, acute and chronic."),
("ck1","a","Quick check. Under the microscope, you see a cell with its nucleus pushed to one side, like a clock face. Which cell is it?"),
("ck1","b","A plasma cell. It makes antibodies, and it's a sign of chronic inflammation."),
("loop","a","Now, the engine. Mac shows Tia a piece of the enemy, and he releases IL-12. IL-12 tells her: become a Th1 cell."),
("loop","b","Tia answers with interferon gamma. Now Mac gets stronger. He kills better, he shows more pieces, and he makes more IL-12. So Tia sends more interferon. Each one switches the other on. That's the loop."),
("loop","c","Other helper T cells call other guests. Th2 calls the eosinophils. Th17 calls the neutrophils."),
("mode","a","Mac has two modes. Interferon gamma and pieces of germs make M1, the killer. IL-4 and IL-13 make M2, the builder. He calms things down, and helps repair. In real tissue, most macrophages are somewhere in between."),
("tool","a","So he carries three toolkits. Signals: TNF, IL-1, and IL-6 bring fever. IL-8 calls neutrophils. Weapons: oxygen radicals and enzymes. They kill germs, but they also leak, and destroy the tissue nearby. And building tools: growth factors, for new vessels and collagen."),
("ck2","a","Quick check. Which signal from the T cell turns Mac into M1, the killer?"),
("ck2","b","Interferon gamma. IL-4 and IL-13 make M2, the builder."),
("gran","a","But what if they can't kill the enemy, even together? Then they lock it in. The macrophages press together into a tight ball. This ball is called a granuloma."),
("gran","b","These macrophages become big and pink, and pack like tiles. They're called epithelioid histiocytes. They look like epithelium, but they aren't. Around them stands a ring of lymphocytes. The enemy is trapped, but not always dead."),
("giant","a","Some macrophages melt together into one giant cell. If the nuclei stand along the edge, like a horseshoe, it's a Langhans giant cell. Think of tuberculosis, and also sarcoidosis. If the nuclei are scattered, it's a foreign body giant cell. Think of a stitch, or a splinter."),
("cas","a","Now look at the center. Is it dead, soft, and crumbly, like cheese? That's a caseating granuloma. Think of tuberculosis first, and then of fungi, like histoplasma."),
("cas","b","No dead center? That's non-caseating. Think of sarcoidosis, Crohn disease, a foreign body, or beryllium. But rule out infection first. Cat scratch disease has its own look: a star shape, full of neutrophils."),
("tnf","a","What holds this prison together? Two signals. Interferon gamma keeps Mac active. TNF keeps the wall standing. Now a patient with rheumatoid arthritis takes a drug that blocks TNF. The wall can fall, and sleeping tuberculosis wakes up. So test before the first dose."),
("tnf","b","And some children are born with a broken IL-12 or interferon signal. Their wall is weak from the start. Even the BCG vaccine, a weakened living germ, can spread through the body."),
("ck3","a","Quick check. A patient will start infliximab, a drug that blocks TNF. Which hidden infection must you look for first?"),
("ck3","b","Tuberculosis. TNF holds the granuloma together. Block it, and the germ can escape."),
("fib","a","While they fight, others rebuild. A signal called VEGF grows new vessels. TGF beta tells the fibroblasts to lay down collagen. The scar is strong, but it can't do the organ's work. That's how you get liver cirrhosis, a stiff lung after silica, and a narrow bowel in Crohn disease."),
("body","a","And the whole body feels it. TNF and IL-1 bring fever, and take the hunger away. TNF also breaks down muscle and fat. This wasting is called cachexia."),
("body","b","IL-6 makes the liver release hepcidin. Hepcidin locks iron inside Mac. So iron in the blood is low, but the stores are full. That's anemia of chronic disease. And after many years, AA amyloid can fill the kidneys."),
("case1","a","Now, three patients. Case one. It's the man from the beginning. Three months of cough, night sweats, and weight loss. There's a hole in the top of his lung. The biopsy shows granulomas with a cheesy center, and giant cells with a horseshoe of nuclei. What does he have?"),
("case1","b","Tuberculosis. A cheesy center and Langhans giant cells, in the upper lung, are classic."),
("case2","a","Case two. A young woman has a dry cough, painful red bumps on her shins, and blurred vision. The lymph nodes on both sides of her chest are big, and her calcium is high. The granulomas have no dead center, and no germs are found. What is it?"),
("case2","b","Sarcoidosis. Non-caseating granulomas, and infection was ruled out."),
("case3","a","Case three. A man has had rheumatoid arthritis for many years. Now he's anemic. His blood iron is low, but his ferritin is high, and iron pills don't help. Where is his iron?"),
("case3","b","Locked inside his macrophages. IL-6 raised his hepcidin. This is anemia of chronic disease."),
("end","a","So, chronic means it lasts, because the trigger stays. IL-12 goes to Tia, and interferon gamma comes back. TNF holds the wall. A cheesy center: tuberculosis and fungi. No dead center: sarcoid, Crohn, and foreign bodies."),
("end","b","This is MedPath Academy. Next: wound healing. How does the body close a hole?"),
]
SAY=[("IL-10","I L ten"),("IL-12","I L twelve"),("IL-13","I L thirteen"),("IL-1","I L one"),("IL-4","I L four"),("IL-6","I L six"),("IL-8","I L eight"),("Th17","T H seventeen"),("Th1","T H one"),("Th2","T H two"),("TGF beta","T G F beta"),("TNF","T N F"),("CD4","C D four"),("M1","M one"),("M2","M two"),("BCG","B C G"),("VEGF","vedge eff"),("AA amyloid","A A amyloid")]
IPA={"monocyte":"mˈɑːnəsˌaɪt","tia":"tˈiːə","epithelioid":"ˌɛpəθˈiːliˌɔɪd","histiocytes":"hˈɪstiəsˌaɪts","langhans":"lˈɑːŋhɑːnz","sarcoidosis":"sˌɑːɹkɔɪdˈoʊsɪs","sarcoid":"sˈɑːɹkɔɪd","granuloma":"ɡɹˌænjəlˈoʊmə","granulomas":"ɡɹˌænjəlˈoʊməz","caseating":"kˈeɪsiˌeɪɾɪŋ","non-caseating":"nˌɑːn kˈeɪsiˌeɪɾɪŋ","cachexia":"kəkˈɛksiə","hepcidin":"hˈɛpsɪdɪn","infliximab":"ɪnflˈɪksɪmˌæb","eosinophils":"ˌiːoʊsˈɪnəfˌɪlz","crohn":"kɹˈoʊn","beryllium":"bəɹˈɪliəm","vedge":"vˈɛdʒ","interferon":"ˌɪntɚfˈɪɹɑːn","ferritin":"fˈɛɹɪtɪn","silica":"sˈɪlɪkə"}
MED=1
KEY=3
BPM=88
POPS=[("cause","a",.25),("cause","a",.62),("cast","a",.7),("cast","b",.02),("cast","b",.5),("cast","b",.8),("tool","a",.15),("tool","a",.5),("tool","a",.8)]
HITS=[("hook","a",.02),("hook","b",.4),("hook","b",.85),("def","b",.3),("def","b",.36),("def","b",.42),("gran","a",.6),("tnf","a",.72)]
