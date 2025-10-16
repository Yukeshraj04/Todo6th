import { Link, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function Navbar(){
  const { user, logout } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()

  const handleLogout = async () => {
    await logout()
    nav('/login')
  }

  const isAuthPage = loc.pathname === '/login' || loc.pathname === '/register'

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link className="brand" to="/">
          <span className="brand-badge">✓</span>
          <span>To-Do Manager</span>
        </Link>
        <div className="nav-actions">
          {user ? (
            <>
              <span className="badge">{user.name}</span>
              <button className="btn danger" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            !isAuthPage && (
              <>
                <Link className="btn secondary" to="/login">Login</Link>
                <Link className="btn" to="/register">Register</Link>
              </>
            )
          )}
        </div>
      </div>
    </header>
  )
}
