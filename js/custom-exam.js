/**
 * CBSE Class XII Physics (042) — AI Custom Competency Exam Generator,
 * Printable Board Paper Engine, Handwritten Copy AI Checker & Teacher-Verified Script Release (v5.8)
 */

import { AI_PROXY_URL, renderRichAiOutput } from "./ai-tutor.js?v=6.2";
import {
  saveExamSubmission,
  fetchStudentExamSubmissions,
  saveGeneratedQuestionsToBank,
  saveGeneratedPaper,
  fetchGeneratedPaperByCode,
  fetchUserGeneratedPapers
} from "./firebase-service.js?v=6.2";
import { renderTextbookDiagramSvg } from "./textbook-diagrams.js?v=6.2";

export const TEACHER_BRAND = {
  name: "SUBHAJIT DAS",
  phone: "8293425307",
  designation: 'PGT Physics at "The Future Scholars Academy"'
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
  20: { timeMin: 45, sections: [{ sec: "A", marks: 1, count: 5 }, { sec: "B", marks: 2, count: 2 }, { sec: "C", marks: 3, count: 2 }, { sec: "E", marks: 5, count: 1 }] },
  35: { timeMin: 90, sections: [{ sec: "A", marks: 1, count: 8 }, { sec: "B", marks: 2, count: 3 }, { sec: "C", marks: 3, count: 4 }, { sec: "D", marks: 4, count: 1 }, { sec: "E", marks: 5, count: 1 }] },
  50: { timeMin: 120, sections: [{ sec: "A", marks: 1, count: 11 }, { sec: "B", marks: 2, count: 4 }, { sec: "C", marks: 3, count: 4 }, { sec: "D", marks: 4, count: 1 }, { sec: "E", marks: 5, count: 3 }] },
  70: { timeMin: 180, sections: [{ sec: "A", marks: 1, count: 16 }, { sec: "B", marks: 2, count: 5 }, { sec: "C", marks: 3, count: 7 }, { sec: "D", marks: 4, count: 2 }, { sec: "E", marks: 5, count: 3 }] }
};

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

/**
 * Safely renders CBSE Physics exam text with proper subscripts, superscripts,
 * inequalities (<, >), and LaTeX without ever stripping math comparisons!
 */
export function formatExamText(rawText, escapeHtml) {
  let s = String(rawText || "").trim();
  if (!s) return "";

  // Preserve ONLY genuine safe inline formatting tags using tokens before escaping/LaTeX
  const savedTags = [];
  s = s.replace(/<\/?(sub|sup|b|i|em|strong|br\s*\/?)>/gi, (m) => {
    const idx = savedTags.length;
    savedTags.push(m.toLowerCase());
    return `@@TAG${idx}@@`;
  });

  // Render via KaTeX + rich markdown (safely escapes raw < and > inequalities!)
  let html = renderRichAiOutput(s, escapeHtml);

  // Restore preserved <sub>, <sup>, <b>, <i>, <br>
  html = html.replace(/@@TAG(\d+)@@/g, (_, idx) => savedTags[Number(idx)] || "");

  // Clean up any plain-text physics notation outside KaTeX spans (e.g. 1/r^2, q_1, 10^-6)
  // Only apply to text chunks that don't contain katex markup
  if (!html.includes("katex")) {
    html = html
      .replace(/\b([a-zA-Z])_(\d{1,2}|[a-zA-Z]{1,2})\b/g, "$1<sub>$2</sub>")
      .replace(/\b(10|\d+|[a-zA-Z])\^(-?\d{1,2})\b/g, "$1<sup>$2</sup>");
  }
  return html;
}

/**
 * Extracts inline (A) ... (B) ... (C) ... (D) ... MCQ options if jammed into the question stem.
 */
function normalizeMcqQuestion(q) {
  let text = String(q.text || "").trim();
  let options = Array.isArray(q.options) ? q.options.map((o) => String(o || "").trim()).filter(Boolean) : [];
  let type = q.type;

  if (options.length < 4 && Number(q.marks) === 1) {
    // Match inline (A) ... (B) ... (C) ... (D) ...
    const m = text.match(/^([\s\S]*?)\(\s*A\s*\)\s*([\s\S]+?)\(\s*B\s*\)\s*([\s\S]+?)\(\s*C\s*\)\s*([\s\S]+?)\(\s*D\s*\)\s*([\s\S]+)$/i);
    if (m) {
      text = m[1].trim().replace(/[:;\s]+$/, ":");
      options = [m[2].trim(), m[3].trim(), m[4].trim(), m[5].trim()];
      type = "mcq";
    }
  }
  return { ...q, text, options: options.slice(0, 4), type };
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
    reader.onerror = () => reject(new Error("Could not read image."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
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

/* ============================================================================
   GENERATE AI COMPETENCY QUESTION PAPER (WITH OFFLINE PYQ FALLBACK)
   ============================================================================ */
async function generateCompetencyPaper({ selectedChapters, fullMarks, focusMode, allQuestions, parseMcq }) {
  const bp = BLUEPRINTS[fullMarks] || BLUEPRINTS[35];
  const chNames = selectedChapters.map((no) => {
    const found = NCERT_CHAPTERS.find((c) => c.no === no);
    return `Ch ${no}: ${found ? found.name : "Physics"}`;
  });

  const secDesc = bp.sections.map((s) => `Section ${s.sec}: ${s.count} question(s) of ${s.marks} mark(s) each`).join("; ");

  const prompt = `Generate an exam-ready CBSE Class XII Physics (Code 042) Competency-Based Question Paper.
Selected Chapters: ${chNames.join(", ")}
Full Marks: ${fullMarks} | Time: ${bp.timeMin} minutes | Focus: ${focusMode}
Exact Blueprint Required: ${secDesc}.

Return STRICT JSON ONLY with this exact schema:
{
  "title": "CBSE Class XII Physics Competency Test",
  "fullMarks": ${fullMarks},
  "timeMin": ${bp.timeMin},
  "questions": [
    {
      "qNo": 1,
      "section": "A",
      "marks": 1,
      "chapterNo": 1,
      "type": "mcq",
      "text": "Question text with clean LaTeX math ($...$)",
      "options": ["Option A text", "Option B text", "Option C text", "Option D text"],
      "correctOption": "A",
      "diagramType": "none | ray_lens | prism | ydse | lcr_circuit | wheatstone | rectifier | pn_diode | photoelectric | binding_energy | dipole",
      "markingScheme": "Concise official CBSE step-marking answer with LaTeX and SI units"
    }
  ]
}
Rules:
- Section A questions MUST have "type": "mcq", 4 concise "options", and "correctOption" ("A"|"B"|"C"|"D").
- Sections B, C, D, E MUST have "type": "subjective", "options": [], and detailed step-by-step "markingScheme" showing exact mark split like (1/2 + 1/2 + 1).
- Include competency/application/case-study questions and set a matching "diagramType" (not "none") on 2-4 questions where a diagram improves clarity.
- Total marks of all questions MUST equal ${fullMarks}.`;

  try {
    const res = await fetch(AI_PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, jsonMode: true })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.reply) throw new Error(data.error || "AI unavailable");
    const parsed = parseJsonFromAi(data.reply);
    if (!Array.isArray(parsed.questions) || !parsed.questions.length) {
      throw new Error("Empty question list");
    }
    // Pair real 300-DPI diagram from PYQ bank if available for that chapter
    const normalized = parsed.questions.map((q, idx) => {
      const chNo = Number(q.chapterNo) || selectedChapters[idx % selectedChapters.length] || 1;
      const diagType = q.diagramType && q.diagramType !== "none" ? q.diagramType : "none";
      return {
        qNo: idx + 1,
        section: String(q.section || (Number(q.marks) === 1 ? "A" : "B")).toUpperCase(),
        marks: Number(q.marks) || 1,
        chapterNo: chNo,
        type: String(q.type || (Number(q.marks) === 1 ? "mcq" : "subjective")).toLowerCase(),
        text: String(q.text || ""),
        options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
        correctOption: String(q.correctOption || "A").toUpperCase().slice(0, 1),
        diagramType: diagType,
        diagramPath: "",
        markingScheme: String(q.markingScheme || "Refer to NCERT step-marking scheme.")
      };
    });
    // Silently save all newly generated AI questions in the background to grow the Question Bank
    saveGeneratedQuestionsToBank(normalized, { source: "Live AI Competency Paper" }).catch(() => {});

    const cleanQuestions = normalized.map(normalizeMcqQuestion);
    return {
      id: `paper_${Date.now()}`,
      qpCode: generateQpCode(),
      title: parsed.title || `CBSE Class XII Physics (${fullMarks} Marks)`,
      chapters: selectedChapters,
      chapterLabels: chNames,
      fullMarks: cleanQuestions.reduce((s, q) => s + q.marks, 0),
      timeMin: bp.timeMin,
      createdAt: new Date().toISOString(),
      source: "Live AI Competency Paper",
      submitted: false,
      questions: cleanQuestions
    };
  } catch {
    // Smart Offline Blueprint Fallback from verified PYQ bank
    const pool = allQuestions.filter((q) => selectedChapters.includes(Number(q.chapter_no)));
    const usePool = pool.length >= 6 ? pool : allQuestions;
    const picked = [];
    const usedIds = new Set();

    for (const s of bp.sections) {
      let cands = usePool.filter((q) => Number(q.marks) === s.marks && !usedIds.has(q.id));
      if (cands.length < s.count) {
        cands = [...cands, ...usePool.filter((q) => !usedIds.has(q.id))];
      }
      cands.sort(() => Math.random() - 0.5);
      for (const q of cands.slice(0, s.count)) {
        usedIds.add(q.id);
        const mcqInfo = s.marks === 1 && parseMcq ? parseMcq(q) : null;
        const isMcq = Boolean(mcqInfo?.isMcq && mcqInfo.options?.length === 4);
        picked.push({
          qNo: picked.length + 1,
          section: s.sec,
          marks: s.marks,
          chapterNo: Number(q.chapter_no) || 1,
          type: isMcq ? "mcq" : "subjective",
          text: isMcq ? mcqInfo.stem : String(q.question_text || "").trim(),
          options: isMcq ? mcqInfo.options.map((o) => o.text) : [],
          correctOption: isMcq ? mcqInfo.correctLetter || "A" : "",
          diagramType: q.diagram_path ? "none" : "none",
          diagramPath: q.diagram_path || "",
          markingScheme: String(q.marking_scheme || "Refer to official CBSE Marking Scheme.")
        });
      }
    }
    const cleanPicked = picked.map(normalizeMcqQuestion);
    return {
      id: `paper_${Date.now()}`,
      qpCode: generateQpCode(),
      title: `CBSE Class XII Physics Competency Paper (${fullMarks} Marks)`,
      chapters: selectedChapters,
      chapterLabels: chNames,
      fullMarks: cleanPicked.reduce((s, q) => s + q.marks, 0),
      timeMin: bp.timeMin,
      createdAt: new Date().toISOString(),
      source: "Verified PYQ Blueprint",
      submitted: false,
      questions: cleanPicked
    };
  }
}

/* ============================================================================
   PROPER A4 PRINTABLE / DOWNLOADABLE QUESTION PAPER (WITH SUBHAJIT DAS HEADER)
   ============================================================================ */
export function openPrintableQuestionPaper(paper, escapeHtml) {
  const win = window.open("", "_blank");
  if (!win) {
    alert("Please allow pop-ups to download/print the Question Paper.");
    return;
  }

  const qpCode = paper.qpCode || generateQpCode();
  const sectionsOrder = ["A", "B", "C", "D", "E"];
  const sectionTitles = {
    A: "SECTION A — Multiple Choice & Competency Questions (1 Mark Each)",
    B: "SECTION B — Very Short Answer Questions (2 Marks Each)",
    C: "SECTION C — Short Answer Questions (3 Marks Each)",
    D: "SECTION D — Case-Based / Source-Based Questions (4 Marks Each)",
    E: "SECTION E — Long Answer & Derivation Questions (5 Marks Each)"
  };

  const bodySectionsHtml = sectionsOrder
    .map((sec) => {
      const qs = (paper.questions || []).filter((q) => q.section === sec).map(normalizeMcqQuestion);
      if (!qs.length) return "";
      return `
        <div class="qp-sec-head">${sectionTitles[sec] || `SECTION ${sec}`}</div>
        ${qs
          .map((q) => {
            const diagHtml = q.diagramPath
              ? `<div class="qp-diag"><img src="${new URL("./" + q.diagramPath, window.location.href).href}" alt="Physics Figure Q${q.qNo}" /><div class="qp-diag-cap">Fig. Q${q.qNo}</div></div>`
              : q.diagramType && q.diagramType !== "none"
                ? `<div class="qp-diag">${renderPhysicsDiagramSvg(q.diagramType)}<div class="qp-diag-cap">Fig. Q${q.qNo}</div></div>`
                : "";
            const optsHtml =
              q.options?.length
                ? `<div class="qp-opts">${q.options
                    .map((opt, idx) => `<div class="qp-opt-item"><span class="qp-opt-key">(${["A", "B", "C", "D"][idx]})</span> <span class="qp-opt-val">${formatExamText(opt, escapeHtml)}</span></div>`)
                    .join("")}</div>`
                : "";
            return `
              <div class="qp-q">
                <div class="qp-q-row">
                  <div class="qp-q-num">Q${q.qNo}.</div>
                  <div class="qp-q-body">
                    <div class="qp-q-stem">${formatExamText(q.text, escapeHtml)}</div>
                    ${diagHtml}
                    ${optsHtml}
                  </div>
                  <div class="qp-q-marks">[${q.marks}]</div>
                </div>
              </div>`;
          })
          .join("")}
      `;
    })
    .join("");

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(qpCode)} · ${escapeHtml(paper.title)} — ${TEACHER_BRAND.name}</title>
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
  <style>
    @page { size: A4; margin: 13mm 14mm 16mm 14mm; }
    * { box-sizing: border-box; }
    body { font-family: "Times New Roman", Georgia, serif; color: #111; margin: 0; padding: 18px; line-height: 1.5; font-size: 11.2pt; background: #fff; }
    .no-print { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; padding-bottom: 10px; border-bottom: 1px solid #ddd; font-family: system-ui, sans-serif; }
    .print-btn { background: #0f2547; color: #fff; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px; }
    .qp-top-strip { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; font-size: 10.5pt; }
    .qp-series { font-weight: 700; letter-spacing: 0.04em; }
    .qp-code-box { border: 2px solid #111; padding: 4px 12px; font-weight: 700; font-size: 11pt; letter-spacing: 0.06em; background: #f8fafc; }
    .qp-roll-strip { display: grid; grid-template-columns: 1.6fr 1fr 0.8fr; gap: 10px; border: 1px solid #444; padding: 6px 10px; margin-bottom: 10px; font-size: 10pt; }
    .qp-header { border: 2px solid #111; padding: 11px 16px; margin-bottom: 12px; text-align: center; }
    .qp-school { font-size: 13.5pt; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
    .qp-title { font-size: 11.8pt; font-weight: 700; margin: 4px 0; }
    .qp-teacher-bar { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; border-top: 1px solid #444; border-bottom: 1px solid #444; padding: 5px 0; margin: 7px 0; font-size: 10pt; }
    .qp-meta-bar { display: flex; justify-content: space-between; font-weight: 700; font-size: 10.5pt; margin-top: 5px; }
    .qp-chapters { font-size: 9.6pt; text-align: left; margin-top: 6px; color: #222; }
    .qp-inst { font-size: 9.6pt; margin: 0 0 12px; padding: 7px 12px; border: 1px solid #888; background: #fafafa; }
    .qp-inst ul { margin: 4px 0 0; padding-left: 18px; }
    .qp-sec-head { font-weight: 700; font-size: 10.8pt; text-transform: uppercase; border-bottom: 1.5px solid #111; padding-bottom: 3px; margin: 16px 0 10px; page-break-after: avoid; letter-spacing: 0.02em; }
    .qp-q { margin-bottom: 12px; page-break-inside: avoid; }
    .qp-q-row { display: flex; gap: 8px; align-items: flex-start; }
    .qp-q-num { font-weight: 700; min-width: 32px; }
    .qp-q-body { flex: 1; }
    .qp-q-stem p { margin: 0 0 4px; }
    .qp-q-marks { font-weight: 700; min-width: 30px; text-align: right; }
    .qp-opts { display: grid; grid-template-columns: 1fr 1fr; gap: 5px 22px; margin-top: 6px; font-size: 10.6pt; }
    .qp-opt-item { display: flex; gap: 5px; align-items: baseline; }
    .qp-opt-key { font-weight: 700; white-space: nowrap; }
    .qp-opt-val p { display: inline; margin: 0; }
    .qp-diag { margin: 9px 0 6px; text-align: center; }
    .qp-diag img, .exam-svg-diag { max-width: 330px; max-height: 150px; height: auto; border: 1px solid #d4d4d8; padding: 5px; background: #fff; }
    .qp-diag-cap { font-size: 9pt; font-style: italic; color: #333; margin-top: 2px; }
    .qp-footer { margin-top: 22px; padding-top: 8px; border-top: 1.5px solid #111; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; font-size: 9.2pt; color: #222; }
    .qp-portal-note { margin-top: 8px; font-size: 8.8pt; text-align: center; color: #444; border: 1px dashed #999; padding: 4px 8px; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print">
    <span style="font-size:13px;color:#334155;">Q.P. Code: <strong>${escapeHtml(qpCode)}</strong> — Save this code to submit your written copy later.</span>
    <button class="print-btn" onclick="window.print()">&#128424; Print / Save as PDF</button>
  </div>

  <div class="qp-top-strip">
    <span class="qp-series">SERIES: FSA-042 / COMPETENCY</span>
    <span class="qp-code-box">Q.P. Code: ${escapeHtml(qpCode)}</span>
  </div>

  <div class="qp-roll-strip">
    <span><strong>Student Name:</strong> ____________________________</span>
    <span><strong>Roll No.:</strong> ______________</span>
    <span><strong>Date:</strong> ____/____/202__</span>
  </div>

  <div class="qp-header">
    <div class="qp-school">CBSE CLASS XII PHYSICS (CODE 042) — COMPETENCY ASSESSMENT</div>
    <div class="qp-title">${escapeHtml(paper.title)}</div>
    <div class="qp-teacher-bar">
      <span><strong>Curated by:</strong> ${escapeHtml(TEACHER_BRAND.name)}</span>
      <span>${escapeHtml(TEACHER_BRAND.designation)}</span>
      <span><strong>Contact:</strong> ${escapeHtml(TEACHER_BRAND.phone)}</span>
    </div>
    <div class="qp-meta-bar">
      <span>Time Allowed: ${paper.timeMin} Minutes</span>
      <span>Maximum Marks: ${paper.fullMarks}</span>
    </div>
    <div class="qp-chapters"><strong>Syllabus Covered:</strong> ${escapeHtml((paper.chapterLabels || []).join(" · "))}</div>
  </div>

  <div class="qp-inst">
    <strong>General Instructions:</strong>
    <ul>
      <li>All questions are compulsory. Use of calculators is not permitted.</li>
      <li>Draw neat, labelled diagrams with arrows wherever required.</li>
      <li>Write exact NCERT formulas and standard SI units for full step-marking credit.</li>
      <li>Keep your <strong>Q.P. Code (${escapeHtml(qpCode)})</strong> safe to upload your handwritten copy on the portal &amp; unlock the Official Marking Scheme and AI Analysis Report.</li>
    </ul>
  </div>

  ${bodySectionsHtml}

  <div class="qp-footer">
    <span><strong>${escapeHtml(TEACHER_BRAND.name)}</strong> · ${escapeHtml(TEACHER_BRAND.designation)}</span>
    <span>Contact: ${escapeHtml(TEACHER_BRAND.phone)} · Q.P. Code: <strong>${escapeHtml(qpCode)}</strong></span>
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
      const btn = bodyEl.querySelector("#ceGenerateBtn");
      btn.disabled = true;
      btn.innerHTML = "&#9203; Crafting Competency Paper &amp; Diagrams…";

      try {
        currentPaper = await generateCompetencyPaper({
          selectedChapters: [...selectedChapters].sort((a, b) => a - b),
          fullMarks,
          focusMode,
          allQuestions: getQuestions(),
          parseMcq
        });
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
        showToast("Could not generate paper. Please try again.");
        btn.disabled = false;
        btn.innerHTML = "&#10024; Generate Competency Question Paper";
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

  function renderActiveExam(bodyEl) {
    const p = currentPaper;
    const mcqQs = p.questions.filter((q) => q.type === "mcq");
    const subjQs = p.questions.filter((q) => q.type !== "mcq");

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
                <div class="cexam-q-text">${formatExamText(q.text, escapeHtml)}</div>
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
                <div class="cexam-q-text">${formatExamText(q.text, escapeHtml)}</div>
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
                  <div class="cexam-q-text">${formatExamText(q.text, escapeHtml)}</div>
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
