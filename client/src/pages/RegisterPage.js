import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { registerUser } from '../services/authService';

function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!fullName || !email || !password || !confirmPassword) {
      setMessage('Please fill in all fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage('Please enter a valid email address');
      return;
    }
    if (password.length < 8) {
      setMessage('Password must be at least 8 characters');
      return;
    }
    if (password !== confirmPassword) {
      setMessage('Passwords do not match');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      await registerUser({ fullName, email, password, confirmPassword });
      toast.success('Registration successful. Please login.');
      navigate('/login');
    } catch (error) {
      const errorMessage = error.response?.data?.message
        || (error.request
          ? 'Cannot connect to the server. Start the backend on http://localhost:5000 and try again.'
          : 'Registration failed. Please try again.');
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', padding: '24px', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
      <h2>Student Registration</h2>
      <form onSubmit={handleSubmit}>
        <input style={styles.input} type="text" placeholder="Full Name" value={fullName} onChange={(e) => setFullName(e.target.value)} />
        <input style={styles.input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <input style={styles.input} type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        <button style={styles.button} type="submit" disabled={loading}>{loading ? 'Registering...' : 'Register'}</button>
      </form>
      {message && <p style={{ color: 'crimson' }}>{message}</p>}
    </div>
  );
}

const styles = {
  input: { display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' },
  button: { width: '100%', padding: '10px', border: 'none', borderRadius: '8px', background: '#0f766e', color: 'white', cursor: 'pointer' },
};

export default RegisterPage;
