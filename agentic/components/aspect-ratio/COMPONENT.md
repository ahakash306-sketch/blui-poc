# Aspect Ratio — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `aspect-ratio` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Preserve media proportions as a grid or panel changes size.

## Use when
- Preserve media proportions as a grid or panel changes size.

## Avoid when
- Use natural sizing for text or content that needs to grow.

## Implementation
Export: `AspectRatio`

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
- Fit is a React option. Resize the Figma frame proportionally.

## Anatomy
Required:
- **root** — Media frame with a single image, video or iframe.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `children` | `ReactNode` | No | Not set by wrapper | See type | Media content. |
| `className` | `string` | No | "" | See type | Additional sizing classes. |
| `ratio` | `'16:9' \| '4:3' \| '1:1'` | No | "16:9" | 16:9, 4:3, 1:1 (complete) | Media proportions. |
| `fit` | `'cover' \| 'contain'` | No | "cover" | cover, contain (complete) | How images and videos fit the frame. |

### Constraints
- **supported-api** (usage-rule): Choose a ratio for the media frame. Use contain when cropping loses detail.

### Events
- None documented.

## Variants
- **ratio-16-9** — Media ratio 16:9
- **ratio-4-3** — Media ratio 4:3
- **ratio-1-1** — Media ratio 1:1

## States
- **cover** — Media fit cover
- **contain** — Media fit contain

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Choose a ratio for the media frame. Use contain when cropping loses detail.

## Responsive behavior
- Grid and resizable panels determine the available width.

| Width | ratio |
| --- | --- |
| 360px | 16:9 |
| 768px | 16:9 |
| 1280px | 16:9 |
| 1440px | 16:9 |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-surface-default` | Opaque surface for the media or pinned label. |

## Accessibility
Preserve the media element semantics.

- Supply meaningful alternative text for informative media.

### Keyboard
- Preserve media controls.

### Focus
- Keep focus indicators visible.

### Reduced motion
- No animated scrolling.

### Limitations
- Use natural sizing for text or content that needs to grow.

## Composition
- Choose a ratio for the media frame. Use contain when cropping loses detail.

Alternatives:
- Use natural sizing for text or content that needs to grow.

## Agent rules
- Choose a ratio for the media frame. Use contain when cropping loses detail.

Avoid:
- Use natural sizing for text or content that needs to grow.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Aspect Ratio example
Preserve media proportions as a grid or panel changes size.
Source: `agentic/components/aspect-ratio/examples/Example.tsx`

```tsx
import { AspectRatio } from "../../../../src/Layout"

export const Example = () => <AspectRatio ratio="16:9" fit="contain"><img src="/preview.jpg" alt="Project preview" /></AspectRatio>
```

## Verification
Status: review-required

- `layout.spec.ts` — Aspect Ratio and Sticky Container stay aligned in : Grid and panel sizing, focus and scroll behavior at five widths in both themes.

Evidence:
- Local production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use natural sizing for text or content that needs to grow.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/aspect-ratio`
