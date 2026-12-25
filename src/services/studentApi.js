const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(payload.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.errors = payload.errors || null;
    throw error;
  }

  return payload;
}

export async function fetchStudents() {
  const res = await request('/api/students');
  return res.data || [];
}

export async function createStudent(studentData) {
  const res = await request('/api/students', {
    method: 'POST',
    body: JSON.stringify(studentData),
  });
  return res.data;
}

export async function updateStudentById(id, studentData) {
  const res = await request(`/api/students/${encodeURIComponent(id)}`, {
    method: 'PUT',
    body: JSON.stringify(studentData),
  });
  return res.data;
}

export async function deleteStudentById(id) {
  const res = await request(`/api/students/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });
  return res.data;
}

export async function loginUser({ role, identifier, password }) {
  const res = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ role, identifier, password }),
  });
  return res.data;
}

export async function signupStudent({ fullName, studentId, email }) {
  const res = await request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ fullName, studentId, email }),
  });
  return res.data;
}
