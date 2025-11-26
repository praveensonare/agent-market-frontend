import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Login from './pages/Login'
import ConsumerDashboard from './pages/consumer/Dashboard'
import ConsumerAgents from './pages/consumer/Agents'
import ConsumerAnalytics from './pages/consumer/Analytics'
import SMEDashboard from './pages/sme/Dashboard'
import SMEAgents from './pages/sme/Agents'
import SMEAnalytics from './pages/sme/Analytics'

const ProtectedRoute = ({ children, requiredRole }: { children: React.ReactNode, requiredRole?: 'consumer' | 'sme' }) => {
  const { user } = useAuth()

  if (!user) {
    return <Navigate to="/" replace />
  }

  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to={user.role === 'consumer' ? '/user/dashboard' : '/sme/dashboard'} replace />
  }

  return <>{children}</>
}

function AppRoutes() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to={user.role === 'consumer' ? '/user/dashboard' : '/sme/dashboard'} replace /> : <Login />} />

      {/* Consumer Routes */}
      <Route path="/user/dashboard" element={<ProtectedRoute requiredRole="consumer"><ConsumerDashboard /></ProtectedRoute>} />
      <Route path="/user/agent" element={<ProtectedRoute requiredRole="consumer"><ConsumerAgents /></ProtectedRoute>} />
      <Route path="/user/analytics" element={<ProtectedRoute requiredRole="consumer"><ConsumerAnalytics /></ProtectedRoute>} />

      {/* SME Routes */}
      <Route path="/sme/dashboard" element={<ProtectedRoute requiredRole="sme"><SMEDashboard /></ProtectedRoute>} />
      <Route path="/sme/agent" element={<ProtectedRoute requiredRole="sme"><SMEAgents /></ProtectedRoute>} />
      <Route path="/sme/analytics" element={<ProtectedRoute requiredRole="sme"><SMEAnalytics /></ProtectedRoute>} />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

function App() {
  return (
    <Router>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </Router>
  )
}

export default App
