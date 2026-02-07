// Mock Database - In-Memory Storage for Testing
const mockDB = {
  users: [
    {
      _id: '507f1f77bcf86cd799439011',
      name: 'John Mentor',
      email: 'mentor@example.com',
      password: '$2a$10$xQZ9Z9Z9Z9Z9Z9Z9Z9Z9Z9', // hashed: password123
      role: 'mentor',
      points: 0,
      badges: [],
      streak: 0,
      lastActive: new Date(),
      createdAt: new Date()
    },
    {
      _id: '507f1f77bcf86cd799439012',
      name: 'Jane Student',
      email: 'student@example.com',
      password: '$2a$10$xQZ9Z9Z9Z9Z9Z9Z9Z9Z9Z9', // hashed: password123
      role: 'student',
      points: 150,
      badges: ['Early Bird', 'Perfect Score'],
      streak: 5,
      lastActive: new Date(),
      createdAt: new Date()
    },
    {
      _id: '507f1f77bcf86cd799439013',
      name: 'Alice Student',
      email: 'alice@example.com',
      password: '$2a$10$xQZ9Z9Z9Z9Z9Z9Z9Z9Z9Z9',
      role: 'student',
      points: 280,
      badges: ['Perfect Score', 'Fast Learner'],
      streak: 10,
      lastActive: new Date(),
      createdAt: new Date()
    }
  ],

  courses: [
    {
      _id: '607f1f77bcf86cd799439021',
      title: 'JavaScript Fundamentals',
      description: 'Learn JavaScript from basics to advanced concepts',
      mentor: '507f1f77bcf86cd799439011',
      category: 'Programming',
      thumbnail: 'https://via.placeholder.com/300x200',
      modules: [
        { _id: 'm1', title: 'Introduction', description: 'Getting started', order: 1 },
        { _id: 'm2', title: 'Variables & Data Types', description: 'Understanding data', order: 2 },
        { _id: 'm3', title: 'Functions', description: 'Master functions', order: 3 }
      ],
      isPublished: true,
      createdAt: new Date()
    },
    {
      _id: '607f1f77bcf86cd799439022',
      title: 'React Mastery',
      description: 'Build modern web applications with React',
      mentor: '507f1f77bcf86cd799439011',
      category: 'Web Development',
      thumbnail: 'https://via.placeholder.com/300x200',
      modules: [
        { _id: 'm4', title: 'React Basics', description: 'Components and JSX', order: 1 },
        { _id: 'm5', title: 'State Management', description: 'Hooks and Context', order: 2 }
      ],
      isPublished: true,
      createdAt: new Date()
    }
  ],

  lessons: [
    {
      _id: '707f1f77bcf86cd799439031',
      title: 'What is JavaScript?',
      content: 'JavaScript is a programming language that enables interactive web pages. It is versatile and runs in browsers.',
      course: '607f1f77bcf86cd799439021',
      moduleId: 'm1',
      difficulty: 'Easy',
      order: 1,
      duration: 15,
      videoUrl: 'https://example.com/video1',
      resources: []
    },
    {
      _id: '707f1f77bcf86cd799439032',
      title: 'Variables in JavaScript',
      content: 'Variables store data values. Use let, const, and var to declare variables in JavaScript.',
      course: '607f1f77bcf86cd799439021',
      moduleId: 'm2',
      difficulty: 'Easy',
      order: 2,
      duration: 20,
      videoUrl: 'https://example.com/video2',
      resources: []
    },
    {
      _id: '707f1f77bcf86cd799439033',
      title: 'Arrow Functions',
      content: 'Arrow functions provide concise syntax for writing functions. They are commonly used in modern JavaScript.',
      course: '607f1f77bcf86cd799439021',
      moduleId: 'm3',
      difficulty: 'Medium',
      order: 3,
      duration: 25,
      videoUrl: 'https://example.com/video3',
      resources: []
    }
  ],

  quizzes: [
    {
      _id: '807f1f77bcf86cd799439041',
      lesson: '707f1f77bcf86cd799439031',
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
    },
    {
      _id: '807f1f77bcf86cd799439042',
      lesson: '707f1f77bcf86cd799439032',
      questions: [
        {
          question: 'Which keyword declares a constant?',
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
    }
  ],

  progress: [
    {
      _id: '907f1f77bcf86cd799439051',
      user: '507f1f77bcf86cd799439012',
      course: '607f1f77bcf86cd799439021',
      lessonsCompleted: ['707f1f77bcf86cd799439031'],
      quizScores: [
        {
          lesson: '707f1f77bcf86cd799439031',
          quiz: '807f1f77bcf86cd799439041',
          score: 100,
          totalQuestions: 2,
          attemptedAt: new Date()
        }
      ],
      timeSpent: [
        { lesson: '707f1f77bcf86cd799439031', duration: 900 }
      ],
      currentDifficulty: 'Medium',
      completionPercentage: 33.33,
      lastAccessed: new Date()
    }
  ],

  recommendations: [
    {
      _id: 'a07f1f77bcf86cd799439061',
      user: '507f1f77bcf86cd799439012',
      course: '607f1f77bcf86cd799439021',
      recommendedLessons: [
        {
          lesson: '707f1f77bcf86cd799439032',
          reason: 'Matches your current difficulty level: Medium',
          priority: 3
        },
        {
          lesson: '707f1f77bcf86cd799439033',
          reason: 'Next in sequence',
          priority: 2
        }
      ],
      studyPlan: [
        {
          lesson: '707f1f77bcf86cd799439032',
          scheduledDate: new Date(Date.now() + 86400000),
          estimatedDuration: 20
        }
      ],
      weakTopics: [],
      generatedAt: new Date()
    }
  ]
};

module.exports = mockDB;
