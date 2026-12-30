# blui motion

Start with the state change. A press confirms input, a moving switch shows its new position, and a menu connects its options to the trigger. Keep the control usable while it moves. Use one main transition and up to three supporting cues. Keep feedback visible when movement is disabled.

## Timing and easing

| Interaction | Duration | Curve | Behavior |
| --- | ---: | --- | --- |
| Press and hover | 50 / 83 ms | Standard | Respond immediately. A press compresses the button slightly, then releases it. |
| Switch and field label | 167 ms | Standard | Move between states. The label lifts on focus and disappears during nonempty edits. |
| Popover open | 250 ms | Soft enter | Decelerate toward the final position. |
| Popover close | 167 ms | Quick exit | Return toward the trigger. Allow immediate reopening. |
| Dialog open / close | 333 / 250 ms | Soft enter / exit | Use the shorter duration on dismissal. |
| Page and drawer | 333 ms | Continuous / soft enter | Preserve context during the change. |
| Layout expand / collapse | 333 / 250 ms | Continuous / standard | Keep content anchored as panels change height. |
| Tooltip | 167 ms | Quick enter | Reveal a short hint. |
| Toast | 250 ms | Soft enter | Announce feedback. |
| Expressive success | 667 ms | Bounce | Reserve for an optional success cue. |
| Icon | 400 ms | Ease in-out | Ease each 200 ms leg separately, with a stop at the midpoint. |

These are blui defaults. [Ripplix’s guide](https://www.ripplix.com/blog/ui-animation-principles) informed the timing ranges and the emphasis on clear feedback. Keep the X icon stationary in every context. The longer icon cycle is for the complete round trip. Shorten it when repeated actions compete for attention.

## Implementation and review

Use the semantic variables in [Figma](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6?node-id=27-73) and [CSS](src/motion.css). In Figma, choose Standard or Reduced in Motion Semantics and set prototype timings explicitly. In React, prefer transforms and opacity for movement. Keep labels, focus and state changes available with reduced motion.

The canonical source is [motion-tokens.json](src/motion-tokens.json). Run `npm run generate:motion` to regenerate CSS and TypeScript, then `npm run check:motion` to check drift. Reduced motion uses zero duration and linear easing. The separate site preview has its own timing presets.
