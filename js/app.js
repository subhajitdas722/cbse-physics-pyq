import { initQuotaHud, syncUsageUser, openProUpgradeModal } from "./usage-pro.js?v=13.5";
import * as fbService from "./firebase-service.js?v=13.5";
import { getDriveDirectImageUrl, getDrivePreviewUrl } from "./drive-utils.js?v=13.5";
import {
  CHAPTER_FORMULAS,
  TOP_DERIVATIONS,
  PRACTICAL_VIVA,
  getQuestionHint,
  getLinkedQuestionsForFormula,
  getFormulaById,
  CHAPTER_VISUAL_THEMES,
  FORMULA_CONCEPT_VISUALS,
  renderFormulaMath,
  getActiveChapterFormulas,
  getActiveDerivations,
  getActivePracticalViva
} from "./physics-vault.js?v=13.5";
import { createMockTestController } from "./mock-test.js?v=13.5";
import { renderDashboardCommandCenter } from "./dashboard-pro.js?v=13.5";
import {
  openDerivationBuilderModal,
  openPrintablePdfModal,
  openLiveBattleModal,
  openProgressCardModal
} from "./pro-features.js?v=13.5";
import {
  openDailyRevisionQueueModal,
  openNumericalTrainerModal,
  openStudyPlannerModal,
  openCheatSheetModal,
  openFocusTimerModal
} from "./board-mastery-suite.js?v=13.5";
import { mountTheoryHub } from "./theory-hub.js?v=13.5";
import { mountNcertHub } from "./ncert-hub.js?v=13.5";
import { mountBoardBoosters } from "./board-boosters.js?v=13.5";
import {
  mountAiTutorPanel,
  analyzeStudentWeakSpots,
  renderRichAiOutput,
  getCachedAiSolution,
  saveCachedAiSolution,
  generateAndCacheQuestionAiSolution,
  speakWithHumanAiVoice,
  stopHumanAiVoice,
  getSelectedTtsVoice
} from "./ai-tutor.js?v=13.5";
import {
  mountFlashcardsView,
  mountFormulaBlitzView,
  mountDiagramDrillView,
  mountAudioRevisionView,
  equationToSpeech,
  initCalcScratchpadDrawer
} from "./student-tools.js?v=13.5";

const {
  USE_FIREBASE,
  subscribeAuth,
  enterOfflineStudyMode,
  resetFirebaseRetry,
  signInWithGoogle,
  signOutUser,
  isAdminUser,
  fetchAllQuestions,
  fetchUserRecords,
  saveUserRecord,
  fetchLeaderboard,
  fetchQuestionDoubts,
  postQuestionDoubt,
  togglePinDoubt,
  upvoteDoubt,
  deleteQuestionDoubt,
  fetchCloudAiSolution,
  saveCloudAiSolution
} = fbService;

const EXAM_DATE_KEY = "cbse_phy_exam_date_v52";
const TODAY_SOLVED_KEY = "cbse_phy_today_solved_v52";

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

const CLASS_LEVEL_KEY = "cbse_phy_active_class_v10";
const initialClassLevel = localStorage.getItem(CLASS_LEVEL_KEY) === "11" ? "11" : "12";
window.__ACTIVE_CLASS__ = initialClassLevel;

const state = {
  user: null,
  activeClass: initialClassLevel,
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
  activeFormulaFilter: null,
  vaultTab: "formulas",
  vaultChapter: "",
  vaultSearch: "",
  highlightFormulaId: null,
  aiContextQuestion: null,
  aiInitialMode: "chat",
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
  viewNcert: document.getElementById("viewNcert"),
  ncertHubRoot: document.getElementById("ncertHubRoot"),
  viewMockTest: document.getElementById("viewMockTest"),
  viewVault: document.getElementById("viewVault"),
  viewTheory: document.getElementById("viewTheory"),
  theoryHubRoot: document.getElementById("theoryHubRoot"),
  viewBoosters: document.getElementById("viewBoosters"),
  boostersRoot: document.getElementById("boostersRoot"),
  viewAiTutor: document.getElementById("viewAiTutor"),
  mockTestRoot: document.getElementById("mockTestRoot"),
  vaultRoot: document.getElementById("vaultRoot"),
  aiTutorRoot: document.getElementById("aiTutorRoot"),

  dashGreeting: document.getElementById("dashGreeting"),
  dashSubtitle: document.getElementById("dashSubtitle"),
  dashContinueBtn: document.getElementById("dashContinueBtn"),
  dashMockBtn: document.getElementById("dashMockBtn"),
  dashMcqDrillBtn: document.getElementById("dashMcqDrillBtn"),
  dashAiBtn: document.getElementById("dashAiBtn"),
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

  formulaFilterBanner: document.getElementById("formulaFilterBanner"),
  formulaBannerTitle: document.getElementById("formulaBannerTitle"),
  formulaBannerEq: document.getElementById("formulaBannerEq"),
  formulaBannerUnits: document.getElementById("formulaBannerUnits"),
  backToVaultBtn: document.getElementById("backToVaultBtn"),
  exitFormulaFilterBtn: document.getElementById("exitFormulaFilterBtn"),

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
  filterExamType: document.getElementById("filterExamType"),
  filterSet: document.getElementById("filterSet"),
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

  globalCalcBtn: document.getElementById("globalCalcBtn"),
  examDateInput: document.getElementById("examDateInput"),
  cdDays: document.getElementById("cdDays"),
  cdHours: document.getElementById("cdHours"),
  cdMins: document.getElementById("cdMins"),
  cdDailyQuota: document.getElementById("cdDailyQuota"),
  cdTodayDoneLbl: document.getElementById("cdTodayDoneLbl"),
  cdTodayBar: document.getElementById("cdTodayBar"),
  cdFocusHint: document.getElementById("cdFocusHint"),
  cdFocusChapterBtn: document.getElementById("cdFocusChapterBtn"),
  cdOpenEvalBtn: document.getElementById("cdOpenEvalBtn"),

  lightbox: document.getElementById("lightbox"),
  lightboxImg: document.getElementById("lightboxImg"),
  toast: document.getElementById("toast")
};

let calcDrawer = null;
let countdownTimer = null;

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
  let safe = escapeHtml(raw || "");
  safe = safe
    .replace(/&lt;sup&gt;/gi, "<sup>")
    .replace(/&lt;\/sup&gt;/gi, "</sup>")
    .replace(/&lt;sub&gt;/gi, "<sub>")
    .replace(/&lt;\/sub&gt;/gi, "</sub>")
    .replace(/&lt;br\s*\/?&gt;/gi, "<br>");
  safe = safe.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Format step-mark annotations like *(½ mark)* or *(1 mark)* cleanly
  safe = safe.replace(/\*\(([^*)]*?mark[s]?)\)\*/gi, '<span class="step-mark-pill">$1</span>');
  safe = safe.replace(/\*(.+?)\*/g, "<em>$1</em>");
  safe = safe.replace(/\s+<strong>OR<\/strong>\s+|\n\s*OR\s*\n/g, '<div class="or-nexus"><span>OR</span></div>');
  // Preserve multi-line problem & step-by-step solution formatting (crucial for Class XI & NCERT)
  safe = safe.replace(/\r\n/g, "\n");
  safe = safe.replace(/\n{2,}/g, '<div class="q-para-gap"></div>');
  safe = safe.replace(/\n/g, "<br>");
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
   STRUCTURED PARSERS: MCQ, ASSERTION-REASON, OR-CHOICE, SUB-PARTS, CASE STUDY
   ========================================================================== */
function extractFourMcqOptions(rawText) {
  const text = String(rawText || "").trim();
  const pairs = [
    ["(A)", "(B)", "(C)", "(D)"],
    ["(a)", "(b)", "(c)", "(d)"]
  ];
  for (const [mA, mB, mC, mD] of pairs) {
    if (!text.includes(mA) || !text.includes(mB) || !text.includes(mC) || !text.includes(mD)) continue;
    // Find valid sequential indices (preferring the last valid (A) before (B)->(C)->(D) if multiple exist)
    let best = null;
    let searchFrom = 0;
    while (true) {
      const idxA = text.indexOf(mA, searchFrom);
      if (idxA < 0) break;
      const idxB = text.indexOf(mB, idxA + 3);
      const idxC = idxB > idxA ? text.indexOf(mC, idxB + 3) : -1;
      const idxD = idxC > idxB ? text.indexOf(mD, idxC + 3) : -1;
      if (idxB > idxA && idxC > idxB && idxD > idxC) {
        best = { idxA, idxB, idxC, idxD };
      }
      searchFrom = idxA + 3;
    }
    if (best) {
      const stem = text.slice(0, best.idxA).trim();
      const opts = [
        { letter: "A", text: text.slice(best.idxA + 3, best.idxB).trim() },
        { letter: "B", text: text.slice(best.idxB + 3, best.idxC).trim() },
        { letter: "C", text: text.slice(best.idxC + 3, best.idxD).trim() },
        { letter: "D", text: text.slice(best.idxD + 3).trim() }
      ];
      // Do not render broken/blank option boxes when PDF math/graphs were omitted
      if (opts.every((o) => o.text.length > 0)) {
        return { stem, options: opts };
      }
    }
  }
  return null;
}

function parseMcq(q) {
  if (Number(q.marks) !== 1) return null;
  const text = String(q.question_text || "");
  const msMatch = String(q.marking_scheme || "").match(/\(([A-Da-d])\)/);
  const correctLetter = msMatch ? msMatch[1].toUpperCase() : null;

  if (/Assertion\s*\(A\)/i.test(text) && /Reason\s*\(R\)/i.test(text)) {
    // Strip any duplicate standard (A)...(D) choice block already appended to stem
    const cleanStem = text
      .replace(/\s*\([Aa]\)\s*Both\s+Assertion[\s\S]*$/i, "")
      .trim();
    return { stem: cleanStem, options: CBSE_AR_OPTIONS, correctLetter, isAR: true };
  }

  const parsed = extractFourMcqOptions(text);
  if (parsed) {
    return {
      stem: parsed.stem,
      options: parsed.options,
      correctLetter,
      isAR: false
    };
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
  const re = /\((i|ii|iii|iv|v)\)(?:\s*\(([a-b])\))?\s*[:\-–]?\s*\(([A-Da-d])\)/gi;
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
  const parsed = extractFourMcqOptions(text);
  if (parsed) {
    const { stem, options } = parsed;
    if (caseCtx && caseCtx.qid && caseCtx.subKey) {
      const chosen = caseCtx.rec?.caseAnswers?.[caseCtx.subKey] || null;
      const correct = caseCtx.ansMap?.[caseCtx.subKey] || "";
      return `
        <div class="subpart-stem">${formatRichText(stem)}</div>
        <div class="mini-opt-grid">
          ${options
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
                  <span>${formatRichText(o.text)}</span>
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
        ${options
          .map(
            (o) => `
          <div class="mini-opt-chip">
            <span class="mini-opt-key">${o.letter}</span>
            <span>${formatRichText(o.text)}</span>
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }
  return `<div class="subpart-stem">${formatRichText(text)}</div>`;
}

function renderSubpartContentWithOr(segment, caseCtx = null) {
  const text = segment.trim();
  // Match **OR**, **OR (x)**, newline OR, or standalone uppercase OR between two sub-questions
  const subOrRe = /(?:\s+\*\*OR(?:\s*\(([a-z0-9ivx]+)\))?\*\*\s+|\r?\n\s*OR\s*\r?\n|\s+OR(?:\s*\(([a-z0-9ivx]+)\))?\s+(?=\*{0,2}\([a-z0-9ivx]+\)|[A-Z]))/;
  const m = text.match(subOrRe);
  if (m && m.index > 8 && text.length - (m.index + m[0].length) > 8) {
    let left = text.slice(0, m.index).trim();
    let right = text.slice(m.index + m[0].length).trim();

    // Strip any duplicate Roman numeral tag repeated after OR (e.g. "OR (iv) When we dope...")
    right = right.replace(/^\*{0,2}\((?:i|ii|iii|iv|v|I|II|III|IV|V)\)\*{0,2}\s+/, "").trim();

    const leftTagMatch = left.match(/^\*{0,2}\(([a-b])\)\*{0,2}\s+/i);
    const rightTagMatch = right.match(/^\*{0,2}\(([a-b])\)\*{0,2}\s+/i);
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
  function runPass(lblList) {
    const found = [];
    let cursor = 0;
    for (const lbl of lblList) {
      const escaped = lbl.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(?:^|[\\s:;,.\\-])\\*{0,2}\\(${escaped}\\)\\*{0,2}(?=[\\s(])`, "g");
      re.lastIndex = cursor;
      let m;
      let picked = null;
      while ((m = re.exec(text)) !== null) {
        const before = text.slice(Math.max(0, m.index - 12), m.index + 1);
        if (/(?:\*\*OR|\bOR)\s*$/.test(before)) continue;
        picked = m;
        break;
      }
      if (!picked) break;
      const tokenStart = picked.index + (picked[0].startsWith("(") || picked[0].startsWith("*") ? 0 : 1);
      const tokenEnd = picked.index + picked[0].length;
      found.push({ label: lbl.toLowerCase(), start: tokenStart, end: tokenEnd });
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
    // Avoid slicing mid-sentence inline pairs like "(a) p-type, and (b) n-type semiconductor. Draw..."
    if (lblList[0] === "a" && items.length === 2 && items[0].content.length < 24 && /(?:,\s*and|\band)\s*$/i.test(items[0].content)) {
      return null;
    }
    return { intro, items };
  }

  const res = runPass(labels);
  if (res) return res;
  // Also support uppercase Roman numerals (I), (II), (III), (IV), (V)
  if (labels[0] === "i") {
    return runPass(labels.map((x) => x.toUpperCase()));
  }
  return null;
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

  const csMatch = text.match(/^Case\s+Study\s*\((.+?)\)\s*:\s*(.*)$/is);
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
    if (!caseHeaderHtml) {
      caseHeaderHtml = `
        <div class="case-study-banner">
          <span class="case-study-pill">CASE STUDY</span>
          <span class="case-study-title">Read the passage carefully and answer the questions that follow</span>
        </div>
      `;
    }
    const romanFirst = splitBySequentialLabels(text, ["i", "ii", "iii", "iv", "v"]);
    if (romanFirst) {
      return `
        ${caseHeaderHtml}
        ${romanFirst.intro ? `<div class="q-text q-intro-text case-study-passage" style="background:#fffbeb;border-left:4px solid #d97706;padding:12px 15px;border-radius:8px;margin:8px 0 12px;line-height:1.65;color:#1e293b;">${formatRichText(romanFirst.intro)}</div>` : ""}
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

  const orRegex = /\s+\*\*OR(?:\s*\(([a-z0-9ivx]+)\))?\*\*\s+|\r?\n\s*OR\s*\r?\n|\s+OR\s+(?=\*{0,2}\([a-z0-9ivx]+\))/;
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
  const marks = Number(q.marks);
  if (marks === 4 || /^Case\s+Study/i.test(txt)) return { label: "Case Study", cls: "qtype-case" };
  if (marks === 1) return { label: "1M Objective", cls: "qtype-mcq" };
  if (/\*\*OR(?:\s*\([a-z0-9ivx]+\))?\*\*|\r?\n\s*OR\s*\r?\n|\s+OR\s+(?=\*{0,2}\([a-z0-9ivx]+\))/.test(txt)) return { label: "Choice (OR)", cls: "qtype-or" };
  if (/\([a-b]\)|\((?:i|ii)\)/.test(txt)) return { label: "Multi-Part", cls: "qtype-sub" };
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
   COLOURFUL, MEANINGFUL FORMULA VAULT WITH SMART PYQ LINKING
   ========================================================================== */
function openFormulaLinkedQuestions(formulaId) {
  const f = getFormulaById(formulaId);
  if (!f) return;
  const linked = getLinkedQuestionsForFormula(f, f.chapterNo, state.questions);
  if (!linked.length) {
    showToast(`No direct PYQs found for ${f.label}; opening Chapter ${f.chapterNo} PYQs.`);
    openFilteredQuestions({ chapter: String(f.chapterNo) });
    return;
  }
  state.activeFormulaFilter = {
    formula: f,
    ids: new Set(linked.map((q) => q.id))
  };
  els.formulaBannerTitle.textContent = `Ch ${f.chapterNo}: ${f.label} (${linked.length} Matching PYQs)`;
  els.formulaBannerEq.innerHTML = f.eq;
  els.formulaBannerUnits.textContent = `${f.units} · ${f.whenToUse}`;
  els.formulaFilterBanner.classList.remove("hidden");

  els.filterChapter.value = "";
  populateTopicFilter();
  els.filterTopic.value = "";
  els.filterYear.value = "";
  if (els.filterExamType) els.filterExamType.value = "";
  if (els.filterSet) els.filterSet.value = "";
  els.filterMarks.value = "";
  els.filterStatus.value = "";
  els.searchInput.value = "";
  els.mobileSearchInput.value = "";
  applyFilters(true);
  switchView("questions");
}

function renderVaultView() {
  if (!els.vaultRoot) return;
  const q = state.vaultSearch.trim().toLowerCase();
  const chFilter = state.vaultChapter;
  const isClass11 = state.activeClass === "11";
  const activeFormulasBank = getActiveChapterFormulas(state.activeClass);
  const activeDerivations = getActiveDerivations(state.activeClass);
  const activeViva = getActivePracticalViva(state.activeClass);

  const totalFormulas = Object.values(activeFormulasBank).reduce((s, c) => s + c.formulas.length, 0);

  let contentHtml = "";
  if (state.vaultTab === "formulas") {
    const sections = Object.entries(activeFormulasBank)
      .filter(([no]) => !chFilter || String(no) === String(chFilter))
      .map(([no, ch]) => {
        const filteredFormulas = q
          ? ch.formulas.filter((f) =>
              `${ch.name} ${ch.unit} ${f.label} ${f.eq} ${f.units} ${f.whenToUse} ${(f.keywords || []).join(" ")}`.toLowerCase().includes(q)
            )
          : ch.formulas;
        if (!filteredFormulas.length) return "";

        const vTheme = CHAPTER_VISUAL_THEMES[Number(no)] || {
          img: "./assets/formula_visuals/unit_electrostatics.jpg",
          grad: `linear-gradient(135deg, ${ch.accent}, #4f46e5)`,
          soft: "#eff6ff",
          accent2: "#4f46e5"
        };
        return `
          <div class="vault-chapter-section">
            <div class="vault-chapter-banner vf-banner-studio" style="--ch-accent:${ch.accent};--ch-grad:${vTheme.grad};--ch-bg-img:url('${vTheme.img}?v=13.5')">
              <div class="vf-banner-content">
                <span class="vault-unit-pill">&#10024; ${escapeHtml(ch.unit)}</span>
                <h3>Ch ${String(no).padStart(2, "0")}: ${escapeHtml(ch.name)}</h3>
              </div>
              <button type="button" class="btn btn-outline-light btn-sm vf-banner-btn" data-vault-open-ch="${no}">All Ch ${no} PYQs &rarr;</button>
            </div>

            <div class="formula-cards-grid vf-premium-grid">
              ${filteredFormulas
                .map((f, fIdx) => {
                  const linked = getLinkedQuestionsForFormula(f, no, state.questions);
                  const isHi = state.highlightFormulaId === f.id;
                  const mathHtml = renderFormulaMath(f);
                  const visual = FORMULA_CONCEPT_VISUALS[f.eq] || null;
                  return `
                    <article class="formula-rich-card vf-premium-card ${ch.theme} ${isHi ? "formula-pulse" : ""}" id="fcard-${escapeHtml(f.id)}" style="--f-accent:${ch.accent};--f-accent2:${vTheme.accent2};--f-grad:${vTheme.grad};--f-soft:${vTheme.soft}">
                      <div class="vf-card-header-band">
                        <div class="vf-card-head-left">
                          <span class="vf-ch-badge">CH ${String(no).padStart(2, "0")} · #${fIdx + 1}</span>
                          <h4>${escapeHtml(f.label)}</h4>
                        </div>
                        <button type="button" class="vf-listen-btn" data-vf-listen="${escapeHtml(f.id)}" title="Listen to formula &amp; board tip">&#128266;</button>
                      </div>

                      <div class="vf-card-body">
                        <div class="vf-eq-stage">
                          <div class="vf-eq-katex">${mathHtml}</div>
                        </div>

                        ${
                          visual
                            ? `<div class="vf-visual-strip" data-zoom="${escapeHtml(visual.src)}?v=13.5" title="Click to zoom HD diagram">
                                <img src="${escapeHtml(visual.src)}?v=13.5" alt="${escapeHtml(visual.cap)}" loading="lazy" />
                                <div class="vf-visual-cap"><span>&#128208; ${escapeHtml(visual.cap)}</span><span class="vf-zoom-tag">&#128269; Zoom</span></div>
                              </div>`
                            : ""
                        }

                        <div class="vf-info-pill units-pill">
                          <span class="vf-meta-tag">&#128207; Units &amp; Symbols</span>
                          <span class="vf-info-text">${escapeHtml(f.units)}</span>
                        </div>

                        <div class="vf-info-pill tip-pill">
                          <span class="vf-meta-tag tip">&#128161; CBSE Board Tip</span>
                          <span class="vf-info-text">${escapeHtml(f.whenToUse)}</span>
                        </div>

                        <div class="f-card-footer vf-premium-footer">
                          <span class="f-pyq-count">&#127919; ${linked.length} Verified PYQ${linked.length === 1 ? "" : "s"}</span>
                          <button type="button" class="f-practice-btn vf-grad-btn" data-practice-formula="${escapeHtml(f.id)}">
                            ${linked.length ? `Practice ${linked.length} PYQs &rarr;` : `Browse Ch ${no} &rarr;`}
                          </button>
                        </div>
                      </div>
                    </article>
                  `;
                })
                .join("")}
            </div>
          </div>
        `;
      })
      .filter(Boolean)
      .join("");

    contentHtml = sections || `<div class="empty-state">No formulas matched "${escapeHtml(state.vaultSearch)}".</div>`;
  } else if (state.vaultTab === "derivations") {
    const list = activeDerivations.filter(
      (d) => (!chFilter || String(d.ch) === String(chFilter)) && (!q || `${d.title} ${d.steps} ch ${d.ch}`.toLowerCase().includes(q))
    );
    contentHtml = `
      <div class="vault-grid">
        ${list
          .map((d) => {
            const ch = activeFormulasBank[d.ch];
            return `
              <div class="formula-rich-card" style="--f-accent:${ch?.accent || "#2563eb"}">
                <div class="f-card-top">
                  <span class="f-ch-pill">CH ${String(d.ch).padStart(2, "0")}</span>
                  <span class="badge badge-amber">${escapeHtml(d.freq)}</span>
                </div>
                <h4 style="margin:6px 0 8px;font-size:1.03rem;">${escapeHtml(d.title)}</h4>
                <div class="vf-tip-row">
                  <span class="vf-meta-tag tip">Derivation Roadmap</span>
                  <span>${escapeHtml(d.steps)}</span>
                </div>
                <div class="f-card-footer">
                  <span class="f-pyq-count">${escapeHtml(ch?.name || "")}</span>
                  <button type="button" class="f-practice-btn" data-vault-open-ch="${d.ch}">Practice Ch ${d.ch} PYQs &rarr;</button>
                </div>
              </div>
            `;
          })
          .join("")}
      </div>
    `;
  } else {
    const list = activeViva.filter((p) => !q || `${p.exp} ${p.apparatus} ${p.viva.join(" ")}`.toLowerCase().includes(q));
    contentHtml = `
      <div class="vault-grid">
        ${list
          .map(
            (p) => `
          <div class="formula-rich-card" style="--f-accent:#0d9488">
            <h4 style="margin:0 0 8px;font-size:1.04rem;">${escapeHtml(p.exp)}</h4>
            <div class="vf-units-row" style="margin-bottom:10px;">
              <span class="vf-meta-tag">Apparatus</span>
              <span>${escapeHtml(p.apparatus)}</span>
            </div>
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

  const chPills =
    `<button type="button" class="v-ch-pill ${chFilter === "" ? "active" : ""}" data-vault-ch="">All 14 ${isClass11 ? "Class XI" : "Class XII"} Chapters</button>` +
    Object.entries(activeFormulasBank)
      .map(
        ([no, ch]) =>
          `<button type="button" class="v-ch-pill ${String(chFilter) === String(no) ? "active" : ""}" style="--pill-c:${ch.accent}" data-vault-ch="${no}">Ch ${no}</button>`
      )
      .join("");

  const interactiveTabs = ["flashcards", "blitz", "diagrams", "audio"];
  const isInteractive = interactiveTabs.includes(state.vaultTab);
  const diagCount = state.questions.filter((item) => item.diagram_path).length;

  els.vaultRoot.innerHTML = `
    <div class="vault-toolbar">
      <div class="tabs" style="margin-bottom:0;flex-wrap:wrap;">
        <button type="button" class="tab-btn ${state.vaultTab === "formulas" ? "active" : ""}" data-vault-tab="formulas">Formulas (${totalFormulas})</button>
        <button type="button" class="tab-btn ${state.vaultTab === "flashcards" ? "active" : ""}" data-vault-tab="flashcards">&#127183; Flashcards</button>
        <button type="button" class="tab-btn ${state.vaultTab === "blitz" ? "active" : ""}" data-vault-tab="blitz">&#9889; 60s Blitz</button>
        <button type="button" class="tab-btn ${state.vaultTab === "diagrams" ? "active" : ""}" data-vault-tab="diagrams">&#128208; Diagrams (${diagCount})</button>
        <button type="button" class="tab-btn ${state.vaultTab === "audio" ? "active" : ""}" data-vault-tab="audio">&#127911; Audio Mode</button>
        <button type="button" class="tab-btn ${state.vaultTab === "derivations" ? "active" : ""}" data-vault-tab="derivations">Derivations (${activeDerivations.length})</button>
        <button type="button" class="tab-btn ${state.vaultTab === "viva" ? "active" : ""}" data-vault-tab="viva">Viva (${activeViva.length})</button>
      </div>
      ${!isInteractive ? `<input type="search" id="vaultSearchInput" class="vault-search" placeholder="Search formula, symbol, unit, or topic..." value="${escapeHtml(state.vaultSearch)}" />` : ""}
    </div>
    ${!["viva", "diagrams"].includes(state.vaultTab) ? `<div class="vault-ch-pills">${chPills}</div>` : ""}
    ${isInteractive ? `<div id="vaultInteractiveMount"></div>` : contentHtml}
  `;

  if (isInteractive) {
    const mountEl = els.vaultRoot.querySelector("#vaultInteractiveMount");
    if (state.vaultTab === "flashcards") {
      mountFlashcardsView({
        containerEl: mountEl,
        chapterFilter: state.vaultChapter,
        escapeHtml,
        showToast,
        onPracticeFormula: openFormulaLinkedQuestions
      });
    } else if (state.vaultTab === "blitz") {
      mountFormulaBlitzView({
        containerEl: mountEl,
        chapterFilter: state.vaultChapter,
        escapeHtml,
        showToast
      });
    } else if (state.vaultTab === "diagrams") {
      mountDiagramDrillView({
        containerEl: mountEl,
        questions: state.questions,
        escapeHtml,
        formatRichText,
        onOpenQuestion: (targetQ) => {
          state.activeFormulaFilter = null;
          els.formulaFilterBanner.classList.add("hidden");
          els.filterChapter.value = String(targetQ.chapter_no);
          populateTopicFilter();
          els.filterYear.value = String(targetQ.year);
          populateSetFilter();
          if (els.filterExamType) els.filterExamType.value = "";
  if (els.filterSet) els.filterSet.value = "";
          els.filterMarks.value = "";
          els.filterStatus.value = "";
          els.searchInput.value = targetQ.topic || "";
          els.mobileSearchInput.value = targetQ.topic || "";
          applyFilters(true);
          switchView("questions");
        }
      });
    } else if (state.vaultTab === "audio") {
      mountAudioRevisionView({
        containerEl: mountEl,
        questions: state.questions,
        chapterFilter: state.vaultChapter,
        escapeHtml,
        showToast
      });
    }
  }

  els.vaultRoot.querySelectorAll("[data-vault-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vaultTab = btn.getAttribute("data-vault-tab");
      renderVaultView();
    });
  });

  els.vaultRoot.querySelectorAll("[data-vault-ch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vaultChapter = btn.getAttribute("data-vault-ch");
      renderVaultView();
    });
  });

  els.vaultRoot.querySelectorAll("[data-practice-formula]").forEach((btn) => {
    btn.addEventListener("click", () => openFormulaLinkedQuestions(btn.getAttribute("data-practice-formula")));
  });

  els.vaultRoot.querySelectorAll("[data-vault-open-ch]").forEach((btn) => {
    btn.addEventListener("click", () => openFilteredQuestions({ chapter: btn.getAttribute("data-vault-open-ch") }));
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

  if (state.highlightFormulaId) {
    const target = document.getElementById(`fcard-${state.highlightFormulaId}`);
    if (target) setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "center" }), 120);
    state.highlightFormulaId = null;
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

function openAiForQuestion(q, mode = "chat") {
  state.aiContextQuestion = q;
  state.aiInitialMode = mode;
  switchView("aitutor");
}

function switchView(viewName, opts = {}) {
  state.activeView = viewName;
  els.viewDashboard.classList.toggle("hidden", viewName !== "dashboard");
  els.viewQuestions.classList.toggle("hidden", viewName !== "questions");
  if (els.viewNcert) els.viewNcert.classList.toggle("hidden", viewName !== "ncert");
  els.viewMockTest.classList.toggle("hidden", viewName !== "mocktest");
  els.viewVault.classList.toggle("hidden", viewName !== "vault");
  if (els.viewTheory) els.viewTheory.classList.toggle("hidden", viewName !== "theory");
  if (els.viewBoosters) els.viewBoosters.classList.toggle("hidden", viewName !== "boosters");
  els.viewAiTutor.classList.toggle("hidden", viewName !== "aitutor");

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
  } else if (viewName === "ncert") {
    mountNcertHub({
      containerEl: els.ncertHubRoot,
      getQuestions: () => state.questions,
      getRecords: () => state.records,
      formatRichText,
      escapeHtml,
      showToast,
      onAskAiQuestion: openAiForQuestion,
      onUpdateRecord: async (qid, patch) => {
        const cur = state.records[qid] || {};
        const nextRec = { ...cur, ...patch };
        state.records[qid] = nextRec;
        if (patch.status === "solved" && cur.status !== "solved") {
          incrementTodaySolvedCount();
        }
        if (state.user) {
          await saveUserRecord(state.user.uid, qid, patch, computeSummaryCounts());
        }
        showToast(
          patch.status === "solved"
            ? "Marked as Solved!"
            : patch.bookmarked === true
            ? "Added to Bookmarks!"
            : patch.bookmarked === false
            ? "Removed from Bookmarks."
            : "Progress updated."
        );
      }
    });
  } else if (viewName === "mocktest") {
    if (!mockController) {
      mockController = createMockTestController({
        containerEl: els.mockTestRoot,
        getQuestions: () => state.questions,
        getRecords: () => state.records,
        getUser: () => state.user,
        parseMcq,
        formatRichText,
        escapeHtml,
        showToast,
        onAskAiQuestion: openAiForQuestion
      });
    }
    mockController.mount();
  } else if (viewName === "vault") {
    if (opts.tab) state.vaultTab = String(opts.tab);
    if (opts.chapter !== undefined) state.vaultChapter = String(opts.chapter);
    if (opts.formulaId) {
      state.vaultTab = "formulas";
      state.highlightFormulaId = opts.formulaId;
    }
    renderVaultView();
  } else if (viewName === "theory") {
    mountTheoryHub({
      containerEl: els.theoryHubRoot,
      questions: state.questions,
      escapeHtml,
      showToast,
      onPracticeTopic: (chNo, kw) => {
        state.filters.chapter = chNo ? String(chNo) : "";
        state.filters.search = kw || "";
        state.page = 1;
        syncFilterControls();
        switchView("questions");
      }
    });
  } else if (viewName === "boosters") {
    mountBoardBoosters({
      containerEl: els.boostersRoot,
      escapeHtml,
      showToast
    });
  } else if (viewName === "aitutor") {
    const ctxQ = state.aiContextQuestion;
    const initMode = opts.mode || state.aiInitialMode || "chat";
    state.aiContextQuestion = null;
    state.aiInitialMode = "chat";
    mountAiTutorPanel({
      containerEl: els.aiTutorRoot,
      getQuestions: () => state.questions,
      getRecords: () => state.records,
      escapeHtml,
      showToast,
      initialQuestion: ctxQ,
      initialMode: initMode,
      compact: false
    });
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openFilteredQuestions({ chapter = "", year = "", status = "" } = {}) {
  state.activeFormulaFilter = null;
  if (els.formulaFilterBanner) els.formulaFilterBanner.classList.add("hidden");
  els.filterChapter.value = chapter;
  populateTopicFilter();
  els.filterTopic.value = "";
  els.filterYear.value = year;
  populateSetFilter();
  if (els.filterExamType) els.filterExamType.value = "";
  if (els.filterSet) els.filterSet.value = "";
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


function getTodaySolvedCount() {
  try {
    const data = JSON.parse(localStorage.getItem(TODAY_SOLVED_KEY) || "{}");
    return data.date === getTodayKey() ? Number(data.count || 0) : 0;
  } catch {
    return 0;
  }
}

function incrementTodaySolvedCount() {
  const today = getTodayKey();
  const cur = getTodaySolvedCount();
  localStorage.setItem(TODAY_SOLVED_KEY, JSON.stringify({ date: today, count: cur + 1 }));
}

function getExamDateStr() {
  return localStorage.getItem(EXAM_DATE_KEY) || "2027-02-20";
}

function renderExamCountdownPlanner() {
  if (!els.examDateInput || !els.cdDays) return;
  const dateStr = getExamDateStr();
  els.examDateInput.value = dateStr;

  const target = new Date(`${dateStr}T10:30:00`);
  const now = new Date();
  const diffMs = Math.max(0, target.getTime() - now.getTime());
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diffMs / (1000 * 60 * 60)) % 24);
  const mins = Math.floor((diffMs / (1000 * 60)) % 60);

  els.cdDays.textContent = String(days);
  els.cdHours.textContent = String(hours).padStart(2, "0");
  els.cdMins.textContent = String(mins).padStart(2, "0");

  const summary = computeSummaryCounts();
  const remaining = Math.max(0, state.questions.length - summary.solvedCount);
  const safeDays = Math.max(1, days);
  const dailyQuota = Math.max(3, Math.min(25, Math.ceil(remaining / safeDays)));
  const todayDone = getTodaySolvedCount();
  const pct = Math.min(100, Math.round((todayDone / dailyQuota) * 100));

  els.cdDailyQuota.textContent = `${dailyQuota} PYQs / day`;
  els.cdTodayDoneLbl.textContent = `${todayDone} / ${dailyQuota} done today`;
  els.cdTodayBar.style.width = `${pct}%`;

  const weakInfo = analyzeStudentWeakSpots(state.questions, state.records);
  const topWeak = weakInfo.weakest[0];
  if (topWeak) {
    els.cdFocusHint.innerHTML = `Priority Chapter: <strong>Ch ${topWeak.ch}: ${escapeHtml(topWeak.name)}</strong> (${topWeak.solved}/${topWeak.total} solved · ${remaining} PYQs remaining overall)`;
    els.cdFocusChapterBtn.dataset.focusCh = String(topWeak.ch);
  }
}

function renderDashboard() {
  renderExamCountdownPlanner();
  const total = state.questions.length;
  const summary = computeSummaryCounts();
  const { solvedCount, dueCount, bookmarkCount, notesCount, mcqAttempted, mcqCorrect, streakDays, predictedScore, errorSummary } = summary;
  const pct = total ? Math.round((solvedCount / total) * 100) : 0;

  const firstName = (state.user?.displayName || state.user?.email?.split("@")[0] || "Student").split(" ")[0];
  const hr = new Date().getHours();
  const timeGreet = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  els.dashGreeting.textContent = `${timeGreet}, ${firstName}!`;
  const heroTotalPill = document.getElementById("dashHeroTotalPill");
  if (heroTotalPill && total) heroTotalPill.textContent = `${total.toLocaleString()} Verified PYQs · 2023–2026`;
  els.dashSubtitle.textContent =
    solvedCount === 0
      ? "Choose any NCERT chapter below, start an AI-adaptive mock test, or explore colourful formula cards linked directly to PYQs."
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
    const totalMcqReady = state.questions.filter((q) => Number(q.marks) === 1).length;
    els.dashMcqVal.textContent = "—";
    els.dashMcqSub.textContent = `${totalMcqReady || 440} MCQs & A–R ready`;
  }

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

  renderDashboardCommandCenter({
    containerEl: document.getElementById("dashCommandCenter"),
    questions: state.questions,
    records: state.records,
    errorTagsList: ERROR_TAGS,
    errorSummary,
    dueCount,
    escapeHtml,
    showToast,
    onOpenChapterRescue: (chNo) => {
      state.filters.chapter = String(chNo || "");
      state.filters.year = "";
      state.filters.marks = "";
      state.filters.search = "";
      state.filters.status = chNo ? "unattempted" : "";
      state.page = 1;
      if (els.fChapter) els.fChapter.value = state.filters.chapter;
      if (els.fStatus) els.fStatus.value = state.filters.status;
      if (els.fSearch) els.fSearch.value = "";
      switchView("questions");
      renderQuestions();
      showToast(chNo ? `Rescue Drill loaded for Chapter ${chNo}!` : "PYQ Bank ready for practice!");
    },
    onOpenErrorTagDrill: (tag) => {
      const taggedIds = new Set(
        Object.entries(state.records)
          .filter(([, r]) => Array.isArray(r?.errorTags) && r.errorTags.includes(tag))
          .map(([id]) => id)
      );
      if (!taggedIds.size) {
        showToast(`No questions tagged with "${tag}" yet.`);
        return;
      }
      state.filters.chapter = "";
      state.filters.year = "";
      state.filters.marks = "";
      state.filters.status = "";
      state.filters.search = "";
      state.page = 1;
      switchView("questions");
      const firstQ = state.questions.find((q) => taggedIds.has(q.id));
      if (firstQ) {
        state.filters.chapter = String(firstQ.chapter_no);
        if (els.fChapter) els.fChapter.value = state.filters.chapter;
      }
      renderQuestions();
      showToast(`Drilling "${tag}" questions (${taggedIds.size} tagged)!`);
    },
    onOpenQuestionDirect: (q) => {
      state.filters.chapter = String(q.chapter_no);
      state.filters.year = String(q.year);
      state.filters.marks = "";
      state.filters.status = "";
      state.filters.search = q.topic || "";
      state.page = 1;
      if (els.fChapter) els.fChapter.value = state.filters.chapter;
      if (els.fYear) els.fYear.value = state.filters.year;
      if (els.fSearch) els.fSearch.value = state.filters.search;
      switchView("questions");
      renderQuestions();
      showToast(`Opened Daily Diagram Trap: ${q.year} Q${q.q_no}`);
    },
    onOpenDiagramDrill: () => {
      switchView("vault");
      setTimeout(() => {
        document.querySelector('[data-vtab="diagrams"]')?.click();
      }, 60);
    },
    onOpenTheoryHub: () => {
      switchView("theory");
    },
    onOpenDueReview: () => {
      openFilteredQuestions({ status: "due_review" });
    },
    onOpenMockTest: () => {
      switchView("mocktest");
    }
  });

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
    const sets = Array.isArray(q.all_sets) && q.all_sets.length ? q.all_sets : [q.set_code];
    for (const sc of sets) {
      if (!sc) continue;
      const key = `${q.year}|${q.exam_type}|${sc}`;
      if (!paperMap.has(key)) paperMap.set(key, { key, year: q.year, exam_type: q.exam_type, set_code: sc, count: 0 });
      paperMap.get(key).count++;
    }
  }
  const papers = [...paperMap.values()].sort((a, b) =>
    b.year !== a.year
      ? b.year - a.year
      : a.exam_type !== b.exam_type
      ? (a.exam_type === "Main" ? -1 : 1)
      : a.set_code.localeCompare(b.set_code)
  );
  els.dashYearGrid.innerHTML = papers
    .map(
      (p) => `
      <button type="button" class="paper-chip-card" data-open-year="${p.year}" data-open-set="${escapeHtml(p.key)}">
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

function populateSetFilter() {
  if (!els.filterSet) return;
  const selYear = els.filterYear.value;
  const selExam = els.filterExamType ? els.filterExamType.value : "";
  const prev = els.filterSet.value;
  const setMap = new Map();
  for (const q of state.questions) {
    if (selYear && String(q.year) !== selYear) continue;
    if (selExam && q.exam_type !== selExam) continue;
    const sets = Array.isArray(q.all_sets) && q.all_sets.length ? q.all_sets : [q.set_code];
    for (const sc of sets) {
      if (!sc) continue;
      const key = `${q.year}|${q.exam_type}|${sc}`;
      if (!setMap.has(key)) setMap.set(key, { key, year: q.year, exam_type: q.exam_type, set_code: sc, count: 0 });
      setMap.get(key).count++;
    }
  }
  const items = [...setMap.values()].sort((a, b) =>
    b.year !== a.year
      ? b.year - a.year
      : a.exam_type !== b.exam_type
      ? (a.exam_type === "Main" ? -1 : 1)
      : a.set_code.localeCompare(b.set_code)
  );
  els.filterSet.innerHTML =
    `<option value="">All Sets (${items.length})</option>` +
    items
      .map((p) => `<option value="${escapeHtml(p.key)}">${p.year} ${escapeHtml(p.exam_type)} · ${escapeHtml(p.set_code)} (${p.count} Qs)</option>`)
      .join("");
  if (setMap.has(prev)) els.filterSet.value = prev;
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
  const setVal = els.filterSet ? els.filterSet.value : "";
  const [setYr, setEt, setCode] = setVal ? setVal.split("|") : ["", "", ""];
  const marks = els.filterMarks.value;
  const status = els.filterStatus.value;
  const qText = els.searchInput.value.trim().toLowerCase();

  state.filtered = state.questions.filter((q) => {
    if (state.activeAssignment && !state.activeAssignment.ids.includes(q.id)) return false;
    if (state.activeFormulaFilter && !state.activeFormulaFilter.ids.has(q.id)) return false;
    if (ch && String(q.chapter_no) !== ch) return false;
    if (topic && q.topic !== topic) return false;
    if (year && String(q.year) !== year) return false;
    const examType = els.filterExamType ? els.filterExamType.value : "";
    if (examType) {
      if (q.exam_type !== examType) return false;
    } else if (!state.activeAssignment && !state.activeFormulaFilter) {
      if (q.exam_type === "NCERT Exercise" || q.exam_type === "NCERT Exemplar") return false;
    }
    if (setVal) {
      const qSets = Array.isArray(q.all_sets) && q.all_sets.length ? q.all_sets : [q.set_code];
      if (String(q.year) !== setYr || q.exam_type !== setEt || !qSets.includes(setCode)) return false;
    }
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
      const hay = [q.id, q.question_text, q.marking_scheme, q.chapter_name, q.topic, q.set_code, ...(q.all_sets || []), q.exam_type]
        .join(" ")
        .toLowerCase();
      if (!hay.includes(qText)) return false;
    }
    return true;
  });

  if (setVal && setCode) {
    state.filtered.sort((a, b) => {
      const qa = (a.set_q_map && a.set_q_map[setCode]) || Number(a.q_no) || 999;
      const qb = (b.set_q_map && b.set_q_map[setCode]) || Number(b.q_no) || 999;
      return qa - qb;
    });
  }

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
if (typeof window !== "undefined") {
  window.renderKatexSafe = renderKatexSafe;
  if (!window.__katexGlobalObserverInit) {
    window.__katexGlobalObserverInit = true;
    let __katexPending = new Set();
    let __katexTimer = null;
    const __katexObs = new MutationObserver((mutations) => {
      for (const m of mutations) {
        if (m.type === "childList" && m.addedNodes.length) {
          const target = m.target instanceof Element ? m.target : null;
          if (!target || target.closest(".katex, .katex-display, script, style, textarea, input")) continue;
          const txt = target.textContent || "";
          if (txt.includes("$") || txt.includes("\\(") || txt.includes("\\[")) {
            __katexPending.add(target);
          }
        }
      }
      if (__katexPending.size && !__katexTimer) {
        __katexTimer = setTimeout(() => {
          const batch = [...__katexPending];
          __katexPending.clear();
          __katexTimer = null;
          for (const node of batch) {
            if (node.isConnected) renderKatexSafe(node);
          }
        }, 60);
      }
    });
    if (document.body) {
      __katexObs.observe(document.body, { childList: true, subtree: true });
    }
  }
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
        ? `./${q.diagram_path}?v=13.5`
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
                ${(() => {
                  const activeSetVal = els.filterSet ? els.filterSet.value : "";
                  const activeSc = activeSetVal ? activeSetVal.split("|")[2] : "";
                  const dispSc = activeSc && q.set_q_map && q.set_q_map[activeSc] ? activeSc : q.set_code;
                  const dispQno = activeSc && q.set_q_map && q.set_q_map[activeSc] ? q.set_q_map[activeSc] : q.q_no;
                  const otherSets = (Array.isArray(q.all_sets) ? q.all_sets : []).filter((s) => s && s !== dispSc);
                  return `<span class="badge badge-gray badge-mono">Set ${escapeHtml(dispSc)} · Q${escapeHtml(dispQno)}${escapeHtml(q.q_sub || "")}</span>` +
                    (otherSets.length ? `<span class="badge badge-teal badge-mono" title="Shared across multiple CBSE sets in this series">Also in ${escapeHtml(otherSets.join(", "))}</span>` : "");
                })()}
                <span class="badge ${getMarksBadgeClass(q.marks)}">${escapeHtml(q.marks_label || q.marks + "M")}</span>
                ${qTypeMeta ? `<span class="badge qtype-badge ${qTypeMeta.cls}">${qTypeMeta.label}</span>` : ""}
                ${q.is_cross_chapter_or ? `<span class="badge badge-amber">Cross-Chapter OR</span>` : ""}
              </div>

              <div class="q-header-tools">
                <button type="button" class="icon-pill-btn ai-pill-btn" data-action="ask-ai-q" data-qid="${escapeHtml(q.id)}">&#10024; Ask AI</button>
                ${Number(q.marks) >= 2 ? `<button type="button" class="icon-pill-btn eval-pill-btn" data-action="eval-answer-q" data-qid="${escapeHtml(q.id)}">&#128248; Check Answer</button>` : ""}
                <button type="button" class="icon-pill-btn" data-action="open-calc-q" data-qid="${escapeHtml(q.id)}">&#129518; Calc</button>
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

            <!-- Progressive Smart Formula / Hint Box (linked to Formula Vault) -->
            <div class="hint-box hidden" id="hint-${escapeHtml(q.id)}">
              <div class="hint-title">Smart Formula &amp; Approach Hint (${escapeHtml(hintData.chapterName)})</div>
              <div class="hint-formulas">
                ${hintData.formulas
                  .map(
                    (f) => `
                  <div class="hint-f-card" style="--f-accent:${f.accent || "#d97706"}">
                    <div class="hint-f-head">
                      <strong>${escapeHtml(f.label)}</strong>
                      <button type="button" class="hint-vault-link" data-action="open-vault-formula" data-formula-id="${escapeHtml(f.id)}" data-ch="${f.chapterNo}">Open in Vault &rarr;</button>
                    </div>
                    <div class="hint-f-eq">${f.eq}</div>
                    <div class="hint-f-tip">${escapeHtml(f.whenToUse)}</div>
                  </div>
                `
                  )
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

            <div class="ai-sol-box hidden" id="ai-sol-${escapeHtml(q.id)}">
              <div class="ai-sol-head">
                <div class="ai-sol-title">
                  <strong>&#10024; AI Solution</strong>
                  <span class="ai-sol-status" id="ai-sol-status-${escapeHtml(q.id)}"></span>
                </div>
                <div class="ai-sol-head-actions">
                  <button type="button" class="ai-mini-act" data-action="speak-ai-sol" data-qid="${escapeHtml(q.id)}">&#128266; Listen</button>
                  <button type="button" class="ai-mini-act" data-action="copy-ai-sol" data-qid="${escapeHtml(q.id)}">&#128203; Copy</button>
                  <button type="button" class="ai-mini-act" data-action="refresh-ai-sol" data-qid="${escapeHtml(q.id)}">&#128260; Refresh</button>
                </div>
              </div>
              <div class="ai-sol-body" id="ai-sol-body-${escapeHtml(q.id)}"></div>
            </div>
          </div>

          <div class="q-card-footer">
            <div class="q-action-group">
              <button class="btn btn-secondary btn-sm" data-action="toggle-hint" data-qid="${escapeHtml(q.id)}">&#128161; Formula Hint</button>
              <button class="btn btn-primary btn-sm" data-action="toggle-ms" data-qid="${escapeHtml(q.id)}">
                ${allMsVisible ? "Hide Solution" : "View Marking Scheme"}
              </button>
              <button class="btn btn-secondary btn-sm ai-sol-trigger-btn ${getCachedAiSolution(q.id) ? "has-saved" : ""}" data-action="toggle-ai-sol" data-qid="${escapeHtml(q.id)}">
                &#10024; AI Solution
              </button>
              <button class="btn btn-secondary btn-sm" data-action="toggle-note" data-qid="${escapeHtml(q.id)}">
                ${noteVal || errTags.length ? "Edit Note" : "Add Note"}
              </button>
              <button class="btn btn-secondary btn-sm" data-action="toggle-doubts" data-qid="${escapeHtml(q.id)}">&#128172; Doubt Room</button>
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

          <div class="doubt-room-box hidden" id="doubt-box-${escapeHtml(q.id)}">
            <div class="doubt-room-head">
              <strong>&#128172; Peer &amp; Teacher Doubt Room</strong>
              <span class="badge badge-teal">Batch Discussion</span>
            </div>
            <div class="doubt-list" id="doubt-list-${escapeHtml(q.id)}">Loading doubts...</div>
            <div class="doubt-compose-row">
              <input type="text" id="doubt-input-${escapeHtml(q.id)}" class="doubt-input" placeholder="Ask a doubt or share a shortcut for this question..." />
              <button type="button" class="btn btn-primary btn-sm" data-action="post-doubt" data-qid="${escapeHtml(q.id)}">Post</button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  renderKatexSafe(els.questionList);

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


async function renderDoubtRoom(qid) {
  const listEl = document.getElementById(`doubt-list-${qid}`);
  if (!listEl) return;
  const doubts = await fetchQuestionDoubts(qid);
  const adminFlag = isAdminUser(state.user);
  const myUid = state.user?.uid || "guest";

  if (!doubts.length) {
    listEl.innerHTML = `<div class="doubt-empty">No doubts posted for this question yet. Ask the first doubt or share a helpful tip!</div>`;
    return;
  }

  listEl.innerHTML = doubts
    .map((d) => {
      const upvoted = (d.upvotes || []).includes(myUid);
      const canDelete = adminFlag || d.uid === myUid;
      const dateLbl = d.createdAt ? new Date(d.createdAt).toLocaleDateString() : "";
      return `
        <div class="doubt-item ${d.pinned ? "pinned" : ""}">
          <div class="doubt-item-top">
            <div class="doubt-author">
              <strong>${escapeHtml(d.authorName || "Student")}</strong>
              ${d.isAdmin ? `<span class="badge badge-teal">Teacher</span>` : ""}
              ${d.pinned ? `<span class="badge badge-amber">&#128204; Pinned Answer</span>` : ""}
            </div>
            <span class="doubt-date">${escapeHtml(dateLbl)}</span>
          </div>
          <div class="doubt-text">${escapeHtml(d.text)}</div>
          <div class="doubt-item-actions">
            <button type="button" class="doubt-act-btn ${upvoted ? "active" : ""}" data-action="upvote-doubt" data-qid="${escapeHtml(qid)}" data-did="${escapeHtml(d.id)}">&#128077; ${(d.upvotes || []).length}</button>
            ${adminFlag ? `<button type="button" class="doubt-act-btn" data-action="pin-doubt" data-qid="${escapeHtml(qid)}" data-did="${escapeHtml(d.id)}" data-pinned="${d.pinned ? "1" : "0"}">${d.pinned ? "Unpin" : "&#128204; Pin"}</button>` : ""}
            ${canDelete ? `<button type="button" class="doubt-act-btn danger" data-action="delete-doubt" data-qid="${escapeHtml(qid)}" data-did="${escapeHtml(d.id)}">Delete</button>` : ""}
          </div>
        </div>
      `;
    })
    .join("");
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

  if (action === "open-vault-formula") {
    const formulaId = btn.getAttribute("data-formula-id");
    const ch = btn.getAttribute("data-ch");
    switchView("vault", { chapter: ch, formulaId });
    return;
  }

  const qid = btn.getAttribute("data-qid");

  if (action === "ask-ai-q") {
    const q = state.questions.find((item) => item.id === qid);
    if (q) openAiForQuestion(q, "chat");
    return;
  }

  if (action === "eval-answer-q") {
    const q = state.questions.find((item) => item.id === qid);
    if (q) openAiForQuestion(q, "evaluator");
    return;
  }

  if (action === "open-calc-q") {
    const q = state.questions.find((item) => item.id === qid);
    calcDrawer?.open(q || null);
    return;
  }

  if (action === "toggle-doubts") {
    const box = document.getElementById(`doubt-box-${qid}`);
    if (box) {
      const hidden = box.classList.toggle("hidden");
      if (!hidden) await renderDoubtRoom(qid);
    }
    return;
  }

  if (action === "post-doubt") {
    const inp = document.getElementById(`doubt-input-${qid}`);
    const txt = inp ? inp.value.trim() : "";
    if (!txt) return;
    await postQuestionDoubt(qid, {
      uid: state.user?.uid || "guest",
      authorName: state.user?.displayName || state.user?.email?.split("@")[0] || "Student",
      isAdmin: isAdminUser(state.user),
      text: txt
    });
    if (inp) inp.value = "";
    await renderDoubtRoom(qid);
    showToast("Posted to Doubt Room!");
    return;
  }

  if (action === "upvote-doubt") {
    const did = btn.getAttribute("data-did");
    await upvoteDoubt(qid, did, state.user?.uid || "guest");
    await renderDoubtRoom(qid);
    return;
  }

  if (action === "pin-doubt") {
    const did = btn.getAttribute("data-did");
    const wasPinned = btn.getAttribute("data-pinned") === "1";
    await togglePinDoubt(qid, did, !wasPinned);
    await renderDoubtRoom(qid);
    showToast(wasPinned ? "Unpinned answer." : "Pinned verified teacher answer!");
    return;
  }

  if (action === "delete-doubt") {
    const did = btn.getAttribute("data-did");
    await deleteQuestionDoubt(qid, did);
    await renderDoubtRoom(qid);
    showToast("Doubt removed.");
    return;
  }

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

  if (action === "toggle-ai-sol") {
    const box = document.getElementById(`ai-sol-${qid}`);
    const bodyEl = document.getElementById(`ai-sol-body-${qid}`);
    const statusEl = document.getElementById(`ai-sol-status-${qid}`);
    const q = state.questions.find((item) => item.id === qid);
    if (!box || !bodyEl || !q) return;

    const isNowHidden = box.classList.toggle("hidden");
    btn.innerHTML = isNowHidden ? "&#10024; AI Solution" : "&#10024; Hide AI Solution";
    if (isNowHidden) return;

    // 1. Instant open from localStorage cache
    const localCached = getCachedAiSolution(qid);
    if (localCached?.text) {
      bodyEl.innerHTML = renderRichAiOutput(localCached.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
      renderKatexSafe(bodyEl);
      if (statusEl) statusEl.textContent = "Saved · Instant";
      btn.classList.add("has-saved");
      return;
    }

    // 2. Check shared cloud cache or generate fresh solution
    bodyEl.innerHTML = `<div class="ai-sol-loading"><span class="ai-sol-spinner"></span><span>Generating concise CBSE solution…</span></div>`;
    if (statusEl) statusEl.textContent = "Loading…";

    const cloudCached = await fetchCloudAiSolution(qid);
    if (cloudCached?.text) {
      saveCachedAiSolution(qid, cloudCached.text);
      bodyEl.innerHTML = renderRichAiOutput(cloudCached.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
      renderKatexSafe(bodyEl);
      if (statusEl) statusEl.textContent = "Saved · Instant";
      btn.classList.add("has-saved");
      return;
    }

    try {
      const res = await generateAndCacheQuestionAiSolution(q);
      bodyEl.innerHTML = renderRichAiOutput(res.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
      renderKatexSafe(bodyEl);
      if (statusEl) statusEl.textContent = "Saved for instant access";
      btn.classList.add("has-saved");
      saveCloudAiSolution(qid, res.text);
    } catch (err) {
      if (err && err.message === "DAILY_AI_LIMIT_REACHED") {
        bodyEl.innerHTML = `<div class="pro-inline-gate"><strong>⚡ Daily Free AI Limit (10/10) Reached</strong><p>Upgrade via UPI (<code>8293435307@upi</code>) for unlimited step-by-step AI solutions today.</p><button type="button" class="btn btn-primary btn-sm" data-open-pro-inline="ai">✦ Unlock Pro Unlimited</button></div>`;
        bodyEl.querySelector("[data-open-pro-inline]")?.addEventListener("click", () => openProUpgradeModal({ reason: "ai" }));
        if (statusEl) statusEl.textContent = "Daily limit reached";
      } else {
        bodyEl.innerHTML = `<p style="color:#dc2626;margin:0;">Could not load AI solution right now. Click Refresh to try again.</p>`;
        if (statusEl) statusEl.textContent = "";
      }
    }
    return;
  }

  if (action === "refresh-ai-sol") {
    const bodyEl = document.getElementById(`ai-sol-body-${qid}`);
    const statusEl = document.getElementById(`ai-sol-status-${qid}`);
    const q = state.questions.find((item) => item.id === qid);
    if (!bodyEl || !q || btn.dataset.refreshing === "1") return;

    // Background refresh: keep existing saved solution visible while updating!
    btn.dataset.refreshing = "1";
    btn.classList.add("is-loading");
    btn.innerHTML = "&#9203; Refreshing…";
    if (statusEl) statusEl.textContent = "Refreshing in background…";

    generateAndCacheQuestionAiSolution(q, { forceRefresh: true })
      .then((res) => {
        if (document.body.contains(bodyEl)) {
          bodyEl.innerHTML = renderRichAiOutput(res.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
          renderKatexSafe(bodyEl);
          if (statusEl) statusEl.textContent = "Updated just now";
        }
        saveCloudAiSolution(qid, res.text);
        showToast("AI Solution refreshed & saved!");
      })
      .catch(() => {
        if (statusEl && document.body.contains(statusEl)) statusEl.textContent = "Refresh failed";
        showToast("Could not refresh AI solution right now.");
      })
      .finally(() => {
        btn.dataset.refreshing = "0";
        btn.classList.remove("is-loading");
        btn.innerHTML = "&#128260; Refresh";
      });
    return;
  }

  if (action === "copy-ai-sol") {
    const cached = getCachedAiSolution(qid);
    if (cached?.text) {
      navigator.clipboard?.writeText(cached.text);
      showToast("AI Solution copied!");
    }
    return;
  }

  if (action === "speak-ai-sol") {
    if (btn.dataset.playing === "1") {
      stopHumanAiVoice();
      return;
    }
    const cached = getCachedAiSolution(qid);
    if (!cached?.text) return;
    speakWithHumanAiVoice({
      text: cached.text,
      voiceName: getSelectedTtsVoice(),
      useHumanAi: true,
      showToast,
      onLoading: () => {
        btn.dataset.playing = "1";
        btn.classList.add("is-loading");
        btn.innerHTML = "&#9203; Loading…";
      },
      onStart: () => {
        btn.dataset.playing = "1";
        btn.classList.remove("is-loading");
        btn.classList.add("is-playing");
        btn.innerHTML = "&#9209; Stop";
      },
      onEnd: () => {
        btn.dataset.playing = "0";
        btn.classList.remove("is-loading", "is-playing");
        btn.innerHTML = "&#128266; Listen";
      }
    });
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
    if (isCorrect && current.status !== "solved") incrementTodaySolvedCount();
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
    if (nextStatus === "solved" && current.status !== "solved") incrementTodaySolvedCount();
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

function syncClassSwitcherUI() {
  const is11 = state.activeClass === "11";
  window.__ACTIVE_CLASS__ = state.activeClass;
  const titleEl = document.getElementById("brandClassTitle");
  const subEl = document.getElementById("brandClassSub");
  if (titleEl) titleEl.textContent = is11 ? "CBSE Class XI Physics" : "CBSE Class XII Physics";
  if (subEl) subEl.textContent = is11 ? "NCERT Exemplar, KVS & Starter Bank" : "2023–2026 Verified PYQ Hub";
  document.querySelectorAll("[data-class-level]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.classLevel === state.activeClass);
  });
}

async function ensureQuestionsLoaded(forceReload = false) {
  if (state.questionsLoaded && !forceReload) return;
  syncClassSwitcherUI();
  const { questions } = await fetchAllQuestions(state.activeClass);
  state.questions = questions;
  state.questionsLoaded = true;
  populateChapterFilter();
  populateTopicFilter();
  populateYearFilter();
  populateSetFilter();
}

async function switchActiveClass(newClass) {
  const target = String(newClass) === "11" ? "11" : "12";
  if (target === state.activeClass) return;
  state.activeClass = target;
  try { localStorage.setItem(CLASS_LEVEL_KEY, target); } catch {}
  syncClassSwitcherUI();
  // Reset active filters cleanly for the newly selected class
  if (els.chapterFilter) els.chapterFilter.value = "";
  if (els.topicFilter) els.topicFilter.value = "";
  if (els.yearFilter) els.yearFilter.value = "";
  if (els.setFilter) els.setFilter.value = "";
  if (els.marksFilter) els.marksFilter.value = "";
  if (els.statusFilter) els.statusFilter.value = "";
  if (els.searchInput) els.searchInput.value = "";
  if (els.mobileSearchInput) els.mobileSearchInput.value = "";
  state.activeFormulaFilter = null;
  state.page = 1;
  try {
    await ensureQuestionsLoaded(true);
    applyFilters(true);
    switchView(state.activeView || "dashboard");
    showToast(
      target === "11"
        ? `Switched to Class XI Physics (${state.questions.length} Verified Competency Qs)`
        : `Switched to Class XII Physics (${state.questions.length} Verified PYQs)`
    );
  } catch (err) {
    showToast("Could not switch class bank: " + err.message);
  }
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

  const authFallbackTimer = setTimeout(() => {
    if (!state.user && !els.authCheckingBox.classList.contains("hidden")) {
      showAuthGate();
    }
  }, 2500);

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-class-level]").forEach((btn) => {
    btn.addEventListener("click", () => switchActiveClass(btn.dataset.classLevel));
  });
  syncClassSwitcherUI();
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

  // v9.0 Instant Smart Dashboard Search & Trending Chips
  const runDashQuickSearch = (queryStr) => {
    const qVal = String(queryStr || "").trim();
    state.filters.chapter = "";
    state.filters.year = "";
    state.filters.marks = "";
    state.filters.status = "";
    state.filters.search = qVal;
    state.page = 1;
    if (els.fChapter) els.fChapter.value = "";
    if (els.fYear) els.fYear.value = "";
    if (els.fMarks) els.fMarks.value = "";
    if (els.fStatus) els.fStatus.value = "";
    if (els.fSearch) els.fSearch.value = qVal;
    if (els.mobileSearchInput) els.mobileSearchInput.value = qVal;
    switchView("questions");
    renderQuestions();
    if (qVal) showToast(`Showing PYQs matching "${qVal}"`);
  };
  document.getElementById("dashQuickSearchForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("dashQuickSearchInput");
    runDashQuickSearch(inp?.value || "");
  });
  document.querySelectorAll("[data-dash-q]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const term = chip.getAttribute("data-dash-q") || "";
      const inp = document.getElementById("dashQuickSearchInput");
      if (inp) inp.value = term;
      runDashQuickSearch(term);
    });
  });
  if (els.dashMockBtn) els.dashMockBtn.addEventListener("click", () => switchView("mocktest"));
  els.dashMcqDrillBtn.addEventListener("click", () => openFilteredQuestions({ status: "mcq_only" }));
  if (els.dashAiBtn) els.dashAiBtn.addEventListener("click", () => switchView("aitutor"));

  calcDrawer = initCalcScratchpadDrawer({ showToast });
  if (els.globalCalcBtn) els.globalCalcBtn.addEventListener("click", () => calcDrawer.toggle());

  if (els.examDateInput) {
    els.examDateInput.addEventListener("change", () => {
      if (els.examDateInput.value) {
        localStorage.setItem(EXAM_DATE_KEY, els.examDateInput.value);
        renderExamCountdownPlanner();
        showToast("Board Exam Countdown updated!");
      }
    });
  }
  if (els.cdFocusChapterBtn) {
    els.cdFocusChapterBtn.addEventListener("click", () => {
      const ch = els.cdFocusChapterBtn.dataset.focusCh || "9";
      openFilteredQuestions({ chapter: ch, status: "unattempted" });
    });
  }
  if (els.cdOpenEvalBtn) {
    els.cdOpenEvalBtn.addEventListener("click", () => switchView("aitutor", { mode: "evaluator" }));
  }
  if (!countdownTimer) {
    countdownTimer = setInterval(() => {
      if (state.activeView === "dashboard") renderExamCountdownPlanner();
    }, 60000);
  }

  document.querySelectorAll("[data-pt-tool]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tool = btn.getAttribute("data-pt-tool");
      if (tool === "calc") calcDrawer.open();
      else if (tool === "evaluator") switchView("aitutor", { mode: "evaluator" });
      else if (tool === "derivations") openDerivationBuilderModal({ escapeHtml, showToast });
      else if (tool === "pdf_export") openPrintablePdfModal({ questions: state.questions, records: state.records, escapeHtml, showToast });
      else if (tool === "live_battle") openLiveBattleModal({ questions: state.questions, user: state.user, escapeHtml, showToast });
      else if (tool === "srs_queue") openDailyRevisionQueueModal({ questions: state.questions, records: state.records, escapeHtml, showToast });
      else if (tool === "num_trainer") openNumericalTrainerModal({ escapeHtml, showToast });
      else if (tool === "study_planner") openStudyPlannerModal({ questions: state.questions, records: state.records, escapeHtml, showToast });
      else if (tool === "cheat_sheet") openCheatSheetModal({ escapeHtml });
      else if (tool === "focus_timer") openFocusTimerModal({ escapeHtml, showToast });
      else if (tool === "progress_card") {
        openProgressCardModal({
          user: state.user,
          questions: state.questions,
          records: state.records,
          summary: computeSummaryCounts(),
          escapeHtml,
          showToast
        });
      } else switchView("vault", { tab: tool });
    });
  });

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
    state.activeFormulaFilter = null;
    els.formulaFilterBanner.classList.add("hidden");
    els.filterChapter.value = "";
    populateTopicFilter();
    els.filterYear.value = card.getAttribute("data-open-year");
    populateSetFilter();
    if (els.filterSet) els.filterSet.value = card.getAttribute("data-open-set") || "";
    els.filterMarks.value = "";
    els.filterStatus.value = "";
    els.searchInput.value = "";
    els.mobileSearchInput.value = "";
    applyFilters(true);
    switchView("questions");
  });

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

  if (els.exitFormulaFilterBtn) {
    els.exitFormulaFilterBtn.addEventListener("click", () => {
      state.activeFormulaFilter = null;
      els.formulaFilterBanner.classList.add("hidden");
      applyFilters(true);
    });
  }
  if (els.backToVaultBtn) {
    els.backToVaultBtn.addEventListener("click", () => switchView("vault"));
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
    state.activeFormulaFilter = null;
    els.formulaFilterBanner.classList.add("hidden");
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
  els.filterYear.addEventListener("change", () => {
    populateSetFilter();
    applyFilters(true);
  });
  if (els.filterExamType) {
    els.filterExamType.addEventListener("change", () => {
      populateSetFilter();
      applyFilters(true);
    });
  }
  if (els.filterSet) {
    els.filterSet.addEventListener("change", () => applyFilters(true));
  }
  els.filterMarks.addEventListener("change", () => applyFilters(true));
  els.filterStatus.addEventListener("change", () => applyFilters(true));
  els.searchInput.addEventListener("input", () => {
    els.mobileSearchInput.value = els.searchInput.value;
    applyFilters(true);
  });

  els.resetFiltersBtn.addEventListener("click", () => {
    state.activeFormulaFilter = null;
    els.formulaFilterBanner.classList.add("hidden");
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
    syncUsageUser(user);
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
    const errEl = document.getElementById("authError");
    if (errEl) {
      errEl.hidden = false;
      errEl.innerHTML = `
        <div style="margin-bottom:10px;">
          <strong>Cloud login temporarily unreachable</strong> (network/CDN blocked: ${escapeHtml(err?.message || "Connection failed")}).
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:8px;">
          <button type="button" id="retryCloudAuthBtn" class="btn btn-secondary btn-sm" style="background:#fff;color:#0f172a;border:none;font-weight:700;">&#128260; Retry Cloud Login</button>
          <button type="button" id="enterOfflineModeBtn" class="btn btn-primary btn-sm" style="font-weight:700;">&#128214; Continue in Offline Study Mode</button>
        </div>
      `;
      errEl.querySelector("#retryCloudAuthBtn")?.addEventListener("click", () => {
        resetFirebaseRetry();
        errEl.hidden = true;
        init();
      });
      errEl.querySelector("#enterOfflineModeBtn")?.addEventListener("click", async () => {
        const guest = enterOfflineStudyMode();
        errEl.hidden = true;
        await onUserAuthenticated(guest);
        showToast("Opened in Offline Study Mode — all 1,150 PYQs, 26 Theory Notes & Diagrams are ready!");
      });
    } else {
      showAuthError("Firebase connection issue: " + err.message);
    }
  }
}

init();
