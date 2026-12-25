import * as fbService from "./firebase-service.js?v=5.0";
import { getDriveDirectImageUrl, getDrivePreviewUrl } from "./drive-utils.js?v=5.0";
import { CHAPTER_FORMULAS, TOP_DERIVATIONS, PRACTICAL_VIVA, getQuestionHint } from "./physics-vault.js?v=5.0";
import { mountMiniLab, getRelatedLab } from "./mini-labs.js?v=5.0";
import { createMockTestController } from "./mock-test.js?v=5.0";

const {
  USE_FIREBASE,
  subscribeAuth,
  signInWithGoogle,
  signOutUser,
  isAdminUser,
  fetchAllQuestions,
  fetchUserRecords,
  saveUserRecord,
  fetchLeaderboard
} = fbService;

const PAGE_SIZE = 20;
const STREAK_KEY = "cbse_phy_streak_v5";

const CHAPTER_MARKS_8PAPERS = {
  1: 33, 2: 47, 3: 53, 4: 61, 5: 7, 6: 30, 7: 37,
  8: 27, 9: 83, 10: 34, 11: 46, 12: 28, 13: 22, 14: 52
};

const ERROR_TAGS = [
  "Concept Gap",
  "Formula Forgotten",
  "Sign Convention",
  "Calculation Slip",
  "Diagram / Graph"
];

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
  questionsLoaded: false,
  worksheetMode: false,
  worksheetSelected: new Set(),
  activeAssignment: null,
  vaultTab: "formulas",
  vaultSearch: "",
  activeLabId: "prism",
  deferredPrompt: null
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
  installPwaBtn: document.getElementById("installPwaBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  printSheetBtn: document.getElementById("printSheetBtn"),
  timerDisplay: document.getElementById("timerDisplay"),
  timerToggleBtn: document.getElementById("timerToggleBtn"),
  timerResetBtn: document.getElementById("timerResetBtn"),

  viewDashboard: document.getElementById("viewDashboard"),
  viewQuestions: document.getElementById("viewQuestions"),
  viewMockTest: document.getElementById("viewMockTest"),
  viewLabs: document.getElementById("viewLabs"),
  viewVault: document.getElementById("viewVault"),
  mockTestRoot: document.getElementById("mockTestRoot"),
  miniLabsRoot: document.getElementById("miniLabsRoot"),
  vaultRoot: document.getElementById("vaultRoot"),

  dashGreeting: document.getElementById("dashGreeting"),
  dashSubtitle: document.getElementById("dashSubtitle"),
  dashContinueBtn: document.getElementById("dashContinueBtn"),
  dashMockBtn: document.getElementById("dashMockBtn"),
  dashMcqDrillBtn: document.getElementById("dashMcqDrillBtn"),
  dashReviseBtn: document.getElementById("dashReviseBtn"),
  masteryRingFg: document.getElementById("masteryRingFg"),
  ringPct: document.getElementById("ringPct"),
  dashSolvedVal: document.getElementById("dashSolvedVal"),
  dashMcqVal: document.getElementById("dashMcqVal"),
  dashMcqSub: document.getElementById("dashMcqSub"),
  dashPredictedVal: document.getElementById("dashPredictedVal"),
  dashPredictedSub: document.getElementById("dashPredictedSub"),
  dashStreakVal: document.getElementById("dashStreakVal"),
  dashStreakSub: document.getElementById("dashStreakSub"),
  dashDueVal: document.getElementById("dashDueVal"),
  dashDueSub: document.getElementById("dashDueSub"),
  dashBookmarkVal: document.getElementById("dashBookmarkVal"),
  dashNotesSub: document.getElementById("dashNotesSub"),
  dashErrorTagsGrid: document.getElementById("dashErrorTagsGrid"),
  dashLeaderboardList: document.getElementById("dashLeaderboardList"),
  dashChapterGrid: document.getElementById("dashChapterGrid"),
  dashYearGrid: document.getElementById("dashYearGrid"),

  assignmentBanner: document.getElementById("assignmentBanner"),
  assignmentTitle: document.getElementById("assignmentTitle"),
  assignmentMeta: document.getElementById("assignmentMeta"),
  exitAssignmentBtn: document.getElementById("exitAssignmentBtn"),

  sidebarBackdrop: document.getElementById("sidebarBackdrop"),
  chapterSidebar: document.getElementById("chapterSidebar"),
  closeDrawerBtn: document.getElementById("closeDrawerBtn"),
  chapterSidebarList: document.getElementById("chapterSidebarList"),
  sidebarSolvedBadge: document.getElementById("sidebarSolvedBadge"),

  mobileSearchInput: document.getElementById("mobileSearchInput"),
  mbChaptersBtn: document.getElementById("mbChaptersBtn"),
  mobileFilterToggleBtn: document.getElementById("mobileFilterToggleBtn"),
  filterPanel: document.getElementById("filterPanel"),
  filterChapter: document.getElementById("filterChapter"),
  filterTopic: document.getElementById("filterTopic"),
  filterYear: document.getElementById("filterYear"),
  filterMarks: document.getElementById("filterMarks"),
  filterStatus: document.getElementById("filterStatus"),
  searchInput: document.getElementById("searchInput"),
  backToDashBtn: document.getElementById("backToDashBtn"),
  worksheetModeBtn: document.getElementById("worksheetModeBtn"),
  worksheetBar: document.getElementById("worksheetBar"),
  wsCountLabel: document.getElementById("wsCountLabel"),
  wsPrintQsBtn: document.getElementById("wsPrintQsBtn"),
  wsPrintAllBtn: document.getElementById("wsPrintAllBtn"),
  wsClearBtn: document.getElementById("wsClearBtn"),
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
let mockController = null;

function showToast(msg) {
  if (!els.toast) return;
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
  safe = safe.replace(/\s+<strong>OR<\/strong>\s+|\nOR\n/g, '<div class="or-nexus"><span>OR</span></div>');
  return safe;
}

function extractYouTubeId(url) {
  if (!url) return null;
  const m = String(url).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

/* ==========================================================================
   DAILY STUDY STREAK & SPACED REPETITION HELPERS
   ========================================================================== */
function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function updateAndGetStreak(recordActivity = false) {
  const today = getTodayKey();
  let data = { days: 1, lastDate: today };
  try {
    const saved = JSON.parse(localStorage.getItem(STREAK_KEY) || "null");
    if (saved && saved.lastDate) {
      const diffMs = new Date(today).getTime() - new Date(saved.lastDate).getTime();
      const diffDays = Math.round(diffMs / 86400000);
      if (diffDays === 0) {
        data = saved;
      } else if (diffDays === 1) {
        data = { days: recordActivity ? saved.days + 1 : saved.days, lastDate: recordActivity ? today : saved.lastDate };
      } else {
        data = { days: 1, lastDate: today };
      }
    }
  } catch {
    data = { days: 1, lastDate: today };
  }
  if (recordActivity) {
    data.lastDate = today;
    localStorage.setItem(STREAK_KEY, JSON.stringify(data));
  }
  return data.days || 1;
}

function isDueForReview(rec) {
  if (!rec) return false;
  if (rec.status === "revise") {
    if (!rec.nextReviewAt) return true;
    return new Date(rec.nextReviewAt).getTime() <= Date.now();
  }
  return false;
}

function computeNextReviewPatch(current, nextStatus) {
  if (nextStatus === "revise") {
    const prevStage = Number(current.reviewStage) || 0;
    const intervals = [2, 7, 15];
    const days = intervals[Math.min(prevStage, intervals.length - 1)];
    const nextDate = new Date(Date.now() + days * 86400000).toISOString();
    return { reviewStage: Math.min(prevStage + 1, 2), nextReviewAt: nextDate };
  }
  if (nextStatus === "solved") {
    return { nextReviewAt: null };
  }
  return {};
}

/* ==========================================================================
   FUTURISTIC STRUCTURED PARSERS: MCQ, ASSERTION-REASON, OR-CHOICE, SUB-PARTS
   (Preserves 100% of v4.1 parser fixes + adds interactive 4M Case Study MCQs)
   ========================================================================== */
function parseMcq(q) {
  if (Number(q.marks) !== 1) return null;
  const text = q.question_text || "";
  const msMatch = (q.marking_scheme || "").match(/\(([A-D])\)/);
  const correctLetter = msMatch ? msMatch[1] : null;

  if (text.includes("Assertion (A)") && correctLetter) {
    return { stem: text.trim(), options: CBSE_AR_OPTIONS, correctLetter, isAR: true };
  }

  if (text.includes("(A)") && text.includes("(B)") && text.includes("(C)") && text.includes("(D)")) {
    const idxA = text.indexOf("(A)");
    const idxB = text.indexOf("(B)", idxA + 3);
    const idxC = text.indexOf("(C)", idxB + 3);
    const idxD = text.indexOf("(D)", idxC + 3);
    if (idxA >= 0 && idxB > idxA && idxC > idxB && idxD > idxC) {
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
  }
  return null;
}

function parseARStatements(stem) {
  const m = stem.match(/^(.*?)\**Assertion\s*\(A\)\s*:\**\s*(.+?)\s*\**Reason\s*\(R\)\s*:\**\s*(.+)$/is);
  if (!m) return null;
  return {
    intro: m[1].trim(),
    assertion: m[2].trim(),
    reason: m[3].trim()
  };
}

function parseCaseStudyAnswers(msText) {
  const map = {};
  if (!msText) return map;
  const clean = String(msText).replace(/\*\*/g, "");
  // Matches patterns like (i) (B), (ii) (C), (iv)(a) (C), (iv)(b) (B)
  const re = /\((i|ii|iii|iv|v)\)(?:\s*\(([a-b])\))?\s*[:\-–]?\s*\(([A-D])\)/gi;
  let m;
  while ((m = re.exec(clean)) !== null) {
    const key = m[2] ? `${m[1].toLowerCase()}-${m[2].toLowerCase()}` : m[1].toLowerCase();
    map[key] = m[3].toUpperCase();
  }
  return map;
}

function normalizeJoinedSubLabels(raw) {
  let s = String(raw ?? "");
  s = s.replace(/\*\*OR\s*\(([a-z0-9ivx]+)\)\(([a-z0-9ivx]+)\)\*\*/gi, "**OR ($1)** ($2)");
  s = s.replace(/\*\*\(([a-z0-9ivx]+)\)\(([a-z0-9ivx]+)\)\*\*/gi, "**($1)** **($2)**");
  s = s.replace(/\(([a-z0-9ivx]+)\)\(([a-z0-9ivx]+)\)/gi, "($1) ($2)");
  return s;
}

function formatInlineMiniOptions(segment, caseCtx = null) {
  const text = segment.trim();
  if (text.includes("(A)") && text.includes("(B)") && text.includes("(C)") && text.includes("(D)")) {
    const idxA = text.indexOf("(A)");
    const idxB = text.indexOf("(B)", idxA + 3);
    const idxC = text.indexOf("(C)", idxB + 3);
    const idxD = text.indexOf("(D)", idxC + 3);
    if (idxA >= 0 && idxB > idxA && idxC > idxB && idxD > idxC) {
      const stem = text.slice(0, idxA).trim();
      const opts = [
        { letter: "A", val: text.slice(idxA + 3, idxB).trim() },
        { letter: "B", val: text.slice(idxB + 3, idxC).trim() },
        { letter: "C", val: text.slice(idxC + 3, idxD).trim() },
        { letter: "D", val: text.slice(idxD + 3).trim() }
      ];

      if (caseCtx && caseCtx.qid && caseCtx.subKey) {
        const chosen = caseCtx.rec?.caseAnswers?.[caseCtx.subKey] || null;
        const correct = caseCtx.ansMap?.[caseCtx.subKey] || "";
        return `
          <div class="subpart-stem">${formatRichText(stem)}</div>
          <div class="mini-opt-grid">
            ${opts
              .map((o) => {
                let stateCls = "";
                if (chosen) {
                  if (correct && o.letter === correct) stateCls = "mini-correct";
                  else if (o.letter === chosen && (!correct || chosen !== correct)) stateCls = correct ? "mini-wrong" : "mini-selected";
                  else stateCls = "mini-dim";
                }
                return `
                  <button type="button" class="mini-opt-chip mini-opt-interactive ${stateCls}" data-action="pick-case-mcq" data-qid="${escapeHtml(caseCtx.qid)}" data-subkey="${escapeHtml(caseCtx.subKey)}" data-choice="${o.letter}" data-correct="${escapeHtml(correct)}">
                    <span class="mini-opt-key">${o.letter}</span>
                    <span>${formatRichText(o.val)}</span>
                  </button>
                `;
              })
              .join("")}
          </div>
          ${
            chosen && correct
              ? `<div class="mini-case-fb ${chosen === correct ? "ok" : "bad"}">${
                  chosen === correct
                    ? `&#10003; Correct! Official CBSE key: (${correct})`
                    : `&#10007; You picked (${chosen}) · Official CBSE key: (${correct})`
                }</div>`
              : ""
          }
        `;
      }

      return `
        <div class="subpart-stem">${formatRichText(stem)}</div>
        <div class="mini-opt-grid">
          ${opts
            .map(
              (o) => `
            <div class="mini-opt-chip">
              <span class="mini-opt-key">${o.letter}</span>
              <span>${formatRichText(o.val)}</span>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }
  return `<div class="subpart-stem">${formatRichText(text)}</div>`;
}

function renderSubpartContentWithOr(segment, caseCtx = null) {
  const text = segment.trim();
  const subOrRe = /\s+\*\*OR(?:\s*\(([a-z0-9ivx]+)\))?\*\*\s+/i;
  const m = text.match(subOrRe);
  if (m && m.index > 8 && text.length - (m.index + m[0].length) > 8) {
    let left = text.slice(0, m.index).trim();
    let right = text.slice(m.index + m[0].length).trim();

    const leftTagMatch = left.match(/^\*{0,2}\(([a-z])\)\*{0,2}\s+/i);
    const rightTagMatch = right.match(/^\*{0,2}\(([a-z])\)\*{0,2}\s+/i);
    const leftSub = leftTagMatch ? leftTagMatch[1].toLowerCase() : "a";
    const rightSub = rightTagMatch ? rightTagMatch[1].toLowerCase() : "b";
    const leftLabel = leftTagMatch ? `Option (${leftTagMatch[1]})` : "Option 1";
    const rightLabel = rightTagMatch ? `Option (${rightTagMatch[1]})` : "Option 2";
    if (leftTagMatch) left = left.slice(leftTagMatch[0].length).trim();
    if (rightTagMatch) right = right.slice(rightTagMatch[0].length).trim();

    const leftCtx = caseCtx ? { ...caseCtx, subKey: `${caseCtx.subKey}-${leftSub}` } : null;
    const rightCtx = caseCtx ? { ...caseCtx, subKey: `${caseCtx.subKey}-${rightSub}` } : null;

    return `
      <div class="subpart-or-wrap">
        <div class="subpart-or-branch branch-1">
          <span class="subpart-or-tag tag-1">${escapeHtml(leftLabel)}</span>
          ${formatInlineMiniOptions(left, leftCtx)}
        </div>
        <div class="subpart-or-divider" aria-hidden="true"><span>OR</span></div>
        <div class="subpart-or-branch branch-2">
          <span class="subpart-or-tag tag-2">${escapeHtml(rightLabel)}</span>
          ${formatInlineMiniOptions(right, rightCtx)}
        </div>
      </div>
    `;
  }
  return formatInlineMiniOptions(text, caseCtx);
}

function splitBySequentialLabels(text, labels) {
  const found = [];
  let cursor = 0;
  for (const lbl of labels) {
    const escaped = lbl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const re = new RegExp(`(?:^|[\\s:;,.\\-])\\*{0,2}\\(${escaped}\\)\\*{0,2}(?=[\\s(])`, "g");
    re.lastIndex = cursor;
    let m;
    let picked = null;
    while ((m = re.exec(text)) !== null) {
      const before = text.slice(Math.max(0, m.index - 8), m.index + 1);
      if (/\*\*OR\s*$/i.test(before)) continue;
      picked = m;
      break;
    }
    if (!picked) break;
    const tokenStart = picked.index + (picked[0].startsWith("(") || picked[0].startsWith("*") ? 0 : 1);
    const tokenEnd = picked.index + picked[0].length;
    found.push({ label: lbl, start: tokenStart, end: tokenEnd });
    cursor = tokenEnd;
  }
  if (found.length < 2) return null;

  const intro = text.slice(0, found[0].start).trim();
  const items = found.map((entry, idx) => {
    const nextStart = idx + 1 < found.length ? found[idx + 1].start : text.length;
    return {
      label: entry.label,
      content: text.slice(entry.end, nextStart).trim()
    };
  });
  return { intro, items };
}

function renderRomanSubparts(text, caseMeta = null) {
  const split = splitBySequentialLabels(text, ["i", "ii", "iii", "iv", "v"]);
  if (!split) return renderSubpartContentWithOr(text, caseMeta);
  return `
    ${split.intro ? `<div class="q-sub-intro">${formatRichText(split.intro)}</div>` : ""}
    <div class="subpart-stack level-roman">
      ${split.items
        .map((item, idx) => {
          const ctx = caseMeta ? { ...caseMeta, subKey: item.label.toLowerCase() } : null;
          return `
        <div class="subpart-card subpart-roman" style="--sp-i:${idx}">
          <span class="subpart-badge roman">${escapeHtml(item.label)}</span>
          <div class="subpart-content">${renderSubpartContentWithOr(item.content, ctx)}</div>
        </div>
      `;
        })
        .join("")}
    </div>
  `;
}

function renderSubpartsBlock(rawText, isCaseStudy = false, caseMeta = null) {
  let text = normalizeJoinedSubLabels(rawText).trim();
  let caseHeaderHtml = "";

  const csMatch = text.match(/^Case\s+Study\s*\(([^)]+)\)\s*:\s*(.*)$/is);
  if (csMatch) {
    caseHeaderHtml = `
      <div class="case-study-banner">
        <span class="case-study-pill">CASE STUDY</span>
        <span class="case-study-title">${formatRichText(csMatch[1].trim())}</span>
      </div>
    `;
    text = csMatch[2].trim();
    isCaseStudy = true;
  }

  if (isCaseStudy) {
    const romanFirst = splitBySequentialLabels(text, ["i", "ii", "iii", "iv", "v"]);
    if (romanFirst) {
      return `
        ${caseHeaderHtml}
        ${romanFirst.intro ? `<div class="q-text q-intro-text">${formatRichText(romanFirst.intro)}</div>` : ""}
        <div class="subpart-stack level-roman">
          ${romanFirst.items
            .map((item, idx) => {
              const ctx = caseMeta ? { ...caseMeta, subKey: item.label.toLowerCase() } : null;
              return `
            <div class="subpart-card subpart-roman" style="--sp-i:${idx}">
              <span class="subpart-badge roman">${escapeHtml(item.label)}</span>
              <div class="subpart-content">${renderSubpartContentWithOr(item.content, ctx)}</div>
            </div>
          `;
            })
            .join("")}
        </div>
      `;
    }
  }

  const strippedLeading = text.replace(/^\*{0,2}\([a-b]\)\*{0,2}\s+(?=\*{0,2}\(i\))/i, "");
  if (strippedLeading !== text) {
    const romanSplit = splitBySequentialLabels(strippedLeading, ["i", "ii", "iii", "iv", "v"]);
    if (romanSplit) {
      return `
        ${caseHeaderHtml}
        ${romanSplit.intro ? `<div class="q-text q-intro-text">${formatRichText(romanSplit.intro)}</div>` : ""}
        <div class="subpart-stack level-roman">
          ${romanSplit.items
            .map(
              (item, idx) => `
            <div class="subpart-card subpart-roman" style="--sp-i:${idx}">
              <span class="subpart-badge roman">${escapeHtml(item.label)}</span>
              <div class="subpart-content">${renderSubpartContentWithOr(item.content, null)}</div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
    }
  }

  const alphaSplit = splitBySequentialLabels(text, ["a", "b", "c", "d"]);
  if (alphaSplit) {
    return `
      ${caseHeaderHtml}
      ${alphaSplit.intro ? `<div class="q-text q-intro-text">${formatRichText(alphaSplit.intro)}</div>` : ""}
      <div class="subpart-stack level-alpha">
        ${alphaSplit.items
          .map(
            (item, idx) => `
          <div class="subpart-card subpart-alpha" style="--sp-i:${idx}">
            <span class="subpart-badge alpha">${escapeHtml(item.label)}</span>
            <div class="subpart-content">${renderRomanSubparts(item.content, null)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  const romanSplit = splitBySequentialLabels(text, ["i", "ii", "iii", "iv", "v"]);
  if (romanSplit) {
    return `
      ${caseHeaderHtml}
      ${romanSplit.intro ? `<div class="q-text q-intro-text">${formatRichText(romanSplit.intro)}</div>` : ""}
      <div class="subpart-stack level-roman">
        ${romanSplit.items
          .map(
            (item, idx) => `
          <div class="subpart-card subpart-roman" style="--sp-i:${idx}">
            <span class="subpart-badge roman">${escapeHtml(item.label)}</span>
            <div class="subpart-content">${renderSubpartContentWithOr(item.content, null)}</div>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  return `${caseHeaderHtml}<div class="q-text">${formatRichText(text)}</div>`;
}

function renderStructuredQuestion(q, rec) {
  let text = normalizeJoinedSubLabels(q.question_text || "").trim();

  let crossNoteHtml = "";
  const crossMatch = text.match(/\s*\*\((Internal OR[^)]+)\)\*\s*$/i);
  if (crossMatch) {
    crossNoteHtml = `
      <div class="cross-or-callout">
        <span class="cross-or-dot"></span>
        <span>${formatRichText(crossMatch[1].trim())}</span>
      </div>
    `;
    text = text.slice(0, crossMatch.index).trim();
  }

  const isCaseStudy = Number(q.marks) === 4 || /^Case\s+Study\s*\(/i.test(text);
  if (isCaseStudy) {
    const caseMeta = { qid: q.id, rec, ansMap: parseCaseStudyAnswers(q.marking_scheme) };
    return `${renderSubpartsBlock(text, true, caseMeta)}${crossNoteHtml}`;
  }

  const orRegex = /\s+\*\*OR(?:\s*\(([a-z0-9ivx]+)\))?\*\*\s+|\nOR\n/i;
  const orMatch = text.match(orRegex);
  if (orMatch && orMatch.index > 20 && text.length - (orMatch.index + orMatch[0].length) > 15) {
    let partA = text.slice(0, orMatch.index).trim();
    let partB = text.slice(orMatch.index + orMatch[0].length).trim();

    partA = partA.replace(/^\*{0,2}\(a\)\*{0,2}\s+/i, "").trim();
    if (orMatch[1] && orMatch[1].toLowerCase() === "a" && !partB.startsWith("(a)") && /\(b\)/.test(partB)) {
      partB = `(a) ${partB}`;
    } else if (/^\*{0,2}\(b\)\*{0,2}\s+/i.test(partB) && !/\(c\)/.test(partB)) {
      partB = partB.replace(/^\*{0,2}\(b\)\*{0,2}\s+/i, "").trim();
    }

    return `
      <div class="or-workspace" data-or-focus="both">
        <div class="or-mode-bar" role="group" aria-label="OR choice focus">
          <span class="or-mode-label">Internal Choice</span>
          <div class="or-mode-pills">
            <button type="button" class="or-pill active" data-action="or-focus" data-focus="both">Show Both</button>
            <button type="button" class="or-pill" data-action="or-focus" data-focus="a">Choice I</button>
            <button type="button" class="or-pill" data-action="or-focus" data-focus="b">Choice II</button>
          </div>
        </div>

        <div class="or-choice-card choice-a">
          <div class="or-choice-head">
            <span class="or-choice-tag tag-a">CHOICE I</span>
          </div>
          <div class="or-choice-body">${renderSubpartsBlock(partA, false, null)}</div>
        </div>

        <div class="or-nexus" aria-hidden="true">
          <span class="or-nexus-badge">OR</span>
        </div>

        <div class="or-choice-card choice-b">
          <div class="or-choice-head">
            <span class="or-choice-tag tag-b">CHOICE II</span>
          </div>
          <div class="or-choice-body">${renderSubpartsBlock(partB, false, null)}</div>
        </div>
      </div>
      ${crossNoteHtml}
    `;
  }

  return `${renderSubpartsBlock(text, false, null)}${crossNoteHtml}`;
}

function getQuestionTypeMeta(q, mcq) {
  if (mcq?.isAR) return { label: "Assertion–Reason", cls: "qtype-ar" };
  if (mcq) return { label: "Interactive MCQ", cls: "qtype-mcq" };
  const txt = q.question_text || "";
  if (Number(q.marks) === 4 || /^Case\s+Study/i.test(txt)) return { label: "Case Study", cls: "qtype-case" };
  if (/\*\*OR(?:\s*\([a-z0-9ivx]+\))?\*\*|\nOR\n/i.test(txt)) return { label: "Choice (OR)", cls: "qtype-or" };
  if (/\([a-b]\)|\((?:i|ii)\)/i.test(txt)) return { label: "Multi-Part", cls: "qtype-sub" };
  return null;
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
   FORMULA, DERIVATION & PRACTICAL VIVA VAULT VIEW
   ========================================================================== */
function renderVaultView() {
  if (!els.vaultRoot) return;
  const q = state.vaultSearch.trim().toLowerCase();

  let contentHtml = "";
  if (state.vaultTab === "formulas") {
    const cards = Object.entries(CHAPTER_FORMULAS)
      .map(([no, ch]) => {
        const filteredFormulas = q
          ? ch.formulas.filter((f) => `${ch.name} ${f.label} ${f.eq} ${f.note}`.toLowerCase().includes(q))
          : ch.formulas;
        if (!filteredFormulas.length) return "";
        return `
          <div class="vault-card">
            <div class="vault-card-head">
              <span class="ch-num-tag">CH ${String(no).padStart(2, "0")}</span>
              <h4>${escapeHtml(ch.name)}</h4>
            </div>
            <div class="vault-formula-list">
              ${filteredFormulas
                .map(
                  (f) => `
                <div class="vault-formula-row">
                  <div class="vf-label">${escapeHtml(f.label)}</div>
                  <div class="vf-eq">${f.eq}</div>
                  <div class="vf-note">${escapeHtml(f.note)}</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");
    contentHtml = `<div class="vault-grid">${cards || `<div class="empty-state">No formulas matched "${escapeHtml(state.vaultSearch)}".</div>`}</div>`;
  } else if (state.vaultTab === "derivations") {
    const list = TOP_DERIVATIONS.filter((d) => !q || `${d.title} ${d.steps} ch ${d.ch}`.toLowerCase().includes(q));
    contentHtml = `
      <div class="vault-grid">
        ${list
          .map(
            (d) => `
          <div class="vault-card">
            <div class="vault-card-head">
              <span class="ch-num-tag">CH ${String(d.ch).padStart(2, "0")}</span>
              <span class="badge badge-amber">${escapeHtml(d.freq)}</span>
            </div>
            <h4 style="margin:8px 0 6px;">${escapeHtml(d.title)}</h4>
            <p class="vf-note" style="font-size:0.92rem;line-height:1.55;">${escapeHtml(d.steps)}</p>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else {
    const list = PRACTICAL_VIVA.filter((p) => !q || `${p.exp} ${p.apparatus} ${p.viva.join(" ")}`.toLowerCase().includes(q));
    contentHtml = `
      <div class="vault-grid">
        ${list
          .map(
            (p) => `
          <div class="vault-card">
            <h4>${escapeHtml(p.exp)}</h4>
            <div class="vf-note" style="margin:4px 0 10px;"><strong>Apparatus:</strong> ${escapeHtml(p.apparatus)}</div>
            <ul class="viva-list">
              ${p.viva.map((v) => `<li>${escapeHtml(v)}</li>`).join("")}
            </ul>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  els.vaultRoot.innerHTML = `
    <div class="vault-toolbar">
      <div class="tabs" style="margin-bottom:0;">
        <button type="button" class="tab-btn ${state.vaultTab === "formulas" ? "active" : ""}" data-vault-tab="formulas">14-Chapter Formulas</button>
        <button type="button" class="tab-btn ${state.vaultTab === "derivations" ? "active" : ""}" data-vault-tab="derivations">Top Board Derivations</button>
        <button type="button" class="tab-btn ${state.vaultTab === "viva" ? "active" : ""}" data-vault-tab="viva">Practical &amp; Viva Voce</button>
      </div>
      <input type="search" id="vaultSearchInput" class="vault-search" placeholder="Filter formulas, derivations, viva..." value="${escapeHtml(state.vaultSearch)}" />
    </div>
    ${contentHtml}
  `;

  els.vaultRoot.querySelectorAll("[data-vault-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vaultTab = btn.getAttribute("data-vault-tab");
      renderVaultView();
    });
  });

  const inp = els.vaultRoot.querySelector("#vaultSearchInput");
  if (inp) {
    inp.addEventListener("input", () => {
      state.vaultSearch = inp.value;
      renderVaultView();
      const restored = els.vaultRoot.querySelector("#vaultSearchInput");
      if (restored) {
        restored.focus();
        restored.setSelectionRange(restored.value.length, restored.value.length);
      }
    });
  }
}

/* ==========================================================================
   MOBILE DRAWER & 5-VIEW NAVIGATION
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

function switchView(viewName, opts = {}) {
  state.activeView = viewName;
  els.viewDashboard.classList.toggle("hidden", viewName !== "dashboard");
  els.viewQuestions.classList.toggle("hidden", viewName !== "questions");
  els.viewMockTest.classList.toggle("hidden", viewName !== "mocktest");
  els.viewLabs.classList.toggle("hidden", viewName !== "labs");
  els.viewVault.classList.toggle("hidden", viewName !== "vault");

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  document.querySelectorAll("[data-mb-nav]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.mbNav === viewName);
  });

  if (viewName === "dashboard") {
    renderDashboard();
  } else if (viewName === "questions") {
    renderChapterSidebar();
    renderQuestions();
  } else if (viewName === "mocktest") {
    if (!mockController) {
      mockController = createMockTestController({
        containerEl: els.mockTestRoot,
        getQuestions: () => state.questions,
        parseMcq,
        formatRichText,
        escapeHtml,
        showToast
      });
    }
    mockController.mount();
  } else if (viewName === "labs") {
    if (opts.labId) state.activeLabId = opts.labId;
    mountMiniLab(els.miniLabsRoot, state.activeLabId);
  } else if (viewName === "vault") {
    renderVaultView();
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
   ORGANIZED STUDENT DASHBOARD (v5.0: Predicted Score, Streak, Spaced Rep, Errors, Leaderboard)
   ========================================================================== */
function computePredictedScore() {
  if (!state.questions.length) return 0;
  const chStats = {};
  for (const q of state.questions) {
    const ch = q.chapter_no;
    if (!chStats[ch]) chStats[ch] = { total: 0, solved: 0 };
    chStats[ch].total++;
    if (state.records[q.id]?.status === "solved") chStats[ch].solved++;
  }
  let weighted = 0;
  for (const [chStr, st] of Object.entries(chStats)) {
    const weightPerPaper = (CHAPTER_MARKS_8PAPERS[Number(chStr)] || 0) / 8;
    weighted += (st.solved / Math.max(1, st.total)) * weightPerPaper;
  }
  const vals = Object.values(state.records);
  const att = vals.filter((r) => typeof r.mcqChoice === "string").length;
  const cor = vals.filter((r) => r.mcqCorrect === true).length;
  if (att >= 5) {
    const accFactor = 0.75 + 0.25 * (cor / att);
    weighted *= accFactor;
  }
  return Math.min(70, Math.round(weighted));
}

function computeSummaryCounts() {
  const vals = Object.values(state.records);
  const errorSummary = {};
  for (const tag of ERROR_TAGS) errorSummary[tag] = 0;
  for (const r of vals) {
    for (const t of r.errorTags || []) {
      if (t in errorSummary) errorSummary[t]++;
    }
  }
  return {
    solvedCount: vals.filter((r) => r.status === "solved").length,
    reviseCount: vals.filter((r) => r.status === "revise").length,
    dueCount: vals.filter((r) => isDueForReview(r)).length,
    bookmarkCount: vals.filter((r) => r.bookmarked).length,
    notesCount: vals.filter((r) => r.note && r.note.trim().length > 0).length,
    mcqAttempted: vals.filter((r) => typeof r.mcqChoice === "string").length,
    mcqCorrect: vals.filter((r) => r.mcqCorrect === true).length,
    streakDays: updateAndGetStreak(false),
    predictedScore: computePredictedScore(),
    errorSummary
  };
}

async function renderLeaderboardSection(summary) {
  if (!els.dashLeaderboardList) return;
  const selfRow = {
    uid: state.user?.uid || "self",
    displayName: state.user?.displayName || state.user?.email?.split("@")[0] || "You",
    batch: state.user?.batch || "Class XII Physics",
    solvedCount: summary.solvedCount,
    predictedScore: summary.predictedScore,
    streakDays: summary.streakDays
  };
  const rows = await fetchLeaderboard(selfRow);
  if (!rows.length) {
    els.dashLeaderboardList.innerHTML = `<div class="vf-note">Solve questions to appear on your batch leaderboard!</div>`;
    return;
  }
  els.dashLeaderboardList.innerHTML = rows
    .slice(0, 6)
    .map((r, idx) => {
      const isMe = state.user && r.uid === state.user.uid;
      return `
        <div class="lb-row ${isMe ? "lb-me" : ""}">
          <span class="lb-rank">#${idx + 1}</span>
          <div class="lb-user">
            <strong>${escapeHtml(r.displayName)}${isMe ? " (You)" : ""}</strong>
            <span>${escapeHtml(r.batch || "Class XII")}</span>
          </div>
          <div class="lb-metrics">
            <span class="badge badge-teal">${r.solvedCount || 0} Qs</span>
            <span class="badge badge-blue">${r.predictedScore || 0}/70</span>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderDashboard() {
  const total = state.questions.length;
  const summary = computeSummaryCounts();
  const { solvedCount, dueCount, bookmarkCount, notesCount, mcqAttempted, mcqCorrect, streakDays, predictedScore, errorSummary } = summary;
  const pct = total ? Math.round((solvedCount / total) * 100) : 0;

  const firstName = (state.user?.displayName || state.user?.email?.split("@")[0] || "Student").split(" ")[0];
  els.dashGreeting.textContent = `Welcome back, ${firstName}!`;
  els.dashSubtitle.textContent =
    solvedCount === 0
      ? "Choose any NCERT chapter below, start a 70-mark timed mock test, or explore live Physics simulations."
      : `You've mastered ${solvedCount} of ${total} CBSE Physics PYQs (${pct}%). Predicted Board Score: ${predictedScore}/70.`;

  const circumference = 314.16;
  els.masteryRingFg.style.strokeDashoffset = String(circumference - (pct / 100) * circumference);
  els.ringPct.textContent = `${pct}%`;

  els.dashSolvedVal.textContent = `${solvedCount} / ${total}`;
  els.dashPredictedVal.textContent = `${predictedScore} / 70`;
  els.dashStreakVal.textContent = `${streakDays} ${streakDays === 1 ? "Day" : "Days"}`;
  els.dashDueVal.textContent = String(dueCount);
  els.dashDueSub.textContent = dueCount > 0 ? "Tap to clear review queue" : "All caught up!";
  els.dashBookmarkVal.textContent = String(bookmarkCount);
  els.dashNotesSub.textContent = `${notesCount} personal notes`;

  if (mcqAttempted > 0) {
    els.dashMcqVal.textContent = `${Math.round((mcqCorrect / mcqAttempted) * 100)}%`;
    els.dashMcqSub.textContent = `${mcqCorrect} / ${mcqAttempted} correct`;
  } else {
    els.dashMcqVal.textContent = "—";
    els.dashMcqSub.textContent = "123 MCQs & A–R ready";
  }

  // Error-Leak Summary
  if (els.dashErrorTagsGrid) {
    const totalTags = Object.values(errorSummary).reduce((a, b) => a + b, 0);
    els.dashErrorTagsGrid.innerHTML = ERROR_TAGS.map((tag) => {
      const cnt = errorSummary[tag] || 0;
      const barPct = totalTags ? Math.round((cnt / totalTags) * 100) : 0;
      return `
        <div class="err-stat-row">
          <div class="err-stat-top"><span>${escapeHtml(tag)}</span><strong>${cnt}</strong></div>
          <div class="progress-bar-wrap"><div class="progress-bar-fill err-bar" style="width:${barPct}%"></div></div>
        </div>
      `;
    }).join("");
  }

  renderLeaderboardSection(summary);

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
   CUSTOM WORKSHEET BUILDER PRINT ENGINE
   ========================================================================== */
function updateWorksheetBar() {
  if (!els.worksheetBar) return;
  els.worksheetBar.classList.toggle("hidden", !state.worksheetMode);
  els.worksheetModeBtn.classList.toggle("btn-primary", state.worksheetMode);
  els.worksheetModeBtn.classList.toggle("btn-secondary", !state.worksheetMode);
  els.wsCountLabel.textContent = `${state.worksheetSelected.size} question${state.worksheetSelected.size === 1 ? "" : "s"} selected`;
}

function printCustomWorksheet(includeSolutions) {
  const picked = state.questions.filter((q) => state.worksheetSelected.has(q.id));
  if (!picked.length) {
    showToast("Check at least 1 question to print a worksheet.");
    return;
  }
  const totalMarks = picked.reduce((s, q) => s + (Number(q.marks) || 1), 0);
  const win = window.open("", "_blank");
  if (!win) {
    showToast("Please allow pop-ups to print your custom worksheet.");
    return;
  }
  win.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8" />
      <title>CBSE Class XII Physics Custom Worksheet</title>
      <style>
        body { font-family: Georgia, serif; color: #0f172a; max-width: 820px; margin: 24px auto; padding: 0 20px; line-height: 1.6; }
        .ws-head { border-bottom: 2px solid #0f2547; padding-bottom: 12px; margin-bottom: 20px; display: flex; justify-content: space-between; align-items: flex-end; }
        .ws-head h1 { margin: 0; font-size: 1.35rem; color: #0f2547; }
        .ws-q { margin-bottom: 18px; page-break-inside: avoid; border-bottom: 1px solid #e2e8f0; padding-bottom: 12px; }
        .ws-meta { font-family: sans-serif; font-size: 0.78rem; color: #475569; margin-bottom: 4px; font-weight: 700; }
        .ws-ms { margin-top: 8px; padding: 8px 12px; background: #f8fafc; border-left: 3px solid #0d9488; font-size: 0.92rem; }
        img { max-width: 340px; display: block; margin: 10px 0; border: 1px solid #cbd5e1; }
      </style>
    </head>
    <body>
      <div class="ws-head">
        <div>
          <h1>CBSE Class XII Physics (Code 042) — Practice Worksheet</h1>
          <div style="font-family:sans-serif;font-size:0.85rem;color:#475569;">${picked.length} Selected PYQs · Total Marks: ${totalMarks}</div>
        </div>
        <div style="font-family:sans-serif;font-size:0.82rem;color:#475569;">Date: ${new Date().toLocaleDateString()}</div>
      </div>
      ${picked
        .map(
          (q, idx) => `
        <div class="ws-q">
          <div class="ws-meta">Q${idx + 1}. [${escapeHtml(q.year)} ${escapeHtml(q.exam_type)} · Set ${escapeHtml(q.set_code)} · ${escapeHtml(q.marks_label || q.marks + "M")} · Ch ${q.chapter_no}]</div>
          <div>${formatRichText(q.question_text)}</div>
          ${q.diagram_path ? `<img src="./${escapeHtml(q.diagram_path)}" alt="diagram" />` : ""}
          ${includeSolutions ? `<div class="ws-ms"><strong>Marking Scheme:</strong> ${formatRichText(q.marking_scheme)}</div>` : ""}
        </div>
      `
        )
        .join("")}
      <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
    </body>
    </html>
  `);
  win.document.close();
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
        user = await fbService.signUpWithEmail({
          name: els.authName.value.trim(),
          batch: els.authBatch.value.trim(),
          email,
          password
        });
        showToast("Account created! Welcome to the Physics Portal.");
      } else {
        user = await fbService.signInWithEmail(email, password);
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
      await fbService.sendPasswordReset(email);
      showToast("Password reset link sent to " + email);
    } catch (err) {
      showAuthError(err.message);
    }
  });
}

/* ==========================================================================
   THEME, TIMER, PWA & TOPBAR
   ========================================================================== */
function toggleTheme() {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("cbse_phy_theme", next);
  applyTheme(next);
}

function initTheme() {
  applyTheme(localStorage.getItem("cbse_phy_theme") || "light");
  els.themeToggleBtn.addEventListener("click", toggleTheme);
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

function initPwa() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    state.deferredPrompt = e;
    if (els.installPwaBtn) els.installPwaBtn.classList.remove("hidden");
  });
  if (els.installPwaBtn) {
    els.installPwaBtn.addEventListener("click", async () => {
      if (!state.deferredPrompt) return;
      state.deferredPrompt.prompt();
      await state.deferredPrompt.userChoice;
      state.deferredPrompt = null;
      els.installPwaBtn.classList.add("hidden");
    });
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
    <button class="btn btn-outline-light btn-sm" id="signOutBtn" type="button">Out</button>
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

  els.sidebarSolvedBadge.textContent = `${totalSolved}/${state.questions.length}`;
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

function checkUrlAssignment() {
  const params = new URLSearchParams(window.location.search);
  const raw = params.get("assignment");
  if (!raw) return;
  try {
    const parsed = JSON.parse(decodeURIComponent(escape(atob(raw))));
    if (parsed && Array.isArray(parsed.ids) && parsed.ids.length) {
      state.activeAssignment = parsed;
      els.assignmentTitle.textContent = parsed.t || "Teacher Homework Assignment";
      els.assignmentMeta.textContent = `${parsed.ids.length} curated questions${parsed.d ? ` · Due: ${parsed.d}` : ""}`;
      els.assignmentBanner.classList.remove("hidden");
    }
  } catch {
    state.activeAssignment = null;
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
    if (state.activeAssignment && !state.activeAssignment.ids.includes(q.id)) return false;
    if (ch && String(q.chapter_no) !== ch) return false;
    if (topic && q.topic !== topic) return false;
    if (year && String(q.year) !== year) return false;
    if (marks && String(q.marks) !== marks) return false;

    const rec = state.records[q.id] || {};
    if (status === "solved" && rec.status !== "solved") return false;
    if (status === "revise" && rec.status !== "revise") return false;
    if (status === "due_review" && !isDueForReview(rec)) return false;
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
  els.resultsCount.textContent = `${slice.length} of ${total} questions`;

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
    .map((q, cardIdx) => {
      const rec = state.records[q.id] || {};
      const statusClass =
        rec.status === "solved" ? "status-solved" : rec.status === "revise" ? "status-revise" : "";
      const marksClass = `marks-${q.marks || 1}`;

      const mcq = parseMcq(q);
      const qTypeMeta = getQuestionTypeMeta(q, mcq);
      let bodyHtml = "";

      if (mcq) {
        const chosen = rec.mcqChoice || null;
        const feedbackHtml = chosen
          ? chosen === mcq.correctLetter
            ? `<div class="mcq-feedback correct"><span class="fb-ico">&#10003;</span><span>Correct! Official CBSE Answer: <strong>(${mcq.correctLetter})</strong></span></div>`
            : `<div class="mcq-feedback wrong"><span class="fb-ico">&#10007;</span><span>You selected <strong>(${chosen})</strong> · Official CBSE Answer: <strong>(${mcq.correctLetter || "See Marking Scheme"})</strong></span></div>`
          : "";

        const optsHtml = mcq.options
          .map((opt, optIdx) => {
            let cls = "";
            let orbIcon = "";
            if (chosen) {
              if (opt.letter === mcq.correctLetter) {
                cls = "opt-correct";
                orbIcon = "&#10003;";
              } else if (opt.letter === chosen && chosen !== mcq.correctLetter) {
                cls = "opt-wrong";
                orbIcon = "&#10007;";
              } else {
                cls = "opt-dim";
              }
            }
            return `
              <button type="button" class="mcq-opt ${cls}" style="--opt-i:${optIdx}" data-action="pick-mcq" data-qid="${escapeHtml(q.id)}" data-choice="${opt.letter}" data-correct="${mcq.correctLetter || ""}">
                <span class="mcq-letter">${opt.letter}</span>
                <span class="mcq-opt-text">${formatRichText(opt.text)}</span>
                <span class="mcq-status-orb" aria-hidden="true">${orbIcon}</span>
              </button>
            `;
          })
          .join("");

        if (mcq.isAR) {
          const arParts = parseARStatements(mcq.stem);
          const arMatrixHtml = arParts
            ? `
              ${arParts.intro ? `<div class="q-text q-intro-text">${formatRichText(arParts.intro)}</div>` : ""}
              <div class="ar-matrix">
                <div class="ar-card ar-assertion">
                  <div class="ar-card-head">
                    <span class="ar-chip chip-a">A</span>
                    <span class="ar-label">Assertion (A)</span>
                  </div>
                  <div class="ar-statement">${formatRichText(arParts.assertion)}</div>
                </div>
                <div class="ar-link-bridge" aria-hidden="true">
                  <span class="ar-link-line"></span>
                  <span class="ar-link-core">LOGIC LINK</span>
                  <span class="ar-link-line"></span>
                </div>
                <div class="ar-card ar-reason">
                  <div class="ar-card-head">
                    <span class="ar-chip chip-r">R</span>
                    <span class="ar-label">Reason (R)</span>
                  </div>
                  <div class="ar-statement">${formatRichText(arParts.reason)}</div>
                </div>
              </div>
            `
            : `<div class="q-text">${formatRichText(mcq.stem)}</div>`;

          bodyHtml = `
            ${arMatrixHtml}
            <div class="mcq-prompt-hint">Select the logically valid CBSE option:</div>
            <div class="mcq-grid ar-stack">${optsHtml}</div>
            ${feedbackHtml}
          `;
        } else {
          bodyHtml = `
            <div class="q-text q-mcq-stem">${formatRichText(mcq.stem)}</div>
            <div class="mcq-grid">${optsHtml}</div>
            ${feedbackHtml}
          `;
        }
      } else {
        bodyHtml = renderStructuredQuestion(q, rec);
      }

      const imgUrl = q.drive_diagram_url
        ? getDriveDirectImageUrl(q.drive_diagram_url)
        : q.diagram_path
        ? `./${q.diagram_path}?v=5.0`
        : null;

      const diagramHtml = imgUrl
        ? `
          <figure class="q-diagram">
            <div class="q-diagram-bar">
              <span class="q-diagram-tag">CBSE EXAM FIGURE · 300 DPI</span>
              <button type="button" class="zoom-pill-btn" data-zoom="${escapeHtml(imgUrl)}">Zoom &#128269;</button>
            </div>
            <div class="q-diagram-stage">
              <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(q.diagram_caption || "Physics diagram")}" loading="lazy" data-zoom="${escapeHtml(imgUrl)}" />
            </div>
            ${q.diagram_caption ? `<figcaption>${formatRichText(q.diagram_caption)}</figcaption>` : ""}
          </figure>
        `
        : "";

      const relatedLab = getRelatedLab(q);
      const ytId = extractYouTubeId(q.youtube_url);
      const hintData = getQuestionHint(q);

      const driveResourceHtml = q.drive_resource_url
        ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(getDrivePreviewUrl(q.drive_resource_url))}" target="_blank" rel="noopener">Drive PDF</a>`
        : "";

      const noteVal = rec.note || "";
      const errTags = rec.errorTags || [];
      const msHiddenClass = allMsVisible ? "" : "hidden";
      const wsChecked = state.worksheetSelected.has(q.id) ? "checked" : "";

      return `
        <article class="q-card ${marksClass} ${statusClass}" style="--card-i:${Math.min(cardIdx, 8)}" data-qid="${escapeHtml(q.id)}">
          <div class="q-card-accent"></div>

          <div class="q-card-body">
            <div class="q-header">
              <div class="q-badges">
                ${
                  state.worksheetMode
                    ? `<label class="ws-pick-label"><input type="checkbox" data-action="toggle-ws-select" data-qid="${escapeHtml(q.id)}" ${wsChecked} /> Select</label>`
                    : ""
                }
                <span class="badge badge-navy">${escapeHtml(q.year)} ${escapeHtml(q.exam_type)}</span>
                <span class="badge badge-gray badge-mono">Set ${escapeHtml(q.set_code)} · Q${escapeHtml(q.q_no)}${escapeHtml(q.q_sub || "")}</span>
                <span class="badge ${getMarksBadgeClass(q.marks)}">${escapeHtml(q.marks_label || q.marks + "M")}</span>
                ${qTypeMeta ? `<span class="badge qtype-badge ${qTypeMeta.cls}">${qTypeMeta.label}</span>` : ""}
                ${q.is_cross_chapter_or ? `<span class="badge badge-amber">Cross-Chapter OR</span>` : ""}
              </div>

              <div class="q-header-tools">
                ${
                  relatedLab
                    ? `<button type="button" class="icon-pill-btn lab-pill-btn" data-action="open-lab" data-lab-id="${escapeHtml(relatedLab.id)}">&#9883; Lab</button>`
                    : ""
                }
                <button type="button" class="icon-pill-btn" data-action="copy-q" data-qid="${escapeHtml(q.id)}">Copy</button>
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

            <!-- Progressive Formula / Hint Box -->
            <div class="hint-box hidden" id="hint-${escapeHtml(q.id)}">
              <div class="hint-title">Formula &amp; Approach Hint (${escapeHtml(hintData.chapterName)})</div>
              <div class="hint-formulas">
                ${hintData.formulas
                  .map((f) => `<div class="hint-f-item"><strong>${escapeHtml(f.label)}:</strong> <span>${f.eq}</span></div>`)
                  .join("")}
              </div>
              ${hintData.tip ? `<div class="hint-tip"><strong>First step:</strong> ${formatRichText(hintData.tip)}</div>` : ""}
            </div>

            <!-- Optional YouTube Video Solution Box -->
            ${
              ytId
                ? `<div class="video-box hidden" id="vid-${escapeHtml(q.id)}">
                    <iframe src="https://www.youtube.com/embed/${escapeHtml(ytId)}" title="Video solution" allowfullscreen loading="lazy"></iframe>
                  </div>`
                : ""
            }

            <div class="ms-box ${msHiddenClass}" id="ms-${escapeHtml(q.id)}">
              <div class="ms-title">
                <span>${escapeHtml(q.ms_source_type || "Official CBSE MS")}</span>
                <span>${escapeHtml(q.marks_label || q.marks + "M")}</span>
              </div>
              <div class="ms-content">${formatRichText(q.marking_scheme)}</div>
            </div>
          </div>

          <div class="q-card-footer">
            <div class="q-action-group">
              <button class="btn btn-secondary btn-sm" data-action="toggle-hint" data-qid="${escapeHtml(q.id)}">&#128161; Hint</button>
              <button class="btn btn-primary btn-sm" data-action="toggle-ms" data-qid="${escapeHtml(q.id)}">
                ${allMsVisible ? "Hide Solution" : "View Marking Scheme"}
              </button>
              <button class="btn btn-secondary btn-sm" data-action="toggle-note" data-qid="${escapeHtml(q.id)}">
                ${noteVal || errTags.length ? "Edit Note" : "Add Note"}
              </button>
              ${ytId ? `<button class="btn btn-secondary btn-sm" data-action="toggle-video" data-qid="${escapeHtml(q.id)}">&#9654; Video</button>` : ""}
              ${driveResourceHtml}
            </div>

            <div class="segmented-status" role="group" aria-label="Question mastery status">
              <button type="button" class="seg-btn ${rec.status === "solved" ? "active-solved" : ""}" data-action="set-status" data-status="solved" data-qid="${escapeHtml(q.id)}">&#10003; Solved</button>
              <button type="button" class="seg-btn ${rec.status === "revise" ? "active-revise" : ""}" data-action="set-status" data-status="revise" data-qid="${escapeHtml(q.id)}">&#8635; Revise</button>
            </div>
          </div>

          <div class="note-box ${noteVal || errTags.length ? "" : "hidden"}" id="note-box-${escapeHtml(q.id)}">
            <div class="err-tag-bar">
              <span class="err-tag-label">Tag mistake type:</span>
              ${ERROR_TAGS.map(
                (t) => `<button type="button" class="err-tag-chip ${errTags.includes(t) ? "active" : ""}" data-action="toggle-err-tag" data-qid="${escapeHtml(q.id)}" data-tag="${escapeHtml(t)}">${escapeHtml(t)}</button>`
              ).join("")}
            </div>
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
  const zoomTarget = e.target.closest("[data-zoom]");
  if (zoomTarget) {
    els.lightboxImg.src = zoomTarget.getAttribute("data-zoom");
    els.lightbox.classList.remove("hidden");
    return;
  }

  const btn = e.target.closest("[data-action]");
  if (!btn) return;

  const action = btn.getAttribute("data-action");

  if (action === "or-focus") {
    const ws = btn.closest(".or-workspace");
    if (ws) {
      const mode = btn.getAttribute("data-focus") || "both";
      ws.setAttribute("data-or-focus", mode);
      ws.querySelectorAll(".or-pill").forEach((p) => {
        p.classList.toggle("active", p.getAttribute("data-focus") === mode);
      });
    }
    return;
  }

  if (action === "open-lab") {
    const labId = btn.getAttribute("data-lab-id") || "prism";
    switchView("labs", { labId });
    return;
  }

  const qid = btn.getAttribute("data-qid");

  if (action === "toggle-ws-select") {
    if (btn.checked) state.worksheetSelected.add(qid);
    else state.worksheetSelected.delete(qid);
    updateWorksheetBar();
    return;
  }

  if (action === "toggle-hint") {
    const box = document.getElementById(`hint-${qid}`);
    if (box) box.classList.toggle("hidden");
    return;
  }

  if (action === "toggle-video") {
    const box = document.getElementById(`vid-${qid}`);
    if (box) box.classList.toggle("hidden");
    return;
  }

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

  if (!state.user) return;
  const current = state.records[qid] || {};
  updateAndGetStreak(true);

  if (action === "pick-mcq") {
    const choice = btn.getAttribute("data-choice");
    const correct = btn.getAttribute("data-correct");
    const isCorrect = correct ? choice === correct : false;
    const nextStatus = isCorrect ? "solved" : current.status || "revise";
    const srPatch = computeNextReviewPatch(current, nextStatus);
    const patch = { mcqChoice: choice, mcqCorrect: isCorrect, status: nextStatus, ...srPatch };
    state.records[qid] = { ...current, ...patch };
    renderChapterSidebar();
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, patch, computeSummaryCounts());
    showToast(isCorrect ? "Correct answer! Marked as Solved." : `Incorrect — official answer is (${correct}). Added to Revision Queue.`);
  } else if (action === "pick-case-mcq") {
    const subKey = btn.getAttribute("data-subkey");
    const choice = btn.getAttribute("data-choice");
    const correct = btn.getAttribute("data-correct");
    const nextCaseAnswers = { ...(current.caseAnswers || {}), [subKey]: choice };
    const patch = { caseAnswers: nextCaseAnswers };
    state.records[qid] = { ...current, ...patch };
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, patch, computeSummaryCounts());
    if (correct) {
      showToast(choice === correct ? `Sub-part (${subKey}) correct!` : `Sub-part (${subKey}): official key is (${correct}).`);
    }
  } else if (action === "set-status") {
    const targetStatus = btn.getAttribute("data-status");
    const nextStatus = current.status === targetStatus ? "" : targetStatus;
    const srPatch = computeNextReviewPatch(current, nextStatus);
    const patch = { status: nextStatus, ...srPatch };
    state.records[qid] = { ...current, ...patch };
    renderChapterSidebar();
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, patch, computeSummaryCounts());
    showToast(nextStatus === "revise" ? "Scheduled for Spaced-Repetition Review" : nextStatus ? `Marked as ${nextStatus}` : "Status cleared");
  } else if (action === "toggle-bookmark") {
    const nextBm = !current.bookmarked;
    state.records[qid] = { ...current, bookmarked: nextBm };
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, { bookmarked: nextBm }, computeSummaryCounts());
    showToast(nextBm ? "Question saved to bookmarks" : "Bookmark removed");
  } else if (action === "toggle-err-tag") {
    const tag = btn.getAttribute("data-tag");
    const existing = new Set(current.errorTags || []);
    if (existing.has(tag)) existing.delete(tag);
    else existing.add(tag);
    const nextTags = [...existing];
    state.records[qid] = { ...current, errorTags: nextTags };
    renderQuestions();
    await saveUserRecord(state.user.uid, qid, { errorTags: nextTags }, computeSummaryCounts());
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
    checkUrlAssignment();
    applyFilters(true);
    if (state.activeAssignment) {
      switchView("questions");
    } else {
      switchView("dashboard");
    }
  } catch (err) {
    showToast("Failed to load questions: " + err.message);
  }
}

async function init() {
  if (!USE_FIREBASE) els.modeBanner.classList.remove("hidden");
  initTheme();
  initPwa();
  initTimer();
  setupAuthHandlers();
  startPhysicsCanvas();

  // Safety timeout: NEVER leave the user stuck on "Connecting..." for more than 2.5 seconds
  const authFallbackTimer = setTimeout(() => {
    if (!state.user && !els.authCheckingBox.classList.contains("hidden")) {
      showAuthGate();
    }
  }, 2500);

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

  if (els.mbChaptersBtn) els.mbChaptersBtn.addEventListener("click", openMobileDrawer);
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

  els.dashContinueBtn.addEventListener("click", () => openFilteredQuestions({ status: "unattempted" }));
  if (els.dashMockBtn) els.dashMockBtn.addEventListener("click", () => switchView("mocktest"));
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

  // Worksheet Builder controls
  els.worksheetModeBtn.addEventListener("click", () => {
    state.worksheetMode = !state.worksheetMode;
    updateWorksheetBar();
    renderQuestions();
  });
  els.wsClearBtn.addEventListener("click", () => {
    state.worksheetSelected.clear();
    updateWorksheetBar();
    renderQuestions();
  });
  els.wsPrintQsBtn.addEventListener("click", () => printCustomWorksheet(false));
  els.wsPrintAllBtn.addEventListener("click", () => printCustomWorksheet(true));

  if (els.exitAssignmentBtn) {
    els.exitAssignmentBtn.addEventListener("click", () => {
      state.activeAssignment = null;
      els.assignmentBanner.classList.add("hidden");
      window.history.replaceState({}, "", window.location.pathname);
      applyFilters(true);
    });
  }

  els.questionList.addEventListener("click", handleCardClick);
  els.lightbox.addEventListener("click", () => els.lightbox.classList.add("hidden"));
  els.printSheetBtn.addEventListener("click", () => {
    if (state.activeView !== "questions") switchView("questions");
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

  try {
    await subscribeAuth(async (user) => {
      clearTimeout(authFallbackTimer);
      if (user) {
        await onUserAuthenticated(user);
      } else {
        state.user = null;
        state.records = {};
        showAuthGate();
      }
    });
  } catch (err) {
    clearTimeout(authFallbackTimer);
    showAuthGate();
    showAuthError("Firebase connection issue: " + err.message);
  }
}

init();
