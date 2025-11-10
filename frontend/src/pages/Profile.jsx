import { useEffect, useState } from 'react'
import api from '../api/axios'
import Card from '../components/Card'
import Input from '../components/Input'
import Button from '../components/Button'
import { useAuth } from '../context/AuthContext'

export default function Profile() {
  const { setUser } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [msg, setMsg] = useState('')

  useEffect(() => {
    api.get('/users/me').then(res => setForm({ name: res.data.name, email: res.data.email, password: '' }))
  }, [])

  const onChange = (e) => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = async (e) => {
    e.preventDefault()
    setMsg('')
    const { data } = await api.put('/users/me', form)
    setUser(data)
    setMsg('Profile updated')
  }

  return (
    <div className="max-w-xl">
      <h1 className="mb-4 text-2xl font-semibold">Profile</h1>
      <Card>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input label="Name" name="name" value={form.name} onChange={onChange} />
          <Input label="Email" name="email" type="email" value={form.email} onChange={onChange} />
          <Input label="New Password" name="password" type="password" value={form.password} onChange={onChange} />
          {msg && <p className="text-sm text-green-600">{msg}</p>}
          <Button type="submit">Save</Button>
        </form>
      </Card>
    </div>
  )
}
