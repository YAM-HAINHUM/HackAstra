const express = require('express');
const { 
  getProgress, 
  updateProgress, 
  getAllProgress,
  updateVideoProgress,
  submitAssignment,
  getVideoCompletionStatus
} = require('../controllers/progressController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.get('/all', protect, authorize('student'), getAllProgress);
router.get('/:courseId', protect, authorize('student'), getProgress);
router.get('/video-status/:lessonId', protect, authorize('student'), getVideoCompletionStatus);
router.post('/', protect, authorize('student'), updateProgress);
router.post('/video', protect, authorize('student'), updateVideoProgress);
router.post('/assignment', protect, authorize('student'), submitAssignment);

module.exports = router;
