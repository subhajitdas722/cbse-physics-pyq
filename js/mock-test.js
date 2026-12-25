/**
 * CBSE Class XII Physics (042) — Timed Board Mock Test Engine
 * Supports:
 * - Full 70-Mark CBSE Board Blueprint (33 Qs · 3 Hours: 16×1M, 5×2M, 7×3M, 2×4M, 3×5M)
 * - Quick 35-Mark Mini-Mock (17 Qs · 90 Min)
 * - Chapter-Specific Timed Drill (15 Qs · 45 Min)
 */

const MOCK_HISTORY_KEY = "cbse_phy_mock_history_v5";

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickN(pool, n) {
  return shuffle(pool).slice(0, n);
}

export function getMockHistory() {
  try {
    return JSON.parse(localStorage.getItem(MOCK_HISTORY_KEY) || "[]");
  } catch {
    return [];
  }
}

function saveMockHistory(entry) {
  const hist = getMockHistory();
  hist.unshift(entry);
  localStorage.setItem(MOCK_HISTORY_KEY, JSON.stringify(hist.slice(0, 12)));
}

export function createMockTestController({
  containerEl,
  getQuestions,
  parseMcq,
  formatRichText,
  escapeHtml,
  showToast
}) {
  let session = null;
  let timerId = null;

  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function formatTime(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return [h, m, s].map((v) => String(v).padStart(2, "0")).join(":");
  }

  function renderLobby() {
    stopTimer();
    session = null;
    const qs = getQuestions();
    const chapters = [...new Map(qs.map((q) => [q.chapter_no, q.chapter_name])).entries()].sort((a, b) => a[0] - b[0]);
    const hist = getMockHistory();

    containerEl.innerHTML = `
      <div class="mock-lobby">
        <div class="mock-hero">
          <span class="badge badge-teal" style="margin-bottom:8px;">OFFICIAL CBSE BLUEPRINT SIMULATOR</span>
          <h2>Timed Board Mock Test Center</h2>
          <p>Generate realistic timed CBSE Class XII Physics exams directly from your verified 2023–2026 PYQ bank with live Question Palette, auto-graded Section A MCQs, and self-evaluation rubrics for Sections B–E.</p>
        </div>

        <div class="mock-preset-grid">
          <div class="mock-preset-card">
            <span class="badge badge-navy">FULL BOARD EXAM</span>
            <h3>70-Mark CBSE Full Paper</h3>
            <p>Exact CBSE Blueprint: 16×1M, 5×2M, 7×3M, 2×4M Case Studies, 3×5M Long Answers (33 Qs · 3 Hours).</p>
            <button type="button" class="btn btn-primary" data-start-mock="full70">Start 70-Mark Exam &rarr;</button>
          </div>

          <div class="mock-preset-card">
            <span class="badge badge-purple">HALF-LENGTH SPRINT</span>
            <h3>35-Mark Mini-Mock</h3>
            <p>Balanced board sprint: 8×1M, 3×2M, 3×3M, 1×4M Case Study, 1×5M Long Answer (16 Qs · 90 Min).</p>
            <button type="button" class="btn btn-primary" data-start-mock="mini35">Start 35-Mark Sprint &rarr;</button>
          </div>

          <div class="mock-preset-card">
            <span class="badge badge-teal">TARGETED DRILL</span>
            <h3>Chapter Timed Test</h3>
            <p>Focus on a single NCERT chapter with up to 12 mixed-mark PYQs in 45 minutes.</p>
            <select id="mockChapterSel" class="mock-select">
              ${chapters.map(([no, name]) => `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`).join("")}
            </select>
            <button type="button" class="btn btn-success" data-start-mock="chapter">Start Chapter Test &rarr;</button>
          </div>
        </div>

        ${
          hist.length
            ? `
          <div class="tool-card" style="margin-top:22px;">
            <h3>Recent Mock Test Attempts</h3>
            <div class="mock-hist-list">
              ${hist
                .map(
                  (h) => `
                <div class="mock-hist-row">
                  <div><strong>${escapeHtml(h.title)}</strong><span>${new Date(h.date).toLocaleDateString()}</span></div>
                  <div class="mock-hist-score">${h.score} / ${h.maxMarks} (${Math.round((h.score / h.maxMarks) * 100)}%)</div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
            : ""
        }
      </div>
    `;

    containerEl.querySelectorAll("[data-start-mock]").forEach((btn) => {
      btn.addEventListener("click", () => startMock(btn.getAttribute("data-start-mock")));
    });
  }

  function startMock(mode) {
    const qs = getQuestions();
    let paper = [];
    let title = "";
    let durationSec = 10800;

    if (mode === "full70") {
      title = "CBSE 70-Mark Full Board Mock";
      durationSec = 3 * 3600;
      paper = [
        ...pickN(qs.filter((q) => Number(q.marks) === 1 && parseMcq(q)), 16),
        ...pickN(qs.filter((q) => Number(q.marks) === 2), 5),
        ...pickN(qs.filter((q) => Number(q.marks) === 3), 7),
        ...pickN(qs.filter((q) => Number(q.marks) === 4), 2),
        ...pickN(qs.filter((q) => Number(q.marks) === 5), 3)
      ];
    } else if (mode === "mini35") {
      title = "CBSE 35-Mark Mini-Mock";
      durationSec = 90 * 60;
      paper = [
        ...pickN(qs.filter((q) => Number(q.marks) === 1 && parseMcq(q)), 8),
        ...pickN(qs.filter((q) => Number(q.marks) === 2), 3),
        ...pickN(qs.filter((q) => Number(q.marks) === 3), 3),
        ...pickN(qs.filter((q) => Number(q.marks) === 4), 1),
        ...pickN(qs.filter((q) => Number(q.marks) === 5), 1)
      ];
    } else {
      const chNo = Number(containerEl.querySelector("#mockChapterSel")?.value || 1);
      const chQs = qs.filter((q) => Number(q.chapter_no) === chNo);
      title = `Ch ${chNo} Timed Mock Test`;
      durationSec = 45 * 60;
      paper = pickN(chQs, Math.min(12, chQs.length)).sort((a, b) => Number(a.marks) - Number(b.marks));
    }

    if (!paper.length) {
      showToast("Not enough questions available to start this mock.");
      return;
    }

    const maxMarks = paper.reduce((s, q) => s + Number(q.marks || 1), 0);
    session = {
      title,
      paper,
      maxMarks,
      idx: 0,
      remainingSec: durationSec,
      answers: {}, // idx -> choice letter or text
      review: new Set(),
      visited: new Set([0]),
      submitted: false,
      selfScores: {} // idx -> marks awarded by self-check for non-MCQ
    };

    timerId = setInterval(() => {
      if (!session || session.submitted) return;
      session.remainingSec--;
      const clk = containerEl.querySelector("#mockClock");
      if (clk) clk.textContent = formatTime(Math.max(0, session.remainingSec));
      if (session.remainingSec <= 0) {
        submitExam();
      }
    }, 1000);

    renderExamScreen();
  }

  function renderExamScreen() {
    const q = session.paper[session.idx];
    const mcq = parseMcq(q);
    const chosen = session.answers[session.idx] || "";
    const isReviewed = session.review.has(session.idx);
    const secLabel =
      Number(q.marks) === 1 ? "Section A · 1M" :
      Number(q.marks) === 2 ? "Section B · 2M" :
      Number(q.marks) === 3 ? "Section C · 3M" :
      Number(q.marks) === 4 ? "Section D · 4M Case Study" : "Section E · 5M";

    containerEl.innerHTML = `
      <div class="mock-exam-bar">
        <div>
          <strong>${escapeHtml(session.title)}</strong>
          <span class="badge badge-blue" style="margin-left:8px;">Q ${session.idx + 1} / ${session.paper.length} · ${secLabel}</span>
        </div>
        <div class="q-action-group">
          <div class="mock-clock-pill">&#9201; <span id="mockClock">${formatTime(session.remainingSec)}</span></div>
          <button type="button" class="btn btn-danger btn-sm" id="mockSubmitBtn">Submit &amp; Grade</button>
          <button type="button" class="btn btn-secondary btn-sm" id="mockExitBtn">Exit</button>
        </div>
      </div>

      <div class="mock-exam-grid">
        <div class="mock-q-panel">
          <div class="q-badges" style="margin-bottom:10px;">
            <span class="badge badge-navy">Question ${session.idx + 1}</span>
            <span class="badge badge-teal">${q.marks} Mark${q.marks > 1 ? "s" : ""}</span>
            <span class="badge badge-gray">Ch ${q.chapter_no}: ${escapeHtml(q.chapter_name)}</span>
          </div>

          <div class="q-text">${formatRichText(mcq ? mcq.stem : q.question_text)}</div>

          ${
            q.diagram_path
              ? `<div class="q-diagram-stage" style="border:1px solid var(--border);border-radius:12px;margin:12px 0;"><img src="./${escapeHtml(q.diagram_path)}?v=5.0" alt="Exam figure" style="max-height:280px;" /></div>`
              : ""
          }

          ${
            mcq
              ? `<div class="mcq-grid ${mcq.isAR ? "ar-stack" : ""}">
                  ${mcq.options
                    .map(
                      (o) => `
                    <button type="button" class="mcq-opt ${chosen === o.letter ? "opt-correct" : ""}" data-mock-opt="${o.letter}">
                      <span class="mcq-letter">${o.letter}</span>
                      <span class="mcq-opt-text">${formatRichText(o.text)}</span>
                    </button>
                  `
                    )
                    .join("")}
                 </div>`
              : `<div class="field" style="margin-top:12px;">
                   <label>Write your steps / final answer (for self-evaluation against Official CBSE MS after submit):</label>
                   <textarea id="mockSubjAnswer" rows="5" placeholder="Write key formula, substitution, and final value with SI units...">${escapeHtml(chosen)}</textarea>
                 </div>`
          }

          <div class="mock-nav-row">
            <button type="button" class="btn btn-secondary btn-sm" id="mockPrevBtn" ${session.idx === 0 ? "disabled" : ""}>&larr; Previous</button>
            <button type="button" class="btn btn-secondary btn-sm" id="mockReviewBtn">${isReviewed ? "Unmark Review" : "Mark for Review"}</button>
            <button type="button" class="btn btn-primary btn-sm" id="mockNextBtn">${session.idx === session.paper.length - 1 ? "Review & Submit" : "Save & Next &rarr;"}</button>
          </div>
        </div>

        <aside class="mock-palette-panel">
          <h4>Question Palette</h4>
          <div class="palette-grid">
            ${session.paper
              .map((_, i) => {
                let cls = "pal-unvisited";
                if (i === session.idx) cls = "pal-current";
                else if (session.review.has(i)) cls = "pal-review";
                else if (session.answers[i]) cls = "pal-answered";
                else if (session.visited.has(i)) cls = "pal-seen";
                return `<button type="button" class="pal-btn ${cls}" data-pal-idx="${i}">${i + 1}</button>`;
              })
              .join("")}
          </div>
          <div class="palette-legend">
            <span><i class="leg-dot pal-answered"></i>Answered</span>
            <span><i class="leg-dot pal-review"></i>Review</span>
            <span><i class="leg-dot pal-unvisited"></i>Not Visited</span>
          </div>
        </aside>
      </div>
    `;

    containerEl.querySelectorAll("[data-mock-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.answers[session.idx] = btn.getAttribute("data-mock-opt");
        renderExamScreen();
      });
    });

    const ta = containerEl.querySelector("#mockSubjAnswer");
    if (ta) {
      ta.addEventListener("input", () => {
        session.answers[session.idx] = ta.value;
      });
    }

    containerEl.querySelectorAll("[data-pal-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        session.idx = Number(btn.getAttribute("data-pal-idx"));
        session.visited.add(session.idx);
        renderExamScreen();
      });
    });

    containerEl.querySelector("#mockPrevBtn").addEventListener("click", () => {
      if (session.idx > 0) {
        session.idx--;
        session.visited.add(session.idx);
        renderExamScreen();
      }
    });
    containerEl.querySelector("#mockNextBtn").addEventListener("click", () => {
      if (session.idx < session.paper.length - 1) {
        session.idx++;
        session.visited.add(session.idx);
        renderExamScreen();
      } else {
        submitExam();
      }
    });
    containerEl.querySelector("#mockReviewBtn").addEventListener("click", () => {
      if (session.review.has(session.idx)) session.review.delete(session.idx);
      else session.review.add(session.idx);
      renderExamScreen();
    });
    containerEl.querySelector("#mockSubmitBtn").addEventListener("click", submitExam);
    containerEl.querySelector("#mockExitBtn").addEventListener("click", renderLobby);
  }

  function submitExam() {
    stopTimer();
    session.submitted = true;
    // Auto-grade Section A MCQs
    session.paper.forEach((q, i) => {
      const mcq = parseMcq(q);
      if (mcq) {
        session.selfScores[i] = session.answers[i] && session.answers[i] === mcq.correctLetter ? Number(q.marks) : 0;
      } else if (session.selfScores[i] == null) {
        session.selfScores[i] = 0;
      }
    });
    renderReport();
  }

  function renderReport() {
    const totalScore = Object.values(session.selfScores).reduce((s, v) => s + Number(v || 0), 0);
    const pct = Math.round((totalScore / session.maxMarks) * 100);

    containerEl.innerHTML = `
      <div class="mock-report">
        <div class="dash-hero" style="margin-bottom:18px;">
          <div>
            <div class="dash-greeting-kicker">MOCK EXAM EVALUATION REPORT</div>
            <h2>${escapeHtml(session.title)}</h2>
            <p>Section A MCQs are auto-graded. For subjective questions (2M–5M), compare your answer against the Official CBSE Marking Scheme below and award yourself marks to finalize your board score.</p>
            <div class="dash-cta-row">
              <button type="button" class="btn-hero-white" id="saveMockReportBtn">Save Final Score (${totalScore}/${session.maxMarks})</button>
              <button type="button" class="btn-hero-glass" id="newMockBtn">Take Another Mock</button>
            </div>
          </div>
          <div class="ring-center" style="position:static;background:rgba(255,255,255,0.12);padding:18px 26px;border-radius:16px;">
            <strong style="font-size:2rem;">${totalScore} / ${session.maxMarks}</strong>
            <span>${pct}% Score</span>
          </div>
        </div>

        <div class="question-list">
          ${session.paper
            .map((q, i) => {
              const mcq = parseMcq(q);
              const ans = session.answers[i] || "";
              const awarded = session.selfScores[i] ?? 0;
              return `
                <article class="q-card marks-${q.marks}">
                  <div class="q-card-accent"></div>
                  <div class="q-card-body">
                    <div class="q-header">
                      <div class="q-badges">
                        <span class="badge badge-navy">Q${i + 1}</span>
                        <span class="badge badge-blue">${q.marks}M</span>
                        <span class="badge badge-gray">Ch ${q.chapter_no}: ${escapeHtml(q.chapter_name)}</span>
                      </div>
                      <div>
                        ${
                          mcq
                            ? `<span class="badge ${awarded > 0 ? "badge-teal" : "badge-amber"}">${awarded > 0 ? "Auto-Graded: Correct (+1)" : `Your ans: ${ans || "Skipped"} · Key: (${mcq.correctLetter})`}</span>`
                            : `<label style="font-size:0.78rem;font-weight:700;">Self-Award Marks:
                                <select data-self-score="${i}" style="padding:4px 8px;border-radius:6px;border:1px solid var(--border);">
                                  ${Array.from({ length: Number(q.marks) * 2 + 1 }, (_, k) => k * 0.5)
                                    .map((val) => `<option value="${val}" ${awarded === val ? "selected" : ""}>${val} / ${q.marks}</option>`)
                                    .join("")}
                                </select>
                              </label>`
                        }
                      </div>
                    </div>
                    <div class="q-text">${formatRichText(q.question_text)}</div>
                    ${ans && !mcq ? `<div class="note-box" style="margin:8px 0;"><strong>Your Written Attempt:</strong><br/>${escapeHtml(ans)}</div>` : ""}
                    <div class="ms-box">
                      <div class="ms-title"><span>${escapeHtml(q.ms_source_type || "Official CBSE MS")}</span><span>${q.marks}M</span></div>
                      <div class="ms-content">${formatRichText(q.marking_scheme)}</div>
                    </div>
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;

    containerEl.querySelectorAll("[data-self-score]").forEach((sel) => {
      sel.addEventListener("change", () => {
        session.selfScores[Number(sel.getAttribute("data-self-score"))] = Number(sel.value);
        renderReport();
      });
    });

    containerEl.querySelector("#saveMockReportBtn").addEventListener("click", () => {
      saveMockHistory({
        title: session.title,
        score: totalScore,
        maxMarks: session.maxMarks,
        date: new Date().toISOString()
      });
      showToast(`Saved score ${totalScore}/${session.maxMarks} to your Mock History!`);
      renderLobby();
    });

    containerEl.querySelector("#newMockBtn").addEventListener("click", renderLobby);
  }

  return { renderLobby };
}
