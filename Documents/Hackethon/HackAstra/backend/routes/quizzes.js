const express = require('express');
const { 
  createQuiz, 
  getQuiz, 
  submitQuiz, 
  updateQuiz 
} = require('../controllers/quizController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, authorize('mentor'), createQuiz);
router.get('/lesson/:lessonId', protect, getQuiz);
router.post('/submit', protect, authorize('student'), submitQuiz);
router.put('/:id', protect, authorize('mentor'), updateQuiz);

module.exports = router;
