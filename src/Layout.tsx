import { Button } from './Button'
import { Separator } from '@heroui/react'
import { GripVertical, ChevronDown, ChevronLeft, ChevronRight, ChevronUp } from 'lucide-react'
import { createContext, useContext, useEffect, useCallback, useId, useRef, useState, type ComponentPropsWithoutRef, type KeyboardEvent, type FocusEvent, type ReactNode, type ReactElement, type RefObject, type PointerEvent } from 'react'
import './layout.css'

type ContainerProps = ComponentPropsWithoutRef<'div'> & {
  width?: 'page' | 'reading'
}

export function Container({ width = 'page', className = '', ...props }: ContainerProps) {
  return <div {...props} data-width={width} className={'blui-container ' + className} />
}

type AppShellProps = {
  brand: string
  navigation: ReactNode
  children: ReactNode
  className?: string
}

export function AppShell({ brand, navigation, children, className = '' }: AppShellProps) {
  return <div className={'blui-app-shell ' + className}>
    <nav aria-label="Workspace" className="blui-shell-navigation">
      <strong>{brand}</strong>
      <div className="blui-shell-links">{navigation}</div>
    </nav>
    <div className="blui-shell-content">{children}</div>
  </div>
}

type HeaderProps = {
  title: string
  description?: string
  actions?: ReactNode
  className?: string
}

function Header({ title, description, actions, className = '', level, id }: HeaderProps & {
  level: 'h2' | 'h3'
  id?: string
}) {
  const Heading = level
  return <header className={'blui-layout-header ' + className} data-level={level}>
    <div className="blui-header-copy">
      <Heading id={id}>{title}</Heading>
      {description && <p>{description}</p>}
    </div>
    {actions && <div className="blui-header-actions">{actions}</div>}
  </header>
}

export function PageHeader(props: HeaderProps & { id?: string }) {
  return <Header {...props} level="h2" />
}

export function SectionHeader(props: HeaderProps & { id?: string }) {
  return <Header {...props} level="h3" />
}

type PageLayoutProps = HeaderProps & {
  width?: 'page' | 'reading'
  children: ReactNode
}

export function PageLayout({ title, description, actions, width = 'page', children, className = '' }: PageLayoutProps) {
  const titleId = useId()
  return <section aria-labelledby={titleId} className={'blui-page-layout ' + className}>
    <Container width={width}>
      <PageHeader id={titleId} title={title} description={description} actions={actions} />
      {children}
    </Container>
  </section>
}

type PageFooterProps = {
  note?: string
  actions?: ReactNode
  className?: string
}

export function PageFooter({ note, actions, className = '' }: PageFooterProps) {
  return <footer className={'blui-page-footer ' + className}>
    {note && <p role="status">{note}</p>}
    {actions && <div className="blui-header-actions">{actions}</div>}
  </footer>
}

type ContentSectionProps = HeaderProps & {
  tone?: 'plain' | 'surface'
  children: ReactNode
}

export function ContentSection({ title, description, actions, tone = 'plain', children, className = '' }: ContentSectionProps) {
  const titleId = useId()
  return <section aria-labelledby={titleId} className={'blui-content-section ' + className} data-tone={tone}>
    <SectionHeader id={titleId} title={title} description={description} actions={actions} />
    {children}
  </section>
}

export type VisibilityDevice = 'mobile' | 'tablet' | 'laptop' | 'desktop'

type ResponsiveVisibilityProps = {
  show: readonly VisibilityDevice[]
  children: ReactNode
}

export function ResponsiveVisibility({ show, children }: ResponsiveVisibilityProps) {
  return <div className="blui-responsive-visibility" data-show={show.join(' ')}>{children}</div>
}

type StackProps = {
  children: ReactNode
  direction?: 'vertical' | 'horizontal'
  gap?: 'form' | 'group' | 'section'
  align?: 'start' | 'center' | 'end' | 'stretch'
  wrap?: boolean
  className?: string
} & ({ as?: 'div'; disabled?: never } | { as: 'fieldset'; disabled?: boolean })

export function Stack({ as: Element = 'div', direction = 'vertical', gap = 'group',
  align = 'stretch', wrap = direction === 'horizontal', className = '', ...props }: StackProps) {
  return <Element {...props} className={'blui-stack ' + className}
    data-direction={direction} data-gap={gap} data-align={align} data-wrap={wrap} />
}

type BoxProps = ComponentPropsWithoutRef<'div'> & { tone?: 'plain' | 'surface' }

export function Box({ tone = 'plain', className = '', ...props }: BoxProps) {
  return <div {...props} className={'blui-box ' + className} data-tone={tone} />
}

type FlexProps = Pick<StackProps, 'children' | 'direction' | 'gap' | 'className'>

export function Flex({ direction = 'horizontal', gap = 'section', ...props }: FlexProps) {
  return <Stack {...props} direction={direction} gap={gap} align={direction === 'horizontal' ? 'start' : 'center'} />
}

export function Grid({ className = '', ...props }: ComponentPropsWithoutRef<'div'>) {
  return <div {...props} className={'blui-grid ' + className} />
}

type GridItemProps = ComponentPropsWithoutRef<'div'> & { span?: 'adaptive' | 'full' }

export function GridItem({ span = 'adaptive', className = '', ...props }: GridItemProps) {
  return <div {...props} className={'blui-grid-item ' + className} data-span={span} />
}

type AspectRatioProps = ComponentPropsWithoutRef<'div'> & {
  ratio?: '16:9' | '4:3' | '1:1'
  fit?: 'cover' | 'contain'
}

export function AspectRatio({ ratio = '16:9', fit = 'cover', className = '', ...props }: AspectRatioProps) {
  return <div {...props} data-ratio={ratio} data-fit={fit} className={'blui-aspect-ratio ' + className} />
}

type StickyContainerProps = ComponentPropsWithoutRef<'div'> & { label: string }

export function StickyContainer({ label, className = '', ...props }: StickyContainerProps) {
  return <div {...props} className={'blui-sticky-container ' + className}>
    {label}
  </div>
}

type Orientation = 'horizontal' | 'vertical'

type DividerProps = {
  orientation?: Orientation
  decorative?: boolean
  className?: string
}

export function Divider({ orientation = 'horizontal', decorative = false, className = '' }: DividerProps) {
  return <Separator orientation={orientation} isDecorative={decorative}
    className={'blui-divider ' + className} />
}

type SpacerProps = {
  orientation?: Orientation
  gap?: StackProps['gap']
}

export function Spacer({ orientation = 'vertical', gap = 'group' }: SpacerProps) {
  return <div aria-hidden="true" className="blui-spacer" data-orientation={orientation} data-gap={gap} />
}

const ScrollViewport = createContext<RefObject<HTMLDivElement | null> | null>(null)

type ScrollAreaProps = {
  label: string
  children: ReactNode
  orientation?: Orientation
  className?: string
}

export function ScrollArea({ label, children, orientation = 'vertical', className = '' }: ScrollAreaProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const [overflow, setOverflow] = useState(false)
  const horizontal = orientation === 'horizontal'

  useEffect(() => {
    const node = viewport.current!
    const measure = () => setOverflow(horizontal
      ? node.scrollWidth > node.clientWidth
      : node.scrollHeight > node.clientHeight)
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    observer.observe(node.firstElementChild!)
    measure()
    return () => observer.disconnect()
  }, [horizontal])

  function revealFocus(event: FocusEvent<HTMLDivElement>) {
    const node = event.currentTarget
    const sticky = node.querySelector<HTMLElement>('.blui-sticky-container')
    if (!sticky || sticky.contains(event.target) || node === event.target) return
    const hidden = sticky.getBoundingClientRect().bottom - event.target.getBoundingClientRect().top
    if (hidden > 0) node.scrollTop -= hidden + parseFloat(getComputedStyle(node).scrollPaddingBottom)
  }

  function scrollByKey(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || event.ctrlKey || event.metaKey || event.altKey) return
    const node = event.currentTarget
    const start = horizontal ? 'ArrowLeft' : 'ArrowUp'
    const end = horizontal ? 'ArrowRight' : 'ArrowDown'
    const step = parseFloat(getComputedStyle(node).lineHeight) || 24
    const current = horizontal ? node.scrollLeft : node.scrollTop
    let position: number
    if (event.key === 'Home') position = 0
    else if (event.key === 'End') position = horizontal ? node.scrollWidth : node.scrollHeight
    else if (event.key === start) position = current - step
    else if (event.key === end) position = current + step
    else return
    event.preventDefault()
    node.scrollTo(horizontal ? { left: position, behavior: 'instant' } : { top: position, behavior: 'instant' })
  }

  return <div ref={viewport} role="region" aria-label={label} tabIndex={overflow ? 0 : -1}
    data-orientation={orientation} className={'blui-scroll-area ' + className} onKeyDown={scrollByKey} onFocusCapture={revealFocus}>
    <ScrollViewport.Provider value={viewport}>
      <div className="blui-scroll-content">{children}</div>
    </ScrollViewport.Provider>
  </div>
}

export type VirtualisedItem = { id: string; label: string; disabled?: boolean }

type VirtualisedListProps = {
  label: string
  items: readonly VirtualisedItem[]
  selectedId?: string
  onSelect: (id: string) => void
}

type Reorder = (id: string, targetId: string) => void
type DragDropProps = VirtualisedListProps & { onReorder: Reorder }

export function DragDrop(props: DragDropProps) {
  const viewport = useContext(ScrollViewport)
  if (!viewport) return <ScrollArea label={props.label}><DragDrop {...props} /></ScrollArea>
  return <ListRows {...props} viewport={viewport} />
}

const rowHeight = 48
const overscan = 3

export function VirtualisedList(props: VirtualisedListProps) {
  const viewport = useContext(ScrollViewport)
  if (!viewport) return <ScrollArea label={props.label}><VirtualisedList {...props} /></ScrollArea>
  return <ListRows {...props} viewport={viewport} />
}

function ListRows({ label, items, selectedId, onSelect, viewport, onReorder }: VirtualisedListProps & {
  onReorder?: Reorder
  viewport: RefObject<HTMLDivElement | null>
}) {
  const list = useRef<HTMLDivElement>(null)
  const prefix = useId()
  const [range, setRange] = useState({ start: 0, end: 12 })
  const [activeId, setActiveId] = useState(selectedId)
  const active = items.findIndex(item => item.id === activeId && !item.disabled)
  const current = active >= 0 ? active : items.findIndex(item => !item.disabled)

  useEffect(() => {
    const node = viewport.current!
    const content = list.current!
    const measure = () => {
      const offset = node.getBoundingClientRect().top - content.getBoundingClientRect().top
      const start = Math.max(0, Math.floor(offset / rowHeight) - overscan)
      const end = Math.min(items.length, Math.ceil((offset + node.clientHeight) / rowHeight) + overscan)
      setRange(old => old.start === start && old.end === end ? old : { start, end })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    observer.observe(content)
    node.addEventListener('scroll', measure, { passive: true })
    measure()
    return () => {
      observer.disconnect()
      node.removeEventListener('scroll', measure)
    }
  }, [viewport, items.length])

  function move(index: number) {
    const node = viewport.current!
    const item = items[index]
    if (!item || item.disabled) return
    setActiveId(item.id)
    const top = list.current!.getBoundingClientRect().top - node.getBoundingClientRect().top + index * rowHeight
    if (top < 0) node.scrollTop += top
    else if (top + rowHeight > node.clientHeight) node.scrollTop += top + rowHeight - node.clientHeight
  }

  const [drag, setDrag] = useState<{ id: string; position: number }>()
  const [message, setMessage] = useState('')
  const pointer = useRef<{ id: number; x: number; y: number; start: number; frame: number } | null>(null)
  const source = items.findIndex(item => item.id === drag?.id && !item.disabled)
  const target = drag?.position ?? current

  function clearPointer() {
    if (!pointer.current) return
    cancelAnimationFrame(pointer.current.frame)
    pointer.current = null
  }

  useEffect(() => clearPointer, [])

  function finish(cancel: boolean) {
    clearPointer()
    if (!drag) return
    const item = items[source]
    const destination = items[target]
    if (item && destination && !destination.disabled) {
      if (!cancel && source !== target) onReorder?.(item.id, destination.id)
      setMessage(cancel ? 'Move cancelled.' : item.label + ' placed at position ' + (target + 1) + '.')
      move(cancel ? source : target)
      setActiveId(item.id)
    }
    setDrag(undefined)
  }

  function pickup(index: number) {
    const item = items[index]
    setDrag({ id: item.id, position: index })
    setMessage(item.label + ' picked up. Position ' + (index + 1) + '.')
    move(index)
  }

  function aim(index: number) {
    if (!drag || !items[index] || items[index].disabled || index === target) return
    setDrag({ ...drag, position: index })
    setMessage('Move ' + items[source].label + ' to position ' + (index + 1) + '.')
    move(index)
  }

  function startPointer(event: PointerEvent<HTMLDivElement>, index: number) {
    if (!onReorder || !event.isPrimary || event.button !== 0 || items[index].disabled || drag) return
    if (event.pointerType === 'touch' && !(event.target as Element).closest('[data-grip]')) return
    event.preventDefault()
    list.current!.focus({ preventScroll: true })
    list.current!.setPointerCapture(event.pointerId)
    pointer.current = { id: event.pointerId, x: event.clientX, y: event.clientY, start: event.clientY, frame: 0 }
    pickup(index)
  }

  function track(event: PointerEvent<HTMLDivElement>) {
    const point = pointer.current
    if (!point || point.id !== event.pointerId || !drag) return
    point.x = event.clientX
    point.y = event.clientY
    cancelAnimationFrame(point.frame)
    const node = viewport.current!
    const bounds = node.getBoundingClientRect()
    const update = () => {
      const distance = point.y - bounds.top
      const speed = distance < 32 ? -8 : distance > bounds.height - 32 ? 8 : 0
      if (speed) node.scrollTop += speed
      const offset = point.y - list.current!.getBoundingClientRect().top
      const next = Math.max(0, Math.min(items.length - 1, Math.floor(offset / rowHeight)))
      if (!items[next].disabled) {
        setDrag({ id: drag.id, position: next })
        setActiveId(items[next].id)
        setMessage('Move ' + items[source].label + ' to position ' + (next + 1) + '.')
      }
      if (speed && pointer.current === point) point.frame = requestAnimationFrame(update)
    }
    update()
  }

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (current < 0 || event.altKey || event.ctrlKey || event.metaKey) return
    const page = Math.max(1, Math.floor(viewport.current!.clientHeight / rowHeight))
    const steps: Record<string, number> = { ArrowDown: 1, ArrowUp: -1, PageDown: page, PageUp: -page }
    if (drag && event.key === 'Escape') {
      event.preventDefault()
      finish(true)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (event.repeat) return
      if (drag) finish(false)
      else if (onReorder && event.key === ' ') pickup(current)
      else onSelect(items[current].id)
      return
    }
    if (!(event.key in steps) && event.key !== 'Home' && event.key !== 'End') return
    event.preventDefault()
    const direction = event.key === 'Home' || steps[event.key] > 0 ? 1 : -1
    let index = event.key === 'Home' ? 0 : event.key === 'End' ? items.length - 1
      : Math.max(0, Math.min(items.length - 1, current + steps[event.key]))
    while (items[index]?.disabled) index += direction
    if (drag) aim(index)
    else if (items[index]) move(index)
  }

  const visible = Array.from({ length: Math.max(0, range.end - range.start) }, (_, i) => range.start + i)
  if (current >= 0 && !visible.includes(current)) visible.push(current)
  if (source >= 0 && !visible.includes(source)) visible.push(source)
  return <><div ref={list} role="listbox" aria-label={label} tabIndex={current < 0 ? -1 : 0}
    aria-activedescendant={current < 0 ? undefined : prefix + '-' + current}
    className="blui-virtualised-list" style={{ height: items.length * rowHeight }}
    aria-describedby={onReorder ? prefix + '-instructions' : undefined}
    onKeyDown={onKeyDown} onFocus={() => move(current)} onBlur={() => finish(true)}
    onPointerMove={track} onPointerCancel={() => finish(true)}
    onLostPointerCapture={() => { if (pointer.current) finish(true) }}
    onPointerUp={event => {
      const point = pointer.current
      if (!point || point.id !== event.pointerId) return
      const bounds = viewport.current!.getBoundingClientRect()
      const outside = event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom
      const click = Math.abs(point.start - event.clientY) < 4 && source === target
      finish(outside || click)
      if (click && !outside) onSelect(items[source].id)
    }}>
    {visible.map(index => {
      const item = items[index]
      if (!item) return null
      return <div key={item.id} id={prefix + '-' + index} role="option"
        aria-posinset={index + 1} aria-setsize={items.length} aria-disabled={item.disabled}
        aria-selected={selectedId === item.id} data-active={current === index}
        data-drag={drag ? index === source ? 'source' : index === target ? 'target' : undefined : undefined}
        onPointerDown={event => startPointer(event, index)}
        style={{ top: index * rowHeight, height: rowHeight }}
        onClick={() => {
          if (item.disabled || drag) return
          list.current!.focus({ preventScroll: true })
          move(index)
          onSelect(item.id)
        }}>
        {onReorder && <span data-grip aria-hidden="true"><GripVertical /></span>}
        {item.label}
      </div>
    })}
  </div>
  {onReorder && <>
    <span className="blui-drag-note" id={prefix + '-instructions'}>Space to pick up, arrows to move, Enter to drop, Escape to cancel.</span>
    <span className="blui-drag-note" role="status">{message}</span>
  </>}</>
}

type InfiniteScrollProps = {
  label: string
  children: ReactNode
  hasMore: boolean
  empty?: boolean
  itemName?: string
  onLoadMore: (signal: AbortSignal) => Promise<void>
}

export function InfiniteScroll(props: InfiniteScrollProps) {
  const viewport = useContext(ScrollViewport)
  if (!viewport) return <ScrollArea label={props.label}><InfiniteScroll {...props} /></ScrollArea>
  return <ScrollFeed {...props} viewport={viewport} />
}

function ScrollFeed({ children, hasMore, empty, itemName = "items", onLoadMore, viewport }: InfiniteScrollProps & {
  viewport: RefObject<HTMLDivElement | null>
}) {
  const sentinel = useRef<HTMLDivElement>(null)
  const pending = useRef<AbortController | null>(null)
  const [state, setState] = useState<'ready' | 'loading' | 'error'>('ready')

  useEffect(() => () => {
    pending.current?.abort()
    pending.current = null
  }, [])

  const load = useCallback(async () => {
    if (!hasMore || pending.current) return
    const request = new AbortController()
    pending.current = request
    setState('loading')
    try {
      await onLoadMore(request.signal)
      if (!request.signal.aborted) setState('ready')
    } catch {
      if (!request.signal.aborted) setState('error')
    } finally {
      if (pending.current === request) pending.current = null
    }
  }, [hasMore, onLoadMore])

  useEffect(() => {
    if (!hasMore || state !== 'ready' || !viewport.current || !sentinel.current) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) void load()
    }, { root: viewport.current, rootMargin: '0px 0px 48px' })
    observer.observe(sentinel.current)
    return () => observer.disconnect()
  }, [hasMore, state, load, viewport])

  const focusedAction = useRef(false)
  useEffect(() => {
    if (!hasMore && focusedAction.current && document.activeElement === document.body) {
      sentinel.current?.focus()
    }
  }, [hasMore])

  const message = !hasMore ? (empty ? `No ${itemName} yet.` : `All ${itemName} loaded.`)
    : state === 'error' ? `Could not load ${itemName}.`
    : state === 'loading' ? `Loading ${itemName}…` : `More ${itemName} available.`
  return <div className="blui-infinite-scroll">
    <div aria-busy={state === 'loading'}>{children}</div>
    <div ref={sentinel} tabIndex={-1}
      onFocus={() => { focusedAction.current = true }}
      onBlur={() => { focusedAction.current = false }}
      className="blui-infinite-status" data-state={hasMore ? state : 'end'}>
      <span role="status">{message}</span>
      {hasMore && <Button size="lg" label={state === 'error' ? 'Retry' : state === 'loading' ? 'Loading' : 'Load more'}
        isPending={state === 'loading'} onPress={load} />}
    </div>
  </div>
}

type PanelProps = { id: string; label: string; children: ReactNode }

export function ResizablePanel({ id, label, children }: PanelProps) {
  return <div id={id} className="blui-panel">
    <ScrollArea label={label}>{children}</ScrollArea>
  </div>
}

type HandleProps = {
  orientation: Orientation
  controls: string
  label: string
  value: number
  min: number
  max: number
  onChange: (value: number) => void
  onReset: () => void
}

export function ResizeHandle({ orientation, controls, label, value, min, max, onChange, onReset }: HandleProps) {
  const drag = useRef<{ pointer: number; start: number; value: number; extent: number } | null>(null)
  const [pressed, setPressed] = useState(false)
  const vertical = orientation === 'vertical'
  const [Before, After] = vertical ? [ChevronLeft, ChevronRight] : [ChevronUp, ChevronDown]
  const change = (next: number) => onChange(Math.max(min, Math.min(max, Math.round(next))))
  const coordinate = (event: PointerEvent) => vertical ? event.clientX : event.clientY

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return
    const handle = event.currentTarget
    const parent = handle.parentElement!
    const extent = vertical ? parent.clientWidth - handle.offsetWidth : parent.clientHeight - handle.offsetHeight
    if (extent <= 0) return
    handle.focus({ preventScroll: true })
    handle.setPointerCapture(event.pointerId)
    drag.current = { pointer: event.pointerId, start: coordinate(event), value, extent }
    setPressed(true)
  }

  function move(event: PointerEvent<HTMLDivElement>) {
    const active = drag.current
    if (active?.pointer !== event.pointerId) return
    change(active.value + 100 * (coordinate(event) - active.start) / active.extent)
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Home') change(min)
    else if (event.key === 'End') change(max)
    else if (event.key === (vertical ? 'ArrowLeft' : 'ArrowUp')) change(value - 5)
    else if (event.key === (vertical ? 'ArrowRight' : 'ArrowDown')) change(value + 5)
    else return
    event.preventDefault()
  }

  return <div role="separator" tabIndex={0} aria-label={label} aria-controls={controls}
    aria-orientation={orientation} aria-valuemin={min} aria-valuemax={max} aria-valuenow={value}
    aria-valuetext={value + '%'} className="blui-resize-handle" data-pressed={pressed}
    onKeyDown={onKeyDown} onPointerDown={startDrag} onPointerMove={move}
    onLostPointerCapture={() => { drag.current = null; setPressed(false) }} onDoubleClick={onReset}>
    <Before size={20} aria-hidden /><After size={20} aria-hidden />
  </div>
}

type PanelGroupProps = {
  children: [ReactElement<PanelProps>, ReactElement<PanelProps>]
  initialSize?: number
}

export function PanelGroup({ children: [first, second], initialSize = 50 }: PanelGroupProps) {
  const group = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState(0)
  const [size, setSize] = useState(initialSize)
  const wide = width >= 864
  const min = wide ? Math.ceil(38000 / (width - 44)) : 30
  const max = 100 - min
  const value = Math.min(max, Math.max(min, Math.round(size)))

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(group.current!)
    return () => observer.disconnect()
  }, [])

  const tracks = 'minmax(0, ' + value + 'fr) auto minmax(0, ' + (100 - value) + 'fr)'
  return <div ref={group} className="blui-panel-group" data-direction={wide ? 'horizontal' : 'vertical'}
    style={wide ? { gridTemplateColumns: tracks } : { gridTemplateRows: tracks }}>
    {first}
    <ResizeHandle orientation={wide ? 'vertical' : 'horizontal'} controls={first.props.id}
      label={first.props.label} min={min} max={max} value={value} onChange={setSize}
      onReset={() => setSize(initialSize)} />
    {second}
  </div>
}
