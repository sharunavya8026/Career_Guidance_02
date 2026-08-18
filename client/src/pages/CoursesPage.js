import React from 'react';

const courses = [
  { name: 'Computer Science', eligibility: '10+2 with Math', duration: '4 years', subjects: ['Programming', 'Algorithms'], salary: '₹6-12 LPA', scope: 'High' },
  { name: 'Business Administration', eligibility: '10+2', duration: '3 years', subjects: ['Marketing', 'Finance'], salary: '₹4-8 LPA', scope: 'High' },
];

function CoursesPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h2>Course Explorer</h2>
      <div style={styles.grid}>
        {courses.map((course) => (
          <div key={course.name} style={styles.card}>
            <h3>{course.name}</h3>
            <p><strong>Eligibility:</strong> {course.eligibility}</p>
            <p><strong>Duration:</strong> {course.duration}</p>
            <p><strong>Subjects:</strong> {course.subjects.join(', ')}</p>
            <p><strong>Average Salary:</strong> {course.salary}</p>
            <p><strong>Future Scope:</strong> {course.scope}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' },
  card: { padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc' },
};

export default CoursesPage;
