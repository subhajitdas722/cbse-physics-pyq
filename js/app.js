import {
  USE_FIREBASE,
  subscribeAuth,
  signInWithGoogle,
  signOutUser,
  isAdminUser,
  fetchAllQuestions,
  fetchUserRecords,
  saveUserRecord
} from "./firebase-service.js";
import { getDriveDirectImageUrl, getDrivePreviewUrl } from "./drive-utils.js";

const PAGE_SIZE = 20;

const state = {
  user: null,
  questions: [],
  filtered: [],
  records: {},
  page: 1,
  dataSource: "loading"
};

const els = {
  modeBanner: document.getElementById("modeBanner"),
  authArea: document.getElementById("authArea"),
  adminLink: document.getElementById("adminLink"),
  statTotal: document.getElementById("statTotal"),
  statSolved: document.getElementById("statSolved"),
  statRevise: document.getElementById("statRevise"),
  statBookmarks: document.getElementById("statBookmarks"),
  progressBar: document.getElementById("progressBar"),
  progressPct: document.getElementById("progressPct"),
  filterChapter: document.getElementById("filterChapter"),
  filterTopic: document.getElementById("filterTopic"),
  filterYear: document.getElementById("filterYear"),
  filterMarks: document.getElementById("filterMarks"),
  filterStatus: document.getElementById("filterStatus"),
  searchInput: document.getElementById("searchInput"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  toggleAllMsBtn: document.getElementById("toggleAllMsBtn"),
  resultsCount: document.getElementById("resultsCount"),
  questionList: document.getElementById("questionList"),
  pagination: document.getElementById("pagination"),
  lightbox: document.getElementById("lightbox"),
  lightboxImg: document.getElementById("lightboxImg"),
  toast: document.getElementById("toast")
};

let allMsVisible = false;

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove("show"), 2600);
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
  // Safely escape HTML first, then render simple **bold** and *italic* markers from CBSE MS
  let safe = escapeHtml(raw);
  safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
  return safe;
}

function renderAuth() {
  if (!state.user) {
    els.authArea.innerHTML = `
      <button class="btn btn-primary" id="signInBtn">
        ${USE_FIREBASE ? "Sign in with Google" : "Demo Sign In"}
      </button>
    `;
    document.getElementById("signInBtn").addEventListener("click", handleSignIn);
    els.adminLink.style.display = USE_FIREBASE ? "none" : "inline-flex";
  } else {
    const avatar = state.user.photoURL
      ? `<img src="${escapeHtml(state.user.photoURL)}" alt="avatar" />`
      : "";
    els.authArea.innerHTML = `
      <div class="user-pill">
        ${avatar}
        <span>${escapeHtml(state.user.displayName || state.user.email)}</span>
      </div>
      <button class="btn btn-outline-light btn-sm" id="signOutBtn">Sign Out</button>
    `;
    document.getElementById("signOutBtn").addEventListener("click", handleSignOut);
    els.adminLink.style.display = isAdminUser(state.user) ? "inline-flex" : "none";
  }
}

async function handleSignIn() {
  try {
    const user = await signInWithGoogle();
    if (!USE_FIREBASE) {
      state.user = user;
      state.records = await fetchUserRecords(user.uid);
      renderAuth();
      updateStats();
      renderQuestions();
    }
    showToast("Signed in! Your progress will now be saved.");
  } catch (err) {
    showToast("Sign-in failed: " + err.message);
  }
}

async function handleSignOut() {
  await signOutUser();
  if (!USE_FIREBASE) {
    state.user = null;
    state.records = {};
    renderAuth();
    updateStats();
    renderQuestions();
  }
  showToast("Signed out.");
}

function populateChapterFilter() {
  const chapters = new Map();
  for (const q of state.questions) {
    if (!chapters.has(q.chapter_no)) {
      chapters.set(q.chapter_no, q.chapter_name);
    }
  }
  const sorted = [...chapters.entries()].sort((a, b) => a[0] - b[0]);
  els.filterChapter.innerHTML =
    `<option value="">All 14 Chapters</option>` +
    sorted
      .map(
        ([no, name]) =>
          `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`
      )
      .join("");
}

function populateTopicFilter() {
  const selectedCh = els.filterChapter.value;
  const topics = new Set();
  for (const q of state.questions) {
    if (!selectedCh || String(q.chapter_no) === selectedCh) {
      if (q.topic) topics.add(q.topic);
    }
  }
  const sorted = [...topics].sort();
  const prev = els.filterTopic.value;
  els.filterTopic.innerHTML =
    `<option value="">All Topics (${sorted.length})</option>` +
    sorted
      .map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`)
      .join("");
  if (sorted.includes(prev)) els.filterTopic.value = prev;
}

function populateYearFilter() {
  const years = [...new Set(state.questions.map((q) => q.year))].sort(
    (a, b) => b - a
  );
  els.filterYear.innerHTML =
    `<option value="">All Years (2023–2026)</option>` +
    years.map((y) => `<option value="${y}">${y}</option>`).join("");
}

function computeSummaryCounts() {
  const vals = Object.values(state.records);
  return {
    solvedCount: vals.filter((r) => r.status === "solved").length,
    reviseCount: vals.filter((r) => r.status === "revise").length,
    bookmarkCount: vals.filter((r) => r.bookmarked).length
  };
}

function updateStats() {
  const total = state.questions.length;
  const { solvedCount, reviseCount, bookmarkCount } = computeSummaryCounts();
  const pct = total ? Math.round((solvedCount / total) * 100) : 0;

  els.statTotal.textContent = total;
  els.statSolved.textContent = solvedCount;
  els.statRevise.textContent = reviseCount;
  els.statBookmarks.textContent = bookmarkCount;
  els.progressBar.style.width = `${pct}%`;
  els.progressPct.textContent = `${pct}% mastered`;
}

function applyFilters(resetPage = true) {
  const ch = els.filterChapter.value;
  const topic = els.filterTopic.value;
  const year = els.filterYear.value;
  const marks = els.filterMarks.value;
  const status = els.filterStatus.value;
  const qText = els.searchInput.value.trim().toLowerCase();

  state.filtered = state.questions.filter((q) => {
    if (ch && String(q.chapter_no) !== ch) return false;
    if (topic && q.topic !== topic) return false;
    if (year && String(q.year) !== year) return false;
    if (marks && String(q.marks) !== marks) return false;

    const rec = state.records[q.id] || {};
    if (status === "solved" && rec.status !== "solved") return false;
    if (status === "revise" && rec.status !== "revise") return false;
    if (status === "bookmarked" && !rec.bookmarked) return false;
    if (status === "unattempted" && (rec.status === "solved" || rec.status === "revise")) return false;
    if (status === "has_diagram" && !q.diagram_path && !q.drive_diagram_url) return false;

    if (qText) {
      const haystack = [
        q.id,
        q.question_text,
        q.marking_scheme,
        q.chapter_name,
        q.topic,
        q.set_code,
        q.exam_type
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(qText)) return false;
    }
    return true;
  });

  if (resetPage) state.page = 1;
  renderQuestions();
}

function renderQuestions() {
  const total = state.filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * PAGE_SIZE;
  const slice = state.filtered.slice(start, start + PAGE_SIZE);

  els.resultsCount.textContent = `Showing ${slice.length} of ${total} matching questions (Source: ${state.dataSource})`;

  if (!slice.length) {
    els.questionList.innerHTML = `
      <div class="empty-state">
        <h3>No questions match your filters</h3>
        <p>Try clearing the search box or switching chapter/status filters.</p>
      </div>
    `;
    els.pagination.innerHTML = "";
    return;
  }

  els.questionList.innerHTML = slice
    .map((q) => {
      const rec = state.records[q.id] || {};
      const statusClass =
        rec.status === "solved"
          ? "status-solved"
          : rec.status === "revise"
          ? "status-revise"
          : "";

      // Diagram: prefer Google Drive diagram override if admin added one, else bundled 300-DPI PNG
      const imgUrl = q.drive_diagram_url
        ? getDriveDirectImageUrl(q.drive_diagram_url)
        : q.diagram_path
        ? `./${q.diagram_path}`
        : null;

      const diagramHtml = imgUrl
        ? `
          <figure class="q-diagram">
            <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(q.diagram_caption || "Physics diagram")}" loading="lazy" data-zoom="${escapeHtml(imgUrl)}" />
            ${q.diagram_caption ? `<figcaption>${escapeHtml(q.diagram_caption)}</figcaption>` : ""}
          </figure>
        `
        : "";

      const driveResourceHtml = q.drive_resource_url
        ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(getDrivePreviewUrl(q.drive_resource_url))}" target="_blank" rel="noopener">Open Drive PDF / Notes</a>`
        : "";

      const noteVal = rec.note || "";
      const msHiddenClass = allMsVisible ? "" : "hidden";

      return `
        <article class="q-card ${statusClass}" data-qid="${escapeHtml(q.id)}">
          <div class="q-header">
            <div class="q-badges">
              <span class="badge badge-navy">${escapeHtml(q.year)} ${escapeHtml(q.exam_type)}</span>
              <span class="badge badge-blue">Set ${escapeHtml(q.set_code)} · Q${escapeHtml(q.q_no)}${escapeHtml(q.q_sub || "")}</span>
              <span class="badge badge-teal">${escapeHtml(q.marks_label || q.marks + "M")}</span>
              <span class="badge badge-gray">Ch ${escapeHtml(q.chapter_no)}</span>
              ${q.is_cross_chapter_or ? `<span class="badge badge-amber">Cross-Chapter OR</span>` : ""}
            </div>
            <span class="badge badge-gray">${escapeHtml(q.ms_source_type || "Official CBSE MS")}</span>
          </div>

          <div class="q-topic-line">${escapeHtml(q.chapter_name)} &rarr; <strong>${escapeHtml(q.topic)}</strong></div>

          <div class="q-text">${formatRichText(q.question_text)}</div>

          ${diagramHtml}

          <div class="ms-box ${msHiddenClass}" id="ms-${escapeHtml(q.id)}">
            <div class="ms-title">
              <span>CBSE Marking Scheme / Solution</span>
              <span>${escapeHtml(q.marks_label || q.marks + "M")}</span>
            </div>
            <div class="ms-content">${formatRichText(q.marking_scheme)}</div>
          </div>

          <div class="q-actions">
            <div class="q-action-group">
              <button class="btn btn-secondary btn-sm" data-action="toggle-ms" data-qid="${escapeHtml(q.id)}">
                ${allMsVisible ? "Hide Solution" : "Show Marking Scheme"}
              </button>
              <button class="btn btn-secondary btn-sm" data-action="toggle-note" data-qid="${escapeHtml(q.id)}">
                ${noteVal ? "Edit Note" : "Add Note"}
              </button>
              ${driveResourceHtml}
            </div>

            <div class="q-action-group">
              <button class="status-btn ${rec.status === "solved" ? "active-solved" : ""}" data-action="set-status" data-status="solved" data-qid="${escapeHtml(q.id)}">
                Solved
              </button>
              <button class="status-btn ${rec.status === "revise" ? "active-revise" : ""}" data-action="set-status" data-status="revise" data-qid="${escapeHtml(q.id)}">
                Revise Later
              </button>
              <button class="status-btn ${rec.bookmarked ? "active-bookmark" : ""}" data-action="toggle-bookmark" data-qid="${escapeHtml(q.id)}">
                ${rec.bookmarked ? "Bookmarked" : "Bookmark"}
              </button>
            </div>
          </div>

          <div class="note-box ${noteVal ? "" : "hidden"}" id="note-box-${escapeHtml(q.id)}">
            <textarea id="note-input-${escapeHtml(q.id)}" placeholder="Write your formula reminder, mistake log, or revision note...">${escapeHtml(noteVal)}</textarea>
            <div class="note-box-footer">
              <span>Saved to your personal student record</span>
              <button class="btn btn-primary btn-sm" data-action="save-note" data-qid="${escapeHtml(q.id)}">Save Note</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Pagination controls
  if (totalPages > 1) {
    els.pagination.innerHTML = `
      <button class="btn btn-secondary btn-sm" id="prevPageBtn" ${state.page <= 1 ? "disabled" : ""}>&larr; Previous</button>
      <span class="results-count">Page ${state.page} of ${totalPages}</span>
      <button class="btn btn-secondary btn-sm" id="nextPageBtn" ${state.page >= totalPages ? "disabled" : ""}>Next &rarr;</button>
    `;
    document.getElementById("prevPageBtn").addEventListener("click", () => {
      if (state.page > 1) {
        state.page--;
        renderQuestions();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
    document.getElementById("nextPageBtn").addEventListener("click", () => {
      if (state.page < totalPages) {
        state.page++;
        renderQuestions();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  } else {
    els.pagination.innerHTML = "";
  }
}

async function ensureSignedInForSave() {
  if (state.user) return true;
  if (!USE_FIREBASE) {
    // Auto-create local demo user in preview mode
    state.user = await signInWithGoogle();
    renderAuth();
    return true;
  }
  showToast("Please sign in with Google (top right) to save your progress.");
  return false;
}

async function handleCardClick(e) {
  // Diagram lightbox zoom
  const zoomSrc = e.target.getAttribute("data-zoom");
  if (zoomSrc) {
    els.lightboxImg.src = zoomSrc;
    els.lightbox.classList.remove("hidden");
    return;
  }

  const btn = e.target.closest("[data-action]");
  if (!btn) return;

  const action = btn.getAttribute("data-action");
  const qid = btn.getAttribute("data-qid");

  if (action === "toggle-ms") {
    const box = document.getElementById(`ms-${qid}`);
    if (box) {
      const hidden = box.classList.toggle("hidden");
      btn.textContent = hidden ? "Show Marking Scheme" : "Hide Solution";
    }
    return;
  }

  if (action === "toggle-note") {
    const box = document.getElementById(`note-box-${qid}`);
    if (box) box.classList.toggle("hidden");
    return;
  }

  if (!(await ensureSignedInForSave())) return;

  const current = state.records[qid] || {};

  if (action === "set-status") {
    const targetStatus = btn.getAttribute("data-status");
    const nextStatus = current.status === targetStatus ? "" : targetStatus;
    state.records[qid] = { ...current, status: nextStatus };
    updateStats();
    renderQuestions();
    await saveUserRecord(
      state.user.uid,
      qid,
      { status: nextStatus },
      computeSummaryCounts()
    );
    showToast(nextStatus ? `Marked as ${nextStatus}` : "Status cleared");
  } else if (action === "toggle-bookmark") {
    const nextBm = !current.bookmarked;
    state.records[qid] = { ...current, bookmarked: nextBm };
    updateStats();
    renderQuestions();
    await saveUserRecord(
      state.user.uid,
      qid,
      { bookmarked: nextBm },
      computeSummaryCounts()
    );
    showToast(nextBm ? "Question bookmarked" : "Bookmark removed");
  } else if (action === "save-note") {
    const input = document.getElementById(`note-input-${qid}`);
    const noteText = input ? input.value.trim() : "";
    state.records[qid] = { ...current, note: noteText };
    await saveUserRecord(
      state.user.uid,
      qid,
      { note: noteText },
      computeSummaryCounts()
    );
    showToast("Personal note saved!");
  }
}

async function init() {
  if (!USE_FIREBASE) {
    els.modeBanner.classList.remove("hidden");
  }

  els.questionList.addEventListener("click", handleCardClick);
  els.lightbox.addEventListener("click", () => els.lightbox.classList.add("hidden"));

  els.filterChapter.addEventListener("change", () => {
    populateTopicFilter();
    applyFilters(true);
  });
  els.filterTopic.addEventListener("change", () => applyFilters(true));
  els.filterYear.addEventListener("change", () => applyFilters(true));
  els.filterMarks.addEventListener("change", () => applyFilters(true));
  els.filterStatus.addEventListener("change", () => applyFilters(true));
  els.searchInput.addEventListener("input", () => applyFilters(true));

  els.resetFiltersBtn.addEventListener("click", () => {
    els.filterChapter.value = "";
    populateTopicFilter();
    els.filterTopic.value = "";
    els.filterYear.value = "";
    els.filterMarks.value = "";
    els.filterStatus.value = "";
    els.searchInput.value = "";
    applyFilters(true);
  });

  els.toggleAllMsBtn.addEventListener("click", () => {
    allMsVisible = !allMsVisible;
    els.toggleAllMsBtn.textContent = allMsVisible
      ? "Hide All Solutions"
      : "Show All Solutions";
    renderQuestions();
  });

  try {
    const { source, questions } = await fetchAllQuestions();
    state.questions = questions;
    state.dataSource = source;
    populateChapterFilter();
    populateTopicFilter();
    populateYearFilter();
    updateStats();
    applyFilters(true);
  } catch (err) {
    els.questionList.innerHTML = `
      <div class="empty-state">
        <h3>Failed to load questions</h3>
        <p>${escapeHtml(err.message)}</p>
        <p style="margin-top:8px;font-size:0.82rem;">Tip: Open this site via GitHub Pages or a local server (<code>python3 -m http.server</code>) instead of <code>file://</code>.</p>
      </div>
    `;
  }

  await subscribeAuth(async (user) => {
    state.user = user;
    renderAuth();
    if (user) {
      state.records = await fetchUserRecords(user.uid);
    } else {
      state.records = {};
    }
    updateStats();
    renderQuestions();
  });
}

init();
