import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { loginUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  useEffect(() => {
    const savedEmail = localStorage.getItem('rememberedEmail');
    if (savedEmail) {
      setEmail(savedEmail);
      setRememberMe(true);
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setMessage('Please fill in both email and password');
      return;
    }
    setLoading(true);
    setMessage('');
    try {
      const res = await loginUser({ email, password });
      const userData = res.data.user || res.data.student;
      login(res.data.token, userData, rememberMe);
      toast.success('Login successful');
      navigate('/dashboard');
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Login failed';
      setMessage(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      {/* Decorative Background Blobs */}
      <div style={styles.bgBlob1}></div>
      <div style={styles.bgBlob2}></div>
      <div style={styles.bgBlob3}></div>

      {/* Centered Login Form */}
      <div style={styles.formWrapper}>
        <div style={styles.iconCircle}>🎓</div>
        <h1 style={styles.heading}>Student Login</h1>
        <p style={styles.subtitle}>Welcome back! Please login to continue your journey.</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Email Field */}
          <div style={styles.formGroup}>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>👤</span>
              <input
                style={styles.input}
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          {/* Password Field */}
          <div style={styles.formGroup}>
            <div style={styles.inputWrapper}>
              <span style={styles.inputIcon}>🔒</span>
              <input
                style={styles.input}
                type={showPassword ? 'text' : 'password'}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={styles.eyeButton}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div style={styles.checkboxRow}>
            <label style={styles.checkbox}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ cursor: 'pointer', marginRight: '8px' }}
              />
              Remember me
            </label>
            <Link to="/forgot-password" style={styles.forgotLink}>
              Forgot Password?
            </Link>
          </div>

          {/* Error Message */}
          {message && <p style={styles.errorMessage}>{message}</p>}

          {/* Login Button */}
          <button style={styles.loginButton} type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        {/* Divider */}
        <div style={styles.divider}>
          <span>or</span>
        </div>

        {/* Register Link */}
        <p style={styles.registerText}>
          Don't have an account? <Link to="/register" style={styles.registerLink}>Register</Link>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f3f0ff 0%, #ede9fe 100%)',
    fontFamily: 'Arial, sans-serif',
    position: 'relative',
    overflow: 'hidden',
  },
  bgBlob1: {
    position: 'absolute',
    top: '-100px',
    left: '-100px',
    width: '400px',
    height: '400px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.2), transparent)',
    borderRadius: '50%',
    filter: 'blur(60px)',
    zIndex: 1,
  },
  bgBlob2: {
    position: 'absolute',
    bottom: '-80px',
    right: '-80px',
    width: '350px',
    height: '350px',
    background: 'radial-gradient(circle, rgba(124, 58, 237, 0.15), transparent)',
    borderRadius: '50%',
    filter: 'blur(50px)',
    zIndex: 1,
  },
  bgBlob3: {
    position: 'absolute',
    top: '50%',
    right: '-60px',
    width: '300px',
    height: '300px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12), transparent)',
    borderRadius: '50%',
    filter: 'blur(45px)',
    zIndex: 1,
  },
  formWrapper: {
    background: 'white',
    borderRadius: '20px',
    padding: '48px',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
    maxWidth: '480px',
    width: '100%',
    zIndex: 10,
    position: 'relative',
  },
  leftSection: {
    display: 'none',
  },
  rightSection: {
    display: 'none',
  },
  rightContent: {
    display: 'none',
  },
  rightHeading: {
    display: 'none',
  },
  rightHeadingAccent: {
    display: 'none',
  },
  rightSubtitle: {
    display: 'none',
  },
  actionButtons: {
    display: 'none',
  },
  actionButton: {
    display: 'none',
  },
  buttonIcon: {
    display: 'none',
  },
  quote: {
    display: 'none',
  },
  quoteText: {
    display: 'none',
  },
  illustrationArea: {
    display: 'none',
  },
  careerNode1: {
    display: 'none',
  },
  careerNode2: {
    display: 'none',
  },
  careerNode3: {
    display: 'none',
  },
  nodeLabel: {
    display: 'none',
  },
  studentCharacter: {
    display: 'none',
  },
  plant1: {
    display: 'none',
  },
  plant2: {
    display: 'none',
  },
  cityscape: {
    display: 'none',
  },
  decorBlob1: {
    display: 'none',
  },
  decorBlob2: {
    display: 'none',
  },
  decorBlob3: {
    display: 'none',
  },
  formWrapper: {
    background: 'white',
    borderRadius: '20px',
    padding: '48px 40px',
    maxWidth: '480px',
    width: '100%',
    boxShadow: '0 10px 40px rgba(0, 0, 0, 0.08)',
    zIndex: 10,
    position: 'relative',
  },
  iconCircle: {
    fontSize: '48px',
    textAlign: 'center',
    marginBottom: '24px',
    background: '#e9d5ff',
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto 24px',
  },
  heading: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: '0 0 12px 0',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '14px',
    color: '#6b7280',
    textAlign: 'center',
    margin: '0 0 32px 0',
    lineHeight: '1.6',
  },
  form: {
    marginBottom: '24px',
  },
  formGroup: {
    marginBottom: '16px',
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #e5e7eb',
    borderRadius: '8px',
    padding: '0 12px',
    background: '#f9fafb',
    position: 'relative',
  },
  inputIcon: {
    marginRight: '12px',
    fontSize: '18px',
  },
  input: {
    flex: 1,
    border: 'none',
    outline: 'none',
    padding: '12px 0',
    fontSize: '14px',
    background: 'transparent',
    fontFamily: 'Arial, sans-serif',
  },
  eyeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '16px',
    marginLeft: '8px',
    padding: 0,
  },
  checkboxRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
    fontSize: '14px',
  },
  checkbox: {
    display: 'flex',
    alignItems: 'center',
    color: '#6b7280',
    cursor: 'pointer',
  },
  forgotLink: {
    color: '#6366f1',
    textDecoration: 'none',
    fontWeight: '500',
  },
  errorMessage: {
    color: '#dc2626',
    fontSize: '14px',
    marginBottom: '16px',
    textAlign: 'center',
  },
  loginButton: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  divider: {
    textAlign: 'center',
    color: '#9ca3af',
    fontSize: '14px',
    margin: '24px 0',
  },
  registerText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: '14px',
    margin: 0,
  },
  registerLink: {
    color: '#6366f1',
    textDecoration: 'none',
    fontWeight: '600',
  },
  rightSection: {
    flex: 1,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
    overflow: 'hidden',
    padding: '40px 40px',
    gap: '40px',
  },
  rightContent: {
    flex: 1,
    zIndex: 5,
  },
  rightHeading: {
    fontSize: '42px',
    fontWeight: 'bold',
    color: '#1f2937',
    margin: '0 0 12px 0',
    lineHeight: '1.3',
  },
  rightHeadingAccent: {
    color: '#6366f1',
  },
  rightSubtitle: {
    fontSize: '16px',
    color: '#6b7280',
    margin: '0 0 32px 0',
    lineHeight: '1.6',
  },
  actionButtons: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '32px',
  },
  actionButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '16px 24px',
    background: 'linear-gradient(135deg, #6366f1, #7c3aed)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.3s',
    textAlign: 'left',
  },
  buttonIcon: {
    fontSize: '20px',
  },
  quote: {
    padding: '16px 0',
    fontSize: '14px',
    color: '#6b7280',
    fontStyle: 'italic',
  },
  quoteText: {
    color: '#4f46e5',
    fontWeight: '600',
  },
  illustrationArea: {
    flex: 1,
    position: 'relative',
    height: '400px',
    zIndex: 1,
  },
  careerNode1: {
    position: 'absolute',
    top: '50px',
    left: '30px',
    width: '80px',
    height: '80px',
    border: '2px solid #6366f1',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(99, 102, 241, 0.08)',
  },
  careerNode2: {
    position: 'absolute',
    top: '150px',
    left: '20px',
    width: '80px',
    height: '80px',
    border: '2px solid #6366f1',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(99, 102, 241, 0.08)',
  },
  careerNode3: {
    position: 'absolute',
    top: '250px',
    left: '60px',
    width: '80px',
    height: '80px',
    border: '2px solid #6366f1',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'rgba(99, 102, 241, 0.08)',
  },
  nodeLabel: {
    fontSize: '12px',
    fontWeight: '600',
    textAlign: 'center',
    color: '#4f46e5',
  },
  studentCharacter: {
    position: 'absolute',
    fontSize: '100px',
    right: '60px',
    bottom: '80px',
    opacity: 0.9,
  },
  plant1: {
    position: 'absolute',
    bottom: '60px',
    left: '40px',
    fontSize: '80px',
    opacity: 0.6,
  },
  plant2: {
    position: 'absolute',
    bottom: '80px',
    right: '80px',
    fontSize: '60px',
    opacity: 0.5,
  },
  cityscape: {
    position: 'absolute',
    top: '80px',
    right: '100px',
    fontSize: '60px',
    opacity: 0.7,
  },
  decorBlob1: {
    position: 'absolute',
    top: '10%',
    right: '10%',
    width: '250px',
    height: '250px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.12), transparent)',
    borderRadius: '50%',
    filter: 'blur(40px)',
  },
  decorBlob2: {
    position: 'absolute',
    bottom: '15%',
    left: '0',
    width: '200px',
    height: '200px',
    background: 'radial-gradient(circle, rgba(124, 58, 237, 0.1), transparent)',
    borderRadius: '50%',
    filter: 'blur(30px)',
  },
  decorBlob3: {
    position: 'absolute',
    bottom: '20%',
    right: '15%',
    width: '180px',
    height: '180px',
    background: 'radial-gradient(circle, rgba(168, 85, 247, 0.08), transparent)',
    borderRadius: '50%',
    filter: 'blur(35px)',
  },
  booksContainer: {
    display: 'none',
  },
  book1: {
    display: 'none',
  },
  book2: {
    display: 'none',
  },
  book3: {
    display: 'none',
  },
  graduationCap: {
    display: 'none',
  },
  laptop: {
    display: 'none',
  },
  laptopScreen: {
    display: 'none',
  },
  laptopKeyboard: {
    display: 'none',
  },
  plant: {
    display: 'none',
  },
  floatingIcon1: {
    display: 'none',
  },
  floatingIcon2: {
    display: 'none',
  },
  floatingIcon3: {
    display: 'none',
  },
  floatingIcon4: {
    display: 'none',
  },
  bgBlob1: {
    display: 'none',
  },
  bgBlob2: {
    display: 'none',
  },
  bgBlob3: {
    display: 'none',
  },
};

// Add CSS for animations
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes float {
    0%, 100% {
      transform: translateY(0px);
    }
    50% {
      transform: translateY(-20px);
    }
  }
`;
document.head.appendChild(styleSheet);

export default LoginPage;
