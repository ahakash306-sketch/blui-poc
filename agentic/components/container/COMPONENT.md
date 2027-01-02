# Container — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `container` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Constrain and center page or reading content.

## Use when
- Constrain and center page or reading content.

## Avoid when
- Not a semantic landmark by default; native div props are not exhaustively enumerated.

## Implementation
Export: `Container`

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
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **root** — Div with responsive padding and max width
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `width` | `'page' \| 'reading'` | No | "page" | page, reading (complete) | Width constraint. |
| `className` | `string` | No | "" | See type | Additional CSS classes. |
| `children` | `ReactNode` | No | Not set by wrapper | See type | Inherited div children. |

### Constraints
- **supported-api** (usage-rule): Accepts native div props via ComponentPropsWithoutRef; width is BLUI-specific.

### Events
- None documented.

## Variants
- **width-page** — Width constraint.
- **width-reading** — Width constraint.

## States
- **page** — Page width
- **reading** — Reading width

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Accepts native div props via ComponentPropsWithoutRef; width is BLUI-specific.
- Preserve safe-area padding and responsive max widths.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | page-max | padding | reading-content-max |
| --- | --- | --- | --- |
| 360px | 768px | 16px | 720px |
| 768px | 960px | 32px | 640px |
| 1280px | 1200px | 48px | 720px |
| 1440px | 1440px | 64px | 720px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-container-max` | Referenced by component stylesheet. |
| `--blui-form-gap` | Referenced by component stylesheet. |
| `--blui-group-gap` | Referenced by component stylesheet. |
| `--blui-page-padding` | Referenced by component stylesheet. |
| `--blui-reading-max` | Referenced by component stylesheet. |
| `--blui-section-gap` | Referenced by component stylesheet. |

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
- Fresh browser and Axe checks pending.

## Composition
- Accepts native div props via ComponentPropsWithoutRef; width is BLUI-specific.
- Preserve safe-area padding and responsive max widths.

Alternatives:
- Not a semantic landmark by default; native div props are not exhaustively enumerated.

## Agent rules
- Accepts native div props via ComponentPropsWithoutRef; width is BLUI-specific.
- Preserve safe-area padding and responsive max widths.

Avoid:
- Not a semantic landmark by default; native div props are not exhaustively enumerated.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Container example
Example using existing export.
Source: `agentic/components/container/examples/Example.tsx`

```tsx
import { Container } from "../../../../src/Layout"
export const Example = () => <Container width="reading"><p>Content</p></Container>
```

## Verification
Status: review-required

- `layout.spec.ts` — Container and Stack match the layout examples in : Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- Not a semantic landmark by default; native div props are not exhaustively enumerated.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/container`
