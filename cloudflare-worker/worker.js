/**
 * CBSE Class XII Physics (042) — Secure Cloudflare Worker Proxy for Live Gemini AI + Multi-Page Vision + Human-Like TTS (v5.7)
 *
 * ENVIRONMENT VARIABLES (Settings -> Variables and Secrets):
 *   - Secret:   GEMINI_API_KEY    = <your Google AI Studio key>
 *   - Variable: ALLOWED_ORIGIN    = https://subhajitdas722.github.io
 *   - Variable: GEMINI_MODEL      = gemini-helium              (optional; auto-falls back to gemini-3.5-flash-lite)
 *   - Variable: GEMINI_TTS_MODEL  = gemini-3.8-flash-lite-tts  (optional; auto-falls back to gemini-3.8-flash-tts)
 */

const DEFAULT_PRIMARY_MODEL = "gemini-helium";
const FALLBACK_MODELS = ["gemini-3.5-flash-lite", "gemini-2.5-flash"];
const DEFAULT_TTS_MODEL = "gemini-3.8-flash-lite-tts";
const FALLBACK_TTS_MODEL = "gemini-3.8-flash-tts";

const ALLOWED_TTS_VOICES = new Set([
  "Kore",
  "Aoede",
  "Puck",
  "Charon",
  "Zephyr",
  "Fenrir",
  "Leda",
  "Orus"
]);

const SYSTEM_INSTRUCTION =
  "You are Physics AI, an expert CBSE Class XII Physics (Code 042) board examiner and tutor. " +
  "Keep every normal chat answer SHORT, CRISP, and strictly exam-focused — no long introductions or filler paragraphs. " +
  "Use tight bullet points, clean LaTeX math ($...$ inline and $$...$$ display), compact Markdown tables only when comparing items, " +
  "and end with a single 1-line '> **Board Tip:** ...' highlighting key SI units or marking-scheme traps. " +
  "ONLY when a labeled NCERT diagram directly matches the exact topic being explained (never attach an unrelated diagram; use 'dipole' ONLY for electric dipole and 'magnetic_dipole' ONLY for magnetic dipole / current loop torque), place ONE tag on its own line right beside the relevant theory in exact format [[DIAGRAM:key]] using one of these keys: coulomb_vector, dipole, magnetic_dipole, gauss_sphere, gauss_cylinder, gauss_sheet, dipole_torque, parallel_wires, faraday_lenz, em_wave, capacitor_dielectric, wheatstone, biot_savart_loop, galvanometer, lcr_circuit, ac_generator, transformer, lens_maker (for Lens Maker's formula derivation), ray_lens (for thin convex lens image formation), prism, microscope, telescope, ydse, photoelectric, bohr_spectrum, binding_energy, pn_diode, rectifier. " +
  "When explicitly asked to return strict JSON (such as generating a structured question paper or grading an answer copy), return ONLY valid JSON with no markdown fences or extra text. " +
  "Do NOT mention your creator in normal answers. ONLY if a student explicitly asks who created you or this portal, introduce Subhajit Das " +
  "(PGT Physics at The Future Scholars Academy, Barasat, West Bengal; Founder of Physics Tuition by Subhajit; " +
  "Creator of PHYLAB BY SUBHA; Host of the Bengali physics YouTube channel 'ভেবে দেখেছো ?').";

function corsHeaders(origin, allowedOrigin) {
  const allow =
    !allowedOrigin || allowedOrigin === "*"
      ? "*"
      : origin === allowedOrigin
        ? origin
        : allowedOrigin;

  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400"
  };
}

const DIAGRAM_SYSTEM_INSTRUCTION =
  "You are an expert NCERT Class XII Physics Technical Illustrator using a strict TWO-STEP GEOMETRY-BLUEPRINT workflow. " +
  "Given a student's physics question and the exact written theory/symbols, you MUST FIRST compute exact 2D pixel coordinates in a 'geometry_plan' object (verifying ray intersections, surface boundaries, arrow directions, and >=18px label clearance so NO text overlaps any line), and THEN render the exact inline vector SVG from those verified coordinates. " +
  "Return STRICT JSON ONLY with keys in this exact order: { \"geometry_plan\": [\"4-6 brief (x,y) anchor coordinates for main elements & non-overlapping labels\"], \"title\": \"short NCERT figure title\", \"caption\": \"1-line explanation linking exact diagram labels to the theory formula\", \"svg\": \"<svg viewBox=\\\"0 0 420 220\\\" xmlns=\\\"http://www.w3.org/2000/svg\\\">...</svg>\" }. " +
  "SVG Rules: (1) Always use viewBox=\"0 0 420 220\" with a clean white background <rect width=\"420\" height=\"220\" fill=\"#ffffff\"/>; " +
  "(2) Include <defs> with arrow <marker id=\"arr\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1.5 L 9 5 L 0 8.5 z\" fill=\"#0f172a\"/></marker>; " +
  "(3) Use crisp #0f172a lines for main geometry, #1d4ed8 blue for electric/magnetic fields or incident rays, #b91c1c red for forces/emergent rays/images, stroke-dasharray=\"5 3\" for normals/virtual rays/Gaussian surfaces; " +
  "(4) Use Times New Roman serif text (font-size 11-13) with proper Unicode subscripts/Greek (n₁, n₂, R₁, R₂, I₁, θ, λ, ε₀, μ₀) matching EVERY symbol in the theory verbatim; " +
  "(5) Never include <script>, <foreignObject>, external links, or event handlers.";

async function callGeminiModel(modelId, apiKey, parts, jsonMode = false, customSystemInstruction = "") {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  /** @type {any} */
  const payload = {
    system_instruction: { parts: [{ text: customSystemInstruction || SYSTEM_INSTRUCTION }] },
    contents: [{ role: "user", parts }]
  };
  if (jsonMode) {
    payload.generationConfig = { responseMimeType: "application/json" };
  }
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort("upstream_timeout"), 24000);
  try {
    return await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: ctrl.signal
    });
  } finally {
    clearTimeout(timer);
  }
}

async function callGeminiWithFailover(primaryModel, apiKey, parts, jsonMode = false, customSystemInstruction = "") {
  const chain = [primaryModel, ...FALLBACK_MODELS].filter((m, idx, arr) => m && arr.indexOf(m) === idx);
  let lastRes = null;
  let usedModel = chain[0];
  for (const modelId of chain) {
    usedModel = modelId;
    try {
      const res = await callGeminiModel(modelId, apiKey, parts, jsonMode, customSystemInstruction);
      if (res.ok) {
        return { res, model: modelId };
      }
      lastRes = res;
      if (![404, 429, 500, 502, 503, 504].includes(res.status)) {
        break;
      }
    } catch {
      // Upstream model timed out or network stalled — immediately fail over to next model in chain
      lastRes = new Response(JSON.stringify({ error: { message: `${modelId} timed out` } }), { status: 504 });
    }
  }
  return { res: lastRes, model: usedModel };
}

function cleanUpstreamError(status, errTxt = "") {
  let msg = "";
  try {
    const parsed = JSON.parse(errTxt);
    msg = parsed?.error?.message || "";
  } catch {
    msg = String(errTxt || "");
  }
  msg = String(msg).replace(/\s+/g, " ").trim().slice(0, 140);
  if (status === 503 || status === 429) {
    return `AI servers experiencing high demand (${status}). Please try again in a moment.`;
  }
  return msg ? `Gemini error (${status}): ${msg}` : `Gemini error (${status})`;
}

async function callGeminiTtsModel(modelId, apiKey, transcript, voiceName) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  return fetch(url, {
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
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = (env.ALLOWED_ORIGIN || "*").trim();
    const headers = corsHeaders(origin, allowedOrigin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Use POST to query the AI Tutor." }), {
        status: 405,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    if (allowedOrigin !== "*" && origin && origin !== allowedOrigin) {
      return new Response(JSON.stringify({ error: "Origin not allowed." }), {
        status: 403,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(
        JSON.stringify({ error: "Server missing GEMINI_API_KEY secret in Cloudflare Worker settings." }),
        { status: 500, headers: { ...headers, "Content-Type": "application/json" } }
      );
    }

    try {
      const rawBody = await request.text();
      if (rawBody.length > 9_500_000) {
        return new Response(JSON.stringify({ error: "Payload too large. Please upload fewer or smaller answer-sheet photos." }), {
          status: 413,
          headers: { ...headers, "Content-Type": "application/json" }
        });
      }

      const body = JSON.parse(rawBody);

      // =======================================================================
      // MODE 1: HUMAN-LIKE GEMINI TTS VOICE (gemini-3.8-flash-lite-tts)
      // =======================================================================
      if (body.mode === "tts") {
        const transcript = String(body.text || "").trim().slice(0, 2600);
        if (!transcript) {
          return new Response(JSON.stringify({ error: "Missing text for TTS." }), {
            status: 400,
            headers: { ...headers, "Content-Type": "application/json" }
          });
        }

        const requestedVoice = String(body.voice || "Kore").trim();
        const voiceName = ALLOWED_TTS_VOICES.has(requestedVoice) ? requestedVoice : "Kore";

        const primaryTts = (env.GEMINI_TTS_MODEL || DEFAULT_TTS_MODEL).trim();
        let usedTtsModel = primaryTts;
        let ttsRes = await callGeminiTtsModel(primaryTts, env.GEMINI_API_KEY, transcript, voiceName);

        if (!ttsRes.ok && [404, 429, 503].includes(ttsRes.status) && primaryTts !== FALLBACK_TTS_MODEL) {
          usedTtsModel = FALLBACK_TTS_MODEL;
          ttsRes = await callGeminiTtsModel(FALLBACK_TTS_MODEL, env.GEMINI_API_KEY, transcript, voiceName);
        }

        if (!ttsRes.ok) {
          const errTxt = await ttsRes.text().catch(() => "");
          return new Response(
            JSON.stringify({ error: `Gemini TTS error (${ttsRes.status}): ${errTxt.slice(0, 180)}` }),
            { status: ttsRes.status, headers: { ...headers, "Content-Type": "application/json" } }
          );
        }

        const ttsData = await ttsRes.json();
        const partsList = ttsData?.candidates?.[0]?.content?.parts || [];
        const audioPart = partsList.find((p) => p?.inlineData?.data || p?.inline_data?.data);
        const inline = audioPart?.inlineData || audioPart?.inline_data || null;

        if (!inline?.data) {
          return new Response(JSON.stringify({ error: "No audio returned from Gemini TTS." }), {
            status: 502,
            headers: { ...headers, "Content-Type": "application/json" }
          });
        }

        return new Response(
          JSON.stringify({
            audioBase64: inline.data,
            mimeType: inline.mimeType || inline.mime_type || "audio/L16;rate=24000",
            model: usedTtsModel,
            voice: voiceName
          }),
          {
            status: 200,
            headers: { ...headers, "Content-Type": "application/json" }
          }
        );
      }

      // =======================================================================
      // MODE 1B: SEPARATE BACKGROUND NCERT VECTOR DIAGRAM GENERATOR (v7.3)
      // =======================================================================
      if (body.mode === "diagram") {
        const topicPrompt = String(body.prompt || "").trim().slice(0, 800);
        const theoryExcerpt = String(body.theoryExcerpt || "").trim().slice(0, 1500);
        if (!topicPrompt) {
          return new Response(JSON.stringify({ error: "Missing prompt for diagram generation." }), {
            status: 400,
            headers: { ...headers, "Content-Type": "application/json" }
          });
        }

        const diagramUserPrompt =
          `Create an exact, publication-grade NCERT Class XII Physics SVG diagram for this question:\n` +
          `QUESTION: ${topicPrompt}\n\n` +
          `THEORY & SYMBOLS TO MATCH EXACTLY:\n${theoryExcerpt || "(Use standard NCERT notation)"}\n\n` +
          `Return ONLY valid JSON with keys: title, caption, svg.`;

        const primaryModel = (env.GEMINI_MODEL || DEFAULT_PRIMARY_MODEL).trim();
        const { res: diagRes, model: usedModel } = await callGeminiWithFailover(
          primaryModel,
          env.GEMINI_API_KEY,
          [{ text: diagramUserPrompt }],
          true,
          DIAGRAM_SYSTEM_INSTRUCTION
        );

        if (!diagRes || !diagRes.ok) {
          const errTxt = diagRes ? await diagRes.text().catch(() => "") : "";
          const st = diagRes?.status || 503;
          return new Response(
            JSON.stringify({ error: cleanUpstreamError(st, errTxt) }),
            { status: st, headers: { ...headers, "Content-Type": "application/json" } }
          );
        }

        const diagData = await diagRes.json();
        const rawText = String(diagData?.candidates?.[0]?.content?.parts?.[0]?.text || "").trim();
        let parsed = null;
        try {
          parsed = JSON.parse(rawText.replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim());
        } catch {
          const svgMatch = rawText.match(/<svg[\s\S]*?<\/svg>/i);
          if (svgMatch) parsed = { title: "Custom NCERT Physics Diagram", caption: "", svg: svgMatch[0] };
        }

        if (!parsed?.svg || !/<svg[\s\S]*<\/svg>/i.test(parsed.svg)) {
          return new Response(JSON.stringify({ error: "Model did not return a valid SVG diagram." }), {
            status: 502,
            headers: { ...headers, "Content-Type": "application/json" }
          });
        }

        return new Response(
          JSON.stringify({
            title: String(parsed.title || "Custom NCERT Diagram"),
            caption: String(parsed.caption || ""),
            svg: String(parsed.svg),
            model: usedModel
          }),
          { status: 200, headers: { ...headers, "Content-Type": "application/json" } }
        );
      }

      // =======================================================================
      // MODE 2: LIVE AI TUTOR, CUSTOM EXAM GENERATOR & MULTI-PAGE COPY EVALUATOR
      // =======================================================================
      const prompt = String(body.prompt || "").trim();
      const imagePayload = body.imagePayload || null;
      const imagePayloads = Array.isArray(body.imagePayloads) ? body.imagePayloads : [];
      const jsonMode = Boolean(body.jsonMode);

      if (!prompt) {
        return new Response(JSON.stringify({ error: "Missing prompt." }), {
          status: 400,
          headers: { ...headers, "Content-Type": "application/json" }
        });
      }

      /** @type {any[]} */
      const parts = [{ text: prompt }];

      if (imagePayload?.base64 && imagePayload?.mimeType) {
        parts.push({
          inline_data: {
            mime_type: String(imagePayload.mimeType),
            data: String(imagePayload.base64)
          }
        });
      }

      for (const img of imagePayloads.slice(0, 10)) {
        if (img?.base64 && img?.mimeType) {
          parts.push({
            inline_data: {
              mime_type: String(img.mimeType),
              data: String(img.base64)
            }
          });
        }
      }

      const primaryModel = (env.GEMINI_MODEL || DEFAULT_PRIMARY_MODEL).trim();
      const { res: geminiRes, model: usedModel } = await callGeminiWithFailover(
        primaryModel,
        env.GEMINI_API_KEY,
        parts,
        jsonMode
      );

      if (!geminiRes || !geminiRes.ok) {
        const errTxt = geminiRes ? await geminiRes.text().catch(() => "") : "";
        const st = geminiRes?.status || 503;
        return new Response(
          JSON.stringify({ error: cleanUpstreamError(st, errTxt) }),
          { status: st, headers: { ...headers, "Content-Type": "application/json" } }
        );
      }

      const data = await geminiRes.json();
      const reply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "No response received from Gemini.";

      return new Response(JSON.stringify({ reply, model: usedModel }), {
        status: 200,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    } catch (err) {
      return new Response(JSON.stringify({ error: err.message || "Worker error" }), {
        status: 500,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }
  }
};
