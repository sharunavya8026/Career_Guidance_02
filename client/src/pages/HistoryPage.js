import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/HistoryPage.css';

const HistoryPage = () => {
  const navigate = useNavigate();
  const [testHistory, setTestHistory] = useState(() => {
    const saved = localStorage.getItem('aptitudeTestHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this test result?')) {
      const updated = testHistory.filter((test) => test.id !== id);
      setTestHistory(updated);
      localStorage.setItem('aptitudeTestHistory', JSON.stringify(updated));
    }
  };

  const handleClearAll = () => {
    if (
      window.confirm(
        'Are you sure you want to delete all test history? This cannot be undone.'
      )
    ) {
      setTestHistory([]);
      localStorage.removeItem('aptitudeTestHistory');
    }
  };

  const handleViewDetails = (history) => {
    navigate('/history-detail', { state: { history } });
  };

  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#10b981';
    if (percentage >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="history-page-container">
      <div className="history-page-header">
        <button className="back-btn" onClick={() => navigate('/aptitude')}>
          ← Back to Test
        </button>
        <h1>Complete Test History</h1>
        <p>View all your aptitude test attempts and results</p>
      </div>

      {testHistory.length === 0 ? (
        <div className="history-empty-page">
          <div className="empty-icon">📝</div>
          <h2>No Test History</h2>
          <p>You haven't taken any aptitude tests yet.</p>
          <button
            className="start-test-btn"
            onClick={() => navigate('/aptitude')}
          >
            Take Your First Test
          </button>
        </div>
      ) : (
        <>
          <div className="history-stats">
            <div className="stat-card">
              <p className="stat-label">Total Tests</p>
              <p className="stat-value">{testHistory.length}</p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Average Score</p>
              <p className="stat-value">
                {Math.round(
                  testHistory.reduce((sum, t) => sum + t.percentage, 0) /
                    testHistory.length
                )}
                %
              </p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Best Score</p>
              <p className="stat-value">
                {Math.max(...testHistory.map((t) => t.percentage))}%
              </p>
            </div>
            <div className="stat-card">
              <p className="stat-label">Latest Recommendation</p>
              <p className="stat-value">{testHistory[0]?.stream}</p>
            </div>
          </div>

          <div className="history-items-grid">
            {testHistory.map((history) => (
              <div
                key={history.id}
                className="history-item-card"
                onClick={() => handleViewDetails(history)}
              >
                <div className="history-item-header">
                  <div
                    className="history-score-big"
                    style={{ borderColor: getScoreColor(history.percentage) }}
                  >
                    <span style={{ color: getScoreColor(history.percentage) }}>
                      {history.percentage}%
                    </span>
                  </div>
                  <button
                    className="history-item-delete"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(history.id);
                    }}
                  >
                    ✕
                  </button>
                </div>

                <div className="history-item-content">
                  <h3>Aptitude Test</h3>
                  <p className="history-item-date">
                    {new Date(history.date).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </p>
                  <p className="history-item-stream">
                    Recommended: <strong>{history.stream}</strong>
                  </p>
                </div>

                <div className="history-item-footer">
                  <span className="view-details-link">View Details →</span>
                </div>
              </div>
            ))}
          </div>

          <div className="history-page-footer">
            <button className="clear-all-page-btn" onClick={handleClearAll}>
              🗑️ Clear All History
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default HistoryPage;
