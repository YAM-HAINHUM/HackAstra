# Mentor Course Management Guide

## Overview
This guide explains how mentors can create and edit courses with YouTube video modules.

## Accessing Course Management

### Creating a New Course
1. Log in as a mentor
2. Go to the Mentor Dashboard (`/mentor/dashboard`)
3. Click the **"Create Course"** button
4. You'll be redirected to `/mentor/create-course`

### Editing an Existing Course
1. Go to the Mentor Dashboard
2. Find the course you want to edit in the "Your Courses" section
3. Click the **"Edit"** button on the course card
4. You'll be redirected to `/courses/:id/edit`

## Creating a Course

### Step 1: Course Information
Fill in the basic course details:
- **Course Title** (required): Give your course a clear, descriptive name
- **Description** (required): Explain what students will learn
- **Category** (required): e.g., "Programming", "Data Science", "Web Development"
- **Thumbnail URL** (optional): Link to a course cover image
- **Published Status**: Check to publish immediately, or leave unchecked to save as draft

### Step 2: Add Modules
Modules are the main sections of your course:
1. Click **"Add Module"** to create a new module
2. Enter:
   - **Module Title**: e.g., "Introduction to JavaScript"
   - **Module Description**: Brief overview of the module content
3. Add as many modules as needed
4. You can remove modules by clicking the ❌ button

### Step 3: Add Lessons to Modules
Each module can contain multiple lessons:
1. Click **"Add Lesson to Module X"** under the desired module
2. Fill in lesson details:
   - **Lesson Title** (required)
   - **Lesson Content** (required): Detailed description
   - **Difficulty**: Easy, Medium, or Hard
   - **Duration**: Auto-calculated from video durations

### Step 4: Add YouTube Videos to Lessons
This is where you add the learning content!

Each lesson should have **4-5 YouTube videos** for optimal learning:

1. Click **"Add Video"** to add a new video to the lesson
2. For each video, enter:
   - **Video Title** (required): Descriptive name for the video
   - **YouTube URL** (required): Full YouTube URL
     - Format: `https://www.youtube.com/watch?v=VIDEO_ID`
     - Format: `https://youtu.be/VIDEO_ID`
   - **Duration in seconds** (required): Total video length
     - Example: `600` for a 10-minute video
     - Example: `720` for a 12-minute video

3. The total lesson duration will be automatically calculated
4. You can remove videos by clicking the ❌ button (minimum 1 video required)

#### Example Video Structure for a Lesson:
```
Lesson: "Introduction to JavaScript"
├── Video 1: "What is JavaScript?" (480 seconds / 8 minutes)
├── Video 2: "Setting up Your Environment" (600 seconds / 10 minutes)
├── Video 3: "Variables and Data Types" (720 seconds / 12 minutes)
├── Video 4: "Your First Program" (540 seconds / 9 minutes)
└── Total Duration: 39 minutes
```

### Step 5: Save the Course
1. Review all your entries
2. Click **"Create Course"** at the bottom
3. The system will:
   - Create the course
   - Create all modules
   - Create all lessons with their videos
   - Redirect you to the Mentor Dashboard

## Editing a Course

### Edit Course Details
1. Update course title, description, category, or thumbnail
2. Toggle the published status

### Modify Modules
- Edit existing module titles and descriptions
- Add new modules
- Remove modules (this will also remove associated lessons)

### Update Lessons
- Edit lesson details
- Add or remove lessons from modules
- Lessons marked with **✓ Saved** are already in the database

### Manage Videos
- Add new videos to existing lessons
- Update video titles, URLs, or durations
- Remove videos (minimum 1 video per lesson)

### Save Changes
1. Make all necessary edits
2. Click **"Save Changes"** at the bottom
3. The system will update the course and all its content

### Delete a Course
1. Click **"Delete Course"** button in the top-right
2. Confirm the deletion
3. ⚠️ **Warning**: This action cannot be undone!

## Best Practices

### Video Organization
- **4-5 videos per lesson** is ideal
- Keep each video focused on a single concept
- Videos should be 8-15 minutes long for best engagement
- Total lesson duration: 30-60 minutes

### Course Structure
```
Course: "Complete Web Development"
├── Module 1: "HTML Fundamentals"
│   ├── Lesson 1: "Introduction to HTML" (4 videos, 35 min)
│   ├── Lesson 2: "HTML Elements" (5 videos, 42 min)
│   └── Lesson 3: "Forms and Inputs" (4 videos, 38 min)
├── Module 2: "CSS Styling"
│   ├── Lesson 1: "CSS Basics" (5 videos, 45 min)
│   └── Lesson 2: "Flexbox and Grid" (4 videos, 40 min)
└── Module 3: "JavaScript Basics"
    └── ... (more lessons)
```

### Video URLs
- Use official YouTube watch URLs or short URLs
- Test videos before adding to ensure they're publicly accessible
- Consider creating a YouTube playlist for each course

### Difficulty Progression
- Start modules with "Easy" lessons
- Progress to "Medium" and "Hard" in later lessons
- Use difficulty levels to help adaptive learning algorithms

## Video Tracking & Quiz Access

### How It Works
The platform tracks student video progress:
- Students must watch **all videos** in a lesson before accessing the quiz
- Video completion is tracked automatically
- A video is marked complete when watched to the end (or 95%)

### Quiz Requirements
- Each lesson should have a quiz with **15 questions**
- Quizzes are only accessible after all lesson videos are completed
- Students see a "locked" state until videos are done

### For Students
Students will see:
- Video progress indicators
- "Quiz Locked 🔒" message if videos aren't complete
- Progress: "Videos Completed: 2 / 5"
- Individual video completion checkmarks

## Troubleshooting

### "Course not saving"
- Check that all required fields are filled
- Ensure at least one module exists
- Ensure at least one lesson exists with at least one video
- Check browser console for error messages

### "Videos not playing"
- Verify the YouTube URL is correct
- Ensure the video is public (not private or unlisted)
- Test the URL in a browser first

### "Duration not calculating"
- Enter durations in **seconds**, not minutes
- Example: For 10 minutes, enter `600`
- The total duration in minutes is auto-calculated

### "Can't edit published course"
- You can edit published courses anytime
- Changes save immediately
- Students see the updated content on next access

## API Endpoints Used

### Course Management
- `POST /api/courses` - Create course
- `GET /api/courses` - List all courses
- `GET /api/courses/:id` - Get course details
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Lesson Management
- `POST /api/lessons` - Create lesson
- `GET /api/lessons/course/:courseId` - Get lessons for a course
- `GET /api/lessons/:id` - Get lesson details
- `PUT /api/lessons/:id` - Update lesson
- `DELETE /api/lessons/:id` - Delete lesson

### Video Progress Tracking
- `POST /api/progress/video` - Track video progress
- `GET /api/progress/video-status/:lessonId` - Get video completion status

## Tips for Success

1. **Plan Your Content**
   - Outline all modules and lessons before creating
   - Prepare all video URLs in advance
   - Have video durations ready

2. **Create Engaging Courses**
   - Mix theory videos with practical examples
   - Include code-along sessions
   - Provide supplementary resources

3. **Test Everything**
   - Preview your course from a student perspective
   - Test all video links
   - Ensure logical progression

4. **Update Regularly**
   - Keep content fresh and up-to-date
   - Replace outdated videos
   - Add new lessons based on student feedback

5. **Use Analytics**
   - Monitor which videos students rewatch
   - Track completion rates
   - Adjust content based on performance data

## Support

If you encounter issues:
1. Check this guide first
2. Review error messages carefully
3. Contact technical support with:
   - Course ID (if editing)
   - Screenshots of errors
   - Steps to reproduce the issue

---

**Happy Teaching! 🎓**
