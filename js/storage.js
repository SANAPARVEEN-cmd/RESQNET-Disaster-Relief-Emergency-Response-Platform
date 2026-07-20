const DB_NAME = 'ResQNetDB';
const DB_VERSION = 1;
const STORES = ['reports', 'assignments', 'activities', 'settings'];

let db = null;

export async function initDB() {
  if (db) return db;
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);
    request.onerror = () => reject(request.error);
    request.onsuccess = () => {
      db = request.result;
      resolve(db);
    };
    request.onupgradeneeded = (e) => {
      const database = e.target.result;
      STORES.forEach((store) => {
        if (!database.objectStoreNames.contains(store)) {
          database.createObjectStore(store, { keyPath: 'id', autoIncrement: true });
        }
      });
    };
  });
}

export async function dbAdd(store, data) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(store, 'readwrite');
    const req = tx.objectStore(store).add(data);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function dbGetAll(store) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(store, 'readonly');
    const req = tx.objectStore(store).getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function dbPut(store, data) {
  const database = await initDB();
  return new Promise((resolve, reject) => {
    const tx = database.transaction(store, 'readwrite');
    const req = tx.objectStore(store).put(data);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function fetchJSON(path) {
  const cacheKey = `cache_${path}`;
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    try {
      return JSON.parse(cached);
    } catch {
      /* ignore */
    }
  }
  const res = await fetch(path);
  const data = await res.json();
  localStorage.setItem(cacheKey, JSON.stringify(data));
  return data;
}

export function getLocal(key, fallback = null) {
  try {
    const val = localStorage.getItem(key);
    return val ? JSON.parse(val) : fallback;
  } catch {
    return fallback;
  }
}

export function setLocal(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

export function generateId(prefix) {
  const num = Date.now().toString(36).toUpperCase();
  const rand = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${num}-${rand}`;
}

export async function loadDisasters() {
  const custom = getLocal('disasters', []);
  const base = await fetchJSON('data/disasters.json');
  return [...custom, ...base];
}

export async function loadShelters() {
  const custom = getLocal('shelters_custom', []);
  const base = await fetchJSON('data/shelters.json');
  return [...custom, ...base];
}

export async function loadVolunteers() {
  const base = await fetchJSON('data/volunteers.json');
  const overrides = getLocal('volunteers_overrides', {});
  return base.map((v) => ({ ...v, ...overrides[v.id] }));
}

export async function loadResources() {
  const custom = getLocal('resources_custom', []);
  const base = await fetchJSON('data/resources.json');
  const merged = base.map((r) => {
    const override = custom.find((c) => c.id === r.id);
    return override ? { ...r, ...override } : r;
  });
  return merged;
}

export async function loadMissingPersons() {
  const custom = getLocal('missing_persons_custom', []);
  const statusOverrides = getLocal('missing_persons_status', {});
  const base = await fetchJSON('data/missing-persons.json');
  const merged = [...custom, ...base].map((p) => ({
    ...p,
    status: statusOverrides[p.id] || p.status,
  }));
  const seen = new Set();
  return merged.filter((p) => {
    if (seen.has(p.id)) return false;
    seen.add(p.id);
    return true;
  });
}

export async function loadAnnouncements() {
  const custom = getLocal('announcements_custom', []);
  const base = await fetchJSON('data/announcements.json');
  return [...custom, ...base].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );
}

export function addActivity(action, details) {
  const activities = getLocal('activities', []);
  activities.unshift({
    id: generateId('ACT'),
    action,
    details,
    timestamp: new Date().toISOString(),
    user: getLocal('currentUser')?.email || 'system',
  });
  setLocal('activities', activities.slice(0, 50));
}

export function getActivities(limit = 10) {
  return getLocal('activities', []).slice(0, limit);
}
