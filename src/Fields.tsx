import { useState } from 'react'
import { Link, Lock, Mail, Phone, Search } from 'lucide-react'
import { TextField } from './TextField'

const rules = [
  { label: 'At least 8 characters', passes: (value: string) => Array.from(value).length >= 8 },
  { label: 'At least 1 number', passes: (value: string) => /[0-9]/.test(value) },
  { label: 'At least 1 special character', passes: (value: string) => /[\p{P}\p{S}]/u.test(value) }
]

export function Fields() {
  const [values, setValues] = useState<Record<string, string>>({})
  const [emailTouched, setEmailTouched] = useState(false)
  const bind = (name: string) => ({
    name, value: values[name] ?? '',
    onChange: (value: string) => setValues(previous => ({ ...previous, [name]: value }))
  })
  const email = values.email ?? ''
  const invalid = emailTouched && email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  return (
    <section className="field-grid">
      <TextField {...bind('name')} label="Full name" autoComplete="name" />
      <TextField {...bind('email')} label="Email address" type="email" autoComplete="email" icon={Mail}
        onBlur={() => setEmailTouched(true)}
        feedback={invalid ? { kind: 'error', message: 'Enter a valid email address.' }
          : { kind: 'helper', message: 'Use your work email.' }} />
      <TextField {...bind('password')} label="Create password" type="password" autoComplete="new-password"
        icon={Lock} rules={rules} />
      <TextField {...bind('search')} label="Search" type="search" icon={Search} />
      <TextField {...bind('phone')} label="Phone number" type="tel" icon={Phone} autoComplete="tel" />
      <TextField {...bind('website')} label="Website" type="url" icon={Link} autoComplete="url" />
      <TextField {...bind('quantity')} label="Quantity" type="number" />
    </section>
  )
}
