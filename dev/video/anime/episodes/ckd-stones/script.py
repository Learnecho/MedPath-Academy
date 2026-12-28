# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A man of sixty-eight is tired. His skin itches. His bones hurt. His heart trips. Four doctors look at four different problems. But a simple blood test shows one single reason: his kidneys work at only ten percent! And he never felt a thing. How can a kidney break the blood, the bones, and the heart?"),
("hook","b","Because a kidney has more than one job! Meet Reno, an old kidney. For sixty years, he worked in silence. He cleans the blood. But he also keeps the salt, the water, the potassium, and the acid in balance. He makes a hormone for the blood. And he switches on vitamin D. Now, he's small, and full of scars. And one job after another stops."),
("def","a","Chronic kidney disease means: a damaged kidney, or a slow filter, for more than three months. Most of the time, diabetes or high blood pressure did it. And it feeds itself. When some nephrons die, the others have to work harder. The pressure in them goes up, and then they get scars too. So treat the pressure, the sugar, and the protein in the urine early. Dead nephrons don't come back, but you can save the others."),
("def","b","In the end, the kidneys are small, thin, and bumpy. But not always! With diabetes, amyloid, cysts, or a blockage, they can stay big. And in the urine, you may find wide, shiny casts, like wax. They were made in wide tubes, where the water almost stands still."),
("jobs","a","Now, watch the jobs fail. One: erythropoietin. That's the hormone that tells the bone marrow: make red cells! Without it, anemia, with cells of normal size. Two: potassium stays in. The ECG gets tall, pointed T waves, and the heart can stop. Three: acid stays in. The patient breathes deeply, and the bones have to buffer the acid. Four: waste stays in. That's uremia: nausea, itching, confusion, bleeding, because the platelets are lazy, and a rubbing sound over the heart."),
("bone","a","And job five: the bones. It's a chain. The kidney can't throw out phosphate, and it can't switch on vitamin D. So calcium falls. Four little glands in the neck see that, the parathyroids. And they shout: get calcium, from the bones! Their hormone, PTH, goes up and up. That's secondary hyperparathyroidism. The bones get weak, they hurt, and they break. And calcium with phosphate settles in the arteries. That's one reason why the heart is in danger."),
("ck1","a","Quick check. In chronic kidney disease, what are phosphate, active vitamin D, and PTH doing?"),
("ck1","b","Phosphate up, vitamin D down, PTH up."),
("stone","a","Now, a different kind of trouble. A young woman can't sit, and she can't lie. The pain comes in waves, from her back down to the groin. And there's blood in her urine. That's a stone, in the ureter. Stones are born when there's too much salt in too little water. So the first rule for everybody is: drink!"),
("stone","b","There are four big families. One: calcium. It's the most common. Calcium oxalate looks like a little envelope. Calcium phosphate loves alkaline urine. You see calcium on an X-ray. Two: struvite. Bacteria like Proteus split urea, and the urine gets alkaline. The stone grows like the horns of a deer: a staghorn. It has to come out completely."),
("stone","c","Three: uric acid. It loves sour urine. Think of gout, or chemotherapy. You can't see it on a normal X-ray, but you see it on CT. And you can melt it, when you make the urine alkaline. Four: cystine. It's in the family, it starts young, and the crystals have six corners. So, envelope, horns, invisible, six corners."),
("ck2","a","Quick check. A stone doesn't show up on the X-ray, but it's on the CT. The urine is very sour, and the man has gout. What's it made of?"),
("ck2","b","Uric acid. Alkaline urine can melt it."),
("block","a","What if the stone gets stuck? The urine backs up, and the kidney becomes wide: hydronephrosis. The tips get flat, and the bark gets thin. Take the block away early, and it recovers. Too late, and it's a scar. And a very important rule: a blocked kidney, plus fever, is an emergency! The bacteria are under pressure, and they get pushed into the blood. Give antibiotics, and drain it now, with a stent, or with a tube through the skin."),
("pyel","a","And how do bacteria get up there? They climb! Mostly E. coli, from the bladder, up the ureter, into the kidney. That's pyelonephritis. Fever, pain in the side, burning when you pass urine, and nausea. In a simple bladder infection, there's usually no fever. And the proof: white cell casts. Pregnancy, stones, a catheter, or urine that flows backward make it easier."),
("pyel","b","If it comes again and again, big scars form over flat, blunt calyces. Under the microscope, the tubes are full of pink stuff. It looks like a thyroid gland! So pathologists call it thyroidization. That's chronic pyelonephritis. And that brings us back to Reno, and his scars."),
("ck3","a","Quick check. A woman has a stone in her ureter, a wide kidney, and a fever of thirty-nine point five. What must happen now?"),
("ck3","b","Antibiotics, and drain the kidney right away!"),
("case1","a","Three patients. Case one. A woman with kidney failure is pale and tired. Her iron is fine, and her red cells have a normal size. Which hormone is missing?"),
("case1","b","Erythropoietin, from the kidney."),
("case2","a","Case two. A woman has infections with Proteus again and again. Her urine is alkaline. The scan shows a stone like the horns of a deer. What is it?"),
("case2","b","A struvite stone. It has to come out completely."),
("case3","a","Case three. A man who misses his dialysis feels weak. His ECG shows tall, pointed T waves. What's the danger?"),
("case3","b","Too much potassium. Protect his heart first, with calcium."),
("end","a","So, Reno's jobs. No erythropoietin: anemia. No vitamin D, and too much phosphate: PTH up, and weak bones. Potassium: the heart. Stones: envelope, horns, invisible, six corners. Blocked, with fever: drain it now. And white cell casts: the infection is in the kidney."),
("end","b","This is MedPath Academy. Our man gets a hormone for his blood, pills for his bones, and a place on the list for a new kidney. Reno may rest. But sometimes, a kidney doesn't shrink. It grows a tumor. Next: tumors of the kidney and the bladder."),
]
SAY=[("MedPath","Med Path"),("PTH","P T H"),("ECG","E C G"),("CT","C T"),("E. coli","E coal-eye")]
IPA={"reno":"ɹˈiːnoʊ","coal-eye":"kˈoʊlaɪ","nephrons":"nˈɛfɹɑːnz","erythropoietin":"ɪɹˌɪθɹoʊpˈɔɪətɪn","uremia":"jʊɹˈiːmiə","parathyroids":"pˌæɹəθˈaɪɹɔɪdz","amyloid":"ˈæmɪlˌɔɪd","oxalate":"ˈɑːksəlˌeɪt","struvite":"stɹˈuːvaɪt","proteus":"pɹˈoʊɾiəs","cystine":"sˈɪstiːn","staghorn":"stˈæɡhɔːɹn","hydronephrosis":"hˌaɪdɹoʊnɪfɹˈoʊsɪs","pyelonephritis":"pˌaɪəloʊnɪfɹˈaɪɾɪs","calyces":"kˈeɪlɪsˌiːz","thyroidization":"θˌaɪɹɔɪdɪzˈeɪʃən","ureter":"jˈʊɹɪɾɚ","urea":"jʊɹˈiːə","uric":"jˈʊɹɪk","dialysis":"daɪˈæləsɪs","platelets":"plˈeɪtləts","catheter":"kˈæθɪɾɚ","stent":"stˈɛnt","alkaline":"ˈælkəlˌaɪn"}
MED=1
KEY=-2
BPM=80
POPS=[("jobs","a",.03),("jobs","a",.28),("jobs","a",.5),("jobs","a",.7),("stone","b",.1),("stone","b",.5)]
HITS=[("hook","a",.55),("block","a",.55)]
