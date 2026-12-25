import { useMemo, useState } from 'react';
import { Calendar, CheckCircle2, Download, FileUp, Plus, Printer, Trash2 } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { printA4Document } from '../utils/a4PrintUtils';
import { downloadCsvFile } from '../utils/exportUtils';

/**
 * Assignment Management: upload assignments, track deadlines, and submission status.
 */
export default function AssignmentsSection({
  assignments,
  students = [],
  facultyList,
  onCreateAssignment,
  onDeleteAssignment,
  onSubmitAssignment,
  isAdmin,
  currentStudentId,
}) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [deadline, setDeadline] = useState('2026-12-28');
  const [faculty, setFaculty] = useState(facultyList[0]?.name || 'Dr. Eleanor Vance');
  const [description, setDescription] = useState('');
  const [fileDrafts, setFileDrafts] = useState({});

  const studentNameMap = useMemo(() => {
    const map = {};
    for (const s of students) {
      map[s.studentId] = s.fullName;
    }
    return map;
  }, [students]);

  const buildSubmissionRows = (targetAssignments) => {
    const rows = [];
    for (const asg of targetAssignments) {
      const entries = Object.entries(asg.submissions || {}).filter(
        ([, v]) => v.status === 'Submitted' || v.status === 'Graded',
      );
      for (const [stuId, info] of entries) {
        rows.push([
          asg.title,
          asg.subject,
          stuId,
          studentNameMap[stuId] || 'Registered Student',
          info.fileName || '-',
          info.submittedAt || '-',
          info.status,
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
      description: description.trim() || 'Complete and upload before the deadline.',
      submissions: {},
    });
    setTitle('');
    setSubject('');
    setDescription('');
  };

  const handleStudentSubmit = (assignmentId) => {
    const fileName =
      (fileDrafts[assignmentId] || '').trim() ||
      `${currentStudentId || 'student'}_submission.pdf`;
    onSubmitAssignment(assignmentId, currentStudentId || 'STU-2026-001', fileName);
    setFileDrafts((prev) => ({ ...prev, [assignmentId]: '' }));
  };

  return (
    <section className="overview-container" aria-label="Assignment Management">
      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Upload Assignment</h2>
                <p className="card-subtitle">Publish coursework and set submission deadlines</p>
              </div>
              <span className="mode-badge mode-new">Admin</span>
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
                  placeholder="Brief guidelines or deliverable format"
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
            const submittedCount = submissionEntries.filter(
              ([, v]) => v.status === 'Submitted' || v.status === 'Graded',
            ).length;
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
                      <span className="meta-label">Submissions</span>
                      <strong className="meta-value">{submittedCount} Received</strong>
                    </div>
                    <div className="card-actions" style={{ marginBottom: 6 }}>
                      <button
                        type="button"
                        className="btn-card-pill"
                        onClick={() => {
                          const rows = buildSubmissionRows([asg]);
                          downloadCsvFile(
                            `${asg.id}_submissions.csv`,
                            [
                              'Assignment',
                              'Subject',
                              'Roll Number',
                              'Student Name',
                              'Submitted File',
                              'Submitted Date',
                              'Status',
                            ],
                            rows,
                          );
                        }}
                      >
                        <Download size={12} />
                        <span>CSV</span>
                      </button>
                      <button
                        type="button"
                        className="btn-card-pill"
                        onClick={() => {
                          const rows = buildSubmissionRows([asg]);
                          printA4Document({
                            docTitle: 'Assignment Submission Report',
                            docSubtitle: `${asg.title} (${asg.subject} • ${asg.department})`,
                            badgeText: `${submittedCount} Submitted`,
                            fields: [
                              ['Assignment Title', asg.title],
                              ['Subject', asg.subject],
                              ['Department', asg.department],
                              ['Faculty', asg.faculty],
                              ['Deadline', asg.deadline],
                              ['Total Submitted', `${submittedCount} Student(s)`],
                            ],
                            tableHeaders: [
                              'Roll Number',
                              'Student Name',
                              'Submitted File',
                              'Date',
                              'Status',
                            ],
                            tableRows:
                              rows.length > 0
                                ? rows.map((r) => [r[2], r[3], r[4], r[5], r[6]])
                                : [['-', 'No submissions received yet', '-', '-', 'Pending']],
                            summaryText: `Dynamic University Assignment Registry — ${submittedCount} submission(s) recorded.`,
                          });
                        }}
                      >
                        <Printer size={12} />
                        <span>PDF</span>
                      </button>
                    </div>
                    <div className="tag-group">
                      {submissionEntries.length === 0 ? (
                        <span className="meta-label">No submissions yet</span>
                      ) : (
                        submissionEntries.map(([stuId, info]) => (
                          <span
                            key={stuId}
                            className={`status-badge ${
                              info.status === 'Pending'
                                ? 'badge-leave'
                                : 'badge-active'
                            }`}
                          >
                            {stuId} ({studentNameMap[stuId] || 'Student'}): {info.status}
                          </span>
                        ))
                      )}
                    </div>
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
                      <div className="search-top-row">
                        <input
                          type="text"
                          className="search-input"
                          style={{ paddingLeft: 14 }}
                          placeholder="Submission file name or GitHub link..."
                          value={fileDrafts[asg.id] || ''}
                          onChange={(e) =>
                            setFileDrafts((prev) => ({
                              ...prev,
                              [asg.id]: e.target.value,
                            }))
                          }
                        />
                        <button
                          type="button"
                          className="btn-mint-primary"
                          style={{ flex: '0 0 auto' }}
                          onClick={() => handleStudentSubmit(asg.id)}
                        >
                          <FileUp size={15} />
                          <span>Submit</span>
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
