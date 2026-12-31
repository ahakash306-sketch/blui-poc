import { Separator } from '@heroui/react'
import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type KeyboardEvent, type ReactNode } from 'react'
import './layout.css'

type ContainerProps = ComponentPropsWithoutRef<'div'> & {
  width?: 'page' | 'reading'
}

export function Container({ width = 'page', className = '', ...props }: ContainerProps) {
  return <div {...props} data-width={width} className={'blui-container ' + className} />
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
    data-orientation={orientation} className={'blui-scroll-area ' + className} onKeyDown={scrollByKey}>
    <div className="blui-scroll-content">{children}</div>
  </div>
}
