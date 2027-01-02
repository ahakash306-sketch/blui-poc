# Spacer — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `spacer` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Add a single token-sized gap along one axis.

## Use when
- Add a single token-sized gap along one axis.

## Avoid when
- Use parent gaps for repeated spacing.

## Implementation
Export: `Spacer`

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
- Orientation verified in the Figma component set. Apply device and theme modes to the parent.

## Anatomy
Required:
- **root** — Empty space on one axis.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | No | "vertical" | vertical, horizontal (complete) | Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height. |
| `gap` | `'group' \| 'form' \| 'section'` | No | "group" | group, form, section (complete) | Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height. |

### Constraints
- **supported-api** (usage-rule): Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.

### Events
- None documented.

## Variants
- **orientation-vertical** — Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.
- **orientation-horizontal** — Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.
- **gap-group** — Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.
- **gap-form** — Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.
- **gap-section** — Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.

## States
- **vertical** — Vertical orientation.
- **horizontal** — Horizontal orientation.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.

## Responsive behavior
- Checked in both themes with sign-up and Calendar.

| Width | form | group | section |
| --- | --- | --- | --- |
| 360px | 16px | 16px | 32px |
| 768px | 20px | 24px | 40px |
| 1280px | 24px | 24px | 56px |
| 1440px | 24px | 32px | 64px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-form-gap` | Theme and layout value. |
| `--blui-group-gap` | Theme and layout value. |
| `--blui-section-gap` | Theme and layout value. |

## Accessibility
Empty div with aria-hidden.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- No tab stop.

### Focus
- Keep adjacent controls in their natural focus order.

### Reduced motion
- Static across motion preferences.

### Limitations
- Use adjacent text to convey meaning.

## Composition
- Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.

Alternatives:
- Use parent gaps for repeated spacing.

## Agent rules
- Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.

Avoid:
- Avoid adding extra distance through overlapping gap settings.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Spacer example
Example using existing export.
Source: `agentic/components/spacer/examples/Example.tsx`

```tsx
import { Spacer } from "../../../../src/Layout"
export const Example = () => <div><h2>Profile</h2><Spacer gap="section" /><h2>Schedule</h2></div>
```

## Verification
Status: review-required

- `layout.spec.ts` — Divider and Spacer preserve layout and keyboard order in : Both themes, five widths, semantic separation, spacing and keyboard focus.

Evidence:
- GitHub Actions run 52890692588 passed 38 browser tests.

Pending:
- Review public distribution and accessibility requirements.

## Release limitations
- Use parent gaps for repeated spacing.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/spacer`
