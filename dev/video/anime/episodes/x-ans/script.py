# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Marco is sixty-eight. In the evening, he takes his first tablet for a weak stream of urine. At night, he wakes up, stands up, and everything turns black. He falls! His heart is healthy. His brain is healthy. So why does a tablet for the prostate throw a man to the floor?"),
("hook","b","Because of these two. This is Syma, the sympathetic nerve. Fight, or run! And this is Para, the parasympathetic nerve. Rest, and digest. They fight over every organ, day and night, and you never notice. Until a drug ties the hands of one of them."),
("two","a","Imagine a big dog runs at you. Syma takes over. The heart beats fast and strong. The airways open. The pupils get wide. The gut stops. Sugar pours into the blood. Then the dog is gone, and you sit down to eat. Now Para takes over. The heart slows down. The mouth gets wet, the gut works, and the bladder can empty."),
("wire","a","Both use a chain of two nerve cells. The first cell always releases acetylcholine. Always! It lands on a nicotinic receptor. The second cell makes the difference. Para releases acetylcholine again, on muscarinic receptors. Syma releases norepinephrine, on alpha and beta receptors."),
("wire","b","Learn two exceptions. Sweat glands belong to Syma, but they listen to acetylcholine. And the adrenal gland has no second nerve cell. It throws epinephrine directly into the blood."),
("ck1","a","Quick check. What does the first nerve cell release, in both systems?"),
("ck1","b","Acetylcholine. Always. And the receptor is nicotinic."),
("ach","a","Now look into Para's nerve ending. It takes in choline, and builds acetylcholine. It packs it into small bubbles. When calcium comes in, the bubbles open, and the message is out. Botulinum toxin stops this step. After one moment, an enzyme cuts the acetylcholine into pieces. Drugs like neostigmine block this enzyme, so the message lasts longer."),
("ne","a","Syma's nerve ending is different. Tyrosine becomes dopa, then dopamine, then norepinephrine. After the message, it's not cut. It's pumped back into the nerve. Cocaine and some antidepressants block this pump, so the message gets louder. And there is a clever brake on the nerve itself: alpha two. It says: enough! Clonidine presses this brake."),
("alpha","a","Now the receptors. Ask what the organ must do when you run. Alpha one squeezes. It closes the vessels of the skin and the gut, so the pressure rises. It pulls the pupil open, and it holds the urine. Its signal is Gq, and calcium."),
("beta","a","Beta one is in the heart, and in the kidney: more beats, more power, and renin. You have one heart: beta one. Beta two opens: the airways, the vessels of the muscles, and it relaxes the uterus. You have two lungs: beta two. Beta three relaxes the bladder. All of them use Gs."),
("musc","a","Para has three important keys. M two slows the heart. M three does the wet work: saliva, tears, and sweat. It squeezes the gut, the bladder, and the airways, and it makes the pupil small. M one helps the brain, and the stomach acid. Block them all, and you get a dry, hot, confused patient, with a fast heart."),
("ck2","a","Quick check. Which receptor must be active to open the airways?"),
("ck2","b","Beta two. Two lungs, beta two. That's how albuterol works."),
("eye","a","The eye is everybody's favorite exam question. One muscle pulls the pupil open, with alpha one. Another one closes it, with M three. So a wide pupil has two possible reasons: alpha one is pressed, or M three is blocked. How do you know? If M three is blocked, the patient can't read, and the light doesn't close the pupil."),
("baro","a","But the body always answers back. In the neck and above the heart, sensors measure the pressure with every beat. If the pressure falls, they call Syma. The heart speeds up, and the vessels squeeze. If the pressure rises, they call Para, and the heart slows down. This is the baroreflex."),
("reflex","a","So every pressure drug has two acts. Phenylephrine squeezes the vessels. Pressure up! Act two: the reflex slows the heart. Hydralazine opens the vessels. Pressure down! Act two: the heart races. If you forget the second act, you lose the question."),
("ck3","a","Quick check. A drug squeezes only the vessels. The pressure goes up. What does the heart rate do?"),
("ck3","b","It falls. The sensors call Para, and Para slows the heart."),
("rescue","a","Back to Marco. When you stand up, more than half a liter of blood sinks into your legs. The sensors call Syma, and she squeezes the veins through alpha one. In two seconds, all is fine. But Marco's tablet blocks alpha one. It relaxes the prostate, and that's good. But it also blocks the veins. Syma pulls and pulls, and nothing happens!"),
("rescue","b","His heart runs fast, but there's no blood to pump. The brain gets too little, and he falls. The doctors lay him down, and lift his legs. They measure his pressure lying and standing. Then they teach him: take it at bedtime, sit first, and stand up slowly. There are also drugs that act mostly on the prostate. Tomorrow night, he walks."),
("case1","a","Now, three patients. Case one. A family ate vegetables from a home-made can. Now they see double, the mouth is dry, the pupils are wide, and the arms get weak. Which step is blocked?"),
("case1","b","The release of acetylcholine. This is botulism. Protect the breathing, and give antitoxin."),
("case2","a","Case two. A woman with asthma gets propranolol, because her hands shake. An hour later, she can't breathe out. Which receptor did it block?"),
("case2","b","Beta two. Without it, the airways can't open. She needs a different drug."),
("case3","a","Case three. A man has a new heart from a donor. It beats too slowly. The doctor gives atropine, and nothing happens. Why?"),
("case3","b","The nerves were cut. Para doesn't reach the new heart, so there's nothing to block."),
("end","a","So remember Syma and Para. The first nerve: always acetylcholine. Alpha one squeezes. Beta one drives the heart. Beta two opens the lungs. M two slows, and M three makes wet and squeezes. And after every drug, ask: what does the reflex do?"),
("end","b","This is MedPath Academy. Next: the drugs that play the part of Para."),
]
SAY=[("Gq","jee cue"),("Gs","jee ess"),("M two","em two"),("M three","em three"),("M one","em one")]
IPA={"syma":"sˈaɪmə","syma's":"sˈaɪməz","para":"pˈæɹə","para's":"pˈæɹəz","marco":"mˈɑːɹkoʊ","marco's":"mˈɑːɹkoʊz","parasympathetic":"pˌæɹəsˌɪmpəθˈɛɾɪk","sympathetic":"sˌɪmpəθˈɛɾɪk","acetylcholine":"əsˌiːtəlkˈoʊliːn","choline":"kˈoʊliːn","nicotinic":"nˌɪkətˈɪnɪk","muscarinic":"mˌʌskɚɹˈɪnɪk","norepinephrine":"nˌɔːɹɛpɪnˈɛfɹɪn","epinephrine":"ˌɛpɪnˈɛfɹɪn","adrenal":"ədɹˈiːnəl","botulinum":"bˌɑːtʃəlˈaɪnəm","botulism":"bˈɑːtʃəlˌɪzəm","neostigmine":"nˌiːoʊstˈɪɡmiːn","tyrosine":"tˈaɪɹəsˌiːn","dopa":"dˈoʊpə","clonidine":"klˈɑːnɪdˌiːn","renin":"ɹˈiːnɪn","albuterol":"ælbjˈuːɾɚɹˌɔːl","baroreflex":"bˌæɹoʊɹˈiːflɛks","phenylephrine":"fˌɛnəlˈɛfɹiːn","hydralazine":"haɪdɹˈæləzˌiːn","propranolol":"pɹoʊpɹˈænəlˌɔːl","atropine":"ˈætɹəpˌiːn","antitoxin":"ˌæntitˈɑːksɪn","uterus":"jˈuːɾɚɹəs","prostate":"pɹˈɑːsteɪt","dopamine":"dˈoʊpəmˌiːn","jee":"dʒˈiː","cue":"kjˈuː","ess":"ˈɛs","em":"ˈɛm"}
MED=1
KEY=0
BPM=124
POPS=[("two","a",.17),("two","a",.25),("two","a",.31),("two","a",.38),("wire","a",.2),("wire","a",.62),("wire","a",.8),("wire","b",.2),("wire","b",.6)]
HITS=[("hook","a",.55),("hook","b",.12),("hook","b",.36),("two","a",.04),("ne","a",.85),("rescue","a",.98),("reflex","a",.25),("reflex","a",.62)]
