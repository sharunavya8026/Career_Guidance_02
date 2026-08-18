import React, { useState } from 'react';
import '../styles/HistoryCard.css';

const HistoryCard = ({ history, onDelete, onClick }) => {
  const getScoreColor = (percentage) => {
    if (percentage >= 80) return '#10b981'; // Green
    if (percentage >= 60) return '#f59e0b'; // Orange
    return '#ef4444'; // Red
  };

  return (
    <div className="history-card" onClick={onClick}>
      <div className="history-card-content">
        <div className="history-score-circle" style={{ borderColor: getScoreColor(history.percentage) }}>
          <div className="history-score-text" style={{ color: getScoreColor(history.percentage) }}>
            {history.percentage}%
          </div>
        </div>

        <div className="history-card-info">
          <h4 className="history-card-title">Aptitude Test</h4>
          <p className="history-card-date">
            {new Date(history.date).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </p>
          <p className="history-card-stream">
            Recommended: <strong>{history.stream}</strong>
          </p>
        </div>

        <button
          className="history-delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            onDelete(history.id);
          }}
          title="Delete this test"
        >
          ✕
        </button>
      </div>

      <div className="history-card-arrow">→</div>
    </div>
  );
};

export default HistoryCard;
