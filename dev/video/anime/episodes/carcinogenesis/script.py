# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A car races through the night. The gas pedal is stuck. The brakes are gone. And nobody can stop it. This is a cancer cell."),
("hook","b","But it didn't happen in one night. It took years. One part broke, and then another, and then another."),
("hook","c","This is Percy. He's p53, the last guard. He will show us what broke, and why one small pill can sometimes stop the car."),
("step","a","Cancer is a disease of genes. The DNA of one cell is damaged. When it divides, all its children get the same damage. But one hit is rarely enough. The hits add up over many years. That's one reason why cancer is more common in old age."),
("step","b","The classic road is in the colon. Lose APC, and a small polyp starts. Then KRAS mutates, and the polyp grows. Then p53 is lost, and it becomes a cancer. Normal, adenoma, carcinoma."),
("ped","a","Now sort the genes. First, the gas pedals. Proto-oncogenes are normal genes that tell a cell to grow. If one mutates, it becomes an oncogene. The pedal is stuck down. And one bad copy is enough."),
("ped","b","Second, the brakes: tumor suppressor genes. Every cell has two copies, like two brakes. If one fails, the other still works. Usually, both must fail."),
("ck1","a","Quick check. For which kind of gene is one bad copy enough?"),
("ck1","b","An oncogene. One stuck pedal is enough. For the brakes, both copies must fail."),
("on","a","How does a pedal get stuck? Three ways. One: a point mutation. One letter is wrong, as in KRAS. Two: amplification. There are far too many copies, like HER2 in breast cancer, or N-MYC in neuroblastoma. Three: translocation. A gene moves to a new place."),
("sig","a","Follow the signal, from the outside to the inside. At the surface, receptors catch the growth signal. With too much HER2, a whisper becomes a shout. The drug trastuzumab blocks HER2. EGFR plays the same role in some lung cancers."),
("sig","b","Inside, RAS is a switch. With GTP, it's on. Then it cuts GTP to GDP, and turns itself off. Mutant KRAS can't cut. So it stays on, all day and all night. Think of the pancreas, the colon, and the lung."),
("sig","c","In chronic myeloid leukemia, chromosomes nine and twenty-two swap pieces. Two genes join: BCR-ABL. It's a kinase that never sleeps. And here is the small pill. Imatinib blocks it."),
("sig","d","In the nucleus, MYC turns on the growth genes. In Burkitt lymphoma, chromosomes eight and fourteen swap, and MYC lands next to a very busy antibody gene. And cyclin D1 pushes the cell from G1 into S phase. Think of mantle cell lymphoma."),
("ck2","a","Quick check. Why does mutant RAS never turn off?"),
("ck2","b","It can't cut GTP. So the switch stays on."),
("two","a","Now, the brakes. Retinoblastoma is an eye tumor in children. Some children inherit one broken RB gene, in every cell. One more hit, and a tumor starts. So it comes early, and often in both eyes."),
("two","b","Other children are born with two good copies. Two hits must strike the same cell. That's rare. So it comes later, and in one eye. This is the two-hit rule."),
("rb","a","What does RB do? It guards the gate from G1 to S phase, and it holds a protein called E2F. When it's time to divide, RB gets phosphates, and lets E2F go. But without RB, the gate is always open."),
("pg","a","And Percy? When DNA is damaged, p53 stops the cycle. Time to repair! If the damage is too bad, he orders apoptosis. Without him, broken cells live on, and divide. People born with one bad copy have Li-Fraumeni syndrome: many cancers, at a young age."),
("hpv","a","Now meet a thief. Human papillomavirus, HPV, attacks both guards. Its protein E6 destroys p53. Its protein E7 turns off RB. That's how a virus can cause cervical cancer."),
("ck3","a","Quick check. HPV makes a protein called E6. Which guard does it destroy?"),
("ck3","b","p53. And E7 turns off RB. Six comes before seven, and P comes before R."),
("more","a","Four more brakes. APC helps to destroy beta-catenin, a growth signal. Lose APC, and you see hundreds of polyps. That's familial adenomatous polyposis. NF1 turns RAS off. Lose it, and you get neurofibromas."),
("more","b","PTEN slows down the PI3K road. Think of the endometrium, and the prostate. And VHL destroys HIF, the low-oxygen signal. Lose it, and the cell calls for blood vessels all the time. Think of clear cell kidney cancer."),
("fix","a","The third group: the mechanics. They repair DNA. BRCA1 and BRCA2 fix double-strand breaks. Lose them, and the risk of breast and ovarian cancer goes up. Mismatch repair fixes copying mistakes. If it fails, that's Lynch syndrome, with colon and endometrial cancer."),
("fix","b","And nucleotide excision repair cuts out the damage from sunlight. If it fails, that's xeroderma pigmentosum: terrible sunburns, and skin cancer in childhood."),
("hall","a","In the end, all cancers learn the same skills. Grow without a signal. Ignore the brakes. Refuse to die. Never get old. Build blood vessels. Invade, and spread. And two newer ones: change the fuel, and hide from the immune system."),
("hall","b","Two examples. In follicular lymphoma, too much BCL2 blocks apoptosis. The cells aren't fast. They just refuse to die. And telomerase keeps the ends of the chromosomes long. So the cell can divide again and again."),
("case1","a","Now, three patients. Case one. A baby girl has a white pupil in a photo. There's a tumor in her left eye, and a small one in her right eye. Her father lost an eye as a child. Why did she get tumors in both eyes, so early?"),
("case1","b","She inherited the first hit in RB. Every cell in her eyes needed only one more."),
("case2","a","Case two. A man is tired. His spleen is huge. His white cell count is very high, with myeloid cells of every age. Chromosomes nine and twenty-two have swapped pieces. Which drug hits the cause?"),
("case2","b","Imatinib. It blocks the BCR-ABL kinase. This is chronic myeloid leukemia."),
("case3","a","Case three. A girl burns after a few minutes in the sun. She has many freckles, and already two skin cancers at the age of six. Her cells can't cut out the damage from ultraviolet light. Which repair is broken?"),
("case3","b","Nucleotide excision repair. This is xeroderma pigmentosum."),
("end","a","So, ask one question for every gene. Is it a pedal, a brake, or a mechanic? A stuck pedal: one hit. A brake: two hits. A lost mechanic: more mistakes, everywhere. And cancer needs several of them, over years."),
("end","b","This is MedPath Academy. Next: tumor progression. How does a cancer break out, and travel?"),
]
SAY=[("BCR-ABL","B C R able"),("PI3K","P I three K"),("BRCA1","bracka one"),("BRCA2","bracka two"),("N-MYC","N mick"),("MYC","mick"),("KRAS","K rass"),("RAS","rass"),("HER2","her two"),("APC","A P C"),("p53","P fifty-three"),("GTP","G T P"),("GDP","G D P"),("EGFR","E G F R"),("E2F","E two F"),("RB","R B"),("G1","G one"),("D1","D one"),("HPV","H P V"),("E6","E six"),("E7","E seven"),("NF1","N F one"),("PTEN","P ten"),("VHL","V H L"),("BCL2","B C L two"),("DNA","D N A")]
IPA={"bracka":"bɹˈækə","mick":"mˈɪk","rass":"ɹˈæs","oncogene":"ˈɑːŋkədʒˌiːn","oncogenes":"ˈɑːŋkədʒˌiːnz","trastuzumab":"tɹæstˈuːzəmˌæb","imatinib":"ɪmˈætɪnɪb","catenin":"kˈætənɪn","retinoblastoma":"ɹˌɛtɪnoʊblæstˈoʊmə","neuroblastoma":"nˌʊɹoʊblæstˈoʊmə","neurofibromas":"nˌʊɹoʊfaɪbɹˈoʊməz","papillomavirus":"pˌæpɪlˈoʊməvˌaɪɹəs","adenomatous":"ˌædənˈoʊmətəs","polyposis":"pˌɑːlɪpˈoʊsɪs","li-fraumeni":"lˈiː fɹˈaʊmɛni","xeroderma":"zˌɪɹoʊdˈɜːmə","pigmentosum":"pˌɪɡmɛntˈoʊsəm","telomerase":"təlˈɑːmɚɹˌeɪs","endometrium":"ˌɛndoʊmˈiːtɹiəm","endometrial":"ˌɛndoʊmˈiːtɹiəl","kinase":"kˈaɪneɪs","adenoma":"ˌædənˈoʊmə","carcinoma":"kˌɑːɹsɪnˈoʊmə","lymphoma":"lɪmfˈoʊmə","burkitt":"bˈɜːkɪt","translocation":"tɹˌænzloʊkˈeɪʃən","follicular":"fəlˈɪkjəlɚ","myeloid":"mˈaɪəlˌɔɪd","percy":"pˈɜːsi","cyclin":"sˈaɪklɪn"}
MED=1
KEY=-4
BPM=116
POPS=[("on","a",.2),("on","a",.45),("on","a",.8),("fix","a",.3),("fix","a",.65),("more","a",.1),("more","a",.75),("more","b",.02),("more","b",.35)]
HITS=[("hook","a",.02),("hook","a",.3),("hook","a",.5),("ped","a",.7),("pg","a",.05),("hpv","a",.05),("sig","c",.8)]
