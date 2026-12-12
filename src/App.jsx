import { useEffect, useMemo, useState } from 'react';
import { DeleteConfirmModal } from './components/DeleteConfirmModal';
import {
  CheckCircleIcon,
  DashboardLogoIcon,
  ShieldIcon,
  UserPlusIcon,
  UsersIcon,
} from './components/Icons';
import { UserModal } from './components/UserModal';
import { UserTable } from './components/UserTable';
import { loadUsers, ROLE_META, saveUsers } from './data/users';

export default function App() {
  const [users, setUsers] = useState(() => loadUsers());
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');

  const [userModalState, setUserModalState] = useState({
    isOpen: false,
    mode: 'add',
    user: null,
  });
  const [userToDelete, setUserToDelete] = useState(null);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveUsers(users);
  }, [users]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message) => {
    setToast({ id: Date.now(), message });
  };

  const stats = useMemo(() => {
    return users.reduce(
      (acc, user) => {
        acc.total += 1;
        if (user.role === 'Admin') acc.admins += 1;
        else if (user.role === 'Moderator') acc.moderators += 1;
        else acc.standard += 1;
        return acc;
      },
      { total: 0, admins: 0, moderators: 0, standard: 0 }
    );
  }, [users]);

  const filteredUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return users.filter((user) => {
      const matchesRole = roleFilter === 'All' || user.role === roleFilter;
      if (!matchesRole) return false;
      if (!query) return true;
      const permission = ROLE_META[user.role]?.permission || '';
      return (
        user.name.toLowerCase().includes(query) ||
        user.jobTitle.toLowerCase().includes(query) ||
        user.role.toLowerCase().includes(query) ||
        permission.toLowerCase().includes(query)
      );
    });
  }, [users, searchQuery, roleFilter]);

  const handleOpenAddModal = () => {
    setUserModalState({ isOpen: true, mode: 'add', user: null });
  };

  const handleOpenEditModal = (user) => {
    setUserModalState({ isOpen: true, mode: 'edit', user });
  };

  const handleCloseUserModal = () => {
    setUserModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleSaveUser = (formData) => {
    if (userModalState.mode === 'edit' && userModalState.user) {
      const targetId = userModalState.user.id;
      setUsers((prev) =>
        prev.map((u) => (u.id === targetId ? { ...u, ...formData } : u))
      );
      showToast(`Updated ${formData.name}`);
    } else {
      const newUser = {
        id: `usr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        ...formData,
      };
      setUsers((prev) => [newUser, ...prev]);
      showToast(`Added ${formData.name}`);
    }
    handleCloseUserModal();
  };

  const handleConfirmDelete = () => {
    if (!userToDelete) return;
    const deletedName = userToDelete.name;
    const targetId = userToDelete.id;
    setUsers((prev) => prev.filter((u) => u.id !== targetId));
    setUserToDelete(null);
    showToast(`Deleted ${deletedName}`);
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setRoleFilter('All');
  };

  return (
    <div className="dashboard-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <div className="brand">
            <div className="brand-mark">
              <DashboardLogoIcon className="icon-md" />
            </div>
            <div>
              <h1 className="brand-title">Admin Dashboard</h1>
              <p className="brand-subtitle">User &amp; Role Management Console</p>
            </div>
          </div>

          <div className="topbar-meta">
            <span className="workspace-badge">
              <span className="status-dot" />
              Active Workspace
            </span>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <section className="stats-grid" aria-label="User statistics">
          <button
            type="button"
            className={`stat-card ${roleFilter === 'All' ? 'stat-card-active' : ''}`}
            onClick={() => setRoleFilter('All')}
          >
            <div className="stat-header">
              <span className="stat-label">Total Users</span>
              <span className="stat-icon stat-icon-neutral">
                <UsersIcon className="icon-sm" />
              </span>
            </div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-foot">All registered members</div>
          </button>

          <button
            type="button"
            className={`stat-card ${roleFilter === 'Admin' ? 'stat-card-active' : ''}`}
            onClick={() => setRoleFilter('Admin')}
          >
            <div className="stat-header">
              <span className="stat-label">Admins</span>
              <span className="stat-icon stat-icon-admin">
                <ShieldIcon className="icon-sm" />
              </span>
            </div>
            <div className="stat-value">{stats.admins}</div>
            <div className="stat-foot">Full system access</div>
          </button>

          <button
            type="button"
            className={`stat-card ${roleFilter === 'Moderator' ? 'stat-card-active' : ''}`}
            onClick={() => setRoleFilter('Moderator')}
          >
            <div className="stat-header">
              <span className="stat-label">Moderators</span>
              <span className="stat-icon stat-icon-moderator">
                <ShieldIcon className="icon-sm" />
              </span>
            </div>
            <div className="stat-value">{stats.moderators}</div>
            <div className="stat-foot">Content &amp; user review</div>
          </button>

          <button
            type="button"
            className={`stat-card ${roleFilter === 'User' ? 'stat-card-active' : ''}`}
            onClick={() => setRoleFilter('User')}
          >
            <div className="stat-header">
              <span className="stat-label">Standard Users</span>
              <span className="stat-icon stat-icon-user">
                <UserPlusIcon className="icon-sm" />
              </span>
            </div>
            <div className="stat-value">{stats.standard}</div>
            <div className="stat-foot">Standard permissions</div>
          </button>
        </section>

        <UserTable
          users={filteredUsers}
          totalCount={users.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          roleFilter={roleFilter}
          onRoleFilterChange={setRoleFilter}
          onAddClick={handleOpenAddModal}
          onEditClick={handleOpenEditModal}
          onDeleteClick={(user) => setUserToDelete(user)}
          onClearFilters={handleClearFilters}
        />
      </main>

      {userModalState.isOpen && (
        <UserModal
          key={
            userModalState.mode === 'edit' && userModalState.user
              ? `edit-${userModalState.user.id}`
              : 'add-user'
          }
          mode={userModalState.mode}
          user={userModalState.user}
          onClose={handleCloseUserModal}
          onSave={handleSaveUser}
        />
      )}

      <DeleteConfirmModal
        isOpen={Boolean(userToDelete)}
        user={userToDelete}
        onCancel={() => setUserToDelete(null)}
        onConfirm={handleConfirmDelete}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <CheckCircleIcon className="icon-sm toast-icon" />
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
