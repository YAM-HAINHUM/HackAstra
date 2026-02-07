# MongoDB Setup - Quick Fix

## Problem
Backend is running but MongoDB is not connected, causing 500 errors.

## Solution Options

### Option 1: Use MongoDB Atlas (Cloud - RECOMMENDED, 5 minutes)

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up for FREE account
3. Create a FREE cluster (M0)
4. Click "Connect" → "Connect your application"
5. Copy the connection string (looks like: mongodb+srv://username:password@cluster.mongodb.net/)
6. Update `backend/.env`:
   ```
   MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster.mongodb.net/edtech_platform
   ```
7. Restart backend server
8. Run: `cd backend && node seed.js`

### Option 2: Install MongoDB Locally (15 minutes)

1. Download: https://www.mongodb.com/try/download/community
2. Install MongoDB Community Edition
3. Start MongoDB:
   - Windows: `net start MongoDB` or run `mongod`
   - Mac/Linux: `brew services start mongodb-community` or `sudo systemctl start mongod`
4. Run: `cd backend && node seed.js`
5. Restart backend server

### Option 3: Quick Docker Setup (if you have Docker)

```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
cd backend
node seed.js
```

## After MongoDB is Connected

1. Restart backend server (Ctrl+C and run `npm run dev` again)
2. Run seed script: `cd backend && node seed.js`
3. Refresh frontend at http://localhost:3000
4. Login with:
   - Student: student@example.com / password123
   - Mentor: mentor@example.com / password123

## Current Status
✅ Backend installed and running on http://localhost:5000
✅ Frontend installed and running on http://localhost:3000
❌ MongoDB not connected (causing 500 errors)

## Next Step
Choose one of the options above to connect MongoDB!
