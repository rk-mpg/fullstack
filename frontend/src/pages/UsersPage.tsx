import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userService } from '../services/userService'
import type { User } from '../types/user'

export function UsersPage() {
  const navigate = useNavigate()
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadUsers = async () => {
    setError(null)
    setIsLoading(true)

    try {
      const data = await userService.getUsers()
      setUsers(data)
    } catch {
      setError('Failed to load users.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    void loadUsers()
  }, [])

  const handleDelete = async (id: string) => {
    const confirmed = window.confirm('Are you sure you want to delete this user?')
    if (!confirmed) {
      return
    }

    try {
      await userService.deleteUser(id)
      await loadUsers()
    } catch {
      setError('Failed to delete the user.')
    }
  }

  return (
    <div className="stack">
      <div className="page-header">
        <h2>Users</h2>
        <button type="button" onClick={() => navigate('/users/new')}>
          Add User
        </button>
      </div>

      {error && <p className="error-message">{error}</p>}

      {isLoading ? (
        <p>Loading users...</p>
      ) : users.length === 0 ? (
        <div className="card">
          <p>No users found.</p>
        </div>
      ) : (
        <div className="card table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{`${user.firstName} ${user.lastName}`}</td>
                  <td>{user.email}</td>
                  <td>{new Date(user.createdAtUtc).toLocaleString()}</td>
                  <td>
                    <div className="actions">
                      <button type="button" onClick={() => navigate(`/users/${user.id}/edit`)}>
                        Edit
                      </button>
                      <button type="button" className="danger" onClick={() => void handleDelete(user.id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
