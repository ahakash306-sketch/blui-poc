# Alert Dialog — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `alert-dialog` · **Kind:** overlay · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Request explicit confirmation of a destructive action.

## Use when
- Request explicit confirmation of a destructive action.

## Avoid when
- Choose a different component when the interaction semantics do not match.

## Implementation
Export: `AlertDialog`

Files:
- `src/AlertDialog.tsx`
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
- **trigger** — Outline opening button.
- **heading** — Dialog title.
- **description** — Associated consequence text.
- **cancel** — Cancel action.
- **confirm** — Danger action.
- **icon** — Decorative icon.
Optional:
- **close** — Optional close button.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `trigger` | `string` | Yes | Not set by wrapper | See type | Opening button label. |
| `title` | `string` | Yes | Not set by wrapper | See type | Dialog heading. |
| `description` | `string` | Yes | Not set by wrapper | See type | Explain consequences. |
| `confirm` | `string` | Yes | Not set by wrapper | See type | Specific confirmation label. |
| `onConfirm` | `() => void` | Yes | Not set by wrapper | See type | Synchronous confirmation callback. |
| `alignment` | `'left' \| 'center'` | No | "left" | left, center (complete) | Header alignment. |
| `footer` | `'horizontal' \| 'vertical' \| 'actions'` | No | "horizontal" | horizontal, vertical, actions (complete) | Footer layout. |
| `icon` | `LucideIcon` | No | Not set by wrapper | See type | Optional icon override; defaults to Trash2. |
| `showClose` | `boolean` | No | true | True, False (complete) | Show close button. |

### Constraints
- **supported-api** (usage-rule): Use specific destructive confirmation text and describe consequences.

### Events
- `onConfirm` — Synchronous confirmation callback. Caller owns application effects.

## Variants
- **left** — left header.
- **center** — center header.
- **horizontal** — horizontal footer.
- **vertical** — vertical footer.
- **actions** — actions footer.

## States
- **closed** — Dialog hidden.
- **open** — Modal visible.
- **cancel-focused** — Cancel receives initial focus.
- **confirming** — Callback invoked before close.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| closed | open | Activate trigger | Open modal. |
| open | closed | Cancel or Escape | Close without confirmation. |
| open | confirming | Activate confirm | Invoke callback. |
| confirming | closed | Callback returns | Close modal. |

## Behavior
- Use specific destructive confirmation text and describe consequences.
- Cancel receives initial focus; backdrop click does not dismiss.
- Confirm invokes callback then closes; caller handles effects.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | width | padding | footer | button-min-height |
| --- | --- | --- | --- | --- |
| 360px | min(100%, 360px) | 16px | stacked | 44px |
| 768px | min(100%, 360px) | 24px | configured | 44px |
| 1280px | min(100%, 360px) | 24px | configured | 44px |
| 1440px | min(100%, 360px) | 32px | configured | 44px |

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
HeroUI Modal with alertdialog role and aria-describedby.

- Keep meaningful visible names and verify accessibility in both themes.

### Keyboard
- Escape closes; Tab navigation stays within modal (verify).
- Enter or Space activates focused action.

### Focus
- Cancel initially focused; verify return to trigger after closing.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Use specific destructive confirmation text and describe consequences.
- Cancel receives initial focus; backdrop click does not dismiss.
- Confirm invokes callback then closes; caller handles effects.

Alternatives:
- Use a different component for a different interaction intent.

## Agent rules
- Use specific destructive confirmation text and describe consequences.
- Cancel receives initial focus; backdrop click does not dismiss.
- Confirm invokes callback then closes; caller handles effects.

Avoid:
- No async pending or error handling; callback is not awaited.
- No controlled open prop or custom cancel label.
- Confirmation always uses danger Button.

Fallback: Report unsupported requirements rather than inventing props.

## Typed examples

### Alert Dialog example
Example using the existing export.
Source: `agentic/components/alert-dialog/examples/Example.tsx`

```tsx
import { AlertDialog } from "../../../../src/AlertDialog"
export function Example() { return <AlertDialog trigger="Delete draft" title="Delete this draft?" description="This cannot be undone." confirm="Delete draft" onConfirm={() => { /* caller action */ }} /> }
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
- No async pending or error handling; callback is not awaited.
- No controlled open prop or custom cancel label.
- Confirmation always uses danger Button.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/alert-dialog`
