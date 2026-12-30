import { useState } from 'react'
import { Select, type Option } from '../../../../src/Select'
import '../../../../src/button.css'
import '../../../../src/field-tokens.css'
import '../../../../src/motion.css'

const workspaces: Option[] = [
  { id: 'design', name: 'Design' },
  { id: 'engineering', name: 'Engineering' },
]
const countries: Option[] = [
  { id: 'IN', name: 'India', prefix: '+91' },
  { id: 'GB', name: 'United Kingdom', prefix: '+44' },
]
export function SelectExamples() {
  const [workspace, setWorkspace] = useState('')
  const [country, setCountry] = useState('')
  return <section aria-label="Workspace preferences">
    <Select label="Workspace" options={workspaces} value={workspace} onChange={setWorkspace} />
    <Select label="Country" options={countries} value={country} onChange={setCountry} searchable />
  </section>
}
