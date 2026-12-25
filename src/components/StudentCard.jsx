import {
  CreditCard,
  Eye,
  GraduationCap,
  Mail,
  Pencil,
  Trash2,
} from 'lucide-react';
import { getInitials } from '../utils/validation';

const STATUS_CLASS_MAP = {
  Active: 'badge-active',
  'On Leave': 'badge-leave',
  Graduated: 'badge-graduated',
};

/**
 * Individual student card styled after the two-column frosted account cards in the reference image.
 */
export default function StudentCard({
  student,
  isEditing,
  isAdmin = true,
  onViewDetails,
  onEdit,
  onDeleteRequest,
}) {
  const statusClass = STATUS_CLASS_MAP[student.status] || 'badge-active';

  return (
    <article
      className={`glass-card student-card ${isEditing ? 'is-editing-card' : ''}`}
    >
      <div className="student-card-header">
        <div className="student-name-group">
          <h3 className="student-name">{student.fullName}</h3>
          <span className={`status-badge ${statusClass}`}>{student.status}</span>
        </div>

        <button
          type="button"
          className="card-info-trigger"
          onClick={() => onViewDetails(student)}
          title="View full student details"
          aria-label={`View full details for ${student.fullName}`}
        >
          <Eye size={15} />
        </button>
      </div>

      <div className="student-card-body">
        <div className="student-meta-stack">
          <div className="student-meta-line student-id-line">
            <CreditCard size={14} className="meta-icon" aria-hidden="true" />
            <span>{student.studentId}</span>
          </div>

          <div className="student-meta-line">
            <GraduationCap size={14} className="meta-icon" aria-hidden="true" />
            <span>
              {student.department} &bull; {student.year}
            </span>
          </div>

          <div className="student-meta-line">
            <Mail size={14} className="meta-icon" aria-hidden="true" />
            <span className="truncate-text">{student.email}</span>
          </div>
        </div>

        <div className="student-emblem" aria-hidden="true">
          <span>{getInitials(student.fullName)}</span>
        </div>
      </div>

      <div className="student-card-footer">
        <div className="gpa-highlight">
          <span className="gpa-value">{Number(student.gpa).toFixed(2)}</span>
          <span className="gpa-label">GPA</span>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-card-pill"
            onClick={() => onViewDetails(student)}
          >
            Details
          </button>

          {isAdmin && (
            <>
              <button
                type="button"
                className="btn-card-pill btn-card-edit"
                onClick={() => onEdit(student)}
                aria-label={`Edit ${student.fullName}`}
              >
                <Pencil size={13} />
                <span>Edit</span>
              </button>

              <button
                type="button"
                className="btn-card-pill btn-card-delete"
                onClick={() => onDeleteRequest(student)}
                aria-label={`Delete ${student.fullName}`}
              >
                <Trash2 size={13} />
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
