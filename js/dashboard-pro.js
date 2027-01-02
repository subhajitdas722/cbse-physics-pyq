/**
 * CBSE Class XII Physics (042) — Futuristic Quantum Command Center Dashboard (v9.0)
 * Modules:
 *  0. AI Next-Best-Action Study Copilot & Board Readiness Engine (#dashAiCopilot)
 *  1. Interactive Focus Lens Bar (All | Score & Sprint | 14-Ch Heatmap | Mistake DNA | 2027 Predictor)
 *  2. Live 0-70 CBSE Board Score Predictor Gauge + 5-Unit Mastery Breakdown
 *  3. Daily 10-Minute Board Warm-Up Sprint (1 MCQ + 1 Formula Recall + 1 Diagram Trap)
 *  4. Interactive 14-Chapter Mastery Heatmap (Per-Chapter Progress Bars + 1-Click Rescue Drill)
 *  5. Mistake DNA Analytics Chart (Top Mark-Leak Analytics + 1-Click Fix Drill)
 *  6. 2027 Upcoming Board Exam High-Yield Topic Intelligence & Official Syllabus
 */

import { getActiveChapterFormulas, renderFormulaMath } from "./physics-vault.js?v=13.5";

function safeTruncateLatex(str, maxLen) {
  const s = String(str || "").trim();
  if (s.length <= maxLen) return s;
  let cut = maxLen;
  // Never slice in the middle of an inline $...$ expression
  let inMath = false;
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "$" && s[i - 1] !== "\\") inMath = !inMath;
    if (i >= maxLen && !inMath) {
      cut = i + 1;
      break;
    }
  }
  return cut >= s.length ? s : s.slice(0, cut).trimEnd() + "…";
}

function renderDashboardKatex(el, attempt = 0) {
  if (!el) return;
  if (typeof window.renderKatexSafe === "function") {
    window.renderKatexSafe(el);
    return;
  }
  if (typeof window.renderMathInElement === "function") {
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "option"],
        throwOnError: false,
        strict: "ignore"
      });
    } catch (_) {}
    return;
  }
  if (attempt < 15) setTimeout(() => renderDashboardKatex(el, attempt + 1), 200);
}

import { computeUpcomingImportantTopics, openOfficialSyllabusModal } from "./theory-hub.js?v=13.5";

const CBSE_CHAPTER_WEIGHT_70 = {
  1: { short: "Charges & Fields", wt: 5.5, unit: "Electrostatics" },
  2: { short: "Potential & Cap.", wt: 5.5, unit: "Electrostatics" },
  3: { short: "Current Elec.", wt: 5.0, unit: "Current & Mag" },
  4: { short: "Moving Charges", wt: 5.0, unit: "Current & Mag" },
  5: { short: "Magnetism", wt: 3.0, unit: "Current & Mag" },
  6: { short: "EMI", wt: 4.5, unit: "EMI & AC" },
  7: { short: "AC Circuits", wt: 4.5, unit: "EMI & AC" },
  8: { short: "EM Waves", wt: 3.0, unit: "EMI & AC" },
  9: { short: "Ray Optics", wt: 9.0, unit: "Optics" },
  10: { short: "Wave Optics", wt: 6.0, unit: "Optics" },
  11: { short: "Dual Nature", wt: 4.0, unit: "Modern & Semi" },
  12: { short: "Atoms", wt: 4.0, unit: "Modern & Semi" },
  13: { short: "Nuclei", wt: 4.0, unit: "Modern & Semi" },
  14: { short: "Semiconductors", wt: 7.0, unit: "Modern & Semi" }
};

const TARGET_SCORE_KEY = "cbse_phy_target_score_v56";
const WARMUP_STATE_KEY = "cbse_phy_daily_warmup_v56";
const ACTIVITY_DAYS_KEY = "cbse_phy_activity_days_v56";
const LENS_STATE_KEY = "cbse_phy_dash_lens_v84";

function getTodayIso() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function getSavedTargetScore() {
  const v = Number(localStorage.getItem(TARGET_SCORE_KEY));
  return v >= 40 && v <= 70 ? v : 65;
}

function saveTargetScore(val) {
  const v = Math.max(40, Math.min(70, Number(val) || 65));
  localStorage.setItem(TARGET_SCORE_KEY, String(v));
  return v;
}

function getActiveLens() {
  try {
    return sessionStorage.getItem(LENS_STATE_KEY) || "all";
  } catch {
    return "all";
  }
}

function saveActiveLens(lens) {
  try {
    sessionStorage.setItem(LENS_STATE_KEY, lens);
  } catch {
    // ignore
  }
}

function getWarmupState() {
  const today = getTodayIso();
  try {
    const raw = JSON.parse(localStorage.getItem(WARMUP_STATE_KEY) || "{}");
    if (raw.date === today) return raw;
  } catch {
    // ignore
  }
  return { date: today, mcqDone: false, mcqPick: "", formulaDone: false, diagramDone: false };
}

function saveWarmupState(next) {
  try {
    localStorage.setItem(WARMUP_STATE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

function recordTodayActivity() {
  const today = getTodayIso();
  try {
    const arr = JSON.parse(localStorage.getItem(ACTIVITY_DAYS_KEY) || "[]");
    if (!arr.includes(today)) {
      arr.push(today);
      localStorage.setItem(ACTIVITY_DAYS_KEY, JSON.stringify(arr.slice(-30)));
    }
  } catch {
    // ignore
  }
}

function getRecentActivityDays(count = 14) {
  let set = new Set();
  try {
    set = new Set(JSON.parse(localStorage.getItem(ACTIVITY_DAYS_KEY) || "[]"));
  } catch {
    // ignore
  }
  const today = new Date();
  const days = [];
  for (let i = count - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    days.push({
      iso,
      label: d.toLocaleDateString(undefined, { month: "short", day: "numeric" }),
      active: set.has(iso)
    });
  }
  return days;
}

function parseSimpleMcq(q) {
  const raw = String(q?.question_text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const optRegex = /\(([A-Da-d])\)\s*([\s\S]*?)(?=\([A-Da-d]\)|$)/g;
  const opts = [];
  let firstIdx = raw.length;
  let m;
  while ((m = optRegex.exec(raw)) !== null) {
    if (m.index < firstIdx) firstIdx = m.index;
    opts.push({ key: m[1].toUpperCase(), text: m[2].trim().slice(0, 110) });
  }
  const stem = raw.slice(0, firstIdx).trim();
  const ms = String(q?.marking_scheme || "");
  const ansMatch = ms.match(/\(([A-Da-d])\)|\bOption\s+([A-Da-d])\b|^\s*([A-Da-d])[.)\s]/i);
  const correctKey = (ansMatch?.[1] || ansMatch?.[2] || ansMatch?.[3] || "").toUpperCase();
  return { stem, opts: opts.slice(0, 4), correctKey };
}

function computeBoardPrediction(questions, records) {
  const chStats = [];
  let weightedScore = 0;

  for (let chNo = 1; chNo <= 14; chNo++) {
    const chQs = questions.filter((q) => Number(q.chapter_no) === chNo);
    let solved = 0;
    let revise = 0;
    let mcqAtt = 0;
    let mcqRight = 0;

    for (const q of chQs) {
      const r = records[q.id];
      if (r?.status === "solved") solved++;
      else if (r?.status === "revise") revise++;
      if (r?.mcqChoice) {
        mcqAtt++;
        if (r.mcqCorrect) mcqRight++;
      }
    }

    const total = chQs.length;
    const rawMastery = total ? Math.min(1, (solved + revise * 0.42) / total) : 0;
    const accFactor = mcqAtt >= 2 ? 0.85 + 0.15 * (mcqRight / mcqAtt) : 1.0;
    const effectivePct = Math.round(rawMastery * accFactor * 100);
    const meta = CBSE_CHAPTER_WEIGHT_70[chNo] || { short: `Chapter ${chNo}`, wt: 5, unit: "Physics" };
    const earnedMarks = meta.wt * (effectivePct / 100);
    const potentialGain = meta.wt - earnedMarks;
    weightedScore += earnedMarks;

    chStats.push({
      no: chNo,
      short: meta.short,
      unit: meta.unit,
      fullName: chQs[0]?.chapter_name || meta.short,
      wt: meta.wt,
      total,
      solved,
      revise,
      pct: total ? Math.round((solved / total) * 100) : 0,
      effectivePct,
      earnedMarks,
      potentialGain
    });
  }

  // Group into 5 CBSE Unit Pillars
  const unitOrder = ["Electrostatics", "Current & Mag", "EMI & AC", "Optics", "Modern & Semi"];
  const unitStats = unitOrder.map((uName) => {
    const members = chStats.filter((c) => c.unit === uName);
    const totalWt = members.reduce((s, c) => s + c.wt, 0);
    const earned = members.reduce((s, c) => s + c.earnedMarks, 0);
    const pct = totalWt ? Math.round((earned / totalWt) * 100) : 0;
    return { name: uName, totalWt, earned, pct };
  });

  const predicted = Math.min(70, Math.round(weightedScore));
  const bestRoi = [...chStats]
    .filter((c) => c.total > 0 && c.pct < 90)
    .sort((a, b) => b.potentialGain - a.potentialGain)
    .slice(0, 2);

  let tier = { label: "Foundation Stage", color: "#ef4444", rank: "Quantum Initiate" };
  if (predicted >= 63) tier = { label: "95%+ Topper Zone", color: "#10b981", rank: "Board Topper 95%" };
  else if (predicted >= 52) tier = { label: "Distinction Track", color: "#38bdf8", rank: "Field Master" };
  else if (predicted >= 35) tier = { label: "Board Ready Track", color: "#f59e0b", rank: "Wave Explorer" };

  return { predicted, tier, chStats, unitStats, bestRoi };
}

function renderAiStudyCopilot({
  questions,
  records,
  predicted,
  tier,
  bestRoi,
  topLeak,
  dueCount,
  warmupDoneCount,
  escapeHtml,
  onOpenChapterRescue,
  onOpenErrorTagDrill,
  onOpenDueReview,
  onOpenMockTest,
  onOpenTheoryHub
}) {
  const copilotEl = document.getElementById("dashAiCopilot");
  const rankEl = document.getElementById("dashRankTierVal");
  const readyMiniEl = document.getElementById("dashReadinessMiniVal");

  const readinessPct = Math.min(100, Math.round((predicted / 70) * 100));
  if (rankEl) rankEl.textContent = tier.rank;
  if (readyMiniEl) readyMiniEl.textContent = `${readinessPct}%`;
  if (!copilotEl) return;

  const topCh = bestRoi[0];
  let missionTitle = "";
  let missionDesc = "";
  let missionCta = "";
  let missionAction = "rescue";

  if (dueCount > 0) {
    missionTitle = `Clear ${dueCount} Spaced-Repetition Review${dueCount === 1 ? "" : "s"}`;
    missionDesc = `Memory retention drops after 48 hours. Clearing your due queue locks in recent derivations and protects your ${predicted}/70 score.`;
    missionCta = `Clear ${dueCount} Due Now`;
    missionAction = "due";
  } else if (topLeak && topLeak.count >= 2) {
    missionTitle = `Eliminate Your #1 Mark-Leak: ${topLeak.tag}`;
    missionDesc = `${topLeak.tag} appears in ${topLeak.count} of your tagged mistakes. A focused 10-minute fix drill directly raises your board accuracy.`;
    missionCta = `Fix ${topLeak.tag}`;
    missionAction = "leak";
  } else if (topCh) {
    missionTitle = `High-ROI Boost: Ch ${topCh.no} ${topCh.short} (+${topCh.potentialGain.toFixed(1)}M potential)`;
    missionDesc = `Carries ${topCh.wt} marks in the CBSE 042 blueprint and is currently at ${topCh.pct}%. Solving 5 PYQs here gives the fastest jump toward your target.`;
    missionCta = `Launch Ch ${topCh.no} Rescue`;
    missionAction = "rescue";
  } else {
    missionTitle = `Run a Full 70-Mark CBSE Board Simulation`;
    missionDesc = `Your chapter mastery is looking strong! Test your exam temperament under real 3-hour CBSE Section A–E conditions.`;
    missionCta = `Start 70M Mock`;
    missionAction = "mock";
  }

  copilotEl.innerHTML = `
    <div class="copilot-card-v84">
      <div class="copilot-left">
        <div class="copilot-badge-row">
          <span class="copilot-ai-badge"><i class="dash-pulse-dot"></i> AI STUDY COPILOT · NEXT BEST ACTION</span>
          <span class="copilot-readiness-chip">Board Readiness: <strong>${readinessPct}%</strong></span>
          <span class="copilot-warmup-chip">Daily Sprint: <strong>${warmupDoneCount}/3</strong></span>
        </div>
        <h3 class="copilot-title">${escapeHtml(missionTitle)}</h3>
        <p class="copilot-desc">${escapeHtml(missionDesc)}</p>
        <div class="copilot-mode-pills">
          <button type="button" class="copilot-pill" data-cp-mode="weakest">&#127919; Weakest Chapter${topCh ? ` (Ch ${topCh.no})` : ""}</button>
          <button type="button" class="copilot-pill" data-cp-mode="sprint">&#9889; Jump to Daily Sprint</button>
          <button type="button" class="copilot-pill" data-cp-mode="theory">&#128214; Daily Theory Hub</button>
          <button type="button" class="copilot-pill" data-cp-mode="mock">&#128221; 70M Exam Mode</button>
        </div>
      </div>
      <div class="copilot-right">
        <button type="button" class="copilot-launch-btn" id="cpPrimaryLaunchBtn">
          <span>${escapeHtml(missionCta)}</span>
          <span class="cp-arrow">&rarr;</span>
        </button>
      </div>
    </div>
  `;

  copilotEl.querySelector("#cpPrimaryLaunchBtn")?.addEventListener("click", () => {
    if (missionAction === "due") onOpenDueReview?.();
    else if (missionAction === "leak" && topLeak) onOpenErrorTagDrill?.(topLeak.tag);
    else if (missionAction === "mock") onOpenMockTest?.();
    else onOpenChapterRescue?.(topCh ? String(topCh.no) : "");
  });

  copilotEl.querySelectorAll("[data-cp-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.getAttribute("data-cp-mode");
      if (mode === "weakest") onOpenChapterRescue?.(topCh ? String(topCh.no) : "");
      else if (mode === "theory") onOpenTheoryHub?.();
      else if (mode === "mock") onOpenMockTest?.();
      else if (mode === "sprint") {
        const el = document.querySelector(".cc-warmup-card");
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });
}

export function renderDashboardCommandCenter(args) {
  const {
    containerEl,
    questions,
    records,
    errorTagsList,
    errorSummary,
    dueCount = 0,
    escapeHtml,
    showToast,
    onOpenChapterRescue,
    onOpenErrorTagDrill,
    onOpenQuestionDirect,
    onOpenDiagramDrill,
    onOpenTheoryHub,
    onOpenDueReview,
    onOpenMockTest
  } = args;

  if (!containerEl) return;

  const { predicted, tier, chStats, unitStats, bestRoi } = computeBoardPrediction(questions, records);
  const targetScore = getSavedTargetScore();
  const gapToTarget = Math.max(0, targetScore - predicted);
  const activeLens = getActiveLens();

  const arcLen = 226.19;
  const gaugeOffset = arcLen - (predicted / 70) * arcLen;

  const today = getTodayIso();
  const seed = hashSeed(`cbse-phy-warmup-${today}`);

  const mcqPool = questions.filter((q) => {
    const parsed = parseSimpleMcq(q);
    return Number(q.marks) === 1 && parsed.opts.length === 4 && parsed.correctKey;
  });
  const dailyMcqQ = mcqPool.length ? mcqPool[seed % mcqPool.length] : null;
  const dailyMcq = dailyMcqQ ? parseSimpleMcq(dailyMcqQ) : null;

  const allFormulas = [];
  for (const [chNo, ch] of Object.entries(getActiveChapterFormulas())) {
    for (const f of ch.formulas) {
      allFormulas.push({ ...f, chNo: Number(chNo), chName: ch.name });
    }
  }
  const dailyFormula = allFormulas.length ? allFormulas[(seed >> 3) % allFormulas.length] : null;

  const diagPool = questions.filter((q) => q.diagram_path);
  const dailyDiag = diagPool.length ? diagPool[(seed >> 5) % diagPool.length] : null;

  const warmup = getWarmupState();
  const warmupDoneCount = (warmup.mcqDone ? 1 : 0) + (warmup.formulaDone ? 1 : 0) + (warmup.diagramDone ? 1 : 0);
  const activityDays = getRecentActivityDays(14);

  const dnaRows = (errorTagsList || [])
    .map((tag) => ({ tag, count: Number(errorSummary?.[tag] || 0) }))
    .sort((a, b) => b.count - a.count);
  const totalDna = dnaRows.reduce((s, r) => s + r.count, 0);
  const wrongMcqCount = Object.values(records || {}).filter((r) => r?.mcqChoice && r?.mcqCorrect === false).length;
  const topLeak = dnaRows[0]?.count > 0 ? dnaRows[0] : null;
  const upcomingTopics = computeUpcomingImportantTopics(questions).slice(0, 8);

  // Render the AI Next-Best-Action Study Copilot right below the Hero
  renderAiStudyCopilot({
    questions,
    records,
    predicted,
    tier,
    bestRoi,
    topLeak,
    dueCount,
    warmupDoneCount,
    escapeHtml,
    onOpenChapterRescue,
    onOpenErrorTagDrill,
    onOpenDueReview,
    onOpenMockTest,
    onOpenTheoryHub
  });

  const showScoreSprint = activeLens === "all" || activeLens === "overview";
  const showHeatmap = activeLens === "all" || activeLens === "heatmap";
  const showDna = activeLens === "all" || activeLens === "dna";
  const showUpcoming = activeLens === "all" || activeLens === "predictor";

  containerEl.innerHTML = `
    <!-- FUTURISTIC FOCUS LENS BAR (v9.0) -->
    <div class="cc-lens-bar" role="tablist" aria-label="Dashboard intelligence views">
      <div class="cc-lens-title">
        <span class="cc-lens-kicker">&#10024; INTELLIGENCE WORKSPACE</span>
      </div>
      <div class="cc-lens-tabs">
        <button type="button" class="cc-lens-tab ${activeLens === "all" ? "active" : ""}" data-cc-lens="all">All Modules</button>
        <button type="button" class="cc-lens-tab ${activeLens === "overview" ? "active" : ""}" data-cc-lens="overview">&#128200; Score &amp; Sprint</button>
        <button type="button" class="cc-lens-tab ${activeLens === "heatmap" ? "active" : ""}" data-cc-lens="heatmap">&#128506; 14-Ch Heatmap</button>
        <button type="button" class="cc-lens-tab ${activeLens === "dna" ? "active" : ""}" data-cc-lens="dna">&#129516; Mistake DNA</button>
        <button type="button" class="cc-lens-tab ${activeLens === "predictor" ? "active" : ""}" data-cc-lens="predictor">&#128293; 2027 Predictor</button>
      </div>
    </div>

    ${
      showScoreSprint
        ? `
    <div class="cc-grid-2">
      <!-- 1. LIVE 0-70 CBSE BOARD SCORE PREDICTOR GAUGE + 5-UNIT RADAR BARS -->
      <article class="cc-card cc-gauge-card cc-glass-v84">
        <div class="cc-card-head">
          <div>
            <span class="badge badge-teal">CBSE BLUEPRINT ANALYTICS</span>
            <h3>Live Board Score Predictor</h3>
          </div>
          <label class="cc-target-picker">
            Target:
            <select id="ccTargetSel" aria-label="Target Board Score">
              ${[55, 60, 63, 65, 68, 70]
                .map((v) => `<option value="${v}" ${v === targetScore ? "selected" : ""}>${v} / 70</option>`)
                .join("")}
            </select>
          </label>
        </div>

        <div class="cc-gauge-stage">
          <svg class="cc-gauge-svg" viewBox="0 0 180 108" aria-label="Predicted Board Score ${predicted} out of 70">
            <defs>
              <linearGradient id="ccGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#38bdf8" />
                <stop offset="55%" stop-color="#818cf8" />
                <stop offset="100%" stop-color="#10b981" />
              </linearGradient>
            </defs>
            <path class="cc-gauge-track" d="M 18 92 A 72 72 0 0 1 162 92" />
            <path class="cc-gauge-fill" d="M 18 92 A 72 72 0 0 1 162 92"
              style="stroke:url(#ccGaugeGrad); stroke-dasharray:${arcLen}; stroke-dashoffset:${gaugeOffset.toFixed(1)};" />
          </svg>
          <div class="cc-gauge-center">
            <strong style="color:${tier.color};">${predicted}<span>/70</span></strong>
            <span class="cc-tier-pill" style="background:${tier.color}1a; color:${tier.color};">${escapeHtml(tier.label)}</span>
          </div>
          <div class="cc-gauge-scale"><span>0</span><span>35 (Pass)</span><span>70</span></div>
        </div>

        <p class="cc-gauge-note">
          ${
            gapToTarget === 0
              ? `<strong>Target Reached!</strong> You are tracking at or above your ${targetScore}/70 goal.`
              : `<strong>+${gapToTarget} marks</strong> needed to reach your <strong>${targetScore}/70</strong> goal. Weighted by official 14-chapter CBSE marks.`
          }
        </p>

        <!-- 5-UNIT BLUEPRINT PROGRESS MINI-MATRIX -->
        <div class="cc-unit-matrix">
          ${unitStats
            .map(
              (u) => `
            <div class="cc-unit-row">
              <div class="cc-unit-top">
                <span>${escapeHtml(u.name)}</span>
                <strong>${u.earned.toFixed(1)} / ${u.totalWt}M</strong>
              </div>
              <div class="cc-unit-bar"><div class="cc-unit-fill" style="width:${u.pct}%;"></div></div>
            </div>
          `
            )
            .join("")}
        </div>

        ${
          bestRoi.length
            ? `
          <div class="cc-roi-box">
            <div class="cc-roi-label">&#128640; Fastest Marks Boosters</div>
            <div class="cc-roi-list">
              ${bestRoi
                .map(
                  (c) => `
                <button type="button" class="cc-roi-btn" data-cc-rescue="${c.no}">
                  <span><strong>Ch ${c.no}: ${escapeHtml(c.short)}</strong> (${c.wt}M · ${c.pct}% done)</span>
                  <span class="cc-roi-go">Boost &rarr;</span>
                </button>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </article>

      <!-- 2. DAILY 10-MINUTE BOARD WARM-UP CARD -->
      <article class="cc-card cc-warmup-card cc-glass-v84">
        <div class="cc-card-head">
          <div>
            <span class="badge badge-purple">&#9889; DAILY 10-MINUTE WARM-UP</span>
            <h3>Today's 3-Step Board Sprint</h3>
          </div>
          <span class="badge ${warmupDoneCount === 3 ? "badge-teal" : "badge-amber"}" id="ccWarmupBadge">${warmupDoneCount} / 3 Done</span>
        </div>

        <div class="cc-warmup-steps">
          <div class="cc-w-step ${warmup.mcqDone ? "done" : ""}">
            <div class="cc-w-head">
              <strong>1. Past Board MCQ ${dailyMcqQ ? `(Ch ${dailyMcqQ.chapter_no} · ${dailyMcqQ.year})` : ""}</strong>
              <span>${warmup.mcqDone ? "&#10003; Done" : "1M"}</span>
            </div>
            ${
              dailyMcq
                ? `
              <p class="cc-w-stem">${escapeHtml(safeTruncateLatex(dailyMcq.stem, 260))}</p>
              <div class="cc-w-mcq-opts">
                ${dailyMcq.opts
                  .map((o) => {
                    let cls = "";
                    if (warmup.mcqPick) {
                      if (o.key === dailyMcq.correctKey) cls = "correct";
                      else if (o.key === warmup.mcqPick) cls = "wrong";
                    }
                    return `<button type="button" class="cc-w-opt ${cls}" data-cc-wmcq="${o.key}" ${warmup.mcqPick ? "disabled" : ""}><strong>(${o.key})</strong> ${escapeHtml(safeTruncateLatex(o.text, 120))}</button>`;
                  })
                  .join("")}
              </div>
            `
                : `<p class="cc-w-stem">Open PYQ Bank to practice MCQs.</p>`
            }
          </div>

          <div class="cc-w-step ${warmup.formulaDone ? "done" : ""}">
            <div class="cc-w-head">
              <strong>2. Formula Recall · ${dailyFormula ? escapeHtml(dailyFormula.label) : "NCERT Formula"}</strong>
              <span>${warmup.formulaDone ? "&#10003; Done" : dailyFormula ? `Ch ${dailyFormula.chNo}` : ""}</span>
            </div>
            ${
              dailyFormula
                ? `
              <div class="cc-w-formula-reveal ${warmup.formulaDone ? "" : "hidden"}" id="ccWarmupFormulaBox">
                <div class="vf-eq-box" style="margin:6px 0;padding:8px 10px;font-size:0.92rem;">${renderFormulaMath(dailyFormula)}</div>
                <div style="font-size:0.79rem;color:var(--muted);"><strong>Tip:</strong> ${escapeHtml(dailyFormula.whenToUse)}</div>
              </div>
              <button type="button" class="btn btn-secondary btn-sm" id="ccRevealFormulaBtn" style="margin-top:6px;">
                ${warmup.formulaDone ? "&#10003; Formula Reviewed" : "Reveal Formula &amp; Mark Done"}
              </button>
            `
                : ""
            }
          </div>

          <div class="cc-w-step ${warmup.diagramDone ? "done" : ""}">
            <div class="cc-w-head">
              <strong>3. Diagram / Graph Trap ${dailyDiag ? `(${dailyDiag.year} · Ch ${dailyDiag.chapter_no})` : ""}</strong>
              <span>${warmup.diagramDone ? "&#10003; Done" : "Visual"}</span>
            </div>
            ${
              dailyDiag
                ? `
              <div class="cc-w-diag-row">
                <img src="./${escapeHtml(dailyDiag.diagram_path)}" alt="Daily physics diagram" class="cc-w-diag-thumb" />
                <div>
                  <div style="font-size:0.82rem;color:var(--muted);margin-bottom:6px;">Can you identify the law/concept shown in this CBSE figure?</div>
                  <div class="q-action-group">
                    <button type="button" class="btn btn-primary btn-sm" id="ccOpenDailyDiagBtn">Solve This Figure &rarr;</button>
                    <button type="button" class="btn btn-secondary btn-sm" id="ccOpenDiagDrillBtn">35-Fig Drill</button>
                  </div>
                </div>
              </div>
            `
                : ""
            }
          </div>
        </div>

        <div class="cc-activity-strip">
          <span class="cc-act-lbl">14-Day Activity:</span>
          <div class="cc-act-dots">
            ${activityDays
              .map((d) => `<span class="cc-act-dot ${d.active ? "active" : ""}" title="${escapeHtml(d.label)}${d.active ? " · Active" : ""}"></span>`)
              .join("")}
          </div>
        </div>
      </article>
    </div>
    `
        : ""
    }

    ${
      showHeatmap || showDna
        ? `
    <div class="${showHeatmap && showDna ? "cc-grid-2" : "cc-grid-1"}" style="margin-top:16px;">
      ${
        showHeatmap
          ? `
      <!-- 3. INTERACTIVE 14-CHAPTER MASTERY HEATMAP -->
      <article class="cc-card cc-heatmap-card cc-glass-v84">
        <div class="cc-card-head">
          <div>
            <span class="badge badge-blue">14-CHAPTER HEATMAP</span>
            <h3>Chapter Mastery &amp; 1-Click Rescue Drill</h3>
          </div>
          <div class="cc-heat-legend">
            <span><i class="hl-dot red"></i>&lt;40%</span>
            <span><i class="hl-dot amber"></i>40–74%</span>
            <span><i class="hl-dot green"></i>75%+</span>
          </div>
        </div>

        <div class="cc-heatmap-grid">
          ${chStats
            .map((c) => {
              const tierCls = c.pct >= 75 ? "hm-green" : c.pct >= 40 ? "hm-amber" : "hm-red";
              return `
                <button type="button" class="cc-hm-tile ${tierCls}" data-cc-rescue="${c.no}" title="Click to start Rescue Drill for Ch ${c.no}: ${escapeHtml(c.fullName)}">
                  <div class="cc-hm-top">
                    <span>Ch ${String(c.no).padStart(2, "0")}</span>
                    <span class="cc-hm-wt">${c.wt}M</span>
                  </div>
                  <div class="cc-hm-name">${escapeHtml(c.short)}</div>
                  <div class="cc-hm-bar"><span style="width:${c.pct}%;"></span></div>
                  <div class="cc-hm-foot">
                    <strong>${c.pct}%</strong>
                    <small>${c.solved}/${c.total}</small>
                  </div>
                </button>
              `;
            })
            .join("")}
        </div>
      </article>
      `
          : ""
      }

      ${
        showDna
          ? `
      <!-- 4. MISTAKE DNA ANALYTICS CHART -->
      <article class="cc-card cc-dna-card cc-glass-v84">
        <div class="cc-card-head">
          <div>
            <span class="badge badge-amber">&#129516; MISTAKE DNA</span>
            <h3>Why You Lose Marks</h3>
          </div>
          ${
            topLeak
              ? `<button type="button" class="btn btn-primary btn-sm" id="ccFixTopLeakBtn">Fix Top Leak &rarr;</button>`
              : ""
          }
        </div>

        ${
          totalDna > 0
            ? `
          <div class="cc-dna-callout">
            <strong>#1 Mark-Leak:</strong> <span>${escapeHtml(topLeak.tag)}</span> accounts for
            <strong>${Math.round((topLeak.count / totalDna) * 100)}%</strong> (${topLeak.count} tagged question${topLeak.count === 1 ? "" : "s"}).
          </div>
          <div class="cc-dna-bars">
            ${dnaRows
              .map((r, idx) => {
                const pct = Math.round((r.count / totalDna) * 100);
                const colors = ["#ef4444", "#f59e0b", "#8b5cf6", "#2563eb", "#0d9488", "#ec4899"];
                const barColor = colors[idx % colors.length];
                return `
                  <button type="button" class="cc-dna-row" data-cc-errtag="${escapeHtml(r.tag)}" ${r.count === 0 ? "disabled" : ""}>
                    <div class="cc-dna-row-top">
                      <span>${escapeHtml(r.tag)}</span>
                      <strong>${r.count} (${pct}%)</strong>
                    </div>
                    <div class="cc-dna-track">
                      <div class="cc-dna-fill" style="width:${pct}%; background:${barColor};"></div>
                    </div>
                  </button>
                `;
              })
              .join("")}
          </div>
        `
            : `
          <div class="cc-dna-empty">
            <p style="margin:0 0 8px;"><strong>No mistakes tagged yet!</strong></p>
            <p style="margin:0 0 12px;color:var(--muted);font-size:0.86rem;">
              Whenever you miss a PYQ, click <strong>Add Note</strong> and tap a mistake chip (<em>Formula Slip</em>, <em>SI Unit</em>, <em>Sign Convention</em>). Your Mistake DNA chart will automatically pinpoint your biggest mark-leaks.
            </p>
            ${
              wrongMcqCount > 0
                ? `<div class="cc-dna-callout" style="margin-bottom:10px;">You currently have <strong>${wrongMcqCount} wrong MCQ${wrongMcqCount === 1 ? "" : "s"}</strong> waiting in your revision queue.</div>`
                : ""
            }
            <button type="button" class="btn btn-secondary btn-sm" id="ccStartPracticeDnaBtn">Practice &amp; Tag Mistakes &rarr;</button>
          </div>
        `
        }
      </article>
      `
          : ""
      }
    </div>
    `
        : ""
    }

    ${
      showUpcoming
        ? `
    <!-- 5. UPCOMING BOARD EXAM IMPORTANT TOPICS (PYQ INTELLIGENCE) & OFFICIAL SYLLABUS -->
    <article class="cc-card cc-upcoming-card cc-glass-v84" style="margin-top:16px;">
      <div class="cc-card-head" style="flex-wrap:wrap;gap:10px;">
        <div>
          <span class="badge badge-purple">&#127919; PYQ TREND INTELLIGENCE · UPCOMING 2027 BOARDS</span>
          <h3>Most Important Topics for Upcoming Exam</h3>
          <p style="margin:2px 0 0;font-size:0.84rem;color:var(--muted);">Auto-ranked from 2023–2026 CBSE Main &amp; Compartment PYQ frequency, marks weightage, and 2027 repeat-cycle gap.</p>
        </div>
        <div class="q-action-group">
          <button type="button" class="btn btn-secondary btn-sm" id="ccOpenSyllabusBtn">&#128216; Official CBSE 042 Syllabus (2026–27)</button>
          <button type="button" class="btn btn-primary btn-sm" id="ccOpenTheoryHubBtn">&#128214; Daily Theory Hub</button>
        </div>
      </div>

      <div class="cc-imp-grid">
        ${upcomingTopics
          .map(
            (t) => `
          <div class="cc-imp-item">
            <div class="cc-imp-top">
              <span class="badge badge-blue">Ch ${t.ch}</span>
              <span class="cc-imp-status">${escapeHtml(t.statusBadge)}</span>
            </div>
            <strong>${escapeHtml(t.topic)}</strong>
            <div class="cc-imp-meta">
              <span>${t.pyqCount} PYQs · ${t.totalMarks}M total</span>
              <span>${escapeHtml(t.tag)}</span>
            </div>
            <div class="cc-imp-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-imp-ch="${t.ch}">Practice PYQs &rarr;</button>
              <button type="button" class="btn btn-secondary btn-sm" data-imp-theory="${t.ch}">Theory</button>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </article>
    `
        : ""
    }
  `;

  // Event wiring
  containerEl.querySelectorAll("[data-cc-lens]").forEach((btn) => {
    btn.addEventListener("click", () => {
      saveActiveLens(btn.getAttribute("data-cc-lens") || "all");
      renderDashboardCommandCenter(args);
    });
  });

  containerEl.querySelector("#ccTargetSel")?.addEventListener("change", (e) => {
    saveTargetScore(e.target.value);
    renderDashboardCommandCenter(args);
    showToast?.(`Target Board Score set to ${e.target.value}/70!`);
  });

  containerEl.querySelectorAll("[data-cc-rescue]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const chNo = btn.getAttribute("data-cc-rescue");
      onOpenChapterRescue?.(chNo);
    });
  });

  containerEl.querySelectorAll("[data-cc-wmcq]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pick = btn.getAttribute("data-cc-wmcq");
      const next = { ...getWarmupState(), mcqDone: true, mcqPick: pick };
      saveWarmupState(next);
      recordTodayActivity();
      const isRight = dailyMcq && pick === dailyMcq.correctKey;
      showToast?.(isRight ? "Warm-Up MCQ Spot On! (+1/3)" : `Correct option is (${dailyMcq?.correctKey}). Warm-Up step logged!`);
      renderDashboardCommandCenter(args);
    });
  });

  containerEl.querySelector("#ccRevealFormulaBtn")?.addEventListener("click", () => {
    const next = { ...getWarmupState(), formulaDone: true };
    saveWarmupState(next);
    recordTodayActivity();
    showToast?.("Formula Recall completed! (+1/3)");
    renderDashboardCommandCenter(args);
  });

  containerEl.querySelector("#ccOpenDailyDiagBtn")?.addEventListener("click", () => {
    const next = { ...getWarmupState(), diagramDone: true };
    saveWarmupState(next);
    recordTodayActivity();
    if (dailyDiag) onOpenQuestionDirect?.(dailyDiag);
  });

  containerEl.querySelector("#ccOpenDiagDrillBtn")?.addEventListener("click", () => {
    const next = { ...getWarmupState(), diagramDone: true };
    saveWarmupState(next);
    recordTodayActivity();
    onOpenDiagramDrill?.();
  });

  containerEl.querySelector("#ccFixTopLeakBtn")?.addEventListener("click", () => {
    if (topLeak) onOpenErrorTagDrill?.(topLeak.tag);
  });

  containerEl.querySelectorAll("[data-cc-errtag]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tag = btn.getAttribute("data-cc-errtag");
      if (tag) onOpenErrorTagDrill?.(tag);
    });
  });

  containerEl.querySelector("#ccStartPracticeDnaBtn")?.addEventListener("click", () => {
    onOpenChapterRescue?.("");
  });

  containerEl.querySelector("#ccOpenSyllabusBtn")?.addEventListener("click", () => {
    openOfficialSyllabusModal(escapeHtml);
  });

  containerEl.querySelector("#ccOpenTheoryHubBtn")?.addEventListener("click", () => {
    onOpenTheoryHub?.();
  });

  containerEl.querySelectorAll("[data-imp-ch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ch = btn.getAttribute("data-imp-ch");
      if (ch) onOpenChapterRescue?.(ch);
    });
  });

  containerEl.querySelectorAll("[data-imp-theory]").forEach((btn) => {
    btn.addEventListener("click", () => {
      onOpenTheoryHub?.();
    });
  });

  renderDashboardKatex(containerEl);
}
