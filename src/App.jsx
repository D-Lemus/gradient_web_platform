import { useEffect } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Portal from './pages/Portal.jsx'

// The landing page is its own static page, outside React.
function ToLanding() {
  useEffect(() => {
    window.location.replace('/landing.html')
  }, [])
  return null
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<ToLanding />} />
      <Route path="/portal" element={<Portal />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}

export default App
