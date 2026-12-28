import { useState } from 'react'
import { Checkbox as HeroCheckbox, Radio, RadioGroup as HeroRadioGroup, Switch as HeroSwitch, Label } from '@heroui/react'
import { Check, Minus } from 'lucide-react'
import './choices.css'

type ToggleProps = {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
  disabled?: boolean
}

export function Switch({ label, checked, onChange, disabled }: ToggleProps) {
  return (
    <HeroSwitch isSelected={checked} onChange={onChange} isDisabled={disabled}>
      <HeroSwitch.Content className="choice">
        <HeroSwitch.Control className="track"><HeroSwitch.Thumb className="thumb" /></HeroSwitch.Control>
        <Label>{label}</Label>
      </HeroSwitch.Content>
    </HeroSwitch>
  )
}

export function Checkbox({ label, checked, onChange, disabled, mixed }: ToggleProps & { mixed?: boolean }) {
  return (
    <HeroCheckbox isSelected={checked} isIndeterminate={mixed} onChange={onChange} isDisabled={disabled}>
      <HeroCheckbox.Content className="choice">
        <HeroCheckbox.Control className="mark">
          {mixed ? <Minus size={16} aria-hidden /> : checked && <Check size={16} aria-hidden />}
        </HeroCheckbox.Control>
        <Label>{label}</Label>
      </HeroCheckbox.Content>
    </HeroCheckbox>
  )
}

type GroupProps = {
  label: string
  options: { value: string; label: string; disabled?: boolean }[]
  value: string
  onChange: (value: string) => void
}

export function RadioGroup({ label, options, value, onChange }: GroupProps) {
  return (
    <HeroRadioGroup value={value} onChange={onChange} className="choice-group">
      <Label>{label}</Label>
      {options.map(option => (
        <Radio key={option.value} value={option.value} isDisabled={option.disabled}>
          <Radio.Content className="choice">
            <Radio.Control className="mark dot" />
            <Label>{option.label}</Label>
          </Radio.Content>
        </Radio>
      ))}
    </HeroRadioGroup>
  )
}

export function Choices() {
  const [updates, setUpdates] = useState(true)
  const [tips, setTips] = useState(false)
  const [channel, setChannel] = useState('email')
  const [alerts, setAlerts] = useState(false)
  return (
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
  )
}
