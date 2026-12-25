import { getPool, initializeDatabase, isDatabaseConfigured } from '../config/db.js';
import { INITIAL_STUDENTS } from '../../../src/data/initialStudents.js';

const SEED_STUDENTS = INITIAL_STUDENTS.map((s, idx) => [
  idx + 1,
  s.studentId,
  s.fullName,
  s.email,
  s.phone,
  s.department,
  s.year,
  Number(s.gpa),
  s.enrollmentDate,
  s.status,
  s.address,
]);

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
    // Clear and re-seed cleanly with sequential 1..210 IDs
    await pool.query('DELETE FROM students');
    const chunkSize = 50;
    for (let i = 0; i < SEED_STUDENTS.length; i += chunkSize) {
      const chunk = SEED_STUDENTS.slice(i, i + chunkSize);
      await pool.query(
        `INSERT INTO students
         (id, student_id, full_name, email, phone, department, academic_year, gpa, enrollment_date, status, address)
         VALUES ?`,
        [chunk],
      );
    }
    await pool.query(
      `ALTER TABLE students AUTO_INCREMENT = ${SEED_STUDENTS.length + 1}`,
    );
    console.log(
      `Seeded ${SEED_STUDENTS.length} Tamil Nadu students sequentially (IDs 1..${SEED_STUDENTS.length}).`,
    );
  }

  await getPool().end();
}

run().catch((err) => {
  console.error('Failed to initialize database:', err.message);
  process.exit(1);
});
