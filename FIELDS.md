# Field label behavior

Applies to Text Field (all input types), Text Area, Phone with country code, Select and future value-bearing dropdowns. The compact country-code trigger remains prefix-only with an accessible name.

| State | Visible label | Value |
| --- | --- | --- |
| Empty / idle / hover | Full-size inline label | None |
| Empty / focus | Small muted label at top left | Empty entry space |
| Typing / paste / populated idle | Hidden visually | Value only |
| Populated / refocus or click | Small muted label at top left | Existing value |
| Cleared while focused | Small muted label | Empty entry space |
| Cleared and blurred | Full-size inline label | None |
| Select open / filtering | Small muted label at top left | Current selection if any |
| Select closed after choosing / dismissing | Hidden when selected; inline when empty | Selection if present |

Focus via keyboard behaves like refocus for text inputs. Changes hide the visual label until the next click or focus. A new input value supplied externally (including autofill) uses the populated idle presentation; never treat a nonempty value as a placeholder. Feedback never replaces the accessible name. For read-only or disabled content the same value-based resting rule applies; disabled controls cannot be activated.

## Accessibility and agent guidance
- Keep the real associated label in the accessibility tree; hiding the visual label does not remove the name. Select triggers expose their label and selected option in the accessible name.
- Retain error/helper associations, focus indicators, and existing keyboard behavior. Use a separate persistent external label or nearby context when field identity must remain visible in dense, ambiguous, or review-only forms; this visual pattern alone is not a claim of WCAG conformance.
- Use the existing field tokens, focus/toggle motion and reduced-motion preferences. Do not introduce new colors or animation durations.
- In Figma choose Empty/Hover, Focused (refocus with value), Focused empty, Typing, Filled, Error, Success, Warning, Loading, Disabled or Read-only as applicable. Select uses Empty/Hover/Focused/Open empty/Open/Filtered/No results/Selected/Error/Disabled. Figma variants depict states; they do not accept actual keyboard text like React.
- Prefer the shared React TextField and Select rather than reimplementing the pattern. Menu buttons with action-only choices are not form fields and do not acquire floating labels.
