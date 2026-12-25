export const DEPARTMENTS = [
  'Computer Science',
  'Data Science',
  'Information Technology',
  'Electrical Engineering',
  'Mechanical Engineering',
  'Business Administration',
  'Electronics & Communication',
];

export const ACADEMIC_YEARS = [
  '1st Year',
  '2nd Year',
  '3rd Year',
  '4th Year',
];

export const STUDENT_STATUSES = ['Active', 'On Leave', 'Graduated'];

export const FACULTY_CLASS_TEACHERS = [
  {
    id: 'fac-1',
    facultyId: 'FAC-101',
    name: 'Dr. Senthil Kumar R',
    email: 'senthil.cse@dynamicuniversity.edu.in',
    department: 'Computer Science',
    office: 'Block A - 204',
  },
  {
    id: 'fac-2',
    facultyId: 'FAC-102',
    name: 'Prof. Anandhi Natarajan',
    email: 'anandhi.ds@dynamicuniversity.edu.in',
    department: 'Data Science',
    office: 'Block B - 312',
  },
  {
    id: 'fac-3',
    facultyId: 'FAC-103',
    name: 'Dr. Priya Nair',
    email: 'priya.it@dynamicuniversity.edu.in',
    department: 'Information Technology',
    office: 'IT Park - 118',
  },
  {
    id: 'fac-4',
    facultyId: 'FAC-104',
    name: 'Prof. Muthukumar V',
    email: 'muthukumar.ee@dynamicuniversity.edu.in',
    department: 'Electrical Engineering',
    office: 'Block C - 105',
  },
  {
    id: 'fac-5',
    facultyId: 'FAC-105',
    name: 'Prof. Raghavan T',
    email: 'raghavan.me@dynamicuniversity.edu.in',
    department: 'Mechanical Engineering',
    office: 'Block E - 102',
  },
  {
    id: 'fac-6',
    facultyId: 'FAC-106',
    name: 'Dr. Kavitha Balasubramanian',
    email: 'kavitha.ba@dynamicuniversity.edu.in',
    department: 'Business Administration',
    office: 'Block D - 209',
  },
  {
    id: 'fac-7',
    facultyId: 'FAC-107',
    name: 'Dr. Muruganandam S',
    email: 'murugan.ece@dynamicuniversity.edu.in',
    department: 'Electronics & Communication',
    office: 'Block F - 201',
  },
];

// 30 distinct Indian / Tamil Nadu given names × 7 distinct surname sets = 210 unique student names
const FIRST_NAMES_POOL = [
  'Karthik', 'Divya', 'Aravindh', 'Priyadharshini', 'Vigneshwaran',
  'Keerthana', 'Santhosh', 'Nandhini', 'Praveen', 'Harini',
  'Dinesh', 'Aishwarya', 'Gowtham', 'Swathi', 'Madhan',
  'Surya', 'Pavithra', 'Naveen', 'Deepika', 'Bharath',
  'Janani', 'Ashwin', 'Monisha', 'Sathish', 'Lavanya',
  'Kishore', 'Ramya', 'Vasanth', 'Shruthi', 'Lokesh',
];

const SURNAMES_BY_DEPT = [
  ['Subramanian', 'Sundaram', 'Kandasamy', 'Palanisamy', 'Srinivasan', 'Rangarajan'],
  ['Natarajan', 'Krishnamoorthy', 'Manickam', 'Thirumalai', 'Velayutham', 'Govindaraj'],
  ['Rajasekaran', 'Senthilnathan', 'Mohanraj', 'Arumugam', 'Gunasekaran', 'Panneerselvam'],
  ['Venkatesh', 'Ramasamy', 'Chidambaram', 'Thangaraj', 'Paramasivam', 'Nagarajan'],
  ['Murugesan', 'Babuloganathan', 'Selvaraj', 'Periyasamy', 'Kaliyaperumal', 'Dharmaraj'],
  ['Balasubramanian', 'Selvakumar', 'Shanmugam', 'Anbazhagan', 'Elangovan', 'Marimuthu'],
  ['Chandrasekar', 'Kuppusamy', 'Sivakumar', 'Ponnusamy', 'Veerappan', 'Rajendran'],
];

const TN_CITIES = [
  { street: 'Besant Avenue, Adyar', city: 'Chennai', pin: '600020' },
  { street: 'Race Course Road, Gopalapuram', city: 'Coimbatore', pin: '641018' },
  { street: 'KK Nagar Main Road', city: 'Madurai', pin: '625020' },
  { street: 'Thillai Nagar 5th Cross', city: 'Tiruchirappalli', pin: '620018' },
  { street: 'Fairlands Main Road', city: 'Salem', pin: '636016' },
  { street: 'Perumalpuram, Palayamkottai', city: 'Tirunelveli', pin: '627007' },
  { street: 'Perundurai Road', city: 'Erode', pin: '638011' },
  { street: 'Gandhi Nagar East, Katpadi', city: 'Vellore', pin: '632006' },
  { street: 'Medical College Road', city: 'Thanjavur', pin: '613004' },
  { street: 'Ennaikara Street', city: 'Kanchipuram', pin: '631501' },
  { street: 'Sipcot Phase II, Hosur', city: 'Krishnagiri', pin: '635109' },
  { street: 'Vadasery Main Road, Nagercoil', city: 'Kanyakumari', pin: '629001' },
  { street: 'Kovai Main Road', city: 'Karur', pin: '639002' },
  { street: 'Nehruji Nagar', city: 'Dindigul', pin: '624001' },
  { street: 'Millerpuram 2nd Street', city: 'Thoothukudi', pin: '628008' },
];

const DEPT_REG_CODES = [
  '104', // Computer Science
  '243', // Data Science
  '205', // Information Technology
  '105', // Electrical Engineering
  '114', // Mechanical Engineering
  '101', // Business Administration
  '106', // Electronics & Communication
];

function build210Students() {
  const list = [];
  let seq = 1;
  DEPARTMENTS.forEach((dept, deptIdx) => {
    const surnames = SURNAMES_BY_DEPT[deptIdx];
    const deptCode = DEPT_REG_CODES[deptIdx] || '205';
    for (let i = 0; i < 30; i += 1) {
      const first = FIRST_NAMES_POOL[i];
      const last = surnames[i % surnames.length];
      const fullName = `${first} ${last}`;
      const rollStr = String(i + 1).padStart(3, '0');
      const studentId = `922524${deptCode}${rollStr}`;
      const email = `${first.toLowerCase()}.${last.toLowerCase()}${deptIdx + 1}@edumint.edu`;
      const phone = `+91 ${94000 + seq * 19} ${String(10000 + seq * 137).slice(0, 5)}`;
      const loc = TN_CITIES[(seq - 1) % TN_CITIES.length];
      const doorNo = 10 + seq;
      const year = ACADEMIC_YEARS[(i + deptIdx) % ACADEMIC_YEARS.length];
      const gpa = (7.8 + ((seq * 7) % 20) * 0.1).toFixed(2);
      const status = i === 28 ? 'On Leave' : i === 29 ? 'Graduated' : 'Active';

      list.push({
        id: String(seq),
        studentId,
        fullName,
        email,
        phone,
        department: dept,
        year,
        gpa,
        enrollmentDate: year === '1st Year' ? '2026-08-10' : year === '2nd Year' ? '2025-08-11' : year === '3rd Year' ? '2024-08-12' : '2023-08-16',
        status,
        address: `${doorNo}, ${loc.street}, ${loc.city}, Tamil Nadu ${loc.pin}`,
      });
      seq += 1;
    }
  });
  return list;
}

export const INITIAL_STUDENTS = build210Students();
