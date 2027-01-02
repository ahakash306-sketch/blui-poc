# Scroll Area — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `scroll-area` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Keep overflowing content accessible within a named region.

## Use when
- Keep overflowing content accessible within a named region.

## Avoid when
- Prefer ordinary page scrolling for long, uninterrupted text.

## Implementation
Export: `ScrollArea`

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
- Orientation and the editable Content slot match the design. Figma uses prototype overflow.

## Anatomy
Required:
- **root** — Named viewport with an inner content wrapper.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | No | "vertical" | vertical, horizontal (complete) | Scroll on one axis. |
| `label` | `string` | Yes | Not set by wrapper | See type | Accessible region name. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Scrollable content. |
| `className` | `string` | No | "" | See type | Additional sizing classes. |

### Constraints
- **supported-api** (usage-rule): Provide a descriptive label. Constrain height for vertical scrolling and width for horizontal scrolling. Keep focusable children in reading order.

### Events
- None documented.

## Variants
- **orientation-vertical** — Scroll on one axis.
- **orientation-horizontal** — Scroll on one axis.

## States
- **vertical** — Vertical orientation.
- **horizontal** — Horizontal orientation.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Provide a descriptive label. Constrain height for vertical scrolling and width for horizontal scrolling. Keep focusable children in reading order.

## Responsive behavior
- The playground uses a 440 px maximum for shortcuts and allows the form and Calendar to reflow.

| Width | vertical-limit | horizontal-inset |
| --- | --- | --- |
| 360px | 480px | 8px |
| 768px | 480px | 8px |
| 1280px | 480px | 8px |
| 1440px | 480px | 8px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-focus-ring` | Focus styling and content clearance. |
| `--blui-icon-gap` | Focus styling and content clearance. |

## Accessibility
Named region with native scrollbars.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- Tab to a scrollable region. Use arrow keys, Home and End.

### Focus
- Only overflowing regions enter the tab order. Child controls keep their own keys.

### Reduced motion
- No animated scrolling.

### Limitations
- Use distinct labels for multiple scroll regions.

## Composition
- Provide a descriptive label. Constrain height for vertical scrolling and width for horizontal scrolling. Keep focusable children in reading order.

Alternatives:
- Prefer ordinary page scrolling for long, uninterrupted text.

## Agent rules
- Provide a descriptive label. Constrain height for vertical scrolling and width for horizontal scrolling. Keep focusable children in reading order.

Avoid:
- Avoid nested scroll areas on the same axis.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Scroll Area example
Example using existing export.
Source: `agentic/components/scroll-area/examples/Example.tsx`

```tsx
import { ScrollArea } from "../../../../src/Layout"

export const Example = () => <ScrollArea label="Project notes" className="max-h-48">
  <ol>{Array.from({ length: 20 }, (_, index) => <li key={index}>Note {index + 1}</li>)}</ol>
</ScrollArea>
```

## Verification
Status: review-required

- `layout.spec.ts` — Scroll Area keeps both axes accessible in : Both themes, five widths, wheel scrolling, keyboard focus and overflow.

Evidence:
- GitHub Actions run 52971486365 passed 41 browser tests.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Prefer ordinary page scrolling for long, uninterrupted text.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/scroll-area`
