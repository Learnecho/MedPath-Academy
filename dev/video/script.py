# (scene, beat, caption text, spoken override)
S=[
("hook","a","A splinter goes into your finger. Within hours, an army arrives."),
("hook","b","The soldiers are neutrophils. Each one will cross a vessel wall, hunt down bacteria, and destroy them with something very close to bleach."),
("hook","c","Here's how they do it, and what happens when each step breaks."),
("map","a","There are five steps. Roll, stick, cross, chase, and kill."),
("map","b","Learn the order, and the diseases start to explain themselves."),
("roll","a","Step one: rolling. Inflammation widens the vessel, so blood slows down, and neutrophils drift to the edge. That drift is called margination."),
("roll","b","There, the vessel wall puts out sticky hooks called selectins. P-selectin comes first, released from Weibel–Palade bodies when histamine arrives. E-selectin follows, made in response to TNF and interleukin-1."),
("roll","c","The selectins catch a sugar on the neutrophil, called sialyl Lewis X. The grip is weak, so the cell rolls along, like a ball on Velcro."),
("stick","a","Step two: sticking. TNF and interleukin-1 make the wall raise ICAM and VCAM. Meanwhile, C5a and leukotriene B4 switch on the neutrophil's integrins."),
("stick","b","Integrin locks onto ICAM, and the cell stops. Selectins slow it down. Integrins make it stop."),
("lad","a","So what if the integrin is missing? The neutrophils roll past, and never stop. This is leukocyte adhesion deficiency, a defect in CD18."),
("lad","b","Think it through. They can't leave the blood, so the blood count is very high. They can't reach the tissue, so infections form no pus. And the umbilical cord separates late, because neutrophils help it fall off."),
("cross","a","Step three: crossing. The neutrophil squeezes between two endothelial cells. This happens in the postcapillary venule, the same place where fluid leaks out and causes swelling."),
("cross","b","Step four: chasing. The cell follows a chemical trail to its source. The trail is bacterial products, interleukin-8, C5a, and leukotriene B4."),
("eat","a","Step five: killing. First, the target gets tagged. IgG and C3b coat the microbe, so the neutrophil can grab it. These tags are called opsonins."),
("eat","b","The neutrophil swallows the microbe into a bubble, the phagosome. A lysosome, full of enzymes, fuses with it. Now it's a phagolysosome: the killing chamber."),
("chs","a","If that fusion fails, think Chediak–Higashi syndrome. The granules clump into giant ones. The clues are infections, pale skin and hair, easy bleeding, and nerve damage."),
("burst","a","Inside the chamber, the neutrophil makes its own bleach. NADPH oxidase turns oxygen into superoxide. This is the oxidative burst."),
("burst","b","Superoxide dismutase turns that into hydrogen peroxide. Then myeloperoxidase adds chloride, and makes hypochlorous acid: bleach."),
("cgd","a","Break the first enzyme, NADPH oxidase, and you get chronic granulomatous disease. No superoxide. No bleach."),
("cgd","b","Most microbes make some peroxide, and the neutrophil can borrow it. But catalase-positive organisms destroy theirs. So remember Staph aureus, Burkholderia, Serratia, Nocardia, and Aspergillus."),
("cgd","c","The preferred test is dihydrorhodamine flow cytometry. The classic one is nitroblue tetrazolium. Normal cells turn blue. These cells don't."),
("mpo","a","Break the last enzyme, myeloperoxidase, and the burst still works, so the blue test is normal. Most people never notice. A few get Candida infections."),
("quiz","a","Your turn. A five-week-old baby still has his umbilical cord. His skin infection has no pus, and his white cell count is very high. Which step is broken?"),
("quiz","b","Step two: sticking. He has leukocyte adhesion deficiency. His neutrophils can roll, but they can't stop."),
("end","a","Roll, stick, cross, chase, kill. If you know what each step needs, you know what happens when it fails."),
("end","b","This is MedPath Academy. Next: what happens when the macrophages arrive."),
]
SAY=[("Weibel–Palade","Vybel Puhlahdee"),("sialyl","sigh-allil"),("Lewis X","Lewis ex"),("interleukin-1","interleukin one"),("interleukin-8","interleukin eight"),("ICAM","eye-cam"),("VCAM","vee-cam"),("C5a","C five ay"),("B4","B four"),("CD18","C D eighteen"),("IgG","I G G"),("C3b","C three B"),("Chediak–Higashi","Shaydeeack Hih gahshee"),("NADPH","N ay D P H"),("TNF","T N F"),("Staph aureus","Staff orius"),("phagolysosome","fago-lysosome"),("Velcro","velcro"),("dihydrorhodamine","die-hydro-rohduh-meen"),("nitroblue tetrazolium","nitro-blue tetra-zoleum"),("Burkholderia","Burk-holdeeria")]
def say(t):
    for a,b in SAY:t=t.replace(a,b)
    return t
