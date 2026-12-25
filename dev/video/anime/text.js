const fs=require('fs'),vm=require('vm');let L=null;const f=()=>'';
const base={SC:[],ANIM:{lesson:x=>{L=x}},console,window:{},document:{}};
const cx=vm.createContext(new Proxy(base,{has:(t,k)=>typeof k==='string'&&!(k in globalThis),get:(t,k)=>k in t?t[k]:(k in globalThis?globalThis[k]:f)}));
vm.runInContext(fs.readFileSync(process.argv[2],'utf8'),cx);
const strip=s=>s.replace(/<style[\s\S]*?<\/style>/g,'').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const walk=(o,p)=>{if(typeof o==='string'){const s=strip(o);if(s&&s.length>1&&!/^#|^M[\d ]/.test(s))console.log(p+': '+s)}else if(Array.isArray(o))o.forEach((x,i)=>walk(x,p+'.'+i));else if(o&&typeof o==='object')for(const k in o)walk(o[k],p?p+'.'+k:k)};
(base.SC||[]).forEach((s,i)=>{const w=(o,p)=>{if(typeof o==="string"){const q=strip(o);if(q.length>1)console.log(p+": "+q.slice(0,1500))}else if(typeof o==="function"){try{w(o({},0,0),p)}catch(e){}}else if(o&&typeof o==="object")for(const k in o)w(o[k],p+"."+k)};w(s,"S"+i)});
walk(L,'');
