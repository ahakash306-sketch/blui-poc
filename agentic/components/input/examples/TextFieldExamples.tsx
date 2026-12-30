import { useState } from 'react'
import { Mail, Search } from 'lucide-react'
import type { CountryCode } from 'libphonenumber-js'
import { TextField } from '../../../../src/TextField'
import '../../../../src/button.css'
import '../../../../src/field-tokens.css'
import '../../../../src/motion.css'

export function TextFieldExamples() {
  const [email, setEmail] = useState('')
  const [search, setSearch] = useState('')
  const [phone, setPhone] = useState('')
  const [country, setCountry] = useState<CountryCode>('IN')
  const [message, setMessage] = useState('')
  const [quantity, setQuantity] = useState('')
  const [touched, setTouched] = useState(false)
  const invalid = touched && email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  return <section aria-label="Contact details">
    <TextField label="Email address" type="email" icon={Mail}
      value={email} onChange={setEmail} onBlur={() => setTouched(true)}
      name="email" autoComplete="email"
      feedback={invalid ? { kind: 'error', message: 'Enter a valid email address.' }
        : { kind: 'helper', message: 'Use your work email.' }} />
    <TextField label="Search contacts" type="search" icon={Search}
      value={search} onChange={setSearch} />
    <TextField label="Phone number" type="tel" country={country}
      onCountryChange={setCountry} value={phone} onChange={setPhone}
      autoComplete="tel-national" />
    <TextField label="Quantity" type="number" value={quantity} onChange={setQuantity}
      feedback={{ kind: 'helper', message: 'Whole digits only.' }} />
    <TextField label="Message" rows={4} value={message} onChange={setMessage} />
  </section>
}
