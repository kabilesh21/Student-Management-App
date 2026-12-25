import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, RefreshCw, Users } from 'lucide-react';
import AssignmentsSection from './components/AssignmentsSection';
import AttendanceSection from './components/AttendanceSection';
import CoursesSection from './components/CoursesSection';
import DeleteConfirmModal from './components/DeleteConfirmModal';
import FacultySection from './components/FacultySection';
import IdCardsSection from './components/IdCardsSection';
import LeaveSection from './components/LeaveSection';
import LoadingScreen from './components/LoadingScreen';
import LoginPage from './components/LoginPage';
import MarksSection from './components/MarksSection';
import Navbar from './components/Navbar';
import NotificationsSection from './components/NotificationsSection';
import OverviewSection from './components/OverviewSection';
import PaymentsSection from './components/PaymentsSection';
import RegistrySummaryCard from './components/RegistrySummaryCard';
import ReportsSection from './components/ReportsSection';
import SearchFilterBar from './components/SearchFilterBar';
import StudentCard from './components/StudentCard';
import StudentDetailsModal from './components/StudentDetailsModal';
import StudentForm from './components/StudentForm';
import StudentPortalHub from './components/StudentPortalHub';
import StudentProfileSection from './components/StudentProfileSection';
import SubHeader from './components/SubHeader';
import TimetableSection from './components/TimetableSection';
import {
  INITIAL_ASSIGNMENTS,
  INITIAL_COURSES,
  INITIAL_FACULTY,
  INITIAL_LEAVES,
  INITIAL_MARKS_BY_STUDENT,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYMENTS,
  INITIAL_TIMETABLE,
  loadStoredCollection,
  saveStoredCollection,
} from './data/erpData';
import {
  INITIAL_STUDENT_PROFILES,
  getProfileForStudent,
} from './data/studentProfilesData';
import {
  createStudent,
  deleteStudentById,
  fetchStudents,
  updateStudentById,
} from './services/studentApi';

const AUTH_STORAGE_KEY = 'edumint_auth_v1';

export default function App() {
  const [currentUser, setCurrentUser] = useState(() =>
    loadStoredCollection(AUTH_STORAGE_KEY, null),
  );

  const [students, setStudents] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [bootLoading, setBootLoading] = useState(true);
  const [apiError, setApiError] = useState('');

  const [facultyList, setFacultyList] = useState(() =>
    loadStoredCollection('edumint_faculty_v3', INITIAL_FACULTY),
  );
  const [courses, setCourses] = useState(() =>
    loadStoredCollection('edumint_courses_v3', INITIAL_COURSES),
  );
  const [timetable, setTimetable] = useState(() =>
    loadStoredCollection('edumint_timetable_v3', INITIAL_TIMETABLE),
  );
  const [attendanceByDate, setAttendanceByDate] = useState(() =>
    loadStoredCollection('edumint_attendance_v1', {}),
  );
  const [marksByStudent, setMarksByStudent] = useState(() =>
    loadStoredCollection('edumint_marks_v2', INITIAL_MARKS_BY_STUDENT),
  );
  const [assignments, setAssignments] = useState(() =>
    loadStoredCollection('edumint_assignments_v2', INITIAL_ASSIGNMENTS),
  );
  const [leaves, setLeaves] = useState(() =>
    loadStoredCollection('edumint_leaves_v2', INITIAL_LEAVES),
  );
  const [notifications, setNotifications] = useState(() =>
    loadStoredCollection('edumint_notifications_v2', INITIAL_NOTIFICATIONS),
  );
  const [payments, setPayments] = useState(() =>
    loadStoredCollection('edumint_payments_v2', INITIAL_PAYMENTS),
  );

  const [activeTab, setActiveTab] = useState('overview');
  const [profileSubTab, setProfileSubTab] = useState('personal');
  const [portalModule, setPortalModule] = useState('syllabus');
  const [studentProfiles, setStudentProfiles] = useState(() =>
    loadStoredCollection('edumint_student_profiles_v1', INITIAL_STUDENT_PROFILES),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  const [editingStudent, setEditingStudent] = useState(null);
  const [viewingStudent, setViewingStudent] = useState(null);
  const [marksheetStudentId, setMarksheetStudentId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const nameInputRef = useRef(null);
  const formColumnRef = useRef(null);

  const isAdmin = currentUser?.role === 'admin';
  const currentStudentId = currentUser?.student?.studentId || currentUser?.studentId || null;
  const currentStudentProfile = useMemo(
    () =>
      currentUser?.student
        ? getProfileForStudent(studentProfiles, currentUser.student)
        : null,
    [studentProfiles, currentUser],
  );

  const handleNavigate = (target) => {
    if (target.startsWith('profile:')) {
      setProfileSubTab(target.split(':')[1] || 'personal');
      setActiveTab('profile');
      return;
    }
    if (target.startsWith('portal:')) {
      setPortalModule(target.split(':')[1] || 'syllabus');
      setActiveTab('portal');
      return;
    }
    if (target === 'profile') {
      setProfileSubTab('personal');
    }
    setActiveTab(target);
  };

  const handleSaveStudentProfile = (updatedProfile) => {
    if (!currentStudentId) return;
    const nextMap = { ...studentProfiles, [currentStudentId]: updatedProfile };
    setStudentProfiles(nextMap);
    saveStoredCollection('edumint_student_profiles_v1', nextMap);

    if (currentUser?.student) {
      const updatedName =
        updatedProfile?.personal?.fullName?.trim() || currentUser.student.fullName;
      const updatedPhone =
        updatedProfile?.contact?.phone?.trim() || currentUser.student.phone;
      const updatedAddress =
        updatedProfile?.contact?.permanentAddress?.trim() ||
        currentUser.student.address;
      const nextSession = {
        ...currentUser,
        name: updatedName,
        student: {
          ...currentUser.student,
          fullName: updatedName,
          phone: updatedPhone,
          address: updatedAddress,
        },
      };
      setCurrentUser(nextSession);
      saveStoredCollection(AUTH_STORAGE_KEY, nextSession);
    }
    setToastMessage('Student profile saved!');
  };
  const avatarKey = `edumint_avatar_${currentUser?.email || 'guest'}`;
  const [avatarsByKey, setAvatarsByKey] = useState(() =>
    loadStoredCollection('edumint_avatars_v1', {}),
  );
  const profileAvatar = avatarsByKey[avatarKey] || null;

  const handleUploadAvatar = (dataUrl) => {
    const next = { ...avatarsByKey, [avatarKey]: dataUrl };
    setAvatarsByKey(next);
    saveStoredCollection('edumint_avatars_v1', next);
    setToastMessage('Profile picture updated!');
  };

  const loadStudents = useCallback(async (showSuccessToast = false) => {
    setIsLoading(true);
    setApiError('');
    try {
      const data = await fetchStudents();
      setStudents(data);
      if (showSuccessToast) {
        setToastMessage('Synced student records from TiDB Cloud.');
      }
    } catch (err) {
      setApiError(
        err.message || 'Could not reach the Student Management API server.',
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchStudents()
      .then((data) => {
        if (active) setStudents(data);
      })
      .catch((err) => {
        if (active) {
          setApiError(
            err.message || 'Could not reach the Student Management API server.',
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setBootLoading(false), 750);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 3200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleLoginSuccess = (session) => {
    setCurrentUser(session);
    saveStoredCollection(AUTH_STORAGE_KEY, session);
    setActiveTab('overview');
    setToastMessage(`Welcome, ${session.name}!`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    saveStoredCollection(AUTH_STORAGE_KEY, null);
    setEditingStudent(null);
    setViewingStudent(null);
    setDeleteTarget(null);
  };

  const handleDeleteOwnAccount = async () => {
    if (!currentUser?.student?.id) return;
    await deleteStudentById(currentUser.student.id);
    setStudents((prev) => prev.filter((s) => s.id !== currentUser.student.id));
    handleLogout();
  };

  const filteredStudents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesDept =
        selectedDepartment === 'All' || student.department === selectedDepartment;
      const matchesStatus =
        selectedStatus === 'All' || student.status === selectedStatus;
      const matchesQuery =
        !q ||
        student.fullName.toLowerCase().includes(q) ||
        student.studentId.toLowerCase().includes(q) ||
        student.email.toLowerCase().includes(q) ||
        student.department.toLowerCase().includes(q);

      return matchesDept && matchesStatus && matchesQuery;
    });
  }, [students, searchQuery, selectedDepartment, selectedStatus]);

  const unreadNotifications = useMemo(
    () => notifications.filter((n) => !n.read).length,
    [notifications],
  );

  const goToRegisterForm = () => {
    setActiveTab('register');
    setTimeout(() => {
      formColumnRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      nameInputRef.current?.focus();
    }, 60);
  };

  const handleStartRegister = () => {
    setEditingStudent(null);
    goToRegisterForm();
  };

  const handleSaveStudent = async (studentData) => {
    if (editingStudent) {
      const updated = await updateStudentById(editingStudent.id, studentData);
      setStudents((prev) =>
        prev.map((item) => (item.id === editingStudent.id ? updated : item)),
      );
      setToastMessage(`Updated profile for ${updated.fullName}.`);
      setEditingStudent(null);
      setActiveTab('students');
    } else {
      const created = await createStudent(studentData);
      setStudents((prev) => [created, ...prev]);
      setToastMessage(`Registered ${created.fullName} (${created.studentId}).`);
      setActiveTab('students');
    }
  };

  const handleEditStudent = (student) => {
    setEditingStudent(student);
    goToRegisterForm();
  };

  const handleConfirmDelete = async (studentId) => {
    try {
      const removed = await deleteStudentById(studentId);
      setStudents((prev) => prev.filter((s) => s.id !== studentId));
      if (editingStudent?.id === studentId) setEditingStudent(null);
      if (viewingStudent?.id === studentId) setViewingStudent(null);
      setDeleteTarget(null);
      if (removed) {
        setToastMessage(`Removed ${removed.fullName} from the registry.`);
      }
    } catch (err) {
      setDeleteTarget(null);
      setApiError(err.message || 'Failed to delete student.');
    }
  };

  // Module handlers with localStorage persistence
  const handleAddFaculty = (newFaculty) => {
    const next = [newFaculty, ...facultyList];
    setFacultyList(next);
    saveStoredCollection('edumint_faculty_v3', next);
    setToastMessage(`Added faculty profile for ${newFaculty.name}.`);
  };

  const handleDeleteFaculty = (id) => {
    const next = facultyList.filter((f) => f.id !== id);
    setFacultyList(next);
    saveStoredCollection('edumint_faculty_v3', next);
    setToastMessage('Removed faculty profile.');
  };

  const handleAddCourse = (newCourse) => {
    const next = [newCourse, ...courses];
    setCourses(next);
    saveStoredCollection('edumint_courses_v3', next);
    setToastMessage(`Added course ${newCourse.code}: ${newCourse.name}.`);
  };

  const handleDeleteCourse = (id) => {
    const next = courses.filter((c) => c.id !== id);
    setCourses(next);
    saveStoredCollection('edumint_courses_v3', next);
    setToastMessage('Removed course.');
  };

  const handleAddTimetableSlot = (slotItem) => {
    const next = [slotItem, ...timetable];
    setTimetable(next);
    saveStoredCollection('edumint_timetable_v3', next);
    setToastMessage(`Scheduled ${slotItem.subject} on ${slotItem.day}.`);
  };

  const handleDeleteTimetableSlot = (id) => {
    const next = timetable.filter((t) => t.id !== id);
    setTimetable(next);
    saveStoredCollection('edumint_timetable_v3', next);
  };

  const handleSetAttendanceStatus = (date, studentId, status) => {
    const next = {
      ...attendanceByDate,
      [date]: {
        ...(attendanceByDate[date] || {}),
        [studentId]: status,
      },
    };
    setAttendanceByDate(next);
    saveStoredCollection('edumint_attendance_v1', next);
  };

  const handleMarkAllPresent = (date) => {
    const dayObj = {};
    for (const s of students) dayObj[s.id] = 'Present';
    const next = { ...attendanceByDate, [date]: dayObj };
    setAttendanceByDate(next);
    saveStoredCollection('edumint_attendance_v1', next);
    setToastMessage(`Marked all students Present for ${date}.`);
  };

  const handleSaveMarks = (studentId, marksObj) => {
    const next = { ...marksByStudent, [studentId]: marksObj };
    setMarksByStudent(next);
    saveStoredCollection('edumint_marks_v2', next);
    setToastMessage(`Saved marks for ${studentId}.`);
  };

  const handleCreateAssignment = (asg) => {
    const next = [asg, ...assignments];
    setAssignments(next);
    saveStoredCollection('edumint_assignments_v2', next);
    setToastMessage(`Published assignment "${asg.title}".`);
  };

  const handleDeleteAssignment = (id) => {
    const next = assignments.filter((a) => a.id !== id);
    setAssignments(next);
    saveStoredCollection('edumint_assignments_v2', next);
  };

  const handleSubmitAssignment = (assignmentId, stuId, fileName) => {
    const next = assignments.map((asg) => {
      if (asg.id !== assignmentId) return asg;
      return {
        ...asg,
        submissions: {
          ...(asg.submissions || {}),
          [stuId]: {
            status: 'Submitted',
            fileName,
            submittedAt: new Date().toISOString().split('T')[0],
          },
        },
      };
    });
    setAssignments(next);
    saveStoredCollection('edumint_assignments_v2', next);
    setToastMessage('Assignment submitted successfully.');
  };

  const handleCreateLeave = (leaveItem) => {
    const next = [leaveItem, ...leaves];
    setLeaves(next);
    saveStoredCollection('edumint_leaves_v2', next);
    setToastMessage('Leave request submitted.');
  };

  const handleUpdateLeaveStatus = (id, status) => {
    const next = leaves.map((lv) => (lv.id === id ? { ...lv, status } : lv));
    setLeaves(next);
    saveStoredCollection('edumint_leaves_v2', next);
    setToastMessage(`Leave request marked as ${status}.`);
  };

  const handleCreateNotification = (notif) => {
    const next = [notif, ...notifications];
    setNotifications(next);
    saveStoredCollection('edumint_notifications_v2', next);
    setToastMessage('Published new notification.');
  };

  const handleMarkRead = (id) => {
    const next = notifications.map((n) => (n.id === id ? { ...n, read: true } : n));
    setNotifications(next);
    saveStoredCollection('edumint_notifications_v2', next);
  };

  const handleMarkAllRead = () => {
    const next = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(next);
    saveStoredCollection('edumint_notifications_v2', next);
  };

  const handleDeleteNotification = (id) => {
    const next = notifications.filter((n) => n.id !== id);
    setNotifications(next);
    saveStoredCollection('edumint_notifications_v2', next);
  };

  const handleAddPayment = (payment) => {
    const next = [payment, ...payments];
    setPayments(next);
    saveStoredCollection('edumint_payments_v2', next);
    setToastMessage(`Generated Receipt #${payment.receiptNo} for ${payment.studentName}.`);
  };

  if (bootLoading) {
    return <LoadingScreen />;
  }

  if (!currentUser) {
    return (
      <LoginPage
        onLoginSuccess={handleLoginSuccess}
        sampleStudent={students[0]}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="ambient-glow ambient-glow-left" aria-hidden="true" />
      <div className="ambient-glow ambient-glow-right" aria-hidden="true" />

      <Navbar
        activeTab={activeTab}
        onTabChange={handleNavigate}
        totalStudents={students.length}
        unreadNotifications={unreadNotifications}
        currentUser={currentUser}
        profileAvatar={profileAvatar}
        onUploadAvatar={handleUploadAvatar}
        onResetDemo={() => loadStudents(true)}
        onLogout={handleLogout}
      />

      <main className="main-container">
        <SubHeader
          isEditing={Boolean(editingStudent)}
          isAdmin={isAdmin}
          onStartRegister={handleStartRegister}
          onCancelEdit={() => {
            setEditingStudent(null);
            setActiveTab('students');
          }}
        />

        {toastMessage && (
          <div className="toast-banner" role="status" aria-live="polite">
            <CheckCircle2 size={17} />
            <span>{toastMessage}</span>
          </div>
        )}

        {apiError && (
          <div className="glass-card empty-state" style={{ marginBottom: 18, padding: 20 }}>
            <AlertCircle size={24} color="#ef4444" />
            <p style={{ margin: '6px 0 10px' }}>{apiError}</p>
            <button
              type="button"
              className="btn-soft-pill"
              onClick={() => loadStudents(true)}
            >
              <RefreshCw size={14} />
              <span>Retry Connection</span>
            </button>
          </div>
        )}

        {activeTab === 'overview' && (
          <OverviewSection
            students={students}
            facultyCount={facultyList.length}
            coursesCount={courses.length}
            timetable={timetable}
            assignments={assignments}
            unreadNotifications={unreadNotifications}
            currentUser={currentUser}
            studentProfile={currentStudentProfile}
            profileAvatar={profileAvatar}
            onUploadAvatar={handleUploadAvatar}
            onSelectStudent={(student) => setViewingStudent(student)}
            onGoToStudents={() => setActiveTab('students')}
            onNavigate={handleNavigate}
          />
        )}

        {activeTab === 'profile' && !isAdmin && currentUser?.student && (
          <StudentProfileSection
            key={`${currentStudentId}-${profileSubTab}`}
            student={currentUser.student}
            profile={currentStudentProfile}
            initialSubTab={profileSubTab}
            profileAvatar={profileAvatar}
            onSaveProfile={handleSaveStudentProfile}
            onBackToDashboard={() => {
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'portal' && !isAdmin && currentUser?.student && (
          <StudentPortalHub
            moduleKey={portalModule}
            student={currentUser.student}
            studentProfile={currentStudentProfile}
            onSelectModule={(mod) => setPortalModule(mod)}
            onOpenProfile={(sub) => {
              setProfileSubTab(sub || 'personal');
              setActiveTab('profile');
            }}
            onDeleteAccount={handleDeleteOwnAccount}
            onBackToDashboard={() => {
              setActiveTab('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'students' && isAdmin && (
          <div className="dashboard-grid">
            <div className="left-column">
              <RegistrySummaryCard
                students={students}
                onOpenOverview={() => setActiveTab('overview')}
              />
            </div>

            <section className="right-column" aria-label="Registered Students">
              <SearchFilterBar
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                selectedDepartment={selectedDepartment}
                onDepartmentChange={setSelectedDepartment}
                selectedStatus={selectedStatus}
                onStatusChange={setSelectedStatus}
                filteredCount={filteredStudents.length}
                totalCount={students.length}
              />

              {isLoading ? (
                <div className="glass-card empty-state">
                  <div className="empty-icon-wrap" aria-hidden="true">
                    <RefreshCw size={26} />
                  </div>
                  <h3>Loading students from TiDB Cloud...</h3>
                  <p>Fetching the latest student records from your database.</p>
                </div>
              ) : filteredStudents.length === 0 ? (
                <div className="glass-card empty-state">
                  <div className="empty-icon-wrap" aria-hidden="true">
                    <Users size={28} />
                  </div>
                  <h3>No matching students found</h3>
                  <p>
                    {students.length === 0
                      ? 'Your student directory is currently empty.'
                      : 'Try adjusting your search keywords, department filter, or status selection.'}
                  </p>
                  {students.length > 0 && (
                    <button
                      type="button"
                      className="btn-soft-pill"
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedDepartment('All');
                        setSelectedStatus('All');
                      }}
                    >
                      Reset Search &amp; Filters
                    </button>
                  )}
                </div>
              ) : (
                <div className="students-card-grid">
                  {filteredStudents.map((student) => (
                    <StudentCard
                      key={student.id}
                      student={student}
                      isEditing={editingStudent?.id === student.id}
                      isAdmin={isAdmin}
                      onViewDetails={(item) => setViewingStudent(item)}
                      onEdit={handleEditStudent}
                      onDeleteRequest={(item) => setDeleteTarget(item)}
                    />
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'register' && isAdmin && (
          <div className="register-focus-layout" ref={formColumnRef}>
            <StudentForm
              key={editingStudent ? `edit-${editingStudent.id}` : `new-${students.length}`}
              editingStudent={editingStudent}
              existingStudents={students}
              onSaveStudent={handleSaveStudent}
              onCancelEdit={() => {
                setEditingStudent(null);
                setActiveTab('students');
              }}
              nameInputRef={nameInputRef}
            />
            <RegistrySummaryCard
              students={students}
              onOpenOverview={() => setActiveTab('overview')}
            />
          </div>
        )}

        {activeTab === 'idcards' && (
          <IdCardsSection
            students={students}
            isAdmin={isAdmin}
            currentStudentId={currentStudentId}
          />
        )}

        {activeTab === 'payments' && (
          <PaymentsSection
            students={students}
            payments={payments}
            onAddPayment={handleAddPayment}
            isAdmin={isAdmin}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'faculty' && (
          <FacultySection
            facultyList={facultyList}
            onAddFaculty={handleAddFaculty}
            onDeleteFaculty={handleDeleteFaculty}
            isAdmin={isAdmin}
          />
        )}

        {activeTab === 'courses' && (
          <CoursesSection
            courses={courses}
            facultyList={facultyList}
            onAddCourse={handleAddCourse}
            onDeleteCourse={handleDeleteCourse}
            isAdmin={isAdmin}
            studentDepartment={currentUser?.student?.department}
          />
        )}

        {activeTab === 'attendance' && (
          <AttendanceSection
            students={students}
            attendanceByDate={attendanceByDate}
            onSetStatus={handleSetAttendanceStatus}
            onMarkAllPresent={handleMarkAllPresent}
            isAdmin={isAdmin}
            currentStudentId={currentStudentId}
          />
        )}

        {activeTab === 'marks' && (
          <MarksSection
            key={marksheetStudentId || 'marks-default'}
            students={students}
            marksByStudent={marksByStudent}
            onSaveMarks={handleSaveMarks}
            isAdmin={isAdmin}
            currentStudentId={currentStudentId}
            initialSelectedStudentId={marksheetStudentId}
          />
        )}

        {activeTab === 'timetable' && (
          <TimetableSection
            timetable={timetable}
            facultyList={facultyList}
            onAddSlot={handleAddTimetableSlot}
            onDeleteSlot={handleDeleteTimetableSlot}
            isAdmin={isAdmin}
            studentDepartment={currentUser?.student?.department}
          />
        )}

        {activeTab === 'assignments' && (
          <AssignmentsSection
            assignments={assignments}
            students={students}
            facultyList={facultyList}
            onCreateAssignment={handleCreateAssignment}
            onDeleteAssignment={handleDeleteAssignment}
            onSubmitAssignment={handleSubmitAssignment}
            isAdmin={isAdmin}
            currentStudentId={currentStudentId}
          />
        )}

        {activeTab === 'leave' && (
          <LeaveSection
            leaves={leaves}
            onCreateLeave={handleCreateLeave}
            onUpdateLeaveStatus={handleUpdateLeaveStatus}
            isAdmin={isAdmin}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'notifications' && (
          <NotificationsSection
            notifications={notifications}
            onCreateNotification={handleCreateNotification}
            onMarkRead={handleMarkRead}
            onMarkAllRead={handleMarkAllRead}
            onDeleteNotification={handleDeleteNotification}
            isAdmin={isAdmin}
          />
        )}

        {activeTab === 'reports' && isAdmin && (
          <ReportsSection
            students={students}
            studentProfiles={studentProfiles}
            attendanceByDate={attendanceByDate}
            marksByStudent={marksByStudent}
            isAdmin={isAdmin}
            currentStudentId={currentStudentId}
          />
        )}
      </main>

      <StudentDetailsModal
        student={viewingStudent}
        isAdmin={isAdmin}
        onClose={() => setViewingStudent(null)}
        onEdit={handleEditStudent}
        onDeleteRequest={(item) => setDeleteTarget(item)}
        onViewMarksheet={(item) => {
          setMarksheetStudentId(item.studentId);
          setActiveTab('marks');
        }}
      />

      <DeleteConfirmModal
        student={deleteTarget}
        onCancel={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </div>
  );
}
