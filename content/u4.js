{
const t=MP.t;
MP.unit({level:2,title:"Respiratory physiology",lessons:[
{id:"lungvol",title:"Lung volumes and mechanics of breathing",mins:20,
found:`<h3>Volumes and capacities</h3>${t(["Measure","Definition","Typical adult"],[["Tidal volume (TV)","Air in and out in a quiet breath","~500 mL"],["Inspiratory reserve (IRV)","Extra air you can breathe in after a normal breath","~3 L"],["Expiratory reserve (ERV)","Extra air you can push out after a normal breath","~1.2 L"],["Residual volume (RV)","Air left after maximal exhalation","~1.2 L"],["Functional residual capacity (FRC)","ERV + RV: air left after a normal breath","~2.4 L"],["Vital capacity (VC)","IRV + TV + ERV","~4.7 L"],["Total lung capacity (TLC)","VC + RV","~6 L"]])}
<div class="key"><b>Remember:</b> a spirometer cannot measure RV, so it also can't measure FRC or TLC. Those need helium dilution or body plethysmography.</div>
<h3>How we breathe</h3><p>Inspiration is active: the <b>diaphragm</b> (phrenic nerve, C3–C5) contracts and the chest expands, making intrapleural pressure more negative (about −5 to −8 cm H₂O) so the lungs inflate. Quiet expiration is passive elastic recoil.</p>
<h3>Dead space</h3><p>About 150 mL of each breath stays in the conducting airways (anatomic dead space). <b>Alveolar ventilation = (TV − dead space) × respiratory rate.</b></p>`,
usmle:`<div class="hy"><h3>Physiologic dead space (Bohr)</h3><p>V<sub>D</sub>/V<sub>T</sub> = (PaCO₂ − P<sub>E</sub>CO₂) ÷ PaCO₂. It rises with pulmonary embolism and other causes of ventilated but unperfused lung.</p>
<h3>Rapid shallow breathing is inefficient</h3><p>With TV 250 mL and RR 24, minute ventilation is 6 L/min (same as 500 × 12) but alveolar ventilation falls from 4.2 to 2.4 L/min, because dead space takes a bigger share of each breath.</p>
<h3>Obstructive vs restrictive</h3>${t(["","Obstructive (COPD, asthma)","Restrictive (fibrosis, obesity, neuromuscular)"],[["FEV₁/FVC","↓ (&lt;0.7)","Normal or ↑"],["TLC","↑ (air trapping)","↓"],["RV, FRC","↑","↓"],["DLCO","↓ in emphysema; normal/↑ in asthma","↓ in interstitial disease; normal in obesity and neuromuscular"]])}
<p><b>Pneumothorax:</b> intrapleural pressure becomes atmospheric, so the lung recoils inward and collapses while the chest wall springs outward.</p></div>`,
quiz:[
{q:"Which cannot be measured by simple spirometry?",o:["Tidal volume","Vital capacity","Residual volume","Inspiratory reserve volume"],a:2,e:"RV never leaves the lung, so a spirometer can't see it (nor FRC or TLC, which include it)."},
{q:"Tidal volume 500 mL, dead space 150 mL, rate 12/min. Alveolar ventilation is:",o:["6.0 L/min","4.2 L/min","1.8 L/min","3.5 L/min"],a:1,e:"(500 − 150) × 12 = 4,200 mL/min."},
{q:"FRC equals:",o:["TV + IRV","ERV + RV","IRV + TV + ERV","TLC − TV"],a:1,e:"FRC is what remains after a normal exhalation: ERV plus RV."}],
cases:[{stem:`A 66-year-old man with a 50-pack-year smoking history comes to the clinic with 3 years of slowly worsening shortness of breath. He now gets breathless walking one block. He has little cough or sputum.

He is thin, breathes through pursed lips and has an increased anteroposterior chest diameter. Breath sounds are distant. Pulmonary function testing shows FEV₁/FVC 0.52 with little change after bronchodilator, TLC 128% predicted, RV 190% predicted and DLCO 45% predicted.`,q:"Which mechanism best explains his increased total lung capacity?",
o:["Destruction of alveolar walls with loss of elastic recoil, increasing lung compliance","Interstitial fibrosis decreasing lung compliance","Bronchial smooth muscle hypertrophy without parenchymal damage","Weakness of the respiratory muscles","Pleural thickening restricting chest wall movement"],a:0,
why:["Correct. In emphysema, protease activity destroys alveolar walls. The lungs lose recoil, become too compliant, and airways collapse on expiration, trapping air and raising TLC and RV. Lost surface area lowers DLCO.","Fibrosis stiffens the lungs and lowers TLC.","Asthma-type airway changes cause obstruction but usually with a normal or high DLCO and reversibility.","Muscle weakness causes a restrictive pattern with low TLC.","Pleural disease is restrictive."],
take:"Emphysema = ↑ compliance, ↑ TLC and RV, ↓ DLCO."}]},

{id:"compliance",title:"Compliance, surfactant and airway resistance",mins:20,
found:`<h3>Compliance</h3><p>Compliance = change in volume ÷ change in pressure: how easily the lung stretches. The lungs tend to collapse inward; the chest wall tends to spring outward. At <b>FRC</b> these two forces balance.</p>
<h3>Surface tension and surfactant</h3><p>The thin water layer lining alveoli creates surface tension that pulls them closed. By the law of Laplace (P = 2T/r), small alveoli would collapse into large ones. <b>Surfactant</b> (mainly dipalmitoylphosphatidylcholine), made by <b>type II pneumocytes</b>, lowers surface tension, especially as alveoli shrink. This keeps them open and makes breathing easier.</p>
<div class="key"><b>Surfactant production</b> starts around week 26 and is usually adequate by about 35 weeks. A lecithin:sphingomyelin ratio above 2.0 in amniotic fluid suggests mature lungs.</div>
<h3>Airway resistance</h3><p>Resistance is highest in the <b>medium-sized bronchi</b>, not the tiniest airways, because the many small airways are arranged in parallel. Parasympathetic (M₃) input constricts; β₂ stimulation dilates.</p>`,
usmle:`<div class="hy"><h3>Compliance changes</h3>${t(["↑ Compliance","↓ Compliance"],[["Emphysema","Pulmonary fibrosis"],["Aging","Pulmonary edema, ARDS"],["","Atelectasis, surfactant deficiency"]])}
<h3>Neonatal respiratory distress syndrome</h3><ul><li>Surfactant deficiency → alveolar collapse, ↓ compliance, ground-glass chest X-ray with air bronchograms.</li><li>Risk factors: <b>prematurity</b>, <b>maternal diabetes</b> (fetal hyperinsulinemia inhibits surfactant), C-section without labor (less fetal cortisol).</li><li>Prevention: antenatal corticosteroids. Treatment: surfactant, CPAP.</li><li>Complications of high O₂: retinopathy of prematurity, bronchopulmonary dysplasia.</li></ul>
<h3>Airway resistance</h3><p>Resistance falls at high lung volumes (airways pulled open) and rises with low volumes, mucus, bronchoconstriction and loss of radial traction (emphysema).</p></div>`,
quiz:[
{q:"Surfactant is produced by:",o:["Type I pneumocytes","Type II pneumocytes","Club cells","Alveolar macrophages"],a:1,e:"Type II pneumocytes make surfactant and also regenerate type I cells after injury."},
{q:"Airway resistance is greatest in the:",o:["Terminal bronchioles","Respiratory bronchioles","Medium-sized bronchi","Alveolar ducts"],a:2,e:"Small airways have a huge combined cross-section in parallel; medium bronchi carry the most resistance."},
{q:"Which lecithin:sphingomyelin ratio suggests mature fetal lungs?",o:["Less than 0.5","About 1.0","Greater than 2.0","Exactly 1.5"],a:2,e:"An L:S ratio above 2.0 means enough surfactant is being made."}],
cases:[{stem:`A boy is born at 31 weeks' gestation by emergency cesarean section. His mother had poorly controlled gestational diabetes and received no antenatal corticosteroids. Within an hour of birth he develops tachypnea (rate 78/min), expiratory grunting, nasal flaring and intercostal retractions. He is cyanotic on room air.

Chest X-ray shows diffuse, bilateral fine reticulogranular ("ground-glass") opacities with air bronchograms and low lung volumes.`,q:"Besides prematurity, which mechanism most likely contributed to his condition?",
o:["Fetal hyperinsulinemia suppressing surfactant production","Maternal corticosteroid exposure accelerating lung maturation","Aspiration of meconium-stained amniotic fluid","Delayed clearance of fetal lung fluid","Herniation of abdominal contents into the chest"],a:0,
why:["Correct. Maternal hyperglycemia causes fetal hyperinsulinemia, which antagonizes cortisol's stimulation of surfactant synthesis. Low surfactant → collapsing alveoli → neonatal RDS.","Steroids would reduce risk, and he didn't receive them.","Meconium aspiration affects term or post-term babies and causes patchy, hyperinflated lungs.","Transient tachypnea of the newborn is mild and shows fluid in fissures with normal or high volumes.","Diaphragmatic hernia shows bowel in the chest and a scaphoid abdomen."],
take:"Prematurity + maternal diabetes → surfactant deficiency → neonatal RDS with low-volume, ground-glass lungs."}]},

{id:"gasx",title:"Gas exchange and diffusion",mins:25,
found:`<h3>Getting oxygen into the alveolus</h3><p>The <b>alveolar gas equation</b> estimates alveolar oxygen:</p><p style="font-weight:600">PAO₂ = FiO₂ × (P<sub>atm</sub> − 47) − PaCO₂ ÷ 0.8</p><p>At sea level on room air: 0.21 × (760 − 47) − 40 ÷ 0.8 ≈ 150 − 50 = <b>100 mm Hg</b>.</p>
<h3>Crossing the membrane</h3><p>Gas diffusion follows Fick's law: faster with a larger surface area, thinner membrane, bigger pressure difference and higher solubility. CO₂ is about 20 times more soluble than O₂, so it crosses easily.</p>
<div class="key"><b>Perfusion-limited vs diffusion-limited:</b> normally O₂ equilibrates within the first third of the capillary, so more O₂ uptake needs more blood flow (perfusion-limited). With a thickened membrane (fibrosis) or very fast transit (heavy exercise), O₂ may not equilibrate and becomes diffusion-limited. CO is always diffusion-limited, which is why it is used to measure diffusing capacity.</div>`,
usmle:`<div class="hy"><h3>A–a gradient</h3><p>A–a gradient = PAO₂ − PaO₂. Normal is about 5–15 mm Hg; it rises with age (≈ age/4 + 4).</p>
<h3>DLCO (diffusing capacity)</h3>${t(["↓ DLCO","↑ DLCO"],[["Emphysema (lost surface area)","Polycythemia"],["Interstitial fibrosis (thick membrane)","Alveolar hemorrhage"],["Pulmonary embolism, pulmonary hypertension","Asthma (sometimes)"],["Anemia (less Hb to bind CO)","Left-to-right shunt"]])}
<h3>Using the equation</h3><p>Hypercapnia lowers PAO₂: when PaCO₂ rises to 80, PAO₂ falls to about 50. If PaO₂ is close to that, the A–a gradient is normal and the low O₂ is explained entirely by <b>hypoventilation</b>.</p></div>`,
quiz:[
{q:"At sea level on room air with PaCO₂ 40 mm Hg, PAO₂ is about:",o:["150 mm Hg","100 mm Hg","60 mm Hg","40 mm Hg"],a:1,e:"0.21 × 713 − 40/0.8 ≈ 150 − 50 = 100."},
{q:"Under normal resting conditions, O₂ transfer in the lung is:",o:["Diffusion-limited","Perfusion-limited","Limited by hemoglobin saturation","Limited by surfactant"],a:1,e:"O₂ equilibrates early along the capillary, so more blood flow is needed to take up more O₂."},
{q:"DLCO is increased in:",o:["Emphysema","Pulmonary fibrosis","Alveolar hemorrhage","Anemia"],a:2,e:"Hemoglobin in the alveoli binds CO, raising the measured diffusing capacity."}],
cases:[{stem:`A 23-year-old man is found unresponsive in a public restroom with drug paraphernalia nearby. Paramedics note pinpoint pupils and shallow breathing at 6 breaths/min. In the emergency department, before naloxone or oxygen are given, an arterial blood gas on room air shows:

pH 7.18, PaCO₂ 80 mm Hg, PaO₂ 48 mm Hg, HCO₃⁻ 29 mEq/L.

Chest X-ray shows clear lungs.`,q:"Which mechanism best explains his hypoxemia?",
o:["Alveolar hypoventilation","Right-to-left shunt","Ventilation-perfusion mismatch","Diffusion impairment","Low inspired O₂ fraction"],a:0,
why:["Correct. PAO₂ = 150 − 80/0.8 = 50 mm Hg. With PaO₂ 48, the A–a gradient is only 2: the lungs are exchanging gas normally, and the low O₂ comes entirely from too little ventilation (opioid depression of the respiratory center).","Shunt widens the A–a gradient and doesn't correct with O₂.","V/Q mismatch widens the A–a gradient.","Diffusion impairment widens the A–a gradient.","He was breathing room air at street level, so FiO₂ was normal."],
take:"Hypoxemia with a normal A–a gradient means hypoventilation (or low FiO₂). Calculate PAO₂ to prove it."}]},

{id:"vq",title:"V/Q matching and causes of hypoxemia",mins:25,
found:`<h3>Ventilation meets perfusion</h3><p>For best gas exchange, air (V) and blood (Q) must reach the same alveoli. The overall V/Q ratio is about <b>0.8</b>.</p>
<h3>Top vs bottom of the upright lung</h3><p>Both ventilation and blood flow are greater at the base, but blood flow changes more steeply with gravity. So V/Q is <b>highest at the apex (~3)</b> and lowest at the base (~0.6). The apex has higher PAO₂, which is one reason reactivated tuberculosis favors the upper lobes.</p>
${t(["V/Q","Name","Example"],[["0","Shunt: perfused but not ventilated","Airway obstruction, pneumonia, atelectasis, pulmonary edema"],["∞","Dead space: ventilated but not perfused","Pulmonary embolism"]])}
<div class="key"><b>Hypoxic vasoconstriction:</b> pulmonary arterioles constrict where alveolar O₂ is low, diverting blood to better-ventilated lung. This is the opposite of systemic vessels, which dilate in hypoxia.</div>`,
usmle:`<div class="hy"><h3>The five causes of hypoxemia</h3>${t(["Cause","A–a gradient","Improves with 100% O₂?"],[["Hypoventilation","Normal","Yes"],["Low FiO₂ (altitude)","Normal","Yes"],["V/Q mismatch","↑","Yes"],["Diffusion limitation","↑","Yes"],["Right-to-left shunt","↑","No (or very little)"]])}
<h3>Pulmonary embolism</h3><p>Clot creates dead space in one area while blood is diverted to the remaining lung, lowering V/Q there. The A–a gradient widens; patients hyperventilate, causing <b>respiratory alkalosis</b> with hypocapnia. Large emboli strain the right ventricle.</p>
<p><b>Exercise</b> makes V/Q more uniform by recruiting apical capillaries.</p></div>`,
quiz:[
{q:"In an upright person, V/Q is highest at the:",o:["Base","Apex","Hilum","It is the same everywhere"],a:1,e:"Perfusion falls off more than ventilation toward the apex, so V/Q is high (~3)."},
{q:"Which cause of hypoxemia improves least with 100% O₂?",o:["Hypoventilation","V/Q mismatch","Right-to-left shunt","Diffusion limitation"],a:2,e:"Shunted blood never meets the extra O₂, so PaO₂ barely rises."},
{q:"Pulmonary arterioles respond to alveolar hypoxia by:",o:["Dilating","Constricting","No change","Opening new capillaries only"],a:1,e:"Hypoxic pulmonary vasoconstriction diverts blood to well-ventilated alveoli."}],
cases:[{stem:`A 34-year-old woman who takes combined oral contraceptives comes to the emergency department 2 days after a 13-hour flight. She has sudden shortness of breath and sharp right-sided chest pain that worsens with deep breaths. Her right calf is swollen and tender.

Pulse is 116/min, respiratory rate 26/min, blood pressure 124/78 mm Hg. Lungs are clear. On room air, arterial blood gas shows pH 7.49, PaCO₂ 30 mm Hg, PaO₂ 66 mm Hg. Chest X-ray is normal.`,q:"In the lung region supplied by the blocked pulmonary artery branch, the ventilation-perfusion ratio is best described as:",
o:["Approaching infinity (dead space)","Zero (shunt)","Normal (about 0.8)","Low but above zero (about 0.3)","Equal to the ratio at the lung base"],a:0,
why:["Correct. The region is still ventilated but receives no blood flow, so V/Q approaches infinity. Blood diverted to the rest of the lung lowers V/Q there, causing hypoxemia with a widened A–a gradient.","A shunt (V/Q = 0) is perfusion without ventilation, as in pneumonia or atelectasis.","The embolus has disrupted normal matching.","Low V/Q describes the overperfused remaining lung, not the blocked region.","The base has a V/Q around 0.6; the embolized area has almost no perfusion."],
take:"PE creates dead space (V/Q → ∞), widens the A–a gradient and causes respiratory alkalosis from hyperventilation."}]},

{id:"o2",title:"Oxygen and carbon dioxide transport",mins:25,
found:`<h3>Oxygen rides on hemoglobin</h3><p>About 98% of oxygen in blood is bound to <b>hemoglobin</b>; only a little is dissolved.</p><p style="font-weight:600">O₂ content = (1.34 × Hb × SaO₂) + (0.003 × PaO₂)</p>
<p>The oxygen-hemoglobin dissociation curve is <b>S-shaped</b> because binding is cooperative. P₅₀ (PO₂ at 50% saturation) is about 26 mm Hg.</p>
${t(["Right shift (↓ affinity, unloads O₂)","Left shift (↑ affinity, holds O₂)"],[["↑ CO₂, ↑ H⁺ (↓ pH)","↓ CO₂, ↑ pH"],["↑ 2,3-BPG","↓ 2,3-BPG"],["↑ Temperature, exercise","↓ Temperature"],["","Fetal Hb, CO, methemoglobin"]])}
<div class="key"><b>Memory aid for right shift:</b> "CADET face right": CO₂, Acid, 2,3-DPG (BPG), Exercise, Temperature.</div>
<h3>Carbon dioxide transport</h3><p>About 70% travels as <b>bicarbonate</b> (carbonic anhydrase in red cells; Cl⁻ enters in exchange, the "chloride shift"), about 20% bound to hemoglobin (carbaminohemoglobin) and about 10% dissolved.</p>`,
usmle:`<div class="hy"><h3>Bohr and Haldane effects</h3><p><b>Bohr:</b> in tissues, CO₂ and acid lower Hb's O₂ affinity, so O₂ is released. <b>Haldane:</b> in the lungs, O₂ binding lowers Hb's affinity for CO₂ and H⁺, so CO₂ is released.</p>
<h3>Disorders of O₂ delivery</h3>${t(["Condition","PaO₂","Pulse oximeter (SpO₂)","O₂ content","Clues"],[["Anemia","Normal","Normal","↓","Pale, fatigue"],["CO poisoning","Normal","Falsely normal","↓","Headache, fires, furnaces; left shift; give 100% or hyperbaric O₂"],["Methemoglobinemia","Normal","~85% regardless of true value","↓","Fe³⁺; dapsone, benzocaine, nitrites; chocolate-colored blood; methylene blue"],["Cyanide","Normal","Normal","Normal","Blocks cytochrome oxidase; high venous O₂; hydroxocobalamin"]])}
<p>Fetal Hb binds 2,3-BPG poorly, so it has higher affinity and pulls O₂ from maternal blood.</p></div>`,
quiz:[
{q:"Which shifts the oxygen-hemoglobin curve to the right?",o:["Carbon monoxide","Fetal hemoglobin","Increased 2,3-BPG","Hypothermia"],a:2,e:"2,3-BPG stabilizes deoxy-Hb, lowering affinity so tissues get more O₂."},
{q:"Most CO₂ is carried in blood as:",o:["Dissolved CO₂","Carbaminohemoglobin","Bicarbonate","Carbonic acid"],a:2,e:"About 70% is converted to HCO₃⁻ by carbonic anhydrase in red cells."},
{q:"In anemia, which is reduced?",o:["PaO₂","SaO₂","O₂ content","Alveolar PO₂"],a:2,e:"Less Hb means less O₂ carried, though PaO₂ and saturation are normal."}],
cases:[{stem:`A 38-year-old woman and her two children are brought to the emergency department in January. All three woke up with throbbing headaches, nausea and dizziness. Their home is heated by an old gas furnace that "has been making noises." The family dog was lethargic too.

The mother is confused. Pulse is 108/min. Pulse oximetry reads 99% on room air. Arterial PaO₂ is 96 mm Hg. Co-oximetry shows a carboxyhemoglobin level of 28%.`,q:"Which best explains how this toxin impairs oxygen delivery to her tissues?",
o:["It binds hemoglobin with very high affinity, lowering O₂ content and shifting the dissociation curve to the left","It oxidizes heme iron from Fe²⁺ to Fe³⁺","It inhibits cytochrome c oxidase without affecting O₂ carriage","It lowers PaO₂ by depressing ventilation","It shifts the dissociation curve to the right"],a:0,
why:["Correct. Carbon monoxide binds Hb about 200 times more strongly than O₂, taking up sites and making the remaining heme groups hold onto O₂. Tissues are starved even though PaO₂ and the pulse oximeter look normal.","That describes methemoglobinemia.","That is cyanide, which can coexist in house fires but not from a furnace alone.","Her PaO₂ is normal.","CO causes a left shift, not a right shift."],
take:"CO poisoning: normal PaO₂ and pulse oximeter, low O₂ content and left shift. Use co-oximetry and give 100% O₂."}]},

{id:"control",title:"Control of breathing",mins:20,
found:`<h3>The brainstem sets the rhythm</h3><p>The <b>medulla</b> generates the basic rhythm: the dorsal respiratory group drives inspiration, and the ventral group helps with forced breathing. The <b>pons</b> fine-tunes it: the pneumotaxic center limits inspiration; the apneustic center prolongs it.</p>
<h3>Chemoreceptors</h3>${t(["Receptor","Location","Responds to"],[["Central","Medulla","↑ PaCO₂, sensed as ↑ H⁺ in cerebrospinal fluid. The main moment-to-moment driver"],["Peripheral","Carotid bodies (CN IX) and aortic bodies (CN X)","↓ PaO₂ (strongly below ~60 mm Hg), ↑ PaCO₂, ↑ H⁺ (carotid bodies)"]])}
<div class="key"><b>CO₂ crosses the blood-brain barrier; H⁺ does not.</b> CO₂ enters CSF and forms H⁺ there, which stimulates central chemoreceptors.</div>
<p>Lung stretch receptors (Hering-Breuer reflex) and irritant receptors also adjust breathing.</p>`,
usmle:`<div class="hy"><h3>Clinical patterns</h3><ul><li><b>Opioids, benzodiazepines, alcohol</b> depress the medullary response to CO₂ → hypoventilation.</li><li><b>Metabolic acidosis</b> (DKA) → peripheral chemoreceptors → deep, fast Kussmaul breathing.</li><li><b>High altitude</b> → low PaO₂ → peripheral chemoreceptors → hyperventilation.</li><li><b>Chronic CO₂ retention</b> (severe COPD): CSF bicarbonate rises and central receptors adapt.</li></ul>
<h3>Oxygen in CO₂ retainers</h3><p>High-flow O₂ can raise PaCO₂ in severe COPD. The main reasons are <b>worsened V/Q matching</b> (release of hypoxic vasoconstriction sends blood to poorly ventilated areas) and the <b>Haldane effect</b>. Loss of "hypoxic drive" plays a smaller role. Aim for SpO₂ 88–92%.</p>
<p><b>Cheyne-Stokes breathing</b> (crescendo-decrescendo with apneas) occurs in heart failure and brain injury.</p></div>`,
quiz:[
{q:"Central chemoreceptors respond directly to:",o:["↓ PaO₂","↑ H⁺ in cerebrospinal fluid","↑ Blood pressure","↑ Arterial bicarbonate"],a:1,e:"CO₂ diffuses into CSF and forms H⁺, which the medullary receptors sense."},
{q:"Peripheral chemoreceptors respond strongly to hypoxemia when PaO₂ falls below about:",o:["100 mm Hg","80 mm Hg","60 mm Hg","20 mm Hg"],a:2,e:"The response is steep only below about 60 mm Hg, where Hb saturation starts to fall quickly."},
{q:"Deep, rapid breathing in diabetic ketoacidosis is triggered mainly by:",o:["Central chemoreceptors sensing ↑ CO₂","Carotid bodies sensing ↑ H⁺","Lung stretch receptors","Hypoxemia"],a:1,e:"Blood H⁺ doesn't cross the blood-brain barrier quickly, so peripheral (carotid) receptors respond first."}],
cases:[{stem:`A 71-year-old woman with severe COPD (FEV₁ 30% predicted) is brought to the emergency department with 3 days of increased sputum and breathlessness. Initial SpO₂ is 84% on room air. An arterial blood gas shows pH 7.33, PaCO₂ 58 mm Hg, PaO₂ 50 mm Hg, HCO₃⁻ 34 mEq/L.

She is placed on a non-rebreather mask at 15 L/min. Forty minutes later her SpO₂ is 99%, but she is drowsy and difficult to rouse. A repeat gas shows pH 7.20 and PaCO₂ 82 mm Hg.`,q:"Which is the main mechanism of her worsening hypercapnia?",
o:["Release of hypoxic pulmonary vasoconstriction worsening V/Q matching, plus the Haldane effect","Oxygen directly poisoning the medullary chemoreceptors","Increased CO₂ production from oxygen metabolism","Oxygen-induced bronchospasm","Increased dead space from alveolar rupture"],a:0,
why:["Correct. Extra O₂ relaxes hypoxic vasoconstriction, sending blood to poorly ventilated alveoli, so more CO₂ goes unexcreted. Oxygenated Hb also releases CO₂ (Haldane). Reduced hypoxic drive adds a little. Target SpO₂ 88–92%.","There is no direct toxicity to the chemoreceptors; loss of hypoxic drive is a minor contributor.","CO₂ production does not rise because of supplemental O₂.","Oxygen does not cause bronchospasm.","There is no evidence of pneumothorax or barotrauma."],
take:"In CO₂ retainers, titrate O₂ to SpO₂ 88–92%. Too much O₂ worsens V/Q matching and raises PaCO₂."}]}
]});
}
