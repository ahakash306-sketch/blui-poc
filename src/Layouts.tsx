import { useRef, useState } from 'react'
import portrait from './avatar-sample.jpg'
import { CalendarExample } from './Calendars'
import { Button } from './Button'
import { Signup } from './Signup'
import { DragDrop, InfiniteScroll, VirtualisedList, ResponsiveVisibility, AppShell, PageLayout, PageFooter, ContentSection, SectionHeader, AspectRatio, StickyContainer, Box, Divider, Flex, Grid, GridItem, PanelGroup, ResizablePanel, ScrollArea, Spacer, Stack } from './Layout'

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

export function MediaExamples() {
  const [ratio, setRatio] = useState<'16:9' | '4:3' | '1:1'>('16:9')
  const [fit, setFit] = useState<'cover' | 'contain'>('cover')
  const preview = <AspectRatio ratio={ratio} fit={fit}>
    <img src={portrait} alt="Profile portrait" />
  </AspectRatio>

  return <div className="layout-demo media-layout">
    <div className="controls">
      <label>Ratio
        <select value={ratio} onChange={event => setRatio(event.target.value as typeof ratio)}>
          <option>16:9</option><option>4:3</option><option>1:1</option>
        </select>
      </label>
      <label>Fit
        <select value={fit} onChange={event => setFit(event.target.value as typeof fit)}>
          <option>cover</option><option>contain</option>
        </select>
      </label>
    </div>
    <Grid>
      <GridItem span="full"><div className="media-grid-preview">{preview}</div></GridItem>
      <GridItem span="full">
        <PanelGroup>
          <ResizablePanel id="sessions" label="Sessions">
            <div className="media-sessions">
              <StickyContainer label="Schedule" />
              {Array.from({ length: 24 }, (_, index) =>
                <Button key={index} variant="ghost" label={'Session ' + (index + 1)}
                  onPress={() => setRatio(index % 2 ? '4:3' : '16:9')} />)}
            </div>
          </ResizablePanel>
          <ResizablePanel id="media" label="Preview">{preview}</ResizablePanel>
        </PanelGroup>
      </GridItem>
    </Grid>
  </div>
}

export function HeaderExamples() {
  return <ShellExamples headers />
}

export function ShellExamples({ headers = false }: { headers?: boolean } = {}) {
  const [editing, setEditing] = useState(false)
  const [longTitle, setLongTitle] = useState(false)
  const [section, setSection] = useState('Overview')
  const [width, setWidth] = useState<'page' | 'reading'>('page')
  const navigation = ['Overview', 'Schedule'].map(name =>
    <Button key={name} label={name} aria-current={section === name ? 'page' : undefined}
      variant={section === name ? 'secondary' : 'ghost'} onPress={() => setSection(name)} />)

  return <div className="layout-demo shell-demo">
    <label>Page width
      <select value={width} onChange={event => setWidth(event.target.value as typeof width)}>
        <option value="page">Page</option>
        <option value="reading">Reading</option>
      </select>
    </label>
    {headers && <label>
      <input type="checkbox" checked={longTitle} onChange={event => setLongTitle(event.target.checked)} />
      Long title
    </label>}
    <AppShell brand="blui." navigation={navigation}>
      <PageLayout width={width}
        title={longTitle ? 'Project ' + section.toLowerCase() + ' and upcoming team appointments' : 'Project ' + section.toLowerCase()}
        description={headers ? 'Manage your project.' : undefined}
        actions={headers && <Button size="lg" label={editing ? 'Done editing' : 'Edit project'}
          onPress={() => setEditing(!editing)} />}>
        {headers && <SectionHeader title="Sessions" description="Review the schedule."
          actions={<Button size="lg" label="View schedule" isDisabled={section === 'Schedule'}
            onPress={() => setSection('Schedule')} />} />}
        <Grid>
          <GridItem span="full">
            <PanelGroup>
              <ResizablePanel id="shell-sessions" label="Sessions">
                <div className="media-sessions">
                  <StickyContainer label="Schedule" />
                  {Array.from({ length: 24 }, (_, index) =>
                    <Button key={index} variant="ghost" label={'Session ' + (index + 1)}
                      onPress={() => setSection('Schedule')} />)}
                </div>
              </ResizablePanel>
              <ResizablePanel id="shell-details" label="Details">
                <div className="shell-details">
                  <h3>{editing ? 'Editing project' : 'Project details'}</h3>
                  <p>{section === 'Overview' ? 'Review the selected session.' : 'Choose a session from the schedule.'}</p>
                </div>
              </ResizablePanel>
            </PanelGroup>
          </GridItem>
        </Grid>
      </PageLayout>
    </AppShell>
  </div>
}

export function VisibilityExamples() {
  return <FooterExamples visibility />
}

export function FooterExamples({ visibility = false }: { visibility?: boolean } = {}) {
  const [details, setDetails] = useState(false)
  const [section, setSection] = useState('Overview')
  const [tone, setTone] = useState<'plain' | 'surface'>('surface')
  const [width, setWidth] = useState<'page' | 'reading'>('page')
  const [editing, setEditing] = useState(false)
  const [saved, setSaved] = useState(false)
  const navigation = ['Overview', 'Schedule'].map(name =>
    <Button key={name} label={name} aria-current={section === name ? 'page' : undefined}
      variant={section === name ? 'secondary' : 'ghost'} onPress={() => setSection(name)} />)

  return <div className="layout-demo shell-demo">
    <div className="controls">
      <label>Page width
        <select value={width} onChange={event => setWidth(event.target.value as typeof width)}>
          <option value="page">Page</option>
          <option value="reading">Reading</option>
        </select>
      </label>
      <label>Section tone
        <select value={tone} onChange={event => setTone(event.target.value as typeof tone)}>
          <option value="surface">Surface</option>
          <option value="plain">Plain</option>
        </select>
      </label>
    </div>
    <AppShell brand="blui." navigation={navigation}>
      <PageLayout width={width} title={'Project ' + section.toLowerCase()} description="Manage your project."
        actions={<Button size="lg" label={editing ? 'Done editing' : 'Edit project'}
          onPress={() => { setEditing(!editing); setSaved(false) }} />}>
        <ContentSection title="Sessions" description="Review the schedule." tone={tone}
          actions={<Button size="lg" label="View schedule" isDisabled={section === 'Schedule'}
            onPress={() => setSection('Schedule')} />}>
          <div>Session 1 · Project review</div>
          {visibility && <ResponsiveVisibility show={['laptop', 'desktop']}>
            <div>
              <Button size="lg" label={details ? 'Hide details' : 'View details'}
                onPress={() => setDetails(!details)} />
              {details && <p>Review the project notes before the session.</p>}
            </div>
          </ResponsiveVisibility>}
          {editing && <label>Session notes<input type="text" onChange={() => setSaved(false)} /></label>}
        </ContentSection>
        <PageFooter note={saved ? 'Changes saved locally.' : 'Save changes to this preview.'}
          actions={<Button size="lg" label="Save changes" onPress={() => { setSaved(true); setEditing(false) }} />} />
      </PageLayout>
    </AppShell>
  </div>
}

const sessions = Array.from({ length: 10000 }, (_, index) => ({
  id: String(index + 1), label: 'Session ' + (index + 1), disabled: index === 2
}))

export function ListExamples() {
  const [selectedId, setSelectedId] = useState('1')
  return <div className="layout-demo list-demo">
    <Stack>
      <VirtualisedList label="All sessions" items={sessions} selectedId={selectedId} onSelect={setSelectedId} />
      <PanelGroup>
        <ResizablePanel id="list-sessions" label="Session panel">
          <VirtualisedList label="Panel sessions" items={sessions} selectedId={selectedId} onSelect={setSelectedId} />
        </ResizablePanel>
        <ResizablePanel id="list-details" label="Details">
          <div className="shell-details" role="status">Session {selectedId}</div>
        </ResizablePanel>
      </PanelGroup>
    </Stack>
  </div>
}

function SessionFeed({ label, failFirst, reorder }: { label: string; failFirst?: boolean; reorder?: boolean }) {
  const [count, setCount] = useState(12)
  const [selectedId, setSelectedId] = useState('1')
  const failed = useRef(false)
  const [order, setOrder] = useState(sessions.slice(0, 36))
  function onReorder(id: string, targetId: string) {
    setOrder(previous => {
      const from = previous.findIndex(item => item.id === id)
      const to = previous.findIndex(item => item.id === targetId)
      const next = previous.slice()
      const slots = next.map((item, index) => item.disabled ? -1 : index).filter(index => index >= 0)
      const enabled = slots.map(index => next[index])
      enabled.splice(slots.indexOf(to), 0, ...enabled.splice(slots.indexOf(from), 1))
      slots.forEach((index, i) => { next[index] = enabled[i] })
      return next
    })
  }
  async function loadMore(signal: AbortSignal) {
    await new Promise(resolve => setTimeout(resolve, 450))
    if (signal.aborted) return
    if (failFirst && !failed.current) {
      failed.current = true
      throw new Error('Simulated request failure')
    }
    setCount(value => Math.min(value + 12, 36))
  }
  return <InfiniteScroll itemName="sessions" label={label} hasMore={count < 36} onLoadMore={loadMore}>
    {reorder
      ? <DragDrop label={label} items={order.slice(0, count)} selectedId={selectedId} onSelect={setSelectedId} onReorder={onReorder} />
      : <VirtualisedList label={label} items={sessions.slice(0, count)} selectedId={selectedId} onSelect={setSelectedId} />}
  </InfiniteScroll>
}

export function InfiniteExamples() {
  return <div className="layout-demo list-demo">
    <Stack>
      <SessionFeed label="All sessions" />
      <PanelGroup>
        <ResizablePanel id="feed-sessions" label="Session panel">
          <SessionFeed label="Panel sessions" failFirst />
        </ResizablePanel>
        <ResizablePanel id="feed-details" label="Details">
          <div className="shell-details">Session details</div>
        </ResizablePanel>
      </PanelGroup>
    </Stack>
  </div>
}


export function DragExamples() {
  return <div className="layout-demo list-demo">
    <Stack>
      <p>Drag a session by its grip. Press Space to pick up, use the arrow keys to move, then press Enter to drop or Escape to cancel.</p>
      <SessionFeed label="Reorder sessions" reorder />
    </Stack>
  </div>
}
