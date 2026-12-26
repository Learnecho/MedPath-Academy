# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Seven days after a hip operation, she stands up. And suddenly, she can't breathe. Something was hiding in her leg. And it has just moved."),
("hook","b","Go back five days. Inside a vein, something wakes up. It remembers nothing. Who am I? And why am I here?"),
("hook","c","This is Stripe. He's a thrombus: a blood clot inside a living vessel. He's made of platelets, fibrin, and trapped red cells. Tonight we ask three questions. Why was he born? How do we recognize him? And how will he end?"),
("def","a","At a cut, a clot is a hero. It stops the bleeding. A thrombus does the same work in the wrong place. It holds on to the vessel wall, and it blocks the road. Is the blood outside the vessel? Then it's not a thrombus. It's a hematoma."),
("triad","a","So, why was Stripe born? There are three reasons. Together, we call them Virchow's triad. Think of a traffic jam. One: the road is broken. The vessel wall is hurt. Two: the traffic is too slow. The flow is wrong. Three: there are too many cars. The blood clots too easily. One reason can be enough. Two together are much worse."),
("wall","a","Reason one: the wall. A healthy wall is a smooth road. It makes nitric oxide and prostacyclin, so platelets don't stick. It carries thrombomodulin, and that wakes up protein C, the brake. Now, break the wall. Collagen and tissue factor lie open. And the platelets stick at once."),
("wall","b","What breaks it? In arteries, above all, a fatty plaque that tears open. Smoking, high blood pressure, diabetes, and high cholesterol hurt the wall for years. Other causes are vasculitis, injury, surgery, a catheter, and bacterial toxins."),
("flow","a","Reason two: the flow. Moving blood washes the active clotting factors away, and the liver removes them. But when blood stands still, they stay, and they pile up. This is stasis. Think of days in bed, a long flight, heart failure, varicose veins, or a pregnancy that presses on the pelvic veins."),
("flow","b","Blood that swirls is a problem too. Turbulence hurts the wall, and it makes quiet corners. You find it where arteries divide, and in an aneurysm, a bulge in the wall. And in atrial fibrillation, the atrium only shakes. Its small pocket, the left atrial appendage, doesn't empty. So a clot grows there."),
("blood","a","Reason three: the blood itself. Some people are born with it. Factor five Leiden, the prothrombin mutation, or too little protein C, protein S, or antithrombin. Others get it later: from cancer, estrogen, pregnancy, antiphospholipid syndrome, HIT, smoking, or obesity."),
("blood","b","But a weak gene can sleep for years. Then comes one long flight. The blood stands still. Now there are two reasons. And the clot is born."),
("ck1","a","Quick check. A man has atrial fibrillation. His atrium only shakes, and a clot grows in the pocket. Which reason is the main one?"),
("ck1","b","The flow. The blood stands still in the appendage."),
("two","a","Clots come in two families. In an artery, blood runs fast. The clot sits on a torn plaque, and it's mostly platelets. So it's pale: a white thrombus. It often closes the artery completely."),
("two","b","In a vein, blood is slow. Fibrin catches many red cells. So the clot is dark: a red thrombus. It grows toward the heart, and its long tail swings free. That tail can break off."),
("two","c","So the medicine follows the clot. A white clot is made of platelets: think of aspirin and other antiplatelet drugs. A red clot is rich in fibrin: think of anticoagulants, like heparin."),
("zahn","a","Now, look at Stripe's shirt. The pale lines are platelets and fibrin. The dark lines are red cells. The moving blood laid them down, layer after layer. These are the lines of Zahn. They tell you one thing: this clot was made in flowing blood, in a living person."),
("zahn","b","After death, blood also becomes solid. But that clot isn't fixed to the wall. It's soft, and it has no lines of Zahn. The heavy red cells sink. So it's dark red below, like jelly, and yellow on top, like chicken fat."),
("ck2","a","Quick check. At an autopsy, you find a clot in a vessel. It's firm. It's fixed to the wall. And it has pale and dark lines. When was it made?"),
("ck2","b","During life. It has lines of Zahn, and it's fixed to the wall."),
("fate","a","So, how will Stripe end? There are four roads. Road one: he dissolves. The vessel wall sends tPA. It turns plasminogen into plasmin, and plasmin cuts the fibrin. This works best when the clot is young. The drug alteplase does the same. The price is bleeding."),
("fate","b","Road two: he grows along the vessel. This is propagation. Road three: a piece breaks off and travels. Now it's an embolus. Road four: he becomes a scar. Macrophages clean up, and fibroblasts and new small vessels grow in. This is organization. New channels can open, and some blood passes again. This is recanalization."),
("dvt","a","Stripe's favorite birthplace is a deep vein of the calf. This is deep vein thrombosis, or DVT. From there he can grow to the knee, the thigh, and the pelvis. The higher he sits, the bigger the danger. One leg is swollen, warm, and painful. But often, there's no sign at all."),
("dvt","b","And if a piece breaks off? It goes up the big vein, through the right heart, and into the lung. This is a pulmonary embolism. She can't breathe. Her chest hurts with every breath. Her heart races. A very big one can kill in minutes. We follow this trip in the next lesson."),
("art","a","In an artery, the story is different. A plaque grows for thirty years, and nobody notices. Then one morning, it tears. Platelets stick, wake up, and pile up. Within minutes, the artery is closed. In the heart, it's a heart attack. In the brain, a stroke. In the leg, a cold, pale leg. Decades for the plaque. Minutes for the clot."),
("prev","a","Can we stop Stripe before he's born? Yes. Attack the three reasons. Walk early after surgery. Press the legs with compression. And give low-dose heparin to patients at high risk."),
("prev","b","And when a vein clot is already there? Give an anticoagulant. It stops the clot from growing, while the body slowly clears it. If the patient can't take one, a filter in the big vein can catch the pieces."),
("ck3","a","Quick check. She has a clot in her leg, and you give heparin. What does heparin do to this clot?"),
("ck3","b","It stops the clot from growing. Her own plasmin does the melting."),
("case1","a","Now, three patients. Case one. A woman of sixty-eight had a new hip five days ago. She stayed in bed. Now her left calf is swollen, warm, and painful. Ultrasound shows a clot in the femoral vein. What started it?"),
("case1","b","Blood that stood still, plus surgery. Surgery hurts vessels, and it makes the blood clot more easily."),
("case2","a","Case two. A man of fifty-nine smokes, and he has diabetes. At dawn, he wakes up with crushing chest pain. The ECG shows ST elevation. What is inside his coronary artery?"),
("case2","b","A white clot on a torn plaque. It's full of platelets."),
("case3","a","Case three. A woman of seventy-six has atrial fibrillation, and no treatment. Suddenly, her right arm is weak, and she can't speak clearly. Her neck arteries are clean. Where was the clot born?"),
("case3","b","In the left atrial appendage. The blood stood still there. Then a piece flew to the brain."),
("end","a","So, three reasons: the wall, the flow, and the blood. Arteries make white clots. Veins make red ones. Lines of Zahn mean life. And four roads: dissolve, grow, break off, or become a scar."),
("end","b","This is MedPath Academy. Our Stripe dissolved. But one small piece got away. Next: embolism. Where does it land?"),
]
SAY=[("DVT","D V T"),("HIT","hit"),("tPA","T P A"),("ECG","E C G"),("ST elevation","S T elevation")]
IPA={"virchow's":"vˈɪɹkoʊz","triad":"tɹˈaɪæd","zahn":"zˈɑːn","thrombus":"θɹˈɑːmbəs","thrombosis":"θɹɑːmbˈoʊsɪs","fibrin":"fˈaɪbɹɪn","prostacyclin":"pɹˌɑːstəsˈaɪklɪn","thrombomodulin":"θɹˌɑːmboʊmˈɑːdʒəlɪn","hematoma":"hˌiːmətˈoʊmə","prothrombin":"pɹˌoʊθɹˈɑːmbɪn","antithrombin":"ˌæntaɪθɹˈɑːmbɪn","leiden":"lˈaɪdən","vasculitis":"vˌæskjəlˈaɪɾɪs","aneurysm":"ˈænjɚɹˌɪzəm","antiphospholipid":"ˌæntifˌɑːsfoʊlˈɪpɪd","plasmin":"plˈæzmɪn","plasminogen":"plæzmˈɪnədʒən","alteplase":"ˈæltəplˌeɪs","embolus":"ˈɛmbələs","embolism":"ˈɛmbəlˌɪzəm","recanalization":"ɹiːkˌænəlᵻzˈeɪʃən","heparin":"hˈɛpɚɹɪn","platelets":"plˈeɪtləts","antiplatelet":"ˌæntiplˈeɪtlət","anticoagulant":"ˌæntikoʊˈæɡjələnt","anticoagulants":"ˌæntikoʊˈæɡjələnts","femoral":"fˈɛmɚɹəl","estrogen":"ˈɛstɹədʒən","stasis":"stˈeɪsɪs","autopsy":"ˈɔːtɑːpsi"}
MED=1
KEY=2
BPM=80
POPS=[("triad","a",.33),("triad","a",.5),("triad","a",.68),("fate","b",.03),("fate","b",.18),("fate","b",.36),("prev","a",.35),("prev","a",.5),("prev","a",.68)]
HITS=[("hook","a",.35),("hook","a",.9),("wall","a",.68),("fate","b",.22),("art","a",.32),("art","a",.55)]
