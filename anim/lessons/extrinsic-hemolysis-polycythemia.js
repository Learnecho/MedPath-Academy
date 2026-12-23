/* Animated lesson: Extrinsic hemolysis and polycythemia (MedPath Pathology, blood). Original content. */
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
const RBC=(x,y,r=26,bg='#b3243a')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="${bg}"/><circle r="${r*.45}" fill="#f6c9d2"/></g>`;

SC.push({title:'Extrinsic hemolysis: a normal cell, a hostile world',steps:[
 "Extrinsic hemolysis means the red cell itself was built normally, but something outside it destroys it early: an antibody, a fibrin strand in a tiny vessel, a parasite, a toxin, or an overactive spleen. Remove the attacker and the cell would have lived its full one hundred twenty days.",
 "Contrast that with intrinsic hemolysis, where the defect travels with the cell: a membrane protein, an enzyme, or hemoglobin itself. Extrinsic causes are usually acquired, and they often strike suddenly in a previously well person.",
 "The shared laboratory signature is anemia with reticulocytosis, raised lactate dehydrogenase, raised unconjugated bilirubin, and low haptoglobin. Your job is to name the attacker. The smear and the direct antiglobulin test, the Coombs test, do most of that work."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Normal red cell, hostile environment','t-h2','data-s="0"')}
<g data-s="0">${RBC(400,205,52)}${[['antibody',185,130],['fibrin strand',615,130],['parasite',185,285],['overactive spleen',615,285]].map(([t,x,y])=>PILL(x,y,t,'#fde8eb','#b3243a',14)).join('')}</g>
<g data-s="1">${PILL(400,345,'intrinsic: defect inside the cell · extrinsic: attacker outside','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,382,580,'smear + Coombs test name the attacker')}</g>
</svg>`});

SC.push({title:'Warm autoimmune hemolytic anemia',steps:[
 "In warm autoimmune hemolytic anemia, immunoglobulin G antibodies coat red cells at body temperature. Splenic macrophages recognize the antibody tail, nibble away pieces of membrane, and the cell loses surface area and becomes a spherocyte, which is then trapped and destroyed in the spleen. This is extravascular hemolysis.",
 "The direct Coombs test is positive for immunoglobulin G, with or without complement C3. The smear shows spherocytes and polychromasia. Causes include systemic lupus erythematosus, chronic lymphocytic leukemia and other lymphomas, and drugs such as penicillins, cephalosporins and methyldopa. Many cases are idiopathic.",
 "Treatment removes or suppresses the antibody: stop an offending drug, give glucocorticoids first line, and use rituximab or splenectomy for refractory disease. Warm antibody, warm spleen, spherocytes: that triad is the anchor."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Warm AIHA: IgG, spleen, spherocytes','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Mechanism',['IgG coats red cells at 37°C','splenic macrophages nibble','membrane → spherocyte','extravascular hemolysis'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Clues and causes',['Coombs: IgG ± C3 positive','spherocytes on smear','SLE, CLL, lymphoma','penicillins, methyldopa'],14)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'steroids first · rituximab or splenectomy if refractory')}</g>
</svg>`});

SC.push({title:'Cold autoimmune hemolytic anemia',steps:[
 "Cold agglutinin disease is driven by immunoglobulin M antibodies that bind red cells in cooler peripheral blood, agglutinate them, and fix complement. The cells return to the warm core, the antibody falls off, but complement C3 fragments remain and mark the cell for destruction, mainly in the liver.",
 "So the Coombs test is positive for C3 only, and the smear shows red cell agglutinates. Patients notice acrocyanosis and pain in fingers, ears and nose in the cold. Triggers include Mycoplasma pneumoniae and Epstein-Barr virus infections, and lymphoproliferative disorders in older adults.",
 "A cousin, paroxysmal cold hemoglobinuria, uses a biphasic immunoglobulin G Donath-Landsteiner antibody: it binds in the cold, then triggers complement hemolysis on rewarming, classically in children after a viral illness, with dark urine. For cold disease, keep the patient warm; steroids and splenectomy help little, while rituximab and complement blockade can."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cold AIHA: IgM, complement, C3 only','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Cold agglutinin',['IgM binds in the cold','agglutinates red cells','fixes complement','liver clears C3-coated cells'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Clues and triggers',['Coombs: C3 only','agglutinates on smear','acrocyanosis in cold','Mycoplasma, EBV, lymphoma'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Paroxysmal cold',['Donath–Landsteiner IgG','binds cold, lyses warm','child after viral illness','dark urine; keep warm'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'steroids help little in cold disease')}</g>
</svg>`});

SC.push({title:'Microangiopathic hemolysis: shredded by thrombi',steps:[
 "Microangiopathic hemolytic anemia is mechanical destruction. Platelet-rich or fibrin-rich microthrombi narrow arterioles and capillaries, and red cells forced past them are sliced into fragments called schistocytes: helmet cells and triangular shards with sharp edges.",
 "Because platelets are consumed building those microthrombi, thrombocytopenia travels with the hemolysis. Hemolytic anemia plus low platelets plus schistocytes is a microangiopathy until proven otherwise, and it is an emergency pattern, not a wait-and-see pattern.",
 "Three diseases share this stage and must be separated fast: thrombotic thrombocytopenic purpura, hemolytic uremic syndrome, and disseminated intravascular coagulation. They differ in what builds the thrombus, which organs suffer, and whether the clotting factors are consumed."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Schistocytes: red cells shredded by microthrombi','t-h2','data-s="0"')}
<g data-s="0">${BOX(80,170,640,110,'#f8e6ea')}${RBC(190,225,34)}${ARR(245,225,360,225,'#d1344b')}
<path d="M430 195 L500 225 L430 255 Z" fill="#b3243a"/><path d="M540 200 L600 225 L540 250 Z" fill="#b3243a"/>
${T(520,312,'schistocyte fragments','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(400,130,'hemolysis + thrombocytopenia + schistocytes','#fde8eb','#b3243a',14)}</g>
<g data-s="2">${[['TTP',215],['HUS',400],['DIC',585]].map(([t,x])=>PILL(x,368,t,'#e3ecf9','#1f4a8a',15)).join('')}</g>
</svg>`});

SC.push({title:'TTP: uncleaved von Willebrand factor',steps:[
 "Thrombotic thrombocytopenic purpura begins with failure of ADAMTS13, the protease that normally cuts ultra-large von Willebrand factor multimers down to size. Without it, sticky multimers capture platelets and build platelet-rich microthrombi across many organs. An autoantibody against the protease is the usual cause in adults.",
 "The classic pentad is microangiopathic hemolysis, thrombocytopenia, fever, neurologic signs such as confusion or focal deficits, and renal impairment. But the full pentad is uncommon; hemolysis plus thrombocytopenia alone should trigger action. Crucially, prothrombin time and partial thromboplastin time are normal, because clotting factors are not consumed.",
 "Untreated, this disease is usually fatal, so treatment starts on suspicion: urgent plasma exchange to remove the antibody and replace the protease, plus glucocorticoids, with rituximab and caplacizumab in modern regimens. Avoid platelet transfusion unless there is life-threatening bleeding; you would be feeding the thrombi."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'TTP: ADAMTS13 failure, platelet-rich thrombi','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,128,'no ADAMTS13 → ultra-large vWF captures platelets','#fde8eb','#b3243a',14)}</g>
<g data-s="1">${[['MAHA',150,215],['low platelets',315,215],['fever',470,215],['neurologic signs',625,215],['renal injury',400,272]].map(([t,x,y])=>PILL(x,y,t,'#fff4d6','#7a5400',13)).join('')}
${T(400,322,'PT and aPTT normal: factors not consumed','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb">${BAR(110,352,580,'urgent plasma exchange · avoid platelet transfusion')}</g>
</svg>`});

SC.push({title:'HUS: toxin, endothelium, kidney',steps:[
 "Hemolytic uremic syndrome is the renal-dominant microangiopathy. The classic form follows infection with Shiga toxin producing Escherichia coli, often serotype O157:H7 from undercooked beef or contaminated produce: bloody diarrhea in a child, then hemolysis, thrombocytopenia and acute kidney injury days later.",
 "Shiga toxin injures glomerular endothelium, platelets aggregate on the damaged surface, and microthrombi concentrate in the kidney. Neurologic signs can occur but kidney failure leads. Antibiotics and antimotility drugs may worsen toxin release in this infection, so care is supportive, with dialysis when needed.",
 "Atypical hemolytic uremic syndrome is different: inherited or acquired defects in complement regulation, such as factor H deficiency, let complement attack endothelium. It is treated with complement blockade such as eculizumab. Diarrhea first points to toxin; no diarrhea, think complement."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'HUS: bloody diarrhea, then the kidney fails','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Typical HUS',['Shiga toxin E. coli O157:H7','bloody diarrhea in a child','glomerular endothelial injury','supportive care, dialysis'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','The triad',['microangiopathic hemolysis','thrombocytopenia','acute kidney injury','kidney dominates'],14)}</g>
<g data-s="2" class="pop tb">${BAR(100,350,600,'no diarrhea: atypical HUS, complement defect, eculizumab')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Warm AIHA: antibody and smear?','IgG, spherocytes, Coombs IgG ± C3',"Checkpoint one. Pause and answer. First: in warm autoimmune hemolytic anemia, which antibody coats the cell and what does the smear show? The answer: immunoglobulin G at body temperature, splenic nibbling producing spherocytes, and a Coombs test positive for immunoglobulin G with or without C3."],
 ['Cold agglutinin Coombs pattern?','C3 only, IgM has fallen off',"Second: why is the Coombs test positive for C3 only in cold agglutinin disease? The answer: the immunoglobulin M binds in the cold and fixes complement, then dissociates on rewarming, leaving complement fragments behind on the cell."],
 ['TTP versus DIC: clotting times?','TTP normal PT/aPTT; DIC prolonged',"Third: hemolysis, low platelets and schistocytes in two patients; one has normal clotting times, the other prolonged times with low fibrinogen. The answer: normal times point to thrombotic thrombocytopenic purpura, where factors are spared; prolonged times with consumption point to disseminated intravascular coagulation."]]));

SC.push({title:'DIC: consumption of everything',steps:[
 "Disseminated intravascular coagulation is systemic activation of coagulation: tissue factor floods the circulation in sepsis, major trauma, obstetric catastrophe such as placental abruption or amniotic fluid embolism, and some cancers, especially acute promyelocytic leukemia and mucinous adenocarcinomas.",
 "Fibrin microthrombi form everywhere, shearing red cells into schistocytes, while platelets and clotting factors are consumed faster than they are made. So the patient clots and bleeds at the same time: oozing from lines and wounds, purpura, and organ ischemia.",
 "The laboratory pattern separates it from its cousins: prolonged prothrombin and partial thromboplastin times, low fibrinogen, high D-dimer, thrombocytopenia and schistocytes. Treatment is to treat the trigger, and replace platelets, plasma and cryoprecipitate when bleeding."],
html:()=>TABLE('Microangiopathies compared',['Disease','Thrombus and trigger','Signature'],[
 ['TTP','platelet-rich; ADAMTS13 lost','neuro signs; PT/aPTT normal',0],
 ['HUS','platelet-rich; Shiga toxin','child, bloody diarrhea, kidney',1],
 ['Atypical HUS','complement dysregulation','no diarrhea; eculizumab',1],
 ['DIC','fibrin-rich; tissue factor flood','bleeds + clots; low fibrinogen',2],
 ['DIC labs','PT/aPTT prolonged, D-dimer up','schistocytes, low platelets',2]],
 'treat the trigger; replace what bleeding consumes')});

SC.push({title:'Infections that destroy red cells',steps:[
 "Parasites live inside the red cell and rupture it. Plasmodium falciparum malaria causes cyclical fever, hemolysis and, in severe disease, blackwater fever with dark urine from massive intravascular hemolysis. Babesia, tick-borne in the northeastern United States, forms tetrads, the Maltese cross, and is far more dangerous after splenectomy.",
 "Bacterial toxins can lyse cells directly. Clostridium perfringens gas gangrene releases alpha toxin, a phospholipase that destroys red cell membranes, causing abrupt, often fatal intravascular hemolysis with bronze skin and shock.",
 "Infections also trigger the immune route you already met: Mycoplasma and Epstein-Barr virus provoke cold agglutinins, and many infections unmask autoimmune hemolysis. Fever plus hemolysis should always make you ask: is something living in, or poisoning, the red cell?"],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Infection: parasite, toxin, or triggered antibody','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Malaria / Babesia',['Plasmodium ruptures cells','blackwater fever, dark urine','Babesia: Maltese cross tetrad','worse without a spleen'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Clostridium toxin',['alpha toxin phospholipase','gas gangrene','abrupt intravascular lysis','bronze skin, shock'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Immune trigger',['Mycoplasma, EBV','cold agglutinins','infection unmasks AIHA','fever + hemolysis: ask why'],13)}</g>
<g data-s="2" class="pop tb">${BAR(130,350,540,'fever plus hemolysis: parasite, toxin, or antibody?')}</g>
</svg>`});

SC.push({title:'Hypersplenism and mechanical shear',steps:[
 "An enlarged, overactive spleen sequesters and destroys blood cells of all lines: that is hypersplenism. Portal hypertension from cirrhosis is the classic driver, but infiltrative and hematologic diseases enlarge the spleen too. The result is anemia with leukopenia and thrombocytopenia, a pancytopenia with a big spleen.",
 "The marrow tells you this is destruction, not failure: it is hypercellular and compensating, with reticulocytosis. In marrow failure the spleen is usually normal sized and the marrow is empty. Big spleen, full marrow, low counts: hypersplenism. Treat the cause; splenectomy is a last resort.",
 "Mechanical shear is the other physical attacker: a malfunctioning prosthetic heart valve, especially a paravalvular leak, shreds red cells into schistocytes with intravascular hemolysis, and severe aortic stenosis can do the same. March hemoglobinuria, from footstrike trauma in runners and soldiers, is the benign version."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hypersplenism: big spleen, full marrow, low counts','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Hypersplenism',['splenomegaly, portal hypertension','sequesters all cell lines','pancytopenia','marrow hypercellular, compensating'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#e3ecf9','#1f4a8a','Not marrow failure',['marrow failure: empty marrow','spleen usually normal','hypersplenism: full marrow','treat cause; splenectomy last'],14)}</g>
<g data-s="2" class="pop tb">${BAR(100,350,600,'prosthetic valve leak shreds cells: mechanical hemolysis')}</g>
</svg>`});

SC.push({title:'Polycythemia: too many red cells, or too little plasma?',steps:[
 "Now flip the problem: too much red cell mass. Polycythemia, also called erythrocytosis, means hemoglobin and hematocrit above the reference range. The first fork is absolute versus relative. Absolute polycythemia is a true increase in red cell mass; relative polycythemia is a normal mass concentrated in too little plasma.",
 "The second fork, within absolute polycythemia, is the erythropoietin level. If the marrow drives itself, erythropoietin is low: that is polycythemia vera. If the body is appropriately or inappropriately calling for more red cells, erythropoietin is high: secondary polycythemia.",
 "That one hormone measurement organizes the whole differential. Low erythropoietin, think primary marrow disease. High erythropoietin, hunt for hypoxia or an erythropoietin-secreting tumor. Normal mass with shrunken plasma volume, think relative."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Absolute or relative? Then check erythropoietin','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#fde8eb','#b3243a','Absolute',['true red cell mass increase','marrow-driven: EPO low','hypoxia-driven: EPO high','vera versus secondary'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fff4d6','#7a5400','Relative',['normal red cell mass','plasma volume contracted','dehydration, diuretics','hemoconcentration only'],14)}</g>
<g data-s="2" class="pop tb">${BAR(120,350,560,'erythropoietin level organizes the differential')}</g>
</svg>`});

SC.push({title:'Polycythemia vera: JAK2 drives the marrow',steps:[
 "Polycythemia vera is a myeloproliferative neoplasm driven in almost all cases by the JAK2 V617F mutation, which leaves the growth signaling switch permanently on. The marrow overproduces all three lines, panmyelosis: red cells most, but white cells and platelets too. Erythropoietin is low because the marrow no longer listens to it.",
 "Hyperviscosity and thrombosis dominate: headache, visual disturbance, facial plethora, splenomegaly, aquagenic pruritus after a hot shower from histamine release, and erythromelalgia, burning red hands and feet from platelet microthrombi. Gout from cell turnover, peptic ulcers, and unusual clots such as Budd-Chiari syndrome complete the picture.",
 "Treatment targets hematocrit and thrombosis: regular phlebotomy to keep hematocrit below forty-five percent, low-dose aspirin, and hydroxyurea or ruxolitinib for high-risk patients. Late complications are spent-phase myelofibrosis and transformation to acute myeloid leukemia."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Polycythemia vera: JAK2 on, erythropoietin low','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,128,'JAK2 V617F → panmyelosis: red cells, WBC, platelets up','#fde8eb','#b3243a',13)}</g>
<g data-s="1">${[['plethora, splenomegaly',205,215],['aquagenic pruritus',520,215],['erythromelalgia',205,272],['thrombosis, Budd–Chiari',520,272]].map(([t,x,y])=>PILL(x,y,t,'#fff4d6','#7a5400',13)).join('')}</g>
<g data-s="2" class="pop tb">${BAR(110,340,580,'phlebotomy to hematocrit under 45% · aspirin · hydroxyurea')}</g>
</svg>`});

SC.push({title:'Secondary polycythemia: the body asks for more',steps:[
 "Secondary polycythemia is erythropoietin-driven, and the commonest reason is chronic hypoxia: chronic obstructive pulmonary disease, living at high altitude, cyanotic congenital heart disease with right-to-left shunting, sleep apnea, and smoking, where carbon monoxide both occupies hemoglobin and shifts oxygen delivery.",
 "The kidney senses low oxygen and appropriately raises erythropoietin. The marrow responds, but white cells and platelets stay normal, the spleen is not enlarged, and there is no aquagenic itching. That clean red-cell-only picture separates secondary from vera.",
 "Inappropriate erythropoietin comes from tumors that secrete it: renal cell carcinoma, hepatocellular carcinoma, cerebellar hemangioblastoma and uterine leiomyomas, plus exogenous erythropoietin or testosterone use, the doping route. High erythropoietin with normal oxygen saturation should make you hunt for a tumor."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Secondary: high erythropoietin, red cells only','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,84,360,230,'#e3ecf9','#1f4a8a','Appropriate: hypoxia',['COPD, high altitude','cyanotic heart disease','sleep apnea, smoking','kidney raises EPO correctly'],14)}</g>
<g data-s="1" class="up">${CARD(410,84,360,230,'#fde8eb','#b3243a','Inappropriate: tumors',['renal cell carcinoma','hepatocellular carcinoma','cerebellar hemangioblastoma','exogenous EPO, testosterone'],14)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'normal WBC, platelets and spleen: not vera')}</g>
</svg>`});

SC.push({title:'Relative polycythemia and the diagnostic fork',steps:[
 "Relative polycythemia is an illusion of concentration: red cell mass is normal but plasma volume is contracted, from dehydration, diuretics, burns, or the stress polycythemia of middle-aged hypertensive smokers, once called Gaisbock syndrome. Correct the volume and the hematocrit normalizes.",
 "Now assemble the fork. Raised hematocrit: measure erythropoietin and test for JAK2. Low erythropoietin with JAK2 mutation, raised white cells and platelets and splenomegaly is polycythemia vera. High erythropoietin sends you to oxygen saturation, lungs, heart, sleep, smoking and tumors.",
 "And keep the stakes in view: whichever the cause, a very high hematocrit means hyperviscosity and thrombosis risk. The diagnosis decides the treatment, phlebotomy and cytoreduction for vera, oxygen and cause correction for secondary, fluids and volume for relative."],
html:()=>TABLE('Polycythemia: three roads to a high hematocrit',['Type','Erythropoietin','Distinguishing clues'],[
 ['Vera (primary)','low','JAK2+, WBC/platelets up, big spleen',0],
 ['Vera symptoms','low','itch after shower, erythromelalgia',0],
 ['Secondary','high','hypoxia: COPD, altitude, smoking',1],
 ['Secondary, tumor','high','renal, liver, cerebellar tumors',1],
 ['Relative','normal','plasma contracted; dehydration',2],
 ['Relative','normal','diuretics, stress polycythemia',2]],
 'low EPO = vera · high EPO = hunt the driver')});

SC.push(CHECK(2,[
 ['Big spleen, pancytopenia, full marrow?','Hypersplenism',"Checkpoint two. Pause and answer. First: pancytopenia with splenomegaly but a hypercellular, compensating marrow. The answer: hypersplenism, sequestration and destruction by an overactive spleen, classically from portal hypertension, not marrow failure."],
 ['Low EPO, JAK2+, itch after shower?','Polycythemia vera',"Second: raised hematocrit, low erythropoietin, a JAK2 mutation, splenomegaly and itching after a hot shower. The answer: polycythemia vera, a myeloproliferative neoplasm with panmyelosis; phlebotomy, aspirin and hydroxyurea when high risk."],
 ['High EPO, normal oxygen saturation?','Hunt an EPO-secreting tumor',"Third: absolute polycythemia with high erythropoietin but normal oxygen saturation and no lung disease. The answer: hunt for an erythropoietin-secreting tumor, renal cell carcinoma first, and ask about exogenous erythropoietin or testosterone."]]));

SC.push({title:'Summary: extrinsic hemolysis and polycythemia',steps:[
 "Line it up. Extrinsic hemolysis is a normal cell destroyed from outside. Antibodies give warm disease with immunoglobulin G, spherocytes and a Coombs test positive for immunoglobulin G, and cold disease with immunoglobulin M, complement and C3 only.",
 "Microthrombi shred cells into schistocytes with thrombocytopenia: thrombotic thrombocytopenic purpura from lost ADAMTS13 with normal clotting times, hemolytic uremic syndrome from Shiga toxin or complement with kidney failure, and disseminated intravascular coagulation consuming factors and fibrinogen. Parasites, clostridial toxin, hypersplenism and prosthetic valves complete the attackers.",
 "Polycythemia forks on erythropoietin: low with JAK2 mutation is vera, with panmyelosis, splenomegaly and aquagenic itching; high is secondary to hypoxia or an erythropoietin-secreting tumor; and relative polycythemia is only contracted plasma. Name the attacker, or name the driver."],
html:()=>TABLE('Extrinsic hemolysis and polycythemia at a glance',['Piece','Key point','Remember'],[
 ['Warm AIHA','IgG, splenic destruction','spherocytes; Coombs IgG ± C3',0],
 ['Cold AIHA','IgM + complement, liver','C3 only; acrocyanosis, keep warm',0],
 ['TTP / HUS','ADAMTS13 lost / Shiga toxin','normal PT/aPTT; kidney in HUS',1],
 ['DIC / infection','factors consumed; parasites, toxin','low fibrinogen; malaria, Babesia',1],
 ['Hypersplenism','big spleen sequesters all lines','full marrow, pancytopenia',2],
 ['Polycythemia','vera low EPO · secondary high','JAK2+; relative = low plasma',2]],
 'name the attacker, or name the driver')});

const Q=[
 {q:"Warm autoimmune hemolytic anemia is characterized by:",o:["IgG coating, splenic destruction, spherocytes","IgM coating, complement fixation, agglutinates","Schistocytes from fibrin microthrombi"],a:0,w:"Warm AIHA: IgG at 37°C, splenic macrophages nibble membrane producing spherocytes, Coombs positive for IgG ± C3. IgM/complement is cold disease; schistocytes mean microangiopathy."},
 {q:"In cold agglutinin disease the direct Coombs test is positive for:",o:["C3 only","IgG only","Neither IgG nor C3"],a:0,w:"IgM binds in the cold, fixes complement, then dissociates on rewarming, leaving C3 fragments on the cell. Hence C3-only positivity, with acrocyanosis and triggers such as Mycoplasma or EBV."},
 {q:"Paroxysmal cold hemoglobinuria is caused by:",o:["A biphasic Donath–Landsteiner IgG antibody","Loss of ADAMTS13 activity","Shiga toxin endothelial injury"],a:0,w:"The Donath–Landsteiner antibody binds red cells in the cold and triggers complement hemolysis on rewarming, classically in children after viral illness, with dark urine."},
 {q:"Hemolytic anemia with thrombocytopenia and schistocytes indicates:",o:["Microangiopathic hemolysis","Warm autoimmune hemolysis","Hypersplenism alone"],a:0,w:"Red cells are shredded by platelet- or fibrin-rich microthrombi while platelets are consumed: TTP, HUS or DIC. Spherocytes suggest warm AIHA; hypersplenism gives pancytopenia with splenomegaly."},
 {q:"Thrombotic thrombocytopenic purpura results from:",o:["ADAMTS13 deficiency with ultra-large von Willebrand multimers","Consumption of clotting factors and fibrinogen","Complement factor H deficiency"],a:0,w:"Without ADAMTS13, sticky vWF multimers capture platelets into microthrombi; PT/aPTT stay normal. Factor consumption is DIC; complement dysregulation is atypical HUS."},
 {q:"Typical hemolytic uremic syndrome follows:",o:["Shiga toxin producing E. coli with bloody diarrhea","Mycoplasma pneumonia with cold agglutinins","Prosthetic valve paravalvular leak"],a:0,w:"Shiga toxin injures glomerular endothelium in a child after bloody diarrhea, giving hemolysis, thrombocytopenia and kidney failure. Care is supportive; antibiotics may worsen toxin release."},
 {q:"DIC is distinguished from TTP by:",o:["Prolonged PT/aPTT, low fibrinogen, high D-dimer","Normal clotting times","Isolated renal failure after diarrhea"],a:0,w:"DIC consumes platelets and clotting factors, so times prolong and fibrinogen falls, with bleeding plus thrombosis. TTP spares clotting factors; renal-dominant disease after diarrhea is HUS."},
 {q:"Hypersplenism typically shows:",o:["Pancytopenia, splenomegaly, hypercellular marrow","Pancytopenia, empty marrow, normal spleen","Isolated thrombocytosis with JAK2 mutation"],a:0,w:"The enlarged spleen sequesters all cell lines while the marrow compensates and stays hypercellular. An empty marrow with normal spleen is marrow failure."},
 {q:"Polycythemia vera is driven by:",o:["JAK2 V617F with low erythropoietin and panmyelosis","Chronic hypoxia with high erythropoietin","Contracted plasma volume with normal red cell mass"],a:0,w:"JAK2 mutation makes the marrow autonomous: red cells, white cells and platelets rise, EPO is low, with splenomegaly, aquagenic pruritus and erythromelalgia. Hypoxia is secondary; contracted plasma is relative."},
 {q:"High erythropoietin, normal oxygen saturation and raised hematocrit should prompt a search for:",o:["An erythropoietin-secreting tumor such as renal cell carcinoma","ADAMTS13 autoantibodies","A prosthetic valve leak"],a:0,w:"Inappropriate EPO secretion comes from renal cell carcinoma, hepatocellular carcinoma and cerebellar hemangioblastoma, or exogenous EPO/testosterone. ADAMTS13 antibodies cause TTP; valve leaks cause mechanical hemolysis."}];
const V=[
 {t:"Jaundice with spherocytes in lupus",s:"A 34-year-old woman with systemic lupus erythematosus develops fatigue, jaundice and splenomegaly. Hemoglobin is 8.1 g/dL with reticulocytosis, raised LDH and unconjugated bilirubin. The smear shows spherocytes and polychromasia; direct Coombs test is positive for IgG and C3.",q:"Most likely diagnosis and first-line treatment?",o:["Warm autoimmune hemolytic anemia; glucocorticoids","Cold agglutinin disease; keep warm only","TTP; urgent plasma exchange","Hereditary spherocytosis; splenectomy now","DIC; replace fibrinogen"],a:0,w:["IgG-mediated extravascular hemolysis with spherocytes in SLE is warm AIHA; steroids are first line, with rituximab or splenectomy for refractory disease.","Cold disease is IgM/complement with C3-only Coombs, agglutinates and acrocyanosis.","TTP gives schistocytes and thrombocytopenia with normal clotting times, not spherocytes with IgG Coombs positivity.","Hereditary spherocytosis is intrinsic, Coombs negative, usually with family history and earlier presentation.","DIC consumes factors with prolonged clotting times, bleeding and schistocytes."]},
 {t:"Confusion, purpura and schistocytes",s:"A 41-year-old woman presents with confusion, fever, petechiae and dark urine. Platelets are 18,000/µL, hemoglobin 7.4 g/dL with many schistocytes, creatinine mildly raised. PT and aPTT are normal and fibrinogen is normal.",q:"Most likely diagnosis and urgent treatment?",o:["TTP; urgent plasma exchange and glucocorticoids","DIC; heparin and cryoprecipitate","Typical HUS; antibiotics for E. coli","Warm AIHA; splenectomy","Immune thrombocytopenia; platelet transfusion"],a:0,w:["Microangiopathic hemolysis, severe thrombocytopenia, neurologic signs and normal clotting times is TTP from ADAMTS13 deficiency; plasma exchange must start on suspicion.","DIC would prolong PT/aPTT and lower fibrinogen, usually with a septic or obstetric trigger and bleeding.","Typical HUS follows bloody diarrhea in a child and is renal-dominant; neurologic-led disease with normal coagulation favors TTP.","Warm AIHA shows spherocytes and IgG Coombs positivity, not schistocytes with platelets of 18,000.","ITP causes isolated thrombocytopenia without hemolysis, schistocytes or confusion; platelet transfusion in TTP can feed microthrombi."]},
 {t:"Bloody diarrhea, then oliguria",s:"A 5-year-old boy ate an undercooked hamburger, developed bloody diarrhea, and four days later is pale, edematous and oliguric. Labs show anemia with schistocytes, platelets 62,000/µL and creatinine 3.1 mg/dL. Clotting times are normal.",q:"Most likely diagnosis?",o:["Typical hemolytic uremic syndrome from Shiga toxin E. coli","TTP from ADAMTS13 deficiency","Cold agglutinin disease","Polycythemia vera","Hypersplenism"],a:0,w:["Bloody diarrhea followed by microangiopathic hemolysis, thrombocytopenia and acute kidney injury in a child is typical HUS; treatment is supportive, with dialysis if needed, avoiding antibiotics that may increase toxin release.","TTP is usually adult, neurologic-dominant and ADAMTS13-related, without the diarrheal prodrome.","Cold disease gives acrocyanosis, agglutinates and C3-only Coombs positivity, not renal failure with schistocytes.","Polycythemia vera raises hematocrit with JAK2 mutation; this child is anemic.","Hypersplenism gives splenomegaly with pancytopenia and a hypercellular marrow, not schistocytes and acute kidney injury after bloody diarrhea."]},
 {t:"Itching after hot showers",s:"A 62-year-old man reports headaches, facial redness, burning pain in his hands, and intense itching after hot showers. Examination shows plethora and splenomegaly. Hemoglobin 18.6 g/dL, hematocrit 56%, white cells and platelets both raised, erythropoietin low, JAK2 V617F positive.",q:"Diagnosis and core treatment?",o:["Polycythemia vera; phlebotomy to hematocrit under 45%, aspirin, hydroxyurea if high risk","Secondary polycythemia from COPD; home oxygen","Relative polycythemia; oral hydration only","Chronic myeloid leukemia; imatinib","Warm AIHA; glucocorticoids"],a:0,w:["JAK2-driven panmyelosis with low EPO, splenomegaly, aquagenic pruritus and erythromelalgia is polycythemia vera; control hematocrit with phlebotomy, give aspirin, and add hydroxyurea for high-risk patients.","Secondary polycythemia has high EPO, red cells only, and a hypoxic driver such as COPD or altitude.","Relative polycythemia has normal red cell mass and no JAK2 mutation, splenomegaly or panmyelosis.","CML is BCR-ABL driven with marked leukocytosis and basophilia, not isolated erythrocytosis with low EPO.","Warm AIHA causes anemia with spherocytes, the opposite of this raised hematocrit."]}];
ANIM.lesson({slug:"extrinsic-hemolysis-polycythemia",audio:1,les:["p-anemia2"],title:"Extrinsic hemolysis and polycythemia",crumb:"Pathology · Blood and lymph nodes",
 lede:"Extrinsic hemolysis and polycythemia from mechanism to pattern recognition: warm IgG and cold IgM autoimmune hemolytic anemia, paroxysmal cold hemoglobinuria, microangiopathic hemolysis in TTP, HUS and DIC, infectious and hypersplenic destruction, mechanical shear, and the erythropoietin fork separating polycythemia vera from secondary and relative polycythemia.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Extrinsic principle</td><td>Normal red cell destroyed from outside: antibody, microthrombus, parasite, toxin, spleen or shear; hemolysis labs with reticulocytosis, smear + Coombs name the attacker</td></tr>
<tr><td>Warm AIHA</td><td>IgG at 37°C, splenic macrophage nibbling → spherocytes, extravascular; Coombs IgG ± C3; SLE, CLL/lymphoma, penicillins/methyldopa; steroids first, rituximab/splenectomy if refractory</td></tr>
<tr><td>Cold AIHA</td><td>IgM binds in cold, agglutinates, fixes complement; Coombs C3 only; acrocyanosis; Mycoplasma, EBV, lymphoproliferative disease; keep warm, steroids/splenectomy help little</td></tr>
<tr><td>Paroxysmal cold</td><td>Donath–Landsteiner biphasic IgG: binds cold, complement lysis on rewarming; child after viral illness, dark urine</td></tr>
<tr><td>Microangiopathy</td><td>Microthrombi shred red cells → schistocytes + thrombocytopenia: TTP, HUS or DIC until proven otherwise</td></tr>
<tr><td>TTP</td><td>ADAMTS13 deficiency/autoantibody → ultra-large vWF, platelet-rich thrombi; MAHA, low platelets, fever, neurologic signs, renal injury; PT/aPTT normal; urgent plasma exchange + steroids, avoid platelet transfusion</td></tr>
<tr><td>HUS</td><td>Typical: Shiga toxin E. coli O157:H7, bloody diarrhea in a child → renal-dominant MAHA; supportive/dialysis, avoid antibiotics. Atypical: complement dysregulation (factor H), eculizumab</td></tr>
<tr><td>DIC</td><td>Tissue factor flood (sepsis, trauma, obstetric catastrophe, APL/mucinous cancer): fibrin thrombi + consumption → prolonged PT/aPTT, low fibrinogen, high D-dimer, bleeding and clotting; treat trigger, replace when bleeding</td></tr>
<tr><td>Infections</td><td>Malaria (blackwater fever), Babesia Maltese cross tetrads (worse post-splenectomy), Clostridium perfringens alpha toxin; Mycoplasma/EBV trigger cold agglutinins</td></tr>
<tr><td>Hypersplenism / shear</td><td>Big spleen (portal hypertension) sequesters all lines: pancytopenia with hypercellular marrow. Prosthetic valve leak and march hemoglobinuria: mechanical schistocytes</td></tr>
<tr><td>Polycythemia fork</td><td>Absolute vs relative (contracted plasma); then erythropoietin: low = vera, high = secondary</td></tr>
<tr><td>Polycythemia vera</td><td>JAK2 V617F, panmyelosis, low EPO, splenomegaly, plethora, aquagenic pruritus, erythromelalgia, gout, Budd–Chiari; phlebotomy to hematocrit &lt;45%, aspirin, hydroxyurea/ruxolitinib; late myelofibrosis/AML</td></tr>
<tr><td>Secondary / relative</td><td>High EPO: hypoxia (COPD, altitude, cyanotic heart disease, sleep apnea, smoking) or EPO-secreting tumors (renal, hepatocellular, cerebellar hemangioblastoma), exogenous EPO/testosterone. Relative: dehydration, diuretics, stress polycythemia</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Coombs in one breath:</b> warm = IgG ± C3 with spherocytes; cold = C3 only with agglutinates and acrocyanosis.</div>
<div class="pearl"><b>Schistocytes + low platelets:</b> TTP (normal clotting times, neuro), HUS (bloody diarrhea, kidney), DIC (prolonged times, low fibrinogen, bleeding). Plasma exchange for suspected TTP cannot wait.</div>
<div class="pearl"><b>Polycythemia fork:</b> low EPO + JAK2 = vera; high EPO = hypoxia or tumor; normal mass + low plasma = relative.</div></div>`,quiz:Q,cases:V});
