@echo off
echo ========================================
echo MongoDB Atlas Password Setup
echo ========================================
echo.

set /p PASSWORD="Enter your MongoDB password: "

echo.
echo Updating .env file...

(
echo PORT=5000
echo MONGODB_URI=mongodb+srv://yammahajan0312:%PASSWORD%@cluster0.d6ojdvx.mongodb.net/HackAstra?retryWrites=true^&w=majority
echo JWT_SECRET=your_jwt_secret_key_change_in_production
echo JWT_EXPIRE=7d
echo NODE_ENV=development
) > backend\.env

echo ✅ Configuration updated!
echo.
echo Testing connection...
cd backend
node -e "require('dotenv').config(); const mongoose = require('mongoose'); mongoose.connect(process.env.MONGODB_URI).then(() => { console.log('✅ MongoDB Connected! Database: HackAstra'); console.log('✅ All data will be saved to MongoDB Atlas'); process.exit(0); }).catch(err => { console.error('❌ Connection failed:', err.message); console.log('Please check your password and try again'); process.exit(1); });"

if %errorlevel% equ 0 (
    echo.
    echo ========================================
    echo SUCCESS! MongoDB is connected!
    echo ========================================
    echo.
    echo Creating 30 user credentials...
    node seedMultiple.js
    echo.
    echo ✅ All data is now in MongoDB Atlas!
    echo ✅ Database: HackAstra
    echo.
    echo Starting backend server...
    start "Backend Server" cmd /k "npm run dev"
    echo.
    echo Backend started! All registrations and data will save to MongoDB.
) else (
    echo.
    echo ❌ Setup failed. Please check your password.
)

pause
