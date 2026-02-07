const Recommendation = require('../models/Recommendation');
const Progress = require('../models/Progress');
const Lesson = require('../models/Lesson');

exports.generateRecommendations = async (req, res) => {
  try {
    const { courseId } = req.params;
    let progress = await Progress.findOne({ user: req.user.id, course: courseId });
    
    // Create initial progress if it doesn't exist
    if (!progress) {
      const allLessons = await Lesson.find({ course: courseId });
      progress = await Progress.create({
        user: req.user.id,
        course: courseId,
        lessonsCompleted: [],
        quizScores: [],
        timeSpent: [],
        currentDifficulty: 'Easy',
        completionPercentage: 0,
        totalLessons: allLessons.length
      });
    }

    const allLessons = await Lesson.find({ course: courseId }).sort('order');
    const completedIds = progress.lessonsCompleted.map(id => id.toString());
    const incompleteLessons = allLessons.filter(l => !completedIds.includes(l._id.toString()));

    const recommendedLessons = [];
    const weakTopics = [];

    // Recommend based on current difficulty
    incompleteLessons.forEach(lesson => {
      if (lesson.difficulty === progress.currentDifficulty) {
        recommendedLessons.push({
          lesson: lesson._id,
          reason: `Matches your current difficulty level: ${progress.currentDifficulty}`,
          priority: 3
        });
      } else if (lesson.difficulty === 'Easy') {
        recommendedLessons.push({
          lesson: lesson._id,
          reason: 'Foundation building',
          priority: 2
        });
      }
    });

    // Identify weak topics from low quiz scores
    progress.quizScores.forEach(qs => {
      if (qs.score < 60) {
        const lessonId = qs.lesson.toString();
        const lesson = allLessons.find(l => l._id.toString() === lessonId);
        if (lesson) {
          weakTopics.push(lesson.title);
          recommendedLessons.push({
            lesson: lesson._id,
            reason: 'Review needed - previous score below 60%',
            priority: 5
          });
        }
      }
    });

    // Generate study plan
    const studyPlan = [];
    const sortedRecommendations = recommendedLessons.sort((a, b) => b.priority - a.priority).slice(0, 5);
    
    sortedRecommendations.forEach((rec, idx) => {
      const lesson = allLessons.find(l => l._id.toString() === rec.lesson.toString());
      studyPlan.push({
        lesson: rec.lesson,
        scheduledDate: new Date(Date.now() + (idx + 1) * 24 * 60 * 60 * 1000),
        estimatedDuration: lesson?.duration || 30
      });
    });

    let recommendation = await Recommendation.findOne({ user: req.user.id, course: courseId });
    if (recommendation) {
      recommendation.recommendedLessons = recommendedLessons;
      recommendation.studyPlan = studyPlan;
      recommendation.weakTopics = [...new Set(weakTopics)];
      recommendation.generatedAt = Date.now();
    } else {
      recommendation = await Recommendation.create({
        user: req.user.id,
        course: courseId,
        recommendedLessons,
        studyPlan,
        weakTopics: [...new Set(weakTopics)]
      });
    }

    await recommendation.save();
    await recommendation.populate('recommendedLessons.lesson studyPlan.lesson');

    res.json({ success: true, recommendation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getRecommendations = async (req, res) => {
  try {
    const recommendation = await Recommendation.findOne({
      user: req.user.id,
      course: req.params.courseId
    }).populate('recommendedLessons.lesson studyPlan.lesson');

    res.json({ success: true, recommendation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllRecommendations = async (req, res) => {
  try {
    const recommendations = await Recommendation.find({
      user: req.user.id
    }).populate('course recommendedLessons.lesson studyPlan.lesson')
      .sort({ generatedAt: -1 });

    res.json({ success: true, recommendations });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
