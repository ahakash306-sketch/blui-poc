import { Alert as HeroAlert } from '@heroui/react'
import { CircleAlert, CircleCheck, Info, TriangleAlert, X } from 'lucide-react'
import { Button } from './Button'
import './feedback.css'

const icons = { default: Info, info: Info, success: CircleCheck, warning: TriangleAlert, error: CircleAlert }
export type Tone = keyof typeof icons
type Props = {
  tone?: Tone
  title: string
  description?: string
  action?: { label: string; onPress: () => void }
  onDismiss?: () => void
  urgent?: boolean
}

export function Alert({ tone = 'default', title, description, action, onDismiss, urgent }: Props) {
  const Icon = icons[tone]
  return (
    <HeroAlert className="blui-alert" data-tone={tone} role={urgent ? 'alert' : 'status'}>
      <HeroAlert.Indicator><Icon size={20} aria-hidden /></HeroAlert.Indicator>
      <HeroAlert.Content>
        <HeroAlert.Title>{title}</HeroAlert.Title>
        {description && <HeroAlert.Description>{description}</HeroAlert.Description>}
      </HeroAlert.Content>
      {action && <Button label={action.label} onPress={action.onPress}
        variant={tone === 'default' ? 'outline' : tone === 'error' ? 'danger' : 'primary'} />}
      {onDismiss && <Button iconOnly icon={X} label={'Dismiss ' + title} variant="ghost" onPress={onDismiss} />}
    </HeroAlert>
  )
}
