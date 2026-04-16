import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import UserForm, { type UserFormValues } from '../components/UserForm'
import type { User } from '../types/user'
import { userService } from '../services/userService'

export function EditUserPage() {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!id) {
      setError('Invalid user id.')
      setIsLoading(false)
      return
    }

    const loadUser = async () => {
      try {
        const loadedUser = await userService.getUser(id)
        setUser(loadedUser)
      } catch {
        setError('Failed to load the selected user.')
      } finally {
        setIsLoading(false)
      }
    }

    void loadUser()
  }, [id])

  const handleSubmit = async (values: UserFormValues) => {
    if (!id) {
      return
    }

    setError(null)
    setIsSubmitting(true)

    try {
      await userService.updateUser(id, values)
      navigate('/users')
    } catch {
      setError('Failed to update user.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return <p className="muted">Loading user...</p>
  }

  if (error) {
    return <p className="error-message">{error}</p>
  }

  if (!user) {
    return <p className="error-message">User not found.</p>
  }

  return (
    <div className="page-content">
      <h2>Edit user</h2>
      <div className="card">
        <UserForm
          initialValues={{
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
          }}
          onSubmit={handleSubmit}
          submitLabel={isSubmitting ? 'Saving...' : 'Save changes'}
          disabled={isSubmitting}
        />
      </div>
    </div>
  )
}
