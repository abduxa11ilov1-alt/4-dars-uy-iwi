export const STORAGE_KEY = 'admin_dashboard_users_v1';

export const ROLES = ['Admin', 'Moderator', 'User'];

export const ROLE_META = {
  Admin: {
    label: 'Admin',
    permission: 'Full Access',
    description: 'Manage users, roles, and system settings',
    badgeClass: 'badge-admin',
    avatarClass: 'avatar-admin',
  },
  Moderator: {
    label: 'Moderator',
    permission: 'Manage Content',
    description: 'Review content and assist standard users',
    badgeClass: 'badge-moderator',
    avatarClass: 'avatar-moderator',
  },
  User: {
    label: 'User',
    permission: 'Standard Access',
    description: 'View dashboard and manage own profile',
    badgeClass: 'badge-user',
    avatarClass: 'avatar-user',
  },
};

export const DEFAULT_USERS = [
  {
    id: 'usr-1',
    name: 'Azizbek Karimov',
    jobTitle: 'Lead System Architect',
    role: 'Admin',
  },
  {
    id: 'usr-2',
    name: 'Madina Toshmatova',
    jobTitle: 'Product Design Manager',
    role: 'Moderator',
  },
  {
    id: 'usr-3',
    name: 'Sardorbek Alimov',
    jobTitle: 'Frontend Developer',
    role: 'User',
  },
  {
    id: 'usr-4',
    name: 'Dilnoza Rakhimova',
    jobTitle: 'Community Operations Lead',
    role: 'Moderator',
  },
  {
    id: 'usr-5',
    name: 'Jasur Abdullayev',
    jobTitle: 'Backend Engineer',
    role: 'User',
  },
  {
    id: 'usr-6',
    name: 'Kamola Yusupova',
    jobTitle: 'QA Automation Specialist',
    role: 'User',
  },
];

export function loadUsers() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(DEFAULT_USERS));
      return DEFAULT_USERS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch {
    // Fallback to default seed data if storage is unavailable or malformed
  }
  return DEFAULT_USERS;
}

export function saveUsers(users) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(users));
  } catch {
    // Ignore storage quota errors
  }
}

export function getInitials(name) {
  const parts = String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
