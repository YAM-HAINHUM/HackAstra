@echo off
echo ========================================
echo Smart Learning Platform - Starting...
echo ========================================
echo.

echo NOTE: MongoDB is not running locally.
echo.
echo Options:
echo 1. Install MongoDB locally from: https://www.mongodb.com/try/download/community
echo 2. Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas/register
echo 3. Continue without database (limited functionality)
echo.

echo Starting Backend Server (will retry MongoDB connection)...
start "Backend Server" cmd /k "cd backend && npm run dev"

timeout /t 3 /nobreak > nul

echo Starting Frontend Server...
start "Frontend Server" cmd /k "cd frontend && npm run dev"

echo.
echo ========================================
echo Servers Starting...
echo ========================================
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo To use full functionality, please:
echo 1. Install MongoDB or use MongoDB Atlas
echo 2. Update backend/.env with your MongoDB URI
echo 3. Run: cd backend && node seed.js
echo.
echo Press any key to continue...
pause > nul
