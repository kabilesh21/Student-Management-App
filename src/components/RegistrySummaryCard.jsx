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
              <strong>{avgGpa}</strong> Avg GPA
            </span>
          </div>
        </div>

        <div className="mint-illustration" aria-hidden="true">
          <svg
            viewBox="0 0 220 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="mint-card-svg"
          >
            <rect
              x="54"
              y="22"
              width="124"
              height="74"
              rx="14"
              transform="rotate(8 54 22)"
              fill="#93C5FD"
              fillOpacity="0.65"
            />
            <rect
              x="34"
              y="16"
              width="128"
              height="76"
              rx="14"
              transform="rotate(-7 34 16)"
              fill="url(#mintGrad)"
            />
            <rect
              x="46"
              y="32"
              width="24"
              height="18"
              rx="4"
              transform="rotate(-7 46 32)"
              fill="#FBBF24"
            />
            <rect
              x="49"
              y="62"
              width="52"
              height="7"
              rx="3.5"
              transform="rotate(-7 49 62)"
              fill="white"
              fillOpacity="0.85"
            />
            <rect
              x="108"
              y="55"
              width="28"
              height="7"
              rx="3.5"
              transform="rotate(-7 108 55)"
              fill="white"
              fillOpacity="0.55"
            />
            <circle cx="144" cy="30" r="10" fill="white" fillOpacity="0.3" />
            <defs>
              <linearGradient
                id="mintGrad"
                x1="34"
                y1="16"
                x2="162"
                y2="92"
                gradientUnits="userSpaceOnUse"
              >
                <stop stopColor="#2563EB" />
                <stop offset="1" stopColor="#60A5FA" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    </aside>
  );
}
