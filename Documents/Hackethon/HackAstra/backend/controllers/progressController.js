const Progress = require('../models/Progress');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

exports.getProgress = async (req, res) => {
  try {
    const progress = await Progress.findOne({ 
      user: req.user.id, 
      course: req.params.courseId 
    }).populate('lessonsCompleted');
    
    if (!progress) {
      return res.json({ success: true, progress: null });
    }

    const totalLessons = await Lesson.countDocuments({ course: req.params.courseId });
    progress.completionPercentage = (progress.lessonsCompleted.length / totalLessons) * 100;
    await progress.save();

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateProgress = async (req, res) => {
  try {
    const { courseId, lessonId, timeSpent } = req.body;
    
    let progress = await Progress.findOne({ user: req.user.id, course: courseId });
    if (!progress) {
      progress = await Progress.create({ user: req.user.id, course: courseId });
    }

    if (lessonId && !progress.lessonsCompleted.includes(lessonId)) {
      progress.lessonsCompleted.push(lessonId);
    }

    if (timeSpent) {
      const existingTime = progress.timeSpent.find(t => t.lesson.toString() === lessonId);
      if (existingTime) {
        existingTime.duration += timeSpent;
      } else {
        progress.timeSpent.push({ lesson: lessonId, duration: timeSpent });
      }
    }

    progress.lastAccessed = Date.now();
    await progress.save();

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAllProgress = async (req, res) => {
  try {
    const progress = await Progress.find({ user: req.user.id })
      .populate('course', 'title thumbnail')
      .sort('-lastAccessed');
    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Track video watch progress
exports.updateVideoProgress = async (req, res) => {
  try {
    const { courseId, lessonId, videoIndex, watchedDuration, completed } = req.body;
    
    let progress = await Progress.findOne({ user: req.user.id, course: courseId });
    if (!progress) {
      const totalLessons = await Lesson.countDocuments({ course: courseId });
      progress = await Progress.create({ 
        user: req.user.id, 
        course: courseId,
        totalLessons 
      });
    }

    const existingVideo = progress.videoProgress.find(
      v => v.lesson.toString() === lessonId && v.videoIndex === videoIndex
    );

    if (existingVideo) {
      existingVideo.watchedDuration = watchedDuration;
      existingVideo.completed = completed || false;
    } else {
      progress.videoProgress.push({
        lesson: lessonId,
        videoIndex,
        watchedDuration,
        completed: completed || false
      });
    }

    progress.lastAccessed = Date.now();
    await progress.save();

    res.json({ success: true, progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Submit assignment
exports.submitAssignment = async (req, res) => {
  try {
    const { courseId, lessonId, answers } = req.body;
    
    let progress = await Progress.findOne({ user: req.user.id, course: courseId });
    if (!progress) {
      const totalLessons = await Lesson.countDocuments({ course: courseId });
      progress = await Progress.create({ 
        user: req.user.id, 
        course: courseId,
        totalLessons 
      });
    }

    // Remove previous submission for same lesson if exists
    progress.assignmentSubmissions = progress.assignmentSubmissions.filter(
      sub => sub.lesson.toString() !== lessonId
    );

    progress.assignmentSubmissions.push({
      lesson: lessonId,
      answers,
      submittedAt: Date.now(),
      feedback: 'Submitted successfully. Awaiting mentor review.'
    });

    progress.lastAccessed = Date.now();
    await progress.save();

    res.json({ success: true, message: 'Assignment submitted successfully', progress });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get video completion status for a lesson
exports.getVideoCompletionStatus = async (req, res) => {
  try {
    const { lessonId } = req.params;
    const lesson = await Lesson.findById(lessonId);
    
    if (!lesson) {
      return res.status(404).json({ message: 'Lesson not found' });
    }

    const progress = await Progress.findOne({ user: req.user.id, course: lesson.course });
    
    if (!progress || !lesson.videos || lesson.videos.length === 0) {
      return res.json({ 
        success: true, 
        totalVideos: lesson.videos?.length || 0,
        completedVideos: 0,
        allCompleted: false,
        videoProgress: []
      });
    }

    const videoProgress = lesson.videos.map((video, index) => {
      const vp = progress.videoProgress.find(
        v => v.lesson.toString() === lessonId && v.videoIndex === index
      );
      return {
        videoIndex: index,
        title: video.title,
        completed: vp?.completed || false,
        watchedDuration: vp?.watchedDuration || 0,
        totalDuration: video.duration
      };
    });

    const completedCount = videoProgress.filter(v => v.completed).length;

    res.json({ 
      success: true,
      totalVideos: lesson.videos.length,
      completedVideos: completedCount,
      allCompleted: completedCount === lesson.videos.length,
      videoProgress
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
