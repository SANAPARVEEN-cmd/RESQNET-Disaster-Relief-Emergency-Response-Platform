import {
  loadDisasters,
  loadResources,
  loadShelters,
  loadVolunteers,
} from './storage.js';
import {
  createLineChart,
  createBarChart,
  createPieChart,
  createDoughnutChart,
  createAreaChart,
  renderHeatmap,
} from './charts.js';

export async function initAnalyticsPage() {
  const [disasters, resources, shelters, volunteers] = await Promise.all([
    loadDisasters(),
    loadResources(),
    loadShelters(),
    loadVolunteers(),
  ]);

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
  createLineChart(
    document.getElementById('chart-line'),
    months,
    [12, 19, 8, 24, 32, 18, disasters.length + 15],
    'Emergency Reports'
  );

  const types = {};
  disasters.forEach((d) => {
    types[d.type] = (types[d.type] || 0) + 1;
  });
  createPieChart(
    document.getElementById('chart-pie'),
    Object.keys(types),
    Object.values(types)
  );

  createBarChart(
    document.getElementById('chart-bar'),
    ['Food', 'Water', 'Medicine', 'Blankets', 'Generators'],
    resources.slice(0, 5).map((r) => Math.round((r.stock / r.maxStock) * 100)),
    'Stock Level %'
  );

  createAreaChart(
    document.getElementById('chart-area'),
    months,
    [65, 72, 58, 80, 90, 75, 85]
  );

  const occ = shelters.map((s) => Math.round((s.occupied / s.capacity) * 100));
  createDoughnutChart(
    document.getElementById('chart-doughnut'),
    ['Available', 'Near Full', 'Full'],
    [
      occ.filter((o) => o < 70).length,
      occ.filter((o) => o >= 70 && o < 95).length,
      occ.filter((o) => o >= 95).length,
    ]
  );

  const heatmapData = Array.from({ length: 28 }, () => Math.floor(Math.random() * 100));
  renderHeatmap(document.getElementById('heatmap'), heatmapData);

  document.getElementById('metric-reports').textContent = disasters.length;
  document.getElementById('metric-volunteers').textContent = volunteers.filter(
    (v) => v.availability === 'busy'
  ).length;
  document.getElementById('metric-resources').textContent = resources.filter(
    (r) => r.status !== 'adequate'
  ).length;
  document.getElementById('metric-occupancy').textContent =
    Math.round(
      (shelters.reduce((s, sh) => s + sh.occupied, 0) /
        shelters.reduce((s, sh) => s + sh.capacity, 0)) *
        100
    ) + '%';
}
