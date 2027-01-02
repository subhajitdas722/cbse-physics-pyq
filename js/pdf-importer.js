/**
 * CBSE Physics Portal (v13.2) — Smart PDF Question Paper & Marking Scheme Importer
 *  - Client-side PDF.js text extraction + interactive page viewer
 *  - Drag-to-Crop Diagram Extractor (attaches cropped figures directly to Q#)
 *  - AI Auto-Structuring via Cloudflare Worker AI Proxy into portal KaTeX JSON
 *  - Automatic duplicate detection + 1-Click Publish Live to Cloud Firestore
 */
import { AI_PROXY_URL, getSavedGeminiKey } from "./ai-tutor.js?v=13.5";
import { saveQuestion } from "./firebase-service.js?v=13.5";

const PDFJS_CDN = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFJS_WORKER = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

let pdfJsPromise = null;
function ensurePdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;
  pdfJsPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = PDFJS_CDN;
    s.onload = () => {
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        resolve(window.pdfjsLib);
      } else {
        reject(new Error("PDF.js loaded without pdfjsLib global"));
      }
    };
    s.onerror = () => reject(new Error("Failed to load PDF.js CDN"));
    document.head.appendChild(s);
  });
  return pdfJsPromise;
}

async function extractPdfTextAndDoc(file) {
  const pdfjs = await ensurePdfJs();
  const buf = await file.arrayBuffer();
  const doc = await pdfjs.getDocument({ data: buf }).promise;
  const pages = [];
  for (let p = 1; p <= doc.numPages; p++) {
    const page = await doc.getPage(p);
    const tc = await page.getTextContent();
    const txt = tc.items.map((it) => it.str).join(" ").replace(/\s+/g, " ").trim();
    pages.push(`--- PAGE ${p} ---\n${txt}`);
  }
  return { doc, fullText: pages.join("\n\n"), numPages: doc.numPages };
}

async function callAiExtractQuestions({ qpText, msText, classLevel, year, examType, setCode }) {
  const prompt = `You are a CBSE Physics (Code 042) Question Bank Structuring Engine.
Extract all distinct physics questions from the Question Paper text below and pair each with its answer from the Marking Scheme text (if provided).
Return ONLY a valid JSON array (no markdown fences, no commentary) where each object has:
{
  "q_no": 1,
  "marks": 1,
  "chapter_no": 1,
  "chapter_name": "Electric Charges and Fields",
  "topic": "1.1 Coulomb's Law",
  "question_text": "Clean question text with $LaTeX$ math and (A) ... (B) ... (C) ... (D) ... for MCQs",
  "marking_scheme": "Clean step-by-step official answer with $LaTeX$ math"
}
Metadata: Class ${classLevel}, Year ${year}, Exam Type "${examType}", Set "${setCode}".
Use exact NCERT chapter numbers 1..14 for Class ${classLevel} Physics.

QUESTION PAPER TEXT:
${qpText.slice(0, 18000)}

MARKING SCHEME TEXT:
${(msText || "Not provided — generate concise CBSE marking scheme.").slice(0, 12000)}`;

  const apiKey = getSavedGeminiKey();
  const headers = { "Content-Type": "application/json" };
  let res;
  if (AI_PROXY_URL && !apiKey) {
    res = await fetch(AI_PROXY_URL, {
      method: "POST",
      headers,
      body: JSON.stringify({ prompt })
    });
  } else if (apiKey) {
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers,
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] })
      }
    );
  } else {
    throw new Error("AI Proxy URL not available.");
  }
  if (!res.ok) throw new Error(`AI extraction HTTP ${res.status}`);
  const data = await res.json();
  const raw =
    data?.text ||
    data?.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") ||
    "";
  const match = raw.match(/\[[\s\S]*\]/);
  if (!match) throw new Error("AI did not return a valid JSON array. Try a shorter PDF section.");
  return JSON.parse(match[0]);
}

function normKey(s) {
  return String(s || "").toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 90);
}

export function mountPdfImporter({ containerEl, existingQuestions = [], showToast }) {
  if (!containerEl) return;

  let qpPdfDoc = null;
  let qpText = "";
  let msText = "";
  let currentPage = 1;
  let croppedDiagrams = new Map(); // qNo (string) -> { dataUrl, caption }
  let extractedItems = [];
  let cropDrag = null;

  const existingNorms = new Set((existingQuestions || []).map((q) => normKey(q.question_text)));

  containerEl.innerHTML = `
    <div class="panel" style="padding:20px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <h3 style="margin:0;">📄 Smart PDF Question Paper &amp; MS Importer (with Visual Diagram Cropper)</h3>
          <small style="color:var(--text-muted);">Upload any CBSE / Pre-Board Question Paper PDF + Marking Scheme PDF, drag-to-crop diagrams, AI-extract into KaTeX JSON, and publish live to Firestore in 1 click.</small>
        </div>
      </div>

      <div class="filter-grid" style="margin-bottom:14px;">
        <div class="field">
          <label>Question Paper PDF (Required)</label>
          <input type="file" id="pdfImpQpFile" accept="application/pdf" />
        </div>
        <div class="field">
          <label>Marking Scheme PDF (Optional)</label>
          <input type="file" id="pdfImpMsFile" accept="application/pdf" />
        </div>
        <div class="field">
          <label>Class / Year / Exam Type / Set</label>
          <div style="display:grid;grid-template-columns:1fr 1fr 1.2fr 1fr;gap:6px;">
            <select id="pdfImpClass"><option value="12">Class XII</option><option value="11">Class XI</option></select>
            <input type="number" id="pdfImpYear" value="2026" min="2018" max="2030" />
            <select id="pdfImpType">
              <option value="Pre-Board">Pre-Board</option>
              <option value="Main">Main</option>
              <option value="Compartment">Compartment</option>
              <option value="SQP">SQP</option>
              <option value="APQ">APQ</option>
              <option value="Competency">Competency</option>
            </select>
            <input type="text" id="pdfImpSet" value="PB-2026-S1" placeholder="Set code" />
          </div>
        </div>
      </div>

      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px;">
        <button type="button" class="btn btn-primary" id="pdfImpLoadBtn">1️⃣ Load PDF &amp; Open Diagram Cropper</button>
        <button type="button" class="btn btn-success" id="pdfImpExtractBtn" disabled>2️⃣ AI Auto-Extract Questions &amp; MS</button>
        <button type="button" class="btn btn-secondary" id="pdfImpPublishBtn" disabled>3️⃣ Publish All Live to Firestore</button>
        <button type="button" class="btn btn-secondary" id="pdfImpDownloadBtn" disabled>⬇️ Download JSON</button>
        <span id="pdfImpStatus" style="font-size:0.86rem;align-self:center;color:var(--text-muted);"></span>
      </div>

      <div id="pdfImpCropperWrap" class="hidden" style="margin-bottom:18px;padding:14px;border-radius:14px;border:1px solid var(--border);background:rgba(79,70,229,0.04);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px;">
          <div>
            <strong>✂️ Drag-to-Crop Diagrams from PDF Page</strong>
            <small style="display:block;color:var(--text-muted);">Enter target Question Number below, then click-and-drag a rectangle over any figure on the page.</small>
          </div>
          <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
            <label style="font-size:0.8rem;font-weight:700;">Attach to Q#: <input type="number" id="pdfCropQNo" value="1" min="1" max="100" style="width:64px;padding:4px 6px;" /></label>
            <button type="button" class="btn btn-secondary btn-sm" id="pdfPrevPageBtn">← Prev</button>
            <span id="pdfPageLabel" style="font-size:0.84rem;font-weight:700;">Page 1 / 1</span>
            <button type="button" class="btn btn-secondary btn-sm" id="pdfNextPageBtn">Next →</button>
          </div>
        </div>
        <div style="position:relative;display:inline-block;max-width:100%;overflow:auto;border:1px solid var(--border);border-radius:10px;background:#fff;">
          <canvas id="pdfRenderCanvas" style="display:block;cursor:crosshair;max-width:100%;"></canvas>
          <div id="pdfCropBox" style="position:absolute;border:2px dashed #4f46e5;background:rgba(79,70,229,0.18);pointer-events:none;display:none;"></div>
        </div>
        <div id="pdfCroppedTray" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:10px;"></div>
      </div>

      <div id="pdfImpPreviewRoot"></div>
    </div>
  `;

  const statusEl = containerEl.querySelector("#pdfImpStatus");
  const canvas = containerEl.querySelector("#pdfRenderCanvas");
  const cropBox = containerEl.querySelector("#pdfCropBox");
  const trayEl = containerEl.querySelector("#pdfCroppedTray");
  const previewEl = containerEl.querySelector("#pdfImpPreviewRoot");

  function setStatus(msg) {
    if (statusEl) statusEl.textContent = msg;
  }

  function renderCroppedTray() {
    if (!trayEl) return;
    if (!croppedDiagrams.size) {
      trayEl.innerHTML = `<small style="color:var(--text-muted);">No cropped diagrams yet. Drag across any diagram above to attach it to a question.</small>`;
      return;
    }
    trayEl.innerHTML = [...croppedDiagrams.entries()].map(([qno, d]) => `
      <div style="padding:6px;border:1px solid var(--border);border-radius:10px;background:#fff;text-align:center;">
        <div style="font-size:0.75rem;font-weight:700;color:#4f46e5;margin-bottom:4px;">Q${qno} Diagram</div>
        <img src="${d.dataUrl}" style="max-height:72px;max-width:120px;border-radius:6px;display:block;margin:0 auto 4px;" />
        <button type="button" class="btn btn-secondary btn-sm" data-del-crop="${qno}">Remove</button>
      </div>
    `).join("");
    trayEl.querySelectorAll("[data-del-crop]").forEach((b) => {
      b.addEventListener("click", () => {
        croppedDiagrams.delete(b.getAttribute("data-del-crop"));
        renderCroppedTray();
      });
    });
  }

  async function renderPdfPage(pageNum) {
    if (!qpPdfDoc || !canvas) return;
    currentPage = Math.max(1, Math.min(pageNum, qpPdfDoc.numPages));
    const page = await qpPdfDoc.getPage(currentPage);
    const viewport = page.getViewport({ scale: 1.5 });
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext("2d");
    await page.render({ canvasContext: ctx, viewport }).promise;
    const lbl = containerEl.querySelector("#pdfPageLabel");
    if (lbl) lbl.textContent = `Page ${currentPage} / ${qpPdfDoc.numPages}`;
  }

  // Interactive drag-to-crop on canvas
  canvas?.addEventListener("mousedown", (e) => {
    const rect = canvas.getBoundingClientRect();
    cropDrag = { x0: e.clientX - rect.left, y0: e.clientY - rect.top, rect };
    cropBox.style.display = "block";
    cropBox.style.left = `${cropDrag.x0}px`;
    cropBox.style.top = `${cropDrag.y0}px`;
    cropBox.style.width = "0px";
    cropBox.style.height = "0px";
  });
  window.addEventListener("mousemove", (e) => {
    if (!cropDrag) return;
    const x1 = Math.max(0, Math.min(e.clientX - cropDrag.rect.left, cropDrag.rect.width));
    const y1 = Math.max(0, Math.min(e.clientY - cropDrag.rect.top, cropDrag.rect.height));
    const left = Math.min(cropDrag.x0, x1);
    const top = Math.min(cropDrag.y0, y1);
    cropBox.style.left = `${left}px`;
    cropBox.style.top = `${top}px`;
    cropBox.style.width = `${Math.abs(x1 - cropDrag.x0)}px`;
    cropBox.style.height = `${Math.abs(y1 - cropDrag.y0)}px`;
  });
  window.addEventListener("mouseup", (e) => {
    if (!cropDrag) return;
    const rect = cropDrag.rect;
    const x1 = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const y1 = Math.max(0, Math.min(e.clientY - rect.top, rect.height));
    const w = Math.abs(x1 - cropDrag.x0);
    const h = Math.abs(y1 - cropDrag.y0);
    const left = Math.min(cropDrag.x0, x1);
    const top = Math.min(cropDrag.y0, y1);
    cropBox.style.display = "none";
    cropDrag = null;
    if (w < 18 || h < 18) return;

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    const tmp = document.createElement("canvas");
    tmp.width = Math.round(w * scaleX);
    tmp.height = Math.round(h * scaleY);
    tmp.getContext("2d").drawImage(
      canvas,
      Math.round(left * scaleX), Math.round(top * scaleY), tmp.width, tmp.height,
      0, 0, tmp.width, tmp.height
    );
    const dataUrl = tmp.toDataURL("image/jpeg", 0.86);
    const qno = String(containerEl.querySelector("#pdfCropQNo")?.value || "1").trim();
    croppedDiagrams.set(qno, { dataUrl, caption: `Figure for Q${qno}` });
    renderCroppedTray();
    showToast?.(`Cropped diagram attached to Q${qno}!`);
  });

  containerEl.querySelector("#pdfPrevPageBtn")?.addEventListener("click", () => renderPdfPage(currentPage - 1));
  containerEl.querySelector("#pdfNextPageBtn")?.addEventListener("click", () => renderPdfPage(currentPage + 1));

  containerEl.querySelector("#pdfImpLoadBtn")?.addEventListener("click", async () => {
    const qpFile = containerEl.querySelector("#pdfImpQpFile")?.files?.[0];
    const msFile = containerEl.querySelector("#pdfImpMsFile")?.files?.[0];
    if (!qpFile) {
      setStatus("Please choose a Question Paper PDF first.");
      return;
    }
    try {
      setStatus("Loading PDF.js & reading pages…");
      const qpRes = await extractPdfTextAndDoc(qpFile);
      qpPdfDoc = qpRes.doc;
      qpText = qpRes.fullText;
      msText = msFile ? (await extractPdfTextAndDoc(msFile)).fullText : "";
      containerEl.querySelector("#pdfImpCropperWrap")?.classList.remove("hidden");
      await renderPdfPage(1);
      renderCroppedTray();
      containerEl.querySelector("#pdfImpExtractBtn").disabled = false;
      setStatus(`Loaded ${qpRes.numPages} QP page(s)${msFile ? " + MS PDF" : ""}. Crop any diagrams, then click Step 2!`);
    } catch (err) {
      setStatus("Error reading PDF: " + (err?.message || err));
    }
  });

  function renderExtractedPreview() {
    if (!previewEl) return;
    if (!extractedItems.length) {
      previewEl.innerHTML = "";
      return;
    }
    previewEl.innerHTML = `
      <h4 style="margin:0 0 10px;">Extracted Questions Preview (${extractedItems.length} items)</h4>
      <div class="table-wrap">
        <table>
          <thead><tr><th>ID / Q#</th><th>Ch &amp; Marks</th><th>Question &amp; Diagram</th><th>Duplicate?</th></tr></thead>
          <tbody>
            ${extractedItems.map((q) => {
              const isDup = existingNorms.has(normKey(q.question_text));
              return `
                <tr>
                  <td><code>${q.id}</code><br><small>Q${q.q_no}</small></td>
                  <td>Ch ${q.chapter_no}<br><strong>${q.marks_label}</strong></td>
                  <td>
                    <div style="font-size:0.84rem;max-width:460px;">${String(q.question_text || "").slice(0, 180).replace(/</g, "&lt;")}…</div>
                    ${q.drive_diagram_url ? `<img src="${q.drive_diagram_url}" style="max-height:60px;margin-top:4px;border-radius:6px;border:1px solid #cbd5e1;" />` : ""}
                  </td>
                  <td>${isDup ? `<span class="badge badge-rose">Duplicate</span>` : `<span class="badge badge-teal">New</span>`}</td>
                </tr>`;
            }).join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  containerEl.querySelector("#pdfImpExtractBtn")?.addEventListener("click", async () => {
    const classLevel = containerEl.querySelector("#pdfImpClass")?.value || "12";
    const year = Number(containerEl.querySelector("#pdfImpYear")?.value || 2026);
    const examType = containerEl.querySelector("#pdfImpType")?.value || "Pre-Board";
    const setCode = (containerEl.querySelector("#pdfImpSet")?.value || "SET-1").trim();
    const btn = containerEl.querySelector("#pdfImpExtractBtn");
    btn.disabled = true;
    setStatus("AI is extracting questions & pairing with Marking Scheme…");
    try {
      const rawArr = await callAiExtractQuestions({ qpText, msText, classLevel, year, examType, setCode });
      const cleanSet = setCode.replace(/[^A-Za-z0-9]+/g, "-");
      extractedItems = rawArr.map((it, idx) => {
        const qNo = Number(it.q_no || idx + 1);
        const crop = croppedDiagrams.get(String(qNo));
        return {
          id: `CBSE_C${classLevel}_${year}_${cleanSet}_Q${qNo}`,
          class_level: classLevel,
          year,
          exam_type: examType,
          set_code: setCode,
          q_no: qNo,
          q_sub: "",
          is_cross_chapter_or: false,
          marks: Number(it.marks || 1),
          marks_label: `${Number(it.marks || 1)}M`,
          chapter_no: Number(it.chapter_no || 1),
          chapter_name: it.chapter_name || `Chapter ${it.chapter_no || 1}`,
          topic: it.topic || `${it.chapter_no || 1}.1 General`,
          question_text: it.question_text || "",
          marking_scheme: it.marking_scheme || "",
          ms_source_type: msText ? "official_ms_pdf" : "ai_extracted",
          diagram_path: "",
          drive_diagram_url: crop ? crop.dataUrl : "",
          diagram_caption: crop ? crop.caption : "",
          all_sets: [setCode],
          set_q_map: { [setCode]: qNo }
        };
      });
      renderExtractedPreview();
      containerEl.querySelector("#pdfImpPublishBtn").disabled = false;
      containerEl.querySelector("#pdfImpDownloadBtn").disabled = false;
      setStatus(`Extracted ${extractedItems.length} questions cleanly! Review below and click Publish.`);
    } catch (err) {
      setStatus("Extraction failed: " + (err?.message || err));
    } finally {
      btn.disabled = false;
    }
  });

  containerEl.querySelector("#pdfImpPublishBtn")?.addEventListener("click", async () => {
    const fresh = extractedItems.filter((q) => !existingNorms.has(normKey(q.question_text)));
    if (!fresh.length) {
      setStatus("All extracted questions are already in the bank (0 new to publish).");
      return;
    }
    const btn = containerEl.querySelector("#pdfImpPublishBtn");
    btn.disabled = true;
    let ok = 0;
    for (const q of fresh) {
      try {
        await saveQuestion(q);
        existingNorms.add(normKey(q.question_text));
        ok++;
        setStatus(`Publishing ${ok} / ${fresh.length} live to Firestore…`);
      } catch (_) {}
    }
    setStatus(`✅ Published ${ok} new questions (with diagrams) live to Firestore!`);
    showToast?.(`Published ${ok} questions live!`);
    renderExtractedPreview();
    btn.disabled = false;
  });

  containerEl.querySelector("#pdfImpDownloadBtn")?.addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(extractedItems, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `extracted_questions_${Date.now()}.json`;
    a.click();
  });
}
