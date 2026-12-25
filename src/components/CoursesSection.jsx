import { useMemo, useState } from 'react';
import { BookMarked, Download, Layers, Plus, Trash2 } from 'lucide-react';
import { DEPARTMENTS } from '../data/initialStudents';
import { downloadCsvFile } from '../utils/exportUtils';

const SEMESTERS = [
  'Semester 1',
  'Semester 2',
  'Semester 3',
  'Semester 4',
  'Semester 5',
  'Semester 6',
  'Semester 7',
  'Semester 8',
];

/**
 * Course & Subjects Table module (Screenshot 4 style + downloadable CSV).
 */
export default function CoursesSection({
  courses,
  facultyList,
  onAddCourse,
  onDeleteCourse,
  isAdmin,
  studentDepartment,
}) {
  const [deptFilter, setDeptFilter] = useState('All');
  const [semFilter, setSemFilter] = useState('Semester 1');
  const [viewMode, setViewMode] = useState('subjects');

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [semester, setSemester] = useState('Semester 5');
  const [subjectName, setSubjectName] = useState('');
  const [subjectType, setSubjectType] = useState('core');
  const [theoryMarks, setTheoryMarks] = useState('80');
  const [practicalMarks, setPracticalMarks] = useState('20');
  const [facultyName, setFacultyName] = useState(
    facultyList[0]?.name || 'Dr. Eleanor Vance',
  );
  const [credits, setCredits] = useState('4');

  const visibleCourses = useMemo(
    () =>
      courses.filter((c) => {
        if (studentDepartment) {
          const matchDept = c.department === studentDepartment;
          const matchSem = semFilter === 'All' || c.semester === semFilter;
          return matchDept && matchSem;
        }
        const matchDept = deptFilter === 'All' || c.department === deptFilter;
        const matchSem = semFilter === 'All' || c.semester === semFilter;
        return matchDept && matchSem;
      }),
    [courses, studentDepartment, deptFilter, semFilter],
  );

  const subjectRows = useMemo(() => {
    const rows = [];
    for (const course of visibleCourses) {
      const semNum = course.semester.replace(/\D/g, '') || '1';
      course.subjects.forEach((sub, idx) => {
        const theory = sub.theoryMarks ?? (idx % 2 === 0 ? 100 : 80);
        const practical = sub.practicalMarks ?? (theory === 100 ? 0 : 20);
        rows.push({
          key: `${course.id}-${idx}`,
          subjectCode: sub.code || `${course.code}-${idx + 1}`,
          subjectName: sub.name,
          semester: semNum,
          subjectType: sub.type || (idx < 2 ? 'core' : 'optional'),
          theoryMarks: theory,
          practicalMarks: practical,
          faculty: sub.faculty,
          department: course.department,
        });
      });
    }
    return rows;
  }, [visibleCourses]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!code.trim() || !name.trim() || !subjectName.trim()) return;
    onAddCourse({
      id: `crs-${Date.now()}`,
      code: code.trim().toUpperCase(),
      name: name.trim(),
      department,
      semester,
      subjects: [
        {
          code: code.trim().toUpperCase(),
          name: subjectName.trim(),
          type: subjectType,
          theoryMarks: Number(theoryMarks) || 80,
          practicalMarks: Number(practicalMarks) || 20,
          faculty: facultyName,
          credits: Number(credits) || 3,
        },
      ],
    });
    setCode('');
    setName('');
    setSubjectName('');
  };

  const handleDownloadSubjects = () => {
    downloadCsvFile(
      'subjects_catalog.csv',
      [
        'Subject Code',
        'Subject Name',
        'Sem/Year',
        'Subject Type',
        'Theory Marks',
        'Practical Marks',
        'Faculty',
        'Department',
      ],
      subjectRows.map((r) => [
        r.subjectCode,
        r.subjectName,
        r.semester,
        r.subjectType,
        r.theoryMarks,
        r.practicalMarks,
        r.faculty,
        r.department,
      ]),
    );
  };

  return (
    <section className="overview-container" aria-label="Course & Subject Management">
      <div className="glass-card search-bar-card">
        <div className="search-bottom-row">
          <div className="status-pills">
            <button
              type="button"
              className={`status-filter-pill ${
                viewMode === 'subjects' ? 'is-selected' : ''
              }`}
              onClick={() => setViewMode('subjects')}
            >
              Subjects Table
            </button>
            <button
              type="button"
              className={`status-filter-pill ${
                viewMode === 'courses' ? 'is-selected' : ''
              }`}
              onClick={() => setViewMode('courses')}
            >
              Course Cards
            </button>
          </div>

          <div className="card-actions">
            {studentDepartment ? (
              <span className="status-badge badge-active">
                {studentDepartment} &bull; 6 Courses / Semester
              </span>
            ) : (
              <select
                className="filter-select"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                aria-label="Select Course / Department"
              >
                <option value="All">All Courses / Departments</option>
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            )}

            <select
              className="filter-select"
              value={semFilter}
              onChange={(e) => setSemFilter(e.target.value)}
              aria-label="Select Semester"
            >
              <option value="All">All Semesters</option>
              {SEMESTERS.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <button
              type="button"
              className="btn-card-pill"
              onClick={handleDownloadSubjects}
              disabled={subjectRows.length === 0}
            >
              <Download size={13} />
              <span>Download CSV</span>
            </button>
          </div>
        </div>
      </div>

      <div className={isAdmin ? 'dashboard-grid' : 'overview-container'}>
        {isAdmin && (
          <div className="glass-card form-card">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Add New Subject &amp; Course</h2>
                <p className="card-subtitle">Allocate semester subjects and marks</p>
              </div>
              <span className="mode-badge mode-new">Admin</span>
            </div>

            <form onSubmit={handleSubmit} className="student-form">
              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="crsCode">Subject / Course Code *</label>
                  <input
                    id="crsCode"
                    type="text"
                    placeholder="CS405"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    required
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="crsSem">Semester</label>
                  <select
                    id="crsSem"
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                  >
                    {SEMESTERS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="crsName">Program / Course Name *</label>
                <input
                  id="crsName"
                  type="text"
                  placeholder="B.Sc. Computer Science"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-row-2">
                <div className="form-field">
                  <label htmlFor="crsDept">Department</label>
                  <select
                    id="crsDept"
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
                  <label htmlFor="crsType">Subject Type</label>
                  <select
                    id="crsType"
                    value={subjectType}
                    onChange={(e) => setSubjectType(e.target.value)}
                  >
                    <option value="core">core</option>
                    <option value="optional">optional</option>
                  </select>
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="crsSubj">Subject Name *</label>
                <input
                  id="crsSubj"
                  type="text"
                  placeholder="Deep Learning"
                  value={subjectName}
                  onChange={(e) => setSubjectName(e.target.value)}
                  required
                />
              </div>

              <div className="form-row-3">
                <div className="form-field">
                  <label htmlFor="crsTheory">Theory</label>
                  <input
                    id="crsTheory"
                    type="number"
                    min="0"
                    max="100"
                    value={theoryMarks}
                    onChange={(e) => setTheoryMarks(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="crsPrac">Practical</label>
                  <input
                    id="crsPrac"
                    type="number"
                    min="0"
                    max="100"
                    value={practicalMarks}
                    onChange={(e) => setPracticalMarks(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="crsCredits">Credits</label>
                  <input
                    id="crsCredits"
                    type="number"
                    min="1"
                    max="6"
                    value={credits}
                    onChange={(e) => setCredits(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="crsFaculty">Assigned Faculty</label>
                <select
                  id="crsFaculty"
                  value={facultyName}
                  onChange={(e) => setFacultyName(e.target.value)}
                >
                  {facultyList.map((f) => (
                    <option key={f.id} value={f.name}>
                      {f.name}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="btn-mint-primary">
                <Plus size={16} />
                <span>Add New Subject</span>
              </button>
            </form>
          </div>
        )}

        {viewMode === 'subjects' ? (
          <div className="glass-card overview-panel">
            <div className="card-section-header">
              <div>
                <h2 className="card-title">Subjects Catalog</h2>
                <p className="card-subtitle">
                  Showing {subjectRows.length} subject(s)
                </p>
              </div>
            </div>

            <div className="erp-table-wrap">
              <table className="erp-table">
                <thead>
                  <tr>
                    <th>Subject Code</th>
                    <th>Subject Name</th>
                    <th>Sem/Year</th>
                    <th>Subject Type</th>
                    <th>Theory Marks</th>
                    <th>Practical Marks</th>
                    <th>Faculty</th>
                  </tr>
                </thead>
                <tbody>
                  {subjectRows.map((row) => (
                    <tr key={row.key}>
                      <td>
                        <strong>{row.subjectCode}</strong>
                      </td>
                      <td>{row.subjectName}</td>
                      <td>{row.semester}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            row.subjectType === 'core'
                              ? 'badge-active'
                              : 'badge-graduated'
                          }`}
                        >
                          {row.subjectType}
                        </span>
                      </td>
                      <td>{row.theoryMarks}</td>
                      <td>{row.practicalMarks}</td>
                      <td>{row.faculty}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="students-card-grid">
            {visibleCourses.map((course) => (
              <article key={course.id} className="glass-card dept-card">
                <div className="student-card-header">
                  <div className="student-name-group">
                    <span className="kpi-icon-box" aria-hidden="true">
                      <BookMarked size={18} />
                    </span>
                    <div>
                      <h3 className="student-name">{course.name}</h3>
                      <span className="meta-label">
                        {course.code} &bull; {course.department}
                      </span>
                    </div>
                  </div>
                  <div className="card-actions">
                    <span className="status-badge badge-active">
                      {course.semester}
                    </span>
                    {isAdmin && (
                      <button
                        type="button"
                        className="btn-card-pill btn-card-delete"
                        onClick={() => onDeleteCourse(course.id)}
                        aria-label={`Delete ${course.name}`}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                </div>

                <div className="subject-allocation-list">
                  {course.subjects.map((sub, idx) => (
                    <div key={`${course.id}-${idx}`} className="subject-alloc-row">
                      <div>
                        <div className="leader-name">{sub.name}</div>
                        <div className="leader-dept">Faculty: {sub.faculty}</div>
                      </div>
                      <span className="mint-tag">
                        <Layers size={11} />
                        {sub.credits} Cr
                      </span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
