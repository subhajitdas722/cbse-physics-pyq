/**
 * Firebase & Google Drive Configuration
 * -------------------------------------
 * 1. Go to https://console.firebase.google.com/ -> Create Project (Spark Free Plan)
 * 2. Add a Web App (</>) and paste your firebaseConfig values below.
 * 3. Add your teacher/admin Google email(s) in ADMIN_EMAILS below (and in firestore.rules).
 * 4. Optional: Paste your shared Google Drive folder URL in GOOGLE_DRIVE_FOLDER_URL
 *    for quick 1-click access from the Admin CMS.
 *
 * NOTE: Until you paste real Firebase keys, the website automatically runs in
 * Local Preview Mode (using browser localStorage + bundled JSON) so you can
 * test both index.html and admin.html right away!
 */

export const firebaseConfig = {
  apiKey: "AIzaSyC77c17cvpiDcbEFJMjQDJFGrMwoaLHhG8",
  authDomain: "cbse-physics-pyq.firebaseapp.com",
  projectId: "cbse-physics-pyq",
  storageBucket: "cbse-physics-pyq.firebasestorage.app",
  messagingSenderId: "1020532986154",
  appId: "1:1020532986154:web:75bcc69ac1b58a9d980e53",
};

// Only users signed in with an email listed here can open the live Firestore Admin CMS
export const ADMIN_EMAILS = [
  "subhajitdas722@gmail.com"
];

// Optional: Link to your Google Drive folder for PDF notes, extra diagrams & backups
export const GOOGLE_DRIVE_FOLDER_URL = "https://drive.google.com/drive/folders/1Zf4MkPgUXWwE-ZHQznae6xEkHVuZiW4A";

export function isFirebaseConfigured() {
  return (
    firebaseConfig.apiKey &&
    !firebaseConfig.apiKey.startsWith("YOUR_") &&
    firebaseConfig.projectId &&
    !firebaseConfig.projectId.startsWith("YOUR_")
  );
}
