/* Unit 4 scenes: Respiratory physiology */
MP.sc("lungvol",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated chest: diaphragm, pleural and alveolar pressures and airflow during a breath">
<rect x="100" y="4" width="20" height="56" rx="6" class="fN" data-tf="6:scaleX(.55)"/><text x="126" y="20" class="s">trachea</text>
<path d="M60 40 Q20 60 22 130 Q24 200 60 210 L210 210 Q196 200 198 130 Q200 60 160 40 Z" class="fN" fill-opacity=".4"/>
<g data-tf="0:scale(1.08);3:scale(1.12);4:none;6:scale(.9)"><ellipse cx="78" cy="125" rx="40" ry="66" class="fK"/><ellipse cx="142" cy="125" rx="40" ry="66" class="fK"/></g>
<path d="M20 210 Q110 160 200 210" stroke="#be185d" stroke-width="4" fill="none" data-tf="0:translate(0px,22px);4:none"/>
<text x="110" y="236" text-anchor="middle" class="s" data-tx="0:diaphragm contracts ↓;4:diaphragm relaxes ↑;6:abdominal muscles push up">diaphragm</text>
<g data-move="0,60" data-on="3" data-t="1.3s"><circle cx="106" cy="0" r="5" class="dB"/><circle cx="114" cy="6" r="5" class="dB"/><circle cx="110" cy="-6" r="5" class="dB"/></g>
<g data-move="0,-70" data-on="5-6" data-t="1.3s"><circle cx="106" cy="70" r="5" class="dB"/><circle cx="114" cy="76" r="5" class="dB"/></g>
<g data-show="6"><path d="M110 250 L110 222" class="ar"/><path d="M60 250 L60 226" class="ar"/><path d="M160 250 L160 226" class="ar"/></g>
<text x="232" y="40" class="b">Pressures (cm H₂O)</text>
<text x="232" y="68" class="s">Intrapleural</text><text x="340" y="68" text-anchor="end" class="b" data-tx="1:−8;4:−5;6:+10">−5</text>
<text x="232" y="96" class="s">Alveolar</text><text x="340" y="96" text-anchor="end" class="b" data-tx="2:−1;4:0;5:+1;6:+20">0</text>
<text x="232" y="124" class="s">Airflow</text><text x="340" y="124" text-anchor="end" class="b" data-tx="3:in ↓;4:—;5:out ↑;6:out ↑↑">—</text>
<text x="232" y="152" class="s">Muscles</text><text x="340" y="152" text-anchor="end" class="b" data-tx="0:diaphragm;4:passive;6:abdominals">—</text>
<text x="232" y="196" class="tR b" data-show="1-2" style="font-size:10px">negative pressure</text><text x="232" y="210" class="tR b" data-show="1-2" style="font-size:10px">pulls air in</text>
<text x="232" y="196" class="tB b" data-show="5" style="font-size:10px">elastic recoil</text><text x="232" y="210" class="tB b" data-show="5" style="font-size:10px">pushes air out</text>
<text x="232" y="196" class="tR b" data-show="6" style="font-size:10px">airways squeezed</text><text x="232" y="210" class="tR b" data-show="6" style="font-size:10px">(dynamic compression)</text>
</svg>`);

MP.sc("compliance",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated small and large alveoli showing surface tension, Laplace's law and the effect of surfactant">
<path d="M180 250 L180 180 M180 180 L90 120 M180 180 L270 110" stroke="#94a3b8" stroke-width="10" stroke-linecap="round" fill="none"/>
<g data-tf="2:scale(.35);3:none;6:scale(.3)"><circle cx="90" cy="96" r="34" class="fK" data-fill="6:#cbd5e1"/></g>
<g data-tf="2:scale(1.15);3:none;6:scale(.4)"><circle cx="270" cy="80" r="56" class="fK" data-fill="6:#cbd5e1"/></g>
<text x="90" y="160" text-anchor="middle" class="s">small alveolus</text><text x="270" y="156" text-anchor="middle" class="s">large alveolus</text>
<g data-show="0-2"><path d="M50 96 L64 96 M130 96 L116 96 M90 56 L90 70" class="ar"/><path d="M206 80 L222 80 M334 80 L318 80 M270 16 L270 32" class="ar"/></g>
<text x="90" y="40" text-anchor="middle" class="tR b" data-show="1-2">P = 2T/r → high</text><text x="270" y="12" text-anchor="middle" class="tB b" data-show="1-2">lower P</text>
<g data-move="140,-10" data-on="2" data-t="1.6s"><circle cx="100" cy="100" r="5" class="dB"/><circle cx="96" cy="90" r="5" class="dB"/></g>
<g data-show="3-5"><circle cx="64" cy="76" r="4" class="dY"/><circle cx="116" cy="76" r="4" class="dY"/><circle cx="64" cy="116" r="4" class="dY"/><circle cx="116" cy="116" r="4" class="dY"/><circle cx="90" cy="64" r="4" class="dY"/><circle cx="90" cy="128" r="4" class="dY"/>
<circle cx="226" cy="44" r="4" class="dY"/><circle cx="314" cy="44" r="4" class="dY"/><circle cx="226" cy="116" r="4" class="dY"/><circle cx="314" cy="116" r="4" class="dY"/></g>
<rect x="24" y="190" width="40" height="22" rx="8" class="fG" data-pulse="3"/><text x="44" y="205" text-anchor="middle" style="font-size:8px">type II</text>
<g data-move="40,-80" data-on="3" data-t="1.8s"><circle cx="50" cy="186" r="4" class="dY"/><circle cx="40" cy="190" r="4" class="dY"/></g>
<text x="180" y="230" text-anchor="middle" class="tR b" data-show="0">surface tension pulls every alveolus inward</text>
<text x="180" y="230" text-anchor="middle" class="tR b" data-show="2">no surfactant: small empties into big → collapse</text>
<text x="180" y="230" text-anchor="middle" class="tO b" data-show="3">surfactant (lecithin) secreted</text>
<text x="180" y="230" text-anchor="middle" class="tG b" data-show="4">packs tighter in small alveoli → T falls most</text>
<text x="180" y="230" text-anchor="middle" class="tG b" data-show="5">lungs inflate easily: compliance ↑</text>
<text x="180" y="230" text-anchor="middle" class="tR b" data-show="6">premature baby: no surfactant → NRDS</text>
<g transform="translate(250,196)"><circle cx="4" cy="4" r="4" class="dY"/><text x="12" y="8" class="s">surfactant</text><circle cx="4" cy="18" r="4" class="dB"/><text x="12" y="22" class="s">air</text></g>
</svg>`);

MP.sc("gasx",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated oxygen moving from the alveolus across the membrane onto hemoglobin">
<rect x="10" y="10" width="340" height="90" rx="14" class="fB" fill-opacity=".15"/><text x="20" y="28" class="s">alveolus</text>
<text x="340" y="30" text-anchor="end" class="b" data-tx="0:PIO₂ 150 (inspired);1:PAO₂ ≈ 100;5:PAO₂ 100 vs PaO₂ 95">air</text>
<g data-show="1-"><circle cx="300" cy="60" r="4.5" class="dN"/><circle cx="320" cy="76" r="4.5" class="dN"/><text x="300" y="92" class="s">CO₂ added</text></g>
<rect x="10" y="100" width="340" height="14" class="fY"/><text x="180" y="111" text-anchor="middle" class="s" style="font-size:8px">alveolar wall · interstitium · capillary wall</text>
<rect x="10" y="114" width="340" height="110" rx="14" class="fR" fill-opacity=".15"/><text x="20" y="214" class="s">pulmonary capillary</text>
<g data-tf="4:scale(1.06)"><ellipse cx="200" cy="170" rx="44" ry="26" class="fR" data-fill="4:#ef4444"/></g><text x="200" y="174" text-anchor="middle" class="s" style="fill:#7f1d1d">RBC · Hb</text>
<g data-show="0-"><circle cx="60" cy="50" r="5" class="dR"/><circle cx="90" cy="70" r="5" class="dR"/><circle cx="130" cy="44" r="5" class="dR"/><circle cx="170" cy="66" r="5" class="dR"/><circle cx="220" cy="48" r="5" class="dR"/></g>
<g data-move="0,76" data-on="2-3" data-t="1.6s"><circle cx="80" cy="60" r="5" class="dR"/><circle cx="120" cy="60" r="5" class="dR"/><circle cx="160" cy="60" r="5" class="dR"/></g>
<g data-show="3-"><circle cx="70" cy="150" r="4" class="dR"/><circle cx="110" cy="180" r="4" class="dR"/><text x="90" y="200" text-anchor="middle" class="s">dissolved O₂</text></g>
<g data-move="80,30" data-on="4" data-t="1.6s"><circle cx="110" cy="140" r="5" class="dR"/><circle cx="120" cy="150" r="5" class="dR"/></g>
<text x="180" y="246" text-anchor="middle" class="tR b" data-show="2">Fick: area × gradient ÷ thickness</text>
<text x="180" y="246" text-anchor="middle" class="tR b" data-show="4">Hb saturated in the first ⅓ of the capillary</text>
<text x="180" y="246" text-anchor="middle" class="b" data-show="5">normal A–a gradient 5–15 mm Hg (shunt)</text>
<g transform="translate(270,204)"><circle cx="4" cy="4" r="4" class="dR"/><text x="12" y="8" class="s">O₂</text><circle cx="40" cy="4" r="4" class="dN"/><text x="48" y="8" class="s">CO₂</text></g>
</svg>`);

MP.sc("vq",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated upright lung showing V/Q from apex to base, dead space, shunt and hypoxic vasoconstriction">
<path d="M90 20 Q40 40 36 130 Q34 210 70 220 L150 220 Q166 140 150 40 Q130 14 90 20 Z" class="fK" fill-opacity=".25"/>
<rect x="36" y="20" width="124" height="66" fill="#fde68a" fill-opacity=".35" data-op="0:0;1:1;2:0"/>
<rect x="36" y="86" width="124" height="66" fill="#86efac" fill-opacity=".35" data-op="0:0;2:1;3:0"/>
<rect x="36" y="152" width="124" height="68" fill="#93c5fd" fill-opacity=".35" data-op="0:0;3:1;4:0"/>
<g data-show="0-3"><text x="170" y="56" class="b" data-op="0:.4;1:1;2:.4">Apex V/Q ≈ 3</text><text x="170" y="70" class="s">PAO₂ high (TB likes it)</text>
<text x="170" y="122" class="b" data-op="0:.4;2:1;3:.4">Middle V/Q ≈ 1</text>
<text x="170" y="190" class="b" data-op="0:.4;3:1;4:.4">Base V/Q ≈ 0.6</text><text x="170" y="204" class="s">most blood + most air</text>
</g><path d="M20 30 L20 210" class="ar" data-show="0"/><text x="14" y="236" class="tR b" data-show="0">gravity: blood pools at the base</text>
<g data-show="4-6"><rect x="200" y="20" width="150" height="230" rx="12" fill="var(--card)" stroke="var(--line)"/>
<circle cx="275" cy="80" r="34" class="fB" data-fill="5:#f87171;6:#94a3b8"/>
<text x="275" y="84" text-anchor="middle" class="s" data-tx="4:ventilated;5:full of pus;6:low O₂">ventilated</text>
<path d="M220 170 Q275 120 330 170" stroke="#dc2626" stroke-width="10" fill="none" stroke-linecap="round" data-tf="6:scaleY(.5)"/>
<rect x="266" y="146" width="18" height="14" rx="3" fill="#1e293b" data-show="4"/>
<text x="275" y="200" text-anchor="middle" class="b" data-tx="4:clot: no blood flow;5:blood flows past;6:vessel constricts">capillary</text>
<text x="275" y="226" text-anchor="middle" class="tR b" data-tx="4:V/Q = ∞ dead space;5:V/Q = 0 shunt;6:blood diverted to good areas">—</text></g>
<g data-move="0,-46" data-on="4" data-t="1.4s"><circle cx="275" cy="30" r="4" class="dB"/></g>
<g data-move="110,0" data-on="5" data-t="1.6s"><circle cx="222" cy="168" r="5" class="dN"/><circle cx="222" cy="168" r="5" class="dN"/></g>
</svg>`);

MP.sc("o2",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated red blood cell carrying CO2 as bicarbonate with the chloride shift">
<rect x="0" y="20" width="70" height="200" rx="10" class="fO" fill-opacity=".25" data-op="5:.3"/><text x="35" y="14" text-anchor="middle" class="s">tissue</text>
<rect x="290" y="20" width="70" height="200" rx="10" class="fB" fill-opacity=".2" data-op="0:.3;5:1"/><text x="325" y="14" text-anchor="middle" class="s">alveolus</text>
<ellipse cx="180" cy="120" rx="80" ry="64" class="fR" fill-opacity=".25"/><text x="180" y="200" text-anchor="middle" class="s">red blood cell</text>
<circle cx="150" cy="96" r="18" class="fG" data-pulse="1"/><text x="150" y="99" text-anchor="middle" style="font-size:8px">CA</text>
<rect x="190" y="120" width="44" height="26" rx="8" class="fR" data-pulse="2"/><text x="212" y="137" text-anchor="middle" style="font-size:9px">Hb</text>
<rect x="250" y="100" width="14" height="34" rx="5" class="fP" data-pulse="3"/><text x="270" y="96" class="s">band 3</text>
<g data-move="100,-10" data-on="0" data-t="1.6s"><circle cx="40" cy="100" r="5" class="dN"/><circle cx="40" cy="120" r="5" class="dN"/><circle cx="40" cy="140" r="5" class="dN"/></g>
<text x="150" y="70" text-anchor="middle" class="b" data-show="1-2" style="font-size:10px">CO₂ + H₂O → H⁺ + HCO₃⁻</text>
<g data-move="44,34" data-on="2" data-t="1.4s"><circle cx="160" cy="104" r="4" class="dR"/><circle cx="156" cy="96" r="4" class="dR"/></g>
<g data-move="110,0" data-on="3" data-t="1.6s"><circle cx="164" cy="112" r="4.5" class="dB"/><circle cx="164" cy="112" r="4.5" class="dB"/></g>
<g data-move="-50,0" data-on="3" data-t="1.6s"><circle cx="286" cy="130" r="4.5" class="dG"/><circle cx="286" cy="130" r="4.5" class="dG"/></g>
<g data-show="4"><text x="180" y="236" text-anchor="middle" class="b">70% HCO₃⁻ · 20% carbamino-Hb · 10% dissolved</text></g>
<g data-move="-120,0" data-on="5" data-t="1.6s"><circle cx="300" cy="80" r="5" class="dR"/><circle cx="300" cy="150" r="5" class="dR"/></g>
<g data-move="120,0" data-on="5" data-t="1.6s"><circle cx="170" cy="110" r="5" class="dN"/><circle cx="170" cy="130" r="5" class="dN"/></g>
<text x="180" y="236" text-anchor="middle" class="tR b" data-show="2">H⁺ binds Hb → O₂ released (Bohr effect)</text>
<text x="180" y="236" text-anchor="middle" class="tP b" data-show="3">chloride shift: HCO₃⁻ out, Cl⁻ in</text>
<text x="180" y="236" text-anchor="middle" class="tB b" data-show="5">in the lung: O₂ in, CO₂ out (Haldane)</text>
<g transform="translate(70,244)"><circle cx="4" cy="4" r="4" class="dN"/><text x="12" y="8" class="s">CO₂</text><circle cx="44" cy="4" r="4" class="dR"/><text x="52" y="8" class="s">H⁺/O₂</text><circle cx="94" cy="4" r="4" class="dB"/><text x="102" y="8" class="s">HCO₃⁻</text><circle cx="148" cy="4" r="4" class="dG"/><text x="156" y="8" class="s">Cl⁻</text></g>
</svg>`);

MP.sc("control",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated CO2 crossing the blood-brain barrier, lowering CSF pH and driving breathing">
<rect x="10" y="10" width="200" height="90" rx="14" class="fK" fill-opacity=".25"/><text x="20" y="28" class="s">medulla</text>
<rect x="96" y="36" width="70" height="26" rx="8" class="fK" data-pulse="3-4"/><text x="131" y="53" text-anchor="middle" style="font-size:8px">chemoreceptor</text>
<rect x="10" y="100" width="200" height="40" fill="#bae6fd" fill-opacity=".45"/><text x="20" y="124" class="s" data-tx="2:CSF pH ↓;5:CSF pH back up;6:CSF HCO₃⁻ ↑ (chronic)">CSF</text>
<line x1="10" y1="140" x2="210" y2="140" stroke="#7c3aed" stroke-width="3" stroke-dasharray="8 4"/><text x="206" y="136" text-anchor="end" class="s">blood–brain barrier</text>
<rect x="10" y="144" width="200" height="40" rx="8" class="fR" fill-opacity=".3"/><text x="20" y="168" class="s" data-tx="0:blood: PaCO₂ ↑;5:PaCO₂ falling">blood</text>
<g data-show="0-4"><circle cx="80" cy="166" r="4.5" class="dN"/><circle cx="120" cy="160" r="4.5" class="dN"/><circle cx="160" cy="170" r="4.5" class="dN"/></g>
<g data-show="0-1"><circle cx="180" cy="160" r="4" class="dR"/><circle cx="196" cy="170" r="4" class="dB"/><text x="188" y="194" text-anchor="middle" class="s">H⁺ & HCO₃⁻ blocked</text></g>
<g data-move="0,-46" data-on="1" data-t="1.4s"><circle cx="80" cy="166" r="4.5" class="dN"/><circle cx="120" cy="166" r="4.5" class="dN"/></g>
<g data-show="2-4"><circle cx="70" cy="118" r="4" class="dR"/><circle cx="104" cy="124" r="4" class="dR"/><circle cx="150" cy="116" r="4" class="dR"/><circle cx="180" cy="124" r="4" class="dR"/></g>
<g data-show="6"><circle cx="70" cy="118" r="4" class="dB"/><circle cx="104" cy="124" r="4" class="dB"/><circle cx="150" cy="116" r="4" class="dB"/></g>
<path d="M166 50 Q240 60 260 110" class="ln" stroke-dasharray="4 3"/><text x="232" y="62" class="s">phrenic</text>
<g data-move="90,58" data-on="4-5" data-t="1s"><circle cx="168" cy="50" r="4" class="dO"/><circle cx="168" cy="50" r="4" class="dO"/></g>
<g data-tf="5:scale(1.12)"><ellipse cx="270" cy="160" rx="26" ry="44" class="fK" data-pulse="5"/><ellipse cx="324" cy="160" rx="26" ry="44" class="fK" data-pulse="5"/></g>
<text x="297" y="224" text-anchor="middle" class="s" data-tx="5:faster, deeper breathing">lungs</text>
<text x="110" y="226" text-anchor="middle" class="tR b" data-show="1">CO₂ diffuses freely into CSF</text>
<text x="110" y="226" text-anchor="middle" class="tR b" data-show="3">central chemoreceptors fire</text>
<text x="110" y="226" text-anchor="middle" class="tB b" data-show="6">CO₂ retainers rely on hypoxic drive</text>
<g transform="translate(14,240)"><circle cx="4" cy="4" r="4" class="dN"/><text x="12" y="8" class="s">CO₂</text><circle cx="44" cy="4" r="4" class="dR"/><text x="52" y="8" class="s">H⁺</text><circle cx="78" cy="4" r="4" class="dB"/><text x="86" y="8" class="s">HCO₃⁻</text></g>
</svg>`);
