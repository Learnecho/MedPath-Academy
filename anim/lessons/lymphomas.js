/* Animated lesson: Lymphomas (MedPath Pathology, blood and lymph nodes). Original content. */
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
const NODE=(x,y,r=105)=>`<g transform="translate(${x} ${y})"><ellipse rx="${r}" ry="${r*.78}" fill="#f3e2f7" stroke="#9b6bb5" stroke-width="4"/><circle cx="${-r*.45}" cy="${-r*.32}" r="${r*.30}" fill="#cfe3ff" stroke="#1f4a8a" stroke-width="3"/><circle cx="${r*.42}" cy="${-r*.35}" r="${r*.26}" fill="#cfe3ff" stroke="#1f4a8a" stroke-width="3"/><circle cx="${r*.05}" cy="${r*.38}" r="${r*.24}" fill="#ffe3ad" stroke="#b97b00" stroke-width="3"/></g>`;
const RSCELL=(x,y)=>`<g transform="translate(${x} ${y})"><circle r="62" fill="#f8cdd5" stroke="#b3243a" stroke-width="3"/><circle cx="-24" cy="-8" r="26" fill="#6b3d8f"/><circle cx="24" cy="-8" r="26" fill="#6b3d8f"/><circle cx="-24" cy="-8" r="10" fill="#fff"/><circle cx="24" cy="-8" r="10" fill="#fff"/><circle cx="-24" cy="-8" r="5" fill="#b3243a"/><circle cx="24" cy="-8" r="5" fill="#b3243a"/></g>`;

SC.push({title:'Node architecture: the map first',steps:[
 "A lymph node is organized, not a bag of lymphocytes. The outer cortex holds B-cell follicles. In a reactive follicle, the pale germinal center contains proliferating centroblasts and selecting centrocytes, wrapped by a darker mantle zone of naive B cells.",
 "Between and beneath the follicles lies the paracortex, the T-cell zone, with high endothelial venules that recruit circulating lymphocytes. The medulla contains cords of plasma cells and macrophages beside sinuses that drain toward the hilum.",
 "Lymphoma is a clonal lymphoid neoplasm that usually effaces this architecture. Where the clone arises predicts its look and behavior: germinal-center tumors form follicles or carry germinal-center markers, mantle tumors expand the mantle, and marginal-zone tumors grow around follicles."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cortex for B cells, paracortex for T cells','t-h2','data-s="0"')}
<g data-s="0">${NODE(245,215,125)}${T(245,365,'follicles: germinal center + mantle','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(585,145,'paracortex: T-cell zone','#e3f5ea','#1f6b3c',14)}${PILL(585,210,'medulla: plasma cells, sinuses','#fff4d6','#7a5400',14)}${PILL(585,275,'high endothelial venules recruit cells','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'lymphoma effaces architecture: origin predicts phenotype')}</g>
</svg>`});

SC.push({title:'Hodgkin lymphoma: the Reed-Sternberg cell',steps:[
 "Classical Hodgkin lymphoma is defined by the Reed-Sternberg cell: a huge cell, often binucleate with mirror-image nuclei and prominent eosinophilic nucleoli, the classic owl eyes. Mononuclear variants are called Hodgkin cells.",
 "The immunophenotype is distinctive. Reed-Sternberg cells are CD15 positive and CD30 positive, usually CD45 negative, and CD20 negative or only weakly positive, despite arising from a germinal-center B cell that has largely switched off its B-cell program.",
 "Remarkably, the malignant cells are a minority, often under two percent of the mass. Most of the tumor is a reactive background of lymphocytes, eosinophils, plasma cells and histiocytes recruited by cytokines from the Reed-Sternberg cells. That background explains many symptoms."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Reed-Sternberg: owl eyes, CD15 and CD30','t-h2','data-s="0"')}
<g data-s="0">${RSCELL(240,205)}${T(240,315,'binucleate, prominent nucleoli','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(575,145,'CD15 positive · CD30 positive','#fde8eb','#b3243a',14)}${PILL(575,210,'CD45 negative · CD20 weak or absent','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2">${PILL(575,285,'malignant cells are the minority','#fff4d6','#7a5400',14)}</g>
<g data-s="2" class="pop tb">${BAR(120,372,560,'the mass is mostly recruited reactive cells')}</g>
</svg>`});

SC.push({title:'Hodgkin: spread, B symptoms, EBV',steps:[
 "Hodgkin lymphoma typically presents in a young adult with painless lymphadenopathy, often cervical or mediastinal. It spreads contiguously, from one node group to the next along lymphatics, which is why staging and localized disease matter so much.",
 "Systemic B symptoms carry staging weight: fever, drenching night sweats, and loss of more than ten percent of body weight in six months. Pruritus and pain in involved nodes after alcohol are classic associations, and Pel-Ebstein fever cycles are a famous, if uncommon, pattern.",
 "Epstein-Barr virus is found in the Reed-Sternberg cells of many cases, especially mixed cellularity and lymphocyte-depleted subtypes and in HIV-associated disease. EBV proteins help the crippled germinal-center B cell survive. Hodgkin lymphoma has a bimodal age peak, in young adults and older adults."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Contiguous spread, systemic symptoms','t-h2','data-s="0"')}
<g data-s="0">${NODE(150,185,72)}${ARR(235,185,300,185,'#9b6bb5')}${NODE(385,185,72)}${ARR(470,185,535,185,'#9b6bb5')}${NODE(650,185,72)}${T(400,300,'node group to neighboring node group','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,345,'B symptoms: fever · night sweats · weight loss over 10%','#fde8eb','#b3243a',13)}</g>
<g data-s="2" class="pop tb">${BAR(120,404,560,'EBV in many cases, especially mixed cellularity')}</g>
</svg>`});

SC.push({title:'Hodgkin subtypes',steps:[
 "Nodular sclerosis is the commonest subtype, especially in young women, often with a mediastinal mass. Broad collagen bands divide the node into nodules, and the Reed-Sternberg variant is the lacunar cell, sitting in a clear space created by cytoplasmic retraction.",
 "Mixed cellularity shows a mixed inflammatory background with plentiful Reed-Sternberg cells, is more often EBV-associated, and presents at a more advanced stage. Lymphocyte-rich classical Hodgkin has the best prognosis; lymphocyte-depleted, with many Reed-Sternberg cells and few lymphocytes, has the worst and is linked to HIV and older age.",
 "Nodular lymphocyte predominant Hodgkin lymphoma is a separate entity. Its popcorn, or LP, cells are CD20 positive and CD15 and CD30 negative, retaining the B-cell program, in a background of small B lymphocytes. Do not merge it with classical Hodgkin."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Four classical subtypes, plus one separate entity','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Nodular sclerosis',['commonest; young women','mediastinal mass','collagen bands','lacunar cells'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Mixed cellularity',['mixed background','many Reed-Sternberg cells','often EBV positive','more advanced stage'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Rich vs depleted',['lymphocyte-rich: best','lymphocyte-depleted: worst','HIV, older adults','LP type: CD20+, CD15-'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'lacunar cell plus collagen bands: nodular sclerosis')}</g>
</svg>`});

SC.push({title:'Non-Hodgkin lymphoma: principles',steps:[
 "Non-Hodgkin lymphomas are clonal neoplasms of B cells, T cells or NK cells at many maturation stages. Unlike Hodgkin lymphoma, the malignant cells usually form the bulk of the tumor, efface the node, and spread non-contiguously, often to extranodal sites and marrow.",
 "Many are defined by translocations that place a growth or survival gene under a powerful promoter, classically the immunoglobulin heavy-chain locus on chromosome fourteen in B-cell tumors. The partner gene tells the story: BCL2, MYC or cyclin D1.",
 "Behavior ranges from indolent lymphomas that wax and wane for years to aggressive lymphomas that double in weeks and can be curable with chemotherapy. Grade the tempo: painless slow nodes suggest indolent disease; a rapidly enlarging mass with high LDH suggests aggressive disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Clonal, non-contiguous, often extranodal','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3ecf9','#1f4a8a','The clone is the tumor',['B, T or NK cell origin','architecture effaced','marrow and extranodal spread'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Translocations drive it',['immunoglobulin promoter','BCL2: survival','MYC: growth · cyclin D1: cycle'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'indolent waxes and wanes · aggressive doubles fast')}</g>
</svg>`});

SC.push({title:'Follicular lymphoma: t(14;18) and BCL2',steps:[
 "Follicular lymphoma is an indolent germinal-center B-cell tumor and a common cause of painless, waxing and waning lymphadenopathy in older adults. Neoplastic follicles crowd the node, made of centrocytes with cleaved nuclei mixed with centroblasts.",
 "Its signature is t(14;18), which places BCL2 beside the immunoglobulin heavy-chain promoter. BCL2 blocks apoptosis, so germinal-center B cells that should have died during selection survive and accumulate. The cells are CD10, BCL6 and, crucially, BCL2 positive.",
 "Reactive germinal centers are BCL2 negative, so BCL2 staining inside follicles is a diagnostic clue. Follicular lymphoma is usually widespread yet slow, often incurable but controllable, and it can transform into diffuse large B-cell lymphoma, announced by rapid growth, B symptoms and rising LDH."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Follicular lymphoma: cells that refuse to die','t-h2','data-s="0"')}
<g data-s="0">${NODE(240,210,118)}${T(240,365,'crowded neoplastic follicles','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(580,145,'t(14;18): IGH drives BCL2','#fde8eb','#b3243a',14)}${PILL(580,210,'BCL2 blocks apoptosis','#fff4d6','#7a5400',14)}${PILL(580,275,'CD10+ · BCL6+ · BCL2+','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'watch for transformation to large B-cell lymphoma')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Reed-Sternberg immunophenotype?','CD15+ CD30+, CD45 negative',"Checkpoint one. Pause and answer. First: a huge binucleate owl-eye cell sits in a reactive background. What is its immunophenotype? The answer: CD15 positive and CD30 positive, usually CD45 negative, with CD20 absent or weak. That is classical Hodgkin lymphoma."],
 ['Lacunar cells and collagen bands mean?','Nodular sclerosis Hodgkin lymphoma',"Second: a young woman has a mediastinal mass, and biopsy shows collagen bands with lacunar cells. What subtype is this? The answer: nodular sclerosis classical Hodgkin lymphoma, the commonest subtype."],
 ['t(14;18) puts which gene under IGH control?','BCL2, blocking apoptosis in follicular lymphoma',"Third: follicular lymphoma carries t(14;18). Which gene is placed under the immunoglobulin heavy-chain promoter, and what does it do? The answer: BCL2, an anti-apoptotic protein, so germinal-center B cells survive instead of dying during selection."]]));

SC.push({title:'Diffuse large B-cell lymphoma',steps:[
 "Diffuse large B-cell lymphoma, DLBCL, is the commonest non-Hodgkin lymphoma in adults. Sheets of large blasts, several times the size of a lymphocyte, grow diffusely and efface the node. It is aggressive, presenting as a rapidly enlarging nodal or extranodal mass.",
 "The cells express pan-B markers such as CD20, which is the target of rituximab in standard chemoimmunotherapy. DLBCL is heterogeneous: germinal-center B-cell type generally fares better than activated B-cell type, and some cases arise by transformation of follicular or other indolent lymphomas.",
 "Genetics refines risk. Rearrangements of MYC together with BCL2, the double-hit pattern, and double expression of MYC and BCL2 proteins mark more resistant disease. Despite its speed, DLBCL is potentially curable, unlike most indolent lymphomas: tempo and curability can travel together."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'DLBCL: sheets of large blasts, fast but curable','t-h2','data-s="0"')}
<g data-s="0">${[[180,160],[300,145],[420,165],[240,265],[365,260],[490,255]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="48" fill="#cfe3ff" stroke="#1f4a8a" stroke-width="3"/><circle cx="${x}" cy="${y}" r="24" fill="#1f4a8a"/>`).join('')}${T(335,365,'diffuse sheets of large CD20+ blasts','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(645,170,'commonest NHL in adults','#e3ecf9','#1f4a8a',12)}${PILL(645,240,'CD20: rituximab target','#e3f5ea','#1f6b3c',12)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'MYC plus BCL2 double hit: higher-risk disease')}</g>
</svg>`});

SC.push({title:'Burkitt lymphoma: MYC and starry sky',steps:[
 "Burkitt lymphoma is among the fastest-growing human tumors. Its driver is MYC deregulation, classically t(8;14) placing MYC beside the immunoglobulin heavy-chain locus, with variant translocations to light-chain loci. MYC forces relentless proliferation; nearly every cell is in cycle, so Ki-67 approaches one hundred percent.",
 "Under the microscope, medium-sized basophilic tumor cells with lipid vacuoles form a dark sheet, punctuated by pale tingible-body macrophages that have eaten apoptotic debris: the starry-sky pattern. High turnover means high LDH and a real risk of tumor lysis syndrome.",
 "The clinical forms are famous. Endemic Burkitt in equatorial Africa, strongly EBV-associated, presents as a jaw mass in a child. Sporadic Burkitt presents in the abdomen, often ileocecal, and an immunodeficiency-associated form occurs with HIV. Same MYC biology, different settings."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Burkitt: MYC-driven, starry sky','t-h2','data-s="0"')}
<g data-s="0"><rect x="60" y="85" width="430" height="255" rx="18" fill="#1c2b52"/>${[[120,140],[210,120],[310,145],[410,125],[160,230],[270,220],[380,235],[120,300],[250,305],[400,300]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#fff7d6"/>`).join('')}${T(275,372,'pale macrophages in a dark tumor sheet','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(645,145,'t(8;14): IGH drives MYC','#fde8eb','#b3243a',13)}${PILL(645,210,'Ki-67 near 100%','#fff4d6','#7a5400',14)}</g>
<g data-s="2">${PILL(645,285,'jaw: endemic, EBV · abdomen: sporadic','#e3ecf9','#1f4a8a',11)}</g>
<g data-s="2" class="pop tb">${BAR(120,404,560,'high turnover: watch for tumor lysis')}</g>
</svg>`});

SC.push({title:'Mantle cell lymphoma: cyclin D1',steps:[
 "Mantle cell lymphoma arises from naive B cells of the mantle zone, usually in older men, and often presents at an advanced stage with lymphadenopathy, marrow and blood involvement, splenomegaly, and gastrointestinal disease that can look like multiple lymphomatous polyps.",
 "Its signature is t(11;14), placing CCND1, encoding cyclin D1, under immunoglobulin heavy-chain control. Cyclin D1 drives the cell from G1 into S phase. Nuclear cyclin D1 staining is a diagnostic hallmark.",
 "The immunophenotype separates it from chronic lymphocytic leukemia: mantle cell lymphoma is CD5 positive but CD23 negative, and often SOX11 positive, whereas CLL is typically CD5 and CD23 positive. Mantle cell lymphoma behaves aggressively and is generally incurable with conventional therapy, though targeted drugs have improved control."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Mantle cell: cyclin D1 pushes the cycle','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Presentation',['older men, advanced stage','marrow, blood, spleen','GI lymphomatous polyposis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','t(11;14) · CCND1',['IGH drives cyclin D1','G1 to S phase push','nuclear cyclin D1 stain'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Versus CLL',['CD5 positive','CD23 negative','SOX11 often positive','CLL: CD5+ CD23+'],13)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'CD5+ CD23- plus cyclin D1: mantle cell')}</g>
</svg>`});

SC.push({title:'Marginal zone and MALT lymphoma',steps:[
 "Marginal zone lymphomas arise from memory B cells at the edge of follicles and are indolent. The extranodal form, MALT lymphoma, grows in mucosa-associated lymphoid tissue acquired through chronic inflammation, a neat example of antigen-driven lymphomagenesis.",
 "The prototype is gastric MALT lymphoma driven by Helicobacter pylori infection. Chronic antigenic stimulation sustains the clone, so early disease can regress after H. pylori eradication with antibiotics, one of pathology's most satisfying cause-and-effect stories.",
 "Other sites follow the same logic: salivary gland in Sjögren syndrome, thyroid in Hashimoto thyroiditis, and ocular adnexa with chronic infection. Some gastric cases carry t(11;18) involving MALT1 and resist antibiotic therapy, needing other treatment. Transformation to DLBCL remains possible."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'MALT lymphoma: chronic antigen drives the clone','t-h2','data-s="0"')}
<g data-s="0">${PILL(230,155,'chronic inflammation','#fff4d6','#7a5400',14)}${ARR(370,155,440,155,'#b97b00')}${PILL(575,155,'acquired MALT tissue','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1">${PILL(400,240,'stomach: H. pylori · early disease regresses with eradication','#e3f5ea','#1f6b3c',13)}</g>
<g data-s="2">${PILL(400,320,'Sjögren salivary · Hashimoto thyroid · t(11;18) resists antibiotics','#fde8eb','#b3243a',12)}</g>
<g data-s="2" class="pop tb">${BAR(130,372,540,'treat the antigenic driver when disease is early')}</g>
</svg>`});

SC.push({title:'Mycosis fungoides and Sézary syndrome',steps:[
 "Mycosis fungoides is the commonest cutaneous T-cell lymphoma, an indolent CD4-positive T-cell tumor of skin. It evolves over years through patches, then plaques, then tumors, often in sun-protected areas, and is frequently mistaken for eczema or psoriasis early on.",
 "Histology shows atypical T cells with cerebriform, brain-like nuclei infiltrating the epidermis, clustering in Pautrier microabscesses. That epidermotropism, malignant T cells homing to skin, is the microscopic signature.",
 "Sézary syndrome is the leukemic, erythrodermic counterpart: generalized red, scaly skin, lymphadenopathy, and circulating Sézary cells with cerebriform nuclei in the blood. Patch-plaque-tumor progression for mycosis fungoides; red skin plus blood involvement for Sézary."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cutaneous T-cell lymphoma: patch, plaque, tumor','t-h2','data-s="0"')}
<g data-s="0">${[['patch',170,'#f6c3cd'],['plaque',400,'#e0657a'],['tumor',630,'#b3243a']].map(([t,x,c])=>`<ellipse cx="${x}" cy="190" rx="85" ry="48" fill="${c}"/>${T(x,275,t,'t-s','style="font-size:15px;font-weight:700"')}`).join('')}${ARR(270,190,300,190,'#b3243a')}${ARR(500,190,530,190,'#b3243a')}</g>
<g data-s="1">${PILL(400,330,'cerebriform nuclei · Pautrier microabscesses · CD4+','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,404,580,'Sézary: erythroderma plus circulating tumor cells')}</g>
</svg>`});

SC.push({title:'Adult T-cell and anaplastic large cell',steps:[
 "Adult T-cell leukemia/lymphoma is caused by HTLV-1, the human T-cell lymphotropic virus, endemic in Japan and the Caribbean. After decades of latency, malignant CD4-positive T cells with multilobed flower cells appear in blood, with skin lesions, lymphadenopathy and lytic bone lesions.",
 "Its metabolic calling card is hypercalcemia, driven by tumor production of parathyroid hormone-related protein, often with raised LDH. A Caribbean or Japanese patient with flower cells, skin disease and high calcium should trigger HTLV-1 testing.",
 "Anaplastic large cell lymphoma is a CD30-strong T-cell lymphoma with hallmark cells bearing horseshoe nuclei. ALK-positive disease, classically t(2;5) creating NPM-ALK, affects younger patients and has a better prognosis. ALK-negative disease, including breast implant-associated cases, behaves differently and needs its own approach."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Two T-cell signatures: HTLV-1 and ALK','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Adult T-cell: HTLV-1',['Japan, Caribbean','flower cells, skin, bone','hypercalcemia via PTHrP'],13)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Anaplastic large cell',['CD30 strongly positive','hallmark horseshoe nuclei','t(2;5) NPM-ALK: younger,','better prognosis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'flower cells + calcium: think HTLV-1')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Starry sky, t(8;14), jaw mass in a child?','Burkitt lymphoma, MYC-driven, EBV-associated',"Checkpoint two. Pause and answer. First: a child in equatorial Africa has a jaw mass; biopsy shows a starry-sky pattern and t(8;14). What is the diagnosis? The answer: endemic Burkitt lymphoma, MYC-driven and strongly EBV-associated, with Ki-67 near one hundred percent."],
 ['CD5+ CD23- with cyclin D1 means?','Mantle cell lymphoma, t(11;14)',"Second: a B-cell lymphoma is CD5 positive, CD23 negative, with nuclear cyclin D1. What is it, and what translocation drives it? The answer: mantle cell lymphoma, from t(11;14) placing CCND1 under immunoglobulin heavy-chain control. CLL, by contrast, is CD5 and CD23 positive."],
 ['Gastric MALT lymphoma early treatment?','Eradicate H. pylori with antibiotics',"Third: early gastric MALT lymphoma is found with Helicobacter pylori infection. What treatment can make it regress? The answer: H. pylori eradication with antibiotics, removing the chronic antigenic drive. Cases with t(11;18) often resist this approach."]]));

SC.push({title:'Diagnosis: biopsy, phenotype, genetics',steps:[
 "Lymphoma diagnosis starts with tissue that preserves architecture: an excisional lymph node biopsy is preferred, because follicular patterns, collagen bands and background cells carry diagnostic weight. Fine-needle aspiration alone is usually insufficient to classify lymphoma.",
 "Immunophenotyping by flow cytometry and immunohistochemistry assigns lineage and subtype: CD20 for B cells, CD3 for T cells, CD15 and CD30 for Reed-Sternberg cells, CD5, CD10, CD23, cyclin D1 and BCL2 to separate the B-cell tumors you have met.",
 "Cytogenetics and FISH confirm signature translocations, and staging uses PET-CT, blood counts, LDH, and marrow assessment when indicated, plus HIV and hepatitis screening before immunochemotherapy. Classification is not academic: it decides tempo, therapy and prognosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Architecture, phenotype, genetics, stage','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','1 · Excisional biopsy',['architecture preserved','follicles, bands, background','aspiration alone insufficient'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','2 · Immunophenotype',['CD20 B · CD3 T','CD15/CD30 Reed-Sternberg','CD5, CD10, CD23, BCL2'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','3 · Genetics + staging',['FISH for translocations','PET-CT, LDH, marrow','HIV and hepatitis screen'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'classification decides tempo, therapy, prognosis')}</g>
</svg>`});

SC.push({title:'Summary: lymphomas at a glance',steps:[
 "Line it up. Hodgkin lymphoma: Reed-Sternberg cells, CD15 and CD30 positive, a minority in a reactive background, contiguous spread, B symptoms, EBV in many cases, and nodular sclerosis with lacunar cells as the commonest subtype.",
 "The B-cell non-Hodgkin lymphomas are translocation stories. Follicular: t(14;18), BCL2, indolent. Mantle: t(11;14), cyclin D1, CD5 positive CD23 negative. Burkitt: t(8;14), MYC, starry sky. DLBCL is the commonest and aggressive yet curable; MALT is antigen-driven and can regress when H. pylori is eradicated.",
 "The T-cell signatures: mycosis fungoides marching patch to plaque to tumor, Sézary syndrome with erythroderma and blood involvement, adult T-cell disease from HTLV-1 with flower cells and hypercalcemia, and anaplastic large cell lymphoma, CD30 strong with ALK defining prognosis."],
html:()=>TABLE('Lymphomas at a glance',['Lymphoma','Signature','Remember'],[
 ['Hodgkin','Reed-Sternberg, CD15+ CD30+','contiguous, B symptoms',0],
 ['Follicular','t(14;18) BCL2','indolent, may transform',0],
 ['DLBCL','sheets of large CD20+ blasts','commonest NHL, curable',1],
 ['Burkitt','t(8;14) MYC, starry sky','jaw endemic, abdomen sporadic',1],
 ['Mantle / MALT','t(11;14) cyclin D1 / H. pylori','CD5+CD23- / eradicate antigen',2],
 ['T-cell types','MF, Sézary, HTLV-1, ALK','skin, flower cells, CD30',2]],
 'origin plus translocation predicts behavior')});

const Q=[
 {q:"Reed-Sternberg cells in classical Hodgkin lymphoma are typically:",o:["CD15+ CD30+, CD45 negative","CD20+ CD45+, CD15 negative","CD3+ CD30+, CD20 positive"],a:0,w:"Reed-Sternberg cells express CD15 and CD30, usually lack CD45, and show absent or weak CD20 despite a germinal-center B-cell origin. CD20-strong, CD15/CD30-negative popcorn cells indicate nodular lymphocyte predominant disease."},
 {q:"Nodular sclerosis Hodgkin lymphoma is characterized by:",o:["Collagen bands and lacunar cells, often mediastinal in young women","Flower cells and hypercalcemia","Starry-sky macrophages and t(8;14)"],a:0,w:"Nodular sclerosis is the commonest classical subtype: collagen bands, lacunar Reed-Sternberg variants, and frequent mediastinal disease in young women. Flower cells suggest adult T-cell disease; starry sky suggests Burkitt."},
 {q:"B symptoms in lymphoma staging are:",o:["Fever, drenching night sweats, weight loss over 10% in 6 months","Pruritus, alcohol-induced nodal pain, fatigue","Lymphadenopathy, splenomegaly, anemia"],a:0,w:"B symptoms are fever, drenching night sweats and loss of more than ten percent of body weight within six months. Pruritus and alcohol pain are associated features but are not B symptoms."},
 {q:"Follicular lymphoma is driven by:",o:["t(14;18) placing BCL2 under IGH control, blocking apoptosis","t(8;14) placing MYC under IGH control","t(11;14) placing cyclin D1 under IGH control"],a:0,w:"Follicular lymphoma carries t(14;18) IGH-BCL2; BCL2 prevents apoptosis of germinal-center B cells. MYC t(8;14) is Burkitt; cyclin D1 t(11;14) is mantle cell."},
 {q:"Which lymphoma is the commonest non-Hodgkin lymphoma in adults and potentially curable despite aggressive growth?",o:["Diffuse large B-cell lymphoma","Follicular lymphoma","Mycosis fungoides"],a:0,w:"DLBCL is the commonest adult NHL: sheets of large CD20+ blasts, rapid growth, yet potentially curable with chemoimmunotherapy. Follicular lymphoma and mycosis fungoides are indolent and usually controllable rather than curable."},
 {q:"Starry-sky histology with Ki-67 near 100% and t(8;14) indicates:",o:["Burkitt lymphoma","Mantle cell lymphoma","Marginal zone lymphoma"],a:0,w:"Burkitt lymphoma is MYC-driven by t(8;14), with tingible-body macrophages creating a starry sky and near-total proliferation. Endemic cases are EBV-associated jaw tumors; sporadic cases favor the abdomen."},
 {q:"CD5-positive, CD23-negative B-cell lymphoma with nuclear cyclin D1 is:",o:["Mantle cell lymphoma","Chronic lymphocytic leukemia","Follicular lymphoma"],a:0,w:"Mantle cell lymphoma is CD5+ CD23- with t(11;14) cyclin D1. CLL is typically CD5+ CD23+. Follicular lymphoma is CD10+ BCL2+ with t(14;18)."},
 {q:"Early gastric MALT lymphoma can regress after:",o:["Eradication of Helicobacter pylori","Splenectomy","Vitamin B12 replacement"],a:0,w:"Gastric MALT lymphoma is antigen-driven by H. pylori; eradicating the infection removes the drive and early disease can regress. t(11;18)-positive cases often resist antibiotics."},
 {q:"Patch, plaque and tumor stages with Pautrier microabscesses describe:",o:["Mycosis fungoides","Sézary syndrome alone","Anaplastic large cell lymphoma"],a:0,w:"Mycosis fungoides is a cutaneous CD4+ T-cell lymphoma progressing patch to plaque to tumor, with cerebriform cells and Pautrier microabscesses. Sézary syndrome adds erythroderma and blood involvement."},
 {q:"Flower cells, hypercalcemia and HTLV-1 infection indicate:",o:["Adult T-cell leukemia/lymphoma","Burkitt lymphoma","Hodgkin lymphoma"],a:0,w:"Adult T-cell leukemia/lymphoma follows HTLV-1 infection, with multilobed flower cells, skin and bone disease, and PTHrP-driven hypercalcemia. It is endemic in Japan and the Caribbean."}];
const V=[
 {t:"Mediastinal mass in a young woman",s:"A 24-year-old woman has months of painless neck swelling, drenching night sweats and 12% weight loss. Imaging shows a bulky mediastinal mass. Excisional biopsy shows collagen bands dividing nodules, lacunar cells, and large binucleate cells that are CD15+ CD30+ in a reactive background.",q:"Most likely diagnosis?",o:["Nodular sclerosis classical Hodgkin lymphoma","Follicular lymphoma","Diffuse large B-cell lymphoma","Burkitt lymphoma","Mantle cell lymphoma"],a:0,w:["Young woman, mediastinal mass, B symptoms, collagen bands and lacunar Reed-Sternberg variants with CD15/CD30 define nodular sclerosis classical Hodgkin lymphoma.","Follicular lymphoma is indolent, t(14;18) BCL2-driven, without Reed-Sternberg cells or collagen bands.","DLBCL forms sheets of large CD20+ blasts, not a reactive background with CD15+ Reed-Sternberg cells.","Burkitt is MYC-driven with starry-sky histology, typically jaw or abdomen in children.","Mantle cell lymphoma affects older men, is CD5+ CD23- with cyclin D1, and lacks Reed-Sternberg cells."]},
 {t:"Jaw mass in a child",s:"A 7-year-old boy in equatorial Africa presents with a rapidly enlarging jaw mass. LDH is very high. Biopsy shows medium-sized basophilic cells with lipid vacuoles, pale macrophages scattered through the tumor, Ki-67 near 100%, and t(8;14). EBV is detected in tumor cells.",q:"Most likely diagnosis and key risk?",o:["Endemic Burkitt lymphoma; tumor lysis syndrome","Follicular lymphoma; transformation","Hodgkin lymphoma; B symptoms","Mantle cell lymphoma; GI polyposis","MALT lymphoma; H. pylori persistence"],a:0,w:["Endemic Burkitt lymphoma is EBV-associated, presents in the jaw, is MYC-driven by t(8;14) with starry-sky histology, and its high turnover risks tumor lysis.","Follicular lymphoma is an indolent adult disease with t(14;18), not a childhood jaw tumor.","Hodgkin lymphoma shows Reed-Sternberg cells in a reactive background, not starry-sky sheets.","Mantle cell lymphoma is a disease of older men with cyclin D1 and t(11;14).","MALT lymphoma is an indolent antigen-driven tumor, classically gastric with H. pylori."]},
 {t:"Waxing and waning nodes",s:"A 62-year-old man has three years of painless lymphadenopathy that waxes and wanes. Biopsy shows crowded follicles of centrocytes and centroblasts that are CD10+, BCL6+ and BCL2+, with t(14;18). He now reports one node growing rapidly with new night sweats and rising LDH.",q:"Underlying lymphoma and current concern?",o:["Follicular lymphoma with transformation to DLBCL","Mantle cell lymphoma with leukemic phase","Hodgkin lymphoma with contiguous spread","Burkitt lymphoma with tumor lysis","Mycosis fungoides with tumor stage"],a:0,w:["Indolent waxing-waning nodes, neoplastic follicles, CD10/BCL2 and t(14;18) define follicular lymphoma; rapid growth, B symptoms and rising LDH signal transformation to DLBCL.","Mantle cell lymphoma is CD5+ CD23- cyclin D1+ with t(11;14), not follicular CD10+ disease.","Hodgkin lymphoma has Reed-Sternberg cells and contiguous spread, not neoplastic BCL2+ follicles.","Burkitt is a rapidly growing MYC tumor of children, not years of waxing-waning nodes.","Mycosis fungoides is cutaneous, progressing patch to plaque to tumor."]},
 {t:"Red skin and flower cells compared",s:"A 58-year-old woman from the Caribbean has skin lesions, lymphadenopathy, lytic bone lesions, calcium of 13.5 mg/dL, and circulating CD4+ T cells with multilobed flower-shaped nuclei. HTLV-1 serology is positive.",q:"Most likely diagnosis?",o:["Adult T-cell leukemia/lymphoma","Sézary syndrome","Anaplastic large cell lymphoma","Mycosis fungoides","Classical Hodgkin lymphoma"],a:0,w:["HTLV-1, Caribbean origin, flower cells, skin and bone disease and PTHrP-driven hypercalcemia define adult T-cell leukemia/lymphoma.","Sézary syndrome causes erythroderma with cerebriform blood cells, not flower cells, hypercalcemia or HTLV-1.","Anaplastic large cell lymphoma is CD30-strong with hallmark cells and ALK status, not HTLV-1 flower cells.","Mycosis fungoides is indolent cutaneous disease, patch to plaque to tumor, without this metabolic picture.","Hodgkin lymphoma has Reed-Sternberg CD15+ CD30+ cells in nodes, not circulating flower cells."]}];
ANIM.lesson({slug:"lymphomas",audio:1,les:["p-lymph"],title:"6.4 Lymphomas: Hodgkin and non-Hodgkin",crumb:"Pathology · Blood and lymph nodes",
 lede:"How node architecture, Reed-Sternberg cells, signature translocations and immunophenotypes separate Hodgkin lymphoma from the B-cell and T-cell non-Hodgkin lymphomas — follicular, large B-cell, Burkitt, mantle, MALT, cutaneous, HTLV-1 and anaplastic types.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Node map</td><td>Cortex: B-cell follicles (germinal center + mantle); paracortex: T cells; medulla: plasma cells and sinuses. Lymphoma effaces architecture; cell of origin predicts phenotype</td></tr>
<tr><td>Hodgkin lymphoma</td><td>Reed-Sternberg owl-eye cells, CD15+ CD30+, CD45-, CD20 weak/absent, a minority in a reactive cytokine-recruited background; contiguous spread, cervical/mediastinal nodes, B symptoms (fever, night sweats, &gt;10% weight loss), EBV in many cases</td></tr>
<tr><td>Hodgkin subtypes</td><td>Nodular sclerosis commonest (young women, mediastinum, collagen bands, lacunar cells); mixed cellularity often EBV+; lymphocyte-rich best prognosis, lymphocyte-depleted worst (HIV, elderly); nodular lymphocyte predominant is separate: popcorn LP cells CD20+ CD15- CD30-</td></tr>
<tr><td>NHL principles</td><td>Clonal B/T/NK tumors forming the bulk of the mass, non-contiguous and often extranodal/marrow spread; translocations put BCL2, MYC or cyclin D1 under immunoglobulin promoters; indolent waxes/wanes, aggressive doubles fast</td></tr>
<tr><td>Follicular lymphoma</td><td>Indolent germinal-center tumor, t(14;18) IGH-BCL2 blocks apoptosis, CD10+ BCL6+ BCL2+ (reactive germinal centers are BCL2-); widespread yet slow, may transform to DLBCL</td></tr>
<tr><td>DLBCL</td><td>Commonest adult NHL; sheets of large CD20+ blasts, rapid nodal/extranodal mass, rituximab target; germinal-center type better than activated B-cell type; MYC+BCL2 double hit/expression higher risk; aggressive yet potentially curable</td></tr>
<tr><td>Burkitt lymphoma</td><td>t(8;14) IGH-MYC, Ki-67 near 100%, starry-sky tingible-body macrophages, basophilic vacuolated cells, tumor lysis risk; endemic EBV jaw (Africa), sporadic abdomen, immunodeficiency-associated</td></tr>
<tr><td>Mantle cell lymphoma</td><td>Older men, advanced stage, marrow/blood/spleen, GI lymphomatous polyposis; t(11;14) IGH-CCND1 cyclin D1 drives G1 to S; CD5+ CD23- SOX11+ (CLL is CD5+ CD23+)</td></tr>
<tr><td>Marginal zone / MALT</td><td>Indolent antigen-driven lymphoma of acquired mucosa-associated tissue; gastric type from H. pylori regresses after eradication when early; Sjögren salivary, Hashimoto thyroid; t(11;18) MALT1 resists antibiotics</td></tr>
<tr><td>Mycosis fungoides / Sézary</td><td>Cutaneous CD4+ T-cell lymphoma: patch to plaque to tumor, cerebriform nuclei, Pautrier microabscesses; Sézary syndrome adds erythroderma, lymphadenopathy and circulating Sézary cells</td></tr>
<tr><td>Adult T-cell / anaplastic</td><td>HTLV-1 (Japan, Caribbean): flower cells, skin, lytic bone, PTHrP hypercalcemia. Anaplastic large cell: CD30 strong, hallmark horseshoe nuclei, t(2;5) NPM-ALK younger with better prognosis; ALK-negative includes breast implant-associated</td></tr>
<tr><td>Diagnosis</td><td>Excisional biopsy for architecture (aspiration alone insufficient), flow/IHC phenotype, FISH for translocations, PET-CT staging, LDH, marrow when indicated, HIV/hepatitis screen before immunochemotherapy</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Translocation shorthand:</b> t(14;18) BCL2 follicular, t(8;14) MYC Burkitt, t(11;14) cyclin D1 mantle — the partner gene tells the behavior.</div>
<div class="pearl"><b>Hodgkin versus NHL:</b> Reed-Sternberg minority in a reactive background with contiguous spread versus a clonal bulk spreading non-contiguously to extranodal sites.</div>
<div class="pearl"><b>Antigen can be the treatment:</b> early gastric MALT lymphoma regresses when H. pylori is eradicated — remove the drive, starve the clone.</div></div>`,quiz:Q,cases:V});
