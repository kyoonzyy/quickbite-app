@echo off
title QuickBite Launcher
color 0A

echo.
echo  ==========================================
echo     QuickBite - Starting Up...
echo  ==========================================
echo.

REM -- Start Backend (FastAPI) in a new window
echo  [1/2] Starting Backend on http://localhost:8000 ...
start "QuickBite Backend" cmd /k "cd /d "%~dp0" && .\venv\Scripts\python.exe -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload"

REM -- Wait 2 seconds for backend to initialize
timeout /t 2 /nobreak >nul

REM -- Start Frontend (Vite/React) in a new window
echo  [2/2] Starting Frontend on http://localhost:5173 ...
start "QuickBite Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"

REM -- Wait 3 seconds then open browser
echo.
echo  Waiting for servers to be ready...
timeout /t 4 /nobreak >nul

echo.
echo  Opening QuickBite in your browser...
start "" "http://localhost:5173"

echo.
echo  ==========================================
echo   QuickBite is running!
echo   Frontend : http://localhost:5173
echo   Backend  : http://localhost:8000
echo  ==========================================
echo.
echo  Close the Backend and Frontend windows to stop the app.
echo.
pause
