/* Unit 5 scenes: Renal physiology and acid–base */
MP.sc("gfr",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated glomerulus: filtration, the filtration barrier and arteriolar control of GFR">
<path d="M180 40 Q290 40 290 130 Q290 220 180 220 Q100 220 80 170" stroke="#94a3b8" stroke-width="12" fill="none"/>
<text x="352" y="234" text-anchor="end" class="s">Bowman's capsule</text>
<rect x="0" y="96" width="110" height="24" rx="10" class="fR" fill-opacity=".35" data-tf="4:scaleY(.6);6:none"/><text x="10" y="90" class="s">afferent</text>
<rect x="0" y="136" width="110" height="18" rx="9" class="fR" fill-opacity=".35" data-tf="6:scaleY(.6)"/><text x="10" y="168" class="s">efferent</text>
<circle cx="180" cy="128" r="56" class="fR" fill-opacity=".25"/><text x="180" y="132" text-anchor="middle" class="s">capillary tuft</text>
<g data-move="120,10" data-on="0" data-t="1.4s"><circle cx="10" cy="108" r="5" class="dR"/><circle cx="10" cy="108" r="5" class="dR"/></g>
<g data-move="70,-40" data-on="1-3,6" data-t="1.5s"><circle cx="200" cy="110" r="4.5" class="dB"/><circle cx="210" cy="130" r="4.5" class="dB"/><circle cx="190" cy="150" r="4.5" class="dB"/></g>
<g data-move="-40,170" data-on="3" data-t="2.2s"><circle cx="110" cy="40" r="4" class="dB"/><circle cx="110" cy="40" r="4" class="dB"/></g>
<g data-show="2"><rect x="216" y="100" width="9" height="9" rx="2" class="dY"/><rect x="220" y="140" width="9" height="9" rx="2" class="dY"/><text x="250" y="96" class="tO b" style="font-size:10px">albumin held back</text><text x="250" y="110" class="s">size + negative charge</text></g>
<rect x="60" y="66" width="34" height="20" rx="6" class="fG" data-pulse="5"/><text x="77" y="60" text-anchor="middle" class="s">macula densa</text>
<g data-move="-50,30" data-on="5" data-t="1.4s"><circle cx="70" cy="80" r="4" class="dG"/></g>
<text x="180" y="22" text-anchor="middle" class="b" data-tx="0:renal blood flow ≈ 1.2 L/min;1:Pgc 50 pushes fluid out;2:barrier: endothelium · GBM · podocytes;3:GFR ≈ 125 mL/min (180 L/day);4:BP ↑ → afferent constricts (myogenic);5:NaCl ↑ → adenosine → afferent constricts;6:Ang II constricts efferent → GFR held">glomerulus</text>
<text x="180" y="252" text-anchor="middle" class="tR b" data-show="6">ACE inhibitors remove this support</text>
<text x="180" y="252" text-anchor="middle" class="tB b" data-show="3">filtration fraction = GFR/RPF ≈ 20%</text>
</svg>`);

MP.sc("tubule",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated nephron highlighting what each segment reabsorbs and secretes">
<path d="M30 40 L130 40" stroke="#2563eb" stroke-width="12" stroke-linecap="round" data-op="0:1;1:.15"/>
<path d="M130 40 L130 190" stroke="#2563eb" stroke-width="8" data-op="0:.15;1:1;2:.15"/>
<path d="M150 190 L150 70" stroke="#dc2626" stroke-width="12" data-op="0:.15;2:1;3:.15"/>
<path d="M130 190 Q140 206 150 190" stroke="#94a3b8" stroke-width="8" fill="none"/>
<path d="M150 70 L150 40 L240 40" stroke="#16a34a" stroke-width="12" fill="none" data-op="0:.15;3:1;4:.15"/>
<path d="M240 40 L290 40 L290 240" stroke="#7c3aed" stroke-width="14" fill="none" data-op="0:.15;4:1;6:.4"/>
<text x="60" y="28" class="s">PCT</text><text x="90" y="120" class="s" text-anchor="end">thin desc.</text><text x="158" y="140" class="s">TAL</text><text x="196" y="30" class="s">DCT</text><text x="298" y="150" class="s">collecting duct</text>
<g data-move="0,40" data-on="0" data-t="1.4s"><circle cx="50" cy="46" r="4" class="dY"/><circle cx="80" cy="46" r="4" class="dG"/><circle cx="110" cy="46" r="4" class="dB"/></g>
<g data-move="-40,0" data-on="1" data-t="1.4s"><circle cx="126" cy="100" r="4" class="dB"/><circle cx="126" cy="150" r="4" class="dB"/></g>
<g data-move="40,0" data-on="2" data-t="1.4s"><circle cx="156" cy="100" r="4" class="dY"/><circle cx="156" cy="130" r="4" class="dR"/><circle cx="156" cy="160" r="4" class="dG"/></g>
<g data-move="0,40" data-on="3" data-t="1.4s"><circle cx="190" cy="46" r="4" class="dY"/><circle cx="220" cy="46" r="4" class="dO"/></g>
<g data-move="40,0" data-on="4" data-t="1.4s"><circle cx="296" cy="90" r="4" class="dY"/><circle cx="296" cy="140" r="4" class="dB"/></g>
<g data-move="-30,0" data-on="4" data-t="1.4s"><circle cx="330" cy="115" r="4" class="dR"/></g>
<g data-move="-30,0" data-on="5" data-t="1.4s"><circle cx="330" cy="100" r="4" class="dP"/><circle cx="330" cy="160" r="4" class="dP"/></g>
<g data-move="0,30" data-on="6" data-t="1.6s"><circle cx="290" cy="234" r="4" class="dY"/></g>
<rect x="10" y="214" width="260" height="50" rx="10" class="fN" fill-opacity=".6"/>
<text x="20" y="234" class="b" data-tx="0:PCT: 65% Na⁺ & water, all glucose, HCO₃⁻;1:Thin descending: water out only;2:TAL: NKCC2 — Na⁺ K⁺ 2Cl⁻; no water;3:DCT: NCC (Na⁺ Cl⁻); PTH → Ca²⁺ in;4:Principal: ENaC Na⁺ in, ROMK K⁺ out, AQP2;5:α-intercalated: secrete H⁺, reclaim HCO₃⁻;6:Final urine: under 1% of filtered Na⁺">PCT</text>
<text x="20" y="252" class="s" data-tx="0:acetazolamide · SGLT2 inhibitors act here;1:fluid becomes concentrated;2:loop diuretics · Ca²⁺/Mg²⁺ follow the + lumen;3:thiazides act here;4:aldosterone ↑; amiloride, spironolactone;5:aldosterone stimulates them;6:fine-tuned by aldosterone and ADH">drugs</text>
<g transform="translate(212,62)"><circle cx="4" cy="4" r="3.5" class="dY"/><text x="10" y="8" class="s">Na⁺</text><circle cx="4" cy="18" r="3.5" class="dR"/><text x="10" y="22" class="s">K⁺</text><circle cx="4" cy="32" r="3.5" class="dB"/><text x="10" y="36" class="s">H₂O</text><circle cx="40" cy="4" r="3.5" class="dG"/><text x="46" y="8" class="s">Cl⁻/glu</text><circle cx="40" cy="18" r="3.5" class="dO"/><text x="46" y="22" class="s">Ca²⁺</text><circle cx="40" cy="32" r="3.5" class="dP"/><text x="46" y="36" class="s">H⁺</text></g>
</svg>`);

MP.sc("conc",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated ADH action: aquaporin-2 insertion and water reabsorption into the hypertonic medulla">
<defs><linearGradient id="medG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fef3c7"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs>
<rect x="150" y="10" width="210" height="240" fill="url(#medG)" fill-opacity=".45"/>
<text x="354" y="24" text-anchor="end" class="s">cortex 300</text><text x="354" y="200" text-anchor="end" class="b">inner medulla</text><text x="354" y="214" text-anchor="end" class="b">1,200 mOsm</text>
<rect x="10" y="10" width="110" height="60" rx="14" class="fK" data-pulse="0-1"/><text x="65" y="34" text-anchor="middle" class="s">hypothalamus</text><text x="65" y="50" text-anchor="middle" class="s">→ posterior pituitary</text>
<text x="65" y="92" text-anchor="middle" class="b" data-tx="0:plasma osm ↑ 295;6:plasma osm back to 285">plasma osm 285</text>
<g data-move="120,60" data-on="1" data-t="1.6s"><circle cx="90" cy="70" r="4.5" class="dK"/><circle cx="90" cy="70" r="4.5" class="dK"/></g>
<rect x="180" y="40" width="60" height="200" rx="12" class="fN"/><text x="210" y="30" text-anchor="middle" class="s">collecting duct</text>
<rect x="236" y="80" width="12" height="20" rx="3" class="fK" data-pulse="2"/><text x="262" y="94" class="s">V₂</text>
<g data-tf="0:translate(16px,0px);3:none"><rect x="180" y="120" width="10" height="16" rx="3" class="fB"/><rect x="180" y="160" width="10" height="16" rx="3" class="fB"/><rect x="180" y="200" width="10" height="16" rx="3" class="fB"/></g>
<text x="214" y="114" text-anchor="middle" class="s" data-tx="2:cAMP → PKA;3:AQP2 inserted">cell</text>
<g data-move="-60,0" data-on="4-5" data-t="1.6s"><circle cx="176" cy="128" r="4.5" class="dB"/><circle cx="176" cy="168" r="4.5" class="dB"/><circle cx="176" cy="208" r="4.5" class="dB"/></g>
<path d="M60 240 L60 120 Q80 100 100 120 L100 240" stroke="#dc2626" stroke-width="6" fill="none" data-op="0:.2;5:1"/><text x="80" y="256" text-anchor="middle" class="s" data-op="0:.2;5:1">vasa recta</text>
<rect x="196" y="230" width="28" height="22" rx="4" class="fY" data-fill="6:#f59e0b"/><text x="230" y="258" class="b" data-tx="6:1,200 mOsm">urine</text>
<text x="80" y="200" text-anchor="middle" class="tB b" data-show="4" style="font-size:10px">water drawn</text><text x="80" y="214" text-anchor="middle" class="tB b" data-show="4" style="font-size:10px">into medulla</text>
</svg>`);

MP.sc("kca",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated potassium handling: shift into cells with insulin and beta-2, then secretion by principal cells">
<rect x="130" y="10" width="100" height="240" rx="14" class="fR" fill-opacity=".2"/><text x="180" y="28" text-anchor="middle" class="s">blood</text>
<text x="180" y="50" text-anchor="middle" class="b" data-tx="0:K⁺ 5.6 ↑;2:K⁺ 4.9;5:K⁺ 4.4;6:K⁺ 4.2 ✓">K⁺ 4.2</text>
<g data-show="0-1"><circle cx="160" cy="80" r="4.5" class="dR"/><circle cx="196" cy="96" r="4.5" class="dR"/><circle cx="170" cy="120" r="4.5" class="dR"/><circle cx="200" cy="140" r="4.5" class="dR"/><circle cx="160" cy="160" r="4.5" class="dR"/></g>
<rect x="10" y="60" width="100" height="120" rx="20" class="fK" fill-opacity=".35"/><text x="60" y="54" text-anchor="middle" class="s">muscle & liver</text>
<circle cx="110" cy="120" r="11" class="fO" data-pulse="1-2"/><text x="110" y="123" text-anchor="middle" style="font-size:6px">pump</text>
<g data-move="-60,0" data-on="1-2" data-t="1.4s"><circle cx="150" cy="100" r="4.5" class="dR"/><circle cx="150" cy="130" r="4.5" class="dR"/><circle cx="150" cy="150" r="4.5" class="dR"/></g>
<text x="60" y="200" text-anchor="middle" class="b" data-tx="1:insulin ↑;2:+ β₂ (epinephrine);3:—">—</text>
<rect x="250" y="20" width="90" height="40" rx="12" class="fY" data-pulse="3"/><text x="295" y="44" text-anchor="middle" class="s">aldosterone</text>
<g data-move="0,70" data-on="3" data-t="1.4s"><circle cx="295" cy="62" r="4" class="dY"/></g>
<rect x="250" y="120" width="90" height="80" rx="12" class="fN"/><text x="295" y="216" text-anchor="middle" class="s">principal cell</text>
<g data-move="-40,0" data-on="4-5" data-t="1.4s"><circle cx="350" cy="140" r="4.5" class="dY"/></g>
<g data-move="50,0" data-on="4-5" data-t="1.4s"><circle cx="240" cy="170" r="4.5" class="dR"/><circle cx="240" cy="180" r="4.5" class="dR"/></g>
<text x="350" y="112" text-anchor="end" class="s">urine →</text>
<text x="180" y="240" text-anchor="middle" class="tB b" data-show="5">more distal flow → more K⁺ secreted</text>
<text x="180" y="240" text-anchor="middle" class="tR b" data-show="0">a K⁺-rich meal enters the blood</text>
<text x="180" y="240" text-anchor="middle" class="tG b" data-show="6">90% of daily K⁺ leaves in urine</text>
<g transform="translate(16,226)"><circle cx="4" cy="4" r="4" class="dR"/><text x="12" y="8" class="s">K⁺</text><circle cx="40" cy="4" r="4" class="dY"/><text x="48" y="8" class="s">Na⁺</text></g>
</svg>`);

MP.sc("acidbase",`<svg viewBox="0 0 360 270" role="img" aria-label="Worked blood gas example solved step by step">
<rect x="10" y="10" width="160" height="200" rx="12" class="fN"/>
<text x="20" y="30" class="b">Lab slip · child with diarrhea</text>
<rect x="16" y="40" width="148" height="22" rx="6" class="hl" data-show="0"/><text x="24" y="56">pH</text><text x="156" y="56" text-anchor="end" class="b">7.24</text>
<rect x="16" y="66" width="148" height="22" rx="6" class="hl" data-show="1-2"/><text x="24" y="82">HCO₃⁻</text><text x="156" y="82" text-anchor="end" class="b">12</text>
<rect x="16" y="92" width="148" height="22" rx="6" class="hl" data-show="2"/><text x="24" y="108">PaCO₂</text><text x="156" y="108" text-anchor="end" class="b">26</text>
<rect x="16" y="118" width="148" height="22" rx="6" class="hl" data-show="3"/><text x="24" y="134">Na⁺</text><text x="156" y="134" text-anchor="end" class="b">136</text>
<rect x="16" y="144" width="148" height="22" rx="6" class="hl" data-show="3"/><text x="24" y="160">Cl⁻</text><text x="156" y="160" text-anchor="end" class="b">116</text>
<text x="24" y="196" class="s">K⁺ 3.0</text>
<rect x="180" y="10" width="170" height="200" rx="12" fill="var(--card)" stroke="var(--line)"/>
<text x="190" y="32" class="b">Working</text>
<text x="190" y="56" data-show="0-" class="tR">1. 7.24 → acidemia</text>
<text x="190" y="80" data-show="1-" class="tR">2. HCO₃⁻ low → metabolic</text>
<text x="190" y="104" data-show="2-">3. 1.5×12 + 8 = 26 ✓</text><text x="204" y="118" class="s" data-show="2-">compensation appropriate</text>
<text x="190" y="142" data-show="3-">4. AG = 136 − 128 = 8</text><text x="204" y="156" class="s" data-show="3-">normal anion gap</text>
<text x="190" y="180" data-show="5-" class="tG b">5. Normal-AG: diarrhea ✓</text>
<text x="190" y="200" data-show="6-" class="s">6. Δ-Δ not needed (AG normal)</text>
<rect x="10" y="220" width="340" height="44" rx="10" class="fY" fill-opacity=".35" data-show="4-5"/>
<text x="20" y="238" class="b" data-show="4" style="font-size:10px">High AG (MUDPILES): methanol, uremia, DKA, propylene</text><text x="20" y="254" class="b" data-show="4" style="font-size:10px">glycol, iron/INH, lactate, ethylene glycol, salicylates</text>
<text x="20" y="238" class="b" data-show="5" style="font-size:10px">Normal AG (HARDASS): hyperalimentation, acetazolamide,</text><text x="20" y="254" class="b" data-show="5" style="font-size:10px">RTA, diarrhea, Addison, spironolactone, saline</text>
<text x="180" y="244" text-anchor="middle" class="tB b" data-show="6">Answer: normal-AG metabolic acidosis, compensated</text>
</svg>`);
