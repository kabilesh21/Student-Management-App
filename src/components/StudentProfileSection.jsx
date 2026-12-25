import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bus,
  CheckCircle2,
  Code2,
  FileCheck2,
  FolderLock,
  GraduationCap,
  Home,
  Phone,
  Save,
  Trash2,
  Upload,
  User,
  Users,
} from 'lucide-react';
import {
  DOCUMENT_TYPES,
  LIVING_MODES,
  TAMIL_NADU_DISTRICTS,
  TRANSPORT_MODES,
  calculateProfileCompletion,
} from '../data/studentProfilesData';
import { getInitials } from '../utils/validation';

const PROFILE_TABS = [
  { id: 'personal', label: 'Personal', Icon: User },
  { id: 'contact', label: 'Contact & Address', Icon: Phone },
  { id: 'parent', label: 'Parent Details', Icon: Users },
  { id: 'education', label: '10th / 11th / 12th', Icon: GraduationCap },
  { id: 'living', label: 'Living & Transport', Icon: Home },
  { id: 'coding', label: 'Coding & ABC ID', Icon: Code2 },
  { id: 'documents', label: 'Document Vault', Icon: FolderLock },
];

export default function StudentProfileSection({
  student,
  profile,
  initialSubTab = 'personal',
  profileAvatar,
  onSaveProfile,
  onBackToDashboard,
}) {
  const [subTab, setSubTab] = useState(initialSubTab);
  const [draft, setDraft] = useState(profile);
  const [savedNotice, setSavedNotice] = useState('');

  const completion = useMemo(() => calculateProfileCompletion(draft), [draft]);

  const updateField = (section, field, value) => {
    setDraft((prev) => ({
      ...prev,
      [section]: {
        ...(prev?.[section] || {}),
        [field]: value,
      },
    }));
  };

  const handleSave = (e) => {
    e?.preventDefault();
    onSaveProfile(draft);
    setSavedNotice('Profile saved! Completion updated.');
    setTimeout(() => setSavedNotice(''), 2800);
  };

  const handleDocumentUpload = (docKey, event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const sizeKb = Math.max(1, Math.round(file.size / 1024));
    const docEntry = {
      fileName: file.name,
      uploadedAt: new Date().toISOString().split('T')[0],
      size: `${sizeKb} KB`,
      status: 'Uploaded',
    };
    const nextDraft = {
      ...draft,
      documents: {
        ...(draft?.documents || {}),
        [docKey]: docEntry,
      },
    };
    setDraft(nextDraft);
    onSaveProfile(nextDraft);
    setSavedNotice(`${file.name} uploaded to Official Document Vault.`);
    setTimeout(() => setSavedNotice(''), 2800);
    event.target.value = '';
  };

  const handleRemoveDocument = (docKey) => {
    const nextDraft = {
      ...draft,
      documents: {
        ...(draft?.documents || {}),
        [docKey]: null,
      },
    };
    setDraft(nextDraft);
    onSaveProfile(nextDraft);
  };

  return (
    <section className="overview-container" aria-label="Complete Student Profile">
      <div className="glass-card overview-panel">
        <div className="card-section-header">
          <div className="modal-profile-head">
            {profileAvatar ? (
              <img
                src={profileAvatar}
                alt={student?.fullName || 'Student'}
                className="modal-avatar"
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="modal-avatar" aria-hidden="true">
                {getInitials(draft?.personal?.fullName || student?.fullName || 'ST')}
              </div>
            )}
            <div>
              <h2 className="card-title">
                {draft?.personal?.fullName || student?.fullName || 'Student Profile'}
              </h2>
              <p className="card-subtitle">
                Register No: <strong>{student?.studentId}</strong> &bull; {student?.department} &bull; {student?.year}
              </p>
            </div>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className="btn-soft-pill btn-sm"
              onClick={onBackToDashboard}
            >
              <ArrowLeft size={14} />
              <span>Dashboard</span>
            </button>
            <button
              type="button"
              className="btn-mint-primary btn-sm"
              onClick={handleSave}
            >
              <Save size={14} />
              <span>Save Profile</span>
            </button>
          </div>
        </div>

        {/* Profile Completion Meter */}
        <div className="profile-completion-card">
          <div className="profile-completion-top">
            <div>
              <strong>Profile Completion: {completion.percentage}%</strong>
              <p className="card-subtitle">
                {completion.percentage === 100
                  ? 'All 7 sections and required documents are complete!'
                  : `Missing: ${completion.missingSections.join(', ')}`}
              </p>
            </div>
            <span className="status-badge badge-active">
              {completion.completedSections}/{completion.totalSections} Sections Complete
            </span>
          </div>
          <div className="profile-progress-track" style={{ height: 10 }}>
            <div
              className="profile-progress-fill"
              style={{ width: `${completion.percentage}%` }}
            />
          </div>
        </div>

        {savedNotice && (
          <div className="toast-banner" style={{ position: 'static', marginTop: 12 }}>
            <CheckCircle2 size={16} />
            <span>{savedNotice}</span>
          </div>
        )}

        {/* Section Tabs */}
        <div className="profile-subtabs" role="tablist" aria-label="Profile Sections">
          {PROFILE_TABS.map((tab) => {
            const TabIcon = tab.Icon;
            const score = completion.sectionScores[tab.id] ?? 0;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={subTab === tab.id}
                className={`profile-subtab-btn ${subTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setSubTab(tab.id)}
              >
                <TabIcon size={14} />
                <span>{tab.label}</span>
                <span className="subtab-pct">{score}%</span>
              </button>
            );
          })}
        </div>
      </div>

      <form onSubmit={handleSave} className="glass-card overview-panel">
        {subTab === 'personal' && (
          <div className="student-form">
            <h3 className="card-title">Personal Details</h3>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="profName">Full Name</label>
                <input
                  id="profName"
                  type="text"
                  value={draft.personal?.fullName || ''}
                  onChange={(e) => updateField('personal', 'fullName', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="profRegNo">Register Number</label>
                <input
                  id="profRegNo"
                  type="text"
                  value={draft.personal?.registerNumber || student?.studentId || ''}
                  readOnly
                />
              </div>
              <div className="form-field">
                <label htmlFor="profDob">Date of Birth</label>
                <input
                  id="profDob"
                  type="date"
                  value={draft.personal?.dob || ''}
                  onChange={(e) => updateField('personal', 'dob', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="profGender">Gender</label>
                <select
                  id="profGender"
                  value={draft.personal?.gender || ''}
                  onChange={(e) => updateField('personal', 'gender', e.target.value)}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="profBlood">Blood Group</label>
                <select
                  id="profBlood"
                  value={draft.personal?.bloodGroup || ''}
                  onChange={(e) => updateField('personal', 'bloodGroup', e.target.value)}
                >
                  <option value="">Select Blood Group</option>
                  {['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'].map((bg) => (
                    <option key={bg} value={bg}>
                      {bg}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="profCommunity">Community Category (TN)</label>
                <select
                  id="profCommunity"
                  value={draft.personal?.community || ''}
                  onChange={(e) => updateField('personal', 'community', e.target.value)}
                >
                  <option value="">Select Community</option>
                  {['OC', 'BC', 'BCM', 'MBC', 'SC', 'SCA', 'ST'].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="profNationality">Nationality</label>
                <input
                  id="profNationality"
                  type="text"
                  value={draft.personal?.nationality || 'Indian'}
                  onChange={(e) => updateField('personal', 'nationality', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="profAadhaar">Aadhaar (Last 4 Digits)</label>
                <input
                  id="profAadhaar"
                  type="text"
                  maxLength={4}
                  placeholder="4210"
                  value={draft.personal?.aadhaarLast4 || ''}
                  onChange={(e) => updateField('personal', 'aadhaarLast4', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {subTab === 'contact' && (
          <div className="student-form">
            <h3 className="card-title">Contact, Emergency &amp; Tamil Nadu Postal Address</h3>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contEmail">Email ID</label>
                <input
                  id="contEmail"
                  type="email"
                  value={draft.contact?.email || ''}
                  onChange={(e) => updateField('contact', 'email', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contPhone">Mobile Number</label>
                <input
                  id="contPhone"
                  type="tel"
                  placeholder="+91 98401 23456"
                  value={draft.contact?.phone || ''}
                  onChange={(e) => updateField('contact', 'phone', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contEmerName">Emergency Contact Name</label>
                <input
                  id="contEmerName"
                  type="text"
                  placeholder="Parent / Guardian Name"
                  value={draft.contact?.emergencyContactName || ''}
                  onChange={(e) =>
                    updateField('contact', 'emergencyContactName', e.target.value)
                  }
                />
              </div>
              <div className="form-field">
                <label htmlFor="contEmerPhone">Emergency Contact Number</label>
                <input
                  id="contEmerPhone"
                  type="tel"
                  placeholder="+91 94430 10200"
                  value={draft.contact?.emergencyPhone || ''}
                  onChange={(e) => updateField('contact', 'emergencyPhone', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="contDistrict">Tamil Nadu District</label>
                <select
                  id="contDistrict"
                  value={draft.contact?.district || ''}
                  onChange={(e) => updateField('contact', 'district', e.target.value)}
                >
                  <option value="">Select District</option>
                  {TAMIL_NADU_DISTRICTS.map((dist) => (
                    <option key={dist} value={dist}>
                      {dist}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="contPincode">Postal Pincode</label>
                <input
                  id="contPincode"
                  type="text"
                  maxLength={6}
                  placeholder="600020"
                  value={draft.contact?.pincode || ''}
                  onChange={(e) => updateField('contact', 'pincode', e.target.value)}
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="contPermAddr">Permanent Address (Tamil Nadu)</label>
              <input
                id="contPermAddr"
                type="text"
                placeholder="Door No, Street, Locality, City, Tamil Nadu"
                value={draft.contact?.permanentAddress || ''}
                onChange={(e) => updateField('contact', 'permanentAddress', e.target.value)}
              />
            </div>
            <div className="form-field">
              <label htmlFor="contPostalAddr">Postal / Communication Address</label>
              <input
                id="contPostalAddr"
                type="text"
                placeholder="Postal address for official university correspondence"
                value={draft.contact?.postalAddress || ''}
                onChange={(e) => updateField('contact', 'postalAddress', e.target.value)}
              />
            </div>
          </div>
        )}

        {subTab === 'parent' && (
          <div className="student-form">
            <h3 className="card-title">Parent / Guardian Details</h3>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="parFather">Father / Guardian Name</label>
                <input
                  id="parFather"
                  type="text"
                  placeholder="Subramanian R"
                  value={draft.parent?.fatherName || ''}
                  onChange={(e) => updateField('parent', 'fatherName', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="parMother">Mother Name</label>
                <input
                  id="parMother"
                  type="text"
                  placeholder="Lakshmi Subramanian"
                  value={draft.parent?.motherName || ''}
                  onChange={(e) => updateField('parent', 'motherName', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="parPhone">Parent Contact Number</label>
                <input
                  id="parPhone"
                  type="tel"
                  placeholder="+91 98400 21400"
                  value={draft.parent?.parentPhone || ''}
                  onChange={(e) => updateField('parent', 'parentPhone', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="parId">Parent ID / Ration / Aadhaar Ref</label>
                <input
                  id="parId"
                  type="text"
                  placeholder="TN-PID-4820"
                  value={draft.parent?.parentIdNumber || ''}
                  onChange={(e) => updateField('parent', 'parentIdNumber', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="parOcc">Formal Occupation</label>
                <input
                  id="parOcc"
                  type="text"
                  placeholder="e.g., Senior Engineer, TNEB / School Teacher"
                  value={draft.parent?.occupation || ''}
                  onChange={(e) => updateField('parent', 'occupation', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="parIncome">Annual Family Income</label>
                <input
                  id="parIncome"
                  type="text"
                  placeholder="₹8,40,000"
                  value={draft.parent?.annualIncome || ''}
                  onChange={(e) => updateField('parent', 'annualIncome', e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        {subTab === 'education' && (
          <div className="student-form">
            <h3 className="card-title">Education History (10th, 11th &amp; 12th)</h3>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="edu10School">10th Standard (SSLC) School Name</label>
                <input
                  id="edu10School"
                  type="text"
                  placeholder="School Name"
                  value={draft.education?.tenthSchool || ''}
                  onChange={(e) => updateField('education', 'tenthSchool', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="edu10Board">10th Board &amp; Marks / %</label>
                <div className="form-row-2">
                  <select
                    id="edu10Board"
                    value={draft.education?.tenthBoard || 'TN State Board'}
                    onChange={(e) => updateField('education', 'tenthBoard', e.target.value)}
                  >
                    <option value="TN State Board">TN State Board</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                  </select>
                  <input
                    type="text"
                    placeholder="92.4%"
                    value={draft.education?.tenthPercentage || ''}
                    onChange={(e) =>
                      updateField('education', 'tenthPercentage', e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="edu11School">11th Standard School Name</label>
                <input
                  id="edu11School"
                  type="text"
                  placeholder="11th School Name"
                  value={draft.education?.eleventhSchool || ''}
                  onChange={(e) =>
                    updateField('education', 'eleventhSchool', e.target.value)
                  }
                />
              </div>
              <div className="form-field">
                <label htmlFor="edu11Pct">11th Percentage / Marks</label>
                <input
                  id="edu11Pct"
                  type="text"
                  placeholder="88.5%"
                  value={draft.education?.eleventhPercentage || ''}
                  onChange={(e) =>
                    updateField('education', 'eleventhPercentage', e.target.value)
                  }
                />
              </div>

              <div className="form-field">
                <label htmlFor="edu12School">12th Standard (HSC) School Name</label>
                <input
                  id="edu12School"
                  type="text"
                  placeholder="Higher Secondary School Name"
                  value={draft.education?.twelfthSchool || ''}
                  onChange={(e) =>
                    updateField('education', 'twelfthSchool', e.target.value)
                  }
                />
              </div>
              <div className="form-field">
                <label htmlFor="edu12Board">12th Board &amp; Marks / %</label>
                <div className="form-row-2">
                  <select
                    id="edu12Board"
                    value={draft.education?.twelfthBoard || 'TN State Board'}
                    onChange={(e) =>
                      updateField('education', 'twelfthBoard', e.target.value)
                    }
                  >
                    <option value="TN State Board">TN State Board</option>
                    <option value="CBSE">CBSE</option>
                    <option value="ICSE">ICSE</option>
                  </select>
                  <input
                    type="text"
                    placeholder="94.2%"
                    value={draft.education?.twelfthPercentage || ''}
                    onChange={(e) =>
                      updateField('education', 'twelfthPercentage', e.target.value)
                    }
                  />
                </div>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="eduLocation">Where You Studied (City / District, Tamil Nadu)</label>
              <input
                id="eduLocation"
                type="text"
                placeholder="e.g., Adyar, Chennai, Tamil Nadu"
                value={draft.education?.studiedLocation || ''}
                onChange={(e) =>
                  updateField('education', 'studiedLocation', e.target.value)
                }
              />
            </div>
          </div>
        )}

        {subTab === 'living' && (
          <div className="student-form">
            <h3 className="card-title">Living Arrangement &amp; Transport Mode</h3>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="livMode">Living Details</label>
                <select
                  id="livMode"
                  value={draft.living?.livingMode || ''}
                  onChange={(e) => updateField('living', 'livingMode', e.target.value)}
                >
                  <option value="">Select Living Mode</option>
                  {LIVING_MODES.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label htmlFor="transMode">Transport Mode</label>
                <div className="input-with-icon">
                  <Bus size={15} className="input-leading-icon" aria-hidden="true" />
                  <select
                    id="transMode"
                    style={{ paddingLeft: 34 }}
                    value={draft.living?.transportMode || ''}
                    onChange={(e) =>
                      updateField('living', 'transportMode', e.target.value)
                    }
                  >
                    <option value="">Select Transport Mode</option>
                    {TRANSPORT_MODES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="livDetails">Hostel Block / Out-Staying PG / Home Details</label>
              <input
                id="livDetails"
                type="text"
                placeholder="Hostel Block & Room No or PG / Home Address"
                value={draft.living?.hostelOrPgDetails || ''}
                onChange={(e) =>
                  updateField('living', 'hostelOrPgDetails', e.target.value)
                }
              />
            </div>

            <div className="form-field">
              <label htmlFor="transDetails">Bus Route / Metro Pass / Vehicle Details</label>
              <input
                id="transDetails"
                type="text"
                placeholder="e.g., College Bus Route #12 or MTC Student Pass"
                value={draft.living?.transportDetails || ''}
                onChange={(e) =>
                  updateField('living', 'transportDetails', e.target.value)
                }
              />
            </div>
          </div>
        )}

        {subTab === 'coding' && (
          <div className="student-form">
            <h3 className="card-title">Connected Coding, ABC ID &amp; Memberships</h3>
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="codGithub">GitHub ID / Profile URL</label>
                <input
                  id="codGithub"
                  type="url"
                  placeholder="https://github.com/username"
                  value={draft.coding?.githubId || ''}
                  onChange={(e) => updateField('coding', 'githubId', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="codLeet">LeetCode ID / Profile URL</label>
                <input
                  id="codLeet"
                  type="url"
                  placeholder="https://leetcode.com/u/username"
                  value={draft.coding?.leetcodeId || ''}
                  onChange={(e) => updateField('coding', 'leetcodeId', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="codLinkedin">LinkedIn ID / Profile URL</label>
                <input
                  id="codLinkedin"
                  type="url"
                  placeholder="https://linkedin.com/in/username"
                  value={draft.coding?.linkedinId || ''}
                  onChange={(e) => updateField('coding', 'linkedinId', e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="codAbc">ABC ID (Academic Bank of Credits)</label>
                <input
                  id="codAbc"
                  type="text"
                  placeholder="ABC-TN-2026-XXXX"
                  value={draft.coding?.abcId || ''}
                  onChange={(e) => updateField('coding', 'abcId', e.target.value)}
                />
              </div>
            </div>
            <div className="form-field">
              <label htmlFor="codMember">Professional Memberships &amp; Clubs</label>
              <input
                id="codMember"
                type="text"
                placeholder="e.g., IEEE Student Branch, ACM, CSI, NSS"
                value={draft.coding?.memberships || ''}
                onChange={(e) => updateField('coding', 'memberships', e.target.value)}
              />
            </div>
          </div>
        )}

        {subTab === 'documents' && (
          <div className="student-form">
            <h3 className="card-title">Official Document Vault (10th, 11th, 12th &amp; Community Certificate)</h3>
            <p className="card-subtitle">
              Upload scanned PDF or image copies of your official certificates for verification.
            </p>
            <div className="doc-vault-grid">
              {DOCUMENT_TYPES.map((doc) => {
                const uploaded = draft.documents?.[doc.key];
                return (
                  <div key={doc.key} className="doc-vault-card">
                    <div className="doc-vault-info">
                      <div className="doc-vault-title-row">
                        <FileCheck2 size={16} />
                        <strong>{doc.label}</strong>
                        {doc.required && (
                          <span className="status-badge badge-leave">Required</span>
                        )}
                      </div>
                      {uploaded ? (
                        <p className="doc-vault-meta">
                          {uploaded.fileName} &bull; {uploaded.size} &bull; {uploaded.uploadedAt}
                        </p>
                      ) : (
                        <p className="doc-vault-meta">No file uploaded yet</p>
                      )}
                    </div>

                    <div className="card-actions">
                      {uploaded && (
                        <span className="status-badge badge-active">
                          {uploaded.status}
                        </span>
                      )}
                      <label className="btn-soft-pill btn-sm" style={{ cursor: 'pointer' }}>
                        <Upload size={13} />
                        <span>{uploaded ? 'Replace' : 'Upload'}</span>
                        <input
                          type="file"
                          accept=".pdf,image/*"
                          style={{ display: 'none' }}
                          onChange={(e) => handleDocumentUpload(doc.key, e)}
                        />
                      </label>
                      {uploaded && (
                        <button
                          type="button"
                          className="btn-card-pill btn-card-delete"
                          onClick={() => handleRemoveDocument(doc.key)}
                          aria-label={`Remove ${doc.label}`}
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div className="card-actions" style={{ marginTop: 16 }}>
          <button type="submit" className="btn-mint-primary">
            <Save size={15} />
            <span>Save All Changes</span>
          </button>
        </div>
      </form>
    </section>
  );
}
