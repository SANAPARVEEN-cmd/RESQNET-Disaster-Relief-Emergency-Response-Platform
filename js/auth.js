import { getLocal, setLocal, addActivity } from './storage.js';

// Fallback demo users (used if data/users.json fails to load, e.g. opened via file://)
const FALLBACK_DEMO_USERS = [
  {
    email: 'citizen@resqnet.local',
    password: 'citizen123',
    role: 'citizen',
    name: 'Alex Citizen',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
  },
  {
    email: 'volunteer@resqnet.local',
    password: 'volunteer123',
    role: 'volunteer',
    name: 'Sarah Mitchell',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  {
    email: 'ngo@resqnet.local',
    password: 'ngo123',
    role: 'ngo',
    name: 'Relief NGO',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=NGO',
  },
  {
    email: 'admin@resqnet.local',
    password: 'admin123',
    role: 'admin',
    name: 'System Admin',
    avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=Admin',
  },
];

let demoUsersCache = null;

// Loads the seed/demo accounts from data/users.json (read-only reference list).
// This is just the starting pool — it can hold as many pre-defined accounts
// as you want, but it can't be written to at runtime from the browser.
async function loadDemoUsers() {
  if (demoUsersCache) return demoUsersCache;
  try {
    const res = await fetch('data/users.json');
    if (!res.ok) throw new Error('Failed to fetch users.json');
    demoUsersCache = await res.json();
  } catch (err) {
    console.warn('Could not load data/users.json, using fallback demo users.', err);
    demoUsersCache = FALLBACK_DEMO_USERS;
  }
  return demoUsersCache;
}

// Accounts created through the signup form. These live in localStorage,
// which is what actually makes "many accounts" possible without a backend.
function getRegisteredUsers() {
  return getLocal('registered_users', []);
}

function setRegisteredUsers(users) {
  setLocal('registered_users', users);
}

// Combined pool: seed/demo users + anything registered locally
async function getAllUsers() {
  const demoUsers = await loadDemoUsers();
  const registeredUsers = getRegisteredUsers();
  return [...demoUsers, ...registeredUsers];
}

export async function login(email, password, remember = false) {
  const users = await getAllUsers();
  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
  if (!user) return { success: false, error: 'Invalid email or password' };

  const session = {
    email: user.email,
    role: user.role,
    name: user.name,
    avatar: user.avatar,
    loginAt: new Date().toISOString(),
  };

  setLocal('currentUser', session);
  if (remember) setLocal('rememberedEmail', email);

  addActivity('login', `${user.name} logged in as ${user.role}`);
  return { success: true, user: session };
}

// Lets someone create their own account (stored locally, this browser only).
// Expects: email, password, name, role, and avatar (all collected by the signup form).
export async function register({ email, password, name, role, avatar }) {
  if (!email || !password || !name || !role) {
    return { success: false, error: 'Name, email, password, and role are required' };
  }

  const validRoles = ['citizen', 'volunteer', 'ngo', 'admin'];
  if (!validRoles.includes(role)) {
    return { success: false, error: 'Invalid role selected' };
  }

  if (password.length < 6) {
    return { success: false, error: 'Password must be at least 6 characters' };
  }

  const users = await getAllUsers();
  const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
  if (exists) {
    return { success: false, error: 'An account with this email already exists' };
  }

  const newUser = {
    email,
    password,
    role,
    name,
    // Fall back to an auto-generated avatar only if the form somehow didn't send one
    avatar: avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(name)}`,
  };

  const registeredUsers = getRegisteredUsers();
  registeredUsers.push(newUser);
  setRegisteredUsers(registeredUsers);

  addActivity('register', `${name} created a new ${role} account`);
  return { success: true, user: newUser };
}

export function logout() {
  const user = getCurrentUser();
  if (user) addActivity('logout', `${user.name} logged out`);
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

export function getCurrentUser() {
  return getLocal('currentUser');
}

export function requireAuth(allowedRoles = null) {
  const user = getCurrentUser();
  if (!user) {
    window.location.href = 'login.html';
    return null;
  }
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    window.location.href = 'dashboard.html';
    return null;
  }
  return user;
}

export async function getDemoCredentials() {
  const demoUsers = await loadDemoUsers();
  return demoUsers.map(({ email, password, role, name }) => ({
    email,
    password,
    role,
    name,
  }));
}

export function getRememberedEmail() {
  return localStorage.getItem('rememberedEmail') || '';
}

export const ROLE_LABELS = {
  citizen: 'Citizen',
  volunteer: 'Volunteer',
  ngo: 'NGO',
  admin: 'Administrator',
};

export const ROLE_COLORS = {
  citizen: 'bg-info/20 text-info',
  volunteer: 'bg-success/20 text-success',
  ngo: 'bg-warning/20 text-warning',
  admin: 'bg-danger/20 text-danger',
};