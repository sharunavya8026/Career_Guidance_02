import React from 'react';

function ProfilePage() {
  return (
    <div style={{ padding: '24px', maxWidth: '700px', margin: '0 auto' }}>
      <h2>Student Profile</h2>
      <form style={styles.form}>
        <input style={styles.input} placeholder="Name" />
        <input style={styles.input} placeholder="Age" />
        <input style={styles.input} placeholder="Gender" />
        <input style={styles.input} placeholder="Class" />
        <input style={styles.input} placeholder="Marks" />
        <input style={styles.input} placeholder="Interests" />
        <input style={styles.input} placeholder="Skills" />
        <input style={styles.input} placeholder="Preferred Subjects" />
        <input style={styles.input} placeholder="Career Goals" />
        <input style={styles.input} placeholder="Location" />
        <button style={styles.button}>Save Profile</button>
      </form>
    </div>
  );
}

const styles = {
  form: { display: 'grid', gap: '12px' },
  input: { padding: '10px', borderRadius: '8px', border: '1px solid #cbd5e1' },
  button: { padding: '10px', border: 'none', borderRadius: '8px', background: '#2563eb', color: 'white', cursor: 'pointer' },
};

export default ProfilePage;
