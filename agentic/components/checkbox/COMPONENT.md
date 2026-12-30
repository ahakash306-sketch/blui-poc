# Checkbox — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `checkbox` · **Kind:** control · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Toggle an independent choice or represent partial selection.

## Use when
- Toggle an independent choice or represent partial selection.

## Avoid when
- Use another choice control when selection semantics differ.

## Implementation
Export: `Checkbox`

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

Component dependencies: None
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
| `checked` | `boolean` | Yes | Not set by wrapper | See type | Caller-controlled selection. |
| `onChange` | `(checked: boolean) => void` | Yes | Not set by wrapper | See type | Update caller-owned selection. |
| `disabled` | `boolean` | No | Not set by wrapper | See type | Disable interaction. |
| `description` | `string` | No | Not set by wrapper | See type | Optional visible supporting text. |
| `error` | `string` | No | Not set by wrapper | See type | Invalid state and FieldError text. |
| `mixed` | `boolean` | No | Not set by wrapper | See type | Indeterminate presentation; caller derives from child selection. |

### Constraints
- **controlled-selection** (usage-rule): Keep selection state in caller.

### Events
- `onChange` — Selection changes. Caller updates controlled state.

## Variants
- None documented.

## States
- **unselected** — No selection / off.
- **selected** — Selected / on.
- **disabled** — Unavailable option or control.
- **focus-visible** — Keyboard focus outline.
- **hovered** — Pointer hover.
- **pressed** — Pointer press.
- **mixed** — Indeterminate mark takes precedence over check.
- **error** — Caller-supplied validation feedback.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| unselected | selected | Activate enabled choice | Emit change; caller updates selection. |
| selected | unselected | Activate again or choose another option | Caller updates selection. |

## Behavior
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Derive mixed from partial child selection; parent toggling logic belongs to caller.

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
HeroUI Checkbox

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
- Derive mixed from partial child selection; parent toggling logic belongs to caller.

Alternatives:
- Choose Checkbox for independent selection, RadioGroup for exclusive selection, Switch for immediate settings.

## Agent rules
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Derive mixed from partial child selection; parent toggling logic belongs to caller.

Avoid:
- Do not invent props or forward arbitrary HeroUI props.

Fallback: Report unsupported requirements instead of inventing an API.

## Typed examples

### Controlled Checkbox
Caller-owned state example.
Source: `agentic/components/checkbox/examples/Example.tsx`

```tsx
import { useState } from "react"
import { Checkbox } from "../../../../src/Choices"
import "../../../../src/button.css"
import "../../../../src/field-tokens.css"
import "../../../../src/motion.css"
export function Example() {
  const [value, setValue] = useState<boolean>(false)
  return <Checkbox label="Preferences" checked={value} onChange={setValue} />
}
```

## Verification
Status: review-required

- `choices.spec.ts` — parent checkbox reflects partial selection and toggles both topics: Mixed and parent toggle
- `choices.spec.ts` — mobile targets, both themes and reduced motion: Shared target geometry and accessibility

Evidence:
- Inspected uploaded branch source, CSS and existing test definitions.

Pending:
- Run typecheck and Playwright; review Figma.

## Release limitations
- Shared CSS contains demo-specific selectors; verify standalone composition.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/checkbox`
