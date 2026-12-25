import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Clock,
  Cpu,
  Database,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogIn,
  Mail,
  MapPin,
  ShieldCheck,
  User,
  UserCheck,
  UserPlus,
  X,
} from 'lucide-react';
import { FACULTY_CLASS_TEACHERS } from '../data/initialStudents';
import { loginUser, signupStudent } from '../services/studentApi';
import DynamicUniversityLogo from './DynamicUniversityLogo';

/**
 * Prestigious University / College Portal Landing Page with overlapping
 * About Us / Facilities / Location tabs + Orio Sliding Liquid Login/Sign-Up Modal.
 */
export default function LoginPage({ onLoginSuccess, sampleStudent }) {
  const [infoTab, setInfoTab] = useState('about');
  const [progOffset, setProgOffset] = useState(0);
  const [selectedProgramme, setSelectedProgramme] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);

  const programmesList = [
    {
      title: 'Computer Science & Engineering',
      short: 'CSE',
      summary: 'Strong foundation in algorithms, operating systems, distributed cloud systems, compiler design, and full-stack software engineering.',
      intake: '180 Seats • NBA Accredited',
    },
    {
      title: 'Artificial Intelligence & Data Science',
      short: 'AI & DS',
      summary: 'Hands-on training in machine learning, deep neural networks, generative AI, big data analytics, and statistical modeling.',
      intake: '120 Seats • Research Hub',
    },
    {
      title: 'Information Technology',
      short: 'IT',
      summary: 'Industry-aligned curriculum covering cloud architecture, cybersecurity, enterprise web engineering, and mobile computing.',
      intake: '120 Seats • Cloud Lab',
    },
    {
      title: 'Electrical & Electronics Engineering',
      short: 'EEE',
      summary: 'Specialized labs in embedded systems, power electronics, electric vehicle powertrains, industrial PLC, and smart grids.',
      intake: '90 Seats • EV & Grid Lab',
    },
    {
      title: 'Mechanical Engineering',
      short: 'MECH',
      summary: 'Integrated CAD/CAM, robotics, thermodynamics, finite element analysis, and additive manufacturing workshops.',
      intake: '90 Seats • Robotics Bay',
    },
    {
      title: 'Business Administration (BBA)',
      short: 'BBA',
      summary: 'Modern management education blending financial accounting, supply chain strategy, business analytics, and corporate leadership.',
      intake: '60 Seats • Analytics Wing',
    },
  ];
  const visibleProgrammes = [0, 1, 2].map(
    (i) => programmesList[(progOffset + i) % programmesList.length],
  );
  const [isSignUp, setIsSignUp] = useState(false);

  // Sign In state
  const [role, setRole] = useState('admin');
  const [identifier, setIdentifier] = useState('admin@edumint.edu');
  const [password, setPassword] = useState('admin123');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedFacultyEmail, setSelectedFacultyEmail] = useState(
    FACULTY_CLASS_TEACHERS[0].email,
  );

  // Create Account (Minimal Mobile / Student Sign-Up) state
  const [regId, setRegId] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPassword, setShowRegPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Refs for 60fps requestAnimationFrame liquid 3D sphere motion
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);

  useEffect(() => {
    if (!authModalOpen) return undefined;
    let frameId = 0;
    const startTime = performance.now();

    const animateBlobs = (now) => {
      const t = (now - startTime) * 0.0012;

      if (blob1Ref.current) {
        const x1 = Math.sin(t) * 24;
        const y1 = Math.cos(t * 0.9) * 22;
        blob1Ref.current.style.transform = `translate3d(${x1}px, ${y1}px, 0)`;
      }
      if (blob2Ref.current) {
        const x2 = Math.cos(t * 0.85) * 28;
        const y2 = Math.sin(t * 1.1) * 20;
        blob2Ref.current.style.transform = `translate3d(${x2}px, ${y2}px, 0)`;
      }
      if (blob3Ref.current) {
        const x3 = Math.sin(t * 1.2 + 1.5) * 18;
        const y3 = Math.cos(t * 0.75 + 0.8) * 26;
        blob3Ref.current.style.transform = `translate3d(${x3}px, ${y3}px, 0)`;
      }

      frameId = requestAnimationFrame(animateBlobs);
    };

    frameId = requestAnimationFrame(animateBlobs);
    return () => cancelAnimationFrame(frameId);
  }, [authModalOpen]);

  const openAuthModal = (signupMode) => {
    setError('');
    setIsSignUp(signupMode);
    setAuthModalOpen(true);
  };

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setError('');
    if (nextRole === 'admin') {
      setIdentifier('admin@edumint.edu');
      setPassword('admin123');
    } else {
      setIdentifier(sampleStudent?.email || 'karthik.subramanian@edumint.edu');
      setPassword('student123');
    }
  };

  const performLogin = async (loginRole, loginId, loginPass) => {
    setError('');
    setIsLoading(true);
    try {
      const userSession = await loginUser({
        role: loginRole,
        identifier: loginId,
        password: loginPass,
      });
      onLoginSuccess(userSession);
    } catch (err) {
      setError(err?.message || 'Unable to sign in. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignInSubmit = async (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password) {
      setError('Please enter both your Email / ID and password.');
      return;
    }
    await performLogin(role, identifier.trim(), password);
  };

  const handleCreateAccountSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!regId.trim() || !regEmail.trim() || !regPassword) {
      setError('Please enter Register Number, Email ID, and Password.');
      return;
    }

    if (regPassword.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    setIsLoading(true);
    try {
      const userSession = await signupStudent({
        studentId: regId.trim().toUpperCase(),
        email: regEmail.trim(),
        password: regPassword,
      });
      onLoginSuccess(userSession);
    } catch (err) {
      setError(err?.message || 'Unable to create student account.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="campus-portal-shell">
      {/* Engineering College Top Utility Bar (Reference Layout) */}
      <div className="du-utility-bar">
        <div className="du-utility-brand">
          <DynamicUniversityLogo size={56} />
          <div>
            <div className="du-brand-title">DYNAMIC UNIVERSITY</div>
            <div className="du-brand-sub">Autonomous Institution &bull; Guindy, Chennai, Tamil Nadu</div>
          </div>
        </div>

        <div className="du-utility-meta">
          <span className="du-tnea-badge">TNEA Code: 24242</span>
          <span className="du-helpline">+91 44 2235 8400</span>
          <button
            type="button"
            className="du-auth-btn"
            onClick={() => openAuthModal(false)}
          >
            <LogIn size={14} />
            <span>LOGIN</span>
          </button>
          <button
            type="button"
            className="du-auth-btn du-auth-btn-primary"
            onClick={() => openAuthModal(true)}
          >
            <UserPlus size={14} />
            <span>SIGN-UP</span>
          </button>
        </div>
      </div>

      {/* Deep Navy Navigation Bar */}
      <nav className="du-main-nav" aria-label="University Navigation">
        <div className="du-main-nav-inner">
          {[
            { label: 'About', tab: 'about' },
            { label: 'Programmes', scrollTo: 'du-programmes' },
            { label: 'Facilities', tab: 'facilities' },
            { label: 'NAAC & NIRF', tab: 'about' },
            { label: 'Placement', tab: 'facilities' },
            { label: 'Location', tab: 'location' },
          ].map((nav) => (
            <button
              key={nav.label}
              type="button"
              className="du-nav-link"
              onClick={() => {
                if (nav.tab) setInfoTab(nav.tab);
                const el = document.getElementById(nav.scrollTo || 'du-info-section');
                el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {nav.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Architectural Engineering Hero Banner */}
      <header className="du-hero">
        <div className="du-hero-overlay" aria-hidden="true" />
        <div className="du-hero-content">
          <p className="du-hero-kicker">WELCOME TO</p>
          <h1 className="du-hero-title">DYNAMIC UNIVERSITY</h1>
          <p className="du-hero-subtitle">
            Excellence in Engineering, Technology &amp; Management &bull; Guindy, Chennai, Tamil Nadu 600032
          </p>
          <div className="campus-hero-ctas">
            <button
              type="button"
              className="btn-mint-primary btn-shimmer"
              style={{ flex: '0 0 auto' }}
              onClick={() => openAuthModal(false)}
            >
              <LogIn size={16} />
              <span>Student / Faculty Login</span>
            </button>
            <button
              type="button"
              className="orio-ghost-btn"
              style={{ marginTop: 0 }}
              onClick={() => openAuthModal(true)}
            >
              New Student Sign-Up
            </button>
          </div>
        </div>
      </header>

      {/* Programmes Showcase Carousel (Reference Image 1) */}
      <section id="du-programmes" className="du-programmes-section">
        <div className="du-section-head">
          <h2>Programmes</h2>
          <p>
            Dynamic University offers 6 Undergraduate (B.E. / B.Tech / BBA) and Postgraduate programmes
            with specialized research labs and industry-integrated curriculum in Tamil Nadu.
          </p>
        </div>

        <div className="du-carousel-row">
          <button
            type="button"
            className="du-carousel-arrow"
            onClick={() =>
              setProgOffset((prev) => (prev - 1 + programmesList.length) % programmesList.length)
            }
            aria-label="Previous programmes"
          >
            &lsaquo;
          </button>

          <div className="du-prog-grid">
            {visibleProgrammes.map((prog) => (
              <article key={prog.short} className="du-prog-card">
                <div className="du-prog-banner">
                  <span className="du-prog-code">{prog.short}</span>
                  <span className="du-prog-intake">{prog.intake}</span>
                </div>
                <div className="du-prog-body">
                  <h3>{prog.title}</h3>
                  <p>{prog.summary}</p>
                  <button
                    type="button"
                    className="du-know-more"
                    onClick={() => setSelectedProgramme(prog)}
                  >
                    Know More...
                  </button>
                </div>
              </article>
            ))}
          </div>

          <button
            type="button"
            className="du-carousel-arrow"
            onClick={() => setProgOffset((prev) => (prev + 1) % programmesList.length)}
            aria-label="Next programmes"
          >
            &rsaquo;
          </button>
        </div>

        {selectedProgramme && (
          <div className="du-prog-detail-banner">
            <div>
              <strong>{selectedProgramme.title}</strong> ({selectedProgramme.intake}) —{' '}
              {selectedProgramme.summary}
            </div>
            <button
              type="button"
              className="btn-soft-pill btn-sm"
              onClick={() => setSelectedProgramme(null)}
            >
              Close
            </button>
          </div>
        )}
      </section>

      {/* Deep Navy Institutional Stats Grid (Reference Image 1 Bottom) */}
      <section className="du-stats-band" aria-label="University Highlights">
        <div className="du-stats-grid">
          <div className="du-stat-cell">
            <strong>42</strong>
            <span>Years of Academic Excellence</span>
          </div>
          <div className="du-stat-cell">
            <strong>216</strong>
            <span>Faculty with PhD &amp; Research</span>
          </div>
          <div className="du-stat-cell">
            <strong>165</strong>
            <span>Specialized Engineering Labs</span>
          </div>
          <div className="du-stat-cell">
            <strong>6</strong>
            <span>Core UG &amp; PG Departments</span>
          </div>
          <div className="du-stat-cell">
            <strong>1300+</strong>
            <span>Annual Scholarship Awards</span>
          </div>
        </div>
      </section>

      {/* Crisp White Info Card (About Us. | Facilities. | Location.) */}
      <main id="du-info-section" className="campus-overlap-container" style={{ marginTop: 28 }}>
        <div className="campus-info-card">
          <div className="campus-tabs-bar" role="tablist" aria-label="College Information">
            {[
              { id: 'about', label: 'About Us.' },
              { id: 'facilities', label: 'Facilities.' },
              { id: 'location', label: 'Location.' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={infoTab === tab.id}
                className={`campus-tab-btn ${
                  infoTab === tab.id ? 'is-active' : ''
                }`}
                onClick={() => setInfoTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="campus-tab-body" key={infoTab}>
            {infoTab === 'about' && (
              <div className="campus-tab-grid">
                <div>
                  <h2 className="campus-section-heading">
                    Empowering Next-Generation Engineers &amp; Scholars
                  </h2>
                  <p className="campus-section-copy">
                    Developed as an Academic ERP &amp; Student Management Portal for{' '}
                    <strong>Dynamic University</strong>, Tamil Nadu, connecting
                    administrators, faculty, and students in one unified cloud workspace backed by{' '}
                    <strong>TiDB Cloud</strong>.
                  </p>
                  <div className="campus-pill-row">
                    <span className="mint-tag">
                      <Database size={12} /> TiDB Cloud MySQL
                    </span>
                    <span className="mint-tag">
                      <ShieldCheck size={12} /> Role-Based Portals
                    </span>
                    <span className="mint-tag">
                      <Award size={12} /> Digital Marksheets &amp; IDs
                    </span>
                  </div>
                </div>

                <div className="campus-quick-stats">
                  <div className="campus-stat-box">
                    <strong>13+</strong>
                    <span>Integrated ERP Modules</span>
                  </div>
                  <div className="campus-stat-box">
                    <strong>6</strong>
                    <span>Engineering &amp; Tech Depts</span>
                  </div>
                  <div className="campus-stat-box">
                    <strong>100%</strong>
                    <span>Cloud-Synced Records</span>
                  </div>
                </div>
              </div>
            )}

            {infoTab === 'facilities' && (
              <div className="campus-facilities-grid">
                <div className="campus-facility-card">
                  <span className="kpi-icon-box" aria-hidden="true">
                    <Cpu size={20} />
                  </span>
                  <h3>Cloud &amp; AI Research Labs</h3>
                  <p>
                    High-speed workstations, distributed database sandboxes, and modern software engineering studios.
                  </p>
                </div>
                <div className="campus-facility-card">
                  <span className="kpi-icon-box" aria-hidden="true">
                    <BookOpen size={20} />
                  </span>
                  <h3>Digital Academic Portal</h3>
                  <p>
                    Instant access to department timetables, internal/semester marksheets, assignments, and study tools.
                  </p>
                </div>
                <div className="campus-facility-card">
                  <span className="kpi-icon-box" aria-hidden="true">
                    <Award size={20} />
                  </span>
                  <h3>Smart ID Cards &amp; Fee Receipts</h3>
                  <p>
                    Barcode-enabled printable student ID cards and downloadable fee payment receipts in one click.
                  </p>
                </div>
              </div>
            )}

            {infoTab === 'location' && (
              <div className="campus-tab-grid">
                <table className="info-kv-table">
                  <tbody>
                    <tr>
                      <td className="info-kv-label">Campus Address</td>
                      <td className="info-kv-value">
                        Dynamic University Campus, Guindy Institutional Area, Chennai, Tamil Nadu 600032
                      </td>
                    </tr>
                    <tr>
                      <td className="info-kv-label">Official Email</td>
                      <td className="info-kv-value">info@dynamicuniversity.edu.in</td>
                    </tr>
                    <tr>
                      <td className="info-kv-label">Helpline</td>
                      <td className="info-kv-value">+91 44 2235 8400</td>
                    </tr>
                    <tr>
                      <td className="info-kv-label">Office Hours</td>
                      <td className="info-kv-value">
                        Monday – Saturday, 09:00 AM – 05:30 PM
                      </td>
                    </tr>
                  </tbody>
                </table>

                <div className="campus-location-card">
                  <MapPin size={26} className="mint-icon" />
                  <div>
                    <strong>Main Academic Campus</strong>
                    <p className="summary-desc" style={{ margin: '4px 0 0' }}>
                      Easily accessible via Metro &amp; Innovation Transit Hub.
                    </p>
                  </div>
                  <div className="meta-label" style={{ display: 'flex', gap: 10 }}>
                    <span>
                      <Clock size={12} /> Open Today
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Orio Sliding Liquid Blue Login / Sign-Up Modal */}
      {authModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Portal Authentication"
          onClick={() => setAuthModalOpen(false)}
        >
          <div
            className={`orio-card ${isSignUp ? 'is-signup-active' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="icon-circle-btn orio-close-btn"
              onClick={() => setAuthModalOpen(false)}
              aria-label="Close login modal"
            >
              <X size={16} />
            </button>

            {/* Left Form Container: Sign In */}
            <div className="orio-form-pane orio-signin-pane">
              <div className="orio-brand-mini">
                <DynamicUniversityLogo size={44} />
                <span className="orio-brand-text">Dynamic University</span>
              </div>

              <h2 className="orio-form-title">Sign in</h2>

              <div className="role-switcher" role="tablist" aria-label="Select Login Role">
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === 'admin'}
                  className={`role-tab ${role === 'admin' ? 'is-active' : ''}`}
                  onClick={() => handleRoleSwitch('admin')}
                >
                  <ShieldCheck size={15} />
                  <span>Admin</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === 'student'}
                  className={`role-tab ${role === 'student' ? 'is-active' : ''}`}
                  onClick={() => handleRoleSwitch('student')}
                >
                  <UserCheck size={15} />
                  <span>Student</span>
                </button>
              </div>

              <form onSubmit={handleSignInSubmit} className="student-form" noValidate>
                <div className="form-field">
                  <label htmlFor="loginIdentifier">
                    {role === 'admin' ? 'Admin Email' : 'Student Email or ID'}
                  </label>
                  <div className="input-with-icon">
                    <Mail size={15} className="input-leading-icon" aria-hidden="true" />
                    <input
                      id="loginIdentifier"
                      type="text"
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={
                        role === 'admin'
                          ? 'admin@edumint.edu'
                          : 'emily.carter@edumint.edu or STU-2026-001'
                      }
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="loginPassword">Password</label>
                  <div className="input-with-icon">
                    <Lock size={15} className="input-leading-icon" aria-hidden="true" />
                    <input
                      id="loginPassword"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {!isSignUp && error && (
                  <div className="error-text" role="alert">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-mint-primary btn-shimmer"
                  disabled={isLoading}
                >
                  <span>{isLoading ? 'Signing in...' : 'Sign in'}</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  className="btn-soft-pill"
                  disabled={isLoading}
                  onClick={() =>
                    performLogin(
                      role,
                      role === 'admin'
                        ? 'admin@edumint.edu'
                        : sampleStudent?.email || 'karthik.subramanian1@edumint.edu',
                      role === 'admin' ? 'admin123' : 'student123',
                    )
                  }
                >
                  <KeyRound size={15} />
                  <span>
                    {role === 'admin'
                      ? 'Sign in with Demo Admin'
                      : 'Sign in with Demo Student'}
                  </span>
                </button>

                {role === 'admin' && (
                  <div className="form-field" style={{ marginTop: 6 }}>
                    <label htmlFor="facultyQuickSelect">Or Quick Login as Class Teacher (7 Depts)</label>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <select
                        id="facultyQuickSelect"
                        value={selectedFacultyEmail}
                        onChange={(e) => setSelectedFacultyEmail(e.target.value)}
                      >
                        {FACULTY_CLASS_TEACHERS.map((fac) => (
                          <option key={fac.id} value={fac.email}>
                            {fac.name} ({fac.department})
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        className="btn-soft-pill"
                        style={{ flex: '0 0 auto', whiteSpace: 'nowrap' }}
                        disabled={isLoading}
                        onClick={() =>
                          performLogin('admin', selectedFacultyEmail, 'faculty123')
                        }
                      >
                        Go
                      </button>
                    </div>
                  </div>
                )}
              </form>

              <p className="orio-mobile-switch">
                New student?{' '}
                <button
                  type="button"
                  className="clear-filters-link"
                  onClick={() => {
                    setError('');
                    setIsSignUp(true);
                  }}
                >
                  Create account
                </button>
              </p>
            </div>

            {/* Right Form Container: Create Account */}
            <div className="orio-form-pane orio-signup-pane">
              <div className="orio-brand-mini">
                <DynamicUniversityLogo size={44} />
                <span className="orio-brand-text">Dynamic University</span>
              </div>

              <h2 className="orio-form-title">Student Sign-Up</h2>
              <p className="orio-form-subtitle">
                Enter your Register Number, Email ID &amp; Password — complete your full profile inside.
              </p>

              <form onSubmit={handleCreateAccountSubmit} className="student-form" noValidate>
                <div className="form-field">
                  <label htmlFor="regId">Register Number</label>
                  <div className="input-with-icon">
                    <User size={15} className="input-leading-icon" aria-hidden="true" />
                    <input
                      id="regId"
                      type="text"
                      placeholder="STU-2026-016 or 211724001016"
                      value={regId}
                      onChange={(e) => setRegId(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="regEmail">Email ID</label>
                  <div className="input-with-icon">
                    <Mail size={15} className="input-leading-icon" aria-hidden="true" />
                    <input
                      id="regEmail"
                      type="email"
                      placeholder="student@edumint.edu"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                    />
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="regPassword">Password</label>
                  <div className="input-with-icon">
                    <Lock size={15} className="input-leading-icon" aria-hidden="true" />
                    <input
                      id="regPassword"
                      type={showRegPassword ? 'text' : 'password'}
                      placeholder="Minimum 6 characters"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                    />
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowRegPassword((prev) => !prev)}
                      aria-label={showRegPassword ? 'Hide password' : 'Show password'}
                    >
                      {showRegPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  </div>
                </div>

                {isSignUp && error && (
                  <div className="error-text" role="alert">
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  className="btn-mint-primary btn-shimmer"
                  disabled={isLoading}
                >
                  <span>{isLoading ? 'Creating...' : 'Create account'}</span>
                  <ArrowRight size={15} />
                </button>
              </form>

              <p className="orio-mobile-switch">
                Already registered?{' '}
                <button
                  type="button"
                  className="clear-filters-link"
                  onClick={() => {
                    setError('');
                    setIsSignUp(false);
                  }}
                >
                  Sign in
                </button>
              </p>
            </div>

            {/* Sliding Liquid Blue Overlay Panel */}
            <div className="orio-overlay-container">
              <div className="orio-liquid-blob orio-blob-1" ref={blob1Ref} />
              <div className="orio-liquid-blob orio-blob-2" ref={blob2Ref} />
              <div className="orio-liquid-blob orio-blob-3" ref={blob3Ref} />

              <div className="orio-overlay-content">
                {isSignUp ? (
                  <div className="orio-overlay-copy" key="welcome-back">
                    <span className="hero-badge-pill">Dynamic University Portal</span>
                    <h2 className="orio-overlay-heading">WELCOME BACK</h2>
                    <p className="orio-overlay-desc">
                      Already have an Admin or Student account? Sign in to access your timetable, marksheets, and live dashboard.
                    </p>
                    <button
                      type="button"
                      className="orio-ghost-btn"
                      onClick={() => {
                        setError('');
                        setIsSignUp(false);
                      }}
                    >
                      Sign in
                    </button>
                  </div>
                ) : (
                  <div className="orio-overlay-copy" key="hello-friend">
                    <span className="hero-badge-pill">TNEA Code: 24242 &bull; Chennai</span>
                    <h2 className="orio-overlay-heading">HELLO, SCHOLAR</h2>
                    <p className="orio-overlay-desc">
                      New student at Dynamic University? Create your account in seconds with your Register Number and Email ID.
                    </p>
                    <button
                      type="button"
                      className="orio-ghost-btn"
                      onClick={() => {
                        setError('');
                        setIsSignUp(true);
                      }}
                    >
                      Create account
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
