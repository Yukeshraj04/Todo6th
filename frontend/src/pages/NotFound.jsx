import { Link } from 'react-router-dom'

export default function NotFound(){
  return (
    <div className="container">
      <div className="auth-card" style={{textAlign:'center'}}>
        <h2 className="auth-title">404</h2>
        <p className="auth-sub">Page not found</p>
        <Link className="btn" to="/">Go Home</Link>
      </div>
    </div>
  )
}
