// node quiz.js SLUG -> the lesson's quiz as [{q,o:[correct,...],e}]
const fs=require('fs'),vm=require('vm'),path=require('path');let L=null;
const f=()=>'',base={SC:[],ANIM:{lesson:x=>{L=x}},console,window:{},document:{}};
const cx=vm.createContext(new Proxy(base,{has:(t,k)=>typeof k==='string'&&!(k in globalThis),get:(t,k)=>k in t?t[k]:(k in globalThis?globalThis[k]:f)}));
const root=path.join(__dirname,'../../..');
vm.runInContext(fs.readFileSync(path.join(root,'anim/lessons',process.argv[2]+'.js'),'utf8'),cx);
console.log(JSON.stringify(L.quiz.map(x=>({q:x.q,o:[x.o[x.a||0],...x.o.filter((_,k)=>k!==(x.a||0))],e:x.w||x.e}))));
