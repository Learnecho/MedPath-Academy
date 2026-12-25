# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A boy falls. It looks like nothing. But hours later, his knee is full of blood. His platelets are perfect. So what is missing?"),
("hook","b","The plug was there, but nobody made it strong. The net is missing. This net is called fibrin."),
("hook","c","This is Rin. He's thrombin, a little flame, and he can make the net. But first, somebody has to light him. Let's follow the lanterns."),
("liv","a","The lanterns are the clotting factors. Most of them come from the liver, and they sleep in the blood. One wakes the next, and that one wakes the next. So a tiny spark becomes a big fire. They need two helpers: calcium, and the surface of the platelets."),
("ext","a","First, the spark. Damaged tissue shows tissue factor. It grabs factor seven. Together, they light factor ten. This is the extrinsic pathway. But a guard puts the spark out quickly. So we need a stronger fire."),
("int","a","Now, the strong fire. Factor eleven lights nine. Nine works together with eight, on the platelet. This team lights ten, much more strongly. This is the intrinsic pathway. Take away eight, or nine, and the fire is too weak. That's hemophilia."),
("int","b","And factor twelve? It starts this road in a glass tube. But people without factor twelve don't bleed. That's a classic exam trap."),
("com","a","Both roads meet at factor ten. Ten works together with five. They turn prothrombin into thrombin. Rin is awake! He cuts fibrinogen, and makes fibrin. He wakes up platelets. And he lights five, eight, and eleven again. So the fire feeds itself."),
("com","b","Then factor thirteen ties the threads together. Now the net is strong. Say it in one line. Seven starts. Nine and eight make it big. Ten and five make thrombin. And thrombin makes fibrin."),
("ck1","a","Quick check. The fibrin threads are there, but they are loose. Which factor ties them together?"),
("ck1","b","Factor thirteen. It's the last knot in the net."),
("pt","a","Two tests read the two roads. PT adds tissue factor. So it tests seven, and then the common road. The INR is the PT in one common unit, and we use it for warfarin. PTT tests the longer road: twelve, eleven, nine, and eight, and then the same common road. We use it for heparin."),
("pt","b","Only the PT is long? Think of factor seven, early warfarin, or early vitamin K deficiency. Only the PTT is long? Think of eight, nine, or eleven, of heparin, or von Willebrand disease. Both are long? Think of the common road, liver disease, or DIC."),
("ck2","a","Quick check. The PTT is long. The PT is normal. Which factor could be missing?"),
("ck2","b","Factor eight. It's only on the PTT road."),
("vk","a","Four lanterns need vitamin K: two, seven, nine, and ten. Two brakes need it too: protein C, and protein S. Vitamin K gives them hands for calcium, so they can hold on to the platelets. It comes from food, and from gut bacteria. You need bile to absorb it. So who has too little? People who can't absorb fat, people on long antibiotics, and newborns. That's why babies get a vitamin K shot."),
("vk","b","Factor seven has the shortest life. So it falls first. And that's why the PT gets long first."),
("hem","a","Hemophilia A means no factor eight. Hemophilia B means no factor nine. The gene is on the X chromosome. So boys get ill, and girls usually only carry it. The blood goes deep: into knees, elbows, ankles, and muscles. Again and again, until the joint is destroyed. But you see no red dots."),
("hem","b","The PTT is long. The PT is normal, and the platelets are normal. The treatment is simple: give the missing factor. In mild hemophilia A, desmopressin can help."),
("vw","a","Von Willebrand disease can also make the PTT long, because von Willebrand factor carries factor eight. How do you tell them apart? Ask: where is the blood? Skin, nose, and heavy periods, with a low ristocetin test: that's von Willebrand disease. Men and women have it. Joints and muscles, in a boy: that's hemophilia."),
("dic","a","Now, the worst night: DIC. In bad sepsis, big injuries, emergencies at birth, or some cancers, tissue factor is everywhere. All the lanterns burn at once. Small clots fill the small vessels. And soon, nothing is left. So the patient clots, and bleeds, at the same time."),
("dic","b","Platelets are low. PT and PTT are long. Fibrinogen is low. And D-dimer is high: these are the broken pieces of fibrin. Treat the cause first. And if the patient bleeds, give back what is missing."),
("liver","a","A sick liver can't make lanterns. The PT gets long first. Platelets fall too, because a big spleen holds them. But one factor stays normal, or even high: factor eight. It comes from the vessel walls. In DIC, factor eight is used up. That's how you tell them apart."),
("liver","b","And the sick liver also makes fewer brakes. So the balance is weak on both sides. A high INR alone doesn't tell you who will bleed."),
("drug","a","Two famous drugs. Warfarin blocks the recycling of vitamin K. It works slowly, over days. Watch the INR. At first, it also lowers protein C, a brake. So for a short time, the blood can clot more easily. That's why we often start with heparin. To reverse warfarin, give vitamin K. But that's slow. In serious bleeding, add PCC. It works at once."),
("drug","b","Heparin makes antithrombin much stronger, and antithrombin puts Rin out. It works at once. Watch the PTT. The antidote is protamine."),
("mix","a","One last trick: the mixing test. Mix the patient's plasma with normal plasma. If the time becomes normal, a factor was missing. If it stays long, something blocks a factor. That's an inhibitor. Think of an older adult with new, deep bruises, and an antibody against factor eight."),
("ck3","a","Quick check. The PTT is long. You add normal plasma, but it stays long. What does that mean?"),
("ck3","b","An inhibitor. Something is blocking the new factor too."),
("case1","a","Now, three patients. Case one. A boy of two has a swollen, painful knee after a small fall. His mother's brother had the same problem. Platelets and PT are normal. The PTT is long. Which factor is most likely missing?"),
("case1","b","Factor eight. This is hemophilia A. He's the boy from the beginning."),
("case2","a","Case two. A woman with sepsis bleeds from every needle hole. Her toes turn purple. Platelets are low, PT and PTT are long, fibrinogen is low, and D-dimer is high. What comes first?"),
("case2","b","Treat the sepsis. This is DIC. The fire stops only when the spark stops."),
("case3","a","Case three. A man takes warfarin for his heart rhythm. Now he has a big bleed in his side. His INR is six point eight. What does he need now?"),
("case3","b","PCC, and vitamin K. PCC works at once, and vitamin K keeps it going."),
("end","a","So, seven is the spark. Eight and nine are the big fire. Ten and five light thrombin, and thrombin makes the net. PT reads the short road. PTT reads the long road. And deep bleeding, into joints, means a missing factor."),
("end","b","This is MedPath Academy. Next: what if the blood clots, when nobody asked for it?"),
]
SAY=[("DIC","D I C"),("PTT","P T T"),("PT","P T"),("INR","I N R"),("PCC","P C C"),("D-dimer","dee dimer")]
IPA={"rin":"ɹˈɪn","fibrin":"fˈaɪbɹɪn","thrombin":"θɹˈɑːmbɪn","prothrombin":"pɹˌoʊθɹˈɑːmbɪn","antithrombin":"ˌæntaɪθɹˈɑːmbɪn","fibrinogen":"faɪbɹˈɪnədʒən","extrinsic":"ɛkstɹˈɪnzɪk","intrinsic":"ɪntɹˈɪnzɪk","hemophilia":"hˌiːməfˈɪliə","willebrand":"vˈɪləbɹˌænd","von":"vˌɑːn","ristocetin":"ɹˌɪstəsˈiːtɪn","desmopressin":"dˌɛzmoʊpɹˈɛsɪn","warfarin":"wˈɔːɹfɚɹɪn","heparin":"hˈɛpɚɹɪn","protamine":"pɹˈoʊtəmˌiːn","platelet":"plˈeɪtlət","platelets":"plˈeɪtləts","sepsis":"sˈɛpsɪs","dimer":"dˈaɪmɚ","newborns":"nˈuːbˌɔːɹnz"}
MED=1
KEY=-5
BPM=98
POPS=[("ext","a",.2),("ext","a",.35),("int","a",.15),("int","a",.22),("com","a",.1),("com","a",.18),("vk","a",.1),("vk","a",.14),("vk","a",.18),("vk","a",.2)]
HITS=[("hook","a",.03),("ext","a",.05),("com","a",.36),("dic","a",.05),("dic","a",.55),("int","a",.8)]
