import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';
import { Users, BookOpen, TrendingUp, Activity, Plus, Eye, Edit2 } from 'lucide-react';
import { analyticsAPI, courseAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { FadeIn, FadeInUp, StaggerContainer, StaggerItem, HoverScale } from '../components/AnimatedWrapper';
import StatCard from '../components/StatCard';
import StudentClusteringChart from '../components/charts/StudentClusteringChart';
import EngagementFunnelChart from '../components/charts/EngagementFunnelChart';
import { SkeletonStat, SkeletonChart, SkeletonCard } from '../components/SkeletonLoader';
import EmptyState from '../components/EmptyState';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const MentorDashboard = () => {
  const { user } = useAuth();
  const [analytics, setAnalytics] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [analyticsRes, coursesRes] = await Promise.all([
        analyticsAPI.getMentor(),
        courseAPI.getAll()
      ]);
      setAnalytics(analyticsRes.data.analytics);
      setCourses(coursesRes.data.courses);
    } catch (error) {
      console.error('Error fetching data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="mb-8">
          <div className="h-10 w-64 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[1, 2, 3].map(i => <SkeletonStat key={i} />)}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[1, 2].map(i => <SkeletonChart key={i} />)}
        </div>
      </div>
    );
  }

  const leaderboardData = {
    labels: analytics?.leaderboard?.map(s => s.name.split(' ')[0]) || [],
    datasets: [{
      label: 'Average Score (%)',
      data: analytics?.leaderboard?.map(s => s.averageScore) || [],
      backgroundColor: (context) => {
        const value = context.raw;
        if (value >= 80) return '#22c55e';
        if (value >= 60) return '#3b82f6';
        return '#f59e0b';
      },
      borderRadius: 8,
      borderSkipped: false,
    }]
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        padding: 12,
        titleFont: { size: 14 },
        bodyFont: { size: 13 },
        borderColor: 'rgba(255, 255, 255, 0.1)',
        borderWidth: 1,
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(0, 0, 0, 0.05)',
        },
        ticks: {
          font: { size: 11 }
        }
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: { size: 11 }
        }
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-purple-50/30 to-blue-50/30 dark:from-gray-950 dark:via-gray-900 dark:to-gray-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <FadeIn>
          <div className="mb-8">
            <motion.h1 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold mb-2 bg-gradient-to-r from-accent-600 to-primary-600 bg-clip-text text-transparent"
            >
              Mentor Dashboard
            </motion.h1>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor student progress and course performance
            </p>
          </div>
        </FadeIn>

        {/* Stats Grid */}
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8" staggerDelay={0.1}>
          <StaggerItem>
            <StatCard
              title="Total Students"
              value={analytics?.totalStudents || 0}
              icon={<Users className="w-6 h-6" />}
              color="primary"
              trend="up"
              trendValue="+12"
              gradient={true}
            />
          </StaggerItem>
          
          <StaggerItem>
            <StatCard
              title="Total Courses"
              value={analytics?.totalCourses || 0}
              icon={<BookOpen className="w-6 h-6" />}
              color="accent"
              gradient={true}
            />
          </StaggerItem>
          
          <StaggerItem>
            <StatCard
              title="Avg Completion"
              value={`${analytics?.averageCompletion?.toFixed(1) || 0}%`}
              icon={<TrendingUp className="w-6 h-6" />}
              color="success"
              trend="up"
              trendValue="+8.3%"
              gradient={true}
            />
          </StaggerItem>
        </StaggerContainer>

        {/* Analytics Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Student Clustering */}
          <FadeInUp delay={0.3}>
            <StudentClusteringChart />
          </FadeInUp>

          {/* Engagement Funnel */}
          <FadeInUp delay={0.4}>
            <EngagementFunnelChart />
          </FadeInUp>
        </div>

        {/* Top Performers Chart */}
        <FadeInUp delay={0.5} className="mb-8">
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary-600" />
                  Top Performers
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Students with highest average scores
                </p>
              </div>
            </div>
            
            {analytics?.leaderboard?.length > 0 ? (
              <div style={{ height: '300px' }}>
                <Bar data={leaderboardData} options={chartOptions} />
              </div>
            ) : (
              <EmptyState
                icon="📊"
                title="No student data yet"
                description="Student performance data will appear here once they start taking courses"
              />
            )}
          </div>
        </FadeInUp>

        {/* Courses Section */}
        <FadeInUp delay={0.6}>
          <div className="card">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-accent-600" />
                  Your Courses
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Manage and monitor your courses
                </p>
              </div>
              <Link to="/mentor/create-course">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="btn-accent flex items-center gap-2"
                >
                  <Plus className="w-4 h-4" />
                  Create Course
                </motion.button>
              </Link>
            </div>
            
            {courses?.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {courses.map((course, idx) => (
                  <motion.div
                    key={course._id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.05 }}
                    whileHover={{ y: -5 }}
                    className="card-hover group"
                  >
                    {/* Course Image Placeholder */}
                    <div className="h-40 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl mb-4 flex items-center justify-center text-white text-4xl font-bold">
                      {course.title.charAt(0)}
                    </div>
                    
                    {/* Course Info */}
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
                      {course.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
                      {course.description}
                    </p>
                    
                    {/* Course Meta */}
                    <div className="flex items-center justify-between mb-4">
                      <span className={`badge ${course.isPublished ? 'badge-success' : 'badge-warning'}`}>
                        {course.isPublished ? '✓ Published' : '⏳ Draft'}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {course.lessons?.length || 0} lessons
                      </span>
                    </div>
                    
                    {/* Actions */}
                    <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <Link to={`/courses/${course._id}`} className="flex-1">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full btn-secondary text-sm flex items-center justify-center gap-2"
                        >
                          <Eye className="w-4 h-4" />
                          View
                        </motion.button>
                      </Link>
                      <Link to={`/courses/${course._id}/edit`} className="flex-1">
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full btn-primary text-sm flex items-center justify-center gap-2"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </motion.button>
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon="📚"
                title="No courses yet"
                description="Create your first course to start teaching students"
                action={() => window.location.href = '/mentor/create-course'}
                actionLabel="Create Course"
              />
            )}
          </div>
        </FadeInUp>
      </div>
    </div>
  );
};

export default MentorDashboard;
