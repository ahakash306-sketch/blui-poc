import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../../src/Button'

type ExampleProps = {
  onSave: () => void
  onCancel: () => void
  onAdd: () => void
  onConfirmDelete: () => void
  pending?: boolean
}

/** The host owns form handling, progress state, and confirmation. */
export function ButtonExamples({ onSave, onCancel, onAdd, onConfirmDelete, pending = false }: ExampleProps) {
  return (
    <section aria-label="Button examples">
      <form onSubmit={event => { event.preventDefault(); if (!pending) onSave() }}>
        <Button label={pending ? 'Saving…' : 'Save'} variant="primary" size="md" type="submit" isPending={pending} />
        <Button label="Cancel" variant="outline" size="md" onPress={onCancel} />
      </form>
      <Button label="Add item" icon={Plus} variant="secondary" size="md" onPress={onAdd} />
      <Button label="Add item" icon={Plus} iconOnly variant="ghost" size="lg" onPress={onAdd} />
      {/* Open the host's confirmation flow rather than deleting immediately. */}
      <Button label="Delete draft" icon={Trash2} variant="danger" size="lg" onPress={onConfirmDelete} />
      {pending && <p role="status">Saving changes…</p>}
    </section>
  )
}
