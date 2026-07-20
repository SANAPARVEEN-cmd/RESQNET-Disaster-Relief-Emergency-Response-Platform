export function createLineChart(canvas, labels, data, label = 'Reports') {
  return new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label,
          data,
          borderColor: '#006466',
          backgroundColor: 'rgba(0,100,102,0.1)',
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#006466',
        },
      ],
    },
    options: chartDefaults(),
  });
}

export function createBarChart(canvas, labels, data, label = 'Count') {
  return new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label,
          data,
          backgroundColor: ['#006466', '#0B525B', '#144552', '#1B3A4B', '#EF4444'],
          borderRadius: 8,
        },
      ],
    },
    options: chartDefaults(),
  });
}

export function createPieChart(canvas, labels, data) {
  return new Chart(canvas, {
    type: 'pie',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: ['#006466', '#0B525B', '#F59E0B', '#EF4444', '#38BDF8', '#22C55E'],
          borderWidth: 0,
        },
      ],
    },
    options: { ...chartDefaults(), plugins: { legend: { position: 'bottom', labels: { color: '#CBD5E1' } } } },
  });
}

export function createDoughnutChart(canvas, labels, data) {
  return new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: ['#22C55E', '#F59E0B', '#EF4444'],
          borderWidth: 0,
          cutout: '70%',
        },
      ],
    },
    options: { ...chartDefaults(), plugins: { legend: { position: 'bottom', labels: { color: '#CBD5E1' } } } },
  });
}

export function createAreaChart(canvas, labels, data) {
  return new Chart(canvas, {
    type: 'line',
    data: {
      labels,
      datasets: [
        {
          label: 'Resource Usage',
          data,
          borderColor: '#38BDF8',
          backgroundColor: 'rgba(56,189,248,0.15)',
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: chartDefaults(),
  });
}

function chartDefaults() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: '#CBD5E1', font: { family: 'Inter' } } },
    },
    scales: {
      x: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#CBD5E1' },
      },
      y: {
        grid: { color: 'rgba(255,255,255,0.05)' },
        ticks: { color: '#CBD5E1' },
        beginAtZero: true,
      },
    },
  };
}

export function renderHeatmap(container, data) {
  container.innerHTML = `
    <div class="grid grid-cols-7 gap-1">
      ${['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
        .map((d) => `<div class="text-xs text-text-secondary text-center py-1">${d}</div>`)
        .join('')}
      ${data
        .map(
          (val) =>
            `<div class="aspect-square rounded-md heatmap-cell" style="background: rgba(0,100,102,${val / 100})" title="Activity: ${val}%"></div>`
        )
        .join('')}
    </div>
  `;
}
