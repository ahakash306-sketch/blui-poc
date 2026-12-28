import { useState } from 'react'
import { Link, Lock, Mail, Search } from 'lucide-react'
import type { CountryCode } from 'libphonenumber-js'
import { Select } from './Select'
import { TextField, countries } from './TextField'

const rules = [
  { label: 'At least 8 characters', passes: (value: string) => Array.from(value).length >= 8 },
  { label: 'At least 1 number', passes: (value: string) => /[0-9]/.test(value) },
  { label: 'At least 1 special character', passes: (value: string) => /[\p{P}\p{S}]/u.test(value) }
]

export function Fields() {
  const [values, setValues] = useState<Record<string, string>>({})
  const [country, setCountry] = useState<CountryCode>('IN')
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const markTouched = (name: string) => () => setTouched(prev => ({ ...prev, [name]: true }))
  const bind = (name: string) => ({
    name, value: values[name] ?? '',
    onChange: (value: string) => setValues(previous => ({ ...previous, [name]: value }))
  })
  const email = values.email ?? ''
  const invalid = touched.email && email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  const phone = values.phone?.trim() ?? ''
  const website = values.website?.trim() ?? ''
  const invalidPhone = touched.phone && phone && !/\d/.test(phone)
  const invalidWebsite = touched.website && website && (!/^https?:\/\//i.test(website) || !URL.canParse(website))
  return (
    <section className="field-grid">
      <TextField {...bind('name')} label="Full name" autoComplete="name" />
      <TextField {...bind('email')} label="Email address" type="email" autoComplete="email" icon={Mail}
        onBlur={markTouched('email')}
        feedback={invalid ? { kind: 'error', message: 'Enter a valid email address.' }
          : { kind: 'helper', message: 'Use your work email.' }} />
      <TextField {...bind('password')} label="Create password" type="password" autoComplete="new-password"
        icon={Lock} rules={rules} />
      <TextField {...bind('search')} label="Search" type="search" icon={Search} />
      <TextField {...bind('phone')} label="Phone number" type="tel" country={country}
        onCountryChange={setCountry} autoComplete="tel-national"
        onBlur={markTouched('phone')}
        feedback={invalidPhone ? { kind: 'error', message: 'Enter a phone number with digits.' } : undefined} />
      <TextField {...bind('website')} label="Website" type="url" icon={Link} autoComplete="url"
        onBlur={markTouched('website')}
        feedback={invalidWebsite ? { kind: 'error', message: 'Enter a full URL, such as https://example.com.' } : undefined} />
      <TextField {...bind('quantity')} label="Quantity" type="number"
        feedback={{ kind: 'helper', message: 'Whole numbers only.' }} />
      <Select label="Country" options={countries} value={values.country ?? ''} onChange={bind('country').onChange} searchable />
      <TextField {...bind('message')} label="Message" rows={4} />
    </section>
  )
}
