import { useState } from 'react'
import { CreditCard, Globe, Package, Receipt, RefreshCw, ShoppingCart } from 'lucide-react'
import { Accordion } from './Accordion'
import { Alert, type Tone } from './Alert'
import { AlertDialog } from './AlertDialog'
import { Avatar, avatarSizes, avatarTones } from './Avatar'
import { Button } from './Button'
import { Switch } from './Choices'
import portrait from './avatar-sample.jpg'
import './examples.css'

export const questions = [
  { id: 'order', title: 'How do I place an order?', icon: ShoppingCart, content: 'Choose your items, review the cart and select Checkout.' },
  { id: 'change', title: 'Can I change my order?', icon: Receipt, content: 'Open Orders and choose Edit before the order ships.' },
  { id: 'payment', title: 'Which payments do you accept?', icon: CreditCard, content: 'You can pay by card or bank transfer.' },
  { id: 'shipping', title: 'How much does shipping cost?', icon: Package, content: 'See the delivery price at checkout.' },
  { id: 'international', title: 'Do you ship internationally?', icon: Globe, content: 'Enter your address to see available delivery options.' },
  { id: 'refund', title: 'How do I request a refund?', icon: RefreshCw, content: 'Choose the order and select Request a refund.' }
]

export function Accordions() {
  const [multiple, setMultiple] = useState(false)
  return <section className="example-stack">
    <Switch label="Allow multiple open sections" checked={multiple} onChange={setMultiple} />
    <Accordion key={String(multiple)} items={questions} defaultOpen={['change']} multiple={multiple} />
    <Accordion items={[{ id: 'disabled', disabled: true, icon: ShoppingCart, title: 'How do I change my email?', content: '' }]} />
  </section>
}

export const notices: { tone: Tone; title: string; description: string; label: string }[] = [
  { tone: 'info', title: 'New sign-in', description: 'Review the devices linked to your account.', label: 'Review' },
  { tone: 'success', title: 'Changes saved', description: 'Your profile is up to date.', label: 'View' },
  { tone: 'warning', title: 'Storage almost full', description: 'Free up space to keep syncing files.', label: 'Manage' },
  { tone: 'error', title: 'Upload failed', description: 'Check your connection and try again.', label: 'Retry' },
  { tone: 'default', title: 'Account notice', description: 'Your profile is ready to review.', label: 'Review' }
]

export function Alerts() {
  const [dismissed, setDismissed] = useState(false)
  const [feedback, setFeedback] = useState('')
  const [centered, setCentered] = useState(false)
  const [footer, setFooter] = useState<'horizontal' | 'vertical' | 'actions'>('horizontal')
  return <section className="example-stack">
    {notices.map(({ tone, title, description, label }) => {
      if (tone === 'success' && dismissed) return <Button key={tone} label="Restore alert" variant="ghost"
        onPress={() => setDismissed(false)} />
      return <Alert key={tone} tone={tone} title={title} description={description}
        onDismiss={tone === 'success' ? () => setDismissed(true) : undefined}
        action={tone !== 'success' ? { label, onPress: () => setFeedback(title + ' · ' + label + ' selected') } : undefined} />
    })}
    <h2>Alert dialog</h2>
    <Switch label="Center the header" checked={centered} onChange={setCentered} />
    <label>Footer layout
      <select value={footer} onChange={event => setFooter(event.target.value as typeof footer)}>
        <option value="horizontal">Horizontal</option>
        <option value="vertical">Vertical</option>
        <option value="actions">Actions</option>
      </select>
    </label>
    <AlertDialog trigger="Open confirmation" title="Delete this draft?" confirm="Delete draft"
      description="This removes the draft and its attachments. You can’t undo this action."
      alignment={centered ? 'center' : 'left'} footer={footer}
      onConfirm={() => setFeedback('Draft deleted in the demo.')} />
    <div role="status">{feedback}</div>
  </section>
}

export function Avatars() {
  const [image, setImage] = useState(true)
  return <section className="example-stack">
    <Switch label="Show profile photo" checked={image} onChange={setImage} />
    <div className="avatar-row">
      {avatarSizes.map(size => <Avatar key={size} size={size} name="Anika Mehta" src={image ? portrait : undefined} />)}
    </div>
    <h2>Initials and icons</h2>
    {(['plain', 'soft'] as const).map(surface => <div key={surface} className="avatar-row">
      {avatarTones.map(tone => <Avatar key={tone} name="Anika Mehta" tone={tone} surface={surface} />)}
    </div>)}
    {(['plain', 'soft'] as const).map(surface => <div key={surface} className="avatar-row">
      {avatarTones.map(tone => <Avatar key={tone} name="" tone={tone} surface={surface} />)}
    </div>)}
    <h2>Missing photo</h2>
    <div className="avatar-row">
      <Avatar name="Riya Shah" src="/unavailable-photo.jpg" />
      <Avatar name="" />
    </div>
  </section>
}
