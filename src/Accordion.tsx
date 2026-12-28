import { Accordion as HeroAccordion } from '@heroui/react'
import { ChevronDown, type LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import './disclosure.css'

export type AccordionItem = {
  id: string
  title: string
  content: ReactNode
  icon?: LucideIcon
  disabled?: boolean
}

type Props = {
  items: AccordionItem[]
  multiple?: boolean
  defaultOpen?: string[]
}

export function Accordion({ items, multiple = false, defaultOpen = [] }: Props) {
  return (
    <HeroAccordion className="blui-accordion" allowsMultipleExpanded={multiple}
      defaultExpandedKeys={multiple ? defaultOpen : defaultOpen.slice(0, 1)}>
      {items.map(({ id, title, content, icon: Icon, disabled }) => (
        <HeroAccordion.Item key={id} id={id} isDisabled={disabled} data-icon-present={!!Icon}>
          <HeroAccordion.Heading level={2}>
            <HeroAccordion.Trigger>
              {Icon && <Icon aria-hidden size={20} />}
              <span>{title}</span>
              <HeroAccordion.Indicator><ChevronDown aria-hidden size={20} /></HeroAccordion.Indicator>
            </HeroAccordion.Trigger>
          </HeroAccordion.Heading>
          <HeroAccordion.Panel>
            <HeroAccordion.Body>{content}</HeroAccordion.Body>
          </HeroAccordion.Panel>
        </HeroAccordion.Item>
      ))}
    </HeroAccordion>
  )
}
