/**
 * CBSE Class XII Physics (042) — Advanced Student Power Tools (v5.8)
 * Includes:
 *  1. 3D Flip Flashcards & 60-Second Formula Blitz
 *  2. Collapsible Scientific Calculator, Physical Constants Bar, SI Converter & Scratchpad Drawer
 *  3. Graph & Diagram Identification Drill (all 35 exam-ready 300-DPI figures)
 *  4. Hands-Free Audio Revision Mode (Web Speech API)
 */

import { getActiveChapterFormulas, getActivePracticalViva, renderFormulaMath } from "./physics-vault.js?v=13.4";
import {
  TTS_VOICES,
  getSelectedTtsVoice,
  setSelectedTtsVoice,
  speakWithHumanAiVoice,
  stopHumanAiVoice,
  pauseHumanAiVoice,
  resumeHumanAiVoice,
  setHumanAiVoiceRate
} from "./ai-tutor.js?v=13.4";

const BLITZ_BEST_KEY = "cbse_phy_blitz_best_v52";
const FLASH_MASTERED_KEY = "cbse_phy_flash_mastered_v52";
const SCRATCHPAD_KEY = "cbse_phy_scratchpad_v52";

/* ============================================================================
   HELPER: FLATTEN ALL 126 FORMULAS
   ============================================================================ */
function getAllFormulasFlat(chapterFilter = "") {
  const list = [];
  for (const [no, ch] of Object.entries(getActiveChapterFormulas())) {
    if (chapterFilter && String(no) !== String(chapterFilter)) continue;
    for (const f of ch.formulas) {
      list.push({
        ...f,
        chapterNo: Number(no),
        chapterName: ch.name,
        unit: ch.unit,
        accent: ch.accent,
        theme: ch.theme
      });
    }
  }
  return list;
}

function stripHtml(html) {
  return String(html || "")
    .replace(/<sub>(.*?)<\/sub>/gi, "_$1")
    .replace(/<sup>(.*?)<\/sup>/gi, "^$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&middot;/g, "·")
    .replace(/&minus;/g, "-")
    .replace(/&times;/g, "×")
    .replace(/&rarr;/g, "->")
    .replace(/&amp;/g, "&")
    .trim();
}

function shuffleArr(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ============================================================================
   1. 3D FLIP FLASHCARDS
   ============================================================================ */
export function mountFlashcardsView({ containerEl, chapterFilter = "", escapeHtml, showToast, onPracticeFormula }) {
  if (!containerEl) return;
  let deck = getAllFormulasFlat(chapterFilter);
  if (!deck.length) {
    containerEl.innerHTML = `<div class="empty-state">No formulas found for this chapter filter.</div>`;
    return;
  }

  let masteredSet = new Set();
  try {
    masteredSet = new Set(JSON.parse(localStorage.getItem(FLASH_MASTERED_KEY) || "[]"));
  } catch {}

  let idx = 0;
  let flipped = false;

  function saveMastered() {
    localStorage.setItem(FLASH_MASTERED_KEY, JSON.stringify([...masteredSet]));
  }

  function render() {
    const item = deck[idx];
    const masteredInDeck = deck.filter((d) => masteredSet.has(d.id)).length;
    const isMastered = masteredSet.has(item.id);
    const pct = Math.round((masteredInDeck / deck.length) * 100);

    containerEl.innerHTML = `
      <div class="flash-shell">
        <div class="flash-top-bar">
          <div>
            <span class="badge badge-purple">3D FORMULA FLASHCARDS</span>
            <h3 style="margin:6px 0 2px;">Card ${idx + 1} of ${deck.length} · ${masteredInDeck}/${deck.length} Mastered (${pct}%)</h3>
          </div>
          <div class="q-action-group">
            <button type="button" class="btn btn-secondary btn-sm" id="fcShuffleBtn">&#128256; Shuffle</button>
            <button type="button" class="btn btn-secondary btn-sm" id="fcResetMasteryBtn">Reset Mastery</button>
          </div>
        </div>

        <div class="progress-bar-wrap" style="margin-bottom:16px;">
          <div class="progress-bar-fill" style="width:${pct}%"></div>
        </div>

        <div class="flash-stage">
          <div class="flash-card-3d ${flipped ? "is-flipped" : ""}" id="fcCard" style="--f-accent:${item.accent}">
            <div class="flash-face flash-front">
              <div class="flash-face-head">
                <span class="f-ch-pill">Ch ${item.chapterNo}: ${escapeHtml(item.chapterName)}</span>
                <span class="badge ${isMastered ? "badge-teal" : "badge-amber"}">${isMastered ? "&#10003; Mastered" : "Tap card to flip"}</span>
              </div>
              <div class="flash-front-center">
                <div class="flash-kicker">${escapeHtml(item.unit)}</div>
                <h2 class="flash-title">${escapeHtml(item.label)}</h2>
                <p class="flash-prompt">Recall the exact NCERT equation, SI units, and board exam condition before flipping.</p>
              </div>
              <div class="flash-face-foot">Click anywhere on card or press <strong>Space</strong> to reveal formula</div>
            </div>

            <div class="flash-face flash-back">
              <div class="flash-face-head">
                <span class="f-ch-pill">Ch ${item.chapterNo}</span>
                <span class="badge badge-blue">NCERT Verified</span>
              </div>
              <div class="flash-back-body">
                <h4>${escapeHtml(item.label)}</h4>
                <div class="vf-eq-box" style="margin:12px 0;font-size:1.28rem;">${item.eq}</div>
                <div class="vf-units-row">
                  <span class="vf-meta-tag">Units &amp; Symbols</span>
                  <span>${escapeHtml(item.units)}</span>
                </div>
                <div class="vf-tip-row" style="margin-top:8px;">
                  <span class="vf-meta-tag tip">Board Tip</span>
                  <span>${escapeHtml(item.whenToUse)}</span>
                </div>
              </div>
              <div class="flash-face-foot">
                <button type="button" class="f-practice-btn" id="fcPracticeLinkedBtn">Practice Linked PYQs &rarr;</button>
              </div>
            </div>
          </div>
        </div>

        <div class="flash-controls">
          <button type="button" class="btn btn-secondary" id="fcPrevBtn">&larr; Previous</button>
          <div class="q-action-group">
            <button type="button" class="btn btn-secondary" id="fcReviewBtn">&#8635; Review Again</button>
            <button type="button" class="btn btn-success" id="fcGotItBtn">&#10003; Got It!</button>
          </div>
          <button type="button" class="btn btn-primary" id="fcNextBtn">Next &rarr;</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#fcCard").addEventListener("click", (e) => {
      if (e.target.closest("#fcPracticeLinkedBtn")) return;
      flipped = !flipped;
      containerEl.querySelector("#fcCard").classList.toggle("is-flipped", flipped);
    });

    containerEl.querySelector("#fcPracticeLinkedBtn")?.addEventListener("click", (e) => {
      e.stopPropagation();
      if (onPracticeFormula) onPracticeFormula(item.id);
    });

    containerEl.querySelector("#fcPrevBtn").addEventListener("click", () => {
      idx = (idx - 1 + deck.length) % deck.length;
      flipped = false;
      render();
    });

    containerEl.querySelector("#fcNextBtn").addEventListener("click", () => {
      idx = (idx + 1) % deck.length;
      flipped = false;
      render();
    });

    containerEl.querySelector("#fcGotItBtn").addEventListener("click", () => {
      masteredSet.add(item.id);
      saveMastered();
      showToast(`Mastered "${item.label}"!`);
      idx = (idx + 1) % deck.length;
      flipped = false;
      render();
    });

    containerEl.querySelector("#fcReviewBtn").addEventListener("click", () => {
      masteredSet.delete(item.id);
      saveMastered();
      idx = (idx + 1) % deck.length;
      flipped = false;
      render();
    });

    containerEl.querySelector("#fcShuffleBtn").addEventListener("click", () => {
      deck = shuffleArr(deck);
      idx = 0;
      flipped = false;
      render();
      showToast("Flashcard deck shuffled!");
    });

    containerEl.querySelector("#fcResetMasteryBtn").addEventListener("click", () => {
      deck.forEach((d) => masteredSet.delete(d.id));
      saveMastered();
      render();
      showToast("Flashcard mastery reset.");
    });
  }

  render();
}

/* ============================================================================
   2. 60-SECOND FORMULA BLITZ (TIMED RAPID-FIRE DRILL)
   ============================================================================ */
export function mountFormulaBlitzView({ containerEl, chapterFilter = "", escapeHtml, showToast }) {
  if (!containerEl) return;
  const pool = getAllFormulasFlat(chapterFilter);
  const fullPool = getAllFormulasFlat("");

  let timerHandle = null;
  let timeLeft = 60;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let attempted = 0;
  let correctCount = 0;
  let missed = [];
  let activeQ = null;
  let locked = false;

  const getBestScore = () => Number(localStorage.getItem(BLITZ_BEST_KEY) || "0");
  const setBestScore = (v) => localStorage.setItem(BLITZ_BEST_KEY, String(v));

  function clearBlitzTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function makeBlitzQuestion() {
    const source = pool.length >= 4 ? pool : fullPool;
    const target = source[Math.floor(Math.random() * source.length)];
    const distractors = shuffleArr(fullPool.filter((f) => f.id !== target.id && f.eq !== target.eq)).slice(0, 3);
    const mode = Math.random();

    if (mode < 0.55) {
      // Equation match
      const opts = shuffleArr([target, ...distractors]).map((f) => ({
        id: f.id,
        html: f.eq,
        isCorrect: f.id === target.id
      }));
      return {
        target,
        type: "Formula Match",
        prompt: `Which NCERT equation represents "${target.label}" (Ch ${target.chapterNo})?`,
        options: opts
      };
    } else if (mode < 0.8) {
      // Label match from equation
      const opts = shuffleArr([target, ...distractors]).map((f) => ({
        id: f.id,
        html: escapeHtml(f.label),
        isCorrect: f.id === target.id
      }));
      return {
        target,
        type: "Identify Formula",
        prompt: `Identify this formula from Ch ${target.chapterNo}:`,
        equationPrompt: target.eq,
        options: opts
      };
    } else {
      // Board application match
      const opts = shuffleArr([target, ...distractors]).map((f) => ({
        id: f.id,
        html: `${escapeHtml(f.label)} <span class="blitz-opt-sub">(${f.eq})</span>`,
        isCorrect: f.id === target.id
      }));
      return {
        target,
        type: "Board Application",
        prompt: `Which formula fits this CBSE exam situation: "${target.whenToUse}"?`,
        options: opts
      };
    }
  }

  function renderLobby() {
    clearBlitzTimer();
    const best = getBestScore();
    containerEl.innerHTML = `
      <div class="blitz-lobby-card">
        <span class="badge badge-amber">60-SECOND RAPID-FIRE CHALLENGE</span>
        <h2>Formula Blitz — Beat Your High Score</h2>
        <p>Answer as many Class XII Physics formula, SI unit, and board-application questions as you can in <strong>60 seconds</strong>. Build streaks for <strong>2× and 3× multipliers</strong>!</p>
        <div class="blitz-stats-row">
          <div class="blitz-stat-box"><span>Personal Best</span><strong>${best} pts</strong></div>
          <div class="blitz-stat-box"><span>Active Pool</span><strong>${pool.length} Formulas</strong></div>
          <div class="blitz-stat-box"><span>Time Limit</span><strong>60 Seconds</strong></div>
        </div>
        <button type="button" class="btn btn-primary" id="startBlitzBtn" style="padding:12px 26px;font-size:1rem;">&#9889; Start 60s Formula Blitz</button>
      </div>
    `;
    containerEl.querySelector("#startBlitzBtn").addEventListener("click", startGame);
  }

  function startGame() {
    clearBlitzTimer();
    timeLeft = 60;
    score = 0;
    streak = 0;
    bestStreak = 0;
    attempted = 0;
    correctCount = 0;
    missed = [];
    locked = false;
    activeQ = makeBlitzQuestion();
    renderActiveQuestion();

    timerHandle = setInterval(() => {
      if (!document.body.contains(containerEl)) {
        clearBlitzTimer();
        return;
      }
      timeLeft--;
      const bar = containerEl.querySelector("#blitzTimeBar");
      const txt = containerEl.querySelector("#blitzTimeTxt");
      if (bar) bar.style.width = `${Math.max(0, (timeLeft / 60) * 100)}%`;
      if (txt) txt.textContent = `${timeLeft}s`;
      if (timeLeft <= 0) {
        clearBlitzTimer();
        renderSummary();
      }
    }, 1000);
  }

  function renderActiveQuestion() {
    const mult = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
    containerEl.innerHTML = `
      <div class="blitz-play-card">
        <div class="blitz-hud">
          <div class="blitz-hud-pill">Time: <strong id="blitzTimeTxt">${timeLeft}s</strong></div>
          <div class="blitz-hud-pill">Score: <strong>${score}</strong></div>
          <div class="blitz-hud-pill ${streak >= 3 ? "hot" : ""}">Streak: <strong>${streak} (${mult}&times;)</strong></div>
          <button type="button" class="btn btn-secondary btn-sm" id="quitBlitzBtn">End</button>
        </div>

        <div class="progress-bar-wrap" style="margin:10px 0 18px;">
          <div class="progress-bar-fill" id="blitzTimeBar" style="width:${(timeLeft / 60) * 100}%;transition:width 0.9s linear;"></div>
        </div>

        <span class="badge badge-purple">${escapeHtml(activeQ.type)}</span>
        <h3 class="blitz-q-prompt">${escapeHtml(activeQ.prompt)}</h3>
        ${activeQ.equationPrompt ? `<div class="vf-eq-box" style="margin:10px 0 14px;font-size:1.3rem;">${activeQ.equationPrompt}</div>` : ""}

        <div class="blitz-opts-grid">
          ${activeQ.options
            .map(
              (o, i) => `
            <button type="button" class="blitz-opt-btn" data-bidx="${i}">
              <span class="blitz-opt-key">${["A", "B", "C", "D"][i]}</span>
              <span class="blitz-opt-val">${o.html}</span>
            </button>
          `
            )
            .join("")}
        </div>
      </div>
    `;

    containerEl.querySelector("#quitBlitzBtn").addEventListener("click", () => {
      clearBlitzTimer();
      renderSummary();
    });

    containerEl.querySelectorAll("[data-bidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (locked) return;
        locked = true;
        const i = Number(btn.getAttribute("data-bidx"));
        const picked = activeQ.options[i];
        attempted++;
        if (picked.isCorrect) {
          streak++;
          bestStreak = Math.max(bestStreak, streak);
          const m = streak >= 6 ? 3 : streak >= 3 ? 2 : 1;
          score += 10 * m;
          correctCount++;
          btn.classList.add("correct");
        } else {
          streak = 0;
          btn.classList.add("wrong");
          const rightIdx = activeQ.options.findIndex((o) => o.isCorrect);
          containerEl.querySelector(`[data-bidx="${rightIdx}"]`)?.classList.add("correct");
          if (!missed.some((x) => x.id === activeQ.target.id)) missed.push(activeQ.target);
        }
        setTimeout(() => {
          if (timeLeft > 0) {
            locked = false;
            activeQ = makeBlitzQuestion();
            renderActiveQuestion();
          }
        }, 420);
      });
    });
  }

  function renderSummary() {
    clearBlitzTimer();
    const prevBest = getBestScore();
    const isNewBest = score > prevBest;
    if (isNewBest) setBestScore(score);
    const acc = attempted ? Math.round((correctCount / attempted) * 100) : 0;

    containerEl.innerHTML = `
      <div class="blitz-lobby-card">
        <span class="badge ${isNewBest ? "badge-teal" : "badge-blue"}">${isNewBest ? "&#127942; NEW PERSONAL BEST!" : "BLITZ COMPLETE"}</span>
        <h2>Score: ${score} pts</h2>
        <div class="blitz-stats-row">
          <div class="blitz-stat-box"><span>Accuracy</span><strong>${correctCount}/${attempted} (${acc}%)</strong></div>
          <div class="blitz-stat-box"><span>Best Streak</span><strong>${bestStreak} in a row</strong></div>
          <div class="blitz-stat-box"><span>All-Time Best</span><strong>${Math.max(score, prevBest)} pts</strong></div>
        </div>
        ${
          missed.length
            ? `<div class="blitz-missed-box">
                <h4>Formulas to Revise (${missed.length})</h4>
                ${missed
                  .map(
                    (f) => `
                  <div class="blitz-missed-row">
                    <strong>Ch ${f.chapterNo} · ${escapeHtml(f.label)}</strong>
                    <span class="blitz-missed-eq">${f.eq}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>`
            : `<p style="color:#059669;font-weight:700;">Flawless round — zero missed formulas!</p>`
        }
        <div class="q-action-group" style="justify-content:center;margin-top:16px;">
          <button type="button" class="btn btn-primary" id="replayBlitzBtn">&#9889; Play Again</button>
          <button type="button" class="btn btn-secondary" id="backBlitzBtn">Back to Lobby</button>
        </div>
      </div>
    `;

    containerEl.querySelector("#replayBlitzBtn").addEventListener("click", startGame);
    containerEl.querySelector("#backBlitzBtn").addEventListener("click", renderLobby);
    if (isNewBest) showToast(`New Formula Blitz record: ${score} pts!`);
  }

  renderLobby();
}

/* ============================================================================
   3. GRAPH & DIAGRAM IDENTIFICATION DRILL (ALL 35 300-DPI FIGURES)
   ============================================================================ */
export function mountDiagramDrillView({ containerEl, questions, escapeHtml, formatRichText, onOpenQuestion }) {
  if (!containerEl) return;
  const diagQs = (questions || []).filter((q) => q.diagram_path);
  if (!diagQs.length) {
    containerEl.innerHTML = `<div class="empty-state">No diagram questions available.</div>`;
    return;
  }

  let deck = shuffleArr(diagQs);
  let idx = 0;
  let score = 0;
  let answeredCount = 0;
  let streak = 0;
  let pickedIdx = null;
  let currentOpts = [];

  function buildOptions(target) {
    const others = shuffleArr(
      diagQs.filter((q) => q.id !== target.id && (q.topic !== target.topic || q.chapter_no !== target.chapter_no))
    );
    const seenLabels = new Set([`Ch ${target.chapter_no}: ${target.topic}`]);
    const distractors = [];
    for (const o of others) {
      const lbl = `Ch ${o.chapter_no}: ${o.topic}`;
      if (!seenLabels.has(lbl)) {
        seenLabels.add(lbl);
        distractors.push({ label: lbl, chName: o.chapter_name, isCorrect: false });
      }
      if (distractors.length === 3) break;
    }
    return shuffleArr([
      { label: `Ch ${target.chapter_no}: ${target.topic}`, chName: target.chapter_name, isCorrect: true },
      ...distractors
    ]);
  }

  function loadCard() {
    pickedIdx = null;
    currentOpts = buildOptions(deck[idx]);
    render();
  }

  function render() {
    const q = deck[idx];
    const imgSrc = `./${q.diagram_path}`;
    const acc = answeredCount ? Math.round((score / answeredCount) * 100) : 0;

    containerEl.innerHTML = `
      <div class="diag-drill-shell">
        <div class="flash-top-bar">
          <div>
            <span class="badge badge-teal">35 EXAM-READY 300-DPI FIGURES</span>
            <h3 style="margin:6px 0 2px;">Figure ${idx + 1} of ${deck.length} · Score ${score}/${answeredCount} (${acc}%) · Streak ${streak}</h3>
          </div>
          <div class="q-action-group">
            <button type="button" class="btn btn-secondary btn-sm" id="ddShuffleBtn">&#128256; Shuffle Deck</button>
          </div>
        </div>

        <div class="diag-drill-grid">
          <div class="diag-drill-img-box">
            <img src="${escapeHtml(imgSrc)}" alt="CBSE Physics exam diagram" data-zoom="${escapeHtml(imgSrc)}" />
            <span class="diag-zoom-hint">Tap image to zoom · ${escapeHtml(q.year)} ${escapeHtml(q.exam_type)} (${escapeHtml(q.marks_label || q.marks + "M")})</span>
          </div>

          <div class="diag-drill-qa">
            <h4 style="margin:0 0 10px;">Which NCERT Chapter &amp; Physics Topic does this board diagram belong to?</h4>
            <div class="diag-opts-list">
              ${currentOpts
                .map((opt, i) => {
                  let cls = "";
                  if (pickedIdx !== null) {
                    if (opt.isCorrect) cls = "correct";
                    else if (i === pickedIdx) cls = "wrong";
                  }
                  return `
                    <button type="button" class="diag-opt-btn ${cls}" data-dopt="${i}" ${pickedIdx !== null ? "disabled" : ""}>
                      <span class="blitz-opt-key">${["A", "B", "C", "D"][i]}</span>
                      <div>
                        <strong>${escapeHtml(opt.label)}</strong>
                        <small>${escapeHtml(opt.chName)}</small>
                      </div>
                    </button>
                  `;
                })
                .join("")}
            </div>

            ${
              pickedIdx !== null
                ? `
              <div class="diag-reveal-box">
                <div class="diag-reveal-head">
                  <strong>${currentOpts[pickedIdx]?.isCorrect ? "&#10003; Spot On!" : "&#10007; Review This Diagram"}</strong>
                  <span class="badge badge-blue">${escapeHtml(q.year)} ${escapeHtml(q.exam_type)} · Q${escapeHtml(q.q_no)}</span>
                </div>
                <p class="diag-q-preview">${formatRichText((q.question_text || "").slice(0, 260))}${(q.question_text || "").length > 260 ? "…" : ""}</p>
                <div class="q-action-group" style="margin-top:10px;">
                  <button type="button" class="btn btn-primary btn-sm" id="ddNextBtn">Next Diagram &rarr;</button>
                  <button type="button" class="btn btn-secondary btn-sm" id="ddOpenPyqBtn">Open Full PYQ &amp; Solution</button>
                </div>
              </div>
            `
                : `
              <div class="q-action-group" style="margin-top:12px;">
                <button type="button" class="btn btn-secondary btn-sm" id="ddSkipBtn">Skip Diagram &rarr;</button>
              </div>
            `
            }
          </div>
        </div>
      </div>
    `;

    containerEl.querySelectorAll("[data-dopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (pickedIdx !== null) return;
        pickedIdx = Number(btn.getAttribute("data-dopt"));
        answeredCount++;
        if (currentOpts[pickedIdx]?.isCorrect) {
          score++;
          streak++;
        } else {
          streak = 0;
        }
        render();
      });
    });

    containerEl.querySelector("#ddNextBtn")?.addEventListener("click", () => {
      idx = (idx + 1) % deck.length;
      loadCard();
    });

    containerEl.querySelector("#ddSkipBtn")?.addEventListener("click", () => {
      idx = (idx + 1) % deck.length;
      loadCard();
    });

    containerEl.querySelector("#ddShuffleBtn")?.addEventListener("click", () => {
      deck = shuffleArr(diagQs);
      idx = 0;
      loadCard();
    });

    containerEl.querySelector("#ddOpenPyqBtn")?.addEventListener("click", () => {
      if (onOpenQuestion) onOpenQuestion(q);
    });

    const imgEl = containerEl.querySelector("[data-zoom]");
    if (imgEl) {
      imgEl.addEventListener("click", () => {
        const lb = document.getElementById("lightbox");
        const lbImg = document.getElementById("lightboxImg");
        if (lb && lbImg) {
          lbImg.src = imgEl.getAttribute("data-zoom");
          lb.classList.remove("hidden");
        }
      });
    }
  }

  loadCard();
}

/* ============================================================================
   4. HANDS-FREE AUDIO REVISION MODE (HUMAN AI VOICE + OFFLINE FALLBACK, v5.8)
   ============================================================================ */
export function equationToSpeech(eqHtml) {
  let s = String(eqHtml || "");
  // Convert HTML superscripts & subscripts before stripping tags
  s = s
    .replace(/ε<sub>0<\/sub>|&epsilon;<sub>0<\/sub>/gi, " epsilon naught ")
    .replace(/μ<sub>0<\/sub>|&mu;<sub>0<\/sub>/gi, " mu naught ")
    .replace(/<sub>enc<\/sub>/gi, " enclosed ")
    .replace(/<sub>eq<\/sub>/gi, " equivalent ")
    .replace(/<sub>axial<\/sub>/gi, " axial ")
    .replace(/<sub>centre<\/sub>/gi, " centre ")
    .replace(/<sub>wire<\/sub>/gi, " wire ")
    .replace(/<sub>sheet<\/sub>/gi, " sheet ")
    .replace(/<sub>sol<\/sub>/gi, " solenoid ")
    .replace(/<sub>rms<\/sub>/gi, " r m s ")
    .replace(/<sub>max<\/sub>/gi, " max ")
    .replace(/<sub>min<\/sub>/gi, " min ")
    .replace(/<sub>0<\/sub>/gi, " naught ")
    .replace(/<sub>([^<]+)<\/sub>/gi, " $1 ")
    .replace(/<sup>2<\/sup>/gi, " squared ")
    .replace(/<sup>3<\/sup>/gi, " cubed ")
    .replace(/<sup>-1<\/sup>|<sup>−1<\/sup>/gi, " inverse ")
    .replace(/<sup>([^<]+)<\/sup>/gi, " to the power $1 ")
    .replace(/<[^>]+>/g, " ");

  // Decode HTML entities & convert math/Greek symbols to clear spoken physics
  s = s
    .replace(/&nbsp;/g, " ")
    .replace(/&times;|×/g, " times ")
    .replace(/&plusmn;|±/g, " plus or minus ")
    .replace(/&deg;|°/g, " degrees ")
    .replace(/&radic;|√/g, " square root of ")
    .replace(/∮/g, " closed integral of ")
    .replace(/∫/g, " integral of ")
    .replace(/Σ/g, " sum of ")
    .replace(/Δ/g, " delta ")
    .replace(/ε₀|ε/g, " epsilon ")
    .replace(/μ₀|μ/g, " mu ")
    .replace(/π/g, " pi ")
    .replace(/θ/g, " theta ")
    .replace(/φ|Φ/g, " phi ")
    .replace(/λ/g, " lambda ")
    .replace(/ω|Ω/g, " omega ")
    .replace(/σ/g, " sigma ")
    .replace(/ρ/g, " rho ")
    .replace(/τ/g, " tau ")
    .replace(/α/g, " alpha ")
    .replace(/β/g, " beta ")
    .replace(/γ/g, " gamma ")
    .replace(/ν/g, " nu ")
    .replace(/η/g, " eta ")
    .replace(/½/g, " half ")
    .replace(/¼/g, " one fourth ")
    .replace(/¾/g, " three fourths ")
    .replace(/²/g, " squared ")
    .replace(/³/g, " cubed ")
    .replace(/⇒|→/g, ", implies ")
    .replace(/∝/g, " is proportional to ")
    .replace(/≈/g, " is approximately ")
    .replace(/≠/g, " is not equal to ")
    .replace(/≤/g, " is less than or equal to ")
    .replace(/≥/g, " is greater than or equal to ")
    .replace(/·/g, " dot ")
    .replace(/∥/g, " parallel ")
    .replace(/⊥/g, " perpendicular ")
    .replace(/r̂/g, " r cap ")
    .replace(/n̂/g, " n cap ")
    .replace(/sin(?=[A-Za-zθφ])/g, " sine ")
    .replace(/cos(?=[A-Za-zθφ])/g, " cos ")
    .replace(/tan(?=[A-Za-zθφ])/g, " tan ")
    .replace(/;/g, ". Also, ")
    .replace(/=/g, " equals ")
    .replace(/\+/g, " plus ")
    .replace(/−/g, " minus ")
    .replace(/\//g, " divided by ")
    .replace(/[()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return s;
}

export function mountAudioRevisionView({ containerEl, questions, chapterFilter = "", escapeHtml, showToast }) {
  if (!containerEl) return;

  let playlistMode = "formulas"; // formulas | ar | viva
  let voiceEngine = "gemini"; // gemini | offline
  let selectedVoice = getSelectedTtsVoice();
  let rate = 1.0;
  let autoNext = true;
  let currentIndex = 0;
  let isPlaying = false;
  let isPaused = false;
  let isLoading = false;

  function buildPlaylist() {
    if (playlistMode === "formulas") {
      return getAllFormulasFlat(chapterFilter).map((f) => ({
        badge: `Ch ${f.chapterNo} · ${f.chapterName}`,
        title: f.label,
        displayBody: `<div class="vf-eq-stage" style="margin:12px 0;"><div class="vf-eq-katex">${renderFormulaMath(f)}</div></div><p><strong>Units:</strong> ${escapeHtml(f.units)}</p><p><strong>Board Tip:</strong> ${escapeHtml(f.whenToUse)}</p>`,
        speechText: `Chapter ${f.chapterNo}, ${f.chapterName}. ${f.label}. Formula: ${equationToSpeech(f.eq)}. Units and symbols: ${f.units}. Board exam tip: ${f.whenToUse}.`
      }));
    }
    if (playlistMode === "ar") {
      const arQs = (questions || []).filter((q) => {
        const txt = (q.question_text || "").toLowerCase();
        return (
          (!chapterFilter || String(q.chapter_no) === String(chapterFilter)) &&
          (txt.includes("assertion") && txt.includes("reason"))
        );
      });
      return arQs.map((q) => {
        const cleanQ = stripHtml(q.question_text).slice(0, 380);
        const cleanMs = stripHtml(q.marking_scheme).slice(0, 260);
        return {
          badge: `${q.year} ${q.exam_type} · Ch ${q.chapter_no} A–R Trap`,
          title: `Q${q.q_no}: ${q.topic}`,
          displayBody: `<p>${escapeHtml(cleanQ)}</p><div class="audio-ms-pill"><strong>Official Key:</strong> ${escapeHtml(cleanMs)}</div>`,
          speechText: `Assertion and Reason from ${q.year} ${q.exam_type}, Chapter ${q.chapter_no}, ${q.topic}. ${cleanQ}. Official answer: ${cleanMs}.`
        };
      });
    }
    return getActivePracticalViva().map((p) => ({
      badge: "CBSE Practical Viva",
      title: p.exp,
      displayBody: `<p><strong>Apparatus:</strong> ${escapeHtml(p.apparatus)}</p><ul class="viva-list">${p.viva.map((v) => `<li>${escapeHtml(v)}</li>`).join("")}</ul>`,
      speechText: `Practical Experiment: ${p.exp}. Apparatus required: ${p.apparatus}. Key viva questions: ${p.viva.join(". ")}.`
    }));
  }

  let items = buildPlaylist();

  function stopSpeech() {
    stopHumanAiVoice();
    isPlaying = false;
    isPaused = false;
    isLoading = false;
  }

  function speakCurrent() {
    if (!items.length) return;
    const item = items[currentIndex];
    let manuallyStopped = false;

    speakWithHumanAiVoice({
      text: item.speechText,
      voiceName: selectedVoice,
      rate,
      useHumanAi: voiceEngine === "gemini",
      showToast,
      onLoading: () => {
        isLoading = true;
        isPlaying = false;
        isPaused = false;
        updateNowPlayingUi();
      },
      onStart: () => {
        isLoading = false;
        isPlaying = true;
        isPaused = false;
        updateNowPlayingUi();
      },
      onEnd: () => {
        const wasActive = isPlaying;
        isLoading = false;
        isPlaying = false;
        isPaused = false;
        if (!manuallyStopped && autoNext && wasActive && currentIndex < items.length - 1 && document.body.contains(containerEl)) {
          currentIndex++;
          render();
          speakCurrent();
        } else {
          updateNowPlayingUi();
        }
      },
      onError: () => {
        manuallyStopped = true;
        isLoading = false;
        isPlaying = false;
        isPaused = false;
        updateNowPlayingUi();
      }
    });
  }

  function updateNowPlayingUi() {
    const eq = containerEl.querySelector("#audioEqBars");
    const playBtn = containerEl.querySelector("#audioPlayPauseBtn");
    if (eq) eq.classList.toggle("playing", isPlaying && !isPaused);
    if (playBtn) {
      if (isLoading) {
        playBtn.innerHTML = "&#9203; Generating Voice…";
      } else if (isPlaying && !isPaused) {
        playBtn.innerHTML = "&#10074;&#10074; Pause";
      } else if (isPaused) {
        playBtn.innerHTML = "&#9654; Resume";
      } else {
        playBtn.innerHTML = "&#9654; Play";
      }
    }
  }

  function render() {
    items = buildPlaylist();
    if (currentIndex >= items.length) currentIndex = 0;
    const cur = items[currentIndex];

    containerEl.innerHTML = `
      <div class="audio-shell">
        <div class="audio-top-row">
          <div>
            <span class="badge badge-purple">&#127911; HANDS-FREE AUDIO REVISION</span>
            <h3 style="margin:6px 0 2px;">Listen &amp; Revise With Studio Human AI Voice</h3>
            <p style="margin:0;color:var(--muted);font-size:0.88rem;">Choose natural <strong>Gemini Human AI Voice</strong> (free studio voices) or switch to <strong>Offline Browser Voice</strong> anytime.</p>
          </div>
          <div class="audio-eq" id="audioEqBars" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>

        <div class="audio-engine-row">
          <div class="audio-mode-pills" style="margin-bottom:0;">
            <button type="button" class="v-ch-pill ${voiceEngine === "gemini" ? "active" : ""}" data-aengine="gemini">&#10024; Human AI Voice (Gemini)</button>
            <button type="button" class="v-ch-pill ${voiceEngine === "offline" ? "active" : ""}" data-aengine="offline">&#9889; Offline Browser Voice</button>
          </div>
          ${
            voiceEngine === "gemini"
              ? `
            <label class="audio-opt-label">
              Voice:
              <select id="audioVoiceSel">
                ${TTS_VOICES.map((v) => `<option value="${v.id}" ${v.id === selectedVoice ? "selected" : ""}>${escapeHtml(v.label)}</option>`).join("")}
              </select>
            </label>
          `
              : ""
          }
        </div>

        <div class="audio-mode-pills">
          <button type="button" class="v-ch-pill ${playlistMode === "formulas" ? "active" : ""}" data-amode="formulas">Formulas &amp; Board Tips</button>
          <button type="button" class="v-ch-pill ${playlistMode === "ar" ? "active" : ""}" data-amode="ar">Assertion–Reason Traps</button>
          <button type="button" class="v-ch-pill ${playlistMode === "viva" ? "active" : ""}" data-amode="viva">Practical Viva Q&amp;A</button>
        </div>

        ${
          cur
            ? `
          <div class="audio-now-card">
            <div class="audio-now-head">
              <span class="badge badge-blue">${escapeHtml(cur.badge)}</span>
              <span style="font-size:0.82rem;color:var(--muted);font-weight:700;">Track ${currentIndex + 1} / ${items.length}</span>
            </div>
            <h3 style="margin:8px 0 6px;">${escapeHtml(cur.title)}</h3>
            <div class="audio-now-body">${cur.displayBody}</div>

            <div class="audio-controls-bar">
              <div class="q-action-group">
                <button type="button" class="btn btn-secondary btn-sm" id="audioPrevBtn">&larr; Prev</button>
                <button type="button" class="btn btn-primary" id="audioPlayPauseBtn">&#9654; Play</button>
                <button type="button" class="btn btn-secondary btn-sm" id="audioStopBtn">&#9632; Stop</button>
                <button type="button" class="btn btn-secondary btn-sm" id="audioNextBtn">Next &rarr;</button>
              </div>
              <div class="q-action-group">
                <label class="audio-opt-label">
                  Speed:
                  <select id="audioRateSel">
                    <option value="0.85" ${rate === 0.85 ? "selected" : ""}>0.85&times;</option>
                    <option value="1" ${rate === 1 ? "selected" : ""}>1.0&times;</option>
                    <option value="1.25" ${rate === 1.25 ? "selected" : ""}>1.25&times;</option>
                    <option value="1.5" ${rate === 1.5 ? "selected" : ""}>1.5&times;</option>
                  </select>
                </label>
                <label class="audio-opt-label">
                  <input type="checkbox" id="audioAutoNext" ${autoNext ? "checked" : ""} /> Auto-Next
                </label>
              </div>
            </div>
          </div>
        `
            : `<div class="empty-state">No tracks in this playlist for the current chapter filter.</div>`
        }
      </div>
    `;

    updateNowPlayingUi();

    containerEl.querySelectorAll("[data-aengine]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        voiceEngine = btn.getAttribute("data-aengine");
        render();
      });
    });

    containerEl.querySelector("#audioVoiceSel")?.addEventListener("change", (e) => {
      selectedVoice = e.target.value;
      setSelectedTtsVoice(selectedVoice);
      if (isPlaying || isLoading) {
        stopSpeech();
        speakCurrent();
      }
    });

    containerEl.querySelectorAll("[data-amode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopSpeech();
        playlistMode = btn.getAttribute("data-amode");
        currentIndex = 0;
        render();
      });
    });

    containerEl.querySelector("#audioPlayPauseBtn")?.addEventListener("click", () => {
      if (isLoading) {
        stopSpeech();
        updateNowPlayingUi();
        return;
      }
      if (isPlaying && !isPaused) {
        pauseHumanAiVoice();
        isPaused = true;
        updateNowPlayingUi();
      } else if (isPaused) {
        resumeHumanAiVoice();
        isPaused = false;
        updateNowPlayingUi();
      } else {
        speakCurrent();
      }
    });

    containerEl.querySelector("#audioStopBtn")?.addEventListener("click", () => {
      stopSpeech();
      updateNowPlayingUi();
    });

    containerEl.querySelector("#audioPrevBtn")?.addEventListener("click", () => {
      const wasPlaying = isPlaying || isLoading;
      stopSpeech();
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      render();
      if (wasPlaying) speakCurrent();
    });

    containerEl.querySelector("#audioNextBtn")?.addEventListener("click", () => {
      const wasPlaying = isPlaying || isLoading;
      stopSpeech();
      currentIndex = (currentIndex + 1) % items.length;
      render();
      if (wasPlaying) speakCurrent();
    });

    containerEl.querySelector("#audioRateSel")?.addEventListener("change", (e) => {
      rate = Number(e.target.value) || 1.0;
      if (isPlaying) {
        if (voiceEngine === "gemini") {
          setHumanAiVoiceRate(rate);
        } else {
          stopSpeech();
          speakCurrent();
        }
      }
    });

    containerEl.querySelector("#audioAutoNext")?.addEventListener("change", (e) => {
      autoNext = Boolean(e.target.checked);
    });
  }

  render();
}

/* ============================================================================
   5. SCIENTIFIC CALCULATOR, PHYSICAL CONSTANTS, SI CONVERTER & SCRATCHPAD DRAWER
   ============================================================================ */
const PHYSICS_CONSTANTS = [
  { sym: "h", name: "Planck's const", val: "6.626e-34", unit: "J·s" },
  { sym: "c", name: "Speed of light", val: "3e8", unit: "m/s" },
  { sym: "e", name: "Electron charge", val: "1.6e-19", unit: "C" },
  { sym: "ε₀", name: "Permittivity", val: "8.854e-12", unit: "C²/N·m²" },
  { sym: "k", name: "1/(4πε₀)", val: "9e9", unit: "N·m²/C²" },
  { sym: "μ₀", name: "Permeability", val: "1.2566e-6", unit: "T·m/A" },
  { sym: "mₑ", name: "Electron mass", val: "9.11e-31", unit: "kg" },
  { sym: "mₚ", name: "Proton mass", val: "1.673e-27", unit: "kg" },
  { sym: "Nₐ", name: "Avogadro no.", val: "6.022e23", unit: "mol⁻¹" },
  { sym: "g", name: "Gravity", val: "9.8", unit: "m/s²" }
];

const SI_PREFIXES = [
  { label: "femto (f) 10⁻¹⁵", exp: -15 },
  { label: "pico (p) 10⁻¹²", exp: -12 },
  { label: "nano (n) 10⁻⁹", exp: -9 },
  { label: "micro (µ) 10⁻⁶", exp: -6 },
  { label: "milli (m) 10⁻³", exp: -3 },
  { label: "centi (c) 10⁻²", exp: -2 },
  { label: "Base SI (1)", exp: 0 },
  { label: "kilo (k) 10³", exp: 3 },
  { label: "mega (M) 10⁶", exp: 6 },
  { label: "giga (G) 10⁹", exp: 9 }
];

function safeEvaluateMath(expr, angleMode = "DEG") {
  const cleaned = String(expr || "")
    .replace(/×/g, "*")
    .replace(/÷/g, "/")
    .replace(/−/g, "-")
    .replace(/π/g, "Math.PI")
    .replace(/\^/g, "**")
    .trim();
  if (!cleaned) return "";
  // Validate allowed tokens only
  const stripped = cleaned
    .replace(/Math\.PI/g, "")
    .replace(/\b(sin|cos|tan|asin|acos|atan|sqrt|log|ln|abs|exp)\b/g, "")
    .replace(/[0-9eE.+\-*/(),\s]/g, "");
  if (stripped.length > 0) throw new Error("Invalid character in expression");

  const toRad = angleMode === "DEG" ? "(Math.PI/180)*" : "";
  const fromRad = angleMode === "DEG" ? "(180/Math.PI)*" : "";
  const jsExpr = cleaned
    .replace(/\bsin\(/g, `Math.sin(${toRad}`)
    .replace(/\bcos\(/g, `Math.cos(${toRad}`)
    .replace(/\btan\(/g, `Math.tan(${toRad}`)
    .replace(/\basin\(/g, `${fromRad}Math.asin(`)
    .replace(/\bacos\(/g, `${fromRad}Math.acos(`)
    .replace(/\batan\(/g, `${fromRad}Math.atan(`)
    .replace(/\bsqrt\(/g, "Math.sqrt(")
    .replace(/\blog\(/g, "Math.log10(")
    .replace(/\bln\(/g, "Math.log(")
    .replace(/\babs\(/g, "Math.abs(")
    .replace(/\bexp\(/g, "Math.exp(");

  // eslint-disable-next-line no-new-func
  const val = Function(`"use strict"; return (${jsExpr});`)();
  if (typeof val !== "number" || !Number.isFinite(val)) throw new Error("Math error");
  if (Math.abs(val) > 0 && (Math.abs(val) < 1e-4 || Math.abs(val) >= 1e7)) {
    return val.toExponential(4);
  }
  return String(Number(val.toPrecision(8)));
}

export function initCalcScratchpadDrawer({ showToast }) {
  let drawer = document.getElementById("phyCalcDrawer");
  if (!drawer) {
    drawer = document.createElement("aside");
    drawer.id = "phyCalcDrawer";
    drawer.className = "calc-drawer hidden";
    drawer.setAttribute("aria-label", "Scientific Calculator and Scratchpad");
    document.body.appendChild(drawer);
  }

  let angleMode = "DEG";
  let activeTab = "calc"; // calc | si | pad
  let activeContextLabel = "General Rough Work";
  let activePadKey = "general";

  function loadPadMap() {
    try {
      return JSON.parse(localStorage.getItem(SCRATCHPAD_KEY) || "{}");
    } catch {
      return {};
    }
  }
  function savePadText(key, text) {
    const map = loadPadMap();
    map[key] = text;
    localStorage.setItem(SCRATCHPAD_KEY, JSON.stringify(map));
  }

  function renderDrawer() {
    const padMap = loadPadMap();
    const padText = padMap[activePadKey] || "";

    drawer.innerHTML = `
      <div class="calc-head">
        <div>
          <strong>&#129518; Physics Calc &amp; Scratchpad</strong>
          <small id="calcContextSub">${activeContextLabel}</small>
        </div>
        <button type="button" class="btn btn-secondary btn-sm" id="closeCalcBtn">&times;</button>
      </div>

      <div class="calc-tabs">
        <button type="button" class="calc-tab ${activeTab === "calc" ? "active" : ""}" data-ctab="calc">Calculator</button>
        <button type="button" class="calc-tab ${activeTab === "si" ? "active" : ""}" data-ctab="si">SI Converter</button>
        <button type="button" class="calc-tab ${activeTab === "pad" ? "active" : ""}" data-ctab="pad">Scratchpad</button>
      </div>

      <div class="calc-body ${activeTab === "calc" ? "" : "hidden"}">
        <div class="calc-screen-wrap">
          <input type="text" id="calcExprInput" class="calc-expr-input" placeholder="e.g. (9e9 * 2e-6) / (0.1^2)" />
          <div class="calc-res-row">
            <button type="button" class="calc-mode-btn" id="calcAngleBtn">${angleMode}</button>
            <div id="calcResultOut" class="calc-result-out">0</div>
          </div>
        </div>

        <div class="calc-const-label">One-Tap CBSE Constants (click to insert)</div>
        <div class="calc-constants-bar">
          ${PHYSICS_CONSTANTS.map(
            (c) => `<button type="button" class="calc-const-chip" data-cins="${c.val}" title="${c.name} = ${c.val} ${c.unit}">${c.sym}</button>`
          ).join("")}
        </div>

        <div class="calc-keys-grid">
          ${[
            ["sin(", "sin"], ["cos(", "cos"], ["tan(", "tan"], ["sqrt(", "√"], ["CLEAR", "AC"],
            ["log(", "log"], ["ln(", "ln"], ["^", "xʸ"], ["10^", "10ˣ"], ["BACK", "⌫"],
            ["7", "7"], ["8", "8"], ["9", "9"], ["/", "÷"], ["(", "("],
            ["4", "4"], ["5", "5"], ["6", "6"], ["*", "×"], [")", ")"],
            ["1", "1"], ["2", "2"], ["3", "3"], ["-", "−"], ["e-", "×10⁻"],
            ["0", "0"], [".", "."], ["π", "π"], ["+", "+"], ["EVAL", "="]
          ]
            .map(
              ([val, lbl]) =>
                `<button type="button" class="calc-key ${val === "EVAL" ? "eq" : val === "CLEAR" ? "clr" : ""}" data-ckey="${val}">${lbl}</button>`
            )
            .join("")}
        </div>
      </div>

      <div class="calc-body ${activeTab === "si" ? "" : "hidden"}">
        <div class="si-conv-box">
          <label class="calc-const-label">SI Prefix Converter</label>
          <input type="number" step="any" id="siValInput" value="1" class="calc-expr-input" style="margin-bottom:8px;" />
          <div class="si-row">
            <select id="siFromSel">${SI_PREFIXES.map((p) => `<option value="${p.exp}" ${p.exp === -6 ? "selected" : ""}>${p.label}</option>`).join("")}</select>
            <span>&rarr;</span>
            <select id="siToSel">${SI_PREFIXES.map((p) => `<option value="${p.exp}" ${p.exp === 0 ? "selected" : ""}>${p.label}</option>`).join("")}</select>
          </div>
          <div class="si-out" id="siConvOut">1.0000e-6</div>
        </div>

        <div class="si-conv-box" style="margin-top:12px;">
          <label class="calc-const-label">Quick Board Physics Conversions</label>
          <div class="si-quick-grid">
            <button type="button" class="btn btn-secondary btn-sm" data-qconv="ev2j">eV &rarr; Joules</button>
            <button type="button" class="btn btn-secondary btn-sm" data-qconv="j2ev">Joules &rarr; eV</button>
            <button type="button" class="btn btn-secondary btn-sm" data-qconv="ang2m">&#197; &rarr; metres</button>
            <button type="button" class="btn btn-secondary btn-sm" data-qconv="cm2m">cm &rarr; metres</button>
            <button type="button" class="btn btn-secondary btn-sm" data-qconv="c2k">&deg;C &rarr; Kelvin</button>
            <button type="button" class="btn btn-secondary btn-sm" data-qconv="deg2rad">deg &rarr; rad</button>
          </div>
          <div class="si-out" id="siQuickOut" style="margin-top:8px;">Enter a value above &amp; tap any conversion</div>
        </div>
      </div>

      <div class="calc-body ${activeTab === "pad" ? "" : "hidden"}">
        <label class="calc-const-label">Numerical Rough Work (${activeContextLabel})</label>
        <textarea id="calcScratchArea" class="calc-scratch-area" placeholder="Write given data, SI conversions, and intermediate steps here...">${padText.replace(/</g, "&lt;")}</textarea>
        <div class="q-action-group" style="margin-top:8px;justify-content:space-between;">
          <button type="button" class="btn btn-secondary btn-sm" id="clearPadBtn">Clear Pad</button>
          <button type="button" class="btn btn-primary btn-sm" id="copyPadBtn">Copy Work</button>
        </div>
      </div>
    `;

    drawer.querySelector("#closeCalcBtn").addEventListener("click", () => drawer.classList.add("hidden"));
    drawer.querySelectorAll("[data-ctab]").forEach((b) => {
      b.addEventListener("click", () => {
        activeTab = b.getAttribute("data-ctab");
        renderDrawer();
      });
    });

    const exprInput = drawer.querySelector("#calcExprInput");
    const resOut = drawer.querySelector("#calcResultOut");
    const evalNow = () => {
      try {
        const out = safeEvaluateMath(exprInput.value, angleMode);
        resOut.textContent = out || "0";
      } catch {
        resOut.textContent = "Error";
      }
    };

    drawer.querySelector("#calcAngleBtn")?.addEventListener("click", () => {
      angleMode = angleMode === "DEG" ? "RAD" : "DEG";
      drawer.querySelector("#calcAngleBtn").textContent = angleMode;
      evalNow();
    });

    exprInput?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        evalNow();
      }
    });

    drawer.querySelectorAll("[data-cins]").forEach((btn) => {
      btn.addEventListener("click", () => {
        exprInput.value += btn.getAttribute("data-cins");
        exprInput.focus();
      });
    });

    drawer.querySelectorAll("[data-ckey]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const k = btn.getAttribute("data-ckey");
        if (k === "CLEAR") {
          exprInput.value = "";
          resOut.textContent = "0";
        } else if (k === "BACK") {
          exprInput.value = exprInput.value.slice(0, -1);
        } else if (k === "EVAL") {
          evalNow();
        } else {
          exprInput.value += k;
        }
        exprInput.focus();
      });
    });

    // SI Converter logic
    const siVal = drawer.querySelector("#siValInput");
    const siFrom = drawer.querySelector("#siFromSel");
    const siTo = drawer.querySelector("#siToSel");
    const siOut = drawer.querySelector("#siConvOut");
    const updateSi = () => {
      const v = Number(siVal?.value || 0);
      const diff = Number(siFrom?.value || 0) - Number(siTo?.value || 0);
      const ans = v * Math.pow(10, diff);
      if (siOut) siOut.textContent = Number.isFinite(ans) ? (Math.abs(ans) < 1e-3 || Math.abs(ans) >= 1e6 ? ans.toExponential(4) : String(Number(ans.toPrecision(8)))) : "0";
    };
    siVal?.addEventListener("input", updateSi);
    siFrom?.addEventListener("change", updateSi);
    siTo?.addEventListener("change", updateSi);
    updateSi();

    const siQuickOut = drawer.querySelector("#siQuickOut");
    drawer.querySelectorAll("[data-qconv]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const v = Number(siVal?.value || 0);
        const mode = btn.getAttribute("data-qconv");
        let text = "";
        if (mode === "ev2j") text = `${v} eV = ${(v * 1.6e-19).toExponential(4)} J`;
        if (mode === "j2ev") text = `${v} J = ${(v / 1.6e-19).toExponential(4)} eV`;
        if (mode === "ang2m") text = `${v} Å = ${(v * 1e-10).toExponential(4)} m`;
        if (mode === "cm2m") text = `${v} cm = ${(v * 1e-2).toPrecision(6)} m`;
        if (mode === "c2k") text = `${v} °C = ${(v + 273.15).toFixed(2)} K`;
        if (mode === "deg2rad") text = `${v}° = ${((v * Math.PI) / 180).toFixed(5)} rad`;
        if (siQuickOut) siQuickOut.textContent = text;
      });
    });

    // Scratchpad logic
    const padArea = drawer.querySelector("#calcScratchArea");
    padArea?.addEventListener("input", () => savePadText(activePadKey, padArea.value));
    drawer.querySelector("#clearPadBtn")?.addEventListener("click", () => {
      if (padArea) padArea.value = "";
      savePadText(activePadKey, "");
    });
    drawer.querySelector("#copyPadBtn")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(padArea?.value || "");
      showToast?.("Rough work copied!");
    });
  }

  return {
    open(context = null) {
      if (context?.id) {
        activePadKey = `q_${context.id}`;
        activeContextLabel = `${context.year} ${context.exam_type} Q${context.q_no} (${context.marks}M)`;
      } else {
        activePadKey = "general";
        activeContextLabel = "General Rough Work";
      }
      renderDrawer();
      drawer.classList.remove("hidden");
    },
    toggle() {
      if (drawer.classList.contains("hidden")) {
        renderDrawer();
        drawer.classList.remove("hidden");
      } else {
        drawer.classList.add("hidden");
      }
    }
  };
}
