"use client";
import '../../styles/authenticate/resetPassword.css';
import Link from 'next/link';

export default function ResetPasswordConfirm() {
  return (
    <div className="reset-pw-body">
      <div className="reset-pw-card">
        <div className="pw-header-icon">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3-3.5 3.5z"/>
          </svg>
        </div>

        <h2>Reset Password</h2>
        <p className="user-email-hint">
          Please create a secure password for your account associated with <strong>dr.smith@hosp.com</strong>
        </p>

        <form>
          <div className="form-field">
            <label>New Password</label>
            <div className="input-wrapper">
              <input type="password" placeholder="Enter 8+ characters" />
            </div>
            <div className="strength-meter">
              <div className="strength-bar active"></div>
              <div className="strength-bar active"></div>
              <div className="strength-bar"></div>
              <div className="strength-bar"></div>
              <span style={{fontSize: '10px', color: '#9ca3af', marginLeft: '5px'}}>Medium</span>
            </div>
          </div>

          <div className="form-field" style={{marginBottom: '20px'}}>
            <label>Confirm New Password</label>
            <div className="input-wrapper">
              <input type="password" placeholder="Re-enter password" />
            </div>
          </div>

          <div className="pw-requirements-box">
            <h4>Password Requirements</h4>
            <div className="requirement-item met">
              <span>✅</span> At least 8 characters long
            </div>
            <div className="requirement-item unmet">
              <span>⚪</span> Contains a special character
            </div>
            <div className="requirement-item met">
              <span>✅</span> Contains a number
            </div>
          </div>

          <button type="submit" className="reset-final-btn">
            Reset Password →
          </button>
        </form>

        <div style={{marginTop: '25px', fontSize: '0.9rem'}}>
          Remember your password? <Link href="/login" style={{color: '#38b0ff', fontWeight: '600'}}>Log in here</Link>
        </div>
      </div>
    </div>
  );
}