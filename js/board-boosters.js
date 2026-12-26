/**
 * CBSE Class XII Physics (Code 042) — Board Boosters Suite (v6.0)
 * 1. Assertion–Reason & Case-Study 10-Min Competency Drill Mode
 * 2. Interactive Derivation Step-Order Trainer & CBSE High-Yield Graph Gallery
 * 3. 30-Mark Practical & Viva Prep Corner (8 Mandatory CBSE Experiments)
 */

const AR_OPTIONS = [
  { key: "A", label: "Both A and R are true, and R is the correct explanation of A." },
  { key: "B", label: "Both A and R are true, but R is NOT the correct explanation of A." },
  { key: "C", label: "A is true, but R is false." },
  { key: "D", label: "A is false, but R is true." }
];

const AR_BANK = [
  {
    id: "ar1", ch: 1,
    assertion: "If the radius of a Gaussian sphere enclosing a point charge +q is doubled, the total electric flux through the sphere remains unchanged.",
    reason: "According to Gauss's law, electric flux through a closed surface depends only on the net charge enclosed (q/ε₀) and not on its size or shape.",
    ans: "A",
    exp: "Flux Φ = q/ε₀ is strictly independent of radius R (though E falls as 1/R², area rises as R², keeping E·4πR² constant). R correctly explains A."
  },
  {
    id: "ar2", ch: 2,
    assertion: "Work done in moving a test charge between any two points on an equipotential surface is always zero.",
    reason: "Electric field lines are always parallel to an equipotential surface.",
    ans: "C",
    exp: "W = qΔV = 0 is true, but electric field lines are always PERPENDICULAR (not parallel) to equipotential surfaces. Hence A is true, R is false."
  },
  {
    id: "ar3", ch: 3,
    assertion: "The terminal potential difference of a cell is always less than its emf.",
    reason: "During charging of a cell by an external source, V = E + Ir.",
    ans: "D",
    exp: "Terminal voltage V = E − Ir only during discharging; during charging V = E + Ir > E, and on open circuit V = E. So A is false, R is true."
  },
  {
    id: "ar4", ch: 4,
    assertion: "A charged particle moving perpendicular to a uniform magnetic field moves in a circular path with constant kinetic energy.",
    reason: "The magnetic Lorentz force q(v × B) always acts perpendicular to velocity v, so it does zero work on the particle.",
    ans: "A",
    exp: "Since F ⊥ v, power P = F·v = 0 ⇒ ΔK = 0 and magnetic force provides pure centripetal acceleration. Both true, R explains A."
  },
  {
    id: "ar5", ch: 6,
    assertion: "Lenz's law is a direct consequence of the law of conservation of energy.",
    reason: "Mechanical work done against the opposing magnetic force of the induced current is converted into electrical energy.",
    ans: "A",
    exp: "Opposing the cause requires external mechanical work which appears as Joule heat/electrical energy. R directly explains A."
  },
  {
    id: "ar6", ch: 7,
    assertion: "At resonance in a series LCR circuit, the impedance is minimum and equal to R.",
    reason: "At resonant frequency ω₀ = 1/√(LC), inductive reactance X_L equals capacitive reactance X_C, so X_L − X_C = 0.",
    ans: "A",
    exp: "Z = √[R² + (X_L − X_C)²]. When X_L = X_C, Z_min = R and current I = V/R is maximum. R explains A."
  },
  {
    id: "ar7", ch: 9,
    assertion: "A convex lens of glass (n = 1.5) dipped in carbon disulphide (n = 1.65) behaves as a diverging lens.",
    reason: "Focal length of a lens depends on the refractive index of the lens relative to the surrounding medium.",
    ans: "A",
    exp: "By Lens Maker's formula, 1/f = (n_g/n_m − 1)(1/R₁ − 1/R₂). Since n_g/n_m = 1.5/1.65 < 1, f becomes negative (diverging)."
  },
  {
    id: "ar8", ch: 10,
    assertion: "Two independent sodium lamps cannot produce a sustained interference pattern.",
    reason: "Phase difference between waves from two independent sources changes rapidly and randomly with time.",
    ans: "A",
    exp: "Sustained interference requires coherent sources (constant phase difference). Independent atomic emissions are incoherent."
  },
  {
    id: "ar9", ch: 11,
    assertion: "Increasing the intensity of incident light (above threshold frequency) increases the maximum kinetic energy of emitted photoelectrons.",
    reason: "Higher intensity means more photons strike the metal surface per second, increasing the photoelectric current.",
    ans: "D",
    exp: "K_max = hν − φ₀ depends ONLY on frequency ν, NOT intensity. Higher intensity only increases photocurrent. Thus A is false, R is true."
  },
  {
    id: "ar10", ch: 14,
    assertion: "During reverse bias of a p-n junction diode, the width of the depletion layer increases.",
    reason: "Reverse bias voltage opposes the built-in barrier potential of the junction.",
    ans: "C",
    exp: "Depletion width DOES increase under reverse bias, because reverse voltage ADDS to (supports) the barrier potential (V₀ + V_R), not opposes it. A is true, R is false."
  }
];

const CASE_STUDY_BANK = [
  {
    id: "cs1", ch: 9,
    title: "Case Study 1: Optical Fibres & Total Internal Reflection (Ch 9 · 4 Marks)",
    passage:
      "Optical fibres transmit high-speed internet and medical endoscopy signals over kilometres with negligible energy loss. Each fibre consists of a high-refractive-index glass core (n₁ = 1.52) surrounded by a lower-refractive-index cladding (n₂ = 1.44). Light entering the core at an angle exceeding the critical angle undergoes repeated total internal reflections.",
    qs: [
      {
        q: "For total internal reflection to occur at the core-cladding interface, light must travel from:",
        opts: ["Cladding to core at i < i_c", "Core to cladding at i > i_c", "Core to cladding at i < i_c", "Cladding to core at i = 90°"],
        ans: 1,
        exp: "TIR requires light going from denser (core, n₁) to rarer (cladding, n₂) medium with angle of incidence i > critical angle i_c."
      },
      {
        q: "What is sin(i_c) for this core (1.52) – cladding (1.44) interface?",
        opts: ["1.52 / 1.44", "1.44 / 1.52", "1 / 1.52", "1 / 1.44"],
        ans: 1,
        exp: "sin(i_c) = n_rarer / n_denser = n₂ / n₁ = 1.44 / 1.52 ≈ 0.947."
      },
      {
        q: "If the refractive index of cladding is made equal to that of the core (n₂ = n₁), then:",
        opts: ["Critical angle becomes 0°", "Light undergoes stronger TIR", "No TIR occurs; light leaks out", "Speed of light doubles"],
        ans: 2,
        exp: "When n₂ = n₁, sin(i_c) = 1 ⇒ i_c = 90°, so TIR cannot take place and the beam escapes straight through."
      },
      {
        q: "Which optical property remains unchanged during total internal reflection?",
        opts: ["Direction of propagation", "Frequency and speed in core", "Phase only", "Polarization always"],
        ans: 1,
        exp: "Light stays in the same medium (core), so both frequency and speed remain unchanged."
      }
    ]
  },
  {
    id: "cs2", ch: 11,
    title: "Case Study 2: Photoelectric Sensor & Stopping Potential (Ch 11 · 4 Marks)",
    passage:
      "A student illuminates a cesium photocathode (work function φ₀ = 2.14 eV) with monochromatic light of frequency ν = 6.0 × 10¹⁴ Hz inside an evacuated quartz tube. By applying a variable retarding potential V₀ to the collector plate, the photoelectric current is brought to zero. (Given h = 6.63 × 10⁻³⁴ J·s, 1 eV = 1.6 × 10⁻¹⁹ J.)",
    qs: [
      {
        q: "What is the energy of each incident photon in eV?",
        opts: ["1.85 eV", "2.49 eV", "3.12 eV", "4.28 eV"],
        ans: 1,
        exp: "E = hν = (6.63 × 10⁻³⁴ × 6 × 10¹⁴) / (1.6 × 10⁻¹⁹) ≈ 2.49 eV."
      },
      {
        q: "What is the maximum kinetic energy (K_max) of the emitted photoelectrons?",
        opts: ["0.35 eV", "2.14 eV", "4.63 eV", "0.00 eV"],
        ans: 0,
        exp: "K_max = E − φ₀ = 2.49 − 2.14 = 0.35 eV (so stopping potential V₀ = 0.35 V)."
      },
      {
        q: "If the intensity of this 6.0 × 10¹⁴ Hz beam is doubled, what happens to V₀ and saturation current?",
        opts: ["Both double", "V₀ stays 0.35 V; saturation current doubles", "V₀ halves; current stays same", "Both stay unchanged"],
        ans: 1,
        exp: "Stopping potential V₀ depends only on frequency, whereas saturation current is directly proportional to intensity."
      },
      {
        q: "The slope of the stopping potential (V₀) vs frequency (ν) graph for ANY metal equals:",
        opts: ["h", "h / e", "e / h", "φ₀ / e"],
        ans: 1,
        exp: "From eV₀ = hν − φ₀ ⇒ V₀ = (h/e)ν − φ₀/e, slope = h/e (universal constant independent of metal)."
      }
    ]
  },
  {
    id: "cs3", ch: 14,
    title: "Case Study 3: Centre-Tap Full-Wave Rectifier Adapter (Ch 14 · 4 Marks)",
    passage:
      "Mobile chargers convert 50 Hz AC mains into smooth DC using a step-down transformer, a full-wave rectifier circuit with two p-n junction diodes D₁ and D₂ connected to a centre-tapped secondary coil, and a shunt capacitor filter across the load resistor R_L.",
    qs: [
      {
        q: "During the positive half-cycle of AC input at end A of the secondary coil:",
        opts: ["Both D₁ and D₂ conduct", "D₁ is forward-biased (conducts), D₂ is reverse-biased", "D₂ conducts, D₁ is off", "Neither diode conducts"],
        ans: 1,
        exp: "End A is positive w.r.t. centre tap while end B is negative, so D₁ is forward-biased and D₂ is reverse-biased."
      },
      {
        q: "If input AC mains frequency is 50 Hz, the fundamental ripple frequency of full-wave rectified output is:",
        opts: ["25 Hz", "50 Hz", "100 Hz", "200 Hz"],
        ans: 2,
        exp: "Both half-cycles produce unidirectional pulses across R_L, doubling the pulse frequency to 2 × 50 = 100 Hz."
      },
      {
        q: "What is the role of the capacitor connected in parallel with load resistor R_L?",
        opts: ["Step down AC voltage", "Filter out AC ripples to give steady DC", "Increase reverse breakdown voltage", "Convert DC back to AC"],
        ans: 1,
        exp: "The capacitor charges to peak voltage and discharges slowly through R_L during dips, smoothing the pulsating DC."
      },
      {
        q: "Compared to a half-wave rectifier, a full-wave rectifier has:",
        opts: ["Same ripple frequency", "Half the efficiency", "Double the DC output efficiency", "Zero voltage drop"],
        ans: 2,
        exp: "Full-wave rectifiers utilize both half-cycles of AC input, yielding twice the average DC output and efficiency."
      }
    ]
  }
];

/* ============================================================================
   2. DERIVATION STEP-ORDER TRAINER DATA (6 MUST-KNOW 5M CBSE DERIVATIONS)
   ============================================================================ */
const DERIVATION_DRILLS = [
  {
    id: "der_gauss_wire", ch: 1,
    title: "Gauss's Law: Electric Field of an Infinite Line Charge",
    steps: [
      "Consider an infinitely long thin straight wire with uniform linear charge density λ (C/m).",
      "By cylindrical symmetry, choose a coaxial cylindrical Gaussian surface of radius r and length l.",
      "On the two flat circular caps, E ⊥ dS (θ = 90°), so electric flux through both flat caps is zero.",
      "On the curved surface, E is constant and parallel to dS (θ = 0°), giving Φ = E × (2πrl).",
      "Apply Gauss's Law: Φ = q_enclosed / ε₀ = (λl) / ε₀ ⇒ E(2πrl) = λl / ε₀.",
      "Simplify to obtain E = λ / (2πε₀r) directed radially outward (for λ > 0)."
    ]
  },
  {
    id: "der_lens_maker", ch: 9,
    title: "Lens Maker's Formula (Thin Convex Lens in Air)",
    steps: [
      "Consider a thin convex lens of refractive index n₂ in medium n₁ with radii of curvature R₁ and R₂.",
      "Apply refraction at the first spherical surface ABC (object O forms intermediate image I₁): n₂/v₁ − n₁/u = (n₂ − n₁)/R₁.",
      "Treat I₁ as a virtual object for the second spherical surface ADC (final image I): n₁/v − n₂/v₁ = (n₁ − n₂)/R₂.",
      "Add both refraction equations to eliminate intermediate image term n₂/v₁: n₁(1/v − 1/u) = (n₂ − n₁)(1/R₁ − 1/R₂).",
      "Divide through by n₁ and set u = ∞ ⇒ v = f to obtain: 1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)."
    ]
  },
  {
    id: "der_lcr", ch: 7,
    title: "Series LCR Circuit Impedance & Resonance (Phasor Method)",
    steps: [
      "Take current I = I_m sin(ωt) as reference phasor along the x-axis since same current flows through R, L, and C.",
      "Draw voltage phasors: V_R in phase with I, V_L leading I by +90°, and V_C lagging I by −90°.",
      "Combine collinear opposing phasors V_L and V_C to get net reactive voltage (V_L − V_C) perpendicular to V_R.",
      "Apply Pythagoras theorem: V_m² = V_Rm² + (V_Lm − V_Cm)² = I_m² [R² + (X_L − X_C)²].",
      "Define impedance Z = V_m / I_m = √[R² + (X_L − X_C)²] and phase angle tanφ = (X_L − X_C) / R.",
      "At resonance, X_L = X_C ⇒ ω₀L = 1/(ω₀C) ⇒ ω₀ = 1/√(LC) where Z_min = R and current is maximum."
    ]
  },
  {
    id: "der_biot_loop", ch: 4,
    title: "Biot–Savart Law: Magnetic Field on Axis of Circular Current Loop",
    steps: [
      "Consider a circular loop of radius R carrying steady current I, and an axial point P at distance x from center O.",
      "Take a tiny current element Idl at the top of the loop; distance to P is r = √(R² + x²) with dl ⊥ r.",
      "By Biot–Savart law, magnitude dB = (μ₀ / 4π) · (I dl / r²) perpendicular to both dl and r.",
      "Resolve dB into axial component dB_x = dB sinθ and radial component dB_⊥ = dB cosθ; by symmetry, all dB_⊥ cancel in pairs.",
      "Substitute sinθ = R / r and integrate around the loop (∮ dl = 2πR): B_x = (μ₀ I R²) / [2 (R² + x²)^(3/2)]."
    ]
  }
];

/* ============================================================================
   3. CBSE HIGH-YIELD GRAPH GALLERY (CRISP VECTOR SVGs)
   ============================================================================ */
const GRAPH_GALLERY = [
  {
    ch: 1, title: "Coulomb Force F vs 1/r²",
    slope: "Slope = k|q₁q₂| (+ve repulsive, −ve attractive)",
    trap: "Steeper line means larger product |q₁q₂|, NOT necessarily larger individual charge!",
    svg: `<svg viewBox="0 0 260 140" class="exam-svg-diag"><line x1="34" y1="74" x2="240" y2="74" stroke="#111" stroke-width="1.3"/><line x1="34" y1="12" x2="34" y2="132" stroke="#111" stroke-width="1.3"/><line x1="34" y1="74" x2="215" y2="22" stroke="#1d4ed8" stroke-width="2"/><line x1="34" y1="74" x2="215" y2="120" stroke="#b91c1c" stroke-width="2"/><text x="16" y="20" font-size="11" font-style="italic">F</text><text x="218" y="88" font-size="10.5">1/r²</text><text x="115" y="34" font-size="9.5" fill="#1d4ed8">Repulsive (q₁q₂&gt;0)</text><text x="112" y="126" font-size="9.5" fill="#b91c1c">Attractive (q₁q₂&lt;0)</text></svg>`
  },
  {
    ch: 1, title: "Electric Field E vs r (Charged Spherical Shell)",
    slope: "E = 0 for r < R; E ∝ 1/r² for r ≥ R",
    trap: "Sharp vertical jump at r = R from 0 to σ/ε₀! Do NOT draw a slant line inside r < R.",
    svg: `<svg viewBox="0 0 260 140" class="exam-svg-diag"><line x1="34" y1="118" x2="240" y2="118" stroke="#111" stroke-width="1.3"/><line x1="34" y1="14" x2="34" y2="118" stroke="#111" stroke-width="1.3"/><line x1="34" y1="118" x2="96" y2="118" stroke="#1d4ed8" stroke-width="2.5"/><line x1="96" y1="118" x2="96" y2="30" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="4 2"/><path d="M 96 30 Q 130 92 225 112" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><text x="16" y="22" font-size="11" font-style="italic">E</text><text x="90" y="132" font-size="10.5" font-weight="bold">r=R</text><text x="228" y="131" font-size="10.5" font-style="italic">r</text><text x="44" y="108" font-size="9.5">E = 0</text><text x="132" y="68" font-size="9.5">E ∝ 1/r²</text></svg>`
  },
  {
    ch: 3, title: "Terminal Voltage V vs Current I (Cell)",
    slope: "Slope = −r (Internal Resistance); y-intercept = E (EMF)",
    trap: "x-intercept gives short-circuit current I_max = E/r. Magnitude of slope = internal resistance r.",
    svg: `<svg viewBox="0 0 260 140" class="exam-svg-diag"><line x1="34" y1="118" x2="240" y2="118" stroke="#111" stroke-width="1.3"/><line x1="34" y1="14" x2="34" y2="118" stroke="#111" stroke-width="1.3"/><line x1="34" y1="28" x2="205" y2="118" stroke="#0f766e" stroke-width="2.2"/><text x="16" y="22" font-size="11" font-style="italic">V</text><text x="228" y="131" font-size="10.5" font-style="italic">I</text><text x="40" y="30" font-size="10" font-weight="bold">E (EMF)</text><text x="184" y="132" font-size="9.5">I_max = E/r</text><text x="118" y="62" font-size="9.5" fill="#0f766e">Slope = −r</text></svg>`
  },
  {
    ch: 11, title: "Stopping Potential V₀ vs Frequency ν",
    slope: "Slope = h/e (same for all metals!); x-intercept = ν₀",
    trap: "Parallel straight lines for two metals A & B always have identical slope h/e; higher ν₀ means larger work function φ₀.",
    svg: `<svg viewBox="0 0 260 140" class="exam-svg-diag"><line x1="34" y1="98" x2="240" y2="98" stroke="#111" stroke-width="1.3"/><line x1="34" y1="14" x2="34" y2="132" stroke="#111" stroke-width="1.3"/><line x1="78" y1="98" x2="178" y2="20" stroke="#7c3aed" stroke-width="2"/><line x1="126" y1="98" x2="226" y2="20" stroke="#ea580c" stroke-width="2"/><line x1="78" y1="98" x2="34" y2="130" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="3 3"/><text x="14" y="22" font-size="10.5" font-style="italic">V₀</text><text x="228" y="112" font-size="10.5" font-style="italic">ν</text><text x="72" y="112" font-size="9.5">ν₀₁</text><text x="120" y="112" font-size="9.5">ν₀₂</text><text x="108" y="34" font-size="9.5" fill="#7c3aed">Slope = h/e</text></svg>`
  },
  {
    ch: 13, title: "Binding Energy per Nucleon (BE/A) vs A",
    slope: "Peak at ⁵⁶Fe (~8.75 MeV); flat plateau for 30 < A < 170",
    trap: "Light nuclei (A < 20) fuse to climb up the curve; heavy nuclei (A > 170) undergo fission to move toward the stable peak.",
    svg: `<svg viewBox="0 0 260 140" class="exam-svg-diag"><line x1="34" y1="118" x2="240" y2="118" stroke="#111" stroke-width="1.3"/><line x1="34" y1="14" x2="34" y2="118" stroke="#111" stroke-width="1.3"/><path d="M 38 112 Q 52 38 82 28 Q 130 26 226 44" fill="none" stroke="#1d4ed8" stroke-width="2.2"/><circle cx="82" cy="28" r="3" fill="#b91c1c"/><text x="66" y="20" font-size="9.5" fill="#b91c1c" font-weight="bold">⁵⁶Fe (8.75 MeV)</text><text x="6" y="24" font-size="9.5">BE/A</text><text x="228" y="131" font-size="10">A</text><text x="42" y="88" font-size="8.5">Fusion →</text><text x="162" y="60" font-size="8.5">← Fission</text></svg>`
  },
  {
    ch: 14, title: "p-n Junction Diode V–I Characteristics",
    slope: "Forward knee ~0.7 V (Si) / ~0.3 V (Ge); Reverse breakdown at V_br",
    trap: "Notice the axis scale difference: Forward current is in mA, while Reverse leakage current is in µA!",
    svg: `<svg viewBox="0 0 260 140" class="exam-svg-diag"><line x1="20" y1="74" x2="245" y2="74" stroke="#111" stroke-width="1.2"/><line x1="130" y1="12" x2="130" y2="132" stroke="#111" stroke-width="1.2"/><path d="M 130 74 Q 170 74 184 58 Q 196 42 204 18" fill="none" stroke="#0f766e" stroke-width="2.2"/><path d="M 130 74 L 62 78 L 54 126" fill="none" stroke="#b91c1c" stroke-width="2.2"/><text x="135" y="22" font-size="9.5">+I (mA)</text><text x="135" y="128" font-size="9.5">−I (µA)</text><text x="220" y="86" font-size="9.5">+V</text><text x="22" y="86" font-size="9.5">−V</text><text x="172" y="88" font-size="8.5" fill="#0f766e">V_k (0.7V)</text><text x="36" y="106" font-size="8.5" fill="#b91c1c">V_br</text></svg>`
  }
];

/* ============================================================================
   4. 30-MARK PRACTICAL & VIVA PREP CORNER (8 MANDATORY CBSE EXPERIMENTS)
   ============================================================================ */
const PRACTICAL_EXPERIMENTS = [
  {
    sec: "Section A", no: 1,
    title: "Resistivity of Two/Three Wires by Plotting V vs I Graph (Ohm's Law)",
    formula: "R = V / I  (slope of V–I graph);   ρ = R · (πr² / l)",
    precautions: "Keep current small to avoid Joule heating; tighten all connections; measure wire diameter at 3 perpendicular places with screw gauge.",
    vivas: [
      { q: "Why should the current be kept small while verifying Ohm's Law?", a: "Large current heats the wire, increasing its temperature and resistance so the V–I graph bends away from a straight line." },
      { q: "What is the SI unit of resistivity (ρ) and does it depend on wire length?", a: "Ohm-metre (Ω·m). No, resistivity depends only on the material and temperature, not on length or thickness." }
    ]
  },
  {
    sec: "Section A", no: 2,
    title: "Find Resistance of a Given Wire / Standard Resistor Using Metre Bridge",
    formula: "X = R · (100 − l) / l   (Balanced Wheatstone Bridge principle)",
    precautions: "Do not drag the jockey on the wire (tap gently) so cross-section stays uniform; obtain null point near 40–60 cm to minimize end-error.",
    vivas: [
      { q: "Why is constantan or manganin used for the metre bridge wire?", a: "Because it has high resistivity and a very low temperature coefficient of resistance (α), so resistance barely changes with heating." },
      { q: "Why should the balance point be kept near 50 cm?", a: "Percentage error in measuring l and (100 − l) is minimum when l = 50 cm." }
    ]
  },
  {
    sec: "Section A", no: 3,
    title: "Resistance of a Galvanometer by Half-Deflection Method & Figure of Merit",
    formula: "G = (R · S) / (R − S);   k = E / [(R + G) · θ]",
    precautions: "High resistance R must be very large (≥ 5000 Ω) so current stays nearly constant when shunt S is connected; choose even deflection θ (e.g., 20 or 24 divisions).",
    vivas: [
      { q: "Why is it called the 'half-deflection' method?", a: "Because shunt S is adjusted until galvanometer deflection drops to exactly half (θ/2), meaning half the current goes through S ⇒ S ≈ G (when R ≫ S)." },
      { q: "What is the figure of merit (k) of a galvanometer?", a: "The current required to produce a deflection of 1 scale division (SI unit: A/div)." }
    ]
  },
  {
    sec: "Section A", no: 4,
    title: "Convert Galvanometer into Voltmeter / Ammeter of Desired Range",
    formula: "Ammeter Shunt: S = (I_g · G) / (I − I_g) in parallel;   Voltmeter Series R = (V / I_g) − G",
    precautions: "Verify full-scale deflection current I_g = n · k first; connect ammeter strictly in series and voltmeter strictly in parallel.",
    vivas: [
      { q: "What is the resistance of an ideal ammeter and an ideal voltmeter?", a: "Ideal ammeter: Zero resistance. Ideal voltmeter: Infinite resistance." },
      { q: "Why is a low shunt connected in parallel to make an ammeter?", a: "To bypass most of the circuit current safely and keep the overall ammeter resistance very low." }
    ]
  },
  {
    sec: "Section B", no: 5,
    title: "Focal Length of Concave Mirror / Convex Lens by u–v Method",
    formula: "Mirror: 1/f = 1/v + 1/u;   Lens: 1/f = 1/v − 1/u  (New Cartesian Sign Convention)",
    precautions: "Remove parallax completely between image needle and inverted image; keep tips of object needle, optical centre, and image needle at the same horizontal height.",
    vivas: [
      { q: "What is parallax and how do you remove it?", a: "Apparent relative shift between two objects at different distances when the eye moves sideways; removed when needle tip and image tip move together." },
      { q: "How do you get focal length directly from a 1/v vs 1/u graph?", a: "The reciprocal of either the x-intercept or y-intercept gives the focal length f." }
    ]
  },
  {
    sec: "Section B", no: 6,
    title: "Angle of Minimum Deviation (δ_m) of a Glass Prism (i–δ Graph)",
    formula: "n = sin[(A + δ_m) / 2] / sin(A / 2)   (where A = 60° for equilateral prism)",
    precautions: "Angle of incidence should lie between 35° and 60°; keep pins vertical and at least 5 cm apart for accurate ray tracing.",
    vivas: [
      { q: "What special condition holds at the angle of minimum deviation δ_m?", a: "Angle of incidence equals angle of emergence (i = e), r₁ = r₂ = A/2, and the refracted ray travels parallel to the prism base." },
      { q: "Which colour deviates the most and which the least through a glass prism?", a: "Violet deviates the most (highest n, shortest λ); Red deviates the least (lowest n, longest λ)." }
    ]
  },
  {
    sec: "Section B", no: 7,
    title: "Refractive Index of Glass Slab Using Travelling Microscope",
    formula: "n = Real Depth / Apparent Depth = (R₃ − R₁) / (R₃ − R₂)",
    precautions: "Calculate Least Count (LC = 0.001 cm) carefully; move the microscope screw in one direction only to avoid backlash error.",
    vivas: [
      { q: "Why do we sprinkle lycopodium powder on top of the glass slab?", a: "To focus the microscope sharply on the exact upper surface of the slab (reading R₃)." },
      { q: "What is backlash error?", a: "Play or lag in the micrometer screw threads when direction of rotation is reversed." }
    ]
  },
  {
    sec: "Section B", no: 8,
    title: "I–V Characteristic Curve of a p-n Junction Diode (Forward & Reverse Bias)",
    formula: "Static R = V / I;   Dynamic Resistance r_d = ΔV / ΔI",
    precautions: "Use milliammeter (mA) in forward bias and microammeter (µA) in reverse bias; never exceed maximum rated diode voltage.",
    vivas: [
      { q: "What is knee (threshold) voltage for Silicon and Germanium diodes?", a: "Approximately 0.7 V for Silicon and 0.3 V for Germanium." },
      { q: "Why is reverse current very small (in µA) before breakdown?", a: "Because reverse current is carried only by thermally generated minority charge carriers." }
    ]
  }
];

/* ============================================================================
   MAIN MOUNT: BOARD BOOSTERS SUITE
   ============================================================================ */
export function mountBoardBoosters({ containerEl, escapeHtml, showToast }) {
  if (!containerEl) return;

  let activeTab = "ar_case"; // ar_case | derivations | practicals
  // A-R Drill State
  let arAnswers = {};
  let arTimerSec = 600;
  let arTimerId = null;
  let arRunning = false;
  // Case Study State
  let csAnswers = {};
  // Derivation Trainer State
  let activeDerIdx = 0;
  let derOrder = [];
  let derChecked = false;
  // Viva Quiz Hide/Reveal State
  let vivaQuizMode = false;

  function initDerivationOrder(idx) {
    activeDerIdx = idx;
    const steps = DERIVATION_DRILLS[idx].steps;
    // Deterministic shuffle that guarantees not already sorted
    const indexed = steps.map((text, origIdx) => ({ text, origIdx }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = (i * 7 + idx + 3) % (i + 1);
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    if (indexed.every((item, i) => item.origIdx === i) && indexed.length > 1) {
      [indexed[0], indexed[1]] = [indexed[1], indexed[0]];
    }
    derOrder = indexed;
    derChecked = false;
  }
  initDerivationOrder(0);

  function fmtMinSec(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }

  function stopArTimer() {
    if (arTimerId) {
      clearInterval(arTimerId);
      arTimerId = null;
    }
    arRunning = false;
  }

  function render() {
    containerEl.innerHTML = `
      <div class="boosters-shell">
        <div class="theory-hub-hero">
          <div>
            <span class="badge badge-purple">&#128640; CBSE BOARD SCORE BOOSTERS · v6.0</span>
            <h2>Competency Drills, Derivation Trainer, Graph Gallery &amp; 30M Practical Prep</h2>
            <p>High-ROI tools engineered for the exact areas where Class XII Physics students lose marks: Assertion–Reason, 4M Case Studies, 5M Derivation order, Board Graphs, and 30-Mark Practical Viva.</p>
          </div>
        </div>

        <div class="boosters-tabs">
          <button type="button" class="v-ch-pill ${activeTab === "ar_case" ? "active" : ""}" data-btab="ar_case">&#127919; A–R &amp; Case-Study Drill</button>
          <button type="button" class="v-ch-pill ${activeTab === "derivations" ? "active" : ""}" data-btab="derivations">&#129513; Derivations &amp; Graph Gallery</button>
          <button type="button" class="v-ch-pill ${activeTab === "practicals" ? "active" : ""}" data-btab="practicals">&#129514; 30-Mark Practical &amp; Viva Corner</button>
        </div>

        <div id="boostersBody"></div>
      </div>
    `;

    containerEl.querySelectorAll("[data-btab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-btab");
        if (activeTab !== "ar_case") stopArTimer();
        render();
      });
    });

    const body = containerEl.querySelector("#boostersBody");
    if (activeTab === "ar_case") renderArAndCase(body);
    else if (activeTab === "derivations") renderDerivationsAndGraphs(body);
    else renderPracticals(body);
  }

  function renderArAndCase(body) {
    const arCorrect = AR_BANK.filter((q) => arAnswers[q.id] === q.ans).length;
    const arDone = Object.keys(arAnswers).length;

    body.innerHTML = `
      <div class="booster-bar">
        <div>
          <strong>10-Minute Assertion–Reason Sprint (${AR_BANK.length} High-Yield Qs)</strong>
          <div style="font-size:0.82rem;color:var(--muted);">Score: <strong>${arCorrect} / ${arDone}</strong> attempted</div>
        </div>
        <div class="q-action-group">
          <span class="mock-clock-pill" id="arClockPill">&#9201; ${fmtMinSec(arTimerSec)}</span>
          <button type="button" class="btn btn-primary btn-sm" id="arTimerBtn">${arRunning ? "Pause Timer" : "Start 10-Min Timer"}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="arResetBtn">Reset Drill</button>
        </div>
      </div>

      <div class="booster-ar-list">
        ${AR_BANK.map((q, idx) => {
          const picked = arAnswers[q.id];
          return `
            <article class="booster-q-card">
              <div class="booster-q-head">
                <strong>Q${idx + 1}. Assertion–Reason</strong>
                <span class="badge badge-blue">Ch ${q.ch} · 1 Mark</span>
              </div>
              <p class="ar-stmt"><strong>Assertion (A):</strong> ${escapeHtml(q.assertion)}</p>
              <p class="ar-stmt"><strong>Reason (R):</strong> ${escapeHtml(q.reason)}</p>
              <div class="ar-opt-list">
                ${AR_OPTIONS.map((o) => {
                  let cls = "";
                  if (picked) {
                    if (o.key === q.ans) cls = "opt-correct";
                    else if (o.key === picked) cls = "opt-wrong";
                  }
                  return `<button type="button" class="ar-opt-btn ${cls}" data-ar-id="${q.id}" data-ar-k="${o.key}">
                    <strong>(${o.key})</strong> ${escapeHtml(o.label)}
                  </button>`;
                }).join("")}
              </div>
              ${
                picked
                  ? `<div class="ar-exp-box ${picked === q.ans ? "good" : "warn"}">
                      <strong>${picked === q.ans ? "✅ Correct!" : `❌ Correct Answer: (${q.ans})`}</strong> — ${escapeHtml(q.exp)}
                    </div>`
                  : ""
              }
            </article>`;
        }).join("")}
      </div>

      <h3 style="margin:24px 0 10px;">&#128209; 4-Mark Case-Study Passages (Section D Competency Practice)</h3>
      <div class="booster-cs-list">
        ${CASE_STUDY_BANK.map(
          (cs) => `
          <article class="booster-q-card">
            <div class="booster-q-head">
              <strong>${escapeHtml(cs.title)}</strong>
              <span class="badge badge-amber">Ch ${cs.ch} · 4 Marks</span>
            </div>
            <p class="cs-passage">${escapeHtml(cs.passage)}</p>
            <div class="cs-subqs">
              ${cs.qs
                .map((sq, sIdx) => {
                  const k = `${cs.id}_${sIdx}`;
                  const picked = csAnswers[k];
                  return `
                    <div class="cs-subq">
                      <div style="font-weight:600;margin-bottom:6px;">(${sIdx + 1}) ${escapeHtml(sq.q)}</div>
                      <div class="cexam-mcq-grid">
                        ${sq.opts
                          .map((opt, oIdx) => {
                            let cls = "";
                            if (picked !== undefined) {
                              if (oIdx === sq.ans) cls = "opt-correct";
                              else if (oIdx === picked) cls = "opt-wrong";
                            }
                            return `<button type="button" class="cexam-mcq-opt ${cls}" data-cs-k="${k}" data-cs-o="${oIdx}"><strong>(${["A", "B", "C", "D"][oIdx]})</strong> ${escapeHtml(opt)}</button>`;
                          })
                          .join("")}
                      </div>
                      ${
                        picked !== undefined
                          ? `<div class="ar-exp-box ${picked === sq.ans ? "good" : "warn"}" style="margin-top:6px;">
                              <strong>${picked === sq.ans ? "✅ Correct!" : `❌ Correct: (${["A", "B", "C", "D"][sq.ans]})`}</strong> — ${escapeHtml(sq.exp)}
                            </div>`
                          : ""
                      }
                    </div>`;
                })
                .join("")}
            </div>
          </article>`
        ).join("")}
      </div>
    `;

    body.querySelector("#arTimerBtn")?.addEventListener("click", () => {
      if (arRunning) {
        stopArTimer();
      } else {
        arRunning = true;
        arTimerId = setInterval(() => {
          arTimerSec = Math.max(0, arTimerSec - 1);
          const el = body.querySelector("#arClockPill");
          if (el) el.innerHTML = `&#9201; ${fmtMinSec(arTimerSec)}`;
          if (arTimerSec <= 0) {
            stopArTimer();
            showToast("10-Minute A–R Sprint finished!");
          }
        }, 1000);
      }
      renderArAndCase(body);
    });

    body.querySelector("#arResetBtn")?.addEventListener("click", () => {
      stopArTimer();
      arTimerSec = 600;
      arAnswers = {};
      csAnswers = {};
      renderArAndCase(body);
    });

    body.querySelectorAll("[data-ar-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        arAnswers[btn.getAttribute("data-ar-id")] = btn.getAttribute("data-ar-k");
        renderArAndCase(body);
      });
    });

    body.querySelectorAll("[data-cs-k]").forEach((btn) => {
      btn.addEventListener("click", () => {
        csAnswers[btn.getAttribute("data-cs-k")] = Number(btn.getAttribute("data-cs-o"));
        renderArAndCase(body);
      });
    });
  }

  function renderDerivationsAndGraphs(body) {
    const drill = DERIVATION_DRILLS[activeDerIdx];
    const allRight = derChecked && derOrder.every((item, idx) => item.origIdx === idx);

    body.innerHTML = `
      <div class="booster-q-card" style="margin-bottom:20px;">
        <div class="booster-q-head" style="flex-wrap:wrap;gap:8px;">
          <div>
            <span class="badge badge-teal">5-MARK DERIVATION STEP-ORDER TRAINER</span>
            <h3 style="margin:6px 0 2px;">${escapeHtml(drill.title)} (Ch ${drill.ch})</h3>
            <p style="margin:0;font-size:0.83rem;color:var(--muted);">Use the ▲ / ▼ arrows to arrange the board derivation steps in the exact logical order, then click <strong>Check Order</strong>.</p>
          </div>
          <div class="q-action-group">
            ${DERIVATION_DRILLS.map((d, i) => `<button type="button" class="v-ch-pill ${i === activeDerIdx ? "active" : ""}" data-der-pick="${i}">Ch ${d.ch}: #${i + 1}</button>`).join("")}
          </div>
        </div>

        <div class="der-steps-list">
          ${derOrder
            .map((step, i) => {
              const statusCls = derChecked ? (step.origIdx === i ? "step-right" : "step-wrong") : "";
              return `
                <div class="der-step-row ${statusCls}">
                  <span class="der-step-num">Step ${i + 1}</span>
                  <div class="der-step-txt">${escapeHtml(step.text)}</div>
                  <div class="der-step-btns">
                    <button type="button" class="btn btn-secondary btn-sm" data-der-up="${i}" ${i === 0 ? "disabled" : ""}>&#9650;</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-der-dn="${i}" ${i === derOrder.length - 1 ? "disabled" : ""}>&#9660;</button>
                  </div>
                </div>`;
            })
            .join("")}
        </div>

        <div class="q-action-group" style="margin-top:12px;">
          <button type="button" class="btn btn-primary btn-sm" id="derCheckBtn">&#9989; Check Derivation Order</button>
          <button type="button" class="btn btn-secondary btn-sm" id="derSolveBtn">&#128161; Show Official Order</button>
          <button type="button" class="btn btn-secondary btn-sm" id="derShuffleBtn">&#128260; Shuffle Again</button>
        </div>

        ${
          derChecked
            ? `<div class="ar-exp-box ${allRight ? "good" : "warn"}" style="margin-top:10px;">
                ${allRight ? "<strong>🎉 Perfect Board Sequence!</strong> Every step is in exact CBSE step-marking order." : "<strong>Almost there!</strong> Green steps are in the right position; reorder the red steps and check again."}
              </div>`
            : ""
        }
      </div>

      <h3 style="margin:18px 0 10px;">&#128200; High-Yield CBSE Board Graph Gallery (Must-Memorize Slopes &amp; Intercepts)</h3>
      <div class="graph-gallery-grid">
        ${GRAPH_GALLERY.map(
          (g) => `
          <article class="graph-card">
            <div class="booster-q-head">
              <strong>${escapeHtml(g.title)}</strong>
              <span class="badge badge-blue">Ch ${g.ch}</span>
            </div>
            <div class="theory-diag-box">${g.svg}</div>
            <div style="font-size:0.82rem;"><strong>Key Formula / Slope:</strong> ${escapeHtml(g.slope)}</div>
            <div class="theory-trap-box"><strong>Examiner Trap:</strong> ${escapeHtml(g.trap)}</div>
          </article>`
        ).join("")}
      </div>
    `;

    body.querySelectorAll("[data-der-pick]").forEach((btn) => {
      btn.addEventListener("click", () => {
        initDerivationOrder(Number(btn.getAttribute("data-der-pick")));
        renderDerivationsAndGraphs(body);
      });
    });

    body.querySelectorAll("[data-der-up]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-der-up"));
        if (i > 0) {
          [derOrder[i - 1], derOrder[i]] = [derOrder[i], derOrder[i - 1]];
          derChecked = false;
          renderDerivationsAndGraphs(body);
        }
      });
    });

    body.querySelectorAll("[data-der-dn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const i = Number(btn.getAttribute("data-der-dn"));
        if (i < derOrder.length - 1) {
          [derOrder[i + 1], derOrder[i]] = [derOrder[i], derOrder[i + 1]];
          derChecked = false;
          renderDerivationsAndGraphs(body);
        }
      });
    });

    body.querySelector("#derCheckBtn")?.addEventListener("click", () => {
      derChecked = true;
      renderDerivationsAndGraphs(body);
    });

    body.querySelector("#derSolveBtn")?.addEventListener("click", () => {
      derOrder = drill.steps.map((text, origIdx) => ({ text, origIdx }));
      derChecked = true;
      renderDerivationsAndGraphs(body);
    });

    body.querySelector("#derShuffleBtn")?.addEventListener("click", () => {
      initDerivationOrder(activeDerIdx);
      renderDerivationsAndGraphs(body);
    });
  }

  function renderPracticals(body) {
    body.innerHTML = `
      <div class="booster-bar">
        <div>
          <strong>30-Mark CBSE Practical &amp; External Viva Prep (8 Mandatory Experiments)</strong>
          <div style="font-size:0.82rem;color:var(--muted);">2 Experiments (14M) · Record (5M) · Activity (3M) · Project (3M) · Viva (5M)</div>
        </div>
        <button type="button" class="btn ${vivaQuizMode ? "btn-primary" : "btn-secondary"} btn-sm" id="vivaQuizToggleBtn">
          ${vivaQuizMode ? "&#128065; Viva Quiz Mode: ON (Click Qs to Reveal)" : "&#127919; Enable Self-Test Viva Quiz Mode"}
        </button>
      </div>

      <div class="theory-cards-grid">
        ${PRACTICAL_EXPERIMENTS.map(
          (ex) => `
          <article class="theory-card">
            <div class="theory-card-top">
              <span class="badge ${ex.sec === "Section A" ? "badge-blue" : "badge-amber"}">${escapeHtml(ex.sec)} · Exp #${ex.no}</span>
              <span class="badge badge-teal">7 Marks</span>
            </div>
            <h3 class="theory-card-title">${escapeHtml(ex.title)}</h3>
            <div class="theory-formula-box">
              <strong>Working Formula:</strong> <code>${escapeHtml(ex.formula)}</code>
            </div>
            <div style="font-size:0.83rem;color:var(--muted);">
              <strong>Key Precautions &amp; Error Prevention:</strong> ${escapeHtml(ex.precautions)}
            </div>
            <div class="viva-list">
              <strong style="font-size:0.84rem;">&#127908; Top External Examiner Viva Questions:</strong>
              ${ex.vivas
                .map(
                  (v) => `
                <details class="viva-item" ${vivaQuizMode ? "" : "open"}>
                  <summary><strong>Q:</strong> ${escapeHtml(v.q)}</summary>
                  <p><strong>Ans:</strong> ${escapeHtml(v.a)}</p>
                </details>`
                )
                .join("")}
            </div>
          </article>`
        ).join("")}
      </div>
    `;

    body.querySelector("#vivaQuizToggleBtn")?.addEventListener("click", () => {
      vivaQuizMode = !vivaQuizMode;
      renderPracticals(body);
    });
  }

  render();
}
