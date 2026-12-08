/* Unit 6 scenes: Gastrointestinal physiology */
MP.sc("gihorm",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated duodenum releasing CCK, secretin and GIP after a fatty meal">
<path d="M30 20 Q120 0 140 60 Q150 100 110 110 Q60 116 40 80 Z" class="fK" fill-opacity=".35" data-op="6:.45"/><text x="80" y="66" text-anchor="middle" class="s">stomach</text>
<path d="M140 90 Q200 90 200 150 Q200 210 140 210 Q100 210 100 240" stroke="#f59e0b" stroke-width="22" fill="none" stroke-linecap="round" opacity=".55"/><text x="216" y="214" class="s">duodenum</text>
<g data-tf="2:scale(.7)"><ellipse cx="70" cy="170" rx="34" ry="22" class="fG"/></g><text x="70" y="208" text-anchor="middle" class="s">gallbladder</text>
<path d="M240 130 Q300 110 340 140 Q330 170 270 165 Q240 160 240 130 Z" class="fY"/><text x="296" y="186" text-anchor="middle" class="s">pancreas</text>
<g data-move="50,70" data-on="0" data-t="1.6s"><circle cx="110" cy="70" r="5" class="dO"/><circle cx="118" cy="80" r="5" class="dO"/><circle cx="104" cy="84" r="5" class="dO"/></g>
<g data-move="60,-40" data-on="1-3" data-t="1.6s"><circle cx="190" cy="150" r="4" class="dG"/><circle cx="196" cy="160" r="4" class="dG"/></g>
<g data-move="-90,20" data-on="1-2" data-t="1.6s"><circle cx="180" cy="150" r="4" class="dG"/></g>
<g data-move="80,30" data-on="2" data-t="1.4s"><circle cx="90" cy="170" r="4.5" fill="#65a30d"/><circle cx="96" cy="178" r="4.5" fill="#65a30d"/></g>
<g data-move="-64,20" data-on="3" data-t="1.4s"><circle cx="260" cy="146" r="4.5" class="dP"/><circle cx="270" cy="150" r="4.5" class="dP"/></g>
<g data-move="60,-20" data-on="4" data-t="1.4s"><circle cx="196" cy="160" r="4" class="dB"/></g><g data-move="-64,20" data-on="4" data-t="1.4s"><circle cx="262" cy="146" r="4.5" class="dB"/><circle cx="272" cy="152" r="4.5" class="dB"/></g>
<g data-move="70,-30" data-on="5" data-t="1.4s"><circle cx="196" cy="160" r="4" class="dR"/></g>
<text x="180" y="24" text-anchor="middle" class="b" data-tx="0:fat, protein & acid reach the duodenum;1:I cells release CCK;2:gallbladder squeezes, bile flows;3:pancreas releases enzymes;4:S cells: secretin → HCO₃⁻ neutralizes acid;5:K cells: GIP → more insulin (incretin);6:CCK, secretin, GIP slow the stomach"> </text>
<text x="210" y="246" text-anchor="middle" class="tR b" data-show="2">biliary colic if a stone blocks the duct</text>
<g transform="translate(240,40)"><circle cx="4" cy="4" r="4" class="dG"/><text x="12" y="8" class="s">CCK</text><circle cx="4" cy="18" r="4" class="dB"/><text x="12" y="22" class="s">secretin / HCO₃⁻</text><circle cx="4" cy="32" r="4" class="dR"/><text x="12" y="36" class="s">GIP</text><circle cx="4" cy="46" r="4" class="dP"/><text x="12" y="50" class="s">enzymes</text></g>
</svg>`);

MP.sc("motility",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated swallow: bolus moving through the pharynx, esophagus and LES into the stomach">
<path d="M20 30 Q60 10 110 30 L140 50" stroke="#fda4af" stroke-width="26" fill="none" stroke-linecap="round"/><text x="30" y="68" class="s">mouth</text>
<path d="M150 40 L150 200" stroke="#fda4af" stroke-width="26" fill="none"/>
<line x1="160" y1="44" x2="200" y2="24" stroke="#be185d" stroke-width="5" stroke-linecap="round" data-tf="1:rotate(40deg);3:none"/><text x="206" y="24" class="s">epiglottis</text>
<rect x="134" y="64" width="32" height="10" rx="5" fill="#be185d" data-tf="2:scaleX(1.4);3:none" data-op="2:.3;3:1"/><text x="176" y="74" class="s">UES</text>
<rect x="134" y="196" width="32" height="12" rx="6" fill="#be185d" data-tf="4:scaleX(1.5);6:none" data-op="4:.3;6:1"/><text x="176" y="206" class="s">LES</text>
<g data-tf="5:scale(1.12);6:none"><path d="M120 214 Q80 230 100 260 L250 262 Q300 240 260 210 Q200 200 170 214 Z" class="fK" fill-opacity=".35"/></g><text x="270" y="250" class="s">stomach</text>
<circle cx="60" cy="30" r="12" fill="#92400e" data-tf="0:none;1:translate(70px,10px);2:translate(90px,50px);3:translate(90px,120px);4:translate(90px,170px);5:translate(130px,210px)"/>
<rect x="128" y="124" width="44" height="8" rx="4" fill="#be185d" data-show="3" class="pz"/>
<text x="196" y="110" class="b" data-tx="0:voluntary phase;1:reflex: airway sealed;2:upper sphincter opens;3:peristaltic wave;4:LES relaxes (NO, VIP);5:receptive relaxation;6:LES closes again">swallow</text>
<text x="196" y="126" class="s" data-tx="0:tongue pushes back;1:breathing pauses;2:bolus enters;3:vagus + myenteric plexus;4:lost in achalasia;5:vagovagal reflex;6:low tone → GERD">—</text>
</svg>`);

MP.sc("secretion",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated parietal cell making HCl with the proton pump">
<rect x="0" y="20" width="80" height="210" rx="10" class="fY" fill-opacity=".35"/><text x="40" y="14" text-anchor="middle" class="s">stomach lumen</text>
<rect x="280" y="20" width="80" height="210" rx="10" class="fR" fill-opacity=".25"/><text x="320" y="14" text-anchor="middle" class="s">blood</text>
<rect x="90" y="30" width="180" height="190" rx="22" class="fN"/><text x="180" y="236" text-anchor="middle" class="s">parietal cell</text>
<g class="fP"><rect x="264" y="50" width="12" height="20" rx="3"/><rect x="264" y="90" width="12" height="20" rx="3"/><rect x="264" y="130" width="12" height="20" rx="3"/></g>
<text x="250" y="64" text-anchor="end" class="s">M₃</text><text x="250" y="104" text-anchor="end" class="s">CCK-B</text><text x="250" y="144" text-anchor="end" class="s">H₂</text>
<g data-move="-30,0" data-on="0" data-t="1.4s"><circle cx="320" cy="60" r="4.5" class="dG"/><circle cx="320" cy="100" r="4.5" class="dO"/><circle cx="320" cy="140" r="4.5" class="dK"/></g>
<text x="180" y="72" text-anchor="middle" class="b" data-show="1" style="font-size:10px">Ca²⁺ (ACh, gastrin) + cAMP (histamine)</text>
<circle cx="180" cy="130" r="18" class="fG" data-pulse="2"/><text x="180" y="133" text-anchor="middle" style="font-size:8px">CA</text>
<text x="180" y="166" text-anchor="middle" class="s" data-show="2-">CO₂ + H₂O → H⁺ + HCO₃⁻</text>
<circle cx="90" cy="110" r="13" class="fO" data-pulse="3"/><text x="90" y="113" text-anchor="middle" style="font-size:7px">H⁺/K⁺</text>
<g data-move="-60,0" data-on="3,5" data-t="1.4s"><circle cx="160" cy="110" r="4.5" class="dR"/><circle cx="160" cy="110" r="4.5" class="dR"/></g>
<g data-move="60,0" data-on="3" data-t="1.4s"><circle cx="40" cy="96" r="4.5" class="dP"/></g>
<g data-move="110,0" data-on="4" data-t="1.4s"><circle cx="190" cy="180" r="4.5" class="dB"/><circle cx="190" cy="180" r="4.5" class="dB"/></g>
<g data-move="-90,0" data-on="4" data-t="1.4s"><circle cx="300" cy="196" r="4.5" class="dG"/></g>
<g data-move="-140,-60" data-on="5" data-t="1.6s"><circle cx="180" cy="200" r="4.5" class="dG"/></g>
<text x="40" y="200" text-anchor="middle" class="tR b" data-show="5-">HCl</text><text x="40" y="214" text-anchor="middle" class="s" data-show="5-">pH ≈ 1–2</text>
<text x="180" y="254" text-anchor="middle" class="tP b" data-show="3">PPIs (omeprazole) block this pump</text>
<text x="180" y="254" text-anchor="middle" class="tB b" data-show="4">alkaline tide: blood pH rises after meals</text>
<text x="180" y="254" text-anchor="middle" class="b" data-show="6">low pH → somatostatin → gastrin ↓ (feedback)</text>
<g transform="translate(96,36)"><circle cx="4" cy="4" r="3.5" class="dR"/><text x="10" y="8" class="s">H⁺</text><circle cx="36" cy="4" r="3.5" class="dP"/><text x="42" y="8" class="s">K⁺</text><circle cx="66" cy="4" r="3.5" class="dB"/><text x="72" y="8" class="s">HCO₃⁻</text><circle cx="112" cy="4" r="3.5" class="dG"/><text x="118" y="8" class="s">Cl⁻/ACh</text></g>
</svg>`);

MP.sc("absorb",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated fat digestion: emulsification, micelles, chylomicrons and the lacteal">
<rect x="0" y="0" width="360" height="110" fill="#fef3c7" fill-opacity=".45"/><text x="10" y="16" class="s">gut lumen</text>
<g data-tf="0:scale(.55)"><circle cx="70" cy="60" r="34" class="fY"/></g>
<g data-show="0-"><circle cx="120" cy="40" r="10" class="fY" data-op="2:.3"/><circle cx="130" cy="80" r="10" class="fY" data-op="2:.3"/><circle cx="104" cy="66" r="8" class="fY" data-op="2:.3"/></g>
<g data-show="0"><circle cx="30" cy="30" r="4" fill="#65a30d"/><circle cx="40" cy="90" r="4" fill="#65a30d"/><circle cx="110" cy="20" r="4" fill="#65a30d"/></g>
<text x="170" y="40" class="b" data-show="1" style="font-size:14px">✂</text><text x="186" y="40" class="s" data-show="1">lipase + colipase: TG → 2-MG + FFA</text>
<g data-show="2-3"><circle cx="230" cy="74" r="20" fill="none" stroke="#65a30d" stroke-width="3" stroke-dasharray="3 3"/><circle cx="224" cy="70" r="3.5" class="dY"/><circle cx="236" cy="78" r="3.5" class="dY"/><circle cx="230" cy="66" r="3.5" class="dO"/></g>
<text x="270" y="78" class="s" data-show="2">micelle (bile + lipids + A,D,E,K)</text>
<rect x="60" y="110" width="240" height="100" rx="16" class="fK" fill-opacity=".25"/><text x="70" y="128" class="s">enterocyte</text>
<g data-move="0,60" data-on="3" data-t="1.6s"><circle cx="226" cy="90" r="4" class="dY"/><circle cx="236" cy="90" r="4" class="dY"/></g>
<rect x="160" y="140" width="60" height="26" rx="8" class="fP" data-pulse="4"/><text x="190" y="157" text-anchor="middle" style="font-size:8px">smooth ER</text>
<text x="250" y="150" class="s" data-show="4">TG rebuilt</text>
<g data-tf="5:none;6:translate(0px,64px)" data-show="5-"><circle cx="120" cy="170" r="16" class="fY"/><text x="120" y="173" text-anchor="middle" style="font-size:7px">B-48</text></g>
<text x="150" y="196" class="s" data-show="5">chylomicron</text>
<rect x="90" y="214" width="60" height="50" rx="20" class="fG" data-pulse="6"/><text x="160" y="244" class="s">lacteal → thoracic duct</text>
<text x="10" y="264" class="tB b" data-show="6">too big for capillaries → lymph</text>
<text x="180" y="12" class="b" data-tx="0:bile emulsifies the droplet;3:lipids diffuse into the cell;5:packaged with apo B-48"> </text>
</svg>`);
