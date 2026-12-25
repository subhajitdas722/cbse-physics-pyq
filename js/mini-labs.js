/**
 * Interactive HTML5 Canvas Physics Mini-Labs for CBSE Class XII (Code 042)
 * 1. Prism Minimum Deviation (delta vs i)
 * 2. Photoelectric Effect (Vs vs frequency)
 * 3. Wheatstone Bridge Balance
 * 4. Series LCR Phasor & Resonance
 */

export const LAB_DEFINITIONS = [
  { id: "prism", title: "Prism Minimum Deviation", ch: "Ch 9 · Ray Optics", desc: "Drag incidence angle i and refractive index μ to watch ray refraction, TIR, and the δ vs i minimum deviation point." },
  { id: "photoelectric", title: "Photoelectric Effect Lab", ch: "Ch 11 · Dual Nature", desc: "Adjust incident frequency ν, intensity, and target metal (Cs, Na, Zn) to observe K_max, stopping potential V₀, and threshold ν₀." },
  { id: "wheatstone", title: "Wheatstone Bridge Balance", ch: "Ch 3 · Current Electricity", desc: "Tune resistors P, Q, R, S to bring the galvanometer current I_g to zero at the exact balance condition P/Q = R/S." },
  { id: "lcr", title: "Series LCR Phasor & Resonance", ch: "Ch 7 · Alternating Current", desc: "Vary R, L, C, and AC frequency f to inspect V_L, V_C, V_R phasors, phase angle φ, impedance Z, and resonance f₀." }
];

export function getRelatedLab(q) {
  const txt = `${q.question_text || ""} ${q.topic || ""}`.toLowerCase();
  if (txt.includes("prism") || txt.includes("minimum deviation") || txt.includes("grazing")) return LAB_DEFINITIONS[0];
  if (txt.includes("photoelectric") || txt.includes("stopping potential") || txt.includes("work function")) return LAB_DEFINITIONS[1];
  if (txt.includes("wheatstone") || txt.includes("meter bridge")) return LAB_DEFINITIONS[2];
  if (txt.includes("lcr") || txt.includes("phasor") || txt.includes("resonance")) return LAB_DEFINITIONS[3];
  return null;
}

export function mountMiniLab(containerEl, labId = "prism") {
  if (!containerEl) return;
  const active = LAB_DEFINITIONS.find((l) => l.id === labId) || LAB_DEFINITIONS[0];

  containerEl.innerHTML = `
    <div class="lab-shell">
      <div class="lab-tabs" role="tablist">
        ${LAB_DEFINITIONS.map(
          (l) => `<button type="button" class="lab-tab-btn ${l.id === active.id ? "active" : ""}" data-lab-id="${l.id}">
            <strong>${l.title}</strong><span>${l.ch}</span>
          </button>`
        ).join("")}
      </div>

      <div class="lab-stage-grid">
        <div class="lab-canvas-card">
          <div class="lab-canvas-head">
            <div>
              <h3 id="labTitle">${active.title}</h3>
              <p id="labDesc">${active.desc}</p>
            </div>
            <span class="badge badge-teal">${active.ch}</span>
          </div>
          <canvas id="miniLabCanvas" width="660" height="360" class="mini-lab-canvas"></canvas>
        </div>

        <div class="lab-controls-card" id="labControls"></div>
      </div>
    </div>
  `;

  containerEl.querySelectorAll("[data-lab-id]").forEach((btn) => {
    btn.addEventListener("click", () => mountMiniLab(containerEl, btn.getAttribute("data-lab-id")));
  });

  const canvas = containerEl.querySelector("#miniLabCanvas");
  const controls = containerEl.querySelector("#labControls");
  if (active.id === "prism") initPrismLab(canvas, controls);
  else if (active.id === "photoelectric") initPhotoelectricLab(canvas, controls);
  else if (active.id === "wheatstone") initWheatstoneLab(canvas, controls);
  else if (active.id === "lcr") initLcrLab(canvas, controls);
}

/* --- 1. PRISM LAB --- */
function initPrismLab(canvas, controls) {
  controls.innerHTML = `
    <div class="lab-control-group">
      <label>Angle of Incidence <strong>i</strong>: <span id="valI">48°</span></label>
      <input type="range" id="slI" min="25" max="80" step="1" value="48" />
    </div>
    <div class="lab-control-group">
      <label>Refractive Index <strong>μ</strong>: <span id="valMu">1.50</span></label>
      <input type="range" id="slMu" min="1.30" max="1.80" step="0.02" value="1.50" />
    </div>
    <div class="lab-readout" id="prismReadout"></div>
  `;
  const slI = controls.querySelector("#slI");
  const slMu = controls.querySelector("#slMu");
  const valI = controls.querySelector("#valI");
  const valMu = controls.querySelector("#valMu");
  const readout = controls.querySelector("#prismReadout");
  const ctx = canvas.getContext("2d");

  function draw() {
    const iDeg = Number(slI.value);
    const mu = Number(slMu.value);
    const A = 60;
    valI.textContent = `${iDeg}°`;
    valMu.textContent = mu.toFixed(2);

    const iRad = (iDeg * Math.PI) / 180;
    const r1Rad = Math.asin(Math.sin(iRad) / mu);
    const r1Deg = (r1Rad * 180) / Math.PI;
    const r2Deg = A - r1Deg;
    const r2Rad = (r2Deg * Math.PI) / 180;
    const sinE = mu * Math.sin(r2Rad);
    const isTir = sinE > 1;
    const eDeg = isTir ? null : (Math.asin(sinE) * 180) / Math.PI;
    const delta = isTir ? null : iDeg + eDeg - A;
    const dmDeg = 2 * (Math.asin(mu * Math.sin((A * Math.PI) / 360)) * 180) / Math.PI - A;
    const iMinDeg = (A + dmDeg) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Prism on left half
    const Ax = 180, Ay = 65, Bx = 75, By = 250, Cx = 285, Cy = 250;
    ctx.fillStyle = "rgba(191, 219, 254, 0.55)";
    ctx.strokeStyle = "#1e3a8a";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(Ax, Ay); ctx.lineTo(Bx, By); ctx.lineTo(Cx, Cy); ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Entry point P on AB
    const Px = 128, Py = 158;
    const Qx = 232, Qy = 158 + (r1Deg - 30) * 1.4;
    // Incident ray
    ctx.strokeStyle = "#dc2626";
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(Px - 85 * Math.cos((iDeg - 30) * Math.PI / 180), Py + 85 * Math.sin((iDeg - 30) * Math.PI / 180));
    ctx.lineTo(Px, Py);
    ctx.lineTo(Qx, Qy);
    if (!isTir) {
      ctx.lineTo(Qx + 85 * Math.cos((eDeg - 30) * Math.PI / 180), Qy + 85 * Math.sin((eDeg - 30) * Math.PI / 180));
    } else {
      ctx.lineTo(Qx - 35, By);
    }
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("A (60°)", Ax - 20, Ay - 12);
    ctx.fillText("B", Bx - 16, By + 14);
    ctx.fillText("C", Cx + 6, Cy + 14);
    if (isTir) {
      ctx.fillStyle = "#dc2626";
      ctx.fillText("Total Internal Reflection!", 95, 292);
    }

    // Draw delta vs i graph on right half
    const gx0 = 365, gy0 = 285, gw = 250, gh = 200;
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(gx0, gy0 - gh); ctx.lineTo(gx0, gy0); ctx.lineTo(gx0 + gw, gy0);
    ctx.stroke();
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("δ (°)", gx0 - 30, gy0 - gh + 10);
    ctx.fillText("i (°)", gx0 + gw - 15, gy0 + 22);

    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    let started = false;
    for (let ang = 25; ang <= 80; ang += 1) {
      const r1 = Math.asin(Math.sin(ang * Math.PI / 180) / mu);
      const r2 = (A * Math.PI / 180) - r1;
      const se = mu * Math.sin(r2);
      if (se <= 1) {
        const d = ang + (Math.asin(se) * 180 / Math.PI) - A;
        const px = gx0 + ((ang - 20) / 65) * gw;
        const py = gy0 - ((d - 20) / 55) * gh;
        if (!started) { ctx.moveTo(px, py); started = true; } else ctx.lineTo(px, py);
      }
    }
    ctx.stroke();

    if (!isTir) {
      const px = gx0 + ((iDeg - 20) / 65) * gw;
      const py = gy0 - ((delta - 20) / 55) * gh;
      ctx.fillStyle = Math.abs(iDeg - iMinDeg) < 2 ? "#059669" : "#dc2626";
      ctx.beginPath();
      ctx.arc(px, py, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    readout.innerHTML = `
      <div><span>r₁ / r₂</span><strong>${r1Deg.toFixed(1)}° / ${r2Deg.toFixed(1)}°</strong></div>
      <div><span>Emergent Angle e</span><strong>${isTir ? "TIR (No Emergence)" : eDeg.toFixed(1) + "°"}</strong></div>
      <div><span>Deviation δ</span><strong>${isTir ? "—" : delta.toFixed(1) + "°"}</strong></div>
      <div><span>Min. Deviation Dₘ</span><strong style="color:var(--teal);">${dmDeg.toFixed(1)}° (at i ≈ ${iMinDeg.toFixed(1)}°)</strong></div>
    `;
  }

  slI.addEventListener("input", draw);
  slMu.addEventListener("input", draw);
  draw();
}

/* --- 2. PHOTOELECTRIC EFFECT LAB --- */
function initPhotoelectricLab(canvas, controls) {
  const metals = [
    { name: "Cesium (φ₀ = 2.14 eV)", phi: 2.14 },
    { name: "Sodium (φ₀ = 2.75 eV)", phi: 2.75 },
    { name: "Zinc (φ₀ = 4.30 eV)", phi: 4.30 }
  ];
  controls.innerHTML = `
    <div class="lab-control-group">
      <label>Target Metal</label>
      <select id="selMetal">${metals.map((m, idx) => `<option value="${idx}">${m.name}</option>`).join("")}</select>
    </div>
    <div class="lab-control-group">
      <label>Frequency <strong>ν</strong> (×10¹⁴ Hz): <span id="valNu">8.0</span></label>
      <input type="range" id="slNu" min="3.0" max="14.0" step="0.2" value="8.0" />
    </div>
    <div class="lab-control-group">
      <label>Light Intensity: <span id="valInt">60%</span></label>
      <input type="range" id="slInt" min="10" max="100" step="5" value="60" />
    </div>
    <div class="lab-readout" id="peReadout"></div>
  `;
  const selMetal = controls.querySelector("#selMetal");
  const slNu = controls.querySelector("#slNu");
  const slInt = controls.querySelector("#slInt");
  const valNu = controls.querySelector("#valNu");
  const valInt = controls.querySelector("#valInt");
  const readout = controls.querySelector("#peReadout");
  const ctx = canvas.getContext("2d");

  function draw() {
    const metal = metals[Number(selMetal.value)];
    const nu = Number(slNu.value); // in 10^14 Hz
    const intensity = Number(slInt.value);
    valNu.textContent = nu.toFixed(1);
    valInt.textContent = `${intensity}%`;

    const hEv = 4.1357e-15; // eV s
    const photonE = hEv * nu * 1e14;
    const nu0 = (metal.phi / hEv) / 1e14; // in 10^14 Hz
    const kMax = Math.max(0, photonE - metal.phi);
    const emitted = kMax > 0;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Vs vs nu graph
    const x0 = 90, y0 = 250, w = 500, h = 200;
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(x0, 35); ctx.lineTo(x0, 325);
    ctx.moveTo(x0 - 15, y0); ctx.lineTo(x0 + w, y0);
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("Stopping Potential V₀ (V)", x0 + 10, 48);
    ctx.fillText("Frequency ν (×10¹⁴ Hz)", x0 + w - 140, y0 + 28);

    const mapX = (f) => x0 + (f / 15) * w;
    const mapY = (v) => y0 - (v / 5) * h;

    // Dashed negative intercept line
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = "#94a3b8";
    ctx.beginPath();
    ctx.moveTo(mapX(0), mapY(-metal.phi));
    ctx.lineTo(mapX(nu0), mapY(0));
    ctx.stroke();
    ctx.setLineDash([]);

    // Solid line above threshold
    ctx.strokeStyle = "#1d4ed8";
    ctx.lineWidth = 2.8;
    ctx.beginPath();
    ctx.moveTo(mapX(nu0), mapY(0));
    ctx.lineTo(mapX(14.5), mapY(hEv * 14.5e14 - metal.phi));
    ctx.stroke();

    // Current operating point
    const cx = mapX(nu);
    const cy = mapY(kMax);
    ctx.fillStyle = emitted ? "#059669" : "#dc2626";
    ctx.beginPath();
    ctx.arc(cx, cy, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = emitted ? "#059669" : "#dc2626";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(emitted ? `Electrons Emitted! (${Math.round(intensity / 10)}× flux)` : "Below Threshold ν₀ — No Emission", x0 + 20, 315);

    readout.innerHTML = `
      <div><span>Photon Energy hν</span><strong>${photonE.toFixed(2)} eV</strong></div>
      <div><span>Threshold Freq. ν₀</span><strong>${nu0.toFixed(2)} × 10¹⁴ Hz</strong></div>
      <div><span>Max KE / Stopping V₀</span><strong style="color:${emitted ? "var(--teal)" : "var(--danger)"};">${kMax.toFixed(2)} eV / ${kMax.toFixed(2)} V</strong></div>
      <div><span>Slope (h/e)</span><strong>4.14 × 10⁻¹⁵ V·s (constant)</strong></div>
    `;
  }

  selMetal.addEventListener("change", draw);
  slNu.addEventListener("input", draw);
  slInt.addEventListener("input", draw);
  draw();
}

/* --- 3. WHEATSTONE BRIDGE LAB --- */
function initWheatstoneLab(canvas, controls) {
  controls.innerHTML = `
    <div class="lab-control-group"><label>P (Ω): <span id="vP">8</span></label><input type="range" id="sP" min="1" max="20" value="8"/></div>
    <div class="lab-control-group"><label>Q (Ω): <span id="vQ">2</span></label><input type="range" id="sQ" min="1" max="20" value="2"/></div>
    <div class="lab-control-group"><label>R (Ω): <span id="vR">4</span></label><input type="range" id="sR" min="1" max="20" value="4"/></div>
    <div class="lab-control-group"><label>S (Ω): <span id="vS">1</span></label><input type="range" id="sS" min="1" max="20" value="1"/></div>
    <div class="lab-readout" id="wbReadout"></div>
  `;
  const [sP, sQ, sR, sS] = ["#sP", "#sQ", "#sR", "#sS"].map((id) => controls.querySelector(id));
  const [vP, vQ, vR, vS] = ["#vP", "#vQ", "#vR", "#vS"].map((id) => controls.querySelector(id));
  const readout = controls.querySelector("#wbReadout");
  const ctx = canvas.getContext("2d");

  function draw() {
    const P = +sP.value, Q = +sQ.value, R = +sR.value, S = +sS.value;
    vP.textContent = P; vQ.textContent = Q; vR.textContent = R; vS.textContent = S;

    const V = 10;
    const Vb = V * (Q / (P + Q));
    const Vd = V * (S / (R + S));
    const diff = Vb - Vd;
    const balanced = Math.abs(P * S - Q * R) < 1e-6;
    const req = balanced ? ((P + Q) * (R + S)) / (P + Q + R + S) : null;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const A = [150, 180], B = [330, 55], C = [510, 180], D = [330, 305];
    ctx.strokeStyle = "#0f172a";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(...A); ctx.lineTo(...B); ctx.lineTo(...C); ctx.lineTo(...D); ctx.closePath();
    ctx.stroke();

    // Central galvanometer branch
    ctx.strokeStyle = balanced ? "#059669" : "#dc2626";
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(...B); ctx.lineTo(...D); ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(330, 180, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Needle deflection
    const angle = Math.max(-0.9, Math.min(0.9, diff * 0.25));
    ctx.beginPath();
    ctx.moveTo(330, 180);
    ctx.lineTo(330 + 18 * Math.sin(angle), 180 - 18 * Math.cos(angle));
    ctx.stroke();

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(`P = ${P} Ω`, 185, 102);
    ctx.fillText(`Q = ${Q} Ω`, 415, 102);
    ctx.fillText(`R = ${R} Ω`, 185, 268);
    ctx.fillText(`S = ${S} Ω`, 415, 268);
    ctx.fillText("G", 362, 185);
    ctx.fillStyle = balanced ? "#059669" : "#dc2626";
    ctx.fillText(balanced ? "BALANCED! (I_g = 0)" : `UNBALANCED (ΔV = ${diff.toFixed(2)} V)`, 250, 342);

    readout.innerHTML = `
      <div><span>Ratio P/Q</span><strong>${(P / Q).toFixed(2)}</strong></div>
      <div><span>Ratio R/S</span><strong>${(R / S).toFixed(2)}</strong></div>
      <div><span>Bridge State</span><strong style="color:${balanced ? "var(--teal)" : "var(--danger)"};">${balanced ? "Null Deflection (Balanced)" : "Current Flows in G"}</strong></div>
      <div><span>R_eq (when balanced)</span><strong>${req ? req.toFixed(2) + " Ω" : "Adjust until P/Q = R/S"}</strong></div>
    `;
  }

  [sP, sQ, sR, sS].forEach((el) => el.addEventListener("input", draw));
  draw();
}

/* --- 4. SERIES LCR PHASOR LAB --- */
function initLcrLab(canvas, controls) {
  controls.innerHTML = `
    <div class="lab-control-group"><label>Resistance <strong>R</strong> (Ω): <span id="vR">30</span></label><input type="range" id="sR" min="10" max="100" value="30"/></div>
    <div class="lab-control-group"><label>Inductance <strong>L</strong> (mH): <span id="vL">100</span></label><input type="range" id="sL" min="20" max="300" value="100"/></div>
    <div class="lab-control-group"><label>Capacitance <strong>C</strong> (μF): <span id="vC">100</span></label><input type="range" id="sC" min="20" max="300" value="100"/></div>
    <div class="lab-control-group"><label>AC Frequency <strong>f</strong> (Hz): <span id="vF">50</span></label><input type="range" id="sF" min="15" max="120" value="50"/></div>
    <div class="lab-readout" id="lcrReadout"></div>
  `;
  const [sR, sL, sC, sF] = ["#sR", "#sL", "#sC", "#sF"].map((id) => controls.querySelector(id));
  const [vR, vL, vC, vF] = ["#vR", "#vL", "#vC", "#vF"].map((id) => controls.querySelector(id));
  const readout = controls.querySelector("#lcrReadout");
  const ctx = canvas.getContext("2d");

  function draw() {
    const R = +sR.value, L = +sL.value * 1e-3, C = +sC.value * 1e-6, f = +sF.value;
    vR.textContent = R; vL.textContent = +sL.value; vC.textContent = +sC.value; vF.textContent = f;

    const w = 2 * Math.PI * f;
    const XL = w * L;
    const XC = 1 / (w * C);
    const Z = Math.hypot(R, XL - XC);
    const phiDeg = (Math.atan2(XL - XC, R) * 180) / Math.PI;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const isRes = Math.abs(f - f0) < 2.2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const ox = 160, oy = 185, scale = 1.65;
    // Axes
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(ox, 30); ctx.lineTo(ox, 335);
    ctx.moveTo(ox - 40, oy); ctx.lineTo(560, oy);
    ctx.stroke();

    const drawVec = (dx, dy, col, lbl) => {
      const tx = ox + dx, ty = oy - dy;
      ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(tx, ty); ctx.stroke();
      ctx.beginPath(); ctx.arc(tx, ty, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = "bold 13px sans-serif";
      ctx.fillText(lbl, tx + 8, ty + 4);
    };

    const rPx = Math.min(220, R * scale);
    const xlPx = Math.min(140, XL * scale);
    const xcPx = Math.min(140, XC * scale);
    const netY = Math.max(-140, Math.min(140, (XL - XC) * scale));

    drawVec(rPx, 0, "#1e3a8a", `R = ${R} Ω`);
    drawVec(0, xlPx, "#0284c7", `X_L = ${XL.toFixed(1)} Ω`);
    drawVec(0, -xcPx, "#7c3aed", `X_C = ${XC.toFixed(1)} Ω`);
    drawVec(rPx, netY, isRes ? "#059669" : "#dc2626", `Z = ${Z.toFixed(1)} Ω`);

    ctx.fillStyle = isRes ? "#059669" : "#0f172a";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText(isRes ? "RESONANCE ACHIEVED! (X_L ≈ X_C, φ ≈ 0°)" : `Phase Angle φ = ${phiDeg.toFixed(1)}°`, 310, 48);

    readout.innerHTML = `
      <div><span>X_L / X_C</span><strong>${XL.toFixed(1)} Ω / ${XC.toFixed(1)} Ω</strong></div>
      <div><span>Impedance Z</span><strong style="color:${isRes ? "var(--teal)" : "var(--accent)"};">${Z.toFixed(1)} Ω</strong></div>
      <div><span>Power Factor cosφ</span><strong>${(R / Z).toFixed(2)}</strong></div>
      <div><span>Resonant Freq. f₀</span><strong style="color:var(--teal);">${f0.toFixed(1)} Hz</strong></div>
    `;
  }

  [sR, sL, sC, sF].forEach((el) => el.addEventListener("input", draw));
  draw();
}
