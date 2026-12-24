/* Animated lesson: Breast carcinoma in situ: DCIS and LCIS (MedPath Pathology). Original content. */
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

S("What in situ means","Carcinoma in situ: malignant, but contained",
 [["The definition",["malignant epithelial cells","inside duct or lobule","basement membrane intact","no stromal invasion"]],
  ["The boundary",["myoepithelial layer kept","cells cannot reach vessels","no lymphatic access","no metastasis possible"]],
  ["Two families",["ductal: D C I S","lobular: L C I S","different cells, behavior","different management"]]],
 "Intact basement membrane means no metastasis",
 ["Carcinoma in situ means malignant epithelial cells proliferate inside a breast duct or lobule but remain confined by an intact basement membrane, so the cells look like cancer under the microscope yet have not invaded the surrounding stroma at all. That single boundary, not the cell appearance alone, determines stage, spread, and the whole treatment plan.",
  "A retained outer myoepithelial cell layer marks that boundary, and because tumor cells have no access to blood vessels or lymphatics while contained, pure carcinoma in situ cannot metastasize, which separates it fundamentally from invasive breast cancer in prognosis. Immunostains for myoepithelial markers help pathologists prove this layer survives around every involved duct or lobule.",
  "The two families are ductal carcinoma in situ, called D C I S, arising in ducts and usually treated as a direct precursor, and lobular carcinoma in situ, called L C I S, arising in lobules and behaving quite differently, as this lesson explains. Keeping those two biologies separate prevents both undertreatment of ductal disease and overtreatment of lobular disease."]);

S("How DCIS is found","D C I S: usually found by screening",
 [["Presentation",["usually no lump","no pain, no discharge","screening mammogram","finds it silently"]],
  ["Calcifications",["tiny calcium deposits","in necrotic duct debris","linear, branching pattern","casting the duct shape"]],
  ["Workup",["magnification views","stereotactic core biopsy","calcifications in specimen","then excision planning"]]],
 "Linear branching calcifications: think D C I S",
 ["Most ductal carcinoma in situ is asymptomatic, without a lump, pain, or nipple discharge, and is detected only because screening mammography reveals tiny calcifications, which is why its incidence rose sharply after population screening programs became widespread in many countries. Before screening, most such lesions surfaced only when a lump or invasive cancer eventually appeared years later.",
  "Those calcifications form when calcium salts deposit in dead cells and secretions inside involved ducts, so on the mammogram they often appear as fine linear or branching lines that cast the shape of the duct, a classic suspicious pattern. Round smooth calcifications suggest benign change, while this irregular ductal pattern demands tissue sampling without delay.",
  "Magnification mammographic views characterize the calcifications, then a stereotactic core needle biopsy samples them under imaging guidance, and the specimen radiograph must confirm calcifications were retrieved before the pathology result can be trusted to explain the imaging finding. Discordance between imaging and pathology should prompt repeat sampling rather than reassurance, because the target may be missed."]);

S("DCIS patterns","Architectural patterns of D C I S",
 [["Comedo",["duct filled solid","central necrosis","calcified debris core","often high grade"]],
  ["Cribriform, micropapillary",["punched out round spaces","cribriform sievelike pattern","micropapillary tufts","no fibrovascular cores"]],
  ["Solid and papillary",["solid sheets fill duct","papillary fronds","with fibrovascular cores","patterns often mixed"]]],
 "Comedo necrosis calcifies; patterns often coexist",
 ["Comedo ductal carcinoma in situ fills the duct with malignant cells whose center outgrows its blood supply and dies, producing central necrosis that frequently calcifies, and squeezing the cut duct expresses cheesy debris that gave this pattern its historical name. Comedo necrosis also explains the branching calcifications that first brought many of these lesions to attention.",
  "Cribriform disease forms a sievelike sheet pierced by round punched out spaces, while micropapillary disease grows as small tufts and clubs projecting into the duct lumen without true fibrovascular cores, often extending widely along the ductal system. Micropapillary extent can be underestimated on imaging, which matters when planning margins for breast conserving surgery.",
  "Solid pattern simply fills the duct with a uniform sheet of cells, papillary pattern grows fronds around fibrovascular cores, and real cases commonly mix several patterns, so grade and necrosis usually matter more for behavior than pattern alone. Recording every pattern present helps correlate pathology with imaging extent and with any associated invasive component."]);

S("Grade and biomarkers","Grade, necrosis, E R, and H E R 2",
 [["Nuclear grade",["low: small uniform nuclei","intermediate grade","high: large pleomorphic","prominent nucleoli"]],
  ["Necrosis",["comedo necrosis present","signals faster growth","more calcifications","higher recurrence risk"]],
  ["Biomarkers",["E R often positive","P R often positive","H E R 2 in high grade","guides endocrine therapy"]]],
 "High grade plus necrosis means higher risk",
 ["Pathologists grade ductal carcinoma in situ by nuclear features, from low grade small uniform nuclei resembling normal cells, through intermediate grade, to high grade large pleomorphic nuclei with prominent nucleoli and frequent mitotic figures, reflecting increasing biological aggressiveness. Grade also tracks with receptor pattern, since low grade lesions are usually strongly estrogen receptor positive.",
  "Comedo type necrosis, dead cells in the duct center, signals rapid proliferation outstripping diffusion and predicts higher local recurrence after breast conserving treatment, especially when combined with high nuclear grade, larger extent, and close surgical margins. Necrosis therefore adds prognostic information beyond grade and helps estimate benefit from radiation after breast conservation.",
  "Most ductal carcinoma in situ expresses estrogen receptor, called E R, particularly low and intermediate grade disease, while H E R two overexpression clusters in high grade comedo lesions, and receptor status mainly guides whether endocrine therapy can reduce future events. H E R two positivity here does not by itself justify targeted therapy outside a clinical trial."]);

S("Paget disease","Paget disease of the nipple",
 [["Presentation",["eczematous nipple rash","scaling, crusting, itching","usually one side only","does not heal with cream"]],
  ["Underlying cancer",["D C I S beneath","or invasive carcinoma","in most patients","image and biopsy breast"]],
  ["Histology",["large pale malignant cells","glandular cells in epidermis","spread along lactiferous","ducts into nipple skin"]]],
 "One sided nipple eczema: biopsy for Paget disease",
 ["Paget disease of the nipple presents as a persistent eczematous, scaling, crusted, sometimes weeping rash of one nipple and areola that itches or burns and fails to heal with topical steroids, so it is often mistaken initially for benign dermatitis. Any unilateral nipple change persisting beyond a few weeks in an adult deserves prompt diagnostic evaluation.",
  "In most patients an underlying ductal carcinoma in situ or invasive carcinoma sits in the breast beneath, having spread along the lactiferous ducts into the nipple, so mammography, sometimes magnetic resonance imaging, and breast biopsy must search for that hidden cancer. When no underlying lesion is found, treatment still removes the nipple areola complex with the involved tissue.",
  "Under the microscope, large pale malignant glandular cells with abundant cytoplasm sit scattered within the epidermis of the nipple, singly and in small clusters, standing out sharply from surrounding keratinocytes, and they stain for glandular markers confirming their origin. These Paget cells typically express H E R two and glandular keratins, supporting their ductal carcinoma origin."]);

SC.push(CHECK(1,[
 ["Why can in situ not spread?","Basement membrane intact","Checkpoint one. Pause and answer. First: why can pure carcinoma in situ never metastasize to lymph nodes or distant organs? The answer is the intact basement membrane and retained myoepithelial layer deny tumor cells access to vessels and lymphatics. That is why systemic chemotherapy and routine nodal surgery have no place in pure in situ disease."],
 ["Mammogram pattern of D C I S?","Linear branching calcifications","Second: a screening mammogram shows fine linear branching calcifications in one breast segment. The answer is ductal carcinoma in situ calcifying in necrotic duct debris, casting the branching shape of the involved ductal system. Biopsy must retrieve those calcifications, otherwise the sample cannot be trusted to represent the imaging abnormality."],
 ["Eczematous one sided nipple?","Paget disease, seek cancer","Third: a woman has a crusted eczematous rash of one nipple that does not heal with steroid cream. The answer is Paget disease of the nipple, and you must biopsy the skin and search for underlying ductal carcinoma in situ. Imaging the whole breast and examining the opposite side complete the search for synchronous underlying carcinoma."]]));

S("Natural history","Natural history: a true precursor",
 [["Progression risk",["untreated D C I S","can become invasive","same breast, same area","over years to decades"]],
  ["What raises risk",["high grade, necrosis","larger extent of disease","palpable or symptomatic","younger patient age"]],
  ["The dilemma",["some never progress","overtreatment concern","active monitoring trials","for low risk disease"]]],
 "D C I S threatens the same breast, same quadrant",
 ["Untreated ductal carcinoma in situ can progress to invasive carcinoma, usually in the same breast and often the same quadrant, because it is a direct nonobligate precursor: some lesions advance over years, while others remain indolent for a lifetime. Recurrences after treatment are often in situ again, but roughly half of local relapses are invasive.",
  "Progression and recurrence risk rise with high nuclear grade, comedo necrosis, larger extent of disease, palpable presentation, and younger age, whereas small low grade screen detected lesions carry a substantially lower, though never zero, risk of invasion. These same features guide decisions about radiation omission, margin width, and intensity of follow up imaging.",
  "Because screening finds many lesions that might never harm the patient, overtreatment is a genuine concern, and clinical trials are testing active monitoring with imaging and endocrine therapy instead of immediate surgery for carefully selected low risk ductal carcinoma in situ. Such trials require rigorous imaging follow up and rescue surgery promptly if progression or invasion is suspected."]);

S("Local treatment","Local treatment of D C I S",
 [["Lumpectomy",["breast conserving surgery","clear margins required","about two millimeters","re excise if involved"]],
  ["Radiation",["after lumpectomy usually","halves local recurrence","reduces invasive relapse","no survival gain shown"]],
  ["Mastectomy",["extensive or multicentric","cannot clear margins","patient preference","some genetic carriers"]]],
 "Lumpectomy plus radiation; margins must be clear",
 ["Standard local treatment is lumpectomy, breast conserving surgery removing the involved segment with a rim of normal tissue, and margins around two millimeters clear of disease are considered adequate when radiation follows, with re excision if tumor touches ink. Specimen radiography confirms the calcifications were removed, linking the surgical specimen back to the original mammographic target.",
  "Radiation therapy after lumpectomy roughly halves local recurrence, including invasive recurrence, which matters because invasive relapse can threaten life, although trials show no overall survival difference because salvage treatment after recurrence is usually effective. Omitting radiation may suit selected older patients with small low grade lesions and clear margins after counseling.",
  "Mastectomy is reserved for extensive or multicentric disease that cannot be cleared with acceptable cosmesis, persistently positive margins, contraindications to radiation, or informed patient preference, and it lowers local recurrence to very low levels without improving survival. Reconstruction options and genetic risk should be discussed before mastectomy, since the decision is irreversible and personal."]);

S("Systemic and nodes","Endocrine therapy, no chemotherapy",
 [["Endocrine therapy",["tamoxifen or aromatase","inhibitor if E R positive","lowers new events","both breasts protected"]],
  ["No chemotherapy",["pure in situ disease","cannot have metastasized","chemotherapy not indicated","H E R 2 therapy not either"]],
  ["Sentinel node",["usually not needed","pure D C I S, lumpectomy","consider at mastectomy","or suspected microinvasion"]]],
 "Treat the breast and risk, not distant disease",
 ["For estrogen receptor positive ductal carcinoma in situ, endocrine therapy with tamoxifen, or an aromatase inhibitor in postmenopausal women, reduces subsequent events in both the treated and opposite breast, at the cost of drug side effects patients must weigh. Choice of agent depends on menopausal status, clot and bone risks, and tolerance of hot flashes.",
  "Chemotherapy has no role in pure ductal carcinoma in situ because contained disease cannot have metastasized, and likewise H E R two targeted therapy is not standard treatment outside trials, however strongly the in situ cells stain for that protein. The same logic excludes axillary dissection, because there is no invasive tumor capable of reaching those nodes.",
  "Sentinel lymph node biopsy is usually omitted with lumpectomy for pure ductal carcinoma in situ, but it is considered when mastectomy is performed, since nodes cannot be sampled later, or when microinvasion or extensive high grade disease is suspected. Finding invasion in the mastectomy specimen then allows nodal staging without returning for a second major operation."]);

S("Classic LCIS","Classic L C I S: a risk marker",
 [["Histology",["discohesive small cells","fill and expand lobules","signet ring forms seen","loss of E cadherin"]],
  ["How found",["incidental on biopsy","done for other reason","no calcifications usually","no lump or imaging sign"]],
  ["Meaning",["bilateral risk marker","not obligate precursor","future cancer either breast","ductal or lobular type"]]],
 "Classic L C I S warns both breasts, not one spot",
 ["Classic lobular carcinoma in situ fills and expands breast lobules with small discohesive cells that have lost the adhesion protein E cadherin, so they fall apart from one another, and some contain intracellular mucin vacuoles forming signet ring shapes. E cadherin immunostaining is negative in lobular cells, helping separate them from ductal carcinoma in situ.",
  "It usually produces no lump and no calcifications, so it is found incidentally in a biopsy performed for another imaging abnormality, and the imaging target that prompted biopsy must still be explained by the pathology before accepting the finding. Excision may still be needed when imaging and pathology disagree or another high risk lesion coexists.",
  "Classic lobular carcinoma in situ is chiefly a bilateral risk marker rather than an obligate precursor at that spot, raising long term risk of invasive cancer in either breast, which may be ductal or lobular, so management emphasizes surveillance and chemoprevention. Chemoprevention with endocrine agents can substantially lower that future risk in appropriately selected high risk women."]);

S("Pleomorphic LCIS","Pleomorphic and florid L C I S",
 [["Pleomorphic type",["large pleomorphic nuclei","high grade appearance","necrosis and calcifications","visible on mammogram"]],
  ["Florid type",["marked lobular expansion","confluent sheets of cells","necrosis may occur","mass like extent"]],
  ["Management",["treat more like D C I S","excise with clear margins","radiation considered","endocrine therapy offered"]]],
 "Pleomorphic L C I S behaves like D C I S: excise it",
 ["Pleomorphic lobular carcinoma in situ keeps the discohesive lobular growth and E cadherin loss but its cells have large pleomorphic high grade nuclei, often with central necrosis and calcifications, so unlike classic disease it can appear on mammography and mimic ductal carcinoma. Margins and radiation decisions therefore follow ductal carcinoma in situ principles rather than classic lobular rules.",
  "Florid lobular carcinoma in situ shows marked expansion of lobules by confluent sheets of classic type cells, sometimes with necrosis, producing a mass like extent of disease that pathologists and surgeons treat with considerably more respect than ordinary classic lobular carcinoma in situ. Recognizing florid disease prevents false reassurance from the word lobular when extent is actually very large.",
  "Because pleomorphic and florid variants behave more like ductal carcinoma in situ, they are generally excised with clear margins, radiation is considered after breast conservation, and endocrine therapy is offered, whereas classic lobular carcinoma in situ needs no margin clearance. Multidisciplinary discussion aligns surgery, radiation, and endocrine choices with extent, grade, and patient preference overall."]);

SC.push(CHECK(2,[
 ["Lumpectomy for D C I S, add what?","Radiation, clear margins","Checkpoint two. Pause and answer. First: a woman chooses lumpectomy for ductal carcinoma in situ. The answer is clear margins around two millimeters plus radiation, which halves local recurrence, with endocrine therapy added if estrogen receptor positive. Endocrine therapy and surveillance imaging continue afterward, because new events can arise in either breast over time."],
 ["Chemotherapy for pure D C I S?","Never; it cannot spread","Second: should pure ductal carcinoma in situ receive chemotherapy or sentinel node biopsy with lumpectomy? The answer is no to both routinely, because contained disease cannot metastasize, reserving node sampling for mastectomy or suspected microinvasion. Exceptions remain mastectomy, where later nodal sampling is impossible, and suspected microinvasion on the core biopsy."],
 ["Classic L C I S meaning?","Bilateral risk marker","Third: classic lobular carcinoma in situ is found incidentally on biopsy. The answer is a bilateral risk marker, not an obligate precursor, managed with surveillance and chemoprevention rather than margin driven excision. Risk reducing medication and magnetic resonance screening are considered when overall lifetime risk is sufficiently high."]]));

S("Borderline lesions","A D H, A L H, and quantitative lines",
 [["A D H versus D C I S",["atypical ductal hyperplasia","looks like low grade","D C I S but limited extent","size and ducts involved"]],
  ["A L H versus L C I S",["atypical lobular hyperplasia","same discohesive cells","fewer lobules filled","less expansion than L C I S"]],
  ["Why it matters",["A D H often excised","upgrade to cancer found","A L H risk marker","surveillance, chemoprevention"]]],
 "Atypia versus in situ is often about extent",
 ["Atypical ductal hyperplasia, called A D H, contains cells identical to low grade ductal carcinoma in situ but involves only a limited extent, traditionally under two millimeters or fewer than two duct spaces, so the distinction from low grade in situ disease is quantitative. Both lesions also raise future breast cancer risk, so long term surveillance continues after the biopsy.",
  "Atypical lobular hyperplasia, called A L H, contains the same discohesive E cadherin negative cells as lobular carcinoma in situ but fills and expands fewer than half the lobules in a unit, again making the boundary one of degree rather than cell type. That quantitative overlap is why expert breast pathology review is valuable in difficult borderline core biopsies.",
  "Atypical ductal hyperplasia on core biopsy is usually surgically excised because nearby ductal carcinoma in situ or invasive cancer is found in a meaningful minority, while atypical lobular hyperplasia mainly marks increased bilateral risk managed with surveillance and chemoprevention discussion. Management then follows overall risk, family history, and patient preference rather than margin status alone."]);

S("Microinvasion","Microinvasion: the first step out",
 [["Definition",["tumor cells breach","basement membrane focally","largest focus one","millimeter or less"]],
  ["Setting",["high grade D C I S","extensive comedo disease","careful sampling needed","myoepithelial stains help"]],
  ["Consequences",["staged as microinvasive","sentinel node considered","prognosis still excellent","systemic therapy rare"]]],
 "One millimeter or less beyond the membrane",
 ["Microinvasion means malignant cells have breached the basement membrane into stroma, but the largest invasive focus measures one millimeter or less, placing the tumor at the very threshold between in situ disease and frankly invasive breast carcinoma. Multiple microinvasive foci are reported, but staging still rests on the single largest invasive focus measured.",
  "It most often accompanies extensive high grade comedo ductal carcinoma in situ, and pathologists use myoepithelial immunostains to confirm that suspicious nests truly lack the surrounding layer, distinguishing genuine microinvasion from tangentially cut ducts still contained within. Deeper levels through the tissue block often reveal the full extent before final staging is assigned.",
  "Microinvasive carcinoma is staged separately, sentinel node biopsy is usually considered because metastasis becomes theoretically possible, yet prognosis remains excellent and systemic chemotherapy is rarely indicated unless other adverse features or nodal disease are discovered. Endocrine therapy decisions follow receptor status and the extent of associated in situ disease remaining."]);

SC.push({title:"Comparison: DCIS vs LCIS",steps:[
 "Ductal carcinoma in situ is a direct precursor that calcifies, appears on screening mammography, and threatens the same breast, so treatment removes it with clear margins, usually adds radiation after lumpectomy, and offers endocrine therapy when estrogen receptor positive. That contrast is the organizing principle behind every management decision in this entire lesson topic.",
 "Classic lobular carcinoma in situ is an incidental discohesive E cadherin negative proliferation that rarely calcifies and instead marks bilateral risk, so management centers on surveillance and chemoprevention rather than excision to clear margins or radiation to the site. Applying ductal rules to classic lobular disease would cause unnecessary surgery, radiation, and patient anxiety.",
 "The exceptions prove the rule: pleomorphic and florid lobular carcinoma in situ calcify, expand, and behave like ductal disease, so they are excised with margins, while microinvasion in either setting crosses into invasive staging and nodal assessment. Careful pathology wording therefore changes operations, radiation fields, nodal surgery, and years of follow up."],
 html:()=>TABLE("D C I S versus classic L C I S",["Feature","D C I S","Classic L C I S"],
  [["Found by","screening calcifications","incidental on biopsy",0],
   ["Calcifications","linear branching, common","usually absent",0],
   ["E cadherin","retained, cohesive cells","lost, discohesive cells",1],
   ["Biologic role","direct precursor, same side","bilateral risk marker",1],
   ["Surgery","excise, clear margins","no margins needed",2],
   ["Adjuvant","radiation, endocrine Rx","surveillance, prevention",2]],
  "Precursor on one side versus risk in both")});

SC.push({title:"Summary: carcinoma in situ",steps:[
 "Carcinoma in situ is malignant epithelium contained by an intact basement membrane and myoepithelial layer, so it cannot metastasize, and everything in management follows from whether the lesion is a ductal precursor or a lobular risk marker. Stage zero disease still deserves respect, because local progression can convert a curable lesion into invasive cancer.",
 "Ductal carcinoma in situ calcifies in linear branching patterns, is graded by nuclei and necrosis, may present through Paget disease of the nipple, and is treated with margin clear excision, radiation after conservation, and endocrine therapy, never chemotherapy. Clear margins, appropriate radiation, and endocrine therapy together keep that local progression risk as low as possible.",
 "Classic lobular carcinoma in situ is discohesive and E cadherin negative, found incidentally, and managed by surveillance and chemoprevention, while pleomorphic or florid variants, atypical hyperplasias, and microinvasion occupy the borderlands demanding careful quantitative pathology. When in doubt, ask whether the lesion is precursor, risk marker, or already minimally invasive disease."],
 html:()=>TABLE("Carcinoma in situ at a glance",["Piece","Mechanism","Clue"],
  [["In situ","membrane intact","no metastasis",0],
   ["D C I S","ductal precursor","branching calcifications",0],
   ["Paget disease","duct spread to nipple","one sided eczema",1],
   ["Classic L C I S","E cadherin lost","incidental, bilateral risk",1],
   ["Pleomorphic L C I S","high grade lobular","calcifies, excise it",2],
   ["Microinvasion","breach, 1 mm or less","stage and sample nodes",2]],
  "Contained cells; ductal excise, lobular watch both")});

const Q=[
 {q:"Pure carcinoma in situ cannot metastasize because:",o:["Basement membrane and myoepithelial layer remain intact","The cells are benign","It arises only in lobules","It lacks estrogen receptors","It is always low grade"],a:0,w:"Contained cells have no access to vessels or lymphatics, so pure in situ disease cannot spread."},
 {q:"The classic mammographic finding of DCIS is:",o:["Fine linear branching calcifications","A spiculated mass only","Skin thickening","A simple cyst","Fat necrosis"],a:0,w:"Calcium deposits in necrotic duct debris cast the branching duct shape."},
 {q:"Comedo DCIS is defined by:",o:["Central necrosis within a filled duct","Papillary fronds with cores","Signet ring cells","Loss of E-cadherin","Invasion of nipple epidermis"],a:0,w:"Comedo pattern shows a solid duct with central necrotic, often calcified, debris."},
 {q:"Paget disease of the nipple most often indicates:",o:["Underlying DCIS or invasive carcinoma","Benign eczema only","Fibroadenoma","Mastitis","Phyllodes tumor"],a:0,w:"Malignant glandular cells spread along lactiferous ducts; underlying cancer is present in most cases."},
 {q:"After lumpectomy for DCIS, radiation:",o:["Roughly halves local recurrence","Improves overall survival greatly","Replaces the need for margins","Is never indicated","Treats distant metastases"],a:0,w:"Radiation reduces local and invasive recurrence without a demonstrated survival gain."},
 {q:"Which treatment is NOT indicated for pure DCIS?",o:["Chemotherapy","Lumpectomy with clear margins","Radiation after lumpectomy","Endocrine therapy if ER positive","Mastectomy for extensive disease"],a:0,w:"Contained disease cannot have metastasized, so chemotherapy has no role."},
 {q:"Sentinel node biopsy in DCIS is mainly considered when:",o:["Mastectomy is performed or microinvasion is suspected","Lumpectomy is performed for small low grade DCIS","ER is positive","Calcifications are present","The patient is postmenopausal"],a:0,w:"Nodes cannot be sampled after mastectomy, and microinvasion makes spread theoretically possible."},
 {q:"Classic LCIS is best described as:",o:["A bilateral risk marker, not an obligate precursor","A direct precursor at that exact site only","A calcifying ductal lesion","An invasive lobular cancer","A benign cystic change"],a:0,w:"Classic LCIS raises risk in both breasts; future cancers may be ductal or lobular."},
 {q:"The hallmark molecular loss in LCIS is:",o:["E-cadherin","HER2","Estrogen receptor in all cases","BRCA1 in the tumor cells","P53 in all cases"],a:0,w:"E-cadherin loss makes lobular cells discohesive, sometimes signet-ring shaped."},
 {q:"Microinvasion is defined as invasive focus measuring:",o:["1 mm or less","5 mm or less","1 cm or less","Any size within a duct","Only nodal disease"],a:0,w:"The largest focus beyond the basement membrane must be one millimeter or less."}];

const V=[
 {t:"Screening calcifications",s:"A 54-year-old woman has fine linear branching calcifications on screening mammography. Core biopsy shows high grade DCIS with comedo necrosis, ER positive.",q:"Best management?",o:["Lumpectomy with clear margins, radiation, endocrine therapy","Chemotherapy then surgery","Reassurance without excision","Antibiotics and repeat imaging","Sentinel node biopsy alone"],a:0,w:["Correct: breast conservation with margins, radiation to halve recurrence, endocrine therapy for ER positive disease.","Chemotherapy is never indicated for pure in situ disease.","High grade DCIS is a precursor needing excision, not observation alone.","No infection is described; calcifications are malignant debris.","Node sampling alone does not treat the breast lesion."]},
 {t:"Nipple rash",s:"A 62-year-old woman has an itchy, crusted, eczematous rash of the left nipple for eight months, unresponsive to steroid cream. No lump is felt.",q:"Most important next step?",o:["Biopsy nipple skin and image breast for underlying cancer","Stronger topical steroids indefinitely","Reassure it is dermatitis","Start chemotherapy","Excise axillary nodes"],a:0,w:["Correct: suspect Paget disease; confirm malignant epidermal cells and search for DCIS or invasive cancer.","Persistent one-sided nipple eczema unresponsive to steroids demands biopsy.","Dermatitis is usually bilateral and responds to treatment.","Chemotherapy without diagnosis or staging is inappropriate.","Nodes are not the first target; find the breast primary."]},
 {t:"Incidental LCIS",s:"Core biopsy for a benign calcification target shows classic LCIS with discohesive E-cadherin negative cells. Imaging and pathology are concordant.",q:"Appropriate management?",o:["Surveillance and chemoprevention discussion","Mastectomy with clear margins","Radiation to the biopsy site","Chemotherapy","Axillary node dissection"],a:0,w:["Correct: classic LCIS is a bilateral risk marker managed with surveillance and risk reduction.","Classic LCIS needs no margin clearance or mastectomy.","Radiation is not used for classic LCIS risk marking.","No invasive or metastatic disease exists to treat.","Nodes are not involved by in situ lobular disease."]},
 {t:"Borderline duct lesion",s:"Core biopsy shows atypical ductal hyperplasia resembling low grade DCIS but involving one duct space measuring 1.5 mm.",q:"Why is excision usually recommended?",o:["Nearby DCIS or invasive cancer may be found on excision","ADH always metastasizes","Margins must be two centimeters","Chemotherapy decisions depend on it","It is pleomorphic LCIS"],a:0,w:["Correct: ADH is a quantitative borderline lesion; excision upgrades a meaningful minority to DCIS or invasion.","ADH is not invasive and cannot metastasize.","No such margin rule applies to ADH.","Chemotherapy is not used for atypia or pure in situ disease.","The lesion is ductal, cohesive, and low grade, not pleomorphic lobular."]}];

ANIM.lesson({slug:"breast-carcinoma-in-situ",audio:1,les:["p-breast"],title:"Breast carcinoma in situ: DCIS and LCIS",crumb:"Pathology · Breast",lede:"Malignant breast epithelium contained by an intact basement membrane cannot metastasize, but ductal and lobular in situ disease behave very differently. DCIS calcifies, threatens the same breast, and is excised; classic LCIS is an incidental bilateral risk marker, with pleomorphic variants, Paget disease, atypical hyperplasias, and microinvasion at the borders.",recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>In situ</td><td>Basement membrane intact, myoepithelium retained, no metastasis</td></tr>
<tr><td>DCIS detection</td><td>Screening linear branching calcifications in necrotic ducts</td></tr>
<tr><td>DCIS patterns</td><td>Comedo necrosis, cribriform, micropapillary, solid, papillary</td></tr>
<tr><td>Grade and receptors</td><td>High grade and necrosis raise risk; ER guides endocrine therapy</td></tr>
<tr><td>Paget disease</td><td>One-sided eczematous nipple; malignant glandular cells in epidermis</td></tr>
<tr><td>DCIS treatment</td><td>Lumpectomy, clear margins, radiation; mastectomy if extensive</td></tr>
<tr><td>Systemic therapy</td><td>Endocrine therapy if ER positive; no chemotherapy, nodes usually omitted</td></tr>
<tr><td>Classic LCIS</td><td>Discohesive E-cadherin negative, incidental, bilateral risk marker</td></tr>
<tr><td>Pleomorphic/florid LCIS</td><td>Calcify and expand; excise with margins like DCIS</td></tr>
<tr><td>Borders</td><td>ADH vs low-grade DCIS and ALH vs LCIS are quantitative; microinvasion 1 mm or less</td></tr>
</tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Contained means no spread.</b> Intact basement membrane is why pure in situ disease never needs chemotherapy.</div>
<div class="pearl"><b>Ductal excise, lobular watch.</b> DCIS is a same-side precursor; classic LCIS marks risk in both breasts.</div>
<div class="pearl"><b>One-sided nipple eczema.</b> Biopsy for Paget disease and hunt the underlying DCIS or invasive cancer.</div></div>`,quiz:Q,cases:V});
