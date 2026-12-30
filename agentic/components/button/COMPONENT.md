# Button — component reference

<!-- GENERATED from component.crd.json. Do not edit directly. -->

**ID:** `button` · **Kind:** control · **Contract version:** 0.1.0
**Status:** implemented · **Publication eligible:** No

Trigger a deliberate user action, including explicitly requested form submission.

## Use when
- A person needs to initiate an operation or confirm an action.
- An icon-only action is genuinely self-explanatory in context and has a meaningful accessible label.
- A form must submit through its normal submit handler.

## Avoid when
- Use a semantic link for navigation to a destination.
- Use a selection control for persistent on/off or exclusive selection states.
- Do not use Button to present noninteractive status, text or decoration.

## Implementation
Export: `Button`

Files:
- `src/Button.tsx`
- `src/button.css`
- `src/tokens.css`
- `src/iconMotion.js`
- `src/iconMotion.css`
- `src/motion.css`

Setup:
- Use the existing Vite/React/TypeScript setup and locked dependency tree. Inspect the component bundle for the complete project/toolchain configuration.
- Keep the six implementation files together; button.css and iconMotion.js import shared tokens and motion styles.
- Apply the existing light or dark root class/data-theme convention; do not duplicate global theme styles with invented values.

Required external dependencies:
| Package | Version | Purpose |
| --- | --- | --- |
| @heroui/react | 3.2.9 | Underlying action primitive, focus and disabled/pending interaction |
| @heroui/styles | 3.2.9 | Base styling imported by button.css |
| react | 19.3.1 | Component runtime and typed React API |
| react-dom | 19.3.1 | React DOM consumer runtime |
| lucide-react | 1.96.0 | Typed icon and pending LoaderCircle |
| tailwindcss | 4.3.5 | CSS import used by the existing Vite/Tailwind setup |
| @fontsource-variable/figtree | 6.0.0 | Control font imported by button.css |
| @fontsource-variable/google-sans-flex | 6.0.1 | Shared typography import in button.css |

Component dependencies: None
Canonical parent: None

## Design mapping
Status: unverified
- Master IDs and names checked in Figma. Property, state and visual parity require separate review.

## Anatomy
Required:
- **root** — HeroUI Button action element with BLUI class and visible focus treatment.
- **label** — Required label string: visible except in icon-only mode; accessible name for icon-only mode.
Optional:
- **leading-icon** — Optional Lucide icon rendered before the label, marked aria-hidden.
- **pending-indicator** — LoaderCircle replaces the supplied icon while isPending is true; aria-hidden.

## Public React props
| Prop | Type | Required | Explicit default | Audited values | Description |
| --- | --- | --- | --- | --- | --- |
| `label` | `string` | Yes | Not set by wrapper | See type | Action name; keep it concise and meaningful. Required for text and icon-only. |
| `icon` | `LucideIcon` | No | Not set by wrapper | See type | Optional leading icon; required by the union when iconOnly=true. LoaderCircle replaces it in pending state. |
| `iconOnly` | `false \| true` | No | Not set by wrapper | See type | Hide the visible label and show the icon; label remains the accessible name. Requires icon when true. |
| `autoFocus` | `ComponentProps<typeof HeroButton>['autoFocus']` | No | Not set by wrapper | See type | Inherited autofocus behavior; use only when deliberate and appropriate for focus management. |
| `type` | `ComponentProps<typeof HeroButton>['type']` | No | "button" | button, submit (audited-subset) | Native action/form button type inherited from HeroUI; audited values are button and submit. |
| `size` | `ComponentProps<typeof HeroButton>['size']` | No | Not set by wrapper | sm, md, lg (audited-subset) | Responsive BLUI sizes used by the playground and CSS. Default is inherited, not explicitly set by this wrapper. |
| `variant` | `ComponentProps<typeof HeroButton>['variant']` | No | Not set by wrapper | primary, secondary, tertiary, outline, ghost, danger, danger-soft (audited-subset) | BLUI semantic variants demonstrated in the playground and styled in CSS; do not assume additional upstream variants are approved. |
| `onPress` | `ComponentProps<typeof HeroButton>['onPress']` | No | Not set by wrapper | See type | User-initiated press callback; the application owns its effects. |
| `isDisabled` | `ComponentProps<typeof HeroButton>['isDisabled']` | No | Not set by wrapper | See type | Inherited disabled state; the control is unavailable to activate. |
| `isPending` | `ComponentProps<typeof HeroButton>['isPending']` | No | Not set by wrapper | See type | Caller-provided progress state; forwarded to HeroUI and switches the icon to a loading indicator. |

### Constraints
- **icon-only-requires-icon** (typescript): Icon-only usage requires a LucideIcon in the typed union.
- **label-must-be-meaningful** (usage-rule): Provide a non-empty, descriptive label even for icon-only or pending controls; the wrapper requires a string but does not itself reject empty strings.

### Events
- `onPress` — Called on user activation through HeroUI's press handling. Only the supplied callback performs a business operation. No automatic request, network call, state mutation, or success result is supplied by BLUI.

## Variants
- **primary** — Main action; use sparingly for the most important action.
- **secondary** — Supporting action with less emphasis.
- **tertiary** — Low-emphasis action using semantic tertiary color.
- **outline** — Action with a visible outline and transparent fill.
- **ghost** — Unfilled action with no default outline.
- **danger** — Destructive or high-consequence action requiring strong emphasis.
- **danger-soft** — Lower-emphasis destructive action using error surface and ink.

## States
- **default** — Ready to activate when not unavailable.
- **hover** — Pointer hover uses the semantic hover color; disabled/pending are excluded by CSS.
- **pressed** — Press uses semantic pressed color and scale feedback, unless motion is reduced.
- **focus-visible** — Visible keyboard-focus outline using semantic focus color.
- **disabled** — Unavailable; inherited disabled semantics and disabled ink/surface/border.
- **pending** — Caller-controlled; LoaderCircle shown; HeroUI exposes pending and unavailable semantics; caller owns progress and result.

### Representative state transitions
| From | To | Trigger | Behavior |
| --- | --- | --- | --- |
| default | hover | Pointer enters | Apply hover treatment while available. |
| hover | pressed | Pointer press | Apply pressed color and scale feedback; reduced motion removes scaling. |
| pressed | default | Release or cancel | Restore normal available state when relevant interaction flags clear. |
| default | focus-visible | Keyboard focus | Show visible focus outline. |
| default | disabled | Caller sets isDisabled | Expose disabled state; do not activate. |
| default | pending | Caller sets isPending | Show loading indicator and prevent repeated press according to inherited pending behavior. |
| pending | default | Caller clears isPending | Resume available handling, provided the component is not disabled. |

## Behavior
- Default button type is button, so a form is not submitted accidentally. Use type=submit explicitly with the form handler.
- The wrapper forwards only its typed allowlist to HeroUI; label, icon, iconOnly and isPending are handled directly. Do not pass arbitrary children, className, href or invented styling props.
- Use a meaningful task-specific label. In pending mode the caller controls the label (e.g. Saving…); the wrapper only replaces the icon.
- Disabled and pending states prevent repeat activation as verified in the existing browser test. Actual async operations, success, errors and retry policy remain host application concerns.
- HeroUI handles pointer and Enter/Space activation and focus; BLUI CSS defines semantic visual treatments.
- Choose one main action per local context where possible. Use a danger variant for a consequential destructive action and the appropriate confirmation pattern when needed.
- Icon motion is inherited from the existing shared icon-motion code, skips disabled/pending and stationary X icons; verify the final canonical motion export before release.

## Responsive behavior
- Values are rendered reference measurements in button.spec.ts, corresponding to 16px root font and the existing rem-based CSS; do not reinterpret them as fixed universal device dimensions.
- The Button uses Figtree Semibold; large button increases text size. Shared gap is semantic; long labels can wrap with white-space: normal.
- Visual dimensions of small and medium desktop buttons are below the 44px design target. CSS extends the intended hit area with a pseudo-element; verify actual pointer target behavior and spacing before review. At 360px the measured small height is 44px.
- At 320px the existing test checks mobile small height, no page overflow, icon-only accessible names, dark mode and reduced motion.

| Width | sm.height | md.height | lg.height | sm.radius | md.radius | lg.radius |
| --- | --- | --- | --- | --- | --- | --- |
| 1440px | 32px | 40px | 48px | 6px | 8px | 12px |
| 1280px | 32px | 40px | 48px | 6px | 8px | 12px |
| 768px | 40px | 44px | 48px | 8px | 10px | 16px |
| 360px | 44px | 48px | 48px | 8px | 12px | 20px |

## Semantic tokens
Exact values remain in the approved token source; these are references.
| ID | Purpose |
| --- | --- |
| `--blui-action-destructive-default` | Destructive action default semantic color |
| `--blui-action-destructive-disabled` | Destructive action disabled semantic color |
| `--blui-action-destructive-hover` | Destructive action hover semantic color |
| `--blui-action-destructive-pressed` | Destructive action pressed semantic color |
| `--blui-action-destructive-text` | Destructive action text semantic color |
| `--blui-action-destructive-text-disabled` | Destructive action text disabled semantic color |
| `--blui-action-primary-default` | Primary action default semantic color |
| `--blui-action-primary-disabled` | Primary action disabled semantic color |
| `--blui-action-primary-hover` | Primary action hover semantic color |
| `--blui-action-primary-pressed` | Primary action pressed semantic color |
| `--blui-action-primary-text` | Primary action text semantic color |
| `--blui-action-primary-text-disabled` | Primary action text disabled semantic color |
| `--blui-action-secondary-default` | Secondary action default semantic color |
| `--blui-action-secondary-disabled` | Secondary action disabled semantic color |
| `--blui-action-secondary-hover` | Secondary action hover semantic color |
| `--blui-action-secondary-pressed` | Secondary action pressed semantic color |
| `--blui-action-secondary-text` | Secondary action text semantic color |
| `--blui-action-secondary-text-disabled` | Secondary action text disabled semantic color |
| `--blui-action-tertiary-default` | Tertiary action default semantic color |
| `--blui-action-tertiary-disabled` | Tertiary action disabled semantic color |
| `--blui-action-tertiary-hover` | Tertiary action hover semantic color |
| `--blui-action-tertiary-pressed` | Tertiary action pressed semantic color |
| `--blui-action-tertiary-text` | Tertiary action text semantic color |
| `--blui-action-tertiary-text-disabled` | Tertiary action text disabled semantic color |
| `--blui-border-disabled` | Disabled stroke |
| `--blui-border-strong` | Outline stroke |
| `--blui-control-radius` | Responsive medium control corner radius |
| `--blui-enter-easing` | Press transition easing |
| `--blui-feedback-error-border` | Subtle destructive interaction stroke |
| `--blui-feedback-error-surface` | Subtle destructive surface |
| `--blui-feedback-error-text` | Subtle destructive ink |
| `--blui-focus-ring` | Focus outline color |
| `--blui-icon-duration` | Icon motion duration |
| `--blui-icon-easing` | Icon motion easing |
| `--blui-icon-gap` | Gap between visible icon and label |
| `--blui-press-duration` | Press transition duration |
| `--blui-surface-disabled` | Disabled surface fallback |
| `--blui-surface-hover` | Hover surface fallback |
| `--blui-surface-pressed` | Pressed surface fallback |
| `--blui-text-disabled` | Disabled ink fallback |
| `--blui-text-primary` | Outline/ghost label ink |

## Accessibility
Button action semantics from HeroUI, with text label or explicit aria-label when iconOnly is true; decorative icons are aria-hidden.

- Supply meaningful label for each action, including icon-only actions.
- Preserve visible focus contrast, keyboard order, disabled/pending behavior and readable wrapping.
- Provide textual progress/result/error context in surrounding UI when needed; do not rely on the decorative spinner alone.
- Use semantic destructive action confirmation rather than treating color or icon as sufficient instruction.

### Keyboard
- Tab reaches an available button; Enter and Space activate it according to HeroUI's native press semantics.

### Focus
- Use focus-visible outline; do not autofocus by default or suppress focus indication.
- When disabled/pending, preserve the documented inherited unavailable behavior; test focus management in actual composition.

### Reduced motion
- CSS disables transition, transform, animation and pressed scaling when prefers-reduced-motion is reduce; icon motion code respects the preference.

### Limitations
- Axe passing for the inspected playground is not proof of WCAG conformance. Verify actual pointer target, screen-reader announcement, zoom/reflow and composition-level contrast/focus.

## Composition
- Keep a button label and icon semantics at the action level; do not nest interactive controls inside Button.
- Use a form submit Button only within the intended form; the form owns submit validation and async state.
- Use existing Stack for spacing related actions when appropriate; Stack is not a required implementation dependency.

Alternatives:
- Semantic link for navigation.
- Checkbox/radio/switch for persistent choice or setting.
- Alert Dialog for an explicitly consequential confirmation before invoking its host action.

## Agent rules
- Select Button only for action invocation.
- Use one of the audited seven variants and three sizes; inspect installed types for any other inherited enum.
- Read the actual source contract and typed examples; pass label and icon for icon-only; prefer explicit variant and size in generated applications.
- Use isPending, not a fictitious loading prop; use isDisabled, not disabled; use onPress, not onClick.

Avoid:
- iconOnly=true without icon
- Missing or empty meaningful label
- Unsupported props such as children, className, isLoading, loading, disabled, onClick or href
- Using a dangerous visual variant as a substitute for required confirmation

Fallback: Choose an approved semantic native action or appropriate available control and report why BLUI Button is unsuitable. Do not silently import an unsupported upstream variant.

## Typed examples

### Standard, icon-only and pending actions
Typed example uses text, leading icon, icon-only, explicit submit and pending variants. Host callbacks remain caller controlled.
Source: `agentic/components/button/examples/ButtonExamples.tsx`

```tsx
import { Plus, Trash2 } from 'lucide-react'
import { Button } from '../../../../src/Button'

type ExampleProps = {
  onSave: () => void
  onCancel: () => void
  onAdd: () => void
  onConfirmDelete: () => void
  pending?: boolean
}

/** The host owns form handling, progress state, and confirmation. */
export function ButtonExamples({ onSave, onCancel, onAdd, onConfirmDelete, pending = false }: ExampleProps) {
  return (
    <section aria-label="Button examples">
      <form onSubmit={event => { event.preventDefault(); if (!pending) onSave() }}>
        <Button label={pending ? 'Saving…' : 'Save'} variant="primary" size="md" type="submit" isPending={pending} />
        <Button label="Cancel" variant="outline" size="md" onPress={onCancel} />
      </form>
      <Button label="Add item" icon={Plus} variant="secondary" size="md" onPress={onAdd} />
      <Button label="Add item" icon={Plus} iconOnly variant="ghost" size="lg" onPress={onAdd} />
      {/* Open the host's confirmation flow rather than deleting immediately. */}
      <Button label="Delete draft" icon={Trash2} variant="danger" size="lg" onPress={onConfirmDelete} />
      {pending && <p role="status">Saving changes…</p>}
    </section>
  )
}
```

## Verification
Status: review-required

- `button.spec.ts` — blui dimensions and interaction colors match the foundation examples: Rendered reference heights/radii, Figtree, primary hover/press color, dark mode and transparent variants.
- `button.spec.ts` — keyboard activation and unavailable states: Tab, focus outline, Enter/Space, disabled, pending aria-disabled and no repeat activation.
- `button.spec.ts` — mobile icon labels, themes and reduced motion: 320px overflow, icon-only accessible names, height, theme, Axe check and no loading animation under reduced motion.

Evidence:
- Latest inspected remote CI for the component snapshot succeeded on 29 December 2026; browser tests were recorded in that run.
- This CRD is authored against the observed wrapper, playground, CSS, shared motion/token sources and locked manifest.

Pending:
- Compile the new TypeScript example and contract fixture against the installed package lock.
- Rerun browser checks and verify actual target geometry and representative composition accessibility.
- Review Figma master/property mapping and current approved motion foundation before a public release.

## Release limitations
- This component specification is an implemented but unreviewed pilot, not an installable versioned registry record.
- Sizes and variants represent the observed BLUI playground/CSS set, not a claim all upstream HeroUI options are supported. Inherited type defaults and full enum membership require locked-package verification.
- The wrapper does not expose arbitrary children, className, href, onClick or a generic loading prop. It does not implement async actions or backend behavior.
- Do not treat the 44px design target as independently certified on all breakpoints.

Publication blockers:
- Figma master/variant mapping and current approved motion foundation require owner verification.
- Run the contract TypeScript fixture and actual Button browser checks against the canonical checkout; previous CI is evidence, not a fresh run.
- Review the draft contract and produce the synchronized versioned public release before publication.

Public usage guide route: `/#component/button`
