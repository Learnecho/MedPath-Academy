# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","A man is confused. His sodium is very low. But his brain is healthy. The real problem is hiding in his lung."),
("hook","b","A tumor can hurt you where it grows. But it can also send trouble by mail, to places far away."),
("hook","c","This is Sera, a drop of blood. She goes everywhere, and she sees everything. Tonight, she reads the clues that tumors leave behind."),
("four","a","A tumor makes people ill in four ways. It hurts the place where it grows. It hurts the whole body. It sends false signals, far away. And it spreads."),
("four","b","But size is not the main thing. A small tumor on the bile duct shows itself early. A big tumor in a quiet place can hide for years. Some are found only by chance, or by screening."),
("loc","a","First, the place where it grows. Think of a pipe. A colon cancer narrows the bowel. A tumor in the head of the pancreas blocks the bile duct, and the skin turns yellow, without pain. A lung tumor blocks an airway. Behind it, the lung collapses, or gets infected."),
("loc","b","Next, bleeding. A colon cancer bleeds slowly, and causes iron deficiency anemia. A bladder tumor puts blood in the urine. A lung tumor makes the patient cough blood. Tumors can also make a hole in an organ, or block the lymph, so that fluid collects."),
("loc","c","And where a tumor lands, it destroys. Bones break. In the brain, the pressure goes up, and seizures start. And a bone marrow full of tumor can't make blood cells. The place writes the symptoms."),
("sys","a","Second, the whole body. Cachexia is the wasting of cancer. Muscle and fat melt away. And it's not simple hunger. Cytokines, like TNF, interleukin one, and interleukin six, order the body to break itself down. So food alone can't fix it."),
("sys","b","The same cytokines cause fever. They also make the liver send hepcidin, which locks the iron away. That gives anemia. And the blood clots too easily. Sometimes, a clot in the leg is the first sign of a hidden cancer."),
("ck1","a","Quick check. A patient with advanced cancer loses muscle and fat, even with good food. What drives this?"),
("ck1","b","Cytokines, like TNF and interleukin six. The body is breaking itself down."),
("para","a","Third, the false signals: paraneoplastic syndromes. They don't come from the mass, or from its spread. The tumor sends hormones, or it confuses the immune system. This can be the very first clue. It can look like metastasis. And it often gets better when the tumor is treated."),
("small","a","Meet the worst sender: small cell lung cancer. Letter one: ADH. The kidney keeps too much water. The blood is diluted, and the sodium falls. The urine stays concentrated. That's SIADH. When the sodium is very low, the patient gets confused."),
("small","b","Letter two: ACTH. The adrenal glands make too much cortisol. This is Cushing syndrome. The muscles are weak, the sugar is high, and the potassium is low."),
("small","c","Number three: antibodies attack the calcium channels on the nerve endings. That's Lambert-Eaton syndrome. The legs are weak. But with effort, they get stronger for a short time. In myasthenia gravis, it's the opposite."),
("squam","a","Next sender: squamous cell lung cancer. It sends a copy of parathyroid hormone, called PTHrP. Bone breaks down, the kidney keeps calcium, and the calcium goes up. So the real parathyroid hormone goes down. High calcium, low PTH."),
("ck2","a","Quick check. A lung mass. The calcium is high, and the real parathyroid hormone is low. What does the tumor send?"),
("ck2","b","PTHrP, the copy. Think of squamous cell cancer."),
("skin","a","Now look at the skin. Dark, velvety skin in the armpit is acanthosis nigricans. It's often harmless. But if it comes suddenly in an older adult, think of stomach cancer. Round fingertips, called clubbing: think of the lung. And in an adult, a purple rash on the eyelids with weak muscles is dermatomyositis. Look for a cancer."),
("skin","b","And here's a strange one. Painful clots in the veins of the skin, today here, next week there. This is Trousseau syndrome. Think of pancreatic cancer."),
("mark","a","Now the blood tests. Tumor markers are substances that some tumors put into the blood. But most of them can't prove a cancer. Other things raise them too. So what are they good for? To follow a known cancer. Measure before treatment, and then watch the line. If it climbs again, think of recurrence."),
("mark","b","CEA: colon. But smoking raises it too. CA 19-9: pancreas. But a blocked bile duct raises it too. CA 125: ovary. But so do endometriosis, and pregnancy. CA 15-3: breast."),
("mark","c","AFP: liver cancer, and yolk sac tumor. Beta-hCG: choriocarcinoma, and also every pregnancy. PSA: prostate. But a big, or inflamed, prostate raises it too. Calcitonin: medullary thyroid cancer."),
("ck3","a","Quick check. What are most tumor markers best for?"),
("ck3","b","To follow a known cancer. One single value proves nothing."),
("grade","a","Two words that everybody mixes up. Grade is how the cells look. If they look almost normal, that's low grade. If they look wild, with many mitoses, that's high grade. Stage is something else. Stage is how far the cancer has gone."),
("grade","b","Stage uses three letters. T, the tumor: how big, and how deep? N, the lymph nodes: none, few, or many? M, metastasis: yes, or no? In most solid tumors, a distant metastasis means stage four. And stage usually predicts survival better than grade."),
("grade","c","Stage can be clinical, from scans. Or pathologic, from the removed tissue, and that is more exact. And if the sentinel node is clean, the other nodes can often stay."),
("scr","a","Screening means testing healthy people. Mammography for the breast. Pap and HPV tests for the cervix. Tests for the colon. And low-dose CT for heavy smokers. But there are three traps."),
("scr","b","Trap one: lead-time bias. Two people reach the last station at the same time. One just got on the train earlier. So survival looks longer, but nobody lived longer. Trap two: length bias. Screening finds mostly slow tumors, because they wait for years. Trap three: overdiagnosis. It finds cancers that would never hurt anyone. So ask only one question: do fewer people die?"),
("prog","a","What predicts the future? First, the stage. Then the biology: the grade, hormone receptors, HER2, EGFR, and ALK. And then the patient: strength, weight loss, and other illnesses. And remember: a survival number describes a group, not the person in front of you."),
("case1","a","Now, three patients. Case one. A heavy smoker is confused. His sodium is one hundred twelve. His urine is concentrated. A scan shows a big mass in the middle of his chest. Which hormone does the tumor make?"),
("case1","b","ADH. This is SIADH, from small cell lung cancer. He's the man from the beginning."),
("case2","a","Case two. A smoker can hardly climb the stairs. But after a few steps, it gets easier. His mouth is dry, and his reflexes are weak. There's a mass near his lung. What do the antibodies attack?"),
("case2","b","Calcium channels on the nerve endings. This is Lambert-Eaton syndrome."),
("case3","a","Case three. A woman had surgery for colon cancer a year ago. She feels well, and she doesn't smoke. But her CEA has gone up, three times in a row. What does it suggest?"),
("case3","b","The cancer is probably back. Now she needs scans, to find it early."),
("end","a","So, four ways: the place, the whole body, the false signals, and the spread. Small cell sends ADH and ACTH. Squamous sends PTHrP. Markers follow, they don't prove. Grade is looks. Stage is distance."),
("end","b","This is MedPath Academy. Next: you cut your finger. Who stops the bleeding?"),
]
SAY=[("SIADH","S I A D H"),("ADH","A D H"),("ACTH","A C T H"),("PTHrP","P T H R P"),("PTH","P T H"),("TNF","T N F"),("CEA","C E A"),("CA 19-9","C A nineteen nine"),("CA 125","C A one twenty-five"),("CA 15-3","C A fifteen three"),("AFP","A F P"),("hCG","H C G"),("PSA","P S A"),("HPV","H P V"),("CT","C T"),("HER2","her two"),("EGFR","E G F R"),("ALK","alk")]
IPA={"sera":"sˈɛɹə","cachexia":"kəkˈɛksiə","cytokines":"sˈaɪtoʊkˌaɪnz","interleukin":"ˌɪntɚlˈuːkɪn","hepcidin":"hˈɛpsɪdɪn","paraneoplastic":"pˌæɹəniːoʊplˈæstɪk","lambert-eaton":"lˈæmbɚt ˈiːʔn̩","myasthenia":"mˌaɪəsθˈiːniə","gravis":"ɡɹˈævɪs","squamous":"skwˈeɪməs","parathyroid":"pˌæɹəθˈaɪɹɔɪd","acanthosis":"ˌækənθˈoʊsɪs","nigricans":"nˈɪɡɹɪkˌænz","dermatomyositis":"dˌɜːmətoʊmˌaɪəsˈaɪɾɪs","trousseau":"tɹuːsˈoʊ","endometriosis":"ˌɛndoʊmˌiːtɹiˈoʊsɪs","choriocarcinoma":"kˌɔːɹioʊkˌɑːɹsɪnˈoʊmə","medullary":"mˈɛdəlˌɛɹi","mitoses":"maɪtˈoʊsiːz","mammography":"mæmˈɑːɡɹəfi","metastasis":"mətˈæstəsɪs","cushing":"kˈʊʃɪŋ","alk":"ˈælk","overdiagnosis":"ˌoʊvɚdˌaɪəɡnˈoʊsɪs","adrenal":"ədɹˈiːnəl","cortisol":"kˈɔːɹtɪsˌɔːl"}
MED=1
KEY=3
BPM=92
POPS=[("four","a",.25),("four","a",.45),("four","a",.62),("four","a",.88),("small","a",.2),("small","b",.03),("small","c",.03),("grade","b",.15),("grade","b",.35),("grade","b",.52)]
HITS=[("hook","a",.02),("hook","a",.75),("squam","a",.05),("scr","b",.02),("scr","b",.45),("scr","b",.68)]
