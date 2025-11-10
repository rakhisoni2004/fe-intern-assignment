import { useEffect, useMemo, useState } from 'react'
import api from '../api/axios'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'

const empty = { title: '', description: '', status: 'todo', priority: 'medium', dueDate: '' }

export default function Tasks() {
  const [items, setItems] = useState([])
  const [total, setTotal] = useState(0)
  const [q, setQ] = useState('')
  const [status, setStatus] = useState('')
  const [priority, setPriority] = useState('')
  const [page, setPage] = useState(1)
  const [form, setForm] = useState(empty)

  const fetchData = async () => {
    const { data } = await api.get('/tasks', { params: { q, status, priority, page, limit: 10 } })
    setItems(data.items); setTotal(data.total)
  }

  useEffect(() => { fetchData() }, [q, status, priority, page])

  const pages = useMemo(() => Math.ceil((total||0)/10), [total])

  const create = async (e) => {
    e.preventDefault()
    await api.post('/tasks', form)
    setForm(empty)
    fetchData()
  }

  const update = async (id, patch) => {
    await api.put(`/tasks/${id}`, patch)
    fetchData()
  }

  const remove = async (id) => {
    await api.delete(`/tasks/${id}`)
    fetchData()
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Tasks</h1>

      <Card>
        <form onSubmit={create} className="grid gap-3 md:grid-cols-5">
          <Input label="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
          <Input label="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <div>
            <label className="text-sm text-slate-600">Status</label>
            <select className="input" value={form.status} onChange={e=>setForm({...form, status:e.target.value})}>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-600">Priority</label>
            <select className="input" value={form.priority} onChange={e=>setForm({...form, priority:e.target.value})}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-600">Due Date</label>
            <input className="input" type="date" value={form.dueDate} onChange={e=>setForm({...form, dueDate:e.target.value})} />
          </div>
          <div className="md:col-span-5">
            <Button type="submit">Add Task</Button>
          </div>
        </form>
      </Card>

      <Card>
        <div className="grid gap-3 md:grid-cols-4">
          <Input label="Search" value={q} onChange={e=>setQ(e.target.value)} placeholder="Title contains..." />
          <div>
            <label className="text-sm text-slate-600">Filter Status</label>
            <select className="input" value={status} onChange={e=>setStatus(e.target.value)}>
              <option value="">All</option>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="done">Done</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-slate-600">Filter Priority</label>
            <select className="input" value={priority} onChange={e=>setPriority(e.target.value)}>
              <option value="">All</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <div className="flex items-end">
            <span className="text-sm text-slate-600">Total: {total}</span>
          </div>
        </div>
      </Card>

      <div className="grid gap-4">
        {items.map(t => (
          <Card key={t._id} className="flex items-start justify-between gap-4">
            <div>
              <h3 className="text-lg font-medium">{t.title}</h3>
              <p className="text-sm text-slate-600">{t.description}</p>
              <p className="text-xs text-slate-500">Status: {t.status} • Priority: {t.priority}</p>
            </div>
            <div className="flex gap-2">
              <select className="input" value={t.status} onChange={e=>update(t._id, { status: e.target.value })}>
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="done">Done</option>
              </select>
              <button className="btn btn-primary" onClick={()=>remove(t._id)}>Delete</button>
            </div>
          </Card>
        ))}
      </div>

      {pages > 1 && (
        <div className="flex gap-2">
          {Array.from({ length: pages }, (_, i) => (
            <button key={i} className={`btn ${i+1===page?'btn-primary':''}`} onClick={()=>setPage(i+1)}>{i+1}</button>
          ))}
        </div>
      )}
    </div>
  )
}
