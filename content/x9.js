/* Unit 9 extras: Integrated physiology */
MP.x("exercise",{
flow:{t:"What your body does when you start running",s:[
["Central command","The motor cortex activates muscles and, in parallel, the medullary centers raise sympathetic and lower vagal tone."],
["Heart rate and contractility rise","Cardiac output rises from 5 to as much as 20–25 L/min."],
["Venous return increases","The muscle pump and venoconstriction push more blood back; respiratory pumping helps too."],
["Local vasodilation in muscle","Adenosine, K⁺, H⁺, lactate, CO₂ and NO dilate arterioles; TPR falls."],
["Blood is redistributed","Sympathetic vasoconstriction limits flow to gut and kidney; skin flow rises later for cooling."],
["Ventilation rises","Arterial PO₂ and PCO₂ stay near normal in moderate exercise; venous PO₂ falls as muscles extract more O₂."],
["O₂ unloading increases","Heat, CO₂ and H⁺ shift the O₂–Hb curve right."]]},
quiz:[
{q:"During exercise, systolic BP and diastolic BP typically:",o:["Both fall","Systolic rises, diastolic stays similar or falls slightly","Both rise sharply","Diastolic rises more than systolic"],a:1,e:"High stroke volume raises systolic; low TPR keeps diastolic stable."},
{q:"The main cause of increased cardiac output early in exercise is:",o:["Increased heart rate","Decreased contractility","Increased afterload","Decreased venous return"],a:0,e:"HR is the dominant driver; SV plateaus at moderate intensity."},
{q:"Endurance training lowers resting heart rate mainly by:",o:["Increased vagal tone and larger stroke volume","Reduced blood volume","Lower contractility","Sympathetic increase"],a:0,e:"Athlete's heart: eccentric hypertrophy and higher vagal tone."},
{q:"The a-vO₂ difference during exercise:",o:["Decreases","Increases","Does not change","Becomes negative"],a:1,e:"Muscles extract more O₂, so venous O₂ content falls."},
{q:"Lactate threshold is the point at which:",o:["Muscles stop using glucose","Lactate production exceeds clearance and blood lactate rises sharply","Ventilation falls","O₂ uptake stops rising"],a:1,e:"Ventilation then rises disproportionately (extra CO₂ from buffering)."},
{q:"Blood flow to which organ is most preserved during heavy exercise?",o:["Kidneys","Gut","Brain","Skin at rest"],a:2,e:"Cerebral flow is autoregulated and stays constant."},
{q:"Coronary blood flow during exercise increases mainly through:",o:["Sympathetic vasoconstriction","Local metabolic vasodilation (adenosine, NO)","Decreased diastole","Increased blood viscosity"],a:1,e:"The heart extracts most O₂ at rest, so it must increase flow."}],
cases:[
{stem:`A 22-year-old marathon runner has a resting heart rate of 42/min during a pre-participation exam. He has no symptoms. BP 112/68 mm Hg. ECG shows sinus bradycardia and voltage criteria for LV hypertrophy. Echocardiogram shows a mildly enlarged LV cavity with proportionally thickened walls, normal diastolic function and EF 60%.`,q:"Which best explains his findings?",
o:["Physiologic adaptation: increased vagal tone and larger stroke volume from eccentric hypertrophy","Hypertrophic cardiomyopathy","Sick sinus syndrome","Hypothyroidism","Dilated cardiomyopathy"],a:0,
why:["Correct. Athlete's heart: volume training causes a larger, well-functioning ventricle with high stroke volume, so the same cardiac output needs fewer beats; vagal tone is higher.","HCM shows asymmetric septal thickening, small cavity and diastolic dysfunction.","He has no symptoms and the rate rises with exercise.","He has no hypothyroid features.","EF is normal."],
take:"Athlete's heart = bradycardia + mildly enlarged, normally functioning ventricle. HCM = small cavity, asymmetric septum, diastolic dysfunction."},
{stem:`A 58-year-old man with chest pain on exertion has an exercise stress test. At rest, pulse 70/min and BP 132/80 mm Hg. At peak exercise his pulse rises to 150/min but his systolic BP falls to 110 mm Hg, and he develops 3 mm horizontal ST depression in leads V4–V6.`,q:"Why is a fall in blood pressure during exercise worrying?",
o:["It suggests the LV cannot raise stroke volume — often from extensive ischemia in severe multivessel or left main disease","It is a normal response to exercise","It shows peripheral vasodilation only","It indicates aortic regurgitation","It reflects dehydration only"],a:0,
why:["Correct. Normally systolic pressure rises with exercise. Exercise-induced hypotension means global LV dysfunction from widespread ischemia — high-risk; needs urgent angiography.","Normal systolic pressure rises.","Vasodilation is offset by higher cardiac output in normal hearts.","Not suggested.","Not the concern with these ECG changes."],
take:"Exercise stress test red flags: falling systolic BP, ST depression in many leads, sustained ventricular arrhythmia."}]
});

MP.x("altitude",{
flow:{t:"Acclimatizing at 4,000 m",s:[
["Low PIO₂","Barometric pressure falls; inspired PO₂ drops (FiO₂ is still 21%)."],
["Hypoxemia","Alveolar and arterial PO₂ fall."],
["Peripheral chemoreceptors fire","Carotid bodies trigger hyperventilation within minutes."],
["Respiratory alkalosis","Low PaCO₂ raises pH, which partly brakes breathing."],
["Kidneys excrete bicarbonate","Over 2–3 days; pH normalizes and ventilation increases further. Acetazolamide speeds this up."],
["2,3-BPG rises","Right shift helps unloading O₂ in tissues."],
["EPO increases red cells","Hematocrit rises over weeks. Hypoxic pulmonary vasoconstriction raises pulmonary pressure (risk of HAPE)."]]},
quiz:[
{q:"At high altitude, PaO₂ falls but A–a gradient is:",o:["Elevated","Normal","Negative","Unmeasurable"],a:1,e:"Alveolar PO₂ is low; lungs are fine."},
{q:"Acute mountain sickness is prevented by:",o:["Rapid ascent","Gradual ascent and acetazolamide","Alcohol","Hyperbaric oxygen before ascent"],a:1,e:"Acetazolamide causes bicarbonate diuresis, allowing faster ventilatory acclimatization."},
{q:"High altitude cerebral edema is treated with:",o:["Descent, oxygen and dexamethasone","Furosemide","More exercise","Acetazolamide alone"],a:0,e:"HACE is life-threatening; descent is critical."},
{q:"Erythropoietin is produced mainly by:",o:["Bone marrow","Peritubular interstitial cells of the kidney","Liver in adults","Spleen"],a:1,e:"HIF-1α stabilizes in hypoxia and increases EPO transcription."},
{q:"Nifedipine helps high-altitude pulmonary edema by:",o:["Raising pulmonary pressure","Reducing pulmonary artery pressure","Increasing ventilation","Increasing EPO"],a:1,e:"HAPE is driven by uneven hypoxic vasoconstriction; vasodilators help."},
{q:"Nitrogen narcosis in deep diving is caused by:",o:["High N₂ partial pressure acting on the CNS","N₂ bubbles in blood","Low O₂","CO₂ retention"],a:0,e:"'Rapture of the deep'; symptoms resolve with ascent."},
{q:"Hyperbaric oxygen treats decompression sickness by:",o:["Raising blood N₂","Shrinking bubbles and speeding nitrogen washout","Increasing ascent speed","Blocking platelets"],a:1,e:"Boyle's law: pressure reduces bubble size; 100% O₂ increases the N₂ gradient for elimination."}],
cases:[
{stem:`A 34-year-old woman flies from sea level to a ski resort at 3,500 m. On the second night she has a headache, nausea, poor sleep and fatigue. She has no confusion or ataxia; lungs are clear. SpO₂ 86%.`,q:"What is the main physiologic change that triggered her symptoms?",
o:["Low inspired PO₂ causing hypoxemia","Low FiO₂","Increased CO₂ in the air","Reduced hemoglobin","Increased ambient nitrogen"],a:0,
why:["Correct. FiO₂ stays 0.21 but barometric pressure is lower, so PIO₂ and PAO₂ fall. Hypoxemia and the cerebral response cause acute mountain sickness. Rest, avoiding further ascent, acetazolamide or descent help.","FiO₂ is still 21%.","CO₂ in air is unchanged.","Hb is unchanged in the first days.","Nitrogen is not an issue at altitude."],
take:"Altitude lowers barometric pressure, not the oxygen fraction. AMS → HACE (confusion, ataxia) is an emergency."},
{stem:`A 40-year-old diver ascends rapidly from 30 m after running low on air. Thirty minutes later he has joint pains in his shoulders and knees, itchy mottled skin and numbness in his legs.`,q:"Which mechanism explains his symptoms, and how is it treated?",
o:["Nitrogen dissolved at high pressure forms bubbles during rapid decompression; treat with hyperbaric oxygen","Oxygen toxicity; treat by stopping oxygen","CO₂ retention; treat with ventilation","Nitrogen narcosis; treat with ascent","Pulmonary embolism from deep vein thrombosis; treat with heparin"],a:0,
why:["Correct. Decompression sickness ('the bends'): Henry's law — more N₂ dissolves at depth; rapid ascent lets it come out as bubbles in joints, skin and the spinal cord. Hyperbaric O₂ recompresses bubbles and speeds N₂ washout.","Oxygen toxicity causes seizures at depth.","Not the main mechanism.","Narcosis happens at depth and resolves on ascent.","DVT/PE is not related to diving."],
take:"Rapid ascent → N₂ bubbles → bends. Treat with recompression (hyperbaric oxygen)."}]
});

MP.x("shock",{
flow:{t:"Telling shock types apart with three numbers",s:[
["Measure CO, SVR and PCWP","Cardiac output (pump), systemic vascular resistance (pipes), wedge pressure (filling of the left heart)."],
["Hypovolemic (bleeding, dehydration)","↓ PCWP, ↓ CO, ↑ SVR. Cold and clammy. Give fluids or blood."],
["Cardiogenic (MI, arrhythmia)","↑ PCWP, ↓ CO, ↑ SVR. Cold with pulmonary congestion. Inotropes, revascularization."],
["Obstructive (tamponade, PE, tension pneumothorax)","↓ CO, ↑ SVR; PCWP may be normal or high (tamponade equalizes pressures). Relieve the obstruction."],
["Distributive — septic, anaphylactic","↓ SVR, ↑ CO (early), ↓ or normal PCWP. Warm extremities. Fluids, vasopressors, antibiotics."],
["Distributive — neurogenic","↓ SVR, ↓ CO (bradycardia from lost sympathetic tone). Warm, dry skin."],
["Common end point","Low tissue perfusion → anaerobic metabolism → lactic acidosis → organ failure."]]},
quiz:[
{q:"Beck's triad (hypotension, distended neck veins, muffled heart sounds) suggests:",o:["Tension pneumothorax","Cardiac tamponade","Septic shock","Anaphylaxis"],a:1,e:"Pulsus paradoxus (> 10 mm Hg fall on inspiration) is also seen."},
{q:"First-line vasopressor in septic shock is:",o:["Dopamine","Norepinephrine","Phenylephrine","Isoproterenol"],a:1,e:"After 30 mL/kg crystalloid; target MAP ≥ 65 mm Hg."},
{q:"Anaphylactic shock is treated first with:",o:["IV antihistamines","IM epinephrine","IV steroids","Norepinephrine"],a:1,e:"Epinephrine reverses vasodilation (α₁), bronchospasm (β₂) and mediator release."},
{q:"Mixed venous O₂ saturation is HIGH in:",o:["Hypovolemic shock","Cardiogenic shock","Septic shock (impaired tissue O₂ use)","Obstructive shock"],a:2,e:"Tissues fail to extract O₂ (and CO is high). Low SvO₂ = low delivery."},
{q:"Tension pneumothorax causes shock by:",o:["Losing blood volume","Compressing great veins and reducing venous return","Damaging the myocardium","Vasodilation"],a:1,e:"Tracheal deviation away, absent breath sounds; immediate needle decompression."},
{q:"An early sign of hemorrhagic shock (class II, 15–30% loss) is:",o:["Low systolic BP","Tachycardia and narrowed pulse pressure","Bradycardia","Confusion"],a:1,e:"Systolic BP often holds until > 30% is lost."},
{q:"Lactate rises in shock because:",o:["Cells switch to anaerobic glycolysis when O₂ delivery is inadequate","The liver makes too much glucose","Kidneys secrete lactate","Ventilation is too high"],a:0,e:"Pyruvate → lactate to regenerate NAD⁺; clearance also falls."}],
cases:[
{stem:`A 66-year-old man has crushing chest pain for 3 hours. He is pale, cold and sweaty and short of breath. BP 80/56 mm Hg; pulse 112/min. There are crackles over both lungs. ECG shows ST elevation in V1–V5.

Pulmonary artery catheter: cardiac output 2.8 L/min, PCWP 28 mm Hg, SVR 1,900 dyn·s/cm⁵ (high).`,q:"Which type of shock is this?",
o:["Cardiogenic","Hypovolemic","Septic","Neurogenic","Anaphylactic"],a:0,
why:["Correct. Large anterior STEMI → pump failure: low CO, high wedge pressure (congestion, crackles), compensatory high SVR. Treat with urgent revascularization and inotropes or mechanical support.","Hypovolemic shock has low wedge pressure.","Septic shock has low SVR.","Neurogenic shock has low SVR and bradycardia.","Anaphylaxis has low SVR and usually urticaria or wheezing."],
take:"High PCWP + low CO + high SVR = cardiogenic. Low PCWP + low CO + high SVR = hypovolemic."},
{stem:`A 28-year-old man is stabbed in the left chest. He is restless. BP 78/60 mm Hg, pulse 128/min. Neck veins are distended. Heart sounds are muffled and breath sounds are equal on both sides. Systolic BP falls by 18 mm Hg during inspiration.

Bedside ultrasound shows a large pericardial effusion with right ventricular collapse in diastole.`,q:"Why is his cardiac output low?",
o:["Pericardial pressure limits ventricular filling, lowering preload and stroke volume","Myocardial contractility is destroyed","Vasodilation from blood loss","Tension pneumothorax compressing the heart","Valve rupture causing regurgitation"],a:0,
why:["Correct. Cardiac tamponade: fluid in a non-stretchy pericardium raises pressure around the heart. The ventricles cannot fill, so stroke volume falls; pressures in all chambers equalize. Treatment: pericardiocentesis or surgery.","Contractility is normal.","Hemorrhage causes flat neck veins.","Breath sounds are equal and ultrasound shows effusion.","No murmur or valve injury is described."],
take:"Tamponade = obstructive shock: Beck triad, pulsus paradoxus, diastolic RV collapse. Drain it."}]
});

MP.x("agingpreg",{
flow:{t:"How pregnancy remodels the mother's physiology",s:[
["Blood volume rises ~45%","Plasma rises more than red cells → physiologic (dilutional) anemia."],
["Cardiac output rises 30–50%","Both stroke volume and heart rate increase; a soft flow murmur is common."],
["SVR and BP fall","Progesterone and the low-resistance placenta lower SVR; BP is lowest in the second trimester."],
["Ventilation increases","Progesterone stimulates the respiratory center: tidal volume up, PaCO₂ about 30 → mild respiratory alkalosis (helps fetal CO₂ offload)."],
["GFR rises ~50%","Creatinine and BUN fall; 'normal' creatinine may be abnormal in pregnancy."],
["Hypercoagulable state","More clotting factors and fibrinogen reduce bleeding at delivery but raise VTE risk."],
["Insulin resistance","hPL and other placental hormones divert glucose to the fetus → gestational diabetes in some."]]},
quiz:[
{q:"Normal pregnancy causes which change in blood pressure in the second trimester?",o:["Rises markedly","Falls","No change","Only diastolic rises"],a:1,e:"Low SVR; rises back toward baseline in the third trimester. New hypertension after 20 weeks suggests preeclampsia."},
{q:"FRC in late pregnancy is:",o:["Increased","Decreased","Unchanged","Doubled"],a:1,e:"The uterus pushes the diaphragm up; lower O₂ reserve and faster desaturation."},
{q:"In older adults, maximal heart rate:",o:["Increases","Decreases","Stays the same","Doubles"],a:1,e:"Roughly 220 − age; β-adrenergic responsiveness falls."},
{q:"Aging lungs show:",o:["Decreased compliance","Increased compliance and higher RV","Decreased dead space","Increased PaO₂"],a:1,e:"Loss of elastic recoil; A–a gradient widens with age."},
{q:"In older adults, renal blood flow and GFR:",o:["Increase","Decline","Are unchanged","Double"],a:1,e:"Drug doses often need adjustment; low muscle mass hides the rise in creatinine."},
{q:"Thyroid-binding globulin in pregnancy:",o:["Rises (estrogen effect), so total T₄ rises","Falls","Is unchanged","Disappears"],a:0,e:"Free T₄ stays normal; hCG can mildly suppress TSH in the first trimester."},
{q:"Isolated systolic hypertension in older adults is mainly due to:",o:["High cardiac output","Stiffened large arteries","Low blood volume","Anemia"],a:1,e:"Reduced aortic compliance raises systolic pressure and pulse pressure."}],
cases:[
{stem:`A 31-year-old woman at 32 weeks of pregnancy has new headaches and swelling of her face and hands. BP 162/108 mm Hg on two readings 4 hours apart. Reflexes are brisk.

Urine protein-to-creatinine ratio 0.9; platelets 92,000/µL; AST and ALT twice normal.`,q:"Which mechanism underlies her condition?",
o:["Abnormal placental spiral artery remodeling causes placental ischemia and release of anti-angiogenic factors that injure maternal endothelium","Normal pregnancy vasodilation","Gestational diabetes causing nephropathy","Pre-existing essential hypertension only","Excess progesterone stimulating ventilation"],a:0,
why:["Correct. Preeclampsia with severe features: shallow trophoblast invasion → placental hypoperfusion → sFlt-1 and endoglin release → widespread endothelial dysfunction (hypertension, proteinuria, low platelets, liver injury). Delivery is the cure; magnesium prevents seizures.","Normal pregnancy lowers BP.","Not the mechanism.","Onset after 20 weeks with organ injury is preeclampsia.","Unrelated."],
take:"New BP ≥ 140/90 after 20 weeks + proteinuria or organ injury = preeclampsia. Severe features → magnesium and plan delivery."},
{stem:`An 84-year-old woman weighing 48 kg is prescribed a renally cleared drug. Her serum creatinine is 0.9 mg/dL, which her doctor initially calls "normal." Using the Cockcroft-Gault equation, her estimated creatinine clearance is about 33 mL/min.`,q:"Why can a 'normal' serum creatinine hide reduced kidney function in her?",
o:["Low muscle mass produces less creatinine, so serum levels stay low despite reduced GFR","Older kidneys secrete more creatinine","Creatinine is reabsorbed more in aging","Older adults have higher GFR","The liver clears extra creatinine"],a:0,
why:["Correct. Creatinine comes from muscle. Older, smaller people make less, so serum creatinine looks normal while GFR is reduced. Drug doses should be based on estimated clearance.","Not the main explanation.","Creatinine is not significantly reabsorbed.","GFR declines with age.","The liver does not clear creatinine."],
take:"In frail older adults, estimate clearance — don't trust a 'normal' creatinine when dosing drugs."}]
});
