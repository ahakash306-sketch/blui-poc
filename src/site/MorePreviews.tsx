import { useState } from 'react'
import { Accordion } from '../Accordion'
import { Alert, type Tone } from '../Alert'
import { AlertDialog } from '../AlertDialog'
import { Avatar, avatarSizes, avatarTones } from '../Avatar'
import { Button } from '../Button'
import { notices, questions } from '../Examples'
import portrait from '../avatar-sample.jpg'

export type MoreConfig = {
  tab: number
  expansion: 'Single' | 'Multiple'
  leading: 'Yes' | 'No'
  initial: 'First' | 'Second' | 'None'
  state: 'Default' | 'Disabled'
  tone: Tone | typeof avatarTones[number]
  action: 'Button' | 'Dismiss' | 'None'
  urgency: 'Polite' | 'Urgent'
  alignment: 'left' | 'center'
  footer: 'horizontal' | 'vertical' | 'actions'
  close: 'Yes' | 'No'
  avatarSize: typeof avatarSizes[number]
  surface: 'soft' | 'plain'
  person: string
  content: 'Photo' | 'Initials' | 'Icon' | 'Missing photo'
}

export function MorePreviews(config: MoreConfig) {
  const [dismissed, setDismissed] = useState(false)
  const [result, setResult] = useState('')
  if (config.tab === 4) {
    const items = questions.map(item => ({
      ...item,
      icon: config.leading === 'Yes' ? item.icon : undefined,
      disabled: config.state === 'Disabled'
    }))
    const defaultOpen = config.initial === 'None' ? [] : [config.initial === 'First' ? 'order' : 'change']
    return <Accordion items={items} multiple={config.expansion === 'Multiple'} defaultOpen={defaultOpen} />
  }
  if (config.tab === 5) {
    const notice = notices.find(item => item.tone === config.tone)!
    if (dismissed) return <Button label="Restore alert" variant="outline" onPress={() => setDismissed(false)} />
    return <>
      <Alert tone={notice.tone} title={notice.title} description={notice.description}
        urgent={config.urgency === 'Urgent'}
        action={config.action === 'Button' ? { label: notice.label, onPress: () => setResult(notice.label + ' selected') } : undefined}
        onDismiss={config.action === 'Dismiss' ? () => setDismissed(true) : undefined} />
      <div role="status">{result}</div>
    </>
  }
  if (config.tab === 6) {
    return <>
      <AlertDialog trigger="Open confirmation" title="Delete this draft?" confirm="Delete draft"
        description="This removes the draft and its attachments. You can’t undo this action."
        alignment={config.alignment} footer={config.footer} showClose={config.close === 'Yes'}
        onConfirm={() => setResult('Draft deleted in the demo.')} />
      <div role="status">{result}</div>
    </>
  }
  const src = config.content === 'Photo' ? portrait : config.content === 'Missing photo' ? 'data:image/png;base64,AA==' : undefined
  return <Avatar name={config.content === 'Icon' ? '' : config.person} src={src}
    size={config.avatarSize} tone={config.tone as typeof avatarTones[number]} surface={config.surface} />
}
