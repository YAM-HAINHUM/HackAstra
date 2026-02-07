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

    console.log('Creating users...');

    // Create 5 mentors
    const mentors = [];
    for (let i = 1; i <= 5; i++) {
      const mentor = await User.create({
        name: `Mentor ${i}`,
        email: `mentor${i}@example.com`,
        password: 'password123',
        role: 'mentor'
      });
      mentors.push(mentor);
    }

    // Create 25 students
    const students = [];
    const firstNames = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Henry', 'Ivy', 'Jack', 'Kate', 'Leo', 'Mia', 'Noah', 'Olivia', 'Peter', 'Quinn', 'Rachel', 'Sam', 'Tina', 'Uma', 'Victor', 'Wendy'];
    
    for (let i = 1; i <= 25; i++) {
      const student = await User.create({
        name: `${firstNames[i-1]} Student`,
        email: `student${i}@example.com`,
        password: 'password123',
        role: 'student',
        points: Math.floor(Math.random() * 500),
        badges: i % 3 === 0 ? ['Perfect Score'] : i % 2 === 0 ? ['Early Bird'] : [],
        streak: Math.floor(Math.random() * 15)
      });
      students.push(student);
    }

    console.log('Creating courses...');

    // Create courses
    const course1 = await Course.create({
      title: 'JavaScript Fundamentals',
      description: 'Learn JavaScript from basics to advanced concepts',
      mentor: mentors[0]._id,
      category: 'Programming',
      thumbnail: 'https://via.placeholder.com/300x200',
      modules: [
        { title: 'Introduction', description: 'Getting started with JavaScript', order: 1 },
        { title: 'Variables & Data Types', description: 'Understanding data in JS', order: 2 },
        { title: 'Functions', description: 'Master JavaScript functions', order: 3 }
      ],
      isPublished: true
    });

    const course2 = await Course.create({
      title: 'React Mastery',
      description: 'Build modern web applications with React',
      mentor: mentors[1]._id,
      category: 'Web Development',
      thumbnail: 'https://via.placeholder.com/300x200',
      modules: [
        { title: 'React Basics', description: 'Components and JSX', order: 1 },
        { title: 'State Management', description: 'Hooks and Context', order: 2 }
      ],
      isPublished: true
    });

    const course3 = await Course.create({
      title: 'Python for Beginners',
      description: 'Start your programming journey with Python',
      mentor: mentors[2]._id,
      category: 'Programming',
      thumbnail: 'https://via.placeholder.com/300x200',
      modules: [
        { title: 'Python Basics', description: 'Syntax and fundamentals', order: 1 }
      ],
      isPublished: true
    });

    console.log('Creating lessons...');

    // Create lessons for JavaScript course
    const lesson1 = await Lesson.create({
      title: 'What is JavaScript?',
      content: 'JavaScript is a programming language that enables interactive web pages...',
      course: course1._id,
      moduleId: course1.modules[0]._id,
      difficulty: 'Easy',
      order: 1,
      duration: 15
    });

    const lesson2 = await Lesson.create({
      title: 'Variables in JavaScript',
      content: 'Variables are containers for storing data values. In JavaScript, we use let, const, and var...',
      course: course1._id,
      moduleId: course1.modules[1]._id,
      difficulty: 'Easy',
      order: 2,
      duration: 20
    });

    const lesson3 = await Lesson.create({
      title: 'Arrow Functions',
      content: 'Arrow functions provide a concise syntax for writing function expressions...',
      course: course1._id,
      moduleId: course1.modules[2]._id,
      difficulty: 'Medium',
      order: 3,
      duration: 25
    });

    console.log('Creating quizzes...');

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

    console.log('\n✅ Sample data seeded successfully!');
    console.log('\n📊 Database Summary:');
    console.log(`   - Mentors: 5`);
    console.log(`   - Students: 25`);
    console.log(`   - Courses: 3`);
    console.log(`   - Lessons: 3`);
    console.log(`   - Quizzes: 2`);
    console.log('\n🔑 Login Credentials:');
    console.log('\nMentors:');
    for (let i = 1; i <= 5; i++) {
      console.log(`   mentor${i}@example.com / password123`);
    }
    console.log('\nStudents (showing first 10):');
    for (let i = 1; i <= 10; i++) {
      console.log(`   student${i}@example.com / password123`);
    }
    console.log('   ... (student11 to student25 also available)');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
