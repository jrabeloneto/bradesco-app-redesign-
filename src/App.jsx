import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import './App.css'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Transfer from './pages/Transfer'
import Statement from './pages/Statement'
import Profile from './pages/Profile'

// Components
import Navigation from './components/Navigation'
import { AuthProvider } from './contexts/AuthContext'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  return (
    <AuthProvider>
      <Router>
        <div className="app">
          {/* Mobile App Container */}
          <div className="mobile-container">
            <Routes>
              <Route 
                path="/" 
                element={
                  isAuthenticated ? 
                  <Dashboard /> : 
                  <Login onLogin={() => setIsAuthenticated(true)} />
                } 
              />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/transfer" element={<Transfer />} />
              <Route path="/statement" element={<Statement />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
            
            {/* Bottom Navigation - Only show when authenticated */}
            {isAuthenticated && <Navigation />}
          </div>
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App

