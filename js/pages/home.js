// =============================================
// TriageBharat – Home Page
// =============================================

function renderHome() {
    return `
  <!-- Hero Section -->
  <div class="hero-section">
    <div class="hero-bg-orbs">
      <div class="orb orb-1"></div>
      <div class="orb orb-2"></div>
      <div class="orb orb-3"></div>
    </div>
    <div class="hero-content">
      <div class="hero-badge">
        <span class="badge badge-red"><span class="urgency-dot red"></span>Live • 1,240 triages today</span>
        <span class="badge badge-blue">🇮🇳 Made for Bharat</span>
      </div>
      <h1 class="hero-title">
        India's First <span class="text-saffron">AI-Powered</span><br>
        Healthcare Triage Platform
      </h1>
      <p class="hero-subtitle font-hindi">सांस फूल रही → RED → ABHA EMR → ₹15 दवाई → 45 मिनट में डिलीवरी</p>
      <p class="hero-subtitle-en">Voice your symptoms → AI triage → Generic medicines → Doorstep delivery</p>

      <div class="hero-actions">
        <button class="btn btn-primary btn-xl" onclick="Router.navigate('triage')">
          🎤 Start Voice Triage
        </button>
        <button class="btn btn-secondary btn-xl" onclick="Router.navigate('pharmacy')">
          💊 Jan Aushadhi Store
        </button>
      </div>

      <div class="hero-stats-row">
        <div class="hero-stat"><span class="hero-stat-num">75K+</span><span class="hero-stat-label">Generic Medicines</span></div>
        <div class="hero-stat-div"></div>
        <div class="hero-stat"><span class="hero-stat-num">10.5K</span><span class="hero-stat-label">PMBJP Stores</span></div>
        <div class="hero-stat-div"></div>
        <div class="hero-stat"><span class="hero-stat-num">10</span><span class="hero-stat-label">Languages</span></div>
        <div class="hero-stat-div"></div>
        <div class="hero-stat"><span class="hero-stat-num">80%</span><span class="hero-stat-label">Adherence Rate</span></div>
      </div>
    </div>

    <!-- Live Demo Pill -->
    <div class="demo-terminal card-glass">
      <div class="demo-header">
        <div class="demo-dots"><span></span><span></span><span></span></div>
        <span style="font-size:0.75rem;color:var(--text-muted)">TriageBharat AI — Live</span>
      </div>
      <div class="demo-lines">
        <div class="demo-line animated" style="animation-delay:0s">🎤 Patient: "सीने में दर्द हो रहा है..."</div>
        <div class="demo-line animated" style="animation-delay:0.6s">🤖 Analyzing symptoms... <span class="spinner-inline"></span></div>
        <div class="demo-line animated red-line" style="animation-delay:1.2s">🚨 RED — EMERGENCY. See doctor NOW.</div>
        <div class="demo-line animated" style="animation-delay:1.8s">📋 ABHA #7743-2291 loaded → ECG history</div>
        <div class="demo-line animated" style="animation-delay:2.4s">👨‍⚕️ Dr. Khan FREE → Room 3 (2 min wait)</div>
        <div class="demo-line animated" style="animation-delay:3s">💊 Rx: Aspirin ₹15 → delivery 45 min 🛵</div>
      </div>
    </div>
  </div>

  <!-- Problem Stats Banner -->
  <div class="problem-banner">
    <div class="problem-title">🇮🇳 India's Healthcare Crisis — TriageBharat Solves It</div>
    <div class="grid grid-cols-4 gap-4" style="margin-top:var(--space-6)">
      ${[
            { icon: '⏰', stat: '4-8 hrs', label: 'OPD Wait Time', fix: 'AI Triage → 15 min' },
            { icon: '💸', stat: '60%', label: 'Out-of-pocket costs', fix: 'Jan Aushadhi → 90% cheaper' },
            { icon: '💊', stat: '40%', label: 'Medicine adherence', fix: 'Voice reminders → 80%' },
            { icon: '💀', stat: '10L', label: 'Deaths from fake drugs', fix: 'CDSCO QR scanner live' },
        ].map(p => `
        <div class="problem-card">
          <div class="problem-icon">${p.icon}</div>
          <div class="problem-stat">${p.stat}</div>
          <div class="problem-label">${p.label}</div>
          <div class="problem-fix">✅ ${p.fix}</div>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Feature Grid -->
  <div style="margin-top:var(--space-10)">
    <h2 class="section-title">Complete Healthcare Ecosystem</h2>
    <p class="section-subtitle">15 integrated features solving every step of your healthcare journey</p>
    <div class="feature-grid">
      ${[
            { route: 'triage', icon: '🚨', title: 'AI Voice Triage', desc: 'Hindi/Telugu symptoms → RED/YELLOW/GREEN urgency in 10 seconds', badge: '#1 Feature', color: '#E53935' },
            { route: 'abha', icon: '🪪', title: 'ABHA + EMR', desc: 'QR scan → instant medical history, no repeat tests, save ₹500/visit', badge: 'ABHA API', color: '#2196F3' },
            { route: 'pharmacy', icon: '💊', title: 'Jan Aushadhi Store', desc: '75K+ generics at 90% lower cost. PMBJP verified, doorstep delivery', badge: '₹15 vs ₹150', color: '#4CAF50' },
            { route: 'scanner', icon: '🔍', title: 'Fake Drug Scanner', desc: 'CDSCO QR scan → verify batch, expiry, GMP. Stop 10L deaths/year', badge: 'CDSCO API', color: '#FF9800' },
            { route: 'dashboard', icon: '👨‍⚕️', title: 'Doctor Dashboard', desc: 'AI-sorted queue (RED first), 70% EMR auto-fill, multilingual Rx', badge: 'Doctor Tool', color: '#9C27B0' },
            { route: 'family', icon: '👨‍👩‍👧‍👦', title: 'Family Health Hub', desc: '1 ABHA → 5 family profiles, vaccines, diabetes, dose reminders', badge: '₹99/mo', color: '#FF6B35' },
            { route: 'reminders', icon: '⏰', title: 'Dose Reminders', desc: 'Voice reminders "Paracetamol पानी के साथ" + Day-7 follow-up', badge: '80% adherence', color: '#00BCD4' },
            { route: 'reports', icon: '🧪', title: 'Diagnostic Reports', desc: 'Home collection, digital reports, abnormal alerts, EMR sync', badge: 'Lab Integrated', color: '#F44336' },
            { route: 'notifications', icon: '🔔', title: 'Smart Notifications', desc: 'WhatsApp/Twilio 8 types: Dose, Delivery, Emergency, Verify, Complete', badge: '98% open rate', color: '#4CAF50' },
        ].map(f => `
        <div class="feature-card" onclick="Router.navigate('${f.route}')">
          <div class="feature-icon" style="background:${f.color}22;color:${f.color}">${f.icon}</div>
          <div class="feature-badge" style="background:${f.color}22;color:${f.color}">${f.badge}</div>
          <h3 class="feature-title">${f.title}</h3>
          <p class="feature-desc">${f.desc}</p>
          <div class="feature-arrow">→</div>
        </div>
      `).join('')}
    </div>
  </div>

  <!-- Flow Section -->
  <div class="flow-section">
    <h2 class="section-title">Complete Patient Journey</h2>
    <p class="section-subtitle">From voice triage to Day-7 recovery check — all in one platform</p>
    <div class="flow-steps">
      ${[
            { step: '1', icon: '🎤', label: 'Voice Triage', sub: 'Hindi/Telugu' },
            { step: '2', icon: '🪪', label: 'ABHA Scan', sub: 'EMR loads' },
            { step: '3', icon: '👨‍⚕️', label: 'Doctor Match', sub: 'Queue jockey' },
            { step: '4', icon: '📋', label: 'Rx Upload', sub: 'Digital Rx' },
            { step: '5', icon: '💊', label: 'Jan Aushadhi', sub: '₹15 generics' },
            { step: '6', icon: '🛵', label: 'Delivery', sub: '45 min' },
            { step: '7', icon: '⏰', label: 'Dose Alarm', sub: 'Voice nudge' },
            { step: '8', icon: '✅', label: 'Day 7 Check', sub: 'Re-triage' },
        ].map((s, i) => `
        <div class="flow-step">
          <div class="flow-icon">${s.icon}</div>
          <div class="flow-label">${s.label}</div>
          <div class="flow-sub">${s.sub}</div>
          ${i < 7 ? '<div class="flow-connector">→</div>' : ''}
        </div>
      `).join('')}
    </div>
  </div>

  <!-- CTA -->
  <div class="cta-section">
    <div class="card-saffron" style="text-align:center;padding:var(--space-12)">
      <div style="font-size:3rem;margin-bottom:var(--space-4)">🚀</div>
      <h2 style="font-size:2rem;font-weight:800;margin-bottom:var(--space-3)">Hackathon Demo Ready</h2>
      <p style="color:var(--text-secondary);margin-bottom:var(--space-6)">
        120-second demo: Voice triage → ABHA → ₹15 Jan Aushadhi → WhatsApp "Dose NOW" → Day 7 check
      </p>
      <div class="flex justify-center gap-4 flex-wrap">
        <button class="btn btn-primary btn-lg" onclick="Router.navigate('triage')">🎤 Try Live Triage</button>
        <button class="btn btn-secondary btn-lg" onclick="Router.navigate('dashboard')">👨‍⚕️ Doctor Dashboard</button>
      </div>
    </div>
  </div>
  `;
}
