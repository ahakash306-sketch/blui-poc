import { useState } from 'react'
import { CalendarDate } from '@internationalized/date'
import { Stack } from './Layout'
import { Calendar } from './Calendar'

export function CalendarExample({ showTime = true, showEvents = true }: { showTime?: boolean; showEvents?: boolean }) {
  const [date, setDate] = useState(new CalendarDate(2025, 1, 16))
  const [time, setTime] = useState('10:01:29')
  return <Calendar value={date} onChange={setDate} time={showTime ? time : undefined} onTimeChange={setTime}
    events={showEvents ? ['2025-01-02', '2025-01-09', '2025-01-16', '2025-02-05'] : []}
    unavailable={['2025-01-18']} />
}

export function Calendars() {
  return <Stack className="calendar-example" align="center"><CalendarExample /></Stack>
}
