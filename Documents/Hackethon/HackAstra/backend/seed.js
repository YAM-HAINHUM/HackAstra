require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Quiz = require('./models/Quiz');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URI);
  console.log('MongoDB Connected');
};

const seedData = async () => {
  try {
    await connectDB();

    // Clear existing data
    await User.deleteMany();
    await Course.deleteMany();
    await Lesson.deleteMany();
    await Quiz.deleteMany();

    // Create users
    const mentor = await User.create({
      name: 'John Mentor',
      email: 'mentor@example.com',
      password: 'password123',
      role: 'mentor'
    });

    const student = await User.create({
      name: 'Jane Student',
      email: 'student@example.com',
      password: 'password123',
      role: 'student',
      points: 150,
      badges: ['Early Bird'],
      streak: 5
    });

    // Create course
    const course = await Course.create({
      title: 'JavaScript Fundamentals',
      description: 'Learn JavaScript from basics to advanced concepts',
      mentor: mentor._id,
      category: 'Programming',
      thumbnail: 'https://via.placeholder.com/300x200',
      modules: [
        { title: 'Introduction', description: 'Getting started with JavaScript', order: 1 },
        { title: 'Variables & Data Types', description: 'Understanding data in JS', order: 2 },
        { title: 'Functions', description: 'Master JavaScript functions', order: 3 }
      ],
      isPublished: true
    });

    // Create lessons
    const lesson1 = await Lesson.create({
      title: 'What is JavaScript?',
      content: 'JavaScript is a programming language that enables interactive web pages...',
      course: course._id,
      moduleId: course.modules[0]._id,
      difficulty: 'Easy',
      order: 1,
      duration: 15
    });

    const lesson2 = await Lesson.create({
      title: 'Variables in JavaScript',
      content: 'Variables are containers for storing data values. In JavaScript, we use let, const, and var...',
      course: course._id,
      moduleId: course.modules[1]._id,
      difficulty: 'Easy',
      order: 2,
      duration: 20
    });

    const lesson3 = await Lesson.create({
      title: 'Arrow Functions',
      content: 'Arrow functions provide a concise syntax for writing function expressions...',
      course: course._id,
      moduleId: course.modules[2]._id,
      difficulty: 'Medium',
      order: 3,
      duration: 25
    });

    // Create quizzes
    await Quiz.create({
      lesson: lesson1._id,
      questions: [
        {
          question: 'What is JavaScript primarily used for?',
          options: ['Styling web pages', 'Making web pages interactive', 'Database management', 'Server configuration'],
          correctAnswer: 1,
          explanation: 'JavaScript is primarily used to make web pages interactive'
        },
        {
          question: 'Is JavaScript the same as Java?',
          options: ['Yes', 'No', 'Sometimes', 'Only on servers'],
          correctAnswer: 1,
          explanation: 'JavaScript and Java are completely different languages'
        }
      ],
      passingScore: 50,
      timeLimit: 10
    });

    await Quiz.create({
      lesson: lesson2._id,
      questions: [
        {
          question: 'Which keyword is used to declare a constant in JavaScript?',
          options: ['var', 'let', 'const', 'constant'],
          correctAnswer: 2,
          explanation: 'const is used to declare constants'
        },
        {
          question: 'Can you reassign a const variable?',
          options: ['Yes', 'No', 'Only once', 'Only in functions'],
          correctAnswer: 1,
          explanation: 'const variables cannot be reassigned'
        }
      ],
      passingScore: 50,
      timeLimit: 10
    });

    console.log('Sample data seeded successfully!');
    console.log('\nLogin credentials:');
    console.log('Mentor - Email: mentor@example.com, Password: password123');
    console.log('Student - Email: student@example.com, Password: password123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
