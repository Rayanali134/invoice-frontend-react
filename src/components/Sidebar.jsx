import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { logoutUser } from '../services/api'
import '../assets/css/sidebar.css'

function Sidebar({ isOpen, onClose }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout, user } = useAuth()

  const handleLogout = async () => {
    try { await logoutUser() } catch (err) {}
    logout()
    navigate('/login')
  }

  const isActive = (path) => location.pathname.startsWith(path)

  const handleLinkClick = () => {
    if (onClose) onClose()
  }

  return (
    <>
      {/* Overlay - mobile */}
      <div
        className={`sidebar-overlay ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />

      <div className={`sidebar ${isOpen ? 'open' : ''}`}>

        {/* Close btn mobile */}
        <button className="sidebar-close" onClick={onClose}>✕</button>

        {/* Logo */}
        <div className="sidebar-logo">📄 Invoice Pro</div>

        {/* User Info */}
        <div className="sidebar-user">
          <div className="sidebar-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="sidebar-user-info">
            <span className="sidebar-user-name">{user?.name}</span>
            <span className="sidebar-user-email">{user?.email}</span>
          </div>
        </div>

        {/* Menu */}
        <ul className="sidebar-menu">
          <li>
            <Link
              to="/dashboard"
              className={isActive('/dashboard') ? 'active' : ''}
              onClick={handleLinkClick}
            >
              <span className="menu-icon">🏠</span> Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/clients"
              className={isActive('/clients') ? 'active' : ''}
              onClick={handleLinkClick}
            >
              <span className="menu-icon">👥</span> Clients
            </Link>
          </li>
          <li>
            <Link
              to="/invoices"
              className={isActive('/invoices') ? 'active' : ''}
              onClick={handleLinkClick}
            >
              <span className="menu-icon">🧾</span> Invoices
            </Link>
          </li>
        </ul>

        {/* Logout */}
        <div className="sidebar-bottom">
          <button className="logout-btn" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </div>
    </>
  )
}

export default Sidebar