# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A baby is born ten weeks too early. He takes a breath, and his lungs open. He breathes out, and they stick together again. Every breath is as hard as the first one. His chest pulls in, and his lips turn blue. What's missing? A film of fat, so thin that nobody can see it."),
("hook","b","This is Flip. He's a phospholipid. He has a head that loves water, and two tails that hate it. He looks simple. But his family builds the wall of every cell, sends signals, and opens the lungs."),
("tail","a","Start with one tail. It's a fatty acid: a long chain of carbons, with an acid at one end. If the chain is full of hydrogen, it's saturated. It's straight, and many chains pack tightly. So butter is solid. A cis double bond makes a bend. Now the chains can't pack so well. So olive oil is liquid. Trans fats are unsaturated, but straight. And they are bad for your arteries."),
("omega","a","Count from the far end, the omega end. Is the first double bond at carbon three? Then it's omega-3. At carbon six? Omega-6. Our enzymes can't put double bonds there. So linoleic acid and alpha-linolenic acid must come from food. They are essential."),
("glyc","a","Now, hang the tails on something. Three tails on glycerol: that's a triglyceride, your fuel store. It's pure oil. But take only two tails, and put a phosphate with a head group in the third place. Now one side loves water, and the other side hates it. We call this amphipathic. And that's Flip."),
("wall","a","Throw a crowd of them into water. What happens? The tails hide, and the heads look at the water. Without any plan, they make a double layer. It closes into a bubble. And that's how a cell gets its wall: the cell membrane."),
("wall","b","This wall isn't hard. It's a crowd of dancers. They turn, and they slide sideways, all the time. But jumping to the other side is very difficult, because the head would have to go through the oil. Special enzymes, like flippases, do that job."),
("ps","a","Does it matter who stands on which side? Very much. Phosphatidylserine normally stands inside. When a cell is dying, it turns to the outside. Macrophages read it like a sign: eat me! Platelets use the same trick. There, it's the place where clotting factors work."),
("chol","a","Between the dancers stands cholesterol, stiff and flat. When it's warm, it holds them, so the wall isn't too loose. When it's cold, it keeps them apart, so the wall doesn't freeze. It's a buffer for fluidity. In severe liver disease, red cells take up too much of it. They grow spikes. These are spur cells."),
("ck1","a","Quick check. A membrane should stay fluid in the cold. Which tails does it need?"),
("ck1","b","Bent tails, with cis double bonds. They can't pack tightly."),
("sph","a","There's a second family. They don't stand on glycerol, but on sphingosine. Add a fatty acid: ceramide. Add phosphocholine: sphingomyelin, for the cover of your nerves. Add sugars: cerebrosides and gangliosides. Later, the lysosome must take them apart. If one enzyme is missing, they pile up. That's Tay-Sachs, Gaucher, or Niemann-Pick disease."),
("door","a","Now, who gets through the wall? Small things without charge just slip through: oxygen, carbon dioxide, steroid hormones. But ions and glucose need a protein. There are two kinds. A channel is a tunnel: very fast, and always downhill. A carrier takes hold, changes its shape, and lets go. That's slower. And when all carriers are busy, it can't go any faster."),
("pump","a","And uphill? That costs ATP. The sodium-potassium pump throws three sodium out, and takes two potassium in. Again and again. Now other carriers can use this sodium hill, like a water mill. In your gut, glucose rides in together with sodium. That's secondary active transport."),
("pump","b","The drug digoxin blocks this pump in the heart. Sodium rises in the cell. So less calcium can leave, and the heart beats stronger."),
("ck2","a","Quick check. How does oxygen get into a cell?"),
("ck2","b","It just diffuses through the lipids. No door, and no ATP."),
("lung","a","Back to the baby. Every air sac is covered with a thin layer of water. And waters hold on to each other. So the wet bubble wants to shrink. And the smaller it gets, the stronger it pulls. This force is surface tension. At the end of a breath, the air sacs collapse."),
("lung","b","And here comes Flip's family. Type two cells in the lung make surfactant. Its main part is DPPC, a phospholipid with two straight tails. They stand on the water, close together, and break the grip of the waters. Now the air sacs stay open. But this baby came too early. There's enough surfactant only from about week thirty-five."),
("help","a","How can we help? Before the birth, we give the mother a steroid. It wakes up the type two cells. The amniotic fluid can show if the lungs are ready: lecithin to sphingomyelin, two or more. And after the birth, we give surfactant through a tube, and a gentle pressure that holds the lungs open."),
("ck3","a","Quick check. What is the most important lipid of surfactant?"),
("ck3","b","DPPC, a phosphatidylcholine with two straight, saturated tails."),
("case1","a","Now, three patients. Case one. A farmer was bitten by a snake. His urine is dark, and his red cells are bursting. The venom contains a phospholipase. What does it cut?"),
("case1","b","The phospholipids of the red cell membrane. Without its wall, the cell breaks."),
("case2","a","Case two. A woman takes digoxin for her heart. Now she vomits, and she sees everything in yellow. Her potassium is high. Which machine is blocked too much?"),
("case2","b","The sodium-potassium pump. Potassium can't go in, so it stays in the blood."),
("case3","a","Case three. A big baby is born at thirty-six weeks. His mother has diabetes. He breathes very hard, and the X-ray looks like ground glass. Why is there too little surfactant?"),
("case3","b","High insulin in the baby slows down the surfactant. So his lungs are late."),
("end","a","So remember Flip. Bent tails make oil, straight tails make butter. Heads out, tails in: that's a membrane. Phosphatidylserine outside means: eat me. Cholesterol buffers fluidity. The sodium pump builds the hill for other carriers. And surfactant lowers surface tension, so the lungs stay open."),
("end","b","This is MedPath Academy. Next: amino acids, and a kiss that tastes of salt."),
]
SAY=[("DPPC","D P P C"),("ATP","A T P"),("omega-3","omega three"),("Omega-6","Omega six"),("X-ray","X ray"),("Phosphatidylserine","fosfaserine")]
IPA={"fosfaserine":"fˌɑːsfətˌaɪdɪlsˈɛɹiːn","phosphatidylcholine":"fˌɑːsfətˌaɪdɪlkˈoʊliːn","phospholipid":"fˌɑːsfoʊlˈɪpɪd","phospholipids":"fˌɑːsfoʊlˈɪpɪdz","phospholipase":"fˌɑːsfoʊlˈaɪpeɪs","linoleic":"lˌɪnəlˈeɪɪk","alpha-linolenic":"ˈælfə lˌɪnəlˈɛnɪk","amphipathic":"ˌæmfɪpˈæθɪk","flippases":"flˈɪpeɪsᵻz","sphingosine":"sfˈɪŋɡəsˌiːn","ceramide":"sˈɛɹəmˌaɪd","phosphocholine":"fˌɑːsfoʊkˈoʊliːn","sphingomyelin":"sfˌɪŋɡoʊmˈaɪəlɪn","cerebrosides":"səɹˈiːbɹəsˌaɪdz","gangliosides":"ɡˈæŋɡliəsˌaɪdz","tay-sachs":"tˈeɪ sˈæks","gaucher":"ɡoʊʃˈeɪ","niemann-pick":"nˈiːmən pˈɪk","lysosome":"lˈaɪsəsˌoʊm","digoxin":"dɪdʒˈɑːksɪn","surfactant":"sɚfˈæktənt","lecithin":"lˈɛsᵻθɪn","amniotic":"ˌæmniˈɑːɾɪk","triglyceride":"tɹaɪɡlˈɪsəɹˌaɪd","glycerol":"ɡlˈɪsəɹˌɔːl","omega":"oʊmˈeɪɡə","cis":"sˈɪs","cholesterol":"kəlˈɛstɚɹˌɔːl"}
MED=1
KEY=-4
BPM=88
POPS=[("glyc","a",.12),("glyc","a",.2),("sph","a",.3),("sph","a",.4),("sph","a",.6),("door","a",.2),("omega","a",.35),("omega","a",.5)]
HITS=[("wall","a",.6),("ps","a",.55),("lung","a",.95),("lung","b",.5),("hook","a",.3),("chol","a",.88)]
