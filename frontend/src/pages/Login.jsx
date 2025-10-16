import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function Login(){
  const { login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try{
      await login(email, password)
      const dest = loc.state?.from?.pathname || '/app'
      nav(dest, { replace:true })
    }catch(err){
      setError(err.message)
    }finally{ setLoading(false) }
  }

  return (
    <div className="container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome back</h2>
        <p className="auth-sub">Log in to manage your tasks</p>
        <form onSubmit={onSubmit}>
          <div className="field">
            <label>Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
          </div>
          <div className="field">
            <label>Password</label>
            <input className="input" value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="••••••••" required />
          </div>
          {error && <div className="error">{error}</div>}
          <button className="btn" style={{width:'100%', marginTop:8}} disabled={loading}>{loading? 'Signing in...' : 'Sign in'}</button>
        </form>
        <p style={{marginTop:14}}>New here? <Link className="link" to="/register">Create an account</Link></p>
      </div>
    </div>
  )
}
