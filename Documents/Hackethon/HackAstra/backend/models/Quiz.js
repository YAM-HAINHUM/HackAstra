const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  lesson: { type: mongoose.Schema.Types.ObjectId, ref: 'Lesson', required: true },
  questions: [{
    question: { type: String, required: true },
    options: [{ type: String, required: true }],
    correctAnswer: { type: Number, required: true }, // index of correct option
    explanation: { type: String }
  }],
  passingScore: { type: Number, default: 50 },
  timeLimit: { type: Number } // in minutes
}, { timestamps: true });

module.exports = mongoose.model('Quiz', quizSchema);
