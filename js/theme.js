import { getLocal, setLocal } from './storage.js';

const SETTINGS_KEY = 'appSettings';

const DEFAULT_SETTINGS = {
  darkMode: true,
  highContrast: false,
  reducedMotion: false,
  notifications: true,
  soundAlerts: false,
  language: 'en',
  fontSize: 'medium',
};

export function getSettings() {
  return { ...DEFAULT_SETTINGS, ...getLocal(SETTINGS_KEY, {}) };
}

export function saveSettings(partial) {
  const current = getSettings();
  const updated = { ...current, ...partial };
  setLocal(SETTINGS_KEY, updated);
  applySettings(updated);
  return updated;
}

export function applySettings(settings = getSettings()) {
  const root = document.documentElement;

  if (settings.darkMode) {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  if (settings.highContrast) {
    root.classList.add('high-contrast');
  } else {
    root.classList.remove('high-contrast');
  }

  if (settings.reducedMotion) {
    root.classList.add('reduce-motion');
  } else {
    root.classList.remove('reduce-motion');
  }

  const fontSizes = { small: '14px', medium: '16px', large: '18px', xlarge: '20px' };
  root.style.fontSize = fontSizes[settings.fontSize] || '16px';
}

export function toggleDarkMode() {
  const settings = getSettings();
  return saveSettings({ darkMode: !settings.darkMode });
}

export function initTheme() {
  applySettings();
}
