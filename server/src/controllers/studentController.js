import { getPool } from '../config/db.js';
import {
  mapRowToStudent,
  validateStudentPayload,
} from '../utils/studentValidation.js';

function isNumericId(value) {
  return /^\d+$/.test(String(value));
}

async function findStudentRow(pool, identifier) {
  const query = isNumericId(identifier)
    ? 'SELECT * FROM students WHERE id = ? LIMIT 1'
    : 'SELECT * FROM students WHERE student_id = ? LIMIT 1';
  const param = isNumericId(identifier)
    ? Number(identifier)
    : String(identifier).trim().toUpperCase();

  const [rows] = await pool.query(query, [param]);
  return rows[0] || null;
}

/**
 * POST /api/students — Register a new student
 */
export async function registerStudent(req, res, next) {
  try {
    const { errors, data } = validateStudentPayload(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const pool = getPool();

    const [duplicates] = await pool.query(
      'SELECT student_id, email FROM students WHERE student_id = ? OR email = ? LIMIT 1',
      [data.studentId, data.email],
    );

    if (duplicates.length > 0) {
      const existing = duplicates[0];
      const fieldErrors = {};
      if (existing.student_id.toUpperCase() === data.studentId) {
        fieldErrors.studentId = 'This Student ID is already registered.';
      }
      if (existing.email.toLowerCase() === data.email) {
        fieldErrors.email = 'This email is already associated with another student.';
      }
      return res.status(409).json({
        success: false,
        message: 'Duplicate student ID or email.',
        errors: fieldErrors,
      });
    }

    const [[{ nextId }]] = await pool.query(
      'SELECT COALESCE(MAX(id), 0) + 1 AS nextId FROM students',
    );

    await pool.query(
      `INSERT INTO students
       (id, student_id, full_name, email, phone, department, academic_year, gpa, enrollment_date, status, address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        nextId,
        data.studentId,
        data.fullName,
        data.email,
        data.phone,
        data.department,
        data.year,
        data.gpa,
        data.enrollmentDate,
        data.status,
        data.address,
      ],
    );

    const created = await findStudentRow(pool, nextId);
    return res.status(201).json({
      success: true,
      message: 'Student registered successfully.',
      data: mapRowToStudent(created),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/students — Retrieve all students (supports ?search=&department=&status=)
 */
export async function getAllStudents(req, res, next) {
  try {
    const pool = getPool();
    const { search = '', department = '', status = '' } = req.query;

    const conditions = [];
    const params = [];

    const trimmedSearch = String(search).trim();
    if (trimmedSearch) {
      const likeTerm = `%${trimmedSearch}%`;
      conditions.push(
        '(full_name LIKE ? OR student_id LIKE ? OR email LIKE ? OR department LIKE ?)',
      );
      params.push(likeTerm, likeTerm, likeTerm, likeTerm);
    }

    const trimmedDept = String(department).trim();
    if (trimmedDept && trimmedDept !== 'All') {
      conditions.push('department = ?');
      params.push(trimmedDept);
    }

    const trimmedStatus = String(status).trim();
    if (trimmedStatus && trimmedStatus !== 'All') {
      conditions.push('status = ?');
      params.push(trimmedStatus);
    }

    const whereClause =
      conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

    const [rows] = await pool.query(
      `SELECT * FROM students ${whereClause} ORDER BY created_at DESC, id DESC`,
      params,
    );

    return res.json({
      success: true,
      count: rows.length,
      data: rows.map(mapRowToStudent),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * GET /api/students/:id — Retrieve a single student by numeric id or studentId
 */
export async function getStudentById(req, res, next) {
  try {
    const pool = getPool();
    const student = await findStudentRow(pool, req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    return res.json({
      success: true,
      data: mapRowToStudent(student),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * PUT /api/students/:id — Update an existing student record
 */
export async function updateStudent(req, res, next) {
  try {
    const pool = getPool();
    const existing = await findStudentRow(pool, req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    const { errors, data } = validateStudentPayload(req.body);
    if (Object.keys(errors).length > 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed.',
        errors,
      });
    }

    const [duplicates] = await pool.query(
      `SELECT id, student_id, email FROM students
       WHERE id <> ? AND (student_id = ? OR email = ?) LIMIT 1`,
      [existing.id, data.studentId, data.email],
    );

    if (duplicates.length > 0) {
      const conflict = duplicates[0];
      const fieldErrors = {};
      if (conflict.student_id.toUpperCase() === data.studentId) {
        fieldErrors.studentId = 'This Student ID is already registered.';
      }
      if (conflict.email.toLowerCase() === data.email) {
        fieldErrors.email = 'This email is already associated with another student.';
      }
      return res.status(409).json({
        success: false,
        message: 'Duplicate student ID or email.',
        errors: fieldErrors,
      });
    }

    await pool.query(
      `UPDATE students
       SET student_id = ?, full_name = ?, email = ?, phone = ?, department = ?,
           academic_year = ?, gpa = ?, enrollment_date = ?, status = ?, address = ?
       WHERE id = ?`,
      [
        data.studentId,
        data.fullName,
        data.email,
        data.phone,
        data.department,
        data.year,
        data.gpa,
        data.enrollmentDate,
        data.status,
        data.address,
        existing.id,
      ],
    );

    const updated = await findStudentRow(pool, existing.id);
    return res.json({
      success: true,
      message: 'Student updated successfully.',
      data: mapRowToStudent(updated),
    });
  } catch (err) {
    return next(err);
  }
}

/**
 * DELETE /api/students/:id — Delete a student record
 */
export async function deleteStudent(req, res, next) {
  try {
    const pool = getPool();
    const existing = await findStudentRow(pool, req.params.id);

    if (!existing) {
      return res.status(404).json({
        success: false,
        message: 'Student not found.',
      });
    }

    await pool.query('DELETE FROM students WHERE id = ?', [existing.id]);

    return res.json({
      success: true,
      message: 'Student deleted successfully.',
      data: mapRowToStudent(existing),
    });
  } catch (err) {
    return next(err);
  }
}
