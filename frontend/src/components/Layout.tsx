import { Link, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { clearAuthToken, getAuthToken } from '../services/auth'

export function Layout() {
  const navigate = useNavigate()
  const isAuthenticated = Boolean(getAuthToken())

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  const handleLogout = () => {
    clearAuthToken()
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <h1>User Management</h1>
        <nav>
          <>
            <Link to="/users">Users</Link>
            <Link to="/users/new">Create User</Link>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        </nav>
      </header>
      <main className="app-main">
        <Outlet />
      </main>
    </div>
  )
}
