const express = require('express');
const { 
  createCourse, 
  getCourses, 
  getCourse, 
  updateCourse, 
  deleteCourse 
} = require('../controllers/courseController');
const { protect, authorize } = require('../middleware/auth');

const router = express.Router();

router.route('/')
  .get(protect, getCourses)
  .post(protect, authorize('mentor'), createCourse);

router.route('/:id')
  .get(protect, getCourse)
  .put(protect, authorize('mentor'), updateCourse)
  .delete(protect, authorize('mentor'), deleteCourse);

module.exports = router;
