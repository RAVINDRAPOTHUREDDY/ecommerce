# Helper script to open two PowerShell windows: backend (Django) and frontend (npm start).
# Usage: Right-click -> Run with PowerShell or run from a PowerShell prompt in the repo root:
#    .\run-dev.ps1

$root = Split-Path -Parent $MyInvocation.MyCommand.Definition

# Backend command: activate .venv if present, otherwise fall back to system python
$backendCmd = "cd '$root\\backend'; if (Test-Path '.venv\\Scripts\\Activate.ps1') { Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope Process; . .\\.venv\\Scripts\\Activate.ps1 } else { Write-Host 'No .venv found; using system python' }; python manage.py runserver 8000"

Start-Process -FilePath "powershell" -ArgumentList "-NoExit","-Command",$backendCmd

# Frontend command: run npm (will run npm install the first time if needed)
$frontendCmd = "cd '$root\\frontend'; npm install; npm start"
Start-Process -FilePath "powershell" -ArgumentList "-NoExit","-Command",$frontendCmd

Write-Host "Started backend and frontend in separate PowerShell windows. Check the windows for output/errors."
