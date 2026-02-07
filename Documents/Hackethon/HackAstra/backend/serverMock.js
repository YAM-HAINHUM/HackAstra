require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Try to connect to MongoDB
let useMockDB = false;
connectDB().catch(() => {
  console.log('\n⚠️  Running in MOCK MODE (without MongoDB)');
  console.log('📝 Using in-memory data for testing');
  console.log('💾 CSV exports available in: backend/csv_exports\n');
  useMockDB = true;
});

// Routes - Use mock controllers if MongoDB is not available
if (useMockDB || process.env.USE_MOCK === 'true') {
  const authMock = require('./controllers/authControllerMock');
  const courseMock = require('./controllers/courseControllerMock');
  const { protect, authorize } = require('./middleware/authMock');
  
  // Auth routes
  app.post('/api/auth/register', authMock.register);
  app.post('/api/auth/login', authMock.login);
  app.get('/api/auth/me', protect, authMock.getMe);
  
  // Course routes
  app.get('/api/courses', protect, courseMock.getCourses);
  app.get('/api/courses/:id', protect, courseMock.getCourse);
  app.post('/api/courses', protect, authorize('mentor'), courseMock.createCourse);
  app.put('/api/courses/:id', protect, authorize('mentor'), courseMock.updateCourse);
  app.delete('/api/courses/:id', protect, authorize('mentor'), courseMock.deleteCourse);
  
  // Mock data endpoints
  app.get('/api/mock/data', (req, res) => {
    const mockDB = require('./mockDB');
    res.json({ success: true, data: mockDB });
  });
  
} else {
  // Use real MongoDB controllers
  app.use('/api/auth', require('./routes/auth'));
  app.use('/api/courses', require('./routes/courses'));
  app.use('/api/lessons', require('./routes/lessons'));
  app.use('/api/quizzes', require('./routes/quizzes'));
  app.use('/api/progress', require('./routes/progress'));
  app.use('/api/analytics', require('./routes/analytics'));
  app.use('/api/recommendations', require('./routes/recommendations'));
}

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Server is running',
    mode: useMockDB ? 'MOCK' : 'DATABASE',
    database: useMockDB ? 'In-Memory' : 'MongoDB'
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Server running on port ${PORT}`);
  console.log(`📍 Mode: ${useMockDB ? 'MOCK (Testing)' : 'DATABASE'}`);
  console.log(`🌐 API: http://localhost:${PORT}/api`);
  console.log(`\n✅ Ready to accept requests!\n`);
});
