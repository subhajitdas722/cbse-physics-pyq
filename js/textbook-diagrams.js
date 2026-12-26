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
  const key = t;
  if (!t || t === "none") return "";
  const uid = ++_svgCounter;

  // 25. LENS MAKER'S FORMULA DERIVATION (NCERT Fig. 9.18 — Two-Surface Refraction with Intermediate Image I₁)
  if (key === "lens_maker") {
    return `
      <svg viewBox="0 0 410 198" class="exam-svg-diag" aria-label="Lens Maker's formula two-surface refraction with intermediate image">
        ${SVG_DEFS(uid)}
        <!-- Principal Axis -->
        <line x1="12" y1="98" x2="398" y2="98" stroke="#111" stroke-width="1.3"/>
        <!-- Medium labels n1, n2, n1 -->
        <text x="92" y="24" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">n₁ (μ₁)</text>
        <text x="159" y="68" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#1d4ed8">n₂ (μ₂)</text>
        <text x="242" y="24" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">n₁ (μ₁)</text>
        <!-- Thick Biconvex Lens (Surfaces XPY with R1 and XQY with R2) -->
        <path d="M 176 22 Q 204 98 176 174 Q 148 98 176 22 Z" fill="#eef2ff" fill-opacity="0.7" stroke="#111" stroke-width="1.8"/>
        <text x="172" y="16" font-size="11" font-family="Times New Roman, serif" font-weight="bold">X</text>
        <text x="172" y="188" font-size="11" font-family="Times New Roman, serif" font-weight="bold">Y</text>
        <text x="150" y="112" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">P₁</text>
        <text x="192" y="112" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">P₂</text>
        <!-- Point Object O on Principal Axis -->
        <circle cx="32" cy="98" r="2.8" fill="#111"/>
        <text x="26" y="88" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold">O</text>
        <!-- Incident ray O -> A (first surface at x=165, y=46) -->
        <line x1="32" y1="98" x2="104" y2="70" stroke="#111" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <line x1="104" y1="70" x2="165" y2="46" stroke="#111" stroke-width="1.5"/>
        <!-- Refracted ray inside lens A -> B (second surface at x=186, y=53) -->
        <line x1="165" y1="46" x2="186" y2="53" stroke="#1d4ed8" stroke-width="1.6"/>
        <!-- Dashed ray continuing to Intermediate Image I1 (at x=364, y=98) -->
        <line x1="186" y1="53" x2="282" y2="77" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3" marker-end="url(#arr-sm-${uid})"/>
        <line x1="282" y1="77" x2="364" y2="98" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5 3"/>
        <circle cx="364" cy="98" r="2.6" fill="#64748b"/>
        <text x="360" y="88" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold" fill="#475569">I₁</text>
        <!-- Emergent refracted ray B -> Final Image I (at x=270, y=98) -->
        <line x1="186" y1="53" x2="232" y2="78" stroke="#111" stroke-width="1.6" marker-end="url(#arr-sm-${uid})"/>
        <line x1="232" y1="78" x2="270" y2="98" stroke="#111" stroke-width="1.6"/>
        <circle cx="270" cy="98" r="2.8" fill="#b91c1c"/>
        <text x="268" y="88" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold" fill="#b91c1c">I</text>
        <!-- Distance brackets: u, v, v1 -->
        <line x1="34" y1="126" x2="160" y2="126" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="90" y="139" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">−u</text>
        <line x1="192" y1="126" x2="268" y2="126" stroke="#b91c1c" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="224" y="139" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#b91c1c">+v</text>
        <line x1="176" y1="154" x2="362" y2="154" stroke="#475569" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="252" y="167" font-size="10.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#475569">+v₁ (Intermediate)</text>
        <!-- Surface curvature labels R1, R2 -->
        <text x="114" y="164" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">R₁ (+)</text>
        <text x="200" y="182" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">R₂ (−)</text>
        <text x="282" y="34" font-size="9.5" font-family="Times New Roman, serif">I₁ acts as virtual</text>
        <text x="282" y="46" font-size="9.5" font-family="Times New Roman, serif">object for surface 2</text>
      </svg>`;
  }

  // 26. GAUSS'S LAW — INFINITE UNIFORMLY CHARGED PLANE SHEET (NCERT Fig. 1.28)
  if (key === "gauss_sheet") {
    return `
      <svg viewBox="0 0 390 176" class="exam-svg-diag" aria-label="Gauss law pillbox through infinite uniformly charged plane sheet">
        ${SVG_DEFS(uid)}
        <!-- Tilted Infinite Charged Plane Sheet (+sigma) -->
        <polygon points="175,20 225,44 225,156 175,132" fill="#eef2ff" stroke="#111" stroke-width="1.6"/>
        <text x="192" y="42" font-size="11" font-weight="bold" fill="#1d4ed8">+</text>
        <text x="206" y="58" font-size="11" font-weight="bold" fill="#1d4ed8">+</text>
        <text x="184" y="70" font-size="11" font-weight="bold" fill="#1d4ed8">+</text>
        <text x="208" y="114" font-size="11" font-weight="bold" fill="#1d4ed8">+</text>
        <text x="186" y="124" font-size="11" font-weight="bold" fill="#1d4ed8">+</text>
        <text x="204" y="140" font-size="11" font-weight="bold" fill="#1d4ed8">+</text>
        <text x="218" y="30" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">+σ (Plane Sheet)</text>
        <!-- Gaussian Cylindrical Pillbox piercing sheet -->
        <ellipse cx="92" cy="88" rx="14" ry="28" fill="#fef3c7" fill-opacity="0.7" stroke="#111" stroke-width="1.4"/>
        <ellipse cx="302" cy="88" rx="14" ry="28" fill="#fef3c7" fill-opacity="0.7" stroke="#111" stroke-width="1.4"/>
        <line x1="92" y1="60" x2="302" y2="60" stroke="#111" stroke-width="1.4" stroke-dasharray="4 2"/>
        <line x1="92" y1="116" x2="302" y2="116" stroke="#111" stroke-width="1.4" stroke-dasharray="4 2"/>
        <!-- Intersection patch A on sheet -->
        <ellipse cx="198" cy="88" rx="11" ry="26" fill="#fde68a" fill-opacity="0.75" stroke="#b45309" stroke-width="1.3"/>
        <text x="193" y="92" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">A</text>
        <!-- Left & Right E and dS arrows -->
        <line x1="92" y1="88" x2="30" y2="88" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="26" y="76" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#1d4ed8">E, dS</text>
        <line x1="302" y1="88" x2="364" y2="88" stroke="#1d4ed8" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="328" y="76" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#1d4ed8">E, dS</text>
        <!-- Curved surface normal perpendicular to E -->
        <line x1="252" y1="60" x2="252" y2="34" stroke="#64748b" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <text x="258" y="44" font-size="9.5" font-family="Times New Roman, serif" fill="#475569">dS ⊥ E (Φ=0)</text>
        <text x="96" y="168" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">EA + EA = σA / ε₀  ⇒  E = σ / (2ε₀)</text>
      </svg>`;
  }

  // 27. ELECTRIC DIPOLE TORQUE IN UNIFORM ELECTRIC FIELD (NCERT Fig. 1.22)
  if (key === "dipole_torque") {
    return `
      <svg viewBox="0 0 385 174" class="exam-svg-diag" aria-label="Electric dipole experiencing torque in uniform electric field">
        ${SVG_DEFS(uid)}
        <!-- Uniform Horizontal Electric Field Lines E -->
        <line x1="26" y1="36" x2="352" y2="36" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="26" y1="74" x2="352" y2="74" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="26" y1="112" x2="352" y2="112" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="26" y1="146" x2="352" y2="146" stroke="#94a3b8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <text x="356" y="40" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">E</text>
        <!-- Tilted Dipole Rod (-q at bottom-left, +q at top-right) -->
        <line x1="138" y1="128" x2="238" y2="48" stroke="#111" stroke-width="2.6"/>
        <circle cx="138" cy="128" r="9.5" fill="#dbeafe" stroke="#111" stroke-width="1.6"/>
        <text x="131" y="132" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">−q</text>
        <circle cx="238" cy="48" r="9.5" fill="#fee2e2" stroke="#111" stroke-width="1.6"/>
        <text x="231" y="52" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">+q</text>
        <text x="176" y="84" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">2a</text>
        <!-- Couple Forces +qE and -qE -->
        <line x1="248" y1="48" x2="318" y2="48" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr-${uid})"/>
        <text x="268" y="42" font-size="11" font-family="Times New Roman, serif" font-weight="bold" fill="#b91c1c">+qE</text>
        <line x1="128" y1="128" x2="58" y2="128" stroke="#1d4ed8" stroke-width="2" marker-end="url(#arr-${uid})"/>
        <text x="68" y="122" font-size="11" font-family="Times New Roman, serif" font-weight="bold" fill="#1d4ed8">−qE</text>
        <!-- Perpendicular lever arm 2a sin(theta) -->
        <line x1="238" y1="58" x2="238" y2="128" stroke="#111" stroke-width="1.2" stroke-dasharray="4 2"/>
        <line x1="148" y1="128" x2="238" y2="128" stroke="#111" stroke-width="1.1" stroke-dasharray="3 2"/>
        <text x="170" y="124" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">θ</text>
        <text x="244" y="96" font-size="10.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">2a sinθ</text>
        <text x="114" y="166" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">F_net = 0  |  τ = p × E = pE sinθ</text>
      </svg>`;
  }

  // 28. FORCE BETWEEN TWO PARALLEL CURRENT-CARRYING CONDUCTORS (NCERT Fig. 4.18)
  if (key === "parallel_wires") {
    return `
      <svg viewBox="0 0 385 174" class="exam-svg-diag" aria-label="Force between two parallel current-carrying conductors">
        ${SVG_DEFS(uid)}
        <!-- Conductor 1 (Left) -->
        <line x1="126" y1="148" x2="126" y2="24" stroke="#111" stroke-width="2.4" marker-end="url(#arr-${uid})"/>
        <text x="106" y="40" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">I₁</text>
        <!-- Conductor 2 (Right) -->
        <line x1="258" y1="148" x2="258" y2="24" stroke="#111" stroke-width="2.4" marker-end="url(#arr-${uid})"/>
        <text x="266" y="40" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">I₂</text>
        <!-- Separation d -->
        <line x1="128" y1="138" x2="256" y2="138" stroke="#111" stroke-width="1.1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="188" y="151" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">d</text>
        <!-- Attractive Forces F12 and F21 -->
        <line x1="126" y1="84" x2="176" y2="84" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr-${uid})"/>
        <text x="142" y="76" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold" fill="#b91c1c">F₁₂</text>
        <line x1="258" y1="84" x2="208" y2="84" stroke="#b91c1c" stroke-width="2" marker-end="url(#arr-${uid})"/>
        <text x="220" y="76" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold" fill="#b91c1c">F₂₁</text>
        <!-- Field B1 (into page at wire 2) & B2 (out of page at wire 1) -->
        <circle cx="278" cy="84" r="7" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
        <text x="274.5" y="88" font-size="10" font-weight="bold" fill="#1d4ed8">×</text>
        <text x="290" y="88" font-size="10.5" font-family="Times New Roman, serif" font-style="italic" fill="#1d4ed8">B₁ (in)</text>
        <circle cx="106" cy="84" r="7" fill="none" stroke="#1d4ed8" stroke-width="1.3"/>
        <circle cx="106" cy="84" r="2" fill="#1d4ed8"/>
        <text x="58" y="88" font-size="10.5" font-family="Times New Roman, serif" font-style="italic" fill="#1d4ed8">B₂ (out)</text>
        <text x="90" y="168" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">Same direction ⇒ ATTRACT  |  F/l = μ₀ I₁ I₂ / (2πd)</text>
      </svg>`;
  }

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
  if (key === "lcr" || t.includes("lcr") || key === "ac" || t.includes("circuit") || t.includes("induct")) {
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
  if (key === "rectifier" || t.includes("rectifier")) {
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


  // 11. COULOMB'S LAW IN VECTOR FORM (NCERT Fig. 1.6)
  if (key === "coulomb_vector") {
    return `
      <svg viewBox="0 0 385 170" class="exam-svg-diag" aria-label="Coulomb's Law in Vector Form">
        ${SVG_DEFS(uid)}
        <!-- Coordinate Axes -->
        <line x1="36" y1="145" x2="36" y2="20" stroke="#111" stroke-width="1.3" marker-end="url(#arr-${uid})"/>
        <line x1="36" y1="145" x2="355" y2="145" stroke="#111" stroke-width="1.3" marker-end="url(#arr-${uid})"/>
        <text x="20" y="25" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">Y</text>
        <text x="358" y="149" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">X</text>
        <text x="22" y="156" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold">O</text>
        <!-- Position vectors r1 and r2 -->
        <line x1="36" y1="145" x2="142" y2="66" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <line x1="36" y1="145" x2="262" y2="96" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <text x="78" y="96" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">r₁</text>
        <text x="148" y="136" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">r₂</text>
        <!-- Displacement vector r21 -->
        <line x1="154" y1="68" x2="252" y2="92" stroke="#111" stroke-width="1.5" stroke-dasharray="4 2" marker-end="url(#arr-${uid})"/>
        <text x="196" y="72" font-size="11" font-family="Times New Roman, serif" font-style="italic">r₂₁ = r₂ − r₁</text>
        <!-- Force vectors F12 and F21 (repulsive) -->
        <line x1="138" y1="62" x2="88" y2="48" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="72" y="42" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">F₁₂</text>
        <line x1="274" y1="98" x2="328" y2="112" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="326" y="106" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">F₂₁</text>
        <!-- Charges q1 and q2 -->
        <circle cx="146" cy="64" r="9" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <text x="140" y="68" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">q₁</text>
        <circle cx="266" cy="96" r="9" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <text x="260" y="100" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">q₂</text>
        <text x="198" y="164" font-size="9.5" font-family="Times New Roman, serif" fill="#333">F₁₂ = −F₂₁ (q₁q₂ &gt; 0, repulsive)</text>
      </svg>`;
  }

  // 12. GAUSS'S LAW — SPHERICAL GAUSSIAN SURFACE (NCERT Fig. 1.24)
  if (key === "gauss_sphere") {
    return `
      <svg viewBox="0 0 385 170" class="exam-svg-diag" aria-label="Spherical Gaussian Surface enclosing point charge +q">
        ${SVG_DEFS(uid)}
        <!-- Gaussian Sphere -->
        <circle cx="170" cy="86" r="62" fill="none" stroke="#111" stroke-width="1.5" stroke-dasharray="5 3"/>
        <ellipse cx="170" cy="86" rx="62" ry="18" fill="none" stroke="#888" stroke-width="0.9" stroke-dasharray="3 3"/>
        <!-- Center charge +q -->
        <circle cx="170" cy="86" r="10" fill="#fff" stroke="#111" stroke-width="1.6"/>
        <text x="163" y="90" font-size="11" font-family="Times New Roman, serif" font-weight="bold">+q</text>
        <!-- Radius r -->
        <line x1="170" y1="86" x2="220" y2="52" stroke="#111" stroke-width="1.3"/>
        <text x="188" y="64" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">r</text>
        <!-- Area patch dS -->
        <ellipse cx="222" cy="51" rx="8" ry="12" transform="rotate(-34 222 51)" fill="#eef2ff" stroke="#111" stroke-width="1.3"/>
        <!-- E and dS parallel outward vectors -->
        <line x1="224" y1="50" x2="275" y2="20" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <line x1="226" y1="56" x2="262" y2="35" stroke="#111" stroke-width="1.3" marker-end="url(#arr-sm-${uid})"/>
        <text x="278" y="22" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">E</text>
        <text x="266" y="43" font-size="11" font-family="Times New Roman, serif" font-style="italic">dS (θ = 0°)</text>
        <!-- Annotation -->
        <text x="255" y="96" font-size="10.5" font-family="Times New Roman, serif">Gaussian Surface</text>
        <text x="255" y="112" font-size="10.5" font-family="Times New Roman, serif">∮ E·dS = q / ε₀</text>
      </svg>`;
  }

  // 13. GAUSS'S LAW — INFINITE LINE CHARGE CYLINDER (NCERT Fig. 1.27)
  if (key === "gauss_cylinder") {
    return `
      <svg viewBox="0 0 385 170" class="exam-svg-diag" aria-label="Cylindrical Gaussian Surface around infinite line charge">
        ${SVG_DEFS(uid)}
        <!-- Infinite charged wire -->
        <line x1="160" y1="10" x2="160" y2="162" stroke="#111" stroke-width="2.2"/>
        <text x="148" y="28" font-size="11" font-weight="bold">+</text>
        <text x="148" y="54" font-size="11" font-weight="bold">+</text>
        <text x="148" y="82" font-size="11" font-weight="bold">+</text>
        <text x="148" y="110" font-size="11" font-weight="bold">+</text>
        <text x="148" y="138" font-size="11" font-weight="bold">+</text>
        <text x="128" y="20" font-size="11" font-family="Times New Roman, serif" font-style="italic">λ</text>
        <!-- Cylindrical Gaussian Surface -->
        <ellipse cx="160" cy="40" rx="58" ry="12" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="4 3"/>
        <ellipse cx="160" cy="130" rx="58" ry="12" fill="none" stroke="#111" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="102" y1="40" x2="102" y2="130" stroke="#111" stroke-width="1.4" stroke-dasharray="4 3"/>
        <line x1="218" y1="40" x2="218" y2="130" stroke="#111" stroke-width="1.4" stroke-dasharray="4 3"/>
        <!-- Length l bracket -->
        <line x1="82" y1="42" x2="82" y2="128" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="70" y="88" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">l</text>
        <!-- Radius r -->
        <line x1="160" y1="86" x2="216" y2="86" stroke="#111" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <text x="184" y="80" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">r</text>
        <!-- Curved surface E & dS -->
        <line x1="218" y1="86" x2="268" y2="86" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="272" y="90" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">E, dS</text>
        <!-- Top flat cap dS normal -->
        <line x1="190" y1="36" x2="190" y2="14" stroke="#111" stroke-width="1.3" marker-end="url(#arr-sm-${uid})"/>
        <text x="195" y="20" font-size="10" font-family="Times New Roman, serif">dS ⊥ E (Φ=0)</text>
        <text x="242" y="132" font-size="10.5" font-family="Times New Roman, serif">E = λ / (2πε₀r)</text>
      </svg>`;
  }


  // 14. PARALLEL PLATE CAPACITOR WITH DIELECTRIC SLAB (NCERT Ch 2)
  if (key === "capacitor_dielectric") {
    return `
      <svg viewBox="0 0 385 168" class="exam-svg-diag" aria-label="Parallel plate capacitor with dielectric slab">
        ${SVG_DEFS(uid)}
        <!-- Plates -->
        <rect x="92" y="24" width="8" height="106" fill="#111"/>
        <rect x="278" y="24" width="8" height="106" fill="#111"/>
        <!-- Leads -->
        <line x1="40" y1="77" x2="92" y2="77" stroke="#111" stroke-width="1.6"/>
        <line x1="286" y1="77" x2="340" y2="77" stroke="#111" stroke-width="1.6"/>
        <!-- + and - charges on plates -->
        <text x="104" y="42" font-size="11" font-weight="bold">+</text>
        <text x="104" y="68" font-size="11" font-weight="bold">+</text>
        <text x="104" y="94" font-size="11" font-weight="bold">+</text>
        <text x="104" y="120" font-size="11" font-weight="bold">+</text>
        <text x="266" y="42" font-size="12" font-weight="bold">−</text>
        <text x="266" y="68" font-size="12" font-weight="bold">−</text>
        <text x="266" y="94" font-size="12" font-weight="bold">−</text>
        <text x="266" y="120" font-size="12" font-weight="bold">−</text>
        <!-- Dielectric slab of thickness t -->
        <rect x="148" y="28" width="82" height="98" fill="#eef2ff" stroke="#111" stroke-width="1.5"/>
        <text x="166" y="68" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold">Dielectric</text>
        <text x="172" y="84" font-size="11" font-family="Times New Roman, serif" font-style="italic">K, E = E₀/K</text>
        <!-- Induced charges on slab faces -->
        <text x="152" y="44" font-size="10.5">−</text><text x="152" y="114" font-size="10.5">−</text>
        <text x="220" y="44" font-size="10.5">+</text><text x="220" y="114" font-size="10.5">+</text>
        <!-- Field arrow E0 -->
        <line x1="112" y1="77" x2="142" y2="77" stroke="#111" stroke-width="1.4" marker-end="url(#arr-sm-${uid})"/>
        <text x="118" y="68" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">E₀</text>
        <!-- Dimensions t and d -->
        <line x1="150" y1="140" x2="228" y2="140" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="186" y="152" font-size="11" font-family="Times New Roman, serif" font-style="italic">t</text>
        <line x1="96" y1="158" x2="282" y2="158" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="186" y="167" font-size="11" font-family="Times New Roman, serif" font-style="italic">d</text>
        <text x="64" y="20" font-size="10" font-family="Times New Roman, serif">+σ</text>
        <text x="274" y="20" font-size="10" font-family="Times New Roman, serif">−σ</text>
      </svg>`;
  }

  // 15. MOVING COIL GALVANOMETER (NCERT Fig. 4.24)
  if (key === "galvanometer") {
    return `
      <svg viewBox="0 0 385 168" class="exam-svg-diag" aria-label="Moving Coil Galvanometer with radial magnetic field">
        ${SVG_DEFS(uid)}
        <!-- Concave N and S poles -->
        <path d="M 48 34 L 116 34 Q 144 82 116 130 L 48 130 Z" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
        <text x="72" y="88" font-size="16" font-family="Times New Roman, serif" font-weight="bold">N</text>
        <path d="M 332 34 L 264 34 Q 236 82 264 130 L 332 130 Z" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
        <text x="292" y="88" font-size="16" font-family="Times New Roman, serif" font-weight="bold">S</text>
        <!-- Soft iron cylindrical core -->
        <circle cx="190" cy="82" r="34" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>
        <text x="169" y="80" font-size="9.5" font-family="Times New Roman, serif" font-weight="bold">Soft Iron</text>
        <text x="178" y="92" font-size="9.5" font-family="Times New Roman, serif">Core</text>
        <!-- Rectangular coil around core -->
        <rect x="150" y="42" width="80" height="80" rx="6" fill="none" stroke="#111" stroke-width="2"/>
        <!-- Radial B-field lines -->
        <line x1="126" y1="82" x2="154" y2="82" stroke="#111" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="226" y1="82" x2="254" y2="82" stroke="#111" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="132" y1="54" x2="158" y2="66" stroke="#111" stroke-width="1" marker-end="url(#arr-sm-${uid})"/>
        <line x1="222" y1="98" x2="248" y2="110" stroke="#111" stroke-width="1" marker-end="url(#arr-sm-${uid})"/>
        <!-- Pointer & Scale -->
        <line x1="190" y1="42" x2="224" y2="18" stroke="#111" stroke-width="1.6" marker-end="url(#arr-sm-${uid})"/>
        <path d="M 150 22 Q 190 6 230 22" fill="none" stroke="#111" stroke-width="1.2"/>
        <text x="234" y="22" font-size="9.5" font-family="Times New Roman, serif">Scale</text>
        <text x="128" y="154" font-size="10.5" font-family="Times New Roman, serif">Radial Field: τ = NIAB = kφ ⇒ I = (k/NAB)φ</text>
      </svg>`;
  }

  // 16. BIOT-SAVART LAW — CIRCULAR LOOP AXIAL FIELD (NCERT Fig. 4.12)
  if (key === "biot_savart_loop") {
    return `
      <svg viewBox="0 0 385 165" class="exam-svg-diag" aria-label="Magnetic field on axis of circular current loop">
        ${SVG_DEFS(uid)}
        <!-- Circular loop in perspective -->
        <ellipse cx="110" cy="86" rx="26" ry="56" fill="none" stroke="#111" stroke-width="2"/>
        <text x="72" y="42" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">I</text>
        <!-- Radius R and dl element -->
        <line x1="110" y1="86" x2="110" y2="30" stroke="#111" stroke-width="1.3"/>
        <text x="98" y="62" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">R</text>
        <circle cx="110" cy="30" r="3" fill="#111"/>
        <text x="104" y="22" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">Idl</text>
        <!-- Axis O to P -->
        <line x1="110" y1="86" x2="352" y2="86" stroke="#111" stroke-width="1.3" stroke-dasharray="4 2"/>
        <text x="105" y="102" font-size="11" font-family="Times New Roman, serif" font-weight="bold">O</text>
        <text x="190" y="101" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">x</text>
        <!-- Hypotenuse r -->
        <line x1="110" y1="30" x2="275" y2="86" stroke="#111" stroke-width="1.3"/>
        <text x="194" y="52" font-size="11" font-family="Times New Roman, serif" font-style="italic">r = √(R² + x²)</text>
        <!-- Point P and dB, dBx, dB_perp -->
        <circle cx="275" cy="86" r="3" fill="#111"/>
        <text x="270" y="103" font-size="11" font-family="Times New Roman, serif" font-weight="bold">P</text>
        <line x1="275" y1="86" x2="302" y2="34" stroke="#111" stroke-width="1.7" marker-end="url(#arr-${uid})"/>
        <text x="305" y="34" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">dB</text>
        <line x1="275" y1="86" x2="338" y2="86" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="322" y="76" font-size="10.5" font-family="Times New Roman, serif" font-style="italic">dBₓ = dB sinθ</text>
        <line x1="275" y1="86" x2="275" y2="36" stroke="#666" stroke-width="1.2" stroke-dasharray="3 2" marker-end="url(#arr-sm-${uid})"/>
        <text x="220" y="152" font-size="10.5" font-family="Times New Roman, serif">B = μ₀IR² / 2(R² + x²)^(3/2)</text>
      </svg>`;
  }

  // 17. AC GENERATOR SCHEMATIC (NCERT Fig. 7.16)
  if (key === "ac_generator") {
    return `
      <svg viewBox="0 0 385 168" class="exam-svg-diag" aria-label="AC Generator with rotating coil and slip rings">
        ${SVG_DEFS(uid)}
        <!-- Magnetic Poles -->
        <rect x="28" y="36" width="44" height="72" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
        <text x="43" y="78" font-size="16" font-family="Times New Roman, serif" font-weight="bold">N</text>
        <rect x="248" y="36" width="44" height="72" fill="#f8fafc" stroke="#111" stroke-width="1.6"/>
        <text x="264" y="78" font-size="16" font-family="Times New Roman, serif" font-weight="bold">S</text>
        <!-- Rotating Armature Coil ABCD -->
        <polygon points="108,42 212,52 212,96 108,86" fill="#eef2ff" stroke="#111" stroke-width="1.8"/>
        <text x="98" y="38" font-size="10.5" font-weight="bold">A</text>
        <text x="214" y="48" font-size="10.5" font-weight="bold">B</text>
        <text x="214" y="106" font-size="10.5" font-weight="bold">C</text>
        <text x="96" y="96" font-size="10.5" font-weight="bold">D</text>
        <!-- Rotation axis -->
        <line x1="160" y1="22" x2="160" y2="148" stroke="#666" stroke-width="1.1" stroke-dasharray="4 2"/>
        <text x="166" y="28" font-size="10" font-family="Times New Roman, serif" font-style="italic">ω</text>
        <!-- Slip rings R1, R2 and brushes B1, B2 -->
        <ellipse cx="160" cy="118" rx="18" ry="5" fill="none" stroke="#111" stroke-width="1.5"/>
        <ellipse cx="160" cy="134" rx="18" ry="5" fill="none" stroke="#111" stroke-width="1.5"/>
        <text x="122" y="122" font-size="9.5">R₁</text>
        <text x="122" y="138" font-size="9.5">R₂</text>
        <!-- Brushes & Load -->
        <rect x="178" y="114" width="10" height="7" fill="#111"/>
        <rect x="178" y="130" width="10" height="7" fill="#111"/>
        <polyline points="188,117 328,117 328,134 188,134" fill="none" stroke="#111" stroke-width="1.4"/>
        <rect x="318" y="119" width="20" height="12" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="342" y="129" font-size="10" font-family="Times New Roman, serif">Load</text>
        <text x="220" y="156" font-size="10.5" font-family="Times New Roman, serif">ε = NBAω sin(ωt)</text>
      </svg>`;
  }

  // 18. TRANSFORMER LAMINATED CORE (NCERT Fig. 7.18)
  if (key === "transformer") {
    return `
      <svg viewBox="0 0 385 166" class="exam-svg-diag" aria-label="Transformer with primary and secondary coils on laminated iron core">
        ${SVG_DEFS(uid)}
        <!-- Laminated soft iron core -->
        <rect x="112" y="24" width="160" height="106" fill="#e2e8f0" stroke="#111" stroke-width="1.8"/>
        <rect x="148" y="50" width="88" height="54" fill="#fff" stroke="#111" stroke-width="1.5"/>
        <!-- Primary Coil Np (left limb) -->
        <path d="M 102 44 C 138 40, 138 56, 102 58 C 138 56, 138 72, 102 74 C 138 72, 138 88, 102 90 C 138 88, 138 104, 102 106" fill="none" stroke="#111" stroke-width="1.8"/>
        <line x1="56" y1="44" x2="102" y2="44" stroke="#111" stroke-width="1.4"/>
        <line x1="56" y1="106" x2="102" y2="106" stroke="#111" stroke-width="1.4"/>
        <circle cx="56" cy="75" r="14" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <text x="50" y="79" font-size="12">~</text>
        <line x1="56" y1="44" x2="56" y2="61" stroke="#111" stroke-width="1.4"/>
        <line x1="56" y1="89" x2="56" y2="106" stroke="#111" stroke-width="1.4"/>
        <text x="20" y="78" font-size="11" font-family="Times New Roman, serif" font-style="italic">Vₚ</text>
        <text x="118" y="146" font-size="10.5" font-family="Times New Roman, serif">Primary (Nₚ)</text>
        <!-- Secondary Coil Ns (right limb) -->
        <path d="M 282 38 C 246 36, 246 50, 282 52 C 246 50, 246 64, 282 66 C 246 64, 246 78, 282 80 C 246 78, 246 92, 282 94 C 246 92, 246 106, 282 108" fill="none" stroke="#111" stroke-width="1.8"/>
        <line x1="282" y1="38" x2="334" y2="38" stroke="#111" stroke-width="1.4"/>
        <line x1="282" y1="108" x2="334" y2="108" stroke="#111" stroke-width="1.4"/>
        <rect x="326" y="58" width="16" height="32" fill="#fff" stroke="#111" stroke-width="1.4"/>
        <line x1="334" y1="38" x2="334" y2="58" stroke="#111" stroke-width="1.4"/>
        <line x1="334" y1="90" x2="334" y2="108" stroke="#111" stroke-width="1.4"/>
        <text x="346" y="78" font-size="11" font-family="Times New Roman, serif" font-style="italic">R_L (Vₛ)</text>
        <text x="228" y="146" font-size="10.5" font-family="Times New Roman, serif">Secondary (Nₛ)</text>
        <text x="158" y="80" font-size="10" font-family="Times New Roman, serif">Vₛ/Vₚ = Nₛ/Nₚ</text>
      </svg>`;
  }

  // 19. COMPOUND MICROSCOPE RAY DIAGRAM (NCERT Fig. 9.31)
  if (key === "microscope") {
    return `
      <svg viewBox="0 0 385 168" class="exam-svg-diag" aria-label="Compound Microscope ray diagram">
        ${SVG_DEFS(uid)}
        <!-- Principal Axis -->
        <line x1="16" y1="88" x2="370" y2="88" stroke="#111" stroke-width="1.2"/>
        <!-- Objective Lens (small) & Eyepiece Lens (larger) -->
        <path d="M 110 50 Q 118 88 110 126 Q 102 88 110 50 Z" fill="#eef2ff" stroke="#111" stroke-width="1.5"/>
        <text x="88" y="42" font-size="10" font-family="Times New Roman, serif" font-weight="bold">Objective</text>
        <path d="M 278 26 Q 289 88 278 150 Q 267 88 278 26 Z" fill="#eef2ff" stroke="#111" stroke-width="1.5"/>
        <text x="256" y="20" font-size="10" font-family="Times New Roman, serif" font-weight="bold">Eyepiece</text>
        <!-- Object AB -->
        <line x1="56" y1="88" x2="56" y2="66" stroke="#111" stroke-width="2" marker-end="url(#arr-sm-${uid})"/>
        <text x="48" y="62" font-size="10.5" font-weight="bold">B</text>
        <text x="50" y="101" font-size="10.5" font-weight="bold">A</text>
        <!-- Real inverted intermediate image A'B' -->
        <line x1="216" y1="88" x2="216" y2="128" stroke="#111" stroke-width="1.8" marker-end="url(#arr-sm-${uid})"/>
        <text x="210" y="142" font-size="10" font-weight="bold">B'</text>
        <text x="210" y="80" font-size="10" font-weight="bold">A'</text>
        <!-- Rays from B through Objective to B' -->
        <line x1="56" y1="66" x2="110" y2="66" stroke="#111" stroke-width="1.2"/>
        <line x1="110" y1="66" x2="216" y2="128" stroke="#111" stroke-width="1.2"/>
        <line x1="56" y1="66" x2="216" y2="128" stroke="#111" stroke-width="1.2"/>
        <!-- Rays from B' through Eyepiece -->
        <line x1="216" y1="128" x2="278" y2="128" stroke="#111" stroke-width="1.2"/>
        <line x1="278" y1="128" x2="352" y2="96" stroke="#111" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="216" y1="128" x2="352" y2="66" stroke="#111" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <!-- Virtual magnified image A''B'' (dashed back-extension) -->
        <line x1="278" y1="128" x2="152" y2="158" stroke="#666" stroke-width="1" stroke-dasharray="3 3"/>
        <line x1="152" y1="88" x2="152" y2="158" stroke="#111" stroke-width="1.6" stroke-dasharray="4 2"/>
        <text x="128" y="162" font-size="9.5" font-weight="bold">A''B'' (Virtual)</text>
        <text x="266" y="162" font-size="9.5" font-family="Times New Roman, serif">m = (L/f₀)(1 + D/fₑ)</text>
      </svg>`;
  }

  // 20. ASTRONOMICAL REFRACTING TELESCOPE (NORMAL ADJUSTMENT — NCERT Fig. 9.32)
  if (key === "telescope") {
    return `
      <svg viewBox="0 0 385 166" class="exam-svg-diag" aria-label="Astronomical refracting telescope at normal adjustment">
        ${SVG_DEFS(uid)}
        <!-- Principal Axis -->
        <line x1="16" y1="84" x2="370" y2="84" stroke="#111" stroke-width="1.2"/>
        <!-- Large Objective & Small Eyepiece -->
        <path d="M 96 22 Q 108 84 96 146 Q 84 84 96 22 Z" fill="#eef2ff" stroke="#111" stroke-width="1.6"/>
        <text x="66" y="16" font-size="10" font-family="Times New Roman, serif" font-weight="bold">Objective (f₀)</text>
        <path d="M 294 48 Q 302 84 294 120 Q 286 84 294 48 Z" fill="#eef2ff" stroke="#111" stroke-width="1.5"/>
        <text x="272" y="40" font-size="10" font-family="Times New Roman, serif" font-weight="bold">Eyepiece (fₑ)</text>
        <!-- Parallel rays from infinity -->
        <line x1="18" y1="36" x2="96" y2="56" stroke="#111" stroke-width="1.3" marker-end="url(#arr-sm-${uid})"/>
        <line x1="18" y1="64" x2="96" y2="84" stroke="#111" stroke-width="1.3" marker-end="url(#arr-sm-${uid})"/>
        <!-- Converge at common focal plane F0 = Fe -->
        <line x1="96" y1="56" x2="232" y2="116" stroke="#111" stroke-width="1.3"/>
        <line x1="96" y1="84" x2="232" y2="116" stroke="#111" stroke-width="1.3"/>
        <line x1="232" y1="84" x2="232" y2="116" stroke="#111" stroke-width="1.8"/>
        <text x="220" y="76" font-size="10" font-weight="bold">F₀, Fₑ</text>
        <!-- Parallel emergent rays to infinity -->
        <line x1="232" y1="116" x2="294" y2="104" stroke="#111" stroke-width="1.3"/>
        <line x1="232" y1="116" x2="294" y2="84" stroke="#111" stroke-width="1.3"/>
        <line x1="294" y1="104" x2="366" y2="72" stroke="#111" stroke-width="1.3" marker-end="url(#arr-sm-${uid})"/>
        <line x1="294" y1="84" x2="366" y2="52" stroke="#111" stroke-width="1.3" marker-end="url(#arr-sm-${uid})"/>
        <!-- Tube length L = f0 + fe -->
        <line x1="98" y1="150" x2="292" y2="150" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="154" y="162" font-size="10.5" font-family="Times New Roman, serif">L = f₀ + fₑ · M = −f₀/fₑ</text>
      </svg>`;
  }

  // 21. BOHR HYDROGEN ENERGY LEVEL SPECTRUM (NCERT Fig. 12.8)
  if (key === "bohr_spectrum") {
    return `
      <svg viewBox="0 0 385 170" class="exam-svg-diag" aria-label="Bohr Hydrogen Atom Energy Level Diagram">
        ${SVG_DEFS(uid)}
        <!-- Energy Levels n=1 to infinity -->
        <line x1="48" y1="146" x2="336" y2="146" stroke="#111" stroke-width="1.8"/>
        <line x1="48" y1="74" x2="336" y2="74" stroke="#111" stroke-width="1.5"/>
        <line x1="48" y1="48" x2="336" y2="48" stroke="#111" stroke-width="1.3"/>
        <line x1="48" y1="32" x2="336" y2="32" stroke="#111" stroke-width="1.2"/>
        <line x1="48" y1="18" x2="336" y2="18" stroke="#666" stroke-width="1" stroke-dasharray="4 3"/>
        <!-- Level Labels -->
        <text x="14" y="150" font-size="10" font-weight="bold">n=1</text><text x="340" y="150" font-size="9.5">−13.6 eV</text>
        <text x="14" y="78" font-size="10" font-weight="bold">n=2</text><text x="340" y="78" font-size="9.5">−3.4 eV</text>
        <text x="14" y="52" font-size="10">n=3</text><text x="340" y="52" font-size="9.5">−1.51 eV</text>
        <text x="14" y="36" font-size="10">n=4</text><text x="340" y="36" font-size="9.5">−0.85 eV</text>
        <text x="14" y="22" font-size="10">n=∞</text><text x="340" y="22" font-size="9.5">0 eV</text>
        <!-- Lyman Series (UV, to n=1) -->
        <line x1="88" y1="74" x2="88" y2="143" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <line x1="106" y1="48" x2="106" y2="143" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <line x1="124" y1="32" x2="124" y2="143" stroke="#1d4ed8" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <text x="68" y="163" font-size="9.5" fill="#1d4ed8" font-weight="bold">Lyman (UV)</text>
        <!-- Balmer Series (Visible, to n=2) -->
        <line x1="194" y1="48" x2="194" y2="71" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr-sm-${uid})"/>
        <line x1="212" y1="32" x2="212" y2="71" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr-sm-${uid})"/>
        <line x1="230" y1="18" x2="230" y2="71" stroke="#0f766e" stroke-width="1.6" marker-end="url(#arr-sm-${uid})"/>
        <text x="176" y="90" font-size="9.5" fill="#0f766e" font-weight="bold">Balmer (Visible)</text>
        <!-- Paschen Series (IR, to n=3) -->
        <line x1="286" y1="32" x2="286" y2="45" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <line x1="304" y1="18" x2="304" y2="45" stroke="#b91c1c" stroke-width="1.5" marker-end="url(#arr-sm-${uid})"/>
        <text x="268" y="62" font-size="9.5" fill="#b91c1c" font-weight="bold">Paschen (IR)</text>
      </svg>`;
  }

  // 10B. MAGNETIC DIPOLE & CURRENT LOOP IN UNIFORM MAGNETIC FIELD B
  if (key === "magnetic_dipole") {
    return `
    <svg viewBox="0 0 390 175" class="exam-svg-diag" aria-label="Magnetic dipole and current loop in uniform magnetic field">
      ${SVG_DEFS(uid)}
      <!-- Uniform B field lines -->
      <line x1="20" y1="32" x2="365" y2="32" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 3" marker-end="url(#arr-${uid})"/>
      <line x1="20" y1="88" x2="365" y2="88" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 3" marker-end="url(#arr-${uid})"/>
      <line x1="20" y1="142" x2="365" y2="142" stroke="#2563eb" stroke-width="1.2" stroke-dasharray="5 3" marker-end="url(#arr-${uid})"/>
      <text x="348" y="24" font-size="12" font-family="Times New Roman, serif" font-weight="bold" fill="#1d4ed8">B</text>
      <!-- Left: Bar magnet magnetic dipole at angle theta -->
      <g transform="translate(105,88) rotate(-28)">
        <rect x="-48" y="-11" width="48" height="22" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/>
        <rect x="0" y="-11" width="48" height="22" fill="#fee2e2" stroke="#111" stroke-width="1.5"/>
        <text x="-30" y="4" font-size="12" font-family="Times New Roman, serif" font-weight="bold">S</text>
        <text x="18" y="4" font-size="12" font-family="Times New Roman, serif" font-weight="bold">N</text>
        <!-- Magnetic dipole moment arrow M from S to N -->
        <line x1="-22" y1="-19" x2="26" y2="-19" stroke="#111" stroke-width="1.6" marker-end="url(#arr-${uid})"/>
        <text x="-2" y="-25" font-size="12" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">M</text>
      </g>
      <path d="M 136 88 A 30 30 0 0 0 130 72" fill="none" stroke="#111" stroke-width="1.2"/>
      <text x="142" y="80" font-size="11.5" font-family="Times New Roman, serif" font-style="italic">θ</text>
      <text x="58" y="164" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">(a) Bar Magnet (M: S → N)</text>

      <!-- Right: Current loop as magnetic dipole -->
      <ellipse cx="275" cy="88" rx="34" ry="44" fill="#f8fafc" stroke="#111" stroke-width="1.8"/>
      <path d="M 275 44 L 281 40 M 275 44 L 281 48" stroke="#111" stroke-width="1.5"/>
      <text x="271" y="37" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">I</text>
      <!-- Area / M vector normal to loop -->
      <line x1="275" y1="88" x2="330" y2="58" stroke="#b91c1c" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
      <text x="304" y="61" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#b91c1c">M = NIA</text>
      <text x="220" y="164" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">(b) Current Loop · τ = M × B</text>
    </svg>`;
  }

  // 23. FARADAY'S & LENZ'S LAW (MAGNET APPROACHING COIL — NCERT Fig. 6.2)
  if (key === "faraday_lenz") {
    return `
      <svg viewBox="0 0 385 168" class="exam-svg-diag" aria-label="Faraday and Lenz law bar magnet approaching coil">
        ${SVG_DEFS(uid)}
        <path d="M 105 42 C 92 42, 92 122, 105 122" fill="none" stroke="#111" stroke-width="1.8"/>
        <path d="M 120 42 C 107 42, 107 122, 120 122" fill="none" stroke="#111" stroke-width="1.8"/>
        <path d="M 135 42 C 122 42, 122 122, 135 122" fill="none" stroke="#111" stroke-width="1.8"/>
        <path d="M 150 42 C 137 42, 137 122, 150 122" fill="none" stroke="#111" stroke-width="1.8"/>
        <path d="M 105 42 C 118 42, 118 122, 105 122" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="3 2"/>
        <path d="M 120 42 C 133 42, 133 122, 120 122" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="3 2"/>
        <path d="M 135 42 C 148 42, 148 122, 135 122" fill="none" stroke="#555" stroke-width="1.1" stroke-dasharray="3 2"/>
        <path d="M 150 42 C 163 42, 163 122, 150 122" fill="none" stroke="#111" stroke-width="1.8"/>
        <polyline points="105,122 105,148 118,148" fill="none" stroke="#111" stroke-width="1.4"/>
        <polyline points="150,122 150,148 138,148" fill="none" stroke="#111" stroke-width="1.4"/>
        <circle cx="128" cy="148" r="11" fill="#fff" stroke="#111" stroke-width="1.5"/>
        <text x="123.5" y="152" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">G</text>
        <text x="163" y="86" font-size="11.5" font-family="Times New Roman, serif" font-weight="bold" fill="#b91c1c">N (Induced)</text>
        <text x="84" y="34" font-size="9.5" font-family="Times New Roman, serif">Anticlockwise I</text>
        <rect x="242" y="68" width="52" height="28" fill="#fee2e2" stroke="#111" stroke-width="1.6"/>
        <rect x="294" y="68" width="52" height="28" fill="#dbeafe" stroke="#111" stroke-width="1.6"/>
        <text x="262" y="87" font-size="13" font-family="Times New Roman, serif" font-weight="bold">N</text>
        <text x="315" y="87" font-size="13" font-family="Times New Roman, serif" font-weight="bold">S</text>
        <line x1="296" y1="50" x2="236" y2="50" stroke="#111" stroke-width="1.8" marker-end="url(#arr-${uid})"/>
        <text x="246" y="42" font-size="10.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">v (Approaching)</text>
        <line x1="215" y1="112" x2="255" y2="112" stroke="#b91c1c" stroke-width="1.4" stroke-dasharray="3 2" marker-end="url(#arr-sm-${uid})"/>
        <text x="210" y="128" font-size="9.5" font-family="Times New Roman, serif" fill="#b91c1c">Opposes motion (Lenz's Law)</text>
        <text x="206" y="154" font-size="10.5" font-family="Times New Roman, serif" font-weight="bold">ε = −N (dΦ_B / dt)</text>
      </svg>`;
  }

  // 24. TRANSVERSE ELECTROMAGNETIC WAVE (NCERT Fig. 8.4)
  if (key === "em_wave") {
    return `
      <svg viewBox="0 0 385 168" class="exam-svg-diag" aria-label="Transverse electromagnetic wave with orthogonal E and B fields">
        ${SVG_DEFS(uid)}
        <line x1="48" y1="88" x2="362" y2="88" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <line x1="48" y1="152" x2="48" y2="16" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <line x1="48" y1="88" x2="16" y2="128" stroke="#111" stroke-width="1.4" marker-end="url(#arr-${uid})"/>
        <text x="355" y="104" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">x (c)</text>
        <text x="32" y="24" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#1d4ed8">y (E)</text>
        <text x="8" y="142" font-size="11" font-family="Times New Roman, serif" font-style="italic" font-weight="bold" fill="#b91c1c">z (B)</text>
        <path d="M 48 88 Q 84 22 120 88 T 192 88 T 264 88 T 336 88" fill="none" stroke="#1d4ed8" stroke-width="2"/>
        <line x1="84" y1="88" x2="84" y2="56" stroke="#1d4ed8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="156" y1="88" x2="156" y2="120" stroke="#1d4ed8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="228" y1="88" x2="228" y2="56" stroke="#1d4ed8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <line x1="300" y1="88" x2="300" y2="120" stroke="#1d4ed8" stroke-width="1.2" marker-end="url(#arr-sm-${uid})"/>
        <path d="M 48 88 Q 74 114 120 88 T 192 88 T 264 88 T 336 88" fill="none" stroke="#b91c1c" stroke-width="1.8" stroke-dasharray="5 2"/>
        <line x1="84" y1="88" x2="72" y2="102" stroke="#b91c1c" stroke-width="1.2"/>
        <line x1="156" y1="88" x2="168" y2="74" stroke="#b91c1c" stroke-width="1.2"/>
        <line x1="228" y1="88" x2="216" y2="102" stroke="#b91c1c" stroke-width="1.2"/>
        <line x1="84" y1="30" x2="228" y2="30" stroke="#111" stroke-width="1" marker-start="url(#arr-sm-${uid})" marker-end="url(#arr-sm-${uid})"/>
        <text x="150" y="25" font-size="11.5" font-family="Times New Roman, serif" font-style="italic" font-weight="bold">λ</text>
        <text x="112" y="156" font-size="10.5" font-family="Times New Roman, serif">E ⊥ B ⊥ c  |  c = E₀ / B₀ = 1 / √(μ₀ε₀)</text>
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


export const TEXTBOOK_DIAGRAM_META = {
  coulomb_vector: "NCERT Fig. — Coulomb's Law in Vector Form",
  dipole: "NCERT Fig. — Electric Dipole Axial Field Geometry",
  magnetic_dipole: "NCERT Fig. — Magnetic Dipole & Current Loop in Uniform Magnetic Field B",
  gauss_sphere: "NCERT Fig. — Spherical Gaussian Surface (Gauss's Law)",
  gauss_cylinder: "NCERT Fig. — Cylindrical Gaussian Surface (Infinite Line Charge)",
  capacitor_dielectric: "NCERT Fig. — Parallel Plate Capacitor with Dielectric Slab",
  wheatstone: "NCERT Fig. — Balanced Wheatstone Bridge Circuit",
  biot_savart_loop: "NCERT Fig. — Biot–Savart Law: Circular Loop Axial Field",
  galvanometer: "NCERT Fig. — Moving Coil Galvanometer (Radial Field)",
  lcr_circuit: "NCERT Fig. — Series LCR AC Circuit & Phasor Diagram",
  ac_generator: "NCERT Fig. — AC Generator Schematic",
  transformer: "NCERT Fig. — Step-Up / Step-Down Transformer",
  ray_lens: "NCERT Fig. — Thin Convex Lens Ray Diagram",
  prism: "NCERT Fig. — Refraction Through a Glass Prism (i–δ)",
  microscope: "NCERT Fig. — Compound Microscope Ray Diagram",
  telescope: "NCERT Fig. — Astronomical Refracting Telescope",
  ydse: "NCERT Fig. — Young's Double Slit Experiment (YDSE)",
  photoelectric: "NCERT Fig. — Photoelectric Effect & Stopping Potential",
  bohr_spectrum: "NCERT Fig. — Bohr Hydrogen Atom Energy Levels & Spectra",
  binding_energy: "NCERT Fig. — Binding Energy per Nucleon vs Mass Number",
  pn_diode: "NCERT Fig. — p-n Junction Diode V–I Characteristics",
  rectifier: "NCERT Fig. — Centre-Tap Full-Wave Rectifier Circuit",
  faraday_lenz: "NCERT Fig. 6.2 — Faraday's & Lenz's Law (Induced EMF)",
  em_wave: "NCERT Fig. 8.4 — Transverse Electromagnetic Wave (E ⊥ B ⊥ c)",
  lens_maker: "NCERT Fig. 9.18 — Lens Maker's Formula (Two-Surface Refraction & Intermediate Image I₁)",
  gauss_sheet: "NCERT Fig. 1.28 — Gauss's Law for Infinite Uniformly Charged Plane Sheet",
  dipole_torque: "NCERT Fig. 1.22 — Torque on an Electric Dipole in a Uniform Electric Field",
  parallel_wires: "NCERT Fig. 4.18 — Force Between Two Parallel Current-Carrying Conductors"
};

/**
 * Smartly matches a CBSE Class XII Physics question or AI solution to the exact
 * publication-grade NCERT textbook SVG diagram key (returns null when no diagram is needed).
 */
export const TEXTBOOK_DIAGRAM_LEGENDS = {
  coulomb_vector: "Key Formula: F₁₂ = (1/4πε₀)(q₁q₂/r²) r̂₁₂ = −F₂₁",
  dipole: "Key Formula: p = q(2a) (−q → +q) · E_axial = (1/4πε₀)(2p/r³) · τ = p × E",
  magnetic_dipole: "Key Formula: M = NIA (S → N) · τ = M × B = MB sinθ · U = −M·B",
  gauss_sphere: "Key Formula: Φ = ∮ E·dA = q_in / ε₀ (Spherical symmetry)",
  gauss_cylinder: "Key Formula: E = λ / (2πε₀ r) (Infinite straight line charge)",
  capacitor_dielectric: "Key Formula: C = ε₀A / (d − t + t/K) · C' = KC (full slab)",
  wheatstone: "Key Formula: Balanced condition P/Q = R/S (I_g = 0)",
  biot_savart_loop: "Key Formula: B_axis = μ₀IR² / [2(R² + x²)³/²] · B_centre = μ₀I / 2R",
  galvanometer: "Key Formula: I = (k/NAB)θ · Radial B keeps τ = NIAB constant",
  lcr_circuit: "Key Formula: Z = √[R² + (X_L − X_C)²] · Resonance: ω₀ = 1/√(LC)",
  ac_generator: "Key Formula: ε = NBAω sin(ωt) = ε₀ sin(ωt)",
  transformer: "Key Formula: V_s / V_p = N_s / N_p = I_p / I_s (ideal)",
  ray_lens: "Key Formula: 1/f = (n − 1)(1/R₁ − 1/R₂) · 1/v − 1/u = 1/f",
  prism: "Key Formula: n = sin[(A + δ_m)/2] / sin(A/2) · A + δ = i + e",
  microscope: "Key Formula: M = (L/f_o)(1 + D/f_e) [near point] or (L/f_o)(D/f_e) [∞]",
  telescope: "Key Formula: M = f_o / f_e (normal adjustment) · Tube length L = f_o + f_e",
  ydse: "Key Formula: Fringe width β = λD / d · Δx = nλ (bright)",
  photoelectric: "Key Formula: K_max = eV₀ = hν − φ₀ = h(ν − ν₀)",
  bohr_spectrum: "Key Formula: E_n = −13.6 / n² eV · 1/λ = R(1/n₁² − 1/n₂²)",
  binding_energy: "Key Formula: ΔE_b = Δm · c² · Peak stability near Fe-56 (~8.75 MeV/nucleon)",
  pn_diode: "Key Formula: Forward bias lowers barrier V_b; Reverse bias widens depletion layer",
  rectifier: "Key Formula: Centre-tap full-wave rectifier · Output ripple frequency = 2f",
  faraday_lenz: "Key Formula: ε = −N(dΦ_B/dt) · Lenz's law enforces conservation of energy",
  em_wave: "Key Formula: c = E₀ / B₀ = 1 / √(μ₀ε₀) · E ⊥ B ⊥ direction of propagation",
  lens_maker: "Key Formula: 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂) · Intermediate image I₁ at v₁ acts as virtual object for surface 2",
  gauss_sheet: "Key Formula: EA + EA = σA / ε₀ ⇒ E = σ / (2ε₀) (Uniform & independent of distance r)",
  dipole_torque: "Key Formula: τ = p × E = pE sinθ · F_net = 0 in uniform E · U = −pE cosθ",
  parallel_wires: "Key Formula: F/l = μ₀ I₁ I₂ / (2πd) · Parallel currents attract; antiparallel currents repel"
};

const DIAGRAM_TOPIC_RULES = [
  ["rectifier", /full[- ]?wave rectifier|half[- ]?wave rectifier|centre[- ]?tap|rectification/],
  ["faraday_lenz", /faraday|lenz|electromagnetic induction|induced emf|motional emf|mutual induct|self induct/],
  ["em_wave", /electromagnetic wave|em wave|displacement current|em spectrum|transverse.*wave/],
  ["pn_diode", /p-?n junction|depletion layer|forward bias|reverse bias|v-?i characteristic|knee voltage|zener/],
  ["microscope", /compound microscope/],
  ["telescope", /astronomical telescope|refracting telescope|magnifying power of.*telescope/],
  ["prism", /glass prism|angle of minimum deviation|prism formula|refracting prism/],
  ["lens_maker", /lens maker|two spherical surfaces|refraction.*double convex|intermediate image.*lens/],
  ["ray_lens", /convex lens|concave lens|thin lens formula|focal length of.*lens|image formation.*lens/],
  ["ydse", /young'?s double slit|ydse|fringe width|double slit/],
  ["bohr_spectrum", /lyman|balmer|paschen|hydrogen spectr|bohr.*energy level|bohr.*postulate/],
  ["binding_energy", /binding energy per nucleon|nuclear stability curve|mass defect.*nucle/],
  ["photoelectric", /photoelectric|stopping potential|work function|threshold frequency|einstein'?s photoelectric/],
  ["transformer", /transformer|step[- ]?up|step[- ]?down|turns ratio/],
  ["ac_generator", /a\.?c\.?\s*generator|alternating.*generator|slip ring/],
  ["lcr_circuit", /series lcr|lcr circuit|phasor diagram|impedance.*resonance|resonant frequency/],
  ["galvanometer", /moving coil galvanometer|radial magnetic field|convert.*galvanometer|current sensitivity/],
  ["parallel_wires", /parallel.*current[- ]?carrying|two parallel.*wire|two parallel.*conductor|definition of.*ampere/],
  ["biot_savart_loop", /biot[- ]?savart|circular.*loop.*axis|magnetic field on the axis of.*circular/],
  ["wheatstone", /wheatstone bridge|metre bridge|balanced bridge/],
  ["capacitor_dielectric", /parallel plate capacitor|dielectric slab|capacitance.*dielectric/],
  ["gauss_sheet", /infinite.*plane sheet|plane sheet.*charge|surface charge density.*gauss|pillbox/],
  ["gauss_cylinder", /infinite.*line charge|infinitely long.*wire|cylindrical gaussian|linear charge density/],
  ["gauss_sphere", /gauss'?s law|gauss'?s theorem|gaussian sphere|electric flux.*closed surface/],
  ["magnetic_dipole", /magnetic dipole|bar magnet|magnetic moment|current loop.*torque|m\s*=\s*nia/],
  ["dipole_torque", /torque on.*electric dipole|electric dipole.*uniform.*field|dipole.*couple/],
  ["dipole", /electric dipole|axial line.*dipole|equatorial line.*dipole/],
  ["coulomb_vector", /coulomb'?s law.*vector|vector form.*coulomb/]
];

export function detectTextbookDiagramKey(text = "") {
  const s = String(text || "").toLowerCase();
  if (!s) return null;
  for (const [key, rx] of DIAGRAM_TOPIC_RULES) {
    if (rx.test(s)) return key;
  }
  return null;
}

/**
 * Validates whether a requested [[DIAGRAM:key]] actually matches the physics topic
 * of the user's question + AI reply. Auto-corrects common confusions (e.g., electric vs
 * magnetic dipole) and rejects unrelated diagrams so students never see a mismatched figure.
 */
export function resolveRelevantDiagramKey(requestedKey, contextText = "", replyText = "") {
  const key = String(requestedKey || "").trim().toLowerCase();
  const ctx = String(contextText || "").toLowerCase();
  const combined = `${ctx}
${String(replyText || "").toLowerCase()}`;

  // Smart derivation-specific auto-upgrades (never show a generic diagram when an exact derivation diagram exists)
  if (key === "ray_lens" && /lens maker|two spherical surfaces|r₁|r1.*r2/i.test(combined)) return "lens_maker";
  if (key === "gauss_sphere" && /plane sheet|infinite sheet|surface charge density/i.test(ctx)) return "gauss_sheet";
  if (key === "gauss_sphere" && /line charge|long.*wire|linear charge density/i.test(ctx)) return "gauss_cylinder";
  if (key === "dipole" && /torque/i.test(ctx) && !/axial|equatorial/i.test(ctx)) return "dipole_torque";

  // Smart disambiguation: magnetic dipole vs electric dipole
  if (key === "dipole" && /magnetic dipole|bar magnet|magnetic moment|south pole|north pole|m\s*=\s*n?ia/i.test(combined) && !/electric dipole/i.test(ctx)) {
    return "magnetic_dipole";
  }
  if (key === "magnetic_dipole" && /electric dipole|\+q.*-q|p\s*=\s*2aq/i.test(combined) && !/magnetic dipole/i.test(ctx)) {
    return "dipole";
  }

  if (!key || !TEXTBOOK_DIAGRAM_META[key]) return null;
  const rule = DIAGRAM_TOPIC_RULES.find(([k]) => k === key);
  if (!rule) return key;
  // Verify the diagram's topic actually appears in the user question or AI reply
  if (rule[1].test(combined)) return key;
  // Otherwise try to find the exact matching diagram from the user's prompt alone
  return detectTextbookDiagramKey(ctx);
}

/**
 * Exact printed vertex, symbol, and axis labels inside each of the 28 verified NCERT SVGs.
 * Injected into Gemini Helium BEFORE generating a derivation so theory and diagram match 100% verbatim.
 */
export const TEXTBOOK_DIAGRAM_LABELS = {
  coulomb_vector: "Origin O, position vectors r₁ and r₂, point charges q₁ and q₂, displacement vector r₂₁ = r₂ − r₁, equal & opposite forces F₁₂ and F₂₁",
  dipole: "Charges −q and +q separated by distance 2a, midpoint O, dipole moment p (−q → +q), axial point P at distance r from O, fields E₊q and E₋q",
  dipole_torque: "Uniform horizontal electric field E, dipole charges −q and +q separated by 2a at angle θ to E, couple forces +qE and −qE, perpendicular lever arm 2a sinθ",
  magnetic_dipole: "Bar magnet with South (S) and North (N) poles (M from S → N) at angle θ in uniform magnetic field B; equivalent current loop with current I, area A, M = NIA",
  gauss_sphere: "Point charge +q at center, concentric spherical Gaussian surface of radius r, area element dS parallel to outward electric field E (θ = 0°)",
  gauss_cylinder: "Infinitely long straight wire with linear charge density +λ, coaxial cylindrical Gaussian surface of radius r and length l, E ∥ dS on curved wall and dS ⊥ E (Φ = 0) on flat caps",
  gauss_sheet: "Uniformly charged infinite plane sheet (+σ), cylindrical Gaussian pillbox of cross-section A piercing the sheet, E and dS parallel on both flat ends, dS ⊥ E on curved wall",
  capacitor_dielectric: "Parallel conducting plates (+σ, −σ) separated by distance d, electric field E₀ in air gap, dielectric slab of thickness t and constant K with reduced internal field E = E₀/K",
  wheatstone: "Four resistor arms P (AB), Q (BC), R (AD), S (DC), central galvanometer G between nodes B and D, external battery E across A and C",
  biot_savart_loop: "Circular current loop of radius R carrying current I, center O, current element Idl, axial point P at distance x from O, hypotenuse r = √(R² + x²), magnetic field element dB with axial component dB_x = dB sinθ",
  parallel_wires: "Two long parallel conductors carrying currents I₁ and I₂ in the same direction separated by distance d, magnetic fields B₁ (into page ×) and B₂ (out of page •), attractive forces F₁₂ and F₂₁",
  galvanometer: "Concave N and S magnetic poles, cylindrical soft iron core, rectangular coil carrying current I in radial magnetic field B, pointer and calibrated scale",
  faraday_lenz: "Stationary coil connected to galvanometer G, bar magnet (N–S) approaching with velocity v, induced anticlockwise current creating opposing North (N) pole on coil face",
  lcr_circuit: "Series resistor R (voltage V_R), helical inductor L (V_L), parallel-plate capacitor C (V_C), sinusoidal AC source V = V₀ sin(ωt), current I",
  ac_generator: "Magnetic poles N and S, rotating rectangular armature coil ABCD at angular speed ω, slip rings R₁ and R₂, carbon brushes, external load resistor",
  transformer: "Laminated soft-iron core, primary coil (N_p turns, input AC V_p) on left limb, secondary coil (N_s turns, output V_s across load R_L) on right limb",
  em_wave: "3D axes x (propagation c), y (electric field E_y), z (magnetic field B_z), orthogonal in-phase waves with wavelength λ",
  lens_maker: "Point object O at −u on principal axis in medium n₁ (μ₁), biconvex lens of medium n₂ (μ₂) with vertices X, Y, poles P₁, P₂, radii R₁ (+) and R₂ (−), dashed ray to intermediate image I₁ at +v₁, emergent ray to final real image I at +v",
  ray_lens: "Principal axis, thin biconvex lens with optical center O, foci F₁, 2F₁, F₂, 2F₂, extended object AB at −u, real inverted image A'B' at +v",
  prism: "Glass prism ABC (prism angle A), incident ray PQ (angle i), refracted ray QR inside prism (angles r₁, r₂), emergent ray RS (angle e), normals N₁, N₂, angle of deviation δ",
  microscope: "Objective lens (small f_o), Eyepiece lens (larger f_e), object AB, real inverted intermediate image A'B', final virtual magnified image A''B''",
  telescope: "Large-aperture Objective lens (f_o), Eyepiece lens (f_e), parallel rays from distant object focusing at F_o = F_e (normal adjustment), parallel emergent rays to eye",
  ydse: "Coherent source S illuminating slits S₁ and S₂ separated by d, screen at distance D, central point O, fringe point P at distance y, path difference Δx = d sinθ",
  photoelectric: "Stopping potential V₀ (y-axis) vs incident frequency ν (x-axis) for two parallel metal lines (Metal A and Metal B) with threshold frequencies ν₀₁, ν₀₂, y-intercept −φ₀/e, and common slope h/e",
  bohr_spectrum: "Quantized Hydrogen energy levels n = 1 (−13.6 eV), n = 2 (−3.4 eV), n = 3 (−1.51 eV), n = 4 (−0.85 eV), n = ∞ (0 eV), showing Lyman (UV), Balmer (Visible), and Paschen (IR) transitions",
  binding_energy: "Binding energy per nucleon BE/A (MeV) vs Mass number A, highlighting ⁴He, ¹²C, ¹⁶O peaks, maximum stability at ⁵⁶Fe (8.75 MeV), and ²³⁸U (7.6 MeV)",
  pn_diode: "Forward bias (+V in V, +I in mA) rising sharply after knee voltage V_k (0.7 V), and reverse bias (−V, −I in μA) with sharp breakdown at V_br",
  rectifier: "Center-tap transformer with primary AC input, center tap T, two diodes D₁ and D₂, and load resistor R_L carrying unidirectional pulsating DC"
};

export function findMatchingCustomDiagram(promptText = "", customDiagrams = []) {
  const s = String(promptText || "").toLowerCase();
  if (!s || !Array.isArray(customDiagrams) || !customDiagrams.length) return null;
  for (const item of customDiagrams) {
    const kws = Array.isArray(item.keywords)
      ? item.keywords
      : String(item.keywords || "").split(",").map((x) => x.trim().toLowerCase()).filter(Boolean);
    if (kws.some((kw) => kw.length >= 3 && s.includes(kw))) {
      return item;
    }
  }
  return null;
}

export function getLockedDiagramSpec(promptText = "", customDiagrams = []) {
  const custom = findMatchingCustomDiagram(promptText, customDiagrams);
  if (custom) {
    return {
      source: "teacher",
      id: custom.id,
      title: custom.title || "Teacher Verified Diagram",
      imageUrl: custom.imageUrl || "",
      labels: custom.labels || "",
      caption: custom.caption || ""
    };
  }
  const key = detectTextbookDiagramKey(promptText);
  if (key && TEXTBOOK_DIAGRAM_META[key]) {
    return {
      source: "ncert",
      key,
      title: TEXTBOOK_DIAGRAM_META[key],
      labels: TEXTBOOK_DIAGRAM_LABELS[key] || "",
      legend: TEXTBOOK_DIAGRAM_LEGENDS[key] || ""
    };
  }
  return null;
}
