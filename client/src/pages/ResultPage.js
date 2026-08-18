import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/ResultPage.css';

const ResultPage = ({ results, onRetake }) => {
  const navigate = useNavigate();

  // Use the pre-calculated recommendations from the results object
  const recommendations = {
    stream: results.stream,
    degrees: results.degrees,
    careers: results.careers,
  };

  // Convert categoryScores to strength display format
  const strengths = Object.entries(results.categoryScores)
    .map(([category, percentage]) => ({
      name: category,
      percentage: Math.min(100, Math.max(0, percentage)), // Ensure 0-100 range
    }))
    .sort((a, b) => b.percentage - a.percentage);

  return (
    <div className="result-container">
      {/* Congratulations Section */}
      <div className="congrats-section">
        <h1>🎉 Congratulations!</h1>
        <p>Your Aptitude Analysis is Complete</p>
      </div>

      {/* Score Card */}
      <div className="score-card">
        <div className="score-content">
          <p className="score-label">Overall Score</p>
          <h2 className="score-value">{results.percentage}%</h2>
        </div>
      </div>

      {/* Recommendations */}
      <div className="recommendations-section">
        <div className="recommendation-card">
          <p className="rec-label">Recommended Stream</p>
          <h3 className="rec-value">{recommendations.stream}</h3>
        </div>

        <div className="recommendation-card">
          <p className="rec-label">Recommended Degrees</p>
          <div className="degrees-list">
            {recommendations.degrees.map((degree, idx) => (
              <span key={idx} className="degree-tag">{degree}</span>
            ))}
          </div>
        </div>

        <div className="recommendation-card">
          <p className="rec-label">Recommended Careers</p>
          <div className="careers-list">
            {recommendations.careers.map((career, idx) => (
              <span key={idx} className="career-item">• {career}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Strength Analysis */}
      <div className="strength-section">
        <h2>Strength Analysis</h2>
        <div className="strength-cards">
          {strengths.map((strength, idx) => (
            <div key={idx} className="strength-card">
              <div className="strength-header">
                <h4>{strength.name}</h4>
                <span className="strength-percent">{strength.percentage}%</span>
              </div>
              <div className="strength-bar">
                <div 
                  className="strength-fill" 
                  style={{width: `${strength.percentage}%`}}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Steps */}
      <div className="next-steps-section">
        <h2>Next Steps</h2>
        <div className="next-steps-cards">
          <div className="step-card">
            <div className="step-icon">🗺️</div>
            <h4>View Career Roadmap</h4>
            <p>Step-by-step guidance to achieve your dreams</p>
            <button onClick={() => navigate('/roadmap')} className="step-button">
              Explore →
            </button>
          </div>

          <div className="step-card">
            <div className="step-icon">🏫</div>
            <h4>Nearby Government Colleges</h4>
            <p>Find colleges that match your stream</p>
            <button onClick={() => navigate('/colleges')} className="step-button">
              Search →
            </button>
          </div>

          <div className="step-card">
            <div className="step-icon">💰</div>
            <h4>Available Scholarships</h4>
            <p>Explore funding opportunities</p>
            <button onClick={() => navigate('/scholarships')} className="step-button">
              Apply →
            </button>
          </div>

          <div className="step-card">
            <div className="step-icon">📚</div>
            <h4>Study Materials</h4>
            <p>Access resources to prepare better</p>
            <button onClick={() => navigate('/study')} className="step-button">
              Learn →
            </button>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="action-buttons">
        <button onClick={() => navigate('/colleges')} className="action-button primary">
          View Colleges
        </button>
        <button onClick={() => navigate('/scholarships')} className="action-button secondary">
          View Scholarships
        </button>
        <button className="action-button secondary">
          Download Report
        </button>
        <button onClick={onRetake} className="action-button secondary">
          Retake Test
        </button>
        <button onClick={() => navigate('/dashboard')} className="action-button outline">
          Back to Dashboard
        </button>
      </div>
    </div>
  );
};

export default ResultPage;
