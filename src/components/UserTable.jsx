import { getInitials, ROLE_META, ROLES } from '../data/users';
import {
  CloseIcon,
  EditIcon,
  KeyIcon,
  PlusIcon,
  SearchIcon,
  TrashIcon,
  UsersIcon,
} from './Icons';

export function UserTable({
  users,
  totalCount,
  searchQuery,
  onSearchChange,
  roleFilter,
  onRoleFilterChange,
  onAddClick,
  onEditClick,
  onDeleteClick,
  onClearFilters,
}) {
  const hasActiveFilters = searchQuery.trim() !== '' || roleFilter !== 'All';

  return (
    <section className="table-card" aria-label="Users directory">
      <div className="table-toolbar">
        <div className="toolbar-left">
          <div className="toolbar-heading-row">
            <h2 className="table-title">Users</h2>
            <span className="total-count-pill" data-testid="total-users-count">
              Total Users: {totalCount}
            </span>
            {hasActiveFilters && (
              <span className="filtered-count-pill">
                Showing {users.length} of {totalCount}
              </span>
            )}
          </div>
          <p className="table-subtitle">
            Manage team members, job titles, roles, and access permissions.
          </p>
        </div>

        <div className="toolbar-actions">
          <div className="search-box">
            <SearchIcon className="search-icon" />
            <input
              type="text"
              className="search-input"
              placeholder="Search by name, job title, or role..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search users"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
              >
                <CloseIcon className="icon-xs" />
              </button>
            )}
          </div>

          <button type="button" className="btn btn-primary add-user-btn" onClick={onAddClick}>
            <PlusIcon className="icon-sm" />
            <span>Add User</span>
          </button>
        </div>
      </div>

      <div className="filter-bar">
        <div className="role-filter-pills" role="tablist" aria-label="Filter users by role">
          {['All', ...ROLES].map((role) => (
            <button
              key={role}
              type="button"
              role="tab"
              aria-selected={roleFilter === role}
              className={`filter-pill ${roleFilter === role ? 'active' : ''}`}
              onClick={() => onRoleFilterChange(role)}
            >
              {role === 'All' ? 'All Roles' : role}
            </button>
          ))}
        </div>
      </div>

      {users.length === 0 ? (
        <div className="empty-state" data-testid="empty-state">
          <div className="empty-state-icon">
            <UsersIcon className="icon-lg" />
          </div>
          <h3 className="empty-state-title">
            {totalCount === 0 ? 'No users in your directory' : 'No matching users found'}
          </h3>
          <p className="empty-state-desc">
            {totalCount === 0
              ? 'Get started by adding your first team member to the dashboard.'
              : 'Try adjusting your search query or clearing the active role filter.'}
          </p>
          {totalCount === 0 ? (
            <button type="button" className="btn btn-primary" onClick={onAddClick}>
              <PlusIcon className="icon-sm" />
              <span>Add User</span>
            </button>
          ) : (
            <button type="button" className="btn btn-secondary" onClick={onClearFilters}>
              Clear Filters
            </button>
          )}
        </div>
      ) : (
        <div className="table-scroll">
          <table className="users-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Job Title</th>
                <th>Role</th>
                <th>Permission</th>
                <th className="th-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const meta = ROLE_META[user.role] || ROLE_META.User;
                return (
                  <tr key={user.id} className="user-row">
                    <td>
                      <div className="user-cell">
                        <div className={`user-avatar ${meta.avatarClass}`}>
                          {getInitials(user.name)}
                        </div>
                        <div className="user-identity">
                          <span className="user-name">{user.name}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="job-title">{user.jobTitle}</span>
                    </td>
                    <td>
                      <span className={`role-badge ${meta.badgeClass}`}>
                        <span className="role-dot" />
                        {meta.label}
                      </span>
                    </td>
                    <td>
                      <span className="permission-pill">
                        <KeyIcon className="icon-xs" />
                        <span>{meta.permission}</span>
                      </span>
                    </td>
                    <td className="td-actions">
                      <div className="row-actions">
                        <button
                          type="button"
                          className="action-btn action-edit"
                          onClick={() => onEditClick(user)}
                          aria-label={`Edit ${user.name}`}
                          title="Edit user"
                        >
                          <EditIcon className="icon-sm" />
                          <span className="action-label">Edit</span>
                        </button>
                        <button
                          type="button"
                          className="action-btn action-delete"
                          onClick={() => onDeleteClick(user)}
                          aria-label={`Delete ${user.name}`}
                          title="Delete user"
                        >
                          <TrashIcon className="icon-sm" />
                          <span className="action-label">Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
