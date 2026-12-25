import { useMemo, useState } from 'react';
import { BookOpen, Mail, MapPin, Plus, Search, Trash2, UserCheck } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { getInitials } from '../utils/validation';

/**
 * Faculty Management module: profiles, subjects, and assigned classes.
 */
export default function FacultySection({ facultyList, onAddFaculty, onDeleteFaculty, isAdmin }) {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('All');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [subjectsText, setSubjectsText] = useState('');
  const [classesText, setClassesText] = useState('');
  const [office, setOffice] = useState('');

  const filteredFaculty = useMemo(() => {
    const q = search.trim().toLowerCase();
    return facultyList.filter((f) => {
      const matchDept = deptFilter === 'All' || f.department === deptFilter;
      const matchQ =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.facultyId.toLowerCase().includes(q) ||
        f.subjects.some((s) => s.toLowerCase().includes(q));
      return matchDept && matchQ;
    });
  }, [facultyList, search, deptFilter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    onAddFaculty({
      id: `fac-${Date.now()}`,
      facultyId: `FAC-${Math.floor(100 + Math.random() * 900)}`,
      name: name.trim(),
      email: email.trim(),
      department,
      subjects: subjectsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      assignedClasses: classesText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      office: office.trim() || 'Main Faculty Wing',
    });
    setName('');
    setEmail('');
    setSubjectsText('');
    setClassesText('');
    setOffice('');
  };

  return (
    <section className="overview-container" aria-label="Faculty Management">
      <div className="glass-card search-bar-card">
        <div className="search-top-row">
          <div className="search-input-wrap">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <input
              type="search"
              className="search-input"
              placeholder="Search faculty by name, ID, or subject..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="department-select-wrap">
            <select
              className="filter-select"
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
            >
              <option value="All">All Departments</option>
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Add Faculty Profile</h2>
                <p className="card-subtitle">Assign subjects and classes to faculty</p>
              </div>
              <span className="mode-badge mode-new">Admin</span>
            </div>

            <form onSubmit={handleSubmit} className="student-form">
              <div className="form-field">
                <label htmlFor="facName">Full Name *</label>
                <input
                  id="facName"
                  type="text"
                  placeholder="Dr. Alan Turing"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-field">
                <label htmlFor="facEmail">Email *</label>
                <input
                  id="facEmail"
                  type="email"
                  placeholder="alan@edumint.edu"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="facDept">Department</label>
                  <select
                    id="facDept"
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
                  <label htmlFor="facOffice">Office Room</label>
                  <input
                    id="facOffice"
                    type="text"
                    placeholder="Block A - 210"
                    value={office}
                    onChange={(e) => setOffice(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="facSubjects">Subjects (comma separated)</label>
                <input
                  id="facSubjects"
                  type="text"
                  placeholder="Algorithms, Theory of Computation"
                  value={subjectsText}
                  onChange={(e) => setSubjectsText(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="facClasses">Assigned Classes (comma separated)</label>
                <input
                  id="facClasses"
                  type="text"
                  placeholder="CS - 2nd Year, CS - 3rd Year"
                  value={classesText}
                  onChange={(e) => setClassesText(e.target.value)}
                />
              </div>

              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Add Faculty</span>
              </button>
            </form>
          </div>
        )}

        <div className="students-card-grid">
          {filteredFaculty.map((fac) => (
            <article key={fac.id} className="glass-card student-card">
              <div className="student-card-header">
                <div className="student-name-group">
                  <h3 className="student-name">{fac.name}</h3>
                  <span className="status-badge badge-active">{fac.facultyId}</span>
                </div>
                {isAdmin && (
                  <button
                    type="button"
                    className="btn-card-pill btn-card-delete"
                    onClick={() => onDeleteFaculty(fac.id)}
                    aria-label={`Remove ${fac.name}`}
                  >
                    <Trash2 size={13} />
                  </button>
                )}
              </div>

              <div className="student-card-body">
                <div className="student-meta-stack">
                  <div className="student-meta-line student-id-line">
                    <UserCheck size={14} className="meta-icon" />
                    <span>{fac.department}</span>
                  </div>
                  <div className="student-meta-line">
                    <Mail size={14} className="meta-icon" />
                    <span className="truncate-text">{fac.email}</span>
                  </div>
                  <div className="student-meta-line">
                    <MapPin size={14} className="meta-icon" />
                    <span>{fac.office}</span>
                  </div>
                </div>
                <div className="student-emblem" aria-hidden="true">
                  <span>{getInitials(fac.name)}</span>
                </div>
              </div>

              <div className="tag-group">
                {fac.subjects.map((subj) => (
                  <span key={subj} className="mint-tag">
                    <BookOpen size={11} />
                    {subj}
                  </span>
                ))}
              </div>

              <div className="student-card-footer">
                <span className="meta-label">
                  Classes: <strong>{fac.assignedClasses.join(', ') || 'TBD'}</strong>
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
