@echo off
echo ========================================
echo Smart Learning Platform - Full Setup
echo ========================================
echo.

echo [CRITICAL] MongoDB is required but not installed!
echo.
echo Please choose ONE option:
echo.
echo 1. Install MongoDB Community (Recommended)
echo    Download: https://www.mongodb.com/try/download/community
echo    - Run installer
echo    - Choose "Complete" installation
echo    - Install as Windows Service
echo    - MongoDB will auto-start
echo.
echo 2. Install Docker Desktop
echo    Download: https://www.docker.com/products/docker-desktop
echo    Then run: docker run -d -p 27017:27017 --name mongodb mongo
echo.
echo 3. Use MongoDB Atlas (Cloud - FREE)
echo    Sign up: https://www.mongodb.com/cloud/atlas/register
echo    Get connection string and update backend/.env
echo.
echo After installing MongoDB, run this script again.
echo.
pause
