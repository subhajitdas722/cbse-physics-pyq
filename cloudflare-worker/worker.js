/**
 * CBSE Class XII Physics (042) — Secure Cloudflare Worker Proxy for Gemini 2.5 Flash
 *
 * HOW TO DEPLOY (FREE, 3 MINUTES):
 * 1. Go to https://dash.cloudflare.com -> Workers & Pages -> Create -> Create Worker
 * 2. Name it "cbse-physics-ai" and click Deploy -> Edit Code
 * 3. Paste this entire file and click Deploy
 * 4. Go to Worker Settings -> Variables and Secrets -> Add:
 *      - Secret:   GEMINI_API_KEY   = <your Google AI Studio key>
 *      - Variable: ALLOWED_ORIGIN   = https://<your-github-username>.github.io   (or * while testing)
 * 5. Copy your Worker URL (e.g. https://cbse-physics-ai.yourname.workers.dev)
 *    and paste it into AI_PROXY_URL at the top of js/ai-tutor.js!
 */

const GEMINI_ENDPOINT =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";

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

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowedOrigin = (env.ALLOWED_ORIGIN || "*").trim();
    const headers = corsHeaders(origin, allowedOrigin);

    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }

    if (request.method !== "POST") {
      return new Response(JSON.stringify({ error: "Use POST to query the AI Tutor." }), {
        status: 405,
        headers: { ...headers, "Content-Type": "application/json" }
      });
    }

    // Strict Origin check when ALLOWED_ORIGIN is locked to your GitHub Pages domain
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
      // Guard payload size (~4 MB max so compressed handwritten answer photos work smoothly)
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

      const parts = [
        {
          text:
            "You are an expert CBSE Class XII Physics (Code 042) board examiner and friendly tutor. " +
            "Give crisp, exam-ready, step-by-step answers with formulas, SI units, and official CBSE step-marking tips.\n\n" +
            "Student request:\n" +
            prompt
        }
      ];

      if (imagePayload?.base64 && imagePayload?.mimeType) {
        parts.push({
          inline_data: {
            mime_type: String(imagePayload.mimeType),
            data: String(imagePayload.base64)
          }
        });
      }

      const geminiRes = await fetch(
        `${GEMINI_ENDPOINT}?key=${encodeURIComponent(env.GEMINI_API_KEY)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts }]
          })
        }
      );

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

      return new Response(JSON.stringify({ reply }), {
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
