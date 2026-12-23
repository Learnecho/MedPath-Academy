/* Animated lesson: Valvular and rheumatic heart disease (MedPath Pathology, blood vessels and heart). Original content. */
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
const VALVE=(x,y,s=1,c='#d1344b')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle r="72" fill="#fde8eb" stroke="${c}" stroke-width="4"/><path d="M-62 -28 Q0 28 62 -28 Q0 -58 -62 -28" fill="#f6a8b8"/><path d="M-62 34 Q0 -20 62 34 Q0 66 -62 34" fill="#e0657a"/><ellipse cx="0" cy="2" rx="34" ry="10" fill="#fff"/></g>`;

SC.push({title:'Acute rheumatic fever: mimicry after sore throat',steps:[
 "Acute rheumatic fever is an immune disease that follows group A streptococcal pharyngitis by about two to four weeks, typically in children. It does not follow streptococcal skin infection, a classic distinction: the throat strains and host response set up the delayed cross-reaction, while impetigo points instead toward post-streptococcal glomerulonephritis.",
 "The mechanism is molecular mimicry. Antibodies and T cells raised against streptococcal M protein cross-react with similar epitopes in cardiac myosin and valve tissue, and with antigens in joints, skin and basal ganglia. The bacteria are usually gone; the immune response itself injures the heart and other tissues.",
 "Evidence of the preceding infection supports the diagnosis: raised antistreptolysin O or anti-D N A ase B titres, or a positive throat culture or rapid antigen test. Fever, raised inflammatory markers and a prolonged P R interval on the electrocardiogram are supporting features, not proof on their own."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Rheumatic fever: mimicry after pharyngitis','t-h2','data-s="0"')}
<g data-s="0">${VALVE(205,195,1)}${T(205,305,'2-4 weeks after sore throat','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'M protein mimics cardiac myosin','#fde8eb','#b3243a',13)}${PILL(565,205,'antibodies + T cells cross-react','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'pharyngitis yes; skin infection no','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'sore throat, then immune injury weeks later')}</g>
</svg>`});

SC.push({title:'Jones criteria, pancarditis and Aschoff bodies',steps:[
 "The Jones criteria organize the diagnosis. Major criteria are carditis, migratory polyarthritis of large joints, Sydenham chorea with involuntary movements, erythema marginatum with its serpiginous rash, and painless subcutaneous nodules. Two major, or one major plus two minor, with evidence of streptococcal infection, makes the case, especially in a child or adolescent.",
 "Carditis in rheumatic fever is a pancarditis: pericarditis with fibrinous exudate, myocarditis, and endocarditis with small verrucous vegetations along the lines of valve closure. Valve inflammation causes regurgitation acutely, most often mitral, and carditis is the feature that leaves permanent damage long after joints and skin have recovered completely.",
 "Microscopically, myocarditis shows Aschoff bodies: foci of fibrinoid necrosis ringed by activated macrophages called Anitschkow cells, with caterpillar-like chromatin, plus lymphocytes and occasional giant cells. Aschoff bodies are the pathognomonic lesion, and Anitschkow cells are their signature cell, marking active rheumatic inflammation in the myocardium."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Jones criteria and pancarditis','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Jones major',['carditis, arthritis','chorea, erythema','marginatum, nodules','+ strep evidence'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Pancarditis',['pericarditis','myocarditis','valve verrucae','acute regurgitation'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Aschoff body',['fibrinoid necrosis','Anitschkow cells','caterpillar chromatin','pathognomonic lesion'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'all three heart layers inflamed at once')}</g>
</svg>`});

SC.push({title:'Chronic rheumatic heart disease: fish-mouth mitral',steps:[
 "Repeated or severe rheumatic carditis heals by fibrosis. Leaflets thicken and retract, commissures fuse, and chordae shorten and fuse together. Years later the valve is stiff and deformed, so chronic rheumatic heart disease presents long after the childhood sore throat, often in young or middle-aged adults, often decades after the original illness.",
 "The mitral valve is affected most, then the aortic; right-sided involvement is uncommon and usually accompanies left-sided disease. Fused commissures and shortened chordae narrow the mitral orifice into a rigid slit, the classic fish-mouth or buttonhole stenosis seen from the left atrium, with thickened leaflets barely opening in diastole.",
 "Stenosis and regurgitation can coexist on the same scarred valve. Pure mitral stenosis is almost always rheumatic in origin, and combined mitral stenosis with aortic valve disease strongly suggests rheumatic disease rather than degenerative calcification alone. Prevention rests on treating streptococcal pharyngitis and long-term penicillin prophylaxis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chronic rheumatic disease: scarred, fused, stenotic','t-h2','data-s="0"')}
<g data-s="0"><ellipse cx="205" cy="195" rx="88" ry="62" fill="#fde8eb" stroke="#b3243a" stroke-width="4"/><path d="M130 195 Q205 165 280 195 Q205 225 130 195" fill="#7a1f33"/>${T(205,305,'fish-mouth mitral orifice','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'commissures fuse, chordae shorten','#fde8eb','#b3243a',13)}${PILL(565,205,'mitral first, then aortic valve','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'pure mitral stenosis: think rheumatic','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'childhood carditis, adult valve stenosis')}</g>
</svg>`});

SC.push({title:'Aortic stenosis: three roads to a narrow valve',steps:[
 "Aortic stenosis means the left ventricle must generate high pressure to eject through a narrowed aortic valve, so it hypertrophies concentrically. The commonest cause in older adults is calcific degeneration of a normal three-leaflet valve: wear, lipid and inflammation drive calcium nodules on the leaflets, sparing the commissures.",
 "A congenital bicuspid aortic valve, with two leaflets instead of three, calcifies decades earlier and presents in middle age. It also travels with dilation of the ascending aorta and coarctation, so a young or middle-aged patient with aortic stenosis should make you look for a bicuspid valve.",
 "Rheumatic aortic stenosis is the third road: commissural fusion accompanies leaflet thickening, and the mitral valve is almost always diseased too. So read the pattern: calcific nodules with open commissures suggest degeneration, two leaflets suggest bicuspid, and fused commissures with mitral disease suggest rheumatic, and that pattern recognition guides the whole workup here."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Aortic stenosis: calcific, bicuspid, rheumatic','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Calcific degeneration',['older adults, 3 leaflets','calcium nodules','commissures spared','commonest cause'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bicuspid valve',['congenital, 2 leaflets','calcifies earlier','ascending aorta dilates','coarctation link'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Rheumatic',['commissures fused','leaflets thickened','mitral disease too','scarred, not just calcific'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'age and commissures tell the cause')}</g>
</svg>`});

SC.push({title:'Aortic stenosis: SAD triad and murmur',steps:[
 "Severe aortic stenosis produces a fixed cardiac output that cannot rise with exertion, so symptoms appear precisely when demand increases. The classic symptom triad is S A D: syncope on exertion, angina from hypertrophied muscle outgrowing its coronary supply, and dyspnea from raised filling pressures and eventual heart failure. Symptoms mark a turning point in prognosis.",
 "The murmur is a harsh crescendo-decrescendo systolic ejection murmur at the right upper sternal border, radiating to the carotids, often with a slow-rising, small-volume pulse, pulsus parvus et tardus, and a soft or absent second heart sound when leaflets barely move, and the carotid upstroke feels delayed and diminished.",
 "The hypertrophied ventricle is stiff, so atrial contraction matters for filling, and losing it in atrial fibrillation can precipitate collapse. Once severe stenosis is symptomatic, the obstruction itself must be relieved, by surgical or transcatheter valve replacement; medicines cannot open a calcified valve, however carefully the symptoms are managed medically."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Aortic stenosis: syncope, angina, dyspnea','t-h2','data-s="0"')}
<g data-s="0">${PILL(215,145,'Syncope','#e3ecf9','#1f4a8a',15)}${PILL(400,145,'Angina','#fff4d6','#7a5400',15)}${PILL(585,145,'Dyspnea','#fde8eb','#b3243a',15)}${T(400,205,'SAD triad: fixed output cannot rise','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,268,'harsh ejection murmur radiating to carotids','#fde8eb','#b3243a',13)}${PILL(400,325,'slow-rising small pulse, soft A2','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,388,580,'symptomatic severe stenosis: replace the valve')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Rheumatic fever follows which strep infection?','Pharyngitis, not skin infection',"Checkpoint one. Pause and answer. First: acute rheumatic fever follows which group A streptococcal infection, throat or skin? The answer: pharyngitis, two to four weeks later, by molecular mimicry between M protein and cardiac tissue. Skin infection does not cause it, and that contrast is tested again and again."],
 ['Pathognomonic myocardial lesion of rheumatic fever?','Aschoff body with Anitschkow cells',"Second: what is the pathognomonic microscopic lesion in the myocardium, and its signature cell? The answer: the Aschoff body, fibrinoid necrosis ringed by Anitschkow macrophages with caterpillar chromatin, part of a pancarditis affecting pericardium, myocardium and valves together, and it confirms rheumatic carditis under the microscope."],
 ['Exertional syncope, angina and dyspnea with carotid murmur?','Severe aortic stenosis, SAD triad',"Third: exertional syncope, angina and dyspnea, with a harsh systolic ejection murmur radiating to the carotids and a slow-rising pulse. What lesion? The answer: severe aortic stenosis, whose fixed output cannot rise with exertion, however hard the hypertrophied ventricle works against the narrowed valve."]]));

SC.push({title:'Aortic regurgitation: leaflet or root',steps:[
 "Aortic regurgitation lets blood fall back into the left ventricle during diastole, volume-loading it, so the ventricle dilates and hypertrophies eccentrically. Causes divide into leaflet disease and aortic root dilation, because the leaflets fail to meet when the root stretches them apart, so structurally normal cusps can still leak severely.",
 "Root dilation comes from hypertension and aging, cystic medial degeneration in Marfan syndrome, a bicuspid valve aortopathy, and tertiary syphilis inflaming the ascending aorta. Leaflet causes include rheumatic scarring, infective endocarditis perforating a cusp, and a bicuspid valve that prolapses or calcifies unevenly over time.",
 "Acute aortic regurgitation is different and dangerous: sudden endocarditis or aortic dissection floods a normal-sized, non-compliant ventricle, pressures surge, and pulmonary edema with hypotension follows quickly. Chronic regurgitation is tolerated for years; acute regurgitation is a surgical emergency, because delay allows irreversible circulatory collapse to develop."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Aortic regurgitation: leaflet fails or root stretches','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Root dilation',['hypertension, aging','Marfan syndrome','bicuspid aortopathy','tertiary syphilis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Leaflet disease',['rheumatic scarring','endocarditis perforation','bicuspid prolapse','cusps fail to meet'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Acute AR',['dissection, endocarditis','normal-sized ventricle','pulmonary edema','surgical emergency'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'diastolic leak volume-loads the ventricle')}</g>
</svg>`});

SC.push({title:'Aortic regurgitation: wide pulse pressure signs',steps:[
 "Chronic severe aortic regurgitation ejects a large stroke volume, raising systolic pressure, then blood runs back into the ventricle and out to the periphery, so diastolic pressure falls. The result is a wide pulse pressure and a bounding, collapsing water-hammer pulse, felt best with the arm raised.",
 "The named peripheral signs all express that hyperdynamic circulation: head bobbing with each beat, De Musset sign; visible capillary pulsation in the nail bed, Quincke pulse; a pistol-shot sound over the femoral artery, Traube sign; and a to-and-fro femoral murmur, Duroziez sign, with light compression.",
 "The murmur itself is an early diastolic decrescendo blowing murmur at the left sternal border, heard best sitting forward in held expiration. A soft mid-diastolic rumble at the apex, the Austin Flint murmur, is the regurgitant jet fluttering the mitral leaflet, not true mitral stenosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Wide pulse pressure: the collapsing pulse','t-h2','data-s="0"')}
<g data-s="0"><path d="M70 250 L150 250 L185 130 L225 300 L260 250 L360 250" fill="none" stroke="#d1344b" stroke-width="7" stroke-linejoin="round"/>${T(215,345,'high systolic, low diastolic','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,140,'water-hammer pulse, Quincke, Traube','#fde8eb','#b3243a',13)}${PILL(575,205,'De Musset head bob, Duroziez murmur','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(575,275,'early diastolic decrescendo murmur','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'Austin Flint rumble is not mitral stenosis')}</g>
</svg>`});

SC.push({title:'Mitral stenosis: opening snap, big atrium, AF',steps:[
 "Mitral stenosis, almost always rheumatic, obstructs flow from left atrium to ventricle in diastole. Left atrial pressure rises, the atrium dilates, and pressure backs into the pulmonary veins, causing exertional dyspnea, orthopnea, hemoptysis from congested bronchial veins, and eventually pulmonary hypertension with right heart failure.",
 "A dilated, scarred left atrium is fertile ground for atrial fibrillation, which removes atrial contraction, shortens diastole when the rate is fast, and lets clot form in the stagnant atrium, risking systemic embolism and stroke. New atrial fibrillation can abruptly decompensate a previously stable patient.",
 "Auscultation gives the signature: a loud first heart sound, then an opening snap shortly after the second sound as the stiff leaflets tense, followed by a low-pitched mid-diastolic rumble at the apex with presystolic accentuation in sinus rhythm. The closer the snap to the second sound, the tighter the stenosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mitral stenosis: pressure trapped in the atrium','t-h2','data-s="0"')}
<g data-s="0"><circle cx="205" cy="185" r="78" fill="#fde8eb" stroke="#b3243a" stroke-width="4"/>${T(205,192,'LA','t-l','style="font-size:26px;fill:#b3243a"')}${T(205,305,'dilated left atrium, lung congestion','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'atrial fibrillation, atrial clot, stroke','#fde8eb','#b3243a',13)}${PILL(565,205,'pulmonary hypertension follows','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'loud S1, opening snap, diastolic rumble','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'opening snap plus rumble: mitral stenosis')}</g>
</svg>`});

SC.push({title:'Mitral regurgitation: volume back into the atrium',steps:[
 "Mitral regurgitation ejects part of each stroke volume backward into the left atrium, volume-loading atrium and ventricle, which both dilate. Chronic causes include mitral valve prolapse, rheumatic scarring, annular calcification, and a dilated ventricle pulling the leaflets apart, called functional or secondary regurgitation, where the leaflets themselves start out normal.",
 "Acute mitral regurgitation follows papillary muscle rupture after myocardial infarction, chordal rupture in prolapse, or endocarditis destroying a leaflet. A normal-sized, stiff atrium cannot absorb the sudden jet, so pulmonary edema and shock develop; a new murmur after infarction is papillary rupture until proven otherwise, and it needs urgent surgical assessment.",
 "The chronic murmur is holosystolic, blowing, loudest at the apex and radiating to the axilla, often with a soft first sound and a third heart sound from rapid filling. Unlike aortic stenosis, it does not radiate to the carotids, and handgrip, raising afterload, makes it louder, while reducing afterload tends to soften it."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mitral regurgitation: systole leaks backward','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Chronic MR',['prolapse, rheumatic','annular calcification','dilated ventricle pulls','atrium + ventricle dilate'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Acute MR',['papillary rupture, MI','chordal rupture','endocarditis','edema and shock'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Murmur',['holosystolic, blowing','apex radiating to axilla','soft S1, S3 gallop','handgrip makes louder'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'new murmur after MI: papillary rupture')}</g>
</svg>`});

SC.push({title:'Mitral valve prolapse: myxomatous leaflets, click',steps:[
 "Mitral valve prolapse is billowing of one or both leaflets into the left atrium during systole because the leaflets are redundant and the chordae elongated. The tissue change is myxomatous degeneration: excess mucopolysaccharide ground substance weakens the fibrous layer, so leaflets thicken, stretch and fail to coapt cleanly.",
 "It is common, often in young women, and associated with connective tissue disorders, above all Marfan syndrome, also Ehlers-Danlos and osteogenesis imperfecta. Most patients are asymptomatic; some report palpitations, atypical chest pain and anxiety-like symptoms, and a minority progress to significant regurgitation, chordal rupture or infective endocarditis over time.",
 "The examination signature is a mid-systolic click, as the prolapsing leaflet and chordae suddenly tense, followed by a late systolic murmur if regurgitation occurs. Standing or Valsalva shrinks ventricular volume, so the click moves earlier and the murmur lengthens; squatting does the opposite, delaying the click and shortening the murmur."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mitral prolapse: myxomatous leaflets billow back','t-h2','data-s="0"')}
<g data-s="0"><path d="M110 240 Q205 130 300 240" fill="none" stroke="#d1344b" stroke-width="12" stroke-linecap="round"/><path d="M110 240 L150 330 M300 240 L260 330" stroke="#e0657a" stroke-width="6"/>${T(205,368,'leaflet billows into atrium','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'myxomatous degeneration, long chordae','#fde8eb','#b3243a',13)}${PILL(565,205,'Marfan and connective tissue disease','#fff4d6','#7a5400',13)}</g>
<g data-s="2">${PILL(565,275,'mid-systolic click, late systolic murmur','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,388,580,'standing moves the click earlier')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Wide pulse pressure with water-hammer pulse?','Chronic aortic regurgitation',"Checkpoint two. Pause and answer. First: a bounding collapsing pulse, wide pulse pressure, capillary pulsation in the nail bed and an early diastolic murmur. What lesion? The answer: chronic aortic regurgitation, often from aortic root dilation, with signs such as Quincke pulse and Traube pistol-shot sound over the femoral artery."],
 ['Loud S1, opening snap, apical diastolic rumble?','Mitral stenosis, usually rheumatic',"Second: a loud first heart sound, an opening snap, then a low mid-diastolic rumble at the apex, with a dilated left atrium and atrial fibrillation. What lesion? The answer: mitral stenosis, almost always rheumatic, with fused commissures forming a fish-mouth orifice that obstructs diastolic filling of the ventricle."],
 ['Mid-systolic click, late murmur, Marfan habitus?','Mitral valve prolapse, myxomatous',"Third: a mid-systolic click and late systolic murmur in a tall patient with Marfan syndrome, the click moving earlier on standing. What lesion? The answer: mitral valve prolapse from myxomatous degeneration of leaflets and elongated chordae, most often involving the posterior mitral leaflet, producing that characteristic click and late murmur."]]));

SC.push({title:'Right-sided valves: tricuspid and pulmonic',steps:[
 "Right-sided valve disease is usually secondary. Tricuspid regurgitation most often follows right ventricular dilation from pulmonary hypertension or left heart disease, stretching the annulus so normal leaflets no longer meet. Primary causes include rheumatic disease, endocarditis in people who inject drugs, and carcinoid syndrome with serotonin excess.",
 "Carcinoid is the classic primary right-sided lesion: serotonin and other mediators from a metastatic neuroendocrine tumor fibrose the tricuspid and pulmonic valves, causing tricuspid regurgitation and pulmonic stenosis. The lungs inactivate these mediators, so left-sided valves are usually spared unless a shunt exists, or the tumor burden overwhelms pulmonary inactivation.",
 "Pulmonic stenosis is most often congenital, as in tetralogy of Fallot or Noonan syndrome, with a systolic ejection murmur at the left upper sternal border. Right-sided murmurs grow louder with inspiration, the Carvallo sign, because inspiration increases venous return to the right heart, augmenting right-sided flow and murmur intensity."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Right-sided valves: usually secondary, carcinoid aside','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Tricuspid regurgitation',['RV dilation stretches ring','pulmonary hypertension','endocarditis, IV drugs','rheumatic disease'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Carcinoid heart',['serotonin fibrosis','tricuspid regurgitation','pulmonic stenosis','left side spared'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Pulmonic stenosis',['usually congenital','tetralogy, Noonan','left upper sternal murmur','louder with inspiration'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'inspiration augments right-sided murmurs')}</g>
</svg>`});

SC.push({title:'Prosthetic valves and their complications',steps:[
 "Prosthetic valves come in two families. Mechanical valves, with tilting discs or bileaflets, are durable but thrombogenic, so they demand lifelong warfarin anticoagulation. Bioprosthetic tissue valves, from pig or cow pericardium, need no long-term anticoagulation but degenerate and calcify over ten to fifteen years, faster in the young.",
 "Complications cross both types: thrombosis can jam a mechanical leaflet, thromboembolism can stroke the brain, anticoagulation can bleed, and prosthetic valve endocarditis is destructive and hard to cure. Tissue valves add structural deterioration; both can leak around the sewing ring, a paravalvular leak causing regurgitation and hemolysis.",
 "Hemolysis from a paravalvular leak or a mechanical valve can cause anemia with schistocytes, and a suddenly muffled mechanical click, new murmur or heart failure after valve replacement demands urgent imaging. A prosthesis trades one disease for a lifelong set of managed risks that require surveillance for the rest of the patient life."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Prosthetic valves: durability versus clotting','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mechanical',['durable for decades','thrombogenic surface','lifelong warfarin','audible click'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bioprosthetic',['pig or cow tissue','no long anticoagulation','degenerates, calcifies','10-15 year lifespan'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Complications',['thrombosis, embolism','bleeding, endocarditis','paravalvular leak','hemolysis, anemia'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'new murmur after replacement: image urgently')}</g>
</svg>`});

SC.push({title:'Reading a valve lesion: load, timing, chamber',steps:[
 "Tie the lesions together by load. Stenosis is pressure overload: the chamber upstream hypertrophies concentrically, as the left ventricle does in aortic stenosis. Regurgitation is volume overload: chambers dilate eccentrically, as the ventricle does in aortic or mitral regurgitation. The chamber response tells you the lesion type, even before the murmur is fully characterized at the bedside.",
 "Timing narrows it further. Systolic murmurs are aortic or pulmonic stenosis and mitral or tricuspid regurgitation; diastolic murmurs are aortic or pulmonic regurgitation and mitral or tricuspid stenosis. Diastolic murmurs are essentially always pathologic, while soft systolic flow murmurs can be innocent, especially in children, pregnancy and high-output states.",
 "Finally ask acute or chronic. Chronic lesions remodel and compensate for years, with big chambers and classic peripheral signs. Acute regurgitation, from endocarditis, dissection or papillary rupture, floods unprepared chambers and presents with pulmonary edema and shock, often with a surprisingly soft murmur, because pressures equalize rapidly across the leaking valve."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Load, timing, tempo: read any valve lesion','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Load',['stenosis: pressure','concentric hypertrophy','regurgitation: volume','eccentric dilation'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Timing',['systolic: AS, PS, MR, TR','diastolic: AR, PR, MS, TS','diastolic always abnormal','flow murmurs can be soft'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Tempo',['chronic: remodeled, signs','acute: edema, shock','endocarditis, dissection','papillary rupture'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'chamber, timing and tempo name the lesion')}</g>
</svg>`});

SC.push({title:'Summary: rheumatic and valvular disease',steps:[
 "Line it up. Acute rheumatic fever follows streptococcal pharyngitis, not skin infection, by molecular mimicry; Jones criteria capture carditis, arthritis, chorea, erythema marginatum and nodules, the heart shows pancarditis, and Aschoff bodies with Anitschkow cells are pathognomonic. Scarring then fuses commissures into fish-mouth mitral stenosis.",
 "Aortic stenosis comes from calcific degeneration, a bicuspid valve or rheumatic fusion, and declares itself with the S A D triad and a carotid-radiating ejection murmur. Aortic regurgitation, often from root dilation, widens pulse pressure with a water-hammer pulse. Mitral stenosis gives an opening snap, a dilated atrium and atrial fibrillation.",
 "Mitral regurgitation blows holosystolically to the axilla; prolapse clicks from myxomatous leaflets, linked to Marfan syndrome. Right-sided disease is usually secondary, carcinoid excepted, and prosthetic valves trade durability against thrombosis, bleeding, endocarditis and degeneration. Load, timing and tempo read them all, from rheumatic scar to prosthesis."],
html:()=>TABLE('Valvular and rheumatic disease at a glance',['Lesion','Mechanism','Signature'],[
 ['Rheumatic fever','mimicry after pharyngitis','Jones criteria, Aschoff bodies',0],
 ['Chronic RHD','fibrosis, fused commissures','fish-mouth mitral stenosis',0],
 ['Aortic stenosis','calcific, bicuspid, rheumatic','SAD triad, carotid murmur',1],
 ['Aortic regurgitation','root dilation, leaflet failure','wide pulse pressure, Quincke',1],
 ['Mitral stenosis / MR','rheumatic; prolapse, dilation','opening snap; holosystolic to axilla',2],
 ['MVP / prosthetic','myxomatous; mechanical vs tissue','click; thrombosis, degeneration',2]],
 'pressure overload hypertrophies; volume overload dilates')});

const Q=[
 {q:"Acute rheumatic fever characteristically follows:",o:["Group A streptococcal pharyngitis, not skin infection","Group A streptococcal impetigo","Staphylococcal skin abscess","Viral upper respiratory infection"],a:0,e:"Rheumatic fever follows streptococcal pharyngitis by 2-4 weeks through molecular mimicry; streptococcal skin infection does not cause it, unlike post-streptococcal glomerulonephritis.",w:"Rheumatic fever follows streptococcal pharyngitis by 2-4 weeks through molecular mimicry; streptococcal skin infection does not cause it, unlike post-streptococcal glomerulonephritis."},
 {q:"The pathognomonic myocardial lesion of rheumatic fever is:",o:["Aschoff body with Anitschkow cells","Caseating granuloma","Verrucous vegetation on a valve","Myxomatous leaflet degeneration"],a:0,e:"Aschoff bodies, fibrinoid necrosis ringed by Anitschkow macrophages with caterpillar chromatin, are pathognomonic of rheumatic myocarditis within a pancarditis.",w:"Aschoff bodies, fibrinoid necrosis ringed by Anitschkow macrophages with caterpillar chromatin, are pathognomonic of rheumatic myocarditis within a pancarditis."},
 {q:"Which is a Jones major criterion?",o:["Sydenham chorea","Fever","Prolonged PR interval","Raised C-reactive protein"],a:0,e:"Major criteria are carditis, migratory polyarthritis, Sydenham chorea, erythema marginatum and subcutaneous nodules; fever, prolonged PR and raised inflammatory markers are minor.",w:"Major criteria are carditis, migratory polyarthritis, Sydenham chorea, erythema marginatum and subcutaneous nodules; fever, prolonged PR and raised inflammatory markers are minor."},
 {q:"Chronic rheumatic mitral stenosis shows a fish-mouth orifice because of:",o:["Commissural fusion with shortened, fused chordae","Calcific nodules sparing the commissures","Myxomatous thickening of leaflets","Serotonin-induced fibrosis"],a:0,e:"Rheumatic scarring thickens and retracts leaflets, fuses commissures and shortens chordae, narrowing the mitral orifice to a rigid fish-mouth slit.",w:"Rheumatic scarring thickens and retracts leaflets, fuses commissures and shortens chordae, narrowing the mitral orifice to a rigid fish-mouth slit."},
 {q:"Aortic stenosis presenting in middle age most suggests:",o:["Congenital bicuspid aortic valve","Calcific degeneration of a trileaflet valve","Carcinoid syndrome","Mitral valve prolapse"],a:0,e:"A bicuspid valve calcifies decades earlier than a normal trileaflet valve and associates with ascending aortic dilation and coarctation.",w:"A bicuspid valve calcifies decades earlier than a normal trileaflet valve and associates with ascending aortic dilation and coarctation."},
 {q:"The SAD triad of severe aortic stenosis is:",o:["Syncope, angina, dyspnea","Stenosis, anemia, dizziness","Syncope, arrhythmia, diarrhea","Shock, acidosis, dyspnea"],a:0,e:"Fixed cardiac output in severe aortic stenosis causes exertional syncope, angina from hypertrophied muscle, and dyspnea from raised filling pressures.",w:"Fixed cardiac output in severe aortic stenosis causes exertional syncope, angina from hypertrophied muscle, and dyspnea from raised filling pressures."},
 {q:"Wide pulse pressure with a water-hammer pulse and Quincke pulse indicates:",o:["Chronic aortic regurgitation","Mitral stenosis","Aortic stenosis","Tricuspid stenosis"],a:0,e:"Chronic aortic regurgitation raises systolic and lowers diastolic pressure, producing a collapsing pulse and peripheral signs such as Quincke capillary pulsation and Traube pistol-shot sound.",w:"Chronic aortic regurgitation raises systolic and lowers diastolic pressure, producing a collapsing pulse and peripheral signs such as Quincke capillary pulsation and Traube pistol-shot sound."},
 {q:"An opening snap followed by an apical mid-diastolic rumble indicates:",o:["Mitral stenosis","Aortic regurgitation","Mitral valve prolapse","Pulmonic stenosis"],a:0,e:"Stiff rheumatic mitral leaflets produce a loud S1, an opening snap after S2, and a low mid-diastolic rumble; the dilated left atrium predisposes to atrial fibrillation.",w:"Stiff rheumatic mitral leaflets produce a loud S1, an opening snap after S2, and a low mid-diastolic rumble; the dilated left atrium predisposes to atrial fibrillation."},
 {q:"Mitral valve prolapse is caused by:",o:["Myxomatous degeneration with redundant leaflets and elongated chordae","Commissural fusion","Calcific nodules on leaflets","Bacterial vegetations"],a:0,e:"Myxomatous degeneration weakens leaflets with excess ground substance; leaflets billow into the atrium with a mid-systolic click, and Marfan syndrome is a classic association.",w:"Myxomatous degeneration weakens leaflets with excess ground substance; leaflets billow into the atrium with a mid-systolic click, and Marfan syndrome is a classic association."},
 {q:"Mechanical prosthetic valves require lifelong warfarin because they are:",o:["Thrombogenic, risking valve thrombosis and embolism","Prone to calcific degeneration in 2 years","Made of pig pericardium","Always infected"],a:0,e:"Mechanical valves are durable but thrombogenic, so lifelong anticoagulation prevents leaflet thrombosis and thromboembolism, at the cost of bleeding risk; tissue valves degenerate instead.",w:"Mechanical valves are durable but thrombogenic, so lifelong anticoagulation prevents leaflet thrombosis and thromboembolism, at the cost of bleeding risk; tissue valves degenerate instead."}];
const V=[
 {t:"Migratory joints after sore throat",s:"A 9-year-old girl develops fever and painful swollen knees, then ankles, three weeks after a streptococcal sore throat. Examination finds a new mitral regurgitation murmur and a serpiginous rash with pale centers. Antistreptolysin O titre is high.",q:"Most likely diagnosis?",o:["Acute rheumatic fever","Infective endocarditis","Kawasaki disease","Septic arthritis","Post-streptococcal glomerulonephritis"],a:0,w:["Migratory polyarthritis, carditis and erythema marginatum weeks after streptococcal pharyngitis with raised ASO meet Jones criteria for acute rheumatic fever.","Endocarditis causes vegetations, fever and embolic phenomena, not migratory arthritis with erythema marginatum after pharyngitis.","Kawasaki causes mucocutaneous changes and coronary aneurysms in young children, without this streptococcal link.","Septic arthritis is usually a single hot joint with bacteria in the joint, not migratory large-joint arthritis with carditis.","Glomerulonephritis follows throat or skin infection with hematuria and hypertension, not carditis and migratory arthritis."]},
 {t:"Exertional syncope in an older man",s:"A 78-year-old man reports exertional syncope, chest tightness and breathlessness climbing stairs. He has a harsh crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids, a slow-rising small-volume pulse, and a soft second heart sound.",q:"Most likely lesion and cause?",o:["Aortic stenosis from calcific degeneration","Mitral stenosis from rheumatic disease","Aortic regurgitation from root dilation","Mitral prolapse from myxomatous change","Tricuspid regurgitation from carcinoid"],a:0,w:["The SAD triad, carotid-radiating ejection murmur and pulsus parvus et tardus indicate severe aortic stenosis, most often calcific degeneration at this age.","Mitral stenosis gives an opening snap and diastolic rumble, not an ejection murmur radiating to carotids.","Aortic regurgitation gives a wide pulse pressure and early diastolic murmur.","Prolapse gives a mid-systolic click and late systolic murmur.","Carcinoid affects right-sided valves with a holosystolic murmur louder on inspiration."]},
 {t:"Collapsing pulse and diastolic murmur",s:"A 45-year-old tall man with long fingers and lens dislocation has blood pressure 150/55, a bounding collapsing pulse, visible nail-bed capillary pulsation, and an early diastolic decrescendo murmur at the left sternal border. Echocardiography shows a dilated aortic root.",q:"Most likely mechanism?",o:["Aortic regurgitation from root dilation in Marfan syndrome","Mitral stenosis from rheumatic fusion","Aortic stenosis from a bicuspid valve","Mitral regurgitation from papillary rupture","Pulmonic stenosis from carcinoid fibrosis"],a:0,w:["Marfan syndrome causes cystic medial degeneration and aortic root dilation, stretching leaflets apart into aortic regurgitation with wide pulse pressure and Quincke pulse.","Mitral stenosis narrows pulse pressure and gives an opening snap with diastolic rumble.","Aortic stenosis gives a slow-rising pulse and systolic ejection murmur.","Papillary rupture causes acute mitral regurgitation with pulmonary edema after infarction.","Carcinoid fibroses right-sided valves, causing tricuspid regurgitation and pulmonic stenosis."]},
 {t:"Click that moves on standing",s:"A 28-year-old woman has palpitations and atypical chest pain. Examination finds a mid-systolic click followed by a late systolic murmur at the apex; on standing the click moves earlier and the murmur lengthens, while squatting delays the click.",q:"Most likely diagnosis?",o:["Mitral valve prolapse","Mitral stenosis","Aortic stenosis","Hypertrophic cardiomyopathy","Atrial septal defect"],a:0,w:["A mid-systolic click with late systolic murmur that moves earlier when ventricular volume falls on standing is classic for myxomatous mitral valve prolapse.","Mitral stenosis gives a loud S1, opening snap and mid-diastolic rumble.","Aortic stenosis gives a harsh ejection murmur radiating to the carotids.","Hypertrophic cardiomyopathy gives a systolic murmur that intensifies on standing, without a prolapse click pattern.","Atrial septal defect gives fixed splitting of S2 and a flow murmur, not a click."]}];
ANIM.lesson({slug:"valvular-rheumatic-disease",audio:1,les:["p-valve"],title:"8.3 Valvular and rheumatic heart disease",crumb:"Pathology · Blood vessels and heart",
 lede:"How molecular mimicry after streptococcal pharyngitis causes acute rheumatic fever — Jones criteria, pancarditis, Aschoff bodies — and scars valves into chronic rheumatic disease with fish-mouth mitral stenosis; then each valve lesion in turn: aortic stenosis and regurgitation, mitral stenosis, regurgitation and prolapse, right-sided disease, and prosthetic valve complications.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Acute rheumatic fever</td><td>Follows group A streptococcal pharyngitis by 2-4 weeks, not skin infection; molecular mimicry between M protein and cardiac myosin/valve tissue; raised ASO or anti-DNase B</td></tr>
<tr><td>Jones criteria</td><td>Major: carditis, migratory polyarthritis, Sydenham chorea, erythema marginatum, subcutaneous nodules; minor: fever, raised inflammatory markers, prolonged PR, arthralgia; plus evidence of streptococcal infection</td></tr>
<tr><td>Pancarditis / Aschoff</td><td>Pericarditis, myocarditis and endocarditis with small verrucae along closure lines; Aschoff bodies with Anitschkow caterpillar cells are pathognomonic</td></tr>
<tr><td>Chronic RHD</td><td>Fibrosis, leaflet thickening/retraction, commissural fusion, shortened fused chordae; mitral first then aortic; fish-mouth/buttonhole mitral stenosis; pure MS is almost always rheumatic</td></tr>
<tr><td>Aortic stenosis</td><td>Calcific degeneration in older adults (nodules, commissures spared), bicuspid valve calcifying earlier with ascending aorta dilation, or rheumatic fusion with mitral disease; SAD triad syncope-angina-dyspnea; harsh ejection murmur to carotids, slow-rising small pulse, soft A2</td></tr>
<tr><td>Aortic regurgitation</td><td>Root dilation (hypertension, Marfan, bicuspid aortopathy, syphilis) or leaflet disease (rheumatic, endocarditis); wide pulse pressure, water-hammer pulse, Quincke, Traube, Duroziez, De Musset signs; early diastolic decrescendo murmur; Austin Flint rumble is not MS; acute AR is a surgical emergency</td></tr>
<tr><td>Mitral stenosis</td><td>Rheumatic; raised LA pressure, dilated atrium, atrial fibrillation with clot and stroke risk, pulmonary hypertension; loud S1, opening snap, mid-diastolic rumble</td></tr>
<tr><td>Mitral regurgitation</td><td>Prolapse, rheumatic, annular calcification, dilated ventricle (functional); acute from papillary rupture after MI, chordal rupture, endocarditis; holosystolic murmur apex to axilla</td></tr>
<tr><td>Mitral prolapse</td><td>Myxomatous degeneration, redundant leaflets, elongated chordae; Marfan and connective tissue associations; mid-systolic click, late systolic murmur, click earlier on standing/Valsalva</td></tr>
<tr><td>Right-sided</td><td>TR usually secondary to RV dilation/pulmonary hypertension; carcinoid serotonin fibroses tricuspid (regurgitation) and pulmonic (stenosis), left side spared; pulmonic stenosis usually congenital; right-sided murmurs louder with inspiration</td></tr>
<tr><td>Prosthetic valves</td><td>Mechanical: durable, thrombogenic, lifelong warfarin. Bioprosthetic: no long anticoagulation, degenerates/calcifies in 10-15 years. Complications: thrombosis, thromboembolism, bleeding, prosthetic endocarditis, paravalvular leak with hemolysis</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Throat, not skin:</b> rheumatic fever follows streptococcal pharyngitis by mimicry; Jones major criteria plus pancarditis and Aschoff bodies with Anitschkow cells make the diagnosis, and scarring leaves fish-mouth mitral stenosis.</div>
<div class="pearl"><b>Murmur signatures:</b> carotid ejection murmur with SAD triad is aortic stenosis; wide pulse pressure with collapsing pulse is aortic regurgitation; opening snap with diastolic rumble is mitral stenosis; click with late murmur is prolapse.</div>
<div class="pearl"><b>Load and tempo:</b> stenosis pressure-overloads and hypertrophies, regurgitation volume-overloads and dilates; acute regurgitation floods unprepared chambers and is an emergency despite a soft murmur.</div></div>`,quiz:Q,cases:V});
