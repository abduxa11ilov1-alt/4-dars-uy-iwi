import { useEffect } from 'react';
import { getInitials, ROLE_META } from '../data/users';
import { AlertTriangleIcon, CloseIcon } from './Icons';

export function DeleteConfirmModal({ isOpen, user, onCancel, onConfirm }) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onCancel();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen || !user) return null;

  const meta = ROLE_META[user.role] || ROLE_META.User;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="modal-card modal-card-sm">
        <div className="modal-header modal-header-danger">
          <div className="danger-icon-wrap">
            <AlertTriangleIcon className="icon-md" />
          </div>
          <button
            type="button"
            className="icon-close-btn"
            onClick={onCancel}
            aria-label="Close modal"
          >
            <CloseIcon className="icon-sm" />
          </button>
        </div>

        <div className="delete-modal-body">
          <h2 id="delete-modal-title" className="modal-title">
            Delete User
          </h2>
          <p className="delete-confirm-text">Are you sure you want to delete this user?</p>

          <div className="delete-user-preview">
            <div className={`user-avatar ${meta.avatarClass}`}>
              {getInitials(user.name)}
            </div>
            <div className="delete-user-info">
              <div className="delete-user-name">{user.name}</div>
              <div className="delete-user-job">{user.jobTitle}</div>
            </div>
            <span className={`role-badge ${meta.badgeClass}`}>{meta.label}</span>
          </div>
        </div>

        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
}
