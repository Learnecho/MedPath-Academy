/* Unit 8 extras: Neurophysiology */
MP.x("sensory",{
flow:{t:"Two pathways from your right foot to your brain",s:[
["Stimulus at the receptor","Fine touch/vibration (Pacinian, Meissner) vs pain/temperature (free nerve endings)."],
["Dorsal root ganglion","First-order neuron cell bodies for both pathways."],
["DCML: ascend on the same side","Touch, vibration and proprioception go up the right dorsal column (fasciculus gracilis for legs)."],
["DCML crosses in the medulla","Synapse in nucleus gracilis; fibers cross as internal arcuate fibers → medial lemniscus."],
["Spinothalamic: cross right away","Pain and temperature synapse in the dorsal horn and cross in the anterior white commissure within 1–2 segments."],
["Thalamus (VPL)","Both pathways synapse in the ventral posterolateral nucleus (face: VPM)."],
["Somatosensory cortex","Postcentral gyrus; the leg is on the medial surface (anterior cerebral artery territory)."]]},
quiz:[
{q:"Syringomyelia classically causes:",o:["Loss of vibration in the legs","Bilateral 'cape-like' loss of pain and temperature in the arms","Complete paralysis below the lesion","Loss of proprioception only"],a:1,e:"A central cavity damages crossing spinothalamic fibers in the anterior commissure."},
{q:"Tabes dorsalis (tertiary syphilis) damages the:",o:["Lateral corticospinal tracts","Dorsal columns and dorsal roots","Anterior horns","Spinothalamic tracts"],a:1,e:"Loss of proprioception, positive Romberg, Argyll Robertson pupils."},
{q:"Receptors that adapt rapidly and detect vibration are:",o:["Merkel discs","Ruffini endings","Pacinian corpuscles","Free nerve endings"],a:2,e:"Merkel = pressure/texture (slow); Ruffini = stretch (slow); Meissner = light touch (fast)."},
{q:"Subacute combined degeneration (B₁₂ deficiency) affects:",o:["Dorsal columns and lateral corticospinal tracts","Spinothalamic tracts only","Anterior horn cells only","Cerebellum"],a:0,e:"Loss of vibration/position plus UMN signs."},
{q:"Referred pain from the heart felt in the left arm happens because:",o:["Visceral and somatic afferents converge on the same spinal cord neurons","The heart is innervated by the arm nerves","Pain fibers cross in the medulla","Vagal afferents reach the arm"],a:0,e:"Convergence at T1–T4 dorsal horn."},
{q:"Which thalamic nucleus relays facial sensation?",o:["VPL","VPM","LGN","MGN"],a:1,e:"VPM = face (trigeminal); LGN = vision; MGN = hearing."},
{q:"A lesion of the left medial lemniscus in the pons causes loss of vibration on the:",o:["Left side","Right side","Both sides","Face only"],a:1,e:"The DCML has already crossed in the medulla, so brainstem lesions cause contralateral loss."}],
cases:[
{stem:`A 58-year-old man has 6 months of tingling in his feet and unsteadiness, worse in the dark. He follows a strict vegan diet. Exam shows loss of vibration and position sense in both legs, positive Romberg sign, brisk knee reflexes and upgoing toes.

Hb 10.1 g/dL, MCV 112 fL. Methylmalonic acid and homocysteine are both elevated.`,q:"Which spinal cord structures are affected?",
o:["Dorsal columns and lateral corticospinal tracts","Spinothalamic tracts only","Anterior horn cells only","Dorsal roots only","Anterior spinal artery territory"],a:0,
why:["Correct. B₁₂ deficiency causes subacute combined degeneration: demyelination of the dorsal columns (lost vibration/position, positive Romberg) and lateral corticospinal tracts (brisk reflexes, Babinski).","Pain and temperature are spared.","Anterior horn disease gives LMN signs.","Dorsal roots alone would not produce UMN signs.","Anterior spinal artery infarction spares the dorsal columns."],
take:"B₁₂ deficiency: megaloblastic anemia + dorsal column + corticospinal signs; MMA high (unlike folate deficiency)."},
{stem:`A 31-year-old man has 1 year of numbness in both shoulders and arms. He has painless burns on his hands from cooking. Light touch and vibration are normal in the arms. Hand muscles are wasted.

MRI shows a fluid-filled cavity in the central cervical spinal cord with a Chiari I malformation.`,q:"Why are pain and temperature lost while touch is preserved?",
o:["The central cavity interrupts spinothalamic fibers crossing in the anterior white commissure, while dorsal columns are spared","The dorsal columns are destroyed first","The lesion affects the thalamus","Peripheral nerves are compressed","Corticospinal tracts carry pain"],a:0,
why:["Correct. Syringomyelia expands from the center and first damages the crossing spinothalamic fibers at those levels ('cape' distribution). As it enlarges, it damages anterior horns (hand atrophy).","The dorsal columns are spared early.","Thalamic lesions cause contralateral loss of all modalities.","Not peripheral nerve.","They carry motor signals."],
take:"Syringomyelia: bilateral cape-like pain/temperature loss with preserved touch; associated with Chiari I."}]
});

MP.x("motor",{
flow:{t:"The knee-jerk (myotatic) reflex",s:[
["Hammer taps the patellar tendon","The quadriceps is suddenly stretched."],
["Muscle spindle fires","Intrafusal fibers stretch; Ia afferents fire."],
["Ia afferent enters the cord (L3–L4)","Through the dorsal root."],
["Monosynaptic excitation","Ia synapses directly on α motor neurons of the quadriceps."],
["Quadriceps contracts","The leg kicks forward."],
["Reciprocal inhibition","Ia fibers also excite inhibitory interneurons that relax the hamstrings."],
["Higher control","UMN lesions remove descending inhibition — hyperreflexia; LMN lesions break the arc — hyporeflexia."]]},
quiz:[
{q:"Golgi tendon organs sense:",o:["Muscle length","Muscle tension","Joint angle only","Pain"],a:1,e:"Ib afferents inhibit the agonist (autogenic inhibition) to protect against excess force."},
{q:"γ motor neurons:",o:["Contract extrafusal fibers","Adjust spindle sensitivity by contracting intrafusal fibers","Carry pain","Innervate smooth muscle"],a:1,e:"Keep spindles sensitive during muscle shortening."},
{q:"Fasciculations and atrophy suggest:",o:["Upper motor neuron lesion","Lower motor neuron lesion","Cerebellar lesion","Basal ganglia lesion"],a:1,e:"LMN: weakness, atrophy, fasciculations, hypotonia, hyporeflexia."},
{q:"A cerebellar hemisphere lesion causes:",o:["Contralateral ataxia","Ipsilateral limb ataxia and intention tremor","Resting tremor","Paralysis"],a:1,e:"Cerebellar output double-crosses, so deficits are on the same side."},
{q:"Parkinson disease results from loss of dopaminergic neurons in the:",o:["Caudate","Substantia nigra pars compacta","Subthalamic nucleus","Cerebellum"],a:1,e:"TRAP: tremor at rest, rigidity, akinesia, postural instability."},
{q:"Huntington disease mainly affects the:",o:["Caudate and putamen (striatum)","Substantia nigra","Cerebellum","Motor cortex"],a:0,e:"CAG repeats; loss of GABAergic striatal neurons → chorea."},
{q:"A lesion of the subthalamic nucleus produces:",o:["Hemiballismus on the opposite side","Resting tremor","Intention tremor","Spasticity"],a:0,e:"Sudden flinging movements, often from a lacunar stroke."}],
cases:[
{stem:`A 67-year-old man has 1 year of a tremor in his right hand that is worse at rest and improves when he reaches for objects. He walks slowly with short shuffling steps and reduced arm swing. His face shows little expression. There is cogwheel rigidity in the right arm.`,q:"Loss of which neurons explains his symptoms?",
o:["Dopaminergic neurons of the substantia nigra pars compacta","Purkinje cells of the cerebellum","GABAergic neurons of the caudate","Upper motor neurons of the motor cortex","Anterior horn cells"],a:0,
why:["Correct. Parkinson disease: loss of nigrostriatal dopamine reduces the direct (go) pathway and releases the indirect (stop) pathway — bradykinesia, rigidity, resting tremor. Lewy bodies contain α-synuclein. Levodopa/carbidopa is the main therapy.","Cerebellar disease causes intention tremor.","Caudate loss causes chorea (Huntington).","UMN lesions cause spasticity and weakness, not this.","ALS/anterior horn disease causes LMN signs."],
take:"Resting tremor + rigidity + bradykinesia = Parkinson = substantia nigra dopamine loss."},
{stem:`A 52-year-old man has 9 months of progressive weakness. He first noticed trouble turning keys, then tripping. Exam shows wasting and twitching of the hand and tongue muscles, together with brisk reflexes and upgoing toes. Sensation and eye movements are normal.`,q:"Which is the most likely diagnosis?",
o:["Amyotrophic lateral sclerosis","Guillain-Barré syndrome","Multiple sclerosis","Myasthenia gravis","Cervical radiculopathy"],a:0,
why:["Correct. ALS: combined UMN (brisk reflexes, Babinski) and LMN (atrophy, fasciculations) signs with sensation spared. Riluzole modestly prolongs survival.","GBS causes areflexia with sensory symptoms.","MS causes sensory symptoms and UMN signs, not fasciculations.","Myasthenia gives fatigable weakness with normal reflexes.","Radiculopathy causes LMN signs and sensory loss in one root."],
take:"UMN + LMN signs, sensation spared = ALS."}]
});

MP.x("ans",{
flow:{t:"Sympathetic 'fight or flight' from spinal cord to target",s:[
["Preganglionic neuron in T1–L2","Cell bodies in the lateral horn; short myelinated fibers."],
["ACh on nicotinic (Nₙ) receptors","In the paravertebral chain or prevertebral ganglia."],
["Postganglionic neuron releases norepinephrine","Long unmyelinated fibers reach the organ."],
["Heart (β₁)","↑ rate, contractility and AV conduction."],
["Vessels (α₁) and muscle (β₂)","Constricts skin and gut vessels; dilates skeletal muscle arterioles."],
["Lungs and liver (β₂)","Bronchodilation, glycogenolysis."],
["Exceptions","Sweat glands: sympathetic but use ACh (M₃). Adrenal medulla: acts as the postganglionic neuron, releasing epinephrine into blood."]]},
quiz:[
{q:"Atropine poisoning causes:",o:["Bradycardia and sweating","Tachycardia, dry hot skin, dilated pupils and urinary retention","Miosis","Diarrhea"],a:1,e:"'Hot as a hare, dry as a bone, red as a beet, blind as a bat, mad as a hatter.'"},
{q:"Which receptor mediates pupil dilation?",o:["M₃ on sphincter","α₁ on radial (dilator) muscle","β₂","Nicotinic"],a:1,e:"M₃ on the sphincter causes miosis."},
{q:"Organophosphate poisoning is treated with:",o:["Physostigmine","Atropine and pralidoxime","Epinephrine","Naloxone"],a:1,e:"Atropine blocks muscarinic effects; pralidoxime regenerates AChE if given early."},
{q:"β₂ stimulation causes:",o:["Bronchoconstriction","Uterine relaxation and bronchodilation","Vasoconstriction","Increased insulin resistance only"],a:1,e:"Also K⁺ shifts into cells and glycogenolysis."},
{q:"Horner syndrome includes:",o:["Mydriasis, ptosis, sweating","Miosis, ptosis and anhidrosis","Exophthalmos","Bilateral mydriasis"],a:1,e:"Interruption of the oculosympathetic chain (e.g., Pancoast tumor, carotid dissection)."},
{q:"Clonidine lowers blood pressure by:",o:["Blocking α₁","Stimulating central α₂ receptors to reduce sympathetic outflow","Blocking β₁","Blocking ganglia"],a:1,e:"Abrupt withdrawal causes rebound hypertension."},
{q:"Erection is mainly mediated by:",o:["Sympathetic","Parasympathetic (pelvic splanchnic, NO)","Somatic","Adrenal"],a:1,e:"'Point (parasympathetic) and shoot (sympathetic emission), score (somatic ejaculation).'"}],
cases:[
{stem:`A 54-year-old farmer is brought in after spraying crops. He is sweating heavily, drooling and has watery diarrhea. Pupils are pinpoint. Pulse is 46/min. He has wheezing with copious bronchial secretions, muscle twitching and weakness.`,q:"Which drug should be given first to reverse the life-threatening effects on breathing?",
o:["Atropine","Pralidoxime alone","Physostigmine","Epinephrine","Succinylcholine"],a:0,
why:["Correct. Organophosphate poisoning inhibits AChE. Atropine blocks muscarinic receptors, drying bronchial secretions (the main killer) and reversing bradycardia. Titrate until secretions dry. Pralidoxime is added for nicotinic effects.","Pralidoxime does not quickly reverse muscarinic bronchorrhea.","Physostigmine is another AChE inhibitor — it would worsen the poisoning.","Not the antidote.","A depolarizing blocker would be prolonged and dangerous."],
take:"Organophosphates: DUMBBELSS (diarrhea, urination, miosis, bronchospasm, bradycardia, emesis, lacrimation, salivation, sweating). Atropine first, then pralidoxime."},
{stem:`A 61-year-old man with a 40-pack-year smoking history has 2 months of left shoulder and arm pain and weakness of the hand. His left upper eyelid droops slightly, the left pupil is smaller than the right, and his left face does not sweat.

Chest x-ray shows a mass at the apex of the left lung.`,q:"Which pathway has been interrupted to cause his eye and face findings?",
o:["The sympathetic chain (oculosympathetic pathway)","The oculomotor nerve","The facial nerve","The parasympathetic ciliary ganglion","The optic nerve"],a:0,
why:["Correct. A Pancoast tumor at the lung apex invades the cervical sympathetic chain (and brachial plexus). Loss of sympathetic tone causes ptosis (Müller muscle), miosis and anhidrosis — Horner syndrome.","CN III palsy causes a large pupil and a 'down and out' eye.","Facial nerve palsy causes facial weakness, not miosis.","Ciliary ganglion damage causes a dilated pupil (Adie).","Optic nerve lesions affect vision and the afferent pupil reflex."],
take:"Horner = ptosis + miosis + anhidrosis. Think Pancoast tumor or carotid dissection."}]
});

MP.x("higher",{
flow:{t:"A night of sleep, stage by stage",s:[
["Awake, eyes closed","Alpha waves (8–13 Hz)."],
["N1 (light sleep)","Theta waves; about 5% of sleep."],
["N2","Sleep spindles and K-complexes; ~45% of sleep. Bruxism occurs here."],
["N3 (deep, slow-wave)","Delta waves; hardest to wake. Sleepwalking, night terrors and bedwetting. Decreases with age."],
["REM sleep","Beta-like waves, rapid eye movements, muscle atonia, dreaming. Driven by the pons (PPRF)."],
["Cycles repeat","~90-minute cycles; REM periods lengthen toward morning."],
["Neurotransmitters","Serotonin (raphe) initiates sleep; ACh increases in REM; NE decreases REM. Benzodiazepines reduce N3 and REM."]]},
quiz:[
{q:"Broca aphasia is characterized by:",o:["Fluent, meaningless speech","Non-fluent, effortful speech with good comprehension","Loss of reading only","Inability to repeat but good fluency and comprehension"],a:1,e:"Inferior frontal gyrus. Conduction aphasia = poor repetition (arcuate fasciculus)."},
{q:"Normal pressure hydrocephalus presents with:",o:["Headache and papilledema","Gait disturbance, urinary incontinence and dementia","Seizures only","Fever and neck stiffness"],a:1,e:"'Wobbly, wet and wacky'; improves after lumbar drainage."},
{q:"CSF is produced mainly by:",o:["Arachnoid granulations","Choroid plexus ependymal cells","Astrocytes","Dura mater"],a:1,e:"About 500 mL/day; total volume ~150 mL."},
{q:"Damage to the hippocampus causes:",o:["Anterograde amnesia","Aphasia","Neglect","Hemiplegia"],a:0,e:"Cannot form new declarative memories. Very vulnerable to hypoxia."},
{q:"The suprachiasmatic nucleus controls:",o:["Thirst","Circadian rhythm","Temperature","Hunger"],a:1,e:"Receives retinal light input and regulates melatonin from the pineal gland."},
{q:"Lesions of the lateral hypothalamus cause:",o:["Hyperphagia","Anorexia and failure to thrive","Hyperthermia","Diabetes insipidus"],a:1,e:"Lateral = hunger center; ventromedial = satiety center."},
{q:"Hemispatial neglect most often results from a lesion in the:",o:["Left parietal lobe","Right (non-dominant) parietal lobe","Occipital lobe","Cerebellum"],a:1,e:"Patients ignore the left side of space."}],
cases:[
{stem:`A 74-year-old man has 6 months of worsening forgetfulness, a slow magnetic gait (his feet seem stuck to the floor) and urinary urgency with incontinence. There is no headache, and fundi are normal.

CT shows enlarged ventricles out of proportion to cortical atrophy. After removing 30 mL of CSF by lumbar puncture, his walking improves noticeably.`,q:"Which mechanism best explains his symptoms?",
o:["Reduced CSF absorption at arachnoid granulations with ventricular enlargement stretching periventricular fibers","Overproduction of CSF by a choroid plexus tumor","Obstruction of the cerebral aqueduct with high pressure","Loss of cholinergic neurons in the nucleus basalis","Multiple lacunar infarcts"],a:0,
why:["Correct. Normal pressure hydrocephalus: impaired CSF absorption enlarges the ventricles, which stretch the periventricular corona radiata (fibers to the legs and bladder). Response to CSF removal predicts benefit from a shunt.","CSF overproduction is rare and causes raised pressure.","Aqueductal stenosis causes non-communicating hydrocephalus with headache and papilledema.","This is Alzheimer disease, which does not respond to CSF removal.","Vascular dementia does not improve with lumbar drainage."],
take:"NPH triad: gait, incontinence, dementia; big ventricles; improves with CSF drainage → ventriculoperitoneal shunt."},
{stem:`A 66-year-old right-handed woman has a sudden stroke. She understands commands well and knows what she wants to say, but her speech is slow, effortful and broken, with short phrases. She is frustrated. Her right arm and face are weak.`,q:"Which area is most likely damaged?",
o:["Left inferior frontal gyrus (Broca area)","Left superior temporal gyrus (Wernicke area)","Right parietal lobe","Left arcuate fasciculus only","Left occipital lobe"],a:0,
why:["Correct. Broca (expressive) aphasia: non-fluent speech, intact comprehension and awareness of the deficit; often with right face/arm weakness because the motor cortex is nearby (superior division of the left MCA).","Wernicke aphasia is fluent but meaningless, with poor comprehension and little awareness.","Right parietal lesions cause neglect.","Conduction aphasia leaves fluency and comprehension intact; repetition is poor.","Occipital lesions affect vision."],
take:"Broca = broken speech, understands; Wernicke = wordy but meaningless, doesn't understand."}]
});
