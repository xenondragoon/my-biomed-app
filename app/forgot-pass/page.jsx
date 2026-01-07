import '../../styles/authenticate/ForgotPasswordPagea.css';
import Link from 'next/link';

export default function ForgotPasswordPage() {
  return (
    <div className="forgot-container">
      <div className="forgot-card">
        <div className="forgot-icon-box">
          {/* Keyhole/Security Icon */}
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
            <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
          </svg>
        </div>

        <h2>Forgot Password?</h2>
        <p>
          No worries! Enter your email address below and we will send you a link to reset your password.
        </p>

        <form>
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="email-input" 
              placeholder="name@hospital.org" 
              required 
            />
          </div>

          <button type="submit" className="reset-submit-btn">
            Send Reset Link <span>→</span>
          </button>
        </form>

        <Link href="/login" className="back-to-login">
          ← Back to Login
        </Link>
      </div>
    </div>
  );
}