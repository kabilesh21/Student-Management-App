const ALLOWED_STATUSES = new Set(['Active', 'On Leave', 'Graduated']);

/**
 * Validates and normalizes incoming student request payloads.
 * Returns { errors, data }.
 */
export function validateStudentPayload(body = {}) {
  const errors = {};

  const studentId = String(body.studentId ?? '').trim().toUpperCase();
  const fullName = String(body.fullName ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();
  const phone = String(body.phone ?? '').trim();
  const department = String(body.department ?? '').trim();
  const year = String(body.year ?? body.academicYear ?? '').trim();
  const gpaRaw = body.gpa;
  const enrollmentDate = String(body.enrollmentDate ?? '').trim();
  const status = String(body.status ?? 'Active').trim();
  const address = String(body.address ?? '').trim();

  if (!fullName || fullName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  } else if (fullName.length > 120) {
    errors.fullName = 'Full name must be 120 characters or fewer.';
  } else if (!/^[a-zA-Z\s.'’-]+$/.test(fullName)) {
    errors.fullName = 'Full name contains invalid characters.';
  }

  if (!studentId || !/^[A-Z0-9-]{4,20}$/.test(studentId)) {
    errors.studentId =
      'Student ID must be 4–20 alphanumeric characters or hyphens (e.g., STU-2026-007).';
  }

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'A valid email address is required.';
  }

  const digits = phone.replace(/\D/g, '');
  if (!phone || digits.length < 10 || digits.length > 15) {
    errors.phone = 'A valid phone number (10–15 digits) is required.';
  }

  if (!department) {
    errors.department = 'Department is required.';
  }

  if (!year) {
    errors.year = 'Academic year is required.';
  }

  const gpaNum = Number(gpaRaw);
  if (gpaRaw === undefined || gpaRaw === null || gpaRaw === '' || Number.isNaN(gpaNum)) {
    errors.gpa = 'CGPA is required.';
  } else if (gpaNum < 0 || gpaNum > 10) {
    errors.gpa = 'CGPA must be between 0.00 and 10.00.';
  }

  if (!enrollmentDate || !/^\d{4}-\d{2}-\d{2}$/.test(enrollmentDate)) {
    errors.enrollmentDate = 'Enrollment date must be in YYYY-MM-DD format.';
  }

  if (!ALLOWED_STATUSES.has(status)) {
    errors.status = 'Status must be Active, On Leave, or Graduated.';
  }

  if (address.length > 255) {
    errors.address = 'Address must be 255 characters or fewer.';
  }

  return {
    errors,
    data: {
      studentId,
      fullName,
      email,
      phone,
      department,
      year,
      gpa: Number.isNaN(gpaNum) ? 0 : Number(gpaNum.toFixed(2)),
      enrollmentDate,
      status,
      address,
    },
  };
}

/**
 * Formats a MySQL row into the camelCase JSON object expected by the React client.
 */
export function mapRowToStudent(row) {
  const dateVal =
    row.enrollment_date instanceof Date
      ? row.enrollment_date.toISOString().split('T')[0]
      : String(row.enrollment_date ?? '').slice(0, 10);

  return {
    id: String(row.id),
    studentId: row.student_id,
    fullName: row.full_name,
    email: row.email,
    phone: row.phone,
    department: row.department,
    year: row.academic_year,
    gpa: Number(row.gpa).toFixed(2),
    enrollmentDate: dateVal,
    status: row.status,
    address: row.address || '',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
