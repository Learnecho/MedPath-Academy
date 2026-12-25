# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","One electron is missing. Just one. And now this molecule will steal, burn, and break everything it touches."),
("hook","b","It hits the membrane. It hits the DNA. And every victim becomes a new thief."),
("hook","c","The strange part? You made it yourself, just by breathing. So why are you still alive?"),
("pair","a","Here's the first rule. Electrons like to travel in pairs, like dancers. A free radical has one electron with no partner."),
("pair","b","So it steals a partner from the nearest couple. Now someone else is alone, and steals from the next one. That's a chain reaction. The danger isn't one radical. It's the chain."),
("meet","a","Meet Gus. He's glutathione, a bodyguard in almost every cell. He gives away an electron, stays calm, and the chain stops. Remember him. When Gus runs out, cells die."),
("make","a","Where do radicals come from? First, from normal life. At the end of the electron transport chain, oxygen takes four electrons, and becomes water. That's safe."),
("make","b","But sometimes the job stops too early. One electron makes superoxide. Two make hydrogen peroxide. Three make the hydroxyl radical, the most dangerous of all."),
("make","c","This happens all day, in every cell. It's normal, because the cell cleans it up. Disease starts when radicals are made faster than they are cleaned."),
("ck1","a","Quick check. Which one of these does the most damage?"),
("ck1","b","The hydroxyl radical. It attacks almost anything, right where it is made."),
("src","a","In disease, there are four big sources. One: radiation. X-rays and gamma rays split water, and make hydroxyl radicals. That's also how radiation therapy kills cancer cells."),
("src","b","Two: inflammation. Neo the neutrophil uses NADPH oxidase to make superoxide on purpose. It's the oxidative burst. It kills bacteria, but it can burn the neighbors too."),
("src","c","Three: free metal. Free iron meets hydrogen peroxide, and turns it into the hydroxyl radical. This is the Fenton reaction. Copper can do it too."),
("src","d","Four: drugs and chemicals. The classic one is acetaminophen, also called paracetamol."),
("acet","a","In the liver, P450 enzymes turn some of it into a poison called NAPQI. At a normal dose, Gus catches it, and the liver is safe."),
("acet","b","In an overdose, there is too much NAPQI. Gus runs out, and liver cells die. The antidote is N-acetylcysteine. It makes new glutathione, and it works best when it's given early."),
("dmg","a","What do radicals break? First, the membranes. They attack the fats, one after another. It's called lipid peroxidation, and it makes the membrane leak. Remember, a broken membrane means irreversible injury."),
("dmg","b","Second, DNA and proteins. Damaged DNA can lead to mutations, cancer, and aging. Damaged proteins fold the wrong way, and stop working."),
("ck2","a","Quick check. A man takes too much acetaminophen. Which protector runs out in his liver?"),
("ck2","b","Glutathione. Without it, NAPQI attacks the liver cells."),
("def","a","So how do we survive? With three lines of defense. Line one: antioxidants. They give an electron, and the chain stops. Gus is one. So are vitamins A, C, and E. Vitamin E is the main guard of the membranes."),
("def","b","Line two: enzymes. Superoxide dismutase, or SOD, turns superoxide into hydrogen peroxide. Catalase, in the peroxisome, turns that into water and oxygen. And glutathione peroxidase uses Gus to turn it into water."),
("def","c","Line three: lock up the metal. Iron travels on transferrin, and rests in ferritin. Copper travels on ceruloplasmin. No free metal, no Fenton reaction."),
("def","d","When the locks fail, organs suffer. In hemochromatosis, iron builds up in the liver, the heart, and the pancreas. In Wilson disease, ceruloplasmin is low, and copper builds up in the liver and the brain."),
("ck3","a","Quick check. Which enzyme turns superoxide into hydrogen peroxide?"),
("ck3","b","Superoxide dismutase, or SOD. Then catalase and glutathione peroxidase finish the job."),
("ccl","a","Now, two famous examples. First, carbon tetrachloride, an old dry-cleaning liquid. In the liver, P450 turns it into the CCl₃ radical."),
("ccl","b","The rough ER swells, and protein production falls. One missing protein is the apolipoprotein. Think of it as the truck that carries fat out of the cell. No truck, so the fat stays. This is fatty change."),
("rep","a","Second, reperfusion injury. A heart artery was blocked, and a stent opens it. Blood returns, and that saves the heart. But oxygen rushes into weak cells, and radicals explode. White blood cells arrive, and add even more."),
("rep","b","So troponin can keep rising for hours, even though the artery is open. Opening it was still the right choice."),
("case1","a","Now, three patients. Case one. Six hours ago, a young woman took far too much acetaminophen. The level in her blood is high. She feels only a little sick, and her liver tests are still normal. What should you do now?"),
("case1","b","Give N-acetylcysteine now. Don't wait for the liver tests. They rise only after the cells are injured."),
("case2","a","Case two. A man has joint pain, new diabetes, dark skin, and a large liver. His ferritin and transferrin saturation are very high. What is injuring his organs?"),
("case2","b","Hydroxyl radicals, made by free iron. This is hemochromatosis, and the Fenton reaction."),
("case3","a","Case three. A man had a heart attack. A stent opened his artery, and a new test shows that it's still open. But his troponin keeps rising for a few hours. Why?"),
("case3","b","Reperfusion injury. The returning oxygen made a burst of free radicals."),
("end","a","So, one lonely electron. Four sources: radiation, inflammation, metal, and chemicals. Two targets: membranes, and DNA with proteins. Three defenses: antioxidants, enzymes, and locked metal."),
("end","b","This is MedPath Academy. Next: amyloidosis, when proteins fold the wrong way."),
]
SAY=[("NADPH","N A D P H"),("NAPQI","nap-kee"),("P450","P four fifty"),("SOD","S O D"),("CCl₃","C C L three"),("rough ER","rough E R")]
MED=1
KEY=5
BPM=100
POPS=[("meet","a",.05),("src","a",.25),("src","b",.02),("src","c",.02),("src","d",.02),("def","a",.3),("def","b",.02),("def","c",.02)]
HITS=[("hook","a",.05),("hook","a",.6),("hook","b",.05),("hook","b",.4),("pair","b",.05),("acet","b",.3),("rep","a",.75),("dmg","a",.3)]
