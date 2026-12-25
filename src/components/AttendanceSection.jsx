import { useMemo, useState } from 'react';
import { CalendarCheck, CheckCircle2, Clock, Percent } from 'lucide-react';
import { getInitials } from '../utils/validation';

/**
 * Attendance Management: daily roll, monthly report, and percentage calculation.
 */
export default function AttendanceSection({
  students,
  attendanceByDate,
  onSetStatus,
  onMarkAllPresent,
  isAdmin,
  currentStudentId,
}) {
  const [selectedDate, setSelectedDate] = useState(
    () => new Date().toISOString().split('T')[0],
  );
  const [viewMode, setViewMode] = useState('daily');
  const selectedMonth = selectedDate.slice(0, 7);

  const dayRecord = attendanceByDate[selectedDate] || {};

  const visibleStudents = useMemo(() => {
    if (!isAdmin && currentStudentId) {
      return students.filter((s) => s.studentId === currentStudentId);
    }
    return students;
  }, [students, isAdmin, currentStudentId]);

  const monthlyDates = useMemo(() => {
    const keys = Object.keys(attendanceByDate).filter((d) =>
      d.startsWith(selectedMonth),
    );
    return keys.length > 0 ? keys : [selectedDate];
  }, [attendanceByDate, selectedMonth, selectedDate]);

  const computeMonthlyStats = (student) => {
    let present = 0;
    let late = 0;
    let absent = 0;
    for (const dateKey of monthlyDates) {
      const rec = attendanceByDate[dateKey]?.[student.id] || 'Present';
      if (rec === 'Present') present += 1;
      else if (rec === 'Late') late += 1;
      else absent += 1;
    }
    const totalDays = monthlyDates.length;
    const percentage =
      totalDays > 0 ? Math.round(((present + late * 0.5) / totalDays) * 100) : 100;
    return { present, late, absent, totalDays, percentage };
  };

  const presentCount = visibleStudents.filter(
    (s) => (dayRecord[s.id] || 'Present') === 'Present',
  ).length;
  const lateCount = visibleStudents.filter((s) => dayRecord[s.id] === 'Late').length;
  const absentCount = visibleStudents.filter(
    (s) => dayRecord[s.id] === 'Absent',
  ).length;

  const avgAttendancePct = useMemo(() => {
    if (visibleStudents.length === 0) return 100;
    const sum = visibleStudents.reduce((acc, st) => {
      let present = 0;
      let late = 0;
      for (const dateKey of monthlyDates) {
        const rec = attendanceByDate[dateKey]?.[st.id] || 'Present';
        if (rec === 'Present') present += 1;
        else if (rec === 'Late') late += 1;
      }
      const pct = Math.round(((present + late * 0.5) / monthlyDates.length) * 100);
      return acc + pct;
    }, 0);
    return Math.round(sum / visibleStudents.length);
  }, [visibleStudents, monthlyDates, attendanceByDate]);

  return (
    <section className="overview-container" aria-label="Attendance Management">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CalendarCheck size={20} />
          </div>
          <div>
            <span className="kpi-label">Attendance Date</span>
            <input
              type="date"
              className="inline-date-input"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              aria-label="Select attendance date"
            />
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <CheckCircle2 size={20} />
          </div>
          <div>
            <span className="kpi-label">Present Today</span>
            <strong className="kpi-value kpi-mint">{presentCount}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Clock size={20} />
          </div>
          <div>
            <span className="kpi-label">Late / Absent</span>
            <strong className="kpi-value">
              {lateCount} / {absentCount}
            </strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Percent size={20} />
          </div>
          <div>
            <span className="kpi-label">Monthly Rate</span>
            <strong className="kpi-value kpi-mint">{avgAttendancePct}%</strong>
          </div>
        </div>
      </div>

      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div>
            <h2 className="card-title">
              {viewMode === 'daily'
                ? 'Daily Attendance Roll'
                : `Monthly Attendance Report (${selectedMonth})`}
            </h2>
            <p className="card-subtitle">
              {viewMode === 'daily'
                ? `Attendance status for ${selectedDate}`
                : `Calculated across ${monthlyDates.length} recorded day(s)`}
            </p>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className={`status-filter-pill ${
                viewMode === 'daily' ? 'is-selected' : ''
              }`}
              onClick={() => setViewMode('daily')}
            >
              Daily Roll
            </button>
            <button
              type="button"
              className={`status-filter-pill ${
                viewMode === 'monthly' ? 'is-selected' : ''
              }`}
              onClick={() => setViewMode('monthly')}
            >
              Monthly Report
            </button>
            {isAdmin && viewMode === 'daily' && (
              <button
                type="button"
                className="btn-soft-pill btn-sm"
                onClick={() => onMarkAllPresent(selectedDate)}
              >
                Mark All Present
              </button>
            )}
          </div>
        </div>

        {visibleStudents.length === 0 ? (
          <p className="empty-inline-text">No students available to track.</p>
        ) : viewMode === 'daily' ? (
          <div className="attendance-list">
            {visibleStudents.map((student) => {
              const current = dayRecord[student.id] || 'Present';
              const stats = computeMonthlyStats(student);
              return (
                <div key={student.id} className="attendance-row">
                  <div className="attendance-student">
                    <span className="student-emblem emblem-sm" aria-hidden="true">
                      {getInitials(student.fullName)}
                    </span>
                    <div>
                      <div className="leader-name">{student.fullName}</div>
                      <div className="leader-dept">
                        {student.studentId} &bull; {student.department}
                      </div>
                    </div>
                  </div>

                  <div className="attendance-actions">
                    <span
                      className={`status-badge ${
                        stats.percentage < 75 ? 'badge-leave' : 'badge-active'
                      }`}
                    >
                      {stats.percentage}% Monthly
                    </span>

                    {isAdmin ? (
                      ['Present', 'Late', 'Absent'].map((status) => (
                        <button
                          key={status}
                          type="button"
                          className={`status-filter-pill ${
                            current === status ? 'is-selected' : ''
                          }`}
                          onClick={() => onSetStatus(selectedDate, student.id, status)}
                        >
                          {status}
                        </button>
                      ))
                    ) : (
                      <span className="status-badge badge-active">{current}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="attendance-list">
            {visibleStudents.map((student) => {
              const stats = computeMonthlyStats(student);
              return (
                <div key={student.id} className="attendance-row">
                  <div className="attendance-student">
                    <span className="student-emblem emblem-sm" aria-hidden="true">
                      {getInitials(student.fullName)}
                    </span>
                    <div>
                      <div className="leader-name">{student.fullName}</div>
                      <div className="leader-dept">
                        {student.studentId} &bull; Present: {stats.present} &bull; Late:{' '}
                        {stats.late} &bull; Absent: {stats.absent}
                      </div>
                    </div>
                  </div>
                  <div className="attendance-actions">
                    <span
                      className={`status-badge ${
                        stats.percentage < 75 ? 'badge-leave' : 'badge-active'
                      }`}
                    >
                      {stats.percentage < 75 ? 'Low (<75%)' : 'Good Standing'}
                    </span>
                    <strong className="leader-gpa">{stats.percentage}%</strong>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
