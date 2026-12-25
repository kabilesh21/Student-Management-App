import { useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Download,
  Eye,
  FileUp,
  Plus,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { printA4Document } from '../utils/a4PrintUtils';
import { downloadCsvFile } from '../utils/exportUtils';

/**
 * Assignment Management: student PDF/PPT/Doc uploads, faculty review/approval,
 * and Overall Assignment Submission Report (Submitted / Pending Review / Not Submitted) in CSV & PDF.
 */
export default function AssignmentsSection({
  assignments,
  students = [],
  facultyList,
  onCreateAssignment,
  onDeleteAssignment,
  onSubmitAssignment,
  onReviewAssignment,
  isAdmin,
  currentStudentId,
}) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [deadline, setDeadline] = useState('2026-12-28');
  const [faculty, setFaculty] = useState(facultyList[0]?.name || 'Dr. Senthil Kumar R');
  const [description, setDescription] = useState('');
  const [viewingSubmission, setViewingSubmission] = useState(null);

  const studentNameMap = useMemo(() => {
    const map = {};
    for (const s of students) {
      map[s.studentId] = s.fullName;
    }
    return map;
  }, [students]);

  const buildOverallSubmissionRows = () => {
    const rows = [];
    for (const asg of assignments) {
      const deptStudents = students.filter((s) => s.department === asg.department);
      const targetList = deptStudents.length > 0 ? deptStudents : students;
      for (const stu of targetList) {
        const sub = asg.submissions?.[stu.studentId];
        const status = sub ? sub.status : 'Not Submitted';
        rows.push([
          asg.title,
          asg.subject,
          asg.department,
          stu.studentId,
          stu.fullName,
          sub?.fileName || '-',
          sub?.submittedAt || '-',
          status,
        ]);
      }
    }
    return rows;
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!title.trim() || !subject.trim()) return;
    onCreateAssignment({
      id: `asg-${Date.now()}`,
      title: title.trim(),
      subject: subject.trim(),
      department,
      deadline,
      faculty,
      description: description.trim() || 'Upload your PDF, PPT, or Document before the deadline.',
      submissions: {},
    });
    setTitle('');
    setSubject('');
    setDescription('');
  };

  const handleStudentFileUpload = (assignmentId, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onSubmitAssignment(assignmentId, currentStudentId || 'STU-2026-001', {
        fileName: file.name,
        fileType: file.type || 'application/octet-stream',
        dataUrl: typeof reader.result === 'string' && file.size <= 1500000 ? reader.result : '',
      });
    };
    reader.readAsDataURL(file);
    event.target.value = '';
  };

  const handleExportOverallCsv = () => {
    const rows = buildOverallSubmissionRows();
    downloadCsvFile(
      'overall_assignment_submissions.csv',
      [
        'Assignment Title',
        'Subject',
        'Department',
        'Roll Number',
        'Student Name',
        'Uploaded File',
        'Submitted Date',
        'Status',
      ],
      rows,
    );
  };

  const handleExportOverallPdf = () => {
    const rows = buildOverallSubmissionRows();
    const approvedCount = rows.filter((r) => r[7] === 'Approved' || r[7] === 'Submitted').length;
    const pendingCount = rows.filter((r) => r[7] === 'Pending Review').length;
    const notSubmittedCount = rows.filter((r) => r[7] === 'Not Submitted').length;

    printA4Document({
      docTitle: 'Overall Assignment Submission Report',
      docSubtitle: `Submitted, Pending Review & Not Submitted Status • ${rows.length} Record(s)`,
      badgeText: `${approvedCount} Approved`,
      fields: [
        ['Total Assignments', String(assignments.length)],
        ['Approved / Submitted', String(approvedCount)],
        ['Pending Review', String(pendingCount)],
        ['Not Submitted', String(notSubmittedCount)],
      ],
      tableHeaders: ['Assignment', 'Roll No.', 'Student Name', 'File', 'Status'],
      tableRows: rows.map((r) => [r[0], r[3], r[4], r[5], r[7]]),
      summaryText: `Dynamic University Assignment Report — Approved: ${approvedCount}, Pending Review: ${pendingCount}, Not Submitted: ${notSubmittedCount}.`,
    });
  };

  return (
    <section className="overview-container" aria-label="Assignment Management">
      {isAdmin && (
        <div className="glass-card search-bar-card">
          <div className="search-bottom-row">
            <div>
              <h2 className="card-title">Overall Assignment Submissions</h2>
              <p className="card-subtitle">
                Download Submitted, Pending Review &amp; Not Submitted status for all students
              </p>
            </div>
            <div className="card-actions">
              <button
                type="button"
                className="btn-card-pill"
                disabled={assignments.length === 0}
                onClick={handleExportOverallCsv}
              >
                <Download size={13} />
                <span>CSV</span>
              </button>
              <button
                type="button"
                className="btn-mint-primary btn-sm"
                disabled={assignments.length === 0}
                onClick={handleExportOverallPdf}
              >
                <Printer size={13} />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Upload Assignment</h2>
                <p className="card-subtitle">Publish coursework and set submission deadlines</p>
              </div>
              <span className="mode-badge mode-new">Faculty</span>
            </div>

            <form onSubmit={handleCreate} className="student-form">
              <div className="form-field">
                <label htmlFor="asgTitle">Assignment Title *</label>
                <input
                  id="asgTitle"
                  type="text"
                  placeholder="e.g., REST API & TiDB Lab"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="asgSubject">Subject *</label>
                  <input
                    id="asgSubject"
                    type="text"
                    placeholder="Cloud Architecture"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="asgDeadline">Deadline</label>
                  <input
                    id="asgDeadline"
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="asgDept">Department</label>
                  <select
                    id="asgDept"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="asgFac">Faculty</label>
                  <select
                    id="asgFac"
                    value={faculty}
                    onChange={(e) => setFaculty(e.target.value)}
                  >
                    {facultyList.map((f) => (
                      <option key={f.id} value={f.name}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="asgDesc">Instructions</label>
                <input
                  id="asgDesc"
                  type="text"
                  placeholder="PDF, PPT, or Document format instructions"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Publish Assignment</span>
              </button>
            </form>
          </div>
        )}

        <div className="students-card-grid">
          {assignments.map((asg) => {
            const submissionEntries = Object.entries(asg.submissions || {});
            const mySub = currentStudentId
              ? asg.submissions?.[currentStudentId]
              : null;

            return (
              <article key={asg.id} className="glass-card dept-card">
                <div className="student-card-header">
                  <div className="student-name-group">
                    <h3 className="student-name">{asg.title}</h3>
                  </div>
                  <div className="card-actions">
                    <span className="status-badge badge-leave">
                      <Calendar size={11} style={{ marginRight: 4 }} />
                      Due {asg.deadline}
                    </span>
                    {isAdmin && (
                      <button
                        type="button"
                        className="btn-card-pill btn-card-delete"
                        onClick={() => onDeleteAssignment(asg.id)}
                        aria-label={`Delete ${asg.title}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>

                <p className="summary-desc" style={{ margin: 0 }}>
                  <strong>{asg.subject}</strong> &bull; {asg.department} &bull;{' '}
                  {asg.faculty}
                  <br />
                  {asg.description}
                </p>

                {isAdmin ? (
                  <div className="dept-metrics-row">
                    <div className="dept-metric">
                      <span className="meta-label">Uploaded Documents (PDF / PPT / Doc)</span>
                      <strong className="meta-value">{submissionEntries.length} Uploaded</strong>
                    </div>

                    {submissionEntries.length === 0 ? (
                      <span className="meta-label">No student documents uploaded yet</span>
                    ) : (
                      <div className="leader-list">
                        {submissionEntries.map(([stuId, info]) => (
                          <div key={stuId} className="leader-row">
                            <div>
                              <div className="leader-name">
                                {stuId} — {studentNameMap[stuId] || 'Student'}
                              </div>
                              <div className="leader-dept">
                                {info.fileName} &bull; {info.submittedAt}
                              </div>
                            </div>
                            <div className="card-actions" style={{ gap: 6 }}>
                              <span
                                className={`status-badge ${
                                  info.status === 'Approved' || info.status === 'Submitted'
                                    ? 'badge-active'
                                    : 'badge-leave'
                                }`}
                              >
                                {info.status}
                              </span>
                              <button
                                type="button"
                                className="btn-card-pill"
                                onClick={() =>
                                  setViewingSubmission({
                                    assignmentId: asg.id,
                                    assignmentTitle: asg.title,
                                    stuId,
                                    studentName: studentNameMap[stuId] || 'Student',
                                    ...info,
                                  })
                                }
                              >
                                <Eye size={12} />
                                <span>View</span>
                              </button>
                              {info.status !== 'Approved' && onReviewAssignment && (
                                <button
                                  type="button"
                                  className="btn-mint-primary btn-sm"
                                  onClick={() => onReviewAssignment(asg.id, stuId, 'Approved')}
                                >
                                  <Check size={12} />
                                  <span>Approve</span>
                                </button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="assignment-submit-box">
                    {mySub && mySub.status !== 'Pending' ? (
                      <div className="snapshot-pill-bar">
                        <span className="snapshot-stat">
                          <CheckCircle2 size={15} className="mint-icon" />
                          <span>
                            <strong>{mySub.status}</strong> ({mySub.fileName})
                          </span>
                        </span>
                        <span className="meta-label">{mySub.submittedAt}</span>
                      </div>
                    ) : (
                      <div className="card-actions">
                        <label className="btn-mint-primary" style={{ cursor: 'pointer' }}>
                          <FileUp size={15} />
                          <span>Upload PDF / PPT / Doc</span>
                          <input
                            type="file"
                            accept=".pdf,.ppt,.pptx,.doc,.docx"
                            style={{ display: 'none' }}
                            onChange={(e) => handleStudentFileUpload(asg.id, e)}
                          />
                        </label>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Faculty Document Viewer & Approval Modal */}
      {viewingSubmission && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="View Student Assignment"
          onClick={() => setViewingSubmission(null)}
        >
          <div
            className="glass-card modal-card"
            style={{ maxWidth: 680 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2 className="modal-title">{viewingSubmission.assignmentTitle}</h2>
                <p className="modal-subtitle">
                  {viewingSubmission.stuId} — {viewingSubmission.studentName} &bull;{' '}
                  {viewingSubmission.fileName}
                </p>
              </div>
              <button
                type="button"
                className="icon-circle-btn"
                onClick={() => setViewingSubmission(null)}
                aria-label="Close document preview"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ marginTop: 14 }}>
              {viewingSubmission.dataUrl &&
              viewingSubmission.fileType?.includes('pdf') ? (
                <iframe
                  title={viewingSubmission.fileName}
                  src={viewingSubmission.dataUrl}
                  style={{ width: '100%', height: 380, border: '1px solid #cbd5e1', borderRadius: 8 }}
                />
              ) : (
                <div className="doc-vault-card">
                  <div>
                    <strong>{viewingSubmission.fileName}</strong>
                    <p className="doc-vault-meta">
                      Submitted on {viewingSubmission.submittedAt} &bull; Status:{' '}
                      {viewingSubmission.status}
                    </p>
                  </div>
                  {viewingSubmission.dataUrl && (
                    <a
                      href={viewingSubmission.dataUrl}
                      download={viewingSubmission.fileName}
                      className="btn-card-pill"
                    >
                      <Download size={13} />
                      <span>Download File</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            <div className="modal-footer" style={{ marginTop: 16 }}>
              <button
                type="button"
                className="btn-soft-pill"
                onClick={() => setViewingSubmission(null)}
              >
                Close
              </button>
              {onReviewAssignment && (
                <>
                  <button
                    type="button"
                    className="btn-card-pill btn-card-delete"
                    onClick={() => {
                      onReviewAssignment(
                        viewingSubmission.assignmentId,
                        viewingSubmission.stuId,
                        'Rejected',
                      );
                      setViewingSubmission(null);
                    }}
                  >
                    Reject
                  </button>
                  <button
                    type="button"
                    className="btn-mint-primary"
                    onClick={() => {
                      onReviewAssignment(
                        viewingSubmission.assignmentId,
                        viewingSubmission.stuId,
                        'Approved',
                      );
                      setViewingSubmission(null);
                    }}
                  >
                    <Check size={14} />
                    <span>Approve Submission</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
