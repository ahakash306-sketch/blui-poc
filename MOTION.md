# blui motion

Start with the state change. A press confirms input, a moving switch shows its new position, and a menu connects its options to the trigger. Keep the control usable while it moves. Use one main transition and up to three supporting cues. Keep feedback visible when movement is disabled.

## Timing and easing

| Interaction | Duration | Curve | Behavior |
| --- | ---: | --- | --- |
| Press and hover | 120 ms | Enter | Respond immediately. A press compresses the button slightly, then releases it. |
| Switch and floating label | 160 ms | Standard | Move between states. A filled label lifts immediately to clear the value. |
| Popover open | 200 ms | Enter | Decelerate toward the final position. |
| Popover close | 140 ms | Exit | Return toward the trigger. Allow immediate reopening. |
| Dialog open / close | 240 / 200 ms | Enter / Exit | Use the shorter duration on dismissal. |
| Page and drawer | 300 ms | Standard | Preserve context during the change. |
| Icon | 400 ms | Ease in-out | Ease each 200 ms leg separately, with a stop at the midpoint. |

These are blui defaults. [Ripplix’s guide](https://www.ripplix.com/blog/ui-animation-principles) informed the timing ranges and the emphasis on clear feedback. Keep the X icon stationary in every context. The longer icon cycle is for the complete round trip. Shorten it when repeated actions compete for attention.

## Implementation and review

Use the semantic variables in [Figma](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6?node-id=27-73) and [CSS](src/motion.css). In Figma, choose Standard or Reduced in Motion Semantics and set prototype timings explicitly. In React, prefer transforms and opacity for movement. Keep labels, focus and state changes available with reduced motion.

On the Motion page, choose Icon, change the duration and press the bell again. The curve shows one leg. Compare the same action at 300 and 400 ms, then reset. Check fast reversals, keyboard input and reduced motion before release.
