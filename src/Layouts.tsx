import { useState } from 'react'
import { CalendarExample } from './Calendars'
import { Signup } from './Signup'
import { Stack } from './Layout'

export function Layouts() {
  const [direction, setDirection] = useState<'vertical' | 'horizontal'>('vertical')
  const [gap, setGap] = useState<'form' | 'group' | 'section'>('section')
  return <>
    <div className="controls">
      <label>Direction
        <select value={direction} onChange={event => setDirection(event.target.value as typeof direction)}>
          <option value="vertical">Vertical</option>
          <option value="horizontal">Horizontal</option>
        </select>
      </label>
      <label>Gap
        <select value={gap} onChange={event => setGap(event.target.value as typeof gap)}>
          <option value="form">Form</option>
          <option value="group">Group</option>
          <option value="section">Section</option>
        </select>
      </label>
    </div>
    <Stack className="layout-demo" direction={direction} gap={gap} align="center">
      <Signup />
      <CalendarExample />
    </Stack>
  </>
}
