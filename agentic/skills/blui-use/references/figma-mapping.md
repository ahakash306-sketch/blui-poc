# Design handoff
Use only approved public Figma references from the selected release. If a CRD mapping is pending, report it; do not guess node IDs or claim parity. Match variant, state, theme and viewport against the implementation. Do not require private Figma access or modify library masters as a consumer. Keep design and code differences visible for review.

The draft layout masters use Content slots. Select Tone, Direction, Gap or Span on the matching instance. Apply device and theme modes to the parent frame, then resize Grid Items for the chosen span.

Divider and Spacer have Orientation variants. Spacer also has a Gap variant. Use parent modes for responsive values. The decorative flag controls React semantics only.

Use the Scroll Area Orientation variant, place items in Content and confirm overflow in Present. The React label supplies the accessible name.

Panel Group uses Direction, and Resize Handle uses Orientation and State. Set the panel dimensions manually in Figma. React measures the group width.

Aspect Ratio maps Ratio to ratio. Sticky Container maps Label to label. Figma shows the pinned state and React handles scrolling.

App Shell uses Brand, Navigation items and Page. React switches the navigation at 1024 px. Page Layout maps Title, Width and Content to title, width and children.

Both headers map Title, Description and Actions to title, description and actions. React wraps automatically instead of requiring a Layout choice.

Page Footer maps Note and Actions to note and actions. Content Section maps Tone and Content to tone and children. The nested header supplies title, description and actions.

Choose Device and Visible in Figma. Map the visible device ranges to show and Content to children.

Map Rows to items, Selected to selectedId and Disabled to each item’s disabled flag. Figma illustrates the visible rows.

## Infinite Scroll (`infinite-scroll`)

Use the State variants of 218:35. End and Empty map to hasMore={false}. Loading and Error follow onLoadMore.

## Drag & Drop (`drag-drop`)

Use State and Label on 221:2472. Map disabled rows to items[].disabled.
