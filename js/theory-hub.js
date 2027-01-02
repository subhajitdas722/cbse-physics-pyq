/**
 * CBSE Class XII Physics (Code 042) — Official 2026-27 Syllabus Viewer,
 * PYQ-Analyzed Upcoming Important Topics Engine, and Daily Board Theory Hub (v5.9)
 */

import { renderTextbookDiagramSvg, TEXTBOOK_DIAGRAM_LEGENDS } from "./textbook-diagrams.js?v=13.4";
import { speakWithHumanAiVoice } from "./ai-tutor.js?v=13.4";
import { fetchCloudTheoryTopics } from "./firebase-service.js?v=13.4";
import { MASTER_THEORY_TOPICS, UNIT_THEMES } from "./theory-data.js?v=13.4";
import {
  MASTER_THEORY_TOPICS_CLASS11,
  UNIT_THEMES_CLASS11,
  CBSE_SYLLABUS_CLASS11_2026_27
} from "./theory-data-class11.js?v=13.4";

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

  const isClass11 = window.__ACTIVE_CLASS__ === "11";
  const syl = isClass11 ? CBSE_SYLLABUS_CLASS11_2026_27 : CBSE_SYLLABUS_2026_27;
  modal = document.createElement("div");
  modal.id = "cbseSyllabusModal";
  modal.className = "syl-modal-backdrop";
  modal.innerHTML = `
    <div class="syl-modal-card" role="dialog" aria-modal="true" aria-label="Official CBSE Class XII Physics Syllabus 2026-27">
      <div class="syl-modal-head">
        <div>
          <span class="badge badge-blue">OFFICIAL CBSE CURRICULUM ${escapeHtml(syl.session)} · CODE ${escapeHtml(syl.subjectCode)}</span>
          <h3 style="margin:6px 0 2px;">CBSE ${isClass11 ? "Class XI" : "Class XII"} Physics Syllabus &amp; Blueprint</h3>
          <p style="margin:0;font-size:0.84rem;color:var(--muted);">Theory: ${syl.theoryMarks} Marks (3 Hrs) · Practical: ${syl.practicalMarks} Marks · ${isClass11 ? "10 Units" : "9 Units"} · 14 NCERT Chapters</p>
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
   COLOURFUL INTERACTIVE MASTER THEORY HUB (ALL 14 NCERT CHAPTERS · v10.4)
   ============================================================================ */
function getThemeForTopic(topic) {
  if (topic?.unitTheme && UNIT_THEMES_CLASS11[topic.unitTheme]) return UNIT_THEMES_CLASS11[topic.unitTheme];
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

function openDiagramLightbox({ srcPath, svgHtml, title, caption, escapeHtml }) {
  let lb = document.getElementById("thDiagramLightbox");
  if (lb) lb.remove();
  lb = document.createElement("div");
  lb.id = "thDiagramLightbox";
  lb.className = "th-lightbox-backdrop";
  lb.innerHTML = `
    <div class="th-lightbox-card" role="dialog" aria-modal="true" aria-label="${escapeHtml(title || "Physics Diagram")}">
      <div class="th-lightbox-head">
        <div>
          <span class="th-lb-pill">&#128208; HIGH-DEFINITION PHYSICS DIAGRAM</span>
          <h4 style="margin:4px 0 0;color:#f8fafc;">${escapeHtml(title || "")}</h4>
        </div>
        <button type="button" class="th-lb-close" id="thLbCloseBtn" aria-label="Close diagram">&times;</button>
      </div>
      <div class="th-lightbox-stage">
        ${srcPath ? `<img src="./${escapeHtml(srcPath)}?v=13.4" alt="${escapeHtml(caption || title)}" />` : svgHtml || ""}
      </div>
      ${caption ? `<div class="th-lightbox-cap">${escapeHtml(caption)}</div>` : ""}
    </div>
  `;
  document.body.appendChild(lb);
  const close = () => lb.remove();
  lb.querySelector("#thLbCloseBtn")?.addEventListener("click", close);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  const escHandler = (e) => { if (e.key === "Escape") { close(); window.removeEventListener("keydown", escHandler); } };
  window.addEventListener("keydown", escHandler);
}

function renderKatexFallback(el) {
  if (!el || !window.katex || typeof window.katex.renderToString !== "function") return false;
  const skipTags = new Set(["SCRIPT", "NOSCRIPT", "STYLE", "TEXTAREA", "PRE", "OPTION", "SVG"]);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.includes("$")) return NodeFilter.FILTER_REJECT;
      let p = node.parentNode;
      while (p && p !== el) {
        if (skipTags.has(p.nodeName) || (p.classList && p.classList.contains("katex"))) {
          return NodeFilter.FILTER_REJECT;
        }
        p = p.parentNode;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  let cur;
  while ((cur = walker.nextNode())) nodes.push(cur);
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  for (const textNode of nodes) {
    const raw = textNode.nodeValue;
    if (!mathRegex.test(raw)) continue;
    mathRegex.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let m;
    while ((m = mathRegex.exec(raw)) !== null) {
      if (m.index > lastIdx) {
        frag.appendChild(document.createTextNode(raw.slice(lastIdx, m.index)));
      }
      const isDisplay = m[1] !== undefined;
      const expr = (isDisplay ? m[1] : m[2]).trim();
      const span = document.createElement("span");
      try {
        span.innerHTML = window.katex.renderToString(expr, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: "ignore"
        });
      } catch (_) {
        span.textContent = m[0];
      }
      frag.appendChild(span);
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < raw.length) {
      frag.appendChild(document.createTextNode(raw.slice(lastIdx)));
    }
    textNode.parentNode?.replaceChild(frag, textNode);
  }
  return true;
}

function renderKatexIn(el, attempt = 0) {
  if (!el) return;
  try {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "option"],
        throwOnError: false
      });
      return;
    }
    if (window.katex && typeof window.katex.renderToString === "function") {
      renderKatexFallback(el);
      return;
    }
    if (attempt < 15) {
      window.setTimeout(() => renderKatexIn(el, attempt + 1), 200);
    }
  } catch (_) {}
}

export async function mountTheoryHub({
  containerEl,
  questions,
  escapeHtml,
  showToast,
  onPracticeTopic
}) {
  if (!containerEl) return;

  const isClass11 = window.__ACTIVE_CLASS__ === "11";
  const classLabel = isClass11 ? "Class XI" : "Class XII";
  const masteryKey = `cbse_phy_theory_mastered_${isClass11 ? "11" : "12"}`;
  let masteredSet = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem(masteryKey) || "[]");
    if (Array.isArray(saved)) masteredSet = new Set(saved);
  } catch (_) {}

  function saveMastered() {
    try { localStorage.setItem(masteryKey, JSON.stringify([...masteredSet])); } catch (_) {}
  }

  const cloudTopics = isClass11 ? [] : await fetchCloudTheoryTopics();
  const seedList = isClass11 ? MASTER_THEORY_TOPICS_CLASS11 : SEED_THEORY_TOPICS;
  const mergedMap = new Map();
  for (const t of seedList) mergedMap.set(t.id, t);
  for (const ct of cloudTopics || []) mergedMap.set(ct.id, ct);

  const allTopics = [...mergedMap.values()].sort((a, b) => {
    if (a.chapterNo !== b.chapterNo) return a.chapterNo - b.chapterNo;
    return String(a.topicCode || a.title).localeCompare(String(b.topicCode || b.title));
  });

  let activeChapter = 0; // 0 = All 14 chapters
  let activeFilter = "all"; // all | must | mastered | remaining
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
      topic.diagramPath
        ? `<div class="diag"><img src="./${escapeHtml(topic.diagramPath)}?v=13.4" alt="${escapeHtml(topic.diagramCaption || topic.title)}" style="max-width:100%;height:auto;border-radius:10px;display:block;margin:0 auto;" /><div class="cap">${escapeHtml(topic.diagramCaption || "")}</div></div>`
        : topic.diagramType && topic.diagramType !== "none"
        ? `<div class="diag">${renderTextbookDiagramSvg(topic.diagramType)}<div class="cap">${escapeHtml(topic.diagramCaption || "")}</div>${legend ? `<div class="legend">${escapeHtml(legend)}</div>` : ""}</div>`
        : "";
    const derivHtml = Array.isArray(topic.derivationSteps) && topic.derivationSteps.length
      ? `<div class="deriv"><strong>&#128300; Step-by-Step Derivation Walkthrough:</strong><ol>${topic.derivationSteps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ol></div>`
      : "";
    const exHtml = topic.workedExample
      ? `<div class="wex"><strong>&#129514; Solved Competency Example:</strong><p><strong>Q:</strong> ${escapeHtml(topic.workedExample.problem)}</p><p><strong>Solution:</strong> ${escapeHtml(topic.workedExample.solution)}</p><p class="wex-ans"><strong>Final Answer:</strong> ${escapeHtml(topic.workedExample.answer)}</p></div>`
      : "";
    win.document.write(`<!DOCTYPE html>
<html><head><meta charset="UTF-8" /><title>Ch ${topic.chapterNo} · ${escapeHtml(topic.title)} — Subhajit Das</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],ignoredTags:['script','noscript','style','textarea','pre','option'],throwOnError:false});"></script>
<style>
  @page { size: A4; margin: 12mm; }
  body { font-family: "Segoe UI", system-ui, -apple-system, sans-serif; color: #0f172a; line-height: 1.55; max-width: 790px; margin: 0 auto; padding: 14px; }
  .banner { background: linear-gradient(135deg, ${theme.accent}, ${theme.accent2}); color: #fff; border-radius: 12px; padding: 15px 18px; margin-bottom: 14px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .banner-top { display: flex; justify-content: space-between; font-size: 9.5pt; opacity: 0.94; margin-bottom: 4px; }
  .banner h2 { margin: 2px 0 4px; font-size: 15.5pt; }
  .banner-author { font-size: 9pt; opacity: 0.95; border-top: 1px solid rgba(255,255,255,0.28); padding-top: 6px; margin-top: 6px; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; }
  .hook { background: ${theme.soft}; border-left: 4px solid ${theme.accent}; padding: 9px 13px; border-radius: 7px; margin: 10px 0; font-size: 9.8pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .intuition { background: #ecfdf5; border-left: 4px solid #10b981; padding: 8px 13px; border-radius: 7px; margin: 10px 0; font-size: 9.8pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .diag { text-align: center; margin: 12px 0; padding: 10px; border: 1.5px solid ${theme.border}; border-radius: 10px; background: #fff; }
  .exam-svg-diag { max-width: 400px; height: auto; }
  .cap { font-size: 9pt; font-style: italic; color: #334155; margin-top: 5px; }
  .legend { font-size: 8.8pt; font-weight: 600; color: ${theme.accent}; margin-top: 3px; }
  .deriv { background: #eef2ff; border: 1.5px solid #c7d2fe; padding: 9px 14px; border-radius: 8px; margin: 11px 0; font-size: 9.8pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .deriv ol { margin: 6px 0 0; padding-left: 20px; }
  .deriv li { margin-bottom: 4px; }
  .wex { background: #f0fdfa; border: 1.5px solid #99f6e4; padding: 9px 14px; border-radius: 8px; margin: 11px 0; font-size: 9.8pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .wex p { margin: 4px 0; }
  .wex-ans { color: #065f46; font-weight: 700; }
  .box { border: 1.5px solid ${theme.border}; background: ${theme.soft}; padding: 9px 14px; border-radius: 8px; margin: 11px 0; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .trap { border-left: 4px solid #d97706; padding: 9px 13px; background: #fffbeb; border-radius: 6px; margin-top: 10px; font-size: 9.6pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .qc { border: 1px dashed ${theme.accent}; padding: 9px 13px; border-radius: 6px; margin-top: 10px; font-size: 9.6pt; }
  .foot { margin-top: 16px; border-top: 2px solid ${theme.accent}; padding-top: 7px; font-size: 9pt; color: #334155; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; }
  ul { margin: 6px 0; padding-left: 20px; }
  li { margin-bottom: 4px; font-size: 9.8pt; }
  code { background: #f1f5f9; padding: 1px 4px; border-radius: 4px; font-size: 9.3pt; }
  @media print { .no-print { display: none; } }
</style></head><body>
  <div class="no-print" style="text-align:right;margin-bottom:10px;"><button onclick="window.print()" style="padding:7px 14px;border-radius:7px;border:none;background:${theme.accent};color:#fff;font-weight:700;cursor:pointer;">&#128424; Print / Save Colour PDF</button></div>
  <div class="banner">
    <div class="banner-top"><span>CBSE ${classLabel} Physics (042) · Ch ${topic.chapterNo}: ${escapeHtml(topic.chapterName)}</span><span>${escapeHtml(topic.ncertRef || "")}</span></div>
    <h2>Topic ${escapeHtml(topic.topicCode || "")}: ${escapeHtml(topic.title)}</h2>
    <div class="banner-author"><span><strong>Curated by SUBHAJIT DAS</strong> · Physics Tuition by Subhajit</span><span>SERIES: PHY-042 · &#128222; 8293425307</span></div>
  </div>
  ${topic.realLifeHook ? `<div class="hook"><strong>&#128161; Why It Matters in Real Life:</strong> ${escapeHtml(topic.realLifeHook)}</div>` : ""}
  ${topic.intuition ? `<div class="intuition"><strong>&#129504; 10-Second Mental Picture:</strong> ${escapeHtml(topic.intuition)}</div>` : ""}
  <p style="font-size:10pt;">${escapeHtml(topic.conceptSummary)}</p>
  ${diagHtml}
  ${derivHtml}
  <h3 style="color:${theme.accent};margin:12px 0 6px;font-size:11.5pt;">&#128214; Board-Ready Concepts &amp; Key Insights</h3>
  <ul>${(topic.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}</ul>
  <div class="box"><strong style="color:${theme.accent};">&#128208; Key NCERT Formulas &amp; SI Units:</strong><ul>${(topic.formulas || []).map((fm) => `<li><code>${escapeHtml(fm)}</code></li>`).join("")}</ul></div>
  ${exHtml}
  ${topic.boardTrap ? `<div class="trap"><strong>&#9888;&#65039; CBSE Examiner Trap:</strong> ${escapeHtml(topic.boardTrap)}</div>` : ""}
  ${topic.quickCheck ? `<div class="qc"><strong>&#127919; Quick Self-Check:</strong> ${escapeHtml(topic.quickCheck.q)}<br/><strong>Answer:</strong> ${escapeHtml(topic.quickCheck.a)}</div>` : ""}
  <div class="foot"><span><strong>SUBHAJIT DAS</strong> · Physics Tuition by Subhajit</span><span>SERIES: PHY-042 · Contact: 8293425307</span></div>
</body></html>`);
    win.document.close();
  }


  // ========================================================================
  // v13.1: HANDS-FREE HOURLY AUTO-UNLOCK DRIP SCHEDULER (Client-Side Zero-Cost)
  // ========================================================================
  const DRIP_CFG_PREFIX = "cbse_phy_v131_drip_cfg_";
  const DEFAULT_DRIP_START = "2026-12-31T05:30:00.000Z"; // 11:00 AM IST
  const INITIAL_UNLOCKED_COUNT = 6;

  function loadDripCfg() {
    try {
      const saved = JSON.parse(localStorage.getItem(DRIP_CFG_PREFIX + activeClass) || "null");
      if (saved && typeof saved === "object") {
        return {
          enabled: saved.enabled !== false,
          startIso: saved.startIso || DEFAULT_DRIP_START,
          intervalMin: Number(saved.intervalMin) || 60
        };
      }
    } catch (_) {}
    return { enabled: true, startIso: DEFAULT_DRIP_START, intervalMin: 60 };
  }

  let dripCfg = loadDripCfg();
  let dripTimerHandle = null;

  function saveDripCfg() {
    try {
      localStorage.setItem(DRIP_CFG_PREFIX + activeClass, JSON.stringify(dripCfg));
    } catch (_) {}
  }

  function computeDripState(totalCount) {
    if (!dripCfg.enabled) {
      return { unlockedCount: totalCount, nextUnlockMs: 0, nextIndex: -1 };
    }
    const startMs = new Date(dripCfg.startIso).getTime() || Date.now();
    const stepMs = Math.max(1, dripCfg.intervalMin) * 60 * 1000;
    const elapsed = Math.max(0, Date.now() - startMs);
    const stepsPassed = Math.floor(elapsed / stepMs);
    const unlockedCount = Math.min(totalCount, INITIAL_UNLOCKED_COUNT + stepsPassed);
    if (unlockedCount >= totalCount) {
      return { unlockedCount: totalCount, nextUnlockMs: 0, nextIndex: -1 };
    }
    const nextSlot = unlockedCount - INITIAL_UNLOCKED_COUNT + 1;
    const nextUnlockAt = startMs + nextSlot * stepMs;
    return {
      unlockedCount,
      nextUnlockMs: Math.max(0, nextUnlockAt - Date.now()),
      nextIndex: unlockedCount
    };
  }

  function formatCountdown(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    if (hrs > 0) return `${hrs}h ${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
    return `${String(mins).padStart(2, "0")}m ${String(secs).padStart(2, "0")}s`;
  }

  function buildInteractiveToolkitHtml(t) {
    const formulas = Array.isArray(t.formulas) ? t.formulas : [];
    const steps = Array.isArray(t.derivationSteps) && t.derivationSteps.length
      ? t.derivationSteps
      : (Array.isArray(t.keyPoints) ? t.keyPoints.slice(0, 4) : []);
    const tid = escapeHtml(t.id);

    const recallChips = formulas.slice(0, 4).map((fm, idx) => {
      const cleanFm = String(fm || "");
      const parts = cleanFm.split("=");
      const lhs = parts.length > 1 ? parts[0].trim() : `Formula ${idx + 1}`;
      return `
        <button type="button" class="th-recall-chip" data-recall-chip="${tid}_${idx}" data-revealed="0">
          <span class="th-rc-front">🧠 Recall: <strong>${escapeHtml(lhs)}</strong> = <em>[Tap to Reveal]</em></span>
          <span class="th-rc-back hidden">✅ <code>${escapeHtml(cleanFm)}</code></span>
        </button>
      `;
    }).join("");

    const trainerSteps = steps.map((st, idx) => `
      <div class="th-step-item ${idx === 0 ? "" : "hidden"}" data-step-idx="${idx}">
        <span class="th-step-num">Step ${idx + 1}</span>
        <div class="th-step-text">${st}</div>
      </div>
    `).join("");

    return `
      <div class="th-interactive-toolkit" data-toolkit-id="${tid}">
        <div class="th-it-head">
          <span>⚡ Interactive Subtopic Lab — Active Recall &amp; Step Trainer</span>
          <span class="th-it-pill">Hands-On Study</span>
        </div>
        ${recallChips ? `
          <div class="th-it-section">
            <div class="th-it-label">1. Tap-to-Reveal Formula Recall:</div>
            <div class="th-recall-grid">${recallChips}</div>
          </div>
        ` : ""}
        ${steps.length > 1 ? `
          <div class="th-it-section" data-step-trainer="${tid}" data-step-cur="1" data-step-total="${steps.length}">
            <div class="th-it-label">2. Step-by-Step Board Recall Trainer (<span class="th-step-counter">1 / ${steps.length}</span>):</div>
            <div class="th-step-list">${trainerSteps}</div>
            <div class="th-step-controls">
              <button type="button" class="btn btn-primary btn-sm" data-step-next="${tid}">Reveal Next Step →</button>
              <button type="button" class="btn btn-secondary btn-sm" data-step-all="${tid}">Show All</button>
              <button type="button" class="btn btn-secondary btn-sm" data-step-reset="${tid}">Reset</button>
            </div>
          </div>
        ` : ""}
      </div>
    `;
  }

  function render() {
    if (dripTimerHandle) {
      clearInterval(dripTimerHandle);
      dripTimerHandle = null;
    }
    const dripState = computeDripState(allTopics.length);
    const topicIndexMap = new Map(allTopics.map((t, idx) => [t.id, idx]));
    const nextTopicObj = dripState.nextIndex >= 0 ? allTopics[dripState.nextIndex] : null;
    const dripBannerHtml = `
      <div class="th-drip-banner">
        <div class="th-drip-left">
          <span class="th-drip-badge">${dripCfg.enabled ? "⏱️ HOURLY AUTO-UNLOCK LIVE" : "🔓 FULL LIBRARY UNLOCKED"}</span>
          <div class="th-drip-info">
            <strong>${dripState.unlockedCount} / ${allTopics.length} ${classLabel} Subtopics Unlocked</strong>
            ${
              dripCfg.enabled && nextTopicObj
                ? `<span>Next auto-unlock in <strong id="thDripCountdown">${formatCountdown(dripState.nextUnlockMs)}</strong> &rarr; <em>Ch ${nextTopicObj.chapterNo}: ${escapeHtml(nextTopicObj.title)}</em></span>`
                : `<span>All ${allTopics.length} visual subtopics with diagrams &amp; interactive labs are live!</span>`
            }
          </div>
        </div>
        <div class="th-drip-controls">
          <select id="thDripIntervalSel" class="th-drip-select" title="Auto-unlock interval">
            <option value="60" ${dripCfg.intervalMin === 60 ? "selected" : ""}>Every 1 Hour</option>
            <option value="120" ${dripCfg.intervalMin === 120 ? "selected" : ""}>Every 2 Hours</option>
            <option value="360" ${dripCfg.intervalMin === 360 ? "selected" : ""}>Every 6 Hours</option>
            <option value="1440" ${dripCfg.intervalMin === 1440 ? "selected" : ""}>Every 24 Hours</option>
          </select>
          <button type="button" class="btn btn-sm ${dripCfg.enabled ? "btn-primary" : "btn-secondary"}" id="thDripToggleBtn">
            ${dripCfg.enabled ? "🔓 Unlock All Now" : "⏱️ Enable Hourly Drip"}
          </button>
        </div>
      </div>
    `;
    const countsByCh = {};
    for (const t of allTopics) countsByCh[t.chapterNo] = (countsByCh[t.chapterNo] || 0) + 1;

    const masteredCount = allTopics.filter((t) => masteredSet.has(t.id)).length;
    const masteryPct = allTopics.length ? Math.round((masteredCount / allTopics.length) * 100) : 0;

    const qLower = searchQuery.trim().toLowerCase();
    const visible = allTopics.filter((t) => {
      if (activeChapter !== 0 && t.chapterNo !== activeChapter) return false;
      if (activeFilter === "must" && !String(t.priority || "").toLowerCase().includes("must")) return false;
      if (activeFilter === "mastered" && !masteredSet.has(t.id)) return false;
      if (activeFilter === "remaining" && masteredSet.has(t.id)) return false;
      if (!qLower) return true;
      const hay = `${t.title} ${t.chapterName} ${t.conceptSummary} ${t.realLifeHook || ""} ${t.intuition || ""} ${(t.formulas || []).join(" ")} ${(t.derivationSteps || []).join(" ")} ${(t.examMemoryMap || []).join(" ")} ${(t.pyqKeywords || []).join(" ")}`.toLowerCase();
      return hay.includes(qLower);
    });

    const diagCount = allTopics.filter((t) => t.diagramPath || (t.diagramType && t.diagramType !== "none")).length;
    const exampleCount = allTopics.filter((t) => t.workedExample).length;

    containerEl.innerHTML = `
      <div class="theory-hub-shell">
        <div class="theory-hub-hero theory-hero-vibrant theory-hero-v104">
          <div class="theory-hero-left">
            <span class="theory-hero-pill">&#10024; ${classLabel.toUpperCase()} VISUAL MASTER THEORY · CBSE CODE 042</span>
            <h2>Ultra-Detailed Colourful Physics Theory &amp; Realistic Diagrams</h2>
            <p>Master every NCERT chapter with <strong>studio-lit realistic diagrams (click to zoom)</strong>, colour-coded <strong>step-by-step derivations</strong>, <strong>solved competency numericals</strong>, memory chips, examiner traps, and self-check quizzes.</p>
            <div class="theory-hero-stats">
              <span class="th-stat-chip">&#128218; <strong>14 / 14</strong> Chapters</span>
              <span class="th-stat-chip">&#127912; <strong>${allTopics.length}</strong> Visual Modules</span>
              <span class="th-stat-chip">&#128208; <strong>${diagCount}</strong> Realistic Diagrams</span>
              ${exampleCount ? `<span class="th-stat-chip">&#129514; <strong>${exampleCount}</strong> Solved Numericals</span>` : ""}
            </div>
            <div class="th-mastery-bar-wrap">
              <div class="th-mastery-bar-head">
                <span>&#127942; Your ${classLabel} Theory Mastery Progress</span>
                <strong>${masteredCount} / ${allTopics.length} Mastered (${masteryPct}%)</strong>
              </div>
              <div class="th-mastery-track">
                <div class="th-mastery-fill" style="width:${masteryPct}%"></div>
              </div>
            </div>
          </div>

          <div class="theory-mentor-card">
            <div class="th-mentor-badge">AUTHOR &amp; MENTOR</div>
            <div class="th-mentor-name">SUBHAJIT DAS</div>
            <div class="th-mentor-role"><strong>Physics Tuition by Subhajit</strong></div>
            <div class="th-mentor-sub">CBSE ${classLabel} Physics · SERIES: PHY-042</div>
            <div class="th-mentor-links">
              <span>&#128222; 8293425307</span>
            </div>
            <button type="button" class="btn btn-sm th-syl-btn" id="thOpenSyllabusBtn">&#128216; Official CBSE 042 Syllabus</button>
          </div>
        </div>

        ${dripBannerHtml}

        <div class="theory-toolbar theory-toolbar-v104">
          <div class="theory-search-wrap">
            <span class="theory-search-icon">&#128269;</span>
            <input type="text" id="thSearchInput" class="theory-search-input" value="${escapeHtml(searchQuery)}" placeholder="Search any concept, derivation, formula, or diagram (e.g., Projectile, Bernoulli, Carnot, SHM, Gauss)..." />
            ${searchQuery ? `<button type="button" class="theory-search-clear" id="thSearchClear" aria-label="Clear search">&times;</button>` : ""}
          </div>
          <div class="th-filter-pills">
            <button type="button" class="th-f-pill ${activeFilter === "all" ? "active" : ""}" data-thfilter="all">All (${allTopics.length})</button>
            <button type="button" class="th-f-pill ${activeFilter === "must" ? "active" : ""}" data-thfilter="must">&#128293; Must-Do Core</button>
            <button type="button" class="th-f-pill ${activeFilter === "mastered" ? "active" : ""}" data-thfilter="mastered">&#9989; Mastered (${masteredCount})</button>
            <button type="button" class="th-f-pill ${activeFilter === "remaining" ? "active" : ""}" data-thfilter="remaining">&#128214; Remaining (${allTopics.length - masteredCount})</button>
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
            ? `<div class="theory-cards-grid theory-cards-grid-v104">
                ${visible
                  .map((t) => {
                    const theme = getThemeForTopic(t);
                    const tIdx = topicIndexMap.get(t.id) ?? 0;
                    if (dripCfg.enabled && tIdx >= dripState.unlockedCount) {
                      const slotsAhead = tIdx - dripState.unlockedCount;
                      const unlockInMs = dripState.nextUnlockMs + slotsAhead * dripCfg.intervalMin * 60 * 1000;
                      return `
                        <article class="theory-card th-locked-card" style="--th-accent:${theme.accent};--th-accent2:${theme.accent2};">
                          <div class="th-locked-overlay">
                            <span class="th-locked-badge">🔒 AUTO-UNLOCKS IN ${formatCountdown(unlockInMs)}</span>
                            <h3>Ch ${t.chapterNo} · ${escapeHtml(t.title)}</h3>
                            <p>${escapeHtml((t.conceptSummary || "").slice(0, 115))}…</p>
                            <div class="th-locked-meta">
                              <span>📐 Includes Visual Diagram</span>
                              <span>⚡ Interactive Formula &amp; Step Lab</span>
                            </div>
                          </div>
                        </article>`;
                    }
                    const isMastered = masteredSet.has(t.id);
                    const matchedPyqs = (questions || []).filter((q) => {
                      if (Number(q.chapter_no) !== t.chapterNo) return false;
                      const hay = `${q.question_text || ""} ${q.topic || ""}`.toLowerCase();
                      return (t.pyqKeywords || []).some((kw) => hay.includes(kw.toLowerCase()));
                    });
                    const diagLegend = t.diagramType ? TEXTBOOK_DIAGRAM_LEGENDS[t.diagramType] || "" : "";
                    const diagHtml =
                      t.diagramPath
                        ? `<div class="theory-diag-box theory-diag-studio">
                            <div class="theory-diag-head-row">
                              <span class="theory-diag-ribbon">&#128208; Realistic Studio Physics Diagram</span>
                              <button type="button" class="th-zoom-btn" data-zoom-id="${escapeHtml(t.id)}">&#128269; Zoom HD</button>
                            </div>
                            <img src="./${escapeHtml(t.diagramPath)}?v=13.4" alt="${escapeHtml(t.diagramCaption || t.title)}" loading="lazy" class="th-clickable-diag" data-zoom-id="${escapeHtml(t.id)}" />
                            <div class="theory-diag-cap">${escapeHtml(t.diagramCaption || "")}</div>
                          </div>`
                        : t.diagramType && t.diagramType !== "none"
                        ? `<div class="theory-diag-box theory-diag-studio">
                            <div class="theory-diag-head-row">
                              <span class="theory-diag-ribbon">&#128208; NCERT Textbook Diagram</span>
                              <button type="button" class="th-zoom-btn" data-zoom-id="${escapeHtml(t.id)}">&#128269; Zoom HD</button>
                            </div>
                            <div class="th-clickable-diag" data-zoom-id="${escapeHtml(t.id)}">${renderTextbookDiagramSvg(t.diagramType)}</div>
                            <div class="theory-diag-cap">${escapeHtml(t.diagramCaption || "")}</div>
                            ${diagLegend ? `<div class="theory-diag-legend">${escapeHtml(diagLegend)}</div>` : ""}
                          </div>`
                        : "";

                    const memoryChipsHtml = Array.isArray(t.examMemoryMap) && t.examMemoryMap.length
                      ? `<div class="th-memory-chips">
                          ${t.examMemoryMap.map((chip) => `<span class="th-mem-chip">&#9889; ${escapeHtml(chip)}</span>`).join("")}
                        </div>`
                      : "";

                    const derivationHtml = Array.isArray(t.derivationSteps) && t.derivationSteps.length
                      ? `<div class="th-derivation-box">
                          <div class="th-box-label" style="color:#4338ca;">&#128300; Step-by-Step Derivation &amp; Core Proof</div>
                          <ol class="th-deriv-list">
                            ${t.derivationSteps.map((st, idx) => `<li><span class="th-step-num">${idx + 1}</span><span>${escapeHtml(st)}</span></li>`).join("")}
                          </ol>
                        </div>`
                      : "";

                    const workedExHtml = t.workedExample
                      ? `<div class="th-worked-ex-box">
                          <div class="th-box-label" style="color:#0f766e;">&#129514; Solved Competency Example</div>
                          <div class="th-wex-q"><strong>Problem:</strong> ${escapeHtml(t.workedExample.problem)}</div>
                          <div class="th-wex-sol"><strong>Solution:</strong> ${escapeHtml(t.workedExample.solution)}</div>
                          <div class="th-wex-ans">&#9989; <strong>Answer:</strong> ${escapeHtml(t.workedExample.answer)}</div>
                        </div>`
                      : "";

                    return `
                      <article class="theory-card theory-card-colorful theory-card-v104 ${isMastered ? "th-is-mastered" : ""}" style="--th-accent:${theme.accent};--th-accent2:${theme.accent2};--th-soft:${theme.soft};--th-border:${theme.border};">
                        <div class="theory-card-banner-v104">
                          <div class="theory-card-top">
                            <div class="q-action-group" style="gap:6px;">
                              <span class="th-unit-badge-light">Ch ${t.chapterNo} · ${escapeHtml(t.topicCode || "")}</span>
                              <span class="th-priority-badge-light">${escapeHtml(t.priority || "High-Yield")}</span>
                            </div>
                            <button type="button" class="th-master-btn ${isMastered ? "done" : ""}" data-master-id="${escapeHtml(t.id)}">
                              ${isMastered ? "&#9989; Mastered" : "&#9711; Mark Mastered"}
                            </button>
                          </div>
                          <h3 class="theory-card-title-v104">${escapeHtml(t.title)}</h3>
                          <div class="th-ch-subtitle-v104">
                            <span>${escapeHtml(t.chapterName)} · ${escapeHtml(theme.label)}</span>
                            <span>${escapeHtml(t.ncertRef || "")}</span>
                          </div>
                        </div>

                        <div class="theory-card-inner">
                          ${memoryChipsHtml}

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

                          ${derivationHtml}

                          <div class="theory-points">
                            <h4>&#128214; Board-Ready Deep Concepts &amp; Insights</h4>
                            <ul>
                              ${(t.keyPoints || []).map((kp) => `<li>${kp}</li>`).join("")}
                            </ul>
                          </div>

                          <div class="theory-formula-box theory-formula-vault">
                            <strong>&#128208; Formula Vault &amp; SI Units</strong>
                            <ul>
                              ${(t.formulas || []).map((fm) => `<li><code>${escapeHtml(fm)}</code></li>`).join("")}
                            </ul>
                          </div>

                          ${workedExHtml}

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

                          ${buildInteractiveToolkitHtml(t)}

                          <div class="theory-author-strip">
                            <span>&#9997;&#65039; Notes by <strong>Subhajit Das</strong> · Physics Tuition by Subhajit</span>
                            <span>&#128222; 8293425307</span>
                          </div>

                          <div class="theory-card-actions">
                            <button type="button" class="btn btn-secondary btn-sm" data-th-voice="${escapeHtml(t.id)}">&#128266; Listen</button>
                            <button type="button" class="btn btn-secondary btn-sm" data-th-print="${escapeHtml(t.id)}">&#128424; Print Colour PDF</button>
                            <button type="button" class="btn btn-primary btn-sm" data-th-pyq="${t.chapterNo}" data-th-kw="${escapeHtml((t.pyqKeywords || [])[0] || "")}">
                              &#128221; Practice Questions (${matchedPyqs.length})
                            </button>
                          </div>
                        </div>
                      </article>`;
                  })
                  .join("")}
              </div>`
            : `<div class="theory-coming-box">
                <h3>&#128269; No matching theory topics for your current filter</h3>
                <p>Try clearing the filter or searching a broader physics keyword.</p>
                <div class="q-action-group" style="justify-content:center;margin-top:10px;">
                  <button type="button" class="btn btn-primary btn-sm" id="thBackAllBtn">Show All ${allTopics.length} Topics</button>
                </div>
              </div>`
        }
      </div>
    `;

    renderKatexIn(containerEl);

    // v13.1: Live Hourly Drip Countdown + Auto-Unlock at 00:00
    containerEl.querySelector("#thDripToggleBtn")?.addEventListener("click", () => {
      dripCfg.enabled = !dripCfg.enabled;
      saveDripCfg();
      showToast(dripCfg.enabled ? "Hourly Auto-Unlock Drip enabled!" : "All Theory Subtopics unlocked!");
      render();
    });
    containerEl.querySelector("#thDripIntervalSel")?.addEventListener("change", (e) => {
      dripCfg.intervalMin = Number(e.target.value) || 60;
      saveDripCfg();
      showToast(`Auto-unlock interval set to every ${dripCfg.intervalMin >= 60 ? (dripCfg.intervalMin / 60) + " hour(s)" : dripCfg.intervalMin + " min"}.`);
      render();
    });
    if (dripCfg.enabled && dripState.nextUnlockMs > 0) {
      dripTimerHandle = setInterval(() => {
        const cdEl = containerEl.querySelector("#thDripCountdown");
        if (!cdEl || !document.body.contains(cdEl)) {
          clearInterval(dripTimerHandle);
          dripTimerHandle = null;
          return;
        }
        const live = computeDripState(allTopics.length);
        if (live.unlockedCount > dripState.unlockedCount) {
          clearInterval(dripTimerHandle);
          dripTimerHandle = null;
          showToast("🎉 New Theory Subtopic automatically unlocked!");
          render();
          return;
        }
        cdEl.textContent = formatCountdown(live.nextUnlockMs);
      }, 1000);
    }

    // v13.1: Interactive Formula Recall Flip-Chips
    containerEl.querySelectorAll("[data-recall-chip]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const isRev = chip.getAttribute("data-revealed") === "1";
        chip.setAttribute("data-revealed", isRev ? "0" : "1");
        chip.classList.toggle("is-revealed", !isRev);
        chip.querySelector(".th-rc-front")?.classList.toggle("hidden", !isRev);
        chip.querySelector(".th-rc-back")?.classList.toggle("hidden", isRev);
        if (!isRev) renderKatexIn(chip);
      });
    });

    // v13.1: Interactive Step-by-Step Derivation Trainer
    containerEl.querySelectorAll("[data-step-next]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-step-next");
        const box = containerEl.querySelector(`[data-step-trainer="${tid}"]`);
        if (!box) return;
        const total = Number(box.getAttribute("data-step-total") || 1);
        let cur = Number(box.getAttribute("data-step-cur") || 1);
        if (cur < total) cur += 1;
        box.setAttribute("data-step-cur", String(cur));
        box.querySelectorAll("[data-step-idx]").forEach((el) => {
          el.classList.toggle("hidden", Number(el.getAttribute("data-step-idx")) >= cur);
        });
        const cnt = box.querySelector(".th-step-counter");
        if (cnt) cnt.textContent = `${cur} / ${total}`;
        renderKatexIn(box);
      });
    });
    containerEl.querySelectorAll("[data-step-all]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-step-all");
        const box = containerEl.querySelector(`[data-step-trainer="${tid}"]`);
        if (!box) return;
        const total = Number(box.getAttribute("data-step-total") || 1);
        box.setAttribute("data-step-cur", String(total));
        box.querySelectorAll("[data-step-idx]").forEach((el) => el.classList.remove("hidden"));
        const cnt = box.querySelector(".th-step-counter");
        if (cnt) cnt.textContent = `${total} / ${total}`;
        renderKatexIn(box);
      });
    });
    containerEl.querySelectorAll("[data-step-reset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tid = btn.getAttribute("data-step-reset");
        const box = containerEl.querySelector(`[data-step-trainer="${tid}"]`);
        if (!box) return;
        const total = Number(box.getAttribute("data-step-total") || 1);
        box.setAttribute("data-step-cur", "1");
        box.querySelectorAll("[data-step-idx]").forEach((el) => {
          el.classList.toggle("hidden", Number(el.getAttribute("data-step-idx")) >= 1);
        });
        const cnt = box.querySelector(".th-step-counter");
        if (cnt) cnt.textContent = `1 / ${total}`;
      });
    });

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

    containerEl.querySelectorAll("[data-thfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.getAttribute("data-thfilter") || "all";
        render();
      });
    });

    containerEl.querySelectorAll("[data-thch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeChapter = Number(btn.getAttribute("data-thch")) || 0;
        render();
      });
    });

    containerEl.querySelector("#thBackAllBtn")?.addEventListener("click", () => {
      activeChapter = 0;
      activeFilter = "all";
      searchQuery = "";
      render();
    });

    containerEl.querySelectorAll("[data-master-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-master-id");
        if (!id) return;
        if (masteredSet.has(id)) {
          masteredSet.delete(id);
          showToast("Removed from Mastered topics.");
        } else {
          masteredSet.add(id);
          showToast("Topic marked as Mastered! 🎉");
        }
        saveMastered();
        render();
      });
    });

    containerEl.querySelectorAll("[data-zoom-id]").forEach((el) => {
      el.addEventListener("click", () => {
        const t = allTopics.find((x) => x.id === el.getAttribute("data-zoom-id"));
        if (!t) return;
        openDiagramLightbox({
          srcPath: t.diagramPath || "",
          svgHtml: !t.diagramPath && t.diagramType ? renderTextbookDiagramSvg(t.diagramType) : "",
          title: `Ch ${t.chapterNo} · ${t.title}`,
          caption: t.diagramCaption || "",
          escapeHtml
        });
      });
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
          renderKatexIn(ans);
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
