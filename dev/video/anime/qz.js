// qz.js slug "q0,q1,c0,.." : picks quiz questions and cases of a lesson, extra JSON file appended
const fs=require('fs'),vm=require('vm');let L=null;const f=()=>'',base={SC:[],ANIM:{lesson:x=>{L=x}},console,window:{},document:{}};
const cx=vm.createContext(new Proxy(base,{has:(t,k)=>typeof k==='string'&&!(k in globalThis),get:(t,k)=>k in t?t[k]:(k in globalThis?globalThis[k]:f)}));
vm.runInContext(fs.readFileSync('/home/claude/medpath-academy/anim/lessons/'+process.argv[2]+'.js','utf8'),cx);
const o=process.argv[3].split(',').map(k=>{if(k[0]==='q'){const x=L.quiz[+k.slice(1)];return{q:x.q,o:[x.o[x.a||0],...x.o.filter((_,i)=>i!==(x.a||0))],e:x.w||x.e}}const x=L.cases[+k.slice(1)],a=x.a||0,w=Array.isArray(x.w)?x.w[a]:x.w;return{q:x.s+' '+x.q,o:[x.o[a],...x.o.filter((_,i)=>i!==a)],e:String(w).replace(/^Correct: /,'').replace(/^./,c=>c.toUpperCase())}});
if(process.argv[4])o.push(...JSON.parse(fs.readFileSync(process.argv[4])));console.log(JSON.stringify(o))
