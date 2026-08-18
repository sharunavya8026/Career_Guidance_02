import React from 'react';

function RoadmapPage() {
  const steps = ['Class 10', 'Choose Stream', 'Choose Degree', 'Higher Studies', 'Internship', 'Placement', 'Career'];
  return (
    <div style={{ padding: '24px' }}>
      <h2>Career Roadmap</h2>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '20px' }}>
        {steps.map((step, index) => (
          <div key={step} style={{ padding: '12px 16px', borderRadius: '10px', background: '#e0f2fe', minWidth: '140px', textAlign: 'center' }}>
            {step}
            {index < steps.length - 1 && <div style={{ marginTop: '8px', fontSize: '18px' }}>↓</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default RoadmapPage;
