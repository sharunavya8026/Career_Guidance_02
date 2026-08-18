import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import '../styles/HistoryDetailPage.css';

const HistoryDetailPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const history = location.state?.history;

  if (!history) {
    return (
      <div className="history-detail-error">
        <h2>No test data found</h2>
        <button onClick={() => navigate('/aptitude')}>Go back to test</button>
      </div>
    );
  }

  // Use saved recommendations from history object
  const recommendations = {
    stream: history.stream || 'Science',
    degrees: history.degrees || [],
    careers: history.careers || [],
  };

  return (
    <div className="history-detail-container">
      <div className="history-detail-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h1>Test Results</h1>
        <p>
          Completed on{' '}
          {new Date(history.date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      <div className="history-detail-content">
        {/* Score Section */}
        <div className="detail-score-section">
          <div className="detail-score-circle">
            <span className="detail-score-value">{history.percentage}%</span>
          </div>
          <p className="detail-score-label">Overall Score</p>
        </div>

        {/* Recommendations Section */}
        <div className="detail-recommendations">
          <div className="rec-card">
            <p className="rec-label">Recommended Stream</p>
            <h3 className="rec-value">{recommendations.stream}</h3>
          </div>

          <div className="rec-card">
            <p className="rec-label">Recommended Degrees</p>
            <div className="rec-tags">
              {recommendations.degrees && recommendations.degrees.length > 0 ? (
                recommendations.degrees.map((degree, idx) => (
                  <span key={idx} className="rec-tag">
                    {degree}
                  </span>
                ))
              ) : (
                <span className="rec-tag">No degrees data available</span>
              )}
            </div>
          </div>

          <div className="rec-card">
            <p className="rec-label">Recommended Careers</p>
            <div className="rec-careers">
              {recommendations.careers && recommendations.careers.length > 0 ? (
                recommendations.careers.map((career, idx) => (
                  <p key={idx} className="rec-career-item">
                    • {career}
                  </p>
                ))
              ) : (
                <p className="rec-career-item">No careers data available</p>
              )}
            </div>
          </div>
        </div>

        {/* Strength Analysis Section */}
        {history.categoryScores && (
          <div className="detail-strength-section">
            <h2>Strength Analysis</h2>
            <div className="strength-items">
              {Object.entries(history.categoryScores).map(([category, score]) => {
                // Score is already a percentage (0-100)
                const percentage = Math.min(100, Math.max(0, score));
                return (
                  <div key={category} className="strength-item">
                    <div className="strength-header">
                      <h4>{category}</h4>
                      <span className="strength-score">{percentage}%</span>
                    </div>
                    <div className="strength-bar">
                      <div
                        className="strength-fill"
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="detail-actions">
          <button
            className="detail-action-btn primary"
            onClick={() => navigate('/aptitude')}
          >
            Retake Test
          </button>
          <button
            className="detail-action-btn secondary"
            onClick={() => navigate('/colleges')}
          >
            View Colleges
          </button>
          <button
            className="detail-action-btn secondary"
            onClick={() => navigate('/scholarships')}
          >
            View Scholarships
          </button>
        </div>
      </div>
    </div>
  );
};

export default HistoryDetailPage;
