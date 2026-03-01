// =============================================
// TriageBharat – Remaining Pages (Compact)
// Covers: Reminders, Notifications, Tracking,
//         Reports, Rx, Checkout, Follow-up, Doctors
// =============================================

// ─────────────────────────────────────────────
// DOSE REMINDERS & ADHERENCE
// ─────────────────────────────────────────────
function renderReminders() {
    const adherence = Math.round((TB.reminders.filter(r => r.taken).length / TB.reminders.length) * 100);
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#00BCD4,#006064);font-size:1.4rem">⏰</div>
      <div><h1>Dose Reminders</h1><p class="font-hindi" style="color:var(--text-muted)">दवाई याद दिलाना — 80% पालन दर</p></div>
    </div>
    <p>Voice nudges in your language. Pill photo verification. Day-5 & Day-7 follow-up auto-scheduled.</p>
  </div>
  <!-- Adherence Score -->
  <div class="card-saffron" style="margin-bottom:var(--space-6);text-align:center">
    <div style="font-size:3rem;font-weight:900;color:${adherence >= 80 ? 'var(--urgency-green)' : 'var(--urgency-yellow)'}">${adherence}%</div>
    <div style="font-weight:700;font-size:1.1rem;margin-bottom:4px">Adherence Rate Today</div>
    <div style="font-size:0.85rem;color:var(--text-secondary)">National average: 40% | TriageBharat: 80%</div>
    <div class="progress-bar-wrap" style="margin-top:var(--space-4)">
      <div class="progress-bar ${adherence >= 80 ? 'green' : ''}" style="--bar-w:${adherence}%"></div>
    </div>
  </div>
  <!-- Today's Doses -->
  <div class="card" style="margin-bottom:var(--space-4)">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">💊 Today's Doses — ${new Date().toLocaleDateString('en-IN')}</h3>
    <div style="display:flex;flex-direction:column;gap:var(--space-3)">
    ${TB.reminders.map(r => `
      <div class="flex items-center gap-4" style="padding:var(--space-4);background:var(--bg-glass);border-radius:var(--radius-lg);border-left:3px solid ${r.taken ? 'var(--urgency-green)' : 'var(--urgency-yellow)'}">
        <span style="font-size:1.5rem">${r.taken ? '✅' : '⏰'}</span>
        <div class="flex-1">
          <div style="font-weight:700">${r.med}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">🕐 ${r.time} • Streak: ${r.streak} days</div>
          ${!r.taken ? `<div class="font-hindi" style="font-size:0.8rem;color:var(--urgency-yellow)">पानी के साथ लें — Take with water</div>` : ''}
        </div>
        <div class="flex gap-2">
          ${!r.taken ? `
            <button class="btn btn-success btn-sm" onclick="markDoseTaken(${r.id})">✅ Taken</button>
            <button class="btn btn-secondary btn-sm" onclick="snooze(${r.id})">😴 Snooze</button>
          ` : `<span class="badge badge-green">Done 🎉</span>`}
        </div>
      </div>
    `).join('')}
    </div>
  </div>
  <!-- Streak Calendar -->
  <div class="card">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">📅 12-Day Streak — Keep it up!</h3>
    <div style="display:flex;gap:var(--space-2);flex-wrap:wrap">
      ${[...Array(12)].map((_, i) => `
        <div style="width:36px;height:36px;border-radius:var(--radius-sm);background:${i < 11 ? 'var(--urgency-green-bg)' : 'var(--bg-glass)'};border:1px solid ${i < 11 ? 'var(--urgency-green)' : 'var(--border-subtle)'};display:flex;align-items:center;justify-content:center;font-size:0.75rem;color:${i < 11 ? 'var(--urgency-green)' : 'var(--text-muted)'}">
          ${i < 11 ? '✓' : new Date(Date.now()).getDate()}
        </div>
      `).join('')}
    </div>
    <div class="flex gap-3" style="margin-top:var(--space-4)">
      <button class="btn btn-primary flex-1" onclick="Router.navigate('followup')">📋 Day 7 Check-in</button>
      <button class="btn btn-secondary flex-1" onclick="showToast('📲 WhatsApp reminders enabled for all doses','green')">📲 Enable WhatsApp</button>
    </div>
  </div>`;
}
function markDoseTaken(id) {
    const r = TB.reminders.find(x => x.id === id);
    if (r) { r.taken = true; r.streak++; }
    showToast('✅ Dose marked taken! Streak continues 🔥', 'green');
    Router.navigate('reminders');
}
function snooze(id) { showToast('😴 Reminder snoozed 30 minutes', 'yellow'); }
window.init_reminders = function () { };

// ─────────────────────────────────────────────
// SMART NOTIFICATIONS CENTER
// ─────────────────────────────────────────────
function renderNotifications() {
    const unread = TB.notifications.filter(n => !n.read).length;
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#4CAF50,#1B5E20);font-size:1.4rem">🔔</div>
      <div><h1>Notifications <span class="badge badge-red" style="font-size:0.75rem">${unread} new</span></h1>
      <p class="font-hindi" style="color:var(--text-muted)">WhatsApp + SMS — 98% ओपन रेट</p></div>
    </div>
    <div class="flex gap-3">
      <button class="btn btn-secondary btn-sm" onclick="markAllRead()">✓ Mark all read</button>
      <button class="btn btn-primary btn-sm" onclick="showToast('📲 WhatsApp notifications enabled!','green')">📲 Enable WhatsApp</button>
    </div>
  </div>

  <!-- Notif Types Legend -->
  <div class="card-saffron" style="margin-bottom:var(--space-6)">
    <div style="font-weight:700;margin-bottom:var(--space-3)">8 Smart Notification Types — Multilingual</div>
    <div class="flex gap-3 flex-wrap">
      ${[
            { icon: '🚨', label: 'Emergency' },
            { icon: '💊', label: 'Dose Reminder' },
            { icon: '🛵', label: 'Delivery ETA' },
            { icon: '✅', label: 'Verify' },
            { icon: '📅', label: 'Appointment' },
            { icon: '🎉', label: 'Complete' },
            { icon: '🔁', label: 'Follow-up' },
            { icon: '📋', label: 'Rx Saved' },
        ].map(t => `<span class="chip">${t.icon} ${t.label}</span>`).join('')}
    </div>
  </div>

  <!-- Notification List -->
  <div class="card">
    <div style="display:flex;flex-direction:column;gap:var(--space-3)">
      ${TB.notifications.map(n => `
        <div class="notif-item ${!n.read ? 'unread' : ''}" onclick="mReadNotif(${n.id})"
          style="padding:var(--space-4);background:${!n.read ? 'var(--bg-glass-strong)' : 'var(--bg-glass)'};border-radius:var(--radius-lg);border-left:3px solid ${!n.read ? 'var(--brand-saffron)' : 'var(--border-subtle)'};cursor:pointer;transition:var(--transition-fast)">
          <div class="flex items-center gap-3">
            <span style="font-size:1.5rem">${n.icon}</span>
            <div class="flex-1">
              <div class="flex justify-between">
                <div>
                  <span style="font-weight:700;font-size:0.9rem">${n.title}</span>
                  <span class="font-hindi" style="font-size:0.78rem;color:var(--text-muted);margin-left:8px">${n.titleHi}</span>
                </div>
                <span style="font-size:0.75rem;color:var(--text-muted)">${n.time} ago</span>
              </div>
              <div style="font-size:0.85rem;color:var(--text-secondary);margin-top:4px">${n.msg}</div>
            </div>
            ${!n.read ? '<div style="width:8px;height:8px;border-radius:50%;background:var(--brand-saffron);flex-shrink:0"></div>' : ''}
          </div>
        </div>
      `).join('')}
    </div>
  </div>`;
}
function mReadNotif(id) { const n = TB.notifications.find(x => x.id === id); if (n) n.read = true; }
function markAllRead() { TB.notifications.forEach(n => n.read = true); Router.navigate('notifications'); }
window.init_notifications = function () { };

// ─────────────────────────────────────────────
// ORDER TRACKING
// ─────────────────────────────────────────────
function renderTracking() {
    const o = TB.order;
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#FF6B35,#E05520);font-size:1.4rem">🛵</div>
      <div><h1>Order Tracking</h1><p class="font-hindi" style="color:var(--text-muted)">45 मिनट में डिलीवरी — नजदीकी जन औषधि स्टोर</p></div>
    </div>
  </div>
  <!-- Order ETA -->
  <div class="card-saffron" style="margin-bottom:var(--space-6);text-align:center">
    <div style="font-size:3rem;font-weight:900;color:var(--brand-saffron)">${o.eta}</div>
    <div style="font-weight:700;font-size:1.2rem">Estimated Arrival</div>
    <div style="font-size:0.85rem;color:var(--text-secondary)">Order #${o.id} • Rider: ${o.rider} (${o.phone})</div>
  </div>
  <!-- Progress Steps -->
  <div class="card" style="margin-bottom:var(--space-6)">
    <h3 style="font-weight:700;margin-bottom:var(--space-6)">📦 Delivery Progress</h3>
    <div style="display:flex;align-items:center;gap:0">
      ${o.steps.map((s, i) => `
        <div style="flex:1;text-align:center">
          <div style="width:40px;height:40px;border-radius:50%;background:${i <= o.currentStep ? 'var(--gradient-saffron)' : 'var(--bg-glass)'};border:2px solid ${i <= o.currentStep ? 'var(--brand-saffron)' : 'var(--border-subtle)'};display:flex;align-items:center;justify-content:center;margin:0 auto var(--space-2);font-size:1.1rem;color:${i <= o.currentStep ? 'white' : 'var(--text-muted)'}">
            ${i < o.currentStep ? '✓' : i === o.currentStep ? '🛵' : '○'}
          </div>
          <div style="font-size:0.72rem;font-weight:${i === o.currentStep ? '700' : '400'};color:${i <= o.currentStep ? 'var(--text-primary)' : 'var(--text-muted)'}">
            ${s}
          </div>
        </div>
        ${i < o.steps.length - 1 ? `<div style="flex:0.3;height:2px;background:${i < o.currentStep ? 'var(--brand-saffron)' : 'var(--border-subtle)'}"></div>` : ''}
      `).join('')}
    </div>
  </div>
  <!-- Order Items -->
  <div class="grid grid-cols-2 gap-6">
    <div class="card">
      <h4 style="font-weight:700;margin-bottom:var(--space-3)">🛒 Order Details</h4>
      ${o.items.map(item => `
        <div class="flex items-center gap-3" style="padding:var(--space-2) 0;border-bottom:1px solid var(--border-subtle)">
          <span>💊</span><span style="flex:1;font-size:0.9rem">${item}</span>
        </div>
      `).join('')}
      <div class="flex justify-between" style="margin-top:var(--space-3);font-weight:700">
        <span>Total (Jan Aushadhi)</span><span style="color:var(--urgency-green)">₹${o.total}</span>
      </div>
    </div>
    <div class="card">
      <h4 style="font-weight:700;margin-bottom:var(--space-3)">📍 Store & Rider</h4>
      <div style="font-size:0.85rem;margin-bottom:var(--space-3)"><strong>From:</strong> ${o.store}</div>
      <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-3)">
        <div style="font-weight:700">🛵 ${o.rider}</div>
        <div style="font-size:0.8rem;color:var(--text-muted)">${o.phone}</div>
        <div class="flex gap-2" style="margin-top:var(--space-3)">
          <button class="btn btn-primary btn-sm flex-1" onclick="showToast('📞 Calling rider...','green')">📞 Call</button>
          <button class="btn btn-secondary btn-sm flex-1" onclick="showToast('💬 WhatsApp message sent','green')">💬 WhatsApp</button>
        </div>
      </div>
    </div>
  </div>`;
}
window.init_tracking = function () { };

// ─────────────────────────────────────────────
// DIAGNOSTIC REPORTS
// ─────────────────────────────────────────────
function renderReports() {
    const abnormal = TB.reports.filter(r => r.status === 'ABNORMAL').length;
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#F44336,#B71C1C);font-size:1.4rem">🧪</div>
      <div><h1>Diagnostic Reports</h1><p class="font-hindi" style="color:var(--text-muted)">डिजिटल रिपोर्ट — घर पर कलेक्शन</p></div>
    </div>
    <div class="flex gap-3">
      <span class="badge badge-red">${abnormal} Abnormal</span>
      <button class="btn btn-primary btn-sm" onclick="bookHomeCollection()">🏠 Book Home Collection</button>
    </div>
  </div>
  <!-- Reports Grid -->
  <div class="grid grid-cols-3 gap-4" style="margin-bottom:var(--space-6)">
    ${TB.reports.map(r => `
      <div class="card" style="border-top:3px solid ${r.status === 'ABNORMAL' ? 'var(--urgency-red)' : 'var(--urgency-green)'}">
        <div class="flex justify-between items-start" style="margin-bottom:var(--space-3)">
          <span style="font-size:2rem">${r.icon}</span>
          <span class="badge badge-${r.status === 'ABNORMAL' ? 'red' : 'green'}" style="font-size:0.65rem">${r.status}</span>
        </div>
        <div style="font-weight:700;font-size:0.9rem;margin-bottom:var(--space-1)">${r.name}</div>
        <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:var(--space-3)">${r.lab} • ${r.date}</div>
        <div style="font-size:1.1rem;font-weight:800;color:${r.status === 'ABNORMAL' ? 'var(--urgency-red)' : 'var(--urgency-green)'};margin-bottom:var(--space-1)">${r.result}</div>
        <div style="font-size:0.72rem;color:var(--text-muted)">Normal: ${r.normal}</div>
        ${r.status === 'ABNORMAL' ? `<button class="btn btn-danger btn-sm btn-block" style="margin-top:var(--space-3)" onclick="Router.navigate('doctors')">🩺 Consult Doctor</button>` : '<div style="margin-top:var(--space-3);color:var(--urgency-green);font-size:0.8rem">✅ Within normal range</div>'}
      </div>
    `).join('')}
  </div>
  <div class="card">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">📅 Schedule New Tests</h3>
    <div class="grid grid-cols-3 gap-3">
      ${['HbA1c (₹280)', 'Lipid Profile (₹350)', 'CBC (₹180)', 'LFT (₹450)', 'TSH (₹320)', 'Urine R/E (₹120)'].map(t => `
        <button class="btn btn-secondary" onclick="bookTest('${t.split('(')[0].trim()}')">${t}</button>
      `).join('')}
    </div>
  </div>`;
}
function bookHomeCollection() { showToast('🏠 Home collection booked — phlebotomist arrives tomorrow 7-9 AM', 'green'); }
function bookTest(name) { showToast(`🧪 ${name} test booked — report in 24 hours`, 'green'); }
window.init_reports = function () { };

// ─────────────────────────────────────────────
// PRESCRIPTION UPLOAD PAGE
// ─────────────────────────────────────────────
function renderRx() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#2196F3,#0D47A1);font-size:1.4rem">📋</div>
      <div><h1>Prescription Upload</h1><p class="font-hindi" style="color:var(--text-muted)">पर्चा अपलोड करें — AI दवाई सूची बनाएगा</p></div>
    </div>
    <p>Upload Rx photo, voice-dictate, or type. AI extracts medicines → adds to Jan Aushadhi cart automatically.</p>
  </div>
  <div class="grid grid-cols-2 gap-6">
    <div>
      <!-- Upload Options -->
      <div class="card" style="margin-bottom:var(--space-4)">
        <h3 style="font-weight:700;margin-bottom:var(--space-4)">Upload Prescription</h3>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:var(--space-3);margin-bottom:var(--space-4)">
          ${[
            { icon: '📷', label: 'Take Photo', action: "simulateRxOCR('photo')" },
            { icon: '🖼️', label: 'Upload Image', action: "simulateRxOCR('upload')" },
            { icon: '🎤', label: 'Voice Dictate', action: "simulateRxOCR('voice')" },
            { icon: '⌨️', label: 'Type Rx', action: "toggleTypeRx()" },
        ].map(o => `
            <button class="btn btn-secondary" style="height:72px;flex-direction:column;gap:4px" onclick="${o.action}">
              <span style="font-size:1.5rem">${o.icon}</span>
              <span style="font-size:0.8rem">${o.label}</span>
            </button>
          `).join('')}
        </div>
        <div id="type-rx-input" style="display:none">
          <textarea class="form-input" rows="4" id="rx-text-input" placeholder="Type medicine names, dosage..."></textarea>
          <button class="btn btn-primary btn-block" style="margin-top:var(--space-3)" onclick="processTypedRx()">🔍 Extract Medicines</button>
        </div>
        <!-- Upload Drop Zone -->
        <div id="doc-rx-zone" style="border:2px dashed var(--border-medium);border-radius:var(--radius-xl);padding:var(--space-8);text-align:center;cursor:pointer;transition:border-color 0.2s"
          onclick="simulateRxOCR('upload')" onmouseover="this.style.borderColor='var(--brand-saffron)'" onmouseout="this.style.borderColor='var(--border-medium)'">
          <div style="font-size:2.5rem;margin-bottom:var(--space-3)">🖼️</div>
          <p style="color:var(--text-muted);font-size:0.85rem">Drag & drop or click to upload prescription</p>
        </div>
      </div>
      <!-- Past Prescriptions -->
      <div class="card">
        <h4 style="font-weight:700;margin-bottom:var(--space-3)">📁 Past Prescriptions</h4>
        ${TB.emrHistory.map(e => `
          <div class="flex items-center gap-3" style="padding:var(--space-3);background:var(--bg-glass);border-radius:var(--radius-md);margin-bottom:var(--space-2)">
            <span style="font-size:1.2rem">📋</span>
            <div class="flex-1">
              <div style="font-weight:600;font-size:0.85rem">${e.doctor}</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">${e.date} • ${e.medications.length} medicines</div>
            </div>
            <button class="btn btn-sm btn-secondary" onclick="reorderRx('${e.date}')">🔄 Reorder</button>
          </div>
        `).join('')}
      </div>
    </div>
    <!-- Right: Extracted Medicines -->
    <div>
      <div class="card" id="rx-result-idle" style="min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center">
        <div style="font-size:4rem;margin-bottom:var(--space-4)">🏷️</div>
        <p style="color:var(--text-muted)">Upload a prescription to see extracted medicines</p>
      </div>
      <div id="rx-loading" style="display:none;" class="card">
        <div style="text-align:center;padding:var(--space-8)">
          <div class="spinner" style="width:48px;height:48px;margin:0 auto var(--space-4)"></div>
          <p>AI extracting medicines from Rx...</p>
        </div>
      </div>
      <div id="rx-result" style="display:none"></div>
    </div>
  </div>`;
}
function toggleTypeRx() { const el = document.getElementById('type-rx-input'); if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none'; }
function processTypedRx() { simulateRxOCR('typed'); }
function simulateRxOCR(type) {
    document.getElementById('rx-result-idle').style.display = 'none';
    document.getElementById('rx-result').style.display = 'none';
    document.getElementById('rx-loading').style.display = 'block';
    setTimeout(() => {
        document.getElementById('rx-loading').style.display = 'none';
        document.getElementById('rx-result').style.display = 'block';
        const meds = TB.emrHistory[0].medications;
        document.getElementById('rx-result').innerHTML = `
      <div class="card" style="animation:fadeInUp 0.35s ease-out">
        <div class="flex items-center gap-2 mb-4">
          <span class="badge badge-green">✅ AI Extracted</span>
          <span style="font-size:0.85rem;color:var(--text-muted)">${meds.length} medicines from Rx</span>
        </div>
        ${meds.map(m => {
            const gm = TB.medicines.find(x => m.includes(x.name.split(' ')[0]));
            return `
          <div class="flex items-center justify-between" style="padding:var(--space-3);background:var(--bg-glass);border-radius:var(--radius-md);margin-bottom:var(--space-2)">
            <div class="flex items-center gap-3">
              <span>💊</span>
              <div>
                <div style="font-weight:600;font-size:0.9rem">${m}</div>
                ${gm ? `<div style="font-size:0.75rem;color:var(--urgency-green)">Jan Aushadhi ₹${gm.janPrice} available</div>` : ''}
              </div>
            </div>
            ${gm ? `<button class="btn btn-sm btn-primary" onclick="addToCart(${gm.id})">Add ₹${gm.janPrice}</button>` : '<span class="tag">Not found</span>'}
          </div>`;
        }).join('')}
        <button class="btn btn-primary btn-block" style="margin-top:var(--space-4)" onclick="addAllRxToCart()">🛒 Add All to Cart</button>
      </div>`;
        showToast(`✅ AI extracted ${meds.length} medicines from prescription`, 'green');
    }, 2000);
}
function reorderRx(date) { showToast(`🔄 Reordering prescription from ${date}`, 'green'); Router.navigate('pharmacy'); }
function addAllRxToCart() { TB.emrHistory[0].medications.forEach(m => { const gm = TB.medicines.find(x => m.includes(x.name.split(' ')[0])); if (gm) addToCart(gm.id); }); showToast('🛒 All medicines added to cart!', 'green'); Router.navigate('checkout'); }
window.init_rx = function () { };

// ─────────────────────────────────────────────
// CHECKOUT PAGE
// ─────────────────────────────────────────────
function renderCheckout() {
    const total = TB.cart.reduce((s, c) => s + c.janPrice * c.qty, 0);
    const savings = TB.cart.reduce((s, c) => s + (c.brandPrice - c.janPrice) * c.qty, 0);
    return `
  <div class="page-header">
    <h1>🛒 Checkout</h1>
    <p class="font-hindi" style="color:var(--text-muted)">UPI / Razorpay / स्वास्थ्य क्रेडिट</p>
  </div>
  ${TB.cart.length === 0 ? `
    <div class="empty-state"><div class="icon">🛒</div><h3>Cart is empty</h3><button class="btn btn-primary" onclick="Router.navigate('pharmacy')">Browse Medicines</button></div>
  ` : `
  <div class="grid grid-cols-2 gap-6">
    <div>
      <div class="card" style="margin-bottom:var(--space-4)">
        <h3 style="font-weight:700;margin-bottom:var(--space-4)">Order Summary</h3>
        ${TB.cart.map(c => `
          <div class="flex items-center justify-between" style="padding:var(--space-3) 0;border-bottom:1px solid var(--border-subtle)">
            <div class="flex items-center gap-3">
              <span>💊</span>
              <div>
                <div style="font-size:0.9rem;font-weight:600">${c.name}</div>
                <div style="font-size:0.75rem;color:var(--urgency-green)">₹${c.janPrice} × ${c.qty} (Jan Aushadhi)</div>
              </div>
            </div>
            <div class="flex items-center gap-2">
              <button class="btn btn-sm" style="padding:2px 8px;background:var(--bg-glass)" onclick="changeQty(${c.id},-1)">−</button>
              <span style="font-weight:700">${c.qty}</span>
              <button class="btn btn-sm" style="padding:2px 8px;background:var(--bg-glass)" onclick="changeQty(${c.id},1)">+</button>
              <span style="font-weight:700;min-width:40px;text-align:right">₹${c.janPrice * c.qty}</span>
            </div>
          </div>
        `).join('')}
        <div class="flex justify-between" style="padding:var(--space-3) 0;color:var(--urgency-green)">
          <span>💰 Savings vs brands</span><span style="font-weight:700">−₹${savings}</span>
        </div>
        <div class="flex justify-between" style="padding:var(--space-3) 0;font-weight:800;font-size:1.1rem">
          <span>Total</span><span>₹${total}</span>
        </div>
      </div>
      <div class="card">
        <h4 style="font-weight:700;margin-bottom:var(--space-3)">📍 Delivery Address</h4>
        <textarea class="form-input" rows="2" placeholder="Enter delivery address or use GPS location..."></textarea>
        <button class="btn btn-secondary btn-block" style="margin-top:var(--space-3)" onclick="useGPS()">📍 Use GPS Location</button>
        <div style="font-size:0.8rem;color:var(--text-muted);margin-top:var(--space-2)">
          Urban delivery: 45 min • Rural: 1-2 days
        </div>
      </div>
    </div>
    <div>
      <div class="card">
        <h3 style="font-weight:700;margin-bottom:var(--space-4)">💳 Payment</h3>
        <div style="display:flex;flex-direction:column;gap:var(--space-3);margin-bottom:var(--space-4)">
          ${[
            { icon: '📱', label: 'UPI / QR Code', sub: 'PhonePe, GPay, BHIM', selected: true },
            { icon: '💳', label: 'Card / Net Banking', sub: 'Razorpay secured' },
            { icon: '🏥', label: 'Health Credits', sub: '5% cashback on every order' },
            { icon: '📦', label: 'Cash on Delivery', sub: 'Available for <₹500 orders' },
        ].map((p, i) => `
            <div class="flex items-center gap-3" style="padding:var(--space-3);background:${i === 0 ? 'rgba(255,107,53,0.1)' : 'var(--bg-glass)'};border:1px solid ${i === 0 ? 'var(--brand-saffron)' : 'var(--border-subtle)'};border-radius:var(--radius-lg);cursor:pointer"
              onclick="selectPayment(this)">
              <span style="font-size:1.3rem">${p.icon}</span>
              <div class="flex-1">
                <div style="font-weight:600;font-size:0.9rem">${p.label}</div>
                <div style="font-size:0.75rem;color:var(--text-muted)">${p.sub}</div>
              </div>
              <div style="width:18px;height:18px;border-radius:50%;border:2px solid ${i === 0 ? 'var(--brand-saffron)' : 'var(--border-medium)'};background:${i === 0 ? 'var(--brand-saffron)' : 'transparent'};display:flex;align-items:center;justify-content:center;font-size:0.6rem;color:white">
                ${i === 0 ? '✓' : ''}
              </div>
            </div>
          `).join('')}
        </div>
        <button class="btn btn-primary btn-block btn-lg" onclick="placeOrder()">
          🛒 Place Order — ₹${total} 
        </button>
        <div style="text-align:center;font-size:0.75rem;color:var(--text-muted);margin-top:var(--space-3)">
          🔒 Secured by Razorpay • 256-bit SSL
        </div>
      </div>
    </div>
  </div>
  `}`;
}
function changeQty(id, delta) { const c = TB.cart.find(x => x.id === id); if (c) { c.qty += delta; if (c.qty <= 0) TB.cart = TB.cart.filter(x => x.id !== id); } Router.navigate('checkout'); }
function selectPayment(el) { document.querySelectorAll('[onclick^="selectPayment"]').forEach(e => { e.style.background = 'var(--bg-glass)'; e.style.borderColor = 'var(--border-subtle)'; }); el.style.background = 'rgba(255,107,53,0.1)'; el.style.borderColor = 'var(--brand-saffron)'; }
function useGPS() { showToast('📍 GPS location detected: Banjara Hills, Hyderabad', 'green'); }
function placeOrder() { showToast('🎉 Order placed! Delivering in 45 min via Jan Aushadhi', 'green'); TB.cart = []; Router.navigate('tracking'); }
window.init_checkout = function () { };

// ─────────────────────────────────────────────
// DAY-7 FOLLOW-UP PAGE
// ─────────────────────────────────────────────
function renderFollowup() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#4CAF50,#1B5E20);font-size:1.4rem">🔁</div>
      <div><h1>Day 7 Follow-up Check</h1><p class="font-hindi" style="color:var(--text-muted)">दिन 7 जाँच — क्या आप ठीक हैं?</p></div>
    </div>
    <p>Automated Day-5 completion check and Day-7 re-triage. Catch complications early.</p>
  </div>
  <!-- Timeline -->
  <div class="card" style="margin-bottom:var(--space-6)">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">📅 Treatment Timeline</h3>
    <div style="display:flex;flex-direction:column;gap:var(--space-4)">
      ${[
            { day: 'Day 1', icon: '🚨', status: 'TRIAGE', desc: 'Chest pain → RED → Dr. Khan → Rx issued', done: true, color: 'var(--urgency-red)' },
            { day: 'Day 1', icon: '💊', status: 'MEDICINE', desc: 'Jan Aushadhi order delivered in 43 min', done: true, color: 'var(--urgency-green)' },
            { day: 'Day 1-7', icon: '⏰', status: 'ADHERENCE', desc: 'Daily voice reminders — 6/7 doses taken', done: true, color: 'var(--brand-saffron)' },
            { day: 'Day 5', icon: '🎉', status: 'CHECK-IN', desc: 'COMPLETE! Rate your recovery experience', done: true, color: 'var(--urgency-green)' },
            { day: 'Day 7', icon: '🔁', status: 'FOLLOW-UP', desc: 'Today — Please answer 5 quick questions', done: false, color: 'var(--brand-saffron)' },
        ].map(t => `
        <div class="flex items-center gap-4" style="padding:var(--space-3);background:${t.done ? 'var(--bg-glass)' : 'rgba(255,107,53,0.08)'};border-radius:var(--radius-lg);border-left:3px solid ${t.done ? 'var(--urgency-green)' : t.color}">
          <div style="font-size:1.5rem">${t.icon}</div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <span style="font-weight:700;font-size:0.85rem">${t.day}</span>
              <span class="badge ${t.done ? 'badge-green' : 'badge-yellow'}" style="font-size:0.65rem">${t.status}</span>
            </div>
            <div style="font-size:0.8rem;color:var(--text-secondary)">${t.desc}</div>
          </div>
          ${t.done ? '<span style="font-size:1.2rem">✅</span>' : '<span class="badge badge-yellow" style="font-size:0.7rem">TODAY</span>'}
        </div>
      `).join('')}
    </div>
  </div>
  <!-- Day-7 Questions -->
  <div class="card">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">❓ Day 7 Check — 5 Quick Questions</h3>
    <div id="followup-questions">
      ${[
            { q: 'How do you feel compared to Day 1?', opts: ['Much better 🎉', 'Slightly better', 'Same', 'Worse 😟'] },
            { q: 'Did you complete the full medication course?', opts: ['Yes, all doses ✅', 'Missed a few', 'Stopped early'] },
            { q: 'Any new symptoms appeared?', opts: ['No new symptoms', 'Mild discomfort', 'New symptoms appeared'] },
            { q: 'Side effects from medicines?', opts: ['None', 'Mild (manageable)', 'Severe — need help'] },
            { q: 'Rate your overall recovery (1-5):', opts: ['⭐', '⭐⭐', '⭐⭐⭐', '⭐⭐⭐⭐', '⭐⭐⭐⭐⭐'] },
        ].map((q, i) => `
        <div class="form-group" style="margin-bottom:var(--space-4)">
          <label class="form-label">${i + 1}. ${q.q}</label>
          <div class="chip-list" id="q-${i}">
            ${q.opts.map(o => `<div class="chip" onclick="selectFollowupAnswer(this,${i})">${o}</div>`).join('')}
          </div>
        </div>
      `).join('')}
      <div class="flex gap-3" style="margin-top:var(--space-6)">
        <button class="btn btn-primary flex-1 btn-lg" onclick="submitFollowup()">✅ Submit Check-in</button>
        <button class="btn btn-danger" onclick="Router.navigate('triage')">🚨 I Need Help — Re-Triage</button>
      </div>
    </div>
  </div>`;
}
function selectFollowupAnswer(el, qi) { document.querySelectorAll(`#q-${qi} .chip`).forEach(c => c.classList.remove('selected')); el.classList.add('selected'); }
function submitFollowup() { showToast('🎉 Day 7 check submitted! Recovery report saved to ABHA EMR', 'green'); setTimeout(() => showToast('📲 WhatsApp: "Great recovery! Next appointment March 15" sent', 'green'), 1500); }
window.init_followup = function () { };

// ─────────────────────────────────────────────
// FIND DOCTORS PAGE
// ─────────────────────────────────────────────
function renderDoctors() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:var(--gradient-blue);font-size:1.4rem">🔎</div>
      <div><h1>Find a Doctor</h1><p class="font-hindi" style="color:var(--text-muted)">AIIMS, Apollo, KIMS — सर्वश्रेष्ठ डॉक्टर खोजें</p></div>
    </div>
    <p>AI-powered doctor matching. Queue prediction. 87% accurate "next free" estimates.</p>
  </div>
  <div class="flex gap-4" style="margin-bottom:var(--space-6)">
    <div class="search-input-wrap flex-1">
      <span class="search-icon">🔍</span>
      <input class="form-input" placeholder="Search specialty, doctor, hospital..." oninput="filterDoctors(this.value)">
    </div>
    <select class="form-select" onchange="filterDoctorSpec(this.value)">
      <option value="">All Specialties</option>
      <option>General Medicine</option><option>Cardiology</option><option>Pediatrics</option>
      <option>Orthopedics</option><option>Gynecology</option><option>Pulmonology</option>
    </select>
  </div>
  <div class="grid grid-cols-2 gap-4" id="doctor-grid">
    ${TB.doctors.map(d => renderDoctorCard(d)).join('')}
  </div>`;
}
function renderDoctorCard(d) {
    return `
    <div class="card" style="border-left:3px solid ${d.available ? 'var(--urgency-green)' : 'var(--urgency-red)'}">
      <div class="flex items-center gap-4" style="margin-bottom:var(--space-4)">
        <div class="avatar-lg" style="background:var(--gradient-saffron)">${d.avatar}</div>
        <div class="flex-1">
          <div style="font-weight:700;font-size:1rem">${d.name}</div>
          <div style="font-size:0.8rem;color:var(--text-muted)">${d.specialty} • ${d.experience}yr exp</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">${d.hospital}</div>
          <div class="flex items-center gap-2" style="margin-top:4px">
            <span style="color:#FFD700;font-size:0.8rem">⭐ ${d.rating}</span>
            <span class="badge ${d.available ? 'badge-green' : 'badge-red'}">${d.available ? 'Available' : 'Busy'} • ${d.nextSlot}</span>
          </div>
        </div>
        <div style="text-align:right">
          <div style="font-weight:700;font-size:1rem">${d.fee === 0 ? 'Free' : '₹' + d.fee}</div>
          <div style="font-size:0.75rem;color:var(--text-muted)">${d.room}</div>
        </div>
      </div>
      <div class="chip-list" style="margin-bottom:var(--space-3)">
        ${d.lang.map(l => `<span class="chip" style="font-size:0.7rem">${l}</span>`).join('')}
      </div>
      <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:var(--space-3)">Queue: ${d.queue} patients</div>
      <div class="flex gap-3">
        <button class="btn btn-primary flex-1" onclick="bookDoc(${d.id})">📅 Book</button>
        <button class="btn btn-secondary" onclick="virtualConsult(${d.id})">💻 Virtual</button>
      </div>
    </div>`;
}
function filterDoctors(q) { const grid = document.getElementById('doctor-grid'); if (!grid) return; const filtered = TB.doctors.filter(d => d.name.toLowerCase().includes(q.toLowerCase()) || d.specialty.toLowerCase().includes(q.toLowerCase())); grid.innerHTML = filtered.map(d => renderDoctorCard(d)).join(''); }
function filterDoctorSpec(spec) { const grid = document.getElementById('doctor-grid'); if (!grid) return; const filtered = spec ? TB.doctors.filter(d => d.specialty === spec) : TB.doctors; grid.innerHTML = filtered.map(d => renderDoctorCard(d)).join(''); }
function bookDoc(id) { const d = TB.doctors.find(x => x.id === id); if (d) showToast(`📅 Appointment booked with ${d.name} → ${d.room} in ${d.nextSlot}`, 'green'); }
function virtualConsult(id) { const d = TB.doctors.find(x => x.id === id); if (d) showToast(`💻 Virtual consultation with ${d.name} — joining video call...`, 'green'); }
window.init_doctors = function () { };
