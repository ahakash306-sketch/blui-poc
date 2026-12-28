import './iconMotion.css'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
export function animateIcon(el) {
 if (reduced.matches) return
 const n = el.dataset.icon || el.getAttribute('class')?.match(/lucide-([a-z-]+)/)?.[1]
 const parts = [...el.children]
 const tokens = getComputedStyle(el)
 const time = tokens.getPropertyValue('--blui-icon-duration').trim()
 const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000)
 const easing = tokens.getPropertyValue('--blui-icon-easing').trim()
 if (!duration || !easing || el.closest('[disabled], [aria-disabled=true], [data-pending]')) return
 if (el.getAnimations({ subtree: true }).some(animation => animation.playState === 'running')) return
 // Each leg must slow to a stop before the direction changes.
 const play = (part, transform) => {
   if (!part) return
   const rest = 'none'
   part.animate([
     { transform: rest, easing },
     { transform, easing },
     { transform: rest }
   ], { duration })
 }
 const move = (part, x, y) => play(part, 'translate(' + x + 'px, ' + y + 'px)')
 const pulse = (part, amount) => play(part, 'scale(' + amount + ')')
 switch (n) {
   case 'Search': case 'search': move(el, 1.5, 1.5); break
   case 'Bell': case 'bell': move(el, 0, -2); break
   case 'Sun': case 'sun': case 'Settings': case 'RefreshCw':
     play(el, 'rotate(30deg)'); break
   case 'Moon': case 'moon': case 'Compass': case 'Clock':
     play(el, 'rotate(-15deg)'); break
   case 'Layers':
     move(parts[0], 0, -2)
     move(parts[2], 0, 2)
     break
   case 'Heart': case 'Star': case 'Sparkles': case 'Palette': case 'Zap':
   case 'Check': case 'CircleCheck': case 'Wifi': case 'Volume2': case 'Share2':
     pulse(el, 1.12); break
   case 'Plus': case 'plus': case 'X': case 'x':
     play(el, 'rotate(24deg)'); break
   case 'Eye': case 'eye':
     play(parts.at(-1), 'scaleY(.5)'); break
   case 'Download': case 'Bookmark': case 'ChevronDown': case 'chevron-down':
     move(el, 0, 2); break
   case 'MousePointer2': move(el, -2, -2); break
   case 'Send': move(el, 2, -2); break
   case 'Play': case 'Cloud': move(el, 2, 0); break
   case 'Menu':
     parts.forEach((part, i) => move(part, i === 1 ? -2 : 2, 0))
     break
   case 'LayoutGrid': case 'Grid3X3':
     parts.forEach(part => {
       const box = part.getBBox()
       move(part, box.x < 10 ? -1 : 1, box.y < 10 ? -1 : 1)
     })
     break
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
// A gallery selection can replay an icon without leaving its tile.
document.addEventListener('click', event => {
  const icon = event.target.closest('.glyphs button')?.querySelector('svg')
  if (icon) animateIcon(icon)
})
document.addEventListener('focusin', iconEvent)
document.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') iconEvent(event)
})
