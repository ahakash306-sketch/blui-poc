# Responsive Visibility — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `responsive-visibility` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Show optional content only on the selected device ranges.

## Use when
- Show optional content only on the selected device ranges.

## Avoid when
- Do not hide required controls, validation feedback or the only path to a task.

## Implementation
Export: `ResponsiveVisibility`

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
- Figma requires manual device and visibility choices. Hide the instance to reclaim its space. React uses viewport media queries.

## Anatomy
Required:
- **root** — Optional content with a device visibility rule.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `show` | `readonly ('mobile' \| 'tablet' \| 'laptop' \| 'desktop')[]` | Yes | Not set by wrapper | See type | Device ranges where content is visible. An empty list hides all content. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Optional content. |

### Constraints
- **supported-api** (usage-rule): Pass device names in show. Keep essential actions visible on every device.

### Events
- None documented.

## Variants
- None documented.

## States
- **visible** — Children participate in the parent layout.
- **hidden** — Children take no space and leave the tab order.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Pass device names in show. Keep essential actions visible on every device.

## Responsive behavior
- The viewport drives visibility. Breakpoints use 48, 64 and 90 rem.

| Width | device | minimum |
| --- | --- | --- |
| 360px | mobile | 0px |
| 768px | tablet | 768px |
| 1280px | laptop | 1024px |
| 1440px | desktop | 1440px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |

## Accessibility
Visible children retain their original semantics.

- Keep essential actions available on every device.

### Keyboard
- Hidden controls leave the tab order.

### Focus
- Check the next visible target after resizing.

### Reduced motion
- No animated scrolling.

### Limitations
- Do not hide required controls, validation feedback or the only path to a task.

## Composition
- Pass device names in show. Keep essential actions visible on every device.

Alternatives:
- Do not hide required controls, validation feedback or the only path to a task.

## Agent rules
- Pass device names in show. Keep essential actions visible on every device.

Avoid:
- Do not hide required controls, validation feedback or the only path to a task.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Responsive Visibility example
Show optional content only on the selected device ranges.
Source: `agentic/components/responsive-visibility/examples/Example.tsx`

```tsx
import { ResponsiveVisibility } from "../../../../src/Layout"

export const Example = () => <ResponsiveVisibility show={["laptop", "desktop"]}><p>Optional project notes</p></ResponsiveVisibility>
```

## Verification
Status: review-required

- `layout.spec.ts` — Responsive Visibility preserves page flow and keyboard order in : Nine viewport widths in both themes, including the edges of each breakpoint.

Evidence:
- Production browser checks covered all four device ranges, optional shortcuts and focus exclusion.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Do not hide required controls, validation feedback or the only path to a task.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/responsive-visibility`
