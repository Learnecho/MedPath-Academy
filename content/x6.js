/* Unit 6 extras: Gastrointestinal physiology */
MP.x("gihorm",{
flow:{t:"A fatty meal enters the duodenum: the hormone cascade",s:[
["Chyme with fat and protein arrives","Fatty acids, amino acids and acid reach the duodenum."],
["I cells release CCK","Cholecystokinin acts through CCK-A receptors and vagal afferents."],
["Gallbladder contracts, sphincter of Oddi relaxes","Bile flows into the duodenum to emulsify fat. (Gallstone pain after fatty meals.)"],
["Pancreas secretes enzymes","CCK stimulates acinar cells: lipase, amylase, proteases."],
["S cells release secretin","Acid (pH < 4.5) triggers secretin, which makes pancreatic ductal cells secrete HCO₃⁻ to neutralize acid."],
["K cells release GIP","Glucose and fat trigger GIP, which enhances insulin release (incretin) and slows gastric secretion."],
["Stomach slows down","CCK, secretin and GIP slow gastric emptying so the small intestine is not overloaded."]]},
quiz:[
{q:"Gastrin is secreted by G cells in the:",o:["Gastric fundus","Gastric antrum and duodenum","Ileum","Pancreatic acini"],a:1,e:"Stimulated by peptides, distension, vagal GRP; inhibited by low antral pH via somatostatin."},
{q:"Somatostatin:",o:["Stimulates all GI secretions","Inhibits most GI hormones and secretions","Only stimulates insulin","Causes gallbladder contraction"],a:1,e:"The universal 'off switch'; octreotide treats VIPomas and variceal bleeding."},
{q:"VIPoma causes:",o:["Constipation","Watery diarrhea, hypokalemia and achlorhydria (WDHA)","Hypercalcemia only","Peptic ulcers"],a:1,e:"VIP increases intestinal secretion and relaxes smooth muscle."},
{q:"Motilin is responsible for:",o:["Gallbladder contraction","Migrating motor complexes during fasting","Gastric acid secretion","Satiety signals"],a:1,e:"MMC 'housekeeping waves' clear the gut between meals; erythromycin is a motilin agonist."},
{q:"GLP-1 agonists (e.g., semaglutide) lower glucose partly by:",o:["Increasing glucagon","Enhancing glucose-dependent insulin release and slowing gastric emptying","Blocking SGLT2","Increasing hepatic glucose output"],a:1,e:"They also reduce appetite and cause weight loss."},
{q:"Ghrelin:",o:["Signals satiety","Stimulates hunger and GH release","Inhibits gastric emptying","Is made in adipose tissue"],a:1,e:"Ghrelin is made in the stomach and rises before meals; leptin from fat signals satiety."},
{q:"A positive secretin stimulation test (paradoxical gastrin rise) suggests:",o:["Pernicious anemia","Gastrinoma","Atrophic gastritis","Normal stomach"],a:1,e:"Secretin normally suppresses gastrin; gastrinoma cells release more."}],
cases:[
{stem:`A 44-year-old woman has 3 months of episodic right upper quadrant pain that starts about 30–60 minutes after eating fried or fatty foods and lasts 2–3 hours. She is afebrile between episodes. Murphy sign is absent today.

Ultrasound shows multiple gallstones without gallbladder wall thickening.`,q:"Which hormone triggers her pain after fatty meals?",
o:["Cholecystokinin","Secretin","Gastrin","Motilin","Somatostatin"],a:0,
why:["Correct. Fatty acids in the duodenum release CCK, which contracts the gallbladder. Contraction against a stone impacted in the cystic duct causes biliary colic.","Secretin stimulates pancreatic bicarbonate.","Gastrin stimulates acid.","Motilin drives fasting MMCs.","Somatostatin inhibits gallbladder contraction (octreotide can cause gallstones)."],
take:"CCK: fat in the duodenum → gallbladder contraction + pancreatic enzymes. That is why biliary colic follows fatty meals."},
{stem:`A 46-year-old man has 6 months of profuse watery diarrhea (about 4 L/day) that continues when he fasts. He has muscle weakness and flushing episodes.

Serum K⁺ 2.6 mEq/L, HCO₃⁻ 17 mEq/L. Gastric pH is high. Stool osmotic gap is low. CT shows a 3-cm mass in the tail of the pancreas.`,q:"The tumor most likely secretes:",
o:["Vasoactive intestinal peptide","Gastrin","Glucagon","Somatostatin","Insulin"],a:0,
why:["Correct. VIPoma (Verner-Morrison): VIP drives massive secretory diarrhea (persists with fasting, low osmotic gap), hypokalemia, acidosis from bicarbonate loss, achlorhydria and flushing. Octreotide reduces symptoms.","Gastrinoma causes ulcers and high acid (low gastric pH).","Glucagonoma causes necrolytic migratory erythema and diabetes.","Somatostatinoma causes gallstones, diabetes and steatorrhea.","Insulinoma causes hypoglycemia."],
take:"Secretory diarrhea + hypokalemia + achlorhydria = VIPoma."}]
});

MP.x("motility",{
flow:{t:"Swallowing a bite of food",s:[
["Oral (voluntary) phase","The tongue pushes the bolus back into the pharynx."],
["Pharyngeal reflex","The swallowing center in the medulla takes over: soft palate rises, epiglottis covers the larynx, breathing stops briefly."],
["Upper esophageal sphincter relaxes","Cricopharyngeus opens; the bolus enters the esophagus."],
["Primary peristalsis","A coordinated wave (vagal, myenteric plexus) carries the bolus down."],
["LES relaxes","Mediated by NO and VIP from inhibitory neurons. In achalasia these neurons are lost."],
["Receptive relaxation of stomach","The fundus relaxes (vagovagal reflex) to accept food without a pressure rise."],
["LES closes","Tone returns to prevent reflux. Low tone → GERD."]]},
quiz:[
{q:"Interstitial cells of Cajal function as:",o:["Hormone-secreting cells","Pacemakers that generate slow waves","Immune cells","Stem cells"],a:1,e:"They set the basic electrical rhythm: 3/min stomach, 12/min duodenum, 8–9/min ileum."},
{q:"Which nerve plexus mainly controls GI motility?",o:["Submucosal (Meissner)","Myenteric (Auerbach)","Celiac","Phrenic"],a:1,e:"Myenteric = motility; submucosal = secretion and blood flow."},
{q:"Barium swallow showing a 'bird's beak' suggests:",o:["Esophageal cancer","Achalasia","Zenker diverticulum","Scleroderma esophagus"],a:1,e:"Dilated esophagus tapering to a tight LES."},
{q:"The vomiting center receives input from the chemoreceptor trigger zone in the:",o:["Hypothalamus","Area postrema (outside the blood–brain barrier)","Cerebellum","Pons"],a:1,e:"The CTZ senses circulating toxins and drugs; blocked by ondansetron (5-HT₃) and metoclopramide (D₂)."},
{q:"Scleroderma affects the esophagus by:",o:["Increasing LES tone","Smooth muscle atrophy and fibrosis causing low LES pressure and weak peristalsis","Destroying striated muscle","Causing diverticula"],a:1,e:"Severe GERD and dysphagia for solids and liquids."},
{q:"The gastrocolic reflex:",o:["Inhibits colon motility after eating","Increases colon motility after food enters the stomach","Controls swallowing","Relaxes the LES"],a:1,e:"Explains the urge to defecate after meals."},
{q:"Diabetic gastroparesis is caused by:",o:["Gastric outlet obstruction","Vagal neuropathy slowing gastric emptying","Excess motilin","Increased gastrin"],a:1,e:"Early satiety, nausea, bloating; metoclopramide or erythromycin may help."}],
cases:[
{stem:`A 38-year-old woman has 2 years of difficulty swallowing both solids and liquids, regurgitation of undigested food at night and weight loss of 6 kg. She drinks water to help food go down.

Barium swallow: dilated esophagus with a smooth 'bird's beak' narrowing at the gastroesophageal junction. Manometry: absent peristalsis and incomplete LES relaxation with high resting LES pressure.`,q:"Which mechanism underlies her condition?",
o:["Loss of inhibitory (NO/VIP) neurons in the myenteric plexus","Fibrosis of esophageal smooth muscle","Increased vagal cholinergic tone only","Mechanical obstruction from a tumor","Autoantibodies against nicotinic ACh receptors"],a:0,
why:["Correct. Primary achalasia: degeneration of inhibitory myenteric neurons means the LES cannot relax and peristalsis is lost. Chagas disease (Trypanosoma cruzi) can cause the same picture.","Fibrosis with LOW LES pressure is scleroderma.","Not the primary process.","Pseudoachalasia from cancer must be excluded in older patients with rapid weight loss, but dysphagia to both solids and liquids from the start favors a motility problem.","Myasthenia affects striated muscle."],
take:"Achalasia: no LES relaxation, no peristalsis, dysphagia to solids and liquids from the start, bird's beak."},
{stem:`A 6-week-old firstborn boy has had forceful, non-bilious vomiting after every feed for 1 week. He is hungry immediately after vomiting. He has lost weight. A small, firm, olive-shaped mass is felt in the epigastrium. Visible peristaltic waves move from left to right after feeding.

Serum: Na⁺ 133, K⁺ 3.0, Cl⁻ 88, HCO₃⁻ 34 mEq/L.`,q:"Which acid–base and electrolyte pattern does his condition cause, and why?",
o:["Hypochloremic, hypokalemic metabolic alkalosis from loss of gastric HCl and volume depletion","Normal AG metabolic acidosis from bicarbonate loss","High AG metabolic acidosis from starvation ketosis","Respiratory alkalosis from crying","Hyperkalemic acidosis from dehydration"],a:0,
why:["Correct. Hypertrophic pyloric stenosis: vomiting gastric HCl loses H⁺ and Cl⁻. Volume depletion activates aldosterone, causing renal K⁺ and H⁺ loss (paradoxical aciduria), keeping the alkalosis going.","Bicarbonate loss happens with diarrhea or lower GI fluid.","Ketosis is minor compared with HCl loss.","Not the main process.","K⁺ is low."],
take:"Pyloric stenosis: projectile non-bilious vomiting, olive mass, hypochloremic hypokalemic metabolic alkalosis. Correct fluids before pyloromyotomy."}]
});

MP.x("secretion",{
flow:{t:"How a parietal cell makes stomach acid",s:[
["Three stimulators","Acetylcholine (vagus, M₃), gastrin (CCK-B) and histamine from ECL cells (H₂)."],
["Second messengers","ACh and gastrin raise Ca²⁺; histamine raises cAMP. Together they potentiate each other."],
["Carbonic anhydrase makes H⁺","CO₂ + H₂O → H⁺ + HCO₃⁻ inside the parietal cell."],
["H⁺/K⁺-ATPase pumps acid","The proton pump moves H⁺ into the lumen in exchange for K⁺. PPIs (omeprazole) block it irreversibly."],
["Alkaline tide","HCO₃⁻ exits into the blood in exchange for Cl⁻ — blood pH rises slightly after meals."],
["Cl⁻ follows H⁺","Cl⁻ channels on the apical side deliver Cl⁻ — HCl forms."],
["Negative feedback","Low antral pH releases somatostatin, which shuts off gastrin."]]},
quiz:[
{q:"Which drug reduces acid by blocking the final common step?",o:["Ranitidine/famotidine","Omeprazole","Misoprostol","Sucralfate"],a:1,e:"PPIs inhibit the H⁺/K⁺-ATPase. H₂ blockers act upstream on histamine."},
{q:"Pancreatic enzyme secretion is mainly stimulated by:",o:["Secretin","CCK and ACh","Gastrin","Somatostatin"],a:1,e:"Secretin stimulates ductal bicarbonate."},
{q:"Saliva is hypotonic because ductal cells:",o:["Secrete water","Reabsorb Na⁺ and Cl⁻ without water","Add urea","Add glucose"],a:1,e:"Saliva starts isotonic in the acini; ducts reabsorb NaCl and secrete K⁺ and HCO₃⁻."},
{q:"Pernicious anemia is caused by autoimmune destruction of:",o:["Chief cells","Parietal cells","G cells","D cells"],a:1,e:"Loss of intrinsic factor → B₁₂ deficiency; achlorhydria → high gastrin."},
{q:"Most bile acids are recycled via:",o:["Urine","Enterohepatic circulation from the terminal ileum","Colonic absorption","Lymphatics"],a:1,e:"~95% are reabsorbed in the terminal ileum and returned via portal blood."},
{q:"Prostaglandins protect the stomach by:",o:["Increasing acid","Increasing mucus and bicarbonate and blood flow","Decreasing mucus","Blocking gastrin"],a:1,e:"NSAIDs remove this protection, causing ulcers; misoprostol replaces it."},
{q:"Which enzyme activates other pancreatic proenzymes?",o:["Enterokinase","Trypsin","Pepsin","Lipase"],a:1,e:"Enterokinase activates trypsinogen to trypsin; trypsin then activates the rest."}],
cases:[
{stem:`A 52-year-old woman has fatigue, tingling in her feet and unsteady walking in the dark. She has vitiligo. Tongue is smooth and red. Vibration and position sense are reduced in both feet. Romberg sign is positive.

Hb 8.9 g/dL, MCV 118 fL; hypersegmented neutrophils. Serum B₁₂ is low; methylmalonic acid is high. Gastrin is markedly elevated. Antibodies to intrinsic factor are present.`,q:"Why is her gastrin elevated?",
o:["Achlorhydria from parietal cell loss removes the acid-driven somatostatin brake on G cells","A gastrinoma","B₁₂ deficiency stimulates G cells directly","Intrinsic factor antibodies cross-react with gastrin receptors","H. pylori infection of the antrum"],a:0,
why:["Correct. Autoimmune gastritis destroys parietal cells (fundus/body), so no acid is made. Without low antral pH, somatostatin is not released and G cells secrete gastrin freely.","Gastrinoma causes high acid and ulcers, not achlorhydria.","B₁₂ has no such effect.","There is no such cross-reaction.","H. pylori can raise gastrin, but antibodies to intrinsic factor and the clinical picture point to pernicious anemia."],
take:"Pernicious anemia: parietal cell loss → no acid, no intrinsic factor → B₁₂ deficiency and high gastrin."},
{stem:`A 47-year-old man had 1 m of his terminal ileum removed for Crohn disease 2 years ago. He now has watery diarrhea after meals, and has developed a gallstone. Stools float and are greasy.`,q:"Which mechanism best explains his greasy stools?",
o:["Loss of bile acid reabsorption depletes the bile acid pool, impairing micelle formation and fat absorption","Pancreatic lipase deficiency","Gastric acid hypersecretion inactivating lipase","Lactase deficiency","Increased bile acid synthesis by the liver"],a:0,
why:["Correct. The terminal ileum reabsorbs bile acids. When > 100 cm is lost, the liver cannot keep up, the pool shrinks, micelles fail, and fat malabsorption (steatorrhea) follows. Bile also becomes supersaturated with cholesterol (gallstones).","The pancreas is unaffected.","Not the main mechanism here.","Lactase deficiency causes osmotic diarrhea, not steatorrhea.","Synthesis rises but not enough to compensate."],
take:"Ileal resection: smaller resection → bile acid diarrhea; larger → steatorrhea, gallstones, oxalate stones and B₁₂ deficiency."}]
});

MP.x("absorb",{
flow:{t:"Fat digestion and absorption, start to finish",s:[
["Emulsification","Bile acids break large fat droplets into small ones, increasing surface area."],
["Lipase digests","Pancreatic lipase (with colipase) splits triglycerides into 2-monoglycerides and free fatty acids."],
["Micelles form","Bile acids package the products, cholesterol and fat-soluble vitamins (A, D, E, K) into micelles that reach the brush border."],
["Diffusion into the enterocyte","Lipids leave the micelle and diffuse in; bile acids stay in the lumen and continue to the ileum."],
["Re-esterification","Triglycerides are rebuilt in the smooth ER."],
["Chylomicrons assembled","Packaged with apolipoprotein B-48. (Abetalipoproteinemia = no B-48 → fat stuck in enterocytes.)"],
["Into the lymph","Chylomicrons are too big for capillaries; they enter lacteals → thoracic duct → bloodstream."]]},
quiz:[
{q:"Lactose intolerance causes diarrhea through:",o:["Secretory mechanism","Osmotic effect of undigested lactose with colonic fermentation","Fat malabsorption","Bile acid loss"],a:1,e:"Positive hydrogen breath test; stool osmotic gap is high; diarrhea stops with fasting."},
{q:"Vitamin B₁₂ is absorbed in the:",o:["Duodenum","Jejunum","Terminal ileum (bound to intrinsic factor)","Colon"],a:2,e:"Crohn disease or ileal resection causes B₁₂ deficiency."},
{q:"Folate is absorbed mainly in the:",o:["Stomach","Jejunum","Ileum","Colon"],a:1,e:"Jejunum; iron and calcium in the duodenum."},
{q:"Glucose and galactose enter enterocytes via:",o:["GLUT5","SGLT1","GLUT4","Simple diffusion"],a:1,e:"Both need Na⁺; fructose uses GLUT5. All leave via GLUT2."},
{q:"Celiac disease damages mainly the:",o:["Distal ileum","Duodenum and proximal jejunum","Colon","Stomach"],a:1,e:"Villous atrophy where gluten exposure is highest; iron and folate deficiency are common."},
{q:"Iron absorption is decreased by:",o:["Vitamin C","Hepcidin","Low iron stores","Heme iron"],a:1,e:"Hepcidin degrades ferroportin, trapping iron in enterocytes — high in inflammation."},
{q:"Most water absorption in the gut occurs in the:",o:["Stomach","Small intestine","Colon","Rectum"],a:1,e:"Of ~9 L/day entering the gut, the small intestine absorbs ~7.5 L, the colon most of the rest."}],
cases:[
{stem:`A 27-year-old woman has 1 year of bloating, loose stools and fatigue. She has an itchy, blistering rash on her elbows and knees. She is pale.

Hb 9.6 g/dL, MCV 72 fL, ferritin low. Anti-tissue transglutaminase IgA is strongly positive. Duodenal biopsy shows villous atrophy, crypt hyperplasia and intraepithelial lymphocytes.`,q:"Why is iron deficiency often the first sign of her disease?",
o:["Iron is absorbed mainly in the duodenum, the site most damaged by gluten","Iron needs intrinsic factor, which is destroyed","Gluten binds iron in the stomach","Iron is absorbed in the terminal ileum","Bile acids are needed to absorb iron"],a:0,
why:["Correct. Celiac disease injures the proximal small bowel most, where iron (and folate in the jejunum) is absorbed. Her rash is dermatitis herpetiformis, also gluten-driven.","Intrinsic factor is for B₁₂.","No such binding.","B₁₂ and bile acids are absorbed in the terminal ileum.","Bile acids help fat, not iron."],
take:"Celiac disease: proximal damage → iron and folate deficiency; anti-tTG IgA; dermatitis herpetiformis."},
{stem:`A 35-year-old man from East Asia notices bloating, cramps, gas and watery stools about 1–2 hours after drinking milk or eating ice cream. Symptoms stop when he avoids dairy. Weight is stable.

Stool osmotic gap is 140 mOsm/kg. Hydrogen breath test after lactose is positive.`,q:"What causes his watery stools?",
o:["Unabsorbed lactose in the lumen holds water osmotically, and colonic bacteria ferment it into gas and short-chain acids","Lactose activates CFTR causing Cl⁻ secretion","Lactose damages the intestinal villi","Lactose inhibits bile acid reabsorption","Lactose triggers VIP release"],a:0,
why:["Correct. Without brush-border lactase, lactose stays in the lumen and draws water (osmotic diarrhea — high stool osmotic gap). Bacteria ferment it, producing hydrogen (breath test), gas and acids.","That is secretory diarrhea (e.g., cholera), with a low osmotic gap.","Primary lactase deficiency leaves the villi normal.","Not a mechanism.","Not a mechanism."],
take:"Osmotic diarrhea: high stool osmotic gap (> 100), stops with fasting. Secretory diarrhea: low gap, continues with fasting."}]
});
