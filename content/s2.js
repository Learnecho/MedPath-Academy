/* Unit 2 scenes: Nerve and muscle */
MP.sc("nmj",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated neuromuscular junction: calcium entry, acetylcholine release and the muscle response">
<path d="M150 0 L210 0 L210 30 Q290 40 290 90 Q290 118 250 120 L110 120 Q70 118 70 90 Q70 40 150 30 Z" class="fN"/>
<text x="180" y="20" text-anchor="middle" class="s">motor nerve terminal</text>
<rect x="40" y="176" width="280" height="64" rx="10" class="fR" data-fill="4:#f87171"/>
<text x="180" y="226" text-anchor="middle" class="s">muscle fiber (motor end plate)</text>
<g class="fG"><rect x="110" y="170" width="14" height="14" rx="3"/><rect x="150" y="170" width="14" height="14" rx="3"/><rect x="196" y="170" width="14" height="14" rx="3"/><rect x="236" y="170" width="14" height="14" rx="3"/></g>
<text x="44" y="168" class="s">nicotinic AChR</text>
<rect x="76" y="80" width="12" height="24" rx="4" class="fO" data-pulse="1"/><rect x="272" y="80" width="12" height="24" rx="4" class="fO" data-pulse="1"/>
<text x="30" y="72" class="s">Ca²⁺ channel</text>
<g data-tf="2:translate(0px,22px)"><circle cx="130" cy="74" r="13" class="fY"/><circle cx="180" cy="70" r="13" class="fY"/><circle cx="230" cy="74" r="13" class="fY"/></g>
<g data-show="0-1"><circle cx="126" cy="72" r="3" class="dG"/><circle cx="134" cy="76" r="3" class="dG"/><circle cx="176" cy="68" r="3" class="dG"/><circle cx="184" cy="72" r="3" class="dG"/><circle cx="226" cy="72" r="3" class="dG"/><circle cx="234" cy="76" r="3" class="dG"/></g>
<g data-move="0,60" data-on="0" data-t="1.2s"><circle cx="180" cy="-4" r="6" fill="var(--acc)"/></g>
<g data-move="40,0" data-on="1" data-t="1.4s"><circle cx="40" cy="88" r="4.5" class="dO"/><circle cx="40" cy="96" r="4.5" class="dO"/><circle cx="40" cy="104" r="4.5" class="dO"/></g>
<g data-move="-40,0" data-on="1" data-t="1.4s"><circle cx="318" cy="88" r="4.5" class="dO"/><circle cx="318" cy="96" r="4.5" class="dO"/><circle cx="318" cy="104" r="4.5" class="dO"/></g>
<g data-move="0,50" data-on="2-3" data-t="1.6s"><circle cx="124" cy="122" r="3.5" class="dG"/><circle cx="160" cy="122" r="3.5" class="dG"/><circle cx="200" cy="122" r="3.5" class="dG"/><circle cx="240" cy="122" r="3.5" class="dG"/><circle cx="180" cy="122" r="3.5" class="dG"/></g>
<g data-show="3-5"><circle cx="117" cy="166" r="3.5" class="dG"/><circle cx="157" cy="166" r="3.5" class="dG"/><circle cx="203" cy="166" r="3.5" class="dG"/><circle cx="243" cy="166" r="3.5" class="dG"/></g>
<g data-move="0,40" data-on="4" data-t="1.3s"><circle cx="117" cy="150" r="4" class="dY"/><circle cx="157" cy="150" r="4" class="dY"/><circle cx="203" cy="150" r="4" class="dY"/><circle cx="243" cy="150" r="4" class="dY"/></g>
<g data-move="260,0" data-on="5" data-t="1.4s"><circle cx="50" cy="208" r="6" fill="#7f1d1d"/><circle cx="50" cy="208" r="6" fill="#7f1d1d"/></g>
<g data-show="6"><text x="180" y="156" text-anchor="middle" class="tP b">✂ AChE splits ACh</text></g>
<g data-move="0,-46" data-on="6" data-t="2s"><circle cx="140" cy="164" r="3" class="dN"/><circle cx="220" cy="164" r="3" class="dN"/></g>
<text x="180" y="256" text-anchor="middle" class="tR b" data-show="4">end-plate potential (Na⁺ in)</text>
<text x="180" y="256" text-anchor="middle" class="tR b" data-show="5">muscle action potential spreads →</text>
<text x="180" y="256" text-anchor="middle" class="s" data-show="6">choline is taken back up to make new ACh</text>
<g transform="translate(300,4)"><circle cx="4" cy="4" r="4" class="dO"/><text x="12" y="8" class="s">Ca²⁺</text><circle cx="4" cy="18" r="4" class="dG"/><text x="12" y="22" class="s">ACh</text><circle cx="4" cy="32" r="4" class="dY"/><text x="12" y="36" class="s">Na⁺</text></g>
</svg>`);

MP.sc("skm",`<svg viewBox="0 0 360 260" role="img" aria-label="Animated sarcomere: calcium release, troponin, cross-bridge cycling and filament sliding">
<rect x="20" y="10" width="320" height="34" rx="10" class="fP"/><text x="180" y="31" text-anchor="middle" class="s">sarcoplasmic reticulum (Ca²⁺ store)</text>
<rect x="172" y="10" width="16" height="70" class="fN"/><text x="198" y="70" class="s">T-tubule</text>
<rect x="166" y="46" width="28" height="12" rx="4" class="fO" data-pulse="1"/><text x="140" y="56" class="s" text-anchor="end">DHPR → RyR1</text>
<g data-move="0,50" data-on="0" data-t="1.2s"><circle cx="180" cy="12" r="5" fill="var(--acc)"/></g>
<g data-move="0,70" data-on="2" data-t="1.6s"><circle cx="90" cy="46" r="4.5" class="dO"/><circle cx="130" cy="46" r="4.5" class="dO"/><circle cx="230" cy="46" r="4.5" class="dO"/><circle cx="270" cy="46" r="4.5" class="dO"/></g>
<g data-move="0,-74" data-on="7" data-t="1.6s"><circle cx="90" cy="120" r="4.5" class="dO"/><circle cx="130" cy="120" r="4.5" class="dO"/><circle cx="230" cy="120" r="4.5" class="dO"/><circle cx="270" cy="120" r="4.5" class="dO"/></g>
<g data-show="3-6"><circle cx="100" cy="118" r="3.5" class="dO"/><circle cx="140" cy="118" r="3.5" class="dO"/><circle cx="220" cy="118" r="3.5" class="dO"/><circle cx="260" cy="118" r="3.5" class="dO"/></g>
<g data-tf="4:translate(26px,0px);7:none"><rect x="24" y="100" width="6" height="130" class="dN"/><text x="27" y="245" text-anchor="middle" class="s">Z</text>
<rect x="30" y="122" width="130" height="6" class="dR"/><rect x="30" y="202" width="130" height="6" class="dR"/>
<path d="M30 118 L160 118" stroke="#a16207" stroke-width="2.5" data-tf="3:translate(0px,-5px);7:none"/></g>
<g data-tf="4:translate(-26px,0px);7:none"><rect x="330" y="100" width="6" height="130" class="dN"/><text x="333" y="245" text-anchor="middle" class="s">Z</text>
<rect x="200" y="122" width="130" height="6" class="dR"/><rect x="200" y="202" width="130" height="6" class="dR"/>
<path d="M200 118 L330 118" stroke="#a16207" stroke-width="2.5" data-tf="3:translate(0px,-5px);7:none"/></g>
<rect x="90" y="158" width="180" height="14" rx="7" fill="#7c3aed"/>
<g stroke="#7c3aed" stroke-width="3" fill="#a78bfa">
<g data-tf="4:rotate(-25deg);6:none;7:none"><line x1="110" y1="158" x2="118" y2="134"/><circle cx="118" cy="132" r="5"/></g>
<g data-tf="4:rotate(-25deg);6:none;7:none"><line x1="140" y1="158" x2="148" y2="134"/><circle cx="148" cy="132" r="5"/></g>
<g data-tf="4:rotate(25deg);6:none;7:none"><line x1="250" y1="158" x2="242" y2="134"/><circle cx="242" cy="132" r="5"/></g>
<g data-tf="4:rotate(25deg);6:none;7:none"><line x1="220" y1="158" x2="212" y2="134"/><circle cx="212" cy="132" r="5"/></g>
<g data-tf="4:rotate(25deg);6:none;7:none"><line x1="110" y1="172" x2="118" y2="196"/><circle cx="118" cy="198" r="5"/></g>
<g data-tf="4:rotate(-25deg);6:none;7:none"><line x1="250" y1="172" x2="242" y2="196"/><circle cx="242" cy="198" r="5"/></g></g>
<g data-move="0,22" data-on="5" data-t="1.4s"><circle cx="118" cy="104" r="5" class="dG"/><circle cx="242" cy="104" r="5" class="dG"/></g>
<text x="180" y="186" text-anchor="middle" class="s" style="fill:#fff">myosin (thick)</text>
<text x="70" y="146" text-anchor="middle" class="s">actin (thin)</text>
<text x="180" y="254" text-anchor="middle" class="tR b" data-show="3">tropomyosin moves off the binding sites</text>
<text x="180" y="254" text-anchor="middle" class="tR b" data-show="4">power stroke: Z lines pulled together</text>
<text x="180" y="254" text-anchor="middle" class="tG b" data-show="5">ATP binds → myosin lets go</text>
<text x="180" y="254" text-anchor="middle" class="tP b" data-show="6">ATP split → head re-cocked</text>
<text x="180" y="254" text-anchor="middle" class="s" data-show="7">SERCA pumps Ca²⁺ back → relaxation</text>
<g transform="translate(276,62)"><circle cx="4" cy="4" r="4" class="dO"/><text x="12" y="8" class="s">Ca²⁺</text><circle cx="40" cy="4" r="4" class="dG"/><text x="48" y="8" class="s">ATP</text></g>
</svg>`);

MP.sc("smooth",`<svg viewBox="0 0 360 250" role="img" aria-label="Animated smooth muscle cell contracting with calcium and calmodulin and relaxing with nitric oxide">
<g data-tf="3:scaleX(.78);5:none">
<rect x="30" y="80" width="300" height="100" rx="50" class="fK"/>
<g stroke="#7c3aed" stroke-width="3"><line x1="70" y1="110" x2="160" y2="150"/><line x1="200" y1="110" x2="290" y2="150"/><line x1="70" y1="150" x2="160" y2="110"/><line x1="200" y1="150" x2="290" y2="110"/></g>
<g data-show="3-4" class="tP b" style="font-size:10px"><text x="110" y="126">P</text><text x="244" y="126">P</text><text x="110" y="148">P</text><text x="244" y="148">P</text></g></g>
<text x="180" y="200" text-anchor="middle" class="s">smooth muscle cell</text>
<circle cx="180" cy="130" r="14" class="fY" data-pulse="1"/><text x="180" y="134" text-anchor="middle" style="font-size:8px">CaM</text>
<rect x="196" y="118" width="40" height="22" rx="6" class="fG" data-pulse="2" data-op="6:.25"/><text x="216" y="133" text-anchor="middle" style="font-size:8px">MLCK</text>
<g data-show="6"><text x="216" y="134" text-anchor="middle" class="tR b" style="font-size:20px">✕</text></g>
<g data-move="0,58" data-on="0" data-t="1.6s"><circle cx="150" cy="54" r="4.5" class="dO"/><circle cx="170" cy="54" r="4.5" class="dO"/><circle cx="190" cy="54" r="4.5" class="dO"/></g>
<g data-show="1-4"><circle cx="170" cy="120" r="3.5" class="dO"/><circle cx="190" cy="120" r="3.5" class="dO"/><circle cx="170" cy="140" r="3.5" class="dO"/><circle cx="190" cy="140" r="3.5" class="dO"/></g>
<rect x="20" y="16" width="320" height="22" rx="8" class="fN" data-op="0:.4;5:1"/><text x="180" y="31" text-anchor="middle" class="s">endothelium</text>
<g data-move="0,70" data-on="5" data-t="1.6s"><circle cx="100" cy="44" r="4" class="dB"/><circle cx="180" cy="44" r="4" class="dB"/><circle cx="260" cy="44" r="4" class="dB"/></g>
<text x="40" y="60" class="s">Gq (α₁, M₃) → IP₃ → Ca²⁺</text>
<text x="180" y="226" text-anchor="middle" class="tP b" data-show="3">myosin light chain phosphorylated → contracts</text>
<text x="180" y="226" text-anchor="middle" class="tP b" data-show="4">latch state: tone held with little ATP</text>
<text x="180" y="226" text-anchor="middle" class="tB b" data-show="5">NO → cGMP → MLC phosphatase → relaxes</text>
<text x="180" y="226" text-anchor="middle" class="tG b" data-show="6">β₂ → cAMP → PKA blocks MLCK</text>
<g transform="translate(250,196)"><circle cx="4" cy="4" r="4" class="dO"/><text x="12" y="8" class="s">Ca²⁺</text><circle cx="50" cy="4" r="4" class="dB"/><text x="58" y="8" class="s">NO</text></g>
</svg>`);

MP.sc("cardmus",`<svg viewBox="0 0 360 250" role="img" aria-label="Animated cardiac myocyte: trigger calcium, SR release, contraction, SERCA and NCX">
<rect x="20" y="40" width="320" height="180" rx="16" class="fR" fill-opacity=".18"/>
<text x="24" y="240" class="s">cardiac myocyte</text>
<rect x="60" y="70" width="240" height="30" rx="10" class="fP"/><text x="180" y="90" text-anchor="middle" class="s">SR</text>
<rect x="172" y="20" width="16" height="64" class="fN"/><text x="196" y="30" class="s">T-tubule</text>
<rect x="166" y="96" width="28" height="12" rx="4" class="fO" data-pulse="1-2"/><text x="146" y="118" class="s" text-anchor="end">L-type → RyR2</text>
<g data-tf="3:scaleX(.82);4:none"><rect x="60" y="150" width="240" height="16" rx="8" fill="#dc2626" fill-opacity=".6"/><rect x="60" y="176" width="240" height="16" rx="8" fill="#dc2626" fill-opacity=".6"/></g>
<text x="180" y="210" text-anchor="middle" class="s">myofilaments</text>
<circle cx="80" cy="85" r="11" class="fG" data-pulse="4"/><text x="80" y="88" text-anchor="middle" style="font-size:7px">SERCA</text>
<rect x="14" y="150" width="14" height="28" rx="5" class="fY" data-pulse="5"/><text x="12" y="146" class="s">NCX</text>
<g data-move="0,60" data-on="0" data-t="1.2s"><circle cx="180" cy="22" r="5" fill="var(--acc)"/></g>
<g data-move="0,26" data-on="1" data-t="1.4s"><circle cx="176" cy="80" r="4" class="dO"/><circle cx="184" cy="80" r="4" class="dO"/></g>
<g data-move="0,50" data-on="2" data-t="1.5s"><circle cx="110" cy="100" r="4.5" class="dO"/><circle cx="140" cy="100" r="4.5" class="dO"/><circle cx="220" cy="100" r="4.5" class="dO"/><circle cx="250" cy="100" r="4.5" class="dO"/><circle cx="280" cy="100" r="4.5" class="dO"/></g>
<g data-show="2-3"><circle cx="100" cy="140" r="3.5" class="dO"/><circle cx="150" cy="140" r="3.5" class="dO"/><circle cx="210" cy="140" r="3.5" class="dO"/><circle cx="260" cy="140" r="3.5" class="dO"/></g>
<g data-move="-30,-50" data-on="4" data-t="1.6s"><circle cx="110" cy="140" r="4.5" class="dO"/><circle cx="120" cy="150" r="4.5" class="dO"/></g>
<g data-move="-30,0" data-on="5" data-t="1.6s"><circle cx="40" cy="164" r="4.5" class="dO"/></g>
<g data-move="30,0" data-on="5" data-t="1.6s"><circle cx="0" cy="156" r="4" class="dY"/><circle cx="0" cy="164" r="4" class="dY"/><circle cx="0" cy="172" r="4" class="dY"/></g>
<text x="180" y="132" text-anchor="middle" class="tR b" data-show="3">more Ca²⁺ = stronger squeeze</text>
<text x="200" y="132" text-anchor="middle" class="tG b" data-show="4">β₁/PKA releases phospholamban brake</text>
<text x="200" y="132" text-anchor="middle" class="b" data-show="5">3 Na⁺ in · 1 Ca²⁺ out</text>
<g transform="translate(232,236)"><circle cx="4" cy="4" r="4" class="dO"/><text x="12" y="8" class="s">Ca²⁺</text><circle cx="44" cy="4" r="4" class="dY"/><text x="52" y="8" class="s">Na⁺</text></g>
</svg>`);
