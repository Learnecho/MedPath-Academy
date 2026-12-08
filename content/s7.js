/* Unit 7 scenes: Endocrine and reproductive physiology */
MP.sc("hpaxis",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated hypothalamic-pituitary-adrenal axis with negative feedback">
<rect x="120" y="10" width="120" height="40" rx="14" class="fK" data-pulse="0-1"/><text x="180" y="34" text-anchor="middle" class="s">hypothalamus</text>
<rect x="140" y="80" width="80" height="40" rx="14" class="fP" data-pulse="2"/><text x="180" y="104" text-anchor="middle" class="s">anterior pituitary</text>
<path d="M120 170 Q180 140 240 170 L230 200 Q180 186 130 200 Z" class="fY" data-pulse="3"/><text x="180" y="186" text-anchor="middle" class="s">adrenal cortex</text>
<g data-tf="4:scale(1.06)"><rect x="110" y="224" width="140" height="36" rx="12" class="fN"/></g><text x="180" y="246" text-anchor="middle" class="s">tissues: glucose ↑, inflammation ↓</text>
<g data-move="0,30" data-on="1" data-t="1.2s"><circle cx="180" cy="50" r="4.5" class="dK"/><circle cx="180" cy="50" r="4.5" class="dK"/></g>
<g data-move="0,46" data-on="2" data-t="1.2s"><circle cx="180" cy="120" r="4.5" class="dP"/><circle cx="180" cy="120" r="4.5" class="dP"/></g>
<g data-move="0,34" data-on="3-4" data-t="1.2s"><circle cx="180" cy="196" r="4.5" class="dO"/><circle cx="180" cy="196" r="4.5" class="dO"/></g>
<path d="M250 190 Q320 120 244 34" class="ar" data-show="5-" stroke="#dc2626"/><path d="M250 190 Q290 140 224 104" class="ar" data-show="5-" stroke="#dc2626"/>
<g data-move="0,-150" data-on="5" data-t="1.8s"><circle cx="300" cy="180" r="4.5" class="dO"/></g>
<text x="300" y="120" class="tR b" data-show="5-">−</text><text x="268" y="96" class="tR b" data-show="5-">−</text>
<text x="180" y="144" text-anchor="middle" class="b" style="font-size:10px" data-tx="0:stress · morning · low glucose;1:CRH via portal veins;2:ACTH (from POMC, with MSH);3:cortisol (zona fasciculata);4:cortisol acts on tissues;5:cortisol turns off CRH + ACTH;6:dexamethasone tests use this loop">signal</text>
<g data-show="6"><rect x="6" y="56" width="110" height="110" rx="10" fill="var(--card)" stroke="var(--line)"/><text x="12" y="74" class="b" style="font-size:9px">High-dose dex:</text><text x="12" y="92" class="s">suppresses → pituitary</text><text x="12" y="106" class="s">(Cushing disease)</text><text x="12" y="126" class="s">no suppression →</text><text x="12" y="140" class="s">ectopic ACTH or</text><text x="12" y="154" class="s">adrenal tumor</text></g>
<g transform="translate(270,250)"><circle cx="4" cy="4" r="3.5" class="dK"/><text x="10" y="8" class="s">CRH</text></g><g transform="translate(310,236)"><circle cx="4" cy="4" r="3.5" class="dP"/><text x="10" y="8" class="s">ACTH</text></g><g transform="translate(310,250)"><circle cx="4" cy="4" r="3.5" class="dO"/><text x="10" y="8" class="s">cortisol</text></g>
</svg>`);

MP.sc("thyroid",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated thyroid follicle: iodide trapping, organification, coupling and release of T4 and T3">
<rect x="10" y="20" width="60" height="230" rx="10" class="fR" fill-opacity=".25"/><text x="40" y="14" text-anchor="middle" class="s">blood</text>
<rect x="80" y="30" width="110" height="210" rx="20" class="fN"/><text x="135" y="256" text-anchor="middle" class="s">follicular cell</text>
<rect x="200" y="20" width="150" height="230" rx="30" class="fY" fill-opacity=".45"/><text x="275" y="14" text-anchor="middle" class="s">colloid</text>
<rect x="74" y="50" width="12" height="20" rx="3" class="fP" data-pulse="0"/><text x="92" y="64" class="s">TSH-R</text>
<rect x="74" y="100" width="12" height="20" rx="3" class="fB" data-pulse="1"/><text x="92" y="114" class="s">NIS</text>
<rect x="186" y="120" width="16" height="30" rx="4" class="fO" data-pulse="2-4"/><text x="166" y="166" class="s" text-anchor="end">TPO</text>

<g data-move="40,0" data-on="0" data-t="1.2s"><circle cx="30" cy="60" r="4.5" class="dP"/></g>
<g data-move="140,20" data-on="1" data-t="1.6s"><circle cx="30" cy="110" r="4.5" class="dB"/><circle cx="30" cy="110" r="4.5" class="dB"/></g>
<path d="M230 60 L330 60" stroke="#ca8a04" stroke-width="6" stroke-linecap="round"/><text x="280" y="50" text-anchor="middle" class="s">thyroglobulin</text>
<g data-show="3-"><circle cx="250" cy="60" r="5" class="dB"/><circle cx="280" cy="60" r="5" class="dB"/><circle cx="310" cy="60" r="5" class="dB"/><text x="280" y="82" text-anchor="middle" class="s">MIT · DIT</text></g>
<g data-show="4-"><rect x="230" y="110" width="44" height="20" rx="6" class="fO"/><text x="252" y="124" text-anchor="middle" style="font-size:9px">T₄</text><rect x="284" y="110" width="44" height="20" rx="6" class="fR"/><text x="306" y="124" text-anchor="middle" style="font-size:9px">T₃</text><text x="280" y="148" text-anchor="middle" class="s">DIT+DIT · MIT+DIT</text></g>
<g data-move="-170,0" data-on="5" data-t="1.8s"><circle cx="240" cy="200" r="5" class="dO"/><circle cx="240" cy="210" r="5" class="dO"/><circle cx="250" cy="200" r="5" class="dR"/></g>
<g data-show="6"><rect x="16" y="150" width="48" height="60" rx="8" fill="var(--card)" stroke="var(--line)"/><text x="40" y="168" text-anchor="middle" class="s">tissues</text><text x="40" y="186" text-anchor="middle" style="font-size:9px">T₄ → T₃</text><text x="40" y="202" text-anchor="middle" class="s">deiodinase</text></g>
<text x="135" y="200" text-anchor="middle" class="tP b" data-show="3" style="font-size:9px">PTU · methimazole</text><text x="135" y="212" text-anchor="middle" class="tP b" data-show="3" style="font-size:9px">block TPO</text>
<text x="275" y="200" text-anchor="middle" class="b" data-tx="0:TSH (Gs → cAMP);1:I⁻ trapped by NIS;2:TPO: I⁻ → I₂;3:organification;4:coupling;5:release: mostly T₄;6:T₃ is the active form"> </text>
<g transform="translate(276,222)"><circle cx="4" cy="4" r="3.5" class="dB"/><text x="10" y="8" class="s">iodide</text></g>
</svg>`);

MP.sc("adrenal",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated adrenal gland layers and what each makes">
<circle cx="130" cy="135" r="120" class="fN"/>
<circle cx="130" cy="135" r="104" class="fY" data-op="0:.25;1:1;2:.25"/>
<circle cx="130" cy="135" r="84" class="fO" data-op="0:.25;2:1;3:.25"/>
<circle cx="130" cy="135" r="62" class="fK" data-op="0:.25;3:1;4:.25"/>
<circle cx="130" cy="135" r="40" class="fR" data-op="0:.25;5:1;6:.5"/>
<text x="130" y="139" text-anchor="middle" class="s">medulla</text>
<text x="130" y="44" text-anchor="middle" class="s" data-op="0:.5;1:1">glomerulosa</text><text x="130" y="64" text-anchor="middle" class="s" data-op="0:.5;2:1">fasciculata</text><text x="130" y="86" text-anchor="middle" class="s" data-op="0:.5;3:1">reticularis</text>
<text x="130" y="12" text-anchor="middle" class="s">capsule</text>
<rect x="262" y="20" width="92" height="230" rx="12" fill="var(--card)" stroke="var(--line)"/>
<text x="308" y="42" text-anchor="middle" class="b" data-tx="0:outer capsule;1:SALT;2:SUGAR;3:SEX;4:21-OH deficiency;5:catecholamines;6:pheo tumor">Layers</text>
<text x="308" y="66" text-anchor="middle" class="s" data-tx="1:aldosterone;2:cortisol;3:androgens (DHEA);4:no aldo, no cortisol;5:epinephrine (PNMT);6:episodic headache,">—</text>
<text x="308" y="84" text-anchor="middle" class="s" data-tx="1:Ang II + K⁺;2:ACTH;3:ACTH;4:→ excess androgens;5:cortisol induces PNMT;6:sweating, palpitations">—</text>
<text x="308" y="102" text-anchor="middle" class="s" data-tx="1:Na⁺ in, K⁺/H⁺ out;2:glucose ↑, immunity ↓;3:pubic hair, libido;4:salt wasting;5:fight or flight;6:α block before β">—</text>
<g data-move="110,0" data-on="1" data-t="1.4s"><circle cx="150" cy="35" r="4.5" class="dY"/></g>
<g data-move="120,0" data-on="2" data-t="1.4s"><circle cx="140" cy="56" r="4.5" class="dO"/></g>
<g data-move="130,0" data-on="3,4" data-t="1.4s"><circle cx="130" cy="78" r="4.5" class="dK"/><circle cx="130" cy="78" r="4.5" class="dK"/></g>
<g data-move="140,0" data-on="5-6" data-t="1.2s"><circle cx="122" cy="135" r="4.5" class="dR"/><circle cx="122" cy="135" r="4.5" class="dR"/></g>
<g data-show="4"><text x="130" y="236" text-anchor="middle" class="tR b">✕ 21-hydroxylase</text></g>
<g data-show="6"><circle cx="150" cy="150" r="20" fill="#7f1d1d" fill-opacity=".6" class="pz"/><text x="150" y="190" text-anchor="middle" class="tR b">tumor</text></g>
</svg>`);

MP.sc("pancreas",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated beta cell: glucose metabolism closes KATP channels, calcium enters and insulin is released">
<rect x="0" y="10" width="60" height="230" rx="10" class="fR" fill-opacity=".25"/><text x="30" y="250" text-anchor="middle" class="s">blood</text>
<rect x="70" y="20" width="220" height="210" rx="28" class="fN"/><text x="180" y="248" text-anchor="middle" class="s">β cell</text>
<rect x="64" y="40" width="12" height="22" rx="3" class="fG"/><text x="82" y="56" class="s">GLUT2</text>
<circle cx="130" cy="90" r="16" class="fG" data-pulse="1"/><text x="130" y="93" text-anchor="middle" style="font-size:6.5px">GCK</text>
<text x="180" y="70" class="b" data-tx="2:ATP ↑;3:ATP closes K_ATP;4:depolarized;5:Ca²⁺ in">ATP</text>
<rect x="284" y="60" width="14" height="30" rx="4" class="fR" data-op="3:.3" data-pulse="3"/><text x="304" y="54" class="s">K_ATP</text>
<g data-show="3-"><text x="291" y="80" text-anchor="middle" class="tR b">✕</text></g>
<g data-move="40,0" data-on="0-2" data-t="1.6s"><circle cx="280" cy="76" r="4" class="dR"/></g>
<rect x="284" y="120" width="14" height="30" rx="4" class="fO" data-op="0:.3;4:1" data-pulse="4"/><text x="304" y="116" class="s">Ca²⁺ ch.</text>
<g data-move="-60,0" data-on="5" data-t="1.4s"><circle cx="330" cy="130" r="4.5" class="dO"/><circle cx="330" cy="140" r="4.5" class="dO"/></g>
<g data-move="70,0" data-on="0" data-t="1.6s"><circle cx="20" cy="50" r="5" class="dG"/><circle cx="20" cy="50" r="5" class="dG"/></g>
<g data-show="0-4"><circle cx="110" cy="170" r="10" class="fY"/><circle cx="150" cy="190" r="10" class="fY"/><circle cx="190" cy="170" r="10" class="fY"/></g>
<g data-move="-100,0" data-on="5-6" data-t="1.6s"><circle cx="110" cy="170" r="6" class="dY"/><circle cx="150" cy="190" r="6" class="dY"/><circle cx="190" cy="170" r="6" class="dY"/></g>
<text x="150" y="214" text-anchor="middle" class="s">insulin granules</text>
<text x="180" y="146" text-anchor="middle" class="tP b" data-show="3" style="font-size:9px">sulfonylureas close it too</text>
<text x="180" y="146" text-anchor="middle" class="tB b" data-show="6" style="font-size:9px">GLP-1/GIP (cAMP) boost release</text>
<g transform="translate(200,30)"><circle cx="4" cy="4" r="3.5" class="dG"/><text x="10" y="8" class="s">glucose</text><circle cx="50" cy="4" r="3.5" class="dR"/><text x="56" y="8" class="s">K⁺</text></g>
</svg>`);

MP.sc("calcium",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated PTH response to low calcium acting on bone, kidney and gut">
<rect x="130" y="10" width="100" height="44" rx="14" class="fY" data-pulse="0-1"/><text x="180" y="36" text-anchor="middle" class="s">parathyroids</text>
<text x="180" y="72" text-anchor="middle" class="b" data-tx="0:serum Ca²⁺ ↓ 7.8;1:PTH released;6:Ca²⁺ 9.5 ✓ → PTH ↓">Ca²⁺ 9.5</text>
<rect x="10" y="110" width="100" height="90" rx="14" class="fN"/><text x="60" y="216" text-anchor="middle" class="s">bone</text>
<circle cx="40" cy="150" r="12" class="fG" data-pulse="2"/><text x="40" y="153" text-anchor="middle" style="font-size:6px">OB</text><circle cx="80" cy="150" r="14" class="fP" data-pulse="2"/><text x="80" y="153" text-anchor="middle" style="font-size:6px">OC</text>
<rect x="130" y="110" width="100" height="90" rx="40" class="fR" fill-opacity=".3"/><text x="180" y="216" text-anchor="middle" class="s">kidney</text>
<rect x="250" y="110" width="100" height="90" rx="14" class="fO" fill-opacity=".3"/><text x="300" y="216" text-anchor="middle" class="s">gut</text>
<g data-move="-120,90" data-on="1-2" data-t="1.6s"><circle cx="160" cy="54" r="4" class="dY"/></g><g data-move="0,80" data-on="1,3-5" data-t="1.6s"><circle cx="180" cy="56" r="4" class="dY"/></g>
<g data-move="100,-50" data-on="2" data-t="1.6s"><circle cx="80" cy="150" r="4.5" class="dO"/><circle cx="80" cy="150" r="4.5" class="dO"/></g>
<g data-move="0,-60" data-on="3" data-t="1.6s"><circle cx="170" cy="150" r="4.5" class="dO"/></g>
<g data-move="0,60" data-on="4" data-t="1.6s"><circle cx="196" cy="150" r="4.5" class="dB"/><circle cx="196" cy="150" r="4.5" class="dB"/></g>
<g data-move="70,0" data-on="5" data-t="1.6s"><circle cx="230" cy="170" r="4.5" class="dK"/></g>
<g data-move="-90,-60" data-on="6" data-t="1.6s"><circle cx="290" cy="150" r="4.5" class="dO"/><circle cx="310" cy="160" r="4.5" class="dO"/></g>
<text x="180" y="246" text-anchor="middle" class="b" data-tx="2:RANKL → osteoclasts release Ca²⁺;3:DCT: more Ca²⁺ reabsorbed;4:PCT: phosphate excreted;5:1α-hydroxylase → calcitriol;6:calcitriol: gut absorbs Ca²⁺ + phosphate"> </text>
<g transform="translate(260,20)"><circle cx="4" cy="4" r="3.5" class="dY"/><text x="10" y="8" class="s">PTH</text><circle cx="4" cy="18" r="3.5" class="dO"/><text x="10" y="22" class="s">Ca²⁺</text><circle cx="4" cy="32" r="3.5" class="dB"/><text x="10" y="36" class="s">phosphate</text><circle cx="4" cy="46" r="3.5" class="dK"/><text x="10" y="50" class="s">calcitriol</text></g>
</svg>`);

MP.sc("repro",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated journey from fertilization to implantation and hCG rescuing the corpus luteum">
<path d="M20 60 Q100 20 170 60 Q200 80 200 120" stroke="#f9a8d4" stroke-width="20" fill="none" stroke-linecap="round"/><text x="60" y="30" class="s">fallopian tube</text>
<circle cx="24" cy="100" r="22" class="fY"/><text x="24" y="136" text-anchor="middle" class="s">ovary</text>
<circle cx="24" cy="100" r="10" class="fO" data-tf="4:scale(1.3)" data-pulse="4"/><text x="54" y="104" class="s" data-show="4-">corpus luteum</text>
<path d="M180 110 Q140 150 160 220 L300 220 Q320 150 280 110 Z" class="fK" fill-opacity=".3"/><text x="230" y="240" text-anchor="middle" class="s">uterus (secretory lining)</text>
<circle cx="60" cy="48" r="7" fill="#ca8a04" data-tf="0:none;1:translate(70px,0px);2:translate(150px,90px);3:translate(150px,90px)"/>
<g data-show="0"><circle cx="76" cy="48" r="2.5" class="dB"/><circle cx="82" cy="44" r="2.5" class="dB"/></g>
<g data-show="3-"><circle cx="210" cy="140" r="16" fill="#be185d" fill-opacity=".4" class="pz"/><text x="236" y="144" class="s">trophoblast</text></g>
<g data-move="-180,-40" data-on="4-5" data-t="1.8s"><circle cx="204" cy="140" r="4.5" class="dP"/><circle cx="204" cy="140" r="4.5" class="dP"/></g>
<g data-move="20,140" data-on="4" data-t="2s"><circle cx="30" cy="100" r="4" class="dY"/></g>
<rect x="300" y="20" width="50" height="70" rx="8" fill="var(--card)" stroke="var(--line)" data-show="5-"/><text x="325" y="44" text-anchor="middle" class="s" data-show="5-">test</text><text x="325" y="70" text-anchor="middle" class="tR b" data-show="5-" style="font-size:16px">+</text>
<text x="180" y="12" text-anchor="middle" class="b" data-tx="0:fertilization in the ampulla;1:cleavage while traveling;2:blastocyst reaches the uterus;3:implantation (day 6–7);4:hCG rescues the corpus luteum;5:hCG detectable ~8 days;6:placenta takes over (weeks 8–10)"> </text>
<g data-show="6"><ellipse cx="230" cy="160" rx="40" ry="20" class="fR"/><text x="230" y="164" text-anchor="middle" class="s">placenta</text><text x="230" y="200" text-anchor="middle" class="tP b">makes its own progesterone</text></g>
<g transform="translate(300,120)"><circle cx="4" cy="4" r="3.5" class="dP"/><text x="10" y="8" class="s">hCG</text><circle cx="4" cy="18" r="3.5" class="dY"/><text x="10" y="22" class="s">progest.</text></g>
</svg>`);
