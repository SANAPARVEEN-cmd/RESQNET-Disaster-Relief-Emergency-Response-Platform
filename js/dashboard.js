import {
  loadDisasters,
  loadShelters,
  loadVolunteers,
  loadResources,
  getActivities,
} from './storage.js';

export async function getDashboardStats() {
  const [disasters, shelters, volunteers, resources] = await Promise.all([
    loadDisasters(),
    loadShelters(),
    loadVolunteers(),
    loadResources(),
  ]);

  const activeDisasters = disasters.filter((d) => d.status === 'active').length;
  const activeVolunteers = volunteers.filter((v) => v.availability === 'busy').length;
  const totalShelterCapacity = shelters.reduce((s, sh) => s + sh.capacity, 0);
  const totalOccupied = shelters.reduce((s, sh) => s + sh.occupied, 0);
  const lowStock = resources.filter((r) => r.status === 'low' || r.status === 'critical').length;
  const emergencyRequests = disasters.filter((d) => d.priority === 'critical' || d.priority === 'high').length;

  return {
    activeDisasters,
    activeVolunteers,
    availableShelters: shelters.filter((s) => s.status === 'open').length,
    totalShelters: shelters.length,
    resourceItems: resources.length,
    lowStock,
    emergencyRequests,
    shelterOccupancy: Math.round((totalOccupied / totalShelterCapacity) * 100),
    totalOccupied,
    totalShelterCapacity,
    donationSummary: '$124,580',
    activities: getActivities(8),
    disasters,
    shelters,
    volunteers,
    resources,
  };
}

export function renderRecentActivities(activities) {
  if (!activities.length) {
    return '<p class="text-text-secondary text-sm p-4">No recent activity</p>';
  }
  return activities
    .map(
      (a) => `
    <div class="flex items-start gap-3 px-4 py-3 border-b border-white/5 last:border-0">
      <div class="w-8 h-8 rounded-lg bg-stormy-teal/20 flex items-center justify-center shrink-0">
        <i data-lucide="activity" class="w-4 h-4 text-stormy-teal"></i>
      </div>
      <div class="flex-1 min-w-0">
        <p class="text-sm text-text-primary">${a.action}</p>
        <p class="text-xs text-text-secondary truncate">${a.details}</p>
      </div>
      <time class="text-xs text-text-secondary shrink-0">${new Date(a.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</time>
    </div>`
    )
    .join('');
}

export function renderQuickActions(role) {
  const actions = {
    citizen: [
      { href: 'report.html', icon: 'alert-triangle', label: 'Report Emergency', color: 'danger' },
      { href: 'shelters.html', icon: 'home', label: 'Find Shelter', color: 'info' },
      { href: 'missing-persons.html', icon: 'search', label: 'Report Missing', color: 'warning' },
    ],
    volunteer: [
      { href: 'volunteers.html', icon: 'check-circle', label: 'My Assignments', color: 'success' },
      { href: 'shelters.html', icon: 'home', label: 'View Shelters', color: 'info' },
      { href: 'announcements.html', icon: 'megaphone', label: 'Alerts', color: 'warning' },
    ],
    ngo: [
      { href: 'resources.html', icon: 'package', label: 'Manage Resources', color: 'stormy-teal' },
      { href: 'announcements.html', icon: 'megaphone', label: 'Publish Alert', color: 'danger' },
      { href: 'analytics.html', icon: 'bar-chart-3', label: 'View Analytics', color: 'info' },
    ],
    admin: [
      { href: 'analytics.html', icon: 'bar-chart-3', label: 'Analytics', color: 'info' },
      { href: 'report.html', icon: 'alert-triangle', label: 'Review Reports', color: 'danger' },
      { href: 'volunteers.html', icon: 'users', label: 'Assign Volunteers', color: 'success' },
    ],
  };

  return (actions[role] || actions.citizen)
    .map(
      (a) => `
    <a href="${a.href}" class="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover-lift">
      <div class="w-10 h-10 rounded-xl bg-${a.color}/20 flex items-center justify-center">
        <i data-lucide="${a.icon}" class="w-5 h-5 text-${a.color}"></i>
      </div>
      <span class="text-xs text-text-secondary text-center">${a.label}</span>
    </a>`
    )
    .join('');
}
