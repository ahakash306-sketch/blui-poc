# Divider — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `divider` · **Kind:** layout · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Separate content groups with a theme-aware rule.

## Use when
- Separate content groups with a theme-aware rule.

## Avoid when
- Keep headings and accessible labels for each group.

## Implementation
Export: `Divider`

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
| @heroui/react | 3.2.9 | Separator semantics and orientation. |
| @heroui/styles | 3.2.9 | Separator base styles. |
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
- **root** — One flat rule.
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `decorative` | `boolean` | No | false | See type | Hide separator semantics for visual rules. |
| `className` | `string` | No | "" | See type | Additional CSS classes. |
| `orientation` | `'horizontal' \| 'vertical'` | No | "horizontal" | horizontal, vertical (complete) | Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary. |

### Constraints
- **supported-api** (usage-rule): Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.

### Events
- None documented.

## Variants
- **orientation-horizontal** — Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.
- **orientation-vertical** — Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.

## States
- **horizontal** — Horizontal orientation.
- **vertical** — Vertical orientation.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.

## Responsive behavior
- Checked in both themes with sign-up and Calendar.

| Width | thickness |
| --- | --- |
| 360px | 1px |
| 768px | 1px |
| 1280px | 1px |
| 1440px | 1px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-divider` | Theme and layout value. |
| `--blui-divider-width` | Theme and layout value. |

## Accessibility
HeroUI Separator. Decorative rules are hidden.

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
- Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.

Alternatives:
- Keep headings and accessible labels for each group.

## Agent rules
- Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.

Avoid:
- Avoid adding extra distance through overlapping gap settings.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Divider example
Example using existing export.
Source: `agentic/components/divider/examples/Example.tsx`

```tsx
import { Divider } from "../../../../src/Layout"
export const Example = () => <div><h2>Profile</h2><Divider /><h2>Schedule</h2></div>
```

## Verification
Status: review-required

- `layout.spec.ts` — Divider and Spacer preserve layout and keyboard order in : Both themes, five widths, semantic separation, spacing and keyboard focus.

Evidence:
- GitHub Actions run 52890692588 passed 38 browser tests.

Pending:
- Review public distribution and accessibility requirements.

## Release limitations
- Keep headings and accessible labels for each group.

Publication blockers:
- Review the public Figma mapping and release dependency closure before publication.

Public usage guide route: `/#component/divider`
