const cv=document.getElementById('c'),W=1920,H=1080;let g=cv.getContext('2d',{alpha:false});
const C={deep:'#4a0f1d',wine:'#6d1a2b',rbc:'#c9343f',rbcD:'#8f1d2b',wall:'#ef9fa0',wallD:'#d4747b',tis:'#fbe3cd',tisD:'#f1cba9',ink:'#2a1430',cream:'#fff4e6',yel:'#ffcf3f',teal:'#12a594',lil:'#e6defb',nuc:'#5b3fa3',grn:'#6fae3d',grnD:'#3f7a22',red:'#e5383b',blue:'#2f66d0',mut:'#7a5560'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,io=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-Math.pow(1-cl(x),3);
const pop=x=>{x=cl(x);if(x<=0)return 0;const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const R=(n,s)=>{let r=s;return Array.from({length:n},()=>{r=(r*16807)%2147483647;return r/2147483647})};
const T=6.28318;
function txt(s,x,y,sz,col,o={}){g.save();g.globalAlpha*=o.a??1;g.font=`${o.w||800} ${sz}px ${o.f||'B'}`;g.textAlign=o.al||'center';g.textBaseline='middle';if(o.sc!=null){g.translate(x,y);g.scale(o.sc,o.sc);x=y=0}if(o.st){g.lineJoin='round';g.strokeStyle=o.st;g.lineWidth=o.sw||12;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function rr(x,y,w,h,r,f,s,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.stroke()}}
function circ(x,y,r,f,s,lw){g.beginPath();g.arc(x,y,Math.max(0,r),0,T);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.stroke()}}
// pill label that pops in; k=progress 0..1
function pill(s,x,y,sz,bg,fg,k){if(k<=0)return;g.save();g.translate(x,y);const p=pop(k);g.scale(p,p);g.font=`700 ${sz}px F`;const w=g.measureText(s).width+sz*1.3;rr(-w/2,-sz*.85,w,sz*1.7,sz*.85,bg);txt(s,0,sz*.04,sz,fg,{w:700,f:'F'});g.restore()}
function line(x1,y1,x2,y2,col,lw,dash){g.save();g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';if(dash)g.setLineDash(dash);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore()}
function arrow(x1,y1,x2,y2,col,lw,k=1){if(k<=0)return;const x=mix(x1,x2,k),y=mix(y1,y2,k),a=Math.atan2(y2-y1,x2-x1);line(x1,y1,x-Math.cos(a)*lw*2,y-Math.sin(a)*lw*2,col,lw);g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.lineTo(-lw*3.2,-lw*2);g.lineTo(-lw*3.2,lw*2);g.fill();g.restore()}
function cross(x,y,r,k){if(k<=0)return;g.save();g.translate(x,y);const p=pop(k);g.scale(p,p);line(-r,-r,r,r,'#fff',r*.62);line(r,-r,-r,r,'#fff',r*.62);line(-r,-r,r,r,C.red,r*.38);line(r,-r,-r,r,C.red,r*.38);g.restore()}
// ---- actors
function rbc(x,y,r,a,al=1){g.save();g.globalAlpha*=al;g.translate(x,y);g.rotate(a);g.scale(1,.72+.2*Math.sin(a*2));circ(0,0,r,C.rbc);circ(0,r*.05,r*.62,'#a82633');circ(0,-r*.02,r*.44,'#b92d39');g.restore()}
function neut(x,y,r,t,o={}){ // o: rot, sx, sy, mood(-1 worried..1 happy), look [dx,dy], face, gran(0/1 giant), al
 g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.scale(o.sx||1,o.sy||1);g.rotate(o.rot||0);const sd=o.sd||0;
 g.beginPath();for(let i=0;i<=120;i++){const a=i/120*T,q=r*(1+.022*Math.sin(a*3+t*2.1+sd)+.012*Math.sin(a*5-t*1.7+sd*2));const px=Math.cos(a)*q,py=Math.sin(a)*q;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();
 const G=g.createRadialGradient(-r*.3,-r*.35,r*.1,0,0,r*1.05);G.addColorStop(0,'#fbf9ff');G.addColorStop(.65,C.lil);G.addColorStop(1,'#c3b4ee');g.fillStyle=G;g.fill();g.strokeStyle='#8d78cf';g.lineWidth=Math.max(2.5,r*.045);g.stroke();
 const gr=R(28,77+sd|0||77);if(!o.gran)for(let i=0;i<14;i++){const a=gr[i]*T,d=r*(.35+.5*gr[i+14]);circ(Math.cos(a)*d,Math.sin(a)*d,r*.032,'#a58fe0')}
 else for(const[a,b,c]of[[-.55,.28,.2],[.52,.42,.24],[.1,.68,.17],[-.62,-.28,.15]])circ(a*r,b*r,c*r,'#8b2f8f','#64206a',r*.03);
 // lobed nucleus
 g.fillStyle=C.nuc;g.strokeStyle=C.nuc;g.lineWidth=r*.12;g.lineCap='round';if(!o.nonuc){g.beginPath();g.moveTo(-.36*r,.3*r);g.quadraticCurveTo(-.1*r,.52*r,.02*r,.34*r);g.quadraticCurveTo(.2*r,.2*r,.38*r,.34*r);g.stroke();g.beginPath();g.ellipse(-.38*r,.28*r,.2*r,.17*r,.4,0,T);g.fill();g.beginPath();g.ellipse(.0*r,.42*r,.19*r,.16*r,0,0,T);g.fill();g.beginPath();g.ellipse(.4*r,.3*r,.2*r,.17*r,-.4,0,T);g.fill()}
 if(o.face!==0){g.rotate(-(o.rot||0)*(o.upright?1:0));const L=o.look||[0,0],bl=((t+sd)%3.7)<.13?.12:1,m=o.mood??.4;for(const s of[-1,1]){g.save();g.translate(s*r*.27,-r*.22);g.scale(1,bl);g.beginPath();g.ellipse(0,0,r*.15,r*.18,0,0,T);g.fillStyle='#fff';g.fill();circ(L[0]*r*.06,L[1]*r*.07,r*.09,C.ink);circ(L[0]*r*.06+r*.03,L[1]*r*.07-r*.035,r*.03,'#fff');g.restore();
   if(o.brow)line(s*r*.42,-r*(.5+.04*o.brow),s*r*.15,-r*(.5-.1*o.brow),C.ink,r*.055)}
  g.strokeStyle=C.ink;g.lineWidth=r*.05;g.beginPath();g.moveTo(-r*.12,r*.05-m*r*.02);g.quadraticCurveTo(0,r*.05+m*r*.13,r*.12,r*.05-m*r*.02);g.stroke()}
 g.restore()}
function bug(x,y,r,t,o={}){g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.rotate((o.rot||0)+.06*Math.sin(t*2+x));g.scale(o.s||1,o.s||1);
 for(let i=0;i<10;i++){const a=i/10*T;const px=Math.cos(a)*r*1.35,py=Math.sin(a)*r*.78;line(px,py,px*1.16+4*Math.sin(t*5+i),py*1.28,C.grnD,r*.05)}
 rr(-r*1.35,-r*.78,r*2.7,r*1.56,r*.78,o.dead?'#a9b08f':C.grn,o.dead?'#7d8268':C.grnD,r*.08);rr(-r*1.05,-r*.55,r*1.4,r*.26,r*.13,'rgba(255,255,255,.35)');
 if(o.face!==0)for(const s of[-1,1]){if(o.dead){line(s*r*.35-r*.1,-r*.1,s*r*.35+r*.1,r*.1,C.ink,r*.07);line(s*r*.35+r*.1,-r*.1,s*r*.35-r*.1,r*.1,C.ink,r*.07)}else{circ(s*r*.35,0,r*.13,'#fff');circ(s*r*.35+(o.lx||0)*r*.05,0,r*.075,C.ink)}}
 g.restore()}
function ab(x,y,a,s,col,k){if(k<=0)return;g.save();g.translate(x,y);g.rotate(a);const p=pop(k)*s;g.scale(p,p);line(0,0,0,-26,col,9);line(0,-26,-17,-46,col,9);line(0,-26,17,-46,col,9);g.restore()}
function knob(x,y,a,s,col,k){if(k<=0)return;g.save();g.translate(x,y);g.rotate(a);const p=pop(k)*s;g.scale(p,p);line(0,0,0,-18,col,9);circ(0,-32,16,col,'#0b7568',4);g.restore()}
// ---- world: lumen above wallY, tissue below
const RB=(()=>{const a=R(200,4242);return Array.from({length:40},(_,i)=>({x:a[i*4],y:a[i*4+1],r:a[i*4+2],s:a[i*4+3]}))})();
let flowX=0;
function lumen(t,wy,speed,o={}){const G=g.createLinearGradient(0,0,0,wy);G.addColorStop(0,'#3a0a16');G.addColorStop(.55,C.wine);G.addColorStop(1,'#8c2a39');g.fillStyle=G;g.fillRect(-10,-10,W+1500,wy+60);
 const far=o.far??1;for(const b of RB.slice(0,o.n??34)){const dp=.45+.55*b.s,span=W+400,x=((b.x*span+speed*dp)%span+span)%span-200;const y=mix(o.top??40,wy-(o.clear??210),b.y);rbc(x,y,(26+26*dp)*far,b.r*6+t*(.5+b.r)*.8,.35+.6*dp)}}
function wall(t,wy,o={}){ // endothelial row; gap at gx widened by gw
 const G=g.createLinearGradient(0,wy,0,H);G.addColorStop(0,C.tis);G.addColorStop(1,C.tisD);g.fillStyle=G;g.fillRect(-900,wy+34,W+2400,H+900);
 g.save();g.globalAlpha=.5;for(let i=0;i<13;i++){g.strokeStyle='#e9b78f';g.lineWidth=7;g.beginPath();const y=wy+130+i*62;g.moveTo(-900,y);for(let x=-900;x<=W+1500;x+=80)g.lineTo(x,y+18*Math.sin(x/170+i*1.9));g.stroke()}g.restore();
 const cw=240;for(let i=-4;i<15;i++){let x=i*cw+10,w=cw-14;if(o.gx!=null){const e=i*cw+cw;/*gap centre*/if(Math.abs(e-o.gx)<cw/2){w-=o.gw/2}if(Math.abs(e-cw-o.gx)<cw/2){x+=o.gw/2;w-=o.gw/2}}
  rr(x,wy,w,70,34,C.wall,C.wallD,5);g.beginPath();g.ellipse(x+w/2,wy+36,34,16,0,0,T);g.fillStyle='#c4596a';g.fill()}}
function selectin(x,y,k,col=C.yel){if(k<=0)return;g.save();g.translate(x,y+6);const p=pop(k);g.scale(1,p);line(0,0,0,-40,col,10);g.strokeStyle=col;g.lineWidth=10;g.lineCap='round';g.beginPath();g.arc(0,-60,20,.2*T+.3,.8*T+.95+1.2-1.2);g.stroke();g.restore()}
function icam(x,y,k){if(k<=0)return;g.save();g.translate(x,y+6);g.scale(1,pop(k));rr(-13,-62,26,64,11,C.teal,'#0b7568',4);rr(-24,-78,48,24,10,C.teal,'#0b7568',4);g.restore()}
function integ(x,y,a,k){if(k<=0)return;g.save();g.translate(x,y);g.rotate(a);const p=pop(k);g.scale(p,p);line(-9,0,-9,30,C.red,11);line(9,0,9,30,C.red,11);line(-9,30,-24,50,C.red,11);line(9,30,24,50,C.red,11);g.restore()}
const ST=['roll','stick','cross','chase','kill'];
function tracker(n,k=1){g.save();g.globalAlpha*=k;const w=196,x0=W/2-w*2.5;rr(x0-14,26,w*5+28,72,36,'rgba(30,8,20,.72)');ST.forEach((s,i)=>{const on=i===n;if(on)rr(x0+i*w+4,34,w-8,56,28,C.yel);txt((i+1)+'  '+s[0].toUpperCase()+s.slice(1),x0+i*w+w/2,63,34,on?C.ink:i<n?'#fff4e6':'#c79fa6',{w:700})});g.restore()}
function head(s,k,col=C.cream,y=170,sz=76){if(k>0)txt(s,W/2,y+(1-out(k))*24,sz,col,{a:cl(k*1.5)})}
// ---- timing: B[scene]={beat:{s,d,t}}; at(beat,phrase) = when phrase is spoken
let SC=[],cur;
function wt(s){let n=0;for(const c of s)n+=/[.:?!]/.test(c)?7:c===','?4:1;return n}
function at(b,ph){const q=cur.b[b];if(!ph)return q.s;const i=q.t.indexOf(ph);if(i<0)throw Error('phrase? '+b+': '+ph);return q.s+q.d*wt(q.t.slice(0,i))/wt(q.t)}
const D={};
D.hook=t=>{const wy=760,A=at('a','Within hours'),N=at('b','The soldiers'),B=at('b','hunt down'),Cc=at('c');
 const z=1+.12*io(t/12);g.fillStyle='#bfe3ea';g.fillRect(0,0,W,H);g.save();g.translate(W/2,H/2);g.scale(z,z);g.translate(-W/2,-H/2);
 // skin
 g.fillStyle='#f3b38d';g.fillRect(-200,250,W+400,900);g.fillStyle='#f9cfae';g.fillRect(-200,330,W+400,900);g.beginPath();g.moveTo(-200,340);for(let x=-200;x<=W+200;x+=20)g.lineTo(x,345+26*Math.sin(x/62));g.lineTo(W+200,240);for(let x=W+200;x>=-200;x-=20)g.lineTo(x,240+6*Math.sin(x/150));g.fillStyle='#e8956c';g.fill();
 const rd=io((t-A)/5);if(rd>0){const G=g.createRadialGradient(1130,470,40,1130,470,520);G.addColorStop(0,`rgba(232,60,60,${.42*rd})`);G.addColorStop(1,'rgba(232,60,60,0)');g.fillStyle=G;g.fillRect(400,240,1400,700)}
 // vessel band
 const G=g.createLinearGradient(0,wy-20,0,H+60);G.addColorStop(0,'#8c2a39');G.addColorStop(1,'#4a0f1d');g.fillStyle=G;g.fillRect(-200,wy,W+400,500);for(let i=-1;i<9;i++)rr(i*240+6,wy-26,228,52,26,C.wall,C.wallD,5);
 for(const b of RB.slice(0,26)){const sp=W+400,x=((b.x*sp+t*260*(.6+.5*b.s))%sp)-200;rbc(x,mix(840,1060,b.y),34+18*b.s,b.r*6+t,.9)}
 // splinter
 const d=out((t-.35)/.55),sy=mix(-620,0,d)+(d>=1?8*Math.exp(-(t-.9)*7)*Math.sin((t-.9)*50):0);g.save();g.translate(1130,sy);g.rotate(.22);g.beginPath();g.moveTo(40,-160);g.lineTo(130,-160);g.lineTo(100,300);g.lineTo(68,440);g.lineTo(52,300);g.closePath();g.fillStyle='#a8703f';g.fill();g.strokeStyle='#6d4322';g.lineWidth=7;g.stroke();line(85,-140,78,330,'#8a5a30',6);line(110,-120,92,240,'#8a5a30',4);g.restore();
 [[1010,505,30,.2],[1240,540,34,-.5],[960,610,24,.9],[1180,650,28,.1],[1330,440,24,1.2],[900,480,22,-.8]].forEach(([x,y,r,q],i)=>bug(x,y,r,t,{rot:q,s:pop((t-1.1-i*.18)/.4)}));
 // army
 if(t>A-.2)for(let i=0;i<9;i++){const q=t-A+.2-i*.42;if(q<0)continue;const tx=250+i*185,x=mix(-160,tx+(i>6?40:0),out(q/2.2));neut(x,925+(i%3-1)*52+8*Math.sin(t*3+i),66,t,{sd:i*1.3,brow:1,look:[.6,-1],mood:.1})}
 g.restore();
 if(t>N&&t<Cc-.1)pill('neutrophils',W/2-520,680,54,C.nuc,'#fff',(t-N-.5)/.4);
 if(t>Cc-.3){const k=io((t-Cc+.3)/.5);g.fillStyle=`rgba(42,10,24,${.78*k})`;g.fillRect(0,0,W,H);txt('How a neutrophil',W/2,440+(1-k)*30,132,C.cream,{a:k});txt('hunts and kills',W/2,585+(1-k)*30,132,C.yel,{a:k})}};
D.map=t=>{lumen(t,1300,t*120,{n:20,clear:0});g.fillStyle='rgba(50,10,24,.55)';g.fillRect(0,0,W,H);head('Five steps from blood to kill',t/.5,C.cream,200,84);
 const ph=['Roll','stick','cross','chase','kill'],nm=['Roll','Stick','Cross','Chase','Kill'];const K=ph.map(p=>(t-at('a',p))/.45);line(300,560,mix(300,1620,cl(K[4]*.2+(K.filter(k=>k>0).length-1)/4,0,1)),560,'#ffcf3f66',12);
 ph.forEach((p,i)=>{const k=K[i];if(k<=0)return;const x=300+i*330,b=pop(k);g.save();g.translate(x,560);g.scale(b,b);circ(0,0,128,C.cream);g.beginPath();g.arc(0,0,122,0,T);g.clip();
  if(i===0){g.fillStyle=C.wall;g.fillRect(-140,60,280,80);selectin(-60,60,1);selectin(60,60,1);neut(0,-12,52,t,{rot:t*2.4,upright:1})}
  if(i===1){g.fillStyle=C.wall;g.fillRect(-140,60,280,80);icam(-38,62,1);icam(38,62,1);neut(0,-22,56,t,{brow:1})}
  if(i===2){rr(-150,-26,112,52,26,C.wall,C.wallD,4);rr(38,-26,112,52,26,C.wall,C.wallD,4);neut(0,6,56,t,{sx:.62,sy:1.5,mood:0})}
  if(i===3){for(let j=0;j<6;j++)circ(-20+j*22,20-j*5,5+j*2,C.yel);neut(-62,24,44,t,{look:[1,0]});bug(92,-14,26,t)}
  if(i===4){neut(0,0,96,t,{nonuc:0,mood:1});circ(0,-0,0);bug(40,58,20,t,{dead:1})}
  g.restore();txt(nm[i],x,755,66,C.yel,{a:cl(k)});txt(String(i+1),x,392,48,C.cream,{a:cl(k),w:700})})};
function rollScene(t,o){}
D.roll=t=>{const wy=720,sl=at('a','so blood slows'),dr=at('a','and neutrophils drift'),mg=at('a','That drift'),hk=at('b','sticky hooks'),P=at('b','P-selectin'),E=at('b','E-selectin'),ct=at('c'),wk=at('c','The grip');
 // integrate flow: fast then slow
 const v0=760,v1=190,q=t-sl,fx=q<0?v0*t:v0*sl+ (q<1.6?v0*q+(v1-v0)*q*q/3.2:v0*1.6+(v1-v0)*.8+v1*(q-1.6));
 lumen(t,wy,fx,{clear:mix(150,250,io((t-dr)/2))});wall(t,wy);tracker(0,cl(t*2));
 const drift=io((t-dr)/2.2),r=96;
 for(let i=0;i<14;i++)selectin(70+i*140,wy,(t-hk-i*.05)/.35,C.yel);
 if(t<ct){for(let i=0;i<3;i++){const sp=W+500,x=((i*sp/3+ (fx-v0*0)*.62)%sp)-250;const y=mix(360+i*50,wy-r-(t>hk?26:4),drift);neut(x,y,r*.92,t,{sd:i*2,rot:drift*x/r,upright:1,look:[.6,.6]})}}
 else{const x=430+(t-ct)*118;neut(x,wy-132-16+6*Math.abs(Math.sin(t*3)),150,t,{rot:(x)/150,upright:1,mood:.9,look:[.8,.3]});for(let i=0;i<9;i++){const a=i/9*T+x/150;const px=x+Math.cos(a)*150,py=wy-148+Math.sin(a)*150;circ(px,py,13,'#ff8f5a','#c75320',4)}}
 if(t<hk){if(t>mg)pill('margination = drifting to the edge',W/2,900,58,C.ink,C.cream,(t-mg)/.4);else if(t>sl)pill('wider vessel, slower blood',W/2,900,58,C.ink,C.cream,(t-sl)/.4)}
 else if(t<ct){pill('selectins',W/2,868,56,C.yel,C.ink,(t-hk)/.4);
  const k=(t-P)/.45;if(k>0){rr(150,926,760,120,30,'#fff8ef','#e3b98f',5);txt('P-selectin',180,962,44,C.ink,{al:'left',a:cl(k)});txt('histamine → Weibel–Palade bodies',180,1014,34,C.mut,{al:'left',w:700,f:'F',a:cl(k)});for(let i=0;i<4;i++){rr(690+i*52,944+((i%2)*10),40,18,9,C.yel,'#b98900',3)}}
  const e=(t-E)/.45;if(e>0){rr(1010,926,760,120,30,'#fff8ef','#e3b98f',5);txt('E-selectin',1040,962,44,C.ink,{al:'left',a:cl(e)});txt('made after TNF and IL-1',1040,1014,34,C.mut,{al:'left',w:700,f:'F',a:cl(e)})}}
 else{pill('selectin + sialyl Lewis X',W/2,880,58,C.yel,C.ink,(t-ct-.3)/.4);pill('weak grip → rolling',W/2,1000,50,C.ink,C.cream,(t-wk)/.4)}};
D.stick=t=>{const wy=720,ic=at('a','make the wall raise'),ig=at('a','Meanwhile'),lk=at('b'),sm=at('b','Selectins slow'),im=at('b','Integrins make');
 lumen(t,wy,t*190,{clear:330});wall(t,wy);for(let i=0;i<14;i++)selectin(70+i*140,wy,1,'#e0b23a');for(let i=0;i<13;i++)icam(140+i*140,wy,(t-ic-i*.06)/.4);tracker(1);
 const r=165,x0=430,xe=980,k=cl(t/lk),x=t<lk?mix(x0,xe,k):xe,sq=t>lk?1+.09*Math.exp(-(t-lk)*5)*Math.cos((t-lk)*26):1,fl=io((t-lk)/.5),y=wy-r-26+18*fl;
 neut(x,y,r,t,{rot:t<lk?(x-xe)/r:0,upright:1,sx:(1+.07*fl)*sq,sy:(1-.07*fl)/sq,mood:.5,brow:fl,look:[.3,.6]});
 for(let i=0;i<9;i++){const a0=(i-4)*.36+T/4;const a=t<lk?i/9*T+(x-xe)/r:mix(i/9*T,a0,0)+0;if(t<lk)integ(x+Math.cos(a)*r*.97,y+Math.sin(a)*r*.97,a-T/4,(t-ig-1.4-i*.07)/.4)}
 if(t>=lk)for(let i=-2;i<=2;i++){integ(x+i*70*1.0,y+Math.sqrt(1-(i*70/ r/1.1)**2)*r*.93-10,-i*.2,1)}
 if(t>ig&&t<lk){[['C5a',300,250],['LTB4',620,330],['C5a',1290,300],['LTB4',1560,220]].forEach(([s,px,py],i)=>{const q=(t-ig-.5-i*.2);pill(s,mix(px,x,.25*io(q/3)),mix(py,y,.2*io(q/3))+8*Math.sin(t*3+i),40,C.yel,C.ink,q/.35)})}
 if(t<lk){pill('ICAM + VCAM ← TNF, IL-1',560,890,50,C.teal,'#fff',(t-ic)/.4);pill('integrins ← C5a, LTB4',1370,890,50,C.red,'#fff',(t-ig-1)/.4)}
 else{pill('selectins slow',640,900,62,C.yel,C.ink,(t-sm)/.4);pill('integrins STOP',1290,900,62,C.red,'#fff',(t-im)/.4);if(t<sm)pill('integrin locks onto ICAM',W/2,900,58,C.ink,C.cream,(t-lk)/.4)}};
D.lad=t=>{const wy=720,nm=at('a','This is'),b1=at('b',"They can't leave"),b2=at('b',"They can't reach"),b3=at('b','And the umbilical');
 lumen(t,wy,t*300,{clear:220,n:24});wall(t,wy);for(let i=0;i<13;i++)icam(140+i*140,wy,1);tracker(1);
 const n=t<b1?4:4+Math.floor(cl((t-b1)/2.2)*9);for(let i=0;i<n;i++){const sp=W+600,row=i%3,x=((i*sp/ (n<5?4:6.5)+t*240)%sp)-300,y=i<4?wy-175-(i%2)*14:250+row*140+(i%2)*24;neut(x,y,i<4?88:74,t,{sd:i*1.7,rot:x/90,upright:1,mood:-.9,look:[-.8,.5]})}
 if(t<b1){txt('no integrin, no grip',W/2,240,74,C.yel,{a:cl(t-1)});if(t>nm){pill('leukocyte adhesion deficiency (LAD)',W/2,880,62,C.red,'#fff',(t-nm)/.4);txt('CD18 defect',W/2,978,54,C.ink,{a:cl((t-at('a','a defect'))*2)})}}
 else{const X=[340,960,1580],k=[(t-b1)/.45,(t-b2)/.45,(t-b3)/.45],h=['blood count ↑↑','no pus','cord falls off late'];X.forEach((x,i)=>{if(k[i]<=0)return;g.save();g.translate(x,930);const p=pop(k[i]);g.scale(p,p);rr(-285,-118,570,236,36,'#fff8ef','#e3b98f',6);txt(h[i],0,74,50,C.ink);
  if(i===0)for(let j=0;j<6;j++)neut(-190+j*76,-34+(j%2)*12,34,t,{sd:j,mood:-.5});
  if(i===1){g.beginPath();g.ellipse(0,-30,150,58,0,0,T);g.fillStyle='#f08a80';g.fill();[-80,0,80].forEach((q,j)=>bug(q,-30+(j%2)*14,20,t+j))}
  if(i===2){circ(0,-30,66,'#f5c6a0','#d79a6c',5);g.strokeStyle='#e7d9b0';g.lineWidth=26;g.lineCap='round';g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(60,-100,120,-10,190,-66);g.stroke();g.strokeStyle='#c65b6a';g.lineWidth=6;g.beginPath();g.moveTo(0,-28);g.bezierCurveTo(60,-100,120,-10,190,-66);g.stroke();rr(-14,-52,28,40,8,'#5aa0d8')}
  g.restore()})}};
D.cross=t=>{const wy=560,sq=at('a','The neutrophil squeezes'),ve=at('a','This happens'),lk=at('a','where fluid'),ch=at('b'),tr=at('b','The trail is');
 const cam=io((t-ch+.2)/1.6),cx=cam*760,cy=cam*330;g.fillStyle=C.tisD;g.fillRect(0,0,W,H);g.save();g.translate(-cx,-cy);
 g.save();g.beginPath();g.rect(-100,-100,W+1600,wy+130);g.clip();lumen(t,wy,t*170,{clear:260,n:24});g.restore();
 const k=io((t-sq)/3.4),gx=720;wall(t,wy,{gx,gw:mix(0,96,Math.sin(cl(k)*3.14))});
 if(t>lk)for(let i=0;i<14;i++){const q=((t-lk)*.5+i/14)%1;const x=gx+(i%7-3)*170;g.globalAlpha=(1-q)*cl(t-lk);g.beginPath();g.ellipse(x+30*Math.sin(i),wy+80+q*330,13,18,0,0,T);g.fillStyle='#6fb6e8';g.fill();g.globalAlpha=1}
 // gradient trail
 const tx=2230,ty=1130;const TP=u=>[mix(760,tx-190,u),mix(860,ty-10,u)+70*Math.sin(u*5)];
 const dt=cl((t-ch)/1.3);for(let i=0;i<46;i++){const u=i/45;if(u>dt*1.05)break;const p=TP(u),n=1+Math.floor(u*4);for(let j=0;j<n;j++){circ(p[0]+Math.sin(i*7+j*2)*(26+34*u),p[1]+Math.cos(i*5+j*3)*(24+40*u)+4*Math.sin(t*4+i),6+u*7,`rgba(240,160,20,${.35+.6*u})`)}}
 [[0,0,58],[96,86,44],[70,-104,40]].forEach(([a,b,r],i)=>bug(tx+a,ty+b,r,t,{rot:i*.6-.3,lx:-1}));
 let nx,ny,sx=1,sy=1,m=.3;if(t<sq){nx=gx;ny=wy-105}else if(k<1){nx=gx;ny=mix(wy-105,860,k);const s=Math.sin(k*3.14);sx=1-.5*s;sy=1+.55*s;m=-.2}else if(t<ch+.6){nx=mix(gx,760,io((t-sq-3.4)/1));ny=860}else{const u=io((t-ch-.6)/(cur.b.b.d-1.4))*.93,p=TP(u);nx=p[0];ny=p[1];const w=Math.sin(t*6);sx=1+.06*w;sy=1-.06*w}
 neut(nx,ny,118,t,{sx,sy,mood:m,brow:t>ch?1:0,look:t>ch?[1,.4]:[0,1]});g.restore();
 tracker(t<ch-.1?2:3);
 if(t<ch-.1){pill('postcapillary venule',1330,250,56,C.cream,C.ink,(t-ve)/.4);pill('fluid leaks → swelling',1330,930,54,C.blue,'#fff',(t-lk)/.4)}
 else{[['bacterial products','bacterial products'],['IL-8','interleukin-8'],['C5a','C5a'],['LTB4','leukotriene B4']].forEach(([s,p],i)=>pill(s,[350,748,985,1232][i],960,52,C.yel,C.ink,(t-at('b',p))/.4))}};
function tissueBG(t){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,C.tis);G.addColorStop(1,C.tisD);g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=.45;for(let i=0;i<18;i++){g.strokeStyle='#e9b78f';g.lineWidth=8;g.beginPath();for(let x=-20;x<=W+80;x+=80)g.lineTo(x,40+i*62+18*Math.sin(x/170+i*1.9));g.stroke()}g.globalAlpha=1}
D.eat=t=>{tissueBG(t);const tg=at('a','IgG'),op=at('a','These tags'),sw=at('b'),ph=at('b','the phagosome'),ly=at('b','A lysosome'),fu=at('b','fuses'),nw=at('b','Now');tracker(4);
 const k=io((t-sw)/1.7),nx=700,ny=560,r=mix(270,350,k),bx=mix(1330,nx+145,k),by=mix(560,ny+165,k);
 neut(nx,ny,r,t,{mood:t>nw?1:.6,brow:t<sw?1:0,look:[1,.2],nonuc:1});g.save();g.translate(nx-r*.42,ny+r*.42);g.fillStyle=C.nuc;[[-40,-20,52],[25,30,50],[-70,-105,46]].forEach(([a,b,c])=>circ(a,b,c,C.nuc));g.restore();
 if(k>0&&k<1){g.save();g.strokeStyle='#c3b4ee';g.lineCap='round';g.lineWidth=70;for(const s of[-1,1]){g.beginPath();const reach=Math.sin(k*3.14);g.moveTo(nx+r*.8,ny+s*150);g.quadraticCurveTo(nx+r+180*reach,ny+s*210*reach,nx+r*.85+230*reach,ny+s*95*reach+20);g.stroke()}g.restore()}
 const f=io((t-fu)/1.1);if(k>.75){const q=(k-.75)*4;circ(bx,by,112*q+10*f,f>0?`rgb(${mix(255,255,f)},${mix(252,214,f)},${mix(255,226,f)})`:'#fffcff',f>.5?C.red:'#8d78cf',8)}
 const dead=t>nw+.6;bug(bx,by,mix(76,50,k),t,{rot:.25,dead,lx:-1});
 if(k<1){for(let i=0;i<10;i++){const a=i/10*T;(i%2?ab:knob)(bx+Math.cos(a)*mix(112,78,k),by+Math.sin(a)*mix(70,48,k),a+T/4,mix(1.15,.7,k),i%2?C.blue:C.teal,(t-tg-(i%2?0:.6)-i*.08)/.35)}}
 if(t>ly){[[250,-250],[330,-130],[215,-180]].forEach(([a,b],i)=>{const q=io((t-ly-.2)/1),m=io((t-fu-i*.15)/.9);if(m<1)circ(mix(nx+a*.62-60,bx,m),mix(ny+b*.75,by,m),mix(34,20,m)*q,'#e0558a','#a52b5d',5)});if(f>0)for(let i=0;i<14;i++){const a=i*2.4+t*.7;circ(bx+Math.cos(a)*(62+i%4*14),by+Math.sin(a)*(62+i%4*14),8,'#e0558a')}}
 if(t<sw){pill('IgG',1210,850,64,C.blue,'#fff',(t-tg)/.4);pill('C3b',1430,850,64,C.teal,'#fff',(t-tg-.6)/.4);pill('opsonins = "eat me" tags',1320,980,52,C.ink,C.cream,(t-op)/.4)}
 else{pill('phagosome',1440,400,58,C.nuc,'#fff',(t-ph)/.4);if(t>ly){txt('+',1440,496,60,C.ink,{a:cl((t-ly)*3)});pill('lysosome',1440,592,58,'#e0558a','#fff',(t-ly)/.4)}if(t>nw){txt('=',1440,690,60,C.ink,{a:cl((t-nw)*3)});pill('phagolysosome',1440,790,70,C.red,'#fff',(t-nw)/.4)}}};
D.chs=t=>{tissueBG(t);tracker(4);const nx=640,ny=580,g1=at('a','The granules'),cu=at('a','The clues');neut(nx,ny,330,t,{gran:0,nonuc:1,mood:-.9,look:[.6,.5]});circ(nx+140,ny+150,108,'#fffcff','#8d78cf',8);bug(nx+140,ny+150,48,t,{rot:.3});g.fillStyle=C.nuc;[[-190,60,50],[-150,150,52],[-235,-40,44]].forEach(([a,b,c])=>circ(nx+a,ny+b,c,C.nuc));
 const k=io((t-g1)/1.2),P=[[-45,262,.85],[248,-20,.95],[185,-190,.75],[-30,-255,.65],[-215,-150,.6]];P.forEach(([a,b,s],i)=>{for(let j=0;j<4;j++){const q=j*1.6+i;if(k<1)circ(nx+a+Math.cos(q)*44*(1-k),ny+b+Math.sin(q)*44*(1-k),17,'#a63a9f')}circ(nx+a,ny+b,62*s*k,'#8b2f8f','#64206a',6)});
 cross(nx+212,ny+52,38,(t-at('a','fusion fails'))/.4);txt('Chediak–Higashi',1400,250,84,C.ink,{a:cl((t-at('a','think Ched'))*2)});if(t>g1)pill('giant granules · LYST gene',1400,360,46,'#8b2f8f','#fff',(t-g1)/.4);
 [['infections','infections'],['pale skin and hair','pale skin'],['easy bleeding','easy bleeding'],['nerve damage','nerve damage']].forEach(([s,p],i)=>pill(s,1400,500+i*118,58,C.cream,C.ink,(t-at('a',p))/.4))};
// ---- bleach pathway (shared by burst, cgd, mpo)
const MOL=[['O₂','oxygen','#8ec5f0',C.ink],['O₂•⁻','superoxide','#ffcf3f',C.ink],['H₂O₂','hydrogen peroxide','#ff9a4d',C.ink],['HOCl','bleach','#ffffff',C.red]],ENZ=[['NADPH oxidase'],['SOD'],['MPO + chloride']];
function mol(s,x,y,r,c,f,k){if(k<=0)return;g.save();g.translate(x,y);const p=pop(k);g.scale(p,p);circ(0,0,r,c);circ(-r*.32,-r*.36,r*.2,'rgba(255,255,255,.45)');chem(s,r*.6,f);g.restore()}
function chem(s,sz,f){const P=[...s].map(c=>({'₂':['2',.58,.26],'⁻':['–',.62,-.3],'•':['•',.7,-.02]}[c]||[c,1,0]));const w=P.map(([c,z])=>{g.font=`800 ${sz*z}px B`;return g.measureText(c).width});let x=-w.reduce((a,b)=>a+b,0)/2;P.forEach(([c,z,dy],i)=>{txt(c,x,4+sz*dy,sz*z,f,{al:'left'});x+=w[i]})}
function chain(t,y,K,E,o={}){const X=[270,730,1190,1650],r=o.r||112;for(let i=0;i<3;i++){const k=cl(E[i]),br=o.brk===i,dim=o.brk!=null&&i>o.brk;g.save();if(dim)g.globalAlpha=.22;arrow(X[i]+r+22,y,X[i+1]-r-22,y,'#ffd9dd',14,k);if(k>0){pill(ENZ[i][0],(X[i]+X[i+1])/2,y-(r>95?r+44:88),o.es||42,i===0?C.red:i===1?C.teal:C.nuc,'#fff',E[i]*1.4)}g.restore()}
 MOL.forEach((m,i)=>{const dim=o.brk!=null&&i>o.brk;g.save();if(dim)g.globalAlpha=mix(1,.2,cl(o.bk));mol(m[0],X[i],y+6*Math.sin(t*2+i),r,m[2],m[3],K[i]);if(K[i]>0)txt(m[1],X[i],y+r+52,o.ls||44,C.cream,{a:cl(K[i]),w:700,f:'F'});g.restore()});
 if(o.brk!=null)cross((X[o.brk]+X[o.brk+1])/2,y,46,o.bk)}
function chamber(t){const G=g.createRadialGradient(W/2,H/2,100,W/2,H/2,1150);G.addColorStop(0,'#8e2340');G.addColorStop(1,'#35091d');g.fillStyle=G;g.fillRect(0,0,W,H);const a=R(90,991);for(let i=0;i<30;i++){circ((a[i]*W+t*14*(i%3-1)+W)%W,(a[i+30]*H+t*-12+H*9)%H,5+a[i+60]*14,'rgba(255,170,190,.13)')}}
D.burst=t=>{chamber(t);tracker(4);head('The neutrophil makes its own bleach',(t-.2)/.5,C.cream,190,76);const A=at('a','NADPH'),O=at('a','oxygen into'),S=at('a','superoxide.'),B=at('a','This is'),sd=at('b'),hp=at('b','hydrogen peroxide'),mp=at('b','Then myelo'),hc=at('b','hypochlorous');
 if(t>hc){const q=t-hc;for(let i=0;i<18;i++){const a=i/18*T+.1,l=130+cl(q/.5)*90;line(1650+Math.cos(a)*(l-40),540+Math.sin(a)*(l-40),1650+Math.cos(a)*l,540+Math.sin(a)*l,`rgba(255,255,255,${cl(1.2-q)*.9})`,9)}}
 chain(t,540,[(t-.4)/.4,(t-S)/.4,(t-hp)/.4,(t-hc)/.4],[(t-A)/.5,(t-sd)/.5,(t-mp)/.5]);
 if(t>B&&t<sd+.2)pill('oxidative burst',500,850,74,C.yel,C.ink,(t-B)/.4);
 if(t>hc){const q=t-hc;bug(1250,860,mix(74,60,cl(q)),t,{dead:q>.9,rot:.2});arrow(1600,730,1370,840,'#fff',13,cl((q-.2)/.5));pill('hypochlorous acid',760,860,64,'#fff',C.red,q/.4)}};
D.cgd=t=>{chamber(t);tracker(4);const br=at('a')+.7,nm=at('a','chronic'),b=at('b'),bo=at('b','and the neutrophil can'),ct=at('b','But catalase'),rm=at('b','So remember'),c=at('c'),nb=at('c','The classic'),nr=at('c','Normal'),tz=at('c','These cells');
 const up=io((t-b+.2)/.7),y=mix(520,262,up);chain(t,y,[9,9,9,9],[9,9,9],{brk:0,bk:(t-br)/.4,r:mix(112,72,up),es:mix(42,34,up),ls:mix(44,34,up)});
 if(t<b){pill('chronic granulomatous disease (CGD)',W/2,850,66,C.red,'#fff',(t-nm)/.4)}
 else if(t<c){if(t<rm){const ca=t>ct;bug(500,680,86,t,{lx:1});const q=cl((t-bo)/1.6);if(!ca){for(let i=0;i<5;i++){const u=((t-b)*.42+i/5)%1;mol('H₂O₂',mix(620,1240,u),680+40*Math.sin(u*6+i),40,'#ff9a4d',C.ink,1)}neut(1420,680,150,t,{mood:1,look:[-1,0]});pill('borrowed peroxide',W/2,900,58,'#ff9a4d',C.ink,(t-bo)/.4)}
    else{const w=t-ct;for(let i=0;i<4;i++){const u=(w*.5+i/4)%1;mol('H₂O₂',mix(600,820,u),680+30*Math.sin(u*6+i),40*(1-u),'#ff9a4d',C.ink,1)}rr(836,560,26,240,13,C.teal);neut(1420,680,150,t,{mood:-1,look:[-1,0]});pill('catalase destroys it: nothing to borrow',W/2,900,58,C.teal,'#fff',w/.4)}}
   else [['Staph aureus','Staph'],['Burkholderia','Burkholderia'],['Serratia','Serratia'],['Nocardia','Nocardia'],['Aspergillus','Aspergillus']].forEach(([s,p],i)=>{const k=(t-at('b',p))/.4,x=[420,960,1500,690,1230][i],yy=i<3?620:830;if(k>0){pill(s,x,yy,62,C.cream,C.ink,k)}});
   if(t>rm)pill('catalase-positive',W/2,990,44,C.teal,'#fff',(t-rm)/.4)}
 else{pill('DHR flow cytometry: preferred test',W/2,520,56,C.yel,C.ink,(t-c)/.4);
  [[640,nr,'normal: blue',C.blue],[1280,tz,'CGD: no color','#e9e3f2']].forEach(([x,q,s,col],i)=>{const k=(t-nb-i*.15)/.45;if(k<=0)return;g.save();g.translate(x,780);const p=pop(k);g.scale(p,p);rr(-190,-120,380,220,36,'#fff8ef');for(let j=0;j<3;j++){const f=i===0?io((t-nr-j*.15)/.6):0;const xx=-110+j*110;circ(xx,-10,46,'#e6defb','#8d78cf',5);if(f>0){g.globalAlpha=f;circ(xx,-10,43,C.blue);g.globalAlpha=1}}g.restore();if(t>q)txt(s,x,950,54,i?C.cream:'#9cc0ff',{a:cl((t-q)*3)})});if(t>nb)txt('NBT',960,770,64,C.cream,{a:cl((t-nb)*2)})}};
D.mpo=t=>{chamber(t);tracker(4);chain(t,440,[9,9,9,9],[9,9,9],{brk:2,bk:(t-.7)/.4});pill('MPO deficiency',W/2,740,68,C.nuc,'#fff',(t-at('a','myeloperoxidase'))/.4);[['burst works: NBT is normal','so the blue',470],['usually silent','Most people',1070],['some Candida','A few',1530]].forEach(([s,p,x])=>pill(s,x,910,52,C.cream,C.ink,(t-at('a',p))/.4))};
D.quiz=t=>{const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,'#2b1650');G.addColorStop(1,'#4d2a86');g.fillStyle=G;g.fillRect(0,0,W,H);const an=at('b'),qe=cur.b.a.s+cur.b.a.d;head('Case 1: which step is broken?',(t+.1)/.4,C.yel,130,84);
 // baby
 g.save();g.translate(480,610);circ(0,40,250,'#6a45a8');g.beginPath();g.ellipse(0,150,150,128,0,0,T);g.fillStyle='#f5c6a0';g.fill();rr(-120,190,240,90,45,'#fff');circ(0,-50,122,'#f8d0ae');g.strokeStyle='#8a5a30';g.lineWidth=9;g.lineCap='round';g.beginPath();g.arc(0,-172,24,.5,4.6);g.stroke();const bl=t%3.4<.13;for(const s of[-1,1]){bl?line(s*46-14,-50,s*46+14,-50,C.ink,7):circ(s*46,-50,13,C.ink);circ(s*78,-14,20,'#f3a28c')}g.beginPath();g.arc(0,-14,18,.3,2.84);g.strokeStyle=C.ink;g.lineWidth=7;g.stroke();g.strokeStyle='#e7d9b0';g.lineWidth=24;g.beginPath();g.moveTo(0,140);g.bezierCurveTo(60,60,110,170,170,96);g.stroke();g.strokeStyle='#c65b6a';g.lineWidth=6;g.stroke();g.restore();
 const L=[['Cord still attached at 5 weeks','still has'],['Skin infection, no pus','His skin'],['White cell count very high','and his white']];L.forEach(([s,p],i)=>{const k=(t-at('a',p))/.4;if(k>0){rr(860,240+i*126,920,102,28,'#fff8ef');txt(s,900,293+i*126,52,C.ink,{al:'left',a:cl(k),w:700})}});
 if(t>at('a','Which step')&&t<an)txt('Which step is broken?',1320,690,68,C.yel,{a:cl((t-at('a','Which step'))*3)});
 const w=t<an;ST.forEach((s,i)=>{const k=(t-at('a','Which step')-.2-i*.08)/.35;if(k<=0)return;const hit=!w&&i===1,x=[890,1080,1287,1500,1692][i];g.save();if(!w&&!hit)g.globalAlpha=.35;pill(s[0].toUpperCase()+s.slice(1),x,810,hit?58:48,hit?C.yel:'#8a68c8',hit?C.ink:'#fff',k);g.restore()});
 if(t>qe&&w){const p=(t-qe)/(an-qe),n=Math.ceil((an-qe)*(1-p));g.beginPath();g.arc(1320,955,62,-T/4,-T/4+T*(1-p));g.strokeStyle=C.yel;g.lineWidth=14;g.stroke();txt(String(Math.max(1,n)),1320,958,64,C.cream)}
 if(!w)pill('LAD: they roll but can\'t stop',1320,960,60,C.red,'#fff',(t-at('b','He has'))/.4)};
D.end=t=>{lumen(t,1300,t*140,{n:22,clear:0});g.fillStyle='rgba(50,10,24,.62)';g.fillRect(0,0,W,H);const e=at('b'),q=io((t-e+.1)/.5);g.save();g.globalAlpha=1-q;const ph=['Roll','stick','cross','chase','kill'],nd=['selectins','integrins','venule wall','chemical trail','bleach'],fl=['','LAD','','','CGD'],F=at('a','when it fails');txt('what each step needs',W/2,300,60,C.cream,{w:700,a:cl((t-at('a','If you know'))*2)});
 ph.forEach((p,i)=>{const k=(t-at('a',p))/.35,x=250+i*355;if(k<=0)return;pill(p[0].toUpperCase()+p.slice(1),x,480,74,C.yel,C.ink,k);txt(nd[i],x,615,48,C.cream,{w:700,f:'F',a:cl((t-at('a','If you know')-i*.12)*2)});if(fl[i])pill(fl[i],x,750,52,C.red,'#fff',(t-F+.3)/.4);if(i===4)pill('Chediak–Higashi',x,850,38,C.red,'#fff',(t-F+.1)/.4)});g.restore();
 if(q>0){g.save();g.globalAlpha=q;neut(W/2,390,170,t,{mood:1,rot:.04*Math.sin(t*3)});txt('MedPath Academy',W/2,690,136,C.cream);txt('Next: the macrophages arrive',W/2,830,62,C.yel,{w:700,a:cl((t-at('b','Next'))*2)});txt('For exam preparation. Not medical advice.',W/2,1010,34,'#e8c5cb',{w:600,f:'F'});g.restore()}};
// ---- load + draw(global time)
async function init(){await Promise.all(['800 40px B','700 40px B','700 40px F','600 40px F'].map(f=>document.fonts.load(f)));SC=await(await fetch('timeline.json')).json();return SC[SC.length-1].end}
const XF=.35;const tmp=document.createElement('canvas');tmp.width=cv.width;tmp.height=cv.height;const tg=tmp.getContext('2d',{alpha:false});
function one(s,T0){cur=s;g.save();D[s.id](T0-s.start);g.restore()}
const KS=cv.width/W;function draw(T0){tg.setTransform(KS,0,0,KS,0,0);g.setTransform(KS,0,0,KS,0,0);let i=SC.findIndex(s=>T0<s.end);if(i<0)i=SC.length-1;const s=SC[i],q=(T0-s.start)/XF;one(s,T0);if(i>0&&q<1){const m=g;g=tg;one(SC[i-1],T0);g=m;g.globalAlpha=1-io(q);g.drawImage(tmp,0,0,W,H);g.globalAlpha=1}if(T0>SC[SC.length-1].end-.6){g.fillStyle=`rgba(0,0,0,${cl((T0-SC[SC.length-1].end+.6)/.55)})`;g.fillRect(0,0,W,H)}}
