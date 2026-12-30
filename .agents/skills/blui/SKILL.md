---
name: blui
description: Build or revise a blui design-system component in Figma, document its usage, implement its React playground and verify the feature branch. Use for the next blui component or a named blui control. Respect requests limited to design, review or code. Skip unrelated projects and library releases.
---

# Build a blui component

Read NEXT.md for the next item when no component is named. Check the current checkout and preserve existing work. For Select, start with the country picker in the phone field. Keep the local number when the prefix changes.

## Visual consistency checks

Before designing and before pushing, review the six foundation pages in the Blui file. Compare the new component and affected existing components with the resolved values in Figma and the computed styles in React. Use the same content, state, viewport and theme. Record any exceptions and their source in the review.

- **Brand Reference Document (BRD)** — check the lowercase blui. wordmark, approved artwork, semantic brand colors and tone.
- **Typography** — check named styles, hierarchy, Google Sans Flex headings, Figtree control text, weight, size, line height and tracking.
- **Spacing & sizing** — bind semantic gaps, padding and control dimensions. Verify 44 px minimum targets, wrapping and focus clearance. Check form gaps of 24/24/20/16 px in desktop/laptop/tablet/mobile order.
- **Shape & elevation** — check responsive corners, nested radii, flat controls and both shadow layers for floating menus in light and dark.
- **Iconography** — match Lucide masters, 24 px grid, 1.5 px rounded strokes, semantic icon sizes and 8 px control gaps. Keep the X icon stationary for search, clear, close, dismiss and gallery interactions.
- **Motion & animation** — check duration, easing, hover, press, toggle and popover behavior. Verify reduced motion preserves feedback without animation.

Compare desktop (1440), laptop (1280), tablet (768) and mobile (360) in both themes. Inspect actual instances and the playground. Derive shared CSS values from the Figma variables, avoid hard-coded substitutes and add browser assertions for regressions. Review the GitHub diff and check the run for the pushed commit. Report what was verified and any outstanding visual differences.

## Design and review

- Use the official Figma connector and applicable Figma skills. Start a file session for the existing Blui library (file key nfEqaKrjLB3syeCK0CJQE6). Inspect the Buttons and Text Fields pages, local variables, text styles and icon masters. Reuse existing components. Keep edits within the requested scope.
- Create one reusable component with meaningful properties and states. Use responsive variable modes on the parent frame for typography, layout and shape. Check Desktop 1440, Laptop 1280, Tablet 768 and Mobile 360 in both themes. Verify actual dimensions, wrapping and clipping. Use standard flat elevation, semantic colors, Figtree for controls and Google Sans Flex for headings. Follow the existing icon scale and allow 44 px touch targets.
- Apply the reviews: show the label on focus, hide it on nonempty edits while preserving the accessible name, feedback below the border, clear status symbols plus text, flexible text widths and no clipped values. Keep quantity digits-only and reject mixed pastes intact. Keep phone prefixes separate. Use these patterns where relevant.
- Show a compact preview of the actual Figma examples for review. Incorporate corrections in the masters and instances before carrying them into code. Distinguish prototype links from live behavior.

## Component workflow

1. **Figma.** Review the master plan, references and approved blui foundations. Build editable states, responsive examples and a guide covering instance properties, usage and accessibility.
2. **React and GitHub.** Build the reusable wrapper and interactive playground using shared tokens, HeroUI and Lucide. Preserve existing callers. Use a dedicated review branch from the approved implementation. Run local checks before an authorized push to GitHub.
3. **Verify behavior.** Check Figma against React in both themes at 1440, 1280, 768 and 360 px, plus 320 px for overflow. Exercise keyboard, focus, relevant touch interactions, disabled states and reduced motion. Run clean install, typecheck, build, motion drift checks and browser tests. Verify GitHub Actions for the exact commit. Resolve failures before documenting verified behavior.
4. **Agent documentation and CLI.** For every new component, update its CRD, generated guide, typed examples, selection and composition guidance, Figma mapping, registry entries, starter inventory and CLI discovery fixture. Keep IDs, commands, counts and status consistent. Verify schema, cross-references, Python tests, typed fixtures, registry hashes, starter integrity and CLI list, search, inspect and validate. Keep installation gated until separately approved. Verify the documentation commit and CI.
5. **Website review.** After the agent documentation passes, update the latest website copy for the whole batch. In Design system, sync component previews, variants, states, usage and tokens. In Develop, sync React examples, source references and approved downloads. In Agents, sync public guides, registry links, CLI examples and availability. Update affected navigation, search, examples and cross-links. Reconcile About, Foundations, token reference, Design system, Develop and Agents counts against the actual component registry, contracts and Figma token collections. Derive totals from the inventory, counting each variable once across modes. Keep the scale section first on About. Verify all three sections in both themes and at responsive widths. Preserve unrelated routes and downloads. Use a separate website review branch when available and verify authorized pushes. Keep private material out of public exports. Deployment, publishing and Code Connect require separate approval.
6. **Handoff.** Update the roadmap. Give one consolidated report with the Figma guide, React preview, verified GitHub pushes and checks, agent documentation, CLI and website status. Identify any gaps. Keep the latest website ready for export. Generate and deliver a verified ZIP only when requested.
