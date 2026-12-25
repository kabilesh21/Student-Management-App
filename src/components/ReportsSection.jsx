import { Download, FileJson, FileSpreadsheet, ShieldCheck } from 'lucide-react';

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

function escapeCsv(value) {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

const DEFAULT_REPORT_DATE = new Date().toISOString().split('T')[0];

/**
 * Reports module: Student reports, Attendance reports, and Academic reports.
 */
export default function ReportsSection({
  students,
  attendanceByDate,
  marksByStudent,
  isAdmin,
  currentStudentId,
}) {
  const scopedStudents =
    !isAdmin && currentStudentId
      ? students.filter((s) => s.studentId === currentStudentId)
      : students;

  const dateKeys = Object.keys(attendanceByDate);
  const effectiveDates =
    dateKeys.length > 0 ? dateKeys : [DEFAULT_REPORT_DATE];

  const attendanceSummary = scopedStudents.map((student) => {
    let present = 0;
    let late = 0;
    let absent = 0;
    for (const d of effectiveDates) {
      const val = attendanceByDate[d]?.[student.id] || 'Present';
      if (val === 'Present') present += 1;
      else if (val === 'Late') late += 1;
      else absent += 1;
    }
    const pct = Math.round(((present + late * 0.5) / effectiveDates.length) * 100);
    return { student, present, late, absent, pct };
  });

  const handleExportStudentCsv = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Email',
      'Phone',
      'Department',
      'Year',
      'GPA',
      'Enrollment Date',
      'Status',
      'Address',
    ];
    const rows = scopedStudents.map((s) => [
      s.studentId,
      s.fullName,
      s.email,
      s.phone,
      s.department,
      s.year,
      s.gpa,
      s.enrollmentDate,
      s.status,
      s.address || '',
    ]);
    const csv = [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n');
    downloadFile('student_report.csv', csv, 'text/csv;charset=utf-8;');
  };

  const handleExportAttendanceCsv = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Department',
      'Present Days',
      'Late Days',
      'Absent Days',
      'Attendance Percentage',
    ];
    const rows = attendanceSummary.map((item) => [
      item.student.studentId,
      item.student.fullName,
      item.student.department,
      item.present,
      item.late,
      item.absent,
      `${item.pct}%`,
    ]);
    const csv = [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n');
    downloadFile('attendance_report.csv', csv, 'text/csv;charset=utf-8;');
  };

  const handleExportAcademicCsv = () => {
    const headers = [
      'Student ID',
      'Full Name',
      'Department',
      'Subject',
      'Internal (40)',
      'Semester (60)',
      'Total (100)',
      'GPA',
    ];
    const rows = scopedStudents.map((s) => {
      const m = marksByStudent[s.studentId] || {
        subject: `${s.department} Core`,
        internal: 34,
        semester: 51,
      };
      const total = Number(m.internal) + Number(m.semester);
      return [
        s.studentId,
        s.fullName,
        s.department,
        m.subject,
        m.internal,
        m.semester,
        total,
        s.gpa,
      ];
    });
    const csv = [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n');
    downloadFile('academic_marks_report.csv', csv, 'text/csv;charset=utf-8;');
  };

  const handleExportJson = () => {
    downloadFile(
      'edumint_full_report.json',
      JSON.stringify(
        {
          generatedAt: new Date().toISOString(),
          students: scopedStudents,
          attendanceSummary: attendanceSummary.map((a) => ({
            studentId: a.student.studentId,
            fullName: a.student.fullName,
            percentage: a.pct,
          })),
        },
        null,
        2,
      ),
      'application/json',
    );
  };

  return (
    <section className="overview-container" aria-label="Reports Center">
      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Downloadable Reports</h2>
              <p className="card-subtitle">
                Export Student, Attendance, and Academic Reports
              </p>
            </div>
          </div>

          <div className="report-actions-stack">
            <button
              type="button"
              className="leader-row"
              onClick={handleExportStudentCsv}
              disabled={scopedStudents.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileSpreadsheet size={18} />
                </span>
                <div>
                  <div className="leader-name">Student Directory Report (CSV)</div>
                  <div className="leader-dept">
                    Profiles, departments &amp; enrollment ({scopedStudents.length} records)
                  </div>
                </div>
              </div>
              <span className="btn-card-pill">
                <Download size={13} />
                <span>CSV</span>
              </span>
            </button>

            <button
              type="button"
              className="leader-row"
              onClick={handleExportAttendanceCsv}
              disabled={scopedStudents.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileSpreadsheet size={18} />
                </span>
                <div>
                  <div className="leader-name">Attendance Percentage Report (CSV)</div>
                  <div className="leader-dept">
                    Present, late, absent counts &amp; monthly percentage
                  </div>
                </div>
              </div>
              <span className="btn-card-pill">
                <Download size={13} />
                <span>CSV</span>
              </span>
            </button>

            <button
              type="button"
              className="leader-row"
              onClick={handleExportAcademicCsv}
              disabled={scopedStudents.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileSpreadsheet size={18} />
                </span>
                <div>
                  <div className="leader-name">Academic Marks &amp; GPA Report (CSV)</div>
                  <div className="leader-dept">
                    Internal, semester marks, totals &amp; GPA
                  </div>
                </div>
              </div>
              <span className="btn-card-pill">
                <Download size={13} />
                <span>CSV</span>
              </span>
            </button>

            <button
              type="button"
              className="leader-row"
              onClick={handleExportJson}
              disabled={scopedStudents.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileJson size={18} />
                </span>
                <div>
                  <div className="leader-name">Full JSON Snapshot</div>
                  <div className="leader-dept">Complete structured data backup</div>
                </div>
              </div>
              <span className="btn-card-pill">
                <Download size={13} />
                <span>JSON</span>
              </span>
            </button>
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Attendance &amp; Academic Summary</h2>
              <p className="card-subtitle">
                Live preview across {scopedStudents.length} student(s)
              </p>
            </div>
          </div>

          <div className="leader-list">
            {attendanceSummary.map((item) => (
              <div key={item.student.id} className="leader-row">
                <div className="leader-left">
                  <span className="kpi-icon-box" aria-hidden="true">
                    <ShieldCheck size={18} />
                  </span>
                  <div>
                    <div className="leader-name">{item.student.fullName}</div>
                    <div className="leader-dept">
                      {item.student.studentId} &bull; GPA{' '}
                      {Number(item.student.gpa).toFixed(2)}
                    </div>
                  </div>
                </div>
                <span
                  className={`status-badge ${
                    item.pct < 75 ? 'badge-leave' : 'badge-active'
                  }`}
                >
                  {item.pct}% Attendance
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
