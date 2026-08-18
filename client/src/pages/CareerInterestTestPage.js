import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const questions = [
  {
    question: 'Which subject did you enjoy studying the most in 12th?',
    options: [
      { label: 'Mathematics', scores: { 'Software Development': 3, 'AI & Machine Learning': 3, 'Data Science / Analytics': 3, 'Engineering / Core Science': 2 } },
      { label: 'Physics', scores: { 'Engineering / Core Science': 3, 'AI & Machine Learning': 2, 'Software Development': 1 } },
      { label: 'Chemistry', scores: { 'Engineering / Core Science': 3, 'Medicine / Healthcare / Life Science': 2 } },
      { label: 'Biology', scores: { 'Medicine / Healthcare / Life Science': 4, 'Design / Creative Fields': 1 } },
      { label: 'Computer Science', scores: { 'Software Development': 4, 'AI & Machine Learning': 4, 'Data Science / Analytics': 3 } },
      { label: 'Commerce / Accountancy', scores: { 'Commerce / Finance': 4, 'Business / Management': 3 } },
      { label: 'Economics', scores: { 'Commerce / Finance': 3, 'Business / Management': 3, 'Data Science / Analytics': 1 } },
      { label: 'English / Languages', scores: { 'Design / Creative Fields': 3, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'Which kind of problem do you enjoy solving most?',
    options: [
      { label: 'Logical puzzles and coding challenges', scores: { 'Software Development': 4, 'AI & Machine Learning': 4, 'Data Science / Analytics': 3 } },
      { label: 'Physics and scientific experiments', scores: { 'Engineering / Core Science': 4, 'Medicine / Healthcare / Life Science': 2 } },
      { label: 'Business strategy and market trends', scores: { 'Business / Management': 4, 'Commerce / Finance': 3 } },
      { label: 'Creative projects and design work', scores: { 'Design / Creative Fields': 4, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'Which subject combination feels most natural to you?',
    options: [
      { label: 'Mathematics + Computer Science', scores: { 'Software Development': 4, 'AI & Machine Learning': 4, 'Data Science / Analytics': 4 } },
      { label: 'Physics + Chemistry + Mathematics', scores: { 'Engineering / Core Science': 4, 'AI & Machine Learning': 2 } },
      { label: 'Biology + Chemistry', scores: { 'Medicine / Healthcare / Life Science': 4, 'Engineering / Core Science': 1 } },
      { label: 'Economics + Commerce + Business Studies', scores: { 'Commerce / Finance': 4, 'Business / Management': 4 } },
      { label: 'Art + Design + Media / Communication', scores: { 'Design / Creative Fields': 4, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'How do you prefer learning?',
    options: [
      { label: 'Hands-on coding and building projects', scores: { 'Software Development': 4, 'AI & Machine Learning': 3 } },
      { label: 'Lab work and scientific analysis', scores: { 'Engineering / Core Science': 4, 'Medicine / Healthcare / Life Science': 3 } },
      { label: 'Case studies and practical business decisions', scores: { 'Business / Management': 4, 'Commerce / Finance': 4 } },
      { label: 'Creative thinking and visual expression', scores: { 'Design / Creative Fields': 4, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'Which technology or field interests you most?',
    options: [
      { label: 'Artificial Intelligence and machine learning', scores: { 'AI & Machine Learning': 5, 'Software Development': 3, 'Data Science / Analytics': 3 } },
      { label: 'Data analysis and statistics', scores: { 'Data Science / Analytics': 5, 'Software Development': 2, 'Commerce / Finance': 2 } },
      { label: 'Robotics or electronics', scores: { 'Engineering / Core Science': 5, 'AI & Machine Learning': 2, 'Software Development': 1 } },
      { label: 'Digital marketing or business growth', scores: { 'Business / Management': 4, 'Commerce / Finance': 3 } },
      { label: 'Design, media or communication', scores: { 'Design / Creative Fields': 5, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'Which activity makes you feel most engaged?',
    options: [
      { label: 'Developing apps or software tools', scores: { 'Software Development': 5, 'AI & Machine Learning': 2 } },
      { label: 'Researching health, biology, or life sciences', scores: { 'Medicine / Healthcare / Life Science': 5, 'Engineering / Core Science': 2 } },
      { label: 'Analyzing numbers and trends', scores: { 'Data Science / Analytics': 5, 'Commerce / Finance': 3 } },
      { label: 'Planning events, campaigns, or teams', scores: { 'Business / Management': 5, 'Commerce / Finance': 3 } },
      { label: 'Creating visuals, content, or brand ideas', scores: { 'Design / Creative Fields': 5, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'If given a choice, which study environment would you pick?',
    options: [
      { label: 'Computer lab with coding assignments', scores: { 'Software Development': 5, 'AI & Machine Learning': 4, 'Data Science / Analytics': 3 } },
      { label: 'Science lab with experiments', scores: { 'Engineering / Core Science': 4, 'Medicine / Healthcare / Life Science': 3 } },
      { label: 'Finance or business case discussions', scores: { 'Commerce / Finance': 4, 'Business / Management': 4 } },
      { label: 'Creative studio with presentations and design', scores: { 'Design / Creative Fields': 5, 'Business / Management': 1 } },
    ],
  },
  {
    question: 'Which kind of future learning excites you the most?',
    options: [
      { label: 'Robotics, AI, or advanced software systems', scores: { 'AI & Machine Learning': 5, 'Software Development': 4, 'Engineering / Core Science': 2 } },
      { label: 'Medical science or public health', scores: { 'Medicine / Healthcare / Life Science': 5, 'Engineering / Core Science': 1 } },
      { label: 'Finance, banking, or entrepreneurship', scores: { 'Commerce / Finance': 5, 'Business / Management': 5 } },
      { label: 'Art, animation, UX, or communication design', scores: { 'Design / Creative Fields': 5, 'Business / Management': 1 } },
      { label: 'Research and data-driven decision making', scores: { 'Data Science / Analytics': 5, 'Software Development': 2 } },
    ],
  },
  {
    question: 'Which pairing best matches your strengths?',
    options: [
      { label: 'Mathematics + Technology + Logic', scores: { 'Software Development': 4, 'AI & Machine Learning': 4, 'Data Science / Analytics': 4 } },
      { label: 'Biology + Health + Research', scores: { 'Medicine / Healthcare / Life Science': 5, 'Engineering / Core Science': 1 } },
      { label: 'Economics + Finance + Communication', scores: { 'Commerce / Finance': 4, 'Business / Management': 4 } },
      { label: 'Design + Creativity + Storytelling', scores: { 'Design / Creative Fields': 5, 'Business / Management': 1 } },
      { label: 'Science + Innovation + Practical application', scores: { 'Engineering / Core Science': 5, 'AI & Machine Learning': 2 } },
    ],
  },
  {
    question: 'If you had to choose a career path after 12th, which would you lean toward?',
    options: [
      { label: 'Software engineer or app developer', scores: { 'Software Development': 5, 'AI & Machine Learning': 3 } },
      { label: 'Data scientist or analyst', scores: { 'Data Science / Analytics': 5, 'AI & Machine Learning': 3, 'Software Development': 2 } },
      { label: 'Engineer or scientist', scores: { 'Engineering / Core Science': 5, 'AI & Machine Learning': 2 } },
      { label: 'Doctor, healthcare professional, or biotech role', scores: { 'Medicine / Healthcare / Life Science': 5, 'Engineering / Core Science': 1 } },
      { label: 'Business leader, finance expert, or entrepreneur', scores: { 'Business / Management': 5, 'Commerce / Finance': 5 } },
      { label: 'Designer, creator, or media professional', scores: { 'Design / Creative Fields': 5, 'Business / Management': 1 } },
    ],
  },
];

const scoredAreas = [
  'Software Development',
  'AI & Machine Learning',
  'Data Science / Analytics',
  'Engineering / Core Science',
  'Medicine / Healthcare / Life Science',
  'Commerce / Finance',
  'Business / Management',
  'Design / Creative Fields',
];

const groupOptions = [
  {
    id: 'group1',
    title: 'Group 1',
    subtitle: 'Computer Science + Biology',
    subjects: ['Tamil / First Language', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Computer Science', 'Biology'],
    accent: '#6366f1',
  },
  {
    id: 'group2',
    title: 'Group 2',
    subtitle: 'Computer Science + Mathematics',
    subjects: ['Tamil / First Language', 'English', 'Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
    accent: '#8b5cf6',
  },
  {
    id: 'group3',
    title: 'Group 3',
    subtitle: 'Commerce + Business Mathematics',
    subjects: ['Tamil / First Language', 'English', 'Accountancy', 'Commerce', 'Economics', 'Business Mathematics'],
    accent: '#10b981',
  },
  {
    id: 'group4',
    title: 'Group 4',
    subtitle: 'Commerce + Computer Applications',
    subjects: ['Tamil / First Language', 'English', 'Accountancy', 'Commerce', 'Economics', 'Computer Applications'],
    accent: '#f59e0b',
  },
  {
    id: 'group5',
    title: 'Group 5',
    subtitle: 'Commerce + English',
    subjects: ['Tamil / First Language', 'English', 'Accountancy', 'Commerce', 'Economics', 'Business Studies'],
    accent: '#ec4899',
  },
];

const courseCatalog = {
  group1: [
    {
      name: 'B.Tech Computer Science',
      interestAreas: ['Software Development', 'AI & Machine Learning', 'Data Science / Analytics'],
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      explanation: 'Strong technical fit for students who enjoy programming, logic, and computational problem solving.',
    },
    {
      name: 'B.Sc Computer Science',
      interestAreas: ['Software Development', 'AI & Machine Learning', 'Data Science / Analytics'],
      subjects: ['Mathematics', 'Computer Science', 'Physics'],
      explanation: 'A focused course for students interested in coding, software systems, and digital innovation.',
    },
    {
      name: 'B.Sc Data Science',
      interestAreas: ['Data Science / Analytics', 'AI & Machine Learning'],
      subjects: ['Mathematics', 'Computer Science', 'Physics'],
      explanation: 'Best for students who enjoy numbers, data patterns, analytics, and intelligent systems.',
    },
    {
      name: 'B.Sc Biotechnology',
      interestAreas: ['Medicine / Healthcare / Life Science', 'Engineering / Core Science'],
      subjects: ['Biology', 'Chemistry', 'Physics'],
      explanation: 'A suitable option if scientific experimentation and life sciences are a strong interest area.',
    },
    {
      name: 'B.Sc Bioinformatics',
      interestAreas: ['Medicine / Healthcare / Life Science', 'AI & Machine Learning'],
      subjects: ['Biology', 'Computer Science', 'Mathematics'],
      explanation: 'Useful for students combining biological knowledge with computing and data-driven analysis.',
    },
  ],
  group2: [
    {
      name: 'B.Tech CSE',
      interestAreas: ['Software Development', 'AI & Machine Learning', 'Data Science / Analytics'],
      subjects: ['Mathematics', 'Physics', 'Chemistry', 'Computer Science'],
      explanation: 'A strong match for students interested in software engineering, AI, and computing fundamentals.',
    },
    {
      name: 'BCA',
      interestAreas: ['Software Development', 'Data Science / Analytics'],
      subjects: ['Mathematics', 'Computer Science'],
      explanation: 'Ideal for students seeking a practical and application-focused computer science path.',
    },
    {
      name: 'B.Sc Computer Science',
      interestAreas: ['Software Development', 'AI & Machine Learning'],
      subjects: ['Mathematics', 'Computer Science', 'Physics'],
      explanation: 'Well-suited to students with a strong aptitude in mathematics and software logic.',
    },
    {
      name: 'B.Sc Information Technology',
      interestAreas: ['Software Development', 'Data Science / Analytics'],
      subjects: ['Mathematics', 'Computer Science', 'Physics'],
      explanation: 'A practical technology program for students interested in application and systems work.',
    },
    {
      name: 'B.Tech AI & Data Science',
      interestAreas: ['AI & Machine Learning', 'Data Science / Analytics'],
      subjects: ['Mathematics', 'Computer Science', 'Physics'],
      explanation: 'Strongly recommended when mathematical thinking and computational interest align strongly.',
    },
  ],
  group3: [
    {
      name: 'B.Com',
      interestAreas: ['Commerce / Finance', 'Business / Management'],
      subjects: ['Accountancy', 'Commerce', 'Economics', 'Business Mathematics'],
      explanation: 'A strong general commerce program for students who enjoy business, finance, and economic decision making.',
    },
    {
      name: 'B.Com Accounting & Finance',
      interestAreas: ['Commerce / Finance', 'Business / Management'],
      subjects: ['Accountancy', 'Economics', 'Business Mathematics'],
      explanation: 'A focused course for students with interest in accounting, finance, and market systems.',
    },
    {
      name: 'BBA',
      interestAreas: ['Business / Management', 'Commerce / Finance'],
      subjects: ['Accountancy', 'Commerce', 'Economics'],
      explanation: 'Recommended when leadership, business operations, and strategic planning are strong interests.',
    },
    {
      name: 'BBA Finance',
      interestAreas: ['Commerce / Finance', 'Business / Management'],
      subjects: ['Accountancy', 'Economics', 'Business Mathematics'],
      explanation: 'Best for students who prefer financial analysis, planning, and business strategy.',
    },
    {
      name: 'Business Analytics',
      interestAreas: ['Data Science / Analytics', 'Commerce / Finance'],
      subjects: ['Business Mathematics', 'Economics', 'Accountancy'],
      explanation: 'A good fit for students who enjoy statistics, business decisions, and structured analysis.',
    },
  ],
  group4: [
    {
      name: 'BCA',
      interestAreas: ['Software Development', 'Data Science / Analytics'],
      subjects: ['Computer Applications', 'Accountancy', 'Economics'],
      explanation: 'A practical technology-oriented course for students who can combine commerce knowledge with IT skills.',
    },
    {
      name: 'B.Com Computer Applications',
      interestAreas: ['Commerce / Finance', 'Software Development'],
      subjects: ['Computer Applications', 'Accountancy', 'Commerce'],
      explanation: 'Useful for students who want technology and commerce together in a business-focused pathway.',
    },
    {
      name: 'B.Sc Computer Science',
      interestAreas: ['Software Development', 'AI & Machine Learning'],
      subjects: ['Computer Applications', 'Mathematics', 'Economics'],
      explanation: 'Recommended when the student shows technology-driven interest alongside commerce strengths.',
    },
    {
      name: 'BBA',
      interestAreas: ['Business / Management', 'Commerce / Finance'],
      subjects: ['Accountancy', 'Commerce', 'Economics'],
      explanation: 'Suitable where business acumen and management interest are significant.',
    },
    {
      name: 'B.Com',
      interestAreas: ['Commerce / Finance', 'Business / Management'],
      subjects: ['Accountancy', 'Commerce', 'Economics'],
      explanation: 'A flexible commerce degree that suits strong business and financial aptitude.',
    },
  ],
  group5: [
    {
      name: 'B.Com',
      interestAreas: ['Commerce / Finance', 'Business / Management'],
      subjects: ['English', 'Accountancy', 'Commerce', 'Economics'],
      explanation: 'A strong choice when the student is comfortable with commerce fundamentals and communication.',
    },
    {
      name: 'BBA',
      interestAreas: ['Business / Management', 'Commerce / Finance'],
      subjects: ['English', 'Commerce', 'Economics'],
      explanation: 'Best when leadership, communication, and management interest stand out in the profile.',
    },
    {
      name: 'B.A English',
      interestAreas: ['Design / Creative Fields', 'Business / Management'],
      subjects: ['English', 'Economics', 'Commerce'],
      explanation: 'Well aligned with students who enjoy language, expression, and social communication.',
    },
    {
      name: 'B.A Journalism / Mass Communication',
      interestAreas: ['Design / Creative Fields', 'Business / Management'],
      subjects: ['English', 'Commerce', 'Economics'],
      explanation: 'Suitable for students who prefer communication, public speaking, and media-related careers.',
    },
    {
      name: 'BMS',
      interestAreas: ['Business / Management', 'Commerce / Finance'],
      subjects: ['English', 'Accountancy', 'Economics'],
      explanation: 'Good for students with interest in management, planning, and business operations.',
    },
  ],
};

const areaEmojis = {
  'Software Development': '💻',
  'AI & Machine Learning': '🤖',
  'Data Science / Analytics': '📊',
  'Engineering / Core Science': '⚙️',
  'Medicine / Healthcare / Life Science': '🩺',
  'Commerce / Finance': '💰',
  'Business / Management': '📈',
  'Design / Creative Fields': '🎨',
};

function CareerInterestTestPage() {
  const navigate = useNavigate();
  const [currentStage, setCurrentStage] = useState('questions');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState(Array(questions.length).fill(null));
  const [selectedGroup, setSelectedGroup] = useState('');
  const [marksBySubject, setMarksBySubject] = useState({});
  const [error, setError] = useState('');

  const currentQuestion = questions[currentIndex];
  const selectedOptionIndex = selectedAnswers[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;

  const interestScoreMap = useMemo(() => {
    const scoreMap = Object.fromEntries(scoredAreas.map((area) => [area, 0]));

    selectedAnswers.forEach((selectedOption, index) => {
      if (selectedOption === null) return;
      const optionScores = questions[index].options[selectedOption].scores;
      Object.entries(optionScores).forEach(([area, value]) => {
        scoreMap[area] = (scoreMap[area] || 0) + value;
      });
    });

    const maxScore = Math.max(...Object.values(scoreMap), 1);

    return Object.fromEntries(
      scoredAreas.map((area) => [area, Math.min(99, Math.round((scoreMap[area] / maxScore) * 100))])
    );
  }, [selectedAnswers]);

  const interestResults = useMemo(() => {
    return scoredAreas
      .map((area) => ({ area, percent: interestScoreMap[area] }))
      .sort((a, b) => b.percent - a.percent)
      .slice(0, 3);
  }, [interestScoreMap]);

  const handleSelect = (optionIndex) => {
    const updated = [...selectedAnswers];
    updated[currentIndex] = optionIndex;
    setSelectedAnswers(updated);
    setError('');
  };

  const handleNext = () => {
    if (selectedOptionIndex === null || selectedOptionIndex === undefined) {
      setError('Please select an answer before continuing.');
      return;
    }

    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
      setError('');
      return;
    }

    setCurrentStage('group');
  };

  const handlePrevious = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
    setError('');
  };

  const handleRetake = () => {
    setCurrentStage('questions');
    setCurrentIndex(0);
    setSelectedAnswers(Array(questions.length).fill(null));
    setSelectedGroup('');
    setMarksBySubject({});
    setError('');
  };

  const handleGroupSelect = (groupId) => {
    setSelectedGroup(groupId);
    setMarksBySubject({});
    setError('');
    setCurrentStage('marks');
  };

  const groupDetails = groupOptions.find((group) => group.id === selectedGroup) || null;
  const selectedSubjects = groupDetails ? groupDetails.subjects : [];

  const handleMarksChange = (subject, value) => {
    setMarksBySubject((prev) => ({ ...prev, [subject]: value }));
    setError('');
  };

  const handleMarksSubmit = () => {
    const subjectList = selectedSubjects;
    if (!subjectList.length) {
      setError('Please select a 12th group first.');
      return;
    }

    for (const subject of subjectList) {
      const rawValue = marksBySubject[subject];
      const numericValue = Number(rawValue);

      if (rawValue === '' || rawValue === undefined || rawValue === null) {
        setError(`Please enter marks for ${subject}.`);
        return;
      }

      if (!Number.isFinite(numericValue) || numericValue < 0 || numericValue > 100) {
        setError(`Marks for ${subject} must be a valid number between 0 and 100.`);
        return;
      }
    }

    setCurrentStage('results');
  };

  const academicAverage = useMemo(() => {
    if (!selectedSubjects.length) return 0;
    const values = selectedSubjects.map((subject) => Number(marksBySubject[subject] || 0));
    const total = values.reduce((sum, value) => sum + value, 0);
    return Math.round(total / values.length);
  }, [selectedSubjects, marksBySubject]);

  const recommendations = useMemo(() => {
    if (!selectedGroup) return [];
    const catalog = courseCatalog[selectedGroup] || [];

    return catalog
      .map((course) => {
        const interestAverage = course.interestAreas.reduce((sum, area) => sum + (interestScoreMap[area] || 0), 0) / course.interestAreas.length;
        const academicValues = course.subjects
          .map((subject) => Number(marksBySubject[subject] || 0))
          .filter((value) => !Number.isNaN(value));
        const academicScore = academicValues.length
          ? academicValues.reduce((sum, value) => sum + value, 0) / academicValues.length
          : 0;
        const finalScore = Math.min(99, Math.round((interestAverage * 0.4) + (academicScore * 0.6)));

        return {
          ...course,
          interestScore: Math.min(99, Math.round(interestAverage)),
          academicScore: Math.min(99, Math.round(academicScore)),
          finalScore,
        };
      })
      .sort((a, b) => b.finalScore - a.finalScore)
      .slice(0, 5);
  }, [selectedGroup, marksBySubject, interestScoreMap]);

  const topArea = interestResults[0]?.area || 'Software Development';
  const topAreaText = {
    'Software Development': 'Your answers indicate a strong interest in mathematics, logic, coding, and building practical digital solutions.',
    'AI & Machine Learning': 'Your answers indicate a strong interest in intelligent systems, data patterns, and technology-driven problem solving.',
    'Data Science / Analytics': 'Your answers indicate a strong interest in numbers, trends, analysis, and decision-making through data.',
    'Engineering / Core Science': 'Your answers indicate a strong interest in scientific thinking, practical problem solving, and technical innovation.',
    'Medicine / Healthcare / Life Science': 'Your answers indicate a strong interest in biology, healthcare, and life-science problem solving.',
    'Commerce / Finance': 'Your answers indicate a strong interest in finance, markets, and business decision-making.',
    'Business / Management': 'Your answers indicate a strong interest in leadership, planning, strategy, and business growth.',
    'Design / Creative Fields': 'Your answers indicate a strong interest in creativity, communication, and design-led problem solving.',
  };

  const explanation = topAreaText[topArea] || 'Your answers suggest a balanced interest across multiple career paths.';

  if (currentStage === 'group') {
    return (
      <div style={styles.container}>
        <div style={styles.testCard}>
          <div style={styles.headerRow}>
            <button type="button" style={styles.backButton} onClick={() => setCurrentStage('questions')}>← Back to Questions</button>
          </div>

          <h2 style={styles.sectionHeading}>Select Your 12th Group</h2>

          <div style={styles.groupGrid}>
            {groupOptions.map((group) => (
              <button
                key={group.id}
                type="button"
                onClick={() => handleGroupSelect(group.id)}
                style={{
                  ...styles.groupCard,
                  borderColor: group.accent,
                  boxShadow: `0 8px 20px ${group.accent}18`,
                }}
              >
                <div style={styles.groupBadge}>{group.title}</div>
                <div style={styles.groupName}>{group.subtitle}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (currentStage === 'marks') {
    return (
      <div style={styles.container}>
        <div style={styles.testCard}>
          <div style={styles.headerRow}>
            <button type="button" style={styles.backButton} onClick={() => setCurrentStage('group')}>← Back to Groups</button>
          </div>

          <h2 style={styles.sectionHeading}>Your 12th Group: {groupDetails?.title} - {groupDetails?.subtitle}</h2>

          <div style={styles.subjectGrid}>
            {selectedSubjects.map((subject) => (
              <div key={subject} style={styles.subjectRow}>
                <label style={styles.subjectLabel}>{subject}</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  step="1"
                  value={marksBySubject[subject] ?? ''}
                  onChange={(event) => handleMarksChange(subject, event.target.value)}
                  style={styles.markInput}
                  placeholder="0 - 100"
                />
              </div>
            ))}
          </div>

          {error && <p style={styles.errorText}>{error}</p>}

          <div style={styles.footerRow}>
            <button type="button" style={{ ...styles.navButton, ...styles.secondaryButton }} onClick={() => setCurrentStage('group')}>
              Previous
            </button>
            <button type="button" style={{ ...styles.navButton, ...styles.primaryButton }} onClick={handleMarksSubmit}>
              Analyze Results
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (currentStage === 'results') {
    return (
      <div style={styles.container}>
        <div style={styles.resultCard}>
          <div style={styles.topBar}>
            <button type="button" style={styles.backButton} onClick={() => navigate('/dashboard')}>← Dashboard</button>
            <button type="button" style={{ ...styles.navButton, ...styles.secondaryButton }} onClick={handleRetake}>Retake Test</button>
          </div>

          <h1 style={styles.resultTitle}>Your Career Interest Results</h1>

          <div style={styles.resultSummaryBox}>
            <h3 style={styles.summaryTitle}>Your Selected Group</h3>
            <p style={styles.summaryValue}>{groupDetails?.title} - {groupDetails?.subtitle}</p>
          </div>

          <div style={styles.resultSummaryBox}>
            <h3 style={styles.summaryTitle}>Your Academic Performance</h3>
            <div style={styles.academicMarksList}>
              {selectedSubjects.map((subject) => (
                <div key={subject} style={styles.resultRow}>
                  <span>{subject}</span>
                  <strong>{marksBySubject[subject]} / 100</strong>
                </div>
              ))}
            </div>
            <div style={styles.averageRow}>
              <span>Average Academic Score</span>
              <strong>{academicAverage}%</strong>
            </div>
          </div>

          <div style={styles.resultSummaryBox}>
            <h3 style={styles.summaryTitle}>Your Interest Profile</h3>
            <div style={styles.resultList}>
              {Object.entries(interestScoreMap)
                .sort(([, a], [, b]) => b - a)
                .map(([area, percent]) => (
                  <div key={area} style={styles.resultRow}>
                    <span>{areaEmojis[area]} {area}</span>
                    <strong>{percent}%</strong>
                  </div>
                ))}
            </div>
          </div>

          <div style={styles.resultSummaryBox}>
            <h3 style={styles.summaryTitle}>Recommended Courses</h3>
            {recommendations.map((course, index) => (
              <div key={course.name} style={styles.courseResultCard}>
                <div style={styles.courseHeaderRow}>
                  <span style={styles.rankLabel}>{index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'}</span>
                  <h4 style={styles.courseName}>{course.name} — {course.finalScore}% Match</h4>
                </div>
                <p style={styles.courseMeta}>Interest Score: {course.interestScore}% | Academic Score: {course.academicScore}%</p>
                <p style={styles.courseExplanation}>{course.explanation}</p>
              </div>
            ))}
          </div>

          <p style={styles.explanation}>{explanation}</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.testCard}>
        <div style={styles.headerRow}>
          <button type="button" style={styles.backButton} onClick={() => navigate('/dashboard')}>← Dashboard</button>
        </div>

        <div style={styles.progressLabelRow}>
          <span style={styles.progressLabel}>Question {currentIndex + 1} of {questions.length}</span>
          <span style={styles.progressText}>{Math.round(progress)}% complete</span>
        </div>

        <div style={styles.progressBarBg}>
          <div style={{ ...styles.progressBarFill, width: `${progress}%` }} />
        </div>

        <h2 style={styles.questionText}>{currentQuestion.question}</h2>

        <div style={styles.optionGrid}>
          {currentQuestion.options.map((option, optionIndex) => {
            const isSelected = selectedOptionIndex === optionIndex;
            return (
              <button
                key={`${currentIndex}-${option.label}`}
                type="button"
                onClick={() => handleSelect(optionIndex)}
                style={{
                  ...styles.optionButton,
                  ...(isSelected ? styles.optionButtonSelected : {}),
                }}
              >
                <span style={styles.optionRadio}>{isSelected ? '●' : '○'}</span>
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>

        {error && <p style={styles.errorText}>{error}</p>}

        <div style={styles.footerRow}>
          <button
            type="button"
            style={{ ...styles.navButton, ...styles.secondaryButton }}
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            Previous
          </button>

          <button
            type="button"
            style={{ ...styles.navButton, ...styles.primaryButton }}
            onClick={handleNext}
          >
            {currentIndex === questions.length - 1 ? 'Submit Test' : 'Next'}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f3f0ff 0%, #ede9fe 100%)',
    padding: '32px 20px',
    fontFamily: 'Arial, sans-serif',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  testCard: {
    width: '100%',
    maxWidth: '900px',
    background: '#ffffff',
    borderRadius: '20px',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.12)',
    border: '1px solid rgba(99, 102, 241, 0.12)',
    padding: '28px',
  },
  resultCard: {
    width: '100%',
    maxWidth: '980px',
    background: '#ffffff',
    borderRadius: '20px',
    boxShadow: '0 8px 24px rgba(99, 102, 241, 0.12)',
    border: '1px solid rgba(99, 102, 241, 0.12)',
    padding: '28px',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'flex-start',
    marginBottom: '20px',
  },
  topBar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
    gap: '12px',
    flexWrap: 'wrap',
  },
  backButton: {
    border: 'none',
    background: 'transparent',
    color: '#4f46e5',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    padding: 0,
  },
  progressLabelRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '10px',
    flexWrap: 'wrap',
    gap: '10px',
  },
  progressLabel: {
    color: '#1f2937',
    fontSize: '14px',
    fontWeight: '700',
  },
  progressText: {
    color: '#6b7280',
    fontSize: '13px',
  },
  progressBarBg: {
    width: '100%',
    height: '10px',
    background: '#ede9fe',
    borderRadius: '999px',
    overflow: 'hidden',
    marginBottom: '24px',
  },
  progressBarFill: {
    height: '100%',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    borderRadius: '999px',
  },
  questionText: {
    fontSize: 'clamp(24px, 3vw, 34px)',
    lineHeight: '1.4',
    color: '#1f2937',
    marginBottom: '22px',
  },
  optionGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '14px',
  },
  optionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 18px',
    borderRadius: '16px',
    border: '1px solid #e5e7eb',
    background: '#f8fafc',
    color: '#1f2937',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    fontSize: '15px',
    fontWeight: '500',
  },
  optionButtonSelected: {
    background: '#eef2ff',
    borderColor: '#6366f1',
    boxShadow: '0 0 0 1px rgba(99, 102, 241, 0.2)',
  },
  optionRadio: {
    fontSize: '18px',
    color: '#6366f1',
    minWidth: '18px',
  },
  footerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    marginTop: '28px',
    flexWrap: 'wrap',
  },
  navButton: {
    padding: '12px 24px',
    borderRadius: '12px',
    fontSize: '15px',
    fontWeight: '700',
    cursor: 'pointer',
    border: 'none',
  },
  secondaryButton: {
    background: '#f3f4f6',
    color: '#1f2937',
  },
  primaryButton: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: '#ffffff',
    boxShadow: '0 8px 18px rgba(99, 102, 241, 0.2)',
  },
  errorText: {
    color: '#dc2626',
    marginTop: '14px',
    fontWeight: '600',
  },
  sectionHeading: {
    fontSize: '32px',
    marginBottom: '20px',
    color: '#1f2937',
  },
  groupGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
    gap: '18px',
  },
  groupCard: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '8px',
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '18px 16px',
    textAlign: 'left',
    cursor: 'pointer',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
  },
  groupBadge: {
    display: 'inline-flex',
    background: '#eef2ff',
    color: '#3730a3',
    padding: '6px 10px',
    borderRadius: '999px',
    fontWeight: '700',
    fontSize: '12px',
  },
  groupName: {
    color: '#111827',
    fontWeight: '600',
    fontSize: '17px',
    lineHeight: '1.5',
  },
  subjectGrid: {
    display: 'grid',
    gap: '12px',
  },
  subjectRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 120px',
    gap: '12px',
    alignItems: 'center',
    background: '#f8fafc',
    border: '1px solid #e5e7eb',
    borderRadius: '12px',
    padding: '12px 14px',
  },
  subjectLabel: {
    color: '#1f2937',
    fontWeight: '600',
  },
  markInput: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    fontSize: '15px',
    background: '#ffffff',
  },
  resultTitle: {
    fontSize: '34px',
    color: '#1f2937',
    margin: '0 0 20px 0',
  },
  resultSummaryBox: {
    background: '#f8fafc',
    border: '1px solid #e5e7eb',
    borderRadius: '16px',
    padding: '16px',
    marginBottom: '18px',
  },
  summaryTitle: {
    margin: '0 0 10px 0',
    fontSize: '20px',
    color: '#1f2937',
  },
  summaryValue: {
    margin: 0,
    color: '#4f46e5',
    fontWeight: '700',
    fontSize: '18px',
  },
  academicMarksList: {
    display: 'grid',
    gap: '8px',
  },
  resultList: {
    display: 'grid',
    gap: '10px',
    marginBottom: '16px',
  },
  resultRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    borderRadius: '12px',
    padding: '10px 12px',
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  averageRow: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '12px',
    marginTop: '12px',
    paddingTop: '10px',
    borderTop: '1px solid #e5e7eb',
    fontWeight: '700',
    color: '#1f2937',
  },
  courseResultCard: {
    background: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: '14px',
    padding: '14px',
    marginBottom: '12px',
  },
  courseHeaderRow: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  rankLabel: {
    fontSize: '20px',
  },
  courseName: {
    margin: 0,
    color: '#1f2937',
    fontSize: '18px',
  },
  courseMeta: {
    margin: '0 0 8px 0',
    color: '#4b5563',
    fontSize: '14px',
  },
  courseExplanation: {
    margin: 0,
    color: '#374151',
    lineHeight: '1.6',
  },
  explanation: {
    margin: '22px 0 0 0',
    color: '#374151',
    lineHeight: '1.7',
    fontSize: '16px',
  },
};

export default CareerInterestTestPage;
