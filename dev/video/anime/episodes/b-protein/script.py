# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A mother kisses her baby, and she tastes salt. The baby coughs a lot. He's always hungry, but he doesn't grow. A test finds the reason. In one protein with more than fourteen hundred amino acids, a single one is missing. Just one! How can that make a child so sick?"),
("hook","b","This is Perla. She's a protein. Right now, she's only a chain of beads. But soon, she must fold into exactly the right shape. Because for a protein, shape is everything."),
("bead","a","Look at one bead: an amino acid. In the middle, there's a carbon. It holds an amino group, an acid group, a hydrogen, and a side chain, called R. The first three are always the same. Only the side chain is different. There are twenty kinds, and each one has its own character."),
("group","a","Put them into four groups. The oily ones, like leucine and valine, hide from water. The polar ones, like serine, love water. The acidic ones, aspartate and glutamate, are negative. And the basic ones, lysine and arginine, are positive. Histidine is basic too, but it can take or give a proton near the pH of the body. So it's a good buffer."),
("star","a","A few have special talents. Glycine is the smallest. It fits into the tightest corner. Proline has a stiff ring, and it breaks a helix. Two cysteines can hold hands. That's a disulfide bond, strong like a clip. And methionine is the first bead of every new protein."),
("ess","a","Your body can't make nine of them. They are essential, and must come from food: histidine, isoleucine, leucine, lysine, methionine, phenylalanine, threonine, tryptophan, and valine. If only one of them runs out, the building stops."),
("ck1","a","Quick check. Which amino acid makes a kink, and breaks an alpha helix?"),
("ck1","b","Proline. Its side chain is a stiff ring, tied back to the backbone."),
("lev","a","Now, Perla folds. There are four levels. Primary structure is the order of the beads, joined by peptide bonds. The gene writes this order. Secondary structure comes next. The backbone makes hydrogen bonds with itself. It becomes a spiral, the alpha helix, or a flat sheet, the beta sheet."),
("lev","b","Tertiary structure: the whole chain becomes one body. The oily side chains go inside, away from water. That's the main force. Hydrogen bonds, charges, and disulfide clips hold it together. And quaternary structure: several chains work as a team, like the four chains of hemoglobin."),
("info","a","Who tells the chain how to fold? The order of the beads does. It already contains the final shape. But the cell is very crowded, and an unfinished protein is sticky. So helpers come: the chaperones. Many of them are heat shock proteins. They hold the chain, hide its sticky parts, and give it time."),
("egg","a","Heat, acid, or strong chemicals can unfold her. This is denaturation. Think of an egg in a hot pan. The peptide bonds stay, but the shape is gone. And without shape, there's no work."),
("ck2","a","Quick check. You cook an egg. Which level of protein structure is still there?"),
("ck2","b","The primary structure. Cooking doesn't cut the peptide bonds."),
("qc","a","In the ER, new proteins are checked. Good shape? Go on to the Golgi. Bad shape? Try again. Still bad? Then it gets a tag, called ubiquitin, and goes into the shredder: the proteasome. The drug bortezomib blocks this shredder. Myeloma cells make so many antibodies that they choke on their own garbage."),
("cf","a","Now you can understand the baby. The missing bead is phenylalanine, number five hundred and eight. The protein is a chloride channel, called CFTR. Without this bead, it folds badly. The ER sees it, and destroys it. So almost no channel reaches the cell surface. Salt stays in the sweat, and the mucus in the lungs gets thick."),
("cf","b","And here's the beautiful part. This channel could still do some work, if it only reached the surface. So new drugs, called correctors, help it to fold. And a potentiator keeps the gate open longer. We don't change the gene. We rescue the shape!"),
("mis","a","But what if bad proteins aren't removed? They stick together. In amyloid, they stack as beta sheets, into long, hard fibers. In Alzheimer disease, it's amyloid beta, and tau. In Parkinson disease, it's alpha-synuclein. And a prion does something terrible. A badly folded protein touches a normal one, and changes its shape too. One after another, like dominoes."),
("ck3","a","Quick check. Which small tag sends a protein to the shredder?"),
("ck3","b","Ubiquitin. The proteasome reads the tag, and cuts the protein into pieces."),
("ptm","a","After folding, many proteins get extras. A phosphate works like a switch. Sugars work like an address. Vitamin C helps to put OH groups on collagen, and makes it strong. And vitamin K helps to put an extra acid group on clotting factors, so that they can hold calcium."),
("case1","a","Now, three patients. Case one. A man of thirty-eight has emphysema, and he never smoked much. His liver is damaged, too. Under the microscope, the liver cells are full of pink globules. Which protein is stuck there?"),
("case1","b","Alpha-1 antitrypsin. It folds badly, and stays in the liver. So nothing protects the lungs from elastase."),
("case2","a","Case two. A woman of sixty loses her memory within a few weeks. Her arms jerk. Her brain has many tiny holes, like a sponge. There are no bacteria, and no virus. What is the cause?"),
("case2","b","A prion. A badly folded protein forces the normal ones into the same shape."),
("case3","a","Case three. A girl has attacks of strong pain, and anemia. In her hemoglobin, one glutamate is replaced by valine. Why do her red cells become stiff, when there's little oxygen?"),
("case3","b","Valine is oily. It makes a sticky patch, and the hemoglobins join into long fibers. This is sickle cell disease."),
("end","a","So remember Perla. The side chain gives each bead its character. The order decides the shape. Oily parts go inside. Chaperones help, and the proteasome cleans up. Bad shape means lost work, or sticky fibers. And today, some drugs can rescue a shape."),
("end","b","This is MedPath Academy. Next: hemoglobin, the protein that breathes with you."),
]
SAY=[("CFTR","C F T R"),(" pH "," phx "),("called R.","called arx."),("OH groups","ohx groups"),("ER,","ee arx,"),("The ER","The ee arx"),("Alpha-1","Alpha one")]
IPA={"perla":"pˈɜːlə","phx":"pˌiːˈeɪtʃ","ohx":"ˌoʊˈeɪtʃ","arx":"ˈɑːɹ","leucine":"lˈuːsiːn","valine":"vˈeɪliːn","serine":"sˈɛɹiːn","aspartate":"əspˈɑːɹteɪt","glutamate":"ɡlˈuːtəmˌeɪt","lysine":"lˈaɪsiːn","arginine":"ˈɑːɹdʒənˌiːn","histidine":"hˈɪstədˌiːn","glycine":"ɡlˈaɪsiːn","proline":"pɹˈoʊliːn","cysteines":"sˈɪstiːnz","methionine":"məθˈaɪənˌiːn","isoleucine":"ˌaɪsoʊlˈuːsiːn","phenylalanine":"fˌɛnəlˈælənˌiːn","threonine":"θɹˈiːənˌiːn","tryptophan":"tɹˈɪptəfˌæn","disulfide":"daɪsˈʌlfaɪd","quaternary":"kwˈɑːtɚnˌɛɹi","tertiary":"tˈɜːʃiˌɛɹi","chaperones":"ʃˈæpɚɹˌoʊnz","ubiquitin":"juːbˈɪkwᵻtɪn","proteasome":"pɹˈoʊtiəsˌoʊm","bortezomib":"bɔːɹtˈɛzəmɪb","myeloma":"mˌaɪəlˈoʊmə","golgi":"ɡˈoʊldʒi","chloride":"klˈɔːɹaɪd","amyloid":"ˈæməlˌɔɪd","tau":"tˈaʊ","alpha-synuclein":"ˈælfə sɪnˈuːkliɪn","prion":"pɹˈiːɑːn","antitrypsin":"ˌæntitɹˈɪpsɪn","elastase":"ɪlˈæsteɪs","emphysema":"ˌɛmfɪzˈiːmə","globules":"ɡlˈɑːbjuːlz","potentiator":"pətˈɛnʃiˌeɪɾɚ","peptide":"pˈɛptaɪd","denaturation":"diːnˌeɪtʃɚɹˈeɪʃən"}
MED=1
KEY=0
BPM=100
POPS=[("bead","a",.25),("bead","a",.32),("bead","a",.38),("bead","a",.45),("group","a",.1),("group","a",.27),("group","a",.4),("group","a",.58),("ptm","a",.2),("ptm","a",.35),("ptm","a",.5),("ptm","a",.72)]
HITS=[("hook","a",.78),("cf","a",.45),("mis","a",.97),("cf","b",.95),("qc","a",.55),("lev","b",.3)]
