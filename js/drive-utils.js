/**
 * Google Drive Helper Utilities
 * -----------------------------
 * Converts standard Google Drive share links into:
 *  - Direct embeddable image URLs (for extra question diagrams hosted on Google Drive)
 *  - Clean preview URLs (for PDFs, handwritten solution sheets, or notes hosted on Google Drive)
 * Also provides 1-click JSON & CSV export helpers for backing up to Google Drive.
 */

export function extractDriveFileId(url) {
  if (!url || typeof url !== "string") return null;
  const trimmed = url.trim();
  if (!trimmed) return null;

  // Pattern 1: https://drive.google.com/file/d/<FILE_ID>/view?...
  const fileMatch = trimmed.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (fileMatch) return fileMatch[1];

  // Pattern 2: https://drive.google.com/open?id=<FILE_ID> or uc?id=<FILE_ID>
  const queryMatch = trimmed.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (queryMatch) return queryMatch[1];

  // Pattern 3: Raw file ID pasted directly
  if (/^[a-zA-Z0-9_-]{20,}$/.test(trimmed)) return trimmed;

  return null;
}

/**
 * Returns a reliable direct image URL for a Google Drive shared image
 * (File must be shared as "Anyone with the link -> Viewer").
 */
export function getDriveDirectImageUrl(url, width = 1200) {
  if (!url) return null;
  const fileId = extractDriveFileId(url);
  if (fileId) {
    return `https://drive.google.com/thumbnail?id=${fileId}&sz=w${width}`;
  }
  // If user pasted a normal relative path (e.g. diagrams_exam/diag_01.png) or direct HTTPS image
  return url.trim();
}

/**
 * Returns a clean Google Drive embed/preview link for PDFs, Docs, or images.
 */
export function getDrivePreviewUrl(url) {
  if (!url) return null;
  const fileId = extractDriveFileId(url);
  if (fileId) {
    return `https://drive.google.com/file/d/${fileId}/preview`;
  }
  return url.trim();
}

/**
 * Triggers a browser file download (JSON or CSV) ready to upload to Google Drive or GitHub.
 */
export function downloadTextFile(filename, content, mimeType = "application/json") {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Converts an array of objects to an RFC-4180 CSV string (opens cleanly in Google Sheets / Drive).
 */
export function objectsToCsv(rows, columns) {
  const escapeCell = (val) => {
    const str = val === null || val === undefined ? "" : String(val);
    if (/[",\n\r]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const header = columns.map((c) => escapeCell(c.label)).join(",");
  const body = rows.map((row) =>
    columns.map((c) => escapeCell(row[c.key])).join(",")
  );
  return [header, ...body].join("\n");
}
