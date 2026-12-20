// MedPath video library: route #videos (list) and #vid-<id> (player + quiz).
// MP.vids rows: {id, series, title, sub, file, poster, mins, quiz:[{q,o:[correct,...3 wrong],e}]}
// Quiz answers are option 0 and are shuffled when shown. Best scores saved in localStorage "mp-vid-v1".
(function(){
const ENDO=[
 {q:"Most common cause of hypothyroidism in the US?",o:["Hashimoto thyroiditis","Graves disease","Iodine deficiency","Subacute thyroiditis"],e:"Anti-TPO antibodies destroy the gland, T4 falls and the brake comes off the pituitary, so TSH rises."},
 {q:"Low TSH, high free T4 and exophthalmos point to:",o:["Graves disease","Hashimoto thyroiditis","TSH-secreting adenoma","Central hypothyroidism"],e:"TSI antibodies stimulate the TSH receptor nonstop. High T4 suppresses TSH; the same antibodies act behind the eyes."},
 {q:"High cortisol with low ACTH suggests the source is:",o:["The adrenal gland or steroid medication","A pituitary adenoma","Ectopic ACTH from a lung tumor","The hypothalamus"],e:"An adrenal adenoma makes cortisol on its own; the extra cortisol shuts off ACTH."},
 {q:"Which test separates pituitary Cushing disease from ectopic ACTH?",o:["High-dose dexamethasone suppression","Low-dose dexamethasone suppression","Morning cortisol","ACTH stimulation test"],e:"A pituitary adenoma still responds to a high dose and cortisol falls; an ectopic source ignores the brake."},
 {q:"Hyperkalemia, hypotension and darkened skin suggest:",o:["Primary adrenal insufficiency (Addison)","Secondary adrenal insufficiency","Conn syndrome","Cushing syndrome"],e:"Loss of aldosterone causes hyperkalemia and low pressure; high ACTH comes from POMC, which also makes MSH."},
 {q:"Hypertension, hypokalemia and low renin suggest:",o:["Primary hyperaldosteronism (Conn)","Renal artery stenosis","Pheochromocytoma","Addison disease"],e:"Autonomous aldosterone keeps sodium and loses potassium; the high pressure suppresses renin."},
 {q:"Before surgery for pheochromocytoma, the first drug is:",o:["An alpha blocker","A beta blocker","A loop diuretic","An ACE inhibitor"],e:"Blocking beta first leaves alpha unopposed, so vessels clamp down and pressure can spike."},
 {q:"High calcium, low phosphate and high PTH point to:",o:["Primary hyperparathyroidism","Vitamin D toxicity","Malignancy with PTHrP","Secondary hyperparathyroidism from CKD"],e:"An adenoma secretes PTH regardless of calcium; PTH makes the kidney keep calcium and waste phosphate."},
 {q:"Medullary thyroid cancer, pheochromocytoma and parathyroid hyperplasia:",o:["MEN 2A (RET mutation)","MEN 1 (menin)","MEN 2B","Von Hippel–Lindau"],e:"A gain-of-function RET mutation keeps the growth receptor on in C cells, the adrenal medulla and the parathyroids."},
 {q:"Dilute urine that concentrates after desmopressin indicates:",o:["Central diabetes insipidus (AVP deficiency)","Nephrogenic diabetes insipidus","Primary polydipsia","SIADH"],e:"ADH is missing, so replacing it works. In nephrogenic DI the kidney ignores ADH and urine stays dilute."}];
const PIT=[
 {q:"How do hypothalamic releasing hormones reach the anterior pituitary?",o:["Through the hypophyseal portal blood system","Along nerve axons in the stalk","Through cerebrospinal fluid","By diffusion from the third ventricle"],e:"The anterior lobe is glandular and receives its orders by portal blood; the posterior lobe receives nerve fibres."},
 {q:"Which pituitary hormone is held back mainly by a hypothalamic brake?",o:["Prolactin","Growth hormone","TSH","ACTH"],e:"Dopamine tonically inhibits prolactin. Cutting the stalk or blocking dopamine raises prolactin."},
 {q:"A patient on an antipsychotic develops galactorrhea. Why?",o:["Dopamine blockade removes the brake on prolactin","The drug stimulates oxytocin release","The drug increases TSH","The drug blocks growth hormone"],e:"D2 blockers remove dopamine's inhibition of lactotrophs, so prolactin rises."},
 {q:"Best screening test for acromegaly:",o:["IGF-1 level","Random growth hormone","Prolactin level","Morning cortisol"],e:"GH is pulsatile; IGF-1 from the liver reflects average GH and is the screening test."},
 {q:"Which hormone tells Leydig cells to make testosterone?",o:["LH","FSH","Prolactin","ACTH"],e:"LH acts on Leydig cells; FSH acts on Sertoli cells to support sperm production."},
 {q:"Anosmia with delayed puberty and low FSH and LH suggests:",o:["Kallmann syndrome","Klinefelter syndrome","Turner syndrome","Prolactinoma"],e:"GnRH neurons fail to migrate with olfactory neurons, so GnRH, FSH and LH stay low."},
 {q:"Where is ADH made?",o:["Hypothalamus (supraoptic and paraventricular nuclei)","Posterior pituitary","Anterior pituitary","Kidney"],e:"ADH and oxytocin are made in the hypothalamus and stored and released by the posterior pituitary."},
 {q:"Failure to breastfeed after severe postpartum hemorrhage suggests:",o:["Sheehan syndrome","Prolactinoma","Central diabetes insipidus","Postpartum thyroiditis"],e:"The enlarged pituitary infarcts when blood pressure collapses; lactation failure is often the first sign."},
 {q:"FLAT PiG lists the anterior pituitary hormones. What does the P stand for?",o:["Prolactin","Parathyroid hormone","Pitocin","Progesterone"],e:"FSH, LH, ACTH, TSH, Prolactin, GH (the i is only filler)."}];
const CD=[
 {q:"Which change shows a cell injury has become irreversible?",o:["Damage to cell and mitochondrial membranes","Cell swelling","Loss of microvilli","Fatty change"],e:"Swelling and fatty change can recover. Once membranes break down, the point of no return has passed."},
 {q:"The nucleus shrinks and turns very dark. This is called:",o:["Pyknosis","Karyorrhexis","Karyolysis","Apoptotic budding"],e:"Pyknosis comes first, then karyorrhexis (fragments), then karyolysis (the nucleus fades away)."},
 {q:"A pale, wedge-shaped infarct in the kidney shows which necrosis?",o:["Coagulative","Liquefactive","Caseous","Fibrinoid"],e:"Ischemia anywhere but the brain causes coagulative necrosis: proteins set, ghost cells keep their outline."},
 {q:"Three weeks after a stroke, the dead brain tissue has become a fluid-filled cyst. Why?",o:["Microglial enzymes digest the tissue (liquefactive necrosis)","Proteins coagulate (coagulative necrosis)","Granulomas form (caseous necrosis)","Calcium deposits in normal tissue"],e:"The brain is the exception to coagulative necrosis: enzymes from microglia liquefy the dead tissue."},
 {q:"A hemorrhagic (red) infarct is most typical of which organ?",o:["Lung","Heart","Kidney","Spleen"],e:"Red infarcts need blood returning plus loose tissue: lung (dual blood supply), small bowel, or reperfused tissue."},
 {q:"A lung granuloma with a soft, white, cheese-like centre suggests:",o:["Tuberculosis or a systemic fungal infection","Acute pancreatitis","Malignant hypertension","Brain abscess"],e:"Caseous necrosis forms in granulomas of TB and fungi such as histoplasmosis."},
 {q:"Chalky white spots in the fat around an inflamed pancreas are due to:",o:["Saponification (fat necrosis)","Metastatic calcification","Karyolysis","Apoptosis"],e:"Lipase frees fatty acids that bind calcium, a dystrophic calcification on dead fat with normal blood calcium."},
 {q:"Psammoma bodies in papillary thyroid cancer are an example of:",o:["Dystrophic calcification","Metastatic calcification","Fibrinoid necrosis","Caseous necrosis"],e:"Dystrophic calcification settles on dead or damaged tissue while serum calcium stays normal."},
 {q:"Overexpression of BCL-2 from t(14;18) causes which tumor?",o:["Follicular lymphoma","Burkitt lymphoma","Mantle cell lymphoma","Chronic myeloid leukemia"],e:"BCL-2 keeps cytochrome c locked in the mitochondria, so the intrinsic apoptosis pathway cannot fire and cells refuse to die."},
 {q:"A child has huge lymph nodes and autoimmune disease from a Fas defect. Diagnosis?",o:["Autoimmune lymphoproliferative syndrome (ALPS)","Follicular lymphoma","DiGeorge syndrome","Severe combined immunodeficiency"],e:"Fas–FasL (extrinsic pathway) removes self-reactive lymphocytes. Without it they pile up and attack the body."}];
MP.vids=[
 {id:"rr1-endocrine",series:"Rapid Review",title:"Endocrine: 10 most asked",sub:"Neura quizzes Sami. Can you beat 9/10?",file:"videos/mp-rr1-endocrine.mp4",poster:"videos/mp-rr1-endocrine.jpg",mins:1.3,quiz:ENDO},
 {id:"dd1-endocrine",series:"Deep Dive",title:"Endocrine: the mechanisms",sub:"Why the labs look the way they do, step by step",file:"videos/mp-dd1-endocrine.mp4",poster:"videos/mp-dd1-endocrine.jpg",mins:5.2,quiz:ENDO},
 {id:"dd2-pituitary",series:"Deep Dive",title:"The pituitary: control centre",sub:"Every hormone, its target and what goes wrong",file:"videos/mp-dd2-pituitary.mp4",poster:"videos/mp-dd2-pituitary.jpg",mins:2.3,quiz:PIT},
 {id:"pa1-cell-death",series:"Pathology",title:"Cell death: necrosis and apoptosis",sub:"Six necrosis types, calcification and the three apoptosis pathways",file:"videos/mp-pa1-cell-death.mp4",poster:"videos/mp-pa1-cell-death.jpg",mins:12.9,wide:1,quiz:CD}];
const K="mp-vid-v1";let VS={};try{VS=JSON.parse(localStorage.getItem(K)||"{}")||{}}catch(e){}
const sv=()=>{try{localStorage.setItem(K,JSON.stringify(VS))}catch(e){}};
const byId=id=>MP.vids.find(v=>v.id===id);
let Q=null; // active quiz {id, order:[[optionOrder]], ans:{}}
function shuf(n,seed){const a=[...Array(n).keys()];let s=seed;for(let i=n-1;i>0;i--){s=(s*9301+49297)%233280;const j=Math.floor(s/233280*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function list(){
 const groups=["Rapid Review","Deep Dive","Pathology"];
 return `<div class="wrap"><section class="hero"><span class="tag">MedPath videos</span><h1 style="margin-top:10px">Video library</h1><p>Short animated lessons with Neura. Watch the Rapid Review for speed, the Deep Dive for the mechanism, then take the quiz.</p>
 <div class="next" style="justify-content:flex-start;margin-top:14px"><button class="btn ghost" data-vhome="1">← Back to courses</button></div></section>
 ${groups.map(g=>`<section class="lvl"><div class="lvlh"><span class="tag">${g}</span><h2>${g==="Deep Dive"?"How it works":g==="Pathology"?"Full pathology lessons":"Test yourself fast"}</h2></div>
 ${MP.vids.filter(v=>v.series===g).map(v=>{const b=VS[v.id];return `<div class="unit" style="display:flex;gap:14px;align-items:center;cursor:pointer" data-vopen="${v.id}" role="button" tabindex="0">
  <img src="${v.poster}" alt="" style="width:${v.wide?150:84}px;height:${v.wide?84:150}px;object-fit:cover;border-radius:10px;flex:none">
  <div style="min-width:0"><h3 style="margin:0 0 4px">${v.title}</h3><p style="margin:0;color:var(--mute);font-size:14px">${v.sub}</p>
  <small style="color:var(--mute);font-size:13px">${Math.round(v.mins*10)/10} min · ${v.quiz.length}-question quiz${b!=null?` · best ${b}/${v.quiz.length}`:""}${VS["w_"+v.id]?" · watched ✓":""}</small></div></div>`}).join("")}</section>`).join("")}
 <p class="note">Videos are original MedPath animations for study. Check clinical decisions against current guidelines.</p></div>`}
function page(id){const v=byId(id);if(!v)return list();
 if(!Q||Q.id!==id)Q={id,order:v.quiz.map((q,i)=>shuf(q.o.length,i*7+id.length)),ans:{},done:false};
 const qs=v.quiz.map((q,i)=>{const a=Q.ans[i],ord=Q.order[i];return `<div class="unit" style="margin-bottom:10px"><p style="font-weight:600;margin:0 0 8px">${i+1}. ${q.q}</p>
  ${ord.map(o=>{let st="";if(a!=null){if(o===0)st="background:var(--oks);border-color:var(--ok)";else if(o===a)st="background:var(--accs);border-color:var(--acc)"}
   return `<button class="btn ghost" style="display:block;width:100%;text-align:left;margin:6px 0;${st}" data-vq="${i}" data-vo="${o}" ${a!=null?"disabled":""}>${q.o[o]}</button>`}).join("")}
  ${a!=null?`<p style="margin:8px 0 0;font-size:14px"><b style="color:${a===0?"var(--ok)":"var(--acc)"}">${a===0?"Correct.":"Not quite."}</b> ${q.e}</p>`:""}</div>`}).join("");
 const n=Object.keys(Q.ans).length,sc=Object.values(Q.ans).filter(x=>x===0).length;
 return `<div class="wrap"><div class="next" style="justify-content:flex-start;margin:10px 0"><button class="btn ghost" data-go="videos">← All videos</button></div>
 <section class="hero"><span class="tag">${v.series}</span><h1 style="margin-top:10px">${v.title}</h1><p>${v.sub}</p>
 <video src="${v.file}" poster="${v.poster}" controls playsinline preload="metadata" style="width:100%;max-width:${v.wide?960:420}px;display:block;margin:14px auto 0;border-radius:14px;background:#000" data-vwatch="${v.id}"></video></section>
 <section class="lvl"><div class="lvlh"><span class="tag">Quiz</span><h2>Now beat the video: ${n}/${v.quiz.length} answered · ${sc} correct</h2></div>${qs}
 ${n===v.quiz.length?`<div class="unit"><h3 style="margin:0">Your score: ${sc}/${v.quiz.length}</h3><p style="color:var(--mute);margin:6px 0 10px">${sc>=9?"Excellent, you beat Sami!":sc>=7?"Good work. Rewatch the Deep Dive for the ones you missed.":"Watch the Deep Dive, then try again."}</p><button class="btn" data-vreset="${v.id}">Try again</button></div>`:""}</section></div>`}
MP.vidPage=function(h){const app=document.getElementById("app");app.innerHTML=h.startsWith("vid-")?page(h.slice(4)):list();
 const vid=app.querySelector("video[data-vwatch]");if(vid)vid.addEventListener("ended",()=>{VS["w_"+vid.dataset.vwatch]=1;sv()})};
document.addEventListener("click",e=>{const t=e.target.closest("[data-vopen],[data-vq],[data-vreset],[data-vhome]");if(!t)return;const d=t.dataset;
 if(d.vhome){location.hash="";return}
 if(d.vopen){Q=null;location.hash="vid-"+d.vopen;return}
 if(d.vreset){Q=null;MP.vidPage("vid-"+d.vreset);window.scrollTo(0,0);return}
 if(d.vq!=null&&Q){const i=+d.vq;if(Q.ans[i]!=null)return;Q.ans[i]=+d.vo;const v=byId(Q.id);
  if(Object.keys(Q.ans).length===v.quiz.length){const sc=Object.values(Q.ans).filter(x=>x===0).length;if(VS[v.id]==null||sc>VS[v.id])VS[v.id]=sc;sv()}
  const y=window.scrollY;MP.vidPage("vid-"+Q.id);window.scrollTo(0,y)}});
document.addEventListener("keydown",e=>{if(e.key==="Enter"){const t=e.target.closest&&e.target.closest("[data-vopen]");if(t){Q=null;location.hash="vid-"+t.dataset.vopen}}});
})();
