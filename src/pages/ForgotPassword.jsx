import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import '../assets/css/auth.css'

function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)

    try {
      const res = await axios.post(
        'http://127.0.0.1:5000/api/auth/forgot-password',
        { email }
      )
      setIsSuccess(true)
      setMessage(res.data.message)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-wrapper">

      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="auth-left-top">
          <span className="auth-logo">Invoice Pro</span>
          <Link to="/login" className="back-btn">← Back to Login</Link>
        </div>
        <div className="auth-left-bottom">
          <h3>Forgot your<br />password?</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: '10px' }}>
            No worries! Enter your email and we'll send you a reset link.
          </p>
          <div className="auth-dots">
            <span></span>
            <span className="active"></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="auth-form-box">

          {/* Icon */}
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔐</div>

          <h2>Reset Password</h2>
          <p>Enter your registered email address and we'll send you a password reset link.</p>

          {/* Success State */}
          {isSuccess ? (
            <div className="forgot-success-box">
              <div className="forgot-success-icon">✅</div>
              <h3>Email Sent!</h3>
              <p>{message}</p>
              <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '10px' }}>
                Please check your inbox and click the reset link. 
                The link will expire in 30 minutes.
              </p>
              <Link to="/login" className="auth-btn" style={{
                display: 'block',
                textAlign: 'center',
                marginTop: '20px',
                textDecoration: 'none'
              }}>
                Back to Login
              </Link>
            </div>
          ) : (
            <>
              {error && <div className="auth-alert">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="auth-input-group">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="auth-btn"
                  disabled={loading}
                >
                  {loading ? 'Sending...' : 'Send Reset Link'}
                </button>
              </form>

              <div className="auth-footer" style={{ marginTop: '20px' }}>
                Remember your password?{' '}
                <Link to="/login">Log in</Link>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  )
}

export default ForgotPassword