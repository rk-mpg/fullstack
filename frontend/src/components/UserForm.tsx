import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

export interface UserFormValues {
  firstName: string
  lastName: string
  email: string
}

interface UserFormProps {
  initialValues?: UserFormValues
  onSubmit: (payload: UserFormValues) => Promise<void>
  submitLabel: string
  disabled?: boolean
}

const defaultValues: UserFormValues = {
  firstName: '',
  lastName: '',
  email: '',
}

export default function UserForm({
  initialValues,
  onSubmit,
  submitLabel,
  disabled = false,
}: UserFormProps) {
  const [form, setForm] = useState<UserFormValues>(defaultValues)

  useEffect(() => {
    setForm(initialValues ?? defaultValues)
  }, [initialValues])

  const handleChange = (field: keyof UserFormValues, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value,
    }))
  }

  const submitHandler = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    await onSubmit({
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim(),
    })
  }

  return (
    <form className="card form-grid" onSubmit={submitHandler}>
      <label htmlFor="firstName">First name</label>
      <input
        id="firstName"
        value={form.firstName}
        onChange={(event) => handleChange('firstName', event.target.value)}
        maxLength={100}
        required
      />

      <label htmlFor="lastName">Last name</label>
      <input
        id="lastName"
        value={form.lastName}
        onChange={(event) => handleChange('lastName', event.target.value)}
        maxLength={100}
        required
      />

      <label htmlFor="email">Email</label>
      <input
        id="email"
        type="email"
        value={form.email}
        onChange={(event) => handleChange('email', event.target.value)}
        maxLength={200}
        required
      />

      <button type="submit" disabled={disabled}>
        {submitLabel}
      </button>
    </form>
  )
}
