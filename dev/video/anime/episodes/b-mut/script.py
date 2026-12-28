# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A little girl plays in the garden. After ten minutes, her face is red and full of blisters. She's only four, but her skin is covered with hundreds of brown spots. And now, there's a lump on her nose. It's skin cancer! In a child of four? Other children play in the same sun. So what's missing in her cells?"),
("hook","b","This is Fixa, a toolbox. She lives in the nucleus, and she repairs DNA. Every day, each of your cells gets tens of thousands of damaged places. Fixa has four teams. If one team is missing, the mistakes stay. And a mistake that stays is called a mutation."),
("types","a","What can one wrong letter do? The cell reads three letters at a time, like a sentence with short words. Change one letter, and maybe nothing happens: silent. Or one word changes: missense. This is sickle cell disease: one wrong amino acid. Or a stop comes too early: nonsense. The protein is too short."),
("types","b","But what if one letter is lost? Then every word behind it is wrong. This is a frameshift, and the protein is ruined. If three letters are lost, only one word is missing. That's why a big hole can be milder than a small one."),
("ck1","a","Quick check. A gene loses two letters. What type of mutation is it?"),
("ck1","b","A frameshift. Two isn't a multiple of three, so everything behind it is read wrongly."),
("base","a","Now, team one: base excision. The damage is small. Water takes a piece from cytosine, and it becomes uracil. Uracil doesn't belong in DNA. So a glycosylase cuts out the base. A second enzyme opens the backbone. Polymerase puts in the right letter, and ligase closes. The partner strand is the pattern. That's the trick of all these teams: one strand is broken, but the other one still knows the answer."),
("nuc","a","Team two: nucleotide excision. Now the damage is big. Sunlight joins two neighbors, two thymines. We call this a dimer. The strand bends, and it can't be copied well. So the team cuts on both sides, and takes out a whole piece: about thirty letters. Then the gap is filled, and closed."),
("girl","a","In our girl, this team is missing. The disease is xeroderma pigmentosum. Every ray of sun leaves a mark that stays. So the mutations pile up, and cancer comes in childhood. She needs clothes, special windows, and a face shield. And she plays outside after sunset, under the moon."),
("ck2","a","Quick check. Sunlight has joined two thymines. Which team cuts them out?"),
("ck2","b","Nucleotide excision repair. Without it, you get xeroderma pigmentosum."),
("mis","a","Team three: mismatch repair. She reads every fresh copy, and looks for wrong pairs. When this team is lost, short repeats become longer or shorter. This is called microsatellite instability. In a family, we call it Lynch syndrome: colon cancer before fifty, and cancer of the uterus."),
("dbl","a","Team four has the hardest job. X-rays can break both strands. Now the backup is gone, too! First, an alarm rings: ATM. The cell stops. Then there are two ways. In recombination, the cell copies the text from the sister strand. It's exact, and it needs BRCA one and two. The other way is quick: just join the ends. But some letters can be lost."),
("dbl","b","Without good BRCA, breast and ovarian cancers come early. But the tumor has a weak point. It lives with one team less. Now block another repair enzyme, PARP. Healthy cells survive. The tumor cells don't! That's how olaparib works."),
("ck3","a","Quick check. A tumor has lost BRCA two. Which damage can't it repair well?"),
("ck3","b","Breaks of both strands. It has lost the exact way."),
("rep","a","One more kind of mistake: words that grow. In some genes, three letters are repeated: C A G, C A G, C A G. The copy can slip, and add more. In Huntington disease, there are forty or more. And from parent to child, the row can grow. So the disease starts earlier in the next generation. This is called anticipation."),
("case1","a","Now, three patients. Case one. A man of 41 has cancer in the right side of his colon. His mother had cancer of the uterus. The repeats in his tumor have different lengths. Which team is missing?"),
("case1","b","Mismatch repair. This is Lynch syndrome. His family needs tests, and early colonoscopy."),
("case2","a","Case two. A girl of five walks like on a ship. She has fine red vessels in her eyes, and one infection after another. A doctor wants a CT scan. Why do you say: wait?"),
("case2","b","She may have ataxia telangiectasia. ATM is missing, so radiation is dangerous for her. Use ultrasound or MRI, if you can."),
("case3","a","Case three. A man of 36 makes quick movements that he can't control. His father had the same, but it started at 55. Which mutation do you expect?"),
("case3","b","A long row of C A G. This is Huntington disease, and it came earlier than in his father."),
("end","a","So remember Fixa. One small base: base excision. A bulge from the sun: nucleotide excision. A copying mistake: mismatch repair, and Lynch. Both strands broken: ATM and BRCA. And repeats can grow from parent to child."),
("end","b","This is MedPath Academy. Next: RNA. How does a gene send its message?"),
]
SAY=[("DNA","deenay"),("RNA","arrenay"),("ATM","aytee-em"),("BRCA","brackah"),("PARP","parp"),("MRI","emmar-eye"),("CT scan","see-tee scan"),("C A G","seeyay-jee")]
IPA={"deenay":"dˌiːˌɛnˈeɪ","arrenay":"ˌɑːɹˌɛnˈeɪ","aytee-em":"ˌeɪtˌiːˈɛm","brackah":"bɹˈækə","parp":"pˈɑːɹp","emmar-eye":"ˌɛmˌɑːɹˈaɪ","see-tee":"sˌiːtˈiː","seeyay-jee":"sˌiː ˌeɪ dʒˈiː","fixa":"fˈɪksə","missense":"mˈɪssɛns","nonsense":"nˈɑːnsɛns","frameshift":"fɹˈeɪmʃɪft","excision":"ɛksˈɪʒən","cytosine":"sˈaɪɾəsˌiːn","uracil":"jˈʊɹəsˌɪl","glycosylase":"ɡlaɪkˈoʊsɪlˌeɪs","polymerase":"pˈɑːlɪməɹˌeɪs","ligase":"lˈaɪɡeɪs","nucleotide":"nˈuːkliətˌaɪd","thymines":"θˈaɪmiːnz","dimer":"dˈaɪmɚ","xeroderma":"zˌɪɹoʊdˈɜːmə","pigmentosum":"pˌɪɡmɛntˈoʊsəm","mismatch":"mˈɪsmætʃ","microsatellite":"mˌaɪkɹoʊsˈæɾəlˌaɪt","lynch":"lˈɪntʃ","olaparib":"oʊlˈæpəɹˌɪb","huntington":"hˈʌntɪŋtən","ataxia":"ətˈæksiə","telangiectasia":"tˌɛlˌændʒiɛktˈeɪʒə","colonoscopy":"kˌoʊlənˈɑːskəpi","uterus":"jˈuːɾɚɹəs"}
MED=1
KEY=5
BPM=104
POPS=[("base","a",.3),("base","a",.42),("base","a",.5),("nuc","a",.55),("dbl","a",.3)]
HITS=[("hook","a",.75),("types","b",.2),("nuc","a",.25),("dbl","a",.14),("dbl","b",.72),("girl","a",.1)]
