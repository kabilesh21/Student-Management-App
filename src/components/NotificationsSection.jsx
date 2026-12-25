import { useMemo, useState } from 'react';
import { Bell, CheckCheck, Megaphone, Plus, Trash2 } from 'lucide-react';

const CATEGORIES = ['All', 'Exam Alert', 'Attendance Alert', 'Announcement'];

/**
 * Notifications module: exam alerts, attendance alerts, and campus announcements.
 */
export default function NotificationsSection({
  notifications,
  onCreateNotification,
  onMarkRead,
  onMarkAllRead,
  onDeleteNotification,
  isAdmin,
}) {
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [category, setCategory] = useState('Exam Alert');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const visibleNotifications = useMemo(
    () =>
      categoryFilter === 'All'
        ? notifications
        : notifications.filter((n) => n.category === categoryFilter),
    [notifications, categoryFilter],
  );

  const handlePublish = (e) => {
    e.preventDefault();
    if (!title.trim() || !message.trim()) return;
    onCreateNotification({
      id: `ntf-${Date.now()}`,
      category,
      title: title.trim(),
      message: message.trim(),
      date: new Date().toISOString().split('T')[0],
      read: false,
    });
    setTitle('');
    setMessage('');
  };

  return (
    <section className="overview-container" aria-label="Notifications">
      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Publish Alert</h2>
                <p className="card-subtitle">Send exam alerts or announcements to students</p>
              </div>
              <span className="mode-badge mode-new">Admin</span>
            </div>

            <form onSubmit={handlePublish} className="student-form">
              <div className="form-field">
                <label htmlFor="ntfCat">Category</label>
                <select
                  id="ntfCat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Exam Alert">Exam Alert</option>
                  <option value="Attendance Alert">Attendance Alert</option>
                  <option value="Announcement">Announcement</option>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="ntfTitle">Alert Title *</label>
                <input
                  id="ntfTitle"
                  type="text"
                  placeholder="e.g., Internal Assessment Schedule"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="ntfMsg">Message *</label>
                <input
                  id="ntfMsg"
                  type="text"
                  placeholder="Details for students and faculty..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Send Notification</span>
              </button>
            </form>
          </div>
        )}

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Alerts &amp; Announcements</h2>
              <p className="card-subtitle">
                Stay updated on exams, attendance warnings, and campus notices
              </p>
            </div>
            <button
              type="button"
              className="btn-soft-pill btn-sm"
              onClick={onMarkAllRead}
            >
              <CheckCheck size={14} />
              <span>Mark All Read</span>
            </button>
          </div>

          <div className="status-pills" style={{ marginBottom: 14 }}>
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`status-filter-pill ${
                  categoryFilter === cat ? 'is-selected' : ''
                }`}
                onClick={() => setCategoryFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="attendance-list">
            {visibleNotifications.map((item) => (
              <div
                key={item.id}
                className={`attendance-row ${!item.read ? 'notif-unread' : ''}`}
              >
                <div className="attendance-student">
                  <span className="kpi-icon-box" aria-hidden="true">
                    {item.category === 'Announcement' ? (
                      <Megaphone size={18} />
                    ) : (
                      <Bell size={18} />
                    )}
                  </span>
                  <div>
                    <div className="leader-name">
                      {item.title}{' '}
                      {!item.read && (
                        <span className="status-badge badge-active">New</span>
                      )}
                    </div>
                    <div className="leader-dept">{item.message}</div>
                    <div className="meta-label" style={{ marginTop: 3 }}>
                      {item.category} &bull; {item.date}
                    </div>
                  </div>
                </div>

                <div className="attendance-actions">
                  {!item.read && (
                    <button
                      type="button"
                      className="btn-card-pill"
                      onClick={() => onMarkRead(item.id)}
                    >
                      Mark Read
                    </button>
                  )}
                  {isAdmin && (
                    <button
                      type="button"
                      className="btn-card-pill btn-card-delete"
                      onClick={() => onDeleteNotification(item.id)}
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
