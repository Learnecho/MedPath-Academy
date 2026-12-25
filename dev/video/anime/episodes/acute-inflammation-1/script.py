# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A splinter. It's tiny. But watch what happens in the next few minutes."),
("hook","b","The finger turns red. It gets hot. It swells. It hurts. But that's not the damage. That's the defense."),
("hook","c","So who rang the alarm? And how can one small cell open the blood vessels around it?"),
("what","a","This is acute inflammation. Two things mark it. Fluid in the tissue, called edema. And neutrophils, the first white blood cells to arrive in large numbers."),
("what","b","Two things start it: infection, and dead tissue. It begins within minutes. It's part of innate immunity, so it treats every enemy in much the same way. If it can't finish the job, chronic inflammation takes over."),
("sent","a","Meet Boomer. He's a mast cell. He waits beside the blood vessels, full of little bombs. Near him are Inspector Mac the macrophage, and the dendritic cell. They are the guards of the tissue."),
("sent","b","How do they know an enemy? By its pattern. Toll-like receptors read shapes that many germs share. For example, LPS from gram-negative bacteria is caught by CD14 on the macrophage, together with a Toll-like receptor."),
("sent","c","That flips a master switch, called NF kappa B. It goes to the nucleus, and turns on the genes of inflammation. Dead and damaged cells can ring the same alarm."),
("ck1","a","Quick check. LPS is a piece of a gram-negative germ. Which molecule on the macrophage catches it?"),
("ck1","b","CD14, together with a Toll-like receptor. Then NF kappa B turns on the alarm genes."),
("mast","a","Three things make Boomer go off. An injury. The complement pieces, C3a and C5a. Or an allergen that links the IgE on his surface."),
("mast","b","First, within seconds, out comes histamine. It was ready and waiting in his granules. It opens the arterioles, and makes the small venules leak."),
("mast","c","Hours later comes the second wave. Newly made leukotrienes keep the reaction going."),
("fat","a","Cells can also make an alarm from their own membrane. Phospholipase A2 cuts out a fat, called arachidonic acid. From here, there are two roads."),
("fat","b","Road one: cyclooxygenase, or COX, makes prostaglandins. I2, D2, and E2 open the arterioles, and make the venules leak. E2 also brings pain and fever. Aspirin and other NSAIDs block COX."),
("fat","c","Road two: five lipoxygenase makes leukotrienes. B4 calls the neutrophils. C4, D4, and E4 squeeze the vessels, squeeze the airways, and make the venules leak. Think of asthma."),
("ck2","a","Quick check. Which leukotriene calls the neutrophils?"),
("ck2","b","B4. The others, C4, D4, and E4, squeeze and leak."),
("comp","a","The blood carries sleeping weapons too. They're called complement. Three alarms can wake them. Classical: C1 binds an antibody, IgG or IgM. Alternative: the surface of the microbe itself. Lectin: a protein that grabs the sugar mannose on the microbe."),
("comp","b","All three roads meet at one step. C3 is cut into C3a and C3b. Then C5 is cut into C5a and C5b."),
("comp","c","Every piece has a job. C3a and C5a set off the mast cells. C5a also calls the neutrophils. C3b coats the germ, so it's easy to eat. And C5b joins C6 to C9, and builds a drill: the membrane attack complex."),
("ck3","a","Quick check. Which complement piece coats a germ, so that phagocytes can eat it?"),
("ck3","b","C3b. That's called an opsonin. C5a calls the neutrophils, and C5b starts the drill."),
("hag","a","One more sleeper: Hageman factor, also called factor twelve. It's made in the liver, and it travels in the blood. When a vessel is injured, it touches collagen, and wakes up."),
("hag","b","It can start four systems: clotting, clot breaking, complement, and the kinins. The kinins give us bradykinin: wide vessels, leaky venules, and pain."),
("hag","c","In severe gram-negative sepsis, this can run out of control. The patient makes clots, and bleeds, at the same time. That's DIC."),
("sign","a","Now you can explain every sign. Red and hot: the arterioles are open, from histamine, prostaglandins, and bradykinin. Swollen: the venules leak, mostly because of histamine. Painful: bradykinin and PGE2. And the part may stop working."),
("sign","b","And fever? Macrophages meet LPS, and release IL-1 and TNF. Near the hypothalamus, COX makes more PGE2, and the body's thermostat goes up."),
("case1","a","Now, three patients. Case one. A bee stings a woman on the arm. Within one minute, the skin is red, warm, and swollen. Which mediator did this so fast?"),
("case1","b","Histamine. It was already stored in the mast cell granules. Leukotrienes come later."),
("case2","a","Case two. A man has pneumonia from a gram-negative germ, and a high fever. He takes ibuprofen, and the fever falls. How did ibuprofen do that?"),
("case2","b","It blocked COX. Less PGE2 in the hypothalamus, so the thermostat goes down. The bacteria are still there."),
("case3","a","Case three. A woman has severe gram-negative sepsis. Now she bleeds from every needle site. Her platelets are low, and her clotting tests are slow. Which protein links the infection to the clotting?"),
("case3","b","Hageman factor, factor twelve. It can start clotting and clot breaking. This is DIC."),
("end","a","Histamine: first and fast. Prostaglandins: open vessels, and with E2, pain and fever. B4 and C5a: call the neutrophils. C3b: coats the germ. The attack complex: drills. Bradykinin: pain and leaks."),
("end","b","The alarm is ringing. This is MedPath Academy. Next: how Neo the neutrophil gets to the scene."),
]
SAY=[("LPS","L P S"),("CD14","C D fourteen"),("NF kappa B","N F kappa B"),("C6 to C9","C six to C nine"),("C1","C one"),("IgE","I G E"),("IgG","I G G"),("IgM","I G M"),("COX","cocks"),("PGE2","P G E two"),("I2","I two"),("D2","D two"),("E2","E two"),("B4","B four"),("C4","C four"),("D4","D four"),("E4","E four"),("NSAIDs","N saids"),("IL-1","I L one"),("TNF","T N F"),("DIC","D I C")]
IPA={"C3a":"sˌiː θɹˌiː ˈeɪ","C3b":"sˌiː θɹˌiː bˈiː","C5a":"sˌiː fˌaɪv ˈeɪ","C5b":"sˌiː fˌaɪv bˈiː","C3":"sˌiː θɹˈiː","C5":"sˌiː fˈaɪv","A2":"ˌeɪ tˈuː","Hageman":"hˈeɪɡəmən"}
MED=1
KEY=-3
BPM=108
POPS=[("sent","a",.03),("sent","a",.6),("mast","a",.2),("mast","a",.35),("mast","a",.7),("comp","a",.35),("comp","a",.55),("comp","a",.75),("hag","b",.15)]
HITS=[("hook","a",.05),("hook","b",.05),("hook","b",.25),("hook","b",.4),("hook","b",.5),("mast","b",.12),("comp","c",.85),("hag","c",.3)]
