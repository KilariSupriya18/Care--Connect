// =============================================
// TriageBharat – Jan Aushadhi Pharmacy Page
// =============================================

function renderPharmacy() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#4CAF50,#2E7D32);font-size:1.4rem">💊</div>
      <div>
        <h1>Jan Aushadhi Store</h1>
        <p class="font-hindi" style="color:var(--text-muted)">जन औषधि — 90% सस्ती दवाइयां, PMBJP प्रमाणित</p>
      </div>
    </div>
    <div class="flex items-center gap-4">
      <p>75,000+ generic medicines. CDSCO verified. Doorstep delivery.</p>
      <button class="btn btn-primary" onclick="Router.navigate('checkout')">
        🛒 Cart (<span id="cart-count">0</span>)
      </button>
    </div>
  </div>

  <!-- Savings Banner -->
  <div class="card-saffron flex items-center gap-4" style="margin-bottom:var(--space-6)">
    <span style="font-size:2rem">💰</span>
    <div>
      <div style="font-weight:700;font-size:1.1rem">Save up to 90% on medicines</div>
      <div style="font-size:0.85rem;color:var(--text-secondary)">
        Paracetamol: ₹3 vs ₹28 brand • Amoxicillin: ₹8 vs ₹75 • Metformin: ₹5 vs ₹45
      </div>
    </div>
    <div style="margin-left:auto;text-align:right">
      <div style="font-size:0.75rem;color:var(--text-muted)">10,500+ PMBJP stores nationwide</div>
    </div>
  </div>

  <!-- Search -->
  <div class="grid grid-cols-2 gap-6" style="margin-bottom:var(--space-6)">
    <div class="search-input-wrap">
      <span class="search-icon">🔍</span>
      <input class="form-input" id="med-search" placeholder="Search medicines, generics, conditions..."
        oninput="filterMedicines(this.value)">
    </div>
    <div class="flex gap-3">
      <select class="form-select flex-1" onchange="filterCategory(this.value)">
        <option value="">All Categories</option>
        <option>Analgesic/Antipyretic</option>
        <option>Antibiotic</option>
        <option>Anti-diabetic</option>
        <option>Anti-hypertensive</option>
        <option>Antacid/PPI</option>
        <option>Antihistamine</option>
        <option>Supplement</option>
      </select>
      <button class="btn btn-secondary" onclick="Router.navigate('rx')">📋 Upload Rx</button>
      <button class="btn btn-secondary" onclick="Router.navigate('scanner')">🔍 Scan Drug</button>
    </div>
  </div>

  <!-- Medicine Grid -->
  <div class="grid grid-cols-3 gap-4" id="med-grid">
    ${renderMedicineCards(TB.medicines)}
  </div>

  <!-- Jan Aushadhi Stores Nearby -->
  <div class="card" style="margin-top:var(--space-8)">
    <div class="flex justify-between items-center" style="margin-bottom:var(--space-4)">
      <h3 style="font-weight:700">📍 Nearest Jan Aushadhi Stores</h3>
      <button class="btn btn-secondary btn-sm" onclick="Router.navigate('tracking')">See on Map</button>
    </div>
    <div class="grid grid-cols-2 gap-4">
      ${TB.stores.map(s => `
        <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-4)">
          <div class="flex justify-between items-start">
            <div>
              <div style="font-weight:600;font-size:0.9rem">${s.name}</div>
              <div style="font-size:0.8rem;color:var(--text-muted)">${s.area} • ${s.distance}</div>
              <div style="font-size:0.75rem;color:var(--text-muted)">⏰ ${s.time}</div>
            </div>
            <span class="badge ${s.open ? 'badge-green' : 'badge-red'}">${s.open ? 'Open' : 'Closed'}</span>
          </div>
          <div class="flex gap-2" style="margin-top:var(--space-3)">
            <button class="btn btn-secondary btn-sm flex-1">📞 Call</button>
            <button class="btn btn-primary btn-sm flex-1" onclick="scheduleDelivery()">🛵 Deliver</button>
          </div>
        </div>
      `).join('')}
    </div>
  </div>
  `;
}

function renderMedicineCards(meds) {
    return meds.map(m => `
    <div class="card medicine-card" id="med-${m.id}">
      <div class="flex justify-between items-start" style="margin-bottom:var(--space-3)">
        <div class="medicine-icon">💊</div>
        <div class="flex gap-1">
          ${m.in_stock ? '<span class="badge badge-green" style="font-size:0.65rem">In Stock</span>' : '<span class="badge badge-red" style="font-size:0.65rem">Out of Stock</span>'}
          <button class="btn btn-sm" style="padding:2px 6px;background:var(--bg-glass);border:1px solid var(--border-subtle)" onclick="scanDrug(${m.id})" title="Verify with CDSCO">🔍</button>
        </div>
      </div>
      <div style="font-weight:700;font-size:0.95rem;margin-bottom:var(--space-1)">${m.name}</div>
      <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:var(--space-1)">Generic: ${m.generic}</div>
      <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:var(--space-3)">Brand: ${m.brand}</div>
      <div class="flex items-center gap-2" style="margin-bottom:var(--space-3)">
        <span style="font-size:1.2rem;font-weight:800;color:var(--urgency-green)">₹${m.janPrice}</span>
        <span style="font-size:0.8rem;color:var(--text-muted);text-decoration:line-through">₹${m.brandPrice}</span>
        <span class="tag tag-green" style="font-size:0.65rem">Save ${Math.round((1 - m.janPrice / m.brandPrice) * 100)}%</span>
      </div>
      <div style="font-size:0.7rem;color:var(--text-muted);margin-bottom:var(--space-3)">
        📍 ${m.store}<br>
        Batch: ${m.batch} • Exp: ${m.expiry}
      </div>
      <button class="btn btn-primary btn-block btn-sm ${!m.in_stock ? 'btn-disabled' : ''}"
        onclick="addToCart(${m.id})" ${!m.in_stock ? 'disabled' : ''}>
        ${m.in_stock ? '🛒 Add to Cart' : '⚠️ Unavailable'}
      </button>
    </div>
  `).join('');
}

function filterMedicines(query) {
    const q = query.toLowerCase();
    const grid = document.getElementById('med-grid');
    if (!grid) return;
    const filtered = TB.medicines.filter(m =>
        m.name.toLowerCase().includes(q) ||
        m.generic.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    );
    grid.innerHTML = renderMedicineCards(filtered.length ? filtered : TB.medicines);
}

function filterCategory(cat) {
    const grid = document.getElementById('med-grid');
    if (!grid) return;
    const filtered = cat ? TB.medicines.filter(m => m.category === cat) : TB.medicines;
    grid.innerHTML = renderMedicineCards(filtered);
}

function addToCart(medId) {
    const med = TB.medicines.find(m => m.id === medId);
    if (!med || !med.in_stock) return;
    const existing = TB.cart.find(c => c.id === medId);
    if (existing) {
        existing.qty++;
    } else {
        TB.cart.push({ id: medId, qty: 1, ...med });
    }
    updateCartCount();
    showToast(`✅ ${med.name} added to cart — ₹${med.janPrice}`, 'green');
}

function updateCartCount() {
    const el = document.getElementById('cart-count');
    if (el) el.textContent = TB.cart.reduce((acc, c) => acc + c.qty, 0);
}

function scanDrug(id) {
    const med = TB.medicines.find(m => m.id === id);
    if (med) {
        Router.navigate('scanner');
        setTimeout(() => { if (window.preScanBatch) preScanBatch(med.batch); }, 500);
    }
}

function scheduleDelivery() {
    showToast('🛵 Delivery scheduled – arriving in 45 min (Urban) / 1-2 days (Rural)', 'green');
}

window.init_pharmacy = function () { updateCartCount(); };
