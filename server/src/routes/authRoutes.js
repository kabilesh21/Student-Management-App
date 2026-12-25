import { Router } from 'express';
import { getPool, isDatabaseConfigured } from '../config/db.js';
import { mapRowToStudent } from '../utils/studentValidation.js';
import { FACULTY_CLASS_TEACHERS } from '../../../src/data/initialStudents.js';

const router = Router();

/**
 * POST /api/auth/login — Authenticate Admin or Student
 */
router.post('/login', async (req, res, next) => {
  try {
    const { role = 'student', identifier = '', password = '' } = req.body || {};
    const cleanId = String(identifier).trim();
    const cleanPassword = String(password);

    if (!cleanId || !cleanPassword) {
      return res.status(400).json({
        success: false,
        message:
          role === 'student'
            ? 'Email ID and Register Number are required.'
            : 'Email and password are required.',
      });
    }

    if (role === 'admin') {
      const adminEmail = (process.env.ADMIN_EMAIL || 'admin@edumint.edu').toLowerCase();
      const adminPass = process.env.ADMIN_PASSWORD || 'admin123';

      if (
        (cleanId.toLowerCase() === adminEmail || cleanId.toLowerCase() === 'admin') &&
        cleanPassword === adminPass
      ) {
        return res.json({
          success: true,
          data: {
            role: 'admin',
            isFaculty: false,
            department: null,
            name: 'Albert',
            email: adminEmail,
            title: 'Principal & Super Admin',
          },
        });
      }

      // Check 7 Tamil Nadu Class Teacher / Faculty Admin Logins
      const matchedFaculty = FACULTY_CLASS_TEACHERS.find(
        (f) =>
          f.email.toLowerCase() === cleanId.toLowerCase() ||
          f.facultyId.toLowerCase() === cleanId.toLowerCase(),
      );
      if (
        matchedFaculty &&
        (cleanPassword === 'faculty123' || cleanPassword === adminPass)
      ) {
        return res.json({
          success: true,
          data: {
            role: 'admin',
            isFaculty: true,
            department: matchedFaculty.department,
            facultyId: matchedFaculty.facultyId,
            name: matchedFaculty.name,
            email: matchedFaculty.email,
            title: `Class Teacher — ${matchedFaculty.department}`,
          },
        });
      }

      return res.status(401).json({
        success: false,
        message: 'Invalid admin/faculty credentials. Demo: admin@edumint.edu / admin123 or faculty email / faculty123',
      });
    }

    // Student login against TiDB Cloud students table
    if (!isDatabaseConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not configured.',
      });
    }

    const pool = getPool();
    const [rows] = await pool.query(
      'SELECT * FROM students WHERE LOWER(email) = ? OR UPPER(student_id) = ? LIMIT 1',
      [cleanId.toLowerCase(), cleanId.toUpperCase()],
    );

    const studentRow = rows[0];
    if (!studentRow) {
      return res.status(401).json({
        success: false,
        message: 'No registered student found with that Email or Student ID.',
      });
    }

    const defaultStudentPass = process.env.STUDENT_DEMO_PASSWORD || 'student123';
    const storedPass = studentRow.password || defaultStudentPass;
    if (
      cleanPassword.toUpperCase() !== studentRow.student_id.toUpperCase() &&
      cleanPassword !== storedPass &&
      cleanPassword !== defaultStudentPass
    ) {
      return res.status(401).json({
        success: false,
        message: 'Register Number does not match this student Email ID.',
      });
    }

    const student = mapRowToStudent(studentRow);
    return res.json({
      success: true,
      data: {
        role: 'student',
        name: student.fullName,
        email: student.email,
        studentId: student.studentId,
        department: student.department,
        year: student.year,
        student,
      },
    });
  } catch (err) {
    return next(err);
  }
});

/**
 * POST /api/auth/signup — Minimal Student Sign-Up (Name, Email ID, Register Number — No Password)
 */
router.post('/signup', async (req, res, next) => {
  try {
    if (!isDatabaseConfigured()) {
      return res.status(503).json({
        success: false,
        message: 'Database is not configured.',
      });
    }

    const { fullName = '', studentId = '', email = '' } = req.body || {};
    const cleanName = String(fullName).trim();
    const cleanId = String(studentId).trim().toUpperCase();
    const cleanEmail = String(email).trim().toLowerCase();

    if (!cleanName || cleanName.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Full Name must be at least 2 characters.',
      });
    }

    if (!cleanId || !/^[A-Z0-9-]{4,20}$/.test(cleanId)) {
      return res.status(400).json({
        success: false,
        message: 'Register Number must be 4–20 digits or characters (e.g., 922524205066).',
      });
    }

    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(cleanEmail)) {
      return res.status(400).json({
        success: false,
        message: 'A valid Email ID is required.',
      });
    }

    const pool = getPool();
    const [existing] = await pool.query(
      'SELECT student_id, email FROM students WHERE UPPER(student_id) = ? OR LOWER(email) = ? LIMIT 1',
      [cleanId, cleanEmail],
    );

    if (existing.length > 0) {
      const dupField =
        existing[0].student_id.toUpperCase() === cleanId
          ? 'Register Number'
          : 'Email ID';
      return res.status(409).json({
        success: false,
        message: `An account with this ${dupField} already exists. Please sign in instead.`,
      });
    }

    const today = new Date().toISOString().split('T')[0];

    const [[{ nextId }]] = await pool.query(
      'SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM students',
    );

    await pool.query(
      `INSERT INTO students
       (id, student_id, full_name, email, phone, department, academic_year, gpa, enrollment_date, status, address, password)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nextId,
        cleanId,
        cleanName,
        cleanEmail,
        '9000000000',
        'Information Technology',
        '1st Year',
        0.0,
        today,
        'Active',
        'Tamil Nadu',
        cleanId,
      ],
    );

    const [rows] = await pool.query('SELECT * FROM students WHERE id = ?', [
      nextId,
    ]);
    const student = mapRowToStudent(rows[0]);

    return res.status(201).json({
      success: true,
      data: {
        role: 'student',
        name: student.fullName,
        email: student.email,
        studentId: student.studentId,
        department: student.department,
        year: student.year,
        isNewSignup: true,
        student,
      },
    });
  } catch (err) {
    return next(err);
  }
});

export default router;
