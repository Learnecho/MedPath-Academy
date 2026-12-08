/* Unit 3 scenes: Cardiovascular physiology */
MP.sc("ecg",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated heart conduction system with the matching ECG trace">
<rect x="60" y="20" width="110" height="62" rx="18" class="fN" data-fill="1:#fca5a5;6:#e2e8f0"/><rect x="190" y="20" width="110" height="62" rx="18" class="fN" data-fill="1:#fca5a5;6:#e2e8f0"/>
<text x="115" y="70" text-anchor="middle" class="s">right atrium</text><text x="245" y="70" text-anchor="middle" class="s">left atrium</text>
<g data-tf="6:scale(.93)"><path d="M60 96 L170 96 L176 196 Q150 226 120 210 Q70 180 60 96 Z" class="fN" data-fill="5:#f87171"/><path d="M190 96 L300 96 Q292 180 240 214 Q206 232 184 196 Z" class="fN" data-fill="5:#f87171"/></g>
<text x="118" y="150" text-anchor="middle" class="s">RV</text><text x="246" y="150" text-anchor="middle" class="s">LV</text>
<circle cx="80" cy="32" r="8" fill="#ca8a04" data-pulse="0"/><text x="94" y="16" class="s">SA node</text>
<circle cx="172" cy="84" r="7" fill="#ca8a04" data-pulse="2"/><text x="140" y="94" class="s" text-anchor="end">AV node</text>
<path d="M180 90 L180 130" stroke="#ca8a04" stroke-width="4" data-op="0:.35;3:1"/>
<path d="M180 130 L130 190 M180 130 L232 196" stroke="#ca8a04" stroke-width="3" fill="none" data-op="0:.35;4:1"/>
<path d="M130 190 Q90 170 70 110 M232 196 Q280 170 292 110" stroke="#ca8a04" stroke-width="2" fill="none" stroke-dasharray="4 3" data-op="0:.35;5:1"/>
<g data-move="90,50" data-on="1" data-t="1.4s"><circle cx="80" cy="32" r="5" fill="var(--acc)"/><circle cx="80" cy="32" r="5" fill="var(--acc)"/></g>
<g data-move="0,40" data-on="3" data-t="1.2s"><circle cx="180" cy="90" r="5" fill="var(--acc)"/></g>
<g data-move="-50,60" data-on="4" data-t="1.2s"><circle cx="180" cy="130" r="5" fill="var(--acc)"/></g><g data-move="52,66" data-on="4" data-t="1.2s"><circle cx="180" cy="130" r="5" fill="var(--acc)"/></g>
<rect x="20" y="228" width="320" height="36" rx="6" fill="var(--soft)"/>
<path d="M30 250 L60 250" class="ln"/>
<path d="M60 250 Q72 236 84 250" stroke="#dc2626" stroke-width="2.2" fill="none" data-show="1-"/>
<path d="M84 250 L118 250" stroke="#dc2626" stroke-width="2.2" fill="none" data-show="2-"/>
<path d="M118 250 L124 255 L132 232 L140 260 L146 250" stroke="#dc2626" stroke-width="2.2" fill="none" data-show="5-"/>
<path d="M146 250 L178 250 Q196 236 214 250 L330 250" stroke="#dc2626" stroke-width="2.2" fill="none" data-show="6-"/>
<text x="72" y="244" text-anchor="middle" class="s" data-show="1-">P</text><text x="100" y="262" text-anchor="middle" class="s" data-show="2-">PR</text><text x="132" y="244" text-anchor="end" class="s" data-show="5-">QRS</text><text x="196" y="244" text-anchor="middle" class="s" data-show="6-">T</text>
<text x="330" y="222" text-anchor="end" class="tR b" data-show="2">delay ≈ 0.1 s</text><text x="330" y="222" text-anchor="end" class="tR b" data-show="6">ventricles squeeze</text>
</svg>`);

MP.sc("cycle",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated left heart: valves opening and closing as the ventricle fills and ejects">
<rect x="40" y="20" width="110" height="60" rx="18" class="fN" data-tf="5:scale(.82);6:none"/><text x="95" y="54" text-anchor="middle" class="s">left atrium</text>
<path d="M220 0 L270 0 L270 80 L220 80 Z" class="fR"/><text x="290" y="30" class="s">aorta</text>
<g data-tf="1:scale(.74);3:scale(.95);4:scale(.97);5:none"><path d="M60 96 L280 96 Q290 190 200 250 Q160 262 120 230 Q60 180 60 96 Z" class="fR" fill-opacity=".3"/></g>
<text x="170" y="170" text-anchor="middle" class="b" data-tx="0:EDV 120 mL;1:ejecting…;2:ESV 50 mL;3:filling fast;4:filling slowly;5:+20% from atrial kick">LV</text>
<text x="170" y="186" text-anchor="middle" class="s" data-tx="0:pressure rising, all valves shut;1:stroke volume 70 mL leaves;2:pressure falling, all valves shut;3:mitral open (S₃ if overloaded);4:diastasis;5:S₄ if the wall is stiff">left ventricle</text>
<g stroke="#16a34a" stroke-width="4" stroke-linecap="round"><line x1="70" y1="90" x2="95" y2="90" data-tf="3:rotate(65deg);0:none;3:rotate(65deg)"/><line x1="100" y1="90" x2="125" y2="90" data-tf="0:none;3:rotate(-65deg)"/></g>
<text x="98" y="110" text-anchor="middle" class="s" data-tx="0:mitral closed (S₁);3:mitral open">mitral</text>
<g stroke="#7c3aed" stroke-width="4" stroke-linecap="round"><line x1="222" y1="88" x2="244" y2="88" data-tf="0:none;1:rotate(65deg);2:none"/><line x1="246" y1="88" x2="268" y2="88" data-tf="0:none;1:rotate(-65deg);2:none"/></g>
<text x="245" y="110" text-anchor="middle" class="s" data-tx="0:aortic closed;1:aortic open;2:aortic closed (S₂)">aortic</text>
<g data-move="0,-110" data-on="1" data-t="1.3s"><circle cx="236" cy="150" r="5" class="dR"/><circle cx="246" cy="160" r="5" class="dR"/><circle cx="256" cy="150" r="5" class="dR"/></g>
<g data-move="0,90" data-on="3" data-t="1.1s"><circle cx="88" cy="50" r="5" class="dR"/><circle cx="98" cy="60" r="5" class="dR"/><circle cx="108" cy="50" r="5" class="dR"/></g>
<g data-move="0,90" data-on="4" data-t="2.8s"><circle cx="98" cy="56" r="5" class="dR"/></g>
<g data-move="0,90" data-on="5" data-t="1s"><circle cx="88" cy="56" r="5" class="dR"/><circle cx="108" cy="56" r="5" class="dR"/><circle cx="98" cy="46" r="5" class="dR"/></g>
<g data-pulse="0,2"><rect x="56" y="92" width="228" height="164" rx="40" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-dasharray="6 4"/></g>
<text x="180" y="266" text-anchor="middle" class="tR b" data-show="0,2">isovolumetric: volume fixed, pressure changing</text>
</svg>`);

MP.sc("pvloop",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated Frank-Starling mechanism: more filling stretches the ventricle and raises stroke volume">
<text x="70" y="16" text-anchor="middle">Ventricle</text>
<g data-tf="1:scale(1.18);5:scale(1.3)"><path d="M20 40 L120 40 Q126 120 70 150 Q14 120 20 40 Z" class="fR" fill-opacity=".35" data-fill="5:#94a3b8"/></g>
<text x="70" y="180" text-anchor="middle" class="s" data-tx="1:EDV ↑ 160 mL;5:dilated, weak">EDV 120 mL</text>
<g data-move="0,40" data-on="0-1" data-t="1.3s"><circle cx="50" cy="-4" r="5" class="dR"/><circle cx="70" cy="-4" r="5" class="dR"/><circle cx="90" cy="-4" r="5" class="dR"/></g>
<text x="250" y="16" text-anchor="middle">One sarcomere</text>
<g data-tf="2:scaleX(1.18);5:scaleX(1.3)"><rect x="180" y="40" width="4" height="50" class="dN"/><rect x="316" y="40" width="4" height="50" class="dN"/>
<rect x="184" y="52" width="60" height="5" class="dR"/><rect x="256" y="52" width="60" height="5" class="dR"/><rect x="184" y="74" width="60" height="5" class="dR"/><rect x="256" y="74" width="60" height="5" class="dR"/>
<rect x="215" y="62" width="70" height="8" rx="4" fill="#7c3aed"/></g>
<text x="250" y="110" text-anchor="middle" class="s" data-tx="2:stretched to optimal overlap;5:over-stretched: little gain">resting length</text>
<text x="200" y="146" class="s">Force</text><rect x="240" y="138" width="100" height="10" rx="5" fill="var(--soft)"/>
<rect x="240" y="138" width="100" height="10" rx="5" fill="var(--acc)" class="ol" data-tf="0:scaleX(.5);3:scaleX(.75);5:scaleX(.45)"/>
<text x="200" y="172" class="s">SV</text><rect x="240" y="164" width="100" height="10" rx="5" fill="var(--soft)"/>
<rect x="240" y="164" width="100" height="10" rx="5" fill="#2563eb" class="ol" data-tf="0:scaleX(.5);4:scaleX(.78);5:scaleX(.4)"/>
<text x="345" y="196" text-anchor="end" class="b" data-tx="4:SV 70 → 95 mL;5:SV stays low">SV 70 mL</text>
<g data-move="0,-48" data-on="4" data-t="1.2s"><circle cx="100" cy="88" r="5" class="dR"/><circle cx="108" cy="96" r="5" class="dR"/><circle cx="96" cy="100" r="5" class="dR"/></g>
<g data-show="5"><rect x="20" y="204" width="320" height="46" rx="10" class="fB"/><text x="180" y="224" text-anchor="middle" class="tB b">Failing heart: extra volume just backs up</text><text x="180" y="240" text-anchor="middle" class="s">high filling pressure → lung congestion, not more output</text></g>
<text x="180" y="230" text-anchor="middle" class="tR b" data-show="0">more venous return arrives</text>
<text x="180" y="230" text-anchor="middle" class="tR b" data-show="3">same contractility, more force</text>
<text x="180" y="230" text-anchor="middle" class="tR b" data-show="4">output matches input</text>
</svg>`);

MP.sc("hemo",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated vessel showing how radius, branching and viscosity change resistance and flow">
<text x="20" y="20" class="s">artery (high P)</text><text x="340" y="20" text-anchor="end" class="s">vein (low P)</text>
<rect x="10" y="36" width="120" height="50" rx="8" class="fR" fill-opacity=".25"/>
<rect x="130" y="36" width="100" height="50" rx="6" class="fR" fill-opacity=".25" data-tf="2:scaleY(.5);4:none"/>
<rect x="230" y="36" width="120" height="50" rx="8" class="fB" fill-opacity=".2"/>
<text x="180" y="106" text-anchor="middle" class="b" data-tx="2:radius ½ → resistance ×16;3:arterioles set resistance">arteriole</text>
<g data-move="330,0" data-on="0-1,3-5" data-t="2.2s"><circle cx="16" cy="52" r="5" class="dR"/><circle cx="16" cy="68" r="5" class="dR"/><circle cx="16" cy="60" r="5" class="dR"/></g>
<g data-move="330,0" data-on="2" data-t="5s"><circle cx="16" cy="61" r="5" class="dR"/></g>
<g data-move="330,0" data-on="5" data-t="3.6s"><circle cx="16" cy="48" r="5" class="dR"/><circle cx="16" cy="74" r="5" class="dR"/><circle cx="16" cy="56" r="5" class="dR"/><circle cx="16" cy="66" r="5" class="dR"/></g>
<path d="M180 0 Q200 14 180 30" stroke="#ca8a04" stroke-width="2.5" fill="none" data-show="3"/><text x="200" y="20" class="s" data-show="3">sympathetic α₁</text>
<g data-show="4"><rect x="40" y="130" width="280" height="22" rx="8" class="fR" fill-opacity=".25"/><rect x="40" y="162" width="280" height="22" rx="8" class="fR" fill-opacity=".25"/><rect x="40" y="194" width="280" height="22" rx="8" class="fR" fill-opacity=".25"/>
<text x="180" y="230" text-anchor="middle" class="b">organs in parallel → total R is lower</text></g>
<g data-move="270,0" data-on="4" data-t="2.4s"><circle cx="46" cy="141" r="4" class="dR"/><circle cx="46" cy="173" r="4" class="dR"/><circle cx="46" cy="205" r="4" class="dR"/></g>
<text x="180" y="150" text-anchor="middle" class="b" data-show="0">Q = ΔP / R</text><text x="180" y="170" text-anchor="middle" class="s" data-show="0">cardiac output = MAP / TPR</text>
<text x="180" y="150" text-anchor="middle" class="b" data-show="1-2">R = 8ηL / πr⁴</text><text x="180" y="170" text-anchor="middle" class="s" data-show="1-2">radius is raised to the 4th power</text>
<text x="180" y="150" text-anchor="middle" class="b" data-show="5">thicker blood (↑ hematocrit) → ↑ R</text><text x="180" y="170" text-anchor="middle" class="s" data-show="5">polycythemia slows flow</text>
<g data-show="6"><path d="M20 140 q14 -14 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" stroke="#dc2626" stroke-width="2.5" fill="none" class="pz"/><text x="180" y="174" text-anchor="middle" class="b">fast or thin blood → turbulence → murmur / bruit</text></g>
<g data-move="330,0" data-on="6" data-t="1.2s"><circle cx="16" cy="50" r="5" class="dR"/><circle cx="16" cy="72" r="5" class="dR"/></g>
</svg>`);

MP.sc("starling",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated capillary: filtration at the arterial end, reabsorption at the venous end and lymph drainage">
<rect x="0" y="0" width="360" height="260" fill="#fef3c7" fill-opacity=".35" data-tf="6:scale(1)"/>
<text x="14" y="20" class="s">interstitial space</text>
<rect x="20" y="100" width="320" height="50" rx="25" class="fR" fill-opacity=".3"/>
<text x="40" y="96" class="s">arteriole end</text><text x="320" y="96" text-anchor="end" class="s">venule end</text>
<text x="180" y="130" text-anchor="middle" class="b" data-tx="3:Pc falls 35 → 15 mm Hg;6:↑Pc · ↓albumin · leaky wall">capillary</text>
<g data-show="1-"><rect x="70" y="112" width="8" height="8" rx="2" class="dY"/><rect x="120" y="130" width="8" height="8" rx="2" class="dY"/><rect x="230" y="112" width="8" height="8" rx="2" class="dY"/><rect x="280" y="130" width="8" height="8" rx="2" class="dY"/></g>
<g data-move="0,-56" data-on="0,2-3,5" data-t="1.6s"><circle cx="60" cy="100" r="5" class="dB"/><circle cx="80" cy="100" r="5" class="dB"/><circle cx="100" cy="100" r="5" class="dB"/></g>
<g data-move="0,56" data-on="0,2-3" data-t="1.6s"><circle cx="70" cy="150" r="5" class="dB"/><circle cx="90" cy="150" r="5" class="dB"/></g>
<g data-move="0,50" data-on="4-5" data-t="2s"><circle cx="260" cy="48" r="5" class="dB"/><circle cx="290" cy="48" r="5" class="dB"/></g>
<text x="70" y="86" text-anchor="middle" class="tB b" data-show="0,2">out ↑</text>
<text x="280" y="36" text-anchor="middle" class="tB b" data-show="4">back in ↓</text>
<text x="180" y="80" text-anchor="middle" class="tO b" data-show="1">albumin holds water in (π ≈ 25)</text>
<text x="180" y="80" text-anchor="middle" class="b" data-show="2">Jv = Kf[(Pc − Pi) − σ(πc − πi)]</text>
<rect x="150" y="190" width="200" height="22" rx="11" class="fG"/><text x="250" y="205" text-anchor="middle" class="s">lymphatic → thoracic duct</text>
<g data-move="40,38" data-on="5" data-t="2s"><circle cx="110" cy="160" r="5" class="dB"/><circle cx="124" cy="166" r="5" class="dB"/></g>
<g data-move="150,0" data-on="5" data-t="2.4s"><circle cx="160" cy="201" r="4" class="dB"/></g>
<g data-show="6"><circle cx="40" cy="40" r="5" class="dB"/><circle cx="70" cy="30" r="5" class="dB"/><circle cx="110" cy="50" r="5" class="dB"/><circle cx="150" cy="36" r="5" class="dB"/><circle cx="200" cy="54" r="5" class="dB"/><circle cx="240" cy="28" r="5" class="dB"/><circle cx="300" cy="44" r="5" class="dB"/><circle cx="60" cy="180" r="5" class="dB"/><circle cx="100" cy="230" r="5" class="dB"/><circle cx="40" cy="214" r="5" class="dB"/><circle cx="130" cy="244" r="5" class="dB"/>
<text x="180" y="250" text-anchor="middle" class="tR b">EDEMA: filtration beats reabsorption + lymph</text></g>
</svg>`);

MP.sc("bpreg",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated baroreceptor reflex: falling pressure, brainstem response and sympathetic output">
<rect x="130" y="14" width="100" height="44" rx="14" class="fK" data-pulse="2"/><text x="180" y="34" text-anchor="middle" class="s">medulla</text><text x="180" y="48" text-anchor="middle" class="s">NTS · vasomotor</text>
<rect x="20" y="70" width="34" height="120" rx="17" class="fR" fill-opacity=".3"/><circle cx="37" cy="90" r="9" class="fY" data-pulse="1"/><text x="60" y="94" class="s">carotid sinus</text>
<path d="M46 86 Q90 40 130 36" class="ln" stroke-dasharray="4 3"/><text x="64" y="54" class="s">CN IX</text>
<g data-move="84,-50" data-on="0" data-t=".9s"><circle cx="46" cy="86" r="3.5" fill="#ca8a04"/><circle cx="46" cy="86" r="3.5" fill="#ca8a04"/><circle cx="46" cy="86" r="3.5" fill="#ca8a04"/></g>
<g data-move="84,-50" data-on="1-2" data-t="2.6s"><circle cx="46" cy="86" r="3.5" fill="#ca8a04"/></g>
<g data-tf="4:scale(1.12)"><path d="M180 130 C150 100 120 130 180 180 C240 130 210 100 180 130 Z" class="fR" data-pulse="4-5"/></g><text x="180" y="200" text-anchor="middle" class="s" data-tx="4:HR ↑ · contractility ↑">heart</text>
<path d="M180 58 L180 112" class="ln" stroke-dasharray="4 3"/><path d="M230 40 Q300 60 300 120" class="ln" stroke-dasharray="4 3"/>
<g data-move="0,50" data-on="3-5" data-t="1s"><circle cx="180" cy="62" r="4" class="dO"/><circle cx="180" cy="62" r="4" class="dO"/></g>
<g data-move="66,70" data-on="3-5" data-t="1s"><circle cx="232" cy="44" r="4" class="dO"/><circle cx="232" cy="44" r="4" class="dO"/></g>
<rect x="270" y="130" width="70" height="40" rx="10" class="fR" fill-opacity=".3" data-tf="5:scaleY(.6)"/><text x="305" y="190" text-anchor="middle" class="s" data-tx="5:arterioles constrict (α₁)">arterioles</text>
<text x="20" y="226" class="b">MAP</text><rect x="60" y="216" width="200" height="12" rx="6" fill="var(--soft)"/>
<rect x="60" y="216" width="200" height="12" rx="6" fill="var(--acc)" class="ol" data-tf="0:scaleX(.45);6:scaleX(.9)"/>
<text x="270" y="226" class="b" data-tx="0:65 ↓;6:90 ✓">90</text>
<text x="180" y="252" text-anchor="middle" class="tR b" data-show="0">pressure falls (standing, bleeding)</text>
<text x="180" y="252" text-anchor="middle" class="tR b" data-show="1">receptors stretch less → fewer impulses</text>
<text x="180" y="252" text-anchor="middle" class="tR b" data-show="2">less vagal, more sympathetic drive</text>
<text x="180" y="252" text-anchor="middle" class="tO b" data-show="3">sympathetic outflow ↑</text>
<text x="180" y="252" text-anchor="middle" class="tG b" data-show="6">restored in seconds; RAAS + ADH hold volume</text>
<g transform="translate(70,196)"><circle cx="4" cy="4" r="3.5" fill="#ca8a04"/><text x="10" y="8" class="s">afferent</text></g><g transform="translate(70,208)"><circle cx="4" cy="4" r="3.5" class="dO"/><text x="10" y="8" class="s">sympath.</text></g>
</svg>`);
