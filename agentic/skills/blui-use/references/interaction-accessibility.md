# Interaction and accessibility
Keep accessible names independent of visual labels. Approved field behavior: empty blurred inline label; focus raises a small muted label; accepted nonempty edit hides it; filled blur shows value only; intentional refocus reveals it until next edit; clearing while focused reveals it. Apply to full Select triggers as specified in their CRD; compact calling-code triggers retain their prefix presentation. This is staged behavior, not verified in the deployed version. Do not hide semantic labels with aria-hidden or display:none. Preserve keyboard focus, Escape dismissal and focus return, meaningful error descriptions and reduced motion. Test disabled and read-only states where supported. Use 44px touch targets as a design goal; verify actual geometry and document exceptions. Test keyboard, screen reader names, contrast, zoom and both themes; automated axe checks are not certification.

Preserve media alternatives and keep sticky content clear of keyboard focus.

Mark the active destination and keep the heading associated with its region.

Keep controls keyboard accessible and preserve the heading hierarchy.

Keep the status available to assistive technology and use a distinct section title.

Verify that Tab skips hidden controls and essential actions remain available.

Keep focus on the listbox and expose the active option and total count.

## Infinite Scroll (`infinite-scroll`)

Keep focus on the active row during a load. Provide a keyboard action with a live status and an explicit Retry.

## Drag & Drop (`drag-drop`)

Use Space to pick up, arrows to move, Enter to drop and Escape to cancel. Announce the destination.
