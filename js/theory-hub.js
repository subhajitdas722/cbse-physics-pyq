/**
 * CBSE Class XII Physics (Code 042) — Official 2026-27 Syllabus Viewer,
 * PYQ-Analyzed Upcoming Important Topics Engine, and Daily Board Theory Hub (v5.9)
 */

import { renderTextbookDiagramSvg } from "./textbook-diagrams.js?v=6.2";
import { speakWithHumanAiVoice } from "./ai-tutor.js?v=6.2";
import { fetchCloudTheoryTopics } from "./firebase-service.js?v=6.2";

export const CBSE_SYLLABUS_2026_27 = {
  session: "2026–27",
  subjectCode: "042",
  theoryMarks: 70,
  practicalMarks: 30,
  examDuration: "3 Hours",
  officialPdfUrl: "https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart2/Physics_SecP2_2026-27.pdf",
  paperPattern: [
    { sec: "Section A", type: "12 MCQs + 4 Assertion-Reason", count: 16, marksEach: 1, total: 16 },
    { sec: "Section B", type: "Very Short Answer (VSA)", count: 5, marksEach: 2, total: 10 },
    { sec: "Section C", type: "Short Answer (SA)", count: 7, marksEach: 3, total: 21 },
    { sec: "Section D", type: "Case-Based / Source-Based", count: 2, marksEach: 4, total: 8 },
    { sec: "Section E", type: "Long Answer / Derivations", count: 3, marksEach: 5, total: 15 }
  ],
  practicalSplit: [
    { item: "Two Experiments (1 from Section A + 1 from Section B)", marks: "7 + 7 = 14" },
    { item: "Practical Record (min. 8 experiments & 6 activities)", marks: "5" },
    { item: "One Activity from any section", marks: "3" },
    { item: "Investigatory Project Report", marks: "3" },
    { item: "Viva on Experiments, Activities & Project", marks: "5" }
  ],
  unitGroups: [
    {
      units: "Unit I & Unit II",
      name: "Electrostatics & Current Electricity",
      marks: 16,
      chapters: [
        {
          no: 1,
          title: "Electric Charges and Fields",
          topics: "Electric charges, conservation, Coulomb's law (vector form), superposition principle, continuous charge distribution; Electric field, field lines, electric dipole, field due to dipole (axial/equatorial), torque on dipole in uniform field; Electric flux, Gauss's theorem and applications (infinitely long straight wire, uniformly charged infinite plane sheet, uniformly charged thin spherical shell)."
        },
        {
          no: 2,
          title: "Electrostatic Potential and Capacitance",
          topics: "Electric potential, potential difference, potential due to point charge, dipole & system of charges; equipotential surfaces, electrostatic potential energy; Conductors & insulators, dielectrics & electric polarization; Capacitors & capacitance, series/parallel combinations, parallel plate capacitor with & without dielectric medium, energy stored in a capacitor (no derivation, formulae only)."
        },
        {
          no: 3,
          title: "Current Electricity",
          topics: "Electric current, drift velocity, mobility & relation with current, Ohm's law, V-I characteristics (linear & non-linear), electrical energy & power, resistivity & conductivity, temperature dependence of resistance; Internal resistance, potential difference & emf of a cell, series/parallel combination of cells; Kirchhoff's rules and Wheatstone bridge."
        }
      ]
    },
    {
      units: "Unit III & Unit IV",
      name: "Magnetic Effects of Current, Magnetism, EMI & AC",
      marks: 17,
      chapters: [
        {
          no: 4,
          title: "Moving Charges and Magnetism",
          topics: "Concept of magnetic field, Oersted's experiment; Biot-Savart law and application to current-carrying circular loop; Ampere's law and applications to infinitely long straight wire and straight solenoid (qualitative); Force on moving charge in uniform B & E fields; Force on current-carrying conductor, force between two parallel current-carrying conductors (definition of ampere); Torque on current loop, current loop as magnetic dipole, moving coil galvanometer and conversion to ammeter & voltmeter."
        },
        {
          no: 5,
          title: "Magnetism and Matter",
          topics: "Bar magnet as an equivalent solenoid (qualitative), magnetic field intensity due to magnetic dipole along axis and perpendicular to axis (qualitative), torque on magnetic dipole in uniform magnetic field (qualitative), magnetic field lines; Para-, dia-, and ferro-magnetic substances with examples, magnetization of materials, effect of temperature on magnetic properties."
        },
        {
          no: 6,
          title: "Electromagnetic Induction",
          topics: "Faraday's laws, induced EMF and current; Lenz's Law; Self and mutual induction."
        },
        {
          no: 7,
          title: "Alternating Current",
          topics: "Alternating currents, peak and RMS value of AC/voltage; reactance and impedance; LCR series circuit (phasors only), resonance, power in AC circuits, power factor, wattless current; AC generator and Transformer."
        }
      ]
    },
    {
      units: "Unit V & Unit VI",
      name: "Electromagnetic Waves & Optics",
      marks: 18,
      chapters: [
        {
          no: 8,
          title: "Electromagnetic Waves",
          topics: "Basic idea of displacement current; Electromagnetic waves, their characteristics and transverse nature (qualitative); Electromagnetic spectrum (radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays) including elementary facts about their uses."
        },
        {
          no: 9,
          title: "Ray Optics and Optical Instruments",
          topics: "Reflection of light, spherical mirrors, mirror formula; Refraction of light, total internal reflection and optical fibres, refraction at spherical surfaces, lenses, thin lens formula, lens maker's formula, magnification, power of a lens, combination of thin lenses in contact; Refraction of light through a prism; Optical instruments: Microscopes and astronomical telescopes (reflecting and refracting) and their magnifying powers."
        },
        {
          no: 10,
          title: "Wave Optics",
          topics: "Wave front and Huygens' principle, reflection and refraction of plane wave at a plane surface using wave fronts, proof of laws of reflection and refraction using Huygens' principle; Interference, Young's double slit experiment and expression for fringe width (no derivation, final expression only), coherent sources and sustained interference of light; Diffraction due to a single slit, width of central maxima (qualitative treatment only)."
        }
      ]
    },
    {
      units: "Unit VII & Unit VIII",
      name: "Dual Nature of Radiation & Matter, Atoms & Nuclei",
      marks: 12,
      chapters: [
        {
          no: 11,
          title: "Dual Nature of Radiation and Matter",
          topics: "Dual nature of radiation, Photoelectric effect, Hertz and Lenard's observations; Einstein's photoelectric equation — particle nature of light, experimental study of photoelectric effect; Matter waves — wave nature of particles, de-Broglie relation."
        },
        {
          no: 12,
          title: "Atoms",
          topics: "Alpha-particle scattering experiment; Rutherford's model of atom; Bohr model of hydrogen atom, expression for radius of nth possible orbit, velocity and energy of electron in nth orbit, hydrogen line spectra (qualitative treatment only)."
        },
        {
          no: 13,
          title: "Nuclei",
          topics: "Composition and size of nucleus, nuclear force; Mass-energy relation, mass defect; binding energy per nucleon and its variation with mass number; nuclear fission and nuclear fusion."
        }
      ]
    },
    {
      units: "Unit IX",
      name: "Electronic Devices",
      marks: 7,
      chapters: [
        {
          no: 14,
          title: "Semiconductor Electronics: Materials, Devices & Simple Circuits",
          topics: "Energy bands in conductors, semiconductors and insulators (qualitative ideas only); Intrinsic and extrinsic semiconductors — p and n type, p-n junction; Semiconductor diode — I-V characteristics in forward and reverse bias, application of junction diode as a rectifier (half-wave and full-wave)."
        }
      ]
    }
  ]
};

/* ============================================================================
   PYQ-ANALYZED UPCOMING IMPORTANT TOPICS CATALOG (MAPPED TO LIVE PYQ BANK)
   ============================================================================ */
const HIGH_YIELD_TOPIC_SEEDS = [
  { ch: 1, topic: "Gauss's Law & Applications (Wire, Sheet, Shell)", keywords: ["gauss", "flux", "infinite", "shell", "sheet"], tag: "5M Derivation" },
  { ch: 1, topic: "Electric Dipole Field (Axial/Equatorial) & Torque", keywords: ["dipole", "axial", "equatorial", "torque"], tag: "3M / 5M Core" },
  { ch: 2, topic: "Parallel Plate Capacitor with Dielectric Slab & Energy", keywords: ["capacitor", "dielectric", "capacitance", "equipotential"], tag: "High-Yield 2027" },
  { ch: 3, topic: "Drift Velocity, Mobility & Kirchhoff's / Wheatstone Bridge", keywords: ["drift", "kirchhoff", "wheatstone", "internal resistance", "emf"], tag: "Guaranteed Numerical" },
  { ch: 4, topic: "Biot-Savart Law (Circular Loop) & Moving Coil Galvanometer", keywords: ["biot", "galvanometer", "ammeter", "voltmeter", "parallel", "ampere"], tag: "5M Derivation" },
  { ch: 5, topic: "Dia-, Para- & Ferro-Magnetic Materials & Curie Law", keywords: ["diamagnetic", "paramagnetic", "ferromagnetic", "susceptibility"], tag: "2M / 3M Conceptual" },
  { ch: 6, topic: "Faraday's Law, Lenz's Law & Mutual Inductance of Solenoids", keywords: ["faraday", "lenz", "mutual", "self inductance", "motional"], tag: "3M / 5M Core" },
  { ch: 7, topic: "Series LCR Resonance, Phasor Diagram & Transformer Losses", keywords: ["lcr", "resonance", "impedance", "transformer", "power factor", "generator"], tag: "5M Derivation" },
  { ch: 8, topic: "Displacement Current & EM Spectrum Uses/Wavelengths", keywords: ["displacement", "electromagnetic", "spectrum", "infrared", "microwave", "x-ray"], tag: "2M / 3M Easy Marks" },
  { ch: 9, topic: "Lens Maker's Formula, Prism Formula & Optical Instruments", keywords: ["lens maker", "prism", "telescope", "microscope", "total internal", "refraction"], tag: "Top Weightage (9-12M)" },
  { ch: 10, topic: "Huygens' Principle Proofs, YDSE Fringe Width & Single-Slit Diffraction", keywords: ["huygens", "young", "fringe", "diffraction", "coherent", "interference"], tag: "5M + Case Study" },
  { ch: 11, topic: "Einstein's Photoelectric Equation, Stopping Potential Graphs & de Broglie", keywords: ["photoelectric", "stopping potential", "work function", "de broglie", "threshold"], tag: "Rising Trend 2027" },
  { ch: 12, topic: "Bohr Postulates, nth Orbit Radius/Energy & Hydrogen Spectra", keywords: ["bohr", "hydrogen", "lyman", "balmer", "orbit", "rutherford"], tag: "3M Scoring" },
  { ch: 13, topic: "Binding Energy per Nucleon Curve, Mass Defect & Fission/Fusion", keywords: ["binding energy", "mass defect", "fission", "fusion", "nuclear force"], tag: "Graph + 3M" },
  { ch: 14, topic: "p-n Junction Formation, V-I Characteristics & Full-Wave Rectifier", keywords: ["rectifier", "p-n", "depletion", "forward bias", "reverse bias", "energy band"], tag: "7M Single Chapter" }
];

export function computeUpcomingImportantTopics(questions = []) {
  const qs = Array.isArray(questions) ? questions : [];
  return HIGH_YIELD_TOPIC_SEEDS.map((seed) => {
    const matched = qs.filter((q) => {
      if (Number(q.chapter_no) !== seed.ch) return false;
      const hay = `${q.question_text || ""} ${q.topic || ""} ${q.marking_scheme || ""}`.toLowerCase();
      return seed.keywords.some((kw) => hay.includes(kw));
    });
    const totalMarks = matched.reduce((s, q) => s + (Number(q.marks) || 0), 0);
    const years = [...new Set(matched.map((q) => Number(q.year)).filter(Boolean))].sort();
    const askedIn2026 = years.includes(2026);
    const askedIn2025 = years.includes(2025);
    // Higher score if high frequency + high marks + due for 2027 repeat
    const dueBonus = !askedIn2026 && askedIn2025 ? 14 : askedIn2026 ? 8 : 6;
    const priorityScore = Math.min(99, Math.round(45 + matched.length * 4.5 + totalMarks * 0.9 + dueBonus));
    const statusBadge =
      priorityScore >= 82
        ? "🔥 Must-Do 2027"
        : !askedIn2026
          ? "⚡ Due in 2027"
          : "📌 High-Frequency PYQ";
    return {
      ...seed,
      pyqCount: matched.length,
      totalMarks,
      years,
      priorityScore,
      statusBadge
    };
  }).sort((a, b) => b.priorityScore - a.priorityScore);
}

/* ============================================================================
   DAY 1 BUILT-IN STARTER PACK (4 COMPLETE CHAPTER 1 TOPICS WITH TEXTBOOK SVGs)
   ============================================================================ */
export const SEED_THEORY_TOPICS = [
  {
    id: "ch1_t1_coulomb_vector",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    topicCode: "1.1",
    title: "Coulomb's Law in Vector Form & Superposition Principle",
    dayBatch: "Day 1 · 2026-12-26",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.6 – 1.7",
    diagramType: "coulomb_vector",
    diagramCaption: "Fig. 1.1: Position vectors r₁, r₂ and equal & opposite electrostatic forces F₁₂ = −F₂₁.",
    conceptSummary:
      "The electrostatic force between two stationary point charges q₁ and q₂ separated by distance r is directly proportional to the product of their magnitudes and inversely proportional to r². Vector form proves that Coulomb's force is a central force obeying Newton's Third Law.",
    keyPoints: [
      "<strong>Vector Form:</strong> Force on q₂ due to q₁ is <code>F₂₁ = (1 / 4πε₀) · (q₁q₂ / |r₂₁|²) r̂₂₁</code>, where <code>r₂₁ = r₂ − r₁</code>.",
      "<strong>Newton's 3rd Law Proof:</strong> Since <code>r̂₁₂ = −r̂₂₁</code>, it follows directly that <code>F₁₂ = −F₂₁</code> (equal in magnitude, opposite in direction, acting along the line joining the charges).",
      "<strong>Dielectric Medium Effect:</strong> In a medium of dielectric constant <code>K = ε / ε₀</code>, the force reduces by a factor of <code>K</code>: <code>F_med = F_vac / K</code>.",
      "<strong>Superposition Principle:</strong> Total force on any charge is the vector sum of individual forces due to all other charges; each two-body interaction is unaffected by the presence of other charges."
    ],
    formulas: [
      "F = (1 / 4πε₀) · (|q₁q₂| / r²),  where 1 / 4πε₀ = 9 × 10⁹ N·m²·C⁻²",
      "ε₀ = 8.854 × 10⁻¹² C²·N⁻¹·m⁻²",
      "F_net = F₁₂ + F₁₃ + ... + F₁ₙ  (Vector Addition)"
    ],
    boardTrap:
      "In F vs 1/r² graphs, the slope is k|q₁q₂|. A positive slope indicates repulsion (like charges, q₁q₂ > 0) and a negative slope indicates attraction (unlike charges, q₁q₂ < 0). Always check the sign of charges before comparing magnitudes!",
    pyqKeywords: ["coulomb", "1/r", "superposition", "force"]
  },
  {
    id: "ch1_t2_electric_dipole",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    topicCode: "1.2",
    title: "Electric Dipole: Axial & Equatorial Field + Torque in Uniform Field",
    dayBatch: "Day 1 · 2026-12-26",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.11 – 1.12",
    diagramType: "dipole",
    diagramCaption: "Fig. 1.2: Electric dipole (−q, +q separated by 2a) and resultant field at axial point P.",
    conceptSummary:
      "An electric dipole consists of two equal and opposite point charges (−q and +q) separated by a small distance 2a. Its dipole moment p = q(2a) is a vector directed from −q to +q.",
    keyPoints: [
      "<strong>Axial Line Derivation:</strong> At distance r from center O, <code>E₊q = kq/(r − a)²</code> (along p̂) and <code>E₋q = kq/(r + a)²</code> (opposite to p̂). Subtracting gives <code>E_axial = (1/4πε₀) · 2pr / (r² − a²)²</code>.",
      "<strong>Short Dipole Approximation (r ≫ a):</strong> <code>E_axial = 2kp / r³</code> (along <code>p</code>) and <code>E_equatorial = kp / r³</code> (antiparallel to <code>p</code>). Notice the <strong>2 : 1 ratio</strong> (<code>E_axial = 2 E_eq</code>).",
      "<strong>Torque in Uniform Electric Field:</strong> Net force <code>F_net = +qE − qE = 0</code>, so no translational motion. The couple produces torque <code>τ = p × E</code> with magnitude <code>τ = pE sinθ</code>.",
      "<strong>Equilibrium Positions:</strong> <code>θ = 0°</code> → Stable equilibrium (<code>τ = 0, U = −pE</code> minimum); <code>θ = 180°</code> → Unstable equilibrium (<code>τ = 0, U = +pE</code> maximum)."
    ],
    formulas: [
      "p = q · (2a)   [SI Unit: C·m, direction: −q to +q]",
      "E_axial = (1 / 4πε₀) · (2p / r³)   (for r ≫ a)",
      "E_eq = −(1 / 4πε₀) · (p / r³)   (for r ≫ a)",
      "τ = p × E  ⇒  |τ| = pE sinθ   [Max torque at θ = 90°]"
    ],
    boardTrap:
      "CBSE examiners frequently ask what happens to a dipole in a NON-UNIFORM electric field: it experiences BOTH a net translational force AND a torque! Only in a uniform field is net force zero.",
    pyqKeywords: ["dipole", "axial", "equatorial", "torque"]
  },
  {
    id: "ch1_t3_gauss_law",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    topicCode: "1.3",
    title: "Electric Flux & Gauss's Theorem (Statement, Proof & Key Properties)",
    dayBatch: "Day 1 · 2026-12-26",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.10 & 1.14",
    diagramType: "gauss_sphere",
    diagramCaption: "Fig. 1.3: Spherical Gaussian surface of radius r enclosing +q with E parallel to dS everywhere.",
    conceptSummary:
      "Gauss's Law states that the total outward electric flux through any closed surface (Gaussian surface) in vacuum equals 1/ε₀ times the net charge enclosed inside that surface.",
    keyPoints: [
      "<strong>Electric Flux:</strong> Scalar quantity defined as <code>Φ = ∮ E · dS = ∮ E dS cosθ</code> (SI Unit: <code>N·m²·C⁻¹</code> or <code>V·m</code>). Area vector <code>dS</code> always points outward normal to a closed surface.",
      "<strong>Proof for Point Charge +q:</strong> Take a concentric sphere of radius r. Everywhere on the sphere, <code>E = q / (4πε₀r²)</code> and <code>θ = 0°</code>. Thus <code>Φ = E ∮ dS = [q / (4πε₀r²)] × (4πr²) = q / ε₀</code>.",
      "<strong>Shape & Size Independence:</strong> Flux depends ONLY on <code>q_enclosed</code>, not on the radius or shape of the Gaussian surface (doubling radius keeps flux unchanged!).",
      "<strong>External Charges:</strong> Charges outside the Gaussian surface contribute to the electric field <code>E</code> on the surface, but their net contribution to total closed flux <code>Φ</code> is strictly zero."
    ],
    formulas: [
      "Φ_E = ∮ E · dS = q_enclosed / ε₀",
      "SI Unit of Flux: N·m²·C⁻¹  or  V·m",
      "Flux through one face of a cube with charge q at center: Φ_face = q / (6ε₀)"
    ],
    boardTrap:
      "A classic 1M/2M CBSE trap: If the radius of a Gaussian sphere enclosing +q is doubled, how does the electric flux change? Answer: Flux remains UNCHANGED (q/ε₀), though electric field E becomes 1/4th!",
    pyqKeywords: ["gauss", "flux", "cube", "enclosed"]
  },
  {
    id: "ch1_t4_gauss_applications",
    chapterNo: 1,
    chapterName: "Electric Charges & Fields",
    topicCode: "1.4",
    title: "Applications of Gauss's Law: Infinite Line Charge & Infinite Plane Sheet",
    dayBatch: "Day 1 · 2026-12-26",
    priority: "🔥 Must-Do 2027",
    ncertRef: "NCERT Ch 1 · Sec 1.15.1 – 1.15.2",
    diagramType: "gauss_cylinder",
    diagramCaption: "Fig. 1.4: Coaxial cylindrical Gaussian surface of radius r and length l around line charge λ.",
    conceptSummary:
      "Using symmetry to choose a Gaussian surface where E is either constant and parallel to dS or perpendicular to dS lets us derive electric fields of continuous charge distributions in 4 clean steps.",
    keyPoints: [
      "<strong>1. Infinitely Long Straight Wire (Linear Charge Density λ):</strong> Choose a coaxial cylinder of radius r and length l. Flat circular caps have <code>E ⊥ dS</code> (flux = 0). Curved surface has <code>E ∥ dS</code>, so <code>E(2πrl) = λl / ε₀ ⇒ E = λ / (2πε₀r)</code>.",
      "<strong>Graph for Line Charge:</strong> <code>E ∝ 1/r</code> (rectangular hyperbola); E vs <code>1/r</code> is a straight line through origin with slope <code>λ / (2πε₀)</code>.",
      "<strong>2. Uniformly Charged Infinite Plane Sheet (Surface Density σ):</strong> Choose a cylindrical pillbox of cross-section A piercing the sheet. Flux passes only through the two flat ends: <code>EA + EA = σA / ε₀ ⇒ E = σ / (2ε₀)</code>.",
      "<strong>Key Feature of Plane Sheet:</strong> The electric field <code>E = σ / (2ε₀)</code> is <strong>uniform and independent of distance r</strong> from the sheet!"
    ],
    formulas: [
      "Infinite Line Charge:  E = λ / (2πε₀r)  =  2kλ / r",
      "Infinite Plane Sheet:  E = σ / (2ε₀)   (Independent of r)",
      "Between two opposite parallel sheets (+σ, −σ):  E_between = σ / ε₀,  E_outside = 0"
    ],
    boardTrap:
      "Students often confuse a single thin plane sheet (E = σ / 2ε₀) with a charged conducting plate (E = σ / ε₀). Always read carefully whether the question says 'thin plane sheet' or 'conducting plate'!",
    pyqKeywords: ["line charge", "plane sheet", "infinite", "cylindrical"]
  }
];

/* ============================================================================
   OFFICIAL SYLLABUS MODAL (ACCESSIBLE FROM DASHBOARD & THEORY HUB)
   ============================================================================ */
export function openOfficialSyllabusModal(escapeHtml) {
  let modal = document.getElementById("cbseSyllabusModal");
  if (modal) modal.remove();

  const syl = CBSE_SYLLABUS_2026_27;
  modal = document.createElement("div");
  modal.id = "cbseSyllabusModal";
  modal.className = "syl-modal-backdrop";
  modal.innerHTML = `
    <div class="syl-modal-card" role="dialog" aria-modal="true" aria-label="Official CBSE Class XII Physics Syllabus 2026-27">
      <div class="syl-modal-head">
        <div>
          <span class="badge badge-blue">OFFICIAL CBSE CURRICULUM ${escapeHtml(syl.session)} · CODE ${escapeHtml(syl.subjectCode)}</span>
          <h3 style="margin:6px 0 2px;">CBSE Class XII Physics Syllabus &amp; Blueprint</h3>
          <p style="margin:0;font-size:0.84rem;color:var(--muted);">Theory: ${syl.theoryMarks} Marks (3 Hrs) · Practical: ${syl.practicalMarks} Marks · 9 Units · 14 NCERT Chapters</p>
        </div>
        <div class="q-action-group">
          <a href="${syl.officialPdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm">&#128279; Official CBSE PDF</a>
          <button type="button" class="btn btn-primary btn-sm" id="sylCloseBtn">&times; Close</button>
        </div>
      </div>

      <div class="syl-modal-body">
        <div class="syl-grid-2">
          <div class="syl-box">
            <h4>Unit-Wise Official Marks Distribution (70 Marks)</h4>
            <table class="syl-table">
              <thead><tr><th>Units</th><th>Title</th><th>Marks</th></tr></thead>
              <tbody>
                ${syl.unitGroups.map((u) => `<tr><td><strong>${escapeHtml(u.units)}</strong></td><td>${escapeHtml(u.name)}</td><td><strong>${u.marks}</strong></td></tr>`).join("")}
                <tr class="syl-total-row"><td colspan="2"><strong>Total Theory Marks</strong></td><td><strong>70</strong></td></tr>
              </tbody>
            </table>
          </div>

          <div class="syl-box">
            <h4>Official Question Paper Pattern (33 Questions)</h4>
            <table class="syl-table">
              <thead><tr><th>Section</th><th>Question Type</th><th>Q × M</th><th>Total</th></tr></thead>
              <tbody>
                ${syl.paperPattern.map((p) => `<tr><td><strong>${escapeHtml(p.sec)}</strong></td><td>${escapeHtml(p.type)}</td><td>${p.count}×${p.marksEach}</td><td><strong>${p.total}</strong></td></tr>`).join("")}
                <tr class="syl-total-row"><td colspan="3"><strong>Total (50% Competency-Based)</strong></td><td><strong>70</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <h4 style="margin:16px 0 8px;">Chapter-Wise Prescribed CBSE Syllabus (All 14 Chapters)</h4>
        <div class="syl-ch-list">
          ${syl.unitGroups
            .map((u) =>
              u.chapters
                .map(
                  (ch) => `
                <details class="syl-ch-item" ${ch.no === 1 ? "open" : ""}>
                  <summary>
                    <span><strong>Ch ${ch.no}: ${escapeHtml(ch.title)}</strong></span>
                    <span class="badge badge-teal">${escapeHtml(u.units)} · ${u.marks}M Group</span>
                  </summary>
                  <p>${escapeHtml(ch.topics)}</p>
                </details>`
                )
                .join("")
            )
            .join("")}
        </div>

        <div class="syl-box" style="margin-top:14px;">
          <h4>Practical Examination Evaluation Scheme (30 Marks · 3 Hours)</h4>
          <table class="syl-table">
            <thead><tr><th>Assessment Component</th><th>Marks</th></tr></thead>
            <tbody>
              ${syl.practicalSplit.map((r) => `<tr><td>${escapeHtml(r.item)}</td><td><strong>${escapeHtml(r.marks)}</strong></td></tr>`).join("")}
              <tr class="syl-total-row"><td><strong>Total Practical Marks</strong></td><td><strong>30</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  document.body.appendChild(modal);
  modal.querySelector("#sylCloseBtn")?.addEventListener("click", () => modal.remove());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.remove();
  });
}

/* ============================================================================
   DAILY BOARD THEORY HUB MOUNT (TOPIC-BY-TOPIC WITH TEXTBOOK SVG DIAGRAMS)
   ============================================================================ */
export async function mountTheoryHub({
  containerEl,
  questions,
  escapeHtml,
  showToast,
  onPracticeTopic
}) {
  if (!containerEl) return;

  const cloudTopics = await fetchCloudTheoryTopics();
  const mergedMap = new Map();
  for (const t of SEED_THEORY_TOPICS) mergedMap.set(t.id, t);
  for (const ct of cloudTopics || []) mergedMap.set(ct.id, ct);

  const allTopics = [...mergedMap.values()].sort((a, b) => {
    if (a.chapterNo !== b.chapterNo) return a.chapterNo - b.chapterNo;
    return String(a.topicCode || a.title).localeCompare(String(b.topicCode || b.title));
  });

  let activeChapter = 0; // 0 = All published topics

  function printSingleTopic(topic) {
    const win = window.open("", "_blank");
    if (!win) {
      showToast("Please allow pop-ups to print this theory sheet.");
      return;
    }
    const diagHtml =
      topic.diagramType && topic.diagramType !== "none"
        ? `<div class="diag">${renderTextbookDiagramSvg(topic.diagramType)}<div class="cap">${escapeHtml(topic.diagramCaption || "")}</div></div>`
        : "";
    win.document.write(`<!DOCTYPE html>
<html><head><meta charset="UTF-8" /><title>Ch ${topic.chapterNo} · ${escapeHtml(topic.title)}</title>
<style>
  @page { size: A4; margin: 14mm; }
  body { font-family: "Times New Roman", Georgia, serif; color: #111; line-height: 1.5; max-width: 780px; margin: 0 auto; padding: 16px; }
  .head { border-bottom: 2px solid #111; padding-bottom: 8px; margin-bottom: 12px; }
  .head h2 { margin: 4px 0; font-size: 16pt; }
  .meta { font-size: 10pt; color: #333; display: flex; justify-content: space-between; flex-wrap: wrap; }
  .diag { text-align: center; margin: 12px 0; }
  .exam-svg-diag { max-width: 360px; height: auto; border: 1px solid #ccc; padding: 6px; }
  .cap { font-size: 9.5pt; font-style: italic; margin-top: 3px; }
  .box { border: 1px solid #333; padding: 8px 12px; margin: 10px 0; background: #fafafa; }
  .trap { border-left: 4px solid #b45309; padding: 8px 12px; background: #fffbeb; margin-top: 10px; }
  .foot { margin-top: 18px; border-top: 1px solid #333; padding-top: 6px; font-size: 9.5pt; display: flex; justify-content: space-between; }
  @media print { .no-print { display: none; } }
</style></head><body>
  <div class="no-print" style="text-align:right;margin-bottom:10px;"><button onclick="window.print()">&#128424; Print / Save PDF</button></div>
  <div class="head">
    <div class="meta"><span>CBSE Class XII Physics (042) · Ch ${topic.chapterNo}: ${escapeHtml(topic.chapterName)}</span><span>${escapeHtml(topic.ncertRef)}</span></div>
    <h2>Topic ${escapeHtml(topic.topicCode)}: ${escapeHtml(topic.title)}</h2>
  </div>
  <p>${escapeHtml(topic.conceptSummary)}</p>
  ${diagHtml}
  <h3>Key Board Points &amp; Derivation Steps</h3>
  <ul>${(topic.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}</ul>
  <div class="box"><strong>NCERT Formula Box:</strong><ul>${(topic.formulas || []).map((fm) => `<li><code>${escapeHtml(fm)}</code></li>`).join("")}</ul></div>
  ${topic.boardTrap ? `<div class="trap"><strong>CBSE Examiner Trap:</strong> ${escapeHtml(topic.boardTrap)}</div>` : ""}
  <div class="foot"><span><strong>SUBHAJIT DAS</strong> · PGT Physics at "The Future Scholars Academy"</span><span>Contact: 8293425307</span></div>
</body></html>`);
    win.document.close();
  }

  function render() {
    const countsByCh = {};
    for (const t of allTopics) countsByCh[t.chapterNo] = (countsByCh[t.chapterNo] || 0) + 1;
    const visible = activeChapter === 0 ? allTopics : allTopics.filter((t) => t.chapterNo === activeChapter);

    containerEl.innerHTML = `
      <div class="theory-hub-shell">
        <div class="theory-hub-hero">
          <div>
            <span class="badge badge-purple">&#128214; DAILY BOARD THEORY HUB · DRIP-UPDATED</span>
            <h2>Topic-Wise NCERT Detailed Theory &amp; Textbook Diagrams</h2>
            <p>Crisp, board-ready derivations, vector textbook diagrams, formulas, and CBSE examiner traps — updated with <strong>3–4 high-yield topics daily</strong> so students revise steadily without overwhelm.</p>
          </div>
          <div class="q-action-group">
            <button type="button" class="btn btn-primary btn-sm" id="thOpenSyllabusBtn">&#128216; Official CBSE 042 Syllabus</button>
          </div>
        </div>

        <div class="theory-status-strip">
          <span><strong>${allTopics.length}</strong> Topics Live Now</span>
          <span>&#183;</span>
          <span>Daily Drip: <strong>3–4 New Topics / Day</strong></span>
          <span>&#183;</span>
          <span>Next Daily Pack: <strong>Ch 1 (Gauss Shell) &amp; Ch 2 (Potential &amp; Capacitance)</strong></span>
        </div>

        <div class="theory-ch-pills">
          <button type="button" class="v-ch-pill ${activeChapter === 0 ? "active" : ""}" data-thch="0">All Live (${allTopics.length})</button>
          ${Array.from({ length: 14 }, (_, i) => i + 1)
            .map((no) => {
              const cnt = countsByCh[no] || 0;
              return `<button type="button" class="v-ch-pill ${activeChapter === no ? "active" : ""}" data-thch="${no}">Ch ${no} ${cnt ? `(${cnt})` : "· Soon"}</button>`;
            })
            .join("")}
        </div>

        ${
          visible.length
            ? `<div class="theory-cards-grid">
                ${visible
                  .map((t) => {
                    const matchedPyqs = (questions || []).filter((q) => {
                      if (Number(q.chapter_no) !== t.chapterNo) return false;
                      const hay = `${q.question_text || ""} ${q.topic || ""}`.toLowerCase();
                      return (t.pyqKeywords || []).some((kw) => hay.includes(kw.toLowerCase()));
                    });
                    const diagHtml =
                      t.diagramType && t.diagramType !== "none"
                        ? `<div class="theory-diag-box">${renderTextbookDiagramSvg(t.diagramType)}<div class="theory-diag-cap">${escapeHtml(t.diagramCaption || "")}</div></div>`
                        : "";
                    return `
                      <article class="theory-card">
                        <div class="theory-card-top">
                          <div class="q-action-group" style="gap:6px;">
                            <span class="badge badge-blue">Ch ${t.chapterNo} · Topic ${escapeHtml(t.topicCode || "")}</span>
                            <span class="badge badge-amber">${escapeHtml(t.priority || "High-Yield")}</span>
                            <span class="badge badge-teal">${escapeHtml(t.dayBatch || "Daily Pack")}</span>
                          </div>
                          <span style="font-size:0.78rem;color:var(--muted);">${escapeHtml(t.ncertRef || "")}</span>
                        </div>

                        <h3 class="theory-card-title">${escapeHtml(t.title)}</h3>
                        <p class="theory-summary">${escapeHtml(t.conceptSummary)}</p>

                        ${diagHtml}

                        <div class="theory-points">
                          <h4>Board-Ready Concept &amp; Derivation Steps</h4>
                          <ul>
                            ${(t.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}
                          </ul>
                        </div>

                        <div class="theory-formula-box">
                          <strong>&#128208; Key NCERT Formulas &amp; Units</strong>
                          <ul>
                            ${(t.formulas || []).map((fm) => `<li><code>${escapeHtml(fm)}</code></li>`).join("")}
                          </ul>
                        </div>

                        ${
                          t.boardTrap
                            ? `<div class="theory-trap-box"><strong>&#9888;&#65039; CBSE Examiner Trap:</strong> ${escapeHtml(t.boardTrap)}</div>`
                            : ""
                        }

                        <div class="theory-card-actions">
                          <button type="button" class="btn btn-secondary btn-sm" data-th-voice="${escapeHtml(t.id)}">&#128266; Listen (Human Voice)</button>
                          <button type="button" class="btn btn-secondary btn-sm" data-th-print="${escapeHtml(t.id)}">&#128424; Print Note</button>
                          <button type="button" class="btn btn-primary btn-sm" data-th-pyq="${t.chapterNo}" data-th-kw="${escapeHtml((t.pyqKeywords || [])[0] || "")}">
                            &#128221; Practice Linked PYQs (${matchedPyqs.length})
                          </button>
                        </div>
                      </article>`;
                  })
                  .join("")}
              </div>`
            : `<div class="theory-coming-box">
                <h3>&#128197; Chapter ${activeChapter} Theory Pack Scheduled</h3>
                <p>New detailed NCERT topics with textbook SVG diagrams are published in batches of <strong>3–4 topics every day</strong>. Meanwhile, you can practice Chapter ${activeChapter} PYQs or view the Official Syllabus.</p>
                <div class="q-action-group" style="justify-content:center;margin-top:10px;">
                  <button type="button" class="btn btn-primary btn-sm" id="thJumpPyqBtn">Practice Ch ${activeChapter} PYQs</button>
                  <button type="button" class="btn btn-secondary btn-sm" id="thBackAllBtn">Show Live Topics</button>
                </div>
              </div>`
        }
      </div>
    `;

    containerEl.querySelector("#thOpenSyllabusBtn")?.addEventListener("click", () => openOfficialSyllabusModal(escapeHtml));

    containerEl.querySelectorAll("[data-thch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = Number(btn.getAttribute("data-thch")) || 0;
        render();
      });
    });

    containerEl.querySelector("#thJumpPyqBtn")?.addEventListener("click", () => {
      onPracticeTopic?.(activeChapter, "");
    });
    containerEl.querySelector("#thBackAllBtn")?.addEventListener("click", () => {
      activeChapter = 0;
      render();
    });

    containerEl.querySelectorAll("[data-th-print]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const t = allTopics.find((x) => x.id === btn.getAttribute("data-th-print"));
        if (t) printSingleTopic(t);
      });
    });

    containerEl.querySelectorAll("[data-th-pyq]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ch = Number(btn.getAttribute("data-th-pyq")) || 1;
        const kw = btn.getAttribute("data-th-kw") || "";
        onPracticeTopic?.(ch, kw);
      });
    });

    containerEl.querySelectorAll("[data-th-voice]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const t = allTopics.find((x) => x.id === btn.getAttribute("data-th-voice"));
        if (!t) return;
        const plain = `${t.title}. ${t.conceptSummary}. Key board tip: ${t.boardTrap || ""}`;
        btn.disabled = true;
        btn.textContent = "🔊 Loading Voice…";
        await speakWithHumanAiVoice({
          text: plain,
          onStart: () => {
            btn.textContent = "🔊 Speaking…";
          },
          onEnd: () => {
            btn.disabled = false;
            btn.innerHTML = "&#128266; Listen (Human Voice)";
          },
          onError: () => {
            btn.disabled = false;
            btn.innerHTML = "&#128266; Listen (Human Voice)";
            showToast("Voice playback unavailable right now.");
          },
          showToast
        });
      });
    });
  }

  render();
}
