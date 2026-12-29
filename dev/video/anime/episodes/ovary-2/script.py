# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A dancer of nineteen. In the middle of a jump, there's a terrible pain, low on the right side, and she vomits. The ultrasound shows a big ball in her ovary. The surgeon opens it, and finds hair, grease, and a tooth! How does a tooth get into an ovary?"),
("hook","b","Ask Zaza. She's a germ cell: she can become an egg. And germ cells are magicians. From one single cell, they can make a whole human being: skin, hair, bone, and brain. So when a germ cell grows without a plan, you can find all of that in a tumor. Germ cell tumors come mostly in girls and young women. And many of them send a signal into the blood: a marker."),
("ter","a","The most common one is the mature teratoma, also called a dermoid cyst. Mature means: finished tissue. Skin, hair, grease, cartilage, and teeth. It's benign. But it's heavy, and it hangs on a stalk. So it can twist: that's torsion. First, the veins close, and the ovary swells. Then the artery closes, and the ovary dies. That's an emergency! Operate fast, untwist it, and you can often save the ovary. And rarely, there's brain tissue inside. Then antibodies can attack the real brain."),
("imm","a","But if the tissue isn't finished, it's an immature teratoma. Under the microscope, look for baby tissue, above all, baby brain. The more you find, the higher the grade. This one is malignant, and it grows in girls and very young women."),
("dys","a","Some germ cells stay germ cells. That's the dysgerminoma. Big, clear cells, with the nucleus in the middle, like fried eggs, and lymphocytes in between. It's the most common malignant germ cell tumor, and it's the twin of the seminoma in the testis. LDH is often high. And the good news: treatment works very well."),
("yolk","a","The next one grows fast, in children and young women: the yolk sac tumor. It makes AFP, just like the yolk sac of an embryo. And look for this picture: a small vessel in the middle, with a coat of tumor cells, inside a little room. It's called a Schiller-Duval body, and it looks a bit like a glomerulus. When the chemotherapy works, AFP falls."),
("cho","a","And the wildest one is choriocarcinoma. It plays placenta. So it makes hCG, and the pregnancy test is positive, without any pregnancy. And like a placenta, it digs into blood vessels. So it bleeds, and very early, it flies to the lungs and the brain. If it comes after a pregnancy, chemotherapy cures most women. If it starts in the ovary itself, it's harder to treat."),
("ck1","a","Quick check. A girl of sixteen has a tumor in one ovary, and it grows fast. AFP is very high. What is it?"),
("ck1","b","A yolk sac tumor. AFP is its signal."),
("gran","a","Now, the helpers around the egg. They make hormones, so their tumors do that, too. A granulosa cell tumor makes estrogen, far too much. And what you see depends on the age. A little girl goes through puberty much too early. An older woman bleeds again, after menopause, because estrogen thickens the lining of her uterus. So check the uterus, too!"),
("gran","b","Under the microscope, small rings of cells around a pink drop: Call-Exner bodies. And the nuclei have a groove, like coffee beans. The marker is inhibin. Most are found early, and the outlook is good. But never stop checking. It can come back after twenty years!"),
("ley","a","The opposite is the Sertoli-Leydig cell tumor. It makes testosterone. The periods stop. Then comes hair on the chin, acne, a deep voice, and more muscle. And it goes fast, within months. That's the big difference from PCOS, where it takes years."),
("fib","a","And here's a great actor: the fibroma. It's a hard, white ball of fibers, it makes no hormones, and it's benign. But sometimes, fluid fills the belly, and fluid fills the chest, usually on the right. It looks like the worst cancer! Then you take out the ball, and all the fluid disappears. That's Meigs syndrome."),
("kru","a","And the last one isn't from here at all. Both ovaries are big and solid. The cells are full of slime, and it pushes the nucleus to the edge, like a ring with a stone. Those are signet ring cells. This is a Krukenberg tumor: a metastasis, and usually, it came from the stomach. So don't stop at the ovary. Find the first tumor!"),
("ck2","a","Quick check. A woman of sixty bleeds after menopause. There's a lump in one ovary, and inhibin is high. What is it?"),
("ck2","b","A granulosa cell tumor. It makes estrogen."),
("ck3","a","Quick check. Fluid in the belly. Fluid around the right lung. And a hard, benign ball in the ovary. What happens after you take out the ball?"),
("ck3","b","The fluid disappears. It's Meigs syndrome."),
("case1","a","Three patients. Case one. A woman of twenty-four. In four months, her periods stopped, her voice got deep, and hair grew on her chin. Testosterone is very high. What is it?"),
("case1","b","A Sertoli-Leydig cell tumor. It was fast."),
("case2","a","Case two. A woman of fifty-five loses weight, and she's full after a few bites. Both ovaries are big and solid. The biopsy shows signet ring cells. Where do you look next?"),
("case2","b","In the stomach. It's a Krukenberg tumor."),
("case3","a","Case three. A woman of twenty-two has sudden pain on one side, and she vomits. The ultrasound shows a cyst with fat and a tooth, and hardly any blood flow. What now?"),
("case3","b","Operate now. The ovary is twisted."),
("end","a","So, Zaza's list. Hair and teeth: mature teratoma. Fried eggs: dysgerminoma, LDH. AFP: yolk sac tumor. hCG: choriocarcinoma. Estrogen and inhibin: granulosa cell tumor. Deep voice in months: Sertoli-Leydig. And signet rings on both sides: look in the stomach."),
("end","b","This is MedPath Academy. Our dancer was lucky. The surgeon untwisted the ovary, and it turned pink again. So: sudden pain on one side can't wait. Next: the placenta."),
]
SAY=[("MedPath","Med Path"),("PCOS","P C O S"),("AFP","A F P"),("LDH","L D H"),("hCG","H C G")]
IPA={"zaza":"zˈɑːzɑː","teratoma":"tˌɛɹətˈoʊmə","dermoid":"dˈɜːmɔɪd","torsion":"tˈɔːɹʃən","dysgerminoma":"dˌɪsdʒɜːmɪnˈoʊmə","seminoma":"sˌɛmɪnˈoʊmə","lymphocytes":"lˈɪmfəsˌaɪts","yolk":"jˈoʊk","schiller-duval":"ʃˈɪlɚ duːvˈæl","glomerulus":"ɡloʊmˈɛɹjʊləs","choriocarcinoma":"kˌoːɹioʊkˌɑːɹsɪnˈoʊmə","placenta":"pləsˈɛntə","granulosa":"ɡɹˌænjʊlˈoʊsə","estrogen":"ˈɛstɹədʒən","call-exner":"kˈɔːl ˈɛksnɚ","inhibin":"ɪnhˈɪbɪn","sertoli-leydig":"sɚtˈoʊli lˈaɪdɪɡ","testosterone":"tɛstˈɑːstəɹˌoʊn","fibroma":"faɪbɹˈoʊmə","meigs":"mˈɛɡz","krukenberg":"kɹˈuːkənbˌɜːɡ","signet":"sˈɪɡnɪt","metastasis":"mətˈæstəsɪs","menopause":"mˈɛnəpˌɔːz","biopsy":"bˈaɪɑːpsi","testis":"tˈɛstɪs","embryo":"ˈɛmbɹioʊ","acne":"ˈækni"}
MED=1
KEY=4
BPM=94
POPS=[("hook","b",.35),("hook","b",.4),("hook","b",.45),("ter","a",.2),("gran","a",.55)]
HITS=[("hook","a",.88),("ter","a",.62)]
