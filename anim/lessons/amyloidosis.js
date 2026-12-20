/* Animated lesson: Amyloidosis (MedPath Pathology, unit 1). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
/* beta-pleated sheet: zig-zag strands */
const SHEET=(x,y,n,c='#e0a526',w=150)=>{let s=`<g transform="translate(${x} ${y})">`;for(let i=0;i<n;i++){let d=`M0 ${i*18}`;for(let k=1;k<=10;k++)d+=` L${k*w/10} ${i*18+(k%2?-6:6)}`;s+=`<path d="${d}" stroke="${c}" stroke-width="4" fill="none" stroke-linejoin="round"/>`}return s+'</g>'};
/* tissue with pink amyloid lakes between cells */
function TISSUE(x,y,w,h,lakes){let s=`<g transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="16" fill="#f8e6ea"/>`;seed=17;
 for(let i=0;i<lakes;i++){const cx=30+rnd()*(w-60),cy=30+rnd()*(h-60);s+=`<ellipse class="tb popc" style="animation-delay:${(i*.15).toFixed(2)}s" cx="${cx.toFixed(0)}" cy="${cy.toFixed(0)}" rx="${(20+rnd()*16).toFixed(0)}" ry="${(12+rnd()*10).toFixed(0)}" fill="#f2a3b5" opacity=".9"/>`}
 seed=4;for(let i=0;i<16;i++){const cx=20+(i%4)*(w-40)/3,cy=20+Math.floor(i/4)*(h-40)/3;s+=`<circle cx="${(cx+rnd()*10).toFixed(0)}" cy="${(cy+rnd()*10).toFixed(0)}" r="7" fill="#6b4f9a"/>`}return s+'</g>'}
const RBOX=(x,y,w,t,s,bg,fg)=>`<rect x="${x}" y="${y}" width="${w}" height="74" rx="16" fill="${bg}"/>${T(x+w/2,y+32,t,'t-l','style="font-size:17px;fill:'+fg+'"')}${T(x+w/2,y+56,s,'t-s','style="font-size:14px"')}`;

SC.push({title:'What is amyloid?',steps:[
 "Amyloid is a protein that has folded the wrong way. Normally a protein folds into its own working shape. Amyloid proteins instead stack into flat, sticky layers called beta-pleated sheets.",
 "These sheets clump into long fibrils that the body can't break down. They pile up outside cells, in the extracellular space.",
 "As the deposits grow, they press on cells, stiffen tissue and block function. That's the damage. Many different proteins can do this, so the type of amyloid is named after the protein it came from."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Amyloid: a misfolded protein','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(150 170)"><path d="M-60 0 C-60 -50 0 -60 20 -30 C40 0 -10 20 10 40 C30 60 70 40 60 10" stroke="#2f9e60" stroke-width="8" fill="none" stroke-linecap="round"/></g>${T(150,262,'normal fold: works','t-s f-teal','style="font-size:15px;font-weight:700"')}
${ARR(250,170,320,170,'#d1344b')}${SHEET(340,140,4)}${T(415,262,'misfolded: β-pleated sheets','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${ARR(510,170,560,170,'#d1344b')}${[0,1,2].map(i=>`<rect x="580" y="${130+i*26}" width="180" height="16" rx="8" fill="#f2a3b5" stroke="#d27094" stroke-width="2"/>`).join('')}${T(670,262,'fibrils pile up outside cells','t-s f-coral','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2">${TISSUE(60,290,330,140,9)}<g class="up"><rect x="430" y="300" width="330" height="120" rx="18" fill="#13284d"/>${T(595,336,'deposits press on cells','t-l f-white','style="font-size:17px"')}${T(595,364,'tissue stiffens, organ fails','t-s f-white','style="font-size:15px"')}${T(595,394,'named after the source protein','t-s','style="font-size:15px;font-weight:700;fill:#ffd36b"')}</g></g>
</svg>`});

SC.push({title:'How to see amyloid',steps:[
 "On an ordinary H and E slide, amyloid looks like smooth, glassy pink material between cells, often around blood vessels.",
 "To confirm it, stain with Congo red. Amyloid takes up the dye and turns red under normal light.",
 "Then look under polarized light. The red deposits turn apple-green. This apple-green birefringence is the classic proof of amyloid, because the dye lines up along the stacked sheets."],
html:()=>{const V=(x,ring,core)=>`<g transform="translate(${x} 200)"><circle r="96" fill="${ring}"/><circle r="42" fill="${core}"/><circle r="20" fill="#fff"/></g>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'Congo red and apple-green','t-h2','data-s="0"')}
<g data-s="0">${V(140,'#f5c6d3','#fbe9ee')}${T(140,330,'H&E: glassy pink','t-l','style="font-size:17px"')}${T(140,356,'around a vessel','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up">${ARR(248,200,292,200)}${V(400,'#d8344f','#f5b4c0')}${T(400,330,'Congo red: red','t-l f-coral','style="font-size:17px"')}${T(400,356,'normal light','t-s','style="font-size:15px"')}</g>
<g data-s="2" class="up">${ARR(508,200,552,200)}<g transform="translate(660 200)"><circle r="104" fill="#111827"/></g>${V(660,'#7bd36b','#1b2a1b')}${T(660,330,'apple-green','t-l f-teal','style="font-size:17px"')}${T(660,356,'polarized light','t-s','style="font-size:15px"')}
<rect x="140" y="384" width="520" height="48" rx="20" fill="#13284d"/>${T(400,415,'apple-green birefringence = amyloid','t-l f-white','style="font-size:18px"')}</g>
</svg>`},fx:{2:'pop'}});

SC.push({title:'Systemic vs localized',steps:[
 "Amyloidosis comes in two broad kinds. In systemic amyloidosis, the protein circulates in the blood and deposits in many organs at once: kidneys, heart, liver, tongue, gut and nerves.",
 "In localized amyloidosis, the protein is made and deposited in a single organ, such as the brain in Alzheimer disease, or the pancreatic islets in type 2 diabetes.",
 "We'll start with the systemic types, AL and AA, then cover the localized ones."],
html:()=>{const body=(x,dots)=>`<g transform="translate(${x} 0)"><circle cx="0" cy="110" r="34" fill="#e3ecf9" stroke="#9fb0d6" stroke-width="3"/><rect x="-55" y="150" width="110" height="170" rx="40" fill="#e3ecf9" stroke="#9fb0d6" stroke-width="3"/>${dots}</g>`;
const many=[[0,128],[-20,190],[18,200],[-24,250],[22,262],[0,300]].map(([a,b],i)=>`<circle class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s" cx="${a}" cy="${b}" r="11" fill="#f2a3b5" stroke="#d27094" stroke-width="2"/>`).join('');
return `<svg viewBox="0 0 800 450">
${T(400,50,'Many organs, or one','t-h2','data-s="0"')}
<g data-s="0">${body(200,many)}${T(200,356,'Systemic','t-l f-coral','style="font-size:20px"')}${T(200,382,'carried in blood → many organs','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up">${body(560,`<circle class="tb popc" cx="0" cy="104" r="14" fill="#f2a3b5" stroke="#d27094" stroke-width="2"/>`)}${T(560,356,'Localized','t-l f-teal','style="font-size:20px"')}${T(560,382,'made and deposited in one organ','t-s','style="font-size:15px"')}</g>
<g data-s="2" class="up"><rect x="230" y="404" width="340" height="38" rx="16" fill="#13284d"/>${T(400,429,'systemic: AL and AA first','t-l f-white','style="font-size:16px"')}</g>
</svg>`}});

SC.push({title:'AL amyloid: primary',steps:[
 "Primary amyloidosis is systemic deposition of AL amyloid. The L stands for light chain: it's made from immunoglobulin light chains.",
 "The light chains come from a clone of plasma cells that makes too much of one antibody. This is a plasma cell dyscrasia, such as multiple myeloma.",
 "The extra light chains spill into the blood and urine, where they can be found as an M protein, or as Bence Jones protein in the urine. Some misfold and deposit as AL amyloid in many organs."],
html:()=>{const PC=(x,y)=>`<g transform="translate(${x} ${y})"><ellipse rx="34" ry="26" fill="#cfd8f3" stroke="#6b7fc4" stroke-width="2"/><circle cx="-12" r="12" fill="#3b4f9a"/></g>`;
return `<svg viewBox="0 0 800 450">
${T(400,50,'AL amyloid: from antibody light chains','t-h2','data-s="0"')}
<g data-s="0"><rect x="250" y="70" width="300" height="52" rx="20" fill="#13284d"/>${T(400,104,'AL = amyloid Light chain','t-l f-white','style="font-size:19px"')}</g>
<g data-s="1" class="up">${BOX(30,150,260,240,'#e3ecf9')}${T(160,182,'bone marrow','t-l','style="font-size:17px;fill:#1f4a8a"')}${[[90,240],[160,230],[230,245],[110,300],[180,300],[240,320],[150,355]].map(([a,b])=>PC(a,b)).join('')}${T(160,410,'one plasma cell clone (myeloma)','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2">${[0,1,2,3,4,5].map(i=>`<g class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s"><path transform="translate(${340+i*40} ${200+(i%2)*30})" d="M0 0 L14 0 M14 0 L20 -10" stroke="#e0a526" stroke-width="5" stroke-linecap="round"/></g>`).join('')}${ARR(300,250,330,230,'#a9b3c4')}
${PILL(440,300,'light chains in blood','#fff4d6','#7a5400',15)}${PILL(440,344,'urine: Bence Jones protein','#fff4d6','#7a5400',15)}
${ARR(560,240,600,240,'#d1344b')}${SHEET(610,214,3,'#e0a526',140)}${T(680,300,'AL amyloid','t-l f-coral','style="font-size:18px"')}${T(680,326,'many organs','t-s','style="font-size:15px"')}</g>
</svg>`}});

SC.push({title:'AA amyloid: secondary',steps:[
 "Secondary amyloidosis is systemic deposition of AA amyloid, made from serum amyloid A, or SAA.",
 "SAA is an acute phase reactant: the liver makes much more of it whenever there's inflammation. Over years of high SAA, some misfolds and deposits as AA amyloid.",
 "So think of long-lasting inflammation: rheumatoid arthritis, inflammatory bowel disease, ankylosing spondylitis, chronic infections like tuberculosis or osteomyelitis, and some cancers such as renal cell carcinoma."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'AA amyloid: from chronic inflammation','t-h2','data-s="0"')}
<g data-s="0"><rect x="230" y="70" width="340" height="52" rx="20" fill="#13284d"/>${T(400,104,'AA = from Serum Amyloid A','t-l f-white','style="font-size:19px"')}</g>
<g data-s="1" class="up"><path transform="translate(170 230)" d="M-100 -20 C-90 -70 20 -80 70 -50 C110 -26 100 30 60 46 C10 66 -60 60 -90 30 C-104 14 -104 0 -100 -20Z" fill="#b86a4a" stroke="#8a4a2a" stroke-width="3"/>${T(170,236,'liver','t-l f-white','style="font-size:18px"')}
${ARR(290,230,340,230,'#d1344b')}${[0,1,2,3,4,5,6].map(i=>`<circle class="tb popc" style="animation-delay:${(i*.15).toFixed(2)}s" cx="${370+(i%4)*30}" cy="${215+Math.floor(i/4)*30}" r="10" fill="#e0a526"/>`).join('')}${T(420,290,'SAA ↑↑ (acute phase)','t-s','style="font-size:15px;font-weight:700"')}
${ARR(500,230,540,230,'#d1344b')}${SHEET(560,204,3,'#e0a526',140)}${T(630,290,'AA amyloid','t-l f-coral','style="font-size:18px"')}${T(170,300,'inflammation → more SAA','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2">${['rheumatoid arthritis','IBD','ankylosing spondylitis','chronic infection (TB)','renal cell carcinoma'].map((t,i)=>`<g class="up" style="transition-delay:${(i*.15).toFixed(2)}s">${PILL([130,330,560,250,520][i],[350,350,350,400,400][i],t,'#fde8eb','#b3243a',15)}</g>`).join('')}</g>
</svg>`});

SC.push({title:'Familial Mediterranean fever',steps:[
 "A special cause of AA amyloid is familial Mediterranean fever. It's an autosomal recessive defect in neutrophil function, seen in people of Mediterranean origin, such as Turkish, Armenian, Arab and Sephardic Jewish families.",
 "Patients have repeated attacks of fever with acute serosal inflammation: pain in the abdomen from peritonitis, the chest from pleuritis, or a joint. The attacks can mimic appendicitis.",
 "Each attack drives SAA very high. Over the years, it deposits as AA amyloid, mainly in the kidneys. A MedPath addition: the gene is MEFV, and daily colchicine prevents attacks and amyloid."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Familial Mediterranean fever','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,76,360,140,'#e3ecf9')}${T(210,110,'neutrophil dysfunction','t-l','style="font-size:18px;fill:#1f4a8a"')}${PILL(210,152,'autosomal recessive','#fff','#1f4a8a',15)}${T(210,194,'Mediterranean origin','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up">${BOX(410,76,360,140,'#fde8eb')}${T(590,110,'attacks of fever + serosa','t-l f-coral','style="font-size:18px"')}${PILL(500,156,'peritonitis','#fff','#b3243a',14)}${PILL(610,156,'pleuritis','#fff','#b3243a',14)}${PILL(705,156,'joints','#fff','#b3243a',14)}${T(590,196,'can mimic appendicitis','t-s','style="font-size:15px"')}</g>
<g data-s="2"><g transform="translate(70 260)"><path d="M0 120 H460 M0 120 V0" stroke="#a9b3c4" stroke-width="2"/><path d="M0 110 L40 110 L60 20 L80 110 L150 110 L170 14 L190 110 L270 110 L290 10 L310 110 L390 110 L410 8 L430 110 L460 110" stroke="#d1344b" stroke-width="4" fill="none"/>${T(230,148,'each attack: SAA spikes','t-s','style="font-size:14px;font-weight:700"')}</g>
<g class="up"><rect x="560" y="250" width="210" height="160" rx="18" fill="#13284d"/>${T(665,284,'→ AA amyloid','t-l f-white','style="font-size:18px"')}${T(665,310,'mainly kidneys','t-s f-white','style="font-size:15px"')}${T(665,346,'MedPath addition:','t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"')}${T(665,370,'MEFV gene','t-s f-white','style="font-size:14px"')}${T(665,394,'colchicine prevents it','t-s f-white','style="font-size:14px"')}</g></g>
</svg>`});

SC.push({title:'What systemic amyloid does',steps:[
 "Systemic amyloid shows up in a few classic ways. The kidney is the most commonly involved organ: amyloid in the glomeruli leaks protein, causing nephrotic syndrome.",
 "In the heart, the stiff muscle can't relax and fill, giving a restrictive cardiomyopathy. Deposits in the conducting system cause arrhythmias.",
 "Other clues: an enlarged tongue, malabsorption from deposits in the gut, an enlarged liver and spleen, and, a MedPath addition, bruising around the eyes, called raccoon eyes, and carpal tunnel syndrome."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Where systemic amyloid strikes','t-h2','data-s="0"')}
<g data-s="0" class="up">${BOX(30,74,360,170,'#fde8eb')}<path transform="translate(100 160)" d="M0 -46 C-34 -46 -42 -8 -36 18 C-30 44 -6 52 10 40 C22 30 10 14 14 0 C18 -14 30 -20 24 -34 C18 -46 10 -46 0 -46Z" fill="#c9606b"/>${T(260,124,'Kidney','t-l f-coral','style="font-size:19px"')}${T(260,152,'most common organ','t-s','style="font-size:15px;font-weight:700"')}${T(260,182,'nephrotic syndrome','t-s','style="font-size:15px"')}${T(260,206,'(heavy proteinuria)','t-s','style="font-size:14px"')}</g>
<g data-s="1" class="up">${BOX(410,74,360,170,'#fde8eb')}<path transform="translate(480 160) scale(.9)" d="M0 40 C-60 0 -60 -50 -25 -50 C-8 -50 0 -36 0 -28 C0 -36 8 -50 25 -50 C60 -50 60 0 0 40Z" fill="#d1344b"/>${T(640,124,'Heart','t-l f-coral','style="font-size:19px"')}${T(640,152,'restrictive cardiomyopathy','t-s','style="font-size:15px;font-weight:700"')}${T(640,182,'stiff, can\'t fill','t-s','style="font-size:15px"')}${T(640,206,'arrhythmias','t-s','style="font-size:15px"')}</g>
<g data-s="2">${[['big tongue','#fff4d6','#7a5400'],['malabsorption','#fff4d6','#7a5400'],['big liver + spleen','#fff4d6','#7a5400'],['raccoon eyes*','#e3f5ea','#1f6b3c'],['carpal tunnel*','#e3f5ea','#1f6b3c']].map(([t,b,f],i)=>`<g class="up" style="transition-delay:${(i*.15).toFixed(2)}s">${PILL([130,330,560,230,520][i],[290,290,290,340,340][i],t,b,f,16)}</g>`).join('')}${T(400,396,'* MedPath addition','t-s f-teal','style="font-size:14px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Diagnosis and treatment',steps:[
 "Amyloidosis is diagnosed by tissue biopsy. You don't need to biopsy the heart or kidney first: the abdominal fat pad and the rectum are easy to sample and often contain amyloid.",
 "Stain with Congo red and look for apple-green birefringence. Then type the protein, because AL and AA are treated differently.",
 "Once deposited, amyloid can't be removed. Treatment aims to stop new amyloid forming, by controlling the inflammation or the plasma cell clone. Badly damaged organs may need a transplant."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Diagnose by biopsy','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,360,200,'#f6f8fb')}<ellipse cx="210" cy="160" rx="120" ry="52" fill="#fbe3a8" stroke="#d9b84a" stroke-width="3"/>${[[-50,-10],[0,8],[50,-6],[-20,24],[30,26]].map(([a,b])=>`<circle cx="${210+a}" cy="${160+b}" r="16" fill="#fdf0c8" stroke="#e8cf7a" stroke-width="2"/>`).join('')}<path d="M300 100 L240 150" stroke="#6b7280" stroke-width="5"/>
${T(210,244,'abdominal fat pad or rectum','t-l','style="font-size:17px"')}</g>
<g data-s="1" class="up">${BOX(410,74,360,200,'#e3f5ea')}${T(590,112,'Congo red','t-l f-coral','style="font-size:19px"')}${T(590,146,'apple-green under','t-s','style="font-size:15px"')}${T(590,168,'polarized light','t-s','style="font-size:15px"')}${PILL(590,220,'then type it: AL or AA?','#fff','#1f6b3c',15)}</g>
<g data-s="2" class="up"><rect x="30" y="296" width="740" height="132" rx="20" fill="#13284d"/>${T(400,332,'Deposited amyloid can\'t be removed','t-l f-white','style="font-size:19px"')}${T(400,364,'stop new amyloid: treat inflammation or the plasma cell clone','t-s f-white','style="font-size:15px"')}${T(400,394,'failed organ → transplant','t-s','style="font-size:15px;font-weight:700;fill:#ffd36b"')}</g>
</svg>`});

SC.push({title:'Checkpoint 1',steps:[
 "Checkpoint one. Pause and answer. First: a biopsy stained with Congo red shows what color under polarized light if amyloid is present? The answer: apple-green birefringence.",
 "Second: a man with multiple myeloma develops nephrotic syndrome and a big tongue. Which amyloid is it? The answer: AL amyloid, from immunoglobulin light chains.",
 "Third: a woman with long-standing rheumatoid arthritis develops heavy proteinuria. Which protein is the amyloid made from? The answer: serum amyloid A, giving AA amyloid."],
html:()=>{const Q=[['Congo red + polarized light: which color?','Apple-green birefringence'],['Myeloma + nephrotic syndrome + big tongue?','AL amyloid (light chains)'],['Rheumatoid arthritis for years + proteinuria?','AA amyloid (from SAA)']];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint 1: pause and answer','t-h2','data-s="0"')}
${Q.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`},fx:{0:'right',1:'right',2:'right'}});

SC.push({title:'Transthyretin: the heart',steps:[
 "Now the localized types, where amyloid builds up in one organ. Two involve the heart and the protein transthyretin, which normally carries thyroid hormone and vitamin A in the blood.",
 "Senile cardiac amyloidosis: normal, non-mutated transthyretin deposits in the heart of older adults. It's common, and usually causes no symptoms.",
 "Familial amyloid cardiomyopathy: a mutated transthyretin deposits in the heart and causes a restrictive cardiomyopathy. About 5 percent of African Americans carry the mutated gene. A MedPath addition: the common mutation is V122I, and drugs like tafamidis now stabilize transthyretin."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Transthyretin amyloid in the heart','t-h2','data-s="0"')}
<g data-s="0"><rect x="200" y="70" width="400" height="56" rx="20" fill="#e3ecf9"/>${T(400,96,'transthyretin (TTR)','t-l','style="font-size:19px;fill:#1f4a8a"')}${T(400,116,'carries thyroid hormone + vitamin A','t-s','style="font-size:14px"')}</g>
<g data-s="1" class="up">${BOX(30,150,360,270,'#f6f8fb')}${T(210,184,'Senile cardiac','t-l','style="font-size:19px"')}<path transform="translate(210 260) scale(1.1)" d="M0 40 C-60 0 -60 -50 -25 -50 C-8 -50 0 -36 0 -28 C0 -36 8 -50 25 -50 C60 -50 60 0 0 40Z" fill="#e8a0a0"/>${[[-20,-6],[16,8],[0,24]].map(([a,b])=>`<circle cx="${210+a}" cy="${260+b}" r="7" fill="#f2a3b5" stroke="#d27094"/>`).join('')}
${PILL(210,340,'normal (wild-type) TTR','#fff','#1f4a8a',15)}${T(210,384,'older adults · usually no symptoms','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="up">${BOX(410,150,360,270,'#fde8eb')}${T(590,184,'Familial cardiomyopathy','t-l f-coral','style="font-size:19px"')}<path transform="translate(590 260) scale(1.1)" d="M0 40 C-60 0 -60 -50 -25 -50 C-8 -50 0 -36 0 -28 C0 -36 8 -50 25 -50 C60 -50 60 0 0 40Z" fill="#c9505f"/>${[[-26,-10],[20,-8],[0,16],[-14,24],[18,22]].map(([a,b])=>`<circle cx="${590+a}" cy="${260+b}" r="9" fill="#f2a3b5" stroke="#d27094"/>`).join('')}
${PILL(590,330,'mutated TTR → restrictive','#fff','#b3243a',15)}${T(590,368,'5% of African Americans carry it','t-s','style="font-size:15px;font-weight:700"')}${T(590,396,'MedPath: V122I · tafamidis','t-s f-teal','style="font-size:14px;font-weight:700"')}</g>
</svg>`});

SC.push({title:'Islets and the brain',steps:[
 "In type 2 diabetes, amylin, a hormone made alongside insulin by the beta cells, deposits as amyloid inside the pancreatic islets.",
 "In Alzheimer disease, A beta amyloid deposits in the brain, forming amyloid plaques. It's cut from a larger protein, the beta-amyloid precursor protein, or APP.",
 "The gene for APP is on chromosome 21. People with Down syndrome have an extra copy, make more A beta, and often develop Alzheimer disease early, around age 40 or later."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Amyloid in the islets and the brain','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,360,350,'#fff4d6')}${T(210,108,'Type 2 diabetes','t-l','style="font-size:19px;fill:#7a5400"')}<g transform="translate(210 220)"><circle r="90" fill="#f6dba8" stroke="#d9b84a" stroke-width="3"/>${Array.from({length:10},(_,i)=>{const a=i*.63;return `<circle cx="${(Math.cos(a)*58).toFixed(0)}" cy="${(Math.sin(a)*58).toFixed(0)}" r="14" fill="#f1c27a"/><circle cx="${(Math.cos(a)*58).toFixed(0)}" cy="${(Math.sin(a)*58).toFixed(0)}" r="5" fill="#6b4f9a"/>`}).join('')}<ellipse class="tb popc" rx="30" ry="22" fill="#f2a3b5"/><ellipse class="tb popc" style="animation-delay:.4s" cx="40" cy="28" rx="14" ry="10" fill="#f2a3b5"/></g>
${T(210,350,'amylin deposits in the islets','t-s','style="font-size:15px;font-weight:700"')}${T(210,374,'(made with insulin by β cells)','t-s','style="font-size:14px"')}</g>
<g data-s="1" class="up">${BOX(410,74,360,350,'#e3ecf9')}${T(590,108,'Alzheimer disease','t-l','style="font-size:19px;fill:#1f4a8a"')}<path transform="translate(590 210)" d="M-100 20 C-110 -40 -60 -80 0 -80 C60 -80 110 -50 104 0 C100 40 70 60 30 58 C10 70 -20 70 -40 56 C-80 60 -100 46 -100 20Z" fill="#f3d3dc" stroke="#d27094" stroke-width="3"/>
${[[-50,-30],[20,-40],[60,0],[-20,20],[30,30]].map(([a,b],i)=>`<g class="tb popc" style="animation-delay:${(i*.2).toFixed(1)}s"><circle cx="${590+a}" cy="${210+b}" r="13" fill="#d1344b" opacity=".75"/></g>`).join('')}
${T(590,310,'Aβ plaques','t-l f-coral','style="font-size:17px"')}${T(590,336,'cut from APP','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="2" class="pop tb"><rect x="430" y="352" width="320" height="62" rx="16" fill="#13284d"/>${T(590,378,'APP gene: chromosome 21','t-l f-white','style="font-size:16px"')}${T(590,402,'Down syndrome → early Alzheimer','t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"')}</g>
</svg>`});

SC.push({title:'Dialysis and medullary thyroid cancer',steps:[
 "Dialysis-associated amyloidosis: beta-2 microglobulin, part of the MHC class one molecule, is normally cleared by the kidneys and isn't removed well by dialysis. After years on dialysis it builds up and deposits in joints and around tendons, causing joint pain and carpal tunnel syndrome.",
 "Medullary carcinoma of the thyroid is a tumor of the C cells, which make calcitonin. The calcitonin deposits as amyloid within the tumor, so the biopsy shows tumor cells in an amyloid background.",
 "A MedPath addition: other localized types include isolated atrial amyloid, made from atrial natriuretic peptide, and amyloid nodules in the skin or airways."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Joints and thyroid tumors','t-h2','data-s="0"')}
<g data-s="0">${BOX(30,74,360,300,'#e3ecf9')}${T(210,108,'Dialysis-associated','t-l','style="font-size:19px;fill:#1f4a8a"')}
<g transform="translate(210 210)"><rect x="-26" y="-80" width="52" height="70" rx="22" fill="#f2e6d6" stroke="#c9b08a" stroke-width="3"/><rect x="-26" y="10" width="52" height="70" rx="22" fill="#f2e6d6" stroke="#c9b08a" stroke-width="3"/><ellipse class="tb popc" cx="-30" cy="0" rx="14" ry="20" fill="#f2a3b5"/><ellipse class="tb popc" style="animation-delay:.3s" cx="30" cy="0" rx="14" ry="20" fill="#f2a3b5"/></g>
${T(210,320,'β2-microglobulin in joints','t-s','style="font-size:15px;font-weight:700"')}${T(210,344,'joint pain · carpal tunnel','t-s','style="font-size:15px"')}</g>
<g data-s="1" class="up">${BOX(410,74,360,300,'#fde8eb')}${T(590,108,'Medullary thyroid carcinoma','t-l f-coral','style="font-size:18px"')}
<g transform="translate(590 210)"><path d="M-90 -10 C-90 -60 -30 -60 -10 -30 C0 -14 0 -14 10 -30 C30 -60 90 -60 90 -10 C90 40 40 60 0 30 C-40 60 -90 40 -90 -10Z" fill="#e8a0a0" stroke="#c96262" stroke-width="3"/>${[[-50,-10],[-30,10],[40,-12],[56,10]].map(([a,b])=>`<circle cx="${a}" cy="${b}" r="8" fill="#6b4f9a"/>`).join('')}<ellipse class="tb popc" cx="-40" cy="0" rx="26" ry="16" fill="#f2a3b5" opacity=".85"/><ellipse class="tb popc" cx="48" cy="0" rx="24" ry="16" fill="#f2a3b5" opacity=".85"/></g>
${T(590,320,'C cells → calcitonin','t-s','style="font-size:15px;font-weight:700"')}${T(590,344,'amyloid within the tumor','t-s','style="font-size:15px"')}</g>
<g data-s="2" class="up"><rect x="30" y="388" width="740" height="46" rx="16" fill="#e3f5ea"/>${T(400,418,'MedPath addition: isolated atrial (ANP) · skin and airway nodules','t-l f-teal','style="font-size:15px"')}</g>
</svg>`});

SC.push({title:'Checkpoint 2',steps:[
 "Checkpoint two. Pause and answer. First: a man on hemodialysis for twelve years has shoulder pain and carpal tunnel syndrome. Which protein has deposited? The answer: beta-2 microglobulin.",
 "Second: a thyroid nodule biopsy shows tumor cells in an amyloid background, and serum calcitonin is high. What's the tumor? The answer: medullary carcinoma of the thyroid.",
 "Third: why do people with Down syndrome develop Alzheimer disease early? The answer: the APP gene is on chromosome 21, so the extra copy makes more A beta amyloid."],
html:()=>{const Q=[['Years of dialysis + carpal tunnel: which protein?','β2-microglobulin'],['Thyroid tumor in amyloid + high calcitonin?','Medullary thyroid carcinoma'],['Down syndrome → early Alzheimer: why?','APP gene on chromosome 21']];
return `<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint 2: pause and answer','t-h2','data-s="0"')}
${Q.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`},fx:{0:'right',1:'right',2:'right'}});

SC.push({title:'Summary: amyloid types at a glance',steps:[
 "Let's line up the types. Systemic: AL amyloid from light chains in plasma cell dyscrasias like myeloma, and AA amyloid from serum amyloid A in chronic inflammation and familial Mediterranean fever.",
 "Localized: transthyretin in the heart, normal in senile cardiac amyloidosis and mutated in familial cardiomyopathy. Amylin in the islets in type 2 diabetes. A beta in Alzheimer disease. Beta-2 microglobulin in dialysis. Calcitonin in medullary thyroid cancer.",
 "And the rules that tie it together: amyloid is misfolded protein in beta-pleated sheets, it's proved by Congo red with apple-green birefringence, and once it's deposited it can't be removed."],
html:()=>{const R=[['AL','Ig light chains','myeloma, plasma cell dyscrasia',0],['AA','serum amyloid A','chronic inflammation, FMF',0],['ATTR','transthyretin','senile (normal) · familial (mutated)',1],['Amylin','islet hormone','type 2 diabetes',1],['Aβ','from APP (chr 21)','Alzheimer, Down syndrome',1],['β2-micro','MHC I part','long-term dialysis',1],['Calcitonin','C-cell hormone','medullary thyroid cancer',1]];
return `<svg viewBox="0 0 800 450">
${T(400,46,'Amyloid at a glance','t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(110,84,'Type','t-l f-white','style="font-size:15px"')}${T(330,84,'Protein','t-l f-white','style="font-size:15px"')}${T(600,84,'Setting','t-l f-white','style="font-size:15px"')}</g>
${R.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up" style="transition-delay:${((i%5)*.15).toFixed(2)}s"><rect x="20" y="${102+i*40}" width="760" height="35" rx="10" fill="${s?'#f6f8fb':'#fde8eb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(110,125+i*40,a,'t-l '+(s?'f-teal':'f-coral'),'style="font-size:15px"')}${T(330,125+i*40,b,'t-s','style="font-size:14px"')}${T(600,125+i*40,c,'t-s','style="font-size:14px"')}</g>`).join('')}
<g data-s="2" class="pop tb"><rect x="40" y="388" width="720" height="50" rx="18" fill="#13284d"/>${T(400,419,'β-pleated sheets · Congo red apple-green · can\'t be removed','t-l f-white','style="font-size:16px"')}</g>
</svg>`}});

const Q=[
 {q:"Amyloid proteins are misfolded into which structure?",o:["β-pleated sheets","α-helices","Triple helices"],a:0,w:"Misfolded proteins stack into β-pleated sheets that clump into fibrils and deposit outside cells."},
 {q:"Which finding confirms amyloid on a biopsy?",o:["Apple-green birefringence with Congo red under polarized light","Prussian blue staining","Periodic acid–Schiff positivity alone"],a:0,w:"Congo red stains amyloid red; under polarized light it turns apple-green because the dye lines up along the stacked sheets."},
 {q:"AL amyloid is derived from:",o:["Immunoglobulin light chains","Serum amyloid A","Transthyretin"],a:0,w:"AL = amyloid light chain, from a clone of plasma cells, as in multiple myeloma."},
 {q:"Serum amyloid A rises because it is:",o:["An acute phase reactant made by the liver","A product of plasma cells","Released from injured cardiac muscle"],a:0,w:"The liver makes much more SAA during inflammation. Years of high SAA lead to AA amyloid."},
 {q:"Familial Mediterranean fever leads to which type of amyloid?",o:["AA","AL","ATTR"],a:0,w:"Repeated attacks of fever and serositis drive SAA very high, which deposits as AA amyloid, mainly in the kidneys."},
 {q:"Which organ is most commonly involved in systemic amyloidosis?",o:["Kidney","Brain","Lung"],a:0,w:"Glomerular amyloid leaks protein, causing nephrotic syndrome."},
 {q:"Amyloid in the heart typically causes which pattern?",o:["Restrictive cardiomyopathy","Dilated cardiomyopathy","Hypertrophic obstructive cardiomyopathy"],a:0,w:"Stiff muscle can't relax and fill; deposits in the conducting system also cause arrhythmias."},
 {q:"Which site is easy to biopsy to diagnose systemic amyloidosis?",o:["Abdominal fat pad","Cerebral cortex","Bone marrow of the skull"],a:0,w:"The abdominal fat pad and rectum are easy to sample and often contain amyloid."},
 {q:"Familial amyloid cardiomyopathy is caused by deposits of:",o:["Mutated transthyretin","Atrial natriuretic peptide","β2-microglobulin"],a:0,w:"About 5% of African Americans carry a mutated transthyretin gene. Normal transthyretin causes senile cardiac amyloidosis."},
 {q:"Amyloid within a thyroid tumor is made of:",o:["Calcitonin","Thyroglobulin","Thyroxine"],a:0,w:"Medullary thyroid carcinoma arises from C cells that make calcitonin, which deposits as amyloid within the tumor."}];
const V=[
 {t:"Swollen legs and a big tongue",s:"A 64-year-old man has six months of leg swelling, fatigue and a tongue that now leaves tooth marks on its edges. Urine shows heavy proteinuria. Serum protein electrophoresis shows a monoclonal spike, and a fat pad biopsy shows apple-green birefringence with Congo red.",q:"What is the amyloid made of?",o:["Immunoglobulin light chains","Serum amyloid A","Mutated transthyretin","β2-microglobulin","Amylin"],a:0,w:["A monoclonal spike means a plasma cell clone; its excess light chains misfold into AL amyloid, causing nephrotic syndrome and macroglossia.","SAA gives AA amyloid in chronic inflammation; there's no inflammatory disease here, and there is a monoclonal protein.","Mutated transthyretin mainly affects the heart and doesn't cause a monoclonal spike.","β2-microglobulin amyloid is seen after years of dialysis, in joints.","Amylin deposits locally in the islets in type 2 diabetes."]},
 {t:"Attacks of fever since childhood",s:"A 26-year-old man of Armenian descent has had attacks of fever with severe abdominal pain lasting 2–3 days since childhood. Twice he was taken to surgery for suspected appendicitis, and his appendix was normal. Now he has heavy proteinuria.",q:"What is the most likely cause of his proteinuria?",o:["AA amyloid in the kidneys","AL amyloid from myeloma","Post-streptococcal glomerulonephritis","Lupus nephritis","Dialysis-associated amyloidosis"],a:0,w:["Familial Mediterranean fever: each attack drives SAA high, which deposits as AA amyloid, mainly in the kidneys. Colchicine prevents both.","He's young with no monoclonal protein; recurrent fever with serositis points to FMF.","Post-streptococcal disease follows an infection and causes nephritic, not long-standing, nephrotic findings.","Nothing suggests lupus; the recurrent attacks since childhood and normal appendix point to FMF.","He isn't on dialysis."]},
 {t:"A stiff heart",s:"A 72-year-old African American man has increasing shortness of breath and leg swelling. Echocardiography shows thick ventricular walls that fill poorly, with normal pumping. He has no monoclonal protein. Genetic testing finds a variant in the transthyretin gene.",q:"What is the diagnosis?",o:["Familial amyloid cardiomyopathy","Senile cardiac amyloidosis","Hypertrophic cardiomyopathy","Dilated cardiomyopathy","AL amyloidosis"],a:0,w:["Mutated transthyretin deposits in the heart, causing a restrictive cardiomyopathy. About 5% of African Americans carry such a variant.","Senile cardiac amyloidosis involves normal (wild-type) transthyretin, not a mutated gene.","HCM is a sarcomere gene disorder, often with outflow obstruction, not a transthyretin variant.","Dilated cardiomyopathy shows thin walls and poor pumping.","AL amyloidosis would come with a monoclonal protein."]},
 {t:"Pain after years of dialysis",s:"A 58-year-old woman has been on hemodialysis for 14 years for kidney failure. She now has numbness of her thumb and first two fingers at night, and pain in both shoulders.",q:"Which protein is most likely depositing?",o:["β2-microglobulin","Calcitonin","Serum amyloid A","Immunoglobulin light chains","Aβ"],a:0,w:["β2-microglobulin is normally cleared by the kidneys and isn't removed well by dialysis; it deposits in joints and the carpal tunnel.","Calcitonin amyloid is found in medullary thyroid carcinoma.","AA amyloid needs chronic inflammation.","There's no sign of a plasma cell disorder.","Aβ deposits in the brain in Alzheimer disease."]}];
ANIM.lesson({slug:"amyloidosis",audio:1,les:["p-amyloid","p-accum"],title:"Amyloidosis",crumb:"Pathology · Cell injury, adaptation and death",
 lede:"How misfolded proteins pile up in tissue: what amyloid is and how to prove it, AL and AA systemic amyloidosis, what they do to organs, and the localized types.",
 recap:`<table class="tbl"><thead><tr><th>Type</th><th>Protein</th><th>Setting</th></tr></thead><tbody>
<tr><td>AL (systemic)</td><td>Ig light chains</td><td>Plasma cell dyscrasia, multiple myeloma</td></tr>
<tr><td>AA (systemic)</td><td>Serum amyloid A (acute phase)</td><td>Chronic inflammation (RA, IBD, TB), some cancers, FMF</td></tr>
<tr><td>Senile cardiac</td><td>Normal transthyretin</td><td>Older adults, usually no symptoms</td></tr>
<tr><td>Familial cardiomyopathy</td><td>Mutated transthyretin</td><td>Restrictive cardiomyopathy; 5% of African Americans carry it</td></tr>
<tr><td>Type 2 diabetes</td><td>Amylin</td><td>Pancreatic islets</td></tr>
<tr><td>Alzheimer disease</td><td>Aβ (from APP, chromosome 21)</td><td>Brain plaques; early in Down syndrome</td></tr>
<tr><td>Dialysis-associated</td><td>β2-microglobulin</td><td>Joints, carpal tunnel</td></tr>
<tr><td>Medullary thyroid carcinoma</td><td>Calcitonin</td><td>Within the tumor</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Amyloid:</b> misfolded protein, β-pleated sheets, extracellular; Congo red → apple-green birefringence.</div>
<div class="pearl"><b>Systemic findings:</b> nephrotic syndrome (kidney most common), restrictive cardiomyopathy or arrhythmia, big tongue, malabsorption, hepatosplenomegaly.</div>
<div class="pearl"><b>Diagnosis:</b> biopsy of abdominal fat pad or rectum. Deposits can't be removed; damaged organs may need transplant.</div>
<div class="pearl"><b>FMF:</b> autosomal recessive neutrophil defect, fever + serositis, AA amyloid in kidneys; colchicine (MedPath addition).</div></div>`,quiz:Q,cases:V});
