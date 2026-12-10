import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  RESUME_EDUCATION,
  SKILL_GROUPS,
} from '../data/portfolioData';

/**
 * Generates and downloads a clean, A4-ready HTML resume built strictly
 * from verified profile data (ready to read in any browser or Print/Save as PDF).
 */
export function downloadResumeFile() {
  const htmlContent = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${PROFILE.name} - Resume</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 14mm 15mm;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 28px 16px;
      background: #f1f5f9;
      font-family: 'Segoe UI', Inter, Arial, sans-serif;
      color: #0f172a;
      line-height: 1.6;
      -webkit-font-smoothing: antialiased;
    }
    .toolbar {
      max-width: 210mm;
      margin: 0 auto 14px;
      display: flex;
      justify-content: flex-end;
    }
    .print-btn {
      border: 0;
      border-radius: 8px;
      padding: 9px 16px;
      background: #4f46e5;
      color: #ffffff;
      font-size: 13.5px;
      font-weight: 600;
      cursor: pointer;
    }
    .print-btn:hover { background: #4338ca; }
    .sheet {
      max-width: 210mm;
      min-height: 297mm;
      margin: 0 auto;
      background: #ffffff;
      padding: 18mm 18mm;
      border-radius: 8px;
      box-shadow: 0 10px 30px rgba(15, 23, 42, 0.12);
    }
    header {
      border-bottom: 2px solid #e2e8f0;
      padding-bottom: 16px;
      margin-bottom: 22px;
    }
    h1 {
      margin: 0;
      font-size: 32px;
      font-weight: 800;
      letter-spacing: -0.02em;
      color: #0f172a;
      line-height: 1.15;
    }
    .role {
      font-size: 17px;
      font-weight: 700;
      color: #4f46e5;
      margin: 5px 0 10px;
    }
    .meta {
      display: flex;
      flex-wrap: wrap;
      gap: 6px 14px;
      font-size: 14px;
      color: #334155;
    }
    .meta a {
      color: #2563eb;
      text-decoration: underline;
      text-underline-offset: 2px;
    }
    section {
      margin-bottom: 22px;
      break-inside: avoid;
    }
    section:last-child { margin-bottom: 0; }
    h2 {
      font-size: 14px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.09em;
      color: #1e293b;
      border-bottom: 2px solid #cbd5e1;
      padding-bottom: 5px;
      margin: 0 0 11px;
    }
    .item { margin-bottom: 10px; }
    .item:last-child { margin-bottom: 0; }
    .item-head {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 4px 12px;
    }
    .item-title {
      font-weight: 700;
      font-size: 15.5px;
      color: #0f172a;
    }
    .item-tag {
      font-weight: 600;
      font-size: 14px;
      color: #4338ca;
    }
    .item-sub {
      font-size: 14px;
      color: #475569;
      margin-top: 2px;
    }
    p {
      margin: 6px 0 0;
      font-size: 14.5px;
      color: #334155;
      line-height: 1.62;
    }
    ul {
      margin: 6px 0 0 20px;
      padding: 0;
    }
    li {
      margin-bottom: 7px;
      font-size: 14.5px;
      color: #1e293b;
      line-height: 1.58;
    }
    li:last-child { margin-bottom: 0; }
    @media print {
      body {
        padding: 0;
        background: #ffffff;
      }
      .no-print { display: none !important; }
      .sheet {
        max-width: 100%;
        min-height: auto;
        padding: 0;
        margin: 0;
        border-radius: 0;
        box-shadow: none;
      }
      h1 { font-size: 22pt; }
      .role { font-size: 12pt; }
      .meta { font-size: 9.5pt; }
      h2 { font-size: 10.5pt; margin-bottom: 7pt; }
      section { margin-bottom: 14pt; }
      .item-title { font-size: 10.5pt; }
      .item-tag, .item-sub, p, li { font-size: 10pt; line-height: 1.48; }
    }
  </style>
</head>
<body>
  <div class="toolbar no-print">
    <button class="print-btn" onclick="window.print()">Print / Save as A4 PDF</button>
  </div>
  <main class="sheet">
    <header>
      <h1>${PROFILE.name}</h1>
      <div class="role">${PROFILE.role}</div>
      <div class="meta">
        <span>${PROFILE.location}</span>
        <span>&bull;</span>
        <a href="mailto:${PROFILE.email}">${PROFILE.email}</a>
        <span>&bull;</span>
        <a href="${PROFILE.linkedinUrl}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <span>&bull;</span>
        <a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </header>

    <section>
      <h2>Profile Summary</h2>
      <p>${PROFILE.resumeSummary}</p>
    </section>

    <section>
      <h2>Education</h2>
      ${RESUME_EDUCATION.map(
        (edu) => `
      <div class="item">
        <div class="item-head">
          <span class="item-title">${edu.title}</span>
          <span class="item-tag">${
            edu.yearLabel ? `${edu.scoreLabel} &bull; ${edu.yearLabel}` : edu.scoreLabel
          }</span>
        </div>
        ${edu.subtitle ? `<div class="item-sub">${edu.subtitle}</div>` : ''}
      </div>`
      ).join('')}
    </section>

    <section>
      <h2>Projects</h2>
      <ul>
        ${PROJECTS.map((p) => `<li><strong>${p.title}</strong> — ${p.category}</li>`).join('')}
      </ul>
    </section>

    <section>
      <h2>Technical Skills</h2>
      <ul>
        ${SKILL_GROUPS.map(
          (g) => `<li><strong>${g.title}:</strong> ${g.items.join(', ')}</li>`
        ).join('')}
      </ul>
    </section>

    <section>
      <h2>Certifications</h2>
      <ul>
        ${CERTIFICATIONS.map(
          (c) =>
            `<li><strong>${c.title}</strong> — ${c.issuer}${
              c.details?.length > 0
                ? ` (${c.details.map((d) => `${d.label}: ${d.value}`).join(', ')})`
                : ''
            }</li>`
        ).join('')}
      </ul>
    </section>
  </main>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Yerrani_Lohith_Resume.html';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
