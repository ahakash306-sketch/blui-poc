# Composition
Use Container for responsive bounds and Stack for spacing; inspect their CRDs for supported widths and gaps. Use fieldset only for related controls. Use TextField and Select for controlled string values; keep validation and submission in the host. CheckboxGroup supports independent choices; RadioGroup supports exclusive choices; Switch is for immediate settings. Use Alert for inline feedback and AlertDialog for consequential confirmation; its callback is not awaited. Accordion Group is an Accordion composition, not a separate export. Signup is a simulated demonstration, never a real authentication flow. Keep one primary action per task and meaningful accessible labels. Resolve dependencies recursively from the CRD, including styles and shared tokens.

Use Box for a surface, Flex for a wrapping row and Grid with direct GridItem children for responsive columns. Preserve the source order of form and Calendar.

Use Divider for a boundary and Spacer for a single gap. Keep repeated spacing on the parent.

Use a named ScrollArea for overflow. Choose one axis per region and keep child actions reachable.

Use PanelGroup with two ResizablePanel children. The group supplies ResizeHandle. Give each panel a unique id and label.

Place Aspect Ratio in a Grid Item or panel. Place Sticky Container first in a scrolling panel and check focus clearance.

Place Page Layout inside App Shell. Put Grid and Panel Group inside the page. Keep Sticky Container inside its scroll region.

Supply Page Layout with title, description and actions. Place Section Header before its related content.

Place Content Section inside Page Layout and follow the last section with Page Footer. The section already supplies its heading.

Keep the main page actions outside Responsive Visibility. Wrap optional shortcuts inside the section.

Use Virtualised List alone or inside a vertical Scroll Area or Resizable Panel. Avoid nested scroll regions.

## Infinite Scroll (`infinite-scroll`)

Use one vertical Scroll Area or Resizable Panel. Append stable IDs and set hasMore to false on the final page.

## Drag & Drop (`drag-drop`)

Use stable IDs and move the source to the target position once on drop. Keep disabled rows in their slots. Wrap with InfiniteScroll for paging.
