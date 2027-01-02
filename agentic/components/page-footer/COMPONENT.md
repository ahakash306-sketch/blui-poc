# Page Footer — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `page-footer` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Group the final page action with its status.

## Use when
- Group the final page action with its status.

## Avoid when
- Use a separate sticky pattern for controls that must stay in view.

## Implementation
Export: `PageFooter`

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
- Choose Inline or Stacked in Figma. React wraps automatically. Omit note to hide the status.

## Anatomy
Required:
- **root** — Footer with status and actions.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `className` | `string` | No | "" | See type | Additional sizing classes. |
| `actions` | `ReactNode` | No | Not set by wrapper | See type | Controls associated with the heading. |
| `note` | `string` | No | Not set by wrapper | See type | Status text announced after an update. |

### Constraints
- **supported-api** (usage-rule): Place the footer after the final section. Keep the status concise and let actions wrap.

### Events
- None documented.

## Variants
- None documented.

## States
- **inline** — Actions beside the note.
- **stacked** — Actions below the note.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Place the footer after the final section. Keep the status concise and let actions wrap.

## Responsive behavior
- Actions wrap according to available width.

| Width | toolbar-gap |
| --- | --- |
| 360px | 8px |
| 768px | 12px |
| 1280px | 12px |
| 1440px | 12px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-toolbar-gap` | Footer spacing. |
| `--blui-icon-gap` | Action spacing. |

## Accessibility
Footer with a status region.

- Keep the status visible after submission.

### Keyboard
- Keep actions in reading order.

### Focus
- Keep focus visible when actions wrap.

### Reduced motion
- No animated scrolling.

### Limitations
- Use a separate sticky pattern for controls that must stay in view.

## Composition
- Place the footer after the final section. Keep the status concise and let actions wrap.

Alternatives:
- Use a separate sticky pattern for controls that must stay in view.

## Agent rules
- Place the footer after the final section. Keep the status concise and let actions wrap.

Avoid:
- Use a separate sticky pattern for controls that must stay in view.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Page Footer example
Group the final page action with its status.
Source: `agentic/components/page-footer/examples/Example.tsx`

```tsx
import { PageFooter } from "../../../../src/Layout"

export const Example = () => <PageFooter note="Changes saved locally." actions={<button type="button">Save changes</button>} />
```

## Verification
Status: review-required

- `layout.spec.ts` — Page Footer and Content Section compose with both headers in : Section padding, heading order, footer alignment and action focus at five widths in both themes.

Evidence:
- Production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Use a separate sticky pattern for controls that must stay in view.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/page-footer`
