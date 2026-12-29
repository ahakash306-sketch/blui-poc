import { Calendar as Grid } from '@heroui/react'
import { getLocalTimeZone, today, type CalendarDate } from '@internationalized/date'
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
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
          <button type="button" disabled={unavailable.includes(now.toString())}
            onClick={() => { setFocused(now); onChange(now) }}>Today</button>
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
    {time !== undefined && <label className="calendar-time">Time
      <input type="time" step="1" value={time} readOnly={!onTimeChange} onChange={e => onTimeChange?.(e.target.value)} />
    </label>}
  </div>
}
