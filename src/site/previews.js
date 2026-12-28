// The preview has its own document so the site's global button and input styles
// cannot override HeroUI or its popovers.
const frames = new Map()
function show(host, config, title) {
  let frame = frames.get(host)
  if (!frame) {
    frame = document.createElement('iframe')
    frame.className = 'blui-preview'
    frame.src = './preview.html'
    frame.onload = () => {
      const root = frame.contentDocument.getElementById('root')
      const resize = new ResizeObserver(() => {
        frame.style.height = Math.max(340, root.offsetHeight) + 'px'
      })
      resize.observe(root)
      frame.contentWindow.addEventListener('pagehide', () => resize.disconnect(), { once: true })
      frame.ready = true
      frame.render()
    }
    frames.set(host, frame)
    host.replaceChildren(frame)
  }
  frame.title = title
  frame.render = () => frame.contentWindow.dispatchEvent(new CustomEvent('blui-preview', { detail: config }))
  if (frame.ready) frame.render()
}

export const sections = [
  { id: 'identity', title: 'Identity', icon: 'User', help: 'Enter a name and email address.', parts: 'Text Field · Email' },
  { id: 'password', title: 'Password', icon: 'Lock', help: 'Type a password to watch the three requirements update.', parts: 'Text Field · Password checklist' },
  { id: 'contact', title: 'Phone', icon: 'Smartphone', help: 'Search by country or calling code. Changing the prefix keeps the local number.', parts: 'Phone · Select' },
  { id: 'preferences', title: 'Preferences', icon: 'Settings', help: 'Choose a workspace, delivery method and notification setting.', parts: 'Select · Radio Group · Switch' },
  { id: 'consent', title: 'Consent', icon: 'Check', help: 'Consent starts unchecked. Select the label or press Space to toggle it.', parts: 'Checkbox' }
]

let tab = 0
let element = 0

export function pattern(ui, index) {
  element = index
  const section = sections[index]
  ui.tabs('patterns', sections.map(s => s.title), sections.map(s => s.icon), index, i => pattern(ui, i))
  ui.$('patternTitle').textContent = section.title
  ui.$('patternHelp').textContent = section.help
  ui.$('parts').textContent = section.parts
  show(ui.$('patternStage'), { section: section.id, dark: ui.dark() }, section.title + ' preview')
}

export function viewport(ui, index) {
  ui.tabs('devices', ['Desktop', 'Laptop', 'Tablet', 'Mobile'], ['Monitor', 'Laptop', 'Tablet', 'Smartphone'],
    index, i => viewport(ui, i))
  const workspace = ui.$('workspace')
  workspace.style.width = 'min(100%, ' + [820, 680, 520, 360][index] + 'px)'
  workspace.style.setProperty('--device-width', [1440, 1280, 768, 360][index] + 'px')
  show(ui.$('workspace'), { screen: true, dark: ui.dark() }, 'Sign-up form')
}

export function resetDemo(ui) {
  const host = ui.$('workspace')
  frames.delete(host)
  show(host, { screen: true, dark: ui.dark() }, 'Sign-up form')
  ui.tell('Demo reset')
}

export function controls(ui, index) {
  tab = index
  const { $, tabs, sel } = ui
  tabs('ct', ui.names, ['MousePointer2', 'TextCursorInput', 'ChevronDown', 'Check'], tab, i => controls(ui, i))
  const fields = [
    sel('variant', 'Variant', ['primary', 'secondary', 'tertiary', 'outline', 'ghost', 'danger', 'danger-soft']) +
      sel('size', 'Size', ['sm', 'md', 'lg'], 1) + sel('slot', 'Content', ['Label', 'Leading icon', 'Icon only']),
    sel('kind', 'Type', ['text', 'email', 'password', 'search', 'tel', 'url', 'number', 'multiline']) +
      sel('slot', 'Leading icon', ['None', 'Icon']) + sel('checklist', 'Password requirements', ['On', 'Off']) +
      sel('country', 'Calling code', ['IN', 'US', 'GB', 'None']) +
      '<label>Rows<input id="rows" type="number" min="2" max="10" value="3"></label>',
    sel('mode', 'Options', ['Countries', 'Roles']) + sel('searchable', 'Searchable', ['Yes', 'No']) +
      sel('compact', 'Compact', ['No', 'Yes']),
    sel('kind', 'Control', ['Checkbox', 'RadioGroup', 'Switch', 'CheckboxGroup']) +
      sel('size', 'Switch size', ['sm', 'md', 'lg'], 1) + sel('checked', 'Initial state', ['Unchecked', 'Checked', 'Mixed']) +
      sel('orientation', 'Group orientation', ['Vertical', 'Horizontal'])
  ]
  const states = [['Default', 'Disabled', 'Pending'], ['Default', 'Disabled', 'Read only'], ['Default', 'Disabled'], ['Default', 'Disabled']]
  const feedback = tab === 1 || tab === 3 ? sel('feedback', 'Feedback', tab === 1
    ? ['None', 'helper', 'error', 'warning', 'success', 'loading'] : ['None', 'helper', 'error']) : ''
  $('cp').innerHTML = fields[tab] + sel('state', 'State', states[tab]) + feedback +
    '<label>Label<input id="customLabel" maxlength="80"></label>'
  $('customLabel').value = ['Add item', 'Field label', 'Choose country', 'Preferences'][tab]
  $('cp').oninput = () => component(ui)
  component(ui)
}

export function refreshTheme(ui) {
  component(ui)
  for (const [host, frame] of frames) {
    if (host !== ui.$('cs')) {
      const section = host === ui.$('patternStage') ? sections[element].id : undefined
      show(host, { section, screen: !section, dark: ui.dark() }, frame.title)
    }
  }
}

export function component(ui) {
  const { $, dark } = ui
  const value = id => $(id)?.value
  const kind = value('kind')
  const group = kind?.endsWith('Group')
  const visible = (id, show) => {
    if ($(id)) $(id).parentElement.hidden = !show
  }
  visible('country', kind === 'tel')
  visible('rows', kind === 'multiline')
  visible('checklist', kind === 'password')
  visible('size', tab === 0 || kind === 'Switch')
  visible('orientation', group)
  visible('compact', value('mode') === 'Countries')
  if (tab === 3) {
    $('checked').options[2].disabled = kind !== 'Checkbox'
    if (kind !== 'Checkbox' && value('checked') === 'Mixed') $('checked').value = 'Unchecked'
    $('feedback').options[2].disabled = kind === 'Switch'
    if (kind === 'Switch' && value('feedback') === 'error') $('feedback').value = 'None'
  }
  const messages = { helper: 'Choose the option that works for you.', error: 'Check this entry.', warning: 'Review this value.', success: 'Looks good.', loading: 'Checking…' }
  const feedback = value('feedback')
  const config = {
    tab, kind, dark: dark(), state: value('state'), label: value('customLabel') || 'Label',
    variant: value('variant'), size: value('size'), slot: value('slot'), mode: value('mode'),
    checked: value('checked'), horizontal: value('orientation') === 'Horizontal',
    searchable: value('searchable') === 'Yes', compact: value('compact') === 'Yes' && value('mode') === 'Countries',
    checklist: kind === 'password' && value('checklist') === 'On',
    country: kind === 'tel' && value('country') !== 'None' ? value('country') : undefined,
    rows: Math.max(2, Math.min(10, Number(value('rows')) || 3)),
    feedback: messages[feedback] ? { kind: feedback, message: messages[feedback] } : undefined
  }
  show($('cs'), config, ui.names[tab] + ' preview')
  const name = tab === 3 ? kind : ['Button', 'TextField', 'Select'][tab]
  $('refName').textContent = name
  $('usage').textContent = [
    'Use one primary action per task. Give icon-only buttons a descriptive label.',
    'Keep the label visible and show feedback below the field.',
    'Use search for long lists. The country picker accepts a name or calling code.',
    'Use checkboxes for independent choices, radio buttons for one choice and switches for immediate settings.'
  ][tab]
  const code = example(name, config)
  $('code').textContent = code
  $('copyCode').onclick = () => ui.copy(code)
}

function example(name, config) {
  const { label, state, size, slot, variant, kind, checked, horizontal, feedback, checklist, country, rows } = config
  const disabled = state === 'Disabled'
  const props = ['label={' + JSON.stringify(label) + '}']
  if (name === 'Button') {
    props.push('variant="' + variant + '"', 'size="' + size + '"')
    if (slot !== 'Label') props.push('icon={Plus}')
    if (slot === 'Icon only') props.push('iconOnly')
    if (disabled) props.push('isDisabled')
    if (state === 'Pending') props.push('isPending')
    props.push('onPress={handlePress}')
  } else {
    if (name === 'TextField') {
      props.push('type="' + (kind === 'multiline' ? 'text' : kind) + '"')
      if (kind === 'multiline') props.push('rows={' + rows + '}')
      if (checklist) props.push('rules={rules}')
      if (country) props.push('country={country}', 'onCountryChange={setCountry}')
      if (slot === 'Icon') props.push('icon={Mail}')
      if (state === 'Read only') props.push('readOnly')
      if (feedback) props.push('feedback={' + JSON.stringify(feedback) + '}')
    }
    if (name === 'Select') {
      props.push(config.mode === 'Countries' ? 'options={countries}' : 'options={roles}')
      if (config.searchable) props.push('searchable')
      if (config.compact) props.push('compact')
    }
    const group = name.endsWith('Group')
    if (group) {
      props.push(disabled ? 'options={options.map(option => ({ ...option, disabled: true }))}' : 'options={options}')
      if (horizontal) props.push('horizontal')
    }
    if (name === 'Switch') props.push('size="' + size + '"')
    if (name === 'Checkbox' && checked === 'Mixed') props.push('mixed')
    if (feedback && (group || name === 'Checkbox' || name === 'Switch')) {
      const key = feedback.kind === 'error' ? 'error' : group ? 'helper' : 'description'
      props.push(key + '={' + JSON.stringify(feedback.message) + '}')
    }
    if (disabled && !group) props.push('disabled')
    props.push(group || name === 'TextField' || name === 'Select' ? 'value={value}' : 'checked={value}', 'onChange={setValue}')
  }
  return '<' + name + '\n  ' + props.join('\n  ') + '\n/>'
}
