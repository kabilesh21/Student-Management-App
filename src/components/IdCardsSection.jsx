import { useMemo, useState } from 'react';
import { CreditCard, Download, Search, X } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { printA4Document } from '../utils/a4PrintUtils';
import { getInitials } from '../utils/validation';
import DynamicUniversityLogo from './DynamicUniversityLogo';

function BarcodeSvg({ code }) {
  const bars = useMemo(() => {
    const str = String(code || 'STU-2026-001');
    const widths = [];
    for (let i = 0; i < 34; i += 1) {
      const ch = str.charCodeAt(i % str.length);
      widths.push(((ch + i * 7) % 3) + 1);
    }
    return widths;
  }, [code]);

  let x = 4;
  return (
    <svg
      viewBox="0 0 180 34"
      className="id-barcode-svg"
      role="img"
      aria-label={`Barcode for ${code}`}
    >
      {bars.map((w, idx) => {
        const currentX = x;
        x += w + (idx % 2 === 0 ? 2 : 1.5);
        return (
          <rect
            key={`${code}-${idx}`}
            x={currentX}
            y="2"
            width={w}
            height="24"
            fill="#0f172a"
          />
        );
      })}
      <text
        x="90"
        y="33"
        textAnchor="middle"
        fontSize="7.5"
        fontWeight="700"
        fill="#334155"
      >
        {code}
      </text>
    </svg>
  );
}

/**
 * Printable Student ID Card Generator with department/search filters and SVG barcode.
 */
export default function IdCardsSection({
  students,
  isAdmin,
  currentStudentId,
}) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedCardStudent, setSelectedCardStudent] = useState(null);

  const downloadSingleStudentId = (target) => {
    if (!target) return;
    printA4Document({
      docTitle: 'Official Student Identity Card',
      docSubtitle: 'Academic Session 2026–2027',
      badgeText: target.status,
      fields: [
        ['Student Name', target.fullName],
        ['Register Number', target.studentId],
        ['Department', target.department],
        ['Academic Year', target.year],
        ['Mobile Number', target.phone],
        ['CGPA', `${Number(target.gpa).toFixed(2)} / 10.00`],
        ['Address', target.address || 'Tamil Nadu'],
      ],
      summaryText:
        'This official identity card is valid across Dynamic University campus, library, and biometric gates.',
    });
  };

  const downloadGroupIds = (list, titleLabel) => {
    if (!list || list.length === 0) return;
    printA4Document({
      docTitle: titleLabel,
      docSubtitle: `Total ID Cards: ${list.length} • Academic Session 2026–2027`,
      badgeText: 'Official Registry',
      tableHeaders: ['Register No', 'Student Name', 'Department', 'Year', 'Mobile', 'Status'],
      tableRows: list.map((s) => [
        s.studentId,
        s.fullName,
        s.department,
        s.year,
        s.phone,
        s.status,
      ]),
      summaryText: `Authorized Dynamic University Student Identity Registry (${titleLabel}).`,
    });
  };

  const visibleStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return students.filter((s) => {
      if (!isAdmin && currentStudentId && s.studentId !== currentStudentId) {
        return false;
      }
      const matchDept = deptFilter === 'All' || s.department === deptFilter;
      const matchQ =
        !q ||
        s.fullName.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q);
      return matchDept && matchQ;
    });
  }, [students, isAdmin, currentStudentId, deptFilter, search]);

  return (
    <section className="overview-container" aria-label="Student ID Cards">
      <div className="glass-card search-bar-card">
        <div className="search-top-row">
          {isAdmin && (
            <>
              <div className="search-input-wrap">
                <Search size={17} className="search-icon" aria-hidden="true" />
                <input
                  type="search"
                  className="search-input"
                  placeholder="Search ID cards by student name or ID..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="department-select-wrap">
                <select
                  className="filter-select"
                  value={deptFilter}
                  onChange={(e) => setDeptFilter(e.target.value)}
                  aria-label="Filter ID cards by department"
                >
                  <option value="All">All Departments</option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          {!isAdmin && (
            <div className="status-pills" style={{ flex: 1 }}>
              <span className="status-badge badge-active">
                <CreditCard size={12} style={{ marginRight: 5 }} />
                Official Student ID Card
              </span>
            </div>
          )}

          {isAdmin ? (
            <div className="card-actions">
              <button
                type="button"
                className="btn-soft-pill"
                onClick={() =>
                  downloadGroupIds(
                    deptFilter === 'All'
                      ? students
                      : students.filter((s) => s.department === deptFilter),
                    deptFilter === 'All'
                      ? 'Department-Wise Student ID Cards (All)'
                      : `${deptFilter} — Department ID Cards`,
                  )
                }
                disabled={visibleStudents.length === 0}
              >
                <Download size={15} />
                <span>
                  {deptFilter === 'All' ? 'Download Dept A4' : `Download ${deptFilter} A4`}
                </span>
              </button>
              <button
                type="button"
                className="btn-mint-primary"
                style={{ flex: '0 0 auto' }}
                onClick={() => downloadGroupIds(students, 'Overall Student ID Cards Registry')}
                disabled={students.length === 0}
              >
                <Download size={15} />
                <span>Download Overall A4</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-mint-primary"
              style={{ flex: '0 0 auto' }}
              onClick={() => downloadSingleStudentId(visibleStudents[0])}
              disabled={visibleStudents.length === 0}
            >
              <Download size={15} />
              <span>Download A4 ID Card</span>
            </button>
          )}
        </div>
      </div>

      {visibleStudents.length === 0 ? (
        <div className="glass-card empty-state">
          <h3>No Student ID Cards found</h3>
          <p>Try adjusting your department filter or search query.</p>
        </div>
      ) : (
        <div className="id-cards-grid">
          {visibleStudents.map((student) => (
            <article
              key={student.id}
              className="id-card-shell"
              style={{ cursor: 'pointer' }}
              onClick={() => setSelectedCardStudent(student)}
              title="Click to inspect and download individual A4 ID Card"
            >
              <div className="id-card-header">
                <DynamicUniversityLogo size={34} />
                <div>
                  <div className="id-card-org">
                    Dynamic University
                  </div>
                  <div className="id-card-sub">
                    Guindy, Chennai, TN 600032 &bull; +91 44 2235 8400
                  </div>
                </div>
              </div>

              <div className="id-card-ribbon">ID Card</div>

              <div className="id-card-body">
                <table className="id-card-table">
                  <tbody>
                    <tr>
                      <td className="id-td-label">Student Name</td>
                      <td className="id-td-val">
                        <strong>{student.fullName}</strong>
                      </td>
                    </tr>
                    <tr>
                      <td className="id-td-label">Student ID</td>
                      <td className="id-td-val">{student.studentId}</td>
                    </tr>
                    <tr>
                      <td className="id-td-label">Department</td>
                      <td className="id-td-val">{student.department}</td>
                    </tr>
                    <tr>
                      <td className="id-td-label">Academic Year</td>
                      <td className="id-td-val">{student.year}</td>
                    </tr>
                    <tr>
                      <td className="id-td-label">Mobile</td>
                      <td className="id-td-val">{student.phone}</td>
                    </tr>
                  </tbody>
                </table>

                <div className="id-card-photo" aria-hidden="true">
                  {getInitials(student.fullName)}
                </div>
              </div>

              <div className="id-card-barcode-wrap">
                <BarcodeSvg code={student.studentId} />
              </div>
            </article>
          ))}
        </div>
      )}

      {selectedCardStudent && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Individual Student ID Card"
          onClick={() => setSelectedCardStudent(null)}
        >
          <div
            className="glass-card modal-card"
            style={{ maxWidth: 460 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-profile-head">
                <div className="modal-avatar">
                  {getInitials(selectedCardStudent.fullName)}
                </div>
                <div>
                  <h2 className="modal-title">{selectedCardStudent.fullName}</h2>
                  <p className="modal-subtitle">
                    {selectedCardStudent.studentId} &bull; {selectedCardStudent.department}
                  </p>
                </div>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setSelectedCardStudent(null)}
                aria-label="Close ID card modal"
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-details-grid" style={{ marginTop: 12 }}>
              <div className="detail-item">
                <span className="detail-label">Academic Year</span>
                <span className="detail-value">{selectedCardStudent.year}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Mobile</span>
                <span className="detail-value">{selectedCardStudent.phone}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">CGPA</span>
                <span className="detail-value">{Number(selectedCardStudent.gpa).toFixed(2)} / 10.00</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status</span>
                <span className="detail-value">{selectedCardStudent.status}</span>
              </div>
            </div>

            <div className="modal-footer" style={{ marginTop: 18 }}>
              <button
                type="button"
                className="btn-soft-pill"
                onClick={() => setSelectedCardStudent(null)}
              >
                Close
              </button>
              <button
                type="button"
                className="btn-mint-primary"
                onClick={() => downloadSingleStudentId(selectedCardStudent)}
              >
                <Download size={15} />
                <span>Download A4 ID Card</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
