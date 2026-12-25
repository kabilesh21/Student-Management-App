import { useMemo, useState } from 'react';
import { Calendar, Clock, Download, MapPin, Plus, Printer, Trash2, Users } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { printA4Document } from '../utils/a4PrintUtils';
import { downloadCsvFile } from '../utils/exportUtils';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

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
              onClick={() =>
                printA4Document({
                  docTitle: 'Academic Class Timetable',
                  docSubtitle:
                    !isAdmin && studentDepartment
                      ? `${studentDepartment} — Weekly 7-Period Schedule`
                      : `Weekly Timetable (${visibleSlots.length} Periods)`,
                  badgeText: !isAdmin && studentDepartment ? studentDepartment : 'All Schedules',
                  tableHeaders: ['Day', 'Period', 'Time Slot', 'Subject', 'Faculty', 'Room'],
                  tableRows: visibleSlots.map((s) => [
                    s.day,
                    s.period || 'Period',
                    s.slot,
                    s.subject,
                    s.faculty,
                    s.room,
                  ]),
                  summaryText: 'Dynamic University Academic Timetable (Includes Morning Break & Lunch Break).',
                })
              }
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

        <div className="students-card-grid">
          {visibleSlots.map((item) => (
            <article key={item.id} className="glass-card student-card">
              <div className="student-card-header">
                <div className="student-name-group">
                  <span className="status-badge badge-active">
                    <Calendar size={11} style={{ marginRight: 4 }} />
                    {item.day}
                  </span>
                  <h3 className="student-name">{item.subject}</h3>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    className="btn-card-pill btn-card-delete"
                    onClick={() => onDeleteSlot(item.id)}
                    aria-label={`Remove ${item.subject}`}
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              <div className="student-meta-stack">
                <div className="student-meta-line student-id-line">
                  <Clock size={14} className="meta-icon" />
                  <span>{item.slot}</span>
                </div>
                <div className="student-meta-line">
                  <Users size={14} className="meta-icon" />
                  <span>
                    {item.className} &bull; {item.faculty}
                  </span>
                </div>
                <div className="student-meta-line">
                  <MapPin size={14} className="meta-icon" />
                  <span>
                    {item.room} &bull; {item.department}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
