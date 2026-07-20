import { getSettings } from './theme.js';

let toastContainer = null;

function ensureContainer() {
  if (!toastContainer) {
    toastContainer = document.createElement('div');
    toastContainer.id = 'toast-container';
    toastContainer.className =
      'fixed top-4 right-4 z-[9999] flex flex-col gap-3 pointer-events-none';
    toastContainer.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastContainer);
  }
  return toastContainer;
}

const TYPE_STYLES = {
  success: 'border-success/50 bg-success/10 text-success',
  warning: 'border-warning/50 bg-warning/10 text-warning',
  danger: 'border-danger/50 bg-danger/10 text-danger',
  info: 'border-info/50 bg-info/10 text-info',
};

export function showToast(message, type = 'info', duration = 4000) {
  const settings = getSettings();
  if (!settings.notifications) return;

  const container = ensureContainer();
  const toast = document.createElement('div');
  toast.className = `pointer-events-auto glass-card px-4 py-3 rounded-xl border backdrop-blur-md shadow-lg flex items-center gap-3 min-w-[280px] max-w-sm animate-slide-in ${TYPE_STYLES[type] || TYPE_STYLES.info}`;
  toast.innerHTML = `
    <span class="flex-1 text-sm text-text-primary">${message}</span>
    <button class="text-text-secondary hover:text-text-primary transition-colors" aria-label="Dismiss">&times;</button>
  `;

  toast.querySelector('button').addEventListener('click', () => toast.remove());
  container.appendChild(toast);

  if (settings.soundAlerts && type === 'danger') {
    playAlertSound();
  }

  setTimeout(() => {
    toast.classList.add('animate-slide-out');
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

export function showModalAlert(title, message, type = 'warning') {
  const overlay = document.createElement('div');
  overlay.className =
    'fixed inset-0 z-[9998] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in';
  overlay.innerHTML = `
    <div class="glass-card rounded-2xl p-6 max-w-md mx-4 border border-white/10 shadow-2xl animate-scale-in" role="alertdialog" aria-labelledby="alert-title">
      <h2 id="alert-title" class="text-xl font-bold text-text-primary mb-2">${title}</h2>
      <p class="text-text-secondary mb-6">${message}</p>
      <button class="w-full py-2.5 rounded-xl bg-stormy-teal hover:bg-dark-teal text-white font-medium transition-colors">Acknowledge</button>
    </div>
  `;
  overlay.querySelector('button').addEventListener('click', () => overlay.remove());
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.remove();
  });
  document.body.appendChild(overlay);
}

function playAlertSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = 880;
    gain.gain.value = 0.1;
    osc.start();
    osc.stop(ctx.currentTime + 0.3);
  } catch {
    /* silent fail */
  }
}

export function requestNotificationPermission() {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}

export function sendBrowserNotification(title, body) {
  const settings = getSettings();
  if (!settings.notifications) return;
  if ('Notification' in window && Notification.permission === 'granted') {
    new Notification(title, { body, icon: 'assets/icons/icon-192.png' });
  }
}
