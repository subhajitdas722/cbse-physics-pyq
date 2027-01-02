/**
 * CBSE Class XII Physics (Code 042) — Complete 14-Chapter Colourful Visual Theory Bank (v13.3)
 * Authored & Curated by Subhajit Das · Physics Tuition by Subhajit
 * Includes Day 1–8 Complete Daily JSON Theory Packs (47 Modules), Step-by-Step Derivations, Solved Numericals & Memory Chips
 */

export const UNIT_THEMES = {
  "electrostatics": {
    "label": "Unit I · Electrostatics",
    "accent": "#4f46e5",
    "accent2": "#2563eb",
    "soft": "#eef2ff",
    "border": "#c7d2fe"
  },
  "current": {
    "label": "Unit II · Current Electricity",
    "accent": "#059669",
    "accent2": "#0d9488",
    "soft": "#ecfdf5",
    "border": "#a7f3d0"
  },
  "magnetism": {
    "label": "Unit III · Magnetism",
    "accent": "#0284c7",
    "accent2": "#06b6d4",
    "soft": "#f0f9ff",
    "border": "#bae6fd"
  },
  "emi_ac": {
    "label": "Unit IV · EMI & AC",
    "accent": "#d97706",
    "accent2": "#ea580c",
    "soft": "#fffbeb",
    "border": "#fde68a"
  },
  "em_waves": {
    "label": "Unit V · EM Waves",
    "accent": "#e11d48",
    "accent2": "#ec4899",
    "soft": "#fff1f2",
    "border": "#fecdd3"
  },
  "optics": {
    "label": "Unit VI · Optics",
    "accent": "#7c3aed",
    "accent2": "#9333ea",
    "soft": "#f5f3ff",
    "border": "#ddd6fe"
  },
  "modern": {
    "label": "Unit VII–VIII · Modern Physics",
    "accent": "#0891b2",
    "accent2": "#7e22ce",
    "soft": "#ecfeff",
    "border": "#a5f3fc"
  },
  "semiconductor": {
    "label": "Unit IX · Semiconductors",
    "accent": "#dc2626",
    "accent2": "#f97316",
    "soft": "#fef2f2",
    "border": "#fecaca"
  }
};

export const MASTER_THEORY_TOPICS = [
  {
    "id": "ch1_t1_coulomb_vector",
    "chapterNo": 1,
    "chapterName": "Electric Charges & Fields",
    "unitTheme": "electrostatics",
    "topicCode": "1.1",
    "title": "Coulomb's Law in Vector Form & Superposition Principle",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 1 · Sec 1.6 – 1.7",
    "diagramType": "coulomb_vector",
    "diagramCaption": "Fig. 1.1: Position vectors r₁, r₂ and equal & opposite electrostatic forces F₁₂ = −F₂₁.",
    "realLifeHook": "Ever felt a tiny electric shock touching a metal doorknob in winter, or watched a photocopier pull toner powder onto paper with razor precision? That invisible push-and-pull is Coulomb's Law at work—roughly 10³⁶ times stronger than gravity!",
    "intuition": "Think of two charges as skaters on ice pushing off each other along the straight rope connecting them: no matter how big one charge is compared to the other, both feel the exact same magnitude of push in opposite directions.",
    "conceptSummary": "The electrostatic force between two stationary point charges q₁ and q₂ separated by distance r is proportional to |q₁q₂| and inversely proportional to r². Its vector form directly proves that electrostatic force is a central force obeying Newton's Third Law.",
    "keyPoints": [
      "<strong>Vector Form:</strong> Force on q₂ due to q₁ is <code>F₂₁ = (1 / 4πε₀) · (q₁q₂ / |r₂₁|²) r̂₂₁</code>, where displacement vector <code>r₂₁ = r₂ − r₁</code>.",
      "<strong>Newton's 3rd Law Proof:</strong> Since <code>r̂₁₂ = −r̂₂₁</code>, it follows immediately that <code>F₁₂ = −F₂₁</code> (equal magnitude, opposite direction, acting along the line joining the charges).",
      "<strong>Effect of Dielectric Medium:</strong> Placing charges in a medium of dielectric constant <code>K = ε / ε₀</code> weakens the force by factor <code>K</code>: <code>F_med = F_vac / K</code> (in water, K ≈ 80, force drops 80 times!).",
      "<strong>Superposition Principle:</strong> Total force on a charge equals the vector sum of individual forces from all other charges; each two-charge interaction ignores the presence of third charges."
    ],
    "formulas": [
      "F = (1 / 4πε₀) · (|q₁q₂| / r²),   k = 1 / 4πε₀ = 9 × 10⁹ N·m²·C⁻²",
      "ε₀ = 8.854 × 10⁻¹² C²·N⁻¹·m⁻²   |   F_med = F_vac / K",
      "F_net = F₁₂ + F₁₃ + ... + F₁ₙ   (Vector addition)"
    ],
    "boardTrap": "In F vs 1/r² graphs, the slope is k·q₁q₂. A positive slope means repulsion (like charges, q₁q₂ > 0) and a negative slope means attraction (unlike charges, q₁q₂ < 0). Always check the sign of the charges!",
    "quickCheck": {
      "q": "Two charges +2 μC and +8 μC are 10 cm apart. What is the ratio of the magnitude of force on +2 μC to that on +8 μC?",
      "a": "1 : 1! By Newton's Third Law (F₁₂ = −F₂₁), both charges always experience equal and opposite electrostatic forces regardless of their individual magnitudes."
    },
    "pyqKeywords": [
      "coulomb",
      "1/r",
      "superposition",
      "force"
    ],
    "derivationSteps": [
      "Write force on $q_2$ due to $q_1$ along displacement $\\vec{r}_{21} = \\vec{r}_2 - \\vec{r}_1$: $\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r_{21}^2}\\hat{r}_{21}$.",
      "Replace unit vector $\\hat{r}_{21} = \\vec{r}_{21}/r_{21}$ to get $\\vec{F}_{21} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{|\\vec{r}_2 - \\vec{r}_1|^3}(\\vec{r}_2 - \\vec{r}_1)$.",
      "Since $\\hat{r}_{12} = -\\hat{r}_{21}$, we immediately get $\\vec{F}_{12} = -\\vec{F}_{21}$ (obeys Newton's 3rd Law).",
      "For multiple charges, apply Superposition Principle: $\\vec{F}_1 = \\vec{F}_{12} + \\vec{F}_{13} + \\dots$ (pairwise forces are unaffected by other charges)."
    ],
    "workedExample": {
      "problem": "Two charges $+4\\,\\mu\\text{C}$ and $+9\\,\\mu\\text{C}$ are $10\\text{ cm}$ apart. Where on the line joining them should a third charge $q$ be placed for equilibrium?",
      "solution": "Equate magnitudes: $\\frac{4}{x^2} = \\frac{9}{(10-x)^2} \\Rightarrow \\frac{2}{x} = \\frac{3}{10-x} \\Rightarrow 5x = 20 \\Rightarrow x = 4\\text{ cm}$ from $+4\\,\\mu\\text{C}$.",
      "answer": "$4\\text{ cm}$ from the $+4\\,\\mu\\text{C}$ charge"
    },
    "examMemoryMap": [
      "k = 9×10⁹ N·m²/C²",
      "F_medium = F_vac / K",
      "F₁₂ = −F₂₁ (Central Force)",
      "Superposition: Vector Sum"
    ]
  },
  {
    "id": "ch1_t2_electric_dipole",
    "chapterNo": 1,
    "chapterName": "Electric Charges & Fields",
    "unitTheme": "electrostatics",
    "topicCode": "1.2",
    "title": "Electric Dipole: Axial & Equatorial Field + Torque in Uniform Field",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 1 · Sec 1.11 – 1.12",
    "diagramType": "dipole",
    "diagramCaption": "Fig. 1.2: Electric dipole (−q, +q separated by 2a) and resultant field at axial point P.",
    "realLifeHook": "Your microwave oven heats food in 60 seconds because every water molecule (H₂O) is a tiny permanent electric dipole! Rapidly oscillating electric fields twist these dipoles billions of times per second, generating heat.",
    "intuition": "Picture a dipole as a tiny compass needle made of charges (−q at tail, +q at head). In a uniform electric field, both ends get pulled equally in opposite ways—so it won't slide forward, it only twists until it lines up with the field!",
    "conceptSummary": "An electric dipole consists of two equal and opposite charges (−q and +q) separated by distance 2a. Its dipole moment p = q(2a) points from −q to +q and governs both its field (falling as 1/r³) and its rotational torque.",
    "keyPoints": [
      "<strong>Axial Line Field:</strong> At distance r from center O, <code>E₊q = kq/(r − a)²</code> (along p̂) and <code>E₋q = kq/(r + a)²</code> (opposite to p̂). Subtracting gives <code>E_axial = (1/4πε₀) · 2pr / (r² − a²)²</code>.",
      "<strong>Short Dipole (r ≫ a):</strong> <code>E_axial = 2kp / r³</code> (parallel to <code>p</code>) and <code>E_eq = kp / r³</code> (antiparallel to <code>p</code>). Remember the golden <strong>2 : 1 ratio</strong> (<code>E_axial = 2 E_eq</code>).",
      "<strong>Torque in Uniform Field:</strong> Net translational force <code>F_net = +qE − qE = 0</code>. The couple produces torque <code>τ = p × E</code> with magnitude <code>τ = pE sinθ</code>.",
      "<strong>Stable vs Unstable Equilibrium:</strong> At <code>θ = 0°</code>, <code>τ = 0</code> and potential energy <code>U = −pE</code> (minimum → Stable). At <code>θ = 180°</code>, <code>τ = 0</code> and <code>U = +pE</code> (maximum → Unstable)."
    ],
    "formulas": [
      "p = q · (2a)   [SI Unit: C·m, direction: −q → +q]",
      "E_axial = (1 / 4πε₀) · (2p / r³)   |   E_eq = −(1 / 4πε₀) · (p / r³)   (r ≫ a)",
      "τ = p × E  ⇒  |τ| = pE sinθ   |   U = −p · E = −pE cosθ"
    ],
    "boardTrap": "If a dipole is placed in a NON-UNIFORM electric field, it experiences BOTH a net translational force AND a torque! Net force is zero ONLY in a uniform electric field.",
    "quickCheck": {
      "q": "At what angle θ between p and E is the torque on an electric dipole maximum, and what is its potential energy at that angle?",
      "a": "Torque is maximum (τ_max = pE) at θ = 90°, where potential energy U = −pE cos 90° = 0."
    },
    "pyqKeywords": [
      "dipole",
      "axial",
      "equatorial",
      "torque"
    ],
    "derivationSteps": [
      "Axial point ($r$ from centre): $E_{\\text{ax}} = \\frac{q}{4\\pi\\varepsilon_0}\\left[\\frac{1}{(r-a)^2} - \\frac{1}{(r+a)^2}\\right] = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2pr}{(r^2-a^2)^2}$.",
      "For short dipole ($r \\gg a$): $E_{\\text{ax}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{2p}{r^3}$ (parallel to $\\vec{p}$).",
      "Equatorial point: vertical components cancel; horizontal components add to give $E_{\\text{eq}} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{(r^2+a^2)^{3/2}} \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p}{r^3}$ (antiparallel to $\\vec{p}$).",
      "In uniform $\\vec{E}$, net force $= 0$, while opposing forces $\\pm q\\vec{E}$ produce torque $\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ ($\\tau = pE\\sin\\theta$)."
    ],
    "workedExample": {
      "problem": "An electric dipole of moment $4\\times 10^{-9}\\text{ C m}$ is aligned at $30^\\circ$ with a uniform electric field of $5\\times 10^4\\text{ N/C}$. Calculate the torque.",
      "solution": "$\\tau = pE\\sin 30^\\circ = (4\\times 10^{-9})(5\\times 10^4)(0.5) = 1.0\\times 10^{-4}\\text{ N m}$.",
      "answer": "$1.0 \\times 10^{-4}\\text{ N m}$"
    },
    "examMemoryMap": [
      "p = q(2a) (−q → +q)",
      "E_axial = 2 E_equatorial",
      "E_dipole ∝ 1/r³",
      "τ = p × E (Net F = 0 in uniform E)"
    ]
  },
  {
    "id": "ch1_t3_gauss_law",
    "chapterNo": 1,
    "chapterName": "Electric Charges & Fields",
    "unitTheme": "electrostatics",
    "topicCode": "1.3",
    "title": "Electric Flux & Gauss's Theorem (Statement, Proof & Symmetry Tricks)",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 1 · Sec 1.10 & 1.14",
    "diagramType": "gauss_sphere",
    "diagramCaption": "Fig. 1.3: Spherical Gaussian surface of radius r enclosing +q with E parallel to dS everywhere.",
    "realLifeHook": "Why are you completely safe inside a metal car during a thunderstorm? Because the metallic shell acts as a Faraday cage—by Gauss's Law, the electric field inside a hollow conductor with no enclosed charge is strictly zero!",
    "intuition": "Imagine a glowing bulb (+q) inside a closed transparent balloon. No matter whether you blow the balloon up twice as big or squeeze it into a cube, the exact same total number of light rays (electric flux) still escapes through the surface!",
    "conceptSummary": "Gauss's Law states that the total outward electric flux through any closed surface in vacuum equals 1/ε₀ times the net charge enclosed inside it—turning hard vector integrations into 3-line symmetry proofs.",
    "keyPoints": [
      "<strong>Electric Flux:</strong> Scalar quantity <code>Φ = ∮ E · dS = ∮ E dS cosθ</code> (SI Unit: <code>N·m²·C⁻¹</code> or <code>V·m</code>). The area vector <code>dS</code> always points outward normal to a closed surface.",
      "<strong>Proof for +q:</strong> On a concentric sphere of radius r, <code>E = q/(4πε₀r²)</code> is constant and parallel to <code>dS</code> (θ = 0°). Hence <code>Φ = E(4πr²) = [q/(4πε₀r²)](4πr²) = q / ε₀</code>.",
      "<strong>Size & Shape Independence:</strong> Total flux depends ONLY on <code>q_enclosed</code>—doubling the radius or changing a sphere to a cube leaves <code>Φ</code> completely unchanged.",
      "<strong>External Charges:</strong> Charges outside the closed surface enter and leave equally, so they contribute to local field <code>E</code> but add <strong>zero</strong> to total closed flux <code>Φ</code>."
    ],
    "formulas": [
      "Φ_E = ∮ E · dS = q_enclosed / ε₀   [Unit: N·m²·C⁻¹ or V·m]",
      "Charge q at center of cube ⇒ Flux through 1 face: Φ_face = q / (6ε₀)",
      "Charge q at corner of cube ⇒ Flux through cube: Φ_cube = q / (8ε₀)"
    ],
    "boardTrap": "Classic CBSE 2M trap: If the radius of a Gaussian sphere enclosing +q is doubled, flux stays UNCHANGED (q/ε₀), whereas electric field E on the surface becomes 1/4th!",
    "quickCheck": {
      "q": "An electric dipole of moment p is placed inside a closed cube of side a. What is the net electric flux leaving the cube?",
      "a": "Zero! Because net enclosed charge q_enclosed = +q + (−q) = 0, so Φ = 0 / ε₀ = 0."
    },
    "pyqKeywords": [
      "gauss",
      "flux",
      "cube",
      "enclosed"
    ],
    "derivationSteps": [
      "Define electric flux through open/closed surface: $\\Phi_E = \\oint \\vec{E}\\cdot d\\vec{A}$.",
      "For a point charge $q$ at centre of a sphere of radius $r$: $\\vec{E} \\parallel d\\vec{A}$ everywhere, so $\\Phi_E = E(4\\pi r^2) = \\frac{q}{4\\pi\\varepsilon_0 r^2}(4\\pi r^2) = \\frac{q}{\\varepsilon_0}$.",
      "Flux depends ONLY on net enclosed charge $q_{\\text{in}}$—completely independent of Gaussian surface shape or size.",
      "Charges outside the surface contribute zero net flux (every entering field line also exits)."
    ],
    "workedExample": {
      "problem": "A point charge $+10\\,\\mu\\text{C}$ is placed $5\\text{ cm}$ directly above the centre of a $10\\text{ cm}\\times 10\\text{ cm}$ square. Find the electric flux through the square.",
      "solution": "Imagine the square as one face of a $10\\text{ cm}$ cube enclosing the charge at its centre. By symmetry, $\\Phi_{\\text{face}} = \\frac{q}{6\\varepsilon_0} = \\frac{10\\times 10^{-6}}{6 \\times 8.854\\times 10^{-12}} \\approx 1.88\\times 10^5\\text{ N m}^2\\text{/C}$.",
      "answer": "$1.88 \\times 10^5\\text{ N m}^2\\text{/C}$"
    },
    "examMemoryMap": [
      "Φ = ∮ E·dA = q_in / ε₀",
      "SI Unit: N·m²/C or V·m",
      "Independent of surface shape",
      "Dipole inside ⇒ Φ = 0"
    ]
  },
  {
    "id": "ch1_t4_gauss_applications",
    "chapterNo": 1,
    "chapterName": "Electric Charges & Fields",
    "unitTheme": "electrostatics",
    "topicCode": "1.4",
    "title": "Gauss's Law Applications: Infinite Wire, Plane Sheet & Spherical Shell",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 1 · Sec 1.15.1 – 1.15.3",
    "diagramType": "gauss_cylinder",
    "diagramCaption": "Fig. 1.4: Coaxial cylindrical Gaussian surface of radius r and length l around line charge λ.",
    "realLifeHook": "High-voltage overhead power lines ionize surrounding air (corona discharge) when the radial field E = λ/(2πε₀r) exceeds air's breakdown strength—that's the faint humming crackle you hear under 400 kV towers!",
    "intuition": "Pick a Gaussian 'jacket' that matches the symmetry of the charge: a cylinder for a straight wire, a pillbox for a flat sheet, and a concentric sphere for a spherical shell—so E pops straight outside the integral!",
    "conceptSummary": "Gauss's Law effortlessly derives the three guaranteed 5-mark CBSE field distributions: infinite straight wire (E ∝ 1/r), infinite plane sheet (constant E), and thin spherical shell (zero inside, point-charge outside).",
    "keyPoints": [
      "<strong>1. Infinite Straight Wire (λ):</strong> Take a coaxial cylinder of radius r and length l. Flat ends have <code>E ⊥ dS</code> (Φ = 0). Curved wall gives <code>E(2πrl) = λl / ε₀ ⇒ E = λ / (2πε₀r)</code>.",
      "<strong>2. Infinite Plane Sheet (σ):</strong> Take a pillbox of area A piercing the sheet. Flux leaves through both flat caps: <code>EA + EA = σA / ε₀ ⇒ E = σ / (2ε₀)</code> — <strong>completely independent of distance r!</strong>",
      "<strong>3. Thin Spherical Shell (Radius R, charge Q):</strong> Outside (<code>r > R</code>): <code>E = kQ / r²</code> (acts as if all charge sits at the center). Inside (<code>r < R</code>): <code>q_in = 0 ⇒ E = 0</code> everywhere inside!",
      "<strong>Parallel Plates (+σ and −σ):</strong> Between plates fields add: <code>E_between = σ/2ε₀ + σ/2ε₀ = σ/ε₀</code>; outside plates fields cancel: <code>E_out = 0</code>."
    ],
    "formulas": [
      "Infinite Line Charge:  E = λ / (2πε₀r) = 2kλ / r",
      "Infinite Thin Plane Sheet:  E = σ / (2ε₀)   (Uniform!)",
      "Spherical Shell:  E_out = kQ / r² (r ≥ R),   E_in = 0 (r < R)"
    ],
    "boardTrap": "Never mix up a thin non-conducting plane sheet (E = σ/2ε₀) with a charged conducting plate (E = σ/ε₀), and always draw the sharp vertical drop to E = 0 inside r < R in the spherical shell graph!",
    "quickCheck": {
      "q": "If you move twice as far away from an infinitely large uniformly charged plane sheet, how does the electric field change?",
      "a": "It does NOT change at all! E = σ / (2ε₀) is completely independent of distance from an infinite sheet."
    },
    "pyqKeywords": [
      "line charge",
      "plane sheet",
      "infinite",
      "shell",
      "cylindrical"
    ],
    "derivationSteps": [
      "Infinite Line Charge ($\\lambda$): Choose coaxial cylinder of radius $r$, length $l$. End caps give zero flux; curved wall gives $E(2\\pi r l) = \\lambda l/\\varepsilon_0 \\Rightarrow E = \\frac{\\lambda}{2\\pi\\varepsilon_0 r}$.",
      "Infinite Plane Sheet ($\\sigma$): Choose Gaussian pillbox piercing sheet with face area $A$. Both end faces contribute: $2EA = \\sigma A/\\varepsilon_0 \\Rightarrow E = \\frac{\\sigma}{2\\varepsilon_0}$ (independent of distance!).",
      "Two parallel oppositely charged sheets ($+\\sigma, -\\sigma$): $E = 0$ outside, $E = \\sigma/\\varepsilon_0$ between them.",
      "Thin Spherical Shell: $E_{\\text{out}} = \\frac{q}{4\\pi\\varepsilon_0 r^2}$ and $E_{\\text{in}} = 0$."
    ],
    "workedExample": {
      "problem": "An infinite line charge produces a field of $9\\times 10^4\\text{ N/C}$ at a distance of $2\\text{ cm}$. Calculate linear charge density $\\lambda$.",
      "solution": "$E = \\frac{2k\\lambda}{r} \\Rightarrow \\lambda = \\frac{Er}{2k} = \\frac{(9\\times 10^4)(0.02)}{2(9\\times 10^9)} = 10^{-7}\\text{ C/m} = 0.1\\,\\mu\\text{C/m}$.",
      "answer": "$0.1\\,\\mu\\text{C/m}$ ($10^{-7}\\text{ C/m}$)"
    },
    "examMemoryMap": [
      "Line: E = λ/(2πε₀r) ∝ 1/r",
      "Sheet: E = σ/(2ε₀) (const!)",
      "2 Opp Sheets: E_mid = σ/ε₀",
      "Shell inside: E = 0"
    ]
  },
  {
    "id": "ch1_t5_gauss_shell",
    "chapterNo": 1,
    "chapterName": "Electric Charges and Fields",
    "unitTheme": "electrostatics",
    "topicCode": "1.5",
    "title": "Gauss's Law: Uniformly Charged Thin Spherical Shell (Inside, Surface & Outside)",
    "priority": "🔥 Must-Do 5M Derivation",
    "ncertRef": "NCERT Class XII Ch 1 · Sec 1.15.3",
    "diagramType": "gauss_sphere",
    "diagramCaption": "NCERT Fig. 1.30: Concentric spherical Gaussian surfaces outside (r > R) and inside (r < R) a uniformly charged thin spherical shell.",
    "realLifeHook": "Electrostatic shielding inside a car during a lightning storm works because the electric field inside a hollow conducting shell is identically zero!",
    "intuition": "Outside a charged shell, all charge behaves as if concentrated at the centre (E ∝ 1/r²); inside the hollow cavity, zero enclosed charge means E = 0 everywhere.",
    "conceptSummary": "Applying Gauss's theorem to concentric spherical Gaussian surfaces proves that a uniformly charged thin spherical shell produces a point-charge field outside (r ≥ R) and zero electric field everywhere inside (r < R).",
    "keyPoints": [
      "<strong>Outside the Shell (r > R):</strong> Gaussian sphere encloses total charge q = σ(4πR²). Symmetry gives E(4πr²) = q/ε₀ ⇒ E = (1/4πε₀)(q/r²).",
      "<strong>On the Surface (r = R):</strong> E = (1/4πε₀)(q/R²) = σ/ε₀ (maximum field magnitude).",
      "<strong>Inside the Shell (r < R):</strong> Enclosed charge q_in = 0 ⇒ E(4πr²) = 0 ⇒ E = 0 everywhere inside.",
      "<strong>Graph of E vs r:</strong> Zero flat line from r = 0 to R, sudden jump to σ/ε₀ at r = R, then inverse-square decay E ∝ 1/r² for r > R."
    ],
    "formulas": [
      "E_out = (1/4πε₀)(q/r²) = σR²/(ε₀r²)   [r > R, N/C]",
      "E_surface = σ/ε₀   [r = R]   |   E_inside = 0   [r < R]"
    ],
    "boardTrap": "Students often write V = 0 inside a charged shell just because E = 0. Inside the shell, E = 0 so potential V is CONSTANT and equals the surface potential V = (1/4πε₀)(q/R), NOT zero!",
    "quickCheck": {
      "q": "A thin spherical shell of radius 10 cm carries +2 μC charge. What is the electric field at a point 5 cm from its centre?",
      "a": "Zero (0 N/C), because 5 cm < 10 cm lies inside the shell where q_in = 0."
    },
    "pyqKeywords": [
      "spherical shell",
      "gauss",
      "inside shell",
      "electrostatic shielding"
    ],
    "derivationSteps": [
      "For $r > R$: Concentric Gaussian sphere encloses full charge $q = 4\\pi R^2\\sigma$. $E(4\\pi r^2) = q/\\varepsilon_0 \\Rightarrow E = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r^2}$.",
      "At surface ($r = R$): $E = \\frac{q}{4\\pi\\varepsilon_0 R^2} = \\frac{\\sigma}{\\varepsilon_0}$.",
      "For $r < R$: Gaussian sphere encloses $q_{\\text{in}} = 0 \\Rightarrow E(4\\pi r^2) = 0 \\Rightarrow E = 0$ everywhere inside.",
      "Because $E = -dV/dr = 0$ inside, potential $V$ is constant inside and equal to surface potential $\\frac{q}{4\\pi\\varepsilon_0 R}$."
    ],
    "workedExample": {
      "problem": "A conducting sphere of radius $10\\text{ cm}$ has an unknown charge. If the electric field $20\\text{ cm}$ from its centre is $1.5\\times 10^3\\text{ N/C}$ radially inward, find the net charge.",
      "solution": "$q = -\\frac{E r^2}{k} = -\\frac{(1.5\\times 10^3)(0.2)^2}{9\\times 10^9} = -6.67\\times 10^{-9}\\text{ C} = -6.67\\text{ nC}$.",
      "answer": "$-6.67\\text{ nC}$"
    },
    "examMemoryMap": [
      "r < R: E = 0, V = const",
      "r = R: E = σ/ε₀ (max)",
      "r > R: E ∝ 1/r²",
      "Basis of Faraday Cage"
    ]
  },
  {
    "id": "ch2_t1_potential_equipotential",
    "chapterNo": 2,
    "chapterName": "Electrostatic Potential & Capacitance",
    "unitTheme": "electrostatics",
    "topicCode": "2.1",
    "title": "Electric Potential, Equipotential Surfaces & Dipole Potential Energy",
    "priority": "⚡ High-Yield 2027",
    "ncertRef": "NCERT Ch 2 · Sec 2.2 – 2.7",
    "diagramType": "dipole",
    "diagramCaption": "Fig. 2.1: Dipole geometry — notice equatorial plane is an equipotential surface with V = 0 everywhere.",
    "realLifeHook": "Birds perch safely on 11,000-volt bare power lines because both of their feet touch the same wire—meaning zero potential difference (ΔV = 0), so zero current flows through them!",
    "intuition": "Think of electric potential V as 'electrical height' on a topographic map, and equipotential surfaces as contour lines of equal altitude. A ball (charge) rolls downhill along the steepest slope: E = −dV/dr!",
    "conceptSummary": "Electric potential V is work done per unit positive test charge brought slowly from infinity. Since V is a scalar, finding potential of a charge system is plain algebraic addition—no vector arrows needed.",
    "keyPoints": [
      "<strong>Point Charge & Dipole Potential:</strong> For a point charge, <code>V = kq / r</code>. For a short dipole at angle θ, <code>V = (1/4πε₀) · (p cosθ / r²)</code> → Axial (θ = 0°): <code>V = kp/r²</code>; Equatorial (θ = 90°): <code>V = 0</code>!",
      "<strong>Field–Potential Relation:</strong> <code>E = −dV / dr</code>. The minus sign proves electric field always points in the direction of <strong>steepest decrease of potential</strong>.",
      "<strong>4 Golden Properties of Equipotential Surfaces:</strong> (1) Zero work to move a charge along it (<code>W = qΔV = 0</code>), (2) Always perpendicular to <code>E</code>, (3) Closer spacing = stronger field, (4) Two equipotential surfaces never intersect.",
      "<strong>Work to Rotate Dipole:</strong> Rotating a dipole from θ₁ to θ₂ requires <code>W = pE(cosθ₁ − cosθ₂)</code>; potential energy is <code>U = −pE cosθ</code>."
    ],
    "formulas": [
      "V = kq / r   |   V_dipole = (kp cosθ) / r²   |   E = −dV / dr",
      "U_system = k q₁q₂ / r₁₂   |   W_dipole = pE(cosθ₁ − cosθ₂)",
      "1 eV = 1.6 × 10⁻¹⁹ J"
    ],
    "boardTrap": "At the equatorial plane of a dipole, potential V = 0 everywhere, yet Electric Field E ≠ 0! Conversely, inside a charged spherical shell, E = 0 everywhere, yet V = kQ/R (constant, NOT zero)!",
    "quickCheck": {
      "q": "How much work is done in moving a 5 μC charge around a circle of radius 2 cm centered on a +10 μC charge?",
      "a": "Zero! The circle lies on a spherical equipotential surface around the point charge, so ΔV = 0 and W = qΔV = 0."
    },
    "pyqKeywords": [
      "potential",
      "equipotential",
      "potential energy",
      "work"
    ],
    "derivationSteps": [
      "Point charge potential: $V(r) = -\\int_\\infty^r \\frac{q}{4\\pi\\varepsilon_0 r'^2}\\,dr' = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q}{r}$ (scalar!).",
      "Electric dipole at $(r, \\theta)$: $V = \\frac{q}{4\\pi\\varepsilon_0}\\left(\\frac{1}{r_1} - \\frac{1}{r_2}\\right) \\approx \\frac{1}{4\\pi\\varepsilon_0}\\frac{p\\cos\\theta}{r^2}$.",
      "On equatorial plane ($\\theta = 90^\\circ$): $V = 0$ everywhere, even though $E \\neq 0$!",
      "Gradient relation: $E = -dV/dr$ proves $\\vec{E}$ is perpendicular to equipotential surfaces."
    ],
    "workedExample": {
      "problem": "Two charges $+5\\times 10^{-8}\\text{ C}$ and $-3\\times 10^{-8}\\text{ C}$ are $16\\text{ cm}$ apart. Find the point between them where potential is zero.",
      "solution": "$\\frac{5}{x} - \\frac{3}{16-x} = 0 \\Rightarrow 5(16-x) = 3x \\Rightarrow 8x = 80 \\Rightarrow x = 10\\text{ cm}$ from $+5\\times 10^{-8}\\text{ C}$.",
      "answer": "$10\\text{ cm}$ from the positive charge"
    },
    "examMemoryMap": [
      "V = kq/r (Scalar)",
      "V_dipole = kp cosθ / r²",
      "Equatorial plane: V = 0, E ≠ 0",
      "E = −dV/dr"
    ]
  },
  {
    "id": "ch2_t2_capacitor_dielectric",
    "chapterNo": 2,
    "chapterName": "Electrostatic Potential & Capacitance",
    "unitTheme": "electrostatics",
    "topicCode": "2.2",
    "title": "Parallel Plate Capacitor with Dielectric Slab & Energy Stored",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 2 · Sec 2.11 – 2.15",
    "diagramType": "capacitor_dielectric",
    "diagramCaption": "Fig. 2.2: Parallel plate capacitor (area A, separation d) with dielectric slab of thickness t and constant K.",
    "realLifeHook": "A camera flash and a hospital heart defibrillator both need a massive burst of energy in milliseconds—far faster than a battery can deliver. They slowly charge a capacitor, then dump all stored energy U = ½CV² in an instant!",
    "intuition": "Slipping a dielectric slab between capacitor plates is like adding tiny aligned dipoles that push back against the internal field (E = E₀/K). Lower field means lower voltage V for the same charge Q—so capacitance C = Q/V shoots up!",
    "conceptSummary": "A parallel plate capacitor stores energy in the uniform electric field between its plates. Inserting a dielectric slab of thickness t and constant K increases capacitance and alters Q, V, E, and U depending on whether the battery stays connected.",
    "keyPoints": [
      "<strong>Air Capacitor:</strong> <code>E₀ = σ/ε₀ = Q/(ε₀A)</code>, <code>V₀ = E₀d</code> ⇒ <code>C₀ = ε₀A / d</code>.",
      "<strong>With Partial Dielectric Slab (thickness t < d):</strong> Net potential <code>V = E₀(d − t) + (E₀/K)t = E₀(d − t + t/K)</code> ⇒ <code>C = ε₀A / (d − t + t/K)</code>. If slab fills full gap (t = d): <code>C = KC₀</code>; if metal slab (K = ∞): <code>C = ε₀A/(d − t)</code>.",
      "<strong>Battery Connected (V = const):</strong> Inserting full dielectric K → <code>C → KC₀</code>, <code>Q → KQ₀</code>, <code>V = const</code>, <code>E = const</code>, <code>U → KU₀</code> (energy increases!).",
      "<strong>Battery Disconnected (Q = const):</strong> Inserting full dielectric K → <code>C → KC₀</code>, <code>Q = const</code>, <code>V → V₀/K</code>, <code>E → E₀/K</code>, <code>U → U₀/K</code> (energy decreases—slab gets pulled in!)."
    ],
    "formulas": [
      "C₀ = ε₀A / d   |   C_partial = ε₀A / (d − t + t/K)   |   C_full = Kε₀A / d",
      "Energy Stored:  U = ½CV² = ½QV = Q² / (2C)",
      "Energy Density (per unit volume):  u = ½ ε₀ E²"
    ],
    "boardTrap": "The #1 CBSE Case-Study / 3M question: ALWAYS check whether the battery is CONNECTED (V constant, use U = ½CV² → increases K times) or DISCONNECTED (Q constant, use U = Q²/2C → decreases by factor K)!",
    "quickCheck": {
      "q": "A charged capacitor is disconnected from its battery and a dielectric slab (K = 4) is inserted to fill the gap. What happens to the stored energy?",
      "a": "Energy decreases to 1/4th of its initial value (U' = U₀/K), because Q stays constant and U = Q²/(2C)."
    },
    "pyqKeywords": [
      "capacitor",
      "dielectric",
      "capacitance",
      "energy stored"
    ],
    "derivationSteps": [
      "Air parallel-plate capacitor: $E_0 = \\sigma/\\varepsilon_0 = Q/(A\\varepsilon_0)$, $V_0 = E_0 d \\Rightarrow C_0 = Q/V_0 = \\frac{\\varepsilon_0 A}{d}$.",
      "Insert dielectric slab of thickness $t$ and constant $K$: field inside slab drops to $E_0/K$, so $V = E_0(d-t) + (E_0/K)t$.",
      "Hence $C = \\frac{\\varepsilon_0 A}{d - t + t/K}$; for a full slab ($t = d$), $C = K C_0$.",
      "Stored energy $U = \\frac{1}{2}CV^2 = \\frac{Q^2}{2C} = \\frac{1}{2}QV$; energy density $u_E = \\frac{1}{2}\\varepsilon_0 E^2$."
    ],
    "workedExample": {
      "problem": "A $12\\text{ pF}$ capacitor is charged by a $50\\text{ V}$ battery. Find the electrostatic energy stored. If disconnected and filled with $K = 6$, find the new energy.",
      "solution": "$U_0 = \\frac{1}{2}CV^2 = 0.5(12\\times 10^{-12})(2500) = 1.5\\times 10^{-8}\\text{ J}$. With battery disconnected, $Q$ is constant so $U = U_0/K = 1.5\\times 10^{-8}/6 = 2.5\\times 10^{-9}\\text{ J}$.",
      "answer": "$1.5\\times 10^{-8}\\text{ J}$ initially; $2.5\\times 10^{-9}\\text{ J}$ after slab insertion"
    },
    "examMemoryMap": [
      "C = ε₀A/(d − t + t/K)",
      "Battery ON ⇒ V const, U → KU₀",
      "Battery OFF ⇒ Q const, U → U₀/K",
      "u_E = ½ε₀E²"
    ]
  },
  {
    "id": "ch2_t3_equipotential_ev",
    "chapterNo": 2,
    "chapterName": "Electrostatic Potential and Capacitance",
    "unitTheme": "electrostatics",
    "topicCode": "2.3",
    "title": "Equipotential Surfaces & Relation Between Electric Field (E) and Potential (V)",
    "priority": "⚡ High-Yield 2M/3M",
    "ncertRef": "NCERT Class XII Ch 2 · Sec 2.5–2.6",
    "diagramType": "dipole",
    "diagramCaption": "NCERT Fig. 2.9–2.10: Equipotential surfaces perpendicular to electric field lines (closer spacing indicates stronger E).",
    "realLifeHook": "On a topographic map, tightly packed contour lines warn of a steep cliff—similarly, closely spaced equipotential surfaces signal a dangerously strong electric field.",
    "intuition": "Moving a charge along an equipotential surface is like walking along a flat contour trail: zero height change means zero work done, so gravity/electric force must act strictly perpendicular to the surface.",
    "conceptSummary": "An equipotential surface has the same electric potential at every point. Electric field E is always normal to equipotential surfaces and equals the negative potential gradient (E = −dV/dr).",
    "keyPoints": [
      "<strong>Zero Work Property:</strong> W = q(V_B − V_A) = 0 for moving any charge between two points on the same equipotential surface.",
      "<strong>Always Perpendicular to E:</strong> Since dW = −q E·dl = 0 along the surface, E must be perpendicular to the equipotential surface at every point.",
      "<strong>Never Intersect:</strong> Two equipotential surfaces can never cross, otherwise a single point would have two different potentials.",
      "<strong>Field–Potential Gradient:</strong> E = −dV/dr; the minus sign shows E always points in the direction of DECREASING potential, and spacing dr ∝ 1/E."
    ],
    "formulas": [
      "E = −dV / dr   [V/m = N/C]   |   ΔV = −∫ E · dr",
      "Work along equipotential: W = q ΔV = 0"
    ],
    "boardTrap": "For a point charge, concentric spherical equipotentials for equal ΔV are NOT equally spaced—they get FARTHER apart as r increases because E weakens (dr = ΔV/E ∝ r²).",
    "quickCheck": {
      "q": "If potential in a region is V(x) = 4x² volts, find the electric field at x = 2 m.",
      "a": "E = −dV/dx = −8x = −16 V/m (directed along −x axis)."
    },
    "pyqKeywords": [
      "equipotential",
      "potential gradient",
      "relation between E and V"
    ],
    "derivationSteps": [
      "Work to move test charge $q_0$ by $d\\vec{l}$: $dW = -q_0\\vec{E}\\cdot d\\vec{l} = q_0 dV$.",
      "Along an equipotential surface $dV = 0 \\Rightarrow \\vec{E}\\cdot d\\vec{l} = 0 \\Rightarrow \\vec{E} \\perp$ surface.",
      "Along the normal direction $dr$: $E = -\\frac{dV}{dr}$ (negative gradient of potential).",
      "Hence $dr = \\Delta V / E$: equipotentials are crowded in strong fields and spread out in weak fields."
    ],
    "workedExample": {
      "problem": "Equipotential surfaces of $20\\text{ V}$ and $50\\text{ V}$ are parallel planes separated by $3\\text{ cm}$. Find the magnitude and direction of the uniform electric field.",
      "solution": "$E = \\Delta V / \\Delta r = (50 - 20) / 0.03 = 1000\\text{ V/m}$, directed from the $50\\text{ V}$ plane toward the $20\\text{ V}$ plane.",
      "answer": "$1000\\text{ V/m}$ from $50\\text{ V}$ toward $20\\text{ V}$"
    },
    "examMemoryMap": [
      "W = q ΔV = 0 on equipotential",
      "E ⊥ Equipotential always",
      "Closer surfaces ⇒ Stronger E",
      "Two surfaces NEVER intersect"
    ]
  },
  {
    "id": "ch2_t4_dipole_potential_energy",
    "chapterNo": 2,
    "chapterName": "Electrostatic Potential and Capacitance",
    "unitTheme": "electrostatics",
    "topicCode": "2.4",
    "title": "Electrostatic Potential Energy of System of Charges & Dipole in External Field",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Class XII Ch 2 · Sec 2.7–2.8",
    "diagramType": "dipole_torque",
    "diagramCaption": "NCERT Fig. 1.22 / 2.13: Electric dipole in a uniform external electric field E experiencing torque τ = pE sin θ and potential energy U = −pE cos θ.",
    "realLifeHook": "Microwave ovens heat food by rapidly flipping polar water molecules (electric dipoles) in an oscillating electric field, converting rotational work W = pE(cos θ₁ − cos θ₂) into heat.",
    "intuition": "A dipole naturally wants to align with E (θ = 0°, lowest energy −pE) like a compass needle pointing North; flipping it opposite to E (θ = 180°) takes 2pE of work.",
    "conceptSummary": "Electrostatic potential energy is the external work done assembling charges from infinity without acceleration. For a dipole in a uniform field E, potential energy U = −p·E governs rotational work and equilibrium stability.",
    "keyPoints": [
      "<strong>Two Charges in External Field:</strong> U = q₁V(r₁) + q₂V(r₂) + (1/4πε₀)(q₁q₂/r₁₂) — includes external-field work plus mutual interaction energy.",
      "<strong>Work Done Rotating a Dipole:</strong> W = ∫ pE sinθ dθ = pE(cos θ₁ − cos θ₂); taking θ₁ = 90° as zero reference gives U(θ) = −pE cosθ = −p·E.",
      "<strong>Stable Equilibrium (θ = 0°):</strong> U = −pE (minimum energy, p parallel to E).",
      "<strong>Unstable Equilibrium (θ = 180°):</strong> U = +pE (maximum energy, p antiparallel to E); work from stable to unstable = 2pE."
    ],
    "formulas": [
      "U = q₁V(r₁) + q₂V(r₂) + (1/4πε₀)(q₁q₂/r₁₂)   [J]",
      "U_dipole = −p·E = −pE cosθ   |   W_rot = pE(cos θ₁ − cos θ₂)"
    ],
    "boardTrap": "Never omit the mutual interaction term (1/4πε₀)(q₁q₂/r₁₂) when computing potential energy of two charges placed in an external electric field.",
    "quickCheck": {
      "q": "How much work is required to rotate a dipole of moment p from stable equilibrium (0°) to unstable equilibrium (180°) in uniform field E?",
      "a": "W = pE(cos 0° − cos 180°) = pE(1 − (−1)) = 2pE."
    },
    "pyqKeywords": [
      "potential energy",
      "dipole",
      "external field",
      "equilibrium"
    ],
    "derivationSteps": [
      "Work bringing $q_1$ in external field: $W_1 = q_1 V(\\vec{r}_1)$. Bringing $q_2$: $W_2 = q_2 V(\\vec{r}_2) + \\frac{kq_1 q_2}{r_{12}}$.",
      "For dipole in uniform $\\vec{E}$: torque $\\tau = pE\\sin\\theta$.",
      "Rotational work: $W = \\int_{\\theta_1}^{\\theta_2} pE\\sin\\theta\\,d\\theta = pE(\\cos\\theta_1 - \\cos\\theta_2)$.",
      "Taking $\\theta_1 = 90^\\circ$ as zero reference yields $U(\\theta) = -pE\\cos\\theta = -\\vec{p}\\cdot\\vec{E}$."
    ],
    "workedExample": {
      "problem": "Find the work done in rotating a dipole ($p = 2\\times 10^{-8}\\text{ C m}$) from stable equilibrium ($0^\\circ$) to $60^\\circ$ in a uniform field $E = 10^5\\text{ N/C}$.",
      "solution": "$W = pE(\\cos 0^\\circ - \\cos 60^\\circ) = (2\\times 10^{-8})(10^5)(1 - 0.5) = 1.0\\times 10^{-3}\\text{ J}$.",
      "answer": "$1.0\\text{ mJ}$ ($10^{-3}\\text{ J}$)"
    },
    "examMemoryMap": [
      "U_dipole = −p·E",
      "Stable: θ=0° (U = −pE)",
      "Unstable: θ=180° (U = +pE)",
      "Flip 0°→180°: W = 2pE"
    ]
  },
  {
    "id": "ch3_t1_drift_resistivity",
    "chapterNo": 3,
    "chapterName": "Current Electricity",
    "unitTheme": "current",
    "topicCode": "3.1",
    "title": "Drift Velocity, Mobility, Ohm's Law & Temperature Dependence of ρ",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 3 · Sec 3.5 – 3.9",
    "diagramType": "none",
    "diagramCaption": "",
    "realLifeHook": "Wait—if electrons inside copper wires actually drift slower than a garden snail (~0.1 mm/s!), why does your room bulb turn on instantaneously when you flip the switch? Because the electric field signal races down the wire near the speed of light, nudging ALL electrons simultaneously!",
    "intuition": "Imagine a crowded corridor full of people (free electrons) bouncing randomly off pillars (lattice ions). Tilting the floor slightly (applying E) creates a slow, steady net drift downhill—and the hotter the floor shakes (higher T), the more collisions slow them down!",
    "conceptSummary": "Free electrons undergo frequent thermal collisions with positive lattice ions (average time τ). Under an electric field E, they acquire a tiny steady drift velocity v_d that directly explains Ohm's law and resistivity.",
    "keyPoints": [
      "<strong>Drift Velocity & Current:</strong> Acceleration <code>a = −eE/m</code> gives <code>v_d = (eE/m)τ</code>. Total current through area A with free-electron density n is <code>I = n e A v_d</code>.",
      "<strong>Mobility (μ):</strong> Drift velocity per unit electric field: <code>μ = |v_d| / E = eτ / m</code> (SI Unit: <code>m²·V⁻¹·s⁻¹</code>).",
      "<strong>Microscopic Resistivity:</strong> Substituting <code>E = V/l</code> into <code>I = neAv_d</code> yields <code>R = (m / ne²τ)(l/A)</code>, so resistivity <code>ρ = m / (n e² τ)</code> and vector Ohm's law <code>J = σE</code>.",
      "<strong>Temperature Effect (Metals vs Semiconductors):</strong> In <strong>metals</strong>, heating increases lattice vibrations → τ drops sharply → ρ <strong>increases</strong> (α > 0). In <strong>semiconductors</strong>, heating frees exponentially more charge carriers n → ρ <strong>decreases</strong> (α < 0). Alloys like Manganin/Constantan have tiny α → ideal for standard resistors."
    ],
    "formulas": [
      "v_d = (eE / m)τ = eVτ / (ml)   |   I = n e A v_d   |   μ = eτ / m",
      "ρ = m / (n e² τ)   |   J = σ E   |   ρ_T = ρ₀ [1 + α(T − T₀)]",
      "Electrical Power:  P = VI = I²R = V² / R"
    ],
    "boardTrap": "Students often say resistivity increases with temperature in metals 'because n decreases'. WRONG! In metals, n is practically constant—ρ rises because relaxation time τ decreases due to faster lattice vibrations.",
    "quickCheck": {
      "q": "If the length of a copper wire is doubled by stretching it uniformly, how do its resistance R and resistivity ρ change?",
      "a": "Resistance becomes 4 times (R' = n²R since area halves while length doubles), while resistivity ρ remains UNCHANGED (material property)."
    },
    "pyqKeywords": [
      "drift",
      "mobility",
      "resistivity",
      "relaxation",
      "temperature"
    ],
    "derivationSteps": [
      "Under field $\\vec{E}$, electron acceleration $\\vec{a} = -e\\vec{E}/m$. Averaging over relaxation time $\\tau$ gives $\\vec{v}_d = -(e\\vec{E}/m)\\tau$.",
      "Charge crossing area $A$ in time $\\Delta t$: $\\Delta Q = neAv_d\\Delta t \\Rightarrow I = neAv_d$ and $J = nev_d$.",
      "Substitute $v_d$: $J = \\frac{ne^2\\tau}{m}E = \\sigma E \\Rightarrow \\rho = \\frac{m}{ne^2\\tau}$.",
      "Mobility $\\mu = |v_d|/E = e\\tau/m$; metals have $\\alpha > 0$ ($\\tau \\downarrow$), semiconductors have $\\alpha < 0$ ($n \\uparrow$)."
    ],
    "workedExample": {
      "problem": "A copper wire of cross-section $1\\text{ mm}^2$ carries $1.6\\text{ A}$. If $n = 8\\times 10^{28}\\text{ m}^{-3}$, calculate electron drift speed.",
      "solution": "$v_d = \\frac{I}{neA} = \\frac{1.6}{(8\\times 10^{28})(1.6\\times 10^{-19})(10^{-6})} = 1.25\\times 10^{-4}\\text{ m/s}$.",
      "answer": "$1.25 \\times 10^{-4}\\text{ m/s}$ ($0.125\\text{ mm/s}$)"
    },
    "examMemoryMap": [
      "I = n e A v_d",
      "ρ = m / (n e² τ)",
      "μ = v_d / E = eτ/m",
      "Metals: α > 0; Semicond: α < 0"
    ]
  },
  {
    "id": "ch3_t2_kirchhoff_wheatstone",
    "chapterNo": 3,
    "chapterName": "Current Electricity",
    "unitTheme": "current",
    "topicCode": "3.2",
    "title": "Cells, Kirchhoff's Laws & Balanced Wheatstone Bridge",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 3 · Sec 3.11 – 3.14",
    "diagramType": "wheatstone",
    "diagramCaption": "Fig. 3.1: Balanced Wheatstone Bridge (P/Q = R/S when galvanometer current I_g = 0).",
    "realLifeHook": "Digital weighing scales, bridge stress sensors, and strain gauges all use a Wheatstone Bridge hidden inside—even a microscopic 0.001 Ω change in wire resistance unbalances the bridge and registers your exact weight!",
    "intuition": "Kirchhoff's two rules are just common-sense accounting: Junction Rule = 'Water flowing into a pipe junction must flow out' (Charge Conservation). Loop Rule = 'Hike any closed mountain loop and your net elevation change is zero' (Energy Conservation).",
    "conceptSummary": "Real cells have internal resistance r causing terminal voltage drop V = ε − Ir. For multi-loop networks, Kirchhoff's rules solve currents cleanly and derive the classic balanced Wheatstone Bridge condition.",
    "keyPoints": [
      "<strong>Terminal Potential Difference:</strong> While discharging, <code>V = ε − Ir</code> (so V < ε). While charging, <code>V = ε + Ir</code> (V > ε). In a V vs I graph, y-intercept = <code>ε</code> and magnitude of slope = <code>r</code>.",
      "<strong>Cells in Parallel:</strong> Equivalent EMF <code>ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂)</code> and <code>1/r_eq = 1/r₁ + 1/r₂</code>.",
      "<strong>Kirchhoff's Rules:</strong> (1) <strong>Junction Rule:</strong> <code>∑I = 0</code> (Conservation of Charge). (2) <strong>Loop Rule:</strong> <code>∑ΔV = 0</code> around any closed loop (Conservation of Energy).",
      "<strong>Balanced Wheatstone Bridge:</strong> Applying KVL to loops ABDA and BCDB with <code>I_g = 0</code> (so V_B = V_D) gives <code>I₁P = I₂R</code> and <code>I₁Q = I₂S</code>. Dividing yields the balance condition: <code>P / Q = R / S</code>."
    ],
    "formulas": [
      "V = ε − Ir   |   r = R (ε/V − 1)   |   I_max = ε / r",
      "Kirchhoff:  ∑I_junction = 0   &   ∑ΔV_loop = 0",
      "Balanced Wheatstone Bridge:  P / Q = R / S  (I_g = 0)"
    ],
    "boardTrap": "If you swap the battery and galvanometer in a balanced Wheatstone bridge, the balance condition P/Q = R/S STILL holds! And remember: changing cell EMF does NOT disturb the null point.",
    "quickCheck": {
      "q": "Which fundamental physical conservation laws underlie Kirchhoff's Junction Rule and Loop Rule respectively?",
      "a": "Junction Rule → Conservation of Electric Charge; Loop Rule → Conservation of Energy."
    },
    "pyqKeywords": [
      "kirchhoff",
      "wheatstone",
      "internal resistance",
      "emf",
      "cell"
    ],
    "derivationSteps": [
      "Kirchhoff's 1st Law (Junction): $\\sum I = 0$ (Conservation of Charge).",
      "Kirchhoff's 2nd Law (Loop): $\\sum \\Delta V = 0$ (Conservation of Energy).",
      "In Wheatstone bridge $ABCD$ at null deflection ($I_g = 0$), KVL in loop $ABDA$ gives $I_1 P = I_2 R$.",
      "KVL in loop $BCDB$ gives $I_1 Q = I_2 S$; dividing yields balanced condition $P/Q = R/S$."
    ],
    "workedExample": {
      "problem": "In a balanced Wheatstone bridge, $P = 10\\,\\Omega$, $Q = 20\\,\\Omega$, $R = 15\\,\\Omega$. Find the unknown resistance $S$.",
      "solution": "$P/Q = R/S \\Rightarrow 10/20 = 15/S \\Rightarrow S = 30\\,\\Omega$.",
      "answer": "$S = 30\\,\\Omega$"
    },
    "examMemoryMap": [
      "KCL: Charge Conservation",
      "KVL: Energy Conservation",
      "Balanced Bridge: P/Q = R/S",
      "Swap cell & G ⇒ still balanced"
    ]
  },
  {
    "id": "ch3_t3_emf_cells_grouping",
    "chapterNo": 3,
    "chapterName": "Current Electricity",
    "unitTheme": "current",
    "topicCode": "3.3",
    "title": "EMF, Terminal Potential Difference, Internal Resistance & Grouping of Cells",
    "priority": "⚡ High-Yield Numerical",
    "ncertRef": "NCERT Class XII Ch 3 · Sec 3.11–3.12",
    "diagramType": "wheatstone",
    "diagramCaption": "Circuit analysis of multi-cell DC networks: terminal voltage V = ε − Ir and equivalent EMF of cells in series and parallel.",
    "realLifeHook": "Why do car headlights dim when you crank the starter motor? The huge starter current causes a large internal drop Ir across the battery's internal resistance, lowering terminal voltage V = ε − Ir.",
    "intuition": "A real battery is an ideal voltage source ε hiding a tiny resistor r inside its casing: the more current you pull out, the more voltage gets wasted inside.",
    "conceptSummary": "EMF (ε) is open-circuit voltage (I = 0), while terminal voltage V drops by Ir during discharging. Series and parallel cell combinations follow exact equivalent-EMF and internal-resistance rules.",
    "keyPoints": [
      "<strong>Discharging vs. Charging:</strong> Discharging gives V = ε − Ir (V < ε); charging reverses internal current so V = ε + Ir (V > ε).",
      "<strong>V–I Graph of a Cell:</strong> Straight line with negative slope; y-intercept = EMF (ε), x-intercept = max current (ε/r), and |slope| = internal resistance (r).",
      "<strong>Cells in Series:</strong> ε_eq = ε₁ + ε₂ and r_eq = r₁ + r₂ (if one cell is reversed, ε_eq = |ε₁ − ε₂|, while r_eq still ADDS!).",
      "<strong>Cells in Parallel:</strong> ε_eq/r_eq = ε₁/r₁ + ε₂/r₂ and 1/r_eq = 1/r₁ + 1/r₂ ⇒ ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂)."
    ],
    "formulas": [
      "V = ε − Ir (discharging)   |   V = ε + Ir (charging)   |   r = R(ε/V − 1)",
      "Parallel Cells: ε_eq = (ε₁r₂ + ε₂r₁)/(r₁ + r₂),   r_eq = r₁r₂/(r₁ + r₂)"
    ],
    "boardTrap": "When one cell is connected with reversed polarity in series, subtract its EMF (ε₁ − ε₂) but ALWAYS add its internal resistance (r₁ + r₂).",
    "quickCheck": {
      "q": "A 12 V battery with internal resistance 0.5 Ω supplies 4 A current. What is its terminal voltage?",
      "a": "V = ε − Ir = 12 − (4)(0.5) = 10 V."
    },
    "pyqKeywords": [
      "emf",
      "internal resistance",
      "terminal potential",
      "cells in parallel",
      "cells in series"
    ],
    "derivationSteps": [
      "Discharging cell: $V = \\varepsilon - Ir$ and $I = \\varepsilon/(R+r) \\Rightarrow r = R(\\varepsilon/V - 1)$.",
      "Series cells: $\\varepsilon_{\\text{eq}} = \\varepsilon_1 + \\varepsilon_2$, $r_{\\text{eq}} = r_1 + r_2$.",
      "Parallel cells: $I = I_1 + I_2 = \\frac{\\varepsilon_1 - V}{r_1} + \\frac{\\varepsilon_2 - V}{r_2}$.",
      "Solve for $V = \\varepsilon_{\\text{eq}} - I r_{\\text{eq}}$ to obtain $\\varepsilon_{\\text{eq}} = \\frac{\\varepsilon_1 r_2 + \\varepsilon_2 r_1}{r_1 + r_2}$ and $r_{\\text{eq}} = \\frac{r_1 r_2}{r_1 + r_2}$."
    ],
    "workedExample": {
      "problem": "Two cells of EMFs $2\\text{ V}, 4\\text{ V}$ and internal resistances $1\\,\\Omega, 2\\,\\Omega$ are connected in parallel. Find equivalent EMF and internal resistance.",
      "solution": "$\\varepsilon_{\\text{eq}} = \\frac{2(2) + 4(1)}{1 + 2} = \\frac{8}{3} \\approx 2.67\\text{ V}$; $r_{\\text{eq}} = \\frac{1\\times 2}{1+2} = \\frac{2}{3}\\,\\Omega$.",
      "answer": "$\\varepsilon_{\\text{eq}} = 2.67\\text{ V}$, $r_{\\text{eq}} = 0.67\\,\\Omega$"
    },
    "examMemoryMap": [
      "Discharging: V = ε − Ir",
      "Charging: V = ε + Ir",
      "V–I Slope = −r",
      "Reversed cell: r STILL adds!"
    ]
  },
  {
    "id": "ch4_t1_biot_savart_ampere",
    "chapterNo": 4,
    "chapterName": "Moving Charges & Magnetism",
    "unitTheme": "magnetism",
    "topicCode": "4.1",
    "title": "Biot–Savart Law (Circular Loop Axis), Ampere's Law & Parallel Wires",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 4 · Sec 4.5 – 4.9",
    "diagramType": "biot_savart_loop",
    "diagramCaption": "Fig. 4.1: Magnetic field dB at axial point P due to current element Idl of a circular loop of radius R.",
    "realLifeHook": "MRI scanners in hospitals generate colossal 3-Tesla magnetic fields using supercooled circular coils carrying hundreds of amperes—designed directly from the Biot–Savart axial loop formula and Ampere's solenoid law!",
    "intuition": "Every vertical piece of dB around the ring cancels its opposite partner on the far side, leaving only the horizontal components (dB sinθ) all pushing straight along the axis like synchronized rowers!",
    "conceptSummary": "Moving charges create magnetic fields. Biot–Savart Law computes B from any current element Idl, while Ampere's Circuital Law gives instant fields for symmetric straight wires and solenoids.",
    "keyPoints": [
      "<strong>Biot–Savart Law:</strong> <code>dB = (μ₀ / 4π) · (I dl × r̂) / r²</code>. Direction is perpendicular to both <code>dl</code> and <code>r</code> (Right-Hand Screw Rule).",
      "<strong>Circular Loop Axial Derivation:</strong> Perpendicular components <code>dB cosθ</code> cancel in pairs; axial components <code>dB sinθ</code> add up (with <code>sinθ = R / √(R² + x²)</code>). Integrating <code>∮ dl = 2πR</code> gives <code>B = μ₀IR² / [2(R² + x²)³/²]</code>. At center (x = 0): <code>B = μ₀I / (2R)</code>.",
      "<strong>Ampere's Circuital Law:</strong> <code>∮ B · dl = μ₀ I_enclosed</code>. Gives infinite straight wire <code>B = μ₀I / (2πr)</code> and long solenoid interior <code>B = μ₀ n I</code> (where n = turns per unit length).",
      "<strong>Two Parallel Conductors:</strong> Force per unit length <code>f = F/l = (μ₀ I₁ I₂) / (2πd)</code>. Currents in the <strong>same direction ATTRACT</strong>; opposite currents <strong>REPEL</strong>! (This defines 1 Ampere: f = 2 × 10⁻⁷ N/m at d = 1 m.)"
    ],
    "formulas": [
      "B_axis = μ₀ N I R² / [2(R² + x²)³/²]   |   B_centre = μ₀ N I / (2R)",
      "Straight Wire:  B = μ₀ I / (2πr)   |   Solenoid:  B = μ₀ n I",
      "Parallel Wires:  F / l = μ₀ I₁ I₂ / (2πd)   [μ₀ = 4π × 10⁻⁷ T·m·A⁻¹]"
    ],
    "boardTrap": "Unlike electric charges (like charges repel), parallel currents in the SAME direction ATTRACT each other, whereas two parallel beams of electrons moving in air repel electrostatically more strongly than they attract magnetically!",
    "quickCheck": {
      "q": "A proton enters a uniform magnetic field B perpendicularly with speed v. How much work does the magnetic field do on the proton?",
      "a": "Zero! Magnetic Lorentz force F = q(v × B) is always perpendicular to velocity v, so it only curves the path (changes direction) without changing speed or kinetic energy."
    },
    "pyqKeywords": [
      "biot",
      "ampere",
      "circular loop",
      "solenoid",
      "parallel"
    ],
    "derivationSteps": [
      "Biot–Savart Law: $d\\vec{B} = \\frac{\\mu_0}{4\\pi}\\frac{I(d\\vec{l}\\times\\vec{r})}{r^3}$. For circular loop of radius $R$, $d\\vec{l}\\perp\\vec{r}$ everywhere.",
      "Resolve $d\\vec{B}$: radial components cancel in opposite pairs; axial components add with $\\cos\\phi = R/\\sqrt{R^2+x^2}$.",
      "Integrate over $2\\pi R$: $B_{\\text{axis}} = \\frac{\\mu_0 N I R^2}{2(R^2 + x^2)^{3/2}}$; at centre $x = 0$, $B_0 = \\frac{\\mu_0 N I}{2R}$.",
      "For two parallel wires: $B_1 = \\frac{\\mu_0 I_1}{2\\pi d} \\Rightarrow F/L = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$."
    ],
    "workedExample": {
      "problem": "A circular coil of $100$ turns and radius $8\\text{ cm}$ carries $0.4\\text{ A}$. Find the magnetic field at its centre.",
      "solution": "$B = \\frac{\\mu_0 N I}{2R} = \\frac{(4\\pi\\times 10^{-7})(100)(0.4)}{2(0.08)} = \\pi\\times 10^{-4}\\text{ T} \\approx 3.14\\times 10^{-4}\\text{ T}$.",
      "answer": "$3.14 \\times 10^{-4}\\text{ T}$"
    },
    "examMemoryMap": [
      "B_centre = μ₀NI/(2R)",
      "B_axis = μ₀NIR²/[2(R²+x²)³/²]",
      "μ₀/4π = 10⁻⁷ T·m/A",
      "Parallel wires ATTRACT"
    ]
  },
  {
    "id": "ch4_t2_galvanometer",
    "chapterNo": 4,
    "chapterName": "Moving Charges & Magnetism",
    "unitTheme": "magnetism",
    "topicCode": "4.2",
    "title": "Torque on Current Loop & Moving Coil Galvanometer (Conversion)",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 4 · Sec 4.10 – 4.11",
    "diagramType": "galvanometer",
    "diagramCaption": "Fig. 4.2: Moving Coil Galvanometer with concave poles & soft iron core producing radial magnetic field.",
    "realLifeHook": "Analog speedometers, studio VU audio meters, and classic laboratory multimeters all share the same clever heart: a suspended coil twisting inside a radial magnetic field so the needle angle is strictly proportional to current!",
    "intuition": "Why are the magnet poles curved like a hug around a soft iron cylinder? Because a radial field ensures the coil's plane is ALWAYS parallel to B (θ = 90°, sin 90° = 1), giving a clean linear scale I ∝ φ!",
    "conceptSummary": "A current-carrying coil in a uniform magnetic field experiences torque τ = NIAB sinθ. In a Moving Coil Galvanometer, a radial field makes torque constant (NIAB), balanced by a phosphor-bronze spring (kφ).",
    "keyPoints": [
      "<strong>Working Principle:</strong> Deflecting torque <code>τ_d = NIAB</code> (since radial field keeps plane of coil always parallel to B) balances restoring spring torque <code>τ_r = kφ</code> ⇒ <code>I = (k / NAB) φ</code>, so <code>φ ∝ I</code> (linear scale!).",
      "<strong>Role of Soft Iron Core:</strong> (1) Makes magnetic field <strong>radial</strong>, (2) Increases field strength <code>B</code> due to high permeability.",
      "<strong>Current vs Voltage Sensitivity:</strong> <code>I_s = φ/I = NAB / k</code> and <code>V_s = φ/V = NAB / (kR) = I_s / R</code>. Doubling turns N doubles I_s, but also doubles coil resistance R—so <strong>V_s remains UNCHANGED!</strong>",
      "<strong>Conversion to Ammeter & Voltmeter:</strong> <strong>Ammeter:</strong> Connect a tiny shunt resistance <code>S = I_g G / (I − I_g)</code> in <strong>PARALLEL</strong>. <strong>Voltmeter:</strong> Connect a high resistance <code>R = (V / I_g) − G</code> in <strong>SERIES</strong>."
    ],
    "formulas": [
      "τ = N I A B sinθ   |   I = (k / NAB) φ",
      "Current Sensitivity: I_s = NAB / k   |   Voltage Sensitivity: V_s = NAB / (kR)",
      "Ammeter Shunt (Parallel): S = I_g G / (I − I_g)   |   Voltmeter (Series): R = V/I_g − G"
    ],
    "boardTrap": "Super-famous CBSE 2M conceptual question: 'Does increasing current sensitivity necessarily increase voltage sensitivity?' NO! Increasing N increases both numerator (NAB) and resistance R in the same ratio, leaving V_s unchanged.",
    "quickCheck": {
      "q": "What is the resistance of an ideal ammeter and an ideal voltmeter?",
      "a": "Ideal ammeter has ZERO resistance (so it adds no drop in series); ideal voltmeter has INFINITE resistance (so it draws zero current in parallel)."
    },
    "pyqKeywords": [
      "galvanometer",
      "radial",
      "ammeter",
      "voltmeter",
      "sensitivity",
      "shunt"
    ],
    "derivationSteps": [
      "Torque on current loop: $\\tau = NIAB\\sin\\theta$. Radial magnetic field keeps $\\theta = 90^\\circ$ so $\\tau = NIAB$ always.",
      "Equate deflecting torque to spring restoring torque $k\\phi$: $NIAB = k\\phi \\Rightarrow I = (k/NAB)\\phi$.",
      "Ammeter conversion (parallel shunt $S$): $I_g G = (I - I_g)S \\Rightarrow S = \\frac{I_g G}{I - I_g}$.",
      "Voltmeter conversion (series $R$): $V = I_g(G + R) \\Rightarrow R = \\frac{V}{I_g} - G$."
    ],
    "workedExample": {
      "problem": "A galvanometer ($G = 15\\,\\Omega$, $I_g = 4\\text{ mA}$) is to be converted into an ammeter of range $0$–$6\\text{ A}$. Find the shunt resistance.",
      "solution": "$S = \\frac{I_g G}{I - I_g} = \\frac{0.004 \\times 15}{6 - 0.004} \\approx \\frac{0.06}{5.996} \\approx 0.01\\,\\Omega$ (in parallel).",
      "answer": "$S = 0.01\\,\\Omega$ connected in parallel"
    },
    "examMemoryMap": [
      "Radial B ⇒ Linear Scale",
      "S_I = NAB/k; S_V = S_I/R",
      "Ammeter: Low Shunt in Parallel",
      "Voltmeter: High R in Series"
    ]
  },
  {
    "id": "ch4_t3_ampere_solenoid",
    "chapterNo": 4,
    "chapterName": "Moving Charges and Magnetism",
    "unitTheme": "magnetism",
    "topicCode": "4.3",
    "title": "Ampere's Circuital Law: Infinitely Long Straight Wire & Straight Solenoid",
    "priority": "⚡ High-Yield 3M",
    "ncertRef": "NCERT Class XII Ch 4 · Sec 4.7–4.8",
    "diagramType": "biot_savart_loop",
    "diagramCaption": "Ampere's Circuital Law (∮ B·dl = μ₀I_enc) applied to cylindrical/solenoidal current symmetries.",
    "realLifeHook": "MRI hospital scanners are giant superconducting solenoids generating ultra-uniform 1.5–3 Tesla fields via B = μ₀nI without resistive heat loss.",
    "intuition": "Ampere's Law is the magnetic twin of Gauss's Law: walk around any closed loop and add up B along your path—the total depends ONLY on the current piercing the loop.",
    "conceptSummary": "Ampere's Circuital Law (∮ B·dl = μ₀I_enc) relates closed-loop magnetic circulation to enclosed steady current, giving rapid derivations for an infinitely long wire and a long straight solenoid.",
    "keyPoints": [
      "<strong>Ampere's Law:</strong> ∮ B·dl = μ₀I_enc (applies to steady currents with high spatial symmetry).",
      "<strong>Infinitely Long Straight Wire:</strong> Circular Amperian loop of radius r gives B(2πr) = μ₀I ⇒ B = μ₀I / (2πr).",
      "<strong>Long Straight Solenoid:</strong> Rectangular loop abcd of length h with side ab inside and cd outside (B ≈ 0) gives Bh = μ₀(nhI) ⇒ B = μ₀nI.",
      "<strong>Thick Wire Profile:</strong> Inside a wire of radius R carrying uniform current, B ∝ r (linear rise); outside (r > R), B ∝ 1/r."
    ],
    "formulas": [
      "∮ B·dl = μ₀I_enc   |   Straight Wire: B = μ₀I / (2πr)   [T]",
      "Long Solenoid: B = μ₀nI = μ₀(N/L)I   [n = turns/metre]   |   B_end = ½μ₀nI"
    ],
    "boardTrap": "In B = μ₀nI, n is turns per unit length (N/L, unit m⁻¹), NOT total turns N! Always divide total turns by solenoid length in metres.",
    "quickCheck": {
      "q": "A 0.5 m long solenoid has 500 turns and carries 2 A current. Find the magnetic field inside it.",
      "a": "n = 500/0.5 = 1000 m⁻¹; B = 4π×10⁻⁷ × 1000 × 2 = 8π×10⁻⁴ T ≈ 2.51 mT."
    },
    "pyqKeywords": [
      "ampere",
      "circuital law",
      "solenoid",
      "straight wire"
    ],
    "derivationSteps": [
      "Ampere's Law: $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0 I_{\\text{enc}}$.",
      "Long wire: concentric circle of radius $r$ gives $B(2\\pi r) = \\mu_0 I \\Rightarrow B = \\frac{\\mu_0 I}{2\\pi r}$.",
      "Solenoid: rectangular loop $abcd$ of length $h$ has $B=0$ outside and $\\vec{B}\\perp d\\vec{l}$ on sides.",
      "Hence $Bh = \\mu_0 (nhI) \\Rightarrow B = \\mu_0 n I$ inside (uniform), and $B_{\\text{end}} = \\frac{1}{2}\\mu_0 n I$."
    ],
    "workedExample": {
      "problem": "A closely wound solenoid $80\\text{ cm}$ long has $5$ layers of $400$ turns each and carries $8\\text{ A}$. Find $B$ inside at its centre.",
      "solution": "Total turns $N = 5\\times 400 = 2000$; $n = 2000/0.8 = 2500\\text{ m}^{-1}$. $B = 4\\pi\\times 10^{-7}(2500)(8) = 8\\pi\\times 10^{-3} \\approx 2.51\\times 10^{-2}\\text{ T}$.",
      "answer": "$2.51 \\times 10^{-2}\\text{ T}$"
    },
    "examMemoryMap": [
      "∮ B·dl = μ₀I_enc",
      "Wire: B = μ₀I/(2πr)",
      "Solenoid: B = μ₀nI",
      "n = N/L (turns per metre)"
    ]
  },
  {
    "id": "ch4_t4_lorentz_parallel_wires",
    "chapterNo": 4,
    "chapterName": "Moving Charges and Magnetism",
    "unitTheme": "magnetism",
    "topicCode": "4.4",
    "title": "Lorentz Force, Force Between Parallel Conductors & Definition of Ampere",
    "priority": "🔥 Must-Do 3M/5M",
    "ncertRef": "NCERT Class XII Ch 4 · Sec 4.2–4.4, 4.9",
    "diagramType": "parallel_wires",
    "diagramCaption": "NCERT Fig. 4.18: Two parallel current-carrying conductors separated by distance d experiencing mutual attractive force F/L = μ₀I₁I₂ / (2πd).",
    "realLifeHook": "Particle accelerators like CERN's LHC bend protons around a 27 km ring using q(v × B) Lorentz force—magnetic fields steer particles without changing their speed!",
    "intuition": "Magnetic force always pushes sideways (perpendicular to velocity), so it curves a charge into a circle or helix while doing zero work; parallel currents pull each other together.",
    "conceptSummary": "A charge moving in E and B fields feels Lorentz force F = q(E + v × B). Two parallel current-carrying conductors exert a mutual force per unit length F/L = μ₀I₁I₂/(2πd), defining the SI ampere.",
    "keyPoints": [
      "<strong>Circular & Helical Path:</strong> For v ⊥ B, radius r = mv/(qB) and period T = 2πm/(qB) (independent of v!). For oblique entry, helical pitch p = (v cosθ)T.",
      "<strong>Zero Magnetic Work:</strong> Since F_m ⊥ v, pure magnetic fields NEVER change a particle's speed or kinetic energy.",
      "<strong>Force Between Parallel Conductors:</strong> Wire 1 creates B₁ = μ₀I₁/(2πd) at wire 2 ⇒ F/L = μ₀I₁I₂/(2πd). Parallel currents ATTRACT; antiparallel REPEL.",
      "<strong>Definition of 1 Ampere:</strong> Steady current in two infinitely long parallel wires 1 m apart in vacuum producing a mutual force of 2×10⁻⁷ N/m."
    ],
    "formulas": [
      "F = q(E + v × B)   |   r = mv/(qB),   T = 2πm/(qB)",
      "F / L = μ₀I₁I₂ / (2πd)   [N/m]   |   Conductor Force: F = ILB sinθ"
    ],
    "boardTrap": "Parallel (same-direction) currents ATTRACT and antiparallel currents REPEL—the exact opposite of like electric charges!",
    "quickCheck": {
      "q": "If a proton enters a uniform magnetic field with double its initial speed (v ⊥ B), how do its radius r and time period T change?",
      "a": "Radius r = mv/(qB) DOUBLES, while time period T = 2πm/(qB) remains UNCHANGED."
    },
    "pyqKeywords": [
      "lorentz force",
      "parallel conductors",
      "ampere",
      "helical",
      "cyclotron"
    ],
    "derivationSteps": [
      "For $v \\perp B$, magnetic force supplies centripetal force: $qvB = mv^2/r \\Rightarrow r = \\frac{mv}{qB}$ and $T = \\frac{2\\pi m}{qB}$.",
      "For two parallel wires separated by $d$: wire 1 creates $B_1 = \\frac{\\mu_0 I_1}{2\\pi d}$ at wire 2.",
      "Force on length $L$ of wire 2: $F = I_2 L B_1 = \\frac{\\mu_0 I_1 I_2 L}{2\\pi d} \\Rightarrow \\frac{F}{L} = \\frac{\\mu_0 I_1 I_2}{2\\pi d}$.",
      "Setting $I_1 = I_2 = 1\\text{ A}, d = 1\\text{ m}$ gives $F/L = 2\\times 10^{-7}\\text{ N/m}$ (definition of 1 Ampere)."
    ],
    "workedExample": {
      "problem": "Two long parallel wires $4\\text{ cm}$ apart carry $8\\text{ A}$ and $5\\text{ A}$ in the same direction. Find the force on a $10\\text{ cm}$ section of either wire.",
      "solution": "$F = \\frac{\\mu_0 I_1 I_2 L}{2\\pi d} = \\frac{(2\\times 10^{-7})(8)(5)(0.10)}{0.04} = 2\\times 10^{-5}\\text{ N}$ (attractive).",
      "answer": "$2 \\times 10^{-5}\\text{ N}$ (attractive)"
    },
    "examMemoryMap": [
      "F_m does ZERO work",
      "T = 2πm/(qB) indep. of v",
      "F/L = μ₀I₁I₂/(2πd)",
      "1 A ⇒ 2×10⁻⁷ N/m at 1 m"
    ]
  },
  {
    "id": "ch5_t1_magnetism_materials",
    "chapterNo": 5,
    "chapterName": "Magnetism & Matter",
    "unitTheme": "magnetism",
    "topicCode": "5.1",
    "title": "Magnetic Dipole Moment & Dia-, Para-, Ferro-Magnetic Materials",
    "priority": "⚡ Conceptual 2027",
    "ncertRef": "NCERT Ch 5 · Sec 5.2 – 5.6",
    "diagramType": "magnetic_dipole",
    "diagramCaption": "Fig. 5.1: Bar magnet (S → N) at angle θ in uniform B and equivalent current loop with M = NIA.",
    "realLifeHook": "Maglev bullet trains levitate frictionlessly at 500 km/h using diamagnetic superconducting repulsion (Meissner effect), while every transformer core in your neighborhood relies on soft iron's ferromagnetic domain alignment!",
    "intuition": "Picture atomic dipoles inside materials: Diamagnets are shy (push field lines OUT), Paramagnets are mildly curious (pull lines slightly IN), and Ferromagnets are team-players in giant domains (pull lines dramatically IN!).",
    "conceptSummary": "A bar magnet and a current loop are identical magnetic dipoles (M = NIA) obeying Gauss's Law for Magnetism (∮ B·dS = 0, no monopoles). Materials classify cleanly by magnetic susceptibility χ.",
    "keyPoints": [
      "<strong>Magnetic Dipole & Gauss's Law:</strong> Dipole moment <code>M = m(2l) = NIA</code> (SI Unit: <code>A·m²</code> or <code>J·T⁻¹</code>, directed S → N). Torque <code>τ = M × B</code>, Energy <code>U = −M·B</code>. Because magnetic monopoles don't exist, field lines form closed loops and <code>∮ B · dS = 0</code>.",
      "<strong>Diamagnetic (Bi, Cu, Water, Superconductors):</strong> Weakly repelled by magnets; <code>−1 ≤ χ < 0</code>, <code>0 ≤ μ_r < 1</code>. Independent of temperature. Field lines get expelled out of specimen.",
      "<strong>Paramagnetic (Al, Na, O₂, Pt):</strong> Weakly attracted; small positive <code>χ > 0</code>, <code>μ_r > 1</code>. Obeys <strong>Curie's Law</strong>: <code>χ = C / T</code> (heating randomizes dipoles → χ drops).",
      "<strong>Ferromagnetic (Fe, Co, Ni, Alnico):</strong> Strongly attracted due to magnetic domains; <code>χ ≫ 1</code>, <code>μ_r ≫ 1</code>. Above Curie temperature <code>T_c</code>, domains break and it becomes paramagnetic."
    ],
    "formulas": [
      "M = N I A = m(2l)   [Unit: A·m² or J/T]   |   τ = M B sinθ   |   U = −M B cosθ",
      "μ_r = 1 + χ   |   Curie's Law (Para):  χ ∝ 1 / T",
      "Gauss's Law in Magnetism:  ∮ B · dS = 0   (No isolated magnetic poles)"
    ],
    "boardTrap": "When drawing magnetic field lines passing through a specimen: for DIAMAGNETIC draw lines curving AROUND/OUTSIDE it; for PARAMAGNETIC draw lines crowding slightly INSIDE it. Never draw broken/open magnetic field lines!",
    "quickCheck": {
      "q": "What happens to the magnetic susceptibility χ of a diamagnetic material vs a paramagnetic material when temperature is increased?",
      "a": "Diamagnetic χ remains independent of temperature, while paramagnetic χ decreases inversely with absolute temperature (χ ∝ 1/T)."
    },
    "pyqKeywords": [
      "diamagnetic",
      "paramagnetic",
      "ferromagnetic",
      "susceptibility",
      "magnetic dipole"
    ],
    "derivationSteps": [
      "Magnetic dipole moment of current loop: $m = NIA$ (SI: $\\text{A m}^2$); torque $\\tau = mB\\sin\\theta$; potential energy $U = -mB\\cos\\theta$.",
      "Relative permeability $\\mu_r = 1 + \\chi$, where magnetic susceptibility $\\chi = M/H$.",
      "Diamagnetic ($-1 \\le \\chi < 0$, repelled, independent of $T$, e.g., Bi, Cu, superconductor $\\chi = -1$).",
      "Paramagnetic (small $+\\chi \\propto 1/T$, Curie's Law, e.g., Al, O₂); Ferromagnetic ($\\chi \\gg 1$, domains, becomes paramagnetic above Curie temp $T_c$, e.g., Fe, Ni, Co)."
    ],
    "workedExample": {
      "problem": "A short bar magnet of magnetic moment $0.32\\text{ J/T}$ is placed in a uniform field of $0.15\\text{ T}$. Find its potential energy in stable and unstable equilibrium.",
      "solution": "Stable ($0^\\circ$): $U = -mB = -(0.32)(0.15) = -0.048\\text{ J}$. Unstable ($180^\\circ$): $U = +mB = +0.048\\text{ J}$.",
      "answer": "Stable: $-0.048\\text{ J}$; Unstable: $+0.048\\text{ J}$"
    },
    "examMemoryMap": [
      "μ_r = 1 + χ",
      "Dia: χ < 0 (indep. of T)",
      "Para: χ ∝ 1/T (Curie Law)",
      "Ferro: χ ≫ 1, T > T_c → Para"
    ]
  },
  {
    "id": "day5_ch5_t5_2_magnetic_materials",
    "chapterNo": 5,
    "chapterName": "Magnetism and Matter",
    "unitTheme": "magnetism",
    "topicCode": "5.2",
    "title": "Magnetisation, Susceptibility & Dia-, Para-, Ferro-Magnetic Materials",
    "dayBatch": 5,
    "priority": "HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 5.5–5.6",
    "diagramType": "magnetic_dipole",
    "diagramCaption": "Magnetic field lines passing through diamagnetic (expelled), paramagnetic (weakly concentrated), and ferromagnetic (strongly concentrated) specimens.",
    "realLifeHook": "MRI superconducting magnets levitate water droplets (diamagnetic), while soft iron cores inside transformers multiply magnetic flux thousands of times (ferromagnetic).",
    "intuition": "Every atom's orbiting electrons act like tiny current loops; materials differ in whether these loops oppose an applied field, align weakly with it, or lock together into giant aligned domains.",
    "conceptSummary": "Magnetisation $M$ is the net magnetic dipole moment per unit volume ($\\text{A m}^{-1}$). Inside a material, the magnetic field is $B = \\mu_0(H + M) = \\mu_0(1 + \\chi)H = \\mu_0 \\mu_r H$. Based on magnetic susceptibility $\\chi = M/H$, materials are classified into diamagnetic ($-1 \\le \\chi < 0$, temperature-independent), paramagnetic ($0 < \\chi \\ll 1$, follows Curie's law $\\chi \\propto 1/T$), and ferromagnetic ($\\chi \\gg 1$, forms magnetic domains and loses ferromagnetism above Curie temperature $T_c$).",
    "keyPoints": [
      "Magnetising field intensity $H = B_0/\\mu_0$ (SI unit: $\\text{A m}^{-1}$) depends only on free currents (e.g., $H = nI$ for a solenoid).",
      "Relative permeability $\\mu_r = 1 + \\chi$ and total permeability $\\mu = \\mu_0 \\mu_r$.",
      "Diamagnetic substances (Bi, Cu, Pb, Si, $\\text{H}_2\\text{O}$, superconductors with $\\chi = -1$) move from stronger to weaker parts of a non-uniform magnetic field.",
      "Paramagnetic substances (Al, Na, Ca, $\\text{O}_2$, $\\text{CuCl}_2$) move weakly from weaker to stronger field regions and obey Curie's Law: $M = C B_0 / T$.",
      "Ferromagnetic substances (Fe, Co, Ni, Gd, Alnico) exhibit strong domain alignment; soft iron has low retentivity/coercivity (ideal for transformer cores and electromagnets)."
    ],
    "formulas": [
      "$M = \\frac{m_{\\text{net}}}{V} \\; (\\text{A m}^{-1})$",
      "$B = \\mu_0(H + M) = \\mu_0(1 + \\chi)H = \\mu_0 \\mu_r H$",
      "$\\chi = \\frac{M}{H} \\; (\\text{dimensionless}), \\quad \\mu_r = 1 + \\chi$",
      "$\\text{Curie's Law (Paramagnetic): } \\chi = \\frac{C}{T}$"
    ],
    "boardTrap": "Students often write that diamagnetic susceptibility decreases with temperature — WRONG! Diamagnetism is an orbital induction effect and is independent of temperature, whereas paramagnetism varies inversely with absolute temperature ($\\chi \\propto 1/T$).",
    "quickCheck": {
      "q": "A specimen has magnetic susceptibility $\\chi = -0.00002$. Identify its magnetic nature and state its $\\mu_r$.",
      "a": "Diamagnetic (since $\\chi$ is small and negative); $\\mu_r = 1 + \\chi = 0.99998 < 1$."
    },
    "pyqKeywords": [
      "susceptibility",
      "diamagnetic",
      "paramagnetic",
      "ferromagnetic",
      "Curie law",
      "field lines",
      "soft iron"
    ],
    "derivationSteps": [
      "Start with net magnetic field inside a solenoid filled with material: $B = B_0 + B_m$, where $B_0 = \\mu_0 H$ and $B_m = \\mu_0 M$.",
      "Substitute $M = \\chi H$ to obtain $B = \\mu_0(H + \\chi H) = \\mu_0(1 + \\chi)H$.",
      "Compare with $B = \\mu H = \\mu_0 \\mu_r H$ to establish $\\mu_r = 1 + \\chi$.",
      "Contrast field-line behaviour: expelled in diamagnets ($\\mu_r < 1$), slightly crowded in paramagnets ($\\mu_r > 1$), strongly crowded in ferromagnets ($\\mu_r \\gg 1$)."
    ],
    "workedExample": {
      "problem": "A solenoid has a core of a material with relative permeability $400$. The windings carry a current of $2\\text{ A}$ with $1000\\text{ turns/m}$. Find $H$, $M$, and $B$.",
      "solution": "$H = nI = 1000 \\times 2 = 2000\\text{ A m}^{-1}$. Since $\\chi = \\mu_r - 1 = 399$, $M = \\chi H = 399 \\times 2000 = 7.98 \\times 10^5\\text{ A m}^{-1}$. Finally, $B = \\mu_0 \\mu_r H = (4\\pi \\times 10^{-7})(400)(2000) \\approx 1.0\\text{ T}$."
    },
    "examMemoryMap": "Dia: $\\chi < 0$, independent of $T$, repelled | Para: small $\\chi > 0$, $\\chi \\propto 1/T$ | Ferro: $\\chi \\gg 1$, domains, $T > T_c \\to$ Para."
  },
  {
    "id": "ch6_t1_faraday_lenz_inductance",
    "chapterNo": 6,
    "chapterName": "Electromagnetic Induction",
    "unitTheme": "emi_ac",
    "topicCode": "6.1",
    "title": "Faraday's Laws, Lenz's Law, Motional EMF & Mutual Inductance",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 6 · Sec 6.3 – 6.9",
    "diagramType": "faraday_lenz",
    "diagramCaption": "Fig. 6.1: Approaching North pole induces anticlockwise current (N-pole) to oppose motion (Lenz's Law).",
    "realLifeHook": "Induction cooktops boil water while the glass top stays cool, wireless phone chargers work through air, and metal detectors at airports beep—all powered by Faraday's single discovery that changing magnetic flux creates electricity!",
    "intuition": "Nature hates sudden changes in magnetic flux! Lenz's Law is like magnetic inertia: push a North pole in, the coil creates a North pole to push back; pull it away, the coil creates a South pole to hold on—so you MUST do mechanical work to get electrical energy!",
    "conceptSummary": "Whenever magnetic flux Φ_B = B·A = BA cosθ linked with a circuit changes, an EMF is induced proportional to the rate of change, in a polarity that opposes the cause (enforcing energy conservation).",
    "keyPoints": [
      "<strong>Faraday–Lenz Law:</strong> <code>ε = −N (dΦ_B / dt)</code>. Induced charge <code>Δq = N ΔΦ_B / R</code> depends ONLY on total flux change, NOT on how fast it happened!",
      "<strong>Lenz's Law & Energy Conservation:</strong> Pushing a magnet toward a coil induces a like pole that repels it; the mechanical work done against this repulsion converts directly into Joule heat (<code>I²Rt</code>). Without the minus sign, you'd get free perpetual energy!",
      "<strong>Motional EMF:</strong> A rod of length l moving at speed v perpendicular to uniform field B develops <code>ε = B l v</code>. A rod rotating at angular speed ω develops <code>ε = ½ B ω l²</code>.",
      "<strong>Self & Mutual Inductance:</strong> Self-inductance of a long solenoid: <code>L = μ₀ n² A l = μ₀ N² A / l</code> (Energy stored: <code>U_B = ½ L I²</code>). Mutual inductance of two coaxial solenoids: <code>M = μ₀ n₁ n₂ A_inner l = μ₀ N₁ N₂ A_inner / l</code>."
    ],
    "formulas": [
      "ε = −N (dΦ_B / dt)   |   Δq = N ΔΦ_B / R   |   ε_motional = B l v",
      "Self-Inductance: ε = −L (dI/dt),   L = μ₀ n² A l,   U = ½ L I²",
      "Mutual Inductance (Coaxial Solenoids):  M = μ₀ n₁ n₂ π r₁² l   (r₁ = inner radius)"
    ],
    "boardTrap": "In mutual inductance of two coaxial solenoids of DIFFERENT radii r₁ < r₂, ALWAYS use the area of the INNER (smaller) solenoid πr₁²—because magnetic flux exists only inside the inner coil's cross-section!",
    "quickCheck": {
      "q": "A metal ring is held horizontally and a bar magnet is dropped through it with its North pole downward. Is the magnet's acceleration equal to, greater than, or less than g?",
      "a": "Less than g! By Lenz's Law, the ring induces an upward-repelling N-pole while the magnet approaches and an upward-attracting N-pole as it leaves—opposing gravity throughout."
    },
    "pyqKeywords": [
      "faraday",
      "lenz",
      "mutual",
      "self inductance",
      "motional",
      "flux"
    ],
    "derivationSteps": [
      "Faraday's Law: induced EMF $\\varepsilon = -N\\frac{d\\Phi_B}{dt}$; Lenz's minus sign opposes flux change (Energy Conservation!).",
      "Motional EMF: rod of length $l$ moving at $v \\perp B$ sweeps area $lv\\,dt$, inducing $\\varepsilon = Blv$ (rotating rod: $\\varepsilon = \\frac{1}{2}B\\omega l^2$).",
      "Induced charge $q = \\frac{\\Delta\\Phi}{R}$ depends ONLY on total flux change, NOT on how fast it happens!",
      "Mutual induction: $\\varepsilon_2 = -M\\frac{dI_1}{dt}$."
    ],
    "workedExample": {
      "problem": "A $1\\text{ m}$ metallic rod rotates at $50\\text{ rad/s}$ perpendicular to a $0.4\\text{ T}$ magnetic field. Find the EMF induced between its centre and tip.",
      "solution": "$\\varepsilon = \\frac{1}{2}B\\omega l^2 = 0.5(0.4)(50)(1^2) = 10\\text{ V}$.",
      "answer": "$10\\text{ V}$"
    },
    "examMemoryMap": [
      "ε = −N dΦ/dt (Lenz = Energy)",
      "Motional: ε = Blv",
      "Rotating rod: ε = ½Bωl²",
      "Induced q = ΔΦ/R (indep. of t)"
    ]
  },
  {
    "id": "ch6_t2_self_mutual_inductance",
    "chapterNo": 6,
    "chapterName": "Electromagnetic Induction",
    "unitTheme": "emi_ac",
    "topicCode": "6.2",
    "title": "Self-Inductance of a Solenoid, Mutual Inductance of Coaxial Solenoids & Magnetic Energy",
    "priority": "🔥 Must-Do 3M/5M",
    "ncertRef": "NCERT Class XII Ch 6 · Sec 6.7",
    "diagramType": "faraday_lenz",
    "diagramCaption": "NCERT Fig. 6.13–6.14: Self-induction in a solenoid and mutual induction between two long coaxial solenoids.",
    "realLifeHook": "Wireless phone chargers (Qi pads) and induction cooktops transfer energy across thin air with zero metal contact using mutual inductance M = μ₀n₁n₂πr₁²l!",
    "intuition": "Inductance is 'electrical inertia': just as a heavy flywheel resists changes in speed, a coil resists any sudden rise or fall in current by generating a back EMF.",
    "conceptSummary": "Changing current in a coil induces a self-EMF (ε = −L dI/dt) or a mutual-EMF in a neighbouring coil (ε₂ = −M dI₁/dt), storing magnetic energy U_B = ½LI² in the field.",
    "keyPoints": [
      "<strong>Self-Inductance of Long Solenoid:</strong> Total flux NΦ = (nl)(μ₀nIA) = μ₀n²Al·I ⇒ L = μ₀n²Al = μ₀N²A/l (with core of μ_r: L = μ₀μ_r n²Al).",
      "<strong>Mutual Inductance of Coaxial Solenoids:</strong> Inner solenoid (radius r₁, n₁) inside outer (n₂, length l): M₁₂ = M₂₁ = μ₀n₁n₂(πr₁²)l (uses SMALLER area πr₁²!).",
      "<strong>Magnetic Energy Stored:</strong> Work against back EMF: U = ∫ L I dI = ½LI²; magnetic energy density u_B = B²/(2μ₀).",
      "<strong>Geometry-Only Dependence:</strong> Both L and M depend solely on coil geometry, turns, relative orientation, and core permeability—NEVER on current I."
    ],
    "formulas": [
      "ε = −L (dI/dt),   L = μ₀n²Al   [Henry, H]   |   U = ½LI²   [J]",
      "M = μ₀n₁n₂(πr₁²)l   [r₁ = inner radius]   |   u_B = B² / (2μ₀)   [J/m³]"
    ],
    "boardTrap": "In coaxial solenoids of radii r₁ < r₂, ALWAYS use the INNER solenoid's cross-sectional area (πr₁²) in M = μ₀n₁n₂πr₁²l, because flux links only the shared region!",
    "quickCheck": {
      "q": "If the number of turns per unit length of a solenoid is doubled (same length and area), how does its self-inductance L change?",
      "a": "Since L = μ₀n²Al ∝ n², L becomes 4 times larger."
    },
    "pyqKeywords": [
      "self inductance",
      "mutual inductance",
      "coaxial solenoid",
      "magnetic energy"
    ],
    "derivationSteps": [
      "Long solenoid flux linkage: $N\\Phi = (nl)(\\mu_0 n I A) = (\\mu_0 n^2 A l)I \\Rightarrow L = \\mu_0 n^2 A l$.",
      "Coaxial solenoids ($r_1 < r_2$): $N_1\\Phi_1 = (n_1 l)(\\mu_0 n_2 I_2 \\pi r_1^2) \\Rightarrow M = \\mu_0 n_1 n_2 \\pi r_1^2 l$.",
      "Work against back EMF: $dW = L I\\,dI \\Rightarrow U = \\frac{1}{2}LI^2$.",
      "Energy density in solenoid: $u_B = U/(Al) = \\frac{B^2}{2\\mu_0}$."
    ],
    "workedExample": {
      "problem": "Current in a $0.5\\text{ H}$ coil drops from $4\\text{ A}$ to $0$ in $0.1\\text{ s}$. Find the average induced EMF and initial magnetic energy stored.",
      "solution": "$|\\varepsilon| = L|\\Delta I/\\Delta t| = 0.5(4/0.1) = 20\\text{ V}$; $U = \\frac{1}{2}LI^2 = 0.5(0.5)(16) = 4\\text{ J}$.",
      "answer": "EMF $= 20\\text{ V}$, Energy $= 4\\text{ J}$"
    },
    "examMemoryMap": [
      "L = μ₀n²Al (Solenoid)",
      "M = μ₀n₁n₂πr₁²l (inner r₁!)",
      "U = ½LI²",
      "u_B = B²/(2μ₀)"
    ]
  },
  {
    "id": "day6_ch6_t6_3_ac_generator",
    "chapterNo": 6,
    "chapterName": "Electromagnetic Induction",
    "unitTheme": "emi_ac",
    "topicCode": "6.3",
    "title": "AC Generator — Principle, Construction, Working & Instantaneous EMF",
    "dayBatch": 6,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 6.8 (Fig. 6.13–6.14)",
    "diagramType": "ac_generator",
    "diagramCaption": "NCERT Fig. 6.13: Rectangular armature coil rotating in uniform magnetic field between N–S poles with slip rings R1, R2 and carbon brushes.",
    "realLifeHook": "Every hydroelectric dam, thermal power plant, and wind turbine spins giant AC generator rotors at exact synchronous speed to keep India's 50 Hz national grid alive.",
    "intuition": "Rotating a coil steadily in a uniform magnetic field makes the magnetic flux oscillate as $\\cos(\\omega t)$; its rate of change is therefore a smooth sine wave $\\sin(\\omega t)$.",
    "conceptSummary": "An AC generator converts mechanical energy into alternating electrical energy based on Faraday's law of electromagnetic induction. When a coil of $N$ turns and area $A$ rotates with constant angular velocity $\\omega$ in a uniform magnetic field $B$, the flux $\\Phi_B = NBA\\cos(\\omega t)$ changes continuously, inducing a sinusoidal EMF $\\varepsilon = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(\\omega t)$.",
    "keyPoints": [
      "Principle: Electromagnetic induction — changing magnetic flux linked with a rotating armature coil induces an alternating EMF.",
      "Essential parts: Field magnet (concave poles), Armature coil ($N$ turns, area $A$), Slip rings ($R_1, R_2$ rotating with coil), and stationary Carbon brushes ($B_1, B_2$).",
      "Flux at time $t$: $\\Phi_B(t) = NBA\\cos\\theta = NBA\\cos(\\omega t)$, where $\\theta = \\omega t$ is the angle between area vector $\\vec{A}$ and $\\vec{B}$.",
      "Induced EMF: $\\varepsilon = -\\frac{d\\Phi_B}{dt} = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(2\\pi\\nu t)$, where peak EMF $\\varepsilon_0 = NBA\\omega$.",
      "Maximum EMF occurs when the plane of the coil is parallel to $\\vec{B}$ ($\\theta = 90^\\circ, 270^\\circ$, zero flux), and zero EMF occurs when the plane is perpendicular to $\\vec{B}$ ($\\theta = 0^\\circ, 180^\\circ$, maximum flux)."
    ],
    "formulas": [
      "$\\Phi_B(t) = NBA\\cos(\\omega t) \\; (\\text{Wb})$",
      "$\\varepsilon(t) = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(2\\pi\\nu t) \\; (\\text{V})$",
      "$\\varepsilon_0 = NBA\\omega = 2\\pi\\nu NBA \\; (\\text{V})$",
      "$I(t) = \\frac{\\varepsilon(t)}{R} = I_0\\sin(\\omega t) \\; (\\text{A})$"
    ],
    "boardTrap": "Students frequently swap slip rings with split-ring commutators (which are for DC generators) or state that EMF is maximum when flux is maximum. Remember: EMF is maximum when flux is ZERO (coil plane parallel to $\\vec{B}$).",
    "quickCheck": {
      "q": "At what orientation of the armature coil is the induced EMF in an AC generator maximum, and what is the magnetic flux at that instant?",
      "a": "EMF is maximum ($\\pm NBA\\omega$) when the plane of the coil is parallel to $\\vec{B}$ ($\\theta = 90^\\circ$ or $270^\\circ$), at which instant magnetic flux $\\Phi_B = 0$."
    },
    "pyqKeywords": [
      "AC generator",
      "slip rings",
      "armature",
      "NBAw sin wt",
      "flux vs emf graph",
      "50 Hz"
    ],
    "derivationSteps": [
      "Consider a rectangular coil of $N$ turns and area $A$ rotating with uniform angular speed $\\omega$ about an axis perpendicular to uniform field $\\vec{B}$.",
      "At time $t$, angle between normal $\\hat{n}$ and $\\vec{B}$ is $\\theta = \\omega t$, so flux $\\Phi_B = NBA\\cos(\\omega t)$.",
      "Apply Faraday's law: $\\varepsilon = -\\frac{d\\Phi_B}{dt} = -NBA\\frac{d}{dt}(\\cos\\omega t) = NBA\\omega\\sin(\\omega t)$.",
      "Define peak EMF $\\varepsilon_0 = NBA\\omega = 2\\pi\\nu NBA$ and plot one full cycle showing $\\varepsilon$ at $0, T/4, T/2, 3T/4, T$."
    ],
    "workedExample": {
      "problem": "An AC generator coil of $100$ turns and area $0.1\\text{ m}^2$ rotates at $50\\text{ rps}$ in a uniform field of $0.02\\text{ T}$. Calculate the peak EMF induced.",
      "solution": "$\\varepsilon_0 = NBA(2\\pi\\nu) = 100 \\times 0.02 \\times 0.1 \\times 2\\pi \\times 50 = 20\\pi \\approx 62.83\\text{ V}$."
    },
    "examMemoryMap": "Flux $\\propto \\cos(\\omega t)$ | EMF $\\propto \\sin(\\omega t)$ | Max EMF at $\\Phi = 0$ | Slip rings = AC, Split rings = DC."
  },
  {
    "id": "ch7_t1_lcr_resonance",
    "chapterNo": 7,
    "chapterName": "Alternating Current",
    "unitTheme": "emi_ac",
    "topicCode": "7.1",
    "title": "Series LCR Circuit: Phasor Diagram, Impedance, Resonance & Power Factor",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 7 · Sec 7.6 – 7.8",
    "diagramType": "lcr_circuit",
    "diagramCaption": "Fig. 7.1: Series LCR AC circuit driven by sinusoidal source V = V₀ sin(ωt).",
    "realLifeHook": "When you tune an FM radio to 98.3 MHz, you're adjusting the capacitance C inside an LCR circuit until its resonant frequency f₀ = 1/(2π√LC) hits 98.3 MHz—amplifying that exact station while rejecting all others!",
    "intuition": "In a series LCR circuit, the inductor voltage V_L leads current by 90° while capacitor voltage V_C lags by 90°—so they pull in exact opposite directions! At resonance, V_L and V_C cancel out completely, leaving only pure resistance R.",
    "conceptSummary": "Using phasors (rotating vectors), we combine out-of-phase voltages V_R, V_L, and V_C to derive total impedance Z, phase angle φ, sharp resonance condition, and true AC power.",
    "keyPoints": [
      "<strong>Reactances & RMS Values:</strong> <code>I_rms = I₀ / √2</code>, <code>X_L = ωL = 2πfL</code> (blocks high-f AC, passes DC), <code>X_C = 1/(ωC) = 1/(2πfC)</code> (blocks DC, passes high-f AC).",
      "<strong>Impedance & Phase Angle:</strong> By phasor right-triangle: <code>V = √[V_R² + (V_L − V_C)²]</code> ⇒ <code>Z = √[R² + (X_L − X_C)²]</code> and <code>tanφ = (X_L − X_C) / R</code>.",
      "<strong>Resonance (X_L = X_C):</strong> Occurs at <code>ω₀ = 1 / √(LC)</code> or <code>f₀ = 1 / (2π√LC)</code>. Impedance is minimum (<code>Z = R</code>), current is maximum (<code>I_max = V/R</code>), phase angle <code>φ = 0</code>, and power factor <code>cosφ = 1</code>.",
      "<strong>Average Power & Wattless Current:</strong> <code>P_avg = V_rms I_rms cosφ</code>, where power factor <code>cosφ = R / Z</code>. In a pure inductor or pure capacitor, <code>φ = ±90° ⇒ cosφ = 0 ⇒ P_avg = 0</code> (wattless current!)."
    ],
    "formulas": [
      "Z = √[R² + (X_L − X_C)²]   |   tanφ = (X_L − X_C) / R",
      "Resonant Frequency:  f₀ = 1 / (2π√LC)   |   Power Factor:  cosφ = R / Z",
      "P_avg = V_rms I_rms cosφ   |   I_rms = I₀ / √2"
    ],
    "boardTrap": "Never add AC voltmeter readings across R, L, and C arithmetically! Because V_L and V_C are 180° out of phase, V_total = √[V_R² + (V_L − V_C)²] can be SMALLER than V_L or V_C individually!",
    "quickCheck": {
      "q": "In a series LCR circuit at resonance, V_L = 100 V, V_C = 100 V, and V_R = 40 V. What is the supply voltage V?",
      "a": "40 V! Because V_L and V_C are equal and opposite in phase, they cancel out (V_L − V_C = 0), so V = V_R = 40 V."
    },
    "pyqKeywords": [
      "lcr",
      "resonance",
      "impedance",
      "phasor",
      "power factor",
      "wattless"
    ],
    "derivationSteps": [
      "In series LCR, $V_L$ leads $I$ by $90^\\circ$ and $V_C$ lags $I$ by $90^\\circ$, so phasor sum gives $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$.",
      "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ and phase $\\tan\\phi = (X_L - X_C)/R$.",
      "At Resonance ($X_L = X_C$): $\\omega_0 = \\frac{1}{\\sqrt{LC}}$, $Z_{\\min} = R$, current is maximum, and power factor $\\cos\\phi = 1$.",
      "Average AC power $P = V_{\\text{rms}} I_{\\text{rms}} \\cos\\phi$; pure $L$ or $C$ draws wattless current ($\\cos 90^\\circ = 0$)."
    ],
    "workedExample": {
      "problem": "A series LCR circuit has $L = 2\\text{ H}$, $C = 32\\,\\mu\\text{F}$, $R = 10\\,\\Omega$. Find its resonant angular frequency $\\omega_0$ and quality factor $Q$.",
      "solution": "$\\omega_0 = \\frac{1}{\\sqrt{2 \\times 32\\times 10^{-6}}} = \\frac{1}{8\\times 10^{-3}} = 125\\text{ rad/s}$; $Q = \\frac{\\omega_0 L}{R} = \\frac{125 \\times 2}{10} = 25$.",
      "answer": "$\\omega_0 = 125\\text{ rad/s}$, $Q = 25$"
    },
    "examMemoryMap": [
      "Z = √[R² + (X_L − X_C)²]",
      "Resonance: f₀ = 1/(2π√LC)",
      "P = V_rms I_rms cosφ",
      "V_rms = V₀ / √2"
    ]
  },
  {
    "id": "day6_ch7_t7_1_ac_rms_pure_rlc",
    "chapterNo": 7,
    "chapterName": "Alternating Current",
    "unitTheme": "emi_ac",
    "topicCode": "7.1",
    "title": "RMS & Average Values of AC and Pure R, Pure L & Pure C Circuits with Phasors",
    "dayBatch": 6,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 7.2–7.5 (Fig. 7.2–7.11)",
    "diagramType": "lcr_circuit",
    "diagramCaption": "Phasor diagrams for pure resistive (in phase), pure inductive (current lags voltage by π/2), and pure capacitive (current leads voltage by π/2) AC circuits.",
    "realLifeHook": "When Indian household sockets say '220 V AC', that is the RMS value — the actual peak voltage swings between +311 V and −311 V fifty times every second!",
    "intuition": "Inductors oppose sudden changes in current (so current lags behind voltage by $90^\\circ$), while capacitors need current to flow first to build up voltage (so current leads voltage by $90^\\circ$).",
    "conceptSummary": "The RMS value of AC ($I_{\\text{rms}} = I_0/\\sqrt{2} \\approx 0.707 I_0$) equals the steady DC producing the same heat in a resistor over a full cycle. In a pure resistor, $V$ and $I$ are in phase. In a pure inductor ($X_L = \\omega L$), current lags voltage by $\\pi/2$ and average power is zero. In a pure capacitor ($X_C = 1/(\\omega C)$), current leads voltage by $\\pi/2$ and average power is zero.",
    "keyPoints": [
      "Mean/average value of AC over a full cycle is zero; over a positive half-cycle $I_{\\text{av}} = 2I_0/\\pi \\approx 0.637 I_0$.",
      "RMS value: $I_{\\text{rms}} = I_0/\\sqrt{2}$, $V_{\\text{rms}} = V_0/\\sqrt{2}$ (for $220\\text{ V}$ mains, $V_0 = 220\\sqrt{2} \\approx 311\\text{ V}$).",
      "Pure Resistor: $I = I_0\\sin(\\omega t)$, phase difference $\\phi = 0$, $P_{\\text{av}} = V_{\\text{rms}}I_{\\text{rms}}$.",
      "Pure Inductor: $X_L = \\omega L = 2\\pi\\nu L$ (blocks high-frequency AC, passes DC since $X_L = 0$ at $\\nu = 0$); current lags $V$ by $\\pi/2$.",
      "Pure Capacitor: $X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C}$ (blocks DC since $X_C = \\infty$ at $\\nu = 0$, passes high-frequency AC); current leads $V$ by $\\pi/2$."
    ],
    "formulas": [
      "$I_{\\text{rms}} = \\frac{I_0}{\\sqrt{2}} \\approx 0.707 I_0, \\quad I_{\\text{av (half)}} = \\frac{2I_0}{\\pi} \\approx 0.637 I_0$",
      "$X_L = \\omega L = 2\\pi\\nu L \\; (\\Omega)$",
      "$X_C = \\frac{1}{\\omega C} = \\frac{1}{2\\pi\\nu C} \\; (\\Omega)$",
      "$P_{\\text{av}} = 0 \\; (\\text{for pure } L \\text{ or pure } C)"
    ],
    "boardTrap": "Students often plug $220\\text{ V}$ as peak voltage $V_0$ instead of $V_{\\text{rms}}$, or forget that reactance $X_L$ and $X_C$ are measured in ohms ($\\Omega$) and depend on frequency $\\nu$.",
    "quickCheck": {
      "q": "Sketch the variation of $X_L$ and $X_C$ with AC frequency $\\nu$ and state which component blocks DC.",
      "a": "$X_L$ vs $\\nu$ is a straight line through the origin; $X_C$ vs $\\nu$ is a rectangular hyperbola. A capacitor blocks DC ($\\nu = 0 \\Rightarrow X_C = \\infty$)."
    },
    "pyqKeywords": [
      "RMS value",
      "phasor diagram",
      "inductive reactance",
      "capacitive reactance",
      "current lags",
      "current leads",
      "blocks DC"
    ],
    "derivationSteps": [
      "For pure $L$, apply Kirchhoff's loop rule: $v_0\\sin(\\omega t) - L\\frac{di}{dt} = 0 \\Rightarrow di = \\frac{v_0}{L}\\sin(\\omega t)\\,dt$.",
      "Integrate: $i = -\\frac{v_0}{\\omega L}\\cos(\\omega t) = \\frac{v_0}{X_L}\\sin(\\omega t - \\pi/2)$, proving current lags $V$ by $\\pi/2$.",
      "For pure $C$, $q = C v_0\\sin(\\omega t) \\Rightarrow i = \\frac{dq}{dt} = \\omega C v_0\\cos(\\omega t) = \\frac{v_0}{X_C}\\sin(\\omega t + \\pi/2)$, proving current leads $V$ by $\\pi/2$.",
      "Evaluate $P_{\\text{av}} = \\langle v_0 i_0 \\sin(\\omega t)\\cos(\\omega t) \\rangle = 0$ over a complete cycle for both pure $L$ and pure $C$."
    ],
    "workedExample": {
      "problem": "A $15\\text{ }\\mu\\text{F}$ capacitor is connected to a $220\\text{ V}, 50\\text{ Hz}$ source. Find its capacitive reactance and RMS current.",
      "solution": "$X_C = \\frac{1}{2\\pi \\times 50 \\times 15 \\times 10^{-6}} \\approx 212.2\\text{ }\\Omega$. $I_{\\text{rms}} = \\frac{220}{212.2} \\approx 1.04\\text{ A}$."
    },
    "examMemoryMap": "CIVIL mnemonic: In C, I leads V; in L, V leads I | $X_L \\propto \\nu$ (passes DC) | $X_C \\propto 1/\\nu$ (blocks DC)."
  },
  {
    "id": "ch7_t2_ac_generator",
    "chapterNo": 7,
    "chapterName": "Alternating Current",
    "unitTheme": "emi_ac",
    "topicCode": "7.2",
    "title": "AC Generator: Principle, Construction & Sinusoidal EMF Derivation",
    "priority": "⚡ 5M Classic",
    "ncertRef": "NCERT Ch 7 · Sec 7.9",
    "diagramType": "ac_generator",
    "diagramCaption": "Fig. 7.2: Rotating armature coil ABCD between N–S poles with slip rings R₁, R₂ and brushes.",
    "realLifeHook": "Nearly 100% of the electricity lighting every city on Earth—from hydroelectric dams to wind turbines and nuclear plants—is born from this exact spinning-coil AC generator spinning at 50 Hz in India!",
    "intuition": "Spin a wire loop inside a magnetic field: when the coil cuts field lines head-on (plane parallel to B, θ = 90°), flux changes fastest → peak voltage! When it faces straight through B (θ = 0°), flux is momentarily flat → zero voltage!",
    "conceptSummary": "An AC generator converts mechanical energy into alternating electrical energy using electromagnetic induction by rotating a multi-turn armature coil uniformly inside a magnetic field.",
    "keyPoints": [
      "<strong>Principle:</strong> Electromagnetic induction — rotating a coil of N turns and area A at constant angular speed ω in uniform field B continuously varies flux <code>Φ = NBA cos(ωt)</code>.",
      "<strong>4-Line Derivation:</strong> By Faraday's Law, <code>ε = −dΦ/dt = −d/dt [NBA cos(ωt)] = NBAω sin(ωt)</code>. Setting peak EMF <code>ε₀ = NBAω = NBA(2πf)</code> gives <code>ε = ε₀ sin(ωt)</code>.",
      "<strong>Role of Slip Rings & Carbon Brushes:</strong> Two hollow metallic slip rings <code>R₁, R₂</code> rotate with the coil and slide gently against stationary carbon brushes, delivering smooth alternating current without tangling wires.",
      "<strong>Cycle Milestones:</strong> <code>ωt = 0, π, 2π</code> → <code>ε = 0</code> (coil perpendicular to B); <code>ωt = π/2</code> → <code>ε = +ε₀</code>; <code>ωt = 3π/2</code> → <code>ε = −ε₀</code>."
    ],
    "formulas": [
      "Φ(t) = N B A cos(ωt)   |   ε(t) = N B A ω sin(ωt) = ε₀ sin(ωt)",
      "Peak EMF:  ε₀ = N B A ω = 2π f N B A",
      "India Grid Frequency:  f = 50 Hz  (current reverses 100 times/second)"
    ],
    "boardTrap": "Students often think induced EMF is maximum when magnetic flux Φ is maximum. Exact opposite! When Φ is maximum (cos ωt = 1), its rate of change dΦ/dt is ZERO; EMF is maximum when Φ = 0 (sin ωt = 1)!",
    "quickCheck": {
      "q": "If the rotational speed of an AC generator's armature is doubled, what happens to its peak EMF and frequency?",
      "a": "Both peak EMF (ε₀ = NBAω) and frequency (f = ω/2π) double!"
    },
    "pyqKeywords": [
      "generator",
      "slip ring",
      "armature",
      "sinusoidal"
    ],
    "derivationSteps": [
      "Rotating a coil ($N$ turns, area $A$) at angular speed $\\omega$ in uniform $B$: flux $\\Phi(t) = NBA\\cos(\\omega t)$.",
      "Apply Faraday's Law: $\\varepsilon = -\\frac{d\\Phi}{dt} = NBA\\omega\\sin(\\omega t) = \\varepsilon_0\\sin(\\omega t)$.",
      "Peak EMF $\\varepsilon_0 = NBA\\omega = 2\\pi f NBA$; RMS EMF $\\varepsilon_{\\text{rms}} = \\varepsilon_0 / \\sqrt{2}$.",
      "Slip rings + carbon brushes deliver alternating current without reversing polarity."
    ],
    "workedExample": {
      "problem": "A 100-turn coil of area $0.1\\text{ m}^2$ rotates at $50\\text{ Hz}$ in a $0.02\\text{ T}$ field. Find its peak and RMS induced EMF.",
      "solution": "$\\varepsilon_0 = NBA(2\\pi f) = 100(0.02)(0.1)(100\\pi) = 20\\pi \\approx 62.8\\text{ V}$; $\\varepsilon_{\\text{rms}} = 62.8/\\sqrt{2} \\approx 44.4\\text{ V}$.",
      "answer": "Peak $= 62.8\\text{ V}$, RMS $= 44.4\\text{ V}$"
    },
    "examMemoryMap": [
      "ε = NBAω sin(ωt)",
      "ε₀ = 2πf NBA",
      "Slip rings ⇒ AC output",
      "Mechanical → Electrical"
    ]
  },
  {
    "id": "day6_ch7_t7_2_series_lcr_resonance",
    "chapterNo": 7,
    "chapterName": "Alternating Current",
    "unitTheme": "emi_ac",
    "topicCode": "7.2",
    "title": "Series LCR AC Circuit — Phasor Derivation, Impedance, Resonance & Quality Factor",
    "dayBatch": 6,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 7.6 (Fig. 7.12–7.16)",
    "diagramType": "lcr_circuit",
    "diagramCaption": "NCERT Fig. 7.13–7.15: Series LCR phasor diagram showing VL, VC, VR, resultant V, impedance triangle, and sharp resonance curve.",
    "realLifeHook": "Tuning an FM radio to 98.3 MHz changes the variable capacitor $C$ in an LCR circuit until its resonant frequency $f_r = 1/(2\\pi\\sqrt{LC})$ locks onto 98.3 MHz and rejects all other stations!",
    "intuition": "Because $V_L$ and $V_C$ point in exact opposite directions ($180^\\circ$ apart) on the phasor diagram, at one magic frequency ($X_L = X_C$) they cancel completely — leaving only $R$ to limit the current.",
    "conceptSummary": "In a series LCR circuit driven by $v = v_m\\sin(\\omega t)$, the phasors $V_L$ ($+90^\\circ$) and $V_C$ ($-90^\\circ$) oppose each other while $V_R$ is along $I$. Thus impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ and phase angle $\\tan\\phi = (X_L - X_C)/R$. At resonance ($X_L = X_C$), $\\omega_r = 1/\\sqrt{LC}$, impedance is minimum ($Z = R$), current is maximum ($I_m = V_m/R$), and sharpness is measured by Quality Factor $Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$.",
    "keyPoints": [
      "Phasor voltage relation: $V = \\sqrt{V_R^2 + (V_L - V_C)^2}$ (NOT algebraic sum $V_R + V_L + V_C$).",
      "Impedance $Z = \\sqrt{R^2 + (X_L - X_C)^2}$ and phase angle $\\tan\\phi = \\frac{X_L - X_C}{R}$ (current lags if $X_L > X_C$, leads if $X_C > X_L$).",
      "Resonance condition: $X_L = X_C \\Rightarrow \\omega_r = \\frac{1}{\\sqrt{LC}}, \\; \\nu_r = \\frac{1}{2\\pi\\sqrt{LC}}$.",
      "At resonance: $Z_{\\min} = R$, $\\phi = 0$, $\\cos\\phi = 1$ (unity power factor), $I_{\\max} = V/R$, and $V_L = V_C$ (each can exceed source voltage $V$!).",
      "Quality Factor $Q = \\frac{\\omega_r}{2\\Delta\\omega} = \\frac{\\omega_r L}{R} = \\frac{1}{\\omega_r C R} = \\frac{1}{R}\\sqrt{\\frac{L}{C}}$; smaller $R$ gives sharper resonance."
    ],
    "formulas": [
      "$Z = \\sqrt{R^2 + (X_L - X_C)^2} \\; (\\Omega)$",
      "$\\tan\\phi = \\frac{X_L - X_C}{R}, \\quad \\cos\\phi = \\frac{R}{Z}$",
      "$\\omega_r = \\frac{1}{\\sqrt{LC}}, \\quad \\nu_r = \\frac{1}{2\\pi\\sqrt{LC}} \\; (\\text{Hz})$",
      "$Q = \\frac{1}{R}\\sqrt{\\frac{L}{C}} = \\frac{\\omega_r L}{R} \\; (\\text{dimensionless})$"
    ],
    "boardTrap": "CBSE loves asking why $V_R + V_L + V_C$ exceeds the applied source voltage $V$ — never add them algebraically! Always explain using the $180^\\circ$ phase opposition of $V_L$ and $V_C$ and $90^\\circ$ quadrature with $V_R$.",
    "quickCheck": {
      "q": "In a series LCR circuit at resonance, $V_L = 100\\text{ V}$, $V_C = 100\\text{ V}$, and $V_R = 40\\text{ V}$. What is the voltage across the LC combination and across the source?",
      "a": "Across LC combination: $|V_L - V_C| = 0\\text{ V}$. Across the source: $V = V_R = 40\\text{ V}$."
    },
    "pyqKeywords": [
      "series LCR",
      "impedance",
      "phasor derivation",
      "resonance frequency",
      "quality factor",
      "sharpness of resonance",
      "RLC voltage"
    ],
    "derivationSteps": [
      "Draw current phasor $\\vec{I}$ along $+x$-axis; draw $\\vec{V}_R$ along $\\vec{I}$, $\\vec{V}_L$ at $+90^\\circ$, and $\\vec{V}_C$ at $-90^\\circ$.",
      "Combine collinear opposite phasors $\\vec{V}_L$ and $\\vec{V}_C$ into $(\\vec{V}_L - \\vec{V}_C)$ perpendicular to $\\vec{V}_R$.",
      "Apply Pythagoras theorem: $V_m^2 = V_{Rm}^2 + (V_{Lm} - V_{Cm})^2 = I_m^2[R^2 + (X_L - X_C)^2] \\Rightarrow Z = \\sqrt{R^2 + (X_L - X_C)^2}$.",
      "Set $X_L = X_C \\Rightarrow \\omega_r L = 1/(\\omega_r C) \\Rightarrow \\omega_r = 1/\\sqrt{LC}$ and note $Z_{\\min} = R$."
    ],
    "workedExample": {
      "problem": "A series LCR circuit has $L = 2.0\\text{ H}$, $C = 32\\text{ }\\mu\\text{F}$, and $R = 10\\text{ }\\Omega$. Find the resonant angular frequency $\\omega_r$ and quality factor $Q$.",
      "solution": "$\\omega_r = \\frac{1}{\\sqrt{2.0 \\times 32 \\times 10^{-6}}} = \\frac{1}{8 \\times 10^{-3}} = 125\\text{ rad/s}$. $Q = \\frac{\\omega_r L}{R} = \\frac{125 \\times 2.0}{10} = 25$."
    },
    "examMemoryMap": "Resonance = $X_L = X_C \\Rightarrow Z = R, \\phi = 0, \\cos\\phi = 1, I = \\max$ | Sharp tuning = High $Q$ = Low $R$, High $L/C$."
  },
  {
    "id": "ch7_t3_transformer",
    "chapterNo": 7,
    "chapterName": "Alternating Current",
    "unitTheme": "emi_ac",
    "topicCode": "7.3",
    "title": "Transformer: Mutual Induction, Turns Ratio & Four Energy Losses",
    "priority": "🔥 Must-Do 2027",
    "ncertRef": "NCERT Ch 7 · Sec 7.9",
    "diagramType": "transformer",
    "diagramCaption": "Fig. 7.3: Step-up/Step-down transformer with primary (N_p) and secondary (N_s) coils on laminated soft-iron core.",
    "realLifeHook": "Why do long-distance transmission towers carry terrifying 400,000 volts instead of 220 V? Because stepping voltage UP 1,000× drops current 1,000×—slashing wasted heat I²R in cables by ONE MILLION times!",
    "intuition": "A transformer is like an electrical gearbox: it trades high voltage for low current (or vice versa) through magnetic flux inside a shared iron loop, without ever creating extra power (P_out ≤ P_in).",
    "conceptSummary": "A transformer steps AC voltage up or down using mutual induction between two coils wound on a laminated soft-iron core. It NEVER works on steady DC because constant DC creates zero flux change.",
    "keyPoints": [
      "<strong>Working & Turns Ratio:</strong> Alternating current in primary creates changing flux <code>dΦ/dt</code> linked equally to secondary: <code>V_p = −N_p(dΦ/dt)</code> and <code>V_s = −N_s(dΦ/dt)</code> ⇒ <code>V_s / V_p = N_s / N_p = k</code>.",
      "<strong>Ideal Transformer (100% efficient):</strong> <code>V_p I_p = V_s I_s ⇒ V_s / V_p = N_s / N_p = I_p / I_s</code>. Step-up: <code>N_s > N_p</code> (higher V, lower I); Step-down: <code>N_s < N_p</code> (lower V, higher I).",
      "<strong>Four Energy Losses & Remedies (Guaranteed 3M!):</strong> (1) <strong>Flux Leakage</strong> → wind coils concentrically on closed core; (2) <strong>Copper Loss (I²R)</strong> → use thick copper wire; (3) <strong>Eddy Current Loss</strong> → use <strong>laminated</strong> insulated core sheets; (4) <strong>Hysteresis Loss</strong> → use <strong>soft iron</strong> core (narrow hysteresis loop).",
      "<strong>Why NOT DC?</strong> Steady DC produces constant flux (<code>dΦ/dt = 0</code>), so secondary output is zero—and low primary resistance may burn out the coil!"
    ],
    "formulas": [
      "V_s / V_p = N_s / N_p = I_p / I_s   (Ideal Transformer)",
      "Efficiency:  η = (P_out / P_in) × 100% = (V_s I_s / V_p I_p) × 100%"
    ],
    "boardTrap": "Does a step-up transformer violate conservation of energy by raising voltage? NO! Whatever factor it multiplies voltage by, it divides current by the exact same factor—keeping power VI conserved!",
    "quickCheck": {
      "q": "Why is a transformer core made of thin insulated laminations of soft iron instead of a solid steel block?",
      "a": "Laminations break up circular paths to minimize eddy current heating, and soft iron's narrow hysteresis loop minimizes hysteresis loss."
    },
    "pyqKeywords": [
      "transformer",
      "step-up",
      "step-down",
      "eddy",
      "hysteresis"
    ],
    "derivationSteps": [
      "Mutual induction links identical flux $\\Phi$ through primary ($N_p$) and secondary ($N_s$): $\\varepsilon_p = -N_p d\\Phi/dt$, $\\varepsilon_s = -N_s d\\Phi/dt$.",
      "Dividing gives turns ratio: $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = k$ (Step-up: $N_s > N_p$; Step-down: $N_s < N_p$).",
      "For an ideal transformer ($P_{\\text{in}} = P_{\\text{out}}$): $V_p I_p = V_s I_s \\Rightarrow \\frac{I_p}{I_s} = \\frac{N_s}{N_p}$ (stepping UP voltage steps DOWN current!).",
      "Four losses: Flux leakage, Copper ($I^2R$) loss, Eddy current loss (minimized by laminated core), Hysteresis loss (minimized by soft iron)."
    ],
    "workedExample": {
      "problem": "A step-down transformer steps $2200\\text{ V}$ down to $220\\text{ V}$ with $4000$ primary turns. Find secondary turns and primary current for a $10\\text{ A}$ secondary load (ideal).",
      "solution": "$N_s = N_p(V_s/V_p) = 4000(220/2200) = 400$ turns; $I_p = I_s(V_s/V_p) = 10(0.1) = 1\\text{ A}$.",
      "answer": "$N_s = 400$ turns, $I_p = 1\\text{ A}$"
    },
    "examMemoryMap": [
      "V_s/V_p = N_s/N_p = I_p/I_s",
      "Works ONLY on AC (not DC!)",
      "Laminated core ↓ Eddy loss",
      "Soft iron ↓ Hysteresis loss"
    ]
  },
  {
    "id": "day6_ch7_t7_3_ac_power_transformer",
    "chapterNo": 7,
    "chapterName": "Alternating Current",
    "unitTheme": "emi_ac",
    "topicCode": "7.3",
    "title": "Average Power in AC Circuits, Power Factor, Wattless Current & Transformer",
    "dayBatch": 6,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 7.7 & 7.9 (Fig. 7.18–7.19)",
    "diagramType": "transformer",
    "diagramCaption": "NCERT Fig. 7.18: Step-up/Step-down laminated soft-iron core transformer with primary (Np) and secondary (Ns) windings.",
    "realLifeHook": "Power grids step electricity up to 400 kV using transformers so line current $I = P/V$ drops drastically, slashing $I^2R$ transmission heat loss across hundreds of kilometres!",
    "intuition": "Only the component of current in phase with voltage ($I\\cos\\phi$) consumes real power; the $90^\\circ$ component ($I\\sin\\phi$) merely shuttles energy back and forth with zero net wattage.",
    "conceptSummary": "The average power dissipated in an AC circuit is $P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$, where $\\cos\\phi = R/Z$ is the power factor and $I_{\\text{rms}}\\sin\\phi$ is the wattless current. A transformer uses mutual induction between primary ($N_p$) and secondary ($N_s$) coils on a laminated soft-iron core to step AC voltage up or down according to $V_s/V_p = N_s/N_p = I_p/I_s$ (ideal), with efficiency $\\eta = (V_s I_s)/(V_p I_p)$.",
    "keyPoints": [
      "Average AC power: $P = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$; maximum at resonance ($\\cos\\phi = 1$), zero for pure $L$ or $C$ ($\\phi = \\pm\\pi/2$, wattless current).",
      "Transformer principle: Mutual induction — works ONLY on AC (DC produces constant flux, so $d\\Phi/dt = 0$ and zero secondary EMF).",
      "Ideal transformer equation: $\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} = k$ (turns ratio). Step-up: $N_s > N_p \\Rightarrow V_s > V_p, I_s < I_p$.",
      "Four real transformer energy losses & remedies: (1) Flux leakage → wind coils over same core; (2) Copper ($I^2R$) loss → thick copper wire for high-current winding; (3) Eddy current loss → laminated insulated core; (4) Hysteresis loss → soft iron core with narrow hysteresis loop.",
      "Power transmission advantage: Stepping voltage up by factor $k$ reduces transmission current by $k$ and $I^2R$ line heat loss by $k^2$."
    ],
    "formulas": [
      "$P_{\\text{av}} = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi = I_{\\text{rms}}^2 R \\; (\\text{W})$",
      "$\\cos\\phi = \\frac{R}{Z}, \\quad I_{\\text{wattless}} = I_{\\text{rms}}\\sin\\phi$",
      "$\\frac{V_s}{V_p} = \\frac{N_s}{N_p} = \\frac{I_p}{I_s} \\; (\\text{ideal transformer})$",
      "$\\eta = \\frac{P_{\\text{out}}}{P_{\\text{in}}} \\times 100\\% = \\frac{V_s I_s}{V_p I_p} \\times 100\\%$"
    ],
    "boardTrap": "Students often write that a step-up transformer violates conservation of energy because voltage increases. Always clarify: it steps UP voltage while stepping DOWN current in the same ratio so power $V_p I_p = V_s I_s$ stays conserved!",
    "quickCheck": {
      "q": "Why is the core of a transformer made of laminated soft iron instead of a solid steel block?",
      "a": "Laminations reduce eddy current losses by increasing resistance to circulating currents, and soft iron minimizes hysteresis loss due to its narrow hysteresis loop."
    },
    "pyqKeywords": [
      "power factor",
      "wattless current",
      "transformer losses",
      "eddy current",
      "hysteresis",
      "laminated soft iron",
      "step up"
    ],
    "derivationSteps": [
      "For AC power: $p(t) = v_m\\sin(\\omega t) \\cdot i_m\\sin(\\omega t + \\phi) = \\frac{v_m i_m}{2}[\\cos\\phi - \\cos(2\\omega t + \\phi)]$.",
      "Average over one full cycle: $\\langle\\cos(2\\omega t + \\phi)\\rangle = 0$, giving $P = \\frac{v_m i_m}{2}\\cos\\phi = V_{\\text{rms}}I_{\\text{rms}}\\cos\\phi$.",
      "For transformer: same flux $\\phi_B$ links every turn, so $\\varepsilon_p = -N_p\\frac{d\\phi_B}{dt}$ and $\\varepsilon_s = -N_s\\frac{d\\phi_B}{dt}$.",
      "Divide to get $\\frac{V_s}{V_p} = \\frac{N_s}{N_p}$; for 100% efficiency $V_p I_p = V_s I_s \\Rightarrow \\frac{I_p}{I_s} = \\frac{N_s}{N_p}$."
    ],
    "workedExample": {
      "problem": "A transformer with $90\\%$ efficiency steps down $2200\\text{ V}$ to $220\\text{ V}$ supplying $4.5\\text{ A}$ to a load. Find the primary current.",
      "solution": "$P_{\\text{out}} = 220 \\times 4.5 = 990\\text{ W}$. $P_{\\text{in}} = \\frac{990}{0.90} = 1100\\text{ W}$. Hence $I_p = \\frac{P_{\\text{in}}}{V_p} = \\frac{1100}{2200} = 0.5\\text{ A}$."
    },
    "examMemoryMap": "4 Losses: Flux (concentric winding), Copper (thick wire), Eddy (laminations), Hysteresis (soft iron) | AC only!"
  },
  {
    "id": "ch8_t1_em_waves_spectrum",
    "chapterNo": 8,
    "chapterName": "Electromagnetic Waves",
    "unitTheme": "em_waves",
    "topicCode": "8.1",
    "title": "Displacement Current, Transverse EM Waves & Full EM Spectrum",
    "priority": "🔥 Easy 3M Score",
    "ncertRef": "NCERT Ch 8 · Sec 8.2 – 8.4",
    "diagramType": "em_wave",
    "diagramCaption": "Fig. 8.1: Transverse EM wave with E along y, B along z, propagating along x at speed c = 3 × 10⁸ m/s.",
    "realLifeHook": "Radio music, Wi-Fi, TV remotes, sunlight, airport X-rays, and cancer-treating gamma rays are ALL the exact same physical phenomenon—oscillating electric and magnetic fields differing ONLY in wavelength!",
    "intuition": "Remember the entire EM Spectrum from longest λ to shortest λ with the classic mnemonic: 'Rich Men In Vegas Use X-ray Glasses' → Radio, Micro, Infrared, Visible, UV, X-ray, Gamma!",
    "conceptSummary": "Maxwell spotted an inconsistency in Ampere's law inside a charging capacitor and added displacement current I_d = ε₀(dΦ_E/dt), predicting self-sustaining transverse EM waves moving at c = 1/√(μ₀ε₀).",
    "keyPoints": [
      "<strong>Maxwell's Displacement Current:</strong> Between charging capacitor plates, no real electrons jump the gap, yet the changing electric flux creates a magnetic field identical to conduction current: <code>I_d = ε₀ (dΦ_E / dt)</code>, with <code>I_d = I_c</code>.",
      "<strong>Key Properties of EM Waves:</strong> (1) Produced by <strong>accelerated charges</strong>, (2) Strictly <strong>transverse</strong>: <code>E ⊥ B ⊥ c</code> (direction of propagation = <code>E × B</code>), (3) <code>E</code> and <code>B</code> oscillate in same phase with <code>E₀ / B₀ = c</code>, (4) Equal average energy density in E and B fields: <code>u_E = u_B</code>.",
      "<strong>EM Spectrum Uses (Board Favourite!):</strong> <strong>Radio</strong> (TV/FM/AM) · <strong>Microwaves</strong> (Radar, ovens, satellites) · <strong>Infrared</strong> (Heat therapy, remotes, night vision) · <strong>UV</strong> (Water purifier, LASIK eye surgery, ozone absorption) · <strong>X-rays</strong> (Medical bone imaging, crystal structure) · <strong>Gamma</strong> (Cancer radiotherapy, nuclear reactions)."
    ],
    "formulas": [
      "I_d = ε₀ (dΦ_E / dt)   |   ∮ B · dl = μ₀ (I_c + ε₀ dΦ_E/dt)",
      "c = 1 / √(μ₀ε₀) = 3 × 10⁸ m/s   |   v_med = 1 / √(με) = c / n",
      "E₀ / B₀ = c   |   Momentum delivered to absorbing surface: p = U / c"
    ],
    "boardTrap": "CBSE loves asking: 'Which EM waves maintain Earth's warmth?' → Infrared (Greenhouse effect). 'Which are used in RADAR?' → Microwaves (short λ, don't bend around aircraft). 'Which sterilize surgical instruments?' → UV rays!",
    "quickCheck": {
      "q": "An EM wave travels along the +x axis and its electric field oscillates along the +y axis. Along which axis does its magnetic field oscillate?",
      "a": "Along the +z axis! Because E × B must point in the propagation direction (+x), and ĵ × k̂ = î."
    },
    "pyqKeywords": [
      "displacement",
      "electromagnetic",
      "spectrum",
      "infrared",
      "microwave",
      "x-ray"
    ],
    "derivationSteps": [
      "Maxwell added displacement current $I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt}$ to Ampere's Law so $\\oint\\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + \\varepsilon_0 d\\Phi_E/dt)$.",
      "EM waves are transverse: $\\vec{E} \\perp \\vec{B} \\perp \\vec{c}$, oscillating in phase with $E_0 / B_0 = c$.",
      "Speed in vacuum $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3\\times 10^8\\text{ m/s}$; in medium $v = c/\\sqrt{\\mu_r\\varepsilon_r}$.",
      "Spectrum (increasing frequency): Radio → Micro → IR → Visible → UV → X-rays → Gamma rays."
    ],
    "workedExample": {
      "problem": "In a plane EM wave, $E_y = 60\\sin(0.5\\times 10^3 x + 1.5\\times 10^{11} t)\\text{ V/m}$. Find the amplitude and direction of $\\vec{B}$.",
      "solution": "$B_0 = E_0/c = 60/(3\\times 10^8) = 2\\times 10^{-7}\\text{ T}$. Wave travels along $-\\hat{i}$ with $\\vec{E}$ along $+\\hat{j}$, so $\\vec{E}\\times\\vec{B} \\parallel -\\hat{i} \\Rightarrow \\vec{B}$ is along $-\\hat{k}$ ($z$-axis).",
      "answer": "$B_0 = 2\\times 10^{-7}\\text{ T}$ along $z$-axis"
    },
    "examMemoryMap": [
      "I_d = ε₀ dΦ_E/dt",
      "E₀ / B₀ = c = 1/√(μ₀ε₀)",
      "E ⊥ B ⊥ c (In Phase!)",
      "u_E = u_B (Equal Energy)"
    ]
  },
  {
    "id": "ch8_t1_displacement_em_waves",
    "chapterNo": 8,
    "chapterName": "Electromagnetic Waves",
    "unitTheme": "em_waves",
    "topicCode": "8.1",
    "title": "Displacement Current, Ampere–Maxwell Law & Plane Electromagnetic Waves",
    "dayBatch": 7,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 8.2–8.3 (Fig. 8.1–8.4)",
    "diagramType": "em_wave",
    "diagramCaption": "NCERT Fig. 8.4: Transverse plane EM wave propagating along +z with orthogonal oscillating E (along x) and B (along y) in phase.",
    "realLifeHook": "Sunlight crosses 150 million km of empty vacuum to warm Earth — and Wi-Fi/5G signals cross your room — purely because a changing $\\vec{E}$ generates $\\vec{B}$ and a changing $\\vec{B}$ regenerates $\\vec{E}$!",
    "intuition": "Between the plates of a charging capacitor, no electrons jump the gap, yet the growing electric flux acts just like a real current ($I_d = \\varepsilon_0 d\\Phi_E/dt$) to sustain the magnetic field.",
    "conceptSummary": "Maxwell resolved the inconsistency in Ampere's circuital law during capacitor charging by introducing displacement current $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$, yielding the Ampere–Maxwell law $\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0(I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt})$. Accelerated charges radiate transverse EM waves where $\\vec{E}$, $\\vec{B}$, and propagation vector $\\hat{k}$ are mutually perpendicular, oscillate in the same phase, travel at $c = 1/\\sqrt{\\mu_0\\varepsilon_0} = E_0/B_0$, and carry equal electric and magnetic energy densities.",
    "keyPoints": [
      "Displacement current $I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt}$ equals conduction current $I_c$ in the connecting wires of a charging capacitor, preserving continuity of current.",
      "Source of EM waves: Accelerated (or oscillating) electric charges; stationary or uniform-velocity charges do NOT radiate EM waves.",
      "Transverse nature: $\\vec{E} \\perp \\vec{B} \\perp \\vec{v}$, and the direction of propagation is given by $\\vec{E} \\times \\vec{B}$.",
      "Speed in vacuum: $c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = 3 \\times 10^8\\text{ m/s}$; in a medium: $v = \\frac{1}{\\sqrt{\\mu\\varepsilon}} = \\frac{c}{\\sqrt{\\mu_r\\varepsilon_r}}$.",
      "Amplitude ratio $E_0/B_0 = c$; average energy density $u_{\\text{av}} = \\frac{1}{2}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{2\\mu_0}$ (equally shared between $\\vec{E}$ and $\\vec{B}$); momentum $p = U/c$ (total absorption)."
    ],
    "formulas": [
      "$I_d = \\varepsilon_0 \\frac{d\\Phi_E}{dt} \\; (\\text{A})$",
      "$\\oint \\vec{B}\\cdot d\\vec{l} = \\mu_0\\left(I_c + \\varepsilon_0 \\frac{d\\Phi_E}{dt}\\right)$",
      "$c = \\frac{1}{\\sqrt{\\mu_0\\varepsilon_0}} = \\frac{E_0}{B_0} = \\frac{\\omega}{k} \\; (\\text{m s}^{-1})$",
      "$u_E = u_B = \\frac{1}{4}\\varepsilon_0 E_0^2 = \\frac{B_0^2}{4\\mu_0}, \\quad p = \\frac{U}{c}$"
    ],
    "boardTrap": "Students often think $\\vec{E}$ and $\\vec{B}$ in an EM wave have a $90^\\circ$ phase difference because they are geometrically perpendicular. WRONG! They are perpendicular in SPACE ($90^\\circ$) but in the EXACT SAME PHASE ($0^\\circ$) in time!",
    "quickCheck": {
      "q": "In a plane EM wave, $E_y = 60\\sin(0.5\\times 10^3 x + 1.5\\times 10^{11} t)\\text{ V/m}$. Find the direction of propagation and peak magnetic field $B_0$.",
      "a": "Since the argument has $(kx + \\omega t)$, it propagates along the $-x$ axis. $B_0 = E_0/c = 60 / (3\\times 10^8) = 2 \\times 10^{-7}\\text{ T}$ (along $-z$ so $\\vec{E}\\times\\vec{B}$ is along $-x$)."
    },
    "pyqKeywords": [
      "displacement current",
      "Ampere Maxwell law",
      "transverse EM wave",
      "E0/B0 = c",
      "energy density",
      "radiation pressure"
    ],
    "derivationSteps": [
      "For a charging parallel-plate capacitor, $E = q/(\\varepsilon_0 A) \\Rightarrow \\Phi_E = EA = q/\\varepsilon_0$.",
      "Differentiate with respect to time: $\\frac{d\\Phi_E}{dt} = \\frac{1}{\\varepsilon_0}\\frac{dq}{dt} = \\frac{I_c}{\\varepsilon_0} \\Rightarrow I_d = \\varepsilon_0\\frac{d\\Phi_E}{dt} = I_c$.",
      "Write plane wave equations $E_x = E_0\\sin(kz - \\omega t)$ and $B_y = B_0\\sin(kz - \\omega t)$ with $\\omega/k = c = E_0/B_0$.",
      "Verify $\\vec{E}\\times\\vec{B}$ points along $+\\hat{k}$ (propagation direction) and confirm $u_E = \\frac{1}{2}\\varepsilon_0 E_{\\text{rms}}^2 = \\frac{B_{\\text{rms}}^2}{2\\mu_0} = u_B$."
    ],
    "workedExample": {
      "problem": "A parallel-plate capacitor with circular plates of radius $0.1\\text{ m}$ is charged by a steady current of $0.15\\text{ A}$. Find the displacement current between the plates and the rate of change of electric field $dE/dt$.",
      "solution": "$I_d = I_c = 0.15\\text{ A}$. Since $I_d = \\varepsilon_0 A \\frac{dE}{dt}$, $\\frac{dE}{dt} = \\frac{0.15}{8.854\\times 10^{-12} \\times \\pi (0.1)^2} \\approx 5.39 \\times 10^{11}\\text{ V m}^{-1}\\text{s}^{-1}$."
    },
    "examMemoryMap": "$I_d = \\varepsilon_0 d\\Phi_E/dt$ | $\\vec{E} \\perp \\vec{B}$ in space, IN PHASE in time | Direction = $\\vec{E} \\times \\vec{B}$ | $E_0 = c B_0$."
  },
  {
    "id": "ch8_t2_em_spectrum",
    "chapterNo": 8,
    "chapterName": "Electromagnetic Waves",
    "unitTheme": "em_waves",
    "topicCode": "8.2",
    "title": "Electromagnetic Spectrum — Wavelength Ranges, Production, Detection & Uses",
    "dayBatch": 7,
    "priority": "HIGH",
    "ncertRef": "NCERT Class XII Physics Part 1, Sec 8.4 (Table 8.1)",
    "diagramType": "em_wave",
    "diagramCaption": "Complete EM spectrum ordered from longest wavelength (Radio) to shortest wavelength (Gamma rays) with frequency, source, and medical/tech uses.",
    "realLifeHook": "Your smartphone uses radio/microwaves, TV remotes use infrared, LASIK eye surgery uses UV lasers, hospitals use X-rays for fractures, and cancer therapy uses gamma rays — all are the exact same wave at different wavelengths!",
    "intuition": "All 7 bands of the EM spectrum travel at the exact same speed $c$ in vacuum; only their wavelength $\\lambda$ (and therefore frequency $\\nu = c/\\lambda$ and photon energy $h\\nu$) changes.",
    "conceptSummary": "The electromagnetic spectrum spans Radio ($>0.1\\text{ m}$), Microwaves ($0.1\\text{ m} - 1\\text{ mm}$), Infrared ($1\\text{ mm} - 700\\text{ nm}$), Visible ($700 - 400\\text{ nm}$), Ultraviolet ($400 - 1\\text{ nm}$), X-rays ($1\\text{ nm} - 10^{-3}\\text{ nm}$), and Gamma rays ($<10^{-3}\\text{ nm}$). CBSE frequently tests identification of a band from its wavelength, production mechanism, or real-world application (RADAR, greenhouse effect, LASIK, water purification, cancer radiotherapy).",
    "keyPoints": [
      "Order of increasing frequency / decreasing wavelength: Radio < Microwave < Infrared < Visible < UV < X-rays < Gamma rays (Mnemonic: 'Raging Martians Invaded Venus Using X-ray Guns').",
      "Microwaves ($0.1\\text{ m} - 1\\text{ mm}$): Produced by Klystron/Magnetron/Gunn diodes; used in RADAR aircraft navigation, speed guns, and microwave ovens (resonating with water molecules).",
      "Infrared ($1\\text{ mm} - 700\\text{ nm}$): 'Heat waves' produced by hot bodies/vibrating molecules; causes Greenhouse effect, used in remote controls, night vision, and physiotherapy.",
      "Ultraviolet ($400 - 1\\text{ nm}$): Produced by inner-shell electron transitions & special lamps; absorbed by Ozone layer; used in LASIK eye surgery and UV water purifiers (welders wear special glass goggles).",
      "X-rays (fast electrons hitting heavy metal target) diagnose bone fractures; Gamma rays (radioactive nuclear decay) destroy cancer cells in radiotherapy."
    ],
    "formulas": [
      "$c = \\nu \\lambda = 3 \\times 10^8\\text{ m s}^{-1}$",
      "$E_{\\text{photon}} = h\\nu = \\frac{hc}{\\lambda} \\; (\\text{J or eV})$",
      "$\\lambda_{\\text{visible}}: 400\\text{ nm (Violet)} \\text{ to } 700\\text{ nm (Red)}$"
    ],
    "boardTrap": "Students often confuse the production of X-rays and Gamma rays! X-rays come from high-energy electrons decelerating at a metal target (atomic/electronic), whereas Gamma rays originate strictly from the atomic NUCLEUS during radioactive decay.",
    "quickCheck": {
      "q": "Name the EM waves used in: (a) RADAR systems, (b) LASIK eye surgery, (c) keeping Earth warm (greenhouse effect), (d) radiotherapy of cancer.",
      "a": "(a) Microwaves, (b) Ultraviolet (UV) rays, (c) Infrared (IR) rays, (d) Gamma rays."
    },
    "pyqKeywords": [
      "EM spectrum",
      "RADAR",
      "LASIK",
      "greenhouse effect",
      "ozone layer",
      "klystron",
      "gamma rays",
      "wavelength range"
    ],
    "derivationSteps": [
      "Memorize the anchor visible band ($400\\text{ nm} - 700\\text{ nm}$) and step outward in powers of 10 using $c = \\nu\\lambda$.",
      "Map each band to its NCERT Table 8.1 production source (LC oscillator → Klystron → hot bodies → atomic electrons → inner-shell/target → nuclear decay).",
      "Map each band to its signature CBSE application (Radio/TV → RADAR/oven → IR remote/greenhouse → vision → LASIK/UV sterilizer → bone scan → cancer therapy)."
    ],
    "workedExample": {
      "problem": "Identify the EM wave of frequency $10^{10}\\text{ Hz}$ and calculate its wavelength in vacuum. Mention one practical use.",
      "solution": "$\\lambda = \\frac{c}{\\nu} = \\frac{3\\times 10^8}{10^{10}} = 0.03\\text{ m} = 3\\text{ cm}$. This falls in the **Microwave** band ($0.1\\text{ m} - 1\\text{ mm}$). Use: RADAR systems for aircraft navigation."
    },
    "examMemoryMap": "R-M-I-V-U-X-G (increasing $\\nu$, decreasing $\\lambda$) | Micro=RADAR, IR=Heat/Greenhouse, UV=LASIK/Ozone, X=Bones, Gamma=Nucleus/Cancer."
  },
  {
    "id": "ch9_t1_lens_maker_tir",
    "chapterNo": 9,
    "chapterName": "Ray Optics & Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.1",
    "title": "Total Internal Reflection, Spherical Refraction & Lens Maker's Formula",
    "priority": "🔥 Top Weightage",
    "ncertRef": "NCERT Ch 9 · Sec 9.4 – 9.5",
    "diagramType": "lens_maker",
    "diagramCaption": "Fig. 9.1: Lens Maker's Formula — two-surface refraction (n₁ → n₂ → n₁) with intermediate image I₁ at v₁ and final image I at v.",
    "realLifeHook": "Every time you stream HD video or message a friend overseas, laser pulses bounce trillions of times inside hair-thin glass optical fibres across ocean floors with almost zero signal loss—thanks to Total Internal Reflection!",
    "intuition": "A lens works because light bends twice (entering glass, then leaving glass). If you dunk a glass lens into a liquid with the EXACT same refractive index (n_liquid = n_glass), light stops bending—the lens turns completely invisible (f = ∞)!",
    "conceptSummary": "Refraction at curved spherical boundaries builds the Lens Maker's Formula, while light travelling from denser to rarer medium beyond the critical angle undergoes 100% lossless Total Internal Reflection (TIR).",
    "keyPoints": [
      "<strong>Total Internal Reflection (TIR):</strong> Two mandatory conditions: (1) Light must travel from <strong>denser to rarer</strong> medium, (2) Angle of incidence <code>i > i_c</code>, where <code>sin i_c = 1 / n</code>. Powers optical fibres, sparkling diamonds (i_c ≈ 24.4°), and reflecting prisms.",
      "<strong>Spherical Surface Refraction:</strong> <code>(n₂ / v) − (n₁ / u) = (n₂ − n₁) / R</code> (sign convention: distances along incident light are positive).",
      "<strong>Lens Maker's Formula Derivation:</strong> Applying spherical refraction sequentially to both surfaces of a thin lens of index n₂ in medium n₁ and adding eliminates the intermediate image, yielding <code>1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)</code>.",
      "<strong>Power & Lenses in Contact:</strong> Power <code>P = 1 / f(in m)</code> (Dioptre, D). For thin lenses in contact: <code>1/f_eq = 1/f₁ + 1/f₂</code> and <code>P_eq = P₁ + P₂</code>."
    ],
    "formulas": [
      "sin i_c = n_rarer / n_denser = 1 / n   (TIR condition: i > i_c)",
      "Lens Maker's Formula:  1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)",
      "Thin Lens:  1/v − 1/u = 1/f   |   Magnification:  m = v / u   |   P = 1/f(m)"
    ],
    "boardTrap": "If a convex glass lens (n = 1.5) is dipped in a liquid of n = 1.65 (denser than glass!), (n_g/n_l − 1) turns NEGATIVE—so the convex lens starts behaving like a DIVERGING (concave) lens!",
    "quickCheck": {
      "q": "If a biconvex lens of focal length f is cut vertically into two equal plano-convex halves, what is the focal length of each half?",
      "a": "2f! Because one surface becomes flat (R₂ = ∞), cutting (1/R₁ − 1/R₂) in half, which doubles focal length f."
    },
    "pyqKeywords": [
      "lens maker",
      "total internal",
      "refraction",
      "convex",
      "focal length"
    ],
    "derivationSteps": [
      "Refraction at first spherical surface ($R_1$): $\\frac{n_2}{v_1} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R_1}$.",
      "Refraction at second surface ($R_2$, virtual object at $v_1$): $\\frac{n_1}{v} - \\frac{n_2}{v_1} = \\frac{n_1 - n_2}{R_2}$.",
      "Add both equations to eliminate $v_1$ and set $u = \\infty \\Rightarrow v = f$: $\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.",
      "Total Internal Reflection (TIR) occurs from denser to rarer medium when $i > i_c$, where $\\sin i_c = 1/n$."
    ],
    "workedExample": {
      "problem": "A double-convex glass lens ($n = 1.5$) has radii $R_1 = +20\\text{ cm}$ and $R_2 = -20\\text{ cm}$. Find its focal length in air and in water ($n_w = 4/3$).",
      "solution": "In air: $1/f = (1.5-1)(2/20) = 1/20 \\Rightarrow f = +20\\text{ cm}$. In water: $1/f_w = (1.5/(4/3) - 1)(2/20) = (0.125)(0.1) = 1/80 \\Rightarrow f_w = +80\\text{ cm}$ ($4\\times$ larger!).",
      "answer": "$20\\text{ cm}$ in air; $80\\text{ cm}$ in water"
    },
    "examMemoryMap": [
      "1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂)",
      "sin i_c = 1/n (TIR)",
      "In water, glass lens f ↑ 4×",
      "Power P = 1/f(m) [Dioptre]"
    ]
  },
  {
    "id": "ch9_t1_mirrors_refraction_tir",
    "chapterNo": 9,
    "chapterName": "Ray Optics and Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.1",
    "title": "Reflection by Spherical Mirrors, Refraction & Total Internal Reflection (TIR)",
    "dayBatch": 7,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 2, Sec 9.2–9.4 (Fig. 9.4–9.14)",
    "diagramType": "ray_lens",
    "diagramCaption": "Spherical mirror sign convention, Snell's law refraction, and Total Internal Reflection (i > ic) in optical fibres and right-angled prisms.",
    "realLifeHook": "High-speed Jio/Airtel fibre-optic broadband carries terabits of light pulses across oceans with almost zero signal loss using repeated Total Internal Reflection!",
    "intuition": "When light tries to escape from a denser medium (glass/water) into a rarer medium (air), it bends away from the normal; beyond the critical angle $i_c$, it can no longer escape at all and reflects 100% back inside.",
    "conceptSummary": "Using Cartesian sign conventions (distances along incident light are positive), spherical mirrors obey $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ with $f = R/2$ and linear magnification $m = -v/u$. Refraction obeys Snell's law $n_1\\sin i = n_2\\sin r$. Total Internal Reflection (TIR) occurs when light travels from denser to rarer medium at $i > i_c$, where $\\sin i_c = 1/n_{21}$, powering optical fibres, sparkling diamonds, mirages, and total-reflecting prisms.",
    "keyPoints": [
      "Mirror formula: $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$ ($f < 0$ for concave, $f > 0$ for convex); magnification $m = \\frac{h'}{h} = -\\frac{v}{u}$.",
      "Snell's Law: $n_1\\sin i = n_2\\sin r$; apparent depth for normal viewing: $d_{\\text{app}} = d_{\\text{real}}/n$.",
      "Two mandatory conditions for TIR: (1) Light must travel from optically DENSER to RARER medium; (2) Angle of incidence $i > i_c$.",
      "Critical angle relation: $\\sin i_c = \\frac{n_{\\text{rarer}}}{n_{\\text{denser}}} = \\frac{1}{n}$; violet has higher $n$ so smaller $i_c$ than red.",
      "Optical fibre structure: High-index core ($n_1$) surrounded by lower-index cladding ($n_2 < n_1$) so light undergoes repeated TIR with negligible loss."
    ],
    "formulas": [
      "$\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}, \\quad f = \\frac{R}{2}, \\quad m = -\\frac{v}{u}$",
      "$n_1\\sin i = n_2\\sin r, \\quad n_{21} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2}$",
      "$\\sin i_c = \\frac{1}{n_{21}} = \\frac{n_1}{n_2} \\; (n_2 > n_1)$",
      "$\\text{Apparent depth} = \\frac{\\text{Real depth}}{n}$"
    ],
    "boardTrap": "Students frequently forget the MINUS sign in mirror magnification ($m = -v/u$ for mirrors vs. $+v/u$ for lenses) or forget to state BOTH conditions of TIR in a 2-mark board question!",
    "quickCheck": {
      "q": "The refractive index of diamond is $2.42$. Calculate its critical angle and explain why diamond sparkles brilliantly.",
      "a": "$\\sin i_c = 1/2.42 \\approx 0.413 \\Rightarrow i_c \\approx 24.4^\\circ$. Because $i_c$ is very small, suitably cut faces trap light via multiple TIRs before emerging."
    },
    "pyqKeywords": [
      "mirror formula",
      "Total Internal Reflection",
      "critical angle",
      "optical fibre",
      "core cladding",
      "apparent depth",
      "totally reflecting prism"
    ],
    "derivationSteps": [
      "For TIR, apply Snell's law at the denser-to-rarer boundary: $n_2\\sin i = n_1\\sin r$ with $n_2 > n_1$.",
      "Set $r = 90^\\circ$ at the critical incidence $i = i_c$: $n_2\\sin i_c = n_1\\sin 90^\\circ = n_1$.",
      "Obtain $\\sin i_c = n_1/n_2 = 1/n_{21}$; for any $i > i_c$, $\\sin r > 1$ is impossible, so 100% reflection occurs.",
      "For mirror formula, use similar triangles $\\Delta A'B'F \\sim \\Delta MPF$ and $\\Delta A'B'P \\sim \\Delta ABP$ with Cartesian signs to derive $\\frac{1}{v} + \\frac{1}{u} = \\frac{1}{f}$."
    ],
    "workedExample": {
      "problem": "A small bulb is placed at the bottom of a tank containing water ($n = 4/3$) to a depth of $80\\text{ cm}$. What is the area of the water surface through which light emerges?",
      "solution": "$\\sin i_c = 3/4 \\Rightarrow \\tan i_c = \\frac{3}{\\sqrt{16-9}} = \\frac{3}{\\sqrt{7}}$. Radius of circular patch $R = h\\tan i_c = 0.8 \\times \\frac{3}{\\sqrt{7}}\\text{ m}$. Area $A = \\pi R^2 = \\pi \\times \\frac{0.64 \\times 9}{7} \\approx 2.58\\text{ m}^2$."
    },
    "examMemoryMap": "Mirror: $1/v + 1/u = 1/f$, $m = -v/u$ | TIR needs: Denser→Rarer AND $i > i_c$ | Fibre: $n_{\\text{core}} > n_{\\text{cladding}}$."
  },
  {
    "id": "ch9_t2_prism_deviation",
    "chapterNo": 9,
    "chapterName": "Ray Optics & Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.2",
    "title": "Refraction Through a Glass Prism & Minimum Deviation Formula",
    "priority": "🔥 5M Derivation",
    "ncertRef": "NCERT Ch 9 · Sec 9.6",
    "diagramType": "prism",
    "diagramCaption": "Fig. 9.2: Ray PQRS passing symmetrically through prism ABC with deviation angle δ.",
    "realLifeHook": "Sunlight looks plain white, yet passing it through raindrops or a triangular prism unlocks a hidden rainbow—and astronomers use prism/grating spectrographs to discover what distant stars are made of millions of light-years away!",
    "intuition": "Plot deviation δ against incidence angle i: it forms an asymmetric U-shaped curve. Right at the very bottom of the U (minimum deviation δ_m), the ray travels strictly symmetric and parallel to the prism's base!",
    "conceptSummary": "A glass prism bends an incident ray toward its base by total deviation δ = i + e − A. At the unique minimum deviation condition (i = e, r₁ = r₂), Snell's law yields the iconic CBSE Prism Formula.",
    "keyPoints": [
      "<strong>Geometry Relations:</strong> From quadrilateral AQNR and triangle QNR: <code>r₁ + r₂ = A</code> and total deviation <code>δ = (i − r₁) + (e − r₂) = i + e − A</code>.",
      "<strong>Condition for Minimum Deviation (δ = δ_m):</strong> Ray inside the prism runs <strong>parallel to base BC</strong>, so <code>i = e</code> and <code>r₁ = r₂ = r</code>.",
      "<strong>Prism Formula Derivation:</strong> From <code>r + r = A ⇒ r = A/2</code>, and from <code>δ_m = 2i − A ⇒ i = (A + δ_m)/2</code>. Putting into Snell's law <code>n = sin i / sin r</code> gives <code>n = sin[(A + δ_m)/2] / sin(A/2)</code>.",
      "<strong>Thin Prism Approximation (small A):</strong> <code>δ = (n − 1)A</code>. Since <code>n_violet > n_red</code>, violet bends the most and red bends the least."
    ],
    "formulas": [
      "A = r₁ + r₂   |   i + e = A + δ",
      "Prism Formula:  n = sin[(A + δ_m) / 2] / sin(A / 2)",
      "Thin Prism:  δ = (n − 1)A"
    ],
    "boardTrap": "When drawing the δ vs i graph in Boards, NEVER draw a symmetric parabola! The right arm (higher i) rises more gently than the left arm (lower i), with a single unique minimum at i = e.",
    "quickCheck": {
      "q": "For an equilateral glass prism (A = 60°), if the angle of minimum deviation is 30°, what is the refractive index of the glass?",
      "a": "n = sin[(60° + 30°)/2] / sin(60°/2) = sin 45° / sin 30° = (1/√2) / (1/2) = √2 ≈ 1.414!"
    },
    "pyqKeywords": [
      "prism",
      "minimum deviation",
      "dispersion",
      "equilateral"
    ],
    "derivationSteps": [
      "From prism geometry: $r_1 + r_2 = A$ and total deviation $\\delta = (i + e) - A$.",
      "At minimum deviation ($\\delta = \\delta_m$), the ray passes symmetrically parallel to base: $i = e$ and $r_1 = r_2 = r$.",
      "Hence $r = A/2$ and $i = (A + \\delta_m)/2$.",
      "Snell's Law gives the Prism Formula: $n = \\frac{\\sin[(A + \\delta_m)/2]}{\\sin(A/2)}$ (thin prism: $\\delta \\approx (n-1)A$)."
    ],
    "workedExample": {
      "problem": "An equilateral glass prism ($A = 60^\\circ$) produces a minimum deviation of $30^\\circ$. Calculate the refractive index of the glass.",
      "solution": "$n = \\frac{\\sin[(60^\\circ + 30^\\circ)/2]}{\\sin(60^\\circ/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2} \\approx 1.414$.",
      "answer": "$n = \\sqrt{2} \\approx 1.414$"
    },
    "examMemoryMap": [
      "A = r₁ + r₂; A + δ = i + e",
      "At δ_m: i = e, r₁ = r₂ = A/2",
      "n = sin[(A+δ_m)/2]/sin(A/2)",
      "Violet deviates MORE than Red"
    ]
  },
  {
    "id": "ch9_t2_spherical_refraction_lens_maker",
    "chapterNo": 9,
    "chapterName": "Ray Optics and Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.2",
    "title": "Refraction at Spherical Surfaces, Lens Maker's Formula & Power of Thin Lenses",
    "dayBatch": 7,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 2, Sec 9.5 (Fig. 9.16–9.19)",
    "diagramType": "lens_maker",
    "diagramCaption": "NCERT Fig. 9.18: Refraction through two spherical surfaces of a biconvex lens forming intermediate image I1 and final image I.",
    "realLifeHook": "Optometrists grind eyeglass lenses to exact curvatures $R_1$ and $R_2$ using the Lens Maker's Formula — and when you swim underwater without goggles, your eye lens loses focusing power because $n_{\\text{lens}}/n_{\\text{water}}$ drops sharply!",
    "intuition": "A thin lens is simply two spherical refracting surfaces placed back-to-back: the image formed by the first surface acts as a virtual object for the second surface.",
    "conceptSummary": "Paraxial refraction at a single spherical surface separating media $n_1$ and $n_2$ obeys $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$. Applying this sequentially to both faces of a thin lens yields the Lens Maker's Formula $\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$ and thin-lens formula $\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}$. For thin lenses in contact, equivalent power $P = P_1 + P_2$ and $m = m_1 m_2$.",
    "keyPoints": [
      "Single spherical surface formula (object in $n_1$, image in $n_2$): $\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$.",
      "Lens Maker's Formula: $\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$. For an equiconvex lens in air: $R_1 = +R, R_2 = -R \\Rightarrow \\frac{1}{f} = \\frac{2(n-1)}{R}$.",
      "Immersion in liquid ($n_1$): If $n_1 < n_2$, focal length INCREASES; if $n_1 = n_2$, lens becomes invisible ($f = \\infty$); if $n_1 > n_2$, a convex lens behaves as a DIVERGING lens!",
      "Power of a lens: $P = \\frac{1}{f(\\text{in m})}$ (SI unit: Dioptre, $\\text{D} = \\text{m}^{-1}$). Converging lens has $P > 0$; diverging lens has $P < 0$.",
      "Combination of thin lenses in contact: $\\frac{1}{f_{\\text{eq}}} = \\frac{1}{f_1} + \\frac{1}{f_2}$, $P_{\\text{eq}} = P_1 + P_2$, total magnification $m = m_1 \\times m_2$."
    ],
    "formulas": [
      "$\\frac{n_2}{v} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R}$",
      "$\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$",
      "$\\frac{1}{v} - \\frac{1}{u} = \\frac{1}{f}, \\quad m = \\frac{v}{u}$",
      "$P = \\frac{1}{f(\\text{m})} = P_1 + P_2 \\; (\\text{D})$"
    ],
    "boardTrap": "When substituting radii for a biconvex lens, students often put BOTH $R_1$ and $R_2$ positive and get $1/f = 0$! Always apply Cartesian signs: for biconvex, $R_1 > 0$ and $R_2 < 0$; for biconcave, $R_1 < 0$ and $R_2 > 0$.",
    "quickCheck": {
      "q": "A glass convex lens ($n_2 = 1.5$) is immersed in carbon disulphide ($n_1 = 1.65$). Does it act as a converging or diverging lens?",
      "a": "Diverging lens, because $n_2/n_1 - 1 = (1.5/1.65) - 1 < 0$, which flips the sign of $f$ to negative."
    },
    "pyqKeywords": [
      "Lens Maker formula",
      "spherical refracting surface",
      "lens immersed in liquid",
      "power of lens",
      "lenses in contact",
      "equiconvex"
    ],
    "derivationSteps": [
      "For first surface ABC (medium $n_1 \\to n_2$, radius $R_1$), object at $u$ forms intermediate image $I_1$ at $v_1$: $\\frac{n_2}{v_1} - \\frac{n_1}{u} = \\frac{n_2 - n_1}{R_1}$.",
      "For second surface ADC (medium $n_2 \\to n_1$, radius $R_2$), $I_1$ acts as virtual object (thin lens $\\Rightarrow u_2 \\approx v_1$) forming final image $I$ at $v$: $\\frac{n_1}{v} - \\frac{n_2}{v_1} = \\frac{n_1 - n_2}{R_2}$.",
      "Add both equations so $\\frac{n_2}{v_1}$ cancels: $n_1\\left(\\frac{1}{v} - \\frac{1}{u}\\right) = (n_2 - n_1)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$.",
      "Set $u = \\infty \\Rightarrow v = f$ to obtain $\\frac{1}{f} = \\left(\\frac{n_2}{n_1} - 1\\right)\\left(\\frac{1}{R_1} - \\frac{1}{R_2}\\right)$."
    ],
    "workedExample": {
      "problem": "A biconvex lens of glass ($n = 1.5$) has radii of curvature $20\\text{ cm}$ and $30\\text{ cm}$. Find its focal length and power in air.",
      "solution": "With $R_1 = +20\\text{ cm}$ and $R_2 = -30\\text{ cm}$: $\\frac{1}{f} = (1.5 - 1)\\left(\\frac{1}{20} - \\frac{1}{-30}\\right) = 0.5 \\times \\frac{5}{60} = \\frac{1}{24}\\text{ cm}^{-1} \\Rightarrow f = +24\\text{ cm} = +0.24\\text{ m}$. Power $P = 1/0.24 = +4.17\\text{ D}$."
    },
    "examMemoryMap": "Biconvex: $R_1(+), R_2(-)$ | Liquid $n_1 > n_2$ flips nature | Cut vertically: $f \\to 2f$ | Cut horizontally: $f$ unchanged, intensity halves."
  },
  {
    "id": "ch9_t3_microscope",
    "chapterNo": 9,
    "chapterName": "Ray Optics & Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.3",
    "title": "Compound Microscope: Ray Diagram & Magnifying Power",
    "priority": "🔥 5M Ray Diagram",
    "ncertRef": "NCERT Ch 9 · Sec 9.7.2",
    "diagramType": "microscope",
    "diagramCaption": "Fig. 9.3: Compound microscope forming real inverted intermediate image A'B' and virtual magnified final image A''B''.",
    "realLifeHook": "A single magnifying glass tops out around 10× magnification before glass aberrations blur everything. Pairing two short-focus lenses in a compound microscope multiplies their magnifications (m_o × m_e), letting biologists see living cells at 1,000×!",
    "intuition": "Two-stage teamwork: First, the tiny Objective lens acts like a mini-projector making a real, enlarged intermediate image. Then the Eyepiece acts like a simple magnifying glass zooming in on that intermediate image!",
    "conceptSummary": "A compound microscope uses two convex lenses—an objective of very small focal length f_o and small aperture, and an eyepiece of slightly larger focal length f_e—to achieve high angular magnification.",
    "keyPoints": [
      "<strong>Image Formation Stages:</strong> Object AB is placed just beyond <code>F_o</code> of objective → produces a real, inverted, magnified image <code>A'B'</code>. This falls within the focus <code>F_e</code> of eyepiece → eyepiece forms a final virtual, highly magnified image <code>A''B''</code>.",
      "<strong>Case 1 — Final Image at Near Point (D = 25 cm):</strong> Total magnification <code>M = m_o × m_e = (v_o / u_o)(1 + D / f_e) ≈ (L / f_o)(1 + D / f_e)</code>.",
      "<strong>Case 2 — Final Image at Infinity (Relaxed Eye):</strong> Intermediate image sits exactly at <code>F_e</code>, giving <code>M = (L / f_o)(D / f_e)</code>.",
      "<strong>Design Rule for High M:</strong> Both <code>f_o</code> and <code>f_e</code> must be <strong>small</strong> (with <code>f_o < f_e</code>)."
    ],
    "formulas": [
      "Near Point (D = 25 cm):  M = (v_o / u_o)(1 + D/f_e) ≈ (L / f_o)(1 + D / f_e)",
      "Normal Adjustment (∞):  M = (L / f_o)(D / f_e)",
      "Tube Length (L): Distance between second focus of objective and first focus of eyepiece"
    ],
    "boardTrap": "In ray diagrams, ALWAYS draw arrowheads on every light ray and show the virtual back-extensions as DASHED lines! Missing ray arrows easily cost 1 full mark in CBSE board checking.",
    "quickCheck": {
      "q": "To maximize the magnifying power of a compound microscope, should focal lengths f_o and f_e be large or small?",
      "a": "Both f_o and f_e should be SMALL (since M ∝ 1 / (f_o f_e)), with f_o slightly smaller than f_e."
    },
    "pyqKeywords": [
      "microscope",
      "compound",
      "objective",
      "eyepiece"
    ],
    "derivationSteps": [
      "Objective (short $f_o$) forms a real, inverted, magnified image $A'B'$ near eyepiece focus: $m_o = v_o/u_o \\approx L/f_o$.",
      "Eyepiece acts as a simple magnifier: $m_e = 1 + D/f_e$ (near point $D = 25\\text{ cm}$) or $m_e = D/f_e$ (relaxed eye at $\\infty$).",
      "Total magnifying power $M = m_o \\times m_e = \\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$.",
      "Both $f_o$ and $f_e$ must be SMALL for high magnification."
    ],
    "workedExample": {
      "problem": "A compound microscope has $f_o = 2\\text{ cm}$, $f_e = 5\\text{ cm}$, and tube length $L = 20\\text{ cm}$. Find its magnifying power for a relaxed eye ($D = 25\\text{ cm}$).",
      "solution": "$M = \\frac{L}{f_o}\\frac{D}{f_e} = \\frac{20}{2} \\times \\frac{25}{5} = 10 \\times 5 = 50$.",
      "answer": "$M = 50$"
    },
    "examMemoryMap": [
      "M_near = (L/f_o)(1 + D/f_e)",
      "M_∞ = (L/f_o)(D/f_e)",
      "Both f_o & f_e are SMALL",
      "Final image: Virtual & Inverted"
    ]
  },
  {
    "id": "ch9_t3_prism_optical_instruments",
    "chapterNo": 9,
    "chapterName": "Ray Optics and Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.3",
    "title": "Refraction Through a Prism, Minimum Deviation & Optical Instruments",
    "dayBatch": 8,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 2, Sec 9.6–9.7 (Fig. 9.21–9.30)",
    "diagramType": "prism",
    "diagramCaption": "NCERT Fig. 9.21–9.22: Ray path through triangular glass prism at minimum deviation (i = e, r1 = r2) with δ–i curve, plus microscope & telescope optics.",
    "realLifeHook": "Spectrometers measure refractive indices of new optical glasses using minimum deviation $\\delta_m$, while the James Webb Space Telescope uses a giant reflecting mirror instead of glass lenses to eliminate chromatic aberration!",
    "intuition": "A prism bends light least when the ray passes symmetrically parallel to its base ($i = e$). Microscopes and telescopes both use an objective to form a real intermediate image and an eyepiece as a simple magnifier to view it.",
    "conceptSummary": "In a prism of refracting angle $A$, $r_1 + r_2 = A$ and $\\delta = i + e - A$. At minimum deviation ($\\delta = \\delta_m$), $i = e$ and $r_1 = r_2 = A/2$, giving the prism formula $n = \\frac{\\sin[(A+\\delta_m)/2]}{\\sin(A/2)}$ (and $\\delta_m \\approx (n-1)A$ for thin prisms). Compound microscopes achieve high magnification via short $f_o$ and $f_e$ ($M = \\frac{L}{f_o}\\frac{D}{f_e}$ for normal adjustment), whereas astronomical telescopes use large $f_o$ and small $f_e$ ($M = f_o/f_e$, tube length $L = f_o + f_e$); reflecting telescopes eliminate chromatic and spherical aberrations.",
    "keyPoints": [
      "Prism relations: $A = r_1 + r_2$ and $\\delta = i + e - A$. At $\\delta = \\delta_m$: $i = e$, $r_1 = r_2 = A/2$, refracted ray is parallel to the base.",
      "Prism formula: $n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin\\left(\\frac{A}{2}\\right)}$. The $\\delta$ vs $i$ graph is asymmetric (steeper on the low-$i$ side).",
      "Compound Microscope: $M_D = \\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right) \\approx \\frac{L}{f_o}\\left(1 + \\frac{D}{f_e}\\right)$ at near point $D = 25\\text{ cm}$; $M_\\infty = \\frac{L}{f_o}\\frac{D}{f_e}$ at infinity.",
      "Astronomical Refracting Telescope: Normal adjustment ($\\infty$): $M = \\frac{f_o}{f_e}$, tube length $L = f_o + f_e$; Near point ($D$): $M = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$.",
      "Reflecting (Cassegrain) Telescope advantages: (1) Zero chromatic aberration; (2) Parabolic mirror removes spherical aberration; (3) Lighter, easier mechanical support & higher brightness."
    ],
    "formulas": [
      "$n = \\frac{\\sin\\left(\\frac{A + \\delta_m}{2}\\right)}{\\sin(A/2)}, \\quad \\delta_{\\text{thin}} = (n - 1)A$",
      "$\\text{Microscope: } M_\\infty = \\frac{L}{f_o}\\frac{D}{f_e}, \\quad M_D = \\frac{v_o}{u_o}\\left(1 + \\frac{D}{f_e}\\right)$",
      "$\\text{Telescope (normal): } M = \\frac{f_o}{f_e}, \\quad L = f_o + f_e$",
      "$\\text{Telescope (near point): } M = \\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$"
    ],
    "boardTrap": "Students frequently swap objective/eyepiece requirements: a MICROSCOPE needs BOTH $f_o$ and $f_e$ small (with $f_o < f_e$), whereas a TELESCOPE needs a LARGE $f_o$ (and large aperture for light-gathering) with a SMALL $f_e$!",
    "quickCheck": {
      "q": "For an equilateral glass prism ($A = 60^\\circ$), minimum deviation is $30^\\circ$. Find the refractive index of the glass.",
      "a": "$n = \\frac{\\sin[(60^\\circ + 30^\\circ)/2]}{\\sin(60^\\circ/2)} = \\frac{\\sin 45^\\circ}{\\sin 30^\\circ} = \\frac{1/\\sqrt{2}}{1/2} = \\sqrt{2} \\approx 1.414$."
    },
    "pyqKeywords": [
      "prism formula",
      "minimum deviation",
      "delta vs i graph",
      "compound microscope",
      "astronomical telescope",
      "Cassegrain reflecting telescope"
    ],
    "derivationSteps": [
      "In quadrilateral $AQNR$, $\\angle A + \\angle QNR = 180^\\circ$; in $\\Delta QNR$, $r_1 + r_2 + \\angle QNR = 180^\\circ \\Rightarrow r_1 + r_2 = A$.",
      "Total deviation $\\delta = (i - r_1) + (e - r_2) = i + e - A$.",
      "At minimum deviation ($\\delta = \\delta_m$), symmetry requires $i = e$ and $r_1 = r_2 = r$, giving $r = A/2$ and $i = (A + \\delta_m)/2$.",
      "Substitute into Snell's law $n = \\sin i / \\sin r$ to obtain $n = \\frac{\\sin[(A+\\delta_m)/2]}{\\sin(A/2)}$."
    ],
    "workedExample": {
      "problem": "An astronomical refracting telescope has objective focal length $140\\text{ cm}$ and eyepiece focal length $5\\text{ cm}$. Find magnifying power and tube length in normal adjustment.",
      "solution": "$M = \\frac{f_o}{f_e} = \\frac{140}{5} = 28$. Tube length $L = f_o + f_e = 140 + 5 = 145\\text{ cm}$."
    },
    "examMemoryMap": "Prism min dev: $i=e, r=A/2$ | Microscope: small $f_o$, small $f_e$ | Telescope: large $f_o$, small $f_e$, $L = f_o + f_e$."
  },
  {
    "id": "ch9_t4_telescope",
    "chapterNo": 9,
    "chapterName": "Ray Optics & Optical Instruments",
    "unitTheme": "optics",
    "topicCode": "9.4",
    "title": "Astronomical Refracting & Cassegrain Reflecting Telescopes",
    "priority": "🔥 5M Ray Diagram",
    "ncertRef": "NCERT Ch 9 · Sec 9.7.3",
    "diagramType": "telescope",
    "diagramCaption": "Fig. 9.4: Astronomical refracting telescope in normal adjustment (final image at infinity, L = f_o + f_e).",
    "realLifeHook": "Why does the James Webb Space Telescope use a giant 6.5-meter segmented gold-coated MIRROR instead of a giant glass lens? Because huge mirrors have zero chromatic aberration, weigh far less, and can be supported from behind!",
    "intuition": "Flip the microscope design on its head: a telescope needs a HUGE objective (large f_o & wide aperture) to scoop up faint starlight, paired with a tiny eyepiece (small f_e) to magnify the image angle!",
    "conceptSummary": "An astronomical telescope magnifies distant celestial objects by gathering parallel rays with a large-focal-length, large-aperture objective and viewing the focal-plane image through a short-focus eyepiece.",
    "keyPoints": [
      "<strong>Normal Adjustment (Final Image at ∞):</strong> Parallel rays from a distant star focus at <code>F_o</code>, which coincides with <code>F_e</code>. Magnifying power <code>M = f_o / f_e</code> and length of telescope tube <code>L = f_o + f_e</code>.",
      "<strong>Final Image at Near Point (D = 25 cm):</strong> <code>M = (f_o / f_e)(1 + f_e / D)</code>.",
      "<strong>Why Large Objective Aperture?</strong> (1) Gathers more light → brighter image of faint stars, (2) Higher resolving power (sharper separation of close binary stars).",
      "<strong>3 Advantages of Reflecting (Cassegrain) over Refracting Telescope:</strong> (1) <strong>No chromatic aberration</strong> (mirrors don't disperse colours), (2) <strong>No spherical aberration</strong> (parabolic primary mirror), (3) Lighter, cheaper, and easily supported from the back."
    ],
    "formulas": [
      "Normal Adjustment (∞):  M = f_o / f_e   |   Tube Length:  L = f_o + f_e",
      "Near Point (D):  M = (f_o / f_e)(1 + f_e / D)"
    ],
    "boardTrap": "CBSE classic lens-selection question: Given 3 lenses (e.g., powers 0.5 D, 4 D, 10 D), pick the SMALLEST power (largest f_o = 2 m) for Telescope Objective and LARGEST power (smallest f_e = 10 cm) for Eyepiece!",
    "quickCheck": {
      "q": "An astronomical telescope has f_o = 100 cm and f_e = 5 cm in normal adjustment. Find its magnifying power and tube length.",
      "a": "Magnifying power M = f_o / f_e = 100 / 5 = 20; Tube length L = f_o + f_e = 105 cm."
    },
    "pyqKeywords": [
      "telescope",
      "cassegrain",
      "reflecting",
      "refracting",
      "normal adjustment"
    ],
    "derivationSteps": [
      "Objective (large $f_o$, large aperture) forms a real inverted image of a distant star at its focal plane ($F_o$).",
      "Normal adjustment (final image at $\\infty$): $F_o$ coincides with $F_e$, so tube length $L = f_o + f_e$ and $M = -\\frac{f_o}{f_e}$.",
      "Near point ($D = 25\\text{ cm}$): $M = -\\frac{f_o}{f_e}\\left(1 + \\frac{f_e}{D}\\right)$.",
      "Reflecting (Cassegrain) telescope advantages: zero chromatic aberration, reduced spherical aberration (parabolic mirror), lighter & easier mechanical support."
    ],
    "workedExample": {
      "problem": "An astronomical telescope in normal adjustment has $M = 20$ and tube length $105\\text{ cm}$. Find $f_o$ and $f_e$.",
      "solution": "$f_o / f_e = 20 \\Rightarrow f_o = 20 f_e$. Also $f_o + f_e = 105 \\Rightarrow 21 f_e = 105 \\Rightarrow f_e = 5\\text{ cm}$ and $f_o = 100\\text{ cm}$.",
      "answer": "$f_o = 100\\text{ cm}$, $f_e = 5\\text{ cm}$"
    },
    "examMemoryMap": [
      "M_∞ = f_o / f_e; L = f_o + f_e",
      "Large f_o & Large Aperture",
      "Reflecting ⇒ No Chromatic Aberr.",
      "Final image: Inverted"
    ]
  },
  {
    "id": "ch10_t1_huygens_ydse_diffraction",
    "chapterNo": 10,
    "chapterName": "Wave Optics",
    "unitTheme": "optics",
    "topicCode": "10.1",
    "title": "Huygens' Principle, Young's Double Slit (YDSE) & Single-Slit Diffraction",
    "priority": "🔥 5M + Case Study",
    "ncertRef": "NCERT Ch 10 · Sec 10.2 – 10.6",
    "diagramType": "ydse",
    "diagramCaption": "Fig. 10.1: Young's Double Slit Experiment (slit separation d, screen distance D, path difference Δx = d sinθ).",
    "realLifeHook": "The shimmering rainbow colours on a soap bubble, a peacock's feather, and the anti-reflective purple coating on your eyeglasses all come from wave interference—light waves adding up or cancelling out to darkness!",
    "intuition": "Drop two pebbles side by side into a calm pond: where crest meets crest you get a tall bright splash (constructive), and where crest meets trough the water turns completely flat (destructive)!",
    "conceptSummary": "Light behaves as a wave: Huygens' secondary wavelets prove reflection and Snell's law, YDSE reveals evenly spaced interference fringes from coherent sources, and a single narrow slit produces a broad central diffraction peak.",
    "keyPoints": [
      "<strong>Huygens' Principle:</strong> Every point on a primary wavefront acts as a source of secondary spherical wavelets travelling at speed v; the forward common tangent envelope gives the new wavefront. Proves <code>∠i = ∠r</code> and <code>sin i / sin r = v₁/v₂ = n₂/n₁</code>.",
      "<strong>YDSE Conditions & Fringe Width:</strong> Needs <strong>coherent sources</strong> (constant phase difference, same frequency). Bright fringe: <code>Δx = nλ</code>; Dark fringe: <code>Δx = (2n − 1)λ/2</code>. Fringe width <code>β = λD / d</code> (equal for all bright and dark fringes!).",
      "<strong>Resultant Intensity:</strong> For two identical sources I₀, <code>I = 4 I₀ cos²(φ/2)</code> ⇒ <code>I_max = 4I₀</code>, <code>I_min = 0</code>. Energy is NOT lost—just redistributed from dark to bright fringes!",
      "<strong>Single-Slit Diffraction (width a):</strong> Minima at <code>a sinθ = nλ</code> (n = ±1, ±2...). Central maximum width <code>W₀ = 2λD / a</code> (TWICE as wide as secondary maxima, and intensity drops rapidly outward)."
    ],
    "formulas": [
      "YDSE Fringe Width:  β = λ D / d   |   Angular Width:  θ = λ / d",
      "Intensity:  I = I₁ + I₂ + 2√(I₁I₂) cosφ   |   I_max / I_min = (√I₁ + √I₂)² / (√I₁ − √I₂)²",
      "Single-Slit Central Max Linear Width:  W₀ = 2 λ D / a"
    ],
    "boardTrap": "Huge CBSE comparison trap: In YDSE, ALL bright fringes have equal width and equal intensity. In Single-Slit Diffraction, the central maximum is TWICE as wide as secondary maxima and intensity falls sharply! Also, dipping YDSE in water (index n) shrinks β to β/n.",
    "quickCheck": {
      "q": "Why can't two independent sodium lamps placed side by side produce a sustained interference pattern?",
      "a": "Because independent lamps emit light with rapidly and randomly changing phase differences (~10⁸ times/sec)—they are INCOHERENT, so fringes wash out into uniform illumination."
    },
    "pyqKeywords": [
      "huygens",
      "young",
      "ydse",
      "fringe",
      "diffraction",
      "coherent",
      "interference"
    ],
    "derivationSteps": [
      "Huygens' Proof of Snell's Law: plane wavefront hits interface at angle $i$; in time $\\tau$, wave covers $v_1\\tau$ in medium 1 and $v_2\\tau$ in medium 2 $\\Rightarrow \\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$.",
      "YDSE path difference $\\Delta x = d\\sin\\theta \\approx \\frac{yd}{D}$; Bright fringes at $y_n = n\\frac{\\lambda D}{d}$, Dark at $(2n-1)\\frac{\\lambda D}{2d}$.",
      "Fringe width $\\beta = \\frac{\\lambda D}{d}$ (all fringes equal width; immersed in medium $n$: $\\beta' = \\beta/n$).",
      "Resultant intensity $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; for $I_1 = I_2 = I_0$, $I = 4I_0\\cos^2(\\phi/2)$."
    ],
    "workedExample": {
      "problem": "In YDSE, $d = 0.28\\text{ mm}$, $D = 1.4\\text{ m}$, and the 4th bright fringe is $1.2\\text{ cm}$ from the central bright fringe. Find wavelength $\\lambda$.",
      "solution": "$y_4 = 4\\frac{\\lambda D}{d} \\Rightarrow \\lambda = \\frac{y_4 d}{4D} = \\frac{(1.2\\times 10^{-2})(0.28\\times 10^{-3})}{4(1.4)} = 6\\times 10^{-7}\\text{ m} = 600\\text{ nm}$.",
      "answer": "$\\lambda = 600\\text{ nm}$"
    },
    "examMemoryMap": [
      "β = λD/d (YDSE)",
      "I = 4I₀ cos²(φ/2)",
      "I_max/I_min = (√I₁+√I₂)²/(√I₁−√I₂)²",
      "In water: β' = β/n"
    ]
  },
  {
    "id": "ch10_t1_huygens_principle",
    "chapterNo": 10,
    "chapterName": "Wave Optics",
    "unitTheme": "optics",
    "topicCode": "10.1",
    "title": "Huygens' Principle & Wavefront Proof of Laws of Reflection and Refraction",
    "dayBatch": 8,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 2, Sec 10.2–10.3 (Fig. 10.3–10.5)",
    "diagramType": "ydse",
    "diagramCaption": "NCERT Fig. 10.4–10.5: Plane wavefront AB refracting/reflecting at boundary PP' using secondary spherical wavelets of radii v1τ and v2τ.",
    "realLifeHook": "Just like a marching band slows down on muddy grass and wheels toward the normal, a light wavefront bends toward the normal on entering glass because light travels slower in denser media!",
    "intuition": "Every point on a wavefront acts as a fresh point source of tiny spherical wavelets; the forward envelope touching all those wavelets at time $\\tau$ later gives the new wavefront.",
    "conceptSummary": "A wavefront is the locus of all medium particles vibrating in the same phase (spherical for point source, cylindrical for line source, plane at infinity); rays are always perpendicular to wavefronts. By Huygens' principle, constructing secondary wavelets of radius $v_1\\tau$ and $v_2\\tau$ at a plane interface proves $\\angle i = \\angle r$ (reflection) and Snell's law $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$ (refraction), showing frequency $\\nu$ remains unchanged while wavelength decreases ($\\lambda_2 = \\lambda_1/n_{21}$) in a denser medium.",
    "keyPoints": [
      "Huygens' two postulates: (1) Every point on a primary wavefront acts as a source of secondary wavelets spreading at wave speed $v$; (2) The common forward tangent surface gives the new wavefront.",
      "Wavefront shapes: Point source → Spherical; Linear slit → Cylindrical; Distant source (Sun) → Plane. Rays are always normal to wavefronts.",
      "Refraction proof: From right triangles $\\Delta ABC$ and $\\Delta AEC$, $\\sin i = \\frac{BC}{AC} = \\frac{v_1\\tau}{AC}$ and $\\sin r = \\frac{AE}{AC} = \\frac{v_2\\tau}{AC} \\Rightarrow \\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$.",
      "Reflection proof: Same medium ($v_1 = v_2 = v$), congruent right triangles $\\Delta ABC \\cong \\Delta AEC$ give $\\angle i = \\angle r$.",
      "During refraction, frequency $\\nu$ NEVER changes (fixed by source); speed and wavelength drop by factor $n$ ($v_2 = v_1/n_{21}$, $\\lambda_2 = \\lambda_1/n_{21}$)."
    ],
    "formulas": [
      "$\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{\\lambda_1}{\\lambda_2} = \\frac{n_2}{n_1} = n_{21}$",
      "$\\angle i = \\angle r \\; (\\text{Law of Reflection})$",
      "$\\nu_{\\text{medium}} = \\nu_{\\text{air}}, \\quad \\lambda_{\\text{medium}} = \\frac{\\lambda_{\\text{air}}}{n}$"
    ],
    "boardTrap": "Students often confuse the angle of incidence $i$ on a wavefront diagram! Remember: $i$ is the angle between the incident WAVEFRONT and the reflecting/refracting surface (which equals the angle between the incident RAY and the normal).",
    "quickCheck": {
      "q": "Monochromatic light of wavelength $600\\text{ nm}$ enters water ($n = 4/3$) from air. Find its wavelength, speed, and frequency in water.",
      "a": "$\\lambda_w = 600 / (4/3) = 450\\text{ nm}$; $v_w = (3\\times 10^8)/(4/3) = 2.25\\times 10^8\\text{ m/s}$; frequency stays unchanged at $\\nu = 5\\times 10^{14}\\text{ Hz}$."
    },
    "pyqKeywords": [
      "Huygens principle",
      "wavefront",
      "Snell law proof",
      "reflection proof",
      "frequency unchanged",
      "secondary wavelets"
    ],
    "derivationSteps": [
      "Draw plane wavefront $AB$ incident at angle $i$ on interface $PP'$ separating media of speeds $v_1$ and $v_2$ ($v_2 < v_1$).",
      "Let time taken for wavelet from $B$ to reach $C$ be $\\tau$, so $BC = v_1\\tau$.",
      "In the same time $\\tau$, draw a secondary wavelet arc of radius $AE = v_2\\tau$ centred at $A$ in medium 2, and draw tangent $CE$ (refracted wavefront).",
      "From $\\Delta ABC$ and $\\Delta AEC$, $\\sin i = \\frac{v_1\\tau}{AC}$ and $\\sin r = \\frac{v_2\\tau}{AC}$; divide to obtain $\\frac{\\sin i}{\\sin r} = \\frac{v_1}{v_2} = \\frac{n_2}{n_1}$."
    ],
    "workedExample": {
      "problem": "Sketch the refracted wavefront when a plane wavefront passes through: (a) a thin convex lens, (b) a thin prism.",
      "solution": "(a) The central portion passes through thicker glass and slows down more, emerging as a **converging spherical wavefront** focused at $F$. (b) The lower thicker base slows down more than the apex, tilting the **plane wavefront** downward toward the base."
    },
    "examMemoryMap": "Wavefront $\\perp$ Rays | Refraction: $\\nu$ constant, $v$ and $\\lambda$ shrink by $1/n$ | $\\sin i/\\sin r = v_1/v_2 = n_2/n_1$."
  },
  {
    "id": "ch10_t2_single_slit_diffraction",
    "chapterNo": 10,
    "chapterName": "Wave Optics",
    "unitTheme": "optics",
    "topicCode": "10.2",
    "title": "Single-Slit Diffraction: Central Maximum Width & Comparison with YDSE",
    "priority": "🔥 Must-Do 3M",
    "ncertRef": "NCERT Class XII Ch 10 · Sec 10.6",
    "diagramType": "ydse",
    "diagramCaption": "NCERT Fig. 10.15: Single-slit Fraunhofer diffraction intensity pattern showing wide central maximum (width 2λD/a) and rapid intensity drop.",
    "realLifeHook": "Why can't even the Hubble Space Telescope see the footprints on the Moon? Light diffracting through its circular mirror sets a fundamental angular sharpness limit θ ≈ 1.22 λ/D.",
    "intuition": "In YDSE, two slits create equal-width bright stripes; in single-slit diffraction, wavelets from the same slit interfere to create one giant central bright hill twice as wide as the side ripples.",
    "conceptSummary": "When monochromatic light passes through a narrow slit of width a, secondary wavelets interfere to form a bright central maximum flanked by rapidly fading secondary maxima and minima at a sinθ = nλ.",
    "keyPoints": [
      "<strong>Minima Condition:</strong> Destructive interference occurs at a sinθ = nλ (n = ±1, ±2, ...), giving θ_n ≈ nλ/a for small angles.",
      "<strong>Secondary Maxima Condition:</strong> Located midway at a sinθ = (2n + 1)λ/2 with sharply decreasing intensities (1 : 1/22 : 1/61).",
      "<strong>Central Maximum Width:</strong> Angular width = 2λ/a; Linear width on screen at distance D: W₀ = 2λD/a (TWICE the width of secondary maxima λD/a!).",
      "<strong>YDSE vs. Diffraction:</strong> YDSE has equal-width, equal-intensity fringes (β = λD/d); diffraction has a double-wide central bright band and decaying side peaks."
    ],
    "formulas": [
      "Minima: a sinθ = nλ   |   Secondary Maxima: a sinθ = (2n + 1)λ/2",
      "Central Max Angular Width = 2λ/a   |   Linear Width W₀ = 2λD/a"
    ],
    "boardTrap": "Do NOT mix up YDSE and Diffraction conditions! In YDSE, d sinθ = nλ gives BRIGHT fringes (maxima), whereas in Single-Slit Diffraction, a sinθ = nλ gives DARK fringes (minima)!",
    "quickCheck": {
      "q": "If the slit width 'a' is halved in a single-slit diffraction experiment, what happens to the width and intensity of the central maximum?",
      "a": "Linear width W₀ = 2λD/a DOUBLES, while intensity drops to 1/4th (less light spread over twice the width)."
    },
    "pyqKeywords": [
      "diffraction",
      "single slit",
      "central maximum",
      "angular width"
    ],
    "derivationSteps": [
      "Divide slit of width $a$ into $2n$ equal zones: adjacent zones differ in path by $\\lambda/2$ and cancel $\\Rightarrow$ Minima at $a\\sin\\theta = n\\lambda$.",
      "Secondary maxima occur at $a\\sin\\theta = (2n+1)\\lambda/2$ (one uncancelled zone survives, so intensity drops sharply).",
      "Central maximum lies between $n = +1$ and $n = -1$ minima: angular width $= 2\\lambda/a$.",
      "Linear width of central maximum on screen at distance $D$: $W_0 = \\frac{2\\lambda D}{a}$."
    ],
    "workedExample": {
      "problem": "Light of wavelength $600\\text{ nm}$ falls on a single slit of width $0.2\\text{ mm}$. Find the linear width of the central maximum on a screen $2\\text{ m}$ away.",
      "solution": "$W_0 = \\frac{2\\lambda D}{a} = \\frac{2(600\\times 10^{-9})(2)}{0.2\\times 10^{-3}} = 1.2\\times 10^{-2}\\text{ m} = 1.2\\text{ cm}$.",
      "answer": "$1.2\\text{ cm}$ ($12\\text{ mm}$)"
    },
    "examMemoryMap": [
      "Minima: a sinθ = nλ",
      "Central Width = 2λD/a",
      "Twice as wide as side peaks",
      "Opposite to YDSE formula!"
    ]
  },
  {
    "id": "ch10_t2_ydse_interference",
    "chapterNo": 10,
    "chapterName": "Wave Optics",
    "unitTheme": "optics",
    "topicCode": "10.2",
    "title": "Coherent Sources, Superposition & Young's Double-Slit Experiment (YDSE)",
    "dayBatch": 8,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 2, Sec 10.4–10.5 (Fig. 10.12–10.14)",
    "diagramType": "ydse",
    "diagramCaption": "NCERT Fig. 10.12: Young's Double-Slit setup showing slits S1, S2 separated by d, screen at distance D, and equally spaced bright/dark fringes of width β.",
    "realLifeHook": "Anti-reflective coatings on camera lenses and eyeglasses exploit destructive interference so reflected waves cancel out, letting almost 100% of light pass straight through!",
    "intuition": "Two coherent light waves arriving in step add up to quadruple the intensity ($4I_0$), while waves arriving half a wavelength out of step cancel to total darkness — energy isn't destroyed, just redistributed from dark to bright fringes.",
    "conceptSummary": "Sustained interference requires coherent sources (same frequency and constant phase difference). Superposing two coherent waves of intensities $I_1, I_2$ gives $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; for equal intensities ($I_1 = I_2 = I_0$), $I = 4I_0\\cos^2(\\phi/2)$. In YDSE, constructive interference occurs at path difference $\\Delta x = n\\lambda$ and destructive at $(n + 1/2)\\lambda$, producing equally spaced fringes of width $\\beta = \\frac{\\lambda D}{d}$ and angular width $\\theta = \\frac{\\lambda}{d}$.",
    "keyPoints": [
      "Two independent light bulbs CANNOT produce sustained interference because their atoms emit wave trains with randomly changing phase every $\\sim 10^{-8}\\text{ s}$.",
      "Resultant intensity: $I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi$; for $I_1 = I_2 = I_0$: $I = 4I_0\\cos^2(\\phi/2)$, with $I_{\\max} = 4I_0$, $I_{\\min} = 0$, $I_{\\text{av}} = 2I_0$ (energy conserved!).",
      "Intensity ratio: $\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2 = \\left(\\frac{\\sqrt{I_1} + \\sqrt{I_2}}{\\sqrt{I_1} - \\sqrt{I_2}}\\right)^2$.",
      "Fringe width $\\beta = \\frac{\\lambda D}{d}$ (same for all bright and dark fringes) and angular fringe width $\\theta = \\frac{\\beta}{D} = \\frac{\\lambda}{d}$ (independent of screen distance $D$).",
      "If the entire YDSE setup is immersed in a liquid of refractive index $n$, wavelength shrinks to $\\lambda/n$, so fringe width shrinks to $\\beta' = \\beta/n$."
    ],
    "formulas": [
      "$I = I_1 + I_2 + 2\\sqrt{I_1 I_2}\\cos\\phi = 4I_0\\cos^2(\\phi/2) \\; (\\text{for } I_1=I_2=I_0)$",
      "$\\Delta x = n\\lambda \\; (\\text{Bright}), \\quad \\Delta x = \\left(n + \\frac{1}{2}\\right)\\lambda \\; (\\text{Dark})$",
      "$\\beta = \\frac{\\lambda D}{d} \\; (\\text{m}), \\quad \\theta = \\frac{\\lambda}{d} \\; (\\text{rad})$",
      "$\\frac{I_{\\max}}{I_{\\min}} = \\left(\\frac{a_1 + a_2}{a_1 - a_2}\\right)^2$"
    ],
    "boardTrap": "Students often say energy is lost at dark fringes in YDSE — WRONG! Energy is strictly conserved: the missing energy from dark fringes ($0$) is redistributed to bright fringes ($4I_0$), keeping the average intensity $2I_0 = I_0 + I_0$.",
    "quickCheck": {
      "q": "In YDSE, if the slit separation $d$ is halved and screen distance $D$ is doubled, how does the fringe width $\\beta$ change?",
      "a": "$\\beta' = \\frac{\\lambda(2D)}{d/2} = 4\\beta$ — the fringe width becomes 4 times larger."
    },
    "pyqKeywords": [
      "YDSE",
      "coherent sources",
      "fringe width",
      "4I0 cos2 phi/2",
      "conservation of energy",
      "immersed in water",
      "Imax/Imin"
    ],
    "derivationSteps": [
      "Write displacements from coherent slits: $y_1 = a\\cos(\\omega t)$ and $y_2 = a\\cos(\\omega t + \\phi)$.",
      "Superpose: $y = y_1 + y_2 = 2a\\cos(\\phi/2)\\cos(\\omega t + \\phi/2)$, so resultant amplitude $A = 2a\\cos(\\phi/2)$ and $I = 4I_0\\cos^2(\\phi/2)$.",
      "Use path difference $\\Delta x = S_2 P - S_1 P \\approx \\frac{x d}{D}$ (for $D \\gg d$).",
      "Set $\\Delta x = n\\lambda \\Rightarrow x_n = \\frac{n\\lambda D}{d}$; fringe width $\\beta = x_{n+1} - x_n = \\frac{\\lambda D}{d}$."
    ],
    "workedExample": {
      "problem": "In YDSE, the intensity at a point where path difference is $\\lambda$ is $K$ units. Find the intensity where path difference is $\\lambda/3$.",
      "solution": "At $\\Delta x = \\lambda$, $\\phi = 2\\pi \\Rightarrow I = 4I_0\\cos^2(\\pi) = 4I_0 = K$. At $\\Delta x = \\lambda/3$, $\\phi = 2\\pi/3 \\Rightarrow I' = 4I_0\\cos^2(\\pi/3) = K(1/2)^2 = K/4$."
    },
    "examMemoryMap": "YDSE Bright = $n\\lambda$ | $\\beta = \\lambda D/d$ (all equal) | $I = 4I_0\\cos^2(\\phi/2)$ | In liquid: $\\beta' = \\beta/n$."
  },
  {
    "id": "ch10_t3_single_slit_diffraction",
    "chapterNo": 10,
    "chapterName": "Wave Optics",
    "unitTheme": "optics",
    "topicCode": "10.3",
    "title": "Diffraction of Light at a Single Slit & Width of Central Maximum",
    "dayBatch": 8,
    "priority": "VERY HIGH",
    "ncertRef": "NCERT Class XII Physics Part 2, Sec 10.6 (Fig. 10.15–10.16)",
    "diagramType": "ydse",
    "diagramCaption": "NCERT Fig. 10.15–10.16: Single-slit diffraction pattern of slit width a showing broad central maximum (width 2λD/a) and rapidly fading secondary maxima.",
    "realLifeHook": "Diffraction sets the ultimate physical sharpness limit of every microscope, telescope, and smartphone camera lens — even a mathematically perfect lens blurs a star into a tiny Airy diffraction disc!",
    "intuition": "Secondary wavelets originating from different points across the SAME single slit interfere with each other: when the top half cancels the bottom half pairwise ($a\\sin\\theta = \\lambda$), you get the first dark fringe!",
    "conceptSummary": "Diffraction is the bending of light around obstacles or apertures comparable in size to $\\lambda$. For a single slit of width $a$, destructive interference (minima) occurs at $a\\sin\\theta = n\\lambda$ ($n = \\pm 1, \\pm 2, \\dots$) and weak secondary maxima occur approximately at $a\\sin\\theta = (n + 1/2)\\lambda$. The central maximum is twice as wide as any secondary maximum: angular width $2\\theta_1 = 2\\lambda/a$ and linear width $W_0 = 2\\lambda D/a$.",
    "keyPoints": [
      "Condition for $n^{\\text{th}}$ secondary MINIMUM: $a\\sin\\theta = n\\lambda$ ($n = \\pm 1, \\pm 2, \\dots$) — exact OPPOSITE of YDSE maxima!",
      "Condition for $n^{\\text{th}}$ secondary MAXIMUM: $a\\sin\\theta = (2n + 1)\\frac{\\lambda}{2}$ ($n = \\pm 1, \\pm 2, \\dots$), with intensities dropping sharply ($I_0 : I_0/22 : I_0/61$).",
      "Central Maximum (between first minima on both sides): Half-angular width $\\theta_1 = \\frac{\\lambda}{a}$; Full angular width $= \\frac{2\\lambda}{a}$; Linear width $W_0 = \\frac{2\\lambda D}{a}$.",
      "If slit width $a$ is DOUBLED, the central maximum becomes HALF as wide and 4 times brighter (since amplitude doubles).",
      "Key YDSE vs. Single-Slit differences: (1) Interference uses 2 separate slits, diffraction uses wavelets from 1 slit; (2) YDSE fringes have equal width & equal bright intensity, whereas diffraction has a double-wide central maximum and rapidly fading secondary maxima."
    ],
    "formulas": [
      "$\\text{Minima: } a\\sin\\theta = n\\lambda \\; (n = \\pm 1, \\pm 2, \\dots)$",
      "$\\text{Secondary Maxima: } a\\sin\\theta = \\left(n + \\frac{1}{2}\\right)\\lambda$",
      "$\\text{Central Max Angular Width: } 2\\theta_1 = \\frac{2\\lambda}{a} \\; (\\text{rad})$",
      "$\\text{Central Max Linear Width: } W_0 = \\frac{2\\lambda D}{a} \\; (\\text{m})$"
    ],
    "boardTrap": "THE #1 Wave Optics board trap: swapping $n\\lambda$ between YDSE and Single-Slit Diffraction! In YDSE, $d\\sin\\theta = n\\lambda$ gives BRIGHT fringes; in Single-Slit Diffraction, $a\\sin\\theta = n\\lambda$ gives DARK fringes (minima)!",
    "quickCheck": {
      "q": "How does the angular width of the central maximum in single-slit diffraction change if (a) slit width $a$ is decreased, (b) screen distance $D$ is increased?",
      "a": "(a) Angular width $2\\lambda/a$ INCREASES when $a$ decreases; (b) Angular width is INDEPENDENT of $D$ (only linear width $2\\lambda D/a$ increases with $D$)."
    },
    "pyqKeywords": [
      "single slit diffraction",
      "central maximum width",
      "a sin theta = n lambda",
      "interference vs diffraction",
      "intensity distribution graph"
    ],
    "derivationSteps": [
      "Consider a plane wavefront incident on single slit $LN$ of width $a$. Path difference between extreme rays $L$ and $N$ at angle $\\theta$ is $NP = a\\sin\\theta$.",
      "For first minimum, set $a\\sin\\theta_1 = \\lambda$; divide slit into two halves of width $a/2$ so every point in the upper half pairs with a point $a/2$ below having path difference $\\lambda/2$, cancelling completely.",
      "Generalize by dividing slit into $2n$ equal zones: $n^{\\text{th}}$ minimum occurs at $a\\sin\\theta_n = n\\lambda$.",
      "For small $\\theta_1 \\approx \\lambda/a$, linear distance of first minimum is $y_1 = D\\theta_1 = \\lambda D/a$, so full central maximum width is $W_0 = 2y_1 = \\frac{2\\lambda D}{a}$."
    ],
    "workedExample": {
      "problem": "Light of wavelength $600\\text{ nm}$ falls on a single slit of width $0.2\\text{ mm}$. Find the angular width and linear width of the central maximum on a screen $1.5\\text{ m}$ away.",
      "solution": "Angular width $= \\frac{2\\lambda}{a} = \\frac{2 \\times 600 \\times 10^{-9}}{0.2 \\times 10^{-3}} = 6 \\times 10^{-3}\\text{ rad}$. Linear width $W_0 = 2\\theta_1 D = 6 \\times 10^{-3} \\times 1.5 = 9 \\times 10^{-3}\\text{ m} = 9\\text{ mm}$."
    },
    "examMemoryMap": "Single-Slit DARK = $a\\sin\\theta = n\\lambda$ | Central Max = $2\\lambda D/a$ (2× wider) | Secondary peaks fade fast."
  },
  {
    "id": "ch11_t1_photoelectric_debroglie",
    "chapterNo": 11,
    "chapterName": "Dual Nature of Radiation & Matter",
    "unitTheme": "modern",
    "topicCode": "11.1",
    "title": "Einstein's Photoelectric Equation, Stopping Graphs & de Broglie Waves",
    "priority": "🔥 Rising Trend 2027",
    "ncertRef": "NCERT Ch 11 · Sec 11.4 – 11.7",
    "diagramType": "photoelectric",
    "diagramCaption": "Fig. 11.1: Stopping potential V₀ vs frequency ν for two metals A & B — parallel lines with identical slope h/e!",
    "realLifeHook": "Automatic elevator doors, street lights that switch on at dusk, digital camera sensors, and rooftop solar panels all rely on Einstein's 1905 Nobel Prize discovery: light delivers energy in discrete packets called photons!",
    "intuition": "Imagine knocking coconuts off a palm tree: a million ping-pong balls (high intensity, low-frequency red light) won't dislodge a single coconut—you need ONE stone with enough energy (hν > φ₀) to knock it loose instantly!",
    "conceptSummary": "Wave theory failed to explain threshold frequency and instantaneous emission. Einstein's photon equation K_max = hν − φ₀ explained every observation, and de Broglie extended wave–particle duality to matter itself.",
    "keyPoints": [
      "<strong>Einstein's Photoelectric Equation:</strong> One photon of energy <code>E = hν</code> transfers all its energy to one electron: <code>K_max = eV₀ = hν − φ₀ = h(ν − ν₀)</code>, where <code>φ₀ = hν₀</code> is the metal's work function.",
      "<strong>4 Crucial Experimental Laws:</strong> (1) No emission if <code>ν < ν₀</code> regardless of intensity, (2) Photocurrent <code>∝ Intensity</code> (more photons = more electrons), (3) <code>K_max</code> & stopping potential <code>V₀</code> depend ONLY on frequency <code>ν</code> (independent of intensity!), (4) Emission is instantaneous (~10⁻⁹ s).",
      "<strong>V₀ vs ν Graph Reading:</strong> Equation <code>V₀ = (h/e)ν − φ₀/e</code> gives a straight line: <strong>Slope = h/e</strong> (universal constant for ALL metals!), x-intercept = <code>ν₀</code>, y-intercept = <code>−φ₀/e</code>.",
      "<strong>de Broglie Matter Waves:</strong> Every moving particle has wavelength <code>λ = h / p = h / (mv) = h / √(2mK)</code>. For an electron accelerated through V volts: <code>λ = 1.227 / √V nm = 12.27 / √V Å</code>."
    ],
    "formulas": [
      "K_max = eV₀ = hν − φ₀ = h(ν − ν₀)   [h = 6.63 × 10⁻³⁴ J·s]",
      "V₀ vs ν Graph:  Slope = h / e   (same for all metals!)",
      "de Broglie:  λ = h / (mv) = h / √(2mqV)   |   Electron: λ = 12.27 / √V Å"
    ],
    "boardTrap": "If a proton and an α-particle are accelerated through the SAME potential difference V, λ ∝ 1/√(mq)—NOT just 1/√m! Since m_α = 4m_p and q_α = 2q_p, λ_p / λ_α = √(4 × 2) = 2√2!",
    "quickCheck": {
      "q": "If the intensity of incident light (with ν > ν₀) is doubled while keeping frequency fixed, what happens to (a) photocurrent and (b) stopping potential V₀?",
      "a": "(a) Saturation photocurrent DOUBLES; (b) Stopping potential V₀ remains UNCHANGED because each photon still carries the same energy hν."
    },
    "pyqKeywords": [
      "photoelectric",
      "stopping potential",
      "work function",
      "de broglie",
      "threshold"
    ],
    "derivationSteps": [
      "Einstein's Photoelectric Equation: $K_{\\max} = eV_0 = h\\nu - \\phi_0 = h(\\nu - \\nu_0)$.",
      "Graph of stopping potential $V_0$ vs frequency $\\nu$ is a straight line: slope $= h/e$ (universal for all metals!), x-intercept $= \\nu_0$, y-intercept $= -\\phi_0/e$.",
      "Intensity controls photocurrent (number of electrons/sec); frequency controls $K_{\\max}$ & $V_0$.",
      "de Broglie wavelength: $\\lambda = \\frac{h}{p} = \\frac{h}{\\sqrt{2mK}}$; for an electron accelerated by $V$ volts, $\\lambda = \\frac{1.227}{\\sqrt{V}}\\text{ nm}$."
    ],
    "workedExample": {
      "problem": "Work function of a metal is $2.14\\text{ eV}$. If $3.0\\text{ eV}$ photons strike it, find the maximum kinetic energy and stopping potential.",
      "solution": "$K_{\\max} = h\\nu - \\phi_0 = 3.0 - 2.14 = 0.86\\text{ eV}$; hence stopping potential $V_0 = 0.86\\text{ V}$.",
      "answer": "$K_{\\max} = 0.86\\text{ eV}$, $V_0 = 0.86\\text{ V}$"
    },
    "examMemoryMap": [
      "K_max = eV₀ = hν − φ₀",
      "V₀–ν Slope = h/e (universal)",
      "λ_e = 1.227 / √V nm",
      "Intensity → Current; Freq → V₀"
    ]
  },
  {
    "id": "ch12_t1_bohr_hydrogen_spectra",
    "chapterNo": 12,
    "chapterName": "Atoms",
    "unitTheme": "modern",
    "topicCode": "12.1",
    "title": "Rutherford Scattering, Bohr's Quantized Orbits & Hydrogen Spectra",
    "priority": "🔥 3M Scoring",
    "ncertRef": "NCERT Ch 12 · Sec 12.2 – 12.5",
    "diagramType": "bohr_spectrum",
    "diagramCaption": "Fig. 12.1: Quantized energy levels of Hydrogen (E_n = −13.6/n² eV) showing Lyman (UV), Balmer (Visible) & Paschen (IR).",
    "realLifeHook": "Neon signs glow bright red-orange and street sodium lamps glow golden yellow because electrons inside those atoms can ONLY jump between discrete energy stairs—emitting exact signature colours like an atomic barcode!",
    "intuition": "Why doesn't an orbiting electron spiral into the nucleus? de Broglie showed Bohr's allowed orbits are exact circular standing waves (2πr = nλ)—any other radius cancels itself out destructively!",
    "conceptSummary": "Rutherford discovered the tiny dense nucleus via α-scattering, and Bohr stabilized the atom with three quantum postulates that predict hydrogen's exact radii, energies, and spectral series.",
    "keyPoints": [
      "<strong>Distance of Closest Approach (r₀):</strong> At head-on turn-around, α-particle KE converts to electrostatic PE: <code>K = (1/4πε₀)(2Ze² / r₀)</code> ⇒ gives upper limit on nuclear size (~10⁻¹⁴ m).",
      "<strong>Bohr's 3 Postulates:</strong> (1) Stationary non-radiating circular orbits, (2) Quantized angular momentum <code>L = mvr = nh / (2π)</code>, (3) Photon emission/absorption on jump: <code>hν = E_i − E_f</code>.",
      "<strong>Key Orbit Scaling Laws (Hydrogen):</strong> Radius <code>r_n = 0.53 n² Å</code> (<code>r_n ∝ n²</code>), Velocity <code>v_n ∝ 1/n</code>, Total Energy <code>E_n = −13.6 / n² eV</code>. Note: <code>KE = +|E|</code> and <code>PE = −2|E|</code> (always <code>PE = −2 KE</code>!).",
      "<strong>Spectral Series:</strong> <code>1/λ = R (1/n₁² − 1/n₂²)</code>. <strong>Lyman</strong> (n₁ = 1 → UV), <strong>Balmer</strong> (n₁ = 2 → Visible), <strong>Paschen</strong> (n₁ = 3 → IR). Ground state ionization energy = <code>+13.6 eV</code>."
    ],
    "formulas": [
      "L = m v r = n h / (2π)   |   r_n = 0.53 n² Å   |   E_n = −13.6 / n² eV",
      "KE = −E_n,   PE = 2 E_n = −2 KE",
      "Rydberg Formula:  1 / λ = R (1/n₁² − 1/n₂²),   R = 1.097 × 10⁷ m⁻¹"
    ],
    "boardTrap": "Students frequently forget the negative sign of PE! In hydrogen's ground state (E₁ = −13.6 eV), Kinetic Energy is +13.6 eV and Potential Energy is −27.2 eV (sum = −13.6 eV). Also, shortest wavelength = series limit (n₂ = ∞)!",
    "quickCheck": {
      "q": "What is the ratio of the radius of the 3rd Bohr orbit to the 1st Bohr orbit of a hydrogen atom?",
      "a": "9 : 1! Because orbit radius scales as r_n ∝ n², so r₃ / r₁ = 3² / 1² = 9."
    },
    "pyqKeywords": [
      "bohr",
      "hydrogen",
      "lyman",
      "balmer",
      "orbit",
      "rutherford",
      "closest approach"
    ],
    "derivationSteps": [
      "Bohr Quantization: $mvr = n\\frac{h}{2\\pi}$ combined with Coulomb centripetal force $\\frac{ke^2}{r^2} = \\frac{mv^2}{r}$.",
      "Solving gives $n$th orbit radius $r_n = 0.529\\,n^2\\text{ Å}$ ($r_n \\propto n^2$) and speed $v_n \\propto 1/n$.",
      "Total energy $E_n = -\\frac{13.6}{n^2}\\text{ eV}$ (with $K_n = -E_n$ and $U_n = 2E_n$).",
      "Spectral series: $\\frac{1}{\\lambda} = R\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)$ — Lyman ($n_1=1$, UV), Balmer ($n_1=2$, Visible), Paschen ($n_1=3$, IR)."
    ],
    "workedExample": {
      "problem": "Calculate the energy and wavelength of the photon emitted when a hydrogen electron jumps from $n = 3$ to $n = 2$.",
      "solution": "$\\Delta E = E_3 - E_2 = -1.51 - (-3.40) = 1.89\\text{ eV}$; $\\lambda = \\frac{1240}{1.89} \\approx 656\\text{ nm}$ (H-α red line in Balmer series).",
      "answer": "$\\Delta E = 1.89\\text{ eV}$, $\\lambda = 656\\text{ nm}$"
    },
    "examMemoryMap": [
      "r_n = 0.53 n² Å",
      "E_n = −13.6 / n² eV",
      "K : U : E = +1 : −2 : −1",
      "Lyman(UV), Balmer(Vis), Paschen(IR)"
    ]
  },
  {
    "id": "ch13_t1_nuclei_binding_energy",
    "chapterNo": 13,
    "chapterName": "Nuclei",
    "unitTheme": "modern",
    "topicCode": "13.1",
    "title": "Nuclear Force, Mass Defect, Binding Energy Curve, Fission & Fusion",
    "priority": "🔥 Graph + 3M",
    "ncertRef": "NCERT Ch 13 · Sec 13.2 – 13.7",
    "diagramType": "binding_energy",
    "diagramCaption": "Fig. 13.1: Binding energy per nucleon (BE/A) vs Mass number A — peaking at ⁵⁶Fe (~8.75 MeV).",
    "realLifeHook": "The Sun converts 4 million tonnes of mass into pure sunlight EVERY SECOND via nuclear fusion (E = Δmc²)—because four protons weigh slightly MORE than the helium nucleus they fuse into!",
    "intuition": "Think of BE/A as 'nuclear happiness': Iron-56 sits at the top of the mountain (most stable). Heavy uranium splits DOWN into happier medium nuclei (Fission), while light hydrogen fuses UP into happier helium (Fusion)—both releasing huge energy!",
    "conceptSummary": "Nucleons are glued together by the immensely strong, short-range nuclear force. The missing mass (mass defect Δm) between free nucleons and a bound nucleus converts into binding energy ΔE_b = Δm·c².",
    "keyPoints": [
      "<strong>Nuclear Size & Constant Density:</strong> <code>R = R₀ A^(1/3)</code> (<code>R₀ ≈ 1.2 × 10⁻¹⁵ m</code>). Since volume <code>V ∝ R³ ∝ A</code> and mass <code>∝ A</code>, <strong>nuclear density (~2.3 × 10¹⁷ kg/m³) is independent of A</strong>—same for Carbon and Uranium!",
      "<strong>4 Properties of Nuclear Force:</strong> (1) Strongest force in nature, (2) Short-range (vanishes beyond ~3 fm → causes <strong>saturation</strong> / flat BE/A plateau for 30 < A < 170), (3) <strong>Charge-independent</strong> (p–p = n–n = p–n), (4) Strongly repulsive below 0.8 fm (prevents collapse).",
      "<strong>Mass Defect & Binding Energy:</strong> <code>Δm = [Z m_p + (A − Z) m_n] − M_nucleus</code>; <code>BE = Δm × 931.5 MeV</code> (for Δm in u).",
      "<strong>Reading the BE/A Curve:</strong> Sharp peaks at ⁴He, ¹²C, ¹⁶O (extra-stable even-even nuclei); broad peak near <strong>⁵⁶Fe (8.75 MeV/nucleon)</strong>; drops to ~7.6 MeV at ²³⁸U → explains why BOTH Fission (heavy → medium) and Fusion (light → heavier) release energy!"
    ],
    "formulas": [
      "R = R₀ A^(1/3)   [R₀ = 1.2 fm]   |   Nuclear Density ρ = constant (independent of A)",
      "Δm = Z m_p + (A − Z) m_n − M   |   1 u ≡ 931.5 MeV",
      "Energy Released (Q-value) = (Mass_reactants − Mass_products) × 931.5 MeV"
    ],
    "boardTrap": "CBSE loves asking: 'Why is BE/A practically constant (~8 MeV) for 30 < A < 170?' Answer: Because the nuclear force is SHORT-RANGE and exhibits SATURATION—each nucleon interacts only with its immediate neighbors!",
    "quickCheck": {
      "q": "What is the ratio of nuclear densities of two nuclei with mass numbers 27 and 64?",
      "a": "1 : 1! Nuclear density is completely independent of mass number A (while their radii are in ratio 27^(1/3) : 64^(1/3) = 3 : 4)."
    },
    "pyqKeywords": [
      "binding energy",
      "mass defect",
      "fission",
      "fusion",
      "nuclear force",
      "density"
    ],
    "derivationSteps": [
      "Nuclear radius $R = R_0 A^{1/3}$ ($R_0 = 1.2\\text{ fm}$) $\\Rightarrow$ volume $V \\propto A$, so nuclear density $\\rho \\approx 2.3\\times 10^{17}\\text{ kg/m}^3$ is CONSTANT (independent of $A$!).",
      "Mass defect $\\Delta m = [Z m_p + (A-Z)m_n] - M_{\\text{nuc}}$; Binding energy $E_b = \\Delta m \\times 931.5\\text{ MeV}$.",
      "$E_b/A$ curve peaks at $^{56}\\text{Fe}$ ($\\approx 8.75\\text{ MeV}$) and stays flat ($\\sim 8\\text{ MeV}$) for $30 < A < 170$ due to short-range saturation of nuclear force.",
      "Both fission (heavy $A > 200$ splitting) and fusion (light $A < 20$ combining) climb UP the $E_b/A$ curve, releasing huge energy!"
    ],
    "workedExample": {
      "problem": "Two nuclei have mass numbers $8$ and $27$. Find the ratio of their nuclear radii and nuclear densities.",
      "solution": "$R_1/R_2 = (8/27)^{1/3} = 2 : 3$. Nuclear density is independent of $A$, so $\\rho_1 : \\rho_2 = 1 : 1$.",
      "answer": "Radii $= 2 : 3$; Densities $= 1 : 1$"
    },
    "examMemoryMap": [
      "R = R₀ A^(1/3)",
      "Nuclear Density = Constant!",
      "1 u = 931.5 MeV/c²",
      "Peak E_b/A at Fe-56 (8.75 MeV)"
    ]
  },
  {
    "id": "ch14_t1_semiconductor_pn_diode",
    "chapterNo": 14,
    "chapterName": "Semiconductor Electronics",
    "unitTheme": "semiconductor",
    "topicCode": "14.1",
    "title": "Energy Bands, p–n Junction Formation & V–I Characteristics",
    "priority": "🔥 7M Single Chapter",
    "ncertRef": "NCERT Ch 14 · Sec 14.2 – 14.7",
    "diagramType": "pn_diode",
    "diagramCaption": "Fig. 14.1: p–n junction diode V–I characteristics showing knee voltage V_k (0.7 V Si) and reverse breakdown V_br.",
    "realLifeHook": "Every smartphone in your pocket packs over 15 BILLION microscopic silicon p–n junctions switching on and off billions of times a second—all made possible by doping ultra-pure silicon with tiny traces of boron or phosphorus!",
    "intuition": "A p–n junction is a one-way traffic valve for electricity: Forward Bias pushes majority carriers together, squashing the depletion wall so current floods through (mA); Reverse Bias pulls them apart, widening the wall to block current (μA)!",
    "conceptSummary": "Semiconductors have a small band gap (E_g < 3 eV: Si ≈ 1.1 eV, Ge ≈ 0.7 eV). Joining p-type and n-type semiconductors creates a depletion region and barrier potential that produces asymmetric diode conduction.",
    "keyPoints": [
      "<strong>Energy Bands:</strong> Metals → overlapping valence & conduction bands (<code>E_g ≈ 0</code>). Semiconductors → small gap (<code>E_g < 3 eV</code>; heating excites more e⁻–h⁺ pairs so conductivity rises!). Insulators → wide gap (<code>E_g > 3 eV</code>).",
      "<strong>Intrinsic vs Extrinsic:</strong> Intrinsic (pure Si/Ge): <code>n_e = n_h = n_i</code>. <strong>n-type</strong> (pentavalent donor P/As/Sb): <code>n_e ≫ n_h</code>. <strong>p-type</strong> (trivalent acceptor B/Al/In): <code>n_h ≫ n_e</code>. Both remain <strong>electrically neutral</strong> overall!",
      "<strong>p–n Junction Formation:</strong> Two processes act: (1) <strong>Diffusion</strong> of majority carriers across junction leaves behind immobile charged ions (creating the <strong>depletion region</strong> & barrier potential <code>V_b ≈ 0.7 V</code> for Si), (2) <strong>Drift</strong> of minority carriers balances diffusion at equilibrium.",
      "<strong>Forward vs Reverse Bias:</strong> <strong>Forward (p to +, n to −):</strong> lowers barrier to <code>V_b − V</code>, narrows depletion layer, large current (mA) after knee voltage (~0.7 V Si, ~0.3 V Ge). <strong>Reverse (p to −, n to +):</strong> raises barrier to <code>V_b + V</code>, widens depletion layer, tiny minority drift current (μA) until breakdown."
    ],
    "formulas": [
      "Mass-Action Law:  n_e · n_h = n_i²",
      "Silicon: E_g ≈ 1.1 eV, V_knee ≈ 0.7 V   |   Germanium: E_g ≈ 0.7 eV, V_knee ≈ 0.3 V",
      "Dynamic Resistance:  r_d = ΔV / ΔI"
    ],
    "boardTrap": "Classic 1M trick: 'Is an n-type semiconductor negatively charged?' NO! Both n-type and p-type semiconductors are ELECTRICALLY NEUTRAL—each neutral dopant atom brings equal extra protons in its nucleus and electrons in its shells!",
    "quickCheck": {
      "q": "What happens to the width of the depletion layer and the barrier potential when a p–n junction is reverse biased?",
      "a": "Both the width of the depletion layer AND the effective barrier potential (V_b + V) INCREASE."
    },
    "pyqKeywords": [
      "p-n",
      "depletion",
      "forward bias",
      "reverse bias",
      "energy band",
      "doping"
    ],
    "derivationSteps": [
      "Energy bands: Conductors ($E_g = 0$), Semiconductors ($E_g < 3\\text{ eV}$; Si $= 1.1\\text{ eV}$, Ge $= 0.7\\text{ eV}$), Insulators ($E_g > 3\\text{ eV}$).",
      "Intrinsic ($n_e = n_h = n_i$); n-type (pentavalent donor P/As, $n_e \\gg n_h$); p-type (trivalent acceptor B/Al/In, $n_h \\gg n_e$); both are electrically NEUTRAL!",
      "At p–n junction, diffusion + drift form a charge-free depletion region with barrier potential $V_0 \\approx 0.7\\text{ V}$ (Si).",
      "Forward bias (p to $+$, n to $-$): narrows depletion layer, lowers barrier, large mA current; Reverse bias: widens depletion layer, tiny $\\mu\\text{A}$ leakage current."
    ],
    "workedExample": {
      "problem": "In a Si diode ($V_{\\text{knee}} = 0.7\\text{ V}$) connected in series with a $430\\,\\Omega$ resistor across a $5\\text{ V}$ forward-bias battery, find the circuit current.",
      "solution": "$I = \\frac{V - V_{\\text{knee}}}{R} = \\frac{5 - 0.7}{430} = \\frac{4.3}{430} = 0.01\\text{ A} = 10\\text{ mA}$.",
      "answer": "$10\\text{ mA}$"
    },
    "examMemoryMap": [
      "Si E_g = 1.1 eV; Ge = 0.7 eV",
      "p-type & n-type are NEUTRAL",
      "FB ⇒ Narrow Depletion, Low R",
      "RB ⇒ Wide Depletion, μA Current"
    ]
  },
  {
    "id": "ch14_t2_rectifier",
    "chapterNo": 14,
    "chapterName": "Semiconductor Electronics",
    "unitTheme": "semiconductor",
    "topicCode": "14.2",
    "title": "p–n Junction Diode as Half-Wave & Full-Wave Center-Tap Rectifier",
    "priority": "🔥 Guaranteed 3M/5M",
    "ncertRef": "NCERT Ch 14 · Sec 14.8",
    "diagramType": "rectifier",
    "diagramCaption": "Fig. 14.2: Center-tap full-wave rectifier using diodes D₁, D₂ delivering unidirectional current through R_L.",
    "realLifeHook": "Your wall socket delivers 220 V alternating current (AC), yet your laptop and phone battery strictly demand direct current (DC). Every charger brick has a tiny diode rectifier inside converting AC waves into smooth DC!",
    "intuition": "In a Full-Wave Rectifier, diodes D₁ and D₂ work like a relay team taking turns every half-cycle: D₁ runs during the positive half while D₂ rests, then D₂ runs during the negative half while D₁ rests—pushing current through R_L in the EXACT SAME direction non-stop!",
    "conceptSummary": "Rectification converts alternating current (AC) into unidirectional pulsating direct current (DC) using the one-way conducting property of p–n junction diodes, followed by a capacitor filter to smooth ripples.",
    "keyPoints": [
      "<strong>Half-Wave Rectifier (1 Diode):</strong> Conducts ONLY during the positive half-cycle (forward biased) and blocks the negative half-cycle (reverse biased). Output has gaps; ripple frequency = <code>f</code> (50 Hz for 50 Hz input).",
      "<strong>Full-Wave Center-Tap Rectifier (2 Diodes D₁, D₂):</strong> Center tap T divides secondary voltage into equal opposite halves. During positive half: A is (+), B is (−) → <code>D₁</code> conducts, <code>D₂</code> off. During negative half: A is (−), B is (+) → <code>D₂</code> conducts, <code>D₁</code> off.",
      "<strong>Unidirectional Output:</strong> In BOTH half-cycles, current flows through load resistor <code>R_L</code> in the <strong>same direction</strong>, producing continuous pulsating DC with ripple frequency <code>2f</code> (100 Hz for 50 Hz input!).",
      "<strong>Smoothing with Capacitor Filter:</strong> Connecting a capacitor C in parallel across <code>R_L</code> charges rapidly to peak voltage and discharges slowly through <code>R_L</code> during valleys, yielding steady DC."
    ],
    "formulas": [
      "Half-Wave Output Ripple Frequency:  f_out = f_in  (50 Hz → 50 Hz)",
      "Full-Wave Output Ripple Frequency:  f_out = 2 f_in  (50 Hz → 100 Hz)"
    ],
    "boardTrap": "CBSE loves asking the output frequency of a 50 Hz input in a half-wave vs full-wave rectifier: Half-wave = 50 Hz, Full-wave = 100 Hz! Always draw BOTH input AC and output pulsating DC waveforms neatly aligned vertically.",
    "quickCheck": {
      "q": "If a 50 Hz AC mains signal is fed into a full-wave rectifier, what is the fundamental frequency of the pulsating DC output?",
      "a": "100 Hz (2f), because both the positive and negative half-cycles produce positive output pulses in every single input cycle!"
    },
    "pyqKeywords": [
      "rectifier",
      "full-wave",
      "half-wave",
      "pulsating",
      "filter"
    ],
    "derivationSteps": [
      "Half-Wave Rectifier (1 diode): conducts only during positive half-cycle; output ripple frequency $= f_{\\text{in}}$ ($50\\text{ Hz}$).",
      "Full-Wave Centre-Tap Rectifier (2 diodes $D_1, D_2$): during positive half, $D_1$ conducts; during negative half, $D_2$ conducts — current flows in the SAME direction through load $R_L$ in both halves!",
      "Full-wave output ripple frequency $= 2f_{\\text{in}}$ ($100\\text{ Hz}$ for $50\\text{ Hz}$ AC mains).",
      "Capacitor Filter connected in parallel with $R_L$ charges to peak voltage and discharges slowly through $R_L$ (large time constant $RC$), smoothing pulsing DC into steady DC."
    ],
    "workedExample": {
      "problem": "If a $50\\text{ Hz}$ AC mains signal feeds (i) a half-wave rectifier and (ii) a full-wave rectifier, what are the fundamental ripple frequencies of their outputs?",
      "solution": "Half-wave passes 1 pulse per cycle $\\Rightarrow 50\\text{ Hz}$. Full-wave passes 2 pulses per cycle $\\Rightarrow 2 \\times 50 = 100\\text{ Hz}$.",
      "answer": "(i) $50\\text{ Hz}$, (ii) $100\\text{ Hz}$"
    },
    "examMemoryMap": [
      "HWR: 1 diode, f_out = f_in",
      "FWR: 2 diodes, f_out = 2f_in",
      "Filter Capacitor in Parallel",
      "Unidirectional DC through R_L"
    ]
  }
];
