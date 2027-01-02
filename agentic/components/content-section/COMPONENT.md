# Content Section — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `content-section` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Keep related content and its heading together.

## Use when
- Keep related content and its heading together.

## Avoid when
- Use a plain paragraph for a single line of text.

## Implementation
Export: `ContentSection`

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
- React always renders the named Section Header. Use Show header in Figma only when a separate heading is supplied.

## Anatomy
Required:
- **root** — Named section with a heading and content.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `className` | `string` | No | "" | See type | Additional sizing classes. |
| `title` | `string` | Yes | Not set by wrapper | See type | Visible page heading. |
| `description` | `string` | No | Not set by wrapper | See type | Supporting copy below the title. |
| `actions` | `ReactNode` | No | Not set by wrapper | See type | Controls associated with the heading. |
| `children` | `ReactNode` | Yes | Not set by wrapper | See type | Related content. |
| `tone` | `'plain' \| 'surface'` | No | "plain" | plain, surface (complete) | Section surface. |

### Constraints
- **supported-api** (usage-rule): Use a descriptive title and choose a plain or padded surface.

### Events
- None documented.

## Variants
- **tone-plain** — Plain section.
- **tone-surface** — Surface section.

## States
- **default** — Section heading followed by its content.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use a descriptive title and choose a plain or padded surface.

## Responsive behavior
- The surface uses responsive card padding. Plain sections have no inset.

| Width | padding | radius |
| --- | --- | --- |
| 360px | 16px | 16px |
| 768px | 20px | 16px |
| 1280px | 24px | 12px |
| 1440px | 24px | 12px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-card-padding` | Surface inset. |
| `--blui-card-radius` | Surface corner radius. |
| `--blui-group-gap` | Heading to content spacing. |

## Accessibility
Section named by its heading.

- Use a descriptive section title.

### Keyboard
- Keep actions in reading order.

### Focus
- Keep focus visible when actions wrap.

### Reduced motion
- No animated scrolling.

### Limitations
- Use a plain paragraph for a single line of text.

## Composition
- Use a descriptive title and choose a plain or padded surface.

Alternatives:
- Use a plain paragraph for a single line of text.

## Agent rules
- Use a descriptive title and choose a plain or padded surface.

Avoid:
- Use a plain paragraph for a single line of text.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Content Section example
Keep related content and its heading together.
Source: `agentic/components/content-section/examples/Example.tsx`

```tsx
import { ContentSection } from "../../../../src/Layout"

export const Example = () => <ContentSection title="Sessions" tone="surface"><p>Session 1 · Project review</p></ContentSection>
```

## Verification
Status: review-required

- `layout.spec.ts` — Page Footer and Content Section compose with both headers in : Section padding, heading order, footer alignment and action focus at five widths in both themes.

Evidence:
- Production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use a plain paragraph for a single line of text.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/content-section`
