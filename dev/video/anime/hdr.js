const RE='#d8323f',BL='#2f6fd0',GN='#1f8a5a',OR='#e8702a',PU='#7a3fb8',CR='#fff4e6',PK='#d8407a',SL='#54506e',BR='#8a5a2a',GO='#b8860a',YE='#ffcf3f',TE='#0f8f9a';
const _P={},pat=(k,w,h,f)=>{if(!_P[k]){const c=document.createElement('canvas');c.width=w;c.height=h;const o=g;g=c.getContext('2d');f(w,h);g=o;_P[k]=o.createPattern(c,'repeat')}return _P[k]};
const pap=(t,a,b,k,w,h,f,al=.3,vx=0,vy=0)=>{sky(a,b);g.save();g.globalAlpha*=al;g.fillStyle=pat(k,w,h,f);g.fillRect(-w,-h,W+2*w,H+2*h);g.restore()};
const H1=(s,t,a,c,z)=>gH(s,(t-a)/.4,c,95,z);
// HT(beat,t,[[phrase|0,title,colour,size]]) = title that changes with the voice; ix = how many of these phrases were already spoken
const HT=(b,t,L)=>{let c=L[0],a=cur.b[b].s;for(const l of L){const q=l[0]?at(b,l[0]):cur.b[b].s;if(t>=q){c=l;a=q}}gH(c[1],(t-a)/.4,c[2],95,c[3]||135)};
const ix=(b,t,A)=>{let n=0;for(const p of A)if(t>=at(b,p))n++;return n};
const cm=(a,b,k)=>`rgb(${[0,1,2].map(i=>Math.round(mix(a[i],b[i],cl(k))))})`;
const st=(f,s,w)=>{if(f){g.fillStyle=f;g.fill()}if(s){g.strokeStyle=s;g.lineWidth=w;g.lineJoin='round';g.stroke()}};
const poly=(p,f,s,w)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();st(f,s,w)};
const at0=(x,y,s,f,r=0)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);f();g.restore()};
const Y1=(x,y,s,a,c)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);for(const[q,w]of[[C.ink,30],[c,18]]){line(0,0,0,-60,q,w);line(0,-60,-42,-108,q,w);line(0,-60,42,-108,q,w)}g.restore()};
const ECG=(x,y,w,h,t,o)=>gEcg(x,y,w,h,t,o);
const therm=(x,y,s,k,lab)=>at0(x,y,s,()=>{const c=cm([70,130,230],[232,50,50],k);rr(-34,-260,68,400,34,'#fff',C.ink,10);circ(0,170,64,c,C.ink,10);rr(-15,140-360*cl(k,.06,1),30,60+360*cl(k,.06,1),12,c);for(let i=0;i<6;i++)line(40,-210+i*56,64,-210+i*56,C.ink,8);if(lab)txt(lab,0,290,64,c,{st:'#fff',sw:12})});
// SQ(beat,t,[[key,phrase|0,title,colour,size]]) = stage and title in one table: returns {k key, u seconds since this key began, n row number}; TI draws the title (call it after the background)
const SQ=(b,t,L)=>{let j=0;L.forEach((l,i)=>{if(i&&t>=at(b,l[1]))j=i});let f=j;while(f>0&&L[f-1][0]===L[j][0])f--;const s=i=>L[i][1]?at(b,L[i][1]):cur.b[b].s;return{k:L[j][0],t:L[j][2],c:L[j][3],z:L[j][4],a:s(j),u:t-s(f),n:j}};
const TI=(r,t)=>gH(r.t,(t-r.a)/.4,r.c,95,r.z||135);
