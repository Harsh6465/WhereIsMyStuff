import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { motion } from 'motion/react';
import { Eye, EyeOff } from 'lucide-react';
import { Footer } from '../components/Footer';
import { authService } from '../utils/auth';
import './AuthPages.css';

export function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!form.name || !form.email || !form.phone || !form.password || !form.confirm) {
      setError('Please fill in all fields');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    const result = authService.signup(form.name, form.email, form.password, form.phone);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error || 'Signup failed');
    }
  };

  return (
    <div className="auth-container">
      {/* Animated Background Gradients */}
      <div className="gradient-orb orb-1" />
      <div className="gradient-orb orb-2" />
      <div className="gradient-orb orb-3" />

      <motion.div
        className="auth-card auth-card-signup"
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* User Icon */}
        <motion.div
          className="auth-icon"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <svg viewBox="0 0 100 100" className="icon-svg">
            <defs>
              <linearGradient id="userGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" style={{ stopColor: '#9d4edd', stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: '#c77dff', stopOpacity: 1 }} />
              </linearGradient>
            </defs>
            <circle cx="50" cy="32" r="14" fill="url(#userGradient)" />
            <path
              d="M 25 65 Q 25 50 50 50 Q 75 50 75 65 L 75 75 Q 75 80 70 80 L 30 80 Q 25 80 25 75 Z"
              fill="url(#userGradient)"
            />
          </svg>
        </motion.div>

        {/* Header */}
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Join your campus community</p>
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
        <form onSubmit={handleSubmit} className="auth-form auth-form-signup">
          <motion.div
            className="form-group"
            whileHover={{ scale: 1.02 }}
          >
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              onFocus={() => setFocused('name')}
              onBlur={() => setFocused(null)}
              className={`form-input ${focused === 'name' ? 'focused' : ''}`}
              placeholder="John Smith"
            />
            <div className="input-glow" />
          </motion.div>

          <motion.div
            className="form-group"
            whileHover={{ scale: 1.02 }}
          >
            <label>Campus Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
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
            <label>Phone Number</label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              onFocus={() => setFocused('phone')}
              onBlur={() => setFocused(null)}
              className={`form-input ${focused === 'phone' ? 'focused' : ''}`}
              placeholder="+1 (555) 000-0000"
            />
            <div className="input-glow" />
          </motion.div>

          <motion.div
            className="form-group"
            whileHover={{ scale: 1.02 }}
          >
            <label>Password</label>
            <div className="password-wrapper">
              <input
                type={showPass ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                onFocus={() => setFocused('password')}
                onBlur={() => setFocused(null)}
                className={`form-input ${focused === 'password' ? 'focused' : ''}`}
                placeholder="Min. 6 characters"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="password-toggle"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            <div className="input-glow" />
          </motion.div>

          <motion.div
            className="form-group"
            whileHover={{ scale: 1.02 }}
          >
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirm"
              value={form.confirm}
              onChange={handleChange}
              onFocus={() => setFocused('confirm')}
              onBlur={() => setFocused(null)}
              className={`form-input ${focused === 'confirm' ? 'focused' : ''}`}
              placeholder="Repeat password"
            />
            <div className="input-glow" />
          </motion.div>

          <motion.button
            type="submit"
            disabled={loading}
            className="auth-button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>{loading ? 'Creating Account...' : 'Create Account'}</span>
            <div className="button-glow" />
          </motion.button>
        </form>

        {/* Footer Links */}
        <div className="auth-footer">
          <p>
            Already have an account?{' '}
            <Link to="/login" className="auth-link">Login</Link>
          </p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </motion.div>
      <Footer />
    </div>
  );
}
