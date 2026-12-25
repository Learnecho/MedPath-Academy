// MedPath anime film kit: shared helpers, characters, quiz and case screens. Episodes add D.<scene>=t=>{...} and ASK rows.
const cv=document.getElementById('c'),W=1920,H=1080;let g=cv.getContext('2d',{alpha:false});
const C={deep:'#4a0f1d',wine:'#6d1a2b',rbc:'#c9343f',rbcD:'#8f1d2b',wall:'#ef9fa0',wallD:'#d4747b',tis:'#fbe3cd',tisD:'#f1cba9',ink:'#2a1430',cream:'#fff4e6',yel:'#ffcf3f',teal:'#12a594',lil:'#e6defb',nuc:'#5b3fa3',grn:'#6fae3d',grnD:'#3f7a22',red:'#e5383b',blue:'#2f66d0',mut:'#7a5560'};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,k)=>a+(b-a)*k,io=x=>{x=cl(x);return x*x*(3-2*x)},out=x=>1-Math.pow(1-cl(x),3);
const pop=x=>{x=cl(x);if(x<=0)return 0;const c=1.6;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const R=(n,s)=>{let r=s;return Array.from({length:n},()=>{r=(r*16807)%2147483647;return r/2147483647})};
const T=6.28318;
function txt(s,x,y,sz,col,o={}){if(window.LINT&&g.globalAlpha*(o.a??1)>.5&&(o.sc??1)>.9){g.save();g.font=`${o.w||800} ${sz}px ${o.f||'B'}`;const w=g.measureText(s).width,m=g.getTransform(),l=o.al==='left'?0:-w/2,sx=m.a/KS;if(sx>.9)LINT.push([s,m.e/KS+(x+l)*sx,m.f/KS+(y-sz*.42)*sx,m.e/KS+(x+l+w)*sx,m.f/KS+(y+sz*.42)*sx]);g.restore()}g.save();g.globalAlpha*=o.a??1;g.font=`${o.w||800} ${sz}px ${o.f||'B'}`;g.textAlign=o.al||'center';g.textBaseline='middle';if(o.sc!=null){g.translate(x,y);g.scale(o.sc,o.sc);x=y=0}if(o.st){g.lineJoin='round';g.strokeStyle=o.st;g.lineWidth=o.sw||12;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y);g.restore()}
function rr(x,y,w,h,r,f,s,lw){g.beginPath();g.roundRect(x,y,w,h,r);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.stroke()}}
function circ(x,y,r,f,s,lw){g.beginPath();g.arc(x,y,Math.max(0,r),0,T);if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=lw||4;g.stroke()}}
// pill label that pops in; k=progress 0..1
function pill(s,x,y,sz,bg,fg,k){if(k<=0)return;g.save();g.translate(x,y);const p=pop(k);g.scale(p,p);g.font=`700 ${sz}px F`;const w=g.measureText(s).width+sz*1.3;if(window.LINT&&k>=1&&g.globalAlpha>.5)LINT.push([s+' ',x-w/2+6,y-sz*.8,x+w/2-6,y+sz*.8]);rr(-w/2,-sz*.85,w,sz*1.7,sz*.85,bg);txt(s,0,sz*.04,sz,fg,{w:700,f:'F'});g.restore()}
function line(x1,y1,x2,y2,col,lw,dash){g.save();g.strokeStyle=col;g.lineWidth=lw;g.lineCap='round';if(dash)g.setLineDash(dash);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.restore()}
function arrow(x1,y1,x2,y2,col,lw,k=1){if(k<=0)return;k=cl(k);const x=mix(x1,x2,k),y=mix(y1,y2,k),a=Math.atan2(y2-y1,x2-x1);line(x1,y1,x-Math.cos(a)*lw*2,y-Math.sin(a)*lw*2,col,lw);g.save();g.translate(x,y);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(0,0);g.lineTo(-lw*3.2,-lw*2);g.lineTo(-lw*3.2,lw*2);g.fill();g.restore()}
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
const D={};let TT=0;
function speed(t,cx,cy,r0,k,col='#fff'){if(k<=0)return;const a=R(150,(Math.floor(t*12)*97+11)%2147483646);g.save();g.globalAlpha*=k;g.fillStyle=col;for(let i=0;i<70;i++){const q=a[i]*T,w=.004+.012*a[i+70],r=r0+160*a[(i*3)%140];g.beginPath();g.moveTo(cx+r*1.35*Math.cos(q),cy+r*Math.sin(q));g.lineTo(cx+2400*Math.cos(q-w),cy+2400*Math.sin(q-w));g.lineTo(cx+2400*Math.cos(q+w),cy+2400*Math.sin(q+w));g.fill()}g.restore()}
function shout(s,x,y,sz,t0,t,dur=1.3){const q=t-t0;if(q<0||q>dur)return;const p=pop(q/.22),a=cl((dur-q)/.25);g.save();g.globalAlpha*=a;g.translate(x+(q<.35?Math.sin(q*90)*6:0),y);g.rotate(-.08);g.scale(p,p);g.font=`800 ${sz}px B`;const w=g.measureText(s).width/2+sz*.7,h=sz*1.05;g.beginPath();for(let i=0;i<28;i++){const an=i/28*T,k=i%2?1:1.28;const px=Math.cos(an)*w*k,py=Math.sin(an)*h*k;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fillStyle='#fff';g.fill();g.strokeStyle=C.ink;g.lineWidth=9;g.lineJoin='round';g.stroke();txt(s,0,4,sz,C.red);g.restore()};
function dusk(t,a='#24104d',b='#0c5872'){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,a);G.addColorStop(1,b);g.fillStyle=G;g.fillRect(0,0,W,H);for(let i=0;i<14;i++){const q=i/14*T+t*.08;g.beginPath();g.moveTo(430,640);g.lineTo(430+2600*Math.cos(q),640+2600*Math.sin(q));g.lineTo(430+2600*Math.cos(q+.22),640+2600*Math.sin(q+.22));g.fillStyle='rgba(255,255,255,.04)';g.fill()}const s=R(120,31);for(let i=0;i<40;i++)circ(s[i]*W,s[i+40]*H,2+3*s[i+80]*(.6+.4*Math.sin(t*3+i)),'rgba(255,255,255,.4)')}
const wlines=(s,sz,mw)=>{g.font=`800 ${sz}px B`;const o=[];let c='';for(const w of s.split(' ')){if(c&&g.measureText(c+' '+w).width>mw){o.push(c);c=w}else c=c?c+' '+w:w}o.push(c);return o};
function tissueBG(t){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,C.tis);G.addColorStop(1,C.tisD);g.fillStyle=G;g.fillRect(0,0,W,H);g.globalAlpha=.45;for(let i=0;i<18;i++){g.strokeStyle='#e9b78f';g.lineWidth=8;g.beginPath();for(let x=-20;x<=W+80;x+=80)g.lineTo(x,40+i*62+18*Math.sin(x/170+i*1.9));g.stroke()}g.globalAlpha=1}

// Neo the neutrophil and germs with anime faces
const neut0=neut,bug0=bug;
neut=function(x,y,r,t,o={}){neut0(x,y,r,t,{...o,face:0,nonuc:1});if(!o.nonuc){g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.scale(o.sx||1,o.sy||1);if(!o.upright)g.rotate(o.rot||0);line(-r*.36,r*.6,r*.36,r*.6,C.nuc,r*.12);circ(-r*.4,r*.58,r*.17,C.nuc);circ(0,r*.68,r*.18,C.nuc);circ(r*.4,r*.58,r*.17,C.nuc);g.restore()}if(o.face===0)return;const m=o.mood??.4,L=o.look||[0,0],sd=o.sd||0,bl=((t+sd)%3.3)<.12,happy=m>=.9&&!o.brow,hero=r>=110;
 g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.scale(o.sx||1,o.sy||1);g.rotate((o.rot||0)*(o.upright?0:1));
 if(hero){for(const k of[0,1]){g.strokeStyle=k?'#ff5a4d':C.ink;g.lineCap='round';for(const j of[0,1]){g.lineWidth=r*(k?.1:.15);g.beginPath();g.moveTo(r*.82,-r*.5);g.quadraticCurveTo(r*1.15,-r*(.62-.1*Math.sin(t*6+j)),r*(1.42-.12*j),-r*(.5-.28*j+.1*Math.sin(t*7+j*2)));g.stroke()}}
  g.save();g.beginPath();g.arc(0,0,r*1.01,0,T);g.clip();g.fillStyle='#ff5a4d';g.fillRect(-r*1.1,-r*.64,r*2.2,r*.2);g.fillStyle=C.ink;g.fillRect(-r*1.1,-r*.67,r*2.2,r*.035);g.fillRect(-r*1.1,-r*.45,r*2.2,r*.035);g.restore();circ(0,-r*.54,r*.1,C.yel,C.ink,r*.03)}
 const ey=-r*.13,dx=r*.31,er=r*.23;for(const s of[-1,1]){g.save();g.translate(s*dx,ey);g.lineCap='round';
  if(bl||happy){g.strokeStyle=C.ink;g.lineWidth=r*.06;g.beginPath();g.arc(0,er*.5,er*.85,Math.PI*1.15,Math.PI*1.85);g.stroke()}
  else{g.beginPath();g.ellipse(0,0,er*.86,er*1.15,0,0,T);g.fillStyle='#fff';g.fill();g.strokeStyle=C.ink;g.lineWidth=r*.035;g.stroke();const px=L[0]*er*.2,py=L[1]*er*.2,ir=er*(m<-.4?.45:.72),G=g.createLinearGradient(0,-er,0,er);G.addColorStop(0,'#1d2f86');G.addColorStop(1,'#46b7ff');circ(px,py,ir,G);circ(px,py,ir*.45,C.ink);circ(px-ir*.32,py-ir*.4,ir*.32,'#fff');circ(px+ir*.36,py+ir*.42,ir*.14,'#fff')}
  g.strokeStyle=C.ink;g.lineWidth=r*.055;g.beginPath();if(o.brow){g.moveTo(-s*-er*.9,-er*1.55);g.lineTo(-s*er*.8,-er*1.1)}else if(m<-.4){g.moveTo(s*er*.8,-er*1.15);g.lineTo(-s*er*.7,-er*1.55)}g.stroke();
  g.globalAlpha*=.55;g.beginPath();g.ellipse(s*er*.6,er*1.35,er*.42,er*.2,0,0,T);g.fillStyle='#ff7fa3';g.fill();g.restore()}
 const talk=o.talk?Math.abs(Math.sin(t*11)):0,my=r*.17;g.strokeStyle=C.ink;g.lineWidth=r*.045;g.lineCap='round';g.beginPath();if(talk>.25||m>=.9){g.moveTo(-r*.13,my);g.quadraticCurveTo(0,my+r*(.14+.16*Math.max(talk,.5)),r*.13,my);g.closePath();g.fillStyle='#d23b5c';g.fill();g.stroke()}else{g.moveTo(-r*.1,my+(m<0?r*.05:0));g.quadraticCurveTo(0,my+(m<0?-r*.03:r*.1),r*.1,my+(m<0?r*.05:0));g.stroke()}
 if(m<-.4){g.beginPath();g.moveTo(r*.72,-r*.4);g.quadraticCurveTo(r*.88,-r*.16,r*.72,-r*.12);g.quadraticCurveTo(r*.56,-r*.16,r*.72,-r*.4);g.fillStyle='#8fd8ff';g.fill();g.strokeStyle=C.ink;g.lineWidth=r*.025;g.stroke()}
 g.restore()};
bug=function(x,y,r,t,o={}){bug0(x,y,r,t,o);if(o.dead||o.face===0)return;g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.rotate((o.rot||0)+.06*Math.sin(t*2+x));g.scale(o.s||1,o.s||1);for(const s of[-1,1])line(s*r*.6,-r*.34,s*r*.18,-r*.14,C.ink,r*.1);g.beginPath();g.moveTo(-r*.2,r*.3);g.lineTo(-r*.07,r*.42);g.lineTo(r*.06,r*.3);g.lineTo(r*.2,r*.42);g.strokeStyle=C.ink;g.lineWidth=r*.07;g.lineJoin='round';g.stroke();g.restore()};

// K(beat, phrase, dur) = progress since a phrase is spoken (use for pop-ins)
const K=(b,ph,d=.4)=>(TT-at(b,ph))/d;
// anime face centred on 0,0. mood -1 scared .. 1 happy; brow 1 = determined; look [x,y]; talk 1 = speaking
function face(r,t,o={}){const m=o.mood??.4,L=o.look||[0,0],sd=o.sd||0,bl=((t+sd)%3.3)<.12,happy=m>=.9&&!o.brow,er=r*.36,dx=r*.46;
 for(const s of[-1,1]){g.save();g.translate(s*dx,0);g.lineCap='round';
  if(o.ko){line(-er*.6,-er*.6,er*.6,er*.6,C.ink,r*.1);line(er*.6,-er*.6,-er*.6,er*.6,C.ink,r*.1);g.restore();continue}
  if(bl||happy){g.strokeStyle=C.ink;g.lineWidth=r*.1;g.beginPath();g.arc(0,er*.5,er*.85,Math.PI*1.15,Math.PI*1.85);g.stroke()}
  else{g.beginPath();g.ellipse(0,0,er*.86,er*1.15,0,0,T);g.fillStyle='#fff';g.fill();g.strokeStyle=C.ink;g.lineWidth=r*.055;g.stroke();const px=L[0]*er*.2,py=L[1]*er*.2,ir=er*(m<-.4?.45:.72),G=g.createLinearGradient(0,-er,0,er);G.addColorStop(0,o.eye?o.eye[0]:'#1d2f86');G.addColorStop(1,o.eye?o.eye[1]:'#46b7ff');circ(px,py,ir,G);circ(px,py,ir*.45,C.ink);circ(px-ir*.32,py-ir*.4,ir*.32,'#fff');circ(px+ir*.36,py+ir*.42,ir*.14,'#fff')}
  g.strokeStyle=C.ink;g.lineWidth=r*.09;g.beginPath();if(o.brow){g.moveTo(s*er*.9,-er*1.6);g.lineTo(-s*er*.8,-er*1.15)}else if(m<-.4){g.moveTo(s*er*.8,-er*1.2);g.lineTo(-s*er*.7,-er*1.6)}g.stroke();
  g.globalAlpha*=.5;g.beginPath();g.ellipse(s*er*.7,er*1.4,er*.42,er*.2,0,0,T);g.fillStyle='#ff5f8f';g.fill();g.restore()}
 const talk=o.talk?Math.abs(Math.sin(t*11)):0,my=r*.42;g.strokeStyle=C.ink;g.lineWidth=r*.075;g.lineCap='round';g.beginPath();if(talk>.25||m>=.9){g.moveTo(-r*.2,my);g.quadraticCurveTo(0,my+r*(.2+.22*Math.max(talk,.5)),r*.2,my);g.closePath();g.fillStyle='#d23b5c';g.fill();g.stroke()}else{g.moveTo(-r*.15,my+(m<0?r*.08:0));g.quadraticCurveTo(0,my+(m<0?-r*.05:r*.14),r*.15,my+(m<0?r*.08:0));g.stroke()}
 if(m<-.4){g.beginPath();g.moveTo(r*1.02,-r*.6);g.quadraticCurveTo(r*1.24,-r*.26,r*1.02,-r*.2);g.quadraticCurveTo(r*.8,-r*.26,r*1.02,-r*.6);g.fillStyle='#8fd8ff';g.fill();g.strokeStyle=C.ink;g.lineWidth=r*.04;g.stroke()}}
// block-shaped cell character. st: key of LOOK. o: mood,look,brow,talk,arms('flex'|'up'|'down'),band,sd,al,rot,nof(no face),nucR
const LOOK={muscle:['#f0757c','#9c2a3a','#7a1f4a'],liver:['#d99a63','#7d4a24','#6b2f52'],airway:['#9fdcf5','#2f7fa8','#23507e'],squam:['#f7bd9a','#b0603a','#7a3b4e'],goblet:['#bfe6b0','#4d8f45','#2f6b3a'],uterus:['#f59ab2','#a8456a','#7a2350'],dys:['#c79be0','#5b2a7a','#2d0f45'],stem:['#ffe39a','#c08a12','#8a5a00'],plain:['#e6defb','#8d78cf','#5b3fa3']};
function cell(st,x,y,w,h,t,o={}){const[f,s,n]=LOOK[st],q=Math.min(w,h),sd=o.sd||0,br=1+.012*Math.sin(t*2.4+sd);g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.rotate(o.rot||0);g.scale(br,2-br);
 if(o.arms){const up=o.arms==='up',fl=o.arms==='flex',ax=w/2,ay=up?-h*.1:h*.06,aw=q*.13;for(const z of[-1,1]){const e=[z*(ax+q*.3),up?-h*.32:fl?h*.06:h*.26],hd=up?[z*(ax*.86+q*.1),-h*.5-q*.32]:fl?[z*(ax+q*.24),-h*.3]:[z*(ax+q*.2),h*.42];for(const[c,l]of[[s,aw+q*.05],[f,aw]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.beginPath();g.moveTo(z*(ax-q*.05),ay);g.lineTo(...e);g.lineTo(...hd);g.stroke()}circ(...hd,aw*.8,f,s,q*.025)}}
 if(st==='airway')for(let i=0;i<9;i++){const cx=-w*.4+i*w*.1,b=q*.09*Math.sin(t*5+i*.6+sd)*(o.limp?0:1);g.strokeStyle=s;g.lineWidth=q*.035;g.lineCap='round';g.beginPath();g.moveTo(cx,-h/2);g.quadraticCurveTo(cx,-h/2-q*.12,cx+b+(o.limp?q*.12:0),-h/2-q*(o.limp?.08:.22));g.stroke()}
 const G=g.createLinearGradient(0,-h/2,0,h/2);G.addColorStop(0,'#fff');G.addColorStop(.28,f);G.addColorStop(1,f);
 if(st==='dys'){g.beginPath();for(let i=0;i<=90;i++){const a=i/90*T,k=1+.08*Math.sin(a*3+sd)+.06*Math.sin(a*5+sd*2+t),px=Math.cos(a)*w/2*k,py=Math.sin(a)*h/2*k;i?g.lineTo(px,py):g.moveTo(px,py)}g.closePath();g.fillStyle=f;g.fill();g.strokeStyle=s;g.lineWidth=q*.045;g.stroke()}
 else rr(-w/2,-h/2,w,h,q*.24,G,s,Math.max(3,q*.04));
 if(st==='muscle'){g.save();g.beginPath();g.roundRect(-w/2,-h/2,w,h,q*.24);g.clip();const N=Math.round(w/(q*.16));for(let i=1;i<N;i++){const X=-w/2+i*w/N;line(X,-h/2,X,h/2,'rgba(140,25,50,.2)',q*.035)}g.restore()}
 if(st==='goblet'&&!o.nog){g.beginPath();g.ellipse(0,-h*.24,w*.34,h*.17,0,0,T);g.fillStyle='#fff';g.fill();g.strokeStyle=s;g.lineWidth=q*.04;g.stroke()}
 if(o.band&&!o.nof){const by=-h*.36;rr(-w/2-q*.02,by,w+q*.04,q*.13,q*.04,o.band,C.ink,q*.025)}
 const nr=(o.nucR||.1)*q,big=o.nucR>.15,nx=o.nof||big?0:-w*.29,ny=o.nof?(o.ny??0)*h:big?h*.04:h*.3;const ga=g.globalAlpha;g.beginPath();g.ellipse(nx,ny,nr*(big?1.5:1.25),nr*(big?1.25:1),.2,0,T);g.fillStyle=o.nof||!big?n:'#7a45a8';g.globalAlpha*=o.nof||big?1:.75;g.fill();g.globalAlpha=ga;circ(nx+nr*.35,ny-nr*.2,nr*.28,'rgba(255,255,255,.45)');
 if(o.mito)for(let i=0;i<Math.round(o.mito);i++){const a=i*2.4+1,px=Math.cos(a)*w*.38,py=h*.12+Math.abs(Math.sin(a))*h*.26;g.beginPath();g.ellipse(px,py,q*.06,q*.034,a,0,T);g.fillStyle='#ffb347';g.fill();g.strokeStyle='#a65a00';g.lineWidth=q*.012;g.stroke()}
 if(!o.nof){g.save();g.translate(0,-h*.06);face(q*(o.fs||.34),t,o);g.restore()}
 g.restore()}
// plain card with a title
function card(x,y,w,h,k,ttl,col=C.ink){if(k<=0)return false;g.save();g.translate(x+w/2,y+h/2);const p=pop(k);g.scale(p,p);rr(-w/2,-h/2,w,h,38,'#fff8ef','#e3b98f',6);if(ttl)txt(ttl,0,-h/2+58,56,col);g.restore();return k>=1}
// P = pill timed to a phrase, text colour chosen by itself, kept inside the frame. sky = plain gradient background. ball = labelled particle
const lum=c=>{const n=parseInt(c.slice(1),16);return((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11)};
function P(s,x,y,sz,bg,b,ph,o={}){const k=typeof b==='number'?b:K(b,ph);if(k<=0)return;g.save();for(;;){g.font=`700 ${sz}px F`;if(g.measureText(s).width+sz*1.3<(o.mw||1860)||sz<24)break;sz--}const w=g.measureText(s).width+sz*1.3;g.restore();x=cl(x,w/2+24,W-w/2-24);pill(s,x,y,sz,bg,o.fg||(lum(bg)>150?C.ink:'#fff'),k)}
function sky(a,b){const G=g.createLinearGradient(0,0,0,H);G.addColorStop(0,a);G.addColorStop(1,b);g.fillStyle=G;g.fillRect(0,0,W,H)}
function ball(s,x,y,r,col,o={}){if(r<=0)return;g.save();g.globalAlpha*=o.al??1;circ(x,y,r,col,o.st||C.ink,Math.max(2,r*.09));circ(x-r*.42,y-r*.62,r*.13,'rgba(255,255,255,.6)');if(s){let z=r*(s.length>3?.62:s.length>2?.75:.95);g.font=`800 ${z}px B`;g.fillStyle=o.fg||(lum(col)>150?C.ink:'#fff');g.textAlign='center';g.textBaseline='middle';g.fillText(s,x,y+r*.06)}g.restore()}
// mitochondrion; o.dead grey, o.burst 0..1 breaks the outer line
function mito(x,y,s,t,o={}){g.save();g.globalAlpha*=o.al??1;g.translate(x,y);g.rotate((o.rot||0)+.04*Math.sin(t*2+x));g.scale(s,s);g.beginPath();g.ellipse(0,0,100,58,0,0,T);g.fillStyle=o.dead?'#b9b0a6':'#ffb347';g.fill();g.save();g.setLineDash(o.burst?[40-22*o.burst,22*o.burst+.1]:[]);g.strokeStyle=o.dead?'#6d645b':'#a65a00';g.lineWidth=9;g.stroke();g.restore();g.beginPath();for(let i=0;i<=60;i++){const u=i/60,X=-76+152*u,Y=30*Math.sin(u*T*3.5)*Math.sin(u*3.14);i?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=o.dead?'#857b70':'#d9782a';g.lineWidth=9;g.lineJoin='round';g.stroke();g.restore()}
// quick checks and cases. ASK[id]={h,q,qp:phrase where the question starts,c?:[[chip,phrase]],o:[..],a:index,r:recap}
const ASK={};let HERO=(x,y,r,t,o)=>neut(x,y,r,t,o);
function askAll(){for(const id in ASK)D[id]=t=>{const Z=ASK[id],b=at('b'),qe=cur.b.a.s+cur.b.a.d,w=t<b,cs=!!Z.c,qa=at('a',Z.qp);dusk(t,cs?'#2b1650':'#24104d',cs?'#7a2c6b':'#0c5872');if(!w)speed(t,430,640,360,.35*cl(1.2-(t-b)));
 HERO(400,650,235,t,{mood:w?.3:1,brow:w&&t>qe?1:0,look:w?[.7,-.3]:[0,0]});txt(Z.h,cs?400:430,190,cs?110:84,C.yel,{st:C.ink,lw:20});
 if(cs)Z.c.forEach(([s,p],i)=>{const k=cl((t-at('a',p))/.3);if(k<=0)return;g.save();g.globalAlpha*=k;const X=i%2,Y=i>>1,one=Z.c.length%2&&i===Z.c.length-1,cw=one?1050:515;rr(790+X*535,64+Y*112,cw,96,26,'#fff8ef');let z=40;g.font=`700 ${z}px B`;while(g.measureText(s).width>cw-40){z--;g.font=`700 ${z}px B`}txt(s,790+X*535+cw/2,113+Y*112,z,C.ink,{w:700});g.restore()});
 const qy=cs?355:190;const L=wlines(Z.q,cs?62:68,1040);if(t>qa-.1)L.forEach((l,i)=>txt(l,1325,qy+i*78,cs?62:68,C.cream,{a:cl((t-qa+.1)*3)}));const oy=qy+(L.length-1)*78+126;
 Z.o.forEach((s,i)=>{const k=cl((t-qa-.35-i*.15)/.3);if(k<=0)return;const hit=!w&&i===Z.a;g.save();g.globalAlpha*=k*(!w&&!hit?.3:1);const sc=hit?1+.04*Math.sin((t-b)*8)*cl(1.5-(t-b)):1;g.translate(1325,oy+i*128);g.scale(sc,sc);rr(-500,-54,1000,108,30,hit?'#23b26b':'#5b3fa3',hit?'#fff':'#8d78cf',5);circ(-435,0,36,hit?'#fff':C.yel);txt('ABC'[i],-435,2,44,C.ink);let z=48;g.font=`700 ${z}px B`;while(g.measureText(s).width>840){z--;g.font=`700 ${z}px B`}txt(s,-375,2,z,'#fff',{al:'left',w:700});g.restore()});
 const ry=oy+3*128+16;if(t>qe&&w){const p=(t-qe)/(b-qe),n=Math.max(1,Math.ceil((b-qe)*(1-p)));circ(1325,ry,64,'rgba(20,8,40,.6)');g.beginPath();g.arc(1325,ry,58,-T/4,-T/4+T*(1-p));g.strokeStyle=C.yel;g.lineWidth=14;g.stroke();txt(String(n),1325,ry+3,64,C.cream)}
 if(!w){pill(Z.r,1325,ry,48,C.yel,C.ink,(t-b-.4)/.4);shout('YES!',640,330,90,b+.05,t,1.4)}}}
// ---- load + draw(global time)
async function init(){await Promise.all(['800 40px B','700 40px B','700 40px F','600 40px F'].map(f=>document.fonts.load(f)));SC=await(await fetch('timeline.json')).json();return SC[SC.length-1].end}
const XF=.35;const tmp=document.createElement('canvas');tmp.width=cv.width;tmp.height=cv.height;const tg=tmp.getContext('2d',{alpha:false});
function one(s,T0){cur=s;TT=T0-s.start;g.save();D[s.id](T0-s.start);g.restore()}
const KS=cv.width/W;function draw(T0){tg.setTransform(KS,0,0,KS,0,0);g.setTransform(KS,0,0,KS,0,0);let i=SC.findIndex(s=>T0<s.end);if(i<0)i=SC.length-1;const s=SC[i],q=(T0-s.start)/XF;one(s,T0);if(i>0&&q<1){const m=g;g=tg;one(SC[i-1],T0);g=m;g.globalAlpha=1-io(q);g.drawImage(tmp,0,0,W,H);g.globalAlpha=1}if(T0>SC[SC.length-1].end-.6){g.fillStyle=`rgba(0,0,0,${cl((T0-SC[SC.length-1].end+.6)/.55)})`;g.fillRect(0,0,W,H)}}
