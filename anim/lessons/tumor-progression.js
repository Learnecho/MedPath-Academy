/* Animated lesson: Tumor progression (MedPath Pathology, neoplasia). Original content. */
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
const CELL=(x,y,r,bg='#fde8eb',nuc='#b3243a')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${bg}" stroke="${nuc}" stroke-width="2.5"/><circle r="${r*.45}" fill="${nuc}" opacity=".75"/></g>`;
const DNA=(x,y)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4].map(i=>`<line x1="${-34+i*17}" y1="-26" x2="${-34+i*17}" y2="26" stroke="#a9b3c4" stroke-width="3"/><circle cx="${-34+i*17}" cy="-26" r="6" fill="#3d7fd6"/><circle cx="${-34+i*17}" cy="26" r="6" fill="#d1344b"/>`).join('')}</g>`;

SC.push({title:'Progression: from contained to spreading',steps:[
 "Carcinogenesis starts a tumor; progression is what it does next. Over time a lesion can move from benign growth, to carcinoma in situ, to invasive cancer, and finally to metastasis: spread to distant sites.",
 "Progression is evolution inside the patient. New mutations create subclones, and selection favors the ones that grow faster, resist death, recruit vessels, invade tissue and survive treatment.",
 "That is why early removal cures and late disease often does not. The dangerous tumor is not simply bigger; it has acquired new capabilities, step by step."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Progression is evolution in the patient','t-h2','data-s="0"')}
<g data-s="0">${PILL(120,190,'benign','#e3f5ea','#1f6b3c',15)}${ARR(190,190,235,190,'#d1344b')}${PILL(335,190,'in situ','#fff4d6','#7a5400',15)}${ARR(405,190,450,190,'#d1344b')}${PILL(530,190,'invasive','#fde8eb','#b3243a',15)}${ARR(605,190,645,190,'#d1344b')}${PILL(715,190,'metastatic','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1" class="up">${CARD(120,250,560,80,'#f6f8fb','#13284d','Subclones compete',['new mutations · selection · fitter clones win'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,364,500,'not just bigger: newly capable')}</g>
</svg>`});

SC.push({title:'The invasion cascade',steps:[
 "Invasion follows a repeatable sequence. First the cancer cell loosens its attachments to neighbors and to the basement membrane, so it can detach from the epithelial sheet.",
 "Second, it degrades the basement membrane and surrounding matrix with proteases, clearing a path. Third, it migrates through that path, pulled by chemotactic signals toward vessels and nerves.",
 "Fourth, it enters a lymphatic or blood vessel, called intravasation. Detach, degrade, migrate, enter: four verbs that turn a local tumor into a potentially systemic disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Detach · degrade · migrate · enter','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,185,230,'#e3f5ea','#1f6b3c','1 Detach',['adhesion lost','E-cadherin down','cell breaks','from the sheet'],13)}</g>
<g data-s="1" class="up">${CARD(215,84,185,230,'#fff4d6','#7a5400','2 Degrade',['proteases cut','basement membrane','and matrix','path cleared'],13)}</g>
<g data-s="2" class="up">${CARD(410,84,185,230,'#fde8eb','#b3243a','3 Migrate',['cytoskeleton','reorganized','chemotaxis','toward vessels'],13)}</g>
<g data-s="2" class="up">${CARD(605,84,185,230,'#e3ecf9','#1f4a8a','4 Enter',['intravasation','into lymphatic','or blood','vessel'],13)}</g>
<g data-s="2" class="pop tb">${BAR(170,350,460,'four verbs, systemic disease')}</g>
</svg>`});

SC.push({title:'The basement membrane is the border',steps:[
 "Epithelia sit on a basement membrane, a sheet rich in type IV collagen and laminin. In carcinoma in situ the malignant cells fill the epithelium but the membrane is intact, so they have no access to vessels and cannot metastasize.",
 "The moment tumor cells breach that membrane into the underlying stroma, it is invasive carcinoma. That single histologic event changes staging, treatment and prognosis.",
 "Remember the contrast with benign tumors: they expand and push, often with a capsule, but they do not breach boundaries or seed distant sites. Invasion, not size, defines malignancy in practice."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Intact membrane: in situ · breached: invasive','t-h2','data-s="0"')}
<g data-s="0">${BOX(60,110,300,110,'#fff4d6')}${[0,1,2,3].map(i=>CELL(120+i*66,165,28)).join('')}<line x1="60" y1="232" x2="360" y2="232" stroke="#1f8a4c" stroke-width="7"/>${T(210,268,'membrane intact: cannot spread','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${BOX(440,110,300,110,'#fde8eb')}${[0,1,2,3].map(i=>CELL(500+i*66,165,28)).join('')}<line x1="440" y1="232" x2="560" y2="232" stroke="#d1344b" stroke-width="7"/><line x1="640" y1="232" x2="740" y2="232" stroke="#d1344b" stroke-width="7"/>${CELL(600,268,26)}${T(590,322,'breached: invasive carcinoma','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(140,370,520,'invasion, not size, defines malignancy')}</g>
</svg>`});

SC.push({title:'EMT and losing E-cadherin',steps:[
 "Epithelial cells are glued together by E-cadherin. In epithelial to mesenchymal transition, or EMT, transcription factors such as Snail and Twist switch E-cadherin off and turn on mesenchymal proteins like vimentin. The cell becomes elongated, motile and invasive.",
 "Inherited loss of the E-cadherin gene, CDH1, causes diffuse gastric cancer with signet ring cells that infiltrate one by one. Acquired E-cadherin loss defines lobular breast carcinoma, which grows in single files instead of forming a firm mass.",
 "EMT is usually partial and reversible. Cells may travel in clusters, then switch back to an epithelial state to grow at the new site. Flexibility, not a one-way switch, is the point."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'EMT: glued sheet to wandering cell','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3f5ea','#1f6b3c','Epithelial state',['E-cadherin glue on','polar, attached, sheet-like','Snail and Twist switch it off'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','Mesenchymal state',['vimentin on, motile, invasive','CDH1 loss: diffuse gastric','lobular breast, single files'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,350,520,'partial and reversible: flexibility wins')}</g>
</svg>`});

SC.push({title:'Proteases and the tumor stroma',steps:[
 "To cut through matrix, tumor and stromal cells secrete matrix metalloproteinases, especially MMP-2 and MMP-9, which digest type IV collagen. Cathepsins and the urokinase plasmin system add to the demolition.",
 "Proteases do more than clear a path. They release growth factors stored in matrix, free vessel-growth signals, and expose new binding sites, so degradation and growth feed each other.",
 "The tumor is not alone: cancer-associated fibroblasts lay down tracks, tumor-associated macrophages supply proteases and growth factors, and stiffened matrix itself signals cells to move. Invasion is a team effort by tumor and host."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Demolition crew: proteases plus stroma','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','MMP-2 and MMP-9',['digest type IV collagen','cathepsins assist','urokinase and plasmin','path through matrix'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','More than a path',['growth factors released','vessel signals freed','new binding sites','growth feeds invasion'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Stromal partners',['fibroblasts lay tracks','macrophages supply enzymes','stiff matrix signals','host helps tumor'],14)}</g>
<g data-s="2" class="pop tb">${BAR(170,350,460,'invasion is a team effort')}</g>
</svg>`});

SC.push({title:'Angiogenesis: building a blood supply',steps:[
 "A tumor beyond about one to two millimeters outgrows diffusion. Hypoxic cells stabilize hypoxia-inducible factor, HIF, which switches on VEGF. New vessels sprout toward the tumor: the angiogenic switch.",
 "Tumor vessels are abnormal: leaky, tortuous and poorly covered by supporting cells. That leakiness feeds the tumor, but it also gives cancer cells an easy door into the circulation.",
 "VEGF is therefore both a growth signal and a drug target. Blocking it can starve and normalize vessels, though tumors often escape by using other vessel-growth pathways."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hypoxia → HIF → VEGF → new vessels','t-h2','data-s="0"')}
<g data-s="0">${CELL(400,215,72)}${[0,1,2,3,4,5].map(i=>{const a=i*Math.PI/3;const x=400+Math.cos(a)*150,y=215+Math.sin(a)*105;return `<line x1="${x}" y1="${y}" x2="${400+Math.cos(a)*78}" y2="${215+Math.sin(a)*78}" stroke="#d1344b" stroke-width="7" stroke-linecap="round"/>`}).join('')}${T(400,330,'beyond 1–2 mm, diffusion fails','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(250,382,'leaky vessels feed the tumor','#fde8eb','#b3243a',14)}${PILL(565,382,'and let cells escape','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="2">${PILL(400,120,'VEGF: growth signal and drug target','#e3f5ea','#1f6b3c',14)}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Carcinoma in situ cannot metastasize. Why?','Basement membrane is still intact',"Checkpoint one. Pause and answer. First: why can carcinoma in situ not metastasize? The answer: the basement membrane is intact, so tumor cells have no access to lymphatics or blood vessels. Breach means invasive carcinoma."],
 ['EMT switches off which adhesion protein?','E-cadherin (CDH1)',"Second: epithelial to mesenchymal transition switches off which adhesion protein? The answer: E-cadherin. Its loss gives diffuse gastric cancer and lobular breast carcinoma growing in single files."],
 ['Which enzymes digest type IV collagen?','MMP-2 and MMP-9',"Third: which proteases digest the type IV collagen of basement membrane? The answer: matrix metalloproteinases MMP-2 and MMP-9, helped by cathepsins and the urokinase plasmin system."]]));

SC.push({title:'Surviving the circulation',steps:[
 "Intravasation puts tumor cells into lymph or blood, but the journey is brutal. Most circulating tumor cells die quickly from shear stress, loss of attachment called anoikis, and immune attack, especially by natural killer cells.",
 "Survivors have tricks. They resist anoikis, travel in clusters that shield inner cells, and coat themselves with platelets, which hide them from immunity and help them stick to vessel walls.",
 "Metastasis is therefore inefficient: millions of cells may be shed, yet few colonies form. The bottleneck is not leaving the primary tumor; it is surviving and growing elsewhere."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Most circulating cells die','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','The hazards',['shear stress','anoikis: death','without attachment','natural killer cells'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Survival tricks',['anoikis resistance','travel in clusters','platelet cloak','immune hiding'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Inefficient process',['millions shed','few colonies form','bottleneck is','growing elsewhere'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'leaving is easy; colonizing is hard')}</g>
</svg>`});

SC.push({title:'Extravasation and colonization',steps:[
 "At a distant site the cell must stop, stick and exit: extravasation. Tumor cells arrest in small capillaries, bind endothelium with selectins and integrins, then squeeze between endothelial cells into the tissue.",
 "Arrival is not success. The cell must survive in foreign soil, recruit a blood supply, evade local immunity and start dividing. Many arrive; few colonize. This is why metastases appear in favored organs, not everywhere blood flows.",
 "Some cells instead sit quietly as micrometastases or single dormant cells for years. Colonization, the final step, is the rate-limiting one, and the one therapy most wants to block."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Stop, stick, exit, then grow','t-h2','data-s="0"')}
<g data-s="0">${PILL(150,180,'arrest in capillary','#fde8eb','#b3243a',14)}${ARR(255,180,300,180,'#d1344b')}${PILL(410,180,'stick: selectins, integrins','#fff4d6','#7a5400',14)}${ARR(535,180,575,180,'#d1344b')}${PILL(675,180,'extravasate','#e3ecf9','#1f4a8a',14)}</g>
<g data-s="1" class="up">${CARD(120,230,560,84,'#f6f8fb','#13284d','Colonization is the hard part',['survive foreign soil · recruit vessels · evade immunity · divide'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,356,520,'many arrive, few colonize')}</g>
</svg>`});

SC.push({title:'Routes of spread',steps:[
 "Carcinomas usually spread first through lymphatics to regional lymph nodes. That is why node status matters so much, and why the sentinel node, the first draining node, is sampled in breast cancer and melanoma.",
 "Sarcomas, and many advanced carcinomas, spread through blood: hematogenous spread. Veins are invaded more easily than arteries because their walls are thinner and pressure is lower.",
 "A third route is seeding of body cavities: tumor cells shed into the peritoneum coat its surfaces, as in ovarian cancer, or spread to both ovaries from a gastric primary, called Krukenberg tumors. Lymph, blood, cavities: name the route from the pattern."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Lymph · blood · body cavities','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Lymphatic',['carcinomas first','regional nodes','sentinel node','breast, melanoma'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Hematogenous',['sarcomas classic','veins invaded','thin walls,','low pressure'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Cavity seeding',['peritoneal spread','ovarian cancer','Krukenberg: gastric','to both ovaries'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'name the route from the pattern')}</g>
</svg>`});

SC.push({title:'Where metastases land',steps:[
 "Anatomy predicts the first filter. Tumors draining into the portal vein, from colon, stomach and pancreas, meet the liver first. Tumors draining into systemic veins meet the lung first, as with many sarcomas and kidney cancer.",
 "Once cells reach arterial blood they can seed brain and bone. Common bone metastases come from breast, prostate, lung, kidney and thyroid cancers. Prostate cancer also reaches the spine through the vertebral venous plexus, often making dense osteoblastic lesions.",
 "Brain metastases most often come from lung, breast, melanoma, kidney and colon cancers. Liver, lung, bone, brain: learn the filter and the favorite primary for each site."],
html:()=>TABLE('First filter and favorite sites',['Route','First site','Classic primaries'],[
 ['Portal vein','liver','colon, stomach, pancreas',0],
 ['Systemic veins','lung','sarcoma, kidney, many carcinomas',0],
 ['Arterial blood','brain and bone','lung, breast, melanoma',1],
 ['Vertebral plexus','spine','prostate, osteoblastic',1],
 ['Bone favorites','axial skeleton','breast, prostate, lung, kidney, thyroid',2],
 ['Brain favorites','gray-white junction','lung, breast, melanoma, kidney, colon',2]],
 'follow the drainage, predict the site')});

SC.push({title:'Seed, soil and the metastatic niche',steps:[
 "Paget proposed seed and soil: the tumor cell is the seed, but it grows only where the soil suits it. That explains organ preference better than blood flow alone; breast cancer favors bone, for example, beyond mere anatomy.",
 "Tumors prepare soil in advance. Exosomes and cytokines from the primary tumor remodel distant tissue into a premetastatic niche, recruiting bone-marrow cells and laying matrix before cancer cells arrive.",
 "In bone, tumor cells stimulate osteoclasts through RANK ligand signaling; resorbed bone releases growth factors that feed the tumor: a vicious cycle causing osteolytic destruction, while prostate metastases more often build bone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Seed and soil: the niche is prepared','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3f5ea','#1f6b3c','Seed and soil',['Paget hypothesis','organ preference','beyond blood flow','breast favors bone'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Premetastatic niche',['exosomes, cytokines','marrow cells recruited','matrix remodeled','before cells arrive'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Bone vicious cycle',['RANKL, osteoclasts','bone resorbed','growth factors freed','prostate builds bone'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'soil decides where seeds grow')}</g>
</svg>`});

SC.push({title:'Evading the immune system',steps:[
 "Immunity edits tumors in three phases: elimination, when immune cells destroy early cancer; equilibrium, when surviving cells are held in check; and escape, when a variant grows out despite immunity.",
 "Escape mechanisms include losing MHC class I so killer T cells cannot see the cell, expressing PD-L1 to switch T cells off, and secreting TGF-beta to suppress the local response while recruiting regulatory T cells and suppressive myeloid cells.",
 "Checkpoint inhibitor drugs block PD-1 or PD-L1 and release that brake, which is why they work best in tumors that were hiding rather than invisible. Immune evasion is a hallmark, and now a therapeutic target."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Elimination · equilibrium · escape','t-h2','data-s="0"')}
<g data-s="0">${PILL(160,170,'elimination','#e3f5ea','#1f6b3c',15)}${ARR(245,170,290,170,'#d1344b')}${PILL(400,170,'equilibrium','#fff4d6','#7a5400',15)}${ARR(485,170,530,170,'#d1344b')}${PILL(630,170,'escape','#fde8eb','#b3243a',15)}</g>
<g data-s="1" class="up">${CARD(90,220,620,92,'#f6f8fb','#13284d','Escape tricks',['MHC class I lost · PD-L1 on · TGF-beta · regulatory cells'],14)}</g>
<g data-s="2" class="pop tb">${BAR(140,352,520,'checkpoint blockade releases the brake')}</g>
</svg>`});

SC.push({title:'Clonal evolution, heterogeneity, dormancy',steps:[
 "A tumor is a branching family tree. Early trunk mutations are in every cell; later branch mutations mark subclones. Different regions, and different metastases, can carry different mutations: intratumor heterogeneity.",
 "Heterogeneity explains treatment failure. Therapy kills sensitive clones and selects a resistant branch, which then regrows. A single biopsy may miss the clone that matters most.",
 "Some disseminated cells enter dormancy, surviving quietly for years, as in late relapses of breast cancer, prostate cancer and melanoma. Changes in immunity, vessels or tissue signals can wake them. Progression can pause, but the seeds remain."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Branching clones, resistant branches, dormancy','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Family tree',['trunk mutations','in every cell','branch mutations','mark subclones'],14)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Therapy selects',['sensitive clones die','resistant branch','regrows','one biopsy can miss it'],14)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Dormancy',['quiet for years','breast, prostate,','melanoma relapse','signals can wake cells'],14)}</g>
<g data-s="2" class="pop tb">${BAR(150,350,500,'progression can pause; seeds remain')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Colon cancer usually metastasizes first to?','Liver, via the portal vein',"Checkpoint two. Pause and answer. First: colon cancer usually spreads first to which organ, and why? The answer: the liver, because colonic venous drainage goes through the portal vein, making liver the first capillary filter."],
 ['Carcinomas spread first by which route?','Lymphatics to regional nodes',"Second: carcinomas classically spread first by which route? The answer: lymphatics to regional lymph nodes, which is why sentinel node sampling matters. Sarcomas favor blood spread."],
 ['Why is metastasis inefficient?','Most cells die; few colonize',"Third: why is metastasis called inefficient? The answer: millions of cells may enter the circulation, but most die from shear, anoikis and immunity, and of those that arrive, few can colonize foreign tissue."]]));

SC.push({title:'Summary: tumor progression at a glance',steps:[
 "Line it up. Progression is clonal evolution: subclones are selected for growth, survival, vessel recruitment, invasion and treatment resistance, moving from in situ to invasive to metastatic disease.",
 "Invasion means detach, degrade, migrate and enter: E-cadherin lost in EMT, basement membrane cut by MMP-2 and MMP-9, stroma helping, and leaky VEGF-driven vessels providing both food and an exit door.",
 "Spread follows routes and soil: lymphatics for carcinomas, blood for sarcomas, portal drainage to liver, systemic veins to lung, then bone and brain. Most circulating cells die; colonization, immune escape, heterogeneity and dormancy decide the outcome."],
html:()=>TABLE('Tumor progression at a glance',['Piece','Key point','Remember'],[
 ['Progression','clonal evolution, selection','in situ → invasive → metastatic',0],
 ['Invasion','detach, degrade, migrate, enter','breach of basement membrane',0],
 ['EMT','E-cadherin off, vimentin on','CDH1: diffuse gastric, lobular breast',1],
 ['Proteases','MMP-2, MMP-9 cut collagen IV','stroma and macrophages help',1],
 ['Angiogenesis','hypoxia, HIF, VEGF','leaky vessels feed and release cells',1],
 ['Routes and soil','lymph, blood, cavities','portal to liver, veins to lung, bone, brain',2]],
 'detach, degrade, travel, colonize — or die trying')});

const Q=[
 {q:"Carcinoma in situ cannot metastasize because:",o:["The basement membrane is intact","The cells are not yet mutated","It has no blood supply at all"],a:0,w:"In situ cells have not breached the basement membrane, so they cannot reach lymphatics or vessels. Breach defines invasive carcinoma."},
 {q:"Epithelial to mesenchymal transition is marked by loss of:",o:["E-cadherin","Vimentin","MMP-9"],a:0,w:"EMT switches off E-cadherin and turns on mesenchymal proteins such as vimentin, making cells motile."},
 {q:"Germline CDH1 mutation predisposes to:",o:["Diffuse gastric cancer with signet ring cells","Follicular lymphoma","Clear cell kidney cancer"],a:0,w:"CDH1 encodes E-cadherin; inherited loss causes diffuse gastric cancer and lobular breast cancer risk."},
 {q:"MMP-2 and MMP-9 promote invasion by digesting:",o:["Type IV collagen of basement membrane","DNA in neighboring cells","Platelet membranes"],a:0,w:"Matrix metalloproteinases degrade basement membrane and matrix, clearing a path for migration."},
 {q:"The angiogenic switch in a growing tumor is driven mainly by:",o:["Hypoxia stabilizing HIF, which induces VEGF","Loss of E-cadherin","Platelet cloaking of tumor cells"],a:0,w:"Beyond 1 to 2 millimeters diffusion fails; hypoxia, HIF and VEGF build new, leaky vessels."},
 {q:"Carcinomas classically spread first via:",o:["Lymphatics to regional nodes","Portal vein to liver in all cases","Seeding of joint spaces"],a:0,w:"Carcinomas favor lymphatic spread; sarcomas favor hematogenous spread. Sentinel node sampling follows from this."},
 {q:"Colon cancer most often metastasizes first to the liver because:",o:["Colonic drainage enters the portal vein","Liver soil suits every tumor","Colon cells cannot survive in lung"],a:0,w:"Portal venous drainage makes the liver the first capillary filter for colon, stomach and pancreas tumors."},
 {q:"Krukenberg tumors are:",o:["Gastric cancer metastases to both ovaries","Primary ovarian cancers","Benign ovarian cysts"],a:0,w:"Diffuse gastric carcinoma can seed both ovaries, producing Krukenberg tumors, often with signet ring cells."},
 {q:"PD-L1 expression by a tumor helps it by:",o:["Switching off attacking T cells","Digesting basement membrane","Building new vessels directly"],a:0,w:"PD-L1 engages PD-1 on T cells and suppresses them; checkpoint inhibitors release this brake."},
 {q:"Late relapse years after treatment is best explained by:",o:["Dormant disseminated tumor cells reactivating","The primary tumor regrowing from nothing","New infection of the scar"],a:0,w:"Dormant micrometastases can survive quietly for years, as in breast cancer, prostate cancer and melanoma, then wake."}];
const V=[
 {t:"Single-file breast tumor",s:"A 58-year-old woman has a vague breast thickening but no firm mass. Biopsy shows discohesive tumor cells infiltrating in single files around ducts. Immunostaining shows loss of E-cadherin.",q:"What is the diagnosis and mechanism?",o:["Invasive lobular carcinoma; E-cadherin loss","Ductal carcinoma in situ; intact membrane","Fibroadenoma; benign expansion","Medullary carcinoma; dense lymphocytes","Phyllodes tumor; stromal overgrowth"],a:0,w:["Loss of E-cadherin makes lobular carcinoma cells discohesive, infiltrating in single files without a firm mass.","In situ disease is confined by basement membrane and forms ductal patterns, not infiltrating single files.","Fibroadenoma is a benign, circumscribed, rubbery mass.","Medullary carcinoma grows in syncytial sheets with lymphoid stroma and pushing borders.","Phyllodes tumor is a fibroepithelial lesion with leaf-like stromal growth."]},
 {t:"Colon cancer with liver lesions",s:"A 66-year-old man with weight loss has a sigmoid colon adenocarcinoma. Imaging shows multiple liver nodules but clear lungs. The surgical team discusses removing the primary and the liver deposits.",q:"Why is the liver involved before the lung?",o:["Portal venous drainage makes liver the first filter","Colon cancer cannot enter systemic veins","The lung destroys all tumor cells","Liver metastases are always primary tumors","Lymph from colon drains to liver"],a:0,w:["Colonic veins drain to the portal vein, so shed cells meet liver capillaries first.","Colon cancer can reach systemic circulation, but usually after passing or bypassing the liver.","Lung is a common later site; it does not destroy all arriving cells.","Multiple liver nodules with a colon primary are metastases until proven otherwise.","Colonic lymph drains to regional nodes, not directly to liver parenchyma."]},
 {t:"Dense spine lesions in prostate cancer",s:"A 72-year-old man with prostate cancer develops back pain. Imaging shows multiple dense, sclerotic lesions in the lumbar vertebrae and pelvis without a destructive soft-tissue mass.",q:"What best explains the pattern?",o:["Vertebral venous plexus spread with osteoblastic metastases","Lymphatic spread to cervical nodes","Peritoneal seeding of the spine","Osteolytic metastases from myeloma","Primary osteosarcoma of vertebrae"],a:0,w:["Prostate cancer reaches the spine via the vertebral venous plexus and classically forms osteoblastic, sclerotic metastases.","Cervical nodes are not the route to lumbar vertebrae.","Peritoneal seeding coats abdominal surfaces, not vertebral bone.","Myeloma causes punched-out osteolytic lesions, not dense sclerosis.","Osteosarcoma is a primary bone tumor of younger patients, usually around the knee."]},
 {t:"Relapse twelve years later",s:"A 64-year-old woman treated for estrogen-receptor-positive breast cancer twelve years ago, with no disease since, now presents with bone pain and lytic lesions. Biopsy confirms metastatic breast carcinoma.",q:"What concept best explains the long silent interval?",o:["Dormancy of disseminated tumor cells","A second unrelated primary in bone","Failure of the basement membrane only now","Platelet cloaking lasting twelve years","Immune elimination of the metastasis"],a:0,w:["Disseminated breast cancer cells can remain dormant for years, then reactivate when tissue or immune signals change.","Biopsy shows breast carcinoma in bone, which is metastasis, not a new bone primary.","Basement membrane breach happened before dissemination, years earlier.","Platelet cloaks protect cells in transit, not for a decade in tissue.","Elimination would remove the cells; escape after equilibrium fits relapse."]}];
ANIM.lesson({slug:"tumor-progression",audio:1,les:["p-neo"],title:"Neoplasia 3: tumor progression",crumb:"Pathology · Neoplasia",
 lede:"How a contained tumor becomes systemic disease: clonal progression, the invasion cascade, basement membrane breach, EMT and E-cadherin loss, proteases and stroma, angiogenesis, surviving the circulation, extravasation and colonization, routes and favorite sites of metastasis, seed and soil, immune evasion, heterogeneity and dormancy.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Progression</td><td>Clonal evolution under selection: in situ → invasive → metastatic; fitter subclones win</td></tr>
<tr><td>Invasion cascade</td><td>Detach → degrade basement membrane/matrix → migrate → intravasate</td></tr>
<tr><td>Basement membrane</td><td>Intact in carcinoma in situ (cannot metastasize); breach = invasive carcinoma</td></tr>
<tr><td>EMT</td><td>Snail/Twist switch off E-cadherin, vimentin on; CDH1 loss: diffuse gastric (signet ring), lobular breast (single files); partial and reversible</td></tr>
<tr><td>Proteases + stroma</td><td>MMP-2/MMP-9 digest type IV collagen; cathepsins, urokinase-plasmin; fibroblasts and macrophages help</td></tr>
<tr><td>Angiogenesis</td><td>Beyond 1–2 mm: hypoxia → HIF → VEGF; leaky vessels feed tumor and let cells escape</td></tr>
<tr><td>Circulation</td><td>Most cells die (shear, anoikis, NK cells); clusters and platelet cloaks protect; metastasis is inefficient</td></tr>
<tr><td>Colonization</td><td>Arrest, selectin/integrin adhesion, extravasation; growing in foreign soil is rate-limiting</td></tr>
<tr><td>Routes</td><td>Carcinomas lymphatic first (sentinel node); sarcomas hematogenous; cavity seeding (ovarian peritoneum, Krukenberg gastric → ovaries)</td></tr>
<tr><td>Sites</td><td>Portal → liver (colon/stomach/pancreas); systemic veins → lung; bone: breast, prostate, lung, kidney, thyroid; brain: lung, breast, melanoma, kidney, colon; prostate → spine, osteoblastic</td></tr>
<tr><td>Seed and soil</td><td>Premetastatic niche prepared by exosomes/cytokines; bone RANKL vicious cycle, osteolytic vs prostate osteoblastic</td></tr>
<tr><td>Immune evasion</td><td>Elimination → equilibrium → escape; MHC I loss, PD-L1, TGF-beta, regulatory cells; checkpoint blockade target</td></tr>
<tr><td>Heterogeneity + dormancy</td><td>Trunk vs branch mutations; therapy selects resistant clones; dormant cells relapse years later (breast, prostate, melanoma)</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Border rule:</b> intact basement membrane = in situ and cannot spread; breach = invasive carcinoma.</div>
<div class="pearl"><b>Follow the drainage:</b> portal vein → liver first; systemic veins → lung first; carcinomas nodes first, sarcomas blood first.</div>
<div class="pearl"><b>Leaving is easy, colonizing is hard:</b> most circulating cells die, so favored soil and dormancy, not shedding, decide metastasis.</div></div>`,quiz:Q,cases:V});
