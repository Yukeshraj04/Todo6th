import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../state/AuthContext.jsx'

export default function Register(){
  const { register } = useAuth()
  const nav = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const onSubmit = async (e) => {
    e.preventDefault()
    setError(''); setLoading(true)
    try{
      await register(name, email, password)
      nav('/app', { replace:true })
    }catch(err){
      setError(err.message)
    }finally{ setLoading(false) }
  }

  return (
    <div className="container">
      <div className="auth-card">
        <h2 className="auth-title">Create account</h2>
        <p className="auth-sub">Start organizing your tasks</p>
        <form onSubmit={onSubmit}>
          <div className="field">
            <label>Name</label>
            <input className="input" value={name} onChange={e=>setName(e.target.value)} placeholder="Jane Doe" required />
          </div>
          <div className="field">
            <label>Email</label>
            <input className="input" value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="you@example.com" required />
          </div>
          <div className="field">
            <label>Password</label>
            <input className="input" value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Create a strong password" required />
          </div>
          {error && <div className="error">{error}</div>}
          <button className="btn" style={{width:'100%', marginTop:8}} disabled={loading}>{loading? 'Creating...' : 'Create account'}</button>
        </form>
        <p style={{marginTop:14}}>Already have an account? <Link className="link" to="/login">Sign in</Link></p>
      </div>
    </div>
  )
}
