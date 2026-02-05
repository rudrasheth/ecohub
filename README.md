# EcoSelect Pro: Ops Manager Intelligence System

A high-fidelity "Mission Control" dashboard for evaluating Recycling Production Line Manager candidates. This system serves as a central intelligence hub, visualizing AI-generated psychological and operational profiles with a professional, dark-mode interface.

## 🌟 Features

*   **Mission Control Dashboard:** A deep-matte, professional interface designed for high-stakes decision making.
*   **Interactive Simulation Terminal:** Run real-time "War Game" simulations on candidates (Crisis, Sustainability, Motivation) to see dynamic AI-generated outcomes.
*   **Volt/Lime & Dark Aesthetics:** High-contrast visibility using "Volt Lime" accents against deep charcoal backgrounds, optimized for low-light control rooms.
*   **Smart Candidate Cards:** Digital ID-style profiles featuring realistic photos, specific KPI rings, and AI-assessed core competency tags.
*   **Live Leaderboard:** Real-time ranking system weighted by the 3 core pillars of the role.

## 🛠 Tech Stack

*   **Frontend:** React + Vite
*   **UI System:** Mantine UI (Custom "Volt" Theme) + Pure CSS Glassmorphism
*   **Motion:** Framer Motion (Entry animations & hover states)
*   **Visualization:** Recharts (Radar/Spider charts)
*   **Data Engine:** Faker.js + RandomUser.me (Realistic profiles & photos)
*   **Icons:** Tabler Icons

## 🚀 Setup Instructions

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Generate Intelligence Data:**
    Seeds the system with 40 high-quality candidate profiles and AI evaluation notes.
    ```bash
    node generateData.js
    ```

3.  **Launch Mission Control:**
    ```bash
    npm run dev
    ```

4.  **Access Terminal:**
    Navigate to `http://localhost:5173`

## 📂 Project Structure

*   `/src/components`: Custom Widgets (Leaderboard, CandidateCard, SkillHeatmap).
*   `/src/data`: JSON intelligence store.
*   `/schema.sql`: MySQL architecture for persistence.
*   `/prompts.md`: The AI "Psychological Protocols" used for evaluation.
*   `/generateData.js`: Data fabrication engine.

## 🎨 Design Philosophy

"EcoSelect Pro" moves away from generic corporate SaaS design to a **"Field Ops"** aesthetic:
*   **Deep Matte Backgrounds:** Reduces eye strain during long shifts.
*   **Volt Lime Accents:** Highlights critical actionable data immediately.
*   **Ring Charts & Radar Scans:** Preferred by engineering teams for rapid multi-variate assessment.

---
*Submitted for the G CP Assignment.*
