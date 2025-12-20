import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Dashboard } from './components/Dashboard'
import { AppleDashboard } from './components/AppleDashboard'
import { YouTubeDashboard } from './components/YouTubeDashboard'
import { SocialDashboard } from './components/SocialDashboard'
import './index.css'

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/apple" element={<AppleDashboard />} />
        <Route path="/youtube" element={<YouTubeDashboard />} />
        <Route path="/social" element={<SocialDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
