import { getLocal, setLocal, addActivity } from './storage.js';

const DEMO_USERS = [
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

export function login(email, password, remember = false) {
  const user = DEMO_USERS.find(
    (u) => u.email === email && u.password === password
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

export function getDemoCredentials() {
  return DEMO_USERS.map(({ email, password, role, name }) => ({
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
