/**
 * CBSE Physics Portal (v13.0) — Daily Usage Quota Engine & UPI Pro Upgrade System
 *  - Free tier limits per user per calendar day (IST/local YYYY-MM-DD):
 *      • AI Usage (Inline AI Solutions + AI Tutor + AI Grader): 10 times / day
 *      • Model / Sample Question Paper Generation: 1 time / day
 *  - Admin (subhajitdas722@gmail.com) & approved Pro students get Unlimited access.
 *  - UPI Payment Modal: 8293435307@upi (Dynamic QR + One-Tap UPI App + UTR Verification)
 */
import {
  isAdminUser,
  fetchUserProStatus,
  submitProPaymentRequest
} from "./firebase-service.js?v=13.4";

export const MAX_DAILY_AI = 10;
export const MAX_DAILY_PAPERS = 1;
export const MERCHANT_UPI_ID = "8293435307@upi";
export const MERCHANT_NAME = "Subhajit Das";
export const MERCHANT_WHATSAPP = "918293425307";

export const PRO_PLANS = [
  {
    id: "day_pass",
    name: "24-Hour Turbo Pass",
    price: 19,
    days: 1,
    badge: "Quick Exam Boost",
    tagline: "Unlimited AI Solutions & Model Papers for 24 hours"
  },
  {
    id: "monthly_pro",
    name: "Pro Monthly Unlimited",
    price: 49,
    days: 30,
    badge: "Most Popular",
    popular: true,
    tagline: "Unlimited AI Solutions, AI Tutor & Daily Model Papers for 30 days"
  },
  {
    id: "board_season",
    name: "Board Season Pro (6 Months)",
    price: 199,
    days: 180,
    badge: "Best Value · Save 32%",
    tagline: "Full CBSE Session Unlimited AI, Sample Papers & Priority Support"
  }
];

const USAGE_LS_PREFIX = "cbse_phy_v13_quota_";
const PRO_CACHE_PREFIX = "cbse_phy_v13_pro_";

let currentUser = null;
let proState = { isPro: false, planName: "", expiresAt: null, checked: false };
let selectedPlanId = "monthly_pro";

function getTodayDateKey() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function getUserKey() {
  if (currentUser?.uid) return currentUser.uid;
  if (currentUser?.email) return currentUser.email.toLowerCase();
  return "guest";
}

function readTodayUsage() {
  const key = `${USAGE_LS_PREFIX}${getUserKey()}_${getTodayDateKey()}`;
  try {
    const raw = JSON.parse(localStorage.getItem(key) || "null");
    if (raw && typeof raw === "object") {
      return { ai: Number(raw.ai || 0), papers: Number(raw.papers || 0) };
    }
  } catch (_) {}
  return { ai: 0, papers: 0 };
}

function writeTodayUsage(usage) {
  const key = `${USAGE_LS_PREFIX}${getUserKey()}_${getTodayDateKey()}`;
  try {
    localStorage.setItem(key, JSON.stringify({ ai: Number(usage.ai || 0), papers: Number(usage.papers || 0) }));
  } catch (_) {}
}

export function isUnlimitedUser() {
  if (currentUser && isAdminUser(currentUser)) return true;
  if (proState.isPro) {
    if (!proState.expiresAt) return true;
    const exp = new Date(proState.expiresAt).getTime();
    if (!Number.isNaN(exp) && exp > Date.now()) return true;
  }
  return false;
}

export function getQuotaStatus() {
  const usage = readTodayUsage();
  const unlimited = isUnlimitedUser();
  return {
    unlimited,
    isAdmin: !!(currentUser && isAdminUser(currentUser)),
    planName: proState.planName || (currentUser && isAdminUser(currentUser) ? "Teacher Admin" : "Free Plan"),
    expiresAt: proState.expiresAt || null,
    aiUsed: usage.ai,
    aiLimit: MAX_DAILY_AI,
    aiRemaining: unlimited ? Infinity : Math.max(0, MAX_DAILY_AI - usage.ai),
    papersUsed: usage.papers,
    papersLimit: MAX_DAILY_PAPERS,
    papersRemaining: unlimited ? Infinity : Math.max(0, MAX_DAILY_PAPERS - usage.papers)
  };
}

/**
 * Check & consume 1 AI call from the user's daily quota (10/day).
 * If limit reached, automatically opens the UPI Pro Payment Modal and returns { allowed: false }.
 */
export function consumeAiQuota(featureLabel = "AI Physics Assistant") {
  if (isUnlimitedUser()) {
    refreshQuotaHud();
    return { allowed: true, remaining: Infinity };
  }
  const usage = readTodayUsage();
  if (usage.ai >= MAX_DAILY_AI) {
    openProUpgradeModal({
      reason: "ai",
      featureLabel,
      message: `You've used all ${MAX_DAILY_AI}/${MAX_DAILY_AI} free AI calls for today (${featureLabel}). Upgrade to Pro via UPI for instant unlimited AI solutions & tutor access!`
    });
    return { allowed: false, remaining: 0 };
  }
  usage.ai += 1;
  writeTodayUsage(usage);
  refreshQuotaHud();
  return { allowed: true, remaining: Math.max(0, MAX_DAILY_AI - usage.ai) };
}

/**
 * Check & consume 1 Model/Sample Paper generation from the user's daily quota (1/day).
 * If limit reached, automatically opens the UPI Pro Payment Modal and returns { allowed: false }.
 */
export function consumePaperQuota(featureLabel = "Model / Sample Question Paper") {
  if (isUnlimitedUser()) {
    refreshQuotaHud();
    return { allowed: true, remaining: Infinity };
  }
  const usage = readTodayUsage();
  if (usage.papers >= MAX_DAILY_PAPERS) {
    openProUpgradeModal({
      reason: "paper",
      featureLabel,
      message: `You've used your ${MAX_DAILY_PAPERS}/${MAX_DAILY_PAPERS} free Model/Sample Question Paper generation for today. Upgrade to Pro via UPI to generate unlimited CBSE board papers!`
    });
    return { allowed: false, remaining: 0 };
  }
  usage.papers += 1;
  writeTodayUsage(usage);
  refreshQuotaHud();
  return { allowed: true, remaining: Math.max(0, MAX_DAILY_PAPERS - usage.papers) };
}

export async function syncUsageUser(user) {
  currentUser = user || null;
  proState = { isPro: false, planName: "", expiresAt: null, checked: false };

  // Fast local cache check
  try {
    const cached = JSON.parse(localStorage.getItem(`${PRO_CACHE_PREFIX}${getUserKey()}`) || "null");
    if (cached && cached.isPro && (!cached.expiresAt || new Date(cached.expiresAt).getTime() > Date.now())) {
      proState = { ...cached, checked: true };
    }
  } catch (_) {}

  refreshQuotaHud();

  if (user?.uid && !isAdminUser(user)) {
    try {
      const remote = await fetchUserProStatus(user.uid);
      if (remote && remote.isPro && (!remote.expiresAt || new Date(remote.expiresAt).getTime() > Date.now())) {
        proState = {
          isPro: true,
          planName: remote.planName || "Pro Unlimited",
          expiresAt: remote.expiresAt || null,
          checked: true
        };
        localStorage.setItem(`${PRO_CACHE_PREFIX}${getUserKey()}`, JSON.stringify(proState));
      } else {
        proState = { isPro: false, planName: "", expiresAt: null, checked: true };
        localStorage.removeItem(`${PRO_CACHE_PREFIX}${getUserKey()}`);
      }
      refreshQuotaHud();
    } catch (_) {}
  }
}

export function refreshQuotaHud() {
  const hud = document.getElementById("quotaHudBar");
  if (!hud) return;
  const st = getQuotaStatus();
  if (st.unlimited) {
    hud.innerHTML = `
      <span class="quota-pill quota-pill-pro" title="${st.planName}">
        <span class="q-dot"></span> ${st.isAdmin ? "Admin ∞" : "PRO ∞"}
      </span>
    `;
    return;
  }
  const aiLow = st.aiRemaining <= 2 ? "is-low" : "";
  const paperLow = st.papersRemaining === 0 ? "is-low" : "";
  hud.innerHTML = `
    <button type="button" class="quota-pill ${aiLow}" data-open-pro="ai" title="Daily Free AI Quota (resets at midnight)">
      ⚡ AI <strong>${st.aiRemaining}/${st.aiLimit}</strong>
    </button>
    <button type="button" class="quota-pill ${paperLow}" data-open-pro="paper" title="Daily Free Model Paper Quota (resets at midnight)">
      📄 Paper <strong>${st.papersRemaining}/${st.papersLimit}</strong>
    </button>
    <button type="button" class="quota-upgrade-btn" data-open-pro="upgrade" title="Unlock Unlimited AI & Model Papers via UPI">
      ✦ Pro
    </button>
  `;
  hud.querySelectorAll("[data-open-pro]").forEach((btn) => {
    btn.addEventListener("click", () => openProUpgradeModal({ reason: btn.getAttribute("data-open-pro") }));
  });
}

function buildUpiUri(plan) {
  const note = encodeURIComponent(`CBSE Physics Pro - ${plan.name}`);
  const pn = encodeURIComponent(MERCHANT_NAME);
  return `upi://pay?pa=${encodeURIComponent(MERCHANT_UPI_ID)}&pn=${pn}&am=${plan.price}&cu=INR&tn=${note}`;
}

function buildQrUrl(upiUri) {
  return `https://api.qrserver.com/v1/create-qr-code/?size=210x210&margin=6&data=${encodeURIComponent(upiUri)}`;
}

function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function openProUpgradeModal({ reason = "upgrade", message = "" } = {}) {
  let modal = document.getElementById("proUpiModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "proUpiModal";
    modal.className = "pro-modal-backdrop hidden";
    document.body.appendChild(modal);
  }

  const st = getQuotaStatus();
  const plan = PRO_PLANS.find((p) => p.id === selectedPlanId) || PRO_PLANS[1];
  const upiUri = buildUpiUri(plan);
  const qrUrl = buildQrUrl(upiUri);

  const bannerMsg = message || (
    reason === "ai"
      ? `Free tier includes ${MAX_DAILY_AI} AI generations per day (${st.aiRemaining} remaining today). Go Pro for unlimited AI solutions & tutor access.`
      : reason === "paper"
      ? `Free tier includes ${MAX_DAILY_PAPERS} Model/Sample Paper per day (${st.papersRemaining} remaining today). Go Pro for unlimited board paper generation.`
      : `Unlock Unlimited AI Step-by-Step Solutions, Unlimited AI Physics Tutor, and Unlimited Model/Sample Question Papers!`
  );

  modal.innerHTML = `
    <div class="pro-modal-card" role="dialog" aria-modal="true" aria-label="Upgrade to Physics Portal Pro via UPI">
      <button type="button" class="pro-modal-close" id="proModalCloseBtn" aria-label="Close">&times;</button>
      <div class="pro-modal-hero">
        <span class="pro-hero-badge">✦ PHYSICS PORTAL PRO · UNLIMITED ACCESS</span>
        <h2>Unlock Unlimited AI &amp; Model Papers</h2>
        <p>${esc(bannerMsg)}</p>
      </div>

      <div class="pro-plans-grid">
        ${PRO_PLANS.map((p) => `
          <button type="button" class="pro-plan-card ${p.id === plan.id ? "selected" : ""} ${p.popular ? "popular" : ""}" data-select-plan="${p.id}">
            <span class="pro-plan-badge">${esc(p.badge)}</span>
            <div class="pro-plan-name">${esc(p.name)}</div>
            <div class="pro-plan-price">₹${p.price}<span>${p.days === 1 ? "/day" : p.days === 30 ? "/mo" : "/6 mo"}</span></div>
            <div class="pro-plan-tag">${esc(p.tagline)}</div>
          </button>
        `).join("")}
      </div>

      <div class="pro-upi-grid">
        <div class="pro-qr-panel">
          <div class="pro-qr-frame">
            <img src="${qrUrl}" alt="Scan UPI QR for ${esc(MERCHANT_UPI_ID)}" width="196" height="196" />
          </div>
          <div class="pro-upi-id-row">
            <span>UPI ID: <strong>${esc(MERCHANT_UPI_ID)}</strong></span>
            <button type="button" class="btn btn-secondary btn-sm" id="proCopyUpiBtn">Copy</button>
          </div>
          <a href="${upiUri}" class="btn btn-primary pro-upi-pay-btn">
            📱 Pay ₹${plan.price} via UPI App (GPay / PhonePe / Paytm)
          </a>
        </div>

        <form class="pro-verify-form" id="proVerifyForm">
          <h3>Step 2: Verify Payment &amp; Activate Pro</h3>
          <p class="pro-verify-note">After paying <strong>₹${plan.price}</strong> to <code>${esc(MERCHANT_UPI_ID)}</code>, enter your 12-digit UPI UTR / Transaction Reference ID below for fast activation.</p>
          <label>
            Your Name
            <input type="text" id="proPayerName" required placeholder="e.g. Aarav Sen" value="${esc(currentUser?.displayName || "")}" />
          </label>
          <label>
            Student Email / Phone
            <input type="text" id="proPayerContact" required placeholder="Registered email or WhatsApp number" value="${esc(currentUser?.email || "")}" />
          </label>
          <label>
            12-Digit UPI UTR / Ref Number
            <input type="text" id="proUtrInput" required minlength="8" maxlength="32" placeholder="e.g. 436512890123" />
          </label>
          <button type="submit" class="btn btn-primary" id="proSubmitUtrBtn" style="width:100%;">
            ✅ Submit UTR for Pro Activation
          </button>
          <div id="proVerifyFeedback" class="pro-verify-feedback"></div>
        </form>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");

  modal.querySelector("#proModalCloseBtn")?.addEventListener("click", () => modal.classList.add("hidden"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.add("hidden");
  });

  modal.querySelectorAll("[data-select-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedPlanId = btn.getAttribute("data-select-plan");
      openProUpgradeModal({ reason, message });
    });
  });

  modal.querySelector("#proCopyUpiBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(MERCHANT_UPI_ID);
      const b = modal.querySelector("#proCopyUpiBtn");
      if (b) { b.textContent = "Copied!"; setTimeout(() => { b.textContent = "Copy"; }, 1800); }
    } catch (_) {}
  });

  modal.querySelector("#proVerifyForm")?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = modal.querySelector("#proPayerName")?.value.trim() || "Student";
    const contact = modal.querySelector("#proPayerContact")?.value.trim() || "";
    const utr = modal.querySelector("#proUtrInput")?.value.trim() || "";
    const btn = modal.querySelector("#proSubmitUtrBtn");
    const fb = modal.querySelector("#proVerifyFeedback");
    if (!utr || utr.length < 8) {
      if (fb) fb.innerHTML = `<span style="color:#dc2626;">Please enter a valid UPI UTR / Reference number.</span>`;
      return;
    }
    if (btn) { btn.disabled = true; btn.textContent = "Submitting…"; }
    const payload = {
      uid: currentUser?.uid || "",
      email: currentUser?.email || contact,
      studentName: name,
      contact,
      planId: plan.id,
      planName: plan.name,
      amount: plan.price,
      days: plan.days,
      upiId: MERCHANT_UPI_ID,
      utrNumber: utr
    };
    const res = await submitProPaymentRequest(payload);
    const waMsg = encodeURIComponent(
      `Hello Subhajit Sir, I paid ₹${plan.price} via UPI (${MERCHANT_UPI_ID}) for ${plan.name}.\nName: ${name}\nEmail/Phone: ${contact}\nUTR Ref: ${utr}\nPlease activate my Pro Unlimited access.`
    );
    const waUrl = `https://wa.me/${MERCHANT_WHATSAPP}?text=${waMsg}`;
    if (fb) {
      fb.innerHTML = `
        <div class="pro-success-box">
          <strong>${res.ok ? "✅ Payment Request Submitted!" : "📲 Ready for Instant WhatsApp Verification"}</strong>
          <p>Your UTR <code>${esc(utr)}</code> for <strong>${esc(plan.name)} (₹${plan.price})</strong> is logged for Subhajit Sir's 1-click approval.</p>
          <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm">💬 Send Confirmation on WhatsApp (Fastest)</a>
        </div>
      `;
    }
    if (btn) { btn.disabled = false; btn.textContent = "Submitted ✓"; }
  });
}

export function initQuotaHud() {
  refreshQuotaHud();
}
