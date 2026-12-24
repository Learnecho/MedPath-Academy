const pill0=pill;const out2=document.createElement('canvas');out2.width=1080;out2.height=1920;const o2=out2.getContext('2d',{alpha:false});const gf=g;let SH;
const SRC={bleach:['meet','a',0,1,()=>20],roll:['roll','c',.15,.75,(t)=>cl(430+(t-at('c'))*118-540,0,840)],stick:['stick','b',-.12,.32,()=>610],cross:['cross','a',.17,.62,()=>180],chase:['cross','b',.42,.97,()=>620],eat:['eat','b',0,1,()=>160],burst:['burst','b',.6,1.12,()=>840]};
async function initS(){await init();SH=await(await fetch('short.json')).json();return SH.end}
function capS(s,y,sz,col,mw=980){const L=wlines(s,sz,mw);L.forEach((l,i)=>txt(l,540,y+i*sz*1.16,sz,col,{st:C.ink,lw:16}))}
function drawS(T0){let i=SH.b.findIndex((b,j)=>j===SH.b.length-1||T0<SH.b[j+1].s-.02);const b=SH.b[i],nx=i<SH.b.length-1?SH.b[i+1].s:SH.end,u=cl((T0-b.s)/(nx-b.s)),t=T0;
 const G=o2.createLinearGradient(0,0,0,1920);G.addColorStop(0,'#24104d');G.addColorStop(1,'#0c5872');o2.fillStyle=G;o2.fillRect(0,0,1080,1920);
 if(SRC[b.id]){const[a,bt,f0,f1,cx]=SRC[b.id];cur=SC.find(s=>s.id===a);const q=cur.b[bt],lt=q.s+q.d*mix(f0,f1,u);pill=()=>{};head=()=>{};tracker=()=>{};g=gf;g.setTransform(1,0,0,1,0,0);g.save();D[a](lt);g.restore();const x=cx(lt);o2.drawImage(cv,x,0,1080,1080,0,430,1080,1080);
  g=o2;pill=pill0;g.fillStyle=C.yel;g.fillRect(0,424,1080,8);g.fillRect(0,1508,1080,8);
  const H1={bleach:'Your blood makes BLEACH',roll:'1 · ROLL',stick:'2 · STICK',cross:'3 · CROSS',chase:'4 · CHASE',eat:'5 · KILL',burst:'5 · KILL'}[b.id];capS(H1,b.id==='bleach'?215:265,b.id==='bleach'?118:150,C.yel,1000);capS(b.t,1600,60,C.cream)}
 else{g=o2;pill=pill0;const S=1080/W;g.save();for(let i=0;i<14;i++){const q=i/14*T+t*.08;g.beginPath();g.moveTo(540,1000);g.lineTo(540+2600*Math.cos(q),1000+2600*Math.sin(q));g.lineTo(540+2600*Math.cos(q+.22),1000+2600*Math.sin(q+.22));g.fillStyle='rgba(255,255,255,.045)';g.fill()}g.restore();
  const Qb=SH.b.find(x=>x.id==='q'),ans=b.id==='a',tq=t-Qb.s;
  if(b.id!=='end'){txt('YOUR TURN',540,190,150,C.yel,{st:C.ink,lw:24});[['Cord still attached at 5 weeks',.1],['Infection with no pus',.42],['White cell count very high',.6]].forEach(([s,f],i)=>{const k=cl((tq-Qb.d*f)/.3);if(k<=0)return;g.save();g.globalAlpha=k;rr(70,310+i*128,940,108,28,'#fff8ef');txt(s,540,366+i*128,54,C.ink,{w:700});g.restore()});if(tq>Qb.d*.8)txt('Which step is broken?',540,760,78,C.cream);
   ['Roll','Stick','Kill'].forEach((s,i)=>{const k=cl((tq-Qb.d*.84-i*.12)/.25);if(k<=0)return;const hit=ans&&i===1;g.save();g.globalAlpha=k*(ans&&!hit?.3:1);rr(120,840+i*150,840,128,34,hit?'#23b26b':'#5b3fa3',hit?'#fff':'#8d78cf',5);circ(200,904+i*150,40,hit?'#fff':C.yel);txt('ABC'[i],200,906+i*150,48,C.ink);txt(s,280,906+i*150,62,'#fff',{al:'left',w:700});g.restore()});
   if(ans){pill('LAD: they roll but can\'t stop',540,1360,52,C.red,'#fff',(t-b.s)/.4)}else if(tq>Qb.d){const n=Math.max(1,Math.ceil(nx-t));circ(540,1370,66,'rgba(20,8,40,.6)');g.beginPath();g.arc(540,1370,60,-T/4,-T/4+T*(nx-t)/(nx-Qb.s-Qb.d));g.strokeStyle=C.yel;g.lineWidth=14;g.stroke();txt(String(n),540,1373,70,C.cream)}
   neut(540,1640,165,t,{mood:ans?1:.3,brow:!ans&&tq>Qb.d?1:0,look:[0,-.7]})}
  else{speed(t,540,760,520,.25);neut(540,760,330,t,{mood:1});txt('MedPath',540,1270,170,C.cream,{st:C.ink,lw:24});txt('Academy',540,1430,170,C.yel,{st:C.ink,lw:24});txt('Watch the full lesson',540,1590,64,C.cream,{w:700,f:'F'})}}
 g.setTransform(1,0,0,1,0,0)}
