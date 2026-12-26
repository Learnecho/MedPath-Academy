# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A man is clearing the snow in front of his house. Suddenly, he holds his chest. An artery of his heart is blocked. And now, a clock is running. His heart has stored energy for only a few seconds of beating. What is this energy? And why can't the heart just keep more of it?"),
("hook","b","This is Trip. He's ATP, adenosine triphosphate. He carries energy to almost every job in the cell. Tonight, he'll show you a very special park, where everything wants to roll downhill."),
("dg","a","Rule one of the park: free energy is height. Every reaction is a track. If the end is lower than the start, the ball rolls by itself. Delta G is negative. If the end is higher, delta G is positive, and the ball won't go alone. And if both sides are level, delta G is zero. That's equilibrium. Nothing gets done any more. A cell at equilibrium is dead."),
("fast","a","But be careful. Delta G tells you if a reaction can go. It doesn't tell you how fast. Sugar and oxygen could burn on your kitchen table, but they just sit there. In front of the slope there's a hump: the activation energy. An enzyme makes the hump lower. But it never changes delta G."),
("conc","a","The height isn't fixed. It also depends on the crowd. Many molecules at the start, and few at the end: that pushes the reaction forward. So when the next enzyme takes the product away at once, even an uphill step can go. That's how a pathway keeps moving."),
("ck1","a","Quick check. An enzyme makes a reaction a million times faster. What happens to delta G?"),
("ck1","b","Nothing. The enzyme lowers the hump. Start and end stay at the same height."),
("couple","a","Now, the big trick. A cell must do uphill work. Build a protein. Pump out sodium. Move a muscle. How? It ties an uphill step to a bigger downhill step. Take glucose. To hang a phosphate on it costs about fourteen kilojoules. Splitting ATP gives about thirty. Put them together: minus seventeen. Now, it rolls!"),
("tail","a","So why can Trip give so much? Look at his tail. Three phosphates, all negative, squeezed side by side. They push each other away, like a tight spring. When water cuts off the last one, the spring opens. What's left is much more relaxed: ADP, and a free phosphate."),
("mid","a","But Trip isn't the strongest in the park. PEP, from glycolysis, stands higher. And so does creatine phosphate, in your muscles. So they can charge him up. And then, he can charge others, like glucose. He's in the middle. That's why he's the coin that every shop accepts."),
("wheel","a","Now the surprise. Your whole body holds less than two hundred grams of ATP. But in one day, you use about your own body weight! So each ATP is recharged hundreds of times a day. ATP isn't a store. It's a wheel, and it must never stop. For the first few seconds, creatine phosphate keeps it turning. After that, the heart needs oxygen."),
("ck2","a","Quick check. In the first seconds of a sprint, who recharges ATP the fastest?"),
("ck2","b","Creatine phosphate. It gives its phosphate to ADP in one single step."),
("redox","a","But where does the energy come from in the end? From electrons. Food is full of them. When a molecule loses electrons, it's oxidized. When it gains electrons, it's reduced. Remember it like this: OIL RIG. Oxidation is loss. Reduction is gain."),
("taxi","a","Electrons don't travel alone. They take a taxi. NAD is made from vitamin B3. It picks up two electrons, and becomes NADH. FAD is made from vitamin B2. It becomes FADH2. These two drive to the mitochondria. And the third taxi, NADPH, has another route. It helps to build fat and cholesterol, and it protects the cell from oxygen radicals."),
("fall","a","And why do electrons move at all? Because every molecule pulls on them with its own strength. That's the reduction potential. NADH holds them weakly. Oxygen pulls the hardest. So the electrons fall from NADH down to oxygen, step by step, like water on a staircase. This fall pays for about two and a half ATP. From FADH2, it's about one and a half."),
("ck3","a","Quick check. Which taxi protects the red blood cell from oxygen radicals?"),
("ck3","b","NADPH. The P stands for protect. That's an easy way to remember it."),
("gate","a","Now look at a whole pathway from above. Most steps are almost flat. They can go both ways. But a few steps are steep cliffs, with a very negative delta G. They go only one way. And exactly there, the cell puts its gates. If you want to control a river, you control the waterfall."),
("heart","a","Back to the man in the snow. No blood, so no oxygen. The electrons have no place to go. The taxis stay full. ATP falls, and within about a minute, the muscle there stops squeezing. Then the sodium pump fails. Sodium and water rush in, and the cell swells. After about twenty to thirty minutes, the first cells die."),
("heart","b","So what saves him? Open the artery, fast. Give the electrons their oxygen back. And the wheel turns again."),
("case1","a","Now, three cases. Case one. A man has eaten almost only corn for months. His skin is rough and dark where the sun shines. He has diarrhea, and he's confused. Which carrier is missing?"),
("case1","b","NAD. He has too little vitamin B3. This is pellagra: dermatitis, diarrhea, and dementia."),
("case2","a","Case two. A boy eats fava beans. Two days later, his eyes are yellow, and his urine is dark. His enzyme G6PD is weak. What is missing in his red blood cells?"),
("case2","b","NADPH. Without it, oxygen radicals destroy the red cells."),
("case3","a","Case three. A doctor examines a man who died some hours ago. All his muscles are stiff, although no nerve is working. Why can't the muscles relax?"),
("case3","b","There's no ATP. Muscle needs ATP not only to pull, but also to let go."),
("end","a","So remember the park. Negative delta G: it can roll. Enzymes change the speed, not the height. ATP pays for uphill work. Oxidation is loss, reduction is gain. NADH makes ATP, and NADPH builds and protects. And the steepest steps are the gates."),
("end","b","This is MedPath Academy. Next: sugars, and one wrong bag of blood."),
]
SAY=[("FADH2","fadx aitchx two"),("FAD","fadx"),("NADPH","nadx P H"),("NADH","nadx H"),("NAD","nadx"),("G6PD","G six P D"),("ATP","A T P"),("ADP","A D P"),("PEP","pepx"),("OIL RIG","oil rig")]
IPA={"fadx":"ˌɛfˌeɪdˈiː","nadx":"ˌɛnˌeɪdˈiː","aitchx":"ˈeɪtʃ","pepx":"pˌiːˌiːpˈiː","adenosine":"ədˈɛnəsˌiːn","triphosphate":"tɹaɪfˈɑːsfeɪt","creatine":"kɹˈiːətˌiːn","kilojoules":"kˈɪlədʒˌuːlz","glycolysis":"ɡlaɪkˈɑːləsɪs","pellagra":"pəlˈæɡɹə","fava":"fˈɑːvə","dermatitis":"dˌɜːmətˈaɪɾɪs","dementia":"dɪmˈɛnʃə","equilibrium":"ˌiːkwᵻlˈɪbɹiəm","oxidized":"ˈɑːksɪdˌaɪzd","mitochondria":"mˌaɪɾoʊkˈɑːndɹiə"}
MED=1
KEY=2
BPM=112
POPS=[("couple","a",.2),("couple","a",.26),("couple","a",.31),("taxi","a",.12),("taxi","a",.35),("taxi","a",.58),("mid","a",.2),("mid","a",.35)]
HITS=[("hook","a",.2),("couple","a",.95),("tail","a",.72),("wheel","a",.35),("dg","a",.95),("heart","a",.2)]
