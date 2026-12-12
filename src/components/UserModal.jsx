import { useEffect, useState } from 'react';
import { ROLE_META, ROLES } from '../data/users';
import { CloseIcon } from './Icons';

export function UserModal({ mode, user, onClose, onSave }) {
  const isEdit = mode === 'edit' && Boolean(user);
  const [name, setName] = useState(() => (isEdit ? user.name || '' : ''));
  const [jobTitle, setJobTitle] = useState(() => (isEdit ? user.jobTitle || '' : ''));
  const [role, setRole] = useState(() =>
    isEdit && ROLES.includes(user.role) ? user.role : 'User'
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedJob = jobTitle.trim();
    const nextErrors = {};

    if (!trimmedName) {
      nextErrors.name = 'Name is required.';
    }
    if (!trimmedJob) {
      nextErrors.jobTitle = 'Job Title is required.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSave({
      name: trimmedName,
      jobTitle: trimmedJob,
      role,
    });
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="user-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <div className="modal-header">
          <div>
            <h2 id="user-modal-title" className="modal-title">
              {isEdit ? 'Edit User' : 'Add New User'}
            </h2>
            <p className="modal-subtitle">
              {isEdit
                ? 'Update user profile details and access level.'
                : 'Create a new team member and assign a role.'}
            </p>
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <CloseIcon className="icon-sm" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form" noValidate>
          <div className="form-group">
            <label htmlFor="user-name" className="form-label">
              Name
            </label>
            <input
              id="user-name"
              type="text"
              className={`form-input ${errors.name ? 'input-error' : ''}`}
              placeholder="e.g. Dilshodbek Muminov"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
              }}
              autoFocus
            />
            {errors.name && <span className="error-text">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="user-job" className="form-label">
              Job Title
            </label>
            <input
              id="user-job"
              type="text"
              className={`form-input ${errors.jobTitle ? 'input-error' : ''}`}
              placeholder="e.g. Frontend Developer"
              value={jobTitle}
              onChange={(e) => {
                setJobTitle(e.target.value);
                if (errors.jobTitle) {
                  setErrors((prev) => ({ ...prev, jobTitle: undefined }));
                }
              }}
            />
            {errors.jobTitle && <span className="error-text">{errors.jobTitle}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="user-role" className="form-label">
              Role
            </label>
            <select
              id="user-role"
              className="form-input form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              {ROLES.map((roleOption) => (
                <option key={roleOption} value={roleOption}>
                  {roleOption}
                </option>
              ))}
            </select>

            <div className="role-selector-cards" role="radiogroup" aria-label="Role selection">
              {ROLES.map((roleOption) => {
                const meta = ROLE_META[roleOption];
                const selected = role === roleOption;
                return (
                  <button
                    key={roleOption}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    className={`role-option-card ${selected ? 'selected' : ''}`}
                    onClick={() => setRole(roleOption)}
                  >
                    <span className={`role-badge ${meta.badgeClass}`}>{meta.label}</span>
                    <span className="role-option-perm">{meta.permission}</span>
                  </button>
                );
              })}
            </div>
            <p className="field-hint">{ROLE_META[role]?.description}</p>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Save Changes' : 'Add User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
