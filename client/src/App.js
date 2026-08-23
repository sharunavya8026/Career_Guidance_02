import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import AIRecommendationsPage from './pages/AIRecommendationsPage';
import CourseDetailsPage from './pages/CourseDetailsPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import AptitudePage from './pages/AptitudePage';
import HistoryPage from './pages/HistoryPage';
import HistoryDetailPage from './pages/HistoryDetailPage';
import CoursesPage from './pages/CoursesPage';
import CollegesPage from './pages/CollegesPage';
import ScholarshipsPage from './pages/ScholarshipsPage';
import RoadmapPage from './pages/RoadmapPage';
import StudyPage from './pages/StudyPage';
import ChatbotPage from './pages/ChatbotPage';
import AdminPage from './pages/AdminPage';
import CareerInterestTestPage from './pages/CareerInterestTestPage';
import ProtectedRoute from './components/ProtectedRoute';
import LatestNewsPage from './pages/LatestNewsPage';

function App() {
  return (
    <div>
      <nav style={styles.nav}>
        <Link to="/" style={styles.brandLink}>Career Advisor</Link>
      </nav>

      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
        <Route path="/aptitude" element={<ProtectedRoute><AptitudePage /></ProtectedRoute>} />
        <Route path="/history" element={<ProtectedRoute><HistoryPage /></ProtectedRoute>} />
        <Route path="/history-detail" element={<ProtectedRoute><HistoryDetailPage /></ProtectedRoute>} />
        <Route path="/courses" element={<ProtectedRoute><CoursesPage /></ProtectedRoute>} />
        <Route path="/ai-recommendations" element={<ProtectedRoute><AIRecommendationsPage /></ProtectedRoute>} />
        <Route path="/course-details/:id" element={<ProtectedRoute><CourseDetailsPage /></ProtectedRoute>} />
        <Route path="/colleges" element={<ProtectedRoute><CollegesPage /></ProtectedRoute>} />
        <Route path="/scholarships" element={<ProtectedRoute><ScholarshipsPage /></ProtectedRoute>} />
        <Route path="/roadmap" element={<ProtectedRoute><RoadmapPage /></ProtectedRoute>} />
        <Route path="/career-interest-test" element={<ProtectedRoute><CareerInterestTestPage /></ProtectedRoute>} />
        <Route path="/study" element={<ProtectedRoute><StudyPage /></ProtectedRoute>} />
        <Route path="/chatbot" element={<ProtectedRoute><ChatbotPage /></ProtectedRoute>} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/latest-news" element={<ProtectedRoute><LatestNewsPage /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: '16px 32px',
    background: '#f3f0ff',
    color: 'white',
    borderBottomLeftRadius: '20px',
    borderBottomRightRadius: '20px',
    marginBottom: '0',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
  },
  brandLink: {
    color: '#6366f1',
    textDecoration: 'none',
    fontSize: '16px',
    fontWeight: 'bold',
    marginLeft: 0,
  },
};

export default App;
