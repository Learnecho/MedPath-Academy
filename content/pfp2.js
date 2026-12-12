/* First principles: physiology lesson chains. Block = [title, core idea, link to next (last: Putting it together), real-life example]. */
{
MP.fpl=MP.fpl||{};const L=(k,b)=>{MP.fpl[k]=b};
L("transport",[
["Membranes are oily barriers","The lipid bilayer lets small, uncharged molecules (O₂, CO₂) through but blocks ions, glucose and large molecules.","So charged and large substances need proteins to cross.","Oil and water do not mix: a raincoat keeps water out but lets air through its pores."],
["Downhill needs no energy","Simple and facilitated diffusion move substances down their gradient; carriers and channels only speed it up and can saturate.","Moving substances uphill against a gradient needs energy.","Opening a door lets a crowd flow out of a packed room by itself."],
["Uphill needs ATP or a partner","Primary active transport uses ATP (Na⁺/K⁺-ATPase); secondary active transport uses the Na⁺ gradient to drag another molecule (SGLT, Na⁺/H⁺ exchange).","So almost all transport depends on the Na⁺ gradient the pump builds.","A water wheel uses falling water to lift buckets uphill."],
["Blocking a transporter explains drugs","Digoxin blocks Na⁺/K⁺-ATPase; SGLT2 inhibitors block glucose reabsorption; loop diuretics block NKCC2.","Putting it together: identify the gradient and the transporter, and you can predict what each drug or disease does.","Closing one gate at a stadium changes how the whole crowd moves."]]);
L("signal",[
["Cells talk with chemical messages","Hormones and transmitters bind receptors; the message, not the molecule, enters the cell.","Where the receptor sits depends on whether the messenger can cross the membrane.","A letter is read at the door; the mail carrier does not come inside."],
["Surface receptors for water-soluble signals","Peptides and catecholamines bind surface receptors: G-protein coupled, tyrosine kinase or ion-channel receptors.","These need second messengers to carry the signal inside.","A doorbell rings inside when someone presses it outside."],
["Second messengers amplify","Gs raises cAMP (PKA), Gi lowers it, Gq raises IP₃/Ca²⁺ and DAG (PKC); one hormone molecule triggers many effects.","Lipid-soluble hormones work differently: they enter and act on genes.","One phone call starts a chain of calls through a whole office."],
["Intracellular receptors change genes","Steroids and thyroid hormone bind receptors that act on DNA, so effects are slow but long lasting.","Putting it together: messenger solubility → receptor location → speed and type of effect. This predicts every hormone and many drugs.","A quick text message versus rewriting a company's rule book."]]);
L("homeo",[
["The internal environment must stay constant","Cells work only in a narrow range of temperature, pH, glucose and salt.","Keeping it constant requires sensing and correcting change.","A fish tank needs a heater and filter to keep the fish alive."],
["Negative feedback corrects error","Sensor → control center → effector pushes the variable back toward the set point.","Temperature control is the classic loop, run by the hypothalamus.","A thermostat turns the heater off when the room is warm."],
["Heat balance","Heat gain (metabolism, shivering) must equal heat loss (radiation, conduction, convection, evaporation). Sweating and skin blood flow adjust loss.","Fever is a raised set point, not a failed loop, which is why patients shiver when it starts.","Turning up the thermostat makes the heater run even though the room is fine."],
["Positive feedback is the exception","It amplifies change until an event ends it (labor contractions, clotting, ovulation LH surge).","Putting it together: most physiology is negative feedback; when you see runaway change, look for positive feedback or a broken loop.","Microphone feedback squeals louder and louder until someone moves away."]]);
L("nmj",[
["A signal must cross a gap","Nerve and muscle are not connected; the signal crosses the synaptic cleft chemically.","The arriving action potential must trigger release of transmitter.","Passing a message across a river by throwing a ball."],
["Calcium triggers release","Depolarization opens voltage-gated Ca²⁺ channels; Ca²⁺ makes vesicles of acetylcholine fuse and release.","Acetylcholine then must bind receptors on muscle.","A key turned in the ignition starts the engine."],
["Nicotinic receptors depolarize muscle","ACh opens ligand-gated cation channels, producing an end-plate potential that fires a muscle action potential.","The signal must stop quickly, so acetylcholinesterase destroys ACh.","A doorbell that resets after each press."],
["Diseases hit each step","Lambert-Eaton (Ca²⁺ channels), botulism (release), myasthenia gravis (receptors), organophosphates (esterase).","Putting it together: follow the chain release → binding → breakdown and you can predict each disease and drug.","A relay race can fail at any baton handoff."]]);
L("skm",[
["Muscle shortens by sliding filaments","Myosin heads pull actin filaments toward the center of the sarcomere.","Something must stop this at rest, and that is troponin and tropomyosin.","Rowers pulling a rope hand over hand."],
["Calcium unlocks actin","The action potential travels down T-tubules, opening the sarcoplasmic reticulum to release Ca²⁺, which binds troponin and exposes actin.","Each cross-bridge cycle needs ATP.","Unlocking a door so people can walk through."],
["ATP powers and releases","ATP binding releases myosin from actin; hydrolysis cocks the head. No ATP means fixed cross-bridges (rigor mortis).","Force depends on how many cross-bridges form, which depends on length and stimulation.","A ratchet needs energy to reset each click."],
["Force is graded","More motor units and faster stimulation (summation, tetanus) raise force; optimal overlap length gives most force.","Putting it together: nerve → calcium → cross-bridges → ATP explains contraction, fatigue and rigor.","Pulling harder by adding more people to the rope."]]);
L("smooth",[
["Smooth muscle has no troponin","Calcium binds calmodulin, which activates myosin light-chain kinase to phosphorylate myosin.","Contraction is therefore set by the balance of kinase and phosphatase.","A dimmer switch rather than an on-off switch."],
["Many signals control calcium","Stretch, hormones, nerves and local factors raise or lower Ca²⁺ and the sensitivity to it.","This allows slow, sustained tone with little energy (latch state).","Holding a heavy bag by locking your elbow instead of using effort."],
["Relaxation through cGMP and cAMP","NO raises cGMP, β₂ stimulation raises cAMP, both lowering Ca²⁺ or MLCK activity and relaxing vessels and airways.","Putting it together: anything that raises Ca²⁺ constricts, anything that raises cGMP/cAMP relaxes; this explains nitrates, β₂ agonists and calcium blockers.","Loosening a tight belt one notch at a time."]]);
L("cardmus",[
["Heart muscle needs calcium from outside","The action potential plateau opens L-type Ca²⁺ channels; that calcium triggers much more release from the SR (calcium-induced calcium release).","More calcium means stronger contraction.","A small spark lights a bigger fire."],
["Contractility = how much calcium","Sympathetic stimulation (β₁ → cAMP) raises Ca²⁺ entry and SR uptake: stronger and faster beats.","Relaxation needs calcium removed, so pumps (SERCA, Na⁺/Ca²⁺ exchanger) matter as much.","Pressing the gas pedal and having good brakes."],
["The long plateau prevents tetanus","The long refractory period means the heart must relax and fill between beats.","Stretch also adds force (Frank-Starling), linking filling to output.","A drum must stop vibrating before it is hit again."],
["Drugs act on calcium","Digoxin raises intracellular Ca²⁺; calcium blockers lower it; β-blockers reduce the sympathetic boost.","Putting it together: calcium in → calcium released → cross-bridges → calcium removed explains inotropy, relaxation and these drugs.","Adjusting the water flow sets how strongly a wheel turns."]]);
L("synapse",[
["Neurons communicate at synapses","An action potential releases transmitter that changes the next cell's voltage.","The receptor decides whether the next cell is excited or inhibited.","A message that can say 'go' or 'stop'."],
["Excitation and inhibition","Glutamate opens cation channels (EPSP); GABA and glycine open Cl⁻ channels (IPSP).","The next neuron adds up all inputs to decide whether to fire.","Votes for and against a decision."],
["Summation decides firing","Temporal and spatial summation at the axon hillock determine if threshold is reached.","Transmitters must then be cleared, by reuptake or breakdown.","Enough small pushes tip a cart over a curb."],
["Clearance and drugs","SSRIs block reuptake, MAO inhibitors block breakdown, benzodiazepines boost GABA.","Putting it together: release → receptor → summation → clearance explains neuro-drugs and toxins.","A conversation depends on speaking, listening and pausing."]]);
L("ecg",[
["Cells have different action potentials","Pacemaker cells drift to threshold (If current); ventricular cells have a fast Na⁺ upstroke and Ca²⁺ plateau.","The fastest pacemaker, the SA node, sets the heart rate.","The fastest runner leads the pack."],
["Conduction has a planned order","SA node → atria → AV node delay → His–Purkinje → ventricles.","The ECG records this sequence as P, PR, QRS and T.","A row of traffic lights timed for a smooth flow."],
["The ECG reflects direction","Depolarization toward a lead is upward. Leads view the heart from different angles, so changes localize problems.","Interval changes reveal conduction problems (long PR, wide QRS, long QT).","Watching a parade from different street corners."],
["Ion changes alter the waves","High K⁺: peaked T; low K⁺: U waves; low Ca²⁺: long QT.","Putting it together: action potentials → conduction order → lead direction explains every normal and abnormal ECG wave.","Changing a song's instruments changes how it sounds."]]);
L("pvloop",[
["Stretch increases force","More filling stretches sarcomeres toward optimal overlap: stroke volume rises (Frank-Starling).","So output depends on preload, contractility and afterload.","A stretched rubber band snaps back harder."],
["The PV loop shows one beat","Filling, isovolumic contraction, ejection and isovolumic relaxation draw a loop of volume versus pressure.","Each determinant changes the loop in a typical way.","A map of one lap around a racetrack."],
["Changes shift the loop","Preload up: wider loop. Afterload up: taller, narrower. Contractility up: end-systolic line steeper, more ejection.","Valve diseases distort specific parts of the loop.","Changing load, engine or road changes the lap."],
["Reading disease","Aortic stenosis: high pressure, narrow loop; mitral regurgitation: no true isovolumic contraction; heart failure: loop shifts right.","Putting it together: identify preload, afterload and contractility, and you can draw any patient's loop.","A mechanic reads the engine graph to find the fault."]]);
L("bpreg",[
["Pressure = output × resistance","MAP = CO × TPR. Changing either changes pressure.","The body must sense pressure to correct it.","Water pressure in a hose depends on the tap and the nozzle."],
["Baroreceptors give fast control","Carotid and aortic stretch receptors signal the brainstem; it adjusts heart rate, contractility and vessel tone within seconds.","Fast control cannot fix long-term pressure, which needs volume control.","Cruise control reacting to hills."],
["Kidneys give long-term control","Pressure natriuresis, RAAS, ADH and ANP set blood volume and sodium.","Hormones and local factors fine-tune each organ's flow.","Adjusting a reservoir's water level over weeks."],
["Hypertension and drugs","Most drugs reduce volume (diuretics), RAAS (ACE inhibitors, ARBs), heart output (β-blockers) or tone (calcium blockers).","Putting it together: fast nerves for seconds, kidneys for days; every drug targets one part of CO × TPR.","Fixing a leaky system by turning the tap down or widening the pipe."]]);
L("venret",[
["Output must equal return","The heart can pump only what returns to it; over time CO = venous return.","Return depends on the pressure gradient from veins to the right atrium.","A pump can only move the water that flows into it."],
["Mean systemic filling pressure","Blood volume and venous tone set mean systemic filling pressure; return = (MSFP − RAP) ÷ resistance to return.","So raising RAP reduces return, and more volume or venoconstriction increases it.","A higher reservoir drains faster into the pump."],
["Two curves meet","The cardiac function curve and the venous return curve cross at the operating point.","Drugs, volume and heart failure shift one or both curves.","Supply and demand meet at a price."],
["Predicting shifts","Fluids or venoconstriction shift VR right; inotropes raise the cardiac curve; heart failure lowers it and RAP rises.","Putting it together: find which curve moves, and you can predict CO and RAP in any state.","Moving one line on a graph moves the crossing point."]]);
L("specirc",[
["Each organ sets its own flow","Local metabolic, myogenic and nervous control adjust resistance to match each organ's needs.","Different organs rely on different controls.","Each room in a house has its own thermostat."],
["Heart and brain use metabolism","Coronary flow follows oxygen demand (adenosine, NO) and occurs mostly in diastole; brain flow follows CO₂ and autoregulates.","Muscle and skin respond to activity and temperature.","Busy offices order more supplies."],
["Muscle, skin and gut","Exercising muscle dilates; skin flow serves temperature; splanchnic flow rises after meals and is cut in shock.","So in shock, the body sacrifices gut and skin to protect heart and brain.","Rationing water during a drought."],
["Clinical links","Coronary flow falls with tachycardia (less diastole); hyperventilation reduces brain flow; gut ischemia in shock.","Putting it together: identify each organ's main controller to predict its response to exercise, shock and drugs.","Knowing who decides in each department."]]);
L("cvreflex",[
["Standing pools blood in the legs","About 500 mL shifts to the legs on standing, lowering return and pressure.","The baroreflex must correct this within seconds.","Water sinking to the bottom of a tall tank."],
["Baroreflex response","Less stretch → less vagal and more sympathetic output: faster heart, stronger beat, constricted vessels and veins.","When the reflex fails, pressure falls and the person faints.","A thermostat turning on the heater when the room cools."],
["Other reflexes","Chemoreceptors, Bezold-Jarisch, Cushing and diving reflexes adjust circulation to special situations.","Testing these responses (tilt table, Valsalva) checks the system.","Emergency backup alarms in a building."],
["Orthostatic hypotension","Volume loss, autonomic failure or drugs cause a pressure drop on standing (≥20/10 mmHg).","Putting it together: blood shift → baroreflex → heart and vessels explains fainting and its treatment.","A car stalling uphill when the engine cannot respond."]]);
L("ecgread",[
["Use a fixed order","Rate, rhythm, axis, intervals, morphology, then compare with old tracings.","A fixed order prevents missing findings.","A pilot's checklist before take-off."],
["Rate and rhythm","Rate from 300 ÷ large boxes; rhythm from P waves before each QRS and regularity.","Then axis tells the main direction of ventricular depolarization.","Counting beats and checking the drummer is steady."],
["Axis and intervals","Leads I and aVF give the axis; PR, QRS and QT show conduction.","Morphology then shows hypertrophy, ischemia and infarction.","Checking the direction and timing of a parade."],
["Morphology and context","ST elevation, Q waves, T inversion and voltage criteria; always correlate with the patient.","Putting it together: each step answers one question about electricity, so the order itself gives the diagnosis.","A detective gathering clues in order."]]);
L("lymphatic",[
["Capillaries leak a little","Net filtration leaves fluid in tissues every minute.","That fluid must return to the blood, which is the lymphatics' job.","A slow drip under a sink."],
["Lymphatics return fluid and protein","One-way valves and muscle pumping move lymph to the thoracic duct.","They also carry fats and immune cells.","A gutter system carrying rainwater away."],
["Edema when the balance fails","More filtration, less oncotic pull, leaky capillaries or blocked lymphatics cause edema.","Putting it together: Starling forces plus lymph drainage explain every type of edema and its treatment.","An overflowing gutter floods the garden."]]);
L("lungvol",[
["Air moves by pressure gradients","Inspiration lowers alveolar pressure below atmospheric by expanding the chest.","Expansion needs muscles, mainly the diaphragm.","A bellows pulls air in when you open it."],
["The lung and chest wall pull opposite ways","The lung tends to collapse, the chest wall to spring out; at FRC they balance.","Volumes are measured relative to that balance.","Two springs pulling against each other."],
["Volumes and capacities","Tidal volume, IRV, ERV and residual volume combine into capacities (TLC, VC, FRC).","Residual volume cannot be measured by spirometry alone.","Measuring a glass that is never completely empty."],
["Diseases change volumes","Obstruction traps air (high RV, TLC); restriction shrinks all volumes.","Putting it together: pressure → movement → volumes explains PFT patterns.","A stuck exit traps people inside; a smaller room fits fewer."]]);
L("compliance",[
["Compliance = stretchiness","Compliance = change in volume ÷ change in pressure.","Lung stretch is resisted by elastic tissue and surface tension.","A new balloon is harder to blow up than an old one."],
["Surface tension wants to collapse alveoli","Water in alveoli pulls them closed; smaller alveoli collapse more (Laplace).","Surfactant reduces surface tension, especially in small alveoli.","Soap makes bubbles stable."],
["Airway resistance","Most resistance is in medium bronchi; it rises with bronchoconstriction, mucus and low lung volume.","Disease changes compliance and resistance in specific ways.","Breathing through a straw."],
["Disease patterns","Fibrosis lowers compliance; emphysema raises it; asthma raises resistance; preterm infants lack surfactant.","Putting it together: compliance and resistance explain the work of breathing in every lung disease.","Stiff, floppy or blocked bellows."]]);
L("gasx",[
["Gases move by partial pressure","Each gas diffuses from high to low partial pressure, independently.","Rate depends on the barrier and the gas.","Smells spread from a strong source to the rest of the room."],
["Fick's law","Diffusion ∝ area × pressure difference × solubility ÷ thickness.","Diseases reduce area (emphysema) or thicken the barrier (fibrosis).","More doors and thinner walls let people through faster."],
["Perfusion vs diffusion limited","O₂ normally equilibrates early (perfusion-limited); in disease or exercise it can become diffusion-limited. CO is diffusion-limited, so it measures DLCO.","Putting it together: pressure gradient, area and thickness predict oxygen uptake and DLCO patterns.","A busy shop: either too few customers or too few cashiers."]]);
L("control",[
["The brainstem sets the rhythm","Medullary centers generate breathing; the pons smooths it.","Chemoreceptors adjust the rate and depth.","A metronome adjusted by a conductor."],
["CO₂ is the main driver","Central chemoreceptors sense CSF pH from CO₂; small CO₂ rises strongly increase breathing.","Oxygen is sensed mainly by peripheral (carotid) receptors, only when quite low.","A smoke alarm reacts quickly; a backup alarm only for big fires."],
["Peripheral chemoreceptors","Carotid bodies respond to low PaO₂, high CO₂ and acidemia.","In chronic CO₂ retention, the low-oxygen drive becomes important.","Backup generators matter when the main one is weak."],
["Abnormal breathing","Opioids depress the center; metabolic acidosis drives Kussmaul breathing; altitude drives hyperventilation.","Putting it together: CO₂ is controlled tightly, O₂ is a backup; this explains breathing in disease and drugs.","Main and backup thermostats."]]);
L("pft",[
["Flow depends on driving pressure and resistance","Forced expiration is limited by airway compression (flow limitation).","So FEV₁ reflects airway resistance and elastic recoil.","Squeezing a soft tube closes it as you push harder."],
["Obstruction vs restriction","Obstruction: low FEV₁/FVC; restriction: normal or high ratio with low TLC.","The flow–volume loop shape shows where the problem is.","A blocked exit versus a smaller room."],
["Loop shapes","Scooped expiratory curve: obstruction; small, tall loop: restriction; flat inspiratory/expiratory limbs: upper airway obstruction.","DLCO separates causes further.","The shape of a stream tells where rocks are."],
["DLCO and bronchodilator testing","Low DLCO in emphysema and fibrosis; reversibility suggests asthma.","Putting it together: ratio → volumes → loop → DLCO is a logical path to the diagnosis.","Four clues narrow down the suspect."]]);
L("pulmcirc",[
["A low-pressure, high-flow circuit","The pulmonary circulation carries all the cardiac output at low pressure and resistance.","Gravity makes flow uneven up and down the lung.","A wide, shallow river."],
["West zones","Zone 1: alveolar > arterial pressure (no flow); zone 2: flow depends on arterial − alveolar; zone 3: continuous flow.","Low oxygen also changes flow: hypoxic vasoconstriction.","Water flows freely at the bottom of a hill and barely at the top."],
["Hypoxic vasoconstriction","Vessels near poorly ventilated alveoli constrict, sending blood to better units.","If widespread (altitude, COPD), it raises pulmonary pressure.","Closing lanes that lead to a blocked road."],
["Other lung functions","The lung filters clots, activates angiotensin (ACE) and clears mediators.","Putting it together: low resistance, gravity and hypoxia explain V/Q patterns and pulmonary hypertension.","A water filter as well as a pipeline."]]);
L("lungdef",[
["The airway must be cleaned","Inhaled particles and germs are trapped and removed.","Defences are layered by particle size and location.","A house with a doormat, a hallway and a cleaner."],
["Layered defences","Nose hairs, mucus and cilia (mucociliary escalator), cough, alveolar macrophages, IgA.","Sleep and muscle weakness change breathing control and airway patency.","Layers of security in an airport."],
["Breathing in sleep","Muscle tone falls; upper airway can collapse (obstructive sleep apnea); CO₂ rises slightly.","Respiratory muscles, mainly the diaphragm, must keep working.","Lying down lets a soft tube kink."],
["Clinical links","Smoking paralyzes cilia; cystic fibrosis thickens mucus; neuromuscular disease weakens cough.","Putting it together: identify which layer fails to predict the infection or breathing problem.","A broken lock lets intruders in."]]);
L("ventmech",[
["Positive pressure reverses normal breathing","Ventilators push air in rather than letting the chest pull it in.","This raises intrathoracic pressure, which affects the heart.","Inflating a balloon by blowing instead of sucking."],
["Oxygenation vs ventilation","Oxygen depends on FiO₂ and PEEP (mean airway pressure); CO₂ removal depends on rate × tidal volume.","Settings must protect the lung from injury.","Two different dials: one for oxygen, one for CO₂."],
["Lung-protective ventilation","Low tidal volumes (about 6 mL/kg ideal weight) and limited plateau pressure prevent overstretch.","Positive pressure lowers venous return and can drop blood pressure.","Not overfilling a fragile balloon."],
["Oxygen therapy","Different devices give different FiO₂; too much oxygen can raise CO₂ in chronic retainers.","Putting it together: oxygen and CO₂ are separate problems with separate controls.","Choosing the right tool for each job."]]);
L("tubule",[
["Filtrate must be reclaimed","About 180 L per day is filtered; almost all must be reabsorbed.","Each segment does a specialized part of the job.","A factory that recycles almost everything."],
["Proximal tubule does most","Reabsorbs about two-thirds of Na⁺ and water, all glucose and amino acids, and most bicarbonate.","The loop of Henle then creates the concentration gradient.","The bulk work done first, fine-tuning later."],
["Loop and distal segments","Thick ascending limb (NKCC2) is impermeable to water; distal tubule (NCC) and collecting duct (ENaC, aldosterone, ADH) fine-tune.","Each transporter is a drug target.","Specialist workers at each station."],
["Diuretics by segment","Acetazolamide (PCT), loop diuretics (TAL), thiazides (DCT), amiloride/spironolactone (collecting duct).","Putting it together: transporter by segment predicts each diuretic's effects and side effects.","Closing one recycling station sends more to the bin."]]);
L("conc",[
["Urine concentration needs a salty medulla","Water leaves the collecting duct only if the medulla is saltier.","The loop of Henle builds that salty gradient.","Water flows toward the salty side."],
["Countercurrent multiplier","The thick ascending limb pumps salt out without water; repeated along the loop, this builds a gradient up to about 1,200 mOsm/kg.","Urea recycling and vasa recta keep the gradient.","Stacking small steps builds a tall staircase."],
["ADH opens the water gates","ADH inserts aquaporin-2 in the collecting duct: concentrated urine. No ADH: dilute urine.","Diseases target ADH release or action.","A gate that opens to keep water in."],
["Diabetes insipidus and SIADH","Central DI: no ADH; nephrogenic: no response; SIADH: too much ADH.","Putting it together: gradient + ADH decide urine concentration; test both to diagnose.","A dam needs both a reservoir and a working gate."]]);
L("kca",[
["Potassium lives inside cells","98% of K⁺ is intracellular; insulin, β₂ agonists and alkalosis shift it in.","Long-term balance is set by kidney secretion.","Most money in the bank, a little in your wallet."],
["Kidney secretes K⁺ distally","Aldosterone and flow to the distal nephron increase K⁺ secretion.","Calcium and phosphate are controlled by different hormones.","Opening a tap more and pushing more water through."],
["Calcium and phosphate","PTH increases calcium reabsorption and phosphate excretion; vitamin D increases gut absorption.","Disorders follow from these hormones.","Two managers balancing the same budget."],
["Clinical links","Hyperkalemia from kidney failure or ACE inhibitors; hypokalemia from diuretics; hypercalcemia from high PTH.","Putting it together: shifts vs balance for K⁺, hormones for Ca²⁺/PO₄ explain every disorder.","Short-term transfers versus long-term savings."]]);
L("navol",[
["Sodium sets ECF volume","Where sodium goes, water follows, so total body sodium determines ECF volume.","The body senses volume through pressure, not sodium concentration.","The amount of salt in a soup sets how much water it can hold."],
["Sensors of effective volume","Baroreceptors, kidney afferent arteriole and atrial stretch sense volume.","Low volume activates RAAS and sympathetic nerves.","Gauges on a water tank."],
["RAAS saves sodium","Renin → angiotensin II (constricts, releases aldosterone) → aldosterone (Na⁺ reabsorption).","High volume releases ANP to excrete sodium.","A save button and a spend button."],
["Edema states","Heart failure, cirrhosis and nephrotic syndrome have low effective volume despite total overload, so RAAS stays on.","Putting it together: sense effective volume → RAAS/ANP → sodium excretion explains edema and diuretic use.","A sensor that wrongly reads 'empty' keeps the tap running."]]);
L("water",[
["Water sets sodium concentration","Serum sodium reflects water balance, not sodium amount.","Water balance is controlled by thirst and ADH.","Adding water to a soup makes it less salty."],
["ADH and thirst","Osmoreceptors release ADH and trigger thirst when osmolality rises; low volume also releases ADH.","Too much or too little ADH changes sodium concentration.","Two controls, one for drinking and one for keeping."],
["Hyponatremia","Usually excess water relative to sodium (SIADH, heart failure, diuretics); classify by volume status.","Hypernatremia is a water deficit, usually from lack of access.","Too much water in the soup."],
["Correct slowly","Brain cells adapt; correcting too fast causes osmotic demyelination (or brain edema for hypernatremia).","Putting it together: sodium concentration = water problem; volume = sodium problem.","Adjusting gradually so the soup does not shock the cook."]]);
L("renalacid",[
["The body makes acid daily","Metabolism produces about 1 mEq/kg of nonvolatile acid daily.","The kidney must reclaim bicarbonate and excrete acid.","A daily trash collection."],
["Reclaim filtered bicarbonate","The proximal tubule reabsorbs about 80% of filtered HCO₃⁻ using carbonic anhydrase.","New bicarbonate is made by excreting acid.","Recovering returnable bottles."],
["Excrete acid as ammonium","Collecting duct secretes H⁺, buffered by phosphate and ammonia; ammonium is the main adjustable route.","Failures cause renal tubular acidosis.","Packing trash in bags so it can be removed."],
["RTA types","Type 1 (distal: cannot secrete H⁺), type 2 (proximal: loses HCO₃⁻), type 4 (low aldosterone, high K⁺).","Putting it together: reclaim + excrete explains normal-gap acidosis and RTA patterns.","Broken collection at different stations."]]);
L("micturition",[
["Urine moves by peristalsis","Ureters push urine into the bladder; valves stop reflux.","The bladder must store at low pressure and empty fully.","A slow conveyor filling a tank."],
["Storage: sympathetic","Detrusor relaxes, internal sphincter contracts (sympathetic), external sphincter voluntarily closed (pudendal).","Emptying requires a switch in control.","A tank with a closed tap."],
["Voiding: parasympathetic","The pons coordinates detrusor contraction (M3) and sphincter relaxation.","Damage at different levels gives different incontinence patterns.","Opening the tap and squeezing the tank."],
["Bladder dysfunction","Urge (detrusor overactivity), stress (weak sphincter), overflow (obstruction or weak detrusor).","Putting it together: storage vs voiding and the nerve level explain each type and its drugs.","A leaking tank from a weak tap or overfilling."]]);
L("gihorm",[
["The gut senses food","Cells in the gut wall release hormones when food arrives.","Each hormone matches a meal component.","Sensors at a factory door."],
["Key hormones","Gastrin (acid), CCK (fat/protein: bile and enzymes), secretin (acid: bicarbonate), GIP and GLP-1 (insulin).","Nerves and local signals add fine control.","Each worker hears their own alarm."],
["Phases of digestion","Cephalic, gastric and intestinal phases coordinate secretion and motility.","Too much of a hormone causes disease.","Preparing the kitchen before the meal arrives."],
["Clinical links","Gastrinoma causes ulcers; GLP-1 drugs treat diabetes and obesity.","Putting it together: stimulus → hormone → effect predicts each hormone's role and disease.","Matching each alarm to its response."]]);
L("motility",[
["Smooth muscle moves food","Slow waves set the rhythm; nerves and hormones decide when contractions occur.","Different regions need different patterns.","A conveyor with an adjustable speed."],
["Swallowing","Voluntary oral phase, then reflex pharyngeal and esophageal peristalsis; LES relaxes.","Failure at each step gives dysphagia patterns.","A coordinated relay."],
["Stomach and intestine","Stomach mixes and empties slowly; small bowel segments and propels; MMC sweeps between meals.","Vomiting is a coordinated reverse reflex.","Mixing dough before moving it along."],
["Disorders","Achalasia (LES fails to relax), gastroparesis, ileus.","Putting it together: rhythm + nerves + sphincters explain motility disorders.","A stuck gate or a slow conveyor."]]);
L("secretion",[
["Secretions break down food","Saliva, acid, enzymes and bile each attack part of a meal.","Each is controlled by nerves and hormones.","Different cleaning products for different stains."],
["Gastric acid","Parietal cells use the H⁺/K⁺-ATPase, stimulated by ACh, gastrin and histamine.","Acid must be neutralized in the duodenum.","A strong cleaner that needs rinsing."],
["Pancreatic juice and bile","Secretin releases bicarbonate; CCK releases enzymes and contracts the gallbladder.","Bile emulsifies fat for digestion.","Soap breaks grease into small drops."],
["Drugs and disease","PPIs block the proton pump; pancreatic insufficiency causes fat malabsorption.","Putting it together: who secretes, what triggers it and what it digests explain each disorder.","Missing one cleaner leaves a specific stain."]]);
L("absorb",[
["Big molecules must be broken down","Carbohydrates, proteins and fats are digested into small units.","Absorption then needs transporters.","Cutting food into bite-sized pieces."],
["Carbs and proteins","Glucose and galactose use SGLT1; fructose GLUT5; amino acids use Na⁺-linked carriers.","Fat needs a different route.","Different doors for different guests."],
["Fat absorption","Bile micelles deliver fats; enterocytes make chylomicrons that enter lymph.","Vitamins and minerals have special sites.","A special delivery route for oily goods."],
["Malabsorption","Celiac disease, lactase deficiency, terminal ileum disease (B12, bile salts).","Putting it together: digestion → transporter → site explains malabsorption patterns.","A blocked door leaves guests outside."]]);
L("liverphys",[
["The liver processes everything absorbed","Portal blood brings nutrients and toxins first to the liver.","It stores, makes and detoxifies.","A customs and processing center."],
["Metabolism and synthesis","Stores glycogen, makes glucose, albumin and clotting factors, processes fats.","It also clears waste such as bilirubin.","A factory and warehouse."],
["Bilirubin handling","Unconjugated bilirubin is conjugated and excreted in bile.","Blocks at each step cause different jaundice.","A recycling plant processing old red cells."],
["Liver failure signs","Low albumin, prolonged INR, jaundice, high ammonia.","Putting it together: each liver job explains a lab test and a sign of failure.","When the factory stops, products and waste both show it."]]);
L("gutimm",[
["The colon reclaims water and salt","It absorbs water and Na⁺ and secretes K⁺.","Bacteria in the colon do important work.","Wringing out a wet towel."],
["Microbiota","Bacteria ferment fiber into short-chain fatty acids and make vitamin K.","The gut must defend against harmful microbes too.","A garden of helpful plants."],
["Gut immunity","Mucus, IgA, Peyer's patches and tight junctions keep microbes out.","Defecation is a coordinated reflex.","A guarded border."],
["Defecation and disease","Rectal stretch triggers the reflex; antibiotics disrupt microbiota (C. difficile).","Putting it together: absorption, microbes and immune barriers explain diarrhea and colitis.","Weeds take over when a garden is disturbed."]]);
L("energy",[
["Energy in must match energy out","Weight changes when intake and expenditure differ.","The brain controls appetite to keep balance.","A bank account balance."],
["Appetite signals","Leptin (fat stores) and insulin reduce hunger; ghrelin increases it; hypothalamus integrates.","Fuel use depends on fed or fasting state.","Fuel gauge and hunger alarm."],
["Fed vs fasting","Fed: insulin stores fuel. Fasting: glycogen, then gluconeogenesis and fat, then ketones.","Long fasting spares protein by using ketones.","Saving after payday, spending later."],
["Obesity and starvation","Leptin resistance; refeeding syndrome after starvation.","Putting it together: hormones set storage vs use; this explains obesity, fasting and refeeding.","Changing the spending rules changes the savings."]]);
L("hpaxis",[
["Hormones act at a distance","Glands release hormones into blood; target cells respond via receptors.","The hypothalamus and pituitary coordinate many glands.","A head office sending orders."],
["The hypothalamic–pituitary chain","Hypothalamic releasing hormones → pituitary hormones → target glands.","Target hormones feed back to switch off the chain.","A chain of command."],
["Negative feedback","High target hormone suppresses hypothalamus and pituitary.","This lets us locate disease by measuring both levels.","A thermostat for hormones."],
["Primary vs secondary","Primary gland failure: low hormone, high pituitary signal. Secondary: both low.","Putting it together: measure the hormone and its controller to find the level of the problem.","If the heater is broken, the thermostat keeps calling."]]);
L("thyroid",[
["Thyroid hormone sets metabolic rate","T₃ increases metabolism, heat, heart rate and development.","Making it needs iodine and the TSH signal.","A throttle for the body's engine."],
["Synthesis","Iodide trapping, oxidation, coupling on thyroglobulin, then release mostly as T₄.","T₄ is converted to active T₃ in tissues.","Building parts and assembling them."],
["Control","TRH → TSH → T₄/T₃, with negative feedback.","Disease patterns follow primary or secondary causes.","Feedback on the throttle."],
["Hypo and hyper","Graves (TSH receptor antibodies), Hashimoto (destruction); TSH is the best screen.","Putting it together: synthesis + feedback explain lab patterns and treatment.","A stuck or broken throttle."]]);
L("adrenal",[
["Three zones, three steroids","Glomerulosa: aldosterone; fasciculata: cortisol; reticularis: androgens. Medulla: catecholamines.","Each is controlled differently.","Three departments in one building."],
["Cortisol","ACTH controls cortisol; it raises glucose, suppresses immunity and responds to stress.","Aldosterone is mainly controlled by angiotensin II and potassium.","A stress manager."],
["Aldosterone and medulla","Aldosterone retains Na⁺ and excretes K⁺; the medulla releases epinephrine in stress.","Excess or deficiency of each causes classic diseases.","A salt manager and an emergency alarm."],
["Diseases","Cushing (cortisol excess), Addison (all cortex fails), Conn (aldosterone), pheochromocytoma.","Putting it together: zone → hormone → control explains each disease.","Know which department failed."]]);
L("pancreas",[
["Glucose must stay steady","The brain needs constant glucose; too high damages vessels.","Insulin and glucagon keep it in range.","A fuel tank kept between empty and overflowing."],
["Insulin = fed signal","Glucose enters β cells, ATP closes K⁺ channels, Ca²⁺ releases insulin; insulin stores fuel.","Glucagon does the opposite in fasting.","A storage order."],
["Glucagon = fasting signal","Glucagon raises glucose by glycogenolysis and gluconeogenesis.","When insulin fails, diabetes results.","A withdrawal order."],
["Diabetes","Type 1: no insulin (risk of ketoacidosis); type 2: resistance plus β-cell failure.","Putting it together: insulin/glucagon balance explains diabetes, its drugs and emergencies.","A broken storage order leaves fuel floating in the blood."]]);
L("calcium",[
["Calcium level must be precise","Nerves and muscles depend on ionized calcium.","PTH, vitamin D and calcitonin control it.","Fine-tuning a sensitive machine."],
["PTH raises calcium","PTH increases bone resorption, kidney Ca reabsorption, phosphate excretion and vitamin D activation.","Vitamin D adds gut absorption.","A manager that pulls from savings."],
["Vitamin D","Skin → liver (25-OH) → kidney (1,25-OH); increases gut calcium and phosphate absorption.","Disorders depend on which part fails.","A delivery truck for calcium."],
["Disorders","Primary hyperparathyroidism (high Ca, low PO₄), CKD (secondary), vitamin D deficiency.","Putting it together: PTH and vitamin D explain any calcium–phosphate pattern.","Tracking money moving between accounts."]]);
L("repro",[
["The HPG axis","GnRH → LH and FSH → gonads → sex steroids, with feedback.","Each sex uses it differently.","A chain of command."],
["Male","LH stimulates testosterone (Leydig); FSH supports sperm (Sertoli); inhibin and testosterone feed back.","Female cycles add timing and positive feedback.","A steady factory."],
["Female","Follicles make estrogen; an estrogen peak triggers the LH surge (positive feedback) and ovulation.","Pregnancy maintains hormones through hCG.","A monthly calendar."],
["Pregnancy","hCG keeps the corpus luteum; the placenta takes over progesterone and estrogen.","Putting it together: axis + feedback + timing explain fertility, contraception and pregnancy.","A handover from one manager to another."]]);
L("growth",[
["GH works mostly through IGF-1","GH stimulates the liver to make IGF-1, which drives growth.","GH is controlled by GHRH and somatostatin.","A manager working through a foreman."],
["Pulsatile control","GH is released in pulses, mostly during sleep; raised by fasting and exercise.","GH also has metabolic effects.","A sprinkler that runs at night."],
["Metabolic effects","GH raises glucose and fat breakdown; IGF-1 drives bone and tissue growth.","Excess or deficiency changes growth by age.","Fuel and building materials."],
["Disorders","Excess: gigantism (before growth plates fuse) or acromegaly; deficiency: short stature. IGF-1 is the screening test.","Putting it together: GH → IGF-1 → growth, with timing explaining the disease pattern.","Extra materials before or after a building is finished."]]);
L("mcycle",[
["The cycle prepares for pregnancy","Each month an egg matures and the uterus prepares.","Hormones coordinate both.","A monthly preparation schedule."],
["Follicular phase","FSH grows follicles; rising estrogen thickens the endometrium.","High estrogen flips to positive feedback.","Building up stock before an event."],
["Ovulation and luteal phase","LH surge triggers ovulation; corpus luteum makes progesterone for a secretory endometrium.","Without pregnancy, hormones fall and menstruation follows.","A countdown that resets."],
["Contraception","Combined pills suppress the LH surge with steady estrogen and progestin.","Putting it together: feedback and timing explain ovulation, menses and contraception.","Stopping the countdown before the event."]]);
L("lactation",[
["Pregnancy hormones","hCG, progesterone, estrogen and hPL maintain pregnancy and supply fuel to the fetus.","At term, signals switch to labor.","Holding a door shut until the time is right."],
["Parturition","Oxytocin and prostaglandins drive contractions; positive feedback strengthens them.","After birth, falling hormones allow milk production.","A push that grows stronger until delivery."],
["Lactation","Prolactin makes milk; oxytocin ejects it; suckling sustains both.","Prolactin also suppresses GnRH.","A factory that runs while customers keep ordering."],
["Clinical links","Lactational amenorrhea; Sheehan syndrome after severe postpartum bleeding.","Putting it together: hormone switches explain pregnancy, labor and breastfeeding.","Changing shifts at a factory."]]);
L("bonephys",[
["Bone is living tissue","Osteoblasts build and osteoclasts resorb in constant remodelling.","Balance depends on hormones and load.","A road always being repaired."],
["Signals","RANKL activates osteoclasts; OPG blocks it; PTH, estrogen and vitamin D regulate.","Mechanical load also stimulates bone formation.","Workers called in or sent home."],
["Load and hormones","Exercise strengthens bone; estrogen loss and steroids weaken it.","Imbalance causes bone disease.","Use it or lose it."],
["Disease and drugs","Osteoporosis, osteomalacia, Paget disease; bisphosphonates and denosumab block resorption.","Putting it together: build vs resorb explains bone disease and drugs.","Slowing the demolition crew saves the road."]]);
L("sensory",[
["Receptors turn stimuli into signals","Each receptor responds best to one type of energy.","The signal travels on specific pathways to the brain.","Each sensor on a car detects one thing."],
["Coding intensity and location","Intensity by firing rate and number of receptors; location by which neuron fires.","Adaptation reduces response to steady stimuli.","Volume and channel on a radio."],
["Pathways","Dorsal columns carry touch and position; spinothalamic tracts carry pain and temperature; they cross at different levels.","This explains lesion patterns.","Two roads crossing the river at different bridges."],
["Lesion patterns","Brown-Séquard: ipsilateral touch loss, contralateral pain loss.","Putting it together: receptor → pathway → crossing point localizes any sensory lesion.","Knowing which bridge is broken."]]);
L("motor",[
["Movement uses levels of control","Spinal reflexes, brainstem, cortex, cerebellum and basal ganglia.","The simplest level is the reflex arc.","Workers, supervisors and managers."],
["Reflexes","Stretch reflex (muscle spindle), Golgi tendon reflex, withdrawal reflex.","The cortex sends voluntary commands through the corticospinal tract.","An automatic safety switch."],
["Upper vs lower motor neuron","UMN lesion: spastic, hyperreflexia, Babinski; LMN lesion: weak, flaccid, atrophy, fasciculations.","Higher centers refine movement.","Losing the manager versus losing the worker."],
["Localization","The pattern of signs tells the level of the lesion.","Putting it together: reflex arc + descending control explains motor exam findings.","Tracing a fault in a chain of command."]]);
L("ans",[
["Two systems, opposite actions","Sympathetic prepares for action; parasympathetic for rest and digestion.","Both use two neurons and specific transmitters.","An accelerator and a brake."],
["Transmitters and receptors","Preganglionic: ACh (nicotinic). Postganglionic: norepinephrine (adrenergic) or ACh (muscarinic).","Receptor type decides each organ's response.","Different keys for different doors."],
["Organ responses","β₁ raises heart rate; α₁ constricts vessels; M₂ slows heart; M₃ constricts bladder and airways.","Drugs mimic or block these receptors.","Pushing different buttons on a control panel."],
["Drugs and toxidromes","Anticholinergic: hot, dry, fast; cholinergic: wet, slow.","Putting it together: receptor maps predict drug effects and poisonings.","Knowing the wiring predicts what each switch does."]]);
L("higher",[
["The cortex specializes","Different areas handle language, movement, sensation and planning.","Damage to an area gives predictable deficits.","Departments in a company."],
["Language and memory","Broca (expression), Wernicke (comprehension); hippocampus for new memories.","Sleep supports memory and brain recovery.","A speaker and a listener."],
["Sleep stages","NREM (stages 1–3) and REM cycle through the night; EEG patterns differ.","CSF protects and clears the brain.","Different shifts at night."],
["CSF","Made by choroid plexus, flows through ventricles, absorbed by arachnoid granulations.","Putting it together: location → function explains deficits, sleep disorders and hydrocephalus.","A building's plumbing must drain."]]);
L("vision",[
["The eye focuses light","Cornea and lens bend light onto the retina.","Focusing errors cause refractive problems.","A camera lens."],
["Retina converts light","Rods (dim, no color) and cones (color, detail) change light into signals.","Signals travel along the optic pathway.","Camera film or sensor."],
["The visual pathway","Optic nerve → chiasm (nasal fibers cross) → tract → LGN → radiations → occipital cortex.","Lesions at each point give specific field defects.","Wires that cross at a junction box."],
["Field defects","Chiasm: bitemporal hemianopia; tract: homonymous hemianopia.","Putting it together: crossing point explains field defects.","Cutting a wire before or after the junction."]]);
L("hearing",[
["Sound becomes fluid waves","The ear drum and ossicles transfer vibrations to cochlear fluid.","Hair cells convert movement to nerve signals.","A drum moving water."],
["Cochlear coding","High frequencies at the base, low at the apex; hair cells bend and fire.","Balance uses similar hair cells in the vestibular system.","Piano keys from high to low."],
["Vestibular system","Semicircular canals sense rotation; otoliths sense linear movement and gravity.","Conductive vs sensorineural loss can be tested.","A spirit level in your head."],
["Hearing loss","Conductive (outer/middle ear) vs sensorineural (cochlea/nerve); Weber and Rinne tests.","Putting it together: sound path explains hearing tests and vertigo.","Finding where the signal stops."]]);
L("pain",[
["Receptors detect harm","Nociceptors respond to damaging stimuli.","Signals travel by fast and slow fibers.","An alarm system."],
["Two fibers","Aδ: sharp, fast pain; C fibers: dull, slow, burning pain.","The spinal cord can modulate pain.","An alarm call and a lingering warning."],
["Modulation","Gate control and descending pathways (opioids, serotonin) reduce pain.","Abnormal processing causes chronic pain.","Turning down the alarm volume."],
["Chronic and referred pain","Sensitization, neuropathic pain, referred pain from organs.","Putting it together: detection → transmission → modulation explains pain treatments.","A faulty alarm that rings too easily."]]);
L("motorctl",[
["Cerebellum coordinates","Compares intended with actual movement and corrects errors.","Basal ganglia decide whether to start movements.","A coach correcting technique."],
["Cerebellar lesions","Ataxia, intention tremor, dysmetria on the same side.","Basal ganglia control through direct and indirect pathways.","A shaky aim."],
["Basal ganglia","Direct pathway facilitates, indirect inhibits movement; dopamine balances them.","Imbalance causes movement disorders.","A gate that opens or closes."],
["Disorders","Parkinson (too little movement), Huntington (too much).","Putting it together: coordination vs selection explains movement disorders.","A stuck gate versus one that will not close."]]);
L("hypothal",[
["The hypothalamus keeps homeostasis","It controls temperature, hunger, thirst, hormones and the autonomic system.","The limbic system adds emotion and memory.","A control room."],
["Hormone control","Makes releasing hormones and ADH/oxytocin.","Lesions disrupt specific drives.","A head office sending orders."],
["Limbic system","Amygdala (fear), hippocampus (memory), cingulate (emotion).","Damage changes behavior and memory.","An emotional security guard and a librarian."],
["Clinical links","Korsakoff (mammillary bodies), Klüver-Bucy (amygdala), central diabetes insipidus.","Putting it together: structure → drive or function explains behavior changes.","A broken switch on one control."]]);
L("csf",[
["The skull is a closed box","Brain, blood and CSF share a fixed volume.","An increase in one must be balanced by another.","A full suitcase."],
["CSF flow","Made in choroid plexus, flows through ventricles, absorbed into venous sinuses.","Blocked flow or absorption causes hydrocephalus.","A fountain draining into a sink."],
["Blood–brain barrier","Tight junctions limit what enters the brain.","Rising pressure lowers cerebral perfusion.","A strict security gate."],
["Raised ICP","CPP = MAP − ICP; signs include headache, papilledema and Cushing triad.","Putting it together: fixed volume explains raised pressure and its treatment.","Squeezing more into a full suitcase."]]);
L("exercise",[
["Muscles need more oxygen","Exercise increases oxygen demand many-fold.","Heart, lungs and vessels must respond.","A factory working overtime."],
["Cardiovascular response","Cardiac output rises (rate and stroke volume); muscle vessels dilate.","Breathing increases too.","More trucks delivering faster."],
["Respiratory and metabolic","Ventilation rises; muscles extract more oxygen; lactate rises at high intensity.","Training improves the system.","Faster loading at the dock."],
["Training effects","Larger stroke volume, lower resting heart rate, more mitochondria.","Putting it together: demand → delivery → adaptation explains fitness and exercise testing.","Upgrading the factory after busy seasons."]]);
L("altitude",[
["Air pressure falls with height","Lower barometric pressure lowers inspired oxygen.","The body must adapt to low oxygen.","Thin air in the mountains."],
["Acute response","Hyperventilation lowers CO₂ (respiratory alkalosis); kidneys excrete bicarbonate.","Longer stays bring red cell changes.","Breathing faster to catch more air."],
["Chronic adaptation","More EPO and red cells, more 2,3-BPG, pulmonary vasoconstriction.","Diving reverses the pressure problem.","Building more delivery trucks."],
["Diving","Higher pressure dissolves more nitrogen; fast ascent causes decompression sickness.","Putting it together: gas pressure explains altitude illness and diving injuries.","Opening a shaken soda bottle quickly."]]);
L("shock",[
["Shock = poor tissue perfusion","Oxygen delivery falls below need, causing cell injury.","Causes are grouped by mechanism.","Supplies not reaching a city."],
["Four types","Hypovolemic, cardiogenic, obstructive, distributive.","Each type shows a typical hemodynamic pattern.","Empty tank, broken pump, blocked pipe, leaky pipes."],
["Patterns","Hypovolemic/cardiogenic: low CO, high SVR; distributive: high CO, low SVR.","Compensation tries to protect the brain and heart.","Different faults show different gauges."],
["Treatment by mechanism","Fluids, inotropes, relieve obstruction, vasopressors.","Putting it together: identify the failed part of the circuit to pick the treatment.","Fix the specific broken part."]]);
L("agingpreg",[
["Pregnancy expands the circulation","Blood volume and output rise; vascular resistance falls.","Other systems adapt to support the fetus.","Expanding a delivery network."],
["Pregnancy changes","Dilutional anemia, higher GFR, respiratory alkalosis, hypercoagulable state.","Aging changes systems in the opposite direction.","Upgrading for a big project."],
["Aging","Stiffer arteries, lower GFR, reduced reserve and baroreflex response.","Reserve, not resting function, declines most.","An older machine works at rest but struggles under load."],
["Clinical links","Normal pregnancy labs differ; older adults need drug dose adjustments.","Putting it together: know the normal changes to avoid calling them disease.","Adjusting expectations for a different machine."]]);
L("fetal",[
["The placenta replaces the lungs","Oxygen comes from the placenta, so fetal lungs are bypassed.","Shunts route oxygenated blood to the brain.","A temporary bypass road."],
["Fetal shunts","Ductus venosus, foramen ovale and ductus arteriosus.","At birth these must close.","Shortcuts during construction."],
["Transition at birth","Breathing lowers pulmonary resistance; left atrial pressure rises and closes the foramen ovale; oxygen closes the ductus.","Failure leads to persistent shunts.","Closing temporary roads when the highway opens."],
["Neonatal problems","PDA, persistent pulmonary hypertension, respiratory distress from low surfactant.","Putting it together: pressure changes at birth explain closure and its failures.","A road that does not close as planned."]]);
L("stress",[
["Stress triggers a coordinated response","Sympathetic system and cortisol mobilize energy.","The response has phases.","Calling in emergency staff."],
["Hormonal response","Catecholamines, cortisol, glucagon, ADH raise glucose and retain fluid.","Inflammation adds its own effects.","Emergency funding release."],
["Critical illness","Catabolism, insulin resistance, muscle wasting, anemia of inflammation.","Prolonged stress harms recovery.","Running a factory at full speed for too long."],
["Clinical links","Stress hyperglycemia, adrenal insufficiency in steroid users.","Putting it together: hormone surge explains ICU physiology and its management.","Knowing when to give extra support."]]);
L("bloodcell",[
["Blood carries oxygen in red cells","Hemoglobin in red cells carries oxygen.","Red cell numbers are controlled by EPO.","A fleet of delivery trucks."],
["Erythropoiesis","Kidney senses low oxygen and releases EPO; bone marrow makes red cells using iron, B12 and folate.","Old red cells are removed and recycled.","Building trucks when deliveries fall short."],
["Red cell lifespan","About 120 days; spleen removes old cells; hemoglobin becomes bilirubin.","Anemia comes from low production, loss or destruction.","Retiring old trucks."],
["Anemia logic","Classify by MCV and reticulocytes: production vs loss vs destruction.","Putting it together: oxygen sensing → EPO → marrow → lifespan explains anemia types.","Too few trucks: not built, lost or wrecked."]]);
L("coag",[
["Bleeding must stop fast but locally","Vessel spasm, platelet plug, then fibrin clot.","Platelets form the first plug.","Plugging a leak quickly, then patching it."],
["Platelet plug","Platelets adhere (vWF), activate and aggregate (GPIIb/IIIa).","The coagulation cascade then makes fibrin.","A temporary patch."],
["Coagulation cascade","Extrinsic (PT) and intrinsic (aPTT) pathways meet at thrombin, which makes fibrin.","Anticoagulants and fibrinolysis keep it local.","A chain reaction to make glue."],
["Control and tests","Antithrombin, protein C/S, plasmin; PT and aPTT locate defects.","Putting it together: plug → glue → control explains bleeding and clotting disorders.","Knowing which part of the repair crew is missing."]]);
L("immune",[
["The body must recognize self from non-self","Immunity detects and removes invaders while sparing self.","There are two arms: innate and adaptive.","A guard who knows the residents."],
["Innate immunity","Fast, nonspecific: barriers, neutrophils, macrophages, complement.","Adaptive immunity learns specific targets.","Security guards at the door."],
["Adaptive immunity","T cells (cell-mediated) and B cells (antibodies) recognize specific antigens and remember them.","Errors cause immunodeficiency, allergy or autoimmunity.","Detectives who remember faces."],
["When it goes wrong","Too little: infections; too much or misdirected: allergy, autoimmunity.","Putting it together: recognize → respond → remember explains vaccines and immune diseases.","A guard who is absent, overreacts or attacks residents."]]);
}
