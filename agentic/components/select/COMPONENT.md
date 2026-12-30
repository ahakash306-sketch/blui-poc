# Select — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `select` · **Kind:** control · **Contract version:** 0.1.0
**Status:** needs-reconciliation · **Publication eligible:** No

Choose one option from a defined local list with a value-bearing field trigger.

## Use when
- Choose one predefined value, including a country or country calling code.
- Use searchable for country/name/code filtering; compact for phone prefix only.

## Avoid when
- Use Text Field when entering arbitrary values.
- Use action menu for commands; it is not a value-bearing Select.
- No support for multi-selection, virtualized remote queries, clear button or configurable search copy.

## Implementation
Export: `Select`

Files:
- `src/Select.tsx`
- `src/select.css`
- `src/button.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/iconMotion.js`
- `src/iconMotion.css`
- `src/motion.css`

Setup:
- Use the existing locked Vite/React/TypeScript setup. Load button.css for shared foundations, field-tokens.css for field colors, and iconMotion.js for shared motion CSS; keep component CSS imports intact.
- Apply existing light/dark root convention. Keep source bundle dependency closure complete; no direct repository access required in the eventual public release.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| @heroui/react | 3.2.9 | Underlying accessible interaction primitives |
| @heroui/styles | 3.2.9 | Shared base styling via button.css |
| react | 19.3.1 | Component runtime and typed React API |
| react-dom | 19.3.1 | React DOM consumer runtime |
| lucide-react | 1.96.0 | Field and action icon components |
| tailwindcss | 4.3.5 | CSS import used by the existing Vite/Tailwind setup |
| @fontsource-variable/figtree | 6.0.0 | Control font imported by button.css |
| @fontsource-variable/google-sans-flex | 6.0.1 | Shared typography import in button.css |

Component dependencies: None
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **trigger** — HeroUI Button; accessible name includes label and selected option.
- **visual-label** — Inline when empty, small when open, hidden when closed and selected; compact omits it.
- **chevron** — Decorative down chevron.
- **dialog** — Popover.Content and named Popover.Dialog.
- **listbox** — Single-selection ListBox with named options.
Optional:
- **selected-text** — Selected name and optional prefix; compact prefix only.
- **search** — Autofocused search input and decorative icon.
- **selected-check** — Check icon for chosen option.
- **empty-status** — No countries found when no results.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Meaningful field name; trigger adds selected option name/prefix when present. |
| `options` | `Option[]` | Yes | Not set by wrapper | See type | Array of { id: string; name: string; prefix?: string }. IDs must be stable and unique. |
| `value` | `string` | Yes | Not set by wrapper | See type | Caller-controlled selected option id; empty string means no selection. |
| `onChange` | `(id: string) => void` | Yes | Not set by wrapper | See type | Receive selected id and update caller state. |
| `searchable` | `boolean` | No | Not set by wrapper | See type | Adds search input filtering names and calling code prefixes; existing copy is country-specific. |
| `compact` | `boolean` | No | Not set by wrapper | See type | Renders prefix-only country selector; requires choices with appropriate prefix as a usage rule. |
| `disabled` | `boolean` | No | Not set by wrapper | See type | Disables trigger. |

### Constraints
- **stable-option-ids** (usage-rule): Use unique stable nonempty option IDs and supply a matching value or empty string.
- **compact-country-prefix** (usage-rule): Use compact only with country code options containing meaningful prefix strings.
- **search-copy-country-specific** (usage-rule): Search input is named Search countries, placeholder Search by name or code, empty message No countries found. Do not present generic search as fully production-ready without copy review.
- **meaningful-label** (usage-rule): Provide a meaningful label even in compact mode.

### Events
- `onChange` — Called on choosing one option; then popover closes. Caller owns selected ID. No network request or external data source.

## Variants
- **standard** — Full-width field trigger with label and selected value presentation.
- **nonsearchable** — List-only selection; useful for ordinary fixed choices.
- **searchable** — Country filter input enabled.
- **compact** — Prefix-only phone presentation.

## States
- **empty-closed** — Inline field label; no current selection.
- **empty-focused** — Keyboard focus shows small label on empty trigger.
- **selected-closed** — Selected value only; visual label hidden.
- **open-empty** — Open dialog and small label, no selected value.
- **open-selected** — Open dialog and small label above selected value.
- **filtered** — Search filters local name/prefix options.
- **no-results** — Empty-state status in listbox.
- **disabled** — Unavailable trigger.
- **compact** — Prefix-only trigger; accessible name still describes field and country.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| empty-closed | empty-focused | Keyboard focus | Show small label. |
| empty-focused | open-empty | Enter or Space | Open dialog, focus search or list. |
| empty-closed | open-empty | Click/tap | Open dialog and reveal small label. |
| selected-closed | open-selected | Activate again | Reveal small label and selected value. |
| open-empty | filtered | Search query | Filter by name or calling prefix. |
| filtered | no-results | No match | Render localized-in-future country-specific empty status. |
| no-results | filtered | Change query to matching text | Restore matching options. |
| open-empty | selected-closed | Select option | Call onChange and close; selected value only. |
| open-selected | selected-closed | Choose or dismiss | Close; label disappears, preserve or update selected value. |
| filtered | selected-closed | Choose option | Update caller state and close. |
| open-empty | empty-closed | Dismiss without selection | Return to closed empty presentation; keyboard focus can show small label. |

## Behavior
- Find selected option by id; an unmatched id behaves visually as empty. Label is aria-hidden only for the decorative visual span because trigger keeps explicit aria-label.
- Selected closed trigger displays value only; reopen reveals label, selection or dismissal hides label again. For noncompact empty keyboard focus small label appears.
- Search trims/lowercases query and matches names or prefix start, with optional plus; query resets on Popover open-change. ArrowDown in search focuses first option; Enter selects sole filtered result.
- No dedicated error, required, placeholder, size, loading, multi, remote search or clear-selection prop. Current search strings are country-specific.

## Responsive behavior
- CSS reference targets, not fresh measurements. Preserve reflow at narrow widths and long visible text; verify at browser zoom and both themes.

| Width | minimum-control-height | radius |
| --- | --- | --- |
| 320px | 56px at 16px root | 12px |
| 360px | 56px at 16px root | 12px |
| 768px | 56px at 16px root | 10px |
| 1280px | 56px at 16px root | 8px |
| 1440px | 56px at 16px root | 8px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-action-secondary-default` | Action secondary default — existing shared CSS reference. |
| `--blui-action-secondary-text` | Action secondary text — existing shared CSS reference. |
| `--blui-control-radius` | Control radius — existing shared CSS reference. |
| `--blui-enter-easing` | Enter easing — existing shared CSS reference. |
| `--blui-exit-easing` | Exit easing — existing shared CSS reference. |
| `--blui-field-background` | Field background — existing shared CSS reference. |
| `--blui-field-background-hover` | Field background hover — existing shared CSS reference. |
| `--blui-field-border` | Field border — existing shared CSS reference. |
| `--blui-field-border-focus` | Field border focus — existing shared CSS reference. |
| `--blui-field-label` | Field label — existing shared CSS reference. |
| `--blui-field-text` | Field text — existing shared CSS reference. |
| `--blui-floating-ambient` | Floating ambient — existing shared CSS reference. |
| `--blui-floating-key` | Floating key — existing shared CSS reference. |
| `--blui-icon-gap` | Icon gap — existing shared CSS reference. |
| `--blui-popover-duration` | Popover duration — existing shared CSS reference. |
| `--blui-popover-exit-duration` | Popover exit duration — existing shared CSS reference. |

## Accessibility
Named button trigger, named popover dialog and single-selection ListBox via HeroUI; not a native select or combobox.

- Preserve accessible name including field identity and selected option.
- Keep option names unique enough to distinguish; check keyboard focus return and no-results announcement.
- Provide persistent visible field context in dense forms where selected-only state may be ambiguous.

### Keyboard
- Activate with Enter/Space; search ArrowDown focuses first option; Enter chooses sole result.
- ListBox owns option navigation and selection; Escape should close and restore focus.

### Focus
- Focus-visible outline; selected-closed trigger stays selected-value-only even with focus restored.
- Compact focus/disabled treatment relies partly on HeroUI; check contrast and geometry.

### Reduced motion
- Existing popover duration/easing tokens and reduced-motion override; verify no interaction loss.

### Limitations
- Fresh browser and accessibility results pending; no guarantee of full WCAG compliance.

## Composition
- Use standard Select with options and controlled value; compact inside TextField type=tel.
- Explicitly include field-tokens.css in standalone installs; existing Select website bundle inventory omits it.
- Handle form validation and submission outside wrapper; label and value must remain interpretable.

Alternatives:
- TextField: arbitrary text input.
- Native select when native form behavior is essential; report design-system gap.

## Agent rules
- Use for fixed single-selection only.
- Use compact only for a calling-code picker; preserve prefix-only visual and semantic field name.
- Respect selected-closed visual label rule; prefer nonsearchable for generic options until search strings can be configured.

Avoid:
- Unsupported props items, selectedKeys, onSelectionChange, placeholder, isDisabled, isInvalid, errorMessage, multiple, children.
- Compact generic choices without prefix.
- Using searchable with generic production options while accepting misleading country-only search copy.

Fallback: Use a semantic native selector or report need for an approved new variant; do not invent Select props.

## Typed examples

### Controlled Select usage
Uses the documented public props and caller-owned React state; imports the shared foundation CSS.
Source: `agentic/components/select/examples/SelectExamples.tsx`

```tsx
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
```

## Verification
Status: review-required

- `text-field.spec.ts` — phone accepts international formatting and website validates on blur: Compact prefix search and focus return.
- `text-field.spec.ts` — country picker handles empty results, dismissal and dark mode on mobile: Search, no results, Escape, mobile and dark theme.
- `text-field.spec.ts` — selected dropdown hides its visual label until opened again: Approved selected/open/closed label lifecycle and retained accessible name.

Evidence:
- Remote selected value always raised the label; recovered approved open/closed candidate using prior handoff.
- Test names and candidate CSS/source references checked statically.

Pending:
- Compile typed example; run browser tests including repeated selection, same-option choice, keyboard and touch open/dismiss; verify focus return and narrow layouts.
- Validate standalone CSS with field tokens and update public download inventory before publication; verify Figma master mapping.

## Release limitations
- Staged reconciled candidate is not deployed. Motion v2 is included in the review branch.
- Search copy and no-result message are hardcoded for countries. No remote search, generic filter labels, multiple values, required/error prop or form-native submit mechanism.
- Compact trigger renders prefix only and is not a generic icon-only control.

Publication blockers:
- Field-only reconciliation reproduced locally from the approved handoff; merge into canonical React checkout and verify branch/CI.
- Review Motion v2 parity and the separate website downloads before publication.
- Run the new typed fixtures, browser acceptance tests and Figma mapping review.

Public usage guide route: `/#component/select`
