/**
 * CBSE Class XII Physics (042) — Ultimate Colourful Formula, Derivation & Practical Viva Vault (v5.1)
 * 98+ Board-Essential Formulas across all 14 NCERT Chapters with:
 *  - Unit/Chapter vibrant colour themes
 *  - Variables & SI units
 *  - "When to Use / Board Exam Tip"
 *  - Smart keyword-based bidirectional linking to the 284 verified PYQs
 */

export const CHAPTER_FORMULAS = {
  1: {
    name: "Electric Charges and Fields",
    unit: "Unit I · Electrostatics",
    theme: "theme-indigo",
    accent: "#4f46e5",
    formulas: [
      {
        id: "ch1_quantization",
        label: "Quantization of Charge",
        eq: "q = ± n e",
        units: "e = 1.6 × 10⁻¹⁹ C; n = integer",
        whenToUse: "Use to find number of electrons transferred; remember charge is conserved & invariant with speed.",
        keywords: ["quantization", "electron", "charge", "transferred", "coulomb"]
      },
      {
        id: "ch1_coulomb",
        label: "Coulomb's Law (Vacuum & Medium)",
        eq: "F = (1 / 4πε<sub>0</sub>K) · (q<sub>1</sub>q<sub>2</sub> / r<sup>2</sup>)",
        units: "1/(4πε₀) = 9 × 10⁹ N m² C⁻²; K = εᵣ",
        whenToUse: "Central force between point charges; in a dielectric medium K, force drops by factor K.",
        keywords: ["coulomb", "1/r", "point charge", "force", "equilibrium", "midway", "repulsive", "attractive"]
      },
      {
        id: "ch1_field",
        label: "Electric Field & Superposition",
        eq: "E = F / q<sub>0</sub> = kq / r<sup>2</sup> r̂",
        units: "SI Unit: N C⁻¹ or V m⁻¹ (Vector)",
        whenToUse: "Find net field at a point by vector addition; field lines never intersect and start on +q.",
        keywords: ["electric field", "field line", "intensity", "superposition", "equilateral", "null point"]
      },
      {
        id: "ch1_dipole_axial",
        label: "Electric Dipole Field (Axial & Equatorial)",
        eq: "E<sub>axial</sub> = 2kp / r<sup>3</sup> ;  E<sub>eq</sub> = kp / r<sup>3</sup>",
        units: "p = q · 2a (C m); valid for r ≫ a",
        whenToUse: "Always remember E_axial = 2 E_eq; axial is along p, equatorial is antiparallel to p.",
        keywords: ["dipole", "axial", "equatorial", "dipole moment"]
      },
      {
        id: "ch1_torque",
        label: "Torque on Electric Dipole in Uniform E",
        eq: "τ = p × E = pE sinθ",
        units: "SI Unit: N m; Net force F = 0 in uniform E",
        whenToUse: "θ = 0° is stable equilibrium, θ = 180° is unstable equilibrium; max torque at θ = 90°.",
        keywords: ["torque", "dipole", "uniform electric field", "equilibrium", "stable"]
      },
      {
        id: "ch1_gauss",
        label: "Gauss's Law & Electric Flux",
        eq: "Φ = ∮ E · dS = q<sub>enc</sub> / ε<sub>0</sub>",
        units: "Φ in N m² C⁻¹; ε₀ = 8.854 × 10⁻¹² C² N⁻¹ m⁻²",
        whenToUse: "Flux depends ONLY on enclosed charge, never on shape/size of Gaussian surface or external charges.",
        keywords: ["gauss", "flux", "enclosed", "gaussian", "cube", "sphere", "cylinder"]
      },
      {
        id: "ch1_gauss_apps",
        label: "Gauss's Law Fields (Wire, Sheet, Shell)",
        eq: "E<sub>wire</sub> = λ/(2πε<sub>0</sub>r) ;  E<sub>sheet</sub> = σ/(2ε<sub>0</sub>)",
        units: "λ (C m⁻¹), σ (C m⁻²); Inside hollow shell: E = 0",
        whenToUse: "Plane sheet field is independent of distance r; outside spherical shell behaves like point charge at centre.",
        keywords: ["infinite", "wire", "sheet", "shell", "hollow", "linear charge", "surface charge"]
      }
    ]
  },
  2: {
    name: "Electrostatic Potential and Capacitance",
    unit: "Unit I · Electrostatics",
    theme: "theme-cyan",
    accent: "#0891b2",
    formulas: [
      {
        id: "ch2_potential",
        label: "Electric Potential & Potential Gradient",
        eq: "V = W / q<sub>0</sub> = kq / r ;  E = − dV / dr",
        units: "SI Unit: Volt (J C⁻¹); Scalar quantity",
        whenToUse: "Electric field always points toward decreasing potential; equipotential surfaces are perpendicular to E.",
        keywords: ["potential", "equipotential", "work done", "gradient", "volt"]
      },
      {
        id: "ch2_dipole_v",
        label: "Dipole Potential & Potential Energy",
        eq: "V = kp cosθ / r<sup>2</sup> ;  U = −pE cosθ",
        units: "W = pE(cosθ₁ − cosθ₂) in Joules",
        whenToUse: "Potential on equatorial plane (θ = 90°) is ZERO even though E ≠ 0 — frequent CBSE MCQ trap!",
        keywords: ["dipole", "potential energy", "equatorial", "work", "rotate"]
      },
      {
        id: "ch2_system_u",
        label: "Electrostatic Potential Energy of Charges",
        eq: "U = k q<sub>1</sub>q<sub>2</sub> / r<sub>12</sub>",
        units: "Include algebraic signs of q₁, q₂",
        whenToUse: "Sum over all unique pairs; for 3 charges there are 3 pairs (q₁q₂, q₂q₃, q₁q₃).",
        keywords: ["potential energy", "system of charges", "triangle", "assembly", "work"]
      },
      {
        id: "ch2_cap_parallel",
        label: "Parallel Plate Capacitor & Dielectric Slab",
        eq: "C = Kε<sub>0</sub>A / d ;  C<sub>slab</sub> = ε<sub>0</sub>A / (d − t + t/K)",
        units: "SI Unit: Farad (F = C V⁻¹); t = slab thickness",
        whenToUse: "If metal slab (K = ∞) is inserted, C = ε₀A / (d − t). Increasing A or K increases C.",
        keywords: ["capacitor", "parallel plate", "dielectric", "slab", "capacitance", "plate"]
      },
      {
        id: "ch2_cap_combo",
        label: "Series & Parallel Capacitor Combinations",
        eq: "1/C<sub>s</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> ;  C<sub>p</sub> = C<sub>1</sub> + C<sub>2</sub>",
        units: "Series: same Q; Parallel: same V",
        whenToUse: "Opposite of resistor rules! In series V divides inversely as C; in parallel Q divides directly as C.",
        keywords: ["series", "parallel", "equivalent capacitance", "network", "combination"]
      },
      {
        id: "ch2_cap_energy",
        label: "Energy Stored & Energy Density in Capacitor",
        eq: "U = ½CV<sup>2</sup> = Q<sup>2</sup>/(2C) ;  u = ½ε<sub>0</sub>E<sup>2</sup>",
        units: "u = Energy per unit volume (J m⁻³)",
        whenToUse: "Battery disconnected → Q stays constant (use Q²/2C). Battery connected → V stays constant (use ½CV²).",
        keywords: ["energy stored", "energy density", "battery disconnected", "battery connected", "electrostatic energy"]
      },
      {
        id: "ch2_common_v",
        label: "Common Potential & Energy Loss on Sharing",
        eq: "V<sub>c</sub> = (C<sub>1</sub>V<sub>1</sub> + C<sub>2</sub>V<sub>2</sub>)/(C<sub>1</sub> + C<sub>2</sub>)",
        units: "ΔU = ½ [C₁C₂/(C₁+C₂)](V₁ − V₂)²",
        whenToUse: "Use when two charged capacitors are connected together; lost energy appears as heat/spark.",
        keywords: ["common potential", "sharing", "loss of energy", "connected together", "uncharged capacitor"]
      }
    ]
  },
  3: {
    name: "Current Electricity",
    unit: "Unit II · Current Electricity",
    theme: "theme-emerald",
    accent: "#059669",
    formulas: [
      {
        id: "ch3_drift",
        label: "Drift Velocity, Current & Mobility",
        eq: "I = n e A v<sub>d</sub> ;  v<sub>d</sub> = (eE / m) τ ;  μ = v<sub>d</sub> / E",
        units: "n = electron density (m⁻³); τ = relaxation time (s)",
        whenToUse: "In a non-uniform cross-section wire carrying steady I, v_d ∝ 1/A while current I stays constant.",
        keywords: ["drift velocity", "relaxation time", "mobility", "current density", "free electron"]
      },
      {
        id: "ch3_resistivity",
        label: "Resistivity & Temperature Dependence",
        eq: "ρ = m / (n e<sup>2</sup> τ) ;  R = R<sub>0</sub>(1 + αΔT)",
        units: "ρ in Ω m; α in °C⁻¹ or K⁻¹",
        whenToUse: "Metals: τ drops with T so α > 0. Semiconductors: n rises exponentially with T so α < 0. Manganin: α ≈ 0.",
        keywords: ["resistivity", "temperature", "conductivity", "relaxation", "semiconductor", "manganin", "nichrome"]
      },
      {
        id: "ch3_stretch",
        label: "Stretching a Wire (Constant Volume)",
        eq: "R = ρ l / A  ⇒  R ∝ l<sup>2</sup> ∝ 1 / r<sup>4</sup>",
        units: "Volume V = A · l stays constant during stretching",
        whenToUse: "If wire length is stretched to n times, new resistance becomes n²R (classic 1M–2M numerical).",
        keywords: ["stretched", "wire", "resistance", "length", "radius", "diameter"]
      },
      {
        id: "ch3_cell",
        label: "EMF, Terminal Voltage & Internal Resistance",
        eq: "V = E − I r (discharging) ;  V = E + I r (charging)",
        units: "r = R(E/V − 1); Open circuit (I=0): V = E",
        whenToUse: "Slope of V vs I graph gives −r, and y-intercept gives EMF E. Very frequent CBSE graph question!",
        keywords: ["emf", "internal resistance", "terminal", "cell", "battery", "v-i graph"]
      },
      {
        id: "ch3_cells_combo",
        label: "Cells in Parallel & Series",
        eq: "E<sub>eq</sub> = (E<sub>1</sub>r<sub>2</sub> + E<sub>2</sub>r<sub>1</sub>)/(r<sub>1</sub> + r<sub>2</sub>) ;  r<sub>eq</sub> = r<sub>1</sub>r<sub>2</sub>/(r<sub>1</sub>+r<sub>2</sub>)",
        units: "Series: E_eq = E₁ + E₂, r_eq = r₁ + r₂",
        whenToUse: "Watch cell polarity! If one cell opposes the other, use a minus sign in numerator.",
        keywords: ["cells in parallel", "cells in series", "equivalent emf", "two cells"]
      },
      {
        id: "ch3_kirchhoff",
        label: "Kirchhoff's Laws (KCL & KVL)",
        eq: "Σ I = 0 (Junction) ;  Σ ΔV = 0 (Closed Loop)",
        units: "KCL → Conservation of Charge; KVL → Conservation of Energy",
        whenToUse: "Use for multi-loop circuits with multiple batteries; label branch currents clearly before writing loops.",
        keywords: ["kirchhoff", "loop", "junction", "branch", "circuit", "potential difference"]
      },
      {
        id: "ch3_wheatstone",
        label: "Balanced Wheatstone Bridge",
        eq: "R<sub>1</sub> / R<sub>2</sub> = R<sub>3</sub> / R<sub>4</sub>  (when I<sub>g</sub> = 0)",
        units: "Null deflection in central galvanometer",
        whenToUse: "Always check if R₁/R₂ = R₃/R₄ in 5-resistor diamond networks—if balanced, remove the middle resistor!",
        keywords: ["wheatstone", "bridge", "galvanometer", "balanced", "null"]
      }
    ]
  },
  4: {
    name: "Moving Charges and Magnetism",
    unit: "Unit III · Magnetic Effects of Current",
    theme: "theme-violet",
    accent: "#7c3aed",
    formulas: [
      {
        id: "ch4_lorentz",
        label: "Lorentz Force & Velocity Selector",
        eq: "F = q(E + v × B) ;  v = E / B",
        units: "B in Tesla (T = N A⁻¹ m⁻¹); Magnetic force does ZERO work",
        whenToUse: "Crossed E and B fields pass particles undeflected when qE = qvB, independent of mass or charge.",
        keywords: ["lorentz", "velocity selector", "crossed", "undeflected", "magnetic force"]
      },
      {
        id: "ch4_cyclotron",
        label: "Circular & Helical Path in Magnetic Field",
        eq: "r = mv / (qB) ;  T = 2πm / (qB) ;  Pitch = v<sub>∥</sub> T",
        units: "Frequency f = qB / (2πm) is independent of speed v",
        whenToUse: "Compare proton, deuteron, α-particle radii using r = √(2mK)/(qB) for same K or same accelerating V.",
        keywords: ["circular", "radius", "helical", "pitch", "proton", "alpha", "deuteron", "time period", "cyclotron"]
      },
      {
        id: "ch4_biot_savart",
        label: "Biot–Savart Law & Circular Loop Field",
        eq: "dB = (μ<sub>0</sub>/4π)(I dl × r̂)/r<sup>2</sup> ;  B<sub>centre</sub> = μ<sub>0</sub>NI / (2R)",
        units: "μ₀/4π = 10⁻⁷ T m A⁻¹; Axial: μ₀NIR²/[2(R²+x²)^(3/2)]",
        whenToUse: "Use Right-Hand Thumb Rule for direction; for a semicircular arc, multiply full-loop B by ½.",
        keywords: ["biot", "savart", "circular loop", "coil", "centre", "axial", "arc"]
      },
      {
        id: "ch4_ampere",
        label: "Ampere's Circuital Law & Solenoid",
        eq: "∮ B · dl = μ<sub>0</sub> I<sub>enc</sub> ;  B<sub>wire</sub> = μ<sub>0</sub>I/(2πr) ;  B<sub>sol</sub> = μ<sub>0</sub>nI",
        units: "n = N / L (turns per unit length in m⁻¹)",
        whenToUse: "Inside a long solenoid B is uniform and independent of radius; outside ideal solenoid B = 0.",
        keywords: ["ampere", "solenoid", "straight wire", "long wire", "infinite wire", "toroid"]
      },
      {
        id: "ch4_parallel_wires",
        label: "Force Between Two Parallel Current Wires",
        eq: "F / L = μ<sub>0</sub> I<sub>1</sub> I<sub>2</sub> / (2π d)",
        units: "SI Unit: N m⁻¹ (Defines 1 Ampere)",
        whenToUse: "Parallel currents ATTRACT; antiparallel currents REPEL (opposite of electric charges!).",
        keywords: ["parallel", "two wires", "force per unit length", "attract", "repel", "ampere"]
      },
      {
        id: "ch4_torque_coil",
        label: "Torque on Current Loop & Magnetic Moment",
        eq: "τ = N B I A sinθ = m × B ;  m = N I A",
        units: "m in A m² or J T⁻¹; θ is angle between area vector & B",
        whenToUse: "For an orbiting electron: μ = evr/2; radial field in MCG keeps plane parallel to B so sinθ = 1.",
        keywords: ["torque", "current loop", "magnetic moment", "dipole", "electron", "orbit"]
      },
      {
        id: "ch4_mcg",
        label: "Galvanometer Conversion (Ammeter & Voltmeter)",
        eq: "S = I<sub>g</sub> G / (I − I<sub>g</sub>) ;  R = (V / I<sub>g</sub>) − G",
        units: "Current sensitivity I_s = NBA/k; Voltage sensitivity V_s = NBA/(kR)",
        whenToUse: "Ammeter: LOW shunt S in parallel. Voltmeter: HIGH resistance R in series. Doubling N doubles I_s but V_s stays same if R doubles.",
        keywords: ["galvanometer", "ammeter", "voltmeter", "shunt", "sensitivity", "conversion"]
      }
    ]
  },
  5: {
    name: "Magnetism and Matter",
    unit: "Unit III · Magnetism",
    theme: "theme-fuchsia",
    accent: "#c026d3",
    formulas: [
      {
        id: "ch5_bar_magnet",
        label: "Bar Magnet Torque & Potential Energy",
        eq: "τ = m B sinθ ;  U = −m B cosθ ;  W = mB(cosθ<sub>1</sub> − cosθ<sub>2</sub>)",
        units: "m = q_m · 2l (A m²); Analogous to electric dipole",
        whenToUse: "Stable equilibrium at θ = 0° (U = −mB); unstable at θ = 180° (U = +mB).",
        keywords: ["bar magnet", "magnetic dipole", "torque", "potential energy", "oscillation"]
      },
      {
        id: "ch5_gauss_mag",
        label: "Gauss's Law in Magnetism",
        eq: "Φ<sub>B</sub> = ∮ B · dS = 0",
        units: "Net magnetic flux through any closed surface is always zero",
        whenToUse: "Directly proves isolated magnetic monopoles do not exist and magnetic field lines form closed loops.",
        keywords: ["gauss", "monopole", "closed loop", "magnetic flux"]
      },
      {
        id: "ch5_magnetisation",
        label: "Susceptibility, Permeability & Magnetisation",
        eq: "M = m<sub>net</sub> / V ;  χ = M / H ;  μ<sub>r</sub> = 1 + χ",
        units: "B = μ₀(H + M) = μ₀(1 + χ)H; χ is dimensionless",
        whenToUse: "Compare Dia (−1 ≤ χ < 0), Para (small +χ, χ ∝ 1/T), and Ferro (χ ≫ 1, domains).",
        keywords: ["susceptibility", "permeability", "diamagnetic", "paramagnetic", "ferromagnetic", "magnetisation"]
      },
      {
        id: "ch5_curie",
        label: "Curie's Law & Magnetic Materials",
        eq: "χ<sub>para</sub> = C / T",
        units: "Diamagnetic χ is independent of temperature T",
        whenToUse: "Diamagnets are weakly repelled (field lines expelled); Paramagnets weakly attracted; Ferromagnets strongly attracted.",
        keywords: ["curie", "diamagnetic", "paramagnetic", "ferromagnetic", "temperature", "field lines"]
      }
    ]
  },
  6: {
    name: "Electromagnetic Induction",
    unit: "Unit IV · EMI & AC",
    theme: "theme-amber",
    accent: "#d97706",
    formulas: [
      {
        id: "ch6_faraday",
        label: "Faraday's Law & Lenz's Law",
        eq: "ε = − N (dΦ<sub>B</sub> / dt) ;  Φ<sub>B</sub> = B A cosθ",
        units: "Φ_B in Weber (Wb = T m²); Induced charge q = ΔΦ / R",
        whenToUse: "Lenz's law obeys conservation of energy. Notice induced charge q = NΔΦ/R is independent of time taken!",
        keywords: ["faraday", "lenz", "induced emf", "flux", "induced current", "conservation of energy"]
      },
      {
        id: "ch6_motional",
        label: "Motional EMF (Translating & Rotating Rod)",
        eq: "ε = B l v ;  ε<sub>rot</sub> = ½ B ω l<sup>2</sup>",
        units: "Force to keep rod moving: F = B²l²v / R; Power P = B²l²v² / R",
        whenToUse: "Use ε = Blv when B, l, v are mutually perpendicular; for a spoked wheel/rod rotating about one end use ½Bωl².",
        keywords: ["motional", "rod", "rotating", "rail", "moving conductor", "spoke", "wheel"]
      },
      {
        id: "ch6_self_inductance",
        label: "Self-Inductance & Solenoid Inductance",
        eq: "Φ = L I ;  ε = − L (dI / dt) ;  L = μ<sub>0</sub> μ<sub>r</sub> n<sup>2</sup> A l",
        units: "SI Unit: Henry (H = Wb A⁻¹ = V s A⁻¹)",
        whenToUse: "L depends ONLY on geometry and core material μᵣ, never on current I.",
        keywords: ["self inductance", "self-inductance", "henry", "solenoid", "inductor", "back emf"]
      },
      {
        id: "ch6_mutual",
        label: "Mutual Inductance of Coaxial Solenoids",
        eq: "M<sub>12</sub> = M<sub>21</sub> = μ<sub>0</sub> μ<sub>r</sub> n<sub>1</sub> n<sub>2</sub> A<sub>inner</sub> l",
        units: "ε₂ = −M (dI₁/dt); Always use smaller (inner) area A_inner!",
        whenToUse: "Classic 3M/5M derivation! Remember M depends on orientation, spacing, and inner cross-sectional area.",
        keywords: ["mutual inductance", "mutual", "coaxial", "two coils", "two solenoids"]
      },
      {
        id: "ch6_energy_ind",
        label: "Magnetic Energy Stored in Inductor",
        eq: "U = ½ L I<sup>2</sup> ;  u<sub>B</sub> = B<sup>2</sup> / (2μ<sub>0</sub>)",
        units: "U in Joules; u_B in J m⁻³",
        whenToUse: "Work done against back EMF is stored as magnetic field energy inside the solenoid.",
        keywords: ["energy stored", "magnetic energy", "inductor", "energy density"]
      },
      {
        id: "ch6_ac_gen",
        label: "AC Generator Instantaneous & Peak EMF",
        eq: "ε = N B A ω sin(ωt) = ε<sub>0</sub> sin(2πft)",
        units: "Peak EMF ε₀ = NBAω; ω = 2πf",
        whenToUse: "Flux is maximum when plane is perpendicular to B, while EMF is maximum when plane is parallel to B.",
        keywords: ["generator", "ac generator", "armature", "slip rings", "peak emf", "rotating coil"]
      }
    ]
  },
  7: {
    name: "Alternating Current",
    unit: "Unit IV · EMI & AC",
    theme: "theme-orange",
    accent: "#ea580c",
    formulas: [
      {
        id: "ch7_rms",
        label: "RMS & Peak AC Values",
        eq: "V<sub>rms</sub> = V<sub>0</sub> / √2 ;  I<sub>rms</sub> = I<sub>0</sub> / √2",
        units: "1/√2 ≈ 0.707; Household 220 V AC has peak V₀ ≈ 311 V",
        whenToUse: "All AC ammeters/voltmeters read RMS values unless stated 'peak' or given as V = V₀ sin(ωt).",
        keywords: ["rms", "peak", "virtual", "220 v", "sin", "alternating"]
      },
      {
        id: "ch7_reactance",
        label: "Inductive & Capacitive Reactance",
        eq: "X<sub>L</sub> = ωL = 2πfL ;  X<sub>C</sub> = 1 / (ωC) = 1 / (2πfC)",
        units: "SI Unit: Ohm (Ω); DC (f=0): X_L = 0, X_C = ∞",
        whenToUse: "Inductor blocks high-f AC & passes DC; Capacitor blocks DC & passes high-f AC.",
        keywords: ["reactance", "inductive", "capacitive", "frequency", "pure inductor", "pure capacitor"]
      },
      {
        id: "ch7_lcr",
        label: "Series LCR Impedance & Phase Angle",
        eq: "Z = √[R<sup>2</sup> + (X<sub>L</sub> − X<sub>C</sub>)<sup>2</sup>] ;  tanφ = (X<sub>L</sub> − X<sub>C</sub>) / R",
        units: "V = √[V_R² + (V_L − V_C)²] (Phasor sum, NOT algebraic sum!)",
        whenToUse: "If X_L > X_C, voltage leads current (inductive). If X_C > X_L, current leads voltage (capacitive).",
        keywords: ["lcr", "impedance", "phasor", "phase angle", "series lcr", "voltage across"]
      },
      {
        id: "ch7_resonance",
        label: "Series LCR Resonance Condition",
        eq: "X<sub>L</sub> = X<sub>C</sub>  ⇒  ω<sub>0</sub> = 1 / √(LC) ;  f<sub>0</sub> = 1 / [2π√(LC)]",
        units: "At resonance: Z_min = R, I_max = V/R, φ = 0°, cosφ = 1",
        whenToUse: "Resonance occurs ONLY when both L and C are present; power factor becomes unity (max power).",
        keywords: ["resonance", "resonant", "maximum current", "minimum impedance", "tuning"]
      },
      {
        id: "ch7_power",
        label: "Average Power & Power Factor",
        eq: "P<sub>avg</sub> = V<sub>rms</sub> I<sub>rms</sub> cosφ ;  cosφ = R / Z",
        units: "SI Unit: Watt (W); Pure L or C: φ = 90° ⇒ P_avg = 0 (Wattless)",
        whenToUse: "Even if current flows in a pure inductor/capacitor, average power consumed over a full cycle is ZERO.",
        keywords: ["power", "power factor", "wattless", "average power", "dissipated"]
      },
      {
        id: "ch7_transformer",
        label: "Transformer Ratio & Efficiency",
        eq: "V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> = I<sub>p</sub> / I<sub>s</sub> ;  η = P<sub>out</sub> / P<sub>in</sub>",
        units: "Step-up: N_s > N_p (V_s > V_p, I_s < I_p); Works ONLY on AC",
        whenToUse: "Know the 4 energy losses: flux leakage, copper (I²R) loss, eddy current (laminated core), hysteresis (soft iron).",
        keywords: ["transformer", "step-up", "step-down", "primary", "secondary", "eddy", "hysteresis", "turns"]
      }
    ]
  },
  8: {
    name: "Electromagnetic Waves",
    unit: "Unit V · EM Waves",
    theme: "theme-teal",
    accent: "#0d9488",
    formulas: [
      {
        id: "ch8_disp_current",
        label: "Maxwell's Displacement Current",
        eq: "I<sub>d</sub> = ε<sub>0</sub> (dΦ<sub>E</sub> / dt) = C (dV / dt)",
        units: "Inside charging capacitor: I_d = I_c (conduction current)",
        whenToUse: "Modified Ampere–Maxwell law: ∮ B·dl = μ₀(I_c + ε₀ dΦ_E/dt) resolves inconsistency across capacitor plates.",
        keywords: ["displacement current", "maxwell", "charging capacitor", "ampere-maxwell"]
      },
      {
        id: "ch8_speed",
        label: "Speed & Field Amplitude Ratio of EM Waves",
        eq: "c = 1 / √(μ<sub>0</sub>ε<sub>0</sub>) = E<sub>0</sub> / B<sub>0</sub> = νλ",
        units: "c = 3 × 10⁸ m s⁻¹; In medium: v = 1/√(με) = c/n",
        whenToUse: "Direction of propagation is ALWAYS along E × B; E and B oscillate in the SAME phase and perpendicular to each other.",
        keywords: ["electromagnetic wave", "e0/b0", "speed", "propagation", "transverse", "phase", "amplitude"]
      },
      {
        id: "ch8_energy_mom",
        label: "EM Wave Energy Density & Radiation Pressure",
        eq: "u<sub>avg</sub> = ½ε<sub>0</sub>E<sub>0</sub><sup>2</sup> = B<sub>0</sub><sup>2</sup>/(2μ<sub>0</sub>) ;  p = U / c",
        units: "Total absorbing surface: F = I A / c; Reflecting: F = 2 I A / c",
        whenToUse: "Electric and magnetic fields share total EM wave energy EQUALLY (u_E = u_B).",
        keywords: ["momentum", "radiation pressure", "energy density", "intensity", "poynting"]
      },
      {
        id: "ch8_spectrum",
        label: "EM Spectrum Order (Increasing Frequency)",
        eq: "Radio &lt; Micro &lt; IR &lt; Visible &lt; UV &lt; X-rays &lt; Gamma",
        units: "Wavelength λ decreases left→right; Energy hν increases left→right",
        whenToUse: "Memorize 1 production source & 1 use for each band (e.g., Microwaves: RADAR/ovens; IR: greenhouse/remotes; UV: LASIK/water purifier).",
        keywords: ["spectrum", "microwave", "infrared", "ultraviolet", "x-ray", "gamma", "radio", "wavelength"]
      }
    ]
  },
  9: {
    name: "Ray Optics and Optical Instruments",
    unit: "Unit VI · Optics (Highest Weightage!)",
    theme: "theme-sky",
    accent: "#0284c7",
    formulas: [
      {
        id: "ch9_mirror",
        label: "Mirror Formula & Linear Magnification",
        eq: "1/f = 1/v + 1/u ;  m = −v/u = f/(f − u) ;  f = R/2",
        units: "New Cartesian Sign: u < 0 always; Concave f < 0; Convex f > 0",
        whenToUse: "Real image → inverted (m < 0, v < 0). Virtual image → erect (m > 0, v > 0).",
        keywords: ["mirror", "concave mirror", "convex mirror", "radius of curvature", "magnification"]
      },
      {
        id: "ch9_snell_tir",
        label: "Snell's Law, Apparent Depth & Total Internal Reflection",
        eq: "n<sub>1</sub> sin i = n<sub>2</sub> sin r ;  sin i<sub>c</sub> = 1 / n<sub>21</sub>",
        units: "Apparent depth = Real depth / n; TIR needs denser→rarer & i > i_c",
        whenToUse: "Used in optical fibres, diamond brilliance, and right-angled totally reflecting prisms.",
        keywords: ["snell", "refractive index", "critical angle", "total internal reflection", "tir", "optical fibre", "apparent depth"]
      },
      {
        id: "ch9_spherical_refrac",
        label: "Refraction at a Spherical Surface",
        eq: "(n<sub>2</sub> / v) − (n<sub>1</sub> / u) = (n<sub>2</sub> − n<sub>1</sub>) / R",
        units: "Light travels from medium n₁ to medium n₂",
        whenToUse: "Foundation of Lens Maker's derivation; carefully substitute signs of u and R!",
        keywords: ["spherical surface", "refraction", "curved surface", "glass sphere"]
      },
      {
        id: "ch9_lens_maker",
        label: "Lens Maker's Formula & Thin Lens Formula",
        eq: "1/f = (n<sub>2</sub>/n<sub>1</sub> − 1)(1/R<sub>1</sub> − 1/R<sub>2</sub>) ;  1/f = 1/v − 1/u",
        units: "Equiconvex: R₁ = +R, R₂ = −R ⇒ 1/f = 2(n−1)/R",
        whenToUse: "If lens is dipped in liquid with n₁ > n₂, focal length flips sign (convex acts as diverging!).",
        keywords: ["lens maker", "focal length", "convex lens", "concave lens", "immersed", "liquid", "equiconvex", "biconvex"]
      },
      {
        id: "ch9_lens_power",
        label: "Power & Lenses in Contact",
        eq: "P = 1 / f(in m) ;  P<sub>eq</sub> = P<sub>1</sub> + P<sub>2</sub> ;  1/f<sub>eq</sub> = 1/f<sub>1</sub> + 1/f<sub>2</sub>",
        units: "SI Unit: Dioptre (D = m⁻¹); m_net = m₁ × m₂",
        whenToUse: "Convert focal length from cm to m before computing Power: P = 100 / f(cm).",
        keywords: ["power", "dioptre", "contact", "combination of lenses", "two lenses"]
      },
      {
        id: "ch9_prism",
        label: "Prism Formula & Minimum Deviation",
        eq: "A = r<sub>1</sub> + r<sub>2</sub> ;  δ = i + e − A ;  n = sin[(A+D<sub>m</sub>)/2] / sin(A/2)",
        units: "At minimum deviation D_m: i = e and r₁ = r₂ = A/2",
        whenToUse: "For a thin prism (small A), δ ≈ (n − 1)A. Ray inside prism at D_m is parallel to base.",
        keywords: ["prism", "minimum deviation", "deviation", "grazing", "equilateral prism", "refracting angle"]
      },
      {
        id: "ch9_microscope",
        label: "Simple & Compound Microscope Magnification",
        eq: "M<sub>simple</sub> = 1 + D/f ;  M<sub>comp</sub> = (L / f<sub>o</sub>)(1 + D / f<sub>e</sub>)",
        units: "D = 25 cm (least distance of distinct vision); Normal adj: (L/f_o)(D/f_e)",
        whenToUse: "Both objective and eyepiece must have SHORT focal lengths (f_o < f_e) for high magnification.",
        keywords: ["microscope", "compound microscope", "objective", "eyepiece", "tube length"]
      },
      {
        id: "ch9_telescope",
        label: "Astronomical Telescope (Refracting & Reflecting)",
        eq: "M<sub>∞</sub> = f<sub>o</sub> / f<sub>e</sub> ;  L = f<sub>o</sub> + f<sub>e</sub> (normal adj.)",
        units: "At near point D: M = (f_o/f_e)(1 + f_e/D)",
        whenToUse: "Objective needs LARGE focal length & LARGE aperture (more light, better resolution). Reflecting Cassegrain avoids chromatic aberration.",
        keywords: ["telescope", "astronomical", "cassegrain", "reflecting", "aperture", "normal adjustment"]
      }
    ]
  },
  10: {
    name: "Wave Optics",
    unit: "Unit VI · Optics",
    theme: "theme-blue",
    accent: "#2563eb",
    formulas: [
      {
        id: "ch10_huygens",
        label: "Huygens' Principle & Refraction",
        eq: "sin i / sin r = v<sub>1</sub> / v<sub>2</sub> = λ<sub>1</sub> / λ<sub>2</sub> = n<sub>2</sub> / n<sub>1</sub>",
        units: "Frequency ν NEVER changes on refraction; λ and v change",
        whenToUse: "Wavefronts are always perpendicular to rays: point source → spherical, distant source → plane.",
        keywords: ["huygens", "wavefront", "snell", "refraction", "reflection", "frequency"]
      },
      {
        id: "ch10_interference",
        label: "Resultant Intensity of Coherent Sources",
        eq: "I = I<sub>1</sub> + I<sub>2</sub> + 2√(I<sub>1</sub>I<sub>2</sub>) cosφ",
        units: "Equal sources (I₁=I₂=I₀): I = 4I₀ cos²(φ/2); I_max/I_min = (√I₁+√I₂)²/(√I₁−√I₂)²",
        whenToUse: "Phase difference φ = (2π/λ) Δx. Constructive: Δx = nλ; Destructive: Δx = (2n−1)λ/2.",
        keywords: ["interference", "coherent", "intensity", "phase difference", "path difference", "constructive", "destructive"]
      },
      {
        id: "ch10_ydse",
        label: "Young's Double Slit Experiment (YDSE)",
        eq: "β = λ D / d ;  θ<sub>fringe</sub> = λ / d",
        units: "Bright: y_n = nλD/d; Dark: y_n = (2n−1)λD/(2d)",
        whenToUse: "If immersed in liquid of index n, λ drops to λ/n so fringe width β shrinks to β/n. All fringes have equal width.",
        keywords: ["ydse", "young", "double slit", "fringe width", "slit", "bright fringe", "dark fringe"]
      },
      {
        id: "ch10_diffraction",
        label: "Single-Slit Fraunhofer Diffraction",
        eq: "a sinθ = nλ (minima) ;  W<sub>central</sub> = 2 λ D / a",
        units: "Angular width of central max = 2λ/a (TWICE secondary maxima)",
        whenToUse: "Don't confuse with YDSE! In single-slit, a sinθ = nλ gives MINIMA, and intensity drops rapidly for higher orders.",
        keywords: ["diffraction", "single slit", "central maximum", "minima", "angular width"]
      }
    ]
  },
  11: {
    name: "Dual Nature of Radiation and Matter",
    unit: "Unit VII · Modern Physics",
    theme: "theme-rose",
    accent: "#e11d48",
    formulas: [
      {
        id: "ch11_photon",
        label: "Photon Energy & Momentum",
        eq: "E = hν = hc / λ ;  p = h / λ = E / c",
        units: "h = 6.63 × 10⁻³⁴ J s; hc ≈ 1240 eV·nm; 1 eV = 1.6 × 10⁻¹⁹ J",
        whenToUse: "Use E(eV) ≈ 1240 / λ(nm) for super-fast MCQ calculations!",
        keywords: ["photon", "momentum", "energy", "planck", "quantum"]
      },
      {
        id: "ch11_einstein",
        label: "Einstein's Photoelectric Equation",
        eq: "K<sub>max</sub> = e V<sub>0</sub> = hν − φ<sub>0</sub> = h(ν − ν<sub>0</sub>)",
        units: "Work function φ₀ = hν₀ = hc/λ₀ (in eV or J); V₀ = stopping potential",
        whenToUse: "Slope of V₀ vs ν graph is h/e (SAME for all metals!). Intensity affects ONLY photocurrent, NOT K_max or V₀.",
        keywords: ["photoelectric", "stopping potential", "work function", "threshold", "einstein", "photocurrent", "intensity"]
      },
      {
        id: "ch11_debroglie",
        label: "de Broglie Matter Wavelength",
        eq: "λ = h / p = h / (mv) = h / √(2mK) = h / √(2mqV)",
        units: "For electron accelerated by V volts: λ = 1.227 / √V nm = 12.27 / √V Å",
        whenToUse: "For same K, lighter particle has LARGER λ (λ ∝ 1/√m). For same V, λ ∝ 1/√(mq). Frequent ratio MCQ!",
        keywords: ["de broglie", "de-broglie", "matter wave", "wavelength", "proton", "alpha", "electron", "accelerating potential"]
      }
    ]
  },
  12: {
    name: "Atoms",
    unit: "Unit VIII · Atoms & Nuclei",
    theme: "theme-pink",
    accent: "#db2777",
    formulas: [
      {
        id: "ch12_closest",
        label: "Distance of Closest Approach (Rutherford)",
        eq: "r<sub>0</sub> = (1 / 4πε<sub>0</sub>) · (2 Z e<sup>2</sup> / K)",
        units: "At closest approach, initial K of α-particle converts fully to electrostatic U",
        whenToUse: "Gives upper bound on nuclear radius; impact parameter b = 0 corresponds to 180° head-on rebound.",
        keywords: ["rutherford", "closest approach", "impact parameter", "alpha", "scattering"]
      },
      {
        id: "ch12_bohr_postulates",
        label: "Bohr's Quantization, Radius & Speed",
        eq: "L = mvr = n h/(2π) ;  r<sub>n</sub> = 0.529 n<sup>2</sup> Å ;  v<sub>n</sub> = c / (137 n)",
        units: "r_n ∝ n² (for H-atom); v_n ∝ 1/n; T_n ∝ n³",
        whenToUse: "Ratio of radii of 1st, 2nd, 3rd orbits is 1 : 4 : 9. Angular momentum jump ΔL = Δn · h/(2π).",
        keywords: ["bohr", "angular momentum", "radius", "orbit", "velocity", "postulate"]
      },
      {
        id: "ch12_bohr_energy",
        label: "Bohr Energy Levels (K, U & Total E)",
        eq: "E<sub>n</sub> = −13.6 / n<sup>2</sup> eV ;  K = −E ;  U = 2E",
        units: "n=1: −13.6 eV; n=2: −3.4 eV; n=3: −1.51 eV; n=4: −0.85 eV",
        whenToUse: "Memorize first 4 energy levels! Ionisation energy from ground state = +13.6 eV.",
        keywords: ["energy level", "ground state", "excited", "ionisation", "ionization", "kinetic energy", "potential energy"]
      },
      {
        id: "ch12_spectrum",
        label: "Hydrogen Spectral Series (Rydberg Formula)",
        eq: "1 / λ = R (1/n<sub>1</sub><sup>2</sup> − 1/n<sub>2</sub><sup>2</sup>)",
        units: "R = 1.097 × 10⁷ m⁻¹; Lyman (n₁=1, UV), Balmer (n₁=2, Vis), Paschen (n₁=3, IR)",
        whenToUse: "Shortest λ (series limit): n₂ = ∞. Longest λ (first line): n₂ = n₁ + 1. Max spectral lines from n = n(n−1)/2.",
        keywords: ["lyman", "balmer", "paschen", "rydberg", "spectral", "transition", "hydrogen", "series"]
      }
    ]
  },
  13: {
    name: "Nuclei",
    unit: "Unit VIII · Atoms & Nuclei",
    theme: "theme-purple",
    accent: "#9333ea",
    formulas: [
      {
        id: "ch13_radius_density",
        label: "Nuclear Radius & Constant Nuclear Density",
        eq: "R = R<sub>0</sub> A<sup>1/3</sup> ;  ρ = 3m / (4π R<sub>0</sub><sup>3</sup>) ≈ 2.3 × 10<sup>17</sup> kg m<sup>−3</sup>",
        units: "R₀ ≈ 1.2 × 10⁻¹⁵ m (1.2 fm); A = Mass number",
        whenToUse: "Nuclear density is INDEPENDENT of mass number A (ratio of densities of any two nuclei is ALWAYS 1:1!).",
        keywords: ["nuclear radius", "nuclear density", "mass number", "fermi", "r0", "volume"]
      },
      {
        id: "ch13_mass_defect",
        label: "Mass Defect, Binding Energy & Q-Value",
        eq: "Δm = [Z m<sub>p</sub> + (A−Z) m<sub>n</sub>] − M ;  BE = Δm × 931.5 MeV",
        units: "1 u = 931.5 MeV/c²; Q = (m_reactants − m_products) × 931.5 MeV",
        whenToUse: "Exothermic reaction has Q > 0 (products have higher total BE than reactants).",
        keywords: ["mass defect", "binding energy", "q-value", "931.5", "amu", "nucleon"]
      },
      {
        id: "ch13_be_curve",
        label: "Binding Energy per Nucleon & Fission/Fusion",
        eq: "BE / A  (Peak ≈ 8.75 MeV at <sup>56</sup>Fe)",
        units: "Nearly constant (~8 MeV) for 30 < A < 170 due to saturation of nuclear force",
        whenToUse: "Heavy nuclei (U-235) undergo FISSION and light nuclei (H-2) undergo FUSION to move toward higher BE/A.",
        keywords: ["binding energy per nucleon", "fission", "fusion", "nuclear force", "iron", "stability"]
      }
    ]
  },
  14: {
    name: "Semiconductor Electronics",
    unit: "Unit IX · Electronic Devices",
    theme: "theme-slate",
    accent: "#334155",
    formulas: [
      {
        id: "ch14_carriers",
        label: "Mass Action Law & Intrinsic/Extrinsic Carriers",
        eq: "n<sub>e</sub> · n<sub>h</sub> = n<sub>i</sub><sup>2</sup> ;  I = I<sub>e</sub> + I<sub>h</sub>",
        units: "Intrinsic: n_e = n_h = n_i; n-type: n_e ≫ n_h; p-type: n_h ≫ n_e",
        whenToUse: "Both n-type (pentavalent: P, As, Sb) and p-type (trivalent: B, Al, In) semiconductors are ELECTRICALLY NEUTRAL!",
        keywords: ["intrinsic", "extrinsic", "n-type", "p-type", "doping", "pentavalent", "trivalent", "carrier", "hole", "energy band"]
      },
      {
        id: "ch14_diode",
        label: "p–n Junction Diode Biasing & Resistance",
        eq: "r<sub>d</sub> = ΔV / ΔI ;  V<sub>knee</sub> ≈ 0.7 V (Si), 0.3 V (Ge)",
        units: "Forward bias: depletion width decreases, low R (mA); Reverse bias: width increases, high R (μA)",
        whenToUse: "Ideal diode acts as closed switch (0 Ω) in forward bias and open switch (∞ Ω) in reverse bias.",
        keywords: ["p-n junction", "diode", "depletion", "barrier", "forward bias", "reverse bias", "knee", "diffusion", "drift"]
      },
      {
        id: "ch14_rectifier",
        label: "Half-Wave & Full-Wave Rectifiers",
        eq: "f<sub>out, half</sub> = f<sub>in</sub> ;  f<sub>out, full</sub> = 2 f<sub>in</sub>",
        units: "For 50 Hz AC mains: Half-wave ripple = 50 Hz; Full-wave ripple = 100 Hz",
        whenToUse: "Draw centre-tap transformer + 2 diodes (D₁, D₂) + load R_L + clear input/output waveforms for full 3M/5M credit!",
        keywords: ["rectifier", "half-wave", "full-wave", "ripple", "waveform", "filter"]
      }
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

/**
 * Smart Formula -> Linked PYQs Matcher
 */
export function getLinkedQuestionsForFormula(formula, chapterNo, allQuestions) {
  const chNum = Number(chapterNo);
  const chQuestions = allQuestions.filter((q) => Number(q.chapter_no) === chNum);
  const kws = (formula.keywords || []).map((k) => k.toLowerCase());
  if (!kws.length) return chQuestions;

  const matched = chQuestions.filter((q) => {
    const hay = `${q.topic || ""} ${q.question_text || ""} ${q.marking_scheme || ""}`.toLowerCase();
    return kws.some((k) => hay.includes(k));
  });
  return matched;
}

/**
 * Smart PYQ -> Matching Formulas Matcher
 */
export function getMatchingFormulasForQuestion(q) {
  const ch = CHAPTER_FORMULAS[Number(q.chapter_no)];
  if (!ch) return [];
  const hay = `${q.topic || ""} ${q.question_text || ""} ${q.marking_scheme || ""}`.toLowerCase();

  const scored = ch.formulas.map((f) => {
    let score = 0;
    for (const kw of f.keywords || []) {
      if (hay.includes(kw.toLowerCase())) score += 2;
    }
    const labelTokens = f.label.toLowerCase().split(/\W+/).filter((w) => w.length > 3);
    for (const t of labelTokens) {
      if (hay.includes(t)) score += 1;
    }
    return { ...f, chapterNo: Number(q.chapter_no), theme: ch.theme, accent: ch.accent, score };
  });

  scored.sort((a, b) => b.score - a.score);
  const positive = scored.filter((s) => s.score > 0);
  return (positive.length ? positive : scored).slice(0, 2);
}

export function getFormulaById(formulaId) {
  for (const [chNo, ch] of Object.entries(CHAPTER_FORMULAS)) {
    const f = ch.formulas.find((item) => item.id === formulaId);
    if (f) return { ...f, chapterNo: Number(chNo), chapterName: ch.name, theme: ch.theme, accent: ch.accent };
  }
  return null;
}

export function getQuestionHint(q) {
  const ch = CHAPTER_FORMULAS[Number(q.chapter_no)];
  const matched = getMatchingFormulasForQuestion(q);

  let msTip = "";
  const rawMs = (q.marking_scheme || "").trim();
  if (Number(q.marks) > 1 && rawMs.length > 20) {
    const firstSentence = rawMs.split(/(?:\.\s|\n|;)/)[0].trim();
    if (firstSentence.length > 10 && firstSentence.length < 160) {
      msTip = firstSentence;
    }
  }

  return {
    chapterNo: Number(q.chapter_no),
    chapterName: ch ? ch.name : q.chapter_name,
    formulas: matched,
    tip: msTip
  };
}


// ============================================================================
// PREMIUM FORMULA VISUALS, JEWEL GRADIENTS & KATEX MATH RENDERER (v12.6)
// ============================================================================
export const FORMULA_LATEX_MAP = {
  "q = ± n e": "q = \\pm n e",
  "F = (1 / 4πε<sub>0</sub>K) · (q<sub>1</sub>q<sub>2</sub> / r<sup>2</sup>)": "F = \\dfrac{1}{4\\pi\\varepsilon_0 K}\\,\\dfrac{q_1 q_2}{r^2}",
  "E = F / q<sub>0</sub> = kq / r<sup>2</sup> r̂": "\\vec{E} = \\dfrac{\\vec{F}}{q_0} = \\dfrac{kq}{r^2}\\,\\hat{r}",
  "E<sub>axial</sub> = 2kp / r<sup>3</sup> ;  E<sub>eq</sub> = kp / r<sup>3</sup>": "E_{\\text{axial}} = \\dfrac{2kp}{r^3}, \\quad E_{\\text{eq}} = \\dfrac{kp}{r^3}",
  "τ = p × E = pE sinθ": "\\vec{\\tau} = \\vec{p} \\times \\vec{E}, \\quad \\tau = pE\\sin\\theta",
  "Φ = ∮ E · dS = q<sub>enc</sub> / ε<sub>0</sub>": "\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{S} = \\dfrac{q_{\\text{enc}}}{\\varepsilon_0}",
  "E<sub>wire</sub> = λ/(2πε<sub>0</sub>r) ;  E<sub>sheet</sub> = σ/(2ε<sub>0</sub>)": "E_{\\text{wire}} = \\dfrac{\\lambda}{2\\pi\\varepsilon_0 r}, \\quad E_{\\text{sheet}} = \\dfrac{\\sigma}{2\\varepsilon_0}",
  "V = W / q<sub>0</sub> = kq / r ;  E = − dV / dr": "V = \\dfrac{W}{q_0} = \\dfrac{kq}{r}, \\quad E = -\\dfrac{dV}{dr}",
  "V = kp cosθ / r<sup>2</sup> ;  U = −pE cosθ": "V = \\dfrac{kp\\cos\\theta}{r^2}, \\quad U = -pE\\cos\\theta",
  "U = k q<sub>1</sub>q<sub>2</sub> / r<sub>12</sub>": "U = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{q_1 q_2}{r_{12}}",
  "C = Kε<sub>0</sub>A / d ;  C<sub>slab</sub> = ε<sub>0</sub>A / (d − t + t/K)": "C = \\dfrac{K\\varepsilon_0 A}{d}, \\quad C_{\\text{slab}} = \\dfrac{\\varepsilon_0 A}{d - t + \\frac{t}{K}}",
  "1/C<sub>s</sub> = 1/C<sub>1</sub> + 1/C<sub>2</sub> ;  C<sub>p</sub> = C<sub>1</sub> + C<sub>2</sub>": "\\dfrac{1}{C_s} = \\dfrac{1}{C_1} + \\dfrac{1}{C_2}, \\quad C_p = C_1 + C_2",
  "U = ½CV<sup>2</sup> = Q<sup>2</sup>/(2C) ;  u = ½ε<sub>0</sub>E<sup>2</sup>": "U = \\dfrac{1}{2}CV^2 = \\dfrac{Q^2}{2C}, \\quad u = \\dfrac{1}{2}\\varepsilon_0 E^2",
  "V<sub>c</sub> = (C<sub>1</sub>V<sub>1</sub> + C<sub>2</sub>V<sub>2</sub>)/(C<sub>1</sub> + C<sub>2</sub>)": "V_c = \\dfrac{C_1 V_1 + C_2 V_2}{C_1 + C_2}",
  "I = n e A v<sub>d</sub> ;  v<sub>d</sub> = (eE / m) τ ;  μ = v<sub>d</sub> / E": "I = neAv_d, \\quad v_d = \\dfrac{eE}{m}\\tau, \\quad \\mu = \\dfrac{v_d}{E}",
  "ρ = m / (n e<sup>2</sup> τ) ;  R = R<sub>0</sub>(1 + αΔT)": "\\rho = \\dfrac{m}{ne^2\\tau}, \\quad R = R_0(1 + \\alpha\\Delta T)",
  "R = ρ l / A  ⇒  R ∝ l<sup>2</sup> ∝ 1 / r<sup>4</sup>": "R = \\rho\\dfrac{l}{A} \\;\\Rightarrow\\; R \\propto l^2 \\propto \\dfrac{1}{r^4}",
  "V = E − I r (discharging) ;  V = E + I r (charging)": "V = E - Ir\\;\\text{(discharging)}, \\quad V = E + Ir\\;\\text{(charging)}",
  "E<sub>eq</sub> = (E<sub>1</sub>r<sub>2</sub> + E<sub>2</sub>r<sub>1</sub>)/(r<sub>1</sub> + r<sub>2</sub>) ;  r<sub>eq</sub> = r<sub>1</sub>r<sub>2</sub>/(r<sub>1</sub>+r<sub>2</sub>)": "E_{\\text{eq}} = \\dfrac{E_1 r_2 + E_2 r_1}{r_1 + r_2}, \\quad r_{\\text{eq}} = \\dfrac{r_1 r_2}{r_1 + r_2}",
  "Σ I = 0 (Junction) ;  Σ ΔV = 0 (Closed Loop)": "\\sum I = 0\\;\\text{(Junction)}, \\quad \\sum \\Delta V = 0\\;\\text{(Loop)}",
  "R<sub>1</sub> / R<sub>2</sub> = R<sub>3</sub> / R<sub>4</sub>  (when I<sub>g</sub> = 0)": "\\dfrac{R_1}{R_2} = \\dfrac{R_3}{R_4} \\quad (I_g = 0)",
  "F = q(E + v × B) ;  v = E / B": "\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B}), \\quad v = \\dfrac{E}{B}",
  "r = mv / (qB) ;  T = 2πm / (qB) ;  Pitch = v<sub>∥</sub> T": "r = \\dfrac{mv}{qB}, \\quad T = \\dfrac{2\\pi m}{qB}, \\quad p = v_\\parallel T",
  "dB = (μ<sub>0</sub>/4π)(I dl × r̂)/r<sup>2</sup> ;  B<sub>centre</sub> = μ<sub>0</sub>NI / (2R)": "d\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{I\\,d\\vec{l}\\times\\hat{r}}{r^2}, \\quad B_{\\text{centre}} = \\dfrac{\\mu_0 N I}{2R}",
  "∮ B · dl = μ<sub>0</sub> I<sub>enc</sub> ;  B<sub>wire</sub> = μ<sub>0</sub>I/(2πr) ;  B<sub>sol</sub> = μ<sub>0</sub>nI": "\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}, \\quad B_{\\text{wire}} = \\dfrac{\\mu_0 I}{2\\pi r}, \\quad B_{\\text{sol}} = \\mu_0 n I",
  "F / L = μ<sub>0</sub> I<sub>1</sub> I<sub>2</sub> / (2π d)": "\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}",
  "τ = N B I A sinθ = m × B ;  m = N I A": "\\tau = NBIA\\sin\\theta = |\\vec{m}\\times\\vec{B}|, \\quad m = NIA",
  "S = I<sub>g</sub> G / (I − I<sub>g</sub>) ;  R = (V / I<sub>g</sub>) − G": "S = \\dfrac{I_g G}{I - I_g}, \\quad R = \\dfrac{V}{I_g} - G",
  "τ = m B sinθ ;  U = −m B cosθ ;  W = mB(cosθ<sub>1</sub> − cosθ<sub>2</sub>)": "\\tau = mB\\sin\\theta, \\quad U = -mB\\cos\\theta, \\quad W = mB(\\cos\\theta_1 - \\cos\\theta_2)",
  "Φ<sub>B</sub> = ∮ B · dS = 0": "\\Phi_B = \\oint \\vec{B}\\cdot d\\vec{S} = 0",
  "M = m<sub>net</sub> / V ;  χ = M / H ;  μ<sub>r</sub> = 1 + χ": "M = \\dfrac{m_{\\text{net}}}{V}, \\quad \\chi = \\dfrac{M}{H}, \\quad \\mu_r = 1 + \\chi",
  "χ<sub>para</sub> = C / T": "\\chi_{\\text{para}} = \\dfrac{C}{T}",
  "ε = − N (dΦ<sub>B</sub> / dt) ;  Φ<sub>B</sub> = B A cosθ": "\\varepsilon = -N\\dfrac{d\\Phi_B}{dt}, \\quad \\Phi_B = BA\\cos\\theta",
  "ε = B l v ;  ε<sub>rot</sub> = ½ B ω l<sup>2</sup>": "\\varepsilon = Blv, \\quad \\varepsilon_{\\text{rot}} = \\dfrac{1}{2}B\\omega l^2",
  "Φ = L I ;  ε = − L (dI / dt) ;  L = μ<sub>0</sub> μ<sub>r</sub> n<sup>2</sup> A l": "\\Phi = LI, \\quad \\varepsilon = -L\\dfrac{dI}{dt}, \\quad L = \\mu_0\\mu_r n^2 A l",
  "M<sub>12</sub> = M<sub>21</sub> = μ<sub>0</sub> μ<sub>r</sub> n<sub>1</sub> n<sub>2</sub> A<sub>inner</sub> l": "M_{12} = M_{21} = \\mu_0\\mu_r n_1 n_2 A_{\\text{inner}} l",
  "U = ½ L I<sup>2</sup> ;  u<sub>B</sub> = B<sup>2</sup> / (2μ<sub>0</sub>)": "U = \\dfrac{1}{2}LI^2, \\quad u_B = \\dfrac{B^2}{2\\mu_0}",
  "ε = N B A ω sin(ωt) = ε<sub>0</sub> sin(2πft)": "\\varepsilon = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(2\\pi f t)",
  "V<sub>rms</sub> = V<sub>0</sub> / √2 ;  I<sub>rms</sub> = I<sub>0</sub> / √2": "V_{\\text{rms}} = \\dfrac{V_0}{\\sqrt{2}}, \\quad I_{\\text{rms}} = \\dfrac{I_0}{\\sqrt{2}}",
  "X<sub>L</sub> = ωL = 2πfL ;  X<sub>C</sub> = 1 / (ωC) = 1 / (2πfC)": "X_L = \\omega L = 2\\pi f L, \\quad X_C = \\dfrac{1}{\\omega C} = \\dfrac{1}{2\\pi f C}",
  "Z = √[R<sup>2</sup> + (X<sub>L</sub> − X<sub>C</sub>)<sup>2</sup>] ;  tanφ = (X<sub>L</sub> − X<sub>C</sub>) / R": "Z = \\sqrt{R^2 + (X_L - X_C)^2}, \\quad \\tan\\phi = \\dfrac{X_L - X_C}{R}",
  "X<sub>L</sub> = X<sub>C</sub>  ⇒  ω<sub>0</sub> = 1 / √(LC) ;  f<sub>0</sub> = 1 / [2π√(LC)]": "X_L = X_C \\;\\Rightarrow\\; \\omega_0 = \\dfrac{1}{\\sqrt{LC}}, \\quad f_0 = \\dfrac{1}{2\\pi\\sqrt{LC}}",
  "P<sub>avg</sub> = V<sub>rms</sub> I<sub>rms</sub> cosφ ;  cosφ = R / Z": "P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}}\\cos\\phi, \\quad \\cos\\phi = \\dfrac{R}{Z}",
  "V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> = I<sub>p</sub> / I<sub>s</sub> ;  η = P<sub>out</sub> / P<sub>in</sub>": "\\dfrac{V_s}{V_p} = \\dfrac{N_s}{N_p} = \\dfrac{I_p}{I_s}, \\quad \\eta = \\dfrac{P_{\\text{out}}}{P_{\\text{in}}}",
  "I<sub>d</sub> = ε<sub>0</sub> (dΦ<sub>E</sub> / dt) = C (dV / dt)": "I_d = \\varepsilon_0\\dfrac{d\\Phi_E}{dt} = C\\dfrac{dV}{dt}",
  "c = 1 / √(μ<sub>0</sub>ε<sub>0</sub>) = E<sub>0</sub> / B<sub>0</sub> = νλ": "c = \\dfrac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\dfrac{E_0}{B_0} = \\nu\\lambda",
  "u<sub>avg</sub> = ½ε<sub>0</sub>E<sub>0</sub><sup>2</sup> = B<sub>0</sub><sup>2</sup>/(2μ<sub>0</sub>) ;  p = U / c": "u_{\\text{avg}} = \\dfrac{1}{2}\\varepsilon_0 E_0^2 = \\dfrac{B_0^2}{2\\mu_0}, \\quad p = \\dfrac{U}{c}",
  "Radio &lt; Micro &lt; IR &lt; Visible &lt; UV &lt; X-rays &lt; Gamma": "\\text{Radio} < \\text{Micro} < \\text{IR} < \\text{Visible} < \\text{UV} < \\text{X-rays} < \\gamma",
  "1/f = 1/v + 1/u ;  m = −v/u = f/(f − u) ;  f = R/2": "\\dfrac{1}{f} = \\dfrac{1}{v} + \\dfrac{1}{u}, \\quad m = -\\dfrac{v}{u} = \\dfrac{f}{f-u}, \\quad f = \\dfrac{R}{2}",
  "n<sub>1</sub> sin i = n<sub>2</sub> sin r ;  sin i<sub>c</sub> = 1 / n<sub>21</sub>": "n_1\\sin i = n_2\\sin r, \\quad \\sin i_c = \\dfrac{1}{n_{21}}",
  "(n<sub>2</sub> / v) − (n<sub>1</sub> / u) = (n<sub>2</sub> − n<sub>1</sub>) / R": "\\dfrac{n_2}{v} - \\dfrac{n_1}{u} = \\dfrac{n_2 - n_1}{R}",
  "1/f = (n<sub>2</sub>/n<sub>1</sub> − 1)(1/R<sub>1</sub> − 1/R<sub>2</sub>) ;  1/f = 1/v − 1/u": "\\dfrac{1}{f} = \\left(\\dfrac{n_2}{n_1} - 1\\right)\\!\\left(\\dfrac{1}{R_1} - \\dfrac{1}{R_2}\\right), \\quad \\dfrac{1}{f} = \\dfrac{1}{v} - \\dfrac{1}{u}",
  "P = 1 / f(in m) ;  P<sub>eq</sub> = P<sub>1</sub> + P<sub>2</sub> ;  1/f<sub>eq</sub> = 1/f<sub>1</sub> + 1/f<sub>2</sub>": "P = \\dfrac{1}{f\\text{ (m)}}, \\quad P_{\\text{eq}} = P_1 + P_2, \\quad \\dfrac{1}{f_{\\text{eq}}} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2}",
  "A = r<sub>1</sub> + r<sub>2</sub> ;  δ = i + e − A ;  n = sin[(A+D<sub>m</sub>)/2] / sin(A/2)": "A = r_1 + r_2, \\quad \\delta = i + e - A, \\quad n = \\dfrac{\\sin\\!\\left(\\frac{A + D_m}{2}\\right)}{\\sin\\!\\left(\\frac{A}{2}\\right)}",
  "M<sub>simple</sub> = 1 + D/f ;  M<sub>comp</sub> = (L / f<sub>o</sub>)(1 + D / f<sub>e</sub>)": "M_{\\text{simple}} = 1 + \\dfrac{D}{f}, \\quad M_{\\text{comp}} = \\dfrac{L}{f_o}\\!\\left(1 + \\dfrac{D}{f_e}\\right)",
  "M<sub>∞</sub> = f<sub>o</sub> / f<sub>e</sub> ;  L = f<sub>o</sub> + f<sub>e</sub> (normal adj.)": "M_\\infty = \\dfrac{f_o}{f_e}, \\quad L = f_o + f_e \\;\\text{(normal adj.)}",
  "sin i / sin r = v<sub>1</sub> / v<sub>2</sub> = λ<sub>1</sub> / λ<sub>2</sub> = n<sub>2</sub> / n<sub>1</sub>": "\\dfrac{\\sin i}{\\sin r} = \\dfrac{v_1}{v_2} = \\dfrac{\\lambda_1}{\\lambda_2} = \\dfrac{n_2}{n_1}",
  "I = I<sub>1</sub> + I<sub>2</sub> + 2√(I<sub>1</sub>I<sub>2</sub>) cosφ": "I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi",
  "β = λ D / d ;  θ<sub>fringe</sub> = λ / d": "\\beta = \\dfrac{\\lambda D}{d}, \\quad \\theta_{\\text{fringe}} = \\dfrac{\\lambda}{d}",
  "a sinθ = nλ (minima) ;  W<sub>central</sub> = 2 λ D / a": "a\\sin\\theta = n\\lambda\\;\\text{(minima)}, \\quad W_{\\text{central}} = \\dfrac{2\\lambda D}{a}",
  "E = hν = hc / λ ;  p = h / λ = E / c": "E = h\\nu = \\dfrac{hc}{\\lambda}, \\quad p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}",
  "K<sub>max</sub> = e V<sub>0</sub> = hν − φ<sub>0</sub> = h(ν − ν<sub>0</sub>)": "K_{\\max} = eV_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0)",
  "λ = h / p = h / (mv) = h / √(2mK) = h / √(2mqV)": "\\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2mK}} = \\dfrac{h}{\\sqrt{2mqV}}",
  "r<sub>0</sub> = (1 / 4πε<sub>0</sub>) · (2 Z e<sup>2</sup> / K)": "r_0 = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{2Ze^2}{K}",
  "L = mvr = n h/(2π) ;  r<sub>n</sub> = 0.529 n<sup>2</sup> Å ;  v<sub>n</sub> = c / (137 n)": "L = mvr = \\dfrac{nh}{2\\pi}, \\quad r_n = 0.529\\,n^2\\,\\text{\\AA}, \\quad v_n = \\dfrac{c}{137n}",
  "E<sub>n</sub> = −13.6 / n<sup>2</sup> eV ;  K = −E ;  U = 2E": "E_n = -\\dfrac{13.6}{n^2}\\,\\text{eV}, \\quad K = -E, \\quad U = 2E",
  "1 / λ = R (1/n<sub>1</sub><sup>2</sup> − 1/n<sub>2</sub><sup>2</sup>)": "\\dfrac{1}{\\lambda} = R\\!\\left(\\dfrac{1}{n_1^2} - \\dfrac{1}{n_2^2}\\right)",
  "R = R<sub>0</sub> A<sup>1/3</sup> ;  ρ = 3m / (4π R<sub>0</sub><sup>3</sup>) ≈ 2.3 × 10<sup>17</sup> kg m<sup>−3</sup>": "R = R_0 A^{1/3}, \\quad \\rho = \\dfrac{3m}{4\\pi R_0^3} \\approx 2.3\\times 10^{17}\\,\\text{kg m}^{-3}",
  "Δm = [Z m<sub>p</sub> + (A−Z) m<sub>n</sub>] − M ;  BE = Δm × 931.5 MeV": "\\Delta m = [Zm_p + (A-Z)m_n] - M, \\quad \\text{BE} = \\Delta m \\times 931.5\\,\\text{MeV}",
  "BE / A  (Peak ≈ 8.75 MeV at <sup>56</sup>Fe)": "\\dfrac{\\text{BE}}{A} \\;\\text{peaks at}\\; \\approx 8.75\\,\\text{MeV}\\;\\text{for}\\; {}^{56}\\text{Fe}",
  "n<sub>e</sub> · n<sub>h</sub> = n<sub>i</sub><sup>2</sup> ;  I = I<sub>e</sub> + I<sub>h</sub>": "n_e \\cdot n_h = n_i^2, \\quad I = I_e + I_h",
  "r<sub>d</sub> = ΔV / ΔI ;  V<sub>knee</sub> ≈ 0.7 V (Si), 0.3 V (Ge)": "r_d = \\dfrac{\\Delta V}{\\Delta I}, \\quad V_{\\text{knee}} \\approx 0.7\\,\\text{V (Si)},\\; 0.3\\,\\text{V (Ge)}",
  "f<sub>out, half</sub> = f<sub>in</sub> ;  f<sub>out, full</sub> = 2 f<sub>in</sub>": "f_{\\text{out, half}} = f_{\\text{in}}, \\quad f_{\\text{out, full}} = 2f_{\\text{in}}"
};

export const CHAPTER_VISUAL_THEMES = {
  1:  { img: "./assets/formula_visuals/unit_electrostatics.jpg", grad: "linear-gradient(135deg, #2563eb 0%, #4f46e5 55%, #06b6d4 100%)", soft: "#eff6ff", accent2: "#06b6d4" },
  2:  { img: "./assets/formula_visuals/unit_electrostatics.jpg", grad: "linear-gradient(135deg, #4f46e5 0%, #7c3aed 55%, #2563eb 100%)", soft: "#f5f3ff", accent2: "#7c3aed" },
  3:  { img: "./assets/formula_visuals/unit_electrostatics.jpg", grad: "linear-gradient(135deg, #059669 0%, #0d9488 55%, #0284c7 100%)", soft: "#ecfdf5", accent2: "#0d9488" },
  4:  { img: "./assets/formula_visuals/unit_magnetism_ac.jpg",   grad: "linear-gradient(135deg, #0284c7 0%, #1d4ed8 55%, #7c3aed 100%)", soft: "#f0f9ff", accent2: "#1d4ed8" },
  5:  { img: "./assets/formula_visuals/unit_magnetism_ac.jpg",   grad: "linear-gradient(135deg, #7c3aed 0%, #9333ea 55%, #ec4899 100%)", soft: "#faf5ff", accent2: "#ec4899" },
  6:  { img: "./assets/formula_visuals/unit_magnetism_ac.jpg",   grad: "linear-gradient(135deg, #d97706 0%, #ea580c 55%, #e11d48 100%)", soft: "#fffbeb", accent2: "#ea580c" },
  7:  { img: "./assets/formula_visuals/unit_magnetism_ac.jpg",   grad: "linear-gradient(135deg, #dc2626 0%, #e11d48 55%, #f59e0b 100%)", soft: "#fef2f2", accent2: "#f59e0b" },
  8:  { img: "./assets/formula_visuals/unit_magnetism_ac.jpg",   grad: "linear-gradient(135deg, #0891b2 0%, #0284c7 55%, #6366f1 100%)", soft: "#ecfeff", accent2: "#6366f1" },
  9:  { img: "./assets/formula_visuals/unit_optics.jpg",         grad: "linear-gradient(135deg, #c026d3 0%, #7c3aed 55%, #2563eb 100%)", soft: "#fdf4ff", accent2: "#c026d3" },
  10: { img: "./assets/formula_visuals/unit_optics.jpg",         grad: "linear-gradient(135deg, #0d9488 0%, #0891b2 55%, #3b82f6 100%)", soft: "#f0fdfa", accent2: "#0891b2" },
  11: { img: "./assets/formula_visuals/unit_modern_physics.jpg", grad: "linear-gradient(135deg, #ea580c 0%, #d97706 55%, #db2777 100%)", soft: "#fff7ed", accent2: "#db2777" },
  12: { img: "./assets/formula_visuals/unit_modern_physics.jpg", grad: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 55%, #ec4899 100%)", soft: "#eef2ff", accent2: "#ec4899" },
  13: { img: "./assets/formula_visuals/unit_modern_physics.jpg", grad: "linear-gradient(135deg, #e11d48 0%, #be123c 55%, #f97316 100%)", soft: "#fff1f2", accent2: "#f97316" },
  14: { img: "./assets/formula_visuals/unit_modern_physics.jpg", grad: "linear-gradient(135deg, #0f766e 0%, #059669 55%, #0284c7 100%)", soft: "#f0fdfa", accent2: "#0284c7" }
};

export const FORMULA_CONCEPT_VISUALS = {
  "F = (1 / 4πε<sub>0</sub>K) · (q<sub>1</sub>q<sub>2</sub> / r<sup>2</sup>)": { src: "./diagrams_exam/diag_01_coulomb_f_vs_invr2.png", cap: "Coulomb Force F vs 1/r² Graph" },
  "E<sub>wire</sub> = λ/(2πε<sub>0</sub>r) ;  E<sub>sheet</sub> = σ/(2ε<sub>0</sub>)": { src: "./diagrams_exam/diag_04_parallel_sheets.png", cap: "Electric Field Between Parallel Charged Sheets" },
  "R<sub>1</sub> / R<sub>2</sub> = R<sub>3</sub> / R<sub>4</sub>  (when I<sub>g</sub> = 0)": { src: "./diagrams_exam/diag_07_wheatstone_bridge.png", cap: "Balanced Wheatstone Bridge Network" },
  "F / L = μ<sub>0</sub> I<sub>1</sub> I<sub>2</sub> / (2π d)": { src: "./diagrams_exam/diag_11_wire_square_loop.png", cap: "Magnetic Force on Current-Carrying Loop" },
  "ε = B l v ;  ε<sub>rot</sub> = ½ B ω l<sup>2</sup>": { src: "./diagrams_exam/diag_35_2023_main_q7_motional_emf.png", cap: "Motional EMF in Moving Conductor" },
  "Z = √[R<sup>2</sup> + (X<sub>L</sub> − X<sub>C</sub>)<sup>2</sup>] ;  tanφ = (X<sub>L</sub> − X<sub>C</sub>) / R": { src: "./diagrams_exam/diag_26_lcr_phasor.png", cap: "Series LCR Impedance & Phasor Diagram" },
  "V<sub>s</sub> / V<sub>p</sub> = N<sub>s</sub> / N<sub>p</sub> = I<sub>p</sub> / I<sub>s</sub> ;  η = P<sub>out</sub> / P<sub>in</sub>": { src: "./diagrams_exam/diag_25_step_up_transformer.png", cap: "Step-Up Transformer Core & Windings" },
  "Radio &lt; Micro &lt; IR &lt; Visible &lt; UV &lt; X-rays &lt; Gamma": { src: "./diagrams_exam/diag_12_em_energy_wavelength.png", cap: "Electromagnetic Spectrum Energy & Wavelength" },
  "A = r<sub>1</sub> + r<sub>2</sub> ;  δ = i + e − A ;  n = sin[(A+D<sub>m</sub>)/2] / sin(A/2)": { src: "./diagrams_exam/diag_15_prism_delta_i.png", cap: "Prism Angle of Deviation (δ vs i) Curve" },
  "M<sub>∞</sub> = f<sub>o</sub> / f<sub>e</sub> ;  L = f<sub>o</sub> + f<sub>e</sub> (normal adj.)": { src: "./diagrams_exam/diag_16_refracting_telescope.png", cap: "Astronomical Refracting Telescope Ray Diagram" },
  "K<sub>max</sub> = e V<sub>0</sub> = hν − φ<sub>0</sub> = h(ν − ν<sub>0</sub>)": { src: "./diagrams_exam/diag_19_photoelectric_vs_nu.png", cap: "Stopping Potential vs Incident Frequency Graph" },
  "BE / A  (Peak ≈ 8.75 MeV at <sup>56</sup>Fe)": { src: "./diagrams_exam/diag_21_be_per_nucleon.png", cap: "Binding Energy per Nucleon (BE/A vs A) Curve" },
  "r<sub>d</sub> = ΔV / ΔI ;  V<sub>knee</sub> ≈ 0.7 V (Si), 0.3 V (Ge)": { src: "./diagrams_exam/diag_23_diode_vi.png", cap: "p-n Junction Diode V-I Characteristic Curve" },
  "f<sub>out, half</sub> = f<sub>in</sub> ;  f<sub>out, full</sub> = 2 f<sub>in</sub>": { src: "./diagrams_exam/diag_24_full_wave_rectifier.png", cap: "Centre-Tap Full-Wave Rectifier Circuit & Output" }
};

export function renderFormulaMath(formulaOrEq) {
  const eq = typeof formulaOrEq === "string" ? formulaOrEq : (formulaOrEq?.eq || "");
  const tex = (typeof formulaOrEq === "object" && formulaOrEq?.latex) || FORMULA_LATEX_MAP[eq];
  if (tex && typeof window !== "undefined" && window.katex && typeof window.katex.renderToString === "function") {
    try {
      return window.katex.renderToString(tex, {
        displayMode: true,
        throwOnError: false,
        strict: "ignore"
      });
    } catch (_) {}
  }
  return eq;
}
