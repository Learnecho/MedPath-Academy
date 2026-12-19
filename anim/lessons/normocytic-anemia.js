/* 1 size */
SC.push({title:'What "normocytic" means',steps:[
 "Normocytic anemia means red cell mass is low, but the red cells themselves are a normal size.",
 "Cell size is measured by the MCV (mean corpuscular volume). In a normocytic anemia it sits in the normal range: 80 to 100 fL."],
html:()=>`<svg viewBox="0 0 800 450">
<text x="400" y="64" text-anchor="middle" class="t-h1" data-s="0">Normocytic anemia</text>
<text x="400" y="100" text-anchor="middle" class="t-s" data-s="0">Too few red cells, but each one is normal-sized</text>
<g data-s="0" class="up">${RBC(200,215,30)}${RBC(400,215,46)}${RBC(600,215,62)}
<text x="200" y="310" text-anchor="middle" class="t-l">Microcytic</text>
<text x="400" y="310" text-anchor="middle" class="t-l f-teal">Normocytic</text>
<text x="600" y="310" text-anchor="middle" class="t-l">Macrocytic</text>
<line x1="80" y1="350" x2="720" y2="350" stroke="#a7aebb" stroke-width="3"/>
<line x1="300" y1="338" x2="300" y2="362" stroke="#a7aebb" stroke-width="3"/><line x1="500" y1="338" x2="500" y2="362" stroke="#a7aebb" stroke-width="3"/>
<text x="300" y="390" text-anchor="middle" class="t-s">80</text><text x="500" y="390" text-anchor="middle" class="t-s">100</text>
<text x="190" y="390" text-anchor="middle" class="t-s">&lt; 80</text><text x="610" y="390" text-anchor="middle" class="t-s">&gt; 100</text></g>
<rect data-s="1" x="78" y="150" width="220" height="185" fill="#fffdf8" fill-opacity=".75"/>
<rect data-s="1" x="502" y="140" width="220" height="195" fill="#fffdf8" fill-opacity=".75"/>
<rect data-s="1" x="300" y="334" width="200" height="32" rx="8" fill="#138a7e" fill-opacity=".2"/>
<text data-s="1" x="400" y="432" text-anchor="middle" class="t-l f-teal">MCV 80–100 fL</text>
</svg>`});

/* 2 key question */
SC.push({title:'The key question',steps:[
 "Every normocytic anemia starts with one question: why are there too few red cells?",
 "Possibility one: the marrow makes red cells normally, but they are destroyed out in the periphery. This is hemolysis.",
 "Possibility two: the marrow itself isn't producing enough red cells (underproduction).",
 "The reticulocyte count is how we tell these two apart."],
html:()=>{let mv='';for(let i=0;i<6;i++)mv+=`<circle r="14" fill="url(#gR)"><animateMotion dur="5s" begin="-${(i*.83).toFixed(2)}s" repeatCount="indefinite" path="M205 225 L790 225"/></circle>`;
return `<svg viewBox="0 0 800 450">
<text x="400" y="52" text-anchor="middle" class="t-h2" data-s="0">Where are the red cells going?</text>
<g data-s="0">
<rect x="300" y="170" width="480" height="110" rx="55" fill="#fbe3e3" stroke="#eab7b7" stroke-width="3"/>
<text x="540" y="312" text-anchor="middle" class="t-s">Circulating blood</text>
<path d="M220 225 H300" stroke="#d8c6b0" stroke-width="8"/>${mv}
<rect x="40" y="150" width="180" height="150" rx="26" fill="#f6e6d4" stroke="#d9b892" stroke-width="3"/>
${RBC(100,200,16)}${RBC(150,250,16)}${RBC(165,190,14)}${RET(105,255,17)}
<text x="130" y="136" text-anchor="middle" class="t-l">Bone marrow</text></g>
<g data-s="1">${star(560,225,30)}${star(690,225,24)}
<text x="560" y="118" text-anchor="middle" class="t-l f-coral">① Destroyed in the periphery</text>
<text x="560" y="150" text-anchor="middle" class="t-s">(hemolysis)</text></g>
<g data-s="2"><rect x="40" y="150" width="180" height="150" rx="26" fill="#5d6b80" fill-opacity=".38"/>
<text x="130" y="345" text-anchor="middle" class="t-l f-coral">② Marrow can't keep up</text>
<text x="130" y="372" text-anchor="middle" class="t-s">(underproduction)</text></g>
<g data-s="3" class="pop tb"><rect x="180" y="385" width="440" height="52" rx="26" fill="#138a7e"/>
<text x="400" y="419" text-anchor="middle" class="t-l f-white">Tiebreaker: reticulocyte count</text></g>
</svg>`}});

/* 3 reticulocyte */
SC.push({title:'Meet the reticulocyte',steps:[
 "Reticulocytes are young red cells freshly released from the bone marrow. Think of them as 'baby' red cells.",
 "On a blood smear they're a little larger than mature red cells and have a bluish cytoplasm.",
 "The blue tint comes from leftover RNA. The cell is born without a nucleus but keeps making protein for about a day.",
 "Once that RNA is used up, after roughly a day, it becomes an ordinary mature red cell."],
html:()=>`<svg viewBox="0 0 800 450">
<g data-s="0">${RBC(240,205,80)}<text x="240" y="330" text-anchor="middle" class="t-l">Mature red cell</text></g>
<g data-s="0"><g transform="translate(540 205)"><g class="tb" id="retG" style="transition:transform 3s ease">
<circle r="94" fill="url(#gB)"/><g id="rna" style="transition:opacity 2.6s">${rna(94)}</g>
<circle id="mat" r="94" fill="url(#gR)" style="opacity:0;transition:opacity 3s"/></g></g>
<text x="540" y="338" text-anchor="middle" class="t-l" id="retLbl">Reticulocyte</text></g>
<g data-s="1" class="up"><text x="540" y="92" text-anchor="middle" class="t-s">a bit larger</text>
<text x="718" y="196" text-anchor="middle" class="t-s">bluish</text><text x="718" y="220" text-anchor="middle" class="t-s">cytoplasm</text></g>
<text data-s="2" x="540" y="376" text-anchor="middle" class="t-l f-coral">Blue = leftover RNA</text>
<text data-s="3" x="540" y="414" text-anchor="middle" class="t-l f-teal">≈ 1 day later → mature red cell</text>
</svg>`,
on:{2:()=>$s('#rna').classList.add('glow'),
    3:()=>{later(()=>{$s('#rna').style.opacity=0;$s('#mat').style.opacity=1;$s('#retG').style.transform='scale(.86)'},instantFlag?0:500)}}});

/* 4 turnover */
SC.push({title:'Normal turnover',steps:[
 "A normal red cell circulates for about 120 days before it's retired.",
 "So each day roughly 1–2% of red cells are removed and replaced by reticulocytes. A normal reticulocyte count is 1–2%.",
 "If anemia develops, a healthy marrow ramps up production and pushes the reticulocyte count above 3%."],
html:()=>`<svg viewBox="0 0 800 450"><g data-s="0">${grid([14,73])}</g>
<g data-s="0"><text x="610" y="110" text-anchor="middle" class="t-l">Red cell lifespan</text><text x="610" y="165" text-anchor="middle" class="t-big">120 days</text></g>
<g data-s="1"><text x="610" y="230" text-anchor="middle" class="t-l">Normal retic count</text><text x="610" y="285" text-anchor="middle" class="t-big f-teal">1–2%</text></g>
<g data-s="2"><text x="610" y="350" text-anchor="middle" class="t-l">Healthy marrow + anemia</text><text x="610" y="405" text-anchor="middle" class="t-big f-coral">&gt; 3%</text></g>
</svg>`,
on:{1:()=>{const st={ret:[14,73],max:2};SC[3].state=st;
   every(()=>{const cand=[];for(let i=0;i<100;i++)if(!st.ret.includes(i))cand.push(i);
     const i=cand[Math.floor(Math.random()*cand.length)],el=$s('#g'+i);el.classList.add('out');
     later(()=>{el.setAttribute('fill','url(#gB)');el.classList.remove('out');st.ret.push(i);
       while(st.ret.length>st.max){const o=st.ret.shift();$s('#g'+o).setAttribute('fill','url(#gR)');$s('#g'+o).classList.remove('boost')}},480)},1100)},
    2:()=>{const st=SC[3].state;if(!st)return;st.max=8;const cand=shuffle([...Array(100).keys()].filter(i=>!st.ret.includes(i))).slice(0,6);
     cand.forEach((i,k)=>later(()=>{const el=$s('#g'+i);el.setAttribute('fill','url(#gB)');el.classList.add('boost');st.ret.push(i)},instantFlag?0:k*180))}}});

/* 5 falsely elevated */
SC.push({title:'Why the raw count misleads',steps:[
 "Picture a sample of 100 red cells: 98 mature cells plus 2 reticulocytes. The reticulocyte count is 2 out of 100, or 2%.",
 "Now a hemolytic anemia destroys 60 of the mature cells. 38 mature cells remain, alongside the same 2 reticulocytes.",
 "The count jumps to 2 out of 40, or 5%, yet the marrow hasn't made a single extra cell. Because the count is a percentage, anemia falsely inflates it."],
html:()=>`<svg viewBox="0 0 800 450"><g data-s="0">${grid([22,67])}</g>
<g data-s="0"><text id="frac" x="610" y="120" text-anchor="middle" class="t-l">2 retics / 100 cells</text>
<text id="pct" x="610" y="225" text-anchor="middle" class="t-huge">2%</text></g>
<g data-s="2" class="up"><text x="610" y="300" text-anchor="middle" class="t-l f-coral">Looks like a response…</text>
<text x="610" y="338" text-anchor="middle" class="t-l">…but the marrow made</text><text x="610" y="374" text-anchor="middle" class="t-l">zero extra cells</text></g>
</svg>`,
on:{1:()=>{const kill=shuffle([...Array(100).keys()].filter(i=>i!==22&&i!==67)).slice(0,60);
   const set=n=>{$s('#frac').textContent=`2 retics / ${n} cells`;const p=200/n;$s('#pct').textContent=(Math.round(p*10)/10)+'%';if(n<=40)$s('#pct').classList.add('f-coral')};
   if(instantFlag){kill.forEach(i=>$s('#g'+i).classList.add('dead'));set(40);return}
   kill.forEach((i,k)=>later(()=>{$s('#g'+i).classList.add('dead');set(99-k)},400+k*45))}}});

/* 6 correction */
SC.push({title:'Correcting the count',steps:[
 "To correct for this, scale the count to the patient's hematocrit: multiply by Hct ÷ 45, where 45 is roughly a normal hematocrit.",
 "60% of the red cells are gone, so the hematocrit has fallen to about 18. 5% × 18/45 = 5% × 0.4 = 2%.",
 "A corrected count above 3% means the marrow is responding, so suspect peripheral destruction. Below 3% means it isn't keeping up, so suspect underproduction. Our corrected 2% points to underproduction.",
 "Try your own numbers with the sliders under the player and watch where the needle lands."],
html:()=>`<svg viewBox="0 0 800 450">
<g data-s="0"><text x="400" y="78" text-anchor="middle" class="t-h2">Corrected RC = RC × Hct ⁄ 45</text>
<text x="400" y="110" text-anchor="middle" class="t-s">45 ≈ a normal hematocrit</text></g>
<text data-s="1" x="400" y="170" text-anchor="middle" class="t-l up" style="font-size:28px">5%  ×  18 ⁄ 45</text>
<text data-s="1" x="400" y="214" text-anchor="middle" class="t-l up d1" style="font-size:28px">=  5%  ×  0.4</text>
<text data-s="1" x="400" y="270" text-anchor="middle" class="t-big up d2 f-coral">= 2%</text>
<g data-s="2"><rect x="120" y="335" width="210" height="22" rx="11" fill="#d9485a" fill-opacity=".85"/><rect x="330" y="335" width="350" height="22" rx="11" fill="#138a7e"/>
<text x="120" y="382" text-anchor="middle" class="t-s">0%</text><text x="330" y="382" text-anchor="middle" class="t-s">3%</text><text x="680" y="382" text-anchor="middle" class="t-s">8%+</text>
<text x="225" y="420" text-anchor="middle" class="t-s f-coral" style="font-size:18px;font-weight:700">Poor response → underproduction</text>
<text x="545" y="420" text-anchor="middle" class="t-s f-teal" style="font-size:18px;font-weight:700">Good response → destruction</text>
<g id="needle" style="transition:transform .5s" transform="translate(260 0)"><path d="M0 330 L-11 309 L11 309 Z" fill="#14233b"/></g></g>
</svg>`,
on:{3:()=>{}},
panel:{from:2,html:`<strong>Try it: corrected reticulocyte count</strong><label>Reticulocyte count <span id="rcV">5%</span></label><input type="range" id="rc" min="0" max="15" step="0.5" value="5"><label>Hematocrit <span id="hctV">18%</span></label><input type="range" id="hct" min="10" max="50" step="1" value="18"><div id="tryOut"></div>`,
 init:()=>{$('#rc').oninput=updTry;$('#hct').oninput=updTry},update:()=>updTry()}});
function updTry(){const r=$('#rc');if(!r)return;const rc=+r.value,h=+$('#hct').value,c=rc*h/45;$('#rcV').textContent=rc+'%';$('#hctV').textContent=h+'%';
  const good=c>3;$('#tryOut').innerHTML=`Corrected = ${rc}% × ${h}/45 = <span style="color:${good?'var(--teal)':'var(--coral)'}">${c.toFixed(1)}%</span>: ${good?'good marrow response, so think peripheral destruction':'poor marrow response, so think underproduction'}`;
  const n=stage.querySelector('#needle');if(n){const x=120+Math.min(c,8)/8*560;n.setAttribute('transform',`translate(${x.toFixed(1)} 0)`)}}

/* 7 hemolysis arenas */
SC.push({title:'Hemolysis: two arenas',steps:[
 "Peripheral red cell destruction is called hemolysis, and it happens in two places.",
 "Extravascular hemolysis: macrophages of the reticuloendothelial system in the spleen, liver and lymph nodes remove red cells outside the blood vessels.",
 "Intravascular hemolysis: red cells are destroyed right inside the blood vessels.",
 "Either way you get anemia with a healthy marrow behind it, so the corrected reticulocyte count rises above 3%."],
html:()=>{let d='';HB.slice(0,8).forEach(([x,y])=>d+=`<circle cx="${590+x*.45}" cy="${195+y*.5}" r="5" fill="#b3202f"/>`);
return `<svg viewBox="0 0 800 450"><g data-s="0">
<rect x="30" y="36" width="360" height="304" rx="22" fill="#eef4f8" stroke="#cfdde8" stroke-width="2"/>
<text x="210" y="78" text-anchor="middle" class="t-h3">Extravascular</text>
${MAC(205,190,1.05,`<circle cx="18" cy="8" r="24" fill="url(#gR)"/>`)}
<rect x="410" y="36" width="360" height="304" rx="22" fill="#fdf0f0" stroke="#f0d0d0" stroke-width="2"/>
<text x="590" y="78" text-anchor="middle" class="t-h3">Intravascular</text>
<rect x="440" y="150" width="300" height="90" rx="45" fill="#f9d7d7" stroke="#eab7b7" stroke-width="3"/>
${star(590,195,26)}${d}</g>
<g data-s="1" class="up"><text x="210" y="292" text-anchor="middle" class="t-s">Eaten by macrophages in the</text><text x="210" y="318" text-anchor="middle" class="t-s" style="font-weight:700;fill:var(--ink)">spleen · liver · lymph nodes</text></g>
<g data-s="2" class="up"><text x="590" y="292" text-anchor="middle" class="t-s">Red cells burst inside</text><text x="590" y="318" text-anchor="middle" class="t-s" style="font-weight:700;fill:var(--ink)">the blood vessels</text></g>
<g data-s="3" class="pop tb"><rect x="70" y="362" width="660" height="58" rx="29" fill="#138a7e"/>
<text x="400" y="399" text-anchor="middle" class="t-l f-white" style="font-size:21px">Both: anemia + healthy marrow → corrected RC &gt; 3%</text></g>
</svg>`}});

/* 8 macrophage breakdown */
SC.push({title:'Extravascular: inside the macrophage',steps:[
 "In extravascular hemolysis, a macrophage swallows the red cell and takes apart its hemoglobin.",
 "Globin is a simple protein, so it's broken down into amino acids.",
 "Heme is split into iron, which the body carefully recycles, and protoporphyrin.",
 "Protoporphyrin is converted into unconjugated bilirubin.",
 "Unconjugated bilirubin is fat-soluble, not water-soluble, so it travels bound to albumin to the liver. The liver conjugates it and excretes it into bile."],
html:()=>`<svg viewBox="0 0 800 450">
<g data-s="0">${MAC(150,190,1.35)}<g transform="translate(168 196)"><g class="tb eat" data-s="0"><circle r="30" fill="url(#gR)"/></g></g>
<text x="150" y="318" text-anchor="middle" class="t-l">Macrophage</text></g>
<g data-s="1"><path class="draw" data-s="1" pathLength="1" d="M520 92 L390 130" stroke="#b9ae9c" stroke-width="3" fill="none"/><path class="draw" data-s="1" pathLength="1" d="M390 172 L390 205" stroke="#b9ae9c" stroke-width="3" fill="none"/>
${node(520,70,'Hemoglobin','#14233b','#fff')}${node(390,150,'Globin')}${node(385,226,'Amino acids')}</g>
<g data-s="2"><path class="draw" data-s="2" pathLength="1" d="M540 92 L640 130 M625 172 L545 205 M655 172 L705 205" stroke="#b9ae9c" stroke-width="3" fill="none"/>
${node(640,150,'Heme')}${node(538,226,'Iron ↻ reused','#e3f3f0','var(--teal)')}${node(706,226,'Protoporphyrin')}</g>
<g data-s="3"><path class="draw" data-s="3" pathLength="1" d="M706 248 L670 282" stroke="#b9ae9c" stroke-width="3" fill="none"/>
${node(650,302,'Unconjugated bilirubin','#fde9a6','#7a5400')}</g>
<g data-s="4"><path d="M170 392 H690" stroke="#eadfc8" stroke-width="10" stroke-linecap="round"/>
${node(170,392,'UCB + albumin','#fde9a6','#7a5400')}${node(430,392,'Liver: conjugates','#f1dfd6','#6b3420')}${node(660,392,'Bile','#dfeedd','#2f6b2a')}
<circle r="8" fill="#e9b500"><animateMotion dur="3s" repeatCount="indefinite" path="M245 392 H360"/></circle>
<circle r="8" fill="#4d9a45"><animateMotion dur="2.4s" repeatCount="indefinite" path="M505 392 H630"/></circle></g>
</svg>`});

/* 9 bilirubin overflow */
SC.push({title:'Why jaundice and gallstones',steps:[
 "Why jaundice? Imagine the liver can conjugate 8 units of bilirubin per second, and normal red cell turnover sends it 4. The liver keeps up easily.",
 "In extravascular hemolysis the spleen may send 16 per second. The liver still tops out at 8, so unconjugated bilirubin backs up in the blood, and the patient turns yellow.",
 "Meanwhile everything the liver does conjugate pours into the bile. Bile supersaturated with bilirubin can precipitate, raising the risk of bilirubin gallstones."],
html:()=>`<svg viewBox="0 0 800 450"><g data-s="0">
<text id="rate" x="190" y="56" text-anchor="middle" class="t-l">Spleen sends 4/s</text>
<text x="545" y="56" text-anchor="middle" class="t-l">Liver handles max 8/s</text>
<path d="M160 140 H400" stroke="#f1e6bf" stroke-width="16" stroke-linecap="round"/><path d="M550 140 H665" stroke="#d6e8d0" stroke-width="16" stroke-linecap="round"/>
<ellipse cx="100" cy="140" rx="62" ry="42" fill="#9b5c8f"/><text x="100" y="148" text-anchor="middle" class="t-l f-white" style="font-size:20px">Spleen</text>
<rect x="400" y="95" width="150" height="90" rx="32" fill="#8a4b2f"/><text x="475" y="135" text-anchor="middle" class="t-l f-white">Liver</text><text x="475" y="162" text-anchor="middle" class="t-s f-white" style="font-size:17px">conjugates</text>
<path id="gb" d="M690 100 C740 96 768 130 760 160 C752 190 712 196 690 180 C668 164 664 104 690 100 Z" fill="#7fae6a" style="transition:fill 2s"/>
<text x="716" y="222" text-anchor="middle" class="t-s">Bile</text>
<rect x="160" y="250" width="390" height="120" rx="22" fill="#fffaf0" stroke="#efdc9c" stroke-width="2"/>
<text x="355" y="398" text-anchor="middle" class="t-s">Blood: unconjugated bilirubin</text>
<circle id="face" cx="680" cy="305" r="56" fill="#f2c9a5"/><ellipse id="sc1" cx="660" cy="296" rx="13" ry="9" fill="#fff"/><ellipse id="sc2" cx="700" cy="296" rx="13" ry="9" fill="#fff"/>
<circle cx="660" cy="296" r="5" fill="#3a2a1f"/><circle cx="700" cy="296" r="5" fill="#3a2a1f"/><path d="M660 328 Q680 338 700 328" stroke="#8a5a40" stroke-width="3" fill="none"/>
<text id="jlbl" x="680" y="398" text-anchor="middle" class="t-s">Skin &amp; eyes</text>
<g id="parts"></g></g>
<g data-s="2"><g class="pop tb"><path d="M700 150 l9 -6 8 7 -4 9 -10 1 Z" fill="#3b2a1c"/><path d="M724 158 l8 -3 5 7 -7 6 -7 -3 Z" fill="#2e2016"/><path d="M712 168 l6 -2 4 5 -5 4 -5 -2 Z" fill="#3b2a1c"/></g>
<text x="716" y="244" text-anchor="middle" class="t-l f-coral" style="font-size:19px">pigment stones</text></g>
</svg>`,
on:{0:()=>{const S=SC[8];S.mode=5;startSim()},1:()=>{SC[8].mode=20;$s('#rate').textContent='Spleen sends 16/s';$s('#rate').classList.add('f-coral')},2:()=>{SC[8].mode=20;$s('#gb').style.fill='#4f7d3a'}}});

function startSim(){
  const g=$s('#parts'),NS='http://www.w3.org/2000/svg',S=SC[8];let parts=[],pool=[],queue=0,tSpawn=0,tProc=0,bile=0;
  const mk=(x,y,c)=>{const e=document.createElementNS(NS,'circle');e.setAttribute('r',5.5);e.setAttribute('fill',c);e.setAttribute('cx',x);e.setAttribute('cy',y);g.appendChild(e);return e};
  const lerp=(a,b,t)=>a.map((v,i)=>Math.round(v+(b[i]-v)*t));
  loop(dt=>{
    tSpawn+=dt;tProc+=dt;const spawnEvery=S.mode===20?.1:.4;
    while(tSpawn>=spawnEvery){tSpawn-=spawnEvery;parts.push({e:mk(162,140+(Math.random()*8-4),'#f0b81c'),x:162,k:'u'})}
    while(tProc>=.2){tProc-=.2;if(queue>0){queue--;parts.push({e:mk(552,140,'#3f8f3a'),x:552,k:'c'})}}
    parts=parts.filter(p=>{p.x+=150*dt;p.e.setAttribute('cx',p.x);
      if(p.k==='u'&&p.x>=398){ if(queue<3){queue++;p.e.remove();return false}
        p.k='p';p.tx=180+Math.random()*350;p.ty=268+Math.random()*84;p.px=p.x;p.py=140;pool.push(p);return false}
      if(p.k==='c'&&p.x>=690){p.e.remove();bile++;return false}return true});
    pool.forEach(p=>{p.px+=(p.tx-p.px)*Math.min(1,dt*2.5);p.py+=(p.ty-p.py)*Math.min(1,dt*2.5);if(Math.abs(p.tx-p.px)<2){p.tx=Math.max(176,Math.min(534,p.tx+(Math.random()-.5)*30));p.ty=Math.max(264,Math.min(356,p.ty+(Math.random()-.5)*30))}
      p.e.setAttribute('cx',p.px.toFixed(1));p.e.setAttribute('cy',p.py.toFixed(1))});
    while(pool.length>90){pool.shift().e.remove()}
    const j=Math.min(1,pool.length/32),skin=lerp([242,201,165],[232,196,64],j),eye=lerp([255,255,255],[245,214,70],j);
    $s('#face').setAttribute('fill',`rgb(${skin})`);$s('#sc1').setAttribute('fill',`rgb(${eye})`);$s('#sc2').setAttribute('fill',`rgb(${eye})`);
    if(j>.45){$s('#jlbl').textContent='Jaundice';$s('#jlbl').classList.add('f-coral')}
  });
}

/* 10 extravascular findings */
SC.push({title:'Extravascular hemolysis: the clues',steps:[
 "Putting it together: extravascular hemolysis gives anemia with splenomegaly. The spleen enlarges because it's working overtime eating red cells.",
 "Jaundice, from excess unconjugated bilirubin that outpaces the liver.",
 "A higher risk of bilirubin gallstones, from supersaturated bile.",
 "And marrow hyperplasia: the marrow is healthy, so it pumps out reticulocytes and the corrected count rises above 3%."],
html:()=>`<svg viewBox="0 0 800 450">
${card(30,40,0,`<g transform="translate(90 128)"><ellipse class="tb grow" rx="38" ry="26" fill="#9b5c8f"/></g>`,'Anemia + splenomegaly','Spleen enlarges from','the extra workload')}
${card(410,40,1,`<circle cx="470" cy="128" r="36" fill="#e8c440"/><ellipse cx="458" cy="122" rx="8" ry="6" fill="#f5d646"/><ellipse cx="482" cy="122" rx="8" ry="6" fill="#f5d646"/><circle cx="458" cy="122" r="3" fill="#333"/><circle cx="482" cy="122" r="3" fill="#333"/>`,'Jaundice','Unconjugated bilirubin','exceeds liver capacity')}
${card(30,236,2,`<path d="M70 290 C110 284 130 310 124 336 C118 362 84 366 70 352 C54 336 50 294 70 290 Z" fill="#7fae6a"/><path d="M78 320 l8 -5 7 6 -4 8 -9 1 Z M98 330 l7 -2 4 6 -6 5 -6 -3 Z" fill="#2e2016"/>`,'Bilirubin gallstones','Supersaturated bile','precipitates bilirubin')}
${card(410,236,3,`<rect x="440" y="290" width="62" height="72" rx="14" fill="#f6e6d4" stroke="#d9b892" stroke-width="2"/><circle cx="458" cy="312" r="9" fill="url(#gB)"/><circle cx="482" cy="318" r="9" fill="url(#gB)"/><circle cx="462" cy="340" r="9" fill="url(#gB)"/><circle cx="486" cy="342" r="9" fill="url(#gR)"/>`,'Marrow hyperplasia','Healthy marrow ramps up','Corrected RC &gt; 3%')}
</svg>`});

/* 11 intravascular */
SC.push({title:'Intravascular: hemoglobin spills out',steps:[
 "In intravascular hemolysis the red cell ruptures inside the vessel, spilling its hemoglobin straight into the plasma.",
 "First responder: haptoglobin, a scavenger protein, binds free hemoglobin and carries it off to be recycled, because the body works hard to save iron. Free haptoglobin levels fall early.",
 "But there's only a little haptoglobin. Once it's used up, free hemoglobin builds up in the blood: hemoglobinemia.",
 "Hemoglobin is water-soluble, so it spills into the urine: hemoglobinuria."],
html:()=>{let hb='';HB.forEach(([dx,dy],j)=>hb+=`<g transform="translate(200 160)" class="hbw"><circle id="hbd${j}" class="hb" r="6" fill="#b3202f" style="--dx:${dx+140}px;--dy:${dy}px"/></g>`);
let hp='';for(let i=0;i<5;i++)hp+=`<g id="hp${i}" style="transform:translate(${712+(i%2)*34}px,${110+i*24}px);transition:transform 1.1s ease,opacity .5s"><path d="M0 0 L-14 -8 A16 16 0 1 1 -14 8 Z" fill="#138a7e"/></g>`;
let hb2='';HB2.forEach(([x,y],k)=>hb2+=`<circle cx="${x}" cy="${y}" r="5.5" fill="#b3202f" class="tb popc" style="animation-delay:${(k*.08).toFixed(2)}s"/>`);
return `<svg viewBox="0 0 800 450">
<rect id="ves" x="20" y="80" width="760" height="160" rx="80" fill="#fbe7e7" stroke="#eebcbc" stroke-width="3" style="transition:fill 2s"/>
<text x="60" y="66" class="t-s">Blood vessel (plasma)</text>
<g data-s="0"><g transform="translate(200 160)"><g class="tb burst" data-s="0"><circle r="40" fill="url(#gR)"/></g></g>${hb}</g>
<g data-s="1">${hp}<text x="60" y="292" class="t-l" style="font-size:20px">Free haptoglobin</text>
<rect x="60" y="306" width="230" height="18" rx="9" fill="#e8e2d6"/><rect id="hbar" x="60" y="306" width="230" height="18" rx="9" fill="#138a7e" style="transition:width .6s"/></g>
<g data-s="2">${hb2}<text x="560" y="272" text-anchor="middle" class="t-l f-coral">Hemoglobinemia</text></g>
<g data-s="3"><path d="M430 240 C430 300 470 300 470 330" stroke="#e9b9b9" stroke-width="10" fill="none"/>
<path d="M450 330 C420 330 412 390 450 404 C478 414 500 396 492 380 C486 368 500 360 500 348 C500 332 476 326 450 330 Z" fill="#a4473f"/>
<text x="462" y="440" text-anchor="middle" class="t-s">Kidney</text>
<path d="M500 370 C560 370 600 380 640 380" stroke="#e9d2b0" stroke-width="8" fill="none"/>
<path d="M640 340 L650 420 L730 420 L740 340 Z" fill="#fff" stroke="#b9ae9c" stroke-width="3"/><rect id="urine" x="646" y="364" width="88" height="54" fill="#f4e27a" style="transition:fill 3s"/>
<text x="690" y="446" text-anchor="middle" class="t-l f-coral" style="font-size:20px">Hemoglobinuria</text>
<circle r="5" fill="#b3202f"><animateMotion dur="2.6s" repeatCount="indefinite" path="M430 240 C430 300 470 300 470 330 C490 360 560 372 690 380"/></circle>
<circle r="5" fill="#b3202f"><animateMotion dur="2.6s" begin="-1.3s" repeatCount="indefinite" path="M430 240 C430 300 470 300 470 330 C490 360 560 372 690 380"/></circle></g>
</svg>`},
on:{1:()=>{for(let i=0;i<5;i++){const h=$s('#hp'+i),[dx,dy]=HB[i*2+1],tx=200+dx+140+12,ty=160+dy;
   const go=()=>{h.style.transform=`translate(${tx}px,${ty}px)`;later(()=>{$s('#hbd'+(i*2+1)).style.opacity=0;h.style.transform=`translate(${-60}px,${ty}px)`;$s('#hbar').setAttribute('width',Math.max(0,230-(i+1)*46))},1150)};
   if(instantFlag){$s('#hbd'+(i*2+1)).style.opacity=0;h.style.opacity=0;$s('#hbar').setAttribute('width',0)}else later(go,300+i*500)}},
   2:()=>{$s('#ves').style.fill='#f1b3b3'},3:()=>{later(()=>$s('#urine').style.fill='#6e2a1c',instantFlag?0:400)}}});

/* 12 hemosiderinuria */
SC.push({title:'Hemosiderinuria: the delayed clue',steps:[
 "As hemoglobin passes through the kidney's tubules, the tubular cells absorb some of it.",
 "Inside those cells it's broken down, and the iron is stored as hemosiderin.",
 "Tubular cells turn over, so days after the hemolytic episode they slough off into the urine carrying their iron. This is hemosiderinuria, a classic delayed clue."],
html:()=>{let top='',bot='';
for(let i=0;i<6;i++){const x=40+i*122;
 top+=`<g><rect x="${x}" y="70" width="116" height="78" rx="14" fill="#f6e9ef" stroke="#d9b8c6" stroke-width="2"/><ellipse cx="${x+58}" cy="102" rx="14" ry="10" fill="#c79bb0"/></g>`;
 let dots='',gran='';for(let k=0;k<3;k++)dots+=`<circle cx="${x+22+k*34}" cy="${270+(k%2)*10}" r="5" fill="#b3202f" class="tb popc" style="animation-delay:${(i*.25+k*.15+.6).toFixed(2)}s"/>`;
 [[18,16],[44,30],[70,14],[94,34],[28,44],[58,50],[86,58],[40,64]].forEach(([a,b])=>gran+=`<circle cx="${x+a}" cy="${252+b}" r="4.5" fill="#9a6a1c"/>`);
 bot+=`<g id="bc${i}" class="tb"><rect x="${x}" y="252" width="116" height="86" rx="14" fill="#f6e9ef" stroke="#d9b8c6" stroke-width="2"/><ellipse cx="${x+58}" cy="318" rx="14" ry="10" fill="#c79bb0"/><g data-s="0">${dots}</g><g data-s="1">${gran}</g></g>`}
let flow='';[184,200,216].forEach((y,k)=>{for(let j=0;j<3;j++)flow+=`<circle r="5" fill="#b3202f"><animateMotion dur="6s" begin="-${(j*2+k*.7).toFixed(1)}s" repeatCount="indefinite" path="M20 ${y} H790"/></circle>`});
return `<svg viewBox="0 0 800 450">
<text data-s="1" x="400" y="46" text-anchor="middle" class="t-l f-gold">Iron stored as hemosiderin</text>
${top}<rect x="20" y="150" width="760" height="100" fill="#fff8e1"/>
<text x="770" y="206" text-anchor="end" class="t-s" style="font-size:17px">urine →</text>
<text x="34" y="172" class="t-s" style="font-size:17px">Tubule lumen</text>
<g data-s="0">${flow}</g>${bot}
<line x1="30" y1="346" x2="770" y2="346" stroke="#8b7a8e" stroke-width="4"/><text x="30" y="370" class="t-s" style="font-size:16px">basement membrane</text>
<g data-s="2"><rect x="80" y="390" width="640" height="46" rx="23" fill="#f1ece2"/>
<text x="250" y="420" text-anchor="middle" class="t-l" style="font-size:18px">Day 0: hemoglobinuria</text><text x="400" y="420" text-anchor="middle" class="t-l">→</text>
<text x="555" y="420" text-anchor="middle" class="t-l f-coral" style="font-size:18px">Days later: hemosiderinuria</text></g>
</svg>`},
on:{2:()=>{['#bc1','#bc4'].forEach((id,k)=>later(()=>$s(id).classList.add('slough'),instantFlag?0:600+k*700))}}});


SC[1].fx={1:'burst'};SC[4].fx={1:'wrong'};SC[6].fx={3:'pop'};SC[7].fx={0:'pop'};SC[10].fx={0:'burst',1:'pop'};SC[11].fx={2:'pop'};
const Q=[
 {q:"Which MCV defines a normocytic anemia?",o:["80–100 fL","Under 80 fL","Over 100 fL"],a:0,w:"Normocytic means the cells are normal-sized: an MCV of 80 to 100 fL."},
 {q:"Which test best separates destruction from underproduction in a normocytic anemia?",o:["Reticulocyte count, corrected for hematocrit","Serum ferritin","Peripheral smear for target cells"],a:0,w:"A healthy marrow facing destruction pumps out reticulocytes; a failing marrow can't."},
 {q:"Why does a reticulocyte look bluish on a smear?",o:["It still holds residual RNA","It still has its nucleus","It contains extra iron"],a:0,w:"Reticulocytes have no nucleus but keep leftover RNA for about a day, which tints the cytoplasm blue."},
 {q:"Reticulocyte count 9%, hematocrit 20%. What is the corrected count and what does it suggest?",o:["4%: good marrow response, think destruction","9%: good marrow response, think destruction","2%: poor marrow response, think underproduction"],a:0,w:"9% × 20/45 = 4%, which is above 3%, so the marrow is responding and peripheral destruction is likely."},
 {q:"Why is the uncorrected reticulocyte count falsely high in anemia?",o:["It is a percentage of a reduced total red cell count","Reticulocytes live longer in anemia","The spleen releases stored reticulocytes"],a:0,w:"The same number of reticulocytes divided by fewer total cells gives a bigger percentage."},
 {q:"Where are red cells destroyed in extravascular hemolysis?",o:["Macrophages of the spleen, liver and lymph nodes","Inside the blood vessels","In the renal tubules"],a:0,w:"The reticuloendothelial system's macrophages remove the red cells outside the vessels."},
 {q:"The jaundice of extravascular hemolysis is due to:",o:["Unconjugated bilirubin exceeding the liver's conjugating capacity","Blocked bile ducts with conjugated bilirubin","Free hemoglobin staining the skin"],a:0,w:"Macrophages turn protoporphyrin into unconjugated bilirubin faster than the liver can conjugate it."},
 {q:"Chronic extravascular hemolysis raises the risk of which gallstones?",o:["Bilirubin (pigment) stones","Cholesterol stones","Calcium oxalate stones"],a:0,w:"Bile supersaturated with bilirubin lets it precipitate as pigment stones."},
 {q:"Which is the earliest laboratory change in intravascular hemolysis?",o:["Decreased serum haptoglobin","Hemosiderinuria","Splenomegaly"],a:0,w:"Haptoglobin binds free hemoglobin as soon as it appears, so free haptoglobin falls first."},
 {q:"Hemosiderinuria appears days after an episode of intravascular hemolysis because:",o:["Iron-loaded tubular cells slough into the urine as they turn over","Hemoglobin takes days to be filtered","Haptoglobin carries iron into the urine"],a:0,w:"Tubular cells absorb hemoglobin, store the iron as hemosiderin and shed into the urine days later."}];
const V=[
 {t:"Jaundice and a big spleen",s:"A 19-year-old man has fatigue and yellow eyes. His mother had her gallbladder removed at 25. Exam shows scleral icterus and splenomegaly. Hb 9.2 g/dL, MCV 90 fL, hematocrit 27%, reticulocyte count 12%, indirect bilirubin raised.",q:"Where are his red cells mainly being destroyed?",o:["Macrophages in the spleen","Inside the blood vessels","They aren't destroyed; the marrow is underproducing","Lost through occult GI bleeding"],a:0,w:["Corrected retic = 12% × 27/45 ≈ 7%, a strong marrow response. Splenomegaly, unconjugated jaundice and family gallstones point to extravascular hemolysis in the spleen.","Intravascular hemolysis gives hemoglobinuria and low haptoglobin, and wouldn't explain a large spleen.","A corrected count of about 7% means the marrow is working hard, not failing.","Blood loss wouldn't cause unconjugated hyperbilirubinemia or splenomegaly."]},
 {t:"Dark urine after a transfusion",s:"Minutes into a transfusion, a 45-year-old woman develops fever, flank pain and red-brown urine. Plasma is pink, and serum haptoglobin is undetectable. The transfusion is stopped and she recovers.",q:"Which urine finding may still appear several days later, after the urine color clears?",o:["Hemosiderin in shed tubular cells","Bilirubin gallstones in the urine","Ring sideroblasts","Bence Jones protein"],a:0,w:["This is intravascular hemolysis. Tubular cells that absorbed hemoglobin store iron as hemosiderin and slough into the urine days later.","Gallstones form in the gallbladder from chronic extravascular hemolysis, not in urine.","Ring sideroblasts are marrow cells seen in sideroblastic anemia.","Bence Jones protein comes from plasma cell disorders, not hemolysis."]},
 {t:"A low count in kidney disease",s:"A 70-year-old man with chronic kidney disease has fatigue. Hb 9.5 g/dL, MCV 88 fL, hematocrit 28%, reticulocyte count 1.2%. Bilirubin and haptoglobin are normal.",q:"How should his reticulocyte count be interpreted?",o:["Poor marrow response, suggesting underproduction","Good marrow response, suggesting hemolysis","Good response to acute blood loss","Normal, so no anemia work-up is needed"],a:0,w:["Corrected retic = 1.2% × 28/45 ≈ 0.75%, well under 3%. The marrow isn't responding, as expected with low erythropoietin from kidney disease.","Hemolysis would raise the corrected count above 3% and usually bilirubin, with low haptoglobin.","A good response would push the corrected count above 3%; his is under 1%.","He is anemic and his marrow isn't compensating, so the cause needs explaining."]}];
ANIM.lesson({slug:"normocytic-anemia",audio:1,les:["p-anemia2","p-anemia1"],title:"Normocytic anemia and hemolysis",crumb:"Pathology · Blood and lymph nodes",
 lede:"Reticulocytes, the corrected count, and the two faces of hemolysis: extravascular and intravascular.",
 recap:`<table class="tbl"><thead><tr><th></th><th>Extravascular</th><th>Intravascular</th></tr></thead><tbody>
<tr><td>Where</td><td>Macrophages of the spleen, liver and lymph nodes</td><td>Inside the blood vessels</td></tr>
<tr><td>Hallmarks</td><td>Splenomegaly · jaundice (unconjugated bilirubin) · bilirubin gallstones</td><td>↓ Haptoglobin · hemoglobinemia · hemoglobinuria · hemosiderinuria (days later)</td></tr>
<tr><td>Shared</td><td colspan="2">Anemia with a normal MCV and a healthy marrow: hyperplasia, corrected reticulocyte count above 3%</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Corrected RC</b> = RC × Hct / 45. Above 3%: think destruction. Below 3%: think underproduction.</div>
<div class="pearl"><b>Why blue?</b> Reticulocytes keep residual RNA for about a day after release.</div>
<div class="pearl"><b>Earliest intravascular clue:</b> haptoglobin falls as it binds free hemoglobin.</div>
<div class="pearl"><b>Delayed clue:</b> hemosiderinuria appears days later as tubular cells slough.</div></div>`,quiz:Q,cases:V});
