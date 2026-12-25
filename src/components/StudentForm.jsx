import { useState } from 'react';
import { CheckCircle2, RotateCcw, Save, UserPlus } from 'lucide-react';
import {
  ACADEMIC_YEARS,
  DEPARTMENTS,
  STUDENT_STATUSES,
} from '../data/initialStudents';
import {
  generateNextStudentId,
  validateStudentForm,
} from '../utils/validation';

function buildEmptyForm(existingStudents) {
  return {
    studentId: generateNextStudentId(existingStudents),
    fullName: '',
    email: '',
    phone: '',
    department: DEPARTMENTS[0],
    year: ACADEMIC_YEARS[0],
    gpa: '',
    enrollmentDate: new Date().toISOString().split('T')[0],
    status: 'Active',
    address: '',
  };
}

/**
 * Controlled student registration and editing form with inline validation.
 */
export default function StudentForm({
  editingStudent,
  existingStudents,
  onSaveStudent,
  onCancelEdit,
  nameInputRef,
}) {
  const [formData, setFormData] = useState(() =>
    editingStudent ? { ...editingStudent } : buildEmptyForm(existingStudents),
  );
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    const nextValues = { ...formData, [name]: value };
    setFormData(nextValues);
    setSubmitError('');

    if (touched[name]) {
      const nextErrors = validateStudentForm(
        nextValues,
        existingStudents,
        editingStudent?.id ?? null,
      );
      setErrors(nextErrors);
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const nextTouched = { ...touched, [name]: true };
    setTouched(nextTouched);

    const nextErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id ?? null,
    );
    setErrors(nextErrors);
  };

  const handleReset = () => {
    if (editingStudent) {
      onCancelEdit();
      return;
    }
    setFormData(buildEmptyForm(existingStudents));
    setErrors({});
    setTouched({});
    setSubmitError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const allTouched = Object.keys(formData).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    setTouched(allTouched);

    const validationErrors = validateStudentForm(
      formData,
      existingStudents,
      editingStudent?.id ?? null,
    );
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const formattedGpa = Number(formData.gpa).toFixed(2);
    setIsSubmitting(true);
    try {
      await onSaveStudent({
        ...formData,
        fullName: formData.fullName.trim(),
        studentId: formData.studentId.trim().toUpperCase(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        gpa: formattedGpa,
      });

      if (!editingStudent) {
        const predictedNext = [
          ...existingStudents,
          { studentId: formData.studentId.trim().toUpperCase() },
        ];
        setFormData(buildEmptyForm(predictedNext));
        setErrors({});
        setTouched({});
      }
    } catch (err) {
      if (err?.errors) {
        setErrors((prev) => ({ ...prev, ...err.errors }));
      }
      setSubmitError(err?.message || 'Unable to save student record.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isEditing = Boolean(editingStudent);

  return (
    <section className="glass-card form-card" aria-labelledby="student-form-heading">
      <div className="card-section-header">
        <div>
          <h2 id="student-form-heading" className="card-title">
            {isEditing ? 'Edit Student' : 'Register Student'}
          </h2>
          <p className="card-subtitle">
            {isEditing
              ? `Updating record for ${editingStudent.studentId}`
              : 'Complete all required fields to enroll a student'}
          </p>
        </div>
        <span className={`mode-badge ${isEditing ? 'mode-edit' : 'mode-new'}`}>
          {isEditing ? 'Edit Mode' : 'New Entry'}
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="student-form">
        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="fullName">
              Full Name <span className="required-star">*</span>
            </label>
            <input
              ref={nameInputRef}
              id="fullName"
              name="fullName"
              type="text"
              placeholder="e.g., Elena Vance"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.fullName && errors.fullName ? 'input-error' : ''}
            />
            {touched.fullName && errors.fullName && (
              <span className="error-text">{errors.fullName}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="studentId">
              Student ID <span className="required-star">*</span>
            </label>
            <input
              id="studentId"
              name="studentId"
              type="text"
              placeholder="STU-2026-007"
              value={formData.studentId}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.studentId && errors.studentId ? 'input-error' : ''}
            />
            {touched.studentId && errors.studentId && (
              <span className="error-text">{errors.studentId}</span>
            )}
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="email">
              Email Address <span className="required-star">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="student@edumint.edu"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.email && errors.email ? 'input-error' : ''}
            />
            {touched.email && errors.email && (
              <span className="error-text">{errors.email}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="phone">
              Phone Number <span className="required-star">*</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="+1 (555) 123-4567"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.phone && errors.phone ? 'input-error' : ''}
            />
            {touched.phone && errors.phone && (
              <span className="error-text">{errors.phone}</span>
            )}
          </div>
        </div>

        <div className="form-row-2">
          <div className="form-field">
            <label htmlFor="department">
              Department <span className="required-star">*</span>
            </label>
            <select
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.department && errors.department ? 'input-error' : ''}
            >
              {DEPARTMENTS.map((dept) => (
                <option key={dept} value={dept}>
                  {dept}
                </option>
              ))}
            </select>
            {touched.department && errors.department && (
              <span className="error-text">{errors.department}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="year">
              Academic Year <span className="required-star">*</span>
            </label>
            <select
              id="year"
              name="year"
              value={formData.year}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.year && errors.year ? 'input-error' : ''}
            >
              {ACADEMIC_YEARS.map((yr) => (
                <option key={yr} value={yr}>
                  {yr}
                </option>
              ))}
            </select>
            {touched.year && errors.year && (
              <span className="error-text">{errors.year}</span>
            )}
          </div>
        </div>

        <div className="form-row-3">
          <div className="form-field">
            <label htmlFor="gpa">
              CGPA (0–10.0) <span className="required-star">*</span>
            </label>
            <input
              id="gpa"
              name="gpa"
              type="number"
              step="0.01"
              min="0"
              max="10"
              placeholder="8.85"
              value={formData.gpa}
              onChange={handleChange}
              onBlur={handleBlur}
              className={touched.gpa && errors.gpa ? 'input-error' : ''}
            />
            {touched.gpa && errors.gpa && (
              <span className="error-text">{errors.gpa}</span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="status">
              Status <span className="required-star">*</span>
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              onBlur={handleBlur}
            >
              {STUDENT_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="enrollmentDate">
              Enrolled <span className="required-star">*</span>
            </label>
            <input
              id="enrollmentDate"
              name="enrollmentDate"
              type="date"
              value={formData.enrollmentDate}
              onChange={handleChange}
              onBlur={handleBlur}
              className={
                touched.enrollmentDate && errors.enrollmentDate ? 'input-error' : ''
              }
            />
            {touched.enrollmentDate && errors.enrollmentDate && (
              <span className="error-text">{errors.enrollmentDate}</span>
            )}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="address">Address (Optional)</label>
          <input
            id="address"
            name="address"
            type="text"
            placeholder="Street, City, State"
            value={formData.address}
            onChange={handleChange}
            onBlur={handleBlur}
          />
        </div>

        {submitError && (
          <div className="error-text" role="alert">
            {submitError}
          </div>
        )}

        <div className="form-actions">
          <button
            type="submit"
            className="btn-mint-primary"
            disabled={isSubmitting}
          >
            {isEditing ? <Save size={16} /> : <UserPlus size={16} />}
            <span>
              {isSubmitting
                ? 'Saving...'
                : isEditing
                  ? 'Update Student'
                  : 'Register Student'}
            </span>
          </button>

          <button
            type="button"
            className="btn-soft-pill"
            onClick={handleReset}
            disabled={isSubmitting}
          >
            <RotateCcw size={15} />
            <span>{isEditing ? 'Cancel' : 'Clear'}</span>
          </button>
        </div>

        <div className="form-footnote">
          <CheckCircle2 size={14} />
          <span>Duplicate IDs and invalid emails are blocked automatically.</span>
        </div>
      </form>
    </section>
  );
}
