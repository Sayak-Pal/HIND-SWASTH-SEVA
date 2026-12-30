---

🔗 Live Link Nurse Maya
[[https://hss-3z.vercel.app/](https://hsschatbot-64rp.vercel.app/)]

---

🚨 The Problem

Healthcare access in rural and semi-urban India is critically broken at the point where time, information, and accessibility matter most.

🔍 Key Challenges
• ❌ No real-time visibility of hospital bed availability during emergencies
• 🩸 Blood shortages with no centralized, live inventory
• 📉 Low digital and health literacy
• 📶 Poor internet connectivity
• 🏥 Manual hospital operations
• ⏳ Delayed emergency response leading to wrong hospital choice

⚠️ Core Gap
Even when hospitals and blood banks exist, patients don’t know where to go, and hospitals don’t coordinate in real time.

---

💡 Our Solution – Hind Svaasth Seva

An AI powered, offline first healthcare platform built for low bandwidth and low literacy environments. It connects patients, hospitals, and administrators into one intelligent system.

---

🛠️ What We Built

🩺 AI Health Assistant – Nurse Maya
• Voice and chat based AI for symptom checking
• Supports local languages
• Provides triage guidance, not diagnosis
• Guides patients to the right care

🚑 Emergency Bed Locator
• Real-time hospital bed availability
• Geo-based nearest hospital ranking
• Priority-based emergency handling

🩸 Blood Bank Locator
• Live blood inventory tracking
• Smart sorting based on urgency

🏥 HDIMS Dashboard (Hospital Side)
• Role-based hospital management
• Bed, blood, and staff tracking
• Emergency queue and analytics

📶 Offline First Design
• Works on basic smartphones
• Syncs data when internet returns
• Built for real rural conditions

---

🎯 One-Line Value Proposition

Hind Svaasth Seva turns fragmented rural healthcare into a real-time AI assisted emergency system, even without internet.

---

📄 Pages (High-Level)

🌐 Public
• Landing Page
• About
• Features
• Contact
• Privacy Policy

👤 Patient
• Login (OTP / Firebase)
• Dashboard
• Nurse Maya
• Bed Locator
• Blood Bank
• Appointments
• History
• Offline Sync

🏥 Hospital / Admin
• Login
• Dashboard
• Bed Management
• Blood Inventory
• Doctor Scheduling
• Emergency Queue
• Analytics

---

🧭 Website Structure

/ (Landing)
├── /about
├── /features
├── /contact
├── /login
├── /patient
├── /hospital
└── /admin

Offline cache layer supports patient routes.

---

⚛️ Frontend Routes (Next.js)

• / → Awareness and pitch
• /login → Authentication
• /patient/dashboard → Main entry
• /patient/nurse-maya → AI interaction
• /patient/bed-locator → Hospital beds
• /patient/blood-bank → Blood data
• /hospital/dashboard → HDIMS
• /admin/analytics → Insights

---

🧩 Component Structure

🔹 Core
• Navbar
• OfflineStatusBadge
• LanguageSwitcher
• VoiceInputButton

🔹 Patient
• NurseMayaChat
• SymptomInput
• EmergencyCard
• HospitalList
• BloodTable
• BookingModal

🔹 Hospital/Admin
• BedUpdateForm
• BloodEditor
• PriorityQueueBoard
• AnalyticsCharts
• CSVSyncIndicator

---

🔁 User Flows

🚨 Patient Emergency Flow

1. Open app
2. Talk to Nurse Maya
3. AI triage
4. Bed locator opens
5. Nearest hospitals shown
6. Book or call
7. Sync when online

🏥 Hospital Flow

1. Staff login
2. Update bed and blood data
3. Emergency queue updates
4. Analytics dashboard

---

🏆 Why This Wins

• 🌐 Offline first AI healthcare
• 🚑 Real emergency impact
• 🗣️ Voice support for low literacy
• 🇮🇳 Government aligned
• 💰 Clear monetization
• 📊 Measurable performance

---

🚀 Future Roadmap

Phase 1
• Pilot in one district
• Hospital onboarding
• Multilingual voice

Phase 2
• Offline centers
• Lab integrations
• SMS fallback

Phase 3
• Predictive AI
• Govt dashboards
• Ambulance network

---

👥 Team Structure

• Full Stack Lead → Next.js, APIs
• Frontend Dev → UI, offline
• AI Dev → Gemini, triage
• Backend Dev → Data, analytics

---

🔌 Backend APIs

🤖 AI
• POST /api/ai/triage
• POST /api/ai/symptom-analysis

👤 Patient
• GET /profile
• POST /booking

🛏️ Beds
• GET /nearby
• POST /update

🩸 Blood
• GET /nearby
• POST /update

📊 Admin
• GET /analytics

---

🔍 Existing Systems vs Gap

• eSanjeevani → telemedicine only
• ABDM → infrastructure layer
• eRaktKosh → blood only
• HMIS → hospital only
• Practo, Apollo → internet dependent

🚀 Your Edge
You combine AI triage, bed tracking, blood availability, and offline support into one system.

---

