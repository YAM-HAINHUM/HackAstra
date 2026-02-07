# Video Tracking & Quiz Access Control Guide

## Overview
This system ensures students must watch all videos in a lesson before they can access or submit quizzes.

## How It Works

### 1. Lesson Structure with Videos
Each lesson can contain multiple YouTube video modules:

```javascript
{
  title: "Introduction to JavaScript",
  content: "Learn the basics of JavaScript programming",
  course: courseId,
  moduleId: moduleId,
  videos: [
    {
      title: "Variables and Data Types",
      url: "https://www.youtube.com/embed/VIDEO_ID_1",
      duration: 600, // 10 minutes in seconds
      order: 1
    },
    {
      title: "Functions and Scope",
      url: "https://www.youtube.com/embed/VIDEO_ID_2",
      duration: 720, // 12 minutes in seconds
      order: 2
    },
    {
      title: "Arrays and Objects",
      url: "https://www.youtube.com/embed/VIDEO_ID_3",
      duration: 540, // 9 minutes in seconds
      order: 3
    },
    {
      title: "Control Flow",
      url: "https://www.youtube.com/embed/VIDEO_ID_4",
      duration: 660, // 11 minutes in seconds
      order: 4
    }
  ],
  // ... other fields
}
```

### 2. Quiz Structure
Each lesson should have a quiz with 15 questions:

```javascript
{
  lesson: lessonId,
  questions: [
    {
      question: "What is a variable in JavaScript?",
      options: [
        "A container for storing data values",
        "A function",
        "A loop",
        "A conditional statement"
      ],
      correctAnswer: 0,
      explanation: "Variables are containers for storing data values in JavaScript."
    },
    // ... 14 more questions (total 15)
  ],
  passingScore: 60,
  timeLimit: 30 // 30 minutes
}
```

## API Endpoints

### 1. Track Video Progress
**Endpoint:** `POST /api/progress/video`
**Auth:** Required (Student)

```javascript
// Request body
{
  "courseId": "course_id_here",
  "lessonId": "lesson_id_here",
  "videoIndex": 0, // Index of the video (0-based)
  "watchedDuration": 600, // Seconds watched
  "completed": true // Mark as completed when fully watched
}
```

**Frontend Implementation:**
```javascript
// Track when video ends or reaches 95% completion
videoPlayer.on('ended', async () => {
  await axios.post('/api/progress/video', {
    courseId: currentCourse._id,
    lessonId: currentLesson._id,
    videoIndex: currentVideoIndex,
    watchedDuration: videoDuration,
    completed: true
  });
});

// Track progress every 10 seconds
setInterval(async () => {
  const watchedTime = videoPlayer.getCurrentTime();
  await axios.post('/api/progress/video', {
    courseId: currentCourse._id,
    lessonId: currentLesson._id,
    videoIndex: currentVideoIndex,
    watchedDuration: watchedTime,
    completed: false
  });
}, 10000);
```

### 2. Get Video Completion Status
**Endpoint:** `GET /api/progress/video-status/:lessonId`
**Auth:** Required (Student)

```javascript
// Response
{
  "success": true,
  "totalVideos": 4,
  "completedVideos": 2,
  "allCompleted": false,
  "videoProgress": [
    {
      "videoIndex": 0,
      "title": "Variables and Data Types",
      "completed": true,
      "watchedDuration": 600,
      "totalDuration": 600
    },
    {
      "videoIndex": 1,
      "title": "Functions and Scope",
      "completed": true,
      "watchedDuration": 720,
      "totalDuration": 720
    },
    {
      "videoIndex": 2,
      "title": "Arrays and Objects",
      "completed": false,
      "watchedDuration": 120,
      "totalDuration": 540
    },
    {
      "videoIndex": 3,
      "title": "Control Flow",
      "completed": false,
      "watchedDuration": 0,
      "totalDuration": 660
    }
  ]
}
```

### 3. Get Quiz (Protected)
**Endpoint:** `GET /api/quizzes/lesson/:lessonId`
**Auth:** Required (Student)

**Success Response (all videos completed):**
```javascript
{
  "success": true,
  "quiz": {
    "_id": "quiz_id",
    "lesson": "lesson_id",
    "questions": [
      {
        "question": "What is a variable?",
        "options": ["...", "...", "...", "..."],
        "_id": "question_id"
        // Note: correctAnswer is hidden for students
      }
      // ... more questions
    ],
    "passingScore": 60,
    "timeLimit": 30
  }
}
```

**Error Response (videos not completed):**
```javascript
{
  "success": false,
  "message": "You must watch all videos in this lesson before accessing the quiz",
  "videosCompleted": false
}
```

### 4. Submit Quiz (Protected)
**Endpoint:** `POST /api/quizzes/submit`
**Auth:** Required (Student)

```javascript
// Request
{
  "lessonId": "lesson_id_here",
  "answers": [0, 2, 1, 3, 0, ...] // Array of selected option indices (15 answers)
}

// Success response (all videos completed)
{
  "success": true,
  "score": 86.67,
  "correctCount": 13,
  "total": 15
}

// Error response (videos not completed)
{
  "success": false,
  "message": "You must watch all videos in this lesson before taking the quiz",
  "videosCompleted": false
}
```

## Frontend Implementation Examples

### YouTube Video Player with Tracking

```jsx
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';

const VideoPlayer = ({ lesson, courseId, videoIndex, video }) => {
  const playerRef = useRef(null);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement('script');
    tag.src = 'https://www.youtube.com/iframe_api';
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      playerRef.current = new window.YT.Player(`player-${videoIndex}`, {
        videoId: extractVideoId(video.url),
        events: {
          onStateChange: handleStateChange,
        },
      });
    };
  }, []);

  const extractVideoId = (url) => {
    const match = url.match(/embed\/([^?]+)/);
    return match ? match[1] : null;
  };

  const trackProgress = async (completed = false) => {
    try {
      const currentTime = playerRef.current?.getCurrentTime() || 0;
      await axios.post('/api/progress/video', {
        courseId,
        lessonId: lesson._id,
        videoIndex,
        watchedDuration: Math.floor(currentTime),
        completed
      });
    } catch (error) {
      console.error('Error tracking video progress:', error);
    }
  };

  const handleStateChange = (event) => {
    // Video ended
    if (event.data === window.YT.PlayerState.ENDED && !isCompleted) {
      setIsCompleted(true);
      trackProgress(true);
    }
    
    // Video playing - track every 10 seconds
    if (event.data === window.YT.PlayerState.PLAYING) {
      const interval = setInterval(() => {
        if (playerRef.current?.getPlayerState() === window.YT.PlayerState.PLAYING) {
          trackProgress(false);
        } else {
          clearInterval(interval);
        }
      }, 10000);
    }
  };

  return (
    <div className="video-container">
      <div id={`player-${videoIndex}`}></div>
      {isCompleted && (
        <div className="completion-badge">✓ Completed</div>
      )}
    </div>
  );
};

export default VideoPlayer;
```

### Quiz Access Component

```jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const QuizAccess = ({ lessonId }) => {
  const [videoStatus, setVideoStatus] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    checkVideoCompletion();
  }, [lessonId]);

  const checkVideoCompletion = async () => {
    try {
      const response = await axios.get(`/api/progress/video-status/${lessonId}`);
      setVideoStatus(response.data);
      
      if (response.data.allCompleted) {
        loadQuiz();
      }
    } catch (error) {
      console.error('Error checking video status:', error);
    }
  };

  const loadQuiz = async () => {
    try {
      const response = await axios.get(`/api/quizzes/lesson/${lessonId}`);
      setQuiz(response.data.quiz);
      setError(null);
    } catch (error) {
      setError(error.response?.data?.message || 'Error loading quiz');
    }
  };

  if (!videoStatus) return <div>Loading...</div>;

  if (!videoStatus.allCompleted) {
    return (
      <div className="quiz-locked">
        <h3>Quiz Locked 🔒</h3>
        <p>Complete all videos to unlock the quiz</p>
        <div className="progress-info">
          <p>Videos Completed: {videoStatus.completedVideos} / {videoStatus.totalVideos}</p>
          <div className="video-list">
            {videoStatus.videoProgress.map((video) => (
              <div key={video.videoIndex} className="video-item">
                {video.completed ? '✓' : '○'} {video.title}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="quiz-unlocked">
      <h3>Quiz Available ✓</h3>
      {quiz && (
        <div>
          <p>All videos completed! You can now take the quiz.</p>
          <button onClick={() => startQuiz()}>Start Quiz</button>
        </div>
      )}
    </div>
  );
};

export default QuizAccess;
```

## Course Structure Recommendations

### Each Course Should Have:
- **4-5 videos per lesson** (as specified)
- **1 quiz per lesson with 15 questions**
- Total video duration: 30-60 minutes per lesson
- Quiz time limit: 30 minutes

### Example Course Structure:
```
Course: JavaScript Fundamentals
├── Lesson 1: Introduction to JavaScript
│   ├── Video 1: What is JavaScript? (8 min)
│   ├── Video 2: Setting up Environment (10 min)
│   ├── Video 3: First Program (12 min)
│   ├── Video 4: Variables and Data Types (15 min)
│   └── Quiz: 15 questions
├── Lesson 2: Control Flow
│   ├── Video 1: If Statements (10 min)
│   ├── Video 2: Switch Cases (8 min)
│   ├── Video 3: Loops (12 min)
│   ├── Video 4: Break and Continue (7 min)
│   ├── Video 5: Practice Examples (13 min)
│   └── Quiz: 15 questions
└── ... more lessons
```

## Best Practices

1. **Video Tracking:**
   - Mark video as completed when user watches 95% or reaches the end
   - Track progress every 10-15 seconds
   - Handle pause/resume gracefully

2. **Quiz Access:**
   - Show clear indication of which videos are completed
   - Display progress bar for overall video completion
   - Provide clear error messages when quiz is locked

3. **User Experience:**
   - Allow users to rewatch videos
   - Save video progress so users can resume
   - Show estimated time remaining for each video
   - Provide a "Continue where you left off" feature

## Testing

To test the video tracking system:

1. Create a lesson with 4-5 videos
2. Create a quiz with 15 questions for that lesson
3. Try to access quiz before completing videos (should be blocked)
4. Watch videos one by one, tracking progress
5. After completing all videos, quiz should be accessible
6. Submit quiz and verify score is recorded

## Database Queries for Verification

```javascript
// Check video progress for a user in a lesson
db.progresses.findOne({
  user: userId,
  course: courseId
}).videoProgress.filter(vp => vp.lesson === lessonId)

// Check if all videos are completed
const lesson = await Lesson.findById(lessonId);
const progress = await Progress.findOne({ user: userId, course: lesson.course });
const completedVideos = progress.videoProgress.filter(
  vp => vp.lesson.toString() === lessonId && vp.completed === true
).length;
const allCompleted = completedVideos === lesson.videos.length;
```
