# Flex — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `flex` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Arrange children along one axis with semantic gaps.

## Use when
- Arrange children along one axis with semantic gaps.

## Avoid when
- Use Grid for aligned columns.

## Implementation
Export: `Flex`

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

Component dependencies: stack
Canonical parent: None

## Design mapping
Status: unverified
- Verified master and examples. Figma uses manual item widths for responsive spans.

## Anatomy
Required:
- **root** — Layout root and child content.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `className` | `string` | No | "" | See type | Additional CSS classes. |
| `children` | `ReactNode` | No | Not set by wrapper | See type | Inherited div children. |
| `direction` | `'horizontal' \| 'vertical'` | No | "horizontal" | horizontal, vertical (complete) | Horizontal rows wrap and center. Vertical items stack and center. |
| `gap` | `'section' \| 'group' \| 'form'` | No | "section" | section, group, form (complete) | Horizontal rows wrap and center. Vertical items stack and center. |

### Constraints
- **supported-api** (usage-rule): Horizontal rows wrap and center. Vertical items stack and center.

### Events
- None documented.

## Variants
- **direction-horizontal** — Horizontal rows wrap and center. Vertical items stack and center.
- **direction-vertical** — Horizontal rows wrap and center. Vertical items stack and center.
- **gap-section** — Horizontal rows wrap and center. Vertical items stack and center.
- **gap-group** — Horizontal rows wrap and center. Vertical items stack and center.
- **gap-form** — Horizontal rows wrap and center. Vertical items stack and center.

## States
- **horizontal** — Horizontal layout
- **vertical** — Vertical layout

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Horizontal rows wrap and center. Vertical items stack and center.

## Responsive behavior
- Both themes checked with sign-up and Calendar. The playground removes surface side padding below 392 px for day targets.

| Width | section | group | form |
| --- | --- | --- | --- |
| 360px | 32px | 16px | 16px |
| 768px | 40px | 24px | 20px |
| 1280px | 56px | 24px | 24px |
| 1440px | 64px | 32px | 24px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-section-gap` | Responsive layout value. |
| `--blui-group-gap` | Responsive layout value. |
| `--blui-form-gap` | Responsive layout value. |

## Accessibility
Native div.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- No keyboard behavior.

### Focus
- Preserve child focus order.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Keyboard interaction belongs to child controls. Separate accessibility review pending.

## Composition
- Horizontal rows wrap and center. Vertical items stack and center.

Alternatives:
- Use Grid for aligned columns.

## Agent rules
- Horizontal rows wrap and center. Vertical items stack and center.

Avoid:
- Do not reorder focusable children visually.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Flex example
Example using existing export.
Source: `agentic/components/flex/examples/Example.tsx`

```tsx
import { Flex } from "../../../../src/Layout"
export const Example = () => <Flex gap="group"><span>First</span><span>Second</span></Flex>
```

## Verification
Status: review-required

- `layout.spec.ts` — Box, Flex, Grid and Grid Item with sign-up and Calendar in : Both themes, five widths, validation, navigation and time focus return.

Evidence:
- GitHub Actions run 52888052885 passed all 36 browser tests.

Pending:
- Review publication and accessibility requirements.

## Release limitations
- Use Grid for aligned columns.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/flex`
