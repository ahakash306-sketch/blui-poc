import { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Moon, Sun, Plus, Trash2 } from 'lucide-react'
import { Button } from './Button'
import { Fields } from './Fields'
import { Signup } from './Signup'
import { Accordions, Alerts, Avatars } from './Examples'
import { Container } from './Layout'
import { Layouts, GridExamples, SpacingExamples, ScrollExamples, PanelExamples, MediaExamples, ShellExamples, HeaderExamples, FooterExamples, VisibilityExamples, ListExamples, InfiniteExamples, DragExamples } from './Layouts'
import { Calendars } from './Calendars'
import { Choices } from './Choices'
import './playground.css'

const variants = ['primary', 'secondary', 'tertiary', 'outline', 'ghost', 'danger', 'danger-soft'] as const
const sizes = ['sm', 'md', 'lg'] as const

function Playground() {
  const [page, setPage] = useState(location.hash.slice(1))
  const fields = page === 'fields'
  const signup = page === 'signup'
  const choices = page === 'choices'
  const examples: Partial<Record<string, typeof Accordions>> = { accordion: Accordions, alerts: Alerts, avatars: Avatars, calendar: Calendars, layout: Layouts, grid: GridExamples, spacing: SpacingExamples, scroll: ScrollExamples, panels: PanelExamples, media: MediaExamples, shell: ShellExamples, headers: HeaderExamples, footer: FooterExamples, visibility: VisibilityExamples, list: ListExamples, infinite: InfiniteExamples, drag: DragExamples }
  const Example = examples[page]
  const title = page === 'drag' ? 'Drag & Drop' : page === 'infinite' ? 'Infinite Scroll' : page === 'list' ? 'Virtualised List' : page === 'visibility' ? 'Responsive Visibility' : page === 'footer' ? 'Page Footer and Content Section' : page === 'headers' ? 'Page Header and Section Header' : page === 'shell' ? 'App Shell and Page Layout' : page === 'media' ? 'Aspect Ratio and Sticky Container' : page === 'panels' ? 'Panel Group' : page === 'scroll' ? 'Scroll Area' : Example ? page[0].toUpperCase() + page.slice(1) :
    signup ? 'Sign up' : choices ? 'Choice controls' : fields ? 'Text fields' : 'Buttons'
  const [dark, setDark] = useState(matchMedia('(prefers-color-scheme: dark)').matches)
  const [content, setContent] = useState('Text')
  const [state, setState] = useState('Ready')
  const [feedback, setFeedback] = useState('')

  return (
    <main className={dark ? 'dark' : 'light'} data-theme={dark ? 'dark' : 'light'}>
      <Container className={page === 'shell' || page === 'headers' || page === 'footer' || page === 'visibility' ? 'shell-playground' : undefined}>
        <div className={page === 'layout' || page === 'grid' || page === 'spacing' || page === 'scroll' || page === 'panels' || page === 'media' || page === 'shell' || page === 'headers' || page === 'footer' || page === 'visibility' || page === 'list' || page === 'drag' ? 'Drag & Drop' : page === 'infinite' || page === 'drag' ? undefined : 'sheet'}>
          <header>
            <h1>blui. <span>{title}</span></h1>
            <Button variant="outline" icon={dark ? Sun : Moon} label={dark ? 'Light mode' : 'Dark mode'}
              onPress={() => setDark(!dark)} />
          </header>
          <nav className="mt-6 flex flex-wrap gap-4" aria-label="Components">
            <Button label="Buttons" variant={fields || choices || signup || Example ? 'ghost' : 'secondary'} onPress={() => setPage('')} />
            <Button label="Text fields" variant={fields ? 'secondary' : 'ghost'} onPress={() => setPage('fields')} />
            <Button label="Choices" variant={choices ? 'secondary' : 'ghost'} onPress={() => setPage('choices')} />
            <Button label="Sign up" variant={signup ? 'secondary' : 'ghost'} onPress={() => setPage('signup')} />
            {Object.keys(examples).map(key => <Button key={key} label={key === 'drag' ? 'Drag & Drop' : key === 'infinite' ? 'Infinite Scroll' : key === 'list' ? 'Virtualised List' : key === 'visibility' ? 'Responsive Visibility' : key === 'footer' ? 'Page Footer and Content Section' : key === 'headers' ? 'Page Header and Section Header' : key === 'shell' ? 'App Shell and Page Layout' : key === 'media' ? 'Aspect Ratio and Sticky Container' : key === 'panels' ? 'Panel Group' : key === 'scroll' ? 'Scroll Area' : key[0].toUpperCase() + key.slice(1)}
              variant={page === key ? 'secondary' : 'ghost'} onPress={() => setPage(key)} />)}
          </nav>
          {Example ? <Example /> : signup ? <Signup /> : choices ? <Choices /> : fields ? <Fields /> : <>
          <div className="controls">
            <label>Content
              <select value={content} onChange={event => setContent(event.target.value)}>
                <option>Text</option><option>Icon + text</option><option>Icon only</option>
              </select>
            </label>
            <label>State
              <select value={state} onChange={event => setState(event.target.value)}>
                <option>Ready</option><option>Disabled</option><option>Loading</option>
              </select>
            </label>
          </div>
          <p role="status">{state === 'Ready' ? feedback || 'Press a button or use Tab, Enter and Space.' : state}</p>
          <div className="grid-row headings"><span>Variant</span>{sizes.map(size => <span key={size}>{size}</span>)}</div>
          {variants.map(variant => {
            const danger = variant.startsWith('danger')
            const label = danger ? 'Delete' : 'Add'
            const icon = danger ? Trash2 : Plus
            return (
              <div className="grid-row" key={variant}>
                <span>{variant}</span>
                {sizes.map(size => (
                  <Button key={size} variant={variant} size={size}
                    label={state === 'Loading' ? (danger ? 'Deleting…' : 'Adding…') : label}
                    {...(content === 'Icon only'
                      ? { icon, iconOnly: true as const }
                      : { icon: content === 'Text' ? undefined : icon })}
                    isDisabled={state === 'Disabled'} isPending={state === 'Loading'}
                    onPress={() => setFeedback(`${label} · ${variant} · ${size}`)} />
                ))}
              </div>
            )
          })}
          </>}
        </div>
      </Container>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(<Playground />)
