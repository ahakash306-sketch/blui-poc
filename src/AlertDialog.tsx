import { Modal } from '@heroui/react'
import { Trash2, X, type LucideIcon } from 'lucide-react'
import { useId } from 'react'
import { Button } from './Button'
import './feedback.css'

type Props = {
  trigger: string
  title: string
  description: string
  confirm: string
  onConfirm: () => void
  alignment?: 'left' | 'center'
  footer?: 'horizontal' | 'vertical' | 'actions'
  icon?: LucideIcon
  showClose?: boolean
}

export function AlertDialog({ trigger, title, description, confirm, onConfirm,
  alignment = 'left', footer = 'horizontal', icon: Icon = Trash2, showClose = true }: Props) {
  const message = useId()
  return (
    <Modal>
      <Button label={trigger} variant="outline" />
      <Modal.Backdrop isDismissable={false} className="blui-backdrop">
        <Modal.Container placement="center" className="blui-dialog-container">
          <Modal.Dialog role="alertdialog" aria-describedby={message} className="blui-dialog"
            data-align={alignment}>
            {({ close }) => <>
              <Modal.Header>
                <Modal.Icon><Icon size={20} aria-hidden /></Modal.Icon>
                <Modal.Heading>{title}</Modal.Heading>
                <div id={message}>{description}</div>
                {showClose && <Button iconOnly icon={X} label="Close dialog" variant="ghost" onPress={close} />}
              </Modal.Header>
              <Modal.Footer data-layout={footer}>
                <Button label="Cancel" variant="outline" autoFocus onPress={close} />
                <Button label={confirm} variant="danger" onPress={() => { onConfirm(); close() }} />
              </Modal.Footer>
            </>}
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  )
}
