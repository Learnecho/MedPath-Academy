{
const L={};
L.fluids={title:"Body fluid compartments",mins:15,
found:`<h3>Where the water in your body lives</h3><p>About <b>60% of body weight is water</b> (total body water, TBW). In a 70-kg adult that is about 42 L. That water sits in two main compartments separated by cell membranes.</p>
<table><tr><th>Compartment</th><th>Share</th><th>70-kg adult</th></tr>
<tr><td>Intracellular fluid (ICF)</td><td>2/3 of TBW (~40% body weight)</td><td>~28 L</td></tr>
<tr><td>Extracellular fluid (ECF)</td><td>1/3 of TBW (~20% body weight)</td><td>~14 L</td></tr>
<tr><td>&nbsp;&nbsp;Interstitial fluid</td><td>3/4 of ECF</td><td>~10.5 L</td></tr>
<tr><td>&nbsp;&nbsp;Plasma</td><td>1/4 of ECF</td><td>~3.5 L</td></tr></table>
<div class="key"><b>Remember 60-40-20:</b> 60% total water, 40% inside cells, 20% outside cells.</div>
<h3>Different fluids, different ions</h3><p>The ECF is rich in <b>Na⁺, Cl⁻ and HCO₃⁻</b>. The ICF is rich in <b>K⁺, Mg²⁺, phosphates and proteins</b>. The Na⁺/K⁺ pump keeps it that way.</p>
<h3>Water follows solute</h3><p>Water crosses cell membranes freely and moves by <b>osmosis</b> until the osmolarity inside and outside cells is equal. Because Na⁺ is effectively locked in the ECF, the amount of Na⁺ decides how big the ECF is, and the Na⁺ <i>concentration</i> tells you whether cells swell or shrink.</p>`,
usmle:`<div class="hy"><h3>Plasma osmolality</h3><p>P<sub>osm</sub> ≈ 2[Na⁺] + glucose/18 + BUN/2.8 ≈ 285–295 mOsm/kg. Na⁺ is the main driver, so serum Na⁺ is a quick proxy for ICF volume: high Na⁺ means shrunken cells; low Na⁺ means swollen cells.</p>
<h3>Measuring compartments (indicator-dilution)</h3><table><tr><th>Compartment</th><th>Marker</th></tr><tr><td>TBW</td><td>Tritiated water, D₂O</td></tr><tr><td>ECF</td><td>Inulin, mannitol</td></tr><tr><td>Plasma</td><td>Evans blue, radio-iodinated albumin</td></tr><tr><td>Interstitial / ICF</td><td>Calculated: ECF − plasma; TBW − ECF</td></tr></table>
<h3>Volume shifts (Darrow-Yannet)</h3><table><tr><th>Event</th><th>ECF</th><th>ICF</th><th>Osm</th></tr>
<tr><td>Isotonic loss (diarrhea, hemorrhage)</td><td>↓</td><td>—</td><td>—</td></tr>
<tr><td>Isotonic saline infusion</td><td>↑</td><td>—</td><td>—</td></tr>
<tr><td>Hypotonic loss (sweating, diabetes insipidus)</td><td>↓</td><td>↓</td><td>↑</td></tr>
<tr><td>High-salt intake / hypertonic saline</td><td>↑</td><td>↓</td><td>↑</td></tr>
<tr><td>SIADH (water gain)</td><td>↑</td><td>↑</td><td>↓</td></tr>
<tr><td>Adrenal insufficiency (salt loss)</td><td>↓</td><td>↑</td><td>↓</td></tr></table>
<div class="key"><b>Rule:</b> ICF volume moves opposite to ECF osmolarity. Osm up means cells shrink; osm down means cells swell.</div></div>`,
quiz:[
{q:"A healthy 70-kg man has about how much extracellular fluid?",o:["42 L","28 L","14 L","3.5 L"],a:2,e:"ECF is 1/3 of TBW (20% of body weight): 0.2 × 70 = 14 L. 42 L is TBW, 28 L is ICF, 3.5 L is plasma."},
{q:"Which substance is used to measure ECF volume?",o:["Deuterium oxide (D₂O)","Inulin","Evans blue dye","Radio-iodinated albumin"],a:1,e:"Inulin crosses capillaries but not cell membranes, so it spreads through the whole ECF. D₂O measures TBW; Evans blue and labeled albumin stay in plasma."},
{q:"Which is the most abundant cation inside cells?",o:["Na⁺","Ca²⁺","K⁺","H⁺"],a:2,e:"K⁺ is the dominant intracellular cation (~140 mEq/L), maintained by the Na⁺/K⁺-ATPase."}],
cases:[{stem:`A 24-year-old man is brought to the emergency department after collapsing near the finish line of a summer marathon. The temperature was 35°C (95°F), and he reports drinking no fluids during the 4-hour race because he "didn't want to cramp." He feels dizzy and very thirsty. His pulse is 118/min and blood pressure is 98/62 mm Hg; there is an orthostatic drop. Mucous membranes are dry and skin turgor is reduced. Serum sodium is 153 mEq/L, and urine is concentrated.

Sweat is hypotonic compared with plasma.`,q:"Which set of changes best describes this patient's body fluid compartments compared with before the race?",
o:["ECF ↓, ICF ↓, osmolarity ↑","ECF ↓, ICF unchanged, osmolarity unchanged","ECF ↑, ICF ↓, osmolarity ↑","ECF ↑, ICF ↑, osmolarity ↓","ECF ↓, ICF ↑, osmolarity ↓"],a:0,
why:["Correct. Losing hypotonic sweat removes more water than salt. ECF shrinks and becomes hyperosmolar, so water leaves cells and the ICF shrinks too. The high sodium confirms it.","Isotonic loss, such as diarrhea or hemorrhage. Osmolarity would not change, but this patient's sodium is 153.","Hypertonic gain, such as eating a lot of salt or receiving hypertonic saline. His ECF is contracted, not expanded.","Hypotonic gain, as in SIADH. His sodium is high, not low.","Hypertonic loss, as in adrenal insufficiency. His osmolarity is high, not low."],
take:"Hypotonic fluid loss shrinks both compartments and raises osmolarity. Serum sodium tells you which way the cells went."}]};

L.transport={title:"Membrane transport",mins:15,
found:`<h3>The membrane is a gatekeeper</h3><p>The cell membrane is a lipid bilayer. Small, fat-soluble molecules pass through it easily. Ions, glucose and other polar molecules need a protein to help them across.</p>
<table><tr><th>Type</th><th>Energy?</th><th>Direction</th><th>Example</th></tr>
<tr><td>Simple diffusion</td><td>No</td><td>Downhill</td><td>O₂, CO₂, steroids</td></tr>
<tr><td>Facilitated diffusion</td><td>No</td><td>Downhill, uses a carrier</td><td>Glucose via GLUT</td></tr>
<tr><td>Primary active</td><td>ATP directly</td><td>Uphill</td><td>Na⁺/K⁺-ATPase, Ca²⁺-ATPase, H⁺/K⁺-ATPase</td></tr>
<tr><td>Secondary active</td><td>Uses the Na⁺ gradient</td><td>One substance uphill</td><td>SGLT (Na⁺–glucose), Na⁺/Ca²⁺ exchanger</td></tr></table>
<div class="key"><b>The Na⁺/K⁺-ATPase</b> pumps <b>3 Na⁺ out and 2 K⁺ in</b> for every ATP. The Na⁺ gradient it builds powers most secondary active transport.</div>
<h3>Cotransport and countertransport</h3><p>In <b>cotransport (symport)</b> both substances move the same way, such as Na⁺ and glucose entering gut and kidney cells. In <b>countertransport (antiport)</b> they move opposite ways, such as the Na⁺/Ca²⁺ exchanger, which lets 3 Na⁺ in to push 1 Ca²⁺ out.</p>`,
usmle:`<div class="hy"><h3>Fick's law of diffusion</h3><p>J = P × A × (C₁ − C₂). Flux rises with permeability, surface area and the concentration gradient. Permeability rises with lipid solubility and falls with molecular size and membrane thickness. That is why fibrosis (thick membrane) and emphysema (lost area) both impair lung diffusion.</p>
<h3>Carrier-mediated transport</h3><p>Shows <b>saturation</b> (transport maximum, T<sub>m</sub>), <b>stereospecificity</b> (D-glucose, not L-glucose) and <b>competition</b>. Glucosuria appears when filtered glucose exceeds the SGLT T<sub>m</sub> in the proximal tubule (plasma glucose ~200 mg/dL threshold).</p>
<h3>High-yield clinical links</h3><ul>
<li><b>Digoxin</b> inhibits Na⁺/K⁺-ATPase → ↑ intracellular Na⁺ → less Ca²⁺ extruded by the Na⁺/Ca²⁺ exchanger → ↑ intracellular Ca²⁺ → ↑ contractility. Hypokalemia increases digoxin binding and toxicity.</li>
<li><b>SGLT2 inhibitors</b> (empagliflozin, dapagliflozin) block proximal tubule glucose reabsorption → glucosuria.</li>
<li><b>Oral rehydration solution</b> works because SGLT1 still pulls Na⁺ and water in with glucose during secretory diarrhea such as cholera.</li>
<li><b>PPIs</b> (omeprazole) irreversibly block the parietal-cell H⁺/K⁺-ATPase.</li></ul></div>`,
quiz:[
{q:"Glucose enters red blood cells through GLUT1, moving down its concentration gradient without using energy. This is:",o:["Simple diffusion","Facilitated diffusion","Primary active transport","Secondary active transport"],a:1,e:"A carrier is used, but the movement is downhill with no energy, so it is facilitated diffusion."},
{q:"For each ATP hydrolyzed, the Na⁺/K⁺-ATPase moves:",o:["3 Na⁺ in, 2 K⁺ out","2 Na⁺ out, 3 K⁺ in","3 Na⁺ out, 2 K⁺ in","1 Na⁺ out, 1 K⁺ in"],a:2,e:"3 Na⁺ out and 2 K⁺ in, so the pump is electrogenic: it adds a small amount of negativity inside the cell."},
{q:"Which property distinguishes carrier-mediated transport from simple diffusion?",o:["It depends on the concentration gradient","It shows saturation at high solute concentration","It is faster for lipid-soluble molecules","It never needs energy"],a:1,e:"Carriers have a limited number of binding sites, so transport reaches a maximum (T_m). Simple diffusion rises linearly with the gradient."}],
cases:[{stem:`A 76-year-old woman with heart failure with reduced ejection fraction and atrial fibrillation is brought in by her daughter for 3 days of nausea, vomiting, poor appetite and confusion. She says lights look "yellowish." Two weeks ago, hydrochlorothiazide was added to her regimen for leg swelling. Her other medications include metoprolol and a drug started years ago to improve her heart's pumping and slow her ventricular rate.

Pulse is 48/min and irregular. ECG shows scooped ST segments and frequent premature ventricular beats. Serum potassium is 2.9 mEq/L and creatinine is mildly elevated.`,q:"The drug causing her symptoms increases cardiac contractility by which mechanism?",
o:["Stimulating β₁ receptors to raise cAMP","Inhibiting the Na⁺/K⁺-ATPase, which reduces Ca²⁺ removal by the Na⁺/Ca²⁺ exchanger","Blocking L-type Ca²⁺ channels","Inhibiting phosphodiesterase-3","Opening ATP-sensitive K⁺ channels"],a:1,
why:["β₁ agonists such as dobutamine raise cAMP. The yellow vision and setting point to digoxin, which is not a β agonist.","Correct. Digoxin blocks the Na⁺/K⁺-ATPase. Intracellular Na⁺ rises, the Na⁺ gradient that drives Ca²⁺ out shrinks, and more Ca²⁺ is stored and released. The new thiazide caused hypokalemia, and low K⁺ lets more digoxin bind the pump, precipitating toxicity.","L-type Ca²⁺ channel blockers such as verapamil decrease contractility.","PDE-3 inhibitors such as milrinone raise cAMP; they are IV inotropes, not long-term oral drugs that cause yellow vision.","K⁺ channel openers such as minoxidil are vasodilators and do not increase contractility."],
take:"Digoxin works through the Na⁺/K⁺ pump and the Na⁺/Ca²⁺ exchanger. Hypokalemia, often from diuretics, makes toxicity more likely."}]};

L.rmp={title:"Resting membrane potential",mins:20,
found:`<h3>Cells are tiny batteries</h3><p>Every cell has a voltage across its membrane, with the inside negative. At rest this is about <b>−70 mV in neurons</b> and about <b>−90 mV in skeletal and cardiac muscle</b>.</p>
<h3>Why the inside is negative</h3><p>At rest the membrane has many open <b>K⁺ leak channels</b>. K⁺ is concentrated inside, so it diffuses out and leaves unbalanced negative charge (proteins) behind. The growing negativity pulls K⁺ back. When the electrical pull exactly balances the chemical push, there is no net movement. That voltage is the ion's <b>equilibrium potential</b>.</p>
<div class="key"><b>Big idea:</b> the resting potential sits closest to the equilibrium potential of the ion the membrane is most permeable to. At rest that is K⁺.</div>
<h3>The role of the pump</h3><p>The Na⁺/K⁺-ATPase does not create most of the voltage directly. Its main job is to keep the Na⁺ and K⁺ gradients in place so the leak channels can do their work.</p>`,
usmle:`<div class="hy"><h3>Nernst equation (37 °C)</h3><p>E = (61.5 / z) × log([C]<sub>out</sub> / [C]<sub>in</sub>)</p>
<table><tr><th>Ion</th><th>Typical out / in (mEq/L)</th><th>Equilibrium potential</th></tr>
<tr><td>K⁺</td><td>4 / 140</td><td>≈ −95 mV</td></tr><tr><td>Na⁺</td><td>140 / 14</td><td>≈ +65 mV</td></tr>
<tr><td>Ca²⁺</td><td>2.5 / 0.0001</td><td>≈ +120 mV</td></tr><tr><td>Cl⁻</td><td>105 / 10</td><td>≈ −65 mV (varies by cell)</td></tr></table>
<p>The membrane potential is a conductance-weighted average of these values (Goldman equation). The ion with the highest conductance pulls the membrane toward its own equilibrium potential.</p>
<h3>Electrolytes and excitability</h3><ul>
<li><b>Hyperkalemia</b> makes E<sub>K</sub> less negative, so the resting potential <b>depolarizes</b>. At first cells are closer to threshold; with sustained depolarization Na⁺ channels inactivate, and cardiac conduction slows (peaked T waves, wide QRS, sine wave, arrest).</li>
<li><b>Hypokalemia</b> hyperpolarizes the resting potential (weakness, U waves, arrhythmias).</li>
<li><b>Calcium sets the threshold.</b> High Ca²⁺ raises threshold (less excitable); low Ca²⁺ lowers it (tetany, Chvostek and Trousseau signs).</li>
<li><b>IV calcium in hyperkalemia</b> raises the threshold back toward normal, restoring the gap between resting and threshold potential. It protects the heart within minutes but does not lower K⁺.</li></ul></div>`,
quiz:[
{q:"The resting membrane potential of a neuron is determined mainly by:",o:["High membrane conductance to Na⁺","High membrane conductance to K⁺","The electrogenic Na⁺/K⁺ pump alone","Intracellular Ca²⁺ stores"],a:1,e:"At rest K⁺ leak channels dominate, so the potential lies near E_K. The pump contributes only a few millivolts directly."},
{q:"With [K⁺] 4 mEq/L outside and 140 mEq/L inside, the K⁺ equilibrium potential is closest to:",o:["+65 mV","−95 mV","−70 mV","0 mV"],a:1,e:"61.5 × log(4/140) = 61.5 × (−1.54) ≈ −95 mV."},
{q:"Raising extracellular K⁺ from 4 to 8 mEq/L will make the resting membrane potential:",o:["More negative (hyperpolarized)","Less negative (depolarized)","Unchanged, because the pump compensates","Positive"],a:1,e:"A smaller K⁺ gradient makes E_K less negative. The resting potential follows E_K, so the cell depolarizes."}],
cases:[{stem:`A 61-year-old man with end-stage kidney disease on hemodialysis three times weekly is brought to the emergency department with generalized weakness and palpitations. He missed his last two dialysis sessions because of transportation problems. He has eaten several bananas and drunk orange juice over the past two days.

He is alert. Pulse is 52/min and blood pressure is 142/88 mm Hg. Muscle strength is 4/5 in all extremities. ECG shows tall, peaked T waves, a prolonged PR interval and a QRS duration of 140 ms. Serum potassium is 7.4 mEq/L; a repeat sample without hemolysis confirms it.`,q:"Which treatment should be given first, and acts by restoring the difference between the resting and threshold potentials of cardiac cells?",
o:["IV regular insulin with dextrose","IV calcium gluconate","Oral sodium polystyrene sulfonate","IV furosemide","Nebulized albuterol"],a:1,
why:["Insulin shifts K⁺ into cells through the Na⁺/K⁺-ATPase. It is given next, but it lowers K⁺ rather than stabilizing the membrane, and takes 15–30 minutes.","Correct. ECG changes in hyperkalemia call for IV calcium first. Calcium raises the threshold potential, re-opening the gap to the depolarized resting potential and protecting against arrhythmia within minutes. It does not change serum K⁺.","Binding resins remove K⁺ from the body over hours. Too slow for an unstable ECG.","Loop diuretics remove K⁺ in the urine, which is of little use in a patient on dialysis.","β₂ agonists shift K⁺ into cells. Useful, but they do not stabilize the membrane."],
take:"Hyperkalemia with ECG changes: calcium first to stabilize the membrane, then shift K⁺ in (insulin, albuterol), then remove it (dialysis)."}]};

L.ap={title:"The action potential",mins:20,
found:`<h3>An all-or-none signal</h3><p>When a nerve or muscle cell is depolarized to <b>threshold</b> (about −55 mV in neurons), it fires an action potential: a rapid, stereotyped flip of the membrane voltage. A stronger stimulus does not make a bigger spike; it makes spikes more often.</p>
<h3>The four phases</h3><table><tr><th>Phase</th><th>What happens</th></tr>
<tr><td>Upstroke</td><td>Voltage-gated <b>Na⁺ channels open</b>; Na⁺ rushes in and the voltage heads toward E<sub>Na</sub> (+65 mV)</td></tr>
<tr><td>Peak</td><td>Na⁺ channels <b>inactivate</b> and slow K⁺ channels open</td></tr>
<tr><td>Repolarization</td><td>K⁺ flows out, bringing the voltage back down</td></tr>
<tr><td>Afterhyperpolarization</td><td>K⁺ channels stay open briefly, so the voltage dips below rest toward E<sub>K</sub></td></tr></table>
<div class="key"><b>Refractory periods:</b> during the <b>absolute</b> refractory period no stimulus can trigger a spike, because Na⁺ channels are inactivated. During the <b>relative</b> period a stronger-than-normal stimulus can.</div>
<h3>How signals travel</h3><p>Larger axons conduct faster. <b>Myelin</b> insulates the axon so the impulse jumps from one node of Ranvier to the next (<b>saltatory conduction</b>), which is much faster and uses less energy.</p>`,
usmle:`<div class="hy"><h3>Na⁺ channel gates</h3><p>Each Na⁺ channel has an activation (m) gate that opens fast on depolarization and an inactivation (h) gate that closes more slowly. The h gate resets only after repolarization. Slow, sustained depolarization (for example hyperkalemia) closes h gates without a spike: this is <b>accommodation</b>.</p>
<h3>Cable properties</h3><p>Myelin raises membrane resistance and lowers capacitance. That lengthens the <b>length constant</b> (current spreads farther) and shortens the <b>time constant</b> (the membrane charges faster), so conduction speeds up.</p>
<h3>Clinical links</h3><ul>
<li><b>Local anesthetics</b> (lidocaine, bupivacaine) enter the axon in their uncharged form and block Na⁺ channels from inside in their charged form. Small myelinated fibers are blocked first: pain and temperature go before touch and pressure. Acidic, infected tissue keeps more drug charged and outside the nerve, so blocks fail.</li>
<li><b>Tetrodotoxin</b> (pufferfish) and <b>saxitoxin</b> block Na⁺ channels from the outside.</li>
<li><b>Demyelination</b> slows or blocks conduction: multiple sclerosis in the CNS, Guillain-Barré syndrome in the peripheral nerves.</li>
<li><b>Class I antiarrhythmics</b> block cardiac Na⁺ channels and slow phase 0.</li></ul></div>`,
quiz:[
{q:"The upstroke of a nerve action potential is caused by:",o:["K⁺ efflux through delayed rectifier channels","Na⁺ influx through voltage-gated Na⁺ channels","Ca²⁺ influx through L-type channels","Cl⁻ influx through GABA-A receptors"],a:1,e:"Voltage-gated Na⁺ channels open and Na⁺ influx drives the voltage toward E_Na. (In cardiac pacemaker and smooth muscle cells, Ca²⁺ carries the upstroke instead.)"},
{q:"The absolute refractory period is mainly due to:",o:["Closure of K⁺ channels","Inactivation of voltage-gated Na⁺ channels","Depletion of intracellular K⁺","Failure of the Na⁺/K⁺-ATPase"],a:1,e:"Inactivated Na⁺ channels cannot reopen until the membrane repolarizes and the h gates reset."},
{q:"Myelination increases conduction velocity mainly by:",o:["Increasing the number of Na⁺ channels along the whole axon","Increasing membrane resistance and decreasing capacitance","Raising the threshold potential","Increasing axon diameter"],a:1,e:"High resistance and low capacitance let current spread far and fast between nodes, producing saltatory conduction."}],
cases:[{stem:`A 38-year-old woman comes to her dentist with 4 days of throbbing pain and swelling over her left lower molar. Examination shows a fluctuant, erythematous swelling of the gum next to the tooth with surrounding warmth, consistent with a periapical abscess. The dentist plans incision and drainage and infiltrates the area with lidocaine at the usual dose.

After 10 minutes she still feels sharp pain when the area is probed. An inferior alveolar nerve block, injected at a distant, uninflamed site, then gives adequate anesthesia.`,q:"Which best explains why the first injection failed?",
o:["The low pH of infected tissue increases the ionized fraction of lidocaine, so less drug crosses the nerve membrane","Plasma esterases in inflamed tissue rapidly hydrolyze lidocaine","Inflammation causes K⁺ channel overexpression that bypasses the Na⁺ channel block","Lidocaine preferentially blocks large myelinated fibers, sparing pain fibers","Pus physically blocks lidocaine binding to the external face of the Na⁺ channel"],a:0,
why:["Correct. Lidocaine is a weak base. In acidic tissue more of it is protonated (charged) and cannot cross the lipid membrane to reach its binding site inside the Na⁺ channel. Injecting at a distant, non-acidic site works.","Lidocaine is an amide, metabolized in the liver. Ester anesthetics (procaine, tetracaine) are the ones hydrolyzed by plasma esterases.","K⁺ channel changes do not explain failure of a Na⁺ channel blocker; there is no such mechanism.","The opposite: small fibers (pain, temperature) are blocked first.","Local anesthetics bind the channel from the inside, not the outside. Tetrodotoxin acts on the outside."],
take:"Local anesthetics must cross the membrane uncharged and block from inside. Acidic, infected tissue keeps them charged and outside."}]};

MP.unit({level:1,title:"Cell and membrane physiology",lessons:["fluids","transport","rmp","ap"].map(k=>Object.assign({id:k},L[k]))});
}
