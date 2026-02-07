# Quick Reference Guide

## 🚀 Quick Start (Windows)

### Option 1: Automated Setup
```bash
# Run the start script
start.bat
```

### Option 2: Manual Setup
```bash
# Terminal 1 - Backend
cd backend
npm install
node seed.js
npm run dev

# Terminal 2 - Frontend
cd frontend
npm install
npm run dev
```

### Option 3: Docker
```bash
docker-compose up -d
```

## 🔑 Default Credentials

**Mentor:**
- Email: `mentor@example.com`
- Password: `password123`

**Student:**
- Email: `student@example.com`
- Password: `password123`

## 📡 API Quick Reference

### Base URL
```
http://localhost:5000/api
```

### Authentication
```bash
# Register
POST /auth/register
Body: { name, email, password, role }

# Login
POST /auth/login
Body: { email, password }
Response: { token, user }

# Get Current User
GET /auth/me
Headers: { Authorization: "Bearer <token>" }
```

### Courses
```bash
# Get all courses
GET /courses
Headers: { Authorization: "Bearer <token>" }

# Get course details
GET /courses/:id
Headers: { Authorization: "Bearer <token>" }

# Create course (Mentor only)
POST /courses
Headers: { Authorization: "Bearer <token>" }
Body: { title, description, category, modules, isPublished }
```

### Progress
```bash
# Get all progress
GET /progress/all
Headers: { Authorization: "Bearer <token>" }

# Update progress
POST /progress
Headers: { Authorization: "Bearer <token>" }
Body: { courseId, lessonId, timeSpent }
```

### Analytics
```bash
# Student analytics
GET /analytics/student
Headers: { Authorization: "Bearer <token>" }

# Mentor analytics
GET /analytics/mentor
Headers: { Authorization: "Bearer <token>" }
```

### Recommendations
```bash
# Generate recommendations
POST /recommendations/:courseId/generate
Headers: { Authorization: "Bearer <token>" }

# Get recommendations
GET /recommendations/:courseId
Headers: { Authorization: "Bearer <token>" }
```

## 🗂️ Project Structure

```
HackAstra/
├── backend/           # Node.js + Express API
│   ├── controllers/   # Business logic
│   ├── models/        # MongoDB schemas
│   ├── routes/        # API routes
│   ├── middleware/    # Auth & validation
│   └── server.js      # Entry point
│
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # State management
│   │   └── services/    # API calls
│   └── index.html
│
└── README.md          # Full documentation
```

## 🎨 Frontend Routes

```
/                      # Home page
/login                 # Login page
/register              # Register page
/student/dashboard     # Student dashboard (Protected)
/mentor/dashboard      # Mentor dashboard (Protected)
/courses               # Course listing (Protected)
/courses/:id           # Course details (Protected)
/lessons/:id           # Lesson player (Protected, Student only)
```

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/edtech_platform
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development
```

## 📊 Database Collections

1. **users** - User accounts and gamification data
2. **courses** - Course information and modules
3. **lessons** - Lesson content and metadata
4. **quizzes** - Quiz questions and answers
5. **progresses** - Student learning progress
6. **recommendations** - AI-generated recommendations

## 🎯 Key Features Checklist

- [x] JWT Authentication
- [x] Role-based Authorization
- [x] Course CRUD Operations
- [x] Lesson Management
- [x] Quiz System
- [x] Progress Tracking
- [x] Adaptive Difficulty
- [x] Recommendations Engine
- [x] Student Analytics
- [x] Mentor Analytics
- [x] Gamification (Points, Badges, Streaks)
- [x] Dark/Light Mode
- [x] Responsive Design
- [x] Search & Filter

## 🐛 Common Issues & Solutions

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod

# Or use MongoDB Atlas connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
```

### Port Already in Use
```bash
# Backend (Port 5000)
# Kill process: netstat -ano | findstr :5000
# Then: taskkill /PID <PID> /F

# Frontend (Port 3000)
# Kill process: netstat -ano | findstr :3000
# Then: taskkill /PID <PID> /F
```

### CORS Issues
```javascript
// backend/server.js
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

## 📦 NPM Scripts

### Backend
```bash
npm start          # Start production server
npm run dev        # Start with nodemon
node seed.js       # Seed sample data
```

### Frontend
```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
```

## 🧪 Testing with Postman

1. Import `postman_collection.json`
2. Login to get token
3. Set token in collection variables
4. Test all endpoints

## 🎓 User Flows

### Student Flow
1. Register/Login
2. Browse courses
3. Enroll in course
4. View recommendations
5. Complete lessons
6. Take quizzes
7. Track progress
8. Earn badges

### Mentor Flow
1. Register/Login as mentor
2. Create course
3. Add modules and lessons
4. Create quizzes
5. Publish course
6. View analytics
7. Monitor student performance

## 💻 Development Tips

### Hot Reload
- Backend: Uses nodemon for auto-restart
- Frontend: Vite provides instant HMR

### Debugging
```javascript
// Backend
console.log('Debug:', variable);

// Frontend
console.log('Debug:', variable);
// Or use React DevTools
```

### Database Queries
```javascript
// View data in MongoDB
mongosh
use edtech_platform
db.users.find()
db.courses.find()
```

## 🚀 Deployment Checklist

- [ ] Set production environment variables
- [ ] Use MongoDB Atlas for database
- [ ] Build frontend: `npm run build`
- [ ] Set strong JWT_SECRET
- [ ] Enable HTTPS
- [ ] Configure CORS for production domain
- [ ] Add rate limiting
- [ ] Enable compression
- [ ] Set up monitoring

## 📞 Support

For issues or questions:
1. Check README.md
2. Review PROJECT_SUMMARY.md
3. Check API documentation
4. Review code comments

## 🎉 Demo Script

1. **Show Landing Page** - Modern UI with features
2. **Register as Student** - Quick signup
3. **Browse Courses** - Search functionality
4. **Enroll & Learn** - Lesson player with quiz
5. **View Dashboard** - Progress charts and badges
6. **Login as Mentor** - Different dashboard
7. **View Analytics** - Student performance data
8. **Show Adaptive Learning** - Difficulty adjustment
9. **Demonstrate Recommendations** - AI suggestions
10. **Toggle Dark Mode** - Theme switching

## 🏆 Hackathon Presentation Points

1. **Problem:** Traditional learning is one-size-fits-all
2. **Solution:** Adaptive learning platform with AI
3. **Tech Stack:** Modern, scalable, production-ready
4. **Features:** 40+ features implemented
5. **Innovation:** Adaptive algorithm + Gamification
6. **Impact:** Personalized learning for everyone
7. **Demo:** Live working application
8. **Future:** Scalable to millions of users

---

**Quick Links:**
- Full Documentation: README.md
- Project Summary: PROJECT_SUMMARY.md
- API Collection: postman_collection.json
- Start Script: start.bat
