# Accordion Group — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `accordion-group` · **Kind:** composite · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Organize related expandable content.

## Use when
- Organize related expandable content.

## Avoid when
- Choose a different component when the interaction semantics do not match.

## Implementation
Export: `Accordion`

Files:
- `src/Accordion.tsx`
- `src/disclosure.css`
- `src/button.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/motion.css`
- `src/iconMotion.js`
- `src/iconMotion.css`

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

Component dependencies: None
Canonical parent: accordion

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **trigger** — Heading and trigger.
- **panel** — Content body.
- **indicator** — Chevron.
Optional:
- **icon** — Optional leading icon.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `items` | `AccordionItem[]` | Yes | Not set by wrapper | See type | Unique id, title, ReactNode content; optional LucideIcon and disabled per item. |
| `multiple` | `boolean` | No | false | False, True (complete) | Allow simultaneous expansion. |
| `defaultOpen` | `string[]` | No | [] | See type | Initial expanded IDs; single mode keeps first. |

### Constraints
- **supported-api** (usage-rule): Use unique item IDs and meaningful headings.

### Events
- None documented.

## Variants
- **single** — Exclusive expansion.
- **multiple** — Simultaneous expansion.

## States
- **collapsed** — Panel hidden.
- **expanded** — Panel revealed.
- **disabled** — Item unavailable.
- **focus-visible** — Keyboard focus.
- **hover** — Pointer hover.
- **pressed** — Trigger pressed.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| collapsed | expanded | Activate trigger | Reveal panel. |
| expanded | collapsed | Activate trigger | Hide panel. |

## Behavior
- Use unique item IDs and meaningful headings.
- Set multiple=true only when simultaneous panels are useful.
- defaultOpen initializes uncontrolled expansion; it is not a controlled value.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | trigger-min-height | card-radius |
| --- | --- | --- |
| 360px | 48px | 16px |
| 768px | 48px | 16px |
| 1280px | 48px | 12px |
| 1440px | 48px | 12px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-card-radius` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-control-radius` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-divider` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-enter-easing` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-exit-easing` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-field-background` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-field-label` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-focus-ring` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-hover-duration` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-icon-gap` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-popover-duration` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-popover-exit-duration` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-state-easing` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-surface-hover` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-surface-pressed` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-text-disabled` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-text-primary` | Reference in disclosure.css (shared stylesheet where applicable). |
| `--blui-toggle-duration` | Reference in disclosure.css (shared stylesheet where applicable). |

## Accessibility
HeroUI accordion heading, trigger and panel.

- Keep meaningful visible names and verify accessibility in both themes.

### Keyboard
- Enter and Space toggle enabled triggers.

### Focus
- Keep focus on trigger after toggle.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Use unique item IDs and meaningful headings.
- Set multiple=true only when simultaneous panels are useful.
- defaultOpen initializes uncontrolled expansion; it is not a controlled value.

Alternatives:
- Use a different component for a different interaction intent.

## Agent rules
- Use unique item IDs and meaningful headings.
- Set multiple=true only when simultaneous panels are useful.
- defaultOpen initializes uncontrolled expansion; it is not a controlled value.

Avoid:
- No separate AccordionGroup export.
- Heading level fixed at 2; no controlled expansion callback exposed.

Fallback: Report unsupported requirements rather than inventing props.

## Typed examples

### Accordion Group example
Example using the existing export.
Source: `agentic/components/accordion-group/examples/Example.tsx`

```tsx
import { Accordion } from "../../../../src/Accordion"
export function Example() { return <Accordion items={[{id:"a",title:"Details",content:"More information"},{id:"b",title:"Notes",content:"Additional notes"}]} multiple defaultOpen={["a"]} /> }
```

## Verification
Status: review-required

- `components.spec.ts` — accordion supports keyboard input, exclusive and multiple expansion: Existing test definition; not rerun.
- `components.spec.ts` — responsive components fit all four widths and both themes: Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- No separate AccordionGroup export.
- Heading level fixed at 2; no controlled expansion callback exposed.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/accordion-group`
