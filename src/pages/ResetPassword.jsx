import React, { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import '../assets/css/auth.css'

function ResetPassword() {
  const { token } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    new_password: '',
    confirm_password: ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.new_password !== formData.confirm_password) {
      setError('Passwords do not match')
      return
    }

    if (formData.new_password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    setLoading(true)

    try {
      await axios.post(
        'http://127.0.0.1:5000/api/auth/reset-password',
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )
      // Success - login par bhejo
      navigate('/login', {
        state: { message: 'Password reset successfully! Please login.' }
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Reset link expired or invalid. Please request a new one.'
      )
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
          <h3>Create a new<br />password</h3>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginTop: '10px' }}>
            Make sure your new password is strong and secure.
          </p>
          <div className="auth-dots">
            <span></span>
            <span></span>
            <span className="active"></span>
          </div>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <div className="auth-form-box">

          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔑</div>

          <h2>New Password</h2>
          <p>Enter your new password below.</p>

          {error && <div className="auth-alert">{error}</div>}

          <form onSubmit={handleSubmit}>

            {/* New Password */}
            <div className="auth-input-group password-group">
              <input
                type={showPassword ? 'text' : 'password'}
                name="new_password"
                placeholder="New password"
                value={formData.new_password}
                onChange={handleChange}
                required
                minLength={6}
              />
              <span
                className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>

            {/* Confirm Password */}
            <div className="auth-input-group password-group">
              <input
                type={showConfirm ? 'text' : 'password'}
                name="confirm_password"
                placeholder="Confirm new password"
                value={formData.confirm_password}
                onChange={handleChange}
                required
                minLength={6}
              />
              <span
                className="eye-icon"
                onClick={() => setShowConfirm(!showConfirm)}
              >
                {showConfirm ? '🙈' : '👁️'}
              </span>
            </div>

            {/* Password strength hint */}
            <p style={{
              fontSize: '12px',
              color: '#6b7280',
              marginBottom: '16px',
              marginTop: '-6px'
            }}>
              Password must be at least 6 characters
            </p>

            <button
              type="submit"
              className="auth-btn"
              disabled={loading}
            >
              {loading ? 'Resetting...' : 'Reset Password'}
            </button>

          </form>

          <div className="auth-footer" style={{ marginTop: '20px' }}>
            <Link to="/login">← Back to Login</Link>
          </div>

        </div>
      </div>
    </div>
  )
}

export default ResetPassword