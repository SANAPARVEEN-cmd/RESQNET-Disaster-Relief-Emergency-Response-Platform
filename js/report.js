import { setLocal, getLocal, generateId, addActivity } from './storage.js';
import { showToast } from './notification.js';

export function initDragDrop(onAssign) {
  let draggedVolunteerId = null;

  document.querySelectorAll('[data-volunteer-id]').forEach((el) => {
    el.setAttribute('draggable', 'true');
    el.addEventListener('dragstart', (e) => {
      draggedVolunteerId = el.dataset.volunteerId;
      el.classList.add('opacity-50');
      e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragend', () => {
      el.classList.remove('opacity-50');
      draggedVolunteerId = null;
    });
  });

  document.querySelectorAll('[data-disaster-id]').forEach((el) => {
    el.addEventListener('dragover', (e) => {
      e.preventDefault();
      el.classList.add('ring-2', 'ring-stormy-teal');
    });
    el.addEventListener('dragleave', () => {
      el.classList.remove('ring-2', 'ring-stormy-teal');
    });
    el.addEventListener('drop', (e) => {
      e.preventDefault();
      el.classList.remove('ring-2', 'ring-stormy-teal');
      if (draggedVolunteerId) {
        assignVolunteer(draggedVolunteerId, el.dataset.disasterId);
        if (onAssign) onAssign(draggedVolunteerId, el.dataset.disasterId);
      }
    });
  });
}

function assignVolunteer(volunteerId, disasterId) {
  const overrides = getLocal('volunteers_overrides', {});
  overrides[volunteerId] = {
    availability: 'busy',
    currentAssignment: disasterId,
  };
  setLocal('volunteers_overrides', overrides);

  const disasters = getLocal('disasters', []);
  const customDisaster = disasters.find((d) => d.id === disasterId);
  if (customDisaster) {
    if (!customDisaster.assignedVolunteers) customDisaster.assignedVolunteers = [];
    if (!customDisaster.assignedVolunteers.includes(volunteerId)) {
      customDisaster.assignedVolunteers.push(volunteerId);
      setLocal('disasters', disasters);
    }
  }

  addActivity('assignment', `Volunteer ${volunteerId} assigned to ${disasterId}`);
  showToast(`Volunteer assigned to disaster ${disasterId}`, 'success');
}

export function initReportForm() {
  const form = document.getElementById('report-form');
  const preview = document.getElementById('image-preview');
  const fileInput = document.getElementById('report-image');

  fileInput?.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        preview.innerHTML = `<img src="${ev.target.result}" alt="Preview" class="w-full h-48 object-cover rounded-xl">`;
        preview.classList.remove('hidden');
      };
      reader.readAsDataURL(file);
    }
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateReportForm(form)) return;

    const formData = new FormData(form);
    const report = {
      id: generateId('DIS'),
      type: formData.get('type'),
      severity: formData.get('severity'),
      description: formData.get('description'),
      victimCount: parseInt(formData.get('victimCount'), 10),
      location: formData.get('location'),
      contact: formData.get('contact'),
      status: 'active',
      priority: formData.get('severity') === 'critical' ? 'critical' : 'high',
      timestamp: new Date().toISOString(),
      reportedBy: getLocal('currentUser')?.email || 'anonymous',
      assignedVolunteers: [],
    };

    const disasters = getLocal('disasters', []);
    disasters.unshift(report);
    setLocal('disasters', disasters);
    addActivity('report', `New ${report.type} disaster reported at ${report.location}`);

    showToast(`Report ${report.id} submitted successfully!`, 'success');
    form.reset();
    preview?.classList.add('hidden');

    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1500);
  });
}

function validateReportForm(form) {
  let valid = true;
  form.querySelectorAll('[required]').forEach((field) => {
    const errorEl = field.parentElement.querySelector('.field-error');
    if (!field.value.trim()) {
      valid = false;
      field.classList.add('border-danger');
      if (errorEl) errorEl.textContent = 'This field is required';
    } else {
      field.classList.remove('border-danger');
      if (errorEl) errorEl.textContent = '';
    }
  });
  return valid;
}
