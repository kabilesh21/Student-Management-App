import { Info, UserPlus, X } from 'lucide-react';

/**
 * Secondary contextual bar below the navbar.
 */
export default function SubHeader({
  isEditing,
  isAdmin,
  onStartRegister,
  onCancelEdit,
}) {
  return (
    <div className="sub-header">
      <div className="sub-header-info">
        <Info size={16} className="info-icon" aria-hidden="true" />
        <span>
          {isEditing
            ? 'Editing an existing student profile. Save your changes or cancel to return.'
            : isAdmin
              ? 'Admin Portal: Manage students, faculty, courses, attendance, marks, assignments, leaves, and reports.'
              : 'Student Portal: View your attendance, marks, timetable, assignments, leave requests, and alerts.'}
        </span>
      </div>

      {isAdmin &&
        (isEditing ? (
          <button
            type="button"
            className="pill-cta-btn pill-cta-neutral"
            onClick={onCancelEdit}
          >
            <X size={15} />
            <span>Cancel Edit</span>
          </button>
        ) : (
          <button
            type="button"
            className="pill-cta-btn"
            onClick={onStartRegister}
          >
            <UserPlus size={15} />
            <span>Add Student</span>
          </button>
        ))}
    </div>
  );
}
