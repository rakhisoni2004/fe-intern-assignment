import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Input from '../components/Input'
import Button from '../components/Button'
import Card from '../components/Card'

export default function Register() {
  const { register: signup } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await signup(name, email, password)
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    }
  }

  return (
    <div className="container grid min-h-[70vh] place-items-center">
      <Card className="w-full max-w-md">
        <h1 className="mb-6 text-2xl font-semibold">Create your account</h1>
        <form onSubmit={onSubmit} className="space-y-4">
          <Input label="Name" value={name} onChange={e=>setName(e.target.value)} />
          <Input label="Email" type="email" value={email} onChange={e=>setEmail(e.target.value)} />
          <Input label="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          {error && <p className="text-sm text-rose-600">{error}</p>}
          <Button type="submit" className="w-full">Sign Up</Button>
        </form>
      </Card>
    </div>
  )
}
