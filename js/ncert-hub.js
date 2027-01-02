import { openProUpgradeModal } from "./usage-pro.js?v=13.5";
// ============================================================================
// DEDICATED NCERT EXERCISES & NCERT EXEMPLAR HUB (Class XI & Class XII)
// Curated by SUBHAJIT DAS · Physics Tuition by Subhajit · SERIES: PHY-042
// ============================================================================

import { fetchCloudAiSolution, saveCloudAiSolution } from "./firebase-service.js?v=13.5";
import {
  renderRichAiOutput,
  getCachedAiSolution,
  saveCachedAiSolution,
  generateAndCacheQuestionAiSolution,
  speakWithHumanAiVoice,
  stopHumanAiVoice
} from "./ai-tutor.js?v=13.5";

const NCERT_EXAM_TYPES = new Set(["NCERT Exercise", "NCERT Exemplar"]);
const PAGE_SIZE = 20;

function renderKatexFallback(el) {
  if (!el || !window.katex || typeof window.katex.renderToString !== "function") return false;
  const skipTags = new Set(["SCRIPT", "NOSCRIPT", "STYLE", "TEXTAREA", "PRE", "OPTION", "SVG"]);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      if (!node.nodeValue || !node.nodeValue.includes("$")) return NodeFilter.FILTER_REJECT;
      let p = node.parentNode;
      while (p && p !== el) {
        if (skipTags.has(p.nodeName) || (p.classList && p.classList.contains("katex"))) {
          return NodeFilter.FILTER_REJECT;
        }
        p = p.parentNode;
      }
      return NodeFilter.FILTER_ACCEPT;
    }
  });
  const nodes = [];
  let cur;
  while ((cur = walker.nextNode())) nodes.push(cur);
  const mathRegex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  for (const textNode of nodes) {
    const raw = textNode.nodeValue;
    if (!mathRegex.test(raw)) continue;
    mathRegex.lastIndex = 0;
    const frag = document.createDocumentFragment();
    let lastIdx = 0;
    let m;
    while ((m = mathRegex.exec(raw)) !== null) {
      if (m.index > lastIdx) frag.appendChild(document.createTextNode(raw.slice(lastIdx, m.index)));
      const isDisplay = m[1] !== undefined;
      const expr = (isDisplay ? m[1] : m[2]).trim();
      const span = document.createElement("span");
      try {
        span.innerHTML = window.katex.renderToString(expr, {
          displayMode: isDisplay,
          throwOnError: false,
          strict: "ignore"
        });
      } catch (_) {
        span.textContent = m[0];
      }
      frag.appendChild(span);
      lastIdx = m.index + m[0].length;
    }
    if (lastIdx < raw.length) frag.appendChild(document.createTextNode(raw.slice(lastIdx)));
    textNode.parentNode?.replaceChild(frag, textNode);
  }
  return true;
}

function renderKatexIn(el, attempt = 0) {
  if (!el) return;
  try {
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true }
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "option"],
        throwOnError: false
      });
      return;
    }
    if (window.katex && typeof window.katex.renderToString === "function") {
      renderKatexFallback(el);
      return;
    }
    if (attempt < 15) {
      window.setTimeout(() => renderKatexIn(el, attempt + 1), 200);
    }
  } catch (_) {}
}

// Preserve UI state per class across re-mounts
const ncertStateByClass = {
  "11": { source: "all", chapter: 0, marks: "", status: "", search: "", page: 1, showAllSol: false },
  "12": { source: "all", chapter: 0, marks: "", status: "", search: "", page: 1, showAllSol: false }
};

export function mountNcertHub({
  containerEl,
  getQuestions,
  getRecords,
  formatRichText,
  escapeHtml,
  showToast,
  onUpdateRecord,
  onAskAiQuestion
}) {
  if (!containerEl) return;

  const activeClass = window.__ACTIVE_CLASS__ === "11" ? "11" : "12";
  const classLabel = activeClass === "11" ? "Class XI" : "Class XII";
  const st = ncertStateByClass[activeClass];

  const allBank = (typeof getQuestions === "function" ? getQuestions() : []) || [];
  const ncertQuestions = allBank.filter((q) => NCERT_EXAM_TYPES.has(q.exam_type));

  const exerciseCount = ncertQuestions.filter((q) => q.exam_type === "NCERT Exercise").length;
  const exemplarCount = ncertQuestions.filter((q) => q.exam_type === "NCERT Exemplar").length;

  const chapterMap = new Map();
  for (const q of ncertQuestions) {
    const no = Number(q.chapter_no);
    if (!chapterMap.has(no)) chapterMap.set(no, q.chapter_name || `Chapter ${no}`);
  }
  const chaptersSorted = [...chapterMap.entries()].sort((a, b) => a[0] - b[0]);

  function openPrintSheet(list, withSolutions) {
    if (!list.length) {
      showToast("No questions match the current filter to print.");
      return;
    }
    const win = window.open("", "_blank");
    if (!win) {
      showToast("Please allow pop-ups to print this NCERT practice sheet.");
      return;
    }
    const chTitle = st.chapter === 0 ? "All 14 Chapters" : `Chapter ${st.chapter}: ${chapterMap.get(st.chapter) || ""}`;
    const srcTitle =
      st.source === "NCERT Exercise"
        ? "Rationalised NCERT Textbook Exercises"
        : st.source === "NCERT Exemplar"
        ? "NCERT Exemplar Problems"
        : "Rationalised NCERT Exercises & NCERT Exemplar";

    const rowsHtml = list
      .map((q, idx) => {
        const badge = q.exam_type === "NCERT Exercise" ? "NCERT Exercise" : "NCERT Exemplar";
        const qBody = formatRichText ? formatRichText(q.question_text || "") : escapeHtml(q.question_text || "");
        const msBody = formatRichText ? formatRichText(q.marking_scheme || "") : escapeHtml(q.marking_scheme || "");
        return `
          <div class="pq-item">
            <div class="pq-head">
              <strong>Q${idx + 1}.</strong>
              <span class="pq-tag">${escapeHtml(badge)} · Ch ${q.chapter_no} · ${escapeHtml(q.marks_label || `${q.marks}M`)}</span>
            </div>
            <div class="pq-body">${qBody}</div>
            ${withSolutions ? `<div class="pq-sol"><strong>Solution:</strong> ${msBody}</div>` : ""}
          </div>`;
      })
      .join("");

    win.document.write(`<!DOCTYPE html>
<html><head><meta charset="UTF-8" /><title>${classLabel} ${srcTitle} — Subhajit Das</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css" />
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],ignoredTags:['script','noscript','style','textarea','pre','option'],throwOnError:false});"></script>
<style>
  @page { size: A4; margin: 12mm; }
  body { font-family: "Segoe UI", system-ui, sans-serif; color: #0f172a; line-height: 1.55; max-width: 820px; margin: 0 auto; padding: 14px; }
  .banner { background: linear-gradient(135deg, #0f766e, #2563eb); color: #fff; border-radius: 12px; padding: 14px 18px; margin-bottom: 14px; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .banner h2 { margin: 4px 0; font-size: 14.5pt; }
  .banner-sub { font-size: 9.2pt; opacity: 0.94; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 6px; }
  .pq-item { border: 1px solid #cbd5e1; border-radius: 8px; padding: 10px 13px; margin-bottom: 10px; page-break-inside: avoid; }
  .pq-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; font-size: 9.6pt; }
  .pq-tag { background: #e0f2fe; color: #0369a1; font-weight: 700; padding: 2px 8px; border-radius: 999px; font-size: 8.5pt; }
  .pq-body { font-size: 10pt; }
  .pq-sol { margin-top: 8px; padding: 8px 10px; background: #f0fdf4; border-left: 3px solid #10b981; border-radius: 5px; font-size: 9.4pt; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
  .foot { margin-top: 14px; border-top: 2px solid #0f766e; padding-top: 6px; font-size: 8.8pt; color: #334155; display: flex; justify-content: space-between; }
  @media print { .no-print { display: none; } }
</style></head><body>
  <div class="no-print" style="text-align:right;margin-bottom:10px;"><button onclick="window.print()" style="padding:7px 14px;border-radius:7px;border:none;background:#0f766e;color:#fff;font-weight:700;cursor:pointer;">&#128424; Print / Save PDF</button></div>
  <div class="banner">
    <div class="banner-sub"><span>CBSE ${classLabel} Physics (Code 042) · ${escapeHtml(chTitle)}</span><span>${list.length} Questions</span></div>
    <h2>${escapeHtml(srcTitle)} ${withSolutions ? "— Solved Practice Sheet" : "— Practice Worksheet"}</h2>
    <div class="banner-sub"><span><strong>SUBHAJIT DAS</strong> · Physics Tuition by Subhajit</span><span>SERIES: PHY-042 · &#128222; 8293425307</span></div>
  </div>
  ${rowsHtml}
  <div class="foot"><span><strong>SUBHAJIT DAS</strong> · Physics Tuition by Subhajit</span><span>SERIES: PHY-042 · Contact: 8293425307</span></div>
</body></html>`);
    win.document.close();
  }

  function render() {
    const records = (typeof getRecords === "function" ? getRecords() : {}) || {};
    const solvedTotal = ncertQuestions.filter((q) => records[q.id]?.status === "solved").length;
    const pct = ncertQuestions.length ? Math.round((solvedTotal / ncertQuestions.length) * 100) : 0;

    // Chapter counts respecting current source filter
    const countsByCh = {};
    for (const q of ncertQuestions) {
      if (st.source !== "all" && q.exam_type !== st.source) continue;
      const ch = Number(q.chapter_no);
      countsByCh[ch] = (countsByCh[ch] || 0) + 1;
    }

    const qLower = st.search.trim().toLowerCase();
    const filtered = ncertQuestions.filter((q) => {
      if (st.source !== "all" && q.exam_type !== st.source) return false;
      if (st.chapter !== 0 && Number(q.chapter_no) !== st.chapter) return false;
      if (st.marks && String(q.marks) !== st.marks) return false;
      const rec = records[q.id] || {};
      if (st.status === "solved" && rec.status !== "solved") return false;
      if (st.status === "unattempted" && rec.status === "solved") return false;
      if (st.status === "bookmarked" && !rec.bookmarked) return false;
      if (qLower) {
        const hay = `${q.id} ${q.chapter_name || ""} ${q.topic || ""} ${q.question_text || ""} ${q.marking_scheme || ""} ${q.exam_type || ""} Q${q.q_no}`.toLowerCase();
        if (!hay.includes(qLower)) return false;
      }
      return true;
    });

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    if (st.page > totalPages) st.page = totalPages;
    const startIdx = (st.page - 1) * PAGE_SIZE;
    const pageItems = filtered.slice(startIdx, startIdx + PAGE_SIZE);

    const cardsHtml = pageItems.length
      ? pageItems
          .map((q) => {
            const rec = records[q.id] || {};
            const isSolved = rec.status === "solved";
            const isBm = Boolean(rec.bookmarked);
            const isExercise = q.exam_type === "NCERT Exercise";
            const hasSavedAi = Boolean(getCachedAiSolution(q.id));
            const qHtml = formatRichText ? formatRichText(q.question_text || "") : escapeHtml(q.question_text || "");
            const msHtml = formatRichText ? formatRichText(q.marking_scheme || "") : escapeHtml(q.marking_scheme || "");
            const diagHtml = q.diagram_path
              ? `<div class="ncert-diag-wrap"><img src="./${escapeHtml(q.diagram_path)}?v=13.5" alt="${escapeHtml(q.diagram_caption || q.topic || "NCERT diagram")}" loading="lazy" />${q.diagram_caption ? `<div class="ncert-diag-cap">${escapeHtml(q.diagram_caption)}</div>` : ""}</div>`
              : "";

            return `
              <article class="question-card ncert-q-card ${isSolved ? "status-solved" : ""}">
                <div class="q-card-header">
                  <div class="q-meta-badges">
                    <span class="badge ${isExercise ? "badge-blue" : "badge-purple"}">${isExercise ? "&#128216; NCERT Exercise" : "&#128300; NCERT Exemplar"}</span>
                    <span class="badge badge-slate">Ch ${q.chapter_no}: ${escapeHtml(q.chapter_name || "")}</span>
                    <span class="badge ${q.marks >= 4 ? "badge-teal" : q.marks === 3 ? "badge-amber" : "badge-blue"}">${escapeHtml(q.marks_label || `${q.marks}M`)}</span>
                    ${q.set_code ? `<span class="badge badge-outline">${escapeHtml(q.set_code)} · Q${escapeHtml(String(q.q_no || ""))}</span>` : ""}
                  </div>
                  ${isSolved ? `<span class="badge badge-green">&#9989; Solved</span>` : ""}
                </div>

                ${q.topic ? `<div class="ncert-topic-line">${escapeHtml(q.topic)}</div>` : ""}
                <div class="q-text ncert-q-body">${qHtml}</div>
                ${diagHtml}

                <div class="marking-scheme-box ncert-sol-box ${st.showAllSol ? "" : "hidden"}" id="nc-sol-${escapeHtml(q.id)}">
                  <div class="ms-header">
                    <strong>&#9989; ${escapeHtml(q.ms_source_type || "Verified NCERT Solution")}</strong>
                  </div>
                  <div class="ms-content">${msHtml}</div>
                </div>

                <div class="ai-sol-box hidden" id="nc-ai-sol-${escapeHtml(q.id)}">
                  <div class="ai-sol-head">
                    <div class="ai-sol-title">
                      <strong>&#10024; AI Solution</strong>
                      <span class="ai-sol-status" id="nc-ai-sol-status-${escapeHtml(q.id)}"></span>
                    </div>
                    <div class="ai-sol-head-actions">
                      <button type="button" class="ai-mini-act" data-nc-speak-ai="${escapeHtml(q.id)}">&#128266; Listen</button>
                      <button type="button" class="ai-mini-act" data-nc-copy-ai="${escapeHtml(q.id)}">&#128203; Copy</button>
                      <button type="button" class="ai-mini-act" data-nc-refresh-ai="${escapeHtml(q.id)}">&#128260; Refresh</button>
                    </div>
                  </div>
                  <div class="ai-sol-body" id="nc-ai-sol-body-${escapeHtml(q.id)}"></div>
                </div>

                <div class="q-actions ncert-card-actions">
                  <button type="button" class="btn btn-primary btn-sm" data-nc-sol="${escapeHtml(q.id)}">
                    ${st.showAllSol ? "&#128214; Hide Solution" : "&#128214; View NCERT Solution"}
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm ai-sol-trigger-btn ${hasSavedAi ? "has-saved" : ""}" data-nc-ai-sol="${escapeHtml(q.id)}">
                    &#10024; AI Solution
                  </button>
                  <button type="button" class="btn ${isSolved ? "btn-success" : "btn-secondary"} btn-sm" data-nc-solve="${escapeHtml(q.id)}">
                    ${isSolved ? "&#9989; Solved" : "&#9711; Mark Solved"}
                  </button>
                  <button type="button" class="btn ${isBm ? "btn-amber" : "btn-secondary"} btn-sm" data-nc-bm="${escapeHtml(q.id)}">
                    ${isBm ? "&#11088; Bookmarked" : "&#9734; Bookmark"}
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" data-nc-ai="${escapeHtml(q.id)}">&#129302; Ask AI Tutor</button>
                  <button type="button" class="btn btn-secondary btn-sm" data-nc-copy="${escapeHtml(q.id)}">&#128203; Copy</button>
                </div>
              </article>`;
          })
          .join("")
      : `<div class="theory-coming-box">
          <h3>&#128269; No NCERT / Exemplar questions match your current filter</h3>
          <p>Try clearing the search query or switching back to All Chapters.</p>
          <div class="q-action-group" style="justify-content:center;margin-top:10px;">
            <button type="button" class="btn btn-primary btn-sm" id="ncResetEmptyBtn">Reset NCERT Filters</button>
          </div>
        </div>`;

    const paginationHtml =
      totalPages > 1
        ? `<div class="ncert-pagination">
            <button type="button" class="btn btn-secondary btn-sm" id="ncPrevPage" ${st.page <= 1 ? "disabled" : ""}>&larr; Prev</button>
            <span class="ncert-page-info">Page <strong>${st.page}</strong> of <strong>${totalPages}</strong> · Showing ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, filtered.length)} of ${filtered.length}</span>
            <button type="button" class="btn btn-secondary btn-sm" id="ncNextPage" ${st.page >= totalPages ? "disabled" : ""}>Next &rarr;</button>
          </div>`
        : "";

    containerEl.innerHTML = `
      <div class="theory-hub-shell ncert-hub-shell">
        <div class="theory-hub-hero ncert-hero-banner">
          <div class="theory-hero-left">
            <span class="theory-hero-pill">&#128218; ${classLabel.toUpperCase()} RATIONALISED NCERT &amp; EXEMPLAR HUB · CBSE CODE 042</span>
            <h2>Complete NCERT Exercises &amp; NCERT Exemplar Bank</h2>
            <p>Dedicated practice workspace separated from Board PYQs — featuring all <strong>Rationalised NCERT Textbook Back Exercises</strong> and <strong>Official NCERT Exemplar Problems</strong> (MCQ I, MCQ II, VSA, SA &amp; LA) with step-by-step solutions and inline AI Solutions across all 14 chapters.</p>
            <div class="theory-hero-stats">
              <span class="th-stat-chip">&#128218; <strong>14 / 14</strong> Chapters</span>
              <span class="th-stat-chip">&#128216; <strong>${exerciseCount}</strong> NCERT Exercises</span>
              <span class="th-stat-chip">&#128300; <strong>${exemplarCount}</strong> NCERT Exemplar</span>
              <span class="th-stat-chip">&#9989; <strong>${ncertQuestions.length}</strong> Total Verified</span>
            </div>
            <div class="th-mastery-bar-wrap">
              <div class="th-mastery-bar-head">
                <span>&#127942; Your ${classLabel} NCERT &amp; Exemplar Progress</span>
                <strong>${solvedTotal} / ${ncertQuestions.length} Solved (${pct}%)</strong>
              </div>
              <div class="th-mastery-track">
                <div class="th-mastery-fill" style="width:${pct}%"></div>
              </div>
            </div>
          </div>

          <div class="theory-mentor-card">
            <div class="th-mentor-badge">DEDICATED NCERT SECTION</div>
            <div class="th-mentor-name">SUBHAJIT DAS</div>
            <div class="th-mentor-role"><strong>Physics Tuition by Subhajit</strong></div>
            <div class="th-mentor-sub">CBSE ${classLabel} Physics · SERIES: PHY-042</div>
            <div class="th-mentor-links"><span>&#128222; 8293425307</span></div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:8px;">
              <button type="button" class="btn btn-sm th-syl-btn" id="ncPrintQsBtn">&#128424; Print Qs</button>
              <button type="button" class="btn btn-sm th-syl-btn" id="ncPrintSolBtn">&#128221; Print Solved</button>
            </div>
          </div>
        </div>

        <div class="ncert-source-bar">
          <button type="button" class="th-f-pill ${st.source === "all" ? "active" : ""}" data-nc-src="all">&#128218; All NCERT &amp; Exemplar (${ncertQuestions.length})</button>
          <button type="button" class="th-f-pill ${st.source === "NCERT Exercise" ? "active" : ""}" data-nc-src="NCERT Exercise">&#128216; NCERT Textbook Exercises (${exerciseCount})</button>
          <button type="button" class="th-f-pill ${st.source === "NCERT Exemplar" ? "active" : ""}" data-nc-src="NCERT Exemplar">&#128300; NCERT Exemplar (${exemplarCount})</button>
        </div>

        <div class="theory-ch-pills">
          <button type="button" class="v-ch-pill ${st.chapter === 0 ? "active" : ""}" data-nc-ch="0">&#127752; All 14 Chapters (${Object.values(countsByCh).reduce((a, b) => a + b, 0)})</button>
          ${chaptersSorted
            .map(([no]) => {
              const cnt = countsByCh[no] || 0;
              return `<button type="button" class="v-ch-pill ${st.chapter === no ? "active" : ""}" data-nc-ch="${no}">Ch ${no} (${cnt})</button>`;
            })
            .join("")}
        </div>

        <div class="theory-toolbar ncert-toolbar">
          <div class="theory-search-wrap">
            <span class="theory-search-icon">&#128269;</span>
            <input type="text" id="ncSearchInput" class="theory-search-input" value="${escapeHtml(st.search)}" placeholder="Search NCERT Exercise or Exemplar by keyword, formula, or Q number..." />
            ${st.search ? `<button type="button" class="theory-search-clear" id="ncSearchClear" aria-label="Clear search">&times;</button>` : ""}
          </div>
          <div class="ncert-inline-filters">
            <select id="ncMarksFilter" class="ncert-select">
              <option value="" ${st.marks === "" ? "selected" : ""}>All Marks</option>
              <option value="1" ${st.marks === "1" ? "selected" : ""}>1M (MCQ)</option>
              <option value="2" ${st.marks === "2" ? "selected" : ""}>2M (VSA)</option>
              <option value="3" ${st.marks === "3" ? "selected" : ""}>3M (SA)</option>
              <option value="4" ${st.marks === "4" ? "selected" : ""}>4M (Case)</option>
              <option value="5" ${st.marks === "5" ? "selected" : ""}>5M (LA)</option>
            </select>
            <select id="ncStatusFilter" class="ncert-select">
              <option value="" ${st.status === "" ? "selected" : ""}>All Status</option>
              <option value="unattempted" ${st.status === "unattempted" ? "selected" : ""}>Unattempted</option>
              <option value="solved" ${st.status === "solved" ? "selected" : ""}>Solved</option>
              <option value="bookmarked" ${st.status === "bookmarked" ? "selected" : ""}>Bookmarked</option>
            </select>
            <button type="button" class="btn btn-secondary btn-sm" id="ncToggleAllSolBtn">
              ${st.showAllSol ? "Hide All Solutions" : "Show All Solutions"}
            </button>
            <button type="button" class="btn btn-secondary btn-sm" id="ncResetBtn">Reset</button>
          </div>
        </div>

        <div class="ncert-results-bar">
          <span>Showing <strong>${filtered.length}</strong> ${st.source === "all" ? "NCERT &amp; Exemplar" : escapeHtml(st.source)} question${filtered.length === 1 ? "" : "s"}${st.chapter ? ` in <strong>Ch ${st.chapter}: ${escapeHtml(chapterMap.get(st.chapter) || "")}</strong>` : ""}</span>
        </div>

        <section class="question-list ncert-q-list">${cardsHtml}</section>
        ${paginationHtml}
      </div>
    `;

    renderKatexIn(containerEl);

    // Wire events
    containerEl.querySelectorAll("[data-nc-src]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.source = btn.getAttribute("data-nc-src") || "all";
        st.page = 1;
        render();
      });
    });

    containerEl.querySelectorAll("[data-nc-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        st.chapter = Number(btn.getAttribute("data-nc-ch")) || 0;
        st.page = 1;
        render();
      });
    });

    const searchEl = containerEl.querySelector("#ncSearchInput");
    searchEl?.addEventListener("input", (e) => {
      st.search = e.target.value;
      st.page = 1;
      const pos = e.target.selectionStart;
      render();
      const fresh = containerEl.querySelector("#ncSearchInput");
      if (fresh) {
        fresh.focus();
        fresh.setSelectionRange(pos, pos);
      }
    });

    containerEl.querySelector("#ncSearchClear")?.addEventListener("click", () => {
      st.search = "";
      st.page = 1;
      render();
    });

    containerEl.querySelector("#ncMarksFilter")?.addEventListener("change", (e) => {
      st.marks = e.target.value;
      st.page = 1;
      render();
    });

    containerEl.querySelector("#ncStatusFilter")?.addEventListener("change", (e) => {
      st.status = e.target.value;
      st.page = 1;
      render();
    });

    containerEl.querySelector("#ncToggleAllSolBtn")?.addEventListener("click", () => {
      st.showAllSol = !st.showAllSol;
      render();
    });

    const resetAll = () => {
      st.source = "all";
      st.chapter = 0;
      st.marks = "";
      st.status = "";
      st.search = "";
      st.page = 1;
      render();
    };
    containerEl.querySelector("#ncResetBtn")?.addEventListener("click", resetAll);
    containerEl.querySelector("#ncResetEmptyBtn")?.addEventListener("click", resetAll);

    containerEl.querySelector("#ncPrintQsBtn")?.addEventListener("click", () => openPrintSheet(filtered, false));
    containerEl.querySelector("#ncPrintSolBtn")?.addEventListener("click", () => openPrintSheet(filtered, true));

    containerEl.querySelector("#ncPrevPage")?.addEventListener("click", () => {
      if (st.page > 1) {
        st.page -= 1;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    containerEl.querySelector("#ncNextPage")?.addEventListener("click", () => {
      if (st.page < totalPages) {
        st.page += 1;
        render();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    containerEl.querySelectorAll("[data-nc-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-nc-sol");
        const box = containerEl.querySelector(`#nc-sol-${CSS.escape(qid)}`);
        if (!box) return;
        const hidden = box.classList.toggle("hidden");
        btn.innerHTML = hidden ? "&#128214; View NCERT Solution" : "&#128214; Hide Solution";
        if (!hidden) renderKatexIn(box);
      });
    });

    // Inline AI Solution toggle (mirrors PYQ Bank 1-to-1)
    containerEl.querySelectorAll("[data-nc-ai-sol]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const qid = btn.getAttribute("data-nc-ai-sol");
        const box = containerEl.querySelector(`#nc-ai-sol-${CSS.escape(qid)}`);
        const bodyEl = containerEl.querySelector(`#nc-ai-sol-body-${CSS.escape(qid)}`);
        const statusEl = containerEl.querySelector(`#nc-ai-sol-status-${CSS.escape(qid)}`);
        const q = ncertQuestions.find((item) => item.id === qid);
        if (!box || !bodyEl || !q) return;

        const isNowHidden = box.classList.toggle("hidden");
        btn.innerHTML = isNowHidden ? "&#10024; AI Solution" : "&#10024; Hide AI Solution";
        if (isNowHidden) return;

        const localCached = getCachedAiSolution(qid);
        if (localCached?.text) {
          bodyEl.innerHTML = renderRichAiOutput(localCached.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
          renderKatexIn(bodyEl);
          if (statusEl) statusEl.textContent = "Saved · Instant";
          btn.classList.add("has-saved");
          return;
        }

        bodyEl.innerHTML = `<div class="ai-sol-loading"><span class="ai-sol-spinner"></span><span>Generating concise NCERT/CBSE AI solution…</span></div>`;
        if (statusEl) statusEl.textContent = "Loading…";

        try {
          const cloudCached = await fetchCloudAiSolution(qid);
          if (cloudCached?.text) {
            saveCachedAiSolution(qid, cloudCached.text);
            bodyEl.innerHTML = renderRichAiOutput(cloudCached.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
            renderKatexIn(bodyEl);
            if (statusEl) statusEl.textContent = "Saved · Instant";
            btn.classList.add("has-saved");
            return;
          }
        } catch (_) {}

        try {
          const res = await generateAndCacheQuestionAiSolution(q);
          bodyEl.innerHTML = renderRichAiOutput(res.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
          renderKatexIn(bodyEl);
          if (statusEl) statusEl.textContent = "Saved for instant access";
          btn.classList.add("has-saved");
          saveCloudAiSolution(qid, res.text).catch(() => {});
        } catch (err) {
          bodyEl.innerHTML = `<div class="ai-sol-error">Could not generate AI solution right now (${escapeHtml(err?.message || "network error")}). Please try again.</div>`;
          if (statusEl) statusEl.textContent = "Failed";
        }
      });
    });

    containerEl.querySelectorAll("[data-nc-refresh-ai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-nc-refresh-ai");
        const bodyEl = containerEl.querySelector(`#nc-ai-sol-body-${CSS.escape(qid)}`);
        const statusEl = containerEl.querySelector(`#nc-ai-sol-status-${CSS.escape(qid)}`);
        const q = ncertQuestions.find((item) => item.id === qid);
        if (!bodyEl || !q || btn.dataset.refreshing === "1") return;

        btn.dataset.refreshing = "1";
        btn.classList.add("is-loading");
        btn.innerHTML = "&#9203; Refreshing…";
        if (statusEl) statusEl.textContent = "Refreshing in background…";

        generateAndCacheQuestionAiSolution(q, { forceRefresh: true })
          .then((res) => {
            if (document.body.contains(bodyEl)) {
              bodyEl.innerHTML = renderRichAiOutput(res.text, escapeHtml, { autoDiagram: !q.diagram_path, contextText: q.question_text });
              renderKatexIn(bodyEl);
              if (statusEl) statusEl.textContent = "Updated just now";
            }
            saveCloudAiSolution(qid, res.text).catch(() => {});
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
      });
    });

    containerEl.querySelectorAll("[data-nc-copy-ai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-nc-copy-ai");
        const cached = getCachedAiSolution(qid);
        if (cached?.text) {
          navigator.clipboard?.writeText(cached.text);
          showToast("AI Solution copied!");
        }
      });
    });

    containerEl.querySelectorAll("[data-nc-speak-ai]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const qid = btn.getAttribute("data-nc-speak-ai");
        const cached = getCachedAiSolution(qid);
        if (!cached?.text) return;
        if (btn.dataset.playing === "1") {
          stopHumanAiVoice();
          btn.dataset.playing = "0";
          btn.classList.remove("is-loading", "is-playing");
          btn.innerHTML = "&#128266; Listen";
          return;
        }
        btn.dataset.playing = "1";
        btn.classList.add("is-loading");
        btn.innerHTML = "&#128266; Loading…";
        await speakWithHumanAiVoice({
          text: cached.text,
          onStart: () => {
            btn.classList.remove("is-loading");
            btn.classList.add("is-playing");
            btn.innerHTML = "&#9209; Stop";
          },
          onEnd: () => {
            btn.dataset.playing = "0";
            btn.classList.remove("is-loading", "is-playing");
            btn.innerHTML = "&#128266; Listen";
          },
          onError: () => {
            btn.dataset.playing = "0";
            btn.classList.remove("is-loading", "is-playing");
            btn.innerHTML = "&#128266; Listen";
            showToast("Voice playback unavailable right now.");
          },
          showToast
        });
      });
    });

    containerEl.querySelectorAll("[data-nc-solve]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const qid = btn.getAttribute("data-nc-solve");
        const cur = records[qid] || {};
        const nextStatus = cur.status === "solved" ? "" : "solved";
        if (onUpdateRecord) await onUpdateRecord(qid, { status: nextStatus });
        render();
      });
    });

    containerEl.querySelectorAll("[data-nc-bm]").forEach((btn) => {
      btn.addEventListener("click", async () => {
        const qid = btn.getAttribute("data-nc-bm");
        const cur = records[qid] || {};
        if (onUpdateRecord) await onUpdateRecord(qid, { bookmarked: !cur.bookmarked });
        render();
      });
    });

    containerEl.querySelectorAll("[data-nc-ai]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-nc-ai");
        const q = ncertQuestions.find((item) => item.id === qid);
        if (q && onAskAiQuestion) onAskAiQuestion(q, "chat");
      });
    });

    containerEl.querySelectorAll("[data-nc-copy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qid = btn.getAttribute("data-nc-copy");
        const q = ncertQuestions.find((item) => item.id === qid);
        if (q) {
          const plain = `[${q.exam_type} · Ch ${q.chapter_no} · Q${q.q_no}] ${q.question_text || ""}`;
          navigator.clipboard?.writeText(plain);
          showToast("NCERT question copied!");
        }
      });
    });
  }

  render();
}
