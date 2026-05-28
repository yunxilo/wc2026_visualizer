# ⚽ FIFA World Cup 2026 Predictor & Live Tracker

A full-stack web application designed for simulating, predicting, and tracking the expanded **FIFA World Cup 2026** format.

---

## 📋 Overview

The application is built specifically around the official 2026 World Cup tournament mechanics:
- **48 Teams** split into **12 Groups of 4**
- **72 Group-Stage Matches**
- Qualification: Top 2 teams from each group + the **best 8 third-place teams** advance to the knockouts
- Knockout rounds: Round of 32, Round of 16, Quarterfinals, Semifinals, Bronze Final, and the Final
- **104 Total Matches** simulated or tracked.

---

## 🚀 Quick Start Guide

Detailed, step-by-step instructions for setting up the environment, database, backend, and frontend locally can be found in:

👉 **[RUN_GUIDE.md](file:///c:/Users/anas/Documents/wc2026_visualizer/RUN_GUIDE.md)**

---

## 🛠️ Stack & Technologies

- **Backend**: Python 3.10+ / FastAPI / SQLAlchemy / SQLite
- **Frontend**: React 18+ / Vite / Tailwind CSS / Lucide Icons
- **Database**: SQLite (runs locally and initializes automatically)
- **Local Simulation**: Integrates a deterministic strength-based predictor model requiring no external artificial intelligence or API keys.

---

## 📁 Repository Structure

```text
wc2026_visualizer/
├── backend/          # FastAPI application & SQLite database
│   ├── services/     # Mock data engine & standings calculator
│   └── models.py     # Database schema configuration
├── frontend/         # React SPA visualizer & bracket planner
│   └── src/          # Source components, assets, & styling
├── .gitignore        # Version control file exclusions
├── RUN_GUIDE.md      # Detailed step-by-step local run instructions
└── README.md         # Main project overview
```

---

## 🔑 No API Key Needed!
If `FOOTBALL_API_KEY` or `FOOTBALL_API_BASE_URL` is omitted from your environment, the backend automatically runs in **Mock Mode**, loading preset teams and fixtures to seed the local database. You are ready to run the app offline out of the box!
