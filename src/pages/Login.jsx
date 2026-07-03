import React, { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { loginUser, socialLogin } from '../services/api'
import { signInWithGoogle } from '../services/firebase'
import { useAuth } from '../context/AuthContext'
import '../assets/css/auth.css'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { login } = useAuth()

  const successMessage = location.state?.message

  const [formData, setFormData]       = useState({ email: '', password: '' })
  const [error, setError]             = useState('')
  const [loading, setLoading]         = useState(false)
  const [gLoading, setGLoading]       = useState(false)
  const [showPassword, setShowPassword] = useState(false)

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await loginUser(formData)
      login(res.data.access_token, res.data.user)
      navigate('/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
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
      setError(err.response?.data?.message || 'Google login failed')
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

          <h2>Welcome back</h2>
          <p>Don't have an account? <Link to="/register">Sign up</Link></p>

          {successMessage && (
            <div className="auth-alert" style={{
              background: 'rgba(34,197,94,0.15)',
              borderColor: 'rgba(34,197,94,0.4)',
              color: '#4ade80'
            }}>
              {successMessage}
            </div>
          )}

          {error && <div className="auth-alert">{error}</div>}

          <form onSubmit={handleSubmit}>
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

            <div className="auth-forgot">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Logging in...' : 'Log in'}
            </button>
          </form>

          <div className="auth-divider"><span>Or login with</span></div>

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
              onClick={() => alert('Apple Sign-in requires Apple Developer Account ($99/year)')}
            >
              🍎 Apple
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}

export default Login