const mongoose = require('mongoose');

const lessonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  course: { type: mongoose.Schema.Types.ObjectId, ref: 'Course', required: true },
  moduleId: { type: mongoose.Schema.Types.ObjectId, required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Easy' },
  order: { type: Number, required: true },
  videoUrl: { type: String },
  videos: [{
    title: { type: String },
    url: { type: String },
    duration: { type: Number }, // in seconds
    order: { type: Number }
  }],
  duration: { type: Number }, // in minutes
  resources: [{ title: String, url: String }],
  assignment: {
    title: { type: String },
    description: { type: String },
    questions: [{ type: String }],
    dueDate: { type: Date }
  }
}, { timestamps: true });

module.exports = mongoose.model('Lesson', lessonSchema);
