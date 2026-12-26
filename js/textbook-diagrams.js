/**
 * CBSE Class XII Physics (Code 042) — Publication-Grade NCERT Textbook SVG Diagram Engine (v5.8)
 * Renders razor-sharp black-and-white vector physics diagrams with authentic textbook symbols,
 * mid-ray arrowheads, zigzag resistors, helical inductors, dimension brackets, and labeled axes.
 */

const SVG_DEFS = (uid) => `
  <defs>
    <marker id="arr-${uid}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#111" />
    </marker>
    <marker id="arr-sm-${uid}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 2 L 8.5 5 L 0 8 z" fill="#111" />
    </marker>
  </defs>
`;

let _svgCounter = 0;

export function renderTextbookDiagramSvg(diagramType) {
  const t = String(diagramType || "").toLowerCase().trim();
  if (!t || t === "none") return "";
  const uid = ++_svgCounter;

  // 1. PRISM REFRACTION & ANGLE OF DEVIATION
  if (t.includes("prism") || t.includes("deviation") || t.includes("dispersion")) {
    return `
      <svg viewBox="0 0 380 185" class="exam-svg-diag" aria-label="Refraction through glass prism">
        ${SVG_DEFS(uid)}
        <polygon points="190,22 92,158 288,158" fill="#f8fafc" stroke="#111" stroke-width="1.8"/>
        <text x="185" y="16" font-size="12" font-family="Times New Roman, serif" font-weight="bold">A</text>
        <text x="79" y="166" font-size="12" font-family="Times New Roman, serif" font-weight="bold">B</text>
        <text x="292" y="166" font-size="12" font-family="Times New Roman, serif" font-weight="bold">C</text>
        <!-- Incident ray PQ -->
        <line x1="36" y1="126" x2="136" y2="96" stroke="#111" stroke-width="1.5" marker-end="url(#arr-${uid})"/>
        <text x="30" y="138" font-size="11" font-family="Times New Roman, serif">P</text>
        <text x="122" y="92" font-size="11" font-family="Times New Roman, serif">Q</text>
        <!-- Refracted ray QR inside prism -->
        <line x1="136" y1="96" x2="244" y2="96" stroke="#111" stroke-width="1.5" marker-end="url(#arr-${uid})"/>
        <text x="249" y="92" font-size="11" font-family="Times New Roman, serif">R</text>
        <!-- Emergent ray RS -->
        <line x1="244" y1="96" x2="344" y2="126" stroke="#111" stroke-width="1.5" marker-end="url(#arr-${uid})"/>
        <text x="346" y="136" font-size="11" font-family="Times New Roman, serif">S</text>
        <!-- Dotted extensions showing deviation δ -->
        <line x1="136" y1="96" x2="232" y2="67" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
        <line x1="244" y1="96" x2="148" y2="67" stroke="#111" stroke-width="1.1" stroke-dasharray="4 3"/>
        <!-- Normals N1 and N2 -->
        <line x1="104" y1="74" x2="180" y2="128" stroke="#444" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="276" y1="74" x2="200" y2="128" stroke="#444" stroke-width="1" stroke-dasharray="3 2"/>
        <text x="95" y="72" font-size="10" font-family="Times New Roman, serif" font-style="italic">N₁</text>
        <text x="278" y="72" font-size="10" font-family="Times New Roman, serif" font-style="italic">N₂</text>
        <!-- Angle labels -->
        <text x="103" y="102" font-size="11" font-family="Times New Roman, serif" font-style="italic">i</text>
        <text x="150" y="108" font-size="10" font-family="Times New Roman, serif" font-style="italic">r₁</text>
        <text x="220" y="108" font-size="10" font-family="Times New Roman, serif" font-style="italic">r₂</text>
        <text x="272" y="102" font-size="11" font-family="Times New Roman, serif" font-style="italic">e</text>
        <text x="186" y="72" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">δ</text>
        <text x="135" y="178" font-size="10" font-family="Times New Roman, serif">Fig: Refraction through Glass Prism</text>
      </svg>`;
  }

  // 2. YOUNG'S DOUBLE SLIT EXPERIMENT (YDSE)
  if (t.includes("ydse") || t.includes("slit") || t.includes("interference") || t.includes("wave_optics")) {
    return `
      <svg viewBox="0 0 380 180" class="exam-svg-diag" aria-label="Young's Double Slit Experiment">
        ${SVG_DEFS(uid)}
        <!-- Slit barrier -->
        <line x1="105" y1="22" x2="105" y2="56" stroke="#111" stroke-width="2.5"/>
        <line x1="105" y1="68" x2="105" y2="112" stroke="#111" stroke-width="2.5"/>
        <line x1="105" y1="124" x2="105" y2="158" stroke="#111" stroke-width="2.5"/>
        <text x="84" y="65" font-size="11" font-family="Times New Roman, serif" font-style="italic">S₁</text>
        <text x="84" y="122" font-size="11" font-family="Times New Roman, serif" font-style="italic">S₂</text>
        <!-- Coherent source S -->
        <circle cx="38" cy="90" r="3" fill="#111"/>
        <text x="24" y="94" font-size="12" font-family="Times New Roman, serif" font-style="italic">S</text>
        <line x1="41" y1="90" x2="102" y2="62" stroke="#111" stroke-width="1.1" stroke-dasharray="3 2"/>
        <line x1="41" y1="90" x2="102" y2="118" stroke="#111" stroke-width="1.1" stroke-dasharray="3 2"/>
        <!-- Central axis -->
        <line x1="105" y1="90" x2="335" y2="90" stroke="#444" stroke-width="1.1" stroke-dasharray="5 3"/>
        <!-- Screen -->
        <line x1="322" y1="18" x2="322" y2="162" stroke="#111" stroke-width="2.4"/>
        <text x="328" y="94" font-size="11" font-family="Times New Roman, serif" font-weight="bold">O</text>
        <text x="305" y="14" font-size="10" font-family="Times New Roman, serif">Screen</text>
        <!-- Rays S1P and S2P -->
        <circle cx="322" cy="42" r="2.6" fill="#111"/>
        <text x="328" y="45" font-size="11" font-family="Times New Roman, serif" font-weight="bold">P</text>
        <line x1="105" y1="62" x2="319" y2="42" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <line x1="105" y1="118" x2="319" y2="42" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <!-- Path difference perpendicular -->
        <line x1="105" y1="62" x2="124" y2="111" stroke="#111" stroke-width="1.1" stroke-dasharray="2 2"/>
        <text x="115" y="132" font-size="9.5" font-family="Times New Roman, serif" font-style="italic">Δx = d sin θ</text>
        <!-- Dimensions d, D, y -->
        <line x1="68" y1="62" x2="68" y2="118" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="56" y="94" font-size="11" font-family="Times New Roman, serif" font-style="italic">d</text>
        <line x1="108" y1="164" x2="319" y2="164" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="208" y="176" font-size="11" font-family="Times New Roman, serif" font-style="italic">D</text>
        <line x1="344" y1="44" x2="344" y2="88" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="350" y="70" font-size="11" font-family="Times New Roman, serif" font-style="italic">y</text>
      </svg>`;
  }

  // 3. CONVEX LENS RAY DIAGRAM (TEXTBOOK STYLE WITH ARROWS & u/v BRACKETS)
  if (t.includes("ray") || t.includes("lens") || t.includes("optics") || t.includes("mirror")) {
    return `
      <svg viewBox="0 0 390 185" class="exam-svg-diag" aria-label="Convex lens ray diagram">
        ${SVG_DEFS(uid)}
        <!-- Principal axis -->
        <line x1="16" y1="90" x2="374" y2="90" stroke="#111" stroke-width="1.2"/>
        <!-- Biconvex Lens -->
        <path d="M195,22 Q212,90 195,158 Q178,90 195,22 Z" fill="#f8fafc" stroke="#111" stroke-width="1.7"/>
        <line x1="195" y1="22" x2="195" y2="158" stroke="#555" stroke-width="0.9" stroke-dasharray="3 2"/>
        <text x="199" y="103" font-size="11" font-family="Times New Roman, serif" font-weight="bold">O</text>
        <!-- Foci -->
        <circle cx="135" cy="90" r="2.3" fill="#111"/><text x="128" y="105" font-size="10.5" font-family="Times New Roman, serif">F₁</text>
        <circle cx="75" cy="90" r="2.3" fill="#111"/><text x="64" y="105" font-size="10.5" font-family="Times New Roman, serif">2F₁</text>
        <circle cx="255" cy="90" r="2.3" fill="#111"/><text x="250" y="105" font-size="10.5" font-family="Times New Roman, serif">F₂</text>
        <circle cx="315" cy="90" r="2.3" fill="#111"/><text x="307" y="105" font-size="10.5" font-family="Times New Roman, serif">2F₂</text>
        <!-- Object AB between F1 and 2F1 -->
        <line x1="102" y1="90" x2="102" y2="48" stroke="#111" stroke-width="2" marker-end="url(#arr-${uid})"/>
        <text x="96" y="42" font-size="11" font-family="Times New Roman, serif" font-weight="bold">A</text>
        <text x="96" y="104" font-size="11" font-family="Times New Roman, serif" font-weight="bold">B</text>
        <!-- Ray 1: Parallel to axis, then through F2 -->
        <line x1="102" y1="48" x2="152" y2="48" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <line x1="152" y1="48" x2="195" y2="48" stroke="#111" stroke-width="1.4"/>
        <line x1="195" y1="48" x2="262" y2="95" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <line x1="262" y1="95" x2="346" y2="154" stroke="#111" stroke-width="1.4"/>
        <!-- Ray 2: Through optical centre O -->
        <line x1="102" y1="48" x2="232" y2="106" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <line x1="232" y1="106" x2="346" y2="154" stroke="#111" stroke-width="1.4"/>
        <!-- Image A'B' beyond 2F2 -->
        <line x1="346" y1="90" x2="346" y2="151" stroke="#111" stroke-width="2" marker-end="url(#arr-${uid})"/>
        <text x="351" y="156" font-size="11" font-family="Times New Roman, serif" font-weight="bold">A'</text>
        <text x="342" y="84" font-size="11" font-family="Times New Roman, serif" font-weight="bold">B'</text>
        <!-- u and v dimension lines -->
        <line x1="104" y1="170" x2="193" y2="170" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="144" y="181" font-size="11" font-family="Times New Roman, serif" font-style="italic">−u</text>
        <line x1="197" y1="170" x2="344" y2="170" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="266" y="181" font-size="11" font-family="Times New Roman, serif" font-style="italic">+v</text>
      </svg>`;
  }

  // 4. SERIES LCR AC CIRCUIT (ZIGZAG R, HELICAL L, PARALLEL C, AC SOURCE)
  if (t.includes("lcr") || t.includes("ac") || t.includes("circuit") || t.includes("induct")) {
    return `
      <svg viewBox="0 0 390 175" class="exam-svg-diag" aria-label="Series LCR AC Circuit">
        ${SVG_DEFS(uid)}
        <!-- Outer loop wires -->
        <polyline points="50,48 50,136 176,136" fill="none" stroke="#111" stroke-width="1.5"/>
        <polyline points="214,136 340,136 340,48 308,48" fill="none" stroke="#111" stroke-width="1.5"/>
        <line x1="50" y1="48" x2="72" y2="48" stroke="#111" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <text x="56" y="40" font-size="11" font-family="Times New Roman, serif" font-style="italic">I</text>
        <!-- Zigzag Resistor R -->
        <polyline points="72,48 77,39 85,57 93,39 101,57 109,39 117,57 122,48" fill="none" stroke="#111" stroke-width="1.6"/>
        <text x="93" y="29" font-size="12" font-family="Times New Roman, serif" font-weight="bold">R</text>
        <text x="90" y="74" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">V_R</text>
        <!-- Wire R to L -->
        <line x1="122" y1="48" x2="156" y2="48" stroke="#111" stroke-width="1.5"/>
        <!-- Helical Inductor L (4 smooth arcs) -->
        <path d="M156,48 C156,30 172,30 172,48 C172,30 188,30 188,48 C188,30 204,30 204,48 C204,30 220,30 220,48" fill="none" stroke="#111" stroke-width="1.7"/>
        <text x="184" y="25" font-size="12" font-family="Times New Roman, serif" font-weight="bold">L</text>
        <text x="182" y="74" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">V_L</text>
        <!-- Wire L to C -->
        <line x1="220" y1="48" x2="274" y2="48" stroke="#111" stroke-width="1.5"/>
        <!-- Parallel Plate Capacitor C -->
        <line x1="274" y1="31" x2="274" y2="65" stroke="#111" stroke-width="2.1"/>
        <line x1="286" y1="31" x2="286" y2="65" stroke="#111" stroke-width="2.1"/>
        <line x1="286" y1="48" x2="308" y2="48" stroke="#111" stroke-width="1.5"/>
        <text x="275" y="24" font-size="12" font-family="Times New Roman, serif" font-weight="bold">C</text>
        <text x="273" y="80" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">V_C</text>
        <!-- Sinusoidal AC Source -->
        <circle cx="195" cy="136" r="19" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <path d="M183,136 Q189,124 195,136 T207,136" fill="none" stroke="#111" stroke-width="1.6"/>
        <text x="150" y="169" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">V = V₀ sin(ωt)</text>
      </svg>`;
  }

  // 5. BALANCED WHEATSTONE BRIDGE (4 ZIGZAG RESISTORS + GALVANOMETER + BATTERY + KEY)
  if (t.includes("wheatstone") || t.includes("bridge") || t.includes("kirchhoff") || t.includes("resistor")) {
    return `
      <svg viewBox="0 0 380 190" class="exam-svg-diag" aria-label="Wheatstone bridge circuit">
        ${SVG_DEFS(uid)}
        <!-- Top-Left arm AB with zigzag P -->
        <line x1="85" y1="84" x2="112" y2="68" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <polyline points="112,68 113,60 124,66 125,52 136,58 137,44 148,50 151,44" fill="none" stroke="#111" stroke-width="1.5"/>
        <line x1="151" y1="44" x2="190" y2="22" stroke="#111" stroke-width="1.4"/>
        <text x="112" y="42" font-size="12" font-family="Times New Roman, serif" font-weight="bold">P</text>
        <!-- Top-Right arm BC with zigzag Q -->
        <line x1="190" y1="22" x2="229" y2="44" stroke="#111" stroke-width="1.4"/>
        <polyline points="229,44 232,50 243,44 244,58 255,52 256,66 267,60 268,68" fill="none" stroke="#111" stroke-width="1.5"/>
        <line x1="268" y1="68" x2="295" y2="84" stroke="#111" stroke-width="1.4"/>
        <text x="258" y="42" font-size="12" font-family="Times New Roman, serif" font-weight="bold">Q</text>
        <!-- Bottom-Left arm AD with zigzag R -->
        <line x1="85" y1="84" x2="112" y2="100" stroke="#111" stroke-width="1.4"/>
        <polyline points="112,100 120,97 119,111 130,105 131,119 142,113 143,127 151,124" fill="none" stroke="#111" stroke-width="1.5"/>
        <line x1="151" y1="124" x2="190" y2="146" stroke="#111" stroke-width="1.4"/>
        <text x="112" y="132" font-size="12" font-family="Times New Roman, serif" font-weight="bold">R</text>
        <!-- Bottom-Right arm DC with zigzag S -->
        <line x1="190" y1="146" x2="229" y2="124" stroke="#111" stroke-width="1.4"/>
        <polyline points="229,124 237,127 238,113 249,119 250,105 261,111 260,97 268,100" fill="none" stroke="#111" stroke-width="1.5"/>
        <line x1="268" y1="100" x2="295" y2="84" stroke="#111" stroke-width="1.4"/>
        <text x="258" y="132" font-size="12" font-family="Times New Roman, serif" font-weight="bold">S</text>
        <!-- Galvanometer arm BD -->
        <line x1="190" y1="22" x2="190" y2="69" stroke="#111" stroke-width="1.4"/>
        <circle cx="190" cy="84" r="15" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <text x="184" y="89" font-size="13" font-family="Times New Roman, serif" font-weight="bold">G</text>
        <line x1="190" y1="99" x2="190" y2="146" stroke="#111" stroke-width="1.4"/>
        <!-- Nodes A, B, C, D -->
        <circle cx="85" cy="84" r="2.8" fill="#111"/><text x="71" y="88" font-size="12" font-family="Times New Roman, serif" font-weight="bold">A</text>
        <circle cx="190" cy="22" r="2.8" fill="#111"/><text x="186" y="15" font-size="12" font-family="Times New Roman, serif" font-weight="bold">B</text>
        <circle cx="295" cy="84" r="2.8" fill="#111"/><text x="301" y="88" font-size="12" font-family="Times New Roman, serif" font-weight="bold">C</text>
        <circle cx="190" cy="146" r="2.8" fill="#111"/><text x="185" y="160" font-size="12" font-family="Times New Roman, serif" font-weight="bold">D</text>
        <!-- External DC Battery E -->
        <polyline points="85,84 52,84 52,174 176,174" fill="none" stroke="#111" stroke-width="1.4"/>
        <line x1="176" y1="162" x2="176" y2="186" stroke="#111" stroke-width="1.6"/>
        <line x1="184" y1="168" x2="184" y2="180" stroke="#111" stroke-width="3"/>
        <text x="164" y="166" font-size="11" font-family="Times New Roman, serif">+</text>
        <text x="188" y="166" font-size="11" font-family="Times New Roman, serif">−</text>
        <polyline points="184,174 328,174 328,84 295,84" fill="none" stroke="#111" stroke-width="1.4"/>
        <text x="200" y="186" font-size="11" font-family="Times New Roman, serif" font-style="italic">E (Battery)</text>
      </svg>`;
  }

  // 6. FULL-WAVE RECTIFIER (TRANSFORMER + 2 DIODES + LOAD RESISTOR)
  if (t.includes("rectifier") || t.includes("transformer")) {
    return `
      <svg viewBox="0 0 385 170" class="exam-svg-diag" aria-label="Full-wave center-tap rectifier">
        ${SVG_DEFS(uid)}
        <!-- Primary coil -->
        <path d="M56,42 C72,42 72,56 56,56 C72,56 72,70 56,70 C72,70 72,84 56,84 C72,84 72,98 56,98 C72,98 72,112 56,112" fill="none" stroke="#111" stroke-width="1.6"/>
        <line x1="28" y1="42" x2="56" y2="42" stroke="#111" stroke-width="1.4"/>
        <line x1="28" y1="112" x2="56" y2="112" stroke="#111" stroke-width="1.4"/>
        <text x="14" y="81" font-size="11" font-family="Times New Roman, serif">AC In</text>
        <!-- Iron core -->
        <line x1="82" y1="36" x2="82" y2="122" stroke="#111" stroke-width="1.8"/>
        <line x1="88" y1="36" x2="88" y2="122" stroke="#111" stroke-width="1.8"/>
        <!-- Secondary coil -->
        <path d="M114,42 C98,42 98,56 114,56 C98,56 98,70 114,70 C98,70 98,84 114,84 C98,84 98,98 114,98 C98,98 98,112 114,112" fill="none" stroke="#111" stroke-width="1.6"/>
        <!-- Top branch & Diode D1 -->
        <line x1="114" y1="42" x2="178" y2="42" stroke="#111" stroke-width="1.4"/>
        <polygon points="178,32 178,52 198,42" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <line x1="198" y1="32" x2="198" y2="52" stroke="#111" stroke-width="2"/>
        <text x="180" y="26" font-size="11" font-family="Times New Roman, serif" font-weight="bold">D₁</text>
        <!-- Bottom branch & Diode D2 -->
        <line x1="114" y1="112" x2="178" y2="112" stroke="#111" stroke-width="1.4"/>
        <polygon points="178,102 178,122 198,112" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <line x1="198" y1="102" x2="198" y2="122" stroke="#111" stroke-width="2"/>
        <text x="180" y="136" font-size="11" font-family="Times New Roman, serif" font-weight="bold">D₂</text>
        <!-- Join D1 & D2 to Load RL -->
        <polyline points="198,42 252,42 252,112 198,112" fill="none" stroke="#111" stroke-width="1.4"/>
        <line x1="252" y1="77" x2="318" y2="77" stroke="#111" stroke-width="1.4"/>
        <!-- Center tap T to Load RL -->
        <circle cx="106" cy="77" r="2.6" fill="#111"/>
        <polyline points="106,77 224,77 224,148 318,148 318,124" fill="none" stroke="#111" stroke-width="1.4"/>
        <!-- Load Resistor RL zigzag -->
        <polyline points="318,77 318,86 309,90 327,96 309,102 327,108 309,114 318,118 318,124" fill="none" stroke="#111" stroke-width="1.6"/>
        <text x="332" y="106" font-size="12" font-family="Times New Roman, serif" font-weight="bold">R_L</text>
        <text x="130" y="164" font-size="10" font-family="Times New Roman, serif">Fig: Full-Wave Center-Tap Rectifier</text>
      </svg>`;
  }

  // 7. p-n JUNCTION DIODE V-I CHARACTERISTICS
  if (t.includes("diode") || t.includes("pn") || t.includes("semi")) {
    return `
      <svg viewBox="0 0 380 180" class="exam-svg-diag" aria-label="p-n junction diode V-I characteristics">
        ${SVG_DEFS(uid)}
        <!-- Axes with arrowheads -->
        <line x1="28" y1="96" x2="356" y2="96" stroke="#111" stroke-width="1.4" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <line x1="190" y1="168" x2="190" y2="16" stroke="#111" stroke-width="1.4" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <!-- Forward bias curve -->
        <path d="M190,96 L236,95 Q256,92 272,62 Q284,38 294,20" fill="none" stroke="#111" stroke-width="2.1"/>
        <!-- Reverse bias curve -->
        <path d="M190,96 L94,102 Q76,104 70,156" fill="none" stroke="#111" stroke-width="2.1"/>
        <!-- Knee & Breakdown dotted markers -->
        <line x1="246" y1="96" x2="246" y2="82" stroke="#555" stroke-width="1" stroke-dasharray="3 2"/>
        <line x1="78" y1="96" x2="78" y2="112" stroke="#555" stroke-width="1" stroke-dasharray="3 2"/>
        <!-- Labels -->
        <text x="316" y="88" font-size="11" font-family="Times New Roman, serif" font-weight="bold">+V (V)</text>
        <text x="197" y="25" font-size="11" font-family="Times New Roman, serif" font-weight="bold">+I (mA)</text>
        <text x="32" y="88" font-size="11" font-family="Times New Roman, serif" font-weight="bold">−V (V)</text>
        <text x="197" y="166" font-size="11" font-family="Times New Roman, serif" font-weight="bold">−I (μA)</text>
        <text x="233" y="110" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">V_k (0.7V)</text>
        <text x="58" y="88" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">V_br</text>
        <text x="275" y="54" font-size="10" font-family="Times New Roman, serif">Forward Bias</text>
        <text x="88" y="138" font-size="10" font-family="Times New Roman, serif">Reverse Breakdown</text>
      </svg>`;
  }

  // 8. PHOTOELECTRIC EFFECT: STOPPING POTENTIAL VS FREQUENCY (2 METALS)
  if (t.includes("photoelectric") || t.includes("dual") || t.includes("stopping")) {
    return `
      <svg viewBox="0 0 380 180" class="exam-svg-diag" aria-label="Stopping potential vs frequency graph">
        ${SVG_DEFS(uid)}
        <line x1="56" y1="126" x2="352" y2="126" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <line x1="92" y1="168" x2="92" y2="16" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <!-- Metal A line -->
        <line x1="142" y1="126" x2="262" y2="26" stroke="#111" stroke-width="2"/>
        <line x1="92" y1="168" x2="142" y2="126" stroke="#111" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="228" y="34" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">Metal A</text>
        <!-- Metal B parallel line -->
        <line x1="204" y1="126" x2="324" y2="26" stroke="#111" stroke-width="2"/>
        <line x1="154" y1="168" x2="204" y2="126" stroke="#111" stroke-width="1.3" stroke-dasharray="4 3"/>
        <text x="296" y="36" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">Metal B</text>
        <!-- Axis & intercept labels -->
        <text x="278" y="146" font-size="11" font-family="Times New Roman, serif" font-weight="bold">Frequency (ν)</text>
        <text x="24" y="28" font-size="11" font-family="Times New Roman, serif" font-weight="bold">V₀ (V)</text>
        <text x="135" y="141" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">ν₀₁</text>
        <text x="197" y="141" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">ν₀₂</text>
        <text x="34" y="168" font-size="10" font-family="Times New Roman, serif" font-style="italic">−φ₀/e</text>
        <text x="164" y="74" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">Slope = h / e</text>
      </svg>`;
  }

  // 9. NUCLEAR BINDING ENERGY PER NUCLEON CURVE
  if (t.includes("binding") || t.includes("nuclei") || t.includes("nuclear") || t.includes("fission")) {
    return `
      <svg viewBox="0 0 385 180" class="exam-svg-diag" aria-label="Binding energy per nucleon vs Mass number">
        ${SVG_DEFS(uid)}
        <line x1="56" y1="146" x2="362" y2="146" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <line x1="56" y1="146" x2="56" y2="16" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <!-- Characteristic BE/A curve -->
        <path d="M62,134 L72,112 L80,62 L88,92 L98,54 L106,66 L116,48 L152,36 Q210,34 285,48 L342,58" fill="none" stroke="#111" stroke-width="2"/>
        <!-- Key Peaks -->
        <circle cx="80" cy="62" r="2.4" fill="#111"/><text x="66" y="55" font-size="9.5" font-family="Times New Roman, serif">⁴He</text>
        <circle cx="98" cy="54" r="2.4" fill="#111"/><text x="90" y="45" font-size="9.5" font-family="Times New Roman, serif">¹²C</text>
        <circle cx="116" cy="48" r="2.4" fill="#111"/><text x="112" y="40" font-size="9.5" font-family="Times New Roman, serif">¹⁶O</text>
        <circle cx="152" cy="36" r="2.8" fill="#111"/><text x="144" y="27" font-size="10" font-family="Times New Roman, serif" font-weight="bold">⁵⁶Fe (8.75)</text>
        <circle cx="342" cy="58" r="2.4" fill="#111"/><text x="318" y="49" font-size="10" font-family="Times New Roman, serif">²³⁸U (7.6)</text>
        <!-- Labels -->
        <text x="148" y="168" font-size="11" font-family="Times New Roman, serif" font-weight="bold">Mass Number (A)</text>
        <text x="10" y="28" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">BE/A</text>
        <text x="8" y="41" font-size="9.5" font-family="Times New Roman, serif">(MeV)</text>
        <text x="180" y="72" font-size="10" font-family="Times New Roman, serif">Region of Maximum Stability</text>
        <text x="58" y="159" font-size="9.5" font-family="Times New Roman, serif">0</text>
        <text x="144" y="159" font-size="9.5" font-family="Times New Roman, serif">56</text>
        <text x="242" y="159" font-size="9.5" font-family="Times New Roman, serif">150</text>
        <text x="332" y="159" font-size="9.5" font-family="Times New Roman, serif">238</text>
      </svg>`;
  }

  // 10. ELECTRIC DIPOLE AXIAL LINE GEOMETRY (DEFAULT FOR ELECTROSTATICS/MAGNETISM)
  return `
    <svg viewBox="0 0 385 160" class="exam-svg-diag" aria-label="Electric dipole axial line geometry">
      ${SVG_DEFS(uid)}
      <!-- Axial line -->
      <line x1="24" y1="82" x2="365" y2="82" stroke="#111" stroke-width="1.2" stroke-dasharray="5 3"/>
      <!-- Charges -q and +q -->
      <circle cx="86" cy="82" r="11" fill="#fff" stroke="#111" stroke-width="1.7"/>
      <text x="77" y="86" font-size="12" font-family="Times New Roman, serif" font-weight="bold">−q</text>
      <text x="81" y="108" font-size="11" font-family="Times New Roman, serif" font-weight="bold">A</text>
      <circle cx="196" cy="82" r="11" fill="#fff" stroke="#111" stroke-width="1.7"/>
      <text x="187" y="86" font-size="12" font-family="Times New Roman, serif" font-weight="bold">+q</text>
      <text x="191" y="108" font-size="11" font-family="Times New Roman, serif" font-weight="bold">B</text>
      <!-- Center O & dipole moment arrow p -->
      <line x1="141" y1="75" x2="141" y2="89" stroke="#111" stroke-width="1.5"/>
      <text x="136" y="106" font-size="11" font-family="Times New Roman, serif" font-weight="bold">O</text>
      <line x1="106" y1="62" x2="176" y2="62" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
      <text x="137" y="54" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">p</text>
      <!-- Axial point P with E+ and E- vectors -->
      <circle cx="305" cy="82" r="3" fill="#111"/>
      <text x="300" y="103" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold">P</text>
      <line x1="305" y1="82" x2="362" y2="82" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
      <text x="338" y="72" font-size="11" font-family="Times New Roman, serif" font-style="italic">E₊q</text>
      <line x1="305" y1="82" x2="262" y2="82" stroke="#111" stroke-width="1.5" marker-end="url(#arr-${uid})"/>
      <text x="266" y="72" font-size="11" font-family="Times New Roman, serif" font-style="italic">E₋q</text>
      <!-- Dimension brackets 2a and r -->
      <line x1="88" y1="126" x2="194" y2="126" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
      <text x="134" y="140" font-size="11" font-family="Times New Roman, serif" font-style="italic">2a</text>
      <line x1="143" y1="146" x2="303" y2="146" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
      <text x="220" y="157" font-size="11" font-family="Times New Roman, serif" font-style="italic">r</text>
    </svg>`;
}
