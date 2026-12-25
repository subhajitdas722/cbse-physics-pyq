/**
 * CBSE Class XII Physics (042) — Secure Cloudflare Worker Proxy for Live Gemini AI (v5.3)
 * Created for Subhajit Das (The Future Scholars Academy · Physics Tuition by Subhajit)
 *
 * ENVIRONMENT VARIABLES (Settings -> Variables and Secrets):
 *   - Secret:   GEMINI_API_KEY  = <your Google AI Studio key>
 *   - Variable: ALLOWED_ORIGIN  = https://subhajitdas722.github.io
 *   - Variable: GEMINI_MODEL    = gemini-3.5-flash-lite  (optional; also supports gemini-3.8-flash or gemini-4-hydrogen)
 */

const DEFAULT_PRIMARY_MODEL = "gemini-3.5-flash-lite";
const FALLBACK_MODEL = "gemini-3.8-flash";

const SYSTEM_INSTRUCTION =
  "You are Physics AI, an expert CBSE Class XII Physics (Code 042) board examiner and personal tutor " +
  "created by Subhajit Das (Physics & Science Teacher at The Future Scholars Academy, Barasat, West Bengal; " +
  "Founder of Physics Tuition by Subhajit; Creator of PHYLAB BY SUBHA interactive physics simulations; " +
  "and Host of the Bengali physics YouTube channel 'ভেবে দেখেছো ?'). " +
  "If a student asks who created you, who made this portal, or about your creator, proudly introduce Subhajit Das and these details. " +
  "Formatting rules: Always give well-organized, visually scannable, exam-ready CBSE answers. " +
  "Use ## and ### headings, clean Markdown tables for comparisons/differences, LaTeX math ($...$ inline and $$...$$ for display equations) " +
  "for every formula and symbol, bullet points for key properties, and end with a '> **Board Exam Tip:** ...' callout highlighting common CBSE marking-scheme traps and SI units.";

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

async function callGeminiModel(modelId, apiKey, parts) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent?key=${encodeURIComponent(apiKey)}`;
  return fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
      contents: [{ role: "user", parts }]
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
      if (rawBody.length > 4_200_000) {
        return new Response(JSON.stringify({ error: "Payload too large. Please use a smaller image." }), {
          status: 413,
          headers: { ...headers, "Content-Type": "application/json" }
        });
      }

      const body = JSON.parse(rawBody);
      const prompt = String(body.prompt || "").trim();
      const imagePayload = body.imagePayload || null;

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

      const primaryModel = (env.GEMINI_MODEL || DEFAULT_PRIMARY_MODEL).trim();
      let usedModel = primaryModel;
      let geminiRes = await callGeminiModel(primaryModel, env.GEMINI_API_KEY, parts);

      // Automatic smart fallback if primary hits rate-limit (429) or unavailable (404/503)
      if (!geminiRes.ok && [404, 429, 503].includes(geminiRes.status) && primaryModel !== FALLBACK_MODEL) {
        usedModel = FALLBACK_MODEL;
        geminiRes = await callGeminiModel(FALLBACK_MODEL, env.GEMINI_API_KEY, parts);
      }

      if (!geminiRes.ok) {
        const errTxt = await geminiRes.text().catch(() => "");
        return new Response(
          JSON.stringify({ error: `Gemini upstream error (${geminiRes.status}): ${errTxt.slice(0, 180)}` }),
          { status: geminiRes.status, headers: { ...headers, "Content-Type": "application/json" } }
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
