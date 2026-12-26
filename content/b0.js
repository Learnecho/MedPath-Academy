/* Biochemistry syllabus. Lesson content lives in b1.js, b2.js … (MP.les). */
{
const U=(level,title,ls)=>MP.unit({subj:"bioc",level,title,lessons:ls.map(([id,t])=>({id,title:t,soon:1}))});
U(1,"Molecular biochemistry",[["b-water","Water, pH, buffers and the chemistry of life"],["b-protein","Amino acids, protein structure and folding"],["b-enzyme","Enzymes, kinetics and inhibition"],["b-dna","DNA structure, replication and repair"],["b-gene","Transcription, translation and gene regulation"],["b-lab","Molecular biology techniques"]]);
U(2,"Metabolism",[["b-glyco","Glycolysis and its regulation"],["b-tca","TCA cycle and oxidative phosphorylation"],["b-glycogen","Gluconeogenesis, glycogen and glycogen storage diseases"],["b-hmp","Pentose phosphate pathway, fructose, galactose and the polyol pathway"],["b-fat","Fatty acid synthesis, oxidation and ketone bodies"],["b-chol","Cholesterol, lipoproteins and dyslipidemias"],["b-amino","Amino acid metabolism, urea cycle and inborn errors"],["b-nucleo","Purine and pyrimidine metabolism"]]);
U(3,"Nutrition and integration",[["b-vitw","Water-soluble vitamins"],["b-vitf","Fat-soluble vitamins and minerals"],["b-heme","Heme synthesis, porphyrias and iron"],["b-storage","Lysosomal, peroxisomal and mitochondrial disorders"],["b-integ","Hormonal control of metabolism and metabolic emergencies"]]);
}
