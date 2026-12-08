/* Unit 4 extras: Respiratory physiology */
MP.x("lungvol",{
curve:{t:"Reading a spirogram",x:"Time (s)",y:"Lung volume (L)",xr:[0,30],yr:[0,6.5],xt:[0,10,20,30],yt:[1.2,2.4,3,6],
pts:[[0,2.4],[2,2.9],[4,2.4],[6,2.9],[8,2.4],[11,6.0],[13.5,3.6],[16,1.2],[19,2.0],[21,2.4],[23,2.9],[25,2.4],[30,2.4]],
m:[[1,"Tidal volume","Quiet breaths move ~500 mL (about 7 mL/kg)."],
[2,"FRC","Functional residual capacity (~2.4 L): where the lung's inward recoil and the chest wall's outward recoil balance. Includes ERV + RV."],
[5,"TLC","A maximal inspiration fills to total lung capacity (~6 L). The extra above tidal is the inspiratory reserve volume."],
[7,"RV after maximal expiration","Even maximal expiration leaves ~1.2 L of residual volume. Spirometry cannot measure RV, FRC or TLC — use helium dilution or plethysmography."],
[9,"Vital capacity","TLC − RV ≈ 4.8 L: the most you can exhale after a full breath in."],
[11,"Back to tidal breathing","The system returns to FRC, the resting point of the respiratory system."]]},
flow:{t:"One quiet breath: pressures and flow",s:[
["Diaphragm contracts","The phrenic nerve (C3–C5) fires; the diaphragm descends and the chest expands."],
["Intrapleural pressure falls","From about −5 to −8 cm H₂O."],
["Alveolar pressure becomes negative","About −1 cm H₂O compared with the atmosphere."],
["Air flows in","Air moves down the pressure gradient until alveolar pressure returns to zero at end-inspiration."],
["Diaphragm relaxes","Quiet expiration is passive: elastic recoil of the lung compresses alveolar gas."],
["Alveolar pressure becomes positive","Air flows out until the system rests at FRC again."],
["Forced expiration","Abdominal and internal intercostal muscles push intrapleural pressure positive; airways can be compressed (dynamic compression)."]]},
quiz:[
{q:"Which lung capacity is the sum of tidal volume and inspiratory reserve volume?",o:["Vital capacity","Inspiratory capacity","FRC","Total lung capacity"],a:1,e:"IC = TV + IRV. FRC = ERV + RV; VC = IRV + TV + ERV."},
{q:"An FEV₁/FVC ratio of 0.55 suggests:",o:["Restrictive disease","Obstructive disease","Normal lungs","Neuromuscular weakness"],a:1,e:"Ratio < 0.7 = obstruction (COPD, asthma). Restriction keeps or raises the ratio."},
{q:"In pulmonary fibrosis, FRC and TLC are:",o:["Increased","Decreased","Unchanged","TLC up, FRC down"],a:1,e:"Stiff lungs recoil more, shrinking all volumes; FEV₁/FVC is normal or high."},
{q:"Anatomic dead space in an adult is about:",o:["50 mL","150 mL","500 mL","1,200 mL"],a:1,e:"About 1 mL per pound of body weight; conducting airways do not exchange gas."},
{q:"Physiologic dead space is calculated with the Bohr equation:",o:["VD/VT = (PaCO₂ − PECO₂)/PaCO₂","VD/VT = PaO₂/PAO₂","VD = VT × RR","VD/VT = FEV₁/FVC"],a:0,e:"The more mixed expired CO₂ is diluted by dead space gas, the larger VD/VT."},
{q:"Normal quiet expiration is driven by:",o:["Internal intercostal muscles","Abdominal muscles","Passive elastic recoil","Diaphragm contraction"],a:2,e:"Only forced expiration uses muscles."},
{q:"Minute ventilation for VT 500 mL and RR 14/min is:",o:["7.0 L/min","5.0 L/min","3.5 L/min","14 L/min"],a:0,e:"500 × 14 = 7,000 mL/min. Alveolar ventilation would be (500 − 150) × 14 = 4.9 L/min."}],
cases:[
{stem:`A 66-year-old man with 60 pack-years of smoking has 3 years of progressive breathlessness. He is thin, breathes through pursed lips and uses accessory muscles. Chest is barrel-shaped; breath sounds are distant.

Pulmonary function tests:
  FEV₁ 42% predicted
  FEV₁/FVC 0.48
  TLC 128% predicted
  RV 190% predicted
  DLCO 45% predicted`,q:"Why is his residual volume so high?",
o:["Loss of elastic recoil lets small airways collapse early in expiration, trapping air","Stronger expiratory muscles prevent full exhalation","Increased surfactant keeps alveoli open","Fibrosis stiffens the lung","Diaphragm paralysis"],a:0,
why:["Correct. Emphysema destroys alveolar walls, which normally tether small airways open. During expiration, airways close early (dynamic compression), trapping air: high RV, FRC and TLC.","Muscles are not stronger; they are at a mechanical disadvantage.","Surfactant is not increased.","Fibrosis reduces volumes.","Diaphragm paralysis reduces TLC."],
take:"Obstruction = air trapping: ↑ RV, ↑ FRC, ↑ TLC, FEV₁/FVC < 0.7. Emphysema also lowers DLCO."},
{stem:`A 34-year-old woman has 1 week of progressive leg weakness that began after a diarrheal illness, now with difficulty breathing. Reflexes are absent. She is alert. Respiratory rate is 30/min and shallow; she cannot count to 10 in one breath.

Spirometry at bedside: forced vital capacity 1.1 L (predicted 3.8 L). Arterial blood gas: pH 7.32, PaCO₂ 52 mm Hg.`,q:"Which pattern best describes her respiratory problem?",
o:["Extraparenchymal restriction from respiratory muscle weakness with hypoventilation","Obstructive disease with air trapping","Intrinsic lung restriction from fibrosis","V/Q mismatch from pulmonary embolism","Increased dead space from emphysema"],a:0,
why:["Correct. Guillain-Barré syndrome weakens the diaphragm. Vital capacity falls, alveolar ventilation drops, and CO₂ rises. FVC < 15–20 mL/kg is a sign she may need intubation.","Nothing suggests obstruction.","The lungs themselves are normal.","PE causes hypoxemia with low CO₂ typically.","No history of emphysema."],
take:"Neuromuscular weakness gives a restrictive pattern with normal lungs. Follow FVC; rising PaCO₂ means ventilatory failure."}]
});

MP.x("compliance",{
flow:{t:"How surfactant keeps alveoli open",s:[
["Surface tension wants to collapse alveoli","Water molecules at the air-liquid interface pull together."],
["Laplace's law","P = 2T / r. For the same tension, a small alveolus has higher collapsing pressure than a big one."],
["Without surfactant, small alveoli empty into big ones","Atelectasis spreads and lungs become stiff."],
["Type II pneumocytes secrete surfactant","Mainly dipalmitoylphosphatidylcholine (lecithin), made from about week 26 and mature by week 35."],
["Surfactant lowers T more in small alveoli","As an alveolus shrinks, surfactant concentrates and tension falls further, stabilizing it."],
["Compliance rises","Less pressure is needed to inflate the lungs; work of breathing falls."],
["Deficiency causes NRDS","Premature infants: grunting, retractions, ground-glass x-ray. Prevent with maternal steroids; treat with surfactant."]]},
quiz:[
{q:"Lung compliance is decreased in:",o:["Emphysema","Normal aging","Pulmonary fibrosis","Asthma"],a:2,e:"Fibrosis makes lungs stiff. Emphysema and aging increase compliance."},
{q:"According to Laplace's law, collapsing pressure is greatest in:",o:["Large alveoli with low tension","Small alveoli with high tension","Large alveoli with high tension","Bronchi"],a:1,e:"P = 2T/r; small radius and high tension both raise collapsing pressure."},
{q:"Airway resistance is lowest at:",o:["Residual volume","FRC","High lung volumes (near TLC)","It doesn't vary"],a:2,e:"Radial traction from stretched lung pulls airways open at high volumes."},
{q:"Inhaling helium-oxygen (heliox) reduces airway resistance in large airways because it:",o:["Increases density","Lowers gas density, reducing turbulence","Dilates bronchial smooth muscle","Increases surfactant"],a:1,e:"Turbulent flow depends on density; heliox makes flow more laminar."},
{q:"Parasympathetic stimulation of airways causes:",o:["Bronchodilation via β₂","Bronchoconstriction via M₃","No effect","Decreased mucus"],a:1,e:"Vagal ACh on M₃ constricts and increases secretions; ipratropium blocks this."},
{q:"Maternal glucocorticoids before preterm birth:",o:["Suppress surfactant","Accelerate fetal surfactant production","Cause NRDS","Have no lung effect"],a:1,e:"Betamethasone given 24–48 h before delivery reduces NRDS."},
{q:"Chest wall compliance is reduced in:",o:["Kyphoscoliosis and obesity","Emphysema","Asthma","Bronchiectasis"],a:0,e:"These are extraparenchymal restrictive causes."}],
cases:[
{stem:`A 31-week-gestation boy is delivered after unexpected preterm labor. His mother received no medications before delivery. Within an hour he develops grunting, nasal flaring, intercostal retractions and cyanosis. Respiratory rate is 76/min.

Chest x-ray: diffuse ground-glass opacities with air bronchograms and low lung volumes.`,q:"Which therapy addresses the primary cause of his condition?",
o:["Intratracheal surfactant","Nebulized albuterol","IV furosemide","Inhaled nitric oxide alone","IV antibiotics"],a:0,
why:["Correct. Neonatal respiratory distress syndrome: lack of surfactant raises surface tension, causing alveolar collapse, low compliance and hypoxemia. Exogenous surfactant plus CPAP is the treatment.","Bronchospasm is not the problem.","There is no fluid overload.","Inhaled NO treats pulmonary hypertension; it is not the main fix.","Antibiotics are often started until sepsis is excluded, but they do not fix surfactant deficiency."],
take:"Prematurity → low surfactant → high surface tension → collapse. Prevent with antenatal steroids; treat with surfactant."},
{stem:`A 59-year-old man has 2 years of progressive dry cough and breathlessness. He has finger clubbing. There are fine 'Velcro-like' inspiratory crackles at both lung bases.

PFTs: FVC 58% predicted, FEV₁/FVC 0.88, TLC 60% predicted, DLCO 40% predicted. High-resolution CT shows a basal subpleural honeycomb pattern.`,q:"Which change in lung mechanics best describes his disease?",
o:["Decreased compliance with increased elastic recoil","Increased compliance with decreased elastic recoil","Increased airway resistance with air trapping","Normal compliance with chest wall restriction","Increased surfactant production"],a:0,
why:["Correct. Idiopathic pulmonary fibrosis: collagen deposition stiffens the lung. Higher recoil pulls airways open, so the FEV₁/FVC ratio is normal or high, while volumes and DLCO fall.","That describes emphysema.","That is obstruction.","The problem is the lung itself, with crackles and honeycombing.","Surfactant is not increased."],
take:"Fibrosis = stiff lung: low compliance, high recoil, small volumes, FEV₁/FVC normal or high, low DLCO."}]
});

MP.x("gasx",{
flow:{t:"How an O₂ molecule gets from air to hemoglobin",s:[
["Inspired air","PIO₂ = FiO₂ × (Patm − PH₂O) = 0.21 × (760 − 47) ≈ 150 mm Hg."],
["Alveolar gas","CO₂ added by the blood dilutes O₂: PAO₂ = 150 − PaCO₂/0.8 ≈ 100 mm Hg."],
["Across the membrane","O₂ diffuses through alveolar epithelium, interstitium and capillary endothelium (Fick's law: area × gradient / thickness)."],
["Into plasma","A little dissolves (0.003 mL/dL per mm Hg)."],
["Onto hemoglobin","Most O₂ binds Hb. Equilibrium happens in the first 1/3 of capillary transit — perfusion-limited normally."],
["A–a gradient","Arterial PO₂ (~95) is a little below alveolar due to normal shunt (bronchial and Thebesian veins). Normal A–a gradient is about 5–15 mm Hg, higher with age."]]},
quiz:[
{q:"Which gas is diffusion-limited and used to measure diffusing capacity?",o:["N₂O","CO","O₂ at rest","CO₂"],a:1,e:"CO binds Hb so avidly that its partial pressure in blood stays near zero — uptake depends only on the membrane."},
{q:"DLCO is decreased in:",o:["Asthma","Polycythemia","Emphysema","Pulmonary hemorrhage"],a:2,e:"Loss of alveolar surface area lowers DLCO. Asthma is normal or high; hemorrhage and polycythemia raise it."},
{q:"At high altitude, the main reason O₂ transfer may become diffusion-limited during exercise is:",o:["A lower alveolar PO₂ gradient and shorter transit time","More surfactant","Thinner membrane","Higher hemoglobin"],a:0,e:"Low driving gradient plus fast capillary transit can prevent full equilibration."},
{q:"A patient breathing room air has PaO₂ 60 and PaCO₂ 40. The A–a gradient is about:",o:["10 mm Hg","40 mm Hg","90 mm Hg","0 mm Hg"],a:1,e:"PAO₂ = 150 − 40/0.8 = 100; A–a = 100 − 60 = 40 mm Hg (elevated)."},
{q:"A normal A–a gradient with hypoxemia suggests:",o:["Shunt","Pulmonary fibrosis","Hypoventilation or high altitude","V/Q mismatch"],a:2,e:"When alveolar PO₂ itself is low, the gradient stays normal."},
{q:"CO₂ diffuses about 20× faster than O₂ because it:",o:["Has a much higher solubility","Is smaller","Has a larger partial pressure gradient","Binds hemoglobin"],a:0,e:"CO₂'s solubility outweighs its slightly higher molecular weight, so CO₂ retention from diffusion problems is rare."},
{q:"Breathing 100% O₂ at sea level gives an expected PAO₂ of about:",o:["150 mm Hg","300 mm Hg","660 mm Hg","760 mm Hg"],a:2,e:"(760 − 47) × 1.0 − 40/0.8 ≈ 713 − 50 ≈ 663 mm Hg."}],
cases:[
{stem:`A 33-year-old man is found unresponsive in his apartment. He has a history of opioid use disorder. Respiratory rate is 5/min and shallow; pupils are pinpoint. SpO₂ 84% on room air.

ABG (room air): pH 7.21, PaCO₂ 72 mm Hg, PaO₂ 50 mm Hg, HCO₃⁻ 28 mEq/L.`,q:"What is his A–a gradient and what does it show?",
o:["About 10 mm Hg — hypoxemia is explained by hypoventilation alone","About 50 mm Hg — shunt","About 30 mm Hg — V/Q mismatch","About 100 mm Hg — diffusion limitation","About 0 — measurement error"],a:0,
why:["Correct. PAO₂ = 150 − 72/0.8 = 150 − 90 = 60. A–a = 60 − 50 = 10 mm Hg, normal. His lungs are fine; the opioid suppressed the respiratory drive. Naloxone is the treatment.","Shunt raises the A–a gradient.","V/Q mismatch would widen it too; his gradient is normal.","Diffusion problems widen the gradient.","The numbers are consistent."],
take:"Hypoxemia with a normal A–a gradient = hypoventilation (or high altitude). Raise ventilation and both PaCO₂ and PaO₂ correct."},
{stem:`A 44-year-old woman with systemic sclerosis has 1 year of progressive breathlessness on exertion. Lungs are clear on auscultation. Chest x-ray is normal. Spirometry and lung volumes are normal.

DLCO is 38% predicted. Echocardiogram shows an estimated pulmonary artery systolic pressure of 62 mm Hg. On a 6-minute walk her SpO₂ falls from 96% to 85%.`,q:"Why does her oxygen saturation fall mostly with exercise?",
o:["Faster capillary transit during exercise prevents full O₂ equilibration across a reduced vascular bed","Exercise causes bronchospasm","Exercise lowers alveolar PO₂ by hypoventilation","Exercise increases dead space by raising tidal volume","Hemoglobin affinity rises with exercise"],a:0,
why:["Correct. Pulmonary vascular disease (pulmonary arterial hypertension in scleroderma) reduces the capillary bed and DLCO. At rest blood has time to equilibrate; during exercise cardiac output rises and transit time shortens, so O₂ transfer becomes diffusion-limited.","Spirometry is normal.","Exercise increases ventilation.","Higher tidal volume reduces dead space fraction.","Exercise shifts the curve right (lower affinity)."],
take:"Isolated low DLCO with normal spirometry suggests pulmonary vascular disease. Desaturation appears first with exercise."}]
});

MP.x("vq",{
flow:{t:"From top to bottom of an upright lung",s:[
["Gravity sets the gradient","Both ventilation and blood flow increase toward the base, but perfusion increases more steeply."],
["Apex: V/Q ≈ 3","Under-perfused relative to ventilation: high PAO₂ (~130), low PACO₂. Reactivation TB favors the oxygen-rich apex."],
["Middle: V/Q ≈ 1","Well matched."],
["Base: V/Q ≈ 0.6","Relatively over-perfused: lower PAO₂, higher PACO₂."],
["Dead space extreme: V/Q = ∞","Ventilation without perfusion — pulmonary embolism."],
["Shunt extreme: V/Q = 0","Perfusion without ventilation — pneumonia, atelectasis, ARDS. 100% O₂ barely helps."],
["Hypoxic vasoconstriction corrects mismatch","Pulmonary arterioles constrict in poorly ventilated regions, sending blood to better areas."]]},
quiz:[
{q:"Which zone of the lung has alveolar pressure greater than arterial pressure?",o:["Zone 1","Zone 2","Zone 3","None"],a:0,e:"Zone 1 (PA > Pa > Pv) has no flow — occurs with hemorrhage or positive-pressure ventilation."},
{q:"A foreign body completely blocking a bronchus causes:",o:["Dead space","Shunt (V/Q = 0) in that segment","V/Q = ∞","Normal V/Q"],a:1,e:"Blood keeps flowing through unventilated alveoli."},
{q:"The hypoxemia of shunt is characterized by:",o:["Good response to 100% O₂","Poor response to 100% O₂","Normal A–a gradient","Low PaCO₂ always"],a:1,e:"Shunted blood never meets the extra O₂."},
{q:"Pulmonary embolism typically produces which ABG?",o:["High PaCO₂, low PaO₂","Low PaCO₂, low PaO₂, raised A–a gradient","Normal ABG always","Metabolic alkalosis"],a:1,e:"Hypoxemia with respiratory alkalosis from hyperventilation is typical."},
{q:"In which region is PAO₂ highest in an upright person?",o:["Apex","Base","Middle","Equal everywhere"],a:0,e:"High V/Q at the apex = high alveolar O₂."},
{q:"Lying a patient with right lung pneumonia on their left side ('good lung down') improves oxygenation because:",o:["Gravity sends more blood to the healthy dependent lung","It reduces dead space","It increases surfactant","It raises cardiac output"],a:0,e:"Matching more perfusion to the ventilated lung reduces shunt."},
{q:"Hypoxic pulmonary vasoconstriction differs from systemic vessels, which respond to hypoxia by:",o:["Also constricting","Dilating","Not responding","Rupturing"],a:1,e:"Systemic vessels dilate to hypoxia to increase delivery; pulmonary vessels constrict to divert blood."}],
cases:[
{stem:`A 52-year-old woman has sudden pleuritic chest pain and breathlessness on day 4 after knee replacement surgery. Pulse is 118/min; respiratory rate 28/min; SpO₂ 89% on room air. Her right calf is swollen.

ABG: pH 7.49, PaCO₂ 30 mm Hg, PaO₂ 62 mm Hg. CT angiography confirms a pulmonary embolus.`,q:"Why is her PaCO₂ low rather than high?",
o:["Hypoxemia and lung receptor stimulation drive hyperventilation, and CO₂ is cleared easily by well-ventilated regions","The embolus increases CO₂ diffusion","Dead space lowers CO₂ production","Metabolic alkalosis lowered her CO₂","Shunt removes CO₂"],a:0,
why:["Correct. Increased ventilatory drive (pain, J-receptors, hypoxemia) lowers PaCO₂. CO₂ is easily offloaded by the remaining lung, while O₂ uptake cannot be compensated because Hb in high-V/Q areas is already saturated.","Emboli do not change CO₂ diffusion.","Dead space does not change CO₂ production.","There is no primary metabolic alkalosis; pH is from the respiratory change.","Shunt would raise, not lower, CO₂."],
take:"PE: hypoxemia + respiratory alkalosis. Overbreathing fixes CO₂ but not O₂."},
{stem:`A 70-year-old man with severe right lower lobe pneumonia is on 100% O₂ by non-rebreather mask. His SpO₂ remains 86%. Chest x-ray shows a dense consolidation of the entire right lower lobe.

ABG on FiO₂ 1.0: PaO₂ 58 mm Hg, PaCO₂ 36 mm Hg.`,q:"Which mechanism best explains why high-flow oxygen is not fixing his hypoxemia?",
o:["Right-to-left intrapulmonary shunt through consolidated alveoli","Hypoventilation","Diffusion limitation","High altitude","Increased dead space"],a:0,
why:["Correct. Alveoli full of pus are not ventilated, but still perfused (V/Q = 0). That blood bypasses the extra O₂ and mixes with oxygenated blood. A large shunt responds poorly to 100% O₂.","PaCO₂ is normal.","Diffusion limitation responds well to O₂.","He is at sea level.","Dead space does not cause hypoxemia that resists O₂."],
take:"Refractory hypoxemia on 100% O₂ = shunt. Treat the cause; PEEP can open collapsed alveoli."}]
});

MP.x("o2",{
curve:{t:"The oxygen–hemoglobin dissociation curve",x:"PO₂ (mm Hg)",y:"Hb O₂ saturation (%)",xr:[0,100],yr:[0,100],xt:[0,20,27,40,60,100],yt:[0,25,50,75,90,100],
pts:[[0,0],[10,13],[20,35],[27,50],[40,75],[50,84],[60,90],[80,96],[100,98]],
ex:[{m:5,lab:"Right shift",pts:[[0,0],[10,9],[20,26],[27,37],[35,50],[50,76],[60,84],[80,93],[100,97]],at:5}],
m:[[2,"Exercising muscle","At PO₂ 20, Hb is only ~35% saturated — the steep part of the curve unloads lots of O₂."],
[3,"P50 = 27 mm Hg","Half saturation. A higher P50 means lower affinity."],
[4,"Mixed venous blood","PO₂ 40 gives ~75% saturation: tissues took about 25% of the O₂ at rest."],
[6,"The 60/90 rule","Below PO₂ 60 (SpO₂ 90%) saturation falls steeply — why 60 is the threshold for supplemental oxygen."],
[8,"Arterial blood","PO₂ 100 gives ~98% saturation. The flat top protects loading even if alveolar PO₂ falls a bit."],
[8,"Right shift","↑CO₂, ↑H⁺ (Bohr effect), ↑temperature and ↑2,3-BPG lower affinity — more O₂ released in active tissues. Fetal Hb and CO shift left."]]},
flow:{t:"How CO₂ travels from tissue to lung",s:[
["CO₂ enters red cells","Tissue CO₂ diffuses into plasma and red blood cells."],
["Carbonic anhydrase","CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻, fast inside the RBC."],
["H⁺ is buffered by Hb","Deoxyhemoglobin is a better buffer and binds H⁺ (Haldane effect), which also favors O₂ release (Bohr effect)."],
["Chloride shift","HCO₃⁻ leaves the RBC in exchange for Cl⁻ (band 3). ~70% of CO₂ is carried as plasma HCO₃⁻."],
["Carbamino and dissolved CO₂","~20% binds Hb as carbaminohemoglobin; ~10% stays dissolved."],
["In the lung, reverse it all","O₂ binding releases H⁺ from Hb (Haldane); HCO₃⁻ re-enters the cell, re-forms CO₂, which is exhaled."]]},
quiz:[
{q:"Fetal hemoglobin has a higher O₂ affinity because it:",o:["Binds 2,3-BPG less strongly","Binds more CO₂","Has more iron","Lacks β chains entirely and cannot bind O₂"],a:0,e:"HbF (α₂γ₂) binds 2,3-BPG poorly, shifting its curve left so it can take O₂ from maternal blood."},
{q:"O₂ content (mL/dL) is calculated mainly from:",o:["PaO₂ alone","1.34 × Hb × SaO₂ (+ 0.003 × PaO₂)","Cardiac output × Hb","Hb × PaCO₂"],a:1,e:"Hb-bound O₂ dominates; dissolved O₂ is tiny at normal PaO₂."},
{q:"Carbon monoxide poisoning causes:",o:["Normal O₂ content","Reduced O₂ content and a left-shifted curve","Low PaO₂","A right-shifted curve"],a:1,e:"CO occupies binding sites and increases affinity of the remaining sites — less delivered. PaO₂ and pulse oximetry can look normal."},
{q:"Methemoglobinemia is caused by iron in the:",o:["Ferrous (Fe²⁺) state","Ferric (Fe³⁺) state","Zinc-bound state","Normal state but with CO"],a:1,e:"Fe³⁺ cannot bind O₂; chocolate-colored blood, SpO₂ ~85%. Treat with methylene blue. Causes: dapsone, nitrites, local anesthetics."},
{q:"Which factor shifts the curve to the left?",o:["Fever","Acidosis","Hypothermia","Increased 2,3-BPG"],a:2,e:"Left shift: ↓ temp, ↓ H⁺, ↓ CO₂, ↓ 2,3-BPG, HbF, CO, MetHb."},
{q:"Polycythemia raises O₂ content but leaves PaO₂ and SaO₂:",o:["Increased","Decreased","Normal","Unmeasurable"],a:2,e:"PaO₂ depends on alveolar gas and lung function; SaO₂ depends on PaO₂. Only content changes with Hb."},
{q:"Cyanide toxicity causes high venous O₂ because it:",o:["Binds hemoglobin","Blocks cytochrome c oxidase so tissues cannot use O₂","Shifts the curve right","Increases ventilation"],a:1,e:"Cells cannot use O₂ (histotoxic hypoxia): lactic acidosis with bright red venous blood."}],
cases:[
{stem:`A 46-year-old man is brought from a house fire. He is confused and has a headache. There is soot around his nose. SpO₂ by pulse oximeter is 99% on room air.

ABG: PaO₂ 98 mm Hg, PaCO₂ 32 mm Hg, pH 7.30; lactate 8 mmol/L. Co-oximetry: carboxyhemoglobin 32%.`,q:"Why does pulse oximetry read normal?",
o:["Standard pulse oximeters read carboxyhemoglobin as oxyhemoglobin","CO increases PaO₂","CO shifts the curve right","CO increases hemoglobin concentration","Smoke inhalation increases O₂ diffusion"],a:0,
why:["Correct. COHb absorbs light at a similar wavelength to O₂Hb, so the oximeter reports falsely high saturation. Co-oximetry is needed. Treat with 100% O₂ (or hyperbaric O₂).","PaO₂ reflects dissolved O₂ and stays normal, but that is not why the oximeter is wrong.","CO shifts the curve left.","CO does not change Hb concentration.","No."],
take:"In CO poisoning, PaO₂ and SpO₂ can both look normal while O₂ content and delivery are severely reduced."},
{stem:`A 25-year-old woman develops headache, dizziness and blue-gray lips 1 hour after a dental procedure with topical benzocaine spray. SpO₂ reads 85% and does not rise with 100% oxygen. PaO₂ on the ABG is 340 mm Hg. Her arterial blood looks chocolate-brown.`,q:"Which is the most appropriate treatment and its mechanism?",
o:["Methylene blue, which reduces Fe³⁺ back to Fe²⁺","Hyperbaric oxygen, which displaces CO from Hb","Hydroxocobalamin, which binds cyanide","Sodium bicarbonate, which shifts the curve left","Exchange transfusion as first-line"],a:0,
why:["Correct. Benzocaine oxidizes Hb iron to Fe³⁺ (methemoglobin), which cannot carry O₂ and shifts the remaining Hb curve left. Methylene blue (via NADPH-methemoglobin reductase) reduces it back.","CO poisoning is treated with O₂; it gives cherry-red, not brown, blood.","For cyanide toxicity.","Bicarbonate is not a treatment for methemoglobinemia.","Exchange transfusion is reserved for severe cases where methylene blue fails or is contraindicated (G6PD deficiency)."],
take:"SpO₂ stuck ~85%, high PaO₂, chocolate blood after an oxidizing drug = methemoglobinemia → methylene blue."}]
});

MP.x("control",{
flow:{t:"Feedback loop: what happens when PaCO₂ rises",s:[
["PaCO₂ rises","Hypoventilation or increased CO₂ production."],
["CO₂ crosses the blood–brain barrier","CO₂ diffuses freely into CSF; H⁺ and HCO₃⁻ do not."],
["CSF pH falls","CO₂ + H₂O → H⁺ + HCO₃⁻; CSF has little protein buffer."],
["Central chemoreceptors fire","Ventral surface of the medulla senses H⁺ — responsible for about 70% of the CO₂ drive."],
["Medullary centers increase output","Dorsal respiratory group (inspiration) and ventral group (forced breathing) drive the phrenic and intercostal nerves."],
["Ventilation increases","Rate and depth rise; PaCO₂ falls back toward 40."],
["In chronic CO₂ retention","CSF HCO₃⁻ rises and pH normalizes; patients then rely more on the hypoxic drive."]]},
quiz:[
{q:"Peripheral chemoreceptors are located in the:",o:["Medulla","Carotid and aortic bodies","Pons","Alveolar walls"],a:1,e:"Carotid bodies (via CN IX) are the main sensors for low PaO₂ and also respond to H⁺ and CO₂."},
{q:"The apneustic center is in the:",o:["Medulla","Lower pons","Cortex","Spinal cord"],a:1,e:"Lower pons promotes prolonged inspiration; pneumotaxic center (upper pons) limits inspiration."},
{q:"The Hering-Breuer reflex:",o:["Stops inspiration when the lungs are stretched","Starts inspiration","Increases tidal volume","Causes coughing"],a:0,e:"Pulmonary stretch receptors via the vagus terminate inspiration — mainly in infants and at high tidal volumes."},
{q:"Which is the most important stimulus for ventilation under normal conditions?",o:["PaO₂","PaCO₂ (via CSF pH)","Arterial pH alone","Lung stretch"],a:1,e:"Small rises in PaCO₂ cause large increases in ventilation."},
{q:"J (juxtacapillary) receptors are stimulated by:",o:["Interstitial edema and pulmonary congestion","High altitude","Fever","Stretch of the chest wall"],a:0,e:"They cause rapid shallow breathing and dyspnea in heart failure and PE."},
{q:"Cheyne-Stokes breathing is seen in:",o:["Healthy athletes","Heart failure and stroke","Opioid overdose only","Asthma"],a:1,e:"Long circulation delays cause the feedback loop to overshoot: crescendo-decrescendo breathing with apneas."},
{q:"Opioids depress breathing mainly by:",o:["Blocking peripheral chemoreceptors","Reducing medullary sensitivity to CO₂","Causing bronchospasm","Paralyzing the diaphragm"],a:1,e:"μ receptors in the brainstem flatten the CO₂ response curve."}],
cases:[
{stem:`A 63-year-old man with heart failure (EF 20%) and a recent stroke is observed overnight. His wife says he "stops breathing" in his sleep. The nurse notes cycles of gradually deepening breaths, followed by gradually shallower breaths and then 20 seconds of apnea, repeating every minute.`,q:"Which mechanism best explains this pattern?",
o:["Prolonged circulation time delays chemoreceptor feedback, so ventilation overshoots and undershoots","Opioid suppression of the medulla","Upper airway obstruction during sleep","Metabolic acidosis driving hyperventilation","Damage to the phrenic nerve"],a:0,
why:["Correct. Cheyne-Stokes respiration: low cardiac output slows blood transit from lung to chemoreceptors. By the time the brain detects high CO₂, it has risen too far; ventilation overshoots, CO₂ falls too low, causing apnea, and the cycle repeats.","Opioids cause slow, regular breathing.","Obstructive apnea shows effort against a closed airway and snoring.","Kussmaul breathing is deep and regular.","Phrenic injury causes diaphragm paralysis."],
take:"Cheyne-Stokes = unstable feedback loop: think heart failure, stroke, high altitude."},
{stem:`A 72-year-old woman with severe COPD (baseline PaCO₂ 58) is brought in with a COPD exacerbation. In the ambulance she received 15 L/min of oxygen through a non-rebreather mask. She is now drowsy.

ABG: pH 7.18, PaCO₂ 88 mm Hg, PaO₂ 180 mm Hg.`,q:"Besides worsened V/Q matching, which other mechanism contributes to the rise in CO₂?",
o:["The Haldane effect: oxygenated hemoglobin releases CO₂ into the blood","Increased CO₂ production by fever","Increased dead space ventilation from bronchodilators","Opioid administration","Metabolic alkalosis"],a:0,
why:["Correct. When hemoglobin becomes fully oxygenated, it holds less CO₂ (Haldane effect), raising PaCO₂ in patients who cannot raise their ventilation. Together with release of hypoxic vasoconstriction, this explains O₂-induced hypercapnia. Target SpO₂ 88–92%.","No fever is described.","Bronchodilators do not increase dead space in this way.","No opioids were given.","The pH is low."],
take:"Give controlled O₂ (SpO₂ 88–92%) to CO₂ retainers. Too much O₂ worsens V/Q and Haldane effects."}]
});
