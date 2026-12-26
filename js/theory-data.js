/**
 * CBSE Class XII Physics (Code 042) — Complete 14-Chapter Engaging Master Theory Bank (v7.0)
 * Authored & Curated by Subhajit Das · PGT Physics, The Future Scholars Academy
 */

export const UNIT_THEMES = {
  electrostatics: { label: "Unit I · Electrostatics", accent: "#4f46e5", accent2: "#2563eb", soft: "#eef2ff", border: "#c7d2fe" },
  current: { label: "Unit II · Current Electricity", accent: "#059669", accent2: "#0d9488", soft: "#ecfdf5", border: "#a7f3d0" },
  magnetism: { label: "Unit III · Magnetism", accent: "#0284c7", accent2: "#06b6d4", soft: "#f0f9ff", border: "#bae6fd" },
  emi_ac: { label: "Unit IV · EMI & AC", accent: "#d97706", accent2: "#ea580c", soft: "#fffbeb", border: "#fde68a" },
  em_waves: { label: "Unit V · EM Waves", accent: "#e11d48", accent2: "#ec4899", soft: "#fff1f2", border: "#fecdd3" },
  optics: { label: "Unit VI · Optics", accent: "#7c3aed", accent2: "#9333ea", soft: "#f5f3ff", border: "#ddd6fe" },
  modern: { label: "Unit VII–VIII · Modern Physics", accent: "#0891b2", accent2: "#7e22ce", soft: "#ecfeff", border: "#a5f3fc" },
  semiconductor: { label: "Unit IX · Semiconductors", accent: "#dc2626", accent2: "#f97316", soft: "#fef2f2", border: "#fecaca" }
};

export const MASTER_THEORY_TOPICS = [
  /* ===================== CHAPTER 1 ===================== */
  {
    id: "ch1_t1_coulomb_vector",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    unitTheme: "electrostatics",
    topicCode: "1.1",
    title: "Coulomb's Law in Vector Form & Superposition Principle",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.6 – 1.7",
    diagramType: "coulomb_vector",
    diagramCaption: "Fig. 1.1: Position vectors r₁, r₂ and equal & opposite electrostatic forces F₁₂ = −F₂₁.",
    realLifeHook: "Ever felt a tiny electric shock touching a metal doorknob in winter, or watched a photocopier pull toner powder onto paper with razor precision? That invisible push-and-pull is Coulomb's Law at work—roughly 10³⁶ times stronger than gravity!",
    intuition: "Think of two charges as skaters on ice pushing off each other along the straight rope connecting them: no matter how big one charge is compared to the other, both feel the exact same magnitude of push in opposite directions.",
    conceptSummary: "The electrostatic force between two stationary point charges q₁ and q₂ separated by distance r is proportional to |q₁q₂| and inversely proportional to r². Its vector form directly proves that electrostatic force is a central force obeying Newton's Third Law.",
    keyPoints: [
      "<strong>Vector Form:</strong> Force on q₂ due to q₁ is <code>F₂₁ = (1 / 4πε₀) · (q₁q₂ / |r₂₁|²) r̂₂₁</code>, where displacement vector <code>r₂₁ = r₂ − r₁</code>.",
      "<strong>Newton's 3rd Law Proof:</strong> Since <code>r̂₁₂ = −r̂₂₁</code>, it follows immediately that <code>F₁₂ = −F₂₁</code> (equal magnitude, opposite direction, acting along the line joining the charges).",
      "<strong>Effect of Dielectric Medium:</strong> Placing charges in a medium of dielectric constant <code>K = ε / ε₀</code> weakens the force by factor <code>K</code>: <code>F_med = F_vac / K</code> (in water, K ≈ 80, force drops 80 times!).",
      "<strong>Superposition Principle:</strong> Total force on a charge equals the vector sum of individual forces from all other charges; each two-charge interaction ignores the presence of third charges."
    ],
    formulas: [
      "F = (1 / 4πε₀) · (|q₁q₂| / r²),   k = 1 / 4πε₀ = 9 × 10⁹ N·m²·C⁻²",
      "ε₀ = 8.854 × 10⁻¹² C²·N⁻¹·m⁻²   |   F_med = F_vac / K",
      "F_net = F₁₂ + F₁₃ + ... + F₁ₙ   (Vector addition)"
    ],
    boardTrap: "In F vs 1/r² graphs, the slope is k·q₁q₂. A positive slope means repulsion (like charges, q₁q₂ > 0) and a negative slope means attraction (unlike charges, q₁q₂ < 0). Always check the sign of the charges!",
    quickCheck: {
      q: "Two charges +2 μC and +8 μC are 10 cm apart. What is the ratio of the magnitude of force on +2 μC to that on +8 μC?",
      a: "1 : 1! By Newton's Third Law (F₁₂ = −F₂₁), both charges always experience equal and opposite electrostatic forces regardless of their individual magnitudes."
    },
    pyqKeywords: ["coulomb", "1/r", "superposition", "force"]
  },
  {
    id: "ch1_t2_electric_dipole",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    unitTheme: "electrostatics",
    topicCode: "1.2",
    title: "Electric Dipole: Axial & Equatorial Field + Torque in Uniform Field",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.11 – 1.12",
    diagramType: "dipole",
    diagramCaption: "Fig. 1.2: Electric dipole (−q, +q separated by 2a) and resultant field at axial point P.",
    realLifeHook: "Your microwave oven heats food in 60 seconds because every water molecule (H₂O) is a tiny permanent electric dipole! Rapidly oscillating electric fields twist these dipoles billions of times per second, generating heat.",
    intuition: "Picture a dipole as a tiny compass needle made of charges (−q at tail, +q at head). In a uniform electric field, both ends get pulled equally in opposite ways—so it won't slide forward, it only twists until it lines up with the field!",
    conceptSummary: "An electric dipole consists of two equal and opposite charges (−q and +q) separated by distance 2a. Its dipole moment p = q(2a) points from −q to +q and governs both its field (falling as 1/r³) and its rotational torque.",
    keyPoints: [
      "<strong>Axial Line Field:</strong> At distance r from center O, <code>E₊q = kq/(r − a)²</code> (along p̂) and <code>E₋q = kq/(r + a)²</code> (opposite to p̂). Subtracting gives <code>E_axial = (1/4πε₀) · 2pr / (r² − a²)²</code>.",
      "<strong>Short Dipole (r ≫ a):</strong> <code>E_axial = 2kp / r³</code> (parallel to <code>p</code>) and <code>E_eq = kp / r³</code> (antiparallel to <code>p</code>). Remember the golden <strong>2 : 1 ratio</strong> (<code>E_axial = 2 E_eq</code>).",
      "<strong>Torque in Uniform Field:</strong> Net translational force <code>F_net = +qE − qE = 0</code>. The couple produces torque <code>τ = p × E</code> with magnitude <code>τ = pE sinθ</code>.",
      "<strong>Stable vs Unstable Equilibrium:</strong> At <code>θ = 0°</code>, <code>τ = 0</code> and potential energy <code>U = −pE</code> (minimum → Stable). At <code>θ = 180°</code>, <code>τ = 0</code> and <code>U = +pE</code> (maximum → Unstable)."
    ],
    formulas: [
      "p = q · (2a)   [SI Unit: C·m, direction: −q → +q]",
      "E_axial = (1 / 4πε₀) · (2p / r³)   |   E_eq = −(1 / 4πε₀) · (p / r³)   (r ≫ a)",
      "τ = p × E  ⇒  |τ| = pE sinθ   |   U = −p · E = −pE cosθ"
    ],
    boardTrap: "If a dipole is placed in a NON-UNIFORM electric field, it experiences BOTH a net translational force AND a torque! Net force is zero ONLY in a uniform electric field.",
    quickCheck: {
      q: "At what angle θ between p and E is the torque on an electric dipole maximum, and what is its potential energy at that angle?",
      a: "Torque is maximum (τ_max = pE) at θ = 90°, where potential energy U = −pE cos 90° = 0."
    },
    pyqKeywords: ["dipole", "axial", "equatorial", "torque"]
  },
  {
    id: "ch1_t3_gauss_law",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    unitTheme: "electrostatics",
    topicCode: "1.3",
    title: "Electric Flux & Gauss's Theorem (Statement, Proof & Symmetry Tricks)",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.10 & 1.14",
    diagramType: "gauss_sphere",
    diagramCaption: "Fig. 1.3: Spherical Gaussian surface of radius r enclosing +q with E parallel to dS everywhere.",
    realLifeHook: "Why are you completely safe inside a metal car during a thunderstorm? Because the metallic shell acts as a Faraday cage—by Gauss's Law, the electric field inside a hollow conductor with no enclosed charge is strictly zero!",
    intuition: "Imagine a glowing bulb (+q) inside a closed transparent balloon. No matter whether you blow the balloon up twice as big or squeeze it into a cube, the exact same total number of light rays (electric flux) still escapes through the surface!",
    conceptSummary: "Gauss's Law states that the total outward electric flux through any closed surface in vacuum equals 1/ε₀ times the net charge enclosed inside it—turning hard vector integrations into 3-line symmetry proofs.",
    keyPoints: [
      "<strong>Electric Flux:</strong> Scalar quantity <code>Φ = ∮ E · dS = ∮ E dS cosθ</code> (SI Unit: <code>N·m²·C⁻¹</code> or <code>V·m</code>). The area vector <code>dS</code> always points outward normal to a closed surface.",
      "<strong>Proof for +q:</strong> On a concentric sphere of radius r, <code>E = q/(4πε₀r²)</code> is constant and parallel to <code>dS</code> (θ = 0°). Hence <code>Φ = E(4πr²) = [q/(4πε₀r²)](4πr²) = q / ε₀</code>.",
      "<strong>Size & Shape Independence:</strong> Total flux depends ONLY on <code>q_enclosed</code>—doubling the radius or changing a sphere to a cube leaves <code>Φ</code> completely unchanged.",
      "<strong>External Charges:</strong> Charges outside the closed surface enter and leave equally, so they contribute to local field <code>E</code> but add <strong>zero</strong> to total closed flux <code>Φ</code>."
    ],
    formulas: [
      "Φ_E = ∮ E · dS = q_enclosed / ε₀   [Unit: N·m²·C⁻¹ or V·m]",
      "Charge q at center of cube ⇒ Flux through 1 face: Φ_face = q / (6ε₀)",
      "Charge q at corner of cube ⇒ Flux through cube: Φ_cube = q / (8ε₀)"
    ],
    boardTrap: "Classic CBSE 2M trap: If the radius of a Gaussian sphere enclosing +q is doubled, flux stays UNCHANGED (q/ε₀), whereas electric field E on the surface becomes 1/4th!",
    quickCheck: {
      q: "An electric dipole of moment p is placed inside a closed cube of side a. What is the net electric flux leaving the cube?",
      a: "Zero! Because net enclosed charge q_enclosed = +q + (−q) = 0, so Φ = 0 / ε₀ = 0."
    },
    pyqKeywords: ["gauss", "flux", "cube", "enclosed"]
  },
  {
    id: "ch1_t4_gauss_applications",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    unitTheme: "electrostatics",
    topicCode: "1.4",
    title: "Gauss's Law Applications: Infinite Wire, Plane Sheet & Spherical Shell",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.15.1 – 1.15.3",
    diagramType: "gauss_cylinder",
    diagramCaption: "Fig. 1.4: Coaxial cylindrical Gaussian surface of radius r and length l around line charge λ.",
    realLifeHook: "High-voltage overhead power lines ionize surrounding air (corona discharge) when the radial field E = λ/(2πε₀r) exceeds air's breakdown strength—that's the faint humming crackle you hear under 400 kV towers!",
    intuition: "Pick a Gaussian 'jacket' that matches the symmetry of the charge: a cylinder for a straight wire, a pillbox for a flat sheet, and a concentric sphere for a spherical shell—so E pops straight outside the integral!",
    conceptSummary: "Gauss's Law effortlessly derives the three guaranteed 5-mark CBSE field distributions: infinite straight wire (E ∝ 1/r), infinite plane sheet (constant E), and thin spherical shell (zero inside, point-charge outside).",
    keyPoints: [
      "<strong>1. Infinite Straight Wire (λ):</strong> Take a coaxial cylinder of radius r and length l. Flat ends have <code>E ⊥ dS</code> (Φ = 0). Curved wall gives <code>E(2πrl) = λl / ε₀ ⇒ E = λ / (2πε₀r)</code>.",
      "<strong>2. Infinite Plane Sheet (σ):</strong> Take a pillbox of area A piercing the sheet. Flux leaves through both flat caps: <code>EA + EA = σA / ε₀ ⇒ E = σ / (2ε₀)</code> — <strong>completely independent of distance r!</strong>",
      "<strong>3. Thin Spherical Shell (Radius R, charge Q):</strong> Outside (<code>r > R</code>): <code>E = kQ / r²</code> (acts as if all charge sits at the center). Inside (<code>r < R</code>): <code>q_in = 0 ⇒ E = 0</code> everywhere inside!",
      "<strong>Parallel Plates (+σ and −σ):</strong> Between plates fields add: <code>E_between = σ/2ε₀ + σ/2ε₀ = σ/ε₀</code>; outside plates fields cancel: <code>E_out = 0</code>."
    ],
    formulas: [
      "Infinite Line Charge:  E = λ / (2πε₀r) = 2kλ / r",
      "Infinite Thin Plane Sheet:  E = σ / (2ε₀)   (Uniform!)",
      "Spherical Shell:  E_out = kQ / r² (r ≥ R),   E_in = 0 (r < R)"
    ],
    boardTrap: "Never mix up a thin non-conducting plane sheet (E = σ/2ε₀) with a charged conducting plate (E = σ/ε₀), and always draw the sharp vertical drop to E = 0 inside r < R in the spherical shell graph!",
    quickCheck: {
      q: "If you move twice as far away from an infinitely large uniformly charged plane sheet, how does the electric field change?",
      a: "It does NOT change at all! E = σ / (2ε₀) is completely independent of distance from an infinite sheet."
    },
    pyqKeywords: ["line charge", "plane sheet", "infinite", "shell", "cylindrical"]
  },

  /* ===================== CHAPTER 2 ===================== */
  {
    id: "ch2_t1_potential_equipotential",
    chapterNo: 2,
    chapterName: "Electrostatic Potential & Capacitance",
    unitTheme: "electrostatics",
    topicCode: "2.1",
    title: "Electric Potential, Equipotential Surfaces & Dipole Potential Energy",
    priority: "⚡ High-Yield 2027",
    ncertRef: "NCERT Ch 2 · Sec 2.2 – 2.7",
    diagramType: "dipole",
    diagramCaption: "Fig. 2.1: Dipole geometry — notice equatorial plane is an equipotential surface with V = 0 everywhere.",
    realLifeHook: "Birds perch safely on 11,000-volt bare power lines because both of their feet touch the same wire—meaning zero potential difference (ΔV = 0), so zero current flows through them!",
    intuition: "Think of electric potential V as 'electrical height' on a topographic map, and equipotential surfaces as contour lines of equal altitude. A ball (charge) rolls downhill along the steepest slope: E = −dV/dr!",
    conceptSummary: "Electric potential V is work done per unit positive test charge brought slowly from infinity. Since V is a scalar, finding potential of a charge system is plain algebraic addition—no vector arrows needed.",
    keyPoints: [
      "<strong>Point Charge & Dipole Potential:</strong> For a point charge, <code>V = kq / r</code>. For a short dipole at angle θ, <code>V = (1/4πε₀) · (p cosθ / r²)</code> → Axial (θ = 0°): <code>V = kp/r²</code>; Equatorial (θ = 90°): <code>V = 0</code>!",
      "<strong>Field–Potential Relation:</strong> <code>E = −dV / dr</code>. The minus sign proves electric field always points in the direction of <strong>steepest decrease of potential</strong>.",
      "<strong>4 Golden Properties of Equipotential Surfaces:</strong> (1) Zero work to move a charge along it (<code>W = qΔV = 0</code>), (2) Always perpendicular to <code>E</code>, (3) Closer spacing = stronger field, (4) Two equipotential surfaces never intersect.",
      "<strong>Work to Rotate Dipole:</strong> Rotating a dipole from θ₁ to θ₂ requires <code>W = pE(cosθ₁ − cosθ₂)</code>; potential energy is <code>U = −pE cosθ</code>."
    ],
    formulas: [
      "V = kq / r   |   V_dipole = (kp cosθ) / r²   |   E = −dV / dr",
      "U_system = k q₁q₂ / r₁₂   |   W_dipole = pE(cosθ₁ − cosθ₂)",
      "1 eV = 1.6 × 10⁻¹⁹ J"
    ],
    boardTrap: "At the equatorial plane of a dipole, potential V = 0 everywhere, yet Electric Field E ≠ 0! Conversely, inside a charged spherical shell, E = 0 everywhere, yet V = kQ/R (constant, NOT zero)!",
    quickCheck: {
      q: "How much work is done in moving a 5 μC charge around a circle of radius 2 cm centered on a +10 μC charge?",
      a: "Zero! The circle lies on a spherical equipotential surface around the point charge, so ΔV = 0 and W = qΔV = 0."
    },
    pyqKeywords: ["potential", "equipotential", "potential energy", "work"]
  },
  {
    id: "ch2_t2_capacitor_dielectric",
    chapterNo: 2,
    chapterName: "Electrostatic Potential & Capacitance",
    unitTheme: "electrostatics",
    topicCode: "2.2",
    title: "Parallel Plate Capacitor with Dielectric Slab & Energy Stored",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 2 · Sec 2.11 – 2.15",
    diagramType: "capacitor_dielectric",
    diagramCaption: "Fig. 2.2: Parallel plate capacitor (area A, separation d) with dielectric slab of thickness t and constant K.",
    realLifeHook: "A camera flash and a hospital heart defibrillator both need a massive burst of energy in milliseconds—far faster than a battery can deliver. They slowly charge a capacitor, then dump all stored energy U = ½CV² in an instant!",
    intuition: "Slipping a dielectric slab between capacitor plates is like adding tiny aligned dipoles that push back against the internal field (E = E₀/K). Lower field means lower voltage V for the same charge Q—so capacitance C = Q/V shoots up!",
    conceptSummary: "A parallel plate capacitor stores energy in the uniform electric field between its plates. Inserting a dielectric slab of thickness t and constant K increases capacitance and alters Q, V, E, and U depending on whether the battery stays connected.",
    keyPoints: [
      "<strong>Air Capacitor:</strong> <code>E₀ = σ/ε₀ = Q/(ε₀A)</code>, <code>V₀ = E₀d</code> ⇒ <code>C₀ = ε₀A / d</code>.",
      "<strong>With Partial Dielectric Slab (thickness t < d):</strong> Net potential <code>V = E₀(d − t) + (E₀/K)t = E₀(d − t + t/K)</code> ⇒ <code>C = ε₀A / (d − t + t/K)</code>. If slab fills full gap (t = d): <code>C = KC₀</code>; if metal slab (K = ∞): <code>C = ε₀A/(d − t)</code>.",
      "<strong>Battery Connected (V = const):</strong> Inserting full dielectric K → <code>C → KC₀</code>, <code>Q → KQ₀</code>, <code>V = const</code>, <code>E = const</code>, <code>U → KU₀</code> (energy increases!).",
      "<strong>Battery Disconnected (Q = const):</strong> Inserting full dielectric K → <code>C → KC₀</code>, <code>Q = const</code>, <code>V → V₀/K</code>, <code>E → E₀/K</code>, <code>U → U₀/K</code> (energy decreases—slab gets pulled in!)."
    ],
    formulas: [
      "C₀ = ε₀A / d   |   C_partial = ε₀A / (d − t + t/K)   |   C_full = Kε₀A / d",
      "Energy Stored:  U = ½CV² = ½QV = Q² / (2C)",
      "Energy Density (per unit volume):  u = ½ ε₀ E²"
    ],
    boardTrap: "The #1 CBSE Case-Study / 3M question: ALWAYS check whether the battery is CONNECTED (V constant, use U = ½CV² → increases K times) or DISCONNECTED (Q constant, use U = Q²/2C → decreases by factor K)!",
    quickCheck: {
      q: "A charged capacitor is disconnected from its battery and a dielectric slab (K = 4) is inserted to fill the gap. What happens to the stored energy?",
      a: "Energy decreases to 1/4th of its initial value (U' = U₀/K), because Q stays constant and U = Q²/(2C)."
    },
    pyqKeywords: ["capacitor", "dielectric", "capacitance", "energy stored"]
  },

  /* ===================== CHAPTER 3 ===================== */
  {
    id: "ch3_t1_drift_resistivity",
    chapterNo: 3,
    chapterName: "Current Electricity",
    unitTheme: "current",
    topicCode: "3.1",
    title: "Drift Velocity, Mobility, Ohm's Law & Temperature Dependence of ρ",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 3 · Sec 3.5 – 3.9",
    diagramType: "none",
    diagramCaption: "",
    realLifeHook: "Wait—if electrons inside copper wires actually drift slower than a garden snail (~0.1 mm/s!), why does your room bulb turn on instantaneously when you flip the switch? Because the electric field signal races down the wire near the speed of light, nudging ALL electrons simultaneously!",
    intuition: "Imagine a crowded corridor full of people (free electrons) bouncing randomly off pillars (lattice ions). Tilting the floor slightly (applying E) creates a slow, steady net drift downhill—and the hotter the floor shakes (higher T), the more collisions slow them down!",
    conceptSummary: "Free electrons undergo frequent thermal collisions with positive lattice ions (average time τ). Under an electric field E, they acquire a tiny steady drift velocity v_d that directly explains Ohm's law and resistivity.",
    keyPoints: [
      "<strong>Drift Velocity & Current:</strong> Acceleration <code>a = −eE/m</code> gives <code>v_d = (eE/m)τ</code>. Total current through area A with free-electron density n is <code>I = n e A v_d</code>.",
      "<strong>Mobility (μ):</strong> Drift velocity per unit electric field: <code>μ = |v_d| / E = eτ / m</code> (SI Unit: <code>m²·V⁻¹·s⁻¹</code>).",
      "<strong>Microscopic Resistivity:</strong> Substituting <code>E = V/l</code> into <code>I = neAv_d</code> yields <code>R = (m / ne²τ)(l/A)</code>, so resistivity <code>ρ = m / (n e² τ)</code> and vector Ohm's law <code>J = σE</code>.",
      "<strong>Temperature Effect (Metals vs Semiconductors):</strong> In <strong>metals</strong>, heating increases lattice vibrations → τ drops sharply → ρ <strong>increases</strong> (α > 0). In <strong>semiconductors</strong>, heating frees exponentially more charge carriers n → ρ <strong>decreases</strong> (α < 0). Alloys like Manganin/Constantan have tiny α → ideal for standard resistors."
    ],
    formulas: [
      "v_d = (eE / m)τ = eVτ / (ml)   |   I = n e A v_d   |   μ = eτ / m",
      "ρ = m / (n e² τ)   |   J = σ E   |   ρ_T = ρ₀ [1 + α(T − T₀)]",
      "Electrical Power:  P = VI = I²R = V² / R"
    ],
    boardTrap: "Students often say resistivity increases with temperature in metals 'because n decreases'. WRONG! In metals, n is practically constant—ρ rises because relaxation time τ decreases due to faster lattice vibrations.",
    quickCheck: {
      q: "If the length of a copper wire is doubled by stretching it uniformly, how do its resistance R and resistivity ρ change?",
      a: "Resistance becomes 4 times (R' = n²R since area halves while length doubles), while resistivity ρ remains UNCHANGED (material property)."
    },
    pyqKeywords: ["drift", "mobility", "resistivity", "relaxation", "temperature"]
  },
  {
    id: "ch3_t2_kirchhoff_wheatstone",
    chapterNo: 3,
    chapterName: "Current Electricity",
    unitTheme: "current",
    topicCode: "3.2",
    title: "Cells, Kirchhoff's Laws & Balanced Wheatstone Bridge",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 3 · Sec 3.11 – 3.14",
    diagramType: "wheatstone",
    diagramCaption: "Fig. 3.1: Balanced Wheatstone Bridge (P/Q = R/S when galvanometer current I_g = 0).",
    realLifeHook: "Digital weighing scales, bridge stress sensors, and strain gauges all use a Wheatstone Bridge hidden inside—even a microscopic 0.001 Ω change in wire resistance unbalances the bridge and registers your exact weight!",
    intuition: "Kirchhoff's two rules are just common-sense accounting: Junction Rule = 'Water flowing into a pipe junction must flow out' (Charge Conservation). Loop Rule = 'Hike any closed mountain loop and your net elevation change is zero' (Energy Conservation).",
    conceptSummary: "Real cells have internal resistance r causing terminal voltage drop V = ε − Ir. For multi-loop networks, Kirchhoff's rules solve currents cleanly and derive the classic balanced Wheatstone Bridge condition.",
    keyPoints: [
      "<strong>Terminal Potential Difference:</strong> While discharging, <code>V = ε − Ir</code> (so V < ε). While charging, <code>V = ε + Ir</code> (V > ε). In a V vs I graph, y-intercept = <code>ε</code> and magnitude of slope = <code>r</code>.",
      "<strong>Cells in Parallel:</strong> Equivalent EMF <code>ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂)</code> and <code>1/r_eq = 1/r₁ + 1/r₂</code>.",
      "<strong>Kirchhoff's Rules:</strong> (1) <strong>Junction Rule:</strong> <code>∑I = 0</code> (Conservation of Charge). (2) <strong>Loop Rule:</strong> <code>∑ΔV = 0</code> around any closed loop (Conservation of Energy).",
      "<strong>Balanced Wheatstone Bridge:</strong> Applying KVL to loops ABDA and BCDB with <code>I_g = 0</code> (so V_B = V_D) gives <code>I₁P = I₂R</code> and <code>I₁Q = I₂S</code>. Dividing yields the balance condition: <code>P / Q = R / S</code>."
    ],
    formulas: [
      "V = ε − Ir   |   r = R (ε/V − 1)   |   I_max = ε / r",
      "Kirchhoff:  ∑I_junction = 0   &   ∑ΔV_loop = 0",
      "Balanced Wheatstone Bridge:  P / Q = R / S  (I_g = 0)"
    ],
    boardTrap: "If you swap the battery and galvanometer in a balanced Wheatstone bridge, the balance condition P/Q = R/S STILL holds! And remember: changing cell EMF does NOT disturb the null point.",
    quickCheck: {
      q: "Which fundamental physical conservation laws underlie Kirchhoff's Junction Rule and Loop Rule respectively?",
      a: "Junction Rule → Conservation of Electric Charge; Loop Rule → Conservation of Energy."
    },
    pyqKeywords: ["kirchhoff", "wheatstone", "internal resistance", "emf", "cell"]
  },

  /* ===================== CHAPTER 4 ===================== */
  {
    id: "ch4_t1_biot_savart_ampere",
    chapterNo: 4,
    chapterName: "Moving Charges & Magnetism",
    unitTheme: "magnetism",
    topicCode: "4.1",
    title: "Biot–Savart Law (Circular Loop Axis), Ampere's Law & Parallel Wires",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 4 · Sec 4.5 – 4.9",
    diagramType: "biot_savart_loop",
    diagramCaption: "Fig. 4.1: Magnetic field dB at axial point P due to current element Idl of a circular loop of radius R.",
    realLifeHook: "MRI scanners in hospitals generate colossal 3-Tesla magnetic fields using supercooled circular coils carrying hundreds of amperes—designed directly from the Biot–Savart axial loop formula and Ampere's solenoid law!",
    intuition: "Every vertical piece of dB around the ring cancels its opposite partner on the far side, leaving only the horizontal components (dB sinθ) all pushing straight along the axis like synchronized rowers!",
    conceptSummary: "Moving charges create magnetic fields. Biot–Savart Law computes B from any current element Idl, while Ampere's Circuital Law gives instant fields for symmetric straight wires and solenoids.",
    keyPoints: [
      "<strong>Biot–Savart Law:</strong> <code>dB = (μ₀ / 4π) · (I dl × r̂) / r²</code>. Direction is perpendicular to both <code>dl</code> and <code>r</code> (Right-Hand Screw Rule).",
      "<strong>Circular Loop Axial Derivation:</strong> Perpendicular components <code>dB cosθ</code> cancel in pairs; axial components <code>dB sinθ</code> add up (with <code>sinθ = R / √(R² + x²)</code>). Integrating <code>∮ dl = 2πR</code> gives <code>B = μ₀IR² / [2(R² + x²)³/²]</code>. At center (x = 0): <code>B = μ₀I / (2R)</code>.",
      "<strong>Ampere's Circuital Law:</strong> <code>∮ B · dl = μ₀ I_enclosed</code>. Gives infinite straight wire <code>B = μ₀I / (2πr)</code> and long solenoid interior <code>B = μ₀ n I</code> (where n = turns per unit length).",
      "<strong>Two Parallel Conductors:</strong> Force per unit length <code>f = F/l = (μ₀ I₁ I₂) / (2πd)</code>. Currents in the <strong>same direction ATTRACT</strong>; opposite currents <strong>REPEL</strong>! (This defines 1 Ampere: f = 2 × 10⁻⁷ N/m at d = 1 m.)"
    ],
    formulas: [
      "B_axis = μ₀ N I R² / [2(R² + x²)³/²]   |   B_centre = μ₀ N I / (2R)",
      "Straight Wire:  B = μ₀ I / (2πr)   |   Solenoid:  B = μ₀ n I",
      "Parallel Wires:  F / l = μ₀ I₁ I₂ / (2πd)   [μ₀ = 4π × 10⁻⁷ T·m·A⁻¹]"
    ],
    boardTrap: "Unlike electric charges (like charges repel), parallel currents in the SAME direction ATTRACT each other, whereas two parallel beams of electrons moving in air repel electrostatically more strongly than they attract magnetically!",
    quickCheck: {
      q: "A proton enters a uniform magnetic field B perpendicularly with speed v. How much work does the magnetic field do on the proton?",
      a: "Zero! Magnetic Lorentz force F = q(v × B) is always perpendicular to velocity v, so it only curves the path (changes direction) without changing speed or kinetic energy."
    },
    pyqKeywords: ["biot", "ampere", "circular loop", "solenoid", "parallel"]
  },
  {
    id: "ch4_t2_galvanometer",
    chapterNo: 4,
    chapterName: "Moving Charges & Magnetism",
    unitTheme: "magnetism",
    topicCode: "4.2",
    title: "Torque on Current Loop & Moving Coil Galvanometer (Conversion)",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 4 · Sec 4.10 – 4.11",
    diagramType: "galvanometer",
    diagramCaption: "Fig. 4.2: Moving Coil Galvanometer with concave poles & soft iron core producing radial magnetic field.",
    realLifeHook: "Analog speedometers, studio VU audio meters, and classic laboratory multimeters all share the same clever heart: a suspended coil twisting inside a radial magnetic field so the needle angle is strictly proportional to current!",
    intuition: "Why are the magnet poles curved like a hug around a soft iron cylinder? Because a radial field ensures the coil's plane is ALWAYS parallel to B (θ = 90°, sin 90° = 1), giving a clean linear scale I ∝ φ!",
    conceptSummary: "A current-carrying coil in a uniform magnetic field experiences torque τ = NIAB sinθ. In a Moving Coil Galvanometer, a radial field makes torque constant (NIAB), balanced by a phosphor-bronze spring (kφ).",
    keyPoints: [
      "<strong>Working Principle:</strong> Deflecting torque <code>τ_d = NIAB</code> (since radial field keeps plane of coil always parallel to B) balances restoring spring torque <code>τ_r = kφ</code> ⇒ <code>I = (k / NAB) φ</code>, so <code>φ ∝ I</code> (linear scale!).",
      "<strong>Role of Soft Iron Core:</strong> (1) Makes magnetic field <strong>radial</strong>, (2) Increases field strength <code>B</code> due to high permeability.",
      "<strong>Current vs Voltage Sensitivity:</strong> <code>I_s = φ/I = NAB / k</code> and <code>V_s = φ/V = NAB / (kR) = I_s / R</code>. Doubling turns N doubles I_s, but also doubles coil resistance R—so <strong>V_s remains UNCHANGED!</strong>",
      "<strong>Conversion to Ammeter & Voltmeter:</strong> <strong>Ammeter:</strong> Connect a tiny shunt resistance <code>S = I_g G / (I − I_g)</code> in <strong>PARALLEL</strong>. <strong>Voltmeter:</strong> Connect a high resistance <code>R = (V / I_g) − G</code> in <strong>SERIES</strong>."
    ],
    formulas: [
      "τ = N I A B sinθ   |   I = (k / NAB) φ",
      "Current Sensitivity: I_s = NAB / k   |   Voltage Sensitivity: V_s = NAB / (kR)",
      "Ammeter Shunt (Parallel): S = I_g G / (I − I_g)   |   Voltmeter (Series): R = V/I_g − G"
    ],
    boardTrap: "Super-famous CBSE 2M conceptual question: 'Does increasing current sensitivity necessarily increase voltage sensitivity?' NO! Increasing N increases both numerator (NAB) and resistance R in the same ratio, leaving V_s unchanged.",
    quickCheck: {
      q: "What is the resistance of an ideal ammeter and an ideal voltmeter?",
      a: "Ideal ammeter has ZERO resistance (so it adds no drop in series); ideal voltmeter has INFINITE resistance (so it draws zero current in parallel)."
    },
    pyqKeywords: ["galvanometer", "radial", "ammeter", "voltmeter", "sensitivity", "shunt"]
  },

  /* ===================== CHAPTER 5 ===================== */
  {
    id: "ch5_t1_magnetism_materials",
    chapterNo: 5,
    chapterName: "Magnetism & Matter",
    unitTheme: "magnetism",
    topicCode: "5.1",
    title: "Magnetic Dipole Moment & Dia-, Para-, Ferro-Magnetic Materials",
    priority: "⚡ Conceptual 2027",
    ncertRef: "NCERT Ch 5 · Sec 5.2 – 5.6",
    diagramType: "magnetic_dipole",
    diagramCaption: "Fig. 5.1: Bar magnet (S → N) at angle θ in uniform B and equivalent current loop with M = NIA.",
    realLifeHook: "Maglev bullet trains levitate frictionlessly at 500 km/h using diamagnetic superconducting repulsion (Meissner effect), while every transformer core in your neighborhood relies on soft iron's ferromagnetic domain alignment!",
    intuition: "Picture atomic dipoles inside materials: Diamagnets are shy (push field lines OUT), Paramagnets are mildly curious (pull lines slightly IN), and Ferromagnets are team-players in giant domains (pull lines dramatically IN!).",
    conceptSummary: "A bar magnet and a current loop are identical magnetic dipoles (M = NIA) obeying Gauss's Law for Magnetism (∮ B·dS = 0, no monopoles). Materials classify cleanly by magnetic susceptibility χ.",
    keyPoints: [
      "<strong>Magnetic Dipole & Gauss's Law:</strong> Dipole moment <code>M = m(2l) = NIA</code> (SI Unit: <code>A·m²</code> or <code>J·T⁻¹</code>, directed S → N). Torque <code>τ = M × B</code>, Energy <code>U = −M·B</code>. Because magnetic monopoles don't exist, field lines form closed loops and <code>∮ B · dS = 0</code>.",
      "<strong>Diamagnetic (Bi, Cu, Water, Superconductors):</strong> Weakly repelled by magnets; <code>−1 ≤ χ < 0</code>, <code>0 ≤ μ_r < 1</code>. Independent of temperature. Field lines get expelled out of specimen.",
      "<strong>Paramagnetic (Al, Na, O₂, Pt):</strong> Weakly attracted; small positive <code>χ > 0</code>, <code>μ_r > 1</code>. Obeys <strong>Curie's Law</strong>: <code>χ = C / T</code> (heating randomizes dipoles → χ drops).",
      "<strong>Ferromagnetic (Fe, Co, Ni, Alnico):</strong> Strongly attracted due to magnetic domains; <code>χ ≫ 1</code>, <code>μ_r ≫ 1</code>. Above Curie temperature <code>T_c</code>, domains break and it becomes paramagnetic."
    ],
    formulas: [
      "M = N I A = m(2l)   [Unit: A·m² or J/T]   |   τ = M B sinθ   |   U = −M B cosθ",
      "μ_r = 1 + χ   |   Curie's Law (Para):  χ ∝ 1 / T",
      "Gauss's Law in Magnetism:  ∮ B · dS = 0   (No isolated magnetic poles)"
    ],
    boardTrap: "When drawing magnetic field lines passing through a specimen: for DIAMAGNETIC draw lines curving AROUND/OUTSIDE it; for PARAMAGNETIC draw lines crowding slightly INSIDE it. Never draw broken/open magnetic field lines!",
    quickCheck: {
      q: "What happens to the magnetic susceptibility χ of a diamagnetic material vs a paramagnetic material when temperature is increased?",
      a: "Diamagnetic χ remains independent of temperature, while paramagnetic χ decreases inversely with absolute temperature (χ ∝ 1/T)."
    },
    pyqKeywords: ["diamagnetic", "paramagnetic", "ferromagnetic", "susceptibility", "magnetic dipole"]
  },

  /* ===================== CHAPTER 6 ===================== */
  {
    id: "ch6_t1_faraday_lenz_inductance",
    chapterNo: 6,
    chapterName: "Electromagnetic Induction",
    unitTheme: "emi_ac",
    topicCode: "6.1",
    title: "Faraday's Laws, Lenz's Law, Motional EMF & Mutual Inductance",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 6 · Sec 6.3 – 6.9",
    diagramType: "faraday_lenz",
    diagramCaption: "Fig. 6.1: Approaching North pole induces anticlockwise current (N-pole) to oppose motion (Lenz's Law).",
    realLifeHook: "Induction cooktops boil water while the glass top stays cool, wireless phone chargers work through air, and metal detectors at airports beep—all powered by Faraday's single discovery that changing magnetic flux creates electricity!",
    intuition: "Nature hates sudden changes in magnetic flux! Lenz's Law is like magnetic inertia: push a North pole in, the coil creates a North pole to push back; pull it away, the coil creates a South pole to hold on—so you MUST do mechanical work to get electrical energy!",
    conceptSummary: "Whenever magnetic flux Φ_B = B·A = BA cosθ linked with a circuit changes, an EMF is induced proportional to the rate of change, in a polarity that opposes the cause (enforcing energy conservation).",
    keyPoints: [
      "<strong>Faraday–Lenz Law:</strong> <code>ε = −N (dΦ_B / dt)</code>. Induced charge <code>Δq = N ΔΦ_B / R</code> depends ONLY on total flux change, NOT on how fast it happened!",
      "<strong>Lenz's Law & Energy Conservation:</strong> Pushing a magnet toward a coil induces a like pole that repels it; the mechanical work done against this repulsion converts directly into Joule heat (<code>I²Rt</code>). Without the minus sign, you'd get free perpetual energy!",
      "<strong>Motional EMF:</strong> A rod of length l moving at speed v perpendicular to uniform field B develops <code>ε = B l v</code>. A rod rotating at angular speed ω develops <code>ε = ½ B ω l²</code>.",
      "<strong>Self & Mutual Inductance:</strong> Self-inductance of a long solenoid: <code>L = μ₀ n² A l = μ₀ N² A / l</code> (Energy stored: <code>U_B = ½ L I²</code>). Mutual inductance of two coaxial solenoids: <code>M = μ₀ n₁ n₂ A_inner l = μ₀ N₁ N₂ A_inner / l</code>."
    ],
    formulas: [
      "ε = −N (dΦ_B / dt)   |   Δq = N ΔΦ_B / R   |   ε_motional = B l v",
      "Self-Inductance: ε = −L (dI/dt),   L = μ₀ n² A l,   U = ½ L I²",
      "Mutual Inductance (Coaxial Solenoids):  M = μ₀ n₁ n₂ π r₁² l   (r₁ = inner radius)"
    ],
    boardTrap: "In mutual inductance of two coaxial solenoids of DIFFERENT radii r₁ < r₂, ALWAYS use the area of the INNER (smaller) solenoid πr₁²—because magnetic flux exists only inside the inner coil's cross-section!",
    quickCheck: {
      q: "A metal ring is held horizontally and a bar magnet is dropped through it with its North pole downward. Is the magnet's acceleration equal to, greater than, or less than g?",
      a: "Less than g! By Lenz's Law, the ring induces an upward-repelling N-pole while the magnet approaches and an upward-attracting N-pole as it leaves—opposing gravity throughout."
    },
    pyqKeywords: ["faraday", "lenz", "mutual", "self inductance", "motional", "flux"]
  },

  /* ===================== CHAPTER 7 ===================== */
  {
    id: "ch7_t1_lcr_resonance",
    chapterNo: 7,
    chapterName: "Alternating Current",
    unitTheme: "emi_ac",
    topicCode: "7.1",
    title: "Series LCR Circuit: Phasor Diagram, Impedance, Resonance & Power Factor",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 7 · Sec 7.6 – 7.8",
    diagramType: "lcr_circuit",
    diagramCaption: "Fig. 7.1: Series LCR AC circuit driven by sinusoidal source V = V₀ sin(ωt).",
    realLifeHook: "When you tune an FM radio to 98.3 MHz, you're adjusting the capacitance C inside an LCR circuit until its resonant frequency f₀ = 1/(2π√LC) hits 98.3 MHz—amplifying that exact station while rejecting all others!",
    intuition: "In a series LCR circuit, the inductor voltage V_L leads current by 90° while capacitor voltage V_C lags by 90°—so they pull in exact opposite directions! At resonance, V_L and V_C cancel out completely, leaving only pure resistance R.",
    conceptSummary: "Using phasors (rotating vectors), we combine out-of-phase voltages V_R, V_L, and V_C to derive total impedance Z, phase angle φ, sharp resonance condition, and true AC power.",
    keyPoints: [
      "<strong>Reactances & RMS Values:</strong> <code>I_rms = I₀ / √2</code>, <code>X_L = ωL = 2πfL</code> (blocks high-f AC, passes DC), <code>X_C = 1/(ωC) = 1/(2πfC)</code> (blocks DC, passes high-f AC).",
      "<strong>Impedance & Phase Angle:</strong> By phasor right-triangle: <code>V = √[V_R² + (V_L − V_C)²]</code> ⇒ <code>Z = √[R² + (X_L − X_C)²]</code> and <code>tanφ = (X_L − X_C) / R</code>.",
      "<strong>Resonance (X_L = X_C):</strong> Occurs at <code>ω₀ = 1 / √(LC)</code> or <code>f₀ = 1 / (2π√LC)</code>. Impedance is minimum (<code>Z = R</code>), current is maximum (<code>I_max = V/R</code>), phase angle <code>φ = 0</code>, and power factor <code>cosφ = 1</code>.",
      "<strong>Average Power & Wattless Current:</strong> <code>P_avg = V_rms I_rms cosφ</code>, where power factor <code>cosφ = R / Z</code>. In a pure inductor or pure capacitor, <code>φ = ±90° ⇒ cosφ = 0 ⇒ P_avg = 0</code> (wattless current!)."
    ],
    formulas: [
      "Z = √[R² + (X_L − X_C)²]   |   tanφ = (X_L − X_C) / R",
      "Resonant Frequency:  f₀ = 1 / (2π√LC)   |   Power Factor:  cosφ = R / Z",
      "P_avg = V_rms I_rms cosφ   |   I_rms = I₀ / √2"
    ],
    boardTrap: "Never add AC voltmeter readings across R, L, and C arithmetically! Because V_L and V_C are 180° out of phase, V_total = √[V_R² + (V_L − V_C)²] can be SMALLER than V_L or V_C individually!",
    quickCheck: {
      q: "In a series LCR circuit at resonance, V_L = 100 V, V_C = 100 V, and V_R = 40 V. What is the supply voltage V?",
      a: "40 V! Because V_L and V_C are equal and opposite in phase, they cancel out (V_L − V_C = 0), so V = V_R = 40 V."
    },
    pyqKeywords: ["lcr", "resonance", "impedance", "phasor", "power factor", "wattless"]
  },
  {
    id: "ch7_t2_ac_generator",
    chapterNo: 7,
    chapterName: "Alternating Current",
    unitTheme: "emi_ac",
    topicCode: "7.2",
    title: "AC Generator: Principle, Construction & Sinusoidal EMF Derivation",
    priority: "⚡ 5M Classic",
    ncertRef: "NCERT Ch 7 · Sec 7.9",
    diagramType: "ac_generator",
    diagramCaption: "Fig. 7.2: Rotating armature coil ABCD between N–S poles with slip rings R₁, R₂ and brushes.",
    realLifeHook: "Nearly 100% of the electricity lighting every city on Earth—from hydroelectric dams to wind turbines and nuclear plants—is born from this exact spinning-coil AC generator spinning at 50 Hz in India!",
    intuition: "Spin a wire loop inside a magnetic field: when the coil cuts field lines head-on (plane parallel to B, θ = 90°), flux changes fastest → peak voltage! When it faces straight through B (θ = 0°), flux is momentarily flat → zero voltage!",
    conceptSummary: "An AC generator converts mechanical energy into alternating electrical energy using electromagnetic induction by rotating a multi-turn armature coil uniformly inside a magnetic field.",
    keyPoints: [
      "<strong>Principle:</strong> Electromagnetic induction — rotating a coil of N turns and area A at constant angular speed ω in uniform field B continuously varies flux <code>Φ = NBA cos(ωt)</code>.",
      "<strong>4-Line Derivation:</strong> By Faraday's Law, <code>ε = −dΦ/dt = −d/dt [NBA cos(ωt)] = NBAω sin(ωt)</code>. Setting peak EMF <code>ε₀ = NBAω = NBA(2πf)</code> gives <code>ε = ε₀ sin(ωt)</code>.",
      "<strong>Role of Slip Rings & Carbon Brushes:</strong> Two hollow metallic slip rings <code>R₁, R₂</code> rotate with the coil and slide gently against stationary carbon brushes, delivering smooth alternating current without tangling wires.",
      "<strong>Cycle Milestones:</strong> <code>ωt = 0, π, 2π</code> → <code>ε = 0</code> (coil perpendicular to B); <code>ωt = π/2</code> → <code>ε = +ε₀</code>; <code>ωt = 3π/2</code> → <code>ε = −ε₀</code>."
    ],
    formulas: [
      "Φ(t) = N B A cos(ωt)   |   ε(t) = N B A ω sin(ωt) = ε₀ sin(ωt)",
      "Peak EMF:  ε₀ = N B A ω = 2π f N B A",
      "India Grid Frequency:  f = 50 Hz  (current reverses 100 times/second)"
    ],
    boardTrap: "Students often think induced EMF is maximum when magnetic flux Φ is maximum. Exact opposite! When Φ is maximum (cos ωt = 1), its rate of change dΦ/dt is ZERO; EMF is maximum when Φ = 0 (sin ωt = 1)!",
    quickCheck: {
      q: "If the rotational speed of an AC generator's armature is doubled, what happens to its peak EMF and frequency?",
      a: "Both peak EMF (ε₀ = NBAω) and frequency (f = ω/2π) double!"
    },
    pyqKeywords: ["generator", "slip ring", "armature", "sinusoidal"]
  },
  {
    id: "ch7_t3_transformer",
    chapterNo: 7,
    chapterName: "Alternating Current",
    unitTheme: "emi_ac",
    topicCode: "7.3",
    title: "Transformer: Mutual Induction, Turns Ratio & Four Energy Losses",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 7 · Sec 7.9",
    diagramType: "transformer",
    diagramCaption: "Fig. 7.3: Step-up/Step-down transformer with primary (N_p) and secondary (N_s) coils on laminated soft-iron core.",
    realLifeHook: "Why do long-distance transmission towers carry terrifying 400,000 volts instead of 220 V? Because stepping voltage UP 1,000× drops current 1,000×—slashing wasted heat I²R in cables by ONE MILLION times!",
    intuition: "A transformer is like an electrical gearbox: it trades high voltage for low current (or vice versa) through magnetic flux inside a shared iron loop, without ever creating extra power (P_out ≤ P_in).",
    conceptSummary: "A transformer steps AC voltage up or down using mutual induction between two coils wound on a laminated soft-iron core. It NEVER works on steady DC because constant DC creates zero flux change.",
    keyPoints: [
      "<strong>Working & Turns Ratio:</strong> Alternating current in primary creates changing flux <code>dΦ/dt</code> linked equally to secondary: <code>V_p = −N_p(dΦ/dt)</code> and <code>V_s = −N_s(dΦ/dt)</code> ⇒ <code>V_s / V_p = N_s / N_p = k</code>.",
      "<strong>Ideal Transformer (100% efficient):</strong> <code>V_p I_p = V_s I_s ⇒ V_s / V_p = N_s / N_p = I_p / I_s</code>. Step-up: <code>N_s > N_p</code> (higher V, lower I); Step-down: <code>N_s < N_p</code> (lower V, higher I).",
      "<strong>Four Energy Losses & Remedies (Guaranteed 3M!):</strong> (1) <strong>Flux Leakage</strong> → wind coils concentrically on closed core; (2) <strong>Copper Loss (I²R)</strong> → use thick copper wire; (3) <strong>Eddy Current Loss</strong> → use <strong>laminated</strong> insulated core sheets; (4) <strong>Hysteresis Loss</strong> → use <strong>soft iron</strong> core (narrow hysteresis loop).",
      "<strong>Why NOT DC?</strong> Steady DC produces constant flux (<code>dΦ/dt = 0</code>), so secondary output is zero—and low primary resistance may burn out the coil!"
    ],
    formulas: [
      "V_s / V_p = N_s / N_p = I_p / I_s   (Ideal Transformer)",
      "Efficiency:  η = (P_out / P_in) × 100% = (V_s I_s / V_p I_p) × 100%"
    ],
    boardTrap: "Does a step-up transformer violate conservation of energy by raising voltage? NO! Whatever factor it multiplies voltage by, it divides current by the exact same factor—keeping power VI conserved!",
    quickCheck: {
      q: "Why is a transformer core made of thin insulated laminations of soft iron instead of a solid steel block?",
      a: "Laminations break up circular paths to minimize eddy current heating, and soft iron's narrow hysteresis loop minimizes hysteresis loss."
    },
    pyqKeywords: ["transformer", "step-up", "step-down", "eddy", "hysteresis"]
  },

  /* ===================== CHAPTER 8 ===================== */
  {
    id: "ch8_t1_em_waves_spectrum",
    chapterNo: 8,
    chapterName: "Electromagnetic Waves",
    unitTheme: "em_waves",
    topicCode: "8.1",
    title: "Displacement Current, Transverse EM Waves & Full EM Spectrum",
    priority: "🔥 Easy 3M Score",
    ncertRef: "NCERT Ch 8 · Sec 8.2 – 8.4",
    diagramType: "em_wave",
    diagramCaption: "Fig. 8.1: Transverse EM wave with E along y, B along z, propagating along x at speed c = 3 × 10⁸ m/s.",
    realLifeHook: "Radio music, Wi-Fi, TV remotes, sunlight, airport X-rays, and cancer-treating gamma rays are ALL the exact same physical phenomenon—oscillating electric and magnetic fields differing ONLY in wavelength!",
    intuition: "Remember the entire EM Spectrum from longest λ to shortest λ with the classic mnemonic: 'Rich Men In Vegas Use X-ray Glasses' → Radio, Micro, Infrared, Visible, UV, X-ray, Gamma!",
    conceptSummary: "Maxwell spotted an inconsistency in Ampere's law inside a charging capacitor and added displacement current I_d = ε₀(dΦ_E/dt), predicting self-sustaining transverse EM waves moving at c = 1/√(μ₀ε₀).",
    keyPoints: [
      "<strong>Maxwell's Displacement Current:</strong> Between charging capacitor plates, no real electrons jump the gap, yet the changing electric flux creates a magnetic field identical to conduction current: <code>I_d = ε₀ (dΦ_E / dt)</code>, with <code>I_d = I_c</code>.",
      "<strong>Key Properties of EM Waves:</strong> (1) Produced by <strong>accelerated charges</strong>, (2) Strictly <strong>transverse</strong>: <code>E ⊥ B ⊥ c</code> (direction of propagation = <code>E × B</code>), (3) <code>E</code> and <code>B</code> oscillate in same phase with <code>E₀ / B₀ = c</code>, (4) Equal average energy density in E and B fields: <code>u_E = u_B</code>.",
      "<strong>EM Spectrum Uses (Board Favourite!):</strong> <strong>Radio</strong> (TV/FM/AM) · <strong>Microwaves</strong> (Radar, ovens, satellites) · <strong>Infrared</strong> (Heat therapy, remotes, night vision) · <strong>UV</strong> (Water purifier, LASIK eye surgery, ozone absorption) · <strong>X-rays</strong> (Medical bone imaging, crystal structure) · <strong>Gamma</strong> (Cancer radiotherapy, nuclear reactions)."
    ],
    formulas: [
      "I_d = ε₀ (dΦ_E / dt)   |   ∮ B · dl = μ₀ (I_c + ε₀ dΦ_E/dt)",
      "c = 1 / √(μ₀ε₀) = 3 × 10⁸ m/s   |   v_med = 1 / √(με) = c / n",
      "E₀ / B₀ = c   |   Momentum delivered to absorbing surface: p = U / c"
    ],
    boardTrap: "CBSE loves asking: 'Which EM waves maintain Earth's warmth?' → Infrared (Greenhouse effect). 'Which are used in RADAR?' → Microwaves (short λ, don't bend around aircraft). 'Which sterilize surgical instruments?' → UV rays!",
    quickCheck: {
      q: "An EM wave travels along the +x axis and its electric field oscillates along the +y axis. Along which axis does its magnetic field oscillate?",
      a: "Along the +z axis! Because E × B must point in the propagation direction (+x), and ĵ × k̂ = î."
    },
    pyqKeywords: ["displacement", "electromagnetic", "spectrum", "infrared", "microwave", "x-ray"]
  },

  /* ===================== CHAPTER 9 ===================== */
  {
    id: "ch9_t1_lens_maker_tir",
    chapterNo: 9,
    chapterName: "Ray Optics & Optical Instruments",
    unitTheme: "optics",
    topicCode: "9.1",
    title: "Total Internal Reflection, Spherical Refraction & Lens Maker's Formula",
    priority: "🔥 Top Weightage",
    ncertRef: "NCERT Ch 9 · Sec 9.4 – 9.5",
    diagramType: "lens_maker",
    diagramCaption: "Fig. 9.1: Lens Maker's Formula — two-surface refraction (n₁ → n₂ → n₁) with intermediate image I₁ at v₁ and final image I at v.",
    realLifeHook: "Every time you stream HD video or message a friend overseas, laser pulses bounce trillions of times inside hair-thin glass optical fibres across ocean floors with almost zero signal loss—thanks to Total Internal Reflection!",
    intuition: "A lens works because light bends twice (entering glass, then leaving glass). If you dunk a glass lens into a liquid with the EXACT same refractive index (n_liquid = n_glass), light stops bending—the lens turns completely invisible (f = ∞)!",
    conceptSummary: "Refraction at curved spherical boundaries builds the Lens Maker's Formula, while light travelling from denser to rarer medium beyond the critical angle undergoes 100% lossless Total Internal Reflection (TIR).",
    keyPoints: [
      "<strong>Total Internal Reflection (TIR):</strong> Two mandatory conditions: (1) Light must travel from <strong>denser to rarer</strong> medium, (2) Angle of incidence <code>i > i_c</code>, where <code>sin i_c = 1 / n</code>. Powers optical fibres, sparkling diamonds (i_c ≈ 24.4°), and reflecting prisms.",
      "<strong>Spherical Surface Refraction:</strong> <code>(n₂ / v) − (n₁ / u) = (n₂ − n₁) / R</code> (sign convention: distances along incident light are positive).",
      "<strong>Lens Maker's Formula Derivation:</strong> Applying spherical refraction sequentially to both surfaces of a thin lens of index n₂ in medium n₁ and adding eliminates the intermediate image, yielding <code>1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)</code>.",
      "<strong>Power & Lenses in Contact:</strong> Power <code>P = 1 / f(in m)</code> (Dioptre, D). For thin lenses in contact: <code>1/f_eq = 1/f₁ + 1/f₂</code> and <code>P_eq = P₁ + P₂</code>."
    ],
    formulas: [
      "sin i_c = n_rarer / n_denser = 1 / n   (TIR condition: i > i_c)",
      "Lens Maker's Formula:  1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)",
      "Thin Lens:  1/v − 1/u = 1/f   |   Magnification:  m = v / u   |   P = 1/f(m)"
    ],
    boardTrap: "If a convex glass lens (n = 1.5) is dipped in a liquid of n = 1.65 (denser than glass!), (n_g/n_l − 1) turns NEGATIVE—so the convex lens starts behaving like a DIVERGING (concave) lens!",
    quickCheck: {
      q: "If a biconvex lens of focal length f is cut vertically into two equal plano-convex halves, what is the focal length of each half?",
      a: "2f! Because one surface becomes flat (R₂ = ∞), cutting (1/R₁ − 1/R₂) in half, which doubles focal length f."
    },
    pyqKeywords: ["lens maker", "total internal", "refraction", "convex", "focal length"]
  },
  {
    id: "ch9_t2_prism_deviation",
    chapterNo: 9,
    chapterName: "Ray Optics & Optical Instruments",
    unitTheme: "optics",
    topicCode: "9.2",
    title: "Refraction Through a Glass Prism & Minimum Deviation Formula",
    priority: "🔥 5M Derivation",
    ncertRef: "NCERT Ch 9 · Sec 9.6",
    diagramType: "prism",
    diagramCaption: "Fig. 9.2: Ray PQRS passing symmetrically through prism ABC with deviation angle δ.",
    realLifeHook: "Sunlight looks plain white, yet passing it through raindrops or a triangular prism unlocks a hidden rainbow—and astronomers use prism/grating spectrographs to discover what distant stars are made of millions of light-years away!",
    intuition: "Plot deviation δ against incidence angle i: it forms an asymmetric U-shaped curve. Right at the very bottom of the U (minimum deviation δ_m), the ray travels strictly symmetric and parallel to the prism's base!",
    conceptSummary: "A glass prism bends an incident ray toward its base by total deviation δ = i + e − A. At the unique minimum deviation condition (i = e, r₁ = r₂), Snell's law yields the iconic CBSE Prism Formula.",
    keyPoints: [
      "<strong>Geometry Relations:</strong> From quadrilateral AQNR and triangle QNR: <code>r₁ + r₂ = A</code> and total deviation <code>δ = (i − r₁) + (e − r₂) = i + e − A</code>.",
      "<strong>Condition for Minimum Deviation (δ = δ_m):</strong> Ray inside the prism runs <strong>parallel to base BC</strong>, so <code>i = e</code> and <code>r₁ = r₂ = r</code>.",
      "<strong>Prism Formula Derivation:</strong> From <code>r + r = A ⇒ r = A/2</code>, and from <code>δ_m = 2i − A ⇒ i = (A + δ_m)/2</code>. Putting into Snell's law <code>n = sin i / sin r</code> gives <code>n = sin[(A + δ_m)/2] / sin(A/2)</code>.",
      "<strong>Thin Prism Approximation (small A):</strong> <code>δ = (n − 1)A</code>. Since <code>n_violet > n_red</code>, violet bends the most and red bends the least."
    ],
    formulas: [
      "A = r₁ + r₂   |   i + e = A + δ",
      "Prism Formula:  n = sin[(A + δ_m) / 2] / sin(A / 2)",
      "Thin Prism:  δ = (n − 1)A"
    ],
    boardTrap: "When drawing the δ vs i graph in Boards, NEVER draw a symmetric parabola! The right arm (higher i) rises more gently than the left arm (lower i), with a single unique minimum at i = e.",
    quickCheck: {
      q: "For an equilateral glass prism (A = 60°), if the angle of minimum deviation is 30°, what is the refractive index of the glass?",
      a: "n = sin[(60° + 30°)/2] / sin(60°/2) = sin 45° / sin 30° = (1/√2) / (1/2) = √2 ≈ 1.414!"
    },
    pyqKeywords: ["prism", "minimum deviation", "dispersion", "equilateral"]
  },
  {
    id: "ch9_t3_microscope",
    chapterNo: 9,
    chapterName: "Ray Optics & Optical Instruments",
    unitTheme: "optics",
    topicCode: "9.3",
    title: "Compound Microscope: Ray Diagram & Magnifying Power",
    priority: "🔥 5M Ray Diagram",
    ncertRef: "NCERT Ch 9 · Sec 9.7.2",
    diagramType: "microscope",
    diagramCaption: "Fig. 9.3: Compound microscope forming real inverted intermediate image A'B' and virtual magnified final image A''B''.",
    realLifeHook: "A single magnifying glass tops out around 10× magnification before glass aberrations blur everything. Pairing two short-focus lenses in a compound microscope multiplies their magnifications (m_o × m_e), letting biologists see living cells at 1,000×!",
    intuition: "Two-stage teamwork: First, the tiny Objective lens acts like a mini-projector making a real, enlarged intermediate image. Then the Eyepiece acts like a simple magnifying glass zooming in on that intermediate image!",
    conceptSummary: "A compound microscope uses two convex lenses—an objective of very small focal length f_o and small aperture, and an eyepiece of slightly larger focal length f_e—to achieve high angular magnification.",
    keyPoints: [
      "<strong>Image Formation Stages:</strong> Object AB is placed just beyond <code>F_o</code> of objective → produces a real, inverted, magnified image <code>A'B'</code>. This falls within the focus <code>F_e</code> of eyepiece → eyepiece forms a final virtual, highly magnified image <code>A''B''</code>.",
      "<strong>Case 1 — Final Image at Near Point (D = 25 cm):</strong> Total magnification <code>M = m_o × m_e = (v_o / u_o)(1 + D / f_e) ≈ (L / f_o)(1 + D / f_e)</code>.",
      "<strong>Case 2 — Final Image at Infinity (Relaxed Eye):</strong> Intermediate image sits exactly at <code>F_e</code>, giving <code>M = (L / f_o)(D / f_e)</code>.",
      "<strong>Design Rule for High M:</strong> Both <code>f_o</code> and <code>f_e</code> must be <strong>small</strong> (with <code>f_o < f_e</code>)."
    ],
    formulas: [
      "Near Point (D = 25 cm):  M = (v_o / u_o)(1 + D/f_e) ≈ (L / f_o)(1 + D / f_e)",
      "Normal Adjustment (∞):  M = (L / f_o)(D / f_e)",
      "Tube Length (L): Distance between second focus of objective and first focus of eyepiece"
    ],
    boardTrap: "In ray diagrams, ALWAYS draw arrowheads on every light ray and show the virtual back-extensions as DASHED lines! Missing ray arrows easily cost 1 full mark in CBSE board checking.",
    quickCheck: {
      q: "To maximize the magnifying power of a compound microscope, should focal lengths f_o and f_e be large or small?",
      a: "Both f_o and f_e should be SMALL (since M ∝ 1 / (f_o f_e)), with f_o slightly smaller than f_e."
    },
    pyqKeywords: ["microscope", "compound", "objective", "eyepiece"]
  },
  {
    id: "ch9_t4_telescope",
    chapterNo: 9,
    chapterName: "Ray Optics & Optical Instruments",
    unitTheme: "optics",
    topicCode: "9.4",
    title: "Astronomical Refracting & Cassegrain Reflecting Telescopes",
    priority: "🔥 5M Ray Diagram",
    ncertRef: "NCERT Ch 9 · Sec 9.7.3",
    diagramType: "telescope",
    diagramCaption: "Fig. 9.4: Astronomical refracting telescope in normal adjustment (final image at infinity, L = f_o + f_e).",
    realLifeHook: "Why does the James Webb Space Telescope use a giant 6.5-meter segmented gold-coated MIRROR instead of a giant glass lens? Because huge mirrors have zero chromatic aberration, weigh far less, and can be supported from behind!",
    intuition: "Flip the microscope design on its head: a telescope needs a HUGE objective (large f_o & wide aperture) to scoop up faint starlight, paired with a tiny eyepiece (small f_e) to magnify the image angle!",
    conceptSummary: "An astronomical telescope magnifies distant celestial objects by gathering parallel rays with a large-focal-length, large-aperture objective and viewing the focal-plane image through a short-focus eyepiece.",
    keyPoints: [
      "<strong>Normal Adjustment (Final Image at ∞):</strong> Parallel rays from a distant star focus at <code>F_o</code>, which coincides with <code>F_e</code>. Magnifying power <code>M = f_o / f_e</code> and length of telescope tube <code>L = f_o + f_e</code>.",
      "<strong>Final Image at Near Point (D = 25 cm):</strong> <code>M = (f_o / f_e)(1 + f_e / D)</code>.",
      "<strong>Why Large Objective Aperture?</strong> (1) Gathers more light → brighter image of faint stars, (2) Higher resolving power (sharper separation of close binary stars).",
      "<strong>3 Advantages of Reflecting (Cassegrain) over Refracting Telescope:</strong> (1) <strong>No chromatic aberration</strong> (mirrors don't disperse colours), (2) <strong>No spherical aberration</strong> (parabolic primary mirror), (3) Lighter, cheaper, and easily supported from the back."
    ],
    formulas: [
      "Normal Adjustment (∞):  M = f_o / f_e   |   Tube Length:  L = f_o + f_e",
      "Near Point (D):  M = (f_o / f_e)(1 + f_e / D)"
    ],
    boardTrap: "CBSE classic lens-selection question: Given 3 lenses (e.g., powers 0.5 D, 4 D, 10 D), pick the SMALLEST power (largest f_o = 2 m) for Telescope Objective and LARGEST power (smallest f_e = 10 cm) for Eyepiece!",
    quickCheck: {
      q: "An astronomical telescope has f_o = 100 cm and f_e = 5 cm in normal adjustment. Find its magnifying power and tube length.",
      a: "Magnifying power M = f_o / f_e = 100 / 5 = 20; Tube length L = f_o + f_e = 105 cm."
    },
    pyqKeywords: ["telescope", "cassegrain", "reflecting", "refracting", "normal adjustment"]
  },

  /* ===================== CHAPTER 10 ===================== */
  {
    id: "ch10_t1_huygens_ydse_diffraction",
    chapterNo: 10,
    chapterName: "Wave Optics",
    unitTheme: "optics",
    topicCode: "10.1",
    title: "Huygens' Principle, Young's Double Slit (YDSE) & Single-Slit Diffraction",
    priority: "🔥 5M + Case Study",
    ncertRef: "NCERT Ch 10 · Sec 10.2 – 10.6",
    diagramType: "ydse",
    diagramCaption: "Fig. 10.1: Young's Double Slit Experiment (slit separation d, screen distance D, path difference Δx = d sinθ).",
    realLifeHook: "The shimmering rainbow colours on a soap bubble, a peacock's feather, and the anti-reflective purple coating on your eyeglasses all come from wave interference—light waves adding up or cancelling out to darkness!",
    intuition: "Drop two pebbles side by side into a calm pond: where crest meets crest you get a tall bright splash (constructive), and where crest meets trough the water turns completely flat (destructive)!",
    conceptSummary: "Light behaves as a wave: Huygens' secondary wavelets prove reflection and Snell's law, YDSE reveals evenly spaced interference fringes from coherent sources, and a single narrow slit produces a broad central diffraction peak.",
    keyPoints: [
      "<strong>Huygens' Principle:</strong> Every point on a primary wavefront acts as a source of secondary spherical wavelets travelling at speed v; the forward common tangent envelope gives the new wavefront. Proves <code>∠i = ∠r</code> and <code>sin i / sin r = v₁/v₂ = n₂/n₁</code>.",
      "<strong>YDSE Conditions & Fringe Width:</strong> Needs <strong>coherent sources</strong> (constant phase difference, same frequency). Bright fringe: <code>Δx = nλ</code>; Dark fringe: <code>Δx = (2n − 1)λ/2</code>. Fringe width <code>β = λD / d</code> (equal for all bright and dark fringes!).",
      "<strong>Resultant Intensity:</strong> For two identical sources I₀, <code>I = 4 I₀ cos²(φ/2)</code> ⇒ <code>I_max = 4I₀</code>, <code>I_min = 0</code>. Energy is NOT lost—just redistributed from dark to bright fringes!",
      "<strong>Single-Slit Diffraction (width a):</strong> Minima at <code>a sinθ = nλ</code> (n = ±1, ±2...). Central maximum width <code>W₀ = 2λD / a</code> (TWICE as wide as secondary maxima, and intensity drops rapidly outward)."
    ],
    formulas: [
      "YDSE Fringe Width:  β = λ D / d   |   Angular Width:  θ = λ / d",
      "Intensity:  I = I₁ + I₂ + 2√(I₁I₂) cosφ   |   I_max / I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)²",
      "Single-Slit Central Max Linear Width:  W₀ = 2 λ D / a"
    ],
    boardTrap: "Huge CBSE comparison trap: In YDSE, ALL bright fringes have equal width and equal intensity. In Single-Slit Diffraction, the central maximum is TWICE as wide as secondary maxima and intensity falls sharply! Also, dipping YDSE in water (index n) shrinks β to β/n.",
    quickCheck: {
      q: "Why can't two independent sodium lamps placed side by side produce a sustained interference pattern?",
      a: "Because independent lamps emit light with rapidly and randomly changing phase differences (~10⁸ times/sec)—they are INCOHERENT, so fringes wash out into uniform illumination."
    },
    pyqKeywords: ["huygens", "young", "ydse", "fringe", "diffraction", "coherent", "interference"]
  },

  /* ===================== CHAPTER 11 ===================== */
  {
    id: "ch11_t1_photoelectric_debroglie",
    chapterNo: 11,
    chapterName: "Dual Nature of Radiation & Matter",
    unitTheme: "modern",
    topicCode: "11.1",
    title: "Einstein's Photoelectric Equation, Stopping Graphs & de Broglie Waves",
    priority: "🔥 Rising Trend 2027",
    ncertRef: "NCERT Ch 11 · Sec 11.4 – 11.7",
    diagramType: "photoelectric",
    diagramCaption: "Fig. 11.1: Stopping potential V₀ vs frequency ν for two metals A & B — parallel lines with identical slope h/e!",
    realLifeHook: "Automatic elevator doors, street lights that switch on at dusk, digital camera sensors, and rooftop solar panels all rely on Einstein's 1905 Nobel Prize discovery: light delivers energy in discrete packets called photons!",
    intuition: "Imagine knocking coconuts off a palm tree: a million ping-pong balls (high intensity, low-frequency red light) won't dislodge a single coconut—you need ONE stone with enough energy (hν > φ₀) to knock it loose instantly!",
    conceptSummary: "Wave theory failed to explain threshold frequency and instantaneous emission. Einstein's photon equation K_max = hν − φ₀ explained every observation, and de Broglie extended wave–particle duality to matter itself.",
    keyPoints: [
      "<strong>Einstein's Photoelectric Equation:</strong> One photon of energy <code>E = hν</code> transfers all its energy to one electron: <code>K_max = eV₀ = hν − φ₀ = h(ν − ν₀)</code>, where <code>φ₀ = hν₀</code> is the metal's work function.",
      "<strong>4 Crucial Experimental Laws:</strong> (1) No emission if <code>ν < ν₀</code> regardless of intensity, (2) Photocurrent <code>∝ Intensity</code> (more photons = more electrons), (3) <code>K_max</code> & stopping potential <code>V₀</code> depend ONLY on frequency <code>ν</code> (independent of intensity!), (4) Emission is instantaneous (~10⁻⁹ s).",
      "<strong>V₀ vs ν Graph Reading:</strong> Equation <code>V₀ = (h/e)ν − φ₀/e</code> gives a straight line: <strong>Slope = h/e</strong> (universal constant for ALL metals!), x-intercept = <code>ν₀</code>, y-intercept = <code>−φ₀/e</code>.",
      "<strong>de Broglie Matter Waves:</strong> Every moving particle has wavelength <code>λ = h / p = h / (mv) = h / √(2mK)</code>. For an electron accelerated through V volts: <code>λ = 1.227 / √V nm = 12.27 / √V Å</code>."
    ],
    formulas: [
      "K_max = eV₀ = hν − φ₀ = h(ν − ν₀)   [h = 6.63 × 10⁻³⁴ J·s]",
      "V₀ vs ν Graph:  Slope = h / e   (same for all metals!)",
      "de Broglie:  λ = h / (mv) = h / √(2mqV)   |   Electron: λ = 12.27 / √V Å"
    ],
    boardTrap: "If a proton and an α-particle are accelerated through the SAME potential difference V, λ ∝ 1/√(mq)—NOT just 1/√m! Since m_α = 4m_p and q_α = 2q_p, λ_p / λ_α = √(4 × 2) = 2√2!",
    quickCheck: {
      q: "If the intensity of incident light (with ν > ν₀) is doubled while keeping frequency fixed, what happens to (a) photocurrent and (b) stopping potential V₀?",
      a: "(a) Saturation photocurrent DOUBLES; (b) Stopping potential V₀ remains UNCHANGED because each photon still carries the same energy hν."
    },
    pyqKeywords: ["photoelectric", "stopping potential", "work function", "de broglie", "threshold"]
  },

  /* ===================== CHAPTER 12 ===================== */
  {
    id: "ch12_t1_bohr_hydrogen_spectra",
    chapterNo: 12,
    chapterName: "Atoms",
    unitTheme: "modern",
    topicCode: "12.1",
    title: "Rutherford Scattering, Bohr's Quantized Orbits & Hydrogen Spectra",
    priority: "🔥 3M Scoring",
    ncertRef: "NCERT Ch 12 · Sec 12.2 – 12.5",
    diagramType: "bohr_spectrum",
    diagramCaption: "Fig. 12.1: Quantized energy levels of Hydrogen (E_n = −13.6/n² eV) showing Lyman (UV), Balmer (Visible) & Paschen (IR).",
    realLifeHook: "Neon signs glow bright red-orange and street sodium lamps glow golden yellow because electrons inside those atoms can ONLY jump between discrete energy stairs—emitting exact signature colours like an atomic barcode!",
    intuition: "Why doesn't an orbiting electron spiral into the nucleus? de Broglie showed Bohr's allowed orbits are exact circular standing waves (2πr = nλ)—any other radius cancels itself out destructively!",
    conceptSummary: "Rutherford discovered the tiny dense nucleus via α-scattering, and Bohr stabilized the atom with three quantum postulates that predict hydrogen's exact radii, energies, and spectral series.",
    keyPoints: [
      "<strong>Distance of Closest Approach (r₀):</strong> At head-on turn-around, α-particle KE converts to electrostatic PE: <code>K = (1/4πε₀)(2Ze² / r₀)</code> ⇒ gives upper limit on nuclear size (~10⁻¹⁴ m).",
      "<strong>Bohr's 3 Postulates:</strong> (1) Stationary non-radiating circular orbits, (2) Quantized angular momentum <code>L = mvr = nh / (2π)</code>, (3) Photon emission/absorption on jump: <code>hν = E_i − E_f</code>.",
      "<strong>Key Orbit Scaling Laws (Hydrogen):</strong> Radius <code>r_n = 0.53 n² Å</code> (<code>r_n ∝ n²</code>), Velocity <code>v_n ∝ 1/n</code>, Total Energy <code>E_n = −13.6 / n² eV</code>. Note: <code>KE = +|E|</code> and <code>PE = −2|E|</code> (always <code>PE = −2 KE</code>!).",
      "<strong>Spectral Series:</strong> <code>1/λ = R (1/n₁² − 1/n₂²)</code>. <strong>Lyman</strong> (n₁ = 1 → UV), <strong>Balmer</strong> (n₁ = 2 → Visible), <strong>Paschen</strong> (n₁ = 3 → IR). Ground state ionization energy = <code>+13.6 eV</code>."
    ],
    formulas: [
      "L = m v r = n h / (2π)   |   r_n = 0.53 n² Å   |   E_n = −13.6 / n² eV",
      "KE = −E_n,   PE = 2 E_n = −2 KE",
      "Rydberg Formula:  1 / λ = R (1/n₁² − 1/n₂²),   R = 1.097 × 10⁷ m⁻¹"
    ],
    boardTrap: "Students frequently forget the negative sign of PE! In hydrogen's ground state (E₁ = −13.6 eV), Kinetic Energy is +13.6 eV and Potential Energy is −27.2 eV (sum = −13.6 eV). Also, shortest wavelength = series limit (n₂ = ∞)!",
    quickCheck: {
      q: "What is the ratio of the radius of the 3rd Bohr orbit to the 1st Bohr orbit of a hydrogen atom?",
      a: "9 : 1! Because orbit radius scales as r_n ∝ n², so r₃ / r₁ = 3² / 1² = 9."
    },
    pyqKeywords: ["bohr", "hydrogen", "lyman", "balmer", "orbit", "rutherford", "closest approach"]
  },

  /* ===================== CHAPTER 13 ===================== */
  {
    id: "ch13_t1_nuclei_binding_energy",
    chapterNo: 13,
    chapterName: "Nuclei",
    unitTheme: "modern",
    topicCode: "13.1",
    title: "Nuclear Force, Mass Defect, Binding Energy Curve, Fission & Fusion",
    priority: "🔥 Graph + 3M",
    ncertRef: "NCERT Ch 13 · Sec 13.2 – 13.7",
    diagramType: "binding_energy",
    diagramCaption: "Fig. 13.1: Binding energy per nucleon (BE/A) vs Mass number A — peaking at ⁵⁶Fe (~8.75 MeV).",
    realLifeHook: "The Sun converts 4 million tonnes of mass into pure sunlight EVERY SECOND via nuclear fusion (E = Δmc²)—because four protons weigh slightly MORE than the helium nucleus they fuse into!",
    intuition: "Think of BE/A as 'nuclear happiness': Iron-56 sits at the top of the mountain (most stable). Heavy uranium splits DOWN into happier medium nuclei (Fission), while light hydrogen fuses UP into happier helium (Fusion)—both releasing huge energy!",
    conceptSummary: "Nucleons are glued together by the immensely strong, short-range nuclear force. The missing mass (mass defect Δm) between free nucleons and a bound nucleus converts into binding energy ΔE_b = Δm·c².",
    keyPoints: [
      "<strong>Nuclear Size & Constant Density:</strong> <code>R = R₀ A^(1/3)</code> (<code>R₀ ≈ 1.2 × 10⁻¹⁵ m</code>). Since volume <code>V ∝ R³ ∝ A</code> and mass <code>∝ A</code>, <strong>nuclear density (~2.3 × 10¹⁷ kg/m³) is independent of A</strong>—same for Carbon and Uranium!",
      "<strong>4 Properties of Nuclear Force:</strong> (1) Strongest force in nature, (2) Short-range (vanishes beyond ~3 fm → causes <strong>saturation</strong> / flat BE/A plateau for 30 < A < 170), (3) <strong>Charge-independent</strong> (p–p = n–n = p–n), (4) Strongly repulsive below 0.8 fm (prevents collapse).",
      "<strong>Mass Defect & Binding Energy:</strong> <code>Δm = [Z m_p + (A − Z) m_n] − M_nucleus</code>; <code>BE = Δm × 931.5 MeV</code> (for Δm in u).",
      "<strong>Reading the BE/A Curve:</strong> Sharp peaks at ⁴He, ¹²C, ¹⁶O (extra-stable even-even nuclei); broad peak near <strong>⁵⁶Fe (8.75 MeV/nucleon)</strong>; drops to ~7.6 MeV at ²³⁸U → explains why BOTH Fission (heavy → medium) and Fusion (light → heavier) release energy!"
    ],
    formulas: [
      "R = R₀ A^(1/3)   [R₀ = 1.2 fm]   |   Nuclear Density ρ = constant (independent of A)",
      "Δm = Z m_p + (A − Z) m_n − M   |   1 u ≡ 931.5 MeV",
      "Energy Released (Q-value) = (Mass_reactants − Mass_products) × 931.5 MeV"
    ],
    boardTrap: "CBSE loves asking: 'Why is BE/A practically constant (~8 MeV) for 30 < A < 170?' Answer: Because the nuclear force is SHORT-RANGE and exhibits SATURATION—each nucleon interacts only with its immediate neighbors!",
    quickCheck: {
      q: "What is the ratio of nuclear densities of two nuclei with mass numbers 27 and 64?",
      a: "1 : 1! Nuclear density is completely independent of mass number A (while their radii are in ratio 27^(1/3) : 64^(1/3) = 3 : 4)."
    },
    pyqKeywords: ["binding energy", "mass defect", "fission", "fusion", "nuclear force", "density"]
  },

  /* ===================== CHAPTER 14 ===================== */
  {
    id: "ch14_t1_semiconductor_pn_diode",
    chapterNo: 14,
    chapterName: "Semiconductor Electronics",
    unitTheme: "semiconductor",
    topicCode: "14.1",
    title: "Energy Bands, p–n Junction Formation & V–I Characteristics",
    priority: "🔥 7M Single Chapter",
    ncertRef: "NCERT Ch 14 · Sec 14.2 – 14.7",
    diagramType: "pn_diode",
    diagramCaption: "Fig. 14.1: p–n junction diode V–I characteristics showing knee voltage V_k (0.7 V Si) and reverse breakdown V_br.",
    realLifeHook: "Every smartphone in your pocket packs over 15 BILLION microscopic silicon p–n junctions switching on and off billions of times a second—all made possible by doping ultra-pure silicon with tiny traces of boron or phosphorus!",
    intuition: "A p–n junction is a one-way traffic valve for electricity: Forward Bias pushes majority carriers together, squashing the depletion wall so current floods through (mA); Reverse Bias pulls them apart, widening the wall to block current (μA)!",
    conceptSummary: "Semiconductors have a small band gap (E_g < 3 eV: Si ≈ 1.1 eV, Ge ≈ 0.7 eV). Joining p-type and n-type semiconductors creates a depletion region and barrier potential that produces asymmetric diode conduction.",
    keyPoints: [
      "<strong>Energy Bands:</strong> Metals → overlapping valence & conduction bands (<code>E_g ≈ 0</code>). Semiconductors → small gap (<code>E_g < 3 eV</code>; heating excites more e⁻–h⁺ pairs so conductivity rises!). Insulators → wide gap (<code>E_g > 3 eV</code>).",
      "<strong>Intrinsic vs Extrinsic:</strong> Intrinsic (pure Si/Ge): <code>n_e = n_h = n_i</code>. <strong>n-type</strong> (pentavalent donor P/As/Sb): <code>n_e ≫ n_h</code>. <strong>p-type</strong> (trivalent acceptor B/Al/In): <code>n_h ≫ n_e</code>. Both remain <strong>electrically neutral</strong> overall!",
      "<strong>p–n Junction Formation:</strong> Two processes act: (1) <strong>Diffusion</strong> of majority carriers across junction leaves behind immobile charged ions (creating the <strong>depletion region</strong> & barrier potential <code>V_b ≈ 0.7 V</code> for Si), (2) <strong>Drift</strong> of minority carriers balances diffusion at equilibrium.",
      "<strong>Forward vs Reverse Bias:</strong> <strong>Forward (p to +, n to −):</strong> lowers barrier to <code>V_b − V</code>, narrows depletion layer, large current (mA) after knee voltage (~0.7 V Si, ~0.3 V Ge). <strong>Reverse (p to −, n to +):</strong> raises barrier to <code>V_b + V</code>, widens depletion layer, tiny minority drift current (μA) until breakdown."
    ],
    formulas: [
      "Mass-Action Law:  n_e · n_h = n_i²",
      "Silicon: E_g ≈ 1.1 eV, V_knee ≈ 0.7 V   |   Germanium: E_g ≈ 0.7 eV, V_knee ≈ 0.3 V",
      "Dynamic Resistance:  r_d = ΔV / ΔI"
    ],
    boardTrap: "Classic 1M trick: 'Is an n-type semiconductor negatively charged?' NO! Both n-type and p-type semiconductors are ELECTRICALLY NEUTRAL—each neutral dopant atom brings equal extra protons in its nucleus and electrons in its shells!",
    quickCheck: {
      q: "What happens to the width of the depletion layer and the barrier potential when a p–n junction is reverse biased?",
      a: "Both the width of the depletion layer AND the effective barrier potential (V_b + V) INCREASE."
    },
    pyqKeywords: ["p-n", "depletion", "forward bias", "reverse bias", "energy band", "doping"]
  },
  {
    id: "ch14_t2_rectifier",
    chapterNo: 14,
    chapterName: "Semiconductor Electronics",
    unitTheme: "semiconductor",
    topicCode: "14.2",
    title: "p–n Junction Diode as Half-Wave & Full-Wave Center-Tap Rectifier",
    priority: "🔥 Guaranteed 3M/5M",
    ncertRef: "NCERT Ch 14 · Sec 14.8",
    diagramType: "rectifier",
    diagramCaption: "Fig. 14.2: Center-tap full-wave rectifier using diodes D₁, D₂ delivering unidirectional current through R_L.",
    realLifeHook: "Your wall socket delivers 220 V alternating current (AC), yet your laptop and phone battery strictly demand direct current (DC). Every charger brick has a tiny diode rectifier inside converting AC waves into smooth DC!",
    intuition: "In a Full-Wave Rectifier, diodes D₁ and D₂ work like a relay team taking turns every half-cycle: D₁ runs during the positive half while D₂ rests, then D₂ runs during the negative half while D₁ rests—pushing current through R_L in the EXACT SAME direction non-stop!",
    conceptSummary: "Rectification converts alternating current (AC) into unidirectional pulsating direct current (DC) using the one-way conducting property of p–n junction diodes, followed by a capacitor filter to smooth ripples.",
    keyPoints: [
      "<strong>Half-Wave Rectifier (1 Diode):</strong> Conducts ONLY during the positive half-cycle (forward biased) and blocks the negative half-cycle (reverse biased). Output has gaps; ripple frequency = <code>f</code> (50 Hz for 50 Hz input).",
      "<strong>Full-Wave Center-Tap Rectifier (2 Diodes D₁, D₂):</strong> Center tap T divides secondary voltage into equal opposite halves. During positive half: A is (+), B is (−) → <code>D₁</code> conducts, <code>D₂</code> off. During negative half: A is (−), B is (+) → <code>D₂</code> conducts, <code>D₁</code> off.",
      "<strong>Unidirectional Output:</strong> In BOTH half-cycles, current flows through load resistor <code>R_L</code> in the <strong>same direction</strong>, producing continuous pulsating DC with ripple frequency <code>2f</code> (100 Hz for 50 Hz input!).",
      "<strong>Smoothing with Capacitor Filter:</strong> Connecting a capacitor C in parallel across <code>R_L</code> charges rapidly to peak voltage and discharges slowly through <code>R_L</code> during valleys, yielding steady DC."
    ],
    formulas: [
      "Half-Wave Output Ripple Frequency:  f_out = f_in  (50 Hz → 50 Hz)",
      "Full-Wave Output Ripple Frequency:  f_out = 2 f_in  (50 Hz → 100 Hz)"
    ],
    boardTrap: "CBSE loves asking the output frequency of a 50 Hz input in a half-wave vs full-wave rectifier: Half-wave = 50 Hz, Full-wave = 100 Hz! Always draw BOTH input AC and output pulsating DC waveforms neatly aligned vertically.",
    quickCheck: {
      q: "If a 50 Hz AC mains signal is fed into a full-wave rectifier, what is the fundamental frequency of the pulsating DC output?",
      a: "100 Hz (2f), because both the positive and negative half-cycles produce positive output pulses in every single input cycle!"
    },
    pyqKeywords: ["rectifier", "full-wave", "half-wave", "pulsating", "filter"]
  }
];
