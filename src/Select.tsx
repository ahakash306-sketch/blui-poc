import { useEffect, useRef, useState } from 'react'
import { Button, ListBox, Popover } from '@heroui/react'
import { Check, ChevronDown, Search } from 'lucide-react'
import './select.css'

export type Option = { id: string; name: string; prefix?: string }
type Props = {
  label: string
  options: Option[]
  value: string
  onChange: (id: string) => void
  searchable?: boolean
  compact?: boolean
  disabled?: boolean
}

export function Select({ label, options, value, onChange, searchable, compact, disabled }: Props) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const list = useRef<HTMLDivElement>(null)
  const search = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (!open || !searchable) return
    // Reopening during the exit animation can reuse the input without remounting it.
    const frame = requestAnimationFrame(() => search.current?.focus({ preventScroll: true }))
    return () => cancelAnimationFrame(frame)
  }, [open, searchable])
  const selected = options.find(item => item.id === value)
  const term = query.trim().toLowerCase()
  const filtered = options.filter(item => item.name.toLowerCase().includes(term)
    || item.prefix?.startsWith(term.startsWith('+') ? term : '+' + term))
  const choose = (id: string) => {
    onChange(id)
    setOpen(false)
  }

  return (
    <Popover isOpen={open} onOpenChange={next => { setOpen(next); setQuery('') }}>
      <Button className={compact ? 'country-code' : 'blui-select'} isDisabled={disabled}
        aria-label={label + (selected ? ': ' + selected.name + ' ' + (selected.prefix ?? '') : '')}>
        {compact ? selected?.prefix : (
          <span className="select-value" data-selected={!!selected} data-open={open}>
            <span className="select-label" aria-hidden="true">{label}</span>
            {selected && <span>{selected.name} {selected.prefix}</span>}
          </span>
        )}
        <ChevronDown size={16} aria-hidden />
      </Button>
      <Popover.Content placement="bottom start" className="select-menu">
        <Popover.Dialog aria-label={label}>
          {searchable && (
            <div className="select-search">
              <Search size={20} aria-hidden />
              <input ref={search} autoFocus aria-label="Search countries" placeholder="Search by name or code"
                value={query} onChange={event => setQuery(event.target.value)}
                onKeyDown={event => {
                  if (event.key === 'ArrowDown') {
                    event.preventDefault()
                    list.current?.querySelector<HTMLElement>('[role=option]')?.focus()
                  }
                  if (event.key === 'Enter' && filtered.length === 1) choose(filtered[0].id)
                }} />
            </div>
          )}
          <ListBox ref={list} aria-label={label} selectionMode="single" selectedKeys={[value]}
            autoFocus={!searchable} className="select-list"
            renderEmptyState={() => <span role="status">No countries found</span>}
            onSelectionChange={keys => {
              if (keys !== 'all' && keys.size) choose(String([...keys][0]))
            }}>
            {filtered.map(item => (
              <ListBox.Item key={item.id} id={item.id} textValue={item.name + ' ' + (item.prefix ?? '')}>
                <span>{item.name}</span><span>{item.prefix}</span>
                {item.id === value && <Check size={16} aria-hidden />}
              </ListBox.Item>
            ))}
          </ListBox>
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  )
}
