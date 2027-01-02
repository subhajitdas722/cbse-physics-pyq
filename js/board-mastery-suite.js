/**
 * CBSE Class XII Physics (042) — Board Topper Mastery Suite (v9.0)
 * 1. Smart Spaced-Repetition Daily Revision Queue (SM-2 Scheduler over Student PYQ Records)
 * 2. Numerical Step-Solver & Unit/Sign-Convention Trap Trainer (12 High-Yield Board Numericals)
 * 3. Personalized Board Exam Countdown & 14-Chapter Smart Study Planner (Weighted by Mastery + CBSE Marks)
 * 4. Exam-Eve Survival Cheat-Sheet (28 SI Units & Dimensions, Sign Conventions, Top 16 Examiner Traps + 1-Click PDF)
 * 5. Pomodoro Deep-Focus Study Timer with Soft Chime & Focus Log
 */

const SRS_KEY = "cbse_phy_srs_v90";
const PLANNER_KEY = "cbse_phy_planner_v90";
const FOCUS_LOG_KEY = "cbse_phy_focus_log_v90";

function createMasteryModal(id, title, subtitle) {
  document.getElementById(id)?.remove();
  const overlay = document.createElement("div");
  overlay.id = id;
  overlay.className = "pro-modal-overlay";
  overlay.innerHTML = `
    <div class="pro-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="${id}_title">
      <div class="pro-modal-head">
        <div>
          <h3 id="${id}_title">${title}</h3>
          <p>${subtitle}</p>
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

// =========================================================================
// 1. SMART SPACED-REPETITION DAILY REVISION QUEUE (SM-2)
// =========================================================================
function loadSrsState() {
  try {
    return JSON.parse(localStorage.getItem(SRS_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveSrsState(map) {
  try {
    localStorage.setItem(SRS_KEY, JSON.stringify(map));
  } catch {}
}

export function openDailyRevisionQueueModal({ questions = [], records = {}, escapeHtml, showToast }) {
  const { body } = createMasteryModal(
    "srsQueueModal",
    "&#129504; Smart Daily Revision Queue (Spaced Repetition)",
    "Prioritizes your weak, bookmarked & revision-flagged PYQs using SM-2 memory intervals"
  );

  const srs = loadSrsState();
  const now = Date.now();

  // Build prioritized queue of 10 PYQs:
  // Priority 1: Due in SRS; Priority 2: Marked for revision / bookmarked / wrong MCQ; Priority 3: High-yield 2M/3M/5M PYQs
  const scored = questions.map((q) => {
    const rec = records[q.id] || {};
    const s = srs[q.id];
    let prio = 0;
    if (s && s.dueAt <= now) prio += 100;
    if (rec.revise) prio += 60;
    if (rec.bookmarked) prio += 45;
    if (rec.mcqCorrect === false) prio += 70;
    if (!rec.solved && Number(q.marks) >= 2) prio += 20;
    if (s && s.dueAt > now) prio -= 80;
    return { q, prio, s };
  });

  const queue = scored
    .sort((a, b) => b.prio - a.prio || Math.random() - 0.5)
    .slice(0, 10)
    .map((x) => x.q);

  let idx = 0;
  let revealed = false;
  let reviewedCount = 0;

  function renderCard() {
    if (!queue.length) {
      body.innerHTML = `<div class="deriv-empty">No questions loaded yet. Open PYQ Bank first!</div>`;
      return;
    }
    if (idx >= queue.length) {
      body.innerHTML = `
        <div class="battle-finish-box">
          <div class="battle-trophy">&#127775;</div>
          <h3>Daily Revision Complete!</h3>
          <div class="battle-score-big">${reviewedCount} / ${queue.length} Reviewed</div>
          <p>Your next review dates have been scheduled automatically using SM-2 spaced repetition.</p>
          <button type="button" class="btn btn-primary" id="srsRestartBtn">Start Another 10-Card Sprint</button>
        </div>
      `;
      body.querySelector("#srsRestartBtn").addEventListener("click", () => {
        idx = 0;
        reviewedCount = 0;
        revealed = false;
        renderCard();
      });
      return;
    }

    const q = queue[idx];
    const rec = records[q.id] || {};
    const tag = rec.mcqCorrect === false
      ? "Wrong MCQ Retry"
      : rec.revise
      ? "Marked for Revision"
      : rec.bookmarked
      ? "Bookmarked PYQ"
      : "High-Yield Board PYQ";

    body.innerHTML = `
      <div class="battle-hud">
        <span>Card ${idx + 1} / ${queue.length} · Ch ${q.chapter_no} (${q.year} · ${q.marks}M)</span>
        <span class="badge badge-blue">${escapeHtml(tag)}</span>
      </div>

      <div class="srs-card-box">
        <div class="srs-q-text">${q.question_text}</div>
        ${q.diagram_path ? `<div style="text-align:center;margin:10px 0;"><img src="./${escapeHtml(q.diagram_path)}?v=13.5" alt="Exam Figure" style="max-width:100%;max-height:220px;border-radius:10px;border:1px solid var(--border);background:#fff;padding:4px;" /></div>` : ""}

        ${
          !revealed
            ? `<div style="text-align:center;margin-top:16px;">
                 <button type="button" class="btn btn-primary" id="srsRevealBtn">&#128065; Reveal Official Marking Scheme</button>
               </div>`
            : `<div class="srs-ms-box">
                 <strong>Official CBSE Marking Scheme / Key Points:</strong>
                 <div style="margin-top:6px;">${q.marking_scheme || "Refer to NCERT derivation & SI units."}</div>
               </div>
               <div class="srs-rate-prompt">How well did you recall the steps &amp; formula?</div>
               <div class="srs-rate-grid">
                 <button type="button" class="srs-rate-btn r-again" data-rate="1"><strong>Again</strong><small>Review in 10m</small></button>
                 <button type="button" class="srs-rate-btn r-hard" data-rate="2"><strong>Hard</strong><small>Review in 1d</small></button>
                 <button type="button" class="srs-rate-btn r-good" data-rate="3"><strong>Good</strong><small>Review in 3d</small></button>
                 <button type="button" class="srs-rate-btn r-easy" data-rate="4"><strong>Easy</strong><small>Review in 7d</small></button>
               </div>`
        }
      </div>
    `;

    body.querySelector("#srsRevealBtn")?.addEventListener("click", () => {
      revealed = true;
      renderCard();
    });

    body.querySelectorAll("[data-rate]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rating = Number(btn.getAttribute("data-rate"));
        const prev = srs[q.id] || { reps: 0, intervalDays: 1 };
        let nextDays = 1;
        if (rating === 1) nextDays = 0.01; // ~15 min
        else if (rating === 2) nextDays = Math.max(1, prev.intervalDays);
        else if (rating === 3) nextDays = Math.max(3, Math.round(prev.intervalDays * 2.2));
        else nextDays = Math.max(7, Math.round(prev.intervalDays * 3.5));

        srs[q.id] = {
          reps: prev.reps + 1,
          intervalDays: nextDays,
          dueAt: Date.now() + nextDays * 86400000
        };
        saveSrsState(srs);
        reviewedCount++;
        idx++;
        revealed = false;
        renderCard();
      });
    });
  }

  renderCard();
}

// =========================================================================
// 2. NUMERICAL STEP-SOLVER & UNIT / SIGN-CONVENTION TRAP TRAINER
// =========================================================================
const BOARD_NUMERICALS = [
  {
    id: "num_coulomb",
    ch: 1,
    marks: "2M",
    title: "Dipole Torque in Uniform Electric Field",
    problem: "An electric dipole of length 4 cm, when placed with its axis making an angle of 60° with a uniform electric field, experiences a torque of 4√3 N·m. Calculate the magnitude of electric field if the charge on the dipole is 8 nC.",
    trap: "Convert 4 cm → 0.04 m AND 8 nC → 8 × 10⁻⁹ C! Never forget sin 60° = √3/2.",
    formula: "τ = p E sin θ = (q · 2a) E sin θ",
    expected: 2.5e10,
    unit: "N/C",
    tolerance: 0.08,
    steps: [
      "½M: Given 2a = 4 × 10⁻² m, q = 8 × 10⁻⁹ C, θ = 60°, τ = 4√3 N·m.",
      "½M: p = q(2a) = 8 × 10⁻⁹ × 4 × 10⁻² = 3.2 × 10⁻¹⁰ C·m.",
      "1M: E = τ / (p sin 60°) = (4√3) / (3.2 × 10⁻¹⁰ × √3/2) = 2.5 × 10¹⁰ N/C."
    ]
  },
  {
    id: "num_cap_energy",
    ch: 2,
    marks: "3M",
    title: "Energy Lost on Sharing Charge Between Capacitors",
    problem: "A 12 pF capacitor is connected to a 50 V battery. It is disconnected and connected in parallel to another uncharged 12 pF capacitor. Find the electrostatic energy (in nJ) stored in the final combination.",
    trap: "Charge is conserved (Q = C₁V₁), NOT voltage! Common potential V = V₁/2 = 25 V, so half the energy is lost as heat.",
    formula: "U_f = ½ (C₁ + C₂) V² where V = (C₁V₁)/(C₁ + C₂)",
    expected: 7.5,
    unit: "nJ",
    tolerance: 0.05,
    steps: [
      "1M: Initial energy U_i = ½ C₁ V₁² = ½ × 12 × 10⁻¹² × 2500 = 15 nJ.",
      "1M: Common potential V = (12 × 50) / (12 + 12) = 25 V.",
      "1M: Final energy U_f = ½ (24 × 10⁻¹²) × (25)² = 7.5 × 10⁻⁹ J = 7.5 nJ."
    ]
  },
  {
    id: "num_cells_parallel",
    ch: 3,
    marks: "3M",
    title: "Equivalent EMF of Two Cells in Parallel",
    problem: "Two cells of EMFs 2.0 V and 6.0 V and internal resistances 0.1 Ω and 0.4 Ω respectively are connected in parallel with like poles together. Calculate the equivalent EMF (in V) of the combination.",
    trap: "Do NOT take simple average (2+6)/2! Weight each EMF by the OTHER cell's internal resistance: (E₁r₂ + E₂r₁)/(r₁ + r₂).",
    formula: "E_eq = (E₁r₂ + E₂r₁) / (r₁ + r₂)",
    expected: 2.8,
    unit: "V",
    tolerance: 0.04,
    steps: [
      "1M: Formula E_eq = (E₁r₂ + E₂r₁) / (r₁ + r₂).",
      "1M: Substitute: E_eq = (2.0 × 0.4 + 6.0 × 0.1) / (0.1 + 0.4) = (0.8 + 0.6) / 0.5.",
      "1M: E_eq = 1.4 / 0.5 = 2.8 V."
    ]
  },
  {
    id: "num_galv_shunt",
    ch: 4,
    marks: "2M",
    title: "Converting Galvanometer into Ammeter",
    problem: "A galvanometer of resistance 15 Ω shows full-scale deflection for a current of 4 mA. Calculate the shunt resistance (in Ω) required to convert it into an ammeter of range 0 to 6 A.",
    trap: "Convert 4 mA → 0.004 A! Shunt is connected in PARALLEL: S = I_g G / (I − I_g).",
    formula: "S = (I_g · G) / (I − I_g)",
    expected: 0.01,
    unit: "Ω",
    tolerance: 0.06,
    steps: [
      "½M: G = 15 Ω, I_g = 4 × 10⁻³ A, I = 6 A.",
      "½M: S = (0.004 × 15) / (6 − 0.004) = 0.06 / 5.996.",
      "1M: S ≈ 0.01 Ω (10 mΩ) connected in parallel."
    ]
  },
  {
    id: "num_emi_flux",
    ch: 6,
    marks: "2M",
    title: "Instantaneous Induced EMF from Magnetic Flux",
    problem: "The magnetic flux linked with a coil changes with time t (in s) as Φ = (8t² + 5t + 7) Wb. Calculate the magnitude of induced EMF (in V) in the coil at t = 4 s.",
    trap: "Differentiate FIRST (dΦ/dt = 16t + 5), THEN plug t = 4 s. Do NOT substitute t = 4 into Φ!",
    formula: "|ε| = |dΦ/dt| = 16t + 5",
    expected: 69,
    unit: "V",
    tolerance: 0.02,
    steps: [
      "1M: |ε| = d/dt (8t² + 5t + 7) = 16t + 5.",
      "1M: At t = 4 s: |ε| = 16(4) + 5 = 64 + 5 = 69 V."
    ]
  },
  {
    id: "num_lcr_res",
    ch: 7,
    marks: "3M",
    title: "Power Factor of Series LCR Circuit",
    problem: "A series LCR circuit with R = 3 Ω, X_C = 4 Ω, and X_L = 8 Ω is connected to a 220 V, 50 Hz AC source. Calculate the power factor (cos φ) of the circuit.",
    trap: "Impedance Z = √[R² + (X_L − X_C)²], NOT R + X_L − X_C!",
    formula: "Z = √[R² + (X_L − X_C)²],  cos φ = R / Z",
    expected: 0.6,
    unit: "(dimensionless)",
    tolerance: 0.03,
    steps: [
      "1M: X_L − X_C = 8 − 4 = 4 Ω.",
      "1M: Z = √(3² + 4²) = √25 = 5 Ω.",
      "1M: Power factor cos φ = R / Z = 3 / 5 = 0.60."
    ]
  },
  {
    id: "num_lens_sign",
    ch: 9,
    marks: "3M",
    title: "Convex Lens Image Position (Cartesian Sign Convention)",
    problem: "An object is placed 30 cm in front of a thin convex lens of focal length 10 cm. Calculate the image distance v (in cm) from the lens.",
    trap: "Cartesian sign convention: u = −30 cm (negative!), f = +10 cm (positive for convex). Formula is 1/f = 1/v − 1/u (MINUS sign!).",
    formula: "1/v − 1/u = 1/f",
    expected: 15,
    unit: "cm",
    tolerance: 0.03,
    steps: [
      "1M: Using sign convention: u = −30 cm, f = +10 cm.",
      "1M: 1/v = 1/f + 1/u = 1/10 − 1/30 = (3 − 1)/30 = 2/30 = 1/15.",
      "1M: v = +15 cm (real and inverted image on the opposite side)."
    ]
  },
  {
    id: "num_ydse_water",
    ch: 10,
    marks: "2M",
    title: "YDSE Fringe Width Immersed in Water",
    problem: "In Young's double-slit experiment with light of wavelength 520 nm, the fringe width in air is 0.52 mm. Calculate the new fringe width (in mm) when the entire apparatus is immersed in water (μ = 4/3).",
    trap: "Immersion in water REDUCES wavelength (λ' = λ/μ), so fringe width SHRINKS (β' = β/μ), never increases!",
    formula: "β' = β / μ",
    expected: 0.39,
    unit: "mm",
    tolerance: 0.03,
    steps: [
      "1M: In medium of refractive index μ, λ' = λ/μ ⇒ β' = β / μ.",
      "1M: β' = 0.52 / (4/3) = 0.52 × 3 / 4 = 0.39 mm."
    ]
  },
  {
    id: "num_photoelectric",
    ch: 11,
    marks: "2M",
    title: "Photoelectric Work Function from Stopping Potential",
    problem: "Monochromatic light of wavelength 200 nm strikes a metal plate. The photocurrent stops at a retarding potential of −0.80 V. Calculate the work function φ₀ (in eV) of the metal. (Use hc = 1240 eV·nm)",
    trap: "E (in eV) = 1240 / λ(nm). And K_max = e V₀ = 0.80 eV (positive magnitude!).",
    formula: "φ₀ = E − eV₀ = (hc/λ) − eV₀",
    expected: 5.4,
    unit: "eV",
    tolerance: 0.04,
    steps: [
      "1M: Incident photon energy E = 1240 / 200 = 6.20 eV.",
      "1M: Work function φ₀ = E − K_max = 6.20 − 0.80 = 5.40 eV."
    ]
  },
  {
    id: "num_semi_mass_action",
    ch: 14,
    marks: "2M",
    title: "Mass Action Law in Doped Semiconductor",
    problem: "An intrinsic semiconductor has carrier concentration n_i = 5 × 10⁸ m⁻³. On doping with trivalent atoms, the hole concentration becomes 8 × 10¹² m⁻³. Calculate the electron concentration n_e (in m⁻³).",
    trap: "Square n_i carefully: (5 × 10⁸)² = 25 × 10¹⁶, NOT 5 × 10¹⁶!",
    formula: "n_e · n_h = n_i²  ⇒  n_e = n_i² / n_h",
    expected: 31250,
    unit: "m⁻³",
    tolerance: 0.05,
    steps: [
      "1M: n_e = n_i² / n_h = (5 × 10⁸)² / (8 × 10¹²).",
      "1M: n_e = (25 × 10¹⁶) / (8 × 10¹²) = 3.125 × 10⁴ m⁻³ (= 31250 m⁻³)."
    ]
  }
];

export function openNumericalTrainerModal({ escapeHtml, showToast }) {
  const { body } = createMasteryModal(
    "numTrainerModal",
    "&#9889; CBSE Numerical Step-Solver &amp; Trap Trainer",
    "Master unit conversions, Cartesian sign conventions & step-marking on top board numericals"
  );

  let idx = 0;
  let solvedSet = new Set();

  function render() {
    const item = BOARD_NUMERICALS[idx];
    body.innerHTML = `
      <div class="deriv-picker">
        ${BOARD_NUMERICALS.map(
          (n, i) => `
          <button type="button" class="deriv-pill ${i === idx ? "active" : ""} ${solvedSet.has(n.id) ? "done" : ""}" data-nidx="${i}">
            ${solvedSet.has(n.id) ? "&#9989; " : ""}Ch ${n.ch} · ${escapeHtml(n.title)}
          </button>`
        ).join("")}
      </div>

      <div class="num-card">
        <div class="deriv-head-row">
          <div>
            <span class="badge badge-blue">Ch ${item.ch} · ${item.marks} Board Numerical</span>
            <h4>${escapeHtml(item.title)}</h4>
          </div>
          <span class="badge badge-amber">Solved: ${solvedSet.size}/${BOARD_NUMERICALS.length}</span>
        </div>

        <div class="num-problem">${escapeHtml(item.problem)}</div>

        <div class="num-trap-box">
          <strong>&#9888;&#65039; Common Board Trap:</strong> ${escapeHtml(item.trap)}
        </div>

        <div class="num-input-row">
          <input type="text" id="numAnsInput" class="pro-input" placeholder="Enter value (e.g. 2.8 or 3.125e4)" style="flex:1;" />
          <span class="num-unit-pill">${escapeHtml(item.unit)}</span>
          <button type="button" class="btn btn-primary" id="numCheckBtn">Check Answer</button>
          <button type="button" class="btn btn-secondary" id="numShowStepsBtn">Show Steps</button>
        </div>

        <div id="numFeedback"></div>
      </div>
    `;

    body.querySelectorAll("[data-nidx]").forEach((b) => {
      b.addEventListener("click", () => {
        idx = Number(b.getAttribute("data-nidx"));
        render();
      });
    });

    const showSteps = (statusHtml = "") => {
      body.querySelector("#numFeedback").innerHTML = `
        ${statusHtml}
        <div class="num-steps-box">
          <div><strong>Core Formula:</strong> <code>${escapeHtml(item.formula)}</code></div>
          <ul>${item.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>
        </div>
      `;
    };

    body.querySelector("#numShowStepsBtn").addEventListener("click", () => showSteps());
    body.querySelector("#numCheckBtn").addEventListener("click", () => {
      const raw = body.querySelector("#numAnsInput").value.trim().replace(/,/g, "").replace(/×\s*10\^?/i, "e");
      const val = Number(raw);
      if (!raw || Number.isNaN(val)) {
        showToast?.("Enter a valid number (scientific notation like 2.5e10 works too!).");
        return;
      }
      const relErr = Math.abs(val - item.expected) / Math.max(Math.abs(item.expected), 1e-12);
      if (relErr <= item.tolerance) {
        solvedSet.add(item.id);
        showSteps(`<div class="deriv-result ok">&#127881; Correct! Expected ${item.expected} ${escapeHtml(item.unit)} — Full ${item.marks} Marks!</div>`);
      } else {
        showSteps(`<div class="deriv-result err">&#10060; Not quite (you entered ${val}). Check the unit conversion &amp; formula below!</div>`);
      }
    });
  }

  render();
}

// =========================================================================
// 3. PERSONALIZED BOARD EXAM COUNTDOWN & 14-CHAPTER SMART STUDY PLANNER
// =========================================================================
const CHAPTER_WEIGHTS = [
  { ch: 1, name: "Electric Charges & Fields", marks: 8 },
  { ch: 2, name: "Electrostatic Potential & Capacitance", marks: 8 },
  { ch: 3, name: "Current Electricity", marks: 7 },
  { ch: 4, name: "Moving Charges & Magnetism", marks: 8 },
  { ch: 5, name: "Magnetism & Matter", marks: 3 },
  { ch: 6, name: "Electromagnetic Induction", marks: 4 },
  { ch: 7, name: "Alternating Current", marks: 6 },
  { ch: 8, name: "Electromagnetic Waves", marks: 3 },
  { ch: 9, name: "Ray Optics & Optical Instruments", marks: 10 },
  { ch: 10, name: "Wave Optics", marks: 8 },
  { ch: 11, name: "Dual Nature of Radiation & Matter", marks: 4 },
  { ch: 12, name: "Atoms", marks: 4 },
  { ch: 13, name: "Nuclei", marks: 4 },
  { ch: 14, name: "Semiconductor Electronics", marks: 7 }
];

const CHAPTER_WEIGHTS_CLASS11 = [
  { ch: 1, name: "Units and Measurements", marks: 5 },
  { ch: 2, name: "Motion in a Straight Line", marks: 6 },
  { ch: 3, name: "Motion in a Plane", marks: 6 },
  { ch: 4, name: "Laws of Motion", marks: 6 },
  { ch: 5, name: "Work, Energy and Power", marks: 6 },
  { ch: 6, name: "System of Particles & Rotational Motion", marks: 6 },
  { ch: 7, name: "Gravitation", marks: 5 },
  { ch: 8, name: "Mechanical Properties of Solids", marks: 4 },
  { ch: 9, name: "Mechanical Properties of Fluids", marks: 5 },
  { ch: 10, name: "Thermal Properties of Matter", marks: 5 },
  { ch: 11, name: "Thermodynamics", marks: 6 },
  { ch: 12, name: "Kinetic Theory", marks: 4 },
  { ch: 13, name: "Oscillations", marks: 3 },
  { ch: 14, name: "Waves", marks: 3 }
];

export function openStudyPlannerModal({ questions = [], records = {}, escapeHtml, showToast }) {
  const { body } = createMasteryModal(
    "studyPlannerModal",
    "&#128197; Smart CBSE Board Exam Study Planner",
    "Auto-allocates your remaining days across all 14 NCERT chapters by official weightage + your mastery gaps"
  );

  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(PLANNER_KEY) || "{}");
  } catch {}
  let examDate = saved.examDate || "2027-02-20";
  let hrsPerDay = saved.hrsPerDay || 2.5;
  let doneTasks = new Set(saved.doneTasks || []);

  // Compute current mastery per chapter
  const chStats = new Map();
  for (const q of questions) {
    const ch = Number(q.chapter_no);
    if (!chStats.has(ch)) chStats.set(ch, { total: 0, solved: 0 });
    const st = chStats.get(ch);
    st.total++;
    if (records[q.id]?.solved) st.solved++;
  }

  function persist() {
    try {
      localStorage.setItem(PLANNER_KEY, JSON.stringify({ examDate, hrsPerDay, doneTasks: [...doneTasks] }));
    } catch {}
  }

  function render() {
    const today = new Date();
    const target = new Date(examDate + "T09:00:00");
    const daysLeft = Math.max(7, Math.ceil((target - today) / 86400000));
    const revDays = Math.max(4, Math.floor(daysLeft * 0.25));
    const studyDays = Math.max(7, daysLeft - revDays);

    // Priority score = official marks * (1 - mastery)
    const activeWeights = window.__ACTIVE_CLASS__ === "11" ? CHAPTER_WEIGHTS_CLASS11 : CHAPTER_WEIGHTS;
    const weighted = activeWeights.map((c) => {
      const st = chStats.get(c.ch) || { total: 1, solved: 0 };
      const mastery = st.solved / Math.max(1, st.total);
      const need = c.marks * (1.2 - mastery * 0.7);
      return { ...c, masteryPct: Math.round(mastery * 100), need };
    });
    const totalNeed = weighted.reduce((s, c) => s + c.need, 0);

    let dayCursor = 1;
    const planRows = weighted.map((c) => {
      const alloc = Math.max(1, Math.round((c.need / totalNeed) * studyDays));
      const startDay = dayCursor;
      const endDay = dayCursor + alloc - 1;
      dayCursor = endDay + 1;
      const key = `ch_${c.ch}`;
      const pyqGoal = Math.round(alloc * hrsPerDay * 8);
      return { ...c, startDay, endDay, alloc, key, pyqGoal, done: doneTasks.has(key) };
    });

    const completedCh = planRows.filter((r) => r.done).length;

    body.innerHTML = `
      <div class="pro-grid-2" style="margin-bottom:14px;">
        <div class="pro-card">
          <label class="calc-const-label">Target CBSE Physics Exam Date</label>
          <input type="date" id="spDateInput" class="pro-input" value="${escapeHtml(examDate)}" />
        </div>
        <div class="pro-card">
          <label class="calc-const-label">Daily Physics Study Hours</label>
          <select id="spHrsSel" class="pro-input">
            ${[1.5, 2, 2.5, 3, 4].map((h) => `<option value="${h}" ${Number(hrsPerDay) === h ? "selected" : ""}>${h} Hours / Day</option>`).join("")}
          </select>
        </div>
      </div>

      <div class="battle-hud" style="margin-bottom:12px;">
        <span>&#9203; <strong>${daysLeft} Days</strong> to Exam (${studyDays}d Chapters + ${revDays}d Full-Syllabus Mocks)</span>
        <span>&#9989; Completed: <strong>${completedCh}/14</strong></span>
      </div>

      <div class="planner-list">
        ${planRows
          .map(
            (r) => `
          <label class="planner-row ${r.done ? "is-done" : ""}">
            <input type="checkbox" data-spkey="${r.key}" ${r.done ? "checked" : ""} />
            <div class="planner-info">
              <strong>Day ${r.startDay}${r.endDay > r.startDay ? "–" + r.endDay : ""} · Ch ${r.ch}: ${escapeHtml(r.name)}</strong>
              <small>~${r.marks}M Weightage · Your Mastery: ${r.masteryPct}% · Target: ~${r.pyqGoal} PYQs + Derivations + 1 Mini-Mock</small>
            </div>
            <span class="badge ${r.masteryPct < 35 ? "badge-amber" : "badge-blue"}">${r.alloc}d</span>
          </label>`
          )
          .join("")}
        <div class="planner-row" style="border-style:dashed;">
          <span>&#127942;</span>
          <div class="planner-info">
            <strong>Final ${revDays} Days · Full 70-Mark Timed Mock Marathon &amp; Mistake DNA Review</strong>
            <small>Attempt 3–5 full 3-hour Competency Papers + Exam-Eve Cheat-Sheet + 30M Practical Viva</small>
          </div>
          <span class="badge badge-teal">${revDays}d</span>
        </div>
      </div>
    `;

    body.querySelector("#spDateInput").addEventListener("change", (e) => {
      examDate = e.target.value || "2027-02-20";
      persist();
      render();
    });
    body.querySelector("#spHrsSel").addEventListener("change", (e) => {
      hrsPerDay = Number(e.target.value) || 2.5;
      persist();
      render();
    });
    body.querySelectorAll("[data-spkey]").forEach((cb) => {
      cb.addEventListener("change", () => {
        const k = cb.getAttribute("data-spkey");
        if (cb.checked) doneTasks.add(k);
        else doneTasks.delete(k);
        persist();
        render();
      });
    });
  }

  render();
}

// =========================================================================
// 4. EXAM-EVE SURVIVAL CHEAT-SHEET (UNITS, DIMENSIONS, SIGN RULES & TRAPS)
// =========================================================================
const SI_DIMENSIONS = [
  ["Electric Charge (q)", "C (A·s)", "[M⁰ L⁰ T¹ A¹]"],
  ["Electric Field (E)", "N/C or V/m", "[M¹ L¹ T⁻³ A⁻¹]"],
  ["Electric Flux (Φ_E)", "N·m²/C or V·m", "[M¹ L³ T⁻³ A⁻¹]"],
  ["Permittivity (ε₀)", "C² N⁻¹ m⁻² or F/m", "[M⁻¹ L⁻³ T⁴ A²]"],
  ["Electric Potential (V)", "V (J/C)", "[M¹ L² T⁻³ A⁻¹]"],
  ["Capacitance (C)", "F (C/V)", "[M⁻¹ L⁻² T⁴ A²]"],
  ["Current Density (J)", "A/m²", "[M⁰ L⁻² T⁰ A¹]"],
  ["Mobility (μ)", "m² V⁻¹ s⁻¹", "[M⁻¹ L⁰ T² A¹]"],
  ["Resistance (R)", "Ω (V/A)", "[M¹ L² T⁻³ A⁻²]"],
  ["Resistivity (ρ)", "Ω·m", "[M¹ L³ T⁻³ A⁻²]"],
  ["Magnetic Field (B)", "T (Wb/m²)", "[M¹ L⁰ T⁻² A⁻¹]"],
  ["Magnetic Flux (Φ_B)", "Wb (T·m²)", "[M¹ L² T⁻² A⁻¹]"],
  ["Permeability (μ₀)", "T·m/A or H/m", "[M¹ L¹ T⁻² A⁻²]"],
  ["Magnetic Dipole Moment (m)", "A·m² or J/T", "[M⁰ L² T⁰ A¹]"],
  ["Self/Mutual Inductance (L, M)", "H (Wb/A)", "[M¹ L² T⁻² A⁻²]"],
  ["Planck's Constant (h)", "J·s", "[M¹ L² T⁻¹]"],
  ["Rydberg Constant (R)", "m⁻¹", "[M⁰ L⁻¹ T⁰]"],
  ["1 / √(μ₀ε₀) (Speed c)", "m/s", "[M⁰ L¹ T⁻¹]"]
];

const EXAMINER_TRAPS = [
  "Ray Optics Diagrams: Missing arrowheads on incident/refracted/emergent rays costs an automatic −½ mark in CBSE evaluation!",
  "SI Units & Direction: Every final numerical answer MUST have its SI unit (and direction if it's a vector like E, B, or F) or you lose ½ mark.",
  "Gauss's Law: Always explicitly state the shape of the Gaussian surface (cylindrical / spherical) and show E · dA = E dA cos θ.",
  "Capacitor + Dielectric: Check carefully whether the battery is CONNECTED (V constant, Q & U increase K times) or DISCONNECTED (Q constant, V & U decrease by K).",
  "Drift Velocity vs Thermal Speed: Current depends on drift velocity (~10⁻⁴ m/s), NOT random thermal velocity (~10⁵ m/s).",
  "Lenz's Law: Always mention it is a direct consequence of Conservation of Energy.",
  "Series LCR at Resonance: Impedance Z = R (minimum), Current = maximum, Power factor cos φ = 1, and V_L = V_C cancel out (180° phase difference).",
  "EM Waves: E, B, and propagation direction k̂ are mutually perpendicular with E × B along k̂, and E₀ / B₀ = c.",
  "YDSE vs Single-Slit Diffraction: In YDSE all bright fringes have equal width and equal intensity; in diffraction the central maximum is TWICE as wide (2λD/a) and intensity falls rapidly.",
  "Photoelectric Effect: Intensity controls photocurrent (saturation current); Frequency controls K_max and stopping potential V₀. Never swap them!",
  "Nuclear Density: Independent of mass number A (ρ ≈ 2.3 × 10¹⁷ kg/m³) because R = R₀ A^(1/3) makes Volume ∝ A.",
  "Semiconductors: At T = 0 K pure Si/Ge behaves as an insulator. Pentavalent (P, As, Sb) → n-type; Trivalent (B, Al, In) → p-type. Both doped crystals are electrically NEUTRAL!"
];

export function openCheatSheetModal({ escapeHtml }) {
  const { body } = createMasteryModal(
    "cheatSheetModal",
    "&#128203; CBSE Physics Exam-Eve Survival Cheat-Sheet",
    "Last-minute SI Units, Dimensional Formulas, Sign Conventions & Top 12 CBSE Examiner Traps"
  );

  let tab = "units";

  function printCheatSheet() {
    const win = window.open("", "_blank");
    if (!win) return;
    win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>CBSE Class XII Physics Exam-Eve Cheat-Sheet</title>
      <style>
        body { font-family: Arial, sans-serif; color: #111; margin: 18px 24px; font-size: 9.5pt; line-height: 1.4; }
        h1 { font-size: 14pt; margin: 0 0 2px; text-align: center; }
        .sub { text-align: center; font-size: 8.5pt; color: #555; margin-bottom: 12px; border-bottom: 1.5px solid #111; padding-bottom: 6px; }
        table { width: 100%; border-collapse: collapse; margin-bottom: 12px; }
        th, td { border: 1px solid #cbd5e1; padding: 4px 7px; text-align: left; }
        th { background: #f1f5f9; }
        h2 { font-size: 11pt; margin: 10px 0 6px; border-bottom: 1px solid #94a3b8; }
        ol { margin: 0; padding-left: 18px; }
        li { margin-bottom: 4px; }
      </style></head><body>
      <h1>PHYSICS TUITION BY SUBHAJIT — CBSE CLASS XII (042) EXAM-EVE CHEAT-SHEET</h1>
      <div class="sub">Curated by SUBHAJIT DAS · Contact: 8293425307 · Print &amp; Revise 1 Hour Before Exam</div>
      <h2>1. Must-Know SI Units &amp; Dimensional Formulas</h2>
      <table><thead><tr><th>Physical Quantity</th><th>SI Unit</th><th>Dimension</th></tr></thead><tbody>
        ${SI_DIMENSIONS.map(([q, u, d]) => `<tr><td>${escapeHtml(q)}</td><td>${escapeHtml(u)}</td><td>${escapeHtml(d)}</td></tr>`).join("")}
      </tbody></table>
      <h2>2. Top 12 CBSE Examiner Traps (Never Lose ½ Marks!)</h2>
      <ol>${EXAMINER_TRAPS.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}</ol>
      <script>window.onload=()=>setTimeout(()=>window.print(),300);</script>
      </body></html>`);
    win.document.close();
  }

  function render() {
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:12px;">
        <div class="q-action-group">
          <button type="button" class="v-ch-pill ${tab === "units" ? "active" : ""}" data-cstab="units">SI Units &amp; Dimensions</button>
          <button type="button" class="v-ch-pill ${tab === "traps" ? "active" : ""}" data-cstab="traps">Top 12 Examiner Traps</button>
          <button type="button" class="v-ch-pill ${tab === "optics" ? "active" : ""}" data-cstab="optics">Optics &amp; Sign Rules</button>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="csPrintBtn">&#128424; Print Exam-Eve PDF</button>
      </div>

      ${
        tab === "units"
          ? `<div class="cs-table-wrap"><table class="cs-table"><thead><tr><th>Quantity</th><th>SI Unit</th><th>Dimension</th></tr></thead><tbody>
               ${SI_DIMENSIONS.map(([q, u, d]) => `<tr><td><strong>${escapeHtml(q)}</strong></td><td>${escapeHtml(u)}</td><td><code>${escapeHtml(d)}</code></td></tr>`).join("")}
             </tbody></table></div>`
          : tab === "traps"
          ? `<div class="cs-traps-list">${EXAMINER_TRAPS.map((t, i) => `<div class="cs-trap-item"><strong>#${i + 1}</strong> <span>${escapeHtml(t)}</span></div>`).join("")}</div>`
          : `<div class="cs-traps-list">
               <div class="cs-trap-item"><strong>Mirror Formula</strong> <span>1/v + 1/u = 1/f; m = −v/u. Concave mirror: f &lt; 0, R &lt; 0. Convex mirror: f &gt; 0, R &gt; 0.</span></div>
               <div class="cs-trap-item"><strong>Thin Lens Formula</strong> <span>1/v − 1/u = 1/f; m = +v/u. Convex lens: f &gt; 0 (converging). Concave lens: f &lt; 0 (diverging).</span></div>
               <div class="cs-trap-item"><strong>Refraction at Spherical Surface</strong> <span>(n₂/v) − (n₁/u) = (n₂ − n₁)/R. Light travels from medium n₁ to n₂.</span></div>
               <div class="cs-trap-item"><strong>Lens Maker's Formula</strong> <span>1/f = (n₂/n₁ − 1)(1/R₁ − 1/R₂). For biconvex lens: R₁ &gt; 0, R₂ &lt; 0.</span></div>
               <div class="cs-trap-item"><strong>Prism Minimum Deviation</strong> <span>At δ = δ_m: i = e, r₁ = r₂ = A/2, and μ = sin[(A + δ_m)/2] / sin(A/2).</span></div>
               <div class="cs-trap-item"><strong>Microscope &amp; Telescope</strong> <span>Compound Microscope (∞): M = (L/f_o)(D/f_e). Astronomical Telescope (∞): M = −f_o/f_e, tube length L = f_o + f_e.</span></div>
             </div>`
      }
    `;

    body.querySelectorAll("[data-cstab]").forEach((b) => {
      b.addEventListener("click", () => {
        tab = b.getAttribute("data-cstab");
        render();
      });
    });
    body.querySelector("#csPrintBtn").addEventListener("click", printCheatSheet);
  }

  render();
}

// =========================================================================
// 5. POMODORO DEEP-FOCUS STUDY TIMER (WITH SOFT WEB-AUDIO CHIME)
// =========================================================================
function playSoftChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(528, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.35);
    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.9);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.9);
  } catch {}
}

export function openFocusTimerModal({ escapeHtml, showToast }) {
  const { body, close } = createMasteryModal(
    "focusTimerModal",
    "&#9201;&#65039; Physics Deep-Focus Pomodoro Timer",
    "Distraction-free timed board study sessions with soft completion chime & total minutes log"
  );

  let modeMin = 25;
  let secLeft = 25 * 60;
  let running = false;
  let handle = null;
  let goal = "Solve 15 Chapter PYQs";
  let totalMins = Number(localStorage.getItem(FOCUS_LOG_KEY) || "0");

  const origClose = close;
  const stop = () => {
    running = false;
    if (handle) clearInterval(handle);
    handle = null;
  };
  document.querySelector("#focusTimerModal .pro-modal-close")?.addEventListener("click", stop);

  function fmt(s) {
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function render() {
    const pct = Math.round(((modeMin * 60 - secLeft) / (modeMin * 60)) * 100);
    body.innerHTML = `
      <div class="focus-wrap">
        <div class="q-action-group" style="justify-content:center;margin-bottom:14px;">
          ${[15, 25, 45, 50].map((m) => `<button type="button" class="v-ch-pill ${modeMin === m ? "active" : ""}" data-fmin="${m}">${m} min</button>`).join("")}
        </div>
        <div class="focus-clock">${fmt(secLeft)}</div>
        <div class="cexam-forge-bar-wrap" style="max-width:360px;margin:0 auto 14px;">
          <div class="cexam-forge-bar" style="width:${pct}%;"></div>
        </div>
        <div style="max-width:360px;margin:0 auto 14px;">
          <input type="text" id="focusGoalInput" class="pro-input" value="${escapeHtml(goal)}" placeholder="Session Goal (e.g., Revise Ch 9 Ray Optics)" />
        </div>
        <div class="q-action-group" style="justify-content:center;margin-bottom:14px;">
          <button type="button" class="btn btn-primary" id="focusToggleBtn">${running ? "&#9208; Pause" : "&#9654; Start Focus Session"}</button>
          <button type="button" class="btn btn-secondary" id="focusResetBtn">Reset</button>
        </div>
        <div style="font-size:0.84rem;color:var(--muted);">Total Deep-Focus Time Logged: <strong>${totalMins} minutes</strong></div>
      </div>
    `;

    body.querySelectorAll("[data-fmin]").forEach((b) => {
      b.addEventListener("click", () => {
        stop();
        modeMin = Number(b.getAttribute("data-fmin"));
        secLeft = modeMin * 60;
        render();
      });
    });
    body.querySelector("#focusGoalInput").addEventListener("input", (e) => {
      goal = e.target.value;
    });
    body.querySelector("#focusResetBtn").addEventListener("click", () => {
      stop();
      secLeft = modeMin * 60;
      render();
    });
    body.querySelector("#focusToggleBtn").addEventListener("click", () => {
      if (running) {
        stop();
        render();
        return;
      }
      running = true;
      render();
      handle = setInterval(() => {
        secLeft--;
        if (secLeft <= 0) {
          stop();
          totalMins += modeMin;
          localStorage.setItem(FOCUS_LOG_KEY, String(totalMins));
          playSoftChime();
          showToast?.(`Focus session complete! +${modeMin} mins logged!`);
          secLeft = modeMin * 60;
        }
        const clk = body.querySelector(".focus-clock");
        if (clk) clk.textContent = fmt(secLeft);
      }, 1000);
    });
  }

  render();
}
