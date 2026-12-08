/* Unit 3 extras: Cardiovascular physiology */
MP.x("ecg",{
curve:{t:"One heartbeat on the ECG",x:"Time (s)",y:"Voltage (mV)",xr:[0,0.8],yr:[-0.5,1.4],xt:[0,0.2,0.4,0.6,0.8],yt:[0,0.5,1],
pts:[[0,0],[0.04,0],[0.08,0.15],[0.12,0],[0.165,0],[0.18,-0.12],[0.2,1.2],[0.22,-0.3],[0.24,0],[0.32,0.02],[0.38,0.2],[0.42,0.3],[0.47,0.05],[0.52,0],[0.8,0]],
m:[[2,"P wave","Atrial depolarization, started by the SA node. Atrial repolarization is hidden in the QRS."],
[4,"PR segment","The impulse is delayed in the AV node (~0.1 s) so the ventricles can fill. Normal PR interval is 0.12–0.20 s."],
[6,"QRS complex","Rapid ventricular depolarization through His bundle, bundle branches and Purkinje fibers. Normal < 0.12 s."],
[9,"ST segment","Ventricles are fully depolarized (plateau phase). Elevation suggests transmural injury (STEMI)."],
[11,"T wave","Ventricular repolarization. Peaked T waves in hyperkalemia; inverted in ischemia."],
[14,"Diastole","Electrical silence until the SA node fires again. The QT interval (Q start to T end) varies with heart rate."]]},
flow:{t:"The conduction pathway of a heartbeat",s:[
["SA node fires","Pacemaker cells in the right atrium depolarize spontaneously via the funny current (I_f) and T-type Ca²⁺ channels — 60–100/min."],
["Atria depolarize","The wave spreads across both atria (P wave) and atrial contraction tops off ventricular filling."],
["AV node delays","Conduction slows to ~0.05 m/s; the PR segment. This protects the ventricles from rapid atrial rates."],
["Bundle of His","The only normal electrical path through the fibrous skeleton between atria and ventricles."],
["Left and right bundle branches","Run down the septum; the septum depolarizes first, left to right."],
["Purkinje fibers","Fastest conduction (~4 m/s) spreads activation from endocardium to epicardium almost at once — narrow QRS."],
["Ventricles contract","Apex first, then base, squeezing blood up toward the outflow valves."]]},
quiz:[
{q:"Which part of the conduction system has the fastest conduction velocity?",o:["AV node","Atrial muscle","Purkinje fibers","SA node"],a:2,e:"Purkinje fibers conduct fastest; the AV node is slowest. 'Park At Venture Avenue': Purkinje > Atria > Ventricles > AV node."},
{q:"Acetylcholine slows heart rate by:",o:["Increasing I_f and making phase 4 steeper","Opening K⁺ channels and decreasing I_f, flattening phase 4","Blocking fast Na⁺ channels","Increasing Ca²⁺ entry"],a:1,e:"Vagal M₂ → Gi lowers cAMP and opens K_ACh channels: more negative maximum diastolic potential and a slower phase-4 slope."},
{q:"Peaked T waves on ECG suggest:",o:["Hypokalemia","Hyperkalemia","Hypocalcemia","Hypothermia"],a:1,e:"Hyperkalemia: peaked T → widened QRS → sine wave. Hypokalemia: U waves, flat T."},
{q:"Hypocalcemia on the ECG typically causes:",o:["Shortened QT","Prolonged QT","Peaked T waves","Delta waves"],a:1,e:"Low Ca²⁺ prolongs phase 2 and the ST segment, lengthening QT. Hypercalcemia shortens QT."},
{q:"A delta wave with a short PR interval suggests:",o:["First-degree AV block","Wolff-Parkinson-White syndrome","Right bundle branch block","Atrial flutter"],a:1,e:"An accessory pathway (bundle of Kent) bypasses the AV node, pre-exciting part of the ventricle."},
{q:"The SA node action potential upstroke (phase 0) is due to:",o:["Fast Na⁺ channels","L-type Ca²⁺ channels","K⁺ efflux","Funny Na⁺ current"],a:1,e:"Nodal tissue lacks functional fast Na⁺ channels at its resting voltage, so the upstroke is slow and Ca²⁺-driven. Verapamil slows AV conduction this way."},
{q:"A progressively lengthening PR interval until a dropped beat describes:",o:["First-degree block","Mobitz I (Wenckebach)","Mobitz II","Third-degree block"],a:1,e:"Wenckebach is usually at the AV node and benign. Mobitz II has fixed PR with sudden drops and is infranodal."}],
cases:[
{stem:`A 68-year-old man on dialysis for end-stage kidney disease missed his last two sessions. He feels weak and has palpitations. Pulse is 54/min; blood pressure 136/82 mm Hg.

Serum K⁺ 7.6 mEq/L. ECG shows tall, peaked T waves, a widened QRS (0.16 s) and flattened P waves.`,q:"Why does severe hyperkalemia widen the QRS complex?",
o:["Depolarized resting potential inactivates fast Na⁺ channels, slowing phase 0 and ventricular conduction","It increases L-type Ca²⁺ current, prolonging the plateau","It hyperpolarizes myocytes, delaying threshold","It blocks the funny current in the SA node","It increases vagal tone on the AV node"],a:0,
why:["Correct. High extracellular K⁺ depolarizes resting myocytes. Fewer Na⁺ channels are available, so the upstroke is slower and conduction through the ventricles takes longer — wide QRS, then sine waves and arrest.","Plateau changes would alter the ST segment and QT, not the QRS.","Hyperkalemia depolarizes, not hyperpolarizes.","The SA node is affected, but that slows rate, not QRS duration.","Vagal tone affects the PR interval, not QRS width."],
take:"Hyperkalemia ECG: peaked T → flat P → wide QRS → sine wave. Give IV calcium first to stabilize the membrane."},
{stem:`A 72-year-old woman is admitted after fainting while shopping. She has had two similar episodes this month without warning. Pulse is 38/min and regular; blood pressure 102/60 mm Hg.

ECG: P waves at 82/min marching through; QRS complexes are wide at 38/min with no relationship between P waves and QRS complexes.`,q:"Which best describes her rhythm and its pacemaker?",
o:["Third-degree (complete) heart block with a ventricular escape rhythm","Mobitz I block with an AV-nodal escape","Sinus bradycardia from increased vagal tone","Atrial fibrillation with slow ventricular response","Mobitz II with 2:1 conduction"],a:0,
why:["Correct. Atria and ventricles beat independently (AV dissociation). The wide QRS at 30–40/min shows a ventricular (Purkinje) escape pacemaker. She needs a permanent pacemaker.","Mobitz I shows progressive PR lengthening before a dropped beat; P waves and QRS stay linked.","Sinus bradycardia has a P before every QRS.","Atrial fibrillation has no organized P waves and an irregularly irregular rhythm.","In 2:1 block every second P conducts with a fixed PR."],
take:"When P and QRS march independently, think complete block. Escape rate tells the level: junctional 40–60 narrow, ventricular 20–40 wide."}]
});

MP.x("cycle",{
curve:{t:"Left ventricular pressure through one cardiac cycle",x:"Time (s)",y:"Pressure (mm Hg)",xr:[0,0.8],yr:[0,140],xt:[0,0.2,0.4,0.6,0.8],yt:[0,40,80,120],
pts:[[0,7],[0.05,12],[0.1,9],[0.12,12],[0.16,80],[0.21,112],[0.26,120],[0.33,108],[0.38,96],[0.43,40],[0.47,6],[0.52,3],[0.62,5],[0.8,7]],
ex:[{m:0,lab:"Aorta",pts:[[0,84],[0.12,80],[0.16,80],[0.21,111],[0.26,119],[0.33,108],[0.38,97],[0.4,93],[0.42,97],[0.55,90],[0.8,84]],at:9}],
m:[[1,"Atrial kick","The atria contract (after the P wave), adding the last ~20% of filling. S₄ can be heard here in a stiff ventricle."],
[3,"Mitral valve closes — S₁","Ventricular pressure exceeds atrial pressure. Isovolumetric contraction: all valves closed, pressure rises steeply."],
[4,"Aortic valve opens","LV pressure exceeds aortic pressure (~80 mm Hg). Rapid ejection begins."],
[6,"Peak systole","Maximal ejection; LV and aortic pressures nearly overlap."],
[8,"Aortic valve closes — S₂","LV pressure falls below aortic pressure. The aorta's elastic recoil makes the dicrotic notch."],
[10,"Mitral valve opens","Isovolumetric relaxation ends when LV pressure drops below left atrial pressure. Rapid filling follows (S₃ if volume overloaded)."],
[13,"Diastasis","Slow filling before the next atrial kick. Tachycardia shortens this phase most."]]},
flow:{t:"The four phases of the cardiac cycle",s:[
["Isovolumetric contraction","Mitral closes (S₁). Volume constant at EDV; pressure rises fast. Highest O₂ consumption phase."],
["Rapid then reduced ejection","Aortic valve opens; stroke volume leaves the ventricle. Volume falls to ESV."],
["Isovolumetric relaxation","Aortic valve closes (S₂). Volume constant at ESV; pressure falls."],
["Rapid filling","Mitral opens; blood rushes in from the left atrium. S₃ is heard here when filling is abnormally fast."],
["Reduced filling (diastasis)","Slow passive filling."],
["Atrial systole","The atrium contracts and completes filling; lost in atrial fibrillation."]]},
quiz:[
{q:"The dicrotic notch on the aortic pressure trace corresponds to:",o:["Mitral valve closure","Aortic valve closure","Atrial contraction","Opening of the aortic valve"],a:1,e:"Aortic valve closure causes a brief backflow and rebound — the notch, coinciding with S₂."},
{q:"An S₄ heart sound is associated with:",o:["Rapid passive filling in volume overload","Atrial contraction into a stiff ventricle","Mitral valve closing","Aortic regurgitation"],a:1,e:"S₄ ('a stiff wall'): LV hypertrophy, aging, ischemia. Absent in atrial fibrillation."},
{q:"Physiological splitting of S₂ widens on inspiration because:",o:["Increased venous return to the right heart delays pulmonic valve closure","The aortic valve closes later","Left ventricular filling rises","Pulmonary pressure increases"],a:0,e:"Inspiration lowers intrathoracic pressure, increasing RV filling and prolonging RV ejection; P₂ comes later."},
{q:"Fixed splitting of S₂ suggests:",o:["Right bundle branch block","Atrial septal defect","Aortic stenosis","Left bundle branch block"],a:1,e:"Left-to-right shunt keeps RV volume high regardless of respiration."},
{q:"The jugular venous 'a' wave is absent in:",o:["Tricuspid stenosis","Atrial fibrillation","Pulmonary hypertension","Complete heart block"],a:1,e:"No coordinated atrial contraction means no a wave. Cannon a waves occur in complete heart block (atrium contracting against a closed tricuspid)."},
{q:"Stroke volume 70 mL, heart rate 75/min. Cardiac output is:",o:["5.25 L/min","4.5 L/min","6.0 L/min","3.5 L/min"],a:0,e:"CO = SV × HR = 70 × 75 = 5,250 mL/min."},
{q:"Which phase is most shortened by tachycardia?",o:["Systole","Isovolumetric contraction","Diastole","Ejection"],a:2,e:"Diastole shortens far more than systole, reducing filling time and coronary perfusion (LV coronary flow occurs mainly in diastole)."}],
cases:[
{stem:`A 76-year-old man has 6 months of exertional chest pain and lightheadedness when he walks his dog. Exam reveals a harsh crescendo-decrescendo systolic murmur at the right upper sternal border radiating to the carotids. S₂ is soft. Carotid upstrokes are weak and delayed.

Echocardiogram shows a calcified aortic valve with a peak gradient of 70 mm Hg.`,q:"During ejection, how do left ventricular and aortic pressures compare?",
o:["LV pressure is much higher than aortic pressure","LV and aortic pressures are nearly equal","Aortic pressure exceeds LV pressure","LV pressure is lower in systole and higher in diastole","Both pressures are lower than normal"],a:0,
why:["Correct. Aortic stenosis creates a large systolic gradient: the LV must generate very high pressure to push blood across the narrow valve. This causes LV hypertrophy (concentric) and, eventually, angina, syncope and heart failure.","This is normal: a healthy valve has almost no gradient.","Aortic pressure exceeding LV pressure in systole would mean no forward flow.","This pattern does not occur.","LV pressure is markedly increased."],
take:"Aortic stenosis = big LV-to-aorta systolic gradient → concentric hypertrophy. 'SAD' symptoms: syncope, angina, dyspnea."},
{stem:`A 54-year-old man has 1 year of worsening shortness of breath on exertion. On exam, there is a soft, blowing, holosystolic murmur at the apex radiating to the left axilla and a loud S₃. The apical impulse is displaced laterally.

Echocardiogram: a flail posterior mitral leaflet; the left atrium and left ventricle are dilated.`,q:"During which phase of the cardiac cycle does regurgitant flow first begin?",
o:["Isovolumetric contraction","Rapid ventricular filling","Isovolumetric relaxation","Atrial systole","Diastasis"],a:0,
why:["Correct. With an incompetent mitral valve, blood flows back into the left atrium as soon as LV pressure exceeds LA pressure — so there is no true isovolumetric contraction. Flow continues throughout systole (holosystolic).","Rapid filling is the forward flow that produces his S₃ because of the large regurgitant volume returning.","In relaxation, LV pressure is falling; flow into the atrium has stopped.","Atrial systole pushes blood into the ventricle.","Diastasis is passive filling."],
take:"Mitral regurgitation: no true isovolumetric phases, holosystolic apical murmur to the axilla, volume overload (dilated LA/LV, S₃)."}]
});

MP.x("pvloop",{
curve:{t:"Left ventricular pressure–volume loop",x:"LV volume (mL)",y:"LV pressure (mm Hg)",xr:[30,170],yr:[0,140],xt:[50,90,130,170],yt:[0,40,80,120],sharp:true,
pts:[[50,8],[58,5],[75,5],[95,6],[120,10],[120,45],[120,80],[115,100],[102,116],[85,120],[68,112],[52,100],[50,55],[50,8]],
ex:[{m:6,lab:"↑ Preload",pts:[[50,8],[58,5],[80,5],[115,8],[150,16],[150,50],[150,82],[143,104],[125,122],[100,126],[75,116],[54,102],[50,55],[50,8]],at:5}],
m:[[0,"Mitral valve opens","Start of filling at end-systolic volume (~50 mL). The bottom edge of the loop follows the passive (diastolic) compliance curve."],
[4,"Mitral closes — EDV","End-diastolic volume ~120 mL. EDV is the preload."],
[6,"Aortic valve opens","Isovolumetric contraction has raised pressure to aortic diastolic pressure (~80)."],
[9,"Ejection","Blood leaves the ventricle; stroke volume = loop width (EDV − ESV ≈ 70 mL)."],
[11,"Aortic closes — ESV","End-systolic point lies on the ESPVR line; its slope reflects contractility."],
[13,"Isovolumetric relaxation","Pressure falls at constant volume until the mitral valve opens again."],
[13,"Effect of more preload","A fluid bolus widens the loop to the right: higher EDV, larger stroke volume (Frank-Starling), same ESV."]]},
flow:{t:"Frank-Starling: why a stretched heart pumps more",s:[
["Venous return increases","Lying down, leg raise or IV fluids increase blood returning to the heart."],
["EDV rises","The ventricle fills to a larger end-diastolic volume."],
["Sarcomeres stretch toward optimal length","Better actin–myosin overlap, and stretch increases troponin C Ca²⁺ sensitivity."],
["Contraction force rises","More force without any change in contractility (same ESPVR)."],
["Stroke volume increases","Output matches input. The two ventricles stay balanced beat by beat."],
["In failure the curve flattens","A failing ventricle gains little SV from more volume — it just raises filling pressure and causes congestion."]]},
quiz:[
{q:"Increased contractility (e.g., dobutamine) shifts the PV loop by:",o:["Raising EDV only","Steeper ESPVR, lower ESV and larger stroke volume","Increasing ESV","Shifting the diastolic curve up"],a:1,e:"The end-systolic point moves left and up; the loop widens to the left."},
{q:"Stroke work is represented by:",o:["Loop width","Loop height","Area inside the loop","Slope of the ESPVR"],a:2,e:"Area = pressure × volume = external work done per beat."},
{q:"Diastolic dysfunction (stiff ventricle) appears as:",o:["A steeper end-diastolic PV relationship","A flatter ESPVR","Lower filling pressures","A wider loop"],a:0,e:"A stiff LV needs higher pressure for the same volume — HFpEF from hypertension, aging, amyloidosis."},
{q:"Ejection fraction is calculated as:",o:["ESV/EDV","SV/EDV","SV/ESV","EDV − ESV"],a:1,e:"EF = (EDV − ESV)/EDV. Normal 55–70%. EDV − ESV is stroke volume itself."},
{q:"In chronic aortic regurgitation, the PV loop shows:",o:["No true isovolumetric relaxation and a much larger EDV","Narrow loop with high systolic pressure","Unchanged loop","Very small EDV"],a:0,e:"Blood leaks back in diastole: huge EDV and SV, eccentric hypertrophy, wide pulse pressure."},
{q:"A drug that only lowers afterload (arteriolar dilator) will:",o:["Decrease stroke volume","Increase stroke volume by lowering ESV","Increase ESV","Narrow the loop"],a:1,e:"The ventricle empties further against lower pressure: loop shifts down and widens to the left."},
{q:"Preload is best estimated clinically by:",o:["Mean arterial pressure","Left ventricular end-diastolic volume or pressure","Systemic vascular resistance","Ejection fraction"],a:1,e:"Preload = EDV (approximated by LVEDP or pulmonary capillary wedge pressure)."}],
cases:[
{stem:`A 64-year-old man with ischemic cardiomyopathy (EF 25%) is admitted with worsening dyspnea, orthopnea and leg swelling after eating salty food over the holidays. Blood pressure is 118/74 mm Hg, JVP is 14 cm, and there are bibasilar crackles. He is given IV furosemide and diuresis of 3 L follows. His breathing improves greatly, but his blood pressure and cardiac output change very little.`,q:"Why did removing 3 L of fluid barely change his cardiac output?",
o:["On a flat part of his Frank-Starling curve, lowering preload reduces filling pressure without much change in stroke volume","Furosemide increased his contractility","Diuresis lowered afterload markedly","His heart rate doubled to compensate","Diuretics increase EDV"],a:0,
why:["Correct. In systolic failure the Frank-Starling curve is low and flat. He was operating at very high EDV and filling pressure. Diuresis moved him left along the flat part: congestion improved, stroke volume barely changed.","Loop diuretics do not change contractility.","Diuresis mainly lowers preload.","Nothing suggests a doubled heart rate.","Diuretics lower EDV."],
take:"In heart failure, diuretics relieve congestion (pressure) without much loss of output — because the curve is flat at high volumes."},
{stem:`A 47-year-old woman with long-standing untreated hypertension has 8 months of exertional breathlessness. Blood pressure is 172/104 mm Hg. There is an S₄ gallop. Chest x-ray shows mild pulmonary congestion.

Echocardiogram: concentric left ventricular hypertrophy, normal chamber size, ejection fraction 64%, and impaired relaxation with high filling pressures.`,q:"Compared with a normal heart, her LV pressure–volume loop most likely shows:",
o:["A steeper diastolic pressure–volume curve with high end-diastolic pressure at normal EDV","A rightward shift with greatly increased EDV and low EF","A flatter ESPVR with large ESV","Absent isovolumetric phases","A lower peak systolic pressure"],a:0,
why:["Correct. Heart failure with preserved EF: thick, stiff walls need high pressure to fill. The diastolic limb rises steeply, causing pulmonary congestion despite a normal EF.","That describes dilated (systolic) failure.","Contractility is preserved (EF 64%).","Isovolumetric phases are lost with regurgitant valves.","Peak systolic pressure is high in hypertension."],
take:"HFpEF: stiff ventricle, steep diastolic curve, S₄, normal EF. HFrEF: dilated ventricle, flat ESPVR, low EF."}]
});

MP.x("hemo",{
flow:{t:"Why small arterioles control blood pressure — Poiseuille in action",s:[
["Flow = ΔP / R","Like Ohm's law: Q = (MAP − RAP) / TPR. For the whole body, CO = MAP / TPR."],
["R depends on r⁴","Poiseuille: R = 8ηL / πr⁴. Radius is the dominant term."],
["Halve the radius","Resistance rises 16-fold. A small change in vessel tone makes a big change in flow."],
["Arterioles are the control valves","They hold the largest pressure drop and have thick smooth muscle walls, so sympathetic α₁ tone sets TPR."],
["Series vs parallel","Organs are in parallel, so total resistance is lower than any single organ's; removing an organ raises TPR."],
["Viscosity matters too","Polycythemia raises η and resistance; anemia lowers it."],
["Turbulence makes noise","High velocity or low viscosity raises the Reynolds number: bruits and murmurs."]]},
quiz:[
{q:"Which vessels hold most of the blood volume at rest?",o:["Arteries","Arterioles","Capillaries","Veins"],a:3,e:"About 2/3 of blood volume sits in compliant veins — the capacitance vessels."},
{q:"Pulse pressure increases with:",o:["Lower arterial compliance","Lower stroke volume","Aortic stenosis","Tachycardia with low SV"],a:0,e:"PP ≈ SV / compliance. Stiff aortas in older adults raise systolic pressure and PP."},
{q:"MAP for a BP of 120/80 is about:",o:["100 mm Hg","93 mm Hg","80 mm Hg","110 mm Hg"],a:1,e:"MAP ≈ DBP + 1/3(PP) = 80 + 13 = 93."},
{q:"Turbulent flow is more likely with:",o:["High viscosity","Low velocity","Anemia","Small vessel diameter at low flow"],a:2,e:"Reynolds number rises with velocity and diameter and falls with viscosity — anemia lowers viscosity and raises velocity (flow murmurs)."},
{q:"Adding a second resistor in parallel:",o:["Raises total resistance","Lowers total resistance","Does not change resistance","Doubles flow in each resistor"],a:1,e:"1/R_total = 1/R₁ + 1/R₂ — parallel circuits always lower total resistance."},
{q:"Compliance (C) is defined as:",o:["ΔP/ΔV","ΔV/ΔP","Flow × resistance","Pressure × radius"],a:1,e:"Compliance = change in volume per change in pressure; veins are ~20× more compliant than arteries."},
{q:"Polycythemia vera increases resistance mainly through:",o:["Vessel radius","Vessel length","Blood viscosity","Heart rate"],a:2,e:"High hematocrit raises viscosity, increasing resistance and thrombosis risk."}],
cases:[
{stem:`A 68-year-old man has calf pain when he walks two blocks that goes away after 2 minutes of rest. He has smoked for 45 years. Femoral pulses are present, but popliteal and pedal pulses are weak. A bruit is heard over the right superficial femoral artery.

Angiography shows the artery's radius is reduced to half of normal over a short segment.`,q:"By roughly how much has the resistance of that segment increased?",
o:["16-fold","2-fold","4-fold","8-fold","32-fold"],a:0,
why:["Correct. R ∝ 1/r⁴, so halving the radius increases resistance by 2⁴ = 16. Flow at rest may be adequate, but it cannot rise enough during exercise — claudication.","Doubling would be the effect of doubling length or viscosity.","4-fold is (1/r²), the change in cross-sectional area, not resistance.","8 is 2³ — not a term in Poiseuille's law.","32 overestimates it."],
take:"Resistance rises with the fourth power of lost radius: small plaques matter a lot when demand rises."},
{stem:`A 26-year-old woman with heavy menstrual periods reports fatigue and palpitations. She is pale. Pulse is 104/min. A soft midsystolic murmur is heard at the left sternal border; it disappears after treatment.

Hemoglobin 7.2 g/dL, MCV 68 fL, ferritin 4 ng/mL. Echocardiogram is structurally normal.`,q:"What best explains her murmur?",
o:["Low blood viscosity and high cardiac output increase the Reynolds number, causing turbulent flow","Iron deficiency damaged the pulmonary valve","Low hematocrit raised peripheral resistance","Increased blood viscosity slowed flow","Tachycardia caused valve regurgitation"],a:0,
why:["Correct. Anemia lowers viscosity and raises velocity (high-output state), so flow becomes turbulent across normal valves — a benign flow murmur.","Iron deficiency does not damage valves; echo is normal.","Lower viscosity decreases resistance.","Viscosity is decreased.","Her valves are normal."],
take:"Reynolds number ↑ with velocity and ↓ with viscosity: anemia and pregnancy produce flow murmurs."}]
});

MP.x("starling",{
flow:{t:"Fluid movement along a capillary",s:[
["Arterial end: high Pc","Capillary hydrostatic pressure is ~35 mm Hg at the arteriolar end and pushes fluid out."],
["Oncotic pressure pulls back","Plasma proteins (mainly albumin) exert ~25 mm Hg of oncotic pressure, holding fluid in."],
["Net filtration","Jv = Kf[(Pc − Pi) − σ(πc − πi)]. Positive at the arterial end = filtration."],
["Pc falls along the vessel","By the venous end Pc is ~15 mm Hg."],
["Net reabsorption (partial)","Oncotic pressure now exceeds hydrostatic pressure; some fluid returns. Overall, filtration slightly exceeds reabsorption."],
["Lymphatics return the rest","About 2–4 L/day of filtered fluid and leaked protein return via lymph to the thoracic duct."],
["Edema when the balance tips","↑Pc (heart failure), ↓πc (nephrotic syndrome, cirrhosis), ↑Kf (burns, sepsis) or blocked lymph."]]},
quiz:[
{q:"Edema in left-sided heart failure begins in the lungs because:",o:["Pulmonary capillary hydrostatic pressure rises","Plasma oncotic pressure falls","Lymphatic flow stops","Capillary permeability increases"],a:0,e:"Back-pressure raises pulmonary venous and capillary pressure → interstitial then alveolar edema."},
{q:"Kwashiorkor causes edema mainly by:",o:["Increased Pc","Reduced plasma oncotic pressure from low protein intake","Lymphatic obstruction","Increased capillary permeability"],a:1,e:"Low albumin → low πc. Distended belly with edema despite some caloric intake."},
{q:"Burns cause edema mainly through:",o:["Lower Pc","Increased capillary permeability (↑Kf, ↓σ)","Higher plasma albumin","Venous thrombosis"],a:1,e:"Damaged endothelium leaks protein and fluid."},
{q:"Arteriolar dilation in a tissue will:",o:["Decrease Pc and filtration","Increase Pc and filtration","Not affect filtration","Raise oncotic pressure"],a:1,e:"Less precapillary resistance transmits more arterial pressure to the capillary."},
{q:"Interstitial oncotic pressure normally is:",o:["Higher than plasma oncotic pressure","Much lower than plasma oncotic pressure","Equal to plasma oncotic pressure","Zero in all tissues"],a:1,e:"Little protein crosses capillaries (σ near 1 for albumin in most tissues), so πi is low (~5–8 mm Hg; higher in the lung and liver)."},
{q:"Filariasis (Wuchereria bancrofti) causes massive leg swelling by:",o:["Lymphatic obstruction","Increased capillary oncotic pressure","Heart failure","Venous valve failure"],a:0,e:"Adult worms block lymphatics → elephantiasis."},
{q:"The reflection coefficient σ = 1 means:",o:["The capillary is freely permeable to protein","The capillary wall is impermeable to protein, so oncotic pressure is fully effective","Fluid cannot cross","There is no hydrostatic pressure"],a:1,e:"σ near 1 = proteins fully reflected; σ near 0 = proteins leak and their oncotic effect is lost."}],
cases:[
{stem:`A 6-year-old boy has puffy eyes in the mornings and swollen legs for 2 weeks. His urine is foamy. Blood pressure is normal. There is pitting edema of both legs and mild ascites.

Urine: 4+ protein, no red cells. Serum albumin 1.6 g/dL; cholesterol 380 mg/dL.`,q:"Which Starling force change best explains his edema?",
o:["Reduced capillary oncotic pressure","Increased capillary hydrostatic pressure","Increased interstitial oncotic pressure from lymph obstruction","Increased capillary permeability to protein in all tissues","Increased interstitial hydrostatic pressure"],a:0,
why:["Correct. Nephrotic syndrome (likely minimal change disease at this age): heavy proteinuria → low albumin → low πc → net filtration rises everywhere, especially in loose tissues like eyelids.","Pc is not the primary change; BP is normal.","Lymphatics are normal.","Systemic capillary permeability is normal; the leak is at the glomerulus.","Raised interstitial pressure opposes filtration."],
take:"Low albumin (nephrotic syndrome, cirrhosis, malnutrition) → low oncotic pressure → generalized edema."},
{stem:`A 58-year-old man with diabetes is admitted with fever and hypotension from a urinary source. He receives 6 L of IV fluid over 24 hours. On day 2 he develops increasing hypoxemia. Chest x-ray shows bilateral fluffy infiltrates. Pulmonary capillary wedge pressure is 10 mm Hg and echocardiogram shows normal LV function.`,q:"His pulmonary edema is best explained by:",
o:["Increased capillary permeability allowing protein-rich fluid into the alveoli","Raised pulmonary capillary hydrostatic pressure from LV failure","Reduced plasma oncotic pressure alone","Lymphatic obstruction from tumor","Reduced alveolar surface tension"],a:0,
why:["Correct. Sepsis-induced ARDS: inflammatory injury to capillary endothelium and alveolar epithelium raises Kf and lowers σ. The normal wedge pressure excludes cardiogenic edema.","Wedge pressure 10 mm Hg and normal LV function argue against cardiogenic edema.","Oncotic pressure may be lower, but alone it would not produce this ARDS picture with a normal wedge.","No evidence of lymphatic obstruction.","Reduced surface tension would help, not harm; surfactant is in fact damaged in ARDS."],
take:"Normal wedge pressure + bilateral edema = noncardiogenic (permeability) edema, as in ARDS."}]
});

MP.x("bpreg",{
flow:{t:"The baroreceptor reflex when blood pressure falls",s:[
["MAP drops","Standing up, bleeding or vasodilation lowers arterial pressure."],
["Baroreceptors stretch less","Carotid sinus (CN IX) and aortic arch (CN X) receptors fire fewer impulses."],
["Nucleus tractus solitarius","The medulla receives less input and reduces parasympathetic output."],
["Sympathetic outflow rises","Vasomotor center increases sympathetic firing."],
["Heart rate and contractility rise","β₁ effects on the SA node and ventricles raise cardiac output."],
["Arterioles and veins constrict","α₁ vasoconstriction raises TPR; venoconstriction boosts venous return."],
["MAP is restored in seconds","Slower systems follow: renin–angiotensin–aldosterone and ADH conserve volume over hours to days."]]},
quiz:[
{q:"Carotid sinus massage causes:",o:["Tachycardia","Bradycardia, by increasing baroreceptor firing","Vasoconstriction","Increased contractility"],a:1,e:"Pressing the sinus mimics high BP → more vagal output → slowed heart rate; can terminate SVT."},
{q:"Which is the strongest long-term regulator of blood pressure?",o:["Baroreceptor reflex","The kidney's control of sodium and volume","Chemoreceptors","Cushing reflex"],a:1,e:"Baroreceptors reset within days. Renal pressure natriuresis and RAAS control long-term pressure."},
{q:"Angiotensin II does NOT:",o:["Constrict arterioles","Stimulate aldosterone","Stimulate ADH and thirst","Dilate efferent arterioles"],a:3,e:"Ang II constricts the efferent arteriole (preserving GFR when volume is low)."},
{q:"Renin is secreted by:",o:["Macula densa cells","Juxtaglomerular cells of the afferent arteriole","Adrenal cortex","Liver"],a:1,e:"JG cells release renin in response to low perfusion pressure, β₁ stimulation and low NaCl delivery to the macula densa."},
{q:"After hemorrhage, peripheral chemoreceptors contribute to the response when:",o:["MAP falls below about 60 mm Hg","Blood loss is under 5%","PaO₂ rises","Baroreceptors increase firing"],a:0,e:"Poor perfusion of carotid bodies causes stagnant hypoxia and strong sympathetic activation."},
{q:"The Bezold-Jarisch reflex and vasovagal syncope involve:",o:["Sudden sympathetic withdrawal and vagal activation causing hypotension and bradycardia","Sympathetic surge","Renin release","ANP release"],a:0,e:"Triggered by emotion, pain or prolonged standing; vagal outflow drops HR and BP → fainting."},
{q:"Orthostatic hypotension is common in diabetic autonomic neuropathy because:",o:["The baroreflex efferent sympathetic limb is damaged","ANP is too high","Renin is too high","Venous compliance falls"],a:0,e:"Standing pools blood in the legs; without sympathetic vasoconstriction BP falls."}],
cases:[
{stem:`A 22-year-old man is brought in after a motorcycle crash with an open femur fracture. He is anxious and cool to the touch. Pulse is 132/min; blood pressure 92/70 mm Hg; respiratory rate 26/min. Capillary refill is 4 seconds. Urine output is low.`,q:"Which set of changes is expected in his body's compensatory response?",
o:["↓ baroreceptor firing, ↑ sympathetic tone, ↑ renin, ↑ ADH","↑ baroreceptor firing, ↑ vagal tone, ↓ renin","↓ sympathetic tone, ↑ ANP, ↑ urine output","↑ baroreceptor firing, ↑ renin, ↓ ADH","No change until MAP falls below 50 mm Hg"],a:0,
why:["Correct. Lower pressure reduces baroreceptor stretch → sympathetic activation (tachycardia, cool skin, narrow pulse pressure). Renin rises from low renal perfusion and β₁; ADH rises with volume loss.","Increased baroreceptor firing means high pressure.","ANP rises with atrial stretch from volume overload, not hemorrhage.","Mixed directions; ADH is up, baroreceptor firing down.","Compensation starts with small losses."],
take:"Hemorrhage: baroreceptors fire less → sympathetic up → tachycardia, vasoconstriction, narrow pulse pressure; RAAS and ADH hold volume."},
{stem:`A 71-year-old woman with Parkinson disease reports dizziness when she stands, sometimes nearly fainting in the morning. Lying blood pressure is 142/84 mm Hg with pulse 72/min. After 3 minutes standing, blood pressure is 96/60 mm Hg with pulse 74/min.`,q:"Which best explains the absence of a heart rate increase on standing?",
o:["Failure of the efferent sympathetic limb of the baroreceptor reflex (autonomic failure)","Volume depletion from diuretics","Excess vagal tone from carotid sinus hypersensitivity","High levels of circulating catecholamines","Increased baroreceptor sensitivity"],a:0,
why:["Correct. Neurogenic orthostatic hypotension: BP falls ≥20/10 but HR barely changes, showing the reflex cannot raise sympathetic output (seen in Parkinson disease, multiple system atrophy, diabetes).","Volume depletion causes orthostatic hypotension with a brisk compensatory tachycardia.","Carotid sinus hypersensitivity causes sudden bradycardia with neck pressure.","High catecholamines would raise HR.","Increased sensitivity would strengthen compensation."],
take:"Orthostatic BP drop with a rising pulse = volume; with a flat pulse = autonomic failure."}]
});
