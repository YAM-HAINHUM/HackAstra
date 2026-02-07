@echo off
echo Starting HackAstra Smart Learning Platform...
echo.

echo [1/3] Starting MongoDB (if not running)...
net start MongoDB 2>nul
if %errorlevel% neq 0 (
    echo MongoDB service not found or already running
)

echo.
echo [2/3] Starting Backend Server...
start "Backend Server" cmd /k "cd /d backend && npm run dev"

echo.
echo [3/3] Starting Frontend Server...
timeout /t 3 /nobreak >nul
start "Frontend Server" cmd /k "cd /d frontend && npm run dev"

echo.
echo ✅ Project started successfully!
echo.
echo 🌐 Frontend: http://localhost:3000
echo 🔧 Backend:  http://localhost:5000
echo.
echo Sample Login Credentials:
echo 👨‍🏫 Mentor: mentor@example.com / password123
echo 👨‍🎓 Student: student@example.com / password123
echo.
echo Press any key to exit...
pause >nul