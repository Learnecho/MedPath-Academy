# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a. Part 1 of the lesson lymphomas (node map, Hodgkin lymphoma, diagnosis).
S=[
("hook","a","A woman of twenty-four has a lump in her neck. It doesn't hurt. But at night, she sweats so much that the bed is wet. And when she drinks a glass of wine, suddenly, the lump hurts. One strange cell is behind all of this. But when the doctors look into the lump, they almost can't find him. Where is he hiding?"),
("hook","b","Here he is! This is Olli. He's a giant, with two nuclei, and in each one, a big dark spot. He looks like an owl in the night. His real name is Reed-Sternberg cell, and his disease is Hodgkin lymphoma."),
("map","a","First, we need a map. A lymph node isn't just a bag of cells. It's a city. In the outer part, you find round follicles. That's where B cells live. In the middle of a busy follicle there's a light area: the germinal center. Here, B cells divide fast, and only the best ones may live. Around it is a dark ring: the mantle."),
("map","b","Between the follicles is the T-cell zone. It has special vessels, with doors for cells from the blood. And deep inside, near the exit, you find plasma cells and macrophages. Now remember this. A lymphoma is one clone that destroys the city. And the place where it was born tells you how it looks."),
("rs","a","Olli was born in the germinal center. He was a B cell, but a bad one. He should have died there. He didn't. And he threw away his B-cell badges. CD20 is weak, or gone. CD45 is gone, too. Now he wears two others: CD15, and CD30. Remember: fifteen and thirty."),
("rs","b","And here's his secret. In the whole lump, maybe one or two cells in a hundred are his. All the others are guests! Olli sends out signals, loud, day and night. And they come: lymphocytes, eosinophils, plasma cells, macrophages. So the lump is a big party, and the bad one is hard to find. The guests also make the fever, and the itching."),
("ck1","a","Quick check. A giant cell with two nuclei, like owl eyes. Which badges does it wear?"),
("ck1","b","CD15 and CD30. And usually no CD45."),
("spread","a","How does he travel? Like a polite neighbor. From one group of nodes to the next one, along the lymph vessels. The neck, then the chest, then further down. He almost never jumps. So we count. One group: stage one. Two groups on the same side of the diaphragm: stage two. Both sides: stage three. Far away in an organ, like the liver: stage four."),
("sym","a","The lump doesn't hurt. But ask for three things. We call them B symptoms. Fever. Night sweats, so strong that the bed is wet. And weight loss: more than ten percent in six months. They mean more disease. Two famous extras: the skin itches, and the node hurts after alcohol. That one is rare, but it's a classic."),
("ebv","a","Who gets it? There are two peaks: young adults, and then older people. And in many tumors, we find the Epstein-Barr virus, the virus of mono, inside Olli. It helps him stay alive. You see this most often in patients with HIV."),
("sub","a","Now, his four costumes. Number one is the most common: nodular sclerosis. Often a young woman, with a mass in the chest. Thick bands of collagen cut the node into round pieces. And the cell seems to sit in an empty hole, like in a small lake. That's why it's called a lacunar cell."),
("sub","b","Number two: mixed cellularity. Many owl cells, a mixed party, often with the virus, and it's often found late. Number three is rich in lymphocytes. The guests are strong, and the outlook is the best. Number four has lost its lymphocytes. Many owl cells, no guests. That's the worst one. Think of HIV, and of older people."),
("pop","a","And be careful. There's a cousin who looks different. His nucleus is like popcorn. And he never threw away his B-cell badge: he has CD20, but no CD15, and no CD30. It's called nodular lymphocyte predominant. It's its own disease, often slow, and CD20 can be a target for a drug."),
("ck2","a","Quick check. A young woman has a mass in the chest. In the node, you see thick bands of collagen, and cells that sit in empty holes. Which type is it?"),
("ck2","b","Nodular sclerosis. The most common type of Hodgkin lymphoma."),
("nhl","a","All the other lymphomas have one simple name: non-Hodgkin. What's different? In Hodgkin, the bad cells are few. Here, they are the crowd. Hodgkin walks from neighbor to neighbor. Here, they jump: to far nodes, to the gut, the skin, the bone marrow. Most come from B cells, some from T cells. Some sleep for years. Others double in days."),
("dx","a","How do you prove it? A thin needle isn't enough. You must see the city: the follicles, the bands, the guests. So take out the whole node. Then look for the badges. Then a PET scan, to see where it is. And before treatment, test for HIV, and hepatitis B and C. And there's good news. Today, most patients with Hodgkin lymphoma are cured."),
("ck3","a","Quick check. You think of lymphoma. A thin needle shows only some loose cells. What do you do now?"),
("ck3","b","Take out the whole node. You need to see how it's built."),
("case1","a","Now, three patients. Case one. A man of twenty-six has a lump in his neck, and one in his chest. He has fever, night sweats, and he's lost twelve percent of his weight. The biopsy shows giant cells with owl eyes. Which stage is it, and does he have B symptoms?"),
("case1","b","Stage two, with B symptoms. Two groups, both above the diaphragm."),
("case2","a","Case two. A man of fifty-eight with HIV is very sick. The node is full of giant cells with CD15 and CD30. But there are almost no lymphocytes. Which type is it?"),
("case2","b","Lymphocyte-depleted. It's rare, and it has the worst outlook."),
("case3","a","Case three. A man of forty has had one big node for two years. He feels well. The cells have a nucleus like popcorn. They have CD20, but no CD15, and no CD30. What is it?"),
("case3","b","Nodular lymphocyte predominant Hodgkin lymphoma. The popcorn cell keeps its CD20."),
("end","a","So: owl eyes, with CD15 and CD30. One bad cell, and many guests. He walks from neighbor to neighbor. Ask for fever, night sweats, and weight loss. Bands and holes: nodular sclerosis. Popcorn and CD20: the cousin. And always take the whole node."),
("end","b","This is MedPath Academy. Olli has been found, and she will be cured. But some lymphomas have a stolen engine, and they race. Next: non-Hodgkin lymphoma."),
]
SAY=[("CD20","C D twenty"),("CD45","C D forty five"),("CD15","C D fifteen"),("CD30","C D thirty"),("HIV","H I V"),("PET","pet"),("MedPath","Med Path"),("Reed-Sternberg","Reed Sternberg"),("Ollis","ollies")]
IPA={"olli":"ˈɑːli","ollies":"ˈɑːliz","hodgkin":"hˈɑːdʒkɪn","non-hodgkin":"nˌɑːn hˈɑːdʒkɪn","sternberg":"stˈɜːnbɜːɡ","lymphoma":"lɪmfˈoʊmə","lymphomas":"lɪmfˈoʊməz","germinal":"dʒˈɜːmɪnəl","eosinophils":"ˌiːəsˈɪnəfˌɪlz","sclerosis":"skləɹˈoʊsɪs","lacunar":"ləkjˈuːnɚ","diaphragm":"dˈaɪəfɹˌæm","epstein":"ˈɛpstaɪn","barr":"bˈɑːɹ","biopsy":"bˈaɪɑːpsi","collagen":"kˈɑːlədʒən","cellularity":"sˌɛljəlˈæɹɪɾi"}
MED=1
KEY=-5
BPM=80
POPS=[("rs","b",.35),("rs","b",.42),("rs","b",.5),("sym","a",.2),("sym","a",.28),("sym","a",.42)]
HITS=[("hook","b",.02),("rs","a",.55)]
