import './motion.css'
import { animateIcon } from '../iconMotion.js'

const presets = [
  { title: 'Press', icon: 'MousePointer2', duration: 120, easing: 'Enter', hint: 'Press the button to save your changes.' },
  { title: 'Toggle', icon: 'SlidersHorizontal', duration: 160, easing: 'Standard', hint: 'Turn email alerts on and off.' },
  { title: 'Popover', icon: 'Layers', duration: 200, easing: 'Enter', hint: 'Open the menu and choose a delivery schedule.' },
  { title: 'Icon', icon: 'Bell', duration: 400, easing: 'Ease in-out', hint: 'Press the bell to replay its movement.' }
]
const curves = {
  Standard: [.4, 0, .2, 1],
  'Ease in-out': [.42, 0, .58, 1],
  Enter: [0, 0, .2, 1],
  Exit: [.4, 0, 1, 1],
  Linear: [0, 0, 1, 1]
}
const durations = [0, 80, 120, 140, 160, 200, 240, 300, 400]
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function motionLab(stage, panel, icon) {
  const lab = stage.parentElement
  lab.classList.add('motion-lab')
  stage.innerHTML = '<div class="motion-tabs" role="group" aria-label="Motion example"></div>' +
    '<div class="motion-scene"></div><output class="motion-hint"></output>'
  const tabs = stage.querySelector('.motion-tabs')
  const scene = stage.querySelector('.motion-scene')
  const hint = stage.querySelector('.motion-hint')
  panel.innerHTML = `
    <div class="motion-heading"><h3>Timing</h3><button type="button" class="motion-reset">${icon('RefreshCw')} Reset</button></div>
    <label class="motion-duration">Duration <output></output>
      <input type="range" min="0" max="8" step="1" aria-label="Duration">
    </label>
    <label>Easing<select>${Object.keys(curves).map(name => '<option>' + name + '</option>').join('')}</select></label>
    <div class="motion-plot">
      <svg viewBox="0 0 240 110" role="img" aria-label="Progress over time">
        <defs><linearGradient id="curve-fill" x2="0" y2="1">
          <stop stop-color="currentColor" stop-opacity=".22"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
        </linearGradient></defs>
        <path class="motion-grid" d="M2 2H238V108H2Z M2 55H238 M120 2V108"/>
        <path class="motion-linear" d="M2 108L238 2"/>
        <path class="motion-fill" fill="url(#curve-fill)"/>
        <path class="motion-curve"/>
        <circle cx="238" cy="2" r="2" fill="currentColor"/>
      </svg>
      <div class="motion-caption"><span>0 ms</span><span class="motion-end"></span></div>
      <code></code>
    </div>
    <p class="motion-reduced">Reduced motion is on. Changes happen immediately.</p>`
  const duration = panel.querySelector('input')
  const easing = panel.querySelector('select')
  let current = 0

  function update() {
    const ms = durations[Number(duration.value)]
    const [x1, y1, x2, y2] = curves[easing.value]
    const curve = 'cubic-bezier(' + curves[easing.value].join(', ') + ')'
    const path = `M2 108 C${2 + 236*x1} ${108 - 106*y1} ${2 + 236*x2} ${108 - 106*y2} 238 2`
    duration.setAttribute('aria-valuetext', ms + ' milliseconds')
    duration.style.setProperty('--fill', 100 * Number(duration.value) / (durations.length - 1) + '%')
    panel.querySelector('output').textContent = ms + ' ms'
    panel.querySelector('.motion-end').textContent = ms + ' ms'
    panel.querySelector('.motion-curve').setAttribute('d', path)
    panel.querySelector('.motion-fill').setAttribute('d', path + ' V108H2Z')
    panel.querySelector('code').textContent = ms ? curve : 'Instant'
    panel.querySelector('.motion-caption span').textContent = current === 3 ? 'One leg' : '0 ms'
    if (current === 3) panel.querySelector('.motion-end').textContent = ms / 2 + ' ms'
    panel.querySelector('.motion-plot svg').style.visibility = ms ? 'visible' : 'hidden'
    lab.style.setProperty('--duration', ms + 'ms')
    lab.style.setProperty('--ease', curve)
    panel.querySelector('.motion-reset').disabled = ms === presets[current].duration && easing.value === presets[current].easing
  }

  function reset() {
    duration.value = durations.indexOf(presets[current].duration)
    easing.value = presets[current].easing
    update()
  }

  function choose(index) {
    current = index
    for (const [i, button] of [...tabs.children].entries()) button.setAttribute('aria-pressed', String(i === index))
    reset()
    hint.textContent = presets[index].hint
    scene.innerHTML = `<div class="motion-card">
      <div class="motion-card-title"><span>${icon('Bell')}</span><h3>Notifications</h3></div>
      <div class="motion-action"></div>
    </div>`
    const body = scene.querySelector('.motion-action')
    if (index === 3) {
      body.innerHTML = '<button class="motion-bell" aria-label="Play bell animation">' + icon('Bell') + '</button>'
      const bell = body.querySelector('svg')
      bell.style.setProperty('--blui-icon-duration', 'var(--duration)')
      bell.style.setProperty('--blui-icon-easing', 'var(--ease)')
      body.firstElementChild.onclick = () => {
        animateIcon(bell)
        hint.textContent = reduced.matches || !Number(duration.value)
          ? 'The bell stays still.' : 'The bell moves out and back in ' + durations[Number(duration.value)] + ' ms.'
      }
    } else if (index === 0) {
      body.innerHTML = `<button class="motion-save">${icon('Check')} Save changes</button>`
      body.firstElementChild.onclick = () => {
        hint.textContent = 'Changes saved.'
        const button = body.firstElementChild
        if (!reduced.matches && Number(duration.value)) {
          button.animate([{ transform: 'scale(.96)' }, { transform: 'scale(1)' }],
            { duration: durations[Number(duration.value)], easing: getComputedStyle(lab).getPropertyValue('--ease') })
        }
      }
    } else if (index === 1) {
      body.innerHTML = '<button class="motion-switch" role="switch" aria-checked="false">Email alerts<span></span></button>'
      const toggle = body.firstElementChild
      toggle.onclick = () => {
        const checked = toggle.getAttribute('aria-checked') !== 'true'
        toggle.setAttribute('aria-checked', String(checked))
        hint.textContent = checked ? 'Email alerts are on.' : 'Email alerts are off.'
      }
    } else {
      body.innerHTML = `<button class="motion-trigger" aria-expanded="false" aria-controls="schedule">
        <span>Daily</span>${icon('ChevronDown')}</button>
        <div id="schedule" hidden>${['Immediately', 'Daily', 'Weekly'].map(option =>
          '<button>' + option + '</button>').join('')}</div>`
      const trigger = body.firstElementChild
      const menu = body.lastElementChild
      function open(visible) {
        if (visible === (trigger.getAttribute('aria-expanded') === 'true')) return
        trigger.setAttribute('aria-expanded', String(visible))
        menu.inert = !visible
        menu.hidden = !visible
        if (visible) menu.querySelector('button').focus({ preventScroll: true })
      }
      trigger.onclick = () => open(trigger.getAttribute('aria-expanded') !== 'true')
      menu.onclick = event => {
        const option = event.target.closest('button')
        if (!option) return
        trigger.firstElementChild.textContent = option.textContent
        hint.textContent = 'Delivery schedule updated.'
        open(false)
        trigger.focus()
      }
      body.onkeydown = event => {
        if (event.key === 'Escape' && !menu.hidden) {
          open(false)
          trigger.focus()
        }
      }
      body.onfocusout = event => {
        if (!body.contains(event.relatedTarget)) open(false)
      }
    }
  }

  presets.forEach((preset, index) => {
    const button = document.createElement('button')
    button.innerHTML = icon(preset.icon) + preset.title + '<small>' + preset.duration + ' ms</small>'
    button.onclick = () => choose(index)
    tabs.append(button)
  })
  panel.querySelector('.motion-reset').onclick = reset
  duration.oninput = update
  easing.onchange = update
  choose(1)
}
