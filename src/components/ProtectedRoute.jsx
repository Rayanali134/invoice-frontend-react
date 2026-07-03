// React import kar rahe hain
import React from 'react'
// avigate - programmatically redirect karne ke liye
import { Navigate } from 'react-router-dom'
// Auth context se login check karne ke liye
import { useAuth } from '../context/AuthContext'

// ProtectedRoute component - sirf logged in users ko children dikhata hai
function ProtectedRoute({ children }) {
  // Auth context se user aur loading state le rahe hain
  const { user, loading } = useAuth()

  // Agar abhi token check ho raha hai to loading show karo
  // Warna bina token check ke seedha login par redirect ho jayega
  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        Loading...
      </div>
    )
  }

  // Agar user logged in nahi hai to login page par bhejo
  if (!user) {
    return <Navigate to="/login" />
  }

  // User logged in hai to requested page dikhao
  return children
}

export default ProtectedRoute