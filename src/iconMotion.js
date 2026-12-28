import './iconMotion.css'

const reduced = matchMedia('(prefers-reduced-motion: reduce)')
function animateIcon(el){
 if (reduced.matches) return
 const n = el.dataset.icon || el.getAttribute('class')?.match(/lucide-([a-z-]+)/)?.[1]
 const parts = [...el.children]
 const tokens = getComputedStyle(el)
 const time = tokens.getPropertyValue('--blui-icon-duration').trim()
 const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000)
 const easing = tokens.getPropertyValue('--blui-icon-easing').trim()
 if (!duration || !easing || el.closest('[disabled], [aria-disabled=true], [data-pending]')) return
 if (el.getAnimations({ subtree: true }).some(animation => animation.playState === 'running')) return
 const go = (part, frames) => {
   if (part) part.animate(frames, { duration, easing })
 }
 const move=(p,x,y)=>go(p,{transform:['translate(0,0)','translate('+x+'px,'+y+'px)','translate(0,0)']})
 const pulse=(p,z)=>go(p,{transform:['scale(1)','scale('+z+')','scale(1)']})
 switch(n){
 case 'Search':case 'search':move(el,1,1);break
 case 'Bell':case 'bell':move(el,0,-2);break
 case 'sun':case 'Sun':parts.forEach((p,i)=>i?move(p,(p.getBBox().x-11)*.22,(p.getBBox().y-11)*.22,i*24):pulse(p,.75));break
 case 'moon':case 'Moon':go(parts[0],{transform:['translate(0,0)','translate(2px,-2px) rotate(-22deg)','translate(0,0)']});break
 case 'Layers':move(parts[0],0,-3);move(parts[2],0,3);break
 case 'Type':move(parts[1],0,-2);move(parts[2],0,2);go(parts[0],{transform:['scaleY(1)','scaleY(1.25)','scaleY(1)']});break
 case 'Palette':pulse(el,1.1);break
 case 'Grid3X3':parts.slice(1).forEach((p,i)=>move(p,i>1?(i===2?-2:2):0,i<2?(i?-2:2):0));break
 case 'Shapes':move(parts[0],0,-2);move(parts[1],3,0,60);move(parts[2],-3,0,60);break
 case 'Download':move(parts[0],0,3);move(parts[2],0,3);break
 case 'Copy':move(parts[0],-3,-3);move(parts[1],2,2);break
 case 'Menu':parts.forEach((p,i)=>move(p,i===1?-3:2,0,i*60));break
 case 'Heart':pulse(el,1.15);break
 case 'Plus':case 'plus':case 'X':case 'x':case 'Settings':go(el,{transform:['rotate(0deg)','rotate(24deg)','rotate(0deg)']});break
 case 'RefreshCw':go(el,{transform:['rotate(0deg)','rotate(45deg)','rotate(0deg)']});break
 case 'eye':case 'Eye':go(parts.at(-1),{transform:['scaleY(1)','scaleY(.5)','scaleY(1)']});break
 case 'MousePointer2':move(parts[0],-3,-3);break
 case 'TextCursorInput':move(el,0,-2);break
 case 'trash-2':case 'Trash2':move(parts[0],0,-2);move(parts[1],0,-2);break
 case 'mail':case 'Mail':move(parts.at(-1),0,-2);break
 case 'Monitor':case 'Tablet':case 'Smartphone':pulse(parts[0],.85);break
  case 'ChevronDown':case 'chevron-down':move(el,0,2);break
 case 'Compass':go(el,{transform:['rotate(0deg)','rotate(15deg)','rotate(0deg)']});break
 case 'SlidersHorizontal':parts.forEach((p,i)=>move(p,[3,-3,2][Math.round(p.getBBox().y/8)]||-2,0,i*24));break
 case 'LayoutGrid':parts.forEach((p,i)=>move(p,p.getBBox().x<10?-2:2,p.getBBox().y<10?-2:2,i*55));break
 case 'Sparkles':pulse(el,1.1);break
 case 'Calendar':case 'Gift':case 'ShoppingBag':case 'Lock':parts.forEach((p,i)=>{if(p.getBBox().y<6)move(p,0,-3,i*30);else pulse(p,.92)});break
 case 'Wifi':case 'Volume2':case 'Share2':pulse(el,1.1);break
 case 'Cloud':case 'MessageCircle':case 'MapPin':parts.forEach((p,i)=>move(p,n==='Cloud'?3:0,n==='MapPin'?-4:-2,i*30));break
 case 'Star':pulse(el,1.12);break
 case 'Camera':case 'User':case 'Info':case 'CircleAlert':case 'TriangleAlert':parts.forEach((p,i)=>p.tagName==='circle'?pulse(p,.65):move(p,0,-2,i*30));break
 case 'Clock':go(el,{transform:['rotate(0deg)','rotate(12deg)','rotate(0deg)']});break
 case 'CodeXml':case 'Link':case 'Move':parts.forEach((p,i)=>move(p,i%2?-2:2,0,i*32));break
 case 'Play':move(parts[0],3,0);break
 case 'Send':parts.forEach(p=>move(p,3,-3));break
 case 'Folder':go(parts[0],{transformOrigin:'bottom',transform:['scaleY(1)','scaleY(.68)','scaleY(1)']});break
 case 'Music':case 'Headphones':parts.forEach((p,i)=>move(p,0,i%2?2:-2,i*60));break
 case 'Pencil':case 'Feather':parts.forEach(p=>go(p,{transform:['translate(0)','translate(-3px,1px)','translate(1px,-2px)','translate(0)']}));break
 case 'Bookmark':move(parts[0],0,3);break
 case 'Zap':pulse(el,1.1);break
 case 'Check':case 'CircleCheck':pulse(el,1.1);break

 default:move(el,0,-2)
 }}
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
document.addEventListener('focusin', iconEvent)
document.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') iconEvent(event)
})
