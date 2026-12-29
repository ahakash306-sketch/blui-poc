# Calendar · BLUI-07-002 and Calendar Cell · BLUI-07-003

Use a single-date calendar when the surrounding days matter. Use a date field for direct entry. The [Figma guide](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Experiment?node-id=139-553) covers the component properties, responsive modes and examples. The [HeroUI Calendar](https://heroui.com/en/docs/react/components/calendar) supplies the grid, navigation, date arithmetic and keyboard semantics.

## React

Import Calendar from src/Calendar.tsx. The playground is at `/#calendar`.

```tsx
<Calendar value={date} onChange={setDate} events={['2025-01-16']}
  unavailable={['2025-01-18']} time={time} onTimeChange={setTime} />
```

- Supply a Gregorian CalendarDate and a selection callback. The month starts on Sunday. The month and year controls browse 1900–2099. Use the adjacent arrows to browse months. Today below the grid selects the local date unless unavailable.
- Pass ISO date strings for event markers and unavailable dates. The selected day uses the primary action colors. A strike marks an unavailable day. The grid handles keyboard focus separately from selection.
- Omit time for a date-only calendar. Pass a local time string and onTimeChange for editing. The time picker uses four columns. Apply commits the 24-hour value with seconds. Cancel and Escape discard changes. A time without a callback is read-only.
- Use arrow keys to move, Enter or Space to select, and the month heading to jump. Show dates returns focus to the heading. Escape cancels the jump.
- The Figma prototype previews January and February 2025 and the month/year view. The day grid, time and Today are examples. Use React for live date selection.

## Layout

Use Figtree, 20 px Lucide navigation icons, 8 px gaps, the popover radius and floating elevation. The centered 308 px grid has seven 44 px columns. At 1440, 1280, 768 and 360 px the panel padding is 24, 24, 20 and 16 px. At 320 px the playground reduces its outer margins to preserve the day targets. Reduced motion removes the hover transition.
