# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","At a party, a man drinks cheap alcohol, from a bottle without a label. The next morning, he sees only white, like a snowstorm. He breathes fast, and his blood is full of acid. But the drink itself wasn't the real poison. An enzyme in his own liver made the poison!"),
("hook","b","This is Addy. Her full name is alcohol dehydrogenase. She works in the liver, day and night. She doesn't want to hurt anybody. She just changes every alcohol that sits down at her table. If we want to save him, we must understand how she works. And then, stop her."),
("hill","a","Every reaction must first climb a hill. The height of this hill is the activation energy. Without help, some reactions in your body would take thousands of years. An enzyme makes the hill lower. She holds the molecule in the right position, and helps it over the top. But look: the start and the end stay the same. So delta G doesn't change, and the balance doesn't change. Only the speed changes."),
("site","a","Her work place is called the active site. The molecule that sits there is the substrate. When it sits down, she closes a little around it, like a glove around a hand. This is induced fit. Many enzymes also need a helper. It can be a metal: Addy uses zinc. Or it can be a coenzyme, often made from a vitamin. Addy needs NAD, from niacin."),
("ck1","a","Quick check. What does an enzyme change?"),
("ck1","b","The activation energy. The reaction gets faster, but the end stays the same."),
("speed","a","How fast can she work? Give her a little alcohol, and she often has to wait. Give her more, and she works faster. But at some point, every seat is always full. She can't go faster. This is the maximum speed: Vmax. If you want a higher Vmax, you need more enzymes."),
("km","a","Now go to half of the maximum speed. How much substrate do you need for that? This amount is called Km. A low Km means: a little is enough. She holds this substrate well. A high Km means: she needs a lot."),
("gluc","a","A beautiful example. Two enzymes catch glucose. Hexokinase, in the brain and most tissues, has a low Km. So the brain gets sugar, even when you're hungry. Glucokinase, in the liver and in beta cells, has a high Km, and a high Vmax. It works hard only after a meal. So the liver doesn't steal the sugar from the brain."),
("lb","a","Exams love straight lines. So we turn both numbers upside down: one over speed, and one over substrate. This is the Lineweaver-Burk plot. The line cuts the vertical axis at one over Vmax. It cuts the horizontal axis at minus one over Km. Two points, and you know everything."),
("ck2","a","Quick check. What does Km tell you?"),
("ck2","b","The amount of substrate you need for half of the maximum speed. Low Km means high affinity."),
("temp","a","Enzymes are proteins, so they are sensitive. When it gets warm, they work faster. But when it gets too hot, they lose their shape, and stop. Each enzyme also has its favorite pH. Pepsin loves the acid of the stomach. Trypsin works in the gut, at a pH of about eight."),
("comp","a","Now, let's stop her. A competitive inhibitor looks like the substrate, and takes the same seat. But if there's a lot of substrate, the substrate wins. So Vmax stays the same. You only need more substrate to reach it, so Km goes up. On the plot, the lines cross on the vertical axis."),
("non","a","A noncompetitive inhibitor sits at another place. More substrate doesn't help. It's as if some of the enzymes were gone. So Vmax goes down, and Km stays the same. The lines cross on the horizontal axis. And an uncompetitive inhibitor waits until the substrate is sitting there, and locks them both. Vmax and Km go down. The lines are parallel."),
("irr","a","Some inhibitors never leave. They make a strong, covalent bond. Aspirin does this with cyclooxygenase. A platelet has no nucleus, so it can't make a new enzyme. It's blocked for its whole life: about eight to ten days. Some insecticides and nerve gases do the same with acetylcholinesterase."),
("ck3","a","Quick check. Vmax is the same, but Km is higher. What kind of inhibitor is it?"),
("ck3","b","A competitive one. With enough substrate, you can beat it."),
("rescue","a","Back to our patient. Methanol itself isn't very toxic. But Addy changes it to formaldehyde, and the next enzyme makes formic acid. Formic acid stops the energy of the optic nerve. That's why he can't see. So we must keep Addy busy!"),
("rescue","b","We give fomepizole. It's a competitive inhibitor, and it sits on her seat much better than methanol. Ethanol, normal alcohol, can do it too, because she likes it much more. Now the methanol stays methanol. Dialysis washes it out, together with the acid. And folic acid helps to break down what's left."),
("case1","a","Now, three patients. Case one. A farmer sprayed his field. Now he sweats, his mouth is full of saliva, and his pupils are tiny. He can hardly breathe. Which enzyme is blocked?"),
("case1","b","Acetylcholinesterase. Give atropine, and pralidoxime early, before the bond becomes permanent."),
("case2","a","Case two. A slim woman of twenty-five always has a slightly high fasting sugar. So do her mother and her grandmother. They feel well, and it never gets worse. Which enzyme needs too much glucose before it reacts?"),
("case2","b","Glucokinase. It's the glucose sensor of the beta cells. This is a mild, inherited form of diabetes."),
("case3","a","Case three. A woman with cancer gets methotrexate. It looks like folate, and it sits on the active site of the enzyme DHFR. What happens to the kinetics?"),
("case3","b","Km goes up, and Vmax stays the same. It's competitive inhibition."),
("end","a","So remember Addy. An enzyme makes the hill lower, not the end. Vmax is the number of enzymes. Km is the substrate at half speed. Competitive: Km up. Noncompetitive: Vmax down. And irreversible means: wait for a new enzyme."),
("end","b","This is MedPath Academy. Next: who tells the enzymes when to work?"),
]
SAY=[("Vmax","veemax"),("Km","kayemx"),("NAD","enaydee"),("DHFR","deeaitch"),(" pH"," phx"),("delta G","delta geex")]
IPA={"addy":"ˈædi","veemax":"vˈiːmˌæks","kayemx":"kˌeɪˈɛm","enaydee":"ˌɛnˌeɪdˈiː","deeaitch":"dˌiːˌeɪtʃˌɛfˈɑːɹ","phx":"pˌiːˈeɪtʃ","geex":"dʒˈiː","dehydrogenase":"dˌiːhaɪdɹˈɑːdʒənˌeɪs","coenzyme":"kˌoʊˈɛnzaɪm","niacin":"nˈaɪəsɪn","hexokinase":"hˌɛksoʊkˈaɪneɪs","glucokinase":"ɡlˌuːkoʊkˈaɪneɪs","lineweaver-burk":"lˈaɪnwˌiːvɚ bˈɜːk","pepsin":"pˈɛpsɪn","trypsin":"tɹˈɪpsɪn","inhibitor":"ɪnhˈɪbɪɾɚ","inhibitors":"ɪnhˈɪbɪɾɚz","noncompetitive":"nˌɑːnkəmpˈɛɾəɾɪv","uncompetitive":"ˌʌnkəmpˈɛɾəɾɪv","acetylcholinesterase":"əsˌiːtəlkˌoʊlɪnˈɛstɚɹˌeɪs","formaldehyde":"fɔːɹmˈældəhˌaɪd","formic":"fˈɔːɹmɪk","methanol":"mˈɛθənˌɔːl","ethanol":"ˈɛθənˌɔːl","fomepizole":"foʊmˈɛpɪzˌoʊl","pralidoxime":"pɹˌælɪdˈɑːksiːm","atropine":"ˈætɹəpˌiːn","methotrexate":"mˌɛθətɹˈɛkseɪt","folate":"fˈoʊleɪt","folic":"fˈoʊlɪk","kinetics":"kɪnˈɛɾɪks","covalent":"koʊvˈeɪlənt","substrate":"sˈʌbstɹeɪt","dialysis":"daɪˈæləsɪs","saliva":"səlˈaɪvə","insecticides":"ɪnsˈɛktɪsˌaɪdz"}
MED=1
KEY=5
BPM=112
POPS=[("site","a",.05),("site","a",.6),("site","a",.8),("speed","a",.6),("km","a",.4),("gluc","a",.15),("gluc","a",.5)]
HITS=[("hook","a",.35),("hook","a",.9),("hook","b",.93),("rescue","a",.93),("irr","a",.1),("comp","a",.03)]
