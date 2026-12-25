# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","One cell escapes. It breaks a wall, swims through a deadly river, and hides in a bone. And twelve years later, it wakes up. This is how cancer travels."),
("hook","b","A tumor that stays in one place can often be cut out. A tumor that travels is much harder to stop. Most people who die of cancer die because it has spread."),
("hook","c","This is Captain Nika. She's a natural killer cell, and she hunts tumor cells. Her enemy tonight is Vex. Let's follow him, step by step."),
("evo","a","First, how does Vex become so dangerous? A tumor keeps changing. New mutations make small families, called subclones. The strongest ones win. They grow faster, refuse to die, and survive treatment. This is evolution, inside one patient."),
("evo","b","So the road has steps. Sometimes a benign growth. Then carcinoma in situ. Then invasive cancer. And at the end, metastasis."),
("wall","a","Here is the border. Epithelial cells sit on a thin sheet, the basement membrane. It's made of type four collagen, and laminin. In carcinoma in situ, cancer cells fill the whole layer. But the sheet is not broken, and there are no vessels up here. So they can't spread."),
("wall","b","Now Vex breaks the sheet. And everything changes. This is invasive carcinoma. A benign tumor only pushes. A cancer breaks the border. So invasion matters more than size."),
("ck1","a","Quick check. Why can't carcinoma in situ spread to other organs?"),
("ck1","b","The basement membrane is not broken. The cells can't reach a vessel."),
("four","a","How does he escape? Learn four verbs. Detach. Degrade. Migrate. Enter."),
("det","a","One: detach. Epithelial cells hold hands, with a protein called E-cadherin. Two switches, Snail and Twist, turn E-cadherin off, and turn vimentin on. Now Vex is long, and he can crawl. This is epithelial to mesenchymal transition, or EMT. It's often partial, and he can switch back later."),
("det","b","Two cancers show this well. In lobular breast cancer, E-cadherin is lost, and the cells walk in single files. And people born with a broken E-cadherin gene, CDH1, can get diffuse stomach cancer, with signet ring cells."),
("deg","a","Two: degrade. Vex cuts the sheet with special scissors, the matrix metalloproteinases, MMP-2 and MMP-9. They cut type four collagen. Cathepsins and plasmin help. And the cut tissue sets free growth factors. So cutting also feeds the tumor."),
("mig","a","Three: migrate. And he has helpers. Fibroblasts build tracks for him. Some macrophages bring scissors, and growth factors. Chemical signals pull him toward a vessel."),
("ck2","a","Quick check. MMP-2 and MMP-9 cut the basement membrane. Which protein do they cut?"),
("ck2","b","Type four collagen. Remember: type four makes the floor."),
("ang","a","But a tumor also needs food. When it grows beyond one or two millimeters, oxygen can't reach the middle. Low oxygen saves a protein called HIF. HIF turns on VEGF. And new vessels grow toward the tumor."),
("ang","b","These vessels are badly built. They are twisted, and leaky. They bring food, and they are also an open door. Four: enter! Vex slips into the blood. That's intravasation. Drugs can block VEGF, but tumors often find another way."),
("riv","a","Now the river. And it's deadly. The current tears cells apart. A cell that loses its floor kills itself. That's anoikis. And Captain Nika is waiting. Millions of cells go in. Very few come out alive."),
("riv","b","But Vex has tricks. He ignores the signal to die. He travels in a group. And he wears a coat of platelets. Nika can't see him."),
("out","a","Far away, he gets stuck in a small capillary. He holds on to the wall with selectins and integrins, and he squeezes out. That's extravasation. But now comes the hardest step of all: to grow in a foreign land. That's colonization. Many arrive. Few grow."),
("way","a","There are three ways to travel. One: lymph. Carcinomas usually take it first, to the nearest lymph nodes. The first node on the way is the sentinel node. Doctors test it in breast cancer, and in melanoma."),
("way","b","Two: blood. Sarcomas love this way. Veins are easier to enter than arteries, because their walls are thin. Three: body cavities. Ovarian cancer spreads over the peritoneum. And stomach cancer can land in both ovaries. Those are Krukenberg tumors."),
("map","a","Where do they land? Follow the blood. From the colon, the stomach, and the pancreas, it flows through the portal vein to the liver. So the liver is first. From most other organs, the veins lead to the lungs. So the lungs are first. Think of kidney cancer, and many sarcomas."),
("map","b","For bone, think of breast, prostate, lung, kidney, and thyroid. For the brain, think of lung, breast, melanoma, kidney, and colon."),
("ck3","a","Quick check. A colon cancer sends cells into the blood. Which organ do they usually reach first?"),
("ck3","b","The liver. Blood from the colon goes into the portal vein."),
("soil","a","But blood flow isn't everything. An old idea says: the tumor cell is a seed, and it grows only in good soil. The tumor even sends small packages ahead, to prepare the soil. That's the premetastatic niche."),
("soil","b","In bone, breast cancer cells wake up the osteoclasts, through RANK ligand. The osteoclasts eat bone. The bone sets free growth factors, and they feed the tumor. It's a vicious circle, and it leaves holes. Prostate cancer usually does the opposite: extra, dense bone."),
("hide","a","And the immune system? There are three phases. Elimination: Nika and the T cells win. Equilibrium: nobody wins. Escape: Vex gets away."),
("hide","b","How does he hide? He stops showing MHC class one, so killer T cells can't see him. Or he shows PD-L1, a stop sign, and the T cell stops. And he sends out TGF-beta, which calms the others. Checkpoint drugs block PD-1, or PD-L1. The stop sign is gone, and the T cell attacks again."),
("tree","a","One more problem. A tumor is like a tree. The mutations in the trunk are in every cell. But each branch has its own. So a drug kills one branch, and another one grows back. And one biopsy can miss the worst branch."),
("tree","b","And some cells just sleep, for years. That's dormancy. Then something wakes them up. Think of breast cancer, prostate cancer, and melanoma."),
("case1","a","Now, three patients. Case one. A woman is fifty-eight. Her breast feels thick, but there is no firm lump. Under the microscope, tumor cells walk in single files. Which protein is lost?"),
("case1","b","E-cadherin. This is invasive lobular carcinoma. The cells no longer hold hands."),
("case2","a","Case two. A man of seventy-two has back pain. The scan shows many dense, white spots in his spine and pelvis. Which cancer is most likely?"),
("case2","b","Prostate cancer. It reaches the spine through the veins around the vertebrae, and it builds extra bone."),
("case3","a","Case three. A woman had breast cancer twelve years ago. She was well, for all these years. Now her bones hurt, and a biopsy shows breast cancer cells. Why did it take so long?"),
("case3","b","Dormancy. The cells were asleep in her bone. This is the cell from the beginning of our story."),
("end","a","So, remember the road. Detach, degrade, migrate, enter. Survive the river. Then get out, and grow. The sheet is the border. The drainage picks the first stop. And the soil decides who grows."),
("end","b","This is MedPath Academy. Next: how does a cancer make people ill?"),
]
SAY=[("MMP-2","M M P two"),("MMP-9","M M P nine"),("CDH1","C D H one"),("EMT","E M T"),("VEGF","vedge F"),("HIF","hif"),("RANK","rank"),("MHC","M H C"),("PD-L1","P D L one"),("PD-1","P D one"),("TGF","T G F")]
IPA={"nika":"nˈiːkə","vex":"vˈɛks","subclones":"sˈʌbklˌoʊnz","cadherin":"kædhˈɪɹɪn","vimentin":"vˈɪmɛntɪn","laminin":"lˈæmɪnɪn","mesenchymal":"mɛzˈɛŋkɪməl","metalloproteinases":"mətˌæloʊpɹˈoʊtiːnˌeɪsᵻz","cathepsins":"kəθˈɛpsɪnz","plasmin":"plˈæzmɪn","anoikis":"ˌænˈɔɪkɪs","intravasation":"ɪntɹˌævəsˈeɪʃən","extravasation":"ɛkstɹˌævəsˈeɪʃən","selectins":"səlˈɛktɪnz","integrins":"ˈɪntəɡɹɪnz","krukenberg":"kɹˈuːkənbˌɜːɡ","peritoneum":"pˌɛɹɪtənˈiːəm","premetastatic":"pɹˌiːmɛɾəstˈæɾɪk","osteoclasts":"ˈɑːstioʊklˌæsts","carcinoma":"kˌɑːɹsɪnˈoʊmə","carcinomas":"kˌɑːɹsɪnˈoʊməz","sarcomas":"sɑːɹkˈoʊməz","melanoma":"mˌɛlənˈoʊmə","situ":"sˈaɪtuː","lobular":"lˈɑːbjəlɚ","signet":"sˈɪɡnɪt","metastasis":"mətˈæstəsɪs","vedge":"vˈɛdʒ","hif":"hˈɪf"}
MED=1
KEY=-2
BPM=104
POPS=[("four","a",.4),("four","a",.6),("four","a",.75),("four","a",.88),("way","a",.1),("way","b",.02),("way","b",.45)]
HITS=[("hook","a",.03),("hook","a",.14),("wall","b",.05),("riv","a",.1),("ang","b",.5),("hide","b",.3)]
