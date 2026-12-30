# Text Field — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `input` · **Kind:** control · **Contract version:** 0.1.0
**Status:** needs-reconciliation · **Publication eligible:** No

Collect an editable string with BLUI field-specific label behavior and optional contextual feedback.

## Use when
- Collect short text, email, password, search, telephone, URL or digit-only quantity.
- Use rows for multi-line text. Use a country prefix when collecting a national phone number.

## Avoid when
- Use Select for a predefined single choice, not arbitrary text input.
- Do not use number for money, decimal or signed input; the current filter accepts only ASCII digits.
- Do not use as a full validation, secure password-storage or phone-verification solution.

## Implementation
Export: `TextField`

Files:
- `src/TextField.tsx`
- `src/text-field.css`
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
| libphonenumber-js | 1.13.19 | Country codes and calling-code metadata |

Component dependencies: select
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **control** — HeroUI TextField container plus field-control shell.
- **label** — Real associated Label; visual treatment changes without losing semantic name.
- **entry** — HeroUI Input or TextArea; controlled value.
Optional:
- **leading-icon** — Decorative Lucide icon.
- **country-prefix** — Compact Select embedded in tel with country.
- **trailing-action** — Password show/hide or clear search.
- **feedback** — One feedback message with icon and semantic association.
- **checklist** — Caller-provided rule result list and count.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Meaningful field identity. The semantic label is retained even when visually hidden. |
| `type` | `'text' \| 'email' \| 'password' \| 'search' \| 'tel' \| 'url' \| 'number'` | No | "text" | text, email, password, search, tel, url, number (complete) | Native input intent except number uses a text input with numeric inputMode/pattern; rows renders a textarea. |
| `value` | `string` | Yes | Not set by wrapper | See type | Caller-controlled string. Empty string means no value. |
| `onChange` | `(value: string) => void` | Yes | Not set by wrapper | See type | Receives accepted value edits; caller must update value. |
| `onBlur` | `() => void` | No | Not set by wrapper | See type | Optional field blur callback; app may use it for touched/validation state. |
| `icon` | `LucideIcon` | No | Not set by wrapper | See type | Optional decorative leading icon. |
| `feedback` | `{ kind: 'helper' \| 'error' \| 'warning' \| 'success' \| 'loading'; message: string }` | No | Not set by wrapper | See type | Caller supplies explicit feedback text and kind. Error sets isInvalid and renders FieldError; other kinds render Description/status. Loading does not block editing. |
| `rules` | `{ label: string; passes: (value: string) => boolean }[]` | No | [] | See type | Optional caller-provided checklist of synchronous predicates; each receives the current string. |
| `disabled` | `boolean` | No | Not set by wrapper | See type | Disables the field and nested actions. |
| `readOnly` | `boolean` | No | Not set by wrapper | See type | Prevents editing, but may permit focusing or revealing password; clear search and country editing are unavailable. |
| `autoComplete` | `string` | No | Not set by wrapper | See type | Forwarded autocomplete hint. |
| `name` | `string` | No | Not set by wrapper | See type | Forwarded form field name. |
| `rows` | `number` | No | Not set by wrapper | See type | Truthy rows renders TextArea instead of single-line Input. Use positive integers and text intent. |
| `country` | `CountryCode` | No | Not set by wrapper | See type | Country selection for tel only; prefix comes from libphonenumber-js. |
| `onCountryChange` | `(country: CountryCode) => void` | No | Not set by wrapper | See type | Callback from compact country selector; without it the prefix selector is disabled. |

### Constraints
- **controlled-string** (usage-rule): Always supply value as string and onChange; update state synchronously for normal typing.
- **whole-digits-only** (runtime): Number rejects any nonempty mixed/non-digit input as a whole, including decimal paste.
- **country-is-tel-only** (usage-rule): Use country and onCountryChange with type=tel; without callback compact chooser is disabled.
- **textarea-is-text** (usage-rule): Use rows as a positive integer with plain text; no password, number or search actions in multiline compositions.
- **real-label** (usage-rule): Never use an empty label or replace the accessible identity with feedback.

### Events
- `onChange` — Called for accepted edits, including clear-search. Caller owns value and business state.
- `onBlur` — Forwarded to HeroField. Caller owns touched/validation.
- `onCountryChange` — Called on choosing a country. Caller owns country state; local phone string is preserved.

## Variants
- **text** — General string.
- **email** — Email entry; app supplies validation feedback.
- **password** — Masked entry, show/hide action and optional checklist.
- **search** — Search input with clear action when filled.
- **tel** — Phone input with optional country-code prefix.
- **url** — URL intent; app owns format validation.
- **number** — Digit-only quantity; text input with numeric keyboard hint.

## States
- **empty-idle** — Full-size inline label; no value.
- **empty-focused** — Small top-left label when intentionally focused; no value.
- **editing-filled** — Value is displayed; visual label hidden after accepted nonempty edit.
- **filled-idle** — Filled/blurred or initial populated value; visual label hidden.
- **filled-refocused** — Small top-left label and existing value on intentional refocus/click until edit or blur.
- **readonly** — Read-only field; existing value and resting-label rule, no edit.
- **disabled** — Unavailable; no intentional label activation.
- **feedback-error** — Invalid styling and error association; independent of label.
- **feedback-helper** — Contextual help below field.
- **feedback-warning** — Warning status below field.
- **feedback-success** — Success status below field.
- **feedback-loading** — Loading status below field; not a disabled state.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| empty-idle | empty-focused | Focus or deliberate click | Expose small muted label. |
| empty-focused | editing-filled | Accepted nonempty typing or paste | Hide visual label and render value. |
| editing-filled | filled-idle | Blur | Retain value and hidden label. |
| filled-idle | filled-refocused | Focus or deliberate click/tap | Reveal small label above value. |
| editing-filled | filled-refocused | Intentional click while already focused | Reveal the label again. |
| filled-refocused | editing-filled | Accepted nonempty edit | Hide label again. |
| editing-filled | empty-focused | Clear while focused | Restore small label. |
| empty-focused | empty-idle | Blur | Restore inline label. |
| filled-refocused | filled-idle | Blur | Hide visual label. |

## Behavior
- Label presentation is not the semantic name. Use real associated Label with visual opacity zero and pointer-events none when hidden. Never use aria-hidden on the TextField label.
- TextArea is selected through rows; it is not a distinct React export. Country prefix uses Select compact searchable, retains national digits on changed prefix.
- Phone filters characters, strips pasted matching prefix and limits combined digits to 15; not a validity or verification guarantee. Number rejects mixed edits as a unit.
- Password reveal and clear-search buttons are explicit button actions with accessible names. Caller-provided rules display checklist and count.
- For externally supplied values/autofill the intended resting presentation is value only; explicitly verify live controlled updates while focused. Feedback is caller-controlled; no implicit validation beyond input filtering and native intent.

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
| `--blui-control-radius` | Control radius — existing shared CSS reference. |
| `--blui-feedback-error-text` | Feedback error text — existing shared CSS reference. |
| `--blui-feedback-success-text` | Feedback success text — existing shared CSS reference. |
| `--blui-feedback-warning-text` | Feedback warning text — existing shared CSS reference. |
| `--blui-field-background` | Field background — existing shared CSS reference. |
| `--blui-field-background-disabled` | Field background disabled — existing shared CSS reference. |
| `--blui-field-background-hover` | Field background hover — existing shared CSS reference. |
| `--blui-field-background-readonly` | Field background readonly — existing shared CSS reference. |
| `--blui-field-border` | Field border — existing shared CSS reference. |
| `--blui-field-border-disabled` | Field border disabled — existing shared CSS reference. |
| `--blui-field-border-error` | Field border error — existing shared CSS reference. |
| `--blui-field-border-focus` | Field border focus — existing shared CSS reference. |
| `--blui-field-border-hover` | Field border hover — existing shared CSS reference. |
| `--blui-field-helper` | Field helper — existing shared CSS reference. |
| `--blui-field-label` | Field label — existing shared CSS reference. |
| `--blui-field-text` | Field text — existing shared CSS reference. |
| `--blui-field-text-disabled` | Field text disabled — existing shared CSS reference. |
| `--blui-focus-ring` | Focus ring — existing shared CSS reference. |
| `--blui-form-gap` | Form gap — existing shared CSS reference. |
| `--blui-icon-gap` | Icon gap — existing shared CSS reference. |
| `--blui-section-gap` | Section gap — existing shared CSS reference. |
| `--blui-state-easing` | State easing — existing shared CSS reference. |
| `--blui-toggle-duration` | Toggle duration — existing shared CSS reference. |

## Accessibility
HeroUI TextField with Label associated to Input or TextArea; error via FieldError and helper/status via Description.

- Always retain meaningful real label and feedback associations.
- If identity is required while filled in a dense form, provide persistent nearby visible context; hidden visual label is not a WCAG certification.
- Show focus indication and feedback in both themes; test keyboard, touch, zoom and screen reader.

### Keyboard
- Tab into field, edit, Tab away; deliberate keyboard refocus reveals label.
- Password/clear actions are keyboard-operable; compact country chooser follows Select.

### Focus
- Preserve field-control focus-within outline; clear search restores input focus.
- Ensure no text/label overlap or layout shift when refocusing.

### Reduced motion
- Use existing toggle-duration/state-easing; disable label transitions when reduced motion requested.

### Limitations
- Fresh runtime label behavior, actual geometry, external value/autofill behavior and WCAG review are pending.

## Composition
- Use shared Select for telephone prefix; include select dependency files.
- Use a layout container that permits min-width: 0; optional icon and country prefix reduce value space.
- Use explicit app validation and submit handling; use supplied feedback below the field.

Alternatives:
- Select: a fixed single choice.
- Native semantic input if supported BLUI types cannot meet the requirement; report the gap.

## Agent rules
- Prefer this wrapper for supported string field types; use exact documented props.
- Use approved label lifecycle, not generic HeroUI floating label.
- Use feedback kind plus meaningful message; do not invent validation.

Avoid:
- Unsupported props placeholder, size, variant, isDisabled, isInvalid, required, defaultValue, onValueChange, children.
- Rows combined with password/search/number/tel behavior; unsupported decimals or signed numbers.
- Visually hidden label replaced by aria-hidden or display:none.

Fallback: If a required input or accessibility pattern cannot be served, choose an appropriate semantic control, report the gap, and seek review before altering BLUI behavior.

## Typed examples

### Controlled Text Field usage
Uses the documented public props and caller-owned React state; imports the shared foundation CSS.
Source: `agentic/components/input/examples/TextFieldExamples.tsx`

```tsx
import { useState } from 'react'
import { Mail, Search } from 'lucide-react'
import type { CountryCode } from 'libphonenumber-js'
import { TextField } from '../../../../src/TextField'
import '../../../../src/button.css'
import '../../../../src/field-tokens.css'
import '../../../../src/motion.css'

export function TextFieldExamples() {
  const [email, setEmail] = useState('')
  const [search, setSearch] = useState('')
  const [phone, setPhone] = useState('')
  const [country, setCountry] = useState<CountryCode>('IN')
  const [message, setMessage] = useState('')
  const [quantity, setQuantity] = useState('')
  const [touched, setTouched] = useState(false)
  const invalid = touched && email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  return <section aria-label="Contact details">
    <TextField label="Email address" type="email" icon={Mail}
      value={email} onChange={setEmail} onBlur={() => setTouched(true)}
      name="email" autoComplete="email"
      feedback={invalid ? { kind: 'error', message: 'Enter a valid email address.' }
        : { kind: 'helper', message: 'Use your work email.' }} />
    <TextField label="Search contacts" type="search" icon={Search}
      value={search} onChange={setSearch} />
    <TextField label="Phone number" type="tel" country={country}
      onCountryChange={setCountry} value={phone} onChange={setPhone}
      autoComplete="tel-national" />
    <TextField label="Quantity" type="number" value={quantity} onChange={setQuantity}
      feedback={{ kind: 'helper', message: 'Whole digits only.' }} />
    <TextField label="Message" rows={4} value={message} onChange={setMessage} />
  </section>
}
```

## Verification
Status: review-required

- `text-field.spec.ts` — quantity rejects non-digits and preserves the previous value on invalid paste: Filtering and paste preservation.
- `text-field.spec.ts` — phone accepts international formatting and website validates on blur: Country selection, formatting, callback and external validation.
- `text-field.spec.ts` — multiline message retains line breaks and hides the label until refocused: Textarea and reconciled label lifecycle.
- `text-field.spec.ts` — floating label, validation and field feedback: Approved focus/edit/blur/refocus behavior, name and error association.
- `text-field.spec.ts` — password checklist and accessible actions: Password rules and visibility, clear search focus.
- `text-field.spec.ts` — responsive field geometry and accessibility in both themes: Reference geometry, no overflow, Axe checks.

Evidence:
- Remote source had prior always-floating filled-state label; field-only patch reproduced from earlier approved handoff on byte-matched files.
- Existing test names and modified assertions checked statically; runtime assertions not executed.

Pending:
- Review and compile typed fixture with locked packages.
- Execute renewed browser tests for keyboard, touch, prefill/autofill, long content, disabled/read-only, themes and reduced motion; verify Figma mapping.
- Check controlled external value while focused, feedback/focus contrast and label-value geometry.

## Release limitations
- Current remote source and website bundles still need reconciliation; this CRD describes the staged reconciled candidate, not the deployed behavior.
- No dedicated required, pattern, min/max, placeholder, size or variant prop. Number is a string-only integer-digit entry; no built-in business validation.
- Rules are synchronous; no password-security guarantee. Verify autofill and read-only/password interactions.
- Motion v2 is generated from the Figma semantic recipes.

Publication blockers:
- Field-only reconciliation reproduced locally from the approved handoff; merge into canonical React checkout and verify branch/CI.
- Review Motion v2 parity and the separate website downloads before publication.
- Run the new typed fixtures, browser acceptance tests and Figma mapping review.

Public usage guide route: `/#component/input`
