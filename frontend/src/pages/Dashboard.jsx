import { useEffect, useState } from 'react'
import { api } from '../utils/api.js'
import TaskForm from '../components/TaskForm.jsx'
import TaskItem from '../components/TaskItem.jsx'

export default function Dashboard(){
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all') // all | active | completed

  const load = async () => {
    setError('')
    try{
      const data = await api.get('/tasks')
      setTasks(data)
    }catch(err){ setError(err.message) }
    finally{ setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const addTask = async (payload) => {
    const created = await api.post('/tasks', payload)
    setTasks(prev => [created, ...prev])
  }

  const updateTask = async (id, patch) => {
    const updated = await api.put(`/tasks/${id}`, patch)
    setTasks(prev => prev.map(t => t._id === id ? updated : t))
  }

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`)
    setTasks(prev => prev.filter(t => t._id !== id))
  }

  const visible = tasks.filter(t => filter==='all' ? true : filter==='active' ? !t.completed : t.completed)

  return (
    <div className="container">
      <div className="grid">
        <div className="card">
          <h3 className="card-title">Add Task</h3>
          <TaskForm onSubmit={addTask} />
        </div>
        <div className="card">
          <h3 className="card-title">Filters</h3>
          <div className="inline-form">
            <select className="select" value={filter} onChange={e=>setFilter(e.target.value)}>
              <option value="all">All</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
            </select>
            <button className="btn secondary" onClick={load}>Refresh</button>
          </div>
        </div>
      </div>

      <div style={{height:16}} />

      <div className="panel" style={{padding:16}}>
        <h3 className="card-title" style={{marginTop:0}}>Your Tasks</h3>
        {error && <div className="error">{error}</div>}
        {loading ? (
          <div>Loading...</div>
        ) : (
          <div className="task-list">
            {visible.length === 0 && <div className="muted">No tasks yet</div>}
            {visible.map(t => (
              <TaskItem key={t._id} task={t} onUpdate={updateTask} onDelete={deleteTask} />
            ))}
          </div>
        )}
      </div>

      <div className="footer">Built with MERN • Cookies auth • Clean UI</div>
    </div>
  )
}
