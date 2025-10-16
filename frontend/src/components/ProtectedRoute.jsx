import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth()
  const loc = useLocation()

  if (loading) return <div className="container"><div className="panel" style={{padding:20}}>Loading...</div></div>
  if (!user) return <Navigate to="/login" state={{ from: loc }} replace />
  return children
}
