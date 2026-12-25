import { useRef, useState } from 'react';
import {
  Award,
  BarChart3,
  Bell,
  BookMarked,
  Calendar,
  CalendarCheck,
  Camera,
  ChevronDown,
  Clock,
  CreditCard,
  DollarSign,
  FileText,
  Info,
  LayoutDashboard,
  LogOut,
  RefreshCw,
  User,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { getInitials } from '../utils/validation';
import DynamicUniversityLogo from './DynamicUniversityLogo';

/**
 * Highlighted full-width top navigation bar with proper line spacing,
 * tab icons, and an uploadable profile picture placed at the far right end.
 */
export default function Navbar({
  activeTab,
  onTabChange,
  totalStudents,
  unreadNotifications,
  currentUser,
  profileAvatar,
  onUploadAvatar,
  onResetDemo,
  onLogout,
}) {
  const fileInputRef = useRef(null);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const isAdmin = currentUser?.role === 'admin';

  const navTabs = [
    { id: 'overview', label: 'Dashboard', Icon: LayoutDashboard },
    ...(!isAdmin ? [{ id: 'profile', label: 'Profile', Icon: User }] : []),
    ...(isAdmin ? [{ id: 'students', label: 'Students', Icon: Users }] : []),
    ...(isAdmin ? [{ id: 'register', label: 'Register', Icon: UserPlus }] : []),
    { id: 'idcards', label: 'ID Cards', Icon: CreditCard },
    { id: 'payments', label: 'Payments', Icon: DollarSign },
    { id: 'faculty', label: 'Faculty', Icon: UserCheck },
    { id: 'courses', label: 'Courses', Icon: BookMarked },
    { id: 'attendance', label: 'Attendance', Icon: CalendarCheck },
    { id: 'marks', label: 'Marks', Icon: Award },
    { id: 'timetable', label: 'Timetable', Icon: Calendar },
    { id: 'assignments', label: 'Assignments', Icon: FileText },
    { id: 'leave', label: 'Leave', Icon: Clock },
    { id: 'notifications', label: 'Notifications', Icon: Bell },
    ...(isAdmin ? [{ id: 'reports', label: 'Reports', Icon: BarChart3 }] : []),
  ];

  const displayName = currentUser?.name || 'Trevor Brown';

  const handleFileChange = (e) => {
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

  return (
    <header className="top-navbar">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand-button"
          onClick={() => onTabChange('overview')}
          aria-label="Go to Dashboard"
        >
          <DynamicUniversityLogo size={40} />
          <span className="brand-name">Dynamic University</span>
        </button>

        <nav className="nav-tabs" aria-label="Primary Navigation">
          {navTabs.map((tab) => {
            const TabIcon = tab.Icon;
            return (
              <button
                key={tab.id}
                type="button"
                className={`nav-tab ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => onTabChange(tab.id)}
              >
                <TabIcon size={15} strokeWidth={2} aria-hidden="true" />
                <span>{tab.label}</span>
                {tab.id === 'students' && (
                  <span className="nav-count-badge">{totalStudents}</span>
                )}
                {tab.id === 'notifications' && unreadNotifications > 0 && (
                  <span className="nav-count-badge nav-alert-badge">
                    {unreadNotifications}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="icon-circle-btn"
            onClick={onResetDemo}
            title="Sync with TiDB Cloud"
            aria-label="Sync with TiDB Cloud"
          >
            <RefreshCw size={15} />
          </button>

          <button
            type="button"
            className="icon-circle-btn"
            onClick={onLogout}
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut size={15} />
          </button>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
            aria-label="Upload profile picture"
          />

          <div className="profile-menu-wrap">
            <button
              type="button"
              className="user-pill-btn"
              onClick={() =>
                isAdmin
                  ? fileInputRef.current?.click()
                  : setProfileMenuOpen((prev) => !prev)
              }
              title={isAdmin ? 'Click to upload profile picture' : 'Open Profile & Account Menu'}
            >
              {profileAvatar ? (
                <img
                  src={profileAvatar}
                  alt={displayName}
                  className="user-avatar-img"
                />
              ) : (
                <span className="user-avatar" aria-hidden="true">
                  {getInitials(displayName)}
                </span>
              )}
              <span className="user-name">{displayName}</span>
              <span className="role-chip">{isAdmin ? 'Admin' : 'Student'}</span>
              {!isAdmin && <ChevronDown size={14} />}
            </button>

            {!isAdmin && profileMenuOpen && (
              <div className="profile-dropdown-menu" role="menu">
                <button
                  type="button"
                  role="menuitem"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onTabChange('profile');
                  }}
                >
                  <User size={14} />
                  <span>Profile</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    fileInputRef.current?.click();
                  }}
                >
                  <Camera size={14} />
                  <span>Upload Photo</span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  className="profile-dropdown-item"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onTabChange('portal:about');
                  }}
                >
                  <Info size={14} />
                  <span>About &amp; Account</span>
                </button>
                <div className="profile-dropdown-divider" />
                <button
                  type="button"
                  role="menuitem"
                  className="profile-dropdown-item is-danger"
                  onClick={() => {
                    setProfileMenuOpen(false);
                    onLogout();
                  }}
                >
                  <LogOut size={14} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
