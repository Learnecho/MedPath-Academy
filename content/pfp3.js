/* First principles: genetics, histology and biochemistry lesson chains. Block = [title, core idea, link to next (last: Putting it together), real-life example]. */
{
MP.fpl=MP.fpl||{};const L=(k,b)=>{MP.fpl[k]=b};
/* Genetics */
L("g-chrom",[
["DNA is packed into chromosomes","46 chromosomes in 23 pairs carry all genes; each has a centromere and two arms.","Cells must copy and divide them accurately.","A library of 46 volumes in 23 matching pairs."],
["Mitosis makes identical copies","DNA replicates, then sister chromatids separate into two identical cells; checkpoints (p53, Rb) stop damaged cells.","Sex cells need half the number, so they use meiosis.","Photocopying a book before giving one copy away."],
["Meiosis halves and shuffles","Homologs pair, cross over and separate (meiosis I), then sister chromatids separate (meiosis II).","Errors in separation cause abnormal chromosome numbers.","Shuffling and dealing half a deck to each player."],
["Errors and rearrangements","Nondisjunction (often maternal meiosis I, rises with age) and translocations cause aneuploidy and infertility.","Putting it together: copying → separation → errors explains karyotype abnormalities.","Pages dropped or swapped while binding books."]]);
L("g-nonmend",[
["Simple rules have exceptions","Not every gene follows dominant/recessive patterns cleanly.","Several mechanisms change how a gene shows itself.","Rules of a game with special cases."],
["Penetrance and expressivity","Incomplete penetrance: some carriers show nothing; variable expressivity: different severity.","Other mechanisms involve mitochondria or mixtures of cells.","The same seed grows differently in different soil."],
["Mitochondrial inheritance and mosaicism","Mitochondrial DNA comes only from the mother; heteroplasmy varies severity; mosaics have mixed cell lines.","Single genes can also have many effects, or many genes one effect.","A mixed batch of light bulbs, some faulty."],
["Pleiotropy, heterogeneity, anticipation","One gene, many features (Marfan); many genes, one disease; worsening over generations (repeats).","Putting it together: knowing the exception explains why pedigrees look irregular.","One broken part affecting many machine functions."]]);
L("g-popgen",[
["Allele frequencies describe populations","Each allele has a frequency p or q in a population.","If mating is random and stable, genotype frequencies are predictable.","Counting colored marbles in a big jar."],
["Hardy-Weinberg","p² + 2pq + q² = 1; p + q = 1.","For rare recessive disease, carrier frequency ≈ 2q.","Drawing two marbles at random."],
["Calculating carrier risk","If disease frequency is q², then q = √incidence and carriers ≈ 2q.","Family history changes these risks.","Estimating how many people carry a hidden marble."],
["Family risk","Unaffected sibling of an affected child has a 2/3 chance of being a carrier.","Putting it together: population frequency + family information gives counselling numbers.","Updating odds when you learn new facts."]]);
L("g-aneuploid",[
["The wrong number of chromosomes","Extra or missing chromosomes upset gene dosage.","Most aneuploidies are lethal; a few survive.","A recipe with an extra or missing page."],
["Autosomal trisomies","Trisomy 21, 18 and 13 survive, with features linked to the chromosome involved.","Sex chromosome changes are milder.","Extra copies of the same instructions confuse the cook."],
["Sex chromosome aneuploidy","Turner (45,X), Klinefelter (47,XXY) are milder because extra X's are inactivated.","Structural changes can also cause syndromes.","A spare page that is mostly ignored."],
["Microdeletions and translocations","22q11, Williams, cri-du-chat; Robertsonian translocations raise risk of Down syndrome.","Putting it together: dosage change explains features; mechanism explains recurrence risk.","A missing paragraph versus a whole missing page."]]);
L("g-ad",[
["One faulty copy is enough","Autosomal dominant disorders show with one abnormal allele.","Often the protein is structural or a receptor, so half the normal amount fails.","One weak link breaks a chain."],
["Pattern","Affected every generation, males and females, 50% risk to each child, father-to-son transmission.","Penetrance and new mutations complicate it.","A coin flip for each child."],
["Examples","Familial hypercholesterolemia, Marfan, NF1, ADPKD, Huntington.","Diagnosis and screening follow the gene's function.","Different products with the same weak part."],
["Counselling","Offer testing to relatives; consider de novo mutations with older fathers.","Putting it together: one bad copy + 50% transmission explains family risk.","Each child takes one of two cards."]]);
L("g-ar",[
["Both copies must be faulty","Usually enzyme defects, because half the enzyme is enough.","Carriers are healthy.","Two spare tires: you need both flat to be stuck."],
["Pattern","Often skips generations; both parents carriers; 25% risk per child; consanguinity increases risk.","Many are metabolic or storage diseases.","One in four chance of drawing two bad cards."],
["Examples","Cystic fibrosis, sickle cell, PKU, Tay-Sachs, hemochromatosis.","Screening identifies carriers and newborns.","Different factories missing one worker."],
["Counselling","Carrier testing, newborn screening, prenatal diagnosis.","Putting it together: enzyme logic + 25% risk guides testing.","Checking both parents' cards."]]);
L("g-xlinked",[
["Males have one X","An X-linked recessive mutation shows in males; females are usually carriers.","Transmission depends on the parent's sex.","One copy only, no backup."],
["Pattern","No father-to-son transmission; carrier mothers have 50% affected sons; affected fathers have carrier daughters.","Females may show it through X-inactivation.","Passing a book only to daughters."],
["Examples","Duchenne, hemophilia A/B, G6PD deficiency, fragile X (X-linked with repeats).","X-linked dominant conditions affect both sexes.","Faulty copies of the same page."],
["Counselling","Test female relatives for carrier status.","Putting it together: one X in males explains the pattern and the risk.","No spare copy in half the family."]]);
L("g-repeat",[
["Repeats can expand","Some genes contain short repeats that grow between generations.","Longer repeats cause earlier, more severe disease (anticipation).","A stutter that worsens with each retelling."],
["Examples","Huntington (CAG), fragile X (CGG), myotonic dystrophy (CTG), Friedreich ataxia (GAA).","Which parent passes the gene matters.","Different stutters in different songs."],
["Parent of origin","Huntington expands more through fathers; fragile X and myotonic dystrophy through mothers.","Imprinting also depends on parent of origin.","Copies behave differently depending on who sent them."],
["Imprinting","Prader-Willi (paternal loss of 15q11–13), Angelman (maternal loss).","Putting it together: repeats and imprinting break simple Mendelian rules in predictable ways.","The same message, read only from one sender."]]);
L("g-cancer",[
["Cancer is a genetic disease of cells","Mutations in growth genes and suppressor genes drive cancer.","Inherited mutations give a head start.","Starting a race with one step already done."],
["Two-hit hypothesis","Suppressor genes need both copies lost; inherited one hit means early, multiple cancers.","Some syndromes repair DNA poorly.","One brake already broken at birth."],
["Hereditary syndromes","BRCA1/2, Lynch (mismatch repair), FAP (APC), Li-Fraumeni (TP53), RB.","Recognizing them changes screening.","Families with the same weak brake."],
["Who to test","Early-onset, multiple cancers, family clusters.","Putting it together: hits + inheritance explain early cancer and guide screening.","Checking the brakes in at-risk cars."]]);
L("g-prenatal",[
["Screen first, diagnose if positive","Screening tests estimate risk; diagnostic tests confirm.","Different tests fit different times in pregnancy.","A smoke alarm versus checking for fire."],
["Screening","First-trimester combined test, cell-free DNA, quad screen, anatomy ultrasound.","High-risk results lead to diagnostic sampling.","A filter catches likely cases."],
["Diagnosis","CVS (10–13 weeks) and amniocentesis (15+ weeks) give fetal cells for karyotype or genes.","After birth, newborn screening catches treatable diseases.","Opening the box to check."],
["Newborn screening","PKU, hypothyroidism, CF, sickle cell: early treatment prevents harm.","Putting it together: screen → confirm → treat early.","Finding a problem before it causes damage."]]);
L("g-pharm",[
["Tests look at different scales","Karyotype (whole chromosomes), FISH and microarray (smaller changes), sequencing (single bases).","Choose the test by the suspected change.","Maps at different zoom levels."],
["Interpreting results","Pathogenic, benign or uncertain variants; counselling explains meaning and limits.","Genes also change how drugs work.","A spelling change that may or may not alter meaning."],
["Pharmacogenomics","CYP2C19 (clopidogrel), CYP2D6 (codeine), TPMT (thiopurines), HLA-B*57:01 (abacavir), HLA-B*15:02 (carbamazepine).","Putting it together: pick the right test, interpret carefully, and use genetics to choose safer drugs.","Choosing a key that fits the lock."]]);
/* Histology */
L("h-micro",[
["Stains color by chemistry","Hematoxylin stains acidic structures (nucleus, RNA) blue; eosin stains basic proteins pink.","So color shows what a cell is doing.","Dyes stick to fabrics they match."],
["Organelles reflect function","Lots of rough ER: protein secretion; mitochondria: energy; smooth ER: lipid/steroid making.","Microscopes and special stains reveal more.","Tools in a workshop show the job."],
["Special stains and microscopes","PAS (carbohydrate), trichrome (collagen), EM for fine structure.","Putting it together: stain + organelles lets you guess a cell's function.","Different lights show different details."]]);
L("h-ct",[
["Connective tissue supports","Cells (fibroblasts) sit in a matrix of fibers and ground substance.","Fiber type matches the mechanical need.","Concrete with steel bars."],
["Fibers","Collagen I (tension), III (reticular, flexible), elastic fibers (recoil).","Arrangement changes strength.","Ropes, nets and rubber bands."],
["Loose vs dense","Loose (cushions, holds vessels) vs dense regular (tendons) and irregular (dermis).","Defects in collagen cause disease.","Packing foam versus a strong rope."],
["Collagen disorders","Scurvy (hydroxylation), Ehlers-Danlos, osteogenesis imperfecta.","Putting it together: fiber type and arrangement explain function and disease.","A weak rope fails under load."]]);
L("h-cart",[
["Cartilage resists compression","Chondrocytes in a firm, avascular matrix; nutrients diffuse slowly.","So cartilage heals poorly.","A gel cushion."],
["Three types","Hyaline (joints), elastic (ear), fibrocartilage (discs).","Bone adds minerals for strength.","Different cushions for different uses."],
["Bone structure","Osteons with central canals; osteoblasts, osteocytes, osteoclasts.","Bone forms by two routes.","A building with plumbing channels."],
["Bone formation","Intramembranous (flat bones) and endochondral (long bones, growth plate).","Putting it together: structure explains growth, healing and fractures.","Building directly versus from a model."]]);
L("h-blood",[
["Blood is a fluid tissue","Plasma plus cells: red cells, white cells, platelets.","All cells come from marrow stem cells.","A river carrying boats."],
["Recognizing cells","Neutrophils (multilobed), lymphocytes (round nucleus), monocytes (kidney shape), eosinophils (red granules), basophils.","Marrow makes them in lineages.","Identifying boats by shape."],
["Hematopoiesis","Stem cells → myeloid and lymphoid lines; growth factors drive each.","Changes in the blood smear point to disease.","Factories with different production lines."],
["Smear clues","Target cells, schistocytes, blasts, hypersegmented neutrophils.","Putting it together: knowing normal cells makes abnormal ones stand out.","Spotting an odd boat in the river."]]);
L("h-muscle",[
["Three muscle types","Skeletal (striated, voluntary), cardiac (striated, branched, intercalated discs), smooth (no striations).","Structure fits the job.","Three engines for three vehicles."],
["Skeletal","Long multinucleated fibers with peripheral nuclei; sarcomeres give striations.","Cardiac muscle must beat as a unit.","Rowers pulling together."],
["Cardiac","Central nucleus, branching, intercalated discs with gap junctions.","Smooth muscle works slowly and continuously.","A connected team passing signals."],
["Smooth","Spindle cells, central nucleus, no sarcomeres.","Putting it together: striations, nuclei and junctions identify the type and its function.","A steady, slow worker."]]);
L("h-nerve",[
["Neurons carry signals","Cell body, dendrites, axon; Nissl bodies show protein synthesis.","Glia support neurons.","Wires and their insulation."],
["Glia","Astrocytes (support, BBB), oligodendrocytes (CNS myelin), Schwann cells (PNS myelin), microglia.","Myelin speeds conduction.","Different technicians in a power station."],
["Myelin and nodes","Saltatory conduction at nodes of Ranvier.","Damage patterns differ in CNS and PNS.","Hopping between stepping stones."],
["Injury and repair","PNS axons can regrow; CNS poorly. Demyelination slows signals.","Putting it together: cell types explain diseases like MS and Guillain-Barré.","Repairing a cable outside versus inside a wall."]]);
L("h-cvs",[
["Vessel walls have three layers","Intima, media, adventitia.","Thickness and content match pressure.","Layers of a garden hose."],
["Arteries vs veins","Elastic arteries (aorta) store energy; muscular arteries control distribution; veins thin with valves.","Capillaries are built for exchange.","Pressure pipes versus return pipes."],
["Capillaries","Continuous, fenestrated, sinusoidal types match organ needs.","The heart wall has its own layers.","Fences with small or large gaps."],
["Heart wall","Endocardium, myocardium, epicardium; Purkinje fibers pale and large.","Putting it together: wall structure explains aneurysms, varicose veins and edema.","A pump with its own strong wall."]]);
L("h-lymph",[
["Lymphoid organs host immune cells","Primary organs make cells (marrow, thymus); secondary organs meet antigen (nodes, spleen).","Each has zones for T and B cells.","Training camps and battlefields."],
["Lymph nodes","Cortex (B-cell follicles), paracortex (T cells), medulla.","The spleen filters blood instead of lymph.","Sorting rooms for different staff."],
["Spleen","White pulp (immune), red pulp (filters old red cells).","The thymus trains T cells.","A blood filter and inspector."],
["Thymus","Cortex and medulla, Hassall corpuscles; selects self-tolerant T cells.","Putting it together: zones explain where infections and lymphomas appear.","A school that graduates trustworthy guards."]]);
L("h-skin",[
["Skin is a barrier","Epidermis (keratinized stratified squamous) over dermis.","Layers show cell maturation.","A brick wall with mortar."],
["Epidermal layers","Basale, spinosum, granulosum, lucidum, corneum.","Other cells protect and sense.","Bricks maturing as they rise."],
["Other cells","Melanocytes (pigment), Langerhans (immune), Merkel (touch).","Appendages add functions.","Security and sensors in the wall."],
["Appendages","Hair, sebaceous, eccrine and apocrine glands.","Putting it together: layers and cells explain blistering diseases and skin cancers.","Each part of the wall has a job."]]);
L("h-resp",[
["Airways condition air","Respiratory epithelium (pseudostratified ciliated with goblet cells) warms and cleans air.","Structure changes down the airway.","An air filter."],
["Conducting zone","Cartilage and glands in bronchi; smooth muscle and no cartilage in bronchioles.","Gas exchange needs thin walls.","Large pipes become small tubes."],
["Respiratory zone","Alveoli with type I (thin, exchange) and type II (surfactant) cells, macrophages.","Disease damages specific cells.","Thin balloons for gas swapping."],
["Clinical links","Smoking causes squamous metaplasia; preterm lack of type II function causes RDS.","Putting it together: structure by level explains lung disease locations.","Each section of the filter has a weakness."]]);
L("h-gi1",[
["The gut wall has four layers","Mucosa, submucosa, muscularis, serosa/adventitia.","Mucosa changes with the job of each region.","The same tube with different linings."],
["Oral cavity and esophagus","Stratified squamous epithelium protects against abrasion.","The stomach needs acid production.","Tough lining for rough traffic."],
["Stomach","Gastric pits; parietal cells (acid, intrinsic factor) and chief cells (pepsinogen).","Junctions are where metaplasia occurs.","Chemical factory."],
["Clinical links","Barrett esophagus, gastritis, ulcers.","Putting it together: epithelium matches function and explains disease sites.","Wrong lining in the wrong place."]]);
L("h-gi2",[
["The small intestine absorbs","Villi and microvilli increase area; enterocytes absorb.","Each region has special features.","A fluffy towel soaks more water."],
["Regional features","Duodenum (Brunner glands), jejunum (plicae), ileum (Peyer patches).","The large intestine absorbs water.","Same towel, different patterns."],
["Large intestine","No villi, many goblet cells, crypts.","Disease changes villi or crypts.","A drying rack."],
["Clinical links","Celiac (villous atrophy), Crohn, colorectal adenomas.","Putting it together: surface structure explains malabsorption and cancer sites.","A flattened towel cannot absorb well."]]);
L("h-liver",[
["The liver is arranged around blood flow","Portal triads bring blood; it flows through sinusoids to central veins.","Zones get different oxygen.","Water flowing from pipes to a drain."],
["Zones","Zone 1 (periportal, most oxygen), zone 3 (centrilobular, least oxygen, most CYP450).","So injuries hit specific zones.","Houses near or far from the water source."],
["Biliary and pancreas","Bile flows opposite to blood; pancreas has exocrine acini and endocrine islets.","Damage patterns follow structure.","Two-way traffic on different roads."],
["Clinical links","Zone 3 necrosis in shock and acetaminophen; zone 1 in viral hepatitis.","Putting it together: flow direction explains injury patterns.","The farthest house loses water first."]]);
L("h-kidney",[
["Nephrons filter and process","Glomerulus filters; tubules modify.","Structure matches each step.","A filter followed by a processing line."],
["Glomerulus","Fenestrated endothelium, basement membrane, podocytes form the filter.","Tubule cells reflect their work.","A three-layer sieve."],
["Tubules","Proximal tubule with brush border; thin loop; distal tubule; collecting duct.","Juxtaglomerular apparatus senses flow.","Workers with tools for their job."],
["Clinical links","Podocyte damage (nephrotic), acute tubular necrosis.","Putting it together: structure explains filter and tubule diseases.","A broken sieve leaks protein."]]);
L("h-endo",[
["Endocrine glands secrete into blood","No ducts; rich capillaries.","Each gland's structure matches its hormone.","Broadcasting instead of piping."],
["Pituitary and thyroid","Anterior pituitary (glandular), posterior (nerve endings); thyroid follicles with colloid.","Adrenal zones make different hormones.","Factories with storage tanks."],
["Adrenal and pancreas","Cortex zones and medulla; islets with α, β and δ cells.","Disease changes structure and hormone level.","Departments in one building."],
["Clinical links","Graves (tall follicles), Hashimoto (lymphocytes), adenomas.","Putting it together: structure predicts hormone output.","A busy factory looks different from a quiet one."]]);
L("h-male",[
["Testis makes sperm and testosterone","Seminiferous tubules (sperm) and Leydig cells (testosterone).","Sertoli cells support sperm development.","A factory with a separate power station."],
["Spermatogenesis","Spermatogonia → spermatocytes → spermatids → sperm; blood–testis barrier.","Ducts and glands complete the process.","An assembly line."],
["Ducts and glands","Epididymis, vas deferens, seminal vesicles, prostate.","Disease affects specific parts.","Packaging and delivery."],
["Clinical links","Cryptorchidism, BPH (transition zone), prostate cancer (peripheral zone).","Putting it together: structure explains fertility and disease sites.","Knowing which station fails."]]);
L("h-female",[
["The ovary cycles","Follicles mature and ovulate; corpus luteum forms.","The uterus changes in step.","A monthly production cycle."],
["Uterus","Proliferative and secretory endometrium; shed during menstruation.","Placenta forms in pregnancy.","Preparing and clearing a nursery."],
["Placenta and breast","Chorionic villi exchange nutrients; breast ducts and lobules make milk.","Changes reflect hormones.","A border crossing and a milk factory."],
["Clinical links","Endometrial hyperplasia, breast carcinoma sites.","Putting it together: hormone-driven structure explains cycle and disease.","Too much stimulation causes overgrowth."]]);
L("h-eye",[
["The eye is a camera","Cornea and lens focus; retina detects.","The retina is layered.","A camera with film."],
["Retina","Photoreceptors at the back, ganglion cells at front; fovea for detail.","The ear converts sound and motion.","Film layers."],
["Ear","Cochlea with organ of Corti; vestibular hair cells.","Damage patterns differ.","A microphone and a balance sensor."],
["Clinical links","Retinal detachment, glaucoma, sensorineural hearing loss.","Putting it together: layers explain vision and hearing loss.","Damaged film or microphone."]]);
/* Biochemistry */
L("b-protein",[
["Twenty beads, one backbone","Every amino acid has the same backbone. Only the side chain differs: oily, polar, acidic or basic.","If the beads have different characters, the order of the beads matters.","The same letters can make very different words."],
["The order contains the shape","Oily side chains move inside, away from water. Hydrogen bonds, charges and disulfide clips fix the result.","The folding chain is sticky and the cell is crowded, so it needs help.","A folded paper boat: the folds were already planned on the flat sheet."],
["Shape is function","A channel, an enzyme or an antibody works only in the right shape. Heat or acid destroys the shape but not the chain.","So the cell must check every shape before a protein goes to work.","A bent key is still metal, but it opens nothing."],
["Check, repair, shred","Chaperones give a second chance. What still fails is marked with ubiquitin and cut by the proteasome.","What if the check is too strict, or a bad protein escapes?","A bakery throws away burnt bread before it reaches the shop."],
["Two ways to be sick","Lost function: the protein is destroyed (CFTR in cystic fibrosis). Sticky protein: it stays and clumps (α1-antitrypsin, amyloid, prions, sickle hemoglobin).","Putting it together: order → shape → function. One missing or changed bead can break the chain of steps at any point, and a drug that helps the shape can repair it without touching the gene.","One wrong brick can leave a gap in the wall or block the door."]]);
L("b-dna",[
["Each strand is a pattern","A calls for T, G calls for C. If you open the two strands, each one tells you how its partner must look.","So copying means: open, and build a partner on both sides. But the strands are long, twisted and run in opposite directions.","From a mold you can make the cast, and from the cast the mold."],
["The copy hand has two rules","DNA polymerase cannot start alone, and it adds letters only to a free 3′ OH.","So it needs a primer. On one side it can follow the fork, on the other it must work backwards in pieces.","A zip needs its first tooth, and it closes in only one direction."],
["Then clean up and check","RNA primers are cut out, gaps are filled, ligase joins. Polymerase takes back wrong letters at once, and mismatch repair checks again.","This works everywhere, except at the very end, where nothing stands in front of the last primer.","You write, erase, read again, and only then hand in the letter."],
["Ends and damage","Telomeres are spare text that may be lost, and telomerase renews them in stem cells. Damage between divisions is repaired by special teams.","Where a part of the machine is weak, disease follows: marrow failure, early aging, cancer.","The plastic tip of a shoelace wears off before the lace itself."],
["Every step is a target","False letters end the chain, topoisomerase drugs keep DNA cut, hydroxyurea takes the letters away.","Putting it together: pattern → two rules → leading and lagging strand → checks → ends. If you know who works at which step, you can predict what a mutation or a drug will do.","To stop a printing press you can take the paper, the ink or the motor."]]);
L("b-gene",[
["All plans in every cell","Each cell has the whole library. What makes it a muscle cell or a nerve cell is which books are open.","So the cell needs switches at the genes.","In a big house all lamps are installed, but you light only the rooms you use."],
["A switch asks a question","The lac repressor asks: is there lactose? CAP asks: is glucose missing? Human genes ask many such questions through transcription factors, hormones and chromatin.","If the answer is yes, RNA polymerase writes a message, and it goes to the ribosome.","A heater that turns on only if it is cold and someone is at home."],
["From letters to amino acids","Three letters are one word. tRNA fits the word at one end and carries the amino acid at the other.","The translator must be loaded correctly, because nobody checks the amino acid again.","A waiter reads the number on the order and brings the right plate."],
["The ribosome walks","Arrival, chain, exit: one step for each codon, paid with GTP, until a stop comes.","Each step can be blocked. Bacterial ribosomes are a little different from ours, and this small difference is what antibiotics use.","A sewing machine: put in the cloth, sew, move on."],
["Stop the walk, stop the cell","Diphtheria toxin blocks the step (EF-2), Shiga toxin breaks the large part, amanitin stops the message before.","Putting it together: switch → message → code → walk → protein. Ask at which station a drug, a toxin or a mutation stands, and you know what will be missing.","If one belt in a factory stops, no product leaves, although all other machines are fine."]]);
L("b-lab",[
["First ask which molecule you need","A change can be in the DNA, in the amount of RNA, in a protein or in the kind of cell. Each needs another tool.","But one cell contains only two copies of a gene. Nobody can see so little.","You do not use a thermometer to measure weight."],
["If there is too little, copy it","DNA carries its own template. Open the strands, add primers and a polymerase that survives heat, and repeat. The amount doubles each round.","Now there is enough. If you count the rounds until light appears, you even know how much was there at the start.","One sheet of paper folded again and again soon becomes thick."],
["Sort, then search with a partner","Charge and size sort molecules in a gel. A partner finds the right one: a DNA strand finds DNA or RNA, an antibody finds a protein.","The same idea works in a small cup (ELISA) and on whole cells (flow cytometry).","At the airport you find your guest with a sign that carries his name."],
["The size of the mistake decides","A whole chromosome is seen in a karyotype, a known small piece with FISH, an unknown loss with a microarray, one letter only by sequencing.","No test sees everything. A negative result can mean: wrong test, or too early.","You look for a town on a map, but for a street number on the spot."],
["Whoever can find a place can also change it","A guide RNA finds a sequence, and Cas9 cuts it. The cell's own repair does the rest.","Putting it together: choose the molecule → copy it → sort it and find it with a partner → match the test to the size of the change → and today correct the text. Molecule and question decide the test.","First you learn to read, then to write."]]);
L("b-tca",[
["All fuels meet in one small piece","Sugar, fat and protein are cut down to acetyl-CoA, two carbons on a carrier.","So the cell needs only one fire for all of them. But two carbons alone are hard to break.","Different roads lead to the same market square."],
["A helper that always comes back","Oxaloacetate takes the two carbons on its four. On the way around two carbons leave as CO₂, and oxaloacetate is free again.","So a little helper can burn endless fuel, as long as nobody takes it away.","A bus brings passengers all day and is still the same bus in the evening."],
["The gain is electrons","Four steps pull electrons off and load them on NAD⁺ and FAD. One step gives GTP directly.","The carriers must be emptied before the next turn. Only the respiratory chain with oxygen can do that.","Shopping baskets are useful only if somebody empties them."],
["The brake listens to the need","ADP and calcium say: we work. ATP and NADH say: we have enough. Isocitrate dehydrogenase listens to both.","So the wheel turns fast in a running muscle and slowly in a resting one.","A baker bakes more when the shelf is empty."],
["Take out and put back","Citrate, α-ketoglutarate, succinyl-CoA and oxaloacetate are also building blocks for fat, amino acids, heme and glucose.","Putting it together: one entry for all fuels → a helper that returns → electrons as the gain → a brake that feels the need → exits that must be refilled. A blocked station (fluoroacetate), a lost part (ammonia) or a wrong product (IDH) explains the illness.","If you borrow from the shop's till, you must pay it back, or the shop closes."]]);
L("b-glycogen",[
["Sugar must wait without pulling water","Food comes in waves, but cells need sugar all the time. Free glucose in large amounts would pull water in.","So the cell packs thousands of glucose units into one molecule. One big particle pulls almost no water.","A thousand loose sheets fly around; one book lies still."],
["A tree, because speed is made at the tips","Enzymes can add or take units only at the outer ends. Branches multiply the ends.","So the tree needs two builders, for lines and for branches, and two pickers, for tips and for forks.","Ten cash desks serve faster than one."],
["One phosphate says: pick","Glucagon and adrenaline put phosphate on: breakdown runs, building stops. Insulin takes it off.","Building and breaking at the same time would waste energy. One mark for both enzymes prevents it.","The same key locks one door and opens the other."],
["Liver shares, muscle does not","Only the liver can take off the last phosphate and send glucose into the blood.","So every disease shows its organ: a sick liver tree lowers the blood sugar, a sick muscle tree brings cramps.","One neighbor has a shop, the other only a private kitchen."],
["The missing tool explains the picture","No last gate: low sugar with high lactate (I). No enzyme in the lysosome: the heart (II). Stuck at the forks: like I, but mild (III). No branches: scars (IV). No picker in muscle: cramps (V).","Putting it together: store without water → tips for speed → one phosphate as switch → liver for all, muscle for itself → each missing enzyme gives its own disease. Ask which organ is sick, then look at blood sugar and lactate.","If you know which tool is missing in the workshop, you know which chair stays broken."]]);
L("b-hmp",[
["A cell must build and protect, not only burn","ATP is the money of the cell. But to build fat or to repair damage, a cell needs electrons, and to make DNA it needs ribose.","So part of the glucose leaves glycolysis and takes a side road that gives exactly these two things.","A farm sells most of its grain, but keeps some for bread and for seed."],
["Two carriers, two purses","NADH and NADPH carry the same electrons. A small phosphate tag tells the enzymes which one is for burning and which one is for building.","So the cell can keep one purse empty and the other one full at the same time. The gate G6PD refills the second one as soon as it is empty.","One wallet for the shop, one for savings."],
["Oxygen leaves rust","Where there is much oxygen, there is some peroxide. Glutathione makes it harmless, but it must be made ready again each time, with NADPH.","The red cell has the most oxygen and the fewest tools: no mitochondria, no nucleus, only this one road.","A ship in salt water needs new paint again and again."],
["Carbons can go home","After the first half, a sugar with five carbons is left. The cell can use it for DNA, or cut and glue it back into sugars with six and three carbons.","These steps run both ways, so every cell takes just what it needs: NADPH, ribose, or both.","Coins can be changed in both directions."],
["Each missing piece has its own face","Weak gate: attacks of hemolysis. No thiamine: weak transketolase. Broken NADPH oxidase: germs survive inside the cell.","Putting it together: side road → NADPH and ribose → glutathione and building → the red cell depends on one gate → so a bean, a drug or an infection can empty the battery, and the spleen bites. The same NADPH also feeds the weapon of the neutrophil.","A house with one power line goes dark when this line is weak and everybody cooks at once."]]);
L("b-fat",[
["Energy must be stored light and dry","Sugar binds water and is heavy. Fat holds more than twice the energy per gram, and no water.","So the body keeps little sugar and much fat. When the sugar store is full, it must turn sugar into fat.","For a long journey you pack dry food, not soup."],
["The building place is not the birthplace","The pieces with two carbons are born in the mitochondria, but fat is built in the cytosol. They cannot cross the wall alone.","So they travel as citrate. And because citrate leaves only when there is enough energy, the ship is also the message.","When the warehouse overflows, trucks begin to leave, and everybody sees that business is good."],
["One switch decides","Before the big machine starts, each piece must be made active with one more carbon: malonyl-CoA.","This costly step is the place for control: insulin and citrate say yes, glucagon, adrenaline and low energy say no.","You control a factory at the main switch, not at every machine."],
["Building and burning must not meet","If the cell burned what it has just built, it would only waste energy.","So the building block malonyl-CoA locks the door of the place where fat is burned. Different places, different carriers, one lock.","While you fill the bath, you close the drain."],
["The store has a guard","Fatty acids rest as triglyceride in fat cells. Insulin keeps the store closed; adrenaline and the lack of insulin open it.","Putting it together: too much sugar → citrate → malonyl-CoA → palmitate → triglyceride → VLDL and fat cell. This explains milky blood without eating fat, fatty liver, the danger for the pancreas, and why a complete lack of insulin sets all fat free.","A bank with a guard at the door: if the guard is gone, everything runs out."]]);
L("b-chol",[
["A wall needs something stiff but flexible","Membranes of fat would be too soft in the warmth and too hard in the cold. Cholesterol with its flat rings keeps them right.","The same ring body can be changed into messengers and into soap. So every cell wants some of it.","A little sand and steel turn soft cement into a strong wall."],
["What cannot be burned must be measured","No enzyme opens the rings. Every molecule that is made or eaten stays until the liver throws it out.","So the cell needs a strict brake at the first step that has no way back: HMG-CoA reductase.","If you have no trash collection, you think twice before you buy."],
["A sensor holds the amount constant","The sensor sits in the ER. Too little cholesterol: make more AND catch more from the blood. Too much: do neither.","This explains why eating less changes so little, and why a hungry liver cell empties the blood.","A thermostat works against you when you open the window."],
["The only exit is soap","The liver turns cholesterol into bile acids. They dissolve fat and are used again and again.","Whoever holds bile acids in the gut forces the liver to use up cholesterol. Whoever has too few of them gets stones.","Soap keeps grease in the water. Too little soap, and it sticks to the pan."],
["Every disease is a break in this circle","Too much in the bile: stones. Ileum lost: diarrhea. Last enzyme missing: a child who was built without enough cholesterol.","Putting it together: useful but not burnable → one brake with a sensor → a statin makes the cell hungry → receptors catch LDL → exit as bile acid. From these five ideas you can predict every drug and every side effect.","If you know the water circuit of a house, you know where to look when a room is wet."]]);
L("b-amino",[
["Protein works, so it wears out","Proteins are tools: enzymes, fibers, pumps. Tools wear out and must be replaced every day.","So the body is always building and breaking down. What matters is the balance of the two.","A city repairs its streets all the time, and you only notice it when the repairs stop."],
["There is no store","Sugar and fat have a storehouse. Every protein has a job, so using it as a store means losing a function.","In hunger, illness or bed rest the body therefore takes its own muscle. And extra protein from food cannot be kept.","You can burn furniture in an emergency, but then you have no table."],
["Nitrogen makes the difference","An amino acid is a carbon skeleton plus an amino group. The carbon can be burned. The amino group becomes toxic ammonia when it is alone.","So it must be handed over from molecule to molecule, never dropped. Vitamin B6 is the hand.","You pass a hot pot from hand to hand on a cloth, you do not throw it."],
["Safe parcels and one safe place","Muscle and brain pack nitrogen into alanine and glutamine. It is set free mainly in liver mitochondria, next to the urea cycle.","If the liver fails or an enzyme is missing, ammonia reaches the brain.","Dangerous goods travel in closed boxes and are opened only in the right plant."],
["The rest is ordinary fuel","Without nitrogen the skeletons enter known roads: pyruvate, the TCA cycle or acetyl-CoA.","Putting it together: tools wear out → no store → the amino group must be carried → set free next to the urea cycle → the carbon becomes sugar, ketones or energy. Each missing enzyme gives its own disease, with what piles up as the clue.","After you take the battery out of an old toy, the plastic is normal trash."]]);
L("b-nucleo",[
["Nucleotides build DNA and RNA","Purines and pyrimidines are made and recycled.","Drugs target these pathways.","Bricks for building DNA."],
["Synthesis","De novo pathways; ribonucleotide reductase makes deoxynucleotides.","Recycling saves energy.","Making bricks from scratch."],
["Salvage","HGPRT recycles purines; deficiency causes Lesch-Nyhan.","Breakdown makes uric acid.","Reusing old bricks."],
["Uric acid and drugs","Gout; allopurinol, methotrexate, 5-FU, hydroxyurea.","Putting it together: making, recycling and breaking down explain gout and chemotherapy.","Too much rubble causes problems."]]);
L("b-vitw",[
["Vitamins are cofactors","Water-soluble vitamins help enzymes; most are not stored.","Deficiencies show where the enzyme matters most.","Tools workers need."],
["B vitamins","B1 (pyruvate DH), B3 (NAD), B6 (transamination), B12 and folate (DNA synthesis).","Deficiency signs follow the enzyme's role.","Missing tools stop a job."],
["Vitamin C","Collagen hydroxylation; deficiency causes scurvy.","Excess is rarely harmful except B6.","Missing rivets weaken a structure."],
["Clinical links","Wernicke (B1), pellagra (B3), megaloblastic anemia (B12/folate).","Putting it together: cofactor role explains each deficiency.","Each missing tool stops a different machine."]]);
L("b-vitf",[
["Fat-soluble vitamins are stored","A, D, E, K are absorbed with fat and stored.","Malabsorption causes deficiency; excess can be toxic.","Stored in a warehouse."],
["Roles","A (vision, epithelium), D (calcium), E (antioxidant), K (clotting factors).","Minerals have equally specific roles.","Specialist supplies."],
["Minerals","Iron, zinc, copper, selenium, iodine.","Deficiencies and toxicities follow function.","Small but essential parts."],
["Clinical links","Night blindness, rickets, bleeding in newborns, Wilson disease.","Putting it together: function predicts deficiency and toxicity.","Too little or too much of a part."]]);
L("b-heme",[
["Heme carries oxygen","Heme is made in mitochondria and cytosol.","Each enzyme step can fail.","An assembly line for oxygen carriers."],
["Synthesis","ALA synthase (rate-limiting), then several steps to heme.","Enzyme defects cause porphyrias.","Steps in assembly."],
["Porphyrias","Acute intermittent porphyria (neuro symptoms), porphyria cutanea tarda (skin).","Iron metabolism links to heme.","Stalled assembly with leftover parts."],
["Iron","Absorption, transport (transferrin), storage (ferritin); hepcidin controls it.","Putting it together: synthesis steps and iron balance explain anemias and porphyrias.","Supplies and assembly together."]]);
L("b-storage",[
["Cells must recycle","Lysosomes, peroxisomes and mitochondria break down and process molecules.","Missing enzymes cause storage diseases.","Recycling centers."],
["Lysosomal diseases","Gaucher, Niemann-Pick, Tay-Sachs, Fabry, Hurler.","Peroxisomes handle very long fatty acids.","Rooms filling with unrecycled trash."],
["Peroxisomal","Zellweger, adrenoleukodystrophy.","Mitochondrial DNA disorders affect energy.","A special recycling plant."],
["Mitochondrial","MELAS, Leber optic neuropathy; maternal inheritance, variable severity.","Putting it together: missing processing step explains buildup and organ damage.","Without recycling, waste piles up."]]);
L("b-integ",[
["Metabolism follows feeding state","Fed, fasting and starvation use different fuels.","Hormones coordinate the switch.","A household budget through the month."],
["Hormone control","Insulin stores; glucagon, cortisol and epinephrine release fuel.","Emergencies arise when this fails.","Managers deciding to save or spend."],
["Emergencies","DKA, hypoglycemia, hyperammonemia, lactic acidosis.","Each has a clear metabolic cause.","Running out of money or spending too fast."],
["Approach","Check glucose, ketones, ammonia, lactate, pH.","Putting it together: fuel state + hormones explain metabolic emergencies.","Reading the account statements."]]);
}
