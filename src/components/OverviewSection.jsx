import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Bell,
  BookMarked,
  BookOpen,
  Briefcase,
  Building2,
  Calculator,
  Calendar,
  Camera,
  CheckSquare,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Download,
  FileCheck2,
  FileText,
  Fingerprint,
  FolderLock,
  Info,
  Landmark,
  Library,
  Megaphone,
  Newspaper,
  Pause,
  Pencil,
  Play,
  Plus,
  RotateCcw,
  Save,
  Timer,
  Trash2,
  Trophy,
  User,
  UserCheck,
  Users,
} from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import {
  CAMPUS_NEWSLETTERS,
  calculateProfileCompletion,
} from '../data/studentProfilesData';
import { downloadCsvFile } from '../utils/exportUtils';
import {
  buildFacultyLegend,
  getFacultyShortcut,
  getInitials,
} from '../utils/validation';

function StudentDashboard({
  student,
  studentProfile,
  timetable,
  assignments,
  unreadNotifications,
  profileAvatar,
  onUploadAvatar,
  onNavigate,
}) {
  const fileRef = useRef(null);
  const storageKey = `edumint_todos_${student?.studentId || 'guest'}`;

  // Newsletter Slider state
  const [slideIndex, setSlideIndex] = useState(0);
  const [sliderPaused, setSliderPaused] = useState(false);

  useEffect(() => {
    if (sliderPaused) return undefined;
    const id = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % CAMPUS_NEWSLETTERS.length);
    }, 5500);
    return () => clearInterval(id);
  }, [sliderPaused]);

  const completion = useMemo(
    () => calculateProfileCompletion(studentProfile),
    [studentProfile],
  );

  const quickLaunchItems = [
    { id: 'timetable', label: 'Timetable', Icon: Calendar, tone: 'mint' },
    { id: 'courses', label: 'Courses', Icon: BookMarked, tone: 'indigo' },
    { id: 'assignments', label: 'Upcoming Task', Icon: CheckSquare, tone: 'blue' },
    { id: 'marks', label: 'Grades', Icon: Award, tone: 'amber' },
    { id: 'portal:syllabus', label: 'Syllabus', Icon: BookOpen, tone: 'indigo' },
    { id: 'portal:certifications', label: 'Certifications', Icon: BadgeCheck, tone: 'teal' },
    { id: 'notifications', label: 'Announcement', Icon: Megaphone, tone: 'rose' },
    { id: 'portal:exams', label: 'Exams', Icon: ClipboardCheck, tone: 'violet' },
    { id: 'portal:hackathons', label: 'Hackathons', Icon: Trophy, tone: 'orange' },
    { id: 'portal:internal-marks', label: 'Internal Marks', Icon: FileCheck2, tone: 'emerald' },
    { id: 'portal:coding', label: 'Connected Coding', Icon: Code2, tone: 'slate' },
    { id: 'portal:placement', label: 'Placement & Resume', Icon: Briefcase, tone: 'cyan' },
    { id: 'profile:documents', label: 'Document Vault', Icon: FolderLock, tone: 'purple' },
    { id: 'idcards', label: 'Biometric ID', Icon: Fingerprint, tone: 'mint' },
    { id: 'portal:library', label: 'Library', Icon: Library, tone: 'amber' },
    { id: 'portal:fees-scholarship', label: 'Loans & Fees', Icon: Landmark, tone: 'blue' },
    { id: 'profile', label: 'My Profile', Icon: User, tone: 'teal' },
    { id: 'portal:about', label: 'About App', Icon: Info, tone: 'slate' },
  ];

  // 1. Pomodoro Study Focus Timer
  const [timerMode, setTimerMode] = useState('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (!isRunning) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [isRunning]);

  const switchTimerMode = (mode) => {
    setIsRunning(false);
    setTimerMode(mode);
    setSecondsLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
  };

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(2, '0')}:${String(
    secondsLeft % 60,
  ).padStart(2, '0')}`;

  // 2. Personal Study To-Do Checklist
  const [todos, setTodos] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return [
      { id: 'td-1', text: 'Review lecture notes for today', done: false },
      { id: 'td-2', text: 'Check upcoming assignment deadlines', done: false },
    ];
  });
  const [todoInput, setTodoInput] = useState('');

  const persistTodos = (next) => {
    setTodos(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!todoInput.trim()) return;
    persistTodos([
      { id: `td-${Date.now()}`, text: todoInput.trim(), done: false },
      ...todos,
    ]);
    setTodoInput('');
  };

  const toggleTodo = (id) => {
    persistTodos(todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTodo = (id) => {
    persistTodos(todos.filter((t) => t.id !== id));
  };

  // 3. CGPA Target Simulator (out of 10.0)
  const currentGpa = parseFloat(student?.gpa) || 8.5;
  const [completedCredits, setCompletedCredits] = useState('45');
  const [nextCredits, setNextCredits] = useState('15');
  const [targetGpa, setTargetGpa] = useState('9.00');

  const requiredSemesterGpa = useMemo(() => {
    const doneCr = Math.max(1, Number(completedCredits) || 45);
    const addCr = Math.max(1, Number(nextCredits) || 15);
    const goal = Math.min(10, Math.max(0, Number(targetGpa) || 9.0));
    const needed = (goal * (doneCr + addCr) - currentGpa * doneCr) / addCr;
    return needed.toFixed(2);
  }, [completedCredits, nextCredits, targetGpa, currentGpa]);

  const myDepartmentClasses = useMemo(
    () => timetable.filter((t) => t.department === student?.department),
    [timetable, student?.department],
  );

  const [weekdayIndex] = useState(() => new Date().getDay());
  const weekdayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const rawToday = weekdayNames[weekdayIndex];
  const isWeekend = weekdayIndex === 0 || weekdayIndex === 6;
  const activeDay = isWeekend ? 'Friday' : rawToday;

  const todaysClasses = useMemo(
    () => myDepartmentClasses.filter((t) => t.day === activeDay),
    [myDepartmentClasses, activeDay],
  );

  const pendingAssignmentsCount = useMemo(() => {
    if (!student?.studentId) return 0;
    return assignments.filter((a) => {
      const sub = a.submissions?.[student.studentId];
      return !sub || sub.status === 'Pending';
    }).length;
  }, [assignments, student]);

  const handleAvatarPick = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUploadAvatar(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const activeNewsletter = CAMPUS_NEWSLETTERS[slideIndex];

  return (
    <section className="overview-container" aria-label="Student Dashboard">
      {/* 1. Front-of-page Important Newsletter Slider */}
      <div
        className="glass-card newsletter-slider-card"
        onMouseEnter={() => setSliderPaused(true)}
        onMouseLeave={() => setSliderPaused(false)}
        aria-label="Important Campus Newsletters"
      >
        <div className="newsletter-slider-top">
          <div className="newsletter-badge-group">
            <span className="newsletter-live-pill">
              <Newspaper size={13} />
              <span>Important Newsletter</span>
            </span>
            <span className="newsletter-tag-pill">{activeNewsletter.tag}</span>
            <span className="newsletter-highlight-pill">{activeNewsletter.highlight}</span>
          </div>
          <div className="newsletter-controls">
            <span className="newsletter-date">{activeNewsletter.date}</span>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() => setSliderPaused((prev) => !prev)}
              aria-label={sliderPaused ? 'Resume newsletter slider' : 'Pause newsletter slider'}
              title={sliderPaused ? 'Resume' : 'Pause'}
            >
              {sliderPaused ? <Play size={13} /> : <Pause size={13} />}
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() =>
                setSlideIndex(
                  (prev) =>
                    (prev - 1 + CAMPUS_NEWSLETTERS.length) % CAMPUS_NEWSLETTERS.length,
                )
              }
              aria-label="Previous newsletter"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              type="button"
              className="icon-circle-btn"
              onClick={() =>
                setSlideIndex((prev) => (prev + 1) % CAMPUS_NEWSLETTERS.length)
              }
              aria-label="Next newsletter"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>

        <div key={activeNewsletter.id} className="newsletter-slide-body">
          <div className="newsletter-slide-copy">
            <h2 className="newsletter-slide-title">{activeNewsletter.title}</h2>
            <p className="newsletter-slide-summary">{activeNewsletter.summary}</p>
          </div>
          <button
            type="button"
            className="btn-mint-primary btn-sm"
            onClick={() => {
              if (activeNewsletter.externalUrl) {
                window.open(activeNewsletter.externalUrl, '_blank', 'noopener,noreferrer');
              } else {
                onNavigate(activeNewsletter.actionTab);
              }
            }}
          >
            <span>{activeNewsletter.ctaLabel || 'Explore'}</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="newsletter-dots" role="tablist" aria-label="Newsletter slides">
          {CAMPUS_NEWSLETTERS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={idx === slideIndex}
              aria-label={`Slide ${idx + 1}: ${item.tag}`}
              className={`newsletter-dot ${idx === slideIndex ? 'is-active' : ''}`}
              onClick={() => setSlideIndex(idx)}
            />
          ))}
        </div>
      </div>

      {/* 2. Welcome Banner + Profile Icon & Profile Completion */}
      <div className="glass-card overview-panel student-welcome-banner">
        <div className="modal-profile-head">
          <button
            type="button"
            className="profile-avatar-trigger"
            onClick={() => onNavigate('profile')}
            title="Open Complete Student Profile"
          >
            {profileAvatar ? (
              <img
                src={profileAvatar}
                alt={student?.fullName || 'Student'}
                className="modal-avatar"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="modal-avatar" aria-hidden="true">
                {getInitials(student?.fullName || 'ST')}
              </div>
            )}
            <span className="profile-completion-badge">{completion.percentage}%</span>
          </button>
          <div>
            <h2 className="card-title">
              Welcome back, {student?.fullName || 'Student'}
            </h2>
            <p className="card-subtitle">
              {student?.studentId} &bull; {student?.department} &bull; {student?.year}
            </p>
            <div className="profile-progress-inline">
              <div className="profile-progress-track">
                <div
                  className="profile-progress-fill"
                  style={{ width: `${completion.percentage}%` }}
                />
              </div>
              <span className="profile-progress-label">
                Profile {completion.percentage}% Complete ({completion.completedSections}/
                {completion.totalSections} sections)
              </span>
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={handleAvatarPick}
            />
          </div>
        </div>

        <div className="card-actions">
          <button
            type="button"
            className="btn-mint-primary btn-sm"
            onClick={() => onNavigate('profile')}
          >
            <User size={14} />
            <span>
              {completion.percentage < 100 ? 'Complete Profile' : 'View Profile'}
            </span>
          </button>
          <button
            type="button"
            className="avatar-upload-badge"
            onClick={() => fileRef.current?.click()}
          >
            <Camera size={14} />
            <span>Upload Photo</span>
          </button>
          <div className="gpa-highlight">
            <span className="gpa-value">{currentGpa.toFixed(2)}</span>
            <span className="gpa-label">My CGPA / 10</span>
          </div>
        </div>
      </div>

      {/* 3. Small Quick-Access Icons Grid */}
      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div>
            <h2 className="card-title">Student Quick Hub</h2>
            <p className="card-subtitle">
              Tap any icon for Timetable, Tasks, Grades, Syllabus, Exams, Hackathons, Coding &amp; Vault
            </p>
          </div>
        </div>
        <div className="quick-icons-grid">
          {quickLaunchItems.map((item) => {
            const IconComponent = item.Icon;
            return (
              <button
                key={item.id}
                type="button"
                className="quick-icon-tile"
                onClick={() => onNavigate(item.id)}
              >
                <span className={`quick-icon-circle tone-${item.tone}`}>
                  <IconComponent size={18} strokeWidth={2} />
                </span>
                <span className="quick-icon-label">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="kpi-grid">
        <button
          type="button"
          className="glass-card kpi-card"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => onNavigate('timetable')}
        >
          <div className="kpi-icon-box">
            <Calendar size={20} />
          </div>
          <div>
            <span className="kpi-label">{student?.department} Classes</span>
            <strong className="kpi-value kpi-mint">
              {myDepartmentClasses.length}
            </strong>
          </div>
        </button>

        <button
          type="button"
          className="glass-card kpi-card"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => onNavigate('assignments')}
        >
          <div className="kpi-icon-box">
            <FileText size={20} />
          </div>
          <div>
            <span className="kpi-label">Pending Assignments</span>
            <strong className="kpi-value">{pendingAssignmentsCount}</strong>
          </div>
        </button>

        <button
          type="button"
          className="glass-card kpi-card"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => onNavigate('notifications')}
        >
          <div className="kpi-icon-box">
            <Bell size={20} />
          </div>
          <div>
            <span className="kpi-label">Unread Alerts</span>
            <strong className="kpi-value kpi-mint">{unreadNotifications}</strong>
          </div>
        </button>

        <button
          type="button"
          className="glass-card kpi-card"
          style={{ textAlign: 'left', cursor: 'pointer' }}
          onClick={() => onNavigate('marks')}
        >
          <div className="kpi-icon-box">
            <Award size={20} />
          </div>
          <div>
            <span className="kpi-label">Academic Standing</span>
            <strong className="kpi-value">
              {currentGpa >= 8.5 ? "Dean's List" : 'Good'}
            </strong>
          </div>
        </button>
      </div>

      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Study Focus Timer</h2>
              <p className="card-subtitle">
                Stay focused with 25-minute Pomodoro study sprints
              </p>
            </div>
            <span className="kpi-icon-box" aria-hidden="true">
              <Timer size={18} />
            </span>
          </div>

          <div className="status-pills">
            <button
              type="button"
              className={`status-filter-pill ${
                timerMode === 'focus' ? 'is-selected' : ''
              }`}
              onClick={() => switchTimerMode('focus')}
            >
              Focus (25m)
            </button>
            <button
              type="button"
              className={`status-filter-pill ${
                timerMode === 'break' ? 'is-selected' : ''
              }`}
              onClick={() => switchTimerMode('break')}
            >
              Break (5m)
            </button>
          </div>

          <div className="pomodoro-display">{formattedTime}</div>

          <div className="card-actions">
            <button
              type="button"
              className="btn-mint-primary"
              onClick={() => setIsRunning((prev) => !prev)}
            >
              {isRunning ? <Pause size={15} /> : <Play size={15} />}
              <span>{isRunning ? 'Pause' : 'Start Timer'}</span>
            </button>
            <button
              type="button"
              className="btn-soft-pill"
              onClick={() => switchTimerMode(timerMode)}
            >
              <RotateCcw size={15} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">GPA Goal Calculator</h2>
              <p className="card-subtitle">
                Calculate the semester GPA needed to hit your target
              </p>
            </div>
            <span className="kpi-icon-box" aria-hidden="true">
              <Calculator size={18} />
            </span>
          </div>

          <div className="form-row-3">
            <div className="form-field">
              <label htmlFor="doneCr">Done Credits</label>
              <input
                id="doneCr"
                type="number"
                min="1"
                value={completedCredits}
                onChange={(e) => setCompletedCredits(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="nextCr">New Credits</label>
              <input
                id="nextCr"
                type="number"
                min="1"
                value={nextCredits}
                onChange={(e) => setNextCredits(e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="goalGpa">Target CGPA</label>
              <input
                id="goalGpa"
                type="number"
                step="0.05"
                min="0"
                max="10"
                value={targetGpa}
                onChange={(e) => setTargetGpa(e.target.value)}
              />
            </div>
          </div>

          <div className="gpa-sim-result">
            <div>
              <span className="detail-label">Required This Semester</span>
              <strong className="gpa-value">
                {Number(requiredSemesterGpa) > 10
                  ? `${requiredSemesterGpa} (Above 10.00)`
                  : Number(requiredSemesterGpa) < 0
                    ? '0.00 (Already Achieved!)'
                    : `${requiredSemesterGpa} CGPA`}
              </strong>
            </div>
            <span className="status-badge badge-active">
              Current: {currentGpa.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">My Study To-Do Checklist</h2>
              <p className="card-subtitle">Personal tasks saved to your browser</p>
            </div>
            <span className="kpi-icon-box" aria-hidden="true">
              <CheckSquare size={18} />
            </span>
          </div>

          <form onSubmit={handleAddTodo} className="search-top-row" style={{ marginBottom: 12 }}>
            <input
              type="text"
              className="search-input"
              style={{ paddingLeft: 14 }}
              placeholder="Add a study task or reminder..."
              value={todoInput}
              onChange={(e) => setTodoInput(e.target.value)}
            />
            <button
              type="submit"
              className="btn-mint-primary"
              style={{ flex: '0 0 auto' }}
            >
              <Plus size={15} />
              <span>Add</span>
            </button>
          </form>

          <div className="attendance-list">
            {todos.map((item) => (
              <div key={item.id} className="todo-item-row">
                <label className={`todo-check-label ${item.done ? 'is-done' : ''}`}>
                  <input
                    type="checkbox"
                    checked={item.done}
                    onChange={() => toggleTodo(item.id)}
                  />
                  <span>{item.text}</span>
                </label>
                <button
                  type="button"
                  className="btn-card-pill btn-card-delete"
                  onClick={() => deleteTodo(item.id)}
                  aria-label="Delete task"
                >
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">
                Today&apos;s {student?.department} Timetable ({activeDay})
              </h2>
              <p className="card-subtitle">
                {isWeekend
                  ? `Weekend — Showing ${activeDay}'s 7-period schedule`
                  : `Showing only ${activeDay}'s periods, break & lunch`}
              </p>
            </div>
            <button
              type="button"
              className="btn-soft-pill btn-sm"
              onClick={() => onNavigate('timetable')}
            >
              Full Schedule
            </button>
          </div>

          {todaysClasses.length === 0 ? (
            <p className="empty-inline-text">
              No classes scheduled for {student?.department} on {activeDay}.
            </p>
          ) : (
            <div className="erp-table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Period</th>
                    <th>Time</th>
                    <th>Subject</th>
                    <th>Faculty</th>
                    <th>Room</th>
                  </tr>
                </thead>
                <tbody>
                  {todaysClasses.map((slot) => (
                    <tr
                      key={slot.id}
                      style={slot.isBreak ? { background: 'rgba(16, 185, 129, 0.08)' } : undefined}
                    >
                      <td>
                        <strong>{slot.period || 'Period'}</strong>
                      </td>
                      <td style={{ whiteSpace: 'nowrap' }}>{slot.slot}</td>
                      <td>
                        <strong>{slot.subject}</strong>
                      </td>
                      <td>
                        <strong>{getFacultyShortcut(slot.faculty)}</strong>
                      </td>
                      <td>{slot.room}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {todaysClasses.length > 0 && (
            <div style={{ marginTop: 12, fontSize: '0.8rem', color: '#475569', lineHeight: 1.6 }}>
              <strong style={{ color: '#0B2142' }}>Faculty Legend: </strong>
              {buildFacultyLegend(todaysClasses)
                .map((f) => `${f.shortcut} = ${f.fullName} (${f.subjects.join(', ')})`)
                .join('  •  ')}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Role-aware Dashboard: Admin sees institution KPIs & analytics;
 * Students see a clean personal workspace with Study Timer, To-Do List, GPA Calculator, and their department timetable.
 */
export default function OverviewSection({
  students,
  facultyCount,
  coursesCount,
  timetable = [],
  assignments = [],
  unreadNotifications = 0,
  currentUser,
  studentProfile,
  profileAvatar,
  onUploadAvatar,
  onSelectStudent,
  onGoToStudents,
  onNavigate,
}) {
  const [collegeProfile, setCollegeProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('edumint_college_profile_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return {
      collegeName: 'Dynamic University',
      email: 'info@dynamicuniversity.edu.in',
      phone: '+91 44 2235 8400',
      website: 'https://dynamicuniversity.edu.in',
      address: 'Guindy Institutional Area, Chennai, Tamil Nadu 600032',
      facebook: 'https://facebook.com/dynamicuniversity',
      instagram: 'https://instagram.com/dynamicuniversity',
      twitter: 'https://twitter.com/dynamicuniversity',
      linkedin: 'https://linkedin.com/school/dynamic-university',
    };
  });
  const [editingCollege, setEditingCollege] = useState(false);

  if (currentUser?.role === 'student' && currentUser?.student) {
    return (
      <StudentDashboard
        student={currentUser.student}
        studentProfile={studentProfile}
        timetable={timetable}
        assignments={assignments}
        unreadNotifications={unreadNotifications}
        profileAvatar={profileAvatar}
        onUploadAvatar={onUploadAvatar}
        onNavigate={onNavigate}
      />
    );
  }

  const total = students.length;
  const activeCount = students.filter((s) => s.status === 'Active').length;

  const handleSaveCollege = () => {
    setEditingCollege(false);
    try {
      localStorage.setItem('edumint_college_profile_v1', JSON.stringify(collegeProfile));
    } catch {
      // Ignore storage errors
    }
  };

  const handleDownloadCollegeProfile = () => {
    downloadCsvFile(
      'institution_admin_profile.csv',
      ['Field', 'Value'],
      [
        ['College Name', collegeProfile.collegeName],
        ['Email ID', collegeProfile.email],
        ['Contact Number', collegeProfile.phone],
        ['Website', collegeProfile.website],
        ['Address', collegeProfile.address],
        ['Facebook', collegeProfile.facebook],
        ['Instagram', collegeProfile.instagram],
        ['Twitter', collegeProfile.twitter],
        ['LinkedIn', collegeProfile.linkedin],
      ],
    );
  };

  const topPerformers = [...students]
    .sort((a, b) => parseFloat(b.gpa) - parseFloat(a.gpa))
    .slice(0, 4);

  return (
    <section className="overview-container" aria-label="Admin Dashboard">
      <div className="kpi-grid">
        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Users size={20} />
          </div>
          <div>
            <span className="kpi-label">Total Students</span>
            <strong className="kpi-value kpi-mint">{total}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <UserCheck size={20} />
          </div>
          <div>
            <span className="kpi-label">Total Faculty</span>
            <strong className="kpi-value">{facultyCount}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <Building2 size={20} />
          </div>
          <div>
            <span className="kpi-label">Departments</span>
            <strong className="kpi-value">{DEPARTMENTS.length}</strong>
          </div>
        </div>

        <div className="glass-card kpi-card">
          <div className="kpi-icon-box">
            <BookMarked size={20} />
          </div>
          <div>
            <span className="kpi-label">Active Courses</span>
            <strong className="kpi-value kpi-mint">{coursesCount}</strong>
          </div>
        </div>
      </div>

      <div className="overview-split">
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">College Management &amp; Faculty Operations</h2>
              <p className="card-subtitle">
                Dynamic University &bull; TNEA Code 24242 &bull; NAAC A+ Accredited
              </p>
            </div>
            <button type="button" className="btn-soft-pill btn-sm" onClick={onGoToStudents}>
              Student Directory
            </button>
          </div>

          <div className="leader-list">
            <div className="leader-row">
              <div>
                <div className="leader-name">Daily Academic Schedule &amp; Lab Readiness</div>
                <div className="leader-dept">
                  {activeCount} Active Scholars &bull; {facultyCount} PhD &amp; Assistant Professors &bull; 7 Periods/Day
                </div>
              </div>
              <button
                type="button"
                className="btn-soft-pill btn-sm"
                onClick={() => onNavigate('timetable')}
              >
                Timetable
              </button>
            </div>
            <div className="leader-row">
              <div>
                <div className="leader-name">Attendance &amp; Internal Marks Portal</div>
                <div className="leader-dept">
                  Record daily roll call, CIA-1 / CIA-2 marks &amp; publish A4 Marksheets
                </div>
              </div>
              <div className="card-actions">
                <button
                  type="button"
                  className="btn-soft-pill btn-sm"
                  onClick={() => onNavigate('attendance')}
                >
                  Attendance
                </button>
                <button
                  type="button"
                  className="btn-mint-primary btn-sm"
                  onClick={() => onNavigate('marks')}
                >
                  Marks
                </button>
              </div>
            </div>
            <div className="leader-row">
              <div>
                <div className="leader-name">Curriculum, ID Cards &amp; 3-Term Fee Desk</div>
                <div className="leader-dept">
                  {coursesCount} Semester Course Sets &bull; Department A4 ID Cards &amp; Term Receipts
                </div>
              </div>
              <div className="card-actions">
                <button
                  type="button"
                  className="btn-soft-pill btn-sm"
                  onClick={() => onNavigate('idcards')}
                >
                  ID Cards
                </button>
                <button
                  type="button"
                  className="btn-soft-pill btn-sm"
                  onClick={() => onNavigate('payments')}
                >
                  Payments
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h2 className="card-title">Honor Roll Leaders</h2>
              <p className="card-subtitle">Highest cumulative GPA in registry</p>
            </div>
          </div>

          {topPerformers.length === 0 ? (
            <p className="empty-inline-text">No students registered yet.</p>
          ) : (
            <div className="leader-list">
              {topPerformers.map((student, idx) => (
                <button
                  key={student.id}
                  type="button"
                  className="leader-row"
                  onClick={() => onSelectStudent(student)}
                >
                  <div className="leader-left">
                    <span className="leader-rank">#{idx + 1}</span>
                    <div>
                      <div className="leader-name">{student.fullName}</div>
                      <div className="leader-dept">
                        {student.department} &bull; {student.year}
                      </div>
                    </div>
                  </div>
                  <span className="leader-gpa">{Number(student.gpa).toFixed(2)} GPA</span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div>
            <h2 className="card-title">Admin &amp; Institution Profile</h2>
            <p className="card-subtitle">
              College contact details and official social links
            </p>
          </div>
          <div className="card-actions">
            <button
              type="button"
              className="btn-card-pill"
              onClick={handleDownloadCollegeProfile}
            >
              <Download size={13} />
              <span>Download</span>
            </button>
            {editingCollege ? (
              <button
                type="button"
                className="btn-card-pill"
                onClick={handleSaveCollege}
              >
                <Save size={13} />
                <span>Save Details</span>
              </button>
            ) : (
              <button
                type="button"
                className="btn-card-pill"
                onClick={() => setEditingCollege(true)}
              >
                <Pencil size={13} />
                <span>Edit Details</span>
              </button>
            )}
          </div>
        </div>

        <div className="profile-table-layout">
          <div className="photo-frame" aria-hidden="true">
            {profileAvatar ? (
              <img src={profileAvatar} alt="Institution Logo" />
            ) : (
              'EB'
            )}
          </div>

          <table className="info-kv-table">
            <tbody>
              {[
                ['College Name', 'collegeName'],
                ['Email ID', 'email'],
                ['Contact Number', 'phone'],
                ['Website', 'website'],
                ['Address', 'address'],
                ['Facebook', 'facebook'],
                ['Instagram', 'instagram'],
                ['Twitter', 'twitter'],
                ['LinkedIn', 'linkedin'],
              ].map(([label, key]) => (
                <tr key={key}>
                  <td className="info-kv-label">{label}</td>
                  <td className="info-kv-value">
                    {editingCollege ? (
                      <input
                        type="text"
                        className="inline-edit-input"
                        style={{ maxWidth: '100%', marginTop: 0 }}
                        value={collegeProfile[key]}
                        onChange={(e) =>
                          setCollegeProfile((prev) => ({
                            ...prev,
                            [key]: e.target.value,
                          }))
                        }
                      />
                    ) : key === 'website' ||
                      key === 'facebook' ||
                      key === 'instagram' ||
                      key === 'twitter' ||
                      key === 'linkedin' ? (
                      <a
                        href={collegeProfile[key]}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--mint-600)' }}
                      >
                        {collegeProfile[key]}
                      </a>
                    ) : (
                      collegeProfile[key]
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
