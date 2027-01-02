# Drag & Drop — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `drag-drop` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Reorder items within a virtualised list while retaining focus and selection.

## Use when
- Reorder items within a virtualised list while retaining focus and selection.

## Avoid when
- Use a different pattern for transfers between lists or uploading files.

## Implementation
Export: `DragDrop`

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
- Use the grip on touch screens. The illustrations show a single list.

## Anatomy
Required:
- **root** — Virtualised listbox, grip, active row, target and live status.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Accessible list name. |
| `items` | `readonly { id: string; label: string; disabled?: boolean }[]` | Yes | Not set by wrapper | See type | Rows in reading order. |
| `selectedId` | `string` | No | Not set by wrapper | See type | Selected row ID. |
| `onSelect` | `(id: string) => void` | Yes | Not set by wrapper | See type | Called when a row is selected. |
| `onReorder` | `(id: string, targetId: string) => void` | Yes | Not set by wrapper | See type | Move the source ID to the current position of the target ID. |

### Constraints
- **supported-api** (usage-rule): Use stable IDs and move the source to the target position once on drop. Keep disabled rows in their slots.

### Events
- `onSelect` — Select a row by mouse or keyboard. Caller updates selectedId.
- `onReorder` — Commit an accepted move. The caller updates the order and retains stable IDs.

## Variants
- None documented.

## States
- **ready** — Select with Enter or pick up with Space.
- **focus** — The active row has a focus outline.
- **picked-up** — The source stays mounted during scrolling.
- **target** — The destination follows the pointer or keyboard.
- **disabled** — Skip locked items.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use stable IDs and move the source to the target position once on drop. Keep disabled rows in their slots.
- Place DragDrop inside InfiniteScroll to append pages during the move. The viewport scrolls near either edge.

## Responsive behavior
- Rows are 48px tall. The 44px grip provides a touch target.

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
Listbox with active descendant and a polite live region for moves.

- Keep the source and destination identifiable.

### Keyboard
- Use Space to pick up, arrows or Home and End to move, Enter or Space to drop and Escape to cancel.

### Focus
- Keep the list focused and restore the source on cancellation.

### Reduced motion
- No animated scrolling.

### Limitations
- Use a different pattern for transfers between lists or uploading files.

## Composition
- Use stable IDs and move the source to the target position once on drop. Keep disabled rows in their slots.
- Wrap with InfiniteScroll for paging.

Alternatives:
- Use a different pattern for transfers between lists or uploading files.

## Agent rules
- Use stable IDs and move the source to the target position once on drop. Keep disabled rows in their slots.

Avoid:
- Avoid nested scroll regions and cross-list drops.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Drag & Drop example
Reorder items within a virtualised list while retaining focus and selection.
Source: `agentic/components/drag-drop/examples/Example.tsx`

```tsx
import { useState } from "react"
import { DragDrop, InfiniteScroll } from "../../../../src/Layout"

const sessions = Array.from({ length: 36 }, (_, index) => ({
  id: String(index + 1),
  label: "Session " + (index + 1)
}))

export function Example() {
  const [items, setItems] = useState(sessions)
  const [count, setCount] = useState(12)
  const [selectedId, setSelectedId] = useState("1")

  function reorder(id: string, targetId: string) {
    setItems(previous => {
      const next = previous.slice()
      const from = next.findIndex(item => item.id === id)
      const to = next.findIndex(item => item.id === targetId)
      next.splice(to, 0, ...next.splice(from, 1))
      return next
    })
  }

  async function loadMore(signal: AbortSignal) {
    await new Promise(resolve => setTimeout(resolve, 450))
    if (!signal.aborted) setCount(previous => Math.min(items.length, previous + 12))
  }

  return <InfiniteScroll label="Sessions" itemName="sessions" hasMore={count < items.length} onLoadMore={loadMore}>
    <DragDrop label="Reorder sessions" items={items.slice(0, count)} selectedId={selectedId}
      onSelect={setSelectedId} onReorder={reorder} />
  </InfiniteScroll>
}
```

## Verification
Status: review-required

- `layout.spec.ts` — Drag & Drop reorders across pages in : Pointer, keyboard, scrolling, cancellation and append across five widths in both themes.

Evidence:
- See layout.spec.ts for the reorder and paging example.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use a different pattern for transfers between lists or uploading files.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/drag-drop`
