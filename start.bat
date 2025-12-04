@echo off
REM TechFlow Project - Quick Start Script for Windows
REM This script helps you start both frontend and backend servers

echo.
echo 🚀 TechFlow - E-Commerce Demo for HubSpot Testing
echo ==================================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install it first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✅ Node.js found: %NODE_VERSION%
echo.

REM Install backend dependencies if needed
if not exist "backend\node_modules" (
    echo 📦 Installing backend dependencies...
    cd backend
    call npm install
    cd ..
    echo ✅ Backend dependencies installed
    echo.
)

REM Show instructions
echo 🎯 Starting TechFlow...
echo.
echo To run the application:
echo.
echo 1️⃣  Start the Backend Server (Command Prompt 1):
echo    cd backend
echo    npm start
echo.
echo 2️⃣  Start the Frontend Server (Command Prompt 2):
echo    python -m http.server 8000
echo    OR
echo    npx http-server
echo.
echo 3️⃣  Open in Browser:
echo    http://localhost:8000
echo.
echo 4️⃣  Backend will run on:
echo    http://localhost:5000
echo.
echo 📚 Documentation:
echo    - SETUP.md - Complete setup guide
echo    - README.md - Frontend documentation
echo    - backend/README.md - Backend documentation
echo    - hubspot-setup.md - HubSpot integration guide
echo.
echo 💡 Tips:
echo    - Press Ctrl+C to stop a server
echo    - Check browser console (F12) for API calls
echo    - Check backend console for request logs
echo    - Verify backend is running before using frontend
echo.
echo 🧪 Test the connection:
echo    curl http://localhost:5000/api/health
echo.
pause
