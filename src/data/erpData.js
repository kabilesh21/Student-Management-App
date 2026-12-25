import { FACULTY_CLASS_TEACHERS, INITIAL_STUDENTS } from './initialStudents';
import { INITIAL_STUDENT_PROFILES } from './studentProfilesData';

export const INITIAL_FACULTY = FACULTY_CLASS_TEACHERS.map((f) => ({
  ...f,
  subjects: [`${f.department} Core`, `${f.department} Lab`],
  assignedClasses: [`${f.department} — All Semesters`],
}));

// All 8 Semesters × 7 Departments × 6 Unique Courses per Semester
const DEPT_8SEM_CURRICULUM = [
  {
    codePrefix: 'CS',
    degree: 'B.E. Computer Science & Engineering',
    department: 'Computer Science',
    faculty: 'Dr. Senthil Kumar R',
    semesters: {
      'Semester 1': ['Problem Solving with Python', 'Linear Algebra for Computing', 'Digital Logic Fundamentals', 'Computer Systems Architecture', 'Technical English for Engineers', 'Python Programming Lab'],
      'Semester 2': ['C Programming & Pointers', 'Discrete Mathematical Structures', 'Object Oriented Programming in C++', 'Computer Organization & Assembly', 'Engineering Physics for Computing', 'C & OOP Lab'],
      'Semester 3': ['Data Structures & Algorithms', 'Java Application Development', 'Operating System Principles', 'Theory of Computation', 'Digital Signal Processing', 'Algorithms & Java Lab'],
      'Semester 4': ['Database Management Systems', 'Design & Analysis of Algorithms', 'Computer Networks & Protocols', 'Software Engineering Methods', 'Microprocessors & Interfacing', 'DBMS & Networks Lab'],
      'Semester 5': ['Compiler Design & Parsing', 'Distributed Systems', 'Cryptography & Network Security', 'Web Technologies & React', 'Cloud Computing Essentials', 'Compiler & Web Lab'],
      'Semester 6': ['Artificial Intelligence Systems', 'Machine Learning Engineering', 'High Performance Computing', 'Agile & DevOps Engineering', 'Human Computer Interaction', 'AI & Cloud Lab'],
      'Semester 7': ['Deep Learning Architectures', 'Blockchain & Smart Contracts', 'Quantum Computing Intro', 'Information Retrieval Systems', 'Software Quality & Testing', 'Capstone Project Phase I'],
      'Semester 8': ['Edge AI & Autonomous Systems', 'Enterprise Microservices', 'Cyber Defense Operations', 'Tech Ethics & IPR', 'Open Source Engineering', 'Capstone Project Phase II'],
    },
  },
  {
    codePrefix: 'DS',
    degree: 'B.Tech Artificial Intelligence & Data Science',
    department: 'Data Science',
    faculty: 'Prof. Anandhi Natarajan',
    semesters: {
      'Semester 1': ['Foundations of Data Science', 'Differential Calculus & Matrices', 'R Programming Basics', 'Statistical Thinking', 'Data Literacy & Communication', 'R & Spreadsheet Lab'],
      'Semester 2': ['Python for Data Analytics', 'Probability & Random Variables', 'Data Structures for Analytics', 'SQL & Relational Modeling', 'Linear Optimization', 'Python Data Wrangling Lab'],
      'Semester 3': ['Inferential Statistics', 'Exploratory Data Analysis', 'NoSQL & Graph Databases', 'Time Series Forecasting', 'Numerical Methods for AI', 'EDA & Visualization Lab'],
      'Semester 4': ['Supervised Machine Learning', 'Feature Engineering & Selection', 'Big Data Hadoop Ecosystem', 'Bayesian Data Analysis', 'Recommender Systems', 'ML Modeling Lab'],
      'Semester 5': ['Unsupervised & Clustering Models', 'Apache Spark & Streaming', 'Deep Neural Networks', 'Business Intelligence & Tableau', 'Natural Language Understanding', 'Big Data & Spark Lab'],
      'Semester 6': ['Computer Vision & OpenCV', 'Reinforcement Learning', 'Generative AI & Transformers', 'MLOps & Model Serving', 'Graph Neural Networks', 'Deep Learning Studio Lab'],
      'Semester 7': ['Large Language Models (LLMs)', 'Explainable & Responsible AI', 'Speech & Audio Analytics', 'Healthcare Data Analytics', 'Financial Risk Modeling', 'Data Science Thesis Phase I'],
      'Semester 8': ['Multi-Modal AI Systems', 'Federated & Privacy AI', 'Automated ML Pipelines', 'AI Product Management', 'Data Governance & Compliance', 'Data Science Thesis Phase II'],
    },
  },
  {
    codePrefix: 'IT',
    degree: 'B.Tech Information Technology',
    department: 'Information Technology',
    faculty: 'Dr. Priya Nair',
    semesters: {
      'Semester 1': ['IT Fundamentals & Linux', 'Applied Mathematics for IT', 'Web Markup (HTML5 & CSS3)', 'Digital Electronics for IT', 'Professional Communication', 'Linux & HTML5 Lab'],
      'Semester 2': ['Modern JavaScript (ES6+)', 'Data Structures in Java', 'Database Concepts & SQL', 'Computer Hardware & Peripherals', 'Environmental IT Sustainability', 'JavaScript & SQL Lab'],
      'Semester 3': ['Full-Stack Web Engineering', 'Object Oriented Analysis & Design', 'Operating Systems & Shell', 'Data Communication Networks', 'UI/UX Wireframing & Design', 'Full-Stack Web Lab'],
      'Semester 4': ['Cloud Architecture & AWS/Azure', 'TiDB & Distributed Databases', 'Information & Cyber Security', 'Mobile App Dev (Android/Flutter)', 'Software Testing & Automation', 'Cloud & Mobile Lab'],
      'Semester 5': ['DevOps, Docker & Kubernetes', 'Enterprise Java & Spring Boot', 'REST & GraphQL API Design', 'Network Forensics & Auditing', 'IT Service Management (ITIL)', 'DevOps & API Lab'],
      'Semester 6': ['Serverless & Edge Computing', 'Web Performance & Accessibility', 'Identity & Access Management', 'E-Commerce & Payment Gateways', 'Software Project Management', 'Enterprise Security Lab'],
      'Semester 7': ['Site Reliability Engineering', 'Zero Trust Network Architecture', 'IoT Cloud Integration', 'Progressive Web Apps (PWA)', 'IT Governance & Risk', 'IT Industry Project I'],
      'Semester 8': ['FinTech & UPI Systems', 'Digital Twin Platforms', 'Cloud Cost Optimization', 'Tech Entrepreneurship & SaaS', 'Compliance & GDPR/DPDP Act', 'IT Industry Project II'],
    },
  },
  {
    codePrefix: 'EE',
    degree: 'B.E. Electrical & Electronics Engineering',
    department: 'Electrical Engineering',
    faculty: 'Prof. Muthukumar V',
    semesters: {
      'Semester 1': ['Basic Electrical Engineering', 'Engineering Circuit Theory', 'Vector Calculus & Transforms', 'Materials for Electrical Engg', 'Engineering Graphics & Drafting', 'Electrical Wiring & Circuits Lab'],
      'Semester 2': ['Network Analysis & Synthesis', 'Analog Electronic Devices', 'Electromagnetic Field Theory', 'Measurements & Sensors', 'Applied Chemistry for Energy', 'Analog & Network Lab'],
      'Semester 3': ['DC Machines & Transformers', 'Digital Logic & Verilog', 'Signals & Linear Systems', 'Electronic Instrumentation', 'Thermodynamics for Power', 'DC Machines & Digital Lab'],
      'Semester 4': ['Synchronous & Induction Motors', 'Linear Integrated Circuits', 'Control Systems Engineering', 'Transmission & Distribution', 'Microcontrollers (ARM/8051)', 'AC Machines & Control Lab'],
      'Semester 5': ['Power Electronics & Inverters', 'Embedded Systems & RTOS', 'Power System Analysis', 'Renewable Solar & Wind Grids', 'Industrial PLC & SCADA', 'Power Electronics Lab'],
      'Semester 6': ['Electric Vehicle Powertrains', 'Power System Protection', 'Smart Grid & Microgrids', 'VLSI Design for Power', 'Battery Management Systems', 'EV & Embedded Lab'],
      'Semester 7': ['High Voltage Engineering', 'FACTS & HVDC Transmission', 'Energy Auditing & Conservation', 'Robotics Actuators & Drives', 'Power Quality Management', 'EEE Design Project I'],
      'Semester 8': ['Grid-Scale Energy Storage', 'Substation Automation', 'Industrial Safety & Standards', 'Smart Metering Infrastructure', 'Power Market Economics', 'EEE Design Project II'],
    },
  },
  {
    codePrefix: 'ME',
    degree: 'B.E. Mechanical Engineering',
    department: 'Mechanical Engineering',
    faculty: 'Prof. Raghavan T',
    semesters: {
      'Semester 1': ['Engineering Mechanics (Statics)', 'Engineering Drawing & AutoCAD', 'Engineering Metallurgy', 'Workshop & Carpentry Practice', 'Applied Mechanics Calculus', 'CAD & Workshop Lab'],
      'Semester 2': ['Engineering Dynamics', 'Strength of Materials I', 'Basic Thermodynamics', 'Manufacturing Processes I', 'Fluid Properties & Statics', 'Materials Testing Lab'],
      'Semester 3': ['Fluid Mechanics & Hydraulics', 'Strength of Materials II', 'Kinematics of Machinery', 'Casting, Welding & Forming', 'Engineering Metrology', 'Fluid & Metrology Lab'],
      'Semester 4': ['Applied Thermal Engineering', 'Dynamics of Machinery', 'Machining & CNC Technology', '3D Solid Modeling (SolidWorks)', 'Industrial Engineering Basics', 'Thermal & CNC Lab'],
      'Semester 5': ['Heat & Mass Transfer', 'Design of Machine Elements', 'CAD / CAM Integration', 'Hydraulic & Pneumatic Systems', 'Operations & Lean Six Sigma', 'CAD/CAM Simulation Lab'],
      'Semester 6': ['Finite Element Analysis (FEA)', 'Automobile Chassis & Engines', 'Robotics & Industrial Automation', 'Refrigeration & Air Conditioning', 'Non-Destructive Testing', 'FEA & Robotics Lab'],
      'Semester 7': ['Additive Manufacturing (3D Print)', 'Computational Fluid Dynamics', 'Mechatronics System Design', 'Composite & Smart Materials', 'Total Quality Management', 'Mechanical Project Phase I'],
      'Semester 8': ['Hybrid & Electric Vehicle Design', 'Turbomachinery & Propulsion', 'Plant Layout & Maintenance', 'Product Lifecycle Management', 'Industrial Safety Engineering', 'Mechanical Project Phase II'],
    },
  },
  {
    codePrefix: 'BA',
    degree: 'BBA Business Administration',
    department: 'Business Administration',
    faculty: 'Dr. Kavitha Balasubramanian',
    semesters: {
      'Semester 1': ['Principles of Management', 'Microeconomic Analysis', 'Financial Accounting Basics', 'Business Communication Skills', 'Business Mathematics', 'Spreadsheet Modeling Lab'],
      'Semester 2': ['Organizational Behavior', 'Macroeconomic Policy', 'Cost & Management Accounting', 'Business Statistics', 'Indian Business Environment', 'Accounting Tally Lab'],
      'Semester 3': ['Human Resource Management', 'Marketing Management', 'Corporate Finance', 'Operations Research', 'Business Law & Contracts', 'CRM & Sales Simulation Lab'],
      'Semester 4': ['Operations & Supply Chain Mgmt', 'Consumer Behavior Analysis', 'Management Information Systems', 'Taxation & GST Practice', 'Research Methodology', 'Business Analytics Lab'],
      'Semester 5': ['Financial Markets & Banking', 'Digital Marketing & SEO', 'Strategic Management', 'Entrepreneurship & New Ventures', 'Compensation & Labor Laws', 'Digital Campaign Lab'],
      'Semester 6': ['International Trade & Export', 'Investment & Portfolio Mgmt', 'Retail & E-Commerce Strategy', 'Corporate Governance & Ethics', 'Change & Leadership Mgmt', 'ERP & SAP Business Lab'],
      'Semester 7': ['Mergers & Corporate Valuation', 'Brand & Product Management', 'Global Logistics & Warehousing', 'Startup Funding & Pitching', 'Negotiation & Conflict Mgmt', 'Industry Internship Project'],
      'Semester 8': ['FinTech & Digital Banking', 'Sustainable ESG Management', 'Cross-Cultural Management', 'Consulting & Case Studies', 'Intellectual Property Rights', 'BBA Capstone Dissertation'],
    },
  },
  {
    codePrefix: 'EC',
    degree: 'B.E. Electronics & Communication Engineering',
    department: 'Electronics & Communication',
    faculty: 'Dr. Muruganandam S',
    semesters: {
      'Semester 1': ['Electronic Devices & Physics', 'Circuit Analysis for ECE', 'Complex Variables & Equations', 'C Programming for Embedded', 'Engineering Acoustics & Optics', 'Devices & C Lab'],
      'Semester 2': ['Electronic Circuits & Amplifiers', 'Digital System Design', 'Signals & Continuous Systems', 'Electromagnetic Waves', 'Nanoelectronics Overview', 'Digital & Analog Lab'],
      'Semester 3': ['Analog Communication Systems', 'Discrete-Time Signal Processing', 'CMOS VLSI Fundamentals', 'Microprocessor 8086 & ARM', 'Transmission Lines & Waveguides', 'DSP & Microprocessor Lab'],
      'Semester 4': ['Digital Communication Systems', 'Antenna & Wave Propagation', 'Embedded C & IoT Nodes', 'Linear Control Theory', 'Optical Fiber Communication', 'Communication & Antenna Lab'],
      'Semester 5': ['VLSI Chip Design & Verification', 'Wireless & 5G Networks', 'Microwave & Radar Engineering', 'Computer Vision Hardware', 'FPGA Prototyping (VHDL)', 'VLSI & FPGA Lab'],
      'Semester 6': ['Satellite & Space Communication', 'IoT Edge Protocols (LoRa/MQTT)', 'RF Integrated Circuits', 'Biomedical Signal Processing', 'System-on-Chip (SoC) Design', 'RF & IoT Lab'],
      'Semester 7': ['6G & Millimeter Wave Tech', 'Autonomous Drone Avionics', 'ASIC Physical Design', 'Cognitive Radio Networks', 'Photonics & Optoelectronics', 'ECE Capstone Project I'],
      'Semester 8': ['Quantum Communication Intro', 'Hardware Security & Trojans', 'Telecom Standards & Spectrum', 'Wearable Sensor Systems', 'Engineering Entrepreneurship', 'ECE Capstone Project II'],
    },
  },
];

export const INITIAL_COURSES = DEPT_8SEM_CURRICULUM.flatMap((deptCfg) =>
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
        faculty: deptCfg.faculty,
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
          id: `tt-${dept.slice(0, 3).toLowerCase()}-${dayIdx}-${slotIdx}`,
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
          id: `tt-${dept.slice(0, 3).toLowerCase()}-${dayIdx}-${slotIdx}`,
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

export const INITIAL_TIMETABLE = DEPT_8SEM_CURRICULUM.flatMap((deptCfg, idx) => {
  const sem5 = deptCfg.semesters['Semester 5'].map((name) => ({
    name,
    faculty: deptCfg.faculty,
  }));
  return buildDeptSchedule(
    deptCfg.department,
    `${deptCfg.codePrefix} - Regular`,
    `Block ${String.fromCharCode(65 + idx)}`,
    sem5,
    deptCfg.faculty,
  );
});

export const INITIAL_ASSIGNMENTS = [
  {
    id: 'asg-1',
    title: 'Data Structures & Graph Traversal Lab',
    subject: 'Data Structures & Algorithms',
    department: 'Computer Science',
    deadline: '2026-12-30',
    faculty: 'Dr. Senthil Kumar R',
    description: 'Upload PDF/PPT/Doc report implementing BFS, DFS, and Dijkstra shortest path.',
    submissions: {
      'STU-2026-001': { status: 'Approved', fileName: 'karthik_graphs.pdf', fileType: 'application/pdf', submittedAt: '2026-12-22' },
      'STU-2026-002': { status: 'Pending Review', fileName: 'divya_graphs_lab.pptx', fileType: 'application/vnd.ms-powerpoint', submittedAt: '2026-12-23' },
    },
  },
  {
    id: 'asg-2',
    title: 'Regression & Classification Report',
    subject: 'Supervised Machine Learning',
    department: 'Data Science',
    deadline: '2027-01-04',
    faculty: 'Prof. Anandhi Natarajan',
    description: 'Upload PDF comparing logistic regression and random forest accuracy.',
    submissions: {
      'STU-2026-031': { status: 'Pending Review', fileName: 'ml_report_ds.pdf', fileType: 'application/pdf', submittedAt: '2026-12-24' },
    },
  },
  {
    id: 'asg-3',
    title: 'TiDB Cloud Schema & REST API Design',
    subject: 'TiDB & Distributed Databases',
    department: 'Information Technology',
    deadline: '2027-01-06',
    faculty: 'Dr. Priya Nair',
    description: 'Upload PDF/Document detailing normalized MySQL tables and REST endpoints.',
    submissions: {
      'STU-2026-061': { status: 'Approved', fileName: 'it_tidb_api.pdf', fileType: 'application/pdf', submittedAt: '2026-12-21' },
    },
  },
];

export const INITIAL_LEAVES = [
  {
    id: 'lv-1',
    studentId: 'STU-2026-149',
    studentName: 'Shruthi Elangovan',
    department: 'Mechanical Engineering',
    type: 'Medical Leave',
    fromDate: '2026-12-26',
    toDate: '2026-12-28',
    reason: 'Medical recovery and follow-up consultation in Salem.',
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
    message: 'Final theory examinations begin January 5, 2027. Download your Hall Ticket in the portal.',
    date: '2026-12-24',
    read: false,
  },
  {
    id: 'ntf-2',
    category: 'Attendance Alert',
    title: 'Minimum 75% Attendance Requirement Reminder',
    message: 'Students below 75% attendance must meet their class teacher before December 30.',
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

// 3-Term Payments for All Students based on Hostel / Bus / Home Stay
export const INITIAL_PAYMENTS = INITIAL_STUDENTS.flatMap((student, sIdx) => {
  const prof = INITIAL_STUDENT_PROFILES[student.studentId];
  const livingMode = prof?.living?.livingMode || (sIdx % 3 === 0 ? 'Hostel' : 'Home with Family');
  const transportMode = prof?.living?.transportMode || (sIdx % 3 === 1 ? 'College Bus' : 'Public Bus / MTC');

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
