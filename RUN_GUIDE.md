# 🏆 FIFA World Cup 2026 Predictor & Live Tracker
## Localhost Execution Guide

This document provides step-by-step instructions for running the World Cup 2026 full-stack application on your local machine.

---

## 🏗️ Project Architecture

The application is structured into two main components:
1. **Backend**: Python FastAPI service using SQLite and SQLAlchemy.
2. **Frontend**: React application built with Vite and styled using Tailwind CSS.

---

## 🔑 API Keys & Offline Mode

> [!NOTE]
> **No API Keys are required to run this application locally!**
> 
> Although the system supports a live-provider mode via `FOOTBALL_API_KEY` and `FOOTBALL_API_BASE_URL` env variables, if these are omitted, the backend **automatically defaults to Mock Mode**.
> 
> In Mock Mode, the application uses local datasets and automatically generates and seeds a fresh SQLite database (`wc2026.db`) with 48 teams, 12 groups, and the complete 104-match fixture list for the 2026 tournament format.

---

## 🛠️ Step-by-Step Run Instructions

### 📋 Prerequisites
Ensure you have the following installed on your system:
- **Python**: Version `3.10` or newer
- **Node.js**: Version `18.0` or newer (along with `npm`)

---

### 1️⃣ Start the Backend Server

Open your terminal or PowerShell and run the following commands:

```powershell
# 1. Navigate to the backend directory
cd backend

# 2. Create a Python virtual environment
python -m venv .venv

# 3. Activate the virtual environment
# On Windows (PowerShell):
.\.venv\Scripts\activate
# On macOS/Linux:
source .venv/bin/activate

# 4. Install required dependencies
pip install -r requirements.txt

# 5. Start the FastAPI development server
uvicorn main:app --reload --port 8000
```

> [!TIP]
> **Verify Backend Status**:
> Open [http://127.0.0.1:8000/api/health](http://127.0.0.1:8000/api/health) in your web browser. You should receive a JSON response indicating the status is `"ok"` and the database is `"connected"`.

---

### 2️⃣ Start the Frontend Application

Open a **new** terminal or PowerShell window (leaving the backend running) and execute:

```powershell
# 1. Navigate to the frontend directory
cd frontend

# 2. Install Node.js packages
npm install

# 3. Launch the Vite development server
npm run dev
```

> [!TIP]
> **Access the App**:
> Once the build completes, open [http://localhost:5173](http://localhost:5173) in your web browser to interact with the visualizer and bracket predictor.

---

## 📂 Project Structure & Key Files

```text
wc2026_visualizer/
├── backend/
│   ├── database.py       # SQLite connection setup
│   ├── main.py           # FastAPI routes & startup seeding
│   ├── models.py         # SQLAlchemy schemas (Teams, Matches, Predictions)
│   ├── services/
│   │   └── football_api.py # Mock seed data & tournament logic
│   └── requirements.txt  # Python package list
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Main application layout & state
│   │   ├── api.js        # Backend fetch methods
│   │   ├── components/   # UI cards, brackets, tables, countdown
│   │   └── lib/          # Client-side deterministic prediction engines
│   ├── package.json      # Node.js dependencies & dev scripts
│   └── tailwind.config.js# Styling configurations
└── RUN_GUIDE.md          # This instruction file
```

---

## ⚡ Features to Demonstrate
When demonstrating the application to your teacher, you can showcase these features:
- **Automatic Database Initialization**: Show that deleting `wc2026.db` and restarting the backend server completely recreates and seeds the database automatically.
- **Group Stage Predictor**: Enter scores for matches in Groups A through L and watch the group tables dynamically recalculate (including the top-2 and best 8 third-place qualifiers logic).
- **Interactive Bracket Simulator**: Predict knockout stages from the Round of 32 all the way to the Final.
- **Deterministic Smart Predict**: Click **"Smart Predict"** to use a local, zero-API team-strength model that automatically populates predictions for you.
- **Export & Import**: Export your customized predictions as a JSON file, which can be re-imported later.
- **Dark Mode**: Smooth theme toggling at the top-right of the screen.
