/* =============================================
   ADMIN.JS — Admin Panel Core Scripts
   Espresso Emporium
   ============================================= */

const API_URL = 'http://localhost:4000/api/admin';

/* ===== AUTH ===== */
function getToken() {
  return localStorage.getItem('adminToken');
}

function checkAuth() {
  const token = getToken();
  const isLoginPage = window.location.pathname.includes('/index.html') || 
                      window.location.pathname.endsWith('/admin/') ||
                      window.location.pathname.endsWith('/admin');
  if (!token && !isLoginPage) {
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

function logout() {
  localStorage.removeItem('adminToken');
  localStorage.removeItem('adminUser');
  window.location.href = 'index.html';
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  checkAuth();

  // Sidebar toggle
  const toggleBtn = document.getElementById('toggle-sidebar');
  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      document.querySelector('.sidebar')?.classList.toggle('collapsed');
    });
  }

  // Logout buttons
  document.querySelectorAll('[id*="logout"]').forEach(btn => {
    btn.addEventListener('click', logout);
  });

  // Set active nav link
  const currentFile = window.location.pathname.split('/').pop();
  document.querySelectorAll('.sidebar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentFile) link.classList.add('active');
  });

  // Admin user name
  const adminName = localStorage.getItem('adminUser') || 'Admin';
  document.querySelectorAll('.admin-name').forEach(el => el.textContent = adminName);
  document.querySelectorAll('.admin-avatar').forEach(el => {
    el.textContent = adminName[0]?.toUpperCase() || 'A';
  });
});

/* ===== API FETCH ===== */
async function apiFetch(endpoint, options = {}) {
  const token = getToken();
  if (!token) { logout(); return null; }

  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
        ...(options.headers || {})
      }
    });

    if (response.status === 401 || response.status === 403) {
      logout();
      return null;
    }

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  } catch (error) {
    console.error('API Error:', error);
    showToast(error.message || 'Network error occurred.', 'error');
    return null;
  }
}

/* ===== TOAST ===== */
function showToast(message, type = 'success', duration = 4000) {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = { success: 'check-circle', error: 'times-circle', warning: 'exclamation-triangle', info: 'info-circle' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fas fa-${icons[type] || 'info-circle'}" style="color:var(--${type === 'error' ? 'danger' : type === 'warning' ? 'warning' : 'success'})"></i>
    <span style="flex:1">${message}</span>
    <button onclick="this.parentElement.remove()" style="background:none;border:none;cursor:pointer;color:var(--text-muted);font-size:1.1rem;margin-left:8px;padding:0;">×</button>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/* ===== ANIMATED COUNTER ===== */
function animateValue(el, start, end, duration = 1200) {
  if (!el) return;
  let startTime = null;
  const step = (currentTime) => {
    if (!startTime) startTime = currentTime;
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const val = start + (end - start) * eased;
    el.textContent = Number.isInteger(end) ? Math.round(val) : val.toFixed(2);
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* ===== MODALS ===== */
function openModal(id) {
  document.getElementById(id)?.classList.add('active');
}

function closeModal(id) {
  document.getElementById(id)?.classList.remove('active');
}

// Close modals on backdrop click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('modal')) {
    e.target.classList.remove('active');
  }
});

// Close modals on X click
document.addEventListener('click', (e) => {
  if (e.target.classList.contains('close-modal') || e.target.closest('.close-modal')) {
    e.target.closest('.modal')?.classList.remove('active');
  }
});

/* ===== STATUS BADGE CLASS ===== */
function statusClass(status) {
  return (status || '').toLowerCase().replace(' ', '-');
}

/* ===== EXPORT HELPERS ===== */
function exportToCSV(data, filename) {
  if (!data.length) return showToast('No data to export', 'warning');
  const headers = Object.keys(data[0]);
  const rows = data.map(row => headers.map(h => JSON.stringify(row[h] ?? '')).join(','));
  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename + '.csv';
  a.click();
  URL.revokeObjectURL(url);
  showToast(`Exported ${data.length} records to CSV`, 'success');
}

function exportToPDF() {
  showToast('PDF export triggered — would use a library like jsPDF in production.', 'info');
}

/* ===== CONFIRM DIALOG ===== */
function confirmAction(message, callback) {
  const modal = document.createElement('div');
  modal.className = 'modal active';
  modal.innerHTML = `
    <div class="modal-content" style="max-width:380px;text-align:center;">
      <i class="fas fa-exclamation-triangle" style="font-size:2.5rem;color:var(--warning);margin-bottom:1rem;"></i>
      <h3 style="margin-bottom:0.75rem;font-weight:normal;">Confirm Action</h3>
      <p style="color:var(--text-muted);margin-bottom:2rem;font-size:0.92rem;">${message}</p>
      <div style="display:flex;gap:1rem;justify-content:center;">
        <button class="btn btn-secondary" onclick="this.closest('.modal').remove()">Cancel</button>
        <button class="btn btn-danger" id="confirm-yes">Confirm</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  modal.querySelector('#confirm-yes').addEventListener('click', () => {
    modal.remove();
    callback();
  });
  modal.addEventListener('click', e => { if (e.target === modal) modal.remove(); });
}
