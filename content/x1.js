/* Unit 1 extras: Cell and membrane physiology */
const FLUIDS_SCENE={css:`
.sc-fluids text{font:600 11px Inter,sans-serif;fill:var(--ink)}
.sc-fluids .sm{font-size:9.5px;font-weight:500;fill:var(--mute)}
.sc-fluids .box{fill:none;stroke:var(--line);stroke-width:2}
.sc-fluids .wat{fill:#60a5fa;opacity:.32;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(1);transition:transform 1.2s ease}
.sc-fluids .cell{fill:#93c5fd;fill-opacity:.35;stroke:#2563eb;stroke-width:1.5;transform-box:fill-box;transform-origin:center;transition:transform 1.2s ease}
.sc-fluids .wall{stroke:#2563eb;stroke-width:2;stroke-dasharray:4 4}
.sc-fluids .mem{stroke:#7c3aed;stroke-width:2.5;stroke-dasharray:10 3}
.sc-fluids .drop{fill:#2563eb;opacity:0}
.sc-fluids .gain,.sc-fluids .o2,.sc-fluids .o3{opacity:0;transition:opacity .6s}
.sc-fluids .o1{transition:opacity .6s}
.sc-fluids .gain{fill:#1d4ed8;font-weight:700}
.sc-fluids .glassw{fill:#60a5fa;opacity:.55;transform-box:fill-box;transform-origin:50% 100%;transition:transform 1.4s ease}
.sc-fluids .urine{fill:#fde68a;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(0);transition:transform 1.6s ease}
.sc-fluids .adh{fill:var(--acc);transform-box:fill-box;transform-origin:0 50%;transition:transform 1.2s ease}
.sc-fluids .hl{fill:none;stroke:var(--acc);stroke-width:3;opacity:0;transition:opacity .4s}
.sc-fluids .brain{fill:#f9a8d4;stroke:#be185d;stroke-width:1.5;transform-box:fill-box;transform-origin:center}
@keyframes fl-a{0%{opacity:0;transform:translate(0,0)}15%,80%{opacity:1}100%{opacity:0;transform:translate(14px,118px)}}
@keyframes fl-b{0%{opacity:0;transform:translate(0,0)}15%,80%{opacity:1}100%{opacity:0;transform:translate(82px,0)}}
@keyframes fl-c{0%{opacity:0;transform:translate(0,0)}15%,80%{opacity:1}100%{opacity:0;transform:translate(96px,0)}}
@keyframes fl-d{0%{opacity:0;transform:translate(0,0)}15%,80%{opacity:1}100%{opacity:0;transform:translate(172px,-104px)}}
@keyframes fl-p{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
.sc-fluids.s0 .da .drop{animation:fl-a 1.8s linear infinite}
.sc-fluids.s1 .db .drop,.sc-fluids.s3 .db .drop{animation:fl-b 1.8s linear infinite}
.sc-fluids.s2 .dc .drop,.sc-fluids.s3 .dc .drop{animation:fl-c 1.8s linear infinite}
.sc-fluids.s6 .dd .drop{animation:fl-d 2s linear infinite}
.sc-fluids .drop:nth-child(2){animation-delay:.6s!important}.sc-fluids .drop:nth-child(3){animation-delay:1.2s!important}
.sc-fluids.g0 .glassw{transform:scaleY(.08)}
.sc-fluids.g0:not(.g1) .pl{transform:scaleY(1.22)}
.sc-fluids.g1:not(.g2) .pl{transform:scaleY(1.1)}.sc-fluids.g1:not(.g2) .it{transform:scaleY(1.05)}
.sc-fluids.g2 .pl,.sc-fluids.g2 .it{transform:scaleY(1.04)}.sc-fluids.g2 .cell{transform:scale(1.1)}
.sc-fluids.g1 .o1{opacity:0}.sc-fluids.g1 .o2{opacity:1}
.sc-fluids.g3 .gain{opacity:1}
.sc-fluids.s4 .hl{opacity:1}
.sc-fluids.g5 .adh{transform:scaleX(.15)}
.sc-fluids.s5 .brain{animation:fl-p 1s ease-in-out infinite}
.sc-fluids.g6 .urine{transform:scaleY(1)}
.sc-fluids.g6 .pl,.sc-fluids.g6 .it{transform:scaleY(1)}.sc-fluids.g6 .cell{transform:scale(1)}
.sc-fluids.g6 .o2{opacity:0}.sc-fluids.g6 .o3{opacity:1}.sc-fluids.g6 .gain{opacity:0}
`,svg:`<svg viewBox="0 0 360 290" role="img" aria-label="Animated diagram of water moving from the gut into plasma, interstitial fluid and cells, then out in urine">
<text x="40" y="12" text-anchor="middle">You drink</text>
<path d="M24 18 L56 18 L52 74 L28 74 Z" class="box"/>
<rect class="glassw" x="27" y="24" width="26" height="49" rx="2"/>
<text x="40" y="86" text-anchor="middle" class="sm">1 L water</text>
<text x="130" y="30" text-anchor="middle">Body osmolality</text>
<text class="o1" x="130" y="48" text-anchor="middle" style="font-size:15px">285</text>
<text class="o2" x="130" y="48" text-anchor="middle" style="font-size:15px;fill:#2563eb">↓ 280</text>
<text class="o3" x="130" y="48" text-anchor="middle" style="font-size:15px;fill:#15803d">285 ✓</text>
<text x="130" y="62" text-anchor="middle" class="sm">mOsm/kg</text>
<text x="222" y="12" text-anchor="middle">Urine</text>
<path d="M206 18 L238 18 L235 66 L209 66 Z" class="box"/>
<rect class="urine" x="209" y="22" width="26" height="43" rx="2"/>
<ellipse class="brain" cx="296" cy="30" rx="22" ry="15"/>
<text x="296" y="34" text-anchor="middle" style="font-size:9px">brain</text>
<text x="262" y="66" class="sm">ADH</text>
<rect x="284" y="58" width="56" height="10" rx="5" fill="var(--soft)"/>
<rect class="adh" x="284" y="58" width="56" height="10" rx="5"/>
<rect class="box" x="14" y="104" width="72" height="140" rx="10"/>
<rect class="wat pl" x="16" y="150" width="68" height="92" rx="8"/>
<rect class="box" x="96" y="104" width="100" height="140" rx="10"/>
<rect class="wat it" x="98" y="150" width="96" height="92" rx="8"/>
<rect class="box" x="206" y="104" width="140" height="140" rx="10"/>
<ellipse class="cell" cx="240" cy="148" rx="26" ry="22"/><ellipse class="cell" cx="308" cy="148" rx="26" ry="22"/>
<ellipse class="cell" cx="240" cy="204" rx="26" ry="22"/><ellipse class="cell" cx="308" cy="204" rx="26" ry="22"/>
<line class="wall" x1="91" y1="108" x2="91" y2="240"/><line class="mem" x1="201" y1="108" x2="201" y2="240"/>
<rect class="hl" x="12" y="102" width="76" height="144" rx="12"/>
<text x="50" y="98" text-anchor="middle" class="gain">+83 mL</text>
<text x="146" y="98" text-anchor="middle" class="gain">+250 mL</text>
<text x="276" y="98" text-anchor="middle" class="gain">+667 mL</text>
<text x="50" y="260" text-anchor="middle">Plasma</text><text x="50" y="273" text-anchor="middle" class="sm">3.5 L</text>
<text x="146" y="260" text-anchor="middle">Interstitial</text><text x="146" y="273" text-anchor="middle" class="sm">10.5 L</text>
<text x="276" y="260" text-anchor="middle">Inside cells (ICF)</text><text x="276" y="273" text-anchor="middle" class="sm">28 L</text>
<text x="91" y="287" text-anchor="middle" class="sm" style="font-size:8.5px">capillary wall</text>
<text x="201" y="287" text-anchor="middle" class="sm" style="font-size:8.5px">cell membrane</text>
<g class="da"><circle class="drop" cx="36" cy="60" r="4.5"/><circle class="drop" cx="42" cy="56" r="4.5"/><circle class="drop" cx="38" cy="64" r="4.5"/></g>
<g class="db"><circle class="drop" cx="60" cy="170" r="4.5"/><circle class="drop" cx="62" cy="195" r="4.5"/><circle class="drop" cx="58" cy="220" r="4.5"/></g>
<g class="dc"><circle class="drop" cx="166" cy="150" r="4.5"/><circle class="drop" cx="168" cy="176" r="4.5"/><circle class="drop" cx="164" cy="204" r="4.5"/></g>
<g class="dd"><circle class="drop" cx="40" cy="160" r="4.5"/><circle class="drop" cx="46" cy="180" r="4.5"/><circle class="drop" cx="44" cy="200" r="4.5"/></g>
</svg>`};

MP.x("fluids",{
flow:{t:"What happens to the compartments when you drink 1 L of pure water",scene:FLUIDS_SCENE,s:[
["Water absorbed into plasma","1 L of electrolyte-free water enters the plasma from the gut. Plasma osmolarity starts to fall."],
["ECF osmolarity falls","Plasma and interstitial fluid mix freely, so the whole ECF becomes slightly hypotonic compared with cells."],
["Water moves into cells","Water follows the osmotic gradient into the ICF until osmolarity is equal on both sides of the membrane."],
["Water spreads 2/3 : 1/3","Because water distributes in proportion to compartment size, about 667 mL ends up inside cells and 333 mL stays in the ECF."],
["Only ~83 mL stays in plasma","Plasma is 1/4 of the ECF, so only about 83 mL of the litre remains in the circulation. That is why free water is a poor volume expander."],
["Osmoreceptors sense the drop","Hypothalamic osmoreceptors detect the lower osmolarity and ADH secretion falls."],
["Dilute urine restores balance","Without ADH the collecting duct stays impermeable to water, and the kidney excretes the excess as dilute urine within a few hours."]]},
quiz:[
{q:"A 60-kg woman has a total body water of about:",o:["24 L","36 L","42 L","12 L"],a:1,e:"TBW ≈ 60% of body weight: 0.6 × 60 = 36 L. (Women and older adults often run closer to 50–55%, but 60% is the standard teaching value.)"},
{q:"Which IV fluid expands the plasma volume most per litre infused?",o:["5% dextrose in water","0.45% saline","0.9% saline","Free water by mouth"],a:2,e:"Isotonic saline stays in the ECF, so 1/4 of it (≈250 mL) remains in plasma. D5W behaves like free water once the glucose is metabolized and spreads across all compartments."},
{q:"A patient loses 2 L of isotonic fluid from diarrhea. What happens to ICF volume?",o:["Increases","Decreases","Stays about the same","Doubles"],a:2,e:"Isotonic loss lowers ECF volume without changing osmolarity, so there is no osmotic force to move water out of cells."},
{q:"The marker that measures total body water is:",o:["Inulin","Evans blue","Deuterium oxide (D₂O)","Mannitol"],a:2,e:"D₂O and tritiated water cross every membrane and spread through all body water. Inulin and mannitol stay in the ECF; Evans blue binds albumin and stays in plasma."},
{q:"Na⁺ 130 mEq/L, glucose 90 mg/dL, BUN 14 mg/dL. Calculated plasma osmolality is about:",o:["270 mOsm/kg","285 mOsm/kg","295 mOsm/kg","300 mOsm/kg"],a:0,e:"2 × 130 + 90/18 + 14/2.8 = 260 + 5 + 5 = 270 mOsm/kg — hypo-osmolar."},
{q:"A patient with SIADH retains free water. Compared with normal, ICF volume is:",o:["Decreased","Unchanged","Increased","Unpredictable"],a:2,e:"Water gain lowers osmolarity; water moves into cells, so both ECF and ICF expand. This is why severe hyponatremia causes cerebral edema."},
{q:"Which statement about the interstitial fluid is correct?",o:["It is about 1/4 of the ECF","It has a much higher protein concentration than plasma","It is about 3/4 of the ECF and is low in protein","It is part of the intracellular compartment"],a:2,e:"Interstitial fluid is 3/4 of the ECF. It is essentially an ultrafiltrate of plasma, so its electrolytes match plasma but protein is low."}],
cases:[
{stem:`A 72-year-old woman is admitted with confusion and a seizure. She started hydrochlorothiazide 3 weeks ago for hypertension and has been drinking "lots of water to stay healthy." Blood pressure is 128/76 mm Hg; she has no edema and her mucous membranes are moist.

Serum:
  Na⁺ 116 mEq/L
  K⁺ 3.2 mEq/L
  Glucose 92 mg/dL
  BUN 10 mg/dL
Urine osmolality 340 mOsm/kg

Hypertonic (3%) saline is started.`,q:"Which change in her body fluid compartments explains her neurologic symptoms?",
o:["Expanded ICF volume causing brain cell swelling","Contracted ICF volume causing brain cell shrinkage","Contracted ECF volume causing cerebral hypoperfusion","Increased plasma oncotic pressure pulling water out of neurons","Hypokalemia hyperpolarizing cortical neurons"],a:0,
why:["Correct. Plasma osmolality is about 2 × 116 + 5 + 4 ≈ 241 mOsm/kg. Water moves into cells, brain cells swell inside the rigid skull, and she develops confusion and seizures.","Cell shrinkage happens with hypernatremia, the opposite problem.","She is clinically euvolemic with normal blood pressure; hypoperfusion does not explain the picture.","Oncotic pressure is set by proteins and is not the issue here; the gradient is from low Na⁺.","Mild hypokalemia causes weakness and arrhythmia risk, not seizures and confusion."],
take:"Serum Na⁺ is a window on ICF volume. Low Na⁺ = swollen cells; in the brain that means headache, confusion and seizures."},
{stem:`A 24-year-old man is brought in after a 6-hour hike in desert heat with little water. He sweated heavily throughout. He is thirsty and lightheaded. Pulse is 112/min and blood pressure 104/66 mm Hg. Mucous membranes are dry.

Serum Na⁺ 152 mEq/L. Urine is dark with osmolality 1,050 mOsm/kg.`,q:"Compared with before the hike, which set of changes best describes his compartments?",
o:["ECF ↓, ICF ↓, osmolality ↑","ECF ↓, ICF unchanged, osmolality unchanged","ECF ↑, ICF ↓, osmolality ↑","ECF ↓, ICF ↑, osmolality ↓","ECF unchanged, ICF ↓, osmolality ↓"],a:0,
why:["Correct. Sweat is hypotonic, so he lost more water than salt. ECF shrinks, ECF osmolality rises, and water leaves cells, shrinking the ICF too.","This describes isotonic loss such as diarrhea or hemorrhage.","This is high salt intake (hypertonic gain).","This pattern is salt loss, as in adrenal insufficiency.","Osmolality is clearly increased (Na⁺ 152)."],
take:"Hypotonic fluid loss (sweat, diabetes insipidus) shrinks both compartments and raises osmolality; his concentrated urine shows ADH is working."}]
});

MP.x("transport",{
flow:{t:"Secondary active transport: how SGLT1 uses the Na⁺/K⁺ pump",s:[
["Na⁺/K⁺-ATPase runs","On the basolateral side, each ATP pumps 3 Na⁺ out and 2 K⁺ in, keeping intracellular Na⁺ low (~12 mEq/L)."],
["Na⁺ gradient is stored energy","Luminal Na⁺ (~140) is far higher than cell Na⁺, and the cell interior is negative, so Na⁺ 'wants' to enter."],
["SGLT1 binds Na⁺ and glucose","On the apical membrane, SGLT1 binds 2 Na⁺ and 1 glucose from the lumen."],
["Na⁺ moves downhill, glucose uphill","As Na⁺ enters down its gradient, the carrier drags glucose in against its gradient. No ATP is used directly — this is secondary active transport."],
["Glucose leaves by GLUT2","Glucose builds up inside the cell and exits across the basolateral membrane by facilitated diffusion through GLUT2."],
["Water follows","The absorbed solute pulls water with it. This is why oral rehydration solution contains both sodium and glucose."]]},
quiz:[
{q:"Which transporter uses ATP directly?",o:["SGLT1","Na⁺/Ca²⁺ exchanger","H⁺/K⁺-ATPase","GLUT4"],a:2,e:"ATPases (Na⁺/K⁺, H⁺/K⁺, Ca²⁺) are primary active transport. SGLT1 and NCX use the Na⁺ gradient (secondary). GLUT4 is facilitated diffusion."},
{q:"When a carrier is saturated, adding more substrate:",o:["Increases transport proportionally","Does not increase transport further (Tm reached)","Reverses the direction of transport","Converts transport to simple diffusion"],a:1,e:"Carriers have a transport maximum (Tm). Glucosuria in diabetes happens when filtered glucose exceeds the SGLT Tm in the proximal tubule."},
{q:"According to Fick's law, diffusion increases with:",o:["Greater membrane thickness","Larger surface area","Lower concentration gradient","Larger molecular size"],a:1,e:"Flux ∝ (area × permeability × concentration difference) / thickness. Lipid-soluble, small molecules diffuse fastest."},
{q:"A red cell is placed in a solution of 150 mM urea. What happens?",o:["Nothing — urea is isosmotic","It shrinks permanently","It swells and lyses","It shrinks and then returns to normal"],a:2,e:"300 mOsm/L urea is isosmotic but hypotonic: urea enters cells freely, water follows, and the cell swells and bursts. Tonicity depends on effective (non-penetrating) osmoles."},
{q:"The Na⁺/Ca²⁺ exchanger in cardiac myocytes normally moves:",o:["3 Na⁺ in, 1 Ca²⁺ out","1 Na⁺ in, 3 Ca²⁺ out","2 Na⁺ out, 1 Ca²⁺ in","Na⁺ and Ca²⁺ both out"],a:0,e:"NCX is an antiporter: 3 Na⁺ enter down their gradient while 1 Ca²⁺ is pushed out. Digoxin blunts the Na⁺ gradient, so less Ca²⁺ leaves."},
{q:"Cystic fibrosis results from a defect in:",o:["A ligand-gated Na⁺ channel","An ATP-gated Cl⁻ channel (CFTR)","A Na⁺-K⁺-2Cl⁻ cotransporter","A K⁺ leak channel"],a:1,e:"CFTR is an ABC-family Cl⁻ channel opened by ATP binding and PKA phosphorylation. Loss of function thickens secretions; in sweat glands it causes high sweat Cl⁻."},
{q:"Insulin increases glucose uptake into adipose tissue by:",o:["Increasing SGLT1 expression","Moving GLUT4 transporters to the cell membrane","Activating the Na⁺/K⁺-ATPase only","Opening glucose-gated ion channels"],a:1,e:"Insulin triggers translocation of stored GLUT4 vesicles to the plasma membrane of muscle and fat — still facilitated diffusion, just more carriers."}],
cases:[
{stem:`A 2-year-old boy is brought to a rural clinic with 2 days of profuse watery diarrhea after an outbreak of cholera in his village. He is irritable and drinks eagerly. Pulse is 140/min, capillary refill 3 seconds, and his eyes are sunken. IV access cannot be obtained.

The nurse prepares an oral rehydration solution containing sodium chloride, potassium, citrate and glucose.`,q:"Glucose is included mainly because it:",
o:["Is co-transported with Na⁺ by SGLT1, pulling Na⁺ and water into enterocytes","Provides ATP to restore the Na⁺/K⁺-ATPase that cholera toxin inhibits","Blocks the CFTR channel that cholera toxin opens","Raises plasma osmolality to pull water into blood vessels","Stimulates insulin, which drives K⁺ into cells"],a:0,
why:["Correct. Cholera toxin raises cAMP and drives Cl⁻ secretion, but it leaves SGLT1 intact. Na⁺–glucose co-transport keeps absorbing Na⁺, and water follows osmotically.","Cholera toxin does not inhibit the Na⁺/K⁺ pump; it activates adenylyl cyclase via Gs.","Glucose has no effect on CFTR.","The goal is absorption across the gut, not an osmotic shift in plasma.","Insulin effects on K⁺ are not the purpose of ORS glucose."],
take:"SGLT1 survives secretory diarrhea. Sodium plus glucose by mouth rehydrates millions of children with cholera each year."},
{stem:`A 54-year-old man with type 2 diabetes starts a new medication. At follow-up 3 months later his HbA1c has fallen from 8.6% to 7.4% and he has lost 3 kg. He reports two episodes of genital yeast infection. Urinalysis shows 4+ glucose; serum glucose at the visit is 132 mg/dL.`,q:"The drug most likely acts on which transporter?",
o:["SGLT2 in the proximal convoluted tubule","GLUT4 in skeletal muscle","SGLT1 in the small intestine","GLUT2 in pancreatic β cells","The Na⁺-K⁺-2Cl⁻ cotransporter in the thick ascending limb"],a:0,
why:["Correct. SGLT2 inhibitors (the '-gliflozins') block about 90% of proximal glucose reabsorption, lowering the renal threshold so glucose spills into urine even at near-normal plasma glucose. Glucosuria favors genital fungal infections.","Metformin and thiazolidinediones improve muscle glucose uptake but do not cause glucosuria at normal glucose.","SGLT1 inhibition would cause GI glucose malabsorption and diarrhea.","GLUT2 is the β-cell glucose sensor; blocking it would reduce insulin release.","NKCC2 blockers (loop diuretics) do not cause glucosuria."],
take:"Glucose reabsorption is carrier-mediated with a Tm. Block SGLT2 and glucose appears in urine at normal plasma levels."}]
});

MP.x("rmp",{
flow:{t:"How the resting membrane potential is built",s:[
["Na⁺/K⁺ pump sets the gradients","The pump keeps K⁺ high inside (~140) and Na⁺ high outside (~140). It also contributes a small direct −3 to −5 mV because it moves 3 positive charges out for every 2 in."],
["K⁺ leak channels are open","At rest the membrane is far more permeable to K⁺ than to Na⁺ (about 100 : 1 in nerve)."],
["K⁺ diffuses out","K⁺ leaves down its concentration gradient, carrying positive charge out and leaving unbalanced negative charge (proteins, phosphates) behind."],
["Electrical force builds","The inside becomes negative, and that negativity starts pulling K⁺ back in."],
["Equilibrium near E_K","The voltage settles where electrical and chemical forces nearly balance: E_K ≈ −90 mV."],
["Small Na⁺ leak pulls it up","A little Na⁺ leaks in, so the actual RMP (≈ −70 mV in neurons, −90 mV in muscle) sits slightly above E_K — exactly what the GHK equation predicts."]]},
quiz:[
{q:"The equilibrium potential of an ion is the voltage at which:",o:["The Na⁺/K⁺ pump stops","Net diffusion of that ion is zero because electrical and chemical forces balance","All channels for that ion are closed","The membrane is depolarized to threshold"],a:1,e:"At E_ion, the electrical gradient exactly opposes the concentration gradient, so there is no net flux even though channels are open."},
{q:"Which ion has an equilibrium potential of about +65 mV?",o:["K⁺","Cl⁻","Na⁺","Ca²⁺"],a:2,e:"E_Na ≈ +65 mV (Na⁺ 140 out, ~12 in). E_K ≈ −90, E_Cl ≈ −70 to −90, E_Ca ≈ +120 mV."},
{q:"If the membrane suddenly became permeable only to Na⁺, the membrane potential would move toward:",o:["−90 mV","0 mV","+65 mV","−70 mV"],a:2,e:"The membrane potential always moves toward the equilibrium potential of the most permeable ion — this is what happens during the AP upstroke."},
{q:"Digoxin toxicity raises serum K⁺ mainly by:",o:["Increasing K⁺ intake","Inhibiting the Na⁺/K⁺-ATPase so K⁺ is not pumped back into cells","Opening K⁺ channels in the kidney","Causing metabolic alkalosis"],a:1,e:"Pump inhibition leaves more K⁺ outside cells. Hyperkalemia is a marker of severe digoxin toxicity."},
{q:"Hypokalemia makes the resting membrane potential:",o:["More negative (hyperpolarized)","Less negative (depolarized)","Unchanged","Positive"],a:0,e:"Lower outside K⁺ widens the K⁺ gradient, so E_K and RMP become more negative. Cells are harder to excite, causing weakness."},
{q:"The Nernst equation for K⁺ uses which constant for a monovalent ion at body temperature?",o:["−61.5 mV × log([in]/[out])","+122 mV × log([in]/[out])","−30 mV × log([out]/[in])","−2.3 mV × ln([in]/[out])"],a:0,e:"E = −61.5/z × log(Ci/Co). For K⁺: −61.5 × log(140/4) ≈ −95 mV. For divalent Ca²⁺, the factor is halved."},
{q:"In a typical neuron, the membrane at rest is about how many times more permeable to K⁺ than Na⁺?",o:["1×","10×","100×","10,000×"],a:2,e:"pK : pNa ≈ 100 : 1 in neurons (closer to 1 : 0.01). This is why RMP lies close to E_K."}],
cases:[
{stem:`A 45-year-old woman is admitted with 3 days of muscle weakness after starting a diuretic. She can barely lift her arms. Deep tendon reflexes are reduced.

Serum:
  K⁺ 2.1 mEq/L
  Na⁺ 138 mEq/L
  HCO₃⁻ 32 mEq/L
ECG: flattened T waves and prominent U waves.`,q:"How does her potassium level change skeletal muscle membrane function?",
o:["The resting potential becomes more negative, moving it further from threshold","The resting potential becomes less negative, inactivating Na⁺ channels","Na⁺ equilibrium potential falls, reducing the action potential height","Ca²⁺ release from the SR is directly blocked","Acetylcholine release at the NMJ stops"],a:0,
why:["Correct. Low extracellular K⁺ hyperpolarizes the cell (E_K more negative). A bigger stimulus is needed to reach threshold, so muscles are weak.","Depolarization with Na⁺ channel inactivation is the mechanism of weakness in severe hyperkalemia.","E_Na depends on Na⁺ concentrations, which are normal.","SR Ca²⁺ release is not directly affected by plasma K⁺.","ACh release depends on presynaptic Ca²⁺, not K⁺."],
take:"Hypokalemia hyperpolarizes; hyperkalemia depolarizes. Both can cause weakness, by opposite mechanisms."},
{stem:`A 30-year-old man with frequent episodes of sudden paralysis comes in after waking unable to move his legs following a high-carbohydrate dinner the night before. Between attacks he is well. His thyroid is enlarged; he is tremulous with a pulse of 118/min.

Serum K⁺ 1.9 mEq/L during the attack; TSH < 0.01 mU/L; free T4 elevated.`,q:"What causes the low potassium during his attacks?",
o:["Insulin and thyroid hormone increase Na⁺/K⁺-ATPase activity, shifting K⁺ into cells","Renal K⁺ wasting from aldosterone excess","Gastrointestinal loss of K⁺","Inhibition of the Na⁺/K⁺-ATPase by thyroid hormone","Acidosis pushing K⁺ into cells"],a:0,
why:["Correct. Thyrotoxic periodic paralysis: thyroid hormone increases pump numbers and β-adrenergic tone; a carbohydrate load adds insulin. K⁺ moves into cells abruptly, total body K⁺ is normal.","Renal wasting would cause persistent hypokalemia, not episodes.","There is no vomiting or diarrhea.","Thyroid hormone increases, not inhibits, the pump.","Acidosis shifts K⁺ out of cells."],
take:"Insulin, β₂ agonists and thyroid hormone all stimulate the Na⁺/K⁺-ATPase and shift K⁺ into cells."}]
});

MP.x("ap",{
curve:{t:"A nerve action potential, phase by phase",x:"Time (ms)",y:"Membrane potential (mV)",xr:[0,5],yr:[-100,50],xt:[0,1,2,3,4,5],yt:[-90,-70,-55,0,30],
pts:[[0,-70],[0.5,-70],[0.85,-62],[1.05,-55],[1.25,-10],[1.42,30],[1.55,33],[1.75,10],[2.05,-40],[2.35,-75],[2.65,-88],[3.2,-84],[4,-74],[5,-70]],
m:[[1,"Resting −70 mV","K⁺ leak channels dominate; the membrane sits near E_K."],
[3,"Threshold −55 mV","A stimulus depolarizes the cell to threshold. Voltage-gated Na⁺ channels start opening, triggering positive feedback."],
[5,"Upstroke to +30 mV","Massive Na⁺ influx drives the membrane toward E_Na (+65 mV). Na⁺ channel inactivation (h gate) begins at the peak."],
[8,"Repolarization","Na⁺ channels are inactivated and delayed-rectifier K⁺ channels open; K⁺ leaves the cell."],
[10,"Hyperpolarization −88 mV","K⁺ channels close slowly, so the membrane overshoots toward E_K — the relative refractory period."],
[13,"Back to rest","K⁺ channels close, h gates reset, and the Na⁺/K⁺ pump maintains gradients."]]},
flow:{t:"Saltatory conduction along a myelinated axon",s:[
["AP fires at a node of Ranvier","Na⁺ channels are concentrated at the nodes. An AP at node 1 creates a strong inward current."],
["Current spreads under the myelin","Myelin raises membrane resistance and lowers capacitance, so current flows down the axon with little leak."],
["Next node reaches threshold","The spreading current depolarizes node 2 to threshold almost instantly."],
["AP regenerates at node 2","A new full-size AP fires; the signal 'jumps' node to node."],
["Refractory nodes stop backflow","The previous node is refractory (Na⁺ channels inactivated), so the impulse only travels forward."],
["Demyelination slows or blocks it","In multiple sclerosis or Guillain-Barré, current leaks through the bare membrane and may fail to reach threshold at the next node."]]},
quiz:[
{q:"During the relative refractory period, an action potential:",o:["Cannot be generated","Can be generated by a stronger-than-normal stimulus","Is generated spontaneously","Is larger than normal"],a:1,e:"Some Na⁺ channels have recovered but K⁺ conductance is still high, so a larger stimulus is needed."},
{q:"Tetrodotoxin (from puffer fish) blocks:",o:["Voltage-gated K⁺ channels","Voltage-gated Na⁺ channels","Acetylcholine receptors","Ca²⁺ channels"],a:1,e:"TTX and saxitoxin block voltage-gated Na⁺ channels from the outside, preventing action potentials — causing paralysis."},
{q:"Slow depolarization (as in hyperkalemia) can prevent action potentials because it:",o:["Inactivates Na⁺ channels (accommodation)","Opens too many K⁺ channels","Raises E_Na","Increases myelin resistance"],a:0,e:"Gradual depolarization closes h gates before enough Na⁺ channels open together — accommodation."},
{q:"Which fiber type conducts fastest?",o:["C fibers","Aδ fibers","Aα fibers","B fibers"],a:2,e:"Large, myelinated Aα fibers (motor to skeletal muscle, Ia afferents) conduct at 70–120 m/s. Unmyelinated C fibers conduct at 0.5–2 m/s."},
{q:"The action potential is described as 'all-or-none' because:",o:["Every stimulus produces an AP","Once threshold is reached, AP size does not depend on stimulus strength","APs can summate","Every neuron fires at the same rate"],a:1,e:"Stimulus intensity is coded by firing frequency, not amplitude."},
{q:"At the peak of the action potential, the membrane is closest to the equilibrium potential for:",o:["K⁺","Cl⁻","Na⁺","Ca²⁺"],a:2,e:"Na⁺ conductance is maximal at the peak, so the voltage approaches (but never reaches) E_Na."},
{q:"Length constant (λ) increases when:",o:["Axon diameter decreases","Membrane resistance increases","Internal resistance increases","Myelin is lost"],a:1,e:"λ = √(Rm/Ri). Higher membrane resistance (myelin) and lower internal resistance (wider axon) let current spread further."}],
cases:[
{stem:`A 29-year-old woman has 1 week of blurred, painful vision in her right eye. Two years ago she had numbness in her left leg that resolved over a month. She notices her symptoms worsen after a hot shower. On exam there is a right relative afferent pupillary defect and brisk reflexes in both legs.

MRI shows multiple periventricular white-matter lesions. Cerebrospinal fluid shows oligoclonal bands.`,q:"Why do her symptoms worsen with heat?",
o:["Heat speeds Na⁺ channel inactivation so the current at demyelinated segments fails to reach threshold","Heat increases myelin thickness, slowing conduction","Heat activates complement against myelin","Heat increases membrane capacitance of normal axons","Heat raises extracellular K⁺, hyperpolarizing axons"],a:0,
why:["Correct. In demyelinated axons the safety factor for conduction is already marginal. Higher temperature shortens the Na⁺ current, so conduction block appears (Uhthoff phenomenon).","Myelin does not thicken with heat.","Heat does not activate an immune attack acutely; symptoms reverse when she cools down.","Capacitance is a structural property; heat does not change it meaningfully.","Raised extracellular K⁺ would depolarize, not hyperpolarize."],
take:"Demyelination lowers the safety factor of conduction; small changes like heat can tip axons into conduction block."},
{stem:`A 40-year-old man arrives 2 hours after eating puffer fish at a restaurant. He has perioral tingling, numbness in his hands, slurred speech and progressive weakness. Respiratory rate is 26/min and shallow. He is fully alert.`,q:"The toxin he ingested acts by:",
o:["Blocking voltage-gated Na⁺ channels from the extracellular side","Blocking ACh release at the neuromuscular junction","Inhibiting acetylcholinesterase","Opening voltage-gated K⁺ channels","Blocking voltage-gated Ca²⁺ channels in the presynaptic terminal"],a:0,
why:["Correct. Tetrodotoxin blocks voltage-gated Na⁺ channels, preventing nerve and muscle action potentials. Treatment is supportive, including ventilation.","This is botulinum toxin, which takes 12–36 hours and causes descending paralysis with cranial nerve signs.","Organophosphates cause cholinergic excess (salivation, miosis, bradycardia).","No common toxin works this way.","Lambert-Eaton antibodies target presynaptic Ca²⁺ channels; onset is gradual."],
take:"Tetrodotoxin and saxitoxin block voltage-gated Na⁺ channels; ciguatoxin opens them. Both cause paresthesias."}]
});
