# Component selection
Draft catalogue reference only. Check the pinned release manifest and individual CRD before using any entry. All 38 records in the audited packages are currently publication-ineligible.

## Accordion (`accordion`)
Export: `Accordion`.
- Use unique item IDs and meaningful headings.
- Set multiple=true only when simultaneous panels are useful.
- defaultOpen initializes uncontrolled expansion; it is not a controlled value.
Avoid:
- No separate AccordionGroup export.
- Heading level fixed at 2; no controlled expansion callback exposed.
Fallback: Report unsupported requirements rather than inventing props.

## Accordion Group (`accordion-group`)
Export: `Accordion`.
- Use unique item IDs and meaningful headings.
- Set multiple=true only when simultaneous panels are useful.
- defaultOpen initializes uncontrolled expansion; it is not a controlled value.
Avoid:
- No separate AccordionGroup export.
- Heading level fixed at 2; no controlled expansion callback exposed.
Fallback: Report unsupported requirements rather than inventing props.

## Alert (`alert`)
Export: `Alert`.
- Use urgent only for immediate announcements; tone does not set urgency.
- Caller handles dismissal and action effects.
- Action uses outline for default, danger for error, primary otherwise.
Avoid:
- No internal dismissal state or timeout.
- No loading or disabled action prop.
Fallback: Report unsupported requirements rather than inventing props.

## Alert Dialog (`alert-dialog`)
Export: `AlertDialog`.
- Use specific destructive confirmation text and describe consequences.
- Cancel receives initial focus; backdrop click does not dismiss.
- Confirm invokes callback then closes; caller handles effects.
Avoid:
- No async pending or error handling; callback is not awaited.
- No controlled open prop or custom cancel label.
- Confirmation always uses danger Button.
Fallback: Report unsupported requirements rather than inventing props.

## Avatar (`avatar`)
Export: `Avatar`.
- Use meaningful name unless decorative; image alt is empty because root provides name.
- Initials use first and last word first code point.
Avoid:
- Not interactive; no status badge or group API.
Fallback: Report unsupported requirements instead of inventing props.

## Button (`button`)
Export: `Button`.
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

## Calendar (`calendar`)
Export: `Calendar`.
- Use CalendarDate and matching ISO date strings; keep value controlled.
- Month/year navigation changes focused date, not selected date.
- Time Apply commits; Cancel or Escape discards draft.
- Without onTimeChange, time is display-only.
Avoid:
- No range selection, min/max props or locale configuration; English month names and Sunday start.
- Month/year picker lists 1900–2099.
Fallback: Report unsupported requirements instead of inventing props.

## Checkbox (`checkbox`)
Export: `Checkbox`.
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Derive mixed from partial child selection; parent toggling logic belongs to caller.
Avoid:
- Do not invent props or forward arbitrary HeroUI props.
Fallback: Report unsupported requirements instead of inventing an API.

## CheckboxGroup (`checkbox-group`)
Export: `CheckboxGroup`.
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Use stable unique option values; error takes precedence over helper.
- No group-wide disabled prop; disable individual options.
- CheckboxGroup composes Checkbox; adds/removes option values from array. Group error is announced via alert and described by aria-describedby.
Avoid:
- Do not invent props or forward arbitrary HeroUI props.
Fallback: Report unsupported requirements instead of inventing an API.

## Container (`container`)
Export: `Container`.
- Accepts native div props via ComponentPropsWithoutRef; width is BLUI-specific.
- Preserve safe-area padding and responsive max widths.
Avoid:
- Not a semantic landmark by default; native div props are not exhaustively enumerated.
Fallback: Report unsupported requirements instead of inventing props.

## Text Field (`input`)
Export: `TextField`.
- Prefer this wrapper for supported string field types; use exact documented props.
- Use approved label lifecycle, not generic HeroUI floating label.
- Use feedback kind plus meaningful message; do not invent validation.
Avoid:
- Unsupported props placeholder, size, variant, isDisabled, isInvalid, required, defaultValue, onValueChange, children.
- Rows combined with password/search/number/tel behavior; unsupported decimals or signed numbers.
- Visually hidden label replaced by aria-hidden or display:none.
Fallback: If a required input or accessibility pattern cannot be served, choose an appropriate semantic control, report the gap, and seek review before altering BLUI behavior.

## RadioGroup (`radio-group`)
Export: `RadioGroup`.
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Use stable unique option values; error takes precedence over helper.
- No group-wide disabled prop; disable individual options.
Avoid:
- Do not invent props or forward arbitrary HeroUI props.
Fallback: Report unsupported requirements instead of inventing an API.

## Select (`select`)
Export: `Select`.
- Use for fixed single-selection only.
- Use compact only for a calling-code picker; preserve prefix-only visual and semantic field name.
- Respect selected-closed visual label rule; prefer nonsearchable for generic options until search strings can be configured.
Avoid:
- Unsupported props items, selectedKeys, onSelectionChange, placeholder, isDisabled, isInvalid, errorMessage, multiple, children.
- Compact generic choices without prefix.
- Using searchable with generic production options while accepting misleading country-only search copy.
Fallback: Use a semantic native selector or report need for an approved new variant; do not invent Select props.

## Signup (`signup`)
Export: `Signup`.
- Full form validates name, email, password, conditional phone and terms; focus first invalid control.
- Password requires eight characters, one number and one punctuation or symbol.
- Simulated 900ms submission; retry retains entries, success clears password.
- Section-only preview prevents submission.
Avoid:
- Demo only: no authentication, persistence, network request or account creation.
- No production submission callback or configurable validation API.
Fallback: Report unsupported requirements instead of inventing props.

## Stack (`stack`)
Export: `Stack`.
- Use as=fieldset only for related form controls; disabled is forbidden for div.
- Horizontal direction centers children and wraps by default.
Avoid:
- No arbitrary gap or justify prop; no polymorphic tags beyond div and fieldset.
Fallback: Report unsupported requirements instead of inventing props.

## Switch (`switch`)
Export: `Switch`.
- Use controlled state; update it in onChange.
- Preserve meaningful labels and disabled options.
- Switch accepts error in shared type but does not render or use it; never rely on it. Use for immediate settings.
Avoid:
- Do not invent props or forward arbitrary HeroUI props.
- Do not use error for Switch validation.
Fallback: Report unsupported requirements instead of inventing an API.

## Box (`box`)
Export: `Box`.
- Use Box for a flat surface or a plain wrapper.
Avoid:
- Use a semantic element inside Box for landmarks.
Fallback: Report unsupported requirements instead of inventing props.

## Flex (`flex`)
Export: `Flex`.
- Horizontal rows wrap and center. Vertical items stack and center.
Avoid:
- Use Grid for aligned columns.
Fallback: Report unsupported requirements instead of inventing props.

## Grid (`grid`)
Export: `Grid`.
- Use GridItem as a direct child. Keep items in reading order.
Avoid:
- Use Flex for a single row of actions.
Fallback: Report unsupported requirements instead of inventing props.

## Grid Item (`grid-item`)
Export: `GridItem`.
- Adaptive spans six columns on wide screens and the full row below 1024 px. Full spans the entire row.
Avoid:
- Use Grid Item only as a direct Grid child.
Fallback: Report unsupported requirements instead of inventing props.

## Divider (`divider`)
Export: `Divider`.
- Use a horizontal divider between blocks or a vertical divider in a flex row. Set decorative for a purely visual boundary.
Avoid:
- Keep headings and accessible labels for each group.
Fallback: Report unsupported requirements instead of inventing props.

## Spacer (`spacer`)
Export: `Spacer`.
- Choose form, group or section spacing in a parent with zero gap. Horizontal sets width and vertical sets height.
Avoid:
- Use parent gaps for repeated spacing.
Fallback: Report unsupported requirements instead of inventing props.

## Scroll Area (`scroll-area`)
Export: `ScrollArea`.
- Provide a descriptive label. Constrain height for vertical scrolling and width for horizontal scrolling. Keep focusable children in reading order.
Avoid:
- Prefer ordinary page scrolling for long, uninterrupted text.

## Panel Group (`panel-group`)
Export: `PanelGroup`.
- Provide exactly two ResizablePanel children. The group creates the handle and switches to stacked panels below 864 px.
Avoid:
- Use Stack or Grid for a fixed layout without resizing.

## Resizable Panel (`resizable-panel`)
Export: `ResizablePanel`.
- Use a unique id and a descriptive label. Place the panel inside PanelGroup. Content scrolls independently.
Avoid:
- Use Stack or Grid for a fixed layout without resizing.

## Resize Handle (`resize-handle`)
Export: `ResizeHandle`.
- Use a vertical separator between columns and a horizontal separator between rows. Pass a controlled percentage and the first panel id.
Avoid:
- Use Stack or Grid for a fixed layout without resizing.

## Aspect Ratio (`aspect-ratio`)

Use for media that must retain its proportions.

## Sticky Container (`sticky-container`)

Use a short label inside a vertical scroll region.

## App Shell (`app-shell`)

Use shared navigation across pages.

## Page Layout (`page-layout`)

Use a named content region with responsive page or reading margins.

## Page Header (`page-header`)

Use a single page title. Page Layout already renders it.

## Section Header (`section-header`)

Use for a named group inside a page.

## Page Footer (`page-footer`)

Use for a final status and page actions.

## Content Section (`content-section`)

Use for a named group with a plain or padded surface.

## Responsive Visibility (`responsive-visibility`)

Use for optional content that only helps at selected viewport widths.

## Virtualised List (`virtualised-list`)

Use for long lists of selectable options with fixed-height rows.

## Infinite Scroll (`infinite-scroll`)

Load the next page near the end of a scroll region while keeping earlier rows available. Use pagination when people need to jump directly to a numbered page.

## Drag & Drop (`drag-drop`)

Reorder items within a virtualised list while retaining focus and selection. Use a different pattern for transfers between lists or uploading files.
