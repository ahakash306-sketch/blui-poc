import { Avatar as HeroAvatar } from '@heroui/react'
import { UserRound } from 'lucide-react'
import './avatar.css'

export const avatarSizes = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'] as const
export const avatarTones = ['accent', 'default', 'success', 'warning', 'danger'] as const

type Props = {
  name: string
  src?: string
  size?: typeof avatarSizes[number]
  tone?: typeof avatarTones[number]
  surface?: 'plain' | 'soft'
  decorative?: boolean
}

export function Avatar({ name, src, size = 'md', tone = 'accent', surface = 'soft', decorative }: Props) {
  const words = name.trim().split(/\s+/)
  const initials = [words[0], words.length > 1 ? words.at(-1) : '']
    .map(word => Array.from(word ?? '')[0] ?? '').join('').toUpperCase()
  return (
    <HeroAvatar className="blui-avatar" data-size={size} data-tone={tone} data-surface={surface}
      role="img" aria-label={name.trim() || 'User'} aria-hidden={decorative}>
      {src && <HeroAvatar.Image src={src} alt="" />}
      <HeroAvatar.Fallback>{initials || <UserRound aria-hidden />}</HeroAvatar.Fallback>
    </HeroAvatar>
  )
}
