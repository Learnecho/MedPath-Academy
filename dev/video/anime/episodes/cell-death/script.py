# Part 1 of cell death: necrosis. (scene, beat, caption text). Scenes named ck* / case* get a 5 s countdown after beat a.
S=[
("hook","a","Six organs. Six dead tissues. Something killed them all. But each one died in its own way."),
("hook","b","One left ghosts. One turned to liquid. One turned to cheese. One turned to soap."),
("hook","c","Learn to read the clue, and you can name the killer."),
("meet","a","This is Inspector Mac. He's a macrophage. When cells die, he comes to look. Then he cleans up."),
("meet","b","His first question is always the same. Was it an accident, or a plan? Necrosis is an accident. Many cells swell, burst, and spill. That brings inflammation."),
("meet","c","Apoptosis is a plan. One cell shrinks, and packs itself away, with no inflammation. We'll meet it in part two."),
("nuc","a","First, is the cell really dead? Look at the nucleus. It goes in three steps. It shrinks and turns dark: pyknosis. It breaks into pieces: karyorrhexis. Then it fades away: karyolysis."),
("nuc","b","Shrink, shatter, vanish. The cytoplasm also turns a deeper pink, because its proteins have lost their shape."),
("ck1","a","Quick check. A dead cell's nucleus has just broken into pieces. What is this step called?"),
("ck1","b","Karyorrhexis. The order is shrink, shatter, vanish."),
("coag","a","Scene one: a kidney. A clot blocked its artery. The cells are dead, but you can still see their shape. Only the nuclei are gone. These are ghost cells."),
("coag","b","Why? The proteins set, like the white of a boiled egg. So the tissue stays firm. This is coagulative necrosis. It's what ischemia does in every organ, except the brain."),
("coag","c","Arteries branch like a tree. Block one branch, and everything it feeds dies. That makes a wedge. The point is at the blockage, and the wide side is at the surface."),
("infarct","a","What color is the wedge? In the heart, the kidney, and the spleen, no blood comes back. So the infarct is pale."),
("infarct","b","A red infarct needs blood that returns, and loose tissue to soak it up. Think of the lung, with its two blood supplies, the small bowel, a twisted testis or ovary, or any artery that opens again."),
("liq","a","Scene two: a brain, after a stroke. No ghosts here. Only liquid. Microglia, the brain's own immune cells, released their enzymes, and dissolved the dead tissue. Weeks later, a cyst is left."),
("liq","b","This is liquefactive necrosis. You also find it in an abscess, where neutrophil enzymes make pus. And in acute pancreatitis, where the pancreas digests itself."),
("gang","a","Scene three: a foot. The patient has diabetes, and narrow arteries. The toes are black and dry, like a mummy. This is dry gangrene: coagulative necrosis of a whole region."),
("gang","b","Then bacteria move in. Their enzymes, and the neutrophils that follow, turn it to liquid. This is wet gangrene. It's swollen, it smells bad, and it's an emergency."),
("cas","a","Scene four: a lung. The dead tissue looks like soft white cheese. It's called caseous necrosis. Macrophages built a wall around an enemy they couldn't kill, and the center died. That wall is a granuloma."),
("cas","b","The classic killers are tuberculosis, and fungi, such as histoplasma."),
("ck2","a","Quick check. Ischemia kills a part of the heart, and a part of the brain. Which two patterns do you expect?"),
("ck2","b","Heart: coagulative. Brain: liquefactive. The brain is the big exception."),
("fat","a","Scene five: the fat around an inflamed pancreas. Lipase leaks out, and cuts the fat open. Fatty acids pour out, grab calcium, and make chalky white soap. That's saponification."),
("fat","b","It's called fat necrosis. An injury to the breast can cause it too."),
("calc","a","So dead tissue collects calcium, even when the calcium in the blood is normal. That's dystrophic calcification. You also see it in artery plaques, and in old, damaged heart valves."),
("calc","b","And in psammoma bodies. These are tiny stones with layers, like an onion. Look for them in papillary thyroid cancer, serous ovarian cancer, and meningioma."),
("calc","c","Now flip it. If calcium or phosphate in the blood is high, calcium settles in healthy tissue, like the lungs and the kidneys. That's metastatic calcification. Think of hyperparathyroidism, kidney failure, or too much vitamin D."),
("fib","a","The last scene: the wall of a blood vessel. Very high pressure, or an immune attack, damages the wall. Plasma proteins leak in, and fibrin makes it bright pink. This is fibrinoid necrosis."),
("fib","b","Look for it in malignant hypertension, vasculitis, and preeclampsia."),
("ck3","a","Quick check. On a slide, the wall of a small artery is bright pink and smudgy. Which pattern is this?"),
("ck3","b","Fibrinoid necrosis. Fibrin and other plasma proteins have leaked into the wall."),
("case1","a","Now, three patients. Case one. After a weekend of heavy drinking, a man has severe belly pain. His lipase is very high. A scan shows chalky white spots in the fat around his pancreas. What made the spots?"),
("case1","b","Fat necrosis, with saponification. The calcium went into the soap, so his blood calcium can even be low."),
("case2","a","Case two. A woman had a stroke six weeks ago. Now her scan shows a hole full of fluid, where the dead brain tissue was. What made this hole?"),
("case2","b","Enzymes from microglia. This is liquefactive necrosis, the pattern of the brain."),
("case3","a","Case three. A woman has a parathyroid tumor, and her blood calcium is very high. Calcium has settled in her lungs and kidneys. The tissue there was healthy. Which type of calcification is this?"),
("case3","b","Metastatic. The blood calcium is high, and the tissue was healthy. Dystrophic means damaged tissue, and normal blood calcium."),
("end","a","Six scenes, six clues. Coagulative: ghosts. Liquefactive: liquid. Gangrenous: a whole region. Caseous: cheese. Fat: soap. Fibrinoid: a pink vessel wall."),
("end","b","This is MedPath Academy. Next, part two: apoptosis, the tidy plan."),
]
SAY=[]
MED=1
KEY=-5
BPM=76
POPS=[("meet","a",.05),("nuc","a",.45),("nuc","a",.66),("nuc","a",.86),("coag","a",.8),("cas","a",.3),("fat","a",.9),("calc","b",.05)]
HITS=[("hook","a",.05),("hook","a",.3),("hook","b",.05),("hook","b",.3),("hook","b",.55),("hook","b",.8),("coag","c",.35),("gang","b",.1)]
