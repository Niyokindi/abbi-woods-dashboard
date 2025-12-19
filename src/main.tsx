import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Dashboard } from './components/Dashboard'
import { AppleDashboard } from './components/AppleDashboard'
import { YouTubeDashboard } from './components/YouTubeDashboard'
import './index.css'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/apple" element={<AppleDashboard />} />
        <Route path="/youtube" element={<YouTubeDashboard />} />
        {/* Placeholder routes */}
        <Route path="/social" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
