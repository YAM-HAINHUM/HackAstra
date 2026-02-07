/**
 * Example seed file for creating lessons with videos and quizzes
 * Run: node backend/seedVideoLessons.js
 */

const mongoose = require('mongoose');
const Course = require('./models/Course');
const Lesson = require('./models/Lesson');
const Quiz = require('./models/Quiz');
const User = require('./models/User');
require('dotenv').config();

const createVideoLessonsWithQuizzes = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/learning-platform');
    console.log('Connected to MongoDB');

    // Find or create a mentor user
    let mentor = await User.findOne({ role: 'mentor' });
    if (!mentor) {
      mentor = await User.create({
        name: 'John Mentor',
        email: 'mentor@example.com',
        password: 'password123',
        role: 'mentor',
        points: 0,
        badges: []
      });
      console.log('Created mentor user');
    }

    // Create a course
    const course = await Course.create({
      title: 'JavaScript Fundamentals',
      description: 'Learn the fundamentals of JavaScript programming',
      mentor: mentor._id,
      category: 'Programming',
      thumbnail: 'https://picsum.photos/400/300',
      modules: [
        { title: 'Introduction to JavaScript', description: 'Getting started with JavaScript', order: 1 },
        { title: 'Advanced Concepts', description: 'Deep dive into JavaScript', order: 2 }
      ],
      isPublished: true
    });
    console.log('Created course:', course.title);

    // Lesson 1: Introduction to JavaScript (4 videos)
    const lesson1 = await Lesson.create({
      title: 'Introduction to JavaScript',
      content: 'Learn the basics of JavaScript programming, including variables, data types, and basic syntax.',
      course: course._id,
      moduleId: course.modules[0]._id,
      difficulty: 'Easy',
      order: 1,
      videos: [
        {
          title: 'What is JavaScript?',
          url: 'https://www.youtube.com/embed/W6NZfCO5SIk', // Example video
          duration: 480, // 8 minutes
          order: 1
        },
        {
          title: 'Setting up Your Development Environment',
          url: 'https://www.youtube.com/embed/kUMe1FH4CHE', // Example video
          duration: 600, // 10 minutes
          order: 2
        },
        {
          title: 'Variables and Data Types',
          url: 'https://www.youtube.com/embed/edlFjlzxkSI', // Example video
          duration: 720, // 12 minutes
          order: 3
        },
        {
          title: 'Your First JavaScript Program',
          url: 'https://www.youtube.com/embed/PkZNo7MFNFg', // Example video
          duration: 540, // 9 minutes
          order: 4
        }
      ],
      duration: 39, // Total 39 minutes
      resources: [
        { title: 'JavaScript Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
        { title: 'JavaScript Cheat Sheet', url: 'https://htmlcheatsheet.com/js/' }
      ]
    });
    console.log('Created lesson 1:', lesson1.title);

    // Quiz for Lesson 1 (15 questions)
    const quiz1 = await Quiz.create({
      lesson: lesson1._id,
      questions: [
        {
          question: 'What is JavaScript primarily used for?',
          options: [
            'Making web pages interactive',
            'Styling web pages',
            'Database management',
            'Network routing'
          ],
          correctAnswer: 0,
          explanation: 'JavaScript is primarily used to make web pages interactive and dynamic.'
        },
        {
          question: 'Which keyword is used to declare a variable in JavaScript?',
          options: ['var', 'int', 'string', 'define'],
          correctAnswer: 0,
          explanation: 'The "var" keyword (along with "let" and "const") is used to declare variables in JavaScript.'
        },
        {
          question: 'What is the result of: typeof "Hello"?',
          options: ['string', 'text', 'char', 'object'],
          correctAnswer: 0,
          explanation: 'The typeof operator returns "string" for string values.'
        },
        {
          question: 'Which symbol is used for single-line comments in JavaScript?',
          options: ['//', '/*', '#', '--'],
          correctAnswer: 0,
          explanation: 'Double slashes (//) are used for single-line comments in JavaScript.'
        },
        {
          question: 'What does NaN stand for?',
          options: ['Not a Number', 'Null and None', 'No Assigned Name', 'New Array Number'],
          correctAnswer: 0,
          explanation: 'NaN stands for "Not a Number" and represents an invalid number.'
        },
        {
          question: 'Which of the following is a primitive data type in JavaScript?',
          options: ['Number', 'Array', 'Object', 'Function'],
          correctAnswer: 0,
          explanation: 'Number is a primitive data type. Array, Object, and Function are reference types.'
        },
        {
          question: 'What is the correct way to declare a constant in JavaScript?',
          options: ['const PI = 3.14', 'constant PI = 3.14', 'final PI = 3.14', 'static PI = 3.14'],
          correctAnswer: 0,
          explanation: 'The "const" keyword is used to declare constants in JavaScript.'
        },
        {
          question: 'What will console.log(2 + "2") output?',
          options: ['"22"', '4', '22', 'Error'],
          correctAnswer: 0,
          explanation: 'When adding a number and a string, JavaScript converts the number to a string and concatenates them.'
        },
        {
          question: 'Which operator is used for strict equality comparison?',
          options: ['===', '==', '=', '!='],
          correctAnswer: 0,
          explanation: 'The === operator checks for strict equality (value and type).'
        },
        {
          question: 'What is the output of: Boolean(0)?',
          options: ['false', 'true', '0', 'undefined'],
          correctAnswer: 0,
          explanation: 'In JavaScript, 0 is a falsy value, so Boolean(0) returns false.'
        },
        {
          question: 'Which method is used to convert a string to uppercase?',
          options: ['toUpperCase()', 'upper()', 'uppercase()', 'capitalize()'],
          correctAnswer: 0,
          explanation: 'The toUpperCase() method converts a string to uppercase letters.'
        },
        {
          question: 'What is the correct syntax to print something in the console?',
          options: ['console.log()', 'print()', 'echo()', 'write()'],
          correctAnswer: 0,
          explanation: 'console.log() is used to print output to the browser console.'
        },
        {
          question: 'Which keyword is used to create a function in JavaScript?',
          options: ['function', 'func', 'def', 'method'],
          correctAnswer: 0,
          explanation: 'The "function" keyword is used to declare functions in JavaScript.'
        },
        {
          question: 'What is the correct file extension for JavaScript files?',
          options: ['.js', '.java', '.javascript', '.jsx'],
          correctAnswer: 0,
          explanation: 'JavaScript files use the .js extension (.jsx is used for React components).'
        },
        {
          question: 'What does DOM stand for?',
          options: [
            'Document Object Model',
            'Data Object Model',
            'Document Oriented Model',
            'Digital Object Management'
          ],
          correctAnswer: 0,
          explanation: 'DOM stands for Document Object Model, which represents the HTML document as a tree structure.'
        }
      ],
      passingScore: 60,
      timeLimit: 30
    });
    console.log('Created quiz 1 with 15 questions');

    // Lesson 2: Functions and Control Flow (5 videos)
    const lesson2 = await Lesson.create({
      title: 'Functions and Control Flow',
      content: 'Learn about functions, conditional statements, and loops in JavaScript.',
      course: course._id,
      moduleId: course.modules[0]._id,
      difficulty: 'Easy',
      order: 2,
      videos: [
        {
          title: 'Introduction to Functions',
          url: 'https://www.youtube.com/embed/N8ap4k_1QEQ', // Example video
          duration: 660, // 11 minutes
          order: 1
        },
        {
          title: 'If Statements and Conditionals',
          url: 'https://www.youtube.com/embed/IsG4Xd6LlsM', // Example video
          duration: 540, // 9 minutes
          order: 2
        },
        {
          title: 'Switch Statements',
          url: 'https://www.youtube.com/embed/7rc8aDtVFvE', // Example video
          duration: 480, // 8 minutes
          order: 3
        },
        {
          title: 'Loops: For and While',
          url: 'https://www.youtube.com/embed/s9wW2PpJsmQ', // Example video
          duration: 720, // 12 minutes
          order: 4
        },
        {
          title: 'Break and Continue Statements',
          url: 'https://www.youtube.com/embed/QSuTH0C_3_Y', // Example video
          duration: 420, // 7 minutes
          order: 5
        }
      ],
      duration: 47, // Total 47 minutes
      resources: [
        { title: 'Functions Guide', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions' }
      ]
    });
    console.log('Created lesson 2:', lesson2.title);

    // Quiz for Lesson 2 (15 questions)
    const quiz2 = await Quiz.create({
      lesson: lesson2._id,
      questions: [
        {
          question: 'What is a function in JavaScript?',
          options: [
            'A reusable block of code',
            'A variable',
            'A data type',
            'A loop'
          ],
          correctAnswer: 0,
          explanation: 'A function is a reusable block of code designed to perform a specific task.'
        },
        {
          question: 'How do you call a function named "myFunction"?',
          options: ['myFunction()', 'call myFunction', 'run myFunction()', 'execute myFunction'],
          correctAnswer: 0,
          explanation: 'Functions are called using their name followed by parentheses.'
        },
        {
          question: 'What keyword is used to return a value from a function?',
          options: ['return', 'output', 'give', 'result'],
          correctAnswer: 0,
          explanation: 'The "return" keyword is used to return a value from a function.'
        },
        {
          question: 'What is the purpose of function parameters?',
          options: [
            'To pass values into the function',
            'To store function results',
            'To declare variables',
            'To create loops'
          ],
          correctAnswer: 0,
          explanation: 'Parameters allow you to pass values into a function for processing.'
        },
        {
          question: 'Which statement is used for conditional execution?',
          options: ['if', 'for', 'while', 'do'],
          correctAnswer: 0,
          explanation: 'The "if" statement is used for conditional execution based on a condition.'
        },
        {
          question: 'What does the "else" clause do?',
          options: [
            'Executes when the if condition is false',
            'Repeats the if statement',
            'Exits the function',
            'Declares a variable'
          ],
          correctAnswer: 0,
          explanation: 'The "else" clause executes when the if condition evaluates to false.'
        },
        {
          question: 'Which loop is best when you know the exact number of iterations?',
          options: ['for loop', 'while loop', 'do-while loop', 'forEach loop'],
          correctAnswer: 0,
          explanation: 'A for loop is ideal when you know the exact number of iterations needed.'
        },
        {
          question: 'What does the "break" statement do in a loop?',
          options: [
            'Exits the loop immediately',
            'Skips the current iteration',
            'Restarts the loop',
            'Pauses the loop'
          ],
          correctAnswer: 0,
          explanation: 'The "break" statement immediately exits the loop.'
        },
        {
          question: 'What does the "continue" statement do?',
          options: [
            'Skips to the next iteration',
            'Exits the loop',
            'Restarts from beginning',
            'Pauses execution'
          ],
          correctAnswer: 0,
          explanation: 'The "continue" statement skips the rest of the current iteration and moves to the next one.'
        },
        {
          question: 'Which loop checks the condition after executing the code block?',
          options: ['do-while', 'while', 'for', 'forEach'],
          correctAnswer: 0,
          explanation: 'A do-while loop executes the code block once before checking the condition.'
        },
        {
          question: 'What is the syntax for a switch statement case?',
          options: ['case value:', 'when value:', 'if value:', 'check value:'],
          correctAnswer: 0,
          explanation: 'Switch cases use the syntax "case value:" followed by code and break.'
        },
        {
          question: 'What is the purpose of the default case in switch?',
          options: [
            'Executes when no case matches',
            'The first case to check',
            'Required in all switches',
            'Restarts the switch'
          ],
          correctAnswer: 0,
          explanation: 'The default case executes when none of the other cases match.'
        },
        {
          question: 'Can a function return multiple values directly?',
          options: [
            'No, but can return an array or object',
            'Yes, separated by commas',
            'Yes, using multiple returns',
            'Only in strict mode'
          ],
          correctAnswer: 0,
          explanation: 'JavaScript functions can only return one value, but it can be an array or object containing multiple values.'
        },
        {
          question: 'What is a function expression?',
          options: [
            'A function assigned to a variable',
            'A function with parameters',
            'A function that returns a value',
            'A built-in function'
          ],
          correctAnswer: 0,
          explanation: 'A function expression is when a function is assigned to a variable.'
        },
        {
          question: 'What are arrow functions?',
          options: [
            'A shorter syntax for writing functions',
            'Functions with parameters',
            'Async functions',
            'Generator functions'
          ],
          correctAnswer: 0,
          explanation: 'Arrow functions provide a shorter syntax for writing function expressions.'
        }
      ],
      passingScore: 60,
      timeLimit: 30
    });
    console.log('Created quiz 2 with 15 questions');

    console.log('\n✅ Successfully created course with video lessons and quizzes!');
    console.log(`Course ID: ${course._id}`);
    console.log(`Lesson 1 ID: ${lesson1._id} (4 videos)`);
    console.log(`Lesson 2 ID: ${lesson2._id} (5 videos)`);
    console.log('Each quiz has 15 questions');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

createVideoLessonsWithQuizzes();
