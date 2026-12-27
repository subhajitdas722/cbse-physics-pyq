/**
 * CBSE Class XII Physics (042) — Pro Features Suite (v9.0)
 * 1. CBSE Derivation Step-Builder (Tap-to-Order Mode with Official Step Marks)
 * 2. 1-Click Printable Revision Sheet & Branded Custom Test PDF Generator
 * 3. Live Classroom Quiz / Kahoot-Style Battle Mode (Firestore Live Rooms + Solo Speed-Battle)
 * 4. WhatsApp / Parent Weekly Progress Card (1080x1350 Canvas PNG + 1-Click WhatsApp Share)
 */

import { getFirestoreContext } from "./firebase-service.js?v=10.0";

const DERIV_DONE_KEY = "cbse_phy_deriv_done_v86";

// =========================================================================
// 1. CBSE DERIVATION STEP-BUILDER (10 HIGH-YIELD BOARD DERIVATIONS)
// =========================================================================
const CBSE_DERIVATIONS = [
  {
    id: "ch1_gauss_line",
    ch: 1,
    marks: "3M",
    title: "Electric Field due to Infinite Straight Charged Wire (Gauss's Law)",
    hint: "Start with linear charge density λ, draw a coaxial cylindrical Gaussian surface, evaluate flux only through curved surface, then equate to q_enc/ε₀.",
    steps: [
      { m: "½M", text: "Consider an infinitely long thin straight wire with uniform linear charge density λ. By symmetry, E is radial and depends only on perpendicular distance r." },
      { m: "½M", text: "Draw a coaxial cylindrical Gaussian surface of radius r and length l around the wire; charge enclosed is q_enc = λl." },
      { m: "1M", text: "Electric flux through the two flat end caps is zero (E ⊥ dS), so total flux Φ = ∮ E · dS = E × (2πrl)." },
      { m: "1M", text: "By Gauss's law, Φ = q_enc / ε₀ ⇒ E(2πrl) = λl / ε₀ ⇒ E = λ / (2πε₀r) directed radially outward (for λ > 0)." }
    ]
  },
  {
    id: "ch1_dipole_axial",
    ch: 1,
    marks: "3M",
    title: "Electric Field on Axial Line of an Electric Dipole",
    hint: "Write E₊ and E₋ at distance r from centre, take vector difference along p̂, combine over common denominator (r² − a²)², then apply r ≫ a.",
    steps: [
      { m: "½M", text: "Place charges −q at (−a, 0) and +q at (+a, 0) forming dipole moment p = q(2a) along +x-axis; take axial point P at distance r from centre." },
      { m: "½M", text: "Write magnitudes E₊ = (1/4πε₀)·q/(r − a)² (away from +q) and E₋ = (1/4πε₀)·q/(r + a)² (towards −q)." },
      { m: "1M", text: "Net axial field E_ax = E₊ − E₋ = (q/4πε₀)[1/(r − a)² − 1/(r + a)²] = (q/4πε₀)[4ar / (r² − a²)²]." },
      { m: "1M", text: "Substitute p = 2qa and apply short-dipole limit r ≫ a: E_ax = (1/4πε₀)·(2p / r³) along dipole moment p̂." }
    ]
  },
  {
    id: "ch2_cap_dielectric",
    ch: 2,
    marks: "3M",
    title: "Capacitance of Parallel Plate Capacitor with Dielectric Slab (t < d)",
    hint: "Find E₀ in air gap (d−t) and E = E₀/K inside slab of thickness t, sum potential difference V, then compute C = Q/V.",
    steps: [
      { m: "½M", text: "Consider a parallel plate capacitor (plate area A, separation d, charge ±Q) with a dielectric slab of thickness t (< d) and constant K inserted." },
      { m: "½M", text: "Electric field in air region of thickness (d − t) is E₀ = σ/ε₀ = Q/(Aε₀); field inside dielectric slab is E = E₀/K." },
      { m: "1M", text: "Potential difference between plates: V = E₀(d − t) + (E₀/K)t = [Q/(Aε₀)] · (d − t + t/K)." },
      { m: "1M", text: "Capacitance C = Q / V = ε₀A / [d − t + t/K]. When slab fills full space (t = d), C = Kε₀A/d = KC₀." }
    ]
  },
  {
    id: "ch4_biot_loop",
    ch: 4,
    marks: "5M",
    title: "Magnetic Field on Axis of a Circular Current Loop (Biot–Savart Law)",
    hint: "Take current element Idl at top of loop, note dl ⊥ r, resolve dB into axial (dB sin θ) and radial (dB cos θ cancels), then integrate around 2πR.",
    steps: [
      { m: "½M", text: "Consider a circular loop of radius R carrying steady current I in y-z plane; point P lies on x-axis at distance x from centre, so r = √(x² + R²)." },
      { m: "1M", text: "By Biot–Savart law, dB = (μ₀/4π)·(I dl sin 90°)/r² = (μ₀ I dl) / [4π(x² + R²)], perpendicular to both dl and r." },
      { m: "1M", text: "Resolve dB into x-component dB_x = dB cos α (where cos α = R/r) and perpendicular component dB_⊥ which cancels by symmetry for diametrically opposite elements." },
      { m: "1M", text: "Integrate axial component around the loop (∮ dl = 2πR): B = ∮ (μ₀ I R dl) / [4π(x² + R²)³/²] = (μ₀ I R · 2πR) / [4π(x² + R²)³/²]." },
      { m: "1½M", text: "Simplify for N turns: B = (μ₀ N I R²) / [2(x² + R²)³/²] along the axis; at centre (x = 0), B = μ₀ N I / (2R)." }
    ]
  },
  {
    id: "ch6_motional_emf",
    ch: 6,
    marks: "3M",
    title: "Motional EMF & Mechanical-to-Electrical Power Conservation",
    hint: "Write flux Φ = Blx, differentiate using Faraday's law for ε = Blv, find current I = ε/R, then show F_ext·v = I²R.",
    steps: [
      { m: "½M", text: "A conducting rod PQ of length l slides at constant speed v on frictionless U-shaped rails in a uniform perpendicular magnetic field B." },
      { m: "1M", text: "Magnetic flux linked with enclosed area lx is Φ_B = B l x. By Faraday's law, induced emf |ε| = |−dΦ_B/dt| = B l (dx/dt) = B l v." },
      { m: "½M", text: "If loop resistance is R, induced current is I = ε / R = B l v / R, producing opposing magnetic force F_m = I l B = B² l² v / R." },
      { m: "1M", text: "Mechanical power supplied P_mech = F_m · v = B² l² v² / R equals Joule heat dissipated P_elec = I² R, confirming energy conservation." }
    ]
  },
  {
    id: "ch7_lcr_impedance",
    ch: 7,
    marks: "5M",
    title: "Series LCR Circuit Impedance, Phase Angle & Resonant Frequency",
    hint: "Draw phasors with V_R along I, V_L leading by 90°, V_C lagging by 90°; apply Pythagoras for V_m, deduce Z & tan φ, then set X_L = X_C.",
    steps: [
      { m: "½M", text: "Connect R, L, C in series across v = V_m sin ωt. Peak voltages are V_R = I_m R (in phase with I), V_L = I_m X_L (+90°), V_C = I_m X_C (−90°)." },
      { m: "1M", text: "Since V_L and V_C are 180° out of phase, their resultant is (V_L − V_C) perpendicular to V_R. By phasor Pythagoras: V_m² = V_R² + (V_L − V_C)²." },
      { m: "1M", text: "Substitute V_R, V_L, V_C: V_m = I_m √[R² + (X_L − X_C)²] ⇒ Impedance Z = √[R² + (ωL − 1/(ωC))²]." },
      { m: "1M", text: "Phase difference φ between voltage and current is given by tan φ = (X_L − X_C) / R and power factor cos φ = R / Z." },
      { m: "1½M", text: "At resonance, Z is minimum (= R) when X_L = X_C ⇒ ω₀L = 1/(ω₀C) ⇒ f₀ = 1 / (2π√(LC)) and current is maximum." }
    ]
  },
  {
    id: "ch9_lens_maker",
    ch: 9,
    marks: "5M",
    title: "Lens Maker's Formula for a Thin Double-Convex Lens",
    hint: "Apply spherical surface refraction at 1st face (u → v₁), use I₁ as virtual object for 2nd face (v₁ → v), add equations, then set u = ∞, v = f.",
    steps: [
      { m: "½M", text: "Consider a thin double-convex lens of refractive index n₂ in medium n₁ with radii of curvature R₁ and R₂; point object O is at distance u." },
      { m: "1M", text: "Refraction at first spherical surface (n₁ → n₂) forms intermediate image I₁ at v₁: (n₂/v₁) − (n₁/u) = (n₂ − n₁)/R₁." },
      { m: "1M", text: "For a thin lens, I₁ acts as virtual object for the second surface (n₂ → n₁) forming final image I at v: (n₁/v) − (n₂/v₁) = (n₁ − n₂)/R₂." },
      { m: "1M", text: "Add both equations so (n₂/v₁) cancels: (n₁/v) − (n₁/u) = (n₂ − n₁)(1/R₁ − 1/R₂), or (1/v) − (1/u) = (n₂₁ − 1)(1/R₁ − 1/R₂)." },
      { m: "1½M", text: "When object is at infinity (u = ∞), image forms at focus (v = f), giving Lens Maker's formula: 1/f = (n₂₁ − 1)(1/R₁ − 1/R₂)." }
    ]
  },
  {
    id: "ch9_prism_formula",
    ch: 9,
    marks: "3M",
    title: "Refractive Index of a Prism at Minimum Deviation",
    hint: "Use geometry A = r₁ + r₂ and deviation δ = i + e − A; at δ = D_m set i = e and r₁ = r₂ = r, then apply Snell's law.",
    steps: [
      { m: "½M", text: "For a ray passing through prism ABC of angle A with angles i, r₁ (entry) and r₂, e (exit), quadrilateral geometry gives r₁ + r₂ = A." },
      { m: "½M", text: "Total deviation δ = (i − r₁) + (e − r₂) = i + e − A." },
      { m: "1M", text: "At minimum deviation (δ = D_m), the ray travels symmetrically parallel to the base: i = e and r₁ = r₂ = r ⇒ r = A/2 and i = (A + D_m)/2." },
      { m: "1M", text: "Applying Snell's law n = sin i / sin r yields n = sin[(A + D_m)/2] / sin(A/2)." }
    ]
  },
  {
    id: "ch10_ydse_fringe",
    ch: 10,
    marks: "3M",
    title: "Young's Double-Slit Experiment (YDSE) Fringe Width",
    hint: "Write path difference Δx = S₂P − S₁P using Pythagoras, approximate S₂P + S₁P ≈ 2D, set Δx = nλ for maxima, then subtract xₙ₊₁ − xₙ.",
    steps: [
      { m: "½M", text: "Two coherent slits S₁, S₂ separated by d illuminate a screen at distance D (D ≫ d). Consider point P at distance y from central axis." },
      { m: "1M", text: "Compute S₂P² − S₁P² = [D² + (y + d/2)²] − [D² + (y − d/2)²] = 2yd." },
      { m: "½M", text: "Since D ≫ d, y, we approximate S₂P + S₁P ≈ 2D, giving path difference Δx = S₂P − S₁P = yd / D." },
      { m: "1M", text: "For nth bright fringe, Δx = nλ ⇒ y_n = nλD/d. Fringe width β = y_{n+1} − y_n = λD / d (same for dark and bright fringes)." }
    ]
  },
  {
    id: "ch12_bohr_radius",
    ch: 12,
    marks: "5M",
    title: "Bohr's nth Orbit Radius & Total Energy of Hydrogen Atom",
    hint: "Equate Coulomb force to centripetal force, substitute v from Bohr's quantization mvr = nh/(2π) to get r_n, then compute E = K + U = −e²/(8πε₀r_n).",
    steps: [
      { m: "1M", text: "Electrostatic attraction provides centripetal force: mv²/r = (1/4πε₀)(e²/r²) ⇒ mv²r = e²/(4πε₀)." },
      { m: "1M", text: "Apply Bohr's angular momentum quantization: mvr = nh/(2π) ⇒ v = nh / (2πmr)." },
      { m: "1M", text: "Substitute v into the force equation to solve for nth orbit radius: r_n = (ε₀ h² n²) / (π m e²) ∝ n² (r₁ = 0.529 Å)." },
      { m: "1M", text: "Kinetic energy K = ½mv² = e²/(8πε₀r_n) and potential energy U = −e²/(4πε₀r_n), so total energy E_n = K + U = −e²/(8πε₀r_n)." },
      { m: "1M", text: "Substituting r_n gives E_n = −(m e⁴) / (8 ε₀² h² n²) = −13.6 / n² eV." }
    ]
  }
];

function getCompletedDerivations() {
  try {
    return new Set(JSON.parse(localStorage.getItem(DERIV_DONE_KEY) || "[]"));
  } catch {
    return new Set();
  }
}

function markDerivationDone(id) {
  const s = getCompletedDerivations();
  s.add(id);
  try {
    localStorage.setItem(DERIV_DONE_KEY, JSON.stringify([...s]));
  } catch {
    // ignore
  }
}

function createModalShell(id, title, subtitle) {
  document.getElementById(id)?.remove();
  const overlay = document.createElement("div");
  overlay.id = id;
  overlay.className = "pro-modal-backdrop";
  overlay.innerHTML = `
    <div class="pro-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="${id}_title">
      <div class="pro-modal-head">
        <div>
          <h3 id="${id}_title">${title}</h3>
          <p class="pro-modal-sub">${subtitle}</p>
        </div>
        <button type="button" class="pro-modal-close" aria-label="Close">&times;</button>
      </div>
      <div class="pro-modal-body"></div>
    </div>
  `;
  const close = () => overlay.remove();
  overlay.querySelector(".pro-modal-close").addEventListener("click", close);
  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) close();
  });
  document.body.appendChild(overlay);
  return { overlay, body: overlay.querySelector(".pro-modal-body"), close };
}

export function openDerivationBuilderModal({ escapeHtml, showToast }) {
  const { body } = createModalShell(
    "derivBuilderModal",
    "&#129513; CBSE Derivation Step-Builder",
    "Arrange shuffled NCERT derivation steps in official CBSE board step-marking order"
  );

  let activeIdx = 0;
  let shuffled = [];
  let chosen = [];
  let checked = false;
  let showHint = false;

  const initDerivation = (idx) => {
    activeIdx = idx;
    const d = CBSE_DERIVATIONS[idx];
    shuffled = d.steps
      .map((s, origIdx) => ({ ...s, origIdx }))
      .sort(() => Math.random() - 0.5);
    // Avoid accidentally starting already sorted
    if (shuffled.every((s, i) => s.origIdx === i) && shuffled.length > 1) {
      [shuffled[0], shuffled[1]] = [shuffled[1], shuffled[0]];
    }
    chosen = [];
    checked = false;
    showHint = false;
    render();
  };

  const render = () => {
    const doneSet = getCompletedDerivations();
    const d = CBSE_DERIVATIONS[activeIdx];
    const remaining = shuffled.filter((s) => !chosen.includes(s.origIdx));

    let earnedSummary = "";
    if (checked) {
      let correctCount = 0;
      chosen.forEach((origIdx, pos) => {
        if (origIdx === pos) correctCount++;
      });
      const allRight = correctCount === d.steps.length;
      if (allRight) markDerivationDone(d.id);
      earnedSummary = allRight
        ? `<div class="deriv-result ok">&#127942; Perfect Board Sequence! Full <strong>${d.marks}</strong> step-marking earned!</div>`
        : `<div class="deriv-result warn">&#9888; ${correctCount} / ${d.steps.length} steps in exact order. Green = right position, Red = swap needed.</div>`;
    }

    body.innerHTML = `
      <div class="deriv-picker-bar">
        <div class="deriv-count-badge">Completed: <strong>${getCompletedDerivations().size} / ${CBSE_DERIVATIONS.length}</strong></div>
        <select id="derivSelect" class="pro-select">
          ${CBSE_DERIVATIONS.map(
            (item, i) =>
              `<option value="${i}" ${i === activeIdx ? "selected" : ""}>${doneSet.has(item.id) ? "✓ " : ""}Ch ${item.ch} (${item.marks}) · ${escapeHtml(item.title)}</option>`
          ).join("")}
        </select>
      </div>

      <div class="deriv-stage-head">
        <span class="badge badge-blue">Ch ${d.ch} · ${d.marks} Board Derivation</span>
        <div class="q-action-group">
          <button type="button" class="btn btn-secondary btn-sm" id="derivHintBtn">&#128161; ${showHint ? "Hide Hint" : "CBSE Hint"}</button>
          <button type="button" class="btn btn-secondary btn-sm" id="derivResetBtn">&#8635; Reshuffle</button>
        </div>
      </div>

      ${showHint ? `<div class="deriv-hint-box"><strong>Examiner Roadmap:</strong> ${escapeHtml(d.hint)}</div>` : ""}
      ${earnedSummary}

      <div class="deriv-columns">
        <div class="deriv-col">
          <div class="deriv-col-title">1. Shuffled Step Bank <small>(Tap a step to place it)</small></div>
          <div class="deriv-list">
            ${
              remaining.length
                ? remaining
                    .map(
                      (s) => `
                  <button type="button" class="deriv-step-card bank" data-pick-step="${s.origIdx}">
                    <span class="deriv-mark-tag">${s.m}</span>
                    <span>${escapeHtml(s.text)}</span>
                  </button>`
                    )
                    .join("")
                : `<div class="deriv-empty">All steps placed! Click <strong>Check Step-Marking</strong> below.</div>`
            }
          </div>
        </div>

        <div class="deriv-col">
          <div class="deriv-col-title">2. Your Board Answer Sequence <small>(Tap a step to remove)</small></div>
          <div class="deriv-list">
            ${
              chosen.length
                ? chosen
                    .map((origIdx, pos) => {
                      const s = d.steps[origIdx];
                      const cls = checked ? (origIdx === pos ? "is-ok" : "is-bad") : "";
                      return `
                        <button type="button" class="deriv-step-card placed ${cls}" data-unpick-step="${origIdx}">
                          <span class="deriv-seq-num">Step ${pos + 1} · ${s.m}</span>
                          <span>${escapeHtml(s.text)}</span>
                        </button>`;
                    })
                    .join("")
                : `<div class="deriv-empty">Tap steps from the left bank in order from Step 1 to Step ${d.steps.length}.</div>`
            }
          </div>
        </div>
      </div>

      <div class="pro-modal-foot">
        <button type="button" class="btn btn-secondary btn-sm" id="derivRevealBtn">Show Official Order</button>
        <div class="q-action-group">
          <button type="button" class="btn btn-primary" id="derivCheckBtn" ${chosen.length < d.steps.length ? "disabled" : ""}>&#9989; Check CBSE Step-Marking</button>
          <button type="button" class="btn btn-secondary" id="derivNextBtn">Next Derivation &rarr;</button>
        </div>
      </div>
    `;

    body.querySelector("#derivSelect").addEventListener("change", (e) => initDerivation(Number(e.target.value)));
    body.querySelector("#derivHintBtn").addEventListener("click", () => {
      showHint = !showHint;
      render();
    });
    body.querySelector("#derivResetBtn").addEventListener("click", () => initDerivation(activeIdx));
    body.querySelector("#derivNextBtn").addEventListener("click", () => initDerivation((activeIdx + 1) % CBSE_DERIVATIONS.length));
    body.querySelector("#derivCheckBtn").addEventListener("click", () => {
      checked = true;
      render();
      if (chosen.every((origIdx, pos) => origIdx === pos)) {
        showToast?.(`Full ${d.marks} earned on Ch ${d.ch} derivation!`);
      }
    });
    body.querySelector("#derivRevealBtn").addEventListener("click", () => {
      chosen = d.steps.map((_, i) => i);
      checked = true;
      render();
    });
    body.querySelectorAll("[data-pick-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const oi = Number(btn.getAttribute("data-pick-step"));
        if (!chosen.includes(oi)) {
          chosen.push(oi);
          checked = false;
          render();
        }
      });
    });
    body.querySelectorAll("[data-unpick-step]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const oi = Number(btn.getAttribute("data-unpick-step"));
        chosen = chosen.filter((x) => x !== oi);
        checked = false;
        render();
      });
    });
  };

  initDerivation(0);
}

// =========================================================================
// 2. 1-CLICK PRINTABLE REVISION SHEET & BRANDED CUSTOM TEST PDF GENERATOR
// =========================================================================
export function openPrintablePdfModal({ questions, records, escapeHtml, showToast }) {
  const { body, close } = createModalShell(
    "pdfExportModal",
    "&#128424; Printable Revision Sheet & Test PDF Generator",
    "Export bookmarked PYQs, Mistake DNA weak areas, or branded 35M/70M CBSE papers with separate Marking Scheme"
  );

  const bookmarkedCount = questions.filter((q) => records[q.id]?.bookmarked).length;
  const weakCount = questions.filter((q) => {
    const r = records[q.id];
    return (Array.isArray(r?.errorTags) && r.errorTags.length > 0) || (r?.mcqChoice && r?.mcqCorrect === false) || r?.status === "revise";
  }).length;

  const chList = [...new Map(questions.map((q) => [q.chapter_no, q.chapter_name])).entries()].sort((a, b) => a[0] - b[0]);

  body.innerHTML = `
    <div class="pdf-form-grid">
      <label class="pro-field">
        <span>Paper / Revision Sheet Mode</span>
        <select id="pdfModeSel" class="pro-select">
          <option value="paper35">Branded 35-Mark Half-Board Test Paper (CBSE Blueprint)</option>
          <option value="paper70">Branded 70-Mark Full Board Test Paper (Sections A–E)</option>
          <option value="chapter">Chapter-Wise Practice Worksheet (15 PYQs)</option>
          <option value="bookmarks">My Bookmarked PYQs Revision Sheet (${bookmarkedCount} saved)</option>
          <option value="weak">My Mistake DNA &amp; Weak-Area Drill (${weakCount} queued)</option>
        </select>
      </label>

      <label class="pro-field" id="pdfChField" style="display:none;">
        <span>Select NCERT Chapter</span>
        <select id="pdfChSel" class="pro-select">
          ${chList.map(([no, name]) => `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`).join("")}
        </select>
      </label>

      <label class="pro-field">
        <span>Institute / Coaching Header Title</span>
        <input type="text" id="pdfBrandInput" class="pro-input" value="PHYSICS TUITION BY SUBHAJIT · CBSE CLASS XII PHYSICS (042)" />
      </label>

      <label class="pro-field">
        <span>Sub-Header / Batch Label</span>
        <input type="text" id="pdfSubInput" class="pro-input" value="Time: 3 Hours | Maximum Marks: 70 | Verified 2023–2026 CBSE PYQs" />
      </label>

      <div class="pdf-check-row">
        <label class="pro-check"><input type="checkbox" id="pdfIncMs" checked /> Include Separate Official Marking Scheme Page</label>
        <label class="pro-check"><input type="checkbox" id="pdfIncDiag" checked /> Include Official 300-DPI Exam Diagrams</label>
      </div>
    </div>

    <div class="pro-modal-foot">
      <button type="button" class="btn btn-secondary" id="pdfCancelBtn">Cancel</button>
      <button type="button" class="btn btn-primary" id="pdfGenerateBtn">&#128424; Generate Print / Save PDF &rarr;</button>
    </div>
  `;

  const modeSel = body.querySelector("#pdfModeSel");
  const chField = body.querySelector("#pdfChField");
  const subInput = body.querySelector("#pdfSubInput");

  modeSel.addEventListener("change", () => {
    const v = modeSel.value;
    chField.style.display = v === "chapter" ? "" : "none";
    if (v === "paper35") subInput.value = "Time: 90 Minutes | Maximum Marks: 35 | CBSE Section A–E Pattern";
    else if (v === "paper70") subInput.value = "Time: 3 Hours | Maximum Marks: 70 | CBSE Section A–E Pattern";
    else if (v === "bookmarks") subInput.value = "Personal High-Priority Bookmarked PYQ Revision Sheet";
    else if (v === "weak") subInput.value = "Targeted Mistake DNA & Weak-Area Rescue Sheet";
    else subInput.value = "Chapter-Wise Verified CBSE Board PYQ Practice Worksheet";
  });

  body.querySelector("#pdfCancelBtn").addEventListener("click", close);
  body.querySelector("#pdfGenerateBtn").addEventListener("click", () => {
    const mode = modeSel.value;
    const brand = body.querySelector("#pdfBrandInput").value.trim() || "CBSE Class XII Physics (042)";
    const sub = body.querySelector("#pdfSubInput").value.trim();
    const incMs = body.querySelector("#pdfIncMs").checked;
    const incDiag = body.querySelector("#pdfIncDiag").checked;

    const pickByMarks = (pool, m, count) =>
      pool
        .filter((q) => Number(q.marks) === m)
        .sort(() => Math.random() - 0.5)
        .slice(0, count);

    let selected = [];
    if (mode === "bookmarks") {
      selected = questions.filter((q) => records[q.id]?.bookmarked);
    } else if (mode === "weak") {
      selected = questions.filter((q) => {
        const r = records[q.id];
        return (Array.isArray(r?.errorTags) && r.errorTags.length > 0) || (r?.mcqChoice && r?.mcqCorrect === false) || r?.status === "revise";
      });
    } else if (mode === "chapter") {
      const chNo = Number(body.querySelector("#pdfChSel").value);
      selected = questions
        .filter((q) => Number(q.chapter_no) === chNo)
        .sort(() => Math.random() - 0.5)
        .slice(0, 15)
        .sort((a, b) => Number(a.marks) - Number(b.marks));
    } else if (mode === "paper35") {
      // 8x1M (8) + 3x2M (6) + 4x3M (12) + 1x4M (4) + 1x5M (5) = 35M
      selected = [
        ...pickByMarks(questions, 1, 8),
        ...pickByMarks(questions, 2, 3),
        ...pickByMarks(questions, 3, 4),
        ...pickByMarks(questions, 4, 1),
        ...pickByMarks(questions, 5, 1)
      ];
    } else {
      // 16x1M (16) + 5x2M (10) + 7x3M (21) + 2x4M (8) + 3x5M (15) = 70M
      selected = [
        ...pickByMarks(questions, 1, 16),
        ...pickByMarks(questions, 2, 5),
        ...pickByMarks(questions, 3, 7),
        ...pickByMarks(questions, 4, 2),
        ...pickByMarks(questions, 5, 3)
      ];
    }

    if (!selected.length) {
      showToast?.("No questions found for this selection! Bookmark or tag a few questions first.");
      return;
    }

    const totalMarks = selected.reduce((s, q) => s + (Number(q.marks) || 1), 0);
    const originBase = window.location.href.replace(/[^/]*$/, "");
    const win = window.open("", "_blank");
    if (!win) {
      showToast?.("Please allow pop-ups to open the printable PDF sheet.");
      return;
    }

    const qRowsHtml = selected
      .map(
        (q, i) => `
      <div class="pq-item">
        <div class="pq-meta">
          <strong>Q${i + 1}.</strong>
          <span class="pq-tag">Ch ${q.chapter_no} · ${escapeHtml(q.year)} ${escapeHtml(q.exam_type || "")} (${escapeHtml(q.set_code || "")})</span>
          <span class="pq-marks">[${q.marks} Mark${Number(q.marks) > 1 ? "s" : ""}]</span>
        </div>
        <div class="pq-text">${q.question_text}</div>
        ${
          incDiag && q.diagram_path
            ? `<div class="pq-fig"><img src="${originBase}${q.diagram_path}" alt="Exam diagram" /></div>`
            : ""
        }
      </div>`
      )
      .join("");

    const msRowsHtml = incMs
      ? `
      <div class="page-break"></div>
      <div class="paper-head">
        <h1>OFFICIAL MARKING SCHEME &amp; ANSWER KEY</h1>
        <p>${escapeHtml(brand)} · ${selected.length} Questions (${totalMarks} Marks)</p>
      </div>
      ${selected
        .map(
          (q, i) => `
        <div class="pms-item">
          <strong>Q${i + 1} (${q.marks}M · Ch ${q.chapter_no}):</strong>
          <span>${q.marking_scheme || "Refer to NCERT step-marking rubric."}</span>
        </div>`
        )
        .join("")}`
      : "";

    win.document.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(brand)} — Printable PDF</title>
<style>
  body { font-family: "Georgia", "Times New Roman", serif; color: #111827; margin: 0; padding: 24px 36px; line-height: 1.5; }
  .no-print { display: flex; justify-content: space-between; align-items: center; background: #0f172a; color: #fff; padding: 12px 18px; border-radius: 10px; margin-bottom: 20px; font-family: system-ui, sans-serif; }
  .no-print button { background: #38bdf8; color: #0f172a; border: none; padding: 8px 16px; border-radius: 8px; font-weight: 700; cursor: pointer; }
  .paper-head { text-align: center; border-bottom: 2px solid #111827; padding-bottom: 12px; margin-bottom: 18px; }
  .paper-head h1 { margin: 0 0 4px; font-size: 18px; letter-spacing: 0.04em; }
  .paper-head p { margin: 0; font-size: 13px; color: #374151; }
  .pq-item { margin-bottom: 15px; page-break-inside: avoid; }
  .pq-meta { display: flex; justify-content: space-between; align-items: baseline; font-size: 13px; margin-bottom: 3px; }
  .pq-tag { color: #4b5563; font-family: system-ui, sans-serif; font-size: 11px; margin-left: 8px; flex: 1; }
  .pq-marks { font-weight: 700; font-family: system-ui, sans-serif; font-size: 12px; }
  .pq-text { font-size: 14px; }
  .pq-fig { text-align: center; margin: 8px 0; }
  .pq-fig img { max-width: 380px; max-height: 220px; border: 1px solid #d1d5db; padding: 4px; background: #fff; }
  .pms-item { margin-bottom: 10px; font-size: 13px; border-bottom: 1px dashed #e5e7eb; padding-bottom: 6px; page-break-inside: avoid; }
  .page-break { page-break-before: always; margin-top: 24px; }
  @media print { .no-print { display: none !important; } body { padding: 8px 14px; } }
</style>
</head>
<body>
  <div class="no-print">
    <span><strong>Print / Save as PDF Ready</strong> (${selected.length} Questions · ${totalMarks} Marks)</span>
    <button onclick="window.print()">&#128424; Print / Save as PDF</button>
  </div>
  <div class="paper-head">
    <h1>${escapeHtml(brand)}</h1>
    <p>${escapeHtml(sub)} · Total Questions: ${selected.length} · Total Marks: ${totalMarks}</p>
  </div>
  ${qRowsHtml}
  ${msRowsHtml}
</body>
</html>`);
    win.document.close();
    showToast?.(`Generated printable PDF sheet (${selected.length} questions · ${totalMarks}M)!`);
    close();
  });
}

// =========================================================================
// 3. LIVE CLASSROOM QUIZ / KAHOOT-STYLE BATTLE MODE (FIRESTORE + SOLO)
// =========================================================================
function extractPlayableMcqs(questions, chFilter = "") {
  const pool = [];
  for (const q of questions) {
    if (chFilter && String(q.chapter_no) !== String(chFilter)) continue;
    if (Number(q.marks) !== 1) continue;
    const raw = String(q.question_text || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    if (/Assertion\s*\(A\)/i.test(raw)) continue;
    const optRegex = /\(([A-Da-d])\)\s*([\s\S]*?)(?=\([A-Da-d]\)|$)/g;
    const opts = [];
    let firstIdx = raw.length;
    let m;
    while ((m = optRegex.exec(raw)) !== null) {
      if (m.index < firstIdx) firstIdx = m.index;
      opts.push({ key: m[1].toUpperCase(), text: m[2].trim().slice(0, 120) });
    }
    const ms = String(q.marking_scheme || "");
    const ansM = ms.match(/\(([A-Da-d])\)|\bOption\s+([A-Da-d])\b|^\s*([A-Da-d])[.)\s]/i);
    const ans = (ansM?.[1] || ansM?.[2] || ansM?.[3] || "").toUpperCase();
    if (opts.length === 4 && ans && firstIdx > 18) {
      pool.push({
        id: q.id,
        ch: q.chapter_no,
        year: q.year,
        stem: raw.slice(0, firstIdx).trim(),
        opts,
        ans
      });
    }
  }
  return pool;
}

export function openLiveBattleModal({ questions, user, escapeHtml, showToast }) {
  const { body, close } = createModalShell(
    "liveBattleModal",
    "&#9889; Live Classroom Quiz & Speed-Battle Arena",
    "Host a real-time 4-digit Room Code battle for your class, join a teacher room, or play Solo Speed-Battle"
  );

  let unsubRoom = null;
  let timerHandle = null;
  const cleanup = () => {
    if (unsubRoom) {
      unsubRoom();
      unsubRoom = null;
    }
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  };

  const origClose = close;
  body.closest(".pro-modal-backdrop")?.querySelector(".pro-modal-close")?.addEventListener("click", cleanup);

  const playerName = (user?.displayName || user?.email?.split("@")[0] || "Student").slice(0, 22);
  const playerId = user?.uid || `guest_${Math.floor(10000 + Math.random() * 90000)}`;
  const chList = [...new Map(questions.map((q) => [q.chapter_no, q.chapter_name])).entries()].sort((a, b) => a[0] - b[0]);

  const renderLobby = () => {
    cleanup();
    body.innerHTML = `
      <div class="battle-lobby-grid">
        <div class="battle-card-box">
          <span class="badge badge-purple">INSTANT PLAY · ZERO SETUP</span>
          <h4>&#127942; Solo Speed-Battle</h4>
          <p>10 timed CBSE MCQs with 20s countdown, streak multipliers (up to 2×), and speed bonus points.</p>
          <select id="soloChSel" class="pro-select" style="margin-bottom:10px;">
            <option value="">All 14 Chapters (Full Syllabus)</option>
            ${chList.map(([no, name]) => `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-primary" id="startSoloBattleBtn" style="width:100%;">Start 10Q Speed-Battle &rarr;</button>
        </div>

        <div class="battle-card-box">
          <span class="badge badge-teal">FIRESTORE REALTIME · CLASSROOM</span>
          <h4>&#128225; Join Live Room</h4>
          <p>Enter the 4-digit Room Code shared by your teacher to compete live on the classroom leaderboard.</p>
          <input type="text" id="joinCodeInput" class="pro-input" maxlength="6" placeholder="Enter 4-digit Room Code (e.g. 4829)" style="margin-bottom:8px;text-align:center;font-weight:800;letter-spacing:0.2em;" />
          <input type="text" id="joinNameInput" class="pro-input" value="${escapeHtml(playerName)}" placeholder="Your Display Name" style="margin-bottom:10px;" />
          <button type="button" class="btn btn-primary" id="joinRoomBtn" style="width:100%;">Join Classroom Battle &rarr;</button>
        </div>

        <div class="battle-card-box">
          <span class="badge badge-amber">TEACHER HOST MODE</span>
          <h4>&#127897; Host Live Quiz Room</h4>
          <p>Generate a 4-digit Room Code for your batch, project questions live, and track top scorers in real time.</p>
          <select id="hostChSel" class="pro-select" style="margin-bottom:10px;">
            <option value="">All 14 Chapters (10 MCQs)</option>
            ${chList.map(([no, name]) => `<option value="${no}">Ch ${no}: ${escapeHtml(name)}</option>`).join("")}
          </select>
          <button type="button" class="btn btn-secondary" id="hostRoomBtn" style="width:100%;">Create 4-Digit Room Code &rarr;</button>
        </div>
      </div>
    `;

    body.querySelector("#startSoloBattleBtn").addEventListener("click", () => {
      const ch = body.querySelector("#soloChSel").value;
      const pool = extractPlayableMcqs(questions, ch).sort(() => Math.random() - 0.5).slice(0, 10);
      if (pool.length < 3) {
        showToast?.("Not enough MCQs in that chapter; switching to Full Syllabus!");
        startSolo(extractPlayableMcqs(questions, "").sort(() => Math.random() - 0.5).slice(0, 10));
      } else {
        startSolo(pool);
      }
    });

    body.querySelector("#hostRoomBtn").addEventListener("click", async () => {
      const ctx = await getFirestoreContext();
      if (!ctx || !user || user.isOfflineGuest) {
        showToast?.("Sign in with Google first to host a live Firestore classroom room!");
        return;
      }
      const { db, fs } = ctx;
      const ch = body.querySelector("#hostChSel").value;
      let pool = extractPlayableMcqs(questions, ch).sort(() => Math.random() - 0.5).slice(0, 10);
      if (pool.length < 5) pool = extractPlayableMcqs(questions, "").sort(() => Math.random() - 0.5).slice(0, 10);
      const code = String(Math.floor(1000 + Math.random() * 9000));
      try {
        await fs.setDoc(fs.doc(db, "live_rooms", code), {
          code,
          hostUid: user.uid,
          hostName: playerName,
          status: "lobby",
          currentIdx: 0,
          questions: pool,
          players: {},
          createdAt: fs.serverTimestamp()
        });
        showToast?.(`Live Room ${code} created! Share code with students.`);
        renderHostRoom(code, ctx);
      } catch (err) {
        showToast?.("Firestore live_rooms rule not published yet — launching Solo Speed-Battle instead!");
        startSolo(pool);
      }
    });

    body.querySelector("#joinRoomBtn").addEventListener("click", async () => {
      const code = body.querySelector("#joinCodeInput").value.trim();
      const name = body.querySelector("#joinNameInput").value.trim() || playerName;
      if (!/^\d{4}$/.test(code)) {
        showToast?.("Please enter a valid 4-digit Room Code.");
        return;
      }
      const ctx = await getFirestoreContext();
      if (!ctx) {
        showToast?.("Live rooms require Firebase connection.");
        return;
      }
      const { db, fs } = ctx;
      try {
        const ref = fs.doc(db, "live_rooms", code);
        const snap = await fs.getDoc(ref);
        if (!snap.exists()) {
          showToast?.(`Room ${code} not found! Check the 4-digit code.`);
          return;
        }
        await fs.updateDoc(ref, {
          [`players.${playerId}`]: { name, score: 0, correct: 0, lastIdx: -1 }
        });
        renderPlayerRoom(code, name, ctx);
      } catch {
        showToast?.("Unable to join room — ensure you are signed in and live_rooms rule is active.");
      }
    });
  };

  // --- SOLO SPEED-BATTLE ENGINE ---
  const startSolo = (pool) => {
    let idx = 0;
    let score = 0;
    let streak = 0;
    let correct = 0;
    let timeLeft = 20;
    let locked = false;

    const renderQ = () => {
      cleanup();
      if (idx >= pool.length) {
        const acc = Math.round((correct / pool.length) * 100);
        body.innerHTML = `
          <div class="battle-finish-box">
            <div class="battle-trophy">&#127942;</div>
            <h3>Speed-Battle Complete!</h3>
            <div class="battle-score-big">${score.toLocaleString()} pts</div>
            <p>${correct} / ${pool.length} Correct (${acc}% Accuracy)</p>
            <div class="q-action-group" style="justify-content:center;margin-top:16px;">
              <button type="button" class="btn btn-primary" id="battleAgainBtn">Play Again</button>
              <button type="button" class="btn btn-secondary" id="battleLobbyBtn">Back to Arena</button>
            </div>
          </div>
        `;
        body.querySelector("#battleAgainBtn").addEventListener("click", () => startSolo(extractPlayableMcqs(questions, "").sort(() => Math.random() - 0.5).slice(0, 10)));
        body.querySelector("#battleLobbyBtn").addEventListener("click", renderLobby);
        return;
      }

      const q = pool[idx];
      timeLeft = 20;
      locked = false;

      body.innerHTML = `
        <div class="battle-hud">
          <span>Q ${idx + 1} / ${pool.length} · Ch ${q.ch} (${q.year})</span>
          <span class="battle-streak">&#128293; Streak: ${streak}</span>
          <span class="battle-pts">${score.toLocaleString()} pts</span>
        </div>
        <div class="battle-timer-track"><div class="battle-timer-bar" id="bTimerBar" style="width:100%;"></div></div>
        <div class="battle-stem">${escapeHtml(q.stem)}</div>
        <div class="battle-opts-grid">
          ${q.opts
            .map(
              (o, i) => `
            <button type="button" class="battle-opt bopt-${i}" data-bpick="${o.key}">
              <span class="bopt-key">${o.key}</span>
              <span>${escapeHtml(o.text)}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="battle-foot" id="bFootMsg">Answer fast for up to +1,000 speed bonus!</div>
      `;

      const bar = body.querySelector("#bTimerBar");
      timerHandle = setInterval(() => {
        timeLeft -= 0.2;
        if (bar) bar.style.width = `${Math.max(0, (timeLeft / 20) * 100)}%`;
        if (timeLeft <= 0) {
          clearInterval(timerHandle);
          handlePick("");
        }
      }, 200);

      const handlePick = (pick) => {
        if (locked) return;
        locked = true;
        clearInterval(timerHandle);
        const isRight = pick === q.ans;
        if (isRight) {
          correct++;
          streak++;
          const mult = streak >= 4 ? 2 : streak >= 2 ? 1.5 : 1;
          const pts = Math.round((500 + Math.max(0, timeLeft) * 25) * mult);
          score += pts;
          body.querySelector("#bFootMsg").innerHTML = `<strong style="color:#10b981;">&#10003; Spot On! +${pts} pts (${mult}× streak)</strong>`;
        } else {
          streak = 0;
          body.querySelector("#bFootMsg").innerHTML = `<strong style="color:#ef4444;">&#10007; Correct Option: (${q.ans})</strong>`;
        }
        body.querySelectorAll("[data-bpick]").forEach((b) => {
          const k = b.getAttribute("data-bpick");
          b.disabled = true;
          if (k === q.ans) b.classList.add("is-right");
          else if (k === pick) b.classList.add("is-wrong");
        });
        setTimeout(() => {
          idx++;
          renderQ();
        }, 1250);
      };

      body.querySelectorAll("[data-bpick]").forEach((b) => {
        b.addEventListener("click", () => handlePick(b.getAttribute("data-bpick")));
      });
    };
    renderQ();
  };

  // --- HOST LIVE ROOM VIEW ---
  const renderHostRoom = (code, ctx) => {
    cleanup();
    const { db, fs } = ctx;
    const ref = fs.doc(db, "live_rooms", code);
    unsubRoom = fs.onSnapshot(ref, (snap) => {
      const data = snap.data();
      if (!data) return;
      const players = Object.values(data.players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
      const q = data.questions?.[data.currentIdx];

      body.innerHTML = `
        <div class="battle-room-banner">
          <div>
            <span class="badge badge-amber">LIVE CLASSROOM ROOM</span>
            <div class="battle-code-big">${code}</div>
          </div>
          <div class="q-action-group">
            <button type="button" class="btn btn-secondary btn-sm" id="copyRoomCodeBtn">Copy Code</button>
            ${
              data.status === "lobby"
                ? `<button type="button" class="btn btn-primary btn-sm" id="hostStartBtn">&#9654; Start Quiz (${players.length} joined)</button>`
                : data.currentIdx + 1 < (data.questions?.length || 0)
                ? `<button type="button" class="btn btn-primary btn-sm" id="hostNextBtn">Next Question &rarr;</button>`
                : `<button type="button" class="btn btn-primary btn-sm" id="hostEndBtn">Finish &amp; Show Podium</button>`
            }
          </div>
        </div>
        ${
          data.status === "live" && q
            ? `<div class="battle-stem" style="margin:12px 0;"><strong>Q${data.currentIdx + 1}:</strong> ${escapeHtml(q.stem)}</div>`
            : data.status === "ended"
            ? `<div class="deriv-result ok">&#127942; Classroom Battle Finished! Final Podium Below.</div>`
            : `<p style="color:var(--muted);">Ask students to open Live Battle &rarr; Join Live Room and enter <strong>${code}</strong>.</p>`
        }
        <h4 style="margin:12px 0 6px;">Live Leaderboard (${players.length} Players)</h4>
        <div class="battle-lb-list">
          ${
            players.length
              ? players
                  .slice(0, 10)
                  .map(
                    (p, i) => `
                  <div class="battle-lb-row">
                    <span><strong>#${i + 1}</strong> ${escapeHtml(p.name)}</span>
                    <strong>${(p.score || 0).toLocaleString()} pts (${p.correct || 0} &#10003;)</strong>
                  </div>`
                  )
                  .join("")
              : `<div class="deriv-empty">Waiting for students to join room ${code}...</div>`
          }
        </div>
      `;

      body.querySelector("#copyRoomCodeBtn")?.addEventListener("click", () => {
        navigator.clipboard?.writeText(code);
        showToast?.(`Copied Room Code ${code}!`);
      });
      body.querySelector("#hostStartBtn")?.addEventListener("click", () => fs.updateDoc(ref, { status: "live", currentIdx: 0 }));
      body.querySelector("#hostNextBtn")?.addEventListener("click", () => fs.updateDoc(ref, { currentIdx: data.currentIdx + 1 }));
      body.querySelector("#hostEndBtn")?.addEventListener("click", () => fs.updateDoc(ref, { status: "ended" }));
    });
  };

  // --- STUDENT LIVE ROOM VIEW ---
  const renderPlayerRoom = (code, name, ctx) => {
    cleanup();
    const { db, fs } = ctx;
    const ref = fs.doc(db, "live_rooms", code);
    let answeredIdx = -1;
    unsubRoom = fs.onSnapshot(ref, (snap) => {
      const data = snap.data();
      if (!data) return;
      const players = Object.values(data.players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
      const me = data.players?.[playerId] || { score: 0, correct: 0 };

      if (data.status === "lobby") {
        body.innerHTML = `<div class="battle-finish-box"><h3>Joined Room ${code}!</h3><p>Welcome, <strong>${escapeHtml(name)}</strong>. Waiting for your teacher to start the quiz... (${players.length} players ready)</p></div>`;
        return;
      }
      if (data.status === "ended") {
        const myRank = players.findIndex((p) => p.name === name) + 1;
        body.innerHTML = `
          <div class="battle-finish-box">
            <div class="battle-trophy">&#127942;</div>
            <h3>Final Rank: #${myRank || 1}</h3>
            <div class="battle-score-big">${(me.score || 0).toLocaleString()} pts</div>
            <p>${me.correct || 0} / ${data.questions?.length || 10} Correct</p>
            <button type="button" class="btn btn-primary" id="playerDoneBtn">Done</button>
          </div>`;
        body.querySelector("#playerDoneBtn")?.addEventListener("click", () => {
          cleanup();
          origClose();
        });
        return;
      }

      const q = data.questions?.[data.currentIdx];
      if (!q) return;
      const already = answeredIdx === data.currentIdx;
      body.innerHTML = `
        <div class="battle-hud">
          <span>Room ${code} · Q ${data.currentIdx + 1}/${data.questions.length}</span>
          <span class="battle-pts">${(me.score || 0).toLocaleString()} pts</span>
        </div>
        <div class="battle-stem">${escapeHtml(q.stem)}</div>
        <div class="battle-opts-grid">
          ${q.opts
            .map(
              (o, i) => `
            <button type="button" class="battle-opt bopt-${i}" data-livepick="${o.key}" ${already ? "disabled" : ""}>
              <span class="bopt-key">${o.key}</span>
              <span>${escapeHtml(o.text)}</span>
            </button>`
            )
            .join("")}
        </div>
        <div class="battle-foot">${already ? "Answer locked! Waiting for teacher to advance..." : "Tap your answer fast!"}</div>
      `;

      body.querySelectorAll("[data-livepick]").forEach((btn) => {
        btn.addEventListener("click", async () => {
          if (answeredIdx === data.currentIdx) return;
          answeredIdx = data.currentIdx;
          const pick = btn.getAttribute("data-livepick");
          const isRight = pick === q.ans;
          const nextScore = (me.score || 0) + (isRight ? 800 : 0);
          const nextCorrect = (me.correct || 0) + (isRight ? 1 : 0);
          await fs.updateDoc(ref, {
            [`players.${playerId}`]: { name, score: nextScore, correct: nextCorrect, lastIdx: data.currentIdx }
          });
          showToast?.(isRight ? "+800 pts! Correct!" : `Correct answer was (${q.ans})`);
        });
      });
    });
  };

  renderLobby();
}

// =========================================================================
// 4. WHATSAPP / PARENT WEEKLY PROGRESS CARD (CANVAS PNG + WHATSAPP SHARE)
// =========================================================================
export function openProgressCardModal({ user, questions, records, summary, escapeHtml, showToast }) {
  const { body } = createModalShell(
    "progressCardModal",
    "&#128242; Weekly Progress Card (WhatsApp & Parent Share)",
    "Download a high-resolution progress report card or share directly on WhatsApp in one tap"
  );

  const studentName = (user?.displayName || user?.email?.split("@")[0] || "CBSE Physics Scholar").trim();
  const total = questions.length || 1150;
  const { solvedCount = 0, dueCount = 0, mcqAttempted = 0, mcqCorrect = 0, streakDays = 1, predictedScore = 0 } = summary || {};
  const masteryPct = Math.round((solvedCount / total) * 100);
  const mcqAcc = mcqAttempted ? `${Math.round((mcqCorrect / mcqAttempted) * 100)}%` : "—";

  // Find strongest & priority focus chapter
  const chStats = [];
  for (let ch = 1; ch <= 14; ch++) {
    const cQs = questions.filter((q) => Number(q.chapter_no) === ch);
    const cSol = cQs.filter((q) => records[q.id]?.status === "solved").length;
    chStats.push({
      no: ch,
      name: (cQs[0]?.chapter_name || `Chapter ${ch}`).slice(0, 26),
      pct: cQs.length ? Math.round((cSol / cQs.length) * 100) : 0
    });
  }
  const strongest = [...chStats].sort((a, b) => b.pct - a.pct)[0];
  const focus = [...chStats].sort((a, b) => a.pct - b.pct)[0];
  const rankTier =
    predictedScore >= 63 ? "Board Topper 95%+" : predictedScore >= 52 ? "Distinction Track" : predictedScore >= 35 ? "Board Ready" : "Quantum Initiate";
  const dateStr = new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  body.innerHTML = `
    <div class="pcard-preview-wrap">
      <canvas id="weeklyProgressCanvas" width="900" height="1060" class="pcard-canvas"></canvas>
    </div>
    <div class="pro-modal-foot">
      <button type="button" class="btn btn-secondary" id="pcardDownloadBtn">&#11015; Download PNG Card</button>
      <button type="button" class="btn btn-primary" id="pcardWaBtn" style="background:#16a34a;border-color:#16a34a;">&#128172; Share on WhatsApp</button>
    </div>
  `;

  const canvas = body.querySelector("#weeklyProgressCanvas");
  const ctx = canvas.getContext("2d");

  // Draw futuristic dark cosmic card
  const bg = ctx.createLinearGradient(0, 0, 900, 1060);
  bg.addColorStop(0, "#0b1120");
  bg.addColorStop(0.5, "#111c3a");
  bg.addColorStop(1, "#1e1b4b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 900, 1060);

  // Subtle glow orbs
  const orb1 = ctx.createRadialGradient(140, 140, 10, 140, 140, 280);
  orb1.addColorStop(0, "rgba(56,189,248,0.28)");
  orb1.addColorStop(1, "rgba(56,189,248,0)");
  ctx.fillStyle = orb1;
  ctx.fillRect(0, 0, 900, 1060);

  const orb2 = ctx.createRadialGradient(780, 920, 10, 780, 920, 300);
  orb2.addColorStop(0, "rgba(139,92,246,0.32)");
  orb2.addColorStop(1, "rgba(139,92,246,0)");
  ctx.fillStyle = orb2;
  ctx.fillRect(0, 0, 900, 1060);

  // Outer card frame
  ctx.strokeStyle = "rgba(148,163,184,0.28)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(36, 36, 828, 988, 32);
  ctx.stroke();

  // Top Pill
  ctx.fillStyle = "rgba(56,189,248,0.18)";
  ctx.beginPath();
  ctx.roundRect(70, 72, 460, 42, 21);
  ctx.fill();
  ctx.fillStyle = "#7dd3fc";
  ctx.font = "bold 18px system-ui, sans-serif";
  ctx.fillText("CBSE CLASS XII PHYSICS (042) · WEEKLY REPORT", 94, 99);

  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 18px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(dateStr, 830, 99);
  ctx.textAlign = "left";

  // Student Name & Rank
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 44px system-ui, sans-serif";
  ctx.fillText(studentName.slice(0, 24), 70, 178);

  ctx.fillStyle = "#34d399";
  ctx.font = "700 22px system-ui, sans-serif";
  ctx.fillText(`Rank Tier: ${rankTier}`, 70, 218);

  // Predicted Board Score Centerpiece Box
  ctx.fillStyle = "rgba(15,23,42,0.68)";
  ctx.beginPath();
  ctx.roundRect(70, 254, 760, 210, 24);
  ctx.fill();
  ctx.strokeStyle = "rgba(56,189,248,0.4)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Mastery Ring inside centerpiece
  const cx = 205;
  const cy = 359;
  const rad = 72;
  ctx.strokeStyle = "rgba(148,163,184,0.22)";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, cy, rad, 0, Math.PI * 2);
  ctx.stroke();

  const ringGrad = ctx.createLinearGradient(cx - rad, cy, cx + rad, cy);
  ringGrad.addColorStop(0, "#38bdf8");
  ringGrad.addColorStop(1, "#34d399");
  ctx.strokeStyle = ringGrad;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.arc(cx, cy, rad, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * Math.max(0.03, predictedScore / 70)));
  ctx.stroke();

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 38px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText(`${predictedScore}`, cx, cy + 6);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 16px system-ui, sans-serif";
  ctx.fillText("OUT OF 70", cx, cy + 32);
  ctx.textAlign = "left";

  ctx.fillStyle = "#7dd3fc";
  ctx.font = "700 18px system-ui, sans-serif";
  ctx.fillText("PREDICTED CBSE BOARD SCORE", 325, 314);
  ctx.fillStyle = "#ffffff";
  ctx.font = "800 48px system-ui, sans-serif";
  ctx.fillText(`${predictedScore} / 70`, 325, 372);
  ctx.fillStyle = "#cbd5e1";
  ctx.font = "500 20px system-ui, sans-serif";
  ctx.fillText(`Syllabus Mastery: ${masteryPct}% (${solvedCount}/${total} PYQs)`, 325, 418);

  // 4 KPI Tiles
  const kpis = [
    { lbl: "SOLVED PYQS", val: `${solvedCount} / ${total}`, col: "#34d399" },
    { lbl: "MCQ ACCURACY", val: mcqAcc, col: "#38bdf8" },
    { lbl: "STUDY STREAK", val: `${streakDays} Day${streakDays === 1 ? "" : "s"}`, col: "#fbbf24" },
    { lbl: "DUE REVIEWS", val: String(dueCount), col: "#c084fc" }
  ];
  kpis.forEach((k, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const x = 70 + col * 392;
    const y = 494 + row * 140;
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.beginPath();
    ctx.roundRect(x, y, 368, 120, 20);
    ctx.fill();
    ctx.fillStyle = k.col;
    ctx.fillRect(x + 22, y + 22, 6, 76);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "700 16px system-ui, sans-serif";
    ctx.fillText(k.lbl, x + 44, y + 48);
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 34px system-ui, sans-serif";
    ctx.fillText(k.val, x + 44, y + 92);
  });

  // Strongest & Priority Focus
  ctx.fillStyle = "rgba(16,185,129,0.12)";
  ctx.beginPath();
  ctx.roundRect(70, 788, 760, 72, 16);
  ctx.fill();
  ctx.fillStyle = "#34d399";
  ctx.font = "700 18px system-ui, sans-serif";
  ctx.fillText(`STRONGEST CHAPTER:  Ch ${strongest.no} · ${strongest.name} (${strongest.pct}%)`, 94, 831);

  ctx.fillStyle = "rgba(245,158,11,0.14)";
  ctx.beginPath();
  ctx.roundRect(70, 876, 760, 72, 16);
  ctx.fill();
  ctx.fillStyle = "#fbbf24";
  ctx.font = "700 18px system-ui, sans-serif";
  ctx.fillText(`NEXT FOCUS TARGET:  Ch ${focus.no} · ${focus.name} (${focus.pct}%)`, 94, 919);

  // Footer
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 17px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Physics Tuition by Subhajit · CBSE Class XII Physics (042) PYQ Portal", 450, 992);

  body.querySelector("#pcardDownloadBtn").addEventListener("click", () => {
    const a = document.createElement("a");
    a.href = canvas.toDataURL("image/png");
    a.download = `CBSE_Physics_Progress_${studentName.replace(/\s+/g, "_")}.png`;
    a.click();
    showToast?.("Weekly Progress Card PNG downloaded!");
  });

  body.querySelector("#pcardWaBtn").addEventListener("click", () => {
    const msg =
      `*CBSE Class XII Physics (042) — Weekly Progress Report*\n` +
      `Student: *${studentName}* (${dateStr})\n` +
      `• Predicted Board Score: *${predictedScore} / 70* (${rankTier})\n` +
      `• Solved PYQs: *${solvedCount} / ${total}* (${masteryPct}%)\n` +
      `• MCQ Accuracy: *${mcqAcc}* | Study Streak: *${streakDays} Day(s)*\n` +
      `• Strongest: Ch ${strongest.no} (${strongest.pct}%) | Focus Next: Ch ${focus.no} (${focus.pct}%)\n` +
      `_Powered by Physics Tuition by Subhajit · CBSE PYQ Portal_`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  });
}
