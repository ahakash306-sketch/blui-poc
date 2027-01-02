# Panel Group — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `panel-group` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Divide a workspace between two resizable panels.

## Use when
- Divide a workspace between two resizable panels.

## Avoid when
- Use Stack or Grid for a fixed layout without resizing.

## Implementation
Export: `PanelGroup`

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

Component dependencies: resizable-panel, resize-handle
Canonical parent: None

## Design mapping
Status: unverified
- Figma has editable examples at 50% and 60%. React provides live resizing.

## Anatomy
Required:
- **root** — Provide exactly two ResizablePanel children. The group creates the handle and switches to stacked panels below 864 px.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `children` | `[ReactElement<PanelProps>, ReactElement<PanelProps>]` | Yes | Not set by wrapper | See type | Two panels in reading order. |
| `initialSize` | `number` | No | 50 | See type | Initial percentage of available space for the first panel. |

### Constraints
- **supported-api** (usage-rule): Provide exactly two ResizablePanel children. The group creates the handle and switches to stacked panels below 864 px.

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
- Provide exactly two ResizablePanel children. The group creates the handle and switches to stacked panels below 864 px.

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
- Provide exactly two ResizablePanel children. The group creates the handle and switches to stacked panels below 864 px.

Alternatives:
- Use Stack or Grid for a fixed layout without resizing.

## Agent rules
- Provide exactly two ResizablePanel children. The group creates the handle and switches to stacked panels below 864 px.

Avoid:
- Do not insert a second handle inside PanelGroup.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Panel Group example
Example using existing export.
Source: `agentic/components/panel-group/examples/Example.tsx`

```tsx
import { PanelGroup, ResizablePanel } from "../../../../src/Layout"
export const Example = () => <PanelGroup><ResizablePanel id="profile" label="Profile">Account</ResizablePanel><ResizablePanel id="schedule" label="Schedule">Calendar</ResizablePanel></PanelGroup>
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

Public usage guide route: `/#component/panel-group`
