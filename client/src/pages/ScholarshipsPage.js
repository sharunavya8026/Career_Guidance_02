import React from 'react';

const scholarships = [
  { name: 'National Scholarship', eligibility: 'Merit-based', lastDate: '30 Aug 2026', docs: ['Aadhaar', 'Income Certificate'], website: 'https://example.org' },
  { name: 'Minority Welfare Scholarship', eligibility: 'Minority students', lastDate: '15 Sep 2026', docs: ['Marksheet', 'Caste Certificate'], website: 'https://example.org' },
];

function ScholarshipsPage() {
  return (
    <div style={{ padding: '24px' }}>
      <h2>Scholarship Portal</h2>
      <div style={styles.grid}>
        {scholarships.map((item) => (
          <div key={item.name} style={styles.card}>
            <h3>{item.name}</h3>
            <p><strong>Eligibility:</strong> {item.eligibility}</p>
            <p><strong>Last Date:</strong> {item.lastDate}</p>
            <p><strong>Documents:</strong> {item.docs.join(', ')}</p>
            <a href={item.website} target="_blank" rel="noreferrer">Official Website</a>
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

export default ScholarshipsPage;
