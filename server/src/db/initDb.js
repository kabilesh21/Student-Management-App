import { getPool, initializeDatabase, isDatabaseConfigured } from '../config/db.js';

const SEED_STUDENTS = [
  [
    'STU-2026-001',
    'Karthik Subramanian',
    'karthik.subramanian@edumint.edu',
    '+91 98401 23456',
    'Computer Science',
    '3rd Year',
    9.15,
    '2024-08-12',
    'Active',
    '14, Besant Avenue, Adyar, Chennai, Tamil Nadu 600020',
  ],
  [
    'STU-2026-002',
    'Divya Bharathi Natarajan',
    'divya.natarajan@edumint.edu',
    '+91 98942 56781',
    'Data Science',
    '4th Year',
    9.42,
    '2023-08-16',
    'Active',
    '42, Race Course Road, Gopalapuram, Coimbatore, Tamil Nadu 641018',
  ],
  [
    'STU-2026-003',
    'Aravindh Rajasekaran',
    'aravindh.raj@edumint.edu',
    '+91 97890 34125',
    'Information Technology',
    '2nd Year',
    8.78,
    '2025-08-11',
    'Active',
    '78, KK Nagar Main Road, Madurai, Tamil Nadu 625020',
  ],
  [
    'STU-2026-004',
    'Priyadharshini Venkatesh',
    'priya.venkatesh@edumint.edu',
    '+91 94431 67890',
    'Electrical Engineering',
    '3rd Year',
    8.65,
    '2024-08-12',
    'Active',
    '23, Thillai Nagar 5th Cross, Tiruchirappalli, Tamil Nadu 620018',
  ],
  [
    'STU-2026-005',
    'Vigneshwaran Murugesan',
    'vignesh.murugesan@edumint.edu',
    '+91 99445 12890',
    'Mechanical Engineering',
    '4th Year',
    8.82,
    '2023-08-16',
    'Graduated',
    '105, Fairlands Main Road, Salem, Tamil Nadu 636016',
  ],
  [
    'STU-2026-006',
    'Keerthana Balasubramanian',
    'keerthana.bala@edumint.edu',
    '+91 98421 77432',
    'Computer Science',
    '1st Year',
    8.72,
    '2026-08-10',
    'Active',
    '9, Perumalpuram South Street, Palayamkottai, Tirunelveli, Tamil Nadu 627007',
  ],
  [
    'STU-2026-007',
    'Santhosh Kumaravel',
    'santhosh.k@edumint.edu',
    '+91 96778 44120',
    'Data Science',
    '3rd Year',
    9.06,
    '2024-08-12',
    'Active',
    '56, Perundurai Road, Erode, Tamil Nadu 638011',
  ],
  [
    'STU-2026-008',
    'Nandhini Selvakumar',
    'nandhini.selva@edumint.edu',
    '+91 94862 33901',
    'Business Administration',
    '2nd Year',
    8.69,
    '2025-08-11',
    'Active',
    '31, Gandhi Nagar East, Katpadi, Vellore, Tamil Nadu 632006',
  ],
  [
    'STU-2026-009',
    'Praveen Kumar Senthil',
    'praveen.senthil@edumint.edu',
    '+91 98654 21098',
    'Information Technology',
    '4th Year',
    9.29,
    '2023-08-16',
    'Active',
    '18, Medical College Road, Thanjavur, Tamil Nadu 613004',
  ],
  [
    'STU-2026-010',
    'Harini Chandrasekar',
    'harini.c@edumint.edu',
    '+91 97901 55321',
    'Computer Science',
    '2nd Year',
    9.55,
    '2025-08-11',
    'Active',
    '64, Ennaikara Street, Kanchipuram, Tamil Nadu 631501',
  ],
  [
    'STU-2026-011',
    'Dinesh Babuloganathan',
    'dinesh.babu@edumint.edu',
    '+91 95002 88741',
    'Mechanical Engineering',
    '3rd Year',
    7.98,
    '2024-08-12',
    'On Leave',
    '112, Sipcot Phase II, Hosur, Krishnagiri, Tamil Nadu 635109',
  ],
  [
    'STU-2026-012',
    'Aishwarya Ramasamy',
    'aishwarya.ram@edumint.edu',
    '+91 94421 90876',
    'Electrical Engineering',
    '4th Year',
    8.89,
    '2023-08-16',
    'Active',
    '27, Vadasery Main Road, Nagercoil, Kanyakumari, Tamil Nadu 629001',
  ],
  [
    'STU-2026-013',
    'Gowtham Krishnamoorthy',
    'gowtham.k@edumint.edu',
    '+91 98432 61209',
    'Data Science',
    '1st Year',
    8.67,
    '2026-08-10',
    'Active',
    '45, Kovai Road, Karur, Tamil Nadu 639002',
  ],
  [
    'STU-2026-014',
    'Swathi Shanmugam',
    'swathi.shanmugam@edumint.edu',
    '+91 99941 72345',
    'Business Administration',
    '3rd Year',
    9.04,
    '2024-08-12',
    'Active',
    '88, Nehruji Nagar, Dindigul, Tamil Nadu 624001',
  ],
  [
    'STU-2026-015',
    'Madhan Mohanraj',
    'madhan.mohan@edumint.edu',
    '+91 96009 45612',
    'Information Technology',
    '2nd Year',
    8.76,
    '2025-08-11',
    'Active',
    '19, Millerpuram 2nd Street, Thoothukudi, Tamil Nadu 628008',
  ],
];

async function run() {
  if (!isDatabaseConfigured()) {
    console.error(
      'Database credentials missing. Populate server/.env with your TiDB Cloud details first.',
    );
    process.exit(1);
  }

  const result = await initializeDatabase();
  console.log(
    `Connected to ${result.host} — database "${result.database}" and table "students" are ready.`,
  );

  if (process.argv.includes('--seed')) {
    const pool = getPool();
    await pool.query(
      `INSERT INTO students
       (student_id, full_name, email, phone, department, academic_year, gpa, enrollment_date, status, address)
       VALUES ?
       ON DUPLICATE KEY UPDATE
         full_name = VALUES(full_name),
         phone = VALUES(phone),
         gpa = VALUES(gpa),
         address = VALUES(address)`,
      [SEED_STUDENTS],
    );
    // Ensure sequential 1, 2, 3... IDs in TiDB (avoid 5-digit AUTO_ID_CACHE jumps)
    const [existingRows] = await pool.query(
      'SELECT id FROM students ORDER BY student_id ASC, id ASC',
    );
    let needsRenumber = existingRows.some((r, idx) => Number(r.id) !== idx + 1);
    if (needsRenumber) {
      // Shift to temporary offset first to avoid primary-key collisions, then assign 1..N
      for (let i = 0; i < existingRows.length; i += 1) {
        await pool.query('UPDATE students SET id = ? WHERE id = ?', [
          1000000 + i + 1,
          existingRows[i].id,
        ]);
      }
      for (let i = 0; i < existingRows.length; i += 1) {
        await pool.query('UPDATE students SET id = ? WHERE id = ?', [
          i + 1,
          1000000 + i + 1,
        ]);
      }
      await pool.query(
        `ALTER TABLE students AUTO_INCREMENT = ${existingRows.length + 1}`,
      );
      console.log(`Renumbered ${existingRows.length} student IDs sequentially (1..${existingRows.length}).`);
    }
    console.log('Seeded initial sample student records (skipped existing duplicates).');
  }

  await getPool().end();
}

run().catch((err) => {
  console.error('Failed to initialize database:', err.message);
  process.exit(1);
});
