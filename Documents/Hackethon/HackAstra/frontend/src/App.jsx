import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import PageTransition from './components/PageTransition';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import MentorDashboard from './pages/MentorDashboard';
import CreateCourse from './pages/CreateCourse';
import EditCourse from './pages/EditCourse';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import LessonPlayer from './pages/LessonPlayer';

const PrivateRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }
  
  if (!user) return <Navigate to="/login" />;
  if (role && user.role !== role) return <Navigate to="/" />;
  
  return children;
};

function AppRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
        <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
        
        <Route path="/student/dashboard" element={
          <PrivateRoute role="student">
            <PageTransition><StudentDashboard /></PageTransition>
          </PrivateRoute>
        } />
        
        <Route path="/mentor/dashboard" element={
          <PrivateRoute role="mentor">
            <PageTransition><MentorDashboard /></PageTransition>
          </PrivateRoute>
        } />
        
        <Route path="/mentor/create-course" element={
          <PrivateRoute role="mentor">
            <PageTransition><CreateCourse /></PageTransition>
          </PrivateRoute>
        } />
        
        <Route path="/courses/:id/edit" element={
          <PrivateRoute role="mentor">
            <PageTransition><EditCourse /></PageTransition>
          </PrivateRoute>
        } />
        
        <Route path="/courses" element={
          <PrivateRoute>
            <PageTransition><Courses /></PageTransition>
          </PrivateRoute>
        } />
        
        <Route path="/courses/:id" element={
          <PrivateRoute>
            <PageTransition><CourseDetail /></PageTransition>
          </PrivateRoute>
        } />
        
        <Route path="/lessons/:id" element={
          <PrivateRoute role="student">
            <PageTransition><LessonPlayer /></PageTransition>
          </PrivateRoute>
        } />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
            <Navbar />
            <AppRoutes />
          </div>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
