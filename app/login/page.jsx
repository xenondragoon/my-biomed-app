"use client" // Required for interactivity
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import "../../styles/authenticate/login.css"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter()

  const handleLogin = (e) => {
    e.preventDefault()

    // SIMPLE AUTH LOGIC BASED ON YOUR FOLDERS
    if (email.includes("biomed")) {
      router.push("/(biomed-staff)") // Redirects to Biomed Staff folder
    } else if (email.includes("manager")) {
      router.push("/(manager)") // Redirects to Manager folder
    } else {
      router.push("/(hos-staff)") // Default to Hospital Staff
    }
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="icon-box">✚</div>
        <h2>Biomedical Fault Management</h2>
        <p>Sign in to manage biomedical assets</p>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="name@hospital.org"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <div style={{ position: "relative" }}>
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <span className="password-toggle">👁</span>
            </div>
          </div>

          <div className="options-row">
            <label className="checkbox-label">
              <input type="checkbox" /> Remember me
            </label>
            <Link href="/forgot-pass" className="forgot-link">
              Forgot password?
            </Link>
          </div>

          <button type="submit" className="sign-in-btn">
            Sign In
          </button>
        </form>

        <div className="signup-redirect">
          <p>
            Don't have an account? <Link href="/signup">Create account</Link>
          </p>
        </div>

        <div className="footer-text">
          <p>
            Need help?{" "}
            <a href="#" className="support-link">
              Contact IT Support
            </a>
          </p>
          <p className="version">SYSTEM V1.0</p>
        </div>
      </div>
    </div>
  )
}
