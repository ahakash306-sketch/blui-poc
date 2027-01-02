# Infinite Scroll — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `infinite-scroll` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Load the next page near the end of a scroll region while keeping earlier rows available.

## Use when
- Load the next page near the end of a scroll region while keeping earlier rows available.

## Avoid when
- Use pagination when people need to jump directly to a numbered page.

## Implementation
Export: `InfiniteScroll`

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
- Use the illustrated states to review loading and retry. The React example handles actual requests.

## Anatomy
Required:
- **root** — Scroll region with content, a loading boundary and a status message.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Name of the standalone scroll region. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Content including previously loaded pages. |
| `hasMore` | `boolean` | Yes | Not set by wrapper | See type | Whether another page exists. |
| `empty` | `boolean` | No | Not set by wrapper | See type | Show an empty message when there are no results and no more pages. |
| `itemName` | `string` | No | Not set by wrapper | See type | Plural noun used in status messages. Defaults to items. |
| `onLoadMore` | `(signal: AbortSignal) => Promise<void>` | Yes | Not set by wrapper | See type | Append the next page or reject to show Retry. |

### Constraints
- **supported-api** (usage-rule): Use one vertical Scroll Area or Resizable Panel. Append stable IDs and set hasMore to false on the final page.

### Events
- `onLoadMore` — Request one page at a time. The caller appends results and honours cancellation on unmount.

## Variants
- None documented.

## States
- **ready** — More results available.
- **loading** — One request is pending.
- **error** — Retry retains existing content.
- **end** — All pages loaded.
- **empty** — No results.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use one vertical Scroll Area or Resizable Panel. Append stable IDs and set hasMore to false on the final page.
- The observer starts loading within 48px of the end. A failed request waits for Retry.

## Responsive behavior
- The example uses 48px virtualised rows. The viewport follows the panel size.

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
A polite status announces loading, errors and completion.

- Keep the load action reachable by keyboard.

### Keyboard
- Use End in the list or activate Load more and Retry with Enter or Space.

### Focus
- Keep the active row mounted during append.

### Reduced motion
- No animated scrolling.

### Limitations
- Use pagination when people need to jump directly to a numbered page.

## Composition
- Use one vertical Scroll Area or Resizable Panel. Append stable IDs and set hasMore to false on the final page.

Alternatives:
- Use pagination when people need to jump directly to a numbered page.

## Agent rules
- Use one vertical Scroll Area or Resizable Panel. Append stable IDs and set hasMore to false on the final page.

Avoid:
- Avoid nested vertical scroll regions.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Infinite Scroll example
Load the next page near the end of a scroll region while keeping earlier rows available.
Source: `agentic/components/infinite-scroll/examples/Example.tsx`

```tsx
import { useState } from "react"
import { InfiniteScroll, VirtualisedList } from "../../../../src/Layout"

const items = Array.from({ length: 36 }, (_, index) => ({
  id: String(index + 1),
  label: "Session " + (index + 1)
}))

export function Example() {
  const [count, setCount] = useState(12)
  const [selectedId, setSelectedId] = useState("1")

  async function loadPage(signal: AbortSignal) {
    await new Promise(resolve => setTimeout(resolve, 450))
    if (!signal.aborted) setCount(previous => Math.min(items.length, previous + 12))
  }

  return <InfiniteScroll label="Sessions" itemName="sessions" hasMore={count < items.length} onLoadMore={loadPage}>
    <VirtualisedList label="Sessions" items={items.slice(0, count)} selectedId={selectedId} onSelect={setSelectedId} />
  </InfiniteScroll>
}
```

## Verification
Status: review-required

- `layout.spec.ts` — Infinite Scroll loads and recovers in : Loading, retry, keyboard navigation, scroll and resize across five widths in both themes.

Evidence:
- See layout.spec.ts for the standalone and resizable panel examples.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use pagination when people need to jump directly to a numbered page.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/infinite-scroll`
