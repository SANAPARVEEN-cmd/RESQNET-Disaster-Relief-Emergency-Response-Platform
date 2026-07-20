export const TAILWIND_CONFIG = `
tailwind.config = {
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'stormy-teal': '#006466',
        'dark-teal': '#065A60',
        'dark-ocean': '#0B525B',
        'steel-teal': '#144552',
        'charcoal-blue': '#1B3A4B',
        'deep-space': '#212F45',
        'space-indigo': '#272640',
        'midnight-violet': '#312244',
        'deep-purple': '#4D194D',
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        info: '#38BDF8',
        'text-primary': '#F8FAFC',
        'text-secondary': '#CBD5E1',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Space Grotesk', 'Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-out',
        'slide-in': 'slideIn 0.3s ease-out',
        'slide-out': 'slideOut 0.3s ease-in forwards',
        'scale-in': 'scaleIn 0.3s ease-out',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'ticker': 'ticker 30s linear infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        fadeIn: { '0%': { opacity: '0' }, '100%': { opacity: '1' } },
        slideIn: { '0%': { transform: 'translateX(100%)', opacity: '0' }, '100%': { transform: 'translateX(0)', opacity: '1' } },
        slideOut: { '0%': { transform: 'translateX(0)', opacity: '1' }, '100%': { transform: 'translateX(100%)', opacity: '0' } },
        scaleIn: { '0%': { transform: 'scale(0.95)', opacity: '0' }, '100%': { transform: 'scale(1)', opacity: '1' } },
        float: { '0%, 100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
        ticker: { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        glow: { '0%': { boxShadow: '0 0 20px rgba(0,100,102,0.3)' }, '100%': { boxShadow: '0 0 40px rgba(0,100,102,0.6)' } },
      },
    },
  },
};
`;

export const NAV_ITEMS = [
  { href: 'dashboard.html', icon: 'layout-dashboard', label: 'Dashboard', roles: ['citizen', 'volunteer', 'ngo', 'admin'] },
  { href: 'report.html', icon: 'alert-triangle', label: 'Report Disaster', roles: ['citizen', 'admin'] },
  { href: 'shelters.html', icon: 'home', label: 'Shelters', roles: ['citizen', 'volunteer', 'ngo', 'admin'] },
  { href: 'volunteers.html', icon: 'users', label: 'Volunteers', roles: ['volunteer', 'ngo', 'admin'] },
  { href: 'resources.html', icon: 'package', label: 'Resources', roles: ['ngo', 'admin'] },
  { href: 'missing-persons.html', icon: 'search', label: 'Missing Persons', roles: ['citizen', 'volunteer', 'ngo', 'admin'] },
  { href: 'announcements.html', icon: 'megaphone', label: 'Announcements', roles: ['citizen', 'volunteer', 'ngo', 'admin'] },
  { href: 'analytics.html', icon: 'bar-chart-3', label: 'Analytics', roles: ['ngo', 'admin'] },
  { href: 'profile.html', icon: 'user', label: 'Profile', roles: ['citizen', 'volunteer', 'ngo', 'admin'] },
  { href: 'settings.html', icon: 'settings', label: 'Settings', roles: ['citizen', 'volunteer', 'ngo', 'admin'] },
];

export function getSeverityColor(severity) {
  const map = {
    critical: 'text-danger bg-danger/20 border-danger/30',
    high: 'text-warning bg-warning/20 border-warning/30',
    medium: 'text-info bg-info/20 border-info/30',
    low: 'text-success bg-success/20 border-success/30',
  };
  return map[severity] || map.medium;
}

export function getStatusColor(status) {
  const map = {
    active: 'text-danger',
    monitoring: 'text-warning',
    resolved: 'text-success',
    open: 'text-success',
    'near-full': 'text-warning',
    full: 'text-danger',
    searching: 'text-warning',
    found: 'text-success',
    available: 'text-success',
    busy: 'text-warning',
    adequate: 'text-success',
    low: 'text-warning',
    critical: 'text-danger',
  };
  return map[status] || 'text-text-secondary';
}

export function formatDate(iso) {
  return new Date(iso).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export function formatRelative(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function calcOccupancy(occupied, capacity) {
  return Math.round((occupied / capacity) * 100);
}

export function getStockStatus(stock, maxStock) {
  const pct = (stock / maxStock) * 100;
  if (pct <= 15) return 'critical';
  if (pct <= 35) return 'low';
  return 'adequate';
}
