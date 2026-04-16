import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Footer } from '../components/Footer';
import { authService } from '../utils/auth';
import './AuthPages.css';

export function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const result = authService.login(email, password);
    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      {/* Animated Background Gradients */}
      <div className="gradient-orb orb-1" />
      <div className="gradient-orb orb-2" />
      <div className="gradient-orb orb-3" />

      <motion.div
        className="auth-card"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* Lock Icon */}
        <motion.div
          className="auth-icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <svg viewBox="0 0 100 100" className="icon-svg">
            <defs>
              <linearGradient id="lockGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#9d4edd', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#c77dff', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <rect x="28" y="48" width="44" height="38" rx="4" fill="url(#lockGradient)" />
            <path
              d="M 35 48 V 34 A 15 15 0 0 1 65 34 V 48"
              fill="none"
              stroke="url(#lockGradient)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="50" cy="67" r="3" fill="#fff" />
          </svg>
        </motion.div>

        {/* Header */}
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Access your campus account</p>
        </div>

        {/* Error Message */}
        {error && (
          <motion.div
            className="error-message"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
          >
            {error}
          </motion.div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="auth-form">
          <motion.div
            className="form-group"
            whileHover={{ scale: 1.02 }}
          >
            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onFocus={() => setFocused('email')}
              onBlur={() => setFocused(null)}
              className={`form-input ${focused === 'email' ? 'focused' : ''}`}
              placeholder="you@campus.edu"
            />
            <div className="input-glow" />
          </motion.div>

          <motion.div
            className="form-group"
            whileHover={{ scale: 1.02 }}
          >
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onFocus={() => setFocused('password')}
              onBlur={() => setFocused(null)}
              className={`form-input ${focused === 'password' ? 'focused' : ''}`}
              placeholder="••••••••"
            />
            <div className="input-glow" />
          </motion.div>

          <motion.button
            type="submit"
            className="auth-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>Login</span>
            <div className="button-glow" />
          </motion.button>
        </form>

        {/* Footer Links */}
        <div className="auth-footer">
          <p>
            Don't have an account?{' '}
            <Link to="/signup" className="auth-link">Sign Up</Link>
          </p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
}
