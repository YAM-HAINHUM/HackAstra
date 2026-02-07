const express = require('express');
const { 
  createLesson, 
  getLessons, 
  getLesson, 
  updateLesson, 
  deleteLesson 
} = require('../controllers/lessonController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('mentor'), createLesson);
router.get('/course/:courseId', protect, getLessons);
router.route('/:id')
  .get(protect, getLesson)
  .put(protect, authorize('mentor'), updateLesson)
  .delete(protect, authorize('mentor'), deleteLesson);

module.exports = router;
