const Quiz = require('../models/Quiz');
const Progress = require('../models/Progress');
const Lesson = require('../models/Lesson');
const User = require('../models/User');

// Helper function to check if all videos in a lesson are completed
const areAllVideosCompleted = async (userId, lessonId) => {
  const lesson = await Lesson.findById(lessonId);
  if (!lesson || !lesson.videos || lesson.videos.length === 0) {
    return true; // No videos means no requirement
  }

  const progress = await Progress.findOne({ user: userId, course: lesson.course });
  if (!progress) {
    return false; // No progress tracked
  }

  // Check if all videos are marked as completed
  const totalVideos = lesson.videos.length;
  const completedVideos = progress.videoProgress.filter(
    vp => vp.lesson.toString() === lessonId.toString() && vp.completed === true
  ).length;

  return completedVideos === totalVideos;
};

exports.createQuiz = async (req, res) => {
  try {
    const lesson = await Lesson.findById(req.body.lesson).populate('course');
    if (lesson.course.mentor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    const quiz = await Quiz.create(req.body);
    res.status(201).json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findOne({ lesson: req.params.lessonId });
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if all videos are completed before allowing quiz access (for students)
    if (req.user.role === 'student') {
      const allVideosCompleted = await areAllVideosCompleted(req.user.id, req.params.lessonId);
      if (!allVideosCompleted) {
        return res.status(403).json({ 
          success: false,
          message: 'You must watch all videos in this lesson before accessing the quiz',
          videosCompleted: false
        });
      }
    }

    // Hide correct answers for students
    const quizData = quiz.toObject();
    if (req.user.role === 'student') {
      quizData.questions = quizData.questions.map(q => ({
        question: q.question,
        options: q.options,
        _id: q._id
      }));
    }
    res.json({ success: true, quiz: quizData });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { lessonId, answers } = req.body;
    const quiz = await Quiz.findOne({ lesson: lessonId });
    const lesson = await Lesson.findById(lessonId);
    
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }

    // Check if all videos are completed before allowing quiz submission
    const allVideosCompleted = await areAllVideosCompleted(req.user.id, lessonId);
    if (!allVideosCompleted) {
      return res.status(403).json({ 
        success: false,
        message: 'You must watch all videos in this lesson before taking the quiz',
        videosCompleted: false
      });
    }

    let correctCount = 0;
    quiz.questions.forEach((q, idx) => {
      if (answers[idx] === q.correctAnswer) correctCount++;
    });

    const score = (correctCount / quiz.questions.length) * 100;

    let progress = await Progress.findOne({ user: req.user.id, course: lesson.course });
    if (!progress) {
      progress = await Progress.create({ user: req.user.id, course: lesson.course });
    }

    progress.quizScores.push({
      lesson: lessonId,
      quiz: quiz._id,
      score,
      totalQuestions: quiz.questions.length
    });

    if (!progress.lessonsCompleted.includes(lessonId)) {
      progress.lessonsCompleted.push(lessonId);
    }

    // Adaptive difficulty adjustment
    if (score > 80) {
      progress.currentDifficulty = progress.currentDifficulty === 'Easy' ? 'Medium' : 'Hard';
    } else if (score < 50) {
      progress.currentDifficulty = progress.currentDifficulty === 'Hard' ? 'Medium' : 'Easy';
    }

    await progress.save();

    // Update user points and badges
    const user = await User.findById(req.user.id);
    user.points += Math.floor(score);
    if (score === 100 && !user.badges.includes('Perfect Score')) {
      user.badges.push('Perfect Score');
    }
    await user.save();

    res.json({ success: true, score, correctCount, total: quiz.questions.length });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateQuiz = async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id).populate({ path: 'lesson', populate: 'course' });
    if (!quiz) {
      return res.status(404).json({ message: 'Quiz not found' });
    }
    if (quiz.lesson.course.mentor.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized' });
    }
    Object.assign(quiz, req.body);
    await quiz.save();
    res.json({ success: true, quiz });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
