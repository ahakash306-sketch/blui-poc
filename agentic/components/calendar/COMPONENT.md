# Calendar — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `calendar` · **Kind:** control · **Contract version:** 0.1.0
**Status:** draft · **Publication eligible:** No

Select a single date and optionally a time.

## Use when
- Select a single date and optionally a time.

## Avoid when
- No range selection, min/max props or locale configuration; English month names and Sunday start.
- Month/year picker lists 1900–2099.

## Implementation
Export: `Calendar`

Files:
- `src/Calendar.tsx`
- `src/calendar.css`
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
| @internationalized/date | 3.12.4 | Existing locked runtime or styling dependency. |
| @fontsource-variable/figtree | 6.0.0 | Existing locked runtime or styling dependency. |

Component dependencies: button
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **grid** — Date grid
- **navigation** — Month navigation and month/year picker
- **footer** — Today and optional time
Optional:
- None documented.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `value` | `CalendarDate` | Yes | Not set by wrapper | See type | Selected date. |
| `onChange` | `(value: CalendarDate) => void` | Yes | Not set by wrapper | See type | Date selection callback. |
| `events` | `string[]` | No | [] | See type | Date strings for event indicators. |
| `unavailable` | `string[]` | No | [] | See type | Date strings that cannot be selected. |
| `time` | `string` | No | Not set by wrapper | See type | Optional 24-hour HH:mm or HH:mm:ss value. |
| `onTimeChange` | `(value: string) => void` | No | Not set by wrapper | See type | Commit time in HH:mm:ss. |

### Constraints
- **supported-api** (usage-rule): Use CalendarDate and matching ISO date strings; keep value controlled.

### Events
- `onChange` — Date selection callback. Parent updates controlled state.
- `onTimeChange` — Commit time in HH:mm:ss. Parent updates controlled state.

## Variants
- None documented.

## States
- **grid** — Date grid shown
- **month-picker** — Month/year controls shown
- **time-open** — Draft time editing
- **selected** — Selected date
- **unavailable** — Unavailable date

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |

## Behavior
- Use CalendarDate and matching ISO date strings; keep value controlled.
- Month/year navigation changes focused date, not selected date.
- Time Apply commits; Cancel or Escape discards draft.
- Without onTimeChange, time is display-only.

## Responsive behavior
- Source CSS targets; not fresh browser measurements.

| Width | max-width | padding | cell-height |
| --- | --- | --- | --- |
| 360px | 368px | 16px | 44px |
| 768px | 368px | 20px | 44px |
| 1280px | 368px | 24px | 44px |
| 1440px | 368px | 24px | 44px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-action-primary-default` | Referenced by component stylesheet. |
| `--blui-action-primary-pressed` | Referenced by component stylesheet. |
| `--blui-action-primary-text` | Referenced by component stylesheet. |
| `--blui-action-secondary-default` | Referenced by component stylesheet. |
| `--blui-action-secondary-text` | Referenced by component stylesheet. |
| `--blui-action-tertiary-text` | Referenced by component stylesheet. |
| `--blui-card-padding` | Referenced by component stylesheet. |
| `--blui-card-radius` | Referenced by component stylesheet. |
| `--blui-control-radius` | Referenced by component stylesheet. |
| `--blui-divider` | Referenced by component stylesheet. |
| `--blui-field-background` | Referenced by component stylesheet. |
| `--blui-field-border` | Referenced by component stylesheet. |
| `--blui-field-border-hover` | Referenced by component stylesheet. |
| `--blui-field-helper` | Referenced by component stylesheet. |
| `--blui-field-label` | Referenced by component stylesheet. |
| `--blui-floating-ambient` | Referenced by component stylesheet. |
| `--blui-floating-key` | Referenced by component stylesheet. |
| `--blui-focus-ring` | Referenced by component stylesheet. |
| `--blui-hover-duration` | Referenced by component stylesheet. |
| `--blui-icon-gap` | Referenced by component stylesheet. |
| `--blui-section-gap` | Referenced by component stylesheet. |
| `--blui-state-easing` | Referenced by component stylesheet. |
| `--blui-surface-hover` | Referenced by component stylesheet. |
| `--blui-surface-pressed` | Referenced by component stylesheet. |
| `--blui-text-primary` | Referenced by component stylesheet. |

## Accessibility
HeroUI date grid, named navigation and time listboxes.

- Preserve accessible names and semantic elements; verify both themes.

### Keyboard
- Use grid keyboard navigation; Escape closes picker.

### Focus
- Restore focus to heading or time trigger on close.

### Reduced motion
- Shared motion tokens become 0ms under prefers-reduced-motion.

### Limitations
- Fresh browser and Axe checks pending.

## Composition
- Use CalendarDate and matching ISO date strings; keep value controlled.
- Month/year navigation changes focused date, not selected date.
- Time Apply commits; Cancel or Escape discards draft.
- Without onTimeChange, time is display-only.

Alternatives:
- No range selection, min/max props or locale configuration; English month names and Sunday start.
- Month/year picker lists 1900–2099.

## Agent rules
- Use CalendarDate and matching ISO date strings; keep value controlled.
- Month/year navigation changes focused date, not selected date.
- Time Apply commits; Cancel or Escape discards draft.
- Without onTimeChange, time is display-only.

Avoid:
- No range selection, min/max props or locale configuration; English month names and Sunday start.
- Month/year picker lists 1900–2099.

Fallback: Report unsupported requirements instead of inventing props.

## Typed examples

### Calendar example
Example using existing export.
Source: `agentic/components/calendar/examples/Example.tsx`

```tsx
import { useState } from "react"
import { CalendarDate } from "@internationalized/date"
import { Calendar } from "../../../../src/Calendar"
export function Example(){const [value,setValue]=useState(new CalendarDate(2026,12,30)); return <Calendar value={value} onChange={setValue} />}
```

## Verification
Status: review-required

- `calendar.spec.ts` — calendar selects dates by keyboard and skips unavailable days: Existing test definition; not rerun.
- `calendar.spec.ts` — month and year picker handles leap years and restores focus: Existing test definition; not rerun.
- `calendar.spec.ts` — time picker follows the theme and commits only on Apply: Existing test definition; not rerun.

Evidence:
- Inspected uploaded source, CSS and test definitions.

Pending:
- Run typecheck, Playwright and Figma mapping review.

## Release limitations
- No range selection, min/max props or locale configuration; English month names and Sunday start.
- Month/year picker lists 1900–2099.

Publication blockers:
- Run typed examples and browser tests; verify Figma and release dependency closure.

Public usage guide route: `/#component/calendar`
