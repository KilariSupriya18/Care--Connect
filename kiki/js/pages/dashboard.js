// =============================================
// TriageBharat – Doctor Dashboard Page
// =============================================

function renderDashboard() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#9C27B0,#4A148C);font-size:1.4rem">👨‍⚕️</div>
      <div>
        <h1>Doctor Dashboard</h1>
        <p class="font-hindi" style="color:var(--text-muted)">डॉ. आयेशा खान — जनरल मेडिसिन — AIIMS हैदराबाद</p>
      </div>
    </div>
    <div class="flex items-center gap-3">
      <span class="badge badge-green">🟢 On Duty</span>
      <span class="badge badge-blue">Room 3</span>
      <span style="font-size:0.85rem;color:var(--text-muted)">Sunday, March 1 • 09:35 AM</span>
    </div>
  </div>

  <!-- Quick Stats -->
  <div class="grid grid-cols-4 gap-4" style="margin-bottom:var(--space-6)">
    <div class="stat-card">
      <div class="stat-value" style="color:var(--urgency-red)">2</div>
      <div class="stat-label">🚨 RED Patients</div>
      <div class="stat-change down">Immediate</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" style="color:var(--urgency-yellow)">3</div>
      <div class="stat-label">⚠️ YELLOW Patients</div>
      <div class="stat-change" style="color:var(--urgency-yellow);background:var(--urgency-yellow-bg)">Urgent</div>
    </div>
    <div class="stat-card">
      <div class="stat-value" style="color:var(--urgency-green)">1</div>
      <div class="stat-label">✅ GREEN Patients</div>
      <div class="stat-change up">Stable</div>
    </div>
    <div class="stat-card">
      <div class="stat-value text-saffron">18</div>
      <div class="stat-label">Seen Today</div>
      <div class="stat-change up">↑ 87% EMR auto-fill</div>
    </div>
  </div>

  <div class="grid" style="grid-template-columns:1fr 380px;gap:var(--space-6)">
    <!-- Left: Patient Queue -->
    <div>
      <div class="card">
        <div class="flex justify-between items-center" style="margin-bottom:var(--space-4)">
          <h3 style="font-weight:700">🔢 Patient Queue (AI Sorted — RED First)</h3>
          <div class="flex gap-2">
            <button class="btn btn-sm btn-secondary" onclick="refreshQueue()">🔄 Refresh</button>
            <button class="btn btn-sm btn-primary" onclick="callNextPatient()">📢 Call Next</button>
          </div>
        </div>
        <div id="queue-list" style="display:flex;flex-direction:column;gap:var(--space-3)">
          ${TB.patientQueue.map((p, i) => renderQueuePatient(p, i)).join('')}
        </div>
      </div>
    </div>

    <!-- Right: Current Patient EMR + AI Fill -->
    <div>
      <div class="card" id="cur-patient-panel">
        <h3 style="font-weight:700;margin-bottom:var(--space-4)">📋 Current Patient</h3>
        <div id="cur-patient-content">
          ${renderCurrentPatient(TB.patientQueue[0])}
        </div>
      </div>

      <!-- Queue Jockey -->
      <div class="card" style="margin-top:var(--space-4)">
        <h4 style="font-weight:700;margin-bottom:var(--space-3)">⚡ Queue Jockey</h4>
        <div style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:var(--space-3)">
          Real-time analysis — 87% accuracy
        </div>
        ${TB.doctors.slice(0, 3).map(d => `
          <div class="flex items-center justify-between" style="margin-bottom:var(--space-3);padding:var(--space-3);background:var(--bg-glass);border-radius:var(--radius-md)">
            <div class="flex items-center gap-2">
              <span>${d.avatar}</span>
              <div>
                <div style="font-size:0.85rem;font-weight:600">${d.name.split(' ').slice(1).join(' ')}</div>
                <div style="font-size:0.75rem;color:var(--text-muted)">${d.specialty}</div>
              </div>
            </div>
            <div class="text-right">
              <span class="badge ${d.available ? 'badge-green' : 'badge-red'}">${d.available ? 'FREE' : 'BUSY'}</span>
              <div style="font-size:0.7rem;color:var(--text-muted);margin-top:2px">${d.queue} in queue</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </div>
  `;
}

function renderQueuePatient(p, idx) {
    const colorMap = { RED: 'var(--urgency-red)', YELLOW: 'var(--urgency-yellow)', GREEN: 'var(--urgency-green)' };
    return `
    <div class="queue-patient-card ${idx === 0 ? 'current-patient' : ''}"
      style="background:var(--bg-glass);border:1px solid ${idx === 0 ? colorMap[p.urgency] : 'var(--border-subtle)'};border-radius:var(--radius-lg);padding:var(--space-4);cursor:pointer;transition:var(--transition-base)"
      onclick="selectPatient(${p.id.replace('P', '') - 1})"
      onmouseover="this.style.borderColor='${colorMap[p.urgency]}'"
      onmouseout="this.style.borderColor='${idx === 0 ? colorMap[p.urgency] : 'var(--border-subtle)'}'"
    >
      <div class="flex items-center gap-3">
        <div class="urgency-dot ${p.urgency.toLowerCase()}"></div>
        <span class="badge badge-${p.urgency.toLowerCase()}">${p.urgency}</span>
        <div class="flex-1">
          <div style="font-weight:700;font-size:0.9rem">${p.name}, ${p.age}y</div>
          <div class="font-hindi" style="font-size:0.78rem;color:var(--text-muted)">${p.complaint}</div>
        </div>
        <div style="text-align:right;flex-shrink:0">
          <div style="font-size:0.75rem;color:var(--text-muted)">Wait: ${p.wait}</div>
          <div style="font-size:0.7rem;color:var(--text-muted)">${p.time}</div>
        </div>
      </div>
      <div class="flex gap-3" style="margin-top:var(--space-3)">
        ${Object.entries(p.vitals).map(([k, v]) => `
          <div style="background:var(--bg-card);border-radius:var(--radius-sm);padding:3px 8px;font-size:0.7rem">
            <span style="color:var(--text-muted)">${k.toUpperCase()}: </span><span style="color:${k === 'spo2' && parseInt(v) < 95 ? 'var(--urgency-red)' : 'var(--text-primary)'}">${v}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderCurrentPatient(p) {
    return `
    <div class="flex items-center gap-3" style="margin-bottom:var(--space-4)">
      <div class="avatar-lg" style="background:${p.urgency === 'RED' ? 'var(--urgency-red)' : p.urgency === 'YELLOW' ? 'var(--urgency-yellow)' : 'var(--urgency-green)'}">
        ${p.urgency === 'RED' ? '🚨' : p.urgency === 'YELLOW' ? '⚠️' : '✅'}
      </div>
      <div>
        <div style="font-weight:800;font-size:1.1rem">${p.name}</div>
        <div style="font-size:0.8rem;color:var(--text-muted)">Age ${p.age} • ${p.abha}</div>
        <span class="badge badge-${p.urgency.toLowerCase()}">${p.urgency}</span>
      </div>
    </div>

    <!-- Vitals -->
    <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-4);margin-bottom:var(--space-3)">
      <div style="font-size:0.8rem;font-weight:600;color:var(--text-muted);margin-bottom:var(--space-3)">VITALS</div>
      <div class="grid grid-cols-2 gap-2">
        ${Object.entries(p.vitals).map(([k, v]) => `
          <div style="padding:var(--space-2);background:var(--bg-card);border-radius:var(--radius-sm)">
            <div style="font-size:0.65rem;color:var(--text-muted)">${k.toUpperCase()}</div>
            <div style="font-size:0.95rem;font-weight:700;color:${k === 'spo2' && parseInt(v) < 95 ? 'var(--urgency-red)' : k === 'bp' && parseInt(v) > 140 ? 'var(--urgency-yellow)' : 'var(--text-primary)'}">${v}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Complaint (Hindi) -->
    <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-3);margin-bottom:var(--space-3)">
      <div style="font-size:0.8rem;font-weight:600;color:var(--text-muted);margin-bottom:4px">COMPLAINT</div>
      <div class="font-hindi" style="font-size:0.9rem">${p.complaint}</div>
      <div style="font-size:0.8rem;color:var(--text-secondary)">${p.symptoms}</div>
    </div>

    <!-- AI EMR Auto-fill -->
    <div style="background:rgba(155,39,176,0.1);border:1px solid rgba(155,39,176,0.3);border-radius:var(--radius-lg);padding:var(--space-3);margin-bottom:var(--space-4)">
      <div class="flex items-center gap-2 mb-2">
        <span>🤖</span>
        <span style="font-size:0.8rem;font-weight:700;color:#CE93D8">AI EMR Auto-filled 70%</span>
      </div>
      <textarea class="form-input" rows="3" style="font-size:0.8rem" placeholder="AI-generated SOAP note...">
S: ${p.symptoms}. Patient presents with ${p.complaint}
O: BP ${p.vitals.bp}, SpO2 ${p.vitals.spo2}, Temp ${p.vitals.temp}, Pulse ${p.vitals.pulse}
A: Requires immediate evaluation — ${p.urgency} urgent
P: [Doctor to complete]</textarea>
    </div>

    <div class="flex gap-2">
      <button class="btn btn-primary flex-1 btn-sm" onclick="writePrescription()">📋 Write Rx</button>
      <button class="btn btn-secondary flex-1 btn-sm" onclick="sendMultilingualSummary()">🌐 Send Summary</button>
    </div>
  `;
}

let currentQueueIdx = 0;
function selectPatient(idx) {
    currentQueueIdx = idx;
    const p = TB.patientQueue[idx];
    if (!p) return;
    const el = document.getElementById('cur-patient-content');
    if (el) el.innerHTML = renderCurrentPatient(p);
}

function callNextPatient() {
    const p = TB.patientQueue[currentQueueIdx];
    if (p) showToast(`📢 Calling: ${p.name} to Room 3`, 'green');
}

function refreshQueue() {
    showToast('🔄 Queue refreshed — 6 patients', 'green');
}

function writePrescription() {
    showToast('📋 Prescription created — auto-sending to Jan Aushadhi cart', 'green');
}

function sendMultilingualSummary() {
    showToast('🌐 Multilingual summary sent in Hindi + Telugu via WhatsApp', 'green');
}

window.init_dashboard = function () { };
