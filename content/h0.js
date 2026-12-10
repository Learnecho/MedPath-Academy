/* Histology syllabus and slide helpers. Lesson content lives in h1.js, h2.js … (MP.les). */
{
const U=(level,title,ls)=>MP.unit({subj:"hist",level,title,lessons:ls.map(([id,t])=>({id,title:t,soon:1}))});
U(1,"Cells and basic tissues",[["h-micro","Microscopy, staining and the cell"],["h-epi","Epithelium and glands"],["h-ct","Connective tissue proper"],["h-cart","Cartilage and bone"],["h-blood","Blood cells and bone marrow"],["h-muscle","Muscle tissue"],["h-nerve","Nervous tissue"]]);
U(2,"Organ systems I",[["h-cvs","Cardiovascular system"],["h-lymph","Lymphoid organs"],["h-skin","Skin and appendages"],["h-resp","Respiratory system"],["h-gi1","Oral cavity, esophagus and stomach"],["h-gi2","Small and large intestine"],["h-liver","Liver, gallbladder and pancreas"]]);
U(3,"Organ systems II",[["h-kidney","Kidney and urinary tract"],["h-endo","Endocrine glands"],["h-male","Male reproductive system"],["h-female","Female reproductive system, placenta and breast"],["h-eye","Eye and ear"]]);
/* histology slide helpers (reuse pathology drawing kit) */
const H=MP.H,C=H.C;
MP.HH={
 /* row of cuboidal/columnar cells: x0,y0,n,w,h, opts {fill,nuc,cilia,goblet:[idx]} */
 row:(x0,y0,n,w,h,o)=>{o=o||{};let s="";for(let i=0;i<n;i++){const x=x0+i*w,g=o.goblet&&o.goblet.includes(i);s+=`<rect x="${x}" y="${y0}" width="${w-1}" height="${h}" rx="2" fill="${g?"#eef3fb":o.fill||"#f4c3d5"}" stroke="#d48aa8" stroke-width=".7"/>`+(g?`<path d="M${x+2} ${y0+2} h${w-5} v${h*0.55} q-${(w-5)/2} 6 -${w-5} 0z" fill="#cfe0f5"/>`:"")+`<ellipse cx="${x+w/2}" cy="${y0+h*(o.nucY||0.72)}" rx="${Math.min(w*0.3,5)}" ry="${o.nucR||4}" fill="${o.nuc||C.nucD}"/>`+(o.cilia?Array.from({length:4},(_,k)=>`<path d="M${x+2+k*(w-4)/3} ${y0} v-6" stroke="#b77a9b" stroke-width=".8"/>`).join(""):"")}return s},
 fibres:(n,x0,y0,w,h,c,sw,seed)=>{let s="",k=seed||3;for(let i=0;i<n;i++){k=(k*9301+49297)%233280;const x=x0+k/233280*w;k=(k*9301+49297)%233280;const y=y0+k/233280*h;k=(k*9301+49297)%233280;const a=(k/233280-0.5)*1.2;s+=`<path d="M${x.toFixed(0)} ${y.toFixed(0)} q20 ${(a*30).toFixed(0)} 40 0 t40 0" fill="none" stroke="${c||"#e6a3bd"}" stroke-width="${sw||3}" stroke-linecap="round"/>`}return s}
};
}
