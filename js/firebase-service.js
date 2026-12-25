/**
 * Unified Data & Auth Service (Firebase + Automatic Local Preview Fallback)
 * -------------------------------------------------------------------------
 * - When js/firebase-config.js has real Firebase keys:
 *     Uses Firebase Auth (Google Sign-In) + Cloud Firestore for live questions
 *     and per-student attempt records.
 * - Before Firebase keys are added:
 *     Automatically loads the bundled JSON + saves edits & student records in
 *     browser localStorage so everything is testable immediately.
 */

import {
  firebaseConfig,
  ADMIN_EMAILS,
  isFirebaseConfigured
} from "./firebase-config.js";

const LOCAL_QUESTIONS_KEY = "cbse_phy_local_questions_v1";
const LOCAL_RECORDS_KEY = "cbse_phy_local_records_v1";
const LOCAL_USER_KEY = "cbse_phy_local_user_v1";

let app = null;
let auth = null;
let db = null;
let fbAuthMod = null;
let fbFsMod = null;

export const USE_FIREBASE = isFirebaseConfigured();

async function ensureFirebase() {
  if (!USE_FIREBASE) return false;
  if (app) return true;

  const [appMod, authMod, fsMod] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/10.12.5/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js")
  ]);

  fbAuthMod = authMod;
  fbFsMod = fsMod;
  app = appMod.initializeApp(firebaseConfig);
  auth = authMod.getAuth(app);
  db = fsMod.getFirestore(app);
  return true;
}

/**
 * Loads the bundled static JSON and flattens chapter -> topic -> questions
 * into an array of question objects.
 */
export async function loadStaticJsonQuestions() {
  const res = await fetch("./data/cbse_physics_2023_2026_website_data.json");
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
          drive_resource_url: q.drive_resource_url || ""
        });
      }
    }
  }
  return { metadata: data.metadata || {}, questions: flat };
}

/**
 * Auth helpers
 */
export async function subscribeAuth(callback) {
  if (USE_FIREBASE) {
    await ensureFirebase();
    return fbAuthMod.onAuthStateChanged(auth, async (user) => {
      if (user) {
        // Ensure student profile exists in users/{uid}
        try {
          const userRef = fbFsMod.doc(db, "users", user.uid);
          await fbFsMod.setDoc(
            userRef,
            {
              uid: user.uid,
              displayName: user.displayName || "Student",
              email: user.email || "",
              photoURL: user.photoURL || "",
              lastActiveAt: fbFsMod.serverTimestamp()
            },
            { merge: true }
          );
        } catch (err) {
          console.warn("Could not update user profile doc:", err.message);
        }
      }
      callback(user);
    });
  } else {
    const saved = localStorage.getItem(LOCAL_USER_KEY);
    const user = saved ? JSON.parse(saved) : null;
    callback(user);
    return () => {};
  }
}

export async function signInWithGoogle() {
  if (USE_FIREBASE) {
    await ensureFirebase();
    const provider = new fbAuthMod.GoogleAuthProvider();
    const result = await fbAuthMod.signInWithPopup(auth, provider);
    return result.user;
  } else {
    const demoUser = {
      uid: "local-demo-student",
      displayName: "Demo Student / Teacher",
      email: ADMIN_EMAILS[0] || "demo@example.com",
      photoURL: ""
    };
    localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(demoUser));
    return demoUser;
  }
}

export async function signOutUser() {
  if (USE_FIREBASE) {
    await ensureFirebase();
    await fbAuthMod.signOut(auth);
  } else {
    localStorage.removeItem(LOCAL_USER_KEY);
  }
}

export function isAdminUser(user) {
  if (!USE_FIREBASE) return true; // Local preview mode allows testing admin UI
  if (!user || !user.email) return false;
  return ADMIN_EMAILS.map((e) => e.toLowerCase()).includes(
    user.email.toLowerCase()
  );
}

/**
 * Questions CRUD
 */
export async function fetchAllQuestions() {
  if (USE_FIREBASE) {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "questions"));
    if (!snap.empty) {
      const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
      list.sort(sortQuestions);
      return { source: "firestore", questions: list };
    }
    // Fallback to static JSON if Firestore hasn't been seeded yet
    const staticData = await loadStaticJsonQuestions();
    return { source: "static-fallback", questions: staticData.questions };
  } else {
    const cached = localStorage.getItem(LOCAL_QUESTIONS_KEY);
    if (cached) {
      const parsed = JSON.parse(cached);
      parsed.sort(sortQuestions);
      return { source: "local-storage", questions: parsed };
    }
    const staticData = await loadStaticJsonQuestions();
    return { source: "static-json", questions: staticData.questions };
  }
}

export async function saveQuestion(questionObj, editorEmail = "") {
  const clean = {
    ...questionObj,
    chapter_no: Number(questionObj.chapter_no) || 1,
    year: Number(questionObj.year) || 2026,
    marks: Number(questionObj.marks) || 1,
    q_no: Number(questionObj.q_no) || 1,
    updatedBy: editorEmail,
    updatedAt: new Date().toISOString()
  };

  if (USE_FIREBASE) {
    await ensureFirebase();
    const ref = fbFsMod.doc(db, "questions", clean.id);
    await fbFsMod.setDoc(ref, clean, { merge: true });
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
  if (USE_FIREBASE) {
    await ensureFirebase();
    await fbFsMod.deleteDoc(fbFsMod.doc(db, "questions", questionId));
  } else {
    const { questions } = await fetchAllQuestions();
    const filtered = questions.filter((q) => q.id !== questionId);
    localStorage.setItem(LOCAL_QUESTIONS_KEY, JSON.stringify(filtered));
  }
}

/**
 * One-click batch seed Firestore from bundled JSON (writes in chunks of 400).
 */
export async function seedQuestionsFromJson(onProgress = () => {}) {
  const { questions } = await loadStaticJsonQuestions();

  if (!USE_FIREBASE) {
    localStorage.setItem(LOCAL_QUESTIONS_KEY, JSON.stringify(questions));
    onProgress(questions.length, questions.length);
    return questions.length;
  }

  await ensureFirebase();
  const CHUNK_SIZE = 400;
  let uploaded = 0;

  for (let i = 0; i < questions.length; i += CHUNK_SIZE) {
    const batch = fbFsMod.writeBatch(db);
    const slice = questions.slice(i, i + CHUNK_SIZE);
    for (const q of slice) {
      const ref = fbFsMod.doc(db, "questions", q.id);
      batch.set(ref, { ...q, seededAt: new Date().toISOString() }, { merge: true });
    }
    await batch.commit();
    uploaded += slice.length;
    onProgress(uploaded, questions.length);
  }
  return uploaded;
}

/**
 * Student Attempt Records (users/{uid}/attempts/{questionId})
 */
export async function fetchUserRecords(uid) {
  if (!uid) return {};

  if (USE_FIREBASE) {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(
      fbFsMod.collection(db, "users", uid, "attempts")
    );
    const map = {};
    snap.forEach((docSnap) => {
      map[docSnap.id] = docSnap.data();
    });
    return map;
  } else {
    const raw = localStorage.getItem(LOCAL_RECORDS_KEY);
    return raw ? JSON.parse(raw) : {};
  }
}

export async function saveUserRecord(uid, questionId, patch, summaryCounts = null) {
  if (!uid) return;
  const payload = {
    questionId,
    ...patch,
    updatedAt: new Date().toISOString()
  };

  if (USE_FIREBASE) {
    await ensureFirebase();
    const attemptRef = fbFsMod.doc(db, "users", uid, "attempts", questionId);
    await fbFsMod.setDoc(attemptRef, payload, { merge: true });

    // Also update summary counters on parent users/{uid} doc for fast Admin analytics
    if (summaryCounts) {
      const userRef = fbFsMod.doc(db, "users", uid);
      await fbFsMod.setDoc(
        userRef,
        {
          solvedCount: summaryCounts.solvedCount,
          reviseCount: summaryCounts.reviseCount,
          bookmarkCount: summaryCounts.bookmarkCount,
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

/**
 * Admin: Fetch all student profiles + summary counts
 */
export async function fetchAllStudents() {
  if (USE_FIREBASE) {
    await ensureFirebase();
    const snap = await fbFsMod.getDocs(fbFsMod.collection(db, "users"));
    return snap.docs.map((d) => {
      const data = d.data();
      return {
        uid: d.id,
        displayName: data.displayName || "Student",
        email: data.email || "",
        solvedCount: data.solvedCount || 0,
        reviseCount: data.reviseCount || 0,
        bookmarkCount: data.bookmarkCount || 0,
        lastActive: data.lastActiveAt?.toDate
          ? data.lastActiveAt.toDate().toLocaleString()
          : "—"
      };
    });
  } else {
    const records = await fetchUserRecords("local-demo-student");
    const vals = Object.values(records);
    return [
      {
        uid: "local-demo-student",
        displayName: "Local Preview User",
        email: ADMIN_EMAILS[0] || "demo@example.com",
        solvedCount: vals.filter((r) => r.status === "solved").length,
        reviseCount: vals.filter((r) => r.status === "revise").length,
        bookmarkCount: vals.filter((r) => r.bookmarked).length,
        lastActive: new Date().toLocaleString()
      }
    ];
  }
}

function sortQuestions(a, b) {
  if ((a.chapter_no || 0) !== (b.chapter_no || 0)) {
    return (a.chapter_no || 0) - (b.chapter_no || 0);
  }
  if ((a.topic || "") !== (b.topic || "")) {
    return (a.topic || "").localeCompare(b.topic || "");
  }
  if ((b.year || 0) !== (a.year || 0)) {
    return (b.year || 0) - (a.year || 0);
  }
  return (a.q_no || 0) - (b.q_no || 0);
}
