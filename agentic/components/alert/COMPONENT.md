# Alert — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `alert` · **Kind:** feedback · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Communicate inline status or feedback.

## Use when
- Communicate inline status or feedback.

## Avoid when
- Choose a different component when the interaction semantics do not match.

## Implementation
Export: `Alert`

Files:
- `src/Alert.tsx`
- `src/feedback.css`
- `src/button.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/motion.css`
- `src/iconMotion.js`
- `src/iconMotion.css`
- `src/Button.tsx`

Setup:
- Load shared button.css, field-tokens.css and motion.css; preserve component CSS imports. Use locked dependencies.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| @heroui/react | 3.2.9 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| @heroui/styles | 3.2.9 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| react | 19.3.1 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| react-dom | 19.3.1 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| lucide-react | 1.96.0 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| tailwindcss | 4.3.5 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| @fontsource-variable/figtree | 6.0.0 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |
| @fontsource-variable/google-sans-flex | 6.0.1 | Shared React, HeroUI, icon or styling dependency in the existing toolchain. |

Component dependencies: button
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **indicator** — Decorative tone icon.
- **title** — Status title.
Optional:
- **description** — Detail.
- **action** — Action button.
- **dismiss** — Dismiss button.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `tone` | `Tone` | No | "default" | default, info, success, warning, error (complete) | Visual feedback tone. |
| `title` | `string` | Yes | Not set by wrapper | See type | Visible status title. |
| `description` | `string` | No | Not set by wrapper | See type | Supporting detail. |
| `action` | `{ label: string; onPress: () => void }` | No | Not set by wrapper | See type | Optional action. |
| `onDismiss` | `() => void` | No | Not set by wrapper | See type | Caller removes alert. |
| `urgent` | `boolean` | No | Not set by wrapper | See type | Use alert rather than status role. |

### Constraints
- **supported-api** (usage-rule): Use urgent only for immediate announcements; tone does not set urgency.

### Events
- `onDismiss` — Caller removes alert. Caller owns application effects.

## Variants
- **default** — default tone.
- **info** — info tone.
- **success** — success tone.
- **warning** — warning tone.
- **error** — error tone.

## States
- **visible** — Inline message.
- **action-available** — Action rendered.
- **dismissible** — Dismiss button rendered.
- **dismissed** — Caller removes component.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| dismissible | dismissed | Dismiss callback | Caller removes alert. |

## Behavior
- Use urgent only for immediate announcements; tone does not set urgency.
- Caller handles dismissal and action effects.
- Action uses outline for default, danger for error, primary otherwise.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | padding | radius | action-max-width |
| --- | --- | --- | --- |
| 360px | 12px 16px | 16px | 45% |
| 768px | 12px 16px | 16px | 45% |
| 1280px | 12px 16px | 12px | 45% |
| 1440px | 12px 16px | 12px | 45% |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-action-tertiary-text` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-card-radius` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-dialog-enter` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-dialog-exit` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-enter-easing` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-exit-easing` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-feedback-error-surface` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-feedback-success-text` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-feedback-warning-text` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-field-background` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-field-border-error` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-field-label` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-form-gap` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-icon-gap` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-modal-padding` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-modal-radius` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-modal-shadow` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-on-strong` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-success-strong` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-text-primary` | Reference in feedback.css (shared stylesheet where applicable). |
| `--blui-warning-strong` | Reference in feedback.css (shared stylesheet where applicable). |

## Accessibility
HeroUI Alert with explicit status or alert role.

- Keep meaningful visible names and verify accessibility in both themes.

### Keyboard
- Tab to actions; Enter or Space activates.

### Focus
- Preserve Button focus styling; caller manages focus after removal.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Use urgent only for immediate announcements; tone does not set urgency.
- Caller handles dismissal and action effects.
- Action uses outline for default, danger for error, primary otherwise.

Alternatives:
- Use a different component for a different interaction intent.

## Agent rules
- Use urgent only for immediate announcements; tone does not set urgency.
- Caller handles dismissal and action effects.
- Action uses outline for default, danger for error, primary otherwise.

Avoid:
- No internal dismissal state or timeout.
- No loading or disabled action prop.

Fallback: Report unsupported requirements rather than inventing props.

## Typed examples

### Alert example
Example using the existing export.
Source: `agentic/components/alert/examples/Example.tsx`

```tsx
import { Alert } from "../../../../src/Alert"
export function Example() { return <Alert tone="success" title="Changes saved" description="Your settings are up to date." /> }
```

## Verification
Status: review-required

- `components.spec.ts` — alert actions and dialog focus return: Existing test definition; not rerun.
- `components.spec.ts` — responsive components fit all four widths and both themes: Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- No internal dismissal state or timeout.
- No loading or disabled action prop.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/alert`
