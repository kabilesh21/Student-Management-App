import { useMemo, useState } from 'react';
import { Calendar, Check, Download, FileText, Plus, Printer, X } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { printA4Document } from '../utils/a4PrintUtils';
import { downloadCsvFile } from '../utils/exportUtils';

const LEAVE_TYPES = ['Medical Leave', 'Academic Event', 'Personal Leave', 'Emergency'];

function calculateLeaveDays(fromDate, toDate) {
  const start = new Date(fromDate);
  const end = new Date(toDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, diff);
}

/**
 * Leave Management: student leave requests and faculty/admin approval workflow.
 */
export default function LeaveSection({
  leaves,
  onCreateLeave,
  onUpdateLeaveStatus,
  isAdmin,
  currentUser,
}) {
  const [statusFilter, setStatusFilter] = useState('All');

  const [studentId, setStudentId] = useState(
    currentUser?.student?.studentId || 'STU-2026-001',
  );
  const [studentName, setStudentName] = useState(
    currentUser?.student?.fullName || 'Emily Carter',
  );
  const [department, setDepartment] = useState(
    currentUser?.student?.department || DEPARTMENTS[0],
  );
  const [type, setType] = useState(LEAVE_TYPES[0]);
  const [fromDate, setFromDate] = useState('2026-12-16');
  const [toDate, setToDate] = useState('2026-12-18');
  const [reason, setReason] = useState('');

  const visibleLeaves = useMemo(() => {
    return leaves.filter((lv) => {
      const matchRole =
        isAdmin ||
        !currentUser?.student?.studentId ||
        lv.studentId === currentUser.student.studentId;
      const matchStatus = statusFilter === 'All' || lv.status === statusFilter;
      return matchRole && matchStatus;
    });
  }, [leaves, isAdmin, currentUser, statusFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!reason.trim()) return;
    onCreateLeave({
      id: `lv-${Date.now()}`,
      studentId: studentId.trim().toUpperCase(),
      studentName: studentName.trim(),
      department,
      type,
      fromDate,
      toDate,
      reason: reason.trim(),
      status: 'Pending',
    });
    setReason('');
  };

  return (
    <section className="overview-container" aria-label="Leave Management">
      <div className="dashboard-grid">
        <div className="glass-card form-card">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Request Leave</h2>
              <p className="card-subtitle">Submit a leave application for faculty review</p>
            </div>
            <span className="mode-badge mode-new">Request</span>
          </div>

          <form onSubmit={handleSubmit} className="student-form">
            {isAdmin && (
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="lvStuId">Student ID</label>
                  <input
                    id="lvStuId"
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="lvStuName">Student Name</label>
                  <input
                    id="lvStuName"
                    type="text"
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                  />
                </div>
              </div>
            )}

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="lvType">Leave Type</label>
                <select
                  id="lvType"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                >
                  {LEAVE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="lvDept">Department</label>
                <select
                  id="lvDept"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  disabled={!isAdmin && Boolean(currentUser?.student)}
                >
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="lvFrom">From Date</label>
                <input
                  id="lvFrom"
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="lvTo">To Date</label>
                <input
                  id="lvTo"
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="lvReason">Reason *</label>
              <input
                id="lvReason"
                type="text"
                placeholder="Briefly describe the reason for leave"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="btn-mint-primary">
              <Plus size={16} />
              <span>Submit Leave Request</span>
            </button>
          </form>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Leave Requests &amp; Approvals</h2>
              <p className="card-subtitle">
                {isAdmin
                  ? 'Approve or reject student leave applications'
                  : 'Track status of your leave applications'}
              </p>
            </div>
            <div className="card-actions" style={{ flexWrap: 'wrap' }}>
              <div className="status-pills">
                {['All', 'Pending', 'Approved', 'Rejected'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`status-filter-pill ${
                      statusFilter === st ? 'is-selected' : ''
                    }`}
                    onClick={() => setStatusFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>
              {isAdmin && (
                <>
                  <button
                    type="button"
                    className="btn-card-pill"
                    disabled={visibleLeaves.length === 0}
                    onClick={() =>
                      downloadCsvFile(
                        `leave_report_${statusFilter.toLowerCase()}.csv`,
                        [
                          'Reg. Number',
                          'Student Name',
                          'Department',
                          'Leave Type',
                          'From Date',
                          'To Date',
                          'Days',
                          'Reason for Leave',
                          'Approval Status',
                        ],
                        visibleLeaves.map((lv) => [
                          lv.studentId,
                          lv.studentName,
                          lv.department,
                          lv.type,
                          lv.fromDate,
                          lv.toDate,
                          calculateLeaveDays(lv.fromDate, lv.toDate),
                          lv.reason,
                          lv.status,
                        ]),
                      )
                    }
                  >
                    <Download size={13} />
                    <span>Download CSV</span>
                  </button>
                  <button
                    type="button"
                    className="btn-mint-primary btn-sm"
                    disabled={visibleLeaves.length === 0}
                    onClick={() =>
                      printA4Document({
                        docTitle: 'Student Leave Applications Report',
                        docSubtitle: `Filter: ${statusFilter} • Total Records: ${visibleLeaves.length}`,
                        badgeText: `${statusFilter} Leaves`,
                        tableHeaders: [
                          'Reg. No.',
                          'Student Name',
                          'Reason for Leave',
                          'Duration',
                          'Days',
                          'Status',
                        ],
                        tableRows: visibleLeaves.map((lv) => [
                          lv.studentId,
                          lv.studentName,
                          `${lv.type}: ${lv.reason}`,
                          `${lv.fromDate} to ${lv.toDate}`,
                          `${calculateLeaveDays(lv.fromDate, lv.toDate)} day(s)`,
                          lv.status,
                        ]),
                        summaryText: `Dynamic University Leave Registry (${statusFilter}) — ${visibleLeaves.length} application(s).`,
                      })
                    }
                  >
                    <Printer size={13} />
                    <span>Download PDF</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {visibleLeaves.length === 0 ? (
            <p className="empty-inline-text">No leave requests in this category.</p>
          ) : (
            <div className="attendance-list">
              {visibleLeaves.map((lv) => (
                <div key={lv.id} className="attendance-row">
                  <div>
                    <div className="leader-name">
                      {lv.studentName}{' '}
                      <span className="meta-label">({lv.studentId})</span>
                    </div>
                    <div className="leader-dept">
                      <FileText size={12} style={{ marginRight: 4 }} />
                      {lv.type}: {lv.reason}
                    </div>
                    <div className="leader-dept">
                      <Calendar size={12} style={{ marginRight: 4 }} />
                      {lv.fromDate} → {lv.toDate} &bull; {lv.department}
                    </div>
                  </div>

                  <div className="attendance-actions">
                    <span
                      className={`status-badge ${
                        lv.status === 'Approved'
                          ? 'badge-active'
                          : lv.status === 'Pending'
                            ? 'badge-leave'
                            : 'badge-graduated'
                      }`}
                    >
                      {lv.status}
                    </span>

                    {isAdmin && lv.status === 'Pending' && (
                      <>
                        <button
                          type="button"
                          className="btn-card-pill"
                          onClick={() => onUpdateLeaveStatus(lv.id, 'Approved')}
                        >
                          <Check size={13} />
                          <span>Approve</span>
                        </button>
                        <button
                          type="button"
                          className="btn-card-pill btn-card-delete"
                          onClick={() => onUpdateLeaveStatus(lv.id, 'Rejected')}
                          aria-label="Reject leave"
                        >
                          <X size={13} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
