# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A deep cut. The skin is open, and blood is running out. The body has to close this hole, and it has to hurry."),
("hook","b","But even years later, the scar will be weaker than the skin around it. And in the heart, a scar will never beat."),
("hook","c","So who builds it? And why can't the body just make everything new?"),
("two","a","There are two ways to close a gap. Regeneration: the same cells grow back, and their job comes back too. Or a scar: strong fibers fill the hole. But fibers can't do the old job."),
("two","b","What decides? Two questions. Can the cells divide? And is their frame still there? The frame is the basement membrane, and the support below it. Cells need it, like a plant needs a fence. No frame, no order. So a scar fills in."),
("cells","a","Labile cells divide all the time: the skin surface, the gut lining, the bone marrow. Stable cells rest, but they can wake up: liver cells, and kidney tubule cells. That's why a liver can grow again after a surgeon removes a part of it."),
("cells","b","And permanent cells have stopped dividing: neurons, and heart muscle, like Milo here. If he dies in a heart attack, nobody can take his place. Only a scar."),
("ck1","a","Quick check. After a heart attack, the dead muscle becomes a scar. Why doesn't new muscle grow?"),
("ck1","b","Heart muscle cells are permanent. They have left the cell cycle."),
("plan","a","Now, meet Fia. She's a fibroblast, and this is her building site. Her plan has three stages, and they overlap. One: clean up. Two: build. Three: make it stronger."),
("one","a","Stage one: inflammation. Platelets and fibrin make a clot. It plugs the hole, and it's the first ladder for the workers. Platelets also call the crew, with a signal called PDGF."),
("one","b","Neutrophils come on day one, and kill the germs. Macrophages take over on day two to three. They finish the cleanup, and then they give the order: start building!"),
("gran","a","Stage two: proliferation. The wound fills with soft, pink, bumpy tissue. This is granulation tissue. Look inside: new capillaries, fibroblasts, and a loose matrix."),
("gran","b","It bleeds easily, because the new vessels are thin. And don't mix it up with a granuloma. A granuloma is a ball of macrophages. The names sound alike, but they are completely different things."),
("vegf","a","How do new vessels know where to grow? Tissue without enough oxygen calls for help, with VEGF. A cell at the tip of an old vessel follows the signal, and the cells behind her build the tube. FGF helps too. No blood, no building."),
("col","a","Now Fia lays down collagen. First comes type three. It's thin and weak, but it's fast. Later, it's replaced by type one, thick and strong. Remember: three first, one last."),
("col","b","TGF beta is her boss. It says: more collagen! Some fibroblasts even grow muscle fibers. These are myofibroblasts, and they pull the edges together. On top, EGF tells the surface cells to divide, and to slide across."),
("ck2","a","Quick check. A healing wound is pink and bumpy, and it bleeds when you touch it. What is this tissue called?"),
("ck2","b","Granulation tissue. New capillaries, fibroblasts, and loose matrix. That's a good sign."),
("gap","a","How long does it take? Look at the gap. A clean cut with stitches: the edges touch. That's primary intention. It's fast, with a thin scar. A big open wound has to fill from the bottom. That's secondary intention: more granulation tissue, more pulling, and a bigger scar."),
("str","a","Stage three: remodeling. It takes months. So how strong is the scar? After one week, only about ten percent. After three months, about seventy to eighty percent. And there it stops. It never gets back to one hundred."),
("vitc","a","Why does the body need vitamin C for this? Collagen is a rope made of three chains. Vitamin C helps to add small hooks, called hydroxyl groups, to proline and lysine. The hooks hold the rope together."),
("vitc","b","Without vitamin C, the rope is weak. That's scurvy: the gums bleed, and old scars can open again. Copper helps too. It ties one rope to the next. And zinc helps the repair enzymes."),
("slow","a","What stops the work? The most common local problem is infection. The fight never ends, so the building can't go on. Next: poor blood flow. Dead tissue. Steroids. Poor nutrition. And smoking."),
("slow","b","Diabetes hits three times. Less blood arrives. The feeling is gone, so the foot gets hurt again and again. And the white blood cells work badly. That's the classic diabetic foot ulcer."),
("ck3","a","Quick check. A man eats no fruit and no vegetables. His gums bleed, and an old scar is opening. Which step has failed?"),
("ck3","b","The hooks on the collagen rope. Without vitamin C, there's no hydroxylation. This is scurvy."),
("bal","a","Too much building is also a problem. A hypertrophic scar is thick, but it stays inside the wound. A keloid grows past the edges, and it often comes back after it's cut out. And if a burn pulls too tight across a joint, that's a contracture."),
("bal","b","Too little building is dangerous. After surgery, the wound can open again. That's dehiscence. The warning sign is a sudden gush of pink fluid."),
("case1","a","Now, three patients. Case one. A man has had diabetes for twenty years. For four months, he has had an ulcer under his foot. It doesn't hurt. His pulses are weak, and the wound is pale. Why doesn't it heal?"),
("case1","b","Poor blood flow, no feeling, and weak white cells. A pale wound means little granulation tissue."),
("case2","a","Case two. A woman had her ear pierced. Now there's a firm lump. It has grown far past the hole. A doctor cut it out, and it came back even bigger. What is it?"),
("case2","b","A keloid. It grows past the edges of the wound. A hypertrophic scar stays inside."),
("case3","a","Case three. Six days after belly surgery, a thin patient on steroids coughs. He feels a pop, and pink fluid runs from the cut. What has happened?"),
("case3","b","Dehiscence. Steroids and poor nutrition made his collagen weak, and the wound opened. This is urgent."),
("end","a","So: can the cells divide, and is the frame there? If not, scar. Clean up, build, make it stronger. VEGF grows vessels. TGF beta makes collagen. Type three first, type one last. And at best, about eighty percent."),
("end","b","This is MedPath Academy. Next: neoplasia. What if the building never stops?"),
]
SAY=[("TGF beta","T G F beta"),("PDGF","P D G F"),("EGF","E G F"),("VEGF","vedge eff"),("FGF","F G F")]
IPA={"fia":"fˈiːə","milo":"mˈaɪloʊ","labile":"lˈeɪbaɪl","vedge":"vˈɛdʒ","fibroblast":"fˈaɪbɹəblˌæst","fibroblasts":"fˈaɪbɹəblˌæsts","myofibroblasts":"mˌaɪoʊfˈaɪbɹəblˌæsts","granuloma":"ɡɹˌænjəlˈoʊmə","keloid":"kˈiːlɔɪd","dehiscence":"dᵻhˈɪsəns","hydroxylation":"haɪdɹˌɑːksɪlˈeɪʃən","hydroxyl":"haɪdɹˈɑːksɪl","proline":"pɹˈoʊliːn","lysine":"lˈaɪsiːn","fibrin":"fˈaɪbɹɪn","contracture":"kəntɹˈæktʃɚ","neoplasia":"nˌiːoʊplˈeɪʒə","ulcer":"ˈʌlsɚ"}
MED=1
KEY=5
BPM=104
POPS=[("cells","a",.02),("cells","a",.42),("cells","b",.02),("plan","a",.03),("plan","a",.6),("plan","a",.75),("plan","a",.86),("two","a",.25),("two","a",.65)]
HITS=[("hook","a",.02),("hook","b",.05),("hook","b",.6),("one","b",.9),("bal","b",.3)]
