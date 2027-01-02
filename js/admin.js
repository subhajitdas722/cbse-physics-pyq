import { mountPdfImporter } from "./pdf-importer.js?v=13.4";
import { fetchAllProPaymentRequests, reviewProPaymentRequest } from "./firebase-service.js?v=13.4";
import {
  USE_FIREBASE,
  subscribeAuth,
  signInWithGoogle,
  signOutUser,
  isAdminUser,
  fetchAllQuestions,
  saveQuestion,
  deleteQuestion,
  seedQuestionsFromJson,
  fetchAllStudents,
  fetchAllExamSubmissions,
  verifyAndReleaseExamSubmission,
  fetchAllAiBankQuestions,
  deleteAiBankQuestion,
  normalizeQuestionFingerprint,
  fetchCustomDiagrams,
  saveCustomDiagram,
  deleteCustomDiagram
} from "./firebase-service.js?v=13.4";
import { TEACHER_BRAND, openPrintableCheckedReport } from "./custom-exam.js?v=13.4";
import { GOOGLE_DRIVE_FOLDER_URL } from "./firebase-config.js";
import { downloadTextFile, objectsToCsv } from "./drive-utils.js?v=13.4";

const state = {
  user: null,
  questions: [],
  students: [],
  customDiagrams: [],
  examSubmissions: [],
  aiBankQuestions: [],
  cloudTheoryTopics: [],
  bankMatrixScope: "combined",
  selectedSubId: null,
  editingId: null,
  hwSelected: new Set()
};

const els = {
  modeBanner: document.getElementById("modeBanner"),
  authArea: document.getElementById("authArea"),
  accessGate: document.getElementById("accessGate"),
  gateSignInBtn: document.getElementById("gateSignInBtn"),
  adminWorkspace: document.getElementById("adminWorkspace"),
  adminSearch: document.getElementById("adminSearch"),
  adminChapterFilter: document.getElementById("adminChapterFilter"),
  questionsTableBody: document.getElementById("questionsTableBody"),
  studentsTableBody: document.getElementById("studentsTableBody"),
  statQCount: document.getElementById("statQCount"),
  statStudentCount: document.getElementById("statStudentCount"),
  statTotalSolved: document.getElementById("statTotalSolved"),
  anaAvgSolved: document.getElementById("anaAvgSolved"),
  anaAvgAcc: document.getElementById("anaAvgAcc"),
  anaAvgScore: document.getElementById("anaAvgScore"),
  batchAnalyticsBody: document.getElementById("batchAnalyticsBody"),
  hwTitle: document.getElementById("hwTitle"),
  hwDue: document.getElementById("hwDue"),
  hwChapterFilter: document.getElementById("hwChapterFilter"),
  hwGenerateBtn: document.getElementById("hwGenerateBtn"),
  hwClearBtn: document.getElementById("hwClearBtn"),
  hwSelCount: document.getElementById("hwSelCount"),
  hwResultBox: document.getElementById("hwResultBox"),
  hwLinkOutput: document.getElementById("hwLinkOutput"),
  hwTestOpenBtn: document.getElementById("hwTestOpenBtn"),
  hwQuestionsBody: document.getElementById("hwQuestionsBody"),
  seedBtn: document.getElementById("seedBtn"),
  seedStatus: document.getElementById("seedStatus"),
  addNewBtn: document.getElementById("addNewBtn"),
  exportJsonBtn: document.getElementById("exportJsonBtn"),
  exportCsvBtn: document.getElementById("exportCsvBtn"),
  openDriveFolderBtn: document.getElementById("openDriveFolderBtn"),
  modalBackdrop: document.getElementById("editModalBackdrop"),
  modalTitle: document.getElementById("modalTitle"),
  editForm: document.getElementById("editForm"),
  closeModalBtn: document.getElementById("closeModalBtn"),
  cancelModalBtn: document.getElementById("cancelModalBtn"),
  toast: document.getElementById("toast")
};

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove("show"), 2800);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatRichText(raw) {
  let safe = escapeHtml(raw);
  safe = safe
    .replace(/&lt;sup&gt;/gi, "<sup>")
    .replace(/&lt;\/sup&gt;/gi, "</sup>")
    .replace(/&lt;sub&gt;/gi, "<sub>")
    .replace(/&lt;\/sub&gt;/gi, "</sub>")
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
  return safe;
}

function renderAuth() {
  if (!state.user) {
    els.authArea.innerHTML = `
      <button class="btn btn-primary btn-sm" id="adminSignInBtn">
        ${USE_FIREBASE ? "Admin Google Sign In" : "Demo Admin Sign In"}
      </button>
    `;
    document.getElementById("adminSignInBtn").addEventListener("click", handleSignIn);
  } else {
    els.authArea.innerHTML = `
      <div class="user-pill"><span>${escapeHtml(state.user.email || state.user.displayName)}</span></div>
      <button class="btn btn-outline-light btn-sm" id="adminSignOutBtn">Sign Out</button>
    `;
    document.getElementById("adminSignOutBtn").addEventListener("click", handleSignOut);
  }
}

async function handleSignIn() {
  try {
    const user = await signInWithGoogle();
    if (!USE_FIREBASE) {
      state.user = user;
      await checkAccessAndLoad();
    }
  } catch (err) {
    showToast("Sign-in error: " + err.message);
  }
}

async function handleSignOut() {
  await signOutUser();
  if (!USE_FIREBASE) {
    state.user = null;
    await checkAccessAndLoad();
  }
}

async function checkAccessAndLoad() {
  renderAuth();
  const allowed = isAdminUser(state.user);

  if (!allowed) {
    els.accessGate.classList.remove("hidden");
    els.adminWorkspace.classList.add("hidden");
    return;
  }

  els.accessGate.classList.add("hidden");
  els.adminWorkspace.classList.remove("hidden");
  await refreshAllData();
}

async function refreshAllData() {
  try {
    const [{ questions }, students, examSubs, aiBank, customDiags] = await Promise.all([
      fetchAllQuestions(),
      fetchAllStudents(),
      fetchAllExamSubmissions(),
      fetchAllAiBankQuestions(),
      fetchCustomDiagrams()
    ]);
    state.questions = questions;
    state.students = students;
    state.examSubmissions = examSubs || [];
    state.aiBankQuestions = aiBank || [];
    state.customDiagrams = customDiags || [];
    populateChapterFilters();
    renderStats();
    renderQuestionsTable();
    renderStudentsTable();
    renderBatchAnalytics();
    renderHomeworkTable();
    renderExamVerificationQueue();
    renderBankMatrixAndDuplicates();
  renderTheoryPublisher();
    renderCustomDiagramsTab();
  } catch (err) {
    showToast("Error loading data: " + err.message);
  }
}

function populateChapterFilters() {
  const chMap = new Map();
  for (const q of state.questions) {
    if (!chMap.has(q.chapter_no)) chMap.set(q.chapter_no, q.chapter_name);
  }
  const sorted = [...chMap.entries()].sort((a, b) => a[0] - b[0]);
  const opts =
    `<option value="">All Chapters</option>` +
    sorted.map(([no, name]) => `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`).join("");

  const prev1 = els.adminChapterFilter.value;
  els.adminChapterFilter.innerHTML = opts;
  if (prev1) els.adminChapterFilter.value = prev1;

  if (els.hwChapterFilter) {
    const prev2 = els.hwChapterFilter.value;
    els.hwChapterFilter.innerHTML = opts;
    if (prev2) els.hwChapterFilter.value = prev2;
  }
}

function renderStats() {
  els.statQCount.textContent = state.questions.length;
  els.statStudentCount.textContent = state.students.length;
  els.statTotalSolved.textContent = state.students.reduce((sum, s) => sum + (s.solvedCount || 0), 0);
}

function renderQuestionsTable() {
  const query = els.adminSearch.value.trim().toLowerCase();
  const ch = els.adminChapterFilter.value;

  const filtered = state.questions.filter((q) => {
    if (ch && String(q.chapter_no) !== ch) return false;
    if (query) {
      const hay = `${q.id} ${q.chapter_name} ${q.topic} ${q.question_text} ${q.year}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (!filtered.length) {
    els.questionsTableBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:#64748b;">No matching questions found.</td></tr>`;
    return;
  }

  els.questionsTableBody.innerHTML = filtered
    .slice(0, 150)
    .map((q) => {
      const rawPreview = (q.question_text || "").slice(0, 180);
      return `
        <tr>
          <td>
            <strong>${escapeHtml(q.year)} ${escapeHtml(q.exam_type)}</strong><br/>
            <span class="badge badge-blue">Q${escapeHtml(q.q_no)} · ${escapeHtml(q.marks_label || q.marks + "M")}</span><br/>
            <small style="color:var(--muted);">${escapeHtml(q.id)}</small>
          </td>
          <td>
            <strong>Ch ${escapeHtml(q.chapter_no)}</strong>: ${escapeHtml(q.chapter_name)}<br/>
            <small style="color:var(--muted);">${escapeHtml(q.topic)}</small>
          </td>
          <td style="max-width:420px;">
            ${formatRichText(rawPreview)}${(q.question_text || "").length > 180 ? "…" : ""}
            ${q.diagram_path || q.drive_diagram_url ? `<br/><span class="badge badge-teal" style="margin-top:4px;">Diagram</span>` : ""}
            ${q.drive_resource_url ? `<span class="badge badge-amber" style="margin-top:4px;">Drive PDF</span>` : ""}
            ${q.youtube_url ? `<span class="badge badge-purple" style="margin-top:4px;">Video Sol</span>` : ""}
          </td>
          <td>${escapeHtml(q.ms_source_type || "Official CBSE MS")}</td>
          <td style="white-space:nowrap;">
            <button class="btn btn-primary btn-sm" data-edit="${escapeHtml(q.id)}">Edit</button>
            <button class="btn btn-danger btn-sm" data-delete="${escapeHtml(q.id)}">Delete</button>
          </td>
        </tr>
      `;
    })
    .join("");
}

function renderStudentsTable() {
  if (!state.students.length) {
    els.studentsTableBody.innerHTML = `<tr><td colspan="8" style="text-align:center;color:var(--muted);">No student records yet. Students appear here once they sign up or log in.</td></tr>`;
    return;
  }

  const totalQ = Math.max(1, state.questions.length);
  els.studentsTableBody.innerHTML = state.students
    .map((s) => {
      const pct = Math.round(((s.solvedCount || 0) / totalQ) * 100);
      const mcqAcc =
        s.mcqAttempted > 0
          ? `${Math.round((s.mcqCorrect / s.mcqAttempted) * 100)}% (${s.mcqCorrect}/${s.mcqAttempted})`
          : "—";
      return `
        <tr>
          <td><strong>${escapeHtml(s.displayName)}</strong></td>
          <td>${escapeHtml(s.email)}</td>
          <td>${escapeHtml(s.batch || "—")}</td>
          <td><span class="badge badge-teal">${s.solvedCount || 0} (${pct}%)</span></td>
          <td><strong>${s.predictedScore || 0} / 70</strong></td>
          <td>${escapeHtml(mcqAcc)}</td>
          <td><span class="badge badge-amber">${s.streakDays || 1}d</span></td>
          <td>${escapeHtml(s.lastActive)}</td>
          <td><button type="button" class="btn btn-secondary btn-sm" data-print-rc="${escapeHtml(s.uid || s.email)}">&#128196; Report PDF</button></td>
        </tr>
      `;
    })
    .join("");

  els.studentsTableBody.querySelectorAll("[data-print-rc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-print-rc");
      const stu = state.students.find((x) => (x.uid || x.email) === key);
      if (stu) openStudentReportCardPdf(stu);
    });
  });
}

function openStudentReportCardPdf(stu) {
  const win = window.open("", "_blank");
  if (!win) {
    showToast("Please allow pop-ups to print the Student Report Card.");
    return;
  }
  const totalQ = Math.max(1, state.questions.length);
  const pct = Math.round(((stu.solvedCount || 0) / totalQ) * 100);
  const acc = stu.mcqAttempted > 0 ? Math.round((stu.mcqCorrect / stu.mcqAttempted) * 100) : 0;
  const pred = Number(stu.predictedScore || 0);
  const tier = pred >= 63 ? "95%+ Topper Track" : pred >= 55 ? "Distinction Track" : pred >= 38 ? "Board Ready Track" : "Needs Intensive Focus";
  const stuSubs = (state.examSubmissions || []).filter((x) => (x.uid && x.uid === stu.uid) || (x.studentEmail && x.studentEmail === stu.email));
  const todayStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Progress Report — ${escapeHtml(stu.displayName)}</title>
  <style>
    @page { size: A4; margin: 14mm; }
    body { font-family: "Times New Roman", Georgia, serif; color: #111; margin: 0; padding: 18px; line-height: 1.48; }
    .no-print { text-align: right; margin-bottom: 12px; font-family: system-ui, sans-serif; }
    .print-btn { background: #0f2547; color: #fff; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }
    .rc-head { border: 2px solid #111; padding: 12px 16px; text-align: center; margin-bottom: 14px; }
    .rc-school { font-size: 14pt; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
    .rc-sub { font-size: 10.5pt; margin-top: 4px; }
    .rc-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 6px 18px; border: 1px solid #444; padding: 10px 14px; margin-bottom: 14px; font-size: 10.8pt; }
    .rc-kpi-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin-bottom: 16px; }
    .rc-kpi { border: 1.5px solid #111; padding: 10px; text-align: center; background: #fafafa; }
    .rc-kpi strong { display: block; font-size: 15pt; margin-top: 2px; }
    .rc-kpi span { font-size: 9pt; text-transform: uppercase; color: #333; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 10.2pt; }
    th, td { border: 1px solid #444; padding: 6px 8px; text-align: left; }
    th { background: #f1f5f9; }
    .rc-remarks { border: 1px solid #444; padding: 10px 14px; margin-top: 14px; background: #fafafa; }
    .rc-sigs { display: flex; justify-content: space-between; margin-top: 38px; font-size: 10.5pt; }
    .rc-sig-line { border-top: 1px solid #111; width: 200px; text-align: center; padding-top: 4px; }
    @media print { .no-print { display: none; } body { padding: 0; } }
  </style>
</head>
<body>
  <div class="no-print"><button class="print-btn" onclick="window.print()">&#128424; Print / Save Report Card PDF</button></div>
  <div class="rc-head">
    <div class="rc-school">PHYSICS TUITION BY SUBHAJIT · PHYSICS PROGRESS REPORT CARD</div>
    <div class="rc-sub"><strong>SUBHAJIT DAS</strong> · CBSE Class XII Physics (042) · Contact: 8293425307</div>
  </div>

  <div class="rc-meta">
    <div><strong>Student Name:</strong> ${escapeHtml(stu.displayName)}</div>
    <div><strong>Report Date:</strong> ${escapeHtml(todayStr)}</div>
    <div><strong>Email:</strong> ${escapeHtml(stu.email || "—")}</div>
    <div><strong>Batch / Section:</strong> ${escapeHtml(stu.batch || "Class XII Physics (042)")}</div>
  </div>

  <div class="rc-kpi-grid">
    <div class="rc-kpi"><span>Predicted Board Score</span><strong>${pred} / 70</strong></div>
    <div class="rc-kpi"><span>PYQs Mastered</span><strong>${stu.solvedCount || 0} (${pct}%)</strong></div>
    <div class="rc-kpi"><span>MCQ Accuracy</span><strong>${stu.mcqAttempted ? acc + "%" : "—"}</strong></div>
    <div class="rc-kpi"><span>Study Streak</span><strong>${stu.streakDays || 1} Days</strong></div>
  </div>

  <p><strong>Current Board Readiness Track:</strong> ${escapeHtml(tier)}</p>

  <h3 style="margin:14px 0 6px;">Checked Competency Exam History (${stuSubs.length})</h3>
  ${
    stuSubs.length
      ? `<table>
          <thead><tr><th>Q.P. Code</th><th>Exam Paper</th><th>Marks Obtained</th><th>Status</th><th>Teacher Remarks</th></tr></thead>
          <tbody>
            ${stuSubs
              .map(
                (x) => `<tr>
                <td><code>${escapeHtml(x.qpCode || "—")}</code></td>
                <td>${escapeHtml(x.paperTitle || "Custom Exam")}</td>
                <td><strong>${x.finalMarks ?? x.aiMarks ?? "—"} / ${x.fullMarks || 70}</strong></td>
                <td>${x.status === "verified" ? "Verified" : "Pending"}</td>
                <td>${escapeHtml(x.teacherRemarks || x.aiSummary || "Keep revising NCERT step-marking.")}</td>
              </tr>`
              )
              .join("")}
          </tbody>
        </table>`
      : `<p style="font-size:10pt;color:#444;">No custom competency exam scripts submitted yet. Encourage student to attempt at least one 35M/70M written test this week.</p>`
  }

  <div class="rc-remarks">
    <strong>Teacher's Advisory Note:</strong>
    ${
      pred >= 60
        ? "Excellent consistency! Focus on timed 3-hour full-length mock tests, Assertion–Reason traps, and 5-mark NCERT derivations to secure 95%+."
        : pred >= 40
          ? "Good progress. Prioritize high-weightage units (Optics 18M, Magnetism/EMI 17M, Electrostatics 16M) and practice writing step-by-step numericals with SI units."
          : "Requires structured daily revision. Complete the Daily 10-Min Board Warm-Up, revise the Daily Theory Hub topics, and submit weekly written competency papers."
    }
  </div>

  <div class="rc-sigs">
    <div class="rc-sig-line">Parent / Guardian Signature</div>
    <div class="rc-sig-line"><strong>SUBHAJIT DAS</strong><br/>PGT Physics</div>
  </div>
</body>
</html>`);
  win.document.close();
}

function renderBatchAnalytics() {
  if (!els.batchAnalyticsBody) return;
  const students = state.students;
  if (!students.length) {
    els.anaAvgSolved.textContent = "0";
    els.anaAvgAcc.textContent = "—";
    els.anaAvgScore.textContent = "0 / 70";
    els.batchAnalyticsBody.innerHTML = `<tr><td colspan="5" style="text-align:center;color:var(--muted);">No student data available yet.</td></tr>`;
    return;
  }

  const avgSolved = Math.round(students.reduce((a, s) => a + (s.solvedCount || 0), 0) / students.length);
  const avgScore = Math.round(students.reduce((a, s) => a + (s.predictedScore || 0), 0) / students.length);
  const totalAtt = students.reduce((a, s) => a + (s.mcqAttempted || 0), 0);
  const totalCor = students.reduce((a, s) => a + (s.mcqCorrect || 0), 0);

  els.anaAvgSolved.textContent = String(avgSolved);
  els.anaAvgAcc.textContent = totalAtt > 0 ? `${Math.round((totalCor / totalAtt) * 100)}%` : "—";
  els.anaAvgScore.textContent = `${avgScore} / 70`;

  const byBatch = new Map();
  for (const s of students) {
    const b = (s.batch && s.batch !== "—") ? s.batch : "Unassigned Batch";
    if (!byBatch.has(b)) byBatch.set(b, []);
    byBatch.get(b).push(s);
  }

  els.batchAnalyticsBody.innerHTML = [...byBatch.entries()]
    .map(([batchName, list]) => {
      const bSolved = Math.round(list.reduce((a, s) => a + (s.solvedCount || 0), 0) / list.length);
      const bScore = Math.round(list.reduce((a, s) => a + (s.predictedScore || 0), 0) / list.length);
      const bAtt = list.reduce((a, s) => a + (s.mcqAttempted || 0), 0);
      const bCor = list.reduce((a, s) => a + (s.mcqCorrect || 0), 0);
      const bAcc = bAtt > 0 ? `${Math.round((bCor / bAtt) * 100)}%` : "—";
      return `
        <tr>
          <td><strong>${escapeHtml(batchName)}</strong></td>
          <td>${list.length}</td>
          <td><span class="badge badge-teal">${bSolved}</span></td>
          <td>${bAcc}</td>
          <td><strong>${bScore} / 70</strong></td>
        </tr>
      `;
    })
    .join("");
}

function renderHomeworkTable() {
  if (!els.hwQuestionsBody) return;
  const ch = els.hwChapterFilter.value;
  const list = state.questions.filter((q) => !ch || String(q.chapter_no) === ch);
  els.hwSelCount.textContent = String(state.hwSelected.size);

  els.hwQuestionsBody.innerHTML = list
    .slice(0, 150)
    .map((q) => {
      const checked = state.hwSelected.has(q.id) ? "checked" : "";
      return `
        <tr>
          <td><input type="checkbox" data-hw-pick="${escapeHtml(q.id)}" ${checked} /></td>
          <td>
            <strong>${escapeHtml(q.year)} ${escapeHtml(q.exam_type)}</strong><br/>
            <span class="badge badge-blue">Q${escapeHtml(q.q_no)} · ${escapeHtml(q.marks_label || q.marks + "M")}</span>
          </td>
          <td>Ch ${escapeHtml(q.chapter_no)}: ${escapeHtml(q.topic)}</td>
          <td>${formatRichText((q.question_text || "").slice(0, 130))}…</td>
        </tr>
      `;
    })
    .join("");
}

function openEditModal(question = null) {
  state.editingId = question ? question.id : null;
  els.modalTitle.textContent = question ? `Edit Question: ${question.id}` : "Add New Question";

  const f = els.editForm;
  f.id.value = question ? question.id : `CBSE_2027_Main_55-1-1_Q${state.questions.length + 1}`;
  f.id.readOnly = Boolean(question);
  f.year.value = question ? question.year : 2026;
  f.exam_type.value = question ? question.exam_type : "Main";
  f.set_code.value = question ? question.set_code : "55/1/1";
  f.q_no.value = question ? question.q_no : 1;
  f.marks.value = question ? question.marks : 1;
  f.chapter_no.value = question ? question.chapter_no : 1;
  f.chapter_name.value = question ? question.chapter_name : "Electric Charges and Fields";
  f.topic.value = question ? question.topic : "";
  f.ms_source_type.value = question ? question.ms_source_type || "Official CBSE MS" : "Official CBSE MS";
  f.question_text.value = question ? question.question_text : "";
  f.marking_scheme.value = question ? question.marking_scheme : "";
  f.diagram_path.value = question ? question.diagram_path || "" : "";
  f.diagram_caption.value = question ? question.diagram_caption || "" : "";
  f.drive_diagram_url.value = question ? question.drive_diagram_url || "" : "";
  f.drive_resource_url.value = question ? question.drive_resource_url || "" : "";
  if (f.youtube_url) f.youtube_url.value = question ? question.youtube_url || "" : "";

  els.modalBackdrop.classList.remove("hidden");
}

function closeEditModal() {
  els.modalBackdrop.classList.add("hidden");
  state.editingId = null;
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const f = els.editForm;
  const marksNum = Number(f.marks.value) || 1;
  const payload = {
    id: f.id.value.trim(),
    year: Number(f.year.value),
    exam_type: f.exam_type.value,
    set_code: f.set_code.value.trim(),
    q_no: Number(f.q_no.value),
    q_sub: "",
    marks: marksNum,
    marks_label: `${marksNum}M`,
    chapter_no: Number(f.chapter_no.value),
    chapter_name: f.chapter_name.value.trim(),
    topic: f.topic.value.trim(),
    ms_source_type: f.ms_source_type.value,
    question_text: f.question_text.value.trim(),
    marking_scheme: f.marking_scheme.value.trim(),
    diagram_path: f.diagram_path.value.trim() || null,
    diagram_caption: f.diagram_caption.value.trim() || null,
    drive_diagram_url: f.drive_diagram_url.value.trim(),
    drive_resource_url: f.drive_resource_url.value.trim(),
    youtube_url: f.youtube_url ? f.youtube_url.value.trim() : ""
  };

  try {
    await saveQuestion(payload, state.user?.email || "admin");
    closeEditModal();
    await refreshAllData();
    showToast(`Saved ${payload.id} successfully!`);
  } catch (err) {
    showToast("Save failed: " + err.message);
  }
}

function setupTabs() {
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });
}

async function init() {
  if (!USE_FIREBASE) els.modeBanner.classList.remove("hidden");
  els.openDriveFolderBtn.href = GOOGLE_DRIVE_FOLDER_URL;
  setupTabs();

  if (els.gateSignInBtn) els.gateSignInBtn.addEventListener("click", handleSignIn);
  els.adminSearch.addEventListener("input", renderQuestionsTable);
  els.adminChapterFilter.addEventListener("change", renderQuestionsTable);
  els.addNewBtn.addEventListener("click", () => openEditModal(null));
  els.closeModalBtn.addEventListener("click", closeEditModal);
  els.cancelModalBtn.addEventListener("click", closeEditModal);
  els.editForm.addEventListener("submit", handleFormSubmit);

  // Homework builder events
  if (els.hwChapterFilter) {
    els.hwChapterFilter.addEventListener("change", renderHomeworkTable);
    els.hwQuestionsBody.addEventListener("change", (e) => {
      const id = e.target.getAttribute("data-hw-pick");
      if (!id) return;
      if (e.target.checked) state.hwSelected.add(id);
      else state.hwSelected.delete(id);
      els.hwSelCount.textContent = String(state.hwSelected.size);
    });
    els.hwClearBtn.addEventListener("click", () => {
      state.hwSelected.clear();
      els.hwResultBox.classList.add("hidden");
      renderHomeworkTable();
    renderExamVerificationQueue();
    renderBankMatrixAndDuplicates();
    });
    els.hwGenerateBtn.addEventListener("click", () => {
      if (!state.hwSelected.size) {
        showToast("Select at least 1 question first.");
        return;
      }
      const payload = {
        t: (els.hwTitle.value || "Physics Practice Homework").trim(),
        d: els.hwDue.value || "",
        ids: [...state.hwSelected]
      };
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))));
      const base = window.location.href.replace(/admin\.html.*$/i, "index.html");
      const url = `${base}?assignment=${encodeURIComponent(encoded)}`;
      els.hwLinkOutput.value = url;
      els.hwTestOpenBtn.href = url;
      els.hwResultBox.classList.remove("hidden");
      navigator.clipboard?.writeText(url);
      showToast(`Homework link (${state.hwSelected.size} Qs) copied to clipboard!`);
    });
  }

  els.questionsTableBody.addEventListener("click", async (e) => {
    const editId = e.target.getAttribute("data-edit");
    if (editId) {
      const q = state.questions.find((item) => item.id === editId);
      if (q) openEditModal(q);
      return;
    }
    const delId = e.target.getAttribute("data-delete");
    if (delId) {
      if (!confirm(`Delete question ${delId}? This cannot be undone.`)) return;
      try {
        await deleteQuestion(delId);
        await refreshAllData();
        showToast(`Deleted ${delId}`);
      } catch (err) {
        showToast("Delete failed: " + err.message);
      }
    }
  });

  els.seedBtn.addEventListener("click", async () => {
    if (!confirm("Upload/overwrite all 284 questions from data/cbse_physics_2023_2026_website_data.json into Firestore?")) {
      return;
    }
    els.seedBtn.disabled = true;
    els.seedStatus.textContent = "Seeding in progress...";
    try {
      const count = await seedQuestionsFromJson((done, total) => {
        els.seedStatus.textContent = `Uploaded ${done} / ${total} questions...`;
      });
      els.seedStatus.textContent = `Done! ${count} questions are now live.`;
      await refreshAllData();
      showToast(`Seeded ${count} questions!`);
    } catch (err) {
      els.seedStatus.textContent = "Error: " + err.message;
      showToast("Seed failed: " + err.message);
    } finally {
      els.seedBtn.disabled = false;
    }
  });

  els.exportJsonBtn.addEventListener("click", () => {
    const backup = {
      exported_at: new Date().toISOString(),
      total_questions: state.questions.length,
      questions: state.questions
    };
    downloadTextFile(
      `cbse_physics_pyq_backup_${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify(backup, null, 2),
      "application/json"
    );
    showToast("Downloaded JSON backup (ready to upload to Google Drive).");
  });

  els.exportCsvBtn.addEventListener("click", () => {
    const csv = objectsToCsv(state.students, [
      { key: "displayName", label: "Student Name" },
      { key: "email", label: "Email" },
      { key: "batch", label: "Batch / Class" },
      { key: "solvedCount", label: "Solved Questions" },
      { key: "predictedScore", label: "Predicted Score (/70)" },
      { key: "mcqCorrect", label: "MCQs Correct" },
      { key: "mcqAttempted", label: "MCQs Attempted" },
      { key: "streakDays", label: "Study Streak (Days)" },
      { key: "reviseCount", label: "Marked for Revision" },
      { key: "bookmarkCount", label: "Bookmarks" },
      { key: "lastActive", label: "Last Active" }
    ]);
    downloadTextFile(
      `cbse_physics_student_records_${new Date().toISOString().slice(0, 10)}.csv`,
      csv,
      "text/csv;charset=utf-8"
    );
    showToast("Downloaded Student Records CSV (opens in Google Sheets / Drive).");
  });

  await subscribeAuth(async (user) => {
    state.user = user;
    await checkAccessAndLoad();
  });
}

init();


/* ============================================================================
   ADMIN EXAM COPY VERIFICATION & RELEASE WORKSPACE (v5.8)
   ============================================================================ */
function renderExamVerificationQueue() {
  const rootEl = document.getElementById("adminExamVerifyRoot");
  if (!rootEl) return;

  const subs = state.examSubmissions || [];
  const pendingCount = subs.filter((s) => s.status !== "verified").length;
  const verifiedCount = subs.filter((s) => s.status === "verified").length;

  const activeSub = subs.find((s) => s.id === state.selectedSubId) || null;

  if (activeSub) {
    const breakdown = (activeSub.checkedBreakdown || []).map((b) => ({ ...b }));
    const maxM = Number(activeSub.paper?.fullMarks) || 70;
    const curTotal = breakdown.reduce((s, b) => s + (Number(b.finalMarks ?? b.aiMarks) || 0), 0);

    rootEl.innerHTML = `
      <div class="admin-verify-detail">
        <div class="cexam-paper-banner">
          <div>
            <button type="button" class="btn btn-secondary btn-sm" id="admBackQueueBtn">&larr; Back to All Copies</button>
            <strong style="margin-left:10px;">${escapeHtml(activeSub.studentName || "Student")}</strong>
            <span style="font-size:0.82rem;color:var(--muted);">(${escapeHtml(activeSub.studentEmail || "Local User")}) · ${escapeHtml(activeSub.paper?.title || "Physics Exam")}</span>
          </div>
          <div class="q-action-group">
            <span class="badge ${activeSub.status === "verified" ? "badge-teal" : "badge-amber"}">
              ${activeSub.status === "verified" ? "Verified & Released" : "Pending Your Verification"}
            </span>
            <button type="button" class="btn btn-secondary btn-sm" id="admPrintSubBtn">&#128424; Print Checked Script</button>
          </div>
        </div>

        <div class="admin-verify-grid">
          <div class="admin-verify-col">
            <h4>&#128248; Student's Uploaded Answer Copy (${(activeSub.copyImages || []).length} Pages)</h4>
            ${
              (activeSub.copyImages || []).length
                ? `<div class="admin-copy-gallery">
                    ${activeSub.copyImages
                      .map(
                        (img, idx) => `
                      <figure class="admin-copy-page">
                        <figcaption>Page ${idx + 1} (Click to open full size)</figcaption>
                        <img src="${img.dataUrl}" alt="Student copy page ${idx + 1}" data-adm-zoom="${idx}" />
                      </figure>`
                      )
                      .join("")}
                  </div>`
                : `<div class="empty-state" style="padding:18px;">No handwritten copy photos uploaded (MCQs / typed notes only).</div>`
            }
            ${
              activeSub.studentNotes
                ? `<div class="ai-callout" style="margin-top:10px;"><strong>Student Note:</strong> ${escapeHtml(activeSub.studentNotes)}</div>`
                : ""
            }
          </div>

          <div class="admin-verify-col">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
              <h4 style="margin:0;">&#9997; Verify AI Marks &amp; Add Teacher Remarks</h4>
              <strong id="admLiveTotal" style="font-size:1.05rem;color:var(--teal);">Total: ${curTotal} / ${maxM}</strong>
            </div>

            <div class="admin-q-grade-list">
              ${breakdown
                .map((row, idx) => {
                  const qObj = (activeSub.paper?.questions || []).find((q) => Number(q.qNo) === Number(row.qNo));
                  const val = row.finalMarks ?? row.aiMarks ?? 0;
                  return `
                  <div class="admin-grade-row">
                    <div class="admin-grade-top">
                      <strong>Q${row.qNo} (Sec ${escapeHtml(row.section)} · Max ${row.maxMarks}M)</strong>
                      <label style="font-size:0.82rem;font-weight:700;">
                        Marks:
                        <input type="number" class="adm-mark-input" data-adm-idx="${idx}" min="0" max="${row.maxMarks}" step="0.5" value="${val}" />
                        / ${row.maxMarks}
                      </label>
                    </div>
                    ${qObj ? `<div style="font-size:0.8rem;color:var(--muted);margin:4px 0;">${escapeHtml(String(qObj.text || "").slice(0, 140))}${String(qObj.text || "").length > 140 ? "…" : ""}</div>` : ""}
                    <div style="font-size:0.79rem;margin-bottom:4px;"><strong>AI Check:</strong> ${escapeHtml(row.aiFeedback || "—")}</div>
                    <input type="text" class="adm-remark-input" data-adm-rem="${idx}" placeholder="Add/edit Teacher red-ink remark (optional)..." value="${escapeHtml(row.teacherRemark || row.aiFeedback || "")}" />
                  </div>`;
                })
                .join("")}
            </div>

            <div style="margin-top:12px;">
              <label class="calc-const-label" for="admOverallComment">Teacher's Overall Final Comment (Shown on Student's Marksheet)</label>
              <textarea id="admOverallComment" class="eval-textarea" placeholder="e.g., Well-structured derivations! Focus on SI unit conversions in Ray Optics numericals.">${escapeHtml(activeSub.teacherOverallComment || "")}</textarea>
            </div>

            <div class="q-action-group" style="margin-top:14px;">
              <button type="button" class="btn btn-success" id="admReleaseBtn">&#10003; Verify &amp; Release Checked Script to Student</button>
            </div>
          </div>
        </div>
      </div>
    `;

    rootEl.querySelector("#admBackQueueBtn")?.addEventListener("click", () => {
      state.selectedSubId = null;
      renderExamVerificationQueue();
    renderBankMatrixAndDuplicates();
    });

    rootEl.querySelector("#admPrintSubBtn")?.addEventListener("click", () => {
      openPrintableCheckedReport(activeSub, escapeHtml);
    });

    rootEl.querySelectorAll("[data-adm-zoom]").forEach((imgEl) => {
      imgEl.addEventListener("click", () => {
        const w = window.open("", "_blank");
        if (w) {
          w.document.write(`<body style="margin:0;background:#111;display:flex;justify-content:center;align-items:center;"><img src="${imgEl.src}" style="max-width:100%;height:auto;"/></body>`);
        }
      });
    });

    function recalcTotal() {
      let t = 0;
      rootEl.querySelectorAll(".adm-mark-input").forEach((inp) => {
        t += Number(inp.value) || 0;
      });
      const lbl = rootEl.querySelector("#admLiveTotal");
      if (lbl) lbl.textContent = `Total: ${t} / ${maxM}`;
    }
    rootEl.querySelectorAll(".adm-mark-input").forEach((inp) => inp.addEventListener("input", recalcTotal));

    rootEl.querySelector("#admReleaseBtn")?.addEventListener("click", async () => {
      const btn = rootEl.querySelector("#admReleaseBtn");
      btn.disabled = true;
      btn.textContent = "Releasing Verified Script…";

      const updatedBreakdown = breakdown.map((row, idx) => {
        const mInp = rootEl.querySelector(`[data-adm-idx="${idx}"]`);
        const rInp = rootEl.querySelector(`[data-adm-rem="${idx}"]`);
        return {
          ...row,
          finalMarks: Math.max(0, Math.min(row.maxMarks, Number(mInp?.value) || 0)),
          teacherRemark: (rInp?.value || "").trim()
        };
      });
      const finalTotalMarks = updatedBreakdown.reduce((s, b) => s + (Number(b.finalMarks) || 0), 0);
      const teacherOverallComment = (rootEl.querySelector("#admOverallComment")?.value || "").trim();

      try {
        await verifyAndReleaseExamSubmission(activeSub.id, {
          checkedBreakdown: updatedBreakdown,
          finalTotalMarks,
          teacherOverallComment,
          verifiedBy: TEACHER_BRAND.name
        });
        showToast("Checked Script Verified & Sent to Student Automatically!");
        state.selectedSubId = null;
        await refreshAllData();
      } catch (err) {
        showToast("Verification failed: " + err.message);
        btn.disabled = false;
        btn.textContent = "Verify & Release Checked Script to Student";
      }
    });
    return;
  }

  rootEl.innerHTML = `
    <div class="results-toolbar" style="margin-bottom:14px;">
      <div class="results-count">
        <strong>${pendingCount} Pending Verification</strong> · ${verifiedCount} Verified &amp; Released
      </div>
      <button type="button" class="btn btn-secondary btn-sm" id="admRefreshSubsBtn">&#128260; Refresh Queue</button>
    </div>

    ${
      subs.length
        ? `<div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Paper &amp; Marks</th>
                  <th>Submitted</th>
                  <th>AI Pre-Check</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${subs
                  .map((s) => {
                    const isVer = s.status === "verified";
                    const shownMarks = isVer ? s.finalTotalMarks : s.aiTotalMarks;
                    return `
                    <tr>
                      <td><strong>${escapeHtml(s.studentName || "Student")}</strong><br><small style="color:var(--muted);">${escapeHtml(s.studentEmail || "Local")}</small></td>
                      <td>${escapeHtml(s.paper?.title || "Competency Exam")}<br><small style="color:var(--muted);">${(s.copyImages || []).length} copy page(s)</small></td>
                      <td>${new Date(s.submittedAt).toLocaleString()}</td>
                      <td><strong>${shownMarks ?? 0} / ${s.paper?.fullMarks || 0}</strong></td>
                      <td><span class="badge ${isVer ? "badge-teal" : "badge-amber"}">${isVer ? "Verified" : "Pending Review"}</span></td>
                      <td><button type="button" class="btn btn-primary btn-sm" data-adm-open="${escapeHtml(s.id)}">${isVer ? "View / Edit" : "Verify Copy &rarr;"}</button></td>
                    </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>`
        : `<div class="empty-state">No student answer copies submitted yet. When students submit an AI Custom Competency Exam, their copy and AI pre-check will appear here for your verification.</div>`
    }
  `;

  rootEl.querySelector("#admRefreshSubsBtn")?.addEventListener("click", () => refreshAllData());
  rootEl.querySelectorAll("[data-adm-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.selectedSubId = btn.getAttribute("data-adm-open");
      renderExamVerificationQueue();
    renderBankMatrixAndDuplicates();
    });
  });
}


/* ============================================================================
   ADMIN CHAPTER-WISE & TYPE-WISE QUESTION BANK MATRIX + DUPLICATE CHECKER (v5.8)
   ============================================================================ */
const NCERT_CH_NAMES = {
  1: "Electric Charges & Fields",
  2: "Electrostatic Potential & Capacitance",
  3: "Current Electricity",
  4: "Moving Charges & Magnetism",
  5: "Magnetism & Matter",
  6: "Electromagnetic Induction",
  7: "Alternating Current",
  8: "Electromagnetic Waves",
  9: "Ray Optics & Optical Instruments",
  10: "Wave Optics",
  11: "Dual Nature of Radiation & Matter",
  12: "Atoms",
  13: "Nuclei",
  14: "Semiconductor Electronics"
};

function jaccardSimilarity(fpA, fpB) {
  if (!fpA || !fpB) return 0;
  if (fpA === fpB) return 1;
  const setA = new Set(fpA.split(" ").filter((w) => w.length > 2));
  const setB = new Set(fpB.split(" ").filter((w) => w.length > 2));
  if (!setA.size || !setB.size) return 0;
  let inter = 0;
  for (const w of setA) if (setB.has(w)) inter++;
  return inter / (setA.size + setB.size - inter);
}

function findDuplicateQuestionPairs(verifiedList, aiList) {
  const unified = [
    ...verifiedList.map((q) => ({
      id: q.id,
      bank: "verified",
      chapter_no: Number(q.chapter_no) || 1,
      marks: Number(q.marks) || 1,
      text: String(q.question_text || "").replace(/<[^>]+>/g, " ").trim(),
      fp: normalizeQuestionFingerprint(q.question_text)
    })),
    ...aiList.map((q) => ({
      id: q.id,
      bank: "ai_vault",
      chapter_no: Number(q.chapter_no) || 1,
      marks: Number(q.marks) || 1,
      text: String(q.text || "").replace(/<[^>]+>/g, " ").trim(),
      fp: q.fingerprint || normalizeQuestionFingerprint(q.text)
    }))
  ];

  // Compare within same chapter for fast, accurate duplicate detection
  const byChapter = new Map();
  for (const item of unified) {
    if (!byChapter.has(item.chapter_no)) byChapter.set(item.chapter_no, []);
    byChapter.get(item.chapter_no).push(item);
  }

  const pairs = [];
  for (const [, list] of byChapter.entries()) {
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const sim = jaccardSimilarity(list[i].fp, list[j].fp);
        if (sim >= 0.78) {
          pairs.push({
            a: list[i],
            b: list[j],
            similarity: Math.round(sim * 100)
          });
        }
      }
    }
  }
  pairs.sort((x, y) => y.similarity - x.similarity);
  return pairs;
}

function renderBankMatrixAndDuplicates() {
  const rootEl = document.getElementById("adminBankAuditRoot");
  if (!rootEl) return;

  const verified = state.questions || [];
  const aiVault = state.aiBankQuestions || [];
  const scope = state.bankMatrixScope || "combined";
  const dupPairs = findDuplicateQuestionPairs(verified, aiVault);

  const rows = [];
  const totals = { m1: 0, m2: 0, m3: 0, m4: 0, m5: 0, ver: 0, ai: 0, all: 0 };

  for (let ch = 1; ch <= 14; ch++) {
    const vQs = verified.filter((q) => Number(q.chapter_no) === ch);
    const aQs = aiVault.filter((q) => Number(q.chapter_no) === ch);
    const activeSet = scope === "verified" ? vQs : scope === "ai_vault" ? aQs : [...vQs, ...aQs];

    const m1 = activeSet.filter((q) => Number(q.marks) === 1).length;
    const m2 = activeSet.filter((q) => Number(q.marks) === 2).length;
    const m3 = activeSet.filter((q) => Number(q.marks) === 3).length;
    const m4 = activeSet.filter((q) => Number(q.marks) === 4).length;
    const m5 = activeSet.filter((q) => Number(q.marks) >= 5).length;

    const r = { ch, name: NCERT_CH_NAMES[ch] || `Chapter ${ch}`, m1, m2, m3, m4, m5, ver: vQs.length, ai: aQs.length, all: vQs.length + aQs.length };
    rows.push(r);
    totals.m1 += m1;
    totals.m2 += m2;
    totals.m3 += m3;
    totals.m4 += m4;
    totals.m5 += m5;
    totals.ver += r.ver;
    totals.ai += r.ai;
    totals.all += r.all;
  }

  rootEl.innerHTML = `
    <div class="stats-grid" style="margin-bottom:16px;">
      <div class="stat-card">
        <div class="stat-label">Verified Board PYQs</div>
        <div class="stat-value">${verified.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Auto-Saved AI Question Vault</div>
        <div class="stat-value" style="color:#7c3aed;">${aiVault.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Combined Total Bank</div>
        <div class="stat-value" style="color:var(--teal);">${verified.length + aiVault.length}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">Duplicate Pairs Found</div>
        <div class="stat-value" style="color:${dupPairs.length ? "#dc2626" : "#10b981"};">${dupPairs.length}</div>
      </div>
    </div>

    <div class="results-toolbar" style="margin-bottom:12px;">
      <div class="q-action-group">
        <button type="button" class="v-ch-pill ${scope === "combined" ? "active" : ""}" data-bmscope="combined">Combined (${verified.length + aiVault.length})</button>
        <button type="button" class="v-ch-pill ${scope === "verified" ? "active" : ""}" data-bmscope="verified">Verified PYQs (${verified.length})</button>
        <button type="button" class="v-ch-pill ${scope === "ai_vault" ? "active" : ""}" data-bmscope="ai_vault">AI Auto-Saved Vault (${aiVault.length})</button>
      </div>
      <div class="q-action-group">
        <button type="button" class="btn btn-secondary btn-sm" id="admExportAiBankBtn">Export AI Vault JSON</button>
        <button type="button" class="btn btn-secondary btn-sm" id="admRescanBankBtn">&#128260; Re-Scan</button>
      </div>
    </div>

    <div class="table-wrap" style="margin-bottom:22px;">
      <table>
        <thead>
          <tr>
            <th>Chapter</th>
            <th>1M MCQ</th>
            <th>2M VSA</th>
            <th>3M SA</th>
            <th>4M Case</th>
            <th>5M Long</th>
            <th>Verified PYQs</th>
            <th>AI Vault</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${rows
            .map(
              (r) => `
            <tr>
              <td><strong>Ch ${String(r.ch).padStart(2, "0")}:</strong> ${escapeHtml(r.name)}</td>
              <td>${r.m1}</td>
              <td>${r.m2}</td>
              <td>${r.m3}</td>
              <td>${r.m4}</td>
              <td>${r.m5}</td>
              <td>${r.ver}</td>
              <td style="color:#7c3aed;font-weight:700;">${r.ai}</td>
              <td><strong>${r.all}</strong></td>
            </tr>`
            )
            .join("")}
          <tr style="background:rgba(37,99,235,0.08);font-weight:800;">
            <td>GRAND TOTAL (ALL 14 CHAPTERS)</td>
            <td>${totals.m1}</td>
            <td>${totals.m2}</td>
            <td>${totals.m3}</td>
            <td>${totals.m4}</td>
            <td>${totals.m5}</td>
            <td>${totals.ver}</td>
            <td style="color:#7c3aed;">${totals.ai}</td>
            <td>${totals.all}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="cexam-shell" style="padding:16px 18px;">
      <div class="cexam-head" style="margin-bottom:10px;">
        <div>
          <span class="badge ${dupPairs.length ? "badge-amber" : "badge-teal"}">&#128269; SMART DUPLICATE CHECKER</span>
          <h3 style="margin:6px 0 2px;">Exact &amp; Near-Duplicate Question Audit (&ge;78% Similarity)</h3>
          <p>Automatically compares questions inside each chapter across both Verified PYQs and your growing AI Vault.</p>
        </div>
      </div>

      ${
        dupPairs.length
          ? `<div class="cexam-checked-list">
              ${dupPairs
                .slice(0, 30)
                .map(
                  (pair) => `
                <div class="cexam-checked-item">
                  <div class="cexam-q-top">
                    <strong>Ch ${pair.a.chapter_no} · ${pair.a.marks}M vs ${pair.b.marks}M</strong>
                    <span class="badge ${pair.similarity >= 95 ? "badge-purple" : "badge-amber"}">${pair.similarity}% Match</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px;font-size:0.83rem;">
                    <div style="padding:8px;border-radius:8px;background:var(--card);border:1px solid var(--border);">
                      <div style="margin-bottom:4px;"><span class="badge ${pair.a.bank === "verified" ? "badge-teal" : "badge-purple"}">${pair.a.bank === "verified" ? "Verified PYQ" : "AI Vault"}</span> <small>${escapeHtml(pair.a.id)}</small></div>
                      <div>${escapeHtml(pair.a.text.slice(0, 180))}${pair.a.text.length > 180 ? "…" : ""}</div>
                      ${pair.a.bank === "ai_vault" ? `<button type="button" class="btn btn-secondary btn-sm" style="margin-top:6px;color:#dc2626;" data-del-aiq="${escapeHtml(pair.a.id)}">Delete AI Duplicate</button>` : ""}
                    </div>
                    <div style="padding:8px;border-radius:8px;background:var(--card);border:1px solid var(--border);">
                      <div style="margin-bottom:4px;"><span class="badge ${pair.b.bank === "verified" ? "badge-teal" : "badge-purple"}">${pair.b.bank === "verified" ? "Verified PYQ" : "AI Vault"}</span> <small>${escapeHtml(pair.b.id)}</small></div>
                      <div>${escapeHtml(pair.b.text.slice(0, 180))}${pair.b.text.length > 180 ? "…" : ""}</div>
                      ${pair.b.bank === "ai_vault" ? `<button type="button" class="btn btn-secondary btn-sm" style="margin-top:6px;color:#dc2626;" data-del-aiq="${escapeHtml(pair.b.id)}">Delete AI Duplicate</button>` : ""}
                    </div>
                  </div>
                </div>`
                )
                .join("")}
            </div>`
          : `<div class="empty-state" style="padding:18px;">&#10003; Zero duplicate questions found across all ${verified.length + aiVault.length} questions! Your bank is clean.</div>`
      }
    </div>
  `;

  rootEl.querySelectorAll("[data-bmscope]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bankMatrixScope = btn.getAttribute("data-bmscope");
      renderBankMatrixAndDuplicates();
    });
  });

  rootEl.querySelector("#admRescanBankBtn")?.addEventListener("click", () => refreshAllData());

  rootEl.querySelector("#admExportAiBankBtn")?.addEventListener("click", () => {
    downloadTextFile(
      `cbse_physics_ai_question_vault_${new Date().toISOString().slice(0, 10)}.json`,
      JSON.stringify({ exported_at: new Date().toISOString(), count: aiVault.length, questions: aiVault }, null, 2),
      "application/json"
    );
    showToast(`Exported ${aiVault.length} AI Vault questions!`);
  });

  rootEl.querySelectorAll("[data-del-aiq]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const qid = btn.getAttribute("data-del-aiq");
      await deleteAiBankQuestion(qid);
      showToast("Duplicate removed from AI Question Vault!");
      await refreshAllData();
    });
  });
}


/* ============================================================================
   DAILY THEORY PUBLISHER TAB (1-CLICK JSON IMPORT INTO FIRESTORE) — v5.9
   ============================================================================ */
function renderTheoryPublisher() {
  const rootEl = document.getElementById("adminTheoryPublisherRoot");
  if (!rootEl) return;

  const list = state.cloudTheoryTopics || [];
  rootEl.innerHTML = `
    <div class="card" style="padding:18px;margin-bottom:16px;">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
        <div>
          <span class="badge badge-purple">&#128214; DAILY THEORY DRIP PUBLISHER</span>
          <h3 style="margin:6px 0 2px;">Publish Daily 3–4 Topic NCERT Theory Packs Live</h3>
          <p style="margin:0;font-size:0.85rem;color:var(--muted);">
            Paste the daily JSON Theory Pack below and click <strong>Publish Live to Students</strong>. New topics appear instantly in every student's <strong>Theory</strong> tab without re-uploading GitHub files.
          </p>
        </div>
        <span class="badge badge-teal">${list.length} Cloud Topics Published</span>
      </div>

      <textarea id="admTheoryJsonInput" rows="8" style="width:100%;font-family:monospace;font-size:0.82rem;padding:10px;border:1px solid var(--border);border-radius:10px;" placeholder='Paste daily JSON array here, e.g. [{"id":"ch2_t1_potential","chapterNo":2,"chapterName":"Electrostatic Potential & Capacitance","topicCode":"2.1","title":"...","diagramType":"dipole","conceptSummary":"...","keyPoints":["..."],"formulas":["..."],"boardTrap":"...","pyqKeywords":["potential"]}]'></textarea>

      <div class="q-action-group" style="margin-top:10px;">
        <button type="button" class="btn btn-primary" id="admPublishTheoryBtn">&#128640; Publish Daily Pack Live</button>
        <button type="button" class="btn btn-secondary" id="admClearTheoryInputBtn">Clear Box</button>
      </div>
    </div>

    <div class="card" style="padding:18px;">
      <h4 style="margin:0 0 10px;">Published Cloud Theory Topics (${list.length})</h4>
      ${
        list.length
          ? `<div class="table-wrap"><table>
              <thead><tr><th>Ch</th><th>Topic</th><th>Day Batch</th><th>Diagram</th><th>Action</th></tr></thead>
              <tbody>
                ${list
                  .map(
                    (t) => `<tr>
                    <td><strong>Ch ${t.chapterNo}</strong></td>
                    <td><strong>${escapeHtml(t.topicCode || "")} ${escapeHtml(t.title)}</strong></td>
                    <td>${escapeHtml(t.dayBatch || "")}</td>
                    <td><code>${escapeHtml(t.diagramType || "none")}</code></td>
                    <td><button type="button" class="btn btn-secondary btn-sm" data-del-theory="${escapeHtml(t.id)}">Delete</button></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table></div>`
          : `<p style="color:var(--muted);margin:0;">Day 1 starter pack (4 Chapter 1 topics) is already built into the portal. Use the publisher above whenever you receive a new Daily Theory Pack!</p>`
      }
    </div>
  `;

  rootEl.querySelector("#admClearTheoryInputBtn")?.addEventListener("click", () => {
    const ta = rootEl.querySelector("#admTheoryJsonInput");
    if (ta) ta.value = "";
  });

  rootEl.querySelector("#admPublishTheoryBtn")?.addEventListener("click", async () => {
    const raw = rootEl.querySelector("#admTheoryJsonInput")?.value?.trim();
    if (!raw) {
      showToast("Please paste a valid JSON array of theory topics.");
      return;
    }
    try {
      const parsed = JSON.parse(raw);
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed.topics) ? parsed.topics : [parsed];
      const count = await saveTheoryTopicsBatch(arr, state.user?.email || "Subhajit Das");
      showToast(`Published ${count} theory topic(s) live to students!`);
      await refreshAllData();
    } catch (e) {
      showToast("Invalid JSON format. Please check and paste again.");
    }
  });

  rootEl.querySelectorAll("[data-del-theory]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await deleteTheoryTopic(btn.getAttribute("data-del-theory"));
      showToast("Theory topic removed.");
      await refreshAllData();
    });
  });
}

/* ============================================================================
 * TEACHER CUSTOM DIAGRAMS — AI LABEL-LOCK MANAGER (v7.5)
 * ============================================================================ */
function compressDiagramFile(file, maxDim = 900) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error("No file selected."));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const dataUrl = String(reader.result || "");
      if (file.type === "image/svg+xml" || /\.svg$/i.test(file.name)) {
        return resolve(dataUrl);
      }
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, w, h);
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.86));
      };
      img.src = dataUrl;
    };
    reader.readAsDataURL(file);
  });
}

function renderCustomDiagramsTab() {
  const rootEl = document.getElementById("customDiagramsRoot");
  if (!rootEl) return;
  const items = state.customDiagrams || [];

  rootEl.innerHTML = `
    <div class="card" style="margin-bottom:18px;">
      <h3 style="margin-top:0;">&#128208; Upload Teacher Verified Diagram (AI Label-Lock)</h3>
      <p style="color:var(--muted);margin-top:0;">
        Upload your own preferred classroom diagram (PNG, JPG, or SVG). When any student asks Physics AI about matching keywords,
        the portal will display <strong>your exact diagram</strong> and automatically lock Gemini Helium to use <strong>your exact printed labels</strong> in the derivation!
      </p>
      <div class="form-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:12px;">
        <div>
          <label class="field-label">Diagram Title *</label>
          <input id="cdTitle" type="text" placeholder="e.g., Lens Maker's Formula (Exact Board Figure)" />
        </div>
        <div>
          <label class="field-label">Trigger Keywords (comma-separated) *</label>
          <input id="cdKeywords" type="text" placeholder="e.g., lens maker, lensmaker, 1/f = (n-1)" />
        </div>
      </div>
      <div style="margin-bottom:12px;">
        <label class="field-label">Exact Printed Labels to Lock in AI Theory *</label>
        <input id="cdLabels" type="text" placeholder="e.g., Object A, Image B, Intermediate Image C, Poles P & Q, Radii R1 & R2, Medium μ1, Lens μ2, u, v, v1" />
      </div>
      <div class="form-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px;margin-bottom:12px;">
        <div>
          <label class="field-label">Short Caption / Exam Note (optional)</label>
          <input id="cdCaption" type="text" placeholder="e.g., Refraction at spherical surfaces XPY and XQY" />
        </div>
        <div>
          <label class="field-label">Diagram Image (PNG / JPG / SVG, auto-compressed &le; 900px) *</label>
          <input id="cdFile" type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" />
        </div>
      </div>
      <div id="cdPreviewWrap" class="hidden" style="margin-bottom:12px;padding:10px;border:1px dashed var(--border);border-radius:10px;background:#fff;text-align:center;">
        <img id="cdPreviewImg" alt="Diagram Preview" style="max-height:220px;max-width:100%;object-fit:contain;" />
      </div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button id="cdSaveBtn" class="btn btn-primary" type="button">&#128190; Save &amp; Activate Diagram</button>
        <button id="cdClearBtn" class="btn btn-secondary" type="button">Clear Form</button>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-top:0;">Active Teacher Custom Diagrams (${items.length})</h3>
      ${
        items.length
          ? `<div class="adm-diag-grid">
              ${items
                .map(
                  (d) => `
                <div class="adm-diag-card">
                  <div class="adm-diag-thumb">
                    <img src="${escapeHtml(d.imageUrl || "")}" alt="${escapeHtml(d.title || "Diagram")}" loading="lazy" />
                  </div>
                  <div class="adm-diag-meta">
                    <strong>${escapeHtml(d.title || "Untitled Diagram")}</strong>
                    <div class="adm-diag-line"><span>Keywords:</span> ${escapeHtml(Array.isArray(d.keywords) ? d.keywords.join(", ") : d.keywords || "")}</div>
                    <div class="adm-diag-line"><span>Locked Labels:</span> ${escapeHtml(d.labels || "—")}</div>
                    ${d.caption ? `<div class="adm-diag-line"><span>Note:</span> ${escapeHtml(d.caption)}</div>` : ""}
                    <button type="button" class="btn btn-danger btn-sm" data-del-cdiag="${escapeHtml(d.id)}" style="margin-top:8px;">Delete</button>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>`
          : `<p style="color:var(--muted);margin:0;">No custom teacher diagrams uploaded yet. All 28 built-in NCERT vector diagrams are already active with automatic AI label-locking.</p>`
      }
    </div>
  `;

  let pendingImageUrl = "";
  const fileInput = rootEl.querySelector("#cdFile");
  const prevWrap = rootEl.querySelector("#cdPreviewWrap");
  const prevImg = rootEl.querySelector("#cdPreviewImg");

  fileInput?.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    if (!file) return;
    try {
      pendingImageUrl = await compressDiagramFile(file, 900);
      if (prevImg) prevImg.src = pendingImageUrl;
      prevWrap?.classList.remove("hidden");
    } catch (e) {
      showToast(e.message || "Could not process image.");
    }
  });

  rootEl.querySelector("#cdClearBtn")?.addEventListener("click", () => {
    ["#cdTitle", "#cdKeywords", "#cdLabels", "#cdCaption"].forEach((sel) => {
      const el = rootEl.querySelector(sel);
      if (el) el.value = "";
    });
    if (fileInput) fileInput.value = "";
    pendingImageUrl = "";
    prevWrap?.classList.add("hidden");
  });

  rootEl.querySelector("#cdSaveBtn")?.addEventListener("click", async () => {
    const title = rootEl.querySelector("#cdTitle")?.value?.trim();
    const keywords = rootEl.querySelector("#cdKeywords")?.value?.trim();
    const labels = rootEl.querySelector("#cdLabels")?.value?.trim();
    const caption = rootEl.querySelector("#cdCaption")?.value?.trim();
    if (!title || !keywords || !labels || !pendingImageUrl) {
      showToast("Please fill Title, Keywords, Locked Labels, and select a diagram image.");
      return;
    }
    try {
      await saveCustomDiagram({ title, keywords, labels, caption, imageUrl: pendingImageUrl });
      showToast("Teacher diagram saved & AI label-lock activated!");
      await refreshAllData();
    } catch (e) {
      showToast("Save failed: " + (e.message || "unknown error"));
    }
  });

  rootEl.querySelectorAll("[data-del-cdiag]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await deleteCustomDiagram(btn.getAttribute("data-del-cdiag"));
      showToast("Custom diagram deleted.");
      await refreshAllData();
    });
  });
}

// v13.0: Admin 1-Click UPI Pro Payment Approval Panel (8293435307@upi)
async function renderProUpiRequests() {
  const root = document.getElementById("adminProUpiRoot");
  if (!root) return;
  root.innerHTML = `<div class="panel" style="padding:20px;">Loading UPI Pro payment requests…</div>`;
  const list = await fetchAllProPaymentRequests();
  if (!list.length) {
    root.innerHTML = `
      <div class="panel" style="padding:24px;text-align:center;">
        <h3 style="margin:0 0 8px;">💳 UPI Pro Payment Requests (8293435307@upi)</h3>
        <p style="color:var(--text-muted);margin:0;">No student UPI payment requests yet. When students exceed 10 AI uses/day or 1 Model Paper/day and submit a UTR, they will appear here for 1-click activation.</p>
      </div>`;
    return;
  }
  root.innerHTML = `
    <div class="panel" style="padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;flex-wrap:wrap;">
        <div>
          <h3 style="margin:0;">💳 UPI Pro Payment Requests (8293435307@upi)</h3>
          <small style="color:var(--text-muted);">Verify the 12-digit UTR in your UPI app and click Approve to activate Unlimited Pro immediately.</small>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="refreshProUpiBtn">🔄 Refresh</button>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Student</th><th>Plan &amp; Amount</th><th>UTR Ref</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${list.map((r) => `
              <tr>
                <td><strong>${String(r.studentName || "Student").replace(/</g, "&lt;")}</strong><br><small>${String(r.email || r.contact || "").replace(/</g, "&lt;")}</small></td>
                <td><strong>${String(r.planName || "").replace(/</g, "&lt;")}</strong><br><small>₹${Number(r.amount || 0)} · ${Number(r.days || 30)} days</small></td>
                <td><code>${String(r.utrNumber || "").replace(/</g, "&lt;")}</code><br><small>${r.createdAt ? new Date(r.createdAt).toLocaleString() : ""}</small></td>
                <td><span class="badge ${r.status === "approved" ? "badge-teal" : r.status === "rejected" ? "badge-rose" : "badge-amber"}">${String(r.status || "pending").toUpperCase()}</span></td>
                <td>
                  ${r.status === "pending" ? `
                    <button type="button" class="btn btn-success btn-sm" data-pro-act="approved" data-req-id="${r.id}">✅ Approve</button>
                    <button type="button" class="btn btn-secondary btn-sm" data-pro-act="rejected" data-req-id="${r.id}">✕ Reject</button>
                  ` : `<small>${r.expiresAt ? "Valid till " + new Date(r.expiresAt).toLocaleDateString() : "Reviewed"}</small>`}
                </td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    </div>
  `;
  root.querySelector("#refreshProUpiBtn")?.addEventListener("click", renderProUpiRequests);
  root.querySelectorAll("[data-pro-act]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.getAttribute("data-req-id");
      const status = btn.getAttribute("data-pro-act");
      const req = list.find((x) => x.id === id);
      if (!req) return;
      btn.disabled = true;
      await reviewProPaymentRequest(id, {
        status,
        uid: req.uid || "",
        planName: req.planName,
        days: req.days,
        reviewerEmail: "subhajitdas722@gmail.com"
      });
      renderProUpiRequests();
    });
  });
}
document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest('[data-tab="tabProUpi"]');
  if (tabBtn) renderProUpiRequests();
});

// v13.2: Mount Smart PDF QP & MS Importer on tab open
let _pdfImpMounted = false;
document.addEventListener("click", (e) => {
  const tabBtn = e.target.closest('[data-tab="tabPdfImporter"]');
  if (tabBtn && !_pdfImpMounted) {
    _pdfImpMounted = true;
    const root = document.getElementById("adminPdfImporterRoot");
    if (root) {
      mountPdfImporter({
        containerEl: root,
        existingQuestions: typeof allQuestions !== "undefined" ? allQuestions : [],
        showToast: typeof showToast === "function" ? showToast : () => {}
      });
    }
  }
});
