---
name: blui-component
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
- Apply the reviews: persistent floating labels inside inputs, feedback below the border, clear status symbols plus text, flexible text widths and no clipped values. Keep quantity digits-only and reject mixed pastes intact. Keep phone prefixes separate. Use these patterns where relevant.
- Show a compact preview of the actual Figma examples for review. Incorporate corrections in the masters and instances before carrying them into code. Distinguish prototype links from live behavior.

## Document and implement

- Match the existing usage guide. Explain where to edit instance properties in Figma, when to use each design state, how to change parent modes, and what developers need for keyboard, accessibility and validation. Mark implementation status accurately.
- In blui-poc inspect src/Button.tsx, src/TextField.tsx, src/Fields.tsx, token CSS and browser specs. Use the installed HeroUI v3, React, TypeScript, Tailwind and Lucide conventions. Read the actual Figma values instead of guessing. Preserve existing examples and add a reusable component and interactive playground. Use Apple HIG for usability and HeroUI documentation for the API.
- Add every new component to the blui website’s Components page in the same change. Reuse the React wrapper in the live preview. Include searchable navigation, relevant properties and states, guidance and a copyable JSX example. Check keyboard use, both themes, narrow layouts and reduced motion in the embedded preview. Keep the existing pages and examples working.
- Refresh the complete standalone website ZIP after the final changes. Run `npm run export:site` to build `dist/standalone/blui-website.zip` (requires zip and unzip) and verify the archive contains a self-contained index.html that opens on the home page with working previews, images and fonts. Share the updated ZIP alongside the Figma guide, React playground and GitHub checks.
- Test the real interaction, including focus, keyboard navigation, disabled states, reduced motion, both themes and narrow screens. Run npm ci, npm run typecheck, npm run build and npm test. Check the current preview visually. If local Chromium cannot start, verify the GitHub Actions run for the pushed commit.
- Work on a dedicated feature branch based on the latest approved component work. Review the diff for unrelated changes and private data. Commit and push the scoped work to the existing GitHub remote. Report the Figma guide, preview, branch, actual checks and outstanding gaps. Keep the roadmap current.
- Keep library publishing and Code Connect for the separately requested batch release. Figma edits do not automatically update React. Review shared token updates before merging.
