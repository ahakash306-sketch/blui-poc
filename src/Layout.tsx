import { Separator } from '@heroui/react'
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
