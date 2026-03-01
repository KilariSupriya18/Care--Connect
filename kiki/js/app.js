// =============================================
// TriageBharat – App Bootstrap (app.js)
// =============================================

// ─── Toast Notification Helper ──────────────
function showToast(message, type = 'green') {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const iconMap = { red: '🚨', green: '✅', yellow: '⚠️' };
    toast.innerHTML = `
    <span class="toast-icon">${iconMap[type] || '🔔'}</span>
    <div class="toast-body">
      <div class="toast-title">${type === 'red' ? 'Alert' : type === 'yellow' ? 'Notice' : 'Success'}</div>
      <div class="toast-msg">${message}</div>
    </div>
    <button class="toast-close" onclick="this.closest('.toast').remove()">✕</button>
  `;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
}

// ─── Sidebar Definition ──────────────────────
const SIDEBAR_ITEMS = [
    { section: 'Core' },
    { route: 'home', icon: '🏠', label: 'Home' },
    { route: 'triage', icon: '🚨', label: 'AI Voice Triage' },
    { route: 'abha', icon: '🪪', label: 'ABHA + EMR' },
    { route: 'doctors', icon: '🔎', label: 'Find Doctors' },

    { section: 'Pharmacy' },
    { route: 'rx', icon: '📋', label: 'Upload Prescription' },
    { route: 'pharmacy', icon: '💊', label: 'Jan Aushadhi Store' },
    { route: 'scanner', icon: '🔍', label: 'Fake Drug Scanner' },
    { route: 'checkout', icon: '🛒', label: 'Cart & Checkout' },
    { route: 'tracking', icon: '🛵', label: 'Order Tracking' },

    { section: 'Health' },
    { route: 'reminders', icon: '⏰', label: 'Dose Reminders' },
    { route: 'followup', icon: '🔁', label: 'Day 7 Follow-up' },
    { route: 'reports', icon: '🧪', label: 'Diagnostic Reports' },
    { route: 'family', icon: '👨‍👩‍👧‍👦', label: 'Family Hub' },

    { section: 'Pro Tools' },
    { route: 'dashboard', icon: '👨‍⚕️', label: 'Doctor Dashboard' },
    { route: 'notifications', icon: '🔔', label: 'Notifications' },
];

function buildSidebar() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    sidebar.innerHTML = SIDEBAR_ITEMS.map(item => {
        if (item.section) {
            return `<div class="sidebar-section">${item.section}</div>`;
        }
        return `
      <button class="sidebar-item" data-route="${item.route}" onclick="Router.navigate('${item.route}')">
        <span class="icon">${item.icon}</span>
        <span>${item.label}</span>
      </button>
    `;
    }).join('');
}

// ─── Route Registration ──────────────────────
function registerRoutes() {
    Router.register('home', renderHome);
    Router.register('triage', renderTriage);
    Router.register('abha', renderAbha);
    Router.register('doctors', renderDoctors);
    Router.register('rx', renderRx);
    Router.register('pharmacy', renderPharmacy);
    Router.register('scanner', renderScanner);
    Router.register('checkout', renderCheckout);
    Router.register('tracking', renderTracking);
    Router.register('reminders', renderReminders);
    Router.register('followup', renderFollowup);
    Router.register('reports', renderReports);
    Router.register('family', renderFamily);
    Router.register('dashboard', renderDashboard);
    Router.register('notifications', renderNotifications);
}

// ─── Mobile Sidebar Toggle ───────────────────
function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    if (!sidebar) return;
    sidebar.classList.toggle('mobile-open');
}

// ─── Language Toggle ──────────────────────────
function changeLang(lang) {
    TB.lang = lang;
    showToast(`🌐 Language switched to ${TB.langs[lang]}`, 'green');
}

// ─── Live Clock ──────────────────────────────
function startClock() {
    const el = document.getElementById('live-clock');
    if (!el) return;
    const update = () => {
        const now = new Date();
        el.textContent = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    };
    update();
    setInterval(update, 1000);
}

// ─── Bootstrap ───────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    buildSidebar();
    registerRoutes();
    Router.init();
    startClock();

    // Random live notification after 5s (demo)
    setTimeout(() => {
        showToast('🚨 New RED triage: Ravi Kumar – Chest Pain → Room 3', 'red');
    }, 5000);
    // Dose reminder after 12s
    setTimeout(() => {
        showToast('💊 दवाई याद: Amlodipine 5mg – पानी के साथ लें (Dose reminder)', 'yellow');
    }, 12000);
});
