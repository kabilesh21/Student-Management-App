/**
 * Opens a clean A4 (210mm x 297mm) print/Save-as-PDF document for
 * Dynamic University Certificates, ID Cards, Marksheets, and Fee Receipts.
 */
export function printA4Document({
  docTitle,
  docSubtitle = '',
  badgeText = '',
  fields = [],
  tableHeaders = [],
  tableRows = [],
  summaryText = '',
  includeGradesAndDisclaimer = false,
  pages = null,
}) {
  const escapeHtml = (val) =>
    String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

  const buildSheetHtml = (page, isPageBreak = false) => {
    const pFieldsHtml =
      page.fields && page.fields.length > 0
        ? `<div class="kv-grid">
            ${page.fields
              .map(
                ([label, value]) => `
              <div class="kv-item">
                <span class="kv-label">${escapeHtml(label)}</span>
                <strong class="kv-value">${escapeHtml(value)}</strong>
              </div>`,
              )
              .join('')}
          </div>`
        : '';

    const pTableHtml =
      page.tableHeaders && page.tableHeaders.length > 0 && page.tableRows && page.tableRows.length > 0
        ? `<table>
            <thead>
              <tr>
                ${page.tableHeaders.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}
              </tr>
            </thead>
            <tbody>
              ${page.tableRows
                .map(
                  (row) => `
                <tr>
                  ${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join('')}
                </tr>`,
                )
                .join('')}
            </tbody>
          </table>`
        : '';

    const pSummaryHtml =
      Array.isArray(page.summaryItems) && page.summaryItems.length > 0
        ? `<div class="summary-box">
            ${page.summaryTitle ? `<div style="margin-bottom:6px;font-weight:800;">${escapeHtml(page.summaryTitle)}</div>` : ''}
            ${page.summaryItems
              .map((line) => `<div style="margin-top:4px;line-height:1.5;">&bull; ${escapeHtml(line)}</div>`)
              .join('')}
          </div>`
        : page.summaryText
          ? `<div class="summary-box">${escapeHtml(page.summaryText)}</div>`
          : '';

    return `<div class="a4-sheet${isPageBreak ? ' page-break' : ''}">
      <div>
        <header class="univ-header">
          <div class="univ-brand">
            <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
              <path d="M32 4 L56 12 V30 C56 45 45 55 32 60 C19 55 8 45 8 30 V12 L32 4 Z" fill="#0B2142" stroke="#0B2142" stroke-width="2.5"/>
              <path d="M32 8 L52 14.5 V29.5 C52 42 42.5 50.5 32 55 C21.5 50.5 12 42 12 29.5 V14.5 L32 8 Z" fill="none" stroke="#93c5fd" stroke-width="1.2"/>
              <path d="M20 24 H31 V42 C27 40 23 40 20 41.5 Z" fill="#ffffff"/>
              <path d="M44 24 H33 V42 C37 40 41 40 44 41.5 Z" fill="#e6edf7"/>
              <path d="M25 19 H39 L32 14 Z" fill="#f59e0b"/>
              <circle cx="32" cy="46" r="2.2" fill="#f59e0b"/>
            </svg>
            <div>
              <h1 class="univ-title">Dynamic University</h1>
              <p class="univ-addr">
                Guindy Institutional Area, Chennai, Tamil Nadu 600032<br/>
                Phone: +91 44 2235 8400 &bull; Email: info@dynamicuniversity.edu.in
              </p>
            </div>
          </div>
          ${page.badgeText ? `<span class="doc-badge">${escapeHtml(page.badgeText)}</span>` : ''}
        </header>

        <div class="doc-heading">
          <h2>${escapeHtml(page.docTitle)}</h2>
          ${page.docSubtitle ? `<p>${escapeHtml(page.docSubtitle)}</p>` : ''}
        </div>

        ${pFieldsHtml}
        ${pTableHtml}
        ${pSummaryHtml}
      </div>

      <footer class="a4-footer">
        <div class="seal-box">
          <strong>Official Digital Record</strong><br/>
          Generated on ${new Date().toLocaleDateString('en-IN')}<br/>
          Dynamic University, Tamil Nadu
        </div>
        <div class="sign-box">
          <svg width="140" height="44" viewBox="0 0 160 50" aria-label="Principal Signature of Albert">
            <path d="M18 38 C28 12, 38 12, 42 36 M24 28 L44 26 M48 35 C54 14, 58 14, 56 35 C62 24, 68 24, 70 34 C74 22, 82 22, 84 34 C90 25, 96 25, 102 33 C110 20, 118 28, 138 26" fill="none" stroke="#0B2142" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <div class="sign-label">Albert</div>
          <div class="sign-sub">Principal, Dynamic University</div>
        </div>
      </footer>
    </div>`;
  };

  const pagesToRender =
    Array.isArray(pages) && pages.length > 0
      ? pages
      : [{ docTitle, docSubtitle, badgeText, fields, tableHeaders, tableRows, summaryText }];

  const sheetsHtml = pagesToRender.map((p, idx) => buildSheetHtml(p, idx > 0)).join('');

  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>${escapeHtml(docTitle)} — Dynamic University</title>
  <style>
    @page { size: A4 portrait; margin: 14mm; }
    * { box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      color: #0f172a;
      margin: 0;
      padding: 0;
      background: #ffffff;
    }
    .a4-sheet {
      width: 100%;
      max-width: 182mm;
      margin: 0 auto;
      border: 2px solid #0B2142;
      border-radius: 10px;
      padding: 20px 24px;
      min-height: 262mm;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    .univ-header {
      position: relative;
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      border-bottom: 2px solid #0B2142;
      padding-bottom: 14px;
      margin-bottom: 18px;
      gap: 14px;
    }
    .univ-brand {
      display: flex;
      align-items: center;
      gap: 14px;
    }
    .univ-title {
      margin: 0;
      font-size: 22px;
      font-weight: 800;
      color: #0B2142;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .univ-addr {
      margin: 4px 0 0;
      font-size: 11.5px;
      color: #334155;
      line-height: 1.45;
    }
    .doc-badge {
      align-self: flex-start;
      margin-left: auto;
      padding: 5px 12px;
      border-radius: 999px;
      background: #e6edf7;
      border: 1px solid #0B2142;
      color: #0B2142;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
    }
    .doc-heading {
      text-align: center;
      margin-bottom: 18px;
    }
    .doc-heading h2 {
      margin: 0;
      font-size: 18px;
      color: #0f172a;
      text-transform: uppercase;
      letter-spacing: 0.04em;
    }
    .doc-heading p {
      margin: 4px 0 0;
      font-size: 12px;
      color: #475569;
    }
    .kv-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 10px 18px;
      margin-bottom: 18px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 14px;
    }
    .kv-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .kv-label {
      font-size: 10.5px;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: #64748b;
      font-weight: 600;
    }
    .kv-value {
      font-size: 13px;
      color: #0f172a;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 16px;
      font-size: 12px;
    }
    th, td {
      border: 1px solid #cbd5e1;
      padding: 8px 10px;
      text-align: left;
    }
    th {
      background: #0B2142;
      color: #ffffff;
      font-weight: 700;
    }
    tr:nth-child(even) td {
      background: #f8fafc;
    }
    .summary-box {
      padding: 10px 14px;
      background: #e6edf7;
      border: 1px solid #93c5fd;
      border-radius: 8px;
      font-size: 12.5px;
      font-weight: 600;
      color: #0B2142;
      margin-bottom: 16px;
    }
    .a4-footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      border-top: 1px dashed #94a3b8;
      padding-top: 16px;
      margin-top: 24px;
    }
    .seal-box {
      font-size: 11px;
      color: #475569;
    }
    .sign-box {
      text-align: right;
    }
    .sign-label {
      font-size: 12px;
      font-weight: 700;
      color: #0f172a;
      margin-top: 4px;
    }
    .sign-sub {
      font-size: 11px;
      color: #475569;
    }
    .page-break {
      page-break-before: always;
      margin-top: 24px;
    }
    .disclaimer-box {
      padding: 14px 16px;
      background: #f8fafc;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 11.5px;
      color: #334155;
      line-height: 1.6;
      margin-top: 12px;
    }
    @media print {
      body { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .page-break { margin-top: 0; }
    }
  </style>
</head>
<body>
  ${sheetsHtml}
  ${
    includeGradesAndDisclaimer
      ? `<div class="a4-sheet page-break">
          <div>
            <header class="univ-header">
              <div class="univ-brand">
                <svg width="56" height="56" viewBox="0 0 64 64" aria-hidden="true">
                  <path d="M32 4 L56 12 V30 C56 45 45 55 32 60 C19 55 8 45 8 30 V12 L32 4 Z" fill="#0B2142" stroke="#0B2142" stroke-width="2.5"/>
                  <path d="M32 8 L52 14.5 V29.5 C52 42 42.5 50.5 32 55 C21.5 50.5 12 42 12 29.5 V14.5 L32 8 Z" fill="none" stroke="#5eead4" stroke-width="1.2"/>
                  <path d="M20 24 H31 V42 C27 40 23 40 20 41.5 Z" fill="#ffffff"/>
                  <path d="M44 24 H33 V42 C37 40 41 40 44 41.5 Z" fill="#ccfbf1"/>
                  <path d="M25 19 H39 L32 14 Z" fill="#f59e0b"/>
                  <circle cx="32" cy="46" r="2.2" fill="#f59e0b"/>
                </svg>
                <div>
                  <h1 class="univ-title">Dynamic University</h1>
                  <p class="univ-addr">
                    Guindy Institutional Area, Chennai, Tamil Nadu 600032<br/>
                    Phone: +91 44 2235 8400 &bull; Email: info@dynamicuniversity.edu.in
                  </p>
                </div>
              </div>
              <span class="doc-badge">Page 2 &bull; Grades &amp; Disclaimer</span>
            </header>

            <div class="doc-heading">
              <h2>Grading System &amp; Official Disclaimer</h2>
              <p>10-Point Choice Based Credit System (CBCS) — Dynamic University, Tamil Nadu</p>
            </div>

            <table>
              <thead>
                <tr>
                  <th>Letter Grade</th>
                  <th>Grade Point (Out of 10)</th>
                  <th>Marks Range (%)</th>
                  <th>Performance Description</th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>O</strong></td><td>10.0</td><td>90 – 100</td><td>Outstanding</td></tr>
                <tr><td><strong>A+</strong></td><td>9.0</td><td>80 – 89</td><td>Excellent</td></tr>
                <tr><td><strong>A</strong></td><td>8.0</td><td>70 – 79</td><td>Very Good</td></tr>
                <tr><td><strong>B+</strong></td><td>7.0</td><td>60 – 69</td><td>Good</td></tr>
                <tr><td><strong>B</strong></td><td>6.0</td><td>50 – 59</td><td>Above Average / Pass</td></tr>
                <tr><td><strong>RA / F</strong></td><td>0.0</td><td>Below 50</td><td>Re-Appearance / Fail</td></tr>
              </tbody>
            </table>

            <div class="disclaimer-box">
              <strong>Official University Disclaimer:</strong><br/>
              1. This statement of marks is issued electronically by the Office of the Controller of Examinations, Dynamic University, Guindy, Chennai, Tamil Nadu (TNEA Code: 24242).<br/>
              2. CGPA is calculated on a 10.00-point scale weighted by course credits across all completed semesters.<br/>
              3. Any discrepancy in candidate particulars, course codes, or marks must be reported to the Examination Cell within 15 days of publication.<br/>
              4. Verification of this document can be confirmed using the candidate Register Number on the official Dynamic University portal.
            </div>
          </div>

          <footer class="a4-footer">
            <div class="seal-box">
              <strong>Controller of Examinations</strong><br/>
              Dynamic University, Tamil Nadu<br/>
              Generated on ${new Date().toLocaleDateString('en-IN')}
            </div>
            <div class="sign-box">
              <svg width="140" height="44" viewBox="0 0 160 50" aria-label="Principal Signature of Albert">
                <path d="M18 38 C28 12, 38 12, 42 36 M24 28 L44 26 M48 35 C54 14, 58 14, 56 35 C62 24, 68 24, 70 34 C74 22, 82 22, 84 34 C90 25, 96 25, 102 33 C110 20, 118 28, 138 26" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
              <div class="sign-label">Albert</div>
              <div class="sign-sub">Principal, Dynamic University</div>
            </div>
          </footer>
        </div>`
      : ''
  }
  <script>
    window.onload = function() { setTimeout(function() { window.print(); }, 250); };
  </script>
</body>
</html>`;

  const win = window.open('', '_blank', 'width=900,height=1100');
  if (!win) return;
  win.document.open();
  win.document.write(html);
  win.document.close();
}
