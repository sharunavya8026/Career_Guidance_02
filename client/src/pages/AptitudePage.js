import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/AptitudeTest.css';
import '../styles/AptitudeWithHistory.css';
import ResultPage from './ResultPage';
import TestHistory from '../components/TestHistory';
import { 
  getRecommendationByCategory, 
  getHighestCategory, 
  getCategoryPercentages 
} from '../data/careerRecommendations';

const questions = [
  // Logical Reasoning
  {
    id: 1,
    category: 'Logical Reasoning',
    text: 'Which subject do you enjoy most?',
    options: ['Mathematics', 'Science', 'Commerce', 'Arts'],
  },
  {
    id: 2,
    category: 'Logical Reasoning',
    text: 'How do you solve difficult problems?',
    options: ['Analytical thinking', 'Trial and error', 'Ask for help', 'Creative approach'],
  },
  {
    id: 3,
    category: 'Logical Reasoning',
    text: 'Do you enjoy puzzles?',
    options: ['Yes, always', 'Sometimes', 'Rarely', 'Never'],
  },
  {
    id: 4,
    category: 'Logical Reasoning',
    text: 'Which activity sounds interesting?',
    options: ['Coding', 'Writing', 'Design', 'Research'],
  },
  {
    id: 5,
    category: 'Logical Reasoning',
    text: 'What motivates you while learning?',
    options: ['Achievement', 'Curiosity', 'Competition', 'Recognition'],
  },

  // Technical Interest
  {
    id: 6,
    category: 'Technical Interest',
    text: 'Do you enjoy coding?',
    options: ['Absolutely', 'Yes', 'Not really', 'No'],
  },
  {
    id: 7,
    category: 'Technical Interest',
    text: 'Have you built any projects?',
    options: ['Multiple projects', 'A few projects', 'One project', 'None'],
  },
  {
    id: 8,
    category: 'Technical Interest',
    text: 'Which technology interests you?',
    options: ['AI/ML', 'Web Development', 'Mobile Apps', 'Cloud Computing'],
  },
  {
    id: 9,
    category: 'Technical Interest',
    text: 'Which software would you like to learn?',
    options: ['Python', 'Java', 'JavaScript', 'C++'],
  },
  {
    id: 10,
    category: 'Technical Interest',
    text: 'What excites you more?',
    options: ['Building products', 'Learning new tech', 'Problem-solving', 'Creating content'],
  },

  // Creativity
  {
    id: 11,
    category: 'Creativity',
    text: 'Do you like designing?',
    options: ['Very much', 'Yes', 'Sometimes', 'No'],
  },
  {
    id: 12,
    category: 'Creativity',
    text: 'Which activity do you prefer?',
    options: ['Graphic Design', 'UI/UX Design', 'Animation', 'Video Production'],
  },
  {
    id: 13,
    category: 'Creativity',
    text: 'How do you express ideas?',
    options: ['Visually', 'Verbally', 'Written', 'Through action'],
  },
  {
    id: 14,
    category: 'Creativity',
    text: 'Do you enjoy drawing?',
    options: ['Expert level', 'Good', 'Average', 'No'],
  },
  {
    id: 15,
    category: 'Creativity',
    text: 'Which creative task attracts you?',
    options: ['Brand Design', 'Web Design', 'Game Design', 'Fashion Design'],
  },

  // Communication & Leadership
  {
    id: 16,
    category: 'Communication & Leadership',
    text: 'Do you enjoy public speaking?',
    options: ['Very comfortable', 'Fairly comfortable', 'Somewhat nervous', 'Very nervous'],
  },
  {
    id: 17,
    category: 'Communication & Leadership',
    text: 'Can you lead a team?',
    options: ['Naturally', 'With experience', 'With difficulty', 'Prefer not to'],
  },
  {
    id: 18,
    category: 'Communication & Leadership',
    text: 'How do you resolve conflicts?',
    options: ['Direct conversation', 'Mediation', 'Avoidance', 'Authority intervention'],
  },

  // Personality
  {
    id: 19,
    category: 'Personality',
    text: 'What type of work environment do you prefer?',
    options: ['Fast-paced & challenging', 'Structured & organized', 'Creative & flexible', 'Collaborative & social'],
  },
  {
    id: 20,
    category: 'Personality',
    text: 'What is your dream career?',
    options: ['Entrepreneur', 'Specialist/Expert', 'Leader/Manager', 'Creator/Artist'],
  },
];

const AptitudePage = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState('intro'); // intro, test, results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [testHistory, setTestHistory] = useState([]);

  // Load test history from localStorage on component mount
  useEffect(() => {
    const saved = localStorage.getItem('aptitudeTestHistory');
    if (saved) {
      setTestHistory(JSON.parse(saved));
    }
  }, []);

  const handleStartTest = () => {
    setStage('test');
    setCurrentQuestion(0);
  };

  const handleSelectAnswer = (option) => {
    setAnswers({
      ...answers,
      [questions[currentQuestion].id]: option,
    });
  };

  const handleNext = () => {
    if (!answers[questions[currentQuestion].id]) {
      alert('Please select an option before proceeding');
      return;
    }
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateResults = () => {
    // Score calculation based on answers
    const scoreMap = {
      'Mathematics': 20, 'Analytical thinking': 18, 'Yes, always': 16, 'Coding': 20,
      'Achievement': 15, 'Absolutely': 18, 'Multiple projects': 20, 'AI/ML': 18,
      'Python': 16, 'Building products': 17, 'Very much': 16, 'Graphic Design': 15,
      'Visually': 14, 'Expert level': 15, 'Brand Design': 14, 'Very comfortable': 15,
      'Naturally': 17, 'Direct conversation': 14, 'Fast-paced & challenging': 16,
      'Entrepreneur': 18, 'Science': 18, 'Trial and error': 12, 'Sometimes': 12,
      'Writing': 14, 'Curiosity': 16, 'Yes': 14, 'A few projects': 15, 'Web Development': 16,
      'Java': 15, 'Problem-solving': 16, 'No': 12, 'UI/UX Design': 16, 'Animation': 14,
      'Verbally': 12, 'Good': 12, 'Web Design': 15, 'Fairly comfortable': 12,
      'With experience': 13, 'Mediation': 12, 'Structured & organized': 10,
      'Specialist/Expert': 14,
    };

    let totalScore = 0;
    let categoryScores = {
      'Logical Reasoning': 0,
      'Technical Interest': 0,
      'Creativity': 0,
      'Communication & Leadership': 0,
      'Personality': 0,
    };

    let categoryQuestionCounts = {
      'Logical Reasoning': 0,
      'Technical Interest': 0,
      'Creativity': 0,
      'Communication & Leadership': 0,
      'Personality': 0,
    };

    // Calculate raw scores for each category
    questions.forEach((q) => {
      const answer = answers[q.id];
      const score = scoreMap[answer] || 10;
      totalScore += score;
      categoryScores[q.category] += score;
      categoryQuestionCounts[q.category] += 1;
    });

    // Calculate average score per category (normalize by number of questions)
    Object.keys(categoryScores).forEach((category) => {
      const questionCount = categoryQuestionCounts[category];
      categoryScores[category] = Math.round((categoryScores[category] / (questionCount * 20)) * 100);
    });

    // Calculate overall percentage
    const maxScore = questions.length * 20;
    const percentage = Math.round((totalScore / maxScore) * 100);

    // Determine recommendations based on highest category
    const highestCategory = getHighestCategory(categoryScores);
    const recommendations = getRecommendationByCategory(highestCategory.category);

    return {
      percentage,
      categoryScores, // Now contains percentages 0-100
      highestCategory: highestCategory.category,
      stream: recommendations.stream,
      degrees: recommendations.degrees,
      careers: recommendations.careers,
    };
  };

  const handleSubmit = async () => {
    if (!answers[questions[currentQuestion].id]) {
      alert('Please select an option before submitting');
      return;
    }

    setLoading(true);
    
    // Simulate AI analysis delay
    setTimeout(() => {
      const calculatedResults = calculateResults();
      
      // Save complete results to localStorage
      const newTestResult = {
        id: Date.now().toString(),
        date: new Date().toISOString(),
        percentage: calculatedResults.percentage,
        stream: calculatedResults.stream,
        highestCategory: calculatedResults.highestCategory,
        categoryScores: calculatedResults.categoryScores,
        degrees: calculatedResults.degrees,
        careers: calculatedResults.careers,
      };
      
      const updatedHistory = [newTestResult, ...testHistory];
      setTestHistory(updatedHistory);
      localStorage.setItem('aptitudeTestHistory', JSON.stringify(updatedHistory));
      
      setResults(calculatedResults);
      setLoading(false);
      setStage('results');
    }, 2000);
  };

  const handleDeleteHistory = (id) => {
    const updated = testHistory.filter((test) => test.id !== id);
    setTestHistory(updated);
    localStorage.setItem('aptitudeTestHistory', JSON.stringify(updated));
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear all test history?')) {
      setTestHistory([]);
      localStorage.removeItem('aptitudeTestHistory');
    }
  };

  const handleViewAll = () => {
    navigate('/history');
  };

  if (stage === 'intro') {
    return (
      <div className="aptitude-page-with-history">
        <div className="aptitude-main-content">
          <IntroPage onStart={handleStartTest} />
        </div>
        <div className="aptitude-sidebar">
          <TestHistory
            testHistory={testHistory}
            onDelete={handleDeleteHistory}
            onClearAll={handleClearHistory}
            onViewAll={handleViewAll}
          />
        </div>
      </div>
    );
  }

  if (stage === 'test') {
    return (
      <div className="aptitude-page-with-history">
        <div className="aptitude-main-content">
          <div className="aptitude-container">
            <div className="aptitude-header">
              <h1>AI Aptitude Assessment</h1>
              <p>Answer questions to discover your strengths and ideal career path</p>
            </div>

            <div className="test-container">
              <div className="progress-section">
                <div className="progress-info">
                  <span className="question-count">Question {currentQuestion + 1} of {questions.length}</span>
                  <span className="category-badge">{questions[currentQuestion].category}</span>
                </div>
                <div className="progress-bar">
                  <div 
                    className="progress-fill" 
                    style={{width: `${((currentQuestion + 1) / questions.length) * 100}%`}}
                  ></div>
                </div>
              </div>

              <div className="question-card">
                <h2>{questions[currentQuestion].text}</h2>
                <div className="options-group">
                  {questions[currentQuestion].options.map((option, idx) => (
                    <label key={idx} className="option-label">
                      <input
                        type="radio"
                        name="option"
                        value={option}
                        checked={answers[questions[currentQuestion].id] === option}
                        onChange={() => handleSelectAnswer(option)}
                      />
                      <span className="option-text">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="navigation-buttons">
                <button 
                  onClick={handlePrevious} 
                  disabled={currentQuestion === 0}
                  className="nav-button prev-button"
                >
                  ← Previous
                </button>
                
                {currentQuestion === questions.length - 1 ? (
                  <button 
                    onClick={handleSubmit}
                    className="nav-button submit-button"
                  >
                    Submit
                  </button>
                ) : (
                  <button 
                    onClick={handleNext}
                    className="nav-button next-button"
                  >
                    Next →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
        <div className="aptitude-sidebar">
          <TestHistory
            testHistory={testHistory}
            onDelete={handleDeleteHistory}
            onClearAll={handleClearHistory}
            onViewAll={handleViewAll}
          />
        </div>
      </div>
    );
  }

  if (stage === 'results' && results) {
    return <ResultPage results={results} onRetake={() => {
      setStage('intro');
      setCurrentQuestion(0);
      setAnswers({});
      setResults(null);
    }} />;
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="loading-text">AI is analyzing your answers...</p>
      </div>
    );
  }

  return null;
};

const IntroPage = ({ onStart }) => {
  return (
    <div className="aptitude-container">
      <div className="intro-header">
        <h1>AI Aptitude Assessment</h1>
        <p>Answer a few questions to discover your strengths, interests, and the most suitable career path.</p>
      </div>

      <div className="info-cards">
        <div className="info-card">
          <div className="info-icon">📋</div>
          <div className="info-content">
            <h3>20 Questions</h3>
            <p>Comprehensive assessment</p>
          </div>
        </div>
        <div className="info-card">
          <div className="info-icon">⏱️</div>
          <div className="info-content">
            <h3>10 Minutes</h3>
            <p>Quick to complete</p>
          </div>
        </div>
        <div className="info-card">
          <div className="info-icon">🤖</div>
          <div className="info-content">
            <h3>AI Powered</h3>
            <p>Smart analysis</p>
          </div>
        </div>
      </div>

      <button onClick={onStart} className="start-button">
        Start Test
      </button>
    </div>
  );
};

export default AptitudePage;
