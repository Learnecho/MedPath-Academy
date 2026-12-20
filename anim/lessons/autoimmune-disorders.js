/* Animated lesson: autoimmune-disorders (MedPath Pathology). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
/* a card with title + lines */
const CARD=(x,y,w,h,bg,fg,title,lines,fs=15)=>`${BOX(x,y,w,h,bg)}${T(x+w/2,y+34,title,'t-l','style="font-size:18px;fill:'+fg+'"')}${lines.map((l,i)=>T(x+w/2,y+62+i*24,l,'t-s','style="font-size:'+fs+'px"')).join('')}`;
const BAR=(x,y,w,t,s,bg='#13284d')=>`<rect x="${x}" y="${y}" width="${w}" height="${s?60:46}" rx="18" fill="${bg}"/>${T(x+w/2,y+(s?27:30),t,'t-l f-white','style="font-size:17px"')}${s?T(x+w/2,y+49,s,'t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"'):''}`;
/* checkpoint scene builder */
function CHECK(n,items){return {title:'Checkpoint '+n,steps:items.map(it=>it[2]),html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint '+n+': pause and answer','t-h2','data-s="0"')}
${items.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`,fx:{0:'right',1:'right',2:'right'}}}
/* summary table builder: rows [a,b,c,step] */
function TABLE(title,cols,rows,foot){const h=Math.min(46,Math.floor(300/rows.length));return `<svg viewBox="0 0 800 450">
${T(400,46,title,'t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(130,84,cols[0],'t-l f-white','style="font-size:15px"')}${T(390,84,cols[1],'t-l f-white','style="font-size:15px"')}${T(640,84,cols[2],'t-l f-white','style="font-size:15px"')}</g>
${rows.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up"><rect x="20" y="${102+i*h}" width="760" height="${h-5}" rx="10" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(130,102+i*h+h/2+1,a,'t-l f-coral','style="font-size:15px"')}${T(390,102+i*h+h/2+1,b,'t-s','style="font-size:14px"')}${T(640,102+i*h+h/2+1,c,'t-s','style="font-size:14px"')}</g>`).join('')}
${foot?`<g data-s="${rows[rows.length-1][3]}" class="pop tb">${BAR(60,396,680,foot)}</g>`:''}
</svg>`}

const TC=(x,y,r=22,c='#a7c4ec',n='#3d5aa8')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}" stroke="#5a86c4" stroke-width="2"/><circle r="${r*.6}" fill="${n}"/></g>`;

SC.push({title:'Losing tolerance to self',steps:[
 "Autoimmune disease happens when the immune system attacks the body's own tissues. Normally, self-reactive lymphocytes are removed or held in check. That's self-tolerance.",
 "Central tolerance happens where lymphocytes are made. In the thymus, T cells that react strongly to self are deleted by apoptosis. A protein called AIRE helps the thymus show self-antigens from all over the body. In the bone marrow, self-reactive B cells edit their receptor or die.",
 "Peripheral tolerance catches the cells that escape. A T cell that sees antigen without a second costimulatory signal becomes anergic, switched off. Self-reactive cells can be killed through Fas. And regulatory T cells, CD4 and CD25 positive with FOXP3, suppress the rest."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Self-tolerance: how the body protects itself','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,90,'autoimmunity = attack on self when tolerance fails','#13284d','#fff',15)}</g>
<g data-s="1" class="up">${CARD(30,124,360,170,'#e3ecf9','#1f4a8a','Central tolerance',['thymus: self-reactive T cells die','AIRE shows self-antigens','marrow: B cells edit receptor or die'],14)}</g>
<g data-s="2" class="up">${CARD(410,124,360,170,'#e3f5ea','#1f6b3c','Peripheral tolerance',['no 2nd signal → anergy','Fas → apoptosis','Tregs: CD4⁺ CD25⁺ FOXP3'],14)}</g>
<g data-s="2" class="up">${PILL(210,330,'AIRE defect → APECED (MedPath)','#fde8eb','#b3243a',13)}${PILL(590,330,'FOXP3 defect → IPEX (MedPath)','#fde8eb','#b3243a',13)}${PILL(400,380,'Fas defect → ALPS (from cell death lesson)','#fff4d6','#7a5400',13)}</g>
</svg>`});

SC.push({title:'Who gets autoimmune disease?',steps:[
 "Autoimmune diseases are more common in women, especially in the childbearing years. Estrogen is thought to play a part.",
 "Genes matter too, especially certain HLA types, which shape what the immune system sees.",
 "And the environment can tip the balance. An infection can trigger it through molecular mimicry, when a microbial protein looks like a self protein, so the immune response cross-reacts."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Risk factors for autoimmunity','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,80,230,200,'#fde8eb','#b3243a','Female sex',['childbearing years','estrogen effect'])}<text x="145" y="250" text-anchor="middle" style="font-size:42px">♀</text></g>
<g data-s="1" class="up">${CARD(285,80,230,200,'#e3ecf9','#1f4a8a','Genes',['HLA types','family history'])}</g>
<g data-s="2" class="up">${CARD(540,80,230,200,'#fff4d6','#7a5400','Environment',['infection → molecular','mimicry'])}<g transform="translate(610 250)"><ellipse rx="20" ry="12" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="2"/></g>${T(655,256,'≈','t-l','style="font-size:22px"')}<g transform="translate(700 250)"><rect x="-18" y="-12" width="36" height="24" rx="8" fill="#f2a3b5"/></g></g>
<g data-s="2" class="pop tb">${BAR(140,320,520,'genes + trigger + loss of tolerance')}</g>
</svg>`});

SC.push({title:'Systemic lupus erythematosus: mechanism',steps:[
 "Systemic lupus erythematosus, SLE, is a chronic, systemic autoimmune disease with flares and remissions. It's more common in women, and more common and more severe in African American women.",
 "The core problem is antibodies against nuclear antigens, made when debris from dying cells isn't cleared well. The antibodies bind antigen and form immune complexes.",
 "The immune complexes deposit in skin, joints, kidneys and serosa, activate complement and cause damage. That's a type three hypersensitivity. Antibodies against blood cells also destroy them directly, a type two hypersensitivity."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'SLE: antibodies against the nucleus','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,94,'chronic · flares + remissions · women, esp. African American','#13284d','#fff',14)}</g>
<g data-s="1" class="up"><g transform="translate(150 230)"><circle r="56" fill="#f8d3d7" stroke="#e17985" stroke-width="2.5"/>${[[-14,-10],[12,-16],[4,14],[-16,12],[18,8]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="6" fill="#2a1f4a"/>`).join('')}</g>${T(150,310,'dying-cell debris','t-s','style="font-size:14px;font-weight:700"')}
${ARR(215,230,280,230)}${[0,1,2].map(i=>`<path transform="translate(${310+i*36} ${210+i*14})" d="M0 0 L10 14 L20 0 M10 14 V30" stroke="#3d5aa8" stroke-width="4" fill="none"/>`).join('')}${T(345,300,'anti-nuclear Ab','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="up">${ARR(420,230,470,230)}<g transform="translate(540 230)"><circle r="30" fill="#e0a526"/>${[0,1,2,3].map(k=>`<path transform="rotate(${k*90}) translate(0 -30)" d="M0 0 L-8 -12 M0 0 L8 -12" stroke="#3d5aa8" stroke-width="4"/>`).join('')}</g>${T(540,300,'immune complexes','t-s','style="font-size:14px;font-weight:700"')}
${PILL(680,200,'skin · joints','#fde8eb','#b3243a',13)}${PILL(680,240,'kidney · serosa','#fde8eb','#b3243a',13)}${BAR(110,340,580,'type III: complexes + complement','type II: antibodies destroy blood cells')}</g>
</svg>`});

SC.push({title:'SLE: clinical features',steps:[
 "Lupus can affect almost any organ. General symptoms come first: fever, weight loss, fatigue, swollen lymph nodes, and Raynaud phenomenon, fingers turning white then blue in the cold.",
 "Skin and mucosa: a malar, or butterfly, rash across the cheeks and nose, worse after sun exposure, and painless oral ulcers. Joints: arthritis, usually non-erosive. Serosa: pleuritis and pericarditis. Brain: psychosis or seizures.",
 "Heart: Libman–Sacks endocarditis, small sterile vegetations on both sides of the valve, plus myocarditis and pericarditis. Blood: anemia, thrombocytopenia and leukopenia from type two antibody attack.",
 "Kidney: lupus nephritis. The most common and most severe form is diffuse proliferative glomerulonephritis. Membranous glomerulonephritis also occurs. Kidney failure and infection are the most common causes of death."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Lupus can touch almost every organ','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,84,'fever · weight loss · fatigue · lymph nodes · Raynaud','#f6f8fb','#13284d',14)}</g>
<g data-s="1" class="up">${CARD(20,110,250,160,'#fde8eb','#b3243a','Skin, joints, serosa',['malar rash (sun)','oral ulcers · arthritis','pleuritis · pericarditis'],13)}<path d="M100 236 q45 -26 90 0 q-45 -10 -90 0" fill="#e86a7a" opacity=".0"/>${PILL(145,290,'psychosis, seizures','#fff','#b3243a',13)}</g>
<g data-s="2" class="up">${CARD(285,110,230,160,'#fff4d6','#7a5400','Heart + blood',['Libman–Sacks endocarditis','(both sides of valve)','anemia · ↓ platelets · ↓ WBC'],13)}</g>
<g data-s="3" class="up">${CARD(530,110,250,160,'#e3ecf9','#1f4a8a','Kidney',['diffuse proliferative GN','(most common + severe)','membranous GN'],13)}${BAR(140,330,520,'deaths: kidney failure · infection')}</g>
<g data-s="1" class="up"><g transform="translate(400 360)" opacity="0"></g></g>
</svg>`});

SC.push({title:'SLE: antibodies and treatment',steps:[
 "Antinuclear antibody, ANA, is positive in almost every lupus patient, so it's a sensitive screening test. But it's positive in many other conditions too.",
 "Anti-double-stranded DNA and anti-Smith antibodies are highly specific for lupus. Anti-dsDNA levels also rise during flares, especially with kidney disease, and complement levels fall.",
 "Drug-induced lupus is caused by drugs such as procainamide, hydralazine and isoniazid. It usually spares the kidneys and brain, shows anti-histone antibodies, and goes away when the drug is stopped.",
 "Treatment uses steroids and other immunosuppressants. A MedPath addition: hydroxychloroquine is used for nearly all patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Lupus antibodies','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,80,230,170,'#e3ecf9','#1f4a8a','ANA',['sensitive screen','not specific'])}</g>
<g data-s="1" class="up">${CARD(285,80,230,170,'#fde8eb','#b3243a','anti-dsDNA · anti-Sm',['highly specific','dsDNA ↑ in flares,','↓ complement'],14)}</g>
<g data-s="2" class="up">${CARD(540,80,230,170,'#fff4d6','#7a5400','Drug-induced',['procainamide · hydralazine','isoniazid · anti-histone','stops with the drug'],13)}</g>
<g data-s="3" class="up">${BAR(140,290,520,'steroids + immunosuppressants','MedPath: hydroxychloroquine for nearly all')}</g>
</svg>`});

SC.push({title:'Antiphospholipid antibody syndrome',steps:[
 "Antiphospholipid antibody syndrome is an autoimmune clotting disorder. It's often linked to lupus, but can occur alone. The antibodies target proteins bound to phospholipids.",
 "The three antibodies are anticardiolipin, lupus anticoagulant, and anti-beta-2 glycoprotein one. Anticardiolipin can give a false-positive syphilis test, VDRL. Lupus anticoagulant paradoxically prolongs the PTT in the lab, even though patients clot.",
 "Patients get arterial and venous blood clots, including deep vein thrombosis, hepatic vein thrombosis, placental thrombosis with recurrent pregnancy loss, and stroke. Treatment is lifelong anticoagulation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Antiphospholipid syndrome: autoimmune clots','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,94,'often with lupus · antibodies to phospholipid-bound proteins','#13284d','#fff',14)}</g>
<g data-s="1">${[['Anticardiolipin','false-positive VDRL'],['Lupus anticoagulant','↑ PTT in the lab (but clots!)'],['Anti-β2-glycoprotein I','']].map(([a,b],i)=>`<g class="up" style="transition-delay:${(i*.3).toFixed(1)}s"><rect x="${30+i*250}" y="130" width="235" height="96" rx="16" fill="#fff4d6"/>${T(147+i*250,168,a,'t-l','style="font-size:16px;fill:#7a5400"')}${T(147+i*250,198,b,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}</g>
<g data-s="2" class="up">${['DVT','hepatic vein','placenta → pregnancy loss','stroke'].map((t,i)=>PILL([110,270,470,680][i],270,t,'#fde8eb','#b3243a',14)).join('')}${BAR(160,320,480,'lifelong anticoagulation')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Most specific antibodies for SLE?','anti-dsDNA and anti-Smith',"Checkpoint one. Pause and answer. First: which antibodies are most specific for lupus? The answer: anti-double-stranded DNA and anti-Smith. ANA is sensitive but not specific."],
 ['Lupus-like illness on hydralazine, anti-histone +?','Drug-induced lupus',"Second: a man on hydralazine develops joint pain and a rash, with anti-histone antibodies. The answer: drug-induced lupus. It goes away when the drug is stopped."],
 ['Recurrent miscarriage + DVT + prolonged PTT?','Antiphospholipid syndrome',"Third: a woman has had three miscarriages and a deep vein thrombosis, and her PTT is prolonged. The answer: antiphospholipid antibody syndrome."]]));

SC.push({title:"Sjögren syndrome",steps:[
 "Sjögren syndrome is autoimmune destruction of the lacrimal and salivary glands by lymphocytes. It usually affects middle-aged women.",
 "The result is dry eyes, called keratoconjunctivitis sicca, and dry mouth, called xerostomia, with recurrent dental cavities and trouble swallowing dry food. It can occur alone, or with rheumatoid arthritis or another autoimmune disease.",
 "The antibodies are ANA, anti-Ro, also called SSA, and anti-La, also called SSB. Anti-Ro in a pregnant woman can cross the placenta and cause congenital heart block in the baby. A lip biopsy shows lymphocytes in the minor salivary glands.",
 "Patients have a higher risk of B-cell lymphoma, usually marginal zone lymphoma. A clue is new, one-sided enlargement of the parotid gland late in the disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sjögren syndrome: dry eyes, dry mouth','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,300,240,'#fde8eb')}<g transform="translate(180 200)"><circle r="76" fill="#f1c7a6"/><ellipse cx="-26" cy="-14" rx="14" ry="9" fill="#fff"/><ellipse cx="26" cy="-14" rx="14" ry="9" fill="#fff"/><circle cx="-26" cy="-14" r="5" fill="#3a1f24"/><circle cx="26" cy="-14" r="5" fill="#3a1f24"/><path d="M-20 30 q20 -8 40 0" stroke="#a85a4a" stroke-width="4" fill="none"/></g>${T(180,108,'lymphocytes destroy','t-s','style="font-size:14px;font-weight:700"')}${T(180,300,'lacrimal + salivary glands','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1" class="up">${PILL(560,100,'dry eyes: keratoconjunctivitis sicca','#fff4d6','#7a5400',14)}${PILL(560,144,'dry mouth: xerostomia, cavities','#fff4d6','#7a5400',14)}${PILL(560,188,'alone or with RA','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="up">${PILL(560,240,'ANA · anti-Ro (SSA) · anti-La (SSB)','#e3ecf9','#1f4a8a',14)}${PILL(560,284,'anti-Ro in pregnancy → fetal heart block','#fde8eb','#b3243a',13)}${PILL(560,326,'lip biopsy: lymphocytes','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="3" class="up">${BAR(30,360,740,'↑ B-cell (marginal zone) lymphoma','clue: new one-sided parotid swelling')}</g>
</svg>`});

SC.push({title:'Systemic sclerosis (scleroderma)',steps:[
 "Systemic sclerosis, or scleroderma, is autoimmune activation of fibroblasts, which lay down excess collagen, together with damage to small blood vessels. The skin tightens, and internal organs can scar.",
 "In the limited type, skin involvement is mostly the fingers and face, and internal organs are involved late. It's known by CREST: calcinosis, Raynaud phenomenon, esophageal dysmotility, sclerodactyly, and telangiectasias. The antibody is anti-centromere.",
 "In the diffuse type, skin of the trunk is involved too, and internal organs are involved early: the esophagus and gut, the lungs with fibrosis and pulmonary hypertension, and the kidneys, with scleroderma renal crisis. The antibody is anti-DNA topoisomerase one, also called anti-Scl-70."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Systemic sclerosis: too much collagen','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,94,'fibroblasts activated → collagen · small-vessel damage','#13284d','#fff',15)}</g>
<g data-s="1" class="up">${CARD(30,124,360,280,'#e3ecf9','#1f4a8a','Limited (CREST)',['fingers + face · organs late','Calcinosis · Raynaud','Esophageal dysmotility','Sclerodactyly · Telangiectasia'],14)}${PILL(210,376,'anti-centromere','#fff','#1f4a8a',15)}</g>
<g data-s="2" class="up">${CARD(410,124,360,280,'#fde8eb','#b3243a','Diffuse',['trunk too · organs early','GI tract · lung fibrosis','pulmonary hypertension','renal crisis'],14)}${PILL(590,376,'anti-Scl-70 (topoisomerase I)','#fff','#b3243a',14)}</g>
</svg>`});

SC.push({title:'Mixed connective tissue disease',steps:[
 "Mixed connective tissue disease is an overlap syndrome. Patients have features of lupus, systemic sclerosis and polymyositis together, often starting with Raynaud phenomenon and swollen hands.",
 "Its marker is a high level of anti-U1 ribonucleoprotein antibody, anti-U1 RNP."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mixed connective tissue disease','t-h2','data-s="0"')}
<g data-s="0"><circle cx="300" cy="200" r="110" fill="#fde8eb" opacity=".85"/><circle cx="500" cy="200" r="110" fill="#e3ecf9" opacity=".85"/><circle cx="400" cy="300" r="110" fill="#fff4d6" opacity=".85"/>
${T(250,180,'SLE','t-l f-coral','style="font-size:20px"')}${T(550,180,'Systemic','t-l','style="font-size:18px;fill:#1f4a8a"')}${T(550,202,'sclerosis','t-l','style="font-size:18px;fill:#1f4a8a"')}${T(400,350,'Polymyositis','t-l','style="font-size:18px;fill:#7a5400"')}${T(400,244,'MCTD','t-l','style="font-size:20px"')}</g>
<g data-s="1" class="pop tb">${BAR(230,404,340,'anti-U1 RNP')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Dry eyes + dry mouth + anti-Ro, anti-La?','Sjögren syndrome',"Checkpoint two. Pause and answer. First: a middle-aged woman has dry eyes, dry mouth and dental cavities, with anti-Ro and anti-La antibodies. The answer: Sjögren syndrome."],
 ['Calcinosis, Raynaud, sclerodactyly: which antibody?','Anti-centromere',"Second: a patient has calcinosis, Raynaud phenomenon and tight skin on the fingers. Which antibody fits? The answer: anti-centromere, for limited scleroderma, or CREST."],
 ['Overlap of SLE, scleroderma, myositis: marker?','Anti-U1 RNP',"Third: a patient has features of lupus, scleroderma and polymyositis. What's the marker antibody? The answer: anti-U1 ribonucleoprotein, for mixed connective tissue disease."]]));

SC.push({title:'Summary: autoimmune disorders',steps:[
 "Let's line them up by antibody. Lupus: ANA to screen, anti-dsDNA and anti-Smith to confirm, and anti-histone in drug-induced lupus. Antiphospholipid syndrome: anticardiolipin, lupus anticoagulant and anti-beta-2 glycoprotein.",
 "Sjögren: anti-Ro and anti-La, with lymphoma risk. Limited scleroderma: anti-centromere. Diffuse scleroderma: anti-Scl-70. Mixed connective tissue disease: anti-U1 RNP."],
html:()=>TABLE('Autoimmune disorders at a glance',['Disease','Antibody','Key clue'],[
 ['SLE','ANA; anti-dsDNA, anti-Sm','malar rash, nephritis',0],['Drug-induced lupus','anti-histone','hydralazine, procainamide, INH',0],['Antiphospholipid','anticardiolipin, LA, β2-GP I','clots, pregnancy loss',0],
 ['Sjögren','anti-Ro (SSA), anti-La (SSB)','dry eyes + mouth; lymphoma',1],['Limited scleroderma','anti-centromere','CREST',1],['Diffuse scleroderma','anti-Scl-70','early organ fibrosis',1],['MCTD','anti-U1 RNP','overlap syndrome',1]],'')});

const Q=[
 {q:"AIRE helps the thymus to:",o:["Show self-antigens from all over the body","Make antibodies","Produce regulatory B cells"],a:0,w:"AIRE lets thymic cells display tissue-specific self-antigens, so self-reactive T cells can be deleted."},
 {q:"A T cell that recognizes antigen without a costimulatory signal becomes:",o:["Anergic","A memory cell","A plasma cell"],a:0,w:"Without the second signal, the T cell is switched off. This is peripheral tolerance."},
 {q:"Regulatory T cells are characterized by:",o:["CD4, CD25 and FOXP3","CD8 and perforin","CD19 and CD20"],a:0,w:"Tregs suppress self-reactive lymphocytes; FOXP3 defects cause IPEX."},
 {q:"Lupus nephritis most commonly takes which form?",o:["Diffuse proliferative glomerulonephritis","Minimal change disease","Focal segmental glomerulosclerosis"],a:0,w:"Diffuse proliferative GN is the most common and most severe; membranous GN also occurs."},
 {q:"Libman–Sacks endocarditis is characterized by:",o:["Sterile vegetations on both sides of the valve","Large infected vegetations on the tricuspid valve","Calcified aortic cusps"],a:0,w:"Small sterile vegetations on both surfaces of the valve, classically in SLE."},
 {q:"Anti-histone antibodies suggest:",o:["Drug-induced lupus","Sjögren syndrome","Diffuse scleroderma"],a:0,w:"Procainamide, hydralazine and isoniazid can cause it; it resolves when the drug is stopped."},
 {q:"In antiphospholipid syndrome, the lupus anticoagulant:",o:["Prolongs the PTT in the lab but causes clotting in the patient","Causes bleeding","Shortens the PTT"],a:0,w:"A lab paradox: the antibody interferes with the test, but in the body it promotes thrombosis."},
 {q:"Anti-Ro antibodies in a pregnant woman can cause in the baby:",o:["Congenital heart block","Neural tube defects","Cleft palate"],a:0,w:"Anti-Ro crosses the placenta and damages the fetal conduction system."},
 {q:"CREST syndrome is associated with:",o:["Anti-centromere antibody","Anti-Scl-70 antibody","Anti-U1 RNP antibody"],a:0,w:"Limited scleroderma: calcinosis, Raynaud, esophageal dysmotility, sclerodactyly, telangiectasias."},
 {q:"Mixed connective tissue disease is marked by:",o:["Anti-U1 RNP","Anti-dsDNA","Anti-histone"],a:0,w:"It's an overlap of SLE, systemic sclerosis and polymyositis."}];
const V=[
 {t:"Rash and swollen ankles",s:"A 26-year-old African American woman has joint pain, a red rash over her cheeks and nose that worsens in the sun, painless mouth ulcers and new ankle swelling. Urine shows protein and red cell casts. ANA and anti-dsDNA are positive, and complement C3 is low.",q:"What kidney lesion is most likely on biopsy?",o:["Diffuse proliferative glomerulonephritis","Minimal change disease","Amyloid deposition","Acute tubular necrosis","Renal cell carcinoma"],a:0,w:["Lupus nephritis: immune complexes deposit in the glomeruli; diffuse proliferative GN is the most common and most severe form, with active sediment and low complement.","Minimal change disease is a childhood nephrotic syndrome without immune complexes.","Amyloid gives nephrotic syndrome without red cell casts in this setting.","ATN follows ischemia or toxins.","Nothing suggests a kidney tumor."]},
 {t:"Three miscarriages",s:"A 31-year-old woman has had three miscarriages in the second trimester and now a deep vein thrombosis in her leg. Her PTT is prolonged and doesn't correct when mixed with normal plasma. A screening VDRL was positive, but specific syphilis tests are negative.",q:"What is the best long-term treatment?",o:["Lifelong anticoagulation","Penicillin","Platelet transfusions","Vitamin K","No treatment needed"],a:0,w:["Antiphospholipid syndrome: arterial and venous clots plus placental thrombosis. Anticardiolipin gives the false-positive VDRL; lupus anticoagulant prolongs the PTT. Lifelong anticoagulation prevents more clots.","Specific syphilis tests are negative; the VDRL is falsely positive.","She clots too much; platelets won't help.","Vitamin K doesn't fix an autoimmune clotting disorder.","Recurrent clots need treatment."]},
 {t:"Dry and swollen",s:"A 55-year-old woman has had gritty, dry eyes and a dry mouth for years, with many dental fillings. Now one parotid gland has become firm and enlarged over 3 months. She has anti-Ro and anti-La antibodies.",q:"What complication is most concerning?",o:["B-cell (marginal zone) lymphoma","Squamous cell carcinoma of the tongue","Salivary stone","Mumps","Amyloidosis of the tongue"],a:0,w:["Sjögren syndrome carries a higher risk of B-cell lymphoma; new one-sided parotid enlargement late in the disease is the warning sign.","Squamous cancer isn't the classic Sjögren complication.","A stone causes painful swelling with meals.","Mumps is an acute viral illness.","Amyloid causes a big tongue, not a firm parotid."]},
 {t:"Tight skin and high blood pressure",s:"A 42-year-old woman has rapidly thickening skin over her hands, arms and chest over 8 months, with heartburn and shortness of breath. Today her blood pressure is 210/120 and her creatinine has doubled.",q:"Which antibody is most likely positive?",o:["Anti-DNA topoisomerase I (anti-Scl-70)","Anti-centromere","Anti-U1 RNP","Anti-histone","Anti-La"],a:0,w:["Diffuse systemic sclerosis: trunk skin, early organ involvement, and scleroderma renal crisis. Anti-Scl-70 is the marker.","Anti-centromere marks limited scleroderma (CREST), with late organ involvement.","Anti-U1 RNP marks mixed connective tissue disease.","Anti-histone marks drug-induced lupus.","Anti-La is seen in Sjögren syndrome."]}];
ANIM.lesson({slug:"autoimmune-disorders",audio:1,les:["p-hyper"],title:"Autoimmune disorders",crumb:"Pathology · Immune, genetic and environmental disease",
 lede:"When the immune system attacks the body: how self-tolerance is kept and lost, then lupus, antiphospholipid syndrome, Sjögren syndrome, systemic sclerosis and mixed connective tissue disease.",
 recap:`<table class="tbl"><thead><tr><th>Disease</th><th>Antibodies</th><th>Key features</th></tr></thead><tbody>
<tr><td>SLE</td><td>ANA (sensitive); anti-dsDNA, anti-Sm (specific)</td><td>Malar rash, ulcers, arthritis, serositis, cytopenias, Libman–Sacks, diffuse proliferative GN; deaths from kidney failure, infection</td></tr>
<tr><td>Drug-induced lupus</td><td>Anti-histone</td><td>Procainamide, hydralazine, isoniazid; resolves off the drug</td></tr>
<tr><td>Antiphospholipid syndrome</td><td>Anticardiolipin, lupus anticoagulant, anti-β2-GP I</td><td>Arterial + venous clots, pregnancy loss; false + VDRL, ↑ PTT; lifelong anticoagulation</td></tr>
<tr><td>Sjögren syndrome</td><td>ANA, anti-Ro (SSA), anti-La (SSB)</td><td>Dry eyes, dry mouth, cavities; fetal heart block; B-cell lymphoma</td></tr>
<tr><td>Limited scleroderma</td><td>Anti-centromere</td><td>CREST; organs late</td></tr>
<tr><td>Diffuse scleroderma</td><td>Anti-Scl-70</td><td>Trunk skin, early GI, lung, renal crisis</td></tr>
<tr><td>MCTD</td><td>Anti-U1 RNP</td><td>Overlap of SLE, systemic sclerosis, polymyositis</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Tolerance:</b> central (thymus with AIRE; marrow receptor editing) and peripheral (anergy, Fas, Tregs with FOXP3).</div>
<div class="pearl"><b>Risk:</b> women of childbearing age, HLA genes, infection (molecular mimicry).</div></div>`,quiz:Q,cases:V});
