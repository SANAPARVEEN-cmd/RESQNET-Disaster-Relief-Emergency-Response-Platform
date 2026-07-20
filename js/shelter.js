import { loadShelters } from './storage.js';
import { formatDate, calcOccupancy, debounce, getStatusColor } from './utils.js';

export async function initSheltersPage() {
  const container = document.getElementById('shelters-grid');
  const searchInput = document.getElementById('shelter-search');
  const filterSelect = document.getElementById('shelter-filter');
  const sortSelect = document.getElementById('shelter-sort');

  let shelters = await loadShelters();

  function render(list) {
    if (!list.length) {
      container.innerHTML = '<p class="text-text-secondary col-span-full text-center py-12">No shelters found</p>';
      return;
    }
    container.innerHTML = list.map(renderShelterCard).join('');
    if (window.lucide) lucide.createIcons();
  }

  function filterAndSort() {
    let filtered = [...shelters];
    const query = searchInput?.value.toLowerCase() || '';
    const filter = filterSelect?.value || 'all';
    const sort = sortSelect?.value || 'distance';

    if (query) {
      filtered = filtered.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.address.toLowerCase().includes(query)
      );
    }
    if (filter === 'open') filtered = filtered.filter((s) => s.status === 'open');
    if (filter === 'medical') filtered = filtered.filter((s) => s.medicalSupport);
    if (filter === 'food') filtered = filtered.filter((s) => s.foodAvailable);

    filtered.sort((a, b) => {
      if (sort === 'distance') return a.distance - b.distance;
      if (sort === 'capacity') return b.capacity - a.capacity;
      if (sort === 'beds') return b.capacity - b.occupied - (a.capacity - a.occupied);
      return 0;
    });

    render(filtered);
  }

  searchInput?.addEventListener('input', debounce(filterAndSort));
  filterSelect?.addEventListener('change', filterAndSort);
  sortSelect?.addEventListener('change', filterAndSort);

  filterAndSort();
}

function renderShelterCard(shelter) {
  const remaining = shelter.capacity - shelter.occupied;
  const occupancy = calcOccupancy(shelter.occupied, shelter.capacity);
  const barColor = occupancy > 90 ? 'bg-danger' : occupancy > 70 ? 'bg-warning' : 'bg-success';

  return `
    <div class="glass-card rounded-2xl p-5 border border-white/10 hover-lift">
      <div class="flex items-start justify-between mb-3">
        <div>
          <h3 class="font-semibold text-text-primary">${shelter.name}</h3>
          <p class="text-xs text-text-secondary mt-1">${shelter.address}</p>
        </div>
        <span class="text-xs font-medium capitalize ${getStatusColor(shelter.status)}">${shelter.status.replace('-', ' ')}</span>
      </div>
      <div class="flex items-center gap-4 text-sm text-text-secondary mb-4">
        <span class="flex items-center gap-1"><i data-lucide="map-pin" class="w-3 h-3"></i> ${shelter.distance} km</span>
        <span class="flex items-center gap-1"><i data-lucide="phone" class="w-3 h-3"></i> ${shelter.contact}</span>
      </div>
      <div class="mb-3">
        <div class="flex justify-between text-xs text-text-secondary mb-1">
          <span>Occupancy</span>
          <span>${shelter.occupied}/${shelter.capacity} (${occupancy}%)</span>
        </div>
        <div class="h-2 bg-white/10 rounded-full overflow-hidden">
          <div class="h-full ${barColor} rounded-full transition-all" style="width: ${occupancy}%"></div>
        </div>
        <p class="text-xs text-text-secondary mt-1">${remaining} beds remaining</p>
      </div>
      <div class="flex gap-2">
        ${shelter.foodAvailable ? '<span class="text-xs px-2 py-1 rounded-lg bg-success/20 text-success">Food</span>' : ''}
        ${shelter.medicalSupport ? '<span class="text-xs px-2 py-1 rounded-lg bg-info/20 text-info">Medical</span>' : ''}
      </div>
    </div>`;
}
