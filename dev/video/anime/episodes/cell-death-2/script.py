# Part 2 of cell death: apoptosis. (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Look at this tiny hand. The fingers are still joined together. Soon, thousands of these cells must die. And that's the plan."),
("hook","b","If they don't, the fingers stay joined. And in an adult, cells that refuse to die can become a cancer."),
("hook","c","So who gives the order? And who does the work?"),
("meet","a","Meet Caz. He's a caspase, an enzyme that cuts proteins. Every cell keeps his crew inside, asleep. Their job is demolition: quiet, planned, and tidy. It's called apoptosis."),
("tidy","a","Compare the two ways a cell can die. In necrosis, a group of cells swells, bursts, and spills. The neighbors get hurt, and inflammation follows. It needs no energy. The cells simply fail."),
("tidy","b","In apoptosis, one single cell shrinks. It needs ATP, because this is real work. Nothing spills, so there is no inflammation."),
("steps","a","Watch the steps. The cell shrinks, and turns pinker. The nucleus condenses, and breaks up. Then the membrane buds off into small, sealed bags. These are apoptotic bodies."),
("steps","b","One more thing. A lipid called phosphatidylserine flips to the outside. It's an eat-me sign. Inspector Mac swallows the bags, and the neighbors never notice."),
("ck1","a","Quick check. Why does apoptosis cause no inflammation?"),
("ck1","b","The contents stay inside sealed bags, and macrophages eat them. Nothing leaks."),
("where","a","Where does it happen? In the embryo, between the fingers. In the uterus, every month, when hormone levels fall. And in the thymus, where T cells that would attack the body are removed."),
("where","b","It also removes cells in trouble: DNA that can't be repaired, a virus inside, or a cell that is simply old."),
("crew","a","Now, meet the crew. Two foremen take the calls. Caspase nine answers calls from inside the cell. Caspase eight answers calls from outside. Both of them wake up Caz. He's caspase three, the executioner."),
("crew","b","Caz cuts the cell's skeleton, and he switches on the enzymes that chop the DNA."),
("intr","a","Call one comes from inside. This is the intrinsic pathway. The secret key is cytochrome c, locked inside the mitochondria. The guard at the door is BCL2."),
("intr","b","When DNA is damaged, p53 raises the alarm. When hormones or growth signals disappear, the alarm rings too. Then BAX and BAK punch holes in the outer membrane."),
("intr","c","Cytochrome c gets out. It joins Apaf-1, and they build a wheel, called the apoptosome. The wheel wakes caspase nine, and nine wakes Caz."),
("bcl","a","What if there are too many guards? In follicular lymphoma, a translocation, fourteen eighteen, puts the BCL2 gene next to the antibody heavy chain gene. BCL2 is made all the time. The door stays shut, and the cells refuse to die."),
("bcl","b","A drug called venetoclax blocks BCL2, so the door can open again."),
("ck2","a","Quick check. Cytochrome c has just leaked out of the mitochondria. Which caspase wakes up first?"),
("ck2","b","Caspase nine. Cytochrome c and Apaf-1 build the apoptosome, and it switches on nine. Then nine switches on three."),
("extr","a","Call two comes from outside. This is the extrinsic pathway. An immune cell carries Fas ligand. It presses on Fas, a death receptor on the target cell."),
("extr","b","Inside, an adaptor called FADD wakes caspase eight, and eight wakes Caz. TNF can do the same, through its own receptor."),
("alps","a","The body uses Fas to remove lymphocytes that attack it. If Fas is broken, those cells stay, and pile up. A child gets huge lymph nodes, a big spleen, and autoimmune disease. This is ALPS: autoimmune lymphoproliferative syndrome."),
("kill","a","Call three is a direct hit. A CD8 T cell finds a virus protein on MHC class one. A natural killer cell finds a cell that has lost its MHC class one."),
("kill","b","Both release perforin, and it makes a pore. Then granzyme B goes in, and switches on the caspases directly. The infected cell dies, without a mess."),
("ck3","a","Quick check. Perforin makes the pore. Which molecule goes through it, and switches on the caspases?"),
("ck3","b","Granzyme B. Perforin opens the door, and granzyme B walks in."),
("case1","a","Now, three patients. Case one. For two years, a man has had painless, growing lymph nodes. The biopsy shows crowded follicles, and a fourteen eighteen translocation. Why do these cells build up?"),
("case1","b","Too much BCL2. It keeps cytochrome c locked inside, so the cells don't die. This is follicular lymphoma."),
("case2","a","Case two. A six-year-old boy has large lymph nodes and a big spleen. His immune system keeps destroying his own red cells and platelets. He has a mutation in the Fas gene. What is the diagnosis?"),
("case2","b","ALPS. Without Fas, lymphocytes that attack the body are not removed."),
("case3","a","Case three. A baby is born with two fingers joined by skin. The rest of the baby is healthy. Which normal process did not finish?"),
("case3","b","Apoptosis. In the embryo, it removes the webs between the fingers. Joined fingers are called syndactyly."),
("end","a","Three calls, one crew. From inside: mitochondria, and caspase nine. From outside: Fas, and caspase eight. Direct hit: granzyme B. And all of them wake caspase three."),
("end","b","Necrosis is an accident. Apoptosis is a plan. This is MedPath Academy. Next: free radical injury."),
]
SAY=[("ATP","A T P"),("Cytochrome c","Cytochrome C"),("cytochrome c","cytochrome C"),("BCL2","B C L two"),("p53","P fifty-three"),("Apaf-1","Ay-paff one"),("BAX and BAK","backs and back"),("Fas ligand","Fass ligand"),("Fas","Fass"),("FADD","Fadd"),("TNF","T N F"),("ALPS","Alps"),("CD8","C D eight"),("MHC","M H C")]
MED=1
KEY=3
BPM=92
POPS=[("meet","a",.05),("where","a",.2),("where","a",.45),("where","a",.68),("crew","a",.3),("crew","a",.55),("crew","a",.85),("intr","c",.35)]
HITS=[("hook","a",.85),("hook","b",.85),("tidy","a",.45),("intr","b",.8),("kill","b",.05),("extr","a",.7),("crew","b",.05)]
