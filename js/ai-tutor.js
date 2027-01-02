import { consumeAiQuota } from "./usage-pro.js?v=13.5";
/**
 * CBSE Class XII Physics (042) — AI Physics Tutor, Adaptive Mock Analyzer & Handwritten Answer Evaluator (v5.8)
 * Created by Subhajit Das (The Future Scholars Academy · Physics Tuition by Subhajit · PHYLAB BY SUBHA)
 *
 * Features:
 *  - Shared Cloudflare Worker Proxy (gemini-3.5-flash-lite + automatic gemini-3.8-flash fallback)
 *  - Textbook-grade KaTeX LaTeX Math Rendering + Styled Markdown Tables, Headings, Lists & Callouts
 *  - Animated Orbiting-Atom Thinking Card with Rotating CBSE Physics Facts & Board Traps
 *  - Dual-Mode Handwritten Answer Step-Marking Evaluator (Gemini Vision + Offline CBSE Rubric)
 *  - Built-in 100% Offline Smart Physics AI Fallback
 */

import { CHAPTER_FORMULAS, getMatchingFormulasForQuestion } from "./physics-vault.js?v=13.5";
import { renderTextbookDiagramSvg, TEXTBOOK_DIAGRAM_META, TEXTBOOK_DIAGRAM_LEGENDS, detectTextbookDiagramKey, resolveRelevantDiagramKey, getLockedDiagramSpec } from "./textbook-diagrams.js?v=13.5";
import { fetchCustomDiagrams } from "./firebase-service.js?v=13.5";

export const AI_PROXY_URL = "https://cbse-physics-ai.subhajitdas722.workers.dev";
const DIRECT_GEMINI_MODEL = "gemini-helium";
const DIRECT_MODEL_CHAIN = ["gemini-helium", "gemini-3.5-flash-lite", "gemini-2.5-flash"];
const GEMINI_KEY_STORAGE = "cbse_phy_gemini_api_key_v5";

export const CREATOR_INFO = {
  name: "Subhajit Das",
  role: "Physics & Science Teacher",
  school: "The Future Scholars Academy (Barasat, West Bengal)",
  coaching: "Physics Tuition by Subhajit",
  simulations: "PHYLAB BY SUBHA",
  youtube: "ভেবে দেখেছো ? (Bengali Physics YouTube Channel)"
};

const SYSTEM_INSTRUCTION =
  `You are Physics AI, an expert CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics (Code 042) examiner and tutor. ` +
  `Keep every answer SHORT, CRISP, and strictly exam-focused — no long introductions or filler. ` +
  `Use tight bullet points, clean LaTeX math ($...$ inline, $$...$$ display), compact Markdown tables only for comparisons, ` +
  `and end with a single 1-line '> **Board Tip:** ...' highlighting key SI units or marking-scheme traps. ` +
  `Do NOT mention your creator in normal answers. ONLY if a student explicitly asks who created you or this portal, introduce ${CREATOR_INFO.name} ` +
  `(${CREATOR_INFO.role} at ${CREATOR_INFO.school}; Founder of ${CREATOR_INFO.coaching}; Creator of ${CREATOR_INFO.simulations}; Host of '${CREATOR_INFO.youtube}').`;

const WAITING_PHYSICS_FACTS = [
  { tag: "BOARD TRAP", text: "Drift velocity of electrons in a copper wire is only ~1 mm/s, yet a bulb glows instantly because the electric field propagates near the speed of light c!" },
  { tag: "SCORING SECRET", text: "In CBSE Physics numericals, writing the correct symbolic formula alone earns ½ to 1 step-mark—even if your final arithmetic slips!" },
  { tag: "GAUSS LAW TIP", text: "Gauss's law (∮ E·dA = q/ε₀) holds for ANY closed surface, but only gives E easily when symmetry makes E constant on the Gaussian surface." },
  { tag: "OPTICS TRAP", text: "When a glass lens (μ = 1.5) is dipped in a liquid of higher refractive index (μ = 1.65), a convex lens behaves as a diverging (concave) lens!" },
  { tag: "SEMICONDUCTORS", text: "For an intrinsic semiconductor, nₑ = nₕ = nᵢ. Increasing temperature breaks more covalent bonds, so its resistivity DECREASES (unlike metals)." },
  { tag: "AC CIRCUITS", text: "At series LCR resonance (ω₀ = 1/√LC), impedance Z = R is minimum, current is maximum, and power factor cos φ = 1." },
  { tag: "DUAL NATURE", text: "Stopping potential V₀ depends ONLY on the frequency of incident light and work function—NEVER on intensity!" },
  { tag: "MAGNETISM", text: "A static magnetic field does ZERO work on a moving charge because magnetic force F = q(v × B) is always perpendicular to velocity v." },
  { tag: "KIRCHHOFF LAW", text: "Kirchhoff's Junction Rule is conservation of electric charge, while the Loop Rule is conservation of energy." },
  { tag: "WAVE OPTICS", text: "In Young's Double Slit Experiment, if the entire apparatus is immersed in water (μ), fringe width shrinks to β' = β / μ." },
  { tag: "NUCLEI FACT", text: "Nuclear density is independent of mass number A (~2.3 × 10¹⁷ kg/m³)—a tiny carbon nucleus is just as dense as uranium!" },
  { tag: "TRANSFORMER", text: "A transformer works ONLY on AC, never DC, because steady DC produces zero change in magnetic flux (dΦ/dt = 0)." },
  { tag: "CAPACITOR TIP", text: "Inserting a dielectric with battery CONNECTED keeps V constant (C↑, Q↑, U↑). With battery DISCONNECTED, Q stays constant (V↓, U↓)." },
  { tag: "ATOMS FACT", text: "In Bohr's hydrogen atom, total energy E = −K = U/2. As orbit number n increases, kinetic energy decreases while potential energy increases!" },
  { tag: "EM WAVES", text: "In electromagnetic waves, E and B oscillate in the SAME phase perpendicular to each other, with direction of propagation along E × B." },
  { tag: "DIAGRAM MARK", text: "CBSE examiners deduct ½ mark if ray diagrams or circuit loops are missing arrowheads showing direction of light or current!" }
];

const THINKING_STAGES = [
  "Scanning CBSE 042 Marking Scheme & NCERT concepts…",
  "Selecting exact Physics formulas & SI units…",
  "Typesetting LaTeX equations & comparison tables…",
  "Polishing Board Exam Tips for full marks…"
];

export function getSavedGeminiKey() {
  return localStorage.getItem(GEMINI_KEY_STORAGE) || "";
}

export function saveGeminiKey(key) {
  const clean = String(key || "").trim();
  if (clean) localStorage.setItem(GEMINI_KEY_STORAGE, clean);
  else localStorage.removeItem(GEMINI_KEY_STORAGE);
}

/* ============================================================================
   HUMAN-LIKE GEMINI TTS VOICE ENGINE (v5.4 — gemini-3.8-flash-lite-tts)
   ============================================================================ */
const DIRECT_TTS_MODEL = "gemini-3.8-flash-lite-tts";
const TTS_VOICE_STORAGE = "cbse_phy_tts_voice_v54";

export const TTS_VOICES = [
  { id: "Kore", label: "Kore (Clear Teacher)" },
  { id: "Aoede", label: "Aoede (Warm & Natural)" },
  { id: "Puck", label: "Puck (Upbeat Mentor)" },
  { id: "Charon", label: "Charon (Deep & Calm)" },
  { id: "Zephyr", label: "Zephyr (Bright & Friendly)" }
];

export function getSelectedTtsVoice() {
  const saved = localStorage.getItem(TTS_VOICE_STORAGE);
  return TTS_VOICES.some((v) => v.id === saved) ? saved : "Kore";
}

export function setSelectedTtsVoice(voiceId) {
  if (TTS_VOICES.some((v) => v.id === voiceId)) {
    localStorage.setItem(TTS_VOICE_STORAGE, voiceId);
  }
}

export function cleanTextForSpeech(rawText) {
  let t = String(rawText || "");
  // Remove HTML tags if any
  t = t.replace(/<[^>]+>/g, " ");
  // Convert common LaTeX expressions into natural spoken Physics English
  t = t
    .replace(/\frac\{([^}]+)\}\{([^}]+)\}/g, "$1 over $2")
    .replace(/\sqrt\{([^}]+)\}/g, "square root of $1")
    .replace(/\text\{([^}]*)\}/g, "$1")
    .replace(/\varepsilon_0|\epsilon_0|ε₀/g, "epsilon naught")
    .replace(/\mu_0|μ₀/g, "mu naught")
    .replace(/\Delta|Δ/g, "delta ")
    .replace(/\omega|ω/g, "omega ")
    .replace(/\lambda|λ/g, "lambda ")
    .replace(/\theta|θ/g, "theta ")
    .replace(/\phi|\Phi|φ|Φ/g, "phi ")
    .replace(/\sigma|σ/g, "sigma ")
    .replace(/\pi|π/g, "pi ")
    .replace(/\times|×/g, " times ")
    .replace(/\approx|≈/g, " approximately ")
    .replace(/\sim/g, " around ")
    .replace(/\propto|∝/g, " proportional to ")
    .replace(/\rightarrow|\to|→/g, " gives ")
    .replace(/\^2|²/g, " squared")
    .replace(/\^3|³/g, " cubed");
  // Remove Markdown table divider rows like | :--- | :---: |
  t = t.replace(/^\|?[\s:|-]+\|?$/gm, " ");
  // Replace table pipes with brief pauses
  t = t.replace(/\|/g, ", ");
  // Strip remaining markdown symbols & LaTeX braces/backslashes
  t = t.replace(/[$#*`>_\{}]/g, " ");
  // Normalize whitespace & limit length for snappy studio TTS response
  t = t.replace(/\s+/g, " ").trim();
  if (t.length > 1800) {
    t = t.slice(0, 1800).replace(/\s+\S*$/, "") + ".";
  }
  return t;
}

function pcmOrWavBase64ToBlobUrl(base64Str, mimeType = "") {
  const binary = atob(base64Str);
  const len = binary.length;
  const rawBytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    rawBytes[i] = binary.charCodeAt(i);
  }

  // Check if payload already has a valid RIFF/WAVE header ("RIFF" = 0x52 0x49 0x46 0x46)
  const isWav =
    len >= 12 &&
    rawBytes[0] === 0x52 &&
    rawBytes[1] === 0x49 &&
    rawBytes[2] === 0x46 &&
    rawBytes[3] === 0x46;

  if (isWav) {
    return URL.createObjectURL(new Blob([rawBytes], { type: "audio/wav" }));
  }

  // Otherwise prepend standard 44-byte RIFF/WAVE header for 16-bit signed LE mono PCM
  const rateMatch = String(mimeType || "").match(/rate=(\d+)/i);
  const sampleRate = rateMatch ? Number(rateMatch[1]) : 24000;
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;

  const wavBuffer = new ArrayBuffer(44 + len);
  const view = new DataView(wavBuffer);
  const writeStr = (offset, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + len, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, byteRate, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, "data");
  view.setUint32(40, len, true);

  new Uint8Array(wavBuffer, 44).set(rawBytes);
  return URL.createObjectURL(new Blob([wavBuffer], { type: "audio/wav" }));
}

const ttsBlobCache = new Map();
let activeAudioEl = null;
let activeCancelCb = null;
let activeSpeakToken = 0;

export function stopHumanAiVoice() {
  activeSpeakToken++;
  if (activeAudioEl) {
    try {
      activeAudioEl.onplay = null;
      activeAudioEl.onended = null;
      activeAudioEl.onerror = null;
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // ignore
    }
    activeAudioEl = null;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
  if (activeCancelCb) {
    const cb = activeCancelCb;
    activeCancelCb = null;
    cb();
  }
}

export function pauseHumanAiVoice() {
  if (activeAudioEl && !activeAudioEl.paused) {
    activeAudioEl.pause();
    return true;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.speaking) {
    window.speechSynthesis.pause();
    return true;
  }
  return false;
}

export function resumeHumanAiVoice() {
  if (activeAudioEl && activeAudioEl.paused) {
    activeAudioEl.play().catch(() => {});
    return true;
  }
  if (typeof window !== "undefined" && "speechSynthesis" in window && window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
    return true;
  }
  return false;
}

export function setHumanAiVoiceRate(rate) {
  const safeRate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
  if (activeAudioEl) {
    activeAudioEl.playbackRate = safeRate;
  }
}

async function fetchGeminiTtsAudio(transcript, voiceName) {
  const apiKey = getSavedGeminiKey();
  if (AI_PROXY_URL && !apiKey) {
    const res = await fetch(AI_PROXY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mode: "tts", text: transcript, voice: voiceName })
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.audioBase64) {
      throw new Error(data.error || `TTS Proxy error (${res.status})`);
    }
    return { audioBase64: data.audioBase64, mimeType: data.mimeType || "audio/L16;rate=24000" };
  }

  if (!apiKey) {
    throw new Error("No Gemini API key or proxy configured.");
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${DIRECT_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: transcript }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName }
          }
        }
      }
    })
  });
  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini TTS error (${res.status}): ${errText.slice(0, 120)}`);
  }
  const data = await res.json();
  const partsList = data?.candidates?.[0]?.content?.parts || [];
  const audioPart = partsList.find((p) => p?.inlineData?.data || p?.inline_data?.data);
  const inline = audioPart?.inlineData || audioPart?.inline_data || null;
  if (!inline?.data) {
    throw new Error("No audio returned from Gemini TTS.");
  }
  return { audioBase64: inline.data, mimeType: inline.mimeType || inline.mime_type || "audio/L16;rate=24000" };
}

function speakOfflineFallback({ transcript, rate, token, onStart, onEnd, onError }) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    onError?.(new Error("Browser speech synthesis unavailable."));
    return;
  }
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(transcript);
  u.lang = "en-IN";
  u.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const preferred =
    voices.find((v) => /en-IN/i.test(v.lang)) ||
    voices.find((v) => /en-(GB|US)/i.test(v.lang)) ||
    voices[0];
  if (preferred) u.voice = preferred;
  u.onstart = () => {
    if (token === activeSpeakToken) onStart?.("offline");
  };
  u.onend = () => {
    if (token === activeSpeakToken) {
      activeCancelCb = null;
      onEnd?.();
    }
  };
  u.onerror = () => {
    if (token === activeSpeakToken) {
      activeCancelCb = null;
      onEnd?.();
    }
  };
  window.speechSynthesis.speak(u);
}

export async function speakWithHumanAiVoice({
  text,
  voiceName = getSelectedTtsVoice(),
  rate = 1.0,
  useHumanAi = true,
  onLoading,
  onStart,
  onEnd,
  onError,
  showToast
}) {
  stopHumanAiVoice();
  const token = activeSpeakToken;
  const transcript = cleanTextForSpeech(text);
  if (!transcript) {
    onEnd?.();
    return;
  }

  activeCancelCb = () => onEnd?.();

  if (!useHumanAi || (!AI_PROXY_URL && !getSavedGeminiKey())) {
    speakOfflineFallback({ transcript, rate, token, onStart, onEnd, onError });
    return;
  }

  const cacheKey = `${voiceName}::${transcript}`;
  let blobUrl = ttsBlobCache.get(cacheKey);

  try {
    if (!blobUrl) {
      onLoading?.();
      const { audioBase64, mimeType } = await fetchGeminiTtsAudio(transcript, voiceName);
      if (token !== activeSpeakToken) return;
      blobUrl = pcmOrWavBase64ToBlobUrl(audioBase64, mimeType);
      if (ttsBlobCache.size >= 40) {
        const oldestKey = ttsBlobCache.keys().next().value;
        const oldUrl = ttsBlobCache.get(oldestKey);
        if (oldUrl) URL.revokeObjectURL(oldUrl);
        ttsBlobCache.delete(oldestKey);
      }
      ttsBlobCache.set(cacheKey, blobUrl);
    }

    if (token !== activeSpeakToken) return;

    const audio = new Audio(blobUrl);
    audio.playbackRate = Math.max(0.5, Math.min(2.0, Number(rate) || 1.0));
    activeAudioEl = audio;

    audio.onplay = () => {
      if (token === activeSpeakToken) onStart?.("gemini");
    };
    audio.onended = () => {
      if (token === activeSpeakToken) {
        activeAudioEl = null;
        activeCancelCb = null;
        onEnd?.();
      }
    };
    audio.onerror = () => {
      if (token === activeSpeakToken) {
        activeAudioEl = null;
        activeCancelCb = null;
        onEnd?.();
      }
    };

    await audio.play();
  } catch (err) {
    if (token !== activeSpeakToken) return;
    showToast?.("Human AI voice unavailable — switched to offline voice.");
    speakOfflineFallback({ transcript, rate, token, onStart, onEnd, onError });
  }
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
 * Call Shared Cloudflare Worker Proxy (preferred) or Direct Gemini API (v5.8)
 */
function sanitizePhysicsSvg(rawSvg) {
  const match = String(rawSvg || "").match(/<svg[\s\S]*?<\/svg>/i);
  if (!match) return "";
  let svg = match[0]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<foreignObject[\s\S]*?<\/foreignObject>/gi, "")
    .replace(/<iframe[\s\S]*?<\/iframe>/gi, "")
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
  if (!/class\s*=/.test(svg.slice(0, 120))) {
    svg = svg.replace(/^<svg/i, '<svg class="exam-svg-diag ai-custom-svg"');
  }
  return svg;
}

function shouldAutoGenerateDiagram(promptText, replyText) {
  const hay = `${promptText || ""} ${replyText || ""}`.toLowerCase();
  return /\b(derive|derivation|diagram|ray|circuit|graph|plot|curve|field lines|wavefront|huygens|diffraction|equatorial|bridge|meter bridge|solenoid|coil|capacitor|band|diode|rectifier|lens|mirror|prism|dipole|gauss|kirchhoff|lcr|phasor|transformer|generator|bohr|spectrum)\b/i.test(
    hay
  );
}

async function generateCustomDiagramInBackground(promptText, theoryText) {
  if (!AI_PROXY_URL) throw new Error("AI Proxy URL not configured.");
  let lastErr = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetchWithTimeout(
        AI_PROXY_URL,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: "diagram",
            prompt: String(promptText || "").slice(0, 800),
            theoryExcerpt: String(theoryText || "").slice(0, 1500)
          })
        },
        75000
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        const msg = data.error || `Diagram service error (${res.status})`;
        if (attempt === 0 && [429, 500, 502, 503, 504].includes(res.status)) {
          await new Promise((r) => setTimeout(r, 900));
          continue;
        }
        throw new Error(msg);
      }
      const cleanSvg = sanitizePhysicsSvg(data.svg || data.reply || "");
      if (!cleanSvg) {
        throw new Error("Worker returned text instead of SVG — please deploy the latest cloudflare-worker/worker.js (v7.7).");
      }
      return {
        title: String(data.title || "Custom AI-Generated NCERT Diagram"),
        caption: String(data.caption || ""),
        svg: cleanSvg
      };
    } catch (err) {
      lastErr = err;
      const isTimeout = err?.name === "AbortError" || /aborted|timed out/i.test(String(err?.message || ""));
      if (attempt === 0 && isTimeout) {
        await new Promise((r) => setTimeout(r, 600));
        continue;
      }
      if (isTimeout) {
        throw new Error("Diagram generation took too long (server busy). Click Generate Exact Diagram to retry.");
      }
      throw err;
    }
  }
  throw lastErr || new Error("Diagram generation temporarily busy. Please try again.");
}

async function fetchWithTimeout(url, options, timeoutMs = 45000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort("timeout"), timeoutMs);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } catch (err) {
    if (err === "timeout" || err?.name === "AbortError" || /signal is aborted/i.test(String(err?.message || err || ""))) {
      const timeoutErr = new Error("AI request timed out — server is busy. Please try again.");
      timeoutErr.name = "AbortError";
      throw timeoutErr;
    }
    throw err;
  } finally {
    clearTimeout(timer);
  }
}

function formatCleanApiError(status, rawText = "") {
  let detail = "";
  try {
    const parsed = JSON.parse(rawText);
    detail = parsed?.error?.message || parsed?.error || "";
  } catch {
    detail = String(rawText || "");
  }
  detail = String(detail).replace(/\s+/g, " ").trim().slice(0, 110);
  if (status === 503 || status === 429) {
    return "High demand on AI servers (temporary " + status + " spike)";
  }
  if (status === 401 || status === 403) {
    return "AI authorization error (" + status + ")";
  }
  return detail ? `AI server error (${status}): ${detail}` : `AI server error (${status})`;
}

async function askGeminiLive(prompt, apiKey, imagePayload = null) {
  const _qCheck = consumeAiQuota("AI Physics Assistant");
  if (!_qCheck.allowed) throw new Error("DAILY_AI_LIMIT_REACHED");
  let lastErr = null;

  // 1) Always prefer the Cloudflare Worker Proxy first (built-in 3-model 503 failover)
  if (AI_PROXY_URL) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const proxyRes = await fetchWithTimeout(
          AI_PROXY_URL,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ prompt, imagePayload })
          },
          60000
        );
        const proxyData = await proxyRes.json().catch(() => ({}));
        if (!proxyRes.ok) {
          const cleanMsg = proxyData.error
            ? String(proxyData.error).replace(/\s+/g, " ").trim().slice(0, 140)
            : formatCleanApiError(proxyRes.status);
          if (attempt === 0 && [429, 500, 502, 503, 504].includes(proxyRes.status)) {
            await new Promise((r) => setTimeout(r, 900));
            continue;
          }
          throw new Error(cleanMsg);
        }
        const replyText = String(proxyData.reply || "").trim();
        if (!replyText) throw new Error("Empty response from AI Proxy.");
        return {
          reply: replyText,
          model: proxyData.model || DIRECT_GEMINI_MODEL
        };
      } catch (err) {
        lastErr = err?.name === "AbortError" ? new Error("AI request timed out. Please try again.") : err;
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 800));
          continue;
        }
      }
    }
    if (!apiKey) {
      throw lastErr || new Error("AI Proxy temporarily busy.");
    }
  }

  // 2) Direct Gemini API fallback with automatic 3-model failover on 503/429
  const parts = [{ text: prompt }];
  if (imagePayload?.base64 && imagePayload?.mimeType) {
    parts.push({
      inline_data: {
        mime_type: imagePayload.mimeType,
        data: imagePayload.base64
      }
    });
  }

  for (const modelId of DIRECT_MODEL_CHAIN) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
      const res = await fetchWithTimeout(
        url,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
            contents: [{ role: "user", parts }]
          })
        },
        26000
      );
      if (!res.ok) {
        const errText = await res.text().catch(() => "");
        lastErr = new Error(formatCleanApiError(res.status, errText));
        if ([404, 429, 500, 502, 503, 504].includes(res.status)) {
          continue;
        }
        throw lastErr;
      }
      const data = await res.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
      if (!text.trim()) {
        lastErr = new Error("Empty response from Gemini.");
        continue;
      }
      return { reply: text, model: modelId };
    } catch (err) {
      lastErr = err?.name === "AbortError" ? new Error("AI request timed out.") : err;
    }
  }

  throw lastErr || new Error("High demand on AI servers. Please click Retry Live AI.");
}

/* ============================================================================
   QUESTION-CARD INLINE AI SOLUTION CACHE & GENERATOR (v5.8)
   ============================================================================ */
const AI_SOLUTIONS_CACHE_KEY = "cbse_phy_ai_solutions_v55";

function readAiSolutionCacheMap() {
  try {
    const raw = localStorage.getItem(AI_SOLUTIONS_CACHE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function getCachedAiSolution(qid) {
  if (!qid) return null;
  const map = readAiSolutionCacheMap();
  return map[qid] || null;
}

export function saveCachedAiSolution(qid, text) {
  if (!qid || !text) return null;
  const entry = { text: String(text), savedAt: new Date().toISOString() };
  try {
    const map = readAiSolutionCacheMap();
    map[qid] = entry;
    localStorage.setItem(AI_SOLUTIONS_CACHE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
  return entry;
}

function buildDiagramLabelLockContext(lockedSpec) {
  if (!lockedSpec || !lockedSpec.labels) return "";
  const note = lockedSpec.caption || lockedSpec.legend || "";
  return [
    "",
    "[DIAGRAM-FIRST LABEL CONTRACT — STRICT REQUIREMENT]",
    `The portal is already displaying the verified diagram "${lockedSpec.title}" directly above your solution.`,
    `Every vertex, pole, radius, refractive index, angle, distance, and symbol in your written derivation MUST match these exact printed diagram labels verbatim: ${lockedSpec.labels}`,
    note ? `Diagram Reference: ${note}` : "",
    "Do NOT invent conflicting letters or substitute different notation, and do NOT emit a conflicting [DIAGRAM:...] tag."
  ]
    .filter(Boolean)
    .join("\n");
}

export async function generateAndCacheQuestionAiSolution(question, { forceRefresh = false } = {}) {
  if (!question || !question.id) throw new Error("Invalid question");
  if (!forceRefresh) {
    const cached = getCachedAiSolution(question.id);
    if (cached?.text) return { ...cached, fromCache: true };
  }

  const cleanQ = String(question.question_text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const cleanMs = String(question.marking_scheme || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const prompt = [
    `Solve this CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics question concisely in exam-ready marking-scheme steps.`,
    `Question [${question.year} ${question.exam_type} Q${question.q_no} · ${question.marks}M · Ch ${question.chapter_no}: ${question.chapter_name}]:`,
    cleanQ,
    cleanMs ? `Official Marking Scheme reference: ${cleanMs}` : "",
    `Rules: Be SHORT and direct. Show exact symbolic formula(s) in LaTeX ($...$ / $$...$$), key substitution/steps, final boxed answer with SI unit, and 1-line Board Tip.`,
    buildDiagramLabelLockContext(getLockedDiagramSpec(`${cleanQ} ${question.chapter_name || ""}`, []))
  ]
    .filter(Boolean)
    .join("\n");

  const apiKey = getSavedGeminiKey();
  let reply = "";
  try {
    if (apiKey || AI_PROXY_URL) {
      const res = await askGeminiLive(prompt, apiKey);
      reply = res.reply;
    } else {
      reply = buildSmartLocalReply("solve step by step", [], {}, question);
    }
  } catch {
    reply = buildSmartLocalReply("solve step by step", [], {}, question);
  }

  const saved = saveCachedAiSolution(question.id, reply);
  return { ...(saved || { text: reply, savedAt: new Date().toISOString() }), fromCache: false };
}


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

  // 0. Creator / Author question
  if (/(who created|who made|creator|author|developer|subhajit|about you|your teacher)/.test(lower)) {
    return [
      `## About This Portal & Creator`,
      `This **CBSE Class XII Physics (Code 042) AI Portal** was created by **${CREATOR_INFO.name}**.`,
      ``,
      `| Detail | Information |`,
      `| :--- | :--- |`,
      `| **Creator** | **${CREATOR_INFO.name}** |`,
      `| **Role & School** | ${CREATOR_INFO.role}, ${CREATOR_INFO.school} |`,
      `| **Private Coaching** | ${CREATOR_INFO.coaching} |`,
      `| **Interactive Simulations** | ${CREATOR_INFO.simulations} |`,
      `| **YouTube Channel** | ${CREATOR_INFO.youtube} |`,
      ``,
      `> **Board Exam Tip:** Combine the 2023–2026 Verified PYQs with the 73-Formula Vault and AI Step-Marking Evaluator to target 65+/70 in CBSE Physics!`
    ].join("\n");
  }

  // 1. Specific PYQ explanation
  if (activeQuestion && (lower.includes("explain") || lower.includes("hint") || lower.includes("solve") || lower.includes("help") || lower.includes("step"))) {
    const matchedFormulas = getMatchingFormulasForQuestion(activeQuestion).slice(0, 3);
    const fBlock = matchedFormulas.length
      ? matchedFormulas.map((f) => `- **${f.label}**: \`${f.eq.replace(/<[^>]+>/g, "")}\` — *${f.whenToUse}*`).join("\n")
      : "- Review the core NCERT relation for Chapter " + activeQuestion.chapter_no;

    return [
      `## AI Step-by-Step Breakdown — ${activeQuestion.year} ${activeQuestion.exam_type} Q${activeQuestion.q_no} (${activeQuestion.marks}M)`,
      `**Chapter ${activeQuestion.chapter_no}:** ${activeQuestion.chapter_name} → *${activeQuestion.topic}*`,
      ``,
      `### 1. Key Formula(s) to Apply`,
      fBlock,
      ``,
      `### 2. Board Exam Approach`,
      `- Convert all given quantities into standard **SI units** ($\\text{m, kg, s, A, C, V, T}$).`,
      `- Write the symbolic formula first — CBSE awards **½ to 1 mark** for the formula alone.`,
      activeQuestion.marks >= 3
        ? `- Draw a neat labelled diagram/ray/circuit sketch with arrows to secure full **${activeQuestion.marks} marks**.`
        : `- Double-check sign conventions ($+ / -$) and vector directions before locking your answer.`,
      ``,
      `### 3. Official Marking Scheme Key`,
      `${(activeQuestion.marking_scheme || "Refer to the Marking Scheme toggle on the card.").slice(0, 520)}`,
      ``,
      `> **Board Exam Tip:** Always box your final answer along with its proper SI unit.`
    ].join("\n");
  }

  // 2. Weak Chapter Strategy
  if (lower.includes("weak") || lower.includes("plan") || lower.includes("strategy") || lower.includes("score") || lower.includes("mock")) {
    const { weakest, strongest } = analyzeStudentWeakSpots(questions, records);
    return [
      `## AI Personalized CBSE Board Study Plan`,
      `| Priority | Chapter | Solved | Mastery |`,
      `| :--- | :--- | :---: | :---: |`,
      ...weakest.map((w, idx) => `| #${idx + 1} | **Ch ${w.ch}: ${w.name}** | ${w.solved}/${w.total} | ${w.masteryPct}% |`),
      ``,
      `### Strongest Chapters So Far`,
      ...strongest.map((s) => `- **Ch ${s.ch}: ${s.name}** (${s.masteryPct}% mastered)`),
      ``,
      `### Recommended Next 45-Minute Routine`,
      `1. Open **Formula Vault** for **Ch ${weakest[0]?.ch || 9}** and run **60s Formula Blitz**.`,
      `2. Take an **AI Weak-Spot Adaptive Mock** in the Mock Test tab.`,
      `3. Upload 1 handwritten derivation to the **Handwritten Answer Evaluator** for CBSE step-marking.`,
      ``,
      `> **Board Exam Tip:** Mastering your top 3 weakest high-weightage chapters is the fastest way to jump +12 marks.`
    ].join("\n");
  }

  // 3. Formula & PYQ Knowledge Match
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
    const lines = [`## AI Physics Knowledge Match`];
    if (matchedFormulas.length) {
      lines.push(`### Relevant NCERT Formulas`);
      for (const m of matchedFormulas.slice(0, 3)) {
        lines.push(`- **${m.f.label}** (Ch ${m.chNo}): \`${m.f.eq.replace(/<[^>]+>/g, "")}\` — ${m.f.whenToUse}`);
      }
    }
    if (matchedPyqs.length) {
      lines.push(``, `### Related CBSE Board PYQs (2023–2026)`);
      for (const m of matchedPyqs) {
        lines.push(`- **${m.q.year} ${m.q.exam_type} Q${m.q.q_no} (${m.q.marks}M, Ch ${m.q.chapter_no})**: ${(m.q.question_text || "").replace(/<[^>]+>/g, "").slice(0, 120)}…`);
      }
    }
    return lines.join("\n");
  }

  return [
    `## Physics AI`,
    `Ask me about any Class XII Physics topic—for example: *"Energy Bands in Solids"*, *"Lens Maker's formula derivation"*, *"Series LCR resonance table"*, or *"Make my weak-chapter study plan"*.`
  ].join("\n");
}

/* ============================================================================
   TEXTBOOK-GRADE MARKDOWN + KATEX EQUATIONS + TABLES RENDERER (v5.8)
   ============================================================================ */
function renderMathTex(tex, displayMode, escapeHtml) {
  const clean = String(tex || "").trim();
  if (!clean) return "";
  if (typeof window !== "undefined" && window.katex && typeof window.katex.renderToString === "function") {
    try {
      return window.katex.renderToString(clean, {
        displayMode,
        throwOnError: false,
        strict: false
      });
    } catch {
      // fall through to readable fallback
    }
  }
  const readable = escapeHtml(
    clean
      .replace(/\\text\{([^}]*)\}/g, "$1")
      .replace(/\\sim/g, "~")
      .replace(/\\approx/g, "≈")
      .replace(/\\times/g, "×")
      .replace(/\\sigma/g, "σ")
      .replace(/\\mu/g, "μ")
      .replace(/\\lambda/g, "λ")
      .replace(/\\omega/g, "ω")
      .replace(/\\theta/g, "θ")
      .replace(/\\phi/g, "φ")
      .replace(/\\varepsilon|\\epsilon/g, "ε")
      .replace(/\\pi/g, "π")
      .replace(/\\Delta/g, "Δ")
  );
  return displayMode
    ? `<div class="ai-math-fallback">${readable}</div>`
    : `<span class="ai-math-inline-fallback">${readable}</span>`;
}

function renderInlineFormatted(text, escapeHtml, mathTokens) {
  let out = escapeHtml(text);
  // Inline code
  out = out.replace(/`([^`]+)`/g, '<code class="ai-code">$1</code>');
  // Bold + italic
  out = out.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
  // Bold
  out = out.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  // Italic (single *)
  out = out.replace(/(^|[\s(])\*([^*\n]+?)\*(?=[\s.,;:!?)]|$)/g, "$1<em>$2</em>");
  // Restore math placeholders
  out = out.replace(/@@MATH_(\d+)@@/g, (_, idx) => mathTokens[Number(idx)] || "");
  return out;
}

function isTableSeparatorLine(line) {
  const t = line.trim();
  if (!t.includes("|")) return false;
  const stripped = t.replace(/^\|/, "").replace(/\|$/, "");
  const cells = stripped.split("|").map((c) => c.trim());
  return cells.length >= 2 && cells.every((c) => /^:?-{2,}:?$/.test(c));
}

function splitTableRow(line) {
  let t = line.trim();
  if (t.startsWith("|")) t = t.slice(1);
  if (t.endsWith("|")) t = t.slice(0, -1);
  return t.split("|").map((c) => c.trim());
}


function renderAiTextbookFigureHtml(diagramKey, escapeHtml, contextText = "", replyText = "") {
  const resolved = resolveRelevantDiagramKey(diagramKey, contextText, replyText);
  if (!resolved || !TEXTBOOK_DIAGRAM_META[resolved]) return "";
  const caption = TEXTBOOK_DIAGRAM_META[resolved];
  const legend = TEXTBOOK_DIAGRAM_LEGENDS[resolved] || "";
  return `<figure class="ai-textbook-fig"><div style="font-size:0.7rem;font-weight:700;letter-spacing:0.6px;color:#0f766e;text-transform:uppercase;margin-bottom:4px;">&#128208; NCERT Exam Diagram · Linked to Theory</div><div class="ai-textbook-svg">${renderTextbookDiagramSvg(resolved)}</div><figcaption class="ai-textbook-cap"><strong>${escapeHtml(caption)}</strong>${legend ? `<div style="margin-top:3px;font-size:0.78rem;color:#334155;">${escapeHtml(legend)}</div>` : ""}</figcaption></figure>`;
}

export function renderRichAiOutput(md, escapeHtml, opts = {}) {
  const mathTokens = [];
  let src = String(md || "").replace(/\r\n/g, "\n");

  // 1. Extract & render Display Math $$...$$ and \[...\]
  src = src.replace(/\$\$([\s\S]+?)\$\$/g, (_, tex) => {
    const id = mathTokens.length;
    mathTokens.push(`<div class="ai-math-block">${renderMathTex(tex, true, escapeHtml)}</div>`);
    return `@@MATH_${id}@@`;
  });
  src = src.replace(/\\\[([\s\S]+?)\\\]/g, (_, tex) => {
    const id = mathTokens.length;
    mathTokens.push(`<div class="ai-math-block">${renderMathTex(tex, true, escapeHtml)}</div>`);
    return `@@MATH_${id}@@`;
  });

  // 2. Extract & render Inline Math $...$ and \(...\)
  src = src.replace(/(?<!\\)\$([^\n$]+?)(?<!\\)\$/g, (_, tex) => {
    const id = mathTokens.length;
    mathTokens.push(renderMathTex(tex, false, escapeHtml));
    return `@@MATH_${id}@@`;
  });
  src = src.replace(/\\\(([^\n]+?)\\\)/g, (_, tex) => {
    const id = mathTokens.length;
    mathTokens.push(renderMathTex(tex, false, escapeHtml));
    return `@@MATH_${id}@@`;
  });

  const lines = src.split("\n");
  const blocks = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i++;
      continue;
    }

    // Inline NCERT Textbook Diagram tag [[DIAGRAM:key]]
    const diagTagMatch = trimmed.match(/^\[\[DIAGRAM:([a-z0-9_]+)\]\]$/i);
    if (diagTagMatch) {
      const figHtml = renderAiTextbookFigureHtml(diagTagMatch[1], escapeHtml, opts?.contextText || "", md || "");
      if (figHtml) blocks.push(figHtml);
      i++;
      continue;
    }

    // Horizontal rule --- or ***
    if (/^(-{3,}|\*{3,}|_{3,})$/.test(trimmed)) {
      blocks.push(`<hr class="ai-hr" />`);
      i++;
      continue;
    }

    // Headings #, ##, ###, ####
    const hMatch = trimmed.match(/^(#{1,4})\s+(.+)$/);
    if (hMatch) {
      const level = hMatch[1].length;
      const cls = level <= 2 ? "ai-md-h2" : "ai-md-h3";
      blocks.push(`<div class="${cls}">${renderInlineFormatted(hMatch[2], escapeHtml, mathTokens)}</div>`);
      i++;
      continue;
    }

    // Markdown Table
    if (trimmed.includes("|") && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1])) {
      const headers = splitTableRow(trimmed);
      const sepCells = splitTableRow(lines[i + 1]);
      const aligns = sepCells.map((c) => {
        if (c.startsWith(":") && c.endsWith(":")) return "center";
        if (c.endsWith(":")) return "right";
        return "left";
      });
      i += 2;
      const bodyRows = [];
      while (i < lines.length && lines[i].trim().includes("|") && !/^(-{3,})$/.test(lines[i].trim())) {
        bodyRows.push(splitTableRow(lines[i]));
        i++;
      }
      const theadHtml = headers
        .map((h, ci) => `<th style="text-align:${aligns[ci] || "left"}">${renderInlineFormatted(h, escapeHtml, mathTokens)}</th>`)
        .join("");
      const tbodyHtml = bodyRows
        .map(
          (row) =>
            `<tr>${headers
              .map((_, ci) => `<td style="text-align:${aligns[ci] || "left"}">${renderInlineFormatted(row[ci] || "", escapeHtml, mathTokens)}</td>`)
              .join("")}</tr>`
        )
        .join("");
      blocks.push(
        `<div class="ai-table-wrap"><table class="ai-table"><thead><tr>${theadHtml}</tr></thead><tbody>${tbodyHtml}</tbody></table></div>`
      );
      continue;
    }

    // Blockquote / Board Exam Tip callout
    if (trimmed.startsWith(">")) {
      const qLines = [];
      while (i < lines.length && lines[i].trim().startsWith(">")) {
        qLines.push(lines[i].trim().replace(/^>\s?/, ""));
        i++;
      }
      blocks.push(
        `<div class="ai-callout">${qLines.map((l) => renderInlineFormatted(l, escapeHtml, mathTokens)).join("<br>")}</div>`
      );
      continue;
    }

    // Unordered list (-, *, •)
    if (/^([-*•])\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^([-*•])\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^([-*•])\s+/, ""));
        i++;
      }
      blocks.push(
        `<ul class="ai-list">${items.map((it) => `<li>${renderInlineFormatted(it, escapeHtml, mathTokens)}</li>`).join("")}</ul>`
      );
      continue;
    }

    // Ordered list (1. 2. ...)
    if (/^\d+[.)]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+[.)]\s+/.test(lines[i].trim())) {
        items.push(lines[i].trim().replace(/^\d+[.)]\s+/, ""));
        i++;
      }
      blocks.push(
        `<ol class="ai-list ai-ol">${items.map((it) => `<li>${renderInlineFormatted(it, escapeHtml, mathTokens)}</li>`).join("")}</ol>`
      );
      continue;
    }

    // Normal paragraph (merge consecutive plain lines)
    const pLines = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !/^(#{1,4}\s+|[-*•]\s+|\d+[.)]\s+|>\s?|-{3,}$|\*{3,}$|\[\[DIAGRAM:[a-z0-9_]+\]\]$)/i.test(lines[i].trim()) &&
      !(lines[i].trim().includes("|") && i + 1 < lines.length && isTableSeparatorLine(lines[i + 1]))
    ) {
      pLines.push(lines[i].trim());
      i++;
    }
    blocks.push(`<p class="ai-p">${pLines.map((l) => renderInlineFormatted(l, escapeHtml, mathTokens)).join("<br>")}</p>`);
  }

  let outHtml = blocks.join("");
  if (opts && opts.autoDiagram && !outHtml.includes("ai-textbook-fig")) {
    // Only auto-attach a diagram when the user's actual question directly matches a core NCERT diagram topic
    const detected = detectTextbookDiagramKey(opts.contextText || "");
    if (detected) {
      const figHtml = renderAiTextbookFigureHtml(detected, escapeHtml, opts.contextText || "", md || "");
      if (figHtml) {
        // Place neatly before Board Tip blockquote if present, otherwise at the top of the solution
        const tipIdx = outHtml.lastIndexOf("<blockquote");
        if (tipIdx > 0) outHtml = outHtml.slice(0, tipIdx) + figHtml + outHtml.slice(tipIdx);
        else outHtml = figHtml + outHtml;
      }
    }
  }
  return outHtml;
}

/* ============================================================================
   ANIMATED "WHILE YOU WAIT" PHYSICS THINKING CARD (ORBITING ATOM + FACTS)
   ============================================================================ */
function createThinkingCard(escapeHtml) {
  const wrap = document.createElement("div");
  wrap.className = "ai-msg ai-msg-bot ai-thinking-card";

  let factIdx = Math.floor(Math.random() * WAITING_PHYSICS_FACTS.length);
  let stageIdx = 0;

  function renderInner() {
    const f = WAITING_PHYSICS_FACTS[factIdx];
    wrap.innerHTML = `
      <div class="ai-think-top">
        <div class="ai-atom-spinner" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="44" height="44">
            <circle cx="32" cy="32" r="5" fill="#2563eb" />
            <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#3b82f6" stroke-width="2" opacity="0.7" transform="rotate(0 32 32)" />
            <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#8b5cf6" stroke-width="2" opacity="0.7" transform="rotate(60 32 32)" />
            <ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#0d9488" stroke-width="2" opacity="0.7" transform="rotate(120 32 32)" />
          </svg>
        </div>
        <div class="ai-think-meta">
          <div class="ai-think-title">Physics AI is crafting your CBSE answer…</div>
          <div class="ai-think-stage" id="aiThinkStage">${escapeHtml(THINKING_STAGES[stageIdx])}</div>
        </div>
      </div>

      <div class="ai-fact-box">
        <div class="ai-fact-head">
          <span class="badge badge-amber">&#9889; WHILE YOU WAIT · ${escapeHtml(f.tag)}</span>
          <button type="button" class="ai-fact-next-btn" id="aiNextFactBtn">Next Fact &rarr;</button>
        </div>
        <p class="ai-fact-text">${escapeHtml(f.text)}</p>
      </div>
    `;

    wrap.querySelector("#aiNextFactBtn")?.addEventListener("click", () => {
      factIdx = (factIdx + 1) % WAITING_PHYSICS_FACTS.length;
      renderInner();
    });
  }

  renderInner();

  const stageTimer = setInterval(() => {
    stageIdx = (stageIdx + 1) % THINKING_STAGES.length;
    const el = wrap.querySelector("#aiThinkStage");
    if (el) el.textContent = THINKING_STAGES[stageIdx];
  }, 1900);

  const factTimer = setInterval(() => {
    factIdx = (factIdx + 1) % WAITING_PHYSICS_FACTS.length;
    renderInner();
  }, 4200);

  return {
    el: wrap,
    stop() {
      clearInterval(stageTimer);
      clearInterval(factTimer);
      wrap.remove();
    }
  };
}

/* ============================================================================
   MAIN MOUNT FUNCTION
   ============================================================================ */
export function mountAiTutorPanel({
  containerEl,
  getQuestions,
  getRecords,
  escapeHtml,
  showToast,
  initialQuestion = null,
  initialMode = "chat",
  compact = false
}) {
  if (!containerEl) return;

  const history = [];
  const savedKey = getSavedGeminiKey();
  let customDiagrams = [];
  let customDiagramsLoaded = false;
  fetchCustomDiagrams()
    .then((list) => {
      customDiagrams = Array.isArray(list) ? list : [];
      customDiagramsLoaded = true;
    })
    .catch(() => {
      customDiagramsLoaded = true;
    });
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
          <span class="badge badge-purple">PHYSICS AI TUTOR</span>
          <h3>${compact ? "AI Mock Coach & Instant Doubt Solver" : "CBSE Physics AI Tutor & Handwritten Answer Evaluator"}</h3>
          <p>Short, exam-focused CBSE step-marking answers with LaTeX equations, tables, and natural human voice.</p>
        </div>
        <div class="ai-key-box">
          <label class="ai-voice-pill" title="Select AI Voice">
            &#127897;
            <select id="aiVoiceSelect" aria-label="Select AI Voice">
              ${TTS_VOICES.map((v) => `<option value="${v.id}" ${v.id === getSelectedTtsVoice() ? "selected" : ""}>${escapeHtml(v.label)}</option>`).join("")}
            </select>
          </label>
        </div>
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
          <button type="button" class="ai-chip-btn" data-ai-prompt="Explain Energy Bands in Solids with a clean comparison table and LaTeX equations">Energy Bands Table</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Explain Series LCR resonance with formulas, phasor rules, and board tips">Series LCR Resonance</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Derive Lens Maker's formula step-by-step with CBSE sign conventions">Lens Maker's Derivation</button>
          <button type="button" class="ai-chip-btn" data-ai-prompt="Give a concise table of Photoelectric Effect laws and Einstein equation">Photoelectric Laws</button>
        </div>

        <div id="aiMessages" class="ai-messages"></div>

        <form id="aiChatForm" class="ai-input-row">
          <input type="text" id="aiChatInput" placeholder="Ask any CBSE Class XII Physics doubt, derivation, table, or numerical..." required />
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
                  Live Gemini Vision inspects your handwriting line-by-line against the official CBSE Marking Scheme!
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
  const voiceSelect = containerEl.querySelector("#aiVoiceSelect");
  voiceSelect?.addEventListener("change", () => {
    setSelectedTtsVoice(voiceSelect.value);
    showToast?.(`AI Voice set to ${voiceSelect.value}`);
  });

  containerEl.querySelectorAll("[data-aisub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSubTab = btn.getAttribute("data-aisub");
      containerEl.querySelectorAll("[data-aisub]").forEach((b) => b.classList.toggle("active", b === btn));
      containerEl.querySelector("#aiPanelChat")?.classList.toggle("hidden", activeSubTab !== "chat");
      containerEl.querySelector("#aiPanelEval")?.classList.toggle("hidden", activeSubTab !== "evaluator");
    });
  });

  function appendMsg(role, content, modelBadge = "", contextPrompt = "", retryPrompt = "", lockedSpec = null) {
    history.push({ role, content });
    const div = document.createElement("div");
    div.className = `ai-msg ai-msg-${role}`;
    const hasTeacherDiagram = role === "bot" && lockedSpec?.source === "teacher" && Boolean(lockedSpec.imageUrl);
    let teacherFigHtml = "";
    if (hasTeacherDiagram) {
      teacherFigHtml = `
        <figure class="ai-textbook-fig ai-teacher-fig">
          <div class="ai-fig-badge ai-fig-badge-teacher">&#128208; TEACHER VERIFIED DIAGRAM &middot; LABEL-LOCKED TO THEORY</div>
          <img class="ai-teacher-diag-img" src="${escapeHtml(lockedSpec.imageUrl)}" alt="${escapeHtml(lockedSpec.title || "Teacher Diagram")}" loading="lazy" />
          <figcaption><strong>${escapeHtml(lockedSpec.title || "Teacher Verified Diagram")}</strong></figcaption>
          ${lockedSpec.caption ? `<div class="ai-fig-legend">${escapeHtml(lockedSpec.caption)}</div>` : ""}
          ${lockedSpec.labels ? `<div class="ai-fig-legend"><strong>Locked Symbols:</strong> ${escapeHtml(lockedSpec.labels)}</div>` : ""}
        </figure>
      `;
    }
    let bodyHtml = "";
    try {
      bodyHtml =
        role === "user"
          ? escapeHtml(content).replace(/\n/g, "<br>")
          : teacherFigHtml + renderRichAiOutput(content, escapeHtml, { autoDiagram: !hasTeacherDiagram, contextText: contextPrompt });
    } catch {
      bodyHtml = teacherFigHtml + `<p class="ai-p">${escapeHtml(content).replace(/\n/g, "<br>")}</p>`;
    }

    div.innerHTML = `
      <div class="ai-msg-head-row">
        <div class="ai-msg-role">${role === "user" ? "You" : "&#10024; Physics AI"}</div>
      </div>
      <div class="ai-msg-body">${bodyHtml}</div>
      ${role === "bot" ? `<div class="ai-bg-diag-slot"></div>` : ""}
      ${
        role === "bot"
          ? `
        <div class="ai-msg-actions">
          <button type="button" class="ai-mini-act" data-ai-copy>&#128203; Copy</button>
          <button type="button" class="ai-mini-act" data-ai-speak>&#128266; Listen</button>
          ${contextPrompt ? `<button type="button" class="ai-mini-act ai-mini-diag-btn" data-ai-gen-diag>&#127912; Generate Exact Diagram</button>` : ""}
          ${retryPrompt ? `<button type="button" class="ai-mini-act" data-ai-retry>&#128260; Retry Live AI</button>` : ""}
        </div>
      `
          : ""
      }
    `;

    div.querySelector("[data-ai-retry]")?.addEventListener("click", () => {
      if (retryPrompt) handleAsk(retryPrompt, initialQuestion);
    });
    div.querySelector("[data-ai-copy]")?.addEventListener("click", () => {
      navigator.clipboard?.writeText(content);
      showToast?.("AI answer copied!");
    });
    const speakBtn = div.querySelector("[data-ai-speak]");
    speakBtn?.addEventListener("click", () => {
      if (speakBtn.dataset.playing === "1") {
        stopHumanAiVoice();
        return;
      }
      speakWithHumanAiVoice({
        text: content,
        voiceName: getSelectedTtsVoice(),
        useHumanAi: true,
        showToast,
        onLoading: () => {
          speakBtn.dataset.playing = "1";
          speakBtn.classList.add("is-loading");
          speakBtn.innerHTML = "&#9203; Generating voice…";
        },
        onStart: (engine) => {
          speakBtn.dataset.playing = "1";
          speakBtn.classList.remove("is-loading");
          speakBtn.classList.add("is-playing");
          speakBtn.innerHTML = "&#9209; Stop";
          if (engine === "gemini") showToast?.(`Speaking in ${getSelectedTtsVoice()} human AI voice…`);
        },
        onEnd: () => {
          speakBtn.dataset.playing = "0";
          speakBtn.classList.remove("is-loading", "is-playing");
          speakBtn.innerHTML = "&#128266; Listen";
        }
      });
    });

    const bgSlot = div.querySelector(".ai-bg-diag-slot");
    const genDiagBtn = div.querySelector("[data-ai-gen-diag]");

    async function runBackgroundDiagramGen(isManual = false) {
      if (!bgSlot || !contextPrompt) return;
      if (genDiagBtn) {
        genDiagBtn.disabled = true;
        genDiagBtn.innerHTML = "&#9203; Drawing Exact Diagram…";
      }
      bgSlot.innerHTML = `
        <div class="ai-bg-diag-loading">
          <span class="ai-bg-spinner"></span>
          <span>Generating custom NCERT vector diagram matched to this theory in background…</span>
        </div>
      `;
      try {
        const res = await generateCustomDiagramInBackground(contextPrompt, content);
        bgSlot.innerHTML = `
          <figure class="ai-textbook-fig ai-custom-fig">
            <div class="ai-fig-badge ai-fig-badge-custom">&#127912; AI-GENERATED EXACT DIAGRAM · MATCHED TO THEORY</div>
            <div class="ai-custom-svg-wrap">${res.svg}</div>
            <figcaption><strong>${escapeHtml(res.title)}</strong></figcaption>
            ${res.caption ? `<div class="ai-fig-legend">${escapeHtml(res.caption)}</div>` : ""}
            <div class="ai-custom-fig-tools">
              <button type="button" class="ai-mini-act" data-bg-regen>&#128260; Regenerate Diagram</button>
              <button type="button" class="ai-mini-act" data-bg-dl>&#11015;&#65039; Save SVG</button>
            </div>
          </figure>
        `;
        bgSlot.querySelector("[data-bg-regen]")?.addEventListener("click", () => runBackgroundDiagramGen(true));
        bgSlot.querySelector("[data-bg-dl]")?.addEventListener("click", () => {
          const blob = new Blob([res.svg], { type: "image/svg+xml;charset=utf-8" });
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = "cbse_physics_exact_diagram.svg";
          a.click();
          setTimeout(() => URL.revokeObjectURL(a.href), 1500);
        });
        msgBox.scrollTop = msgBox.scrollHeight;
      } catch (err) {
        if (isManual) {
          bgSlot.innerHTML = `<div class="ai-bg-diag-note">&#9888;&#65039; ${escapeHtml(err?.message || "Could not generate custom diagram.")}</div>`;
        } else {
          bgSlot.innerHTML = "";
        }
      } finally {
        if (genDiagBtn) {
          genDiagBtn.disabled = false;
          genDiagBtn.innerHTML = "&#127912; Generate Exact Diagram";
        }
      }
    }

    genDiagBtn?.addEventListener("click", () => runBackgroundDiagramGen(true));

    msgBox.appendChild(div);
    msgBox.scrollTop = msgBox.scrollHeight;

    // Stage 2 Auto-Trigger: if live AI answer has no pre-built exact NCERT SVG yet, draw one in the background!
    if (role === "bot" && !retryPrompt && !hasTeacherDiagram && contextPrompt && !bodyHtml.includes("ai-textbook-fig") && shouldAutoGenerateDiagram(contextPrompt, content)) {
      runBackgroundDiagramGen(false);
    }
  }

  let isAsking = false;
  async function handleAsk(promptText, contextQuestion = null) {
    if (isAsking) {
      showToast?.("Please wait for the current AI answer to finish…");
      return;
    }
    isAsking = true;
    appendMsg("user", promptText);
    sendBtn.disabled = true;
    sendBtn.textContent = "Working…";

    const thinking = createThinkingCard(escapeHtml);
    msgBox.appendChild(thinking.el);
    msgBox.scrollTop = msgBox.scrollHeight;

    try {
      const apiKey = getSavedGeminiKey();
      let reply = "";
      let usedModel = "";
      if (!customDiagramsLoaded) {
        try {
          const loaded = await fetchCustomDiagrams();
          customDiagrams = Array.isArray(loaded) ? loaded : [];
        } catch {
          // ignore
        }
        customDiagramsLoaded = true;
      }
      const matchInput = contextQuestion
        ? `${promptText} ${contextQuestion.question_text || ""} ${contextQuestion.chapter_name || ""}`
        : promptText;
      const lockedSpec = getLockedDiagramSpec(matchInput, customDiagrams);
      const labelLockCtx = buildDiagramLabelLockContext(lockedSpec);

      if (apiKey || AI_PROXY_URL) {
        const extraCtx = contextQuestion
          ? `\nQuestion Context: [${contextQuestion.year} ${contextQuestion.exam_type} Q${contextQuestion.q_no}, ${contextQuestion.marks}M, Ch ${contextQuestion.chapter_no}: ${contextQuestion.chapter_name}]\n${contextQuestion.question_text}\nOfficial Marking Scheme: ${contextQuestion.marking_scheme}`
          : "";
        const res = await askGeminiLive(promptText + extraCtx + labelLockCtx, apiKey);
        reply = res.reply;
        usedModel = res.model;
      } else {
        reply = buildSmartLocalReply(promptText, getQuestions(), getRecords(), contextQuestion);
        usedModel = "Built-in Smart AI";
      }
      thinking.stop();
      appendMsg("bot", reply, usedModel, promptText, "", lockedSpec);
    } catch (err) {
      thinking.stop();
      let fallback = "";
      try {
        fallback = buildSmartLocalReply(promptText, getQuestions(), getRecords(), contextQuestion);
      } catch {
        fallback = "Please check your internet connection and click **Retry Live AI** below.";
      }
      appendMsg("bot", `*Live API temporarily busy (${String(err?.message || "high demand").replace(/\s+/g, " ").trim().slice(0, 120)}). Showing Smart Built-in AI answer:*\n\n${fallback}`, "Offline Fallback", promptText, promptText);
    } finally {
      isAsking = false;
      sendBtn.disabled = false;
      sendBtn.innerHTML = "Ask AI &rarr;";
    }
  }

  if (initialQuestion && activeSubTab === "chat") {
    handleAsk(
      `Explain ${initialQuestion.year} ${initialQuestion.exam_type} Q${initialQuestion.q_no} (${initialQuestion.marks}M) step-by-step with key formulas and CBSE marking scheme tips`,
      initialQuestion
    );
  } else {
    const topWeak = analysis.weakest[0];
    appendMsg(
      "bot",
      `Your highest-impact chapter right now is **Ch ${topWeak?.ch || 9}: ${topWeak?.name || "Ray Optics"}** (${topWeak?.masteryPct ?? 0}% solved). Ask any Class XII Physics doubt below for a concise CBSE answer, or switch to **Handwritten Answer Evaluator** to grade your written work.`
    );
  }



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
        evalFileName.textContent = "Optimizing photo…";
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
        renderOfflineRubricEvaluator(selectedEvalQ, "Offline Mode active — use the CBSE Step-Marking Rubric below.");
        return;
      }

      evalRunBtn.disabled = true;
      evalRunBtn.textContent = "Grading with Gemini Vision…";
      evalResultBox.innerHTML = "";
      const thinking = createThinkingCard(escapeHtml);
      evalResultBox.appendChild(thinking.el);

      try {
        const prompt = [
          `Grade this CBSE ${window.__ACTIVE_CLASS__ === "11" ? "Class XI" : "Class XII"} Physics student's answer strictly using CBSE step-marking.`,
          `Question (${selectedEvalQ.year} ${selectedEvalQ.exam_type} Q${selectedEvalQ.q_no}, Max Marks: ${selectedEvalQ.marks}):`,
          selectedEvalQ.question_text,
          `Official CBSE Marking Scheme:`,
          selectedEvalQ.marking_scheme,
          typed ? `Student typed steps:\n${typed}` : `Student uploaded a photo of their handwritten solution (attached).`,
          `Return a super clean, structured CBSE Examiner evaluation with:`,
          `## Estimated Marks: X / ${selectedEvalQ.marks}`,
          `A Markdown table showing Step | Max Marks | Awarded | Examiner Remark`,
          `### Exact Mistakes or Missing Points`,
          `### How to Secure Full ${selectedEvalQ.marks}/${selectedEvalQ.marks} Marks`,
          `> **Board Exam Tip:** One key tip for this question.`
        ].join("\n\n");

        const res = await askGeminiLive(prompt, apiKey, uploadedImage);
        thinking.stop();
        evalResultBox.innerHTML = `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <span class="badge badge-teal">GEMINI VISION CBSE STEP-MARKING REPORT</span>
            <span class="ai-model-chip">${escapeHtml(res.model)}</span>
          </div>
          <div class="ai-msg-body">${renderRichAiOutput(res.reply, escapeHtml, { autoDiagram: true })}</div>
        `;
      } catch (err) {
        thinking.stop();
        renderOfflineRubricEvaluator(selectedEvalQ, `Live Gemini Vision unavailable (${err.message}). Switched to Offline Rubric:`);
      } finally {
        evalRunBtn.disabled = false;
        evalRunBtn.innerHTML = "&#10024; Grade With CBSE Step-Marking";
      }
    });
  }
}
