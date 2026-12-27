# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Rosa is seventy-four. Every morning, she takes one small heart tablet. The same tablet, for ten years. But this week she feels sick. She sees yellow rings around the lamps. Her pulse is far too slow. The doctor measures the drug in her blood. It's much too high! But she never took one tablet more. So what happened?"),
("hook","b","This is Dot. She is the tablet. And she's innocent! To solve this case, we travel with her, through the whole body. Because this lesson isn't about what the drug does to the body. It's about what the body does to the drug. That is pharmacokinetics."),
("map","a","The trip has four stations. Absorption: she gets into the blood. Distribution: she spreads into the tissues. Metabolism: the liver changes her. And excretion: the kidney throws her out. These four stations decide one thing: how much drug is in the blood, and for how long."),
("cross","a","First, she must cross a membrane. A cell membrane is made of fat. A molecule without a charge slips through. A molecule with a charge is stuck in the water. Many drugs are weak acids or weak bases, so the pH decides. A weak acid loses its charge in acid. A weak base loses its charge in an alkaline place. Remember this. It will save a life later."),
("first","a","Dot is swallowed, and the small intestine takes her up. But the blood of the gut doesn't go to the heart. It goes first to the liver! The liver destroys a part of the drug, before the body ever sees it. This is the first-pass effect. What is left, and reaches the body, is called bioavailability."),
("route","a","Into a vein, bioavailability is one hundred percent. By mouth, it can be anything, from almost zero to almost everything. Under the tongue, the blood goes straight to the heart, and skips the liver. That's why nitroglycerin is put under the tongue. A skin patch, the lung, and an injection skip it too."),
("ck1","a","Quick check. A patient's liver is badly scarred. He swallows a drug with a big first-pass effect. What happens to its level in the blood?"),
("ck1","b","It goes up. The liver destroys less, so more of the drug gets through."),
("vd","a","Station two. Where does the drug go? Drop some ink into a glass, and it looks dark. Drop the same ink into a bathtub, and it almost disappears. The tub just looks bigger. This is the volume of distribution: the amount in the body, divided by the level in the plasma."),
("vd","b","Heparin is big and charged. It stays in the blood, so its volume is small. Digoxin hides in muscle, and amiodarone hides in fat. Their volume is hundreds or thousands of liters. No body is that big! It only means: the drug isn't in the blood. So dialysis can't wash it out."),
("bind","a","In the blood, many drugs ride on a taxi: albumin. A drug in the taxi can't work, and can't leave. Only the free drug works. Now imagine that a patient has very little albumin. The lab says: total phenytoin is normal. But there are few taxis, and many free passengers. The patient is poisoned, with a normal number. So measure the free level."),
("clear","a","Stations three and four: getting out. Clearance is the amount of plasma that is cleaned every minute. The liver makes fatty drugs soluble in water. The kidney does the rest. It filters the free drug, and it pumps some drugs out. Then it takes back what has no charge."),
("half","a","How fast does the level fall? After one half-life, half is left. After two, a quarter. After four or five, almost nothing. The half-life gets longer when the volume is big, or when the clearance is small. Here is the formula."),
("steady","a","Now give a tablet every day. The level climbs, step by step. More drug in the blood means more drug is thrown out. At some point, what comes in equals what goes out. This is the steady state. It needs four to five half-lives, with any dose."),
("load","a","Too slow for an emergency? Then fill the tub at once, with a loading dose. It depends on the volume. After that, replace only what gets lost. This is the maintenance dose. It depends on the clearance."),
("ck2","a","Quick check. The kidneys are weak, and the drug leaves through the kidney. Which dose must go down?"),
("ck2","b","The maintenance dose. It depends on clearance. The loading dose usually stays the same."),
("zero","a","Most drugs follow a fair rule. More drug, more is removed: always the same fraction. This is first order. But some drugs meet a gate that is already full. Then only a fixed amount gets out per hour. This is zero order. Alcohol, phenytoin, and a lot of aspirin do this. Now, a small extra dose can make the level explode."),
("trap","a","And here is the pH again. A child swallowed many aspirin tablets by accident. Aspirin becomes salicylate, a weak acid. The doctors give sodium bicarbonate, and the urine becomes alkaline. Now the acid gets a charge. It can't go back through the membrane. It's trapped in the urine, and it leaves! This is ion trapping."),
("ck3","a","Quick check. Which poison leaves faster in alkaline urine?"),
("ck3","b","A weak acid, like salicylate or phenobarbital. It gets a charge, and it's trapped."),
("rescue","a","Back to Rosa. Her tablet is digoxin, and it leaves through the kidney. The tap was always the same. But over the last months, her kidneys lost half of their power. The drain got narrow! So the water rose, until the level was twice as high. The dose was the same. But Rosa's kidneys were not."),
("rescue","b","The doctors stop the drug, watch her heart, and check her potassium. For a dangerous rhythm, there is an antidote: antibodies that catch digoxin. She recovers. If she needs it again, the maintenance dose must be lower, and her kidneys are checked. Rosa smiles, and the lamps are white again."),
("case1","a","Now, three patients. Case one. A man takes a new drug, with a half-life of one day. After twelve hours, the lab measures a low level. The nurse wants to double the dose. Is that right?"),
("case1","b","No. It's too early. Steady state comes after four to five days. Measure again then."),
("case2","a","Case two. A woman with epilepsy takes phenytoin. Her dose goes up only a little. Ten days later, she walks like a drunk person, and her eyes jump. Her level has doubled! Why?"),
("case2","b","Zero order. The enzymes are full, so a small step in dose is a big step in level."),
("case3","a","Case three. A woman took too many tablets of a drug that sits deep in her tissues. Its volume of distribution is two thousand liters. Someone asks for dialysis. Will it help?"),
("case3","b","Hardly. Dialysis cleans the blood, but the drug isn't in the blood."),
("end","a","So remember Dot. Bioavailability: how much gets in. Volume: how far it spreads, and it sets the loading dose. Clearance: how fast it leaves, and it sets the maintenance dose. Half-life: volume over clearance. Steady state: four to five half-lives. And if the drain gets narrow, turn down the tap."),
("end","b","This is MedPath Academy. Next: what does the drug do to the body?"),
]
SAY=[("pH","peeaitch"),("first-pass","first pass")]
IPA={"excretion":"ɛkskɹˈiːʃən","peeaitch":"pˌiːˈeɪtʃ","pharmacokinetics":"fˌɑːɹməkoʊkɪnˈɛɾɪks","digoxin":"dɪdʒˈɑːksɪn","amiodarone":"ˌæmiˈoʊdɚɹˌoʊn","nitroglycerin":"nˌaɪtɹoʊɡlˈɪsɚɹɪn","bioavailability":"bˌaɪoʊəvˌeɪləbˈɪlɪɾi","heparin":"hˈɛpɚɹɪn","phenytoin":"fˈɛnɪtˌoʊɪn","albumin":"ælbjˈuːmɪn","dialysis":"daɪˈæləsɪs","salicylate":"səlˈɪsəlˌeɪt","phenobarbital":"fˌiːnoʊbˈɑːɹbɪtˌɔːl","bicarbonate":"baɪkˈɑːɹbənət","alkaline":"ˈælkəlˌaɪn","potassium":"pətˈæsiəm","epilepsy":"ˈɛpɪlˌɛpsi","antidote":"ˈæntidˌoʊt"}
MED=1
KEY=2
BPM=96
POPS=[("map","a",.12),("map","a",.28),("map","a",.44),("map","a",.55),("route","a",.05),("route","a",.45),("route","a",.8),("load","a",.2),("load","a",.6)]
HITS=[("hook","a",.72),("hook","a",.97),("hook","b",.17),("first","a",.35),("zero","a",.95),("rescue","a",.68)]
