import { useState, type ComponentProps } from 'react'
import { createRoot } from 'react-dom/client'
import { Mail, Plus } from 'lucide-react'
import type { CountryCode } from 'libphonenumber-js'
import { Button } from '../Button'
import { TextField, countries } from '../TextField'
import { Checkbox, CheckboxGroup, RadioGroup, Switch } from '../Choices'
import { Select } from '../Select'
import { Signup, type SignupSection } from '../Signup'
import { MorePreviews, type MoreConfig } from './MorePreviews'
import { rules } from '../passwordRules'
import '../playground.css'
import './preview.css'

type Config = {
  dark: boolean
  section?: SignupSection
  screen?: boolean
  tab: number
  label: string
  state: string
  variant: ComponentProps<typeof Button>['variant']
  size: 'sm' | 'md' | 'lg'
  slot: string
  kind: ComponentProps<typeof TextField>['type'] | 'multiline' | 'Checkbox' | 'RadioGroup' | 'CheckboxGroup' | 'Switch'
  feedback?: ComponentProps<typeof TextField>['feedback']
  country?: CountryCode
  checklist: boolean
  rows: number
  checked: string
  horizontal: boolean
  searchable: boolean
  compact: boolean
  mode: string
}

const roles = ['Viewer', 'Editor', 'Admin'].map(name => ({ id: name, name }))
const options = ['Email', 'Text message', 'Push notification'].map(label => ({ value: label, label }))

function Control(props: Config) {
  const { tab, label, state, size, slot, kind, feedback, horizontal, checked } = props
  const disabled = state === 'Disabled'
  const [value, setValue] = useState('')
  const [country, setCountry] = useState(props.country)
  const [selected, setSelected] = useState(checked === 'Checked')
  const [mixed, setMixed] = useState(checked === 'Mixed')
  const [group, setGroup] = useState(selected ? ['Email'] : [])
  const [selection, setSelection] = useState(props.mode === 'Roles' ? 'Viewer' : 'IN')
  const [presses, setPresses] = useState(0)

  if (tab === 0) {
    const icon = slot === 'Label' ? {} : slot === 'Icon only'
      ? { icon: Plus, iconOnly: true as const } : { icon: Plus }
    return <div className="demo-button">
      <Button label={label} variant={props.variant} size={size} {...icon}
        isDisabled={disabled} isPending={state === 'Pending'} onPress={() => setPresses(n => n + 1)} />
      <span role="status" className="press-status">{presses ? 'Pressed ' + presses + (presses === 1 ? ' time' : ' times') : ''}</span>
    </div>
  }
  if (tab === 1) {
    const type = kind === 'multiline' ? 'text' : kind as ComponentProps<typeof TextField>['type']
    return <TextField label={label} value={value} onChange={setValue} type={type}
      rows={kind === 'multiline' ? props.rows : undefined}
      disabled={disabled} readOnly={state === 'Read only'} feedback={feedback}
      icon={slot === 'Icon' ? Mail : undefined} rules={props.checklist ? rules : []}
      country={country} onCountryChange={setCountry} />
  }
  if (tab === 2) {
    return <Select label={label} options={props.mode === 'Roles' ? roles : countries}
      searchable={props.searchable} compact={props.compact} disabled={disabled}
      value={selection} onChange={setSelection} />
  }
  const helper = feedback?.kind === 'helper' ? feedback.message : undefined
  const error = feedback?.kind === 'error' ? feedback.message : undefined
  if (kind === 'Switch') return <Switch label={label} size={size} checked={selected}
    disabled={disabled} onChange={setSelected} description={helper} />
  if (kind === 'Checkbox') return <Checkbox label={label} checked={selected} mixed={mixed}
    description={helper} error={error} disabled={disabled}
    onChange={next => { setMixed(false); setSelected(next) }} />
  const common = { label, helper, error, horizontal, options: options.map(option => ({ ...option, disabled })) }
  return kind === 'RadioGroup'
    ? <RadioGroup {...common} value={group[0] ?? ''} onChange={next => setGroup([next])} />
    : <CheckboxGroup {...common} value={group} onChange={setGroup} />
}

const root = createRoot(document.getElementById('root')!)
window.addEventListener('blui-preview', event => {
  const config = (event as CustomEvent<Config & MoreConfig>).detail
  const theme = config.dark ? 'dark' : 'light'
  const key = [config.tab, config.kind, config.country, config.mode, config.checked].join(':')
  root.render(<main data-theme={theme} className={'preview ' + theme}>
    {config.screen || config.section ? <Signup section={config.section} /> :
      config.tab >= 4 ? <div className="extra-demo">
        <MorePreviews key={[config.tab, config.expansion, config.initial, config.tone, config.action].join(':')} {...config} />
      </div> :
      <div className="demo"><Control key={key} {...config} /></div>}
  </main>)
})
