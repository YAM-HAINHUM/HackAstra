import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900 dark:text-white">
            Smart Learning Platform 🚀
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Adaptive learning powered by AI. Track your progress, get personalized recommendations, and achieve your learning goals.
          </p>
          {!user ? (
            <div className="flex justify-center space-x-4">
              <Link to="/register" className="btn-primary text-lg px-8 py-3">
                Get Started
              </Link>
              <Link to="/login" className="btn-secondary text-lg px-8 py-3">
                Login
              </Link>
            </div>
          ) : (
            <Link
              to={user.role === 'student' ? '/student/dashboard' : '/mentor/dashboard'}
              className="btn-primary text-lg px-8 py-3 inline-block"
            >
              Go to Dashboard
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="card text-center">
            <div className="text-5xl mb-4">📊</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Track Progress</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Monitor your learning journey with detailed analytics and insights
            </p>
          </div>

          <div className="card text-center">
            <div className="text-5xl mb-4">🎯</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Adaptive Learning</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Content difficulty adjusts based on your performance
            </p>
          </div>

          <div className="card text-center">
            <div className="text-5xl mb-4">🏆</div>
            <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-white">Gamification</h3>
            <p className="text-gray-600 dark:text-gray-400">
              Earn points, badges, and maintain streaks to stay motivated
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-8 text-gray-900 dark:text-white">Features</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['📚 Course Management', '📝 Interactive Quizzes', '📈 Performance Analytics', '🤖 AI Recommendations', 
              '⏱️ Time Tracking', '🎓 Mentor Dashboard', '🌙 Dark Mode', '🔥 Streak System'].map((feature, idx) => (
              <div key={idx} className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow">
                <p className="text-sm font-medium text-gray-900 dark:text-white">{feature}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
