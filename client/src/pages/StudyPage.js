import React from 'react';

const materials = [
  { title: 'Notes', type: 'PDF' },
  { title: 'E-books', type: 'Download' },
  { title: 'YouTube Videos', type: 'Video' },
  { title: 'Previous Year Papers', type: 'Practice' },
  { title: 'Skill Courses', type: 'Course' },
];

function StudyPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h2>Study Materials</h2>
      <div style={styles.grid}>
        {materials.map((item) => (
          <div key={item.title} style={styles.card}>
            <h3>{item.title}</h3>
            <p>{item.type}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' },
  card: { padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc' },
};

export default StudyPage;
