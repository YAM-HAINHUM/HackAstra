@echo off
echo Starting MongoDB on localhost:27017...
echo Database: HackAstra
echo.

REM Try different MongoDB start methods
echo Attempting to start MongoDB...

REM Method 1: Windows Service
net start MongoDB 2>nul
if %errorlevel% equ 0 (
    echo MongoDB service started successfully!
    goto :seed
)

REM Method 2: Direct mongod
start "MongoDB Server" mongod --dbpath "C:\data\db"
if %errorlevel% equ 0 (
    echo MongoDB started with mongod command!
    timeout /t 5 /nobreak > nul
    goto :seed
)

REM Method 3: Docker
docker start mongodb 2>nul
if %errorlevel% equ 0 (
    echo MongoDB Docker container started!
    goto :seed
)

docker run -d -p 27017:27017 --name mongodb mongo:latest 2>nul
if %errorlevel% equ 0 (
    echo MongoDB Docker container created and started!
    timeout /t 5 /nobreak > nul
    goto :seed
)

echo.
echo ============================================
echo MongoDB is NOT running!
echo ============================================
echo.
echo Please start MongoDB using one of these methods:
echo.
echo 1. Install MongoDB: https://www.mongodb.com/try/download/community
echo 2. Run: mongod --dbpath "C:\data\db"
echo 3. Use Docker: docker run -d -p 27017:27017 mongo
echo.
pause
exit /b 1

:seed
echo.
echo Seeding database with sample data...
cd backend
node seed.js

if %errorlevel% equ 0 (
    echo.
    echo ============================================
    echo SUCCESS! Database seeded successfully!
    echo ============================================
    echo.
    echo Login Credentials:
    echo Mentor: mentor@example.com / password123
    echo Student: student@example.com / password123
    echo.
) else (
    echo.
    echo Failed to seed database. Please check MongoDB connection.
)

pause
