import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, User, TrendingUp, Sparkles, CheckCircle, PlayCircle, Lock } from 'lucide-react';
import { courseAPI, progressAPI, recommendationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FadeIn, FadeInUp, StaggerContainer, StaggerItem } from '../components/AnimatedWrapper';
import { SkeletonCard } from '../components/SkeletonLoader';

const CourseDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [course, setCourse] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [progress, setProgress] = useState(null);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(true);
  const [generatingPlan, setGeneratingPlan] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const { data } = await courseAPI.getOne(id);
      setCourse(data.course);
      setLessons(data.lessons);

      if (user?.role === 'student') {
        try {
          const progressRes = await progressAPI.getByCourse(id);
          setProgress(progressRes.data.progress);
          
          const recRes = await recommendationAPI.get(id);
          setRecommendations(recRes.data.recommendation);
        } catch (err) {
          console.log('No progress/recommendations yet');
        }
      }
    } catch (error) {
      console.error('Error fetching course:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateRecommendations = async () => {
    setGeneratingPlan(true);
    try {
      const { data } = await recommendationAPI.generate(id);
      setRecommendations(data.recommendation);
    } catch (error) {
      console.error('Error generating recommendations:', error);
      alert('Failed to generate recommendations. Please try again.');
    } finally {
      setGeneratingPlan(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <SkeletonCard />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
          <SkeletonCard />
          <SkeletonCard />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Course Header */}
        <FadeIn>
          <div className="card mb-8">
            <div className="flex flex-col lg:flex-row gap-6">
              {/* Course Thumbnail */}
              <div className="lg:w-1/3">
                <div className="h-48 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center text-white text-6xl">
                  📚
                </div>
              </div>

              {/* Course Info */}
              <div className="flex-1">
                <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent">
                  {course?.title}
                </h1>
                <p className="text-gray-600 dark:text-gray-400 mb-6 text-lg">
                  {course?.description}
                </p>
                
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <span className="badge-primary">
                    {course?.category}
                  </span>
                  <span className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <User className="w-4 h-4" />
                    {course?.mentor?.name}
                  </span>
                  <span className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <BookOpen className="w-4 h-4" />
                    {lessons.length} lessons
                  </span>
                </div>
                
                {progress && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-gradient-to-r from-success-50 to-primary-50 dark:from-success-900/20 dark:to-primary-900/20 rounded-xl p-4 border border-success-200 dark:border-success-800"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Your Progress
                      </span>
                      <span className="text-sm font-bold text-success-600 dark:text-success-400">
                        {Math.round(progress.completionPercentage || 0)}%
                      </span>
                    </div>
                    <div className="progress-bar h-3">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress.completionPercentage || 0}%` }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="progress-fill"
                      />
                    </div>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </FadeIn>

        {/* AI Recommendations */}
        {user?.role === 'student' && (
          <FadeInUp delay={0.2} className="mb-8">
            <div className="card-ai">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <motion.div
                    animate={{
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      repeatType: "reverse",
                    }}
                    className="p-3 bg-gradient-to-br from-accent-500 to-primary-500 rounded-xl text-white"
                  >
                    <Sparkles className="w-6 h-6" />
                  </motion.div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      AI Learning Plan
                    </h2>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Personalized recommendations based on your progress
                    </p>
                  </div>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={generateRecommendations}
                  disabled={generatingPlan}
                  className="btn-accent flex items-center gap-2 disabled:opacity-50"
                >
                  {generatingPlan ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate Plan
                    </>
                  )}
                </motion.button>
              </div>
              
              {recommendations?.recommendedLessons?.length > 0 ? (
                <div className="space-y-3">
                  {recommendations.recommendedLessons.slice(0, 5).map((rec, idx) => (
                    <motion.div
                      key={rec._id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex items-center justify-between p-4 bg-white/50 dark:bg-gray-800/50 rounded-xl border border-accent-200 dark:border-accent-800 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="flex-shrink-0">
                          {'⭐'.repeat(Math.min(rec.priority, 5))}
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900 dark:text-white">
                            {rec.lesson?.title}
                          </p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">
                            {rec.reason}
                          </p>
                        </div>
                      </div>
                      <Link to={`/lessons/${rec.lesson?._id}`}>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="btn-ghost flex items-center gap-1"
                        >
                          <PlayCircle className="w-4 h-4" />
                          Start
                        </motion.button>
                      </Link>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Sparkles className="w-12 h-12 mx-auto mb-3 text-accent-400 opacity-50" />
                  <p className="text-gray-600 dark:text-gray-400">
                    Click "Generate Plan" to get AI-powered personalized recommendations
                  </p>
                </div>
              )}
            </div>
          </FadeInUp>
        )}

        {/* Lessons List */}
        <FadeInUp delay={0.3}>
          <div className="card">
            <h2 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-primary-600" />
              Course Lessons
            </h2>
            
            <StaggerContainer className="space-y-3" staggerDelay={0.05}>
              {lessons.map((lesson, idx) => {
                const isCompleted = progress?.lessonsCompleted?.some(
                  l => l.toString() === lesson._id
                );
                const hasVideos = lesson.videos && lesson.videos.length > 0;
                
                return (
                  <StaggerItem key={lesson._id}>
                    <Link to={`/lessons/${lesson._id}`}>
                      <motion.div
                        whileHover={{ x: 5, scale: 1.01 }}
                        className="flex items-center justify-between p-5 border dark:border-gray-700 rounded-xl hover:shadow-md hover:border-primary-300 dark:hover:border-primary-700 transition-all"
                      >
                        <div className="flex items-center gap-4 flex-1">
                          {/* Status Icon */}
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                            isCompleted 
                              ? 'bg-success-100 dark:bg-success-900/30' 
                              : 'bg-gray-100 dark:bg-gray-800'
                          }`}>
                            {isCompleted ? (
                              <CheckCircle className="w-6 h-6 text-success-600" />
                            ) : (
                              <span className="text-lg font-bold text-gray-600 dark:text-gray-400">
                                {idx + 1}
                              </span>
                            )}
                          </div>

                          {/* Lesson Info */}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 dark:text-white mb-1 truncate">
                              {lesson.title}
                            </h3>
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className={`badge text-xs ${
                                lesson.difficulty === 'Easy' ? 'badge-success' :
                                lesson.difficulty === 'Medium' ? 'badge-warning' :
                                'badge-error'
                              }`}>
                                {lesson.difficulty}
                              </span>
                              <span className="text-sm text-gray-500 dark:text-gray-400">
                                {lesson.duration} min
                              </span>
                              {hasVideos && (
                                <span className="badge badge-primary text-xs">
                                  📹 {lesson.videos.length} videos
                                </span>
                              )}
                              {lesson.assignment?.questions?.length > 0 && (
                                <span className="badge badge-accent text-xs">
                                  📝 Assignment
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Action */}
                        <div className="flex-shrink-0">
                          {isCompleted ? (
                            <span className="text-success-600 dark:text-success-400 font-medium text-sm">
                              Completed ✓
                            </span>
                          ) : (
                            <PlayCircle className="w-6 h-6 text-primary-600" />
                          )}
                        </div>
                      </motion.div>
                    </Link>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>
        </FadeInUp>
      </div>
    </div>
  );
};

export default CourseDetail;
