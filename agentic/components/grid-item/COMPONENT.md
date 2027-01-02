# Grid Item — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `grid-item` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Span half or all of a responsive Grid row.

## Use when
- Span half or all of a responsive Grid row.

## Avoid when
- Use Grid Item only as a direct Grid child.

## Implementation
Export: `GridItem`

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

Component dependencies: grid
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
| `span` | `'adaptive' \| 'full'` | No | "adaptive" | adaptive, full (complete) | Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row. |

### Constraints
- **supported-api** (usage-rule): Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.

### Events
- None documented.

## Variants
- **span-adaptive** — Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.
- **span-full** — Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.

## States
- **adaptive** — Adaptive layout
- **full** — Full layout

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.

## Responsive behavior
- Both themes checked with sign-up and Calendar. The playground removes surface side padding below 392 px for day targets.

| Width | adaptive | full |
| --- | --- | --- |
| 360px | 4 | 4 |
| 768px | 8 | 8 |
| 1280px | 6 | 12 |
| 1440px | 6 | 12 |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-grid-columns` | Responsive layout value. |
| `--blui-group-gap` | Responsive layout value. |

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
- Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.

Alternatives:
- Use Grid Item only as a direct Grid child.

## Agent rules
- Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.

Avoid:
- Do not reorder focusable children visually.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Grid Item example
Example using existing export.
Source: `agentic/components/grid-item/examples/Example.tsx`

```tsx
import { Grid, GridItem } from "../../../../src/Layout"
export const Example = () => <Grid><GridItem span="full">Account</GridItem></Grid>
```

## Verification
Status: review-required

- `layout.spec.ts` — Box, Flex, Grid and Grid Item with sign-up and Calendar in : Both themes, five widths, validation, navigation and time focus return.

Evidence:
- GitHub Actions run 52888052885 passed all 36 browser tests.

Pending:
- Review publication and accessibility requirements.

## Release limitations
- Use Grid Item only as a direct Grid child.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/grid-item`
