const Course = require('../models/Course');
const Lesson = require('../models/Lesson');

exports.createCourse = async (req, res) => {
  try {
    const course = await Course.create({ ...req.body, mentor: req.user.id });
    res.status(201).json({ success: true, course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourses = async (req, res) => {
  try {
    const filter = req.user.role === 'mentor' ? { mentor: req.user.id } : { isPublished: true };
    const courses = await Course.find(filter).populate('mentor', 'name email');
    res.json({ success: true, courses });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourse = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id).populate('mentor', 'name email');
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    const lessons = await Lesson.find({ course: course._id }).sort('order');
    res.json({ success: true, course, lessons });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const course = await Course.findOneAndUpdate(
      { _id: req.params.id, mentor: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json({ success: true, course });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const course = await Course.findOneAndDelete({ _id: req.params.id, mentor: req.user.id });
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    res.json({ success: true, message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
