/* Unit 2 extras: Nerve and muscle */
MP.x("nmj",{
flow:{t:"Signal transmission at the neuromuscular junction",s:[
["AP reaches the nerve terminal","The motor neuron action potential depolarizes the presynaptic terminal."],
["Voltage-gated Ca²⁺ channels open","P/Q-type Ca²⁺ channels open and Ca²⁺ rushes in. (Lambert-Eaton antibodies target these.)"],
["Vesicles fuse and release ACh","Ca²⁺ binds synaptotagmin; SNARE proteins (synaptobrevin, syntaxin, SNAP-25) fuse vesicles with the membrane. Botulinum toxin cleaves SNAREs."],
["ACh binds nicotinic receptors","ACh crosses the cleft and binds Nₘ receptors on the motor end plate. (Myasthenia gravis antibodies block or destroy these.)"],
["End-plate potential","The ligand-gated channel lets Na⁺ in (and K⁺ out), producing a large local depolarization — the end-plate potential."],
["Muscle action potential fires","The EPP brings neighboring muscle membrane to threshold; voltage-gated Na⁺ channels fire a muscle AP."],
["Acetylcholinesterase ends the signal","AChE in the cleft hydrolyzes ACh into choline and acetate within milliseconds; choline is taken back up to make new ACh."]]},
quiz:[
{q:"Which drug improves strength by inhibiting acetylcholinesterase?",o:["Pyridostigmine","Succinylcholine","Atropine","Dantrolene"],a:0,e:"Pyridostigmine prolongs ACh in the cleft — first-line symptomatic treatment for myasthenia gravis."},
{q:"Succinylcholine causes paralysis by:",o:["Blocking ACh synthesis","Persistently depolarizing the end plate so Na⁺ channels stay inactivated","Competitively blocking nicotinic receptors without depolarization","Inhibiting Ca²⁺ channels"],a:1,e:"It is a depolarizing blocker (phase I block), preceded by fasciculations. Rocuronium and vecuronium are nondepolarizing competitive blockers."},
{q:"In myasthenia gravis, weakness typically:",o:["Improves with repeated use","Worsens with repeated use and improves with rest","Is constant through the day","Affects only distal limbs"],a:1,e:"Fatigable weakness: each impulse releases less ACh, and with fewer receptors the safety factor is lost. Ptosis and diplopia are common first signs."},
{q:"Which toxin cleaves SNARE proteins and blocks ACh release?",o:["Tetrodotoxin","α-Bungarotoxin","Botulinum toxin","Black widow venom (α-latrotoxin)"],a:2,e:"Botulinum cleaves SNAREs (flaccid paralysis). α-Bungarotoxin binds nicotinic receptors. α-Latrotoxin causes massive ACh release."},
{q:"An excitatory postsynaptic potential (EPSP) in a CNS neuron is usually produced by opening channels for:",o:["Cl⁻","K⁺ only","Na⁺ and K⁺ (cation channels)","Ca²⁺-activated K⁺"],a:2,e:"Glutamate AMPA receptors pass Na⁺ and K⁺; net flux depolarizes. GABA-A and glycine receptors pass Cl⁻ and inhibit."},
{q:"Spatial summation means:",o:["One synapse firing repeatedly","Inputs from several synapses arriving at the same time add together","The AP spreading along the axon","ACh being recycled"],a:1,e:"Temporal summation is repeated input at one synapse; spatial summation is simultaneous input from different synapses."},
{q:"Tetanus toxin causes spastic paralysis by blocking release of:",o:["ACh at the NMJ","GABA and glycine from Renshaw and other inhibitory interneurons","Dopamine in the basal ganglia","Norepinephrine from sympathetic nerves"],a:1,e:"Tetanospasmin travels retrogradely to the spinal cord and cleaves synaptobrevin in inhibitory neurons, removing inhibition — trismus and opisthotonus."}],
cases:[
{stem:`A 62-year-old man with a 50-pack-year smoking history has 4 months of difficulty rising from chairs and climbing stairs. He also has a dry mouth and erectile dysfunction. Proximal leg strength is 4/5 but improves after he sustains a maximal contraction for 10 seconds. Reflexes are absent at rest and reappear after brief exercise.

Chest CT shows a central lung mass. Repetitive nerve stimulation at 50 Hz shows a marked increase in compound muscle action potential amplitude.`,q:"Antibodies against which structure are most likely responsible?",
o:["Presynaptic voltage-gated Ca²⁺ channels","Postsynaptic nicotinic ACh receptors","Muscle-specific kinase (MuSK)","Voltage-gated K⁺ channels in the axon","Ryanodine receptors in skeletal muscle"],a:0,
why:["Correct. Lambert-Eaton myasthenic syndrome, often paraneoplastic with small cell lung cancer. Less Ca²⁺ entry means less ACh release; repeated firing builds up presynaptic Ca²⁺ and improves strength. Autonomic symptoms are common.","AChR antibodies cause myasthenia gravis, which worsens with repetition and causes a decremental response.","MuSK antibodies cause a form of myasthenia with bulbar weakness.","VGKC-complex antibodies cause neuromyotonia and limbic encephalitis.","Ryanodine receptor mutations cause malignant hyperthermia, not this picture."],
take:"Lambert-Eaton: presynaptic Ca²⁺ channel antibodies, improves with use, incremental response, think small cell lung cancer."},
{stem:`A 4-month-old girl is brought in with 3 days of constipation, poor feeding and a weak cry. Her mother says she has been "floppy." She has been given homemade herbal tea sweetened with honey to soothe her colic.

Exam shows ptosis, sluggish pupils, poor head control and decreased gag reflex. She is afebrile.`,q:"The cause of her weakness acts by:",
o:["Cleaving SNARE proteins and preventing ACh release","Blocking postsynaptic nicotinic receptors","Inhibiting acetylcholinesterase","Demyelinating peripheral nerves","Blocking voltage-gated Na⁺ channels"],a:0,
why:["Correct. Infant botulism: Clostridium botulinum spores in honey germinate in the infant gut and produce toxin. It cleaves SNAREs, causing descending flaccid paralysis.","Postsynaptic block is curare-like or myasthenic.","AChE inhibition causes cholinergic excess, not hypotonia with constipation.","Guillain-Barré is ascending and rare at this age.","Na⁺ channel toxins act within hours after ingestion of fish or shellfish."],
take:"No honey under 12 months. Botulinum toxin blocks ACh release: descending paralysis, ptosis, constipation."}]
});

MP.x("skm",{
flow:{t:"Excitation–contraction coupling and the cross-bridge cycle",s:[
["Muscle AP travels down T-tubules","The action potential spreads along the sarcolemma and deep into T-tubules."],
["DHP receptor senses voltage","L-type Ca²⁺ channels (DHPR) change shape. In skeletal muscle they are mechanically linked to the ryanodine receptor — no Ca²⁺ entry is needed."],
["RyR1 releases Ca²⁺","The SR releases Ca²⁺ through RyR1; cytosolic Ca²⁺ rises about 100-fold."],
["Ca²⁺ binds troponin C","Troponin shifts tropomyosin away from the myosin-binding sites on actin."],
["Cross-bridge forms and power stroke","Myosin (with ADP + Pi) binds actin; Pi release triggers the power stroke that pulls the thin filament toward the M line."],
["ATP releases myosin","ATP binds myosin and detaches it from actin. No ATP = rigor mortis."],
["ATP hydrolysis re-cocks the head","Myosin hydrolyzes ATP and returns to the high-energy position, ready for another cycle while Ca²⁺ stays high."],
["SERCA pumps Ca²⁺ back","Relaxation: SERCA returns Ca²⁺ to the SR, tropomyosin covers actin again."]]},
quiz:[
{q:"Rigor mortis occurs because:",o:["Ca²⁺ cannot be released","ATP is absent, so myosin cannot detach from actin","Troponin is degraded","Tropomyosin is permanently bound to myosin"],a:1,e:"ATP binding is required to release myosin from actin."},
{q:"During contraction, which band shortens?",o:["A band","H band","Thick filament","Thin filament"],a:1,e:"H and I bands shorten (and Z lines move closer). The A band (thick filament length) does not change."},
{q:"Tetanus (fused contraction) in skeletal muscle happens because:",o:["Each AP releases more Ca²⁺","Repeated stimulation keeps Ca²⁺ high before the muscle relaxes","Myosin becomes permanently bound","The refractory period is longer than the twitch"],a:1,e:"Skeletal muscle AP (~2 ms) is far shorter than the twitch (~100 ms), so summation and tetanus are possible."},
{q:"Type I (slow-twitch) muscle fibers are characterized by:",o:["Few mitochondria, glycolytic","Many mitochondria, high myoglobin, fatigue-resistant","Large diameter, fast fatigue","White color, used for sprinting"],a:1,e:"'One slow red ox': type I = slow, red (myoglobin), oxidative. Postural muscles and endurance training favor them."},
{q:"The length–tension relationship shows maximal active tension when:",o:["The sarcomere is maximally stretched","The sarcomere is maximally shortened","Actin and myosin overlap optimally (~2.0–2.2 µm)","There is no overlap"],a:2,e:"Optimal overlap gives the most cross-bridges. Too stretched = few overlaps; too short = filaments collide."},
{q:"Duchenne muscular dystrophy is caused by a mutation in:",o:["Titin","Dystrophin","Troponin T","RyR1"],a:1,e:"X-linked frameshift deletion in dystrophin, which anchors the cytoskeleton to the ECM; membranes tear during contraction. Gowers sign, calf pseudohypertrophy."},
{q:"Muscle force is graded mainly by:",o:["Changing AP amplitude","Recruiting more motor units and increasing firing frequency","Changing troponin affinity","Changing sarcomere length"],a:1,e:"Size principle: small motor units are recruited first, then larger ones; rate coding adds force."}],
cases:[
{stem:`A 5-year-old boy is evaluated because he falls frequently and has trouble climbing stairs. To stand up from the floor, he pushes himself up by walking his hands up his thighs. His calves are enlarged and firm. His maternal uncle used a wheelchair from age 12.

Serum creatine kinase is 18,000 U/L (normal < 200).`,q:"The defective protein normally functions to:",
o:["Link the actin cytoskeleton to the extracellular matrix through the sarcolemma","Release Ca²⁺ from the sarcoplasmic reticulum","Act as a molecular spring keeping thick filaments centered","Bind Ca²⁺ to move tropomyosin","Hydrolyze ATP on the myosin head"],a:0,
why:["Correct. Duchenne muscular dystrophy: absent dystrophin. Without the link, the membrane tears with contraction, CK leaks out, fibers die and are replaced by fat and fibrous tissue (pseudohypertrophy).","This is the ryanodine receptor.","This is titin.","This is troponin C.","This is myosin ATPase."],
take:"X-linked, Gowers sign, calf pseudohypertrophy, huge CK → dystrophin. Becker is a milder in-frame form."},
{stem:`A 19-year-old man collapses after an intense military training run in hot weather. His muscles are painful and swollen. Urine is dark brown; dipstick is strongly positive for blood, but microscopy shows no red cells.

Serum:
  Creatine kinase 85,000 U/L
  K⁺ 6.4 mEq/L
  Creatinine 2.3 mg/dL`,q:"Which mechanism best explains his hyperkalemia and dark urine?",
o:["Muscle cell membrane breakdown releasing K⁺ and myoglobin","Hemolysis releasing hemoglobin and K⁺","Increased aldosterone secretion","Metabolic alkalosis shifting K⁺ out of cells","Glomerulonephritis with hematuria"],a:0,
why:["Correct. Exertional rhabdomyolysis: damaged myocytes release K⁺, myoglobin, phosphate and CK. Myoglobin reads as 'blood' on dipstick but there are no RBCs, and it injures the tubules.","Hemolysis also gives a positive dipstick without RBCs, but the very high CK and muscle pain point to muscle.","Aldosterone lowers K⁺.","Alkalosis shifts K⁺ into cells.","Glomerulonephritis would show red cells and casts."],
take:"Heme-positive dipstick without RBCs + huge CK = rhabdomyolysis. Watch K⁺ and kidney function; give fluids."}]
});

MP.x("smooth",{
flow:{t:"Smooth muscle contraction and relaxation",s:[
["Ca²⁺ rises in the cytosol","Ca²⁺ enters through L-type channels and is released from the SR by IP₃ receptors (e.g., after α₁ or M₃ activation via Gq)."],
["Ca²⁺ binds calmodulin","There is no troponin in smooth muscle; calmodulin is the Ca²⁺ sensor."],
["MLCK is activated","Ca²⁺–calmodulin activates myosin light-chain kinase."],
["Myosin light chain is phosphorylated","Phosphorylated myosin can now bind actin and cycle — contraction."],
["Latch state holds tone","Dephosphorylated myosin still attached cycles slowly, maintaining tension with little ATP (sphincters, vessels)."],
["NO → cGMP → relaxation","Nitric oxide activates guanylyl cyclase; cGMP and PKG activate myosin light-chain phosphatase and lower Ca²⁺."],
["β₂ → cAMP inhibits MLCK","cAMP–PKA phosphorylates and inhibits MLCK — how albuterol relaxes bronchi."]]},
quiz:[
{q:"Nitroglycerin relaxes vascular smooth muscle by increasing:",o:["cAMP","cGMP","IP₃","Intracellular Ca²⁺"],a:1,e:"Nitrates release NO, which activates soluble guanylyl cyclase → cGMP → myosin light-chain phosphatase activation."},
{q:"Phenylephrine contracts vascular smooth muscle through:",o:["β₁ → Gs → cAMP","α₁ → Gq → IP₃ → Ca²⁺ release","M₂ → Gi","α₂ → Gs"],a:1,e:"α₁ receptors are Gq-coupled; IP₃ releases SR Ca²⁺ and DAG activates PKC."},
{q:"The latch state allows smooth muscle to:",o:["Contract faster than skeletal muscle","Maintain tension for long periods with low ATP use","Be tetanized","Contract without Ca²⁺ ever rising"],a:1,e:"Slow cycling of dephosphorylated attached cross-bridges keeps tone cheaply."},
{q:"Single-unit (visceral) smooth muscle is distinguished by:",o:["No gap junctions","Gap junctions coupling cells to contract as a unit","Each cell needing its own nerve fiber","Fine motor control like the iris"],a:1,e:"Gut, uterus, bladder and small vessels: electrical coupling via gap junctions, with pacemaker activity."},
{q:"Dihydropyridine Ca²⁺ channel blockers (e.g., amlodipine) mainly:",o:["Slow the heart rate","Relax arteriolar smooth muscle","Block RyR1","Inhibit MLC phosphatase"],a:1,e:"Dihydropyridines are vascular-selective, blocking L-type channels in arterioles and lowering TPR. Verapamil and diltiazem act more on the heart."},
{q:"Which enzyme removes the phosphate from myosin light chain to relax smooth muscle?",o:["MLCK","Myosin light-chain phosphatase","Protein kinase C","Phospholipase C"],a:1,e:"MLC phosphatase is activated by cGMP/PKG and inhibited by Rho kinase."},
{q:"Oxytocin contracts the uterus through:",o:["Gq-coupled receptors raising intracellular Ca²⁺","Gs-coupled receptors raising cAMP","Nuclear receptors","Tyrosine kinase receptors"],a:0,e:"Oxytocin receptors are Gq-coupled. Their number rises sharply at term. β₂ agonists (terbutaline) can relax the uterus."}],
cases:[
{stem:`A 31-year-old woman with asthma comes to the emergency department with wheezing and breathlessness after cleaning a dusty attic. She can speak only in short phrases. Respiratory rate is 28/min, SpO₂ 91% on room air, and there are diffuse expiratory wheezes.

She receives nebulized albuterol, and within 15 minutes her breathing improves.`,q:"At the cellular level, albuterol relaxed her airway smooth muscle by:",
o:["Raising cAMP, so PKA phosphorylates and inhibits myosin light-chain kinase","Raising cGMP through nitric oxide release","Blocking M₃ receptors and lowering IP₃","Activating Gq and releasing SR Ca²⁺","Blocking L-type Ca²⁺ channels directly"],a:0,
why:["Correct. β₂ → Gs → adenylyl cyclase → cAMP → PKA, which inhibits MLCK and lowers Ca²⁺, relaxing bronchial smooth muscle.","This is how nitrates and sildenafil work in vascular smooth muscle.","This describes ipratropium or tiotropium, which are antimuscarinic.","Gq activation would cause contraction.","Ca²⁺ channel blockers are not bronchodilators in practice."],
take:"In smooth muscle: cAMP relaxes (β₂), cGMP relaxes (NO), Gq/IP₃ contracts (α₁, M₃)."},
{stem:`A 66-year-old man has had chest pressure on exertion for 6 months. He takes isosorbide mononitrate daily and sublingual nitroglycerin as needed. He asks his doctor whether he can use a medication for erectile dysfunction that his friend uses.`,q:"Why is this combination dangerous?",
o:["Both drugs raise cGMP in vascular smooth muscle — nitrates increase its production and PDE-5 inhibitors block its breakdown — causing profound vasodilation","Both drugs block α₁ receptors","The PDE-5 inhibitor raises intracellular Ca²⁺","Nitrates block the metabolism of PDE-5 inhibitors in the liver","Both increase cAMP in cardiac myocytes, causing arrhythmias"],a:0,
why:["Correct. Nitrates → NO → more cGMP; sildenafil blocks PDE-5, which breaks down cGMP. Together they can drop blood pressure severely.","Neither drug is an α blocker (though α blockers with PDE-5 inhibitors also cause hypotension).","PDE-5 inhibition lowers Ca²⁺ effect via cGMP.","The interaction is pharmacodynamic, not metabolic.","The danger is hypotension, not cAMP-driven arrhythmia."],
take:"NO makes cGMP; PDE-5 breaks it down. Nitrates + PDE-5 inhibitors = dangerous hypotension."}]
});

MP.x("cardmus",{
curve:{t:"The ventricular myocyte action potential",x:"Time (ms)",y:"Membrane potential (mV)",xr:[0,400],yr:[-100,40],xt:[0,100,200,300,400],yt:[-90,-50,0,20],
pts:[[0,-90],[15,-90],[22,-60],[28,20],[34,25],[45,8],[70,5],[150,2],[210,-5],[250,-25],[280,-60],[300,-85],[330,-90],[400,-90]],
m:[[1,"Phase 4: rest","Stable −90 mV via inward-rectifier K⁺ (I_K1) channels. Ventricular cells do not have pacemaker current."],
[4,"Phase 0: upstroke","Fast voltage-gated Na⁺ channels open. Class I antiarrhythmics slow this phase."],
[5,"Phase 1: notch","Na⁺ channels inactivate and transient outward K⁺ current (I_to) causes brief repolarization."],
[8,"Phase 2: plateau","L-type Ca²⁺ influx balances K⁺ efflux. This Ca²⁺ triggers SR release (Ca²⁺-induced Ca²⁺ release). Long plateau = long refractory period = no tetany."],
[11,"Phase 3: repolarization","Ca²⁺ channels close; delayed-rectifier K⁺ (I_Kr, I_Ks) currents dominate. Class III drugs block these and prolong QT."],
[13,"Back to phase 4","The cell is excitable again; the ECG T wave marks this repolarization."]]},
flow:{t:"Calcium-induced calcium release in a heartbeat",s:[
["AP spreads into T-tubules","Depolarization reaches the L-type Ca²⁺ channels (DHPR) in T-tubules."],
["Trigger Ca²⁺ enters","Unlike skeletal muscle, a small amount of extracellular Ca²⁺ must flow in."],
["RyR2 releases SR Ca²⁺","The trigger Ca²⁺ opens RyR2, releasing a much larger amount of Ca²⁺ from the SR."],
["Troponin C binds Ca²⁺","Cross-bridges cycle and the myocyte contracts. More Ca²⁺ = more force (contractility)."],
["SERCA2a refills the SR","Phospholamban normally brakes SERCA; PKA phosphorylation (β₁) releases the brake, speeding relaxation."],
["NCX removes Ca²⁺","The Na⁺/Ca²⁺ exchanger pushes Ca²⁺ out of the cell. Digoxin slows this, leaving more Ca²⁺ for the next beat."]]},
quiz:[
{q:"Which phase of the ventricular action potential is mainly due to L-type Ca²⁺ influx?",o:["Phase 0","Phase 1","Phase 2","Phase 4"],a:2,e:"Phase 2 plateau: Ca²⁺ in balances K⁺ out."},
{q:"Positive inotropy from β₁ stimulation is mainly due to:",o:["More fast Na⁺ channels opening","PKA phosphorylation of L-type Ca²⁺ channels and phospholamban","Inhibition of RyR2","Decreased troponin C affinity"],a:1,e:"More trigger Ca²⁺ and more SR loading = stronger contraction; faster SERCA = faster relaxation (lusitropy)."},
{q:"Cardiac muscle cells are electrically coupled through:",o:["Desmosomes only","Gap junctions in intercalated discs","T-tubules","Chemical synapses"],a:1,e:"Gap junctions (connexins) let current spread so the heart acts as a functional syncytium."},
{q:"Digoxin increases contractility by:",o:["Activating β₁ receptors","Inhibiting the Na⁺/K⁺-ATPase so less Ca²⁺ leaves via NCX","Opening RyR2 directly","Blocking L-type Ca²⁺ channels"],a:1,e:"Higher intracellular Na⁺ reduces the NCX gradient, Ca²⁺ accumulates and SR stores increase."},
{q:"Compared with skeletal muscle, cardiac muscle:",o:["Has no T-tubules","Requires extracellular Ca²⁺ to contract","Can be tetanized","Uses calmodulin instead of troponin"],a:1,e:"Ca²⁺-induced Ca²⁺ release needs trigger Ca²⁺. Remove extracellular Ca²⁺ and the heart stops contracting."},
{q:"Class III antiarrhythmics (amiodarone, sotalol) prolong which phase?",o:["Phase 0","Phase 3","Phase 4","Phase 1 only"],a:1,e:"K⁺ channel blockade delays repolarization, prolonging the AP and QT interval — risk of torsades."},
{q:"Which change increases cardiac contractility?",o:["β₁ blockade","Increased extracellular Ca²⁺","Acidosis","Hypoxia"],a:1,e:"More trigger Ca²⁺ means more SR release. Acidosis and hypoxia depress contractility; β blockers reduce it."}],
cases:[
{stem:`A 78-year-old woman with heart failure and atrial fibrillation takes digoxin, furosemide and lisinopril. She comes in with nausea, loss of appetite and seeing yellow halos around lights. Pulse is 48/min and irregular.

Serum K⁺ 3.1 mEq/L; creatinine 2.0 mg/dL (baseline 1.2). Digoxin level is markedly elevated. ECG shows frequent ventricular ectopic beats.`,q:"Which factor most directly increased her sensitivity to digoxin?",
o:["Hypokalemia, because digoxin binds the Na⁺/K⁺-ATPase more easily when K⁺ is low","Hyperkalemia competing with digoxin at the pump","Low intracellular Ca²⁺ in her myocytes","Reduced β₁ receptor density","Increased hepatic metabolism of digoxin"],a:0,
why:["Correct. Digoxin and K⁺ compete for the same site on the pump. Low K⁺ (from furosemide) increases digoxin binding and toxicity. Her worsening kidney function also raised the level, since digoxin is renally cleared.","High K⁺ reduces digoxin binding; severe toxicity causes hyperkalemia, but it does not cause sensitivity.","Toxicity reflects too much intracellular Ca²⁺, which triggers delayed afterdepolarizations.","β receptor density does not change digoxin binding.","Digoxin is mainly cleared by the kidney, not the liver."],
take:"Hypokalemia and kidney failure both predispose to digoxin toxicity. Check K⁺ and creatinine in anyone on digoxin."},
{stem:`A 58-year-old man in cardiogenic shock after a large anterior myocardial infarction has blood pressure 82/50 mm Hg, cold extremities and reduced urine output. Echocardiogram shows an ejection fraction of 20%.

He is started on dobutamine infusion; cardiac output increases.`,q:"Dobutamine improved contraction in his surviving myocytes mainly by:",
o:["β₁ → Gs → cAMP → PKA phosphorylating L-type Ca²⁺ channels and phospholamban","Inhibiting phosphodiesterase-3 directly","α₁-mediated vasoconstriction raising coronary perfusion","Blocking the Na⁺/K⁺-ATPase","Sensitizing troponin C to Ca²⁺ without changing Ca²⁺ levels"],a:0,
why:["Correct. Dobutamine is mainly a β₁ agonist. PKA increases Ca²⁺ entry and SR loading (more force) and phosphorylates phospholamban (faster relaxation).","This is milrinone, which also raises cAMP but by blocking its breakdown.","Dobutamine has little net α effect and may lower SVR slightly.","That is digoxin.","That is levosimendan, a Ca²⁺ sensitizer."],
take:"Inotropes raise contractility by adding Ca²⁺ (β₁, PDE-3 inhibitors, digoxin) or making troponin more sensitive to it."}]
});
