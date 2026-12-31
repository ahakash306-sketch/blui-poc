import { useState } from 'react'
import { CalendarExample } from './Calendars'
import { Signup } from './Signup'
import { Box, Flex, Grid, GridItem, Stack } from './Layout'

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

export function GridExamples() {
  const [layout, setLayout] = useState('Grid')
  const [span, setSpan] = useState<'adaptive' | 'full'>('adaptive')
  const [tone, setTone] = useState<'plain' | 'surface'>('plain')
  return <>
    <div className="controls">
      <label>Layout
        <select value={layout} onChange={event => setLayout(event.target.value)}>
          <option>Grid</option><option>Flex</option>
        </select>
      </label>
      {layout === 'Grid' && <label>Span
        <select value={span} onChange={event => setSpan(event.target.value as typeof span)}>
          <option value="adaptive">Adaptive</option><option value="full">Full</option>
        </select>
      </label>}
      <label>Box
        <select value={tone} onChange={event => setTone(event.target.value as typeof tone)}>
          <option value="plain">Plain</option><option value="surface">Surface</option>
        </select>
      </label>
    </div>
    <Box tone={tone} className="layout-demo">
      {layout === 'Grid' ? <Grid>
        <GridItem span={span}><Signup /></GridItem>
        <GridItem span={span}><CalendarExample /></GridItem>
      </Grid> : <Flex>
        <Signup />
        <CalendarExample />
      </Flex>}
    </Box>
  </>
}
