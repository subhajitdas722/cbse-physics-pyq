/**
 * CBSE Class XII Physics (042) — Ultimate Colourful Formula, Derivation & Practical Viva Vault (v13.4 · Class XI & XII Dual Vault)
 * 126 Board-Essential Formulas across all 14 NCERT Chapters (v12.7) with:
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
      },
      {
        id: "ch1_dipole_pe",
        label: "Potential Energy & Work Done in Rotating Dipole",
        eq: "U = −p · E = −pE cosθ ;  W = pE(cosθ<sub>1</sub> − cosθ<sub>2</sub>)",
        units: "SI Unit: Joule (J); U = 0 at θ = 90°",
        whenToUse: "Minimum PE (−pE) at θ = 0° (stable); max PE (+pE) at θ = 180° (unstable); work from 0° to 180° is 2pE.",
        keywords: ["dipole", "potential energy", "work done", "rotate", "stable", "unstable"]
      },
      {
        id: "ch1_continuous_charge",
        label: "Continuous Charge Densities (λ, σ, ρ)",
        eq: "λ = dq / dl ;  σ = dq / dS ;  ρ = dq / dV",
        units: "λ (C m⁻¹), σ (C m⁻²), ρ (C m⁻³)",
        whenToUse: "Use λ for charged wires/rings, σ for plates/shells, and ρ for solid non-conducting spheres.",
        keywords: ["linear charge", "surface charge", "volume charge", "density", "continuous"]
      },
      {
        id: "ch1_gauss_shell",
        label: "Electric Field of Thin Spherical Shell",
        eq: "E<sub>out</sub> = kQ / r<sup>2</sup> ;  E<sub>surf</sub> = σ / ε<sub>0</sub> ;  E<sub>in</sub> = 0",
        units: "Discontinuous jump at r = R; E ∝ 1/r² outside",
        whenToUse: "Classic CBSE graph question: E = 0 inside hollow shell, jumps to kQ/R² at surface, then falls as 1/r².",
        keywords: ["spherical shell", "hollow sphere", "inside", "outside", "surface", "gauss"]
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
      },
      {
        id: "ch2_e_v_relation",
        label: "Electric Field as Negative Potential Gradient",
        eq: "E = −dV / dr ;  V<sub>B</sub> − V<sub>A</sub> = −∫ E · dr",
        units: "E is always perpendicular to equipotential surfaces",
        whenToUse: "Electric field points in the direction of steepest decrease of potential; work on equipotential surface is zero.",
        keywords: ["equipotential", "gradient", "dV/dr", "potential difference", "perpendicular"]
      },
      {
        id: "ch2_dielectric_slab",
        label: "Parallel Plate Capacitor with Dielectric Slab (t < d)",
        eq: "C = ε<sub>0</sub>A / [d − t + (t / K)]",
        units: "For conducting slab (K → ∞): C = ε₀A / (d − t)",
        whenToUse: "3M/5M board favourite! For full slab (t = d), C = Kε₀A/d; for metallic foil (t → 0), C is unchanged.",
        keywords: ["dielectric", "slab", "thickness", "capacitor", "parallel plate", "metallic"]
      },
      {
        id: "ch2_battery_cases",
        label: "Dielectric Insertion: Battery Connected vs Disconnected",
        eq: "V const: Q′ = KQ, U′ = KU ;  Q const: V′ = V/K, U′ = U/K",
        units: "C′ = KC always; E′ = E (ON) vs E′ = E/K (OFF)",
        whenToUse: "Top CBSE 2M/3M trap! Always check first whether the battery stays connected (V constant) or is disconnected (Q constant).",
        keywords: ["battery", "disconnected", "connected", "dielectric", "inserted", "energy"]
      },
      {
        id: "ch2_spherical_cap",
        label: "Isolated Spherical Capacitor & Energy Density",
        eq: "C = 4πε<sub>0</sub>R ;  u<sub>E</sub> = ½ ε<sub>0</sub> E<sup>2</sup>",
        units: "u_E in J m⁻³; Earth (R = 6400 km) has C ≈ 711 μF",
        whenToUse: "Energy in a capacitor is stored in the electric field between plates with uniform energy density ½ε₀E².",
        keywords: ["energy density", "spherical", "capacitor", "isolated", "stored"]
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
      },
      {
        id: "ch3_vector_ohm",
        label: "Current Density, Mobility & Vector Ohm's Law",
        eq: "J = I / A = σ E ;  μ = |v<sub>d</sub>| / E = eτ / m",
        units: "J in A m⁻²; μ in m² V⁻¹ s⁻¹; σ = 1/ρ",
        whenToUse: "J = σE is the microscopic (vector) form of Ohm's law; mobility μ is always positive for both electrons and holes.",
        keywords: ["current density", "mobility", "vector", "conductivity", "drift"]
      },
      {
        id: "ch3_temp_coeff",
        label: "Temperature Dependence of Resistance & Resistivity",
        eq: "R<sub>T</sub> = R<sub>0</sub>[1 + α(T − T<sub>0</sub>)] ;  ρ<sub>T</sub> = ρ<sub>0</sub>(1 + αΔT)",
        units: "α in K⁻¹ or °C⁻¹; α > 0 (metals), α < 0 (semiconductors)",
        whenToUse: "For metals τ decreases with T so ρ rises; for semiconductors n rises exponentially with T so ρ drops (negative α).",
        keywords: ["temperature", "resistivity", "alpha", "nichrome", "manganin", "semiconductor"]
      },
      {
        id: "ch3_power_heat",
        label: "Electrical Power, Joule Heat & Max Power Transfer",
        eq: "P = VI = I<sup>2</sup>R = V<sup>2</sup>/R ;  P<sub>max</sub> = E<sup>2</sup>/(4r) at R = r",
        units: "SI Unit: Watt (W); 1 kWh = 3.6 × 10⁶ J",
        whenToUse: "Use I²R for series bulbs (higher R glows brighter) and V²/R for parallel bulbs (lower R glows brighter).",
        keywords: ["power", "joule", "heat", "bulb", "series", "parallel", "maximum power"]
      },
      {
        id: "ch3_meter_bridge",
        label: "Meter Bridge Unknown Resistance Formula",
        eq: "S = R · (100 − l) / l",
        units: "l in cm from zero end; works on balanced Wheatstone bridge",
        whenToUse: "Keep balance point near 50 cm to minimise percentage error; constantan/manganin wire avoids temperature drift.",
        keywords: ["meter bridge", "balance point", "null point", "jockey", "wheatstone"]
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
      },
      {
        id: "ch4_wire_force",
        label: "Magnetic Force on Current-Carrying Conductor",
        eq: "F = I (L × B) = I L B sinθ",
        units: "SI Unit: Newton (N); Direction by Fleming's Left-Hand Rule",
        whenToUse: "Zero force when wire is parallel to B (θ = 0° or 180°); net force on any closed loop in uniform B is zero.",
        keywords: ["conductor", "force", "magnetic field", "wire", "current carrying"]
      },
      {
        id: "ch4_axis_loop",
        label: "Magnetic Field on Axis & Centre of Circular Loop",
        eq: "B<sub>axis</sub> = μ<sub>0</sub>NIR<sup>2</sup> / [2(R<sup>2</sup> + x<sup>2</sup>)<sup>3/2</sup>] ;  B<sub>c</sub> = μ<sub>0</sub>NI / (2R)",
        units: "SI Unit: Tesla (T); For x ≫ R: B ≈ (μ₀/4π)(2m/x³)",
        whenToUse: "Direction along axis via Right-Hand Thumb Rule; at x = 0 it reduces to centre formula μ₀NI/(2R).",
        keywords: ["circular loop", "axis", "centre", "biot savart", "coil", "radius"]
      },
      {
        id: "ch4_helical_pitch",
        label: "Velocity Selector & Helical Path Pitch",
        eq: "v = E / B ;  p = v<sub>∥</sub> T = (2πm v cosθ) / (qB)",
        units: "Radius of helix r = (mv sinθ)/(qB); T = 2πm/(qB)",
        whenToUse: "When charge enters B at angle θ (≠ 0°, 90°), path is a helix; in crossed E ⊥ B, undeflected particles have v = E/B.",
        keywords: ["helix", "helical", "pitch", "velocity selector", "crossed", "undeflected"]
      },
      {
        id: "ch4_ammeter_voltmeter",
        label: "Galvanometer to Ammeter (Shunt) & Voltmeter",
        eq: "S = I<sub>g</sub> G / (I − I<sub>g</sub>) ;  R<sub>s</sub> = (V / I<sub>g</sub>) − G",
        units: "Ideal ammeter: R = 0; Ideal voltmeter: R = ∞",
        whenToUse: "Ammeter = low-resistance shunt S in parallel; Voltmeter = high resistance R_s in series. Very common 2M/3M numerical!",
        keywords: ["ammeter", "voltmeter", "shunt", "galvanometer", "conversion", "range"]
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
      },
      {
        id: "ch5_dipole_torque",
        label: "Torque & Potential Energy of Magnetic Dipole in B",
        eq: "τ = m × B = mB sinθ ;  U = −mB cosθ",
        units: "m in A m² or J T⁻¹; W = mB(cosθ₁ − cosθ₂)",
        whenToUse: "Exact magnetic analogue of electric dipole: θ = 0° is stable equilibrium (U = −mB), θ = 180° is unstable (U = +mB).",
        keywords: ["magnetic dipole", "torque", "potential energy", "bar magnet", "work"]
      },
      {
        id: "ch5_current_dipole",
        label: "Dipole Moment of Current Loop & Revolving Electron",
        eq: "m = N I A ;  m<sub>e</sub> = e v r / 2 = (e / 2m<sub>e</sub>) L",
        units: "Bohr magneton μ_B = 9.27 × 10⁻²⁴ A m²",
        whenToUse: "Gyromagnetic ratio e/(2m_e) = 8.8 × 10¹⁰ C kg⁻¹; for an electron, magnetic moment m_e is opposite to angular momentum L.",
        keywords: ["bohr magneton", "dipole moment", "revolving electron", "angular momentum", "loop"]
      },
      {
        id: "ch5_susceptibility",
        label: "Magnetic Field B, Intensity H, Permeability & χ",
        eq: "B = μ<sub>0</sub>(H + M) = μH ;  μ<sub>r</sub> = 1 + χ ;  χ = M / H",
        units: "H and M in A m⁻¹; χ and μ_r are dimensionless",
        whenToUse: "Relates magnetising field H to total field B inside a solenoid core; if χ is given, find μ_r = 1 + χ directly.",
        keywords: ["susceptibility", "permeability", "magnetisation", "intensity", "chi"]
      },
      {
        id: "ch5_dia_para_ferro",
        label: "Dia-, Para- & Ferromagnetic Classification",
        eq: "Dia: −1 ≤ χ &lt; 0 ;  Para: 0 &lt; χ ≪ 1 ;  Ferro: χ ≫ 1",
        units: "Superconductor (perfect diamagnet): χ = −1, μ_r = 0",
        whenToUse: "Diamagnets are weakly repelled (T-independent); paramagnets obey Curie's law (χ ∝ 1/T); ferromagnets form domains.",
        keywords: ["diamagnetic", "paramagnetic", "ferromagnetic", "superconductor", "meissner", "domain"]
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
      },
      {
        id: "ch6_induced_charge",
        label: "Induced Current & Total Induced Charge",
        eq: "I = |ε| / R = (N / R) |dΦ / dt| ;  q = N |ΔΦ| / R",
        units: "q in Coulomb (C) — independent of time taken Δt!",
        whenToUse: "Famous CBSE MCQ trap: induced EMF & current depend on how fast flux changes, but total induced charge q = N|ΔΦ|/R does NOT depend on time!",
        keywords: ["induced charge", "induced current", "flux change", "independent of time", "coil"]
      },
      {
        id: "ch6_inductor_combo",
        label: "Inductors in Series & Parallel (No Mutual Coupling)",
        eq: "L<sub>s</sub> = L<sub>1</sub> + L<sub>2</sub> ;  1 / L<sub>p</sub> = 1 / L<sub>1</sub> + 1 / L<sub>2</sub>",
        units: "SI Unit: Henry (H); With coupling M: L_s = L₁ + L₂ ± 2M",
        whenToUse: "Inductors combine just like resistors when placed far apart (M = 0).",
        keywords: ["inductor", "series", "parallel", "equivalent inductance", "henry"]
      },
      {
        id: "ch6_eddy_lenz",
        label: "Lenz's Law & Mechanical-to-Electrical Power",
        eq: "F = B<sup>2</sup>l<sup>2</sup>v / R ;  P<sub>mech</sub> = Fv = B<sup>2</sup>l<sup>2</sup>v<sup>2</sup> / R = P<sub>Joule</sub>",
        units: "Proves Lenz's law is a direct consequence of Conservation of Energy",
        whenToUse: "Use for sliding-rod-on-rails numericals: mechanical work done to pull the rod equals Joule heat dissipated in R.",
        keywords: ["lenz", "conservation of energy", "sliding rod", "power", "rails", "motional"]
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
      },
      {
        id: "ch7_avg_ac",
        label: "Mean (Average) Value of AC Over Half & Full Cycle",
        eq: "I<sub>avg(half)</sub> = 2I<sub>0</sub> / π ≈ 0.637 I<sub>0</sub> ;  I<sub>avg(full)</sub> = 0",
        units: "DC ammeter reads zero on AC; hot-wire ammeter reads I_rms",
        whenToUse: "Always distinguish I_rms = 0.707 I₀ from I_avg(half) = 0.637 I₀; full-cycle average of sinusoidal AC is strictly zero.",
        keywords: ["average value", "mean value", "half cycle", "rms", "peak", "ac"]
      },
      {
        id: "ch7_pure_rlc",
        label: "Phase Relations in Pure R, Pure L & Pure C Circuits",
        eq: "Pure R: φ = 0 ;  Pure L: V leads I by π/2 ;  Pure C: I leads V by π/2",
        units: "Average power in pure L or pure C is P_avg = 0",
        whenToUse: "Mnemonic: CIVIL (in C, I leads V; in L, V leads I). Pure L and pure C draw wattless current with zero power loss.",
        keywords: ["phase", "pure inductor", "pure capacitor", "leads", "lags", "phasor"]
      },
      {
        id: "ch7_q_factor",
        label: "Quality Factor (Sharpness of Resonance) & Bandwidth",
        eq: "Q = ω<sub>0</sub>L / R = (1 / R)√(L / C) = ω<sub>0</sub> / (2Δω)",
        units: "Dimensionless; higher Q → sharper resonance & better tuning",
        whenToUse: "Lower resistance R gives higher Q and sharper current peak; at resonance V_L = V_C = Q · V_source.",
        keywords: ["quality factor", "q factor", "sharpness", "bandwidth", "resonance", "tuning"]
      },
      {
        id: "ch7_wattless",
        label: "Wattless Current & Active Power Component",
        eq: "I<sub>wattless</sub> = I<sub>rms</sub> sinφ ;  I<sub>active</sub> = I<sub>rms</sub> cosφ",
        units: "Power factor cosφ = R / Z (0 ≤ cosφ ≤ 1)",
        whenToUse: "Wattless current consumes zero average power over a cycle (e.g., choke coil in AC circuits).",
        keywords: ["wattless", "power factor", "choke", "active", "cos phi"]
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
      },
      {
        id: "ch8_ampere_maxwell",
        label: "Ampere-Maxwell Circuital Law",
        eq: "∮ B · dl = μ<sub>0</sub>(I<sub>c</sub> + ε<sub>0</sub> dΦ<sub>E</sub> / dt)",
        units: "I_c + I_d is continuous everywhere across capacitor & wires",
        whenToUse: "Resolves the inconsistency of Ampere's law inside a charging capacitor: outside I_c ≠ 0, I_d = 0; between plates I_c = 0, I_d = I_c.",
        keywords: ["ampere maxwell", "displacement current", "charging capacitor", "continuity"]
      },
      {
        id: "ch8_wave_eq",
        label: "Plane EM Wave Equations & E/B Relation",
        eq: "E<sub>y</sub> = E<sub>0</sub> sin(kx − ωt) ;  B<sub>z</sub> = B<sub>0</sub> sin(kx − ωt) ;  E<sub>0</sub> / B<sub>0</sub> = c",
        units: "k = 2π/λ, ω = 2πν, c = ω/k; Direction of propagation = Ê × B̂",
        whenToUse: "Guaranteed 2M/3M CBSE numerical! Extract k, ω, E₀ from given wave equation to find λ, ν, B₀ = E₀/c, and direction Ê × B̂.",
        keywords: ["plane wave", "E0/B0", "sin(kx", "propagation", "transverse", "direction"]
      },
      {
        id: "ch8_intensity",
        label: "Energy Density & Intensity of EM Wave",
        eq: "u<sub>E</sub> = u<sub>B</sub> = ¼ ε<sub>0</sub> E<sub>0</sub><sup>2</sup> ;  u<sub>avg</sub> = ½ ε<sub>0</sub> E<sub>0</sub><sup>2</sup> ;  I = u<sub>avg</sub> c",
        units: "u_avg in J m⁻³; Intensity I in W m⁻²",
        whenToUse: "Electric and magnetic fields share the total EM wave energy equally (50% electric, 50% magnetic).",
        keywords: ["intensity", "energy density", "equal", "em wave", "u_avg"]
      },
      {
        id: "ch8_rad_pressure",
        label: "Momentum & Radiation Pressure of EM Wave",
        eq: "p = U / c (absorbed) ;  P<sub>abs</sub> = I / c ;  P<sub>ref</sub> = 2I / c",
        units: "SI Unit: N m⁻² (Pa); Double momentum transfer on reflection",
        whenToUse: "Complete reflection reverses photon momentum, doubling both momentum delivered (2U/c) and radiation pressure (2I/c).",
        keywords: ["radiation pressure", "momentum", "absorbed", "reflected", "surface"]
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
      },
      {
        id: "ch9_real_apparent",
        label: "Real Depth, Apparent Depth & Normal Shift",
        eq: "n = d<sub>real</sub> / d<sub>app</sub> ;  Shift = t (1 − 1 / n)",
        units: "Valid for near-normal viewing; denser medium appears shallower",
        whenToUse: "Use for coin-in-water / glass slab microscope focusing numericals; shift is towards the observer.",
        keywords: ["apparent depth", "real depth", "normal shift", "glass slab", "tank", "coin"]
      },
      {
        id: "ch9_silvered_lens",
        label: "Lenses Separated by Distance d & Silvered Lens",
        eq: "1 / F = 1 / f<sub>1</sub> + 1 / f<sub>2</sub> − d / (f<sub>1</sub>f<sub>2</sub>) ;  1 / F<sub>eq</sub> = 2 / f<sub>L</sub> + 1 / f<sub>m</sub>",
        units: "For lenses in contact (d = 0): P = P₁ + P₂",
        whenToUse: "When light passes through a lens, reflects off a mirror, and returns through the lens, use 1/F_eq = 2/f_L + 1/f_m (focal length of liquid-mirror combo!).",
        keywords: ["combination", "contact", "separated", "silvered", "liquid", "plane mirror"]
      },
      {
        id: "ch9_thin_prism",
        label: "Small-Angle (Thin) Prism Deviation & Telescope Length",
        eq: "δ = (n − 1) A ;  L<sub>normal</sub> = f<sub>o</sub> + f<sub>e</sub>",
        units: "Thin prism valid for A ≤ 10°; Violet bends most (n_V > n_R)",
        whenToUse: "For normal adjustment (relaxed eye) of astronomical telescope, tube length L = f_o + f_e and M = −f_o/f_e.",
        keywords: ["thin prism", "small angle", "tube length", "normal adjustment", "telescope"]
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
      },
      {
        id: "ch10_intensity_ratio",
        label: "Max/Min Intensity Ratio in Interference",
        eq: "I<sub>max</sub> / I<sub>min</sub> = (√I<sub>1</sub> + √I<sub>2</sub>)<sup>2</sup> / (√I<sub>1</sub> − √I<sub>2</sub>)<sup>2</sup> = (a<sub>1</sub> + a<sub>2</sub>)<sup>2</sup> / (a<sub>1</sub> − a<sub>2</sub>)<sup>2</sup>",
        units: "Slit width w ∝ Intensity I ∝ a²",
        whenToUse: "Top CBSE 2M numerical! If slit width ratio w₁:w₂ is given, take √(w₁/w₂) = a₁/a₂ first, then plug into (a₁+a₂)²/(a₁−a₂)².",
        keywords: ["intensity ratio", "slit width", "Imax", "Imin", "amplitude", "interference"]
      },
      {
        id: "ch10_ydse_medium",
        label: "YDSE in Liquid Medium & Angular Fringe Width",
        eq: "β′ = β / n ;  θ = β / D = λ / d",
        units: "θ in radians; θ is independent of screen distance D",
        whenToUse: "Immersing YDSE apparatus in water (n = 4/3) reduces λ to λ/n, so fringes shrink by factor n!",
        keywords: ["water", "liquid", "immersed", "angular width", "fringe", "ydse"]
      },
      {
        id: "ch10_coherent",
        label: "Path–Phase Relation & Coherent vs Incoherent Addition",
        eq: "Δφ = (2π / λ) Δx ;  I<sub>coh</sub> = 4I<sub>0</sub> cos<sup>2</sup>(φ/2) ;  I<sub>incoh</sub> = I<sub>1</sub> + I<sub>2</sub>",
        units: "Average intensity of interference = 2I₀ (energy conserved!)",
        whenToUse: "Two independent bulbs are incoherent (no sustained pattern, uniform I₁ + I₂); energy is merely redistributed in interference.",
        keywords: ["coherent", "incoherent", "phase difference", "path difference", "sustained"]
      },
      {
        id: "ch10_central_max",
        label: "Single-Slit Central Maximum Width & Angular Width",
        eq: "W<sub>0</sub> = 2λD / a ;  2θ<sub>1</sub> = 2λ / a ;  z<sub>F</sub> = a<sup>2</sup> / λ",
        units: "Central max is TWICE as wide as secondary maxima (λD/a)",
        whenToUse: "If slit width 'a' is halved, central maximum width W₀ DOUBLES and its intensity drops! Classic CBSE conceptual question.",
        keywords: ["central maximum", "single slit", "diffraction", "angular width", "fresnel"]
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
      },
      {
        id: "ch11_work_function",
        label: "Work Function, Threshold Frequency & Wavelength",
        eq: "φ<sub>0</sub> = hν<sub>0</sub> = hc / λ<sub>0</sub> ;  λ<sub>0</sub>(Å) ≈ 12400 / φ<sub>0</sub>(eV)",
        units: "1 eV = 1.6 × 10⁻¹⁹ J; hc ≈ 1240 eV·nm",
        whenToUse: "Photoemission occurs ONLY if ν ≥ ν₀ (equivalently λ ≤ λ₀), regardless of how intense the light is.",
        keywords: ["work function", "threshold", "frequency", "wavelength", "photoemission"]
      },
      {
        id: "ch11_stopping_pot",
        label: "Stopping Potential vs Frequency Graph (Slope & Intercept)",
        eq: "V<sub>0</sub> = (h / e) ν − (φ<sub>0</sub> / e) ;  Slope = h / e",
        units: "Slope h/e ≈ 4.14 × 10⁻¹⁵ V s (same for ALL metals!)",
        whenToUse: "Top CBSE graph question! Graphs for two different metals are parallel straight lines (same slope h/e) with different x-intercepts ν₀.",
        keywords: ["stopping potential", "slope", "intercept", "graph", "cut-off", "parallel"]
      },
      {
        id: "ch11_debroglie_acc",
        label: "de Broglie Wavelength of Accelerated Charged Particle",
        eq: "λ = h / √(2m q V) ;  λ<sub>e</sub> = 12.27 / √V Å",
        units: "For same V: λ ∝ 1/√(mq); For same KE: λ ∝ 1/√m",
        whenToUse: "Guaranteed 2M comparison (proton vs α-particle vs deuteron): check carefully whether same V, same K, or same v is given!",
        keywords: ["de broglie", "accelerated", "potential", "proton", "alpha", "12.27"]
      },
      {
        id: "ch11_photo_laws",
        label: "Photoelectric Intensity vs Saturation Current & K_max",
        eq: "I<sub>sat</sub> ∝ Intensity (for ν &gt; ν<sub>0</sub>) ;  K<sub>max</sub> = eV<sub>0</sub> (indep. of I)",
        units: "Instantaneous emission (< 10⁻⁹ s); 1 photon → 1 electron",
        whenToUse: "Increasing intensity (at fixed ν) raises saturation current ONLY, not V₀ or K_max; increasing ν raises V₀ and K_max.",
        keywords: ["saturation current", "intensity", "photocurrent", "kinetic energy", "stopping"]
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
      },
      {
        id: "ch12_impact_param",
        label: "Rutherford Impact Parameter & Scattering Angle",
        eq: "b = (1 / 4πε<sub>0</sub>) · (Z e<sup>2</sup> cot(θ / 2)) / K",
        units: "Head-on collision: b = 0 → θ = 180° (rebounds back)",
        whenToUse: "Smaller impact parameter b causes larger scattering angle θ; large b passes nearly undeflected (θ ≈ 0°).",
        keywords: ["impact parameter", "rutherford", "scattering", "alpha", "gold foil"]
      },
      {
        id: "ch12_bohr_vel",
        label: "Bohr Orbital Radius, Speed & Time Period Scaling",
        eq: "r<sub>n</sub> = 0.529 (n<sup>2</sup> / Z) Å ;  v<sub>n</sub> = (c / 137)(Z / n) ;  T<sub>n</sub> ∝ n<sup>3</sup> / Z<sup>2</sup>",
        units: "Bohr radius a₀ = 0.529 Å; v₁ = 2.18 × 10⁶ m s⁻¹",
        whenToUse: "Memorise the power laws: r_n ∝ n², v_n ∝ 1/n, T_n ∝ n³, frequency f_n ∝ 1/n³. Asked directly in MCQs!",
        keywords: ["bohr radius", "speed", "velocity", "time period", "orbit", "scaling"]
      },
      {
        id: "ch12_ke_pe_te",
        label: "Kinetic, Potential & Total Energy in Bohr Orbit",
        eq: "K<sub>n</sub> = −E<sub>n</sub> ;  U<sub>n</sub> = 2 E<sub>n</sub> ;  E<sub>n</sub> = −13.6 (Z<sup>2</sup> / n<sup>2</sup>) eV",
        units: "H-atom ground state: E₁ = −13.6 eV, K₁ = +13.6 eV, U₁ = −27.2 eV",
        whenToUse: "Super-frequent 1M/2M question: if E_n = −3.4 eV (n = 2), then K = +3.4 eV and U = −6.8 eV instantly!",
        keywords: ["kinetic energy", "potential energy", "total energy", "ground state", "13.6", "bohr"]
      },
      {
        id: "ch12_spectral_lines",
        label: "Number of Spectral Lines & de Broglie Quantisation",
        eq: "N = n(n − 1) / 2 ;  2πr<sub>n</sub> = nλ ⇒ L = nh / (2π)",
        units: "Lyman (UV, n₁=1), Balmer (Visible, n₁=2), Paschen (IR, n₁=3)",
        whenToUse: "de Broglie standing-wave condition 2πr = nλ gives the 2M derivation of Bohr's second postulate!",
        keywords: ["spectral lines", "lyman", "balmer", "paschen", "standing wave", "quantisation"]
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
      },
      {
        id: "ch13_amu_energy",
        label: "Atomic Mass Unit & Mass-Energy Equivalence",
        eq: "1 u = 1.6605 × 10<sup>−27</sup> kg ≡ 931.5 MeV / c<sup>2</sup>",
        units: "1 MeV = 1.6 × 10⁻¹³ J",
        whenToUse: "Multiply mass defect Δm (in u) directly by 931.5 to get energy in MeV — saves time and avoids calculation errors.",
        keywords: ["amu", "931.5", "mass energy", "einstein", "mev", "unified"]
      },
      {
        id: "ch13_be_per_nucleon",
        label: "Binding Energy & Binding Energy per Nucleon",
        eq: "E<sub>b</sub> = [Z m<sub>p</sub> + (A − Z) m<sub>n</sub> − M<sub>N</sub>] × 931.5 MeV ;  E<sub>bn</sub> = E<sub>b</sub> / A",
        units: "Max E_bn ≈ 8.75 MeV for Fe-56; Plateau 30 < A < 170 (~8 MeV)",
        whenToUse: "Higher E_bn means greater nuclear stability; constancy of E_bn in middle range proves short-range saturation of nuclear force.",
        keywords: ["binding energy", "nucleon", "fe-56", "stability", "mass defect"]
      },
      {
        id: "ch13_q_value",
        label: "Q-Value of Nuclear Reaction (Fission & Fusion)",
        eq: "Q = (M<sub>react</sub> − M<sub>prod</sub>) c<sup>2</sup> = BE<sub>prod</sub> − BE<sub>react</sub>",
        units: "Q > 0: Exothermic (energy released); Q < 0: Endothermic",
        whenToUse: "Watch the sign! With masses it is (Reactants − Products); with Binding Energies it is (Products − Reactants)!",
        keywords: ["q value", "fission", "fusion", "exothermic", "nuclear reaction", "energy released"]
      },
      {
        id: "ch13_nuclear_force",
        label: "Properties of Nuclear Force & Potential Energy Curve",
        eq: "Strongest (100× F<sub>e</sub>), Short-range (2–3 fm), Charge-independent; Repulsive for r &lt; 0.8 fm",
        units: "Minimum PE at r₀ ≈ 0.8 fm; vanishes for r > 3–4 fm",
        whenToUse: "Classic 2M/3M CBSE graph question: PE vs r curve has minimum at r₀ ≈ 0.8 fm; explains why nuclei don't collapse.",
        keywords: ["nuclear force", "short range", "charge independent", "0.8 fm", "saturation", "potential energy"]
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
      },
      {
        id: "ch14_conductivity",
        label: "Electrical Conductivity & Mass Action Law",
        eq: "σ = e (n<sub>e</sub> μ<sub>e</sub> + n<sub>h</sub> μ<sub>h</sub>) ;  n<sub>e</sub> n<sub>h</sub> = n<sub>i</sub><sup>2</sup>",
        units: "σ in S m⁻¹ (Ω⁻¹ m⁻¹); In pure Si: n_e = n_h = n_i",
        whenToUse: "Use n_e n_h = n_i² to find minority carrier concentration after doping; μ_e > μ_h so n-type conducts slightly better.",
        keywords: ["conductivity", "mass action", "intrinsic", "extrinsic", "doping", "minority"]
      },
      {
        id: "ch14_biasing",
        label: "Forward Bias vs Reverse Bias (Depletion Width & Barrier)",
        eq: "FB: V<sub>eff</sub> = V<sub>0</sub> − V (W ↓, I in mA) ;  RB: V<sub>eff</sub> = V<sub>0</sub> + V (W ↑, I in μA)",
        units: "Knee voltage: Si ≈ 0.7 V, Ge ≈ 0.3 V; Dynamic R_d = ΔV/ΔI",
        whenToUse: "In Forward Bias (p to +, n to −), barrier & depletion width shrink and majority carriers flow; in Reverse Bias, tiny μA drift current of minority carriers flows.",
        keywords: ["forward bias", "reverse bias", "depletion", "barrier", "knee voltage", "dynamic resistance"]
      },
      {
        id: "ch14_energy_gap",
        label: "Energy Band Gap Classification (Conductors, SC, Insulators)",
        eq: "Metal: E<sub>g</sub> ≈ 0 ;  Si: 1.1 eV, Ge: 0.7 eV ;  Insulator: E<sub>g</sub> &gt; 3 eV",
        units: "At T = 0 K, pure semiconductor behaves as a perfect insulator",
        whenToUse: "For n-type, donor level lies just below conduction band (~0.01–0.05 eV); for p-type, acceptor level lies just above valence band.",
        keywords: ["energy band", "band gap", "valence", "conduction", "donor", "acceptor", "insulator"]
      },
      {
        id: "ch14_ripple_freq",
        label: "Rectifier Output Ripple Frequency & Filter Action",
        eq: "f<sub>out</sub>(Half-Wave) = f<sub>in</sub> ;  f<sub>out</sub>(Full-Wave) = 2 f<sub>in</sub>",
        units: "For 50 Hz mains: HWR ripple = 50 Hz, FWR ripple = 100 Hz",
        whenToUse: "Classic 1M CBSE MCQ! Capacitor filter connected in parallel with load R_L smooths pulsating DC into steady DC.",
        keywords: ["rectifier", "ripple", "frequency", "half wave", "full wave", "filter", "50 hz"]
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
  { ch: 14, title: "Full-Wave Center-Tap Rectifier Circuit & Waveforms", freq: "3M · Asked 3 times", steps: "Show D₁ conducts in +ve half-cycle and D₂ in −ve half-cycle → unidirectional current through R_L → draw input/output waves." },
  { ch: 2, title: "Electric Potential due to an Electric Dipole at Any Point (r, θ)", freq: "3M · Classic Board Derivation", steps: "Write V = kq(1/r₁ − 1/r₂) → approximate r₁ ≈ r − a cosθ and r₂ ≈ r + a cosθ for r ≫ a → V = kp cosθ / r² (zero on equatorial plane)." },
  { ch: 3, title: "Equivalent EMF & Internal Resistance of Two Cells in Parallel + Wheatstone Bridge", freq: "3M/5M · Very High Priority", steps: "Write I = I₁ + I₂ with I_k = (E_k − V)/r_k → solve for V = E_eq − I r_eq → E_eq/r_eq = E₁/r₁ + E₂/r₂; for Wheatstone apply KVL with I_g = 0." },
  { ch: 4, title: "Biot-Savart Law: Magnetic Field on Axis of a Circular Current Loop", freq: "5M · Asked 3 times", steps: "Take element dl at top & bottom → perpendicular dB cosθ components cancel → integrate dB sinθ = (μ₀I dl / 4πr²)(R/r) → B = μ₀IR² / [2(R²+x²)^(3/2)]." },
  { ch: 4, title: "Force per Unit Length Between Two Parallel Current Wires & 1 Ampere", freq: "3M/5M · Core Board Question", steps: "Field of wire 1 at wire 2 is B₁ = μ₀I₁/(2πd) → force on length L of wire 2 is F = I₂LB₁ → F/L = μ₀I₁I₂/(2πd); same direction attracts." },
  { ch: 5, title: "Bar Magnet as Equivalent Solenoid & Magnetic Dipole Moment of Revolving Electron", freq: "3M · High Priority", steps: "Integrate axial field of thin circular strips of solenoid to get B = (μ₀/4π)(2m/r³); for electron I = e/T = ev/(2πr) → m = IA = evr/2 = (e/2m_e)L." },
  { ch: 6, title: "Self-Inductance of Long Solenoid & Mutual Inductance of Two Coaxial Solenoids", freq: "3M · Asked Repeatedly", steps: "Write B = μ₀nI inside solenoid → total flux NΦ = (nl)(μ₀nIA) = μ₀n²AlI → L = μ₀N²A/l; similarly M = μ₀N₁N₂A/l for coaxial solenoids." },
  { ch: 7, title: "Transformer Principle, Turns Ratio & Four Sources of Energy Loss", freq: "3M/5M · Asked Every Year", steps: "Apply Faraday's law ε_p = −N_p dΦ/dt and ε_s = −N_s dΦ/dt → V_s/V_p = N_s/N_p = I_p/I_s (ideal) → list flux leakage, copper, eddy & hysteresis losses." },
  { ch: 8, title: "Displacement Current & Consistency of Ampere-Maxwell Law", freq: "3M · Conceptual Favourite", steps: "In charging capacitor Φ_E = EA = q/ε₀ → dΦ_E/dt = I_c/ε₀ → I_d = ε₀ dΦ_E/dt = I_c → proves ∮ B·dl = μ₀(I_c + I_d) is consistent across surfaces." },
  { ch: 10, title: "YDSE Fringe Width β = λD/d & Single-Slit Diffraction Minima Condition", freq: "3M/5M · Highest Weightage Ch 10", steps: "Path difference Δx = y d / D → equate to nλ for bright fringes → β = y_(n+1) − y_n = λD/d; for single slit divide width 'a' into pairs → a sinθ = nλ for minima." },
  { ch: 11, title: "Einstein's Photoelectric Equation & Failure of Wave Theory", freq: "3M · Guaranteed Board Topic", steps: "Energy of 1 photon hν = φ₀ + K_max → eV₀ = hν − hν₀ → explains threshold ν₀, instant emission & K_max independence of intensity (wave theory fails all 3)." },
  { ch: 12, title: "Bohr's Theory of Hydrogen Atom: Orbital Radius r_n & Total Energy E_n", freq: "5M · Asked 3 times", steps: "Equate mv²/r = ke²/r² and mvr = nh/(2π) → solve r_n = ε₀n²h²/(πme²) ∝ n² → substitute into E_n = K + U = −ke²/(2r_n) = −13.6/n² eV." },
  { ch: 13, title: "Nuclear Density Independence of A & Binding Energy Curve (Fission/Fusion)", freq: "3M · Board Classic", steps: "Use R = R₀A^(1/3) → V = (4/3)πR₀³A → ρ = (A·m)/(4/3 π R₀³ A) = 3m/(4πR₀³) ≈ 2.3×10¹⁷ kg/m³ (independent of A); explain fission & fusion via rising E_bn." },
  { ch: 14, title: "Formation of Depletion Region & Potential Barrier in p-n Junction Diode", freq: "3M · Asked Every Year", steps: "Concentration gradient drives diffusion of holes (p→n) & electrons (n→p) → exposes immobile donor (+)/acceptor (−) ions → creates E-field & drift current until I_drift = I_diff." }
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
  },
  {
    exp: "7. Focal Length of Concave Mirror (u–v & 1/u–1/v Graph)",
    apparatus: "Optical Bench, Concave Mirror, Two Optical Needles, Knitting Needle",
    viva: [
      "Q: Why must the object needle be placed beyond the focus F? A: Only when u > f does a concave mirror form a real, inverted image whose parallax can be removed on an optical bench.",
      "Q: What is the shape of the u vs v graph and 1/u vs 1/v graph? A: u–v is a rectangular hyperbola; 1/u–1/v is a straight line with slope −1 and intercepts 1/f."
    ]
  },
  {
    exp: "8. Conversion of Galvanometer into Ammeter & Voltmeter",
    apparatus: "Weston Galvanometer, Low Resistance Shunt Wire / High Resistance Box, Standard Ammeter/Voltmeter, Battery",
    viva: [
      "Q: Why is a shunt connected in parallel to make an ammeter? A: It bypasses most of the circuit current and lowers net resistance so the ammeter doesn't alter circuit current.",
      "Q: What happens if a voltmeter is connected in series? A: Its very high resistance drops circuit current nearly to zero, though it will not burn out."
    ]
  },
  {
    exp: "9. Refractive Index of Liquid using Convex Lens & Plane Mirror",
    apparatus: "Convex Lens, Plane Mirror, Stand with Optical Needle, Water/Liquid, Plumb Line",
    viva: [
      "Q: What type of lens is formed by the water layer between the convex lens and plane mirror? A: A plano-concave lens of focal length f_w (negative), found via 1/F = 1/f_g + 1/f_w.",
      "Q: Why must the needle tip coincide with its own inverted image? A: Rays strike the plane mirror normally and retrace their path, so the needle lies at the exact combined focus F."
    ]
  },
  {
    exp: "10. p-n Junction Diode I–V Characteristics (Forward & Reverse Bias)",
    apparatus: "p-n Junction Diode Kit, Milliammeter (FB), Microammeter (RB), Voltmeter, DC Power Supply",
    viva: [
      "Q: Why do we use a milliammeter in forward bias but a microammeter in reverse bias? A: Forward current is due to majority carriers (mA range), whereas reverse saturation current is due to minority carriers (μA range).",
      "Q: What is knee (cut-in) voltage? A: The forward voltage (~0.7 V for Si, ~0.3 V for Ge) beyond which forward current rises sharply."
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
  const isC11 = String(q?.id || "").startsWith("C11_") || (typeof window !== "undefined" && window.__ACTIVE_CLASS__ === "11");
  const bank = isC11 ? CLASS11_CHAPTER_FORMULAS : CHAPTER_FORMULAS;
  const ch = bank[Number(q.chapter_no)];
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
  for (const bank of [CHAPTER_FORMULAS, CLASS11_CHAPTER_FORMULAS]) {
    for (const [chNo, ch] of Object.entries(bank)) {
      const f = ch.formulas.find((item) => item.id === formulaId);
      if (f) return { ...f, chapterNo: Number(chNo), chapterName: ch.name, theme: ch.theme, accent: ch.accent };
    }
  }
  return null;
}

export function getQuestionHint(q) {
  const isC11 = String(q?.id || "").startsWith("C11_") || (typeof window !== "undefined" && window.__ACTIVE_CLASS__ === "11");
  const ch = (isC11 ? CLASS11_CHAPTER_FORMULAS : CHAPTER_FORMULAS)[Number(q.chapter_no)];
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
  "f<sub>out, half</sub> = f<sub>in</sub> ;  f<sub>out, full</sub> = 2 f<sub>in</sub>": "f_{\\text{out, half}} = f_{\\text{in}}, \\quad f_{\\text{out, full}} = 2f_{\\text{in}}",
  "U = −p · E = −pE cosθ ;  W = pE(cosθ<sub>1</sub> − cosθ<sub>2</sub>)": "U = -\\vec{p}\\cdot\\vec{E} = -pE\\cos\\theta, \\quad W = pE(\\cos\\theta_1 - \\cos\\theta_2)",
  "λ = dq / dl ;  σ = dq / dS ;  ρ = dq / dV": "\\lambda = \\dfrac{dq}{dl}, \\quad \\sigma = \\dfrac{dq}{dS}, \\quad \\rho = \\dfrac{dq}{dV}",
  "E<sub>out</sub> = kQ / r<sup>2</sup> ;  E<sub>surf</sub> = σ / ε<sub>0</sub> ;  E<sub>in</sub> = 0": "E_{\\text{out}} = \\dfrac{kQ}{r^2}\\;(r>R), \\quad E_{\\text{surf}} = \\dfrac{\\sigma}{\\varepsilon_0}, \\quad E_{\\text{in}} = 0\\;(r<R)",
  "E = −dV / dr ;  V<sub>B</sub> − V<sub>A</sub> = −∫ E · dr": "E = -\\dfrac{dV}{dr}, \\quad V_B - V_A = -\\int_A^B \\vec{E}\\cdot d\\vec{r}",
  "C = ε<sub>0</sub>A / [d − t + (t / K)]": "C = \\dfrac{\\varepsilon_0 A}{d - t + \\dfrac{t}{K}}",
  "V const: Q′ = KQ, U′ = KU ;  Q const: V′ = V/K, U′ = U/K": "\\text{Battery ON: } Q'=KQ,\\; U'=KU \\quad | \\quad \\text{OFF: } V'=\\dfrac{V}{K},\\; U'=\\dfrac{U}{K}",
  "C = 4πε<sub>0</sub>R ;  u<sub>E</sub> = ½ ε<sub>0</sub> E<sup>2</sup>": "C = 4\\pi\\varepsilon_0 R, \\quad u_E = \\dfrac{1}{2}\\varepsilon_0 E^2",
  "J = I / A = σ E ;  μ = |v<sub>d</sub>| / E = eτ / m": "\\vec{J} = \\dfrac{I}{A}\\hat{n} = \\sigma \\vec{E}, \\quad \\mu = \\dfrac{|v_d|}{E} = \\dfrac{e\\tau}{m}",
  "R<sub>T</sub> = R<sub>0</sub>[1 + α(T − T<sub>0</sub>)] ;  ρ<sub>T</sub> = ρ<sub>0</sub>(1 + αΔT)": "R_T = R_0\\left[1 + \\alpha(T - T_0)\\right], \\quad \\rho_T = \\rho_0(1 + \\alpha\\Delta T)",
  "P = VI = I<sup>2</sup>R = V<sup>2</sup>/R ;  P<sub>max</sub> = E<sup>2</sup>/(4r) at R = r": "P = VI = I^2 R = \\dfrac{V^2}{R}, \\quad P_{\\max} = \\dfrac{\\mathcal{E}^2}{4r}\\;(\\text{at } R=r)",
  "S = R · (100 − l) / l": "S = R\\left(\\dfrac{100 - l}{l}\\right)",
  "F = I (L × B) = I L B sinθ": "\\vec{F} = I(\\vec{L} \\times \\vec{B}), \\quad F = ILB\\sin\\theta",
  "B<sub>axis</sub> = μ<sub>0</sub>NIR<sup>2</sup> / [2(R<sup>2</sup> + x<sup>2</sup>)<sup>3/2</sup>] ;  B<sub>c</sub> = μ<sub>0</sub>NI / (2R)": "B_{\\text{axis}} = \\dfrac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}, \\quad B_{\\text{centre}} = \\dfrac{\\mu_0 N I}{2R}",
  "v = E / B ;  p = v<sub>∥</sub> T = (2πm v cosθ) / (qB)": "v = \\dfrac{E}{B}, \\quad p = v_\\parallel T = \\dfrac{2\\pi m v \\cos\\theta}{qB}",
  "S = I<sub>g</sub> G / (I − I<sub>g</sub>) ;  R<sub>s</sub> = (V / I<sub>g</sub>) − G": "S = \\dfrac{I_g G}{I - I_g}\\;(\\text{parallel}), \\quad R_s = \\dfrac{V}{I_g} - G\\;(\\text{series})",
  "τ = m × B = mB sinθ ;  U = −mB cosθ": "\\vec{\\tau} = \\vec{m}\\times\\vec{B} = mB\\sin\\theta, \\quad U = -\\vec{m}\\cdot\\vec{B} = -mB\\cos\\theta",
  "m = N I A ;  m<sub>e</sub> = e v r / 2 = (e / 2m<sub>e</sub>) L": "m = N I A, \\quad m_e = \\dfrac{evr}{2} = \\dfrac{e}{2m_e}L, \\quad \\mu_B = \\dfrac{eh}{4\\pi m_e}",
  "B = μ<sub>0</sub>(H + M) = μH ;  μ<sub>r</sub> = 1 + χ ;  χ = M / H": "B = \\mu_0(H + M) = \\mu H, \\quad \\mu_r = \\dfrac{\\mu}{\\mu_0} = 1 + \\chi, \\quad \\chi = \\dfrac{M}{H}",
  "Dia: −1 ≤ χ &lt; 0 ;  Para: 0 &lt; χ ≪ 1 ;  Ferro: χ ≫ 1": "\\text{Dia: } -1 \\le \\chi < 0 \\quad | \\quad \\text{Para: } 0 < \\chi \\ll 1 \\quad | \\quad \\text{Ferro: } \\chi \\gg 1",
  "I = |ε| / R = (N / R) |dΦ / dt| ;  q = N |ΔΦ| / R": "I = \\dfrac{|\\varepsilon|}{R} = \\dfrac{N}{R}\\left|\\dfrac{d\\Phi_B}{dt}\\right|, \\quad q = \\dfrac{N\\,|\\Delta\\Phi_B|}{R}",
  "L<sub>s</sub> = L<sub>1</sub> + L<sub>2</sub> ;  1 / L<sub>p</sub> = 1 / L<sub>1</sub> + 1 / L<sub>2</sub>": "L_s = L_1 + L_2, \\quad \\dfrac{1}{L_p} = \\dfrac{1}{L_1} + \\dfrac{1}{L_2}",
  "F = B<sup>2</sup>l<sup>2</sup>v / R ;  P<sub>mech</sub> = Fv = B<sup>2</sup>l<sup>2</sup>v<sup>2</sup> / R = P<sub>Joule</sub>": "F = \\dfrac{B^2 l^2 v}{R}, \\quad P_{\\text{mech}} = Fv = \\dfrac{B^2 l^2 v^2}{R} = I^2 R",
  "I<sub>avg(half)</sub> = 2I<sub>0</sub> / π ≈ 0.637 I<sub>0</sub> ;  I<sub>avg(full)</sub> = 0": "I_{\\text{avg (half)}} = \\dfrac{2I_0}{\\pi} \\approx 0.637\\,I_0, \\quad I_{\\text{avg (full)}} = 0",
  "Pure R: φ = 0 ;  Pure L: V leads I by π/2 ;  Pure C: I leads V by π/2": "\\text{Pure } R:\\; \\phi=0 \\quad | \\quad \\text{Pure } L:\\; V \\text{ leads } I \\text{ by } \\dfrac{\\pi}{2} \\quad | \\quad \\text{Pure } C:\\; I \\text{ leads } V \\text{ by } \\dfrac{\\pi}{2}",
  "Q = ω<sub>0</sub>L / R = (1 / R)√(L / C) = ω<sub>0</sub> / (2Δω)": "Q = \\dfrac{\\omega_0 L}{R} = \\dfrac{1}{R}\\sqrt{\\dfrac{L}{C}} = \\dfrac{\\omega_0}{\\Delta\\omega}",
  "I<sub>wattless</sub> = I<sub>rms</sub> sinφ ;  I<sub>active</sub> = I<sub>rms</sub> cosφ": "I_{\\text{wattless}} = I_{\\text{rms}}\\sin\\phi, \\quad I_{\\text{active}} = I_{\\text{rms}}\\cos\\phi",
  "∮ B · dl = μ<sub>0</sub>(I<sub>c</sub> + ε<sub>0</sub> dΦ<sub>E</sub> / dt)": "\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\!\\left(I_c + \\varepsilon_0 \\dfrac{d\\Phi_E}{dt}\\right)",
  "E<sub>y</sub> = E<sub>0</sub> sin(kx − ωt) ;  B<sub>z</sub> = B<sub>0</sub> sin(kx − ωt) ;  E<sub>0</sub> / B<sub>0</sub> = c": "E_y = E_0\\sin(kx-\\omega t), \\quad B_z = B_0\\sin(kx-\\omega t), \\quad \\dfrac{E_0}{B_0} = c",
  "u<sub>E</sub> = u<sub>B</sub> = ¼ ε<sub>0</sub> E<sub>0</sub><sup>2</sup> ;  u<sub>avg</sub> = ½ ε<sub>0</sub> E<sub>0</sub><sup>2</sup> ;  I = u<sub>avg</sub> c": "u_{\\text{avg}} = \\dfrac{1}{2}\\varepsilon_0 E_0^2 = \\dfrac{B_0^2}{2\\mu_0} = \\varepsilon_0 E_{\\text{rms}}^2, \\quad I = u_{\\text{avg}}\\,c",
  "p = U / c (absorbed) ;  P<sub>abs</sub> = I / c ;  P<sub>ref</sub> = 2I / c": "p_{\\text{abs}} = \\dfrac{U}{c}, \\quad P_{\\text{abs}} = \\dfrac{I}{c}, \\quad P_{\\text{ref}} = \\dfrac{2I}{c}",
  "n = d<sub>real</sub> / d<sub>app</sub> ;  Shift = t (1 − 1 / n)": "n = \\dfrac{d_{\\text{real}}}{d_{\\text{app}}}, \\quad \\Delta t = t\\left(1 - \\dfrac{1}{n}\\right)",
  "1 / F = 1 / f<sub>1</sub> + 1 / f<sub>2</sub> − d / (f<sub>1</sub>f<sub>2</sub>) ;  1 / F<sub>eq</sub> = 2 / f<sub>L</sub> + 1 / f<sub>m</sub>": "\\dfrac{1}{F} = \\dfrac{1}{f_1} + \\dfrac{1}{f_2} - \\dfrac{d}{f_1 f_2}, \\quad \\dfrac{1}{F_{\\text{eq}}} = \\dfrac{2}{f_L} + \\dfrac{1}{f_m}",
  "δ = (n − 1) A ;  L<sub>normal</sub> = f<sub>o</sub> + f<sub>e</sub>": "\\delta = (n - 1)A, \\quad L_{\\text{normal}} = f_o + f_e, \\quad L_D = f_o + \\dfrac{f_e D}{f_e + D}",
  "I<sub>max</sub> / I<sub>min</sub> = (√I<sub>1</sub> + √I<sub>2</sub>)<sup>2</sup> / (√I<sub>1</sub> − √I<sub>2</sub>)<sup>2</sup> = (a<sub>1</sub> + a<sub>2</sub>)<sup>2</sup> / (a<sub>1</sub> − a<sub>2</sub>)<sup>2</sup>": "\\dfrac{I_{\\max}}{I_{\\min}} = \\left(\\dfrac{\\sqrt{I_1}+\\sqrt{I_2}}{\\sqrt{I_1}-\\sqrt{I_2}}\\right)^2 = \\left(\\dfrac{a_1+a_2}{a_1-a_2}\\right)^2",
  "β′ = β / n ;  θ = β / D = λ / d": "\\beta' = \\dfrac{\\beta}{n} = \\dfrac{\\lambda D}{n d}, \\quad \\theta = \\dfrac{\\beta}{D} = \\dfrac{\\lambda}{d}",
  "Δφ = (2π / λ) Δx ;  I<sub>coh</sub> = 4I<sub>0</sub> cos<sup>2</sup>(φ/2) ;  I<sub>incoh</sub> = I<sub>1</sub> + I<sub>2</sub>": "\\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x, \\quad I_{\\text{coh}} = 4I_0\\cos^2\\!\\left(\\dfrac{\\phi}{2}\\right), \\quad I_{\\text{incoh}} = I_1 + I_2",
  "W<sub>0</sub> = 2λD / a ;  2θ<sub>1</sub> = 2λ / a ;  z<sub>F</sub> = a<sup>2</sup> / λ": "W_0 = \\dfrac{2\\lambda D}{a}, \\quad 2\\theta_1 = \\dfrac{2\\lambda}{a}, \\quad z_F = \\dfrac{a^2}{\\lambda}",
  "φ<sub>0</sub> = hν<sub>0</sub> = hc / λ<sub>0</sub> ;  λ<sub>0</sub>(Å) ≈ 12400 / φ<sub>0</sub>(eV)": "\\phi_0 = h\\nu_0 = \\dfrac{hc}{\\lambda_0}, \\quad \\lambda_0\\,(\\text{\\AA}) \\approx \\dfrac{12400}{\\phi_0\\,(\\text{eV})}",
  "V<sub>0</sub> = (h / e) ν − (φ<sub>0</sub> / e) ;  Slope = h / e": "V_0 = \\left(\\dfrac{h}{e}\\right)\\nu - \\dfrac{\\phi_0}{e}, \\quad \\text{Slope} = \\dfrac{h}{e}",
  "λ = h / √(2m q V) ;  λ<sub>e</sub> = 12.27 / √V Å": "\\lambda = \\dfrac{h}{\\sqrt{2mqV}}, \\quad \\lambda_e = \\dfrac{12.27}{\\sqrt{V}}\\;\\text{\\AA} = \\dfrac{1.227}{\\sqrt{V}}\\;\\text{nm}",
  "I<sub>sat</sub> ∝ Intensity (for ν &gt; ν<sub>0</sub>) ;  K<sub>max</sub> = eV<sub>0</sub> (indep. of I)": "I_{\\text{sat}} \\propto \\text{Intensity}\\;(\\nu > \\nu_0), \\quad K_{\\max} = eV_0 \\text{ (independent of Intensity)}",
  "b = (1 / 4πε<sub>0</sub>) · (Z e<sup>2</sup> cot(θ / 2)) / K": "b = \\dfrac{1}{4\\pi\\varepsilon_0}\\,\\dfrac{Ze^2\\cot(\\theta/2)}{K}",
  "r<sub>n</sub> = 0.529 (n<sup>2</sup> / Z) Å ;  v<sub>n</sub> = (c / 137)(Z / n) ;  T<sub>n</sub> ∝ n<sup>3</sup> / Z<sup>2</sup>": "r_n = 0.529\\,\\dfrac{n^2}{Z}\\;\\text{\\AA}, \\quad v_n = \\dfrac{c}{137}\\dfrac{Z}{n}, \\quad T_n \\propto \\dfrac{n^3}{Z^2}",
  "K<sub>n</sub> = −E<sub>n</sub> ;  U<sub>n</sub> = 2 E<sub>n</sub> ;  E<sub>n</sub> = −13.6 (Z<sup>2</sup> / n<sup>2</sup>) eV": "K_n = -E_n, \\quad U_n = 2E_n, \\quad E_n = -13.6\\,\\dfrac{Z^2}{n^2}\\;\\text{eV}",
  "N = n(n − 1) / 2 ;  2πr<sub>n</sub> = nλ ⇒ L = nh / (2π)": "N_{\\text{lines}} = \\dfrac{n(n-1)}{2}, \\quad 2\\pi r_n = n\\lambda \\implies L = \\dfrac{nh}{2\\pi}",
  "1 u = 1.6605 × 10<sup>−27</sup> kg ≡ 931.5 MeV / c<sup>2</sup>": "1\\;\\text{u} = 1.6605\\times 10^{-27}\\;\\text{kg} \\equiv 931.5\\;\\text{MeV}/c^2, \\quad E = \\Delta m\\,c^2",
  "E<sub>b</sub> = [Z m<sub>p</sub> + (A − Z) m<sub>n</sub> − M<sub>N</sub>] × 931.5 MeV ;  E<sub>bn</sub> = E<sub>b</sub> / A": "E_b = \\left[Zm_p + (A-Z)m_n - M_N\\right]c^2, \\quad E_{bn} = \\dfrac{E_b}{A}",
  "Q = (M<sub>react</sub> − M<sub>prod</sub>) c<sup>2</sup> = BE<sub>prod</sub> − BE<sub>react</sub>": "Q = (M_{\\text{react}} - M_{\\text{prod}})\\,c^2 = \\text{BE}_{\\text{prod}} - \\text{BE}_{\\text{react}}",
  "Strongest (100× F<sub>e</sub>), Short-range (2–3 fm), Charge-independent; Repulsive for r &lt; 0.8 fm": "r < 0.8\\;\\text{fm}:\\;\\text{Repulsive} \\quad | \\quad 0.8 < r < 3\\;\\text{fm}:\\;\\text{Strongly Attractive}",
  "σ = e (n<sub>e</sub> μ<sub>e</sub> + n<sub>h</sub> μ<sub>h</sub>) ;  n<sub>e</sub> n<sub>h</sub> = n<sub>i</sub><sup>2</sup>": "\\sigma = e(n_e \\mu_e + n_h \\mu_h), \\quad n_e n_h = n_i^2",
  "FB: V<sub>eff</sub> = V<sub>0</sub> − V (W ↓, I in mA) ;  RB: V<sub>eff</sub> = V<sub>0</sub> + V (W ↑, I in μA)": "\\text{Forward: } V_{\\text{eff}} = V_0 - V\\;(W\\downarrow) \\quad | \\quad \\text{Reverse: } V_{\\text{eff}} = V_0 + V\\;(W\\uparrow)",
  "Metal: E<sub>g</sub> ≈ 0 ;  Si: 1.1 eV, Ge: 0.7 eV ;  Insulator: E<sub>g</sub> &gt; 3 eV": "\\text{Metal: } E_g \\approx 0 \\quad | \\quad \\text{Semiconductor: } E_g < 3\\;\\text{eV} \\quad | \\quad \\text{Insulator: } E_g > 3\\;\\text{eV}",
  "f<sub>out</sub>(Half-Wave) = f<sub>in</sub> ;  f<sub>out</sub>(Full-Wave) = 2 f<sub>in</sub>": "f_{\\text{out}}\\,(\\text{HWR}) = f_{\\text{in}}, \\quad f_{\\text{out}}\\,(\\text{FWR}) = 2 f_{\\text{in}}",
  // ── Class XI NCERT Formula Vault (112 formulas, 14 chapters) ──
  "D = b / θ ;  1″ = 4.85 × 10⁻⁶ rad": "D = \\dfrac{b}{\\theta}, \\quad 1'' = 4.85\\times 10^{-6}\\;\\text{rad}",
  "n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ": "n_2 = n_1 \\left(\\dfrac{M_1}{M_2}\\right)^a \\left(\\dfrac{L_1}{L_2}\\right)^b \\left(\\dfrac{T_1}{T_2}\\right)^c",
  "[LHS] = [Each Term on RHS] ;  [sin θ] = [M⁰L⁰T⁰]": "[\\text{LHS}] = [\\text{Each Term on RHS}], \\quad [\\theta] = [M^0 L^0 T^0]",
  "Δa_mean = Σ|aᵢ − a_mean|/n ;  δa% = (Δa_mean / a_mean) × 100%": "\\Delta a_{\\text{mean}} = \\dfrac{1}{n}\\sum_{i=1}^n |a_i - a_{\\text{mean}}|, \\quad \\delta a\\% = \\dfrac{\\Delta a_{\\text{mean}}}{a_{\\text{mean}}}\\times 100\\%",
  "Z = A ± B  ⇒  ΔZ = ΔA + ΔB": "Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B",
  "Z = Aᵖ B^q / Cʳ  ⇒  ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)": "Z = \\dfrac{A^p B^q}{C^r} \\implies \\dfrac{\\Delta Z}{Z} = p\\dfrac{\\Delta A}{A} + q\\dfrac{\\Delta B}{B} + r\\dfrac{\\Delta C}{C}",
  "LC_vernier = 1 MSD − 1 VSD ;  LC_screw = Pitch / N": "\\text{LC}_{\\text{vernier}} = 1\\,\\text{MSD} - 1\\,\\text{VSD}, \\quad \\text{LC}_{\\text{screw}} = \\dfrac{\\text{Pitch}}{N_{\\text{circular}}}",
  "+/− → least decimal places ;  ×/÷ → least significant figures": "\\text{Add/Sub} \\to \\text{least decimal places} \\quad | \\quad \\text{Mul/Div} \\to \\text{least sig. figs.}",
  "v_avg = Δx/Δt ;  v = dx/dt ;  a = dv/dt = v(dv/dx)": "v_{\\text{avg}} = \\dfrac{\\Delta x}{\\Delta t}, \\quad v = \\dfrac{dx}{dt}, \\quad a = \\dfrac{dv}{dt} = v\\dfrac{dv}{dx}",
  "Equal dist: v_avg = 2v₁v₂/(v₁+v₂) ;  Equal time: v_avg = (v₁+v₂)/2": "v_{\\text{avg (eq. dist)}} = \\dfrac{2v_1 v_2}{v_1 + v_2}, \\quad v_{\\text{avg (eq. time)}} = \\dfrac{v_1 + v_2}{2}",
  "v = u + at ;  s = ut + ½at² ;  v² = u² + 2as": "v = u + at, \\quad s = ut + \\dfrac{1}{2}at^2, \\quad v^2 - u^2 = 2as",
  "sₙ = u + (a/2)(2n − 1)": "s_n = u + \\dfrac{a}{2}(2n - 1)",
  "d_s = u² / (2a) ;  d_total = u t_r + u² / (2a)": "d_s = \\dfrac{u^2}{2a}, \\quad d_{\\text{total}} = u\\,t_r + \\dfrac{u^2}{2a}",
  "H_max = u²/(2g) ;  T_flight = 2u/g ;  t_fall = √(2h/g)": "H_{\\max} = \\dfrac{u^2}{2g}, \\quad T_{\\text{flight}} = \\dfrac{2u}{g}, \\quad v = \\sqrt{2gh}",
  "Slope(x–t) = v ;  Slope(v–t) = a ;  Area(v–t) = Δx ;  Area(a–t) = Δv": "\\text{Slope}(x\\text{–}t) = v, \\quad \\text{Slope}(v\\text{–}t) = a, \\quad \\text{Area}(v\\text{–}t) = \\Delta x",
  "v_AB = v_A − v_B ;  x_AB(t) = (x_A0 − x_B0) + (v_A − v_B)t": "v_{AB} = v_A - v_B, \\quad x_{AB}(t) = x_{AB}(0) + v_{AB}\\,t",
  "R = √(A² + B² + 2AB cosθ) ;  tanα = B sinθ / (A + B cosθ)": "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\quad \\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}",
  "A · B = AB cosθ ;  |A × B| = AB sinθ ;  A ⊥ B ⇔ A · B = 0": "\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta, \\quad |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta",
  "y = x tanθ − (g x²) / (2 u² cos²θ) = x tanθ (1 − x/R)": "y = x\\tan\\theta - \\dfrac{g x^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\!\\left(1 - \\dfrac{x}{R}\\right)",
  "T = 2u sinθ/g ;  H = u² sin²θ/(2g) ;  R = u² sin(2θ)/g": "T = \\dfrac{2u\\sin\\theta}{g}, \\quad H = \\dfrac{u^2\\sin^2\\theta}{2g}, \\quad R = \\dfrac{u^2\\sin(2\\theta)}{g}",
  "T = √(2h/g) ;  R = u √(2h/g) ;  v = √(u² + 2gh)": "T = \\sqrt{\\dfrac{2h}{g}}, \\quad R = u\\sqrt{\\dfrac{2h}{g}}, \\quad v = \\sqrt{u^2 + 2gh}",
  "v_rm = v_r − v_m ;  Shortest time: t = d/v_b ;  Shortest path: sinθ = v_r/v_b": "\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m, \\quad t_{\\min} = \\dfrac{d}{v_b}, \\quad \\sin\\theta_{\\text{drift}=0} = \\dfrac{v_r}{v_b}",
  "v = ωr ;  a_c = v²/r = ω²r = 4π²ν²r": "v = \\omega r, \\quad a_c = \\dfrac{v^2}{r} = \\omega^2 r = 4\\pi^2 \\nu^2 r",
  "a_net = √(a_c² + a_t²) ;  a_t = dv/dt = αr ;  tanφ = a_c / a_t": "a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}, \\quad a_t = \\dfrac{dv}{dt} = \\alpha r",
  "p = m v ;  F = dp/dt = m a (for constant m)": "\\vec{p} = m\\vec{v}, \\quad \\vec{F} = \\dfrac{d\\vec{p}}{dt} = m\\vec{a}",
  "J = F_avg Δt = ∫ F dt = Δp = m(v − u)": "\\vec{J} = \\vec{F}_{\\text{avg}}\\Delta t = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = m(\\vec{v} - \\vec{u})",
  "F_ext = 0  ⇒  Σp_i = Σp_f ;  v_recoil = −(m v) / M": "\\vec{F}_{\\text{ext}} = 0 \\implies \\sum \\vec{p}_i = \\sum \\vec{p}_f, \\quad v_{\\text{recoil}} = -\\dfrac{mv}{M}",
  "Up: N = m(g + a) ;  Down: N = m(g − a) ;  Free fall: N = 0": "N_{\\text{up}} = m(g + a), \\quad N_{\\text{down}} = m(g - a), \\quad N_{\\text{free fall}} = 0",
  "a = (m₂ − m₁)g / (m₁ + m₂) ;  T = 2m₁m₂ g / (m₁ + m₂)": "a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2}, \\quad T = \\dfrac{2m_1 m_2 g}{m_1 + m_2}",
  "f_s ≤ μ_s N ;  f_k = μ_k N ;  tanθ_r = μ_s": "f_s \\le \\mu_s N, \\quad f_k = \\mu_k N, \\quad \\tan\\theta_{\\text{repose}} = \\mu_s",
  "v_max = √(μ_s R g) ;  Cyclist lean: tanθ = v² / (Rg)": "v_{\\max} = \\sqrt{\\mu_s R g}, \\quad \\tan\\theta_{\\text{cyclist}} = \\dfrac{v^2}{Rg}",
  "v_opt = √(Rg tanθ) ;  v_max = √[Rg (μ_s + tanθ) / (1 − μ_s tanθ)]": "v_{\\text{opt}} = \\sqrt{Rg\\tan\\theta}, \\quad v_{\\max} = \\sqrt{Rg\\,\\dfrac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}",
  "W = F · s = Fs cosθ ;  W = ∫ F(x) dx = Area(F–x)": "W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta, \\quad W = \\int_{x_1}^{x_2} F(x)\\,dx",
  "W_net = ΔK = ½mv² − ½mu² ;  K = p² / (2m)": "W_{\\text{net}} = \\Delta K = \\dfrac{1}{2}mv^2 - \\dfrac{1}{2}mu^2, \\quad K = \\dfrac{p^2}{2m}",
  "F = −dU / dx ;  ΔU = −W_conservative ;  U_g = mgh": "F = -\\dfrac{dU}{dx}, \\quad \\Delta U = -W_{\\text{cons}}, \\quad U_g = mgh",
  "F_s = −kx ;  U_s = ½ k x² ;  W_ext = ½ k (x₂² − x₁²)": "F_s = -kx, \\quad U_s = \\dfrac{1}{2}kx^2, \\quad W_{\\text{ext}} = \\dfrac{1}{2}k(x_2^2 - x_1^2)",
  "v_bottom ≥ √(5gR) ;  v_top ≥ √(gR) ;  T_bottom − T_top = 6mg": "v_{\\text{bottom}} \\ge \\sqrt{5gR}, \\quad v_{\\text{top}} \\ge \\sqrt{gR}, \\quad T_{\\text{bottom}} - T_{\\text{top}} = 6mg",
  "P_avg = W / t ;  P_inst = dW/dt = F · v = Fv cosθ": "P_{\\text{avg}} = \\dfrac{W}{t}, \\quad P_{\\text{inst}} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta",
  "v₁ = [(m₁−m₂)u₁ + 2m₂u₂]/(m₁+m₂) ;  e = (v₂−v₁)/(u₁−u₂) = 1": "v_1 = \\dfrac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2}, \\quad e = \\dfrac{v_2 - v_1}{u_1 - u_2} = 1",
  "v_c = (m₁u₁ + m₂u₂)/(m₁+m₂) ;  ΔK_loss = ½ [m₁m₂/(m₁+m₂)](u₁ − u₂)²": "v_c = \\dfrac{m_1 u_1 + m_2 u_2}{m_1 + m_2}, \\quad \\Delta K_{\\text{loss}} = \\dfrac{1}{2}\\dfrac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2",
  "R_cm = Σ(mᵢrᵢ)/M ;  V_cm = Σ(mᵢvᵢ)/M ;  F_ext = M a_cm": "\\vec{R}_{\\text{cm}} = \\dfrac{\\sum m_i \\vec{r}_i}{M}, \\quad \\vec{V}_{\\text{cm}} = \\dfrac{\\sum m_i \\vec{v}_i}{M}, \\quad \\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}",
  "τ = r × F = I α ;  L = r × p = I ω ;  τ = dL / dt": "\\vec{\\tau} = \\vec{r}\\times\\vec{F} = I\\vec{\\alpha}, \\quad \\vec{L} = \\vec{r}\\times\\vec{p} = I\\vec{\\omega}, \\quad \\vec{\\tau} = \\dfrac{d\\vec{L}}{dt}",
  "Ring: MR² ;  Disc/Cyl: ½MR² ;  Solid Sphere: ⅖MR² ;  Rod(mid): ML²/12": "I_{\\text{ring}} = MR^2, \\quad I_{\\text{disc}} = \\dfrac{1}{2}MR^2, \\quad I_{\\text{sphere}} = \\dfrac{2}{5}MR^2, \\quad I_{\\text{rod}} = \\dfrac{ML^2}{12}",
  "I = I_cm + M d²  (Parallel) ;  I_z = I_x + I_y  (Perpendicular, planar)": "I = I_{\\text{cm}} + Md^2 \\;\\text{(Parallel)}, \\quad I_z = I_x + I_y \\;\\text{(Perpendicular, planar)}",
  "ω = ω₀ + αt ;  θ = ω₀t + ½αt² ;  ω² = ω₀² + 2αθ ;  P = τω": "\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\dfrac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta, \\quad P = \\tau\\omega",
  "K_rot = ½ I ω² = L²/(2I) ;  K_roll = ½Mv² (1 + K²/R²)": "K_{\\text{rot}} = \\dfrac{1}{2}I\\omega^2 = \\dfrac{L^2}{2I}, \\quad K_{\\text{roll}} = \\dfrac{1}{2}Mv^2\\!\\left(1 + \\dfrac{K^2}{R^2}\\right)",
  "a = g sinθ / (1 + K²/R²) ;  v = √[2gh / (1 + K²/R²)]": "a = \\dfrac{g\\sin\\theta}{1 + \\frac{K^2}{R^2}}, \\quad v = \\sqrt{\\dfrac{2gh}{1 + \\frac{K^2}{R^2}}}",
  "Translational: ΣF = 0 ;  Rotational: Στ = 0 (about any point)": "\\sum \\vec{F} = 0 \\;\\text{(Translational)}, \\quad \\sum \\vec{\\tau} = 0 \\;\\text{(Rotational)}",
  "dA/dt = L/(2m) = const ;  T² ∝ a³  (T² = 4π²a³ / GM)": "\\dfrac{dA}{dt} = \\dfrac{L}{2m} = \\text{const}, \\quad T^2 = \\dfrac{4\\pi^2}{GM}\\,a^3",
  "F = G m₁m₂ / r² ;  g = GM / R² = (4/3)πGρR": "F = \\dfrac{G m_1 m_2}{r^2}, \\quad g = \\dfrac{GM}{R^2} = \\dfrac{4}{3}\\pi G\\rho R",
  "g_h = g R² / (R + h)² ;  g_h ≈ g(1 − 2h/R)  (for h ≪ R)": "g_h = \\dfrac{gR^2}{(R + h)^2}, \\quad g_h \\approx g\\!\\left(1 - \\dfrac{2h}{R}\\right)\\;\\;(h \\ll R)",
  "g_d = g(1 − d/R) ;  g_λ = g − Rω² cos²λ": "g_d = g\\!\\left(1 - \\dfrac{d}{R}\\right), \\quad g_\\lambda = g - R\\omega^2\\cos^2\\lambda",
  "V = −GM / r ;  U = −GMm / r ;  ΔU = mgh / (1 + h/R)": "V = -\\dfrac{GM}{r}, \\quad U = -\\dfrac{GMm}{r}, \\quad \\Delta U = \\dfrac{mgh}{1 + h/R}",
  "v_e = √(2GM / R) = √(2gR) ≈ 11.2 km/s (Earth)": "v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\;\\text{km s}^{-1}",
  "v_o = √(GM / r) = √(gR² / (R+h)) ;  v_e = √2 v_o (near surface)": "v_o = \\sqrt{\\dfrac{GM}{R+h}}, \\quad T = 2\\pi\\sqrt{\\dfrac{(R+h)^3}{GM}}, \\quad v_e = \\sqrt{2}\\,v_o",
  "K = +GMm/(2r) ;  U = −GMm/r ;  E = −GMm/(2r) = −K = U/2": "K = \\dfrac{GMm}{2r}, \\quad U = -\\dfrac{GMm}{r}, \\quad E = -\\dfrac{GMm}{2r} = -K = \\dfrac{U}{2}",
  "Stress σ = F / A ;  Strain ε = ΔL / L ;  σ = E ε (elastic limit)": "\\sigma = \\dfrac{F}{A}, \\quad \\varepsilon = \\dfrac{\\Delta L}{L}, \\quad \\sigma = E\\,\\varepsilon",
  "Y = (F L) / (A ΔL) ;  ΔL_self = (ρ g L²) / (2Y)": "Y = \\dfrac{FL}{A\\,\\Delta L}, \\quad \\Delta L_{\\text{self-weight}} = \\dfrac{\\rho g L^2}{2Y}",
  "B = −ΔP / (ΔV / V) ;  Compressibility k = 1 / B": "B = -\\dfrac{\\Delta P}{\\Delta V / V}, \\quad k = \\dfrac{1}{B}",
  "G = η = (F_t / A) / θ = (F_t L) / (A Δx)": "G = \\eta = \\dfrac{F_t / A}{\\theta} = \\dfrac{F_t L}{A\\,\\Delta x}",
  "σ = −(Δd / d) / (ΔL / L) ;  −1 < σ < 0.5 (practical: 0 to 0.5)": "\\sigma = -\\dfrac{\\Delta d / d}{\\Delta L / L}, \\quad 0 \\le \\sigma \\le 0.5",
  "U = ½ F ΔL = ½ (YA/L)(ΔL)² ;  u = ½ × Stress × Strain = σ²/(2Y)": "U = \\dfrac{1}{2}F\\,\\Delta L, \\quad u = \\dfrac{U}{V} = \\dfrac{1}{2}\\sigma\\varepsilon = \\dfrac{\\sigma^2}{2Y} = \\dfrac{1}{2}Y\\varepsilon^2",
  "σ_thermal = Y α ΔT ;  F_thermal = Y A α ΔT": "\\sigma_{\\text{thermal}} = Y\\alpha\\Delta T, \\quad F_{\\text{thermal}} = YA\\alpha\\Delta T",
  "δ = W l³ / (4 b d³ Y) ;  A_min = Mg / σ_max": "\\delta = \\dfrac{W l^3}{4 b d^3 Y}, \\quad A_{\\min} = \\dfrac{Mg}{\\sigma_{\\max}}",
  "P = P₀ + ρgh ;  F₁ / A₁ = F₂ / A₂": "P = P_0 + \\rho gh, \\quad \\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}",
  "F_B = V_sub ρ_fluid g ;  Fraction submerged = ρ_body / ρ_fluid": "F_B = V_{\\text{sub}}\\rho_f g, \\quad \\dfrac{V_{\\text{sub}}}{V} = \\dfrac{\\rho_{\\text{body}}}{\\rho_f}",
  "A₁ v₁ = A₂ v₂ = Q (Volume flow rate)": "A_1 v_1 = A_2 v_2 = \\text{const}",
  "P + ½ρv² + ρgh = const ;  v_efflux = √(2gh)": "P + \\dfrac{1}{2}\\rho v^2 + \\rho gh = \\text{const}, \\quad v_{\\text{efflux}} = \\sqrt{2gh}",
  "F = −η A (dv/dx) ;  F_viscous = 6π η r v": "F = -\\eta A\\dfrac{dv}{dx}, \\quad F_v = 6\\pi\\eta r v",
  "v_t = 2r²(ρ − σ)g / (9η) ;  R_e = ρ v d / η": "v_t = \\dfrac{2r^2(\\rho - \\sigma)g}{9\\eta}, \\quad R_e = \\dfrac{\\rho v d}{\\eta}",
  "S = F / l = ΔU / ΔA ;  ΔP_drop = 2S/R ;  ΔP_bubble = 4S/R": "S = \\dfrac{F}{l} = \\dfrac{\\Delta U}{\\Delta A}, \\quad \\Delta P_{\\text{drop}} = \\dfrac{2S}{R}, \\quad \\Delta P_{\\text{bubble}} = \\dfrac{4S}{R}",
  "h = (2 S cosθ) / (r ρ g) ;  h r = const": "h = \\dfrac{2S\\cos\\theta}{r\\rho g}, \\quad h\\,r = \\text{const}",
  "C / 5 = (F − 32) / 9 = (K − 273.15) / 5": "\\dfrac{C}{5} = \\dfrac{F - 32}{9} = \\dfrac{K - 273.15}{5}",
  "ΔL = LαΔT ;  ΔA = AβΔT ;  ΔV = VγΔT ;  α : β : γ = 1 : 2 : 3": "\\Delta L = L\\alpha\\Delta T, \\quad \\Delta V = V\\gamma\\Delta T, \\quad \\alpha : \\beta : \\gamma = 1 : 2 : 3",
  "Q = m c ΔT ;  Q_phase = m L ;  Heat Lost = Heat Gained": "Q = mc\\Delta T, \\quad Q_{\\text{phase}} = mL, \\quad Q_{\\text{lost}} = Q_{\\text{gained}}",
  "H = dQ/dt = K A (T₁ − T₂) / L ;  R_th = L / (K A)": "H = \\dfrac{dQ}{dt} = \\dfrac{KA(T_1 - T_2)}{L}, \\quad R_{\\text{th}} = \\dfrac{L}{KA}",
  "P = e σ A T⁴ ;  P_net = e σ A (T⁴ − T₀⁴)": "P = e\\sigma A T^4, \\quad P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)",
  "λ_m · T = b = 2.9 × 10⁻³ m K": "\\lambda_m T = b = 2.9\\times 10^{-3}\\;\\text{m K}",
  "−dT/dt = k(T − T₀) ;  (T₁ − T₂)/t = K [(T₁ + T₂)/2 − T₀]": "-\\dfrac{dT}{dt} = k(T - T_0), \\quad \\dfrac{T_1 - T_2}{t} = K\\!\\left(\\dfrac{T_1 + T_2}{2} - T_0\\right)",
  "ΔT / T = ½ α Δθ  (Time lost/day = ½ α Δθ × 86400 s)": "\\dfrac{\\Delta T}{T} = \\dfrac{1}{2}\\alpha\\,\\Delta\\theta",
  "ΔQ = ΔU + ΔW = ΔU + P ΔV": "\\Delta Q = \\Delta U + \\Delta W = \\Delta U + P\\,\\Delta V",
  "C_p − C_v = R ;  γ = C_p / C_v = 1 + 2/f": "C_p - C_v = R, \\quad \\gamma = \\dfrac{C_p}{C_v} = 1 + \\dfrac{2}{f}",
  "PV = const ;  W_iso = nRT ln(V₂/V₁) = 2.303 nRT log₁₀(P₁/P₂)": "PV = \\text{const}, \\quad W_{\\text{iso}} = nRT\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right) = 2.303\\,nRT\\log_{10}\\!\\left(\\dfrac{P_1}{P_2}\\right)",
  "PV^γ = const ;  TV^(γ−1) = const ;  W_ad = nR(T₁ − T₂) / (γ − 1)": "PV^\\gamma = \\text{const}, \\quad TV^{\\gamma-1} = \\text{const}, \\quad W_{\\text{ad}} = \\dfrac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\dfrac{nR(T_1 - T_2)}{\\gamma - 1}",
  "Isobaric: W = PΔV = nRΔT ;  Isochoric: W = 0, ΔQ = ΔU = nC_vΔT": "\\text{Isobaric: } W = P\\Delta V = nR\\Delta T \\quad | \\quad \\text{Isochoric: } W = 0,\\; \\Delta Q = nC_v\\Delta T",
  "η = W / Q₁ = 1 − Q₂ / Q₁": "\\eta = \\dfrac{W}{Q_1} = 1 - \\dfrac{Q_2}{Q_1}",
  "η_Carnot = 1 − (T₂ / T₁)  (T₁, T₂ MUST be in Kelvin!)": "\\eta_{\\text{Carnot}} = 1 - \\dfrac{T_2}{T_1}",
  "α (COP) = Q₂ / W = T₂ / (T₁ − T₂) ;  α = (1 − η) / η": "\\alpha = \\dfrac{Q_2}{W} = \\dfrac{Q_2}{Q_1 - Q_2} = \\dfrac{T_2}{T_1 - T_2} = \\dfrac{1 - \\eta}{\\eta}",
  "PV = nRT = N k_B T ;  P = (ρ R T) / M": "PV = nRT = N k_B T, \\quad P = \\dfrac{\\rho RT}{M}",
  "P = (1/3) ρ v_rms² = (2/3) E_trans ;  E_trans = (3/2) PV": "P = \\dfrac{1}{3}\\rho\\,v_{\\text{rms}}^2 = \\dfrac{2}{3}E_{\\text{trans}}, \\quad K_{\\text{avg/molecule}} = \\dfrac{3}{2}k_B T",
  "v_rms = √(3RT/M) ;  v_avg = √(8RT/πM) ;  v_mp = √(2RT/M)": "v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}, \\quad v_{\\text{avg}} = \\sqrt{\\dfrac{8RT}{\\pi M}}, \\quad v_{\\text{mp}} = \\sqrt{\\dfrac{2RT}{M}}",
  "E_per_DOF = ½ k_B T ;  U_molar = (f / 2) R T ;  U = (f / 2) n R T": "E_{\\text{DOF}} = \\dfrac{1}{2}k_B T, \\quad U = \\dfrac{f}{2}nRT",
  "C_v = (f/2)R ;  C_p = (f/2 + 1)R ;  γ = 1 + 2/f": "C_v = \\dfrac{f}{2}R, \\quad C_p = \\left(\\dfrac{f}{2} + 1\\right)R, \\quad \\gamma = 1 + \\dfrac{2}{f}",
  "C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁+n₂) ;  (n₁+n₂)/(γ_mix−1) = n₁/(γ₁−1) + n₂/(γ₂−1)": "C_{v,\\text{mix}} = \\dfrac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad \\dfrac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\dfrac{n_1}{\\gamma_1 - 1} + \\dfrac{n_2}{\\gamma_2 - 1}",
  "λ = 1 / (√2 π n d²) = k_B T / (√2 π d² P)": "\\lambda = \\dfrac{1}{\\sqrt{2}\\,\\pi n d^2} = \\dfrac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}",
  "P_total = P₁ + P₂ + ... ;  f_coll = v_avg / λ = √2 π n d² v_avg": "P_{\\text{total}} = \\sum P_i, \\quad f_{\\text{coll}} = \\dfrac{v_{\\text{avg}}}{\\lambda}",
  "x(t) = A cos(ωt + φ) ;  d²x/dt² + ω²x = 0 ;  a = −ω²x": "x(t) = A\\cos(\\omega t + \\phi), \\quad \\dfrac{d^2 x}{dt^2} + \\omega^2 x = 0, \\quad a = -\\omega^2 x",
  "v = ±ω √(A² − x²) ;  v_max = ωA (at x=0) ;  a_max = ω²A (at x=±A)": "v = \\pm\\omega\\sqrt{A^2 - x^2}, \\quad v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A",
  "K = ½k(A² − x²) ;  U = ½kx² ;  E = K + U = ½kA² = ½mω²A²": "K = \\dfrac{1}{2}k(A^2 - x^2), \\quad U = \\dfrac{1}{2}kx^2, \\quad E = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}m\\omega^2 A^2",
  "T = 2π √(m / k) ;  Series: 1/k_s = 1/k₁ + 1/k₂ ;  Parallel: k_p = k₁ + k₂": "T = 2\\pi\\sqrt{\\dfrac{m}{k}}, \\quad \\dfrac{1}{k_s} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}, \\quad k_p = k_1 + k_2",
  "T = 2π √(L / g_eff) ;  Seconds pendulum: T = 2 s, L ≈ 1 m": "T = 2\\pi\\sqrt{\\dfrac{L}{g_{\\text{eff}}}}, \\quad T_{\\text{seconds}} = 2\\;\\text{s}\\;(L \\approx 0.993\\;\\text{m})",
  "T = 2π √[1 / (g(1/L + 1/R))] ;  L → ∞: T = 2π√(R/g) ≈ 84.6 min": "T = 2\\pi\\sqrt{\\dfrac{1}{g\\!\\left(\\frac{1}{L} + \\frac{1}{R}\\right)}}, \\quad T_{\\text{tunnel}} = 2\\pi\\sqrt{\\dfrac{R}{g}} \\approx 84.6\\;\\text{min}",
  "U-tube: T = 2π √(L / 2g) ;  Floating cylinder: T = 2π √(h / g)": "T_{\\text{U-tube}} = 2\\pi\\sqrt{\\dfrac{L}{2g}}, \\quad T_{\\text{float}} = 2\\pi\\sqrt{\\dfrac{h}{g}}",
  "0 → A/2: T/12 ;  A/2 → A: T/6 ;  0 → A/√2: T/8 ;  0 → A: T/4": "0 \\to \\dfrac{A}{2}: \\dfrac{T}{12}, \\quad \\dfrac{A}{2} \\to A: \\dfrac{T}{6}, \\quad 0 \\to \\dfrac{A}{\\sqrt{2}}: \\dfrac{T}{8}",
  "y(x,t) = A sin(kx − ωt + φ) ;  v = ω / k = ν λ": "y(x,t) = A\\sin(kx - \\omega t + \\phi), \\quad v = \\dfrac{\\omega}{k} = \\nu\\lambda",
  "v = √(T / μ)  where μ = m / L = ρ A": "v = \\sqrt{\\dfrac{T}{\\mu}}, \\quad \\mu = \\dfrac{m}{L} = \\rho A",
  "v_gas = √(γ P / ρ) = √(γ R T / M) ;  v_solid = √(Y / ρ)": "v_{\\text{gas}} = \\sqrt{\\dfrac{\\gamma P}{\\rho}} = \\sqrt{\\dfrac{\\gamma RT}{M}}, \\quad v_{\\text{solid}} = \\sqrt{\\dfrac{Y}{\\rho}}",
  "y = y₁ + y₂ ;  Δφ = (2π / λ) Δx = (2π / T) Δt": "y = y_1 + y_2, \\quad \\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x = \\dfrac{2\\pi}{T}\\Delta t",
  "y(x,t) = 2A sin(kx) cos(ωt) ;  Node–Node = λ/2 ;  Node–Antinode = λ/4": "y(x,t) = 2A\\sin(kx)\\cos(\\omega t), \\quad d_{NN} = \\dfrac{\\lambda}{2}, \\quad d_{NA} = \\dfrac{\\lambda}{4}",
  "νₙ = (n / 2L) √(T / μ) = n ν₁  (n = 1, 2, 3, ...)": "\\nu_n = \\dfrac{n}{2L}\\sqrt{\\dfrac{T}{\\mu}} = n\\nu_1 \\quad (n = 1, 2, 3, \\dots)",
  "Closed: νₙ = (2n−1)v/(4L) (odd only) ;  Open: νₙ = nv/(2L) (all)": "\\nu_{\\text{closed}} = \\dfrac{(2n-1)v}{4L}\\;(\\text{odd only}), \\quad \\nu_{\\text{open}} = \\dfrac{nv}{2L}\\;(\\text{all})",
  "f_beat = |ν₁ − ν₂| ;  Waxing ⇒ ν ↓ ;  Filing ⇒ ν ↑": "f_{\\text{beat}} = |\\nu_1 - \\nu_2|, \\quad \\nu_{\\text{waxed}} \\downarrow, \\quad \\nu_{\\text{filed}} \\uparrow"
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
  "f<sub>out, half</sub> = f<sub>in</sub> ;  f<sub>out, full</sub> = 2 f<sub>in</sub>": { src: "./diagrams_exam/diag_24_full_wave_rectifier.png", cap: "Centre-Tap Full-Wave Rectifier Circuit & Output" },
  "E<sub>out</sub> = kQ / r<sup>2</sup> ;  E<sub>surf</sub> = σ / ε<sub>0</sub> ;  E<sub>in</sub> = 0": { src: "./diagrams_exam/diag_02_sphere_e_vs_x.png", cap: "Electric Field E vs Distance for Charged Spherical Shell" },
  "E = −dV / dr ;  V<sub>B</sub> − V<sub>A</sub> = −∫ E · dr": { src: "./diagrams_exam/diag_05_electron_plates.png", cap: "Uniform Electric Field & Potential Between Parallel Plates" },
  "S = R · (100 − l) / l": { src: "./diagrams_exam/diag_29_2023_main_q34_kirchhoff_2loop.png", cap: "DC Bridge & Two-Loop Circuit Analysis" },
  "1 / F = 1 / f<sub>1</sub> + 1 / f<sub>2</sub> − d / (f<sub>1</sub>f<sub>2</sub>) ;  1 / F<sub>eq</sub> = 2 / f<sub>L</sub> + 1 / f<sub>m</sub>": { src: "./diagrams_exam/diag_18_lens_liquid_mirror.png", cap: "Convex Lens + Liquid + Plane Mirror Combination" },
  "δ = (n − 1) A ;  L<sub>normal</sub> = f<sub>o</sub> + f<sub>e</sub>": { src: "./diagrams_exam/diag_34_2023_comp_q35_grazing_prism.png", cap: "Prism Refraction & Grazing Emergence Geometry" },
  "V<sub>0</sub> = (h / e) ν − (φ<sub>0</sub> / e) ;  Slope = h / e": { src: "./diagrams_exam/diag_19_photoelectric_vs_nu.png", cap: "Stopping Potential V₀ vs Frequency ν (Slope = h/e)" },
  "I<sub>sat</sub> ∝ Intensity (for ν &gt; ν<sub>0</sub>) ;  K<sub>max</sub> = eV<sub>0</sub> (indep. of I)": { src: "./diagrams_exam/diag_20_photocurrent_curves.png", cap: "Photocurrent vs Collector Potential at Varying Intensities" },
  "Strongest (100× F<sub>e</sub>), Short-range (2–3 fm), Charge-independent; Repulsive for r &lt; 0.8 fm": { src: "./diagrams_exam/diag_22_nucleon_pe.png", cap: "Nuclear Force Potential Energy vs Nucleon Separation r" },
  "FB: V<sub>eff</sub> = V<sub>0</sub> − V (W ↓, I in mA) ;  RB: V<sub>eff</sub> = V<sub>0</sub> + V (W ↑, I in μA)": { src: "./diagrams_exam/diag_23_diode_vi.png", cap: "p-n Junction Diode Forward & Reverse Bias I–V Characteristics" }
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


// ============================================================================
// CBSE CLASS XI PHYSICS (042) — COMPLETE 14-CHAPTER FORMULA, DERIVATION & VIVA VAULT (v13.4)
// 112 NCERT/JEE/NEET Essential Formulas with 100% Display KaTeX Coverage
// ============================================================================
export const CLASS11_CHAPTER_FORMULAS = {
  "1": {
    "name": "Units and Measurements",
    "unit": "Unit I · Physical World & Measurement",
    "theme": "theme-indigo",
    "accent": "#4f46e5",
    "formulas": [
      {
        "id": "c11_ch1_parallax",
        "label": "Parallax Method for Large Distances",
        "eq": "D = b / θ ;  1″ = 4.85 × 10⁻⁶ rad",
        "latex": "D = \\dfrac{b}{\\theta}, \\quad 1'' = 4.85\\times 10^{-6}\\;\\text{rad}",
        "units": "b = basis (m); θ = parallax angle (rad); 1 AU = 1.496×10¹¹ m",
        "whenToUse": "Find distance of planets or nearby stars; always convert θ from arcseconds/minutes to radians first.",
        "keywords": [
          "parallax",
          "parsec",
          "light year",
          "astronomical unit",
          "angle"
        ]
      },
      {
        "id": "c11_ch1_unit_conversion",
        "label": "Unit Conversion via Dimensions",
        "eq": "n₂ = n₁ (M₁/M₂)ᵃ (L₁/L₂)ᵇ (T₁/T₂)ᶜ",
        "latex": "n_2 = n_1 \\left(\\dfrac{M_1}{M_2}\\right)^a \\left(\\dfrac{L_1}{L_2}\\right)^b \\left(\\dfrac{T_1}{T_2}\\right)^c",
        "units": "n₁u₁ = n₂u₂ = constant; [Q] = [MᵃLᵇTᶜ]",
        "whenToUse": "Convert SI to CGS (e.g., 1 J = 10⁷ erg, 1 N = 10⁵ dyne) or into a new fundamental unit system.",
        "keywords": [
          "convert",
          "cgs",
          "erg",
          "dyne",
          "unit system",
          "dimensional"
        ]
      },
      {
        "id": "c11_ch1_homogeneity",
        "label": "Principle of Dimensional Homogeneity",
        "eq": "[LHS] = [Each Term on RHS] ;  [sin θ] = [M⁰L⁰T⁰]",
        "latex": "[\\text{LHS}] = [\\text{Each Term on RHS}], \\quad [\\theta] = [M^0 L^0 T^0]",
        "units": "Trigonometric, exponential & log arguments are dimensionless",
        "whenToUse": "Check dimensional correctness or find unknown constants a, b in equations like v = at + b/(t + c).",
        "keywords": [
          "homogeneity",
          "dimension",
          "correctness",
          "dimensionless",
          "constant"
        ]
      },
      {
        "id": "c11_ch1_abs_rel_error",
        "label": "Mean Absolute, Relative & Percentage Error",
        "eq": "Δa_mean = Σ|aᵢ − a_mean|/n ;  δa% = (Δa_mean / a_mean) × 100%",
        "latex": "\\Delta a_{\\text{mean}} = \\dfrac{1}{n}\\sum_{i=1}^n |a_i - a_{\\text{mean}}|, \\quad \\delta a\\% = \\dfrac{\\Delta a_{\\text{mean}}}{a_{\\text{mean}}}\\times 100\\%",
        "units": "Absolute error has same unit as quantity; relative error is dimensionless",
        "whenToUse": "Use for repeated experimental readings (e.g., refractive index, pendulum time period).",
        "keywords": [
          "absolute error",
          "relative error",
          "percentage error",
          "mean"
        ]
      },
      {
        "id": "c11_ch1_error_add_sub",
        "label": "Error in Sum or Difference",
        "eq": "Z = A ± B  ⇒  ΔZ = ΔA + ΔB",
        "latex": "Z = A \\pm B \\implies \\Delta Z = \\Delta A + \\Delta B",
        "units": "Maximum permissible absolute errors ALWAYS add",
        "whenToUse": "Even when subtracting two quantities (e.g., ΔT = T₂ − T₁), their absolute errors ADD.",
        "keywords": [
          "sum",
          "difference",
          "error",
          "maximum error",
          "combination"
        ]
      },
      {
        "id": "c11_ch1_error_power",
        "label": "Error in Product, Quotient & Powers",
        "eq": "Z = Aᵖ B^q / Cʳ  ⇒  ΔZ/Z = p(ΔA/A) + q(ΔB/B) + r(ΔC/C)",
        "latex": "Z = \\dfrac{A^p B^q}{C^r} \\implies \\dfrac{\\Delta Z}{Z} = p\\dfrac{\\Delta A}{A} + q\\dfrac{\\Delta B}{B} + r\\dfrac{\\Delta C}{C}",
        "units": "Multiply by 100% for percentage error; powers become positive multipliers",
        "whenToUse": "Most tested Class XI numerical! Quantity with highest power contributes most to percentage error.",
        "keywords": [
          "percentage error",
          "power",
          "product",
          "quotient",
          "pendulum",
          "density"
        ]
      },
      {
        "id": "c11_ch1_vernier_screw",
        "label": "Least Count of Vernier Callipers & Screw Gauge",
        "eq": "LC_vernier = 1 MSD − 1 VSD ;  LC_screw = Pitch / N",
        "latex": "\\text{LC}_{\\text{vernier}} = 1\\,\\text{MSD} - 1\\,\\text{VSD}, \\quad \\text{LC}_{\\text{screw}} = \\dfrac{\\text{Pitch}}{N_{\\text{circular}}}",
        "units": "Typical LC: Vernier = 0.01 cm, Screw Gauge = 0.001 cm",
        "whenToUse": "Always subtract zero error (with sign) from observed reading: True = Observed − (Zero Error).",
        "keywords": [
          "vernier",
          "screw gauge",
          "least count",
          "pitch",
          "zero error"
        ]
      },
      {
        "id": "c11_ch1_sig_figs",
        "label": "Significant Figures in Arithmetic",
        "eq": "+/− → least decimal places ;  ×/÷ → least significant figures",
        "latex": "\\text{Add/Sub} \\to \\text{least decimal places} \\quad | \\quad \\text{Mul/Div} \\to \\text{least sig. figs.}",
        "units": "Trailing zeros after decimal ARE significant (e.g., 2.300 has 4 SF)",
        "whenToUse": "Round final experimental answers to proper significant figures in 1-mark MCQs and lab questions.",
        "keywords": [
          "significant",
          "rounding",
          "decimal",
          "trailing zero"
        ]
      }
    ]
  },
  "2": {
    "name": "Motion in a Straight Line",
    "unit": "Unit II · Kinematics",
    "theme": "theme-violet",
    "accent": "#7c3aed",
    "formulas": [
      {
        "id": "c11_ch2_avg_inst_vel",
        "label": "Average & Instantaneous Velocity / Acceleration",
        "eq": "v_avg = Δx/Δt ;  v = dx/dt ;  a = dv/dt = v(dv/dx)",
        "latex": "v_{\\text{avg}} = \\dfrac{\\Delta x}{\\Delta t}, \\quad v = \\dfrac{dx}{dt}, \\quad a = \\dfrac{dv}{dt} = v\\dfrac{dv}{dx}",
        "units": "v in m s⁻¹; a in m s⁻²; |Displacement| ≤ Distance",
        "whenToUse": "Use calculus form whenever x(t) or v(t) is non-uniform; use a = v(dv/dx) when time t is absent.",
        "keywords": [
          "instantaneous",
          "average velocity",
          "derivative",
          "acceleration",
          "position"
        ]
      },
      {
        "id": "c11_ch2_avg_speed_special",
        "label": "Average Speed Shortcuts (Equal Distance / Equal Time)",
        "eq": "Equal dist: v_avg = 2v₁v₂/(v₁+v₂) ;  Equal time: v_avg = (v₁+v₂)/2",
        "latex": "v_{\\text{avg (eq. dist)}} = \\dfrac{2v_1 v_2}{v_1 + v_2}, \\quad v_{\\text{avg (eq. time)}} = \\dfrac{v_1 + v_2}{2}",
        "units": "Harmonic mean for equal distances; arithmetic mean for equal times",
        "whenToUse": "Instant MCQ shortcut for two-leg journeys at constant speeds v₁ and v₂.",
        "keywords": [
          "average speed",
          "half distance",
          "harmonic mean",
          "journey"
        ]
      },
      {
        "id": "c11_ch2_kinematic_eqs",
        "label": "Three Equations of Uniformly Accelerated Motion",
        "eq": "v = u + at ;  s = ut + ½at² ;  v² = u² + 2as",
        "latex": "v = u + at, \\quad s = ut + \\dfrac{1}{2}at^2, \\quad v^2 - u^2 = 2as",
        "units": "Valid ONLY when acceleration a is constant in magnitude & direction",
        "whenToUse": "Core kinematics equations; also use s = ½(u + v)t when a is not given.",
        "keywords": [
          "uniform acceleration",
          "kinematics",
          "equation of motion",
          "displacement",
          "velocity"
        ]
      },
      {
        "id": "c11_ch2_nth_second",
        "label": "Displacement in the n-th Second",
        "eq": "sₙ = u + (a/2)(2n − 1)",
        "latex": "s_n = u + \\dfrac{a}{2}(2n - 1)",
        "units": "Dimensions of sₙ are [LT⁻¹] × [1 s] = [L] (dimensionally valid!)",
        "whenToUse": "Find distance covered specifically during the n-th second; from rest (u=0), s₁:s₂:s₃ = 1:3:5 (Galileo's law).",
        "keywords": [
          "nth second",
          "galileo",
          "odd numbers",
          "distance in"
        ]
      },
      {
        "id": "c11_ch2_stopping_dist",
        "label": "Stopping Distance & Reaction Time",
        "eq": "d_s = u² / (2a) ;  d_total = u t_r + u² / (2a)",
        "latex": "d_s = \\dfrac{u^2}{2a}, \\quad d_{\\text{total}} = u\\,t_r + \\dfrac{u^2}{2a}",
        "units": "d_s ∝ u² (doubling speed quadruples braking distance!)",
        "whenToUse": "Braking vehicle problems; remember to include u·t_r if driver reaction time is given.",
        "keywords": [
          "stopping distance",
          "brakes",
          "retardation",
          "reaction time"
        ]
      },
      {
        "id": "c11_ch2_free_fall",
        "label": "Vertical Motion Under Gravity (Free Fall)",
        "eq": "H_max = u²/(2g) ;  T_flight = 2u/g ;  t_fall = √(2h/g)",
        "latex": "H_{\\max} = \\dfrac{u^2}{2g}, \\quad T_{\\text{flight}} = \\dfrac{2u}{g}, \\quad v = \\sqrt{2gh}",
        "units": "g = 9.8 m s⁻² downward; at highest point v = 0, a = −g ≠ 0",
        "whenToUse": "Ball thrown vertically upward or dropped from a tower; use consistent upward (+) sign convention.",
        "keywords": [
          "free fall",
          "gravity",
          "thrown vertically",
          "maximum height",
          "tower"
        ]
      },
      {
        "id": "c11_ch2_graphs",
        "label": "Kinematic Graph Rules (x–t, v–t, a–t)",
        "eq": "Slope(x–t) = v ;  Slope(v–t) = a ;  Area(v–t) = Δx ;  Area(a–t) = Δv",
        "latex": "\\text{Slope}(x\\text{–}t) = v, \\quad \\text{Slope}(v\\text{–}t) = a, \\quad \\text{Area}(v\\text{–}t) = \\Delta x",
        "units": "Total distance = sum of |areas|; displacement = signed sum of areas",
        "whenToUse": "Essential for CBSE graph-based competency MCQs; concave-up x–t graph means positive acceleration.",
        "keywords": [
          "graph",
          "slope",
          "area under curve",
          "v-t graph",
          "x-t graph"
        ]
      },
      {
        "id": "c11_ch2_relative_1d",
        "label": "Relative Velocity in 1D",
        "eq": "v_AB = v_A − v_B ;  x_AB(t) = (x_A0 − x_B0) + (v_A − v_B)t",
        "latex": "v_{AB} = v_A - v_B, \\quad x_{AB}(t) = x_{AB}(0) + v_{AB}\\,t",
        "units": "Opposite directions → speeds add; same direction → speeds subtract",
        "whenToUse": "Overtaking trains, police-thief chase, or two balls crossing in vertical flight (a_rel = 0!).",
        "keywords": [
          "relative velocity",
          "overtaking",
          "train",
          "crossing"
        ]
      }
    ]
  },
  "3": {
    "name": "Motion in a Plane",
    "unit": "Unit II · Kinematics",
    "theme": "theme-emerald",
    "accent": "#059669",
    "formulas": [
      {
        "id": "c11_ch3_vector_add",
        "label": "Parallelogram Law of Vector Addition",
        "eq": "R = √(A² + B² + 2AB cosθ) ;  tanα = B sinθ / (A + B cosθ)",
        "latex": "R = \\sqrt{A^2 + B^2 + 2AB\\cos\\theta}, \\quad \\tan\\alpha = \\dfrac{B\\sin\\theta}{A + B\\cos\\theta}",
        "units": "|A − B| ≤ R ≤ A + B; for |A| = |B|: R = 2A cos(θ/2)",
        "whenToUse": "Find resultant of two forces/velocities at angle θ; α is angle of R with vector A.",
        "keywords": [
          "vector",
          "parallelogram",
          "resultant",
          "magnitude",
          "triangle law"
        ]
      },
      {
        "id": "c11_ch3_dot_cross",
        "label": "Dot (Scalar) & Cross (Vector) Products",
        "eq": "A · B = AB cosθ ;  |A × B| = AB sinθ ;  A ⊥ B ⇔ A · B = 0",
        "latex": "\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta, \\quad |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta",
        "units": "Area of parallelogram = |A × B|; Area of triangle = ½|A × B|",
        "whenToUse": "Find angle between vectors via cosθ = (A·B)/(AB); check perpendicularity with A·B = 0.",
        "keywords": [
          "dot product",
          "cross product",
          "scalar product",
          "perpendicular",
          "angle between"
        ]
      },
      {
        "id": "c11_ch3_projectile_traj",
        "label": "Equation of Trajectory of a Projectile",
        "eq": "y = x tanθ − (g x²) / (2 u² cos²θ) = x tanθ (1 − x/R)",
        "latex": "y = x\\tan\\theta - \\dfrac{g x^2}{2u^2\\cos^2\\theta} = x\\tan\\theta\\!\\left(1 - \\dfrac{x}{R}\\right)",
        "units": "Parabolic path; horizontal velocity u_x = u cosθ stays constant",
        "whenToUse": "Prove trajectory is a parabola or find height y at horizontal distance x.",
        "keywords": [
          "trajectory",
          "parabola",
          "projectile",
          "horizontal"
        ]
      },
      {
        "id": "c11_ch3_projectile_t_h_r",
        "label": "Projectile Time of Flight, Max Height & Range",
        "eq": "T = 2u sinθ/g ;  H = u² sin²θ/(2g) ;  R = u² sin(2θ)/g",
        "latex": "T = \\dfrac{2u\\sin\\theta}{g}, \\quad H = \\dfrac{u^2\\sin^2\\theta}{2g}, \\quad R = \\dfrac{u^2\\sin(2\\theta)}{g}",
        "units": "R_max = u²/g at θ = 45°; equal range for θ and (90° − θ)",
        "whenToUse": "Remember: R tanθ = 4H! At highest point, v = u cosθ (not zero) and v ⊥ a.",
        "keywords": [
          "time of flight",
          "maximum height",
          "horizontal range",
          "projectile",
          "45"
        ]
      },
      {
        "id": "c11_ch3_horiz_projectile",
        "label": "Horizontal Projectile from Height h",
        "eq": "T = √(2h/g) ;  R = u √(2h/g) ;  v = √(u² + 2gh)",
        "latex": "T = \\sqrt{\\dfrac{2h}{g}}, \\quad R = u\\sqrt{\\dfrac{2h}{g}}, \\quad v = \\sqrt{u^2 + 2gh}",
        "units": "Time of flight T is completely independent of horizontal launch speed u",
        "whenToUse": "Package dropped from aeroplane or ball rolled off a cliff/table.",
        "keywords": [
          "aeroplane",
          "cliff",
          "horizontal projection",
          "height"
        ]
      },
      {
        "id": "c11_ch3_relative_2d",
        "label": "Relative Velocity in 2D (Rain-Man & River-Boat)",
        "eq": "v_rm = v_r − v_m ;  Shortest time: t = d/v_b ;  Shortest path: sinθ = v_r/v_b",
        "latex": "\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m, \\quad t_{\\min} = \\dfrac{d}{v_b}, \\quad \\sin\\theta_{\\text{drift}=0} = \\dfrac{v_r}{v_b}",
        "units": "Umbrella tilt: tanθ = v_man / v_rain with vertical",
        "whenToUse": "Rain-umbrella tilt angle or swimmer crossing a flowing river.",
        "keywords": [
          "rain",
          "umbrella",
          "river",
          "boat",
          "swimmer",
          "relative"
        ]
      },
      {
        "id": "c11_ch3_ucm",
        "label": "Uniform Circular Motion & Centripetal Acceleration",
        "eq": "v = ωr ;  a_c = v²/r = ω²r = 4π²ν²r",
        "latex": "v = \\omega r, \\quad a_c = \\dfrac{v^2}{r} = \\omega^2 r = 4\\pi^2 \\nu^2 r",
        "units": "ω = 2π/T = 2πν (rad s⁻¹); a_c always points toward the centre",
        "whenToUse": "Speed is constant in UCM, but velocity and a_c continuously change direction.",
        "keywords": [
          "circular motion",
          "centripetal",
          "angular velocity",
          "omega"
        ]
      },
      {
        "id": "c11_ch3_non_ucm",
        "label": "Non-Uniform Circular Motion (Net Acceleration)",
        "eq": "a_net = √(a_c² + a_t²) ;  a_t = dv/dt = αr ;  tanφ = a_c / a_t",
        "latex": "a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2}, \\quad a_t = \\dfrac{dv}{dt} = \\alpha r",
        "units": "a_c changes direction; tangential acceleration a_t changes speed",
        "whenToUse": "Cyclist braking or accelerating on a circular track.",
        "keywords": [
          "tangential",
          "non-uniform circular",
          "net acceleration",
          "cyclist"
        ]
      }
    ]
  },
  "4": {
    "name": "Laws of Motion",
    "unit": "Unit III · Laws of Motion",
    "theme": "theme-sky",
    "accent": "#0284c7",
    "formulas": [
      {
        "id": "c11_ch4_newton2",
        "label": "Newton's Second Law & Momentum",
        "eq": "p = m v ;  F = dp/dt = m a (for constant m)",
        "latex": "\\vec{p} = m\\vec{v}, \\quad \\vec{F} = \\dfrac{d\\vec{p}}{dt} = m\\vec{a}",
        "units": "1 N = 1 kg m s⁻² = 10⁵ dyne; p in kg m s⁻¹",
        "whenToUse": "Always draw a Free Body Diagram (FBD) and write ΣF = ma along each axis.",
        "keywords": [
          "newton",
          "second law",
          "momentum",
          "force",
          "mass"
        ]
      },
      {
        "id": "c11_ch4_impulse",
        "label": "Impulse–Momentum Theorem",
        "eq": "J = F_avg Δt = ∫ F dt = Δp = m(v − u)",
        "latex": "\\vec{J} = \\vec{F}_{\\text{avg}}\\Delta t = \\int \\vec{F}\\,dt = \\Delta\\vec{p} = m(\\vec{v} - \\vec{u})",
        "units": "SI Unit: N s or kg m s⁻¹; Area under F–t graph = Impulse",
        "whenToUse": "Bat hitting ball, bouncing ball (Δp = 2mv cosθ), or catching a cricket ball (↑Δt ⇒ ↓F).",
        "keywords": [
          "impulse",
          "cricket",
          "bouncing",
          "area under f-t",
          "change in momentum"
        ]
      },
      {
        "id": "c11_ch4_conservation_p",
        "label": "Conservation of Linear Momentum & Recoil",
        "eq": "F_ext = 0  ⇒  Σp_i = Σp_f ;  v_recoil = −(m v) / M",
        "latex": "\\vec{F}_{\\text{ext}} = 0 \\implies \\sum \\vec{p}_i = \\sum \\vec{p}_f, \\quad v_{\\text{recoil}} = -\\dfrac{mv}{M}",
        "units": "Valid for isolated systems (gun-bullet, bomb explosion, rocket)",
        "whenToUse": "For rocket propulsion: thrust F = u_rel |dm/dt|.",
        "keywords": [
          "conservation of momentum",
          "recoil",
          "gun",
          "bullet",
          "explosion",
          "rocket"
        ]
      },
      {
        "id": "c11_ch4_lift",
        "label": "Apparent Weight in an Accelerating Lift",
        "eq": "Up: N = m(g + a) ;  Down: N = m(g − a) ;  Free fall: N = 0",
        "latex": "N_{\\text{up}} = m(g + a), \\quad N_{\\text{down}} = m(g - a), \\quad N_{\\text{free fall}} = 0",
        "units": "Weighing machine reads Normal reaction N (in N or N/g kg)",
        "whenToUse": "Check whether lift accelerates upward (heavier) or downward (lighter); uniform velocity gives N = mg.",
        "keywords": [
          "lift",
          "elevator",
          "apparent weight",
          "weighing machine",
          "free fall"
        ]
      },
      {
        "id": "c11_ch4_pulley",
        "label": "Atwood Machine (Pulley–Mass System)",
        "eq": "a = (m₂ − m₁)g / (m₁ + m₂) ;  T = 2m₁m₂ g / (m₁ + m₂)",
        "latex": "a = \\dfrac{(m_2 - m_1)g}{m_1 + m_2}, \\quad T = \\dfrac{2m_1 m_2 g}{m_1 + m_2}",
        "units": "Assumes massless inextensible string & frictionless pulley",
        "whenToUse": "Force on pulley clamp = 2T; for block on smooth table connected to hanging m₂, a = m₂g/(m₁+m₂).",
        "keywords": [
          "pulley",
          "tension",
          "atwood",
          "connected blocks",
          "string"
        ]
      },
      {
        "id": "c11_ch4_friction",
        "label": "Static, Limiting & Kinetic Friction",
        "eq": "f_s ≤ μ_s N ;  f_k = μ_k N ;  tanθ_r = μ_s",
        "latex": "f_s \\le \\mu_s N, \\quad f_k = \\mu_k N, \\quad \\tan\\theta_{\\text{repose}} = \\mu_s",
        "units": "μ_s > μ_k > μ_r (rolling); friction is independent of apparent contact area",
        "whenToUse": "Static friction is self-adjusting (f_s = F_applied until F > μ_s N); angle of friction = angle of repose.",
        "keywords": [
          "friction",
          "static",
          "kinetic",
          "angle of repose",
          "inclined plane",
          "rolling"
        ]
      },
      {
        "id": "c11_ch4_level_turn",
        "label": "Vehicle on a Level Circular Road",
        "eq": "v_max = √(μ_s R g) ;  Cyclist lean: tanθ = v² / (Rg)",
        "latex": "v_{\\max} = \\sqrt{\\mu_s R g}, \\quad \\tan\\theta_{\\text{cyclist}} = \\dfrac{v^2}{Rg}",
        "units": "Static friction provides the centripetal force mv²/R",
        "whenToUse": "Independent of vehicle mass! If v > √(μ_s Rg), car skids outward.",
        "keywords": [
          "level road",
          "circular turn",
          "skid",
          "cyclist",
          "centripetal"
        ]
      },
      {
        "id": "c11_ch4_banking",
        "label": "Banked Circular Road (With & Without Friction)",
        "eq": "v_opt = √(Rg tanθ) ;  v_max = √[Rg (μ_s + tanθ) / (1 − μ_s tanθ)]",
        "latex": "v_{\\text{opt}} = \\sqrt{Rg\\tan\\theta}, \\quad v_{\\max} = \\sqrt{Rg\\,\\dfrac{\\mu_s + \\tan\\theta}{1 - \\mu_s\\tan\\theta}}",
        "units": "At v_opt, zero lateral friction is needed (no tyre wear!)",
        "whenToUse": "Top 5-mark Class XI derivation! For v_min, reverse signs: (tanθ − μ_s)/(1 + μ_s tanθ).",
        "keywords": [
          "banking",
          "banked road",
          "optimum speed",
          "maximum speed",
          "curved road"
        ]
      }
    ]
  },
  "5": {
    "name": "Work, Energy and Power",
    "unit": "Unit IV · Work, Energy & Power",
    "theme": "theme-purple",
    "accent": "#9333ea",
    "formulas": [
      {
        "id": "c11_ch5_work",
        "label": "Work Done by Constant & Variable Force",
        "eq": "W = F · s = Fs cosθ ;  W = ∫ F(x) dx = Area(F–x)",
        "latex": "W = \\vec{F}\\cdot\\vec{s} = Fs\\cos\\theta, \\quad W = \\int_{x_1}^{x_2} F(x)\\,dx",
        "units": "SI Unit: Joule (1 J = 1 N m = 10⁷ erg); 1 eV = 1.6×10⁻¹⁹ J",
        "whenToUse": "Work is zero when F ⊥ s (centripetal force, coolie walking horizontally).",
        "keywords": [
          "work done",
          "variable force",
          "area under f-x",
          "cos theta"
        ]
      },
      {
        "id": "c11_ch5_we_theorem",
        "label": "Work–Energy Theorem & KE–Momentum Relation",
        "eq": "W_net = ΔK = ½mv² − ½mu² ;  K = p² / (2m)",
        "latex": "W_{\\text{net}} = \\Delta K = \\dfrac{1}{2}mv^2 - \\dfrac{1}{2}mu^2, \\quad K = \\dfrac{p^2}{2m}",
        "units": "Valid for ALL forces (conservative, non-conservative, variable)",
        "whenToUse": "Fastest method to find speed changes! For same p, lighter mass has larger KE (K ∝ 1/m).",
        "keywords": [
          "work energy theorem",
          "kinetic energy",
          "momentum",
          "stopping"
        ]
      },
      {
        "id": "c11_ch5_conservative_pe",
        "label": "Conservative Force & Potential Energy",
        "eq": "F = −dU / dx ;  ΔU = −W_conservative ;  U_g = mgh",
        "latex": "F = -\\dfrac{dU}{dx}, \\quad \\Delta U = -W_{\\text{cons}}, \\quad U_g = mgh",
        "units": "Work around a closed loop = 0 for conservative forces",
        "whenToUse": "At equilibrium dU/dx = 0: stable (d²U/dx² > 0, U min), unstable (d²U/dx² < 0, U max).",
        "keywords": [
          "conservative",
          "potential energy",
          "equilibrium",
          "closed path"
        ]
      },
      {
        "id": "c11_ch5_spring_pe",
        "label": "Spring Force & Elastic Potential Energy",
        "eq": "F_s = −kx ;  U_s = ½ k x² ;  W_ext = ½ k (x₂² − x₁²)",
        "latex": "F_s = -kx, \\quad U_s = \\dfrac{1}{2}kx^2, \\quad W_{\\text{ext}} = \\dfrac{1}{2}k(x_2^2 - x_1^2)",
        "units": "k = spring constant (N m⁻¹); U_s is always ≥ 0 (stretched or compressed)",
        "whenToUse": "Block hitting a spring: ½mv² = ½kx_max² + μmgx_max.",
        "keywords": [
          "spring",
          "hooke",
          "elastic potential",
          "compression",
          "extension"
        ]
      },
      {
        "id": "c11_ch5_vertical_circle",
        "label": "Motion in a Vertical Circle (String)",
        "eq": "v_bottom ≥ √(5gR) ;  v_top ≥ √(gR) ;  T_bottom − T_top = 6mg",
        "latex": "v_{\\text{bottom}} \\ge \\sqrt{5gR}, \\quad v_{\\text{top}} \\ge \\sqrt{gR}, \\quad T_{\\text{bottom}} - T_{\\text{top}} = 6mg",
        "units": "At horizontal position, v_mid = √(3gR) and T = 3mg",
        "whenToUse": "Critical speeds to just complete a vertical loop without the string slacking (T_top = 0).",
        "keywords": [
          "vertical circle",
          "loop",
          "tension",
          "minimum speed",
          "5gR"
        ]
      },
      {
        "id": "c11_ch5_power",
        "label": "Average & Instantaneous Power",
        "eq": "P_avg = W / t ;  P_inst = dW/dt = F · v = Fv cosθ",
        "latex": "P_{\\text{avg}} = \\dfrac{W}{t}, \\quad P_{\\text{inst}} = \\vec{F}\\cdot\\vec{v} = Fv\\cos\\theta",
        "units": "1 W = 1 J s⁻¹; 1 hp = 746 W; 1 kWh = 3.6 × 10⁶ J (unit of ENERGY!)",
        "whenToUse": "Pump lifting water: P = (mgh + ½mv²)/t; constant power ⇒ v ∝ √t and x ∝ t^(3/2).",
        "keywords": [
          "power",
          "watt",
          "horsepower",
          "pump",
          "kwh"
        ]
      },
      {
        "id": "c11_ch5_elastic_1d",
        "label": "1D Elastic Collision Velocities",
        "eq": "v₁ = [(m₁−m₂)u₁ + 2m₂u₂]/(m₁+m₂) ;  e = (v₂−v₁)/(u₁−u₂) = 1",
        "latex": "v_1 = \\dfrac{(m_1 - m_2)u_1 + 2m_2 u_2}{m_1 + m_2}, \\quad e = \\dfrac{v_2 - v_1}{u_1 - u_2} = 1",
        "units": "Both momentum & KE conserved; equal masses exchange velocities!",
        "whenToUse": "In 2D elastic glancing collision of equal masses (u₂ = 0), they fly off at 90°.",
        "keywords": [
          "elastic collision",
          "restitution",
          "head on",
          "exchange velocities"
        ]
      },
      {
        "id": "c11_ch5_inelastic",
        "label": "Perfectly Inelastic Collision & KE Loss",
        "eq": "v_c = (m₁u₁ + m₂u₂)/(m₁+m₂) ;  ΔK_loss = ½ [m₁m₂/(m₁+m₂)](u₁ − u₂)²",
        "latex": "v_c = \\dfrac{m_1 u_1 + m_2 u_2}{m_1 + m_2}, \\quad \\Delta K_{\\text{loss}} = \\dfrac{1}{2}\\dfrac{m_1 m_2}{m_1 + m_2}(u_1 - u_2)^2",
        "units": "e = 0; momentum conserved, KE is NOT conserved (converted to heat/sound)",
        "whenToUse": "Ballistic pendulum or bullet embedding in a wooden block.",
        "keywords": [
          "inelastic",
          "loss of kinetic energy",
          "stick together",
          "ballistic"
        ]
      }
    ]
  },
  "6": {
    "name": "System of Particles and Rotational Motion",
    "unit": "Unit V · Rotational Motion",
    "theme": "theme-amber",
    "accent": "#d97706",
    "formulas": [
      {
        "id": "c11_ch6_com",
        "label": "Centre of Mass (Position, Velocity & Acceleration)",
        "eq": "R_cm = Σ(mᵢrᵢ)/M ;  V_cm = Σ(mᵢvᵢ)/M ;  F_ext = M a_cm",
        "latex": "\\vec{R}_{\\text{cm}} = \\dfrac{\\sum m_i \\vec{r}_i}{M}, \\quad \\vec{V}_{\\text{cm}} = \\dfrac{\\sum m_i \\vec{v}_i}{M}, \\quad \\vec{F}_{\\text{ext}} = M\\vec{a}_{\\text{cm}}",
        "units": "For two particles: r₁ = m₂d/(m₁+m₂) (COM is closer to heavier mass!)",
        "whenToUse": "Internal forces (like shell explosion in mid-air) NEVER alter the trajectory of the COM.",
        "keywords": [
          "centre of mass",
          "center of mass",
          "two particle",
          "explosion"
        ]
      },
      {
        "id": "c11_ch6_torque_angmom",
        "label": "Torque & Angular Momentum",
        "eq": "τ = r × F = I α ;  L = r × p = I ω ;  τ = dL / dt",
        "latex": "\\vec{\\tau} = \\vec{r}\\times\\vec{F} = I\\vec{\\alpha}, \\quad \\vec{L} = \\vec{r}\\times\\vec{p} = I\\vec{\\omega}, \\quad \\vec{\\tau} = \\dfrac{d\\vec{L}}{dt}",
        "units": "τ in N m; L in kg m² s⁻¹ (or J s); Rotational analogue of F = dp/dt",
        "whenToUse": "If τ_ext = 0, L = Iω = constant (ice skater pulling arms in spins faster!).",
        "keywords": [
          "torque",
          "angular momentum",
          "conservation",
          "skater",
          "couple"
        ]
      },
      {
        "id": "c11_ch6_moi_std",
        "label": "Standard Moments of Inertia (I = MK²)",
        "eq": "Ring: MR² ;  Disc/Cyl: ½MR² ;  Solid Sphere: ⅖MR² ;  Rod(mid): ML²/12",
        "latex": "I_{\\text{ring}} = MR^2, \\quad I_{\\text{disc}} = \\dfrac{1}{2}MR^2, \\quad I_{\\text{sphere}} = \\dfrac{2}{5}MR^2, \\quad I_{\\text{rod}} = \\dfrac{ML^2}{12}",
        "units": "SI Unit: kg m²; Hollow sphere = ⅔MR²; Rod about end = ML²/3",
        "whenToUse": "Memorize all 6 NCERT Table 6.1 values! Radius of gyration K = √(I/M).",
        "keywords": [
          "moment of inertia",
          "ring",
          "disc",
          "sphere",
          "rod",
          "gyration"
        ]
      },
      {
        "id": "c11_ch6_axes_theorems",
        "label": "Parallel & Perpendicular Axes Theorems",
        "eq": "I = I_cm + M d²  (Parallel) ;  I_z = I_x + I_y  (Perpendicular, planar)",
        "latex": "I = I_{\\text{cm}} + Md^2 \\;\\text{(Parallel)}, \\quad I_z = I_x + I_y \\;\\text{(Perpendicular, planar)}",
        "units": "Perpendicular axis theorem applies ONLY to 2D planar laminas!",
        "whenToUse": "Find MOI about a tangent or diameter (e.g., disc diameter = ¼MR², tangent in plane = ⁵⁄₄MR²).",
        "keywords": [
          "parallel axis",
          "perpendicular axis",
          "diameter",
          "tangent",
          "lamina"
        ]
      },
      {
        "id": "c11_ch6_rot_kinematics",
        "label": "Rotational Kinematics & Rotational Power",
        "eq": "ω = ω₀ + αt ;  θ = ω₀t + ½αt² ;  ω² = ω₀² + 2αθ ;  P = τω",
        "latex": "\\omega = \\omega_0 + \\alpha t, \\quad \\theta = \\omega_0 t + \\dfrac{1}{2}\\alpha t^2, \\quad \\omega^2 = \\omega_0^2 + 2\\alpha\\theta, \\quad P = \\tau\\omega",
        "units": "1 revolution = 2π rad; RPM to rad s⁻¹: ω = 2πN / 60",
        "whenToUse": "Flywheel speeding up/slowing down; work done W = τθ.",
        "keywords": [
          "angular acceleration",
          "flywheel",
          "rpm",
          "rotational power"
        ]
      },
      {
        "id": "c11_ch6_rot_ke",
        "label": "Rotational & Total Rolling Kinetic Energy",
        "eq": "K_rot = ½ I ω² = L²/(2I) ;  K_roll = ½Mv² (1 + K²/R²)",
        "latex": "K_{\\text{rot}} = \\dfrac{1}{2}I\\omega^2 = \\dfrac{L^2}{2I}, \\quad K_{\\text{roll}} = \\dfrac{1}{2}Mv^2\\!\\left(1 + \\dfrac{K^2}{R^2}\\right)",
        "units": "Pure rolling condition: v_cm = ωR and a_cm = αR",
        "whenToUse": "Split rolling energy into translational (½Mv²) + rotational (½Iω²).",
        "keywords": [
          "rolling",
          "rotational kinetic energy",
          "pure rolling",
          "radius of gyration"
        ]
      },
      {
        "id": "c11_ch6_rolling_incline",
        "label": "Rolling Down an Inclined Plane",
        "eq": "a = g sinθ / (1 + K²/R²) ;  v = √[2gh / (1 + K²/R²)]",
        "latex": "a = \\dfrac{g\\sin\\theta}{1 + \\frac{K^2}{R^2}}, \\quad v = \\sqrt{\\dfrac{2gh}{1 + \\frac{K^2}{R^2}}}",
        "units": "Race winner (smallest K²/R²): Solid Sphere (2/5) > Disc (1/2) > Hollow Sphere (2/3) > Ring (1)",
        "whenToUse": "Classic CBSE & JEE race problem! Independent of mass M and radius R.",
        "keywords": [
          "inclined plane",
          "rolling",
          "solid sphere",
          "ring",
          "disc",
          "reaches first"
        ]
      },
      {
        "id": "c11_ch6_equilibrium",
        "label": "Conditions for Rigid Body Equilibrium",
        "eq": "Translational: ΣF = 0 ;  Rotational: Στ = 0 (about any point)",
        "latex": "\\sum \\vec{F} = 0 \\;\\text{(Translational)}, \\quad \\sum \\vec{\\tau} = 0 \\;\\text{(Rotational)}",
        "units": "Principle of Moments: Load × Load arm = Effort × Effort arm",
        "whenToUse": "Ladder leaning against wall, beam on two knife-edges, or see-saw balance.",
        "keywords": [
          "equilibrium",
          "ladder",
          "beam",
          "moments",
          "couple"
        ]
      }
    ]
  },
  "7": {
    "name": "Gravitation",
    "unit": "Unit VI · Gravitation",
    "theme": "theme-rose",
    "accent": "#e11d48",
    "formulas": [
      {
        "id": "c11_ch7_kepler",
        "label": "Kepler's Laws of Planetary Motion",
        "eq": "dA/dt = L/(2m) = const ;  T² ∝ a³  (T² = 4π²a³ / GM)",
        "latex": "\\dfrac{dA}{dt} = \\dfrac{L}{2m} = \\text{const}, \\quad T^2 = \\dfrac{4\\pi^2}{GM}\\,a^3",
        "units": "2nd law follows from conservation of angular momentum (v_p r_p = v_a r_a)",
        "whenToUse": "Compare orbital periods of two satellites/planets: (T₁/T₂)² = (r₁/r₂)³.",
        "keywords": [
          "kepler",
          "areal velocity",
          "time period",
          "semi-major axis",
          "perihelion"
        ]
      },
      {
        "id": "c11_ch7_newton_grav",
        "label": "Newton's Universal Law & Surface Gravity",
        "eq": "F = G m₁m₂ / r² ;  g = GM / R² = (4/3)πGρR",
        "latex": "F = \\dfrac{G m_1 m_2}{r^2}, \\quad g = \\dfrac{GM}{R^2} = \\dfrac{4}{3}\\pi G\\rho R",
        "units": "G = 6.67 × 10⁻¹¹ N m² kg⁻²; R_E = 6400 km; g = 9.8 m s⁻²",
        "whenToUse": "Compare g on different planets using mass/radius or density/radius ratios.",
        "keywords": [
          "universal gravitation",
          "gravity",
          "density",
          "planet",
          "cavendish"
        ]
      },
      {
        "id": "c11_ch7_g_height",
        "label": "Variation of g with Altitude h",
        "eq": "g_h = g R² / (R + h)² ;  g_h ≈ g(1 − 2h/R)  (for h ≪ R)",
        "latex": "g_h = \\dfrac{gR^2}{(R + h)^2}, \\quad g_h \\approx g\\!\\left(1 - \\dfrac{2h}{R}\\right)\\;\\;(h \\ll R)",
        "units": "Use exact formula whenever h is comparable to R (e.g., h = R ⇒ g_h = g/4)",
        "whenToUse": "Remember: g decreases faster with height than with depth (2h/R vs d/R)!",
        "keywords": [
          "altitude",
          "height",
          "variation of g",
          "above surface"
        ]
      },
      {
        "id": "c11_ch7_g_depth",
        "label": "Variation of g with Depth d & Rotation",
        "eq": "g_d = g(1 − d/R) ;  g_λ = g − Rω² cos²λ",
        "latex": "g_d = g\\!\\left(1 - \\dfrac{d}{R}\\right), \\quad g_\\lambda = g - R\\omega^2\\cos^2\\lambda",
        "units": "At Earth's centre (d = R), g = 0; at poles (λ = 90°), g is maximum",
        "whenToUse": "Weight at depth d = R/2 is half of surface weight; g_h = g_d when d = 2h (for small h).",
        "keywords": [
          "depth",
          "centre of earth",
          "latitude",
          "equator",
          "poles"
        ]
      },
      {
        "id": "c11_ch7_gpe",
        "label": "Gravitational Potential & Potential Energy",
        "eq": "V = −GM / r ;  U = −GMm / r ;  ΔU = mgh / (1 + h/R)",
        "latex": "V = -\\dfrac{GM}{r}, \\quad U = -\\dfrac{GMm}{r}, \\quad \\Delta U = \\dfrac{mgh}{1 + h/R}",
        "units": "V in J kg⁻¹; U is always negative (bound attractive system)",
        "whenToUse": "Use ΔU = mgh/(1 + h/R) when lifting a body to large height h comparable to R!",
        "keywords": [
          "gravitational potential",
          "potential energy",
          "work done",
          "lift"
        ]
      },
      {
        "id": "c11_ch7_escape",
        "label": "Escape Velocity",
        "eq": "v_e = √(2GM / R) = √(2gR) ≈ 11.2 km/s (Earth)",
        "latex": "v_e = \\sqrt{\\dfrac{2GM}{R}} = \\sqrt{2gR} \\approx 11.2\\;\\text{km s}^{-1}",
        "units": "Independent of projectile mass m and angle of projection!",
        "whenToUse": "If launched with v > v_e, interstellar speed at infinity is v_∞ = √(v² − v_e²).",
        "keywords": [
          "escape velocity",
          "escape speed",
          "11.2",
          "interstellar"
        ]
      },
      {
        "id": "c11_ch7_orbital",
        "label": "Orbital Velocity & Time Period of Satellite",
        "eq": "v_o = √(GM / r) = √(gR² / (R+h)) ;  v_e = √2 v_o (near surface)",
        "latex": "v_o = \\sqrt{\\dfrac{GM}{R+h}}, \\quad T = 2\\pi\\sqrt{\\dfrac{(R+h)^3}{GM}}, \\quad v_e = \\sqrt{2}\\,v_o",
        "units": "Near Earth surface: v_o ≈ 7.92 km/s, T ≈ 84.6 min",
        "whenToUse": "Geostationary satellite: T = 24 h, h ≈ 35,800 km, equatorial plane, west-to-east.",
        "keywords": [
          "orbital velocity",
          "satellite",
          "geostationary",
          "polar satellite",
          "84.6"
        ]
      },
      {
        "id": "c11_ch7_sat_energy",
        "label": "Total Energy & Binding Energy of a Satellite",
        "eq": "K = +GMm/(2r) ;  U = −GMm/r ;  E = −GMm/(2r) = −K = U/2",
        "latex": "K = \\dfrac{GMm}{2r}, \\quad U = -\\dfrac{GMm}{r}, \\quad E = -\\dfrac{GMm}{2r} = -K = \\dfrac{U}{2}",
        "units": "Binding energy BE = −E = +GMm/(2r)",
        "whenToUse": "Notice the exact same E = −K = U/2 virial relation as Bohr's Hydrogen atom in Class XII!",
        "keywords": [
          "satellite energy",
          "binding energy",
          "total energy",
          "virial"
        ]
      }
    ]
  },
  "8": {
    "name": "Mechanical Properties of Solids",
    "unit": "Unit VII · Properties of Bulk Matter",
    "theme": "theme-cyan",
    "accent": "#0891b2",
    "formulas": [
      {
        "id": "c11_ch8_stress_strain",
        "label": "Stress, Strain & Hooke's Law",
        "eq": "Stress σ = F / A ;  Strain ε = ΔL / L ;  σ = E ε (elastic limit)",
        "latex": "\\sigma = \\dfrac{F}{A}, \\quad \\varepsilon = \\dfrac{\\Delta L}{L}, \\quad \\sigma = E\\,\\varepsilon",
        "units": "Stress & Modulus: N m⁻² or Pa; Strain is dimensionless",
        "whenToUse": "Breaking stress depends ONLY on material (independent of wire length or thickness).",
        "keywords": [
          "stress",
          "strain",
          "hooke",
          "breaking stress",
          "elastic limit"
        ]
      },
      {
        "id": "c11_ch8_youngs",
        "label": "Young's Modulus of Elasticity (Y)",
        "eq": "Y = (F L) / (A ΔL) ;  ΔL_self = (ρ g L²) / (2Y)",
        "latex": "Y = \\dfrac{FL}{A\\,\\Delta L}, \\quad \\Delta L_{\\text{self-weight}} = \\dfrac{\\rho g L^2}{2Y}",
        "units": "Y_steel > Y_rubber (steel is MORE elastic than rubber!)",
        "whenToUse": "Elongation under own weight acts as if entire weight Mg is concentrated at L/2.",
        "keywords": [
          "young",
          "elongation",
          "wire",
          "steel",
          "rubber",
          "own weight"
        ]
      },
      {
        "id": "c11_ch8_bulk",
        "label": "Bulk Modulus (B) & Compressibility (k)",
        "eq": "B = −ΔP / (ΔV / V) ;  Compressibility k = 1 / B",
        "latex": "B = -\\dfrac{\\Delta P}{\\Delta V / V}, \\quad k = \\dfrac{1}{B}",
        "units": "B in Pa; k in Pa⁻¹; Solids > Liquids > Gases for Bulk modulus",
        "whenToUse": "Find fractional volume change of a sphere/water at ocean depth ΔP = ρgh.",
        "keywords": [
          "bulk modulus",
          "compressibility",
          "hydraulic",
          "volume strain",
          "ocean"
        ]
      },
      {
        "id": "c11_ch8_shear",
        "label": "Shear Modulus (Modulus of Rigidity G)",
        "eq": "G = η = (F_t / A) / θ = (F_t L) / (A Δx)",
        "latex": "G = \\eta = \\dfrac{F_t / A}{\\theta} = \\dfrac{F_t L}{A\\,\\Delta x}",
        "units": "Defined ONLY for solids (fluids have G = 0); typically G ≈ Y/3",
        "whenToUse": "Tangential force shearing the top face of a metal cube/slab.",
        "keywords": [
          "shear modulus",
          "rigidity",
          "tangential",
          "cube"
        ]
      },
      {
        "id": "c11_ch8_poisson",
        "label": "Poisson's Ratio (σ)",
        "eq": "σ = −(Δd / d) / (ΔL / L) ;  −1 < σ < 0.5 (practical: 0 to 0.5)",
        "latex": "\\sigma = -\\dfrac{\\Delta d / d}{\\Delta L / L}, \\quad 0 \\le \\sigma \\le 0.5",
        "units": "Dimensionless ratio of lateral strain to longitudinal strain",
        "whenToUse": "For incompressible material (ΔV = 0), σ = 0.5.",
        "keywords": [
          "poisson",
          "lateral strain",
          "diameter",
          "incompressible"
        ]
      },
      {
        "id": "c11_ch8_elastic_energy",
        "label": "Elastic Potential Energy & Energy Density",
        "eq": "U = ½ F ΔL = ½ (YA/L)(ΔL)² ;  u = ½ × Stress × Strain = σ²/(2Y)",
        "latex": "U = \\dfrac{1}{2}F\\,\\Delta L, \\quad u = \\dfrac{U}{V} = \\dfrac{1}{2}\\sigma\\varepsilon = \\dfrac{\\sigma^2}{2Y} = \\dfrac{1}{2}Y\\varepsilon^2",
        "units": "u in J m⁻³; Area under Stress–Strain curve = Energy density",
        "whenToUse": "Half the work done by a hanging weight MgΔL is stored as elastic PE (½MgΔL), half lost as heat!",
        "keywords": [
          "elastic energy",
          "energy density",
          "stretched wire",
          "stress strain curve"
        ]
      },
      {
        "id": "c11_ch8_thermal_stress",
        "label": "Thermal Stress in a Clamped Rod",
        "eq": "σ_thermal = Y α ΔT ;  F_thermal = Y A α ΔT",
        "latex": "\\sigma_{\\text{thermal}} = Y\\alpha\\Delta T, \\quad F_{\\text{thermal}} = YA\\alpha\\Delta T",
        "units": "Independent of rod length L!",
        "whenToUse": "Metal rod fixed rigidly between two walls and heated/cooled by ΔT.",
        "keywords": [
          "thermal stress",
          "clamped",
          "rigid",
          "heated rod"
        ]
      },
      {
        "id": "c11_ch8_beam_sag",
        "label": "Depression of a Beam & Crane Rope Radius",
        "eq": "δ = W l³ / (4 b d³ Y) ;  A_min = Mg / σ_max",
        "latex": "\\delta = \\dfrac{W l^3}{4 b d^3 Y}, \\quad A_{\\min} = \\dfrac{Mg}{\\sigma_{\\max}}",
        "units": "Use I-shaped girders (large depth d) to minimize sag δ ∝ 1/d³",
        "whenToUse": "Explains why bridge beams are I-shaped and mountain height is limited to ~10 km (h_max = σ_max/ρg).",
        "keywords": [
          "beam",
          "girder",
          "crane",
          "mountain",
          "depression"
        ]
      }
    ]
  },
  "9": {
    "name": "Mechanical Properties of Fluids",
    "unit": "Unit VII · Properties of Bulk Matter",
    "theme": "theme-teal",
    "accent": "#0d9488",
    "formulas": [
      {
        "id": "c11_ch9_pascal_hydro",
        "label": "Hydrostatic Pressure & Pascal's Law (Hydraulic Lift)",
        "eq": "P = P₀ + ρgh ;  F₁ / A₁ = F₂ / A₂",
        "latex": "P = P_0 + \\rho gh, \\quad \\dfrac{F_1}{A_1} = \\dfrac{F_2}{A_2}",
        "units": "1 atm = 1.013 × 10⁵ Pa = 76 cm Hg; Gauge pressure = P − P₀ = ρgh",
        "whenToUse": "Hydrostatic paradox: pressure depends ONLY on vertical depth h, not container shape.",
        "keywords": [
          "pascal",
          "hydraulic",
          "hydrostatic",
          "gauge pressure",
          "manometer"
        ]
      },
      {
        "id": "c11_ch9_archimedes",
        "label": "Archimedes' Principle & Law of Floatation",
        "eq": "F_B = V_sub ρ_fluid g ;  Fraction submerged = ρ_body / ρ_fluid",
        "latex": "F_B = V_{\\text{sub}}\\rho_f g, \\quad \\dfrac{V_{\\text{sub}}}{V} = \\dfrac{\\rho_{\\text{body}}}{\\rho_f}",
        "units": "Apparent weight in fluid = W(1 − ρ_f / ρ_b)",
        "whenToUse": "Floating ice/ship problems; melting ice floating in pure water keeps water level UNCHANGED.",
        "keywords": [
          "buoyancy",
          "archimedes",
          "floating",
          "submerged",
          "ice"
        ]
      },
      {
        "id": "c11_ch9_continuity",
        "label": "Equation of Continuity (Conservation of Mass)",
        "eq": "A₁ v₁ = A₂ v₂ = Q (Volume flow rate)",
        "latex": "A_1 v_1 = A_2 v_2 = \\text{const}",
        "units": "Q in m³ s⁻¹; narrower pipe ⇒ faster fluid speed",
        "whenToUse": "Valid for steady, incompressible fluid flow; combine with Bernoulli's equation.",
        "keywords": [
          "continuity",
          "flow rate",
          "pipe",
          "nozzle",
          "narrow"
        ]
      },
      {
        "id": "c11_ch9_bernoulli",
        "label": "Bernoulli's Theorem & Torricelli's Law",
        "eq": "P + ½ρv² + ρgh = const ;  v_efflux = √(2gh)",
        "latex": "P + \\dfrac{1}{2}\\rho v^2 + \\rho gh = \\text{const}, \\quad v_{\\text{efflux}} = \\sqrt{2gh}",
        "units": "Conservation of energy per unit volume; dynamic lift ΔP = ½ρ(v₂² − v₁²)",
        "whenToUse": "Aerofoil lift, Magnus effect (spinning ball), venturimeter, and roof blowing off in storms!",
        "keywords": [
          "bernoulli",
          "torricelli",
          "aerofoil",
          "venturimeter",
          "magnus",
          "efflux"
        ]
      },
      {
        "id": "c11_ch9_viscosity_stokes",
        "label": "Newton's Law of Viscosity & Stokes' Law",
        "eq": "F = −η A (dv/dx) ;  F_viscous = 6π η r v",
        "latex": "F = -\\eta A\\dfrac{dv}{dx}, \\quad F_v = 6\\pi\\eta r v",
        "units": "η in Pa s (or Poiseuille); 1 Pa s = 10 Poise; [η] = [ML⁻¹T⁻¹]",
        "whenToUse": "Viscosity of liquids DECREASES with T, whereas viscosity of gases INCREASES with T.",
        "keywords": [
          "viscosity",
          "stokes",
          "poise",
          "velocity gradient"
        ]
      },
      {
        "id": "c11_ch9_terminal_vel",
        "label": "Terminal Velocity & Reynolds Number",
        "eq": "v_t = 2r²(ρ − σ)g / (9η) ;  R_e = ρ v d / η",
        "latex": "v_t = \\dfrac{2r^2(\\rho - \\sigma)g}{9\\eta}, \\quad R_e = \\dfrac{\\rho v d}{\\eta}",
        "units": "v_t ∝ r²; R_e < 1000 (streamline/laminar), R_e > 2000 (turbulent)",
        "whenToUse": "Raindrop falling at constant terminal speed; if n drops coalesce, R = n^(1/3) r ⇒ v_t' = n^(2/3) v_t.",
        "keywords": [
          "terminal velocity",
          "raindrop",
          "reynolds",
          "turbulent",
          "coalesce"
        ]
      },
      {
        "id": "c11_ch9_surface_tension",
        "label": "Surface Tension, Surface Energy & Excess Pressure",
        "eq": "S = F / l = ΔU / ΔA ;  ΔP_drop = 2S/R ;  ΔP_bubble = 4S/R",
        "latex": "S = \\dfrac{F}{l} = \\dfrac{\\Delta U}{\\Delta A}, \\quad \\Delta P_{\\text{drop}} = \\dfrac{2S}{R}, \\quad \\Delta P_{\\text{bubble}} = \\dfrac{4S}{R}",
        "units": "S in N m⁻¹ or J m⁻²; soap bubble has TWO free surfaces (4S/R!)",
        "whenToUse": "Work to blow soap bubble of radius R: W = 2 × 4πR²S = 8πR²S. Smaller bubble has higher pressure!",
        "keywords": [
          "surface tension",
          "surface energy",
          "excess pressure",
          "soap bubble",
          "drop"
        ]
      },
      {
        "id": "c11_ch9_capillary",
        "label": "Capillary Rise (Ascent Formula)",
        "eq": "h = (2 S cosθ) / (r ρ g) ;  h r = const",
        "latex": "h = \\dfrac{2S\\cos\\theta}{r\\rho g}, \\quad h\\,r = \\text{const}",
        "units": "θ < 90° (water-glass) ⇒ rise; θ > 90° (Hg-glass) ⇒ depression",
        "whenToUse": "In a tube of insufficient length (L < h), liquid does NOT overflow — meniscus flattens (R' increases).",
        "keywords": [
          "capillary",
          "ascent",
          "meniscus",
          "angle of contact",
          "mercury"
        ]
      }
    ]
  },
  "10": {
    "name": "Thermal Properties of Matter",
    "unit": "Unit VII · Properties of Bulk Matter",
    "theme": "theme-orange",
    "accent": "#ea580c",
    "formulas": [
      {
        "id": "c11_ch10_temp_scales",
        "label": "Temperature Scale Conversions",
        "eq": "C / 5 = (F − 32) / 9 = (K − 273.15) / 5",
        "latex": "\\dfrac{C}{5} = \\dfrac{F - 32}{9} = \\dfrac{K - 273.15}{5}",
        "units": "−40°C = −40°F; Triple point of water = 273.16 K (0.01°C)",
        "whenToUse": "For temperature DIFFERENCES: ΔK = Δ°C = (5/9)Δ°F.",
        "keywords": [
          "celsius",
          "fahrenheit",
          "kelvin",
          "thermometer",
          "triple point"
        ]
      },
      {
        "id": "c11_ch10_expansion",
        "label": "Linear, Area & Volume Thermal Expansion",
        "eq": "ΔL = LαΔT ;  ΔA = AβΔT ;  ΔV = VγΔT ;  α : β : γ = 1 : 2 : 3",
        "latex": "\\Delta L = L\\alpha\\Delta T, \\quad \\Delta V = V\\gamma\\Delta T, \\quad \\alpha : \\beta : \\gamma = 1 : 2 : 3",
        "units": "α, β, γ in K⁻¹ or °C⁻¹; ρ' ≈ ρ(1 − γΔT)",
        "whenToUse": "Water shows anomalous expansion between 0°C and 4°C (maximum density at 4°C).",
        "keywords": [
          "thermal expansion",
          "linear",
          "coefficient",
          "anomalous",
          "4 degree"
        ]
      },
      {
        "id": "c11_ch10_calorimetry",
        "label": "Specific Heat, Latent Heat & Calorimetry",
        "eq": "Q = m c ΔT ;  Q_phase = m L ;  Heat Lost = Heat Gained",
        "latex": "Q = mc\\Delta T, \\quad Q_{\\text{phase}} = mL, \\quad Q_{\\text{lost}} = Q_{\\text{gained}}",
        "units": "c_water = 4186 J kg⁻¹K⁻¹ = 1 cal g⁻¹°C⁻¹; L_ice = 80 cal/g; L_steam = 540 cal/g",
        "whenToUse": "Steam burns are more severe than boiling water at 100°C due to extra 540 cal/g latent heat!",
        "keywords": [
          "calorimetry",
          "specific heat",
          "latent heat",
          "ice",
          "steam",
          "mixture"
        ]
      },
      {
        "id": "c11_ch10_conduction",
        "label": "Thermal Conduction & Thermal Resistance",
        "eq": "H = dQ/dt = K A (T₁ − T₂) / L ;  R_th = L / (K A)",
        "latex": "H = \\dfrac{dQ}{dt} = \\dfrac{KA(T_1 - T_2)}{L}, \\quad R_{\\text{th}} = \\dfrac{L}{KA}",
        "units": "K in W m⁻¹ K⁻¹; Series: R_eq = R₁ + R₂; Parallel: 1/R_eq = 1/R₁ + 1/R₂",
        "whenToUse": "Treat composite slabs just like electrical resistors (T ↔ V, H ↔ I) to find junction temperature!",
        "keywords": [
          "conduction",
          "thermal conductivity",
          "composite slab",
          "junction temperature"
        ]
      },
      {
        "id": "c11_ch10_stefan",
        "label": "Stefan–Boltzmann Law of Radiation",
        "eq": "P = e σ A T⁴ ;  P_net = e σ A (T⁴ − T₀⁴)",
        "latex": "P = e\\sigma A T^4, \\quad P_{\\text{net}} = e\\sigma A(T^4 - T_0^4)",
        "units": "σ = 5.67 × 10⁻⁸ W m⁻² K⁻⁴; T MUST be in Kelvin!",
        "whenToUse": "Doubling absolute temperature T increases radiated power 16-fold (2⁴ = 16).",
        "keywords": [
          "stefan",
          "boltzmann",
          "blackbody",
          "radiation",
          "emissivity"
        ]
      },
      {
        "id": "c11_ch10_wien",
        "label": "Wien's Displacement Law",
        "eq": "λ_m · T = b = 2.9 × 10⁻³ m K",
        "latex": "\\lambda_m T = b = 2.9\\times 10^{-3}\\;\\text{m K}",
        "units": "Hotter stars peak at shorter wavelengths (blue > white > yellow > red)",
        "whenToUse": "Find surface temperature of Sun or stars from their peak emission wavelength λ_m.",
        "keywords": [
          "wien",
          "displacement law",
          "wavelength",
          "star",
          "blackbody"
        ]
      },
      {
        "id": "c11_ch10_newton_cool",
        "label": "Newton's Law of Cooling",
        "eq": "−dT/dt = k(T − T₀) ;  (T₁ − T₂)/t = K [(T₁ + T₂)/2 − T₀]",
        "latex": "-\\dfrac{dT}{dt} = k(T - T_0), \\quad \\dfrac{T_1 - T_2}{t} = K\\!\\left(\\dfrac{T_1 + T_2}{2} - T_0\\right)",
        "units": "Valid for small temperature difference (T − T₀) ≪ T₀",
        "whenToUse": "Top Class XI numerical: use average-temperature form to find time to cool across next interval.",
        "keywords": [
          "newton",
          "cooling",
          "surroundings",
          "cools from"
        ]
      },
      {
        "id": "c11_ch10_pendulum_temp",
        "label": "Thermal Effect on Pendulum Clock",
        "eq": "ΔT / T = ½ α Δθ  (Time lost/day = ½ α Δθ × 86400 s)",
        "latex": "\\dfrac{\\Delta T}{T} = \\dfrac{1}{2}\\alpha\\,\\Delta\\theta",
        "units": "Summer (↑θ): L increases ⇒ T increases ⇒ clock runs SLOW (loses time)",
        "whenToUse": "Classic conceptual & numerical question linking thermal expansion with SHM.",
        "keywords": [
          "pendulum clock",
          "summer",
          "winter",
          "loses time",
          "gains time"
        ]
      }
    ]
  },
  "11": {
    "name": "Thermodynamics",
    "unit": "Unit VIII · Thermodynamics",
    "theme": "theme-red",
    "accent": "#dc2626",
    "formulas": [
      {
        "id": "c11_ch11_first_law",
        "label": "First Law of Thermodynamics",
        "eq": "ΔQ = ΔU + ΔW = ΔU + P ΔV",
        "latex": "\\Delta Q = \\Delta U + \\Delta W = \\Delta U + P\\,\\Delta V",
        "units": "ΔU depends ONLY on initial & final states; ΔQ and ΔW are path functions",
        "whenToUse": "Sign convention: +ΔQ (heat absorbed), +ΔW (work done BY gas during expansion), ΔU = n C_v ΔT.",
        "keywords": [
          "first law",
          "internal energy",
          "work done",
          "state function",
          "cyclic"
        ]
      },
      {
        "id": "c11_ch11_mayer",
        "label": "Mayer's Relation & Adiabatic Index (γ)",
        "eq": "C_p − C_v = R ;  γ = C_p / C_v = 1 + 2/f",
        "latex": "C_p - C_v = R, \\quad \\gamma = \\dfrac{C_p}{C_v} = 1 + \\dfrac{2}{f}",
        "units": "R = 8.314 J mol⁻¹ K⁻¹; Monoatomic γ = 5/3, Diatomic γ = 7/5 = 1.4",
        "whenToUse": "C_p > C_v because at constant pressure extra heat is needed to perform expansion work PΔV.",
        "keywords": [
          "mayer",
          "Cp - Cv",
          "gamma",
          "molar specific heat"
        ]
      },
      {
        "id": "c11_ch11_isothermal",
        "label": "Isothermal Process (T = const, ΔU = 0)",
        "eq": "PV = const ;  W_iso = nRT ln(V₂/V₁) = 2.303 nRT log₁₀(P₁/P₂)",
        "latex": "PV = \\text{const}, \\quad W_{\\text{iso}} = nRT\\ln\\!\\left(\\dfrac{V_2}{V_1}\\right) = 2.303\\,nRT\\log_{10}\\!\\left(\\dfrac{P_1}{P_2}\\right)",
        "units": "Slow process in conducting walls; Slope on P–V graph = −P/V",
        "whenToUse": "All heat supplied converts directly into work (ΔQ = ΔW since ΔU = 0).",
        "keywords": [
          "isothermal",
          "constant temperature",
          "work done",
          "log"
        ]
      },
      {
        "id": "c11_ch11_adiabatic",
        "label": "Adiabatic Process (ΔQ = 0)",
        "eq": "PV^γ = const ;  TV^(γ−1) = const ;  W_ad = nR(T₁ − T₂) / (γ − 1)",
        "latex": "PV^\\gamma = \\text{const}, \\quad TV^{\\gamma-1} = \\text{const}, \\quad W_{\\text{ad}} = \\dfrac{P_1 V_1 - P_2 V_2}{\\gamma - 1} = \\dfrac{nR(T_1 - T_2)}{\\gamma - 1}",
        "units": "Sudden/fast process (tyre burst); Adiabatic slope = −γ(P/V) (γ times steeper!)",
        "whenToUse": "Adiabatic expansion cools the gas (ΔU = −W < 0); adiabatic compression heats it.",
        "keywords": [
          "adiabatic",
          "steep",
          "tyre burst",
          "slope",
          "sudden"
        ]
      },
      {
        "id": "c11_ch11_isobaric_isochoric",
        "label": "Isobaric (P = const) & Isochoric (V = const) Processes",
        "eq": "Isobaric: W = PΔV = nRΔT ;  Isochoric: W = 0, ΔQ = ΔU = nC_vΔT",
        "latex": "\\text{Isobaric: } W = P\\Delta V = nR\\Delta T \\quad | \\quad \\text{Isochoric: } W = 0,\\; \\Delta Q = nC_v\\Delta T",
        "units": "Area under P–V curve = Work done; Clockwise cycle = +W, Anticlockwise = −W",
        "whenToUse": "For cyclic processes: ΔU_cycle = 0, so ΔQ_net = W_net = Enclosed area on P–V diagram.",
        "keywords": [
          "isobaric",
          "isochoric",
          "p-v diagram",
          "cyclic",
          "area"
        ]
      },
      {
        "id": "c11_ch11_heat_engine",
        "label": "Heat Engine Efficiency (η)",
        "eq": "η = W / Q₁ = 1 − Q₂ / Q₁",
        "latex": "\\eta = \\dfrac{W}{Q_1} = 1 - \\dfrac{Q_2}{Q_1}",
        "units": "Q₁ = heat absorbed from hot source; Q₂ = heat rejected to cold sink",
        "whenToUse": "By Kelvin–Planck statement of 2nd Law, η can NEVER be 100% (Q₂ cannot be zero).",
        "keywords": [
          "heat engine",
          "efficiency",
          "kelvin planck",
          "second law"
        ]
      },
      {
        "id": "c11_ch11_carnot",
        "label": "Carnot Engine Efficiency (Ideal Reversible Cycle)",
        "eq": "η_Carnot = 1 − (T₂ / T₁)  (T₁, T₂ MUST be in Kelvin!)",
        "latex": "\\eta_{\\text{Carnot}} = 1 - \\dfrac{T_2}{T_1}",
        "units": "Consists of 2 isothermal + 2 adiabatic steps; independent of working substance",
        "whenToUse": "Always convert °C to K (+273)! Lowering sink T₂ improves η more than raising source T₁ by same ΔT.",
        "keywords": [
          "carnot",
          "reversible",
          "efficiency",
          "source",
          "sink"
        ]
      },
      {
        "id": "c11_ch11_refrigerator",
        "label": "Refrigerator / Heat Pump Coefficient of Performance",
        "eq": "α (COP) = Q₂ / W = T₂ / (T₁ − T₂) ;  α = (1 − η) / η",
        "latex": "\\alpha = \\dfrac{Q_2}{W} = \\dfrac{Q_2}{Q_1 - Q_2} = \\dfrac{T_2}{T_1 - T_2} = \\dfrac{1 - \\eta}{\\eta}",
        "units": "COP can be > 1 (typically 3–5); Q₁ = Q₂ + W",
        "whenToUse": "Relates Carnot efficiency η and refrigerator COP directly without recomputing temperatures.",
        "keywords": [
          "refrigerator",
          "cop",
          "coefficient of performance",
          "clausius"
        ]
      }
    ]
  },
  "12": {
    "name": "Kinetic Theory",
    "unit": "Unit IX · Behaviour of Perfect Gas & Kinetic Theory",
    "theme": "theme-blue",
    "accent": "#2563eb",
    "formulas": [
      {
        "id": "c11_ch12_ideal_gas",
        "label": "Ideal Gas Equation (Molar & Molecular Forms)",
        "eq": "PV = nRT = N k_B T ;  P = (ρ R T) / M",
        "latex": "PV = nRT = N k_B T, \\quad P = \\dfrac{\\rho RT}{M}",
        "units": "R = 8.314 J mol⁻¹K⁻¹; k_B = R/N_A = 1.38 × 10⁻²³ J K⁻¹",
        "whenToUse": "Real gases behave ideally at LOW pressure and HIGH temperature.",
        "keywords": [
          "ideal gas",
          "boltzmann",
          "density",
          "avogadro",
          "boyle"
        ]
      },
      {
        "id": "c11_ch12_ktg_pressure",
        "label": "Kinetic Theory Pressure & Kinetic Energy Relation",
        "eq": "P = (1/3) ρ v_rms² = (2/3) E_trans ;  E_trans = (3/2) PV",
        "latex": "P = \\dfrac{1}{3}\\rho\\,v_{\\text{rms}}^2 = \\dfrac{2}{3}E_{\\text{trans}}, \\quad K_{\\text{avg/molecule}} = \\dfrac{3}{2}k_B T",
        "units": "Average translational KE depends ONLY on absolute temperature T (same for all gases!)",
        "whenToUse": "Top 5-mark derivation! At same T, O₂ and H₂ molecules have the EXACT same average translational KE.",
        "keywords": [
          "kinetic theory",
          "pressure",
          "rms",
          "translational kinetic energy"
        ]
      },
      {
        "id": "c11_ch12_speeds",
        "label": "RMS, Average & Most Probable Speeds",
        "eq": "v_rms = √(3RT/M) ;  v_avg = √(8RT/πM) ;  v_mp = √(2RT/M)",
        "latex": "v_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}, \\quad v_{\\text{avg}} = \\sqrt{\\dfrac{8RT}{\\pi M}}, \\quad v_{\\text{mp}} = \\sqrt{\\dfrac{2RT}{M}}",
        "units": "Always: v_rms > v_avg > v_mp (ratio 1.73 : 1.60 : 1.41)",
        "whenToUse": "Use M in kg/mol (e.g., O₂ = 32×10⁻³ kg/mol)! Lighter gas (H₂) moves 4× faster than O₂ at same T.",
        "keywords": [
          "rms speed",
          "most probable",
          "average speed",
          "temperature",
          "molar mass"
        ]
      },
      {
        "id": "c11_ch12_equipartition",
        "label": "Law of Equipartition of Energy",
        "eq": "E_per_DOF = ½ k_B T ;  U_molar = (f / 2) R T ;  U = (f / 2) n R T",
        "latex": "E_{\\text{DOF}} = \\dfrac{1}{2}k_B T, \\quad U = \\dfrac{f}{2}nRT",
        "units": "Degrees of freedom f: Monoatomic = 3, Diatomic (rigid) = 5, Non-linear polyatomic = 6",
        "whenToUse": "Foundation for deriving C_v, C_p, and γ of any ideal gas.",
        "keywords": [
          "equipartition",
          "degrees of freedom",
          "monoatomic",
          "diatomic",
          "polyatomic"
        ]
      },
      {
        "id": "c11_ch12_specific_heats",
        "label": "Specific Heats C_v, C_p & γ from Degrees of Freedom",
        "eq": "C_v = (f/2)R ;  C_p = (f/2 + 1)R ;  γ = 1 + 2/f",
        "latex": "C_v = \\dfrac{f}{2}R, \\quad C_p = \\left(\\dfrac{f}{2} + 1\\right)R, \\quad \\gamma = 1 + \\dfrac{2}{f}",
        "units": "Mono (f=3): C_v=3R/2, γ=1.67 | Diatomic (f=5): C_v=5R/2, γ=1.40 | Solids (f=6): C=3R",
        "whenToUse": "Dulong–Petit law for solids: 3 translational + 3 vibrational potential DOF ⇒ C = 3R ≈ 25 J mol⁻¹K⁻¹.",
        "keywords": [
          "specific heat",
          "dulong petit",
          "gamma",
          "diatomic",
          "monoatomic"
        ]
      },
      {
        "id": "c11_ch12_gas_mixture",
        "label": "Gas Mixture Equivalent C_v and γ",
        "eq": "C_v,mix = (n₁C_v1 + n₂C_v2)/(n₁+n₂) ;  (n₁+n₂)/(γ_mix−1) = n₁/(γ₁−1) + n₂/(γ₂−1)",
        "latex": "C_{v,\\text{mix}} = \\dfrac{n_1 C_{v1} + n_2 C_{v2}}{n_1 + n_2}, \\quad \\dfrac{n_1 + n_2}{\\gamma_{\\text{mix}} - 1} = \\dfrac{n_1}{\\gamma_1 - 1} + \\dfrac{n_2}{\\gamma_2 - 1}",
        "units": "Mix of 1 mol mono + 1 mol diatomic gives γ_mix = 1.5",
        "whenToUse": "High-yield JEE/NEET and Class XI competency MCQ formula.",
        "keywords": [
          "mixture",
          "two gases",
          "gamma mix",
          "moles"
        ]
      },
      {
        "id": "c11_ch12_mean_free_path",
        "label": "Mean Free Path (λ)",
        "eq": "λ = 1 / (√2 π n d²) = k_B T / (√2 π d² P)",
        "latex": "\\lambda = \\dfrac{1}{\\sqrt{2}\\,\\pi n d^2} = \\dfrac{k_B T}{\\sqrt{2}\\,\\pi d^2 P}",
        "units": "n = number density (N/V); d = molecular diameter (m)",
        "whenToUse": "At constant T, λ ∝ 1/P; at constant P, λ ∝ T; at constant V (constant n), λ is independent of T!",
        "keywords": [
          "mean free path",
          "collision",
          "diameter",
          "number density"
        ]
      },
      {
        "id": "c11_ch12_dalton",
        "label": "Dalton's Law of Partial Pressures & Collision Frequency",
        "eq": "P_total = P₁ + P₂ + ... ;  f_coll = v_avg / λ = √2 π n d² v_avg",
        "latex": "P_{\\text{total}} = \\sum P_i, \\quad f_{\\text{coll}} = \\dfrac{v_{\\text{avg}}}{\\lambda}",
        "units": "Valid for non-reacting ideal gases in the same vessel at temperature T",
        "whenToUse": "Find total pressure when two bulbs of gases are connected by a stopcock.",
        "keywords": [
          "dalton",
          "partial pressure",
          "collision frequency",
          "stopcock"
        ]
      }
    ]
  },
  "13": {
    "name": "Oscillations",
    "unit": "Unit X · Oscillations & Waves",
    "theme": "theme-fuchsia",
    "accent": "#c026d3",
    "formulas": [
      {
        "id": "c11_ch13_shm_eq",
        "label": "SHM Displacement & Differential Equation",
        "eq": "x(t) = A cos(ωt + φ) ;  d²x/dt² + ω²x = 0 ;  a = −ω²x",
        "latex": "x(t) = A\\cos(\\omega t + \\phi), \\quad \\dfrac{d^2 x}{dt^2} + \\omega^2 x = 0, \\quad a = -\\omega^2 x",
        "units": "ω = 2π/T = 2πν (rad s⁻¹); Restoring force F = −kx with k = mω²",
        "whenToUse": "Acceleration is ALWAYS opposite to displacement (phase difference π between a and x).",
        "keywords": [
          "shm",
          "simple harmonic",
          "amplitude",
          "phase",
          "restoring force"
        ]
      },
      {
        "id": "c11_ch13_shm_vel_acc",
        "label": "SHM Velocity & Acceleration vs Position",
        "eq": "v = ±ω √(A² − x²) ;  v_max = ωA (at x=0) ;  a_max = ω²A (at x=±A)",
        "latex": "v = \\pm\\omega\\sqrt{A^2 - x^2}, \\quad v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A",
        "units": "Phase lead: v leads x by π/2; a leads v by π/2 and leads x by π",
        "whenToUse": "Given v_max and a_max: ω = a_max/v_max and A = v_max²/a_max!",
        "keywords": [
          "maximum velocity",
          "maximum acceleration",
          "mean position",
          "extreme"
        ]
      },
      {
        "id": "c11_ch13_shm_energy",
        "label": "Kinetic, Potential & Total Energy in SHM",
        "eq": "K = ½k(A² − x²) ;  U = ½kx² ;  E = K + U = ½kA² = ½mω²A²",
        "latex": "K = \\dfrac{1}{2}k(A^2 - x^2), \\quad U = \\dfrac{1}{2}kx^2, \\quad E = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}m\\omega^2 A^2",
        "units": "K = U at x = ±A/√2; Energy oscillates at frequency 2ν (TWICE SHM frequency!)",
        "whenToUse": "CBSE favourite MCQ: if SHM frequency is f, KE and PE oscillate with frequency 2f.",
        "keywords": [
          "energy in shm",
          "kinetic",
          "potential",
          "2f",
          "A/sqrt(2)"
        ]
      },
      {
        "id": "c11_ch13_spring_mass",
        "label": "Time Period of Spring–Mass System",
        "eq": "T = 2π √(m / k) ;  Series: 1/k_s = 1/k₁ + 1/k₂ ;  Parallel: k_p = k₁ + k₂",
        "latex": "T = 2\\pi\\sqrt{\\dfrac{m}{k}}, \\quad \\dfrac{1}{k_s} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}, \\quad k_p = k_1 + k_2",
        "units": "Independent of g (same on Moon and in space!); cutting spring in n pieces ⇒ k' = nk",
        "whenToUse": "Vertical spring oscillates with the EXACT same period T = 2π√(m/k) as a horizontal spring.",
        "keywords": [
          "spring",
          "time period",
          "series",
          "parallel",
          "cut into",
          "moon"
        ]
      },
      {
        "id": "c11_ch13_pendulum",
        "label": "Simple Pendulum & Effective Gravity",
        "eq": "T = 2π √(L / g_eff) ;  Seconds pendulum: T = 2 s, L ≈ 1 m",
        "latex": "T = 2\\pi\\sqrt{\\dfrac{L}{g_{\\text{eff}}}}, \\quad T_{\\text{seconds}} = 2\\;\\text{s}\\;(L \\approx 0.993\\;\\text{m})",
        "units": "Valid for small angles (sinθ ≈ θ); independent of bob mass m",
        "whenToUse": "In lift moving up with a: g_eff = g + a; down: g_eff = g − a; horizontal car: g_eff = √(g² + a²).",
        "keywords": [
          "simple pendulum",
          "seconds pendulum",
          "effective gravity",
          "lift",
          "length"
        ]
      },
      {
        "id": "c11_ch13_long_pendulum",
        "label": "Infinite-Length Pendulum & Tunnel Through Earth",
        "eq": "T = 2π √[1 / (g(1/L + 1/R))] ;  L → ∞: T = 2π√(R/g) ≈ 84.6 min",
        "latex": "T = 2\\pi\\sqrt{\\dfrac{1}{g\\!\\left(\\frac{1}{L} + \\frac{1}{R}\\right)}}, \\quad T_{\\text{tunnel}} = 2\\pi\\sqrt{\\dfrac{R}{g}} \\approx 84.6\\;\\text{min}",
        "units": "Same 84.6 min period as a surface-skimming Earth satellite!",
        "whenToUse": "Classic Class XI & JEE crossover between Gravitation and SHM.",
        "keywords": [
          "infinite length",
          "tunnel",
          "earth",
          "84.6"
        ]
      },
      {
        "id": "c11_ch13_u_tube_float",
        "label": "Liquid in U-Tube & Floating Cylinder SHM",
        "eq": "U-tube: T = 2π √(L / 2g) ;  Floating cylinder: T = 2π √(h / g)",
        "latex": "T_{\\text{U-tube}} = 2\\pi\\sqrt{\\dfrac{L}{2g}}, \\quad T_{\\text{float}} = 2\\pi\\sqrt{\\dfrac{h}{g}}",
        "units": "L = total length of liquid column; h = submerged depth at equilibrium",
        "whenToUse": "Instant formula for fluid-oscillation competency questions.",
        "keywords": [
          "u-tube",
          "liquid column",
          "floating",
          "cylinder",
          "oscillation"
        ]
      },
      {
        "id": "c11_ch13_shm_time_shortcut",
        "label": "SHM Time-Interval Shortcuts (Phasor Circle)",
        "eq": "0 → A/2: T/12 ;  A/2 → A: T/6 ;  0 → A/√2: T/8 ;  0 → A: T/4",
        "latex": "0 \\to \\dfrac{A}{2}: \\dfrac{T}{12}, \\quad \\dfrac{A}{2} \\to A: \\dfrac{T}{6}, \\quad 0 \\to \\dfrac{A}{\\sqrt{2}}: \\dfrac{T}{8}",
        "units": "Particle moves fastest near mean position and slowest near extremes",
        "whenToUse": "Solves 'time taken to go from x = 0 to A/2' MCQs in 2 seconds without inverse trig!",
        "keywords": [
          "time taken",
          "A/2",
          "T/12",
          "T/6",
          "phasor"
        ]
      }
    ]
  },
  "14": {
    "name": "Waves",
    "unit": "Unit X · Oscillations & Waves",
    "theme": "theme-slate",
    "accent": "#0f766e",
    "formulas": [
      {
        "id": "c11_ch14_progressive",
        "label": "Plane Progressive Harmonic Wave Equation",
        "eq": "y(x,t) = A sin(kx − ωt + φ) ;  v = ω / k = ν λ",
        "latex": "y(x,t) = A\\sin(kx - \\omega t + \\phi), \\quad v = \\dfrac{\\omega}{k} = \\nu\\lambda",
        "units": "k = 2π/λ (angular wave number, rad m⁻¹); ω = 2π/T; (−) for +x, (+) for −x",
        "whenToUse": "Read A, k, ω directly from given wave equation; particle speed v_p = −v (∂y/∂x).",
        "keywords": [
          "progressive wave",
          "wave number",
          "wavelength",
          "amplitude",
          "phase"
        ]
      },
      {
        "id": "c11_ch14_string_speed",
        "label": "Speed of Transverse Wave on a Stretched String",
        "eq": "v = √(T / μ)  where μ = m / L = ρ A",
        "latex": "v = \\sqrt{\\dfrac{T}{\\mu}}, \\quad \\mu = \\dfrac{m}{L} = \\rho A",
        "units": "T = tension (N); μ = linear mass density (kg m⁻¹)",
        "whenToUse": "Depends ONLY on tension & linear mass density (independent of frequency or amplitude).",
        "keywords": [
          "transverse wave",
          "stretched string",
          "tension",
          "linear mass density"
        ]
      },
      {
        "id": "c11_ch14_sound_laplace",
        "label": "Speed of Sound (Newton–Laplace Formula)",
        "eq": "v_gas = √(γ P / ρ) = √(γ R T / M) ;  v_solid = √(Y / ρ)",
        "latex": "v_{\\text{gas}} = \\sqrt{\\dfrac{\\gamma P}{\\rho}} = \\sqrt{\\dfrac{\\gamma RT}{M}}, \\quad v_{\\text{solid}} = \\sqrt{\\dfrac{Y}{\\rho}}",
        "units": "Laplace adiabatic correction (γ = 1.4 for air) gives ~331 m/s at 0°C; v ∝ √T",
        "whenToUse": "At constant T, speed of sound in gas is INDEPENDENT of pressure P! Humidity INCREASES speed.",
        "keywords": [
          "laplace",
          "newton",
          "speed of sound",
          "adiabatic",
          "humidity",
          "temperature"
        ]
      },
      {
        "id": "c11_ch14_superposition",
        "label": "Principle of Superposition & Phase–Path Relation",
        "eq": "y = y₁ + y₂ ;  Δφ = (2π / λ) Δx = (2π / T) Δt",
        "latex": "y = y_1 + y_2, \\quad \\Delta\\phi = \\dfrac{2\\pi}{\\lambda}\\Delta x = \\dfrac{2\\pi}{T}\\Delta t",
        "units": "Constructive: Δφ = 2nπ (Δx = nλ); Destructive: Δφ = (2n+1)π",
        "whenToUse": "Rigid-boundary reflection introduces a phase change of π; free-boundary reflection has 0 phase change.",
        "keywords": [
          "superposition",
          "phase difference",
          "path difference",
          "reflection",
          "rigid"
        ]
      },
      {
        "id": "c11_ch14_standing_wave",
        "label": "Stationary (Standing) Wave Equation",
        "eq": "y(x,t) = 2A sin(kx) cos(ωt) ;  Node–Node = λ/2 ;  Node–Antinode = λ/4",
        "latex": "y(x,t) = 2A\\sin(kx)\\cos(\\omega t), \\quad d_{NN} = \\dfrac{\\lambda}{2}, \\quad d_{NA} = \\dfrac{\\lambda}{4}",
        "units": "No net energy transfer across nodes; amplitude varies as |2A sin(kx)|",
        "whenToUse": "Identify standing wave immediately whenever x and t appear in SEPARATE trig factors!",
        "keywords": [
          "standing wave",
          "stationary wave",
          "node",
          "antinode",
          "lambda/2"
        ]
      },
      {
        "id": "c11_ch14_string_harmonics",
        "label": "Normal Modes of a Stretched String (Both Ends Fixed)",
        "eq": "νₙ = (n / 2L) √(T / μ) = n ν₁  (n = 1, 2, 3, ...)",
        "latex": "\\nu_n = \\dfrac{n}{2L}\\sqrt{\\dfrac{T}{\\mu}} = n\\nu_1 \\quad (n = 1, 2, 3, \\dots)",
        "units": "ALL harmonics (odd & even) present: ν₁ : ν₂ : ν₃ = 1 : 2 : 3",
        "whenToUse": "Sonometer laws: ν ∝ 1/L, ν ∝ √T, ν ∝ 1/√μ.",
        "keywords": [
          "harmonics",
          "overtone",
          "sonometer",
          "fundamental",
          "string"
        ]
      },
      {
        "id": "c11_ch14_organ_pipes",
        "label": "Organ Pipes (Closed vs Open Pipe Harmonics)",
        "eq": "Closed: νₙ = (2n−1)v/(4L) (odd only) ;  Open: νₙ = nv/(2L) (all)",
        "latex": "\\nu_{\\text{closed}} = \\dfrac{(2n-1)v}{4L}\\;(\\text{odd only}), \\quad \\nu_{\\text{open}} = \\dfrac{nv}{2L}\\;(\\text{all})",
        "units": "Open pipe sounds richer (all harmonics); end correction e ≈ 0.6r",
        "whenToUse": "Fundamental of open pipe (v/2L) is TWICE that of a closed pipe (v/4L) of equal length L!",
        "keywords": [
          "organ pipe",
          "closed pipe",
          "open pipe",
          "resonance tube",
          "odd harmonics"
        ]
      },
      {
        "id": "c11_ch14_beats",
        "label": "Beats Phenomenon & Tuning Fork Waxing/Filing",
        "eq": "f_beat = |ν₁ − ν₂| ;  Waxing ⇒ ν ↓ ;  Filing ⇒ ν ↑",
        "latex": "f_{\\text{beat}} = |\\nu_1 - \\nu_2|, \\quad \\nu_{\\text{waxed}} \\downarrow, \\quad \\nu_{\\text{filed}} \\uparrow",
        "units": "Human ear can distinguish beats up to ~10 Hz",
        "whenToUse": "Standard CBSE numerical: test both ν₁ ± f_beat against whether waxing increases or decreases beat frequency!",
        "keywords": [
          "beats",
          "beat frequency",
          "tuning fork",
          "wax",
          "filing"
        ]
      }
    ]
  }
};

export const CLASS11_TOP_DERIVATIONS = [
  {
    "ch": 1,
    "title": "Checking Dimensional Consistency & Deducing Physical Relations (e.g., Simple Pendulum T = 2π√(l/g))",
    "freq": "HIGH (3M)",
    "steps": "Write T ∝ mᵃ lᵇ gᶜ → substitute [M⁰L⁰T¹] = [M]ᵃ[L]ᵇ[LT⁻²]ᶜ → equate exponents of M, L, T → obtain a=0, b=½, c=−½."
  },
  {
    "ch": 2,
    "title": "Calculus & Graphical Derivation of the Three Equations of Uniformly Accelerated Motion",
    "freq": "VERY HIGH (3–5M)",
    "steps": "Integrate dv = a dt (u→v, 0→t) for v = u+at → substitute v = dx/dt and integrate for s = ut+½at² → use a = v(dv/dx) for v²−u² = 2as."
  },
  {
    "ch": 3,
    "title": "Projectile Motion: Parabolic Trajectory, Time of Flight, Max Height & Horizontal Range",
    "freq": "VERY HIGH (5M)",
    "steps": "Resolve u into u cosθ & u sinθ → eliminate t = x/(u cosθ) from y = u_y t − ½gt² → prove parabola; set y=0 for T & R, v_y=0 for H."
  },
  {
    "ch": 4,
    "title": "Maximum Safe Speed on a Banked Curved Road with Friction",
    "freq": "VERY HIGH (5M)",
    "steps": "Draw FBD with N, mg, f_s down the incline → resolve horizontally (N sinθ + f cosθ = mv²/R) & vertically (N cosθ − f sinθ = mg) → put f = μ_s N and divide."
  },
  {
    "ch": 5,
    "title": "Work–Energy Theorem for a Variable Force & 1D Elastic Collision Velocities",
    "freq": "VERY HIGH (3–5M)",
    "steps": "Write dK/dt = mv(dv/dt) = Fv = F(dx/dt) → integrate ∫F dx = K_f − K_i; for collision solve m₁u₁+m₂u₂ = m₁v₁+m₂v₂ with u₁−u₂ = v₂−v₁."
  },
  {
    "ch": 6,
    "title": "Relation τ = dL/dt, Conservation of Angular Momentum & Rolling Acceleration on Incline",
    "freq": "HIGH (3–5M)",
    "steps": "Differentiate L = r×p → dr/dt×p = 0 leaving r×F = τ; for incline use Mg sinθ − f = Ma and fR = I(a/R) to derive a = g sinθ/(1+K²/R²)."
  },
  {
    "ch": 7,
    "title": "Variation of g with Altitude & Depth + Escape & Orbital Velocity Derivation",
    "freq": "VERY HIGH (5M)",
    "steps": "Use g_h = GM/(R+h)² (binomial expansion for h≪R) and enclosed mass M' = M(1−d/R)³ for g_d; equate ½mv_e² = GMm/R for v_e = √(2gR)."
  },
  {
    "ch": 8,
    "title": "Elastic Potential Energy per Unit Volume in a Stretched Wire (u = ½ × Stress × Strain)",
    "freq": "HIGH (3M)",
    "steps": "Restoring force F = (YA/L)x → work dW = F dx → integrate 0 to ΔL: W = ½(YA/L)(ΔL)² → divide by volume AL to get u = ½σε."
  },
  {
    "ch": 9,
    "title": "Bernoulli's Theorem, Excess Pressure in Drop/Bubble & Capillary Rise Formula",
    "freq": "VERY HIGH (5M)",
    "steps": "Apply Work–Energy theorem to fluid element between A₁, A₂: (P₁−P₂)ΔV = ΔK + ΔU → P + ½ρv² + ρgh = const; equate 2πrS cosθ = πr²hρg for h."
  },
  {
    "ch": 10,
    "title": "Relation α : β : γ = 1 : 2 : 3 & Newton's Law of Cooling Curve",
    "freq": "HIGH (3M)",
    "steps": "Expand V' = (L + ΔL)³ ≈ L³(1 + 3αΔT) ⇒ γ = 3α; equate −mc(dT/dt) = k(T − T₀) and integrate ln(T − T₀) = −Kt + C."
  },
  {
    "ch": 11,
    "title": "Mayer's Formula (C_p − C_v = R) & Work Done in Isothermal and Adiabatic Processes",
    "freq": "VERY HIGH (5M)",
    "steps": "Use ΔQ_v = C_vΔT = ΔU and ΔQ_p = C_pΔT = ΔU + PΔV = C_vΔT + RΔT ⇒ C_p−C_v = R; integrate ∫(nRT/V)dV and ∫(K/V^γ)dV."
  },
  {
    "ch": 12,
    "title": "Kinetic Theory Expression for Pressure of an Ideal Gas (P = ⅓ ρ v_rms²)",
    "freq": "VERY HIGH (5M)",
    "steps": "Consider N molecules in cube of side L → Δp_x = 2mv_x per wall bounce → F_x = Σ(mv_x²/L) → use isotropy v_x² = v_rms²/3 → P = ⅓ρv_rms²."
  },
  {
    "ch": 13,
    "title": "Velocity, Acceleration & Total Energy in SHM + Time Period of Simple Pendulum",
    "freq": "VERY HIGH (5M)",
    "steps": "Differentiate x = A cos(ωt+φ) for v and a = −ω²x; show K + U = ½kA² = const; for pendulum τ = −mgL sinθ ≈ −mgLθ ⇒ T = 2π√(L/g)."
  },
  {
    "ch": 14,
    "title": "Laplace Correction to Newton's Speed of Sound & Harmonics in Closed/Open Organ Pipes",
    "freq": "VERY HIGH (5M)",
    "steps": "Replace isothermal B = P with adiabatic B = γP to get v = √(γP/ρ) ≈ 331 m/s; apply node/antinode boundary conditions for L = (2n−1)λ/4 and nλ/2."
  }
];

export const CLASS11_PRACTICAL_VIVA = [
  {
    "exp": "1. Vernier Callipers (Diameter & Volume of Sphere / Cylinder)",
    "apparatus": "Vernier callipers, spherical bob or metal cylinder, beaker",
    "viva": [
      "Least Count = 1 MSD − 1 VSD (typically 1 mm − 0.9 mm = 0.1 mm = 0.01 cm).",
      "Positive zero error (zero of vernier right of main zero) is SUBTRACTED; negative zero error is ADDED.",
      "Internal jaws measure inner diameter; depth strip measures depth of a beaker."
    ]
  },
  {
    "exp": "2. Screw Gauge (Micrometer) — Wire Diameter & Sheet Thickness",
    "apparatus": "Screw gauge, thin copper wire, glass strip",
    "viva": [
      "Pitch = distance moved in 1 full rotation (typically 1 mm); LC = Pitch / 100 = 0.01 mm = 0.001 cm.",
      "Backlash error arises from loose screw threads — always rotate the ratchet in ONE direction only.",
      "Take two perpendicular readings at each point to average out elliptical wire cross-section."
    ]
  },
  {
    "exp": "3. Spherometer — Radius of Curvature of a Spherical Surface",
    "apparatus": "Spherometer, watch glass / convex mirror, plane glass slab",
    "viva": [
      "Formula: R = (l² / 6h) + (h / 2), where l = mean distance between legs and h = sagitta (central height).",
      "Plane glass slab is used first to note the zero/reference reading before measuring h on the curved surface."
    ]
  },
  {
    "exp": "4. Parallelogram Law of Forces (Gravesand's Apparatus)",
    "apparatus": "Gravesand's board, 2 frictionless pulleys, slotted weights, thread, mirror strip",
    "viva": [
      "At equilibrium, resultant of P and Q equals the third hanging weight W in magnitude and acts vertically upward.",
      "Mirror strip removes parallax error while marking thread positions on paper."
    ]
  },
  {
    "exp": "5. Simple Pendulum — L vs T² Graph & Value of g",
    "apparatus": "Metal bob, cotton thread, split cork, clamp stand, stopwatch",
    "viva": [
      "Effective length L = length of thread + hook + radius of bob; g = 4π² (L / T²).",
      "Keep angular amplitude small (< 10°) so sinθ ≈ θ and motion stays strictly SHM.",
      "Seconds pendulum has T = 2 s and effective length L ≈ 99.3 cm."
    ]
  },
  {
    "exp": "6. Helical Spring — Force Constant k from Load–Extension Graph",
    "apparatus": "Light helical spring, rigid stand, slotted weights, pointer, vertical scale",
    "viva": [
      "By Hooke's law F = kx, slope of Load (F) vs Extension (x) graph gives spring constant k (N m⁻¹).",
      "Wait for oscillations to stop before reading; take both loading and unloading readings to check elastic limit."
    ]
  },
  {
    "exp": "7. Resonance Tube — Speed of Sound in Air at Room Temperature",
    "apparatus": "Resonance tube with reservoir, tuning forks of known frequencies, rubber pad",
    "viva": [
      "First resonance l₁ + e = λ/4; second resonance l₂ + e = 3λ/4 ⇒ λ = 2(l₂ − l₁) eliminates end correction e!",
      "Speed of sound v = 2ν(l₂ − l₁); end correction e = (l₂ − 3l₁)/2 ≈ 0.3 d."
    ]
  },
  {
    "exp": "8. Sonometer — Relation Between Frequency, Length & Tension",
    "apparatus": "Sonometer box, steel wire, slotted weights, bridges, tuning forks, paper rider",
    "viva": [
      "At resonance, the light V-shaped paper rider placed at the antinode midpoint flutters violently and falls off.",
      "Law of length: νL = constant (at fixed T); Law of tension: L/√T = constant (at fixed ν)."
    ]
  }
];

export function getActiveChapterFormulas(classLevel) {
  const cls = classLevel || (typeof window !== "undefined" ? window.__ACTIVE_CLASS__ : "12");
  return String(cls) === "11" ? CLASS11_CHAPTER_FORMULAS : CHAPTER_FORMULAS;
}

export function getActiveDerivations(classLevel) {
  const cls = classLevel || (typeof window !== "undefined" ? window.__ACTIVE_CLASS__ : "12");
  return String(cls) === "11" ? CLASS11_TOP_DERIVATIONS : TOP_DERIVATIONS;
}

export function getActivePracticalViva(classLevel) {
  const cls = classLevel || (typeof window !== "undefined" ? window.__ACTIVE_CLASS__ : "12");
  return String(cls) === "11" ? CLASS11_PRACTICAL_VIVA : PRACTICAL_VIVA;
}
