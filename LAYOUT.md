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

## Box, Flex, Grid and Grid Item

[Layout guide in Figma](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Experiment?node-id=166-3676) · React playground `/#grid`

Use Box for a plain wrapper or a padded flat surface. Flex defaults to horizontal, centered wrapping with a section gap. Use Grid for aligned columns and place GridItem directly inside it. Keep the source order consistent with reading order.

| Viewport | Columns | Gutter | Adaptive span | Section gap | Surface padding / radius |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1440 | 12 | 32 | 6 | 64 | 24 / 12 |
| 1280 | 12 | 24 | 6 | 56 | 24 / 12 |
| 768 | 8 | 24 | 8 | 40 | 20 / 16 |
| 360 | 4 | 16 | 4 | 32 | 16 / 16 |

In Figma, apply device and color modes to the parent frame. Insert children into Content. Select Tone on Box, Direction and Gap on Flex, or Span on Grid Item. For Adaptive on desktop and laptop, resize each item to half the inner width after subtracting one gutter. Below 1024 px, use the full inner width. The React grid handles this automatically.

```tsx
<Box>
  <Grid>
    <GridItem><Signup /></GridItem>
    <GridItem><CalendarExample /></GridItem>
  </Grid>
</Box>
```

The playground uses a plain Box by default. Switch to Surface to see the inset and radius. In this example the surface drops side padding below 392 px, keeping room for Calendar's seven 44 px targets. Use the Full span for a single row at every width. Test interaction in React and use the Figma examples for alignment.

## Divider and Spacer

[Figma guide](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Experiment?node-id=169-2197) · React playground `/#spacing`

Use Divider to mark a boundary. Its default horizontal line fills the parent width. A vertical line stretches in a flex row. Both use the 1 px divider token and the theme border color. Set `decorative` for visual separation only. The default exposes separator semantics.

Use Spacer for a single break in an otherwise gapless parent. Set `orientation="horizontal"` for width, or keep the default vertical orientation for height. The default gap is group. Spacer is hidden from assistive technology and takes no focus. Use a parent gap for repeated distances.

```tsx
<Box>
  <Divider />
  <Spacer gap="group" />
  <Grid>
    <GridItem><Signup /></GridItem>
    <GridItem><CalendarExample /></GridItem>
  </Grid>
</Box>
```

The playground uses Form spacing on both sides of the decorative vertical line and a selectable gap below the horizontal rule. Profile focuses the name field and Schedule focuses the month selector. In Figma, choose Orientation and Gap on instances, and set the device and theme modes on the parent frame. The interactive shortcuts run in React.

## Scroll Area

[Figma guide](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Experiment?node-id=176-2224) · React playground `/#scroll`

Use a named region when content needs a bounded viewport. Each region scrolls on one axis. Vertical is the default with a 30 rem maximum height. For a horizontal strip, keep children on one row and constrain the available width.

```tsx
<ScrollArea label="Account settings">
  <Signup />
</ScrollArea>
```

Tab enters the region when it overflows. Use arrows to scroll and Home or End to reach either edge. Tab continues into the controls. The shortcuts focus the corresponding fields and Calendar header. Child controls retain their keyboard behavior. In Figma, select Orientation, insert items into Content and use Present to scroll.

## Panel Group, Resizable Panel and Resize Handle

[Figma guide](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Experiment?node-id=185-2099) · React playground `/#panels`

Use two named panels with unique IDs. The group supplies the handle. The initial split defaults to 50% of the space left after the handle. At 864 px of available width the panels sit side by side. Below that they stack. Each panel scrolls independently.

```tsx
<PanelGroup initialSize={50}>
  <ResizablePanel id="profile" label="Profile"><Signup /></ResizablePanel>
  <ResizablePanel id="schedule" label="Schedule"><CalendarExample /></ResizablePanel>
</PanelGroup>
```

Drag the handle, or use Left and Right for columns and Up and Down for rows. Each arrow changes the split by five percentage points. Home and End reach the limits. Double-click resets the split. Keep the form first in reading order. In Figma, select Direction on the group and Orientation and State on the handle. Resize the two panels manually to represent a new split.

## Aspect Ratio and Sticky Container

[Design examples and guides](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Blui?node-id=207-2) · React playground `/#media`

Place a single image, video or iframe inside `AspectRatio`. Choose `16:9`, `4:3` or `1:1`. The frame follows its available width. Use `fit="contain"` to preserve the whole image or `cover` to fill the frame. Provide an accessible name for informative media.

Place `StickyContainer` at the start of a vertical scroll region, inside the same content wrapper as its entries. Keep the label short. Check that keyboard focus clears the header when returning to earlier entries.

```tsx
import { AspectRatio, ScrollArea, StickyContainer } from './Layout'

<ScrollArea label="Project previews">
  <StickyContainer label="Recent projects" />
  <AspectRatio ratio="4:3" fit="contain">
    <img src="/preview.jpg" alt="Project preview" />
  </AspectRatio>
</ScrollArea>
```

The Figma instances illustrate the pinned state and require proportional resizing. React handles live resizing and scrolling. The `fit` prop is specific to React.

## App Shell and Page Layout

[Design examples and guides](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Blui?node-id=209-2) · React playground `/#shell`

Use one App Shell for shared navigation. Supply the brand and navigation items, and mark the current destination with `aria-current="page"`. The sidebar moves above the page below 1024 px. Choose the corresponding Sidebar or Top variant in Figma.

Page Layout provides a named section with a heading and responsive insets. Set `width="reading"` for long passages. The default page width accommodates the Grid and resizable panels.

```tsx
import { AppShell, Grid, GridItem, PageLayout } from './Layout'

<AppShell brand="blui." navigation={<a href="#overview" aria-current="page">Overview</a>}>
  <PageLayout title="Project overview">
    <Grid><GridItem span="full"><p id="overview">Project notes</p></GridItem></Grid>
  </PageLayout>
</AppShell>
```

Keep a sticky heading inside its own scroll region. Test the panel divider with arrow keys and return focus to the first item after scrolling. The Figma examples illustrate the layout. React handles navigation, scrolling and resizing.

## Page Header and Section Header

[Design examples and guides](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Blui?node-id=211-2) · React playground `/#headers`

Page Layout renders Page Header as its level-two heading. Pass `title`, `description` and `actions` to Page Layout. Use Section Header for a level-three heading inside the page. Both components wrap actions below the text when space is tight.

```tsx
import { PageLayout, SectionHeader } from './Layout'

<PageLayout title="Project overview" description="Manage your project.">
  <SectionHeader title="Sessions" actions={<a href="#schedule">View schedule</a>} />
  <p id="schedule">Upcoming sessions</p>
</PageLayout>
```

Choose Inline or Stacked in Figma. Hide the original Page Layout title when using a Page Header instance in the content slot. React selects the arrangement from the available space.

## Page Footer and Content Section

[Design examples and guides](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Blui?node-id=214-2) · React playground `/#footer`

Use Content Section for a named group within Page Layout. It renders Section Header and accepts the same title, description and actions. Choose `tone="surface"` for a padded background or keep the default plain layout.

Place Page Footer after the last section. Supply a short status note and the final actions. The footer stays in normal flow and wraps controls below the note when space is limited.

```tsx
import { ContentSection, PageFooter, PageLayout } from './Layout'

<PageLayout title="Project overview">
  <ContentSection title="Sessions" tone="surface">
    <p>Session 1 · Project review</p>
  </ContentSection>
  <PageFooter note="Changes saved locally." />
</PageLayout>
```

In Figma, choose Inline or Stacked for the footer and edit the nested Section Header. React wraps automatically and requires a section title.

## Responsive Visibility

[Design examples and guides](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Blui?node-id=215-2) · React playground `/#visibility`

Use `show` to list the viewport ranges where optional content should appear. Mobile is below 768 px, tablet starts at 768 px, laptop at 1024 px and desktop at 1440 px with a 16 px base font. The CSS uses rem units.

```tsx
import { ResponsiveVisibility } from './Layout'

<ResponsiveVisibility show={['laptop', 'desktop']}>
  <p>Optional project notes</p>
</ResponsiveVisibility>
```

Hidden children remain mounted but leave the layout, tab order and accessibility tree. Keep required controls outside the wrapper. In Figma choose the Device variant and Visible property and hide the instance to reclaim its space.

## Virtualised List

[Design examples and guides](https://www.figma.com/design/nfEqaKrjLB3syeCK0CJQE6/Blui?node-id=216-2) · React playground `/#list`

Pass a named collection of items with unique IDs, short labels and optional disabled flags. The list uses 48 px rows and renders only the visible window, nearby rows and the active option. It supplies its own Scroll Area unless placed in an existing vertical Scroll Area or Resizable Panel.

```tsx
import { useState } from 'react'
import { VirtualisedList } from './Layout'

const items = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), label: 'Session ' + (i + 1) }))

function Sessions() {
  const [selectedId, setSelectedId] = useState('0')
  return <VirtualisedList label="Sessions" items={items} selectedId={selectedId} onSelect={setSelectedId} />
}
```

Use arrows, Home, End, Page Up and Page Down to move. Enter or Space selects the active option. The Figma examples show eight rows. Use a regular list for variable-height content.

## Infinite Scroll

Open `/#infinite` to compare a standalone Scroll Area with a resizable panel. Press End to reach the last loaded session. The panel simulates one failed request. Activate Retry to append the next 12 sessions and keep the previous selection.

Pass `label`, `hasMore`, `onLoadMore` and the content to `InfiniteScroll`. Use `itemName` for the plural noun in status messages and `empty` for an empty final result. Append stable IDs, respect the supplied abort signal and set `hasMore` to false at the end. Reject a failed request to show Retry. A successful request must add content or signal completion.

The wrapper uses its nearest Scroll Area or creates one when used alone. Keep it inside the panel when resizing. Use Virtualised List for fixed-height rows and ordinary children for variable-height content. See the [example](agentic/components/infinite-scroll/examples/Example.tsx).

## Drag & Drop

Open `/#drag` to reorder sessions in a single list. Drag a row by its grip, or focus the list and press Space to pick up the active row. Use the arrows, Home or End to move. Press Enter or Space to commit, or Escape to cancel. Disabled rows keep their positions.

Use `DragDrop` with the Virtualised List props and `onReorder(id, targetId)`. Update the order using stable IDs and preserve the selected ID. The callback runs on a completed move. Wrap the list in `InfiniteScroll` to append pages while moving. The source stays mounted when it moves outside the viewport. See the [typed example](agentic/components/drag-drop/examples/Example.tsx).
