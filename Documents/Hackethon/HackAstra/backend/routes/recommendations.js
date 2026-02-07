const express = require('express');
const {
  generateRecommendations,
  getRecommendations,
  getAllRecommendations
} = require('../controllers/recommendationController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.post('/:courseId/generate', protect, authorize('student'), generateRecommendations);
router.get('/:courseId', protect, authorize('student'), getRecommendations);
router.get('/', protect, authorize('student'), getAllRecommendations);

module.exports = router;
