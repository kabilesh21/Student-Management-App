import { INITIAL_STUDENTS } from './initialStudents';
import { INITIAL_STUDENT_PROFILES } from './studentProfilesData';

export const INITIAL_FACULTY = [
  {
    id: 'fac-1',
    facultyId: 'FAC-101',
    name: 'Dr. Senthil Kumar R',
    email: 'senthil.kumar@dynamicuniversity.edu.in',
    department: 'Computer Science',
    subjects: ['Data Structures & Algorithms', 'Operating Systems', 'Compiler Design'],
    assignedClasses: ['CS - 1st Year', 'CS - 2nd Year', 'CS - 3rd Year'],
    office: 'Block A - 204',
  },
  {
    id: 'fac-2',
    facultyId: 'FAC-102',
    name: 'Dr. Meenakshi Sundaram',
    email: 'meenakshi.s@dynamicuniversity.edu.in',
    department: 'Computer Science',
    subjects: ['Computer Networks', 'Software Engineering', 'Distributed Computing'],
    assignedClasses: ['CS - 2nd Year', 'CS - 3rd Year', 'CS - 4th Year'],
    office: 'Block A - 208',
  },
  {
    id: 'fac-3',
    facultyId: 'FAC-103',
    name: 'Prof. Anandhi Natarajan',
    email: 'anandhi.n@dynamicuniversity.edu.in',
    department: 'Data Science',
    subjects: ['Machine Learning', 'Statistical Modeling', 'Big Data Analytics'],
    assignedClasses: ['DS - 1st Year', 'DS - 3rd Year', 'DS - 4th Year'],
    office: 'Block B - 312',
  },
  {
    id: 'fac-4',
    facultyId: 'FAC-104',
    name: 'Dr. Karthikeyan P',
    email: 'karthikeyan.p@dynamicuniversity.edu.in',
    department: 'Data Science',
    subjects: ['Deep Learning', 'Natural Language Processing', 'Data Mining'],
    assignedClasses: ['DS - 2nd Year', 'DS - 3rd Year', 'DS - 4th Year'],
    office: 'Block B - 318',
  },
  {
    id: 'fac-5',
    facultyId: 'FAC-105',
    name: 'Dr. Priya Nair',
    email: 'priya.nair@dynamicuniversity.edu.in',
    department: 'Information Technology',
    subjects: ['Database Management Systems', 'Cloud Architecture', 'Web Engineering'],
    assignedClasses: ['IT - 2nd Year', 'IT - 3rd Year', 'IT - 4th Year'],
    office: 'IT Park - 118',
  },
  {
    id: 'fac-6',
    facultyId: 'FAC-106',
    name: 'Prof. Arulmozhi Selvan',
    email: 'arulmozhi.s@dynamicuniversity.edu.in',
    department: 'Information Technology',
    subjects: ['Information Security', 'Mobile App Development', 'DevOps & Containers'],
    assignedClasses: ['IT - 1st Year', 'IT - 2nd Year', 'IT - 3rd Year'],
    office: 'IT Park - 122',
  },
  {
    id: 'fac-7',
    facultyId: 'FAC-107',
    name: 'Prof. Muthukumar V',
    email: 'muthukumar.v@dynamicuniversity.edu.in',
    department: 'Electrical Engineering',
    subjects: ['Digital Circuits', 'Embedded Systems', 'Power Electronics'],
    assignedClasses: ['EE - 2nd Year', 'EE - 3rd Year', 'EE - 4th Year'],
    office: 'Block C - 105',
  },
  {
    id: 'fac-8',
    facultyId: 'FAC-108',
    name: 'Dr.Revathi Venkataraman',
    email: 'revathi.v@dynamicuniversity.edu.in',
    department: 'Electrical Engineering',
    subjects: ['Control Systems', 'Electrical Machines', 'Smart Grids'],
    assignedClasses: ['EE - 1st Year', 'EE - 3rd Year'],
    office: 'Block C - 112',
  },
  {
    id: 'fac-9',
    facultyId: 'FAC-109',
    name: 'Dr. Kavitha Balasubramanian',
    email: 'kavitha.b@dynamicuniversity.edu.in',
    department: 'Business Administration',
    subjects: ['Financial Accounting', 'Operations Strategy', 'Business Analytics'],
    assignedClasses: ['BBA - 2nd Year', 'BBA - 3rd Year'],
    office: 'Block D - 209',
  },
  {
    id: 'fac-10',
    facultyId: 'FAC-110',
    name: 'Prof. Vignesh Rajendran',
    email: 'vignesh.r@dynamicuniversity.edu.in',
    department: 'Business Administration',
    subjects: ['Marketing Management', 'Human Resource Management', 'Corporate Law'],
    assignedClasses: ['BBA - 1st Year', 'BBA - 4th Year'],
    office: 'Block D - 214',
  },
  {
    id: 'fac-11',
    facultyId: 'FAC-111',
    name: 'Prof. Raghavan T',
    email: 'raghavan.t@dynamicuniversity.edu.in',
    department: 'Mechanical Engineering',
    subjects: ['Engineering Mechanics', 'Thermodynamics', 'CAD/CAM Systems'],
    assignedClasses: ['ME - 2nd Year', 'ME - 3rd Year'],
    office: 'Block E - 102',
  },
  {
    id: 'fac-12',
    facultyId: 'FAC-112',
    name: 'Dr. Balasubramanian K',
    email: 'bala.k@dynamicuniversity.edu.in',
    department: 'Mechanical Engineering',
    subjects: ['Fluid Mechanics', 'Manufacturing Tech', 'Finite Element Analysis'],
    assignedClasses: ['ME - 1st Year', 'ME - 4th Year'],
    office: 'Block E - 108',
  },
];

// Semester-varied 6 Mandatory Courses per Department with Varied Faculties
const DEPT_COURSE_TEMPLATES = [
  {
    codePrefix: 'CS',
    degree: 'B.E. Computer Science & Engineering',
    department: 'Computer Science',
    faculties: ['Dr. Senthil Kumar R', 'Dr. Meenakshi Sundaram', 'Dr. Priya Nair'],
    semesters: {
      'Semester 1': ['Problem Solving & Python', 'Engineering Mathematics I', 'Digital Logic Design', 'Discrete Structures', 'Engineering Physics', 'Python Programming Lab'],
      'Semester 3': ['Data Structures & Algorithms', 'Object Oriented Programming', 'Computer Organization', 'Discrete Mathematics', 'Digital Principles', 'Data Structures Lab'],
      'Semester 5': ['Operating Systems', 'Database Management Systems', 'Computer Networks', 'Compiler Design', 'Software Engineering', 'OS & DBMS Integrated Lab'],
      'Semester 7': ['Distributed Cloud Systems', 'Cryptography & Network Security', 'Artificial Intelligence', 'Big Data Engineering', 'DevOps & Microservices', 'Capstone Project Phase I'],
    },
  },
  {
    codePrefix: 'DS',
    degree: 'B.Tech Artificial Intelligence & Data Science',
    department: 'Data Science',
    faculties: ['Prof. Anandhi Natarajan', 'Dr. Karthikeyan P', 'Dr. Priya Nair'],
    semesters: {
      'Semester 1': ['Foundations of Data Science', 'Linear Algebra & Calculus', 'Python for Analytics', 'Probability & Statistics', 'Communication Skills', 'Data Wrangling Lab'],
      'Semester 3': ['Statistical Modeling', 'Data Structures for AI', 'Database Systems & SQL', 'Exploratory Data Analysis', 'Optimization Techniques', 'R & Python Analytics Lab'],
      'Semester 5': ['Machine Learning Foundations', 'Big Data Analytics & Spark', 'Deep Learning & Neural Nets', 'Data Visualization & BI', 'Natural Language Processing', 'ML & Deep Learning Lab'],
      'Semester 7': ['Generative AI & LLMs', 'Reinforcement Learning', 'MLOps & Model Deployment', 'Computer Vision', 'AI Ethics & Governance', 'AI Research Project'],
    },
  },
  {
    codePrefix: 'IT',
    degree: 'B.Tech Information Technology',
    department: 'Information Technology',
    faculties: ['Dr. Priya Nair', 'Prof. Arulmozhi Selvan', 'Dr. Meenakshi Sundaram'],
    semesters: {
      'Semester 2': ['C & Data Structures', 'Web Fundamentals (HTML/CSS/JS)', 'Digital Computer Principles', 'Engineering Mathematics II', 'Environmental Science', 'Web & C Programming Lab'],
      'Semester 4': ['Cloud Architecture & DevOps', 'Full-Stack Web Engineering', 'Database Systems & TiDB Cloud', 'Information & Network Security', 'Object Oriented Analysis & Design', 'Mobile Application Development'],
      'Semester 6': ['Distributed Web Services', 'Cyber Forensics & Ethical Hacking', 'Enterprise Java & Spring', 'Software Testing & QA', 'UI/UX Design Systems', 'Cloud & Full-Stack Lab'],
      'Semester 8': ['Edge Computing & IoT', 'Blockchain Technologies', 'Site Reliability Engineering', 'IT Service Management', 'Tech Entrepreneurship', 'Major Industry Project'],
    },
  },
  {
    codePrefix: 'EE',
    degree: 'B.E. Electrical & Electronics Engineering',
    department: 'Electrical Engineering',
    faculties: ['Prof. Muthukumar V', 'Dr. Revathi Venkataraman', 'Prof. Arulmozhi Selvan'],
    semesters: {
      'Semester 1': ['Basic Electrical Engineering', 'Circuit Theory', 'Engineering Mathematics I', 'Applied Physics', 'Engineering Graphics', 'Circuits & Simulation Lab'],
      'Semester 3': ['Electromagnetic Fields', 'Electronic Devices & Circuits', 'Electrical Machines I', 'Signals & Systems', 'Measurements & Instrumentation', 'Analog Electronics Lab'],
      'Semester 5': ['Digital Logic & Circuits', 'Embedded Systems & Microcontrollers', 'Power Electronics & Drives', 'Control Systems Engineering', 'Electrical Machines II', 'Renewable Energy & Smart Grids'],
      'Semester 7': ['High Voltage Engineering', 'Power System Protection', 'Electric Vehicle Powertrains', 'Industrial Automation & PLC', 'Energy Auditing', 'EEE Capstone Project'],
    },
  },
  {
    codePrefix: 'ME',
    degree: 'B.E. Mechanical Engineering',
    department: 'Mechanical Engineering',
    faculties: ['Prof. Raghavan T', 'Dr. Balasubramanian K', 'Prof. Muthukumar V'],
    semesters: {
      'Semester 1': ['Engineering Mechanics', 'Engineering Graphics & CAD', 'Materials Science', 'Applied Chemistry', 'Calculus & Matrices', 'Workshop & Machining Practice'],
      'Semester 3': ['Strength of Materials', 'Fluid Mechanics & Machinery', 'Manufacturing Technology I', 'Engineering Metallurgy', 'Kinematics of Machinery', 'Fluid & Metrology Lab'],
      'Semester 5': ['Engineering Thermodynamics', 'CAD / CAM & Solid Modeling', 'Dynamics of Machinery', 'Manufacturing Technology II', 'Heat & Mass Transfer', 'Finite Element Analysis'],
      'Semester 7': ['Robotics & Mechatronics', 'Automobile Engineering', 'Additive Manufacturing (3D)', 'Industrial Engineering & TQM', 'Computational Fluid Dynamics', 'Mechanical Design Project'],
    },
  },
  {
    codePrefix: 'BA',
    degree: 'BBA Business Administration',
    department: 'Business Administration',
    faculties: ['Dr. Kavitha Balasubramanian', 'Prof. Vignesh Rajendran', 'Prof. Anandhi Natarajan'],
    semesters: {
      'Semester 1': ['Principles of Management', 'Microeconomics', 'Business Accounting', 'Business Communication', 'Quantitative Techniques', 'Spreadsheet Modeling Lab'],
      'Semester 3': ['Cost & Management Accounting', 'Organizational Behavior', 'Business Statistics', 'Macroeconomics', 'Operations Research', 'ERP & Tally Practical'],
      'Semester 5': ['Financial Accounting & Reporting', 'Operations & Supply Chain Strategy', 'Business Analytics & Excel Modeling', 'Marketing Management & Digital Ads', 'Human Resource Management', 'Corporate Law & Business Ethics'],
      'Semester 7': ['Strategic Management', 'International Business', 'Investment & Portfolio Mgmt', 'Entrepreneurship & Startups', 'Consumer Behavior', 'Industry Internship Project'],
    },
  },
];

export const INITIAL_COURSES = DEPT_COURSE_TEMPLATES.flatMap((deptCfg) =>
  Object.entries(deptCfg.semesters).map(([semester, subjectNames]) => {
    const semNum = semester.replace(/\D/g, '');
    return {
      id: `crs-${deptCfg.codePrefix.toLowerCase()}-s${semNum}`,
      code: `${deptCfg.codePrefix}${semNum}00`,
      name: `${deptCfg.degree} (${semester})`,
      department: deptCfg.department,
      semester,
      subjects: subjectNames.map((subName, idx) => ({
        code: `${deptCfg.codePrefix}3${semNum}0${idx + 1}`,
        name: subName,
        type: 'mandatory',
        theoryMarks: idx === 5 ? 60 : idx % 2 === 0 ? 80 : 100,
        practicalMarks: idx === 5 ? 40 : idx % 2 === 0 ? 20 : 0,
        faculty: deptCfg.faculties[(idx + Number(semNum)) % deptCfg.faculties.length],
        credits: idx < 3 ? 4 : 3,
      })),
    };
  }),
);

const WEEK_DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

const PERIOD_SLOTS = [
  { period: 'Period 1', slot: '09:00 - 09:50 AM', isBreak: false },
  { period: 'Period 2', slot: '09:50 - 10:40 AM', isBreak: false },
  { period: 'Morning Break', slot: '10:40 - 10:55 AM', isBreak: true, label: 'Short Break (15 mins)' },
  { period: 'Period 3', slot: '10:55 - 11:45 AM', isBreak: false },
  { period: 'Period 4', slot: '11:45 - 12:35 PM', isBreak: false },
  { period: 'Lunch Break', slot: '12:35 - 01:25 PM', isBreak: true, label: 'Lunch Break (50 mins)' },
  { period: 'Period 5', slot: '01:25 - 02:15 PM', isBreak: false },
  { period: 'Period 6', slot: '02:15 - 03:05 PM', isBreak: false },
  { period: 'Period 7', slot: '03:05 - 03:55 PM', isBreak: false },
];

function buildDeptSchedule(dept, className, roomPrefix, courseSubjects, defaultFaculty) {
  const rows = [];
  WEEK_DAYS.forEach((day, dayIdx) => {
    let classCounter = 0;
    PERIOD_SLOTS.forEach((p, slotIdx) => {
      if (p.isBreak) {
        rows.push({
          id: `tt-${dept.slice(0, 2).toLowerCase()}-${dayIdx}-${slotIdx}`,
          day,
          period: p.period,
          slot: p.slot,
          isBreak: true,
          department: dept,
          className,
          subject: p.label,
          faculty: 'Break',
          room: 'Campus Grounds / Cafeteria',
        });
      } else {
        const sub = courseSubjects[(dayIdx + classCounter) % courseSubjects.length];
        classCounter += 1;
        rows.push({
          id: `tt-${dept.slice(0, 2).toLowerCase()}-${dayIdx}-${slotIdx}`,
          day,
          period: p.period,
          slot: p.slot,
          isBreak: false,
          department: dept,
          className,
          subject: classCounter === 7 ? `${sub.name} (Tutorial / Lab)` : sub.name,
          faculty: sub.faculty || defaultFaculty,
          room: `${roomPrefix}-${101 + ((dayIdx + classCounter) % 4)}`,
        });
      }
    });
  });
  return rows;
}

export const INITIAL_TIMETABLE = [
  ...buildDeptSchedule('Computer Science', 'CS - Regular', 'Block A', INITIAL_COURSES[2].subjects, 'Dr. Senthil Kumar R'),
  ...buildDeptSchedule('Data Science', 'DS - Regular', 'Block B', INITIAL_COURSES[6].subjects, 'Prof. Anandhi Natarajan'),
  ...buildDeptSchedule('Information Technology', 'IT - Regular', 'IT Park', INITIAL_COURSES[9].subjects, 'Dr. Priya Nair'),
  ...buildDeptSchedule('Electrical Engineering', 'EE - Regular', 'Block C', INITIAL_COURSES[14].subjects, 'Prof. Muthukumar V'),
  ...buildDeptSchedule('Mechanical Engineering', 'ME - Regular', 'Block E', INITIAL_COURSES[18].subjects, 'Prof. Raghavan T'),
  ...buildDeptSchedule('Business Administration', 'BBA - Regular', 'Block D', INITIAL_COURSES[22].subjects, 'Dr. Kavitha Balasubramanian'),
];

export const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'Binary Trees & Graph Traversal Lab',
    subject: 'Data Structures & Algorithms',
    department: 'Computer Science',
    deadline: '2026-12-30',
    faculty: 'Dr. Senthil Kumar R',
    description: 'Implement BFS, DFS, and Dijkstra shortest path with unit tests.',
    submissions: {
      'STU-2026-001': { status: 'Submitted', fileName: 'karthik_graphs.zip', submittedAt: '2026-12-22' },
    },
  },
  {
    id: 'asg-2',
    title: 'Regression & Classification Report',
    subject: 'Machine Learning Foundations',
    department: 'Data Science',
    deadline: '2027-01-04',
    faculty: 'Prof. Anandhi Natarajan',
    description: 'Compare logistic regression and random forest accuracy on UCI dataset.',
    submissions: {
      'STU-2026-002': { status: 'Graded', fileName: 'divya_ml_report.pdf', submittedAt: '2026-12-20' },
    },
  },
  {
    id: 'asg-3',
    title: 'TiDB Cloud Schema & REST API Design',
    subject: 'Cloud Architecture & DevOps',
    department: 'Information Technology',
    deadline: '2027-01-06',
    faculty: 'Dr. Priya Nair',
    description: 'Design normalized MySQL tables with REST endpoints and TLS config.',
    submissions: {
      'STU-2026-003': { status: 'Submitted', fileName: 'aravindh_tidb_api.zip', submittedAt: '2026-12-21' },
    },
  },
];

export const INITIAL_LEAVES = [
  {
    id: 'lv-1',
    studentId: 'STU-2026-011',
    studentName: 'Dinesh Babuloganathan',
    department: 'Mechanical Engineering',
    type: 'Medical Leave',
    fromDate: '2026-12-26',
    toDate: '2026-12-28',
    reason: 'Medical recovery and follow-up consultation in Hosur.',
    status: 'Pending',
  },
  {
    id: 'lv-2',
    studentId: 'STU-2026-001',
    studentName: 'Karthik Subramanian',
    department: 'Computer Science',
    type: 'Academic Event',
    fromDate: '2026-12-29',
    toDate: '2026-12-30',
    reason: 'Representing Dynamic University at Smart India Hackathon Nodal Centre.',
    status: 'Approved',
  },
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'ntf-1',
    category: 'Exam Alert',
    title: 'Dynamic University End-Semester Exam Timetable Released',
    message: 'Final theory examinations begin January 5, 2027. Download your A4 Hall Ticket in the portal.',
    date: '2026-12-24',
    read: false,
  },
  {
    id: 'ntf-2',
    category: 'Attendance Alert',
    title: 'Minimum 75% Attendance Requirement Reminder',
    message: 'Students below 75% attendance must meet their department advisor before December 30.',
    date: '2026-12-22',
    read: false,
  },
  {
    id: 'ntf-3',
    category: 'Announcement',
    title: 'Tamil Nadu Campus Placement & Internship Showcase',
    message: 'All pre-final and final-year students should update their GitHub and LeetCode IDs in their Profile.',
    date: '2026-12-20',
    read: true,
  },
];

export const INITIAL_MARKS_BY_STUDENT = Object.fromEntries(
  INITIAL_STUDENTS.map((s, idx) => {
    const cgpa = parseFloat(s.gpa) || 8.5;
    const internal = Math.min(40, Math.round(cgpa * 3.8));
    const semester = Math.min(60, Math.round(cgpa * 5.7));
    const deptCourse = INITIAL_COURSES.find((c) => c.department === s.department);
    const subject = deptCourse?.subjects[idx % deptCourse.subjects.length]?.name || `${s.department} Core`;
    return [s.studentId, { subject, internal, semester }];
  }),
);

// 3-Term Payments for All 15 Students based on Hostel / Bus / Home Stay
export const INITIAL_PAYMENTS = INITIAL_STUDENTS.flatMap((student, sIdx) => {
  const prof = INITIAL_STUDENT_PROFILES[student.studentId];
  const livingMode = prof?.living?.livingMode || 'Home with Family';
  const transportMode = prof?.living?.transportMode || 'Public Bus / MTC';

  let category = 'Home Stay';
  let termFee = 30000;
  let feeType = 'Tuition Fee (Home Stay)';

  if (livingMode === 'Hostel') {
    category = 'Hostel User';
    termFee = 48000;
    feeType = 'Tuition + Hostel & Mess Fee';
  } else if (transportMode === 'College Bus') {
    category = 'Bus User';
    termFee = 38500;
    feeType = 'Tuition + College Bus Fee';
  }

  return ['Term 1', 'Term 2', 'Term 3'].map((term, tIdx) => {
    const isPaid = tIdx === 0 || (tIdx === 1 && sIdx % 3 !== 0) || (tIdx === 2 && sIdx % 4 === 0);
    const paidAmount = isPaid ? termFee : tIdx === 1 ? Math.round(termFee * 0.5) : 0;
    const dueAmount = termFee - paidAmount;
    const monthNames = ['August', 'December', 'March'];

    return {
      id: `pay-${student.studentId}-${tIdx + 1}`,
      receiptNo: 1001 + sIdx * 3 + tIdx,
      receiptDate: `2026-0${8 + tIdx}-1${(sIdx % 8) + 1} 10:15:00`,
      receivedBy: 'Albert (Principal / Accounts)',
      studentId: student.studentId,
      studentName: student.fullName,
      programName: student.department,
      term,
      studentCategory: category,
      feeType: `${term} — ${feeType}`,
      year: tIdx === 2 ? '2027' : '2026',
      month: monthNames[tIdx],
      totalFee: termFee,
      previousPay: 0,
      paidAmount,
      dueAmount,
      status: dueAmount === 0 ? 'Paid' : 'Due',
    };
  });
});

export function loadStoredCollection(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {
    // Ignore malformed storage
  }
  return fallback;
}

export function saveStoredCollection(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore quota errors
  }
}
