import { useEffect, useRef, useState, type FormEvent } from 'react'
import { isValidPhoneNumber, type CountryCode } from 'libphonenumber-js'
import { Stack } from './Layout'
import { Button } from './Button'
import { Checkbox, RadioGroup, Switch } from './Choices'
import { TextField } from './TextField'
import { Select } from './Select'
import { rules } from './passwordRules'

const workspaces = [{ id: 'personal', name: 'Personal' }, { id: 'team', name: 'Team' }]
const delivery = ['Email', 'Text message', 'Push notification'].map(label => ({ label, value: label }))

export type SignupSection = 'identity' | 'password' | 'contact' | 'preferences' | 'consent'

export function Signup({ section }: { section?: SignupSection } = {}) {
  const show = (part: SignupSection) => !section || section === part
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [country, setCountry] = useState<CountryCode>('IN')
  const [workspace, setWorkspace] = useState('personal')
  const [method, setMethod] = useState('Email')
  const [alerts, setAlerts] = useState(false)
  const [terms, setTerms] = useState(false)
  const [simulateFailure, setSimulateFailure] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState<'idle' | 'pending' | 'failed' | 'done'>('idle')
  const timer = useRef<number>(undefined)
  const result = useRef<HTMLHeadingElement>(null)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  useEffect(() => {
    if (status === 'done') result.current?.focus()
  }, [status])

  const errors = {
    name: !name.trim() && 'Enter your full name.',
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) && 'Enter a valid email address.',
    password: !rules.every(rule => rule.passes(password)) && 'Meet all three password requirements.',
    phone: method === 'Text message' && !phone.trim() ? 'Enter a phone number for text messages.'
      : !!phone.trim() && !isValidPhoneNumber(phone, country) && 'Check the number and calling code.',
    terms: !terms && 'Agree to the terms to continue.'
  }
  function feedback(key: keyof typeof errors) {
    const message = errors[key]
    return submitted && message ? { kind: 'error' as const, message } : undefined
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'pending') return
    setSubmitted(true)
    const first = Object.entries(errors).find(([, message]) => message)
    if (first) {
      setStatus('idle')
      const control = event.currentTarget.querySelector<HTMLInputElement>(
        first[0] === 'terms' ? 'input[type=checkbox]' : 'input[name="' + first[0] + '"]'
      )
      control?.focus()
      return
    }
    setStatus('pending')
    setSimulateFailure(false)
    timer.current = window.setTimeout(() => {
      setStatus(simulateFailure ? 'failed' : 'done')
      if (!simulateFailure) setPassword('')
    }, 900)
  }

  const pending = status === 'pending'
  return (
    <section className="signup mx-auto max-w-[440px]">
      {status === 'done' ? <>
        <h2 ref={result} tabIndex={-1}>Account created in the demo</h2>
        <p>No account was created online.</p>
        <Button label="Start again" onPress={() => {
          setName('')
          setEmail('')
          setPhone('')
          setCountry('IN')
          setWorkspace('personal')
          setMethod('Email')
          setAlerts(false)
          setTerms(false)
          setSubmitted(false)
          setStatus('idle')
        }} />
      </> : <form onSubmit={section ? event => event.preventDefault() : submit} noValidate>
        <Stack as="fieldset" gap="form" disabled={pending}>
          {!section && <>
            <h2>Create your account</h2>
            <div>All fields are required except phone. This is a demo.</div>
          </>}
          {show('identity') && <>
            <TextField name="name" label="Full name" value={name} onChange={setName}
              autoComplete="name" feedback={feedback('name')} />
            <TextField name="email" label="Email address" type="email" value={email} onChange={setEmail}
              autoComplete="email" feedback={feedback('email')} />
          </>}
          {show('password') && <>
            <TextField name="password" label="Create password" type="password" value={password}
              onChange={setPassword} autoComplete="new-password" rules={rules} feedback={feedback('password')} />
          </>}
          {show('contact') && <>
            <TextField name="phone" label={method === 'Text message' ? 'Phone number' : 'Phone number (optional)'}
              type="tel" country={country} onCountryChange={setCountry} autoComplete="tel-national"
              value={phone} onChange={setPhone} feedback={feedback('phone')} />
          </>}
          {show('preferences') && <>
            <Select label="Workspace" options={workspaces} value={workspace} onChange={setWorkspace} disabled={pending} />
            <RadioGroup label="Delivery method" options={delivery} value={method} onChange={setMethod} />
            <Switch label="Email alerts" checked={alerts} onChange={setAlerts} />
          </>}
          {show('consent') && <>
            <Checkbox label="I agree to the terms" checked={terms} onChange={setTerms} error={feedback('terms')?.message} />
          </>}
          {!section && <Button type="submit" size="lg" label={pending ? 'Creating account…' : 'Create account'} isPending={pending} />}
        </Stack>
        <div role="status">{pending && 'Creating your demo account…'}</div>
        {status === 'failed' && <p role="alert" className="choice-error">Couldn’t create the account. Your entries are saved. Try again.</p>}
        {!section && <div className="mt-6">
          <Checkbox label="Simulate a failed submission" checked={simulateFailure}
            onChange={setSimulateFailure} disabled={pending} />
        </div>}
      </form>}
    </section>
  )
}
