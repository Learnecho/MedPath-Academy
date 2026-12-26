# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a. Part 2 of the lesson wbc-basics-leukocytosis (lymphocytes, mono, lymph nodes).
S=[
("hook","a","A student has a terrible sore throat. He gets amoxicillin. Two days later, his whole body is covered with a red rash. Is it an allergy? No! And one week later, a small bump in a football game could kill him. Why?"),
("hook","b","This is Cody. He's a T cell with a badge: CD8. A killer, but a gentle one. When he's angry, he grows big and blue, and he hugs every red cell he meets. He knows what's wrong with the student."),
("lym","a","Too many lymphocytes: lymphocytosis. First, look at the age. In a child, or a young adult, it's usually a virus: mono, cytomegalovirus, HIV, or hepatitis. Or whooping cough: its toxin locks the lymphocytes in the blood. The cells all look different, and it's over in some weeks."),
("lym","b","In an older person, if the count stays high for months, think of chronic lymphocytic leukemia: CLL. Small cells, and every one looks the same. They break easily on the glass. We call these smudge cells. If you aren't sure, flow cytometry shows whether they're all one clone."),
("ck1","a","Quick check. A man of seventy feels well. For eight months, his lymphocytes have been high. They're small, and all alike, with smudge cells. What do you think of?"),
("ck1","b","Chronic lymphocytic leukemia. Old age, a long time, and all the same cells."),
("ebv","a","Now, infectious mononucleosis. Mono, for short. It comes from the Epstein-Barr virus, in saliva. That's why it's called the kissing disease. The virus goes into B cells. Its door is CD21. The B cells don't look special. But Cody and his friends see the danger, and grow into an army."),
("ebv","b","So here's the exam trick. The virus lives in B cells. But the big, strange cells in the smear are T cells, mostly CD8. We call them atypical lymphocytes. They have a lot of blue cytoplasm, and it bends around the red cells."),
("sym","a","What does the patient feel? Fever. A very sore throat. Swollen nodes, above all at the back of the neck. And he's so tired, for weeks. The spleen is often big, and the liver can be a little sick. And the rash? If a patient with mono gets amoxicillin, a rash is common. It isn't a true penicillin allergy. And against a virus, the antibiotic was no help anyway."),
("tst","a","How do you test it? The Monospot looks for special antibodies, called heterophile. They're IgM, and they make the red cells of a horse, or a sheep, clump. It's fast. But in the first days, and in small children, it can be negative. Then test for the virus itself. VCA IgM: he's sick now. EBNA IgG: it was long ago."),
("spl","a","And the football game? The spleen is full of angry cells. It's big, and soft. One hit, and it can tear. So: no contact sports, and no heavy lifting, until the doctor says it's safe. And sudden pain in the upper left belly? That's an emergency."),
("ck2","a","Quick check. In mono, which cells carry the virus? And which cells look strange in the smear?"),
("ck2","b","The virus is in B cells. The strange, big cells are CD8 T cells."),
("mim","a","What if it looks like mono, but the Monospot stays negative? First, think of cytomegalovirus. More fever and more liver trouble, but less sore throat. Then toxoplasmosis, from raw meat, or from a cat. Then a fresh HIV infection. This matters most in pregnancy, because cytomegalovirus and toxoplasmosis can harm the unborn baby. And in a weak immune system, they can come back."),
("node","a","Now, put your fingers on a lymph node. In an infection, it's soft. It hurts. It moves under your finger. And it sits close to the problem: a sore throat, and the neck node grows. A cat scratch on the hand, and the node in the arm grows. Nodes everywhere? Think of a disease of the whole body: mono, HIV, or lymphoma. After the infection, the node gets small again."),
("node","b","But a dangerous node is different. It doesn't hurt. It doesn't move. And it keeps growing. As hard as a stone: think of a cancer that has spread. Like rubber: think of lymphoma. Be very careful above the collarbone. On the left, it can come from a cancer in the belly. We call it Virchow's node. Other alarm signs: fever, night sweats, weight loss, and more than four to six weeks."),
("bio","a","Then don't wait, and don't try one more antibiotic. You need tissue. For lymphoma, take out the whole node. A thin needle only gives you loose cells. You also need to see how the node is built."),
("ck3","a","Quick check. A node above the left collarbone. Hard, not painful, and growing for six weeks. What do you do?"),
("ck3","b","A biopsy. Hard, fixed, and growing means cancer, until you prove it's something else."),
("case1","a","Now, three patients. Case one. A student of nineteen has a fever, a sore throat, swollen nodes at the back of his neck, and a big spleen. He wants to play rugby on Saturday. What do you tell him?"),
("case1","b","No rugby. He has mono, and his spleen could tear."),
("case2","a","Case two. A pregnant woman has fever, and strange lymphocytes. Her liver values are high. Her throat is fine. The Monospot is negative. Which virus do you test for first?"),
("case2","b","Cytomegalovirus. It looks like mono without the sore throat, and it can harm the baby."),
("case3","a","Case three. A man of sixty-seven has lost six kilos, and he sweats at night. A node above his left collarbone is hard, and doesn't move. Two antibiotics didn't help. What's the next step?"),
("case3","b","Take out the node, and look at it under the microscope. Don't lose more time."),
("end","a","So: young, and many different lymphocytes: a virus. Old, for months, and all the same: CLL. Mono: the virus is in B cells, but the big blue cells are CD8 T cells. Protect the spleen. Soft, sore, and moving: a good node. Hard, fixed, and growing: biopsy."),
("end","b","This is MedPath Academy. Cody can rest. But sometimes, a white cell forgets how to grow up. Next: acute leukemia."),
]
SAY=[("CD8","C D eight"),("CD21","C D twenty one"),("CLL","C L L"),("IgM","I g M"),("IgG","I g G"),("VCA","V C A"),("EBNA","ebna"),("HIV","H I V"),("MedPath","Med Path")]
IPA={"cody":"kˈoʊdi","amoxicillin":"əmˌɑːksɪsˈɪlɪn","lymphocytosis":"lˌɪmfoʊsaɪtˈoʊsɪs","mononucleosis":"mˌɑːnoʊnˌuːkliˈoʊsɪs","cytomegalovirus":"sˌaɪtoʊmˌɛɡəloʊvˈaɪɹəs","toxoplasmosis":"tˌɑːksoʊplæzmˈoʊsɪs","heterophile":"hˈɛtəɹəfˌaɪl","ebna":"ˈɛbnə","atypical":"eɪtˈɪpɪkəl","cytoplasm":"sˈaɪɾəplˌæzəm","cytometry":"saɪtˈɑːmətɹi","epstein":"ˈɛpstaɪn","barr":"bˈɑːɹ","virchow's":"vˈɪɹkoʊz","lymphoma":"lɪmfˈoʊmə","biopsy":"bˈaɪɑːpsi","monospot":"mˈɑːnoʊspˌɑːt","leukemia":"luːkˈiːmiə","lymphocytic":"lˌɪmfəsˈɪɾɪk"}
MED=1
KEY=-4
BPM=100
POPS=[("sym","a",.08),("sym","a",.13),("sym","a",.2),("sym","a",.33)]
HITS=[("hook","a",.35),("spl","a",.25),("node","b",.2)]
