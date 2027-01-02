# blui next steps

**Current focus — L3 layout.** Container (BLUI-08-002) and Stack (BLUI-08-003, horizontal and vertical variants 004–005) use the existing spacing tokens. See [layout guide](LAYOUT.md) and `layout.spec.ts`. Box, Flex, Grid and Grid Item (001, 006–008) are ready for review at `/#grid`. Divider and Spacer (010–012) are ready for review at `/#spacing`. Scroll Area (013–014) is ready for review at `/#scroll`. Resizable Panel, Panel Group and Resize Handle (015–018) are ready for review at `/#panels`. Aspect Ratio (019) and Sticky Container (020) are ready for review at `/#media`. App Shell (022) and Page Layout (023) are ready for review at `/#shell`. Page Header (024) and Section Header (025) are ready for review at `/#headers`. Page Footer (026) and Content Section (027) are ready for review at `/#footer`. Responsive Visibility (031) is ready for review at `/#visibility`. Virtualised List (033) is ready for review at `/#list`. Infinite Scroll (036) is ready for review at `/#infinite`. Drag & Drop (038) is ready for review at `/#drag`. Next up is Sortable Container (039).

**Calendar** is available in the playground with a separate Today action and inline time controls. See [Calendar](CALENDAR.md).

**Deferred — Cards and Carousel.** Keep their existing Figma designs for later review. After each verified documentation batch, refresh Design system, Develop and Agents. Export a ZIP only on request.

Buttons and Text Fields are ready for review, including Text Area and the phone country selector. Select and the searchable country picker are ready for review. Keep library publishing and Code Connect for the batch release.

1. **Select and searchable country picker.** Review the standalone Select and Phone picker. Confirm keyboard navigation, empty results, mobile layout and focus after selection.
2. **Checkbox, radio group and switch.** Cover independent choices, one choice per group and immediate settings. Include disabled states, visible focus and accessible group labels.
3. **Sign-up form.** Combine the controls and test validation, password requirements, loading, success and error recovery. Check keyboard order and both themes on mobile and desktop.
4. **Token updates.** Try a manual Figma export that generates CSS changes for review in GitHub. Test a single color change before expanding the workflow.
5. **Batch release.** Review the library, publish the approved components with an editor account and connect them to React through Code Connect.

Review Accordion, Alert, Alert Dialog and Avatar in both themes. Check single and multiple expansion, dialog focus return and avatar fallbacks.

For each component, complete Figma, React and GitHub verification before updating the agent contracts, registry and CLI. Finish each batch with a verified website update and one consolidated completion report.
