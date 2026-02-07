import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';
import { TrendingUp, Award, Target, Flame, BookOpen, Brain, Sparkles, PlayCircle } from 'lucide-react';
import { analyticsAPI, progressAPI, recommendationAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { FadeIn, FadeInUp, StaggerContainer, StaggerItem } from '../components/AnimatedWrapper';
import StatCard from '../components/StatCard';
import ProgressCard from '../components/ProgressCard';
import AIInsightCard from '../components/AIInsightCard';
import LearningVelocityChart from '../components/charts/LearningVelocityChart';
import KnowledgeMasteryHeatmap from '../components/charts/KnowledgeMasteryHeatmap';
import PerformanceRadarChart from '../components/charts/PerformanceRadarChart';
import { SkeletonStat, SkeletonChart, SkeletonProgress } from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const StudentDashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [progress, setProgress] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [aiInsights, setAiInsights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, progressRes, recommendationsRes] = await Promise.all([
        analyticsAPI.getStudent(),
        progressAPI.getAll(),
        recommendationAPI.getAll()
      ]);
      setAnalytics(analyticsRes.data.analytics);
      setProgress(progressRes.data.progress);
      setRecommendations(recommendationsRes.data.recommendations || []);

      // Generate AI insights based on progress
      generateAIInsights(analyticsRes.data.analytics, progressRes.data.progress);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateAIInsights = (analytics, progress) => {
    const insights = [];
    
    if (analytics?.averageScore > 80) {
      insights.push("You're performing exceptionally well! Keep up the excellent work.");
    } else if (analytics?.averageScore < 60) {
      insights.push("Consider spending more time on practice exercises to improve your scores.");
    }

    if (analytics?.streak >= 7) {
      insights.push(`Amazing ${analytics.streak}-day streak! Consistency is key to mastery.`);
    } else if (analytics?.streak === 0) {
      insights.push("Start a learning streak today to build momentum!");
    }

    if (progress?.length > 0) {
      const avgCompletion = progress.reduce((acc, p) => acc + (p.completionPercentage || 0), 0) / progress.length;
      if (avgCompletion < 30) {
        insights.push("Try to complete at least one lesson daily to maintain progress.");
      }
    }

    insights.push("Based on your learning patterns, we recommend focusing on hands-on projects.");
    
    setAiInsights(insights);
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="h-10 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[1, 2, 3, 4].map(i => <SkeletonStat key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {[1, 2].map(i => <SkeletonChart key={i} />)}
        </div>
      </div>
    );
  }

  const completionData = {
    labels: ['Completed', 'In Progress'],
    datasets: [{
      data: [
        analytics?.completedCourses || 0,
        (analytics?.totalCourses || 0) - (analytics?.completedCourses || 0)
      ],
      backgroundColor: [
        '#22c55e',
        '#3b82f6',
      ],
      borderWidth: 0,
    }]
  };

  const chartOptions = {
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          font: { size: 12 },
          usePointStyle: true,
        }
      }
    },
    cutout: '70%',
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-purple-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <FadeIn>
          <div className="mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary-600 to-accent-600 bg-clip-text text-transparent"
            >
              Welcome back, {user?.name}! 👋
            </motion.h1>
            <p className="text-gray-600 dark:text-gray-400">
              Here's your learning progress and AI-powered insights
            </p>
          </div>
        </FadeIn>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8" staggerDelay={0.1}>
          <StaggerItem>
            <StatCard
              title="Total Courses"
              value={analytics?.totalCourses || 0}
              icon={<BookOpen className="w-6 h-6" />}
              color="primary"
              gradient={true}
            />
          </StaggerItem>
          
          <StaggerItem>
            <StatCard
              title="Average Score"
              value={`${analytics?.averageScore?.toFixed(1) || 0}%`}
              icon={<TrendingUp className="w-6 h-6" />}
              color="success"
              trend="up"
              trendValue="+5.2%"
              gradient={true}
            />
          </StaggerItem>
          
          <StaggerItem>
            <StatCard
              title="Points Earned"
              value={analytics?.points || 0}
              icon={<Award className="w-6 h-6" />}
              color="accent"
              trend="up"
              trendValue="+125"
              gradient={true}
            />
          </StaggerItem>
          
          <StaggerItem>
            <StatCard
              title="Learning Streak"
              value={`${analytics?.streak || 0} days`}
              icon={<Flame className="w-6 h-6" />}
              color="warning"
              gradient={true}
            />
          </StaggerItem>
        </StaggerContainer>

        {/* AI Insights Section */}
        <FadeInUp delay={0.3} className="mb-8">
          <AIInsightCard
            title="AI Learning Insights"
            insights={aiInsights}
            confidence={analytics?.averageScore > 75 ? 90 : 75}
            type="analysis"
          />
        </FadeInUp>

        {/* Personalized Recommendations */}
        <FadeInUp delay={0.35} className="mb-8">
          <div className="card-ai">
            <div className="flex items-center gap-3 mb-6">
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
                  Personalized Recommendations
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  AI-powered learning suggestions across all your courses
                </p>
              </div>
            </div>

            {recommendations.length > 0 ? (
              <div className="space-y-4">
                {recommendations.slice(0, 5).map((rec, idx) => (
                  <motion.div
                    key={rec._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white/50 dark:bg-gray-800/50 rounded-xl p-4 border border-accent-200 dark:border-accent-800 hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-medium text-primary-600 dark:text-primary-400">
                            {rec.course?.title}
                          </span>
                          <span className="badge badge-primary text-xs">
                            Course
                          </span>
                        </div>

                        {rec.recommendedLessons?.length > 0 && (
                          <div className="space-y-2">
                            <p className="text-sm font-medium text-gray-900 dark:text-white">
                              Recommended Lessons:
                            </p>
                            {rec.recommendedLessons.slice(0, 3).map((lessonRec, lessonIdx) => (
                              <div key={lessonIdx} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 rounded-lg p-3">
                                <div className="flex items-center gap-3">
                                  <div className="flex-shrink-0">
                                    {'⭐'.repeat(Math.min(lessonRec.priority, 5))}
                                  </div>
                                  <div>
                                    <p className="font-medium text-gray-900 dark:text-white text-sm">
                                      {lessonRec.lesson?.title}
                                    </p>
                                    <p className="text-xs text-gray-600 dark:text-gray-400">
                                      {lessonRec.reason}
                                    </p>
                                  </div>
                                </div>
                                <Link to={`/lessons/${lessonRec.lesson?._id}`}>
                                  <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="btn-ghost flex items-center gap-1 text-xs"
                                  >
                                    <PlayCircle className="w-3 h-3" />
                                    Start
                                  </motion.button>
                                </Link>
                              </div>
                            ))}
                          </div>
                        )}

                        {rec.weakTopics?.length > 0 && (
                          <div className="mt-3">
                            <p className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                              Areas to focus on:
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {rec.weakTopics.map((topic, topicIdx) => (
                                <span key={topicIdx} className="badge badge-warning text-xs">
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Sparkles className="w-12 h-12 mx-auto mb-3 text-accent-400 opacity-50" />
                <p className="text-gray-600 dark:text-gray-400">
                  No recommendations yet. Generate learning plans in your courses to see personalized suggestions here!
                </p>
              </div>
            )}
          </div>
        </FadeInUp>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Learning Velocity */}
          <FadeInUp delay={0.4}>
            <LearningVelocityChart />
          </FadeInUp>

          {/* Course Completion Doughnut */}
          <FadeInUp delay={0.5}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="card"
            >
              <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
                <Target className="w-5 h-5 text-primary-600" />
                Course Completion
              </h2>
              <div className="flex items-center justify-center">
                <div className="relative w-64 h-64">
                  <Doughnut data={completionData} options={chartOptions} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-3xl font-bold text-gray-900 dark:text-white">
                        {analytics?.completedCourses || 0}/{analytics?.totalCourses || 0}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </FadeInUp>
        </div>

        {/* Knowledge Mastery Heatmap */}
        <FadeInUp delay={0.6} className="mb-8">
          <KnowledgeMasteryHeatmap />
        </FadeInUp>

        {/* Performance Radar */}
        <FadeInUp delay={0.7} className="mb-8">
          <PerformanceRadarChart />
        </FadeInUp>

        {/* Badges Section */}
        <FadeInUp delay={0.8}>
          <div className="card mb-8">
            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-warning-600" />
              Badges Earned
            </h2>
            <div className="flex flex-wrap gap-3">
              {analytics?.badges?.length > 0 ? (
                analytics.badges.map((badge, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="badge-accent text-base px-4 py-2 cursor-pointer"
                  >
                    🏅 {badge}
                  </motion.span>
                ))
              ) : (
                <EmptyState
                  icon="🏅"
                  title="No badges yet"
                  description="Complete courses and achieve milestones to earn badges!"
                />
              )}
            </div>
          </div>
        </FadeInUp>

        {/* Course Progress */}
        <FadeInUp delay={0.9}>
          <div className="card">
            <h2 className="text-xl font-bold mb-6 text-gray-900 dark:text-white flex items-center gap-2">
              <Brain className="w-5 h-5 text-accent-600" />
              Your Courses
            </h2>
            
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map(i => <SkeletonProgress key={i} />)}
              </div>
            ) : progress?.length > 0 ? (
              <div className="space-y-4">
                {progress.map((p, idx) => (
                  <motion.div
                    key={p._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                  >
                    <ProgressCard
                      title={p.course?.title || 'Untitled Course'}
                      percentage={Math.round(p.completionPercentage || 0)}
                      description={`${p.completedLessons || 0} of ${p.totalLessons || 0} lessons completed`}
                      color={p.completionPercentage >= 75 ? 'success' : p.completionPercentage >= 50 ? 'primary' : 'warning'}
                      icon="📚"
                    />
                  </motion.div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon="📚"
                title="No courses yet"
                description="Start your learning journey by enrolling in a course!"
              />
            )}
          </div>
        </FadeInUp>
      </div>
    </div>
  );
};

export default StudentDashboard;
