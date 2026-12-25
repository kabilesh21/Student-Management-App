import { INITIAL_STUDENTS } from './initialStudents';

export const TAMIL_NADU_DISTRICTS = [
  'Chennai',
  'Coimbatore',
  'Madurai',
  'Tiruchirappalli',
  'Salem',
  'Tirunelveli',
  'Erode',
  'Vellore',
  'Thanjavur',
  'Kanchipuram',
  'Krishnagiri',
  'Kanyakumari',
  'Karur',
  'Dindigul',
  'Thoothukudi',
  'Chengalpattu',
  'Tiruppur',
  'Cuddalore',
  'Namakkal',
  'Virudhunagar',
];

export const LIVING_MODES = ['Home with Family', 'Hostel', 'Out-Staying'];

export const TRANSPORT_MODES = [
  'College Bus',
  'Public Bus / MTC',
  'Train / Metro',
  'Two-Wheeler',
  'Walk / Bicycle',
];

export const DOCUMENT_TYPES = [
  { key: 'tenthMarksheet', label: '10th Standard Marksheet (SSLC)', required: true },
  { key: 'eleventhMarksheet', label: '11th Standard Marksheet', required: true },
  { key: 'twelfthMarksheet', label: '12th Standard Marksheet (HSC)', required: true },
  { key: 'communityCertificate', label: 'Community Certificate (TN)', required: true },
  { key: 'transferCertificate', label: 'Transfer / Bonafide Certificate', required: false },
];

export const CAMPUS_NEWSLETTERS = [
  {
    id: 'nl-1',
    tag: 'Exam Circular',
    title: 'Anna University & Autonomous End-Semester Practical Timetable Published',
    summary:
      'Lab assessments begin from November 18. Download your hall ticket and verify your Biometric ID status in the Student Portal before Friday.',
    date: 'Dec 24, 2026',
    highlight: 'Action Required',
    actionTab: 'portal:exams',
  },
  {
    id: 'nl-2',
    tag: 'Hackathon',
    title: 'Smart India Hackathon & Tamil Nadu Coders Summit 2026 — Team Registration Open',
    summary:
      'Form teams of up to 6 members across CS, Data Science, and ECE. Top 3 teams receive ₹75,000 innovation grants and direct internship interviews.',
    date: 'Dec 22, 2026',
    highlight: 'Prize Pool ₹2.5L',
    actionTab: 'portal:hackathons',
  },
  {
    id: 'nl-3',
    tag: 'Scholarship',
    title: 'TN First Graduate, Pudhumai Penn & Post-Matric Scholarship Renewal Window',
    summary:
      'Upload your Community Certificate, 12th Marksheet, and ABC ID in the Official Document Vault, then submit renewal on the Tamil Nadu State Scholarship Portal.',
    date: 'Dec 20, 2026',
    highlight: 'Deadline Jan 10',
    actionTab: 'portal:fees-scholarship',
    externalUrl: 'https://ssp.tn.gov.in/',
    ctaLabel: 'Open TN Gov Portal',
  },
  {
    id: 'nl-4',
    tag: 'Placement Cell',
    title: 'Zoho, TCS Digital, Freshworks & Cognizant Campus Drive — Pre-Placement Talk',
    summary:
      'Connect your GitHub, LeetCode, and LinkedIn IDs in your Student Profile to unlock automated placement eligibility shortlisting.',
    date: 'Dec 18, 2026',
    highlight: '42 Offers Last Sem',
    actionTab: 'portal:placement',
  },
];

const TN_SCHOOLS = [
  { city: 'Chennai', school10: 'DAV Boys Senior Secondary School, Gopalapuram', school12: 'PSBB Senior Secondary School, KK Nagar', pincode: '600020' },
  { city: 'Coimbatore', school10: 'PSG Sarvajana Higher Secondary School, Peelamedu', school12: 'GRD Matriculation Hr Sec School, Coimbatore', pincode: '641018' },
  { city: 'Madurai', school10: 'TVS Lakshmi Matriculation Hr Sec School, Madurai', school12: 'CEOA Matriculation Hr Sec School, Madurai', pincode: '625020' },
  { city: 'Tiruchirappalli', school10: 'Campion Anglo-Indian Hr Sec School, Trichy', school12: 'RSK Higher Secondary School, BHEL Township, Trichy', pincode: '620018' },
  { city: 'Salem', school10: 'Holy Cross Matriculation Hr Sec School, Salem', school12: 'Cluny Matriculation Hr Sec School, Salem', pincode: '636016' },
  { city: 'Tirunelveli', school10: 'St. Xavier’s Higher Secondary School, Palayamkottai', school12: 'Rose Mary Matriculation Hr Sec School, Tirunelveli', pincode: '627007' },
  { city: 'Erode', school10: 'Bharathi Vidya Bhavan Hr Sec School, Erode', school12: 'Kongu Vellalar Matric Hr Sec School, Perundurai', pincode: '638011' },
  { city: 'Vellore', school10: 'Ida Scudder School, Vellore', school12: 'Shrishti Vidyashram Senior Secondary School, Vellore', pincode: '632006' },
  { city: 'Thanjavur', school10: 'St. Antony’s Higher Secondary School, Thanjavur', school12: 'Kamala Subramaniam Matric Hr Sec School, Thanjavur', pincode: '613004' },
  { city: 'Kanchipuram', school10: 'Srimathi Sundaravalli Memorial School, Kanchipuram', school12: 'Anderson Higher Secondary School, Kanchipuram', pincode: '631501' },
  { city: 'Krishnagiri', school10: 'Ashok Leyland School, Hosur', school12: 'Maharishi Vidya Mandir, Hosur', pincode: '635109' },
  { city: 'Kanyakumari', school10: 'Scott Christian Hr Sec School, Nagercoil', school12: 'Carmel Higher Secondary School, Nagercoil', pincode: '629001' },
  { city: 'Karur', school10: 'Bharani Park Matric Hr Sec School, Karur', school12: 'Cheran Matriculation Hr Sec School, Karur', pincode: '639002' },
  { city: 'Dindigul', school10: 'St. Mary’s Higher Secondary School, Dindigul', school12: 'MSP Solai Nadar Memorial Hr Sec School, Dindigul', pincode: '624001' },
  { city: 'Thoothukudi', school10: 'SPIC Nagar Higher Secondary School, Thoothukudi', school12: 'Vikasa School, Sawyerpuram, Thoothukudi', pincode: '628008' },
];

const PARENT_DETAILS_POOL = [
  { father: 'Subramanian R', mother: 'Lakshmi Subramanian', occupation: 'Senior Engineer, TNEB', income: '₹8,40,000' },
  { father: 'Natarajan K', mother: 'Meenakshi Natarajan', occupation: 'Textile Export Manager', income: '₹9,20,000' },
  { father: 'Rajasekaran M', mother: 'Kavitha Rajasekaran', occupation: 'Government School Headmaster', income: '₹7,10,000' },
  { father: 'Venkatesh S', mother: 'Anitha Venkatesh', occupation: 'Assistant Engineer, PWD Tamil Nadu', income: '₹8,80,000' },
  { father: 'Murugesan P', mother: 'Selvi Murugesan', occupation: 'Agricultural Entrepreneur', income: '₹5,40,000' },
  { father: 'Balasubramanian V', mother: 'Revathi Balasubramanian', occupation: 'Bank Manager, Indian Bank', income: '₹10,50,000' },
  { father: 'Kumaravel T', mother: 'Vasanthi Kumaravel', occupation: 'Chartered Accountant', income: '₹12,00,000' },
  { father: 'Selvakumar D', mother: 'Padma Selvakumar', occupation: 'Quality Supervisor, BHEL', income: '₹7,60,000' },
  { father: 'Senthil Nathan A', mother: 'Geetha Senthil', occupation: 'Medical Officer, Govt Hospital', income: '₹11,20,000' },
  { father: 'Chandrasekar G', mother: 'Shanthi Chandrasekar', occupation: 'IT Architect, Chennai', income: '₹14,50,000' },
  { father: 'Babuloganathan N', mother: 'Mala Babuloganathan', occupation: 'Manufacturing Supervisor, SIPCOT', income: '₹6,80,000' },
  { father: 'Ramasamy C', mother: 'Jayanthi Ramasamy', occupation: 'Sub-Registrar, TN Revenue Dept', income: '₹8,10,000' },
  { father: 'Krishnamoorthy B', mother: 'Radha Krishnamoorthy', occupation: 'Handloom Business Owner', income: '₹6,20,000' },
  { father: 'Shanmugam L', mother: 'Usha Shanmugam', occupation: 'Horticulture Officer', income: '₹7,40,000' },
  { father: 'Mohanraj E', mother: 'Kalaivani Mohanraj', occupation: 'Port Operations Lead, VOC Port', income: '₹9,00,000' },
];

const BLOOD_GROUPS = ['O+', 'A+', 'B+', 'AB+', 'O-', 'A+'];
const COMMUNITIES = ['BC', 'MBC', 'OC', 'BC', 'SC', 'BCM'];

function buildDefaultProfileForSeededStudent(student, index) {
  const school = TN_SCHOOLS[index % TN_SCHOOLS.length];
  const parent = PARENT_DETAILS_POOL[index % PARENT_DETAILS_POOL.length];
  const handle = student.email.split('@')[0].replace(/[^a-z0-9]/gi, '').toLowerCase();
  const livingMode = LIVING_MODES[index % LIVING_MODES.length];
  const transportMode =
    livingMode === 'Hostel'
      ? 'Walk / Bicycle'
      : TRANSPORT_MODES[index % TRANSPORT_MODES.length];
  const isPartial = index === 10 || index === 12; // Give realistic variety (85%-100%)

  return {
    personal: {
      fullName: student.fullName,
      registerNumber: student.studentId,
      dob: `200${4 + (index % 3)}-0${1 + (index % 9)}-${10 + index}`,
      gender: index % 2 === 0 ? 'Male' : 'Female',
      bloodGroup: BLOOD_GROUPS[index % BLOOD_GROUPS.length],
      nationality: 'Indian',
      community: COMMUNITIES[index % COMMUNITIES.length],
      aadhaarLast4: String(4210 + index * 137).slice(0, 4),
    },
    contact: {
      email: student.email,
      phone: student.phone,
      emergencyContactName: parent.father,
      emergencyPhone: `+91 94430 ${String(10200 + index * 311).slice(0, 5)}`,
      permanentAddress: student.address,
      postalAddress: student.address,
      district: school.city,
      pincode: school.pincode,
    },
    parent: {
      fatherName: parent.father,
      motherName: parent.mother,
      parentPhone: `+91 98400 ${String(21400 + index * 257).slice(0, 5)}`,
      parentIdNumber: `TN-PID-${4820 + index * 19}`,
      occupation: parent.occupation,
      annualIncome: parent.income,
    },
    education: {
      tenthSchool: school.school10,
      tenthBoard: index % 3 === 0 ? 'CBSE' : 'TN State Board',
      tenthYear: '2021',
      tenthPercentage: `${89 + (index % 9)}.${2 + (index % 7)}%`,
      eleventhSchool: school.school12,
      eleventhPercentage: `${86 + (index % 10)}.4%`,
      twelfthSchool: school.school12,
      twelfthBoard: index % 3 === 0 ? 'CBSE' : 'TN State Board',
      twelfthYear: '2023',
      twelfthPercentage: `${91 + (index % 8)}.${4 + (index % 5)}%`,
      studiedLocation: `${school.city}, Tamil Nadu`,
    },
    living: {
      livingMode,
      hostelOrPgDetails:
        livingMode === 'Hostel'
          ? `Cauvery Men’s/Women’s Hostel, Block B, Room ${204 + index}`
          : livingMode === 'Out-Staying'
            ? `Sri Sai Residency PG, Guindy, Chennai - 600032`
            : `Residing with family at ${school.city}, Tamil Nadu`,
      transportMode,
      transportDetails:
        transportMode === 'College Bus'
          ? `Route #${12 + (index % 8)} (${school.city} Express)`
          : transportMode === 'Train / Metro'
            ? 'Chennai Metro & Suburban Rail Student Pass'
            : `${transportMode} — Daily Commute`,
    },
    coding: {
      githubId: `https://github.com/${handle}-tn`,
      leetcodeId: isPartial ? '' : `https://leetcode.com/u/${handle}_dev`,
      linkedinId: `https://linkedin.com/in/${handle}-edumint`,
      abcId: `ABC-TN-2026-${String(1041 + index * 17)}`,
      memberships: index % 2 === 0 ? 'IEEE Student Branch, CSI' : 'ACM Chapter, NSS Volunteer',
    },
    documents: {
      tenthMarksheet: {
        fileName: `${student.studentId}_10th_SSLC_Marksheet.pdf`,
        uploadedAt: '2026-08-14',
        size: '428 KB',
        status: 'Verified',
      },
      eleventhMarksheet: {
        fileName: `${student.studentId}_11th_Marksheet.pdf`,
        uploadedAt: '2026-08-14',
        size: '392 KB',
        status: 'Verified',
      },
      twelfthMarksheet: {
        fileName: `${student.studentId}_12th_HSC_Marksheet.pdf`,
        uploadedAt: '2026-08-14',
        size: '512 KB',
        status: 'Verified',
      },
      communityCertificate: isPartial
        ? null
        : {
            fileName: `${student.studentId}_TN_Community_Cert.pdf`,
            uploadedAt: '2026-08-15',
            size: '340 KB',
            status: 'Verified',
          },
      transferCertificate: {
        fileName: `${student.studentId}_Transfer_Certificate.pdf`,
        uploadedAt: '2026-08-15',
        size: '285 KB',
        status: 'Verified',
      },
    },
  };
}

export const INITIAL_STUDENT_PROFILES = Object.fromEntries(
  INITIAL_STUDENTS.map((student, index) => [
    student.studentId,
    buildDefaultProfileForSeededStudent(student, index),
  ]),
);

export function createEmptyProfile(student = {}) {
  return {
    personal: {
      fullName: student.fullName || '',
      registerNumber: student.studentId || '',
      dob: '',
      gender: '',
      bloodGroup: '',
      nationality: 'Indian',
      community: '',
      aadhaarLast4: '',
    },
    contact: {
      email: student.email || '',
      phone: student.phone && student.phone !== '9000000000' ? student.phone : '',
      emergencyContactName: '',
      emergencyPhone: '',
      permanentAddress:
        student.address && student.address !== 'Tamil Nadu' ? student.address : '',
      postalAddress: '',
      district: '',
      pincode: '',
    },
    parent: {
      fatherName: '',
      motherName: '',
      parentPhone: '',
      parentIdNumber: '',
      occupation: '',
      annualIncome: '',
    },
    education: {
      tenthSchool: '',
      tenthBoard: 'TN State Board',
      tenthYear: '',
      tenthPercentage: '',
      eleventhSchool: '',
      eleventhPercentage: '',
      twelfthSchool: '',
      twelfthBoard: 'TN State Board',
      twelfthYear: '',
      twelfthPercentage: '',
      studiedLocation: '',
    },
    living: {
      livingMode: '',
      hostelOrPgDetails: '',
      transportMode: '',
      transportDetails: '',
    },
    coding: {
      githubId: '',
      leetcodeId: '',
      linkedinId: '',
      abcId: '',
      memberships: '',
    },
    documents: {
      tenthMarksheet: null,
      eleventhMarksheet: null,
      twelfthMarksheet: null,
      communityCertificate: null,
      transferCertificate: null,
    },
  };
}

export function getProfileForStudent(profilesMap, student) {
  if (!student?.studentId) return createEmptyProfile(student);
  const existing = profilesMap?.[student.studentId];
  if (existing) return existing;
  if (INITIAL_STUDENT_PROFILES[student.studentId]) {
    return INITIAL_STUDENT_PROFILES[student.studentId];
  }
  return createEmptyProfile(student);
}

/**
 * Computes live profile completion percentage across 7 core sections.
 */
export function calculateProfileCompletion(profile) {
  if (!profile) {
    return {
      percentage: 0,
      completedSections: 0,
      totalSections: 7,
      missingSections: ['Personal', 'Contact', 'Parent', 'Education', 'Living', 'Coding & IDs', 'Documents'],
      sectionScores: {},
    };
  }

  const checks = {
    personal: [
      profile.personal?.fullName,
      profile.personal?.registerNumber,
      profile.personal?.dob,
      profile.personal?.gender,
      profile.personal?.bloodGroup,
    ],
    contact: [
      profile.contact?.email,
      profile.contact?.phone,
      profile.contact?.emergencyPhone,
      profile.contact?.permanentAddress,
      profile.contact?.district,
    ],
    parent: [
      profile.parent?.fatherName,
      profile.parent?.parentPhone,
      profile.parent?.parentIdNumber,
      profile.parent?.occupation,
    ],
    education: [
      profile.education?.tenthSchool,
      profile.education?.tenthPercentage,
      profile.education?.twelfthSchool,
      profile.education?.twelfthPercentage,
      profile.education?.studiedLocation,
    ],
    living: [
      profile.living?.livingMode,
      profile.living?.transportMode,
    ],
    coding: [
      profile.coding?.githubId,
      profile.coding?.leetcodeId,
      profile.coding?.linkedinId,
      profile.coding?.abcId,
    ],
    documents: [
      profile.documents?.tenthMarksheet,
      profile.documents?.eleventhMarksheet,
      profile.documents?.twelfthMarksheet,
      profile.documents?.communityCertificate,
    ],
  };

  const labels = {
    personal: 'Personal Details',
    contact: 'Contact & Address',
    parent: 'Parent Details',
    education: '10th / 11th / 12th Education',
    living: 'Living & Transport',
    coding: 'Coding & ABC ID',
    documents: 'Document Vault',
  };

  let totalFields = 0;
  let filledFields = 0;
  let completedSections = 0;
  const missingSections = [];
  const sectionScores = {};

  Object.entries(checks).forEach(([key, fields]) => {
    const filled = fields.filter((val) =>
      typeof val === 'string' ? val.trim().length > 0 : Boolean(val),
    ).length;
    totalFields += fields.length;
    filledFields += filled;
    const pct = Math.round((filled / fields.length) * 100);
    sectionScores[key] = pct;
    if (pct === 100) {
      completedSections += 1;
    } else {
      missingSections.push(labels[key]);
    }
  });

  const percentage = totalFields > 0 ? Math.round((filledFields / totalFields) * 100) : 0;

  return {
    percentage,
    completedSections,
    totalSections: Object.keys(checks).length,
    missingSections,
    sectionScores,
  };
}

export const PORTAL_SYLLABUS = [
  {
    code: 'CS3451',
    title: 'Introduction to Operating Systems',
    credits: 4,
    units: ['Process Management & Threads', 'CPU Scheduling & Deadlocks', 'Memory Management & Paging', 'File Systems & I/O', 'Linux Kernel Case Study'],
    completion: 82,
  },
  {
    code: 'CS3492',
    title: 'Database Management Systems',
    credits: 4,
    units: ['Relational Algebra & SQL', 'Normalization & ER Modeling', 'Transactions & Concurrency', 'Indexing & B+ Trees', 'Distributed NoSQL & TiDB'],
    completion: 90,
  },
  {
    code: 'CS3491',
    title: 'Artificial Intelligence & Machine Learning',
    credits: 4,
    units: ['Heuristic Search & A*', 'Probabilistic Reasoning', 'Supervised Learning', 'Neural Networks', 'Model Evaluation & Deployment'],
    completion: 74,
  },
  {
    code: 'GE3451',
    title: 'Environmental Sciences & Sustainability',
    credits: 2,
    units: ['Ecosystems & Biodiversity', 'Renewable Energy Systems', 'Green Computing', 'Environmental Policies'],
    completion: 95,
  },
];

export const PORTAL_EXAMS = [
  { id: 'ex-1', code: 'CS3451', subject: 'Operating Systems', date: '2026-11-24', time: '09:30 AM – 12:30 PM', hall: 'Main Block — Hall A2', seat: 'R14', status: 'Hall Ticket Ready' },
  { id: 'ex-2', code: 'CS3492', subject: 'Database Management Systems', date: '2026-11-27', time: '09:30 AM – 12:30 PM', hall: 'IT Park — Lab 3', seat: 'R14', status: 'Hall Ticket Ready' },
  { id: 'ex-3', code: 'CS3491', subject: 'AI & Machine Learning', date: '2026-12-01', time: '02:00 PM – 05:00 PM', hall: 'Main Block — Hall B1', seat: 'R14', status: 'Scheduled' },
  { id: 'ex-4', code: 'GE3451', subject: 'Environmental Sciences', date: '2026-12-04', time: '09:30 AM – 12:30 PM', hall: 'Science Block — Hall C4', seat: 'R14', status: 'Scheduled' },
];

export const PORTAL_INTERNAL_MARKS = [
  { code: 'CS3451', subject: 'Operating Systems', cia1: 44, cia2: 46, model: 88, assignment: 19, total: 92 },
  { code: 'CS3492', subject: 'Database Management Systems', cia1: 47, cia2: 48, model: 92, assignment: 20, total: 96 },
  { code: 'CS3491', subject: 'AI & Machine Learning', cia1: 41, cia2: 43, model: 84, assignment: 18, total: 87 },
  { code: 'CS3401', subject: 'Algorithms & Problem Solving', cia1: 45, cia2: 44, model: 86, assignment: 19, total: 90 },
];

export const PORTAL_CERTIFICATIONS = [
  { id: 'cert-1', title: 'NPTEL — Joy of Computing Using Python (Elite + Gold)', issuer: 'IIT Madras / NPTEL', date: 'Oct 2026', credentialId: 'NPTEL26CS10492', status: 'Verified' },
  { id: 'cert-2', title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', date: 'Sep 2026', credentialId: 'AWS-CCP-99214', status: 'Verified' },
  { id: 'cert-3', title: 'Google Data Analytics Professional Certificate', issuer: 'Coursera / Google', date: 'Jul 2026', credentialId: 'GDA-TN-44021', status: 'Verified' },
];

export const PORTAL_HACKATHONS = [
  { id: 'hack-1', name: 'Smart India Hackathon (SIH) 2026', organizer: 'Ministry of Education, Govt. of India', deadline: '2026-01-12', mode: 'National / Hybrid', prize: '₹1,00,000', status: 'Registered' },
  { id: 'hack-2', name: 'Chennai AI & FinTech Buildathon', organizer: 'IITM Research Park & Zoho', deadline: '2026-01-25', mode: 'On-Site (Chennai)', prize: '₹75,000 + PPI', status: 'Open' },
  { id: 'hack-3', name: 'Coimbatore Smart Mobility Challenge', organizer: 'PSG Tech Innovation Hub', deadline: '2026-02-08', mode: 'On-Site (Coimbatore)', prize: '₹50,000', status: 'Open' },
];

export const PORTAL_LIBRARY_BOOKS = [
  { id: 'lib-1', title: 'Operating System Concepts (10th Ed.)', author: 'Silberschatz, Galvin', issuedOn: '2026-12-05', dueDate: '2026-12-28', status: 'Issued' },
  { id: 'lib-2', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann', issuedOn: '2026-12-10', dueDate: '2027-01-04', status: 'Issued' },
];

export const PORTAL_SCHOLARSHIPS_LOANS = [
  { id: 'sch-1', name: 'Tamil Nadu First Graduate Tuition Fee Concession', provider: 'Govt. of Tamil Nadu (DOTE)', amount: '₹25,000 / year', status: 'Approved' },
  { id: 'sch-2', name: 'Pudhumai Penn / Tamizh Pudhalvan Scheme', provider: 'Higher Education Dept., TN', amount: '₹1,000 / month', status: 'Active' },
  { id: 'sch-3', name: 'Vidya Lakshmi Education Loan Portal Sync', provider: 'Canara Bank — Campus Branch', amount: '₹1,50,000 Sanctioned', status: 'Active' },
];
