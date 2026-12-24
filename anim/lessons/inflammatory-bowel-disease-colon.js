/* Animated lesson: Inflammatory bowel disease and colonic inflammation (MedPath Pathology, gastrointestinal). Original content. */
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
const COLON=(x,y,c='#e0657a')=>`<g transform="translate(${x} ${y})"><path d="M-70 95 L-70 -55 Q-70 -95 -30 -95 L55 -95 Q95 -95 95 -55 L95 45 Q95 80 60 80 L25 80 L25 115" fill="none" stroke="#b3243a" stroke-width="34" stroke-linecap="round" opacity=".28"/><path d="M-70 95 L-70 -55 Q-70 -95 -30 -95 L55 -95 Q95 -95 95 -55 L95 45 Q95 80 60 80 L25 80 L25 115" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round" stroke-dasharray="3 26"/></g>`;

SC.push({title:'IBD pathogenesis: genes, microbiome, barrier',steps:[
 "Inflammatory bowel disease, I B D, means chronic relapsing immune inflammation of the gut: Crohn disease and ulcerative colitis. Neither is a simple infection or a simple autoimmune attack on one antigen. Instead, a genetically susceptible host mounts an excessive, poorly regulated immune response to its own intestinal microbes.",
 "Genetics load the gun. Disease clusters in families and is commoner in some ancestries. The classic Crohn gene is N O D 2, also called C A R D 15, an intracellular sensor of bacterial muramyl dipeptide; loss-of-function variants impair bacterial handling and Paneth cell defensin secretion, especially in ileal Crohn disease. Many other loci affect barrier, autophagy and interleukin signaling.",
 "Environment pulls the trigger: a disturbed microbiome with reduced diversity, early antibiotics, western diet, and smoking, which worsens Crohn but paradoxically protects somewhat against ulcerative colitis. A leaky mucosal barrier lets microbial products reach immune cells, and T helper 1, T helper 17 and tumor necrosis factor pathways keep the fire burning."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'IBD: susceptible host meets its own microbes','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Genetic susceptibility',['family clustering','NOD2 / CARD15 in Crohn','bacterial sensing fails','Paneth cell defensins fall'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Microbiome and barrier',['reduced microbial diversity','leaky mucosal barrier','antibiotics, western diet','smoking worsens Crohn'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Unregulated immunity',['Th1 and Th17 pathways','tumor necrosis factor','chronic, relapsing course','no single antigen'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'genes plus microbes plus barrier failure')}</g>
</svg>`});

SC.push({title:'Crohn disease: transmural, skip lesions, cobblestone',steps:[
 "Crohn disease can strike any part of the gut from mouth to anus, but favors the terminal ileum, the ileocecal region, and colon. Its distribution is discontinuous: diseased segments alternate with normal bowel, the famous skip lesions. Aphthous ulcers over lymphoid follicles are the earliest visible lesion.",
 "The inflammation is transmural, through the whole wall, not just the mucosa. Deep linear fissuring ulcers crisscross swollen mucosa to give a cobblestone appearance, the wall thickens and stiffens like a rubber hose, and mesenteric fat wraps around the serosa, called creeping fat. That full-thickness injury explains most Crohn complications.",
 "Clinically, right lower quadrant pain mimics appendicitis, with diarrhea that is often non-bloody, weight loss, fever and malabsorption. Mouth ulcers, perianal disease and growth failure in children are clues. Endoscopy with biopsies and cross-sectional imaging map the skip pattern and wall thickening."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Crohn: mouth to anus, skip lesions, full thickness','t-h2','data-s="0"')}
<g data-s="0">${COLON(195,215,'#c96a2c')}${T(195,368,'terminal ileum favored','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(560,135,'skip lesions, normal bowel between','#fff4d6','#7a5400',13)}${PILL(560,200,'transmural: cobblestone, creeping fat','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(560,270,'RLQ pain, diarrhea, weight loss','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'discontinuous and transmural: that is Crohn')}</g>
</svg>`});

SC.push({title:'Crohn complications: fistula, stricture, malabsorption',steps:[
 "Under the microscope Crohn may show non-caseating granulomas, organized collections of activated macrophages, in bowel wall or lymph nodes. They support the diagnosis but are absent in many biopsies, so their absence never excludes Crohn. Unlike tuberculosis, there is no caseous necrosis and no acid-fast organisms.",
 "Transmural fissures burrow through the wall and create fistulas: to other bowel loops, bladder causing air and stool in urine, vagina, skin, and around the anus. Perianal fistulas, abscesses and large edematous skin tags are classic Crohn territory. Healing by fibrosis instead narrows the lumen into strictures, causing obstruction.",
 "A diseased or resected terminal ileum cannot absorb vitamin B12 or bile salts. B12 deficiency causes macrocytic anemia; bile salt loss causes fat malabsorption and cholesterol gallstones, while unabsorbed fat binds calcium and frees oxalate, which is absorbed in the colon and forms calcium oxalate kidney stones."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Full-thickness injury burrows, narrows, malabsorbs','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Granulomas',['non-caseating granulomas','support, not required','no caseous necrosis','not tuberculosis'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Fistula and stricture',['bowel, bladder, skin','perianal fistula, abscess','fibrotic strictures','obstruction'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Ileal losses',['vitamin B12 deficiency','bile salt loss','cholesterol gallstones','calcium oxalate stones'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'fistula, stricture, stones: think terminal ileum')}</g>
</svg>`});

SC.push({title:'Ulcerative colitis: continuous, rectal, mucosal',steps:[
 "Ulcerative colitis is confined to the colon, and it always involves the rectum. From the rectum it extends proximally in one continuous sheet, never skipping: proctitis, left-sided colitis, or pancolitis reaching the cecum. A normal rectum with patchy colonic disease argues against ulcerative colitis, treatment effect aside.",
 "The inflammation is mucosal and submucosal, not transmural. The surface becomes red, granular and friable, bleeding on contact, with broad shallow ulcers. Neutrophils invade crypt epithelium, cryptitis, and fill crypt lumens as crypt abscesses, while chronic injury distorts crypt architecture and depletes goblet cells.",
 "Islands of regenerating mucosa left standing between ulcers bulge as pseudopolyps, inflammatory polyps, not true neoplasms. The presentation is bloody diarrhea with mucus, urgency, tenesmus, that painful feeling of incomplete evacuation, and cramping relieved by defecation. Blood and urgency starting in the rectum is the ulcerative colitis signature."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Ulcerative colitis: rectum first, continuous, mucosal','t-h2','data-s="0"')}
<g data-s="0">${COLON(195,215,'#e0657a')}${T(195,368,'rectum always involved','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(560,135,'continuous proximal spread, no skips','#fff4d6','#7a5400',13)}${PILL(560,200,'crypt abscesses, distorted crypts','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(560,270,'pseudopolyps; bloody diarrhea, urgency','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'rectal, continuous, mucosal, bloody: UC')}</g>
</svg>`});

SC.push({title:'UC dangers: toxic megacolon, PSC, cancer risk',steps:[
 "Severe ulcerative colitis can paralyze the colon. In toxic megacolon the colon dilates massively, the wall thins, and the patient is systemically toxic with fever, tachycardia and abdominal distension. It risks perforation and death and is a surgical emergency; antimotility drugs and colonoscopy can precipitate it.",
 "Ulcerative colitis travels with primary sclerosing cholangitis, P S C, immune inflammation and fibrosis of intrahepatic and extrahepatic bile ducts, giving a beaded appearance on cholangiography, cholestasis, and risk of cholangiocarcinoma. Most patients with P S C have ulcerative colitis, though most ulcerative colitis patients never develop P S C.",
 "Chronic colonic inflammation is carcinogenic. Colorectal cancer risk rises with duration, extent, pancolitis, ongoing inflammation, family history and coexisting P S C. Dysplasia can be flat and multifocal, so surveillance colonoscopy with biopsies watches for it. A lead-pipe colon, shortened and featureless from chronic scarring, is the late radiologic picture."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Toxic megacolon, PSC, and cancer risk','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Toxic megacolon',['massive colonic dilation','fever, tachycardia, toxic','perforation risk','surgical emergency'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Primary sclerosing',['cholangitis: beaded ducts','cholestasis, strictures','cholangiocarcinoma risk','most PSC patients have UC'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Colorectal cancer',['risk with duration, extent','pancolitis, PSC, family hx','flat multifocal dysplasia','surveillance colonoscopy'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'duration plus extent plus PSC drives cancer risk')}</g>
</svg>`});

SC.push(CHECK(1,[
 ['NOD2 variants, ileal disease, fistulas?','Crohn disease',"Checkpoint one. Pause and answer. First: N O D 2 variants, terminal ileum disease, skip lesions and perianal fistulas. Which disease? The answer: Crohn disease, transmural and discontinuous, with cobblestone mucosa and creeping fat."],
 ['Rectal, continuous, crypt abscesses, bloody stool?','Ulcerative colitis',"Second: inflammation starts in the rectum, spreads continuously, stays mucosal, and biopsies show crypt abscesses with bloody diarrhea and urgency. The answer: ulcerative colitis, with pseudopolyps between shallow ulcers."],
 ['Beaded bile ducts in a UC patient?','Primary sclerosing cholangitis',"Third: a patient with ulcerative colitis develops cholestasis and beaded intrahepatic and extrahepatic bile ducts. Diagnosis? The answer: primary sclerosing cholangitis, which also raises colorectal cancer and cholangiocarcinoma risk."]]));

SC.push({title:'Crohn versus ulcerative colitis, side by side',steps:[
 "Read the table by rows. Distribution: Crohn anywhere mouth to anus with skip lesions, ulcerative colitis colon only, rectum always, continuous. Depth: Crohn transmural, ulcerative colitis mucosal. Those two axes predict almost everything else, from fistulas to bloody stool.",
 "Crohn gives non-bloody diarrhea, right lower quadrant pain, granulomas, fistulas, strictures, perianal disease and B12 malabsorption. Ulcerative colitis gives bloody diarrhea, urgency, tenesmus, crypt abscesses, pseudopolyps, toxic megacolon and primary sclerosing cholangitis. Smoking worsens Crohn and protects against ulcerative colitis.",
 "Some colitis cannot be classified confidently and is called I B D unclassified, especially when only colon is involved. Infection must always be excluded first, since pathogens can mimic a flare. When features conflict, distribution and depth are the most reliable discriminators."],
html:()=>TABLE('Crohn versus ulcerative colitis',['Feature','Crohn disease','Ulcerative colitis'],[
 ['Distribution','mouth to anus, skip lesions','colon, rectum, continuous',0],
 ['Depth','transmural, full thickness','mucosal and submucosal',0],
 ['Stool and pain','often non-bloody, RLQ pain','bloody, urgency, tenesmus',1],
 ['Histology','non-caseating granulomas','crypt abscesses, distortion',1],
 ['Complications','fistula, stricture, perianal','toxic megacolon, PSC',2],
 ['Smoking','worsens disease','protective association',2]],
 'distribution and depth predict the rest')});

SC.push({title:'Extraintestinal manifestations of IBD',steps:[
 "I B D is systemic. Joints are commonest: a peripheral arthritis that flares with bowel activity, and axial disease, ankylosing spondylitis and sacroiliitis, that runs its own course independent of the gut and links to H L A B27. Inflammatory back pain in a young colitis patient deserves imaging.",
 "Skin and eyes announce themselves: erythema nodosum, tender red shin nodules that parallel bowel activity; pyoderma gangrenosum, a painful ulcer with undermined violaceous borders, more with ulcerative colitis; and uveitis, episcleritis and iritis causing red painful eyes and blurred vision, which need urgent ophthalmology.",
 "Liver, blood and bone complete the list: primary sclerosing cholangitis with ulcerative colitis, gallstones and oxalate kidney stones with ileal Crohn, anemia from blood loss, inflammation and B12 deficiency, osteoporosis from steroids and malabsorption, and a raised risk of venous thromboembolism during flares. Treat the patient, not just the colon."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'IBD is systemic: joints, skin, eyes, liver','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Joints',['peripheral arthritis','flares with bowel','ankylosing spondylitis','sacroiliitis, HLA-B27'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fde8eb','#b3243a','Skin and eyes',['erythema nodosum','pyoderma gangrenosum','uveitis, episcleritis','red painful eye: urgent'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fff4d6','#7a5400','Liver, blood, bone',['PSC, gallstones, oxalate','anemia, B12 deficiency','osteoporosis, steroids','venous thromboembolism'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'shin nodules, back pain, red eye: look at the gut')}</g>
</svg>`});

SC.push({title:'Treatment principles and surgery differences',steps:[
 "Treatment aims to induce remission, maintain it steroid-free, heal the mucosa, and prevent bowel damage. Aminosalicylates help mainly in ulcerative colitis. Corticosteroids rescue flares but are not maintenance. Immunomodulators and biologic or targeted small-molecule therapies block tumor necrosis factor, integrin trafficking, interleukins or Janus kinase signaling, chosen by severity and phenotype.",
 "Supportive care matters as much: stop smoking in Crohn, vaccinate before immunosuppression, screen for latent tuberculosis and hepatitis before biologics, replace iron and B12, protect bone, and watch for infection and malignancy. Antibiotics treat perianal sepsis and pouchitis, not uncomplicated luminal inflammation.",
 "Surgery divides the diseases. Removing colon and rectum cures ulcerative colitis, often with an ileal pouch-anal anastomosis, a J pouch, though pouchitis can follow. Crohn surgery is never curative: resect only complications, spare bowel length, and expect recurrence, often just proximal to the anastomosis. In Crohn, surgery treats complications; in ulcerative colitis, it can end the disease."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Heal mucosa; surgery cures UC, not Crohn','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Medical therapy',['aminosalicylates: UC','steroids rescue, not maintain','biologics, small molecules','anti-TNF, integrin, IL, JAK'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Supportive care',['stop smoking in Crohn','vaccinate, screen TB','iron, B12, bone health','infection vigilance'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Surgery',['UC: colectomy cures','J pouch; pouchitis possible','Crohn: spare bowel','recurrence expected'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'steroids rescue; maintenance must be steroid-free')}</g>
</svg>`});

SC.push({title:'Microscopic, diversion and radiation colitis',steps:[
 "Microscopic colitis causes chronic watery non-bloody diarrhea, often in older women, while the colon looks normal or near-normal at endoscopy. The diagnosis is histologic: lymphocytic colitis shows excess intraepithelial lymphocytes; collagenous colitis shows a thickened subepithelial collagen band. N S A I D s, proton pump inhibitors and S S R I s are common triggers.",
 "Diversion colitis affects a segment of colon bypassed by a stoma. Starved of luminal short-chain fatty acids, especially butyrate from bacterial fermentation, the diverted mucosa becomes inflamed with lymphoid hyperplasia. It usually settles when the fecal stream is restored, and short-chain fatty acid enemas can help meanwhile.",
 "Radiation colitis follows pelvic radiotherapy for prostate, cervical or rectal cancer. Acute injury causes diarrhea and bleeding during treatment; chronic injury, months to years later, brings fibrosis, strictures, telangiectatic fragile vessels that bleed, fistulas and malabsorption. A radiation history with a strictured, bleeding rectum should not be mistaken for new I B D or cancer without biopsy."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Normal-looking, diverted, or irradiated colon','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Microscopic colitis',['watery diarrhea, older women','colon looks normal','lymphocytic or collagenous','NSAID, PPI, SSRI triggers'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Diversion colitis',['bypassed segment, stoma','starved of butyrate','lymphoid hyperplasia','restore fecal stream'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','Radiation colitis',['pelvic radiotherapy','late fibrosis, strictures','telangiectasia, bleeding','fistula; biopsy to prove'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'watery diarrhea, normal scope: biopsy for microscopic')}</g>
</svg>`});

SC.push({title:'Diverticulosis and diverticulitis',steps:[
 "Diverticulosis is herniation of mucosa and submucosa through weak points in the muscular wall where blood vessels penetrate, producing outpouchings, pseudodiverticula, mainly in the sigmoid colon. It rises with age, low-fiber diet and constipation, and most people never know they have it.",
 "Two complications matter. A vessel draped over a diverticulum can erode and cause painless, sometimes massive, lower gastrointestinal bleeding, often right-sided. Or a diverticulum obstructs and inflames: diverticulitis, with left lower quadrant pain, fever, leukocytosis and changed bowel habit, the left-sided appendicitis of older adults.",
 "Diverticulitis can perforate into abscess, fistula to bladder causing air in urine, stricture, or generalized peritonitis. C T confirms it and grades severity; colonoscopy is avoided during the acute attack. Recurrent attacks scar the sigmoid, and cancer must be excluded after recovery because it can mimic diverticulitis."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Sigmoid pouches: bleed or inflame','t-h2','data-s="0"')}
<g data-s="0">${COLON(195,215,'#2c7a6b')}${T(195,368,'sigmoid pseudodiverticula','t-s','style="font-size:14px;font-weight:700"')}</g>
<g data-s="1">${PILL(560,135,'painless major bleeding possible','#fff4d6','#7a5400',13)}${PILL(560,200,'diverticulitis: LLQ pain, fever','#fde8eb','#b3243a',13)}</g>
<g data-s="2">${PILL(560,270,'abscess, fistula, stricture; CT grades','#e3ecf9','#1f4a8a',13)}</g>
<g data-s="2" class="pop tb">${BAR(110,368,580,'left-sided pain plus fever in older adult: diverticulitis')}</g>
</svg>`});

SC.push(CHECK(2,[
 ['Erythema nodosum, uveitis, sacroiliitis?','Extraintestinal IBD',"Checkpoint two. Pause and answer. First: tender shin nodules, a red painful eye and inflammatory back pain in a colitis patient. What unifies them? The answer: extraintestinal manifestations of inflammatory bowel disease, erythema nodosum, uveitis and axial spondyloarthritis."],
 ['Watery diarrhea, normal colonoscopy?','Microscopic colitis, biopsy it',"Second: an older woman has chronic watery non-bloody diarrhea and a normal-looking colon. Next step and diagnosis? The answer: take biopsies for microscopic colitis, lymphocytic or collagenous, often triggered by N S A I D s, proton pump inhibitors or S S R I s."],
 ['LLQ pain, fever, leukocytosis, older adult?','Acute diverticulitis',"Third: left lower quadrant pain, fever and leukocytosis in an older adult with sigmoid diverticula. Diagnosis? The answer: acute diverticulitis, confirmed and graded by C T, with colonoscopy avoided during the acute attack."]]));

SC.push({title:'Appendicitis: obstruction, ischemia, perforation',steps:[
 "Acute appendicitis begins with luminal obstruction, by a fecalith in adults or lymphoid hyperplasia in children, sometimes a tumor. Secretions accumulate, pressure rises, venous outflow fails, bacteria invade, and the wall becomes ischemic, gangrenous, then perforates, spilling pus into the peritoneum.",
 "Pain classically starts vaguely around the umbilicus, visceral pain from midgut distension, then migrates to the right lower quadrant at McBurney point as parietal peritoneum inflames, with anorexia, nausea, low-grade fever and leukocytosis. Retrocecal or pelvic appendix positions blur the picture, and pregnancy displaces it.",
 "Perforation brings generalized peritonitis or a walled-off periappendiceal abscess and phlegmon, especially in children and older adults who present late. Crohn ileitis, mesenteric adenitis, ectopic pregnancy, ovarian torsion and ureteric stone mimic it. Early appendectomy, or antibiotics in selected uncomplicated cases, prevents the perforation cascade."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Obstruct, distend, ischemize, perforate','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Mechanism',['fecalith or lymphoid','hyperplasia obstructs','pressure, ischemia','gangrene, perforation'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Clinical march',['periumbilical pain first','migrates to McBurney point','anorexia, fever','leukocytosis'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Complications, mimics',['peritonitis, abscess','Crohn ileitis, adenitis','ectopic, torsion, stone','early surgery prevents spill'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'pain that migrates and localizes: appendix until proven')}</g>
</svg>`});

SC.push({title:'Ischemic colitis and angiodysplasia',steps:[
 "Ischemic colitis is hypoperfusion injury of the colon, usually in older patients with vascular disease, heart failure, hypotension or vasoconstricting drugs, rather than a single blocked artery. Watershed areas between arterial territories suffer first: the splenic flexure, between superior and inferior mesenteric supply, and the rectosigmoid junction.",
 "It presents with sudden crampy left-sided abdominal pain and bloody diarrhea, often after a hypotensive episode. Mucosa is most vulnerable, so injury ranges from superficial ulceration and pseudomembrane-like change to full-thickness gangrene and perforation. Most cases are mucosal and resolve with supportive care; peritonitis demands surgery.",
 "Angiodysplasia is a different vascular lesion: dilated, tortuous submucosal veins and capillaries, mainly in the cecum and right colon of older adults, associated with aortic stenosis and von Willebrand factor loss in Heyde syndrome. It causes painless recurrent lower gastrointestinal bleeding and iron deficiency, and is treated endoscopically."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Watershed ischemia; right-colon angiodysplasia','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#fde8eb','#b3243a','Ischemic colitis',['older, vascular disease','hypotension, low flow','splenic flexure watershed','rectosigmoid watershed'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Presentation',['sudden crampy pain','bloody diarrhea','mucosal injury usual','gangrene: surgery'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#e3ecf9','#1f4a8a','Angiodysplasia',['cecum, right colon','dilated submucosal vessels','painless recurrent bleeding','aortic stenosis: Heyde'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'pain then blood at a watershed: ischemic colitis')}</g>
</svg>`});

SC.push({title:'Anorectal disease and IBS versus IBD',steps:[
 "Hemorrhoids are swollen anal vascular cushions: internal ones above the dentate line bleed painlessly and prolapse, external ones below it hurt, especially when thrombosed. Anal fissure is a painful linear tear, usually posterior midline, from hard stool and sphincter spasm, causing sharp pain and a streak of blood; lateral or multiple fissures suggest Crohn.",
 "An anal fistula is an epithelialized track from anal canal to perianal skin, usually after a cryptoglandular abscess, and recurrent or complex fistulas raise Crohn disease. Pilonidal disease, proctitis from infection or radiation, and anal cancer complete the perianal differential, so persistent lesions need examination and biopsy.",
 "Irritable bowel syndrome, I B S, is a disorder of gut-brain interaction: recurrent pain related to defecation with changed stool form or frequency, without inflammation or structural disease. Alarm features argue for I B D or cancer instead: blood in stool, nocturnal diarrhea, weight loss, fever, anemia, raised inflammatory markers or fecal calprotectin, family history, and onset after fifty."],
html:()=>`<svg viewBox="0 0 800 450">
${T(400,50,'Perianal clues; alarm features separate IBS from IBD','t-h2','data-s="0"')}
<g data-s="0" class="up">${CARD(20,84,250,230,'#e3ecf9','#1f4a8a','Hemorrhoids, fissure',['internal: painless bleeding','external: painful, thrombosed','fissure: posterior, sharp pain','lateral fissure: think Crohn'],13)}</g>
<g data-s="1" class="up">${CARD(275,84,250,230,'#fff4d6','#7a5400','Anal fistula',['cryptoglandular abscess','track to perianal skin','complex, recurrent: Crohn','biopsy persistent lesions'],13)}</g>
<g data-s="2" class="up">${CARD(530,84,250,230,'#fde8eb','#b3243a','IBS versus IBD alarms',['IBS: pain, stool change','no inflammation','blood, nocturnal diarrhea','weight loss, anemia, fever'],13)}</g>
<g data-s="2" class="pop tb">${BAR(110,350,580,'blood, night symptoms, weight loss: not IBS')}</g>
</svg>`});

SC.push({title:'Summary: IBD and colonic inflammation',steps:[
 "Anchor on distribution and depth. Crohn: mouth to anus, skip lesions, transmural, cobblestone, creeping fat, granulomas, fistula, stricture, perianal disease, B12 loss with gallstones and oxalate stones, N O D 2 genetics, smoking worsens it. Ulcerative colitis: rectum always, continuous, mucosal, crypt abscesses, pseudopolyps, bloody urgency, toxic megacolon, primary sclerosing cholangitis and duration-dependent cancer risk.",
 "Both are systemic, with arthritis, erythema nodosum, pyoderma gangrenosum, uveitis, anemia, osteoporosis and thrombosis. Treatment induces and maintains steroid-free remission and heals mucosa; colectomy cures ulcerative colitis with a J pouch, while Crohn surgery only treats complications and recurrence follows. Microscopic colitis hides in normal-looking colon, diversion starves for butyrate, radiation scars late.",
 "The rest of the colon sorts by mechanism: diverticulosis bleeds painlessly or inflames as left-sided diverticulitis; appendicitis obstructs, ischemizes and perforates with migrating pain; ischemic colitis hits splenic flexure and rectosigmoid watersheds after hypotension; angiodysplasia bleeds painlessly from the right colon; hemorrhoids, fissure and fistula explain perianal pain and blood; and alarm features separate I B D from irritable bowel syndrome."],
html:()=>TABLE('IBD and colon at a glance',['Entity','Pattern','Signature'],[
 ['Crohn disease','skip, transmural, ileal','fistula, granuloma, B12 loss',0],
 ['Ulcerative colitis','rectal, continuous, mucosal','crypt abscess, PSC, megacolon',0],
 ['Microscopic colitis','normal-looking colon','watery diarrhea, biopsy',1],
 ['Diverticular disease','sigmoid pseudodiverticula','bleed or LLQ diverticulitis',1],
 ['Appendicitis / ischemia','obstruction / watershed','migrating pain / pain then blood',2],
 ['Angiodysplasia / IBS','right colon / functional','painless bleed / no alarms',2]],
 'distribution, depth and mechanism sort the colon')});

const Q=[
 {q:"NOD2 (CARD15) loss-of-function variants are most strongly associated with:",o:["Ileal Crohn disease","Ulcerative colitis with PSC","Microscopic colitis","Diverticulitis","Ischemic colitis"],a:0,w:"NOD2 senses bacterial muramyl dipeptide; variants impair bacterial handling and Paneth cell defensins and are the classic genetic association of ileal Crohn disease."},
 {q:"Skip lesions, cobblestone mucosa, creeping fat and perianal fistulas indicate:",o:["Crohn disease","Ulcerative colitis","Radiation colitis","Diversion colitis","Irritable bowel syndrome"],a:0,w:"Crohn disease is discontinuous and transmural, giving skip lesions, cobblestoning, creeping fat, strictures and fistulas including perianal disease."},
 {q:"Continuous inflammation starting in the rectum with crypt abscesses and pseudopolyps indicates:",o:["Ulcerative colitis","Crohn disease","Angiodysplasia","Appendicitis","Collagenous colitis"],a:0,w:"Ulcerative colitis always involves the rectum, spreads continuously and stays mucosal, with cryptitis, crypt abscesses, distorted crypts and inflammatory pseudopolyps."},
 {q:"Terminal ileal Crohn disease predisposes to kidney stones mainly because:",o:["Fat malabsorption frees oxalate, absorbed in colon, forming calcium oxalate stones","B12 deficiency crystallizes in urine","Bile salts precipitate in renal tubules","Granulomas obstruct the ureter","Steroids cause hypercalciuria alone"],a:0,w:"Unabsorbed fat binds calcium, leaving oxalate free for colonic absorption and urinary excretion as calcium oxalate stones. Bile salt loss separately causes cholesterol gallstones."},
 {q:"Toxic megacolon is best described as:",o:["Massive colonic dilation with systemic toxicity in severe colitis, risking perforation","Benign congenital dilation of the sigmoid","Dilation from a fecalith in the appendix","Milky fluid in the pleural space","A pseudopolyp obstructing the rectum"],a:0,w:"In severe ulcerative colitis the colon dilates and thins with fever and tachycardia; perforation risk makes it a surgical emergency."},
 {q:"Beaded intrahepatic and extrahepatic bile ducts in a patient with ulcerative colitis indicate:",o:["Primary sclerosing cholangitis","Primary biliary cholangitis","Choledocholithiasis","Angiodysplasia","Pyoderma gangrenosum"],a:0,w:"Primary sclerosing cholangitis causes multifocal bile duct strictures with beading, cholestasis, cholangiocarcinoma risk, and is strongly associated with ulcerative colitis."},
 {q:"Chronic watery diarrhea with a normal-looking colon in an older woman taking NSAIDs most suggests:",o:["Microscopic colitis","Toxic megacolon","Crohn stricture","Ischemic colitis","Anal fissure"],a:0,w:"Microscopic colitis, lymphocytic or collagenous, is a histologic diagnosis on biopsies of normal-appearing colon, often triggered by NSAIDs, PPIs or SSRIs."},
 {q:"Left lower quadrant pain, fever and leukocytosis in an older adult with sigmoid outpouchings indicate:",o:["Acute diverticulitis","Primary spontaneous pneumothorax","Ulcerative proctitis","Heyde syndrome","Diversion colitis"],a:0,w:"Diverticulitis inflames sigmoid pseudodiverticula, mimicking left-sided appendicitis; CT confirms and grades it, and colonoscopy is avoided acutely."},
 {q:"Sudden crampy left-sided pain followed by bloody diarrhea after hypotension, at the splenic flexure, indicates:",o:["Ischemic colitis at a watershed area","Angiodysplasia of the cecum","Microscopic colitis","Hemorrhoids","Irritable bowel syndrome"],a:0,w:"Ischemic colitis is hypoperfusion injury at watersheds, splenic flexure and rectosigmoid, presenting with pain then bloody diarrhea in older vascular patients."},
 {q:"Which feature argues against irritable bowel syndrome and for IBD or cancer?",o:["Nocturnal bloody diarrhea with weight loss and anemia","Pain relieved by defecation","Stool form varying with stress","Symptoms since adolescence without progression","Normal examination between episodes"],a:0,w:"Blood, nocturnal diarrhea, weight loss, fever, anemia, raised calprotectin and onset after fifty are alarm features requiring investigation for IBD or malignancy."}
];
const V=[
 {t:"Right lower quadrant pain that keeps returning",s:"A 24-year-old woman has months of right lower quadrant pain, non-bloody diarrhea, weight loss, mouth ulcers and a draining perianal fistula. Imaging shows discontinuous thickened terminal ileum with normal bowel between segments and creeping fat. Biopsy shows non-caseating granulomas.",q:"Most likely diagnosis?",o:["Crohn disease","Ulcerative colitis","Acute appendicitis","Microscopic colitis","Irritable bowel syndrome"],a:0,w:["Skip lesions, transmural ileal disease, creeping fat, granulomas and perianal fistula define Crohn disease.","Ulcerative colitis is colonic, rectal, continuous and mucosal, without perianal fistulizing disease.","Appendicitis is an acute obstructive illness, not months of diarrhea with fistula and granulomas.","Microscopic colitis gives watery diarrhea with normal-looking colon and histologic changes only.","IBS has no inflammation, weight loss, fistula or granulomas; alarm features exclude it."]},
 {t:"Bloody urgency and a beaded biliary tree",s:"A 35-year-old man has bloody diarrhea, urgency and tenesmus. Colonoscopy shows continuous friable inflammation from rectum to cecum with pseudopolyps; biopsies show crypt abscesses. Alkaline phosphatase is high and cholangiography shows beaded intrahepatic and extrahepatic bile ducts.",q:"Most likely paired diagnoses?",o:["Ulcerative colitis with primary sclerosing cholangitis","Crohn disease with cholesterol gallstones","Diverticulitis with choledocholithiasis","Ischemic colitis with angiodysplasia","Radiation colitis with toxic megacolon"],a:0,w:["Continuous rectal mucosal colitis with crypt abscesses is ulcerative colitis, and beaded bile ducts are primary sclerosing cholangitis.","Crohn is discontinuous and transmural; gallstones follow ileal bile salt loss, not beaded ducts.","Diverticulitis is sigmoid and acute; duct stones do not bead the whole biliary tree.","Ischemia hits watersheds after hypotension; angiodysplasia bleeds painlessly from the right colon.","There is no radiation history, and toxic megacolon is colonic dilation with systemic toxicity."]},
 {t:"Pain that migrates, then fever",s:"A 19-year-old man develops vague periumbilical pain, anorexia and nausea. Hours later pain localizes to the right lower quadrant at McBurney point with guarding, low-grade fever and leukocytosis. He has no diarrhea, blood in stool or perianal disease.",q:"Most likely diagnosis and mechanism?",o:["Acute appendicitis from luminal obstruction with ischemia","Crohn ileitis with fistula","Ulcerative colitis with toxic megacolon","Sigmoid diverticulitis","Ischemic colitis at the splenic flexure"],a:0,w:["Migrating periumbilical to right lower quadrant pain with anorexia and fever is appendicitis: obstruction, distension, ischemia, risk of perforation.","Crohn ileitis is chronic with diarrhea, weight loss, skip lesions and often perianal disease.","Toxic megacolon complicates severe colitis with massive dilation and systemic toxicity.","Diverticulitis is typically left-sided in older adults with sigmoid diverticula.","Ischemic colitis causes left-sided pain then bloody diarrhea in older vascular patients."]},
 {t:"Painless bleeding in an older adult",s:"A 78-year-old woman with severe aortic stenosis has recurrent painless maroon stools and iron deficiency anemia. Colonoscopy shows dilated tortuous submucosal vessels in the cecum without diverticula, ulcers or inflammation. Biopsies are unremarkable.",q:"Most likely diagnosis?",o:["Angiodysplasia of the right colon (Heyde syndrome association)","Ulcerative colitis","Anal fissure","Microscopic colitis","Crohn disease with stricture"],a:0,w:["Dilated submucosal vessels in the cecum of an older adult causing painless recurrent bleeding are angiodysplasia, associated with aortic stenosis in Heyde syndrome.","Ulcerative colitis causes bloody diarrhea with urgency and continuous rectal inflammation.","Fissure causes sharp anal pain with a streak of blood, usually posterior midline.","Microscopic colitis causes watery non-bloody diarrhea with normal endoscopy and abnormal histology.","Crohn stricture causes obstructive pain and transmural discontinuous inflammation, not isolated cecal vessels."]}];
ANIM.lesson({slug:"inflammatory-bowel-disease-colon",audio:1,les:["p-ibd","p-vascgi"],title:"10.4 Inflammatory bowel disease and colonic inflammation",crumb:"Pathology · Gastrointestinal",
 lede:"Crohn disease versus ulcerative colitis from first principles — genetics, NOD2, microbiome and barrier failure; transmural skip lesions, cobblestone, creeping fat, granulomas, fistulas, strictures and ileal B12, gallstone and oxalate losses; continuous rectal mucosal colitis with crypt abscesses, pseudopolyps, toxic megacolon, primary sclerosing cholangitis and cancer risk — then extraintestinal manifestations, treatment and surgery differences, microscopic, diversion and radiation colitis, diverticular disease, appendicitis, ischemic colitis, angiodysplasia, anorectal disease and IBS alarm features.",
 recap:`<table class="tbl"><thead><tr><th>Piece</th><th>Key point</th></tr></thead><tbody>
<tr><td>IBD pathogenesis</td><td>Genetically susceptible host, excessive response to own microbiome; NOD2/CARD15 in ileal Crohn (bacterial sensing, Paneth defensins); reduced microbial diversity, leaky barrier, Th1/Th17/TNF; smoking worsens Crohn, protective in UC</td></tr>
<tr><td>Crohn disease</td><td>Mouth to anus, terminal ileum favored, skip lesions; transmural: cobblestone, creeping fat, rubber-hose wall; non-caseating granulomas (supportive, not required); fistulas (bowel, bladder, skin, perianal), strictures, abscesses</td></tr>
<tr><td>Ileal losses</td><td>Vitamin B12 deficiency; bile salt loss → fat malabsorption and cholesterol gallstones; fat binds calcium, free oxalate absorbed in colon → calcium oxalate kidney stones</td></tr>
<tr><td>Ulcerative colitis</td><td>Colon only, rectum always, continuous proximal spread; mucosal: friable, cryptitis, crypt abscesses, distorted crypts, goblet depletion, pseudopolyps; bloody diarrhea, urgency, tenesmus</td></tr>
<tr><td>UC dangers</td><td>Toxic megacolon: massive dilation, systemic toxicity, perforation, surgical emergency. PSC: beaded bile ducts, cholestasis, cholangiocarcinoma. Colorectal cancer risk rises with duration, extent, pancolitis, PSC, family history; flat multifocal dysplasia, surveillance</td></tr>
<tr><td>Extraintestinal</td><td>Peripheral arthritis (tracks bowel), ankylosing spondylitis/sacroiliitis (independent, HLA-B27); erythema nodosum, pyoderma gangrenosum; uveitis/episcleritis; PSC, stones, anemia, osteoporosis, venous thromboembolism</td></tr>
<tr><td>Treatment / surgery</td><td>Induce and maintain steroid-free remission, mucosal healing; aminosalicylates mainly UC, steroids rescue not maintenance, biologics/small molecules (anti-TNF, integrin, IL, JAK); stop smoking, vaccinate, screen TB/hepatitis. Colectomy cures UC (J pouch, pouchitis possible); Crohn surgery treats complications only, spare bowel, recurrence expected</td></tr>
<tr><td>Other colitides</td><td>Microscopic: watery diarrhea, normal-looking colon, biopsy diagnosis, lymphocytic or collagenous band, NSAID/PPI/SSRI triggers. Diversion: bypassed segment starved of butyrate. Radiation: late fibrosis, strictures, telangiectasia, fistula</td></tr>
<tr><td>Diverticular disease</td><td>Sigmoid pseudodiverticula through vessel entry points; painless major bleeding, or diverticulitis: LLQ pain, fever, leukocytosis, abscess/fistula/stricture/peritonitis; CT grades, avoid acute colonoscopy, exclude cancer after</td></tr>
<tr><td>Appendicitis</td><td>Obstruction (fecalith, lymphoid hyperplasia) → distension → ischemia → gangrene → perforation; periumbilical pain migrating to McBurney point, anorexia, fever; mimics include Crohn ileitis, ectopic, torsion, stone</td></tr>
<tr><td>Vascular colon</td><td>Ischemic colitis: hypoperfusion at splenic flexure and rectosigmoid watersheds, pain then bloody diarrhea, mucosal to gangrenous. Angiodysplasia: dilated submucosal vessels, cecum/right colon, painless recurrent bleeding, aortic stenosis (Heyde)</td></tr>
<tr><td>Anorectal / IBS</td><td>Internal hemorrhoids painless bleeding, external painful/thrombosed; posterior fissure sharp pain, lateral fissure think Crohn; anal fistula after cryptoglandular abscess, complex/recurrent think Crohn. IBS is functional; alarms: blood, nocturnal diarrhea, weight loss, fever, anemia, high calprotectin, onset after 50</td></tr></tbody></table>
<div class="pearls" style="margin-top:12px"><div class="pearl"><b>Distribution plus depth:</b> skip and transmural is Crohn with fistulas; rectal, continuous and mucosal is ulcerative colitis with blood, crypt abscesses and PSC.</div>
<div class="pearl"><b>Surgery divides them:</b> colectomy cures ulcerative colitis, while Crohn surgery only treats complications and recurrence is expected — spare bowel.</div>
<div class="pearl"><b>Mechanism sorts the rest:</b> microscopic hides in normal colon, diverticula bleed or inflame, appendix obstructs and perforates, watersheds ischemize, right-colon vessels bleed painlessly, and alarm features are never IBS.</div></div>`,quiz:Q,cases:V});
