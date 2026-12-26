# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A small piece breaks off from a clot in the leg. It has no map. It can close the lung. And if it finds a secret door in the heart, it can reach the brain."),
("hook","b","This is Chip. Yesterday, he was part of Stripe, the clot. Now he's free. He's an embolus: something that travels in the blood, until the vessel gets too small. A thrombus stays. An embolus travels."),
("hook","c","Most emboli are pieces of clot. But fat, air, amniotic fluid, tumor, infection, and cholesterol travel too. Tonight, we check every passport."),
("map","a","One simple rule first. Think of two train lines. The veins go to the lung. So a clot from a vein lands in the lung. The left heart goes to the body. So a clot from the left heart lands in the brain, a leg, the gut, a kidney, or the spleen. Know the start, and you know the end."),
("pe","a","Line one. Chip starts in a deep vein of the thigh or the pelvis. He rides up the inferior vena cava, through the right atrium and the right ventricle, and into a pulmonary artery. The lung works like a filter. It protects the brain."),
("pe","b","A small one may give no sign at all. Or there's pain with every breath, and some blood in the sputum. The classic picture is sudden: short of breath, a fast heart, and low oxygen. Sometimes, one leg is swollen."),
("dx","a","How do you prove it? If your suspicion is not high, a normal D-dimer can rule it out. If it is high, go to CT angiography. It shows the clot as a dark gap. The usual ECG shows only a fast heart. High troponin and BNP say: the right ventricle is in trouble."),
("sad","a","Now the big one: a saddle embolus. It sits on the fork of the pulmonary artery, and blocks both sides. The right ventricle has a thin wall. It can't push against this pressure. It swells, and it bends the septum to the left. So the left ventricle can't fill, and the blood pressure falls. This is obstructive shock."),
("sad","b","So look at the blood pressure. If it's low, open the road fast: with thrombolysis, a catheter, or surgery. Give the anticoagulant too. But alone, it's too slow."),
("ck1","a","Quick check. A huge embolus blocks both lungs. The patient dies within minutes. Which part of the heart failed first?"),
("ck1","b","The right ventricle. It can't push against the sudden pressure."),
("par","a","Now, a mystery. A clot from a leg vein lands in the brain. How can that be? There's a secret door between the two atria: a patent foramen ovale. About one person in four has it. Usually, the higher pressure on the left keeps it closed."),
("par","b","But a cough, a hard push, or a lung embolism raises the pressure on the right. The door opens, and Chip slips through. This is a paradoxical embolism. So, a clot in a vein plus a stroke? Look for the door, with a bubble echo."),
("left","a","Line two starts in the left heart. Four stations. One: atrial fibrillation, with a clot in the left atrial appendage. Two: a heart attack. The dead wall doesn't move, and a clot grows on it. Three: a valve, infected or artificial. Four: a plaque in the aorta."),
("left","b","The sign is speed. This leg was fine in the morning. Now it's cold, pale, painful, and it has no pulse. There was no time to build side roads. In a slowly narrowed artery, side roads grow for years. So the same block hurts less."),
("fat","a","Passport one: fat. A long bone breaks, and fat from the marrow enters the torn veins. Then comes a delay: one to three days. And then, three signs. Low oxygen. Confusion. And small red spots on the chest, in the armpits, and in the eyes. Give oxygen and support, and fix the bone early."),
("air","a","Passport two: air. It enters through an open vein, for example from a central line or in neck surgery. A big bubble locks the right ventricle. You may hear a sound like a water mill. Stop the leak. Give pure oxygen. And lay the patient on the left side, head down."),
("air","b","Air in an artery is even worse. A small bubble can block the brain. And a diver who comes up too fast gets bubbles of nitrogen. The treatment is a pressure chamber."),
("amn","a","Passport three: amniotic fluid. During birth, or just after it, the mother suddenly can't breathe. Her blood pressure falls. She may have a seizure. And then she bleeds from everywhere: DIC. It's more like a violent allergic storm than a blocked pipe. She needs support for the heart and lungs, and blood products, at once."),
("ck2","a","Quick check. Two days after a broken thigh bone, a young man is confused. His oxygen is low. He has small red spots in his armpits. Which traveler is it?"),
("ck2","b","Fat, from the bone marrow. The delay is the clue."),
("rest","a","Passport four: tumor. Kidney cancer likes to grow into the renal vein, and liver cancer into the hepatic veins. Passport five: infection. Infected pieces break off from a heart valve. From the left side, they fly to the brain, the spleen, the kidney, and the skin. From the right side, to the lung. They can make abscesses."),
("rest","b","Passport six: cholesterol. A catheter scrapes a plaque in the aorta, and sharp crystals rain down. They block only the small vessels. So the toes are blue, but the pulse is still there. The skin shows a purple net. The kidneys get worse, and the eosinophils go up."),
("inf","a","Where a traveler blocks an artery, tissue can die. This is an infarct, and it has two colors. Red, when blood leaks in: in loose tissue, in organs with two blood supplies, like lung and gut, or when a vein is blocked. White, in solid organs with one artery: the heart, the spleen, and the kidney."),
("inf","b","Look at the shape. It's a wedge. The tip points to the blocked artery, and the wide side lies at the surface. Most organs keep their shape at first: coagulative necrosis. The brain becomes liquid. And later, a scar."),
("ck3","a","Quick check. An embolus blocks an artery of the spleen. It's a solid organ, with no second supply. What color is the infarct?"),
("ck3","b","White, or pale. Blood can't leak in."),
("treat","a","The treatment, in one breath. Prevent it: walk early, use compression, and give heparin when the risk is high. Got a vein clot? An anticoagulant stops it from growing. In shock? Open the road. An artery is blocked? Save the leg, and then find the source."),
("case1","a","Now, three patients. Case one. A woman of seventy-one, three days after hip surgery. Suddenly, she can't breathe. Her blood pressure is seventy-eight over forty. Her neck veins are full. The echo shows a big, weak right ventricle. What do you do?"),
("case1","b","Open the artery, fast. Low blood pressure means a high-risk embolism."),
("case2","a","Case two. A woman of forty-five has a sudden stroke. Her right calf is swollen, and the CT shows a lung embolism too. On the echo, bubbles cross from right to left. How did the clot reach the brain?"),
("case2","b","Through a patent foramen ovale. This is a paradoxical embolism."),
("case3","a","Case three. A man of sixty-eight had a heart catheter five days ago. Now his toes are blue and painful, but the foot pulses are normal. His creatinine is rising, and his eosinophils are high. What traveled?"),
("case3","b","Cholesterol crystals, from a plaque in the aorta."),
("end","a","So, veins send clots to the lung. The left heart sends them to the body. A secret door lets them cross. Fat waits one to three days. Blue toes with a pulse mean cholesterol. And infarcts are red or white wedges."),
("end","b","This is MedPath Academy. Next: a new chapter. Some babies are born with a piece of the immune army missing. Which piece is it?"),
]
SAY=[("D-dimer","dee dimer"),("CT","C T"),("ECG","E C G"),("BNP","B N P"),("DIC","D I C"),("MedPath","Med Path")]
IPA={"dimer":"dˈaɪmɚ","embolus":"ˈɛmbələs","emboli":"ˈɛmbəlˌaɪ","embolism":"ˈɛmbəlˌɪzəm","thrombus":"θɹˈɑːmbəs","amniotic":"ˌæmniˈɑːɾɪk","cava":"kˈeɪvə","vena":"vˈiːnə","thrombolysis":"θɹɑːmbˈɑːləsɪs","foramen":"fɚɹˈeɪmən","ovale":"oʊvˈɑːli","patent":"pˈeɪtənt","atria":"ˈeɪtɹiə","aorta":"eɪˈɔːɹɾə","angiography":"ˌændʒiˈɑːɡɹəfi","saddle":"sˈædəl","septum":"sˈɛptəm","anticoagulant":"ˌæntikoʊˈæɡjələnt","eosinophils":"ˌiːəsˈɪnəfˌɪlz","infarct":"ˈɪnfɑːɹkt","infarcts":"ˈɪnfɑːɹkts","necrosis":"nəkɹˈoʊsɪs","creatinine":"kɹiˈætənˌiːn","sputum":"spjˈuːɾəm","heparin":"hˈɛpɚɹɪn","hepatic":"həpˈæɾɪk","abscesses":"ˈæbsɛsᵻz"}
MED=1
KEY=-3
BPM=96
POPS=[("map","a",.3),("map","a",.52),("left","a",.12),("left","a",.32),("left","a",.6),("left","a",.8),("fat","a",.5),("fat","a",.58),("fat","a",.65)]
HITS=[("hook","a",.05),("sad","a",.06),("par","b",.45),("fat","a",.08),("amn","a",.3)]
