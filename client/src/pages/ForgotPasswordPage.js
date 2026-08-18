import React, { useState } from 'react';
import { toast } from 'react-hot-toast';
import { forgotPassword, resetPassword } from '../services/authService';

function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setMessage('Please enter your email');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      await forgotPassword({ email });
      toast.success('Email verified. Please set your new password.');
      setStep(2);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Unable to verify email';
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    if (!password || !confirmPassword) {
      setMessage('Please enter the new password and confirm it');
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
      await resetPassword({ email, password, confirmPassword });
      toast.success('Password reset successful. Please login.');
      setStep(1);
      setEmail('');
      setPassword('');
      setConfirmPassword('');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Password reset failed';
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '420px', margin: '40px auto', padding: '24px', border: '1px solid #e2e8f0', borderRadius: '12px' }}>
      <h2>Forgot Password</h2>
      {step === 1 ? (
        <form onSubmit={handleEmailSubmit}>
          <input style={styles.input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <button style={styles.button} type="submit" disabled={loading}>{loading ? 'Verifying...' : 'Verify Email'}</button>
        </form>
      ) : (
        <form onSubmit={handleResetSubmit}>
          <input style={styles.input} type="password" placeholder="New Password" value={password} onChange={(e) => setPassword(e.target.value)} />
          <input style={styles.input} type="password" placeholder="Confirm Password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
          <button style={styles.button} type="submit" disabled={loading}>{loading ? 'Resetting...' : 'Reset Password'}</button>
        </form>
      )}
      {message && <p style={{ color: message.includes('success') ? '#0f766e' : 'crimson' }}>{message}</p>}
    </div>
  );
}

const styles = {
  input: { display: 'block', width: '100%', padding: '10px', marginBottom: '12px', borderRadius: '8px', border: '1px solid #cbd5e1' },
  button: { width: '100%', padding: '10px', border: 'none', borderRadius: '8px', background: '#0f766e', color: 'white', cursor: 'pointer' },
};

export default ForgotPasswordPage;
