# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Two people sit in a waiting room. Both have yellow eyes. A student, in his exam week. And a woman who couldn't sleep, because her skin itches so much. One of them can go home with a smile. The other one needs help today. Which one? The doctor asks one strange question. What color is your urine?"),
("hook","b","To understand that question, meet Amber. Amber is bilirubin. When you're sick, she's the yellow in your eyes. When you're healthy, she's the brown in your stool. Her life is one long journey. And wherever the road is blocked, the skin turns yellow."),
("born","a","Amber is born when a red blood cell dies. After about a hundred and twenty days, a macrophage in the spleen eats it. Out comes the heme. The iron is saved, and the ring is cut open. First it's green: biliverdin. Then it's yellow: Amber! You can see the same colors in an old bruise."),
("born","b","But Amber has a problem. She loves fat, and she can't swim in water. So in the blood, she needs a taxi. The taxi is albumin, a big protein. It's too big for the filter of the kidney. So remember this. Amber on a taxi never gets into the urine. We call her unconjugated."),
("liver","a","The taxi stops at the liver. An enzyme with a difficult name, UGT1A1, puts two swim wings on her. They're made of a sugar acid, glucuronic acid. Now she can swim! She's conjugated. A pump pushes her into the bile, and the bile carries her to the bowel."),
("liver","b","There, bacteria change her into urobilinogen, and then into stercobilin. That's the brown color of stool. A little urobilinogen goes back into the blood, and leaves with the urine."),
("rule","a","Now you own the big rule. No swim wings: she can't get into the urine. So yellow eyes and normal urine mean the problem is before the wings. With swim wings, she can leak back into the blood, and swim out through the kidney. Dark urine means the problem is after the wings. And if no bile reaches the bowel, the stool gets pale, and bile salts make the skin itch."),
("ck1","a","Quick check. A man's eyes are yellow, but there's no bilirubin in his urine. Does his bilirubin wear swim wings?"),
("ck1","b","No. It's unconjugated, and it sits on its taxi, albumin."),
("hem","a","Problem number one: too many Ambers at once. Red cells break much too fast. Sickle cells, a weak membrane, a missing enzyme, antibodies, malaria, or a bad heart valve. The liver can't keep up. How do you prove it? Hemoglobin falls. Young red cells, the reticulocytes, go up. LDH goes up. And haptoglobin falls, because it catches the free hemoglobin. After years, black stones can grow in the gallbladder."),
("gil","a","Problem number two: the wing maker is slow. In Gilbert syndrome, only about a third of the enzyme works. Nobody notices. But when he skips meals, gets sick, or has stress, his eyes turn a little yellow. A few days later, it's gone. It's common, and it's harmless."),
("gil","b","But in Crigler-Najjar type one, the enzyme is missing completely. The baby is deeply yellow from the first days of life. Type two has a little enzyme left, so it's milder, and the drug phenobarbital can help."),
("kern","a","Why is that so dangerous? Amber without wings loves fat, and the brain is full of fat. In a newborn, the wall between blood and brain isn't tight yet. She moves in, deep in the brain, into the basal ganglia. That's kernicterus. Stiff movements, loss of hearing, even death. So the baby lies under blue light. The light bends Amber into a new shape, and now she can leave the body, even without wings."),
("ck2","a","Quick check. A healthy student gets yellow eyes every time he skips meals. His blood count and his liver enzymes are normal. What is it?"),
("ck2","b","Gilbert syndrome. The wing maker is slow, and it's harmless."),
("after","a","Now the problems after the wings. In Dubin-Johnson syndrome, the pump into the bile is broken. Conjugated bilirubin goes back into the blood. And a dark pigment stays in the cells, so the liver is black! It looks terrible, but the patient is fine. Rotor syndrome is its cousin. The liver can't take the bilirubin back from the blood. But this liver isn't black. Both are rare, and both are harmless."),
("after","b","Much more often, the liver cells are sick, for example in hepatitis. Then both kinds rise. Or the pipe is blocked: by a stone, a tumor, or a scar. Then you see all three signs. Dark urine, pale stool, and itching."),
("lab","a","So how do you find the place? Three steps. Step one: split the bilirubin. Which kind is high? Step two: look at the enzymes. ALT and AST live inside the liver cells. If they're very high, cells are dying. ALP and GGT sit at the bile ducts. If they lead, the bile is stuck. Step three: an ultrasound. If the ducts are wide, something is blocking them."),
("ck3","a","Quick check. Yellow skin, dark urine, pale stool. ALP is very high, and ALT is only a little high. Where do you look first?"),
("ck3","b","At the bile ducts, with an ultrasound."),
("case1","a","Three patients. Case one. A woman is tired, pale, and yellow. Her reticulocytes are high, LDH is high, and haptoglobin is very low. Her urine has no bilirubin. What's happening?"),
("case1","b","Hemolysis. Her red cells break too fast."),
("case2","a","Case two. A man of thirty feels fine. His conjugated bilirubin is a bit high, but his enzymes are normal. During an operation, the surgeon sees a black liver. What is it?"),
("case2","b","Dubin-Johnson. The pump is broken, and it's harmless."),
("case3","a","Case three. A newborn gets more and more yellow. He drinks badly, and he's very sleepy. His bilirubin is very high, and it's unconjugated. What are we afraid of?"),
("case3","b","Kernicterus. He needs blue light, right now."),
("end","a","So, follow Amber. She's born from old red cells, and rides on albumin. The liver gives her swim wings. Too many Ambers: hemolysis. A slow wing maker: Gilbert. No wings at all: Crigler-Najjar. A broken pump: Dubin-Johnson. And a blocked pipe: dark urine, pale stool, itching."),
("end","b","This is MedPath Academy. The student's urine was normal. He has Gilbert, and he should eat his breakfast. The woman's urine was dark. She had a stone in her bile duct, and now it's out. Next: hepatitis, and a gang called A, B, C, D, E."),
]
SAY=[("MedPath","Med Path"),("ALT","A L T"),("AST","A S T"),("ALP","A L P"),("GGT","G G T"),("LDH","L D H"),("UGT1A1","U G T one A one"),("a gang called A, B, C, D, E","a gang called ay, bee, see, dee, ee")]
IPA={"amber":"ˈæmbɚ","bilirubin":"bˌɪlɪɹˈuːbɪn","biliverdin":"bˌɪlɪvˈɜːɹdɪn","urobilinogen":"jˌʊɹoʊbaɪlˈɪnədʒən","stercobilin":"stˌɜːɹkoʊbˈaɪlɪn","heme":"hˈiːm","albumin":"ælbjˈuːmɪn","unconjugated":"ʌnkˈɑːndʒəɡˌeɪɾᵻd","conjugated":"kˈɑːndʒəɡˌeɪɾᵻd","glucuronic":"ɡlˌuːkjʊɹˈɑːnɪk","gilbert":"ʒiːlbˈɛɹ","crigler-najjar":"kɹˈiːɡlɚ nɑːdʒˈɑːɹ","kernicterus":"kɚnˈɪktɚɹəs","dubin-johnson":"dˈuːbɪn dʒˈɑːnsən","rotor":"ɹˈoʊɾɚ","haptoglobin":"hˌæptoʊɡlˈoʊbɪn","hemoglobin":"hˈiːməɡlˌoʊbɪn","reticulocytes":"ɹɪtˈɪkjəloʊsˌaɪts","hemolysis":"hiːmˈɑːləsɪs","phenobarbital":"fˌiːnoʊbˈɑːɹbɪɾˌɔːl","ganglia":"ɡˈæŋɡliə","hepatitis":"hˌɛpətˈaɪɾɪs"}
MED=1
KEY=5
BPM=88
POPS=[("rule","a",.18),("rule","a",.5),("hem","a",.62),("hem","a",.7),("hem","a",.76),("hem","a",.8)]
HITS=[("hook","a",.92),("born","a",.7),("liver","a",.6),("after","a",.4)]
