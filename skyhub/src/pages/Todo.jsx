import { useEffect, useState } from 'react'

export default function Todo() {
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('tasks') || '[]'))
  const [text, setText] = useState('')

  useEffect(() => { localStorage.setItem('tasks', JSON.stringify(tasks)) }, [tasks])

  const add = e => {
    e.preventDefault()
    if (!text.trim()) return
    setTasks([...tasks, { id: Date.now(), text: text.trim(), done: false }])
    setText('')
  }
  const toggle = id => setTasks(tasks.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  const remove = id => setTasks(tasks.filter(t => t.id !== id))

  return (
    <div className="page">
      <h2>To-Do List</h2>
      <form onSubmit={add} className="row">
        <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a task…" aria-label="Task" />
        <button className="btn">Add</button>
      </form>
      <ul className="list">
        {tasks.map(t => (
          <li key={t.id} className="fade-in">
            <label className={t.done ? 'done' : ''}>
              <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} /> {t.text}
            </label>
            <button className="icon-btn" onClick={() => remove(t.id)} aria-label="Delete">✕</button>
          </li>
        ))}
      </ul>
      <p className="muted">{tasks.filter(t => !t.done).length} of {tasks.length} tasks remaining</p>
    </div>
  )
}
