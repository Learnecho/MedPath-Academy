// Written MedPath lessons (MP.les in content/*.js), for courses that have no anim/lessons file, such as biochemistry and pharmacology (ids x-..., files rx*.js).
// node dev/video/anime/lesson.js ID           -> the lesson as plain text
// node dev/video/anime/lesson.js ID --quiz    -> its quiz as [{q,o:[correct,...],e}] for add.py --quiz=FILE
const fs=require('fs'),vm=require('vm'),path=require('path'),C=path.join(__dirname,'../../../content');
const id=process.argv[2],L={},N={},P=new Proxy(function(){},{get:(t,k)=>k===Symbol.toPrimitive?()=>'':P,apply:()=>''});
const MP=new Proxy({fpl:{},fps:{},unit(){},les:(i,l)=>{L[i]=l},t:(h,r)=>[h,...r].map(x=>'<p>'+x.join(' | ')+'</p>').join(''),flowOf:(t,s)=>[t,s],vids:[],anims:[]},{get:(t,k)=>k in t?t[k]:P});
const cx=vm.createContext({MP,window:{MP},document:P,console});
for(const f of fs.readdirSync(C).filter(f=>(id.startsWith('x-')?/^rx(?!v)/:new RegExp('^'+id[0])).test(f)&&f.endsWith('.js')||/^pfp/.test(f)).sort())try{vm.runInContext(fs.readFileSync(path.join(C,f),'utf8'),cx)}catch(e){if(process.argv[3]!=='--quiz')console.error(f,e.message)}
if(!L[id]){console.error('no lesson',id);process.exit(1)}
if(process.argv[3]==='--quiz')console.log(JSON.stringify(L[id].quiz.map(x=>({q:x.q,o:[x.o[x.a||0],...x.o.filter((_,k)=>k!==(x.a||0))],e:x.e||x.w}))));
else{const s=x=>x.replace(/<\/(p|li|h3|div)>/g,'\n').replace(/<[^>]+>/g,' ').replace(/[ \t]+/g,' ').trim(),w=(o,p)=>{if(typeof o==='string'){if(s(o))console.log(p+': '+s(o))}else if(Array.isArray(o))o.forEach((x,i)=>w(x,p+'.'+i));else if(o&&typeof o==='object')for(const k in o)w(o[k],p?p+'.'+k:k)};w(L[id],'');w(MP.fpl[id]||[],'firstprinciples')}
