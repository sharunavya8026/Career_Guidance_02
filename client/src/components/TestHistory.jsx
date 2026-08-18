import React from 'react';
import { useNavigate } from 'react-router-dom';
import HistoryCard from './HistoryCard';
import '../styles/TestHistory.css';

const TestHistory = ({ testHistory, onDelete, onClearAll, onViewAll }) => {
  const navigate = useNavigate();

  const handleCardClick = (history) => {
    navigate('/history-detail', { state: { history } });
  };

  if (!testHistory || testHistory.length === 0) {
    return (
      <div className="test-history-container">
        <div className="test-history-header">
          <h3>Your Test History</h3>
        </div>
        <div className="history-empty">
          <p>📝 No aptitude test history available.</p>
          <p>Complete your first assessment to see your results here.</p>
        </div>
      </div>
    );
  }

  const recentHistory = testHistory.slice(0, 5);
  const hasMore = testHistory.length > 5;

  return (
    <div className="test-history-container">
      <div className="test-history-header">
        <h3>Your Test History</h3>
        {hasMore && (
          <button className="view-all-btn" onClick={onViewAll}>
            View All
          </button>
        )}
      </div>

      <div className="history-list">
        {recentHistory.map((history) => (
          <HistoryCard
            key={history.id}
            history={history}
            onDelete={onDelete}
            onClick={() => handleCardClick(history)}
          />
        ))}
      </div>

      {testHistory.length > 0 && (
        <button className="clear-all-btn" onClick={onClearAll}>
          🗑️ Clear All History
        </button>
      )}
    </div>
  );
};

export default TestHistory;
