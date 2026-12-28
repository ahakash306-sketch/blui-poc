import { Button as HeroButton } from '@heroui/react'
import type { ComponentProps } from 'react'
import { LoaderCircle, type LucideIcon } from 'lucide-react'
import './button.css'
import './iconMotion.js'

type Props = Pick<ComponentProps<typeof HeroButton>, 'autoFocus' | 'type' | 'size' | 'variant' | 'onPress' | 'isDisabled' | 'isPending'> & {
  label: string
} & (
  | { icon?: LucideIcon; iconOnly?: false }
  | { icon: LucideIcon; iconOnly: true }
)

export function Button({ label, icon: Icon, iconOnly, isPending, type = "button", ...props }: Props) {
  const Symbol = isPending ? LoaderCircle : Icon
  return (
    <HeroButton {...props} type={type} className="blui-button"
      isIconOnly={iconOnly} aria-label={iconOnly ? label : undefined}
      isPending={isPending}>
      {Symbol && <Symbol aria-hidden className={isPending ? 'loading' : undefined} />}
      {!iconOnly && label}
    </HeroButton>
  )
}
