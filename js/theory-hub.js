/**
 * CBSE Class XII Physics (Code 042) — Official 2026-27 Syllabus Viewer,
 * PYQ-Analyzed Upcoming Important Topics Engine, and Daily Board Theory Hub (v5.9)
 */

import { renderTextbookDiagramSvg, TEXTBOOK_DIAGRAM_LEGENDS } from "./textbook-diagrams.js?v=10.0";
import { speakWithHumanAiVoice } from "./ai-tutor.js?v=10.0";
import { fetchCloudTheoryTopics } from "./firebase-service.js?v=10.0";
import { MASTER_THEORY_TOPICS, UNIT_THEMES } from "./theory-data.js?v=10.0";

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
   COMPLETE 14-CHAPTER ENGAGING THEORY BANK (RE-EXPORTED FOR COMPATIBILITY)
   ============================================================================ */
export const SEED_THEORY_TOPICS = MASTER_THEORY_TOPICS;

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
   COLOURFUL INTERACTIVE MASTER THEORY HUB (ALL 14 NCERT CHAPTERS · v7.0)
   ============================================================================ */
function getThemeForTopic(topic) {
  if (topic?.unitTheme && UNIT_THEMES[topic.unitTheme]) return UNIT_THEMES[topic.unitTheme];
  const ch = Number(topic?.chapterNo) || 1;
  if (ch <= 2) return UNIT_THEMES.electrostatics;
  if (ch === 3) return UNIT_THEMES.current;
  if (ch <= 5) return UNIT_THEMES.magnetism;
  if (ch <= 7) return UNIT_THEMES.emi_ac;
  if (ch === 8) return UNIT_THEMES.em_waves;
  if (ch <= 10) return UNIT_THEMES.optics;
  if (ch <= 13) return UNIT_THEMES.modern;
  return UNIT_THEMES.semiconductor;
}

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

  let activeChapter = 0; // 0 = All 14 chapters
  let searchQuery = "";

  function printSingleTopic(topic) {
    const win = window.open("", "_blank");
    if (!win) {
      showToast("Please allow pop-ups to print this theory sheet.");
      return;
    }
    const theme = getThemeForTopic(topic);
    const legend = topic.diagramType ? TEXTBOOK_DIAGRAM_LEGENDS[topic.diagramType] || "" : "";
    const diagHtml =
      topic.diagramType && topic.diagramType !== "none"
        ? `<div class="diag">${renderTextbookDiagramSvg(topic.diagramType)}<div class="cap">${escapeHtml(topic.diagramCaption || "")}</div>${legend ? `<div class="legend">${escapeHtml(legend)}</div>` : ""}</div>`
        : "";
    win.document.write(`<!DOCTYPE html>
<html><head><meta charset="UTF-8" /><title>Ch ${topic.chapterNo} · ${escapeHtml(topic.title)} — Subhajit Das</title>
<style>
  @page { size: A4; margin: 13mm; }
  body { font-family: "Segoe UI", system-ui, -apple-system, sans-serif; color: #0f172a; line-height: 1.55; max-width: 790px; margin: 0 auto; padding: 14px; }
  .banner { background: linear-gradient(135deg, ${theme.accent}, ${theme.accent2}); color: #fff; border-radius: 10px; padding: 14px 18px; margin-bottom: 14px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .banner-top { display: flex; justify-content: space-between; font-size: 9.5pt; opacity: 0.92; margin-bottom: 4px; }
  .banner h2 { margin: 2px 0 4px; font-size: 15.5pt; }
  .banner-author { font-size: 9pt; opacity: 0.95; border-top: 1px solid rgba(255,255,255,0.28); padding-top: 6px; margin-top: 6px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; }
  .hook { background: ${theme.soft}; border-left: 4px solid ${theme.accent}; padding: 9px 13px; border-radius: 6px; margin: 10px 0; font-size: 10pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .intuition { background: #f0fdf4; border-left: 4px solid #10b981; padding: 8px 13px; border-radius: 6px; margin: 10px 0; font-size: 10pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .diag { text-align: center; margin: 12px 0; padding: 10px; border: 1.5px solid ${theme.border}; border-radius: 8px; background: #fff; }
  .exam-svg-diag { max-width: 380px; height: auto; }
  .cap { font-size: 9.2pt; font-style: italic; color: #334155; margin-top: 4px; }
  .legend { font-size: 9pt; font-weight: 600; color: ${theme.accent}; margin-top: 3px; }
  .box { border: 1.5px solid ${theme.border}; background: ${theme.soft}; padding: 9px 14px; border-radius: 8px; margin: 11px 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .trap { border-left: 4px solid #d97706; padding: 9px 13px; background: #fffbeb; border-radius: 6px; margin-top: 10px; font-size: 9.8pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .qc { border: 1px dashed ${theme.accent}; padding: 9px 13px; border-radius: 6px; margin-top: 10px; font-size: 9.8pt; }
  .foot { margin-top: 16px; border-top: 2px solid ${theme.accent}; padding-top: 7px; font-size: 9pt; color: #334155; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; }
  ul { margin: 6px 0; padding-left: 20px; }
  li { margin-bottom: 5px; font-size: 10pt; }
  code { background: #f1f5f9; padding: 1px 4px; border-radius: 4px; font-size: 9.5pt; }
  @media print { .no-print { display: none; } }
</style></head><body>
  <div class="no-print" style="text-align:right;margin-bottom:10px;"><button onclick="window.print()" style="padding:7px 14px;border-radius:6px;border:none;background:${theme.accent};color:#fff;font-weight:600;cursor:pointer;">&#128424; Print / Save Colour PDF</button></div>
  <div class="banner">
    <div class="banner-top"><span>CBSE Class XII Physics (042) · Ch ${topic.chapterNo}: ${escapeHtml(topic.chapterName)}</span><span>${escapeHtml(topic.ncertRef || "")}</span></div>
    <h2>Topic ${escapeHtml(topic.topicCode || "")}: ${escapeHtml(topic.title)}</h2>
    <div class="banner-author"><span><strong>Curated by SUBHAJIT DAS</strong> · PGT Physics, The Future Scholars Academy</span><span>Physics Tuition by Subhajit · &#128222; 8293425307</span></div>
  </div>
  ${topic.realLifeHook ? `<div class="hook"><strong>&#128161; Why It Matters in Real Life:</strong> ${escapeHtml(topic.realLifeHook)}</div>` : ""}
  ${topic.intuition ? `<div class="intuition"><strong>&#129504; 10-Second Mental Picture:</strong> ${escapeHtml(topic.intuition)}</div>` : ""}
  <p style="font-size:10.2pt;">${escapeHtml(topic.conceptSummary)}</p>
  ${diagHtml}
  <h3 style="color:${theme.accent};margin:12px 0 6px;font-size:11.5pt;">&#128214; Board-Ready Concepts &amp; Step-by-Step Derivations</h3>
  <ul>${(topic.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}</ul>
  <div class="box"><strong style="color:${theme.accent};">&#128208; Key NCERT Formulas &amp; Units:</strong><ul>${(topic.formulas || []).map((fm) => `<li><code>${escapeHtml(fm)}</code></li>`).join("")}</ul></div>
  ${topic.boardTrap ? `<div class="trap"><strong>&#9888;&#65039; CBSE Examiner Trap:</strong> ${escapeHtml(topic.boardTrap)}</div>` : ""}
  ${topic.quickCheck ? `<div class="qc"><strong>&#127919; Quick Self-Check:</strong> ${escapeHtml(topic.quickCheck.q)}<br/><strong>Answer:</strong> ${escapeHtml(topic.quickCheck.a)}</div>` : ""}
  <div class="foot"><span><strong>SUBHAJIT DAS</strong> · PGT Physics at "The Future Scholars Academy"</span><span>YouTube: &#2477;&#2503;&#2476;&#2503; &#2470;&#2503;&#2454;&#2503;&#2459;&#2507; ? · Contact: 8293425307</span></div>
</body></html>`);
    win.document.close();
  }

  function render() {
    const countsByCh = {};
    for (const t of allTopics) countsByCh[t.chapterNo] = (countsByCh[t.chapterNo] || 0) + 1;

    const qLower = searchQuery.trim().toLowerCase();
    const visible = allTopics.filter((t) => {
      if (activeChapter !== 0 && t.chapterNo !== activeChapter) return false;
      if (!qLower) return true;
      const hay = `${t.title} ${t.chapterName} ${t.conceptSummary} ${t.realLifeHook || ""} ${t.intuition || ""} ${(t.formulas || []).join(" ")} ${(t.pyqKeywords || []).join(" ")}`.toLowerCase();
      return hay.includes(qLower);
    });

    const diagCount = allTopics.filter((t) => t.diagramType && t.diagramType !== "none").length;

    containerEl.innerHTML = `
      <div class="theory-hub-shell">
        <div class="theory-hub-hero theory-hero-vibrant">
          <div class="theory-hero-left">
            <span class="theory-hero-pill">&#10024; COMPLETE 14-CHAPTER VISUAL MASTER THEORY · CBSE 042</span>
            <h2>Colourful, Story-Driven NCERT Physics Theory &amp; Diagrams</h2>
            <p>Read Physics like an exciting story — every topic pairs a <strong>real-life hook</strong>, a <strong>10-second mental picture</strong>, crisp <strong>NCERT vector diagrams</strong>, board derivations, examiner traps, and an interactive self-check quiz.</p>
            <div class="theory-hero-stats">
              <span class="th-stat-chip">&#128218; <strong>14 / 14</strong> NCERT Chapters</span>
              <span class="th-stat-chip">&#127912; <strong>${allTopics.length}</strong> Colourful Master Notes</span>
              <span class="th-stat-chip">&#128208; <strong>${diagCount}</strong> Linked NCERT Diagrams</span>
            </div>
          </div>

          <div class="theory-mentor-card">
            <div class="th-mentor-badge">AUTHOR &amp; MENTOR</div>
            <div class="th-mentor-name">SUBHAJIT DAS</div>
            <div class="th-mentor-role">PGT Physics · <strong>The Future Scholars Academy</strong></div>
            <div class="th-mentor-sub">Physics Tuition by Subhajit · Barasat</div>
            <div class="th-mentor-links">
              <span>&#128222; 8293425307</span>
              <span>&#183;</span>
              <span>&#9654;&#65039; &#2477;&#2503;&#2476;&#2503; &#2470;&#2503;&#2454;&#2503;&#2459;&#2507; ?</span>
            </div>
            <button type="button" class="btn btn-sm th-syl-btn" id="thOpenSyllabusBtn">&#128216; Official CBSE 042 Syllabus</button>
          </div>
        </div>

        <div class="theory-toolbar">
          <div class="theory-search-wrap">
            <span class="theory-search-icon">&#128269;</span>
            <input type="text" id="thSearchInput" class="theory-search-input" value="${escapeHtml(searchQuery)}" placeholder="Search any concept, law, formula, or diagram (e.g., Gauss, TIR, Bohr, LCR, Rectifier)..." />
            ${searchQuery ? `<button type="button" class="theory-search-clear" id="thSearchClear" aria-label="Clear search">&times;</button>` : ""}
          </div>
        </div>

        <div class="theory-ch-pills">
          <button type="button" class="v-ch-pill ${activeChapter === 0 ? "active" : ""}" data-thch="0">&#127752; All 14 Chapters (${allTopics.length})</button>
          ${Array.from({ length: 14 }, (_, i) => i + 1)
            .map((no) => {
              const cnt = countsByCh[no] || 0;
              return `<button type="button" class="v-ch-pill ${activeChapter === no ? "active" : ""}" data-thch="${no}">Ch ${no} (${cnt})</button>`;
            })
            .join("")}
        </div>

        ${
          visible.length
            ? `<div class="theory-cards-grid">
                ${visible
                  .map((t) => {
                    const theme = getThemeForTopic(t);
                    const matchedPyqs = (questions || []).filter((q) => {
                      if (Number(q.chapter_no) !== t.chapterNo) return false;
                      const hay = `${q.question_text || ""} ${q.topic || ""}`.toLowerCase();
                      return (t.pyqKeywords || []).some((kw) => hay.includes(kw.toLowerCase()));
                    });
                    const diagLegend = t.diagramType ? TEXTBOOK_DIAGRAM_LEGENDS[t.diagramType] || "" : "";
                    const diagHtml =
                      t.diagramType && t.diagramType !== "none"
                        ? `<div class="theory-diag-box">
                            <div class="theory-diag-ribbon">&#128208; NCERT Textbook Diagram · Linked to Theory</div>
                            ${renderTextbookDiagramSvg(t.diagramType)}
                            <div class="theory-diag-cap">${escapeHtml(t.diagramCaption || "")}</div>
                            ${diagLegend ? `<div class="theory-diag-legend">${escapeHtml(diagLegend)}</div>` : ""}
                          </div>`
                        : "";
                    return `
                      <article class="theory-card theory-card-colorful" style="--th-accent:${theme.accent};--th-accent2:${theme.accent2};--th-soft:${theme.soft};--th-border:${theme.border};">
                        <div class="theory-card-topbar"></div>
                        <div class="theory-card-inner">
                          <div class="theory-card-top">
                            <div class="q-action-group" style="gap:6px;">
                              <span class="th-unit-badge">Ch ${t.chapterNo} · ${escapeHtml(t.topicCode || "")}</span>
                              <span class="th-priority-badge">${escapeHtml(t.priority || "High-Yield")}</span>
                            </div>
                            <span class="th-ncert-ref">${escapeHtml(t.ncertRef || "")}</span>
                          </div>

                          <h3 class="theory-card-title">${escapeHtml(t.title)}</h3>
                          <div class="th-ch-subtitle">${escapeHtml(t.chapterName)} · ${escapeHtml(theme.label)}</div>

                          ${
                            t.realLifeHook
                              ? `<div class="theory-hook-box">
                                  <div class="th-box-label">&#128161; Why It Matters in Real Life</div>
                                  <p>${escapeHtml(t.realLifeHook)}</p>
                                </div>`
                              : ""
                          }

                          ${
                            t.intuition
                              ? `<div class="theory-intuition-box">
                                  <div class="th-box-label">&#129504; 10-Second Mental Picture</div>
                                  <p>${escapeHtml(t.intuition)}</p>
                                </div>`
                              : ""
                          }

                          <p class="theory-summary">${escapeHtml(t.conceptSummary)}</p>

                          ${diagHtml}

                          <div class="theory-points">
                            <h4>&#128214; Board-Ready Concepts &amp; Step-by-Step Derivations</h4>
                            <ul>
                              ${(t.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}
                            </ul>
                          </div>

                          <div class="theory-formula-box">
                            <strong>&#128208; Key NCERT Formulas &amp; SI Units</strong>
                            <ul>
                              ${(t.formulas || []).map((fm) => `<li><code>${escapeHtml(fm)}</code></li>`).join("")}
                            </ul>
                          </div>

                          ${
                            t.boardTrap
                              ? `<div class="theory-trap-box"><strong>&#9888;&#65039; CBSE Examiner Trap:</strong> ${escapeHtml(t.boardTrap)}</div>`
                              : ""
                          }

                          ${
                            t.quickCheck
                              ? `<div class="theory-quickcheck-box">
                                  <div class="th-qc-q"><strong>&#127919; Quick Self-Check:</strong> ${escapeHtml(t.quickCheck.q)}</div>
                                  <button type="button" class="th-qc-toggle" data-qc-btn="${escapeHtml(t.id)}">&#128064; Reveal Answer</button>
                                  <div class="th-qc-a" id="qc-ans-${escapeHtml(t.id)}" hidden><strong>&#9989; Answer:</strong> ${escapeHtml(t.quickCheck.a)}</div>
                                </div>`
                              : ""
                          }

                          <div class="theory-author-strip">
                            <span>&#9997;&#65039; Notes by <strong>Subhajit Das</strong> · PGT Physics, The Future Scholars Academy</span>
                            <span>&#128222; 8293425307</span>
                          </div>

                          <div class="theory-card-actions">
                            <button type="button" class="btn btn-secondary btn-sm" data-th-voice="${escapeHtml(t.id)}">&#128266; Listen</button>
                            <button type="button" class="btn btn-secondary btn-sm" data-th-print="${escapeHtml(t.id)}">&#128424; Print Colour Sheet</button>
                            <button type="button" class="btn btn-primary btn-sm" data-th-pyq="${t.chapterNo}" data-th-kw="${escapeHtml((t.pyqKeywords || [])[0] || "")}">
                              &#128221; Practice Linked PYQs (${matchedPyqs.length})
                            </button>
                          </div>
                        </div>
                      </article>`;
                  })
                  .join("")}
              </div>`
            : `<div class="theory-coming-box">
                <h3>&#128269; No matching theory topics for "${escapeHtml(searchQuery)}"</h3>
                <p>Try searching a broader keyword like <strong>Gauss</strong>, <strong>Dipole</strong>, <strong>LCR</strong>, <strong>Prism</strong>, <strong>Bohr</strong>, or <strong>Rectifier</strong>.</p>
                <div class="q-action-group" style="justify-content:center;margin-top:10px;">
                  <button type="button" class="btn btn-primary btn-sm" id="thBackAllBtn">Show All ${allTopics.length} Topics</button>
                </div>
              </div>`
        }
      </div>
    `;

    containerEl.querySelector("#thOpenSyllabusBtn")?.addEventListener("click", () => openOfficialSyllabusModal(escapeHtml));

    const searchInput = containerEl.querySelector("#thSearchInput");
    searchInput?.addEventListener("input", (e) => {
      searchQuery = e.target.value;
      const pos = e.target.selectionStart;
      render();
      const fresh = containerEl.querySelector("#thSearchInput");
      if (fresh) {
        fresh.focus();
        fresh.setSelectionRange(pos, pos);
      }
    });
    containerEl.querySelector("#thSearchClear")?.addEventListener("click", () => {
      searchQuery = "";
      render();
    });

    containerEl.querySelectorAll("[data-thch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = Number(btn.getAttribute("data-thch")) || 0;
        render();
      });
    });

    containerEl.querySelector("#thBackAllBtn")?.addEventListener("click", () => {
      activeChapter = 0;
      searchQuery = "";
      render();
    });

    containerEl.querySelectorAll("[data-qc-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-qc-btn");
        const ans = containerEl.querySelector(`#qc-ans-${CSS.escape(id)}`);
        if (!ans) return;
        const isHidden = ans.hasAttribute("hidden");
        if (isHidden) {
          ans.removeAttribute("hidden");
          btn.innerHTML = "&#128584; Hide Answer";
        } else {
          ans.setAttribute("hidden", "");
          btn.innerHTML = "&#128064; Reveal Answer";
        }
      });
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
        const plain = `${t.title}. ${t.realLifeHook || ""} ${t.intuition || ""} ${t.conceptSummary}. Key board tip: ${t.boardTrap || ""}`;
        btn.disabled = true;
        btn.textContent = "🔊 Loading Voice…";
        await speakWithHumanAiVoice({
          text: plain,
          onStart: () => {
            btn.textContent = "🔊 Speaking…";
          },
          onEnd: () => {
            btn.disabled = false;
            btn.innerHTML = "&#128266; Listen";
          },
          onError: () => {
            btn.disabled = false;
            btn.innerHTML = "&#128266; Listen";
            showToast("Voice playback unavailable right now.");
          },
          showToast
        });
      });
    });
  }

  render();
}
