import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { coursesData, searchCourses } from '../data/CourseData';
import '../styles/AIRecommendations.css';

const AIRecommendationsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredCourses, setFilteredCourses] = useState(coursesData);

  // Handle search
  useEffect(() => {
    const results = searchCourses(searchQuery);
    setFilteredCourses(results);
  }, [searchQuery]);

  const handleViewDetails = (courseId) => {
    navigate(`/course-details/${courseId}`);
  };

  return (
    <div className="ai-recommendations-container">
      {/* Page Header */}
      <div className="ai-header">
        <div className="ai-header-content">
          <h1>AI Course Recommendations</h1>
          <p>Explore the best higher education courses after Class 12 based on your interests, aptitude, skills, and future career goals.</p>
          
          {/* Search Box */}
          <div className="search-box">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
            <span className="search-icon">🔍</span>
          </div>
        </div>
      </div>

      {/* Courses Grid */}
      <div className="ai-courses-container">
        {filteredCourses.length > 0 ? (
          <div className="courses-grid">
            {filteredCourses.map((course) => (
              <div key={course.id} className="course-card">
                {/* Course Icon */}
                <div className="course-icon">{course.icon}</div>

                {/* Course Title */}
                <h3 className="course-title">{course.name}</h3>

                {/* Course Details */}
                <div className="course-details">
                  <div className="detail-item">
                    <span className="detail-label">Eligibility:</span>
                    <span className="detail-value">{course.eligibility}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Duration:</span>
                    <span className="detail-value">{course.duration}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Subjects:</span>
                    <div className="subjects-list">
                      {course.subjects.map((subject, idx) => (
                        <span key={idx} className="subject-tag">
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Average Salary:</span>
                    <span className="detail-value salary">{course.averageSalary}</span>
                  </div>

                  <div className="detail-item">
                    <span className="detail-label">Future Scope:</span>
                    <div className="scope-list">
                      {course.futureScope.map((scope, idx) => (
                        <span key={idx} className="scope-item">
                          • {scope}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* View Details Button */}
                <button
                  className="view-details-btn"
                  onClick={() => handleViewDetails(course.id)}
                >
                  View Details
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="no-results">
            <p>No courses found matching "{searchQuery}"</p>
            <button 
              className="reset-search-btn"
              onClick={() => setSearchQuery('')}
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIRecommendationsPage;
