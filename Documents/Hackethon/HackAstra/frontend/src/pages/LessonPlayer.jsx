import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, BookOpen, CheckCircle, Clock, Award, Film } from 'lucide-react';
import { lessonAPI, quizAPI, progressAPI } from '../services/api';
import VideoPlayer from '../components/VideoPlayer';
import VideoManagement from '../components/VideoManagement';
import AssignmentSection from '../components/AssignmentSection';
import { FadeIn, FadeInUp } from '../components/AnimatedWrapper';

const LessonPlayer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lesson, setLesson] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [showQuiz, setShowQuiz] = useState(false);
  const [timeSpent, setTimeSpent] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [videoProgress, setVideoProgress] = useState([]);
  const [assignmentSubmission, setAssignmentSubmission] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isMentor, setIsMentor] = useState(false);
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    fetchLesson();
    checkUserRole();
    const timer = setInterval(() => setTimeSpent(prev => prev + 1), 1000);
    return () => clearInterval(timer);
  }, [id]);

  const checkUserRole = async () => {
    try {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      setIsMentor(user.role === 'mentor' || user.isMentor);
    } catch (err) {
      console.log('Could not check user role');
    }
  };

  const fetchLesson = async () => {
    try {
      const { data } = await lessonAPI.getOne(id);
      setLesson(data.lesson);
      setVideos(data.lesson.videos || []);
      
      const quizRes = await quizAPI.getByLesson(id);
      setQuiz(quizRes.data.quiz);

      // Get progress to check video completion and assignment submission
      try {
        const progressRes = await progressAPI.getByCourse(data.lesson.course._id);
        const progress = progressRes.data.progress;
        
        if (progress) {
          // Get video progress for this lesson
          const lessonVideos = progress.videoProgress?.filter(
            v => v.lesson.toString() === id
          ) || [];
          setVideoProgress(lessonVideos);

          // Get assignment submission
          const submission = progress.assignmentSubmissions?.find(
            s => s.lesson.toString() === id
          );
          setAssignmentSubmission(submission);
        }
      } catch (err) {
        console.log('No progress found');
      }
    } catch (error) {
      console.error('Error fetching lesson:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddVideo = async (videoData) => {
    try {
      const updatedLesson = await lessonAPI.update(id, {
        videos: [...videos, videoData]
      });
      setVideos(updatedLesson.data.lesson.videos || []);
      setLesson(updatedLesson.data.lesson);
    } catch (error) {
      console.error('Error adding video:', error);
      throw error;
    }
  };

  const handleDeleteVideo = async (index) => {
    try {
      const updatedVideos = videos.filter((_, i) => i !== index);
      const updatedLesson = await lessonAPI.update(id, {
        videos: updatedVideos
      });
      setVideos(updatedLesson.data.lesson.videos || []);
      setLesson(updatedLesson.data.lesson);
    } catch (error) {
      console.error('Error deleting video:', error);
    }
  };

  const handleUpdateVideo = async (index, videoData) => {
    try {
      const updatedVideos = [...videos];
      updatedVideos[index] = { ...updatedVideos[index], ...videoData };
      const updatedLesson = await lessonAPI.update(id, {
        videos: updatedVideos
      });
      setVideos(updatedLesson.data.lesson.videos || []);
      setLesson(updatedLesson.data.lesson);
    } catch (error) {
      console.error('Error updating video:', error);
    }
  };

  const handleVideoProgress = async (videoIndex, watchedSeconds, completed) => {
    try {
      await progressAPI.updateVideoProgress({
        courseId: lesson.course._id,
        lessonId: id,
        videoIndex,
        watchedDuration: watchedSeconds,
        completed
      });

      // Update local video progress
      const newProgress = [...videoProgress];
      const existingIndex = newProgress.findIndex(v => v.videoIndex === videoIndex);
      if (existingIndex >= 0) {
        newProgress[existingIndex] = {
          ...newProgress[existingIndex],
          watchedDuration: watchedSeconds,
          completed
        };
      } else {
        newProgress.push({
          videoIndex,
          watchedDuration: watchedSeconds,
          completed
        });
      }
      setVideoProgress(newProgress);
    } catch (error) {
      console.error('Error updating video progress:', error);
    }
  };

  const handleAssignmentSubmit = async (answers) => {
    try {
      const { data } = await progressAPI.submitAssignment({
        courseId: lesson.course._id,
        lessonId: id,
        answers
      });
      setAssignmentSubmission({
        answers,
        submittedAt: new Date(),
        feedback: 'Submitted successfully. Awaiting mentor review.'
      });
    } catch (error) {
      console.error('Error submitting assignment:', error);
    }
  };

  const handleComplete = async () => {
    try {
      await progressAPI.update({
        courseId: lesson.course._id,
        lessonId: id,
        timeSpent
      });
      setShowQuiz(true);
    } catch (error) {
      console.error('Error updating progress:', error);
    }
  };

  const handleSubmitQuiz = async () => {
    try {
      const { data } = await quizAPI.submit({
        lessonId: id,
        answers: Object.values(answers)
      });
      setResult(data);
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading lesson...</p>
        </div>
      </div>
    );
  }

  if (!lesson) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-gray-600 dark:text-gray-400">Lesson not found</p>
      </div>
    );
  }

  const hasVideos = lesson.videos && lesson.videos.length > 0;
  const hasAssignment = lesson.assignment && lesson.assignment.questions && lesson.assignment.questions.length > 0;
  const allVideosWatched = hasVideos ? lesson.videos.every((_, idx) => 
    videoProgress.some(v => v.videoIndex === idx && v.completed)
  ) : true;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <AnimatePresence mode="wait">
          {!showQuiz ? (
            <motion.div
              key="lesson-content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {/* Lesson Header */}
              <FadeIn>
                <div className="card mb-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <div className="flex-1">
                      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                        {lesson.title}
                      </h1>
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className={`badge ${
                          lesson.difficulty === 'Easy' ? 'badge-success' :
                          lesson.difficulty === 'Medium' ? 'badge-warning' :
                          'badge-error'
                        }`}>
                          {lesson.difficulty}
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {lesson.duration} min
                        </span>
                        <span className="text-sm text-gray-600 dark:text-gray-400">
                          Time spent: {Math.floor(timeSpent / 60)}:{(timeSpent % 60).toString().padStart(2, '0')}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Videos Section */}
              {hasVideos && (
                <FadeInUp delay={0.2} className="mb-6">
                  <div className="card">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-xl">
                        <Film className="w-5 h-5 text-primary-600" />
                      </div>
                      <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                        Video Lessons ({lesson.videos.length})
                      </h2>
                    </div>

                    {/* Video Management for Mentors */}
                    {isMentor && (
                      <div className="mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
                        <VideoManagement
                          videos={lesson.videos}
                          onAddVideo={handleAddVideo}
                          onDeleteVideo={handleDeleteVideo}
                          onUpdateVideo={handleUpdateVideo}
                          isMentor={true}
                          lessonId={id}
                        />
                      </div>
                    )}

                    {/* Video Frame Navigation */}
                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                      {/* Video Thumbnails Frame */}
                      <div className="lg:col-span-1 order-2 lg:order-1">
                        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                            Video Playlist
                          </h3>
                          <div className="space-y-3 max-h-96 overflow-y-auto">
                            {lesson.videos
                              .sort((a, b) => (a.order || 0) - (b.order || 0))
                              .map((video, idx) => {
                                const videoProgress_ = videoProgress.find(v => v.videoIndex === idx);
                                const isCompleted = videoProgress_?.completed || false;
                                const isUnlocked = idx === 0 || videoProgress.some(v => v.videoIndex === idx - 1 && v.completed);
                                const isActive = currentVideoIndex === idx;
                                
                                return (
                                  <motion.div
                                    key={idx}
                                    whileHover={{ scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => {
                                      if (isUnlocked || isMentor) {
                                        setCurrentVideoIndex(idx);
                                      }
                                    }}
                                    className={`p-3 rounded-lg border-2 transition-all cursor-pointer ${
                                      isActive 
                                        ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                                        : isUnlocked || isMentor
                                        ? 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600 bg-white dark:bg-gray-800'
                                        : 'border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800 opacity-60 cursor-not-allowed'
                                    }`}
                                  >
                                    <div className="flex items-start gap-3">
                                      {/* Video Number/Status */}
                                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                                        isCompleted 
                                          ? 'bg-success-100 dark:bg-success-900/30' 
                                          : isActive
                                          ? 'bg-primary-100 dark:bg-primary-900/30'
                                          : 'bg-gray-100 dark:bg-gray-700'
                                      }`}>
                                        {isCompleted ? (
                                          <CheckCircle className="w-5 h-5 text-success-600" />
                                        ) : isActive ? (
                                          <Play className="w-4 h-4 text-primary-600" />
                                        ) : (
                                          <span className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                                            {idx + 1}
                                          </span>
                                        )}
                                      </div>
                                      
                                      {/* Video Info */}
                                      <div className="flex-1 min-w-0">
                                        <h4 className={`font-medium text-sm truncate ${
                                          isActive 
                                            ? 'text-primary-700 dark:text-primary-400' 
                                            : 'text-gray-900 dark:text-white'
                                        }`}>
                                          {video.title || `Video ${idx + 1}`}
                                        </h4>
                                        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
                                          {video.duration && (
                                            <span>{video.duration} min</span>
                                          )}
                                          {video.url.includes('youtube') && (
                                            <span className="bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-1.5 py-0.5 rounded">
                                              YT
                                            </span>
                                          )}
                                          {video.url.includes('vimeo') && (
                                            <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 px-1.5 py-0.5 rounded">
                                              VM
                                            </span>
                                          )}
                                          {video.url.match(/\.(mp4|webm|ogg)$/i) && (
                                            <span className="bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-1.5 py-0.5 rounded">
                                              MP4
                                            </span>
                                          )}
                                        </div>
                                        
                                        {/* Progress Bar for Video */}
                                        {videoProgress_ && (
                                          <div className="mt-2">
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                                              <div 
                                                className="bg-primary-600 h-1.5 rounded-full transition-all"
                                                style={{ 
                                                  width: `${isCompleted ? 100 : Math.min((videoProgress_.watchedDuration / (video.duration * 60 || 600)) * 100, 100)}%` 
                                                }}
                                              />
                                            </div>
                                          </div>
                                        )}
                                        
                                        {!isUnlocked && !isMentor && (
                                          <p className="text-xs text-gray-400 mt-1">🔒 Complete previous video</p>
                                        )}
                                      </div>
                                    </div>
                                  </motion.div>
                                );
                              })}
                          </div>
                        </div>
                      </div>

                      {/* Main Video Player */}
                      <div className="lg:col-span-3 order-1 lg:order-2">
                        {lesson.videos.length > 0 && (
                          <div className="space-y-4">
                            {(() => {
                              const currentVideo = lesson.videos
                                .sort((a, b) => (a.order || 0) - (b.order || 0))[currentVideoIndex];
                              const videoProgress_ = videoProgress.find(v => v.videoIndex === currentVideoIndex);
                              const isUnlocked = currentVideoIndex === 0 || 
                                videoProgress.some(v => v.videoIndex === currentVideoIndex - 1 && v.completed);
                              
                              if (!currentVideo) return null;
                              
                              return (
                                <div>
                                  {/* Video Header */}
                                  <div className="flex items-center justify-between mb-4">
                                    <div>
                                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                                        {currentVideo.title || `Video ${currentVideoIndex + 1}`}
                                      </h3>
                                      <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Video {currentVideoIndex + 1} of {lesson.videos.length}
                                      </p>
                                    </div>
                                    
                                    {/* Navigation Buttons */}
                                    <div className="flex items-center gap-2">
                                      <button
                                        onClick={() => setCurrentVideoIndex(Math.max(0, currentVideoIndex - 1))}
                                        disabled={currentVideoIndex === 0}
                                        className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                                      >
                                        ← Previous
                                      </button>
                                      <button
                                        onClick={() => {
                                          const nextIndex = currentVideoIndex + 1;
                                          if (nextIndex < lesson.videos.length) {
                                            const nextUnlocked = videoProgress.some(v => v.videoIndex === currentVideoIndex && v.completed) || isMentor;
                                            if (nextUnlocked) {
                                              setCurrentVideoIndex(nextIndex);
                                            }
                                          }
                                        }}
                                        disabled={currentVideoIndex === lesson.videos.length - 1 || 
                                          (!videoProgress.some(v => v.videoIndex === currentVideoIndex && v.completed) && !isMentor)}
                                        className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
                                      >
                                        Next →
                                      </button>
                                    </div>
                                  </div>
                                  
                                  {/* Video Player */}
                                  {(isUnlocked || isMentor) ? (
                                    <VideoPlayer
                                      videoUrl={currentVideo.url}
                                      title={currentVideo.title || `Video ${currentVideoIndex + 1}`}
                                      initialProgress={videoProgress_?.watchedDuration || 0}
                                      onProgressUpdate={(seconds, completed) => 
                                        handleVideoProgress(currentVideoIndex, seconds, completed)
                                      }
                                      mentorName={lesson.course?.instructor?.name || 'Mentor'}
                                      uploadedDate={currentVideo.uploadedAt}
                                    />
                                  ) : (
                                    <div className="bg-gray-100 dark:bg-gray-800 rounded-xl p-12 text-center">
                                      <div className="text-6xl mb-4">🔒</div>
                                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                                        Video Locked
                                      </h3>
                                      <p className="text-gray-600 dark:text-gray-400">
                                        Complete the previous video to unlock this content
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </FadeInUp>
              )}

              {/* Lesson Content */}
              <FadeInUp delay={0.3} className="mb-6">
                <div className="card">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 bg-accent-100 dark:bg-accent-900/30 rounded-xl">
                      <BookOpen className="w-5 h-5 text-accent-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      Lesson Content
                    </h2>
                  </div>
                  
                  <div className="prose dark:prose-invert max-w-none">
                    <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap leading-relaxed">
                      {lesson.content}
                    </p>
                  </div>
                </div>
              </FadeInUp>

              {/* Assignment Section */}
              {hasAssignment && (
                <FadeInUp delay={0.4}>
                  <AssignmentSection
                    assignment={lesson.assignment}
                    onSubmit={handleAssignmentSubmit}
                    previousSubmission={assignmentSubmission}
                  />
                </FadeInUp>
              )}

              {/* Complete Lesson Button */}
              <FadeInUp delay={0.5}>
                <div className="card">
                  <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Ready to test your knowledge?
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {!allVideosWatched && hasVideos && 'Watch all videos first, then '}
                        Complete the lesson and take the quiz to earn points!
                      </p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={handleComplete}
                      disabled={hasVideos && !allVideosWatched}
                      className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Award className="w-5 h-5" />
                      Complete Lesson & Take Quiz
                    </motion.button>
                  </div>
                </div>
              </FadeInUp>
            </motion.div>
          ) : result ? (
            <motion.div
              key="quiz-result"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="card text-center max-w-2xl mx-auto"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring" }}
                className="text-8xl mb-6"
              >
                {result.score >= 80 ? '🎉' : result.score >= 50 ? '👍' : '📚'}
              </motion.div>
              
              <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                Score: {result.score.toFixed(1)}%
              </h2>
              
              <p className="text-xl mb-6 text-gray-600 dark:text-gray-400">
                You got {result.correctCount} out of {result.total} correct!
              </p>
              
              {result.score >= 80 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-success-50 dark:bg-success-900/20 border border-success-200 dark:border-success-800 rounded-xl p-4 mb-6"
                >
                  <p className="text-success-700 dark:text-success-300 font-semibold">
                    🌟 Excellent work! Difficulty level increased 📈
                  </p>
                </motion.div>
              )}
              
              {result.score < 50 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="bg-warning-50 dark:bg-warning-900/20 border border-warning-200 dark:border-warning-800 rounded-xl p-4 mb-6"
                >
                  <p className="text-warning-700 dark:text-warning-300 font-semibold">
                    💪 Keep practicing! Difficulty level adjusted 📉
                  </p>
                </motion.div>
              )}
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/courses/${lesson.course._id}`)}
                className="btn-primary"
              >
                Back to Course
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="card max-w-3xl mx-auto"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-accent-100 dark:bg-accent-900/30 rounded-xl">
                  <Award className="w-6 h-6 text-accent-600" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
                  Quiz Time! 📝
                </h2>
              </div>
              
              <div className="space-y-6">
                {quiz?.questions?.map((q, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="border dark:border-gray-700 rounded-xl p-6 hover:shadow-md transition-shadow"
                  >
                    <p className="font-semibold mb-4 text-gray-900 dark:text-white text-lg">
                      {idx + 1}. {q.question}
                    </p>
                    <div className="space-y-3">
                      {q.options.map((option, optIdx) => (
                        <label
                          key={optIdx}
                          className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer transition-colors"
                        >
                          <input
                            type="radio"
                            name={`question-${idx}`}
                            value={optIdx}
                            onChange={() => setAnswers({ ...answers, [idx]: optIdx })}
                            className="w-5 h-5 text-primary-600 focus:ring-2 focus:ring-primary-500"
                          />
                          <span className="text-gray-700 dark:text-gray-300 flex-1">
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleSubmitQuiz}
                disabled={Object.keys(answers).length !== quiz?.questions?.length}
                className="btn-accent mt-6 w-full disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Submit Quiz
              </motion.button>
              
              {Object.keys(answers).length !== quiz?.questions?.length && (
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-3 text-center">
                  Please answer all {quiz?.questions?.length} questions to submit
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LessonPlayer;
