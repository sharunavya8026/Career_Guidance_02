import React, { useEffect, useState } from 'react';
import { getScholarships } from '../services/api';

function ScholarshipsPage() {
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadScholarships = async () => {
      try {
        const response = await getScholarships();
        setScholarships(response.data);
      } catch (requestError) {
        setError('Unable to load scholarships. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadScholarships();
  }, []);

  return (
    <div style={{ padding: '24px' }}>
      <h2>Scholarship Portal</h2>
      {loading && <p>Loading scholarships...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <div style={styles.grid}>
          {scholarships.map((item) => (
            <div key={item.id || item.name} style={styles.card}>
              <h3>{item.name}</h3>
              <p><strong>Eligibility:</strong> {item.eligibility}</p>
              <p><strong>Last Date:</strong> {item.lastDate}</p>
              <p><strong>Documents:</strong> {item.documents.join(', ')}</p>
              <a href={item.officialWebsite} target="_blank" rel="noreferrer">Official Website</a>
            </div>
          ))}
          </div>
      )}
    </div>
  );
}

const styles = {
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px' },
  card: { padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', background: '#f8fafc' },
};

export default ScholarshipsPage;
