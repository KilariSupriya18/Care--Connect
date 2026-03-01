// =============================================
// TriageBharat – Family Health Hub Page
// =============================================

function renderFamily() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:linear-gradient(135deg,#FF6B35,#E05520);font-size:1.4rem">👨‍👩‍👧‍👦</div>
      <div>
        <h1>Family Health Hub</h1>
        <p class="font-hindi" style="color:var(--text-muted)">एक ABHA से पूरे परिवार का स्वास्थ्य प्रबंधन</p>
      </div>
    </div>
    <p>1 ABHA scan links 5 family profiles. Manage mom's diabetes, kid's vaccines, dad's heart meds — all in one place.</p>
  </div>

  <!-- Family Cards -->
  <div class="grid grid-cols-3 gap-4" style="margin-bottom:var(--space-6)" id="family-cards">
    ${TB.family.map(m => renderFamilyCard(m)).join('')}
    <!-- Add Member Card -->
    <div class="card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:200px;border:2px dashed var(--border-medium);cursor:pointer;opacity:0.6;transition:opacity 0.2s"
      onclick="addFamilyMember()" onmouseover="this.style.opacity='1'" onmouseout="this.style.opacity='0.6'">
      <div style="font-size:2.5rem;margin-bottom:var(--space-3)">➕</div>
      <div style="font-weight:600;font-size:0.9rem">Add Family Member</div>
      <div style="font-size:0.8rem;color:var(--text-muted)">Max 5 profiles per ABHA</div>
    </div>
  </div>

  <!-- Family Detail Panel (shown on click) -->
  <div id="family-detail" style="display:none">
    <!-- filled dynamically -->
  </div>

  <!-- Family Reminders Feed -->
  <div class="card">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">📅 Family Health Reminders</h3>
    <div style="display:flex;flex-direction:column;gap:var(--space-3)">
      ${[
            { member: '👴 Dad', msg: 'Metformin 500mg dose', time: '21:00 tonight', urgent: true },
            { member: '👧 Kavya', msg: 'Montelukast inhaler — 3 days left', time: 'Before bed', urgent: true },
            { member: '👦 Aarav', msg: 'Typhoid vaccine — overdue 2 weeks', time: 'Book today', urgent: true },
            { member: '👩 Sunita', msg: 'Thyroid test due', time: 'This week', urgent: false },
            { member: '🧑 You', msg: 'BP medication refill needed', time: '2 days left', urgent: false },
        ].map(r => `
        <div class="flex items-center gap-3 p-3" style="background:var(--bg-glass);border-radius:var(--radius-md);border-left:3px solid ${r.urgent ? 'var(--urgency-yellow)' : 'var(--urgency-green)'}">
          <span style="font-size:1.2rem">${r.urgent ? '⚠️' : '✅'}</span>
          <div class="flex-1">
            <div style="font-weight:600;font-size:0.9rem">${r.member} — ${r.msg}</div>
            <div style="font-size:0.8rem;color:var(--text-muted)">${r.time}</div>
          </div>
          <button class="btn btn-sm ${r.urgent ? 'btn-primary' : 'btn-secondary'}" onclick="handleFamilyReminder('${r.member}')">
            ${r.urgent ? 'Act Now' : 'Remind'}
          </button>
        </div>
      `).join('')}
    </div>
  </div>
  `;
}

function renderFamilyCard(m) {
    return `
    <div class="card" style="cursor:pointer;transition:var(--transition-base);border-top:3px solid ${m.color}"
      onclick="showFamilyDetail(${m.id})"
      onmouseover="this.style.transform='translateY(-4px)';this.style.boxShadow='var(--shadow-md)'"
      onmouseout="this.style.transform='';this.style.boxShadow=''">
      <div class="flex items-center gap-3" style="margin-bottom:var(--space-4)">
        <div class="avatar" style="background:${m.color}33;font-size:1.4rem">${m.avatar}</div>
        <div>
          <div style="font-weight:700;font-size:0.95rem">${m.name}</div>
          <div style="font-size:0.78rem;color:var(--text-muted)">${m.relation} • Age ${m.age}</div>
        </div>
      </div>
      <div style="font-size:0.7rem;color:var(--text-muted);margin-bottom:var(--space-3)">${m.abha}</div>
      ${m.conditions.length ? `
        <div class="chip-list" style="margin-bottom:var(--space-3)">
          ${m.conditions.map(c => `<span class="tag tag-red" style="font-size:0.65rem">${c}</span>`).join('')}
        </div>
      ` : '<div style="font-size:0.8rem;color:var(--urgency-green);margin-bottom:var(--space-3)">✅ No chronic conditions</div>'}
      ${m.vaccines ? `
        <div style="font-size:0.75rem;color:var(--text-muted)">
          💉 ${m.vaccines.join(' • ')}
        </div>
      ` : ''}
      ${m.lastVisit ? `<div style="font-size:0.75rem;color:var(--text-muted);margin-top:var(--space-2)">Last visit: ${m.lastVisit}</div>` : ''}
      ${m.nextAppt ? `<div style="font-size:0.75rem;color:var(--brand-saffron);margin-top:4px">Next: ${m.nextAppt}</div>` : ''}
    </div>
  `;
}

function showFamilyDetail(id) {
    const m = TB.family.find(x => x.id === id);
    if (!m) return;
    const el = document.getElementById('family-detail');
    if (!el) return;
    el.style.display = 'block';
    el.innerHTML = `
    <div class="card" style="margin-bottom:var(--space-4);border-top:4px solid ${m.color}">
      <div class="flex justify-between items-center" style="margin-bottom:var(--space-4)">
        <div class="flex items-center gap-4">
          <div class="avatar-lg" style="background:${m.color}33;font-size:2rem">${m.avatar}</div>
          <div>
            <h2 style="font-size:1.3rem;font-weight:800">${m.name}</h2>
            <div style="color:var(--text-muted)">${m.relation} • Age ${m.age} • ${m.abha}</div>
          </div>
        </div>
        <div class="flex gap-3">
          <button class="btn btn-secondary" onclick="Router.navigate('abha')">📋 Full EMR</button>
          <button class="btn btn-primary" onclick="Router.navigate('reminders')">⏰ Reminders</button>
          <button class="btn btn-ghost" onclick="document.getElementById('family-detail').style.display='none'">✕</button>
        </div>
      </div>
      <div class="grid grid-cols-3 gap-4">
        <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-4)">
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:var(--space-2)">CONDITIONS</div>
          ${m.conditions.length ? m.conditions.map(c => `<div class="tag tag-red" style="display:inline-block;margin:2px">${c}</div>`).join('') : '<div style="color:var(--urgency-green);font-size:0.85rem">✅ Healthy</div>'}
        </div>
        <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-4)">
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:var(--space-2)">VACCINE STATUS</div>
          ${(m.vaccines || ['DPT ✓', 'Hepatitis B ✓', 'MMR ✓']).map(v => `
            <div style="font-size:0.78rem;margin-bottom:2px">${v}</div>
          `).join('')}
        </div>
        <div style="background:var(--bg-glass);border-radius:var(--radius-lg);padding:var(--space-4)">
          <div style="font-size:0.8rem;color:var(--text-muted);margin-bottom:var(--space-2)">NEXT STEPS</div>
          <div style="font-size:0.78rem;color:var(--brand-saffron)">${m.nextAppt ? 'Appt: ' + m.nextAppt : 'No upcoming appointments'}</div>
          <button class="btn btn-sm btn-primary" style="margin-top:var(--space-3);width:100%" onclick="Router.navigate('doctors')">Book Appointment</button>
        </div>
      </div>
    </div>
  `;
    el.scrollIntoView({ behavior: 'smooth' });
}

function addFamilyMember() {
    showToast('👨‍👩‍👧‍👦 Adding new family member — scan their ABHA card', 'green');
    Router.navigate('abha');
}

function handleFamilyReminder(member) {
    showToast(`✅ ${member} — reminder action processed`, 'green');
}

window.init_family = function () { };
