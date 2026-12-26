# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A sprinter runs with all her power. Her muscles need energy faster than oxygen can arrive. But her legs don't stop. So where does the energy come from?"),
("hook","b","From one small sugar, and ten quick steps, with no oxygen at all. Most students learn these steps by heart, and forget them after the exam. Today, you'll ride them."),
("hook","c","This is Dulcie. She's glucose: a train with six wagons. Each wagon is one carbon. Her road is called glycolysis. Ten stations. All aboard!"),
("big","a","First, the whole trip in one breath. Six carbons go in. Two pieces of three carbons come out, called pyruvate. In the first half, you pay two ATP. In the second half, you earn four. So you win two ATP, and two NADH. All of this happens in the cytosol."),
("door","a","But first, Dulcie needs a door into the cell. The doors are called GLUT. GLUT1 is always open: think of red blood cells, and the brain. GLUT2 is in the liver, and in the beta cells. The more sugar in the blood, the more comes in. And GLUT4, in muscle and fat, waits for insulin. Exercise opens it too."),
("one","a","Station one. Hexokinase hangs a phosphate on her. The price: one ATP. Now she is glucose-6-phosphate. And with this tag, she can't leave through the door. She's trapped."),
("one","b","The liver uses another enzyme here: glucokinase. Hexokinase grabs even a little sugar, and it stops when its product piles up. Glucokinase waits for a big meal. It works best when blood sugar is high. In the beta cells, it's the sugar sensor."),
("three","a","Station two: the same six carbons, in a new shape. Fructose-6-phosphate. Now station three, the most important gate: PFK-1. It takes the second ATP, and hangs on a second phosphate. This is the slowest step. After this gate, the sugar is committed to the trip."),
("pfk","a","Who opens the gate? AMP, the sign of an empty battery. And the strongest key, fructose-2,6-bisphosphate. Who closes it? ATP, and citrate. They say: we have enough. So the logic is simple. Energy low, burn sugar. Energy high, stop."),
("ck1","a","Quick check. Which enzyme is the main gate, and the slowest step?"),
("ck1","b","PFK-1. If you control station three, you control the whole line."),
("split","a","Station four. Aldolase cuts the train in two. Three carbons here, three carbons there. The halves are not the same yet. But at station five, an isomerase turns one into the other. Now we have two equal trains, called G3P. So from here on, count everything twice."),
("pay","a","Until now, you only paid. Now you earn. Station six: each train gives electrons to NAD, and makes NADH. It also picks up a new phosphate, and this one is free. Station seven: that phosphate jumps to ADP. ATP! Two trains, two ATP. You have your money back."),
("pay","b","Station eight moves the phosphate. Station nine, enolase, takes out water. Now the last phosphate sits there like a tight spring. Station ten, pyruvate kinase: the spring jumps! Two more ATP. And at the end, two pyruvate."),
("tube","a","A little trick from the lab. Blood cells keep eating sugar, even in the test tube. Then the result would be too low. So the gray tube contains fluoride. It stops enolase, station nine. The line stands still, and the sugar stays."),
("ck2","a","Quick check. Count the money. You paid two ATP, and you earned four. How many ATP do you win from one glucose?"),
("ck2","b","Two ATP, and two NADH. Not much. But it's fast, and it needs no oxygen."),
("gate","a","Look at the map again. Three gates go only one way: one, three, and ten. Hexokinase, PFK-1, and pyruvate kinase. All the other stations work in both directions. So when the liver makes new glucose, it needs another road around these three gates."),
("horm","a","In the liver, two hormones hold the switch. After a meal, insulin raises fructose-2,6-bisphosphate. The gate opens, and sugar burns. When you fast, glucagon lowers it, and turns pyruvate kinase down too. So the liver saves the sugar for the brain."),
("fate","a","At the last station, pyruvate has four roads. With oxygen, it enters the mitochondria, and becomes acetyl-CoA. There waits the big fire, with much more ATP. This step needs vitamin B1. Or it becomes lactate. Or alanine. Or oxaloacetate, to make new glucose."),
("lac","a","Now, back to our sprinter. Why lactate? Station six needs NAD. But the cell has only a little of it. When all of it is full, station six stops, and the whole line stops!"),
("lac","b","So pyruvate takes the electrons, and becomes lactate. NAD is empty again, and the trains roll on. Later, the liver turns the lactate back into glucose. That's the Cori cycle."),
("ck3","a","Quick check. Why does a hard-working muscle make lactate?"),
("ck3","b","To get NAD back. Without NAD, station six stops, and no ATP is made."),
("rbc","a","One cell lives only on this road: the red blood cell. It has no mitochondria. If pyruvate kinase is weak, ATP runs low. The pumps fail, the cell gets stiff, and the spleen destroys it. This is pyruvate kinase deficiency, a hemolytic anemia."),
("rbc","b","The line is blocked near the end, so a side product piles up: 2,3-BPG. It makes hemoglobin let go of oxygen more easily. That's why these patients often feel better than their blood count looks."),
("pet","a","And many cancer cells love this road, even when oxygen is there. That's the Warburg effect. They eat so much sugar that a PET scan can see them. The scan uses marked glucose. It gets its tag at station one, and it's trapped. The tumor glows."),
("again","a","Ride it once more. One, hexokinase. Two, isomerase. Three, PFK-1. Four, aldolase. Five, isomerase again. Six, G3P dehydrogenase. Seven, phosphoglycerate kinase. Eight, mutase. Nine, enolase. Ten, pyruvate kinase."),
("case1","a","Now, three patients. Case one. A girl is pale since birth. Her eyes are yellow, and her spleen is big. Her G6PD is normal, but 2,3-BPG is high. Which enzyme is weak?"),
("case1","b","Pyruvate kinase, station ten. Too little ATP, so the red cells become stiff and break."),
("case2","a","Case two. A man drinks a lot, and eats very little. In the hospital, he gets only sugar into his vein. Soon he's confused, his eyes don't move well, and he can't walk straight. Which vitamin was forgotten?"),
("case2","b","Vitamin B1, thiamine. Without it, pyruvate can't enter the big fire. Give thiamine with the sugar, or before it."),
("case3","a","Case three. A woman has septic shock. Her blood pressure is very low, and her skin is cold. Her blood is acidic, and her lactate is very high. What's the main reason?"),
("case3","b","Too little oxygen reaches her cells. So they live on glycolysis alone, and the lactate rises."),
("end","a","So remember the trip. Pay two, cut, earn four. Three one-way gates: one, three, and ten. PFK-1 holds the brake. And when oxygen is short, lactate keeps the line moving."),
("end","b","This is MedPath Academy. Next: what happens to pyruvate, when the big fire is open?"),
]
SAY=[("GLUT1","gloot one"),("GLUT2","gloot two"),("GLUT4","gloot four"),("GLUT","gloot"),("PFK-1","P F K one"),("glucose-6-phosphate","glucose six phosphate"),("Fructose-6-phosphate","Fructose six phosphate"),("fructose-2,6-bisphosphate","fructose two six bisphosphate"),("2,3-BPG","two three B P G"),("G6PD","G six P D"),("G3P","G three P"),("NADH","N A D H"),("NAD","N A D"),("ADP","A D P"),("ATP","A T P"),("AMP","A M P"),("acetyl-CoA","acetyl co-A")]
IPA={"dulcie":"dˈʌlsi","gloot":"ɡlˈuːt","glycolysis":"ɡlaɪkˈɑːləsɪs","hexokinase":"hˌɛksoʊkˈaɪneɪs","glucokinase":"ɡlˌuːkoʊkˈaɪneɪs","kinase":"kˈaɪneɪs","pyruvate":"paɪɹˈuːveɪt","bisphosphate":"bˌɪsfˈɑːsfeɪt","aldolase":"ˈældəlˌeɪs","isomerase":"aɪsˈɑːmɚɹˌeɪs","enolase":"ˈiːnəlˌeɪs","dehydrogenase":"dˌiːhaɪdɹˈɑːdʒənˌeɪs","phosphoglycerate":"fˌɑːsfoʊɡlˈɪsɚɹˌeɪt","mutase":"mjˈuːteɪs","cytosol":"sˈaɪɾəsˌɑːl","citrate":"sˈɪtɹeɪt","glucagon":"ɡlˈuːkəɡˌɑːn","acetyl":"əsˈiːtəl","co-a":"koʊˈeɪ","oxaloacetate":"ˌɑːksəloʊˈæsᵻtˌeɪt","alanine":"ˈælənˌiːn","lactate":"lˈækteɪt","cori":"kˈɔːɹi","warburg":"wˈɔːɹbɜːɡ","hemolytic":"hˌiːməlˈɪɾɪk","thiamine":"θˈaɪəmɪn","septic":"sˈɛptɪk","fluoride":"flˈʊɹaɪd","fructose":"fɹˈʊktoʊs"}
MED=1
KEY=4
BPM=124
POPS=[("big","a",.13),("big","a",.24),("big","a",.45),("big","a",.6),("one","a",.2),("three","a",.55),("fate","a",.1),("fate","a",.68),("fate","a",.76),("fate","a",.84)]
HITS=[("hook","a",.02),("hook","c",.9),("split","a",.08),("pay","a",.78),("pay","b",.58),("lac","a",.75),("three","a",.4)]
