const Progress = require('../models/Progress');
const Course = require('../models/Course');
const User = require('../models/User');
const Lesson = require('../models/Lesson');

exports.getStudentAnalytics = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user.id })
      .populate('course', 'title');

    const analytics = {
      totalCourses: progress.length,
      completedCourses: progress.filter(p => p.completionPercentage === 100).length,
      averageScore: 0,
      totalTimeSpent: 0,
      recentActivity: [],
      difficultyTrend: []
    };

    let totalScores = 0;
    let scoreCount = 0;

    progress.forEach(p => {
      p.quizScores.forEach(qs => {
        totalScores += qs.score;
        scoreCount++;
      });
      p.timeSpent.forEach(ts => {
        analytics.totalTimeSpent += ts.duration;
      });
      analytics.difficultyTrend.push({
        course: p.course.title,
        difficulty: p.currentDifficulty
      });
    });

    analytics.averageScore = scoreCount > 0 ? totalScores / scoreCount : 0;
    analytics.recentActivity = progress.slice(0, 5).map(p => ({
      course: p.course.title,
      lastAccessed: p.lastAccessed,
      completion: p.completionPercentage
    }));

    const user = await User.findById(req.user.id);
    analytics.points = user.points;
    analytics.badges = user.badges;
    analytics.streak = user.streak;

    res.json({ success: true, analytics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMentorAnalytics = async (req, res) => {
  try {
    const courses = await Course.find({ mentor: req.user.id });
    const courseIds = courses.map(c => c._id);

    const allProgress = await Progress.find({ course: { $in: courseIds } })
      .populate('user', 'name email')
      .populate('course', 'title');

    const analytics = {
      totalStudents: new Set(allProgress.map(p => p.user._id.toString())).size,
      totalCourses: courses.length,
      averageCompletion: 0,
      studentPerformance: [],
      weakTopics: {},
      leaderboard: []
    };

    let totalCompletion = 0;
    const studentScores = {};

    allProgress.forEach(p => {
      totalCompletion += p.completionPercentage;
      
      const userId = p.user._id.toString();
      if (!studentScores[userId]) {
        studentScores[userId] = { name: p.user.name, totalScore: 0, count: 0 };
      }
      
      p.quizScores.forEach(qs => {
        studentScores[userId].totalScore += qs.score;
        studentScores[userId].count++;
        
        if (qs.score < 50) {
          const lessonId = qs.lesson.toString();
          analytics.weakTopics[lessonId] = (analytics.weakTopics[lessonId] || 0) + 1;
        }
      });
    });

    analytics.averageCompletion = allProgress.length > 0 ? totalCompletion / allProgress.length : 0;

    analytics.leaderboard = Object.entries(studentScores)
      .map(([id, data]) => ({
        name: data.name,
        averageScore: data.count > 0 ? data.totalScore / data.count : 0
      }))
      .sort((a, b) => b.averageScore - a.averageScore)
      .slice(0, 10);

    res.json({ success: true, analytics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getCourseAnalytics = async (req, res) => {
  try {
    const course = await Course.findById(req.params.courseId);
    if (!course) {
      return res.status(404).json({ message: 'Course not found' });
    }

    const progress = await Progress.find({ course: req.params.courseId })
      .populate('user', 'name email');

    const lessons = await Lesson.find({ course: req.params.courseId });

    const analytics = {
      totalEnrolled: progress.length,
      averageCompletion: 0,
      lessonCompletionRates: {},
      quizPerformance: []
    };

    let totalCompletion = 0;
    progress.forEach(p => {
      totalCompletion += p.completionPercentage;
      
      p.lessonsCompleted.forEach(lessonId => {
        const id = lessonId.toString();
        analytics.lessonCompletionRates[id] = (analytics.lessonCompletionRates[id] || 0) + 1;
      });
    });

    analytics.averageCompletion = progress.length > 0 ? totalCompletion / progress.length : 0;

    res.json({ success: true, analytics });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
