# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a. Part 1 of the lesson wbc-basics-leukocytosis (granulocytes).
S=[
("hook","a","A woman has a fever. Last week, she had chemotherapy. The doctor looks for pus. There's none. No red wound. No abscess. Everything looks quiet. But tonight, without help, she could die. What is missing?"),
("hook","b","This is Basil. He's a basophil, the rarest white cell in the blood. He's shy, and hardly anybody notices him. But if you ever see a crowd of him, be careful. Today, he shows you his army."),
("team","a","Five kinds of soldiers. Neutrophils come first. They eat bacteria and fungi. Lymphocytes: T cells kill infected cells, and B cells make antibodies. Monocytes leave the blood, and become macrophages. Eosinophils fight worms, and join in allergy. And basophils, like Basil, release histamine."),
("team","b","When the white count isn't normal, never look only at the total. Ask: which cell is it? And use the real number, not the percent. Ninety percent lymphocytes sounds like a lot. But maybe there are just no neutrophils left."),
("pen","a","Too few neutrophils: neutropenia. That's less than fifteen hundred in a microliter. Under five hundred, it's severe. Why does it happen? One: the marrow doesn't make them. Chemotherapy, radiation, aplastic anemia, leukemia, or no B12 and folate. Two: they're used up, or trapped. Severe sepsis, antibodies, or a big spleen. Three: a drug. Clozapine, carbimazole, sulfasalazine, or trimethoprim with sulfa. So, a new drug and a fever? Count the neutrophils today."),
("feb","a","And now we understand the woman. Pus is made of dead neutrophils. No neutrophils, no pus! The germs come from her own skin, and her own gut: staphylococci, and Pseudomonas. Later, fungi: Candida, and Aspergillus. The fever may be the only sign. So this is an emergency. Take blood cultures. Then give a broad antibiotic at once. It must hit Pseudomonas, too. Don't wait for the results."),
("ck1","a","Quick check. The white count is one thousand. Twenty percent are neutrophils. The patient has a fever. How many neutrophils does he have?"),
("ck1","b","Only two hundred. That's severe neutropenia, with a fever. Cultures, and antibiotics, now."),
("phil","a","Now, too many neutrophils: neutrophilia. Most often, it's bacteria. But it can also be dead tissue, as in a heart attack. Or surgery, stress, or smoking. And here's a trick. Many neutrophils don't swim in the blood. They hold on to the vessel wall. Steroids make them let go. So the count goes up, without any infection."),
("shift","a","In a big fight, the marrow sends out soldiers that aren't ready: bands, and even younger cells. This is a left shift. They were made in a hurry. So you see dark, rough granules: toxic granulation. And pale blue spots: Döhle bodies. All this tells you: it's a reaction, not a cancer."),
("leuk","a","But sometimes, the count goes above fifty thousand. Is it a strong reaction to an infection? That's a leukemoid reaction. Or is it chronic myeloid leukemia, CML? Now look for Basil! Many basophils: think of CML. Then test an enzyme in the neutrophils, called LAP. In a reaction, it's high, because these are real fighters. In CML, it's low. And here's the proof: chromosomes nine and twenty-two swap pieces, and make a new gene, BCR-ABL1."),
("ck2","a","Quick check. The white count is ninety thousand. Many basophils. LAP is low. The spleen is big, and there's no infection. Which test proves the diagnosis?"),
("ck2","b","BCR-ABL1. It's chronic myeloid leukemia, with the Philadelphia chromosome."),
("eos","a","Too many eosinophils? Remember three words: allergy, drugs, worms. Allergy, like asthma. Drugs, like in DRESS: a rash, fever, and sick organs, some weeks after a new drug. And worms that wander through the body: Strongyloides, Ascaris, Trichinella. More rarely, it's a vasculitis, weak adrenal glands, or a lymphoma. If the count stays very high for months, it can damage the heart."),
("eos","b","And one warning. Before you give steroids, think of Strongyloides. Steroids send the guards away. Then the worms spread through the gut, the lungs, and the whole body. That can kill."),
("ck3","a","Quick check. A man grew up in the tropics. His eosinophils are high. Now he needs steroids for his asthma. Which worm do you test for first?"),
("ck3","b","Strongyloides. It can live in the body for many years, without a sound."),
("case1","a","Now, three patients. Case one. A man of thirty takes clozapine, since six weeks ago. Now he has a fever, a sore throat, and ulcers in his mouth. What do you do first?"),
("case1","b","Stop the drug, and count the neutrophils at once. Clozapine can wipe them out."),
("case2","a","Case two. A woman of forty-five has taken prednisone for three days. Her neutrophils are high. She has no fever, and no left shift. She feels well. Why is the count high?"),
("case2","b","The steroid made the neutrophils let go of the vessel wall. There's no infection."),
("case3","a","Case three. A man of seventy has severe pneumonia. The white count is sixty thousand. There's a left shift, with toxic granules, and Döhle bodies. LAP is high. No basophils. What is it?"),
("case3","b","A leukemoid reaction. It's a very strong answer to an infection. It's not leukemia."),
("end","a","So: ask which cell, and use the real number. No neutrophils: no pus, and fever is an emergency. Left shift, toxic granules, Döhle bodies: a reaction. Many basophils, and low LAP: think of CML. Eosinophils: allergy, drugs, worms."),
("end","b","This is MedPath Academy. Basil can hide again. But one group is still waiting: the lymphocytes. Next: mono, and swollen lymph nodes."),
]
S=[(a,b,c.replace("takes clozapine, since six weeks ago.","started clozapine six weeks ago.")) for a,b,c in S]
SAY=[("B12","B twelve"),("CML","C M L"),("LAP","lap"),("BCR-ABL1","B C R able one"),("DRESS","dress"),("microliter","micro liter"),("Döhle","deuhla"),("MedPath","Med Path")]
IPA={"basil":"bˈæzəl","basophil":"bˈeɪsəfˌɪl","basophils":"bˈeɪsəfˌɪlz","neutropenia":"nˌuːtɹəpˈiːniə","neutrophilia":"nˌuːtɹəfˈɪliə","eosinophils":"ˌiːəsˈɪnəfˌɪlz","aplastic":"eɪplˈæstɪk","folate":"fˈoʊleɪt","clozapine":"klˈoʊzəpˌiːn","carbimazole":"kɑːɹbˈɪməzˌoʊl","sulfasalazine":"sˌʌlfəsˈæləziːn","trimethoprim":"tɹaɪmˈɛθəpɹɪm","staphylococci":"stˌæfɪləkˈɑːksaɪ","pseudomonas":"sˌuːdəmˈoʊnəs","candida":"kˈændɪdə","aspergillus":"ˌæspɚdʒˈɪləs","deuhla":"dˈɜːlə","leukemoid":"luːkˈiːmɔɪd","myeloid":"mˈaɪəlˌɔɪd","strongyloides":"stɹˌɑːndʒɪlˈɔɪdiːz","ascaris":"ˈæskəɹɪs","trichinella":"tɹˌɪkɪnˈɛlə","vasculitis":"vˌæskjəlˈaɪɾɪs","prednisone":"pɹˈɛdnɪsˌoʊn","anemia":"ənˈiːmiə","sepsis":"sˈɛpsɪs","abscess":"ˈæbsɛs"}
MED=1
KEY=4
BPM=102
POPS=[("team","a",.1),("team","a",.3),("team","a",.55),("team","a",.7),("team","a",.88)]
HITS=[("hook","a",.35),("feb","a",.2),("leuk","a",.45),("eos","b",.15)]
