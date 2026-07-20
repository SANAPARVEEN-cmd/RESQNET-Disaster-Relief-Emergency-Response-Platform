import { initTheme } from './theme.js';
import { initKeyboardShortcuts } from './keyboard.js';
import { requestNotificationPermission } from './notification.js';

export function initApp() {
  initTheme();
  initKeyboardShortcuts();
  requestNotificationPermission();
  initSkipLink();
  initMouseGlow();
}

function initSkipLink() {
  const skip = document.querySelector('.skip-link');
  skip?.addEventListener('click', (e) => {
    e.preventDefault();
    document.querySelector('#main-content')?.focus();
  });
}

function initMouseGlow() {
  const glow = document.getElementById('mouse-glow');
  if (!glow) return;

  document.addEventListener('mousemove', (e) => {
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}

document.addEventListener('DOMContentLoaded', initApp);
