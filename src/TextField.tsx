import { useRef, useState } from 'react'
import { Description, FieldError, Input, Label, TextArea, TextField as HeroField } from '@heroui/react'
import { getCountries, getCountryCallingCode, type CountryCode } from 'libphonenumber-js'
import { Select } from './Select'
import { Circle, CircleAlert, CircleCheck, Eye, EyeOff, Info, LoaderCircle, TriangleAlert, X, type LucideIcon } from 'lucide-react'
import './text-field.css'

const indicators = { helper: Info, error: CircleAlert, warning: TriangleAlert, success: CircleCheck, loading: LoaderCircle }
type Feedback = { kind: keyof typeof indicators; message: string }
type Rule = { label: string; passes: (value: string) => boolean }
const regionNames = new Intl.DisplayNames(['en'], { type: 'region' })
export const countries = getCountries().map(code => ({
  id: code, name: regionNames.of(code) ?? code, prefix: '+' + getCountryCallingCode(code)
})).sort((a, b) => a.name.localeCompare(b.name))

type Props = {
  label: string
  type?: 'text' | 'email' | 'password' | 'search' | 'tel' | 'url' | 'number'
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  icon?: LucideIcon
  feedback?: Feedback
  rules?: Rule[]
  disabled?: boolean
  readOnly?: boolean
  autoComplete?: string
  name?: string
  rows?: number
  country?: CountryCode
  onCountryChange?: (country: CountryCode) => void
}

export function TextField({ label, type = 'text', value, onChange, onBlur, icon: Icon, feedback,
  rules = [], disabled, readOnly, autoComplete, name, rows, country, onCountryChange }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [revealed, setRevealed] = useState(false)
  const [showLabel, setShowLabel] = useState(false)
  const labelEvents = {
    onFocus: () => setShowLabel(true),
    onClick: () => setShowLabel(true),
    onBlur: () => setShowLabel(false),
  }
  const password = type === 'password'
  const numeric = type === 'number'
  const prefix = type === 'tel' && country ? '+' + getCountryCallingCode(country) : ''
  const change = (next: string) => {
    // Reject mixed input as a unit so pasting "1.5" never becomes "15".
    if (numeric && !/^[0-9]*$/.test(next)) return
    if (type === 'tel') {
      if (prefix && next.startsWith(prefix)) next = next.slice(prefix.length).trimStart()
      if ((prefix && next.includes('+')) || !/^\+?[0-9 ().-]*$/.test(next)) return
      if (next.replace(/\D/g, '').length + Math.max(0, prefix.length - 1) > 15) return
    }
    setShowLabel(next === '')
    onChange(next)
  }
  const clearable = type === 'search' && value !== '' && !readOnly
  const Action = password ? (revealed ? EyeOff : Eye) : X
  const Indicator = feedback && indicators[feedback.kind]
  const results = rules.map(rule => ({ label: rule.label, met: rule.passes(value) }))
  const count = results.filter(rule => rule.met).length

  const checklist = results.length > 0 && (<>
    <span role="status">{count} of {results.length} requirements met</span>
    <ul>
      {results.map(rule => (
        <li key={rule.label} className={rule.met ? 'success' : undefined}>
          {rule.met ? <CircleCheck size={16} aria-hidden /> : <Circle size={16} aria-hidden />}
          <span className="sr-only">{rule.met ? 'Met: ' : 'Still needed: '}</span>
          {rule.label}
        </li>
      ))}
    </ul>
  </>)

  return (
    <>
      <HeroField className="blui-field" type={numeric || (password && revealed) ? 'text' : type}
        value={value} onChange={change} onBlur={onBlur} name={name} autoComplete={autoComplete}
        isDisabled={disabled} isReadOnly={readOnly} isInvalid={feedback?.kind === 'error'}>
        <div className="field-control" data-filled={value !== ''} data-multiline={!!rows} data-label-active={showLabel && !disabled}
          onClick={event => {
            // Padding is part of the activation target; nested actions retain their own behavior.
            if (disabled || !(event.target instanceof HTMLElement)) return
            if (event.target === event.currentTarget || event.target.classList.contains('field-stack')) {
              event.currentTarget.querySelector<HTMLInputElement | HTMLTextAreaElement>('.field-stack input, .field-stack textarea')?.focus()
              setShowLabel(true)
            }
          }}>
          {prefix && (
            <div className="country-divider">
              <Select label="Country calling code" options={countries} value={country!} compact searchable
                disabled={disabled || readOnly || !onCountryChange}
                onChange={id => onCountryChange?.(id as CountryCode)} />
            </div>
          )}
          {Icon && <Icon aria-hidden size={20} />}
          <div className="field-stack">
            <Label>{label}</Label>
            {rows ? <TextArea rows={rows} {...labelEvents} /> : (
              <Input ref={input} {...labelEvents} inputMode={numeric ? 'numeric' : undefined}
                pattern={numeric ? '[0-9]*' : undefined} />
            )}
          </div>
          {(password || clearable) && (
            <button type="button" disabled={disabled} className="field-action"
              aria-label={password ? (revealed ? 'Hide password' : 'Show password') : 'Clear search'}
              onClick={() => {
                if (password) setRevealed(!revealed)
                else {
                  onChange('')
                  setShowLabel(true)
                  input.current?.focus()
                }
              }}>
              <Action size={20} aria-hidden />
            </button>
          )}
        </div>
        {feedback?.kind === 'error' && (
          <FieldError className="field-feedback error">
            <CircleAlert aria-hidden size={16} /><span role="alert">{feedback.message}</span>
          </FieldError>
        )}
        {feedback && feedback.kind !== 'error' && Indicator && (
          <Description className="field-description">
            <span className={'field-feedback ' + feedback.kind} role="status">
              <Indicator size={16} aria-hidden />{feedback.message}
            </span>
          </Description>
        )}
        {checklist && feedback?.kind !== 'error' && (
          <Description className="field-description">{checklist}</Description>
        )}
      </HeroField>
      {checklist && feedback?.kind === 'error' && (
        <div className="field-description">{checklist}</div>
      )}
    </>
  )
}
