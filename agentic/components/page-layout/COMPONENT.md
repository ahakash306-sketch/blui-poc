# Page Layout — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `page-layout` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Give a page a clear title and responsive content margins.

## Use when
- Give a page a clear title and responsive content margins.

## Avoid when
- Use a smaller container for an individual widget.

## Implementation
Export: `PageLayout`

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
- Choose Page or Reading in Figma. React applies the responsive Container widths.
- React uses Page Header for its title. Add the optional description and actions in React or place the header instance in the Figma content slot and hide the original title.

## Anatomy
Required:
- **root** — Title and content region.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `className` | `string` | No | "" | See type | Additional sizing classes. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Page content. |
| `title` | `string` | Yes | Not set by wrapper | See type | Visible page heading. |
| `width` | `'page' \| 'reading'` | No | "page" | page, reading (complete) | Choose the content width. |
| `description` | `string` | No | Not set by wrapper | See type | Supporting copy below the title. |
| `actions` | `ReactNode` | No | Not set by wrapper | See type | Controls associated with the heading. |

### Constraints
- **supported-api** (usage-rule): Use page width for a workspace and reading width for long text. Compose Grid or panels inside the content area.

### Events
- None documented.

## Variants
- **width-page** — Page width.
- **width-reading** — Reading width.

## States
- **default** — Title and content in reading order.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use page width for a workspace and reading width for long text. Compose Grid or panels inside the content area.

## Responsive behavior
- The reading width is capped at 640 px on tablet and 720 px elsewhere.

| Width | page-inset |
| --- | --- |
| 360px | 16px |
| 768px | 32px |
| 1280px | 48px |
| 1440px | 64px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-page-padding` | Responsive inset. |
| `--blui-group-gap` | Title to content spacing. |

## Accessibility
Section named by its heading.

- Use a descriptive title.

### Keyboard
- Keep navigation and content in reading order.

### Focus
- Keep keyboard focus visible across panel resizing.

### Reduced motion
- No animated scrolling.

### Limitations
- Use a smaller container for an individual widget.

## Composition
- Use page width for a workspace and reading width for long text. Compose Grid or panels inside the content area.

Alternatives:
- Use a smaller container for an individual widget.

## Agent rules
- Use page width for a workspace and reading width for long text. Compose Grid or panels inside the content area.

Avoid:
- Use a smaller container for an individual widget.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Page Layout example
Give a page a clear title and responsive content margins.
Source: `agentic/components/page-layout/examples/Example.tsx`

```tsx
import { PageLayout } from "../../../../src/Layout"

export const Example = () => <PageLayout title="Project overview" width="reading"><p>Project notes</p></PageLayout>
```

## Verification
Status: review-required

- `layout.spec.ts` — App Shell and Page Layout compose responsive panels in : Grid, sticky focus clearance and panel resizing at five widths in both themes.

Evidence:
- Local production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use a smaller container for an individual widget.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/page-layout`
