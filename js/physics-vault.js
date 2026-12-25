/**
 * CBSE Class XII Physics (042) — Formula, Derivation & Practical Viva Vault
 * Also powers the progressive "Formula / Hint" button on every PYQ card.
 */

export const CHAPTER_FORMULAS = {
  1: {
    name: "Electric Charges and Fields",
    formulas: [
      { label: "Coulomb's Law", eq: "F = (1 / 4πε<sub>0</sub>) · (q<sub>1</sub>q<sub>2</sub> / r<sup>2</sup>)", note: "1/4πε₀ = 9 × 10⁹ N m² C⁻²" },
      { label: "Dipole Field (Axial)", eq: "E<sub>axial</sub> = 2kp / r<sup>3</sup> (for r ≫ a)", note: "Directed along dipole moment p" },
      { label: "Dipole Field (Equatorial)", eq: "E<sub>eq</sub> = kp / r<sup>3</sup> (for r ≫ a)", note: "Directed opposite to p; E_axial = 2 E_eq" },
      { label: "Torque on Dipole", eq: "τ = p × E = pE sinθ", note: "Stable eqm at θ = 0°; unstable at 180°" },
      { label: "Gauss's Law", eq: "Φ = ∮ E · dS = q<sub>enc</sub> / ε<sub>0</sub>", note: "Infinite wire: λ/(2πε₀r); Sheet: σ/(2ε₀)" }
    ]
  },
  2: {
    name: "Electrostatic Potential and Capacitance",
    formulas: [
      { label: "Electric Potential", eq: "V = kq / r ;  E = −dV / dr", note: "Potential is scalar; inside conductor V = const" },
      { label: "Dipole Potential Energy", eq: "U = −p · E = −pE cosθ", note: "Work W = pE(cosθ₁ − cosθ₂)" },
      { label: "Parallel Plate Capacitor", eq: "C = Kε<sub>0</sub>A / d", note: "With dielectric slab t: C = ε₀A / (d − t + t/K)" },
      { label: "Stored Energy & Density", eq: "U = ½CV<sup>2</sup> = Q<sup>2</sup>/(2C) ;  u = ½ε<sub>0</sub>E<sup>2</sup>", note: "Battery disconnected → Q const; connected → V const" }
    ]
  },
  3: {
    name: "Current Electricity",
    formulas: [
      { label: "Drift Velocity & Current", eq: "I = n e A v<sub>d</sub> ;  v<sub>d</sub> = (eE / m) τ", note: "Mobility μ = v_d / E = eτ / m" },
      { label: "Resistivity & Temp.", eq: "ρ = m / (n e<sup>2</sup> τ) ;  R = R<sub>0</sub>(1 + αΔT)", note: "Metals: α > 0; Semiconductors: α < 0" },
      { label: "Cell Terminal Voltage", eq: "V = E − Ir (discharging)", note: "Parallel cells: E_eq = (E₁r₂ + E₂r₁)/(r₁ + r₂)" },
      { label: "Balanced Wheatstone", eq: "R<sub>1</sub> / R<sub>2</sub> = R<sub>3</sub> / R<sub>4</sub>", note: "No current through central galvanometer arm" }
    ]
  },
  4: {
    name: "Moving Charges and Magnetism",
    formulas: [
      { label: "Lorentz Force", eq: "F = q(E + v × B)", note: "Velocity selector: v = E / B" },
      { label: "Circular Path in B", eq: "r = mv / (qB) ;  T = 2πm / (qB)", note: "Period T is independent of speed v" },
      { label: "Biot–Savart & Loop", eq: "B<sub>centre</sub> = μ<sub>0</sub>I / (2R) ;  B<sub>wire</sub> = μ<sub>0</sub>I / (2πr)", note: "Solenoid: B = μ₀nI" },
      { label: "Force Between Wires", eq: "F / L = μ<sub>0</sub>I<sub>1</sub>I<sub>2</sub> / (2πd)", note: "Same direction → attract; opposite → repel" },
      { label: "Galvanometer Conversion", eq: "Shunt S = I<sub>g</sub>G / (I − I<sub>g</sub>) ;  R = (V/I<sub>g</sub>) − G", note: "Ammeter: low S in parallel; Voltmeter: high R in series" }
    ]
  },
  5: {
    name: "Magnetism and Matter",
    formulas: [
      { label: "Magnetic Dipole Torque", eq: "τ = m × B = mB sinθ ;  U = −mB cosθ", note: "m = NIA (A m²)" },
      { label: "Susceptibility & μ", eq: "μ<sub>r</sub> = 1 + χ ;  B = μ<sub>0</sub>(H + M)", note: "Dia: χ < 0; Para: small χ > 0; Ferro: χ ≫ 1" }
    ]
  },
  6: {
    name: "Electromagnetic Induction",
    formulas: [
      { label: "Faraday–Lenz Law", eq: "ε = −N (dΦ<sub>B</sub> / dt)", note: "Lenz's law follows conservation of energy" },
      { label: "Motional EMF", eq: "ε = B l v ;  Rotating rod: ε = ½ B ω l<sup>2</sup>", note: "Independent of rod resistance r" },
      { label: "Self & Mutual Inductance", eq: "L = μ<sub>0</sub>μ<sub>r</sub>n<sup>2</sup>Al ;  U = ½LI<sup>2</sup>", note: "AC Generator: ε = NBAω sin(ωt)" }
    ]
  },
  7: {
    name: "Alternating Current",
    formulas: [
      { label: "RMS & Reactance", eq: "I<sub>rms</sub> = I<sub>0</sub>/√2 ;  X<sub>L</sub> = ωL ;  X<sub>C</sub> = 1/(ωC)", note: "Pure L/C: average power = 0 (wattless)" },
      { label: "Series LCR Impedance", eq: "Z = √[R<sup>2</sup> + (X<sub>L</sub> − X<sub>C</sub>)<sup>2</sup>]", note: "Resonance: ω₀ = 1/√(LC), Z_min = R, cosφ = 1" },
      { label: "Power & Transformer", eq: "P = V<sub>rms</sub>I<sub>rms</sub> cosφ ;  V<sub>s</sub>/V<sub>p</sub> = N<sub>s</sub>/N<sub>p</sub> = I<sub>p</sub>/I<sub>s</sub>", note: "Ideal transformer: P_in = P_out" }
    ]
  },
  8: {
    name: "Electromagnetic Waves",
    formulas: [
      { label: "Displacement Current", eq: "I<sub>d</sub> = ε<sub>0</sub> (dΦ<sub>E</sub> / dt)", note: "Continuous with conduction current in capacitor" },
      { label: "EM Wave Relations", eq: "c = 1/√(μ<sub>0</sub>ε<sub>0</sub>) = E<sub>0</sub> / B<sub>0</sub> = νλ", note: "Transverse: E ⊥ B ⊥ propagation; momentum p = U/c" }
    ]
  },
  9: {
    name: "Ray Optics and Optical Instruments",
    formulas: [
      { label: "Mirror & Lens Formulas", eq: "1/f = 1/v + 1/u (Mirror) ;  1/f = 1/v − 1/u (Lens)", note: "New Cartesian sign convention: incident light +x" },
      { label: "TIR & Critical Angle", eq: "sin i<sub>c</sub> = 1 / n<sub>21</sub>", note: "Requires denser → rarer medium and i > i_c" },
      { label: "Lens Maker's Formula", eq: "1/f = (n<sub>2</sub>/n<sub>1</sub> − 1)(1/R<sub>1</sub> − 1/R<sub>2</sub>)", note: "Contact lenses: P = P₁ + P₂" },
      { label: "Prism Formula", eq: "n = sin[(A + D<sub>m</sub>)/2] / sin(A/2)", note: "At minimum deviation: i = e, r₁ = r₂ = A/2" },
      { label: "Microscope & Telescope", eq: "M<sub>tel</sub> = f<sub>o</sub> / f<sub>e</sub> ;  L = f<sub>o</sub> + f<sub>e</sub> (normal adj.)", note: "Compound microscope: M = (L/f_o)(D/f_e)" }
    ]
  },
  10: {
    name: "Wave Optics",
    formulas: [
      { label: "Interference Intensity", eq: "I = I<sub>1</sub> + I<sub>2</sub> + 2√(I<sub>1</sub>I<sub>2</sub>) cosφ", note: "Equal sources: I = 4I₀ cos²(φ/2)" },
      { label: "YDSE Fringe Width", eq: "β = λD / d", note: "Bright: Δx = nλ; Dark: Δx = (2n−1)λ/2" },
      { label: "Single-Slit Diffraction", eq: "a sinθ = nλ (minima) ;  Central width = 2λD / a", note: "Central max is twice as wide as secondary maxima" }
    ]
  },
  11: {
    name: "Dual Nature of Radiation and Matter",
    formulas: [
      { label: "Einstein Photoelectric Eq.", eq: "K<sub>max</sub> = eV<sub>0</sub> = hν − φ<sub>0</sub>", note: "Slope of V₀ vs ν is h/e (independent of metal)" },
      { label: "de Broglie Wavelength", eq: "λ = h / p = h / √(2mK) = 1.227 / √V nm (e<sup>−</sup>)", note: "Independent of charge sign if same m, K" }
    ]
  },
  12: {
    name: "Atoms",
    formulas: [
      { label: "Bohr Radius & Energy", eq: "r<sub>n</sub> = 0.529 n<sup>2</sup> Å ;  E<sub>n</sub> = −13.6 / n<sup>2</sup> eV", note: "K = −E, U = 2E; Angular momentum L = nh/(2π)" },
      { label: "Hydrogen Spectrum", eq: "1/λ = R (1/n<sub>1</sub><sup>2</sup> − 1/n<sub>2</sub><sup>2</sup>)", note: "Lyman (UV, n₁=1), Balmer (Vis, n₁=2), Paschen (IR, n₁=3)" }
    ]
  },
  13: {
    name: "Nuclei",
    formulas: [
      { label: "Nuclear Radius & Density", eq: "R = R<sub>0</sub> A<sup>1/3</sup> (R<sub>0</sub> ≈ 1.2 fm)", note: "Nuclear density is independent of mass number A" },
      { label: "Mass Defect & Binding Energy", eq: "Δm = [Zm<sub>p</sub> + (A−Z)m<sub>n</sub>] − M ;  BE = Δm × 931.5 MeV", note: "Peak BE/A ≈ 8.75 MeV near ⁵⁶Fe" }
    ]
  },
  14: {
    name: "Semiconductor Electronics",
    formulas: [
      { label: "Carrier Concentration", eq: "n<sub>e</sub> · n<sub>h</sub> = n<sub>i</sub><sup>2</sup>", note: "n-type: pentavalent (P, As); p-type: trivalent (B, Al)" },
      { label: "Rectifier Frequencies", eq: "Half-wave: f<sub>out</sub> = f<sub>in</sub> ;  Full-wave: f<sub>out</sub> = 2 f<sub>in</sub>", note: "Si knee ≈ 0.7 V, Ge knee ≈ 0.3 V" }
    ]
  }
};

export const TOP_DERIVATIONS = [
  { ch: 1, title: "Electric Field on Equatorial & Axial Plane of a Dipole", freq: "5M · Asked 4 times (2023–2026)", steps: "Resolve E₊ and E₋ along & perpendicular to dipole axis → perpendicular components cancel → E_eq = kp / (r² + a²)^(3/2) → apply r ≫ a." },
  { ch: 1, title: "Gauss's Law Applications (Infinite Wire, Plane Sheet, Shell)", freq: "3M/5M · Asked every year", steps: "Choose symmetric Gaussian surface → show E ∥ dS or E ⊥ dS → equate Φ = EA to q_enc / ε₀." },
  { ch: 2, title: "Capacitance of Parallel Plate Capacitor with Dielectric Slab", freq: "3M/5M · High Priority", steps: "Find V = E₀(d − t) + (E₀/K)t with E₀ = σ/ε₀ → substitute in C = Q/V → special case t = d gives C = KC₀." },
  { ch: 3, title: "Drift Velocity Relation I = n e A v_d & Ohm's Law Proof", freq: "3M/5M · Core Board Question", steps: "Charge in length v_d Δt is Δq = n e A v_d Δt → substitute v_d = (eE/m)τ → obtain ρ = m/(ne²τ)." },
  { ch: 4, title: "Torque on Current Loop & Moving Coil Galvanometer", freq: "5M · Asked 3 times", steps: "Force F = IlB on vertical arms forms couple τ = NBIA sinθ → radial field makes θ = 90° → kφ = NBIA." },
  { ch: 6, title: "AC Generator Principle, Diagram & Instantaneous EMF", freq: "5M · Very High Priority", steps: "Magnetic flux Φ = NBA cos(ωt) → differentiate via Faraday's law ε = −dΦ/dt = NBAω sin(ωt)." },
  { ch: 7, title: "Series LCR Phasor Diagram, Impedance Z & Resonance ω₀", freq: "5M · Asked every year", steps: "Draw I along x-axis, V_L up, V_C down → Pythagoras gives V = I√[R² + (X_L − X_C)²] → set X_L = X_C for ω₀ = 1/√(LC)." },
  { ch: 9, title: "Lens Maker's Formula & Prism Minimum Deviation Formula", freq: "5M · Highest Weightage Ch 9", steps: "Apply spherical refraction n₂/v − n₁/u = (n₂−n₁)/R at both surfaces and add; for prism use A = r₁+r₂ and δ = i+e−A." },
  { ch: 9, title: "Astronomical Telescope & Compound Microscope Magnification", freq: "3M/5M · Asked 4 times", steps: "Draw neat ray diagram with arrows → M = β/α ≈ tanβ / tanα → substitute focal lengths for normal adjustment & D." },
  { ch: 10, title: "Huygens' Principle Verification of Reflection & Snell's Law", freq: "3M · Board Classic", steps: "Construct incident & refracted wavefronts → equate travel times AB/v₁ = CD/v₂ → prove sin i / sin r = v₁/v₂ = n₂/n₁." },
  { ch: 14, title: "Full-Wave Center-Tap Rectifier Circuit & Waveforms", freq: "3M · Asked 3 times", steps: "Show D₁ conducts in +ve half-cycle and D₂ in −ve half-cycle → unidirectional current through R_L → draw input/output waves." }
];

export const PRACTICAL_VIVA = [
  {
    exp: "1. Ohm's Law & Resistivity of a Wire (V–I Graph)",
    apparatus: "Ammeter, Voltmeter, Rheostat, Battery Eliminator, Resistance Wire",
    viva: [
      "Q: Why should current be passed only for a short time? A: Prolonged current heats the wire, increasing resistance (R ∝ T) and violating Ohm's law.",
      "Q: What does the slope of I vs V graph give? A: Reciprocal of resistance (1/R = conductance)."
    ]
  },
  {
    exp: "2. Meter Bridge (Unknown Resistance & Series/Parallel)",
    apparatus: "Meter Bridge (Constantan/Manganin wire), Resistance Box, Galvanometer, Jockey",
    viva: [
      "Q: Why is the balance point preferred near 50 cm? A: Minimizes percentage error in measuring l and (100 − l) and reduces end-correction error.",
      "Q: Why use Manganin/Constantan wire? A: High resistivity and very low temperature coefficient of resistance (α)."
    ]
  },
  {
    exp: "3. Galvanometer Figure of Merit (Half-Deflection Method)",
    apparatus: "Weston Galvanometer, High Resistance Box (R), Shunt Box (S), Cell",
    viva: [
      "Q: Why must R be very large compared to G? A: So total circuit current stays nearly constant when shunt S is connected in parallel.",
      "Q: Formula for figure of merit k? A: k = E / [(R + G)θ] in A/div."
    ]
  },
  {
    exp: "4. Focal Length of Convex Lens (u–v & 1/u–1/v Graph)",
    apparatus: "Optical Bench, Convex Lens, Two Needles, Knitting Needle",
    viva: [
      "Q: What is parallax error and how is it removed? A: Apparent shift between image and needle; removed when tip-to-tip moves together on moving the eye.",
      "Q: Minimum distance between real object and real image? A: 4f (when u = v = 2f)."
    ]
  },
  {
    exp: "5. Angle of Minimum Deviation (δ vs i) for Glass Prism",
    apparatus: "Drawing Board, Equilateral Glass Prism, Optical Pins, Protractor",
    viva: [
      "Q: Condition for minimum deviation? A: i = e, r₁ = r₂ = A/2, and ray inside prism is parallel to base BC.",
      "Q: Which colour deviates most? A: Violet (shortest λ → highest refractive index n)."
    ]
  },
  {
    exp: "6. p–n Junction Diode V–I Characteristics (Forward & Reverse)",
    apparatus: "Si/Ge Diode, mA meter (forward), μA meter (reverse), Variable DC Supply",
    viva: [
      "Q: Why is current in mA in forward bias but μA in reverse bias? A: Forward bias conducts via majority carriers (low resistance); reverse bias only via minority carriers.",
      "Q: Typical knee/threshold voltage? A: ~0.7 V for Silicon and ~0.3 V for Germanium."
    ]
  }
];

export function getQuestionHint(q) {
  const ch = CHAPTER_FORMULAS[q.chapter_no];
  const qLower = `${q.question_text || ""} ${q.topic || ""}`.toLowerCase();

  // Match the most relevant formula from the chapter
  let matched = [];
  if (ch) {
    matched = ch.formulas.filter((f) => {
      const tokens = f.label.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
      return tokens.some((t) => qLower.includes(t));
    });
    if (!matched.length) matched = ch.formulas.slice(0, 2);
  }

  // Extract a brief non-spoiler first step from marking scheme (without giving away final MCQ letter)
  let msTip = "";
  const rawMs = (q.marking_scheme || "").trim();
  if (Number(q.marks) > 1 && rawMs.length > 20) {
    const firstSentence = rawMs.split(/(?:\.\s|\n|;)/)[0].trim();
    if (firstSentence.length > 10 && firstSentence.length < 150) {
      msTip = firstSentence;
    }
  }

  return {
    chapterName: ch ? ch.name : q.chapter_name,
    formulas: matched.slice(0, 2),
    tip: msTip
  };
}
