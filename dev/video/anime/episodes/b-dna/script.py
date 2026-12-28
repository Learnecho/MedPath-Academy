# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","This man is only 27, but his hair is gray. His nails split and break. On his tongue, there's a white patch. And now his blood is running out: red cells, white cells, platelets, all too low. His bone marrow can't make new cells any more. Why does a young man grow old so fast? The answer is at the very ends of his DNA."),
("hook","b","This is Copa. She's a DNA polymerase: the copy hand. Before a cell divides, she and her team must copy six billion letters, in about eight hours. One wrong letter can be enough for a disease. So she's fast, she's careful, and she has two strange rules."),
("semi","a","First, the idea. DNA is two strands, and each strand knows its partner. A calls for T. G calls for C. So open the zip, and build a new partner for each old strand. You get two DNA molecules, and each one is half old, half new. This is called semi-conservative."),
("open","a","The copy starts at an origin. A bacterium has one. Human cells have tens of thousands, so the work gets done in time. Helicase opens the zip. Small proteins hold the single strands, so they can't close again. In front, the DNA gets too tight, and topoisomerase lets it turn."),
("rules","a","Now Copa's rules. Rule one: she can't start alone. She needs a short piece that's already there. Primase makes it, from RNA: the primer. Rule two: she adds a new letter only at the three prime end, at the free OH group. So the new strand always grows from five prime to three prime. Never the other way!"),
("ck1","a","Quick check. What does DNA polymerase need, before it can add the first letter?"),
("ck1","b","A primer, with a free OH group at its three prime end."),
("fork","a","But the two old strands run in opposite directions. So there's a problem! On one side, Copa simply follows the fork, without a stop. This is the leading strand. On the other side, her sister must work away from the fork. She writes a short piece, jumps back, and writes the next one. This is the lagging strand, and the pieces are called Okazaki fragments."),
("glue","a","Now it looks messy: pieces of RNA between pieces of DNA. So the primers are cut out. The gaps are filled with DNA. And ligase closes the last little break. She's the glue. Without ligase, the new strand falls into pieces."),
("proof","a","Now, the mistakes. About once in a hundred thousand letters, Copa takes the wrong one. She feels it, because the pair doesn't fit. She goes one step back, from three prime to five prime, cuts the letter out, and writes the right one. This is proofreading. Then mismatch repair checks everything again. At the end, there's only about one mistake in a billion letters."),
("ck2","a","Quick check. In which direction does Copa write, and in which direction does she erase?"),
("ck2","b","She writes from five prime to three prime. She erases backwards: from three prime to five prime."),
("ends","a","But what about the very end? When the last primer is cut out, there's nothing before it. Copa can't fill this gap! So with each division, the chromosome loses a little piece. That's why the ends have no genes, only repeats: the telomeres. And telomerase makes them longer again. It carries its own little RNA as a pattern, and writes DNA from it. So it's a reverse transcriptase."),
("pat","a","In our patient, telomerase is weak. His stem cells have run out of telomeres. So the tissues that divide the most fail first: bone marrow, skin, nails, and mouth. Later, his lungs and his liver can scar. The disease is called dyskeratosis congenita."),
("drug","a","If you want to stop a cell or a virus, stop the copy! Acyclovir and zidovudine look like letters, but the next letter can't be added. The chain ends. Cytarabine stops the polymerase in leukemia. Ciprofloxacin blocks topoisomerase in bacteria. And hydroxyurea takes away the letters, because it blocks the enzyme that makes them."),
("fix","a","And when DNA breaks later? Then repair teams come. One changes a single base. One cuts out a big bulge, after sunlight. One checks fresh copies. And two teams join broken strands. When a team is missing, cancer comes early. This is our next lesson."),
("ck3","a","Quick check. Which enzyme joins the Okazaki fragments?"),
("ck3","b","Ligase. She closes the last break in the backbone."),
("case1","a","Now, three patients. Case one. A man has a fever, he's confused, and he has a seizure. It's a herpes infection of the brain. He gets acyclovir. How does it stop the virus?"),
("case1","b","It has no three prime OH group. So the viral DNA chain ends. And only the infected cells switch it on, with an enzyme of the virus."),
("case2","a","Case two. A woman has a kidney infection. She gets ciprofloxacin. Two days later, she has no fever. Which enzyme of the bacteria is blocked?"),
("case2","b","Topoisomerase two, also called gyrase. The DNA in front of the fork can't relax, and it breaks."),
("case3","a","Case three. A woman with sickle cell disease takes hydroxyurea. It raises her fetal hemoglobin, but her white cells fall. What's missing in her bone marrow?"),
("case3","b","DNA letters. Hydroxyurea blocks ribonucleotide reductase. So always check the blood count."),
("end","a","So remember Copa. Helicase opens. Primase starts. Copa writes, from five prime to three prime. Ligase joins. Proofreading goes back, and erases. And telomerase guards the ends."),
("end","b","This is MedPath Academy. Next: mutations. What happens when a letter stays wrong?"),
]
SAY=[("DNA","deenay"),("RNA","arrenay"),("A calls for T","ayx calls for tee"),("G calls for C","jee calls for see"),("OH","oh-aitch"),("Topoisomerase two","topoisomerase two"),("six billion","six-billion")]
IPA={"deenay":"dˌiːˌɛnˈeɪ","arrenay":"ˌɑːɹˌɛnˈeɪ","ayx":"ˈeɪ","oh-aitch":"ˌoʊˈeɪtʃ","copa":"kˈoʊpə","polymerase":"pˈɑːlɪməɹˌeɪs","helicase":"hˈɛlɪkˌeɪs","topoisomerase":"tˌoʊpoʊaɪsˈɑːməɹˌeɪs","primase":"pɹˈaɪmeɪs","primer":"pɹˈaɪmɚ","primers":"pɹˈaɪmɚz","okazaki":"ˌoʊkəzˈɑːki","ligase":"lˈaɪɡeɪs","telomeres":"tˈɛləmˌɪɹz","telomerase":"təlˈɑːməɹˌeɪs","transcriptase":"tɹænskɹˈɪpteɪs","dyskeratosis":"dˌɪskɛɹətˈoʊsɪs","congenita":"kəndʒˈɛnɪɾə","acyclovir":"eɪsˈaɪkloʊvˌɪɹ","zidovudine":"zaɪdˈoʊvjədˌiːn","cytarabine":"saɪtˈæɹəbˌiːn","leukemia":"luːkˈiːmiə","ciprofloxacin":"sˌɪpɹoʊflˈɑːksəsɪn","hydroxyurea":"haɪdɹˌɑːksijʊɹˈiːə","gyrase":"dʒˈaɪɹeɪs","ribonucleotide":"ɹˌaɪboʊnˈuːkliətˌaɪd","reductase":"ɹɪdˈʌkteɪs","herpes":"hˈɜːpiːz","hemoglobin":"hˈiːməɡlˌoʊbɪn","conservative":"kənsˈɜːvəɾɪv","lagging":"lˈæɡɪŋ","mismatch":"mˈɪsmætʃ"}
MED=1
KEY=-2
BPM=116
POPS=[("rules","a",.12),("rules","a",.45),("ck1","b",.1),("glue","a",.35),("glue","a",.5),("glue","a",.65)]
HITS=[("hook","a",.55),("rules","a",.93),("fork","a",.12),("ends","a",.2),("proof","a",.2),("pat","a",.3)]
