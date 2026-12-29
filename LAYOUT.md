# Container and Stack

[Design examples and guide](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Experiment?node-id=146-3559) · React playground `/#layout`

Use Container once around page content. It centers the page, respects safe-area insets and limits its width. Use Stack inside it to arrange related items without changing their reading or keyboard order. For two-dimensional placement use Grid.

| Width | Container maximum | Side padding | Form gap | Group gap | Section gap |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 and above | 1440 | 64 | 24 | 32 | 64 |
| 1024–1439 | 1200 | 48 | 24 | 24 | 56 |
| 768–1023 | 960 | 32 | 20 | 24 | 40 |
| Below 768 | 768 | 16 | 16 | 16 | 32 |

Values are CSS pixels. The maximum includes padding. Calendar uses a smaller outer margin below 360 px to keep its seven day targets usable.

## React

Import both from `src/Layout.tsx`. Container accepts div attributes and `width="page"` (default) or `width="reading"` for a narrower text column. Stack accepts children, a class name, direction (vertical by default), gap (group by default), align (stretch by default) and wrap (on for horizontal). Set `as="fieldset"` to group native controls and support disabled state.

```tsx
<Container>
  <Stack direction="horizontal" gap="section" align="center">
    <Signup />
    <CalendarExample />
  </Stack>
</Container>
```

The horizontal examples wrap when the two components and gap exceed the available width. The form retains its 440 px maximum and Calendar its 368 px maximum. Both can shrink. In Figma, set the parent device modes, then add instances to the Content slot. Select Direction and Gap on Stack. The Figma examples show layout states, while the React playground runs validation and date selection.
