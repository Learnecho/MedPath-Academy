/* ---------- scenes ---------- */

SC.push({title:'Why red cells shrink',steps:[
 "In the marrow, a red cell precursor divides as it fills with hemoglobin. When the hemoglobin reaches its target, the divisions stop.",
 "If hemoglobin arrives on time, you get normal-sized cells. If it builds too slowly, the precursor squeezes in an extra division while it waits, leaving smaller, paler cells.",
 "So every microcytic anemia is really a hemoglobin-production problem: small cells (MCV under 80) that are usually pale, or hypochromic."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Why do red cells shrink?','t-h2','data-s="0"')}
<g data-s="0"><g transform="translate(140 225)"><circle r="72" fill="#e3d3ee" stroke="#b9a2d1" stroke-width="2"/><circle cx="-14" cy="-10" r="30" fill="#5b4a8a"/></g>
<rect x="238" y="150" width="28" height="160" rx="14" fill="#f1f3f7" stroke="#c7cfdc" stroke-width="2"/>
<rect class="fillup" data-s="0" x="242" y="154" width="20" height="152" rx="10" fill="#d1344b"/>
${T(252,338,'Hb','t-l','style="font-size:19px"')}${T(140,368,'Divides until the','t-s','style="font-size:18px"')}${T(140,392,'hemoglobin is full','t-s','style="font-size:18px"')}</g>
<g data-s="1" class="up"><rect x="310" y="78" width="470" height="160" rx="18" fill="#e3f5ea"/>
${T(545,112,'Hemoglobin on time','t-l f-teal')}<circle cx="370" cy="178" r="22" fill="#e3d3ee"/><circle cx="364" cy="174" r="9" fill="#5b4a8a"/>${ARR(400,178,455,178)}${RBC(510,178,44)}
${T(670,174,'Normal size','t-l','style="font-size:20px"')}${T(670,202,'MCV 80–100','t-s')}</g>
<g data-s="1" class="up d1"><rect x="310" y="252" width="470" height="160" rx="18" fill="#fde8eb"/>
${T(545,286,'Hemoglobin too slow','t-l f-coral')}<circle cx="370" cy="352" r="22" fill="#e3d3ee"/><circle cx="364" cy="348" r="9" fill="#5b4a8a"/>${ARR(400,352,445,352)}${T(422,332,'+1 split','t-s','style="font-size:15px"')}
${HYP(487,352,27)}${HYP(552,352,27)}${T(680,348,'Small &amp; pale','t-l','style="font-size:20px"')}${T(680,376,'MCV &lt; 80','t-s')}</g>
<g data-s="2" class="pop tb"><rect x="20" y="408" width="260" height="36" rx="18" fill="#13284d"/>${T(150,432,'A hemoglobin problem','t-l f-white','style="font-size:18px"')}</g>
</svg>`});

SC.push({title:'Three ingredients, four causes',steps:[
 "Hemoglobin is built from three ingredients: iron and protoporphyrin, which join to make heme, plus globin chains.",
 "Iron problems give two causes: not enough iron (iron deficiency anemia) or iron locked away where the marrow can't use it (anemia of chronic disease).",
 "If iron is there but heme assembly breaks down, iron piles up unused: sideroblastic anemia.",
 "And if the globin chains are missing, that's thalassemia. Three ingredients, four classic causes."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Hemoglobin has three ingredients','t-h2','data-s="0"')}
<g data-s="0" class="up"><rect x="60" y="100" width="180" height="70" rx="16" fill="#f8e7b8" stroke="#d9b45a" stroke-width="2"/>${T(150,144,'Iron','t-l')}
${T(275,146,'+','t-big','style="font-size:40px"')}<rect x="310" y="100" width="190" height="70" rx="16" fill="#efe0f2" stroke="#c39bd0" stroke-width="2"/>${T(405,144,'Protoporphyrin','t-l','style="font-size:21px"')}
${T(540,146,'+','t-big','style="font-size:40px"')}<rect x="575" y="100" width="170" height="70" rx="16" fill="#dde8f7" stroke="#8fa9cf" stroke-width="2"/>${T(660,144,'Globin','t-l')}
<path d="M65 186 Q65 200 85 200 H265 Q282 200 282 216 Q282 200 300 200 H478 Q495 200 495 186" fill="none" stroke="#a9b3c4" stroke-width="3"/>${T(282,240,'= Heme','t-l','style="font-size:20px"')}
<path d="M580 186 Q580 200 600 200 H720 Q740 200 740 186" fill="none" stroke="#a9b3c4" stroke-width="3"/>${T(660,240,'= Globin chains','t-l','style="font-size:20px"')}</g>
<g data-s="1">${node(150,292,'Iron deficiency','#fde8eb','#b3243a')}${T(150,328,'no iron','t-s','style="font-size:17px"')}${node(150,372,'Chronic disease','#fde8eb','#b3243a')}${T(150,408,'iron locked away','t-s','style="font-size:17px"')}</g>
<g data-s="2">${node(405,292,'Sideroblastic','#f3e6f6','#6b3a85')}${T(405,328,'heme assembly fails','t-s','style="font-size:17px"')}</g>
<g data-s="3">${node(660,292,'Thalassemias','#e3ecf9','#1f4a8a')}${T(660,328,'globin chains missing','t-s','style="font-size:17px"')}</g>
</svg>`});

SC.push({title:'Following iron',steps:[
 "Iron comes from food. Heme iron from meat is absorbed easily; non-heme iron from plants less so.",
 "It's absorbed in the duodenum: enterocytes take iron in through DMT1 and release it into the blood through ferroportin.",
 "In the blood, iron rides on transferrin, a carrier protein, to the marrow, where it goes into new hemoglobin.",
 "Extra iron is stored as ferritin, mostly in the liver and in macrophages, ready for later."],
html:()=>{const dots=(p,n,d)=>{let s='';for(let i=0;i<n;i++)s+=`<circle r="7" fill="#d79a12" stroke="#8a5f00" stroke-width="1.5"><animateMotion dur="${d}s" begin="-${(i*d/n).toFixed(2)}s" repeatCount="indefinite" path="${p}"/></circle>`;return s};
return `<svg viewBox="0 0 800 450">
${T(400,48,'Following iron through the body','t-h2','data-s="0"')}
<g data-s="0"><circle cx="90" cy="200" r="58" fill="#fff" stroke="#c7cfdc" stroke-width="3"/><ellipse cx="72" cy="192" rx="26" ry="17" fill="#8e3b2e"/><path d="M98 210 q18 -28 30 -4 q-14 18 -30 4z" fill="#3f9a4a"/>
${T(90,290,'Meat: heme iron','t-s','style="font-size:17px"')}${T(90,314,'Plants: non-heme','t-s','style="font-size:17px"')}</g>
<g data-s="1"><rect x="190" y="125" width="160" height="150" rx="18" fill="#fbeee3" stroke="#e2c4a6" stroke-width="2"/>${T(270,112,'Duodenum cell','t-l','style="font-size:19px"')}
<rect x="183" y="182" width="16" height="36" rx="5" fill="#1f8a4c"/><rect x="342" y="182" width="16" height="36" rx="5" fill="#13284d"/>
${T(200,172,'DMT1','t-s','style="font-size:15px;font-weight:700"')}${T(340,240,'ferroportin','t-s','style="font-size:15px;font-weight:700"')}
${dots('M148 200 H350',3,2.4)}</g>
<g data-s="2"><path d="M350 200 H580 C620 200 625 110 640 110 M580 200 C620 200 625 320 640 320" stroke="#f6caca" stroke-width="34" fill="none" stroke-linecap="round"/>
<rect x="630" y="70" width="150" height="80" rx="16" fill="#f6e6d4" stroke="#d9b892" stroke-width="2"/>${T(705,104,'Marrow','t-l','style="font-size:20px"')}${T(705,130,'makes Hb','t-s','style="font-size:16px"')}
${T(465,250,'transferrin carries it','t-s','style="font-size:17px"')}${dots('M350 200 H580 C620 200 625 110 660 110',4,3)}</g>
<g data-s="3"><rect x="630" y="282" width="150" height="86" rx="16" fill="#eef2f8" stroke="#a9b8cf" stroke-width="2"/>${T(705,316,'Ferritin','t-l','style="font-size:20px"')}${T(705,342,'liver · macrophages','t-s','style="font-size:14px"')}
${dots('M580 200 C620 200 625 320 660 320',2,3)}${T(705,398,'storage','t-s','style="font-size:17px"')}</g>
</svg>`}});

SC.push({title:'Reading iron studies',steps:[
 "Think of transferrin as trucks with seats for iron. Serum iron measures the iron actually riding in the blood.",
 "TIBC (total iron-binding capacity) counts all the seats, which means how much transferrin there is. The liver builds more trucks when iron stores are low.",
 "Percent saturation is filled seats divided by total seats.",
 "Ferritin reflects the iron in the warehouse, the body's stores. It's the single best test of iron stores, but it also rises with inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Reading iron studies','t-h2','data-s="0"')}
<g data-s="0">${truck(40,110,2)}${truck(200,110,1)}${truck(360,110,1)}
${T(260,222,'Serum iron = iron riding in the blood','t-l','style="font-size:19px"')}</g>
<g data-s="1"><rect x="34" y="96" width="482" height="80" rx="14" fill="none" stroke="#1f8a4c" stroke-width="3" stroke-dasharray="8 6"/>${T(260,266,'TIBC = all the seats (transferrin)','t-l f-teal','style="font-size:19px"')}</g>
<g data-s="2">${T(260,310,'Saturation = filled ÷ all seats','t-l','style="font-size:19px"')}${T(260,360,'4 ÷ 12 ≈ 33%','t-big','style="font-size:38px"')}</g>
<g data-s="3"><path d="M570 120 L665 70 L760 120 V260 H570 Z" fill="#eef2f8" stroke="#8fa9cf" stroke-width="3"/>
${[0,1,2,3,4,5].map(i=>`<rect x="${592+(i%3)*50}" y="${150+Math.floor(i/3)*48}" width="38" height="38" rx="5" fill="#d79a12" stroke="#8a5f00" stroke-width="1.5"/>`).join('')}
${T(665,300,'Ferritin = iron in the','t-l','style="font-size:19px"')}${T(665,326,'warehouse (stores)','t-l','style="font-size:19px"')}${T(665,356,'best test of stores','t-s','style="font-size:16px"')}</g>
</svg>`});

SC.push({title:'Iron deficiency: the stages',steps:[
 "Iron deficiency develops in stages. First the warehouse empties: ferritin falls, and the liver makes more transferrin, so TIBC rises.",
 "Next, iron in the blood drops: serum iron and saturation fall.",
 "Then hemoglobin production slows and anemia appears. Early on, the cells are still normal-sized.",
 "Finally the cells become small and pale, and their sizes vary, so the RDW rises."],
html:()=>{const col=(i,x,title,ico,a,b)=>`<g data-s="${i}" class="up"><rect x="${x-88}" y="80" width="176" height="300" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>
${T(x,72,(i+1)+'','t-l f-coral','style="font-size:16px"')}${T(x,118,title[0],'t-l','style="font-size:18px"')}${T(x,140,title[1],'t-l','style="font-size:18px"')}${ico}
${T(x,318,a,'t-l f-coral','style="font-size:18px"')}${T(x,348,b,'t-l f-coral','style="font-size:18px"')}</g>${i<3?ARR(x+90,230,x+102,230):''}`;
return `<svg viewBox="0 0 800 450">
${col(0,105,['Stores','drain'],`<path d="M50 190 L105 160 L160 190 V270 H50 Z" fill="#eef2f8" stroke="#8fa9cf" stroke-width="2"/><rect x="88" y="236" width="30" height="30" rx="4" fill="#d79a12"/>`,'ferritin ↓','TIBC ↑')}
${col(1,300,['Blood iron','falls'],`<g transform="translate(300 225) scale(.95)">${truck(-71,-25,0)}</g>`,'serum iron ↓','saturation ↓')}
${col(2,495,['Anemia,','normal size'],`${RBC(470,225,28)}${RBC(527,225,28)}`,'Hb ↓','MCV normal')}
${col(3,690,['Small, pale','cells'],`${HYP(652,212,18)}${HYP(700,236,24)}${HYP(728,200,14)}${HYP(664,250,16)}`,'MCV &lt; 80','RDW ↑')}
${T(400,420,'Iron deficiency develops in stages','t-s','data-s="0" style="font-size:17px"')}
</svg>`}});

SC.push({title:'Iron deficiency: causes and clues',steps:[
 "Iron deficiency is the most common anemia worldwide, and in adults the usual cause is blood loss: heavy periods in younger women, and GI bleeding in men and older women, where colon cancer must be ruled out.",
 "It can also come from low intake or uptake (infants, poor diets, celiac disease, gastrectomy) or from higher demand, as in pregnancy and growth.",
 "Look for spoon-shaped nails (koilonychia), pica (cravings for ice or clay), pencil cells on the smear and a high RDW.",
 "Plummer–Vinson syndrome: iron deficiency anemia with an esophageal web and atrophic glossitis, causing difficulty swallowing. Treat with iron, and always find the cause."],
html:()=>`<svg viewBox="0 0 800 450">
${card(30,40,0,`<path d="M88 92 C70 120 62 136 62 150 a26 26 0 0 0 52 0 c0 -14 -8 -30 -26 -58z" fill="#d1344b"/>`,'Blood loss: #1 cause','Periods in young women;','GI bleed in older adults')}
${card(410,40,1,`<ellipse cx="470" cy="140" rx="40" ry="14" fill="#c7d7ee"/><path d="M430 128 a40 30 0 0 0 80 0z" fill="#dde8f7" stroke="#8fa9cf" stroke-width="2"/>`,'Low intake or uptake','Infants, poor diet,','celiac, gastrectomy')}
${card(30,236,2,`<path d="M60 340 V300 a28 28 0 0 1 56 0 V340 Z" fill="#f2d2c0" stroke="#c99a80" stroke-width="2"/><path d="M68 300 q20 18 40 0" fill="none" stroke="#c99a80" stroke-width="3"/>`,'Clues','Spoon nails, pica,','pencil cells, ↑ RDW')}
${card(410,236,3,`<rect x="452" y="282" width="36" height="100" rx="14" fill="#f6d5d9" stroke="#d58f99" stroke-width="2"/><line x1="452" y1="320" x2="480" y2="320" stroke="#b3243a" stroke-width="5"/>`,'Plummer–Vinson','IDA + esophageal web','+ atrophic glossitis')}
</svg>`});

SC.push({title:'Anemia of chronic disease',steps:[
 "Chronic inflammation, such as rheumatoid arthritis, chronic infection or cancer, releases IL-6. IL-6 tells the liver to make hepcidin.",
 "Hepcidin shuts ferroportin, the iron exit door. Iron gets trapped inside macrophages and gut cells, so the marrow goes short even though the body has plenty.",
 "Why? Bacteria need iron, so locking it away is a defense. The labs: low serum iron, low TIBC, high ferritin and low saturation.",
 "Inflammation also blunts the response to erythropoietin. Treat the underlying disease; EPO helps in kidney disease and some cancers. It's the most common anemia in hospitalized patients."],
html:()=>{const lock=(x,y)=>`<g class="tb pop" data-s="1"><rect x="${x-11}" y="${y-4}" width="22" height="18" rx="3" fill="#13284d"/><path d="M${x-7} ${y-4} v-6 a7 7 0 0 1 14 0 v6" fill="none" stroke="#13284d" stroke-width="3"/></g>`;
let fe='';[[-30,-10],[-5,10],[20,-20],[10,25],[-25,22],[30,5],[0,-30]].forEach(([a,b])=>fe+=`<circle cx="${a}" cy="${b}" r="6" fill="#d79a12"/>`);
return `<svg viewBox="0 0 800 450">
${T(400,48,'Anemia of chronic disease','t-h2','data-s="0"')}
<g data-s="0"><circle cx="80" cy="140" r="44" fill="#fde2cf" stroke="#ea9a63" stroke-width="2"/><path d="M80 112 c14 18 20 28 8 44 c-4 -10 -10 -12 -14 -4 c-8 -12 -6 -26 6 -40z" fill="#ef6b2f"/>
${T(80,212,'Inflammation','t-l','style="font-size:18px"')}${ARR(128,140,170,140)}${node(215,140,'IL-6','#fff3e6','#a2521b')}${ARR(252,140,292,140)}
<path d="M300 112 C340 96 410 104 420 130 C428 158 380 172 330 166 C300 162 292 126 300 112Z" fill="#8a4b2f"/>${T(360,146,'Liver','t-l f-white','style="font-size:18px"')}
${ARR(424,140,462,140)}${node(530,140,'Hepcidin','#fff1c2','#7a5400')}</g>
<g data-s="1"><path d="M530 162 C530 220 260 210 250 262 M530 162 C530 220 470 230 470 262" stroke="#e0c46a" stroke-width="3" stroke-dasharray="6 6" fill="none"/>
${MAC(220,340,.95,`<g>${fe}</g>`)}<rect x="284" y="322" width="12" height="34" rx="4" fill="#13284d"/>${lock(290,318)}
<rect x="400" y="290" width="130" height="110" rx="16" fill="#fbeee3" stroke="#e2c4a6" stroke-width="2"/><g transform="translate(455 345) scale(.7)">${fe}</g><rect x="524" y="328" width="12" height="34" rx="4" fill="#13284d"/>${lock(530,324)}
${T(220,432,'Macrophage','t-s','style="font-size:16px"')}${T(465,432,'Gut cell','t-s','style="font-size:16px"')}</g>
<g data-s="2"><rect x="590" y="230" width="190" height="190" rx="18" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${T(685,262,'Labs','t-l','style="font-size:19px"')}
${T(685,298,'Serum iron ↓','t-s','style="font-size:18px;font-weight:700"')}${T(685,330,'TIBC ↓','t-s','style="font-size:18px;font-weight:700"')}${T(685,362,'Ferritin ↑','t-s f-coral','style="font-size:18px;font-weight:700"')}${T(685,394,'Saturation ↓','t-s','style="font-size:18px;font-weight:700"')}</g>
<g data-s="3">${node(695,140,'↓ EPO response','#e3ecf9','#1f4a8a')}</g>
</svg>`}});

SC.push({title:'Sideroblastic anemia',steps:[
 "Heme is assembled inside the mitochondria. The first and rate-limiting step, ALA synthase, needs vitamin B6. At the end, ferrochelatase inserts iron into protoporphyrin to make heme.",
 "If the line breaks, iron keeps arriving with nothing to attach to. It piles up in mitochondria clustered around the nucleus, giving a ring sideroblast on Prussian blue stain.",
 "Causes include an inherited ALAS2 defect (X-linked), alcohol, lead, vitamin B6 deficiency (as with isoniazid) and copper deficiency.",
 "Because iron accumulates, the labs show iron overload: high serum iron, high ferritin, low TIBC and high saturation. Treatment: remove the cause and give pyridoxine (B6)."],
html:()=>{let ring='';for(let i=0;i<14;i++){const a=i/14*Math.PI*2;ring+=`<circle cx="${(Math.cos(a)*40).toFixed(1)}" cy="${(Math.sin(a)*40).toFixed(1)}" r="6" fill="#2c4fb3" class="tb popc" style="animation-delay:${(i*.08).toFixed(2)}s"/>`}
return `<svg viewBox="0 0 800 450">
${T(400,46,'Sideroblastic anemia','t-h2','data-s="0"')}
<g data-s="0"><ellipse cx="400" cy="172" rx="385" ry="92" fill="#fff4e6" stroke="#e2b97a" stroke-width="3"/>${T(70,112,'Mitochondrion','t-s','style="font-size:15px"')}
${node(150,172,'Glycine + succinyl-CoA')}${ARR(282,172,326,172)}${node(372,172,'ALA')}
<line x1="406" y1="172" x2="458" y2="172" stroke="#a9b3c4" stroke-width="3" stroke-dasharray="5 5" marker-end="url(#ah)"/>
${node(552,172,'Protoporphyrin')}${ARR(642,172,690,172)}${node(735,172,'Heme')}
${T(304,140,'ALA synthase','t-s','style="font-size:15px;font-weight:700"')}${T(304,212,'needs B6','t-s','style="font-size:15px"')}${T(666,140,'+ Fe','t-s','style="font-size:15px;font-weight:700"')}${T(666,212,'ferrochelatase','t-s','style="font-size:14px"')}</g>
<g data-s="1"><g class="tb pop" data-s="1"><path d="M290 156 l28 32 M318 156 l-28 32" stroke="#d1344b" stroke-width="7" stroke-linecap="round"/></g>
<g transform="translate(160 345)"><circle r="72" fill="#e3d3ee" stroke="#b9a2d1" stroke-width="2"/><circle r="27" fill="#5b4a8a"/>${ring}</g>${T(160,440,'Ring sideroblast','t-l','style="font-size:18px"')}</g>
<g data-s="2"><text x="480" y="290" class="t-l" style="font-size:19px">Causes</text>
${['Inherited ALAS2 (X-linked)','Alcohol','Lead','Low B6 (isoniazid)','Copper deficiency'].map((t,i)=>`<text x="480" y="${320+i*25}" class="t-s" style="font-size:17px">• ${t}</text>`).join('')}</g>
<g data-s="3"><rect x="262" y="272" width="190" height="162" rx="16" fill="#fde8eb"/>${T(357,302,'Iron overload','t-l f-coral','style="font-size:18px"')}
${T(357,332,'Serum iron ↑','t-s','style="font-size:16px;font-weight:700"')}${T(357,358,'Ferritin ↑','t-s','style="font-size:16px;font-weight:700"')}${T(357,384,'TIBC ↓','t-s','style="font-size:16px;font-weight:700"')}${T(357,410,'Saturation ↑','t-s','style="font-size:16px;font-weight:700"')}</g>
</svg>`}});

SC.push({title:'Lead poisoning',steps:[
 "Lead blocks two enzymes of heme synthesis: ALA dehydratase and ferrochelatase. The result is a microcytic anemia with basophilic stippling: blue dots of leftover ribosomes in red cells.",
 "Children usually swallow old lead paint or dust, which harms learning and development. Adults are exposed at work, through batteries, ammunition or mining, and get abdominal colic, wrist or foot drop, and lead lines on the gums and in bones.",
 "Remove the source. Chelation uses succimer in children; severe cases get EDTA, often with dimercaprol."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,46,'Lead poisoning','t-h2','data-s="0"')}
<g data-s="0">${node(80,130,'ALA')}${ARR(114,130,262,130)}${node(352,130,'Protoporphyrin')}${ARR(442,130,560,130)}${node(600,130,'Heme')}
${PB(188,130)}${PB(500,130)}${T(188,94,'ALA dehydratase','t-s','style="font-size:15px;font-weight:700"')}${T(500,94,'ferrochelatase','t-s','style="font-size:15px;font-weight:700"')}
${stipple(718,128,42)}${T(712,196,'basophilic','t-s','style="font-size:15px;font-weight:700"')}${T(712,214,'stippling','t-s','style="font-size:15px;font-weight:700"')}</g>
<g data-s="1" class="up"><rect x="30" y="236" width="360" height="140" rx="18" fill="#e3ecf9"/>${T(210,268,'Children','t-l','style="font-size:20px"')}
${T(210,300,'old paint chips and dust','t-s','style="font-size:17px"')}${T(210,328,'learning and behavior','t-s','style="font-size:17px"')}${T(210,352,'problems','t-s','style="font-size:17px"')}
<rect x="410" y="236" width="360" height="140" rx="18" fill="#fff3e6"/>${T(590,268,'Adults','t-l','style="font-size:20px"')}
${T(590,300,'batteries, ammunition, mining','t-s','style="font-size:17px"')}${T(590,328,'abdominal colic, wrist/foot drop','t-s','style="font-size:17px"')}${T(590,352,'lead lines: gums and bones','t-s','style="font-size:17px"')}</g>
<g data-s="2" class="pop tb"><rect x="30" y="390" width="740" height="48" rx="24" fill="#1f8a4c"/>${T(400,421,'Remove the source · chelate: succimer (kids), EDTA ± dimercaprol','t-l f-white','style="font-size:17px"')}</g>
</svg>`});

SC.push({title:'Thalassemia',steps:[
 "Adult hemoglobin, HbA, has two α chains and two β chains. You carry four α-globin genes and two β-globin genes.",
 "α-thalassemia usually comes from gene deletions, and severity tracks how many are lost: one is silent, two cause a mild trait, three cause HbH disease (β₄ tetramers), and four cause Hb Barts (γ₄) and hydrops fetalis.",
 "β-thalassemia usually comes from point mutations that reduce or abolish β-chain output. Minor (one gene affected) is mild, with a raised HbA₂. In major, unpaired α chains clump and destroy cells in the marrow.",
 "β-thalassemia major shows up around 6 months, as fetal hemoglobin fades. The marrow expands (crew-cut skull, chipmunk face), the spleen enlarges, and lifelong transfusions lead to iron overload. The smear shows target cells, and HbF and HbA₂ are raised."],
html:()=>{const ch=(x,y,c,l)=>`<circle cx="${x}" cy="${y}" r="30" fill="${c}"/><text x="${x}" y="${y+8}" text-anchor="middle" style="font:800 24px system-ui;fill:#fff">${l}</text>`;
const genes=(x,y,gone)=>{let s='';for(let i=0;i<4;i++){const gx=x+i*26;s+=`<rect x="${gx}" y="${y-11}" width="20" height="22" rx="4" fill="${i<gone?'#fff':'#4a7fd0'}" stroke="#4a7fd0" stroke-width="2"/>`;if(i<gone)s+=`<path d="M${gx+3} ${y-8} l14 16 M${gx+17} ${y-8} l-14 16" stroke="#d1344b" stroke-width="2.5"/>`}return s};
const rows=[[1,'silent carrier'],[2,'trait: mild anemia'],[3,'HbH disease (β₄)'],[4,'Hb Barts (γ₄): hydrops']];
return `<svg viewBox="0 0 800 450">
${T(400,44,'Thalassemia: missing globin chains','t-h2','data-s="0"')}
<g data-s="0">${ch(120,120,'#4a7fd0','α')}${ch(184,120,'#e08a3c','β')}${ch(120,184,'#e08a3c','β')}${ch(184,184,'#4a7fd0','α')}
${T(152,250,'HbA = α₂β₂','t-l','style="font-size:20px"')}</g>
<g data-s="1"><text x="300" y="88" class="t-l" style="font-size:19px">α-thal: genes deleted (of 4)</text>
${rows.map(([g,t],i)=>`<g class="up" style="transition-delay:${(i*.35).toFixed(2)}s" data-s="1">${genes(300,120+i*36,g)}<text x="420" y="${126+i*36}" class="t-s" style="font-size:17px;font-weight:${i===3?800:600};fill:${i===3?'#b3243a':'#56627a'}">${t}</text></g>`).join('')}</g>
<g data-s="2">${T(400,290,'β-thal: point mutations','t-l','style="font-size:19px"')}
<rect x="30" y="304" width="360" height="140" rx="16" fill="#e3ecf9"/>${T(210,334,'Minor (one gene)','t-l','style="font-size:18px"')}${T(210,362,'mild microcytosis','t-s','style="font-size:16px"')}${T(210,386,'↑ HbA₂, often no symptoms','t-s','style="font-size:16px"')}
<rect x="410" y="304" width="360" height="140" rx="16" fill="#fde8eb"/>${T(590,334,'Major (both genes)','t-l f-coral','style="font-size:18px"')}${T(590,362,'unpaired α chains clump','t-s','style="font-size:16px"')}</g>
<g data-s="3">${T(590,388,'appears ~6 months · target cells','t-s','style="font-size:16px;font-weight:700"')}${T(590,412,'crew-cut skull, big spleen','t-s','style="font-size:16px"')}${T(590,434,'transfusions → iron overload','t-s','style="font-size:16px"')}</g>
</svg>`}});

SC.push({title:'Telling them apart',steps:[
 "Putting it together. Iron deficiency: low ferritin, high TIBC, low serum iron, low saturation.",
 "Anemia of chronic disease: ferritin up, TIBC down, serum iron and saturation down. Ferritin and TIBC show the difference between an empty warehouse and a locked one.",
 "Sideroblastic anemia: iron overload, so ferritin, serum iron and saturation are all up while TIBC falls.",
 "Thalassemia: iron studies are normal. Suspect it when the MCV is very low but the red cell count is normal or high, then confirm with hemoglobin electrophoresis."],
html:()=>{const cols=[['Ferritin',330],['TIBC',450],['Serum iron',575],['Saturation',705]];
const R=[['Iron deficiency',['↓','↑','↓','↓']],['Chronic disease',['↑','↓','↓','↓']],['Sideroblastic',['↑','↓','↑','↑']],['Thalassemia',['–','–','–','–']]];
const col=v=>v==='↑'?'#d1344b':v==='↓'?'#2f6fd0':'#8a94a6';
return `<svg viewBox="0 0 800 450">
<g data-s="0">${cols.map(([c,x])=>T(x,70,c,'t-l','style="font-size:18px"')).join('')}<line x1="30" y1="86" x2="770" y2="86" stroke="#dfe5ef" stroke-width="2"/></g>
${R.map(([n,v],i)=>`<g data-s="${i}" class="up"><rect x="30" y="${102+i*74}" width="740" height="62" rx="14" fill="${i%2?'#fff':'#f6f8fb'}"/>
<text x="50" y="${140+i*74}" class="t-l" style="font-size:20px">${n}</text>${v.map((a,j)=>`<text x="${cols[j][1]}" y="${146+i*74}" text-anchor="middle" style="font:800 ${a==='–'?20:34}px system-ui;fill:${col(a)}">${a==='–'?'normal':a}</text>`).join('')}</g>`).join('')}
${T(400,432,'Thalassemia → confirm with hemoglobin electrophoresis','t-l f-teal','data-s="3" style="font-size:18px"')}
</svg>`}});

const Q=[
 {q:"Why are red cells small in microcytic anemia?",o:["Precursors fit in an extra division while hemoglobin production lags","Mature cells shrink from water loss in the circulation","The spleen trims membrane from every red cell"],a:0,w:"Division stops once hemoglobin reaches its target, so slow hemoglobin production means an extra division and smaller cells."},
 {q:"Which single test best reflects the body's iron stores?",o:["Serum ferritin","Serum iron","TIBC"],a:0,w:"Ferritin is the storage form of iron, so it mirrors the warehouse. It also rises with inflammation, so read it in context."},
 {q:"Which iron-study pattern fits iron deficiency?",o:["Ferritin ↓, TIBC ↑, saturation ↓","Ferritin ↑, TIBC ↓, saturation ↓","Ferritin ↑, TIBC ↓, saturation ↑"],a:0,w:"Empty stores lower ferritin, the liver makes more transferrin (TIBC rises), and fewer seats are filled."},
 {q:"A 66-year-old man has new iron deficiency anemia. What must be excluded first?",o:["Colorectal cancer causing GI blood loss","Dietary iron deficiency","β-thalassemia minor"],a:0,w:"In men and postmenopausal women, iron deficiency means occult blood loss until proven otherwise; colonoscopy looks for colon cancer."},
 {q:"How does hepcidin cause anemia of chronic disease?",o:["It blocks ferroportin, trapping iron inside macrophages and gut cells","It destroys transferrin in the plasma","It inhibits ALA synthase in erythroblasts"],a:0,w:"IL-6 drives hepcidin, which shuts the ferroportin exit, so iron is locked away from the marrow."},
 {q:"In a ring sideroblast, where is the iron trapped?",o:["Mitochondria surrounding the nucleus","The red cell membrane","Lysosomes of macrophages"],a:0,w:"Heme assembly happens in mitochondria; when it fails, iron accumulates there, forming a ring around the nucleus."},
 {q:"How can isoniazid cause sideroblastic anemia?",o:["It causes vitamin B6 deficiency, the cofactor for ALA synthase","It chelates iron in the gut","It inhibits β-globin synthesis"],a:0,w:"ALA synthase, the rate-limiting step of heme synthesis, needs pyridoxal phosphate (B6)."},
 {q:"A battery-factory worker has colicky abdominal pain, wrist drop and basophilic stippling. Diagnosis?",o:["Lead poisoning","Iron deficiency anemia","Anemia of chronic disease"],a:0,w:"Lead blocks ALA dehydratase and ferrochelatase; it also causes colic, neuropathy and stippling."},
 {q:"Deletion of all four α-globin genes leads to:",o:["Hb Barts (γ₄) and hydrops fetalis","HbH disease (β₄)","A silent carrier state"],a:0,w:"With no α chains at all, fetal γ chains form useless tetramers that can't deliver oxygen, causing hydrops fetalis."},
 {q:"Why does β-thalassemia major become apparent at about 6 months of age?",o:["Fetal hemoglobin (α₂γ₂), which needs no β chains, is declining","Maternal iron stores run out at that age","The spleen first starts removing red cells"],a:0,w:"HbF protects the newborn. As γ is replaced by β production after birth, the missing β chains are exposed."}];
const V=[
 {t:"Fatigue and spoon-shaped nails",s:"A 29-year-old woman reports 4 months of fatigue and heavy menstrual periods. She chews ice all day. Exam shows pale conjunctivae and spoon-shaped nails. Hb 9.0 g/dL, MCV 71 fL, RDW high.",q:"Which set of findings is most likely?",o:["Ferritin ↓, TIBC ↑, serum iron ↓","Ferritin ↑, TIBC ↓, serum iron ↓","Ferritin ↑, TIBC ↓, serum iron ↑","Normal iron studies, ↑ HbA₂"],a:0,w:["Heavy periods drain iron stores: ferritin falls, transferrin (TIBC) rises and serum iron drops. Pica (ice) and koilonychia fit.","That's anemia of chronic disease: inflammation, not blood loss.","That's iron overload, as in sideroblastic anemia.","That fits β-thalassemia minor, which wouldn't explain heavy periods, pica or a high RDW."]},
 {t:"Long-standing joint disease",s:"A 56-year-old woman with rheumatoid arthritis for 12 years has mild fatigue. Hb 10.4 g/dL, MCV 79 fL. Serum iron low, TIBC low, ferritin high. Stool tests are negative for blood.",q:"What is the main mechanism of her anemia?",o:["IL-6–driven hepcidin blocking ferroportin","Chronic occult GI blood loss","Defective ALA synthase","Reduced β-globin synthesis"],a:0,w:["Chronic inflammation raises hepcidin, which locks iron inside macrophages: low iron, low TIBC, high ferritin.","Blood loss would lower ferritin and raise TIBC, and her stool is negative.","Sideroblastic anemia shows iron overload with high serum iron.","Thalassemia gives normal iron studies."]},
 {t:"An incidental low MCV",s:"A 24-year-old man of Mediterranean descent has routine labs before surgery. He feels well. Hb 12.1 g/dL, MCV 63 fL, RBC count 6.2 million/µL (high). Iron studies are normal. The smear shows target cells.",q:"What is the best next step?",o:["Hemoglobin electrophoresis","Start oral iron","Colonoscopy","Bone marrow biopsy with Prussian blue stain"],a:0,w:["A very low MCV with a high red cell count and normal iron studies suggests β-thalassemia minor; electrophoresis shows a raised HbA₂.","His iron is normal, so iron won't help and may add to iron loading.","Nothing suggests blood loss: his iron studies are normal.","Ring sideroblasts aren't suspected: there's no iron overload."]}];

SC[6].fx={1:'lock'};SC[7].fx={1:'wrong'};SC[8].fx={0:'pop'};
ANIM.lesson({slug:"microcytic-anemias",audio:1,les:["p-anemia1"],title:"Microcytic anemias",crumb:"Pathology · Blood and lymph nodes",
 lede:"Why red cells get small, and how iron studies separate iron deficiency, chronic disease, sideroblastic anemia and thalassemia.",
 recap:`<table class="tbl">
      <thead><tr><th></th><th>Ferritin</th><th>TIBC</th><th>Iron</th><th>Sat.</th></tr></thead>
      <tbody>
        <tr><td>Iron deficiency</td><td>↓</td><td>↑</td><td>↓</td><td>↓</td></tr>
        <tr><td>Chronic disease</td><td>↑</td><td>↓</td><td>↓</td><td>↓</td></tr>
        <tr><td>Sideroblastic</td><td>↑</td><td>↓</td><td>↑</td><td>↑</td></tr>
        <tr><td>Thalassemia</td><td colspan="4">Normal: confirm with Hb electrophoresis</td></tr>
      </tbody>
    </table>
    <div class="pearls" style="margin-top:12px">
      <div class="pearl"><b>Why small?</b> Slow hemoglobin production lets precursors fit in an extra division.</div>
      <div class="pearl"><b>Adult with iron deficiency:</b> find the bleed. In men and older women, rule out colon cancer.</div>
      <div class="pearl"><b>Hepcidin</b> (made in response to IL-6) blocks ferroportin and locks iron inside cells.</div>
      <div class="pearl"><b>Ring sideroblasts</b> are iron-loaded mitochondria circling the nucleus (Prussian blue).</div>
      <div class="pearl"><b>Lead:</b> basophilic stippling, colic, wrist drop; blocks ALA dehydratase and ferrochelatase.</div>
      <div class="pearl"><b>β-thal major</b> appears at about 6 months, as HbF fades. α-thal severity = number of deleted genes.</div>
    </div>`,quiz:Q,cases:V});
