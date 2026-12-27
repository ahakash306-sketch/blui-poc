import { useRef, useState } from 'react'
import { Description, FieldError, Input, Label, TextField as HeroField } from '@heroui/react'
import { Circle, CircleAlert, CircleCheck, Eye, EyeOff, Info, LoaderCircle, TriangleAlert, X, type LucideIcon } from 'lucide-react'
import './text-field.css'

const indicators = { helper: Info, error: CircleAlert, warning: TriangleAlert, success: CircleCheck, loading: LoaderCircle }
type Feedback = { kind: keyof typeof indicators; message: string }
type Rule = { label: string; passes: (value: string) => boolean }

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
}

export function TextField({ label, type = 'text', value, onChange, onBlur, icon: Icon, feedback,
  rules = [], disabled, readOnly, autoComplete, name }: Props) {
  const input = useRef<HTMLInputElement>(null)
  const [revealed, setRevealed] = useState(false)
  const password = type === 'password'
  const clearable = type === 'search' && value !== '' && !readOnly
  const Action = password ? (revealed ? EyeOff : Eye) : X
  const Indicator = feedback && indicators[feedback.kind]
  const results = rules.map(rule => ({ label: rule.label, met: rule.passes(value) }))
  const count = results.filter(rule => rule.met).length

  return (
    <HeroField className="blui-field" type={password && revealed ? 'text' : type}
      value={value} onChange={onChange} onBlur={onBlur} name={name} autoComplete={autoComplete}
      isDisabled={disabled} isReadOnly={readOnly} isInvalid={feedback?.kind === 'error'}>
      <div className="field-control" data-filled={value !== ''}>
        {Icon && <Icon aria-hidden size={20} />}
        <div className="field-stack">
          <Label>{label}</Label>
          <Input ref={input} />
        </div>
        {(password || clearable) && (
          <button type="button" disabled={disabled} className="field-action"
            aria-label={password ? (revealed ? 'Hide password' : 'Show password') : 'Clear search'}
            onClick={() => {
              if (password) setRevealed(!revealed)
              else {
                onChange('')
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
      {(results.length > 0 || (feedback && feedback.kind !== 'error')) && (
        <Description className="field-description">
          {feedback && feedback.kind !== 'error' && Indicator && (
            <span className={'field-feedback ' + feedback.kind} role="status">
              <Indicator size={16} aria-hidden />{feedback.message}
            </span>
          )}
          {results.length > 0 && (
            <>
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
            </>
          )}
        </Description>
      )}
    </HeroField>
  )
}
