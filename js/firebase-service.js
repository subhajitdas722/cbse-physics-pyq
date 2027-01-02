/**
 * Unified Data & Auth Service v5.2 (Non-blocking Auth + Firestore + Leaderboard + Local Fallback)
 */

import {
  firebaseConfig,
  ADMIN_EMAILS,
  isFirebaseConfigured
} from "./firebase-config.js";

const LOCAL_QUESTIONS_KEY = "cbse_phy_local_questions_v2";
const LOCAL_RECORDS_KEY = "cbse_phy_local_records_v2";
const LOCAL_USER_KEY = "cbse_phy_local_user_v2";

let app = null;
let auth = null;
let db = null;
let fbAuthMod = null;
let fbFsMod = null;

export const USE_FIREBASE = isFirebaseConfigured();
let offlineFallbackActive = false;

function isCloudReady() {
  return USE_FIREBASE && !offlineFallbackActive;
}

export function enterOfflineStudyMode() {
  offlineFallbackActive = true;
  const guest = {
    uid: "offline-guest-student",
    displayName: "Offline Study Mode",
    email: "offline@cbse-physics.local",
    batch: "Class XII Physics",
    photoURL: "",
    isOfflineGuest: true
  };
  localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(guest));
  return guest;
}

export async function getFirestoreContext() {
  const ok = await ensureFirebase();
  if (!ok || !db || !fbFsMod) return null;
  return { db, fs: fbFsMod };
}

export function resetFirebaseRetry() {
  offlineFallbackActive = false;
  app = null;
  auth = null;
  db = null;
}

const FIREBASE_CDN_SOURCES = [
  {
    name: "Google gstatic CDN",
    app: "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js",
    auth: "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js",
    fs: "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js"
  },
  {
    name: "Google gstatic CDN (Retry)",
    app: "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js?retry=1",
    auth: "https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js?retry=1",
    fs: "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js?retry=1"
  },
  {
    name: "jsDelivr ESM Mirror",
    app: "https://cdn.jsdelivr.net/npm/firebase@10.12.5/app/+esm",
    auth: "https://cdn.jsdelivr.net/npm/firebase@10.12.5/auth/+esm",
    fs: "https://cdn.jsdelivr.net/npm/firebase@10.12.5/firestore/+esm"
  },
  {
    name: "esm.sh Mirror",
    app: "https://esm.sh/firebase@10.12.5/app",
    auth: "https://esm.sh/firebase@10.12.5/auth",
    fs: "https://esm.sh/firebase@10.12.5/firestore"
  }
];

async function ensureFirebase() {
  if (!isCloudReady()) return false;
  if (app) return true;

  let lastErr = null;
  for (let i = 0; i < FIREBASE_CDN_SOURCES.length; i++) {
    const cdn = FIREBASE_CDN_SOURCES[i];
    try {
      if (i === 1) await new Promise((r) => setTimeout(r, 450));
      const [appMod, authMod, fsMod] = await Promise.all([
        import(cdn.app),
        import(cdn.auth),
        import(cdn.fs)
      ]);
      fbAuthMod = authMod;
      fbFsMod = fsMod;
      app = appMod.initializeApp(firebaseConfig);
      auth = authMod.getAuth(app);
      db = fsMod.getFirestore(app);
      return true;
    } catch (err) {
      lastErr = err;
      console.warn(`[Firebase Loader] ${cdn.name} failed:`, err?.message || err);
    }
  }
  throw lastErr || new Error("Could not reach Firebase authentication servers.");
}

export async function loadStaticJsonQuestions(classLevel = "12") {
  const jsonUrl = String(classLevel) === "11"
    ? "./data/cbse_class11_physics_bank.json"
    : "./data/cbse_physics_2023_2026_website_data.json";
  const res = await fetch(jsonUrl);
  if (!res.ok) throw new Error("Could not load bundled question bank JSON.");
  const data = await res.json();

  const flat = [];
  for (const ch of data.chapters || []) {
    for (const topic of ch.topics || []) {
      for (const q of topic.questions || []) {
        flat.push({
          ...q,
          chapter_no: q.chapter_no ?? ch.chapter_no,
          chapter_name: q.chapter_name ?? ch.chapter_name,
          topic: q.topic ?? topic.topic_name,
          drive_diagram_url: q.drive_diagram_url || "",
          drive_resource_url: q.drive_resource_url || "",
          youtube_url: q.youtube_url || ""
        });
      }
    }
  }
  return { metadata: data.metadata || {}, questions: flat };
}

/**
 * Auth Subscriptions (NON-BLOCKING: immediately invokes callback(user) and syncs profile in background)
 */
export async function subscribeAuth(callback) {
  if (isCloudReady()) {
    await ensureFirebase();
    return fbAuthMod.onAuthStateChanged(auth, (user) => {
      callback(user);

      if (user) {
        const userRef = fbFsMod.doc(db, "users", user.uid);
        fbFsMod
          .setDoc(
            userRef,
            {
              uid: user.uid,
              displayName: user.displayName || user.email?.split("@")[0] || "Student",
              email: user.email || "",
              photoURL: user.photoURL || "",
              lastActiveAt: fbFsMod.serverTimestamp()
            },
            { merge: true }
          )
          .catch((err) => console.warn("Background profile sync skipped:", err.message));
      }
    });
  } else {
    const saved = localStorage.getItem(LOCAL_USER_KEY);
    callback(saved ? JSON.parse(saved) : null);
    return () => {};
  }
}

export async function signInWithGoogle() {
  if (isCloudReady()) {
    await ensureFirebase();
    const provider = new fbAuthMod.GoogleAuthProvider();
    const result = await fbAuthMod.signInWithPopup(auth, provider);
    return result.user;
  } else {
    const demoUser = {
      uid: "local-demo-student",
      displayName: "Demo Student / Teacher",
      email: ADMIN_EMAILS[0] || "demo@example.com",
      batch: "Class XII — Batch A",
      photoURL: ""
    };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(demoUser));
    return demoUser;
  }
}

export async function signUpWithEmail({ name, batch = "", email, password }) {
  if (isCloudReady()) {
    await ensureFirebase();
    const cred = await fbAuthMod.createUserWithEmailAndPassword(auth, email, password);
    if (name) {
      await fbAuthMod.updateProfile(cred.user, { displayName: name });
    }
    const userRef = fbFsMod.doc(db, "users", cred.user.uid);
    fbFsMod
      .setDoc(
        userRef,
        {
          uid: cred.user.uid,
          displayName: name || email.split("@")[0],
          email,
          batch: batch || "",
          createdAt: fbFsMod.serverTimestamp(),
          lastActiveAt: fbFsMod.serverTimestamp()
        },
        { merge: true }
      )
      .catch(() => {});
    return cred.user;
  } else {
    const demoUser = {
      uid: "local-" + email.toLowerCase().replace(/[^a-z0-9]/g, ""),
      displayName: name || email.split("@")[0],
      email,
      batch,
      photoURL: ""
    };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(demoUser));
    return demoUser;
  }
}

export async function signInWithEmail(email, password) {
  if (isCloudReady()) {
    await ensureFirebase();
    const cred = await fbAuthMod.signInWithEmailAndPassword(auth, email, password);
    return cred.user;
  } else {
    const demoUser = {
      uid: "local-" + email.toLowerCase().replace(/[^a-z0-9]/g, ""),
      displayName: email.split("@")[0],
      email,
      photoURL: ""
    };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(demoUser));
    return demoUser;
  }
}

export async function sendPasswordReset(email) {
  if (isCloudReady()) {
    await ensureFirebase();
    await fbAuthMod.sendPasswordResetEmail(auth, email);
  }
}

export async function signOutUser() {
  if (isCloudReady()) {
    await ensureFirebase();
    await fbAuthMod.signOut(auth);
  } else {
    localStorage.removeItem(LOCAL_USER_KEY);
  }
}

export function isAdminUser(user) {
  if (!isCloudReady()) return true;
  if (!user || !user.email) return false;
  return ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(user.email.toLowerCase());
}

/**
 * Questions CRUD
 */
export async function fetchAllQuestions(classLevel = "12") {
  if (String(classLevel) === "11") {
    const staticData11 = await loadStaticJsonQuestions("11");
    return { source: "Class XI Starter Bank", questions: staticData11.questions };
  }
  if (isCloudReady()) {
    await ensureFirebase();
    try {
      const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "questions"));
      if (!snap.empty) {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        list.sort(sortQuestions);
        return { source: "Cloud Live", questions: list };
      }
    } catch (err) {
      console.warn("Firestore read fallback:", err.message);
    }
    const staticData = await loadStaticJsonQuestions();
    return { source: "Bundled Bank", questions: staticData.questions };
  } else {
    const cached = localStorage.getItem(LOCAL_QUESTIONS_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      parsed.sort(sortQuestions);
      return { source: "Local Edits", questions: parsed };
    }
    const staticData = await loadStaticJsonQuestions();
    return { source: "Bundled Bank", questions: staticData.questions };
  }
}

export async function saveQuestion(questionObj, editorEmail = "") {
  const clean = {
    ...questionObj,
    chapter_no: Number(questionObj.chapter_no) || 1,
    year: Number(questionObj.year) || 2026,
    marks: Number(questionObj.marks) || 1,
    q_no: Number(questionObj.q_no) || 1,
    youtube_url: (questionObj.youtube_url || "").trim(),
    updatedBy: editorEmail,
    updatedAt: new Date().toISOString()
  };

  if (isCloudReady()) {
    await ensureFirebase();
    await fbFsMod.setDoc(fbFsMod.doc(db, "questions", clean.id), clean, { merge: true });
  } else {
    const { questions } = await fetchAllQuestions();
    const idx = questions.findIndex((q) => q.id === clean.id);
    if (idx >= 0) questions[idx] = clean;
    else questions.unshift(clean);
    localStorage.setItem(LOCAL_QUESTIONS_KEY, JSON.stringify(questions));
  }
  return clean;
}

export async function deleteQuestion(questionId) {
  if (isCloudReady()) {
    await ensureFirebase();
    await fbFsMod.deleteDoc(fbFsMod.doc(db, "questions", questionId));
  } else {
    const { questions } = await fetchAllQuestions();
    localStorage.setItem(
      LOCAL_QUESTIONS_KEY,
      JSON.stringify(questions.filter((q) => q.id !== questionId))
    );
  }
}

export async function seedQuestionsFromJson(onProgress = () => {}) {
  const { questions } = await loadStaticJsonQuestions();
  if (!isCloudReady()) {
    localStorage.setItem(LOCAL_QUESTIONS_KEY, JSON.stringify(questions));
    onProgress(questions.length, questions.length);
    return questions.length;
  }

  await ensureFirebase();
  const CHUNK_SIZE = 400;
  let uploaded = 0;
  for (let i = 0; i < questions.length; i += CHUNK_SIZE) {
    const batch = fbFsMod.writeBatch(db);
    for (const q of questions.slice(i, i + CHUNK_SIZE)) {
      batch.set(
        fbFsMod.doc(db, "questions", q.id),
        { ...q, seededAt: new Date().toISOString() },
        { merge: true }
      );
    }
    await batch.commit();
    uploaded += Math.min(CHUNK_SIZE, questions.length - i);
    onProgress(uploaded, questions.length);
  }
  return uploaded;
}

/**
 * Student Records
 */
export async function fetchUserRecords(uid) {
  if (!uid) return {};
  if (isCloudReady()) {
    await ensureFirebase();
    try {
      const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "users", uid, "attempts"));
      const map = {};
      snap.forEach((docSnap) => {
        map[docSnap.id] = docSnap.data();
      });
      return map;
    } catch (err) {
      console.warn("Could not read attempts:", err.message);
      return {};
    }
  } else {
    const raw = localStorage.getItem(LOCAL_RECORDS_KEY);
    return raw ? JSON.parse(raw) : {};
  }
}

export async function saveUserRecord(uid, questionId, patch, summaryCounts = null) {
  if (!uid) return;
  const payload = { questionId, ...patch, updatedAt: new Date().toISOString() };

  if (isCloudReady()) {
    await ensureFirebase();
    await fbFsMod.setDoc(
      fbFsMod.doc(db, "users", uid, "attempts", questionId),
      payload,
      { merge: true }
    );
    if (summaryCounts) {
      await fbFsMod.setDoc(
        fbFsMod.doc(db, "users", uid),
        {
          solvedCount: summaryCounts.solvedCount,
          reviseCount: summaryCounts.reviseCount,
          bookmarkCount: summaryCounts.bookmarkCount,
          mcqCorrect: summaryCounts.mcqCorrect || 0,
          mcqAttempted: summaryCounts.mcqAttempted || 0,
          streakDays: summaryCounts.streakDays || 1,
          predictedScore: summaryCounts.predictedScore || 0,
          errorSummary: summaryCounts.errorSummary || {},
          lastActiveAt: fbFsMod.serverTimestamp()
        },
        { merge: true }
      );
    }
  } else {
    const map = await fetchUserRecords(uid);
    map[questionId] = { ...(map[questionId] || {}), ...payload };
    localStorage.setItem(LOCAL_RECORDS_KEY, JSON.stringify(map));
  }
}

export async function fetchAllStudents() {
  if (isCloudReady()) {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "users"));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: d.id,
        displayName: data.displayName || "Student",
        email: data.email || "",
        batch: data.batch || "—",
        solvedCount: data.solvedCount || 0,
        reviseCount: data.reviseCount || 0,
        bookmarkCount: data.bookmarkCount || 0,
        mcqCorrect: data.mcqCorrect || 0,
        mcqAttempted: data.mcqAttempted || 0,
        streakDays: data.streakDays || 1,
        predictedScore: data.predictedScore || 0,
        lastActive: data.lastActiveAt?.toDate
          ? data.lastActiveAt.toDate().toLocaleString()
          : "—"
      };
    });
  } else {
    const records = await fetchUserRecords("local-demo-student");
    const vals = Object.values(records);
    const solved = vals.filter((r) => r.status === "solved").length;
    return [
      {
        uid: "local-demo-student",
        displayName: "Local Preview User",
        email: ADMIN_EMAILS[0] || "demo@example.com",
        batch: "Local Preview",
        solvedCount: solved,
        reviseCount: vals.filter((r) => r.status === "revise").length,
        bookmarkCount: vals.filter((r) => r.bookmarked).length,
        mcqCorrect: vals.filter((r) => r.mcqCorrect === true).length,
        mcqAttempted: vals.filter((r) => typeof r.mcqChoice === "string").length,
        streakDays: 1,
        predictedScore: Math.min(70, Math.round((solved / 284) * 70)),
        lastActive: new Date().toLocaleString()
      }
    ];
  }
}

export async function fetchLeaderboard(currentUserSummary = null) {
  if (isCloudReady()) {
    try {
      const all = await fetchAllStudents();
      return all
        .sort((a, b) => (b.solvedCount || 0) - (a.solvedCount || 0) || (b.predictedScore || 0) - (a.predictedScore || 0))
        .slice(0, 8);
    } catch {
      // Firestore security rules may restrict non-admins from reading /users collection
      if (currentUserSummary) return [currentUserSummary];
      return [];
    }
  } else {
    const selfRow = currentUserSummary || {
      uid: "local-demo-student",
      displayName: "You (Local Preview)",
      batch: "Class XII — Batch A",
      solvedCount: 0,
      predictedScore: 0,
      streakDays: 1
    };
    return [selfRow];
  }
}

function sortQuestions(a, b) {
  if ((a.chapter_no || 0) !== (b.chapter_no || 0)) return (a.chapter_no || 0) - (b.chapter_no || 0);
  if ((a.topic || "") !== (b.topic || "")) return (a.topic || "").localeCompare(b.topic || "");
  if ((b.year || 0) !== (a.year || 0)) return (b.year || 0) - (a.year || 0);
  return (a.q_no || 0) - (b.q_no || 0);
}


/**
 * Per-Question Doubt Room (Firestore subcollection questions/{qid}/doubts + Local Fallback)
 */
const LOCAL_DOUBTS_KEY = "cbse_phy_local_doubts_v52";

function readLocalDoubtsMap() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_DOUBTS_KEY) || "{}");
  } catch {
    return {};
  }
}

function writeLocalDoubtsMap(map) {
  localStorage.setItem(LOCAL_DOUBTS_KEY, JSON.stringify(map));
}

function sortDoubts(list) {
  return [...list].sort((a, b) => {
    if (Boolean(b.pinned) !== Boolean(a.pinned)) return b.pinned ? 1 : -1;
    const upDiff = (b.upvotes?.length || 0) - (a.upvotes?.length || 0);
    if (upDiff !== 0) return upDiff;
    return String(b.createdAt || "").localeCompare(String(a.createdAt || ""));
  });
}

export async function fetchQuestionDoubts(questionId) {
  if (!questionId) return [];
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      const snap = await fbFsMod.getDocs(
        fbFsMod.collection(db, "questions", questionId, "doubts")
      );
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      return sortDoubts(list);
    } catch (err) {
      console.warn("Firestore doubts fallback:", err.message);
    }
  }
  const map = readLocalDoubtsMap();
  return sortDoubts(map[questionId] || []);
}

export async function postQuestionDoubt(questionId, { uid, authorName, isAdmin = false, text }) {
  const cleanText = String(text || "").trim();
  if (!questionId || !cleanText) return null;
  const doubtObj = {
    id: "d_" + Date.now() + "_" + Math.random().toString(36).slice(2, 7),
    questionId,
    uid: uid || "guest",
    authorName: authorName || "Student",
    isAdmin: Boolean(isAdmin),
    pinned: Boolean(isAdmin),
    upvotes: [],
    text: cleanText,
    createdAt: new Date().toISOString()
  };

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(
        fbFsMod.doc(db, "questions", questionId, "doubts", doubtObj.id),
        doubtObj
      );
      return doubtObj;
    } catch (err) {
      console.warn("Firestore doubt write fallback:", err.message);
    }
  }
  const map = readLocalDoubtsMap();
  map[questionId] = [doubtObj, ...(map[questionId] || [])];
  writeLocalDoubtsMap(map);
  return doubtObj;
}

export async function togglePinDoubt(questionId, doubtId, nextPinned) {
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(
        fbFsMod.doc(db, "questions", questionId, "doubts", doubtId),
        { pinned: Boolean(nextPinned) },
        { merge: true }
      );
      return true;
    } catch (err) {
      console.warn("Firestore doubt pin fallback:", err.message);
    }
  }
  const map = readLocalDoubtsMap();
  map[questionId] = (map[questionId] || []).map((d) =>
    d.id === doubtId ? { ...d, pinned: Boolean(nextPinned) } : d
  );
  writeLocalDoubtsMap(map);
  return true;
}

export async function upvoteDoubt(questionId, doubtId, uid) {
  if (!uid) return;
  const list = await fetchQuestionDoubts(questionId);
  const target = list.find((d) => d.id === doubtId);
  if (!target) return;
  const set = new Set(target.upvotes || []);
  if (set.has(uid)) set.delete(uid);
  else set.add(uid);
  const nextUpvotes = [...set];

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(
        fbFsMod.doc(db, "questions", questionId, "doubts", doubtId),
        { upvotes: nextUpvotes },
        { merge: true }
      );
      return nextUpvotes;
    } catch (err) {
      console.warn("Firestore doubt upvote fallback:", err.message);
    }
  }
  const map = readLocalDoubtsMap();
  map[questionId] = (map[questionId] || []).map((d) =>
    d.id === doubtId ? { ...d, upvotes: nextUpvotes } : d
  );
  writeLocalDoubtsMap(map);
  return nextUpvotes;
}

export async function deleteQuestionDoubt(questionId, doubtId) {
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.deleteDoc(fbFsMod.doc(db, "questions", questionId, "doubts", doubtId));
      return true;
    } catch (err) {
      console.warn("Firestore doubt delete fallback:", err.message);
    }
  }
  const map = readLocalDoubtsMap();
  map[questionId] = (map[questionId] || []).filter((d) => d.id !== doubtId);
  writeLocalDoubtsMap(map);
  return true;
}


/**
 * Shared Cloud Cache for Per-Question AI Solutions (v5.5)
 * Fails silently if Firestore rules are not yet updated, letting localStorage handle instant cache.
 */
export async function fetchCloudAiSolution(questionId) {
  if (!USE_FIREBASE || !questionId) return null;
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDoc(fbFsMod.doc(db, "ai_solutions", String(questionId)));
    if (snap.exists()) {
      const data = snap.data();
      if (data?.text) return { text: data.text, savedAt: data.savedAt || "" };
    }
  } catch {
    // ignore permission or offline errors
  }
  return null;
}

export async function saveCloudAiSolution(questionId, text) {
  if (!USE_FIREBASE || !questionId || !text) return;
  try {
    await ensureFirebase();
    await fbFsMod.setDoc(
      fbFsMod.doc(db, "ai_solutions", String(questionId)),
      {
        text: String(text),
        savedAt: new Date().toISOString()
      },
      { merge: true }
    );
  } catch {
    // ignore permission or offline errors
  }
}


/* ============================================================================
   AI CUSTOM EXAM SUBMISSIONS & ADMIN VERIFICATION QUEUE (v5.7)
   ============================================================================ */
const LOCAL_EXAM_SUBS_KEY = "cbse_phy_exam_submissions_v57";

function readLocalExamSubmissions() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_EXAM_SUBS_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocalExamSubmissions(list) {
  try {
    localStorage.setItem(LOCAL_EXAM_SUBS_KEY, JSON.stringify(list.slice(0, 25)));
  } catch {
    // If quota exceeded, trim oldest copyImages from older entries
    const trimmed = list.slice(0, 10).map((item, idx) =>
      idx > 2 ? { ...item, copyImages: (item.copyImages || []).slice(0, 1) } : item
    );
    try {
      localStorage.setItem(LOCAL_EXAM_SUBS_KEY, JSON.stringify(trimmed));
    } catch {
      // ignore
    }
  }
}

export async function saveExamSubmission(submissionObj) {
  const id = submissionObj.id || `sub_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const clean = {
    ...submissionObj,
    id,
    status: submissionObj.status || "pending_admin",
    submittedAt: submissionObj.submittedAt || new Date().toISOString()
  };

  // Always save locally for instant UI feedback
  const localList = readLocalExamSubmissions().filter((s) => s.id !== id);
  localList.unshift(clean);
  writeLocalExamSubmissions(localList);

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(fbFsMod.doc(db, "exam_submissions", id), clean, { merge: true });
    } catch (err) {
      console.warn("Firestore exam_submissions write fallback:", err.message);
    }
  }
  return clean;
}

export async function fetchStudentExamSubmissions(uid) {
  const localList = readLocalExamSubmissions().filter((s) => !uid || s.uid === uid || s.uid === "guest");
  if (!USE_FIREBASE || !uid) {
    return localList.sort((a, b) => String(b.submittedAt || "").localeCompare(String(a.submittedAt || "")));
  }
  try {
    await ensureFirebase();
    const q = fbFsMod.query(
      fbFsMod.collection(db, "exam_submissions"),
      fbFsMod.where("uid", "==", uid)
    );
    const snap = await fbFsMod.getDocs(q);
    const cloudMap = new Map();
    snap.forEach((d) => cloudMap.set(d.id, { id: d.id, ...d.data() }));
    // Merge local entries not yet synced to cloud
    for (const loc of localList) {
      if (!cloudMap.has(loc.id)) cloudMap.set(loc.id, loc);
    }
    return [...cloudMap.values()].sort((a, b) =>
      String(b.submittedAt || "").localeCompare(String(a.submittedAt || ""))
    );
  } catch (err) {
    console.warn("Firestore student exam_submissions read fallback:", err.message);
    return localList;
  }
}

export async function fetchAllExamSubmissions() {
  const localList = readLocalExamSubmissions();
  if (!isCloudReady()) {
    return localList.sort((a, b) => String(b.submittedAt || "").localeCompare(String(a.submittedAt || "")));
  }
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "exam_submissions"));
    const map = new Map();
    snap.forEach((d) => map.set(d.id, { id: d.id, ...d.data() }));
    for (const loc of localList) {
      if (!map.has(loc.id)) map.set(loc.id, loc);
    }
    return [...map.values()].sort((a, b) =>
      String(b.submittedAt || "").localeCompare(String(a.submittedAt || ""))
    );
  } catch (err) {
    console.warn("Firestore all exam_submissions read fallback:", err.message);
    return localList;
  }
}

export async function verifyAndReleaseExamSubmission(submissionId, verifiedPatch) {
  const patch = {
    ...verifiedPatch,
    status: "verified",
    verifiedAt: new Date().toISOString()
  };

  // Update local copy if present
  const localList = readLocalExamSubmissions();
  const idx = localList.findIndex((s) => s.id === submissionId);
  if (idx >= 0) {
    localList[idx] = { ...localList[idx], ...patch };
    writeLocalExamSubmissions(localList);
  }

  if (isCloudReady()) {
    await ensureFirebase();
    await fbFsMod.setDoc(fbFsMod.doc(db, "exam_submissions", submissionId), patch, { merge: true });
  }
  return patch;
}


/* ============================================================================
   AUTO-GROWING AI QUESTION BANK VAULT (v5.8)
   Saves every AI-generated exam question silently in the background with
   deterministic fingerprint deduplication (Firestore + localStorage).
   ============================================================================ */
const LOCAL_AI_BANK_KEY = "cbse_phy_ai_qbank_v58";

export function normalizeQuestionFingerprint(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/<[^>]+>/g, " ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function quickHashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return "aiq_" + (h >>> 0).toString(36);
}

function readLocalAiBank() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_AI_BANK_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocalAiBank(list) {
  try {
    localStorage.setItem(LOCAL_AI_BANK_KEY, JSON.stringify(list));
  } catch {
    // ignore storage quota errors
  }
}

export async function saveGeneratedQuestionsToBank(questionsList = [], meta = {}) {
  if (!Array.isArray(questionsList) || !questionsList.length) return 0;

  const localBank = readLocalAiBank();
  const existingIds = new Set(localBank.map((q) => q.id));
  const existingPrints = new Set(localBank.map((q) => q.fingerprint || normalizeQuestionFingerprint(q.text)));

  const toSave = [];
  for (const q of questionsList) {
    const fp = normalizeQuestionFingerprint(q.text);
    if (!fp || fp.length < 18) continue;
    const id = quickHashStr(`ch${q.chapterNo || 1}_${q.marks || 1}_${fp.slice(0, 140)}`);
    if (existingIds.has(id) || existingPrints.has(fp)) continue;

    const record = {
      id,
      fingerprint: fp,
      chapter_no: Number(q.chapterNo) || 1,
      marks: Number(q.marks) || 1,
      section: String(q.section || (Number(q.marks) === 1 ? "A" : "B")).toUpperCase(),
      q_type: String(q.type || (Number(q.marks) === 1 ? "mcq" : "subjective")).toLowerCase(),
      text: String(q.text || ""),
      options: Array.isArray(q.options) ? q.options : [],
      correctOption: String(q.correctOption || ""),
      diagramType: String(q.diagramType || "none"),
      markingScheme: String(q.markingScheme || ""),
      source: meta.source || "AI Competency Paper",
      createdAt: new Date().toISOString()
    };
    existingIds.add(id);
    existingPrints.add(fp);
    localBank.unshift(record);
    toSave.push(record);
  }

  if (toSave.length) {
    writeLocalAiBank(localBank);
    if (isCloudReady()) {
      try {
        await ensureFirebase();
        await Promise.all(
          toSave.map((item) =>
            fbFsMod.setDoc(fbFsMod.doc(db, "ai_question_bank", item.id), item, { merge: true }).catch(() => {})
          )
        );
      } catch {
        // fail silently so background save never interrupts the user
      }
    }
  }
  return toSave.length;
}

export async function fetchAllAiBankQuestions() {
  const localList = readLocalAiBank();
  if (!isCloudReady()) return localList;
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "ai_question_bank"));
    const map = new Map();
    snap.forEach((d) => map.set(d.id, { id: d.id, ...d.data() }));
    for (const loc of localList) {
      if (!map.has(loc.id)) map.set(loc.id, loc);
    }
    return [...map.values()].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  } catch {
    return localList;
  }
}

export async function deleteAiBankQuestion(qId) {
  if (!qId) return;
  const next = readLocalAiBank().filter((q) => q.id !== qId);
  writeLocalAiBank(next);
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.deleteDoc(fbFsMod.doc(db, "ai_question_bank", qId));
    } catch {
      // ignore
    }
  }
}

/* ============================================================================
   SAVED COMPETENCY QUESTION PAPERS BY Q.P. CODE (v5.9)
   ============================================================================ */
const LOCAL_SAVED_PAPERS_KEY = "cbse_phy_saved_papers_v59";

function readLocalSavedPapers() {
  try {
    const raw = localStorage.getItem(LOCAL_SAVED_PAPERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalSavedPapers(list) {
  try {
    localStorage.setItem(LOCAL_SAVED_PAPERS_KEY, JSON.stringify((list || []).slice(0, 60)));
  } catch {
    // ignore storage quota
  }
}

export async function saveGeneratedPaper(paperObj, user = null) {
  if (!paperObj?.qpCode) return paperObj;
  const qpCode = String(paperObj.qpCode).trim().toUpperCase();
  const payload = {
    ...paperObj,
    qpCode,
    uid: user?.uid || paperObj.uid || "local",
    studentName: user?.displayName || paperObj.studentName || "Student",
    studentEmail: user?.email || paperObj.studentEmail || "",
    submitted: Boolean(paperObj.submitted),
    updatedAt: new Date().toISOString()
  };

  const localList = readLocalSavedPapers().filter((p) => p.qpCode !== qpCode);
  localList.unshift(payload);
  writeLocalSavedPapers(localList);

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(fbFsMod.doc(db, "generated_papers", qpCode), payload, { merge: true });
    } catch {
      // local backup already saved
    }
  }
  return payload;
}

export async function fetchGeneratedPaperByCode(qpCode) {
  const code = String(qpCode || "").trim().toUpperCase();
  if (!code) return null;
  const localMatch = readLocalSavedPapers().find((p) => String(p.qpCode || "").toUpperCase() === code) || null;
  if (!isCloudReady()) return localMatch;
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDoc(fbFsMod.doc(db, "generated_papers", code));
    if (snap.exists()) {
      return { qpCode: snap.id, ...snap.data() };
    }
  } catch {
    // fallback to local
  }
  return localMatch;
}

export async function fetchUserGeneratedPapers(uid) {
  const localList = readLocalSavedPapers();
  if (!USE_FIREBASE || !uid) return localList;
  try {
    await ensureFirebase();
    const q = fbFsMod.query(fbFsMod.collection(db, "generated_papers"), fbFsMod.where("uid", "==", uid));
    const snap = await fbFsMod.getDocs(q);
    const map = new Map();
    snap.forEach((d) => map.set(d.id, { qpCode: d.id, ...d.data() }));
    for (const loc of localList) {
      if (loc.qpCode && !map.has(loc.qpCode)) map.set(loc.qpCode, loc);
    }
    return [...map.values()].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  } catch {
    return localList;
  }
}

/* ============================================================================
   DAILY TOPIC-WISE BOARD THEORY HUB (v5.9)
   ============================================================================ */
const LOCAL_THEORY_TOPICS_KEY = "cbse_phy_cloud_theory_v59";

function readLocalCloudTheory() {
  try {
    const raw = localStorage.getItem(LOCAL_THEORY_TOPICS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeLocalCloudTheory(list) {
  try {
    localStorage.setItem(LOCAL_THEORY_TOPICS_KEY, JSON.stringify((list || []).slice(0, 200)));
  } catch {
    // ignore
  }
}

export async function fetchCloudTheoryTopics() {
  const localList = readLocalCloudTheory();
  if (!isCloudReady()) return localList;
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "theory_topics"));
    const map = new Map();
    snap.forEach((d) => map.set(d.id, { id: d.id, ...d.data() }));
    for (const loc of localList) {
      if (loc.id && !map.has(loc.id)) map.set(loc.id, loc);
    }
    return [...map.values()];
  } catch {
    return localList;
  }
}

export async function saveTheoryTopicsBatch(topicsArray = [], adminEmail = "") {
  if (!Array.isArray(topicsArray) || !topicsArray.length) return 0;
  const now = new Date().toISOString();
  const localMap = new Map(readLocalCloudTheory().map((t) => [t.id, t]));
  const prepared = [];

  for (const raw of topicsArray) {
    if (!raw?.title) continue;
    const id = String(raw.id || `ch${raw.chapterNo || 1}_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
    const docObj = {
      id,
      chapterNo: Number(raw.chapterNo) || 1,
      chapterName: String(raw.chapterName || ""),
      topicCode: String(raw.topicCode || ""),
      title: String(raw.title).trim(),
      dayBatch: String(raw.dayBatch || now.slice(0, 10)),
      priority: String(raw.priority || "High-Yield 2027"),
      ncertRef: String(raw.ncertRef || "NCERT Class XII"),
      diagramType: String(raw.diagramType || "none"),
      diagramCaption: String(raw.diagramCaption || ""),
      conceptSummary: String(raw.conceptSummary || ""),
      keyPoints: Array.isArray(raw.keyPoints) ? raw.keyPoints : [],
      formulas: Array.isArray(raw.formulas) ? raw.formulas : [],
      boardTrap: String(raw.boardTrap || ""),
      pyqKeywords: Array.isArray(raw.pyqKeywords) ? raw.pyqKeywords : [],
      publishedBy: adminEmail || "Subhajit Das",
      updatedAt: now
    };
    localMap.set(id, docObj);
    prepared.push(docObj);
  }

  writeLocalCloudTheory([...localMap.values()]);

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      for (const item of prepared) {
        await fbFsMod.setDoc(fbFsMod.doc(db, "theory_topics", item.id), item, { merge: true });
      }
    } catch {
      // local saved
    }
  }
  return prepared.length;
}

export async function deleteTheoryTopic(topicId) {
  if (!topicId) return;
  const next = readLocalCloudTheory().filter((t) => t.id !== topicId);
  writeLocalCloudTheory(next);
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.deleteDoc(fbFsMod.doc(db, "theory_topics", topicId));
    } catch {
      // ignore
    }
  }
}


/* ============================================================================
   TEACHER CUSTOM VERIFIED DIAGRAMS (AI LABEL-LOCK CMS · v7.5)
   ============================================================================ */
const LOCAL_CUSTOM_DIAGS_KEY = "cbse_phy_custom_diagrams_v1";

function readLocalCustomDiagrams() {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_CUSTOM_DIAGS_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocalCustomDiagrams(list) {
  try {
    localStorage.setItem(LOCAL_CUSTOM_DIAGS_KEY, JSON.stringify(list || []));
  } catch {
    // ignore quota error
  }
}

export async function fetchCustomDiagrams() {
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "custom_diagrams"));
      const items = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      if (items.length) {
        writeLocalCustomDiagrams(items);
        return items;
      }
    } catch {
      // fall back to local
    }
  }
  return readLocalCustomDiagrams();
}

export async function saveCustomDiagram(item) {
  const id = String(item.id || `cdiag_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`);
  const docObj = {
    id,
    title: String(item.title || "Teacher Diagram").trim(),
    keywords: Array.isArray(item.keywords)
      ? item.keywords
      : String(item.keywords || "").split(",").map((k) => k.trim().toLowerCase()).filter(Boolean),
    labels: String(item.labels || "").trim(),
    caption: String(item.caption || "").trim(),
    imageUrl: String(item.imageUrl || "").trim(),
    updatedAt: new Date().toISOString()
  };

  const localList = readLocalCustomDiagrams().filter((x) => x.id !== id);
  localList.unshift(docObj);
  writeLocalCustomDiagrams(localList);

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(fbFsMod.doc(db, "custom_diagrams", id), docObj, { merge: true });
    } catch {
      // local saved
    }
  }
  return docObj;
}

export async function deleteCustomDiagram(id) {
  if (!id) return;
  writeLocalCustomDiagrams(readLocalCustomDiagrams().filter((x) => x.id !== id));
  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.deleteDoc(fbFsMod.doc(db, "custom_diagrams", id));
    } catch {
      // ignore
    }
  }
}

// ============================================================================
// v13.0: PRO UNLIMITED ACCESS & UPI PAYMENT VERIFICATION (8293435307@upi)
// ============================================================================
const LOCAL_PRO_REQS_KEY = "cbse_phy_v13_local_pro_reqs";

function readLocalProReqs() {
  try { return JSON.parse(localStorage.getItem(LOCAL_PRO_REQS_KEY) || "[]"); }
  catch { return []; }
}

function writeLocalProReqs(arr) {
  try { localStorage.setItem(LOCAL_PRO_REQS_KEY, JSON.stringify(arr.slice(0, 100))); }
  catch {}
}

export async function fetchUserProStatus(uid) {
  if (!uid || !isCloudReady()) return null;
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDoc(fbFsMod.doc(db, "pro_users", uid));
    return snap.exists() ? snap.data() : null;
  } catch {
    return null;
  }
}

export async function submitProPaymentRequest(payload) {
  const id = `upi_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
  const docObj = {
    id,
    ...payload,
    status: "pending",
    createdAt: new Date().toISOString()
  };
  const local = readLocalProReqs();
  local.unshift(docObj);
  writeLocalProReqs(local);

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(fbFsMod.doc(db, "pro_payments", id), docObj, { merge: true });
      return { ok: true, id, cloud: true };
    } catch {
      return { ok: true, id, cloud: false };
    }
  }
  return { ok: true, id, cloud: false };
}

export async function fetchAllProPaymentRequests() {
  const local = readLocalProReqs();
  if (!isCloudReady()) return local;
  try {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "pro_payments"));
    const cloud = [];
    snap.forEach((d) => cloud.push({ id: d.id, ...d.data() }));
    const merged = new Map();
    [...local, ...cloud].forEach((r) => merged.set(r.id, r));
    return [...merged.values()].sort((a, b) => String(b.createdAt || "").localeCompare(String(a.createdAt || "")));
  } catch {
    return local;
  }
}

export async function reviewProPaymentRequest(reqId, { status, uid, planName, days, reviewerEmail }) {
  const nowIso = new Date().toISOString();
  const expiresAt = status === "approved"
    ? new Date(Date.now() + Number(days || 30) * 86400000).toISOString()
    : null;

  const local = readLocalProReqs().map((r) =>
    r.id === reqId ? { ...r, status, reviewedAt: nowIso, reviewedBy: reviewerEmail || "admin", expiresAt } : r
  );
  writeLocalProReqs(local);

  if (isCloudReady()) {
    try {
      await ensureFirebase();
      await fbFsMod.setDoc(
        fbFsMod.doc(db, "pro_payments", reqId),
        { status, reviewedAt: nowIso, reviewedBy: reviewerEmail || "admin", expiresAt },
        { merge: true }
      );
      if (status === "approved" && uid) {
        await fbFsMod.setDoc(
          fbFsMod.doc(db, "pro_users", uid),
          {
            isPro: true,
            planName: planName || "Pro Unlimited",
            expiresAt,
            approvedAt: nowIso,
            approvedBy: reviewerEmail || "admin"
          },
          { merge: true }
        );
      }
      return { ok: true, expiresAt };
    } catch (e) {
      return { ok: false, error: e?.message || "Cloud error" };
    }
  }
  return { ok: true, expiresAt };
}
