# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Day three. The battle is almost quiet. Neo and the other neutrophils came first, and fought hard. Now they are dying."),
("hook","b","And somebody big is coming. He eats the dead. Then he has to choose: heal, fight on, build a wall, or start a long war."),
("hook","c","One cell. Four roads. If he can't finish the job, a small infection can last for months."),
("clock","a","First, the clock. Fluid leaks out within minutes. Neutrophils peak in the first day. And two to three days after the start, the macrophages peak."),
("clock","b","Meet Inspector Mac. He is a macrophage. But he didn't start like this. In the blood, he was smaller and rounder, and he had another name: monocyte. In the tissue, he grew up."),
("exit","a","How did he get out of the blood? By the same steps as Neo. Selectins slow him down, so he rolls. Integrins hold him tight. He squeezes out between the cells. Then he follows chemical signals to the fight."),
("eat","a","Now he eats. He reaches around the germ, and pulls it in. The germ sits in a bubble. The bubble joins a lysosome, a bag full of enzymes. And the enzymes take the germ apart."),
("eat","b","Neo works for a day or two, and then he dies. Mac can stay for weeks, even months. So he has time to clean up. And he has a bigger job: he decides what happens next."),
("ck1","a","Quick check. Before he entered the tissue, Mac traveled in the blood. What is that cell called?"),
("ck1","b","A monocyte. In the blood, monocyte. In the tissue, macrophage."),
("roads","a","Here are the four roads. One: stop, and heal. Two: call more neutrophils. Three: build a wall. Four: call the lymphocytes. Mac gives the orders with small signals, called cytokines."),
("roads","b","How can you remember them? Ask what a good inspector would ask. Is the enemy gone? If not, can more neutrophils finish it? If not, can we lock it in? And if it still won't leave, who else can help?"),
("heal","a","Road one: resolution. The enemy is gone. So Mac releases IL-10 and TGF beta. Think of them as the brakes. The alarm gets quiet."),
("heal","b","The old neutrophils switch themselves off. That's apoptosis. Mac eats them before they can burst and hurt the tissue. And the extra fluid drains away through the lymph vessels."),
("heal","c","Then the tissue is repaired. If the cells can divide, and their frame is still there, the same tissue grows back. If not, the gap is filled with a scar."),
("more","a","Road two: keep fighting. Some germs are still alive. So Mac releases IL-8. It's a strong call for neutrophils, and a fresh team comes in from the blood. Acute inflammation continues."),
("ck2","a","Quick check. Mac wants to switch the inflammation off. Which two signals does he send?"),
("ck2","b","IL-10 and TGF beta. IL-8 does the opposite. It calls more neutrophils."),
("abs","a","Road three: the abscess. Think of Staphylococcus aureus in the skin. Neutrophils pour in, and their enzymes melt the tissue. The thick mix is pus: dead neutrophils, melted tissue, and bacteria."),
("abs","b","Mac can't clear it. So he sends growth factors to the fibroblasts, the builders of the body. They put a wall of fibrous tissue around the pus. That's an abscess."),
("abs","c","The wall keeps the germs in. But it also keeps the medicine out. There is no blood flow inside the pus, so antibiotics can't get in well. That's why most abscesses have to be opened and drained."),
("ck3","a","Quick check. A patient has an abscess. Why do antibiotics alone often fail?"),
("ck3","b","They can't get in well. The wall blocks them, and pus has no blood flow. So drain it."),
("chr","a","Road four: the long war. The enemy won't leave. So Mac cuts it into pieces, and holds up one piece on a plate. The plate is MHC class two. And the CD4 helper T cell comes to read it."),
("chr","b","Now the helper T cell sends its own cytokines. Lymphocytes and plasma cells move in. Often, scar tissue and new blood vessels come too. This is chronic inflammation."),
("scope","a","So look at the cells, and you can tell where you are. Neutrophils and fluid: acute. A pool of pus with a wall: abscess. Lymphocytes and plasma cells: chronic."),
("case1","a","Now, three patients. Case one. A man has a hot, painful lump on his thigh. It has grown for five days, and antibiotic pills didn't help. Ultrasound shows fluid with a thick rim. What is the best next step?"),
("case1","b","Open it and drain it. This is an abscess, and the wall keeps the medicine out."),
("case2","a","Case two. A woman is in the hospital with pneumonia. On day one, her sample was full of neutrophils. Today is day three. Now it's full of big cells, stuffed with debris. Which cells are these?"),
("case2","b","Macrophages. They come from blood monocytes, and they peak at two to three days."),
("case3","a","Case three. A man broke his shin bone. Three months later, the wound still drains. A biopsy shows lymphocytes, plasma cells, scar tissue, and new blood vessels. What kind of inflammation is this now?"),
("case3","b","Chronic inflammation. The trigger stayed, so the helper T cells took over."),
("end","a","So, Mac arrives at two to three days. IL-10 and TGF beta: heal. IL-8: more neutrophils. Growth factors: a wall around the pus. And a piece on MHC class two: the long war."),
("end","b","This is MedPath Academy. Next: chronic inflammation. What happens when the war doesn't end?"),
]
SAY=[("IL-10","I L ten"),("IL-8","I L eight"),("TGF beta","T G F beta"),("MHC","M H C"),("CD4","C D four")]
IPA={"monocyte":"mˈɑːnəsˌaɪt","monocytes":"mˈɑːnəsˌaɪts","cytokines":"sˈaɪɾəkˌaɪnz","selectins":"səlˈɛktɪnz","integrins":"ˈɪntəɡɹɪnz","lysosome":"lˈaɪsəsˌoʊm","staphylococcus":"stˌæfɪləkˈɑːkəs","aureus":"ˈɔːɹiəs","fibroblasts":"fˈaɪbɹəblˌæsts","abscess":"ˈæbsɛs","abscesses":"ˈæbsɛsᵻz"}
MED=1
KEY=-5
BPM=92
POPS=[("roads","a",.12),("roads","a",.25),("roads","a",.4),("roads","a",.52),("clock","b",.03),("scope","a",.3),("scope","a",.55),("scope","a",.8)]
HITS=[("hook","a",.02),("hook","b",.05),("hook","b",.45),("hook","c",.02),("abs","b",.3),("chr","a",.05)]
