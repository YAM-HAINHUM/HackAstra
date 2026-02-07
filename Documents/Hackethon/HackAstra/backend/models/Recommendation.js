const mongoose = require('mongoose');

const recommendationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  recommendedLessons: [{
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    reason: { type: String },
    priority: { type: Number, default: 1 }
  }],
  studyPlan: [{
    lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson' },
    scheduledDate: { type: Date },
    estimatedDuration: { type: Number }
  }],
  weakTopics: [{ type: String }],
  generatedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model('Recommendation', recommendationSchema);
