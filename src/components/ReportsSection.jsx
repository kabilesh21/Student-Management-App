import { Download, FileJson, FileSpreadsheet, Printer, ShieldCheck } from 'lucide-react';
import { getProfileForStudent } from '../data/studentProfilesData';
import { printA4Document } from '../utils/a4PrintUtils';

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
  studentProfiles = {},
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

  const masterStudentRows = [...scopedStudents]
    .sort((a, b) => a.studentId.localeCompare(b.studentId))
    .map((s) => {
      const prof = getProfileForStudent(studentProfiles, s);
      const marks = marksByStudent[s.studentId] || {
        subject: `${s.department} Core`,
        internal: Math.min(40, Math.round((parseFloat(s.gpa) || 8.5) * 3.8)),
        semester: Math.min(60, Math.round((parseFloat(s.gpa) || 8.5) * 5.7)),
      };
      const totalMarks = Number(marks.internal) + Number(marks.semester);
      return {
        student: s,
        bloodGroup: prof?.personal?.bloodGroup || '-',
        dob: prof?.personal?.dob || '-',
        community: prof?.personal?.community || '-',
        address: prof?.contact?.permanentAddress || s.address || '-',
        district: prof?.contact?.district || '-',
        parentName: prof?.parent?.fatherName || '-',
        parentPhone: prof?.parent?.parentPhone || '-',
        livingMode: prof?.living?.livingMode || '-',
        transportMode: prof?.living?.transportMode || '-',
        internal: marks.internal,
        semester: marks.semester,
        totalMarks,
        cgpa: Number(s.gpa).toFixed(2),
      };
    });

  const handleExportOverallMasterCsv = () => {
    const headers = [
      'S.No',
      'Roll Number',
      'Student Name',
      'Department',
      'Year',
      'Email',
      'Phone',
      'DOB',
      'Blood Group',
      'Community',
      'Address',
      'District',
      'Parent Name',
      'Parent Phone',
      'Living Mode',
      'Transport Mode',
      'Internal Marks (40)',
      'Semester Marks (60)',
      'Total Marks (100)',
      'CGPA (Out of 10)',
      'Status',
    ];
    const rows = masterStudentRows.map((r, idx) => [
      idx + 1,
      r.student.studentId,
      r.student.fullName,
      r.student.department,
      r.student.year,
      r.student.email,
      r.student.phone,
      r.dob,
      r.bloodGroup,
      r.community,
      r.address,
      r.district,
      r.parentName,
      r.parentPhone,
      r.livingMode,
      r.transportMode,
      r.internal,
      r.semester,
      r.totalMarks,
      r.cgpa,
      r.student.status,
    ]);
    const csv = [headers, ...rows].map((r) => r.map(escapeCsv).join(',')).join('\n');
    downloadFile('overall_student_master_report.csv', csv, 'text/csv;charset=utf-8;');
  };

  const handleExportOverallMasterPdf = () => {
    printA4Document({
      docTitle: 'Overall Student Master Report',
      docSubtitle: `Complete Academic & Personal Registry • ${masterStudentRows.length} Student(s)`,
      badgeText: `${masterStudentRows.length} Students`,
      tableHeaders: [
        'Roll No.',
        'Name',
        'Dept / Yr',
        'Blood',
        'Marks (100)',
        'CGPA',
        'Address',
      ],
      tableRows: masterStudentRows.map((r) => [
        r.student.studentId,
        r.student.fullName,
        `${r.student.department} (${r.student.year})`,
        r.bloodGroup,
        `${r.totalMarks} (${r.internal}+${r.semester})`,
        r.cgpa,
        r.address,
      ]),
      summaryText: `Dynamic University Consolidated Student Master Report (${masterStudentRows.length} students).`,
    });
  };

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
              onClick={handleExportOverallMasterCsv}
              disabled={scopedStudents.length === 0}
            >
              <div className="leader-left">
                <span className="kpi-icon-box" aria-hidden="true">
                  <FileSpreadsheet size={18} />
                </span>
                <div>
                  <div className="leader-name">Overall Student Master Report (CSV)</div>
                  <div className="leader-dept">
                    Name, Roll No, Address, Blood Group, Parent, Marks &amp; CGPA ({scopedStudents.length} students)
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

      {/* Overall Student Master Report Table */}
      <div className="glass-card overview-panel" style={{ marginTop: 18 }}>
        <div className="card-section-header" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div>
            <h2 className="card-title">Overall Student Master Report</h2>
            <p className="card-subtitle">
              Roll Number, Name, Address, Blood Group, Marks, CGPA, Parent &amp; Living Details
            </p>
          </div>
          <div className="card-actions">
            <button
              type="button"
              className="btn-card-pill"
              onClick={handleExportOverallMasterCsv}
              disabled={masterStudentRows.length === 0}
            >
              <Download size={13} />
              <span>Download CSV</span>
            </button>
            <button
              type="button"
              className="btn-mint-primary btn-sm"
              onClick={handleExportOverallMasterPdf}
              disabled={masterStudentRows.length === 0}
            >
              <Printer size={13} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

        <div className="erp-table-wrap">
          <table className="erp-table">
            <thead>
              <tr>
                <th>Roll No.</th>
                <th>Name</th>
                <th>Department</th>
                <th>Blood Group</th>
                <th>Marks (100)</th>
                <th>CGPA</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Living / Transport</th>
              </tr>
            </thead>
            <tbody>
              {masterStudentRows.map((r) => (
                <tr key={r.student.id}>
                  <td>
                    <strong>{r.student.studentId}</strong>
                  </td>
                  <td>{r.student.fullName}</td>
                  <td>
                    {r.student.department} ({r.student.year})
                  </td>
                  <td>{r.bloodGroup}</td>
                  <td>
                    <strong>{r.totalMarks}</strong> ({r.internal}+{r.semester})
                  </td>
                  <td>
                    <strong>{r.cgpa}</strong>
                  </td>
                  <td>{r.student.phone}</td>
                  <td style={{ maxWidth: 220 }}>{r.address}</td>
                  <td>
                    {r.livingMode} &bull; {r.transportMode}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
