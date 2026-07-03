import React, { useState } from 'react'
import Sidebar from './Sidebar'
import '../assets/css/layout.css'

function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="layout">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />
      <div className="main-content">
        {/* Mobile Header */}
        <div className="mobile-header">
          <button
            className="hamburger"
            onClick={() => setSidebarOpen(true)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <span className="mobile-title">📄 Invoice Pro</span>
        </div>

        {children}
      </div>
    </div>
  )
}

export default Layout