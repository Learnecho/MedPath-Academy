# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","She is only nineteen. Her leg is swollen, and it hurts. There is a clot inside a healthy vein. No cut. No injury. So why did her blood freeze?"),
("hook","b","Blood must do two things. It must stop at a cut. And it must flow everywhere else. Too little clotting, and you bleed. Too much, and the river freezes. And one disease does both."),
("hook","c","This is Cici. She's protein C, and she keeps the river open. She cuts the ice before it spreads. Tonight, we see what happens when she can't."),
("dic","a","First, the disease that does both: DIC. It never comes alone. Something always starts it. Something pours tissue factor into the blood."),
("dic","b","Learn four triggers. One: sepsis, most of all with gram-negative bacteria. Two: emergencies at birth, like placental abruption, or amniotic fluid in the blood. Three: big injuries, burns, or bad pancreatitis. Four: cancer, above all acute promyelocytic leukemia."),
("mech","a","Then, three things happen. One: thrombin is everywhere. Small clots fill the vessels of the kidney, the lung, the brain, and the skin. Two: the clots use up the platelets, the fibrinogen, and the factors. The store is empty. Three: plasmin cuts the fibrin into pieces, like D-dimer. And these pieces make it even harder to clot."),
("lab","a","So the tests are easy. Platelets, down. Fibrinogen, down. PT and PTT, long. D-dimer, up. And red cells tear on the fibrin threads. The broken pieces are schistocytes."),
("lab","b","The patient bleeds from needle holes, from the gums, and from wounds. And at the same time, the small clots stop the blood. The kidneys fail. Breathing gets hard. The patient is confused."),
("treat","a","What do you do? First, the trigger. Give antibiotics for sepsis. Deliver the baby. Treat the leukemia. Then, if the patient bleeds, give back what is missing: platelets, plasma, and cryoprecipitate for the fibrinogen. Don't treat only a number. And heparin? Only when clots are the main problem, and the bleeding is under control."),
("ck1","a","Quick check. In DIC, most tests go down. Which test goes up?"),
("ck1","b","D-dimer. It's the broken pieces of fibrin."),
("ttp","a","DIC has a look-alike: TTP. Also low platelets. Also schistocytes. But look at the PT, the PTT, and the fibrinogen. In TTP, they are normal. Why? TTP uses up platelets, but not the factors. The scissors that cut von Willebrand factor don't work. And it needs plasma exchange, fast."),
("ck2","a","Quick check. Broken red cells, and very low platelets. But PT, PTT, and fibrinogen are normal. What is it?"),
("ck2","b","TTP. In DIC, the factors would be used up."),
("hyp","a","Now, the frozen side: blood that clots too easily. This is a hypercoagulable state. Often, it takes two things: a weak gene, and a push. The push can be surgery, a long time in bed, cancer, estrogen, pregnancy, obesity, or smoking."),
("hyp","b","When do you think of a gene? A clot with no reason. A clot at a young age. Clots again and again. A clot in a strange place. Or clots in the family."),
("fvl","a","Number one: factor five Leiden. It's the most common inherited one. Normally, Cici cuts factor five, and the clotting stops. But this factor five is changed, exactly where she cuts. Her blade slips. Factor five stays on. This is called resistance to activated protein C."),
("fvl","b","One changed copy raises the risk a few times. Two copies, much more. Add estrogen, or pregnancy, and it goes even higher. The clots are mainly in veins. And the usual PT and PTT are normal."),
("pro","a","Number two: the prothrombin mutation. The body makes too much prothrombin. So it can make too much thrombin. More thrombin, more ice."),
("pcs","a","Number three: too little protein C, or too little protein S. S is Cici's helper. Together, they cut factors five and eight. If one of them is low, clots come at a young age. And a newborn with almost no protein C gets purpura fulminans. The small vessels of the skin close, and the skin turns dark."),
("pcs","b","Now, the famous trap. Warfarin lowers protein C first, before most of the clotting factors. So for a few days, the brake is gone. In some people, the vessels of the skin close, and the skin dies. This is warfarin skin necrosis. So give heparin first."),
("ant","a","Number four: antithrombin. He stops thrombin, and factor ten. And heparin works only through him. So if he is missing, you give heparin, and almost nothing happens. That's heparin resistance. He can also get lost in the urine, in nephrotic syndrome."),
("ck3","a","Quick check. You give the usual dose of heparin, but the PTT doesn't change. Which brake is missing?"),
("ck3","b","Antithrombin. Without him, heparin has nobody to help."),
("aps","a","Now one that people are not born with: antiphospholipid syndrome. Here, clots come in veins, and also in arteries. Think of a stroke in a young woman. And pregnancies are lost, again and again, because the placenta doesn't get enough blood."),
("aps","b","Three antibodies belong to it: lupus anticoagulant, anticardiolipin, and anti-beta-two glycoprotein one. The first one has a confusing name. In the test tube, it makes the PTT long. But in the body, it makes clots. And an old syphilis test, the VDRL, can be falsely positive."),
("hcy","a","One more: homocysteine. Too much of it hurts the vessel wall. Clots come in veins, and in arteries. Think of too little folate, or vitamin B12. In children with a strong inherited form, the lens of the eye slips, and the arms and legs grow long."),
("drug","a","How do we open the river? Heparin works at once, through antithrombin. Watch the PTT. Protamine stops it. Warfarin works slowly, through vitamin K. Watch the INR. Vitamin K stops it. And on heparin, always watch the platelets. If they fall, think of HIT, and new clots."),
("case1","a","Now, three patients. Case one. The placenta tears away too early, and a baby is born. Now the mother bleeds from every needle hole. Platelets and fibrinogen are low. PT and PTT are long. D-dimer is very high. What is it?"),
("case1","b","DIC. The placenta poured tissue factor into her blood. Treat the cause, and replace what is missing."),
("case2","a","Case two. A woman of nineteen starts the pill with estrogen. Two months later, she has a clot in her leg. Her mother and her aunt had clots too. The test shows resistance to activated protein C. Which factor can't be cut?"),
("case2","b","Factor five. This is factor five Leiden. She's the woman from the beginning."),
("case3","a","Case three. A woman of thirty-four has lost three pregnancies. Now she has a stroke. Her PTT is long, and normal plasma doesn't correct it. Her syphilis test is falsely positive. What is it?"),
("case3","b","Antiphospholipid syndrome. Long PTT in the tube, but clots in the body."),
("end","a","So, DIC clots and bleeds, and the factors are used up. In TTP, they are normal. Factor five Leiden can't be cut. Without antithrombin, heparin fails. And clots in arteries, with lost pregnancies: think of antiphospholipid."),
("end","b","This is MedPath Academy. Next: thrombosis. Where does a clot begin, and where does it end?"),
]
SAY=[("DIC","D I C"),("PTT","P T T"),("PT","P T"),("INR","I N R"),("D-dimer","dee dimer"),("TTP","T T P"),("VDRL","V D R L"),("HIT","hit"),("B12","B twelve")]
IPA={"cici":"sˈiːsi","dimer":"dˈaɪmɚ","fibrin":"fˈaɪbɹɪn","thrombin":"θɹˈɑːmbɪn","prothrombin":"pɹˌoʊθɹˈɑːmbɪn","antithrombin":"ˌæntaɪθɹˈɑːmbɪn","fibrinogen":"faɪbɹˈɪnədʒən","plasmin":"plˈæzmɪn","schistocytes":"ʃˈɪstəsˌaɪts","promyelocytic":"pɹˌoʊmaɪələsˈɪɾɪk","leukemia":"luːkˈiːmiə","amniotic":"ˌæmniˈɑːɾɪk","abruption":"əbɹˈʌpʃən","placental":"pləsˈɛntəl","pancreatitis":"pˌæŋkɹiətˈaɪɾɪs","cryoprecipitate":"kɹˌaɪoʊpɹɪsˈɪpɪtət","leiden":"lˈaɪdən","hypercoagulable":"hˌaɪpɚkoʊˈæɡjələbəl","purpura":"pˈɜːpjʊɹə","fulminans":"fˈʊlmɪnˌænz","necrosis":"nəkɹˈoʊsɪs","nephrotic":"nəfɹˈɑːɾɪk","antiphospholipid":"ˌæntifˌɑːsfoʊlˈɪpɪd","anticardiolipin":"ˌæntikˌɑːɹdioʊlˈɪpɪn","anticoagulant":"ˌæntikoʊˈæɡjələnt","homocysteine":"hˌoʊmoʊsˈɪstiːn","folate":"fˈoʊleɪt","warfarin":"wˈɔːɹfɚɹɪn","heparin":"hˈɛpɚɹɪn","protamine":"pɹˈoʊtəmˌiːn","willebrand":"vˈɪləbɹˌænd","von":"vˌɑːn","platelet":"plˈeɪtlət","platelets":"plˈeɪtləts","sepsis":"sˈɛpsɪs","estrogen":"ˈɛstɹədʒən","glycoprotein":"ɡlˌaɪkoʊpɹˈoʊtiːn","syphilis":"sˈɪfəlɪs"}
MED=1
KEY=-1
BPM=88
POPS=[("dic","b",.1),("dic","b",.33),("dic","b",.62),("dic","b",.82),("hyp","b",.2),("hyp","b",.38),("hyp","b",.52),("hyp","b",.68),("hyp","b",.85)]
HITS=[("hook","a",.03),("hook","a",.85),("dic","a",.2),("mech","a",.1),("fvl","a",.7),("pcs","b",.05)]
