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

// Verified 4-year (8 papers, 560 marks) primary chapter weightage from 2023–2026 CBSE PYQs
const CHAPTER_MARKS_8PAPERS = {
  1: 33, 2: 47, 3: 53, 4: 61, 5: 7, 6: 30, 7: 37,
  8: 27, 9: 83, 10: 34, 11: 46, 12: 28, 13: 22, 14: 52
};

const CBSE_AR_OPTIONS = [
  { letter: "A", text: "Both Assertion (A) and Reason (R) are true and Reason (R) is the correct explanation of Assertion (A)." },
  { letter: "B", text: "Both Assertion (A) and Reason (R) are true, but Reason (R) is not the correct explanation of Assertion (A)." },
  { letter: "C", text: "Assertion (A) is true, but Reason (R) is false." },
  { letter: "D", text: "Assertion (A) is false and Reason (R) is true (or both are false)." }
];
const state = {
  user: null,
  questions: [],
  filtered: [],
  records: {},
  page: 1,
  authMode: "login",
  activeView: "dashboard",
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
  brandHomeBtn: document.getElementById("brandHomeBtn"),
  modeBanner: document.getElementById("modeBanner"),
  authArea: document.getElementById("authArea"),
  adminLink: document.getElementById("adminLink"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  printSheetBtn: document.getElementById("printSheetBtn"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerToggleBtn: document.getElementById("timerToggleBtn"),
  timerResetBtn: document.getElementById("timerResetBtn"),

  viewDashboard: document.getElementById("viewDashboard"),
  viewQuestions: document.getElementById("viewQuestions"),
  dashGreeting: document.getElementById("dashGreeting"),
  dashSubtitle: document.getElementById("dashSubtitle"),
  dashContinueBtn: document.getElementById("dashContinueBtn"),
  dashMcqDrillBtn: document.getElementById("dashMcqDrillBtn"),
  dashReviseBtn: document.getElementById("dashReviseBtn"),
  masteryRingFg: document.getElementById("masteryRingFg"),
  ringPct: document.getElementById("ringPct"),
  dashSolvedVal: document.getElementById("dashSolvedVal"),
  dashMcqVal: document.getElementById("dashMcqVal"),
  dashMcqSub: document.getElementById("dashMcqSub"),
  dashReviseVal: document.getElementById("dashReviseVal"),
  dashBookmarkVal: document.getElementById("dashBookmarkVal"),
  dashNotesSub: document.getElementById("dashNotesSub"),
  dashChapterGrid: document.getElementById("dashChapterGrid"),
  dashYearGrid: document.getElementById("dashYearGrid"),

  sidebarBackdrop: document.getElementById("sidebarBackdrop"),
  chapterSidebar: document.getElementById("chapterSidebar"),
  closeDrawerBtn: document.getElementById("closeDrawerBtn"),
  chapterSidebarList: document.getElementById("chapterSidebarList"),
  sidebarSolvedBadge: document.getElementById("sidebarSolvedBadge"),

  mobileSearchInput: document.getElementById("mobileSearchInput"),
  mobileFilterToggleBtn: document.getElementById("mobileFilterToggleBtn"),
  filterPanel: document.getElementById("filterPanel"),
  filterChapter: document.getElementById("filterChapter"),
  filterTopic: document.getElementById("filterTopic"),
  filterYear: document.getElementById("filterYear"),
  filterMarks: document.getElementById("filterMarks"),
  filterStatus: document.getElementById("filterStatus"),
  searchInput: document.getElementById("searchInput"),
  backToDashBtn: document.getElementById("backToDashBtn"),
  resetFiltersBtn: document.getElementById("resetFiltersBtn"),
  toggleAllMsBtn: document.getElementById("toggleAllMsBtn"),
  resultsCount: document.getElementById("resultsCount"),
  questionList: document.getElementById("questionList"),
  pagination: document.getElementById("pagination"),

  mbChaptersBtn: document.getElementById("mbChaptersBtn"),
  mbThemeBtn: document.getElementById("mbThemeBtn"),
  mbThemeLabel: document.getElementById("mbThemeLabel"),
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
  let safe = escapeHtml(raw);
  safe = safe
    .replace(/&lt;sup&gt;/gi, "<sup>")
    .replace(/&lt;\/sup&gt;/gi, "</sup>")
    .replace(/&lt;sub&gt;/gi, "<sub>")
    .replace(/&lt;\/sub&gt;/gi, "</sub>")
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  safe = safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
  safe = safe.replace(/\s+<strong>OR<\/strong>\s+|\nOR\n/g, '<div class="or-divider">OR</div>');
  return safe;
}

/**
 * Strictly parses ONLY 1-mark questions (never touches 4-mark Case Studies!):
 *  1) 1-Mark Assertion-Reason questions -> renders CBSE's 4 standard A-R choices
 *  2) 1-Mark Standard MCQs with (A)-(D) -> splits stem + 4 interactive cards
 */
function parseMcq(q) {
  if (Number(q.marks) !== 1) return null;
  const text = q.question_text || "";
  const msMatch = (q.marking_scheme || "").match(/\(([A-D])\)/);
  const correctLetter = msMatch ? msMatch[1] : null;

  if (text.includes("Assertion (A)") && correctLetter) {
    return {
      stem: text.trim(),
      options: CBSE_AR_OPTIONS,
      correctLetter,
      isAR: true
    };
  }

  if (!text.includes("(A)") || !text.includes("(B)") || !text.includes("(C)") || !text.includes("(D)")) return null;
  const idxA = text.indexOf("(A)");
  const idxB = text.indexOf("(B)", idxA + 3);
  const idxC = text.indexOf("(C)", idxB + 3);
  const idxD = text.indexOf("(D)", idxC + 3);
  if (idxA < 0 || idxB <= idxA || idxC <= idxB || idxD <= idxC) return null;

  return {
    stem: text.slice(0, idxA).trim(),
    options: [
      { letter: "A", text: text.slice(idxA + 3, idxB).trim() },
      { letter: "B", text: text.slice(idxB + 3, idxC).trim() },
      { letter: "C", text: text.slice(idxC + 3, idxD).trim() },
      { letter: "D", text: text.slice(idxD + 3).trim() }
    ],
    correctLetter,
    isAR: false
  };
}

/* ==========================================================================
   ANIMATED PHYSICS PARTICLE / FIELD CANVAS (Auth Gate only)
   ========================================================================== */
function startPhysicsCanvas() {
  const canvas = els.physicsBgCanvas;
  if (!canvas || animFrameId) return;
  const ctx = canvas.getContext("2d");

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);
  const mouse = { x: -9999, y: -9999 };

  const count = Math.min(64, Math.floor((w * h) / 20000));
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    r: 1.5 + Math.random() * 2.1,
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

      const dxm = p.x - mouse.x;
      const dym = p.y - mouse.y;
      const distM = Math.hypot(dxm, dym);
      if (distM < 120 && distM > 1) {
        p.x += (dxm / distM) * 0.7;
        p.y += (dym / distM) * 0.7;
      }

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dist = Math.hypot(p.x - q.x, p.y - q.y);
        if (dist < 135) {
          ctx.strokeStyle = `rgba(94, 234, 212, ${(1 - dist / 135) * 0.25})`;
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
   MOBILE DRAWER & VIEW NAVIGATION
   ========================================================================== */
function openMobileDrawer() {
  if (state.activeView !== "questions") switchView("questions");
  els.chapterSidebar.classList.add("open");
  els.sidebarBackdrop.classList.add("open");
}

function closeMobileDrawer() {
  els.chapterSidebar.classList.remove("open");
  els.sidebarBackdrop.classList.remove("open");
}

/* ========================================================================== 
   VIEW NAVIGATION (DASHBOARD <-> QUESTION BANK)
   ========================================================================== */
function switchView(viewName) {
  state.activeView = viewName;
  const isDash = viewName === "dashboard";
  els.viewDashboard.classList.toggle("hidden", !isDash);
  els.viewQuestions.classList.toggle("hidden", isDash);

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });

  if (isDash) {
    renderDashboard();
  } else {
    renderChapterSidebar();
    renderQuestions();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openFilteredQuestions({ chapter = "", year = "", status = "" } = {}) {
  els.filterChapter.value = chapter;
  populateTopicFilter();
  els.filterTopic.value = "";
  els.filterYear.value = year;
  els.filterMarks.value = "";
  els.filterStatus.value = status;
  els.searchInput.value = "";
  applyFilters(true);
  switchView("questions");
}

/* ==========================================================================
   ORGANIZED STUDENT DASHBOARD RENDERING
   ========================================================================== */
function computeSummaryCounts() {
  const vals = Object.values(state.records);
  return {
    solvedCount: vals.filter((r) => r.status === "solved").length,
    reviseCount: vals.filter((r) => r.status === "revise").length,
    bookmarkCount: vals.filter((r) => r.bookmarked).length,
    notesCount: vals.filter((r) => r.note && r.note.trim().length > 0).length,
    mcqAttempted: vals.filter((r) => typeof r.mcqChoice === "string").length,
    mcqCorrect: vals.filter((r) => r.mcqCorrect === true).length
  };
}

function renderDashboard() {
  const total = state.questions.length;
  const { solvedCount, reviseCount, bookmarkCount, notesCount, mcqAttempted, mcqCorrect } = computeSummaryCounts();
  const pct = total ? Math.round((solvedCount / total) * 100) : 0;

  const firstName = (state.user?.displayName || state.user?.email?.split("@")[0] || "Student").split(" ")[0];
  els.dashGreeting.textContent = `Welcome back, ${firstName}!`;
  els.dashSubtitle.textContent =
    solvedCount === 0
      ? "Choose any NCERT chapter below or start with the 123 MCQs and A–R questions to build momentum for your Class XII Physics board exam."
      : `You've mastered ${solvedCount} of ${total} CBSE Physics PYQs (${pct}%). Keep going—focus on high-weightage chapters like Ray Optics, Magnetism, and Semiconductors.`;

  const circumference = 314.16;
  const offset = circumference - (pct / 100) * circumference;
  els.masteryRingFg.style.strokeDashoffset = String(offset);
  els.ringPct.textContent = `${pct}%`;

  els.dashSolvedVal.textContent = `${solvedCount} / ${total}`;
  els.dashReviseVal.textContent = String(reviseCount);
  els.dashBookmarkVal.textContent = String(bookmarkCount);
  els.dashNotesSub.textContent = `${notesCount} personal notes written`;

  if (mcqAttempted > 0) {
    els.dashMcqVal.textContent = `${Math.round((mcqCorrect / mcqAttempted) * 100)}%`;
    els.dashMcqSub.textContent = `${mcqCorrect} correct out of ${mcqAttempted} attempted`;
  } else {
    els.dashMcqVal.textContent = "—";
    els.dashMcqSub.textContent = "123 MCQs & A–R ready";
  }

  const chMap = new Map();
  for (const q of state.questions) {
    if (!chMap.has(q.chapter_no)) {
      chMap.set(q.chapter_no, { no: q.chapter_no, name: q.chapter_name, topics: new Set(), total: 0, solved: 0 });
    }
    const c = chMap.get(q.chapter_no);
    c.total++;
    if (q.topic) c.topics.add(q.topic);
    if (state.records[q.id]?.status === "solved") c.solved++;
  }

  const chapters = [...chMap.values()].sort((a, b) => a.no - b.no);
  els.dashChapterGrid.innerHTML = chapters.map((c) => {
    const chPct = c.total ? Math.round((c.solved / c.total) * 100) : 0;
    const weight = CHAPTER_MARKS_8PAPERS[c.no] || 0;
    const isHigh = weight >= 50;
    return `
      <button type="button" class="ch-card" data-open-ch="${c.no}">
        <div>
          <div class="ch-card-top">
            <span class="ch-num-tag">CH ${String(c.no).padStart(2, "0")}</span>
            <span class="ch-weight-tag ${isHigh ? "high" : ""}">${weight} Marks (4-Yr)${isHigh ? " · High" : ""}</span>
          </div>
          <div class="ch-card-title" style="margin-top:10px;">${escapeHtml(c.name)}</div>
          <div class="ch-card-meta">${c.topics.size} topics · ${c.total} PYQs</div>
        </div>
        <div>
          <div class="ch-card-progress-row"><span>${c.solved} / ${c.total} solved</span><span>${chPct}%</span></div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${chPct}%"></div></div>
        </div>
      </button>`;
  }).join("");

  const paperMap = new Map();
  for (const q of state.questions) {
    const key = `${q.year}|${q.exam_type}`;
    if (!paperMap.has(key)) paperMap.set(key, { year: q.year, exam_type: q.exam_type, set_code: q.set_code, count: 0 });
    paperMap.get(key).count++;
  }
  const papers = [...paperMap.values()].sort((a, b) =>
    b.year !== a.year ? b.year - a.year : a.exam_type.localeCompare(b.exam_type)
  );
  els.dashYearGrid.innerHTML = papers.map((p) => `
    <button type="button" class="paper-chip-card" data-open-year="${p.year}" data-open-search="${escapeHtml(p.exam_type)}">
      <strong>${p.year} ${escapeHtml(p.exam_type)}</strong>
      <span>Set ${escapeHtml(p.set_code)} · ${p.count} entries</span>
    </button>`).join("");
}

/* ========================================================================== 
   AUTH GATE HANDLERS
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
        user = await signUpWithEmail({ name: els.authName.value.trim(), batch: els.authBatch.value.trim(), email, password });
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
   QUESTION BANK RENDERING & INTERACTIONS
   ========================================================================== */
function initTheme() {
  const saved = localStorage.getItem("cbse_phy_theme") || "light";
  applyTheme(saved);
  els.themeToggleBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("cbse_phy_theme", next);
    applyTheme(next);

  });
  document.querySelectorAll("[data-mb-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mbNav === viewName);
  });

  if (isDash) {
    renderDashboard();
  } else {
    renderChapterSidebar();
    renderQuestions();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openFilteredQuestions({ chapter = "", year = "", status = "" } = {}) {
  els.filterChapter.value = chapter;
  populateTopicFilter();
  els.filterTopic.value = "";
  els.filterYear.value = year;
  els.filterMarks.value = "";
  els.filterStatus.value = status;
  els.searchInput.value = "";
  els.mobileSearchInput.value = "";
  applyFilters(true);
  switchView("questions");
}

/* ==========================================================================
   ORGANIZED STUDENT DASHBOARD
   ========================================================================== */
function computeSummaryCounts() {
  const vals = Object.values(state.records);
  return {
    solvedCount: vals.filter((r) => r.status === "solved").length,
    reviseCount: vals.filter((r) => r.status === "revise").length,
    bookmarkCount: vals.filter((r) => r.bookmarked).length,
    notesCount: vals.filter((r) => r.note && r.note.trim().length > 0).length,
    mcqAttempted: vals.filter((r) => typeof r.mcqChoice === "string").length,
    mcqCorrect: vals.filter((r) => r.mcqCorrect === true).length
  };
}

function renderDashboard() {
  const total = state.questions.length;
  const { solvedCount, reviseCount, bookmarkCount, notesCount, mcqAttempted, mcqCorrect } = computeSummaryCounts();
  const pct = total ? Math.round((solvedCount / total) * 100) : 0;

  const firstName = (state.user?.displayName || state.user?.email?.split("@")[0] || "Student").split(" ")[0];
  els.dashGreeting.textContent = `Welcome back, ${firstName}!`;
  els.dashSubtitle.textContent =
    solvedCount === 0
      ? "Choose any NCERT chapter below or start with 123 interactive MCQs & Assertion-Reason questions to build momentum."
      : `You've mastered ${solvedCount} of ${total} CBSE Physics PYQs (${pct}%). Focus on high-weightage chapters like Ray Optics, Magnetism, and Semiconductors.`;

  const circumference = 314.16;
  els.masteryRingFg.style.strokeDashoffset = String(circumference - (pct / 100) * circumference);
  els.ringPct.textContent = `${pct}%`;

  els.dashSolvedVal.textContent = `${solvedCount} / ${total}`;
  els.dashReviseVal.textContent = String(reviseCount);
  els.dashBookmarkVal.textContent = String(bookmarkCount);
  els.dashNotesSub.textContent = `${notesCount} personal notes`;

  if (mcqAttempted > 0) {
    els.dashMcqVal.textContent = `${Math.round((mcqCorrect / mcqAttempted) * 100)}%`;
    els.dashMcqSub.textContent = `${mcqCorrect} / ${mcqAttempted} correct`;
  } else {
    els.dashMcqVal.textContent = "—";
    els.dashMcqSub.textContent = "123 MCQs & A–R ready";
  }

  const chMap = new Map();
  for (const q of state.questions) {
    if (!chMap.has(q.chapter_no)) {
      chMap.set(q.chapter_no, { no: q.chapter_no, name: q.chapter_name, topics: new Set(), total: 0, solved: 0 });
    }
    const c = chMap.get(q.chapter_no);
    c.total++;
    if (q.topic) c.topics.add(q.topic);
    if (state.records[q.id]?.status === "solved") c.solved++;
  }

  const chapters = [...chMap.values()].sort((a, b) => a.no - b.no);
  els.dashChapterGrid.innerHTML = chapters
    .map((c) => {
      const chPct = c.total ? Math.round((c.solved / c.total) * 100) : 0;
      const weight = CHAPTER_MARKS_8PAPERS[c.no] || 0;
      const isHigh = weight >= 50;
      return `
        <button type="button" class="ch-card" data-open-ch="${c.no}">
          <div>
            <div class="ch-card-top">
              <span class="ch-num-tag">CH ${String(c.no).padStart(2, "0")}</span>
              <span class="ch-weight-tag ${isHigh ? "high" : ""}">${weight}M (4-Yr)${isHigh ? " · High" : ""}</span>
            </div>
            <div class="ch-card-title" style="margin-top:9px;">${escapeHtml(c.name)}</div>
            <div class="ch-card-meta">${c.topics.size} topics · ${c.total} PYQs</div>
          </div>
          <div>
            <div class="ch-card-progress-row">
              <span>${c.solved} / ${c.total} solved</span>
              <span>${chPct}%</span>
            </div>
            <div class="progress-bar-wrap"><div class="progress-bar-fill" style="width:${chPct}%"></div></div>
          </div>
        </button>
      `;
    })
    .join("");

  const paperMap = new Map();
  for (const q of state.questions) {
    const key = `${q.year}|${q.exam_type}`;
    if (!paperMap.has(key)) paperMap.set(key, { year: q.year, exam_type: q.exam_type, set_code: q.set_code, count: 0 });
    paperMap.get(key).count++;
  }
  const papers = [...paperMap.values()].sort((a, b) =>
    b.year !== a.year ? b.year - a.year : a.exam_type.localeCompare(b.exam_type)
  );
  els.dashYearGrid.innerHTML = papers
    .map(
      (p) => `
      <button type="button" class="paper-chip-card" data-open-year="${p.year}" data-open-search="${escapeHtml(p.exam_type)}">
        <strong>${p.year} ${escapeHtml(p.exam_type)}</strong>
        <span>Set ${escapeHtml(p.set_code)} · ${p.count} Qs</span>
      </button>
    `
    )
    .join("");
}

/* ==========================================================================
   AUTH GATE HANDLERS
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
   THEME, TIMER, TOPBAR & SIDEBAR
   ========================================================================== */
function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("cbse_phy_theme", next);
  applyTheme(next);
}

function initTheme() {
  applyTheme(localStorage.getItem("cbse_phy_theme") || "light");
  els.themeToggleBtn.addEventListener("click", toggleTheme);
  els.mbThemeBtn.addEventListener("click", toggleTheme);
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    els.themeToggleBtn.textContent = "Light Mode";
    els.mbThemeLabel.textContent = "Light";
  } else {
    document.documentElement.removeAttribute("data-theme");
    els.themeToggleBtn.textContent = "Dark Mode";
    els.mbThemeLabel.textContent = "Dark";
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

function getMarksBadgeClass(marks) {
  if (marks === 5) return "badge-teal";
  if (marks === 4) return "badge-amber";
  if (marks === 3) return "badge-purple";
  return "badge-blue";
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
        <p>Try clearing the search box or resetting filters.</p>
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
      const marksClass = `marks-${q.marks || 1}`;

      const mcq = parseMcq(q);
      let bodyHtml = "";

      if (mcq) {
        const chosen = rec.mcqChoice || null;
        const feedbackHtml = chosen
          ? chosen === mcq.correctLetter
            ? `<div class="mcq-feedback correct">&#10003; Correct! Official CBSE Answer: (${mcq.correctLetter})</div>`
            : `<div class="mcq-feedback wrong">&#10007; You selected (${chosen}). Official CBSE Answer: (${mcq.correctLetter || "See Marking Scheme"})</div>`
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
          <div class="mcq-grid ${mcq.isAR ? "ar-stack" : ""}">${optsHtml}</div>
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
            <span class="zoom-hint">Tap to zoom · 300 DPI</span>
            <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(q.diagram_caption || "Physics diagram")}" loading="lazy" data-zoom="${escapeHtml(imgUrl)}" />
            ${q.diagram_caption ? `<figcaption>${formatRichText(q.diagram_caption)}</figcaption>` : ""}
          </figure>
        `
        : "";

      const driveResourceHtml = q.drive_resource_url
        ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(getDrivePreviewUrl(q.drive_resource_url))}" target="_blank" rel="noopener">Drive PDF</a>`
        : "";

      const noteVal = rec.note || "";
      const msHiddenClass = allMsVisible ? "" : "hidden";

      return `
        <article class="q-card ${marksClass} ${statusClass}" data-qid="${escapeHtml(q.id)}">
          <div class="q-card-accent"></div>

          <div class="q-card-body">
            <div class="q-header">
              <div class="q-badges">
                <span class="badge badge-navy">${escapeHtml(q.year)} ${escapeHtml(q.exam_type)}</span>
                <span class="badge badge-gray badge-mono">Set ${escapeHtml(q.set_code)} · Q${escapeHtml(q.q_no)}${escapeHtml(q.q_sub || "")}</span>
                <span class="badge ${getMarksBadgeClass(q.marks)}">${escapeHtml(q.marks_label || q.marks + "M")}</span>
                ${q.is_cross_chapter_or ? `<span class="badge badge-amber">Cross-Chapter OR</span>` : ""}
              </div>

              <div class="q-header-tools">
                <span class="badge badge-gray">${escapeHtml(q.ms_source_type || "Official CBSE MS")}</span>
                <button type="button" class="icon-pill-btn" data-action="copy-q" data-qid="${escapeHtml(q.id)}" title="Copy question text">Copy</button>
                <button type="button" class="icon-pill-btn ${rec.bookmarked ? "active" : ""}" data-action="toggle-bookmark" data-qid="${escapeHtml(q.id)}">
                  ${rec.bookmarked ? "&#9733; Saved" : "&#9734; Save"}
                </button>
              </div>
            </div>

            <div class="q-breadcrumb">
              <span>Ch ${escapeHtml(q.chapter_no)}: ${escapeHtml(q.chapter_name)}</span>
              <span>&rsaquo;</span>
              <strong>${escapeHtml(q.topic)}</strong>
            </div>

            ${bodyHtml}
            ${diagramHtml}

            <div class="ms-box ${msHiddenClass}" id="ms-${escapeHtml(q.id)}">
              <div class="ms-title">
                <span>CBSE Marking Scheme &amp; Step-Wise Solution</span>
                <span>${escapeHtml(q.marks_label || q.marks + "M")}</span>
              </div>
              <div class="ms-content">${formatRichText(q.marking_scheme)}</div>
            </div>
          </div>

          <div class="q-card-footer">
            <div class="q-action-group">
              <button class="btn btn-primary btn-sm" data-action="toggle-ms" data-qid="${escapeHtml(q.id)}">
                ${allMsVisible ? "Hide Solution" : "View Marking Scheme"}
              </button>
              <button class="btn btn-secondary btn-sm" data-action="toggle-note" data-qid="${escapeHtml(q.id)}">
                ${noteVal ? "Edit Note" : "Add Study Note"}
              </button>
              ${driveResourceHtml}
            </div>

            <div class="segmented-status" role="group" aria-label="Question mastery status">
              <button type="button" class="seg-btn ${rec.status === "solved" ? "active-solved" : ""}" data-action="set-status" data-status="solved" data-qid="${escapeHtml(q.id)}">&#10003; Solved</button>
              <button type="button" class="seg-btn ${rec.status === "revise" ? "active-revise" : ""}" data-action="set-status" data-status="revise" data-qid="${escapeHtml(q.id)}">&#8635; Revise</button>
            </div>
          </div>

          <div class="note-box ${noteVal ? "" : "hidden"}" id="note-box-${escapeHtml(q.id)}">
            <textarea id="note-input-${escapeHtml(q.id)}" placeholder="Write your formula reminder, mistake log, or revision note...">${escapeHtml(noteVal)}</textarea>
            <div class="note-box-footer">
              <span>Synced to your personal student record</span>
              <button class="btn btn-primary btn-sm" data-action="save-note" data-qid="${escapeHtml(q.id)}">Save Note</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  if (totalPages > 1) {
    els.pagination.innerHTML = `
      <button class="btn btn-secondary btn-sm" id="prevPageBtn" ${state.page <= 1 ? "disabled" : ""}>&larr; Prev</button>
      <span class="results-count">Page ${state.page} / ${totalPages}</span>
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
      btn.textContent = hidden ? "View Marking Scheme" : "Hide Solution";
    }
    return;
  }
  if (action === "toggle-note") {
    const box = document.getElementById(`note-box-${qid}`);
    if (box) box.classList.toggle("hidden");
    return;
  }
  if (action === "copy-q") {
    const q = state.questions.find((item) => item.id === qid);
    if (q) {
      const plain = `[${q.year} ${q.exam_type} Q${q.q_no} · ${q.marks_label}] ${(q.question_text || "").replace(/<\/?(sup|sub)>/gi, "")}`;
      navigator.clipboard?.writeText(plain);
      showToast("Question copied to clipboard!");
    }
    return;
  }

  const current = state.records[qid] || {};

  if (action === "pick-mcq") {
    const choice = btn.getAttribute("data-choice");
    const correct = btn.getAttribute("data-correct");
    const isCorrect = correct ? choice === correct : false;
    const nextStatus = isCorrect ? "solved" : current.status || "revise";
    state.records[qid] = { ...current, mcqChoice: choice, mcqCorrect: isCorrect, status: nextStatus };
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
    renderChapterSidebar();
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, { status: nextStatus }, computeSummaryCounts());
    showToast(nextStatus ? `Marked as ${nextStatus}` : "Status cleared");
  } else if (action === "toggle-bookmark") {
    const nextBm = !current.bookmarked;
    state.records[qid] = { ...current, bookmarked: nextBm };
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, { bookmarked: nextBm }, computeSummaryCounts());
    showToast(nextBm ? "Question saved to bookmarks" : "Bookmark removed");
  } else if (action === "save-note") {
    const input = document.getElementById(`note-input-${qid}`);
    const noteText = input ? input.value.trim() : "";
    state.records[qid] = { ...current, note: noteText };
    await saveUserRecord(state.user.uid, qid, { note: noteText }, computeSummaryCounts());
    showToast("Personal study note saved!");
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
    applyFilters(true);
    // Land directly on the organized Student Dashboard after signing in!
    switchView("dashboard");
  } catch (err) {
    showToast("Failed to load questions: " + err.message);
  }
}

async function init() {
  if (!USE_FIREBASE) els.modeBanner.classList.remove("hidden");
  initTheme();
  initTimer();
  setupAuthHandlers();
  startPhysicsCanvas();

  // Desktop & Mobile view navigation
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-mb-nav]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeMobileDrawer();
      switchView(btn.dataset.mbNav);
    });
  });

  els.brandHomeBtn.addEventListener("click", () => switchView("dashboard"));
  els.backToDashBtn.addEventListener("click", () => switchView("dashboard"));

  // Mobile slide-over drawer & filter toggle
  els.mbChaptersBtn.addEventListener("click", openMobileDrawer);
  els.closeDrawerBtn.addEventListener("click", closeMobileDrawer);
  els.sidebarBackdrop.addEventListener("click", closeMobileDrawer);
  els.mobileFilterToggleBtn.addEventListener("click", () => {
    const isOpen = els.filterPanel.classList.toggle("mobile-open");
    els.mobileFilterToggleBtn.textContent = isOpen ? "Hide Filters" : "Filters";
  });
  els.mobileSearchInput.addEventListener("input", () => {
    els.searchInput.value = els.mobileSearchInput.value;
    applyFilters(true);
  });
  // Dashboard quick-launch actions
  els.dashContinueBtn.addEventListener("click", () => openFilteredQuestions({ status: "unattempted" }));
  els.dashMcqDrillBtn.addEventListener("click", () => openFilteredQuestions({ status: "mcq_only" }));
  els.dashReviseBtn.addEventListener("click", () => openFilteredQuestions({ status: "revise" }));

  document.querySelectorAll("[data-quick-filter]").forEach((card) => {
    card.addEventListener("click", () => openFilteredQuestions({ status: card.dataset.quickFilter }));
  });

  els.dashChapterGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-ch]");
    if (!card) return;
    openFilteredQuestions({ chapter: card.getAttribute("data-open-ch") });
  });

  els.dashYearGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-open-year]");
    if (!card) return;
    els.filterChapter.value = "";
    populateTopicFilter();
    els.filterYear.value = card.getAttribute("data-open-year");
    els.filterMarks.value = "";
    els.filterStatus.value = "";
    const srch = card.getAttribute("data-open-search") || "";
    els.searchInput.value = srch;
    els.mobileSearchInput.value = srch;
    applyFilters(true);
    switchView("questions");
  });

  // Question Bank listeners
  els.questionList.addEventListener("click", handleCardClick);
  els.lightbox.addEventListener("click", () => els.lightbox.classList.add("hidden"));
  els.printSheetBtn.addEventListener("click", () => {
    if (state.activeView === "dashboard") switchView("questions");
    setTimeout(() => window.print(), 150);
  });

  els.chapterSidebarList.addEventListener("click", (e) => {
    const item = e.target.closest("[data-select-ch]");
    if (!item) return;
    els.filterChapter.value = item.getAttribute("data-select-ch");
    populateTopicFilter();
    applyFilters(true);
    closeMobileDrawer();
  });

  els.filterChapter.addEventListener("change", () => {
    populateTopicFilter();
    applyFilters(true);
  });
  els.filterTopic.addEventListener("change", () => applyFilters(true));
  els.filterYear.addEventListener("change", () => applyFilters(true));
  els.filterMarks.addEventListener("change", () => applyFilters(true));
  els.filterStatus.addEventListener("change", () => applyFilters(true));
  els.searchInput.addEventListener("input", () => {
    els.mobileSearchInput.value = els.searchInput.value;
    applyFilters(true);
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    els.filterChapter.value = "";
    populateTopicFilter();
    els.filterTopic.value = "";
    els.filterYear.value = "";
    els.filterMarks.value = "";
    els.filterStatus.value = "";
    els.searchInput.value = "";
    els.mobileSearchInput.value = "";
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
