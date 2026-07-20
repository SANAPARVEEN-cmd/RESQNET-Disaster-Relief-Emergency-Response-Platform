import { loadVolunteers, loadDisasters } from './storage.js';
import { initDragDrop } from './report.js';
import { debounce, getStatusColor } from './utils.js';

export async function initVolunteersPage() {
  const volContainer = document.getElementById('volunteers-list');
  const disContainer = document.getElementById('disasters-list');
  const searchInput = document.getElementById('volunteer-search');

  let volunteers = await loadVolunteers();
  let disasters = await loadDisasters();

  function renderVolunteers(list) {
    volContainer.innerHTML = list
      .map(
        (v) => `
      <div data-volunteer-id="${v.id}" class="glass-card rounded-xl p-4 border border-white/10 cursor-grab active:cursor-grabbing hover-lift flex items-center gap-3" draggable="true">
        <img src="${v.photo}" alt="" class="w-12 h-12 rounded-full bg-white/10">
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-text-primary text-sm">${v.name}</h4>
          <div class="flex flex-wrap gap-1 mt-1">
            ${v.skills.slice(0, 2).map((s) => `<span class="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-text-secondary">${s}</span>`).join('')}
          </div>
          <div class="flex items-center gap-3 mt-1 text-xs text-text-secondary">
            <span>${v.distance} km</span>
            <span>★ ${v.rating}</span>
            <span class="capitalize ${getStatusColor(v.availability)}">${v.availability}</span>
          </div>
        </div>
        <i data-lucide="grip-vertical" class="w-4 h-4 text-text-secondary"></i>
      </div>`
      )
      .join('');
  }

  function renderDisasters() {
    const active = disasters.filter((d) => d.status === 'active');
    disContainer.innerHTML = active
      .map(
        (d) => `
      <div data-disaster-id="${d.id}" class="glass-card rounded-xl p-4 border border-dashed border-white/20 min-h-[100px] transition-all">
        <div class="flex items-center justify-between mb-2">
          <h4 class="font-medium text-text-primary text-sm">${d.type} — ${d.location}</h4>
          <span class="text-xs capitalize text-danger">${d.severity}</span>
        </div>
        <p class="text-xs text-text-secondary">${d.assignedVolunteers?.length || 0} volunteers assigned</p>
        <p class="text-xs text-text-secondary mt-2 italic">Drop volunteer here to assign</p>
      </div>`
      )
      .join('');
  }

  searchInput?.addEventListener(
    'input',
    debounce(() => {
      const q = searchInput.value.toLowerCase();
      const filtered = volunteers.filter(
        (v) =>
          v.name.toLowerCase().includes(q) ||
          v.skills.some((s) => s.toLowerCase().includes(q))
      );
      renderVolunteers(filtered);
      initDragDrop(() => location.reload());
      if (window.lucide) lucide.createIcons();
    })
  );

  renderVolunteers(volunteers);
  renderDisasters();
  initDragDrop(() => location.reload());
  if (window.lucide) lucide.createIcons();
}
