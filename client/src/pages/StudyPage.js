import React, { useState } from 'react';

function StudyPage() {
  const studyData = {
    // =====================================================
    // SCIENCE
    // =====================================================

    Science: {
      Physics: [
        {
          name: 'Physics Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Physics Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Physics E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Physics Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Chemistry: [
        {
          name: 'Chemistry Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Chemistry Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Chemistry E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Chemistry Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Mathematics: [
        {
          name: 'Mathematics Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Mathematics Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Mathematics E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Mathematics Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Biology: [
        {
          name: 'Biology Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Biology Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Biology E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Biology Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      'Computer Science': [
        {
          name: 'Computer Science Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Programming Fundamentals',
          type: 'Notes',
          link: 'https://www.geeksforgeeks.org/computer-science-fundamentals/programming-tutorial/'
        },
        {
          name: 'Computer Science Learning Resources',
          type: 'Digital Resources',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Programming Practice',
          type: 'Practice',
          link: 'https://www.geeksforgeeks.org/'
        }
      ]
    },

    // =====================================================
    // COMMERCE
    // =====================================================

    Commerce: {
      Accountancy: [
        {
          name: 'Accountancy Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Accountancy Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Accountancy E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Accountancy Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Economics: [
        {
          name: 'Economics Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Economics Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Economics E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Economics Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Commerce: [
        {
          name: 'Commerce Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Commerce Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Commerce E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Commerce Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      'Business Mathematics': [
        {
          name: 'Business Mathematics Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Business Mathematics Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Mathematics E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Business Mathematics Videos',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      'Computer Applications': [
        {
          name: 'Computer Applications Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Computer Applications Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Computer Learning Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Programming Practice',
          type: 'Practice',
          link: 'https://www.geeksforgeeks.org/'
        }
      ],

      English: [
        {
          name: 'English Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'English Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'English E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'English Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ]
    },

    // =====================================================
    // ARTS / HUMANITIES
    // =====================================================

    Arts: {
      History: [
        {
          name: 'History Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'History Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'History E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'History Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Geography: [
        {
          name: 'Geography Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Geography Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Geography E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Geography Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      'Political Science': [
        {
          name: 'Political Science Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Political Science Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Political Science E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Political Science Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Sociology: [
        {
          name: 'Sociology Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Sociology Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Sociology E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Sociology Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Economics: [
        {
          name: 'Economics Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Economics Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Economics E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Economics Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Tamil: [
        {
          name: 'Tamil Nadu Textbooks',
          type: 'E-Book',
          link: 'https://textbookcorp.in/'
        },
        {
          name: 'Tamil Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/'
        },
        {
          name: 'Tamil E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Tamil Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/'
        }
      ],

      English: [
        {
          name: 'English Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'English Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'English E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'English Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ]
    },

    // =====================================================
    // GENERAL
    // =====================================================

    General: {
      Mathematics: [
        {
          name: 'Mathematics Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'Mathematics Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'Mathematics E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Mathematics Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      Tamil: [
        {
          name: 'Tamil Nadu Textbooks',
          type: 'E-Book',
          link: 'https://textbookcorp.in/'
        },
        {
          name: 'Tamil Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/'
        },
        {
          name: 'Tamil E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'Tamil Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/'
        }
      ],

      English: [
        {
          name: 'English Textbooks',
          type: 'E-Book',
          link: 'https://ncert.nic.in/textbook.php'
        },
        {
          name: 'English Learning Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/ncert/'
        },
        {
          name: 'English E-Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        },
        {
          name: 'English Video Lessons',
          type: 'Videos',
          link: 'https://diksha.gov.in/ncert/'
        }
      ],

      'General Knowledge': [
        {
          name: 'General Knowledge Resources',
          type: 'Notes',
          link: 'https://diksha.gov.in/'
        },
        {
          name: 'General Learning Resources',
          type: 'Digital Resources',
          link: 'https://epathshala.nic.in/epathshala.php'
        }
      ],

      Aptitude: [
        {
          name: 'Aptitude Practice',
          type: 'Practice',
          link: 'https://www.geeksforgeeks.org/aptitude/'
        },
        {
          name: 'Logical Reasoning',
          type: 'Notes',
          link: 'https://www.geeksforgeeks.org/aptitude/logical-reasoning/'
        },
        {
          name: 'Aptitude Learning Resources',
          type: 'Digital Resources',
          link: 'https://diksha.gov.in/'
        }
      ]
    }
  };

  const [selectedCourse, setSelectedCourse] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');

  const subjects = selectedCourse
    ? Object.keys(studyData[selectedCourse])
    : [];

  const materials =
    selectedCourse && selectedSubject
      ? studyData[selectedCourse][selectedSubject]
      : [];

  const handleCourseChange = (event) => {
    setSelectedCourse(event.target.value);
    setSelectedSubject('');
  };

  const handleSubjectChange = (event) => {
    setSelectedSubject(event.target.value);
  };

  return (
    <div
      style={{
        padding: '30px',
        minHeight: '100vh',
        background: '#ffffff'
      }}
    >

      {/* HEADER */}

      <h2
        style={{
          fontSize: '30px',
          marginBottom: '8px'
        }}
      >
        Study Materials
      </h2>

      <p
        style={{
          color: '#666',
          marginBottom: '30px'
        }}
      >
        Choose your course and subject to find relevant
        study materials.
      </p>

      {/* COURSE SELECTION */}

      <div
        style={{
          background: '#f8fafc',
          border: '1px solid #ddd',
          borderRadius: '12px',
          padding: '22px',
          marginBottom: '25px'
        }}
      >
        <h3 style={{ marginTop: 0 }}>
          1. Choose Your Course / Stream
        </h3>

        <select
          value={selectedCourse}
          onChange={handleCourseChange}
          style={{
            width: '100%',
            maxWidth: '450px',
            padding: '13px',
            borderRadius: '8px',
            border: '1px solid #ccc',
            fontSize: '16px',
            cursor: 'pointer',
            background: 'white'
          }}
        >
          <option value="">
            -- Select Course / Stream --
          </option>

          {Object.keys(studyData).map((course) => (
            <option
              key={course}
              value={course}
            >
              {course}
            </option>
          ))}
        </select>
      </div>

      {/* SUBJECT SELECTION */}

      {selectedCourse && (
        <div
          style={{
            background: '#f8fafc',
            border: '1px solid #ddd',
            borderRadius: '12px',
            padding: '22px',
            marginBottom: '25px'
          }}
        >
          <h3 style={{ marginTop: 0 }}>
            2. Choose Your Subject
          </h3>

          <select
            value={selectedSubject}
            onChange={handleSubjectChange}
            style={{
              width: '100%',
              maxWidth: '450px',
              padding: '13px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '16px',
              cursor: 'pointer',
              background: 'white'
            }}
          >
            <option value="">
              -- Select Subject --
            </option>

            {subjects.map((subject) => (
              <option
                key={subject}
                value={subject}
              >
                {subject}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* STUDY MATERIALS */}

      {selectedCourse && selectedSubject && (
        <div style={{ marginTop: '25px' }}>

          <h3
            style={{
              fontSize: '24px',
              marginBottom: '5px'
            }}
          >
            3. {selectedSubject} Study Materials
          </h3>

          <p style={{ color: '#666' }}>
            Select a resource to start learning.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns:
                'repeat(auto-fit, minmax(250px, 1fr))',
              gap: '20px',
              marginTop: '20px'
            }}
          >

            {materials.map((material) => (
              <div
                key={material.name}
                style={{
                  padding: '22px',
                  borderRadius: '12px',
                  border: '1px solid #ddd',
                  background: '#f8fafc',
                  boxShadow:
                    '0 2px 8px rgba(0,0,0,0.05)'
                }}
              >

                {/* ICON */}

                <div
                  style={{
                    fontSize: '30px',
                    marginBottom: '10px'
                  }}
                >
                  {material.type === 'Notes' && '📚'}
                  {material.type === 'E-Book' && '📖'}
                  {material.type === 'Videos' && '🎥'}
                  {material.type === 'Practice' && '📝'}
                  {material.type === 'Digital Resources' && '🌐'}
                </div>

                {/* NAME */}

                <h4
                  style={{
                    fontSize: '18px',
                    marginBottom: '8px'
                  }}
                >
                  {material.name}
                </h4>

                {/* TYPE */}

                <p
                  style={{
                    color: '#666',
                    marginBottom: '18px'
                  }}
                >
                  {material.type}
                </p>

                {/* LINK */}

                <a
                  href={material.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-block',
                    padding: '10px 18px',
                    background: '#6d3df5',
                    color: 'white',
                    textDecoration: 'none',
                    borderRadius: '8px',
                    cursor: 'pointer'
                  }}
                >
                  Open Resource →
                </a>

              </div>
            ))}

          </div>
        </div>
      )}

      {/* INITIAL MESSAGE */}

      {!selectedCourse && (
        <div
          style={{
            marginTop: '30px',
            padding: '30px',
            textAlign: 'center',
            background: '#f8fafc',
            borderRadius: '12px',
            border: '1px solid #ddd'
          }}
        >
          <div
            style={{
              fontSize: '45px'
            }}
          >
            📚
          </div>

          <h3>
            Start Learning
          </h3>

          <p
            style={{
              color: '#666'
            }}
          >
            Select your course or stream above to find
            study materials for your subjects.
          </p>
        </div>
      )}

    </div>
  );
}

export default StudyPage;