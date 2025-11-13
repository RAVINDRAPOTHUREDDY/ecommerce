# Ecommerce Project - Run Instructions

This repository contains a Django REST backend and a React frontend (Create React App).

Quick steps (PowerShell on Windows):

Backend (one terminal)

```powershell
cd "C:\Users\ravin\OneDrive\Desktop\Ecommerce Project\backend"
python -m venv .venv
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process; . .\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver 8000
```

Frontend (another terminal)

```powershell
cd "C:\Users\ravin\OneDrive\Desktop\Ecommerce Project\frontend"
npm install
npm start
```

Notes
- The backend API defaults to `http://localhost:8000/api/`. The frontend reads `REACT_APP_API_URL` if you need to override.
- `backend/manage.py` was added so Django management commands work locally.
- If PowerShell prevents script activation, the `Set-ExecutionPolicy` command above runs only for the current session.
- If you want a one-click dev run, use the included `run-dev.ps1` script (below).

One-click (optional)

Run `run-dev.ps1` from the repo root to open two PowerShell windows: one runs the backend, the other starts the frontend. The script will activate `.venv` in the backend window if it exists.

If something fails, open the terminal output and paste the error here and I'll help debug.
