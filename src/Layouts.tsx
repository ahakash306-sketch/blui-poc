import { useRef, useState } from 'react'
import { CalendarExample } from './Calendars'
import { Button } from './Button'
import { Signup } from './Signup'
import { Box, Divider, Flex, Grid, GridItem, PanelGroup, ResizablePanel, ScrollArea, Spacer, Stack } from './Layout'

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

export function SpacingExamples() {
  const [gap, setGap] = useState<'form' | 'group' | 'section'>('group')
  const content = useRef<HTMLDivElement>(null)
  const focus = (selector: string) => content.current?.querySelector<HTMLElement>(selector)?.focus()
  return <>
    <div className="controls">
      <label>Space below divider
        <select value={gap} onChange={event => setGap(event.target.value as typeof gap)}>
          <option value="form">Form</option><option value="group">Group</option><option value="section">Section</option>
        </select>
      </label>
    </div>
    <div ref={content}>
      <Box className="layout-demo">
        <Stack>
          <Flex>
            <div className="layout-shortcuts">
              <Button variant="secondary" label="Profile" onPress={() => focus('.signup input[name=name], .signup h2[tabindex]')} />
              <Spacer orientation="horizontal" gap="form" />
              <Divider orientation="vertical" decorative />
              <Spacer orientation="horizontal" gap="form" />
              <Button variant="secondary" label="Schedule" onPress={() => focus('.blui-calendar .calendar__header button[aria-expanded]')} />
            </div>
          </Flex>
          <Box>
            <Divider />
            <Spacer gap={gap} />
            <Grid>
              <GridItem><Signup /></GridItem>
              <GridItem><CalendarExample /></GridItem>
            </Grid>
          </Box>
        </Stack>
      </Box>
    </div>
  </>
}

const shortcuts = [
  ['Profile', 'input[name=name]'],
  ['Email', 'input[name=email]'],
  ['Password', 'input[name=password]'],
  ['Phone', 'input[name=phone]'],
  ['Delivery', '[role=radio]'],
  ['Schedule', '.calendar__header button[aria-expanded]']
]

export function ScrollExamples() {
  const content = useRef<HTMLDivElement>(null)
  function showSection(selector: string) {
    const target = content.current?.querySelector<HTMLElement>(selector)
    if (!target) return
    target.focus({ preventScroll: true })
    target.scrollIntoView({ block: 'nearest', inline: 'nearest' })
  }

  return <div className="layout-demo" ref={content}>
    <Stack>
      <ScrollArea orientation="horizontal" label="Section shortcuts" className="scroll-shortcuts">
        {shortcuts.map(([label, selector]) => <Button key={label} variant="secondary" label={label}
          onPress={() => showSection(selector)} />)}
      </ScrollArea>
      <ScrollArea label="Sign-up form and Calendar" className="scroll-layout">
        <Grid>
          <GridItem><Signup /></GridItem>
          <GridItem><CalendarExample /></GridItem>
        </Grid>
      </ScrollArea>
    </Stack>
  </div>
}

export function PanelExamples() {
  return <Box className="layout-demo">
    <PanelGroup>
      <ResizablePanel id="profile-panel" label="Profile"><Signup /></ResizablePanel>
      <ResizablePanel id="schedule-panel" label="Schedule"><CalendarExample /></ResizablePanel>
    </PanelGroup>
  </Box>
}
