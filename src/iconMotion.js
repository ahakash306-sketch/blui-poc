import './iconMotion.css'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
export function animateIcon(el) {
 if (reduced.matches) return
 const name = el.dataset.icon || el.getAttribute('class')?.match(/lucide-([a-z0-9-]+)/)?.[1]
 const n = name?.replaceAll('-', '').toLowerCase()
 if (n === 'x' || n === 'circlex' || n === 'squarex') return
 const parts = [...el.children]
 const tokens = getComputedStyle(el)
 const time = tokens.getPropertyValue('--blui-icon-duration').trim()
 const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000)
 const easing = tokens.getPropertyValue('--blui-icon-easing').trim()
 if (!duration || !easing || el.closest('[disabled], [aria-disabled=true], [data-pending]')) return
 const active = el.getAnimations({ subtree: true }).filter(animation => animation.playState === 'running')
 if (active.length) {
   for (const animation of active) {
     if (animation.playbackRate < 0) animation.reverse()
   }
   return
 }
 // Each leg must slow to a stop before the direction changes.
 const play = (part, transform, origin) => {
   if (!part) return
   const rest = 'none'
   part.animate([
     { transform: rest, easing, transformOrigin: origin },
     { transform, easing, transformOrigin: origin },
     { transform: rest, transformOrigin: origin }
   ], { duration })
 }
 const move = (part, x, y) => play(part, 'translate(' + x + 'px, ' + y + 'px)')
 const pulse = (part, amount) => play(part, 'scale(' + amount + ')')
 const turn = (part, angle, origin) => play(part, 'rotate(' + angle + 'deg)', origin)
 const trace = part => {
   if (!part?.getTotalLength) return
   const length = part.getTotalLength()
   part.animate([
     { strokeDasharray: length, strokeDashoffset: 0, easing },
     { strokeDasharray: length, strokeDashoffset: length * .75, easing },
     { strokeDasharray: length, strokeDashoffset: 0 }
   ], { duration })
 }
 switch (n) {
   case 'search':
     move(el, 1, 1)
     pulse(parts[1], 1.12)
     break
   case 'bell':
     move(el, 0, -2)
     turn(parts[1], -12, '50% 0%')
     move(parts[0], 2, 0)
     break
   case 'sun':
     turn(el, 30)
     pulse(parts[0], .8)
     break
   case 'settings': case 'refreshcw': turn(el, 45); break
   case 'moon': turn(el, -18); break
   case 'clock': case 'compass': turn(parts[1], 25); break
   case 'layers':
     move(parts[0], 0, -2)
     move(parts[2], 0, 2)
     break
   case 'heart': case 'star': case 'zap': pulse(el, 1.16); break
   case 'sparkles': case 'palette':
     parts.slice(1).forEach(part => pulse(part, 1.35))
     break
   case 'check': case 'circlecheck': case 'activity': trace(parts.at(-1)); break
   case 'wifi': case 'volume2':
     parts.slice(1).forEach((part, index) => {
       part.animate([{ opacity: 1, easing }, { opacity: .25, easing }, { opacity: 1 }],
         { duration: duration - index * 30, delay: index * 30 })
     })
     break
   case 'plus': turn(el, 45); break
   case 'eye': play(parts.at(-1), 'scaleY(.35)'); break
   case 'eyeoff': case 'link': case 'shield': case 'feather': trace(parts[0]); break
   case 'download':
     move(parts[0], 0, 3)
     move(parts[2], 0, 3)
     break
   case 'bookmark': case 'chevrondown': move(el, 0, 3); break
   case 'mousepointer2': move(el, -2, -2); break
   case 'send': move(el, 2, -2); break
   case 'play': case 'cloud': move(el, 2, 0); break
   case 'menu':
     parts.forEach((part, i) => move(part, i === 1 ? -2 : 2, 0))
     break
   case 'layoutgrid': case 'grid3x3':
     parts.forEach(part => {
       const box = part.getBBox()
       move(part, box.x < 10 ? -1 : 1, box.y < 10 ? -1 : 1)
     })
     break
   case 'mail': move(parts[0], 0, -2); break
   case 'trash2':
     move(parts[3], 0, -2)
     move(parts[4], 0, -2)
     break
   case 'copy':
     move(parts[0], 2, 2)
     move(parts[1], -2, -2)
     break
   case 'lock': move(parts[1], 0, -2); break
   case 'calendar':
     move(parts[0], 0, -1)
     move(parts[1], 0, -1)
     move(parts[3], 0, 3)
     break
   case 'shapes':
     turn(parts[0], -18)
     turn(parts[1], 18)
     pulse(parts[2], 1.2)
     break
   case 'camera': case 'user': case 'mappin': pulse(parts[1], 1.28); break
   case 'circlealert': case 'trianglealert': case 'info':
     move(parts[1], 0, -2)
     break
   case 'type': play(parts[0], 'scaleY(1.25)'); break
   case 'globe': play(parts[1], 'scaleX(.55)'); break
   case 'textcursorinput': move(parts.at(-1), 2, 0); break
   case 'music': case 'headphones': turn(el, -12); break
   case 'codexml': case 'move': case 'slidershorizontal':
     parts.forEach((part, index) => move(part, index % 2 ? 1 : -1, 0))
     break
   case 'pencil': turn(el, -14, '0% 100%'); break
   case 'folder': play(el, 'scaleY(.85)', '50% 100%'); break
   case 'monitor': case 'tablet': case 'smartphone': case 'laptop':
     pulse(parts[0], .9)
     break
   case 'shoppingbag': case 'gift': case 'home': case 'box': move(parts[0], 0, -2); break
   case 'messagecircle': pulse(el, 1.1); break
   default: move(el, 0, -2)
 }
}

function iconEvent(event) {
  const target = event.target.closest('a,button,summary,.field-control')
  if (!target || target.contains(event.relatedTarget)) return
  if (event.type === 'pointerover' && event.pointerType === 'touch') return
  if (event.type === 'focusin' && !event.target.matches(':focus-visible')) return
  target.querySelectorAll('svg[data-icon], svg.lucide:not(.loading)').forEach(animateIcon)
}
reduced.addEventListener('change', () => {
  if (!reduced.matches) return
  for (const svg of document.querySelectorAll('svg[data-icon], svg.lucide:not(.loading)')) {
    for (const animation of svg.getAnimations({ subtree: true })) animation.cancel()
  }
})
document.addEventListener('pointerover', iconEvent)
document.addEventListener('pointerout', event => {
  const tile = event.target.closest('.glyphs button')
  if (!tile || tile.contains(event.relatedTarget) || event.pointerType === 'touch') return
  for (const animation of tile.querySelector('svg').getAnimations({ subtree: true })) {
    if (animation.playState === 'running' && animation.currentTime < animation.effect.getTiming().duration / 2 && animation.playbackRate > 0) {
      animation.reverse()
    }
  }
})
// A gallery selection can replay an icon without leaving its tile.
document.addEventListener('click', event => {
  const icon = event.target.closest('.glyphs button')?.querySelector('svg')
  if (icon) animateIcon(icon)
})
document.addEventListener('focusin', iconEvent)
document.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') iconEvent(event)
})
