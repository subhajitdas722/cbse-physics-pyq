# CBSE Class XII Physics (042) PYQ Portal — GitHub Pages + Firebase + Google Drive

A complete, zero-build-step web application for your verified **2023–2026 CBSE Class XII Physics** question bank (8 papers, 284 entries across 14 chapters & 43 topics, 35 exam-ready 300-DPI diagrams).

## What's Included
- **`index.html`** — Student Practice Portal (filter by Chapter, Topic, Year, Marks, or Progress; reveal CBSE Marking Schemes; zoom 300-DPI diagrams; mark Solved / Revise Later / Bookmarked; save personal notes; Google Sign-In).
- **`admin.html`** — Teacher Admin CMS (edit/add/delete questions & marking schemes live without touching GitHub, attach Google Drive diagrams or PDF solution sheets, seed Firestore in 1 click, monitor all student progress, and export JSON/CSV backups for Google Drive & Google Sheets).
- **`data/cbse_physics_2023_2026_website_data.json`** — Complete verified 2023–2026 dataset (7 Official CBSE Marking Schemes + 2025 Compartment verified step-wise CBSE solutions).
- **`diagrams_exam/`** — All 35 exam-ready 300-DPI PNG diagrams.
- **`firestore.rules`** — Production Firebase security rules locking Q&A edits to your admin email and keeping student records private per student.

---

## 5-Minute Setup Guide

### Step 1: Push to GitHub Pages (Free Hosting)
1. Unzip this folder.
2. Create a new public repository on GitHub (e.g., `cbse-physics-pyq`).
3. Upload all files inside `cbse-physics-pyq-portal/` to the root of your repository.
4. Go to **Repository Settings → Pages → Build and deployment**:
   - Source: **Deploy from a branch**
   - Branch: **`main`** / **`/ (root)`** → **Save**.
5. Your site will be live at `https://<your-username>.github.io/cbse-physics-pyq/` within 1–2 minutes.
   *(Even before Step 2, the site works immediately in Local Preview Mode!)*

### Step 2: Connect Firebase (Free Spark Plan — Student Records & Live Q&A Editing)
1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (Spark Free Plan — no credit card needed).
2. **Enable Authentication**:
   - Left menu → **Build → Authentication → Get Started**
   - Enable **Google** sign-in provider.
   - Under **Authentication → Settings → Authorized domains**, add `<your-username>.github.io`.
3. **Create Cloud Firestore**:
   - Left menu → **Build → Firestore Database → Create database** (choose `asia-south1 (Mumbai)` for lowest latency in India).
   - Open the **Rules** tab, paste the contents of `firestore.rules`, replace `"your.email@gmail.com"` with your exact Gmail address, and click **Publish**.
4. **Paste Your Web Config**:
   - Go to **Project Settings (gear icon) → General → Your apps → Add Web App (`</>`)**.
   - Copy the `firebaseConfig` object into `js/firebase-config.js`, and put your Gmail address in `ADMIN_EMAILS`.
   - Commit and push `js/firebase-config.js` to GitHub.

### Step 3: Seed Your 284 Questions into Firestore (One Time)
1. Open `https://<your-username>.github.io/cbse-physics-pyq/admin.html`.
2. Sign in with your admin Google account.
3. Click the **Firebase Seed & Google Drive Backup** tab → **Seed All 284 Questions to Firestore**.
4. From now on, every edit you make in `admin.html` goes live for all students immediately!

### Step 4: Using Google Drive Alongside GitHub & Firebase
- **Attach extra diagrams or PDF notes without pushing to GitHub**: Upload any image or PDF to Google Drive, set sharing to **"Anyone with the link → Viewer"**, and paste the Drive link into `Google Drive Diagram Share Link` or `Google Drive PDF / Handwritten Notes Link` inside the `admin.html` editor. The app automatically converts Drive links into clean embeds/previews.
- **Backups & Reports**: Use the **Download Live Question Bank (.json)** and **Export Student Records CSV** buttons in `admin.html` to save snapshots to your Google Drive or analyze student scores in Google Sheets.

### Local Testing Tip
To preview on your own PC before pushing to GitHub, run a local web server inside this folder (modern browsers block `fetch()` on `file://` URLs):
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000/index.html` or `http://localhost:8000/admin.html`.
