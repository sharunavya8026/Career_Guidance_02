import React from 'react';
import { useNavigate } from 'react-router-dom';

function DashboardPage() {
  const navigate = useNavigate();

  const cards = [
    {
      title: 'Profile',
      description: 'Complete your profile to get personalized guidance.',
      icon: '👤',
      color: '#6366f1',
      lightColor: '#e0e7ff',
      path: '/profile',
    },
    {
      title: 'Recommended Courses',
      description: 'AI-powered course suggestions based on your interests.',
      icon: '🎓',
      color: '#6366f1',
      lightColor: '#e0e7ff',
      path: '/ai-recommendations',
    },
    {
      title: 'Nearby Government Colleges',
      description: 'Find top government colleges near you with all the details.',
      icon: '🏛️',
      color: '#6366f1',
      lightColor: '#e0e7ff',
      path: '/colleges',
    },
    {
      title: 'Scholarship Notifications',
      description: 'Get alerts on the latest scholarships and application deadlines.',
      icon: '🎁',
      color: '#10b981',
      lightColor: '#d1fae5',
      path: '/scholarships',
    },
    {
      title: 'Career Roadmap',
      description: 'Step-by-step guidance to help you plan your ideal career.',
      icon: '🗺️',
      color: '#f59e0b',
      lightColor: '#fef3c7',
      path: '/roadmap',
    },
    {
      title: 'Career Interest Test',
      description: 'Answer 10 questions about your subject interests and discover career paths that match your strengths and interests.',
      icon: '🧠',
      color: '#8b5cf6',
      lightColor: '#f3e8ff',
      path: '/career-interest-test',
    },
    {
      title: 'Latest Educational News',
      description: 'Stay updated with the latest education news and opportunities.',
      icon: '📰',
      color: '#ec4899',
      lightColor: '#fce7f3',
      path: '/latest-news',
    },
  ];

  return (
    <div style={styles.container}>
      {/* Welcome Section */}
      <div style={styles.welcomeSection}>
        <div style={styles.welcomeContent}>
          <h1 style={styles.welcomeHeading}>Welcome Back!</h1>
          <p style={styles.welcomeSubtitle}>Your journey to a successful future starts here.</p>
        </div>
        <div style={styles.illustration}>
          <div style={styles.decorativeElement1}></div>
          <div style={styles.decorativeElement2}></div>
        </div>
      </div>

      {/* Cards Grid */}
      <div style={styles.grid}>
        {cards.map((card) => (
          <div key={card.title} style={styles.card}>
            <div style={{ ...styles.iconContainer, backgroundColor: card.lightColor }}>
              <span style={styles.icon}>{card.icon}</span>
            </div>
            <h3 style={styles.cardTitle}>{card.title}</h3>
            <p style={styles.cardDescription}>{card.description}</p>
            <button
              style={{ ...styles.arrowButton, color: card.color }}
              onClick={() => navigate(card.path)}
            >
              →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '40px',
    fontFamily: 'Arial, sans-serif',
    background: 'linear-gradient(135deg, #f3f0ff 0%, #ede9fe 100%)',
    minHeight: '100vh',
  },
  welcomeSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '60px',
  },
  welcomeContent: {
    flex: 1,
  },
  welcomeHeading: {
    fontSize: '42px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: '0 0 12px 0',
  },
  welcomeSubtitle: {
    fontSize: '16px',
    color: '#6b7280',
    margin: 0,
  },
  illustration: {
    flex: 1,
    position: 'relative',
    height: '200px',
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  decorativeElement1: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.25), rgba(168, 85, 247, 0.1))',
    borderRadius: '50%',
    top: '-30px',
    right: '40px',
    opacity: 0.6,
  },
  decorativeElement2: {
    position: 'absolute',
    width: '120px',
    height: '120px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.15), transparent)',
    borderRadius: '50%',
    bottom: '60px',
    right: '20px',
    opacity: 0.4,
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
  },
  card: {
    padding: '24px 20px',
    borderRadius: '16px',
    border: '1px solid #e5e7eb',
    background: 'white',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.08)',
    transition: 'box-shadow 0.3s, transform 0.3s',
    cursor: 'pointer',
    position: 'relative',
    ':hover': {
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)',
      transform: 'translateY(-4px)',
    },
  },
  iconContainer: {
    width: '48px',
    height: '48px',
    borderRadius: '12px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '12px',
  },
  icon: {
    fontSize: '24px',
  },
  cardTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937',
    margin: '0 0 8px 0',
  },
  cardDescription: {
    fontSize: '13px',
    color: '#6b7280',
    margin: '0 0 16px 0',
    lineHeight: '1.5',
  },
  arrowButton: {
    fontSize: '28px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: 0,
    transition: 'transform 0.3s',
    ':hover': {
      transform: 'translateX(4px)',
    },
  },
};

export default DashboardPage;
