const fs = require('fs');
const path = require('path');
const mockDB = require('./mockDB');

// Create CSV directory
const csvDir = path.join(__dirname, 'csv_exports');
if (!fs.existsSync(csvDir)) {
  fs.mkdirSync(csvDir);
}

// Helper function to convert JSON to CSV
function jsonToCSV(data, headers) {
  const csvRows = [];
  csvRows.push(headers.join(','));
  
  data.forEach(item => {
    const values = headers.map(header => {
      const value = getNestedValue(item, header);
      if (Array.isArray(value) || typeof value === 'object') {
        return `"${JSON.stringify(value).replace(/"/g, '""')}"`;
      }
      return `"${String(value).replace(/"/g, '""')}"`;
    });
    csvRows.push(values.join(','));
  });
  
  return csvRows.join('\n');
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => current?.[key], obj) || '';
}

// Export Users
const usersCSV = jsonToCSV(mockDB.users, [
  '_id', 'name', 'email', 'role', 'points', 'badges', 'streak', 'lastActive', 'createdAt'
]);
fs.writeFileSync(path.join(csvDir, 'users.csv'), usersCSV);
console.log('✅ users.csv created');

// Export Courses
const coursesCSV = jsonToCSV(mockDB.courses, [
  '_id', 'title', 'description', 'mentor', 'category', 'thumbnail', 'modules', 'isPublished', 'createdAt'
]);
fs.writeFileSync(path.join(csvDir, 'courses.csv'), coursesCSV);
console.log('✅ courses.csv created');

// Export Lessons
const lessonsCSV = jsonToCSV(mockDB.lessons, [
  '_id', 'title', 'content', 'course', 'moduleId', 'difficulty', 'order', 'duration', 'videoUrl', 'resources'
]);
fs.writeFileSync(path.join(csvDir, 'lessons.csv'), lessonsCSV);
console.log('✅ lessons.csv created');

// Export Quizzes
const quizzesCSV = jsonToCSV(mockDB.quizzes, [
  '_id', 'lesson', 'questions', 'passingScore', 'timeLimit'
]);
fs.writeFileSync(path.join(csvDir, 'quizzes.csv'), quizzesCSV);
console.log('✅ quizzes.csv created');

// Export Progress
const progressCSV = jsonToCSV(mockDB.progress, [
  '_id', 'user', 'course', 'lessonsCompleted', 'quizScores', 'timeSpent', 'currentDifficulty', 'completionPercentage', 'lastAccessed'
]);
fs.writeFileSync(path.join(csvDir, 'progress.csv'), progressCSV);
console.log('✅ progress.csv created');

// Export Recommendations
const recommendationsCSV = jsonToCSV(mockDB.recommendations, [
  '_id', 'user', 'course', 'recommendedLessons', 'studyPlan', 'weakTopics', 'generatedAt'
]);
fs.writeFileSync(path.join(csvDir, 'recommendations.csv'), recommendationsCSV);
console.log('✅ recommendations.csv created');

// Create summary file
const summary = `
DATABASE EXPORT SUMMARY
=======================

Export Date: ${new Date().toISOString()}
Database: HackAstra (Mock Data)

Collections Exported:
---------------------
1. users.csv           - ${mockDB.users.length} records
2. courses.csv         - ${mockDB.courses.length} records
3. lessons.csv         - ${mockDB.lessons.length} records
4. quizzes.csv         - ${mockDB.quizzes.length} records
5. progress.csv        - ${mockDB.progress.length} records
6. recommendations.csv - ${mockDB.recommendations.length} records

Total Records: ${mockDB.users.length + mockDB.courses.length + mockDB.lessons.length + mockDB.quizzes.length + mockDB.progress.length + mockDB.recommendations.length}

Trial Login Credentials:
------------------------
Mentor Account:
  Email: mentor@example.com
  Password: password123
  ID: 507f1f77bcf86cd799439011

Student Account 1:
  Email: student@example.com
  Password: password123
  ID: 507f1f77bcf86cd799439012

Student Account 2:
  Email: alice@example.com
  Password: password123
  ID: 507f1f77bcf86cd799439013

Available Courses:
------------------
1. JavaScript Fundamentals (ID: 607f1f77bcf86cd799439021)
   - 3 Lessons
   - 2 Quizzes
   
2. React Mastery (ID: 607f1f77bcf86cd799439022)
   - Coming soon

CSV files location: ${csvDir}
`;

fs.writeFileSync(path.join(csvDir, 'EXPORT_SUMMARY.txt'), summary);
console.log('✅ EXPORT_SUMMARY.txt created');

console.log('\n📊 All CSV files exported successfully!');
console.log(`📁 Location: ${csvDir}`);
