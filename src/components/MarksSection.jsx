import { useMemo, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Download,
  FileText,
  Pencil,
  Printer,
  Save,
  TrendingUp,
} from 'lucide-react';
import { INITIAL_COURSES } from '../data/erpData';
import { downloadCsvFile } from '../utils/exportUtils';
import { printA4Document } from '../utils/a4PrintUtils';
import { getInitials } from '../utils/validation';

function calculateGradeAndResult(total) {
  if (total >= 90) return { grade: 'O', result: 'Pass' };
  if (total >= 80) return { grade: 'A+', result: 'Pass' };
  if (total >= 70) return { grade: 'A', result: 'Pass' };
  if (total >= 60) return { grade: 'B+', result: 'Pass' };
  if (total >= 50) return { grade: 'B', result: 'Pass' };
  return { grade: 'RA', result: 'Fail' };
}

function buildSubjectRows(student, record) {
  const baseTheory = Number(record.semester) || 50;
  const basePractical = Math.round((Number(record.internal) || 35) * 0.5);
  const deptCourse = INITIAL_COURSES.find((c) => c.department === student.department);

  if (deptCourse?.subjects?.length) {
    return deptCourse.subjects.map((sub, idx) => {
      const hasPractical = (sub.practicalMarks ?? 0) > 0;
      const theoryCap = sub.theoryMarks || 100;
      const practicalCap = sub.practicalMarks || 0;
      const theory = Math.min(theoryCap, Math.round((baseTheory / 60) * theoryCap * (0.88 + (idx % 3) * 0.04)));
      const practical = hasPractical
        ? Math.min(practicalCap, Math.max(Math.round(practicalCap * 0.7), Math.round((basePractical / 20) * practicalCap)))
        : 0;
      const total = theory + practical;
      const { grade, result } = calculateGradeAndResult(total);
      return {
        code: sub.code,
        name: sub.name,
        theory,
        practical,
        maxMarks: 100,
        total,
        grade,
        result,
      };
    });
  }

  const prefix = (student.department || 'CS')
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const rows = [
    {
      code: `${prefix}101`,
      name: record.subject || `${student.department} Core`,
      theory: Math.min(80, Math.round(baseTheory * 1.1)),
      practical: Math.min(20, basePractical),
      maxMarks: 100,
    },
    {
      code: `${prefix}102`,
      name: 'Applied Mathematics & Logic',
      theory: Math.min(100, Math.round(baseTheory * 1.3)),
      practical: 0,
      maxMarks: 100,
    },
    {
      code: `${prefix}103`,
      name: 'Systems & Lab Practice',
      theory: Math.min(80, Math.round(baseTheory * 1.05)),
      practical: Math.min(20, Math.max(12, basePractical)),
      maxMarks: 100,
    },
    {
      code: `${prefix}104`,
      name: 'Technical Communication',
      theory: Math.min(100, Math.round(baseTheory * 1.2)),
      practical: 0,
      maxMarks: 100,
    },
  ];

  return rows.map((r) => {
    const total = r.theory + r.practical;
    const { grade, result } = calculateGradeAndResult(total);
    return { ...r, total, grade, result };
  });
}

/**
 * Marks Management & Downloadable Marksheet Table (Screenshot 2 style).
 */
export default function MarksSection({
  students,
  marksByStudent,
  onSaveMarks,
  isAdmin,
  currentStudentId,
  initialSelectedStudentId,
}) {
  const [viewMode, setViewMode] = useState(
    initialSelectedStudentId ? 'marksheet' : 'table',
  );
  const [selectedMarksheetId, setSelectedMarksheetId] = useState(
    initialSelectedStudentId || currentStudentId || students[0]?.studentId || '',
  );

  const [editingStudentId, setEditingStudentId] = useState(null);
  const [draftSubject, setDraftSubject] = useState('');
  const [draftInternal, setDraftInternal] = useState('35');
  const [draftSemester, setDraftSemester] = useState('50');

  const visibleStudents = useMemo(() => {
    if (!isAdmin && currentStudentId) {
      return students.filter((s) => s.studentId === currentStudentId);
    }
    return students;
  }, [students, isAdmin, currentStudentId]);

  const enrichedRows = useMemo(() => {
    return visibleStudents.map((student) => {
      const record = marksByStudent[student.studentId] || {
        subject: `${student.department} Core`,
        internal: Math.min(40, Math.round((parseFloat(student.gpa) || 3.2) * 9.2)),
        semester: Math.min(60, Math.round((parseFloat(student.gpa) || 3.2) * 14)),
      };
      const total = Number(record.internal) + Number(record.semester);
      const { grade, result } = calculateGradeAndResult(total);
      return {
        student,
        subject: record.subject,
        internal: Number(record.internal),
        semester: Number(record.semester),
        total,
        grade,
        result,
      };
    });
  }, [visibleStudents, marksByStudent]);

  const activeMarksheetRow =
    enrichedRows.find((r) => r.student.studentId === selectedMarksheetId) ||
    enrichedRows[0] ||
    null;

  const marksheetSubjects = useMemo(() => {
    if (!activeMarksheetRow) return [];
    return buildSubjectRows(activeMarksheetRow.student, activeMarksheetRow);
  }, [activeMarksheetRow]);

  const marksheetTotals = useMemo(() => {
    return marksheetSubjects.reduce(
      (acc, r) => ({
        theory: acc.theory + r.theory,
        practical: acc.practical + r.practical,
        maxMarks: acc.maxMarks + r.maxMarks,
        total: acc.total + r.total,
      }),
      { theory: 0, practical: 0, maxMarks: 0, total: 0 },
    );
  }, [marksheetSubjects]);

  const passCount = enrichedRows.filter((r) => r.result === 'Pass').length;
  const topScore =
    enrichedRows.length > 0 ? Math.max(...enrichedRows.map((r) => r.total)) : 0;
  const avgScore =
    enrichedRows.length > 0
      ? Math.round(
          enrichedRows.reduce((sum, r) => sum + r.total, 0) / enrichedRows.length,
        )
      : 0;

  const startEdit = (row) => {
    setEditingStudentId(row.student.studentId);
    setDraftSubject(row.subject);
    setDraftInternal(String(row.internal));
    setDraftSemester(String(row.semester));
  };

  const handleSave = (studentId) => {
    const internalNum = Math.max(0, Math.min(40, Number(draftInternal) || 0));
    const semesterNum = Math.max(0, Math.min(60, Number(draftSemester) || 0));
    onSaveMarks(studentId, {
      subject: draftSubject.trim() || 'Core Subject',
      internal: internalNum,
      semester: semesterNum,
    });
    setEditingStudentId(null);
  };

  const handleDownloadAllMarks = () => {
    downloadCsvFile(
      'all_students_marks.csv',
      [
        'Roll Number',
        'Student Name',
        'Department',
        'Subject',
        'Internal (40)',
        'Semester (60)',
        'Total (100)',
        'Grade',
        'Result',
      ],
      enrichedRows.map((r) => [
        r.student.studentId,
        r.student.fullName,
        r.student.department,
        r.subject,
        r.internal,
        r.semester,
        r.total,
        r.grade,
        r.result,
      ]),
    );
  };

  const handleDownloadMarksheet = () => {
    if (!activeMarksheetRow) return;
    downloadCsvFile(
      `${activeMarksheetRow.student.studentId}_marksheet.csv`,
      [
        'Subject Code',
        'Subject Name',
        'Theory Marks',
        'Practical Marks',
        'Total Max. Marks',
        'Total',
      ],
      [
        ...marksheetSubjects.map((s) => [
          s.code,
          s.name,
          s.theory,
          s.practical,
          s.maxMarks,
          s.total,
        ]),
        [
          'TOTAL',
          `${activeMarksheetRow.student.fullName} (${activeMarksheetRow.student.studentId})`,
          marksheetTotals.theory,
          marksheetTotals.practical,
          marksheetTotals.maxMarks,
          marksheetTotals.total,
        ],
      ],
    );
  };

  return (
    <section className="overview-container" aria-label="Marks Management">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Award size={20} />
          </div>
          <div>
            <span className="kpi-label">Evaluated Students</span>
            <strong className="kpi-value">{enrichedRows.length}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="kpi-label">Passed Results</span>
            <strong className="kpi-value kpi-mint">{passCount}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <TrendingUp size={20} />
          </div>
          <div>
            <span className="kpi-label">Average Total</span>
            <strong className="kpi-value">{avgScore} / 100</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Award size={20} />
          </div>
          <div>
            <span className="kpi-label">Highest Score</span>
            <strong className="kpi-value kpi-mint">{topScore} / 100</strong>
          </div>
        </div>
      </div>

      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div>
            <h2 className="card-title">
              {viewMode === 'table'
                ? 'Marks & Results Directory'
                : 'Official Student Marksheet'}
            </h2>
            <p className="card-subtitle">
              {viewMode === 'table'
                ? 'Internal (40) + Semester (60) = Total (100)'
                : 'Subject-wise theory & practical marks breakdown'}
            </p>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className={`status-filter-pill ${
                viewMode === 'table' ? 'is-selected' : ''
              }`}
              onClick={() => setViewMode('table')}
            >
              Marks Table
            </button>
            <button
              type="button"
              className={`status-filter-pill ${
                viewMode === 'marksheet' ? 'is-selected' : ''
              }`}
              onClick={() => setViewMode('marksheet')}
            >
              <FileText size={13} style={{ marginRight: 4 }} />
              Marksheet
            </button>
            {viewMode === 'table' ? (
              <button
                type="button"
                className="btn-card-pill"
                onClick={handleDownloadAllMarks}
                disabled={enrichedRows.length === 0}
              >
                <Download size={13} />
                <span>Download CSV</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-card-pill"
                  onClick={handleDownloadMarksheet}
                  disabled={!activeMarksheetRow}
                >
                  <Download size={13} />
                  <span>Download</span>
                </button>
                <button
                  type="button"
                  className="btn-card-pill"
                  onClick={() =>
                    printA4Document({
                      docTitle: 'Official Semester Marksheet',
                      docSubtitle: `${activeMarksheetRow.student.department} • ${activeMarksheetRow.student.year}`,
                      badgeText: `CGPA ${Number(activeMarksheetRow.student.gpa).toFixed(2)} / 10`,
                      fields: [
                        ['Student Name', activeMarksheetRow.student.fullName],
                        ['Register Number', activeMarksheetRow.student.studentId],
                        ['Department', activeMarksheetRow.student.department],
                        ['Academic Year', activeMarksheetRow.student.year],
                        ['Admission Date', activeMarksheetRow.student.enrollmentDate],
                        ['Overall CGPA', `${Number(activeMarksheetRow.student.gpa).toFixed(2)} / 10.00`],
                      ],
                      tableHeaders: ['Course Code', 'Course Name', 'Theory', 'Practical', 'Max Marks', 'Total', 'Grade', 'Result'],
                      tableRows: [
                        ...marksheetSubjects.map((s) => [
                          s.code,
                          s.name,
                          s.theory,
                          s.practical,
                          s.maxMarks,
                          s.total,
                          s.grade,
                          s.result,
                        ]),
                        [
                          'TOTAL',
                          'Aggregate',
                          marksheetTotals.theory,
                          marksheetTotals.practical,
                          marksheetTotals.maxMarks,
                          marksheetTotals.total,
                          activeMarksheetRow.grade,
                          activeMarksheetRow.result,
                        ],
                      ],
                      summaryText: `Result: ${activeMarksheetRow.result} • Overall Grade: ${activeMarksheetRow.grade} • Aggregate: ${marksheetTotals.total}/${marksheetTotals.maxMarks}`,
                      includeGradesAndDisclaimer: true,
                    })
                  }
                  disabled={!activeMarksheetRow}
                >
                  <Printer size={13} />
                  <span>Print</span>
                </button>
              </>
            )}
          </div>
        </div>

        {viewMode === 'table' ? (
          <div className="erp-table-wrap">
            <table className="erp-table">
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student Name</th>
                  <th>Subject</th>
                  <th>Internal (40)</th>
                  <th>Semester (60)</th>
                  <th>Total (100)</th>
                  <th>Grade &amp; Result</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {enrichedRows.map((row) => {
                  const isRowEditing = editingStudentId === row.student.studentId;
                  return (
                    <tr key={row.student.id}>
                      <td>{row.student.studentId}</td>
                      <td>
                        <strong>{row.student.fullName}</strong>
                      </td>
                      <td>
                        {isRowEditing ? (
                          <input
                            type="text"
                            className="inline-edit-input"
                            value={draftSubject}
                            onChange={(e) => setDraftSubject(e.target.value)}
                          />
                        ) : (
                          row.subject
                        )}
                      </td>
                      <td>
                        {isRowEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="40"
                            className="inline-num-input"
                            value={draftInternal}
                            onChange={(e) => setDraftInternal(e.target.value)}
                          />
                        ) : (
                          row.internal
                        )}
                      </td>
                      <td>
                        {isRowEditing ? (
                          <input
                            type="number"
                            min="0"
                            max="60"
                            className="inline-num-input"
                            value={draftSemester}
                            onChange={(e) => setDraftSemester(e.target.value)}
                          />
                        ) : (
                          row.semester
                        )}
                      </td>
                      <td>
                        <strong className="leader-gpa">{row.total}</strong>
                      </td>
                      <td>
                        <span
                          className={`status-badge ${
                            row.result === 'Pass' ? 'badge-active' : 'badge-leave'
                          }`}
                        >
                          {row.grade} &bull; {row.result}
                        </span>
                      </td>
                      <td>
                        <div className="card-actions">
                          <button
                            type="button"
                            className="btn-card-pill"
                            onClick={() => {
                              setSelectedMarksheetId(row.student.studentId);
                              setViewMode('marksheet');
                            }}
                          >
                            Marksheet
                          </button>
                          {isAdmin &&
                            (isRowEditing ? (
                              <button
                                type="button"
                                className="btn-card-pill"
                                onClick={() => handleSave(row.student.studentId)}
                              >
                                <Save size={13} />
                                <span>Save</span>
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="btn-card-pill"
                                onClick={() => startEdit(row)}
                              >
                                <Pencil size={13} />
                                <span>Edit</span>
                              </button>
                            ))}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : activeMarksheetRow ? (
          <div>
            {isAdmin && enrichedRows.length > 1 && (
              <div style={{ marginBottom: 14, maxWidth: 320 }}>
                <select
                  className="filter-select"
                  value={activeMarksheetRow.student.studentId}
                  onChange={(e) => setSelectedMarksheetId(e.target.value)}
                  aria-label="Select student for marksheet"
                >
                  {enrichedRows.map((r) => (
                    <option key={r.student.id} value={r.student.studentId}>
                      {r.student.studentId} — {r.student.fullName}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="profile-table-layout">
              <div className="photo-frame" aria-hidden="true">
                {getInitials(activeMarksheetRow.student.fullName)}
              </div>

              <table className="info-kv-table">
                <tbody>
                  <tr>
                    <td className="info-kv-label">Roll Number</td>
                    <td className="info-kv-value">
                      {activeMarksheetRow.student.studentId}
                    </td>
                    <td className="info-kv-label">Student Name</td>
                    <td className="info-kv-value">
                      {activeMarksheetRow.student.fullName}
                    </td>
                  </tr>
                  <tr>
                    <td className="info-kv-label">Course</td>
                    <td className="info-kv-value">
                      {activeMarksheetRow.student.department}
                    </td>
                    <td className="info-kv-label">Semester / Year</td>
                    <td className="info-kv-value">
                      {activeMarksheetRow.student.year}
                    </td>
                  </tr>
                  <tr>
                    <td className="info-kv-label">Admission Date</td>
                    <td className="info-kv-value">
                      {activeMarksheetRow.student.enrollmentDate}
                    </td>
                    <td className="info-kv-label">Overall CGPA</td>
                    <td className="info-kv-value detail-gpa">
                      {Number(activeMarksheetRow.student.gpa).toFixed(2)} / 10.00
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="card-actions" style={{ marginBottom: 14 }}>
              <button
                type="button"
                className="btn-mint-primary btn-sm"
                onClick={() =>
                  printA4Document({
                    docTitle: 'Official Semester Marksheet',
                    docSubtitle: `${activeMarksheetRow.student.department} • ${activeMarksheetRow.student.year}`,
                    badgeText: `CGPA ${Number(activeMarksheetRow.student.gpa).toFixed(2)} / 10`,
                    fields: [
                      ['Student Name', activeMarksheetRow.student.fullName],
                      ['Register Number', activeMarksheetRow.student.studentId],
                      ['Department', activeMarksheetRow.student.department],
                      ['Academic Year', activeMarksheetRow.student.year],
                      ['Admission Date', activeMarksheetRow.student.enrollmentDate],
                      ['Overall CGPA', `${Number(activeMarksheetRow.student.gpa).toFixed(2)} / 10.00`],
                    ],
                    tableHeaders: ['Course Code', 'Course Name', 'Theory', 'Practical', 'Max Marks', 'Total', 'Grade', 'Result'],
                    tableRows: [
                      ...marksheetSubjects.map((s) => [
                        s.code,
                        s.name,
                        s.theory,
                        s.practical,
                        s.maxMarks,
                        s.total,
                        s.grade,
                        s.result,
                      ]),
                      [
                        'TOTAL',
                        'Aggregate',
                        marksheetTotals.theory,
                        marksheetTotals.practical,
                        marksheetTotals.maxMarks,
                        marksheetTotals.total,
                        activeMarksheetRow.grade,
                        activeMarksheetRow.result,
                      ],
                    ],
                    summaryText: `Result: ${activeMarksheetRow.result} • Grade: ${activeMarksheetRow.grade} • Aggregate: ${marksheetTotals.total}/${marksheetTotals.maxMarks}`,
                    includeGradesAndDisclaimer: true,
                  })
                }
              >
                <Download size={14} />
                <span>Download</span>
              </button>
            </div>

            <div className="erp-table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Subject Code</th>
                    <th>Subject Name</th>
                    <th>Theory Marks</th>
                    <th>Practical Marks</th>
                    <th>Total Max. Marks</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {marksheetSubjects.map((sub) => (
                    <tr key={sub.code}>
                      <td>{sub.code}</td>
                      <td>{sub.name}</td>
                      <td>{sub.theory}</td>
                      <td>{sub.practical}</td>
                      <td>{sub.maxMarks}</td>
                      <td>
                        <strong>{sub.total}</strong>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td colSpan={2}>Total Marks</td>
                    <td>{marksheetTotals.theory}</td>
                    <td>{marksheetTotals.practical}</td>
                    <td>{marksheetTotals.maxMarks}</td>
                    <td>{marksheetTotals.total}</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        ) : (
          <p className="empty-inline-text">No student records available.</p>
        )}
      </div>
    </section>
  );
}
