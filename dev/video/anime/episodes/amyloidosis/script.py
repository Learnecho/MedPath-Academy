# (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","This kidney is leaking. This heart is stiff. This tongue is too big. Three organs, but only one cause."),
("hook","b","It's not a germ. It's not a poison. It's a protein that folded the wrong way."),
("meet","a","Meet Ori. He's a protein. Proteins are like origami: one long strip, folded into one exact shape. The shape does the job."),
("meet","b","But sometimes, the strip folds wrong. It becomes flat, and sticky. Flat sheets stack on flat sheets. These are beta-pleated sheets, and the stack is called amyloid."),
("meet","c","The stacks grow into long fibers, and the body can't break them down. They sit outside the cells, press on them, and make the tissue stiff."),
("name","a","Many different proteins can do this. So always ask one question: which protein folded wrong? The name starts with A, for amyloid. Then comes the protein."),
("see","a","How do you find it? On a normal slide, amyloid is smooth, glassy, and pink. But many things are pink. So add a dye, called Congo red. Now switch on polarized light."),
("see","b","Apple green! This is apple-green birefringence, the classic proof of amyloid. It happens because the dye lines up along the stacked sheets."),
("ck1","a","Quick check. The slide is stained with Congo red, and you switch on polarized light. Which color proves amyloid?"),
("ck1","b","Apple green. In normal light, the same spot looks red."),
("two","a","Next question: one organ, or many? If the protein travels in the blood, it can land almost anywhere. That's systemic. If it's made and left in one place, that's localized."),
("al","a","Systemic, type one: AL. The L is for light chain. A clone of plasma cells makes too much of one antibody, and the extra light chains spill out. Think of multiple myeloma."),
("al","b","In the blood, you may find an M protein. In the urine, Bence Jones protein. Some light chains fold wrong, and become AL amyloid. It's also called primary amyloidosis."),
("aa","a","Systemic, type two: AA. This is Liv, a liver cell. When there is inflammation, she makes serum amyloid A, or SAA. For a few days, that's fine. But over many years, some of it folds wrong. This is secondary amyloidosis."),
("aa","b","So think of long inflammation: rheumatoid arthritis, inflammatory bowel disease, ankylosing spondylitis, tuberculosis, bone infection, and some cancers, like kidney cancer."),
("fmf","a","One special cause is familial Mediterranean fever. It's autosomal recessive, and neutrophils are activated too easily. Attacks of fever come with pain in the belly, the chest, or a joint. It can look just like appendicitis."),
("fmf","b","Every attack pushes SAA up. After years, AA amyloid fills the kidneys. Daily colchicine prevents the attacks, and protects the kidneys."),
("org","a","So what does systemic amyloid do? It hits the kidney most often. The filter leaks protein into the urine. This is nephrotic syndrome."),
("org","b","In the heart, the muscle gets stiff. It can't relax, so it can't fill. That's a restrictive cardiomyopathy. The heart rhythm can fail too."),
("org","c","More clues: a big tongue, a big liver and spleen, poor absorption in the gut, bruises around the eyes, and carpal tunnel syndrome."),
("ck2","a","Quick check. A woman has had rheumatoid arthritis for twenty years. Now a lot of protein leaks into her urine. Which type of amyloid do you suspect?"),
("ck2","b","AA. Years of inflammation mean years of serum amyloid A."),
("dx","a","To prove it, you need tissue. But you don't have to start with the heart or the kidney. The fat under the belly skin is easy to reach. So is the rectum. Stain it with Congo red, and then find out which protein it is."),
("dx","b","Amyloid that is already there is very hard to remove. So treat the source: the plasma cells, or the inflammation. An organ with severe damage may need a transplant."),
("ttr","a","Other amyloids stay in one organ. First, the heart. Transthyretin carries thyroid hormone and vitamin A. In old age, the normal protein can settle in the heart, often without symptoms. This is senile cardiac amyloidosis, also called wild type."),
("ttr","b","But if the gene is mutated, the heart can get very stiff. That's familial amyloid cardiomyopathy. About one in twenty-five African Americans carries one of these mutations. Tafamidis helps the protein keep its shape."),
("loc","a","In type two diabetes, it's the pancreas. Beta cells release amylin together with insulin, and amylin deposits in the islets."),
("loc","b","In Alzheimer disease, it's the brain. A beta builds plaques. It is cut from a protein called APP, and the APP gene is on chromosome twenty-one. People with Down syndrome have three copies, so the plaques come early, often by the age of forty."),
("loc","c","After years of dialysis, it's the joints. Beta-two microglobulin is not removed well by the machine. It builds up in joints and tendons, and in the carpal tunnel."),
("loc","d","And in medullary thyroid cancer, it's the tumor itself. The tumor cells make calcitonin, and calcitonin becomes amyloid."),
("ck3","a","Quick check. A man has been on dialysis for twelve years. His shoulders hurt, and his hands go numb at night. Which protein has built up?"),
("ck3","b","Beta-two microglobulin. Dialysis doesn't remove it well, so it settles in the joints and the carpal tunnel."),
("case1","a","Now, three patients. Case one. A man has swollen legs, heavy protein in his urine, and a tongue with tooth marks. His blood shows a monoclonal spike. His fat biopsy turns apple green. What is the amyloid made of?"),
("case1","b","Light chains. A monoclonal spike means one clone of plasma cells. This is AL amyloid."),
("case2","a","Case two. Since childhood, a man of Armenian family has had attacks of fever and belly pain. Twice, surgeons removed nothing, because his appendix was normal. Now protein leaks into his urine. What is in his kidneys?"),
("case2","b","AA amyloid. This is familial Mediterranean fever, and every attack raised his SAA."),
("case3","a","Case three. An older African American man is short of breath. His heart walls are thick, and they don't fill well, but they still squeeze. There is no monoclonal protein. A gene test shows a transthyretin mutation. What is the diagnosis?"),
("case3","b","Familial amyloid cardiomyopathy. The heart is stiff, not weak. That's restrictive."),
("end","a","So first, prove it: Congo red, apple green. Then ask, which protein? Light chains, AL. Long inflammation, AA. Heart, transthyretin. Islets, amylin. Brain, A beta. Dialysis, beta-two microglobulin. Thyroid tumor, calcitonin."),
("end","b","This is MedPath Academy. Next: acute inflammation. Who rings the alarm?"),
]
SAY=[("Ori","Oree"),("A beta","abeta")]
IPA={"AA":"ˌeɪ ˈeɪ","SAA":"ˌɛs ˌeɪ ˈeɪ","AL":"ˌeɪ ˈɛl","APP":"ˌeɪ pˌiː pˈiː","abeta":"ˌeɪ bˈeɪɾə","medullary":"mˈɛdəlˌɛɹi"}
MED=1
KEY=2
BPM=80
POPS=[("meet","a",.05),("al","a",.25),("aa","a",.25),("name","a",.7),("loc","a",.1),("loc","b",.1),("loc","c",.15),("loc","d",.1)]
HITS=[("hook","a",.02),("hook","a",.25),("hook","a",.5),("meet","b",.35),("see","b",.02),("org","b",.1)]
