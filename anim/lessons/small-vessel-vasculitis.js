/* Animated lesson: Small vessel vasculitis: ANCA and immune complex (MedPath Pathology, blood vessels and heart). Original content. */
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
const VESSEL=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M-150 -42 L150 -42 L150 42 L-150 42 Z" fill="#f6c9d1" stroke="#b3243a" stroke-width="3"/><path d="M-150 -18 L150 -18 L150 18 L-150 18 Z" fill="#fff0f2"/>${[-110,-55,0,55,110].map(dx=>`<ellipse cx="${dx}" cy="0" rx="22" ry="11" fill="#e0657a"/>`).join('')}${[[-90,-30],[-20,30],[45,-30],[105,28]].map(([dx,dy])=>`<circle cx="${dx}" cy="${dy}" r="9" fill="#7a2a4a"/>`).join('')}</g>`;
const GLOM=(x,y,mode)=>`<g transform="translate(${x} ${y})"><circle r="58" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/>${[0,45,90,135,180,225,270,315].map(a=>`<circle cx="${Math.cos(a*Math.PI/180)*34}" cy="${Math.sin(a*Math.PI/180)*34}" r="15" fill="none" stroke="#d1344b" stroke-width="6"/>`).join('')}${mode==='linear'?`<circle r="50" fill="none" stroke="#1f8a4c" stroke-width="5" stroke-dasharray="2 0"/>`:mode==='granular'?[[-28,-20],[18,-32],[30,16],[-12,28],[2,0]].map(([dx,dy])=>`<circle cx="${dx}" cy="${dy}" r="7" fill="#1f8a4c"/>`).join(''):''}</g>`;

SC.push({title:'Small vessels, three mechanisms',steps:[
 "Small vessel vasculitis inflames arterioles, capillaries and venules, so the clues are in skin, kidney glomeruli, lung capillaries, gut and peripheral nerves. Palpable purpura, hematuria with dysmorphic red cells, and alveolar hemorrhage all point to this compartment.",
 "Sort by mechanism first. ANCA-associated vasculitis is pauci-immune: neutrophil-driven necrosis with little or no immunoglobulin deposited in the vessel wall. Immune-complex vasculitis deposits antigen-antibody complexes that activate complement and recruit neutrophils. Anti-GBM disease is antibody bound directly to basement membrane.",
 "That single sort predicts the biopsy immunofluorescence: pauci-immune means scant staining, immune complex means granular deposits, and anti-GBM means smooth linear IgG. Learn the mechanism, and the diseases, antibodies and biopsy patterns fall into place."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Small vessels: sort by what injures the wall','t-h2','data-s="0"')}
<g data-s="0">${VESSEL(400,145)}${T(400,225,'arterioles · capillaries · venules: skin, glomeruli, lung, gut, nerve','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(170,295,'ANCA: pauci-immune','#fde8eb','#b3243a',13)}${PILL(400,295,'immune complex: granular','#fff4d6','#7a5400',13)}${PILL(640,295,'anti-GBM: linear IgG','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,352,620,'mechanism predicts immunofluorescence')}</g>
</svg>`});

SC.push({title:'GPA: granulomas, airway, lung, kidney',steps:[
 "Granulomatosis with polyangiitis, GPA, is the c-ANCA disease: cytoplasmic ANCA against proteinase 3, PR3. Necrotizing granulomatous inflammation of the upper airway causes chronic sinusitis, bloody nasal discharge, otitis, and destruction of nasal cartilage with a saddle-nose deformity.",
 "In the lung, GPA forms nodules and masses that cavitate, sometimes with hemorrhage. Subglottic stenosis can narrow the airway. The combination of destructive sinus disease plus cavitary lung nodules is GPA until proven otherwise, and infection and malignancy must be excluded.",
 "In the kidney, GPA causes a pauci-immune crescentic glomerulonephritis: rapidly rising creatinine, hematuria and red cell casts, with fibrinoid necrosis and crescents on biopsy but scant immunoglobulin staining. Upper airway, lung and kidney: that triad is the GPA signature."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'GPA: c-ANCA / PR3, granulomas plus small vessels','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Upper airway',['chronic sinusitis','bloody nasal discharge','saddle-nose deformity','otitis, subglottic stenosis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Lung',['nodules and masses','that cavitate','alveolar hemorrhage','exclude infection, cancer'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Kidney',['pauci-immune','crescentic GN','red cell casts','rapid creatinine rise'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'destructive sinus + cavitary nodules + crescentic GN')}</g>
</svg>`});

SC.push({title:'MPA: lung hemorrhage and kidney, no granuloma',steps:[
 "Microscopic polyangiitis, MPA, is usually p-ANCA positive: perinuclear ANCA against myeloperoxidase, MPO. It is a necrotizing small vessel vasculitis without granulomatous inflammation and characteristically without the destructive upper airway disease of GPA.",
 "The classic pairing is pulmonary capillaritis with alveolar hemorrhage, cough, breathlessness, hemoptysis and falling hemoglobin, together with pauci-immune crescentic glomerulonephritis. That lung-kidney, or pulmonary-renal, syndrome demands urgent ANCA and anti-GBM testing.",
 "Skin purpura, peripheral neuropathy and gut ischemia can occur, as in other ANCA diseases. The exam discriminator is negative space: pulmonary-renal disease with p-ANCA and MPO, no granulomas and no saddle nose, points to MPA rather than GPA."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MPA: p-ANCA / MPO, pulmonary-renal, no granuloma','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,125,'p-ANCA against myeloperoxidase (MPO)','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1">${PILL(225,210,'lung: capillaritis, hemorrhage','#fde8eb','#b3243a',13)}${PILL(575,210,'kidney: pauci-immune crescentic GN','#fff4d6','#7a5400',13)}${T(400,275,'pulmonary-renal syndrome: test ANCA and anti-GBM urgently','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2">${PILL(400,330,'no granulomas · no destructive upper airway disease','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2" class="pop tb">${BAR(150,378,500,'MPA is defined as much by what is absent')}</g>
</svg>`});

SC.push({title:'EGPA: asthma, eosinophils, neuropathy',steps:[
 "Eosinophilic granulomatosis with polyangiitis, EGPA, begins with asthma and allergic rhinosinusitis, often with nasal polyps, followed by striking blood and tissue eosinophilia. Asthma that precedes systemic vasculitis by years is the historical clue.",
 "Then vasculitis appears: palpable purpura, mononeuritis multiplex with painful asymmetric foot or wrist drop, gut involvement, and eosinophilic myocarditis, which is a major cause of death. Lung infiltrates are typically transient and migratory rather than cavitary masses.",
 "Only about a third to a half of patients are ANCA positive, usually p-ANCA against MPO, and ANCA-positive patients more often have glomerulonephritis and neuropathy. Asthma plus eosinophilia plus neuropathy: think EGPA, and check the heart."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'EGPA: asthma first, then eosinophilic vasculitis','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Prodrome',['asthma','allergic rhinosinusitis','nasal polyps','years before vasculitis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Vasculitic phase',['blood eosinophilia','mononeuritis multiplex','purpura, gut disease','eosinophilic myocarditis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','ANCA',['positive in a minority','usually p-ANCA / MPO','more GN and neuropathy','when ANCA is positive'],13)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'asthma + eosinophilia + neuropathy: check the heart')}</g>
</svg>`});

SC.push({title:'How ANCA injures vessels',steps:[
 "ANCA are autoantibodies to neutrophil granule proteins, PR3 or MPO. Primed neutrophils display these antigens on their surface; ANCA binding activates them, causing degranulation, reactive oxygen species and neutrophil extracellular traps that damage endothelium.",
 "The result is fibrinoid necrosis of small vessels with surprisingly little immunoglobulin or complement deposited in the wall, hence pauci-immune. In glomeruli, capillary necrosis ruptures into Bowman's space, fibrin leaks, and parietal cells proliferate into crescents that crush the tuft.",
 "ANCA testing should be antigen-specific for PR3 and MPO, not pattern alone, because p-ANCA staining can be mimicked by antinuclear antibodies. And ANCA can be negative in genuine disease, so biopsy of kidney, skin, nerve or lung still anchors the diagnosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ANCA turns neutrophils against the vessel wall','t-h2','data-s="0"')}
<g data-s="0"><circle cx="200" cy="185" r="58" fill="#f6f8fb" stroke="#7a2a4a" stroke-width="3"/>${[[-22,-14],[20,-20],[26,18],[-18,24],[0,0]].map(([dx,dy])=>`<circle cx="${200+dx}" cy="${185+dy}" r="10" fill="#7a2a4a"/>`).join('')}
${T(200,278,'primed neutrophil: PR3 / MPO displayed','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="0">${ARR(275,185,420,185,'#d1344b')}</g>
<g data-s="1">${VESSEL(590,185)}${T(590,278,'fibrinoid necrosis, scant immune deposits','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(90,340,620,'test PR3 and MPO antigen; biopsy still anchors diagnosis')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Saddle nose, cavitary lung nodules, crescentic GN?','GPA: c-ANCA against PR3',"Checkpoint one. Pause and answer. First: destructive sinusitis with saddle nose, cavitary lung nodules and pauci-immune crescentic glomerulonephritis. Which disease and antibody? The answer: granulomatosis with polyangiitis, GPA, with c-ANCA against proteinase 3."],
 ['Pulmonary hemorrhage + GN, p-ANCA, no granuloma?','Microscopic polyangiitis (MPA)',"Second: alveolar hemorrhage with crescentic glomerulonephritis, p-ANCA against MPO, and no granulomas or upper airway destruction. The answer: microscopic polyangiitis, MPA, a pulmonary-renal syndrome."],
 ['Asthma, eosinophilia, foot drop?','EGPA: check for myocarditis',"Third: long-standing asthma, marked eosinophilia and a painful asymmetric foot drop. The answer: eosinophilic granulomatosis with polyangiitis, EGPA. Remember eosinophilic myocarditis as a major danger."]]));

SC.push({title:'IgA vasculitis: the childhood tetrad',steps:[
 "IgA vasculitis, formerly Henoch-Schönlein purpura, is the commonest childhood small vessel vasculitis, often after an upper respiratory infection. IgA-dominant immune complexes deposit in vessel walls and glomerular mesangium, so immunofluorescence shows granular IgA.",
 "The tetrad is palpable purpura over buttocks and legs, arthritis or arthralgia, abdominal pain from gut wall vasculitis, sometimes with intussusception, and glomerulonephritis with hematuria. Platelets and coagulation are normal: this purpura is vascular, not thrombocytopenic.",
 "Most children recover, but kidney involvement determines long-term prognosis, and the glomerular lesion is indistinguishable from IgA nephropathy. Adults get IgA vasculitis too, with more severe renal disease. Purpura plus joints plus belly plus kidney in a child: IgA."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'IgA vasculitis: purpura, joints, belly, kidney','t-h2','data-s="0"')}
<g data-s="0">${[['purpura','buttocks, legs',115,'#fde8eb','#b3243a'],['joints','arthritis',300,'#fff4d6','#7a5400'],['belly','abdominal pain',485,'#e3ecf9','#1f4a8a'],['kidney','hematuria, GN',670,'#e3f5ea','#1f6b3c']].map(([a,b,x,bg,fg])=>`<circle cx="${x}" cy="155" r="52" fill="${bg}"/>${T(x,150,a,'t-l','style="font-size:16px;fill:'+fg+'"')}${T(x,235,b,'t-s','style="font-size:13px;font-weight:700"')}`).join('')}</g>
<g data-s="1">${PILL(400,300,'platelets normal: vascular purpura, not low platelets','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(100,352,600,'granular IgA deposits; kidney decides prognosis')}</g>
</svg>`});

SC.push({title:'Hypersensitivity and leukocytoclastic vasculitis',steps:[
 "Cutaneous leukocytoclastic vasculitis is the common pattern of immune-complex injury in skin: palpable purpura, often on the lower legs, with biopsy showing neutrophils, nuclear dust from fragmented neutrophil nuclei, called leukocytoclasia, and fibrinoid necrosis of postcapillary venules.",
 "Triggers include drugs such as antibiotics, infections including streptococcus and viral hepatitis, and underlying autoimmune disease or malignancy. When disease is confined to skin and a drug is the trigger, stopping the drug often settles it, but systemic features must be sought.",
 "Leukocytoclastic describes a biopsy pattern, not one disease: IgA vasculitis, cryoglobulinemic vasculitis and urticarial vasculitis can all show it. The workup asks three questions: what triggered it, which organs are involved, and what does immunofluorescence show?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Leukocytoclastic: neutrophils, nuclear dust, venules','t-h2','data-s="0"')}
<g data-s="0">${VESSEL(400,150)}${[[-120,55],[-40,62],[45,58],[120,64],[0,-62],[-85,-60]].map(([dx,dy])=>`<circle cx="${400+dx}" cy="${150+dy}" r="5" fill="#7a2a4a"/>`).join('')}
${T(400,255,'palpable purpura · leukocytoclasia · fibrinoid necrosis','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(225,320,'triggers: drugs, infections','#fde8eb','#b3243a',13)}${PILL(575,320,'also autoimmune disease, cancer','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,372,620,'a biopsy pattern, not a single disease: find trigger and organs')}</g>
</svg>`});

SC.push({title:'Cryoglobulinemic vasculitis and hepatitis C',steps:[
 "Cryoglobulins are immunoglobulins that precipitate in the cold and redissolve on warming. In mixed cryoglobulinemia, usually type two, a monoclonal IgM with rheumatoid factor activity complexes with polyclonal IgG, depositing in small vessels and glomeruli.",
 "The classic driver is chronic hepatitis C infection. Patients develop palpable purpura of the legs, arthralgia, weakness, peripheral neuropathy and a membranoproliferative glomerulonephritis. The old triad is purpura, weakness and arthralgia: Meltzer's triad.",
 "Laboratory clues are a very low C4 with relatively preserved C3, positive rheumatoid factor, and detectable cryoglobulins, if the sample is kept warm until testing. Treat the hepatitis C, and the vasculitis often follows; severe organ disease may need immunosuppression or plasma exchange."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cryoglobulinemic vasculitis: think hepatitis C','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','The complex',['precipitates in cold','monoclonal IgM','rheumatoid factor','plus polyclonal IgG'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','The patient',['chronic hepatitis C','leg purpura, arthralgia','weakness, neuropathy','membranoproliferative GN'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Laboratory clues',['very low C4','rheumatoid factor positive','keep sample warm','treat the hepatitis C'],13)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'purpura + neuropathy + GN + low C4: test HCV')}</g>
</svg>`});

SC.push({title:'Anti-GBM disease: Goodpasture syndrome',steps:[
 "Anti-glomerular basement membrane disease is autoantibody against the alpha-3 chain of type four collagen in glomerular and alveolar basement membranes. When lung and kidney are both involved, it is called Goodpasture syndrome.",
 "The kidney lesion is a rapidly progressive crescentic glomerulonephritis, and immunofluorescence shows smooth, linear IgG coating the glomerular basement membrane, in sharp contrast to the granular deposits of immune complexes and the scant staining of ANCA disease.",
 "Alveolar hemorrhage follows the same antibody binding in lung, sometimes unmasked by smoking or hydrocarbon exposure. This is an emergency: plasma exchange to remove antibody, plus immunosuppression to stop its production, started before irreversible kidney failure."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Anti-GBM: linear IgG on basement membrane','t-h2','data-s="0"')}
<g data-s="0">${GLOM(230,190,'linear')}${T(230,282,'smooth linear IgG','t-s','style="font-size:14px;font-weight:700"')}
${PILL(575,150,'anti–type IV collagen antibody','#e3f5ea','#1f6b3c',13)}${PILL(575,215,'kidney: crescentic GN · lung: hemorrhage','#fde8eb','#b3243a',13)}</g>
<g data-s="1">${PILL(400,330,'Goodpasture = anti-GBM with lung plus kidney','#fff4d6','#7a5400',13)}</g>
<g data-s="2" class="pop tb">${BAR(90,378,620,'emergency: plasma exchange plus immunosuppression')}</g>
</svg>`});

SC.push({title:'Urticarial vasculitis and other immune complexes',steps:[
 "Urticarial vasculitis looks like hives but behaves like vasculitis: wheals persist beyond twenty-four hours in one spot, burn or hurt more than they itch, and leave bruise-like discoloration. Biopsy shows leukocytoclastic vasculitis rather than simple urticaria.",
 "The hypocomplementemic form, with low C1q, C3 and C4 and anti-C1q antibodies, associates with systemic lupus and can involve kidney, lung and eyes. Normocomplementemic disease is more often skin-limited. Complement level therefore stratifies the workup.",
 "Other immune-complex small vessel diseases follow the same grammar: lupus vasculitis, rheumatoid vasculitis, and serum sickness after foreign protein, with fever, rash and arthralgia days after exposure. Granular deposits, complement consumption and a trigger tie them together."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Urticarial vasculitis: hives that stay and stain','t-h2','data-s="0"')}
<g data-s="0">${[[-160,0],[-55,-35],[55,25],[165,-20]].map(([dx,dy])=>`<ellipse cx="${400+dx}" cy="${165+dy}" rx="62" ry="34" fill="#f6c9d1" stroke="#b3243a" stroke-width="3"/>`).join('')}
${T(400,255,'wheals over 24 hours · burning · leave bruising','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,315,'hypocomplementemic: low C1q, C3, C4 · anti-C1q · lupus link','#e3ecf9','#1f4a8a',12)}</g>
<g data-s="2" class="pop tb">${BAR(90,368,620,'granular deposits + complement use + a trigger')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Child: buttock purpura, belly pain, hematuria?','IgA vasculitis, normal platelets',"Checkpoint two. Pause and answer. First: a child with palpable purpura over buttocks and legs, arthritis, abdominal pain and hematuria, with normal platelets. The answer: IgA vasculitis, with granular IgA deposits in vessels and glomeruli."],
 ['HCV, purpura, neuropathy, very low C4?','Cryoglobulinemic vasculitis',"Second: chronic hepatitis C, leg purpura, peripheral neuropathy, membranoproliferative glomerulonephritis and a very low C4. The answer: mixed cryoglobulinemic vasculitis, monoclonal IgM rheumatoid factor complexed with IgG."],
 ['Linear IgG on biopsy, lung hemorrhage, GN?','Anti-GBM (Goodpasture) disease',"Third: rapidly progressive glomerulonephritis with alveolar hemorrhage and smooth linear IgG on immunofluorescence. The answer: anti-GBM disease, Goodpasture syndrome, needing urgent plasma exchange."]]));

SC.push({title:'Raynaud: primary versus secondary',steps:[
 "Raynaud phenomenon is episodic digital vasospasm, classically white from ischemia, then blue from deoxygenation, then red on reperfusion, triggered by cold or emotion. It is a vasospastic symptom, not itself a vasculitis, but it flags underlying connective tissue disease.",
 "Primary Raynaud is common, begins young, is symmetric, and causes no tissue loss, with normal nailfold capillaries and negative autoantibodies. Secondary Raynaud starts later, is asymmetric or severe, and produces digital ulcers, pitting scars or gangrene.",
 "The classic secondary association is systemic sclerosis, scleroderma, including limited disease once called CREST: calcinosis, Raynaud, esophageal dysmotility, sclerodactyly and telangiectasia. Abnormal nailfold capillaries, anticentromere or anti-Scl-70 antibodies and ulcers demand a scleroderma workup."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Raynaud: white, blue, red — primary or secondary?','t-h2','data-s="0"')}
<g data-s="0">${[['white','ischemia',210,'#f6f8fb','#13284d'],['blue','deoxygenation',400,'#e3ecf9','#1f4a8a'],['red','reperfusion',590,'#fde8eb','#b3243a']].map(([a,b,x,bg,fg])=>`<circle cx="${x}" cy="140" r="48" fill="${bg}" stroke="#dfe5ef" stroke-width="2"/>${T(x,147,a,'t-l','style="font-size:16px;fill:'+fg+'"')}${T(x,215,b,'t-s','style="font-size:13px;font-weight:700"')}`).join('')}</g>
<g data-s="1">${PILL(225,285,'primary: young, symmetric, no ulcers','#e3f5ea','#1f6b3c',12)}${PILL(575,285,'secondary: ulcers, abnormal capillaries','#fde8eb','#b3243a',12)}</g>
<g data-s="2" class="pop tb">${BAR(80,340,640,'secondary Raynaud: think systemic sclerosis / CREST')}</g>
</svg>`});

SC.push({title:'Laboratory and biopsy: reading the patterns',steps:[
 "Start with pattern recognition plus targeted tests: antigen-specific PR3 and MPO ANCA, anti-GBM antibody, complement C3 and C4, cryoglobulins, hepatitis C and B serology, urinalysis with microscopy, creatinine, and blood counts with eosinophils. Each result narrows the mechanism.",
 "Complement tells a story. ANCA and anti-GBM disease usually have normal complement, because injury is not driven by immune-complex complement consumption. Cryoglobulinemic and hypocomplementemic urticarial vasculitis consume complement, with strikingly low C4 in cryoglobulinemia.",
 "Biopsy immunofluorescence is the arbiter: pauci-immune scant staining in ANCA disease, granular immunoglobulin and complement in immune-complex disease, dominant granular IgA in IgA vasculitis, and smooth linear IgG in anti-GBM disease. Mechanism, antibody, complement, biopsy: read all four."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Four reads: antibody, complement, urine, biopsy','t-h2','data-s="0"')}
<g data-s="0">${PILL(225,130,'PR3 / MPO ANCA · anti-GBM','#fde8eb','#b3243a',13)}${PILL(575,130,'C3, C4 · cryoglobulins · HCV','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(400,215,'complement normal in ANCA / anti-GBM; low in immune complex','#e3ecf9','#1f4a8a',12)}</g>
<g data-s="2">${GLOM(180,330,'')}${T(180,410,'pauci-immune','t-s','style="font-size:13px;font-weight:700"')}
${GLOM(400,330,'granular')}${T(400,410,'granular deposits','t-s','style="font-size:13px;font-weight:700"')}
${GLOM(620,330,'linear')}${T(620,410,'linear IgG','t-s','style="font-size:13px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Approach: purpura plus organ clues',steps:[
 "At the bedside, confirm the lesion: palpable purpura that does not blanch means inflamed or damaged vessels, and normal platelets push you away from thrombocytopenia toward vasculitis. Then map organs: kidney sediment, lung hemorrhage, nerve deficits, gut pain, joints and airway disease.",
 "Organ patterns name the disease. Destructive sinus disease and cavitary nodules suggest GPA; pulmonary-renal disease without granuloma suggests MPA or anti-GBM; asthma and eosinophilia suggest EGPA; a child's tetrad suggests IgA vasculitis; hepatitis C with low C4 suggests cryoglobulinemia.",
 "Finally, prove mechanism before committing to immunosuppression: ANCA and anti-GBM serology, complement, infection screen, and biopsy with immunofluorescence of the safest involved tissue. Exclude infection and malignancy, because mimics and triggers change treatment completely."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Approach: lesion, organs, mechanism, proof','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,120,'palpable purpura + normal platelets = vessel injury','#fde8eb','#b3243a',13)}</g>
<g data-s="1">${PILL(215,205,'airway + cavitary lung: GPA','#fff4d6','#7a5400',12)}${PILL(585,205,'lung + kidney: MPA / anti-GBM','#e3ecf9','#1f4a8a',12)}${PILL(215,275,'asthma + eosinophils: EGPA','#e3f5ea','#1f6b3c',12)}${PILL(585,275,'child tetrad / HCV + low C4','#f3e2f7','#6b3d8f',12)}</g>
<g data-s="2" class="pop tb">${BAR(80,348,640,'prove mechanism; exclude infection and malignancy')}</g>
</svg>`});

SC.push({title:'Summary: ANCA and immune complex',steps:[
 "Line it up by mechanism. ANCA pauci-immune disease gives GPA with c-ANCA, PR3, destructive airway disease and cavitary nodules; MPA with p-ANCA, MPO and pulmonary-renal disease without granuloma; and EGPA with asthma, eosinophilia and neuropathy.",
 "Immune-complex disease gives granular deposits and often low complement: IgA vasculitis in children, leukocytoclastic vasculitis from drugs and infections, cryoglobulinemic vasculitis with hepatitis C and very low C4, and hypocomplementemic urticarial vasculitis linked to lupus.",
 "Anti-GBM disease stands apart with linear IgG, crescentic glomerulonephritis and alveolar hemorrhage, treated urgently with plasma exchange. And Raynaud is vasospasm, not vasculitis: primary is benign, secondary with ulcers points to systemic sclerosis."],
html:()=>TABLE('Small vessel vasculitis at a glance',['Disease','Mechanism / marker','Signature'],[
 ['GPA','c-ANCA, PR3, pauci-immune','saddle nose, cavitary nodules, GN',0],
 ['MPA','p-ANCA, MPO, pauci-immune','lung hemorrhage + GN, no granuloma',0],
 ['EGPA','eosinophils, p-ANCA in a minority','asthma, neuropathy, myocarditis',0],
 ['IgA vasculitis','granular IgA deposits','child: purpura, joints, belly, kidney',1],
 ['Cryoglobulinemic','HCV, IgM rheumatoid factor, low C4','purpura, neuropathy, MPGN',1],
 ['Anti-GBM','linear IgG, anti-type IV collagen','crescentic GN + lung hemorrhage',2]],
 'mechanism first: pauci-immune, granular, or linear')});

const Q=[
 {q:"Pauci-immune on biopsy means:",o:["Scant immunoglobulin deposition, as in ANCA vasculitis","Heavy granular immune-complex deposits","Smooth linear IgG along basement membrane"],a:0,w:"ANCA disease injures vessels through activated neutrophils with little deposited immunoglobulin: pauci-immune. Granular means immune complex; linear IgG means anti-GBM."},
 {q:"GPA is most associated with:",o:["c-ANCA against PR3, destructive sinusitis and cavitary lung nodules","p-ANCA against MPO with asthma and eosinophilia","Granular IgA in a child with buttock purpura"],a:0,w:"Granulomatosis with polyangiitis: c-ANCA/PR3, upper airway destruction with saddle nose, cavitary lung nodules and pauci-immune crescentic GN."},
 {q:"Microscopic polyangiitis differs from GPA by:",o:["No granulomas and no destructive upper airway disease","Presence of asthma and marked eosinophilia","Linear IgG on immunofluorescence"],a:0,w:"MPA is usually p-ANCA/MPO with pulmonary hemorrhage and crescentic GN, but without granulomatous inflammation or saddle-nose airway destruction."},
 {q:"EGPA is heralded by:",o:["Asthma and eosinophilia, later mononeuritis multiplex","Chronic hepatitis C and very low C4","Wheals lasting over 24 hours with low C1q"],a:0,w:"EGPA begins with asthma and allergic disease, then eosinophilia and vasculitis with neuropathy; eosinophilic myocarditis is a major danger."},
 {q:"IgA vasculitis in a child classically shows:",o:["Palpable purpura of buttocks and legs, arthritis, abdominal pain, hematuria","Thrombocytopenia with mucosal bleeding","Cavitary lung nodules and saddle nose"],a:0,w:"The tetrad is purpura, joints, belly and kidney, with normal platelets and granular IgA deposits; renal involvement sets prognosis."},
 {q:"Leukocytoclastic vasculitis on skin biopsy shows:",o:["Neutrophils with nuclear dust and fibrinoid necrosis of venules","Granulomas with caseous necrosis","Linear IgG along the basement membrane"],a:0,w:"Leukocytoclasia is fragmented neutrophil nuclei around damaged postcapillary venules; it is a pattern seen with drugs, infections and several systemic diseases."},
 {q:"Cryoglobulinemic vasculitis is most linked to:",o:["Chronic hepatitis C, monoclonal IgM rheumatoid factor and very low C4","PR3-ANCA and cavitary lung disease","Anti-type IV collagen antibody"],a:0,w:"Mixed cryoglobulinemia, usually driven by hepatitis C, gives purpura, neuropathy and membranoproliferative GN with strikingly low C4."},
 {q:"Anti-GBM disease immunofluorescence shows:",o:["Smooth linear IgG along glomerular basement membrane","Granular IgA in the mesangium","Scant staining with crescents only"],a:0,w:"Anti-GBM antibody coats basement membrane uniformly, giving linear IgG; with lung hemorrhage it is Goodpasture syndrome."},
 {q:"Hypocomplementemic urticarial vasculitis features:",o:["Wheals over 24 hours, low C1q/C3/C4, anti-C1q, lupus association","Transient itchy wheals under a few hours, normal biopsy","Digital ulcers with anticentromere antibodies"],a:0,w:"Urticarial vasculitis wheals persist, burn and leave bruising; the hypocomplementemic form has anti-C1q antibodies and systemic, lupus-linked disease."},
 {q:"Secondary Raynaud with digital ulcers suggests:",o:["Systemic sclerosis, including limited CREST disease","Primary Raynaud, which causes tissue loss","ANCA vasculitis with crescentic GN"],a:0,w:"Primary Raynaud is young, symmetric and ulcer-free. Ulcers, abnormal nailfold capillaries and later onset point to systemic sclerosis/CREST."}];
const V=[
 {t:"Bloody nose, cavitary nodules, rising creatinine",s:"A 48-year-old man has months of chronic sinusitis with bloody discharge and a flattened nasal bridge, cough with cavitary lung nodules, and now hematuria with red cell casts and creatinine rising from 1.0 to 3.2 mg/dL. Kidney biopsy shows crescentic glomerulonephritis with scant immunoglobulin staining.",q:"Most likely diagnosis and antibody?",o:["GPA with c-ANCA against PR3","MPA with p-ANCA against MPO","Anti-GBM disease with linear IgG","IgA vasculitis with granular IgA","Cryoglobulinemic vasculitis with low C4"],a:0,w:["Destructive upper airway disease with saddle nose, cavitary lung nodules and pauci-immune crescentic GN is GPA, usually c-ANCA/PR3 positive.","MPA causes pulmonary-renal disease but lacks granulomas, saddle nose and cavitary granulomatous nodules.","Anti-GBM gives linear IgG on immunofluorescence, not scant staining, and no destructive sinus disease.","IgA vasculitis is a childhood tetrad with granular IgA deposits.","Cryoglobulinemic vasculitis follows hepatitis C with purpura, neuropathy and very low C4."]},
 {t:"Child with purpura and belly pain",s:"A 7-year-old girl develops palpable purpura over the buttocks and legs two weeks after a sore throat, with swollen painful ankles, colicky abdominal pain and tea-colored urine. Platelet count and coagulation studies are normal. Urinalysis shows blood and protein.",q:"Most likely diagnosis?",o:["IgA vasculitis","Immune thrombocytopenia","GPA","EGPA","Hypocomplementemic urticarial vasculitis"],a:0,w:["Palpable purpura of buttocks and legs, arthritis, abdominal pain and hematuria with normal platelets in a child is IgA vasculitis; kidney involvement sets prognosis.","ITP causes thrombocytopenic, non-palpable purpura and mucosal bleeding, not arthritis, belly pain and GN with normal platelets.","GPA is adult c-ANCA disease with destructive airway and cavitary lung disease.","EGPA requires asthma and eosinophilia with neuropathy or myocarditis.","Urticarial vasculitis gives persistent burning wheals with low complement, not this tetrad."]},
 {t:"Hemoptysis and rapidly progressive GN",s:"A 34-year-old smoker presents with hemoptysis, breathlessness, falling hemoglobin and creatinine doubling over days, with dysmorphic hematuria and red cell casts. ANCA is negative. Kidney biopsy shows crescents and smooth linear IgG along glomerular basement membranes.",q:"Most likely diagnosis and urgent treatment?",o:["Anti-GBM (Goodpasture) disease; plasma exchange plus immunosuppression","MPA; reassurance and observation","IgA vasculitis; supportive care only","Cryoglobulinemic vasculitis; treat hepatitis C only","Primary Raynaud; calcium channel blocker"],a:0,w:["Pulmonary hemorrhage with crescentic GN and linear IgG is anti-GBM disease, Goodpasture syndrome, an emergency for plasma exchange plus immunosuppression.","MPA is pauci-immune with scant staining, usually p-ANCA/MPO, and is never managed by observation in pulmonary-renal failure.","IgA vasculitis shows granular IgA and a childhood purpura tetrad, not linear IgG with lung hemorrhage.","Cryoglobulinemia gives granular deposits, low C4 and hepatitis C, not linear IgG.","Raynaud is digital vasospasm and does not cause crescentic GN or alveolar hemorrhage."]},
 {t:"Purpura, neuropathy and hepatitis C",s:"A 59-year-old woman with chronic hepatitis C has palpable purpura of the legs, arthralgia, weakness, burning feet with reduced sensation, and proteinuria with hematuria. C4 is very low, C3 near normal, rheumatoid factor is strongly positive, and biopsy shows membranoproliferative glomerulonephritis.",q:"Most likely diagnosis?",o:["Mixed cryoglobulinemic vasculitis","GPA","EGPA","Anti-GBM disease","Leukocytoclastic vasculitis from a drug alone"],a:0,w:["Hepatitis C with purpura, arthralgia, weakness, neuropathy, MPGN, rheumatoid factor and very low C4 is mixed cryoglobulinemic vasculitis; treating HCV is central.","GPA gives destructive airway disease, cavitary nodules and c-ANCA/PR3, not this HCV low-C4 picture.","EGPA requires asthma and eosinophilia.","Anti-GBM gives linear IgG with crescentic GN and lung hemorrhage.","Drug leukocytoclastic vasculitis is a skin pattern and does not explain HCV, MPGN, neuropathy and very low C4."]}];
ANIM.lesson({slug:"small-vessel-vasculitis",audio:1,les:["p-vasc"],title:"7.4 Small vessel vasculitis: ANCA and immune complex",crumb:"Pathology · Blood vessels and heart",
 lede:"Small vessel vasculitis sorted by mechanism — ANCA pauci-immune disease (GPA, MPA, EGPA), immune-complex disease (IgA, leukocytoclastic, cryoglobulinemic and urticarial vasculitis), and anti-GBM Goodpasture disease — with biopsy immunofluorescence patterns, complement clues and primary versus secondary Raynaud.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Framework</td><td>Small vessel vasculitis (arterioles, capillaries, venules) sorted by mechanism: ANCA pauci-immune (scant deposits), immune complex (granular deposits, complement consumption), anti-GBM (linear IgG)</td></tr>
<tr><td>GPA</td><td>Granulomatosis with polyangiitis: c-ANCA against PR3; necrotizing granulomas of upper airway (chronic sinusitis, bloody discharge, saddle nose, subglottic stenosis), cavitary lung nodules/masses, pauci-immune crescentic GN</td></tr>
<tr><td>MPA</td><td>Microscopic polyangiitis: p-ANCA against MPO; pulmonary capillaritis with alveolar hemorrhage plus pauci-immune crescentic GN (pulmonary-renal syndrome); no granulomas, no destructive upper airway disease</td></tr>
<tr><td>EGPA</td><td>Eosinophilic granulomatosis with polyangiitis: asthma and allergic rhinosinusitis first, blood/tissue eosinophilia, mononeuritis multiplex, purpura, gut disease, eosinophilic myocarditis; ANCA (usually p-ANCA/MPO) in a minority, linked to GN and neuropathy</td></tr>
<tr><td>ANCA mechanism</td><td>ANCA binds PR3/MPO displayed on primed neutrophils, causing degranulation, oxidants and extracellular traps, fibrinoid necrosis and glomerular crescents with scant immunoglobulin; test antigen-specific PR3/MPO, biopsy anchors diagnosis</td></tr>
<tr><td>IgA vasculitis</td><td>Commonest childhood small vessel vasculitis, often post-infection: palpable purpura of buttocks/legs, arthritis, abdominal pain (intussusception risk), GN with hematuria; platelets normal; granular IgA deposits; kidney sets prognosis</td></tr>
<tr><td>Leukocytoclastic</td><td>Cutaneous immune-complex pattern: palpable leg purpura, neutrophils with nuclear dust (leukocytoclasia) and fibrinoid necrosis of postcapillary venules; triggers include drugs and infections; a pattern, not one disease</td></tr>
<tr><td>Cryoglobulinemic</td><td>Mixed cryoglobulins (monoclonal IgM rheumatoid factor + polyclonal IgG) precipitate in cold; classic driver chronic hepatitis C; purpura, arthralgia, weakness (Meltzer triad), neuropathy, membranoproliferative GN; very low C4, rheumatoid factor positive, keep sample warm</td></tr>
<tr><td>Anti-GBM</td><td>Antibody to alpha-3 type IV collagen in glomerular/alveolar basement membrane; crescentic rapidly progressive GN with smooth linear IgG, alveolar hemorrhage (Goodpasture when lung + kidney); urgent plasma exchange plus immunosuppression</td></tr>
<tr><td>Urticarial</td><td>Wheals persisting over 24 hours, burning, leaving bruising, with leukocytoclastic biopsy; hypocomplementemic form has low C1q/C3/C4, anti-C1q antibodies and lupus/systemic disease</td></tr>
<tr><td>Raynaud</td><td>Episodic digital vasospasm (white-blue-red), not vasculitis; primary is young, symmetric, ulcer-free with normal capillaries; secondary has ulcers/abnormal nailfold capillaries and points to systemic sclerosis, including limited CREST (calcinosis, Raynaud, esophageal dysmotility, sclerodactyly, telangiectasia)</td></tr>
<tr><td>Labs and biopsy</td><td>PR3/MPO ANCA, anti-GBM, C3/C4 (normal in ANCA/anti-GBM, low in immune-complex disease, very low C4 in cryoglobulinemia), cryoglobulins, HCV/HBV, urine microscopy; immunofluorescence: pauci-immune vs granular vs dominant IgA vs linear IgG</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Mechanism first:</b> pauci-immune means ANCA, granular means immune complex, linear IgG means anti-GBM — the immunofluorescence pattern names the family before the eponym.</div>
<div class="pearl"><b>Organ patterns:</b> saddle nose plus cavitary nodules is GPA, pulmonary-renal without granuloma is MPA or anti-GBM, asthma plus eosinophilia plus neuropathy is EGPA, and the childhood purpura-joints-belly-kidney tetrad is IgA vasculitis.</div>
<div class="pearl"><b>Complement and triggers:</b> very low C4 with hepatitis C is cryoglobulinemia, low C1q with persistent wheals is hypocomplementemic urticarial vasculitis, and normal complement fits ANCA or anti-GBM disease.</div></div>`,quiz:Q,cases:V});
