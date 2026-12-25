import { Award, BookOpen, Users } from 'lucide-react';

/**
 * Left-column summary card reflecting the uploaded image's account card & mint graphic aesthetic.
 */
export default function RegistrySummaryCard({ students, onOpenOverview }) {
  const totalCount = students.length;
  const activeCount = students.filter((s) => s.status === 'Active').length;
  const avgGpa =
    totalCount > 0
      ? (
          students.reduce((sum, s) => sum + (parseFloat(s.gpa) || 0), 0) /
          totalCount
        ).toFixed(2)
      : '0.00';

  return (
    <aside className="glass-card summary-card" aria-label="Academic Registry Summary">
      <div className="summary-top">
        <div>
          <h3 className="card-title">Academic Registry</h3>
          <div className="summary-meta-list">
            <div className="summary-meta-item">
              <span className="meta-label">Registrar</span>
              <span className="meta-value">Trevor Brown</span>
            </div>
            <div className="summary-meta-item">
              <span className="meta-label">Term</span>
              <span className="meta-value">Fall 2026</span>
            </div>
            <div className="summary-meta-item">
              <span className="meta-label">Campus</span>
              <span className="meta-value">New York</span>
            </div>
          </div>
        </div>

        <div className="summary-avatar-wrap">
          <div className="summary-avatar" aria-hidden="true">
            TB
          </div>
          <button
            type="button"
            className="btn-soft-pill btn-sm"
            onClick={onOpenOverview}
          >
            View Stats
          </button>
        </div>
      </div>

      <div className="summary-divider" />

      <div className="summary-bottom">
        <h4 className="summary-subtitle">Live Enrollment Snapshot</h4>
        <p className="summary-desc">
          Real-time directory totals update automatically as you register, edit, or remove students.
        </p>

        <div className="snapshot-pill-bar">
          <div className="snapshot-stat">
            <Users size={15} className="mint-icon" />
            <span>
              <strong>{totalCount}</strong> Total
            </span>
          </div>
          <div className="snapshot-stat">
            <BookOpen size={15} className="mint-icon" />
            <span>
              <strong>{activeCount}</strong> Active
            </span>
          </div>
          <div className="snapshot-stat">
            <Award size={15} className="mint-icon" />
            <span>
              <strong>{avgGpa}</strong> Avg CGPA
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
