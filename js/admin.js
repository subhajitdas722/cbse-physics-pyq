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
  fetchAllStudents
} from "./firebase-service.js?v=5.2";
import { GOOGLE_DRIVE_FOLDER_URL } from "./firebase-config.js";
import { downloadTextFile, objectsToCsv } from "./drive-utils.js?v=5.2";

const state = {
  user: null,
  questions: [],
  students: [],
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
    const [{ questions }, students] = await Promise.all([
      fetchAllQuestions(),
      fetchAllStudents()
    ]);
    state.questions = questions;
    state.students = students;
    populateChapterFilters();
    renderStats();
    renderQuestionsTable();
    renderStudentsTable();
    renderBatchAnalytics();
    renderHomeworkTable();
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
        </tr>
      `;
    })
    .join("");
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
