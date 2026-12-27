---
name: blui-component
description: Build or revise a blui design-system component in Figma, document its usage, implement its React playground and verify the feature branch. Use for the next blui component or a named blui control. Respect requests limited to design, review or code. Skip unrelated projects and library releases.
---

# Build a blui component

Read NEXT.md for the next item when no component is named. Check the current checkout and preserve existing work. For Select, start with the country picker in the phone field. Keep the local number when the prefix changes.

## Design and review

- Use the official Figma connector and applicable Figma skills. Start a file session for the existing Blui library (file key nfEqaKrjLB3syeCK0CJQE6). Inspect the Buttons and Text Fields pages, local variables, text styles and icon masters. Reuse existing components. Keep edits within the requested scope.
- Create one reusable component with meaningful properties and states. Use responsive variable modes on the parent frame for typography, layout and shape. Check Desktop 1440, Laptop 1280, Tablet 768 and Mobile 360 in both themes. Verify actual dimensions, wrapping and clipping. Use standard flat elevation, semantic colors, Figtree for controls and Google Sans Flex for headings. Follow the existing icon scale and allow 44 px touch targets.
- Apply the reviews: persistent floating labels inside inputs, feedback below the border, clear status symbols plus text, flexible text widths and no clipped values. Keep quantity digits-only and reject mixed pastes intact. Keep phone prefixes separate. Use these patterns where relevant.
- Show a compact preview of the actual Figma examples for review. Incorporate corrections in the masters and instances before carrying them into code. Distinguish prototype links from live behavior.

## Document and implement

- Match the existing usage guide. Explain where to edit instance properties in Figma, when to use each design state, how to change parent modes, and what developers need for keyboard, accessibility and validation. Mark implementation status accurately.
- In blui-poc inspect src/Button.tsx, src/TextField.tsx, src/Fields.tsx, token CSS and browser specs. Use the installed HeroUI v3, React, TypeScript, Tailwind and Lucide conventions. Read the actual Figma values instead of guessing. Preserve existing examples and add a reusable component and interactive playground. Use Apple HIG for usability and HeroUI documentation for the API.
- Test the real interaction, including focus, keyboard navigation, disabled states, reduced motion, both themes and narrow screens. Run npm ci, npm run typecheck, npm run build and npm test. Check the current preview visually. If local Chromium cannot start, verify the GitHub Actions run for the pushed commit.
- Work on a dedicated feature branch based on the latest approved component work. Review the diff for unrelated changes and private data. Commit and push the scoped work to the existing GitHub remote. Report the Figma guide, preview, branch, actual checks and outstanding gaps. Keep the roadmap current.
- Keep library publishing and Code Connect for the separately requested batch release. Figma edits do not automatically update React. Review shared token updates before merging.
