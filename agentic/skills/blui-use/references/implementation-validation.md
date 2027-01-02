# Implementation and validation
Read the exact wrapper source and CRD API. Do not invent imports, props or backend effects. Verify dependencies against the host lockfile. Use the host's existing test scripts; inspect package.json before running commands. Run typecheck, build, relevant interaction tests, keyboard and accessibility checks when available. Check controlled updates, errors, empty states, responsive overflow and both themes. Report actual commands, results and untested cases. For BLUI authoring checkout, the existing scripts are npm run typecheck, npm run build and npm test; the CRD validator is python scripts/validate-agentic.py. These commands are not guaranteed in a consumer project. Never equate a valid JSON record with runtime verification.

Check media proportions after resizing and tab back to the first item after scrolling. Verify the header does not obscure focus.

Verify sidebar and top navigation, reading width, keyboard resizing and sticky focus clearance.

Check heading order, long titles and action wrapping at narrow widths.

Check footer wrapping and focus after saving. Compare plain and surface insets.

Check 767/768, 1023/1024 and 1439/1440 px. Hidden content should leave no gap.

Check first and last rows, panel resizing, disabled options and the rendered row count.

## Infinite Scroll (`infinite-scroll`)

Check that a failed page keeps prior rows and that Retry appends exactly one page.

## Drag & Drop (`drag-drop`)

Check pointer and keyboard moves, cancellation, edge scrolling and append while the source is offscreen.
