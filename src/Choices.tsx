import { useId, useState } from 'react'
import { Checkbox as HeroCheckbox, Radio, RadioGroup as HeroRadioGroup, Switch as HeroSwitch, Label, FieldError, Description } from '@heroui/react'
import { Check, Minus } from 'lucide-react'
import './choices.css'

type ToggleProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
  description?: string
  error?: string
}

export function Switch({ label, checked, onChange, disabled, description, size = 'md' }: ToggleProps & {
  size?: 'sm' | 'md' | 'lg'
}) {
  return (
    <HeroSwitch isSelected={checked} onChange={onChange} isDisabled={disabled}>
      <HeroSwitch.Content className="choice" data-size={size}>
        <HeroSwitch.Control className="track"><HeroSwitch.Thumb className="thumb" /></HeroSwitch.Control>
        <Copy label={label} description={description} />
      </HeroSwitch.Content>
    </HeroSwitch>
  )
}

export function Checkbox({ label, checked, onChange, disabled, mixed, description, error }: ToggleProps & { mixed?: boolean }) {
  return (
    <HeroCheckbox isInvalid={!!error} isSelected={checked} isIndeterminate={mixed} onChange={onChange} isDisabled={disabled}>
      <HeroCheckbox.Content className="choice">
        <HeroCheckbox.Control className="mark">
          {mixed ? <Minus size={16} aria-hidden /> : checked && <Check size={16} aria-hidden />}
        </HeroCheckbox.Control>
        <Copy label={label} description={description} />
      </HeroCheckbox.Content>
      {error && <FieldError className="choice-error">{error}</FieldError>}
    </HeroCheckbox>
  )
}

function Copy({ label, description }: { label: string; description?: string }) {
  return (
    <span className="choice-copy">
      <Label>{label}</Label>
      {description && <span className="choice-description">{description}</span>}
    </span>
  )
}

type GroupProps = {
  horizontal?: boolean
  helper?: string
  error?: string
  label: string
  options: { value: string; label: string; disabled?: boolean; description?: string }[]
  value: string
  onChange: (value: string) => void
}

export function RadioGroup({ label, options, value, onChange, horizontal, helper, error }: GroupProps) {
  return (
    <HeroRadioGroup isInvalid={!!error} orientation={horizontal ? "horizontal" : "vertical"} value={value} onChange={onChange} className="choice-group">
      <Label>{label}</Label>
      <div className={horizontal ? "choice-row" : ""}>
      {options.map(option => (
        <Radio key={option.value} value={option.value} isDisabled={option.disabled}>
          <Radio.Content className="choice">
            <Radio.Control className="mark dot" />
            <Copy label={option.label} description={option.description} />
          </Radio.Content>
        </Radio>
      ))}
      </div>
      {error ? <FieldError className="choice-error">{error}</FieldError>
        : helper && <Description className="choice-description">{helper}</Description>}
    </HeroRadioGroup>
  )
}

export function CheckboxGroup({ label, options, value, onChange, horizontal, helper, error }:
  Omit<GroupProps, 'value' | 'onChange'> & { value: string[]; onChange: (value: string[]) => void }) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} aria-describedby={error || helper ? id + '-hint' : undefined}>
      <h2 id={id}>{label}</h2>
      <div className={horizontal ? 'choice-row' : ''}>
        {options.map(option => (
          <Checkbox key={option.value} label={option.label} description={option.description}
            disabled={option.disabled} checked={value.includes(option.value)}
            onChange={checked => onChange(checked ? [...value, option.value] : value.filter(v => v !== option.value))} />
        ))}
      </div>
      {(error || helper) && <p id={id + '-hint'} role={error ? 'alert' : undefined}
        className={error ? 'choice-error' : 'choice-description'}>{error || helper}</p>}
    </div>
  )
}

export function Choices() {
  const [interests, setInterests] = useState<string[]>([])
  const [frequency, setFrequency] = useState('')
  const [updates, setUpdates] = useState(true)
  const [tips, setTips] = useState(false)
  const [channel, setChannel] = useState('email')
  const [alerts, setAlerts] = useState(false)
  return (
    <>
    <section className="choice-grid">
      <div role="group" aria-labelledby="topics">
        <h2 id="topics">Email topics</h2>
        <Checkbox label="All topics" checked={updates && tips} mixed={updates !== tips}
          onChange={enabled => { setUpdates(enabled); setTips(enabled) }} />
        <div className="ml-7">
          <Checkbox label="Product updates" checked={updates} onChange={setUpdates} />
          <Checkbox label="Tips and tutorials" checked={tips} onChange={setTips} />
        </div>
      </div>
      <RadioGroup label="Delivery method" value={channel} onChange={setChannel}
        options={[{ value: 'email', label: 'Email' }, { value: 'sms', label: 'Text message' },
          { value: 'push', label: 'Push notification', disabled: true }]} />
      <div role="group" aria-labelledby="settings">
        <h2 id="settings">Notifications</h2>
        <Switch label="Email alerts" checked={alerts} onChange={setAlerts} />
        <Switch label="SMS alerts" checked={false} onChange={setAlerts} disabled />
      </div>
    </section>
    <section className="choice-examples">
      <CheckboxGroup label="Interests" value={interests} onChange={setInterests}
        error={interests.length ? undefined : 'Choose at least one interest.'}
        helper="Select all that apply."
        options={[{ value: 'travel', label: 'Travel', description: 'Places and local guides' },
          { value: 'music', label: 'Music', description: 'New releases and live events' }]} />
      <RadioGroup label="Digest frequency" horizontal value={frequency} onChange={setFrequency}
        helper="Choose one schedule." error={frequency ? undefined : 'Choose a delivery schedule.'}
        options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }]} />
      <div className="switch-examples">
        <Switch size="sm" label="Mentions" checked={alerts} onChange={setAlerts} />
        <Switch size="md" label="Email updates" description="Receive a summary by email." checked={updates} onChange={setUpdates} />
        <Switch size="lg" label="Reminders" checked={tips} onChange={setTips} />
      </div>
    </section>
    </>
  )
}
