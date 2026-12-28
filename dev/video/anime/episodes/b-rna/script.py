# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A family collects mushrooms in the forest. The dinner is delicious. Ten hours later, they vomit, again and again. The next day, they feel better, and everyone is happy. But on day three, their eyes turn yellow. The liver is dying! The poison didn't burn it. It stopped just one small machine. Which one?"),
("hook","b","This is Milo. He's a messenger RNA. He carries a message from a gene to the workshop, where proteins are made. No message, no protein. And without new proteins, a liver cell can't live. So let's see how Milo is born, and where the poison hits."),
("why","a","DNA is the only full book of plans, so it never leaves the nucleus. But the workshops are outside. So the cell copies one page, and sends the copy. RNA is a cheap copy: a single strand, with uracil in place of thymine. It's used for some hours, and then thrown away."),
("pol","a","The copy machine is RNA polymerase. Human cells have three. Number one makes ribosomal RNA. Number two makes messenger RNA, so it makes Milo. Number three makes transfer RNA. Bacteria have only one, for everything. Remember this difference!"),
("start","a","How does the machine find the right page? In front of the gene, there's a bookmark: the promoter. Often, it has a TATA box, about 25 letters before the start. Helpers sit down here, the transcription factors, and they call polymerase two. An enhancer can be far away. The DNA makes a loop, and it shouts: faster!"),
("copy","a","Now it opens the DNA, and reads one strand, the template. A gives U. T gives A. G gives C. The RNA grows from five prime to three prime. And it needs no primer: it can start alone. When the text ends, the raw copy comes off."),
("ck1","a","Quick check. The template says: T, A, C. Which letters does Milo get?"),
("ck1","b","A, U, G. And this is the famous start signal for the ribosome."),
("cap","a","But Milo isn't ready. Outside, enzymes would eat him from both ends. So he gets a cap at the five prime end: a methyl guanosine. It protects him, and it's his ticket for the ribosome. At the other end, a signal says: tail here! And an enzyme adds about two hundred A's, without any template."),
("splice","a","And now, the big cut. Between the useful parts, there are long pieces without a message. The useful parts are exons. The others are introns. The spliceosome finds them, because an intron begins with GU, and ends with AG. It pulls the intron into a loop, cuts it out, and joins the exons. Introns stay in the nucleus. Exons exit!"),
("alt","a","And here's a clever trick. The cell can keep different exons. So one gene gives different proteins. In the thyroid, this gene makes calcitonin. In nerves, the same gene makes another protein. It's like one recording, but two different films."),
("ck2","a","Quick check. Milo is still in the nucleus. What three things does he need, before he may leave?"),
("ck2","b","A cap, a tail, and the big cut. Then the door opens."),
("poison","a","Now, back to the family. The mushroom is called death cap. Its poison, amanitin, holds RNA polymerase two. No new messages. The liver takes the poison up from the gut, and it makes more proteins than any other organ. So it dies first. Watch the clock! Vomiting after more than six hours is a warning. And the good second day is a trap."),
("poison","b","There's also a friendly blocker. Rifampin stops RNA polymerase, but only in bacteria. So it kills tuberculosis, and not you. Don't be afraid if the urine turns orange. That's just the color of the drug."),
("sma","a","Sometimes the cut goes wrong. If one letter of GU or AG changes, a piece of intron can stay in the message. This happens in some forms of beta thalassemia. And in spinal muscular atrophy, a gene is lost. Its twin has the same text, but exon seven is skipped. So motor neurons die, and babies become weak. The drug nusinersen covers the wrong signal, and exon seven stays in!"),
("sle","a","And one more clue. In lupus, the immune system can attack the spliceosome itself. This antibody is called anti-Smith. It isn't found in every patient. But when you find it, lupus is very likely."),
("ck3","a","Quick check. Where does an intron begin, and where does it end?"),
("ck3","b","It begins with GU, and it ends with AG."),
("case1","a","Now, three patients. Case one. A man has eaten wild mushrooms. He vomits after twelve hours. On day two, he feels well, and wants to go home. What do you do?"),
("case1","b","Keep him in the hospital. Think of the death cap, watch the liver, and call a transplant center early."),
("case2","a","Case two. A baby of four months is floppy, and his tongue twitches. But his eyes are bright, and he smiles. He gets nusinersen. What does it change?"),
("case2","b","The splicing. Exon seven stays in the message, and more good protein is made for his motor neurons."),
("case3","a","Case three. A woman of 24 has painful joints, a rash on her cheeks, and protein in her urine. The laboratory finds anti-Smith. What does this antibody attack?"),
("case3","b","The spliceosome. And it's very typical of lupus."),
("end","a","So remember Milo. Polymerase two writes him. The cap protects the front. The tail protects the end. The big cut takes out the introns, from GU to AG. The death cap stops our polymerase. Rifampin stops only the one of bacteria."),
("end","b","This is MedPath Academy. Next: from gene to protein. Who decides which gene is switched on?"),
]
SAY=[("DNA","deenay"),("messenger RNA","messenger arrenay"),("RNA","arrenay"),("TATA","tahtah"),("GU","geeyou"),("AG","ayegee"),("A gives U. T gives A. G gives C.","ayx gives you. tee gives ayx. jee gives see."),("T, A, C","tee, ayx, see"),("A, U, G","ayx, you, jee"),("two hundred A's","two hundred ayz")]
IPA={"deenay":"dˌiːˌɛnˈeɪ","arrenay":"ˌɑːɹˌɛnˈeɪ","ayx":"ˈeɪ","ayz":"ˈeɪz","tahtah":"tˈɑːtə","geeyou":"dʒˌiːjˈuː","ayegee":"ˌeɪdʒˈiː","milo":"mˈaɪloʊ","polymerase":"pˈɑːlɪməɹˌeɪs","ribosomal":"ɹˌaɪbəsˈoʊməl","ribosome":"ɹˈaɪbəsˌoʊm","uracil":"jˈʊɹəsˌɪl","thymine":"θˈaɪmiːn","guanosine":"ɡwˈɑːnəsˌiːn","methyl":"mˈɛθəl","exon":"ˈɛksɑːn","exons":"ˈɛksɑːnz","intron":"ˈɪntɹɑːn","introns":"ˈɪntɹɑːnz","spliceosome":"splˈaɪsioʊsˌoʊm","calcitonin":"kˌælsɪtˈoʊnɪn","amanitin":"ˌæmənˈaɪtɪn","rifampin":"ɹɪfˈæmpɪn","thalassemia":"θˌæləsˈiːmiə","nusinersen":"nˌuːsɪnˈɜːsən","atrophy":"ˈætɹəfi","lupus":"lˈuːpəs","primer":"pɹˈaɪmɚ","enhancer":"ɛnhˈænsɚ"}
MED=1
KEY=0
BPM=112
POPS=[("pol","a",.35),("pol","a",.5),("pol","a",.72),("cap","a",.28),("cap","a",.72),("ck2","b",.05),("ck2","b",.25)]
HITS=[("hook","a",.68),("splice","a",.05),("splice","a",.75),("poison","a",.28),("sma","a",.93)]
