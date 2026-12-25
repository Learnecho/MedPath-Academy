// medpath-videos: serves MedPath videos from the R2 bucket "medpath-videos" (binding B) and fills that bucket.
// Files arrive on the repo's throwaway branch "video-inbox"; its manifest.json lists them [{n,size}]. The worker copies
// anything missing into R2 every 5 minutes (cron) or on GET /pull. It can only read from that branch, so no password is needed.
// GET /v/<name>[?dl=Save name.mp4]   GET /pull   GET /have?f=<name>
const OK=/^mp-[a-z0-9-]+\.(mp4|jpg|srt)$/,TY={mp4:"video/mp4",jpg:"image/jpeg",srt:"application/x-subrip"};
async function pull(env){
 const r=await fetch(env.INBOX+"manifest.json?"+Date.now(),{cf:{cacheTtl:0}});if(!r.ok)return{error:"no manifest "+r.status};
 const out=[];
 for(const f of (await r.json()).slice(0,40)){
  if(!OK.test(f.n)||!(f.size>0&&f.size<1e8)){out.push([f.n,"refused"]);continue}
  const h=await env.B.head(f.n);if(h&&h.size===f.size){out.push([f.n,"have"]);continue}
  const s=await fetch(env.INBOX+f.n+"?s="+f.size);if(!s.ok){out.push([f.n,"fetch "+s.status]);continue}
  const fx=new FixedLengthStream(f.size),p=s.body.pipeTo(fx.writable);
  try{await Promise.all([env.B.put(f.n,fx.readable,{httpMetadata:{contentType:TY[f.n.split(".").pop()]}}),p]);out.push([f.n,"saved"])}catch(e){out.push([f.n,"error "+e.message])}
 }
 console.log(JSON.stringify(out));return out}
export default{
 async scheduled(c,env,ctx){ctx.waitUntil(pull(env))},
 async fetch(q,env){
  const u=new URL(q.url),H=new Headers({"access-control-allow-origin":"*"});
  if(q.method!=="GET"&&q.method!=="HEAD")return new Response("Not allowed",{status:405,headers:{allow:"GET, HEAD"}});
  if(u.pathname==="/pull")return Response.json(await pull(env),{headers:H});
  if(u.pathname==="/have"){const h=await env.B.head(u.searchParams.get("f")||"-");return Response.json({size:h?h.size:0},{headers:H})}
  const n=u.pathname.startsWith("/v/")?u.pathname.slice(3):"";if(!OK.test(n))return new Response("Not found",{status:404,headers:H});
  let o;try{o=q.method==="HEAD"?await env.B.head(n):await env.B.get(n,{range:q.headers.has("if-range")?undefined:q.headers})}
  catch(e){if(!String(e.message).endsWith("(10039)"))throw e;const h=await env.B.head(n);return new Response("Range not satisfiable",{status:416,headers:{"content-range":"bytes */"+(h?h.size:0)}})}
  if(!o)return new Response("Not found",{status:404,headers:H});
  o.writeHttpMetadata(H);H.set("etag",o.httpEtag);H.set("accept-ranges","bytes");H.set("cache-control","public, max-age=86400");
  const dl=u.searchParams.get("dl");if(dl)H.set("content-disposition",'attachment; filename="'+dl.replace(/[^\w .-]/g,"").slice(0,100)+'"');
  if(q.method==="HEAD"){H.set("content-length",o.size);return new Response(null,{headers:H})}
  const g=o.range;if(q.headers.has("range")&&g&&g.length>0){H.set("content-range","bytes "+(g.offset||0)+"-"+((g.offset||0)+g.length-1)+"/"+o.size);return new Response(o.body,{status:206,headers:H})}
  return new Response(o.body,{headers:H})}};
