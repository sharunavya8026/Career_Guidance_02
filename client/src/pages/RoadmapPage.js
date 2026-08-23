import React, { useState } from 'react';

function RoadmapPage() {
  const [selectedStep, setSelectedStep] = useState(0);
  const [selections, setSelections] = useState({});
  const [guidance, setGuidance] = useState(null);

  // =========================================================
  // CAREER DATA BASED ON STREAM
  // =========================================================

  const streamData = {
    Science: {
      degrees: [
        'B.Sc Computer Science',
        'B.Sc Mathematics',
        'B.Sc Physics',
        'B.Sc Chemistry',
        'BCA',
        'B.E / B.Tech'
      ],

      higherStudies: [
        'MCA',
        'M.Sc',
        'M.Tech',
        'MBA'
      ],

      internships: [
        'Software Development',
        'Web Development',
        'Data Science',
        'Technical Internship'
      ],

      placements: [
        'Aptitude Preparation',
        'Coding Preparation',
        'Technical Interview',
        'HR Interview'
      ],

      careers: [
        'Software Developer',
        'Web Developer',
        'Data Analyst',
        'Data Scientist',
        'Engineer',
        'Research Scientist'
      ]
    },

    Commerce: {
      degrees: [
        'B.Com',
        'B.Com (CA)',
        'BBA',
        'BBA Finance',
        'B.Com Banking & Insurance',
        'BA Economics'
      ],

      higherStudies: [
        'M.Com',
        'MBA Finance',
        'MBA Marketing',
        'MBA HR',
        'CA',
        'CMA',
        'CS'
      ],

      internships: [
        'Accounting Internship',
        'Finance Internship',
        'Banking Internship',
        'HR Internship',
        'Business Analyst Internship',
        'Digital Marketing'
      ],

      placements: [
        'Aptitude Preparation',
        'Accounting & Finance',
        'Excel & SQL Preparation',
        'Domain Interview',
        'HR Interview'
      ],

      careers: [
        'Accountant',
        'Financial Analyst',
        'Banking Professional',
        'Business Analyst',
        'HR Executive',
        'Digital Marketing Executive',
        'Investment Analyst'
      ]
    },

    Arts: {
      degrees: [
        'BA English',
        'BA Economics',
        'BA Psychology',
        'BA History',
        'BA Journalism',
        'BSW'
      ],

      higherStudies: [
        'MA',
        'MBA',
        'MSW',
        'M.Ed'
      ],

      internships: [
        'Content Writing',
        'Journalism',
        'HR Internship',
        'Social Work',
        'Digital Marketing'
      ],

      placements: [
        'Aptitude Preparation',
        'Communication Skills',
        'Domain Preparation',
        'HR Interview'
      ],

      careers: [
        'Teacher',
        'Content Writer',
        'Journalist',
        'HR Executive',
        'Psychologist',
        'Social Worker'
      ]
    },

    Vocational: {
      degrees: [
        'Diploma',
        'B.Voc',
        'BCA',
        'BBA',
        'B.E / B.Tech'
      ],

      higherStudies: [
        'MCA',
        'MBA',
        'M.Tech'
      ],

      internships: [
        'Technical Internship',
        'IT Support',
        'Web Development',
        'Digital Marketing'
      ],

      placements: [
        'Aptitude Preparation',
        'Technical Preparation',
        'Practical Skills',
        'HR Interview'
      ],

      careers: [
        'Technician',
        'Technical Support',
        'Web Developer',
        'Software Developer',
        'Digital Marketing Executive'
      ]
    }
  };

  // =========================================================
  // GUIDANCE
  // =========================================================

  const guidanceData = {
    'Science': 'Science is suitable for students interested in Engineering, Medicine, Computer Science, Data Science, Research and Technology.',

    'Commerce': 'Commerce is suitable for students interested in Accounting, Finance, Banking, Business, Management and Economics.',

    'Arts': 'Arts is suitable for students interested in Humanities, Languages, Psychology, Journalism, Social Science and Education.',

    'Vocational': 'Vocational education focuses on practical and job-oriented skills that can help students enter technical and industry-related careers.',

    'B.Sc Computer Science': 'Focus on programming, databases, web development, Data Structures and Algorithms. Suitable careers include Software Developer and Data Analyst.',

    'BCA': 'BCA is suitable for IT careers. Learn programming, databases, web development, software engineering and computer fundamentals.',

    'B.Com': 'B.Com provides a strong foundation in Accounting, Finance, Business and Commerce. You can consider M.Com, MBA, CA, CMA or CS.',

    'BBA': 'BBA is suitable for students interested in Business, Management, Marketing, Human Resources and Finance.',

    'MBA Finance': 'MBA Finance can lead to careers in Financial Analysis, Banking, Investment and Corporate Finance.',

    'MBA Marketing': 'MBA Marketing can lead to careers in Marketing, Sales, Digital Marketing, Brand Management and Business Development.',

    'MCA': 'MCA is a strong option for IT careers. Focus on Java, Python, SQL, Data Structures, Web Development, Git and Software Engineering.',

    'M.Com': 'M.Com provides advanced knowledge in Commerce, Accounting, Finance, Taxation and Business.',

    'CA': 'CA is a professional career path focused on Accounting, Auditing, Taxation and Financial Management.',

    'Software Development': 'During a Software Development internship, focus on programming, Git, databases, APIs, debugging and real-world projects.',

    'Web Development': 'Learn HTML, CSS, JavaScript, React, Node.js, Express, databases and REST APIs. Build real-world websites and applications.',

    'Data Science': 'Learn Python, Pandas, NumPy, SQL, Statistics, Data Visualization and Machine Learning.',

    'Accounting Internship': 'Learn accounting software, Excel, financial statements, taxation basics and bookkeeping.',

    'Finance Internship': 'Develop skills in financial analysis, Excel, investment basics, reporting and business analysis.',

    'Banking Internship': 'Learn banking operations, financial products, customer service and basic financial analysis.',

    'Aptitude Preparation': 'Practice quantitative aptitude, logical reasoning, verbal ability, percentages, ratios, time and work and probability.',

    'Coding Preparation': 'Practice programming, Arrays, Strings, Searching, Sorting, Linked Lists, Stacks, Queues, Recursion and basic Dynamic Programming.',

    'Technical Interview': 'Prepare Programming, OOP, DBMS, SQL, Operating Systems, Computer Networks, Projects and your Resume.',

    'HR Interview': 'Prepare Self Introduction, Strengths, Weaknesses, Career Goals, Project Explanation and common HR questions.',

    'Software Developer': 'Recommended skills: Java, Python, SQL, Data Structures & Algorithms, OOP, Git and REST APIs.',

    'Web Developer': 'Recommended skills: HTML, CSS, JavaScript, React, Node.js, Express, MongoDB/MySQL and REST APIs.',

    'Data Analyst': 'Recommended skills: SQL, Excel, Python, Pandas, Statistics, Power BI or Tableau and Data Visualization.',

    'Data Scientist': 'Recommended skills: Python, Statistics, Pandas, NumPy, Machine Learning, SQL and Data Visualization.',

    'Accountant': 'Focus on Accounting, Tally/ERP, Excel, Taxation, Financial Statements and basic Finance.',

    'Financial Analyst': 'Focus on Excel, Financial Modeling, Accounting, Statistics, Business Analysis and Financial Markets.',

    'Banking Professional': 'Prepare Banking Awareness, Aptitude, Reasoning, Communication Skills and Financial Concepts.',

    'Business Analyst': 'Learn SQL, Excel, Business Analysis, Data Visualization, Communication and Requirement Analysis.',

    'HR Executive': 'Develop communication, recruitment, employee management, HR operations and organizational skills.',

    'Digital Marketing Executive': 'Learn SEO, Social Media Marketing, Google Ads, Content Marketing, Analytics and Email Marketing.',

    'Teacher': 'Develop subject knowledge, communication, teaching methodology and presentation skills.',

    'Content Writer': 'Improve writing, research, communication, SEO and content creation skills.',

    'Journalist': 'Develop communication, research, writing, interviewing and news analysis skills.',

    'Psychologist': 'Develop knowledge in Psychology, Research Methods, Communication and Human Behaviour.',

    'Social Worker': 'Develop communication, community engagement, social awareness and project management skills.'
  };

  // =========================================================
  // GET CURRENT OPTIONS
  // =========================================================

  const getOptions = () => {
    // Class 10
    if (selectedStep === 0) {
      return [
        'Completed Class 10',
        'Currently studying Class 10'
      ];
    }

    // Stream
    if (selectedStep === 1) {
      return [
        'Science',
        'Commerce',
        'Arts',
        'Vocational'
      ];
    }

    // If stream is not selected
    const selectedStream = selections[1];

    if (!selectedStream || !streamData[selectedStream]) {
      return [];
    }

    // Degree
    if (selectedStep === 2) {
      return streamData[selectedStream].degrees;
    }

    // Higher Studies
    if (selectedStep === 3) {
      return streamData[selectedStream].higherStudies;
    }

    // Internship
    if (selectedStep === 4) {
      return streamData[selectedStream].internships;
    }

    // Placement
    if (selectedStep === 5) {
      return streamData[selectedStream].placements;
    }

    // Career
    if (selectedStep === 6) {
      return streamData[selectedStream].careers;
    }

    return [];
  };

  // =========================================================
  // STEP CLICK
  // =========================================================

  const handleStepClick = (index) => {
    // First step is always available
    if (index === 0) {
      setSelectedStep(index);
      setGuidance(null);
      return;
    }

    // Check whether previous step is completed
    if (!selections[index - 1]) {
      setGuidance({
        title: 'Complete the previous step first',
        text: `Please select an option from "${roadmapSteps[index - 1]}" before continuing.`
      });

      return;
    }

    setSelectedStep(index);
    setGuidance(null);
  };

  // =========================================================
  // OPTION CLICK
  // =========================================================

  const handleOptionClick = (option) => {
    const newSelections = {
      ...selections,
      [selectedStep]: option
    };

    // If stream is changed, remove all selections after stream
    if (selectedStep === 1) {
      Object.keys(newSelections).forEach((key) => {
        if (Number(key) > 1) {
          delete newSelections[key];
        }
      });
    }

    // If earlier step is changed, remove following selections
    if (selectedStep < 6) {
      Object.keys(newSelections).forEach((key) => {
        if (Number(key) > selectedStep) {
          delete newSelections[key];
        }
      });
    }

    setSelections(newSelections);

    setGuidance({
      title: option,
      text:
        guidanceData[option] ||
        'Explore this option and understand the required skills, courses and career opportunities.'
    });

    // Automatically move to next step
    if (selectedStep < 6) {
      setTimeout(() => {
        setSelectedStep(selectedStep + 1);
      }, 400);
    }
  };

  // =========================================================
  // ROADMAP STEP NAMES
  // =========================================================

  const roadmapSteps = [
    'Class 10',
    'Choose Stream',
    'Choose Degree',
    'Higher Studies',
    'Internship',
    'Placement',
    'Career'
  ];

  const completedCount = Object.keys(selections).length;

  const selectedCareer = selections[6];

  // =========================================================
  // UI
  // =========================================================

  return (
    <div
      style={{
        padding: '30px',
        maxWidth: '1250px',
        margin: '0 auto',
        fontFamily: 'Arial, sans-serif'
      }}
    >
      {/* HEADER */}

      <h2
        style={{
          fontSize: '30px',
          marginBottom: '8px'
        }}
      >
        Career Roadmap
      </h2>

      <p
        style={{
          color: '#64748b',
          marginBottom: '30px',
          fontSize: '16px'
        }}
      >
        Select each stage to receive personalized career guidance.
      </p>

      {/* ROADMAP */}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          gap: '12px',
          alignItems: 'center'
        }}
      >
        {roadmapSteps.map((step, index) => {
          const isSelected = selectedStep === index;
          const isCompleted = selections[index];

          return (
            <React.Fragment key={step}>
              <div
                onClick={() => handleStepClick(index)}
                style={{
                  padding: '16px 18px',
                  borderRadius: '12px',
                  background: isSelected
                    ? '#c4b5fd'
                    : isCompleted
                    ? '#dcfce7'
                    : '#e0f2fe',

                  border: isSelected
                    ? '2px solid #7c3aed'
                    : '1px solid #dbeafe',

                  minWidth: '130px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: '0.2s',
                  fontWeight: isSelected ? 'bold' : 'normal',
                  boxShadow: isSelected
                    ? '0 4px 12px rgba(124,58,237,0.15)'
                    : 'none'
                }}
              >
                <div>{step}</div>

                {isCompleted && (
                  <div
                    style={{
                      marginTop: '7px',
                      color: '#15803d',
                      fontSize: '13px'
                    }}
                  >
                    ✓ {selections[index]}
                  </div>
                )}

                {!isCompleted && index < roadmapSteps.length - 1 && (
                  <div
                    style={{
                      marginTop: '8px',
                      fontSize: '18px'
                    }}
                  >
                    ↓
                  </div>
                )}
              </div>
            </React.Fragment>
          );
        })}
      </div>

      {/* CURRENT SELECTION AREA */}

      <div
        style={{
          marginTop: '30px',
          padding: '25px',
          borderRadius: '14px',
          background: '#f8fafc',
          border: '1px solid #dbe2ea'
        }}
      >
        <h3
          style={{
            marginTop: 0,
            fontSize: '22px'
          }}
        >
          {roadmapSteps[selectedStep]}
        </h3>

        <p
          style={{
            color: '#475569',
            marginBottom: '18px'
          }}
        >
          Select an option to get guidance:
        </p>

        {/* OPTIONS */}

        {getOptions().length > 0 ? (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            {getOptions().map((option) => {
              const isSelected =
                selections[selectedStep] === option;

              return (
                <button
                  key={option}
                  onClick={() => handleOptionClick(option)}
                  style={{
                    padding: '12px 18px',
                    borderRadius: '9px',

                    border: isSelected
                      ? '2px solid #7c3aed'
                      : '1px solid #cbd5e1',

                    background: isSelected
                      ? '#ddd6fe'
                      : '#ffffff',

                    cursor: 'pointer',

                    fontWeight: isSelected
                      ? 'bold'
                      : 'normal',

                    fontSize: '14px'
                  }}
                >
                  {isSelected ? '✓ ' : ''}
                  {option}
                </button>
              );
            })}
          </div>
        ) : (
          <div
            style={{
              padding: '15px',
              background: '#fff7ed',
              borderRadius: '8px',
              color: '#9a3412'
            }}
          >
            Please select your stream first.
          </div>
        )}
      </div>

      {/* GUIDANCE */}

      {guidance && (
        <div
          style={{
            marginTop: '22px',
            padding: '24px',
            borderRadius: '14px',
            background: '#ede9fe',
            borderLeft: '5px solid #7c3aed'
          }}
        >
          <h3
            style={{
              marginTop: 0
            }}
          >
            💡 Guidance
          </h3>

          <h4
            style={{
              fontSize: '18px',
              marginBottom: '8px'
            }}
          >
            {guidance.title}
          </h4>

          <p
            style={{
              lineHeight: '1.7',
              color: '#374151',
              margin: 0
            }}
          >
            {guidance.text}
          </p>
        </div>
      )}

      {/* PROGRESS */}

      <div
        style={{
          marginTop: '25px',
          padding: '20px',
          borderRadius: '12px',
          background: '#f1f5f9'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between'
          }}
        >
          <strong>Career Roadmap Progress</strong>

          <span>
            {completedCount} / {roadmapSteps.length}
          </span>
        </div>

        <div
          style={{
            marginTop: '12px',
            height: '10px',
            background: '#e2e8f0',
            borderRadius: '10px',
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              width: `${(completedCount / roadmapSteps.length) * 100}%`,
              height: '100%',
              background: '#7c3aed',
              transition: '0.4s'
            }}
          />
        </div>
      </div>

      {/* FINAL RESULT */}

      {selectedCareer && completedCount === roadmapSteps.length && (
        <div
          style={{
            marginTop: '25px',
            padding: '28px',
            borderRadius: '15px',
            background: '#f0fdf4',
            border: '2px solid #86efac'
          }}
        >
          <h2
            style={{
              marginTop: 0
            }}
          >
            🎯 Your Career Guidance
          </h2>

          <h3>
            Recommended Career: {selectedCareer}
          </h3>

          <p
            style={{
              lineHeight: '1.7'
            }}
          >
            Based on the career path you selected,{' '}
            <strong>{selectedCareer}</strong> is your chosen career
            direction.
          </p>

          <h4>📍 Your Career Path</h4>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              padding: '15px',
              background: '#ffffff',
              borderRadius: '10px'
            }}
          >
            {roadmapSteps.map((step, index) => (
              <React.Fragment key={step}>
                <strong>
                  {selections[index]}
                </strong>

                {index < roadmapSteps.length - 1 && (
                  <span>→</span>
                )}
              </React.Fragment>
            ))}
          </div>

          <h4>🚀 What You Should Do Next</h4>

          <ul
            style={{
              lineHeight: '1.9'
            }}
          >
            <li>Learn the skills required for your career.</li>
            <li>Build 2–3 real-world projects.</li>
            <li>Complete relevant internships.</li>
            <li>Practice aptitude and coding.</li>
            <li>Prepare for technical interviews.</li>
            <li>Prepare for HR interviews.</li>
            <li>Create a strong resume.</li>
            <li>Maintain a GitHub/portfolio profile.</li>
          </ul>

          <button
            onClick={() => {
              setSelections({});
              setSelectedStep(0);
              setGuidance(null);
            }}
            style={{
              marginTop: '10px',
              padding: '12px 22px',
              border: 'none',
              borderRadius: '8px',
              background: '#7c3aed',
              color: 'white',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            Start Roadmap Again
          </button>
        </div>
      )}
    </div>
  );
}

export default RoadmapPage;