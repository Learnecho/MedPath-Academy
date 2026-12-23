/* Animated lesson: Large and medium vessel vasculitis (MedPath Pathology, blood vessels and heart). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
const CARD=(x,y,w,h,bg,fg,title,lines,fs=15)=>`${BOX(x,y,w,h,bg)}${T(x+w/2,y+34,title,'t-l','style="font-size:18px;fill:'+fg+'"')}${lines.map((l,i)=>T(x+w/2,y+62+i*24,l,'t-s','style="font-size:'+fs+'px"')).join('')}`;
const BAR=(x,y,w,t,s,bg='#13284d')=>`<rect x="${x}" y="${y}" width="${w}" height="${s?60:46}" rx="18" fill="${bg}"/>${T(x+w/2,y+(s?27:30),t,'t-l f-white','style="font-size:17px"')}${s?T(x+w/2,y+49,s,'t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"'):''}`;
function CHECK(n,items){return {title:'Checkpoint '+n,steps:items.map(it=>it[2]),html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint '+n+': pause and answer','t-h2','data-s="0"')}
${items.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`,fx:{0:'right',1:'right',2:'right'}}}
function TABLE(title,cols,rows,foot){const h=Math.min(46,Math.floor(300/rows.length));return `<svg viewBox="0 0 800 450">
${T(400,46,title,'t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(130,84,cols[0],'t-l f-white','style="font-size:15px"')}${T(390,84,cols[1],'t-l f-white','style="font-size:15px"')}${T(640,84,cols[2],'t-l f-white','style="font-size:15px"')}</g>
${rows.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up"><rect x="20" y="${102+i*h}" width="760" height="${h-5}" rx="10" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(130,102+i*h+h/2+1,a,'t-l f-coral','style="font-size:15px"')}${T(390,102+i*h+h/2+1,b,'t-s','style="font-size:14px"')}${T(640,102+i*h+h/2+1,c,'t-s','style="font-size:14px"')}</g>`).join('')}
${foot?`<g data-s="${rows[rows.length-1][3]}" class="pop tb">${BAR(60,396,680,foot)}</g>`:''}
</svg>`}
const ART=(x,y,r,lumen=0.38)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#f6d7c3" stroke="#b3543a" stroke-width="3"/><circle r="${r*.76}" fill="#e0657a"/><circle r="${r*.58}" fill="#f2a0ae"/><circle r="${r*lumen}" fill="#fff" stroke="#b3243a" stroke-width="2"/>${[20,80,140,200,260,320].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*r*.67}" cy="${Math.sin(a*Math.PI/180)*r*.67}" r="${r*.07}" fill="#6b3d8f"/>`).join('')}</g>`;

SC.push({title:'Vasculitis sorted by vessel size',steps:[
 "Vasculitis is immune-mediated inflammation of a blood vessel wall. The most useful first sort is the size of vessel predominantly involved, because size predicts the organs at risk, the biopsy or imaging test that works, and the short list of diseases.",
 "Large vessel vasculitis attacks the aorta and its major branches: giant cell arteritis and Takayasu arteritis. Medium vessel vasculitis attacks main visceral arteries and their branches: polyarteritis nodosa and Kawasaki disease. Overlap exists, but the dominant territory guides you.",
 "Small vessel vasculitis, capillaries, venules and arterioles, includes ANCA-associated and immune-complex diseases, and is a separate lesson. Add variable-vessel and single-organ forms, and you have the framework. Start every case with: which vessel, which patient, which organs?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'First sort vasculitis by the vessel it attacks','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,98,'inflamed vessel wall → stenosis, thrombosis, or aneurysm','#fde8eb','#b3243a',13)}</g>
<g data-s="1" class="up">${CARD(20,140,250,205,'#fde8eb','#b3243a','Large vessel',['aorta and major branches','giant cell arteritis','Takayasu arteritis'],13)}</g>
<g data-s="1" class="up">${CARD(275,140,250,205,'#fff4d6','#7a5400','Medium vessel',['main visceral arteries','polyarteritis nodosa','Kawasaki disease'],13)}</g>
<g data-s="2" class="up">${CARD(530,140,250,205,'#e3ecf9','#1f4a8a','Small vessel',['capillaries and venules','ANCA-associated','immune-complex diseases'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,372,580,'which vessel, which patient, which organs?')}</g>
</svg>`});

SC.push({title:'Inside the wall: transmural inflammation',steps:[
 "In large and medium vessel disease the inflammation is often transmural, crossing intima, media and adventitia, driven by T cells and macrophages in giant cell and Takayasu arteritis, or by immune complexes and neutrophils in polyarteritis nodosa. The wall itself becomes the battlefield.",
 "Severe injury produces fibrinoid necrosis: smudgy, bright-pink, fibrin-like material where smooth muscle and elastic fibers have died, with fragmented neutrophil nuclei. A necrotic wall weakens, so it can dilate into an aneurysm or rupture.",
 "Healing brings the opposite problem: intimal hyperplasia and fibrosis narrow the lumen, and the roughened surface invites thrombosis. So one disease can cause both aneurysm and occlusion, and the symptoms are simply ischemia in whatever territory that artery feeds."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Transmural inflammation: the whole wall is injured','t-h2','data-s="0"')}
<g data-s="0">${ART(215,205,105,0.3)}${T(215,345,'intima · media · adventitia all inflamed','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(580,140,'fibrinoid necrosis: dead, smudgy pink wall','#fde8eb','#b3243a',13)}${PILL(580,205,'weak wall → aneurysm, rupture','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(580,270,'healing fibrosis → stenosis, thrombosis','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,392,580,'symptoms are ischemia in the artery territory')}</g>
</svg>`});

SC.push({title:'Giant cell arteritis: the cranial picture',steps:[
 "Giant cell arteritis is a large vessel vasculitis of people over fifty, more often women and those of Northern European ancestry, favoring branches of the carotid artery, especially the temporal artery. New headache, scalp tenderness when brushing hair, and a tender, thickened, pulseless temporal artery are classic.",
 "Jaw claudication, pain and fatigue of the jaw muscles on chewing that eases with rest, is highly specific, because the chewing muscles are ischemic. The feared complication is vision loss: transient blurring, double vision or amaurosis fugax can herald permanent blindness from ophthalmic artery occlusion and anterior ischemic optic neuropathy.",
 "About half have polymyalgia rheumatica: aching and morning stiffness of the shoulder and hip girdles. Fever, weight loss, anemia and a markedly raised ESR and CRP are usual, though normal inflammatory markers do not exclude it. Over fifty plus new headache: think giant cell arteritis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Giant cell arteritis: over 50, cranial arteries','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Cranial clues',['new headache','scalp tenderness','jaw claudication','tender temporal artery'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Vision at risk',['transient blurring','double vision','amaurosis fugax','permanent blindness'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Systemic clues',['polymyalgia rheumatica','shoulder and hip stiffness','fever, weight loss','ESR and CRP usually high'],13)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'over 50 plus new headache: think giant cell arteritis')}</g>
</svg>`});

SC.push({title:'Giant cell arteritis: biopsy and steroids',steps:[
 "Biopsy shows granulomatous transmural inflammation with multinucleated giant cells clustered at a fragmented internal elastic lamina, plus intimal hyperplasia narrowing the lumen. Inflammation is segmental, with skip lesions, so a generous length of temporal artery is sampled and a negative biopsy does not exclude the disease.",
 "Temporal and axillary artery ultrasound can show a non-compressible halo of wall edema, and large vessel imaging finds aortitis in a substantial minority, with late aortic aneurysm a real risk. ESR and CRP support the diagnosis but never make it alone.",
 "Treatment is urgent high-dose glucocorticoid, intravenous methylprednisolone when vision is threatened, started on clinical suspicion. Never delay steroids to wait for biopsy: biopsy stays positive for one to two weeks, but lost vision does not come back. Tocilizumab helps spare steroids during the long taper."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Giant cells at a broken internal elastic lamina','t-h2','data-s="0"')}
<g data-s="0"><circle cx="215" cy="200" r="105" fill="#f6d7c3" stroke="#b3543a" stroke-width="3"/><circle cx="215" cy="200" r="78" fill="#e0657a"/>
<circle cx="215" cy="200" r="56" fill="none" stroke="#7a1f2b" stroke-width="5" stroke-dasharray="16 12"/><circle cx="215" cy="200" r="30" fill="#fff"/>
<circle cx="160" cy="150" r="20" fill="#f3e2f7" stroke="#6b3d8f" stroke-width="3"/>${[[-7,-5],[6,-7],[0,6]].map(([dx,dy])=>`<circle cx="${160+dx}" cy="${150+dy}" r="5" fill="#6b3d8f"/>`).join('')}
${T(215,345,'granulomatous inflammation, narrowed lumen','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(580,140,'skip lesions: sample a long segment','#fff4d6','#7a5400',13)}${PILL(580,205,'ultrasound halo; check the aorta too','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(580,270,'steroids now, biopsy after','#fde8eb','#b3243a',14)}</g>
<g data-s="2" class="pop tb">${BAR(100,392,600,'never delay steroids for biopsy when vision is at risk')}</g>
</svg>`});

SC.push({title:'Takayasu arteritis: the pulseless disease',steps:[
 "Takayasu arteritis is the other large vessel disease, but in the young: classically women under forty, described most in East and South Asian populations, attacking the aorta and its arch branches, especially subclavian and carotid arteries. Early disease is systemic: fever, malaise, weight loss and raised inflammatory markers.",
 "Fibrotic narrowing then produces the pulseless phase: weak or absent arm pulses, arm claudication, a blood pressure difference between the arms, and bruits over the subclavian and carotid arteries. Carotid and vertebral involvement causes dizziness, syncope and visual symptoms; renal artery stenosis causes hypertension.",
 "Histology mirrors giant cell arteritis, granulomatous panarteritis with intimal fibrosis, so age and territory separate them. Diagnosis rests on CT or MR angiography, sometimes PET for active wall inflammation. Glucocorticoids and immunosuppression control activity; bypass or stenting waits until inflammation is quiet."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Takayasu: young women, aortic arch branches','t-h2','data-s="0"')}
<g data-s="0"><path d="M250 360 L250 210 Q250 120 345 120 Q440 120 440 215 L440 360" fill="none" stroke="#e0657a" stroke-width="34" stroke-linecap="round"/>
<path d="M285 128 L255 62 M345 118 L345 52 M405 128 L438 62" stroke="#e0657a" stroke-width="17" stroke-linecap="round"/>
<circle cx="255" cy="88" r="15" fill="#fff" stroke="#b3243a" stroke-width="4"/><circle cx="438" cy="88" r="15" fill="#fff" stroke="#b3243a" stroke-width="4"/>
${T(345,398,'arch branches narrowed by fibrotic wall','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(615,140,'weak pulses, arm claudication','#fde8eb','#b3243a',13)}${PILL(615,205,'BP difference, subclavian bruits','#fff4d6','#7a5400',13)}${PILL(615,270,'renal stenosis: hypertension','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(430,348,340,'image the aorta: CTA or MRA')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['New headache and jaw pain on chewing, age 72?','Giant cell arteritis: start steroids now',"Checkpoint one. Pause and answer. First: a seventy-two-year-old with new headache, scalp tenderness and jaw pain on chewing. Diagnosis and first move? The answer: giant cell arteritis; start high-dose steroids immediately and do not delay them for the temporal artery biopsy."],
 ['Young woman, absent arm pulse, BP gap between arms?','Takayasu arteritis of the arch branches',"Second: a twenty-eight-year-old woman with a weak left arm pulse, a thirty point blood pressure difference between arms and a subclavian bruit. What disease? The answer: Takayasu arteritis, granulomatous large vessel vasculitis of the aorta and its arch branches in the young."],
 ['Giant cell versus Takayasu: what separates them?','Age and territory: over 50 cranial versus young arch',"Third: both diseases show granulomatous inflammation with giant cells. What separates giant cell arteritis from Takayasu arteritis? The answer: age and territory. Giant cell arteritis strikes over fifty in cranial arteries; Takayasu strikes the young in the aorta and arch branches."]]));

SC.push({title:'Polyarteritis nodosa: medium arteries, many organs',steps:[
 "Polyarteritis nodosa, PAN, is a necrotizing vasculitis of medium muscular arteries, typically in middle-aged adults, more often men. A minority of cases are driven by hepatitis B virus immune complexes, so hepatitis B testing is mandatory; ANCA is characteristically negative.",
 "Renal artery involvement causes hypertension, renal infarcts and renal failure, but not glomerulonephritis. Mesenteric arteritis causes post-prandial abdominal pain, bowel ischemia and bleeding. Nerve arteries infarct to give mononeuritis multiplex: painful, stepwise foot drop then wrist drop.",
 "Skin shows livedo reticularis, tender nodules and ulcers; testicular pain, muscle pain and coronary arteritis occur. The great discriminator: PAN spares the lungs and the glomeruli. Pulmonary hemorrhage or an active urinary sediment points instead to small vessel ANCA disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'PAN: medium arteries, hepatitis B link, ANCA negative','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Kidney and gut',['hypertension, infarcts','no glomerulonephritis','mesenteric ischemia','abdominal pain, bleeding'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Nerve and skin',['mononeuritis multiplex','foot drop, wrist drop','livedo, nodules, ulcers','testicular pain'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','The discriminator',['lungs spared','glomeruli spared','test for hepatitis B','ANCA negative'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'mononeuritis plus renal and gut ischemia: think PAN')}</g>
</svg>`});

SC.push({title:'PAN pathology: string of beads',steps:[
 "Under the microscope PAN is segmental: one stretch of artery shows transmural fibrinoid necrosis with neutrophils, the next stretch is normal, and nearby lesions are healing with fibrosis or already scarred. Lesions of different ages side by side are the histologic signature.",
 "Necrotic segments weaken at branch points and balloon into small aneurysms, while other segments thrombose and infarct their tissue. Angiography of renal, mesenteric and hepatic arteries shows alternating microaneurysms and stenoses: the classic string of beads.",
 "Because visceral arteries are hard to biopsy, diagnosis often combines angiography with biopsy of accessible involved tissue such as skin, muscle or sural nerve. Severe PAN needs glucocorticoids with cyclophosphamide; hepatitis B driven disease needs antivirals, with plasma exchange and only brief steroids."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Segmental necrosis: aneurysms beside stenoses','t-h2','data-s="0"')}
<g data-s="0"><path d="M70 190 L730 190" stroke="#e0657a" stroke-width="26" stroke-linecap="round"/>
${[150,320,490,650].map(x=>`<circle cx="${x}" cy="190" r="34" fill="#f2a0ae" stroke="#b3243a" stroke-width="3"/>`).join('')}
${[235,405,575].map(x=>`<rect x="${x-10}" y="168" width="20" height="44" rx="8" fill="#13284d"/>`).join('')}
${T(400,272,'microaneurysms at branch points, narrow segments between','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,322,'angiography: string of beads in renal and mesenteric arteries','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(100,378,600,'lesions of different ages in one vessel: PAN')}</g>
</svg>`});

SC.push({title:'Kawasaki disease: fever and the five clues',steps:[
 "Kawasaki disease is a medium vessel vasculitis of early childhood, usually under five years, most common in East Asian children. The anchor is fever for at least five days that does not settle with antibiotics, with a very irritable child and high inflammatory markers.",
 "Four of five mucocutaneous clues complete classic disease: bilateral non-exudative conjunctivitis, red cracked lips with a strawberry tongue, a polymorphous rash, red swollen hands and feet, and a large, usually one-sided cervical lymph node.",
 "Later, the skin around the nails peels: periungual desquamation. Children with fewer clues but coronary changes or supportive laboratory features have incomplete Kawasaki disease, and they still need treatment. Fever five days plus red eyes, lips and rash: do not wait."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Kawasaki: fever 5 days plus four of five clues','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,100,'child under 5 · fever at least 5 days','#fde8eb','#b3243a',14)}</g>
<g data-s="1">${[['Eyes','red, no pus',95],['Mouth','strawberry tongue',247],['Rash','polymorphous',400],['Hands, feet','red and swollen',552],['Node','large, one-sided',705]].map(([a,b,x])=>`<rect x="${x-70}" y="150" width="140" height="130" rx="18" fill="#fff4d6"/><text x="${x}" y="200" text-anchor="middle" style="font:800 19px system-ui;fill:#7a5400">${a}</text>${T(x,238,b,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}</g>
<g data-s="2">${PILL(400,330,'later: peeling skin around the nails','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,392,580,'fewer clues plus coronary changes still counts')}</g>
</svg>`});

SC.push({title:'Kawasaki: protect the coronary arteries',steps:[
 "The danger is the coronary arteries. Necrotizing arteritis destroys the media and internal elastic lamina, and the weakened coronary wall balloons into an aneurysm that can thrombose, causing myocardial infarction. Kawasaki disease is a leading cause of acquired heart disease in children.",
 "Treatment within ten days of fever onset is intravenous immunoglobulin, IVIG, with aspirin, which cuts coronary aneurysm rates dramatically. Echocardiography at diagnosis and in follow-up watches coronary dimensions, and high-risk or IVIG-resistant children may receive steroids or infliximab.",
 "So the sequence is recognize early, give IVIG and aspirin, and image the coronaries. A febrile toddler with red eyes and a strawberry tongue is a coronary emergency in slow motion; the treatment window is measured in days."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'The coronary wall balloons into an aneurysm','t-h2','data-s="0"')}
<g data-s="0"><path d="M215 320 C110 235 105 140 175 115 C215 100 250 125 260 155 C275 120 320 100 355 125 C420 170 380 270 270 350 C250 365 232 345 215 320 Z" fill="#f6c3cd" stroke="#b3243a" stroke-width="3"/>
<path d="M185 165 Q255 215 330 175" fill="none" stroke="#b3243a" stroke-width="9" stroke-linecap="round"/>
<circle cx="258" cy="198" r="27" fill="#fff" stroke="#b3243a" stroke-width="5"/>
${T(260,398,'coronary aneurysm: thrombosis and infarction risk','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(605,145,'IVIG plus aspirin within 10 days','#e3f5ea','#1f6b3c',13)}${PILL(605,210,'echocardiogram: coronary size','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(605,275,'resistant: steroids or infliximab','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(440,348,330,'recognize early, treat in days')}</g>
</svg>`});

SC.push({title:'Buerger disease: the smoker distal arteries',steps:[
 "Thromboangiitis obliterans, Buerger disease, is a segmental, thrombosing inflammation of small and medium arteries, veins and nerves of the distal limbs, in young heavy smokers, classically men under forty-five. Tobacco is not a bystander; it drives the disease.",
 "Fingers and toes become ischemic: pain, color change, ulcers and gangrene, often starting in one digit and marching proximally, with migratory superficial thrombophlebitis along the way. Proximal pulses stay normal because the disease is distal, and angiography shows corkscrew collateral vessels around occluded segments.",
 "The thrombus is highly cellular with microabscesses, while the vessel wall and internal elastic lamina are relatively preserved, unlike atherosclerosis. No drug substitutes for complete smoking cessation, including cannabis and second-hand exposure; without it, amputation risk climbs. Wound care and vasodilators only support."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Buerger: young smoker, distal limb ischemia','t-h2','data-s="0"')}
<g data-s="0"><path d="M90 330 L300 210 M300 210 L430 130 M300 210 L455 205 M300 210 L430 285" stroke="#e0657a" stroke-width="15" stroke-linecap="round" fill="none"/>
<path d="M330 185 q28 -30 55 -8 q25 20 2 38 q-22 17 -40 -2" fill="none" stroke="#6b3d8f" stroke-width="6"/>
${[[445,122],[468,205],[445,292]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#7a1f2b"/>`).join('')}
${T(275,392,'distal occlusion, corkscrew collaterals, ischemic digits','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(630,140,'ulcers, gangrene, thrombophlebitis','#fde8eb','#b3243a',13)}${PILL(630,205,'proximal pulses preserved','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(630,270,'quit tobacco completely','#e3f5ea','#1f6b3c',14)}</g>
<g data-s="2" class="pop tb">${BAR(480,348,300,'cessation is the treatment')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Mononeuritis, gut pain, hepatitis B, clear lungs?','Polyarteritis nodosa, ANCA negative',"Checkpoint two. Pause and answer. First: mononeuritis multiplex, mesenteric pain, hypertension, hepatitis B positive, and completely clear lungs. What disease? The answer: polyarteritis nodosa, a medium vessel vasculitis that spares the lungs and glomeruli and is ANCA negative."],
 ['Fever 6 days, red eyes, strawberry tongue, age 3?','Kawasaki disease: IVIG plus aspirin',"Second: a three-year-old with six days of fever, bilateral red eyes without pus, strawberry tongue and a rash. Diagnosis and treatment? The answer: Kawasaki disease; give intravenous immunoglobulin with aspirin within ten days to protect the coronary arteries, and check an echocardiogram."],
 ['Young smoker, toe ulcers, corkscrew collaterals?','Buerger disease: stop tobacco completely',"Third: a thirty-five-year-old heavy smoker with toe ulcers, normal proximal pulses and corkscrew collaterals on angiography. What disease, and what treatment matters most? The answer: thromboangiitis obliterans, Buerger disease; complete tobacco cessation."]]));

SC.push({title:'Mimics: infection and other impostors',steps:[
 "Not every inflamed artery is primary vasculitis. Syphilis causes an obliterative endarteritis of the vasa vasorum, weakening the ascending aorta into an aneurysm with a tree-bark intima, and can narrow coronary ostia. Tuberculosis and other infections can inflame or invade large arteries too.",
 "Infective endocarditis showers septic emboli that seed arterial walls, producing mycotic aneurysms that rupture; fungi do the same in the immunocompromised. Hepatitis B and C and HIV can trigger true vasculitis, which is why infection screening precedes heavy immunosuppression.",
 "Non-inflammatory impostors include atherosclerosis, fibromuscular dysplasia with its beaded renal artery, segmental arterial mediolysis, cholesterol emboli after catheterization, cocaine vasospasm and antiphospholipid thrombosis. Beading on angiography is a pattern, not a diagnosis; context decides."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mimics: infected, embolic and non-inflammatory','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Syphilis aortitis',['vasa vasorum endarteritis','ascending aortic aneurysm','tree-bark intima','coronary ostia narrowed'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Septic emboli',['endocarditis showers','mycotic aneurysms','fungi if immunocompromised','screen HBV, HCV, HIV'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Impostors',['atherosclerosis','fibromuscular dysplasia','cholesterol emboli','cocaine vasospasm'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'beading is a pattern, not a diagnosis')}</g>
</svg>`});

SC.push({title:'Diagnosis: biopsy what you can, image the rest',steps:[
 "Start with pattern: age, vessel territory and organs, then ESR, CRP, blood counts, kidney function and urinalysis. An active urinary sediment or lung hemorrhage redirects you to small vessel disease. ANCA, complement, cryoglobulins and hepatitis, HIV and syphilis testing sort triggers and mimics.",
 "Biopsy accessible, involved tissue: temporal artery in giant cell arteritis, skin, muscle or sural nerve in PAN, always sampling a symptomatic site because lesions are segmental and skip. A negative biopsy lowers probability; it rarely ends the argument by itself.",
 "For arteries you cannot reach, image them: ultrasound halo for temporal and axillary arteries, CT or MR angiography for the aorta and arch branches, catheter angiography for visceral microaneurysms, PET for large vessel wall activity, echocardiography for Kawasaki coronaries. Match the test to the vessel size."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Match the test to the vessel size','t-h2','data-s="0"')}
<g data-s="0">${PILL(215,150,'pattern: age, territory, organs','#fde8eb','#b3243a',13)}${ARR(355,150,445,150,'#d79a12')}${PILL(600,150,'ESR, CRP, urine, ANCA, infection screen','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(400,235,'biopsy involved tissue: temporal artery, skin, nerve, muscle','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(400,320,'image the rest: ultrasound, CTA, MRA, angiography, PET, echo','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,392,580,'segmental disease: sample the symptomatic site')}</g>
</svg>`});

SC.push({title:'Age plus territory plus signature',steps:[
 "Reason it out loud. Over fifty with headache, jaw claudication and polymyalgia is giant cell arteritis until proven otherwise; a young woman with pulseless arms and bruits is Takayasu. Same granulomatous family, opposite ends of age and territory.",
 "Middle-aged with mononeuritis, renal and mesenteric ischemia, hepatitis B and clear lungs is polyarteritis nodosa; a febrile toddler with red eyes, strawberry tongue and rash is Kawasaki disease, and the clock is running on the coronary arteries.",
 "A young heavy smoker losing digits from the tips inward is Buerger disease. Then ask the mimic questions: syphilis, endocarditis, hepatitis, fibromuscular dysplasia. Age plus territory plus one signature clue solves most vasculitis vignettes."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Age plus territory plus one signature clue','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,118,'over 50, jaw claudication → giant cell arteritis','#fde8eb','#b3243a',13)}${PILL(400,172,'young woman, pulseless arms → Takayasu','#f3e2f7','#6b3d8f',13)}</g>
<g data-s="1">${PILL(400,226,'mononeuritis, HBV, clear lungs → PAN','#fff4d6','#7a5400',13)}${PILL(400,280,'febrile toddler, strawberry tongue → Kawasaki','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(400,334,'young smoker, ischemic digits → Buerger','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(130,392,540,'then exclude syphilis, endocarditis, dysplasia')}</g>
</svg>`});

SC.push({title:'Summary: large and medium vessel vasculitis',steps:[
 "Line it up by size. Large vessel: giant cell arteritis over fifty with cranial ischemia and polymyalgia, steroids before biopsy; Takayasu in young women with arch branch stenosis, pulseless arms and blood pressure discrepancy.",
 "Medium vessel: polyarteritis nodosa with segmental fibrinoid necrosis, microaneurysm string of beads, mononeuritis and hepatitis B, sparing lungs; Kawasaki disease in febrile young children, where IVIG and aspirin protect the coronary arteries from aneurysm.",
 "Buerger disease is the tobacco-driven distal limb vasculitis with corkscrew collaterals. Keep mimics in view: syphilitic aortitis, mycotic aneurysms from endocarditis, fibromuscular dysplasia. Biopsy reachable tissue, image the rest, and never let testing delay sight-saving steroids."],
html:()=>TABLE('Large and medium vessel vasculitis at a glance',['Disease','Patient and vessel','Signature'],[
 ['Giant cell arteritis','over 50, cranial arteries','jaw claudication, vision loss, PMR',0],
 ['Takayasu arteritis','young women, aortic arch','pulseless arms, BP discrepancy',0],
 ['Polyarteritis nodosa','middle-aged, visceral arteries','string of beads, spares lungs',1],
 ['Kawasaki disease','under 5, coronary arteries','fever 5 days, IVIG plus aspirin',1],
 ['Buerger disease','young smokers, distal limbs','corkscrew collaterals, quit tobacco',2],
 ['Mimics','syphilis, endocarditis, FMD','test before immunosuppression',2]],
 'size, age and territory name the disease')});

const Q=[
 {q:"Which pair is large vessel vasculitis?",o:["Giant cell arteritis and Takayasu arteritis","Polyarteritis nodosa and Kawasaki disease","Granulomatosis with polyangiitis and microscopic polyangiitis"],a:0,w:"Large vessel vasculitis attacks the aorta and major branches: giant cell arteritis and Takayasu arteritis. PAN and Kawasaki are medium vessel; ANCA diseases are small vessel."},
 {q:"Jaw claudication with new headache over age 50 suggests:",o:["Giant cell arteritis","Takayasu arteritis","Buerger disease"],a:0,w:"Jaw pain on chewing from muscle ischemia, with headache and scalp tenderness over fifty, is giant cell arteritis; polymyalgia rheumatica and vision loss are the partners to ask about."},
 {q:"Suspected giant cell arteritis with visual symptoms: first step?",o:["High-dose steroids immediately, biopsy after","Wait for biopsy before any steroids","Reassure if ESR is normal"],a:0,w:"Never delay steroids for biopsy when vision is at risk; biopsy remains positive for one to two weeks, and a normal ESR does not exclude giant cell arteritis."},
 {q:"Absent arm pulse and BP discrepancy in a young woman suggest:",o:["Takayasu arteritis","Polyarteritis nodosa","Kawasaki disease"],a:0,w:"Takayasu arteritis narrows the aorta and arch branches in young women, causing pulseless arms, bruits, arm claudication and renal artery hypertension."},
 {q:"Polyarteritis nodosa characteristically:",o:["Spares lungs and glomeruli, may follow hepatitis B","Causes pulmonary hemorrhage and glomerulonephritis","Is strongly ANCA positive"],a:0,w:"PAN is a medium vessel, ANCA-negative vasculitis, sometimes hepatitis B driven; lung hemorrhage or active urinary sediment points to small vessel ANCA disease instead."},
 {q:"String of beads on renal angiography in PAN reflects:",o:["Microaneurysms alternating with stenoses","Fibromuscular dysplasia of the intima only","Calcified atherosclerotic plaque"],a:0,w:"Segmental fibrinoid necrosis weakens branch points into microaneurysms while other segments narrow, giving alternating beads; lesions of different ages coexist histologically."},
 {q:"Classic Kawasaki disease requires fever at least 5 days plus:",o:["Four of: conjunctivitis, mucosal changes, rash, extremity changes, lymph node","A positive blood culture","Coronary aneurysm on echocardiogram"],a:0,w:"Four of five mucocutaneous clues with five days of fever make classic Kawasaki disease; fewer clues with coronary changes is incomplete disease and still needs treatment."},
 {q:"Treatment to prevent coronary aneurysm in Kawasaki disease:",o:["IVIG plus aspirin within 10 days","Antibiotics alone","Long-term anticoagulation alone"],a:0,w:"IVIG with aspirin within ten days of fever onset sharply reduces coronary aneurysms; echocardiography follows coronary dimensions."},
 {q:"Buerger disease is most strongly linked to:",o:["Heavy tobacco smoking in young adults","Hepatitis B infection","Age over 50 with polymyalgia"],a:0,w:"Thromboangiitis obliterans is a segmental thrombosing distal limb vasculitis of young heavy smokers with corkscrew collaterals; complete tobacco cessation is the key treatment."},
 {q:"Ascending aortic aneurysm with tree-bark intima suggests:",o:["Syphilitic aortitis from vasa vasorum endarteritis","Giant cell arteritis of the temporal artery","Kawasaki coronary arteritis"],a:0,w:"Syphilis inflames the vasa vasorum, weakening the ascending aorta; it is a key infectious mimic to exclude before immunosuppression."}];
const V=[
 {t:"Headache, jaw pain, blurred vision",s:"A 74-year-old woman reports three weeks of new right-sided headache, scalp pain when brushing her hair, jaw ache after chewing for a minute, and shoulder stiffness each morning. Yesterday her vision blurred for two minutes. ESR is 92 mm/h and the right temporal artery is tender and cord-like.",q:"Most likely diagnosis and immediate action?",o:["Giant cell arteritis; start high-dose steroids now, biopsy after","Takayasu arteritis; arrange aortic imaging first","Polyarteritis nodosa; test hepatitis B and wait","Migraine; reassure and review in a month","Buerger disease; advise smoking cessation"],a:0,w:["Over fifty with new headache, scalp tenderness, jaw claudication, polymyalgia and transient visual loss is giant cell arteritis; steroids start immediately because permanent blindness is the risk, and biopsy can follow within one to two weeks.","Takayasu affects the young and the aortic arch branches, causing pulseless arms, not jaw claudication over seventy.","PAN causes mononeuritis and visceral ischemia, spares cranial arteries, and waiting risks blindness here.","New headache with jaw claudication, polymyalgia and visual symptoms at seventy-four is never reassured as migraine.","Buerger disease is distal limb ischemia in young heavy smokers."]},
 {t:"Pulseless arm in a young woman",s:"A 27-year-old woman has months of fatigue, low-grade fever and left arm pain on carrying shopping. The left radial pulse is barely palpable, blood pressure is 88/60 in the left arm and 132/84 in the right, and a bruit is heard above the left clavicle. ESR and CRP are raised.",q:"Most likely diagnosis?",o:["Takayasu arteritis","Giant cell arteritis","Polyarteritis nodosa","Fibromuscular dysplasia alone","Kawasaki disease"],a:0,w:["A young woman with systemic inflammation, subclavian stenosis, pulseless arm, blood pressure discrepancy and bruit has Takayasu arteritis of the aorta and arch branches; CT or MR angiography confirms it.","Giant cell arteritis occurs over fifty in cranial arteries with headache and jaw claudication.","PAN attacks visceral medium arteries causing mononeuritis and gut or renal ischemia, not isolated arch branch pulselessness.","Fibromuscular dysplasia can bead arteries but does not explain fever and raised inflammatory markers with arch branch occlusion.","Kawasaki disease is a febrile mucocutaneous illness of children under five threatening coronary arteries."]},
 {t:"Foot drop, gut pain, hepatitis B",s:"A 52-year-old man develops a painful right foot drop, then a left wrist drop, livedo reticularis, post-prandial abdominal pain, hypertension and rising creatinine with a bland urine sediment. Lungs are clear. Hepatitis B surface antigen is positive and ANCA is negative. Renal angiography shows microaneurysms alternating with stenoses.",q:"Most likely diagnosis?",o:["Polyarteritis nodosa","Microscopic polyangiitis","Giant cell arteritis","Buerger disease","Kawasaki disease"],a:0,w:["Mononeuritis multiplex, mesenteric and renal ischemia, livedo, hepatitis B, ANCA negativity, clear lungs and a string of beads on angiography define polyarteritis nodosa, a medium vessel vasculitis sparing lungs and glomeruli.","Microscopic polyangiitis is small vessel ANCA disease with glomerulonephritis and often lung hemorrhage, the opposite pattern.","Giant cell arteritis is cranial large vessel disease over fifty with headache and vision risk.","Buerger disease is distal limb ischemia in young smokers, not visceral microaneurysms with hepatitis B.","Kawasaki disease affects febrile young children and coronary arteries."]},
 {t:"Five days of fever and red eyes",s:"A 3-year-old boy has six days of high fever unresponsive to antibiotics, bilateral red eyes without discharge, cracked red lips, a strawberry tongue, a widespread rash and red swollen hands. He is markedly irritable. CRP is very high.",q:"Most likely diagnosis and treatment?",o:["Kawasaki disease; IVIG plus aspirin and echocardiogram","Scarlet fever; penicillin alone","Polyarteritis nodosa; cyclophosphamide","Takayasu arteritis; aortic imaging","Measles; supportive care only"],a:0,w:["Fever beyond five days with non-exudative conjunctivitis, mucosal changes, rash and extremity changes in a child under five is Kawasaki disease; IVIG with aspirin within ten days protects the coronary arteries, and echocardiography checks them.","Scarlet fever can mimic rash and strawberry tongue but not this full picture with conjunctivitis and swollen hands, and missing Kawasaki risks coronary aneurysm.","PAN is an adult visceral medium vessel disease with mononeuritis, not a febrile mucocutaneous syndrome of toddlers.","Takayasu causes arch branch stenosis in young women.","Measles has cough, coryza and Koplik spots, and supportive care alone would miss the coronary treatment window."]}];
ANIM.lesson({slug:"large-medium-vessel-vasculitis",audio:1,les:["p-vasc"],title:"7.3 Large and medium vessel vasculitis",crumb:"Pathology · Blood vessels and heart",
 lede:"Vasculitis sorted by vessel size, then the large vessel pair — giant cell arteritis with jaw claudication, vision loss and steroids before biopsy, and Takayasu arteritis with pulseless arms — and the medium vessel pair — polyarteritis nodosa with its string of beads and hepatitis B link, and Kawasaki disease threatening coronary arteries — plus Buerger disease, infectious mimics such as syphilis, and when to biopsy versus image.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Framework</td><td>Sort vasculitis by predominant vessel size: large (aorta and major branches: giant cell, Takayasu), medium (main visceral arteries: PAN, Kawasaki), small (capillaries/venules: ANCA-associated and immune-complex), plus variable-vessel and single-organ forms</td></tr>
<tr><td>Wall injury</td><td>Transmural inflammation (T cell/macrophage in giant cell and Takayasu; immune complex/neutrophil in PAN); fibrinoid necrosis is smudgy bright-pink dead wall that weakens into aneurysm or rupture, while healing intimal hyperplasia and fibrosis cause stenosis and thrombosis</td></tr>
<tr><td>Giant cell arteritis</td><td>Over 50, women, Northern European ancestry; carotid branches especially temporal: new headache, scalp tenderness, jaw claudication, tender cord-like temporal artery; vision loss from ophthalmic occlusion is the feared complication</td></tr>
<tr><td>PMR and markers</td><td>Polymyalgia rheumatica (shoulder/hip girdle aching and morning stiffness) in about half; fever, weight loss, anemia, ESR/CRP usually markedly raised but normal markers do not exclude it</td></tr>
<tr><td>GCA pathology and treatment</td><td>Granulomatous transmural inflammation, giant cells at fragmented internal elastic lamina, skip lesions so sample a long segment; ultrasound halo sign; high-dose steroids immediately on suspicion (IV if vision threatened) — never delay for biopsy, which stays positive 1–2 weeks; tocilizumab spares steroids; watch for aortic aneurysm</td></tr>
<tr><td>Takayasu arteritis</td><td>Young women, classically East/South Asian, aorta and arch branches; systemic phase then pulseless phase: weak arm pulses, arm claudication, BP discrepancy between arms, subclavian/carotid bruits, renal artery hypertension; CTA/MRA (PET for activity); immunosuppression, revascularize only when quiet</td></tr>
<tr><td>Polyarteritis nodosa</td><td>Middle-aged, medium muscular arteries, minority hepatitis B driven, ANCA negative; renal hypertension/infarcts without glomerulonephritis, mesenteric ischemia, mononeuritis multiplex, livedo, nodules, testicular pain; spares lungs and glomeruli</td></tr>
<tr><td>PAN pathology</td><td>Segmental transmural fibrinoid necrosis with lesions of different ages side by side; microaneurysms at branch points alternating with stenoses give a string of beads on renal/mesenteric angiography; steroids plus cyclophosphamide if severe, antivirals and plasma exchange for hepatitis B disease</td></tr>
<tr><td>Kawasaki disease</td><td>Children under 5, East Asian predominance; fever at least 5 days plus four of five: bilateral non-exudative conjunctivitis, cracked lips/strawberry tongue, polymorphous rash, red swollen hands and feet (later periungual desquamation), large usually unilateral cervical node; incomplete disease still treated</td></tr>
<tr><td>Kawasaki treatment</td><td>Coronary arteritis destroys media and elastic lamina, causing aneurysm, thrombosis and infarction; IVIG plus aspirin within 10 days sharply reduces aneurysms; echocardiography at diagnosis and follow-up; steroids or infliximab for high-risk or resistant disease</td></tr>
<tr><td>Buerger disease</td><td>Thromboangiitis obliterans: young heavy smokers, segmental thrombosing inflammation of distal limb arteries, veins and nerves; ischemic digits, ulcers, gangrene, migratory thrombophlebitis, preserved proximal pulses, corkscrew collaterals; cellular thrombus with relatively preserved wall/elastic lamina; complete tobacco cessation is the treatment</td></tr>
<tr><td>Mimics</td><td>Syphilis: vasa vasorum endarteritis, ascending aortic aneurysm with tree-bark intima; endocarditis septic emboli and mycotic aneurysms; hepatitis B/C and HIV as triggers; atherosclerosis, fibromuscular dysplasia, segmental arterial mediolysis, cholesterol emboli, cocaine vasospasm — beading is a pattern, not a diagnosis</td></tr>
<tr><td>Diagnosis</td><td>Pattern of age, territory and organs; ESR/CRP, urinalysis (active sediment or lung hemorrhage redirects to small vessel disease), ANCA, complement, cryoglobulins, hepatitis/HIV/syphilis screen; biopsy accessible involved tissue (temporal artery, skin, muscle, nerve) at a symptomatic site; image unreachable arteries (ultrasound, CTA, MRA, catheter angiography, PET, echo)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Age separates the granulomatous pair:</b> over 50 with jaw claudication is giant cell arteritis; a young woman with pulseless arms and a BP gap is Takayasu — and steroids for threatened vision never wait for biopsy.</div>
<div class="pearl"><b>Medium vessel signatures:</b> mononeuritis plus renal and gut ischemia with clear lungs and a string of beads is PAN; five days of fever with red eyes and strawberry tongue in a toddler is Kawasaki, where IVIG and aspirin protect the coronaries.</div>
<div class="pearl"><b>Exclude impostors:</b> syphilitic aortitis, mycotic aneurysms from endocarditis and fibromuscular dysplasia mimic vasculitis — screen for infection before heavy immunosuppression, and match biopsy or imaging to the vessel size.</div></div>`,quiz:Q,cases:V});
