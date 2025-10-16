import { useState } from 'react'

export default function TaskForm({ onSubmit, initial }){
  const [title, setTitle] = useState(initial?.title || '')
  const [description, setDescription] = useState(initial?.description || '')
  const [dueDate, setDueDate] = useState(initial?.dueDate ? initial.dueDate.slice(0,10) : '')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    if(!title.trim()) { setError('Title is required'); return }
    setLoading(true); setError('')
    try{
      await onSubmit({ title, description, dueDate: dueDate || null })
      if(!initial){
        setTitle(''); setDescription(''); setDueDate('')
      }
    }catch(err){ setError(err.message) }
    finally{ setLoading(false) }
  }

  return (
    <form className="inline-form" onSubmit={submit}>
      <input className="input" placeholder="Task title" value={title} onChange={e=>setTitle(e.target.value)} />
      <input className="input" placeholder="Description (optional)" value={description} onChange={e=>setDescription(e.target.value)} />
      <input className="date" type="date" value={dueDate} onChange={e=>setDueDate(e.target.value)} />
      <button className="btn" disabled={loading}>{loading ? 'Saving...' : (initial ? 'Update' : 'Add Task')}</button>
      {error && <div className="error" style={{width:'100%'}}>{error}</div>}
    </form>
  )
}
