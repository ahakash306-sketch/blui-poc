# App Shell — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `app-shell` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Keep navigation and page content in a consistent workspace.

## Use when
- Keep navigation and page content in a consistent workspace.

## Avoid when
- Use a standalone page for a single task without shared navigation.

## Implementation
Export: `AppShell`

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
- Select Sidebar or Top in Figma. React switches at 1024 px.

## Anatomy
Required:
- **root** — Brand, navigation and page content.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `className` | `string` | No | "" | See type | Additional sizing classes. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Page content. |
| `brand` | `string` | Yes | Not set by wrapper | See type | Visible brand name. |
| `navigation` | `ReactNode` | Yes | Not set by wrapper | See type | Navigation links or buttons. |

### Constraints
- **supported-api** (usage-rule): Provide a brand, navigation items and one page. Mark the active destination and preserve keyboard order.

### Events
- None documented.

## Variants
- None documented.

## States
- **sidebar** — Sidebar on wide screens.
- **top** — Top navigation on narrow screens.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Provide a brand, navigation items and one page. Mark the active destination and preserve keyboard order.

## Responsive behavior
- The navigation switches at 1024 px.

| Width | navigation | padding |
| --- | --- | --- |
| 360px | top | 16px |
| 768px | top | 16px |
| 1280px | sidebar | 20px |
| 1440px | sidebar | 24px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-surface-default` | Navigation surface. |
| `--blui-icon-gap` | Navigation spacing. |

## Accessibility
Named navigation landmark.

- Mark the active destination.

### Keyboard
- Keep navigation and content in reading order.

### Focus
- Keep keyboard focus visible across panel resizing.

### Reduced motion
- No animated scrolling.

### Limitations
- Use a standalone page for a single task without shared navigation.

## Composition
- Provide a brand, navigation items and one page. Mark the active destination and preserve keyboard order.

Alternatives:
- Use a standalone page for a single task without shared navigation.

## Agent rules
- Provide a brand, navigation items and one page. Mark the active destination and preserve keyboard order.

Avoid:
- Use a standalone page for a single task without shared navigation.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### App Shell example
Keep navigation and page content in a consistent workspace.
Source: `agentic/components/app-shell/examples/Example.tsx`

```tsx
import { AppShell } from "../../../../src/Layout"

export const Example = () => <AppShell brand="blui." navigation={<a href="#overview" aria-current="page">Overview</a>}><section id="overview">Project overview</section></AppShell>
```

## Verification
Status: review-required

- `layout.spec.ts` — App Shell and Page Layout compose responsive panels in : Grid, sticky focus clearance and panel resizing at five widths in both themes.

Evidence:
- Local production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use a standalone page for a single task without shared navigation.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/app-shell`
