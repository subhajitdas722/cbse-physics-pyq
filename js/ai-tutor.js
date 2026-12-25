/**
 * CBSE Class XII Physics (042) — AI Physics Tutor, Adaptive Mock Analyzer & Handwritten Answer Evaluator (v5.2)
 * Dual-Mode Architecture:
 *  1. Built-in Smart Physics AI Engine (100% Free & Offline): analyzes student mastery,
 *     weak chapters, linked formulas, marking schemes, CBSE board traps, and interactive
 *     CBSE step-marking rubric self-evaluation.
 *  2. Optional Live Gemini AI Mode: paste a free Google AI Studio API key to unlock
 *     live generative tutoring & Gemini Vision handwritten answer sheet evaluation via gemini-2.5-flash.
 */

import { CHAPTER_FORMULAS, getMatchingFormulasForQuestion } from "./physics-vault.js?v=5.2";

/**
 * OPTIONAL SHARED AI PROXY URL (Cloudflare Worker — see cloudflare-worker/worker.js):
 * Paste your deployed Worker URL below so ALL students get Live Gemini 2.5 Flash AI
 * + Handwritten Photo Step-Marking automatically without entering any API key!
 * Example: export const AI_PROXY_URL = "https://cbse-physics-ai.yourname.workers.dev";
 */
export const AI_PROXY_URL = "https://young-glitter-45cc.subhajitdas722.workers.dev";

const GEMINI_KEY_STORAGE = "cbse_phy_gemini_api_key_v5";

export function getSavedGeminiKey() {
  return localStorage.getItem(GEMINI_KEY_STORAGE) || "";
}

export function saveGeminiKey(key) {
  const clean = String(key || "").trim();
  if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
  else localStorage.removeItem(GEMINI_KEY_STORAGE);
}

/**
 * Compute weak chapters & personalized AI recommendations from student records
 */
export function analyzeStudentWeakSpots(questions, records) {
  const chStats = new Map();
  for (const q of questions) {
    const ch = Number(q.chapter_no);
    if (!chStats.has(ch)) {
      chStats.set(ch, {
        ch,
        name: q.chapter_name,
        total: 0,
        solved: 0,
        revise: 0,
        wrongMcq: 0,
        unattempted: 0
      });
    }
    const st = chStats.get(ch);
    st.total++;
    const rec = records[q.id];
    if (rec?.status === "solved") st.solved++;
    else if (rec?.status === "revise") st.revise++;
    else st.unattempted++;
    if (rec && rec.mcqChoice && rec.mcqCorrect === false) st.wrongMcq++;
  }

  const list = [...chStats.values()].map((s) => {
    const masteryPct = s.total ? Math.round((s.solved / s.total) * 100) : 0;
    const priorityScore = (100 - masteryPct) + s.wrongMcq * 18 + s.revise * 10;
    return { ...s, masteryPct, priorityScore };
  });

  list.sort((a, b) => b.priorityScore - a.priorityScore);
  return {
    weakest: list.slice(0, 4),
    strongest: [...list].sort((a, b) => b.masteryPct - a.masteryPct).slice(0, 3),
    all: list
  };
}

/**
 * Call Gemini REST API (supports optional imageBase64 + mimeType for Gemini Vision)
 */
async function askGeminiLive(prompt, apiKey, imagePayload = null) {
  // Prefer secure Cloudflare Worker proxy if configured (zero API key needed by students)
  if (AI_PROXY_URL && !apiKey) {
    const proxyRes = await fetch(AI_PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt, imagePayload })
    });
    const proxyData = await proxyRes.json().catch(() => ({}));
    if (!proxyRes.ok) {
      throw new Error(proxyData.error || `AI Proxy error (${proxyRes.status})`);
    }
    return proxyData.reply || "No response received from AI Proxy.";
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const parts = [
    {
      text: `You are an expert CBSE Class XII Physics (Code 042) board examiner and friendly tutor. Give crisp, exam-ready, step-by-step answers with formulas, SI units, and official CBSE step-marking tips.\n\nStudent request:\n${prompt}`
    }
  ];
  if (imagePayload?.base64 && imagePayload?.mimeType) {
    parts.push({
      inline_data: {
        mime_type: imagePayload.mimeType,
        data: imagePayload.base64
      }
    });
  }

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts }]
    })
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini API error (${res.status}). Check your API key. ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response received from Gemini.";
}

/**
 * Resize/compress uploaded handwritten answer image in browser for fast Gemini Vision upload
 */
function compressImageToBase64(file, maxDim = 1400) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Could not read image file."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image file."));
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL("image/jpeg", 0.84);
        const base64 = dataUrl.split(",")[1];
        resolve({ dataUrl, base64, mimeType: "image/jpeg" });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function buildSmartLocalReply(userPrompt, questions, records, activeQuestion = null) {
  const lower = userPrompt.toLowerCase();

  // 1. If explaining a specific PYQ
  if (activeQuestion && (lower.includes("explain") || lower.includes("hint") || lower.includes("solve") || lower.includes("help") || lower.includes("step"))) {
    const matchedFormulas = getMatchingFormulasForQuestion(activeQuestion).slice(0, 3);
    const fBlock = matchedFormulas.length
      ? matchedFormulas.map((f) => `• **${f.label}**: ${f.eq.replace(/<[^>]+>/g, "")} — *${f.whenToUse}*`).join("\n")
      : "• Review the core NCERT relation for Chapter " + activeQuestion.chapter_no;

    return [
      `### AI Step-by-Step Breakdown — ${activeQuestion.year} ${activeQuestion.exam_type} Q${activeQuestion.q_no} (${activeQuestion.marks}M)`,
      `**Chapter ${activeQuestion.chapter_no}:** ${activeQuestion.chapter_name} → *${activeQuestion.topic}*`,
      ``,
      `**1. Key Formula(s) to Apply:**`,
      fBlock,
      ``,
      `**2. Board Exam Approach:**`,
      `• Identify given physical quantities and convert all values to **SI units** (m, kg, s, A, C, V, T).`,
      `• Write the symbolic formula first — CBSE awards **½ to 1 mark** just for the correct formula even if arithmetic slips.`,
      activeQuestion.marks >= 3
        ? `• Draw a neat labelled diagram/ray/circuit sketch with arrows to secure full ${activeQuestion.marks} marks.`
        : `• Check sign conventions (+/−) and vector directions carefully before locking your final answer.`,
      ``,
      `**3. Official Marking Scheme Key:**`,
      `${(activeQuestion.marking_scheme || "Refer to the Marking Scheme toggle on the card.").slice(0, 520)}`
    ].join("\n");
  }

  // 2. Study Plan / Weak Chapter Analysis
  if (lower.includes("weak") || lower.includes("plan") || lower.includes("strategy") || lower.includes("score") || lower.includes("mock")) {
    const { weakest, strongest } = analyzeStudentWeakSpots(questions, records);
    return [
      `### AI Personalized CBSE Board Study Strategy`,
      `Based on your current portal attempt history:`,
      ``,
      `**Top Priority Chapters to Boost Your Score Fastest:**`,
      ...weakest.map(
        (w, idx) => `${idx + 1}. **Ch ${w.ch}: ${w.name}** — ${w.solved}/${w.total} solved (${w.masteryPct}%)${w.wrongMcq ? ` · ${w.wrongMcq} wrong MCQs` : ""}`
      ),
      ``,
      `**Your Strongest Chapters So Far:**`,
      ...strongest.map((s) => `• **Ch ${s.ch}: ${s.name}** (${s.masteryPct}% mastered)`),
      ``,
      `**Recommended Next 45-Minute Action Plan:**`,
      `1. Open **Formula Vault** for **Ch ${weakest[0]?.ch || 9}** and run **60s Formula Blitz** or **Flip Flashcards**.`,
      `2. Click **AI Adaptive Mock Test** in the Mock Test tab to drill your exact weak spots under a timer.`,
      `3. Use **Check Handwritten Answer** above on 1 long-answer derivation to verify CBSE step-marking.`
    ].join("\n");
  }

  // 3. Formula / Concept search across the 14-chapter Formula Vault & 284 PYQs
  const tokens = lower.split(/[^a-z0-9]+/).filter((w) => w.length > 2 && !["what", "how", "the", "for", "and", "explain", "formula", "physics", "cbse", "give", "tell", "about"].includes(w));
  const matchedFormulas = [];
  for (const [chNo, ch] of Object.entries(CHAPTER_FORMULAS)) {
    for (const f of ch.formulas) {
      const hay = `${ch.name} ${f.label} ${f.units} ${f.whenToUse} ${(f.keywords || []).join(" ")}`.toLowerCase();
      const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
      if (score > 0) matchedFormulas.push({ chNo, chName: ch.name, f, score });
    }
  }
  matchedFormulas.sort((a, b) => b.score - a.score);

  const matchedPyqs = questions
    .map((q) => {
      const hay = `${q.chapter_name} ${q.topic} ${q.question_text}`.toLowerCase();
      const score = tokens.reduce((acc, t) => acc + (hay.includes(t) ? 1 : 0), 0);
      return { q, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (matchedFormulas.length || matchedPyqs.length) {
    const lines = [`### AI Physics Knowledge Match`];
    if (matchedFormulas.length) {
      lines.push(`**Relevant NCERT Formulas:**`);
      for (const m of matchedFormulas.slice(0, 3)) {
        lines.push(`• **${m.f.label}** (Ch ${m.chNo}): \`${m.f.eq.replace(/<[^>]+>/g, "")}\` — ${m.f.whenToUse}`);
      }
    }
    if (matchedPyqs.length) {
      lines.push(``, `**Related CBSE Board PYQs (2023–2026):**`);
      for (const m of matchedPyqs) {
        lines.push(`• **${m.q.year} ${m.q.exam_type} Q${m.q.q_no} (${m.q.marks}M, Ch ${m.q.chapter_no})**: ${(m.q.question_text || "").replace(/<[^>]+>/g, "").slice(0, 120)}…`);
      }
    }
    lines.push(``, `*Tip: Add a free Gemini API key above anytime for full conversational derivations and photo answer grading.*`);
    return lines.join("\n");
  }

  return [
    `### CBSE Physics AI Tutor Ready`,
    `Ask me about any Class XII Physics topic (e.g., *"Gauss's law"*, *"Lens Maker's formula"*, *"Series LCR resonance"*, *"Photoelectric stopping potential"*, or *"Make my weak-chapter study plan"*).`,
    ``,
    `You can also switch to **Handwritten Answer Evaluator** above to grade photos of your 2M/3M/5M derivations!`
  ].join("\n");
}

function renderMarkdownLite(md, escapeHtml) {
  let html = escapeHtml(md);
  html = html.replace(/^### (.+)$/gm, '<h4 class="ai-md-h">$1</h4>');
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  html = html.replace(/`([^`]+)`/g, '<code class="ai-code">$1</code>');
  html = html.replace(/\n/g, "<br>");
  return html;
}

export function mountAiTutorPanel({
  containerEl,
  getQuestions,
  getRecords,
  escapeHtml,
  showToast,
  initialQuestion = null,
  initialMode = "chat", // "chat" | "evaluator"
  compact = false
}) {
  if (!containerEl) return;

  const history = [];
  const savedKey = getSavedGeminiKey();
  const qs = getQuestions();
  const recs = getRecords();
  const analysis = analyzeStudentWeakSpots(qs, recs);
  const subjectiveQs = qs.filter((q) => Number(q.marks) >= 2);
  let selectedEvalQ = initialQuestion || subjectiveQs[0] || qs[0] || null;
  let uploadedImage = null;
  let activeSubTab = initialMode === "evaluator" && !compact ? "evaluator" : "chat";

  containerEl.innerHTML = `
    <div class="ai-shell ${compact ? "ai-compact" : ""}">
      <div class="ai-header-card">
        <div>
          <span class="badge badge-purple">AI PHYSICS TUTOR &amp; EXAMINER · CBSE 042</span>
          <h3>${compact ? "AI Mock Coach & Instant Doubt Solver" : "Smart CBSE Physics AI Tutor & Handwritten Answer Evaluator"}</h3>
          <p>Works instantly offline with your 284-PYQ &amp; 73-Formula knowledge base—or connect a free Gemini API key for live solving and Gemini Vision handwritten step-marking.</p>
        </div>
        <div class="ai-key-box">
          <span class="badge ${(savedKey || AI_PROXY_URL) ? "badge-teal" : "badge-blue"}" id="aiModeBadge">${savedKey ? "Live Gemini AI Connected" : AI_PROXY_URL ? "Shared Live Gemini AI Active" : "Built-in Smart AI Active"}</span>
          <button type="button" class="btn btn-secondary btn-sm" id="aiToggleKeyBtn">${savedKey ? "Update API Key" : "Connect Gemini API Key"}</button>
        </div>
      </div>

      <div id="aiKeyDrawer" class="ai-key-drawer hidden">
        <input type="password" id="aiKeyInput" placeholder="Paste your Google AI Studio Gemini API Key (stored only in your browser)" value="${escapeHtml(savedKey)}" />
        <button type="button" class="btn btn-primary btn-sm" id="aiSaveKeyBtn">Save Key</button>
        <button type="button" class="btn btn-secondary btn-sm" id="aiClearKeyBtn">Use Offline AI</button>
      </div>

      ${
        !compact
          ? `
        <div class="tabs" style="margin-bottom:14px;">
          <button type="button" class="tab-btn ${activeSubTab === "chat" ? "active" : ""}" data-aisub="chat">&#10024; AI Doubt Chat &amp; Study Coach</button>
          <button type="button" class="tab-btn ${activeSubTab === "evaluator" ? "active" : ""}" data-aisub="evaluator">&#128248; Handwritten Answer Evaluator (Step-Marking)</button>
        </div>
      `
          : ""
      }

      <!-- PANEL A: AI CHAT -->
      <div id="aiPanelChat" class="${activeSubTab === "chat" ? "" : "hidden"}">
        <div class="ai-quick-chips">
          <button type="button" class="ai-chip-btn" data-ai-prompt="Analyze my weak chapters and build a 7-day CBSE board study plan">Analyze My Weak Chapters</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Explain Gauss's Law applications and board exam tips">Gauss's Law Tips</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Explain Series LCR resonance and phasor diagram">Series LCR Resonance</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Explain Lens Maker's formula and sign conventions">Lens Maker's Formula</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Explain Photoelectric effect and stopping potential graph">Photoelectric Effect</button>
        </div>

        <div id="aiMessages" class="ai-messages"></div>

        <form id="aiChatForm" class="ai-input-row">
          <input type="text" id="aiChatInput" placeholder="Ask any CBSE Class XII Physics doubt, formula, derivation, or strategy question..." required />
          <button type="submit" class="btn btn-primary" id="aiSendBtn">Ask AI &rarr;</button>
        </form>
      </div>

      <!-- PANEL B: HANDWRITTEN ANSWER AI EVALUATOR -->
      ${
        !compact
          ? `
        <div id="aiPanelEval" class="eval-shell ${activeSubTab === "evaluator" ? "" : "hidden"}">
          <div class="eval-grid">
            <div class="eval-col">
              <label class="calc-const-label" for="evalQSelect">1. Select CBSE PYQ (2M / 3M / 4M / 5M)</label>
              <select id="evalQSelect" class="eval-select">
                ${subjectiveQs
                  .map(
                    (q) =>
                      `<option value="${escapeHtml(q.id)}" ${selectedEvalQ?.id === q.id ? "selected" : ""}>[${q.year} ${escapeHtml(q.exam_type)} Q${q.q_no} · ${q.marks}M · Ch ${q.chapter_no}] ${escapeHtml((q.topic || "").slice(0, 48))}</option>`
                  )
                  .join("")}
              </select>

              <div id="evalQPreview" class="eval-q-preview"></div>

              <label class="calc-const-label" style="margin-top:12px;">2. Upload Photo of Handwritten Answer (or type steps below)</label>
              <div class="eval-upload-zone" id="evalUploadZone">
                <input type="file" id="evalFileInput" accept="image/*" capture="environment" class="hidden" />
                <button type="button" class="btn btn-secondary btn-sm" id="evalPickPhotoBtn">&#128247; Upload / Take Photo of Answer Sheet</button>
                <span id="evalFileName" style="font-size:0.82rem;color:var(--muted);">Supports JPG / PNG / WebP · auto-compressed for fast grading</span>
                <img id="evalPreviewImg" class="eval-preview-img hidden" alt="Uploaded handwritten answer preview" />
              </div>

              <textarea id="evalTextInput" class="eval-textarea" placeholder="Optional: type or paste your derivation/numerical steps if not uploading a photo..."></textarea>

              <div class="q-action-group" style="margin-top:10px;">
                <button type="button" class="btn btn-primary" id="evalRunBtn">&#10024; Grade With CBSE Step-Marking</button>
                <button type="button" class="btn btn-secondary btn-sm" id="evalClearBtn">Clear</button>
              </div>
            </div>

            <div class="eval-col">
              <div class="eval-result-box" id="evalResultBox">
                <span class="badge badge-blue">CBSE STEP-MARKING FEEDBACK</span>
                <h4 style="margin:8px 0 6px;">Ready to Evaluate Your Solution</h4>
                <p style="margin:0;color:var(--muted);font-size:0.88rem;">
                  Upload a clear photo of your handwritten derivation/numerical and click <strong>Grade With CBSE Step-Marking</strong>.
                  With a free Gemini API key connected, Gemini Vision inspects your handwriting line-by-line against the official CBSE Marking Scheme. Without an API key, you get an interactive CBSE Step-Marking Rubric side-by-side with the official key!
                </p>
              </div>
            </div>
          </div>
        </div>
      `
          : ""
      }
    </div>
  `;

  const msgBox = containerEl.querySelector("#aiMessages");
  const form = containerEl.querySelector("#aiChatForm");
  const input = containerEl.querySelector("#aiChatInput");
  const sendBtn = containerEl.querySelector("#aiSendBtn");
  const keyDrawer = containerEl.querySelector("#aiKeyDrawer");
  const keyInput = containerEl.querySelector("#aiKeyInput");
  const modeBadge = containerEl.querySelector("#aiModeBadge");

  // Sub-tab switching
  containerEl.querySelectorAll("[data-aisub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubTab = btn.getAttribute("data-aisub");
      containerEl.querySelectorAll("[data-aisub]").forEach((b) => b.classList.toggle("active", b === btn));
      containerEl.querySelector("#aiPanelChat")?.classList.toggle("hidden", activeSubTab !== "chat");
      containerEl.querySelector("#aiPanelEval")?.classList.toggle("hidden", activeSubTab !== "evaluator");
    });
  });

  function appendMsg(role, content) {
    history.push({ role, content });
    const div = document.createElement("div");
    div.className = `ai-msg ai-msg-${role}`;
    div.innerHTML = `
      <div class="ai-msg-role">${role === "user" ? "You" : "Physics AI"}</div>
      <div class="ai-msg-body">${renderMarkdownLite(content, escapeHtml)}</div>
    `;
    msgBox.appendChild(div);
    msgBox.scrollTop = msgBox.scrollHeight;
  }

  async function handleAsk(promptText, contextQuestion = null) {
    appendMsg("user", promptText);
    sendBtn.disabled = true;
    sendBtn.textContent = "Thinking...";
    try {
      const apiKey = getSavedGeminiKey();
      let reply = "";
      if (apiKey || AI_PROXY_URL) {
        const extraCtx = contextQuestion
          ? `\nQuestion Context: [${contextQuestion.year} ${contextQuestion.exam_type} Q${contextQuestion.q_no}, ${contextQuestion.marks}M, Ch ${contextQuestion.chapter_no}: ${contextQuestion.chapter_name}]\n${contextQuestion.question_text}\nOfficial Marking Scheme: ${contextQuestion.marking_scheme}`
          : "";
        reply = await askGeminiLive(promptText + extraCtx, apiKey);
      } else {
        reply = buildSmartLocalReply(promptText, getQuestions(), getRecords(), contextQuestion);
      }
      appendMsg("bot", reply);
    } catch (err) {
      const fallback = buildSmartLocalReply(promptText, getQuestions(), getRecords(), contextQuestion);
      appendMsg("bot", `*Live API unavailable (${err.message}). Showing Smart Built-in AI answer:*\n\n${fallback}`);
    } finally {
      sendBtn.disabled = false;
      sendBtn.textContent = "Ask AI →";
    }
  }

  // Initial welcome or question explanation
  if (initialQuestion && activeSubTab === "chat") {
    handleAsk(
      `Explain ${initialQuestion.year} ${initialQuestion.exam_type} Q${initialQuestion.q_no} (${initialQuestion.marks}M) step-by-step with key formulas`,
      initialQuestion
    );
  } else {
    const topWeak = analysis.weakest[0];
    appendMsg(
      "bot",
      `### Ready to boost your CBSE Class XII Physics score!\nYour highest-impact focus right now is **Ch ${topWeak?.ch || 9}: ${topWeak?.name || "Ray Optics"}** (${topWeak?.masteryPct ?? 0}% solved). Tap a quick prompt above, ask any Physics question, or switch to **Handwritten Answer Evaluator** to grade your written work.`
    );
  }

  containerEl.querySelector("#aiToggleKeyBtn").addEventListener("click", () => {
    keyDrawer.classList.toggle("hidden");
  });
  containerEl.querySelector("#aiSaveKeyBtn").addEventListener("click", () => {
    saveGeminiKey(keyInput.value);
    const hasKey = Boolean(getSavedGeminiKey());
    modeBadge.textContent = hasKey ? "Live Gemini AI Connected" : "Built-in Smart AI Active";
    modeBadge.className = `badge ${hasKey ? "badge-teal" : "badge-blue"}`;
    keyDrawer.classList.add("hidden");
    showToast(hasKey ? "Gemini API key saved locally!" : "Switched to Built-in Smart AI.");
  });
  containerEl.querySelector("#aiClearKeyBtn").addEventListener("click", () => {
    saveGeminiKey("");
    keyInput.value = "";
    modeBadge.textContent = "Built-in Smart AI Active";
    modeBadge.className = "badge badge-blue";
    keyDrawer.classList.add("hidden");
    showToast("Using Built-in Offline Physics AI.");
  });

  containerEl.querySelectorAll("[data-ai-prompt]").forEach((btn) => {
    btn.addEventListener("click", () => handleAsk(btn.getAttribute("data-ai-prompt")));
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    input.value = "";
    handleAsk(val, initialQuestion);
  });

  // =========================================================================
  // HANDWRITTEN ANSWER EVALUATOR LOGIC
  // =========================================================================
  if (!compact) {
    const evalSelect = containerEl.querySelector("#evalQSelect");
    const evalPreview = containerEl.querySelector("#evalQPreview");
    const evalFileInput = containerEl.querySelector("#evalFileInput");
    const evalPickBtn = containerEl.querySelector("#evalPickPhotoBtn");
    const evalFileName = containerEl.querySelector("#evalFileName");
    const evalImg = containerEl.querySelector("#evalPreviewImg");
    const evalText = containerEl.querySelector("#evalTextInput");
    const evalRunBtn = containerEl.querySelector("#evalRunBtn");
    const evalClearBtn = containerEl.querySelector("#evalClearBtn");
    const evalResultBox = containerEl.querySelector("#evalResultBox");

    function renderSelectedEvalQ() {
      if (!selectedEvalQ || !evalPreview) return;
      evalPreview.innerHTML = `
        <div style="display:flex;justify-content:space-between;gap:8px;margin-bottom:6px;">
          <strong>${selectedEvalQ.year} ${escapeHtml(selectedEvalQ.exam_type)} · Q${selectedEvalQ.q_no}</strong>
          <span class="badge badge-amber">${escapeHtml(selectedEvalQ.marks_label || selectedEvalQ.marks + "M")}</span>
        </div>
        <div style="font-size:0.88rem;line-height:1.5;">${escapeHtml((selectedEvalQ.question_text || "").replace(/<[^>]+>/g, "").slice(0, 320))}${(selectedEvalQ.question_text || "").length > 320 ? "…" : ""}</div>
      `;
    }
    renderSelectedEvalQ();

    evalSelect?.addEventListener("change", () => {
      selectedEvalQ = subjectiveQs.find((q) => q.id === evalSelect.value) || selectedEvalQ;
      renderSelectedEvalQ();
    });

    evalPickBtn?.addEventListener("click", () => evalFileInput?.click());
    evalFileInput?.addEventListener("change", async () => {
      const file = evalFileInput.files?.[0];
      if (!file) return;
      try {
        evalFileName.textContent = "Optimizing photo...";
        uploadedImage = await compressImageToBase64(file);
        evalImg.src = uploadedImage.dataUrl;
        evalImg.classList.remove("hidden");
        evalFileName.textContent = `Loaded: ${file.name}`;
      } catch (err) {
        evalFileName.textContent = err.message;
      }
    });

    evalClearBtn?.addEventListener("click", () => {
      uploadedImage = null;
      if (evalFileInput) evalFileInput.value = "";
      evalImg?.classList.add("hidden");
      if (evalFileName) evalFileName.textContent = "Supports JPG / PNG / WebP · auto-compressed for fast grading";
      if (evalText) evalText.value = "";
    });

    function renderOfflineRubricEvaluator(q, reasonNote = "") {
      const maxM = Number(q?.marks) || 3;
      const steps = [
        { label: "Correct symbolic NCERT formula / principle stated", wt: 0.5 },
        { label: "Given data converted accurately to SI units", wt: 0.5 },
        { label: "Valid intermediate derivation / substitution steps", wt: Math.max(0.5, maxM - 2) },
        { label: "Correct final numerical / expression with SI unit & sign", wt: 0.5 },
        { label: "Neat labelled diagram / ray arrows / vector directions", wt: 0.5 }
      ];
      evalResultBox.innerHTML = `
        <span class="badge badge-teal">CBSE STEP-MARKING RUBRIC SELF-EVALUATOR</span>
        ${reasonNote ? `<p style="font-size:0.82rem;color:#b45309;margin:6px 0;">${escapeHtml(reasonNote)}</p>` : ""}
        <h4 style="margin:8px 0 4px;">Check Your Work Against Official Marking Scheme (${maxM} Marks)</h4>
        <div class="eval-ms-ref">
          <strong>Official CBSE Marking Scheme:</strong><br/>
          ${escapeHtml((q?.marking_scheme || "Refer to marking scheme.").slice(0, 680))}
        </div>
        <div class="eval-rubric-list">
          ${steps
            .map(
              (s, i) => `
            <label class="eval-rubric-item">
              <input type="checkbox" class="eval-rubric-chk" data-wt="${s.wt}" id="rubric-${i}" />
              <span>${escapeHtml(s.label)}</span>
              <strong>+${s.wt}M</strong>
            </label>
          `
            )
            .join("")}
        </div>
        <div class="eval-score-bar">
          <span>Your Step-Marked Score:</span>
          <strong id="evalRubricScore">0 / ${maxM} Marks</strong>
        </div>
        <p style="font-size:0.8rem;color:var(--muted);margin:8px 0 0;">
          Want automatic AI handwriting inspection? Click <strong>Connect Gemini API Key</strong> at the top with a free Google AI Studio key!
        </p>
      `;

      const updateScore = () => {
        let sum = 0;
        evalResultBox.querySelectorAll(".eval-rubric-chk:checked").forEach((c) => {
          sum += Number(c.getAttribute("data-wt") || 0);
        });
        sum = Math.min(maxM, sum);
        const out = evalResultBox.querySelector("#evalRubricScore");
        if (out) out.textContent = `${sum} / ${maxM} Marks`;
      };
      evalResultBox.querySelectorAll(".eval-rubric-chk").forEach((c) => c.addEventListener("change", updateScore));
    }

    evalRunBtn?.addEventListener("click", async () => {
      if (!selectedEvalQ) return;
      const typed = (evalText?.value || "").trim();
      if (!uploadedImage && !typed) {
        showToast("Upload a photo of your answer or type your steps first.");
        return;
      }

      const apiKey = getSavedGeminiKey();
      if (!apiKey && !AI_PROXY_URL) {
        renderOfflineRubricEvaluator(
          selectedEvalQ,
          "Built-in Offline Mode active — use the interactive CBSE Step-Marking Rubric below (or add a free Gemini API key for automatic Vision photo grading)."
        );
        return;
      }

      evalRunBtn.disabled = true;
      evalRunBtn.textContent = "Grading with Gemini Vision...";
      evalResultBox.innerHTML = `<div style="padding:18px;text-align:center;color:var(--muted);">Inspecting steps, formulas, SI units, and diagrams against CBSE Marking Scheme...</div>`;

      try {
        const prompt = [
          `Grade this CBSE Class XII Physics student's answer strictly using CBSE board step-marking.`,
          `Question (${selectedEvalQ.year} ${selectedEvalQ.exam_type} Q${selectedEvalQ.q_no}, Max Marks: ${selectedEvalQ.marks}):`,
          selectedEvalQ.question_text,
          `Official CBSE Marking Scheme:`,
          selectedEvalQ.marking_scheme,
          typed ? `Student typed steps:\n${typed}` : `Student uploaded a photo of their handwritten solution (attached).`,
          `Return a concise structured evaluation with:`,
          `### Estimated Marks: X / ${selectedEvalQ.marks}`,
          `1. **Step-by-Step Mark Breakdown** (Formula mark, SI conversion, derivation/substitution, final answer & unit, diagram/arrows)`,
          `2. **Exact Mistakes or Missing Points**`,
          `3. **How to Secure Full ${selectedEvalQ.marks}/${selectedEvalQ.marks} Marks**`
        ].join("\n\n");

        const reply = await askGeminiLive(prompt, apiKey, uploadedImage);
        evalResultBox.innerHTML = `
          <span class="badge badge-teal">GEMINI VISION CBSE STEP-MARKING REPORT</span>
          <div class="ai-msg-body" style="margin-top:10px;">${renderMarkdownLite(reply, escapeHtml)}</div>
        `;
      } catch (err) {
        renderOfflineRubricEvaluator(selectedEvalQ, `Live Gemini Vision unavailable (${err.message}). Switched to Offline Rubric:`);
      } finally {
        evalRunBtn.disabled = false;
        evalRunBtn.innerHTML = "&#10024; Grade With CBSE Step-Marking";
      }
    });
  }
}
