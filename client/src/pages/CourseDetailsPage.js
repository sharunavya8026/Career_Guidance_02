import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getCourseById } from '../data/CourseData';
import '../styles/CourseDetails.css';

const CourseDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = getCourseById(id);

  if (!course) {
    return (
      <div className="course-details-error">
        <h2>Course not found</h2>
        <button onClick={() => navigate('/ai-recommendations')}>
          Back to Courses
        </button>
      </div>
    );
  }

  return (
    <div className="course-details-container">
      {/* Back Button */}
      <button className="back-btn" onClick={() => navigate('/ai-recommendations')}>
        ← Back to Courses
      </button>

      {/* Course Header */}
      <div className="course-header">
        <div className="course-header-icon">{course.icon}</div>
        <h1>{course.name}</h1>
      </div>

      {/* Main Content */}
      <div className="details-content">
        {/* Basic Info Section */}
        <section className="details-section">
          <h2>Course Information</h2>
          <div className="info-grid">
            <div className="info-card">
              <h3>Eligibility</h3>
              <p>{course.eligibility}</p>
            </div>
            <div className="info-card">
              <h3>Duration</h3>
              <p>{course.duration}</p>
            </div>
            <div className="info-card">
              <h3>Average Salary</h3>
              <p className="salary-highlight">{course.averageSalary}</p>
            </div>
          </div>
        </section>

        {/* Description Section */}
        <section className="details-section">
          <h2>About the Course</h2>
          <p className="description">{course.description}</p>
        </section>

        {/* Subjects Section */}
        <section className="details-section">
          <h2>Key Subjects</h2>
          <div className="subjects-container">
            {course.subjects.map((subject, idx) => (
              <div key={idx} className="subject-item">
                <span className="subject-icon">📚</span>
                <span>{subject}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Skills Section */}
        <section className="details-section">
          <h2>Skills Required</h2>
          <div className="skills-container">
            {course.skills.map((skill, idx) => (
              <div key={idx} className="skill-item">
                <span className="skill-icon">✓</span>
                <span>{skill}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Future Scope Section */}
        <section className="details-section">
          <h2>Future Scope & Career Opportunities</h2>
          <div className="scope-container">
            <h3>Career Paths:</h3>
            <ul className="scope-list">
              {course.futureScope.map((scope, idx) => (
                <li key={idx}>{scope}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* Career Opportunities Section */}
        <section className="details-section">
          <h2>Job Opportunities</h2>
          <div className="opportunities-container">
            {course.careerOpportunities.map((opportunity, idx) => (
              <div key={idx} className="opportunity-item">
                <span className="opp-icon">💼</span>
                <span>{opportunity}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Higher Studies Section */}
        <section className="details-section">
          <h2>Higher Studies & Specializations</h2>
          <div className="higher-studies-container">
            {course.higherStudies.map((study, idx) => (
              <div key={idx} className="study-item">
                <span className="study-icon">🎓</span>
                <span>{study}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Top Colleges Section */}
        <section className="details-section">
          <h2>Top Government Colleges</h2>
          <div className="colleges-container">
            {course.colleges.map((college, idx) => (
              <div key={idx} className="college-item">
                <span className="college-icon">🏫</span>
                <span>{college}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Entrance Exams Section */}
        <section className="details-section">
          <h2>Entrance Exams</h2>
          <div className="exams-container">
            {course.entranceExams.map((exam, idx) => (
              <div key={idx} className="exam-item">
                <span className="exam-icon">📋</span>
                <span>{exam}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Scholarships Section */}
        <section className="details-section">
          <h2>Scholarships Available</h2>
          <div className="scholarships-container">
            {course.scholarships.map((scholarship, idx) => (
              <div key={idx} className="scholarship-item">
                <span className="scholarship-icon">💰</span>
                <span>{scholarship}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Action Buttons */}
        <section className="action-section">
          <button className="action-btn primary">Explore This Course</button>
          <button 
            className="action-btn secondary"
            onClick={() => navigate('/ai-recommendations')}
          >
            View Other Courses
          </button>
          <button className="action-btn outline">Save for Later</button>
        </section>
      </div>
    </div>
  );
};

export default CourseDetailsPage;
