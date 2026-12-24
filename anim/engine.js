/* MedPath animated lesson engine.
   A lesson file (anim/lessons/<slug>.js) pushes scenes into SC and then calls ANIM.lesson({...}).
   Scene: {title, steps:[caption...], html:()=>svgString, on:{stepIndex:fn}, fx:{stepIndex:'pop'|'burst'|'lock'|'right'|'wrong'}, panel:{from, html, init, update}}
   Elements with data-s="n" appear at step n. Classes: up, pop tb, draw (pathLength=1), d1-d3 delays, popc (pops when its parent appears). */
const SC=[];
/* ---------- drawing helpers ---------- */
const RNA_PTS=[[-.38,-.18],[.18,-.42],[.42,.14],[-.08,.38],[-.46,.26],[.06,-.06],[.3,-.16],[-.2,.12]];
function rna(r){let s='';for(const[a,b] of RNA_PTS)s+=`<circle cx="${(a*r).toFixed(1)}" cy="${(b*r).toFixed(1)}" r="${Math.max(1.6,r*.075).toFixed(1)}" fill="#4a3d8f" opacity=".55"/>`;return s}
const RBC=(x,y,r,cls='')=>`<g transform="translate(${x} ${y})"><g class="tb ${cls}"><circle r="${r}" fill="url(#gR)"/></g></g>`;
const RET=(x,y,r,cls='')=>`<g transform="translate(${x} ${y})"><g class="tb ${cls}"><circle r="${r}" fill="url(#gB)"/>${rna(r)}</g></g>`;
const BLOB="M-70 -10 C-80 -60 -10 -82 32 -60 C82 -40 92 12 60 42 C30 76 -42 70 -62 40 C-86 20 -66 6 -70 -10 Z";
const MAC=(x,y,s,inner='')=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="${BLOB}" fill="#d6e7f4" stroke="#7fa8c9" stroke-width="3"/><ellipse cx="-30" cy="-18" rx="22" ry="15" fill="#93b6d3"/>${inner}</g>`;
function node(x,y,label,fill='#fff',color='var(--ink)',s=''){const w=label.length*10.4+30;return `<g ${s}><rect x="${x-w/2}" y="${y-21}" width="${w}" height="42" rx="21" fill="${fill}" stroke="#d8d0c2" stroke-width="2"/><text x="${x}" y="${y+7}" text-anchor="middle" style="font:700 19px system-ui;fill:${color}">${label}</text></g>`}
function star(x,y,r){let p=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,rr=i%2?r*.45:r;p.push((x+Math.cos(a)*rr).toFixed(1)+','+(y+Math.sin(a)*rr).toFixed(1))}return `<polygon class="tb pulse" points="${p.join(' ')}" fill="#ffd9dd" stroke="#d9485a" stroke-width="3"/>`}
function grid(retics){let s='';for(let i=0;i<100;i++){const x=70+(i%10)*34,y=72+Math.floor(i/10)*34;s+=`<g transform="translate(${x} ${y})"><circle id="g${i}" class="gc tb" r="13" fill="url(#${retics.includes(i)?'gB':'gR'})"/></g>`}return s}
// seeded random
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const HB=Array.from({length:12},(_,i)=>[Math.round(-140+i*38+rnd()*20),Math.round(-55+rnd()*110)]);
const HB2=Array.from({length:22},()=>[Math.round(60+rnd()*680),Math.round(100+rnd()*120)]);

/* ---------- runtime helpers ---------- */
let token=0,timers=[];
function later(fn,ms){const t=token;const id=setTimeout(()=>{if(t===token)fn()},ms);timers.push(id);return id}
function every(fn,ms){const t=token;const id=setInterval(()=>{if(t===token)fn();else clearInterval(id)},ms);timers.push(id);return id}
function loop(fn){const t=token;let last=performance.now();const f=now=>{if(t!==token)return;fn(Math.min(.05,(now-last)/1000));last=now;requestAnimationFrame(f)};requestAnimationFrame(f)}
const $=s=>document.querySelector(s), $s=s=>stage.querySelector(s);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}


/* ---------- extra helpers ---------- */
const HYP=(x,y,r,cls='')=>`<g transform="translate(${x} ${y})"><g class="tb ${cls}"><circle r="${r}" fill="url(#gH)"/></g></g>`;
const ARR=(x1,y1,x2,y2,c='#a9b3c4',s='')=>`<line ${s} x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" marker-end="url(#ah)"/>`;
const T=(x,y,t,cls='t-s',extra='')=>`<text x="${x}" y="${y}" text-anchor="middle" class="${cls}" ${extra}>${t}</text>`;
function card(x,y,s,icon,title,l1,l2){return `<g data-s="${s}" class="up"><rect x="${x}" y="${y}" width="360" height="176" rx="20" fill="#fff" stroke="#dfe5ef" stroke-width="2"/>${icon}
<text x="${x+118}" y="${y+66}" class="t-l" style="font-size:20px">${title}</text><text x="${x+118}" y="${y+102}" class="t-s" style="font-size:17px">${l1}</text><text x="${x+118}" y="${y+128}" class="t-s" style="font-size:17px">${l2}</text></g>`}
function truck(x,y,filled){let s=`<g transform="translate(${x} ${y})"><rect x="0" y="0" width="112" height="44" rx="10" fill="#dfe9f7" stroke="#8fa9cf" stroke-width="2"/><rect x="112" y="12" width="30" height="32" rx="6" fill="#c7d7ee" stroke="#8fa9cf" stroke-width="2"/><circle cx="24" cy="50" r="9" fill="#13284d"/><circle cx="118" cy="50" r="9" fill="#13284d"/>`;
 for(let i=0;i<4;i++)s+=`<circle cx="${18+i*25}" cy="22" r="9" fill="${i<filled?'#d79a12':'#fff'}" stroke="#8fa9cf" stroke-width="2"/>`;return s+'</g>'}
const PB=(x,y)=>`<g class="tb pop" data-s="0"><circle cx="${x}" cy="${y}" r="17" fill="#6b7280"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:800 15px system-ui;fill:#fff">Pb</text></g>`;
function stipple(x,y,r){let s=`<g transform="translate(${x} ${y})"><circle r="${r}" fill="url(#gR)"/>`;const p=[[-.5,-.2],[-.2,-.55],[.25,-.45],[.5,-.1],[.35,.35],[0,.55],[-.4,.4],[-.1,.1],[.15,-.1],[.6,.25],[-.6,.1],[.1,.35]];for(const[a,b]of p)s+=`<circle cx="${(a*r).toFixed(1)}" cy="${(b*r).toFixed(1)}" r="2.6" fill="#24307a"/>`;return s+'</g>'}


const stage=$('#stage');let si=-1,st=-1,instantFlag=false,playing=false,voice=false,autoT=null;
/* ---------- sound effects (WebAudio, no files) ---------- */
let AC=null,sfxOn=true;try{sfxOn=localStorage.getItem('mp-anim-sfx')!=='0'}catch(e){}
function ac(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume()}catch(e){}return AC}
function tone(f,d,type,v,t0,f2){if(!sfxOn)return;const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+(t0||0);o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v||.04,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.03)}
const SFX={step:()=>tone(880,.07,'sine',.02),scene:()=>{tone(440,.16,'sine',.03,0,660)},pop:()=>tone(520,.12,'triangle',.05,0,900),burst:()=>{tone(320,.3,'sawtooth',.03,0,70);tone(900,.08,'triangle',.03,.02)},lock:()=>{tone(240,.06,'square',.025);tone(170,.09,'square',.025,.07)},right:()=>{tone(660,.12,'sine',.06);tone(990,.2,'sine',.05,.1)},wrong:()=>tone(210,.28,'triangle',.06,0,130)};
function sfx(k){if(!AC)return;try{SFX[k]&&SFX[k]()}catch(e){}}
/* ---------- side panel for interactive scenes ---------- */
function panelSync(){const P=SC[si].panel,pe=$('#panel');if(P&&st>=(P.from||0)){if(pe.dataset.ps!==String(si)){pe.innerHTML=P.html;pe.dataset.ps=si;P.init&&P.init()}pe.classList.add('show');P.update&&P.update()}else{pe.classList.remove('show');pe.dataset.ps='';pe.innerHTML=''}}
/* ---------- quiz + vignettes ---------- */
function mountQuiz(Q){const qb=$('#quizBox');Q.forEach((it,i)=>{const d=document.createElement('div');d.className='q';const order=shuffle(it.o.map((_,k)=>k));
 d.innerHTML=`<p>${i+1}. ${it.q}</p>`+order.map(k=>`<button class="opt" data-k="${k}">${it.o[k]}</button>`).join('')+`<div class="why">${it.w}</div>`;
 d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ac();if(d.classList.contains('answered'))return;d.classList.add('answered');const k=+b.dataset.k;sfx(k===it.a?'right':'wrong');
   b.classList.add(k===it.a?'right':'wrong');if(k!==it.a)d.querySelector(`[data-k="${it.a}"]`).classList.add('right');score()});qb.appendChild(d)})}
function mountCases(V){const cb=$('#caseBox');V.forEach((it,i)=>{const d=document.createElement('div');d.className='case';const order=shuffle(it.o.map((_,k)=>k));
 d.innerHTML=`<h3>Case ${i+1}: ${it.t}</h3><p class="stem">${it.s}</p><p class="ask">${it.q}</p>`+order.map(k=>`<button class="opt" data-k="${k}">${it.o[k]}</button>`).join('')+`<div class="why"></div>`;
 d.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ac();if(d.classList.contains('answered'))return;d.classList.add('answered');const k=+b.dataset.k;sfx(k===it.a?'right':'wrong');
   b.classList.add(k===it.a?'right':'wrong');if(k!==it.a)d.querySelector(`[data-k="${it.a}"]`).classList.add('right');
   d.querySelector('.why').innerHTML=(k===it.a?'<b>Correct.</b> ':'<b>Not quite.</b> ')+it.w[it.a]+(k!==it.a?'<br><br><b>Your choice:</b> '+it.w[k]:'');score()});cb.appendChild(d)})}
function score(){const all=document.querySelectorAll('.q,.case'),done=[...all].filter(d=>d.classList.contains('answered')),ok=done.filter(d=>d.querySelector('.opt.right.wrong')===null&&!d.querySelector('.opt.wrong')).length;
 $('#score').textContent=done.length?`Score: ${ok} / ${done.length} answered (${all.length} total)`:'';
 try{const k='mp-anim-v1',s=JSON.parse(localStorage.getItem(k)||'{}');const cur=s[LES.slug]||{};if(done.length===all.length)cur.best=Math.max(cur.best||0,Math.round(ok/all.length*100));cur.seen=1;s[LES.slug]=cur;localStorage.setItem(k,JSON.stringify(s))}catch(e){}}
/* ---------- page ---------- */
let LES=null;
const ANIM={lesson(m){LES=m;document.title=m.title+' · MedPath Academy';$('#crumb').textContent=m.crumb;$('#ttl').textContent=m.title;$('#lede').textContent=m.lede;
 const back=(m.les&&m.les[0])?'../#'+m.les[0]:'../';$('#back').href=back;$('#backTxt').textContent=m.les?'Back to the lesson':'MedPath Academy';
 $('#recap').innerHTML=m.recap;mountQuiz(m.quiz);mountCases(m.cases);$('#qn').textContent=m.quiz.length;
 document.body.classList.add('has-lesson');startPlayer()}};
function library(msg){document.body.classList.add('is-lib');const A=(window.MP&&MP.anims)||[];let best={};try{best=JSON.parse(localStorage.getItem('mp-anim-v1')||'{}')}catch(e){}
 const groups={};A.forEach(a=>{const g=a.course+' · '+a.unit;(groups[g]=groups[g]||[]).push(a)});
 $('#lib').innerHTML=(msg?`<p class="lede">${msg}</p>`:'')+Object.entries(groups).map(([g,ls])=>`<h2>${g}</h2><div class="libgrid">${ls.map(a=>`${a.vid?`<a class="libcard" href="../#vid-${a.vid}"><b>▶ ${a.title}</b><span>Narrated video · ${a.mins} min · 10-question quiz</span></a>`:`<a class="libcard" href="#${a.slug}"><b>${a.title}</b><span>${a.scenes} scenes · ${a.mins} min · quiz + vignettes</span>${best[a.slug]&&best[a.slug].best!=null?`<em>Best ${best[a.slug].best}%</em>`:best[a.slug]?'<em>Started</em>':''}</a>`}`).join('')}</div>`).join('')}
addEventListener('hashchange',()=>location.reload());
try{history.scrollRestoration='manual'}catch(e){}
(function(){if(!/github\.io$/.test(location.hostname))return;fetch('../version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.v||j.v===window.ANIM_V)return;const k='mp-aup-'+j.v;try{const r=JSON.parse(localStorage.getItem(k)||'{}'),n=Date.now();if((r.n||0)>=4||(r.t&&n-r.t<60000))return;localStorage.setItem(k,JSON.stringify({n:(r.n||0)+1,t:n}))}catch(e){}location.replace(location.pathname+'?v='+encodeURIComponent(j.v)+location.hash)}).catch(()=>{})})();
(function boot(){window.scrollTo(0,0);const slug=location.hash.slice(1).replace(/[^a-z0-9-]/g,'');if(!slug){library();return}
 const s=document.createElement('script');s.src='lessons/'+slug+'.js?v='+(window.ANIM_V||'1');s.onerror=()=>library('That lesson isn\'t available yet. Choose one below.');document.body.appendChild(s)})();
function startPlayer(){


const flat=[];SC.forEach((s,i)=>s.steps.forEach((_,k)=>flat.push([i,k])));
const chips=$('#chapters');chips.innerHTML='';SC.forEach((s,i)=>{const b=document.createElement('button');b.className='chip';b.textContent=(i+1)+'. '+s.title;b.onclick=()=>{go(i,0)};chips.appendChild(b)});

function apply(s,instant){if(!instant){const fx=SC[si].fx&&SC[si].fx[s];sfx(fx||(s===0?'scene':'step'))}instantFlag=instant;stage.querySelectorAll(`[data-s="${s}"]`).forEach(e=>e.classList.add('on'));const f=SC[si].on&&SC[si].on[s];if(f)f();instantFlag=false}
function go(n,k,fromAuto){
  clearTimeout(autoT);
  if(n!==si||k<st){
    token++;timers.forEach(clearTimeout);timers=[];
    const build=()=>{si=n;stage.innerHTML=SC[n].html();stage.classList.add('instant');for(let s=0;s<k;s++)apply(s,true);void stage.offsetWidth;stage.classList.remove('instant');apply(k,false);st=k;stage.classList.remove('fade');after()};
    if(n!==si&&si!==-1){stage.classList.add('fade');setTimeout(build,280)}else build();
  }else{for(let s=st+1;s<=k;s++)apply(s,false);st=k;after()}
}
function after(){
  const S=SC[si];$('#cap').textContent=S.steps[st];$('#capnum').textContent=(si+1)+'.'+(st+1);$('#tag').textContent=`Scene ${si+1} of ${SC.length} · ${S.title}`;
  [...chips.children].forEach((c,i)=>{c.classList.toggle('cur',i===si);c.classList.toggle('done',i<si)});
  {const c=chips.children[si];chips.scrollTo({left:c.offsetLeft-chips.clientWidth/2+c.offsetWidth/2,behavior:'smooth'})}
  const idx=flat.findIndex(([a,b])=>a===si&&b===st);$('#prog i').style.width=((idx+1)/flat.length*100)+'%';
  panelSync();
  speakAndSchedule();
}
function next(){const idx=flat.findIndex(([a,b])=>a===si&&b===st);if(idx<flat.length-1){const[a,b]=flat[idx+1];go(a,b)}else{setPlay(false);$('#cap').textContent='Lesson complete. Scroll down for the recap and a quick self-check.'}}
function prev(){const idx=flat.findIndex(([a,b])=>a===si&&b===st);if(idx>0){const[a,b]=flat[idx-1];go(a,b)}}
let TTS=null,speakTok=0;
(async()=>{try{TTS=await window.claude?.use?.("tts")}catch(e){TTS=null}})();
function vnote(t){$('#vnote').textContent=t||''}
let VOICE=null;function pickVoice(){try{if(VOICE)return VOICE;const vs=speechSynthesis.getVoices();VOICE=vs.find(v=>/^en(-|_)US/i.test(v.lang)&&/samantha|google us|aria|jenny|natural/i.test(v.name))||vs.find(v=>/^en(-|_)US/i.test(v.lang)&&v.localService)||vs.find(v=>/^en/i.test(v.lang))||null;return VOICE}catch(e){return null}}
try{speechSynthesis.onvoiceschanged=()=>{VOICE=null}}catch(e){}
let ssUnlocked=false,ssFresh=false;function unlockSpeech(){if(ssUnlocked||!('speechSynthesis' in window))return;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u);ssUnlocked=true;ssFresh=true}catch(e){}}
const AUD=new Audio();AUD.preload='auto';window._aud=AUD;let audioBroken=false;
function stopSpeech(){speakTok++;try{AUD.pause()}catch(e){}try{TTS&&TTS.stop()}catch(e){}try{speechSynthesis.cancel()}catch(e){}}
function speakAndSchedule(){
  clearTimeout(autoT);const text=SC[si].steps[st],dur=Math.max(4200,text.length*62);
  if(!voice){if(playing)autoT=setTimeout(next,dur);return}
  const my=++speakTok;let fin=false;
  const done=()=>{if(fin||my!==speakTok)return;fin=true;if(playing)autoT=setTimeout(next,900)};
  if(playing)autoT=setTimeout(()=>{if(!fin&&my===speakTok){fin=true;next()}},dur*2.5);
  if(LES&&LES.audio&&!audioBroken){try{AUD.onended=done;AUD.onerror=()=>{if(my!==speakTok)return;if(!AUD._retried){AUD._retried=1;AUD.src='audio/'+LES.slug+'/'+si+'-'+st+'.mp3?v='+(window.ANIM_V||'1')+'&r='+Date.now();AUD.play().catch(()=>{})}else{vnote('Narration file could not load. Check connection and tap 🔊 again.')}};AUD._retried=0;AUD.src='audio/'+LES.slug+'/'+si+'-'+st+'.mp3?v='+(window.ANIM_V||'1');const pr=AUD.play();if(pr&&pr.catch)pr.catch(e=>{if(my!==speakTok)return;vnote('Tap ▶ or 🔊 to hear the narration.')})}catch(e){}return}
  if(TTS){TTS.speak(text,{rate:1}).then(done).catch(e=>{if(my!==speakTok)return;
      if(e&&e.code==='not_granted'){voice=false;updVoiceBtn();vnote('Narration is turned off for this page in your Claude settings.')}
      else if(e&&e.code==='rate_limited')vnote('Narration is busy. Try again in a moment.');
      fin=true;if(playing)autoT=setTimeout(next,dur)});return}
  if('speechSynthesis' in window){try{const SS=speechSynthesis;const say=()=>{if(my!==speakTok)return;const u=new SpeechSynthesisUtterance(text);window._mpU=u;u.lang='en-US';u.rate=1;u.volume=1;const vv=pickVoice();if(vv)u.voice=vv;
      u.onend=done;u.onerror=ev=>{if(ev&&(ev.error==='interrupted'||ev.error==='canceled'))return;vnote('Narration was blocked. On iPhone, turn the silent switch off and turn up the volume.')};SS.speak(u);if(SS.paused)SS.resume()};
      if((SS.speaking||SS.pending)&&!ssFresh){SS.cancel();setTimeout(say,120)}else say();ssFresh=false}catch(e){vnote('Narration is not available on this device.')}return}
  vnote('Narration is not available on this device.');
}
function updVoiceBtn(){$('#voice').classList.toggle('on',voice);$('#voice').textContent=voice?'🔊':'🔈'}
function setPlay(p){playing=p;$('#play').textContent=p?'❚❚':'▶';if(p)speakAndSchedule();else{clearTimeout(autoT);stopSpeech()}}
$('#play').onclick=()=>setPlay(!playing);
$('#next').onclick=()=>{next()};$('#prev').onclick=()=>{prev()};
$('#voice').onclick=()=>{voice=!voice;updVoiceBtn();vnote(voice?'Narration on: each caption is read aloud. No sound? Turn off the silent switch and raise the volume.':'');if(voice){if(!TTS)unlockSpeech();speakAndSchedule()}else{stopSpeech();if(playing)speakAndSchedule()}};
document.addEventListener('pointerdown',()=>{if(voice&&!TTS)unlockSpeech()},{capture:true});
$('#startbtn').onclick=()=>{ac();audioBroken=false;if(LES&&LES.audio){voice=true;updVoiceBtn();try{AUD.src='audio/'+LES.slug+'/0-0.mp3?v='+(window.ANIM_V||'1');AUD.load()}catch(e){}}if(!TTS)unlockSpeech();$('#startbtn').remove();go(0,0);setPlay(true)};
$('#prog').onclick=e=>{const r=e.currentTarget.getBoundingClientRect();const i=Math.min(flat.length-1,Math.floor((e.clientX-r.left)/r.width*flat.length));go(...flat[i])};
document.addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;if(e.key==='ArrowRight')next();else if(e.key==='ArrowLeft')prev();else if(e.key===' '){e.preventDefault();setPlay(!playing)}});
// swipe
let sx=null;stage.parentElement.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
stage.parentElement.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){dx<0?next():prev()}sx=null});


window.go=go;go(0,0);
}
