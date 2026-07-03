// React library import kar rahe hain
import React from 'react'

// ReactDOM import kar rahe hain - React ko browser mein dikhane ke liye
import ReactDOM from 'react-dom/client'

// Main App component import kar rahe hain
import App from './App.jsx'

// Global CSS import kar rahe hain - poori app mein lagegi
import './assets/css/index.css'

// Browser mein 'root' div dhundh kar React app us mein render kar rahe hain
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)