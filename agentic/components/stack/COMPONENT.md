# Stack — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `stack` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Arrange content with semantic spacing.

## Use when
- Arrange content with semantic spacing.

## Avoid when
- No arbitrary gap or justify prop; no polymorphic tags beyond div and fieldset.

## Implementation
Export: `Stack`

Files:
- `src/Layout.tsx`
- `src/layout.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/motion.css`
- `src/button.css`
- `src/Button.tsx`
- `src/iconMotion.js`
- `src/iconMotion.css`

Setup:
- Preserve existing shared CSS and locked toolchain; resolve component dependencies before use.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| react | 19.3.1 | Existing locked runtime or styling dependency. |
| react-dom | 19.3.1 | Existing locked runtime or styling dependency. |
| @heroui/react | 3.2.9 | Underlying action primitive, focus and disabled/pending interaction |
| @heroui/styles | 3.2.9 | Base styling imported by button.css |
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
- **root** — Flex div or fieldset
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Child elements. |
| `direction` | `'vertical' \| 'horizontal'` | No | "vertical" | vertical, horizontal (complete) | Flex direction. |
| `gap` | `'form' \| 'group' \| 'section'` | No | "group" | form, group, section (complete) | Semantic spacing. |
| `align` | `'start' \| 'center' \| 'end' \| 'stretch'` | No | "stretch" | start, center, end, stretch (complete) | Cross-axis alignment. |
| `wrap` | `boolean` | No | Not set by wrapper | See type | Defaults to true for horizontal, false otherwise. |
| `className` | `string` | No | "" | See type | Additional CSS classes. |
| `as` | `'div' \| 'fieldset'` | No | "div" | div, fieldset (complete) | Root element. |
| `disabled` | `boolean` | No | Not set by wrapper | See type | Only valid with as=fieldset. |

### Constraints
- **supported-api** (usage-rule): Use as=fieldset only for related form controls; disabled is forbidden for div.

### Events
- None documented.

## Variants
- **direction-vertical** — Flex direction.
- **direction-horizontal** — Flex direction.
- **gap-form** — Semantic spacing.
- **gap-group** — Semantic spacing.
- **gap-section** — Semantic spacing.
- **align-start** — Cross-axis alignment.
- **align-center** — Cross-axis alignment.
- **align-end** — Cross-axis alignment.
- **align-stretch** — Cross-axis alignment.
- **as-div** — Root element.
- **as-fieldset** — Root element.

## States
- **vertical** — Column
- **horizontal** — Row
- **wrapped** — Wrapping enabled
- **disabled** — Disabled fieldset

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use as=fieldset only for related form controls; disabled is forbidden for div.
- Horizontal direction centers children and wraps by default.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | form-gap | group-gap | section-gap |
| --- | --- | --- | --- |
| 360px | 16px | 16px | 32px |
| 768px | 20px | 24px | 40px |
| 1280px | 24px | 24px | 56px |
| 1440px | 24px | 32px | 64px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-container-max` | Referenced by component stylesheet. |
| `--blui-form-gap` | Referenced by component stylesheet. |
| `--blui-group-gap` | Referenced by component stylesheet. |
| `--blui-page-padding` | Referenced by component stylesheet. |
| `--blui-reading-max` | Referenced by component stylesheet. |
| `--blui-section-gap` | Referenced by component stylesheet. |

## Accessibility
Native div or fieldset.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- Preserve DOM order.

### Focus
- Disabled fieldset uses native semantics; verify custom descendants.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Use as=fieldset only for related form controls; disabled is forbidden for div.
- Horizontal direction centers children and wraps by default.

Alternatives:
- No arbitrary gap or justify prop; no polymorphic tags beyond div and fieldset.

## Agent rules
- Use as=fieldset only for related form controls; disabled is forbidden for div.
- Horizontal direction centers children and wraps by default.

Avoid:
- No arbitrary gap or justify prop; no polymorphic tags beyond div and fieldset.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Stack example
Example using existing export.
Source: `agentic/components/stack/examples/Example.tsx`

```tsx
import { Stack } from "../../../../src/Layout"
export const Example = () => <Stack gap="form"><p>First</p><p>Second</p></Stack>
```

## Verification
Status: review-required

- `layout.spec.ts` — Container and Stack match the layout examples in : Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- No arbitrary gap or justify prop; no polymorphic tags beyond div and fieldset.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/stack`
