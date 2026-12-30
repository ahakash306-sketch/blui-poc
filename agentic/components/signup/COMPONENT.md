# Signup — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `signup` · **Kind:** pattern · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Demonstrate a composed sign-up form with validation and recovery.

## Use when
- Demonstrate a composed sign-up form with validation and recovery.

## Avoid when
- Demo only: no authentication, persistence, network request or account creation.
- No production submission callback or configurable validation API.

## Implementation
Export: `Signup`

Files:
- `src/Signup.tsx`
- `src/passwordRules.ts`
- `src/layout.css`
- `src/playground.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/motion.css`
- `src/button.css`

Setup:
- Preserve existing shared CSS and locked toolchain; resolve component dependencies before use.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| react | 19.3.1 | Existing locked runtime or styling dependency. |
| react-dom | 19.3.1 | Existing locked runtime or styling dependency. |
| libphonenumber-js | 1.13.19 | Existing locked runtime or styling dependency. |
| tailwindcss | 4.3.5 | Existing locked runtime or styling dependency. |

Component dependencies: stack, button, checkbox, radio-group, switch, input, select
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **form** — Form and fieldset
- **fields** — Identity, password, contact, preferences, consent
- **status** — Pending, error and success feedback
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `section` | `'identity' \| 'password' \| 'contact' \| 'preferences' \| 'consent'` | No | Not set by wrapper | identity, password, contact, preferences, consent (complete) | Optional isolated demo section. |

### Constraints
- **supported-api** (usage-rule): Full form validates name, email, password, conditional phone and terms; focus first invalid control.

### Events
- None documented.

## Variants
- **section-identity** — Optional isolated demo section.
- **section-password** — Optional isolated demo section.
- **section-contact** — Optional isolated demo section.
- **section-preferences** — Optional isolated demo section.
- **section-consent** — Optional isolated demo section.

## States
- **idle** — Editable form
- **pending** — Simulated request
- **failed** — Simulated failure, values retained
- **done** — Demo success, password cleared

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| idle | pending | Valid submit | Start simulated timer. |
| pending | failed | Simulated failure | Retain values. |
| pending | done | Simulated success | Clear password. |
| failed | pending | Retry | Start simulated timer. |
| done | idle | Start again | Reset form. |

## Behavior
- Full form validates name, email, password, conditional phone and terms; focus first invalid control.
- Password requires eight characters, one number and one punctuation or symbol.
- Simulated 900ms submission; retry retains entries, success clears password.
- Section-only preview prevents submission.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | max-width | form-gap |
| --- | --- | --- |
| 360px | 440px | 16px |
| 768px | 440px | 20px |
| 1280px | 440px | 24px |
| 1440px | 440px | 24px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-container-max` | Referenced by component stylesheet. |
| `--blui-form-gap` | Referenced by component stylesheet. |
| `--blui-group-gap` | Referenced by component stylesheet. |
| `--blui-heading-line` | Referenced by component stylesheet. |
| `--blui-heading-size` | Referenced by component stylesheet. |
| `--blui-page-padding` | Referenced by component stylesheet. |
| `--blui-reading-max` | Referenced by component stylesheet. |
| `--blui-section-gap` | Referenced by component stylesheet. |
| `--blui-surface-canvas` | Referenced by component stylesheet. |
| `--blui-text-primary` | Referenced by component stylesheet. |

## Accessibility
Native form, fieldset, status and alert.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- Native tab order and child component keyboard interactions.

### Focus
- Focus first invalid input; focus success heading after completion.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Full form validates name, email, password, conditional phone and terms; focus first invalid control.
- Password requires eight characters, one number and one punctuation or symbol.
- Simulated 900ms submission; retry retains entries, success clears password.
- Section-only preview prevents submission.

Alternatives:
- Demo only: no authentication, persistence, network request or account creation.
- No production submission callback or configurable validation API.

## Agent rules
- Full form validates name, email, password, conditional phone and terms; focus first invalid control.
- Password requires eight characters, one number and one punctuation or symbol.
- Simulated 900ms submission; retry retains entries, success clears password.
- Section-only preview prevents submission.

Avoid:
- Demo only: no authentication, persistence, network request or account creation.
- No production submission callback or configurable validation API.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Signup example
Example using existing export.
Source: `agentic/components/signup/examples/Example.tsx`

```tsx
import { Signup } from "../../../../src/Signup"
export const Example = () => <Signup />
```

## Verification
Status: review-required

- `signup.spec.ts` — sign-up validation and recovery at : Existing test definition; not rerun.
- `signup.spec.ts` — form and shared controls follow blui responsive foundations: Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- Demo only: no authentication, persistence, network request or account creation.
- No production submission callback or configurable validation API.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#signup`
