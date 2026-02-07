const express = require('express');
const { 
  getStudentAnalytics, 
  getMentorAnalytics, 
  getCourseAnalytics 
} = require('../controllers/analyticsController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/student', protect, authorize('student'), getStudentAnalytics);
router.get('/mentor', protect, authorize('mentor'), getMentorAnalytics);
router.get('/course/:courseId', protect, getCourseAnalytics);

module.exports = router;
