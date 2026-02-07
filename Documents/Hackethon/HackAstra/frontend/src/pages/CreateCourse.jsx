import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Plus, X, Video, BookOpen, FileText } from 'lucide-react';
import { courseAPI, lessonAPI, quizAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';

const CreateCourse = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [course, setCourse] = useState({
    title: '',
    description: '',
    category: '',
    thumbnail: '',
    isPublished: false
  });

  const [modules, setModules] = useState([
    { title: '', description: '', order: 1 }
  ]);

  const [lessons, setLessons] = useState([{
    moduleIndex: 0,
    title: '',
    content: '',
    difficulty: 'Easy',
    order: 1,
    videos: [
      { title: '', url: '', duration: 0, order: 1 }
    ],
    duration: 0,
    quiz: {
      questions: [],
      passingScore: 60,
      timeLimit: 30
    }
  }]);

  const addModule = () => {
    setModules([...modules, {
      title: '',
      description: '',
      order: modules.length + 1
    }]);
  };

  const removeModule = (index) => {
    if (modules.length > 1) {
      const newModules = modules.filter((_, i) => i !== index);
      setModules(newModules);
      // Remove lessons associated with this module
      setLessons(lessons.filter(l => l.moduleIndex !== index));
    }
  };

  const updateModule = (index, field, value) => {
    const newModules = [...modules];
    newModules[index][field] = value;
    setModules(newModules);
  };

  const addLesson = (moduleIndex) => {
    setLessons([...lessons, {
      moduleIndex,
      title: '',
      content: '',
      difficulty: 'Easy',
      order: lessons.filter(l => l.moduleIndex === moduleIndex).length + 1,
      videos: [
        { title: '', url: '', duration: 0, order: 1 }
      ],
      duration: 0,
      quiz: {
        questions: [],
        passingScore: 60,
        timeLimit: 30
      }
    }]);
  };

  const removeLesson = (index) => {
    setLessons(lessons.filter((_, i) => i !== index));
  };

  const updateLesson = (index, field, value) => {
    const newLessons = [...lessons];
    newLessons[index][field] = value;
    setLessons(newLessons);
  };

  const addVideo = (lessonIndex) => {
    const newLessons = [...lessons];
    const videoCount = newLessons[lessonIndex].videos.length;
    newLessons[lessonIndex].videos.push({
      title: '',
      url: '',
      duration: 0,
      order: videoCount + 1
    });
    setLessons(newLessons);
  };

  const removeVideo = (lessonIndex, videoIndex) => {
    const newLessons = [...lessons];
    if (newLessons[lessonIndex].videos.length > 1) {
      newLessons[lessonIndex].videos = newLessons[lessonIndex].videos.filter((_, i) => i !== videoIndex);
      setLessons(newLessons);
    }
  };

  const updateVideo = (lessonIndex, videoIndex, field, value) => {
    const newLessons = [...lessons];
    newLessons[lessonIndex].videos[videoIndex][field] = value;
    
    // Auto-calculate total duration
    if (field === 'duration') {
      const totalDuration = newLessons[lessonIndex].videos.reduce((sum, v) => sum + (parseInt(v.duration) || 0), 0);
      newLessons[lessonIndex].duration = Math.ceil(totalDuration / 60); // Convert to minutes
    }
    
    setLessons(newLessons);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Create the course first
      const courseData = {
        ...course,
        mentor: user.id,
        modules: modules.map((m, i) => ({
          title: m.title,
          description: m.description,
          order: i + 1
        }))
      };

      const courseRes = await courseAPI.create(courseData);
      const createdCourse = courseRes.data.course;

      // Create lessons for each module
      for (const lesson of lessons) {
        const moduleId = createdCourse.modules[lesson.moduleIndex]._id;
        
        const lessonData = {
          title: lesson.title,
          content: lesson.content,
          course: createdCourse._id,
          moduleId: moduleId,
          difficulty: lesson.difficulty,
          order: lesson.order,
          videos: lesson.videos.filter(v => v.url.trim() !== ''),
          duration: lesson.duration
        };

        const lessonRes = await lessonAPI.create(lessonData);
        
        // Create quiz if there are questions
        if (lesson.quiz.questions.length > 0) {
          await quizAPI.create({
            lesson: lessonRes.data.lesson._id,
            questions: lesson.quiz.questions,
            passingScore: lesson.quiz.passingScore,
            timeLimit: lesson.quiz.timeLimit
          });
        }
      }

      navigate('/mentor/dashboard');
    } catch (error) {
      console.error('Error creating course:', error);
      setError(error.response?.data?.message || 'Failed to create course');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900 py-8">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/mentor/dashboard')}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-accent-600 to-primary-600 bg-clip-text text-transparent">
            Create New Course
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Add course details, modules, lessons, and YouTube videos
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-error-100 dark:bg-error-900/30 text-error-700 dark:text-error-300 rounded-xl">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Course Details */}
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary-600" />
              Course Information
            </h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Course Title *</label>
                <input
                  type="text"
                  required
                  value={course.title}
                  onChange={(e) => setCourse({...course, title: e.target.value})}
                  className="input-field"
                  placeholder="e.g., JavaScript Fundamentals"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Description *</label>
                <textarea
                  required
                  rows={4}
                  value={course.description}
                  onChange={(e) => setCourse({...course, description: e.target.value})}
                  className="input-field"
                  placeholder="Describe what students will learn..."
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Category *</label>
                  <input
                    type="text"
                    required
                    value={course.category}
                    onChange={(e) => setCourse({...course, category: e.target.value})}
                    className="input-field"
                    placeholder="e.g., Programming"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Thumbnail URL</label>
                  <input
                    type="url"
                    value={course.thumbnail}
                    onChange={(e) => setCourse({...course, thumbnail: e.target.value})}
                    className="input-field"
                    placeholder="https://..."
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="published"
                  checked={course.isPublished}
                  onChange={(e) => setCourse({...course, isPublished: e.target.checked})}
                  className="w-4 h-4 text-primary-600 rounded"
                />
                <label htmlFor="published" className="text-sm font-medium">
                  Publish course immediately
                </label>
              </div>
            </div>
          </div>

          {/* Modules */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <FileText className="w-6 h-6 text-accent-600" />
                Course Modules
              </h2>
              <button
                type="button"
                onClick={addModule}
                className="btn-accent text-sm flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Module
              </button>
            </div>

            {modules.map((module, moduleIndex) => (
              <div key={moduleIndex} className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-xl">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">Module {moduleIndex + 1}</h3>
                  {modules.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeModule(moduleIndex)}
                      className="text-error-600 hover:text-error-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  <input
                    type="text"
                    required
                    value={module.title}
                    onChange={(e) => updateModule(moduleIndex, 'title', e.target.value)}
                    className="input-field"
                    placeholder="Module title"
                  />
                  <textarea
                    rows={2}
                    value={module.description}
                    onChange={(e) => updateModule(moduleIndex, 'description', e.target.value)}
                    className="input-field"
                    placeholder="Module description"
                  />

                  {/* Add Lesson Button for this Module */}
                  <button
                    type="button"
                    onClick={() => addLesson(moduleIndex)}
                    className="btn-secondary text-sm flex items-center gap-2"
                  >
                    <Plus className="w-4 h-4" />
                    Add Lesson to Module {moduleIndex + 1}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Lessons */}
          {lessons.length > 0 && (
            <div className="card">
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Video className="w-6 h-6 text-primary-600" />
                Lessons & Videos
              </h2>

              {lessons.map((lesson, lessonIndex) => (
                <div key={lessonIndex} className="mb-8 p-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-lg">
                      Lesson {lessonIndex + 1} (Module {lesson.moduleIndex + 1})
                    </h3>
                    <button
                      type="button"
                      onClick={() => removeLesson(lessonIndex)}
                      className="text-error-600 hover:text-error-700"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Lesson Title *</label>
                      <input
                        type="text"
                        required
                        value={lesson.title}
                        onChange={(e) => updateLesson(lessonIndex, 'title', e.target.value)}
                        className="input-field"
                        placeholder="e.g., Introduction to Variables"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium mb-2">Lesson Content *</label>
                      <textarea
                        required
                        rows={3}
                        value={lesson.content}
                        onChange={(e) => updateLesson(lessonIndex, 'content', e.target.value)}
                        className="input-field"
                        placeholder="Describe the lesson content..."
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">Difficulty</label>
                        <select
                          value={lesson.difficulty}
                          onChange={(e) => updateLesson(lessonIndex, 'difficulty', e.target.value)}
                          className="input-field"
                        >
                          <option value="Easy">Easy</option>
                          <option value="Medium">Medium</option>
                          <option value="Hard">Hard</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">Total Duration (auto)</label>
                        <input
                          type="text"
                          value={`${lesson.duration} minutes`}
                          disabled
                          className="input-field bg-gray-100 dark:bg-gray-700"
                        />
                      </div>
                    </div>

                    {/* Videos */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="font-semibold text-md">YouTube Videos ({lesson.videos.length})</h4>
                        <button
                          type="button"
                          onClick={() => addVideo(lessonIndex)}
                          className="text-primary-600 hover:text-primary-700 text-sm flex items-center gap-1"
                        >
                          <Plus className="w-4 h-4" />
                          Add Video
                        </button>
                      </div>

                      {lesson.videos.map((video, videoIndex) => (
                        <div key={videoIndex} className="mb-4 p-4 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                              Video {videoIndex + 1}
                            </span>
                            {lesson.videos.length > 1 && (
                              <button
                                type="button"
                                onClick={() => removeVideo(lessonIndex, videoIndex)}
                                className="text-error-600 hover:text-error-700"
                              >
                                <X className="w-4 h-4" />
                              </button>
                            )}
                          </div>

                          <div className="space-y-3">
                            <input
                              type="text"
                              required
                              value={video.title}
                              onChange={(e) => updateVideo(lessonIndex, videoIndex, 'title', e.target.value)}
                              className="input-field"
                              placeholder="Video title"
                            />
                            <input
                              type="url"
                              required
                              value={video.url}
                              onChange={(e) => updateVideo(lessonIndex, videoIndex, 'url', e.target.value)}
                              className="input-field"
                              placeholder="https://www.youtube.com/watch?v=..."
                            />
                            <input
                              type="number"
                              required
                              min="0"
                              value={video.duration}
                              onChange={(e) => updateVideo(lessonIndex, videoIndex, 'duration', e.target.value)}
                              className="input-field"
                              placeholder="Duration in seconds (e.g., 600 for 10 minutes)"
                            />
                          </div>
                        </div>
                      ))}

                      <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                        💡 Tip: Add 4-5 videos per lesson for optimal learning experience
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end gap-4">
            <button
              type="button"
              onClick={() => navigate('/mentor/dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              {loading ? 'Creating...' : 'Create Course'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateCourse;
