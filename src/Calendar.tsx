import { Calendar as Grid, ListBox } from '@heroui/react'
import { getLocalTimeZone, today, type CalendarDate } from '@internationalized/date'
import { ChevronDown, ChevronLeft, ChevronRight, Clock } from 'lucide-react'
import { useId, useEffect, useRef, useState, type ReactNode } from 'react'
import { Button } from './Button'
import './calendar.css'

type Props = {
  value: CalendarDate
  onChange: (value: CalendarDate) => void
  events?: string[]
  unavailable?: string[]
  time?: string
  onTimeChange?: (value: string) => void
}

const months = Array.from({ length: 12 }, (_, index) =>
  new Date(2025, index, 1).toLocaleString('en-US', { month: 'long' }))

function PickerSelect({ label, value, onChange, children }: {
  label: string
  value: number
  onChange: (value: number) => void
  children: ReactNode
}) {
  return <label>
    {label}
    <span className="picker-select">
      <select aria-label={label} value={value} onChange={event => onChange(Number(event.target.value))}>{children}</select>
      <ChevronDown size={16} aria-hidden />
    </span>
  </label>
}

const pad = (number: number) => String(number).padStart(2, '0')
const timeColumns = [
  { label: 'Hour', options: Array.from({ length: 12 }, (_, i) => pad(i + 1)) },
  { label: 'Minute', options: Array.from({ length: 60 }, (_, i) => pad(i)) },
  { label: 'Second', options: Array.from({ length: 60 }, (_, i) => pad(i)) },
  { label: 'Period', options: ['AM', 'PM'] }
]

function TimePicker({ time, onChange }: { time: string; onChange?: (value: string) => void }) {
  const [open, setOpen] = useState(false)
  const panel = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const columns = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const frame = requestAnimationFrame(() => {
      columns.current?.parentElement?.scrollIntoView({ block: 'nearest' })
      columns.current?.querySelectorAll<HTMLElement>('[role=listbox]').forEach(list => {
        const selected = list.querySelector<HTMLElement>('[aria-selected=true]')
        if (selected) list.scrollTop = selected.offsetTop - (list.clientHeight - selected.offsetHeight) / 2
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [open])
  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }
  const [hour, minute, second = '00'] = time.split(':')
  const parts = [pad(Number(hour) % 12 || 12), minute, second, Number(hour) >= 12 ? 'PM' : 'AM']
  const display = parts.slice(0, 3).join(':') + ' ' + parts[3]
  const [draft, setDraft] = useState(parts)
  const apply = () => {
    const hours = Number(draft[0]) % 12 + (draft[3] === 'PM' ? 12 : 0)
    onChange?.([pad(hours), draft[1], draft[2]].join(':'))
    close()
  }

  if (!onChange) return <span>{display}</span>
  return <>
    <button ref={trigger} className="time-trigger" type="button" aria-label={'Time, ' + display}
      aria-expanded={open} aria-controls={open ? panel : undefined} onClick={() => {
        if (open) return close()
        setDraft(parts)
        setOpen(true)
      }}>
      {display}<Clock size={16} aria-hidden />
    </button>
    {open && <div id={panel} className="time-panel" role="group" aria-label="Choose time"
      onKeyDown={event => { if (event.key === 'Escape') close() }}>
      <div ref={columns} className="time-columns">
        {timeColumns.map(({ label, options }, index) => <div key={label}>
          <span>{label}</span>
          <ListBox aria-label={label} autoFocus={index === 0} selectionMode="single"
            disallowEmptySelection selectedKeys={[draft[index]]} onSelectionChange={keys => {
              if (keys !== 'all' && keys.size) {
                const next = String([...keys][0])
                setDraft(previous => previous.map((value, i) => i === index ? next : value))
              }
            }}>
            {options.map(option => <ListBox.Item key={option} id={option}>{option}</ListBox.Item>)}
          </ListBox>
        </div>)}
      </div>
      <div className="time-actions">
        <Button label="Cancel" variant="ghost" onPress={close} />
        <Button label="Apply" onPress={apply} />
      </div>
    </div>}
  </>
}

export function Calendar({ value, onChange, events = [], unavailable = [], time, onTimeChange }: Props) {
  const [focused, setFocused] = useState(value)
  const [picker, setPicker] = useState(false)
  const original = useRef(value)
  const heading = useRef<HTMLButtonElement>(null)
  const closePicker = () => {
    setPicker(false)
    heading.current?.focus()
  }
  const now = today(getLocalTimeZone())
  const label = months[focused.month - 1] + ' ' + focused.year
  return <div className="blui-calendar" onKeyDown={event => {
    if (picker && event.key === 'Escape') {
      event.stopPropagation()
      setFocused(original.current)
      closePicker()
    }
  }}>
    <Grid aria-label="Choose a date" value={value} onChange={onChange} focusedValue={focused}
      onFocusChange={setFocused} firstDayOfWeek="sun"
      isDateUnavailable={date => unavailable.includes(date.toString())}>
      <Grid.Header>
        <button ref={heading} type="button" aria-expanded={picker} onClick={() => {
          if (!picker) original.current = focused
          setPicker(!picker)
        }}>
          {picker && <ChevronLeft size={20} aria-hidden />}{label}
        </button>
        {!picker && <>
          <Grid.NavButton slot="previous"><ChevronLeft size={20} aria-hidden /></Grid.NavButton>
          <Grid.NavButton slot="next"><ChevronRight size={20} aria-hidden /></Grid.NavButton>
        </>}
      </Grid.Header>
      {picker ? <div className="month-picker">
        <PickerSelect label="Month" value={focused.month} onChange={month => setFocused(focused.set({ month }))}>
          {months.map((month, i) => <option value={i + 1} key={month}>{month}</option>)}
        </PickerSelect>
        <PickerSelect label="Year" value={focused.year} onChange={year => setFocused(focused.set({ year }))}>
          {Array.from({ length: 200 }, (_, i) => <option key={i}>{1900 + i}</option>)}
        </PickerSelect>
        <button type="button" onClick={closePicker}>Show dates</button>
      </div> : <Grid.Grid weekdayStyle="short">
        <Grid.GridHeader>{day => <Grid.HeaderCell>{day.slice(0, 2)}</Grid.HeaderCell>}</Grid.GridHeader>
        <Grid.GridBody>{date => <Grid.Cell date={date}>
          {({ formattedDate }) => <>{formattedDate}{events.includes(date.toString()) &&
            <><Grid.CellIndicator /><span className="sr-only">Event</span></>}</>}
        </Grid.Cell>}</Grid.GridBody>
      </Grid.Grid>}
    </Grid>
    {(!picker || time !== undefined) && <div className="calendar-time">
      {picker ? <span>Time</span> : <button type="button" className="today-action"
        disabled={unavailable.includes(now.toString())}
        onClick={() => { setFocused(now); onChange(now) }}>Today</button>}
      {time !== undefined && <TimePicker time={time} onChange={onTimeChange} />}
    </div>}
  </div>
}
