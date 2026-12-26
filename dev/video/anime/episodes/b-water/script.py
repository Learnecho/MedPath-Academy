# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","This girl is sixteen. She breathes fast and deep, as if she had just run a race. But she's lying in bed. The doctor looks at one number. Her blood pH is seven point one. Normal is seven point four. Such a small difference. So why is her life in danger?"),
("hook","b","The answer begins with the smallest hero of all. This is Dew, one molecule of water. More than half of your body is her family. Follow her, and you'll understand pH, and buffers, and even how to wash a drug out of the blood."),
("polar","a","Look at Dew. One oxygen, and two small hydrogens. They share electrons, but oxygen is greedy. It pulls them to its side. So the oxygen is a little negative, and the hydrogens are a little positive. And because she's bent, the two sides don't cancel out. Water is polar. She has two poles, like a magnet."),
("hb","a","Now put many of them together. The plus of one likes the minus of the next. That's a hydrogen bond. Each bond is weak, and lives a very short time. But there are so many! One water can hold up to four friends. That's why water stays liquid, warms up slowly, and carries so much heat away when you sweat."),
("salt","a","What dissolves in water? Everything with a charge, or with poles. Drop in some salt. Water turns its negative side to sodium, and its positive side to chloride. It surrounds them, and keeps them apart. Sugar dissolves too, because it can make hydrogen bonds. These things are hydrophilic. They love water."),
("oil","a","But oil has no poles. Water can't hold its hand. So around each drop, the waters must stand in a stiff, ordered cage. Nature doesn't like that. When the drops join, the cage gets smaller, and many waters are free again. So the oil isn't pulled together. The water pushes it together."),
("oil","b","This is the hydrophobic effect, and your body is built with it. It makes the double layer of every cell membrane. And it folds proteins, with their oily parts hidden inside."),
("ck1","a","Quick check. Why do oil drops come together in water?"),
("ck1","b","Because water becomes freer. The ordered cage around the oil gets smaller."),
("ph","a","Now, the number from the hospital. Sometimes, a water breaks. It gives a proton, H plus, and OH minus. Protons are very rare, so we count them with a trick: pH. Many protons, low pH. Few protons, high pH. And one step on this scale means ten times more."),
("ph","b","So look at the girl again. At seven point four, there are forty nanomoles of protons in each liter of blood. At seven point one, there are eighty. A tiny step on the scale, but twice the acid!"),
("why","a","Why does that hurt? Because protons stick to proteins. They change the charges, and then the shape. Enzymes slow down. The heart pumps weakly, and its rhythm can fail. We can live only between about six point eight and seven point eight."),
("pka","a","Who controls the protons? Weak acids. A strong acid throws its proton away at once. A weak acid holds it, but not tightly. How tightly? That's its pKa. It's the pH where exactly half of the molecules have let go. Many protons around? They hold on. Few protons? They let go."),
("pka","b","And there's one formula, the Henderson-Hasselbalch equation. pH equals pKa, plus the log of base over acid. You need only three points. Same amount of both: pH equals pKa. Ten times more base: one step above. Ten times more acid: one step below."),
("ck2","a","Quick check. The pH is exactly equal to the pKa. How much of the weak acid has lost its proton?"),
("ck2","b","Half of it. That's the meaning of pKa."),
("buf","a","Now put a weak acid and its base together. That's a buffer: a sponge for protons. Too much acid? The base catches it. Too little acid? The weak acid gives a proton. So the pH moves only a little. The sponge works best close to its pKa, within about one step."),
("bic","a","The great buffer of your blood is bicarbonate. Carbon dioxide and water make carbonic acid. And that splits into a proton and bicarbonate. Its pKa is six point one. So in a closed glass, it would be a poor buffer for blood. Its secret? It's open at both ends. The lungs blow out carbon dioxide. The kidneys throw out acid, and make new bicarbonate."),
("bic","b","Healthy blood holds twenty parts of bicarbonate, and one part of dissolved carbon dioxide. The log of twenty is one point three. Six point one, plus one point three, makes seven point four. That's you, right now!"),
("oth","a","There are helpers, too. Inside the cells, and in the urine: phosphate, with a pKa of six point eight. In the red cells: hemoglobin, with its many histidines. In the kidney: ammonia, which carries protons out into the urine. And in a long illness, even the bones give their base away."),
("girl","a","Now you can read the girl. She has diabetes, and no insulin. Her liver makes keto acids. Their protons use up her bicarbonate. It falls from twenty-four to five. So her lungs work hard, and blow out carbon dioxide, to save the balance. This is Kussmaul breathing. It's not the disease. It's the rescue! What she needs is fluid, insulin, and careful potassium."),
("ck3","a","Quick check. A frightened man breathes much too fast. He loses a lot of carbon dioxide. What happens to his blood pH?"),
("ck3","b","It goes up. Less carbon dioxide means less acid. That's why his fingers tingle."),
("trap","a","One more trick: how to catch a drug. Cell membranes are oily. A drug without charge slips through. A charged one can't. Now take aspirin, a weak acid. In acid urine, it keeps its proton. It has no charge, and slips back into the blood. But in alkaline urine, it loses the proton. Now it's charged. It's trapped, and leaves with the urine."),
("trap","b","This is ion trapping. Weak acids are trapped where it's alkaline. Weak bases are trapped where it's acidic."),
("case1","a","Now, three patients. Case one. A young woman swallowed a whole box of aspirin. Her ears are ringing, and she breathes fast. The kidneys should remove the drug faster. What does the doctor give?"),
("case1","b","Sodium bicarbonate. The urine becomes alkaline, and the aspirin is trapped in it."),
("case2","a","Case two. A man has a big abscess under his tooth. The dentist injects lidocaine, a weak base. But the pain stays. The infected tissue is acidic. Why does the drug work so badly here?"),
("case2","b","In the acid, it picks up a proton. Now it's charged, and only a little gets into the nerve."),
("case3","a","Case three. A man took too much of an opioid. He breathes only five times a minute. His blood pH is seven point two. Where does the acid come from?"),
("case3","b","From carbon dioxide. He can't blow it out, so it makes carbonic acid. This is respiratory acidosis."),
("end","a","So remember Dew. Her poles make hydrogen bonds. She pushes oil together. On the pH scale, down by point three means twice the acid. A buffer is a sponge near its pKa. Lungs and kidneys hold your blood at seven point four. And charge decides where a drug is trapped."),
("end","b","This is MedPath Academy. Next: energy in the cell."),
]
SAY=[("pKa","pkax"),("pH","phx"),("H plus","aitchx plus"),("OH minus","ohx minus")]
IPA={"pkax":"pˌiːkˌeɪˈeɪ","phx":"pˌiːˈeɪtʃ","aitchx":"ˈeɪtʃ","ohx":"ˌoʊˈeɪtʃ","henderson-hasselbalch":"hˈɛndɚsən hˈæsəlbˌælk","kussmaul":"kˈʊsmaʊl","bicarbonate":"baɪkˈɑːɹbənət","nanomoles":"nˈænoʊmˌoʊlz","histidines":"hˈɪstədˌiːnz","keto":"kˈiːɾoʊ","lidocaine":"lˈaɪdəkˌeɪn","opioid":"ˈoʊpiˌɔɪd","hydrophilic":"hˌaɪdɹəfˈɪlɪk","hydrophobic":"hˌaɪdɹəfˈoʊbɪk","dew":"dˈuː","chloride":"klˈɔːɹaɪd","abscess":"ˈæbsˌɛs","acidosis":"ˌæsɪdˈoʊsɪs","aspirin":"ˈæspɹɪn"}
MED=1
KEY=-2
BPM=92
POPS=[("polar","a",.05),("hb","a",.3),("salt","a",.2),("ph","a",.25),("pka","b",.5),("bic","a",.1),("oth","a",.1),("oth","a",.35),("oth","a",.55),("oth","a",.75)]
HITS=[("hook","a",.6),("ph","b",.95),("oil","a",.95),("bic","b",.8),("trap","a",.93)]
