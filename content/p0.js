/* Pathology syllabus: units and lessons. Lesson content lives in p1.js, p2.js … (MP.les). */
{
const U=(level,title,ls)=>MP.unit({subj:"path",level,title,lessons:ls.map(([id,t])=>({id,title:t,soon:1}))});
U(1,"Cell injury, adaptation and death",[["p-adapt","Cellular adaptations"],["p-injury","Cell injury and necrosis"],["p-apop","Apoptosis and other ways cells die"],["p-accum","Free radicals, accumulations and calcification"]]);
U(1,"Inflammation and repair",[["p-acute","Acute inflammation"],["p-mediators","Mediators and outcomes of inflammation"],["p-chronic","Chronic and granulomatous inflammation"],["p-repair","Tissue repair and wound healing"]]);
U(1,"Hemodynamic disorders",[["p-edema","Edema, hyperemia and congestion"],["p-thromb","Hemostasis and thrombosis"],["p-embol","Embolism and infarction"],["p-shock","Shock"]]);
U(1,"Neoplasia",[["p-neo","Benign vs malignant tumors"],["p-onc","Oncogenes and tumor suppressor genes"],["p-hallmarks","Invasion, metastasis and angiogenesis"],["p-carcin","Carcinogens, tumor immunity and paraneoplastic syndromes"],["p-grade","Grading, staging and tumor markers"]]);
U(1,"Immune, genetic and environmental disease",[["p-hyper","Hypersensitivity reactions"],["p-amyloid","Amyloidosis"],["p-genetic","Genetic and pediatric disorders"],["p-env","Environmental and nutritional pathology"]]);
U(2,"Blood vessels",[["p-athero","Atherosclerosis"],["p-htn","Hypertensive vascular disease and aneurysms"],["p-vasc","Vasculitis"],["p-veins","Veins, lymphatics and vascular tumors"]]);
U(2,"Heart",[["p-hf","Heart failure and cardiac hypertrophy"],["p-chd1","Congenital heart disease I: left-to-right shunts"],["p-chd2","Congenital heart disease II: cyanotic and obstructive lesions"],["p-ihd","Ischemic heart disease and myocardial infarction"],["p-scd","Arrhythmias and sudden cardiac death"],["p-valve","Valvular and rheumatic heart disease"],["p-ie","Infective and noninfective endocarditis"],["p-cmp","Cardiomyopathies"],["p-myoperi","Myocarditis and pericardial disease"],["p-ctumor","Cardiac tumors, transplant and systemic disease of the heart"]]);
U(2,"Lung",[["p-lungdev","Congenital and pediatric lung disease, atelectasis"],["p-obst","Obstructive lung disease"],["p-restr","Restrictive lung disease and pneumoconioses"],["p-granlung","Sarcoidosis, hypersensitivity pneumonitis and other interstitial disease"],["p-pneum","Pneumonia and tuberculosis"],["p-lunginf2","Fungal, viral and opportunistic lung infections"],["p-pulvasc","Pulmonary embolism, hypertension and ARDS"],["p-lungca","Lung tumors"],["p-pleura","Pleura and mediastinum"],["p-uaw","Nose, sinuses, nasopharynx and larynx"]]);
U(2,"Kidney and urinary tract",[["p-renaldev","Congenital anomalies and cystic kidney disease"],["p-nephritic","Nephritic syndromes"],["p-nephrotic","Nephrotic syndromes"],["p-gnsys","The kidney in systemic disease"],["p-aki","Acute kidney injury and tubulointerstitial disease"],["p-tubule","Inherited and acquired tubular disorders"],["p-ckd","Chronic kidney disease, renal vascular disease and transplant"],["p-stones","Kidney stones and obstructive uropathy"],["p-renalca","Renal tumors"],["p-uro","Urinary tract and bladder"]]);
U(2,"Blood and lymph nodes",[["p-anemia1","Microcytic and macrocytic anemias"],["p-anemia2","Hemolytic anemias"],["p-bleed","Bleeding and clotting disorders"],["p-leuk","Leukemias and myeloproliferative neoplasms"],["p-lymph","Lymphomas and plasma cell neoplasms"]]);
U(3,"Gastrointestinal tract",[["p-esoph","Esophagus"],["p-stomach","Stomach"],["p-ibd","Small bowel and inflammatory bowel disease"],["p-colon","Colon polyps and colorectal cancer"]]);
U(3,"Liver, gallbladder and pancreas",[["p-hepatitis","Hepatitis"],["p-cirrhosis","Fatty liver, alcohol and cirrhosis"],["p-liverx","Metabolic liver disease and liver tumors"],["p-biliary","Gallbladder and biliary tract"],["p-pancreas","Exocrine pancreas"]]);
U(3,"Endocrine",[["p-thyroid","Thyroid"],["p-pitpara","Pituitary and parathyroid"],["p-adrenal","Adrenal"],["p-diabetes","Diabetes mellitus"]]);
U(3,"Breast and reproductive",[["p-breast","Breast"],["p-uterus","Cervix and uterus"],["p-ovary","Ovary and gestational disease"],["p-male","Testis and prostate"]]);
U(3,"Nervous system",[["p-cnsvasc","Cerebrovascular disease and trauma"],["p-neurodeg","Neurodegenerative disease"],["p-cnsinf","CNS infection and demyelination"],["p-cnstumor","CNS tumors"]]);
U(3,"Bone, joints, muscle and skin",[["p-bone","Metabolic bone disease"],["p-joint","Arthritis"],["p-bonetumor","Bone and soft tissue tumors"],["p-skin","Skin"]]);
}

/* ---- drawing helpers shared by pathology lessons ---- */
{
const C={pink:"#f2a9c2",pinkS:"#c07895",deep:"#e8417a",nuc:"#5b3a80",nucD:"#2d1650",bg:"#f8e6ee",pale:"#fbf3f7",red:"#d6236b",rbc:"#e0566f",blue:"#7aa6d8",fib:"#f6c9d9",ca:"#6d5bb5"};
const H={C,
 bg:(c)=>`<rect width="360" height="240" fill="${c||C.bg}"/>`,
 cells:(x0,y0,cols,rows,w,h,f)=>{let s="";for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=x0+c*w+(r%2)*w/3,y=y0+r*h,o=(f&&f(r,c))||{};if(o.skip)continue;s+=`<rect x="${x}" y="${y}" width="${w-4}" height="${h-4}" rx="${o.rx??6}" fill="${o.fill||C.pink}" stroke="${C.pinkS}" stroke-width=".7"/>`+(o.noNuc?"":`<ellipse cx="${x+(w-4)/2+(o.dx||0)}" cy="${y+(h-4)/2+(o.dy||0)}" rx="${o.nr||4.5}" ry="${o.nry||o.nr||4.5}" fill="${o.nc||C.nuc}"/>`)+(o.extra?o.extra(x,y):"")}return s},
 gland:(cx,cy,r,n,o)=>{o=o||{};let s=`<circle cx="${cx}" cy="${cy}" r="${r*0.45}" fill="${o.lumen||"#fff"}" stroke="${C.pinkS}" stroke-width=".6"/>`;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,a2=(i+1)/n*Math.PI*2,ri=r*0.45,ro=r;const p=(rr,aa)=>`${(cx+rr*Math.cos(aa)).toFixed(1)} ${(cy+rr*Math.sin(aa)).toFixed(1)}`;s+=`<path d="M${p(ri,a)} L${p(ro,a)} L${p(ro,a2)} L${p(ri,a2)}Z" fill="${o.fill||C.pink}" stroke="${C.pinkS}" stroke-width=".6"/>`;const am=(a+a2)/2,rn=o.nucIn?ri+(ro-ri)*0.35:ri+(ro-ri)*0.72;s+=`<ellipse cx="${(cx+rn*Math.cos(am)).toFixed(1)}" cy="${(cy+rn*Math.sin(am)).toFixed(1)}" rx="${o.nr||2.6}" ry="${o.nr||2.6}" fill="${o.nc||C.nuc}"/>`}return s},
 dots:(pts,r,c)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r||4}" fill="${c||C.nucD}"/>`).join(""),
 scatter:(n,x0,y0,w,h,r,c,seed)=>{let s="",k=seed||7;for(let i=0;i<n;i++){k=(k*9301+49297)%233280;const x=x0+k/233280*w;k=(k*9301+49297)%233280;const y=y0+k/233280*h;s+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r||3}" fill="${c||C.nucD}"/>`}return s},
 rbc:(pts)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${C.rbc}"/><circle cx="${x}" cy="${y}" r="1.8" fill="#f3a0ae"/>`).join(""),
 vessel:(cx,cy,r,o)=>{o=o||{};return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${o.wall||"#ee9bb7"}" stroke="${C.pinkS}"/><circle cx="${cx}" cy="${cy}" r="${r*(o.lum||0.6)}" fill="${o.inside||"#fff"}"/>`},
 band:(d,c,sw)=>`<path d="${d}" fill="none" stroke="${c||C.fib}" stroke-width="${sw||8}" stroke-linecap="round"/>`,
 giant:(cx,cy,r,n)=>{let s=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f1b3c8" stroke="${C.pinkS}"/>`;for(let i=0;i<(n||9);i++){const a=Math.PI*(0.15+i/((n||9)-1)*0.7)+Math.PI;s+=`<ellipse cx="${(cx+r*0.75*Math.cos(a)).toFixed(1)}" cy="${(cy-r*0.75*Math.sin(a)*-1).toFixed(1)}" rx="3" ry="2.2" fill="${C.nuc}"/>`}return s},
 pin:MP.pin||((x,y,n,lx,ly,lab,anc)=>`<circle class="pin" cx="${x}" cy="${y}" r="8"/><text class="pint" x="${x}" y="${y+3.5}" text-anchor="middle">${n}</text><g class="lbl"><text x="${lx}" y="${ly}" text-anchor="${anc||"start"}">${lab}</text></g>`),
 svg:(aria,body)=>`<svg viewBox="0 0 360 240" role="img" aria-label="${aria}">${body}</svg>`};
MP.H=H;
/* animated chain diagram for a mechanism: nodes light up one by one, with a particle travelling along each link */
MP.chain=(title,nodes)=>{const n=nodes.length,pos=nodes.map((_,i)=>{const row=i<3?0:1,col=row?2-(i-3):i;return [14+col*114,40+row*100]});
 const cls=["fB","fP","fO","fR","fK","fG"];let s=`<svg viewBox="0 0 360 230" role="img" aria-label="${title}"><text x="180" y="20" text-anchor="middle" class="b" data-tx="${nodes.map((nd,i)=>i+":"+nd[0]).join(";")}">${nodes[0][0]}</text>`;
 for(let i=1;i<n;i++){const [x1,y1]=pos[i-1],[x2,y2]=pos[i];let a,b;if(y1===y2){a=[x1+(x2>x1?104:0),y1+30];b=[x2+(x2>x1?0:104),y2+30]}else{a=[x1+52,y1+62];b=[x2+52,y2-2]}
  s+=`<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" class="ar" data-op="0:.25;${i}:1"/><g data-move="${b[0]-a[0]},${b[1]-a[1]}" data-on="${i}" data-t="1.5s"><circle cx="${a[0]}" cy="${a[1]}" r="4" class="dR"/><circle cx="${a[0]}" cy="${a[1]}" r="4" class="dR"/></g>`}
 nodes.forEach((nd,i)=>{const [x,y]=pos[i],c=nd[2]||cls[i%cls.length];const w=(nd[1]||"").split("|");
  s+=`<g data-op="${i?"0:.3;"+i+":1":"0:1"}"><rect x="${x}" y="${y}" width="104" height="62" rx="12" class="${c}" data-pulse="${i}"/><text x="${x+52}" y="${y+20}" text-anchor="middle" class="b">${nd[0].length>17?nd[0].slice(0,17)+"…":nd[0]}</text>${w.map((t,k)=>`<text x="${x+52}" y="${y+35+k*12}" text-anchor="middle" class="s">${t}</text>`).join("")}</g>`});
 return s+`<text x="180" y="222" text-anchor="middle" class="s" data-tx="${nodes.map((nd,i)=>i+":"+(nd[3]||"")).join(";")}"></text></svg>`};
/* build a lesson's animated flow from chain nodes: each node = [short label, small text (| for new line), colour class, caption under diagram, step title, step text] */
MP.flowOf=(t,nodes)=>({t,s:nodes.map(n=>[n[4]||n[0],n[5]]),scene:{svg:MP.chain(t,nodes)}});
}
