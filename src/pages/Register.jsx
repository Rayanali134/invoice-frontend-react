import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser, socialLogin } from '../services/api'
import { signInWithGoogle } from '../services/firebase'
import { useAuth } from '../context/AuthContext'
import '../assets/css/auth.css'

function Register() {
  const navigate = useNavigate()
  const { login } = useAuth()

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', agreed: false
  })
  const [error, setError]             = useState('')
  const [loading, setLoading]         = useState(false)
  const [gLoading, setGLoading]       = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    if (!formData.agreed) {
      setError('Please agree to Terms & Conditions')
      return
    }
    setLoading(true)
    try {
      await registerUser({
        name: formData.name,
        email: formData.email,
        password: formData.password
      })
      navigate('/login', {
        state: { message: 'Account created! Please login.' }
      })
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setError('')
    setGLoading(true)
    try {
      const result = await signInWithGoogle()
      if (!result.success) {
        setError(result.error || 'Google login failed')
        return
      }
      const res = await socialLogin(result.idToken, 'google')
      login(res.data.access_token, res.data.user)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Google signup failed')
    } finally {
      setGLoading(false)
    }
  }

  return (
    <div className="auth-wrapper">

      {/* LEFT */}
      <div className="auth-left">
        <div className="auth-left-top">
          <span className="auth-logo">Invoice Pro</span>
          <Link to="/" className="back-btn">Back to website →</Link>
        </div>
        <div className="auth-left-bottom">
          <h3>Manage Invoices,<br />Grow Your Business</h3>
          <div className="auth-dots">
            <span></span><span></span>
            <span className="active"></span>
          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="auth-right">
        <div className="auth-form-box">

          <h2>Create an account</h2>
          <p>Already have an account? <Link to="/login">Log in</Link></p>

          {error && <div className="auth-alert">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="auth-input-group">
              <input
                type="text" name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleChange} required
              />
            </div>

            <div className="auth-input-group">
              <input
                type="email" name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange} required
              />
            </div>

            <div className="auth-input-group password-group">
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange} required
              />
              <span className="eye-icon"
                onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? '🙈' : '👁️'}
              </span>
            </div>

            <div className="auth-checkbox">
              <input
                type="checkbox" name="agreed"
                id="agreed"
                checked={formData.agreed}
                onChange={handleChange}
              />
              <label htmlFor="agreed">
                I agree to the{' '}
                <span className="link-text">Terms & Conditions</span>
              </label>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'}
            </button>
          </form>

          <div className="auth-divider"><span>Or register with</span></div>

          <div className="social-btns">
            {/* Google */}
            <button
              type="button"
              className="social-btn google-btn"
              onClick={handleGoogleLogin}
              disabled={gLoading}
            >
              {gLoading ? 'Connecting...' : (
                <>
                  <img
                    src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
                    alt="Google" width="20"
                  />
                  Continue with Google
                </>
              )}
            </button>

            {/* Apple */}
            <button
              type="button"
              className="social-btn apple-btn"
              onClick={() => alert('Apple Sign-in requires Apple Developer Account')}
            >
              🍎 Apple
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Register