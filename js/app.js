import {
  USE_FIREBASE,
  subscribeAuth,
  signInWithGoogle,
  signUpWithEmail,
  signInWithEmail,
  sendPasswordReset,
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
  authMode: "login",
  timerSeconds: 0,
  timerInterval: null,
  questionsLoaded: false
};

const els = {
  authGateScreen: document.getElementById("authGateScreen"),
  physicsBgCanvas: document.getElementById("physicsBgCanvas"),
  authCheckingBox: document.getElementById("authCheckingBox"),
  authFormContainer: document.getElementById("authFormContainer"),
  authPanelTitle: document.getElementById("authPanelTitle"),
  authPanelSub: document.getElementById("authPanelSub"),
  gateGoogleBtn: document.getElementById("gateGoogleBtn"),
  authEmailForm: document.getElementById("authEmailForm"),
  signupExtraFields: document.getElementById("signupExtraFields"),
  authName: document.getElementById("authName"),
  authBatch: document.getElementById("authBatch"),
  authEmail: document.getElementById("authEmail"),
  authPassword: document.getElementById("authPassword"),
  togglePwdBtn: document.getElementById("togglePwdBtn"),
  authSubmitBtn: document.getElementById("authSubmitBtn"),
  forgotWrap: document.getElementById("forgotWrap"),
  forgotPasswordBtn: document.getElementById("forgotPasswordBtn"),
  authError: document.getElementById("authError"),

  portalApp: document.getElementById("portalApp"),
  modeBanner: document.getElementById("modeBanner"),
  authArea: document.getElementById("authArea"),
  adminLink: document.getElementById("adminLink"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  printSheetBtn: document.getElementById("printSheetBtn"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerToggleBtn: document.getElementById("timerToggleBtn"),
  timerResetBtn: document.getElementById("timerResetBtn"),
  chapterSidebarList: document.getElementById("chapterSidebarList"),
  sidebarSolvedBadge: document.getElementById("sidebarSolvedBadge"),
  statTotal: document.getElementById("statTotal"),
  statSolved: document.getElementById("statSolved"),
  statMcqAcc: document.getElementById("statMcqAcc"),
  statMcqSub: document.getElementById("statMcqSub"),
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
let animFrameId = null;

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => els.toast.classList.remove("show"), 2700);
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

function parseMcq(q) {
  const text = q.question_text || "";
  if (!text.includes("(A)") || !text.includes("(B)") || !text.includes("(C)") || !text.includes("(D)")) {
    return null;
  }
  const idxA = text.indexOf("(A)");
  const idxB = text.indexOf("(B)", idxA + 3);
  const idxC = text.indexOf("(C)", idxB + 3);
  const idxD = text.indexOf("(D)", idxC + 3);
  if (idxA < 0 || idxB < 0 || idxC < 0 || idxD < 0) return null;

  const stem = text.slice(0, idxA).trim();
  const options = [
    { letter: "A", text: text.slice(idxA + 3, idxB).trim() },
    { letter: "B", text: text.slice(idxB + 3, idxC).trim() },
    { letter: "C", text: text.slice(idxC + 3, idxD).trim() },
    { letter: "D", text: text.slice(idxD + 3).trim() }
  ];
  const msMatch = (q.marking_scheme || "").match(/\(([A-D])\)/);
  return { stem, options, correctLetter: msMatch ? msMatch[1] : null };
}

/* ==========================================================================
   ANIMATED PHYSICS PARTICLE / FIELD CANVAS (runs only on Auth Gate)
   ========================================================================== */
function startPhysicsCanvas() {
  const canvas = els.physicsBgCanvas;
  if (!canvas || animFrameId) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const mouse = { x: -9999, y: -9999 };

  const count = Math.min(70, Math.floor((w * h) / 18000));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.65,
    vy: (Math.random() - 0.5) * 0.65,
    r: 1.6 + Math.random() * 2.2,
    charge: Math.random() > 0.5 ? 1 : -1
  }));

  const onResize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  const onMove = (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("mousemove", onMove);

  function frame() {
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // Gentle cursor field interaction
      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 130 && distM > 1) {
        p.x += (dxm / distM) * 0.8;
        p.y += (dym / distM) * 0.8;
      }

      // Draw field lines between nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 145) {
          const alpha = (1 - dist / 145) * 0.28;
          ctx.strokeStyle = `rgba(94, 234, 212, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.charge > 0 ? "rgba(96, 165, 250, 0.85)" : "rgba(45, 212, 191, 0.85)";
      ctx.fill();
    }

    animFrameId = requestAnimationFrame(frame);
  }
  frame();

  startPhysicsCanvas._cleanup = () => {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
    window.removeEventListener("resize", onResize);
    window.removeEventListener("mousemove", onMove);
  };
}

function stopPhysicsCanvas() {
  if (startPhysicsCanvas._cleanup) {
    startPhysicsCanvas._cleanup();
    startPhysicsCanvas._cleanup = null;
  }
}

/* ==========================================================================
   AUTH GATE SWITCHING & HANDLERS
   ========================================================================== */
function setAuthTab(mode) {
  state.authMode = mode;
  els.authError.classList.add("hidden");
  document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.authTab === mode);
  });
  const isSignup = mode === "signup";
  els.authPanelTitle.textContent = isSignup ? "Create your student account" : "Welcome back";
  els.authPanelSub.textContent = isSignup
    ? "Start tracking your CBSE Class XII Physics mastery."
    : "Sign in to continue your CBSE Physics board preparation.";
  els.signupExtraFields.classList.toggle("hidden", !isSignup);
  els.authSubmitBtn.textContent = isSignup ? "Create Free Account" : "Log In to Portal";
  els.forgotWrap.classList.toggle("hidden", isSignup);
}

function showAuthError(msg) {
  els.authError.textContent = msg;
  els.authError.classList.remove("hidden");
}

function showAuthGate() {
  els.portalApp.classList.add("hidden");
  els.authGateScreen.classList.remove("hidden");
  els.authCheckingBox.classList.add("hidden");
  els.authFormContainer.classList.remove("hidden");
  startPhysicsCanvas();
}

function showPortalWorkspace() {
  stopPhysicsCanvas();
  els.authGateScreen.classList.add("hidden");
  els.portalApp.classList.remove("hidden");
}

function setupAuthHandlers() {
  document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
    btn.addEventListener("click", () => setAuthTab(btn.dataset.authTab));
  });

  els.togglePwdBtn.addEventListener("click", () => {
    const isPwd = els.authPassword.type === "password";
    els.authPassword.type = isPwd ? "text" : "password";
    els.togglePwdBtn.textContent = isPwd ? "Hide" : "Show";
  });

  els.gateGoogleBtn.addEventListener("click", async () => {
    els.authError.classList.add("hidden");
    try {
      const user = await signInWithGoogle();
      if (!USE_FIREBASE) await onUserAuthenticated(user);
      showToast("Signed in with Google!");
    } catch (err) {
      showAuthError(err.message);
    }
  });

  els.authEmailForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    els.authError.classList.add("hidden");
    const email = els.authEmail.value.trim();
    const password = els.authPassword.value;
    els.authSubmitBtn.disabled = true;
    try {
      let user;
      if (state.authMode === "signup") {
        user = await signUpWithEmail({
          name: els.authName.value.trim(),
          batch: els.authBatch.value.trim(),
          email,
          password
        });
        showToast("Account created! Welcome to the Physics Portal.");
      } else {
        user = await signInWithEmail(email, password);
        showToast("Welcome back!");
      }
      if (!USE_FIREBASE) await onUserAuthenticated(user);
    } catch (err) {
      showAuthError(err.message);
    } finally {
      els.authSubmitBtn.disabled = false;
    }
  });

  els.forgotPasswordBtn.addEventListener("click", async () => {
    const email = els.authEmail.value.trim();
    if (!email) {
      showAuthError("Enter your email address above first, then click Forgot password.");
      return;
    }
    try {
      await sendPasswordReset(email);
      showToast("Password reset link sent to " + email);
    } catch (err) {
      showAuthError(err.message);
    }
  });
}

/* ==========================================================================
   PORTAL LOGIC
   ========================================================================== */
function initTheme() {
  const saved = localStorage.getItem("cbse_phy_theme") || "light";
  applyTheme(saved);
  els.themeToggleBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("cbse_phy_theme", next);
    applyTheme(next);
  });
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    els.themeToggleBtn.textContent = "Light Mode";
  } else {
    document.documentElement.removeAttribute("data-theme");
    els.themeToggleBtn.textContent = "Dark Mode";
  }
}

function initTimer() {
  const renderClock = () => {
    const m = String(Math.floor(state.timerSeconds / 60)).padStart(2, "0");
    const s = String(state.timerSeconds % 60).padStart(2, "0");
    els.timerDisplay.textContent = `${m}:${s}`;
  };
  els.timerToggleBtn.addEventListener("click", () => {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      els.timerToggleBtn.textContent = "Resume";
    } else {
      state.timerInterval = setInterval(() => {
        state.timerSeconds++;
        renderClock();
      }, 1000);
      els.timerToggleBtn.textContent = "Pause";
    }
  });
  els.timerResetBtn.addEventListener("click", () => {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
    state.timerSeconds = 0;
    els.timerToggleBtn.textContent = "Start";
    renderClock();
  });
}

function renderTopbarAuth() {
  if (!state.user) return;
  const initial = (state.user.displayName || state.user.email || "S")[0].toUpperCase();
  const avatar = state.user.photoURL
    ? `<img src="${escapeHtml(state.user.photoURL)}" alt="avatar" />`
    : `<span class="user-avatar-fallback">${escapeHtml(initial)}</span>`;

  els.authArea.innerHTML = `
    <div class="user-pill">
      ${avatar}
      <span>${escapeHtml(state.user.displayName || state.user.email)}</span>
    </div>
    <button class="btn btn-outline-light btn-sm" id="signOutBtn" type="button">Sign Out</button>
  `;
  document.getElementById("signOutBtn").addEventListener("click", async () => {
    await signOutUser();
    state.user = null;
    state.records = {};
    showAuthGate();
    showToast("Signed out.");
  });
  els.adminLink.style.display = isAdminUser(state.user) ? "inline-flex" : "none";
}

function renderChapterSidebar() {
  const chMap = new Map();
  for (const q of state.questions) {
    if (!chMap.has(q.chapter_no)) {
      chMap.set(q.chapter_no, { no: q.chapter_no, name: q.chapter_name, total: 0, solved: 0 });
    }
    const entry = chMap.get(q.chapter_no);
    entry.total++;
    if (state.records[q.id]?.status === "solved") entry.solved++;
  }
  const chapters = [...chMap.values()].sort((a, b) => a.no - b.no);
  const activeCh = els.filterChapter.value;
  const totalSolved = chapters.reduce((s, c) => s + c.solved, 0);

  els.sidebarSolvedBadge.textContent = `${totalSolved} / ${state.questions.length}`;
  els.chapterSidebarList.innerHTML =
    `
      <button class="chapter-nav-item ${activeCh === "" ? "active" : ""}" data-select-ch="">
        <div class="ch-nav-top">
          <span>All 14 Chapters</span>
          <span class="ch-nav-count">${totalSolved}/${state.questions.length}</span>
        </div>
      </button>
    ` +
    chapters
      .map((c) => {
        const pct = c.total ? Math.round((c.solved / c.total) * 100) : 0;
        return `
          <button class="chapter-nav-item ${String(c.no) === activeCh ? "active" : ""}" data-select-ch="${c.no}">
            <div class="ch-nav-top">
              <span>Ch ${c.no}: ${escapeHtml(c.name)}</span>
              <span class="ch-nav-count">${c.solved}/${c.total}</span>
            </div>
            <div class="ch-mini-bar"><div class="ch-mini-bar-fill" style="width:${pct}%"></div></div>
          </button>
        `;
      })
      .join("");
}

function populateChapterFilter() {
  const chapters = new Map();
  for (const q of state.questions) {
    if (!chapters.has(q.chapter_no)) chapters.set(q.chapter_no, q.chapter_name);
  }
  const sorted = [...chapters.entries()].sort((a, b) => a[0] - b[0]);
  els.filterChapter.innerHTML =
    `<option value="">All 14 Chapters</option>` +
    sorted.map(([no, name]) => `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`).join("");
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
    sorted.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join("");
  if (sorted.includes(prev)) els.filterTopic.value = prev;
}

function populateYearFilter() {
  const years = [...new Set(state.questions.map((q) => q.year))].sort((a, b) => b - a);
  els.filterYear.innerHTML =
    `<option value="">All Years (2023–2026)</option>` +
    years.map((y) => `<option value="${y}">${y}</option>`).join("");
}

function computeSummaryCounts() {
  const vals = Object.values(state.records);
  return {
    solvedCount: vals.filter((r) => r.status === "solved").length,
    reviseCount: vals.filter((r) => r.status === "revise").length,
    bookmarkCount: vals.filter((r) => r.bookmarked).length,
    mcqAttempted: vals.filter((r) => typeof r.mcqChoice === "string").length,
    mcqCorrect: vals.filter((r) => r.mcqCorrect === true).length
  };
}

function updateStats() {
  const total = state.questions.length;
  const { solvedCount, reviseCount, bookmarkCount, mcqAttempted, mcqCorrect } = computeSummaryCounts();
  const pct = total ? Math.round((solvedCount / total) * 100) : 0;

  els.statTotal.textContent = total;
  els.statSolved.textContent = solvedCount;
  els.statRevise.textContent = reviseCount;
  els.statBookmarks.textContent = bookmarkCount;
  els.progressBar.style.width = `${pct}%`;
  els.progressPct.textContent = `${pct}% complete`;

  if (mcqAttempted > 0) {
    els.statMcqAcc.textContent = `${Math.round((mcqCorrect / mcqAttempted) * 100)}%`;
    els.statMcqSub.textContent = `${mcqCorrect} / ${mcqAttempted} MCQs correct`;
  } else {
    els.statMcqAcc.textContent = "—";
    els.statMcqSub.textContent = "Click any (A)–(D) option to test";
  }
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
    if (status === "mcq_only" && !parseMcq(q)) return false;

    if (qText) {
      const hay = [q.id, q.question_text, q.marking_scheme, q.chapter_name, q.topic, q.set_code, q.exam_type]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(qText)) return false;
    }
    return true;
  });

  if (resetPage) state.page = 1;
  renderChapterSidebar();
  renderQuestions();
}

function renderQuestions() {
  const total = state.filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  if (state.page > totalPages) state.page = totalPages;

  const start = (state.page - 1) * PAGE_SIZE;
  const slice = state.filtered.slice(start, start + PAGE_SIZE);
  els.resultsCount.textContent = `Showing ${slice.length} of ${total} matching questions`;

  if (!slice.length) {
    els.questionList.innerHTML = `
      <div class="empty-state">
        <h3>No questions match your current filters</h3>
        <p>Try clearing the search box or switching chapter/progress filters.</p>
      </div>
    `;
    els.pagination.innerHTML = "";
    return;
  }

  els.questionList.innerHTML = slice
    .map((q) => {
      const rec = state.records[q.id] || {};
      const statusClass =
        rec.status === "solved" ? "status-solved" : rec.status === "revise" ? "status-revise" : "";

      const mcq = parseMcq(q);
      let bodyHtml = "";

      if (mcq) {
        const chosen = rec.mcqChoice || null;
        const feedbackHtml = chosen
          ? chosen === mcq.correctLetter
            ? `<div class="mcq-feedback correct">Correct! Official CBSE Answer: (${mcq.correctLetter})</div>`
            : `<div class="mcq-feedback wrong">You selected (${chosen}). Official CBSE Answer: (${mcq.correctLetter || "See Marking Scheme"})</div>`
          : "";

        const optsHtml = mcq.options
          .map((opt) => {
            let cls = "";
            if (chosen) {
              if (opt.letter === mcq.correctLetter) cls = "opt-correct";
              else if (opt.letter === chosen && chosen !== mcq.correctLetter) cls = "opt-wrong";
            }
            return `
              <button type="button" class="mcq-opt ${cls}" data-action="pick-mcq" data-qid="${escapeHtml(q.id)}" data-choice="${opt.letter}" data-correct="${mcq.correctLetter || ""}">
                <span class="mcq-letter">${opt.letter}</span>
                <span>${formatRichText(opt.text)}</span>
              </button>
            `;
          })
          .join("");

        bodyHtml = `
          <div class="q-text">${formatRichText(mcq.stem)}</div>
          <div class="mcq-grid">${optsHtml}</div>
          ${feedbackHtml}
        `;
      } else {
        bodyHtml = `<div class="q-text">${formatRichText(q.question_text)}</div>`;
      }

      const imgUrl = q.drive_diagram_url
        ? getDriveDirectImageUrl(q.drive_diagram_url)
        : q.diagram_path
        ? `./${q.diagram_path}`
        : null;

      const diagramHtml = imgUrl
        ? `
          <figure class="q-diagram">
            <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(q.diagram_caption || "Physics diagram")}" loading="lazy" data-zoom="${escapeHtml(imgUrl)}" />
            ${q.diagram_caption ? `<figcaption>${formatRichText(q.diagram_caption)}</figcaption>` : ""}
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
          ${bodyHtml}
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
              <button class="status-btn ${rec.status === "solved" ? "active-solved" : ""}" data-action="set-status" data-status="solved" data-qid="${escapeHtml(q.id)}">Solved</button>
              <button class="status-btn ${rec.status === "revise" ? "active-revise" : ""}" data-action="set-status" data-status="revise" data-qid="${escapeHtml(q.id)}">Revise Later</button>
              <button class="status-btn ${rec.bookmarked ? "active-bookmark" : ""}" data-action="toggle-bookmark" data-qid="${escapeHtml(q.id)}">${rec.bookmarked ? "Bookmarked" : "Bookmark"}</button>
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

async function handleCardClick(e) {
  const zoomSrc = e.target.getAttribute("data-zoom");
  if (zoomSrc) {
    els.lightboxImg.src = zoomSrc;
    els.lightbox.classList.remove("hidden");
    return;
  }

  const btn = e.target.closest("[data-action]");
  if (!btn || !state.user) return;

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

  const current = state.records[qid] || {};

  if (action === "pick-mcq") {
    const choice = btn.getAttribute("data-choice");
    const correct = btn.getAttribute("data-correct");
    const isCorrect = correct ? choice === correct : false;
    const nextStatus = isCorrect ? "solved" : current.status || "revise";
    state.records[qid] = { ...current, mcqChoice: choice, mcqCorrect: isCorrect, status: nextStatus };
    updateStats();
    renderChapterSidebar();
    renderQuestions();
    await saveUserRecord(
      state.user.uid,
      qid,
      { mcqChoice: choice, mcqCorrect: isCorrect, status: nextStatus },
      computeSummaryCounts()
    );
    showToast(isCorrect ? "Correct answer! Marked as Solved." : `Incorrect — official answer is (${correct}).`);
  } else if (action === "set-status") {
    const targetStatus = btn.getAttribute("data-status");
    const nextStatus = current.status === targetStatus ? "" : targetStatus;
    state.records[qid] = { ...current, status: nextStatus };
    updateStats();
    renderChapterSidebar();
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, { status: nextStatus }, computeSummaryCounts());
    showToast(nextStatus ? `Marked as ${nextStatus}` : "Status cleared");
  } else if (action === "toggle-bookmark") {
    const nextBm = !current.bookmarked;
    state.records[qid] = { ...current, bookmarked: nextBm };
    updateStats();
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, { bookmarked: nextBm }, computeSummaryCounts());
    showToast(nextBm ? "Question bookmarked" : "Bookmark removed");
  } else if (action === "save-note") {
    const input = document.getElementById(`note-input-${qid}`);
    const noteText = input ? input.value.trim() : "";
    state.records[qid] = { ...current, note: noteText };
    await saveUserRecord(state.user.uid, qid, { note: noteText }, computeSummaryCounts());
    showToast("Personal note saved!");
  }
}

async function ensureQuestionsLoaded() {
  if (state.questionsLoaded) return;
  const { questions } = await fetchAllQuestions();
  state.questions = questions;
  state.questionsLoaded = true;
  populateChapterFilter();
  populateTopicFilter();
  populateYearFilter();
}

async function onUserAuthenticated(user) {
  state.user = user;
  showPortalWorkspace();
  renderTopbarAuth();
  try {
    await ensureQuestionsLoaded();
    state.records = await fetchUserRecords(user.uid);
    updateStats();
    applyFilters(true);
  } catch (err) {
    els.questionList.innerHTML = `
      <div class="empty-state">
        <h3>Failed to load questions</h3>
        <p>${escapeHtml(err.message)}</p>
      </div>
    `;
  }
}

async function init() {
  if (!USE_FIREBASE) els.modeBanner.classList.remove("hidden");
  initTheme();
  initTimer();
  setupAuthHandlers();
  startPhysicsCanvas();

  els.questionList.addEventListener("click", handleCardClick);
  els.lightbox.addEventListener("click", () => els.lightbox.classList.add("hidden"));
  els.printSheetBtn.addEventListener("click", () => window.print());

  els.chapterSidebarList.addEventListener("click", (e) => {
    const item = e.target.closest("[data-select-ch]");
    if (!item) return;
    els.filterChapter.value = item.getAttribute("data-select-ch");
    populateTopicFilter();
    applyFilters(true);
  });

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
    els.toggleAllMsBtn.textContent = allMsVisible ? "Hide All Solutions" : "Show All Solutions";
    renderQuestions();
  });

  await subscribeAuth(async (user) => {
    if (user) {
      await onUserAuthenticated(user);
    } else {
      state.user = null;
      state.records = {};
      showAuthGate();
    }
  });
}

init();
