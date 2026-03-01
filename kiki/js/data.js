// =============================================
// TriageBharat – Mock Data Layer
// =============================================

const TB = {
  // ─── Medicines (Jan Aushadhi Generics) ──────
  medicines: [
    { id: 1, name: 'Paracetamol 500mg', generic: 'Acetaminophen', brand: 'Calpol/Dolo', janPrice: 3, brandPrice: 28, category: 'Analgesic/Antipyretic', batch: 'B2024-PAR-01', expiry: '2026-08', in_stock: true, store: 'PMBJP Store #1042, Banjara Hills' },
    { id: 2, name: 'Amoxicillin 500mg', generic: 'Amoxicillin', brand: 'Mox/Novamox', janPrice: 8, brandPrice: 75, category: 'Antibiotic', batch: 'B2024-AMX-07', expiry: '2026-06', in_stock: true, store: 'PMBJP Store #0887, Dilsukhnagar' },
    { id: 3, name: 'Metformin 500mg', generic: 'Metformin HCl', brand: 'Glycomet/Glucophage', janPrice: 5, brandPrice: 45, category: 'Anti-diabetic', batch: 'B2024-MET-03', expiry: '2026-10', in_stock: true, store: 'PMBJP Store #1042, Banjara Hills' },
    { id: 4, name: 'Atorvastatin 10mg', generic: 'Atorvastatin', brand: 'Lipitor/Atorva', janPrice: 6, brandPrice: 90, category: 'Cholesterol', batch: 'B2024-ATO-05', expiry: '2026-12', in_stock: true, store: 'PMBJP Store #2001, Secunderabad' },
    { id: 5, name: 'Omeprazole 20mg', generic: 'Omeprazole', brand: 'Omez/Prilosec', janPrice: 4, brandPrice: 38, category: 'Antacid/PPI', batch: 'B2024-OME-02', expiry: '2026-07', in_stock: true, store: 'PMBJP Store #0551, Kukatpally' },
    { id: 6, name: 'Amlodipine 5mg', generic: 'Amlodipine', brand: 'Amlip/Norvasc', janPrice: 5, brandPrice: 65, category: 'Anti-hypertensive', batch: 'B2024-AML-08', expiry: '2026-09', in_stock: true, store: 'PMBJP Store #1042, Banjara Hills' },
    { id: 7, name: 'Cetirizine 10mg', generic: 'Cetirizine HCl', brand: 'Cetzine/Alerid', janPrice: 2, brandPrice: 22, category: 'Antihistamine', batch: 'B2024-CET-04', expiry: '2026-11', in_stock: true, store: 'PMBJP Store #0887, Dilsukhnagar' },
    { id: 8, name: 'Pantoprazole 40mg', generic: 'Pantoprazole', brand: 'Pan-D/Pantocid', janPrice: 7, brandPrice: 55, category: 'Antacid/PPI', batch: 'B2024-PAN-06', expiry: '2026-08', in_stock: true, store: 'PMBJP Store #2001, Secunderabad' },
    { id: 9, name: 'Azithromycin 500mg', generic: 'Azithromycin', brand: 'Zithromax/Azee', janPrice: 15, brandPrice: 140, category: 'Antibiotic', batch: 'B2024-AZI-09', expiry: '2026-05', in_stock: true, store: 'PMBJP Store #1042, Banjara Hills' },
    { id: 10, name: 'Losartan 50mg', generic: 'Losartan Potassium', brand: 'Cozaar/Repace', janPrice: 8, brandPrice: 72, category: 'Anti-hypertensive', batch: 'B2024-LOS-11', expiry: '2026-10', in_stock: true, store: 'PMBJP Store #0551, Kukatpally' },
    { id: 11, name: 'Glimepiride 2mg', generic: 'Glimepiride', brand: 'Amaryl/Glimisave', janPrice: 6, brandPrice: 58, category: 'Anti-diabetic', batch: 'B2024-GLI-12', expiry: '2026-09', in_stock: false, store: 'PMBJP Store #0887, Dilsukhnagar' },
    { id: 12, name: 'Ibuprofen 400mg', generic: 'Ibuprofen', brand: 'Brufen/Combiflam', janPrice: 3, brandPrice: 30, category: 'NSAID/Analgesic', batch: 'B2024-IBU-10', expiry: '2026-12', in_stock: true, store: 'PMBJP Store #2001, Secunderabad' },
    { id: 13, name: 'Montelukast 10mg', generic: 'Montelukast', brand: 'Singulair/Montair', janPrice: 9, brandPrice: 95, category: 'Anti-asthmatic', batch: 'B2024-MON-13', expiry: '2026-08', in_stock: true, store: 'PMBJP Store #1042, Banjara Hills' },
    { id: 14, name: 'Telmisartan 40mg', generic: 'Telmisartan', brand: 'Telma/Micardis', janPrice: 7, brandPrice: 68, category: 'Anti-hypertensive', batch: 'B2024-TEL-14', expiry: '2026-11', in_stock: true, store: 'PMBJP Store #0551, Kukatpally' },
    { id: 15, name: 'Vitamin D3 60000IU', generic: 'Cholecalciferol', brand: 'D-Rise/Calcirol', janPrice: 12, brandPrice: 110, category: 'Supplement', batch: 'B2024-VTD-15', expiry: '2026-07', in_stock: true, store: 'PMBJP Store #0887, Dilsukhnagar' },
  ],

  // ─── Doctors ────────────────────────────────
  doctors: [
    { id: 1, name: 'Dr. Ayesha Khan', specialty: 'General Medicine', hospital: 'AIIMS Hyderabad', rating: 4.9, experience: 14, fee: 0, lang: ['Hindi', 'Telugu', 'English', 'Urdu'], available: true, nextSlot: '10 min', room: 'Room 3', queue: 2, avatar: '👩‍⚕️' },
    { id: 2, name: 'Dr. Rajiv Nair', specialty: 'Cardiology', hospital: 'Apollo Hyderabad', rating: 4.8, experience: 22, fee: 1200, lang: ['Hindi', 'Malayalam', 'English'], available: true, nextSlot: '25 min', room: 'OPD-C2', queue: 5, avatar: '👨‍⚕️' },
    { id: 3, name: 'Dr. Priya Sharma', specialty: 'Pediatrics', hospital: 'KIMS Hyderabad', rating: 4.9, experience: 11, fee: 500, lang: ['Hindi', 'Telugu', 'English'], available: false, nextSlot: '45 min', room: 'Peds-1', queue: 8, avatar: '👩‍⚕️' },
    { id: 4, name: 'Dr. Suresh Reddy', specialty: 'Orthopedics', hospital: 'Nizam Institute', rating: 4.7, experience: 18, fee: 800, lang: ['Telugu', 'Hindi', 'English'], available: true, nextSlot: '15 min', room: 'Ortho-4', queue: 3, avatar: '👨‍⚕️' },
    { id: 5, name: 'Dr. Meera Iyer', specialty: 'Gynecology', hospital: 'Fernandez Hospital', rating: 4.9, experience: 16, fee: 700, lang: ['Tamil', 'Hindi', 'English', 'Telugu'], available: true, nextSlot: '5 min', room: 'Gyn-2', queue: 1, avatar: '👩‍⚕️' },
    { id: 6, name: 'Dr. Abdul Hameed', specialty: 'Pulmonology', hospital: 'Citizens Hospital', rating: 4.8, experience: 20, fee: 1000, lang: ['Urdu', 'Hindi', 'Telugu', 'English'], available: false, nextSlot: '60 min', room: 'Pulm-1', queue: 11, avatar: '👨‍⚕️' },
  ],

  // ─── Patient Queue (for Doctor Dashboard) ───
  patientQueue: [
    { id: 'P001', name: 'Ravi Kumar', age: 58, urgency: 'RED', complaint: 'सीने में दर्द, सांस फूलना', symptoms: 'Chest pain, breathlessness', time: '09:02', abha: 'ABHA-7743-2291', vitals: { bp: '160/100', spo2: '91%', temp: '37.8°C', pulse: '112' }, wait: '0 min' },
    { id: 'P002', name: 'Anita Devi', age: 34, urgency: 'YELLOW', complaint: 'तेज बुखार 3 दिन से', symptoms: 'High fever 3 days, body ache', time: '09:15', abha: 'ABHA-5512-8834', vitals: { bp: '118/76', spo2: '97%', temp: '39.4°C', pulse: '98' }, wait: '15 min' },
    { id: 'P003', name: 'Suresh Babu', age: 45, urgency: 'RED', complaint: 'अचानक कमज़ोरी, बोलने में दिक्कत', symptoms: 'Sudden weakness, speech difficulty (stroke signs)', time: '09:18', abha: 'ABHA-9901-4455', vitals: { bp: '175/110', spo2: '94%', temp: '37.1°C', pulse: '88' }, wait: '0 min' },
    { id: 'P004', name: 'Fatima Begum', age: 62, urgency: 'YELLOW', complaint: 'जोड़ों में दर्द, सूजन', symptoms: 'Joint pain, swelling - arthritis flare', time: '09:22', abha: 'ABHA-3321-7766', vitals: { bp: '132/84', spo2: '98%', temp: '37.5°C', pulse: '82' }, wait: '20 min' },
    { id: 'P005', name: 'Mohit Singhal', age: 28, urgency: 'GREEN', complaint: 'गले में खराश, हल्की खांसी', symptoms: 'Sore throat, mild cough', time: '09:30', abha: 'ABHA-6678-0012', vitals: { bp: '120/80', spo2: '99%', temp: '37.0°C', pulse: '76' }, wait: '30 min' },
    { id: 'P006', name: 'Lakshmi Bai', age: 71, urgency: 'YELLOW', complaint: 'चक्कर आना, उल्टी', symptoms: 'Dizziness, vomiting, vertigo', time: '09:35', abha: 'ABHA-1199-3344', vitals: { bp: '148/92', spo2: '96%', temp: '37.2°C', pulse: '90' }, wait: '25 min' },
  ],

  // ─── Family Profiles ─────────────────────────
  family: [
    { id: 1, name: 'Ramesh Sharma (You)', relation: 'Self', age: 42, abha: 'ABHA-7743-2291', conditions: ['Hypertension', 'Diabetes T2'], lastVisit: '2026-02-10', nextAppt: '2026-03-15', avatar: '🧑', color: '#FF6B35' },
    { id: 2, name: 'Sunita Sharma', relation: 'Wife', age: 38, abha: 'ABHA-4412-8821', conditions: ['Thyroid'], lastVisit: '2026-01-22', nextAppt: '2026-04-01', avatar: '👩', color: '#E91E8C' },
    { id: 3, name: 'Aarav Sharma', relation: 'Son (12y)', age: 12, abha: 'ABHA-9812-0034', conditions: [], lastVisit: '2025-12-01', nextAppt: null, avatar: '👦', color: '#2196F3', vaccines: ['DPT ✓', 'MMR ✓', 'Hepatitis B ✓', 'Typhoid – Due'] },
    { id: 4, name: 'Kavya Sharma', relation: 'Daughter (8y)', age: 8, abha: 'ABHA-3341-5577', conditions: ['Mild Asthma'], lastVisit: '2026-01-15', nextAppt: '2026-03-20', avatar: '👧', color: '#9C27B0', vaccines: ['DPT ✓', 'MMR ✓', 'Polio ✓'] },
    { id: 5, name: 'Krishnamurthy Sharma', relation: 'Father (72y)', age: 72, abha: 'ABHA-0099-1122', conditions: ['Diabetes T2', 'Heart Disease', 'Arthritis'], lastVisit: '2026-02-18', nextAppt: '2026-03-04', avatar: '👴', color: '#607D8B' },
  ],

  // ─── Jan Aushadhi Stores ─────────────────────
  stores: [
    { id: 1, name: 'PMBJP Store #1042', area: 'Banjara Hills', distance: '1.2 km', open: true, time: '8AM-10PM', phone: '040-23456789' },
    { id: 2, name: 'PMBJP Store #0887', area: 'Dilsukhnagar', distance: '2.1 km', open: true, time: '7AM-9PM', phone: '040-98765432' },
    { id: 3, name: 'PMBJP Store #2001', area: 'Secunderabad', distance: '3.8 km', open: true, time: '8AM-8PM', phone: '040-11223344' },
    { id: 4, name: 'PMBJP Store #0551', area: 'Kukatpally', distance: '4.5 km', open: false, time: '9AM-7PM', phone: '040-55667788' },
  ],

  // ─── Symptoms → Urgency Map ──────────────────
  symptomsMap: {
    RED: ['chest pain', 'सीने में दर्द', 'heart attack', 'stroke', 'breathlessness', 'सांस फूलना', 'unconscious', 'bleeding', 'seizure', 'severe head', 'weakness', 'speech', 'paralysis', 'coughing blood', 'suicidal'],
    YELLOW: ['fever', 'बुखार', 'vomiting', 'उल्टी', 'diarrhea', 'dizziness', 'चक्कर', 'rash', 'swelling', 'pain', 'दर्द', 'infection', 'diabetes', 'blood pressure', 'pregnancy', 'joint', 'migraine'],
    GREEN: ['cold', 'cough', 'खांसी', 'sore throat', 'checkup', 'prescription', 'mild', 'follow up', 'report', 'vaccine', 'नज़ला', 'runny nose'],
  },

  // ─── Notification Types ──────────────────────
  notifications: [
    { id: 1, type: 'EMERGENCY', icon: '🚨', title: 'Emergency Alert', titleHi: 'आपातकाल अलर्ट', msg: 'Ravi Kumar – RED triage. Immediate attention needed!', time: '2 min', read: false },
    { id: 2, type: 'DOSE', icon: '💊', title: 'Dose Reminder', titleHi: 'दवाई याद', msg: 'Paracetamol 500mg – पानी के साथ लें | Take with water', time: '5 min', read: false },
    { id: 3, type: 'DELIVERY', icon: '🛵', title: 'Order on the Way', titleHi: 'डिलीवरी आ रही है', msg: 'Order #TB4521 – 12 min away | Rider: Raju (9876543210)', time: '10 min', read: false },
    { id: 4, type: 'VERIFY', icon: '✅', title: 'Medicine Verified', titleHi: 'दवाई सत्यापित', msg: 'Amoxicillin B2024-AMX-07 – CDSCO Genuine ✓', time: '15 min', read: true },
    { id: 5, type: 'APPOINTMENT', icon: '📅', title: 'Appointment Confirmed', titleHi: 'अपॉइंटमेंट पक्का', msg: 'Dr. Ayesha Khan – Today 11:30AM, Room 3', time: '1 hr', read: true },
    { id: 6, type: 'COMPLETE', icon: '🎉', title: 'Treatment Complete!', titleHi: 'इलाज पूरा!', msg: 'Day 5: Excellent recovery! Rate your experience?', time: '2 hr', read: true },
    { id: 7, type: 'FOLLOWUP', icon: '🔁', title: 'Day 7 Follow-up', titleHi: 'दिन 7 जाँच', msg: 'How are you feeling? Tap to re-triage if needed.', time: '1 day', read: true },
    { id: 8, type: 'RX', icon: '📋', title: 'Prescription Saved', titleHi: 'पर्चा सेव हुआ', msg: 'Dr. Khan\'s prescription – 3 medicines added to cart', time: '2 day', read: true },
  ],

  // ─── EMR Records ────────────────────────────
  emrHistory: [
    { date: '2026-02-10', doctor: 'Dr. Ayesha Khan', hospital: 'AIIMS Hyderabad', diagnosis: 'Hypertension Stage 2', medications: ['Amlodipine 5mg', 'Losartan 50mg'], tests: ['BP monitoring', 'ECG'], followUp: '2026-03-15' },
    { date: '2025-12-20', doctor: 'Dr. Rajiv Nair', hospital: 'Apollo Hospital', diagnosis: 'Type 2 Diabetes – Review', medications: ['Metformin 500mg', 'Glimepiride 2mg'], tests: ['HbA1c', 'FBS', 'PPBS'], followUp: '2026-03-20' },
    { date: '2025-10-05', doctor: 'Dr. Priya Sharma', hospital: 'KIMS Hospital', diagnosis: 'Seasonal Influenza', medications: ['Paracetamol 500mg', 'Cetirizine 10mg'], tests: ['Chest X-Ray'], followUp: null },
  ],

  // ─── Diagnostic Reports ──────────────────────
  reports: [
    { id: 1, name: 'HbA1c Test', date: '2025-12-20', lab: 'SRL Diagnostics', result: '7.8%', status: 'ABNORMAL', normal: '<7%', icon: '🩸' },
    { id: 2, name: 'Fasting Blood Sugar', date: '2025-12-20', lab: 'SRL Diagnostics', result: '148 mg/dL', status: 'ABNORMAL', normal: '70-100 mg/dL', icon: '🍬' },
    { id: 3, name: 'ECG', date: '2026-02-10', lab: 'AIIMS Hyderabad', result: 'Normal Sinus Rhythm', status: 'NORMAL', normal: 'NSR', icon: '❤️' },
    { id: 4, name: 'Chest X-Ray', date: '2025-10-05', lab: 'KIMS Hospital', result: 'Clear – No consolidation', status: 'NORMAL', normal: 'Clear fields', icon: '🫁' },
    { id: 5, name: 'Blood Pressure Log', date: '2026-02-28', lab: 'Home Monitor', result: '142/90 mmHg', status: 'ABNORMAL', normal: '<120/80 mmHg', icon: '🫀' },
  ],

  // ─── Cart (global state) ─────────────────────
  cart: [],

  // ─── Reminders ──────────────────────────────
  reminders: [
    { id: 1, med: 'Amlodipine 5mg', time: '08:00', taken: true, streak: 12 },
    { id: 2, med: 'Metformin 500mg', time: '09:00', taken: true, streak: 12 },
    { id: 3, med: 'Losartan 50mg', time: '20:00', taken: false, streak: 11 },
    { id: 4, med: 'Metformin 500mg', time: '21:00', taken: false, streak: 12 },
  ],

  // ─── Language ────────────────────────────────
  lang: 'en',
  langs: { en: 'English', hi: 'हिंदी', te: 'తెలుగు', ta: 'தமிழ்', mr: 'मराठी' },

  // ─── Active order ────────────────────────────
  order: {
    id: 'TB4521',
    items: ['Amlodipine 5mg x30', 'Metformin 500mg x60'],
    store: 'PMBJP Store #1042, Banjara Hills',
    rider: 'Raju Kumar',
    phone: '9876543210',
    status: 'Out for Delivery',
    steps: ['Order Placed', 'Packed', 'Dispatched', 'Out for Delivery', 'Delivered'],
    currentStep: 3,
    eta: '12 min',
    total: 23,
  },
};
