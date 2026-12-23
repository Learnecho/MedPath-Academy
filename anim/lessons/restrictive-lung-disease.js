/* Animated lesson: Restrictive lung disease — fibrosis, sarcoid and pneumoconioses (MedPath Pathology, respiratory). Original content. */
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
const LUNGS=(x,y,c='#f3b8c6',dots='')=>`<g transform="translate(${x} ${y})"><path d="M-18 -95 L-18 -30 Q-95 -55 -105 20 Q-112 95 -45 100 Q-15 102 -14 55 L-14 -95 Z" fill="${c}" stroke="#b3243a" stroke-width="3"/><path d="M18 -95 L18 -30 Q95 -55 105 20 Q112 95 45 100 Q15 102 14 55 L14 -95 Z" fill="${c}" stroke="#b3243a" stroke-width="3"/><rect x="-9" y="-120" width="18" height="55" rx="8" fill="#e3ecf9" stroke="#1f4a8a" stroke-width="2"/>${dots}</g>`;
const DOTS=(pts,c,r=7)=>pts.map(([a,b])=>`<circle cx="${a}" cy="${b}" r="${r}" fill="${c}" opacity=".85"/>`).join('');

SC.push({title:'Restrictive physiology: stiff, small lungs',steps:[
 "Restrictive lung disease means the lungs cannot expand fully. Scarred, infiltrated or compressed parenchyma becomes stiff, compliance falls, and every breath costs more work. Patients breathe fast and shallow, complain of exertional dyspnea and a dry cough, and may desaturate with exercise long before resting oxygen falls.",
 "Spirometry shows the pattern: total lung capacity is reduced, which is the defining measurement, and forced vital capacity falls with it. Because airways themselves are open, F E V one falls in proportion, so the F E V one to F V C ratio stays normal or even rises, the opposite of obstruction.",
 "Gas transfer suffers too. A thickened, scarred alveolar-capillary membrane and lost capillary bed reduce D L C O, the diffusing capacity for carbon monoxide. So remember the triad: low total lung capacity, preserved ratio, low D L C O. Then ask which disease stiffened the lung."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Stiff lungs: small volumes, open airways','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215)}${T(205,345,'low compliance, fast shallow breaths','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'TLC down, FVC down','#fff4d6','#7a5400',13)}${PILL(565,205,'FEV1/FVC normal or high','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'DLCO down: thick scarred membrane','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'low TLC + preserved ratio + low DLCO')}</g>
</svg>`});

SC.push({title:'Idiopathic pulmonary fibrosis: the UIP pattern',steps:[
 "Idiopathic pulmonary fibrosis is the prototype chronic fibrosing disease, typically in older adults, more often men and former smokers. Its histologic pattern is usual interstitial pneumonia, or U I P: patchy fibrosis that is worst under the pleura and at the lung bases, with normal lung sitting beside scar.",
 "Microscopy shows temporal heterogeneity, old dense collagen next to fresh injury. The active edge carries fibroblastic foci, small domes of proliferating fibroblasts and myofibroblasts laying down new matrix. Repeated alveolar epithelial injury with aberrant repair, not ongoing inflammation, drives the disease, which is why steroids fail.",
 "On high-resolution C T the signature is subpleural, basal-predominant reticulation with traction bronchiectasis and honeycombing, clustered cystic lucencies stacked at the pleural surface. Honeycombing means end-stage remodeled lung. Upper-lobe predominance or ground glass should make you think of something else."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'IPF: basal, subpleural honeycombing','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215,'#f3b8c6',DOTS([[-78,72],[-55,85],[-88,48],[78,72],[55,85],[88,48]],'#8a2a3a',9))}${T(205,345,'worst at bases, under the pleura','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'UIP: patchy, temporal heterogeneity','#fff4d6','#7a5400',13)}${PILL(565,205,'fibroblastic foci at the active edge','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'honeycombing + traction bronchiectasis','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'basal subpleural scar + fibroblastic foci = UIP')}</g>
</svg>`});

SC.push({title:'IPF at the bedside: clubbing and velcro crackles',steps:[
 "The examination whispers the diagnosis. Fine end-inspiratory crackles at both bases sound like Velcro being pulled apart, and finger clubbing is common. Dyspnea and dry cough progress over years, pulmonary function shows restriction with falling D L C O, and there is no exposure, drug or autoimmune story to explain it.",
 "The course is relentless: median survival is only a few years without treatment, punctuated by acute exacerbations, sudden worsening with new ground-glass opacities and hypoxemia that carry high mortality. Pulmonary hypertension and right heart failure arrive late, and lung cancer risk is increased in the scarred lung.",
 "Antifibrotic drugs, pirfenidone and nintedanib, slow the decline in forced vital capacity but do not reverse scar. Oxygen, pulmonary rehabilitation, vaccination and early transplant referral matter. The exam pearls stay simple: older patient, clubbing, velcro crackles, basal honeycombing, think idiopathic pulmonary fibrosis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Clubbing plus velcro crackles: think IPF','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Bedside clues',['older adult, ex-smoker','progressive dyspnea','dry cough, clubbing','fine basal velcro crackles'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Course',['relentless progression','acute exacerbations','pulmonary hypertension','raised lung cancer risk'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Treatment pointers',['pirfenidone, nintedanib','slow FVC decline only','oxygen, rehabilitation','early transplant referral'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'steroids do not help IPF; antifibrotics slow it')}</g>
</svg>`});

SC.push({title:'Sarcoidosis: noncaseating granulomas everywhere',steps:[
 "Sarcoidosis is a multisystem granulomatous disease of unknown cause, likely an exaggerated T-cell response to an inhaled antigen in a susceptible host. Its hallmark is the tight, well-formed noncaseating granuloma: epithelioid macrophages and multinucleated giant cells without the cheesy necrosis of tuberculosis.",
 "The lungs and intrathoracic nodes dominate. Bilateral hilar and mediastinal lymphadenopathy with perilymphatic nodules tracking along bronchi, vessels and fissures is classic, often upper and mid lung. Fibrosis in advanced stages distorts architecture and can mimic other interstitial diseases.",
 "But sarcoid is a whole-body disease: skin plaques and lupus pernio, uveitis, parotid swelling, cranial nerve palsies, cardiac conduction disease and arrhythmia, and hypercalcemia. Biopsy showing noncaseating granulomas still demands exclusion of infection and other granulomatous causes before the label sticks."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sarcoid: tight noncaseating granulomas','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215,'#f3b8c6',DOTS([[-30,-10],[-42,25],[30,-10],[42,25],[-25,55],[25,55]],'#7a5400',10))}${T(205,345,'bilateral hilar nodes, perilymphatic nodules','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'noncaseating: no cheesy necrosis','#fff4d6','#7a5400',13)}${PILL(565,205,'upper and mid lung, along lymphatics','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'skin, eye, heart, nerve, calcium','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'exclude TB and fungi before calling it sarcoid')}</g>
</svg>`});

SC.push({title:'Sarcoid clues: ACE, calcium, Löfgren, inclusions',steps:[
 "Granuloma macrophages make angiotensin-converting enzyme, so serum A C E is often raised, supportive but neither sensitive nor specific. The same macrophages express one-alpha hydroxylase outside normal parathyroid control, converting vitamin D to its active form and causing hypercalcemia and hypercalciuria with suppressed P T H.",
 "Acute sarcoid has a named presentation: Lofgren syndrome, the triad of erythema nodosum, bilateral hilar lymphadenopathy and migratory polyarthritis, often with fever. It carries a good prognosis. Erythema nodosum itself, tender red shin nodules, is a reactive panniculitis, not a granuloma of the skin.",
 "Inside giant cells, pathologists find Schaumann bodies, laminated calcified concretions, and asteroid bodies, star-shaped inclusions. They are suggestive, not diagnostic. Add uveitis, which can threaten vision, and cardiac sarcoid with heart block, and you see why every sarcoid patient needs eye and heart screening."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'ACE up, calcium up, eyes and shins involved','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','From the granuloma',['ACE raised (nonspecific)','1-alpha hydroxylase active','vitamin D overproduced','hypercalcemia, low PTH'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Löfgren syndrome',['erythema nodosum','bilateral hilar nodes','migratory polyarthritis','good prognosis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Inclusions and organs',['Schaumann bodies','asteroid bodies','uveitis: screen eyes','cardiac: heart block'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'macrophage vitamin D activation raises calcium')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['Low TLC, FEV1/FVC preserved, DLCO low?','Restrictive physiology',"Checkpoint one. Pause and answer. First: total lung capacity is reduced, the F E V one to F V C ratio is normal or high, and D L C O is low. What physiology is this? The answer: restrictive physiology, stiff small lungs with open airways and impaired gas transfer."],
 ['Basal honeycombing, clubbing, velcro crackles?','IPF with UIP pattern',"Second: an older ex-smoker has clubbing, fine basal velcro crackles and subpleural basal honeycombing with fibroblastic foci on biopsy. Diagnosis? The answer: idiopathic pulmonary fibrosis, the usual interstitial pneumonia pattern."],
 ['Hilar nodes, erythema nodosum, hypercalcemia?','Sarcoidosis; macrophage 1-alpha hydroxylase',"Third: bilateral hilar lymphadenopathy, tender shin nodules and hypercalcemia with suppressed P T H. What disease, and why the calcium? The answer: sarcoidosis; granuloma macrophages activate vitamin D through one-alpha hydroxylase."]]));

SC.push({title:'Hypersensitivity pneumonitis: the exposure that breathes',steps:[
 "Hypersensitivity pneumonitis, or extrinsic allergic alveolitis, is an immune reaction to inhaled organic antigens: moldy hay in farmer lung, bird proteins in pigeon fancier lung, hot-tub mycobacteria and many more. It blends type three immune complex and type four T-cell mechanisms against antigen deposited in small airways and alveoli.",
 "Acute episodes strike four to eight hours after heavy exposure with fever, chills, cough and dyspnea, then settle over days. Imaging favors the upper and mid lungs with ground-glass opacities, poorly defined centrilobular nodules and mosaic air trapping. Bronchoalveolar lavage is rich in lymphocytes.",
 "The decisive clue is the calendar: symptoms improve away from the exposure, on weekends or holidays, and recur on return. Repeated exposure drives chronic fibrotic disease that can be irreversible, so identifying and removing the antigen is the treatment that matters most, with steroids for severe inflammation."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Better away from exposure: hypersensitivity','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215,'#f3b8c6',DOTS([[-55,-35],[-35,-15],[55,-35],[35,-15],[-65,5],[65,5]],'#1f4a8a',8))}${T(205,345,'upper and mid lung, ground glass','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'farmer lung, bird fancier lung','#fff4d6','#7a5400',13)}${PILL(565,205,'type III + type IV immune injury','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'improves away, recurs on return','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'remove the antigen before fibrosis sets in')}</g>
</svg>`});

SC.push({title:'Coal worker pneumoconiosis and Caplan syndrome',steps:[
 "Pneumoconioses are lung diseases from inhaled inorganic dusts, and geography within the lung is the great sorting tool. Coal worker pneumoconiosis follows years underground: carbon-laden macrophages form coal macules and nodules, again favoring the upper lobes, with focal emphysema beside them.",
 "Simple disease may cause little impairment, but progressive massive fibrosis conglomerates nodules into large black masses that destroy architecture, restrict volumes and cause respiratory failure. Smoking adds obstructive damage on top, so miners often have mixed physiology.",
 "When coal dust disease meets rheumatoid arthritis, nodules can appear rapidly in the lungs: Caplan syndrome, rheumatoid pneumoconiosis. The same rheumatoid nodules in lung parenchyma occur without dust too, but the dust-plus-rheumatoid combination, with large peripheral nodules, is the named association to recall."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Coal: upper-lobe macules, black masses','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215,'#e8e2ea',DOTS([[-55,-35],[-38,-12],[55,-35],[38,-12],[-62,8],[62,8]],'#333333',9))}${T(205,345,'upper lobes, carbon-laden macrophages','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'progressive massive fibrosis','#fff4d6','#7a5400',13)}${PILL(565,205,'focal emphysema beside macules','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'Caplan: coal dust + rheumatoid arthritis','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'coal + rheumatoid nodules = Caplan syndrome')}</g>
</svg>`});

SC.push({title:'Silicosis: eggshell nodes and tuberculosis risk',steps:[
 "Silicosis comes from inhaled silica dust: sandblasting, mining, quarrying, stone cutting and foundry work. Silica is directly toxic to macrophages, which die and release the particles again, driving nodular fibrosis. Like coal, it favors the upper lobes with small well-defined nodules.",
 "Its radiologic signature is eggshell calcification, thin rims of calcium around hilar lymph nodes, alongside upper-lobe nodules that can conglomerate into progressive massive fibrosis. Acute silicosis after intense exposure instead fills alveoli with proteinaceous material, resembling alveolar proteinosis.",
 "Silica cripples macrophage killing of mycobacteria, so silicosis markedly raises the risk of tuberculosis, and active T B must be excluded whenever a silicotic patient deteriorates. There is no cure; dust control, smoking cessation, T B vigilance and transplant in end-stage disease are the tools."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Silica: upper lobes, eggshell nodes, TB risk','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215,'#e8e2ea',DOTS([[-55,-35],[-38,-12],[55,-35],[38,-12]],'#7a5400',9))}${T(205,345,'sandblasting, mining, stone cutting','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'eggshell calcification of hilar nodes','#fff4d6','#7a5400',13)}${PILL(565,205,'silica kills macrophages, again and again','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'impaired killing: tuberculosis risk up','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'eggshell nodes + upper-lobe nodules = silicosis')}</g>
</svg>`});

SC.push({title:'Asbestosis: lower lobes, plaques and two cancers',steps:[
 "Asbestos breaks the upper-lobe rule. Inhaled fibers from insulation, shipyards, roofing and brake work deposit in the lower lobes and pleura, causing subpleural basal fibrosis, asbestosis, that can mimic idiopathic pulmonary fibrosis. Calcified pleural plaques on the diaphragm and chest wall are the exposure fingerprint.",
 "Macrophages coat long fibers with iron and protein, forming ferruginous bodies, golden-brown beaded rods with clubbed ends, visible in tissue and sputum. Pleural effusions, diffuse pleural thickening and rounded atelectasis are benign asbestos companions, but malignancy is the feared one.",
 "Asbestos causes mesothelioma of pleura or peritoneum, a cancer smoking does not cause, and bronchogenic carcinoma, where asbestos and smoking multiply each other synergistically. So the triad is lower-lobe fibrosis, pleural plaques and ferruginous bodies, with mesothelioma and lung cancer as the lethal associations."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Asbestos: lower lobes and pleura','t-h2','data-s="0"')}
<g data-s="0">${LUNGS(205,215,'#f3b8c6',DOTS([[-78,72],[-55,85],[78,72],[55,85]],'#8a2a3a',9))}${T(205,345,'basal fibrosis, calcified pleural plaques','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(565,140,'ferruginous bodies: iron-coated fibers','#fff4d6','#7a5400',13)}${PILL(565,205,'shipyard, insulation, roofing, brakes','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(565,275,'mesothelioma + bronchogenic carcinoma','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'smoking multiplies asbestos lung cancer risk')}</g>
</svg>`});

SC.push({title:'Berylliosis and the pneumoconiosis map',steps:[
 "Beryllium, used in aerospace, electronics and nuclear work, causes chronic beryllium disease, a granulomatous reaction that closely mimics sarcoidosis, with noncaseating granulomas, hilar nodes and upper-lobe disease. A beryllium lymphocyte proliferation test and the exposure history separate it from sarcoid.",
 "Now draw the map. Upper lobes: coal, silica, beryllium, hypersensitivity pneumonitis and sarcoidosis. Lower lobes: asbestosis and idiopathic pulmonary fibrosis, plus connective tissue disease and many drug injuries. Lobe geography plus exposure history solves most pneumoconiosis questions before biopsy.",
 "Each dust also carries a partner fact: coal with Caplan syndrome, silica with eggshell nodes and tuberculosis, asbestos with pleural plaques, ferruginous bodies, mesothelioma and smoking-synergistic lung cancer, beryllium with sarcoid-like granulomas. Learn the pairs and the map together."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'The lobe map sorts the dusts','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fff4d6','#7a5400','Upper lobes',['coal worker disease','silicosis, berylliosis','hypersensitivity pneumonitis','sarcoidosis'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Lower lobes',['asbestosis','idiopathic pulmonary fibrosis','connective tissue disease','many drug injuries'],13)}</g>
<g data-s="2" class="pop tb">${BAR(90,350,620,'berylliosis mimics sarcoid: ask about the job')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Eggshell hilar calcification, sandblaster?','Silicosis, with TB risk',"Checkpoint two. Pause and answer. First: a sandblaster has upper-lobe nodules and eggshell calcification of hilar nodes. Diagnosis and key risk? The answer: silicosis, with markedly increased tuberculosis risk from crippled macrophages."],
 ['Pleural plaques, ferruginous bodies, basal fibrosis?','Asbestosis; mesothelioma risk',"Second: calcified pleural plaques, iron-coated ferruginous bodies and lower-lobe fibrosis in a former shipyard worker. Diagnosis? The answer: asbestosis, carrying mesothelioma and bronchogenic carcinoma risk, the latter multiplied by smoking."],
 ['Dyspnea improves on holiday, worse at the farm?','Hypersensitivity pneumonitis',"Third: recurrent fever and dyspnea hours after handling moldy hay, improving away from the farm. Diagnosis? The answer: hypersensitivity pneumonitis, farmer lung, a type three and type four immune reaction to inhaled organic antigen."]]));

SC.push({title:'Connective tissue disease lung: RA and scleroderma',steps:[
 "Autoimmune disease scars lungs too. Rheumatoid arthritis causes interstitial lung disease, often a U I P pattern like idiopathic pulmonary fibrosis, plus pleural effusions with very low glucose, rheumatoid nodules, and Caplan syndrome when coal dust is added. Methotrexate treatment can itself injure the lung, a diagnostic trap.",
 "Systemic sclerosis, scleroderma, classically causes nonspecific interstitial pneumonia, N S I P: uniform, temporally homogeneous inflammation and fibrosis, ground glass with basal reticulation but little honeycombing, quite unlike patchy U I P. Pulmonary arterial hypertension is the other great scleroderma lung threat, especially in limited disease.",
 "Other connective tissue diseases join in: lupus pleuritis and shrinking lung, polymyositis and antisynthetase syndrome with rapidly progressive interstitial disease, Sjogren lymphocytic patterns. When interstitial disease arrives with Raynaud, rash, arthritis or myositis, hunt the systemic autoimmune cause."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'RA scars like UIP; scleroderma like NSIP','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Rheumatoid arthritis',['UIP-pattern ILD','pleural effusion, low glucose','rheumatoid nodules','Caplan with coal dust'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Systemic sclerosis',['NSIP: uniform fibrosis','basal ground glass','little honeycombing','pulmonary hypertension'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Also consider',['lupus pleuritis','antisynthetase syndrome','Sjogren patterns','Raynaud, rash, myositis'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'NSIP uniform; UIP patchy with honeycombing')}</g>
</svg>`});

SC.push({title:'Drug-induced lung injury: the usual suspects',steps:[
 "Always read the drug chart. Amiodarone causes a dose-related interstitial pneumonitis and fibrosis, with foamy macrophages and lamellar inclusions; check thyroid and liver too, and remember its long half-life. Bleomycin causes dose-dependent fibrosis, worsened by high inspired oxygen and renal impairment.",
 "Nitrofurantoin injures lungs two ways: acute eosinophilic pneumonitis within weeks, and chronic fibrosis after years of prophylaxis. Methotrexate causes an unpredictable hypersensitivity pneumonitis with ground glass and eosinophils, distinct from rheumatoid lung disease itself, and it usually reverses when the drug stops.",
 "The pattern across drugs is the same discipline: new dyspnea and infiltrates in a patient on a known culprit means stop and reassess before labeling idiopathic disease. Many drug injuries improve after withdrawal, with steroids for significant inflammation, while established fibrosis may not."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Read the drug chart before calling it idiopathic','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Amiodarone, bleomycin',['amiodarone: foamy cells','lamellar inclusions','bleomycin: dose-related','worse with high oxygen'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Nitrofurantoin',['acute eosinophilic','pneumonitis in weeks','chronic fibrosis','after years of use'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Methotrexate',['hypersensitivity pattern','ground glass, eosinophils','unpredictable timing','usually reversible'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'stop the culprit drug; fibrosis may stay')}</g>
</svg>`});

SC.push({title:'ARDS pointer: acute restriction versus chronic scar',steps:[
 "Not all restriction is chronic. Acute respiratory distress syndrome is acute diffuse alveolar damage: within a week of sepsis, pneumonia, aspiration, trauma or pancreatitis, protein-rich edema floods alveoli, hyaline membranes line them, compliance crashes and hypoxemia resists oxygen. It is restriction at emergency speed.",
 "Contrast the clocks. Chronic interstitial diseases evolve over months to years with reticulation, traction bronchiectasis and honeycombing. A R D S evolves over days with bilateral opacities, no cardiogenic edema to explain them, and a trigger in the story. Survivors may heal or progress to fibrosis.",
 "The working approach to any stiff lung is therefore: confirm restriction with volumes and D L C O, map the pattern and lobe geography on high-resolution C T, then interrogate exposures, drugs, autoimmune features and family history. Distribution plus story usually names the disease; biopsy settles the rest."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Days with a trigger: ARDS; years: scar','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(40,84,340,230,'#fde8eb','#b3243a','ARDS: acute',['diffuse alveolar damage','hyaline membranes, edema','sepsis, aspiration, trauma','refractory hypoxemia'],13)}</g>
<g data-s="1" class="up">${CARD(420,84,340,230,'#e3ecf9','#1f4a8a','Chronic ILD',['months to years','reticulation, honeycombing','traction bronchiectasis','exposure, drug, autoimmune'],13)}</g>
<g data-s="2" class="pop tb">${BAR(90,350,620,'volumes + DLCO, HRCT map, exposure story')}</g>
</svg>`});

SC.push({title:'Summary: restrictive lung disease',steps:[
 "Line it up. Restriction means low total lung capacity, a normal or high F E V one to F V C ratio, and low D L C O. Idiopathic pulmonary fibrosis is basal subpleural U I P with honeycombing, fibroblastic foci, clubbing and velcro crackles, slowed but not reversed by antifibrotics.",
 "Granulomas split by story: sarcoidosis with bilateral hilar nodes, noncaseating granulomas, raised A C E, macrophage-driven hypercalcemia, Lofgren syndrome, erythema nodosum, uveitis and Schaumann or asteroid bodies; berylliosis mimicking it from the workplace; hypersensitivity pneumonitis improving away from organic antigen.",
 "Dusts obey the lobe map: coal and silica upper, asbestos lower. Caplan pairs coal with rheumatoid disease, eggshell nodes and tuberculosis mark silica, plaques, ferruginous bodies, mesothelioma and smoking-synergistic cancer mark asbestos. Add rheumatoid and scleroderma patterns, culprit drugs, and A R D S as the acute face of restriction."],
html:()=>TABLE('Restrictive disease at a glance',['Disease','Geography / pattern','Signature'],[
 ['IPF (UIP)','basal, subpleural','honeycombing, fibroblastic foci, clubbing',0],
 ['Sarcoidosis','hilar nodes, perilymphatic','noncaseating granulomas, ACE, calcium up',0],
 ['Hypersensitivity','upper/mid, ground glass','better away from antigen, farmer lung',1],
 ['Coal / silica','upper lobes','Caplan; eggshell nodes, TB risk',1],
 ['Asbestosis','lower lobes, pleura','plaques, ferruginous bodies, mesothelioma',2],
 ['CTD / drugs / ARDS','NSIP or UIP; diffuse acute','scleroderma NSIP; amiodarone; hyaline membranes',2]],
 'low TLC, preserved ratio, low DLCO — then map the pattern')});

const Q=[
 {
  "q": "Restrictive physiology is defined by:",
  "o": [
   "Reduced total lung capacity with normal or high FEV1/FVC ratio",
   "Reduced FEV1/FVC ratio with air trapping",
   "Increased total lung capacity",
   "Normal diffusing capacity in all cases",
   "Isolated reduction in peak flow"
  ],
  "a": 0,
  "e": "Restriction means stiff, small lungs: TLC and FVC fall, FEV1 falls proportionally so the ratio is preserved or high, and DLCO usually falls.",
  "w": "Restriction means stiff, small lungs: TLC and FVC fall, FEV1 falls proportionally so the ratio is preserved or high, and DLCO usually falls."
 },
 {
  "q": "Usual interstitial pneumonia in idiopathic pulmonary fibrosis shows:",
  "o": [
   "Subpleural basal fibrosis with honeycombing and fibroblastic foci",
   "Uniform temporally homogeneous inflammation",
   "Noncaseating granulomas along lymphatics",
   "Upper-lobe nodules with eggshell nodal calcification",
   "Ferruginous bodies with pleural plaques"
  ],
  "a": 0,
  "e": "UIP is patchy, subpleural and basal with temporal heterogeneity, fibroblastic foci and honeycombing.",
  "w": "UIP is patchy, subpleural and basal with temporal heterogeneity, fibroblastic foci and honeycombing."
 },
 {
  "q": "Clubbing with fine basal velcro crackles in an older ex-smoker most suggests:",
  "o": [
   "Idiopathic pulmonary fibrosis",
   "Hypersensitivity pneumonitis",
   "Sarcoidosis",
   "Coal worker pneumoconiosis",
   "Acute respiratory distress syndrome"
  ],
  "a": 0,
  "e": "Progressive dyspnea, dry cough, clubbing and velcro crackles with basal honeycombing define IPF clinically.",
  "w": "Progressive dyspnea, dry cough, clubbing and velcro crackles with basal honeycombing define IPF clinically."
 },
 {
  "q": "Hypercalcemia in sarcoidosis results from:",
  "o": [
   "Granuloma macrophage 1-alpha hydroxylase activating vitamin D",
   "Parathyroid hyperplasia from renal failure",
   "Osteolytic bone metastases",
   "Excess dietary calcium absorption from steroids",
   "PTH secretion by granulomas"
  ],
  "a": 0,
  "e": "Sarcoid macrophages express 1-alpha hydroxylase outside PTH control, overproducing active vitamin D; PTH is suppressed.",
  "w": "Sarcoid macrophages express 1-alpha hydroxylase outside PTH control, overproducing active vitamin D; PTH is suppressed."
 },
 {
  "q": "Löfgren syndrome consists of:",
  "o": [
   "Erythema nodosum, bilateral hilar lymphadenopathy and migratory polyarthritis",
   "Uveitis, parotid swelling and facial palsy",
   "Honeycombing, clubbing and velcro crackles",
   "Pleural plaques, effusion and mesothelioma",
   "Fever, ground glass and moldy hay exposure"
  ],
  "a": 0,
  "e": "Löfgren syndrome is acute sarcoid with erythema nodosum, bilateral hilar nodes and migratory polyarthritis, with good prognosis.",
  "w": "Löfgren syndrome is acute sarcoid with erythema nodosum, bilateral hilar nodes and migratory polyarthritis, with good prognosis."
 },
 {
  "q": "Hypersensitivity pneumonitis is best characterized by:",
  "o": [
   "Type III and IV immune injury to inhaled organic antigen, improving away from exposure",
   "Iron-coated fibers in lower lobes",
   "Noncaseating granulomas with raised ACE",
   "Dose-related fibrosis from chemotherapy",
   "Hyaline membranes after sepsis"
  ],
  "a": 0,
  "e": "Farmer lung and bird fancier lung blend immune complex and T-cell injury; symptoms recur on exposure and improve away from it.",
  "w": "Farmer lung and bird fancier lung blend immune complex and T-cell injury; symptoms recur on exposure and improve away from it."
 },
 {
  "q": "Eggshell calcification of hilar nodes with upper-lobe nodules and increased tuberculosis risk indicates:",
  "o": [
   "Silicosis",
   "Asbestosis",
   "Berylliosis",
   "Sarcoidosis",
   "Idiopathic pulmonary fibrosis"
  ],
  "a": 0,
  "e": "Silica from sandblasting and mining causes upper-lobe nodular fibrosis, eggshell nodal calcification and impaired macrophage killing of mycobacteria.",
  "w": "Silica from sandblasting and mining causes upper-lobe nodular fibrosis, eggshell nodal calcification and impaired macrophage killing of mycobacteria."
 },
 {
  "q": "Asbestos exposure is associated with all of the following EXCEPT:",
  "o": [
   "Upper-lobe-predominant fibrosis as its classic pattern",
   "Calcified pleural plaques",
   "Ferruginous bodies",
   "Mesothelioma",
   "Bronchogenic carcinoma synergistic with smoking"
  ],
  "a": 0,
  "e": "Asbestosis is lower-lobe and subpleural; upper-lobe disease suggests coal, silica, beryllium, sarcoid or hypersensitivity pneumonitis.",
  "w": "Asbestosis is lower-lobe and subpleural; upper-lobe disease suggests coal, silica, beryllium, sarcoid or hypersensitivity pneumonitis."
 },
 {
  "q": "Caplan syndrome is:",
  "o": [
   "Rheumatoid arthritis with pneumoconiotic lung nodules, classically in coal workers",
   "Scleroderma with NSIP and pulmonary hypertension",
   "Sarcoidosis with uveitis and parotid swelling",
   "Asbestosis with mesothelioma",
   "Methotrexate pneumonitis in rheumatoid arthritis"
  ],
  "a": 0,
  "e": "Caplan syndrome is rheumatoid pneumoconiosis: large lung nodules when rheumatoid arthritis meets dust exposure, classically coal.",
  "w": "Caplan syndrome is rheumatoid pneumoconiosis: large lung nodules when rheumatoid arthritis meets dust exposure, classically coal."
 },
 {
  "q": "Which drug pairing is correct?",
  "o": [
   "Bleomycin — dose-related pulmonary fibrosis, worsened by high inspired oxygen",
   "Amiodarone — eggshell nodal calcification",
   "Nitrofurantoin — ferruginous bodies",
   "Methotrexate — pleural plaques",
   "Amiodarone — noncaseating granulomas with hypercalcemia"
  ],
  "a": 0,
  "e": "Bleomycin fibrosis is cumulative-dose related and potentiated by high FiO2; amiodarone gives foamy macrophages, nitrofurantoin eosinophilic or chronic injury, methotrexate hypersensitivity pneumonitis.",
  "w": "Bleomycin fibrosis is cumulative-dose related and potentiated by high FiO2; amiodarone gives foamy macrophages, nitrofurantoin eosinophilic or chronic injury, methotrexate hypersensitivity pneumonitis."
 }
];
const V=[
 {t:"Velcro crackles and clubbing",s:"A 68-year-old former smoker reports three years of progressive exertional dyspnea and dry cough. Examination shows finger clubbing and fine end-inspiratory crackles at both bases. Spirometry shows reduced TLC and FVC with a preserved FEV1/FVC ratio and low DLCO. HRCT shows subpleural basal reticulation, traction bronchiectasis and honeycombing. No exposure, drug or autoimmune history.",q:"Most likely diagnosis and pattern?",o:["Idiopathic pulmonary fibrosis, usual interstitial pneumonia","Sarcoidosis with perilymphatic nodules","Hypersensitivity pneumonitis","Asbestosis with pleural plaques","Nonspecific interstitial pneumonia of scleroderma"],a:0,w:["Basal subpleural honeycombing, clubbing and velcro crackles without a cause define IPF with the UIP pattern.","Sarcoid favors hilar nodes and upper/mid lung, often with systemic features.","Hypersensitivity pneumonitis tracks an antigen exposure and improves away from it.","Asbestosis needs asbestos exposure and usually pleural plaques.","NSIP is uniform with ground glass and little honeycombing, linked to scleroderma."]},
 {t:"Shin nodules, hilar nodes, high calcium",s:"A 34-year-old woman has tender red nodules on both shins, aching migratory joint pains and mild dyspnea. Chest imaging shows bilateral hilar lymphadenopathy. Calcium is high with suppressed PTH, ACE is raised, and endobronchial biopsy shows tight noncaseating granulomas with Schaumann bodies. Cultures are negative.",q:"Best diagnosis and presentation name?",o:["Sarcoidosis presenting as Löfgren syndrome","Tuberculosis with caseating granulomas","Berylliosis from aerospace work","Hypersensitivity pneumonitis from birds","Rheumatoid arthritis with Caplan syndrome"],a:0,w:["Erythema nodosum, bilateral hilar nodes and migratory polyarthritis form Löfgren syndrome in sarcoidosis; macrophage vitamin D activation raises calcium.","TB granulomas caseate and cultures or stains would support infection.","Berylliosis mimics sarcoid but needs beryllium exposure and lacks this acute triad.","Bird-related hypersensitivity pneumonitis lacks hilar adenopathy with hypercalcemia of this type.","Caplan syndrome requires rheumatoid arthritis plus dust exposure."]},
 {t:"Shipyard worker with plaques",s:"A 72-year-old retired shipyard insulator who smoked for decades has progressive dyspnea, basal subpleural fibrosis and calcified pleural plaques along the diaphragm. Sputum contains golden-brown beaded rods with clubbed ends. He now develops a large pleural effusion with nodular pleural thickening.",q:"Exposure, bodies and feared complication?",o:["Asbestos; ferruginous bodies; mesothelioma","Silica; eggshell nodes; tuberculosis","Coal dust; coal macules; Caplan syndrome","Beryllium; granulomas; sarcoid mimic","Organic antigen; lymphocytic lavage; farmer lung"],a:0,w:["Insulation work, pleural plaques and iron-coated ferruginous bodies mark asbestos; nodular pleural disease raises mesothelioma, while smoking synergizes for bronchogenic carcinoma.","Silica gives upper-lobe disease and eggshell calcification, not pleural plaques.","Coal disease is upper lobe; Caplan needs rheumatoid arthritis.","Beryllium causes sarcoid-like granulomas without plaques or ferruginous bodies.","Organic antigen disease improves away from exposure and lacks plaques."]},
 {t:"Better on holiday",s:"A 46-year-old dairy farmer has recurrent episodes of fever, chills, cough and dyspnea beginning about six hours after handling moldy hay, settling over several days. Symptoms vanish during a two-week holiday and recur on return. Imaging shows upper-lobe ground-glass opacities and centrilobular nodules with mosaic air trapping; lavage is lymphocyte-rich.",q:"Most likely diagnosis and mechanism?",o:["Hypersensitivity pneumonitis, type III and IV immune injury to organic antigen","Idiopathic pulmonary fibrosis, aberrant epithelial repair","Silicosis from inorganic dust","Sarcoidosis with noncaseating granulomas","ARDS from diffuse alveolar damage"],a:0,w:["Farmer lung follows moldy hay antigen with delayed fever and dyspnea, upper-lobe ground glass, lymphocytic lavage and improvement away from exposure.","IPF is chronic basal honeycombing without episodic exposure-linked fever.","Silicosis follows silica dust with upper-lobe nodules and eggshell nodes, not holiday improvement.","Sarcoid lacks this tight exposure calendar and episodic pattern.","ARDS is acute hypoxemic failure after a major trigger, not recurrent farm episodes."]}];
ANIM.lesson({slug:"restrictive-lung-disease",audio:1,les:["p-restr","p-granlung"],title:"9.2 Restrictive lung disease: fibrosis, sarcoid and pneumoconioses",crumb:"Pathology · Respiratory",
 lede:"Stiff, small lungs with a preserved FEV1/FVC ratio and low DLCO — idiopathic pulmonary fibrosis with basal subpleural UIP honeycombing, fibroblastic foci, clubbing and velcro crackles; sarcoidosis with noncaseating granulomas, hilar nodes, ACE, macrophage-driven hypercalcemia, Löfgren syndrome, erythema nodosum, uveitis and Schaumann or asteroid bodies; hypersensitivity pneumonitis that improves away from antigen; and the pneumoconiosis lobe map — coal and Caplan, silica with eggshell nodes and TB risk, asbestos with plaques, ferruginous bodies, mesothelioma and smoking synergy, beryllium mimicking sarcoid — plus connective tissue and drug causes and ARDS as acute restriction.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>Restrictive physiology</td><td>Low compliance, fast shallow breathing; TLC reduced (defining), FVC down, FEV1/FVC normal or high, DLCO reduced from scarred membrane and lost capillaries</td></tr>
<tr><td>IPF / UIP</td><td>Older adults, ex-smokers; patchy subpleural basal fibrosis, temporal heterogeneity, fibroblastic foci, traction bronchiectasis, honeycombing; clubbing, velcro crackles; acute exacerbations; pirfenidone/nintedanib slow FVC decline, steroids do not help, early transplant referral</td></tr>
<tr><td>Sarcoidosis</td><td>Tight noncaseating granulomas; bilateral hilar/mediastinal nodes, perilymphatic upper/mid-lung nodules; ACE raised (nonspecific); macrophage 1-alpha hydroxylase → hypercalcemia/hypercalciuria, suppressed PTH; Löfgren = erythema nodosum + hilar nodes + migratory polyarthritis; uveitis, cardiac block, Schaumann and asteroid bodies; exclude TB/fungi</td></tr>
<tr><td>Hypersensitivity pneumonitis</td><td>Inhaled organic antigen (farmer lung moldy hay, bird proteins); type III + IV injury; fever/dyspnea 4–8 h after exposure; upper/mid ground glass, centrilobular nodules, mosaic trapping, lymphocytic lavage; improves away from exposure; remove antigen before chronic fibrosis</td></tr>
<tr><td>Coal worker disease</td><td>Upper-lobe coal macules/nodules, focal emphysema; progressive massive fibrosis; Caplan syndrome = rheumatoid arthritis + pneumoconiotic nodules</td></tr>
<tr><td>Silicosis</td><td>Sandblasting, mining, stone cutting; silica kills macrophages; upper-lobe nodules, eggshell calcification of hilar nodes, progressive massive fibrosis; markedly increased tuberculosis risk</td></tr>
<tr><td>Asbestosis</td><td>Insulation, shipyards, roofing, brakes; lower-lobe subpleural fibrosis, calcified pleural plaques, ferruginous (iron-coated) bodies; mesothelioma (smoking-independent) and bronchogenic carcinoma synergistic with smoking</td></tr>
<tr><td>Berylliosis</td><td>Aerospace/electronics/nuclear work; chronic beryllium disease with noncaseating granulomas mimicking sarcoidosis; exposure history and beryllium lymphocyte proliferation test separate them</td></tr>
<tr><td>Connective tissue disease</td><td>RA: UIP-pattern ILD, low-glucose pleural effusion, nodules, Caplan with coal. Scleroderma: NSIP (uniform fibrosis, basal ground glass, little honeycombing) plus pulmonary arterial hypertension. Antisynthetase, lupus, Sjogren patterns also occur</td></tr>
<tr><td>Drugs and ARDS</td><td>Amiodarone (foamy macrophages), bleomycin (dose-related, worse with high FiO2), nitrofurantoin (acute eosinophilic or chronic fibrosis), methotrexate (hypersensitivity pneumonitis). ARDS = acute diffuse alveolar damage with hyaline membranes within days of sepsis/aspiration/trauma — restriction at emergency speed, unlike chronic scar</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Physiology first:</b> low TLC + preserved FEV1/FVC + low DLCO is restriction; then lobe geography and story name the disease — basal honeycombing IPF, hilar nodes sarcoid, better away hypersensitivity.</div>
<div class="pearl"><b>Dust pairs:</b> coal–Caplan, silica–eggshell nodes and TB, asbestos–plaques, ferruginous bodies and mesothelioma, beryllium–sarcoid mimic. Upper lobes coal/silica/beryllium; lower lobes asbestos and IPF.</div>
<div class="pearl"><b>Calcium clue:</b> sarcoid hypercalcemia comes from macrophage 1-alpha hydroxylase overproducing active vitamin D with suppressed PTH — and erythema nodosum with hilar nodes and arthritis is Löfgren syndrome.</div></div>`,quiz:Q,cases:V});
