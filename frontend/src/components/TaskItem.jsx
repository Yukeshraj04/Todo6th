import { useState } from 'react'
import TaskForm from './TaskForm.jsx'

export default function TaskItem({ task, onUpdate, onDelete }){
  const [editing, setEditing] = useState(false)

  const toggleComplete = () => onUpdate(task._id, { completed: !task.completed })

  const saveEdit = async (payload) => {
    await onUpdate(task._id, payload)
    setEditing(false)
  }

  return (
    <div className={`task ${task.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={task.completed} onChange={toggleComplete} />

      <div style={{flex:1}}>
        {editing ? (
          <TaskForm initial={task} onSubmit={saveEdit} />
        ) : (
          <div>
            <div className="task-title">{task.title}</div>
            {task.description && <div className="task-desc">{task.description}</div>}
            {task.dueDate && <div className="badge" style={{marginTop:6}}>Due {new Date(task.dueDate).toLocaleDateString()}</div>}
          </div>
        )}
      </div>

      {!editing && (
        <div className="task-actions">
          {task.completed ? (
            <button className="btn" onClick={() => onUpdate(task._id, { completed: false })}>Mark Active</button>
          ) : (
            <button className="btn" onClick={() => onUpdate(task._id, { completed: true })}>Complete</button>
          )}
          <button className="btn secondary" onClick={() => setEditing(true)}>Edit</button>
          <button className="btn danger" onClick={() => onDelete(task._id)}>Delete</button>
        </div>
      )}
    </div>
  )
}

