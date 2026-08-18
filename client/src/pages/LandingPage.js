import React from 'react';
import { useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();

  const handleStartJourney = () => {
    navigate('/login');
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <div style={styles.leftContent}>
          <div style={styles.badge}>
            <span style={styles.badgeIcon}>✨</span>
            <span>AI-Powered Career Intelligence</span>
          </div>

          <h1 style={styles.heading}>
            Your <span style={styles.careerText}>Career</span> <span style={styles.journeyText}>Journey</span> Reimagined
          </h1>

          <p style={styles.description}>
            Discover your perfect career path with our revolutionary AI that analyzes your unique potential and creates a personalized roadmap to success.
          </p>

          <button style={styles.button} onClick={handleStartJourney}>
            <span style={styles.buttonIcon}>⚡</span>
            Start Your Journey
          </button>
        </div>

        <div style={styles.rightContent}>
          <div style={styles.decorativeShape1}></div>
          <div style={styles.decorativeShape2}></div>
          <div style={styles.decorativeShape3}></div>
          <div style={styles.decorativeShape4}></div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    background: 'linear-gradient(135deg, #f3f0ff 0%, #ede9fe 50%, #ddd6fe 100%)',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    overflow: 'hidden',
    fontFamily: 'Arial, sans-serif',
  },
  content: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1200px',
    width: '100%',
    gap: '60px',
  },
  leftContent: {
    flex: 1,
    color: '#1f2937',
    zIndex: 2,
  },
  rightContent: {
    flex: 1,
    position: 'relative',
    height: '500px',
  },
  badge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'rgba(99, 102, 241, 0.15)',
    border: '1px solid rgba(99, 102, 241, 0.4)',
    padding: '8px 16px',
    borderRadius: '20px',
    marginBottom: '24px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6366f1',
  },
  badgeIcon: {
    fontSize: '18px',
  },
  heading: {
    fontSize: '64px',
    fontWeight: 'bold',
    lineHeight: '1.2',
    marginBottom: '24px',
    letterSpacing: '-1px',
    color: '#1f2937',
  },
  careerText: {
    color: '#6366f1',
    display: 'inline-block',
  },
  journeyText: {
    color: '#a855f7',
    display: 'inline-block',
  },
  description: {
    fontSize: '18px',
    lineHeight: '1.6',
    marginBottom: '32px',
    color: '#6b7280',
  },
  button: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    color: 'white',
    border: 'none',
    padding: '14px 32px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '30px',
    cursor: 'pointer',
    transition: 'transform 0.3s, box-shadow 0.3s',
    boxShadow: '0 8px 20px rgba(124, 58, 237, 0.3)',
  },
  buttonIcon: {
    fontSize: '18px',
  },
  // Decorative shapes
  decorativeShape1: {
    position: 'absolute',
    width: '200px',
    height: '200px',
    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
    borderRadius: '50%',
    top: '20%',
    right: '10%',
    opacity: 0.15,
    filter: 'blur(40px)',
  },
  decorativeShape2: {
    position: 'absolute',
    width: '150px',
    height: '150px',
    background: 'linear-gradient(135deg, #a855f7, #d946ef)',
    borderRadius: '50%',
    bottom: '15%',
    right: '5%',
    opacity: 0.1,
    filter: 'blur(30px)',
  },
  decorativeShape3: {
    position: 'absolute',
    width: '100px',
    height: '100px',
    background: '#7c3aed',
    borderRadius: '20px',
    top: '10%',
    right: '25%',
    opacity: 0.08,
    filter: 'blur(20px)',
    transform: 'rotate(45deg)',
  },
  decorativeShape4: {
    position: 'absolute',
    width: '120px',
    height: '120px',
    background: 'linear-gradient(135deg, #7c3aed 0%, #6366f1 100%)',
    borderRadius: '50%',
    bottom: '30%',
    right: '20%',
    opacity: 0.1,
    filter: 'blur(35px)',
  },
};

export default LandingPage;
