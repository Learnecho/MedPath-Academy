/* Unit 1 scenes: Cell and membrane physiology */
MP.sc("transport",`<svg viewBox="0 0 360 250" role="img" aria-label="Animated enterocyte showing the sodium pump, SGLT1 and GLUT2">
<text x="45" y="16" text-anchor="middle">Gut lumen</text><text x="180" y="16" text-anchor="middle">Enterocyte</text><text x="315" y="16" text-anchor="middle">Blood</text>
<rect x="98" y="26" width="164" height="200" rx="22" class="fN"/>
<text x="180" y="240" text-anchor="middle" class="s" data-tx="1:cell Na⁺ ≈ 12 · inside −70 mV">inside the cell</text>
<text x="45" y="240" text-anchor="middle" class="s" data-show="1-">Na⁺ ≈ 140</text>
<circle cx="262" cy="160" r="15" class="fO" data-pulse="0"/><text x="262" y="164" text-anchor="middle" style="font-size:8px">ATP</text>
<text x="300" y="196" class="s" data-show="0-">Na⁺/K⁺ pump</text>
<rect x="88" y="78" width="20" height="40" rx="8" class="fG" data-pulse="2-3"/><text x="60" y="70" text-anchor="middle" class="s">SGLT1</text>
<rect x="252" y="70" width="20" height="40" rx="8" class="fP" data-pulse="4"/><text x="305" y="64" text-anchor="middle" class="s">GLUT2</text>
<g data-show="1-"><circle cx="22" cy="120" r="5" class="dY"/><circle cx="48" cy="140" r="5" class="dY"/><circle cx="30" cy="170" r="5" class="dY"/><circle cx="62" cy="186" r="5" class="dY"/><circle cx="20" cy="205" r="5" class="dY"/><circle cx="66" cy="120" r="5" class="dY"/></g>
<g data-move="40,0" data-on="0" data-t="1.6s"><circle cx="268" cy="150" r="5" class="dY"/><circle cx="268" cy="160" r="5" class="dY"/><circle cx="268" cy="170" r="5" class="dY"/></g>
<g data-move="-40,0" data-on="0" data-t="1.6s"><circle cx="300" cy="140" r="5" class="dR"/><circle cx="300" cy="178" r="5" class="dR"/></g>
<g data-show="2"><circle cx="78" cy="88" r="5" class="dY"/><circle cx="78" cy="108" r="5" class="dY"/><rect x="72" y="94" width="10" height="10" class="dG" transform="rotate(45 77 99)"/></g>
<g data-move="70,0" data-on="3" data-t="2s"><circle cx="70" cy="86" r="5" class="dY"/><circle cx="70" cy="110" r="5" class="dY"/><circle cx="70" cy="98" r="5" class="dG"/></g>
<g data-move="80,0" data-on="4" data-t="2s"><circle cx="190" cy="80" r="5" class="dG"/><circle cx="190" cy="96" r="5" class="dG"/><circle cx="190" cy="112" r="5" class="dG"/></g>
<g data-show="3-"><circle cx="150" cy="80" r="5" class="dG" data-op="5:0"/><circle cx="160" cy="100" r="5" class="dG" data-op="5:0"/></g>
<g data-move="270,0" data-on="5" data-t="2.4s"><circle cx="30" cy="40" r="5" class="dB"/><circle cx="40" cy="56" r="5" class="dB"/><circle cx="24" cy="66" r="5" class="dB"/></g>
<text x="180" y="200" text-anchor="middle" class="tG b" data-show="3">uphill for glucose — no ATP used here</text>
<text x="180" y="200" text-anchor="middle" class="tB b" data-show="5">water follows the absorbed solute</text>
<g transform="translate(110,30)"><circle cx="4" cy="4" r="4" class="dY"/><text x="12" y="8" class="s">Na⁺</text><circle cx="44" cy="4" r="4" class="dR"/><text x="52" y="8" class="s">K⁺</text><circle cx="78" cy="4" r="4" class="dG"/><text x="86" y="8" class="s">glucose</text><circle cx="126" cy="4" r="4" class="dB"/><text x="134" y="8" class="s">H₂O</text></g>
</svg>`);

MP.sc("rmp",`<svg viewBox="0 0 360 250" role="img" aria-label="Animated membrane showing potassium leaving the cell and the voltage settling near −90 mV">
<text x="90" y="16" text-anchor="middle">Outside the cell</text><text x="90" y="244" text-anchor="middle">Inside the cell</text>
<rect x="10" y="96" width="250" height="18" class="fY"/>
<text x="20" y="90" class="s">membrane</text>
<rect x="60" y="92" width="18" height="26" rx="5" class="fR" data-pulse="1-2"/><text x="69" y="134" text-anchor="middle" class="s">K⁺ leak</text>
<rect x="170" y="92" width="18" height="26" rx="5" class="fN"/><text x="179" y="134" text-anchor="middle" class="s">Na⁺ (few)</text>
<circle cx="225" cy="105" r="13" class="fO" data-pulse="0"/><text x="225" y="109" text-anchor="middle" style="font-size:8px">pump</text>
<g><circle cx="30" cy="190" r="5" class="dR"/><circle cx="54" cy="205" r="5" class="dR"/><circle cx="90" cy="195" r="5" class="dR"/><circle cx="120" cy="210" r="5" class="dR"/><circle cx="150" cy="190" r="5" class="dR"/><circle cx="200" cy="205" r="5" class="dR"/><circle cx="230" cy="190" r="5" class="dR"/></g>
<g><circle cx="40" cy="40" r="5" class="dY"/><circle cx="80" cy="56" r="5" class="dY"/><circle cx="130" cy="40" r="5" class="dY"/><circle cx="160" cy="60" r="5" class="dY"/><circle cx="210" cy="45" r="5" class="dY"/></g>
<g data-move="0,-110" data-on="2-3" data-t="2s"><circle cx="69" cy="190" r="5" class="dR"/><circle cx="66" cy="205" r="5" class="dR"/><circle cx="72" cy="220" r="5" class="dR"/></g>
<g data-move="0,100" data-on="5" data-t="2.6s"><circle cx="179" cy="50" r="5" class="dY"/></g>
<g data-move="0,-60" data-on="0" data-t="1.6s"><circle cx="220" cy="150" r="4" class="dY"/><circle cx="230" cy="150" r="4" class="dY"/><circle cx="225" cy="160" r="4" class="dY"/></g>
<g data-move="0,60" data-on="0" data-t="1.6s"><circle cx="220" cy="64" r="4" class="dR"/><circle cx="230" cy="64" r="4" class="dR"/></g>
<g data-show="2-"><text x="20" y="232" class="tR b" style="font-size:16px">− − − − − − − − − −</text><text x="20" y="80" class="tB b" style="font-size:16px">+ + + + + + + + + +</text></g>
<text x="90" y="150" text-anchor="middle" class="tR b" data-show="3">← electrical pull draws K⁺ back</text>
<rect x="276" y="30" width="34" height="200" rx="8" class="fN"/>
<text x="293" y="24" text-anchor="middle" class="s">Vm</text>
<text x="318" y="54" class="s">0</text><text x="318" y="160" class="s">−70</text><text x="318" y="200" class="s">−90</text>
<rect x="280" y="50" width="26" height="6" rx="3" fill="var(--acc)" data-tf="2:translate(0px,60px);3:translate(0px,146px);4:translate(0px,150px);5:translate(0px,110px)"/>
<text x="293" y="244" text-anchor="middle" class="b" data-tx="2:falling…;3:≈ −88;4:E_K ≈ −90;5:RMP ≈ −70">0 mV</text>
<g transform="translate(150,236)"><circle cx="4" cy="4" r="4" class="dR"/><text x="12" y="8" class="s">K⁺</text><circle cx="40" cy="4" r="4" class="dY"/><text x="48" y="8" class="s">Na⁺</text></g>
</svg>`);

MP.sc("ap",`<svg viewBox="0 0 360 230" role="img" aria-label="Animated myelinated axon with the impulse jumping from node to node">
<rect x="10" y="96" width="340" height="34" rx="17" class="fN"/>
<g class="fY"><rect x="40" y="86" width="80" height="54" rx="14"/><rect x="140" y="86" width="80" height="54" rx="14"/><rect x="240" y="86" width="80" height="54" rx="14"/></g>
<text x="80" y="117" text-anchor="middle" class="s">myelin</text><text x="180" y="117" text-anchor="middle" class="s">myelin</text><text x="280" y="117" text-anchor="middle" class="s">myelin</text>
<g><rect x="22" y="92" width="16" height="42" rx="6" class="fN" data-fill="0:#fca5a5;2:#e2e8f0" data-op="5:.3"/><rect x="122" y="92" width="16" height="42" rx="6" class="fN" data-fill="2:#fde68a;3:#fca5a5;5:#e2e8f0" data-op="5:.3"/><rect x="222" y="92" width="16" height="42" rx="6" class="fN" data-fill="4:#fde68a;5:#e2e8f0"/><rect x="322" y="92" width="16" height="42" rx="6" class="fN"/></g>
<text x="30" y="80" text-anchor="middle" class="s">node 1</text><text x="130" y="80" text-anchor="middle" class="s">node 2</text><text x="230" y="80" text-anchor="middle" class="s">node 3</text>
<g data-move="0,26" data-on="0" data-t="1.2s"><circle cx="26" cy="64" r="4" class="dY"/><circle cx="34" cy="60" r="4" class="dY"/><circle cx="30" cy="68" r="4" class="dY"/></g>
<g data-move="0,26" data-on="3" data-t="1.2s"><circle cx="126" cy="64" r="4" class="dY"/><circle cx="134" cy="60" r="4" class="dY"/><circle cx="130" cy="68" r="4" class="dY"/></g>
<g data-move="96,0" data-on="1-2" data-t="1.4s"><circle cx="34" cy="113" r="5" fill="var(--acc)"/><circle cx="34" cy="113" r="5" fill="var(--acc)"/></g>
<g data-move="96,0" data-on="4" data-t="1.4s"><circle cx="134" cy="113" r="5" fill="var(--acc)"/><circle cx="134" cy="113" r="5" fill="var(--acc)"/></g>
<text x="180" y="164" text-anchor="middle" class="tR b" data-show="1">current flows fast under myelin →</text>
<text x="130" y="164" text-anchor="middle" class="tR b" data-show="2">node 2 reaches threshold</text>
<text x="180" y="164" text-anchor="middle" class="tR b" data-show="3">full AP regenerates at node 2</text>
<text x="180" y="164" text-anchor="middle" class="tR b" data-show="4">node 1 refractory — no backward spread</text>
<g data-show="5"><rect x="140" y="86" width="80" height="54" rx="14" fill="var(--card)" stroke="#dc2626" stroke-dasharray="4 3"/><text x="180" y="117" text-anchor="middle" class="tR b">demyelinated</text>
<path d="M150 113 Q165 140 180 113 Q195 86 210 113" class="ln" stroke-dasharray="3 3"/><text x="180" y="180" text-anchor="middle" class="tR b">current leaks out → conduction slows or fails</text></g>
<g transform="translate(14,206)"><circle cx="4" cy="4" r="4" class="dY"/><text x="12" y="8" class="s">Na⁺ entering</text><circle cx="94" cy="4" r="4" fill="var(--acc)"/><text x="102" y="8" class="s">local current</text></g>
</svg>`);
