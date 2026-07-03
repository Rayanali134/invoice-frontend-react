// React aur hooks import kar rahe hain
import React, { createContext, useState, useContext, useEffect } from 'react'

// Context bana rahe hain - is se poori app mein data share hoga
const AuthContext = createContext()

// AuthProvider - poori app ko wrap karega
export function AuthProvider({ children }) {

  // User ki state - null matlab logged out, object matlab logged in
  const [user, setUser] = useState(null)

  // Token ki state - JWT token yahan store hoga
  const [token, setToken] = useState(null)

  // Loading state - page refresh par purana token check karne tak loading true rahegi
  const [loading, setLoading] = useState(true)

  // Page refresh hone par localStorage se token aur user data nikaal rahe hain
  useEffect(() => {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')

    // Agar pehle se token saved hai to state mein set karo
    if (savedToken && savedUser) {
      setToken(savedToken)
      setUser(JSON.parse(savedUser))
    }
    // Check complete hua - loading false karo
    setLoading(false)
  }, [])

  // Login function - token aur user data save karta hai
  const login = (tokenValue, userData) => {
    // State mein save karo
    setToken(tokenValue)
    setUser(userData)
    // LocalStorage mein save karo taake page refresh par bhi rahe
    localStorage.setItem('token', tokenValue)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  // Logout function - token aur user data hata deta hai
  const logout = () => {
    // State clear karo
    setToken(null)
    setUser(null)

    // LocalStorage se bhi hata do
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  // Yeh values poori app mein available hongi
  return (
    <AuthContext.Provider value={{ user, token, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

// Custom hook - kisi bhi component mein AuthContext use karne ke liye
// useAuth() likhne se user, token, login, logout sab mil jayega
export function useAuth() {
  return useContext(AuthContext)
}