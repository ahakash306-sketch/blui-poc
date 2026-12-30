# CheckboxGroup — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `checkbox-group` · **Kind:** composite · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Select multiple independent options.

## Use when
- Select multiple independent options.

## Avoid when
- Use another choice control when selection semantics differ.

## Implementation
Export: `CheckboxGroup`

Files:
- `src/Choices.tsx`
- `src/choices.css`
- `src/button.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/iconMotion.js`
- `src/iconMotion.css`
- `src/motion.css`

Setup:
- Load shared button.css, field-tokens.css and iconMotion.js; retain choices.css import. Use existing locked toolchain.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| @heroui/react | 3.2.9 | Underlying action primitive, focus and disabled/pending interaction |
| @heroui/styles | 3.2.9 | Base styling imported by button.css |
| react | 19.3.1 | Component runtime and typed React API |
| react-dom | 19.3.1 | React DOM consumer runtime |
| lucide-react | 1.96.0 | Typed icon and pending LoaderCircle |
| tailwindcss | 4.3.5 | CSS import used by the existing Vite/Tailwind setup |
| @fontsource-variable/figtree | 6.0.0 | Control font imported by button.css |
| @fontsource-variable/google-sans-flex | 6.0.1 | Shared typography import in button.css |

Component dependencies: checkbox
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **label** — Visible meaningful label.
- **control** — Choice mark or track; group contains individual options.
Optional:
- **description** — Supporting copy or group feedback.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Meaningful visible label. |
| `value` | `string[]` | Yes | Not set by wrapper | See type | Caller-controlled selection. |
| `onChange` | `(value: string[]) => void` | Yes | Not set by wrapper | See type | Update caller-owned selection. |
| `options` | `{ value: string; label: string; disabled?: boolean; description?: string }[]` | Yes | Not set by wrapper | See type | Stable unique option values and labels. |
| `horizontal` | `boolean` | No | Not set by wrapper | See type | Horizontal wrapping layout; otherwise vertical. |
| `helper` | `string` | No | Not set by wrapper | See type | Group guidance when no error. |
| `error` | `string` | No | Not set by wrapper | See type | Group error overrides helper. |

### Constraints
- **controlled-selection** (usage-rule): Keep selection state in caller.

### Events
- `onChange` — Selection changes. Caller updates controlled state.

## Variants
- **horizontal** — Horizontal wrapping layout.
- **vertical** — Vertical layout.

## States
- **unselected** — No selection / off.
- **selected** — Selected / on.
- **disabled** — Unavailable option or control.
- **focus-visible** — Keyboard focus outline.
- **hovered** — Pointer hover.
- **pressed** — Pointer press.
- **error** — Caller-supplied validation feedback.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| unselected | selected | Activate enabled choice | Emit change; caller updates selection. |
| selected | unselected | Activate again or choose another option | Caller updates selection. |

## Behavior
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Use stable unique option values; error takes precedence over helper.
- No group-wide disabled prop; disable individual options.
- CheckboxGroup composes Checkbox; adds/removes option values from array. Group error is announced via alert and described by aria-describedby.

## Responsive behavior
- CSS targets only; not fresh browser measurements.

| Width | minimum-row-height | mark |
| --- | --- | --- |
| 320px | 48px | 20x20px |
| 360px | 48px | 20x20px |
| 768px | 44px | 20x20px |
| 1280px | 44px | 20x20px |
| 1440px | 44px | 20x20px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-action-primary-hover` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-action-primary-pressed` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-border-disabled` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-choice-height` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-feedback-error-text` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-field-background` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-field-border` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-field-border-error` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-field-border-hover` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-field-helper` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-focus-ring` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-group-gap` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-icon-gap` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-section-gap` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-selection-control` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-selection-disabled` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-selection-mark` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-selection-thumb-off` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-selection-track-off` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-state-easing` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-text-disabled` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-text-primary` | Shared Choices CSS reference; not necessarily specific to this export. |
| `--blui-toggle-duration` | Shared Choices CSS reference; not necessarily specific to this export. |

## Accessibility
Named role=group with individual checkboxes

- Keep visible labels and keyboard access.
- Verify description association and error announcements in browser.

### Keyboard
- Space toggles enabled control; Tab navigates.

### Focus
- Preserve 2px focus-visible outline and 2px offset.

### Reduced motion
- Switch thumb transition disabled under reduced motion.

### Limitations
- No fresh browser or Axe results.

## Composition
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Use stable unique option values; error takes precedence over helper.
- No group-wide disabled prop; disable individual options.
- CheckboxGroup composes Checkbox; adds/removes option values from array. Group error is announced via alert and described by aria-describedby.

Alternatives:
- Choose Checkbox for independent selection, RadioGroup for exclusive selection, Switch for immediate settings.

## Agent rules
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Use stable unique option values; error takes precedence over helper.
- No group-wide disabled prop; disable individual options.
- CheckboxGroup composes Checkbox; adds/removes option values from array. Group error is announced via alert and described by aria-describedby.

Avoid:
- Do not invent props or forward arbitrary HeroUI props.

Fallback: Report unsupported requirements instead of inventing an API.

## Typed examples

### Controlled CheckboxGroup
Caller-owned state example.
Source: `agentic/components/checkbox-group/examples/Example.tsx`

```tsx
import { useState } from "react"
import { CheckboxGroup } from "../../../../src/Choices"
import "../../../../src/button.css"
import "../../../../src/field-tokens.css"
import "../../../../src/motion.css"
export function Example() {
  const [value, setValue] = useState<string[]>([])
  return <CheckboxGroup label="Preferences" value={value} onChange={setValue} options={[{value: "email", label: "Email"}, {value: "sms", label: "SMS"}]} />
}
```

## Verification
Status: review-required

- `choices.spec.ts` — mobile targets, both themes and reduced motion: Shared target geometry and accessibility
- `choices.spec.ts` — group errors clear after selection and switch sizes adapt: Group feedback and switch sizes

Evidence:
- Inspected uploaded branch source, CSS and existing test definitions.

Pending:
- Run typecheck and Playwright; review Figma.

## Release limitations
- Shared CSS contains demo-specific selectors; verify standalone composition.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/checkbox-group`
