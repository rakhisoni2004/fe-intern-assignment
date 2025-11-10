import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Navbar() {
  const { user, logout } = useAuth()

  return (
    <header className="border-b border-slate-200 bg-white/70 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-semibold">
          <span className="text-indigo-600">FE</span> Intern
        </Link>
        <nav className="flex items-center gap-4">
          {user && (
            <>
              <NavLink className="hover:text-indigo-600" to="/dashboard">Dashboard</NavLink>
              <NavLink className="hover:text-indigo-600" to="/tasks">Tasks</NavLink>
              <NavLink className="hover:text-indigo-600" to="/profile">Profile</NavLink>
              <button className="btn btn-primary" onClick={logout}>Logout</button>
            </>
          )}
          {!user && (
            <>
              <NavLink to="/login" className="hover:text-indigo-600">Login</NavLink>
              <NavLink to="/register" className="btn btn-primary">Sign Up</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
