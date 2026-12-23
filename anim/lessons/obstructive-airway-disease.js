/* Animated lesson: Obstructive airway disease — asthma, COPD and bronchiectasis (MedPath Pathology, respiratory). Original content. */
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
const AIRWAY=(x,y,r,lumen,wall='#e8a0a8')=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#fde8eb" stroke="#b3243a" stroke-width="3"/><circle r="${r*.72}" fill="${wall}"/><circle r="${lumen}" fill="#fff"/><path d="M${-lumen} 0 Q0 ${lumen*.7} ${lumen} 0" fill="none" stroke="#c9a45c" stroke-width="5" opacity=".7"/></g>`;

SC.push({title:'Obstructive versus restrictive physiology',steps:[
 "Start with physiology, because it sorts the whole chapter. In obstructive disease, air gets in far more easily than it gets out: narrowed airways or lost elastic recoil slow expiratory flow, so the forced expiratory volume in one second, F E V one, falls out of proportion to the forced vital capacity, and the F E V one to F V C ratio drops, classically below zero point seven.",
 "Because air is trapped behind narrowed airways, residual volume and total lung capacity rise: the chest hyperinflates. Asthma, chronic bronchitis, emphysema and bronchiectasis all live on this obstructive side, even though their pathology is very different.",
 "Restrictive disease is the mirror image: stiff lungs or a stiff chest wall cannot expand, so total lung capacity and vital capacity fall, while expiratory flow is relatively preserved and the F E V one to F V C ratio is normal or high. Low ratio means obstruction; low total lung capacity means restriction."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Obstruction traps air; restriction cannot expand','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fde8eb','#b3243a','Obstructive',['FEV1 falls most','FEV1/FVC ratio low','air trapping: RV up','TLC up, hyperinflation'],14)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Restrictive',['stiff lung or chest wall','TLC and FVC low','FEV1/FVC normal or high','flow relatively preserved'],14)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'low ratio = obstruction; low TLC = restriction')}</g>
</svg>`});

SC.push({title:'Asthma: reversible obstruction from twitchy airways',steps:[
 "Asthma is chronic airway inflammation with bronchial hyperresponsiveness: the airways overreact to stimuli that barely bother normal lungs. The result is episodic, largely reversible obstruction with wheeze, cough, chest tightness and breathlessness, often worse at night or in the early morning, with relatively normal breathing between attacks early on.",
 "Triggers are the provoking stimuli: inhaled allergens, viral infections, cold air, exercise, smoke, strong odours and occupational exposures. Atopic asthma, usually starting in childhood with eczema, hay fever and a family history, is driven by allergy. Non-atopic asthma, more often adult-onset, lacks that allergic background and is often triggered by infections or irritants.",
 "Between the labels sits the shared final pathway: inflamed, twitchy airways narrow through smooth muscle constriction, wall swelling and sticky mucus. Reversibility with bronchodilators, or variability over time, is what separates asthma physiology from the fixed obstruction of established C O P D."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Asthma: inflamed airways that overreact','t-h2','data-s="0"')}
<g data-s="0">${AIRWAY(200,205,92,34)}${T(200,330,'constriction, swelling, mucus','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(560,130,'triggers: allergens, viruses, cold air','#fff4d6','#7a5400',13)}${PILL(560,192,'exercise, smoke, occupational exposures','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(560,258,'atopic: childhood, eczema, hay fever','#e3ecf9','#1f4a8a',13)}${PILL(560,318,'non-atopic: adult, irritants, infection','#e6f4ea','#1f8a4c',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'episodic and largely reversible obstruction')}</g>
</svg>`});

SC.push({title:'The Th2 engine: IL-4, IL-5, IL-13, IgE and eosinophils',steps:[
 "In classic atopic asthma, inhaled allergen is presented to naive T cells that differentiate into T helper two cells. Their cytokines run the show. Interleukin four drives B cells to switch to making I g E; interleukin thirteen also promotes I g E, mucus production and airway hyperresponsiveness; interleukin five recruits, activates and prolongs the survival of eosinophils.",
 "Allergen-specific I g E arms mast cells in the airway wall. On re-exposure, allergen cross-links that I g E and mast cells degranulate within minutes: histamine, prostaglandin D two and leukotrienes C four, D four and E four constrict smooth muscle, dilate vessels, increase leak and stimulate mucus. That is the early-phase response.",
 "Hours later comes the late phase, dominated by recruited eosinophils and T helper two cells. Eosinophil major basic protein and eosinophilic cationic protein injure airway epithelium, expose nerve endings and amplify hyperresponsiveness, so the airway stays twitchy long after the allergen is gone."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Th2 cytokines arm IgE, mast cells, eosinophils','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Th2 cytokines',['IL-4: IgE class switch','IL-13: IgE, mucus, twitchiness','IL-5: eosinophils','recruit, activate, survive'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Early phase: minutes',['IgE-armed mast cells','histamine, PGD2','leukotrienes C4, D4, E4','constrict, leak, mucus'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Late phase: hours',['eosinophils arrive','major basic protein','epithelial injury','lasting hyperresponsiveness'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'IL-4 and IL-13 make IgE; IL-5 brings eosinophils')}</g>
</svg>`});

SC.push({title:'What the sputum and microscope show',steps:[
 "Asthmatic airways produce thick, tenacious mucus that can plug bronchi. Sputum may contain Curschmann spirals, which are whorled casts of mucus from small airways; Charcot-Leyden crystals, slender bipyramidal crystals built from eosinophil proteins; and Creola bodies, clumps of shed airway epithelial cells. Together they spell eosinophilic, mucus-plugged airways.",
 "Histology shows a thickened basement membrane, goblet cell hyperplasia, hypertrophied submucosal glands, hypertrophied smooth muscle and an inflammatory infiltrate rich in eosinophils. The epithelium is fragile and sheds, which both reflects injury and worsens hyperresponsiveness.",
 "None of these findings is needed to diagnose ordinary asthma, but they are favourite examination clues, and they make mechanistic sense: eosinophils leave crystals, shed epithelium leaves Creola bodies, and plugged small airways leave spiral mucus casts."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sputum clues from eosinophilic mucus','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Curschmann spirals',['whorled mucus casts','from small airways','thick tenacious sputum','mucus plugging'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Charcot-Leyden crystals',['bipyramidal crystals','from eosinophil proteins','marker of eosinophils','allergic inflammation'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Creola bodies + wall',['shed epithelial clumps','thick basement membrane','goblet hyperplasia','smooth muscle hypertrophy'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'spirals, crystals, Creola: eosinophilic asthma')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Low FEV1/FVC, high TLC and RV?','Obstructive disease with air trapping',"Checkpoint one. Pause and answer. First: spirometry shows a reduced F E V one to F V C ratio with raised total lung capacity and residual volume. Which pattern is this? The answer: obstructive disease with air trapping and hyperinflation, as in asthma or C O P D."],
 ['IL-5 does what in asthma?','Recruits and activates eosinophils',"Second: which T helper two cytokine recruits, activates and prolongs the survival of eosinophils, while interleukin four and thirteen drive I g E? The answer: interleukin five is the eosinophil cytokine."],
 ['Charcot-Leyden crystals come from?','Eosinophil proteins',"Third: bipyramidal Charcot-Leyden crystals in sputum come from which cell? The answer: eosinophils; the crystals are built from eosinophil proteins and mark eosinophilic airway inflammation."]]));

SC.push({title:'Aspirin-exacerbated disease, remodelling, status asthmaticus',steps:[
 "Aspirin-exacerbated respiratory disease combines asthma, chronic rhinosinusitis with nasal polyps, and respiratory reactions to aspirin and other non-steroidal anti-inflammatory drugs. Blocking cyclo-oxygenase one diverts arachidonic acid toward leukotriene production in already leukotriene-sensitive airways, so a painkiller can provoke severe bronchoconstriction.",
 "Over years, repeated inflammation remodels the airway wall: subepithelial fibrosis, smooth muscle hypertrophy and hyperplasia, goblet cell metaplasia, new blood vessels and gland enlargement. Remodelled airways narrow more easily and reverse less completely, blurring the line between long-standing asthma and fixed obstruction.",
 "At the extreme is status asthmaticus, a severe attack that does not respond to usual treatment and can be fatal. Beware the silent chest: when airflow is so poor that wheeze disappears, that is not improvement, it is near-total obstruction. Rising carbon dioxide, exhaustion and a quiet chest demand emergency escalation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Aspirin sensitivity, remodelling, silent chest','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Aspirin-exacerbated',['asthma + nasal polyps','chronic rhinosinusitis','NSAIDs block COX-1','leukotrienes surge'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Remodelling',['subepithelial fibrosis','muscle hypertrophy','goblet metaplasia','less reversible narrowing'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Status asthmaticus',['severe, unresponsive','silent chest = danger','rising CO2, exhaustion','emergency escalation'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'a quiet chest can mean almost no airflow')}</g>
</svg>`});

SC.push({title:'Chronic bronchitis: a clinical definition, a mucus gland disease',steps:[
 "Chronic bronchitis is defined clinically: a productive cough on most days for at least three months in each of two consecutive years, once other causes are excluded. It is one face of chronic obstructive pulmonary disease, usually from cigarette smoke, with air pollution and occupational dusts contributing.",
 "The pathology is mucus hypersecretion. Submucosal glands in the trachea and bronchi hypertrophy, and goblet cells increase in smaller airways where they are normally sparse, a goblet cell metaplasia. The Reid index measures gland thickness relative to bronchial wall thickness and rises above the normal of about zero point four.",
 "Mucus, inflamed walls, ciliary damage and small-airway fibrosis narrow the lumen and impair clearance, inviting repeated infection. Squamous metaplasia and dysplasia of the epithelium can follow chronic smoke exposure, linking chronic bronchitis to the same field that produces lung cancer."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Chronic bronchitis: cough defined, glands enlarged','t-h2','data-s="0"')}
<g data-s="0">${AIRWAY(200,205,92,44)}${T(200,330,'mucus glands hypertrophy, lumen narrows','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(560,130,'productive cough: 3 months, 2 years','#fff4d6','#7a5400',13)}${PILL(560,192,'usually cigarette smoke','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(560,258,'Reid index rises above ~0.4','#e3ecf9','#1f4a8a',13)}${PILL(560,318,'goblet metaplasia, ciliary damage','#e6f4ea','#1f8a4c',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'mucus hypersecretion narrows and infects airways')}</g>
</svg>`});

SC.push({title:'Emphysema: proteases digest the alveolar walls',steps:[
 "Emphysema is permanent enlargement of airspaces beyond the terminal bronchiole with destruction of alveolar walls, without obvious fibrosis. Loss of elastic recoil lets small airways collapse during expiration, trapping air, while loss of alveolar-capillary surface impairs gas exchange. It is the other great face of C O P D.",
 "The mechanism is a protease-antiprotease imbalance. Smoke recruits neutrophils and macrophages that release elastases and other proteases; oxidants in smoke also inactivate alpha-one antitrypsin, the main antiprotease shield. Unopposed proteases digest elastin and alveolar septa faster than they can be repaired.",
 "Centriacinar, also called centrilobular, emphysema is the smoking pattern: destruction centres on respiratory bronchioles, worst in the upper lobes, often alongside chronic bronchitis. Upper-lobe centriacinar disease in a smoker is the classic pairing to remember."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Emphysema: proteases outrun antiproteases','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Destroyed septa',['enlarged airspaces','beyond terminal bronchiole','lost elastic recoil','expiratory collapse'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Protease imbalance',['neutrophil elastase','macrophage proteases','smoke oxidants inactivate','alpha-1 antitrypsin'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Centriacinar pattern',['smoking-related','respiratory bronchioles','upper lobes worst','with chronic bronchitis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'centriacinar, upper lobe: think smoking')}</g>
</svg>`});

SC.push({title:'Emphysema patterns: panacinar, paraseptal, bullae',steps:[
 "Panacinar, or panlobular, emphysema destroys the whole acinus uniformly and favours the lower lobes. Its classic cause is alpha-one antitrypsin deficiency, where the missing antiprotease leaves the lung unshielded even without heavy smoking; the same protein misfolding injures the liver, so early lower-lobe emphysema plus liver disease should ring this bell.",
 "Paraseptal emphysema hugs the pleura and interlobular septa, often in the upper lobes of young adults. It can form subpleural blebs that rupture into a spontaneous pneumothorax, sometimes in someone with otherwise near-normal lungs.",
 "Large coalescent airspaces over about a centimetre are bullae; bullous emphysema can compress functioning lung and, like blebs, rupture. Pattern, lobe and age together point to cause: upper centriacinar for smoke, lower panacinar for alpha-one antitrypsin deficiency, paraseptal blebs for pneumothorax in the young."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Pattern and lobe point to the cause','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Panacinar: lower lobes',['whole acinus destroyed','alpha-1 antitrypsin lack','early onset emphysema','liver disease too'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Paraseptal: pleural edge',['beside septa and pleura','upper-lobe blebs','young adults','spontaneous pneumothorax'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Bullae',['large coalescent spaces','compress good lung','can rupture','pneumothorax risk'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'lower panacinar: check alpha-1 antitrypsin')}</g>
</svg>`});

SC.push({title:'COPD in the patient: stereotypes and cor pulmonale',steps:[
 "Chronic obstructive pulmonary disease combines chronic bronchitis and emphysema in varying proportions, producing progressive, largely irreversible airflow obstruction with breathlessness, chronic cough, sputum, wheeze and exacerbations triggered by infection. Hypoxemia develops, and in advanced disease carbon dioxide retention follows.",
 "Textbooks contrast the pink puffer, thin, barrel-chested, pursed-lip breathing, maintaining oxygen at the cost of effort, classically emphysema-predominant; with the blue bloater, cyanosed, oedematous, carbon dioxide retaining, classically bronchitis-predominant. Use them as caricatures only: most patients are mixtures, and the labels predict individual physiology poorly.",
 "Chronic hypoxemia constricts pulmonary vessels and remodels them, raising pulmonary artery pressure. The right ventricle hypertrophies and eventually fails: that is cor pulmonale, with raised jugular venous pressure, hepatic congestion and ankle oedema. In C O P D, the heart failure is usually right-sided and lung-driven."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'COPD: mixed disease, right heart at risk','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Pink puffer (caricature)',['thin, barrel chest','pursed-lip breathing','emphysema-predominant','oxygen maintained by effort'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Blue bloater (caricature)',['cyanosis, oedema','CO2 retention','bronchitis-predominant','most patients are mixed'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Cor pulmonale',['chronic hypoxemia','pulmonary hypertension','right ventricle fails','JVP up, ankle oedema'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'pink and blue are caricatures, not diagnoses')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Productive cough 3 months × 2 years?','Chronic bronchitis; Reid index up',"Checkpoint two. Pause and answer. First: productive cough most days for three months in two consecutive years, with hypertrophied submucosal glands. Name the disease and the index that rises. The answer: chronic bronchitis, with a Reid index above about zero point four."],
 ['Early lower-lobe panacinar emphysema?','Alpha-1 antitrypsin deficiency',"Second: a young non-smoker has panacinar emphysema worst in the lower lobes, plus liver disease. Which deficiency explains it? The answer: alpha-one antitrypsin deficiency, leaving proteases unopposed in lung and misfolded protein injuring liver."],
 ['COPD with JVP up and ankle oedema?','Cor pulmonale',"Third: advanced C O P D with raised jugular venous pressure, hepatic congestion and ankle oedema reflects which complication? The answer: cor pulmonale, right ventricular failure from hypoxemia-driven pulmonary hypertension."]]));

SC.push({title:'Bronchiectasis: permanently dilated, infected airways',steps:[
 "Bronchiectasis is permanent abnormal dilatation of bronchi and bronchioles from destruction of their walls, and it is also obstructive physiology. Dilated, flabby airways clear mucus badly, so secretions pool, bacteria colonise, neutrophilic inflammation destroys more wall, and the cycle repeats: a vicious cycle of infection and damage.",
 "Patients cough daily, often bringing up large volumes of purulent, sometimes foul sputum, with recurrent chest infections, breathlessness, wheeze and sometimes hemoptysis from hypertrophied bronchial arteries. Clubbing may appear. On imaging, dilated thick-walled bronchi that fail to taper give tram-track opacities, and a bronchus wider than its companion artery gives the signet-ring sign.",
 "Distribution is a clue to cause: diffuse disease suggests a systemic problem such as cystic fibrosis, ciliary dysfunction or immunodeficiency, while localised disease suggests obstruction, a foreign body, tumour or a past severe local infection."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bronchiectasis: dilated airways, pooled secretions','t-h2','data-s="0"')}
<g data-s="0">${AIRWAY(200,205,92,62)}${T(200,330,'wide lumen, damaged wall, retained mucus','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(560,130,'daily purulent sputum, infections','#fff4d6','#7a5400',13)}${PILL(560,192,'hemoptysis, clubbing possible','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(560,258,'tram-track and signet-ring signs','#e3ecf9','#1f4a8a',13)}${PILL(560,318,'diffuse = systemic; local = obstruction','#e6f4ea','#1f8a4c',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'infection destroys wall; damage invites infection')}</g>
</svg>`});

SC.push({title:'Bronchiectasis causes: CF, cilia, ABPA, immunity, blockage',steps:[
 "Work through the causes by mechanism. Cystic fibrosis thickens secretions until airways are damaged, classically upper-lobe predominant. Primary ciliary dyskinesia, including Kartagener syndrome with situs inversus, chronic sinusitis and bronchiectasis, fails to move mucus because cilia cannot beat properly; infertility can follow from immotile sperm tails.",
 "Allergic bronchopulmonary aspergillosis, an allergic reaction to Aspergillus colonising asthmatic or cystic fibrosis airways, produces central bronchiectasis with mucus plugging, fleeting infiltrates and very high I g E. Immunodeficiency, such as common variable immunodeficiency or I g A deficiency, lets recurrent bacterial infections scar the airways.",
 "Finally, local causes: an obstructing tumour or inhaled foreign body, and necrotising infections such as tuberculosis, measles or whooping cough in childhood. Cause determines distribution and treatment, so bronchiectasis is a pattern demanding a search, not a final diagnosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Bronchiectasis is a pattern: find the cause','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Thick mucus, bad cilia',['cystic fibrosis: upper lobes','primary ciliary dyskinesia','Kartagener: situs inversus','sinusitis, infertility'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Allergy and immunity',['ABPA: central airways','Aspergillus, very high IgE','immunodeficiency','recurrent bacterial infection'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Local damage',['tumour or foreign body','tuberculosis','measles, whooping cough','localised bronchiectasis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'diffuse systemic, central ABPA, local obstruction')}</g>
</svg>`});

SC.push({title:'Cystic fibrosis in brief: CFTR, salt, thick secretions',steps:[
 "Cystic fibrosis is an autosomal recessive disease of the C F T R chloride channel, most commonly the delta F five oh eight deletion, which misfolds the protein so it never reaches the cell surface. Defective chloride and water movement dehydrates secretions in airways, pancreas, gut, liver, sweat glands and the reproductive tract.",
 "In the lung, thick sticky mucus defeats ciliary clearance, so bacteria colonise early: Staphylococcus aureus and Haemophilus influenzae first, then mucoid Pseudomonas aeruginosa, the organism that comes to dominate and drive progressive bronchiectasis and respiratory failure. Salty sweat from defective sweat-duct chloride reabsorption is the basis of the sweat chloride test.",
 "Beyond the lung, pancreatic insufficiency causes maldigestion and poor growth, meconium ileus can obstruct the newborn gut, and most males have congenital absence of the vas deferens. Thick secretions everywhere, Pseudomonas in the lung: that is cystic fibrosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Cystic fibrosis: broken CFTR, dehydrated mucus','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','CFTR defect',['autosomal recessive','deltaF508 commonest','misfolded channel','chloride, water movement fails'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Lung sequence',['thick sticky mucus','S. aureus, H. influenzae','then mucoid Pseudomonas','bronchiectasis, failure'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Beyond the lung',['salty sweat: sweat test','pancreatic insufficiency','meconium ileus','absent vas deferens'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'thick secretions everywhere; Pseudomonas in lung')}</g>
</svg>`});

SC.push({title:'Complications and exacerbations across the group',steps:[
 "Each disease decompensates in its own way. Asthma attacks and C O P D exacerbations, often triggered by viral or bacterial infection, worsen obstruction, hypoxemia and, when ventilation fails, carbon dioxide retention with respiratory acidosis. A rising carbon dioxide in a tiring patient is a danger sign in both.",
 "Structural complications follow anatomy: bullae and blebs rupture into pneumothorax; bronchiectasis bleeds from hypertrophied bronchial arteries and seeds recurrent pneumonia; chronic hypoxemia from any of these diseases can end in pulmonary hypertension and cor pulmonale; and long-standing mucus stasis invites colonisation with Pseudomonas or Aspergillus.",
 "The shared examination thread is pattern recognition: reversible episodic wheeze for asthma, progressive fixed obstruction with hyperinflation for C O P D, daily purulent sputum with tram-track airways for bronchiectasis, and early diffuse disease with thick secretions for cystic fibrosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'How obstructive diseases decompensate','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Exacerbations',['infection-triggered','worse obstruction, hypoxia','CO2 retention, acidosis','tiring patient: danger'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Structural risks',['bullae rupture: pneumothorax','bronchiectasis hemoptysis','recurrent pneumonia','Pseudomonas, Aspergillus'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Pattern recognition',['asthma: reversible wheeze','COPD: fixed, hyperinflated','bronchiectasis: tram-tracks','CF: early, thick secretions'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'rising CO2 in a tiring patient means danger')}</g>
</svg>`});

SC.push({title:'Summary: obstructive airway disease',steps:[
 "Line it up. Obstruction means a low F E V one to F V C ratio with air trapping and raised residual volume and total lung capacity; restriction means low total lung capacity with a preserved ratio. Asthma adds hyperresponsiveness: T helper two cytokines, I g E, mast cells and eosinophils, with spirals, crystals and Creola bodies in sputum.",
 "C O P D pairs chronic bronchitis, defined by three months of productive cough in two years with a raised Reid index, and emphysema, protease-driven septal destruction: centriacinar upper-lobe disease from smoking, panacinar lower-lobe disease from alpha-one antitrypsin deficiency, paraseptal blebs that rupture. Pink puffer and blue bloater are caricatures; cor pulmonale is real.",
 "Bronchiectasis is permanently dilated, infected airways with tram-track imaging, caused by cystic fibrosis, ciliary dyskinesia, allergic bronchopulmonary aspergillosis, immunodeficiency, obstruction or past necrotising infection. Cystic fibrosis itself is defective C F T R, delta F five oh eight, thick secretions and mucoid Pseudomonas."],
html:()=>TABLE('Obstructive disease at a glance',['Disease','Core mechanism','Signature'],[
 ['Asthma','Th2, IgE, eosinophils, hyperresponsiveness','reversible wheeze; spirals, crystals, Creola',0],
 ['Chronic bronchitis','mucus gland hypertrophy, goblet metaplasia','3 months × 2 years cough; Reid index up',0],
 ['Emphysema','protease-antiprotease imbalance','centriacinar upper (smoke); panacinar lower (A1AT)',1],
 ['COPD overall','bronchitis + emphysema, fixed obstruction','hyperinflation, exacerbations, cor pulmonale',1],
 ['Bronchiectasis','wall destruction, infection vicious cycle','purulent sputum, tram-tracks, signet ring',2],
 ['Cystic fibrosis','CFTR deltaF508, thick secretions','upper-lobe bronchiectasis, Pseudomonas, salty sweat',2]],
 'low FEV1/FVC with air trapping unites them all')});

const Q=[
 {
  "q": "Which spirometry pattern defines obstructive lung disease?",
  "o": [
   "Reduced FEV1/FVC ratio with increased residual volume and total lung capacity",
   "Reduced total lung capacity with a high FEV1/FVC ratio",
   "Normal FEV1 with reduced diffusion only",
   "Increased FEV1/FVC ratio with reduced residual volume",
   "Isolated reduction in tidal volume"
  ],
  "a": 0,
  "w": "Obstruction slows expiratory flow, so FEV1 falls disproportionately, the ratio drops, and air trapping raises RV and TLC."
 },
 {
  "q": "In atopic asthma, interleukin-5 principally:",
  "o": [
   "Drives B-cell switching to IgE",
   "Recruits, activates and prolongs survival of eosinophils",
   "Cross-links IgE on mast cells",
   "Directly constricts bronchial smooth muscle",
   "Causes goblet cell metaplasia in chronic bronchitis"
  ],
  "a": 1,
  "w": "Correct: IL-5 is the eosinophil cytokine of Th2 inflammation."
 },
 {
  "q": "Charcot-Leyden crystals in sputum are derived from:",
  "o": [
   "Shed epithelial cells",
   "Whorled mucus casts",
   "Eosinophil proteins",
   "Neutrophil extracellular traps",
   "Aspergillus hyphae"
  ],
  "a": 2,
  "w": "Correct: these bipyramidal crystals are built from eosinophil proteins."
 },
 {
  "q": "Aspirin-exacerbated respiratory disease characteristically combines asthma with:",
  "o": [
   "Situs inversus and infertility",
   "Nasal polyps and chronic rhinosinusitis, reacting to NSAIDs",
   "Pancreatic insufficiency and salty sweat",
   "Upper-lobe centriacinar emphysema",
   "Central bronchiectasis and very high IgE"
  ],
  "a": 1,
  "w": "Correct: asthma, nasal polyps and NSAID reactions, via COX-1 blockade diverting to leukotrienes."
 },
 {
  "q": "A severe asthma attack in which wheeze disappears and the chest becomes silent most likely indicates:",
  "o": [
   "Resolution of bronchoconstriction",
   "Near-total airflow obstruction, a danger sign",
   "Pneumothorax as the only possibility",
   "Mucus plugging of one segment only",
   "Conversion to restrictive physiology"
  ],
  "a": 1,
  "w": "Correct: too little airflow to generate wheeze means critical obstruction."
 },
 {
  "q": "Chronic bronchitis is defined by:",
  "o": [
   "Permanent dilatation of bronchi with tram-track opacities",
   "Destruction of alveolar walls without fibrosis",
   "Productive cough most days for at least 3 months in 2 consecutive years",
   "Reversible bronchoconstriction with hyperresponsiveness",
   "A Reid index below 0.2"
  ],
  "a": 2,
  "w": "Correct: chronic bronchitis is a clinical definition based on chronic productive cough."
 },
 {
  "q": "Centriacinar emphysema, worst in the upper lobes, is most strongly associated with:",
  "o": [
   "Alpha-1 antitrypsin deficiency",
   "Cigarette smoking",
   "Primary ciliary dyskinesia",
   "Allergic bronchopulmonary aspergillosis",
   "Cystic fibrosis"
  ],
  "a": 1,
  "w": "Correct: smoking-related centriacinar emphysema centres on respiratory bronchioles in upper lobes."
 },
 {
  "q": "Early-onset panacinar emphysema of the lower lobes with liver disease suggests:",
  "o": [
   "Alpha-1 antitrypsin deficiency",
   "Kartagener syndrome",
   "Aspirin-exacerbated respiratory disease",
   "Nonbacterial thrombotic endocarditis",
   "Chronic bronchitis alone"
  ],
  "a": 0,
  "w": "Correct: missing antiprotease unshields the lung, and misfolded protein injures the liver."
 },
 {
  "q": "Tram-track opacities and daily large-volume purulent sputum indicate:",
  "o": [
   "Asthma",
   "Emphysema",
   "Bronchiectasis",
   "Restrictive fibrosis",
   "Pleural effusion"
  ],
  "a": 2,
  "w": "Correct: permanently dilated thick-walled bronchi produce tram-track and signet-ring signs."
 },
 {
  "q": "In cystic fibrosis, the organism that typically comes to dominate the lung and drive progressive bronchiectasis is:",
  "o": [
   "Streptococcus pneumoniae",
   "Mucoid Pseudomonas aeruginosa",
   "Mycobacterium tuberculosis",
   "Aspergillus fumigatus in all patients",
   "Haemophilus influenzae permanently"
  ],
  "a": 1,
  "w": "Correct: after early S. aureus and H. influenzae, mucoid Pseudomonas dominates."
 }
];
const V=[
 {t:"Childhood wheeze with eczema",s:"A 9-year-old boy with eczema and hay fever has recurrent night-time cough, wheeze and chest tightness triggered by house dust, cold air and viral colds. Between episodes he is well. Spirometry during symptoms shows a reduced FEV1/FVC ratio that normalises after a bronchodilator. Sputum contains eosinophils and bipyramidal crystals.",q:"Most likely diagnosis and mechanism?",o:["Atopic asthma: Th2 inflammation, IgE, mast cells and eosinophils","Chronic bronchitis with a raised Reid index","Panacinar emphysema from alpha-1 antitrypsin deficiency","Bronchiectasis from primary ciliary dyskinesia","Restrictive disease from chest wall stiffness"],a:0,w:["Episodic reversible obstruction, atopy, triggers and eosinophilic sputum with Charcot-Leyden crystals define atopic asthma.","Chronic bronchitis is chronic productive cough, usually smoking-related in adults.","Emphysema is fixed obstruction with septal destruction, not episodic reversible wheeze.","Bronchiectasis gives daily purulent sputum and tram-track airways.","Restriction lowers TLC with a preserved ratio; here obstruction reverses."]},
 {t:"Smoker with barrel chest",s:"A 66-year-old man with a 50 pack-year smoking history has progressive breathlessness, a barrel chest, pursed-lip breathing and weight loss. Spirometry shows a low FEV1/FVC ratio with increased total lung capacity and residual volume. Imaging shows upper-lobe centriacinar emphysema.",q:"Best explanation of his physiology?",o:["Restrictive disease with reduced total lung capacity","Obstructive disease with air trapping from loss of elastic recoil","Reversible asthma with normal lung volumes","Bronchiectasis with tram-track airways","Pleural disease limiting expansion"],a:1,w:["TLC and RV are increased, not reduced, so this is not restriction.","Correct: destroyed septa lose recoil, small airways collapse on expiration, and air is trapped.","Fixed obstruction with hyperinflation and emphysema is COPD, not reversible asthma.","No daily purulent sputum or tram-tracks are described.","Pleural restriction would lower volumes, not raise them."]},
 {t:"Young adult, lower-lobe emphysema",s:"A 34-year-old woman who has never smoked develops progressive dyspnoea. Imaging shows panacinar emphysema worst at the lung bases. Liver enzymes are mildly raised and her brother has similar lung disease.",q:"Most likely underlying cause?",o:["Cigarette smoke oxidants alone","Alpha-1 antitrypsin deficiency","Primary ciliary dyskinesia","Allergic bronchopulmonary aspergillosis","Aspirin-exacerbated respiratory disease"],a:1,w:["She has never smoked, and the lower-lobe panacinar pattern points elsewhere.","Correct: antiprotease deficiency unshields lower lobes and misfolded protein affects liver.","Ciliary dyskinesia causes bronchiectasis and sinusitis, not panacinar emphysema.","ABPA causes central bronchiectasis with very high IgE.","That combines asthma, nasal polyps and NSAID reactions."]},
 {t:"Daily purulent sputum and salty sweat",s:"A 19-year-old man has lifelong recurrent chest infections, daily purulent sputum, poor weight gain despite a good appetite, and upper-lobe bronchiectasis with tram-track opacities. Sputum grows mucoid Pseudomonas aeruginosa. Sweat chloride is markedly elevated.",q:"Most likely diagnosis?",o:["Kartagener syndrome","Common variable immunodeficiency","Cystic fibrosis from defective CFTR","Allergic bronchopulmonary aspergillosis","Chronic bronchitis from smoking"],a:2,w:["Kartagener adds situs inversus and sinusitis, without pancreatic insufficiency or salty sweat.","Immunodeficiency causes bronchiectasis but not salty sweat or maldigestion.","Correct: CFTR failure thickens secretions, causing bronchiectasis, Pseudomonas colonisation, pancreatic insufficiency and salty sweat.","ABPA gives central bronchiectasis and very high IgE, not elevated sweat chloride.","Smoking-related chronic bronchitis does not explain lifelong disease or sweat findings."]}];
ANIM.lesson({slug:"obstructive-airway-disease",audio:1,les:["p-uaw"],title:"9.1 Obstructive airway disease: asthma, COPD and bronchiectasis",crumb:"Pathology · Respiratory",
 lede:"How obstructive physiology — low FEV1/FVC ratio, air trapping, raised RV and TLC — unites diseases with very different pathology: Th2, IgE and eosinophil-driven asthma with hyperresponsiveness, aspirin-exacerbated disease, remodelling and the silent chest; chronic bronchitis defined by cough with a raised Reid index; protease-driven emphysema in its centriacinar, panacinar and paraseptal patterns; COPD caricatures and cor pulmonale; and bronchiectasis from cystic fibrosis, ciliary dyskinesia, ABPA, immunodeficiency and obstruction, tram-tracks included.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Physiology</td><td>Obstructive: FEV1 falls most, FEV1/FVC ratio low, air trapping with RV and TLC increased. Restrictive: TLC and FVC low, ratio normal or high</td></tr>
<tr><td>Asthma</td><td>Chronic inflammation plus bronchial hyperresponsiveness; episodic, largely reversible obstruction. Atopic (childhood, eczema, hay fever) versus non-atopic (adult, infection/irritants). Triggers: allergens, viruses, cold air, exercise, smoke, occupational exposures</td></tr>
<tr><td>Th2 mechanism</td><td>IL-4 and IL-13 drive IgE (IL-13 also mucus and hyperresponsiveness); IL-5 recruits/activates eosinophils. Early phase: IgE-armed mast cells release histamine, PGD2, leukotrienes C4/D4/E4. Late phase: eosinophil major basic protein injures epithelium</td></tr>
<tr><td>Sputum and wall</td><td>Curschmann spirals (mucus casts), Charcot-Leyden crystals (eosinophil proteins), Creola bodies (shed epithelium); thickened basement membrane, goblet hyperplasia, smooth muscle hypertrophy</td></tr>
<tr><td>Aspirin, remodelling, status</td><td>Aspirin-exacerbated: asthma + nasal polyps + chronic rhinosinusitis, NSAID COX-1 blockade diverting to leukotrienes. Remodelling: fibrosis, muscle hypertrophy, goblet metaplasia, less reversible. Status asthmaticus: silent chest means near-total obstruction, not improvement</td></tr>
<tr><td>Chronic bronchitis</td><td>Productive cough most days ≥3 months in 2 consecutive years; submucosal gland hypertrophy (Reid index &gt;~0.4), goblet cell metaplasia, ciliary damage, squamous metaplasia</td></tr>
<tr><td>Emphysema</td><td>Permanent airspace enlargement beyond terminal bronchiole with septal destruction; protease-antiprotease imbalance. Centriacinar upper-lobe = smoking; panacinar lower-lobe = alpha-1 antitrypsin deficiency (plus liver disease); paraseptal blebs rupture into pneumothorax; bullae compress lung</td></tr>
<tr><td>COPD and heart</td><td>Bronchitis + emphysema, progressive largely irreversible obstruction, exacerbations, hypoxemia, CO2 retention. Pink puffer/blue bloater are caricatures; most patients mixed. Chronic hypoxemia → pulmonary hypertension → cor pulmonale</td></tr>
<tr><td>Bronchiectasis</td><td>Permanent bronchial dilatation, infection–damage vicious cycle, daily purulent sputum, hemoptysis, clubbing; tram-track and signet-ring signs. Causes: CF (upper lobes), primary ciliary dyskinesia/Kartagener, ABPA (central, very high IgE), immunodeficiency, obstruction, past necrotising infection</td></tr>
<tr><td>Cystic fibrosis</td><td>Autosomal recessive CFTR defect, deltaF508 commonest; thick dehydrated secretions; S. aureus/H. influenzae then mucoid Pseudomonas; salty sweat, pancreatic insufficiency, meconium ileus, absent vas deferens</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Ratio versus volume:</b> low FEV1/FVC with raised RV/TLC is obstruction with air trapping; low TLC with a preserved ratio is restriction.</div>
<div class="pearl"><b>Lobe names the cause:</b> upper-lobe centriacinar emphysema is smoking, lower-lobe panacinar is alpha-1 antitrypsin deficiency, upper-lobe bronchiectasis is cystic fibrosis, central bronchiectasis is ABPA.</div>
<div class="pearl"><b>Quiet can be lethal:</b> a silent chest in status asthmaticus and rising CO2 in a tiring COPD patient both mean failing ventilation, not recovery.</div></div>`,quiz:Q,cases:V});
