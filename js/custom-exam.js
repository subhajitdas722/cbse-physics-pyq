import { consumePaperQuota } from "./usage-pro.js?v=13.5";
/**
 * CBSE Class XII Physics (042) — AI Custom Competency Exam Generator,
 * Printable Board Paper Engine, Handwritten Copy AI Checker & Teacher-Verified Script Release (v5.8)
 */

import { AI_PROXY_URL, renderRichAiOutput } from "./ai-tutor.js?v=13.5";
import {
  saveExamSubmission,
  fetchStudentExamSubmissions,
  saveGeneratedQuestionsToBank,
  saveGeneratedPaper,
  fetchGeneratedPaperByCode,
  fetchUserGeneratedPapers
} from "./firebase-service.js?v=13.5";
import { renderTextbookDiagramSvg } from "./textbook-diagrams.js?v=13.5";

export const TEACHER_BRAND = {
  name: "SUBHAJIT DAS",
  phone: "8293425307",
  designation: "Physics Tuition by Subhajit · Senior Secondary Physics"
};

const NCERT_CHAPTERS = [
  { no: 1, name: "Electric Charges & Fields" },
  { no: 2, name: "Electrostatic Potential & Capacitance" },
  { no: 3, name: "Current Electricity" },
  { no: 4, name: "Moving Charges & Magnetism" },
  { no: 5, name: "Magnetism & Matter" },
  { no: 6, name: "Electromagnetic Induction" },
  { no: 7, name: "Alternating Current" },
  { no: 8, name: "Electromagnetic Waves" },
  { no: 9, name: "Ray Optics & Optical Instruments" },
  { no: 10, name: "Wave Optics" },
  { no: 11, name: "Dual Nature of Radiation & Matter" },
  { no: 12, name: "Atoms" },
  { no: 13, name: "Nuclei" },
  { no: 14, name: "Semiconductor Electronics" }
];

const BLUEPRINTS = {
  20: { timeMin: 45, timeLabel: "45 Minutes", arCount: 1, sections: [{ sec: "A", marks: 1, count: 5 }, { sec: "B", marks: 2, count: 2 }, { sec: "C", marks: 3, count: 2 }, { sec: "E", marks: 5, count: 1 }] },
  35: { timeMin: 90, timeLabel: "1 Hour 30 Minutes", arCount: 2, sections: [{ sec: "A", marks: 1, count: 8 }, { sec: "B", marks: 2, count: 3 }, { sec: "C", marks: 3, count: 4 }, { sec: "D", marks: 4, count: 1 }, { sec: "E", marks: 5, count: 1 }] },
  50: { timeMin: 120, timeLabel: "2 Hours", arCount: 3, sections: [{ sec: "A", marks: 1, count: 11 }, { sec: "B", marks: 2, count: 4 }, { sec: "C", marks: 3, count: 4 }, { sec: "D", marks: 4, count: 1 }, { sec: "E", marks: 5, count: 3 }] },
  70: { timeMin: 180, timeLabel: "3 Hours", arCount: 4, sections: [{ sec: "A", marks: 1, count: 16 }, { sec: "B", marks: 2, count: 5 }, { sec: "C", marks: 3, count: 7 }, { sec: "D", marks: 4, count: 2 }, { sec: "E", marks: 5, count: 3 }] }
};

const OFFICIAL_AR_OPTIONS = [
  "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A).",
  "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A).",
  "Assertion (A) is true, but Reason (R) is false.",
  "Assertion (A) is false, but Reason (R) is true."
];

const CLEAN_FALLBACK_CASE_STUDIES = [
  {
    chapters: [1, 2, 3],
    chapterNo: 2,
    diagramType: "capacitor_dielectric",
    text: "Read the following passage carefully and answer the questions that follow:\nA parallel plate air capacitor has plate area $A = 6 \\times 10^{-3}\\text{ m}^2$ and plate separation $d = 3\\text{ mm}$. It is connected to a $100\\text{ V}$ DC supply until fully charged, after which a mica dielectric slab ($K = 6$) of thickness $3\\text{ mm}$ is inserted completely between the plates.\n(i) Calculate the initial capacitance $C_0$ and the charge $Q_0$ stored on the plates before inserting the slab.\n(ii) What happens to the capacitance and the electric field between the plates if the mica slab is inserted while the $100\\text{ V}$ battery remains connected?\n(iii) What happens to the potential difference and electrostatic energy stored if the battery is disconnected BEFORE inserting the mica slab?\n(iv) Write the expression for capacitance when a dielectric slab of thickness $t < d$ is introduced between the plates.",
    markingScheme: "(i) $C_0 = \\varepsilon_0 A/d \\approx 17.7\\text{ pF}$, $Q_0 = 1.77\\text{ nC}$ (1M). (ii) $C$ becomes $6C_0$; $E = V/d$ stays unchanged (1M). (iii) $V$ drops to $V/6$ and energy $U$ drops to $U_0/6$ (1M). (iv) $C = \\varepsilon_0 A / [d - t(1 - 1/K)]$ (1M)."
  },
  {
    chapters: [1, 2, 3],
    chapterNo: 3,
    diagramType: "wheatstone",
    text: "Read the following passage carefully and answer the questions that follow:\nA student studies the variation of terminal potential difference $V$ with current $I$ drawn from a storage battery of emf $E = 12\\text{ V}$ and internal resistance $r = 0.4\\ \\Omega$ connected across a variable external load resistor $R$.\n(i) Write the relation connecting $V$, $E$, $I$, and $r$ during discharging, and state what the slope and y-intercept of the $V$ vs $I$ graph represent.\n(ii) Calculate the maximum (short-circuit) current that can be drawn from this battery.\n(iii) If the external load is set to $R = 5.6\\ \\Omega$, find the current $I$ and terminal voltage $V$.\n(iv) How does the terminal voltage compare with the emf $E$ when the same battery is being charged by an external charger?",
    markingScheme: "(i) $V = E - Ir$; slope $= -r$, y-intercept $= E$ (1M). (ii) $I_{\\max} = E/r = 12/0.4 = 30\\text{ A}$ (1M). (iii) $I = 12/(5.6+0.4) = 2\\text{ A}$, $V = 11.2\\text{ V}$ (1M). (iv) During charging $V = E + Ir > E$ (1M)."
  },
  {
    chapters: [4, 5, 6, 7],
    chapterNo: 7,
    diagramType: "lcr",
    text: "Read the following passage carefully and answer the questions that follow:\nA series LCR circuit containing $R = 40\\ \\Omega$, $L = 5.0\\text{ H}$, and $C = 80\\ \\mu\\text{F}$ is driven by a variable-frequency $230\\text{ V}$ AC source.\n(i) Calculate the angular resonant frequency $\\omega_0$ of the circuit.\n(ii) Find the impedance $Z$ and the rms current $I_{\\text{rms}}$ at resonance.\n(iii) What is the power factor $\\cos\\phi$ and average power dissipated at resonance?\n(iv) Why can the voltage drop across the inductor ($V_L$) or capacitor ($V_C$) exceed the source voltage $230\\text{ V}$ at resonance without violating Kirchhoff's loop rule?",
    markingScheme: "(i) $\\omega_0 = 1/\\sqrt{LC} = 50\\text{ rad/s}$ (1M). (ii) $Z = R = 40\\ \\Omega$, $I_{\\text{rms}} = 230/40 = 5.75\\text{ A}$ (1M). (iii) $\\cos\\phi = 1$, $P = V^2/R = 1322.5\\text{ W}$ (1M). (iv) $V_L$ and $V_C$ are $180^\\circ$ out of phase so they cancel vectorially (1M)."
  },
  {
    chapters: [8, 9, 10],
    chapterNo: 9,
    diagramType: "prism",
    text: "Read the following passage carefully and answer the questions that follow:\nOptical fibres transmit high-speed communication signals over long distances with minimal loss using repeated total internal reflection (TIR). A typical step-index fibre consists of a glass core of refractive index $n_1 = 1.52$ surrounded by a cladding of refractive index $n_2 = 1.44$.\n(i) State the two essential conditions required for total internal reflection to occur at the core–cladding interface.\n(ii) Calculate $\\sin i_c$ for this core–cladding interface.\n(iii) What happens to the light ray if the cladding refractive index is made equal to that of the core ($n_2 = n_1$)?\n(iv) Name the optical properties of the light wave (frequency, speed, wavelength) that remain unchanged during total internal reflection inside the core.",
    markingScheme: "(i) Light travels denser to rarer ($n_1 > n_2$) and $i > i_c$ (1M). (ii) $\\sin i_c = n_2/n_1 = 1.44/1.52 \\approx 0.947$ (1M). (iii) No TIR; light escapes straight out (1M). (iv) Frequency, speed, and wavelength all remain unchanged (1M)."
  },
  {
    chapters: [11, 12, 13, 14],
    chapterNo: 11,
    diagramType: "photoelectric",
    text: "Read the following passage carefully and answer the questions that follow:\nA student illuminates a cesium photocathode (work function $\\phi_0 = 2.14\\text{ eV}$) with monochromatic light of frequency $\\nu = 6.0 \\times 10^{14}\\text{ Hz}$ inside an evacuated quartz tube. By applying a variable retarding potential $V_0$ to the collector plate, the photoelectric current is reduced to zero.\n(i) Calculate the energy of each incident photon in eV.\n(ii) Find the maximum kinetic energy ($K_{\\max}$) of the emitted photoelectrons.\n(iii) How do the stopping potential $V_0$ and saturation current change if the intensity of light is doubled at the same frequency?\n(iv) Write the slope of the stopping potential ($V_0$) vs frequency ($\\nu$) graph. Does this slope depend on the nature of the emitter metal?",
    markingScheme: "(i) $E = h\\nu / e \\approx 2.49\\text{ eV}$ (1M). (ii) $K_{\\max} = E - \\phi_0 = 0.35\\text{ eV}$ (1M). (iii) $V_0$ remains unchanged; saturation current doubles (1M). (iv) Slope $= h/e$, universal constant independent of metal (1M)."
  }
];

/* ============================================================================
   EXAM-READY VECTOR SVG PHYSICS DIAGRAMS (CRISP B&W FOR SCREEN + A4 PRINT)
   ============================================================================ */
export function renderPhysicsDiagramSvg(diagramType) {
  return renderTextbookDiagramSvg(diagramType);
}

export function generateQpCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let suffix = "";
  for (let i = 0; i < 4; i++) suffix += chars[Math.floor(Math.random() * chars.length)];
  const now = new Date();
  const ym = String(now.getFullYear()).slice(-2) + String(now.getMonth() + 1).padStart(2, "0");
  return `QP-042-${ym}-${suffix}`;
}

function isSpoilerDiagramQuestion(text) {
  const s = String(text || "").toLowerCase();
  const asksToDraw = /\b(draw|plot|sketch|labelled diagram|labeled diagram|circuit diagram of|ray diagram of|block diagram of|energy band diagram)\b/.test(s);
  const refersToGivenFig = /\b(given figure|figure shows|shown in figure|in the figure|adjacent figure|circuit shown|graph shown|diagram shown)\b/.test(s);
  return asksToDraw && !refersToGivenFig;
}

/**
 * Strips internal dataset fragments ("Internal OR is in Ch 2.", "is in Ch 2.)",
 * and stray unbalanced markdown asterisks (**).
 */
function cleanExamQuestionStem(raw) {
  let s = String(raw || "")
    .replace(/\(\s*Internal\s+OR\s+[^)]*\)/gi, "")
    .replace(/\bis\s+in\s+Ch\.?\s*\d+[^.]*\.?\s*\)?/gi, "")
    .replace(/\s+\*\*\s*$/g, "")
    .replace(/^\s*\*\*\s+/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
  // Remove unbalanced ** tokens if odd count
  const boldMatches = s.match(/\*\*/g) || [];
  if (boldMatches.length % 2 === 1) {
    s = s.replace(/\*\*/g, "");
  }
  return s;
}

function hasLeakedAnswer(rawText, marks) {
  const s = String(rawText || "");
  if (/→\s*\([A-D]\)/i.test(s) || /->\s*\([A-D]\)/i.test(s)) return true;
  if (Number(marks) === 4 && /\([A-D]\)\s*[\d.]/.test(s) && /→/.test(s)) return true;
  if (Number(marks) === 1 && !/assertion\s*\(a\)/i.test(s)) {
    const optCount = [/\(\s*A\s*\)/i, /\(\s*B\s*\)/i, /\(\s*C\s*\)/i, /\(\s*D\s*\)/i].filter((rx) => rx.test(s)).length;
    if (optCount > 0 && optCount < 4) return true;
  }
  return false;
}

function normFingerprint(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .slice(0, 95);
}

/**
 * Prevents repeating the exact same derivation/concept in two different questions
 * of the same paper (e.g. drift velocity I = neAv_d or equatorial dipole field).
 */
function getConceptBucket(text) {
  const s = String(text || "").toLowerCase();
  if (/drift velocity/.test(s) && /(deduce|derive|relation|i\s*=\s*neav)/.test(s)) return "deriv_drift_velocity";
  if (/dipole/.test(s) && /equatorial/.test(s) && /derive/.test(s)) return "deriv_dipole_equatorial";
  if (/dipole/.test(s) && /axial/.test(s) && /derive/.test(s)) return "deriv_dipole_axial";
  if (/gauss/.test(s) && /(infinite|straight wire|line charge)/.test(s)) return "deriv_gauss_wire";
  if (/lens maker/.test(s) && /derive/.test(s)) return "deriv_lens_maker";
  return "";
}

export function formatExamText(rawText, escapeHtml) {
  let s = cleanExamQuestionStem(rawText);
  if (!s) return "";

  const savedTags = [];
  s = s.replace(/<\/?(sub|sup|b|i|em|strong|br\s*\/?)>/gi, (m) => {
    const idx = savedTags.length;
    savedTags.push(m.toLowerCase());
    return `@@TAG${idx}@@`;
  });

  let html = renderRichAiOutput(s, escapeHtml);
  html = html.replace(/@@TAG(\d+)@@/g, (_, idx) => savedTags[Number(idx)] || "");

  if (!html.includes("katex")) {
    html = html
      .replace(/\b([a-zA-Z])_(\d{1,2}|[a-zA-Z]{1,2})\b/g, "$1<sub>$2</sub>")
      .replace(/\b(10|\d+|[a-zA-Z])\^(-?\d{1,2})\b/g, "$1<sup>$2</sup>");
  }
  return html;
}

function normalizeMcqQuestion(q) {
  let text = cleanExamQuestionStem(q.text || "");
  let options = Array.isArray(q.options) ? q.options.map((o) => cleanExamQuestionStem(o)).filter(Boolean) : [];
  let type = String(q.type || (Number(q.marks) === 1 ? "mcq" : "subjective")).toLowerCase();
  let assertion = cleanExamQuestionStem(q.assertion || "");
  let reason = cleanExamQuestionStem(q.reason || "");
  let orText = cleanExamQuestionStem(q.orText || "");

  if (!assertion && /Assertion\s*\(A\)\s*:/i.test(text) && /Reason\s*\(R\)\s*:/i.test(text)) {
    const arMatch = text.match(/Assertion\s*\(A\)\s*:\s*([\s\S]+?)\s*Reason\s*\(R\)\s*:\s*([\s\S]+)/i);
    if (arMatch) {
      assertion = cleanExamQuestionStem(arMatch[1]);
      reason = cleanExamQuestionStem(arMatch[2].replace(/\s*\([Aa]\)\s*Both\s+Assertion[\s\S]*$/i, ""));
      type = "ar";
      options = [...OFFICIAL_AR_OPTIONS];
    }
  } else if (type === "ar" || (assertion && reason)) {
    reason = cleanExamQuestionStem(reason.replace(/\s*\([Aa]\)\s*Both\s+Assertion[\s\S]*$/i, ""));
    type = "ar";
    if (options.length < 4) options = [...OFFICIAL_AR_OPTIONS];
  }

  if (type !== "ar" && options.length < 4 && Number(q.marks) === 1) {
    const m = text.match(/^([\s\S]*?)\(\s*A\s*\)\s*([\s\S]+?)\(\s*B\s*\)\s*([\s\S]+?)\(\s*C\s*\)\s*([\s\S]+?)\(\s*D\s*\)\s*([\s\S]+)$/i);
    if (m) {
      text = cleanExamQuestionStem(m[1]).replace(/[:;\s]+$/, ":");
      options = [m[2], m[3], m[4], m[5]].map((o) => cleanExamQuestionStem(o));
      type = "mcq";
    }
  }

  // Robustly split ANY inline "OR (b)", "OR (b)(i)", "**OR** (b)", or " OR (ii)" in Sections B-E
  if (!orText && Number(q.marks) >= 2) {
    const orSplit = text.match(/^([\s\S]+?)\s+(?:\*\*)?OR(?:\*\*)?\s+(\([a-z0-9]+\)[\s\S]+)$/i);
    if (orSplit) {
      text = cleanExamQuestionStem(orSplit[1]);
      orText = cleanExamQuestionStem(orSplit[2]);
    }
  }

  let diagramType = q.diagramType && q.diagramType !== "none" ? q.diagramType : "none";
  let diagramPath = q.diagramPath || "";
  if (isSpoilerDiagramQuestion(text)) {
    diagramType = "none";
    diagramPath = "";
  }

  return {
    ...q,
    text,
    assertion,
    reason,
    orText,
    options: options.slice(0, 4),
    type,
    diagramType,
    diagramPath
  };
}

function orderPaperByCbseProforma(questions) {
  const secOrder = ["A", "B", "C", "D", "E"];
  const ordered = [];
  const seenFp = new Set();
  for (const sec of secOrder) {
    const secQs = questions.filter((q) => q.section === sec);
    const orderedSec =
      sec === "A"
        ? [...secQs.filter((q) => q.type !== "ar"), ...secQs.filter((q) => q.type === "ar")]
        : secQs;
    for (const q of orderedSec) {
      const fp = normFingerprint(q.type === "ar" ? `${q.assertion} ${q.reason}` : q.text);
      if (fp && seenFp.has(fp)) continue;
      if (fp) seenFp.add(fp);
      ordered.push(q);
    }
  }
  return ordered.map((q, i) => ({ ...q, qNo: i + 1 }));
}

function parseJsonFromAi(rawText) {
  const cleaned = String(rawText || "")
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1) throw new Error("AI did not return valid JSON.");
  return JSON.parse(cleaned.slice(start, end + 1));
}

function compressCopyPhoto(file, maxDim = 1050, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = reject;
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve({
          name: file.name,
          dataUrl,
          base64: dataUrl.split(",")[1],
          mimeType: "image/jpeg"
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

async function callAiJsonStrict(prompt) {
  const res = await fetch(AI_PROXY_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt, jsonMode: true })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.reply) throw new Error(data.error || "AI unavailable");
  return parseJsonFromAi(data.reply);
}

/* ============================================================================
   TWO-STAGE CHAPTER-LOCKED AI COMPETENCY PAPER GENERATOR (v6.4)
   ============================================================================ */
async function generateCompetencyPaper({ selectedChapters, fullMarks, focusMode, allQuestions, parseMcq }) {
  const bp = BLUEPRINTS[fullMarks] || BLUEPRINTS[35];
  const chSet = new Set(selectedChapters.map(Number));
  const chNames = selectedChapters.map((no) => {
    const found = NCERT_CHAPTERS.find((c) => c.no === no);
    return `Ch ${no}: ${found ? found.name : "Physics"}`;
  });

  const secACount = bp.sections.find((s) => s.sec === "A")?.count || 5;
  const arCount = Math.min(bp.arCount || 2, Math.max(1, Math.floor(secACount / 3)));
  const regularMcqCount = secACount - arCount;
  const subjSections = bp.sections.filter((s) => s.sec !== "A");
  const subjDesc = subjSections.map((s) => `Section ${s.sec}: ${s.count} question(s) of ${s.marks} marks each`).join("; ");

  const DIAGRAM_KEYS = "coulomb_vector, dipole_torque, gauss_sphere, gauss_cylinder, gauss_sheet, capacitor_dielectric, wheatstone, biot_savart_loop, parallel_wires, galvanometer, ac_generator, lcr, ray_lens, lens_maker, prism, ydse, photoelectric, binding_energy, pn_diode, rectifier";

  const promptSecA = `You are a senior CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics (Code 042) Paper Setter preparing a FULLY COMPETENCY-BASED 2026-27 Board Examination paper.
Generate ONLY Section A (${secACount} questions of 1 mark each).
STRICT CHAPTER LOCK — EVERY SINGLE QUESTION MUST COME EXCLUSIVELY FROM: ${chNames.join(", ")}.
Focus: ${focusMode} — prioritize 2026-27 CBSE competency-based conceptual traps, graph/circuit analysis, numerical reasoning, and high-yield board exam questions (NO rote definition MCQs, NO telegraphic shorthand).
Exact Count Required:
- First ${regularMcqCount} questions: Regular 4-option competency MCQs ("type":"mcq", 4 distinct concise options in "options", "correctOption":"A"|"B"|"C"|"D"). Include at least 1-2 diagram/graph-based MCQs using a matching key from [${DIAGRAM_KEYS}] ONLY when the question refers to the diagram; otherwise set "diagramType":"none".
- Next ${arCount} questions: High-yield Assertion-Reason questions ("type":"ar", "assertion":"...", "reason":"...", "correctOption":"A"|"B"|"C"|"D"). Do NOT put "(A) Both Assertion..." inside "reason".
- NEVER mention "shown in the figure" unless you set a valid "diagramType" from [${DIAGRAM_KEYS}].
- ZERO duplicate questions or repeated concepts. NEVER leak answers in "text".

Return STRICT JSON ONLY:
{
  "questions": [
    {
      "section": "A",
      "marks": 1,
      "chapterNo": ${selectedChapters[0]},
      "type": "mcq",
      "text": "Formal complete CBSE competency question with LaTeX ($...$)",
      "assertion": "",
      "reason": "",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctOption": "A",
      "diagramType": "none",
      "markingScheme": "Brief 1-line answer key with reasoning"
    }
  ]
}`;

  const promptSubj = `You are a senior CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics (Code 042) Paper Setter preparing a FULLY COMPETENCY-BASED 2026-27 Board Examination paper.
Generate ONLY Sections B, C, D, E.
STRICT CHAPTER LOCK — EVERY SINGLE QUESTION (including Section D Case Studies!) MUST COME EXCLUSIVELY FROM: ${chNames.join(", ")}.
Focus: ${focusMode} — make every question genuinely 2026-27 CBSE competency-based: real-world/laboratory scenarios, graph interpretation, multi-step numericals, conceptual reasoning, and high-yield board derivations. Write in crisp, formal CBSE Board English (NEVER telegraphic shorthand like "BE/nucleon of").
Exact Blueprint: ${subjDesc}.

DIAGRAM RULES (VERY IMPORTANT):
- Available crisp vector SVG diagram keys: [${DIAGRAM_KEYS}].
- Include 2 to 4 diagram-based competency questions across Sections B, C, D, and E by setting "diagramType" to the exact matching key from the list above (especially for Section D Case Study and analytical 3M/5M questions).
- NEVER write "as shown in the figure" unless you set a matching "diagramType" from the list above.
- Set "diagramType": "none" whenever the question asks the student to draw, plot, or sketch a diagram themselves.

Return STRICT JSON ONLY:
{
  "questions": [
    {
      "section": "B",
      "marks": 2,
      "chapterNo": ${selectedChapters[0]},
      "type": "subjective",
      "text": "Formal complete CBSE board competency question with LaTeX ($...$). For Section D (4M), write a rich 4-sentence real-world/experimental physics passage followed by 4 structured sub-questions (i), (ii), (iii), (iv) WITHOUT leaking answers.",
      "orText": "Optional internal choice alternative (include on 1 Q of Sec B, 1 Q of Sec C, and all Qs of Sec E; empty string otherwise)",
      "diagramType": "none",
      "markingScheme": "Concise CBSE step-marking key with marks split (e.g. Formula ½M, Substitution ½M, Result 1M)"
    }
  ]
}
CRITICAL RULES:
- ZERO duplicate concepts or repeated derivations across Sections B, C, D, and E.
- NEVER put answers inside "text" or "orText".`;

  try {
    // Run Section A and Sections B-E in parallel so even 70M (33 Qs) completes fast without JSON truncation!
    const [resA, resSubj] = await Promise.all([callAiJsonStrict(promptSecA), callAiJsonStrict(promptSubj)]);
    const qsA = Array.isArray(resA?.questions) ? resA.questions : [];
    const qsSubj = Array.isArray(resSubj?.questions) ? resSubj.questions : [];
    if (qsA.length < regularMcqCount || !qsSubj.length) {
      throw new Error("Incomplete AI paper response");
    }

    const rawCombined = [...qsA, ...qsSubj].map((q, idx) => {
      const chNo = chSet.has(Number(q.chapterNo)) ? Number(q.chapterNo) : selectedChapters[idx % selectedChapters.length];
      return {
        qNo: idx + 1,
        section: String(q.section || (Number(q.marks) === 1 ? "A" : "B")).toUpperCase(),
        marks: Number(q.marks) || 1,
        chapterNo: chNo,
        type: String(q.type || (Number(q.marks) === 1 ? "mcq" : "subjective")).toLowerCase(),
        text: String(q.text || ""),
        assertion: String(q.assertion || ""),
        reason: String(q.reason || ""),
        orText: String(q.orText || ""),
        options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
        correctOption: String(q.correctOption || "A").toUpperCase().slice(0, 1),
        diagramType: q.diagramType && q.diagramType !== "none" ? q.diagramType : "none",
        diagramPath: "",
        markingScheme: String(q.markingScheme || "Refer to NCERT step-marking scheme.")
      };
    });

    const cleanQuestions = orderPaperByCbseProforma(rawCombined.map(normalizeMcqQuestion));
    saveGeneratedQuestionsToBank(cleanQuestions, { source: "Live AI Competency Paper" }).catch(() => {});

    return {
      id: `paper_${Date.now()}`,
      qpCode: generateQpCode(),
      title: `CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics (Code 042) — ${fullMarks} Marks`,
      chapters: selectedChapters,
      chapterLabels: chNames,
      fullMarks: cleanQuestions.reduce((s, q) => s + q.marks, 0),
      timeMin: bp.timeMin,
      timeLabel: bp.timeLabel || `${bp.timeMin} Minutes`,
      createdAt: new Date().toISOString(),
      source: "Live AI Competency Paper",
      submitted: false,
      questions: cleanQuestions
    };
  } catch {
    // STRICT CHAPTER-LOCKED, BLUEPRINT-LOCKED, DUPLICATE-FREE OFFLINE FALLBACK
    const chapterPool = allQuestions.filter(
      (q) => chSet.has(Number(q.chapter_no)) && !hasLeakedAnswer(q.question_text, q.marks)
    );
    const globalPool = allQuestions.filter((q) => !hasLeakedAnswer(q.question_text, q.marks));
    const picked = [];
    const usedIds = new Set();
    const usedFps = new Set();
    const usedConcepts = new Set();

    function canUseQ(q) {
      if (usedIds.has(q.id)) return false;
      const fp = normFingerprint(q.question_text);
      if (fp && usedFps.has(fp)) return false;
      const concept = getConceptBucket(q.question_text);
      if (concept && usedConcepts.has(concept)) return false;
      return true;
    }

    function markUsedQ(q) {
      usedIds.add(q.id);
      const fp = normFingerprint(q.question_text);
      if (fp) usedFps.add(fp);
      const concept = getConceptBucket(q.question_text);
      if (concept) usedConcepts.add(concept);
    }

    // Filter out questions that reference a figure/graph/circuit when no diagram_path exists, and deprioritize telegraphic shorthand
    const needsMissingFigure = (q) => {
      if (q.diagram_path) return false;
      const t = String(q.question_text || "").toLowerCase();
      return /\b(shown in the figure|shown in figure|the figure shows|given figure|in the figure|adjacent figure|circuit shown|graph shown|diagram shown|following figures)\b/.test(t);
    };
    const isShorthandQ = (q) => {
      const t = String(q.question_text || "");
      return t.length < 75 || /\b(BE\/nucleon|KE of|derive λ for particle|find \(1\)|photons\/sec)\b/i.test(t);
    };

    // Section A: Strictly pick regularMcqCount regular 4-option MCQs + arCount A-R (Chapter-first!)
    const isArQ = (q) => /Assertion\s*\(A\)/i.test(q.question_text || "") && /Reason\s*\(R\)/i.test(q.question_text || "");
    const isRegMcqQ = (q) => {
      if (Number(q.marks) !== 1 || isArQ(q) || needsMissingFigure(q)) return false;
      const m = parseMcq ? parseMcq(q) : null;
      return Boolean(m && !m.isAR && m.options?.length === 4);
    };

    const pickFromPools = (pred, need) => {
      const rankSort = (arr) =>
        [...arr].sort((a, b) => {
          // Prefer full formal CBSE questions & questions that have real 300-DPI diagrams
          const scoreA = (isShorthandQ(a) ? -3 : 0) + (a.diagram_path ? 1.5 : 0) + Math.random();
          const scoreB = (isShorthandQ(b) ? -3 : 0) + (b.diagram_path ? 1.5 : 0) + Math.random();
          return scoreB - scoreA;
        });
      const chMatches = rankSort(chapterPool.filter((q) => pred(q) && !needsMissingFigure(q) && canUseQ(q)));
      const res = chMatches.slice(0, need);
      res.forEach(markUsedQ);
      if (res.length < need) {
        const extra = rankSort(globalPool.filter((q) => pred(q) && !needsMissingFigure(q) && canUseQ(q))).slice(0, need - res.length);
        extra.forEach(markUsedQ);
        res.push(...extra);
      }
      return res;
    };

    for (const q of pickFromPools(isRegMcqQ, regularMcqCount)) {
      const m = parseMcq(q);
      picked.push({
        qNo: picked.length + 1,
        section: "A",
        marks: 1,
        chapterNo: Number(q.chapter_no) || selectedChapters[0],
        type: "mcq",
        text: m.stem,
        assertion: "",
        reason: "",
        orText: "",
        options: m.options.map((o) => o.text),
        correctOption: m.correctLetter || "A",
        diagramType: "none",
        diagramPath: q.diagram_path || "",
        markingScheme: String(q.marking_scheme || "Refer to official CBSE Marking Scheme.")
      });
    }

    for (const q of pickFromPools((x) => Number(x.marks) === 1 && isArQ(x), arCount)) {
      picked.push({
        qNo: picked.length + 1,
        section: "A",
        marks: 1,
        chapterNo: Number(q.chapter_no) || selectedChapters[0],
        type: "ar",
        text: String(q.question_text || "").trim(),
        assertion: "",
        reason: "",
        orText: "",
        options: [...OFFICIAL_AR_OPTIONS],
        correctOption: "A",
        diagramType: "none",
        diagramPath: q.diagram_path || "",
        markingScheme: String(q.marking_scheme || "Refer to official CBSE Marking Scheme.")
      });
    }

    // Sections B, C, D, E
    for (const s of subjSections) {
      if (s.sec === "D") {
        // Pick Case Studies matching selectedChapters FIRST!
        const chCaseStudies = CLEAN_FALLBACK_CASE_STUDIES.filter((cs) => cs.chapters.some((c) => chSet.has(c)));
        const csPool = chCaseStudies.length ? chCaseStudies : CLEAN_FALLBACK_CASE_STUDIES;
        for (let ci = 0; ci < s.count; ci++) {
          const cs = csPool[ci % csPool.length];
          picked.push({
            qNo: picked.length + 1,
            section: "D",
            marks: 4,
            chapterNo: cs.chapterNo,
            type: "subjective",
            text: cs.text,
            assertion: "",
            reason: "",
            orText: "",
            options: [],
            correctOption: "",
            diagramType: cs.diagramType || "none",
            diagramPath: "",
            markingScheme: cs.markingScheme
          });
        }
        continue;
      }

      const chosenSubj = pickFromPools((q) => Number(q.marks) === s.marks, s.count);
      for (const q of chosenSubj) {
        picked.push({
          qNo: picked.length + 1,
          section: s.sec,
          marks: s.marks,
          chapterNo: Number(q.chapter_no) || selectedChapters[0],
          type: "subjective",
          text: String(q.question_text || "").trim(),
          assertion: "",
          reason: "",
          orText: "",
          options: [],
          correctOption: "",
          diagramType: "none",
          diagramPath: q.diagram_path || "",
          markingScheme: String(q.marking_scheme || "Refer to official CBSE Marking Scheme.")
        });
      }
    }

    const cleanPicked = orderPaperByCbseProforma(picked.map(normalizeMcqQuestion));
    return {
      id: `paper_${Date.now()}`,
      qpCode: generateQpCode(),
      title: `CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics (Code 042) — ${fullMarks} Marks`,
      chapters: selectedChapters,
      chapterLabels: chNames,
      fullMarks: cleanPicked.reduce((s, q) => s + q.marks, 0),
      timeMin: bp.timeMin,
      timeLabel: bp.timeLabel || `${bp.timeMin} Minutes`,
      createdAt: new Date().toISOString(),
      source: "Verified PYQ Blueprint",
      submitted: false,
      questions: cleanPicked
    };
  }
}

/* ============================================================================
   EXACT OFFICIAL CBSE 2026-27 STANDARD A4 PRINTABLE QUESTION PAPER (v6.4)
   ============================================================================ */
export function openPrintableQuestionPaper(paper, escapeHtml) {
  const win = window.open("", "_blank");
  if (!win) {
    alert("Please allow pop-ups to download/print the Question Paper.");
    return;
  }

  const qpCode = paper.qpCode || generateQpCode();
  const orderedQs = orderPaperByCbseProforma((paper.questions || []).map(normalizeMcqQuestion));
  const sectionsOrder = ["A", "B", "C", "D", "E"];
  const secCounts = {};
  for (const sec of sectionsOrder) secCounts[sec] = orderedQs.filter((q) => q.section === sec);

  const secAMcqs = secCounts.A.filter((q) => q.type !== "ar");
  const secAArs = secCounts.A.filter((q) => q.type === "ar");

  const sectionHeaders = {
    A: "SECTION A",
    B: "SECTION B",
    C: "SECTION C",
    D: "SECTION D",
    E: "SECTION E"
  };

  function renderQuestionBlock(q) {
    const diagHtml = q.diagramPath
      ? `<div class="qp-diag"><img src="${new URL("./" + q.diagramPath, window.location.href).href}" alt="Physics Figure Q${q.qNo}" /><div class="qp-diag-cap">Fig. Q${q.qNo}</div></div>`
      : q.diagramType && q.diagramType !== "none"
        ? `<div class="qp-diag">${renderPhysicsDiagramSvg(q.diagramType)}<div class="qp-diag-cap">Fig. Q${q.qNo}</div></div>`
        : "";

    let stemHtml = "";
    if (q.type === "ar" && q.assertion && q.reason) {
      stemHtml = `
        <div class="qp-ar-block">
          <div><strong>Assertion (A):</strong> ${formatExamText(q.assertion, escapeHtml)}</div>
          <div><strong>Reason (R):</strong> ${formatExamText(q.reason, escapeHtml)}</div>
        </div>`;
    } else {
      stemHtml = `<div class="qp-q-stem">${formatExamText(q.text, escapeHtml)}</div>`;
    }

    const optsHtml =
      q.type === "mcq" && q.options?.length === 4
        ? `<div class="qp-opts">${q.options
            .map((opt, idx) => `<div class="qp-opt-item"><span class="qp-opt-key">(${["A", "B", "C", "D"][idx]})</span> <span class="qp-opt-val">${formatExamText(opt, escapeHtml)}</span></div>`)
            .join("")}</div>`
        : "";

    const orHtml = q.orText
      ? `<div class="qp-or-div"><span>OR</span></div><div class="qp-q-stem">${formatExamText(q.orText, escapeHtml)}</div>`
      : "";

    return `
      <div class="qp-q">
        <div class="qp-q-row">
          <div class="qp-q-num">${q.qNo}.</div>
          <div class="qp-q-body">
            ${stemHtml}
            ${diagHtml}
            ${optsHtml}
            ${orHtml}
          </div>
          <div class="qp-q-marks">${q.marks}</div>
        </div>
      </div>`;
  }

  const bodySectionsHtml = sectionsOrder
    .map((sec) => {
      const qs = secCounts[sec];
      if (!qs.length) return "";
      if (sec === "A") {
        const firstArNo = secAArs[0]?.qNo;
        const lastArNo = secAArs[secAArs.length - 1]?.qNo;
        const arIntroHtml = secAArs.length
          ? `<div class="qp-ar-inst">
              <strong>For Questions ${firstArNo}${lastArNo !== firstArNo ? ` to ${lastArNo}` : ""}, two statements are given — one labelled Assertion (A) and the other labelled Reason (R). Select the correct answer to these questions from the codes (A), (B), (C) and (D) as given below:</strong>
              <div class="qp-ar-codes">
                <div><strong>(A)</strong> ${OFFICIAL_AR_OPTIONS[0]}</div>
                <div><strong>(B)</strong> ${OFFICIAL_AR_OPTIONS[1]}</div>
                <div><strong>(C)</strong> ${OFFICIAL_AR_OPTIONS[2]}</div>
                <div><strong>(D)</strong> ${OFFICIAL_AR_OPTIONS[3]}</div>
              </div>
            </div>`
          : "";
        return `
          <div class="qp-sec-head">${sectionHeaders[sec]}</div>
          ${secAMcqs.map(renderQuestionBlock).join("")}
          ${arIntroHtml}
          ${secAArs.map(renderQuestionBlock).join("")}
        `;
      }
      return `
        <div class="qp-sec-head">${sectionHeaders[sec]}</div>
        ${qs.map(renderQuestionBlock).join("")}
      `;
    })
    .join("");

  const presentSecs = sectionsOrder.filter((s) => secCounts[s].length > 0);
  const secBreakdownText = presentSecs
    .map((s) => {
      const cnt = secCounts[s].length;
      const m = secCounts[s][0].marks;
      if (s === "A") {
        return `Section A contains ${cnt} questions (${secAMcqs.length} MCQ${secAMcqs.length !== 1 ? "s" : ""} and ${secAArs.length} Assertion–Reasoning based) of 1 mark each`;
      }
      if (s === "D") return `Section D contains ${cnt} case-study based question${cnt > 1 ? "s" : ""} of 4 marks each`;
      return `Section ${s} contains ${cnt} question${cnt > 1 ? "s" : ""} of ${m} marks each`;
    })
    .join("; ");

  const timeStr = paper.timeLabel || (paper.timeMin >= 60 ? `${Math.floor(paper.timeMin / 60)} Hours${paper.timeMin % 60 ? ` ${paper.timeMin % 60} Minutes` : ""}` : `${paper.timeMin} Minutes`);

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(qpCode)} · CBSE Class XII Physics (042) — ${TEACHER_BRAND.name}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <style>
    @page { size: A4; margin: 13mm 14mm 15mm 14mm; }
    * { box-sizing: border-box; }
    body { font-family: "Times New Roman", Georgia, serif; color: #111; margin: 0; padding: 18px; line-height: 1.48; font-size: 11pt; background: #fff; }
    .no-print { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid #ddd; font-family: system-ui, sans-serif; }
    .print-btn { background: #0f2547; color: #fff; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px; }
    .cbse-top-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 9px; }
    .cbse-roll-wrap { display: flex; align-items: center; gap: 6px; font-size: 10pt; font-weight: 700; }
    .cbse-roll-boxes { display: inline-flex; }
    .cbse-roll-boxes span { width: 18px; height: 22px; border: 1px solid #111; margin-left: -1px; display: inline-block; }
    .cbse-series { font-size: 9.5pt; font-weight: 700; letter-spacing: 0.08em; border: 1px solid #444; padding: 2px 9px; border-radius: 3px; }
    .cbse-qp-box { border: 2px solid #111; padding: 3px 11px; font-weight: 700; font-size: 10.5pt; letter-spacing: 0.05em; box-shadow: inset 0 0 0 1px #fff, 0 0 0 1px #111; }

    /* Prestige Institutional Masthead */
    .cbse-masthead { border: 1.8px solid #111; margin-bottom: 9px; }
    .cbse-mast-top { background: #f4f6f9; border-bottom: 1px solid #222; padding: 7px 14px; text-align: center; }
    .cbse-academy { font-size: 12.2pt; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #0f172a; }
    .cbse-dept { font-size: 8.8pt; letter-spacing: 0.08em; text-transform: uppercase; color: #334155; margin-top: 1px; }
    .cbse-mast-mid { padding: 8px 14px 7px; text-align: center; }
    .cbse-board { font-size: 9.8pt; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; color: #222; }
    .cbse-subject { font-size: 16pt; font-weight: 700; letter-spacing: 0.1em; margin: 2px 0; }
    .cbse-subcode { display: inline-block; font-size: 9.4pt; font-weight: 700; border: 1px solid #333; padding: 1px 10px; border-radius: 12px; margin-top: 2px; }
    .cbse-faculty-ribbon { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; border-top: 1px solid #222; background: #f8fafc; padding: 5px 14px; font-size: 9.4pt; }
    .cbse-faculty-name { font-weight: 700; letter-spacing: 0.04em; color: #0f172a; }
    .cbse-faculty-role { font-style: italic; color: #1e293b; }
    .cbse-faculty-phone { font-weight: 700; color: #0f172a; }

    .cbse-meta-row { display: flex; justify-content: space-between; font-weight: 700; font-size: 10.6pt; margin-bottom: 4px; padding: 0 2px; }
    .cbse-syllabus-line { font-size: 9.2pt; color: #222; margin-bottom: 8px; padding: 0 2px; }
    .cbse-inst { border: 1px solid #444; padding: 7px 12px; margin-bottom: 8px; font-size: 9.5pt; }
    .cbse-inst ol { margin: 4px 0 0; padding-left: 18px; }
    .cbse-inst li { margin-bottom: 2px; }
    .cbse-const-box { border: 1px solid #666; background: #fafafa; padding: 6px 10px; margin-bottom: 12px; font-size: 9.1pt; }
    .cbse-const-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px 10px; margin-top: 4px; }
    .qp-sec-head { text-align: center; font-weight: 700; font-size: 11.4pt; letter-spacing: 0.09em; text-transform: uppercase; border-top: 1.4px solid #111; border-bottom: 1.4px solid #111; padding: 3px 0; margin: 16px 0 10px; page-break-after: avoid; }
    .qp-ar-inst { border: 1px solid #555; background: #fafafa; padding: 7px 10px; margin: 10px 0 12px; font-size: 9.4pt; page-break-inside: avoid; }
    .qp-ar-codes { margin-top: 4px; padding-left: 8px; line-height: 1.42; }
    .qp-ar-block { display: flex; flex-direction: column; gap: 3px; }
    .qp-ar-block p { display: inline; margin: 0; }
    .qp-q { margin-bottom: 11px; page-break-inside: avoid; }
    .qp-q-row { display: flex; gap: 8px; align-items: flex-start; }
    .qp-q-num { font-weight: 700; min-width: 26px; }
    .qp-q-body { flex: 1; }
    .qp-q-stem p { margin: 0 0 4px; }
    .qp-q-marks { font-weight: 700; min-width: 22px; text-align: right; }
    .qp-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 4px 20px; margin-top: 5px; font-size: 10.4pt; }
    .qp-opt-item { display: flex; gap: 5px; align-items: baseline; }
    .qp-opt-key { font-weight: 700; white-space: nowrap; }
    .qp-opt-val p { display: inline; margin: 0; }
    .qp-or-div { text-align: center; font-weight: 700; margin: 7px 0; font-size: 9.8pt; letter-spacing: 0.14em; position: relative; }
    .qp-or-div span { background: #fff; padding: 0 10px; border: 1px solid #555; border-radius: 10px; }
    .qp-diag { margin: 8px 0 5px; text-align: center; }
    .qp-diag img, .exam-svg-diag { max-width: 320px; max-height: 148px; height: auto; border: 1px solid #d4d4d8; padding: 4px; background: #fff; }
    .qp-diag-cap { font-size: 8.8pt; font-style: italic; color: #333; margin-top: 2px; }
    .qp-footer { margin-top: 22px; padding: 8px 10px 6px; border-top: 2px double #111; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px; font-size: 9pt; color: #111; background: #fafafa; }
    .qp-portal-note { margin-top: 6px; font-size: 8.5pt; text-align: center; color: #444; border: 1px dashed #999; padding: 4px 8px; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <span style="font-size:13px;color:#334155;">Q.P. Code: <strong>${escapeHtml(qpCode)}</strong> — Save this code to submit your answer script later.</span>
    <button class="print-btn" onclick="window.print()">&#128424; Print / Save as PDF</button>
  </div>

  <div class="cbse-top-row">
    <div class="cbse-roll-wrap">
      Roll No.
      <span class="cbse-roll-boxes"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></span>
    </div>
    <span class="cbse-series">SERIES: PHY-042</span>
    <span class="cbse-qp-box">Q.P. Code: ${escapeHtml(qpCode)}</span>
  </div>

  <div class="cbse-masthead">
    <div class="cbse-mast-top">
      <div class="cbse-academy">PHYSICS TUITION BY SUBHAJIT</div>
      <div class="cbse-dept">Department of Physics &middot; Senior Secondary Board Assessment Cell</div>
    </div>
    <div class="cbse-mast-mid">
      <div class="cbse-board">CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Competency Examination (2026&ndash;27)</div>
      <div class="cbse-subject">PHYSICS (Theory)</div>
      <div class="cbse-subcode">Subject Code: 042</div>
    </div>
    <div class="cbse-faculty-ribbon">
      <span class="cbse-faculty-name">Set &amp; Curated by: ${escapeHtml(TEACHER_BRAND.name)}</span>
      <span class="cbse-faculty-role">${escapeHtml(TEACHER_BRAND.designation)}</span>
      <span class="cbse-faculty-phone">Contact: ${escapeHtml(TEACHER_BRAND.phone)}</span>
    </div>
  </div>

  <div class="cbse-meta-row">
    <span>Time allowed : ${escapeHtml(timeStr)}</span>
    <span>Maximum Marks : ${paper.fullMarks}</span>
  </div>
  <div class="cbse-syllabus-line"><strong>Chapters Covered:</strong> ${escapeHtml((paper.chapterLabels || []).join(" · "))}</div>

  <div class="cbse-inst">
    <strong>General Instructions :</strong>
    <ol>
      <li>There are <strong>${orderedQs.length}</strong> questions in all. All questions are compulsory.</li>
      <li>This question paper has ${presentSecs.length} section${presentSecs.length > 1 ? "s" : ""}: ${presentSecs.map((s) => `Section ${s}`).join(", ")}. All sections are compulsory.</li>
      <li>${secBreakdownText}.</li>
      <li>There is no overall choice. However, internal choice has been provided in select questions. You have to attempt only one of the choices in such questions.</li>
      <li>Use of calculators is not allowed. Draw neat, labelled diagrams wherever required.</li>
      <li>Keep your <strong>Q.P. Code (${escapeHtml(qpCode)})</strong> safe to upload your answer script &amp; unlock the Official Marking Scheme and AI Analysis Report.</li>
    </ol>
  </div>

  <div class="cbse-const-box">
    <strong>You may use the following values of physical constants wherever necessary :</strong>
    <div class="cbse-const-grid">
      <span><i>c</i> = 3 &times; 10<sup>8</sup> m/s</span>
      <span><i>m<sub>e</sub></i> = 9.1 &times; 10<sup>&minus;31</sup> kg</span>
      <span><i>m<sub>p</sub></i> = 1.7 &times; 10<sup>&minus;27</sup> kg</span>
      <span><i>e</i> = 1.6 &times; 10<sup>&minus;19</sup> C</span>
      <span>&mu;<sub>0</sub> = 4&pi; &times; 10<sup>&minus;7</sup> T m A<sup>&minus;1</sup></span>
      <span><i>h</i> = 6.63 &times; 10<sup>&minus;34</sup> J s</span>
      <span>&varepsilon;<sub>0</sub> = 8.854 &times; 10<sup>&minus;12</sup> C<sup>2</sup> N<sup>&minus;1</sup> m<sup>&minus;2</sup></span>
      <span><i>N<sub>A</sub></i> = 6.023 &times; 10<sup>23</sup> mol<sup>&minus;1</sup></span>
    </div>
  </div>

  ${bodySectionsHtml}

  <div class="qp-footer">
    <span><strong>${escapeHtml(TEACHER_BRAND.name)}</strong> &middot; ${escapeHtml(TEACHER_BRAND.designation)}</span>
    <span><strong>Contact:</strong> ${escapeHtml(TEACHER_BRAND.phone)} &middot; <strong>Q.P. Code:</strong> ${escapeHtml(qpCode)}</span>
  </div>
  <div class="qp-portal-note">
    After writing your exam, open Mock Test &rarr; Enter Q.P. Code <strong>${escapeHtml(qpCode)}</strong> &rarr; Upload Answer Copy to unlock AI Evaluation, Teacher Verification, Analysis Report &amp; Marking Scheme.
  </div>
</body>
</html>`);
  win.document.close();
}

/* ============================================================================
   PRINTABLE CHECKED SCRIPT + ANALYSIS REPORT + MARKING SCHEME PDF
   ============================================================================ */
export function openPrintableCheckedReport(sub, escapeHtml) {
  const win = window.open("", "_blank");
  if (!win) {
    alert("Please allow pop-ups to print your Checked Answer Script.");
    return;
  }

  const breakdown = sub.checkedBreakdown || [];
  const totalAwarded = breakdown.reduce((s, b) => s + (Number(b.finalMarks ?? b.aiMarks) || 0), 0);
  const fullMarks = Number(sub.paper?.fullMarks) || 70;
  const pct = fullMarks ? Math.round((totalAwarded / fullMarks) * 100) : 0;
  const ana = sub.analysisReport || {};

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Checked Answer Script — ${escapeHtml(sub.studentName || "Student")}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Times New Roman", Georgia, serif; color: #111; margin: 0; padding: 18px; line-height: 1.5; font-size: 11pt; }
    .no-print { text-align: right; margin-bottom: 12px; font-family: system-ui, sans-serif; }
    .print-btn { background: #0f766e; color: #fff; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    .box { border: 1.5px solid #111; padding: 12px 15px; margin-bottom: 14px; }
    .score-banner { display: flex; justify-content: space-between; align-items: center; background: #f0fdf4; border: 2px solid #0f766e; padding: 12px 16px; margin-bottom: 14px; }
    .red-ink { color: #b91c1c; font-weight: 700; }
    table { width: 100%; border-collapse: collapse; margin: 10px 0 16px; font-size: 10.2pt; }
    th, td { border: 1px solid #555; padding: 6px 8px; text-align: left; vertical-align: top; }
    th { background: #f1f5f9; }
    .ms-item { margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px dashed #aaa; page-break-inside: avoid; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print"><button class="print-btn" onclick="window.print()">&#128424; Print / Save Checked Script PDF</button></div>

  <div class="box" style="text-align:center;">
    <div style="font-size:13pt;font-weight:700;">VERIFIED CBSE CLASS XII PHYSICS ANSWER SCRIPT &amp; ANALYSIS</div>
    <div style="margin-top:4px;font-size:10.5pt;"><strong>${escapeHtml(TEACHER_BRAND.name)}</strong> · ${escapeHtml(TEACHER_BRAND.designation)} · Contact: ${escapeHtml(TEACHER_BRAND.phone)}</div>
  </div>

  <div class="score-banner">
    <div>
      <div><strong>Student:</strong> ${escapeHtml(sub.studentName || "Student")} (${escapeHtml(sub.studentEmail || "")})</div>
      <div><strong>Paper:</strong> ${escapeHtml(sub.paper?.title || "Physics Competency Test")}</div>
      <div><strong>Verified By:</strong> ${escapeHtml(sub.verifiedBy || TEACHER_BRAND.name)}</div>
    </div>
    <div style="text-align:right;">
      <div style="font-size:20pt;font-weight:700;color:#0f766e;">${totalAwarded} / ${fullMarks}</div>
      <div style="font-weight:700;">${pct}% · ${pct >= 90 ? "A1 (Topper)" : pct >= 75 ? "A2 (Distinction)" : pct >= 60 ? "B1 (Good)" : "Needs Focus"}</div>
    </div>
  </div>

  ${sub.teacherOverallComment ? `<div class="box"><strong>Teacher's Final Remarks:</strong> <span class="red-ink">${escapeHtml(sub.teacherOverallComment)}</span></div>` : ""}

  <h3>1. Question-by-Question Checked Marks</h3>
  <table>
    <thead><tr><th>Q#</th><th>Sec</th><th>Max</th><th>Awarded</th><th>Remarks &amp; Feedback</th></tr></thead>
    <tbody>
      ${breakdown
        .map(
          (b) => `
        <tr>
          <td><strong>Q${b.qNo}</strong></td>
          <td>${escapeHtml(b.section)}</td>
          <td>${b.maxMarks}</td>
          <td class="red-ink">${b.finalMarks ?? b.aiMarks}</td>
          <td>${escapeHtml(b.teacherRemark || b.aiFeedback || "Checked")}</td>
        </tr>`
        )
        .join("")}
    </tbody>
  </table>

  <h3>2. Mistake &amp; Focus Analysis Report</h3>
  <div class="box">
    <p><strong>Strengths:</strong> ${escapeHtml((ana.strengths || []).join("; ") || "Good attempt.")}</p>
    <p><strong>Key Mistakes Identified:</strong> ${escapeHtml((ana.mistakes || []).join("; ") || "Review marking scheme steps.")}</p>
    <p><strong>What You Need to Focus On:</strong> ${escapeHtml((ana.focusTopics || []).join("; ") || "Formula accuracy, SI units & labelled diagrams.")}</p>
    ${ana.advice ? `<p><strong>Action Plan:</strong> ${escapeHtml(ana.advice)}</p>` : ""}
  </div>

  <h3>3. Official AI-Generated CBSE Marking Scheme</h3>
  ${(sub.paper?.questions || [])
    .map(
      (q) => `
    <div class="ms-item">
      <strong>Q${q.qNo} (${q.marks}M · Sec ${escapeHtml(q.section)}):</strong>
      ${q.type === "mcq" ? `<div><strong>Correct Option:</strong> (${escapeHtml(q.correctOption)})</div>` : ""}
      <div>${renderRichAiOutput(q.markingScheme || "", escapeHtml)}</div>
    </div>`
    )
    .join("")}
</body>
</html>`);
  win.document.close();
}

/* ============================================================================
   AI VISION COPY CHECKER (AUTO-SCORES MCQS + GRADES UPLOADED HANDWRITTEN COPY)
   ============================================================================ */
async function evaluateSubmissionWithAi({ paper, mcqAnswers, copyImages, studentNotes }) {
  // 1. Auto-grade Section A MCQs immediately
  const mcqResults = [];
  const subjQuestions = [];

  for (const q of paper.questions) {
    if (q.type === "mcq") {
      const picked = String(mcqAnswers[q.qNo] || "").toUpperCase();
      const isRight = picked && picked === String(q.correctOption || "").toUpperCase();
      mcqResults.push({
        qNo: q.qNo,
        section: q.section,
        maxMarks: q.marks,
        aiMarks: isRight ? q.marks : 0,
        finalMarks: isRight ? q.marks : 0,
        studentMcq: picked || "Unattempted",
        aiFeedback: isRight
          ? `Correct (${picked}).`
          : `Selected ${picked || "None"} · Official Answer: (${q.correctOption}).`,
        teacherRemark: ""
      });
    } else {
      subjQuestions.push(q);
    }
  }

  let subjResults = [];
  let analysisReport = {
    strengths: ["Completed online competency paper."],
    mistakes: ["Awaiting detailed subjective verification."],
    focusTopics: paper.chapterLabels?.slice(0, 2) || ["NCERT Derivations & SI Units"],
    advice: "Compare every subjective step against the official marking scheme below."
  };

  if (subjQuestions.length) {
    const qSummary = subjQuestions
      .map(
        (q) =>
          `Q${q.qNo} (${q.marks}M, Sec ${q.section}, Ch ${q.chapterNo}): ${q.text}\nMarking Scheme: ${q.markingScheme}`
      )
      .join("\n\n");

    const evalPrompt = `You are a strict CBSE Class XII Physics Board Examiner checking a student's uploaded handwritten answer copy photos.
Evaluate ONLY the subjective questions listed below against their Marking Scheme.
${studentNotes ? `Student's typed note/answers: ${studentNotes}` : ""}

SUBJECTIVE QUESTIONS & MARKING SCHEME:
${qSummary}

Return STRICT JSON ONLY:
{
  "subjectiveGrades": [
    {
      "qNo": 6,
      "aiMarks": 1.5,
      "aiFeedback": "Short specific step-marking remark: what earned marks and exact mistake/missing unit."
    }
  ],
  "analysisReport": {
    "strengths": ["1-2 short strengths"],
    "mistakes": ["2-3 specific mistakes observed in copy or MCQs"],
    "focusTopics": ["2-3 specific CBSE chapters/topics/skills to focus on"],
    "advice": "Concise 2-sentence board exam action plan."
  }
}
Rules: Award CBSE half-marks (0, 0.5, 1, 1.5, etc.) fairly. If a question is missing from the uploaded copy, award 0 and state "Not attempted in uploaded copy."`;

    try {
      const res = await fetch(AI_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: evalPrompt,
          imagePayloads: copyImages.map((img) => ({ base64: img.base64, mimeType: img.mimeType })),
          jsonMode: true
        })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.reply) throw new Error(data.error || "Vision check failed");
      const parsed = parseJsonFromAi(data.reply);

      const gradeMap = new Map((parsed.subjectiveGrades || []).map((g) => [Number(g.qNo), g]));
      subjResults = subjQuestions.map((q) => {
        const g = gradeMap.get(q.qNo);
        const rawM = g ? Math.max(0, Math.min(q.marks, Number(g.aiMarks) || 0)) : 0;
        return {
          qNo: q.qNo,
          section: q.section,
          maxMarks: q.marks,
          aiMarks: rawM,
          finalMarks: rawM,
          aiFeedback: g?.aiFeedback || "Pre-checked by AI; awaiting teacher review.",
          teacherRemark: ""
        };
      });
      if (parsed.analysisReport) {
        analysisReport = {
          strengths: Array.isArray(parsed.analysisReport.strengths) ? parsed.analysisReport.strengths : analysisReport.strengths,
          mistakes: Array.isArray(parsed.analysisReport.mistakes) ? parsed.analysisReport.mistakes : analysisReport.mistakes,
          focusTopics: Array.isArray(parsed.analysisReport.focusTopics) ? parsed.analysisReport.focusTopics : analysisReport.focusTopics,
          advice: String(parsed.analysisReport.advice || analysisReport.advice)
        };
      }
    } catch {
      subjResults = subjQuestions.map((q) => ({
        qNo: q.qNo,
        section: q.section,
        maxMarks: q.marks,
        aiMarks: 0,
        finalMarks: 0,
        aiFeedback: "Copy uploaded successfully — queued for Teacher evaluation.",
        teacherRemark: ""
      }));
    }
  }

  const checkedBreakdown = [...mcqResults, ...subjResults].sort((a, b) => a.qNo - b.qNo);
  const aiTotalMarks = checkedBreakdown.reduce((s, r) => s + (Number(r.aiMarks) || 0), 0);

  return { checkedBreakdown, aiTotalMarks, analysisReport };
}

/* ============================================================================
   MAIN UI CONTROLLER: CUSTOM EXAM BUILDER + EXAM RUNNER + CHECKED SCRIPTS INBOX
   ============================================================================ */
export function mountCustomExamHub({
  containerEl,
  getQuestions,
  getUser,
  parseMcq,
  escapeHtml,
  showToast
}) {
  if (!containerEl) return;

  let activeTab = "builder"; // builder | exam | scripts
  let selectedChapters = new Set([1, 2, 3, 9, 14]);
  let fullMarks = 35;
  let focusMode = "CBSE Competency & Application Mix";
  let currentPaper = null;
  let mcqAnswers = {};
  let uploadedCopyPages = [];
  let studentNotes = "";
  let mySubmissions = [];
  let savedPapers = [];
  let openScriptId = null;

  async function refreshMyScripts() {
    const user = getUser?.();
    const [subs, papers] = await Promise.all([
      fetchStudentExamSubmissions(user?.uid || "guest"),
      fetchUserGeneratedPapers(user?.uid || "guest")
    ]);
    mySubmissions = subs || [];
    savedPapers = papers || [];
    render();
  }

  function render() {
    const verifiedCount = mySubmissions.filter((s) => s.status === "verified").length;
    const pendingCount = mySubmissions.filter((s) => s.status !== "verified").length;

    containerEl.innerHTML = `
      <div class="cexam-shell">
        <div class="cexam-head">
          <div>
            <span class="badge badge-purple">&#10024; AI COMPETENCY PAPER &amp; COPY EVALUATION</span>
            <h3>Custom Chapter Exam · Handwritten Copy Check · Teacher Verification</h3>
            <p>Select your chapters &amp; full marks, download/print the official paper, answer MCQs online, upload your written copy, and receive your teacher-verified checked script + analysis + marking scheme.</p>
          </div>
          <div class="cexam-tabs">
            <button type="button" class="v-ch-pill ${activeTab === "builder" ? "active" : ""}" data-cetab="builder">&#128221; 1. Build Paper</button>
            ${currentPaper ? `<button type="button" class="v-ch-pill ${activeTab === "exam" ? "active" : ""}" data-cetab="exam">&#9997; 2. Active Exam</button>` : ""}
            <button type="button" class="v-ch-pill ${activeTab === "scripts" ? "active" : ""}" data-cetab="scripts">
              &#128203; My Checked Scripts ${verifiedCount ? `(${verifiedCount} Ready)` : pendingCount ? `(${pendingCount} Pending)` : ""}
            </button>
          </div>
        </div>

        <div id="cexamBody"></div>
      </div>
    `;

    containerEl.querySelectorAll("[data-cetab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.getAttribute("data-cetab");
        if (activeTab === "scripts") refreshMyScripts();
        render();
      });
    });

    const bodyEl = containerEl.querySelector("#cexamBody");
    if (activeTab === "builder") renderBuilder(bodyEl);
    else if (activeTab === "exam" && currentPaper) renderActiveExam(bodyEl);
    else renderScriptsInbox(bodyEl);
  }

  function renderBuilder(bodyEl) {
    bodyEl.innerHTML = `
      <div class="cexam-builder">
        <div class="cexam-field-head">
          <strong>1. Select NCERT Chapters (${selectedChapters.size} selected)</strong>
          <div class="q-action-group">
            <button type="button" class="btn btn-secondary btn-sm" id="ceSelectAll">Select All 14</button>
            <button type="button" class="btn btn-secondary btn-sm" id="ceClearCh">Clear</button>
          </div>
        </div>

        <div class="cexam-ch-grid">
          ${NCERT_CHAPTERS.map(
            (ch) => `
            <button type="button" class="cexam-ch-chip ${selectedChapters.has(ch.no) ? "selected" : ""}" data-cech="${ch.no}">
              <strong>Ch ${ch.no}</strong> ${escapeHtml(ch.name)}
            </button>`
          ).join("")}
        </div>

        <div class="cexam-config-row">
          <div>
            <label class="calc-const-label">2. Full Marks</label>
            <div class="cexam-marks-pills">
              ${[20, 35, 50, 70]
                .map(
                  (m) => `
                <button type="button" class="v-ch-pill ${fullMarks === m ? "active" : ""}" data-cemarks="${m}">
                  ${m} Marks (${BLUEPRINTS[m].timeMin}m)
                </button>`
                )
                .join("")}
            </div>
          </div>

          <div>
            <label class="calc-const-label" for="ceFocusSel">3. Paper Style</label>
            <select id="ceFocusSel" class="mock-select" style="width:100%;">
              ${[
                "CBSE Competency & Application Mix",
                "High-Yield Board Important Questions",
                "Derivations & Numericals Heavy"
              ]
                .map((opt) => `<option value="${escapeHtml(opt)}" ${focusMode === opt ? "selected" : ""}>${escapeHtml(opt)}</option>`)
                .join("")}
            </select>
          </div>
        </div>

        <div class="cexam-gen-bar">
          <button type="button" class="btn btn-primary" id="ceGenerateBtn">&#10024; Generate Competency Question Paper</button>
          <span class="cexam-hint">Assigns a unique Q.P. Code, saves the paper automatically, and unlocks Marking Scheme &amp; Analysis after copy submission.</span>
        </div>

        <div class="cexam-resume-box">
          <div class="cexam-resume-head">
            <strong>&#128270; Resume a Saved Paper by Q.P. Code (Submit Answer Script)</strong>
            <span>Printed a paper earlier? Enter its Q.P. Code to reload it &amp; upload your handwritten copy.</span>
          </div>
          <div class="cexam-resume-row">
            <input type="text" id="ceQpCodeInput" class="mock-select" placeholder="Enter Q.P. Code (e.g. QP-042-2612-8F2K)" style="flex:1;text-transform:uppercase;" />
            <button type="button" class="btn btn-secondary btn-sm" id="ceLoadQpBtn">Load Paper</button>
          </div>
          ${
            savedPapers.length
              ? `<div class="cexam-saved-chips">
                  ${savedPapers.slice(0, 6).map((sp) => `
                    <button type="button" class="cexam-saved-chip" data-load-qp="${escapeHtml(sp.qpCode)}">
                      <strong>${escapeHtml(sp.qpCode)}</strong>
                      <span>${sp.fullMarks}M · ${sp.submitted ? "&#9989; Submitted" : "&#128274; Pending Script"}</span>
                    </button>`).join("")}
                </div>`
              : ""
          }
        </div>
      </div>
    `;

    bodyEl.querySelectorAll("[data-cech]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const no = Number(btn.getAttribute("data-cech"));
        if (selectedChapters.has(no)) selectedChapters.delete(no);
        else selectedChapters.add(no);
        renderBuilder(bodyEl);
      });
    });

    bodyEl.querySelector("#ceSelectAll")?.addEventListener("click", () => {
      NCERT_CHAPTERS.forEach((c) => selectedChapters.add(c.no));
      renderBuilder(bodyEl);
    });
    bodyEl.querySelector("#ceClearCh")?.addEventListener("click", () => {
      selectedChapters.clear();
      renderBuilder(bodyEl);
    });

    bodyEl.querySelectorAll("[data-cemarks]").forEach((btn) => {
      btn.addEventListener("click", () => {
        fullMarks = Number(btn.getAttribute("data-cemarks")) || 35;
        renderBuilder(bodyEl);
      });
    });

    bodyEl.querySelector("#ceFocusSel")?.addEventListener("change", (e) => {
      focusMode = e.target.value;
    });

    bodyEl.querySelector("#ceGenerateBtn")?.addEventListener("click", async () => {
      if (!selectedChapters.size) {
        showToast("Please select at least 1 chapter.");
        return;
      }

      const FORGE_TIPS = [
        { tag: "BOARD EXAMINER TRAP", title: "Gauss's Law Flux Trick", text: "Electric flux Φ = q_enclosed / ε₀ depends ONLY on enclosed charge — never on the shape, size, or position of the charge inside the Gaussian surface." },
        { tag: "1-MARK SURESHOT", title: "YDSE Immersed in Water", text: "When Young's Double-Slit apparatus is immersed in a liquid of refractive index μ, fringe width shrinks to β' = β / μ because wavelength becomes λ/μ." },
        { tag: "NUMERICAL SHORTCUT", title: "de Broglie Wavelength vs Voltage", text: "For an electron accelerated through V volts: λ = 12.27 / √V Å. Doubling V reduces λ by a factor of √2." },
        { tag: "CONCEPT SPARK", title: "Why Soft Iron in Transformers?", text: "Soft iron has high magnetic permeability and a narrow hysteresis loop, minimizing hysteresis energy loss per AC cycle." },
        { tag: "BOARD EXAMINER TRAP", title: "Work Done on Equipotential Surface", text: "Moving any charge q along an equipotential surface does ZERO work (W = qΔV = 0) because electric field E is always perpendicular to the surface." },
        { tag: "HIGH-YIELD FORMULA", title: "Series LCR at Resonance", text: "At ω₀ = 1/√(LC), inductive and capacitive reactances cancel (X_L = X_C), impedance is minimum (Z = R), current is maximum, and power factor cos φ = 1." },
        { tag: "CONCEPT SPARK", title: "Brewster's Law & Polarisation", text: "At polarising angle i_B, reflected and refracted rays are perpendicular (i_B + r = 90°), giving μ = tan i_B." },
        { tag: "1-MARK SURESHOT", title: "Nuclear Density Is Constant", text: "Since R = R₀ A^(1/3), nuclear volume V ∝ A and mass M ∝ A — so nuclear density ρ ≈ 2.3 × 10¹⁷ kg/m³ is independent of mass number A!" },
        { tag: "BOARD EXAMINER TRAP", title: "Photoelectric Stopping Potential", text: "Increasing light intensity raises photocurrent (more photons/sec) but NEVER changes stopping potential V₀ — only frequency ν changes K_max and V₀." },
        { tag: "HIGH-YIELD FORMULA", title: "Mass Action Law in Semiconductors", text: "In thermal equilibrium, n_e · n_h = n_i² holds for both intrinsic and doped semiconductors. Trivalent doping → p-type; pentavalent → n-type." }
      ];

      const FORGE_STEPS = [
        `Scanning ${selectedChapters.size} selected NCERT chapter${selectedChapters.size > 1 ? "s" : ""} & CBSE 2023–2026 PYQ blueprint`,
        `Calibrating ${fullMarks}-Mark CBSE Sections A–E competency & case-study mix`,
        `Drafting fresh numericals, derivations & 300-DPI textbook diagrams`,
        `Verifying SI units, official step-marking scheme & locking unique Q.P. Code`
      ];

      let tipIdx = Math.floor(Math.random() * FORGE_TIPS.length);
      let stepIdx = 0;
      let elapsedSec = 0;

      bodyEl.innerHTML = `
        <div class="cexam-forge-stage">
          <div class="cexam-forge-orbit" aria-hidden="true">
            <svg viewBox="0 0 120 120" class="cexam-orbit-svg">
              <defs>
                <radialGradient id="forgeCoreGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stop-color="#38bdf8"/>
                  <stop offset="65%" stop-color="#6366f1"/>
                  <stop offset="100%" stop-color="#a855f7"/>
                </radialGradient>
              </defs>
              <ellipse cx="60" cy="60" rx="50" ry="18" class="forge-ring r1" />
              <ellipse cx="60" cy="60" rx="50" ry="18" class="forge-ring r2" />
              <ellipse cx="60" cy="60" rx="50" ry="18" class="forge-ring r3" />
              <circle cx="60" cy="60" r="14" fill="url(#forgeCoreGrad)" class="forge-core" />
              <circle cx="110" cy="60" r="4.2" fill="#38bdf8" class="forge-e e1" />
              <circle cx="60" cy="18" r="3.8" fill="#a855f7" class="forge-e e2" />
              <circle cx="24" cy="92" r="3.8" fill="#10b981" class="forge-e e3" />
            </svg>
          </div>

          <div class="cexam-forge-head">
            <span class="cexam-forge-pill"><i class="dash-pulse-dot"></i> AI QUANTUM EXAM FORGE · ${fullMarks} MARKS</span>
            <h3>Assembling Your CBSE Competency Paper</h3>
            <p id="ceForgeTimer">Elapsed: 0s · ${escapeHtml(focusMode)}</p>
          </div>

          <div class="cexam-forge-bar-wrap">
            <div class="cexam-forge-bar" id="ceForgeBar" style="width:14%;"></div>
          </div>

          <div class="cexam-forge-steps" id="ceForgeSteps">
            ${FORGE_STEPS.map((st, i) => `
              <div class="cexam-forge-step ${i === 0 ? "is-active" : ""}" data-fstep="${i}">
                <span class="fstep-dot">${i === 0 ? "&#9889;" : i + 1}</span>
                <span>${escapeHtml(st)}</span>
              </div>`).join("")}
          </div>

          <div class="cexam-forge-tip" id="ceForgeTipBox">
            <div class="cexam-forge-tip-top">
              <span class="badge badge-blue" id="ceTipTag">${escapeHtml(FORGE_TIPS[tipIdx].tag)}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="ceNextTipBtn" style="padding:3px 10px;font-size:0.75rem;">Next Physics Flash &#8594;</button>
            </div>
            <strong id="ceTipTitle">${escapeHtml(FORGE_TIPS[tipIdx].title)}</strong>
            <p id="ceTipText">${escapeHtml(FORGE_TIPS[tipIdx].text)}</p>
          </div>
        </div>
      `;

      const updateTip = () => {
        const t = FORGE_TIPS[tipIdx % FORGE_TIPS.length];
        const tagEl = bodyEl.querySelector("#ceTipTag");
        const titleEl = bodyEl.querySelector("#ceTipTitle");
        const textEl = bodyEl.querySelector("#ceTipText");
        if (tagEl) tagEl.textContent = t.tag;
        if (titleEl) titleEl.textContent = t.title;
        if (textEl) textEl.textContent = t.text;
      };

      bodyEl.querySelector("#ceNextTipBtn")?.addEventListener("click", () => {
        tipIdx = (tipIdx + 1) % FORGE_TIPS.length;
        updateTip();
      });

      const forgeTimer = setInterval(() => {
        elapsedSec++;
        const tEl = bodyEl.querySelector("#ceForgeTimer");
        if (tEl) tEl.textContent = `Elapsed: ${elapsedSec}s · ${focusMode}`;
        const pct = Math.min(92, 14 + elapsedSec * 5.5);
        const barEl = bodyEl.querySelector("#ceForgeBar");
        if (barEl) barEl.style.width = `${pct}%`;

        const targetStep = Math.min(FORGE_STEPS.length - 1, Math.floor(elapsedSec / 3));
        if (targetStep !== stepIdx) {
          stepIdx = targetStep;
          bodyEl.querySelectorAll("[data-fstep]").forEach((el, i) => {
            el.classList.toggle("is-done", i < stepIdx);
            el.classList.toggle("is-active", i === stepIdx);
            const dot = el.querySelector(".fstep-dot");
            if (dot) dot.innerHTML = i < stepIdx ? "&#10003;" : i === stepIdx ? "&#9889;" : String(i + 1);
          });
        }
        if (elapsedSec % 4 === 0) {
          tipIdx = (tipIdx + 1) % FORGE_TIPS.length;
          updateTip();
        }
      }, 1000);

      try {
        const _pQuota = consumePaperQuota("Custom Model / Sample Question Paper");
      if (!_pQuota.allowed) { btn.disabled = false; btn.textContent = "Generate Competency Paper"; return; }
      currentPaper = await generateCompetencyPaper({
          selectedChapters: [...selectedChapters].sort((a, b) => a - b),
          fullMarks,
          focusMode,
          allQuestions: getQuestions(),
          parseMcq
        });
        clearInterval(forgeTimer);
        const user = getUser?.();
        await saveGeneratedPaper(currentPaper, user);
        savedPapers = [currentPaper, ...savedPapers.filter((x) => x.qpCode !== currentPaper.qpCode)];
        mcqAnswers = {};
        uploadedCopyPages = [];
        studentNotes = "";
        activeTab = "exam";
        showToast(`Paper ${currentPaper.qpCode} ready & saved (${currentPaper.fullMarks} Marks)!`);
        render();
      } catch (err) {
        clearInterval(forgeTimer);
        showToast("Could not generate paper. Please try again.");
        renderBuilder(bodyEl);
      }
    });

    async function loadPaperByCode(code) {
      const clean = String(code || "").trim().toUpperCase();
      if (!clean) {
        showToast("Please enter a valid Q.P. Code.");
        return;
      }
      const found = await fetchGeneratedPaperByCode(clean);
      if (!found) {
        showToast(`No saved paper found for code ${clean}.`);
        return;
      }
      currentPaper = found;
      mcqAnswers = {};
      uploadedCopyPages = [];
      studentNotes = "";
      activeTab = "exam";
      showToast(`Loaded Paper ${found.qpCode} (${found.fullMarks} Marks)!`);
      render();
    }

    bodyEl.querySelector("#ceLoadQpBtn")?.addEventListener("click", () => {
      loadPaperByCode(bodyEl.querySelector("#ceQpCodeInput")?.value);
    });
    bodyEl.querySelectorAll("[data-load-qp]").forEach((chip) => {
      chip.addEventListener("click", () => loadPaperByCode(chip.getAttribute("data-load-qp")));
    });
  }

  
// v12.8: Shared KaTeX math renderer (handles $...$ and $$...$$ with fallback & retry)
function renderKatexSafe(el, attempt = 0) {
  if (!el) return;
  if (typeof window.renderMathInElement === "function") {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        throwOnError: false,
        strict: false,
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"]
      });
      return;
    } catch (_) {}
  }
  if (window.katex && typeof window.katex.renderToString === "function") {
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue && n.nodeValue.includes("$")) {
        const p = n.parentElement;
        if (p && !p.closest(".katex, script, style, textarea, pre, code")) nodes.push(n);
      }
    }
    for (const tn of nodes) {
      const html = tn.nodeValue.replace(/\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g, (m, disp, inl) => {
        try {
          return window.katex.renderToString(disp || inl, { displayMode: !!disp, throwOnError: false, strict: false });
        } catch (_) { return m; }
      });
      if (html !== tn.nodeValue) {
        const span = document.createElement("span");
        span.innerHTML = html;
        tn.replaceWith(...span.childNodes);
      }
    }
    return;
  }
  if (attempt < 15) setTimeout(() => renderKatexSafe(el, attempt + 1), 200);
}

function renderActiveExam(bodyEl) {
    const p = currentPaper;
    const normQs = orderPaperByCbseProforma((p.questions || []).map(normalizeMcqQuestion));
    const mcqQs = normQs.filter((q) => q.type === "mcq" || q.type === "ar");
    const subjQs = normQs.filter((q) => q.type !== "mcq" && q.type !== "ar");

    bodyEl.innerHTML = `
      <div class="cexam-active">
        <div class="cexam-paper-banner">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;">
              <span class="badge badge-blue" style="font-family:monospace;font-size:0.82rem;">Q.P. Code: ${escapeHtml(p.qpCode || "QP-042")}</span>
              <button type="button" class="btn btn-secondary btn-sm" id="ceCopyCodeBtn" style="padding:2px 8px;font-size:0.74rem;">&#128203; Copy Code</button>
            </div>
            <strong>${escapeHtml(p.title)}</strong>
            <div style="font-size:0.82rem;color:var(--muted);">
              Full Marks: <strong>${p.fullMarks}</strong> · Time: <strong>${p.timeMin} min</strong> · ${p.questions.length} Questions · Saved for later submission
            </div>
          </div>
          <div class="q-action-group">
            <button type="button" class="btn btn-primary btn-sm" id="cePrintPaperBtn">&#128424; Download / Print Question Paper (PDF)</button>
            <button type="button" class="btn btn-secondary btn-sm" id="ceNewPaperBtn">Build Another</button>
          </div>
        </div>

        ${
          mcqQs.length
            ? `
          <div class="cexam-sec-box">
            <h4>Section A — Answer MCQs Directly Online (${mcqQs.length} × 1M)</h4>
            ${mcqQs
              .map(
                (q) => `
              <div class="cexam-q-card">
                <div class="cexam-q-top">
                  <strong>Q${q.qNo}.</strong>
                  <span class="badge badge-blue">1 Mark · Ch ${q.chapterNo}</span>
                </div>
                ${q.type === "ar" && q.assertion ? `<div class="cexam-q-text"><div><strong>Assertion (A):</strong> ${formatExamText(q.assertion, escapeHtml)}</div><div><strong>Reason (R):</strong> ${formatExamText(q.reason, escapeHtml)}</div></div>` : `<div class="cexam-q-text">${formatExamText(q.text, escapeHtml)}${q.orText ? `<div style="text-align:center;font-weight:700;margin:6px 0;">— OR —</div>${formatExamText(q.orText, escapeHtml)}` : ""}</div>`}
                ${q.diagramPath ? `<div class="cexam-diag-wrap"><img src="./${escapeHtml(q.diagramPath)}" alt="Exam figure" /></div>` : q.diagramType && q.diagramType !== "none" ? `<div class="cexam-diag-wrap">${renderPhysicsDiagramSvg(q.diagramType)}</div>` : ""}
                <div class="cexam-mcq-grid">
                  ${(q.options || [])
                    .map((opt, i) => {
                      const key = ["A", "B", "C", "D"][i];
                      const chosen = mcqAnswers[q.qNo] === key;
                      return `<button type="button" class="cexam-mcq-opt ${chosen ? "selected" : ""}" data-cemcq-q="${q.qNo}" data-cemcq-k="${key}"><strong>(${key})</strong> ${formatExamText(opt, escapeHtml)}</button>`;
                    })
                    .join("")}
                </div>
              </div>`
              )
              .join("")}
          </div>`
            : ""
        }

        ${
          subjQs.length
            ? `
          <div class="cexam-sec-box">
            <h4>Sections B–E — Write Answers on Paper Copy &amp; Upload Below</h4>
            ${subjQs
              .map(
                (q) => `
              <div class="cexam-q-card">
                <div class="cexam-q-top">
                  <strong>Q${q.qNo}. (Section ${escapeHtml(q.section)})</strong>
                  <span class="badge badge-amber">${q.marks} Marks · Ch ${q.chapterNo}</span>
                </div>
                ${q.type === "ar" && q.assertion ? `<div class="cexam-q-text"><div><strong>Assertion (A):</strong> ${formatExamText(q.assertion, escapeHtml)}</div><div><strong>Reason (R):</strong> ${formatExamText(q.reason, escapeHtml)}</div></div>` : `<div class="cexam-q-text">${formatExamText(q.text, escapeHtml)}${q.orText ? `<div style="text-align:center;font-weight:700;margin:6px 0;">— OR —</div>${formatExamText(q.orText, escapeHtml)}` : ""}</div>`}
                ${q.diagramPath ? `<div class="cexam-diag-wrap"><img src="./${escapeHtml(q.diagramPath)}" alt="Exam figure" /></div>` : q.diagramType && q.diagramType !== "none" ? `<div class="cexam-diag-wrap">${renderPhysicsDiagramSvg(q.diagramType)}</div>` : ""}
              </div>`
              )
              .join("")}
          </div>`
            : ""
        }

        <div class="cexam-upload-card">
          <h4>&#128248; Upload Your Handwritten Answer Copy (Up to 6 Pages)</h4>
          <p style="margin:0 0 10px;font-size:0.85rem;color:var(--muted);">
            AI will check your written copy line-by-line and send it to <strong>Subhajit Das (Admin)</strong> for final teacher verification. Once verified, your checked script, marks, analysis report, and marking scheme will appear automatically in <strong>My Checked Scripts</strong>.
          </p>

          <input type="file" id="ceCopyInput" accept="image/*" multiple class="hidden" />
          <div class="q-action-group">
            <button type="button" class="btn btn-secondary btn-sm" id="cePickPagesBtn">&#128247; Add Answer Copy Photos</button>
            <span style="font-size:0.82rem;color:var(--muted);">${uploadedCopyPages.length} / 6 pages attached</span>
          </div>

          ${
            uploadedCopyPages.length
              ? `
            <div class="cexam-thumbs">
              ${uploadedCopyPages
                .map(
                  (pg, idx) => `
                <div class="cexam-thumb-item">
                  <img src="${pg.dataUrl}" alt="Page ${idx + 1}" />
                  <span>Page ${idx + 1}</span>
                  <button type="button" class="cexam-thumb-del" data-cedel-pg="${idx}" title="Remove page">&times;</button>
                </div>`
                )
                .join("")}
            </div>`
              : ""
          }

          <textarea id="ceStudentNotes" class="eval-textarea" style="margin-top:10px;" placeholder="Optional: add any typed note or mention question numbers written on your copy...">${escapeHtml(studentNotes)}</textarea>

          <div style="margin-top:12px;">
            <button type="button" class="btn btn-primary" id="ceSubmitExamBtn">&#10024; Submit Answer Copy for AI Check &amp; Teacher Verification</button>
          </div>
        </div>

        <div class="cexam-locked-panel">
          <div class="cexam-locked-item">
            <span class="cexam-lock-ico">&#128274;</span>
            <div>
              <strong>Official CBSE Marking Scheme</strong>
              <p>Locked until you submit your answer script for Q.P. Code <strong>${escapeHtml(p.qpCode || "")}</strong>.</p>
            </div>
          </div>
          <div class="cexam-locked-item">
            <span class="cexam-lock-ico">&#128274;</span>
            <div>
              <strong>AI Mistake &amp; Performance Analysis Report</strong>
              <p>Activates automatically after answer script submission &amp; teacher verification.</p>
            </div>
          </div>
        </div>
      </div>
    `;

    bodyEl.querySelector("#cePrintPaperBtn")?.addEventListener("click", () => {
      openPrintableQuestionPaper(p, escapeHtml);
    });
    bodyEl.querySelector("#ceCopyCodeBtn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(p.qpCode || "").catch(() => {});
      showToast(`Copied Q.P. Code: ${p.qpCode}`);
    });
    bodyEl.querySelector("#ceNewPaperBtn")?.addEventListener("click", () => {
      activeTab = "builder";
      render();
    });

    bodyEl.querySelectorAll("[data-cemcq-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qNo = Number(btn.getAttribute("data-cemcq-q"));
        const key = btn.getAttribute("data-cemcq-k");
        mcqAnswers[qNo] = key;
        renderActiveExam(bodyEl);
      });
    });

    const fileInput = bodyEl.querySelector("#ceCopyInput");
    bodyEl.querySelector("#cePickPagesBtn")?.addEventListener("click", () => fileInput?.click());
    fileInput?.addEventListener("change", async () => {
      const files = [...(fileInput.files || [])].slice(0, 6 - uploadedCopyPages.length);
      if (!files.length) return;
      showToast("Optimizing answer copy photos…");
      for (const f of files) {
        try {
          const compressed = await compressCopyPhoto(f);
          uploadedCopyPages.push(compressed);
        } catch {
          // ignore bad file
        }
      }
      renderActiveExam(bodyEl);
    });

    bodyEl.querySelectorAll("[data-cedel-pg]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-cedel-pg"));
        uploadedCopyPages.splice(idx, 1);
        renderActiveExam(bodyEl);
      });
    });

    bodyEl.querySelector("#ceStudentNotes")?.addEventListener("input", (e) => {
      studentNotes = e.target.value;
    });

    bodyEl.querySelector("#ceSubmitExamBtn")?.addEventListener("click", async () => {
      if (subjQs.length && !uploadedCopyPages.length && !studentNotes.trim()) {
        showToast("Please upload at least 1 photo of your written answer copy (or type your answers).");
        return;
      }
      const btn = bodyEl.querySelector("#ceSubmitExamBtn");
      btn.disabled = true;
      btn.innerHTML = "&#9203; AI Checking Your Copy &amp; Sending to Teacher…";

      try {
        const user = getUser?.();
        const evalRes = await evaluateSubmissionWithAi({
          paper: currentPaper,
          mcqAnswers,
          copyImages: uploadedCopyPages,
          studentNotes
        });

        // Strip raw base64 duplicate before saving to keep Firestore doc compact (keep dataUrl only)
        const storedImages = uploadedCopyPages.map((pg, i) => ({
          name: pg.name || `Page_${i + 1}.jpg`,
          dataUrl: pg.dataUrl
        }));

        await saveExamSubmission({
          uid: user?.uid || "guest",
          studentName: user?.displayName || user?.email?.split("@")[0] || "Student",
          studentEmail: user?.email || "",
          paper: currentPaper,
          mcqAnswers,
          copyImages: storedImages,
          studentNotes,
          checkedBreakdown: evalRes.checkedBreakdown,
          aiTotalMarks: evalRes.aiTotalMarks,
          finalTotalMarks: evalRes.aiTotalMarks,
          analysisReport: evalRes.analysisReport,
          status: "pending_admin",
          teacherOverallComment: ""
        });

        await refreshMyScripts();
        activeTab = "scripts";
        showToast("Submitted! AI checked your copy and sent it to Subhajit Das for verification.");
        render();
      } catch (err) {
        showToast("Submission failed: " + (err.message || "Try again."));
        btn.disabled = false;
        btn.innerHTML = "&#10024; Submit Answer Copy for AI Check &amp; Teacher Verification";
      }
    });
    renderKatexSafe(bodyEl);
  }

  function renderScriptsInbox(bodyEl) {
    if (!mySubmissions.length) {
      bodyEl.innerHTML = `
        <div class="empty-state" style="padding:28px;">
          <p style="margin:0 0 10px;">No custom exam scripts submitted yet.</p>
          <button type="button" class="btn btn-primary btn-sm" id="ceGoBuildBtn">Build Your First Competency Paper &rarr;</button>
        </div>`;
      bodyEl.querySelector("#ceGoBuildBtn")?.addEventListener("click", () => {
        activeTab = "builder";
        render();
      });
      return;
    }

    const activeSub = mySubmissions.find((s) => s.id === openScriptId) || null;
    if (activeSub && activeSub.status === "verified") {
      const breakdown = activeSub.checkedBreakdown || [];
      const totalAwarded = breakdown.reduce((s, b) => s + (Number(b.finalMarks ?? b.aiMarks) || 0), 0);
      const maxM = Number(activeSub.paper?.fullMarks) || 70;
      const pct = maxM ? Math.round((totalAwarded / maxM) * 100) : 0;
      const ana = activeSub.analysisReport || {};

      bodyEl.innerHTML = `
        <div class="cexam-report-view">
          <div class="cexam-paper-banner">
            <button type="button" class="btn btn-secondary btn-sm" id="ceBackScriptsBtn">&larr; All Scripts</button>
            <button type="button" class="btn btn-primary btn-sm" id="cePrintCheckedBtn">&#128424; Download Checked Script + Marking Scheme (PDF)</button>
          </div>

          <div class="cexam-score-hero">
            <div>
              <span class="badge badge-teal">&#10003; VERIFIED BY ${escapeHtml(activeSub.verifiedBy || TEACHER_BRAND.name)}</span>
              <h3 style="margin:6px 0 4px;">${escapeHtml(activeSub.paper?.title || "Competency Exam")}</h3>
              <p style="margin:0;font-size:0.85rem;color:var(--muted);">Verified on ${new Date(activeSub.verifiedAt || activeSub.submittedAt).toLocaleString()}</p>
            </div>
            <div class="cexam-score-big">
              <strong>${totalAwarded}<span>/${maxM}</span></strong>
              <small>${pct}%</small>
            </div>
          </div>

          ${
            activeSub.teacherOverallComment
              ? `<div class="ai-callout"><strong>Teacher's Remarks (${escapeHtml(activeSub.verifiedBy || "Subhajit Das")}):</strong> ${escapeHtml(activeSub.teacherOverallComment)}</div>`
              : ""
          }

          <div class="cexam-analysis-grid">
            <div class="cexam-ana-card">
              <h5>&#128170; Your Strengths</h5>
              <ul>${(ana.strengths || []).map((x) => `<li>${escapeHtml(x)}</li>`).join("") || "<li>Good attempt!</li>"}</ul>
            </div>
            <div class="cexam-ana-card warn">
              <h5>&#9888; Where You Made Mistakes</h5>
              <ul>${(ana.mistakes || []).map((x) => `<li>${escapeHtml(x)}</li>`).join("") || "<li>Check marking scheme below.</li>"}</ul>
            </div>
            <div class="cexam-ana-card focus">
              <h5>&#127919; What You Need to Focus On</h5>
              <ul>${(ana.focusTopics || []).map((x) => `<li>${escapeHtml(x)}</li>`).join("") || "<li>Formula & SI unit precision.</li>"}</ul>
              ${ana.advice ? `<p style="margin:8px 0 0;font-size:0.83rem;"><strong>Next Step:</strong> ${escapeHtml(ana.advice)}</p>` : ""}
            </div>
          </div>

          <h4 style="margin:16px 0 8px;">Question-by-Question Checked Marks &amp; Marking Scheme</h4>
          <div class="cexam-checked-list">
            ${(activeSub.paper?.questions || [])
              .map((q) => {
                const row = breakdown.find((b) => Number(b.qNo) === Number(q.qNo)) || {};
                const awarded = row.finalMarks ?? row.aiMarks ?? 0;
                return `
                <div class="cexam-checked-item">
                  <div class="cexam-q-top">
                    <strong>Q${q.qNo} (Sec ${escapeHtml(q.section)} · Ch ${q.chapterNo})</strong>
                    <span class="badge ${awarded >= q.marks ? "badge-teal" : awarded > 0 ? "badge-amber" : "badge-purple"}">${awarded} / ${q.marks} Marks</span>
                  </div>
                  ${q.type === "ar" && q.assertion ? `<div class="cexam-q-text"><div><strong>Assertion (A):</strong> ${formatExamText(q.assertion, escapeHtml)}</div><div><strong>Reason (R):</strong> ${formatExamText(q.reason, escapeHtml)}</div></div>` : `<div class="cexam-q-text">${formatExamText(q.text, escapeHtml)}${q.orText ? `<div style="text-align:center;font-weight:700;margin:6px 0;">— OR —</div>${formatExamText(q.orText, escapeHtml)}` : ""}</div>`}
                  <div class="cexam-red-remark"><strong>Examiner Remark:</strong> ${escapeHtml(row.teacherRemark || row.aiFeedback || "Checked")}</div>
                  <details class="cexam-ms-details">
                    <summary>View AI-Generated CBSE Marking Scheme</summary>
                    <div style="margin-top:8px;">
                      ${q.type === "mcq" ? `<p style="margin:0 0 4px;"><strong>Official Option:</strong> (${escapeHtml(q.correctOption)})</p>` : ""}
                      ${renderRichAiOutput(q.markingScheme || "", escapeHtml)}
                    </div>
                  </details>
                </div>`;
              })
              .join("")}
          </div>
        </div>
      `;

      bodyEl.querySelector("#ceBackScriptsBtn")?.addEventListener("click", () => {
        openScriptId = null;
        renderScriptsInbox(bodyEl);
      });
      bodyEl.querySelector("#cePrintCheckedBtn")?.addEventListener("click", () => {
        openPrintableCheckedReport(activeSub, escapeHtml);
      });
      return;
    }

    bodyEl.innerHTML = `
      <div class="cexam-scripts-list">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <span style="font-size:0.85rem;color:var(--muted);">Teacher-verified scripts unlock your checked marks, mistake analysis &amp; official marking scheme automatically.</span>
          <button type="button" class="btn btn-secondary btn-sm" id="ceRefreshScriptsBtn">&#128260; Refresh Status</button>
        </div>
        ${mySubmissions
          .map((s) => {
            const isVerified = s.status === "verified";
            const totalAwarded = (s.checkedBreakdown || []).reduce((acc, b) => acc + (Number(b.finalMarks ?? b.aiMarks) || 0), 0);
            return `
            <div class="cexam-script-row">
              <div>
                <strong>${escapeHtml(s.paper?.title || "Competency Exam")}</strong>
                <div style="font-size:0.8rem;color:var(--muted);">
                  Submitted ${new Date(s.submittedAt).toLocaleString()} · Full Marks: ${s.paper?.fullMarks || 0} · ${(s.copyImages || []).length} copy page(s)
                </div>
              </div>
              <div class="q-action-group">
                ${
                  isVerified
                    ? `<span class="badge badge-teal">&#10003; Verified · ${totalAwarded}/${s.paper?.fullMarks || 0}</span>
                       <button type="button" class="btn btn-primary btn-sm" data-ceopen-script="${escapeHtml(s.id)}">Open Checked Script &rarr;</button>`
                    : `<span class="badge badge-amber">&#9203; AI Pre-Checked · Awaiting Teacher Verification</span>`
                }
              </div>
            </div>`;
          })
          .join("")}
      </div>
    `;

    bodyEl.querySelector("#ceRefreshScriptsBtn")?.addEventListener("click", () => {
      refreshMyScripts();
      showToast("Checked for teacher updates!");
    });
    bodyEl.querySelectorAll("[data-ceopen-script]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openScriptId = btn.getAttribute("data-ceopen-script");
        renderScriptsInbox(bodyEl);
      });
    });
  }

  refreshMyScripts();
  render();
}
