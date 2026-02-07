@echo off
echo ========================================
echo Smart Learning Platform - Quick Start
echo ========================================
echo.

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install
if %errorlevel% neq 0 (
    echo Error installing backend dependencies
    pause
    exit /b %errorlevel%
)

echo.
echo [2/4] Installing Frontend Dependencies...
cd ..\frontend
call npm install
if %errorlevel% neq 0 (
    echo Error installing frontend dependencies
    pause
    exit /b %errorlevel%
)

echo.
echo [3/4] Seeding Sample Data...
cd ..\backend
call node seed.js
if %errorlevel% neq 0 (
    echo Warning: Could not seed data. Make sure MongoDB is running.
)

echo.
echo [4/4] Starting Servers...
echo.
echo Backend will run on: http://localhost:5000
echo Frontend will run on: http://localhost:3000
echo.
echo Sample Login Credentials:
echo Mentor - Email: mentor@example.com, Password: password123
echo Student - Email: student@example.com, Password: password123
echo.
echo Press Ctrl+C to stop the servers
echo.

start cmd /k "cd backend && npm run dev"
timeout /t 3 /nobreak > nul
start cmd /k "cd frontend && npm run dev"

echo.
echo Servers are starting in separate windows...
pause
