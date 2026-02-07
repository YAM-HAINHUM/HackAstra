const mockDB = require('../mockDB');

exports.getCourses = async (req, res) => {
  try {
    const filter = req.user.role === 'mentor' 
      ? mockDB.courses.filter(c => c.mentor === req.user.id)
      : mockDB.courses.filter(c => c.isPublished);
    
    const coursesWithMentor = filter.map(course => ({
      ...course,
      mentor: mockDB.users.find(u => u._id === course.mentor)
    }));
    
    res.json({ success: true, courses: coursesWithMentor });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourse = async (req, res) => {
  try {
    const course = mockDB.courses.find(c => c._id === req.params.id);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }
    
    const lessons = mockDB.lessons.filter(l => l.course === course._id).sort((a, b) => a.order - b.order);
    const mentor = mockDB.users.find(u => u._id === course.mentor);
    
    res.json({ success: true, course: { ...course, mentor }, lessons });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createCourse = async (req, res) => {
  try {
    const newCourse = {
      _id: Date.now().toString(),
      ...req.body,
      mentor: req.user.id,
      createdAt: new Date()
    };
    mockDB.courses.push(newCourse);
    res.status(201).json({ success: true, course: newCourse });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateCourse = async (req, res) => {
  try {
    const index = mockDB.courses.findIndex(c => c._id === req.params.id && c.mentor === req.user.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Course not found' });
    }
    mockDB.courses[index] = { ...mockDB.courses[index], ...req.body };
    res.json({ success: true, course: mockDB.courses[index] });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteCourse = async (req, res) => {
  try {
    const index = mockDB.courses.findIndex(c => c._id === req.params.id && c.mentor === req.user.id);
    if (index === -1) {
      return res.status(404).json({ message: 'Course not found' });
    }
    mockDB.courses.splice(index, 1);
    res.json({ success: true, message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
