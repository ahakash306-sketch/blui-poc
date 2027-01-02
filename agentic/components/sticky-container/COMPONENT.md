# Sticky Container — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `sticky-container` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Keep a section label visible inside its scrolling region.

## Use when
- Keep a section label visible inside its scrolling region.

## Avoid when
- Use normal flow for short content. Avoid nested scroll regions and overlapping headers.

## Implementation
Export: `StickyContainer`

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
- Import the named export from Layout and include the shared layout and foundation styles.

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
- Figma illustrates the pinned state. React implements sticky positioning.

## Anatomy
Required:
- **root** — Pinned label in a vertical scroll region.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Visible header text. |
| `className` | `string` | No | "" | See type | Additional sizing classes. |

### Constraints
- **supported-api** (usage-rule): Place a short label at the start of a vertical Scroll Area or Resizable Panel.

### Events
- None documented.

## Variants
- None documented.

## States
- **pinned** — Visible at the start of the scroll region.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Place a short label at the start of a vertical Scroll Area or Resizable Panel.

## Responsive behavior
- Grid and resizable panels determine the available width.

| Width | minimum-height |
| --- | --- |
| 360px | 56px |
| 768px | 56px |
| 1280px | 56px |
| 1440px | 56px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-surface-default` | Opaque surface for the media or pinned label. |
| `--blui-icon-gap` | Clearance around focused controls. |

## Accessibility
Keep the section label in reading order.

- Use a short visible heading.

### Keyboard
- Tab through the scroll region and verify that focused content clears the header.

### Focus
- Keep focus indicators visible.

### Reduced motion
- No animated scrolling.

### Limitations
- Use normal flow for short content. Avoid nested scroll regions and overlapping headers.

## Composition
- Place a short label at the start of a vertical Scroll Area or Resizable Panel.

Alternatives:
- Use normal flow for short content. Avoid nested scroll regions and overlapping headers.

## Agent rules
- Place a short label at the start of a vertical Scroll Area or Resizable Panel.

Avoid:
- Use normal flow for short content. Avoid nested scroll regions and overlapping headers.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Sticky Container example
Keep a section label visible inside its scrolling region.
Source: `agentic/components/sticky-container/examples/Example.tsx`

```tsx
import { StickyContainer, ScrollArea } from "../../../../src/Layout"

export const Example = () => <ScrollArea label="Sessions"><StickyContainer label="Schedule" /><ol>{Array.from({ length: 24 }, (_, i) => <li key={i}>Session {i + 1}</li>)}</ol></ScrollArea>
```

## Verification
Status: review-required

- `layout.spec.ts` — Aspect Ratio and Sticky Container stay aligned in : Grid and panel sizing, focus and scroll behavior at five widths in both themes.

Evidence:
- Local production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use normal flow for short content. Avoid nested scroll regions and overlapping headers.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/sticky-container`
