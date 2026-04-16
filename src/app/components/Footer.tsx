import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Star, X } from 'lucide-react';
import './Footer.css';

export function Footer() {
  const [showFeedback, setShowFeedback] = useState(false);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitFeedback = () => {
    if (rating === 0 || feedback.trim() === '') {
      alert('Please provide both rating and feedback');
      return;
    }
    setSubmitted(true);
    setTimeout(() => {
      setShowFeedback(false);
      setRating(0);
      setFeedback('');
      setSubmitted(false);
    }, 2000);
  };

  return (
    <>
      {/* Floating Feedback Button - Fixed to viewport */}
      <motion.button
        className="floating-feedback-btn"
        onClick={() => setShowFeedback(true)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        animate={{
          y: [0, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Heart size={20} />
        <span className="pulse-ring" />
      </motion.button>

      {/* Feedback Modal */}
      <AnimatePresence>
        {showFeedback && (
          <>
            {/* Backdrop */}
            <motion.div
              className="feedback-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => !submitted && setShowFeedback(false)}
            />

            {/* Modal */}
            <motion.div
              className="feedback-modal"
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3 }}
            >
              {!submitted ? (
                <>
                  <div className="feedback-header">
                    <h3>Your Feedback</h3>
                    <button
                      className="close-btn"
                      onClick={() => setShowFeedback(false)}
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <div className="feedback-content">
                    {/* Star Rating */}
                    <div className="rating-section">
                      <label>Rate Experience</label>
                      <div className="stars">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <motion.button
                            key={star}
                            type="button"
                            className={`star ${rating >= star ? 'active' : ''}`}
                            onClick={() => setRating(star)}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                          >
                            <Star size={24} fill={rating >= star ? '#f472b6' : 'none'} />
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* Feedback Textarea */}
                    <div className="feedback-section">
                      <label>Message</label>
                      <textarea
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        placeholder="Tell us what you think..."
                        className="feedback-textarea"
                        rows={3}
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <motion.button
                    className="submit-feedback-btn"
                    onClick={handleSubmitFeedback}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Submit
                  </motion.button>
                </>
              ) : (
                <div className="feedback-success">
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                  >
                    <Heart size={40} fill="#f472b6" color="#f472b6" />
                  </motion.div>
                  <h4>Thank You!</h4>
                  <p>Your feedback helps us improve</p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          {/* Company Info */}
          <div className="footer-section">
            <h3>WhereIsMyStuff</h3>
            <p className="footer-desc">Find Lost Items</p>
            <p className="footer-info">Campus community platform</p>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Links</h4>
            <ul className="footer-links">
              <li><a href="/">Home</a></li>
              <li><a href="/browse-items">Browse Items</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="footer-section">
            <h4>Support</h4>
            <ul className="footer-links">
              <li><a href="#about">About Us</a></li>
              <li><a href="#faq">FAQ Help</a></li>
              <li><a href="#help">Get Help</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="footer-section">
            <h4>Contact</h4>
            <a href="tel:+919325484745" className="contact-info-link">
              📞 +91 9325484745
            </a>
            <p className="footer-info">24/7 Support</p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <p className="copyright">© 2026 WhereIsMyStuff | All rights reserved</p>
        </div>
      </footer>
    </>
  );
}
