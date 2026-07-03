import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'

// Auth Pages
import Login from './pages/Login'
import Register from './pages/Register'
import ForgotPassword from './pages/ForgotPassword'
import ResetPassword from './pages/ResetPassword'

// Protected Pages
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import ClientForm from './pages/ClientForm'
import Invoices from './pages/Invoices'
import InvoiceForm from './pages/InvoiceForm'
import InvoiceView from './pages/InvoiceView'

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          {/* ========================
              PUBLIC ROUTES
          ======================== */}
          <Route path="/login"           element={<Login />} />
          <Route path="/register"        element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* ========================
              PROTECTED ROUTES
          ======================== */}

          {/* Dashboard */}
          <Route path="/dashboard" element={
            <ProtectedRoute><Dashboard /></ProtectedRoute>
          } />

          {/* Clients */}
          <Route path="/clients" element={
            <ProtectedRoute><Clients /></ProtectedRoute>
          } />
          <Route path="/clients/add" element={
            <ProtectedRoute><ClientForm /></ProtectedRoute>
          } />
          <Route path="/clients/edit/:id" element={
            <ProtectedRoute><ClientForm /></ProtectedRoute>
          } />

          {/* Invoices */}
          <Route path="/invoices" element={
            <ProtectedRoute><Invoices /></ProtectedRoute>
          } />
          <Route path="/invoices/add" element={
            <ProtectedRoute><InvoiceForm /></ProtectedRoute>
          } />
          <Route path="/invoices/edit/:id" element={
            <ProtectedRoute><InvoiceForm /></ProtectedRoute>
          } />
          <Route path="/invoices/view/:id" element={
            <ProtectedRoute><InvoiceView /></ProtectedRoute>
          } />

          {/* Default Redirects */}
          <Route path="/"  element={<Navigate to="/dashboard" />} />
          <Route path="*"  element={<Navigate to="/dashboard" />} />

        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}

export default App