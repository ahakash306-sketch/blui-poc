# Box — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `box` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Group content with an optional padded surface.

## Use when
- Group content with an optional padded surface.

## Avoid when
- Use a semantic element inside Box for landmarks.

## Implementation
Export: `Box`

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
| `tone` | `'plain' \| 'surface'` | No | "plain" | plain, surface (complete) | Use Box for a flat surface or a plain wrapper. |

### Constraints
- **supported-api** (usage-rule): Use Box for a flat surface or a plain wrapper.

### Events
- None documented.

## Variants
- **tone-plain** — Use Box for a flat surface or a plain wrapper.
- **tone-surface** — Use Box for a flat surface or a plain wrapper.

## States
- **plain** — Plain layout
- **surface** — Surface layout

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use Box for a flat surface or a plain wrapper.

## Responsive behavior
- Both themes checked with sign-up and Calendar. The playground removes surface side padding below 392 px for day targets.

| Width | surface-padding | surface-radius |
| --- | --- | --- |
| 360px | 16px | 16px |
| 768px | 20px | 16px |
| 1280px | 24px | 12px |
| 1440px | 24px | 12px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-surface-default` | Responsive layout value. |
| `--blui-card-padding` | Responsive layout value. |
| `--blui-card-radius` | Responsive layout value. |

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
- Use Box for a flat surface or a plain wrapper.

Alternatives:
- Use a semantic element inside Box for landmarks.

## Agent rules
- Use Box for a flat surface or a plain wrapper.

Avoid:
- Do not reorder focusable children visually.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Box example
Example using existing export.
Source: `agentic/components/box/examples/Example.tsx`

```tsx
import { Box } from "../../../../src/Layout"
export const Example = () => <Box tone="surface"><p>Account settings</p></Box>
```

## Verification
Status: review-required

- `layout.spec.ts` — Box, Flex, Grid and Grid Item with sign-up and Calendar in : Both themes, five widths, validation, navigation and time focus return.

Evidence:
- GitHub Actions run 52888052885 passed all 36 browser tests.

Pending:
- Review publication and accessibility requirements.

## Release limitations
- Use a semantic element inside Box for landmarks.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/box`
