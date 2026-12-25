import { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  Code2,
  Download,
  ExternalLink,
  FileCheck2,
  Info,
  Landmark,
  Library,
  Plus,
  Trophy,
} from 'lucide-react';
import {
  PORTAL_CERTIFICATIONS,
  PORTAL_EXAMS,
  PORTAL_HACKATHONS,
  PORTAL_INTERNAL_MARKS,
  PORTAL_LIBRARY_BOOKS,
  PORTAL_SCHOLARSHIPS_LOANS,
  PORTAL_SYLLABUS,
} from '../data/studentProfilesData';
import { INITIAL_COURSES } from '../data/erpData';
import { printA4Document } from '../utils/a4PrintUtils';
import DynamicUniversityLogo from './DynamicUniversityLogo';

const MODULE_META = {
  syllabus: { title: 'Course Syllabus & Units', subtitle: 'Regulation 2021 / Autonomous Curriculum Progress', Icon: BookOpen },
  exams: { title: 'End-Semester Exams & Hall Ticket', subtitle: 'Upcoming exam dates, halls & seating', Icon: ClipboardCheck },
  'internal-marks': { title: 'Internal Marks (CIA & Model)', subtitle: 'Continuous Internal Assessment breakdown', Icon: FileCheck2 },
  certifications: { title: 'Certifications & Badges', subtitle: 'NPTEL, AWS, Google & Industry Credentials', Icon: BadgeCheck },
  hackathons: { title: 'Hackathons & Innovation Drives', subtitle: 'National & Tamil Nadu collegiate hackathons', Icon: Trophy },
  coding: { title: 'Connected Coding & ABC ID', subtitle: 'GitHub, LeetCode, LinkedIn & Academic Bank of Credits', Icon: Code2 },
  placement: { title: 'Placement Cell & Resume', subtitle: 'Campus recruitment drives & resume readiness', Icon: Briefcase },
  library: { title: 'Digital & Central Library', subtitle: 'Issued textbooks, due dates & renewals', Icon: Library },
  'fees-scholarship': { title: 'Loans, Fees & TN Scholarships', subtitle: 'Tuition status, TN Govt schemes & Education Loans', Icon: Landmark },
  about: { title: 'About Dynamic University Portal', subtitle: 'Platform details, version & institutional support', Icon: Info },
};

export default function StudentPortalHub({
  moduleKey,
  student,
  studentProfile,
  onSelectModule,
  onOpenProfile,
  onDeleteAccount,
  onBackToDashboard,
}) {
  const meta = MODULE_META[moduleKey] || MODULE_META.syllabus;
  const HeaderIcon = meta.Icon;

  const [confirmDelete, setConfirmDelete] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);
  const [deleteError, setDeleteError] = useState('');

  const [certs, setCerts] = useState(PORTAL_CERTIFICATIONS);
  const [certTitle, setCertTitle] = useState('');
  const [certIssuer, setCertIssuer] = useState('');

  const [hackathons, setHackathons] = useState(PORTAL_HACKATHONS);
  const [resumeFile, setResumeFile] = useState('Resume_2026_Latest.pdf');

  const handleAddCert = (e) => {
    e.preventDefault();
    if (!certTitle.trim() || !certIssuer.trim()) return;
    setCerts((prev) => [
      {
        id: `cert-${Date.now()}`,
        title: certTitle.trim(),
        issuer: certIssuer.trim(),
        date: 'Dec 2026',
        credentialId: `CRED-${Math.floor(10000 + Math.random() * 90000)}`,
        status: 'Uploaded',
      },
      ...prev,
    ]);
    setCertTitle('');
    setCertIssuer('');
  };

  const toggleHackathonRegister = (id) => {
    setHackathons((prev) =>
      prev.map((h) =>
        h.id === id
          ? { ...h, status: h.status === 'Registered' ? 'Open' : 'Registered' }
          : h,
      ),
    );
  };

  return (
    <section className="overview-container" aria-label={meta.title}>
      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div className="modal-profile-head">
            <span className="kpi-icon-box">
              <HeaderIcon size={20} />
            </span>
            <div>
              <h2 className="card-title">{meta.title}</h2>
              <p className="card-subtitle">{meta.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            className="btn-soft-pill btn-sm"
            onClick={onBackToDashboard}
          >
            <ArrowLeft size={14} />
            <span>Back to Dashboard</span>
          </button>
        </div>

        <div className="profile-subtabs">
          {Object.entries(MODULE_META).map(([key, item]) => {
            const TabIcon = item.Icon;
            return (
              <button
                key={key}
                type="button"
                className={`profile-subtab-btn ${moduleKey === key ? 'is-active' : ''}`}
                onClick={() => onSelectModule(key)}
              >
                <TabIcon size={13} />
                <span>{item.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {moduleKey === 'syllabus' && (
        <div className="portal-cards-grid">
          {PORTAL_SYLLABUS.map((course) => (
            <div key={course.code} className="glass-card overview-panel">
              <div className="card-section-header">
                <div>
                  <span className="status-badge badge-active">{course.code}</span>
                  <h3 className="card-title" style={{ marginTop: 6 }}>{course.title}</h3>
                </div>
                <strong>{course.credits} Credits</strong>
              </div>
              <ul className="portal-unit-list">
                {course.units.map((u, idx) => (
                  <li key={u}>
                    Unit {idx + 1}: {u}
                  </li>
                ))}
              </ul>
              <div className="profile-progress-inline" style={{ marginTop: 12 }}>
                <div className="profile-progress-track">
                  <div
                    className="profile-progress-fill"
                    style={{ width: `${course.completion}%` }}
                  />
                </div>
                <span className="profile-progress-label">{course.completion}% Covered</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {moduleKey === 'exams' && (() => {
        const deptCourse = INITIAL_COURSES.find((c) => c.department === student?.department);
        const deptSubjects = deptCourse?.subjects || [];
        const deptExamRows = PORTAL_EXAMS.map((ex, idx) => {
          const sub = deptSubjects[idx];
          return {
            ...ex,
            code: sub?.code || ex.code,
            subject: sub?.name || ex.subject,
          };
        }).sort((a, b) => a.date.localeCompare(b.date));

        return (
          <div className="glass-card overview-panel">
            <div className="card-section-header" style={{ marginBottom: 14 }}>
              <div>
                <h3 className="card-title">{student?.department} — End-Semester Exam Hall Ticket</h3>
                <p className="card-subtitle">
                  Ordered by exam schedule for {student?.studentId} ({student?.fullName})
                </p>
              </div>
              <button
                type="button"
                className="btn-mint-primary btn-sm"
                onClick={() =>
                  printA4Document({
                    docTitle: 'Official Examination Hall Ticket',
                    docSubtitle: `${student?.department} • ${student?.year} • End-Semester Examinations`,
                    badgeText: 'Hall Ticket Verified',
                    fields: [
                      ['Candidate Name', student?.fullName || 'Student'],
                      ['Register Number', student?.studentId || ''],
                      ['Department', student?.department || ''],
                      ['Academic Year', student?.year || ''],
                      ['Exam Centre', 'Dynamic University Main Block, Chennai'],
                      ['Reporting Time', '09:00 AM (30 mins prior)'],
                    ],
                    tableHeaders: ['Subject Code', 'Subject Name', 'Exam Date', 'Session / Time', 'Hall & Seat'],
                    tableRows: deptExamRows.map((row) => [
                      row.code,
                      row.subject,
                      row.date,
                      row.time,
                      `${row.hall} (${row.seat})`,
                    ]),
                    summaryText:
                      'Candidate must carry this A4 Hall Ticket along with their Dynamic University Biometric ID Card.',
                  })
                }
              >
                <Download size={14} />
                <span>Download A4 Hall Ticket</span>
              </button>
            </div>

            <div className="leader-list">
              {deptExamRows.map((exam) => (
                <div key={exam.id} className="leader-row">
                  <div>
                    <div className="leader-name">
                      {exam.code} — {exam.subject}
                    </div>
                    <div className="leader-dept">
                      {exam.date} &bull; {exam.time} &bull; {exam.hall} (Seat {exam.seat})
                    </div>
                  </div>
                  <span className="status-badge badge-active">{exam.status}</span>
                </div>
              ))}
            </div>
          </div>
        );
      })()}

      {moduleKey === 'internal-marks' && (
        <div className="glass-card overview-panel">
          <div className="leader-list">
            {PORTAL_INTERNAL_MARKS.map((row) => (
              <div key={row.code} className="leader-row">
                <div>
                  <div className="leader-name">
                    {row.code} — {row.subject}
                  </div>
                  <div className="leader-dept">
                    CIA-1: {row.cia1}/50 &bull; CIA-2: {row.cia2}/50 &bull; Model: {row.model}/100 &bull; Assignment: {row.assignment}/20
                  </div>
                </div>
                <span className="status-badge badge-active">Internal: {row.total}%</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {moduleKey === 'certifications' && (
        <div className="overview-split">
          <div className="glass-card overview-panel">
            <h3 className="card-title">Add New Certification</h3>
            <form onSubmit={handleAddCert} className="student-form" style={{ marginTop: 12 }}>
              <div className="form-field">
                <label htmlFor="certTitle">Certificate Title</label>
                <input
                  id="certTitle"
                  type="text"
                  placeholder="e.g., NPTEL Cloud Computing"
                  value={certTitle}
                  onChange={(e) => setCertTitle(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="certIssuer">Issuing Organization</label>
                <input
                  id="certIssuer"
                  type="text"
                  placeholder="e.g., IIT Kharagpur / Coursera"
                  value={certIssuer}
                  onChange={(e) => setCertIssuer(e.target.value)}
                />
              </div>
              <button type="submit" className="btn-mint-primary btn-sm">
                <Plus size={14} />
                <span>Add Certification</span>
              </button>
            </form>
          </div>

          <div className="glass-card overview-panel">
            <h3 className="card-title">Earned Credentials</h3>
            <div className="leader-list" style={{ marginTop: 12 }}>
              {certs.map((c) => (
                <div key={c.id} className="leader-row">
                  <div>
                    <div className="leader-name">{c.title}</div>
                    <div className="leader-dept">
                      {c.issuer} &bull; {c.date} &bull; ID: {c.credentialId}
                    </div>
                  </div>
                  <div className="card-actions">
                    <span className="status-badge badge-active">{c.status}</span>
                    <button
                      type="button"
                      className="btn-soft-pill btn-sm"
                      onClick={() =>
                        printA4Document({
                          docTitle: 'Certificate of Achievement',
                          docSubtitle: c.title,
                          badgeText: c.status,
                          fields: [
                            ['Awarded To', student?.fullName || 'Student'],
                            ['Register Number', student?.studentId || ''],
                            ['Department', student?.department || ''],
                            ['Issuing Organization', c.issuer],
                            ['Credential ID', c.credentialId],
                            ['Issue Date', c.date],
                          ],
                          summaryText: `Verified academic & skill credential recorded by Dynamic University, Chennai, Tamil Nadu.`,
                        })
                      }
                    >
                      <Download size={12} />
                      <span>A4</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {moduleKey === 'hackathons' && (
        <div className="portal-cards-grid">
          {hackathons.map((h) => (
            <div key={h.id} className="glass-card overview-panel">
              <div className="card-section-header">
                <span className="status-badge badge-active">{h.mode}</span>
                <strong>Prize: {h.prize}</strong>
              </div>
              <h3 className="card-title" style={{ marginTop: 8 }}>{h.name}</h3>
              <p className="card-subtitle">
                {h.organizer} &bull; Deadline: {h.deadline}
              </p>
              <div className="card-actions" style={{ marginTop: 12 }}>
                <button
                  type="button"
                  className={
                    h.status === 'Registered' ? 'btn-soft-pill btn-sm' : 'btn-mint-primary btn-sm'
                  }
                  onClick={() => toggleHackathonRegister(h.id)}
                >
                  {h.status === 'Registered' ? 'Registered ✓' : 'Register Team'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {moduleKey === 'coding' && (
        <div className="glass-card overview-panel">
          <div className="card-section-header">
            <div>
              <h3 className="card-title">Connected Developer &amp; Academic Profiles</h3>
              <p className="card-subtitle">
                Synced with your Student Profile for Placement &amp; Hackathon shortlisting
              </p>
            </div>
            <button
              type="button"
              className="btn-mint-primary btn-sm"
              onClick={() => onOpenProfile('coding')}
            >
              Edit IDs in Profile
            </button>
          </div>
          <div className="leader-list">
            <div className="leader-row">
              <div>
                <div className="leader-name">GitHub Integration</div>
                <div className="leader-dept">
                  {studentProfile?.coding?.githubId || 'Not connected yet'}
                </div>
              </div>
              {studentProfile?.coding?.githubId ? (
                <a
                  href={studentProfile.coding.githubId}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-soft-pill btn-sm"
                >
                  <span>Open</span>
                  <ExternalLink size={12} />
                </a>
              ) : (
                <span className="status-badge badge-leave">Pending</span>
              )}
            </div>
            <div className="leader-row">
              <div>
                <div className="leader-name">LeetCode Integration</div>
                <div className="leader-dept">
                  {studentProfile?.coding?.leetcodeId || 'Not connected yet'}
                </div>
              </div>
              {studentProfile?.coding?.leetcodeId ? (
                <a
                  href={studentProfile.coding.leetcodeId}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-soft-pill btn-sm"
                >
                  <span>Open</span>
                  <ExternalLink size={12} />
                </a>
              ) : (
                <span className="status-badge badge-leave">Pending</span>
              )}
            </div>
            <div className="leader-row">
              <div>
                <div className="leader-name">LinkedIn Integration</div>
                <div className="leader-dept">
                  {studentProfile?.coding?.linkedinId || 'Not connected yet'}
                </div>
              </div>
              {studentProfile?.coding?.linkedinId ? (
                <a
                  href={studentProfile.coding.linkedinId}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-soft-pill btn-sm"
                >
                  <span>Open</span>
                  <ExternalLink size={12} />
                </a>
              ) : (
                <span className="status-badge badge-leave">Pending</span>
              )}
            </div>
            <div className="leader-row">
              <div>
                <div className="leader-name">ABC ID (Academic Bank of Credits)</div>
                <div className="leader-dept">
                  {studentProfile?.coding?.abcId || 'Not linked yet'} &bull; Memberships:{' '}
                  {studentProfile?.coding?.memberships || 'None'}
                </div>
              </div>
              <span className="status-badge badge-active">
                {studentProfile?.coding?.abcId ? 'Linked' : 'Pending'}
              </span>
            </div>
          </div>
        </div>
      )}

      {moduleKey === 'placement' && (
        <div className="overview-split">
          <div className="glass-card overview-panel">
            <h3 className="card-title">Placement Readiness &amp; Resume</h3>
            <p className="card-subtitle">
              Current GPA: <strong>{student?.gpa}</strong> &bull; Department: {student?.department}
            </p>
            <div className="doc-vault-card" style={{ marginTop: 14 }}>
              <div>
                <strong>Active Resume</strong>
                <p className="doc-vault-meta">{resumeFile}</p>
              </div>
              <label className="btn-mint-primary btn-sm" style={{ cursor: 'pointer' }}>
                <span>Update Resume</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) setResumeFile(f.name);
                  }}
                />
              </label>
            </div>
          </div>
          <div className="glass-card overview-panel">
            <h3 className="card-title">Upcoming Tamil Nadu Campus Drives</h3>
            <div className="leader-list" style={{ marginTop: 10 }}>
              <div className="leader-row">
                <div>
                  <div className="leader-name">Zoho Corporation (Chennai)</div>
                  <div className="leader-dept">Software Developer &bull; CTC ₹8.5 LPA</div>
                </div>
                <span className="status-badge badge-active">Eligible</span>
              </div>
              <div className="leader-row">
                <div>
                  <div className="leader-name">TCS Digital &amp; Prime</div>
                  <div className="leader-dept">Systems Engineer &bull; CTC ₹7.2 LPA</div>
                </div>
                <span className="status-badge badge-active">Eligible</span>
              </div>
              <div className="leader-row">
                <div>
                  <div className="leader-name">Freshworks (Chennai)</div>
                  <div className="leader-dept">Product Engineer &bull; CTC ₹10.0 LPA</div>
                </div>
                <span className="status-badge badge-active">Open</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {moduleKey === 'library' && (
        <div className="glass-card overview-panel">
          <div className="leader-list">
            {PORTAL_LIBRARY_BOOKS.map((b) => (
              <div key={b.id} className="leader-row">
                <div>
                  <div className="leader-name">{b.title}</div>
                  <div className="leader-dept">
                    {b.author} &bull; Issued: {b.issuedOn} &bull; Due: {b.dueDate}
                  </div>
                </div>
                <span className="status-badge badge-active">{b.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {moduleKey === 'fees-scholarship' && (
        <div className="glass-card overview-panel">
          <div className="card-section-header" style={{ marginBottom: 12 }}>
            <div>
              <h3 className="card-title">Tamil Nadu Government Scholarships &amp; Loans</h3>
              <p className="card-subtitle">Apply or renew directly on official Tamil Nadu portals</p>
            </div>
            <a
              href="https://ssp.tn.gov.in/"
              target="_blank"
              rel="noreferrer"
              className="btn-mint-primary btn-sm"
            >
              <span>Open TN Scholarship Portal</span>
              <ExternalLink size={13} />
            </a>
          </div>
          <div className="leader-list">
            {PORTAL_SCHOLARSHIPS_LOANS.map((s) => (
              <div key={s.id} className="leader-row">
                <div>
                  <div className="leader-name">{s.name}</div>
                  <div className="leader-dept">
                    {s.provider} &bull; {s.amount}
                  </div>
                </div>
                <span className="status-badge badge-active">{s.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {moduleKey === 'about' && (
        <div className="overview-container">
          <div className="glass-card overview-panel">
            <div className="modal-profile-head">
              <DynamicUniversityLogo size={42} />
              <div>
                <h3 className="card-title">Dynamic University — Student Registration &amp; Campus ERP</h3>
                <p className="card-subtitle">
                  Version 2.6.0 &bull; Guindy Institutional Area, Chennai, Tamil Nadu 600032 &bull; +91 44 2235 8400
                </p>
              </div>
            </div>
            <p style={{ marginTop: 14, lineHeight: 1.6 }}>
              Dynamic University Portal unifies student registration, live TiDB Cloud academic records, attendance,
              internal marks, official document vault, connected coding profiles (GitHub, LeetCode,
              LinkedIn, ABC ID), hackathon tracking, and Tamil Nadu scholarship management in a single
              frosted-mint workspace.
            </p>
          </div>

          {onDeleteAccount && (
            <div
              className="glass-card overview-panel"
              style={{ borderColor: 'rgba(220, 38, 38, 0.35)' }}
            >
              <h3 className="card-title" style={{ color: '#b91c1c' }}>
                Account Management
              </h3>
              <p className="card-subtitle" style={{ marginTop: 4 }}>
                Permanently remove your student account ({student?.studentId}) from the Dynamic University database.
              </p>

              {deleteError && (
                <div className="error-text" style={{ marginTop: 10 }}>
                  {deleteError}
                </div>
              )}

              {!confirmDelete ? (
                <div className="card-actions" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn-danger-solid"
                    onClick={() => setConfirmDelete(true)}
                  >
                    Delete Account
                  </button>
                </div>
              ) : (
                <div className="card-actions" style={{ marginTop: 14 }}>
                  <button
                    type="button"
                    className="btn-soft-pill"
                    disabled={deletingAccount}
                    onClick={() => setConfirmDelete(false)}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="btn-danger-solid"
                    disabled={deletingAccount}
                    onClick={async () => {
                      setDeleteError('');
                      setDeletingAccount(true);
                      try {
                        await onDeleteAccount();
                      } catch (err) {
                        setDeleteError(err?.message || 'Could not delete account.');
                        setDeletingAccount(false);
                      }
                    }}
                  >
                    {deletingAccount ? 'Deleting...' : 'Confirm Permanent Delete'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
