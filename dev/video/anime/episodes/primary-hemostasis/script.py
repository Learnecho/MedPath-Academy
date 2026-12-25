# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","You cut your finger. Blood runs out. But after a few minutes, it stops. Who did that?"),
("hook","b","It's a crew of tiny cells, with no nucleus. If the crew fails, the skin fills with red dots. And sometimes, the crew builds clots where nobody wants them."),
("hook","c","This is Patch. He's a platelet. And this is Willa, von Willebrand factor. She's his rope. Let's see how they close the hole."),
("plan","a","First, the vessel gets narrow. Then the platelets make a plug. That's primary hemostasis, and it takes only minutes. The plug is fast, but weak. Later, the clotting factors add fibrin, and make it strong. That's secondary hemostasis, our next lesson."),
("adh","a","Step one: adhesion. The cut opens the wall, and collagen shows. Willa ties herself to the collagen, and stretches out in the stream, like a rope. Patch grabs her with a special hand, called glycoprotein one B. Even in a fast current, he holds on."),
("act","a","Step two: activation. Patch changes his shape, and grows long arms. And he calls for help. His first signal is ADP. It hits the P2Y12 receptor on other platelets, and they wake up too. The drug clopidogrel blocks this receptor."),
("act","b","His second signal is thromboxane A2. He makes it with an enzyme called COX-1. It calls more platelets, and it narrows the vessel. Aspirin blocks COX-1 for the whole life of the platelet. Why? A platelet has no nucleus. So it can't make a new enzyme."),
("agg","a","Step three: aggregation. Now another hand opens: glycoprotein two B three A. It grabs fibrinogen. And fibrinogen has two ends. So one fibrinogen holds two platelets together. Thousands of them close the hole. The drug abciximab blocks this hand."),
("ck1","a","Quick check. Which molecule is the bridge between two platelets?"),
("ck1","b","Fibrinogen. It holds the two B three A hands of two platelets."),
("pat","a","What if the plug fails? Then small vessels leak, right away. You see red dots on the skin, called petechiae. They don't fade when you press them. You see purple spots, nosebleeds, bleeding gums, and heavy periods."),
("pat","b","When the clotting factors fail, it's different. The blood goes deep, into muscles and joints, and often hours later. So look at the pattern first. Dots, think of platelets. Joints, think of factors."),
("test","a","How do we test the crew? First, count them. Normal is about one hundred fifty thousand to four hundred thousand. Then look at the smear. Bleeding time, or closure time, shows if they work. PT and PTT test the clotting factors. So in a pure platelet problem, they are normal."),
("test","b","Then ask one question. How many are there? If there are too few: are they destroyed, used up, or not made? If the number is normal: which step is broken?"),
("itp","a","Too few, number one: ITP. Antibodies stick to the platelets, often on the two B three A hand. In the spleen, macrophages eat them. The bone marrow works hard, with more megakaryocytes, and the young platelets are big. Everything else in the blood is normal."),
("itp","b","In children, it often comes after a virus, and goes away by itself. In adults, it usually stays. Look for other autoimmune diseases, HIV, hepatitis C, or a drug. Without bleeding, many patients need no treatment. If they bleed, or the count is very low, start with steroids, or IVIG. Transfused platelets are destroyed too, so keep them for life-threatening bleeding."),
("ttp","a","Number two: TTP. New ropes of Willa are very, very long. Normally, a pair of scissors, called ADAMTS13, cuts them. In TTP, the scissors don't work, often because of an antibody. Now the long ropes catch platelets everywhere. Small clots block small vessels. Red cells tear on them. The broken pieces are schistocytes."),
("ttp","b","The classic five: low platelets, broken red cells, fever, kidney injury, and confusion. But often, not all five are there. PT and PTT are normal. TTP is an emergency. Start plasma exchange. And avoid platelets, because they can feed the clots."),
("hus","a","Its cousin is HUS. Often, a child eats food with a dangerous E. coli. Shiga toxin hurts the vessel walls, and the kidneys suffer most. Think of bloody diarrhea, and then kidney failure."),
("ck2","a","Quick check. Low platelets, broken red cells, and confusion. PT is normal. Which scissors don't work?"),
("ck2","b","ADAMTS13. This is TTP. The rope is too long."),
("hit","a","Number three is strange: HIT. A patient gets heparin. He makes antibodies against heparin, together with platelet factor four. These antibodies switch the platelets on. The count falls by more than half, usually five to ten days after the start. But the danger is not bleeding. The danger is clots."),
("hit","b","What to do? Stop all heparin. Start another blood thinner, like argatroban. Don't give warfarin alone. And avoid platelets."),
("rec","a","Now, the broken hands. Some people are born without glycoprotein one B. Patch can't grab Willa. Adhesion fails. The platelets are giant, and a little too few. That's Bernard-Soulier syndrome. Others have no two B three A. The platelets can't hold each other. Aggregation fails. But the number and the size are normal. That's Glanzmann thrombasthenia."),
("rec","b","One test tells them apart. Ristocetin makes Willa grab the one B hand. In Bernard-Soulier, nothing happens. In Glanzmann, the test works."),
("ck3","a","Quick check. Giant platelets can't hold on to von Willebrand factor. Which hand is missing?"),
("ck3","b","Glycoprotein one B. That's Bernard-Soulier. One B, for the first step."),
("vwd","a","And what if Willa is missing? That's von Willebrand disease, the most common inherited bleeding disorder. She has two jobs. She ties platelets to the wall. And she carries factor eight. So the patient bleeds like a platelet patient, but the PTT can be long."),
("vwd","b","In type one, there is less of her. That's the most common. In type two, she's there, but she doesn't work well. In type three, she's almost gone, and it looks like hemophilia. The ristocetin test is low. Desmopressin frees her from the stores. That helps in type one. And no aspirin!"),
("acq","a","But the most common reason for weak platelets is simple: a drug. Aspirin stops them for about a week, until new platelets arrive. Ibuprofen blocks COX-1 only while it's in the body. And in kidney failure, waste in the blood makes the platelets weak. Dialysis helps, and desmopressin helps for a short time."),
("case1","a","Now, three patients. Case one. A boy of five had a cold two weeks ago. Now he has red dots on his skin, and his gums bleed. He feels well. His platelets are eighteen thousand. Everything else is normal. What is it?"),
("case1","b","ITP. Antibodies mark his platelets, and the spleen eats them. In most children, it goes away."),
("case2","a","Case two. A woman is confused, and she has a fever. Her platelets are very low. The smear shows broken red cells. PT and PTT are normal. What does she need now?"),
("case2","b","Plasma exchange. This is TTP. It takes out the antibody, and gives her new scissors."),
("case3","a","Case three. A man gets heparin after surgery. On day eight, his platelets fall from two hundred forty thousand to ninety-five thousand. And his leg swells. There's a new clot. What do you do first?"),
("case3","b","Stop all heparin, and start argatroban. This is HIT. The count is low, but the blood is clotting."),
("end","a","So, three steps. Stick: Willa and one B. Wake up: ADP and thromboxane. Hold together: fibrinogen and two B three A. Dots on the skin mean platelets. And in TTP and HIT, a low count means clots."),
("end","b","This is MedPath Academy. Next: the plug is weak. Who makes it strong?"),
]
SAY=[("ADAMTS13","adams T S thirteen"),("P2Y12","P two Y twelve"),("COX-1","cox one"),("ADP","A D P"),("A2","A two"),("PTT","P T T"),("PT","P T"),("ITP","I T P"),("TTP","T T P"),("HUS","H U S"),("HIT","hit"),("IVIG","I V I G"),("HIV","H I V")]
IPA={"willa":"wˈɪlə","willebrand":"vˈɪləbɹˌænd","von":"vˌɑːn","hemostasis":"hˌiːmoʊstˈeɪsɪs","glycoprotein":"ɡlˌaɪkoʊpɹˈoʊtiːn","clopidogrel":"kloʊpˈɪdəɡɹˌɛl","thromboxane":"θɹɑːmbˈɑːkseɪn","fibrinogen":"faɪbɹˈɪnədʒən","abciximab":"æbsˈɪksɪmˌæb","petechiae":"pətˈiːkiˌaɪ","megakaryocytes":"mˌɛɡəkˈæɹioʊsˌaɪts","schistocytes":"ʃˈɪstəsˌaɪts","shiga":"ʃˈiːɡə","argatroban":"ɑːɹɡˈætɹəbˌæn","heparin":"hˈɛpɚɹɪn","warfarin":"wˈɔːɹfɚɹɪn","bernard-soulier":"bɜːnˈɑːɹ sˌuːljˈeɪ","glanzmann":"ɡlˈænzmən","thrombasthenia":"θɹˌɑːmbəsθˈiːniə","ristocetin":"ɹˌɪstəsˈiːtɪn","desmopressin":"dˌɛzmoʊpɹˈɛsɪn","hemophilia":"hˌiːməfˈɪliə","ibuprofen":"ˌaɪbjuːpɹˈoʊfən","dialysis":"daɪˈæləsɪs","platelet":"plˈeɪtlət","platelets":"plˈeɪtləts","fibrin":"fˈaɪbɹɪn","coli":"kˈoʊlaɪ","adams":"ˈædəmz"}
MED=1
KEY=5
BPM=120
POPS=[("adh","a",.12),("act","a",.45),("act","b",.05),("agg","a",.25),("pat","a",.35),("pat","a",.7),("pat","a",.78),("pat","a",.86),("vwd","a",.6),("vwd","a",.72)]
HITS=[("hook","a",.02),("adh","a",.05),("ttp","a",.4),("hit","a",.85),("hit","b",.1),("rec","a",.2)]
