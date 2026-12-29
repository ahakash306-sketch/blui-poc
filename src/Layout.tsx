import type { ComponentPropsWithoutRef, ReactNode } from 'react'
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
