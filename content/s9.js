/* Unit 9 scenes: Integrated physiology */
MP.sc("exercise",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated whole-body response to running: heart, muscle blood flow, gut vessels and breathing">
<rect x="140" y="10" width="80" height="34" rx="12" class="fK" data-pulse="0"/><text x="180" y="31" text-anchor="middle" class="s">motor cortex</text>
<g data-tf="1:scale(1.12)"><path d="M180 90 C150 60 120 90 180 140 C240 90 210 60 180 90 Z" class="fR" data-pulse="1-6"/></g>
<text x="180" y="158" text-anchor="middle" class="b" data-tx="1:CO 5 → 20 L/min">CO 5 L/min</text>
<g data-move="0,30" data-on="0" data-t="1s"><circle cx="180" cy="46" r="4" class="dO"/><circle cx="180" cy="46" r="4" class="dO"/></g>
<rect x="10" y="180" width="120" height="70" rx="16" class="fR" fill-opacity=".25"/><text x="70" y="264" text-anchor="middle" class="s">leg muscle</text>
<rect x="30" y="206" width="80" height="12" rx="6" class="fR" data-tf="3:scaleY(1.7)"/><text x="70" y="200" text-anchor="middle" class="s" data-tx="3:dilated (adenosine, K⁺)">arteriole</text>
<rect x="230" y="180" width="120" height="70" rx="16" class="fO" fill-opacity=".25"/><text x="290" y="264" text-anchor="middle" class="s">gut & kidney</text>
<rect x="250" y="206" width="80" height="12" rx="6" class="fR" data-tf="4:scaleY(.45)"/><text x="290" y="200" text-anchor="middle" class="s" data-tx="4:vessels constrict">arteriole</text>
<g data-move="90,-100" data-on="2" data-t="1.4s"><circle cx="90" cy="190" r="5" class="dB"/><circle cx="80" cy="200" r="5" class="dB"/><circle cx="100" cy="196" r="5" class="dB"/></g>
<g data-move="-90,90" data-on="3-4" data-t="1.4s"><circle cx="160" cy="130" r="5" class="dR"/><circle cx="166" cy="124" r="5" class="dR"/></g>
<g data-tf="5:scale(1.15)"><ellipse cx="290" cy="90" rx="18" ry="30" class="fK" data-pulse="5"/><ellipse cx="326" cy="90" rx="18" ry="30" class="fK" data-pulse="5"/></g><text x="308" y="136" text-anchor="middle" class="s" data-tx="5:ventilation ↑">lungs</text>
<g data-move="0,26" data-on="6" data-t="1.3s"><circle cx="50" cy="210" r="4" class="dR"/><circle cx="70" cy="210" r="4" class="dR"/><circle cx="90" cy="210" r="4" class="dR"/></g>
<text x="10" y="24" class="b" style="font-size:10px" data-tx="0:central command;1:HR + contractility ↑;2:muscle pump ↑ venous return;3:local vasodilation;4:blood redistributed;5:breathing matches CO₂;6:O₂ unloaded (right shift)"> </text>
<text x="10" y="38" class="s" data-tx="3:TPR falls;6:heat, CO₂, H⁺ ↓ Hb affinity"> </text>
</svg>`);

MP.sc("altitude",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated acclimatization at high altitude with changing blood gases">
<path d="M0 200 L70 90 L110 140 L170 40 L240 150 L280 110 L360 200 Z" fill="#94a3b8" fill-opacity=".35"/><path d="M152 66 L170 40 L188 66 L178 60 L170 70 L162 60 Z" fill="#fff"/>
<text x="170" y="28" text-anchor="middle" class="s">4,000 m · Patm ≈ 460 mm Hg</text>
<g data-tf="2:scale(1.12);3:none;4:scale(1.12)"><ellipse cx="60" cy="236" rx="16" ry="24" class="fK" data-pulse="2,4"/><ellipse cx="92" cy="236" rx="16" ry="24" class="fK" data-pulse="2,4"/></g><text x="76" y="268" text-anchor="middle" class="s">lungs</text>
<rect x="130" y="216" width="50" height="40" rx="20" class="fR" fill-opacity=".35"/><text x="155" y="268" text-anchor="middle" class="s">kidney</text>
<g data-move="0,30" data-on="4" data-t="1.4s"><circle cx="155" cy="232" r="4.5" class="dB"/><circle cx="155" cy="232" r="4.5" class="dB"/></g>
<rect x="196" y="216" width="50" height="40" rx="10" class="fY"/><text x="221" y="268" text-anchor="middle" class="s">marrow</text>
<g data-move="0,-40" data-on="6" data-t="1.6s"><circle cx="212" cy="230" r="5" class="dR"/><circle cx="230" cy="230" r="5" class="dR"/></g>
<rect x="258" y="96" width="96" height="164" rx="10" fill="var(--card)" stroke="var(--line)"/>
<text x="266" y="116" class="s">PIO₂</text><text x="346" y="116" text-anchor="end" class="b" data-tx="0:≈ 86 ↓">150</text>
<text x="266" y="140" class="s">PaO₂</text><text x="346" y="140" text-anchor="end" class="b" data-tx="1:≈ 45 ↓;4:≈ 55;6:≈ 55">95</text>
<text x="266" y="164" class="s">PaCO₂</text><text x="346" y="164" text-anchor="end" class="b" data-tx="2:≈ 30 ↓;4:≈ 26">40</text>
<text x="266" y="188" class="s">pH</text><text x="346" y="188" text-anchor="end" class="b" data-tx="3:7.50 ↑;4:7.43">7.40</text>
<text x="266" y="212" class="s">2,3-BPG</text><text x="346" y="212" text-anchor="end" class="b" data-tx="5:↑">—</text>
<text x="266" y="236" class="s">Hct</text><text x="346" y="236" text-anchor="end" class="b" data-tx="6:↑ 50%">42%</text>
<text x="10" y="70" class="b" data-tx="0:thin air, FiO₂ still 21%;1:hypoxemia;2:carotid bodies → hyperventilation;3:respiratory alkalosis brakes breathing;4:kidneys dump HCO₃⁻ (acetazolamide);5:right shift: easier O₂ unloading;6:EPO → more red cells (weeks)"> </text>
</svg>`);

MP.sc("shock",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated comparison of shock types by cardiac output, SVR and wedge pressure">
<g data-tf="2:scale(.85);3:scale(.85);4:none;5:scale(.9);6:none"><path d="M80 70 C50 40 20 70 80 120 C140 70 110 40 80 70 Z" class="fR" data-fill="2:#94a3b8;4:#fca5a5"/></g><text x="80" y="140" text-anchor="middle" class="s">pump</text>
<rect x="150" y="60" width="90" height="16" rx="8" class="fR" fill-opacity=".4" data-tf="1:scaleY(.6);4:scaleY(1.9);5:scaleY(1.7);6:none"/><text x="195" y="96" text-anchor="middle" class="s">vessels (pipes)</text>
<rect x="264" y="20" width="60" height="100" rx="8" fill="none" stroke="var(--line)" stroke-width="2"/>
<rect x="266" y="22" width="56" height="96" rx="6" class="fR ob" data-tf="1:scaleY(.45);2:none;4:scaleY(.8);5:scaleY(.85);6:none"/><text x="294" y="136" text-anchor="middle" class="s">volume (tank)</text>
<g data-show="3"><rect x="40" y="56" width="80" height="80" rx="40" fill="none" stroke="#7c3aed" stroke-width="5" class="pz"/></g>
<rect x="10" y="156" width="340" height="80" rx="12" fill="var(--card)" stroke="var(--line)"/>
<text x="30" y="180" class="s">Cardiac output</text><text x="150" y="180" class="s">SVR</text><text x="250" y="180" class="s">PCWP</text>
<text x="30" y="210" class="b" style="font-size:18px" data-tx="0:—;1:↓;2:↓;3:↓;4:↑ early;5:↓;6:—">—</text>
<text x="150" y="210" class="b" style="font-size:18px" data-tx="0:—;1:↑;2:↑;3:↑;4:↓;5:↓;6:—">—</text>
<text x="250" y="210" class="b" style="font-size:18px" data-tx="0:—;1:↓;2:↑;3:± / ↑;4:↓ or nl;5:↓;6:—">—</text>
<text x="180" y="256" text-anchor="middle" class="b" data-tx="0:measure pump, pipes and filling;1:HYPOVOLEMIC: cold, clammy → fluids/blood;2:CARDIOGENIC: cold + lung crackles;3:OBSTRUCTIVE: tamponade, PE, pneumothorax;4:SEPTIC: warm, bounding → pressors;5:NEUROGENIC: warm, slow pulse;6:all end in lactic acidosis + organ failure"> </text>
<g data-move="0,-36" data-on="6" data-t="1.4s"><circle cx="40" cy="150" r="4" class="dY"/><circle cx="160" cy="150" r="4" class="dY"/><circle cx="300" cy="150" r="4" class="dY"/></g>
</svg>`);

MP.sc("agingpreg",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated pregnancy changes: blood volume, cardiac output, blood pressure, breathing, GFR, clotting and insulin resistance">
<g font-size="10">
<text x="16" y="24" class="b" data-op="0:1;1:.45">Plasma vs red cells</text>
<rect x="16" y="32" width="150" height="10" rx="5" fill="var(--soft)"/><rect x="16" y="32" width="150" height="10" rx="5" fill="#60a5fa" class="ol" data-tf="0:scaleX(.95)"/>
<rect x="16" y="46" width="150" height="10" rx="5" fill="var(--soft)"/><rect x="16" y="46" width="150" height="10" rx="5" fill="#dc2626" class="ol" data-tf="0:scaleX(.75)"/>
<text x="170" y="42" class="s">+45%</text><text x="170" y="56" class="s">+20% → dilutional anemia</text>
<text x="16" y="82" class="b" data-op="0:.45;1:1;2:.45">Cardiac output</text>
<rect x="16" y="90" width="150" height="10" rx="5" fill="var(--soft)"/><rect x="16" y="90" width="150" height="10" rx="5" fill="var(--acc)" class="ol" data-tf="0:scaleX(.6);1:scaleX(.9)"/><text x="170" y="100" class="s" data-show="1-">+30–50% · flow murmur</text>
<text x="16" y="126" class="b" data-op="0:.45;2:1;3:.45">SVR & blood pressure</text>
<rect x="16" y="134" width="150" height="10" rx="5" fill="var(--soft)"/><rect x="16" y="134" width="150" height="10" rx="5" fill="#7c3aed" class="ol" data-tf="0:scaleX(.6);2:scaleX(.42)"/><text x="170" y="144" class="s" data-show="2-">lowest in 2nd trimester</text>
<text x="16" y="170" class="b" data-op="0:.45;3:1;4:.45">Breathing · PaCO₂</text>
<g data-tf="3:scale(1.15)"><ellipse cx="40" cy="194" rx="10" ry="14" class="fK" data-pulse="3"/><ellipse cx="62" cy="194" rx="10" ry="14" class="fK" data-pulse="3"/></g><text x="80" y="198" class="s" data-tx="3:PaCO₂ 30 ↓">PaCO₂ 40</text>
<text x="200" y="170" class="b" data-op="0:.45;4:1;5:.45">GFR</text>
<rect x="200" y="178" width="140" height="10" rx="5" fill="var(--soft)"/><rect x="200" y="178" width="140" height="10" rx="5" fill="#16a34a" class="ol" data-tf="0:scaleX(.6);4:scaleX(.9)"/><text x="200" y="202" class="s" data-show="4-">+50% → creatinine falls</text>
<text x="16" y="230" class="b" data-op="0:.45;5:1;6:.45">Clotting</text><text x="80" y="230" class="s" data-tx="5:fibrinogen ↑ factors ↑ → VTE risk">normal</text>
<text x="16" y="256" class="b" data-op="0:.45;6:1">Insulin</text><text x="80" y="256" class="s" data-tx="6:hPL → insulin resistance → gestational diabetes">normal</text>
</g>
<g data-show="5"><circle cx="300" cy="228" r="7" class="dR"/><circle cx="314" cy="234" r="7" class="dR"/><circle cx="306" cy="244" r="7" class="dR"/><path d="M290 222 L328 250 M296 252 L324 222" stroke="#ca8a04" stroke-width="2"/></g>
</svg>`);
