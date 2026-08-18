import React from 'react';
import { useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      {/* Hero Section */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>
            One-Stop Personalized<br />
            <span style={styles.heroBlue}>Career & Education</span> Advisor
          </h1>
          <p style={styles.heroDescription}>
            Discover the right career path, courses, colleges, scholarships, and study resources in one place.
          </p>
          <button style={styles.heroButton} onClick={() => navigate('/dashboard')}>
            Explore Now →
          </button>
        </div>
        <div style={styles.heroIllustration}>
          <div style={styles.illustrationShape1}></div>
          <div style={styles.illustrationShape2}></div>
          <div style={styles.illustrationShape3}></div>
        </div>
      </section>

      {/* Features Section */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Features</h2>
        <div style={styles.featuresGrid}>
          {[
            { title: 'Aptitude Test', desc: 'Assess your skills and discover your strengths.', icon: '📋', color: '#6366f1', path: '/aptitude' },
            { title: 'AI Recommendations', desc: 'Get personalized course and career suggestions.', icon: '🧠', color: '#6366f1', path: '/ai-recommendations' },
            { title: 'College Directory', desc: 'Find government colleges that match your goals.', icon: '🏛️', color: '#6366f1', path: '/colleges' },
            { title: 'Scholarships', desc: 'Explore and apply for the best scholarships.', icon: '🎓', color: '#10b981', path: '/scholarships' },
            { title: 'Career Roadmap', desc: 'Step-by-step guidance to achieve your dreams.', icon: '🗺️', color: '#f59e0b', path: '/roadmap' },
            { title: 'Study Materials', desc: 'Access resources to learn and grow.', icon: '📚', color: '#ec4899', path: '/study' },
          ].map((feature) => (
            <div key={feature.title} style={styles.featureCard} onClick={() => navigate(feature.path)}>
              <div style={{ ...styles.featureIcon, color: feature.color }}>
                {feature.icon}
              </div>
              <h3 style={styles.featureTitle}>{feature.title}</h3>
              <p style={styles.featureDesc}>{feature.desc}</p>
              <div style={{ color: feature.color, fontSize: '18px', cursor: 'pointer' }}>→</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section style={styles.aboutSection}>
        <div style={styles.aboutIcon}>👥</div>
        <div style={styles.aboutContent}>
          <h2 style={styles.aboutTitle}>About</h2>
          <p style={styles.aboutText}>
            Our platform uses AI to provide students with personalized career guidance, college information, scholarship opportunities, study materials, and aptitude assessments — all in one place. We aim to simplify your journey and help you make informed academic and career decisions with confidence.
          </p>
        </div>
      </section>

      {/* Voices Of Students */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Voices Of Students</h2>
        <div style={styles.testimonialsGrid}>
          {[
            { quote: 'The recommendations felt very personal and practical.', name: 'A Happy Student' },
            { quote: 'I found colleges and scholarships without confusion.', name: 'A Happy Student' },
          ].map((testimonial) => (
            <div key={testimonial.quote} style={styles.testimonialCard}>
              <div style={styles.quoteMark}>❝</div>
              <p style={styles.testimonialText}>{testimonial.quote}</p>
              <p style={styles.testimonialName}>– {testimonial.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section style={styles.contactSection}>
        <div style={styles.contactContent}>
          <div style={styles.contactIcon}>✉️</div>
          <div>
            <h2 style={styles.contactTitle}>Contact Us</h2>
            <p style={styles.contactText}>
              Email: <a href="mailto:support@careeradvisor.in" style={styles.contactLink}>support@careeradvisor.in</a>
            </p>
          </div>
        </div>
        <div style={styles.contactIllustration}>
          <div style={styles.contactShape1}></div>
          <div style={styles.contactShape2}></div>
        </div>
      </section>

      {/* Footer */}
      <footer style={styles.footer}>© 2026 Career Advisor. Built for Smart India Hackathon.</footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Arial, sans-serif',
    background: '#fafafa',
  },
  // Hero Section
  hero: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'linear-gradient(135deg, #f3f0ff 0%, #ede9fe 100%)',
    padding: '60px 40px',
    borderRadius: '20px',
    marginBottom: '60px',
    gap: '40px',
  },
  heroContent: {
    flex: 1,
  },
  heroTitle: {
    fontSize: '42px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: '0 0 20px 0',
    lineHeight: '1.3',
  },
  heroBlue: {
    color: '#6366f1',
  },
  heroDescription: {
    fontSize: '16px',
    color: '#6b7280',
    marginBottom: '24px',
    lineHeight: '1.6',
  },
  heroButton: {
    background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
    color: 'white',
    border: 'none',
    padding: '12px 28px',
    fontSize: '16px',
    fontWeight: 'bold',
    borderRadius: '25px',
    cursor: 'pointer',
    transition: 'transform 0.3s',
  },
  heroIllustration: {
    flex: 1,
    position: 'relative',
    height: '250px',
  },
  illustrationShape1: {
    position: 'absolute',
    width: '150px',
    height: '150px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent)',
    borderRadius: '50%',
    top: '20px',
    right: '30px',
  },
  illustrationShape2: {
    position: 'absolute',
    width: '100px',
    height: '100px',
    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.15), transparent)',
    borderRadius: '50%',
    bottom: '40px',
    right: '80px',
  },
  illustrationShape3: {
    position: 'absolute',
    width: '80px',
    height: '80px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.1), transparent)',
    borderRadius: '50%',
    top: '80px',
    right: '150px',
  },

  // Features Section
  section: {
    padding: '40px',
    marginBottom: '40px',
  },
  sectionTitle: {
    fontSize: '28px',
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1f2937',
    marginBottom: '10px',
    position: 'relative',
    paddingBottom: '15px',
  },
  featuresGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '20px',
    marginTop: '30px',
  },
  featureCard: {
    padding: '24px',
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    textAlign: 'center',
    transition: 'all 0.3s ease',
    cursor: 'pointer',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
  },
  featureIcon: {
    fontSize: '40px',
    marginBottom: '12px',
  },
  featureTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#1f2937',
    margin: '0 0 8px 0',
  },
  featureDesc: {
    fontSize: '14px',
    color: '#6b7280',
    margin: '0 0 16px 0',
    lineHeight: '1.5',
  },

  // About Section
  aboutSection: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '20px',
    padding: '40px',
    background: 'white',
    borderRadius: '12px',
    marginBottom: '40px',
  },
  aboutIcon: {
    fontSize: '48px',
    minWidth: '60px',
  },
  aboutContent: {
    flex: 1,
  },
  aboutTitle: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: '0 0 12px 0',
  },
  aboutText: {
    fontSize: '15px',
    color: '#6b7280',
    lineHeight: '1.6',
    margin: 0,
  },

  // Testimonials Section
  testimonialsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginTop: '30px',
  },
  testimonialCard: {
    padding: '24px',
    background: 'white',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
  },
  quoteMark: {
    fontSize: '36px',
    color: '#c7d2fe',
    marginBottom: '8px',
  },
  testimonialText: {
    fontSize: '15px',
    color: '#4b5563',
    fontStyle: 'italic',
    margin: '0 0 12px 0',
    lineHeight: '1.6',
  },
  testimonialName: {
    fontSize: '14px',
    color: '#6366f1',
    margin: 0,
    fontWeight: '500',
  },

  // Contact Section
  contactSection: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    background: 'linear-gradient(135deg, #c7d2fe 0%, #ddd6fe 100%)',
    padding: '40px',
    borderRadius: '12px',
    marginBottom: '40px',
    gap: '40px',
  },
  contactContent: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '16px',
  },
  contactIcon: {
    fontSize: '32px',
    minWidth: '50px',
  },
  contactTitle: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: '0 0 8px 0',
  },
  contactText: {
    fontSize: '15px',
    color: '#4b5563',
    margin: 0,
  },
  contactLink: {
    color: '#6366f1',
    textDecoration: 'none',
    fontWeight: '500',
  },
  contactIllustration: {
    position: 'relative',
    width: '120px',
    height: '120px',
  },
  contactShape1: {
    position: 'absolute',
    width: '100px',
    height: '100px',
    background: 'radial-gradient(circle, rgba(99, 102, 241, 0.2), transparent)',
    borderRadius: '50%',
    right: '0',
    bottom: '10px',
  },
  contactShape2: {
    position: 'absolute',
    width: '60px',
    height: '60px',
    background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15), transparent)',
    borderRadius: '50%',
    right: '40px',
    top: '10px',
  },

  // Footer
  footer: {
    background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
    color: 'white',
    textAlign: 'center',
    padding: '24px',
    fontSize: '14px',
  },
};

export default HomePage;
