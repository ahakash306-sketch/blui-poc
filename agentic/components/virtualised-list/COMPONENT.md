# Virtualised List — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `virtualised-list` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Browse and select an item in a long, fixed-height list.

## Use when
- Browse and select an item in a long, fixed-height list.

## Avoid when
- Use a regular list for variable-height content or a small collection.

## Implementation
Export: `VirtualisedList`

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
- Figma uses eight illustrative rows. React renders a moving window and keeps the active option mounted.

## Anatomy
Required:
- **root** — Named listbox with fixed-height options in a vertical scroll region.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Accessible list name. |
| `items` | `readonly { id: string; label: string; disabled?: boolean }[]` | Yes | Not set by wrapper | See type | Rows in reading order. |
| `selectedId` | `string` | No | Not set by wrapper | See type | Selected row ID. |
| `onSelect` | `(id: string) => void` | Yes | Not set by wrapper | See type | Called when a row is selected. |

### Constraints
- **supported-api** (usage-rule): Use unique stable IDs and short labels. Place the list in a vertical Scroll Area or Resizable Panel, or use its standalone viewport.

### Events
- `onSelect` — Select a row by mouse or keyboard. Caller updates selectedId.

## Variants
- None documented.

## States
- **default** — Available option.
- **focus** — Current keyboard target.
- **selected** — Selected option.
- **disabled** — Skipped during keyboard movement.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use unique stable IDs and short labels. Place the list in a vertical Scroll Area or Resizable Panel, or use its standalone viewport.

## Responsive behavior
- The visible row count follows the height of the viewport.

| Width | row-height | inline-padding |
| --- | --- | --- |
| 360px | 48px | 12px |
| 768px | 48px | 16px |
| 1280px | 48px | 16px |
| 1440px | 48px | 16px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-focus-ring` | Active row outline. |
| `--blui-surface-default` | List surface. |

## Accessibility
Listbox with options, position and total count.

- Preserve unique option IDs and meaningful labels.

### Keyboard
- Use arrow keys, Home, End, Page Up and Page Down. Select with Enter or Space.

### Focus
- Keep the list focused while moving between rows.

### Reduced motion
- No animated scrolling.

### Limitations
- Use a regular list for variable-height content or a small collection.

## Composition
- Use unique stable IDs and short labels. Place the list in a vertical Scroll Area or Resizable Panel, or use its standalone viewport.

Alternatives:
- Use a regular list for variable-height content or a small collection.

## Agent rules
- Use unique stable IDs and short labels. Place the list in a vertical Scroll Area or Resizable Panel, or use its standalone viewport.

Avoid:
- Use a regular list for variable-height content or a small collection.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Virtualised List example
Browse and select an item in a long, fixed-height list.
Source: `agentic/components/virtualised-list/examples/Example.tsx`

```tsx
import { useState } from "react"
import { VirtualisedList } from "../../../../src/Layout"

const items = Array.from({ length: 10000 }, (_, i) => ({ id: String(i + 1), label: "Session " + (i + 1) }))

export function Example() {
  const [selectedId, setSelectedId] = useState("1")
  return <VirtualisedList label="Sessions" items={items} selectedId={selectedId} onSelect={setSelectedId} />
}
```

## Verification
Status: review-required

- `layout.spec.ts` — Virtualised List scrolls and retains keyboard focus in : Scroll Area and panel resizing, disabled rows and keyboard selection at five widths in both themes.

Evidence:
- Production browser checks covered a 10,000-row list and both panel orientations.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use a regular list for variable-height content or a small collection.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/virtualised-list`
