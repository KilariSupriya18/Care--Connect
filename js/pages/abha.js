// =============================================
// TriageBharat – ABHA Scan + EMR Page
// =============================================

function renderAbha() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#2196F3,#1565C0);font-size:1.4rem">🪪</div>
      <div>
        <h1>ABHA Scan + EMR</h1>
        <p class="hindi font-hindi">आभा स्वास्थ्य कार्ड से तुरंत मेडिकल इतिहास लोड करें</p>
      </div>
    </div>
    <p>Scan your ABHA Health Card to instantly load your complete medical history — no repeat tests needed.</p>
  </div>

  <div class="grid grid-cols-2 gap-6">
    <!-- Left: Scan Area -->
    <div>
      <div class="card" style="text-align:center">
        <h3 style="font-weight:700;margin-bottom:var(--space-4)">Scan ABHA QR Code</h3>
        <div class="abha-qr-area" id="abha-qr-area" onclick="simulateABHAScan()">
          <div class="qr-corners">
            <div class="corner tl"></div><div class="corner tr"></div>
            <div class="corner bl"></div><div class="corner br"></div>
          </div>
          <div class="qr-icon">🪪</div>
          <div class="qr-scan-line" id="qr-scan-line"></div>
          <p style="margin-top:var(--space-4);color:var(--text-muted);font-size:0.85rem">Tap to simulate ABHA scan</p>
        </div>
        <div class="divider"></div>
        <div class="form-group">
          <label class="form-label">Or enter ABHA number manually:</label>
          <div class="flex gap-3">
            <input class="form-input flex-1" id="abha-manual" placeholder="ABHA-XXXX-XXXX"
              pattern="ABHA-[0-9]{4}-[0-9]{4}">
            <button class="btn btn-primary" onclick="loadABHA()">Load</button>
          </div>
        </div>
        <div class="flex gap-2" style="margin-top:var(--space-3)">
          ${TB.family.slice(0, 3).map(m => `
            <button class="btn btn-secondary btn-sm" style="flex:1" onclick="loadFamilyMember(${m.id})">
              ${m.avatar} ${m.name.split(' ')[0]}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- ABHA Card Preview -->
      <div class="abha-card-preview" id="abha-card-preview" style="display:none;margin-top:var(--space-4)">
        <div class="abha-card">
          <div class="abha-card-header">
            <div class="abha-logo">🇮🇳 ABHA</div>
            <div style="font-size:0.75rem;color:rgba(255,255,255,0.7)">Ayushman Bharat Health Account</div>
          </div>
          <div class="abha-card-body">
            <div class="abha-name" id="abha-c-name"></div>
            <div class="abha-meta">
              <span id="abha-c-age"></span> &bull; <span id="abha-c-cond"></span>
            </div>
            <div class="abha-num" id="abha-c-num"></div>
          </div>
          <div class="abha-card-footer">
            <div style="font-size:0.7rem;opacity:0.7">Valid through ABDM Portal</div>
            <div class="abha-qr-mini">⬛</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Right: EMR Data -->
    <div>
      <!-- EMR Panel (hidden until scan) -->
      <div id="emr-idle" class="card" style="text-align:center;min-height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div style="font-size:4rem;margin-bottom:var(--space-4)">📋</div>
        <p style="color:var(--text-muted)">Scan ABHA to load medical history</p>
        <p class="font-hindi" style="color:var(--text-muted);font-size:0.85rem">ABHA स्कैन करें</p>
      </div>

      <div id="emr-loading" style="display:none;" class="card">
        <div style="text-align:center;padding:var(--space-8)">
          <div class="spinner" style="width:48px;height:48px;margin:0 auto var(--space-4)"></div>
          <p style="font-weight:600">Loading EMR from ABDM...</p>
          <p class="font-hindi" style="color:var(--text-muted)">मेडिकल रिकॉर्ड लोड हो रहा है</p>
        </div>
      </div>

      <div id="emr-data" style="display:none">
        <!-- Savings Banner -->
        <div class="card-saffron flex items-center gap-3 mb-4">
          <span style="font-size:1.5rem">💰</span>
          <div>
            <div style="font-weight:700">₹1,500 saved this year</div>
            <div style="font-size:0.8rem;color:var(--text-secondary)">3 repeat tests avoided via ABHA EMR history</div>
          </div>
        </div>

        <!-- Current Conditions -->
        <div class="card mb-4">
          <h4 style="font-weight:700;margin-bottom:var(--space-3)">🩺 Current Conditions</h4>
          <div class="chip-list" id="emr-conditions"></div>
        </div>

        <!-- Visit History -->
        <div class="card mb-4">
          <h4 style="font-weight:700;margin-bottom:var(--space-3)">📅 Visit History</h4>
          <div style="display:flex;flex-direction:column;gap:var(--space-3)" id="emr-visits"></div>
        </div>

        <!-- Current Medications -->
        <div class="card">
          <h4 style="font-weight:700;margin-bottom:var(--space-3)">💊 Current Medications</h4>
          <div style="display:flex;flex-direction:column;gap:var(--space-2)" id="emr-meds"></div>
        </div>
      </div>
    </div>
  </div>
  `;
}

function simulateABHAScan() {
    const area = document.getElementById('abha-qr-area');
    if (area) area.classList.add('scanning');
    document.getElementById('abha-manual').value = TB.family[0].abha;
    setTimeout(() => {
        if (area) area.classList.remove('scanning');
        loadABHAData(TB.family[0]);
    }, 2000);
}

function loadABHA() {
    const val = document.getElementById('abha-manual')?.value;
    if (!val) return;
    const member = TB.family.find(m => m.abha === val) || TB.family[0];
    loadABHAData(member);
}

function loadFamilyMember(id) {
    const member = TB.family.find(m => m.id === id);
    if (member) {
        document.getElementById('abha-manual').value = member.abha;
        loadABHAData(member);
    }
}

function loadABHAData(member) {
    document.getElementById('emr-idle').style.display = 'none';
    document.getElementById('emr-loading').style.display = 'block';
    document.getElementById('emr-data').style.display = 'none';

    // Show ABHA card
    const card = document.getElementById('abha-card-preview');
    if (card) {
        card.style.display = 'block';
        document.getElementById('abha-c-name').textContent = member.name;
        document.getElementById('abha-c-age').textContent = `Age: ${member.age}`;
        document.getElementById('abha-c-cond').textContent = member.conditions.join(', ') || 'No chronic conditions';
        document.getElementById('abha-c-num').textContent = member.abha;
    }

    setTimeout(() => {
        document.getElementById('emr-loading').style.display = 'none';
        document.getElementById('emr-data').style.display = 'block';
        renderEMRData(member);
        showToast(`✅ ABHA loaded: ${member.name} — ${TB.emrHistory.length} visits found`, 'green');
    }, 1800);
}

function renderEMRData(member) {
    // Conditions
    const condEl = document.getElementById('emr-conditions');
    if (condEl) {
        const conditions = member.conditions.length ? member.conditions : ['No chronic conditions'];
        condEl.innerHTML = conditions.map(c => `<span class="tag tag-saffron">${c}</span>`).join('');
    }

    // Visit history
    const visEl = document.getElementById('emr-visits');
    if (visEl) {
        visEl.innerHTML = TB.emrHistory.map(v => `
      <div style="background:var(--bg-glass);border-radius:var(--radius-md);padding:var(--space-3)">
        <div class="flex justify-between items-center">
          <div>
            <div style="font-weight:600;font-size:0.9rem">${v.diagnosis}</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">${v.doctor} • ${v.hospital}</div>
            <div style="font-size:0.75rem;color:var(--text-muted)">Tests: ${v.tests.join(', ')}</div>
          </div>
          <div style="text-align:right;flex-shrink:0">
            <div style="font-size:0.75rem;color:var(--text-muted)">${v.date}</div>
            ${v.followUp ? `<span class="tag tag-blue" style="font-size:0.65rem">FU: ${v.followUp}</span>` : ''}
          </div>
        </div>
      </div>
    `).join('');
    }

    // Medications
    const medsEl = document.getElementById('emr-meds');
    if (medsEl) {
        const latestMeds = TB.emrHistory[0].medications;
        medsEl.innerHTML = latestMeds.map(m => {
            const med = TB.medicines.find(x => x.name.includes(m.split(' ')[0]));
            return `
        <div class="flex items-center justify-between" style="padding:var(--space-2) 0;border-bottom:1px solid var(--border-subtle)">
          <div class="flex items-center gap-3">
            <span style="font-size:1.2rem">💊</span>
            <div>
              <div style="font-size:0.9rem;font-weight:500">${m}</div>
              ${med ? `<div style="font-size:0.75rem;color:var(--urgency-green)">Jan Aushadhi: ₹${med.janPrice} (vs ₹${med.brandPrice} brand)</div>` : ''}
            </div>
          </div>
          <button class="btn btn-sm btn-secondary" onclick="Router.navigate('pharmacy')">Order</button>
        </div>
      `;
        }).join('');
    }
}

window.init_abha = function () { };
