# Avatar — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `avatar` · **Kind:** display · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Identify a person visually.

## Use when
- Identify a person visually.

## Avoid when
- Not interactive; no status badge or group API.

## Implementation
Export: `Avatar`

Files:
- `src/Avatar.tsx`
- `src/avatar.css`
- `src/tokens.css`
- `src/field-tokens.css`
- `src/motion.css`
- `src/button.css`

Setup:
- Preserve existing shared CSS and locked toolchain; resolve component dependencies before use.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| react | 19.3.1 | Existing locked runtime or styling dependency. |
| react-dom | 19.3.1 | Existing locked runtime or styling dependency. |
| @heroui/react | 3.2.9 | Existing locked runtime or styling dependency. |
| @heroui/styles | 3.2.9 | Existing locked runtime or styling dependency. |
| lucide-react | 1.96.0 | Existing locked runtime or styling dependency. |
| @fontsource-variable/figtree | 6.0.0 | Existing locked runtime or styling dependency. |
| @fontsource-variable/google-sans-flex | 6.0.1 | Existing locked runtime or styling dependency. |

Component dependencies: None
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **root** — Named image role
- **fallback** — Initials or person icon
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `name` | `string` | Yes | Not set by wrapper | See type | Accessible person name and initials source. |
| `src` | `string` | No | Not set by wrapper | See type | Optional image URL. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| '2xl'` | No | "md" | xs, sm, md, lg, xl, 2xl (complete) | Fixed size. |
| `tone` | `'accent' \| 'default' \| 'success' \| 'warning' \| 'danger'` | No | "accent" | accent, default, success, warning, danger (complete) | Fallback color tone. |
| `surface` | `'plain' \| 'soft'` | No | "soft" | plain, soft (complete) | Fallback background. |
| `decorative` | `boolean` | No | Not set by wrapper | See type | Hide from accessibility tree when redundant. |

### Constraints
- **supported-api** (usage-rule): Use meaningful name unless decorative; image alt is empty because root provides name.

### Events
- None documented.

## Variants
- **size-xs** — Fixed size.
- **size-sm** — Fixed size.
- **size-md** — Fixed size.
- **size-lg** — Fixed size.
- **size-xl** — Fixed size.
- **size-2xl** — Fixed size.
- **tone-accent** — Fallback color tone.
- **tone-default** — Fallback color tone.
- **tone-success** — Fallback color tone.
- **tone-warning** — Fallback color tone.
- **tone-danger** — Fallback color tone.
- **surface-plain** — Fallback background.
- **surface-soft** — Fallback background.

## States
- **photo** — Image available
- **initials** — Name-derived fallback
- **icon** — Empty name fallback

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use meaningful name unless decorative; image alt is empty because root provides name.
- Initials use first and last word first code point.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | sizes |
| --- | --- |
| 360px | 24, 32, 40, 48, 64, 96px |
| 768px | 24, 32, 40, 48, 64, 96px |
| 1280px | 24, 32, 40, 48, 64, 96px |
| 1440px | 24, 32, 40, 48, 64, 96px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-action-secondary-default` | Referenced by component stylesheet. |
| `--blui-action-tertiary-text` | Referenced by component stylesheet. |
| `--blui-enter-easing` | Referenced by component stylesheet. |
| `--blui-feedback-error-surface` | Referenced by component stylesheet. |
| `--blui-feedback-error-text` | Referenced by component stylesheet. |
| `--blui-feedback-success-text` | Referenced by component stylesheet. |
| `--blui-feedback-warning-text` | Referenced by component stylesheet. |
| `--blui-subtle` | Referenced by component stylesheet. |
| `--blui-success-tint` | Referenced by component stylesheet. |
| `--blui-text-primary` | Referenced by component stylesheet. |
| `--blui-toggle-duration` | Referenced by component stylesheet. |
| `--blui-warning-tint` | Referenced by component stylesheet. |

## Accessibility
Named image or decorative image.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- No keyboard interaction.

### Focus
- Do not make avatar focusable without an interactive wrapper.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Use meaningful name unless decorative; image alt is empty because root provides name.
- Initials use first and last word first code point.

Alternatives:
- Not interactive; no status badge or group API.

## Agent rules
- Use meaningful name unless decorative; image alt is empty because root provides name.
- Initials use first and last word first code point.

Avoid:
- Not interactive; no status badge or group API.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Avatar example
Example using existing export.
Source: `agentic/components/avatar/examples/Example.tsx`

```tsx
import { Avatar } from "../../../../src/Avatar"
export const Example = () => <Avatar name="Anika Mehta" size="lg" />
```

## Verification
Status: review-required

- `components.spec.ts` — avatars use the six sizes and fall back on missing images: Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- Not interactive; no status badge or group API.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/avatar`
