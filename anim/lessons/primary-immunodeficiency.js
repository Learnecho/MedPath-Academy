/* Animated lesson: primary-immunodeficiency (MedPath Pathology). Original content. */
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
const BC=(x,y,r=22)=>TC(x,y,r,'#cdebd5','#2f7a4c');

SC.push({title:'When the immune system is missing a piece',steps:[
 "Primary immunodeficiencies are inherited, or developmental, defects in the immune system itself. They usually show up in childhood as infections that are frequent, severe, or caused by unusual organisms.",
 "The type of infection tells you which part is missing. T-cell defects bring viral, fungal and opportunistic infections. B-cell and antibody defects bring recurrent bacterial infections, often of the sinuses and lungs. Complement defects bring Neisseria, or swelling.",
 "We'll go from T cells, to both, to B cells, to mixed defects, and finally complement."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Primary immunodeficiency: the clue is the bug','t-h2','data-s="0"')}
<g data-s="0">${PILL(400,100,'inherited · usually childhood · frequent, severe, unusual infections','#13284d','#fff',15)}</g>
<g data-s="1">${[['T cells','viral · fungal · opportunistic','#e3ecf9','#1f4a8a'],['B cells / antibody','recurrent bacterial (sinus, lung)','#e3f5ea','#1f6b3c'],['Complement','Neisseria · angioedema','#fff4d6','#7a5400']].map(([a,b,bg,fg],i)=>`<g class="up" style="transition-delay:${(i*.3).toFixed(1)}s"><rect x="${30+i*250}" y="140" width="235" height="150" rx="18" fill="${bg}"/>${T(147+i*250,178,a,'t-l','style="font-size:19px;fill:'+fg+'"')}${T(147+i*250,214,b,'t-s','style="font-size:13px;font-weight:700"')}${i===0?TC(147,256,20):i===1?BC(397,256,20):`<circle cx="647" cy="256" r="20" fill="#e0a526"/>`}</g>`).join('')}</g>
<g data-s="2" class="up">${['DiGeorge','SCID','Bruton','CVID','IgA def.','Hyper-IgM','WAS','Complement'].map((t,i)=>PILL(70+i*94,350,t,'#f6f8fb','#13284d',13)).join('')}</g>
</svg>`});

SC.push({title:'DiGeorge syndrome',steps:[
 "DiGeorge syndrome comes from a deletion on chromosome 22, at 22q11. The third and fourth pharyngeal pouches fail to develop.",
 "The third pouch makes the thymus and lower parathyroids; the fourth makes the upper parathyroids. So the thymus is missing, causing a T-cell deficiency, and the parathyroids are missing, causing low calcium and tetany.",
 "The same deletion also affects the heart and great vessels, such as truncus arteriosus and tetralogy of Fallot, and the face. A MedPath hook: CATCH-22: cardiac, abnormal face, thymic aplasia, cleft palate, hypocalcemia, chromosome 22."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'DiGeorge: 22q11 deletion','t-h2','data-s="0"')}
<g data-s="0">${[0,1,2,3].map(i=>`<rect x="70" y="${90+i*56}" width="160" height="40" rx="14" fill="${i===2||i===3?'#fde8eb':'#f6f8fb'}" stroke="${i===2||i===3?'#d1344b':'#dfe5ef'}" stroke-width="2" ${i>1?'stroke-dasharray="6 4"':''}/>${T(150,116+i*56,'pouch '+(i+1),'t-s','style="font-size:15px;font-weight:700"')}`).join('')}${T(150,330,'3rd + 4th fail','t-l f-coral','style="font-size:17px"')}</g>
<g data-s="1" class="up">${CARD(270,90,240,150,'#e3ecf9','#1f4a8a','No thymus',['T-cell deficiency','viral + fungal infections'])}${CARD(530,90,240,150,'#fff4d6','#7a5400','No parathyroids',['↓ calcium','tetany'])}</g>
<g data-s="2" class="up">${CARD(270,256,500,110,'#fde8eb','#b3243a','Heart, great vessels, face',['truncus arteriosus · tetralogy of Fallot'])}${PILL(400,404,'MedPath hook: CATCH-22','#e3f5ea','#1f6b3c',16)}</g>
</svg>`});

SC.push({title:'Severe combined immunodeficiency (SCID)',steps:[
 "In severe combined immunodeficiency, SCID, both cell-mediated and humoral immunity fail: no working T cells, and so no proper antibody response either.",
 "There are several causes. The most common is a defect in the gamma chain shared by cytokine receptors such as the IL-2 receptor, which is X-linked. Another is adenosine deaminase deficiency: adenosine builds up and is toxic to lymphocytes. A third is MHC class II deficiency.",
 "Babies get infections of every kind: fungal, viral, bacterial and protozoal, including opportunistic organisms and even the live vaccines. Treatment is sterile isolation, the bubble baby, and stem cell transplant."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'SCID: T and B immunity both fail','t-h2','data-s="0"')}
<g data-s="0">${TC(300,140,30)}${BC(500,140,30)}<path d="M270 110 L330 170 M330 110 L270 170 M470 110 L530 170 M530 110 L470 170" stroke="#d1344b" stroke-width="6"/></g>
<g data-s="1">${[['IL-2R γ chain','X-linked, most common'],['Adenosine deaminase','adenosine toxic to lymphocytes'],['MHC class II','no antigen presentation']].map(([a,b],i)=>`<g class="up" style="transition-delay:${(i*.3).toFixed(1)}s"><rect x="${30+i*250}" y="200" width="235" height="86" rx="16" fill="#fde8eb"/>${T(147+i*250,234,a,'t-l f-coral','style="font-size:17px"')}${T(147+i*250,262,b,'t-s','style="font-size:13px;font-weight:700"')}</g>`).join('')}</g>
<g data-s="2" class="up">${PILL(220,320,'fungal · viral · bacterial · protozoal','#fff4d6','#7a5400',14)}${PILL(580,320,'no live vaccines','#fff4d6','#7a5400',14)}${BAR(140,360,520,'sterile isolation + stem cell transplant')}</g>
</svg>`});

SC.push({title:'Bruton X-linked agammaglobulinemia',steps:[
 "In X-linked agammaglobulinemia, also called Bruton agammaglobulinemia, B cells can't mature. A mutation in Bruton tyrosine kinase, BTK, stops pre-B cells developing, so there are almost no mature B cells and no antibodies of any class.",
 "Boys are healthy at first, because they have antibodies from their mother. Around six months, as those fade, infections begin.",
 "The classic infections are recurrent bacterial infections, enteroviruses such as polio and coxsackie, and Giardia, because antibodies, especially IgA, guard the gut. Live vaccines must be avoided."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bruton: B cells can\'t grow up','t-h2','data-s="0"')}
<g data-s="0">${[['pro-B',110],['pre-B',270],['mature B',450],['plasma cell',640]].map(([t,x],i)=>`${i?ARR(x-110,170,x-50,170,i===2?'#d1344b':'#a9b3c4'):''}${BC(x,170,i===3?32:26)}${T(x,226,t,'t-s','style="font-size:14px;font-weight:700"')}`).join('')}<path d="M340 140 L380 200 M380 140 L340 200" stroke="#d1344b" stroke-width="6"/>${PILL(360,270,'BTK mutation · X-linked','#fde8eb','#b3243a',15)}</g>
<g data-s="1" class="up"><g transform="translate(70 320)"><path d="M0 90 H300 M0 90 V0" stroke="#a9b3c4" stroke-width="2"/><path d="M0 10 C80 30 120 80 300 86" stroke="#2f9e60" stroke-width="4" fill="none"/>${T(80,6,'mother\'s IgG','t-s f-teal','style="font-size:13px;font-weight:700"')}<path d="M180 0 V90" stroke="#d1344b" stroke-width="3" stroke-dasharray="5 4"/>${T(180,112,'≈ 6 months','t-s f-coral','style="font-size:13px;font-weight:700"')}</g></g>
<g data-s="2" class="up">${PILL(590,330,'recurrent bacterial','#fff4d6','#7a5400',14)}${PILL(590,372,'enteroviruses (polio, coxsackie)','#fff4d6','#7a5400',14)}${PILL(590,414,'Giardia · no live vaccines','#fff4d6','#7a5400',14)}</g>
</svg>`});

SC.push({title:'CVID and IgA deficiency',steps:[
 "Common variable immunodeficiency, CVID, means low antibody levels because B cells or helper T cells don't work properly. Unlike Bruton, B cells are present, and it usually shows up later, in late childhood or adulthood.",
 "Patients get recurrent bacterial infections, enterovirus and Giardia, and they have a higher risk of autoimmune disease and lymphoma.",
 "Selective IgA deficiency is the most common primary immunodeficiency. Most people have no symptoms. Some get mucosal infections, mostly viral, in the airways and gut. It's linked to autoimmune disease, and these patients can have anaphylaxis when given blood products that contain IgA."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'CVID and selective IgA deficiency','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,74,360,200,'#e3f5ea','#1f6b3c','CVID',['low antibodies','B cells present but faulty','late childhood or adulthood'])}</g>
<g data-s="1" class="up">${PILL(210,300,'bacterial · enterovirus · Giardia','#fff4d6','#7a5400',14)}${PILL(210,344,'↑ autoimmunity + lymphoma','#fde8eb','#b3243a',14)}</g>
<g data-s="2" class="up">${CARD(410,74,360,200,'#e3ecf9','#1f4a8a','IgA deficiency',['MOST COMMON','usually no symptoms','mucosal infections (viral)'])}${PILL(590,300,'linked to autoimmune disease','#fff','#1f4a8a',14)}${PILL(590,344,'anaphylaxis to IgA in blood','#fde8eb','#b3243a',14)}</g>
</svg>`});

SC.push({title:'Hyper-IgM syndrome',steps:[
 "To switch from making IgM to IgG, IgA or IgE, a B cell needs a signal from a helper T cell: CD40 ligand on the T cell binds CD40 on the B cell.",
 "In hyper-IgM syndrome, CD40 ligand, usually X-linked, or CD40 is mutated. The B cell can't class switch. So IgM is high or normal, but IgG, IgA and IgE are low.",
 "Without IgG, opsonization is poor, so patients get recurrent pyogenic bacterial infections, especially at mucosal sites. A MedPath addition: Pneumocystis pneumonia is a classic presentation in infants with the CD40 ligand form."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hyper-IgM: no class switching','t-h2','data-s="0"')}
<g data-s="0">${TC(200,170,40)}${BC(420,170,40)}<rect x="242" y="160" width="40" height="18" rx="6" fill="#e0a526"/><rect x="338" y="160" width="40" height="18" rx="6" fill="#2f9e60"/>${T(262,140,'CD40L','t-s','style="font-size:13px;font-weight:700"')}${T(358,140,'CD40','t-s f-teal','style="font-size:13px;font-weight:700"')}${T(200,236,'helper T','t-s','style="font-size:14px;font-weight:700"')}${T(420,236,'B cell','t-s','style="font-size:14px;font-weight:700"')}
${ARR(470,170,540,170,'#1f8a4c')}${T(650,160,'IgM → IgG, IgA, IgE','t-l f-teal','style="font-size:16px"')}${T(650,184,'class switch','t-s','style="font-size:13px"')}</g>
<g data-s="1" class="up"><path d="M290 150 L330 190 M330 150 L290 190" stroke="#d1344b" stroke-width="6"/><g transform="translate(400 280)">${[['IgM','#2f9e60',110],['IgG','#d1344b',30],['IgA','#d1344b',24],['IgE','#d1344b',18]].map(([t,c,h],i)=>`<rect x="${-150+i*80}" y="${50-h}" width="50" height="${h}" rx="6" fill="${c}"/>${T(-125+i*80,72,t,'t-s','style="font-size:14px;font-weight:700"')}`).join('')}</g></g>
<g data-s="2" class="up">${PILL(400,392,'recurrent pyogenic infections (poor opsonization)','#fff4d6','#7a5400',14)}${PILL(400,432,'MedPath addition: Pneumocystis in infants','#e3f5ea','#1f6b3c',13)}</g>
</svg>`});

SC.push({title:'Wiskott–Aldrich syndrome',steps:[
 "Wiskott–Aldrich syndrome is an X-linked defect in the WAS gene, which T cells and platelets need to organize their cytoskeleton.",
 "It's a triad: thrombocytopenia with small platelets, eczema, and recurrent infections from defective humoral and cellular immunity. A hook: WATER: Wiskott-Aldrich, thrombocytopenia, eczema, recurrent infections.",
 "Bleeding is a major cause of death. These boys also have a higher risk of autoimmune disease and lymphoma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Wiskott–Aldrich: the triad','t-h2','data-s="0"')}
<g data-s="0"><rect x="230" y="70" width="340" height="50" rx="18" fill="#13284d"/>${T(400,102,'WAS gene · X-linked','t-l f-white','style="font-size:18px"')}</g>
<g data-s="1">${[['Thrombocytopenia','few, small platelets','#fde8eb','#b3243a'],['Eczema','itchy rash','#fff4d6','#7a5400'],['Recurrent infections','humoral + cellular','#e3ecf9','#1f4a8a']].map(([a,b,bg,fg],i)=>`<g class="pop tb" style="animation-delay:${(i*.3).toFixed(1)}s"><rect x="${30+i*250}" y="150" width="235" height="140" rx="18" fill="${bg}"/>${T(147+i*250,196,a,'t-l','style="font-size:18px;fill:'+fg+'"')}${T(147+i*250,230,b,'t-s','style="font-size:14px;font-weight:700"')}</g>`).join('')}${PILL(400,320,'hook: WATER','#e3f5ea','#1f6b3c',16)}</g>
<g data-s="2" class="up">${BAR(120,360,560,'bleeding: a major cause of death','also ↑ autoimmunity and lymphoma')}</g>
</svg>`});

SC.push({title:'Complement deficiencies',steps:[
 "Deficiency of the late complement proteins, C5 to C9, means no membrane attack complex. Patients are prone to Neisseria infections, such as recurrent meningococcal meningitis or gonococcal infection.",
 "C1 inhibitor deficiency causes hereditary angioedema. C1 inhibitor normally holds back complement and kallikrein. Without it, bradykinin builds up, causing swelling of the skin, especially around the eyes, the gut, and dangerously, the airway.",
 "Because ACE breaks down bradykinin, ACE inhibitors are contraindicated in these patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Complement deficiencies','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(30,74,360,250,'#fff4d6','#7a5400','C5–C9 deficiency',['no membrane attack complex','→ Neisseria infections','(meningococcus, gonococcus)'])}<g transform="translate(210 268)">${[-30,30].map(x=>`<g transform="translate(${x} 0)"><ellipse rx="22" ry="18" fill="#d9e9c4" stroke="#6b8f3a" stroke-width="2"/></g>`).join('')}</g></g>
<g data-s="1" class="up">${CARD(410,74,360,250,'#fde8eb','#b3243a','C1 inhibitor deficiency',['hereditary angioedema','↑ kallikrein → ↑ bradykinin','swelling: eyes, gut, airway'])}<g transform="translate(590 276)"><circle r="30" fill="#f1c7a6"/><ellipse cx="-11" cy="-6" rx="10" ry="7" fill="#e89a8a"/><ellipse cx="11" cy="-6" rx="10" ry="7" fill="#e89a8a"/></g></g>
<g data-s="2" class="pop tb">${BAR(410,344,360,'ACE inhibitors contraindicated')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Infant: tetany, heart defect, no thymus shadow?','DiGeorge (22q11 deletion)',"Checkpoint. Pause and answer. First: a newborn has tetany from low calcium, a heart defect, and no thymus on X-ray. The answer: DiGeorge syndrome, a 22q11 deletion."],
 ['Boy, infections from 6 months, no B cells?','Bruton agammaglobulinemia (BTK)',"Second: a boy has had recurrent bacterial infections since six months, and has almost no B cells. The answer: Bruton X-linked agammaglobulinemia, from a BTK mutation."],
 ['Anaphylaxis after a blood transfusion?','Selective IgA deficiency',"Third: a patient has anaphylaxis during a blood transfusion. Which immunodeficiency should you suspect? The answer: selective IgA deficiency, the most common one."]]));

SC.push({title:'Summary: primary immunodeficiencies',steps:[
 "Here they are side by side. DiGeorge: 22q11, no thymus or parathyroids. SCID: T and B both fail, from the IL-2 receptor gamma chain, ADA, or MHC class two. Bruton: BTK, no B cells, infections after six months.",
 "CVID: low antibodies later in life, with autoimmunity and lymphoma. IgA deficiency: the most common, with anaphylaxis to blood products. Hyper-IgM: CD40 ligand, no class switching. Wiskott–Aldrich: thrombocytopenia, eczema, infections. Complement: C5 to C9 and Neisseria; C1 inhibitor and hereditary angioedema."],
html:()=>TABLE('Primary immunodeficiencies at a glance',['Disorder','Defect','Key clue'],[
 ['DiGeorge','22q11: 3rd + 4th pouches','no thymus, ↓ Ca, heart',0],['SCID','IL-2Rγ, ADA, MHC II','all infections; bubble baby',0],['Bruton','BTK (X-linked)','no B cells; after 6 months',0],
 ['CVID','B or helper T defect','later onset; lymphoma',1],['IgA deficiency','IgA','most common; anaphylaxis',1],['Hyper-IgM','CD40L / CD40','↑ IgM, ↓ IgG, IgA, IgE',1],['Wiskott–Aldrich','WAS (X-linked)','↓ platelets, eczema',1],['Complement','C5–C9 / C1 inhibitor','Neisseria / angioedema',1]],'')});

const Q=[
 {q:"DiGeorge syndrome results from failure of which pharyngeal pouches?",o:["3rd and 4th","1st and 2nd","2nd only"],a:0,w:"The 3rd and 4th pouches form the thymus and parathyroids; a 22q11 deletion stops them developing."},
 {q:"Hypocalcemia and tetany in a newborn with a heart defect suggests:",o:["DiGeorge syndrome","Bruton agammaglobulinemia","Wiskott–Aldrich syndrome"],a:0,w:"Absent parathyroids cause low calcium; the deletion also affects the heart and great vessels."},
 {q:"The most common cause of SCID is a defect in:",o:["The cytokine receptor γ chain (IL-2R)","Bruton tyrosine kinase","CD40 ligand"],a:0,w:"The X-linked γ-chain defect is most common; ADA deficiency and MHC II deficiency also cause SCID."},
 {q:"In adenosine deaminase deficiency, lymphocytes are damaged by:",o:["Accumulated adenosine","Free radicals from NADPH oxidase","Complement attack"],a:0,w:"Adenosine builds up and is toxic to lymphocytes."},
 {q:"Infections in Bruton agammaglobulinemia usually begin at about:",o:["6 months","Birth","Adolescence"],a:0,w:"Maternal antibodies protect for the first months, then fade."},
 {q:"Which infections are typical of Bruton agammaglobulinemia?",o:["Bacteria, enteroviruses and Giardia","Catalase-positive bacteria and Aspergillus","Neisseria only"],a:0,w:"Without antibodies, especially IgA in the gut, patients get recurrent bacterial infections, enteroviruses and Giardia."},
 {q:"The most common primary immunodeficiency is:",o:["Selective IgA deficiency","SCID","DiGeorge syndrome"],a:0,w:"Most patients have no symptoms; some get mucosal infections or anaphylaxis to IgA in blood products."},
 {q:"In hyper-IgM syndrome, which molecule is most often mutated?",o:["CD40 ligand on helper T cells","BTK on B cells","CD18 on neutrophils"],a:0,w:"Without CD40L–CD40 signaling, B cells can't switch from IgM to other classes."},
 {q:"Thrombocytopenia, eczema and recurrent infections in a boy suggest:",o:["Wiskott–Aldrich syndrome","Chediak–Higashi syndrome","Hyper-IgM syndrome"],a:0,w:"An X-linked WAS gene defect; bleeding is a major cause of death."},
 {q:"Recurrent Neisseria meningitis suggests a deficiency of:",o:["C5–C9","C1 inhibitor","IgA"],a:0,w:"Without the membrane attack complex, Neisseria can't be lysed."}];
const V=[
 {t:"A twitching newborn",s:"A 3-day-old boy has muscle twitching and a seizure. His serum calcium is low. He has a murmur, and echocardiography shows truncus arteriosus. A chest X-ray shows no thymic shadow.",q:"Which genetic change is most likely?",o:["Deletion at 22q11","BTK mutation","Defect in the IL-2 receptor γ chain","WAS gene mutation","CD40 ligand mutation"],a:0,w:["DiGeorge syndrome: the 3rd and 4th pouches fail, so there's no thymus and no parathyroids, plus a conotruncal heart defect.","BTK causes Bruton agammaglobulinemia, with infections after 6 months, not neonatal tetany.","The γ-chain defect causes SCID without hypocalcemia or heart defects.","WAS causes thrombocytopenia, eczema and infections.","CD40L causes hyper-IgM syndrome."]},
 {t:"Infections since 7 months",s:"A 2-year-old boy has had four episodes of pneumonia and two ear infections since he was 7 months old, plus chronic diarrhea with Giardia. His maternal uncle had similar problems. Flow cytometry shows almost no CD19+ B cells, and all immunoglobulins are very low.",q:"What is the diagnosis?",o:["X-linked (Bruton) agammaglobulinemia","Common variable immunodeficiency","Selective IgA deficiency","DiGeorge syndrome","Hyper-IgM syndrome"],a:0,w:["A BTK mutation stops B-cell maturation; X-linked (affected uncle), onset after maternal antibodies fade, all Ig classes low.","CVID usually starts later, and B cells are present.","IgA deficiency affects only IgA and is often silent.","DiGeorge is a T-cell problem with hypocalcemia and heart defects.","Hyper-IgM has normal or high IgM and B cells present."]},
 {t:"A reaction to blood",s:"A 30-year-old woman with celiac disease receives a blood transfusion after childbirth. Within minutes she develops wheezing, hives and low blood pressure. She has had frequent sinus infections.",q:"Which condition best explains the reaction?",o:["Selective IgA deficiency","Hereditary angioedema","Wiskott–Aldrich syndrome","SCID","C5–C9 deficiency"],a:0,w:["IgA-deficient patients can make antibodies against IgA in donor blood and develop anaphylaxis. The condition is linked to autoimmune disease such as celiac disease.","Hereditary angioedema causes swelling without hives and isn't triggered by IgA in blood.","WAS presents in boys in infancy.","SCID presents in infancy with severe infections.","C5–C9 deficiency causes Neisseria infections."]},
 {t:"Swelling without hives",s:"A 22-year-old man has had repeated episodes of painless swelling of his lips, eyelids and hands, plus bouts of crampy abdominal pain. There are no hives. His father had similar attacks. Today his throat feels tight.",q:"Which drug class must he avoid?",o:["ACE inhibitors","Beta blockers","Antihistamines","Penicillins","Statins"],a:0,w:["Hereditary angioedema: C1 inhibitor deficiency lets bradykinin build up. ACE breaks down bradykinin, so ACE inhibitors make attacks worse.","Beta blockers aren't the classic problem in hereditary angioedema.","Antihistamines don't help much, but they aren't dangerous.","Penicillins aren't related to the mechanism.","Statins aren't related."]}];
ANIM.lesson({slug:"primary-immunodeficiency",audio:1,les:["p-hyper"],title:"Primary immunodeficiency",crumb:"Pathology · Immune, genetic and environmental disease",
 lede:"Inherited gaps in the immune system: how the type of infection points to the missing piece, from DiGeorge and SCID to antibody defects, Wiskott–Aldrich and complement deficiencies.",
 recap:`<table class="tbl"><thead><tr><th>Disorder</th><th>Defect</th><th>Key features</th></tr></thead><tbody>
<tr><td>DiGeorge</td><td>22q11 deletion; 3rd + 4th pouches</td><td>No thymus (T cells ↓), no parathyroids (↓ Ca, tetany), heart, great vessels, face</td></tr>
<tr><td>SCID</td><td>IL-2R γ chain (X-linked), ADA deficiency, MHC II deficiency</td><td>All infection types, live vaccines; isolation, stem cell transplant</td></tr>
<tr><td>Bruton (XLA)</td><td>BTK; B cells can't mature</td><td>After 6 months; bacteria, enterovirus, Giardia; no live vaccines</td></tr>
<tr><td>CVID</td><td>B cell or helper T defect</td><td>Later onset; bacteria, enterovirus, Giardia; ↑ autoimmunity, lymphoma</td></tr>
<tr><td>IgA deficiency</td><td>IgA</td><td>Most common; often silent; mucosal infections; autoimmunity; anaphylaxis to blood products</td></tr>
<tr><td>Hyper-IgM</td><td>CD40L (X-linked) or CD40</td><td>↑ IgM, ↓ IgG/IgA/IgE; pyogenic infections</td></tr>
<tr><td>Wiskott–Aldrich</td><td>WAS (X-linked)</td><td>Thrombocytopenia, eczema, infections; bleeding</td></tr>
<tr><td>C5–C9 / C1-INH</td><td>Complement</td><td>Neisseria / hereditary angioedema (avoid ACE inhibitors)</td></tr></tbody></table>`,quiz:Q,cases:V});
