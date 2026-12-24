/* Animated lesson: Nephritic syndromes (MedPath Pathology). Original content. */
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
const PAL=[['#fde8eb','#b3243a'],['#fff4d6','#7a5400'],['#e3ecf9','#1f4a8a']];
function S(title,head,cards,bar,steps){SC.push({title,steps,html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,head,'t-h2','data-s="0"')}
${cards.map((c,i)=>`<g data-s="${i}" class="up">${CARD(20+i*255,84,250,230,PAL[i][0],PAL[i][1],c[0],c[1],13)}</g>`).join('')}
<g data-s="2" class="pop tb">${BAR(110,350,580,bar)}</g>
</svg>`})}

S('The nephritic picture','Nephritic: inflamed glomeruli bleed',
 [['Glomerular injury',['Capillary walls leak','Red cells escape','Dysmorphic red cells','Red cell casts form']],
  ['Filtration falls',['Oliguria and edema','Salt and water kept','Hypertension rises','Creatinine may rise']],
  ['Protein leak is mild',['Usually under nephrotic','Foamy urine less marked','Albumin often preserved','Hematuria dominates']]],
 'Blood, casts, hypertension, oliguria: think nephritic',
 ["Nephritic syndrome means inflamed glomeruli whose capillary walls have become leaky and fragile. Red blood cells squeeze through injured endothelium and basement membrane, becoming distorted in shape. In the tubules they are trapped in protein casts, producing red cell casts that prove the bleeding began inside the kidney itself.",
  "Inflammation also narrows capillary lumens, so filtration falls. The kidney retains salt and water, urine output drops, edema appears, and blood pressure climbs. Rising creatinine signals that filtration is failing, and rapid change over days to weeks should always raise concern for an aggressive glomerular disease needing urgent evaluation.",
  "Proteinuria is usually mild to moderate rather than nephrotic range, because the main problem is inflammation and wall rupture, not wholesale loss of the charge barrier. Serum albumin is often near normal and lipids are not strikingly high. Cola colored urine, hypertension, and red cell casts form the classic bedside picture."]);

S('Post-streptococcal GN','Post-streptococcal GN follows infection',
 [['Timing and age',['Mostly children','After throat infection','Or skin impetigo','One to three weeks later']],
  ['Immune complexes',['Streptococcal antigens','Granular deposits','Subepithelial humps','Complement C3 low']],
  ['Clinical clues',['Smoky brown urine','Periorbital edema','Hypertension common','ASO titer raised']]],
 'Child, latent period, low C3, humps: post-streptococcal',
 ["Post-streptococcal glomerulonephritis typically affects children one to three weeks after a nephritogenic streptococcal throat infection, or somewhat longer after skin infection such as impetigo. That latent period matters, because the kidney injury is not from bacteria invading glomeruli, but from the immune response that follows the infection elsewhere.",
  "Streptococcal antigens and antibodies form immune complexes that deposit in glomeruli and activate complement, especially through pathways that consume C 3. On electron microscopy, large subepithelial deposits look like humps along the outer basement membrane. Immunofluorescence shows granular staining, reflecting clumpy immune complex deposition rather than a smooth line.",
  "Children present with smoky or cola colored urine, puffy eyelids in the morning, hypertension, and reduced urine output. Antistreptolysin O, spelled A S O, supports recent streptococcal infection, although skin infection may raise other antibodies more. Most children recover, while adults and persistent low C 3 need closer follow up."]);

S('IgA nephropathy','IgA nephropathy bleeds with a cold',
 [['Berger disease',['Commonest primary GN','Mesangial IgA deposits','Galactose-deficient IgA','Young adults often']],
  ['Synpharyngitic timing',['Hematuria during cold','Same days as sore throat','Recurrent visible blood','Microscopic between flares']],
  ['Course varies',['Slow progression possible','Proteinuria predicts risk','Hypertension worsens it','Biopsy confirms IgA']]],
 'Blood during a cold plus mesangial IgA: Berger disease',
 ["I g A nephropathy, also called Berger disease, is the commonest primary glomerulonephritis worldwide. Abnormally glycosylated I g A one molecules form immune complexes that lodge in the mesangium, the central supporting tissue of the glomerulus. Mesangial cells proliferate and release mediators that injure nearby capillary walls over time.",
  "Its signature timing is synpharyngitic hematuria, meaning visible blood appears during or within a day or two of an upper respiratory infection. That contrasts with post-streptococcal disease, where hematuria follows a clear latent period. Between flares, many patients have persistent microscopic hematuria with variable proteinuria and sometimes loin pain.",
  "The course ranges from harmless microscopic hematuria to slowly progressive kidney failure. Persistent proteinuria, hypertension, reduced filtration, and biopsy scarring predict worse outcomes. Diagnosis requires kidney biopsy showing dominant mesangial I g A on immunofluorescence, because blood I g A levels alone are neither sensitive nor specific enough."]);

S('Alport syndrome','Alport: faulty type IV collagen',
 [['COL4 gene defect',['Type IV collagen chains','GBM cannot assemble','X-linked most often','Males more severe']],
  ['Kidney signs',['Persistent hematuria','Proteinuria develops','Progressive kidney failure','Basket-weave GBM']],
  ['Ear and eye signs',['Sensorineural hearing loss','Anterior lenticonus','Retinal flecks','Family history clues']]],
 'Hematuria plus hearing and eye signs: think Alport',
 ["Alport syndrome results from variants in C O L 4 genes encoding type four collagen, a key scaffold of basement membranes. The glomerular basement membrane, or G B M, cannot assemble its mature collagen network, so it becomes weak, split, and progressively scarred. X linked inheritance is commonest, so males are usually affected earlier and more severely.",
  "Persistent glomerular hematuria begins in childhood, followed by proteinuria and gradual loss of kidney function. Electron microscopy shows an irregularly thickened and split basement membrane with a basket weave appearance. That structural defect explains why red cells leak through a membrane that was never built with normal collagen.",
  "The same collagen supports the inner ear and eye, producing sensorineural hearing loss, anterior lenticonus where the lens bulges forward, and retinal flecks. Asking about deafness, eye problems, dialysis, and hematuria in relatives often reveals the pattern. Genetic testing increasingly confirms the diagnosis and guides family screening."]);

S('Thin basement membrane','Thin basement membrane: benign blood',
 [['Collagen carrier state',['Often COL4 carriers','GBM uniformly thin','Autosomal dominant pattern','Family hematuria common']],
  ['Typical picture',['Isolated microscopic blood','Normal blood pressure','Normal kidney function','Little or no proteinuria']],
  ['Cautions',['Not always harmless','Proteinuria changes risk','Distinguish from Alport','Follow up still needed']]],
 'Isolated hematuria, thin GBM, normal function: reassure',
 ["Thin basement membrane disease is a common cause of persistent microscopic hematuria, often in people carrying one altered C O L 4 collagen variant. The glomerular basement membrane measures uniformly thinner than normal on electron microscopy. Red cells cross this delicate membrane, yet inflammation, casts, and major filtration failure are usually absent.",
  "Typical patients have isolated microscopic hematuria, normal blood pressure, normal kidney function, and little or no proteinuria, sometimes with relatives showing the same harmless urine finding. Because of that gentle course it was historically called benign familial hematuria, although the name can mislead if follow up is abandoned.",
  "Caution remains important, because some C O L 4 carriers develop proteinuria, hypertension, or kidney impairment later, overlapping the Alport spectrum. New proteinuria, rising creatinine, hearing loss, or a strong family history of kidney failure should prompt re-evaluation rather than reassurance. The distinction is therefore one of degree, genetics, and trajectory."]);

SC.push(CHECK(1,[
 ['Hematuria during a cold?','IgA nephropathy',"Checkpoint one. Pause and answer. First: visible hematuria appears on the same day as a sore throat, repeatedly with colds. Which disease fits best? The answer: I g A nephropathy, or Berger disease, with mesangial I g A deposits and synpharyngitic timing rather than a latent period."],
 ['Humps and low C3 in a child?','Post-streptococcal GN',"Second: a child develops cola colored urine, edema, and hypertension two weeks after strep throat, with low C 3 and subepithelial humps. What is the diagnosis? The answer: post-streptococcal glomerulonephritis, an immune complex disease following a nephritogenic streptococcal infection, typically with granular deposits, complement consumption, hypertension, edema, and recovery in most children over the following weeks."],
 ['Hematuria, deafness, lenticonus?','Alport syndrome',"Third: persistent hematuria occurs with sensorineural hearing loss, anterior lenticonus, and a basket weave basement membrane. Which inherited disorder is this? The answer: Alport syndrome, caused by defective type four collagen from C O L 4 gene variants affecting kidney, ear, and eye basement membranes, with progressive proteinuria and kidney failure in severely affected males and important implications for screening relatives."]]));

S('Membranoproliferative GN','MPGN: double contours, tram tracks',
 [['Pattern, not one disease',['Mesangial proliferation','Capillary wall thickening','Tram-track double contour','New basement membrane']],
  ['Two broad mechanisms',['Immune complex MPGN','Complement-mediated C3G','Low C3 often present','Biopsy separates types']],
  ['Common associations',['Hepatitis C infection','Cryoglobulins present','Autoimmune disease','Chronic infections']]],
 'Tram tracks mean MPGN pattern: find the driver',
 ["Membranoproliferative glomerulonephritis, shortened to M P G N, describes a biopsy pattern rather than one single disease. Mesangial cells proliferate and extend between endothelium and basement membrane, while new basement membrane material is laid down. The capillary wall therefore shows double contours, nicknamed tram tracks, on light microscopy.",
  "Two broad mechanisms produce this pattern. Immune complex M P G N follows chronic antigen exposure, whereas complement mediated disease, often grouped as C 3 glomerulopathy, reflects uncontrolled alternative pathway activation. Low C 3 is common, and immunofluorescence plus electron microscopy help separate immune deposits from dominant complement deposition.",
  "Chronic hepatitis C is a classic association, frequently with cryoglobulins that precipitate in the cold and injure small vessels. Other drivers include autoimmune disease, chronic infections, and monoclonal proteins. Treatment therefore targets the underlying cause as well as blood pressure and proteinuria, because the pattern alone does not name the culprit."]);

S('Lupus nephritis','Lupus nephritis: full house deposits',
 [['Immune complex disease',['Anti-dsDNA antibodies','Complement C3 and C4 low','Granular deposits','Full house staining']],
  ['Six biopsy classes',['Class I and II mild','Class III focal','Class IV diffuse','Class V membranous']],
  ['Danger signs',['Wire loop deposits','Diffuse proliferative worst','Rapid creatinine rise','Heavy proteinuria too']]],
 'Full house plus wire loops: lupus, class IV is worst',
 ["Lupus nephritis occurs when systemic lupus erythematosus generates autoantibodies, including anti double stranded D N A, that form immune complexes depositing throughout glomeruli. Complement is consumed, so both C 3 and C 4 may fall. Immunofluorescence often shows a full house pattern, with multiple immunoglobulins and complement components staining together.",
  "Biopsy classes guide prognosis and treatment. Classes one and two are mild mesangial disease, class three is focal proliferative, class four is diffuse proliferative, class five is membranous with heavier proteinuria, and class six is advanced sclerosis. Mixed patterns occur, so the class must be read with activity and chronicity.",
  "Diffuse proliferative class four disease is the most dangerous, with widespread inflammation, crescents, and thick capillary walls from subendothelial deposits called wire loops. Patients may show nephritic features, nephrotic proteinuria, active urinary sediment, and rapidly rising creatinine. Early biopsy and immunosuppression are crucial to preserve kidney function."]);

S('Anti-GBM disease','Anti-GBM: linear IgG, lung bleeding',
 [['Goodpasture syndrome',['Antibodies to GBM collagen','Linear IgG staining','Rapidly progressive GN','Crescents common']],
  ['Lung involvement',['Alveolar hemorrhage','Coughing blood','Breathlessness, anemia','Smoking worsens risk']],
  ['Urgent treatment',['Plasma exchange','Immunosuppression','Early biopsy essential','Delay loses kidneys']]],
 'Linear IgG plus lung hemorrhage: anti-GBM emergency',
 ["Anti G B M disease, historically called Goodpasture syndrome when lungs are involved, is caused by autoantibodies against type four collagen in basement membranes. Unlike granular immune complexes, antibody coats the glomerular basement membrane evenly, producing smooth linear I g G staining on immunofluorescence. That single pattern is highly distinctive.",
  "The same antigen exists in alveolar basement membranes, so patients may cough blood, become breathless and anemic, and show diffuse lung infiltrates from alveolar hemorrhage. Smoking and inhaled exposures increase lung vulnerability. Kidney disease is often rapidly progressive, with crescents filling Bowman space as capillary walls rupture and fibrin leaks out.",
  "This is a medical emergency because glomeruli can scar within days. Treatment combines urgent plasma exchange to remove circulating antibody with immunosuppression to stop new antibody production. Early diagnosis before creatinine climbs too high gives the best chance of kidney recovery, while dialysis dependence at presentation predicts poor renal outcome."]);

S('ANCA pauci-immune RPGN','ANCA disease: pauci-immune crescents',
 [['Small vessel vasculitis',['ANCA activate neutrophils','Capillary walls necrose','Few immune deposits','Pauci-immune biopsy']],
  ['Rapidly progressive GN',['Creatinine rises fast','Active urine sediment','Crescents in Bowman space','Fibrin and macrophages']],
  ['Why urgent',['Days matter greatly','Immunosuppression needed','Exclude infection first','Biopsy confirms pattern']]],
 'Pauci-immune crescents plus ANCA: treat as emergency',
 ["A N C A associated vasculitis injures small vessels when antineutrophil cytoplasmic antibodies activate primed neutrophils, causing them to release enzymes and reactive oxygen species against endothelium. Glomerular capillaries undergo fibrinoid necrosis, yet immunofluorescence shows few or no immune deposits. Hence the biopsy is called pauci immune, meaning scanty immune staining.",
  "Capillary rupture lets fibrin and blood leak into Bowman space, where macrophages and parietal epithelial cells pile up as crescents. Crescents compress the glomerular tuft and can rapidly destroy filtration, producing rapidly progressive glomerulonephritis over days to weeks. Urine shows dysmorphic red cells, red cell casts, and proteinuria.",
  "Speed matters because cellular crescents may still respond to immunosuppression, whereas fibrous crescents represent irreversible scar. Clinicians must simultaneously exclude infection and other mimics, check A N C A specificity, and obtain kidney biopsy when safe. Lung hemorrhage, rash, neuropathy, or sinus disease may reveal the systemic vasculitis."]);

S('GPA MPA and EGPA','GPA, MPA, EGPA: know the pattern',
 [['GPA: PR3-ANCA',['Granulomatosis with polyangiitis','Sinus and ear disease','Lung nodules, cavities','PR3-ANCA typical']],
  ['MPA: MPO-ANCA',['Microscopic polyangiitis','Kidney and lung focus','No granulomas','MPO-ANCA typical']],
  ['EGPA: asthma, eosinophils',['Eosinophilic granulomatosis','Asthma and sinus polyps','Blood eosinophilia high','MPO-ANCA sometimes']]],
 'PR3 granulomas, MPO kidney-lung, EGPA asthma: separate them',
 ["Granulomatosis with polyangiitis, or G P A, classically associates with P R 3 A N C A and destructive upper airway disease, including sinusitis, otitis, nasal crusting, and saddle nose deformity. Lung nodules may cavitate, and kidney involvement causes pauci immune crescentic glomerulonephritis. Granulomatous inflammation helps distinguish it from microscopic polyangiitis.",
  "Microscopic polyangiitis, or M P A, usually associates with M P O A N C A and lacks granulomas. Kidney and lung capillaries dominate, producing rapidly progressive glomerulonephritis and alveolar hemorrhage. Because upper airway destruction is uncommon, a patient with pulmonary renal syndrome and M P O antibodies often fits this category best.",
  "Eosinophilic granulomatosis with polyangiitis, or E G P A, begins with asthma and allergic sinus disease, followed by marked blood eosinophilia and systemic vasculitis. M P O A N C A appears in a minority, and kidney disease is less universal than in the other two. Asthma plus eosinophilia is the memorable clinical doorway."]);

SC.push(CHECK(2,[
 ['Tram tracks plus hepatitis C?','MPGN pattern',"Checkpoint two. Pause and answer. First: biopsy shows tram track double contours, C 3 is low, and hepatitis C with cryoglobulins is present. Which pattern is described? The answer: membranoproliferative glomerulonephritis, an M P G N pattern driven here by chronic immune complexes from persistent viral antigen exposure, with complement consumption and systemic vasculitic features that should always prompt cryoglobulin testing."],
 ['Linear IgG and hemoptysis?','Anti-GBM disease',"Second: rapidly rising creatinine, coughing blood, and smooth linear I g G along the basement membrane point to which emergency? The answer: anti G B M disease, or Goodpasture syndrome when lung hemorrhage accompanies the crescentic glomerulonephritis, requiring urgent plasma exchange, immunosuppression, and specialist care before irreversible scarring destroys remaining glomerular filtration."],
 ['Pauci-immune crescents, PR3?','GPA vasculitis',"Third: pauci immune crescentic glomerulonephritis occurs with P R 3 A N C A, destructive sinus disease, and cavitary lung nodules. What is the syndrome? The answer: granulomatosis with polyangiitis, a small vessel vasculitis that needs urgent immunosuppression, infection exclusion, and close monitoring because cellular crescents can become fibrous scars and permanently destroy kidney function."]]));

S('Cryoglobulinemic GN','Cryoglobulinemic GN: cold-precipitating Ig',
 [['Cryoglobulins explained',['Immunoglobulins precipitate cold','Redissolve when warmed','Small vessel vasculitis','Immune complexes deposit']],
  ['Classic associations',['Hepatitis C commonest','Low C4 often striking','Rheumatoid factor positive','MPGN pattern frequent']],
  ['Systemic clues',['Palpable purpura legs','Joint pain, weakness','Peripheral neuropathy','Raynaud phenomenon']]],
 'Purpura, low C4, hepatitis C: cryoglobulinemic GN',
 ["Cryoglobulins are immunoglobulins that precipitate when serum cools and redissolve on warming. In mixed cryoglobulinemia, immune complexes containing rheumatoid factor activity deposit in small vessels and glomeruli, activating complement and causing vasculitic injury. Kidney biopsy frequently shows a membranoproliferative pattern with intracapillary deposits that can look like thrombi.",
  "Chronic hepatitis C is the classic driver, so testing for that virus is essential whenever cryoglobulinemic glomerulonephritis is suspected. Complement C 4 is often strikingly low, rheumatoid factor is positive, and C 3 may be normal or mildly reduced. That complement pattern helps separate it from post-streptococcal disease, where C 3 dominates.",
  "Outside the kidney, patients develop palpable purpura over the legs, joint pain, weakness, peripheral neuropathy, and sometimes Raynaud phenomenon in cold weather. Treating hepatitis C with antiviral therapy can remove the antigenic drive, while severe kidney or systemic vasculitis may also require immunosuppression and occasionally plasma exchange."]);

S('Reading the biopsy pattern','Pattern recognition: deposits tell story',
 [['Immunofluorescence clues',['Granular: immune complexes','Linear: anti-GBM','Pauci-immune: ANCA','Mesangial IgA: Berger']],
  ['Complement clues',['Low C3: post-strep, MPGN','Low C3 C4: lupus','Low C4: cryoglobulins','Normal: IgA, Alport, ANCA']],
  ['Timing clues',['During cold: IgA','Weeks after strep: PSGN','Asthma first: EGPA','Lung plus kidney: urgent']]],
 'Deposits, complement, and timing narrow the diagnosis fast',
 ["Immunofluorescence often gives the fastest diagnostic fork. Granular staining means immune complexes, as in post-streptococcal disease, lupus, M P G N, and cryoglobulinemic disease. Smooth linear I g G means anti G B M disease, pauci immune staining suggests A N C A vasculitis, and dominant mesangial I g A identifies Berger disease.",
  "Complement levels add a second fork. Low C 3 fits post-streptococcal disease and many M P G N patterns, low C 3 with low C 4 fits lupus, and very low C 4 fits cryoglobulinemia. Complement is often normal in I g A nephropathy, Alport syndrome, thin basement membrane disease, and A N C A vasculitis.",
  "Finally, timing and organs outside the kidney sharpen the answer. Hematuria during a cold suggests I g A disease, weeks after streptococcal infection suggests post-streptococcal disease, and asthma with eosinophilia suggests E G P A. Lung hemorrhage with rapidly rising creatinine is an emergency until anti G B M and A N C A disease are excluded."]);

SC.push({title:'Comparing nephritic causes',steps:["Compare the classic causes side by side. Post-streptococcal disease follows infection in children with low C 3 and subepithelial humps, while I g A nephropathy bleeds during a cold and deposits I g A in the mesangium. Timing alone separates these two very common board favorites.",
"Alport syndrome and thin basement membrane disease are collagen disorders with persistent hematuria but little inflammation, whereas M P G N and lupus are immune complex patterns with complement consumption. Hepatitis C, cryoglobulins, full house staining, and wire loops are the discriminating clues to attach to each name.",
"Anti G B M disease and A N C A vasculitis are the rapidly progressive emergencies. Linear I g G with lung hemorrhage points one way, pauci immune crescents with P R 3 or M P O antibodies point the other, and both demand same day specialist involvement."],
 html:()=>TABLE('Nephritic causes compared',['Disease','Key mechanism','Signature clue'],
  [['Post-streptococcal GN','Immune complexes','Low C3, humps, child',0],['IgA nephropathy','Mesangial IgA','Blood during a cold',0],
   ['Alport syndrome','COL4 collagen defect','Hearing loss, eye signs',1],['MPGN pattern','Complex or complement','Tram tracks, hepatitis C',1],
   ['Lupus nephritis','Full house complexes','Wire loops, low C3 C4',2],['Anti-GBM / ANCA','Linear IgG / pauci-immune','Crescents, lung bleeding',2]],
  'Timing, deposits, complement: the three discriminators')});
SC.push({title:'Summary: nephritic syndromes',steps:["Summarize the nephritic picture first: hematuria with dysmorphic red cells and red cell casts, hypertension, oliguria, edema, and usually mild proteinuria. That constellation means glomerular inflammation or basement membrane fragility, not a simple bladder infection, and it should trigger urine microscopy, complement, serologies, and often biopsy.",
"Then sort by mechanism. Immune complexes explain post-streptococcal disease, lupus, M P G N, and cryoglobulinemia; mesangial I g A explains Berger disease; collagen defects explain Alport and thin basement membrane disease; linear antibody and pauci immune vasculitis explain the crescentic emergencies, while complement levels and immunofluorescence patterns help confirm which mechanism is operating in an individual patient.",
"Keep the signature clues ready: humps, synpharyngitic blood, basket weave membrane, tram tracks, full house, wire loops, linear I g G, and crescents. With those anchors, plus complement and timing, most nephritic vignettes can be solved before the answer choices are even read, provided the history, urine sediment, complement results, and biopsy description are each checked carefully."],
 html:()=>TABLE('Nephritic syndromes at a glance',['Piece','Mechanism','Clue'],
  [['Nephritic picture','Inflamed glomeruli','Casts, hypertension',0],['Post-streptococcal','Immune complexes','Low C3, humps',0],
   ['IgA nephropathy','Mesangial IgA','Synpharyngitic blood',1],['Alport syndrome','Type IV collagen','Ear, eye, basket weave',1],
   ['Lupus / MPGN','Complexes, complement','Wire loops, tram tracks',2],['Anti-GBM / ANCA','Linear / pauci-immune','Crescents, lung bleed',2]],
  'Blood plus casts plus hypertension: think glomeruli')});

const Q=[
 {q:"Which finding best proves hematuria is glomerular in origin?",o:["Red cell casts in urine","Bright red urine with clots","Positive urine nitrites","Painful urination","Large prostate on examination"],a:0,w:"Red cell casts form in tubules from glomerular bleeding and are a hallmark of glomerulonephritis. Clots and dysuria suggest lower urinary tract sources."},
 {q:"A child has cola-colored urine, edema and hypertension 2 weeks after strep throat, with low C3. Biopsy electron microscopy most likely shows:",o:["Subepithelial humps","Basket-weave basement membrane","Linear IgG deposits","Mesangial IgA only","Tram-track double contours"],a:0,w:"Post-streptococcal GN shows large subepithelial immune complex humps with granular staining and low C3 after a latent period."},
 {q:"Recurrent visible hematuria during upper respiratory infections, with mesangial IgA on biopsy, is:",o:["IgA nephropathy (Berger disease)","Post-streptococcal GN","Alport syndrome","Anti-GBM disease","Thin basement membrane disease"],a:0,w:"Synpharyngitic hematuria with dominant mesangial IgA defines IgA nephropathy, the commonest primary glomerulonephritis."},
 {q:"Hematuria with sensorineural hearing loss, anterior lenticonus and a basket-weave GBM indicates:",o:["Alport syndrome from COL4 variants","IgA nephropathy","Lupus nephritis class IV","Cryoglobulinemic GN","Microscopic polyangiitis"],a:0,w:"Alport syndrome is a type IV collagen disorder affecting glomerular, cochlear and ocular basement membranes."},
 {q:"Isolated microscopic hematuria, normal function and a uniformly thin GBM most likely represents:",o:["Thin basement membrane disease","Diffuse proliferative lupus nephritis","Anti-GBM disease","MPGN with tram tracks","ANCA crescentic GN"],a:0,w:"Thin basement membrane disease, often in COL4 carriers, causes isolated hematuria with preserved function, though follow-up is still needed."},
 {q:"Tram-track double contours on biopsy, low C3, hepatitis C and cryoglobulins point to:",o:["Membranoproliferative GN pattern","IgA nephropathy","Alport syndrome","Post-streptococcal GN","Thin basement membrane disease"],a:0,w:"MPGN is a pattern of mesangial proliferation and double contours, often driven by hepatitis C immune complexes and cryoglobulins."},
 {q:"Full-house immunofluorescence, wire-loop deposits and low C3 and C4 are characteristic of:",o:["Lupus nephritis, diffuse proliferative class IV being most severe","Anti-GBM disease","IgA nephropathy","EGPA","Post-streptococcal GN"],a:0,w:"Lupus nephritis shows full-house staining; class IV diffuse proliferative disease with wire loops carries the worst prognosis."},
 {q:"Rapidly progressive GN with hemoptysis and smooth linear IgG along the GBM is:",o:["Anti-GBM (Goodpasture) disease","ANCA pauci-immune GN","IgA nephropathy","Cryoglobulinemic GN","Membranous nephropathy"],a:0,w:"Anti-GBM antibodies coat basement membranes linearly and can cause alveolar hemorrhage; urgent plasma exchange is required."},
 {q:"Pauci-immune crescentic GN with PR3-ANCA, sinus destruction and cavitary lung nodules is:",o:["Granulomatosis with polyangiitis","Microscopic polyangiitis","EGPA","Lupus nephritis","Post-streptococcal GN"],a:0,w:"GPA associates with PR3-ANCA, granulomatous upper airway disease and cavitary lung nodules plus pauci-immune crescentic GN."},
 {q:"Palpable purpura, neuropathy, very low C4, rheumatoid factor and hepatitis C with an MPGN pattern suggest:",o:["Cryoglobulinemic glomerulonephritis","IgA nephropathy","Alport syndrome","Anti-GBM disease","Thin basement membrane disease"],a:0,w:"Mixed cryoglobulinemia, usually hepatitis C driven, causes small-vessel vasculitis, low C4 and an MPGN pattern in kidney."}
];
const V=[
 {t:"Smoky urine after sore throat",s:"A 7-year-old boy develops puffy eyelids, blood pressure 138/90, cola-colored urine and oliguria two weeks after streptococcal pharyngitis. C3 is low and ASO is raised.",q:"What is the most likely diagnosis?",o:["Post-streptococcal glomerulonephritis","IgA nephropathy","Alport syndrome","Anti-GBM disease","Urinary tract infection"],a:0,w:["Correct: latent period after strep, nephritic picture, low C3 and raised ASO fit post-streptococcal GN with subepithelial humps.","IgA nephropathy bleeds during, not weeks after, a respiratory infection.","Alport causes persistent hematuria with hearing and eye signs, not acute edema after strep.","Anti-GBM disease causes linear IgG and often lung hemorrhage, usually in older patients.","UTI causes dysuria and pyuria, not red cell casts, hypertension and low C3."]},
 {t:"Blood with every cold",s:"A 24-year-old man has three episodes of visible hematuria, each on the first day of a cold. Between episodes there is microscopic hematuria and mild proteinuria. Biopsy shows mesangial IgA.",q:"What is the diagnosis?",o:["IgA nephropathy (Berger disease)","Post-streptococcal GN","Thin basement membrane disease","Lupus nephritis","ANCA vasculitis"],a:0,w:["Correct: synpharyngitic hematuria plus dominant mesangial IgA defines Berger disease.","Post-streptococcal GN follows a latent period and shows humps with low C3.","Thin basement membrane disease shows a thin GBM, not mesangial IgA deposits.","Lupus shows full-house staining and low C3 and C4, not isolated mesangial IgA.","ANCA disease is pauci-immune with crescents and systemic vasculitis features."]},
 {t:"Coughing blood, rising creatinine",s:"A 38-year-old smoker presents with hemoptysis, dyspnea, anemia, red cell casts and creatinine doubling in one week. Biopsy shows crescents and linear IgG along the GBM.",q:"What is the urgent diagnosis and treatment principle?",o:["Anti-GBM disease; urgent plasma exchange plus immunosuppression","IgA nephropathy; reassurance","Post-streptococcal GN; antibiotics only","Alport syndrome; hearing aids","Thin basement membrane disease; observation"],a:0,w:["Correct: pulmonary-renal syndrome with linear IgG is anti-GBM disease, needing urgent antibody removal and immunosuppression.","IgA nephropathy does not cause linear IgG or alveolar hemorrhage like this.","Antibiotics alone cannot stop antibody-mediated crescentic injury.","Alport is a chronic collagen disorder, not an acute pulmonary-renal emergency.","Observation would allow irreversible crescentic scarring within days."]},
 {t:"Purpura, hepatitis C, kidney injury",s:"A 56-year-old woman with hepatitis C has palpable purpura, joint pain, peripheral neuropathy, hematuria, proteinuria, very low C4 and positive rheumatoid factor. Biopsy shows an MPGN pattern.",q:"What mechanism best explains her kidney disease?",o:["Cryoglobulinemic immune complex deposition","Anti-GBM linear antibody","COL4 collagen defect","Mesangial IgA deposition","Pauci-immune ANCA vasculitis"],a:0,w:["Correct: hepatitis C driven mixed cryoglobulinemia causes vasculitis, low C4 and MPGN-pattern GN.","Anti-GBM disease shows linear IgG and lung hemorrhage, not purpura with low C4.","COL4 defects cause Alport or thin basement membrane disease with isolated hematuria.","Mesangial IgA causes Berger disease with synpharyngitic hematuria.","ANCA disease is pauci-immune; cryoglobulinemic disease is immune complex mediated."]}
];
ANIM.lesson({slug:"nephritic-syndromes",audio:1,les:["p-nephritic"],title:"Nephritic syndromes",
 crumb:"Pathology · Kidney and urinary tract",lede:"Nephritic syndromes present with hematuria, red cell casts, hypertension and oliguria from inflamed glomeruli. This lesson compares post-streptococcal GN, IgA nephropathy, Alport and thin basement membrane disease, MPGN, lupus nephritis, anti-GBM and ANCA crescentic disease, and cryoglobulinemic GN by timing, complement and biopsy pattern.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Nephritic picture</td><td>Hematuria, red cell casts, hypertension, oliguria, mild proteinuria</td></tr>
<tr><td>Post-streptococcal GN</td><td>Child, latent period, low C3, raised ASO, subepithelial humps</td></tr>
<tr><td>IgA nephropathy</td><td>Berger disease; synpharyngitic hematuria, mesangial IgA</td></tr>
<tr><td>Alport syndrome</td><td>COL4 type IV collagen; hearing loss, lenticonus, basket-weave GBM</td></tr>
<tr><td>Thin basement membrane</td><td>Isolated microscopic hematuria, thin GBM, usually preserved function</td></tr>
<tr><td>MPGN</td><td>Tram-track double contours; hepatitis C, cryoglobulins, low C3</td></tr>
<tr><td>Lupus nephritis</td><td>Full-house staining, wire loops; diffuse proliferative class IV worst</td></tr>
<tr><td>Anti-GBM disease</td><td>Linear IgG, crescents, alveolar hemorrhage; plasma exchange urgently</td></tr>
<tr><td>ANCA RPGN</td><td>Pauci-immune crescents; GPA PR3, MPA MPO, EGPA asthma eosinophilia</td></tr>
<tr><td>Cryoglobulinemic GN</td><td>Hepatitis C, purpura, neuropathy, very low C4, MPGN pattern</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Timing separates.</b> Blood during a cold is IgA; blood weeks after strep is post-streptococcal.</div>
<div class="pearl"><b>Deposits decide.</b> Granular means complexes, linear means anti-GBM, pauci-immune means ANCA.</div>
<div class="pearl"><b>Crescents are emergencies.</b> Rapid creatinine rise with lung bleeding needs same-day action.</div></div>`,quiz:Q,cases:V});
