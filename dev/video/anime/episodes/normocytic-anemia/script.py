# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Look through the microscope. Every red cell is perfect. The right size, the right color. But there are far too few of them. Millions are missing. Did somebody destroy them? Or did nobody make them?"),
("hook","b","This is Retta. She's a reticulocyte: a red cell on her first day at work. And she's our best witness. Count the cells like her, and you know the answer."),
("size","a","First, the size. The lab calls it MCV. Under eighty, the cells are small: microcytic. Over one hundred, they're big: macrocytic. Between eighty and one hundred, the size is normal. So this is normocytic anemia. The size is not the problem. The number is."),
("tub","a","Now you need only one question. Think of a bathtub. The water is too low. Why? Maybe the tap is too weak. Or maybe there's a hole. The tap is the bone marrow: it doesn't make enough. The hole is a loss: cells are destroyed, or the patient bleeds. How do you find out? Look at the tap. And that means: look at Retta."),
("ret","a","Retta has just left the bone marrow. She's a bit bigger than the others, and a bit blue. She has no nucleus. The blue comes from old RNA. With it, she still makes some hemoglobin, for about one day. Then the RNA is used up, and she becomes a normal red cell."),
("ret","b","A red cell lives about one hundred twenty days. So every day, about one percent must be replaced. That's why one to two percent of the red cells are reticulocytes. And when the blood gets low? A healthy marrow works harder, and the number goes above three percent."),
("trap","a","But be careful. This number can lie. Take one hundred red cells. Two are reticulocytes. That's two percent. Now, sixty old cells disappear. Two reticulocytes are still two. But two out of forty is five percent! It looks like the marrow works hard. But it made nothing new."),
("trap","b","So we correct the number. Take the count, times the hematocrit, divided by forty-five, a normal hematocrit. Here: five percent, times eighteen, divided by forty-five. That's two percent. Above three, the marrow answers well: think of destruction, or bleeding. Below three, the answer is too weak: think of underproduction."),
("ck1","a","Quick check. The reticulocyte count is nine percent. The hematocrit is twenty. What is the corrected count?"),
("ck1","b","Four percent. Nine times twenty, divided by forty-five. The marrow works well, so the cells are being lost."),
("two","a","So the marrow works, and nobody is bleeding, but the cells still disappear. Then somebody destroys them. This is hemolysis. And there are two crime scenes. One: outside the vessels, inside a hungry macrophage. This is extravascular. Two: right inside the vessel. This is intravascular."),
("ext","a","Scene one: the spleen. A macrophage eats the red cell and takes it apart. Globin becomes amino acids. The heme is opened, and the iron is saved. What is left is protoporphyrin. It becomes unconjugated bilirubin. It's yellow, and it doesn't dissolve in water. So it rides on albumin, to the liver."),
("ext","b","The liver conjugates it, and sends it into the bile. Imagine the liver can handle eight every second. On a normal day, four arrive. Easy. But now the spleen sends sixteen. The liver is full. The rest stays in the blood, and the eyes turn yellow. This is jaundice. And the bile carries so much pigment that dark stones can form."),
("clue","a","So, what do you find? A big spleen, because it works overtime. Yellow eyes, from unconjugated bilirubin. Pigment stones in the gallbladder. And a busy marrow, with a corrected count above three."),
("ck2","a","Quick check. The spleen eats too many red cells, and the patient turns yellow. Which bilirubin is high in his blood?"),
("ck2","b","The unconjugated one. The liver can't conjugate it fast enough."),
("int","a","Scene two: inside the vessel. The red cell bursts, and its hemoglobin spills into the plasma. The first helper is haptoglobin. It grabs the free hemoglobin and carries it away, so the iron isn't lost. That's why free haptoglobin falls very early."),
("int","b","But there's only a little haptoglobin. When it's used up, free hemoglobin stays in the blood. This is hemoglobinemia. Then it passes into the urine, and the urine turns red or brown. This is hemoglobinuria. Under the microscope, that urine has almost no red cells."),
("late","a","And there's one late clue. The cells of the kidney tubule take in some of the hemoglobin. They keep the iron as hemosiderin. Days later, these cells fall off, into the urine. This is hemosiderinuria. The color is normal again. But the iron still tells the story."),
("cmp","a","Now put them side by side. Outside the vessel: big spleen, jaundice, and stones. Inside the vessel: free hemoglobin, dark urine, and later, iron in the urine. Haptoglobin is very low here. It can fall in the other type too. So the urine helps you more."),
("ck3","a","Quick check. A patient had red-brown urine a week ago, from hemolysis. Now the color is normal. What can you still find in his urine?"),
("ck3","b","Hemosiderin. The iron leaves with the old tubule cells."),
("case1","a","Now, three patients. Case one. A man of nineteen is tired, and his eyes are yellow. His spleen is big. His mother lost her gallbladder at twenty-five. The MCV is ninety. The corrected reticulocyte count is seven percent. Where are his red cells destroyed?"),
("case1","b","In the macrophages of the spleen. Big spleen, jaundice, and stones in the family."),
("case2","a","Case two. A woman gets a blood transfusion. Within minutes, she has fever, pain in her side, and red-brown urine. Her plasma is pink. You stop the transfusion at once. Which protein in her blood is now almost zero?"),
("case2","b","Haptoglobin. Her red cells burst inside the vessels, and all the haptoglobin is used up."),
("case3","a","Case three. A man of seventy has kidney disease, and he's tired. The MCV is eighty-eight. The hematocrit is twenty-eight. Reticulocytes, one point two percent. Bilirubin and haptoglobin are normal. Why is he anemic?"),
("case3","b","The tap is weak. Corrected, his count is under one percent. The sick kidney makes too little erythropoietin."),
("end","a","So: normal size, too few cells. Count the reticulocytes, and correct them. Above three: loss. Below three: underproduction. Outside the vessel: spleen, jaundice, stones. Inside: free hemoglobin, dark urine, and iron, days later."),
("end","b","This is MedPath Academy. Retta is a grown red cell now. But some of her sisters come out far too small. Next: microcytic anemia."),
]
SAY=[("MCV","M C V"),("RNA","R N A"),("MedPath","Med Path")]
IPA={"retta":"ɹˈɛtə","reticulocyte":"ɹᵻtˈɪkjəloʊsˌaɪt","reticulocytes":"ɹᵻtˈɪkjəloʊsˌaɪts","normocytic":"nˌɔːɹmoʊsˈɪɾɪk","microcytic":"mˌaɪkɹoʊsˈɪɾɪk","macrocytic":"mˌækɹoʊsˈɪɾɪk","hematocrit":"hᵻmˈæɾəkɹɪt","hemolysis":"hᵻmˈɑːləsɪs","extravascular":"ˌɛkstɹəvˈæskjələɹ","intravascular":"ˌɪntɹəvˈæskjələɹ","globin":"ɡlˈoʊbɪn","heme":"hˈiːm","protoporphyrin":"pɹˌoʊɾoʊpˈɔːɹfəɹɪn","bilirubin":"bˌɪlɪɹˈuːbɪn","unconjugated":"ʌnkˈɑːndʒəɡˌeɪɾᵻd","conjugates":"kˈɑːndʒəɡˌeɪts","conjugate":"kˈɑːndʒəɡˌeɪt","albumin":"ælbjˈuːmɪn","haptoglobin":"hˌæptoʊɡlˈoʊbɪn","hemoglobinemia":"hˌiːməɡlˌoʊbɪnˈiːmiə","hemoglobinuria":"hˌiːməɡlˌoʊbɪnˈʊɹiə","hemosiderin":"hˌiːmoʊsˈɪdɚɹɪn","hemosiderinuria":"hˌiːmoʊsˌɪdɚɹɪnˈʊɹiə","erythropoietin":"ᵻɹˌɪθɹoʊpˈɔɪətɪn","anemic":"ənˈiːmɪk","jaundice":"dʒˈɔːndɪs","tubule":"tˈuːbjuːl"}
MED=1
KEY=0
BPM=92
POPS=[("size","a",.22),("size","a",.42),("size","a",.62),("clue","a",.1),("clue","a",.33),("clue","a",.55),("clue","a",.75)]
HITS=[("hook","a",.55),("trap","a",.5),("int","a",.14),("ext","b",.45)]
