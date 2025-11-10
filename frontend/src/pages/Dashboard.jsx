import { useAuth } from '../context/AuthContext'
import Card from '../components/Card'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const { user } = useAuth()

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="mb-2 text-lg font-medium">Welcome, {user?.name}</h2>
          <p className="text-sm text-slate-600">Your email: {user?.email}</p>
        </Card>
        <Card>
          <h2 className="mb-2 text-lg font-medium">Quick Actions</h2>
          <div className="flex gap-3">
            <Link className="btn btn-primary" to="/tasks">Manage Tasks</Link>
            <Link className="btn btn-primary" to="/profile">Edit Profile</Link>
          </div>
        </Card>
      </div>
    </div>
  )
}
