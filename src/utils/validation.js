/**
 * Validates student registration/edit form fields.
 * Returns an object mapping field names to error messages.
 */
export function validateStudentForm(values, existingStudents = [], editingId = null) {
  const errors = {};

  const fullName = values.fullName.trim();
  const studentId = values.studentId.trim();
  const email = values.email.trim();
  const phone = values.phone.trim();
  const department = values.department.trim();
  const year = values.year.trim();
  const gpaRaw = values.gpa.toString().trim();
  const enrollmentDate = values.enrollmentDate.trim();
  const status = values.status.trim();

  if (!fullName) {
    errors.fullName = 'Full name is required.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (!/^[a-zA-Z\s.'’-]+$/.test(fullName)) {
    errors.fullName = 'Name can only contain letters, spaces, dots, or hyphens.';
  }

  if (!studentId) {
    errors.studentId = 'Student ID is required.';
  } else if (!/^[A-Za-z0-9-]{4,20}$/.test(studentId)) {
    errors.studentId = 'Use 4–20 alphanumeric characters or hyphens (e.g., STU-2026-007).';
  } else {
    const duplicateId = existingStudents.some(
      (s) => s.id !== editingId && s.studentId.toLowerCase() === studentId.toLowerCase(),
    );
    if (duplicateId) {
      errors.studentId = 'This Student ID is already registered.';
    }
  }

  if (!email) {
    errors.email = 'Email address is required.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    errors.email = 'Enter a valid email address (e.g., name@domain.edu).';
  } else {
    const duplicateEmail = existingStudents.some(
      (s) => s.id !== editingId && s.email.toLowerCase() === email.toLowerCase(),
    );
    if (duplicateEmail) {
      errors.email = 'This email is already associated with another student.';
    }
  }

  const digitsOnly = phone.replace(/\D/g, '');
  if (!phone) {
    errors.phone = 'Phone number is required.';
  } else if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone number (10–15 digits).';
  }

  if (!department) {
    errors.department = 'Please select a department.';
  }

  if (!year) {
    errors.year = 'Please select an academic year.';
  }

  if (!gpaRaw) {
    errors.gpa = 'CGPA is required.';
  } else {
    const gpaNum = Number(gpaRaw);
    if (Number.isNaN(gpaNum) || gpaNum < 0 || gpaNum > 10) {
      errors.gpa = 'CGPA must be a number between 0.00 and 10.00.';
    }
  }

  if (!enrollmentDate) {
    errors.enrollmentDate = 'Enrollment date is required.';
  }

  if (!status) {
    errors.status = 'Status is required.';
  }

  return errors;
}

/**
 * Generates the next sequential Student ID such as STU-2026-007.
 */
export function generateNextStudentId(students) {
  let maxNumber = 0;
  for (const student of students) {
    const match = student.studentId.match(/(\d+)$/);
    if (match) {
      const parsed = parseInt(match[1], 10);
      if (parsed > maxNumber) {
        maxNumber = parsed;
      }
    }
  }
  const nextNum = String(maxNumber + 1).padStart(3, '0');
  return `STU-2026-${nextNum}`;
}

/**
 * Returns a clean two-letter monogram for a student or department.
 */
export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ST';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/**
 * Converts a faculty full name like "Dr. Priya Nair" or "P. Ashok" into a short code like "P.N" or "P.A".
 */
export function getFacultyShortcut(name = '') {
  const clean = String(name)
    .replace(/^(Dr\.|Prof\.|Mr\.|Ms\.|Mrs\.)\s*/i, '')
    .trim();
  if (!clean || clean.toLowerCase() === 'break') return clean || '-';
  const parts = clean.split(/[\s.]+/).filter(Boolean);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0].toUpperCase()}.${parts[1][0].toUpperCase()}`;
}

/**
 * Builds a unique legend of faculty shortcuts, full names, and subjects taught from timetable slots.
 */
export function buildFacultyLegend(slots = []) {
  const map = new Map();
  for (const s of slots) {
    if (s.isBreak || !s.faculty || s.faculty === 'Break') continue;
    if (!map.has(s.faculty)) {
      map.set(s.faculty, {
        shortcut: getFacultyShortcut(s.faculty),
        fullName: s.faculty,
        subjects: new Set(),
      });
    }
    if (s.subject) {
      map.get(s.faculty).subjects.add(s.subject.replace(/\s*\(Tutorial \/ Lab\)$/i, ''));
    }
  }
  return Array.from(map.values()).map((entry) => ({
    shortcut: entry.shortcut,
    fullName: entry.fullName,
    subjects: Array.from(entry.subjects),
  }));
}
