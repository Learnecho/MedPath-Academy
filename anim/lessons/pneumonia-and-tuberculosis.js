/* Animated lesson: Pneumonia and tuberculosis (MedPath Pathology, respiratory). Original content. */
const PILL=(x,y,t,bg,fg,fs=17)=>{const w=t.length*fs*.56+26;return `<g><rect x="${x-w/2}" y="${y-17}" width="${w}" height="34" rx="17" fill="${bg}"/><text x="${x}" y="${y+6}" text-anchor="middle" style="font:700 ${fs}px system-ui;fill:${fg}">${t}</text></g>`};
const BOX=(x,y,w,h,bg,s='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${bg}" ${s}/>`;
const CARD=(x,y,w,h,bg,fg,title,lines,fs=15)=>`${BOX(x,y,w,h,bg)}${T(x+w/2,y+34,title,'t-l','style="font-size:18px;fill:'+fg+'"')}${lines.map((l,i)=>T(x+w/2,y+62+i*24,l,'t-s','style="font-size:'+fs+'px"')).join('')}`;
const BAR=(x,y,w,t,s,bg='#13284d')=>`<rect x="${x}" y="${y}" width="${w}" height="${s?60:46}" rx="18" fill="${bg}"/>${T(x+w/2,y+(s?27:30),t,'t-l f-white','style="font-size:17px"')}${s?T(x+w/2,y+49,s,'t-s','style="font-size:14px;font-weight:700;fill:#ffd36b"'):''}`;
function CHECK(n,items){return {title:'Checkpoint '+n,steps:items.map(it=>it[2]),html:()=>`<svg viewBox="0 0 800 450">
${T(400,48,'Checkpoint '+n+': pause and answer','t-h2','data-s="0"')}
${items.map(([q,a],i)=>`<g data-s="${i}" class="up"><rect x="40" y="${74+i*122}" width="720" height="108" rx="18" fill="#f6f8fb" stroke="#dfe5ef" stroke-width="2"/>${T(400,110+i*122,(i+1)+'. '+q,'t-l','style="font-size:17px"')}
<g class="tb popc" style="animation-delay:4s"><rect x="${400-a.length*5.4-24}" y="${130+i*122}" width="${a.length*10.8+48}" height="38" rx="19" fill="#1f8a4c"/>${T(400,155+i*122,'✓ '+a,'t-l f-white','style="font-size:17px"')}</g></g>`).join('')}
</svg>`,fx:{0:'right',1:'right',2:'right'}}}
function TABLE(title,cols,rows,foot){const h=Math.min(46,Math.floor(300/rows.length));return `<svg viewBox="0 0 800 450">
${T(400,46,title,'t-h2','data-s="0"')}
<g data-s="0"><rect x="20" y="60" width="760" height="36" rx="12" fill="#13284d"/>${T(130,84,cols[0],'t-l f-white','style="font-size:15px"')}${T(390,84,cols[1],'t-l f-white','style="font-size:15px"')}${T(640,84,cols[2],'t-l f-white','style="font-size:15px"')}</g>
${rows.map(([a,b,c,s],i)=>`<g data-s="${s}" class="up"><rect x="20" y="${102+i*h}" width="760" height="${h-5}" rx="10" fill="${i%2?'#fff':'#f6f8fb'}" stroke="#dfe5ef" stroke-width="1.5"/>${T(130,102+i*h+h/2+1,a,'t-l f-coral','style="font-size:15px"')}${T(390,102+i*h+h/2+1,b,'t-s','style="font-size:14px"')}${T(640,102+i*h+h/2+1,c,'t-s','style="font-size:14px"')}</g>`).join('')}
${foot?`<g data-s="${rows[rows.length-1][3]}" class="pop tb">${BAR(60,396,680,foot)}</g>`:''}
</svg>`}
const LUNG=(x,y,c='#e0657a')=>`<g transform="translate(${x} ${y})"><path d="M-8 -78 L-8 -28 M-8 -44 L-52 -8 M-8 -44 L44 -8" stroke="#8a2a3a" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M-52 -14 Q-112 8 -104 92 Q-58 118 -34 78 Q-26 20 -52 -14Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><path d="M44 -14 Q104 8 96 92 Q50 118 26 78 Q18 20 44 -14Z" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><circle cx="-66" cy="42" r="24" fill="${c}" opacity=".85"/><circle cx="58" cy="30" r="16" fill="${c}" opacity=".55"/></g>`;

SC.push({title:'Three patterns of pneumonia',steps:[
 "Pneumonia is infection filling or inflaming the lung parenchyma, and its pattern tells you where the battle is. In lobar pneumonia, one whole lobe consolidates fairly uniformly: alveoli fill with neutrophils and fibrin, the lobe turns solid, and examination finds dullness, bronchial breath sounds and crackles over that lobe.",
 "Bronchopneumonia is patchier and airway-centred. Infection spreads from bronchioles into neighbouring alveoli, producing scattered foci of consolidation, often in both lower lobes. It favours the extremes of age, the debilitated and hospital patients, and organisms such as staphylococci and gram-negative rods are common.",
 "Interstitial, or atypical, pneumonia inflames the alveolar walls and interstitium rather than flooding air spaces with pus. The cough is dry, examination may be surprisingly quiet, and imaging shows diffuse reticular or ground-glass change. Mycoplasma, viruses, Chlamydia, Coxiella and Pneumocystis live in this pattern."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pattern first: lobe, patches, or interstitium','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Lobar pneumonia',['one lobe, uniformly solid','alveoli full of neutrophils','dullness, bronchial sounds','classic pneumococcus'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Bronchopneumonia',['patchy, airway-centred','scattered bilateral foci','lower lobes favoured','young, old, debilitated'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Interstitial / atypical',['alveolar walls inflamed','dry cough, quiet chest','reticular, ground-glass','Mycoplasma, viruses, PCP'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'solid lobe, scattered patches, or thickened walls')}</g>
</svg>`});

SC.push({title:'Stages of lobar pneumonia',steps:[
 "Untreated lobar pneumonia marches through four stages. First, congestion, in the first day or so: vessels dilate, alveoli hold protein-rich fluid and many bacteria but few neutrophils, and the lung is heavy, red and boggy. Bacteria are winning because defenders have barely arrived.",
 "Next, red hepatization: neutrophils, red cells and fibrin pack the alveoli until the lobe is firm and liver-like, hence hepatization. Then gray hepatization follows as red cells break down and fibrin and neutrophils dominate; the lobe turns gray-brown, still solid, but bacterial numbers fall.",
 "Finally, resolution: macrophages digest the exudate, debris is coughed up or drained by lymphatics, and architecture is restored, because the alveolar framework survived. Resolution can fail, leaving organizing fibrosis, or infection can spread to pleura as empyema, or destroy tissue as abscess."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Congestion, red, gray, resolution','t-h2','data-s="0"')}
<g data-s="0">${LUNG(205,205)}${T(205,345,'heavy, red, boggy lobe','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="0">${PILL(565,125,'1 congestion: fluid, bacteria, few cells','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(565,185,'2 red hepatization: RBC, neutrophils, fibrin','#fde8eb','#b3243a',13)}${PILL(565,245,'3 gray hepatization: fibrin, dead cells','#e8e8e8','#444444',13)}</g>
<g data-s="2">${PILL(565,305,'4 resolution: macrophages clear debris','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'hepatization means the lobe feels like liver')}</g>
</svg>`});

SC.push({title:'Classic bacteria: pneumococcus, Klebsiella, staphylococcus',steps:[
 "Streptococcus pneumoniae is the classic community-acquired cause: abrupt fever, rigors, pleuritic pain, lobar consolidation and rusty sputum, rusty because red cells have entered the alveoli. Its polysaccharide capsule resists phagocytosis, which is why people without a spleen or with poor antibody responses fare badly.",
 "Klebsiella pneumoniae favours people with alcohol use disorder or diabetes. Thick, blood-streaked currant jelly sputum, upper lobe consolidation and a tendency to cavitate and form abscesses reflect its mucoid capsule and tissue destruction. Bulging fissures on imaging are a famous, if uncommon, clue.",
 "Staphylococcus aureus pneumonia classically follows influenza, when damaged airway epithelium lets this skin and nose colonizer invade. It causes severe necrotizing bronchopneumonia with abscesses and empyema, and it also arrives through the bloodstream or after aspiration in hospital patients."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Rusty, currant jelly, post-influenza','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','S. pneumoniae',['abrupt fever, rigors','lobar consolidation','rusty sputum','capsule resists phagocytes'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Klebsiella pneumoniae',['alcohol use, diabetes','currant jelly sputum','upper lobe, cavitation','abscess, bulging fissure'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','S. aureus',['after influenza','necrotizing, abscesses','empyema common','bloodstream seeding too'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'sputum colour plus setting names the organism')}</g>
</svg>`});

SC.push({title:'Pseudomonas, Legionella, and hospital pneumonia',steps:[
 "Pseudomonas aeruginosa loves wet, damaged airways. In cystic fibrosis it chronically colonizes thick mucus and drives bronchiectasis; in burns, neutropenia and ventilated patients it causes severe necrotizing pneumonia with vascular invasion. Its blue-green pigment and grape-like odour are laboratory calling cards.",
 "Legionella pneumophila lives inside amoebae in warm water systems: cooling towers, showers, hot tubs. Inhaled, it survives inside macrophages. The syndrome is pneumonia plus hyponatremia, gastrointestinal upset, confusion and high fever, often after a shared water exposure; urinary antigen testing helps.",
 "Hospital-acquired and ventilator-associated pneumonia shift the cast toward resistant gram-negative rods, Pseudomonas, Klebsiella, Escherichia coli, Acinetobacter, and methicillin-resistant Staphylococcus aureus. Endotracheal tubes bypass airway defences, biofilm forms, and microaspiration seeds the lung, so prior antibiotics and local resistance guide empiric choices."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Wet airways, warm water, hospital flora','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pseudomonas',['cystic fibrosis, burns','neutropenia, ventilators','necrotizing, vascular','blue-green pigment'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Legionella',['cooling towers, showers','lives in macrophages','hyponatremia, GI upset','confusion, high fever'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Hospital / ventilator',['resistant gram-negatives','MRSA, Acinetobacter','tube biofilm, aspiration','prior antibiotics matter'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'low sodium plus diarrhoea: think Legionella')}</g>
</svg>`});

SC.push({title:'Atypical organisms: Mycoplasma, psittacosis, Q fever',steps:[
 "Mycoplasma pneumoniae strikes children and young adults in close quarters, dormitories, barracks, households. It has no cell wall, so beta-lactam antibiotics cannot touch it. The picture is a stubborn dry cough, patchy interstitial infiltrates worse than the examination, and sometimes cold agglutinins causing mild hemolysis.",
 "Chlamydia psittaci comes from birds, parrots, pigeons, poultry. Psittacosis brings fever, headache, dry cough and pneumonia after avian exposure, sometimes with splenomegaly and a relatively slow pulse. The exposure history is the diagnostic key, because routine cultures will not grow this intracellular organism.",
 "Coxiella burnetii causes Q fever, acquired from farm animals and especially birth products of sheep, goats and cattle; its hardy spore-like form survives in dust. Acute disease is a flu-like illness with hepatitis and atypical pneumonia. Farm plus parturient animals plus pneumonia should trigger serology."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Young crowds, birds, and farm births','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mycoplasma',['young, close quarters','no cell wall','dry cough, interstitial','cold agglutinins'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Chlamydia psittaci',['parrots, pigeons, poultry','fever, headache, dry cough','splenomegaly possible','exposure history is key'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Coxiella burnetii',['farm animal birth products','Q fever: flu-like illness','hepatitis, atypical lung','diagnose by serology'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'atypical means ask about exposures')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Rusty sputum, lobar consolidation?','Streptococcus pneumoniae',"Checkpoint one. Pause and answer. First: abrupt fever, rigors, a consolidated lobe and rusty sputum. Which organism? The answer: Streptococcus pneumoniae, whose capsule resists phagocytosis and whose alveolar red cells rust the sputum."],
 ['Currant jelly sputum, upper lobe cavity?','Klebsiella pneumoniae',"Second: a person with alcohol use disorder and diabetes coughs thick currant jelly sputum, with upper lobe consolidation that cavitates. Which organism? The answer: Klebsiella pneumoniae, mucoid, destructive and abscess-prone."],
 ['Pneumonia, hyponatremia, diarrhoea, hotel shower?','Legionella pneumophila',"Third: pneumonia with low sodium, gastrointestinal upset and confusion after exposure to a hotel water system. Which organism? The answer: Legionella pneumophila, from warm water, surviving inside macrophages."]]));

SC.push({title:'Aspiration and lung abscess',steps:[
 "Aspiration pneumonia follows inhalation of oropharyngeal or gastric contents when consciousness or swallowing fails: alcohol, seizures, stroke, anaesthesia. Anaerobic mouth organisms, Bacteroides, Fusobacterium, peptostreptococci, often mixed with aerobes, cause foul-smelling sputum and necrotizing infection. Gravity decides the address.",
 "Upright, aspirated material falls into the basal segments of the lower lobes, more often the right because the right main bronchus is wider and more vertical; lying flat, it reaches posterior upper lobe and superior lower lobe segments. Right lower lobe abscess in an unconscious patient is the textbook picture.",
 "A lung abscess is a localized cavity of pus from tissue necrosis. Causes include aspiration, necrotizing bacteria such as Staphylococcus aureus, Klebsiella and Pseudomonas, septic emboli, obstructing tumour, and tuberculosis or fungi. Fever, weight loss, foul sputum and an air-fluid level on imaging complete the story."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Gravity, anaerobes, and a cavity of pus','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Aspiration',['lost consciousness, dysphagia','anaerobic mouth flora','foul-smelling sputum','necrotizing infection'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Where it lands',['right lower lobe upright','right bronchus wider','posterior segments supine','gravity decides'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Lung abscess causes',['aspiration first','S. aureus, Klebsiella','septic emboli, tumour','TB and fungi too'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'foul sputum plus air-fluid level: abscess')}</g>
</svg>`});

SC.push({title:'Immunocompromised lung: PCP and endemic fungi',steps:[
 "When cell-mediated immunity collapses, especially advanced HIV with a low C D four count, Pneumocystis jirovecii causes a diffuse interstitial pneumonia. Breathlessness and dry cough build over weeks, oxygen falls sharply on exertion, and imaging shows bilateral perihilar ground-glass opacity. It is a fungus that behaves like an atypical organism.",
 "Histoplasma capsulatum lives in soil enriched with bird and bat droppings, classically in the Ohio and Mississippi river valleys. Inhaled yeast forms survive inside macrophages, so disease mimics tuberculosis: granulomas, calcified nodes, and dissemination with hepatosplenomegaly when immunity fails.",
 "Coccidioides species inhabit dry desert soil of the southwestern United States and parts of Latin America. Most infections are mild or silent; some cause valley fever with erythema nodosum, cavities, and, in the immunocompromised, disseminated disease to skin, bone and meninges. Geography is a laboratory test here."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Ground glass, river valleys, desert soil','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pneumocystis (PCP)',['advanced HIV, low CD4','weeks of dry cough','bilateral ground-glass','hypoxia on exertion'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Histoplasmosis',['bird, bat droppings in soil','Ohio, Mississippi valleys','inside macrophages','granulomas, calcified nodes'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Coccidioidomycosis',['desert soil, southwest US','valley fever, cavities','erythema nodosum','disseminates if immune-low'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'immune state plus geography names the fungus')}</g>
</svg>`});

SC.push({title:'Aspergillus: three diseases, one mould',steps:[
 "Aspergillus is an environmental mould whose spores we inhale daily; disease depends entirely on the host. In profound neutropenia or heavy immunosuppression it becomes invasive: hyphae invade blood vessels, causing thrombosis, infarction and haemoptysis, with nodules and a halo sign on imaging. Angioinvasion is the lethal signature.",
 "In a pre-existing cavity, from old tuberculosis or sarcoidosis, Aspergillus instead grows as a ball of hyphae, an aspergilloma or fungus ball, that moves within the cavity and can bleed heavily. The host is usually immunocompetent; the problem is architecture, not immunity.",
 "In asthma and cystic fibrosis, allergic bronchopulmonary aspergillosis is an allergic reaction to colonizing fungus: wheeze, mucus plugs, fleeting infiltrates, central bronchiectasis and high I g E with eosinophilia. Same mould, three hosts: no neutrophils, an old cavity, or an allergic airway."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'One mould, three hosts','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Invasive aspergillosis',['neutropenia, immune-low','hyphae invade vessels','infarction, haemoptysis','nodules, halo sign'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Aspergilloma',['ball inside old cavity','old TB, sarcoid cavity','host usually competent','can bleed heavily'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','ABPA',['asthma, cystic fibrosis','allergy to colonizer','mucus plugs, high IgE','central bronchiectasis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'no neutrophils, old cavity, or allergic airway')}</g>
</svg>`});

SC.push({title:'Tuberculosis: primary infection and the Ghon complex',steps:[
 "Mycobacterium tuberculosis spreads in airborne droplets and is inhaled into alveoli, where macrophages ingest it but cannot kill it: its waxy, mycolic-acid-rich wall resists digestion. Bacilli ride lymphatics to hilar nodes while cell-mediated immunity is being organized over the first weeks.",
 "In primary tuberculosis, usually in a child or previously unexposed person, a subpleural focus of caseating granulomatous inflammation, the Ghon focus, plus involved draining hilar nodes forms the Ghon complex. Most primary infections heal with fibrosis and calcification, visible as a calcified nodule and node.",
 "Healing is containment, not necessarily eradication. Viable bacilli can persist inside granulomas as latent tuberculosis infection: the person is well, not infectious, imaging may be normal or show the old complex, and only immune tests, tuberculin skin test or interferon-gamma release assay, betray the encounter."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Ghon focus plus hilar nodes','t-h2','data-s="0"')}
<g data-s="0">${LUNG(205,205,'#c9a45c')}${T(205,345,'subpleural focus, draining nodes','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="0">${PILL(565,125,'inhaled bacilli survive in macrophages','#fff4d6','#7a5400',13)}</g>
<g data-s="1">${PILL(565,185,'Ghon complex: focus + hilar nodes','#fde8eb','#b3243a',13)}${PILL(565,245,'heals with fibrosis, calcification','#e8e8e8','#444444',13)}</g>
<g data-s="2">${PILL(565,305,'latent TB: contained, well, not infectious','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'primary TB contains; it may not eradicate')}</g>
</svg>`});

SC.push({title:'Reactivation, cavitation, miliary spread, granulomas',steps:[
 "When immunity weakens, with ageing, diabetes, steroids, tumour necrosis factor blockers or HIV, latent bacilli reactivate, classically in the lung apices where oxygen tension is high. Reactivation tuberculosis cavitates: caseous material liquefies and drains into a bronchus, leaving a cavity teeming with bacilli that the patient coughs into the air.",
 "The clinical picture is chronic: weeks of cough, fever, night sweats, weight loss and haemoptysis, with apical cavitary infiltrates. If bacilli instead flood the bloodstream, miliary tuberculosis seeds millet-seed granulomas through lungs, liver, spleen, marrow and meninges, a pattern of failed containment in the very young or immunosuppressed.",
 "Histology explains the behaviour. The caseating granuloma walls off bacilli with epithelioid macrophages, Langhans giant cells and a lymphocyte rim around cheese-like caseous necrosis. That wall contains but also destroys lung, and when it breaks into an airway, containment becomes transmission."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Apex cavities, millet seeds, caseous walls','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Reactivation TB',['apices, high oxygen','cavitation, haemoptysis','night sweats, weight loss','highly infectious sputum'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Miliary TB',['bloodstream seeding','millet-seed granulomas','lung, liver, spleen, marrow','failed containment'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Caseating granuloma',['epithelioid macrophages','Langhans giant cells','cheese-like necrosis','walls off, yet destroys'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'cavity into bronchus: containment becomes spread')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Foul sputum, right lower lobe cavity after coma?','Aspiration anaerobic lung abscess',"Checkpoint two. Pause and answer. First: after an alcohol-related coma, foul-smelling sputum and a right lower lobe cavity with an air-fluid level. What happened? The answer: aspiration of anaerobic mouth flora causing a lung abscess, landing in the right lower lobe by gravity."],
 ['Subpleural focus plus calcified hilar nodes?','Ghon complex of primary TB',"Second: a calcified subpleural nodule with calcified hilar lymph nodes in a well person. What is this? The answer: the Ghon complex of healed primary tuberculosis, containment that may still harbour latent bacilli."],
 ['Apical cavity, night sweats, haemoptysis?','Reactivation tuberculosis',"Third: months of cough, night sweats, weight loss and haemoptysis with an apical cavity. Which form of tuberculosis? The answer: reactivation tuberculosis, favoured by high apical oxygen tension and weakened cell-mediated immunity."]]));

SC.push({title:'TB beyond the lung, and TB with HIV',steps:[
 "Tuberculosis travels. Lymph node disease, classically painless cervical nodes called scrofula, is the commonest extrapulmonary form. In the spine, Pott disease destroys vertebral bodies, collapses the column and can compress the cord. Pleura, pericardium, meninges, kidneys, gut and joints can all host caseating granulomas.",
 "HIV changes every rule by removing the C D four cells that build granulomas. With preserved immunity, tuberculosis looks classic: apical cavitation. With advanced HIV, granulomas are poorly formed, cavities vanish, disease becomes primary-like with lower lobe infiltrates, adenopathy, miliary spread and extrapulmonary disease.",
 "That is why tuberculosis is a leading killer in HIV and why the two diagnoses demand each other: test for HIV in tuberculosis, and hunt tuberculosis in HIV with cough, fever or weight loss. Antiretroviral therapy restores containment, sometimes unmasking inflammation as immune reconstitution."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Scrofula, Pott disease, and the HIV effect','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Extrapulmonary TB',['scrofula: cervical nodes','Pott: vertebral collapse','meninges, pleura, kidney','caseating granulomas'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','TB with advanced HIV',['poorly formed granulomas','no apical cavities','adenopathy, miliary spread','primary-like picture'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Test for both',['HIV test in every TB case','hunt TB in HIV illness','antiretrovirals restore walls','watch immune reconstitution'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'no CD4 cells, no granuloma walls')}</g>
</svg>`});

SC.push({title:'Diagnosing TB: immune tests versus finding bacilli',steps:[
 "Immune tests detect memory, not disease. The tuberculin skin test, P P D, and interferon-gamma release assays, I G R A, show that T cells have met tuberculosis; they cannot distinguish latent from active disease. Skin tests cross-react with B C G vaccination and some nontuberculous mycobacteria, while I G R A largely avoids B C G.",
 "Both can be falsely negative when immunity is weakest, in advanced HIV, malnutrition or overwhelming miliary disease, exactly when you most need them. A negative immune test never excludes active tuberculosis, and a positive one never proves that this cough is tuberculosis. They guide latent treatment decisions.",
 "Active disease needs bacilli. Sputum acid-fast smear is fast but insensitive and cannot speciate; nucleic acid amplification tests detect Mycobacterium tuberculosis DNA and rifampin resistance within hours; culture is slow, weeks, but remains the reference for full drug susceptibility. Imaging and history frame all three."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Memory tests versus finding bacilli','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','PPD and IGRA',['detect immune memory','latent or active: unclear','PPD cross-reacts with BCG','IGRA largely avoids BCG'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Their limits',['false negative in HIV','malnutrition, miliary TB','negative never excludes','positive never proves'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Find the bacilli',['AFB smear: fast, insensitive','NAAT: DNA + rifampin resist.','culture: slow reference','full susceptibility testing'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'immune tests remember; smear, NAAT, culture prove')}</g>
</svg>`});

SC.push({title:'Sorting pneumonia by setting and clue',steps:[
 "At the bedside, sort by setting first. Community-acquired and lobar: pneumococcus until proven otherwise. Alcohol or diabetes with upper lobe cavitation: Klebsiella. After influenza: Staphylococcus aureus. Cystic fibrosis, burns or a ventilator: Pseudomonas. Shared warm water with low sodium: Legionella.",
 "Then sort by exposure and host. Young adult, dry cough, cold agglutinins: Mycoplasma. Birds: psittacosis. Farm births: Q fever. Unconscious with foul sputum: aspiration anaerobes. Advanced HIV with ground-glass: Pneumocystis. Desert or river valley: coccidioidomycosis or histoplasmosis. Neutropenia with vessel invasion: Aspergillus.",
 "Finally, give chronicity its due. Weeks of cough, night sweats and weight loss with apical cavitation is tuberculosis until proven otherwise, and miliary or extrapulmonary disease signals failed containment, especially with HIV. Pattern, setting, exposure, host, tempo: five questions sort almost every case in this lesson."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pattern, setting, exposure, host, tempo','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','By setting',['lobar: pneumococcus','alcohol: Klebsiella','post-flu: S. aureus','water, low Na: Legionella'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','By exposure and host',['birds: psittacosis','farm births: Q fever','HIV ground-glass: PCP','neutropenia: Aspergillus'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','By tempo',['days: bacterial pneumonia','weeks: atypical, PCP','months, sweats, cavity: TB','miliary: failed containment'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'five questions sort almost every case')}</g>
</svg>`});

SC.push({title:'Summary: pneumonia and tuberculosis',steps:[
 "Line it up. Patterns: lobar consolidation marching through congestion, red and gray hepatization to resolution; patchy bronchopneumonia; and interstitial atypical disease. Organisms announce themselves by sputum and setting: rusty pneumococcus, currant jelly Klebsiella, post-influenza staphylococcus, Pseudomonas in cystic fibrosis and burns, Legionella from water.",
 "Exposures name the atypicals: Mycoplasma in the young with cold agglutinins, psittacosis from birds, Q fever from farm births. Aspiration drops anaerobes into the right lower lobe and digs abscesses. Immune failure invites Pneumocystis ground-glass, endemic fungi by geography, and Aspergillus as invader, fungus ball or allergen.",
 "Tuberculosis is containment and its failure: primary Ghon complex, latent persistence, apical reactivation with cavitation, miliary seeding, scrofula and Pott disease beyond the lung, all distorted by HIV. Immune tests remember exposure; acid-fast smear, nucleic acid testing and culture prove active disease."],
html:()=>TABLE('Pneumonia and TB at a glance',['Piece','Clue','Signature'],[
 ['Patterns','lobar; bronchopneumonia; interstitial','solid lobe; patches; dry cough',0],
 ['Lobar stages','congestion, red, gray, resolution','liver-like lobe, then clears',0],
 ['Classic bacteria','rusty; currant jelly; post-flu','pneumococcus; Klebsiella; S. aureus',1],
 ['Setting organisms','CF/burns; water; ventilator','Pseudomonas; Legionella; resistant flora',1],
 ['Atypical + aspiration','young; birds; farm; unconscious','Mycoplasma; psittaci; Coxiella; anaerobes',2],
 ['Fungi + TB','HIV; geography; apex cavity','PCP; endemic fungi; Aspergillus; TB',2]],
 'pattern, setting, exposure, host, tempo')});

const Q=[
 {
  "q": "Which sequence correctly orders the stages of lobar pneumonia?",
  "o": [
   "Red hepatization, congestion, resolution, gray hepatization",
   "Congestion, red hepatization, gray hepatization, resolution",
   "Gray hepatization, congestion, red hepatization, resolution",
   "Congestion, gray hepatization, resolution, red hepatization",
   "Resolution, congestion, red hepatization, gray hepatization"
  ],
  "a": 1,
  "w": "Congestion first, then red hepatization with red cells and neutrophils, gray hepatization as red cells break down, and resolution as macrophages clear the exudate."
 },
 {
  "q": "Rusty sputum with abrupt fever, rigors and lobar consolidation most suggests:",
  "o": [
   "Klebsiella pneumoniae",
   "Legionella pneumophila",
   "Streptococcus pneumoniae",
   "Mycoplasma pneumoniae",
   "Pneumocystis jirovecii"
  ],
  "a": 2,
  "w": "Pneumococcus is the classic lobar organism; alveolar red cells rust the sputum."
 },
 {
  "q": "Pneumonia with hyponatremia, diarrhoea and confusion after a hotel stay most suggests:",
  "o": [
   "Legionella pneumophila",
   "Staphylococcus aureus",
   "Chlamydia psittaci",
   "Coxiella burnetii",
   "Streptococcus pneumoniae"
  ],
  "a": 0,
  "w": "Legionella from warm water systems survives in macrophages and brings hyponatremia, gastrointestinal upset and confusion."
 },
 {
  "q": "A young adult with dry cough, interstitial infiltrates and cold agglutinins most likely has:",
  "o": [
   "Klebsiella pneumoniae",
   "Pseudomonas aeruginosa",
   "Aspergillus fumigatus",
   "Mycoplasma pneumoniae",
   "Mycobacterium tuberculosis"
  ],
  "a": 3,
  "w": "Mycoplasma has no cell wall, strikes the young in close quarters, and can cause cold agglutinin hemolysis."
 },
 {
  "q": "Aspiration pneumonia in an unconscious patient most characteristically involves:",
  "o": [
   "Left upper lobe with Legionella",
   "Right lower lobe with anaerobic mouth flora",
   "Both apices with tuberculosis",
   "Diffuse interstitium with Pneumocystis",
   "Right middle lobe with Mycoplasma"
  ],
  "a": 1,
  "w": "Gravity and the wider, more vertical right main bronchus deliver aspirated anaerobes to the right lower lobe, causing foul sputum and abscess."
 },
 {
  "q": "Bilateral perihilar ground-glass opacity with exertional hypoxia in advanced HIV most suggests:",
  "o": [
   "Invasive aspergillosis",
   "Coccidioidomycosis",
   "Pneumocystis jirovecii pneumonia",
   "Klebsiella pneumonia",
   "Miliary tuberculosis"
  ],
  "a": 2,
  "w": "PCP builds over weeks in low CD4 states with dry cough, ground-glass change and exertional desaturation."
 },
 {
  "q": "A mobile fungus ball inside an old tuberculous cavity, in an immunocompetent host, is:",
  "o": [
   "Invasive aspergillosis",
   "Allergic bronchopulmonary aspergillosis",
   "An aspergilloma",
   "Histoplasmosis",
   "A Ghon complex"
  ],
  "a": 2,
  "w": "An aspergilloma is a ball of hyphae growing in a pre-existing cavity; the problem is architecture, and it can bleed."
 },
 {
  "q": "The Ghon complex consists of:",
  "o": [
   "Apical cavity plus haemoptysis",
   "Subpleural caseating focus plus draining hilar nodes",
   "Miliary granulomas in liver and spleen",
   "Cervical nodes plus vertebral collapse",
   "Ground-glass opacity plus low CD4 count"
  ],
  "a": 1,
  "w": "Primary tuberculosis forms a subpleural Ghon focus with involved hilar nodes, healing by fibrosis and calcification."
 },
 {
  "q": "Reactivation tuberculosis favours the lung apices mainly because of:",
  "o": [
   "Lowest blood flow in the lung",
   "High oxygen tension",
   "Aspiration by gravity",
   "Cold agglutinins",
   "Biofilm on endotracheal tubes"
  ],
  "a": 1,
  "w": "Mycobacterium tuberculosis is aerobic, and high apical oxygen tension favours reactivation with cavitation."
 },
 {
  "q": "Which statement about PPD and IGRA testing is correct?",
  "o": [
   "A positive result proves active tuberculosis",
   "A negative result excludes tuberculosis in advanced HIV",
   "They detect immune memory and cannot separate latent from active disease",
   "IGRA cross-reacts strongly with BCG vaccination",
   "They replace culture for drug susceptibility"
  ],
  "a": 2,
  "w": "PPD and IGRA detect T-cell memory; neither distinguishes latent infection from active disease."
 }
];
const V=[
 {t:"Currant jelly sputum and a cavity",s:"A 56-year-old man with alcohol use disorder and diabetes presents with fever, cough and thick blood-streaked currant jelly sputum. Imaging shows right upper lobe consolidation with early cavitation and a bulging fissure.",q:"Most likely organism?",o:["Streptococcus pneumoniae","Klebsiella pneumoniae","Mycoplasma pneumoniae","Legionella pneumophila","Pneumocystis jirovecii"],a:1,w:["Pneumococcus gives rusty sputum and lobar consolidation, usually without this destructive upper lobe cavitation.","Alcohol use, diabetes, currant jelly sputum, upper lobe disease and cavitation define Klebsiella pneumoniae.","Mycoplasma affects the young with dry cough, interstitial infiltrates and cold agglutinins.","Legionella comes from warm water with hyponatremia and gastrointestinal upset.","PCP causes diffuse ground-glass disease in advanced HIV."]},
 {t:"Pneumonia after a cruise",s:"A 68-year-old woman develops high fever, dry cough, diarrhoea and confusion a week after a cruise. Sodium is low, imaging shows patchy consolidation, and several fellow passengers who used the ship hot tub are similarly ill.",q:"Most likely organism and source?",o:["Chlamydia psittaci from birds","Coxiella burnetii from farm births","Legionella pneumophila from warm water","Staphylococcus aureus after influenza","Aspergillus from an old cavity"],a:2,w:["Psittacosis follows bird exposure, not a shared hot tub.","Q fever follows farm animal birth products, with hepatitis.","Legionella lives in warm water systems; hyponatremia, gastrointestinal upset, confusion and a shared exposure fit.","Post-influenza staphylococcus is necrotizing and abscess-forming, without this water cluster.","An aspergilloma sits in a pre-existing cavity and mainly threatens haemoptysis."]},
 {t:"Ground glass in advanced HIV",s:"A 38-year-old man with untreated HIV and a CD4 count of 60 reports three weeks of dry cough and progressive breathlessness. Oxygen saturation falls sharply on walking. Imaging shows bilateral perihilar ground-glass opacity without consolidation or effusion.",q:"Most likely diagnosis?",o:["Lobar pneumococcal pneumonia","Pneumocystis jirovecii pneumonia","Aspiration lung abscess","Reactivation tuberculosis","Allergic bronchopulmonary aspergillosis"],a:1,w:["Pneumococcal disease is abrupt, lobar and productive of rusty sputum.","Weeks of dry cough, exertional hypoxia and diffuse ground-glass change at a CD4 count of 60 define PCP.","Aspiration gives foul sputum and a dependent-lobe cavity with an air-fluid level.","Reactivation TB cavitates at the apices with night sweats and weight loss; advanced HIV also distorts that pattern.","ABPA occurs in asthma or cystic fibrosis with mucus plugs, high IgE and central bronchiectasis."]},
 {t:"Night sweats and an apical cavity",s:"A 47-year-old man reports two months of cough, drenching night sweats, weight loss and streaks of blood in sputum. Imaging shows a thick-walled right apical cavity with surrounding infiltrate. He takes a tumour necrosis factor blocker for rheumatoid arthritis.",q:"Most likely diagnosis, and best confirmatory approach?",o:["Primary TB; PPD alone confirms it","Reactivation TB; sputum AFB smear, NAAT and culture","Miliary TB; IGRA alone confirms it","Klebsiella abscess; cold agglutinins confirm it","Aspergilloma; urinary antigen confirms it"],a:1,w:["Primary TB forms a Ghon complex; immune tests cannot prove active disease.","Apical cavitation with chronic constitutional symptoms under TNF blockade is reactivation TB; prove bacilli by smear, NAAT and culture.","Miliary TB is diffuse millet-seed seeding, and IGRA cannot distinguish latent from active disease.","Klebsiella favours alcohol use and diabetes with currant jelly sputum; cold agglutinins belong to Mycoplasma.","An aspergilloma is a fungus ball in an old cavity; urinary antigen testing is a Legionella tool."]}];
ANIM.lesson({slug:"pneumonia-and-tuberculosis",audio:1,les:["p-pneum","p-lunginf2"],title:"9.3 Pneumonia and tuberculosis",crumb:"Pathology · Respiratory",
 lede:"How pattern, setting, exposure, host and tempo name the organism — lobar versus bronchopneumonia versus interstitial disease and the four stages of lobar pneumonia; pneumococcus, Klebsiella, staphylococcus, Pseudomonas, Legionella and hospital flora; Mycoplasma, psittacosis and Q fever; aspiration abscess; Pneumocystis, endemic fungi and the three faces of Aspergillus — then tuberculosis from Ghon complex and latency through apical reactivation, miliary and extrapulmonary disease, HIV, and immune tests versus finding bacilli.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Patterns</td><td>Lobar: one lobe uniformly consolidated. Bronchopneumonia: patchy airway-centred foci, often bilateral lower lobes, extremes of age and debility. Interstitial/atypical: alveolar walls inflamed, dry cough, quiet chest, reticular or ground-glass imaging</td></tr>
<tr><td>Lobar stages</td><td>Congestion (fluid, bacteria, few neutrophils) → red hepatization (red cells, neutrophils, fibrin; liver-like) → gray hepatization (red cells broken down, fibrin and neutrophils) → resolution (macrophages clear exudate, architecture restored). Failure: organizing fibrosis, empyema, abscess</td></tr>
<tr><td>Classic bacteria</td><td>S. pneumoniae: abrupt fever, rigors, lobar consolidation, rusty sputum, capsule resists phagocytosis. Klebsiella: alcohol use/diabetes, currant jelly sputum, upper lobe cavitation and abscess. S. aureus: post-influenza necrotizing pneumonia, abscess, empyema</td></tr>
<tr><td>Setting organisms</td><td>Pseudomonas: cystic fibrosis, burns, neutropenia, ventilators, necrotizing and angioinvasive. Legionella: warm water, macrophage survival, hyponatremia, GI upset, confusion. Hospital/ventilator: resistant gram-negatives, Pseudomonas, Acinetobacter, MRSA; tube biofilm and microaspiration</td></tr>
<tr><td>Atypical organisms</td><td>Mycoplasma: young, close quarters, no cell wall, dry cough, cold agglutinins. Chlamydia psittaci: birds, headache, dry cough. Coxiella burnetii: farm animal birth products, Q fever with hepatitis and atypical pneumonia, serology</td></tr>
<tr><td>Aspiration and abscess</td><td>Failed consciousness or swallowing; anaerobic mouth flora, foul sputum; right lower lobe upright, posterior segments supine. Abscess causes: aspiration, necrotizing bacteria, septic emboli, obstructing tumour, TB, fungi; air-fluid level</td></tr>
<tr><td>Immunocompromised and fungi</td><td>PCP: advanced HIV, weeks of dry cough, bilateral perihilar ground-glass, exertional hypoxia. Histoplasmosis: bird/bat soil, Ohio-Mississippi valleys, macrophage yeast, granulomas. Coccidioidomycosis: desert southwest, valley fever, cavities, dissemination. Aspergillus: invasive angioinvasion in neutropenia; aspergilloma ball in old cavity; ABPA allergic disease in asthma/CF with high IgE and central bronchiectasis</td></tr>
<tr><td>Primary and latent TB</td><td>Inhaled bacilli survive in macrophages; subpleural Ghon focus plus hilar nodes = Ghon complex; heals with fibrosis and calcification. Latent TB: contained viable bacilli, well and not infectious, immune tests positive</td></tr>
<tr><td>Reactivation and spread</td><td>Weakened cell-mediated immunity (ageing, diabetes, steroids, TNF blockers, HIV): apical cavitation, night sweats, weight loss, haemoptysis, infectious sputum. Miliary TB: bloodstream millet-seed granulomas. Caseating granuloma: epithelioid macrophages, Langhans giant cells, lymphocyte rim, cheese-like necrosis</td></tr>
<tr><td>Extrapulmonary, HIV, diagnosis</td><td>Scrofula (cervical nodes), Pott disease (vertebral collapse), meninges, pleura, kidney. Advanced HIV: poor granulomas, no cavities, adenopathy, miliary and extrapulmonary disease. PPD/IGRA detect memory, cannot separate latent from active, false negatives in HIV; PPD cross-reacts with BCG. Prove active TB with AFB smear, NAAT (plus rifampin resistance) and culture</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Sputum and setting name the bug:</b> rusty = pneumococcus, currant jelly = Klebsiella, post-influenza = S. aureus, cystic fibrosis or burns = Pseudomonas, warm water with low sodium = Legionella.</div>
<div class="pearl"><b>Host decides the fungus:</b> advanced HIV ground-glass = PCP; neutropenia with vessel invasion, an old cavity with a ball, and an allergic airway are the three Aspergillus diseases; geography separates histoplasmosis from coccidioidomycosis.</div>
<div class="pearl"><b>TB is containment and its failure:</b> Ghon complex, latency, apical reactivation, miliary spread; immune tests remember exposure, but smear, NAAT and culture prove active disease.</div></div>`,quiz:Q,cases:V});
