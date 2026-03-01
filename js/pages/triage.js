// =============================================
// TriageBharat – Voice AI Triage Page
// =============================================

function renderTriage() {
    return `
  <div class="page-header">
    <div class="flex items-center gap-3 mb-4">
      <div class="avatar" style="background:var(--urgency-red);font-size:1.4rem">🚨</div>
      <div>
        <h1>AI Voice Triage</h1>
        <p class="hindi font-hindi">अपने लक्षण बताएं — हम आपकी मदद करेंगे</p>
      </div>
    </div>
    <p>Speak or type your symptoms in Hindi, Telugu, or English. Our AI classifies urgency in seconds.</p>
  </div>

  <div class="grid grid-cols-2 gap-6">
    <!-- Left: Voice Input -->
    <div>
      <div class="card" id="triage-input-card">
        <h3 style="font-size:1rem;font-weight:700;margin-bottom:var(--space-4)">🎤 Speak Your Symptoms</h3>

        <!-- Language Selector -->
        <div class="chip-list mb-4" id="lang-chips">
          <div class="chip selected" onclick="selectTriageLang(this,'hi-IN')">हिंदी</div>
          <div class="chip" onclick="selectTriageLang(this,'te-IN')">తెలుగు</div>
          <div class="chip" onclick="selectTriageLang(this,'en-IN')">English</div>
          <div class="chip" onclick="selectTriageLang(this,'ta-IN')">தமிழ்</div>
          <div class="chip" onclick="selectTriageLang(this,'mr-IN')">मराठी</div>
        </div>

        <!-- Mic Button -->
        <div class="mic-container">
          <button class="mic-btn" id="mic-btn" onclick="toggleListening()">
            <span id="mic-icon">🎤</span>
          </button>
          <div class="mic-label" id="mic-label">Tap to speak</div>
          <!-- Sound wave animation -->
          <div class="sound-wave" id="sound-wave">
            ${[...Array(7)].map((_, i) => `<div class="wave-bar" style="animation-delay:${i * 0.1}s"></div>`).join('')}
          </div>
        </div>

        <!-- Text Input -->
        <div style="margin-top:var(--space-4)">
          <div class="form-group">
            <label class="form-label">Or type symptoms:</label>
            <textarea class="form-input form-textarea" id="symptom-input" rows="3"
              placeholder="E.g: सीने में दर्द, सांस फूलना... / Chest pain, breathlessness..."
              oninput="analyzeSymptoms(this.value)"></textarea>
          </div>
        </div>

        <!-- Quick Symptom Chips -->
        <div style="margin-top:var(--space-4)">
          <div class="form-label" style="margin-bottom:var(--space-2)">Quick select:</div>
          <div class="chip-list">
            ${[
            { t: 'सीने में दर्द', e: 'Chest pain' },
            { t: 'सांस फूलना', e: 'Breathlessness' },
            { t: 'तेज बुखार', e: 'High fever' },
            { t: 'चक्कर आना', e: 'Dizziness' },
            { t: 'खांसी', e: 'Cough' },
            { t: 'जोड़ दर्द', e: 'Joint pain' },
        ].map(s => `
              <div class="chip" onclick="fillSymptom('${s.e}')">
                <span class="font-hindi">${s.t}</span> / ${s.e}
              </div>
            `).join('')}
          </div>
        </div>

        <div style="margin-top:var(--space-5)">
          <button class="btn btn-primary btn-block btn-lg" onclick="runTriage()">
            🔍 Analyze Now
          </button>
        </div>
      </div>

      <!-- ABHA Integration Note -->
      <div class="card-saffron" style="margin-top:var(--space-4)">
        <div class="flex items-center gap-3">
          <span style="font-size:1.5rem">🪪</span>
          <div>
            <div style="font-weight:700;font-size:0.9rem">Connect ABHA for better triage</div>
            <div style="font-size:0.8rem;color:var(--text-secondary)">Loads past history → no repeat tests → saves ₹500/visit</div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="Router.navigate('abha')">Scan ABHA</button>
        </div>
      </div>
    </div>

    <!-- Right: Result Panel -->
    <div>
      <div class="card" id="triage-result-card" style="min-height:400px;display:flex;flex-direction:column;align-items:center;justify-content:center">
        <div id="triage-idle">
          <div style="text-align:center;color:var(--text-muted)">
            <div style="font-size:4rem;margin-bottom:var(--space-4)">🩺</div>
            <p style="font-size:1rem">Speak or type your symptoms<br>to receive your urgency level</p>
            <p class="font-hindi" style="margin-top:var(--space-2);font-size:0.9rem">अपने लक्षण बताएं</p>
          </div>
        </div>
        <div id="triage-loading" style="display:none;text-align:center">
          <div class="ai-thinking">
            <div class="spinner" style="width:48px;height:48px;margin:0 auto var(--space-4)"></div>
            <p style="font-size:1rem;font-weight:600">AI Analyzing...</p>
            <p class="font-hindi" style="color:var(--text-muted)">लक्षण विश्लेषण हो रहा है</p>
          </div>
        </div>
        <div id="triage-result" style="display:none;width:100%"></div>
      </div>

      <!-- Stats Card -->
      <div class="grid grid-cols-2 gap-4" style="margin-top:var(--space-4)">
        <div class="stat-card">
          <div class="stat-value text-saffron">87%</div>
          <div class="stat-label">Accuracy</div>
          <div class="stat-change up">↑ vs manual triage</div>
        </div>
        <div class="stat-card">
          <div class="stat-value" style="color:var(--urgency-green)">10s</div>
          <div class="stat-label">Average triage time</div>
          <div class="stat-change up">↓ 4-8hr OPD wait</div>
        </div>
      </div>
    </div>
  </div>

  <!-- Recent Triages -->
  <div class="card" style="margin-top:var(--space-6)">
    <h3 style="font-weight:700;margin-bottom:var(--space-4)">Recent Triages Today</h3>
    <div style="display:flex;flex-direction:column;gap:var(--space-3)">
      ${TB.patientQueue.slice(0, 4).map(p => `
        <div class="flex items-center gap-4" style="padding:var(--space-3);background:var(--bg-glass);border-radius:var(--radius-md)">
          <div class="urgency-dot ${p.urgency.toLowerCase()}"></div>
          <span class="badge badge-${p.urgency.toLowerCase()}">${p.urgency}</span>
          <div class="flex-1">
            <div style="font-weight:600;font-size:0.9rem">${p.name}, ${p.age}y</div>
            <div class="font-hindi" style="font-size:0.8rem;color:var(--text-muted)">${p.complaint}</div>
          </div>
          <span style="font-size:0.75rem;color:var(--text-muted)">${p.time}</span>
        </div>
      `).join('')}
    </div>
  </div>
  `;
}

// ─── Triage State ──────────────────────────
let triageLang = 'hi-IN';
let isListening = false;
let recognition = null;

function selectTriageLang(el, lang) {
    triageLang = lang;
    document.querySelectorAll('#lang-chips .chip').forEach(c => c.classList.remove('selected'));
    el.classList.add('selected');
}

function fillSymptom(text) {
    const inp = document.getElementById('symptom-input');
    if (!inp) return;
    inp.value = inp.value ? inp.value + ', ' + text : text;
    analyzeSymptoms(inp.value);
}

function toggleListening() {
    if (isListening) {
        stopListening();
    } else {
        startListening();
    }
}

function startListening() {
    const SpeechR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechR) {
        showToast('🎤 Voice not supported in this browser. Please type symptoms.', 'yellow');
        return;
    }
    recognition = new SpeechR();
    recognition.lang = triageLang;
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.onresult = (e) => {
        let transcript = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
            transcript += e.results[i][0].transcript;
        }
        const inp = document.getElementById('symptom-input');
        if (inp) { inp.value = transcript; analyzeSymptoms(transcript); }
    };
    recognition.onerror = () => stopListening();
    recognition.start();
    isListening = true;
    const btn = document.getElementById('mic-btn');
    const lbl = document.getElementById('mic-label');
    const wav = document.getElementById('sound-wave');
    if (btn) btn.classList.add('listening');
    if (lbl) lbl.textContent = 'Listening... tap to stop';
    if (wav) wav.classList.add('active');
}

function stopListening() {
    if (recognition) { recognition.stop(); recognition = null; }
    isListening = false;
    const btn = document.getElementById('mic-btn');
    const lbl = document.getElementById('mic-label');
    const wav = document.getElementById('sound-wave');
    if (btn) btn.classList.remove('listening');
    if (lbl) lbl.textContent = 'Tap to speak';
    if (wav) wav.classList.remove('active');
}

function analyzeSymptoms(text) {
    if (!text || text.length < 3) return;
}

function runTriage() {
    const text = (document.getElementById('symptom-input')?.value || '').toLowerCase();
    if (!text.trim()) {
        showToast('Please enter symptoms first', 'yellow');
        return;
    }
    stopListening();
    document.getElementById('triage-idle').style.display = 'none';
    document.getElementById('triage-result').style.display = 'none';
    document.getElementById('triage-loading').style.display = 'block';

    setTimeout(() => {
        document.getElementById('triage-loading').style.display = 'none';
        document.getElementById('triage-result').style.display = 'block';
        renderTriageResult(text);
    }, 1800);
}

function renderTriageResult(text) {
    let level = 'GREEN';
    for (const sym of TB.symptomsMap.RED) {
        if (text.includes(sym)) { level = 'RED'; break; }
    }
    if (level !== 'RED') {
        for (const sym of TB.symptomsMap.YELLOW) {
            if (text.includes(sym)) { level = 'YELLOW'; break; }
        }
    }

    const configs = {
        RED: {
            icon: '🚨', titleEn: 'EMERGENCY — See Doctor NOW!',
            titleHi: 'आपातकाल — अभी डॉक्टर को मिलें!',
            color: 'var(--urgency-red)', bg: 'var(--urgency-red-bg)',
            doc: TB.doctors[0], action: 'Go to Emergency Ward',
            msg: 'High risk symptoms detected. Do not delay — immediate medical attention required.',
        },
        YELLOW: {
            icon: '⚠️', titleEn: 'URGENT — See Doctor Today',
            titleHi: 'जरूरी — आज डॉक्टर से मिलें',
            color: 'var(--urgency-yellow)', bg: 'var(--urgency-yellow-bg)',
            doc: TB.doctors[1], action: 'Book Appointment Now',
            msg: 'Moderate risk. Please consult a doctor within a few hours.',
        },
        GREEN: {
            icon: '✅', titleEn: 'NON-URGENT — Virtual Consult OK',
            titleHi: 'सामान्य — वर्चुअल परामर्श करें',
            color: 'var(--urgency-green)', bg: 'var(--urgency-green-bg)',
            doc: TB.doctors[2], action: 'Virtual Consultation',
            msg: 'Low urgency. Rest, hydrate, and monitor symptoms.',
        },
    };

    const c = configs[level];
    const el = document.getElementById('triage-result');
    if (!el) return;

    el.innerHTML = `
    <div style="text-align:center;animation:fadeInUp 0.4s ease-out">
      <!-- Urgency Card -->
      <div style="background:${c.bg};border:2px solid ${c.color};border-radius:var(--radius-xl);padding:var(--space-6);margin-bottom:var(--space-4)">
        <div style="font-size:3rem;margin-bottom:var(--space-2)">${c.icon}</div>
        <div class="badge badge-${level.toLowerCase()}" style="font-size:1rem;padding:8px 20px;margin-bottom:var(--space-3)">${level}</div>
        <h2 style="font-size:1.2rem;font-weight:800;color:${c.color};margin-bottom:var(--space-2)">${c.titleEn}</h2>
        <p class="font-hindi" style="font-size:0.95rem;color:var(--text-secondary);margin-bottom:var(--space-3)">${c.titleHi}</p>
        <p style="font-size:0.85rem;color:var(--text-secondary)">${c.msg}</p>
      </div>

      <!-- Doctor Suggestion -->
      <div style="background:var(--bg-glass);border:1px solid var(--border-subtle);border-radius:var(--radius-xl);padding:var(--space-4);margin-bottom:var(--space-4);text-align:left">
        <div class="flex items-center gap-3">
          <div class="avatar-lg" style="background:var(--gradient-saffron)">${c.doc.avatar}</div>
          <div class="flex-1">
            <div style="font-weight:700">${c.doc.name}</div>
            <div style="font-size:0.8rem;color:var(--text-muted)">${c.doc.specialty} • ${c.doc.hospital}</div>
            <div style="font-size:0.8rem;margin-top:4px">
              <span class="badge badge-green">FREE in ${c.doc.nextSlot}</span>
              <span style="margin-left:8px;color:var(--text-muted)">${c.doc.room}</span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" onclick="bookDoctor(${c.doc.id})">${c.action}</button>
        </div>
      </div>

      <!-- Vital Recommendations -->
      <div class="flex gap-3">
        <button class="btn btn-secondary flex-1" onclick="Router.navigate('abha')">🪪 Load ABHA EMR</button>
        <button class="btn btn-primary flex-1" onclick="Router.navigate('pharmacy')">💊 Get Medicines</button>
      </div>

      <!-- Queue info -->
      <div style="margin-top:var(--space-3);font-size:0.8rem;color:var(--text-muted)">
        🔁 Day 7 follow-up will be auto-scheduled • WhatsApp reminder enabled
      </div>
    </div>
  `;

    if (level === 'RED') {
        showToast('🚨 EMERGENCY detected! Dr. Khan notified. Go to Room 3.', 'red');
    }
}

function bookDoctor(id) {
    const doc = TB.doctors.find(d => d.id === id);
    if (doc) showToast(`✅ Appointment booked with ${doc.name} → ${doc.room}`, 'green');
}

window.init_triage = function () {
    // Nothing extra needed
};
