const SHORTCUTS = {
  'g d': () => (window.location.href = 'dashboard.html'),
  'g r': () => (window.location.href = 'report.html'),
  'g s': () => (window.location.href = 'shelters.html'),
  'g v': () => (window.location.href = 'volunteers.html'),
  'g a': () => (window.location.href = 'analytics.html'),
  '?': showShortcutHelp,
  '/': focusSearch,
};

let keyBuffer = '';
let bufferTimeout = null;

export function initKeyboardShortcuts() {
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea, select')) return;
    if (e.key === 'Escape') {
      document.querySelector('[data-shortcut-modal]')?.remove();
      return;
    }

    clearTimeout(bufferTimeout);
    keyBuffer += e.key === ' ' ? ' ' : e.key.toLowerCase();
    bufferTimeout = setTimeout(() => {
      keyBuffer = '';
    }, 1000);

    for (const [combo, action] of Object.entries(SHORTCUTS)) {
      if (keyBuffer.endsWith(combo)) {
        e.preventDefault();
        action();
        keyBuffer = '';
        break;
      }
    }
  });
}

function focusSearch() {
  const search = document.querySelector('[data-search]');
  if (search) {
    search.focus();
    showToast('Search focused', 'info', 1500);
  }
}

function showShortcutHelp() {
  if (document.querySelector('[data-shortcut-modal]')) return;

  const modal = document.createElement('div');
  modal.setAttribute('data-shortcut-modal', '');
  modal.className =
    'fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 backdrop-blur-sm';
  modal.innerHTML = `
    <div class="glass-card rounded-2xl p-6 max-w-lg mx-4 border border-white/10">
      <h2 class="text-xl font-bold text-text-primary mb-4">Keyboard Shortcuts</h2>
      <div class="space-y-2 text-sm">
        ${Object.entries({
          'G then D': 'Go to Dashboard',
          'G then R': 'Go to Report',
          'G then S': 'Go to Shelters',
          'G then V': 'Go to Volunteers',
          'G then A': 'Go to Analytics',
          '/': 'Focus search',
          '?': 'Show shortcuts',
          'Esc': 'Close modal',
        })
          .map(
            ([key, desc]) =>
              `<div class="flex justify-between"><kbd class="px-2 py-0.5 rounded bg-white/10 text-text-secondary">${key}</kbd><span class="text-text-secondary">${desc}</span></div>`
          )
          .join('')}
      </div>
      <button class="mt-4 w-full py-2 rounded-xl bg-stormy-teal text-white">Close</button>
    </div>
  `;
  modal.querySelector('button').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.remove();
  });
  document.body.appendChild(modal);
}

function showToast(msg, type, dur) {
  import('./notification.js').then(({ showToast }) => showToast(msg, type, dur));
}
