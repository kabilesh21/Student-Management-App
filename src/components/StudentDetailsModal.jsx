import { useEffect } from 'react';
import { Award, Download, Pencil, Trash2, X } from 'lucide-react';
import { downloadCsvFile } from '../utils/exportUtils';
import { getInitials } from '../utils/validation';

/**
 * Structured table-style Student Details modal with one-click CSV download & Marksheet link.
 */
export default function StudentDetailsModal({
  student,
  isAdmin = true,
  onClose,
  onEdit,
  onDeleteRequest,
  onViewMarksheet,
}) {
  useEffect(() => {
    if (!student) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [student, onClose]);

  if (!student) return null;

  const handleDownloadDetails = () => {
    downloadCsvFile(
      `${student.studentId}_details.csv`,
      ['Field', 'Value'],
      [
        ['Roll Number', student.studentId],
        ['Student Name', student.fullName],
        ['Email ID', student.email],
        ['Contact Number', student.phone],
        ['Address', student.address || 'N/A'],
        ['Course / Department', student.department],
        ['Semester / Year', student.year],
        ['Enrollment Date', student.enrollmentDate],
        ['Cumulative GPA', Number(student.gpa).toFixed(2)],
        ['Status', student.status],
      ],
    );
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-detail-title"
      onClick={onClose}
    >
      <div
        className="glass-card modal-card details-modal"
        style={{ maxWidth: 680 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <div>
            <h2 id="student-detail-title" className="modal-title">
              Student Details — {student.fullName}
            </h2>
            <p className="modal-subtitle">
              {student.studentId} &bull; {student.status}
            </p>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className="btn-card-pill"
              onClick={handleDownloadDetails}
            >
              <Download size={13} />
              <span>Download</span>
            </button>
            {onViewMarksheet && (
              <button
                type="button"
                className="btn-card-pill"
                onClick={() => {
                  onClose();
                  onViewMarksheet(student);
                }}
              >
                <Award size={13} />
                <span>Marksheet</span>
              </button>
            )}
            <button
              type="button"
              className="icon-circle-btn"
              onClick={onClose}
              aria-label="Close student details"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="profile-table-layout">
          <div className="photo-frame" aria-hidden="true">
            {getInitials(student.fullName)}
          </div>

          <table className="info-kv-table">
            <tbody>
              <tr>
                <td className="info-kv-label">Roll No</td>
                <td className="info-kv-value">{student.studentId}</td>
              </tr>
              <tr>
                <td className="info-kv-label">Student Name</td>
                <td className="info-kv-value">{student.fullName}</td>
              </tr>
              <tr>
                <td className="info-kv-label">Email ID</td>
                <td className="info-kv-value">{student.email}</td>
              </tr>
              <tr>
                <td className="info-kv-label">Contact Number</td>
                <td className="info-kv-value">{student.phone}</td>
              </tr>
              <tr>
                <td className="info-kv-label">Address</td>
                <td className="info-kv-value">
                  {student.address || 'No address provided'}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <table className="info-kv-table" style={{ marginBottom: 20 }}>
          <tbody>
            <tr>
              <td className="info-kv-label">Course / Dept</td>
              <td className="info-kv-value">{student.department}</td>
              <td className="info-kv-label">Semester / Year</td>
              <td className="info-kv-value">{student.year}</td>
            </tr>
            <tr>
              <td className="info-kv-label">Admission Date</td>
              <td className="info-kv-value">{student.enrollmentDate}</td>
              <td className="info-kv-label">Cumulative GPA</td>
              <td className="info-kv-value detail-gpa">
                {Number(student.gpa).toFixed(2)} / 4.00
              </td>
            </tr>
          </tbody>
        </table>

        <div className="modal-footer">
          {isAdmin ? (
            <button
              type="button"
              className="btn-soft-pill btn-danger-soft"
              onClick={() => {
                onClose();
                onDeleteRequest(student);
              }}
            >
              <Trash2 size={15} />
              <span>Delete</span>
            </button>
          ) : (
            <span />
          )}

          <div className="modal-footer-right">
            <button type="button" className="btn-soft-pill" onClick={onClose}>
              Close
            </button>
            {isAdmin && (
              <button
                type="button"
                className="btn-mint-primary"
                onClick={() => {
                  onClose();
                  onEdit(student);
                }}
              >
                <Pencil size={15} />
                <span>Edit Details</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
