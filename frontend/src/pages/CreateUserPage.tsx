import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserForm, { type UserFormValues } from '../components/UserForm'
import { userService } from '../services/userService'

export function CreateUserPage() {
  const navigate = useNavigate()
  const [error, setError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (values: UserFormValues) => {
    setError(null)
    setIsSubmitting(true)

    try {
      await userService.createUser(values)
      navigate('/users')
    } catch {
      setError('Unable to create user.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="stack">
      <h2>Create User</h2>
      {error && <p className="error-message">{error}</p>}
      <UserForm
        submitLabel={isSubmitting ? 'Creating...' : 'Create user'}
        disabled={isSubmitting}
        onSubmit={handleSubmit}
      />
    </section>
  )
}
