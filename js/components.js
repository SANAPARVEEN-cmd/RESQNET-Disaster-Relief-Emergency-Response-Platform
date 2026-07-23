import { getCurrentUser, logout, ROLE_LABELS, ROLE_COLORS } from './auth.js';
import { NAV_ITEMS } from './utils.js';

export function renderSidebar(activePage = '') {
  const user = getCurrentUser();
  if (!user) return '';

  const navItems = NAV_ITEMS.filter((item) => item.roles.includes(user.role));

  return `
    <div id="sidebar-backdrop" class="fixed inset-0 bg-slate-950/55 backdrop-blur-sm z-30 hidden lg:hidden"></div>
    <aside id="sidebar" class="fixed left-0 top-0 h-full w-64 bg-charcoal-blue/95 backdrop-blur-xl border-r border-white/10 z-40 flex flex-col transition-transform lg:translate-x-0 -translate-x-full" aria-label="Main navigation">
      <div class="p-5 border-b border-white/10">
        <a href="index.html" class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-stormy-teal to-dark-ocean flex items-center justify-center">
            <i data-lucide="shield" class="w-5 h-5 text-white"></i>
          </div>
          <div>
            <h1 class="font-display font-bold text-text-primary text-lg leading-tight">ResQNet</h1>
            <p class="text-xs text-text-secondary">Emergency Command</p>
          </div>
        </a>
      </div>

      <nav class="flex-1 overflow-y-auto py-4 px-3 space-y-1 custom-scrollbar">
        ${navItems
          .map(
            (item) => `
          <a href="${item.href}" class="sidebar-link flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${activePage === item.href ? 'bg-stormy-teal/20 text-stormy-teal border border-stormy-teal/30' : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'}" ${activePage === item.href ? 'aria-current="page"' : ''}>
            <i data-lucide="${item.icon}" class="w-4 h-4"></i>
            ${item.label}
          </a>`
          )
          .join('')}
      </nav>

      <div class="p-4 border-t border-white/10">
        <div class="flex items-center gap-3 mb-3">
          <img src="${user.avatar}" alt="" class="w-9 h-9 rounded-full bg-white/10">
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-text-primary truncate">${user.name}</p>
            <span class="text-xs px-2 py-0.5 rounded-full ${ROLE_COLORS[user.role]}">${ROLE_LABELS[user.role]}</span>
          </div>
        </div>
        <button id="logout-btn" class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-sm text-text-secondary hover:bg-danger/10 hover:text-danger transition-colors">
          <i data-lucide="log-out" class="w-4 h-4"></i>
          Logout
        </button>
      </div>
    </aside>
  `;
}

export function renderTopBar(title, subtitle = '') {
  return `
    <header class="sticky top-0 z-30 bg-deep-space/80 backdrop-blur-xl border-b border-white/10 px-4 lg:px-6 py-4">
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-4">
          <button id="sidebar-toggle" class="lg:hidden p-2 rounded-lg hover:bg-white/10 text-text-secondary" aria-label="Toggle menu">
            <i data-lucide="menu" class="w-5 h-5"></i>
          </button>
          <div>
            <h1 class="text-xl font-display font-bold text-text-primary">${title}</h1>
            ${subtitle ? `<p class="text-sm text-text-secondary">${subtitle}</p>` : ''}
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button id="notification-bell" class="relative p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors" aria-label="Notifications">
            <i data-lucide="bell" class="w-5 h-5"></i>
            <span class="absolute top-1 right-1 w-2 h-2 bg-danger rounded-full animate-pulse"></span>
          </button>
          <button id="help-shortcuts" class="p-2 rounded-lg hover:bg-white/10 text-text-secondary transition-colors" aria-label="Keyboard shortcuts" title="Press ? for shortcuts">
            <i data-lucide="keyboard" class="w-5 h-5"></i>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function initLayout(activePage) {
  const sidebarEl = document.getElementById('sidebar-container');
  if (sidebarEl) sidebarEl.innerHTML = renderSidebar(activePage);

  document.getElementById('logout-btn')?.addEventListener('click', logout);

  const toggle = document.getElementById('sidebar-toggle');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  const closeSidebar = () => {
    sidebar?.classList.add('-translate-x-full');
    backdrop?.classList.add('hidden');
  };

  const toggleSidebar = () => {
    sidebar?.classList.toggle('-translate-x-full');
    backdrop?.classList.toggle('hidden');
  };

  toggle?.addEventListener('click', toggleSidebar);
  backdrop?.addEventListener('click', closeSidebar);
  sidebar?.querySelectorAll('a')?.forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });

  document.getElementById('help-shortcuts')?.addEventListener('click', () => {
    import('./keyboard.js').then(({ initKeyboardShortcuts }) => {
      document.dispatchEvent(new KeyboardEvent('keydown', { key: '?' }));
    });
  });

  document.getElementById('notification-bell')?.addEventListener('click', () => {
    import('./notification.js').then(({ showToast }) => {
      showToast('3 new emergency alerts require attention', 'warning');
    });
  });

  if (window.lucide) lucide.createIcons();
}

export function renderStatCard(title, value, icon, trend = null, color = 'stormy-teal') {
  return `
    <div class="glass-card rounded-2xl p-5 hover-lift border border-white/10">
      <div class="flex items-start justify-between">
        <div>
          <p class="text-sm text-text-secondary mb-1">${title}</p>
          <p class="text-3xl font-display font-bold text-text-primary">${value}</p>
          ${trend ? `<p class="text-xs mt-2 ${trend > 0 ? 'text-danger' : 'text-success'}">${trend > 0 ? '↑' : '↓'} ${Math.abs(trend)}% from last week</p>` : ''}
        </div>
        <div class="w-12 h-12 rounded-xl bg-${color}/20 flex items-center justify-center">
          <i data-lucide="${icon}" class="w-6 h-6 text-${color}"></i>
        </div>
      </div>
    </div>
  `;
}

export function renderEmptyState(icon, title, message) {
  return `
    <div class="glass-card rounded-2xl p-12 text-center border border-white/10">
      <i data-lucide="${icon}" class="w-12 h-12 text-text-secondary mx-auto mb-4"></i>
      <h3 class="text-lg font-semibold text-text-primary mb-2">${title}</h3>
      <p class="text-text-secondary text-sm">${message}</p>
    </div>
  `;
}
