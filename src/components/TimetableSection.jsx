import { useMemo, useState } from 'react';
import { Download, Plus, Printer, Trash2 } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { printA4Document } from '../utils/a4PrintUtils';
import { downloadCsvFile } from '../utils/exportUtils';
import { buildFacultyLegend, getFacultyShortcut } from '../utils/validation';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const PERIOD_COLUMNS = [
  'Period 1',
  'Period 2',
  'Morning Break',
  'Period 3',
  'Period 4',
  'Lunch Break',
  'Period 5',
  'Period 6',
  'Period 7',
];

/**
 * Class Timetable & Faculty Timetable module.
 */
export default function TimetableSection({
  timetable,
  facultyList,
  onAddSlot,
  onDeleteSlot,
  isAdmin,
  studentDepartment,
}) {
  const [viewMode, setViewMode] = useState('class');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedFaculty, setSelectedFaculty] = useState('All');

  const [day, setDay] = useState('Monday');
  const [slot, setSlot] = useState('09:00 - 10:00 AM');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [className, setClassName] = useState('CS - 3rd Year');
  const [subject, setSubject] = useState('');
  const [faculty, setFaculty] = useState(facultyList[0]?.name || 'Dr. Eleanor Vance');
  const [room, setRoom] = useState('Room A-201');

  const classOptions = useMemo(
    () => ['All', ...new Set(timetable.map((t) => t.className))],
    [timetable],
  );

  const visibleSlots = useMemo(() => {
    return timetable.filter((item) => {
      if (!isAdmin && studentDepartment) {
        return item.department === studentDepartment;
      }
      if (viewMode === 'class' && selectedClass !== 'All') {
        return item.className === selectedClass;
      }
      if (viewMode === 'faculty' && selectedFaculty !== 'All') {
        return item.faculty === selectedFaculty;
      }
      return true;
    });
  }, [timetable, isAdmin, studentDepartment, viewMode, selectedClass, selectedFaculty]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!subject.trim()) return;
    onAddSlot({
      id: `tt-${Date.now()}`,
      day,
      slot: slot.trim(),
      department,
      className: className.trim(),
      subject: subject.trim(),
      faculty,
      room: room.trim() || 'Room 101',
    });
    setSubject('');
  };

  return (
    <section className="overview-container" aria-label="Timetable Management">
      <div className="glass-card search-bar-card">
        <div className="search-bottom-row">
          {!isAdmin && studentDepartment ? (
            <div className="status-pills">
              <span className="status-badge badge-active">
                {studentDepartment} Timetable Only
              </span>
              <span className="meta-label">
                Showing {visibleSlots.length} scheduled class(es) for your department
              </span>
            </div>
          ) : (
            <>
              <div className="status-pills">
                <button
                  type="button"
                  className={`status-filter-pill ${
                    viewMode === 'class' ? 'is-selected' : ''
                  }`}
                  onClick={() => setViewMode('class')}
                >
                  Class Timetable
                </button>
                <button
                  type="button"
                  className={`status-filter-pill ${
                    viewMode === 'faculty' ? 'is-selected' : ''
                  }`}
                  onClick={() => setViewMode('faculty')}
                >
                  Faculty Timetable
                </button>
              </div>

              <div className="department-select-wrap">
                {viewMode === 'class' ? (
                  <select
                    className="filter-select"
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    aria-label="Filter by Class"
                  >
                    {classOptions.map((c) => (
                      <option key={c} value={c}>
                        {c === 'All' ? 'All Classes' : c}
                      </option>
                    ))}
                  </select>
                ) : (
                  <select
                    className="filter-select"
                    value={selectedFaculty}
                    onChange={(e) => setSelectedFaculty(e.target.value)}
                    aria-label="Filter by Faculty"
                  >
                    <option value="All">All Faculty</option>
                    {facultyList.map((f) => (
                      <option key={f.id} value={f.name}>
                        {f.name}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </>
          )}

          <div className="card-actions">
            <button
              type="button"
              className="btn-card-pill"
              disabled={visibleSlots.length === 0}
              onClick={() =>
                downloadCsvFile(
                  'timetable_schedule.csv',
                  ['Day', 'Period', 'Time Slot', 'Department', 'Subject', 'Faculty', 'Room'],
                  visibleSlots.map((s) => [
                    s.day,
                    s.period || 'Period',
                    s.slot,
                    s.department,
                    s.subject,
                    s.faculty,
                    s.room,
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
              disabled={visibleSlots.length === 0}
              onClick={() => {
                const dayPages = DAYS.map((dayName) => {
                  const daySlots = visibleSlots.filter((s) => s.day === dayName);
                  if (daySlots.length === 0) return null;
                  const legendItems = buildFacultyLegend(daySlots).map(
                    (f) => `${f.shortcut} — ${f.fullName} (Teaches: ${f.subjects.join(', ')})`,
                  );
                  return {
                    docTitle: `${dayName} — Academic Class Timetable`,
                    docSubtitle:
                      !isAdmin && studentDepartment
                        ? `${studentDepartment} • 7-Period Schedule`
                        : `Department Schedule (${daySlots.length} Periods)`,
                    badgeText: dayName,
                    tableHeaders: ['Period', 'Time Slot', 'Subject', 'Faculty', 'Room'],
                    tableRows: daySlots.map((s) => [
                      s.period || 'Period',
                      s.slot,
                      s.subject,
                      getFacultyShortcut(s.faculty),
                      s.room,
                    ]),
                    summaryTitle: 'Faculty Shortcuts & Subjects Taught:',
                    summaryItems:
                      legendItems.length > 0
                        ? legendItems
                        : ['Dynamic University Academic Timetable'],
                  };
                }).filter(Boolean);

                printA4Document({
                  docTitle: 'Academic Class Timetable',
                  pages: dayPages,
                });
              }}
            >
              <Printer size={13} />
              <span>Download PDF</span>
            </button>
          </div>
        </div>
      </div>

      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Schedule Timetable Slot</h2>
                <p className="card-subtitle">Assign weekly class &amp; faculty periods</p>
              </div>
              <span className="mode-badge mode-new">Admin</span>
            </div>

            <form onSubmit={handleSubmit} className="student-form">
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="ttDay">Day</label>
                  <select id="ttDay" value={day} onChange={(e) => setDay(e.target.value)}>
                    {DAYS.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="form-field">
                  <label htmlFor="ttSlot">Time Slot</label>
                  <input
                    id="ttSlot"
                    type="text"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="ttClass">Class / Section</label>
                  <input
                    id="ttClass"
                    type="text"
                    value={className}
                    onChange={(e) => setClassName(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="ttRoom">Room</label>
                  <input
                    id="ttRoom"
                    type="text"
                    value={room}
                    onChange={(e) => setRoom(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="ttSubject">Subject *</label>
                <input
                  id="ttSubject"
                  type="text"
                  placeholder="e.g., Operating Systems"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="ttDept">Department</label>
                  <select
                    id="ttDept"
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
                  <label htmlFor="ttFac">Faculty</label>
                  <select
                    id="ttFac"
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

              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Add Timetable Slot</span>
              </button>
            </form>
          </div>
        )}

        <div className="glass-card overview-panel" style={{ minWidth: 0 }}>
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Weekly Timetable (Periods, Break &amp; Lunch)</h2>
              <p className="card-subtitle">
                Row &amp; column schedule with faculty shortcuts — full faculty details listed below
              </p>
            </div>
          </div>

          {visibleSlots.length === 0 ? (
            <p className="empty-inline-text">No timetable slots found for the selected filter.</p>
          ) : (
            <>
              <div className="erp-table-wrap">
                <table className="erp-table">
                  <thead>
                    <tr>
                      <th>Day</th>
                      {PERIOD_COLUMNS.map((col) => (
                        <th key={col}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {DAYS.map((dayName) => {
                      const daySlots = visibleSlots.filter((s) => s.day === dayName);
                      if (daySlots.length === 0) return null;
                      return (
                        <tr key={dayName}>
                          <td>
                            <strong>{dayName}</strong>
                          </td>
                          {PERIOD_COLUMNS.map((colName) => {
                            const match = daySlots.find((s) => s.period === colName);
                            if (!match) {
                              return <td key={colName}>-</td>;
                            }
                            if (match.isBreak) {
                              return (
                                <td
                                  key={colName}
                                  style={{ background: '#f1f5f9', fontSize: '0.76rem', color: '#475569' }}
                                >
                                  <strong>{match.subject}</strong>
                                  <div style={{ fontSize: '0.7rem' }}>{match.slot}</div>
                                </td>
                              );
                            }
                            return (
                              <td key={colName} style={{ fontSize: '0.78rem', minWidth: 115 }}>
                                <div style={{ fontWeight: 700, color: '#0B2142' }}>
                                  {match.subject}
                                </div>
                                <div style={{ color: '#334155', marginTop: 2 }}>
                                  <strong>{getFacultyShortcut(match.faculty)}</strong> &bull; {match.room}
                                </div>
                                {isAdmin && (
                                  <button
                                    type="button"
                                    className="btn-card-pill btn-card-delete"
                                    style={{ marginTop: 4, padding: '2px 6px' }}
                                    onClick={() => onDeleteSlot(match.id)}
                                    aria-label={`Remove ${match.subject}`}
                                  >
                                    <Trash2 size={11} />
                                  </button>
                                )}
                              </td>
                            );
                          })}
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Faculty Shortcut Extension & Subjects Taught */}
              <div
                style={{
                  marginTop: 16,
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: '#f8fafc',
                  border: '1px solid #e2e8f0',
                }}
              >
                <h3 className="card-title" style={{ fontSize: '0.95rem', marginBottom: 8 }}>
                  Faculty Shortcuts &amp; Subjects Taught
                </h3>
                <div className="leader-list">
                  {buildFacultyLegend(visibleSlots).map((f) => (
                    <div key={f.fullName} className="leader-row">
                      <div>
                        <div className="leader-name">
                          <span className="status-badge badge-active" style={{ marginRight: 8 }}>
                            {f.shortcut}
                          </span>
                          {f.fullName}
                        </div>
                        <div className="leader-dept">
                          Teaches: {f.subjects.join(', ')}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
