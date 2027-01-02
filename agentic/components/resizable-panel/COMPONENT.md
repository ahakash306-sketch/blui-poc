# Resizable Panel — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `resizable-panel` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Keep panel content accessible while the available space changes.

## Use when
- Keep panel content accessible while the available space changes.

## Avoid when
- Use Stack or Grid for a fixed layout without resizing.

## Implementation
Export: `ResizablePanel`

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
| lucide-react | 1.96.0 | Chevron icons for the resize handle. |
| @heroui/react | 3.2.9 | Underlying action primitive, focus and disabled/pending interaction |
| @heroui/styles | 3.2.9 | Base styling imported by button.css |
| tailwindcss | 4.3.5 | CSS import used by the existing Vite/Tailwind setup |
| @fontsource-variable/figtree | 6.0.0 | Control font imported by button.css |
| @fontsource-variable/google-sans-flex | 6.0.1 | Shared typography import in button.css |

Component dependencies: scroll-area
Canonical parent: None

## Design mapping
Status: unverified
- Figma has editable examples at 50% and 60%. React provides live resizing.

## Anatomy
Required:
- **root** — Use a unique id and a descriptive label. Place the panel inside PanelGroup. Content scrolls independently.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `id` | `string` | Yes | Not set by wrapper | See type | Unique panel identifier. |
| `label` | `string` | Yes | Not set by wrapper | See type | Accessible name for the panel. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Panel content. |

### Constraints
- **supported-api** (usage-rule): Use a unique id and a descriptive label. Place the panel inside PanelGroup. Content scrolls independently.

### Events
- None documented.

## Variants
- None documented.

## States
- **horizontal** — Horizontal state.
- **vertical** — Vertical state.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use a unique id and a descriptive label. Place the panel inside PanelGroup. Content scrolls independently.

## Responsive behavior
- Layout follows available group width. Sizes refer to the demo inside Container.

| Width | direction | handle |
| --- | --- | --- |
| 360px | vertical | 48px |
| 768px | vertical | 44px |
| 1280px | horizontal | 44px |
| 1440px | horizontal | 44px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-focus-ring` | Layout and focus styling. |
| `--blui-choice-height` | Layout and focus styling. |
| `--blui-control-radius` | Layout and focus styling. |
| `--blui-divider` | Layout and focus styling. |
| `--blui-surface-default` | Layout and focus styling. |

## Accessibility
Two named scroll regions in DOM order.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- Use arrows for five percentage points. Home and End select the limits.

### Focus
- Tab continues to the next panel.

### Reduced motion
- Resizing is immediate.

### Limitations
- Keep the first panel label meaningful.

## Composition
- Use a unique id and a descriptive label. Place the panel inside PanelGroup. Content scrolls independently.

Alternatives:
- Use Stack or Grid for a fixed layout without resizing.

## Agent rules
- Use a unique id and a descriptive label. Place the panel inside PanelGroup. Content scrolls independently.

Avoid:
- Do not insert a second handle inside PanelGroup.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Resizable Panel example
Example using existing export.
Source: `agentic/components/resizable-panel/examples/Example.tsx`

```tsx
import { PanelGroup, ResizablePanel } from "../../../../src/Layout"
export const Example = () => <PanelGroup><ResizablePanel id="details" label="Details">Details</ResizablePanel><ResizablePanel id="preview" label="Preview">Preview</ResizablePanel></PanelGroup>
```

## Verification
Status: review-required

- `layout.spec.ts` — Panel Group resizes without losing content in : Both themes, five widths, pointer, keyboard, focus and child behavior.

Evidence:
- GitHub Actions run 52988784253 passed 44 browser tests.

Pending:
- Publication review.

## Release limitations
- Use Stack or Grid for a fixed layout without resizing.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/resizable-panel`
