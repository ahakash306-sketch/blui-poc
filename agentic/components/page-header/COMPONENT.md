# Page Header — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `page-header` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Identify the page and its primary action.

## Use when
- Identify the page and its primary action.

## Avoid when
- Avoid duplicating a title supplied by Page Layout.

## Implementation
Export: `PageHeader`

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
- Choose Inline or Stacked in Figma. React wraps automatically. Omit description to hide it.

## Anatomy
Required:
- **root** — Heading with optional supporting copy and controls.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `className` | `string` | No | "" | See type | Additional sizing classes. |
| `title` | `string` | Yes | Not set by wrapper | See type | Visible page heading. |
| `description` | `string` | No | Not set by wrapper | See type | Supporting copy below the title. |
| `actions` | `ReactNode` | No | Not set by wrapper | See type | Controls associated with the heading. |
| `id` | `string` | No | Not set by wrapper | See type | Identifier for the heading. |

### Constraints
- **supported-api** (usage-rule): Use the title alone or add a short description and related actions. Allow actions to wrap below the text.

### Events
- None documented.

## Variants
- None documented.

## States
- **inline** — Actions beside the text.
- **stacked** — Actions below the text.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use the title alone or add a short description and related actions. Allow actions to wrap below the text.

## Responsive behavior
- The available width determines wrapping.

| Width | title-size | toolbar-gap |
| --- | --- | --- |
| 360px | 20px | 8px |
| 768px | 20px | 12px |
| 1280px | 22px | 12px |
| 1440px | 24px | 12px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-toolbar-gap` | Header spacing. |
| `--blui-icon-gap` | Action spacing. |

## Accessibility
Heading level 2.

- Give each action an accessible name.

### Keyboard
- Keep actions in reading order.

### Focus
- Check focus visibility when actions wrap.

### Reduced motion
- No animated scrolling.

### Limitations
- Avoid duplicating a title supplied by Page Layout.

## Composition
- Use the title alone or add a short description and related actions. Allow actions to wrap below the text.

Alternatives:
- Avoid duplicating a title supplied by Page Layout.

## Agent rules
- Use the title alone or add a short description and related actions. Allow actions to wrap below the text.

Avoid:
- Avoid duplicating a title supplied by Page Layout.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Page Header example
Identify the page and its primary action.
Source: `agentic/components/page-header/examples/Example.tsx`

```tsx
import { PageHeader } from "../../../../src/Layout"

export const Example = () => <PageHeader title="Project overview" actions={<button type="button">Edit project</button>} />
```

## Verification
Status: review-required

- `layout.spec.ts` — Page Header and Section Header align inside App Shell in : Heading levels, action wrapping, keyboard interaction and alignment in both themes.

Evidence:
- Production browser checks at 320, 360, 768, 1280 and 1440 px.

Pending:
- Public distribution and independent accessibility review.

## Release limitations
- Avoid duplicating a title supplied by Page Layout.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/page-header`
