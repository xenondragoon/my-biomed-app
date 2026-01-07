"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import "../../styles/authenticate/sign-up.css"

export default function SignupPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  })
  const router = useRouter()

  const handleSignup = (e) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!")
      return
    }
    // Simulate account creation and redirect to login
    alert("Account created successfully!")
    router.push("/login")
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-icon-box">🧳</div>
        <h2>Create Account</h2>
        <p className="subtitle">Join the biomedical management team</p>

        <form onSubmit={handleSignup}>
          <div className="form-field">
            <label>Full Name</label>
            <input
              type="text"
              name="fullName"
              placeholder="Ex: Dr. Sarah Smith"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              placeholder="name@hospital.com"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Create password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder="Re-enter password"
              onChange={handleChange}
              required
            />
          </div>

          <div className="terms-row">
            <input type="checkbox" id="terms" required />
            <label htmlFor="terms">
              I agree to the <a href="#">Terms</a> and <a href="#">Privacy</a>
            </label>
          </div>

          <button type="submit" className="submit-btn">
            Sign Up
          </button>
        </form>

        <div className="login-footer">
          Already have an account? <Link href="/login">Log In</Link>
        </div>
      </div>
    </div>
  )
}
