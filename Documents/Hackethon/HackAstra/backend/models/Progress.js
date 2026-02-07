const mongoose = require('mongoose');

const progressSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  lessonsCompleted: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' }],
  quizScores: [{
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    quiz: { type: mongoose.Schema.Types.ObjectId, ref: 'Quiz' },
    score: { type: Number },
    totalQuestions: { type: Number },
    attemptedAt: { type: Date, default: Date.now }
  }],
  timeSpent: [{
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    duration: { type: Number } // in seconds
  }],
  videoProgress: [{
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    videoIndex: { type: Number },
    watchedDuration: { type: Number }, // in seconds
    completed: { type: Boolean, default: false }
  }],
  assignmentSubmissions: [{
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    answers: [{ type: String }],
    submittedAt: { type: Date, default: Date.now },
    feedback: { type: String }
  }],
  currentDifficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
  completionPercentage: { type: Number, default: 0 },
  totalLessons: { type: Number },
  lastAccessed: { type: Date, default: Date.now }
}, { timestamps: true });

progressSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Progress', progressSchema);
