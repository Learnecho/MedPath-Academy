/* Unit 8 scenes: Neurophysiology */
{
const wave=(x,y,amp,len,n)=>{let d=`M${x} ${y}`;for(let i=0;i<n;i++)d+=` q${len/4} ${-amp} ${len/2} 0 t${len/2} 0`;return d};
MP.sc("sensory",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated dorsal column and spinothalamic pathways from the foot to the cortex">
<line x1="180" y1="10" x2="180" y2="230" stroke="var(--line)" stroke-dasharray="4 4"/><text x="110" y="14" text-anchor="middle" class="s">same side as foot</text><text x="260" y="14" text-anchor="middle" class="s">opposite side</text>
<rect x="120" y="24" width="120" height="26" rx="10" class="fK" fill-opacity=".3"/><text x="320" y="41" class="s" text-anchor="end">cortex</text>
<rect x="140" y="70" width="80" height="24" rx="10" class="fP" fill-opacity=".3"/><text x="320" y="86" class="s" text-anchor="end">thalamus VPL</text>
<rect x="130" y="120" width="100" height="24" rx="10" class="fY" fill-opacity=".4"/><text x="320" y="136" class="s" text-anchor="end">medulla</text>
<rect x="125" y="180" width="110" height="34" rx="16" class="fN"/><text x="320" y="200" class="s" text-anchor="end">spinal cord</text>
<circle cx="110" cy="200" r="8" class="fO"/><text x="96" y="186" class="s" text-anchor="end">DRG</text>
<path d="M20 250 L60 250 L60 230 L40 220 Z" class="fK"/><text x="20" y="266" class="s">right foot</text>
<path d="M140 200 L140 132" stroke="#2563eb" stroke-width="3" fill="none" data-show="2-"/><path d="M140 132 L220 132 L220 82 L220 37" stroke="#2563eb" stroke-width="3" fill="none" data-show="3-" stroke-dasharray="0" data-op="3:.9"/>
<path d="M140 206 L226 196 L226 86 L226 40" stroke="#dc2626" stroke-width="3" fill="none" data-show="4-"/>
<circle cx="30" cy="240" r="7" class="dB" data-pulse="0" data-tf="1:translate(80px,-40px);2:translate(110px,-108px);3:translate(190px,-108px);5:translate(190px,-158px);6:translate(190px,-205px)"/>
<circle cx="40" cy="246" r="7" class="dR" data-pulse="0" data-tf="1:translate(70px,-40px);4:translate(186px,-50px);5:translate(186px,-160px);6:translate(186px,-206px)"/>
<text x="180" y="250" text-anchor="middle" class="b" data-tx="0:touch & vibration · pain & temperature;1:first neuron in the dorsal root ganglion;2:DCML climbs the same side;3:DCML crosses in the medulla (lemniscus);4:spinothalamic crosses right away in the cord;5:both synapse in the thalamus (VPL);6:arrive at the opposite somatosensory cortex"> </text>
<g transform="translate(236,226)"><circle cx="4" cy="4" r="4" class="dB"/><text x="12" y="8" class="s">DCML</text><circle cx="54" cy="4" r="4" class="dR"/><text x="62" y="8" class="s">spinothal.</text></g>
</svg>`);

MP.sc("motor",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated knee-jerk reflex arc">
<rect x="240" y="16" width="110" height="90" rx="30" class="fN"/><text x="295" y="12" text-anchor="middle" class="s">spinal cord L3–L4</text>
<circle cx="318" cy="76" r="10" class="fR" data-pulse="3-4"/><text x="318" y="100" text-anchor="middle" class="s">α MN</text>
<circle cx="276" cy="78" r="7" class="fP" data-pulse="5"/><text x="262" y="100" text-anchor="middle" class="s">inhib.</text>
<ellipse cx="120" cy="140" rx="90" ry="20" class="fR" fill-opacity=".45" data-tf="4:scaleX(.92);5:none"/><text x="120" y="144" text-anchor="middle" class="s">quadriceps</text>
<ellipse cx="120" cy="186" rx="80" ry="14" class="fR" fill-opacity=".25" data-op="5:.35;6:1"/><text x="120" y="190" text-anchor="middle" class="s">hamstrings</text>
<rect x="60" y="130" width="24" height="10" rx="3" class="fY" data-pulse="1"/><text x="72" y="124" text-anchor="middle" class="s">spindle</text>
<rect x="192" y="160" width="18" height="86" rx="8" class="fK ot" data-tf="4:rotate(-38deg);5:none"/><text x="230" y="250" class="s">lower leg</text>
<circle cx="214" cy="160" r="5" fill="#ca8a04"/><text x="222" y="156" class="s">patellar tendon</text>
<g data-tf="0:rotate(-20deg);1:none"><line x1="250" y1="200" x2="222" y2="164" stroke="#475569" stroke-width="5" stroke-linecap="round"/><rect x="242" y="194" width="22" height="12" rx="3" fill="#475569"/></g>
<path d="M72 130 Q120 60 300 66" class="ln" stroke="#ca8a04" stroke-dasharray="4 3"/><path d="M318 86 Q300 120 150 124" class="ln" stroke="#dc2626" stroke-dasharray="4 3"/><path d="M276 86 Q240 170 170 180" class="ln" stroke="#7c3aed" stroke-dasharray="4 3"/>
<g data-move="210,-64" data-on="1-2" data-t="1.2s"><circle cx="76" cy="128" r="4.5" fill="#ca8a04"/><circle cx="76" cy="128" r="4.5" fill="#ca8a04"/></g>
<g data-move="-160,40" data-on="3-4" data-t="1.1s"><circle cx="312" cy="86" r="4.5" class="dR"/><circle cx="312" cy="86" r="4.5" class="dR"/></g>
<g data-move="-100,96" data-on="5" data-t="1.2s"><circle cx="272" cy="86" r="4.5" class="dP"/></g>
<text x="20" y="30" class="b" data-tx="0:hammer taps the tendon;1:muscle spindle stretched;2:Ia afferent enters the cord;3:one synapse onto α motor neuron;4:quadriceps contracts → kick;5:hamstrings inhibited (reciprocal);6:UMN lesion ↑ reflex · LMN lesion ↓"> </text>
<g transform="translate(20,44)"><circle cx="4" cy="4" r="3.5" fill="#ca8a04"/><text x="10" y="8" class="s">Ia afferent</text><circle cx="72" cy="4" r="3.5" class="dR"/><text x="78" y="8" class="s">motor</text><circle cx="120" cy="4" r="3.5" class="dP"/><text x="126" y="8" class="s">inhibitory</text></g>
</svg>`);

MP.sc("ans",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated sympathetic pathway from the spinal cord through a ganglion to target organs">
<rect x="10" y="20" width="50" height="230" rx="20" class="fN"/><text x="35" y="14" text-anchor="middle" class="s">cord T1–L2</text>
<circle cx="35" cy="120" r="9" class="fO" data-pulse="0"/>
<circle cx="100" cy="120" r="14" class="fY" data-pulse="1"/><text x="100" y="148" text-anchor="middle" class="s">ganglion (Nₙ)</text>
<line x1="44" y1="120" x2="86" y2="120" stroke="#ca8a04" stroke-width="2.5"/>
<path d="M114 120 L180 50 M114 120 L180 110 M114 120 L180 170 M114 120 L180 230" class="ln" stroke-dasharray="4 3"/>
<g data-move="44,0" data-on="1" data-t="1s"><circle cx="44" cy="120" r="4" class="dG"/><circle cx="44" cy="120" r="4" class="dG"/></g>
<g data-move="66,-70" data-on="2-3" data-t="1.1s"><circle cx="114" cy="120" r="4" class="dO"/></g><g data-move="66,-10" data-on="2,4" data-t="1.1s"><circle cx="114" cy="120" r="4" class="dO"/></g><g data-move="66,50" data-on="2,5" data-t="1.1s"><circle cx="114" cy="120" r="4" class="dO"/></g>
<g data-tf="3:scale(1.15)"><path d="M210 50 C192 32 176 50 210 74 C244 50 228 32 210 50 Z" class="fR" data-pulse="3"/></g><text x="250" y="56" class="s" data-tx="3:β₁: HR ↑ contractility ↑">heart</text>
<rect x="186" y="100" width="44" height="12" rx="6" class="fR" fill-opacity=".5" data-tf="4:scaleY(.5)"/><text x="236" y="106" class="s" data-tx="4:α₁ skin/gut constrict">gut & skin vessels</text>
<rect x="186" y="118" width="44" height="12" rx="6" class="fR" fill-opacity=".5" data-tf="4:scaleY(1.5)"/><text x="236" y="128" class="s" data-tx="4:β₂ muscle vessels dilate">muscle vessels</text>
<g data-tf="5:scale(1.15)"><ellipse cx="206" cy="172" rx="14" ry="20" class="fK"/><ellipse cx="236" cy="172" rx="14" ry="20" class="fK"/></g><text x="252" y="176" class="s" data-tx="5:β₂ airways open, glucose ↑">lungs & liver</text>
<g data-show="6"><circle cx="200" cy="226" r="10" class="fB"/><text x="216" y="222" class="s">sweat gland: ACh (M₃)</text><rect x="190" y="240" width="22" height="14" rx="4" class="fY"/><text x="216" y="252" class="s">adrenal medulla → epinephrine</text></g>
<g data-move="66,106" data-on="6" data-t="1.1s"><circle cx="114" cy="120" r="4" class="dG"/></g>
<text x="20" y="266" class="b" data-tx="0:preganglionic neuron fires;1:ACh on nicotinic receptors;2:postganglionic fibers release NE;6:exceptions"> </text>
<g transform="translate(250,10)"><circle cx="4" cy="4" r="3.5" class="dG"/><text x="10" y="8" class="s">ACh</text><circle cx="48" cy="4" r="3.5" class="dO"/><text x="54" y="8" class="s">NE</text></g>
</svg>`);

MP.sc("higher",`<svg viewBox="0 0 360 270" role="img" aria-label="Animated EEG waves for each sleep stage and a night's hypnogram">
<rect x="10" y="20" width="340" height="80" rx="10" fill="var(--soft)"/><text x="20" y="36" class="s">EEG</text>
<path d="${wave(20,66,12,14,23)}" stroke="#2563eb" stroke-width="1.8" fill="none" data-show="0"/>
<path d="${wave(20,66,16,24,13)}" stroke="#7c3aed" stroke-width="1.8" fill="none" data-show="1"/>
<path d="${wave(20,66,10,22,6)} q6 -26 12 0 q4 30 10 0 ${wave(0,0,4,8,10).slice(5)} ${wave(0,0,10,22,4).slice(5)}" stroke="#16a34a" stroke-width="1.8" fill="none" data-show="2"/>
<path d="${wave(20,66,28,56,6)}" stroke="#ea580c" stroke-width="2.2" fill="none" data-show="3"/>
<path d="${wave(20,66,6,10,32)}" stroke="#dc2626" stroke-width="1.6" fill="none" data-show="4"/>
<text x="340" y="36" text-anchor="end" class="b" data-tx="0:awake: alpha 8–13 Hz;1:N1: theta;2:N2: spindle + K-complex;3:N3: delta (deep);4:REM: fast, eyes move;5:the night's pattern;6:neurotransmitters">awake</text>
<rect x="10" y="114" width="340" height="110" rx="10" fill="var(--card)" stroke="var(--line)"/>
<text x="16" y="134" class="s">W</text><text x="16" y="150" class="s">REM</text><text x="16" y="166" class="s">N1</text><text x="16" y="182" class="s">N2</text><text x="16" y="198" class="s">N3</text>
<path d="M44 130 L60 130 L60 162 L72 162 L72 178 L90 178 L90 194 L120 194 L120 178 L132 178 L132 146 L148 146 L148 178 L170 178 L170 194 L188 194 L188 178 L200 178 L200 146 L228 146 L228 178 L256 178 L256 146 L290 146 L290 178 L304 178 L304 146 L340 146" stroke="var(--acc)" stroke-width="2.5" fill="none" data-show="5-"/>
<text x="190" y="216" text-anchor="middle" class="s" data-show="5-">~90-min cycles · REM lengthens toward morning · N3 early</text>
<circle cx="52" cy="130" r="7" fill="var(--acc)" data-tf="1:translate(14px,32px);2:translate(28px,48px);3:translate(54px,64px);4:translate(90px,16px)" data-show="0-4"/>
<text x="180" y="244" text-anchor="middle" class="b" data-tx="2:bruxism happens here;3:sleepwalking, night terrors, bedwetting;4:muscle atonia, dreaming (pons);5:benzodiazepines cut N3 and REM;6:serotonin starts sleep · ACh ↑ in REM · NE ↓ REM"> </text>
</svg>`);
}
