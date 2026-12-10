const vm=require("vm"),fs=require("fs");const dir=process.argv[2]+"/content/";
const ctx={console};ctx.window=ctx;vm.createContext(ctx);
vm.runInContext(`var MP={units:[],unit(u){this.units.push(u)},lz:{},les(i,o){this.lz[i]=o},cards:{},dup:[],dz(i,o){if(this.cards[i])this.dup.push(i);this.cards[i]=o},t:()=>""};window.MP=MP;`,ctx);
for(const f of fs.readdirSync(dir).filter(f=>/^[pd]\d/.test(f)).sort()){try{vm.runInContext(fs.readFileSync(dir+f,"utf8"),ctx)}catch(e){console.log("ERR",f,e.message)}}
const M=ctx.MP,ids=new Set();M.units.forEach(u=>u.lessons.forEach(l=>ids.add(l.id)));
const bad=Object.entries(M.cards).filter(([i,c])=>!ids.has(c.les)).map(([i,c])=>i+"->"+c.les);
const empty=[...ids].filter(i=>!M.lz[i]);
const orphan=Object.keys(M.lz).filter(i=>i.startsWith("p-")&&!ids.has(i));
console.log("cards",Object.keys(M.cards).length,"syll",ids.size,"written",Object.keys(M.lz).filter(i=>i.startsWith("p-")).length,"dup",M.dup,"badlinks",bad,"notWritten",empty,"orphan",orphan);
